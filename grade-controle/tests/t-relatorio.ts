import assert from 'node:assert/strict';
import { parseHTML } from 'linkedom';
import { areaMemoria } from '../../sei-comum/src/armazenamento/area';
import type { Andamento } from '../../sei-nucleo/src/dominio/historico';
import type { Sei } from '../../sei-nucleo/src/sei';
import { consultarRelatorio } from '../src/andamentos/consultar';
import { ErroSessaoColeta } from '../src/andamentos/coletar';
import { acoesDaBarra } from '../src/leitura/barra';
import { lerTabelas } from '../src/leitura/tabela';
import { CABECALHO_RELATORIO, type DadosRelatorio, extrairRelatorio, linhasRelatorio, nomeArquivoRelatorio, type ResultadoProcesso } from '../src/modelo/relatorio';
import { criarArmazem } from '../src/persistencia/armazem';
import { criarApp, type DepsApp } from '../src/ui/app';
import { ativarToggle, docFixture, proc, teste } from './util';

// Como o SEI escreve: a linha "remetido pela unidade X" fica na unidade DESTINO e cita X; a lista vem do mais recente.
const a = (data: string, unidade: string, descricao: string, extra: Partial<Andamento> = {}): Andamento => {
  const citada = /^Processo remetido pela unidade (\S+)/.exec(descricao)?.[1];
  return { data, unidade, usuario: 'x', descricao, ...(citada ? { unidadeCitada: citada } : {}), ...extra };
};
const AGORA = new Date(2026, 9, 11, 12, 0);
const MINHA = { sigla: 'GABIN', nome: 'Gabinete' };
const GERADO_FORA = a('01/08/2026 08:00', 'SECRETARIA', 'Processo público gerado');

await teste('relatorio: recebido de outra unidade conta desde a chegada e traz a criacao', () => {
  const r = extrairRelatorio([
    a('03/10/2026 09:00', 'GABIN', 'Processo recebido na unidade'),
    a('01/10/2026 12:00', 'GABIN', 'Processo remetido pela unidade SECRETARIA'),
    GERADO_FORA,
  ], true, MINHA, AGORA);
  assert.deepEqual(r, {
    criadoEm: '01/08/2026 08:00', unidadeGeradora: 'SECRETARIA',
    desde: '01/10/2026 12:00', dias: 10, recebidoEm: '03/10/2026 09:00', inicio: 'remessa', origem: 'SECRETARIA',
  });
});

await teste('relatorio: um segundo "recebido" com o processo aberto nao recomeca a contagem', () => {
  const r = extrairRelatorio([
    a('09/10/2026 09:00', 'GABIN', 'Processo recebido na unidade'),
    a('01/09/2026 09:00', 'GABIN', 'Processo recebido na unidade'),
    GERADO_FORA,
  ], true, MINHA, AGORA);
  assert.equal(r.desde, '01/09/2026 09:00');
  assert.equal(r.dias, 40);
});

await teste('relatorio: saiu e voltou conta so a partir do retorno', () => {
  const r = extrairRelatorio([
    a('05/10/2026 10:00', 'GABIN', 'Processo recebido na unidade'),
    a('05/10/2026 08:00', 'GABIN', 'Processo remetido pela unidade SECRETARIA'),
    a('10/09/2026 09:00', 'SECRETARIA', 'Processo recebido na unidade'),
    a('10/09/2026 08:00', 'SECRETARIA', 'Processo remetido pela unidade GABIN'),
    a('01/09/2026 09:00', 'GABIN', 'Processo recebido na unidade'),
    GERADO_FORA,
  ], true, MINHA, AGORA);
  assert.equal(r.desde, '05/10/2026 08:00');
  assert.equal(r.dias, 6);
});

await teste('relatorio: enviado e mantido aberto segue contando do inicio', () => {
  const r = extrairRelatorio([
    a('10/09/2026 08:00', 'SECRETARIA', 'Processo remetido pela unidade GABIN'),
    a('01/09/2026 09:00', 'GABIN', 'Processo recebido na unidade', { aberto: true }),
    GERADO_FORA,
  ], true, MINHA, AGORA);
  assert.equal(r.desde, '01/09/2026 09:00');
  assert.equal(r.mantidoAberto, true);
});

await teste('relatorio: gerado na unidade e reaberto na unidade', () => {
  const gerado = extrairRelatorio([a('01/10/2026 12:00', 'GABIN', 'Processo restrito gerado')], true, MINHA, AGORA);
  assert.deepEqual([gerado.desde, gerado.dias, gerado.inicio, gerado.recebidoEm], ['01/10/2026 12:00', 10, 'gerado', undefined]);
  const reaberto = extrairRelatorio([
    a('09/10/2026 12:00', 'GABIN', 'Reabertura do processo na unidade'),
    a('02/09/2026 12:00', 'GABIN', 'Conclusão do processo na unidade'),
    a('01/09/2026 12:00', 'GABIN', 'Processo público gerado'),
  ], true, MINHA, AGORA);
  assert.deepEqual([reaberto.desde, reaberto.dias, reaberto.inicio, reaberto.criadoEm], ['09/10/2026 12:00', 2, 'reabertura', '01/09/2026 12:00']);
});

await teste('relatorio: a sigla do historico pode diferir da do cabecalho (vale o nome) e outra unidade de mesma sigla nao conta', () => {
  const mj = extrairRelatorio([a('01/10/2026 12:00', 'Uni-Teste', 'Processo recebido na unidade', { unidadeNome: 'Gabinete' })], true, MINHA, AGORA);
  assert.equal(mj.desde, '01/10/2026 12:00');
  const duas = extrairRelatorio([
    a('05/10/2026 12:00', 'GABIN', 'Processo recebido na unidade', { unidadeNome: 'Gabinete' }),
    a('01/09/2026 12:00', 'GABIN', 'Processo recebido na unidade', { unidadeNome: 'Gabinete de outro órgão' }),
  ], true, MINHA, AGORA);
  assert.equal(duas.desde, '05/10/2026 12:00');
});

await teste('relatorio: historico lido em parte ou sem a unidade nao inventa datas', () => {
  assert.deepEqual(extrairRelatorio([GERADO_FORA], false, MINHA, AGORA), { incompleto: true });
  assert.deepEqual(extrairRelatorio([GERADO_FORA], true, MINHA, AGORA), { criadoEm: '01/08/2026 08:00', unidadeGeradora: 'SECRETARIA' });
});

await teste('relatorio: planilha ordenada por dias, com o motivo de quem ficou sem data', () => {
  const novo = proc({ id: '1', protocolo: '1/2026', especificacao: 'Obra', tipo: 'Licitação', atribuicao: { sigla: 'ana', nome: 'Ana' } });
  const antigo = proc({ id: '2', protocolo: '2/2026' });
  const novoNaoVisto = proc({ id: '3', protocolo: '3/2026', naoVisualizado: true });
  const dados = (dias: number): ResultadoProcesso => ({ situacao: 'consultado', dados: { criadoEm: '01/01/2026 10:00', desde: '02/01/2026 10:00', dias, inicio: 'gerado' } });
  const linhas = linhasRelatorio([novoNaoVisto, novo, antigo], new Map([['1', dados(0)], ['2', dados(50)], ['3', { situacao: 'naoVisualizado' }]]), { unidade: 'GABIN', geradoEm: '11/10/2026 12:00', urlBase: 'https://sei.x/sei/controlador.php' });
  assert.deepEqual(linhas[0], [...CABECALHO_RELATORIO]);
  assert.ok(linhas.every((l) => l.length === CABECALHO_RELATORIO.length));
  assert.deepEqual(linhas.slice(1).map((l) => l[0]), ['2/2026', '1/2026', '3/2026']);
  assert.deepEqual(linhas[2]!.slice(0, 10), ['1/2026', 'Licitação', 'Obra', '01/01/2026 10:00', '02/01/2026 10:00', '0', '', 'Gerado na unidade', '', 'Ana (ana)']);
  assert.equal(linhas[2]![13], 'https://sei.x/sei/controlador.php?acao=procedimento_trabalhar&id_procedimento=1');
  assert.match(linhas[3]![16]!, /ainda não visualizado/);
  assert.equal(linhas[3]![5], '');
});

await teste('relatorio: nome do arquivo sem caracteres proibidos', () => {
  assert.equal(nomeArquivoRelatorio('IPPLAM/Direção', new Date(2026, 9, 11, 9, 5).getTime()), 'relatorio-unidade-IPPLAM-Direcao-2026-10-11_0905.csv');
});

await teste('relatorio: consulta pelo link da linha, le o historico do SEI e calcula; sessao caida interrompe', async () => {
  const linha = (data: string, unidade: string, desc: string) => `<tr><td>${data}</td><td><a>${unidade}</a></td><td><a>x</a></td><td>${desc}</td></tr>`;
  const historico = `<html><body><form id="frmProcedimentoHistorico"><input type="hidden" name="hdnTipoHistorico" value="R"><input type="hidden" name="hdnInfraPaginaAtual" value="0">
    <table id="tblHistorico"><caption>Lista de Andamentos (2 registros):</caption><tr><th>Data/Hora</th></tr>
    ${linha('03/10/2026 09:00', 'GABIN', 'Processo recebido na unidade')}${linha('01/08/2026 08:00', 'SECRETARIA', 'Processo público gerado')}</table></form></body></html>`;
  const arvore = `<html><script>var l = 'controlador.php?acao=procedimento_consultar_historico&id_procedimento=1&infra_hash=${'a'.repeat(64)}';</script></html>`;
  const pagina = (url: string, html: string) => ({ url, html, doc: parseHTML(html).document });
  const pedidos: string[] = [];
  const sei = { http: { base: new URL('https://sei.x/sei/'), obter: async (url: string) => { pedidos.push(url); return /historico/.test(url) ? pagina(url, historico) : pagina('https://sei.x/sei/controlador.php?acao=procedimento_visualizar', arvore); } } } as unknown as Sei;
  const r = await consultarRelatorio(sei, { link: 'controlador.php?acao=procedimento_trabalhar&id_procedimento=1' }, MINHA, AGORA, new AbortController().signal);
  assert.deepEqual([r?.criadoEm, r?.desde, r?.dias], ['01/08/2026 08:00', '03/10/2026 09:00', 8]);
  assert.equal(pedidos.length, 2);
  assert.equal(await consultarRelatorio(sei, {}, MINHA, AGORA, new AbortController().signal), null);
  const { ErroSei } = await import('../../sei-nucleo/src/sessao/erros');
  const caida = { http: { base: new URL('https://sei.x/sei/'), obter: async () => { throw new ErroSei('SEI_SESSAO_EXPIRADA', 'caiu'); } } } as unknown as Sei;
  await assert.rejects(consultarRelatorio(caida, { link: 'x' }, MINHA, AGORA, new AbortController().signal), ErroSessaoColeta);
});

// ---------- na grade ----------
const tick = () => new Promise((r) => setTimeout(r, 0));
const esperarAte = async (f: () => boolean) => { for (let i = 0; i < 400 && !f(); i += 1) await new Promise((r) => setTimeout(r, 5)); };
async function montar(relatorio?: DepsApp['relatorio']) {
  const doc = ativarToggle(docFixture('caixa_prazos.html'));
  (globalThis as unknown as { document: Document }).document = doc;
  const baixados: Array<[string, string]> = [];
  const app = criarApp({
    doc, inicial: lerTabelas(doc), agora: () => Date.UTC(2026, 9, 11, 12), hoje: () => '2026-10-11', eu: 'teste01',
    armazem: criarArmazem({ local: areaMemoria(), sync: areaMemoria() }, 'u'), fonte: null,
    mover: { marcador: async () => undefined, atribuir: async () => undefined }, acoes: () => acoesDaBarra(doc), css: '', escuro: false,
    baixar: (n, c) => void baixados.push([n, c]), novoId: () => 'id1', semDebounce: true, andamentoPausaMs: 0,
    aoVoltarNativa: () => undefined, enviarAcao: () => undefined, editarEspecificacao: async () => undefined, abrirPrazo: () => undefined, anotar: async () => undefined,
    ...(relatorio ? { relatorio } : {}),
  });
  doc.body.append(app.host);
  await app.iniciar();
  await tick();
  const sombra = app.host.shadowRoot!;
  const botao = () => sombra.querySelector<HTMLElement>('button[aria-label="Relatório da unidade"]');
  const dialogo = () => sombra.querySelector<HTMLElement>('dialog.spro-dialogo-grade');
  const avisos = () => sombra.querySelector('.spro-avisos')!.textContent!;
  return { app, sombra, baixados, botao, dialogo, avisos };
}

await teste('relatorio na grade: sem o consultor, o botao nao existe', async () => {
  const { app, botao } = await montar();
  assert.equal(botao(), null);
  app.fechar();
});

await teste('relatorio na grade: avisa antes, consulta so o que pode e baixa todos os processos (sem o filtro da tela)', async () => {
  const consultados: string[] = [];
  const g = await montar({ unidade: 'GABIN', consultar: async (p): Promise<DadosRelatorio> => { consultados.push(p.id); return { criadoEm: '01/01/2026 10:00', desde: '01/10/2026 10:00', dias: 10, inicio: 'gerado' }; } });
  const todos = g.app.estado().todos;
  const elegiveis = todos.filter((p) => p.link && !p.sigiloso && !p.naoVisualizado);
  g.app.definirVisao({ busca: 'resp:teste01' });
  g.botao()!.click();
  await tick();
  assert.match(g.dialogo()!.textContent!, new RegExp(`Serão consultados ${elegiveis.length} processos?`));
  assert.equal(consultados.length, 0, 'nada antes do aval');
  g.dialogo()!.querySelector<HTMLElement>('button.primario')!.click();
  await esperarAte(() => g.baixados.length > 0);
  assert.deepEqual([...consultados].sort(), elegiveis.map((p) => p.id).sort());
  assert.equal(g.baixados.length, 1);
  assert.match(g.baixados[0]![0], /^relatorio-unidade-GABIN-2026-10-1\d_\d{4}\.csv$/);
  const linhas = g.baixados[0]![1].replace(/^﻿/, '').split('\r\n');
  assert.equal(linhas.length, todos.length + 1);
  assert.equal(linhas[0], CABECALHO_RELATORIO.join(';'));
  assert.match(g.avisos(), /Relatório gerado/);
  [...g.sombra.querySelectorAll<HTMLElement>('.spro-avisos .spro-link')].find((b) => b.textContent === 'Baixar de novo')!.click();
  assert.equal(g.baixados.length, 2);
  assert.equal(consultados.length, elegiveis.length, 'baixar de novo nao reconsulta');
  g.app.fechar();
});

await teste('relatorio na grade: Cancelar para a consulta e nao baixa arquivo', async () => {
  let n = 0;
  const g = await montar({ unidade: 'GABIN', consultar: (_p, sinal) => new Promise<DadosRelatorio | null>((res) => { n += 1; sinal.addEventListener('abort', () => res(null)); }) });
  g.botao()!.click();
  await tick();
  g.dialogo()!.querySelector<HTMLElement>('button.primario')!.click();
  await esperarAte(() => n > 0);
  const faixa = g.sombra.querySelector<HTMLElement>('.spro-relatorio')!;
  assert.match(faixa.textContent!, /Gerando o relatório da unidade… 0 de \d+/);
  [...faixa.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent === 'Cancelar')!.click();
  await esperarAte(() => /cancelado/.test(g.avisos()));
  assert.equal(g.baixados.length, 0);
  g.app.fechar();
});

await teste('relatorio na grade: sessao expirada baixa o que ha e diz que saiu incompleto', async () => {
  const g = await montar({ unidade: 'GABIN', consultar: async () => { throw new ErroSessaoColeta('caiu'); } });
  g.botao()!.click();
  await tick();
  g.dialogo()!.querySelector<HTMLElement>('button.primario')!.click();
  await esperarAte(() => g.baixados.length > 0);
  assert.match(g.avisos(), /sessão do SEI expirou e o relatório saiu incompleto/);
  assert.match(g.baixados[0]![1], /a consulta foi interrompida/);
  g.app.fechar();
});
