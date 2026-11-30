/**
 * O texto do despacho de publicação da GOOF, pelo modelo da casa:
 *
 *   Prezados(as) Senhores(as):
 *   Em atenção ao Despacho 12 (9747000), informamos que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão)
 *   publicado(s) no Diário Oficial do Município de Maringá edição n.º 4936 de 01 de outubro de 2026:
 *   - Decreto 1816 (9752753)
 *   Atenciosamente.
 *
 * Com mais de uma edição, uma lista por edição; com atos ainda por sair (despacho parcial), a frase "será(ão)
 * publicado(s) oportunamente" e a lista deles. Pura: o texto sai daqui; a versão com links (a edição para o PDF do
 * Diário e os atos como referência interna do SEI) usa as mesmas partes.
 */

import { normDoc } from "./despacho";
import type { DespachoLido, PlanoDespacho } from "./tipos";

const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "2026-10-01" -> "01 de outubro de 2026" ("" se a data não foi entendida). */
export function dataPorExtenso(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return "";
  return `${m[3]} de ${MESES[Number(m[2]) - 1]} de ${m[1]}`;
}

/** O PDF da edição no site da Prefeitura ("domm 4971.pdf"). */
export const linkDaEdicao = (edicao: string): string =>
  `https://venus.maringa.pr.gov.br/arquivos/orgao_oficial/arquivos/domm%20${edicao.replace(/\D/g, "")}.pdf`;

export interface AtoDoDespacho {
  titulo: string;
  numero: string;
  /** id_documento interno (para a referência interna no editor do SEI). */
  id?: string;
}

export interface EdicaoDoDespacho {
  edicao: string;
  /** AAAA-MM-DD. */
  data: string;
  atos: AtoDoDespacho[];
}

/** O despacho em partes (o texto e o HTML saem daqui). */
export interface PartesDespacho {
  pedidos: AtoDoDespacho[];
  edicoes: EdicaoDoDespacho[];
  pendentes: AtoDoDespacho[];
}

const ato = (titulo: string | undefined, numero: string, id?: string): AtoDoDespacho => ({
  titulo: titulo ?? "Documento",
  numero,
  ...(id ? { id } : {}),
});

/** Agrupa os atos por edição (na ordem em que aparecem), sem repetir documento nem pedido. */
export function partesDoPlano(p: PlanoDespacho): PartesDespacho {
  const edicoes: EdicaoDoDespacho[] = [];
  const vistos = new Set<string>();
  for (const d of p.atos) {
    const n = normDoc(d.linha.documento);
    if (vistos.has(n)) continue;
    vistos.add(n);
    const edicao = d.linha.edicao.replace(/\D/g, "") || d.linha.edicao;
    let g = edicoes.find((e) => e.edicao === edicao && e.data === d.linha.publicacao);
    if (!g) {
      g = { edicao, data: d.linha.publicacao, atos: [] };
      edicoes.push(g);
    }
    g.atos.push(ato(d.titulo, d.linha.documento, d.id));
  }
  const unicosPedidos = new Map<string, DespachoLido>();
  for (const s of p.pedidos) if (!unicosPedidos.has(s.numero)) unicosPedidos.set(s.numero, s);
  return {
    pedidos: [...unicosPedidos.values()].sort((a, b) => a.posicao - b.posicao).map((s) => ato(s.titulo, s.numero, s.id)),
    edicoes,
    pendentes: p.pendentes.map((d) => ato(d.titulo, d.documento, d.id)),
  };
}

/** Um pedaço de parágrafo: texto, a referência interna a um documento do SEI ou o número da edição (com link). */
type Peca = string | { ref: AtoDoDespacho } | { edicao: string };

/**
 * Um bloco do despacho: um parágrafo de texto, uma linha em branco (o CK5 do SEI só mantém as linhas separadas
 * com parágrafos vazios) ou a lista de atos (lista com recuo, um ato por item).
 */
export type Bloco = { tipo: "texto"; pecas: Peca[] } | { tipo: "vazio"; item?: boolean } | { tipo: "lista"; itens: Peca[][] };

/** "Decreto 1816 (9752753)": o número entre parênteses é o próprio link (não se repete o número). */
const pecasDoAto = (a: AtoDoDespacho): Peca[] => [`${a.titulo} (`, { ref: a }, ")"];

/** Os nomes juntos por vírgula e "e", cada um com a sua referência. */
function emLista(atos: AtoDoDespacho[]): Peca[] {
  const pecas: Peca[] = [];
  atos.forEach((a, i) => {
    if (i > 0) pecas.push(i === atos.length - 1 ? " e " : ", ");
    pecas.push(...pecasDoAto(a));
  });
  return pecas;
}

const cabecaEdicao = (e: EdicaoDoDespacho, maiuscula = false): Peca[] => [
  `${maiuscula ? "E" : "e"}dição n.º `,
  { edicao: e.edicao },
  e.data ? ` de ${dataPorExtenso(e.data)}` : "",
];

/**
 * O despacho em blocos, no leiaute do modelo da GOOF: saudação, frase (com a primeira edição), lista de atos, as
 * outras edições cada uma com a sua lista, o que ainda vai sair, e o fecho, com linhas em branco entre eles. A mesma
 * estrutura sai em texto (prévia) e em HTML (o documento).
 */
export function blocos(p: PartesDespacho): Bloco[] {
  const vazio: Bloco = { tipo: "vazio" };
  const texto = (...pecas: Peca[]): Bloco => ({ tipo: "texto", pecas });
  const lista = (atos: AtoDoDespacho[]): Bloco => ({ tipo: "lista", itens: atos.map(pecasDoAto) });
  const atencao: Peca[] = p.pedidos.length ? ["Em atenção ao ", ...emLista(p.pedidos), ", informamos"] : ["Informamos"];
  const frase: Peca[] = [
    ...atencao,
    " que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão) publicado(s) no Diário Oficial do Município de Maringá",
  ];
  const bs: Bloco[] = [texto("Prezados(as) Senhores(as):"), vazio, vazio];
  const [primeira, ...outras] = p.edicoes;
  if (primeira) {
    bs.push(
      outras.length ? texto(...frase, ": ", ...cabecaEdicao(primeira, true), ":") : texto(...frase, " ", ...cabecaEdicao(primeira), ":"),
      vazio,
      lista(primeira.atos),
    );
  } else bs.push(texto(...frase, ":"));
  for (const e of outras) bs.push(vazio, texto(...cabecaEdicao(e, true), ":"), vazio, lista(e.atos));
  if (p.pendentes.length)
    bs.push(vazio, texto("O(s) ato(s) abaixo relacionado(s) será(ão) publicado(s) oportunamente:"), vazio, lista(p.pendentes));
  bs.push({ tipo: "vazio", item: true }, vazio, texto("Atenciosamente."));
  return bs;
}

const textoDaPeca = (x: Peca): string => (typeof x === "string" ? x : "ref" in x ? x.ref.numero : x.edicao);

/** O despacho em texto puro (a prévia): um parágrafo por linha, os atos com "- ", sem as linhas em branco. */
export function textoDoDespacho(p: PartesDespacho): string {
  const linhas: string[] = [];
  for (const b of blocos(p)) {
    if (b.tipo === "texto") linhas.push(b.pecas.map(textoDaPeca).join(""));
    else if (b.tipo === "lista") for (const i of b.itens) linhas.push(`- ${i.map(textoDaPeca).join("")}`);
  }
  return linhas.join("\n");
}

const escapar = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * A referência interna do SEI: o próprio número vira o link (`ancoraSei`, id interno do documento; colado fora do
 * editor aparece como `#{id|numero}#`). Sem envoltório: o CK5 do SEI monta o link sozinho a partir da âncora, e um
 * `<span>` em volta fazia o número aparecer duas vezes. Sem o id interno, fica só o número.
 */
export const referenciaSei = (a: AtoDoDespacho): string =>
  a.id && /^\d+$/.test(a.id)
    ? `<a class="ancoraSei" id="lnkSei${a.id}" style="text-indent:0px;">${escapar(a.numero)}</a>`
    : escapar(a.numero);

const htmlDaPeca = (x: Peca): string =>
  typeof x === "string"
    ? escapar(x)
    : "ref" in x
      ? referenciaSei(x.ref)
      : `<a href="${escapar(linkDaEdicao(x.edicao))}" target="_blank">${escapar(x.edicao)}</a>`;

/** As classes de parágrafo do editor do SEI: `corpo` para o texto, `item` para os atos da lista. */
export interface ClassesDespacho {
  corpo: string;
  item: string;
}

/**
 * Escolhe as classes entre as que o editor da seção permite (`estilos`), na ordem de preferência; sem lista, usa o
 * estilo padrão da seção ou o do SEI.
 */
export function classesDoEditor(estilos: readonly string[], padrao?: string): ClassesDespacho {
  const escolher = (preferidas: string[]) =>
    preferidas.find((c) => estilos.includes(c)) ?? (estilos.length ? (padrao ?? estilos[0]) : (padrao ?? preferidas[0]));
  return {
    corpo: escolher(["Texto_Justificado_Recuo_Primeira_Linha", "Texto_Justificado"]),
    item: escolher(["Texto_Justificado", "Texto_Alinhado_Esquerda", "Texto_Justificado_Recuo_Primeira_Linha"]),
  };
}

/** Recuo da lista de atos, como o modelo da GOOF. */
const RECUO_LISTA = "margin-left:80px;";

/** O despacho em HTML, para o corpo do documento no editor do SEI (CK5). */
export function htmlDoDespacho(p: PartesDespacho, classes: ClassesDespacho): string {
  const par = (classe: string, conteudo: string) => `<p class="${escapar(classe)}">${conteudo}</p>`;
  return blocos(p)
    .map((b) => {
      if (b.tipo === "vazio") return par(b.item ? classes.item : classes.corpo, "&nbsp;");
      if (b.tipo === "texto") return par(classes.corpo, b.pecas.map(htmlDaPeca).join(""));
      return `<ul style="${RECUO_LISTA}">${b.itens.map((i) => `<li>${par(classes.item, i.map(htmlDaPeca).join(""))}</li>`).join("")}</ul>`;
    })
    .join("\n");
}
