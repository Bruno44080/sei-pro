/**
 * Content script da Conferencia do Diario Oficial (mundo isolado, so a janela de topo do SEI). Nao desenha nada na
 * pagina: so atende o painel lateral (aba "Diario Oficial") quando ele anuncia que abriu. O custo fora disso e um
 * ouvinte de storage.
 */
import { areaChrome } from "@comum/armazenamento/area";
import { corDoTemaSei, manterTemaNoContexto, seiEscuro } from "@comum/pagina/tema";
import { Sei } from "@nucleo/sei";
import { documentoTopo, paginaDe } from "@nucleo/sessao/pagina";
import { acoesDoSei } from "./acoes";
import { leitorDoSei } from "./consulta";
import { contextoDoe } from "./contexto";
import { tratadoresDoe } from "./executor";
import { ligarPainelLateral } from "./lateral";

const global = window as unknown as { __seiProConferenciaDoe?: boolean };
if (window === window.top && !global.__seiProConferenciaDoe) {
  global.__seiProConferenciaDoe = true;
  const iniciar = () => {
    try {
      const topo = documentoTopo();
      const ctx = contextoDoe(topo, { temaEscuro: seiEscuro(document, localStorage), corTema: corDoTemaSei(topo) }, topo.location?.href);
      // Sem login lido (tela de login, SEI fora do ar): nada a oferecer ao painel.
      if (!ctx) return;
      manterTemaNoContexto(topo, localStorage, ctx);
      const sei = new Sei(location.href, () => paginaDe(document, location.href));
      ligarPainelLateral(
        ctx,
        areaChrome(chrome.storage.local, "local"),
        tratadoresDoe({ doc: document, ctx, leitor: leitorDoSei(sei), acoes: acoesDoSei(sei) }),
      );
    } catch (e) {
      console.warn("[SEI Pro] conferencia do Diario Oficial:", e);
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  else iniciar();
}
