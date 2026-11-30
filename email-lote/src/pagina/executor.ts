/**
 * O que o painel pede à aba do SEI. Só a aba tem a sessão; o painel fica com a planilha, a busca dos nomes e a
 * decisão do que enviar.
 *
 *   contexto      quem, onde, tema
 *   listar        a árvore separada em ofícios, e-mails e outros ({ processo } vazio: o processo aberto na tela)
 *   lerOficio     o cabeçalho de um ofício
 *   lerEmail      os ofícios citados e os destinatários de um e-mail já registrado
 *   opcoes        remetentes e hipóteses legais da tela de e-mail (lidas no primeiro ofício)
 *   enviar        um ofício por e-mail
 */

import { ErroRpc, type Tratador } from "@comum/ponte/rpc";
import { abrirArvore } from "@nucleo/dominio/arvore";
import { decodificarEntidades } from "@nucleo/sessao/dom";
import type { ContextoEmail, NivelEmail, PedidoEnvio } from "../modelo/tipos";
import { enviarOficio, lerEmail, lerOficio, listarProcesso, opcoesFormulario, type SessaoSei } from "./sei";

export interface DepsExecutor {
  ctx: ContextoEmail;
  sei: SessaoSei;
  /** Link da árvore do processo aberto na tela (o `src` do #ifrArvore), ou null fora de um processo. */
  arvoreDaTela(): string | null;
  /** Recarrega a árvore da tela se ela é a deste processo (id_procedimento); diz se recarregou. */
  recarregarArvore(idProcedimento: string): boolean;
}

const texto = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const lista = (v: unknown): string[] => (Array.isArray(v) ? v.map((x) => String(x).trim()).filter(Boolean) : []);

function exigir(a: Record<string, unknown>, ...campos: string[]): void {
  for (const c of campos) if (!texto(a[c])) throw new ErroRpc("ARGUMENTO_INVALIDO", `Falta o campo ${c}.`);
}

export function arvoreDaTela(doc: Document): string | null {
  const src = doc.querySelector("#ifrArvore")?.getAttribute("src") ?? "";
  return /acao=procedimento_visualizar/.test(src) ? decodificarEntidades(src) : null;
}

/**
 * Depois do lote, a árvore aberta na tela ainda não mostra os e-mails novos: recarrega o #ifrArvore, mas só se ele é
 * do mesmo processo (a pessoa pode ter navegado para outro durante o envio). O `src` assinado é o mesmo; o
 * `location.reload` mantém as pastas como o SEI as abre.
 */
export function recarregarArvore(doc: Document, idProcedimento: string): boolean {
  const ifr = doc.querySelector<HTMLIFrameElement>("#ifrArvore");
  const src = decodificarEntidades(ifr?.getAttribute("src") ?? "");
  if (!ifr || !idProcedimento || new URLSearchParams(src.split("?")[1] ?? "").get("id_procedimento") !== idProcedimento) return false;
  try {
    ifr.contentWindow?.location.reload();
  } catch {
    ifr.setAttribute("src", src);
  }
  return true;
}

export function tratadoresEmail(d: DepsExecutor): Record<string, Tratador> {
  const args = (v: unknown) => (v ?? {}) as Record<string, unknown>;
  return {
    contexto: () => d.ctx,
    recarregarArvore: (v) => d.recarregarArvore(texto(args(v).idProcedimento)),
    listar: async (v) => {
      const processo = texto(args(v).processo);
      if (processo) return listarProcesso(await d.sei.arvore(processo, { forcar: true }));
      const link = d.arvoreDaTela();
      if (!link) throw new ErroRpc("SEM_PROCESSO", "Abra o processo no SEI ou digite o número dele.");
      return listarProcesso(await abrirArvore(d.sei.http, link));
    },
    lerOficio: (v) => {
      const a = args(v);
      exigir(a, "processo", "id");
      return lerOficio(d.sei, texto(a.processo), texto(a.id));
    },
    lerEmail: (v) => {
      const a = args(v);
      exigir(a, "processo", "id");
      return lerEmail(d.sei, texto(a.processo), texto(a.id));
    },
    opcoes: (v) => {
      const a = args(v);
      exigir(a, "processo", "id");
      return opcoesFormulario(d.sei, texto(a.processo), texto(a.id));
    },
    enviar: (v) => {
      const a = args(v);
      exigir(a, "processo", "idDocumento", "assunto", "mensagem");
      const nivel: NivelEmail = a.nivel === "restrito" ? "restrito" : "publico";
      const pedido: PedidoEnvio = {
        processo: texto(a.processo),
        idDocumento: texto(a.idDocumento),
        para: lista(a.para),
        assunto: texto(a.assunto),
        mensagem: typeof a.mensagem === "string" ? a.mensagem : "",
        remetente: texto(a.remetente),
        nivel,
        hipotese: texto(a.hipotese) || undefined,
        anexos: lista(a.anexos),
      };
      return enviarOficio(d.sei, pedido);
    },
  };
}
