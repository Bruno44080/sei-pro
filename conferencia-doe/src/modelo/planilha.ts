/**
 * A planilha local (a "fonte da verdade"): quatro colunas, nesta ordem ou com estes cabecalhos.
 *   Numero do processo | Numero do documento | Numero do diario oficial | Data de publicacao
 * Entra por CSV/TSV (qualquer separador comum) ou pelo texto colado do Excel. O .xlsx e lido em `xlsx.ts`, que
 * entrega a mesma matriz de celulas. Nada aqui toca a rede nem o navegador.
 */

import type { LinhaDiario, Planilha, ProblemaLinha } from "./tipos";

type Coluna = "processo" | "documento" | "edicao" | "data";

const BOM = new RegExp("^\uFEFF");
const ACENTOS = new RegExp("[\u0300-\u036f]", "g");
const semAcento = (s: string): string => s.normalize("NFD").replace(ACENTOS, "").toLowerCase().trim();

/** Cabecalho -> coluna. O diario e testado antes da data: "Data de publicacao" nao fala em diario/edicao. */
export function colunaDoCabecalho(texto: string): Coluna | null {
  const t = semAcento(texto);
  if (!t) return null;
  if (/diario|edicao/.test(t)) return "edicao";
  if (/\bdata\b|publicacao/.test(t)) return "data";
  if (/process/.test(t)) return "processo";
  if (/document|\bsei\b/.test(t)) return "documento";
  return null;
}

/** Quebra um texto em celulas: aspas, \r\n e o separador detectado (tab, ponto e virgula ou virgula). */
export function lerTabela(texto: string): string[][] {
  const limpo = texto.replace(BOM, "");
  const primeira = limpo.split(/\r?\n/).find((l) => l.trim()) ?? "";
  const conta = (c: string) => primeira.split(c).length - 1;
  const melhor = ["\t", ";", ","].map((c) => [c, conta(c)] as const).sort((a, b) => b[1] - a[1])[0];
  const separador = melhor[1] > 0 ? melhor[0] : ";";
  const linhas: string[][] = [];
  let celula = "";
  let linha: string[] = [];
  let aspas = false;
  const fechar = () => {
    linha.push(celula);
    celula = "";
  };
  for (let i = 0; i < limpo.length; i++) {
    const c = limpo[i];
    if (aspas) {
      if (c === '"' && limpo[i + 1] === '"') {
        celula += '"';
        i++;
      } else if (c === '"') aspas = false;
      else celula += c;
    } else if (c === '"') aspas = true;
    else if (c === separador) fechar();
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && limpo[i + 1] === "\n") i++;
      fechar();
      linhas.push(linha);
      linha = [];
    } else celula += c;
  }
  if (celula || linha.length) {
    fechar();
    linhas.push(linha);
  }
  return linhas.filter((l) => l.some((c) => c.trim()));
}

const somenteDigitos = (s: string): string => s.replace(/\D/g, "");

/** Serial do Excel (dias desde 30/12/1899) -> AAAA-MM-DD. */
export function dataDoSerial(serial: number): string {
  const d = new Date(Math.round((serial - 25569) * 86_400_000));
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
}

const valida = (a: number, m: number, d: number): boolean => {
  const x = new Date(Date.UTC(a, m - 1, d));
  return x.getUTCFullYear() === a && x.getUTCMonth() === m - 1 && x.getUTCDate() === d;
};

/** "12/03/2026", "12/3/26", "2026-03-12", "12-03-2026" ou serial do Excel -> AAAA-MM-DD ("" se nao entender). */
export function normalizarData(bruto: string): string {
  const t = bruto.trim();
  if (!t) return "";
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  if (m) return valida(+m[1], +m[2], +m[3]) ? `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}` : "";
  m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4}|\d{2})/.exec(t);
  if (m) {
    const ano = m[3].length === 2 ? 2000 + +m[3] : +m[3];
    return valida(ano, +m[2], +m[1]) ? `${ano}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}` : "";
  }
  if (/^\d{5}(\.\d+)?$/.test(t) && +t > 20000 && +t < 80000) return dataDoSerial(+t);
  return "";
}

/** "2026-03-12" -> "12/03/2026". */
export const dataBR = (iso: string): string =>
  /^\d{4}-\d{2}-\d{2}$/.test(iso) ? `${iso.slice(8)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}` : "";

const ORDEM_PADRAO: Coluna[] = ["processo", "documento", "edicao", "data"];

/**
 * Matriz de celulas -> linhas validas e problemas. Com cabecalho reconhecido (qualquer ordem), usa os nomes; sem ele,
 * as colunas valem na ordem combinada. Linha sem processo ou sem documento vira problema e nao entra.
 */
export function lerPlanilha(celulas: string[][]): Planilha {
  const problemas: ProblemaLinha[] = [];
  if (!celulas.length) return { linhas: [], problemas };
  const primeira = celulas[0].map((c) => colunaDoCabecalho(c));
  const temCabecalho = primeira.filter(Boolean).length >= 2;
  const ordem: Array<Coluna | null> = temCabecalho ? primeira : ORDEM_PADRAO;
  if (temCabecalho) {
    const faltam = (["processo", "documento"] as const).filter((c) => !ordem.includes(c));
    if (faltam.length) return { linhas: [], problemas: [{ n: 0, texto: `Faltam as colunas: ${faltam.join(", ")}.` }] };
  }
  const corpo = temCabecalho ? celulas.slice(1) : celulas;
  const linhas: LinhaDiario[] = [];
  corpo.forEach((cel, i) => {
    const n = i + 1;
    const valor = (c: Coluna): string => {
      const k = ordem.indexOf(c);
      return k < 0 ? "" : (cel[k] ?? "").trim();
    };
    const processo = valor("processo");
    const documento = somenteDigitos(valor("documento"));
    if (!somenteDigitos(processo)) {
      problemas.push({ n, texto: "Sem numero de processo." });
      return;
    }
    if (!documento) {
      problemas.push({ n, texto: `Processo ${processo}: sem numero de documento.` });
      return;
    }
    const bruto = valor("data");
    const publicacao = normalizarData(bruto);
    if (bruto && !publicacao) problemas.push({ n, texto: `Processo ${processo}: data "${bruto}" nao entendida.` });
    linhas.push({ n, processo, chaveProcesso: somenteDigitos(processo), documento, edicao: valor("edicao"), publicacao });
  });
  return { linhas, problemas };
}

/** Atalho: texto (CSV/TSV/colado) -> planilha. */
export const lerPlanilhaDeTexto = (texto: string): Planilha => lerPlanilha(lerTabela(texto));

/** Processos que aparecem em mais de uma linha: chave -> linhas (outra edicao, ou varios documentos na mesma). */
export function repetidos(linhas: LinhaDiario[]): Map<string, LinhaDiario[]> {
  const mapa = new Map<string, LinhaDiario[]>();
  for (const l of linhas) mapa.set(l.chaveProcesso, [...(mapa.get(l.chaveProcesso) ?? []), l]);
  for (const [k, v] of [...mapa]) if (v.length < 2) mapa.delete(k);
  return mapa;
}
