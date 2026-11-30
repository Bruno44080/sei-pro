/**
 * A base de publicações: as planilhas carregadas se somam (outubro inteiro, depois a edição de ontem) em vez de uma
 * substituir a outra. Cada linha sabe de que arquivo veio, então um arquivo carregado por engano sai sozinho. Linha
 * repetida (mesmo processo, documento, edição e data) não entra duas vezes; o mesmo documento em edições diferentes
 * entra, e o confronto o põe em Pendências (possível republicação). Puro: nada aqui toca o navegador.
 */

import { normDoc } from "./despacho";
import type { LinhaDiario, Planilha, ProblemaLinha } from "./tipos";

/** O arquivo das linhas informadas no próprio painel ("Falta documento" > "Foi publicado"). */
export const ARQUIVO_MANUAL = "manual";

export interface ArquivoBase {
  id: string;
  nome: string;
  /** Quando entrou na base (ms). */
  quando: number;
  /** Linhas que entraram (as repetidas não contam). */
  linhas: number;
  /** Linhas que já estavam na base. */
  repetidas: number;
  problemas: ProblemaLinha[];
}

export interface Base {
  arquivos: ArquivoBase[];
  linhas: LinhaDiario[];
}

export const baseVazia = (): Base => ({ arquivos: [], linhas: [] });

/** Mesma publicação: processo, documento, edição e data. */
export const chaveDaLinha = (l: LinhaDiario): string =>
  `${l.chaveProcesso}|${normDoc(l.documento)}|${l.edicao.replace(/\D/g, "")}|${l.publicacao}`;

/** Soma a planilha à base. Devolve a base nova e quantas linhas entraram e quantas já estavam lá. */
export function somarNaBase(
  base: Base,
  p: Planilha,
  arquivo: { id: string; nome: string; quando: number },
): { base: Base; novas: number; repetidas: number } {
  const vistas = new Set(base.linhas.map(chaveDaLinha));
  const novas: LinhaDiario[] = [];
  let repetidas = 0;
  for (const l of p.linhas) {
    const k = chaveDaLinha(l);
    if (vistas.has(k)) {
      repetidas++;
      continue;
    }
    vistas.add(k);
    novas.push({ ...l, arquivo: arquivo.id });
  }
  const registro: ArquivoBase = { ...arquivo, linhas: novas.length, repetidas, problemas: p.problemas.slice(0, 200) };
  return { base: { arquivos: [...base.arquivos, registro], linhas: [...base.linhas, ...novas] }, novas: novas.length, repetidas };
}

/** Acrescenta uma linha informada no painel (no arquivo "manual", criado na primeira vez). */
export function somarManual(base: Base, linha: LinhaDiario, quando: number): Base {
  const l = { ...linha, manual: true, arquivo: ARQUIVO_MANUAL };
  const tem = base.arquivos.some((a) => a.id === ARQUIVO_MANUAL);
  const arquivos = tem
    ? base.arquivos.map((a) => (a.id === ARQUIVO_MANUAL ? { ...a, linhas: a.linhas + 1, quando } : a))
    : [...base.arquivos, { id: ARQUIVO_MANUAL, nome: "Informados no painel", quando, linhas: 1, repetidas: 0, problemas: [] }];
  return { arquivos, linhas: [...base.linhas, l] };
}

/** Tira da base um arquivo e as linhas que vieram dele. */
export function retirarArquivo(base: Base, id: string): Base {
  return { arquivos: base.arquivos.filter((a) => a.id !== id), linhas: base.linhas.filter((l) => l.arquivo !== id) };
}

/**
 * O que estava guardado -> base. Aceita o formato de agora e o antigo (uma planilha só, `{ nome, planilha }`), que
 * vira o primeiro arquivo da base. Outra coisa: null.
 */
export function lerBaseGuardada(v: unknown, quando: number): Base | null {
  if (!v || typeof v !== "object") return null;
  const o = v as { arquivos?: unknown; linhas?: unknown; nome?: unknown; planilha?: Planilha };
  if (Array.isArray(o.arquivos) && Array.isArray(o.linhas))
    return { arquivos: o.arquivos as ArquivoBase[], linhas: o.linhas as LinhaDiario[] };
  if (o.planilha && Array.isArray(o.planilha.linhas) && o.planilha.linhas.length) {
    const nome = typeof o.nome === "string" && o.nome ? o.nome : "planilha";
    return somarNaBase(baseVazia(), o.planilha, { id: "antiga", nome, quando }).base;
  }
  return null;
}

/** Os meses (AAAA-MM) que a base cobre, do mais recente ao mais antigo. */
export function mesesDa(linhas: readonly LinhaDiario[]): string[] {
  return [...new Set(linhas.map((l) => l.publicacao.slice(0, 7)).filter((m) => /^\d{4}-\d{2}$/.test(m)))].sort().reverse();
}

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
/** "2026-10" -> "outubro de 2026". */
export const nomeDoMes = (m: string): string => `${MESES[+m.slice(5, 7) - 1] ?? m.slice(5, 7)} de ${m.slice(0, 4)}`;
