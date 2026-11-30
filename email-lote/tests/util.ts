/**
 * Mesmos utilitarios da sei-comum (o contador de falhas e um so), mais o analisador do nucleo apontando para o
 * linkedom, para o nucleo e a leitura do oficio funcionarem fora do navegador.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { definirAnalisador } from "@nucleo/sessao/dom";
import type { Pagina } from "@nucleo/sessao/http";
import { DOMParser } from "linkedom";

export { botao, checar, disparar, escolher, instalarDom, lanca, resumo, secao } from "../../sei-comum/tests/util";

const parser = new DOMParser();
export const analisar = (html: string): Document => parser.parseFromString(html, "text/html") as unknown as Document;
definirAnalisador(analisar);

const AQUI = dirname(fileURLToPath(import.meta.url));
/** As telas salvas do SEI vêm em ISO-8859-1. */
export const fixture = (nome: string): string => new TextDecoder("windows-1252").decode(readFileSync(join(AQUI, "fixtures", nome)));

export function pagina(url: string, html: string): Pagina {
  let doc: Document | null = null;
  return {
    url,
    status: 200,
    html,
    get doc() {
      if (!doc) doc = analisar(html);
      return doc;
    },
  };
}

export const tique = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
