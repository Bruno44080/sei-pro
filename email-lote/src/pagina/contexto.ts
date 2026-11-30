import { lerContexto } from "@nucleo/sei";
import { paginaDe } from "@nucleo/sessao/pagina";
import type { ContextoEmail } from "../modelo/tipos";

export function contextoEmail(doc: Document, o: { temaEscuro: boolean; corTema?: string }, url?: string): ContextoEmail | null {
  const c = lerContexto(paginaDe(doc, url));
  if (!c.usuario.login) return null;
  const ctx: ContextoEmail = {
    host: c.host,
    login: c.usuario.login.toLowerCase(),
    nome: c.usuario.nome,
    unidade: c.unidade.id ? { id: c.unidade.id, sigla: c.unidade.sigla, nome: c.unidade.nome } : null,
    temaEscuro: o.temaEscuro,
  };
  if (o.corTema) ctx.corTema = o.corTema;
  return ctx;
}
