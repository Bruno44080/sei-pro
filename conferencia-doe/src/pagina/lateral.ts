/**
 * Lado da aba do SEI na ponte com a aba "Diario Oficial" do painel lateral: conecta quando o painel anuncia que abriu
 * e se apresenta (visivel, foco, chave). A chave e host|login: a conferencia e da pessoa, nao da unidade.
 */
import type { Area } from "@comum/armazenamento/area";
import { ligarLadoAba } from "@comum/ponte/lateral";
import type { PortaRpc, Tratador } from "@comum/ponte/rpc";
import { CANAL_LATERAL, CHAVE_LATERAL, chaveEscopo } from "../modelo/constantes";
import type { ContextoDoe } from "../modelo/tipos";

export const chaveDaAba = (ctx: ContextoDoe): string => chaveEscopo(ctx.host, ctx.login);

export function ligarPainelLateral(ctx: ContextoDoe, area: Area, tratadores: Record<string, Tratador>): void {
  let foco = document.hasFocus() ? Date.now() : 0;
  const lado = ligarLadoAba({
    area,
    chave: CHAVE_LATERAL,
    conectar: () => chrome.runtime.connect({ name: CANAL_LATERAL }) as unknown as PortaRpc,
    tratadores,
    estado: () => ({ visivel: document.visibilityState === "visible", foco, chave: chaveDaAba(ctx) }),
  });
  const marcar = () => {
    foco = Date.now();
    lado.apresentar();
  };
  window.addEventListener("focus", marcar);
  document.addEventListener("visibilitychange", () => (document.visibilityState === "visible" ? marcar() : lado.apresentar()));
  // Rede de seguranca para abas abertas antes do painel e portas que cairam sem aviso.
  setInterval(() => lado.verificar(), 5000);
}
