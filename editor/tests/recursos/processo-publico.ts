import { criarAdaptador } from "../../src/adaptador";
import {
  lerDocumentosPublicos,
  mensagemDaPagina,
  nomeDoProcesso,
  partesDaPesquisa,
  recurso as processoPublico,
  raizSei,
} from "../../src/recursos/processo-publico";
import type { Contexto } from "../../src/recursos/tipos";
import { clicar, dialogoAberto, usarDocumento } from "../dialogo";
import { type CasoEditor, nosDoisEditores, ultimoInserido } from "../falsos";
import { checar, igual, instalarDom, secao, tique } from "../util";

type Fn = (...a: unknown[]) => unknown;

/** Como o SEI escreve a pagina do processo: cabecalho com `th`, linhas alternando `infraTrClara` e `infraTrEscura`. */
const PAGINA = `<html><body>
<table id="tblCabecalho"><tr class="infraTrClara"><td>Processo:</td><td>50300.000001/2024-00</td></tr></table>
<table id="tblDocumentos">
<tr><th></th><th>Documento / Processo</th><th>Tipo de Documento</th><th>Data</th></tr>
<tr class="infraTrClara"><td></td><td><a class="ancoraPadraoAzul" onclick="window.open('md_pesq_documento_consulta_externa.php?id=1&amp;x=2');">111</a></td><td>Parecer &amp; Nota</td><td>01/01/2026</td></tr>
<tr class="infraTrEscura"><td></td><td>222</td><td>Oficio</td><td>02/01/2026</td></tr>
<tr class="infraTrClara"><td></td><td><a class="ancoraPadraoAzul" href="md_pesq_documento_consulta_externa.php?id=3">333</a></td><td>Despacho</td><td>03/01/2026</td></tr>
</table></body></html>`;

const BASE = "https://sei.x/sei/modulos/pesquisa/md_pesq_processo_exibir.php?a=1&b=2";

const PESQUISA = `<html><body><form id="seiSearch"><label id="lblCaptcha"><img src="data:image/png;base64,AAAA"></label>
<input id="txtProtocoloPesquisa"><input id="txtInfraCaptcha"><button id="sbmPesquisar" type="submit"></button></form>
<div id="conteudo"></div></body></html>`;

export async function verificarProcessoPublico(): Promise<void> {
  secao("recurso processo-publico");
  const doc = instalarDom();
  const Parser = (doc.defaultView as unknown as { DOMParser: typeof DOMParser }).DOMParser;
  const analisar = (html: string) => new Parser().parseFromString(html, "text/html");

  igual(
    "raizSei: do endereco da pagina, sem /sei/ fixo",
    [
      raizSei({ origin: "https://sei.x", pathname: "/sei/controlador.php" }),
      raizSei({ origin: "https://x.gov.br", pathname: "/orgao/sei/controlador.php" }),
      raizSei({ origin: "https://x.gov.br", pathname: "/protocolo/controlador.php" }),
    ],
    ["https://sei.x/sei/", "https://x.gov.br/orgao/sei/", "https://x.gov.br/protocolo/"],
  );

  const itens = lerDocumentosPublicos(analisar(PAGINA), BASE, "SEI nº ");
  igual(
    "lerDocumentosPublicos: as linhas claras e escuras, colunas pelo cabecalho, e o processo por ultimo",
    itens.map((i) => i.rotulo),
    [
      "Parecer & Nota (SEI nº 111)",
      "Oficio (SEI nº 222) [documento restrito]",
      "Despacho (SEI nº 333)",
      "50300.000001/2024-00 (o processo)",
    ],
  );
  igual(
    "lerDocumentosPublicos: link resolvido pela URL da pagina, texto escapado",
    itens[0]?.html,
    '<a class="ancoraSei" href="https://sei.x/sei/modulos/pesquisa/md_pesq_documento_consulta_externa.php?id=1&amp;x=2" target="_blank">Parecer &amp; Nota&nbsp;(SEI nº 111)</a>',
  );
  igual(
    "lerDocumentosPublicos: documento restrito entra so como texto",
    [itens[1]?.html, itens[1]?.restrito],
    ["Oficio&nbsp;(SEI nº 222)", true],
  );
  checar("lerDocumentosPublicos: link por href tambem vale", /consulta_externa\.php\?id=3"/.test(itens[2]?.html ?? ""), itens[2]?.html);
  checar(
    "lerDocumentosPublicos: o processo vira link para a pagina dele",
    /^<a class="ancoraSei" href="https:\/\/sei\.x\/sei\/modulos\/pesquisa\/md_pesq_processo_exibir\.php\?a=1&amp;b=2"/.test(
      itens[3]?.html ?? "",
    ),
    itens[3]?.html,
  );
  igual("nomeDoProcesso: sem cabecalho, o digitado", nomeDoProcesso(analisar("<html><body></body></html>"), "123"), "123");
  igual(
    "mensagemDaPagina: aviso vermelho do SEI, sem o X",
    mensagemDaPagina(
      analisar(
        '<html><body><div id="divInfraMensagens"><div class="alert-danger">Desafio não foi resolvido.<button>×</button></div></div></body></html>',
      ),
    ),
    "Desafio não foi resolvido.",
  );
  igual(
    "mensagemDaPagina: alert solto da pagina (nao o de dentro de funcao)",
    mensagemDaPagina(
      analisar("<html><body><script>function v(){alert('nao');}</script><script>alert('Processo não encontrado.');</script></body></html>"),
    ),
    "Processo não encontrado.",
  );
  const partes = partesDaPesquisa(analisar(PESQUISA));
  igual(
    "partesDaPesquisa: campo do processo, imagem e codigo (txtInfraCaptcha)",
    [partes?.protocolo.id, partes?.captcha?.id, !!partes?.img, partes?.recaptcha],
    ["txtProtocoloPesquisa", "txtInfraCaptcha", true, false],
  );
  igual("partesDaPesquisa: outra pagina", partesDaPesquisa(analisar("<html><body><p>erro</p></body></html>")), null);

  await nosDoisEditores("processo-publico", async (c: CasoEditor) => {
    usarDocumento(c.doc);
    const v = `[CK${c.versao}]`;
    const w = c.win as unknown as Record<string, unknown>;
    w.dadosProcessoPro = { listAndamento: { processo: "50300.000001/2024-00" } };
    w.getCitacaoDoc = () => "SEI nº ";
    Object.defineProperty(c.win, "location", { configurable: true, value: { origin: "https://sei.x", pathname: "/sei/controlador.php" } });
    const baixadas: string[] = [];
    // A pagina do processo vem em Latin-1, como no SEI.
    const bytes = Uint8Array.from(PAGINA.replace("Despacho", "Informação"), (ch) => ch.charCodeAt(0));
    const ctx: Contexto = {
      adaptador: criarAdaptador(c.win),
      doc: c.doc,
      win: c.win,
      base: "",
      checkOpcao: () => true,
      verifyOpcao: () => false,
      fetch: (async (url: string) => {
        baixadas.push(url);
        return {
          ok: true,
          status: 200,
          url,
          headers: { get: () => "text/html; charset=iso-8859-1" },
          arrayBuffer: async () => bytes.buffer,
        };
      }) as unknown as typeof fetch,
    };
    const g = processoPublico.globais(ctx) as Record<string, Fn>;
    igual(`processo-publico ${v}: globais do contrato`, Object.keys(g).sort(), [
      "getCheckerProcessoPublicoPro",
      "openDialogProcessoPublicoPro",
    ]);

    g.openDialogProcessoPublicoPro(null);
    const d = dialogoAberto(c.doc) as HTMLElement;
    igual(
      `processo-publico ${v}: titulo e processo ja preenchido`,
      [d.querySelector("h2")?.textContent, (d.querySelector("#processoPub") as HTMLInputElement).value],
      ["Adicionar link de documento público", "50300.000001/2024-00"],
    );
    checar(`processo-publico ${v}: sem Cancelar`, ![...d.querySelectorAll("button")].some((b) => /cancelar/i.test(b.textContent ?? "")));

    /** Poe `html` no iframe atual como a pagina carregada e dispara o `load`. */
    const carregar = (html: string) => {
      const iframe = c.doc.getElementById("frmCheckerProcessoPublicoPro") as HTMLIFrameElement;
      const pagina = analisar(html);
      Object.defineProperty(pagina, "readyState", { configurable: true, value: "complete" });
      const img = pagina.querySelector("img");
      if (img) {
        Object.defineProperty(img, "complete", { configurable: true, value: true });
        Object.defineProperty(img, "naturalWidth", { configurable: true, value: 10 });
      }
      Object.defineProperty(iframe, "contentDocument", { configurable: true, value: pagina });
      const Ev = (c.doc.defaultView as unknown as { Event: typeof Event }).Event;
      iframe.dispatchEvent(new Ev("load"));
      return { iframe, pagina };
    };
    const situacao = () => d.querySelector("#searchPub_result")?.textContent ?? "";
    const codigo = () => d.querySelector("#captchaPub") as HTMLInputElement;

    const primeira = carregar(PESQUISA);
    checar(
      `processo-publico ${v}: o endereco da pesquisa sai da raiz do SEI`,
      (primeira.iframe.getAttribute("src") ?? String(primeira.iframe.src)).startsWith(
        "https://sei.x/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php?",
      ),
      primeira.iframe.getAttribute("src"),
    );
    // A pagina troca o codigo logo ao abrir: a janela mostra o novo.
    primeira.pagina.querySelector("img")?.setAttribute("src", "data:image/png;base64,BBBB");
    await tique(2800);
    igual(
      `processo-publico ${v}: mostra o codigo que a pagina tem agora`,
      d.querySelector("#searchPub_captcha img")?.getAttribute("src"),
      "data:image/png;base64,BBBB",
    );

    clicar(d, "Pesquisar");
    checar(`processo-publico ${v}: sem o codigo avisa`, /Informe o número do processo e o código/.test(c.doc.body.textContent ?? ""));
    for (const a of c.doc.body.querySelectorAll(".spro-aviso")) a.remove();

    // Codigo errado: o SEI responde com o aviso vermelho numa pagina nova.
    codigo().value = "xxxx";
    primeira.pagina.querySelector("#sbmPesquisar")?.addEventListener("click", () => {
      carregar('<html><body><div id="divInfraMensagens"><div class="alert-danger">Desafio não foi resolvido.</div></div></body></html>');
    });
    clicar(d, "Pesquisar");
    const segunda = carregar(PESQUISA);
    await tique(2800);
    checar(
      `processo-publico ${v}: codigo errado vira mensagem e vem um codigo novo`,
      /não conferiu/.test(situacao()) && /Digite o novo código/.test(situacao()) && segunda.iframe !== primeira.iframe,
      situacao(),
    );

    // Pesquisa certa, com o resultado preenchido por AJAX na mesma pagina.
    let pesquisou = 0;
    segunda.pagina.querySelector("#sbmPesquisar")?.addEventListener("click", () => {
      pesquisou += 1;
      const a = segunda.pagina.createElement("a");
      a.setAttribute("class", "protocoloNormal");
      a.setAttribute("href", "md_pesq_processo_exibir.php?a=1");
      segunda.pagina.querySelector("#conteudo")?.append(a);
    });
    Object.defineProperty(segunda.pagina, "location", {
      configurable: true,
      value: { href: "https://sei.x/sei/modulos/pesquisa/md_pesq_processo_pesquisar.php" },
    });
    codigo().value = "ab12";
    clicar(d, "Pesquisar");
    await tique(100);
    igual(
      `processo-publico ${v}: preenche o formulario publico, pesquisa e abre o processo`,
      [
        (segunda.pagina.querySelector("#txtProtocoloPesquisa") as HTMLInputElement).value,
        (segunda.pagina.querySelector("#txtInfraCaptcha") as HTMLInputElement).value,
        pesquisou,
        baixadas,
      ],
      ["50300.000001/2024-00", "ab12", 1, ["https://sei.x/sei/modulos/pesquisa/md_pesq_processo_exibir.php?a=1"]],
    );
    igual(
      `processo-publico ${v}: lista os documentos (acentos em Latin-1) e o processo`,
      [...d.querySelectorAll("#listaDocPublico label")].map((l) => l.textContent),
      [
        "Parecer & Nota (SEI nº 111)",
        "Oficio (SEI nº 222) [documento restrito]",
        "Informação (SEI nº 333)",
        "50300.000001/2024-00 (o processo)",
      ],
    );
    igual(`processo-publico ${v}: situacao conta os links`, situacao(), "2 de 3 documento(s) com link público.");

    clicar(d, "Inserir");
    checar(
      `processo-publico ${v}: Inserir poe o link do documento escolhido (o primeiro), fecha e tira o iframe`,
      (ultimoInserido(c) ?? "").includes('href="https://') &&
        (ultimoInserido(c) ?? "").includes("Parecer &amp; Nota") &&
        !dialogoAberto(c.doc) &&
        !c.doc.getElementById("frmCheckerProcessoPublicoPro"),
      ultimoInserido(c),
    );

    // Pesquisa Publica inexistente ou com reCAPTCHA: avisa na janela.
    g.openDialogProcessoPublicoPro(null);
    const d2 = dialogoAberto(c.doc) as HTMLElement;
    carregar("<html><body><p>Página não encontrada</p></body></html>");
    checar(
      `processo-publico ${v}: sem a tela de pesquisa, avisa e oferece o link`,
      /não foi encontrada neste SEI/.test(d2.textContent ?? "") && !!d2.querySelector("#searchPub_result a"),
      d2.textContent,
    );
    carregar('<html><body><form id="seiSearch"><input id="txtProtocoloPesquisa"><div class="g-recaptcha"></div></form></body></html>');
    checar(`processo-publico ${v}: reCAPTCHA e dito ao usuario`, /usa reCAPTCHA/.test(d2.textContent ?? ""), d2.textContent);
    clicar(d2, "Fechar");
  });
}
