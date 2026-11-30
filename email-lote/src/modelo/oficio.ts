/**
 * Cabeçalho do ofício: identificação ("Ofício Circular nº 29/2026 - IPPLAM"), destinatário (tratamento, nome, cargo),
 * assunto e vocativo. O modelo do IPPLAM põe cada coisa num parágrafo:
 *
 *   Ofício Circular nº 29/2026 - IPPLAM
 *   Maringá, 11 de outubro de 2026.
 *   Ilustríssimo Senhor            <- tratamento (muda: Ao Senhor, A Sua Excelência o Senhor, Senhora...)
 *   **Fulano de Tal**              <- nome
 *   Superintendente da Secretaria  <- cargo (uma ou mais linhas)
 *   Assunto: **Convite para ...**
 *   Prezado Senhor,                <- vocativo
 *
 * Também aceita o tratamento e o nome na mesma linha ("Ao Senhor Fulano de Tal") e parágrafos quebrados com <br>.
 * Sem linha de tratamento, vale a primeira linha entre a data e o "Assunto:". Nada aqui toca a rede.
 */

import { analisarHtml } from "@nucleo/sessao/dom";
import type { CabecalhoOficio, Destinatario } from "./tipos";

// Regexes só com ASCII (\p{M}, \xNN): o esbuild deixa caractere acentuado cru dentro de regex literal, e o bundle
// da extensão tem de ser ASCII. \p{M} são as marcas combinantes (os acentos separados pelo NFD).
const ACENTOS = /\p{M}/gu;
const semAcento = (s: string): string => s.normalize("NFD").replace(ACENTOS, "").toLowerCase();
const limpar = (s: string): string => s.replace(/\xa0/g, " ").replace(/\s+/g, " ").trim();

/** Palavras que só fazem parte do tratamento (sem acento, minúsculas, sem ponto). */
const NUCLEO_TRATAMENTO = new Set([
  "excelentissimo",
  "excelentissima",
  "excelentissimos",
  "excelentissimas",
  "ilustrissimo",
  "ilustrissima",
  "ilustrissimos",
  "ilustrissimas",
  "exmo",
  "exma",
  "exmos",
  "exmas",
  "ilmo",
  "ilma",
  "ilmos",
  "ilmas",
  "magnifico",
  "magnifica",
  "dignissimo",
  "dignissima",
  "excelencia",
  "senhoria",
  "senhor",
  "senhora",
  "senhores",
  "senhoras",
  "sr",
  "sra",
  "srs",
  "sras",
  "doutor",
  "doutora",
  "dr",
  "dra",
]);
const LIGACOES_TRATAMENTO = new Set(["a", "ao", "aos", "as", "o", "os", "sua", "vossa", "e"]);
/** Cargo que, logo depois do tratamento, ainda é tratamento ("Excelentíssimo Senhor Vereador"). */
const CARGOS_TRATAMENTO = new Set([
  "prefeito",
  "prefeita",
  "vice",
  "vereador",
  "vereadora",
  "deputado",
  "deputada",
  "senador",
  "senadora",
  "secretario",
  "secretaria",
  "presidente",
  "diretor",
  "diretora",
  "superintendente",
  "reitor",
  "reitora",
  "juiz",
  "juiza",
  "promotor",
  "promotora",
  "procurador",
  "procuradora",
  "desembargador",
  "desembargadora",
  "governador",
  "governadora",
  "ministro",
  "ministra",
  "delegado",
  "delegada",
  "comandante",
]);

const RE_IDENTIFICACAO = /^of(?:i|\xed)cio\b/i;
const RE_ASSUNTO = /^assunto\s*:?\s*/i;
/** "Maringá, 11 de outubro de 2026." */
const RE_DATA = /,\s*\d{1,2}\xba?\s+de\s+[a-z\xe7]+\s+de\s+\d{4}/i;
const RE_VOCATIVO = /^(prezad[oa]s?|senhor|senhora|excelent|ilustr|car[oa]s?\b|magn(?:i|\xed)fic|estimad[oa]s?)/i;

/** Linhas de texto dos parágrafos, na ordem, com <br> quebrando a linha. */
export function linhasDoHtml(html: string): string[] {
  const doc = analisarHtml(html);
  const linhas: string[] = [];
  for (const p of doc.querySelectorAll("p")) {
    let atual = "";
    const andar = (n: Node) => {
      for (const f of n.childNodes) {
        if (f.nodeType === 3) atual += f.textContent ?? "";
        else if (f.nodeType === 1) {
          if ((f as Element).tagName.toLowerCase() === "br") {
            linhas.push(limpar(atual));
            atual = "";
          } else andar(f);
        }
      }
    };
    andar(p);
    linhas.push(limpar(atual));
  }
  return linhas.filter(Boolean);
}

/**
 * Divide a linha no tratamento do começo e no resto: "Ao Senhor Fulano" -> ["Ao Senhor", "Fulano"].
 * Sem palavra de tratamento de verdade (só "A", "Ao"), não é tratamento: devolve null.
 */
export function separarTratamento(linha: string): { tratamento: string; resto: string } | null {
  const partes = linha.split(" ");
  let n = 0;
  let nucleo = false;
  for (const p of partes) {
    const t = semAcento(p).replace(/[.,;:]+$/g, "");
    if (NUCLEO_TRATAMENTO.has(t)) nucleo = true;
    else if (!(LIGACOES_TRATAMENTO.has(t) || (nucleo && CARGOS_TRATAMENTO.has(t.replace(/-.*$/, ""))))) break;
    n += 1;
  }
  // "A Sua Excelência o Senhor" termina no "Senhor"; "Ao Senhor" com ligação sobrando no fim ("Ao Senhor o") não vale.
  while (n > 0 && LIGACOES_TRATAMENTO.has(semAcento(partes[n - 1]).replace(/[.,;:]+$/g, ""))) n -= 1;
  if (!nucleo || n === 0) return null;
  return {
    tratamento: partes.slice(0, n).join(" "),
    resto: partes
      .slice(n)
      .join(" ")
      .replace(/^[,;:\s]+/, ""),
  };
}

const tirarPontuacaoFinal = (s: string): string => s.replace(/[\s,;:.]+$/g, "").trim();

export function lerCabecalho(html: string): CabecalhoOficio {
  return lerCabecalhoDeLinhas(linhasDoHtml(html));
}

export function lerCabecalhoDeLinhas(linhas: string[]): CabecalhoOficio {
  const iAssunto = linhas.findIndex((l) => RE_ASSUNTO.test(l) && /^assunto/i.test(l));
  const iIdent = linhas.findIndex((l, i) => RE_IDENTIFICACAO.test(l) && l.length <= 140 && (iAssunto < 0 || i < iAssunto));
  const iData = linhas.findIndex((l, i) => RE_DATA.test(l) && l.length <= 120 && (iAssunto < 0 || i < iAssunto));

  let assunto = "";
  if (iAssunto >= 0) {
    assunto = linhas[iAssunto].replace(RE_ASSUNTO, "").trim();
    if (!assunto && linhas[iAssunto + 1]) assunto = linhas[iAssunto + 1];
  }

  // O destinatário mora entre a data (ou a identificação) e o "Assunto:".
  const inicio = Math.max(iData, iIdent) + 1;
  const fim = iAssunto >= 0 ? iAssunto : Math.min(linhas.length, inicio + 8);
  const regiao = linhas.slice(inicio, fim);
  const destinatario = lerDestinatario(regiao);

  let vocativo = "";
  for (let i = (iAssunto >= 0 ? iAssunto : fim) + 1; i < Math.min(linhas.length, fim + 6); i++) {
    const l = linhas[i];
    if (RE_VOCATIVO.test(l) && l.length <= 80 && /[,:]$/.test(l)) {
      vocativo = l;
      break;
    }
  }

  return { identificacao: iIdent >= 0 ? tirarPontuacaoFinal(linhas[iIdent]) : "", destinatario, assunto, vocativo };
}

function lerDestinatario(regiao: string[]): Destinatario | null {
  if (!regiao.length) return null;
  for (let i = 0; i < regiao.length; i++) {
    const s = separarTratamento(regiao[i]);
    if (!s) continue;
    if (s.resto) return { tratamento: s.tratamento, nome: tirarPontuacaoFinal(s.resto), cargo: regiao.slice(i + 1, i + 5) };
    const nome = regiao[i + 1];
    if (!nome) return null;
    return { tratamento: s.tratamento, nome: tirarPontuacaoFinal(nome), cargo: regiao.slice(i + 2, i + 6) };
  }
  // Sem tratamento ("À Secretaria Municipal de Fazenda"): a primeira linha é o destinatário.
  const nome = tirarPontuacaoFinal(regiao[0].replace(/^(?:\xe0s?|aos?|a)\s+(?=\p{Lu})/iu, ""));
  return nome ? { tratamento: "", nome, cargo: regiao.slice(1, 5) } : null;
}
