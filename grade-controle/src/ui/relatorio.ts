/**
 * Relatório da unidade na grade: o aviso antes de consultar, a coleta com progresso e o download da planilha. Nada é
 * guardado: o relatório é sempre uma fotografia consultada na hora.
 */
import { gerarCsv } from '../../../sei-comum/src/csv';
import { h, icone } from '../../../sei-comum/src/ui/dom';
import { coletar, type ProgressoColeta } from '../andamentos/coletar';
import { type DadosRelatorio, linhasRelatorio, nomeArquivoRelatorio, type ResultadoProcesso, type SituacaoConsulta } from '../modelo/relatorio';
import type { Processo } from '../modelo/tipos';
import { abrirModalGrade } from './modal';

export interface DepsRelatorio {
  sombra: ShadowRoot;
  agora(): number;
  /** Sigla da unidade atual. */
  unidade: string;
  urlBase: string;
  consultar(p: Processo, sinal: AbortSignal): Promise<DadosRelatorio | null>;
  /** Todos os processos abertos na unidade (sem o filtro da tela). */
  processos(): Processo[];
  /** Se a grade já tem todas as páginas do SEI e quantos processos faltam. */
  carga(): { carregando: boolean; faltam: number };
  baixar(nome: string, conteudo: string, tipo: string): void;
  aviso(texto: string, acao?: { rotulo: string; fazer(): void }): void;
  /** Para os testes. */
  simultaneas?: number;
  pausaMs?: number;
}

const plural = (n: number, um: string, varios: string) => `${n} ${n === 1 ? um : varios}`;

/** Por que o processo fica de fora da consulta; `null` = pode ser consultado. */
function impedimento(p: Processo): SituacaoConsulta | null {
  if (p.sigiloso) return 'sigiloso';
  if (p.naoVisualizado) return 'naoVisualizado';
  return p.link ? null : 'semLink';
}

export function criarRelatorio(d: DepsRelatorio) {
  let coleta: { ctl: AbortController; progresso: ProgressoColeta } | null = null;
  let perguntando = false;
  let encerrado = false;
  const faixa = h('div', { class: 'spro-andamento spro-relatorio', hidden: true, role: 'status', 'aria-live': 'polite' });

  function renderFaixa() {
    faixa.hidden = !coleta || encerrado;
    if (!coleta || encerrado) return;
    const { feitos, total } = coleta.progresso;
    faixa.replaceChildren(
      h('span', {}, `Gerando o relatório da unidade… ${feitos} de ${total}`),
      h('progress', { max: String(total), value: String(feitos), 'aria-label': 'Progresso do relatório' }),
      h('button', { type: 'button', class: 'spro-link', onclick: () => coleta?.ctl.abort() }, 'Cancelar'));
  }

  function pedirConfirmacao(todos: Processo[], faltam: number): Promise<boolean> {
    return new Promise((resolve) => {
      let confirmado = false;
      const quantos = (s: SituacaoConsulta) => todos.filter((p) => impedimento(p) === s).length;
      const naoVistos = quantos('naoVisualizado');
      const sigilosos = quantos('sigiloso');
      const semLink = quantos('semLink');
      const itens: string[] = [];
      if (naoVistos) itens.push(`${plural(naoVistos, 'processo ainda não visualizado', 'processos ainda não visualizados')} (consultar o marcaria como visualizado ou recebido em seu nome)`);
      if (sigilosos) itens.push(plural(sigilosos, 'processo sigiloso', 'processos sigilosos'));
      if (semLink) itens.push(plural(semLink, 'processo sem acesso pela lista', 'processos sem acesso pela lista'));
      const alvos = todos.length - naoVistos - sigilosos - semLink;
      const botao = h('button', { type: 'button', class: 'spro-botao primario', onclick: () => { confirmado = true; resolve(true); modal.fechar(); } }, icone('planilha', 15), 'Gerar relatório');
      const conteudo = h('div', { class: 'spro-confirma-andamento' },
        h('p', {}, `A planilha traz os ${plural(todos.length, 'processo aberto', 'processos abertos')} na unidade ${d.unidade}, sem o filtro da tela, com número, tipo, especificação, data de criação e há quantos dias cada um está aberto aqui sem interrupção.`),
        h('p', {}, 'Para as datas, o SEI Pro precisa ', h('strong', {}, 'abrir o andamento de cada processo, um por um'), '. A consulta é só de leitura e pode levar alguns minutos.'),
        h('p', {}, h('strong', {}, `Serão consultados ${plural(alvos, 'processo', 'processos')}.`)),
        itens.length ? h('div', {}, h('p', {}, 'Entram na planilha sem as datas:'), h('ul', {}, ...itens.map((t) => h('li', {}, t)))) : null,
        faltam > 0 ? h('p', {}, h('strong', {}, `Atenção: ${plural(faltam, 'processo não foi carregado', 'processos não foram carregados')} da lista do SEI e não entra no relatório.`), ' Recarregue a página para tentar de novo.') : null,
        h('p', { class: 'spro-suave' }, 'Deixe esta aba aberta até o arquivo ser baixado. Você pode cancelar a qualquer momento.'),
        h('div', { class: 'spro-dialogo-rodape' }, botao));
      const modal = abrirModalGrade(d.sombra, { titulo: 'Relatório da unidade', icone: 'planilha', conteudo, aoFechar: () => resolve(confirmado) });
    });
  }

  async function executar(todos: Processo[]): Promise<void> {
    const resultados = new Map<string, ResultadoProcesso>();
    const alvos: Processo[] = [];
    for (const p of todos) {
      const fora = impedimento(p);
      if (fora) resultados.set(p.id, { situacao: fora });
      else alvos.push(p);
    }
    const ctl = new AbortController();
    coleta = { ctl, progresso: { feitos: 0, total: alvos.length, semDados: 0 } };
    renderFaixa();
    const r = await coletar<Processo, DadosRelatorio>({
      alvos, sinal: ctl.signal, simultaneas: d.simultaneas, pausaMs: d.pausaMs,
      consultar: (p, s) => d.consultar(p, s),
      aoResolver: (p, dados, prog, falhou) => {
        if (coleta) coleta.progresso = prog;
        resultados.set(p.id, dados ? { situacao: 'consultado', dados } : { situacao: falhou ? 'falhou' : 'semHistorico' });
        renderFaixa();
      },
    });
    coleta = null;
    renderFaixa();
    if (encerrado) return;
    if (r.motivo === 'cancelada') return d.aviso('Relatório cancelado: nenhum arquivo foi gerado.');
    const agora = d.agora();
    const linhas = linhasRelatorio(todos, resultados, { unidade: d.unidade, urlBase: d.urlBase, geradoEm: new Date(agora).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(',', '') });
    const nome = nomeArquivoRelatorio(d.unidade, agora);
    const csv = gerarCsv(linhas);
    const baixar = () => d.baixar(nome, csv, 'text/csv;charset=utf-8');
    baixar();
    const semDatas = todos.filter((p) => resultados.get(p.id)?.dados?.desde === undefined).length;
    const resumo = `${plural(todos.length, 'processo', 'processos')}${semDatas ? `, ${semDatas} sem a contagem de dias (veja a coluna Observação)` : ''}.`;
    const parou = r.motivo === 'sessao' ? 'A sessão do SEI expirou e o relatório saiu incompleto: ' : r.motivo === 'erros' ? 'O SEI parou de responder e o relatório saiu incompleto: ' : 'Relatório gerado: ';
    d.aviso(parou + resumo, { rotulo: 'Baixar de novo', fazer: baixar });
  }

  return {
    faixa,
    /** Pede o aval do usuário e gera o relatório. */
    async pedir(): Promise<void> {
      if (encerrado || perguntando) return;
      if (coleta) return d.aviso('O relatório já está sendo gerado.');
      const { carregando, faltam } = d.carga();
      if (carregando) return d.aviso('A lista ainda está carregando todas as páginas. Tente de novo em instantes.');
      const todos = d.processos();
      if (!todos.length) return d.aviso('Não há processos abertos na unidade.');
      perguntando = true;
      const sim = await pedirConfirmacao(todos, faltam);
      perguntando = false;
      if (sim && !encerrado) await executar(todos);
    },
    emAndamento: () => !!coleta,
    fechar() { encerrado = true; coleta?.ctl.abort(); },
  };
}
