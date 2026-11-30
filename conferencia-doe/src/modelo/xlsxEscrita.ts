/**
 * Gerador mínimo de .xlsx com várias abas: um zip sem compressão (método 0, com CRC32) dos XMLs do Office Open XML.
 * Sem biblioteca. Células de texto em linha (inlineStr), números como número, cabeçalho em negrito, primeira linha
 * congelada, filtro automático e largura das colunas pelo conteúdo. O Excel, o LibreOffice e o Google Planilhas abrem.
 */

export type Celula = string | number | null | undefined;

export interface Aba {
  /** Até 31 caracteres, sem : \ / ? * [ ] (o Excel recusa); `nomeDeAba` limpa. */
  nome: string;
  cabecalho: string[];
  linhas: Celula[][];
}

const TABELA_CRC = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(b: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < b.length; i++) c = TABELA_CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** Zip "stored" (sem compressão): basta para planilhas de alguns MB e não depende de CompressionStream. */
export function zipar(arquivos: Array<{ nome: string; dados: Uint8Array }>): Uint8Array {
  const enc = new TextEncoder();
  const partes: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let deslocamento = 0;
  for (const a of arquivos) {
    const nome = enc.encode(a.nome);
    const crc = crc32(a.dados);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 0x0800, true); // nomes em UTF-8
    local.setUint32(14, crc, true);
    local.setUint32(18, a.dados.length, true);
    local.setUint32(22, a.dados.length, true);
    local.setUint16(26, nome.length, true);
    partes.push(new Uint8Array(local.buffer), nome, a.dados);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    c.setUint16(6, 20, true);
    c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true);
    c.setUint32(20, a.dados.length, true);
    c.setUint32(24, a.dados.length, true);
    c.setUint16(28, nome.length, true);
    c.setUint32(42, deslocamento, true);
    central.push(new Uint8Array(c.buffer), nome);
    deslocamento += 30 + nome.length + a.dados.length;
  }
  const tamCentral = central.reduce((n, p) => n + p.length, 0);
  const fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true);
  fim.setUint16(8, arquivos.length, true);
  fim.setUint16(10, arquivos.length, true);
  fim.setUint32(12, tamCentral, true);
  fim.setUint32(16, deslocamento, true);
  const tudo = [...partes, ...central, new Uint8Array(fim.buffer)];
  const saida = new Uint8Array(tudo.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of tudo) {
    saida.set(p, o);
    o += p.length;
  }
  return saida;
}

/** Texto para XML. Caracteres de controle (fora tab e quebra de linha) quebrariam o arquivo: saem. */
const INVALIDOS_XML = new RegExp("[^\\t\\n\\r\\u0020-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", "gu");
const xml = (s: string): string =>
  s.replace(INVALIDOS_XML, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** "A", "B", ..., "Z", "AA"... */
export function letraDaColuna(i: number): string {
  let s = "";
  for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s;
  return s;
}

/** Nome aceito pelo Excel, único no livro. */
export function nomeDeAba(nome: string, usados: Set<string>): string {
  const base =
    nome
      .replace(/[:\\/?*[\]]/g, " ")
      .trim()
      .slice(0, 31) || "Aba";
  let n = base;
  for (let i = 2; usados.has(n.toLowerCase()); i++) n = `${base.slice(0, 31 - String(i).length - 1)} ${i}`;
  usados.add(n.toLowerCase());
  return n;
}

function folha(aba: Aba): string {
  const todas = [aba.cabecalho, ...aba.linhas];
  const colunas = Math.max(1, ...todas.map((l) => l.length));
  const larguras = Array.from({ length: colunas }, (_, c) => {
    const maior = Math.max(
      ...todas.map((l) =>
        String(l[c] ?? "")
          .split("\n")
          .reduce((m, x) => Math.max(m, x.length), 0),
      ),
    );
    return Math.min(80, Math.max(8, maior + 2));
  });
  const celula = (v: Celula, ref: string, estilo: number) => {
    const s = estilo ? ` s="${estilo}"` : "";
    if (typeof v === "number" && Number.isFinite(v)) return `<c r="${ref}"${s}><v>${v}</v></c>`;
    const t = v === null || v === undefined ? "" : String(v);
    if (!t) return estilo ? `<c r="${ref}"${s}/>` : "";
    // Célula com quebra de linha: estilo com "quebrar texto" para aparecer em linhas.
    const est = estilo || (t.includes("\n") ? 2 : 0);
    return `<c r="${ref}" t="inlineStr"${est ? ` s="${est}"` : ""}><is><t xml:space="preserve">${xml(t)}</t></is></c>`;
  };
  const linhas = todas
    .map((l, i) => {
      const r = i + 1;
      const cel = l.map((v, c) => celula(v, `${letraDaColuna(c)}${r}`, i === 0 ? 1 : 0)).join("");
      return `<row r="${r}">${cel}</row>`;
    })
    .join("");
  const ultima = `${letraDaColuna(colunas - 1)}${todas.length}`;
  return (
    '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
    `<cols>${larguras.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols>` +
    `<sheetData>${linhas}</sheetData>` +
    (aba.linhas.length ? `<autoFilter ref="A1:${ultima}"/>` : "") +
    "</worksheet>"
  );
}

const ESTILOS =
  '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
  '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
  '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
  '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
  '<fill><patternFill patternType="solid"><fgColor rgb="FFE7ECF3"/><bgColor indexed="64"/></patternFill></fill></fills>' +
  '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
  '<cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>' +
  '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/>' +
  '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs>' +
  "</styleSheet>";

/** As abas -> bytes do .xlsx. */
export function gerarXlsx(abas: Aba[]): Uint8Array {
  const enc = new TextEncoder();
  const usados = new Set<string>();
  const nomes = abas.map((a) => nomeDeAba(a.nome, usados));
  const arquivos: Array<{ nome: string; dados: Uint8Array }> = [
    {
      nome: "[Content_Types].xml",
      dados: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
          '<Default Extension="xml" ContentType="application/xml"/>' +
          '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
          '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
          abas
            .map(
              (_, i) =>
                `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`,
            )
            .join("") +
          "</Types>",
      ),
    },
    {
      nome: "_rels/.rels",
      dados: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>' +
          "</Relationships>",
      ),
    },
    {
      nome: "xl/workbook.xml",
      dados: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">' +
          `<sheets>${nomes.map((n, i) => `<sheet name="${xml(n)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join("")}</sheets>` +
          (abas.some((a) => a.linhas.length)
            ? `<definedNames>${abas
                .map((a, i) =>
                  a.linhas.length
                    ? `<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${xml(nomes[i].replace(/'/g, "''"))}'!$A$1:$${letraDaColuna(Math.max(1, a.cabecalho.length) - 1)}$${a.linhas.length + 1}</definedName>`
                    : "",
                )
                .join("")}</definedNames>`
            : "") +
          "</workbook>",
      ),
    },
    {
      nome: "xl/_rels/workbook.xml.rels",
      dados: enc.encode(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
          abas
            .map(
              (_, i) =>
                `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`,
            )
            .join("") +
          `<Relationship Id="rId${abas.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>` +
          "</Relationships>",
      ),
    },
    { nome: "xl/styles.xml", dados: enc.encode(ESTILOS) },
    ...abas.map((a, i) => ({ nome: `xl/worksheets/sheet${i + 1}.xml`, dados: enc.encode(folha(a)) })),
  ];
  return zipar(arquivos);
}
