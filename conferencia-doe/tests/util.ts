/**
 * Mesmos utilitarios da sei-comum (o contador de falhas e um so), mais o analisador do nucleo apontando para o
 * linkedom, para `textoDoHtml` funcionar fora do navegador.
 */
import { definirAnalisador } from "@nucleo/sessao/dom";
import { DOMParser } from "linkedom";

export { botao, checar, disparar, escolher, instalarDom, lanca, resumo, secao, tique } from "../../sei-comum/tests/util";

const parser = new DOMParser();
definirAnalisador((html) => parser.parseFromString(html, "text/html") as unknown as Document);
