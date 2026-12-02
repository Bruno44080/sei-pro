/**
 * Relatório da unidade: os metadados de cada processo aberto na unidade, com a data de criação e há quanto tempo ele
 * está aberto nela sem interrupção. Regras puras: do histórico para os dados e dos dados para a planilha.
 *
 * "Aberto sem interrupção" é a passagem em curso do processo pela unidade (`calcularPassagens`, a mesma conta da capa
 * do processo): começa quando o processo chega (envio de outra unidade), é gerado ou é reaberto aqui, e um segundo
 * "recebido" com o processo já aberto não recomeça a contagem.
 */
import { calcularPassagens, type InicioPassagem, type Passagem, relogioDe } from '../../../sei-nucleo/src/dominio/passagens';
import type { Andamento } from '../../../sei-nucleo/src/dominio/historico';
import { normalizarTexto } from '../../../sei-comum/src/texto';
import { GERADO, type UnidadeAtual } from './andamentos';
import { sinaisDe } from './exportar';
import type { Processo } from './tipos';

const DIA_MS = 24 * 60 * 60_000;

export interface DadosRelatorio {
  /** "dd/mm/aaaa hh:mm", como o SEI mostra. */
  criadoEm?: string;
  unidadeGeradora?: string;
  /** Início da permanência em curso na unidade, "dd/mm/aaaa hh:mm". */
  desde?: string;
  /** Dias completos (períodos de 24 h) desde o início. */
  dias?: number;
  /** "Processo recebido na unidade", quando a permanência começou por um envio e o histórico traz o recebimento. */
  recebidoEm?: string;
  inicio?: InicioPassagem;
  /** Sigla da unidade que enviou o processo. */
  origem?: string;
  /** A unidade enviou o processo a outra e o manteve aberto. */
  mantidoAberto?: boolean;
  /** O histórico é maior do que o que foi lido: nada é calculado a partir de um pedaço. */
  incompleto?: boolean;
}

/** O relógio das passagens (UTC escrito) no formato do SEI. */
function dataHora(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())}`;
}

/** Quando o processo chegou: o envio que o trouxe (já aparece aberto na unidade) ou, sem envio, o início da passagem. */
const chegada = (p: Passagem): Date => p.chegouEm ?? p.recebido;

/**
 * A permanência em curso na unidade. Vale a sigla (e o nome desempata unidades de mesma sigla); sem a sigla, o nome
 * (há SEIs em que o cabeçalho e o histórico usam siglas diferentes). Havendo mais de uma em curso (a unidade manteve o
 * processo aberto e ele voltou antes de um novo recebimento), vale a mais antiga: não houve interrupção.
 */
export function permanenciaAtual(passagens: readonly Passagem[], minha: UnidadeAtual): Passagem | null {
  const igual = (a: string | undefined, b: string | undefined) => !!a?.trim() && !!b?.trim() && normalizarTexto(a.trim()) === normalizarTexto(b.trim());
  const emCurso = passagens.filter((p) => p.emCurso);
  const porSigla = emCurso.filter((p) => igual(p.unidade, minha.sigla));
  const porNome = (lista: Passagem[]) => lista.filter((p) => igual(p.unidadeNome, minha.nome));
  const comNome = porNome(porSigla);
  const candidatas = comNome.length ? comNome : porSigla.length ? porSigla : porNome(emCurso);
  return candidatas.reduce<Passagem | null>((m, p) => (!m || chegada(p).getTime() < chegada(m).getTime() ? p : m), null);
}

/**
 * `andamentos` vem do mais recente para o mais antigo. `completo`: todos os registros foram lidos. Cada dado só existe
 * quando o histórico o traz; o que falta fica de fora (nunca é chutado).
 */
export function extrairRelatorio(andamentos: Andamento[], completo: boolean, minha: UnidadeAtual, agora: Date): DadosRelatorio {
  if (!completo) return { incompleto: true };
  const r: DadosRelatorio = {};
  // A geração é única; se houver mais de uma linha, vale a mais antiga (a última da lista).
  const geracao = andamentos.filter((a) => GERADO.test(a.descricao.trim())).at(-1);
  if (geracao) {
    r.criadoEm = geracao.data;
    r.unidadeGeradora = geracao.unidade;
  }
  const p = permanenciaAtual(calcularPassagens(andamentos, agora), minha);
  if (!p) return r;
  const inicio = chegada(p);
  r.desde = dataHora(inicio);
  r.dias = Math.max(0, Math.floor((relogioDe(agora).getTime() - inicio.getTime()) / DIA_MS));
  // Chegou por envio: pelo "recebido" (com a remessa anotada) ou pela remessa sozinha.
  r.inicio = p.chegouEm ? 'remessa' : p.inicio;
  if (p.inicio === 'recebido') r.recebidoEm = dataHora(p.recebido);
  if (p.origem) r.origem = p.origem;
  if (p.mantidoAberto) r.mantidoAberto = true;
  return r;
}

/** Por que um processo não foi (ou não pôde ser) consultado. */
export type SituacaoConsulta = 'consultado' | 'naoVisualizado' | 'sigiloso' | 'semLink' | 'semHistorico' | 'falhou' | 'interrompido';

export interface ResultadoProcesso {
  situacao: SituacaoConsulta;
  dados?: DadosRelatorio;
}

const MOTIVO: Record<Exclude<SituacaoConsulta, 'consultado'>, string> = {
  naoVisualizado: 'Não consultado: ainda não visualizado na unidade (consultar o marcaria como visualizado)',
  sigiloso: 'Não consultado: processo sigiloso',
  semLink: 'Não consultado: sem acesso ao processo pela lista',
  semHistorico: 'Histórico indisponível',
  falhou: 'Falha ao consultar o histórico; gere o relatório de novo',
  interrompido: 'Não consultado: a consulta foi interrompida',
};

function observacaoDe(r: ResultadoProcesso): string {
  if (r.situacao !== 'consultado') return MOTIVO[r.situacao];
  const d = r.dados ?? {};
  if (d.incompleto) return 'Histórico grande demais: lido só em parte, datas não calculadas';
  const o: string[] = [];
  if (!d.criadoEm) o.push('O histórico não traz a geração do processo');
  if (!d.desde) o.push('O histórico não permite calcular a permanência na unidade');
  if (d.mantidoAberto) o.push('Enviado a outra unidade e mantido aberto nesta');
  return o.join('; ');
}

function comoChegou(d: DadosRelatorio): string {
  if (d.inicio === 'gerado') return 'Gerado na unidade';
  if (d.inicio === 'reabertura') return 'Reaberto na unidade';
  if (d.inicio === 'remessa') return d.origem ? `Enviado por ${d.origem}` : 'Enviado por outra unidade';
  return d.inicio === 'recebido' ? 'Recebido na unidade' : '';
}

export const CABECALHO_RELATORIO = [
  'Número do processo',
  'Tipo de processo',
  'Especificação',
  'Criado em',
  'Aberto na unidade desde',
  'Dias ininterruptos na unidade',
  'Recebido em',
  'Como chegou',
  'Unidade geradora',
  'Atribuído a',
  'Marcadores',
  'Anotação',
  'Sinais',
  'Link',
  'Unidade do relatório',
  'Relatório gerado em',
  'Observação',
] as const;

export interface OpcoesRelatorio {
  unidade: string;
  /** "dd/mm/aaaa hh:mm". */
  geradoEm: string;
  /** Endereço do SEI sem parâmetros (`.../sei/controlador.php`); vazio = coluna Link em branco. */
  urlBase: string;
}

/** Uma linha por processo, dos que estão há mais tempo na unidade para os mais recentes; sem a contagem, no fim. */
export function linhasRelatorio(processos: Processo[], resultados: ReadonlyMap<string, ResultadoProcesso>, o: OpcoesRelatorio): string[][] {
  const linhas = processos.map((p) => {
    const r = resultados.get(p.id) ?? { situacao: 'interrompido' as const };
    const d = r.dados ?? {};
    return {
      dias: d.dias,
      protocolo: p.protocolo,
      celulas: [
        p.protocolo,
        p.tipo,
        p.especificacao,
        d.criadoEm ?? '',
        d.desde ?? '',
        d.dias === undefined ? '' : String(d.dias),
        d.recebidoEm ?? '',
        comoChegou(d),
        d.unidadeGeradora ?? '',
        p.atribuicao ? (p.atribuicao.nome === p.atribuicao.sigla ? p.atribuicao.sigla : `${p.atribuicao.nome} (${p.atribuicao.sigla})`) : '',
        p.marcadores.map((m) => (m.texto ? `${m.nome}: ${m.texto}` : m.nome)).join('; '),
        p.anotacao?.texto.replace(/\s*\n\s*/g, ' / ') ?? '',
        sinaisDe(p).join('; '),
        o.urlBase ? `${o.urlBase}?acao=procedimento_trabalhar&id_procedimento=${p.id}` : '',
        o.unidade,
        o.geradoEm,
        observacaoDe(r),
      ],
    };
  });
  linhas.sort((a, b) => (b.dias ?? -1) - (a.dias ?? -1) || a.protocolo.localeCompare(b.protocolo));
  return [[...CABECALHO_RELATORIO], ...linhas.map((l) => l.celulas)];
}

/** `relatorio-unidade-SIGLA-aaaa-mm-dd_hhmm.csv` (a sigla sem caracteres que o sistema de arquivos recuse). */
export function nomeArquivoRelatorio(sigla: string, agoraMs: number): string {
  const d = new Date(agoraMs);
  const p = (n: number) => String(n).padStart(2, '0');
  // NFD separa o acento da letra; os acentos (fora do ASCII) são descartados.
  const ascii = [...sigla.normalize('NFD')].filter((c) => c.charCodeAt(0) < 128).join('');
  const limpa = ascii.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  return `relatorio-unidade${limpa ? `-${limpa}` : ''}-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}_${p(d.getHours())}${p(d.getMinutes())}.csv`;
}
