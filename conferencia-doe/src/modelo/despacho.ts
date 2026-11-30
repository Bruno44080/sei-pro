/**
 * Despachos do processo: quais sao, quem os gerou e o que dizem. Pure: o texto e a unidade entram, a classe sai.
 *
 * Duas classes interessam (as regexes abaixo sao o ponto a calibrar com despachos reais da casa):
 *   - "aviso":       despacho da unidade publicadora (GOOF) avisando que o documento foi publicado;
 *   - "solicitacao": despacho de outra unidade, enderecado a publicadora (GOOF, DOMM, Diario Oficial), pedindo a
 *                    publicacao de um documento.
 * O resto e "outro" (ciencia, devolucao, arquivamento...) e e pulado na busca.
 */

import type { ClasseDespacho } from "./tipos";

/** Minusculas, sem acento, espacos colapsados: as regexes abaixo valem para esta forma. */
const ESPACOS = new RegExp("[ \t\u00a0]+", "g");
const ACENTOS = new RegExp("[\u0300-\u036f]", "g");
export function normalizarTexto(s: string): string {
  return s.normalize("NFD").replace(ACENTOS, "").toLowerCase().replace(ESPACOS, " ");
}

/** O nome na arvore ("Despacho 1234", "Despacho de Encaminhamento 12"): tipo Despacho, qualquer variacao. */
export const ehDespacho = (titulo: string): boolean => /^\s*despacho\b/i.test(titulo);

const DIARIO = /diario oficial|\bdom\b|\bdoe\b|\bdiario\b|imprensa oficial|edicao/;
const NAO_PUBLICADO =
  /nao (foi|foram|sera|serao|esta|estao) publicad|nao publicad|sera(o)? publicad|para ser(em)? publicad|aguard\w+ publica|pendente de publica|ainda nao/;
const PUBLICADO = /\bpublicad[oa]s?\b|\bpublicou\b|\bpublicacao\b[^.\n]{0,40}\b(realizada|efetuada|concluida|ocorreu)\b/;
const PEDIDO =
  /\b(solicit\w*|requisit\w*|requer\w*|encaminh\w*|providenci\w*|pedid\w*|pedimos|determin\w*|autoriz\w*|remet\w*|segue\w*|favor)\b[^.\n]{0,200}\bpublica\w*/;
const PARA_PUBLICAR = /\bpara\b[^.\n]{0,40}\b(fins de )?public\w*/;

/**
 * Onde começa, no aviso parcial, a lista do que ainda vai sair ("O(s) ato(s) abaixo relacionado(s) será(ão)
 * publicado(s) oportunamente:"). Vale sobre o texto normalizado.
 */
const PENDENTE = /\bserao?\b[^.\n]{0,40}publicad|oportunamente|aguardando (a )?publicacao|pendentes? de publicacao/;

/**
 * O aviso em duas partes: o que foi publicado (até a frase do que "será publicado") e o que ainda vai sair. Sem a
 * frase, tudo é publicado. Devolve trechos do texto original.
 */
export function partesDoAviso(texto: string): { publicado: string; pendente: string } {
  const linhas = texto.split(/\r?\n/);
  const i = linhas.findIndex((l) => PENDENTE.test(normalizarTexto(l)));
  if (i < 0) return { publicado: texto, pendente: "" };
  // Tudo num parágrafo ("...está publicado...; o Decreto X será publicado oportunamente."): corta na frase. A
  // normalização mantém o comprimento do texto em forma composta; se não mantiver, corta a linha inteira.
  const linha = linhas[i];
  const n = normalizarTexto(linha);
  let corte = 0;
  const m = PENDENTE.exec(n);
  if (m && n.length === linha.length) {
    const antes = n.slice(0, m.index);
    corte = Math.max(antes.lastIndexOf(". "), antes.lastIndexOf("; ")) + 1;
  }
  return {
    publicado: [...linhas.slice(0, i), linha.slice(0, corte)].join("\n"),
    pendente: [linha.slice(corte), ...linhas.slice(i + 1)].join("\n"),
  };
}

/**
 * Quem recebe o pedido de publicação (texto normalizado): a GOOF, o DOMM, o Diário/Órgão/Imprensa Oficial. A sigla da
 * unidade publicadora configurada no painel entra junto.
 */
const DESTINOS = ["goof", "domm", "diario oficial", "orgao oficial", "imprensa oficial"];
/** O que pode vir entre a preposição e o destino: "à Gerência do Órgão Oficial", "ao setor de Diário Oficial". */
const ORGAO = "(?:(?:gerencia|divisao|setor|departamento|diretoria|secao|unidade|equipe|servico|coordenadoria)\\s+(?:d[aeo]s?\\s+)?)?";

/**
 * O despacho é endereçado à unidade publicadora? Vale quando o destino aparece logo depois de uma preposição de
 * endereçamento ("À GOOF", "Ao Diário Oficial", "encaminhe-se à Gerência do Órgão Oficial", "Para: DOMM",
 * "Destinatário: GOOF"), ou abre uma das primeiras linhas (o cabeçalho de endereçamento). Mencionar a publicação
 * ("após a publicação no Diário Oficial, arquive-se") não basta.
 */
export function enderecadoAPublicadora(texto: string, publicadora = ""): boolean {
  const sigla = normalizarTexto(publicadora.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const alvos = [...DESTINOS.map((d) => d.replace(/ /g, "\\s+")), ...(sigla ? [sigla] : [])].join("|");
  const destino = `${ORGAO}(?:${alvos})\\b`;
  const t = normalizarTexto(texto);
  if (new RegExp(`(?:^|[^a-z0-9])(?:a|ao|aos|as|para(?:\\s+[ao])?|destinatario|destino|unidade)\\s*:?\\s+(?:[ao]\\s+)?${destino}`).test(t))
    return true;
  const cabecalho = t
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 8);
  const abre = new RegExp(`^${destino}`);
  return cabecalho.some((l) => abre.test(l));
}

export function classificar(texto: string, daPublicadora: boolean, publicadora = ""): ClasseDespacho {
  if (daPublicadora) {
    const t = normalizarTexto(partesDoAviso(texto).publicado);
    if (PUBLICADO.test(t) && DIARIO.test(t) && !NAO_PUBLICADO.test(t)) return "aviso";
    return "outro";
  }
  const t = normalizarTexto(texto);
  // Só é pedido o despacho endereçado à publicadora: outros que só falam em publicação não contam.
  if ((PEDIDO.test(t) || PARA_PUBLICAR.test(t)) && enderecadoAPublicadora(texto, publicadora)) return "solicitacao";
  return "outro";
}

const MESES = ["janeiro", "fevereiro", "marco", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/**
 * HTML do documento -> só o que se lê. Fora: <head> (o <title> e os estilos do SEI viravam texto), <style>,
 * <script> e comentários. O texto em si sai de `paraTexto` (o `textoDoHtml` do núcleo, que precisa de DOM).
 */
export function limparHtml(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<head\b[\s\S]*?<\/head>/gi, "")
    .replace(/<(style|script|noscript|title)\b[\s\S]*?<\/\1>/gi, "");
}

/**
 * Corta o bloco de assinatura e autenticação do SEI ("Documento assinado eletronicamente por..., em 17/11/2026" e
 * "A autenticidade deste documento... código verificador 9747436"): não é conteúdo do despacho, e as datas e números
 * dele confundiriam as citações.
 */
export function semAssinatura(texto: string): string {
  const i = texto.search(/documento assinado eletronicamente|a autenticidade deste documento|a autenticidade do documento/i);
  return (i >= 0 ? texto.slice(0, i) : texto).trim();
}

/** Numero SEI comparavel: so digitos, sem zeros a esquerda. */
export const normDoc = (s: string): string => s.replace(/\D/g, "").replace(/^0+/, "");

/** Edicoes, datas e numeros SEI (candidatos) citados no texto, para casar com a planilha e a arvore. */
export function citacoes(texto: string): { edicoes: string[]; datas: string[]; documentos: string[] } {
  const t = normalizarTexto(texto);
  const edicoes = new Set<string>();
  for (const m of t.matchAll(/(?:diario oficial|edicao|\bdom\b|\bdoe\b)\D{0,25}?(\d{1,3}(?:\.\d{3})+|\d{2,5})(?!\d)/g))
    edicoes.add(m[1].replace(/\./g, ""));
  const datas = new Set<string>();
  // Só a data do Diário ("do dia 18/11/2026", "edição n.º 4936 de 01 de outubro de 2026"): a de assinatura ou a do
  // fecho ("Maringá, 30 de setembro de 2026") não diz em que dia se pediu ou se deu a publicação.
  const doDiario = (i: number) => /edicao|diario|\bdia\b/.test(t.slice(Math.max(0, i - 30), i));
  for (const m of t.matchAll(/(?<!\d)(\d{2})\/(\d{2})\/(\d{4})(?!\d)/g)) if (doDiario(m.index ?? 0)) datas.add(`${m[3]}-${m[2]}-${m[1]}`);
  for (const m of t.matchAll(new RegExp(`(?<!\\d)(\\d{1,2})(?:o|º)? de (${MESES.join("|")}) de (\\d{4})`, "g")))
    if (doDiario(m.index ?? 0)) datas.add(`${m[3]}-${String(MESES.indexOf(m[2]) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`);
  const documentos = new Set<string>();
  for (const m of t.matchAll(/(?<![\d./-])\d{6,9}(?![\d/-])/g)) documentos.add(normDoc(m[0]));
  return { edicoes: [...edicoes], datas: [...datas], documentos: [...documentos] };
}

const escapar = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * A unidade geradora e a publicadora? Vale a sigla inteira ("GOOF") ou como parte de uma sigla hierarquica
 * ("PMM/GOOF"). Sem unidade geradora na arvore (SEI 4.x), olha o titulo e as linhas de assinatura.
 */
export function unidadeEhPublicadora(sigla: string, unidade: string, titulo = "", assinaturas: readonly string[] = []): boolean {
  const alvo = sigla.trim();
  if (!alvo) return false;
  const re = new RegExp(`(^|[^A-Za-z0-9])${escapar(alvo)}($|[^A-Za-z0-9])`, "i");
  if (unidade.trim()) return re.test(unidade);
  return re.test(titulo) || assinaturas.some((a) => re.test(a));
}

/** O texto para o usuário conferir na tela: as quebras de linha ficam (a lista de atos), as linhas vazias saem. */
export function trecho(texto: string, max = 800): string {
  const t = texto
    .split(/\r?\n/)
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  return t.length > max ? `${t.slice(0, max - 1)}…` : t;
}
