/**
 * Leitor minimo de .xlsx (so a primeira planilha, so valores): um .xlsx e um zip de XMLs. Usa o
 * `DecompressionStream` do navegador (e do Node), sem biblioteca. Devolve a mesma matriz de celulas do CSV.
 * Datas chegam como serial do Excel (texto numerico): `normalizarData` cuida delas.
 */

const u16 = (b: Uint8Array, o: number): number => b[o] | (b[o + 1] << 8);
const u32 = (b: Uint8Array, o: number): number => (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
const utf8 = (b: Uint8Array): string => new TextDecoder("utf-8").decode(b);

interface EntradaZip {
  nome: string;
  metodo: number;
  tamanhoComprimido: number;
  deslocamento: number;
}

function entradasDoZip(b: Uint8Array): EntradaZip[] {
  let fim = -1;
  for (let i = b.length - 22; i >= Math.max(0, b.length - 65_557); i--) {
    if (u32(b, i) === 0x06054b50) {
      fim = i;
      break;
    }
  }
  if (fim < 0) throw new Error("Nao e um arquivo .xlsx valido (zip sem diretorio central).");
  const total = u16(b, fim + 10);
  let o = u32(b, fim + 16);
  const saida: EntradaZip[] = [];
  for (let i = 0; i < total; i++) {
    if (u32(b, o) !== 0x02014b50) break;
    const nomeLen = u16(b, o + 28);
    const extraLen = u16(b, o + 30);
    const comentLen = u16(b, o + 32);
    saida.push({
      metodo: u16(b, o + 10),
      tamanhoComprimido: u32(b, o + 20),
      deslocamento: u32(b, o + 42),
      nome: utf8(b.subarray(o + 46, o + 46 + nomeLen)),
    });
    o += 46 + nomeLen + extraLen + comentLen;
  }
  return saida;
}

async function extrair(b: Uint8Array, e: EntradaZip): Promise<string> {
  const o = e.deslocamento;
  if (u32(b, o) !== 0x04034b50) throw new Error("Zip corrompido.");
  const ini = o + 30 + u16(b, o + 26) + u16(b, o + 28);
  const dados = b.subarray(ini, ini + e.tamanhoComprimido);
  if (e.metodo === 0) return utf8(dados);
  if (e.metodo !== 8) throw new Error("Compressao de zip nao suportada.");
  const fluxo = new Blob([dados as BlobPart]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return utf8(new Uint8Array(await new Response(fluxo).arrayBuffer()));
}

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const decodificar = (s: string): string =>
  s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, e: string) => {
    if (e[0] !== "#") return ENTIDADES[e.toLowerCase()] ?? "";
    return String.fromCodePoint(e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
  });

/** Texto de um <si> ou <is>: junta todos os <t> (texto formatado vem em pedacos). */
const textoDe = (xml: string): string => [...xml.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map((m) => decodificar(m[1])).join("");

/** "C12" -> indice da coluna (0 = A). */
function colunaDe(ref: string): number {
  let n = 0;
  for (const c of /^[A-Z]+/i.exec(ref)?.[0] ?? "") n = n * 26 + (c.toUpperCase().charCodeAt(0) - 64);
  return n - 1;
}

/** `aba`: 0 = a primeira (a planilha de entrada só usa a primeira; as provas leem as outras). */
export async function lerXlsx(bytes: Uint8Array, aba = 0): Promise<string[][]> {
  const entradas = entradasDoZip(bytes);
  const achar = (re: RegExp) =>
    entradas.filter((e) => re.test(e.nome)).sort((a, b) => a.nome.localeCompare(b.nome, "en", { numeric: true }));
  const folha = achar(/^xl\/worksheets\/sheet\d+\.xml$/)[aba];
  if (!folha) throw new Error("O arquivo nao tem planilha.");
  const compartilhadas = achar(/^xl\/sharedStrings\.xml$/)[0];
  const textos = compartilhadas
    ? [...(await extrair(bytes, compartilhadas)).matchAll(/<si(?:\s[^>]*)?>([\s\S]*?)<\/si>/g)].map((m) => textoDe(m[1]))
    : [];
  const xml = await extrair(bytes, folha);
  const linhas: string[][] = [];
  for (const lm of xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)) {
    const linha: string[] = [];
    for (const cm of lm[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const attrs = cm[1];
      const col = colunaDe(/\br="([^"]+)"/.exec(attrs)?.[1] ?? "A1");
      const tipo = /\bt="([^"]+)"/.exec(attrs)?.[1] ?? "";
      const corpo = cm[2] ?? "";
      const v = /<v>([\s\S]*?)<\/v>/.exec(corpo)?.[1] ?? "";
      linha[col] = tipo === "s" ? (textos[Number(v)] ?? "") : tipo === "inlineStr" ? textoDe(corpo) : decodificar(v);
    }
    for (let i = 0; i < linha.length; i++) linha[i] ??= "";
    linhas.push(linha);
  }
  return linhas.filter((l) => l.some((c) => c.trim()));
}
