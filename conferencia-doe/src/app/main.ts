/**
 * Entrada de html/conferencia-doe.html: a aba "Diario Oficial" do painel lateral (`#modo=lateral`). Liga o app ao
 * navegador (armazenamento, download, area de transferencia) e a ponte com a aba do SEI que esta na frente nesta
 * janela (chave de roteamento host|login). Remonta quando muda o SEI ou o login.
 */

import { areaChrome } from "@comum/armazenamento/area";
import { novoId } from "@comum/id";
import { PonteLateral } from "@comum/ponte/lateral";
import { ErroRpc, type PortaRpc, type Rpc } from "@comum/ponte/rpc";
import { copiarTexto } from "@comum/ui/acoesNumeroProcesso";
import { h, icone } from "@comum/ui/dom";
import { CANAL_LATERAL, CHAVE_LATERAL, chaveEscopo } from "../modelo/constantes";
import type { ContextoDoe } from "../modelo/tipos";
import { AppDoe } from "./app";
import { guardaIndexedDB, guardaMemoria } from "./guarda";

/** Download de bytes (o .xlsx): o `baixar` comum só leva texto. */
function baixarBytes(nome: string, bytes: Uint8Array, tipo: string): void {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: tipo }));
  const a = h("a", { href: url, download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

// Sem IndexedDB (navegador restrito), o andamento vale só enquanto o painel estiver aberto.
const guarda = typeof indexedDB === "undefined" ? guardaMemoria() : guardaIndexedDB();

document.documentElement.dataset.modo = "lateral";
const raiz = document.getElementById("app")!;
const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));

void iniciarLateral().catch((e) =>
  raiz.replaceChildren(h("p", { class: "spro-lista-erro" }, `Não foi possível abrir a conferência do Diário Oficial: ${mensagem(e)}`)),
);

async function iniciarLateral(): Promise<void> {
  const area = areaChrome(chrome.storage.local, "local");
  let janela = -1;
  try {
    janela = (await chrome.windows.getCurrent()).id ?? -1;
  } catch {
    /* sidebar do Firefox: sem API de janelas, aceita qualquer aba */
  }
  const ponte = new PonteLateral({
    area,
    chave: CHAVE_LATERAL,
    janela,
    novoId: () => novoId(),
    ouvirConexoes: (cb) =>
      chrome.runtime.onConnect.addListener((porta) => {
        // Portas de outros canais (modais, agente, outros paineis) nao sao deste painel.
        if (porta.name === CANAL_LATERAL) cb(porta as unknown as PortaRpc, porta.sender ?? {});
      }),
  });
  let montado: { chave: string; app: AppDoe } | null = null;
  // O rpc fala com uma aba do mesmo SEI e login da conferencia montada: um pedido nunca vai para outro SEI ou usuario.
  const rpc: Pick<Rpc, "chamar"> = {
    chamar: <T>(op: string, args?: unknown, prazo?: number) => {
      const a = ponte.daChave(montado?.chave ?? "");
      return a
        ? a.rpc.chamar<T>(op, args, prazo)
        : Promise.reject(
            new ErroRpc("SEM_ABA", "A aba do SEI desta conferência não está mais aberta nesta janela. Abra o SEI e tente de novo."),
          );
    },
  };
  const semAba = h(
    "div",
    { class: "spro-lista-sem-aba" },
    icone("planilha", 28),
    h("p", {}, "Abra o SEI nesta janela para conferir as publicações."),
    h("p", { class: "spro-lista-dica" }, "Se o SEI já está aberto e nada aparece, recarregue a página dele (F5)."),
  );
  let fila = Promise.resolve();
  const reagir = () => {
    fila = fila
      .then(async () => {
        const a = ponte.atual();
        const chave = a?.chave ?? "";
        // Uma conferencia em andamento nao e derrubada por uma aba que some um instante (o SEI recarrega a pagina).
        if (montado && montado.chave !== chave && a) {
          montado.app.destruir();
          montado = null;
        }
        if (!a) {
          if (!montado) raiz.replaceChildren(semAba);
          return;
        }
        if (montado) return;
        const ctx = await a.rpc.chamar<ContextoDoe>("contexto");
        if (chaveEscopo(ctx.host, ctx.login) !== chave) return;
        const app = new AppDoe(raiz, { ctx, area, rpc, guarda, baixarBytes, copiar: (t) => copiarTexto(document, t) });
        montado = { chave, app };
        await app.iniciar();
      })
      .catch((e) => raiz.replaceChildren(h("p", { class: "spro-lista-erro" }, `Não foi possível abrir a conferência: ${mensagem(e)}`)));
  };
  raiz.replaceChildren(h("p", { class: "spro-lista-dica" }, "Procurando o SEI nesta janela…"));
  ponte.aoMudar(reagir);
  await ponte.iniciar();
  addEventListener("pagehide", () => void ponte.encerrar());
  setTimeout(reagir, 1500);
}
