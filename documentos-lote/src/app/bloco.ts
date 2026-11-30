/**
 * Bloco de assinatura do lote (opcional, `config.bloco`): cada documento criado entra no bloco logo depois de criado,
 * sem disponibilizar (o bloco é da unidade, para alguém dela assinar tudo de uma vez).
 *
 * A inclusão nunca muda a situação da linha: o documento já existe e está gravado como `criada` antes do pedido.
 * O desfecho vai em `noBloco` / `erroBloco`; a que falhou é refeita só pela inclusão ("Incluir no bloco as que
 * ficaram fora"), nunca recriando o documento.
 */

import type { Rpc } from "@comum/ponte/rpc";
import { PRAZO_BLOCO_MS } from "../modelo/constantes";
import type { ItemLote, LoteDocumentos } from "../repositorio";
import { mensagemDe } from "./estado";

const ehObjeto = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** O item com o desfecho da inclusão no bloco (sem tocar no resto). */
export function comDesfechoDoBloco(item: ItemLote, erro: string | null): ItemLote {
  const { noBloco: _n, erroBloco: _e, ...resto } = item;
  return erro === null ? { ...resto, noBloco: true } : { ...resto, erroBloco: erro };
}

/**
 * Pede à aba a inclusão do documento da linha `k` no bloco do lote. Devolve o item atualizado, ou null quando não há
 * o que incluir (lote sem bloco, linha não criada ou já no bloco).
 */
export async function incluirLinhaNoBloco(
  rpc: Pick<Rpc, "chamar">,
  lote: LoteDocumentos,
  k: number,
): Promise<{ item: ItemLote; sessao: boolean } | null> {
  const bloco = lote.config.bloco;
  const item = lote.itens[k];
  if (!bloco || item?.situacao !== "criada" || item.noBloco || !item.criado?.numero) return null;
  let r: unknown;
  try {
    r = await rpc.chamar<unknown>("incluirNoBloco", { bloco, documento: item.criado.numero }, PRAZO_BLOCO_MS);
  } catch (e) {
    return { item: comDesfechoDoBloco(item, `A aba do SEI não respondeu ao incluir no bloco ${bloco} (${mensagemDe(e)}).`), sessao: false };
  }
  const x = ehObjeto(r) ? r : {};
  if (x.situacao === "ok") return { item: comDesfechoDoBloco(item, null), sessao: false };
  const motivo = typeof x.erro === "string" && x.erro ? x.erro : "resposta inesperada da aba do SEI.";
  return { item: comDesfechoDoBloco(item, `Não entrou no bloco ${bloco}: ${motivo}`), sessao: x.sessao === true };
}

/** Linhas criadas que ainda não estão no bloco (a inclusão falhou ou não chegou a ser pedida). */
export function foraDoBloco(l: LoteDocumentos): number[] {
  if (!l.config.bloco) return [];
  return l.itens.flatMap((i, k) => (i.situacao === "criada" && !i.noBloco && i.criado?.numero ? [k] : []));
}
