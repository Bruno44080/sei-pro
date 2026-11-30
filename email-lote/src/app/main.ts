/**
 * Entrada de html/email-lote.html: a aba "E-mail em Lote" do painel lateral (`#modo=lateral`). Liga o app ao
 * navegador (armazenamento, download, confirmação) e à ponte com a aba do SEI que está na frente nesta janela (chave
 * host|login). Remonta quando muda o SEI ou o login; um envio em andamento não é derrubado por uma aba que some um
 * instante (o SEI recarrega a página).
 */

import { areaChrome } from "@comum/armazenamento/area";
import { novoId } from "@comum/id";
import { PonteLateral } from "@comum/ponte/lateral";
import { ErroRpc, type PortaRpc, type Rpc } from "@comum/ponte/rpc";
import { baixar, criarAbrirModal, criarConfirmar } from "@comum/ui/dialogo";
import { h, icone } from "@comum/ui/dom";
import { CANAL_LATERAL, CHAVE_LATERAL, chaveEscopo } from "../modelo/constantes";
import type { ContextoEmail } from "../modelo/tipos";
import { AppEmail } from "./app";

document.documentElement.dataset.modo = "lateral";
const raiz = document.getElementById("app")!;
const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));
const confirmar = criarConfirmar(criarAbrirModal());

void iniciarLateral().catch((e) =>
  raiz.replaceChildren(h("p", { class: "el-erro" }, `Não foi possível abrir o E-mail em Lote: ${mensagem(e)}`)),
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
        if (porta.name === CANAL_LATERAL) cb(porta as unknown as PortaRpc, porta.sender ?? {});
      }),
  });
  let montado: { chave: string; app: AppEmail } | null = null;
  // O rpc fala só com uma aba do mesmo SEI e login: um envio nunca sai por outro SEI ou outro usuário.
  const rpc: Pick<Rpc, "chamar"> = {
    chamar: <T>(op: string, args?: unknown, prazo?: number) => {
      const a = ponte.daChave(montado?.chave ?? "");
      return a
        ? a.rpc.chamar<T>(op, args, prazo)
        : Promise.reject(new ErroRpc("SEM_ABA", "A aba do SEI não está mais aberta nesta janela. Abra o SEI e tente de novo."));
    },
  };
  const semAba = h(
    "div",
    { class: "el-sem-aba" },
    icone("email", 28),
    h("p", {}, "Abra o SEI nesta janela, no processo dos ofícios."),
    h("p", { class: "el-dica" }, "Se o SEI já está aberto e nada aparece, recarregue a página dele (F5)."),
  );
  let fila = Promise.resolve();
  const reagir = () => {
    fila = fila
      .then(async () => {
        const a = ponte.atual();
        const chave = a?.chave ?? "";
        if (montado && montado.chave !== chave && a) {
          montado.app.destruir();
          montado = null;
        }
        if (!a) {
          if (!montado) raiz.replaceChildren(semAba);
          return;
        }
        if (montado) return;
        const ctx = await a.rpc.chamar<ContextoEmail>("contexto");
        if (chaveEscopo(ctx.host, ctx.login) !== chave) return;
        const app = new AppEmail(raiz, { ctx, area, rpc, confirmar, baixar });
        montado = { chave, app };
        await app.iniciar();
      })
      .catch((e) => raiz.replaceChildren(h("p", { class: "el-erro" }, `Não foi possível abrir o E-mail em Lote: ${mensagem(e)}`)));
  };
  raiz.replaceChildren(h("p", { class: "el-dica" }, "Procurando o SEI nesta janela…"));
  ponte.aoMudar(reagir);
  await ponte.iniciar();
  addEventListener("pagehide", () => void ponte.encerrar());
  setTimeout(reagir, 1500);
}
