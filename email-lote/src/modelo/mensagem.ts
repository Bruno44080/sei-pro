/**
 * Assunto e mensagem de cada e-mail: o texto da pessoa com `##campo##` trocado pelo que veio do ofício.
 * Campo vazio no ofício vira o substituto (vocativo) ou some, e a linha que ficou só com espaço some junto.
 */

import { MAX_ASSUNTO } from "./constantes";
import type { CabecalhoOficio } from "./tipos";

export const CAMPOS = ["nome", "tratamento", "cargo", "vocativo", "oficio", "assunto", "numero", "processo", "unidade"] as const;
export type CampoMensagem = (typeof CAMPOS)[number];

export const DESCRICAO_CAMPO: Record<CampoMensagem, string> = {
  nome: "nome do destinatário",
  tratamento: "tratamento (Ilustríssimo Senhor...)",
  cargo: "cargo do destinatário",
  vocativo: "vocativo do ofício (Prezado Senhor,)",
  oficio: "identificação do ofício",
  assunto: "assunto do ofício",
  numero: "nº SEI do ofício",
  processo: "número do processo",
  unidade: "sigla da sua unidade",
};

export interface DadosMensagem {
  cabecalho: CabecalhoOficio;
  numero: string;
  titulo: string;
  processo: string;
  unidade: string;
}

export function valoresDe(d: DadosMensagem): Record<CampoMensagem, string> {
  const dest = d.cabecalho.destinatario;
  return {
    nome: dest?.nome ?? "",
    tratamento: dest?.tratamento ?? "",
    cargo: dest?.cargo[0] ?? "",
    vocativo: d.cabecalho.vocativo || "Prezado(a) Senhor(a),",
    // Sem a linha "Ofício nº..." no texto, o título da árvore serve.
    oficio: d.cabecalho.identificacao || d.titulo,
    assunto: d.cabecalho.assunto,
    numero: d.numero,
    processo: d.processo,
    unidade: d.unidade,
  };
}

export function preencher(modelo: string, valores: Record<CampoMensagem, string>): string {
  const texto = modelo.replace(/##\s*([a-z]+)\s*##/gi, (todo, campo: string) => {
    const c = campo.toLowerCase() as CampoMensagem;
    return (CAMPOS as readonly string[]).includes(c) ? valores[c] : todo;
  });
  return texto
    .split("\n")
    .map((l) => l.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Campos `##x##` do texto que não existem (erro de digitação: iriam literais no e-mail). */
export function camposDesconhecidos(modelo: string): string[] {
  const saida = new Set<string>();
  for (const m of modelo.matchAll(/##\s*([^#\s]+)\s*##/g)) {
    if (!(CAMPOS as readonly string[]).includes(m[1].toLowerCase())) saida.add(m[1]);
  }
  return [...saida];
}

export function montarAssunto(modelo: string, valores: Record<CampoMensagem, string>): string {
  const a = preencher(modelo, valores)
    .replace(/\s+/g, " ")
    .replace(/^[\s-]+|[\s-]+$/g, "")
    .trim();
  // "..." e não a reticência tipográfica: o SEI grava em Latin-1 e a trocaria por três pontos, passando do limite.
  return a.length > MAX_ASSUNTO ? `${a.slice(0, MAX_ASSUNTO - 3).trimEnd()}...` : a;
}
