import { lerContexto } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import type { ContextoDoe } from "../modelo/tipos";

export function contextoDoe(doc: Document, o: { temaEscuro: boolean; corTema?: string }, url?: string): ContextoDoe | null {
  const c = lerContexto(paginaDe(doc, url));
  if (!c.usuario.login) return null;
  const ctx: ContextoDoe = {
    host: c.host,
    login: c.usuario.login.toLowerCase(),
    nome: c.usuario.nome,
    unidade: c.unidade.id ? { id: c.unidade.id, sigla: c.unidade.sigla, nome: c.unidade.nome } : null,
    temaEscuro: o.temaEscuro,
  };
  if (o.corTema) ctx.corTema = o.corTema;
  return ctx;
}
