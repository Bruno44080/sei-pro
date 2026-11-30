/**
 * Content script do E-mail em Lote (mundo isolado, so a janela de topo do SEI). Nao desenha nada na pagina: so atende
 * a aba "E-mail em Lote" do painel lateral quando ela anuncia que abriu.
 */
import { areaChrome } from "@comum/armazenamento/area";
import { corDoTemaSei, manterTemaNoContexto, seiEscuro } from "@comum/pagina/tema";
import { Sei } from "@nucleo/sei";
import { documentoTopo, paginaDe } from "@nucleo/sessao/pagina";
import { contextoEmail } from "./contexto";
import { arvoreDaTela, recarregarArvore, tratadoresEmail } from "./executor";
import { ligarPainelLateral } from "./lateral";

const global = window as unknown as { __seiProEmailLote?: boolean };
if (window === window.top && !global.__seiProEmailLote) {
  global.__seiProEmailLote = true;
  const iniciar = () => {
    try {
      const topo = documentoTopo();
      const ctx = contextoEmail(topo, { temaEscuro: seiEscuro(document, localStorage), corTema: corDoTemaSei(topo) }, topo.location?.href);
      // Sem login lido (tela de login, SEI fora do ar): nada a oferecer ao painel.
      if (!ctx) return;
      manterTemaNoContexto(topo, localStorage, ctx);
      const sei = new Sei(location.href, () => paginaDe(document, location.href));
      ligarPainelLateral(
        ctx,
        areaChrome(chrome.storage.local, "local"),
        tratadoresEmail({
          ctx,
          sei,
          arvoreDaTela: () => arvoreDaTela(document),
          recarregarArvore: (id) => recarregarArvore(document, id),
        }),
      );
    } catch (e) {
      console.warn("[SEI Pro] e-mail em lote:", e);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
}
