/**
 * Consulta o andamento de UM processo pelo link assinado da própria linha do Controle de Processos: abre a tela do
 * processo (só para chegar na árvore), acha o link do histórico e percorre o histórico resumido. Só leitura.
 * Não usa a pesquisa rápida nem abre pastas: são 2 requisições mais as páginas do histórico.
 */
import { type Andamento, andamentosDoLink } from '../../../sei-nucleo/src/dominio/historico';
import { linkDaAcao } from '../../../sei-nucleo/src/links/links';
import { ErroSei } from '../../../sei-nucleo/src/sessao/erros';
import type { Sei } from '../../../sei-nucleo/src/sei';
import { extrairDados, type UnidadeAtual } from '../modelo/andamentos';
import { type DadosRelatorio, extrairRelatorio } from '../modelo/relatorio';
import type { Processo } from '../modelo/tipos';
import { ErroSessaoColeta, type DadosColeta } from './coletar';

const LIMITE_ANDAMENTOS = 500;
/** O relatório precisa do histórico inteiro (a criação é a linha mais antiga); acima disto ele avisa que leu em parte. */
const LIMITE_RELATORIO = 10_000;

/** O histórico resumido do processo da linha; `null` quando o SEI não o mostra (sigiloso, indisponível). */
async function historicoDaLinha(sei: Sei, p: Pick<Processo, 'link'>, limite: number, sinal: AbortSignal): Promise<{ total: number; andamentos: Andamento[] } | null> {
  if (!p.link) return null;
  try {
    let pagina = await sei.http.obter(p.link, { sinal });
    if (!/acao=procedimento_visualizar/.test(pagina.url)) {
      const src = pagina.doc.querySelector('#ifrArvore')?.getAttribute('src');
      if (!src) return null;
      pagina = await sei.http.obter(src.replace(/&amp;/g, '&'), { sinal });
    }
    const historico = linkDaAcao(pagina.html, 'procedimento_consultar_historico');
    if (!historico) return null;
    return await andamentosDoLink(sei, historico, { tipo: 'resumido', limite, sinal });
  } catch (e) {
    if (e instanceof ErroSei && e.codigo === 'SEI_SESSAO_EXPIRADA') throw new ErroSessaoColeta(e.message);
    if (e instanceof ErroSei && (e.codigo === 'SEI_SIGILOSO' || e.codigo === 'SEI_ACAO_INDISPONIVEL' || e.codigo === 'SEI_NAO_ENCONTRADO')) return null;
    throw e;
  }
}

export async function consultarAndamento(sei: Sei, p: Pick<Processo, 'link'>, minhaUnidade: UnidadeAtual, sinal: AbortSignal): Promise<DadosColeta | null> {
  const h = await historicoDaLinha(sei, p, LIMITE_ANDAMENTOS, sinal);
  if (!h) return null;
  const dados = extrairDados(h.andamentos, minhaUnidade);
  return Object.keys(dados).length ? dados : null;
}

/** Os dados de UM processo para o relatório da unidade (criação e permanência em curso). */
export async function consultarRelatorio(sei: Sei, p: Pick<Processo, 'link'>, minhaUnidade: UnidadeAtual, agora: Date, sinal: AbortSignal): Promise<DadosRelatorio | null> {
  const h = await historicoDaLinha(sei, p, LIMITE_RELATORIO, sinal);
  if (!h?.andamentos.length) return null;
  return extrairRelatorio(h.andamentos, h.andamentos.length >= h.total, minhaUnidade, agora);
}
