import { h, icone } from "@comum/ui/dom";
import { abrirDialogo } from "../ui/abrir";
import { avisarEditor } from "../ui/avisar";
import { caixa, formulario, grade, grupo, previa } from "../ui/formulario";
import { escaparHtml } from "../util/html";
import { urlHttpValida } from "../util/url";
import type { Contexto, Recurso } from "./tipos";

/**
 * Link de documento publico (porte de `processo-publico.js`, versao do IPPLAM): pesquisa um processo na Pesquisa Publica
 * do SEI (modulo md_pesq), lista os documentos e insere no cursor um link para o escolhido (ou para o processo).
 *
 * - A tela de pesquisa abre num iframe oculto da MESMA origem (`#frmCheckerProcessoPublicoPro`, que nao e o iframe do
 *   editor). Assim o JavaScript da propria pesquisa roda (campos ocultos, validacao).
 * - O codigo de verificacao e copiado, por canvas, da imagem JA carregada no iframe (pedir de novo poderia gerar outro).
 *   A pagina troca o codigo logo ao abrir (`updateCaptcha`, por AJAX): a imagem mostrada acompanha a do iframe.
 * - Pesquisar preenche e clica no botao da propria pagina (em alguns SEIs o resultado chega depois, por AJAX, com um
 *   "Pesquisando...") e a janela espera, com prazo. `alert()` e o aviso vermelho do SEI aparecem na janela e um codigo
 *   novo e carregado.
 * - A pagina do processo e lida por `DOMParser`, no charset dela: todas as linhas de `#tblDocumentos` (o SEI alterna
 *   `infraTrClara` e `infraTrEscura`), colunas pelo cabecalho, links resolvidos pela URL da pagina.
 */

export interface DocumentoPublico {
  /** Texto que entra no documento (ja escapado), com o link quando o documento e publico. */
  html: string;
  rotulo: string;
  restrito: boolean;
}

export interface PartesDaPesquisa {
  form: HTMLFormElement;
  protocolo: HTMLInputElement;
  img: HTMLImageElement | null;
  captcha: HTMLInputElement | null;
  recaptcha: boolean;
  enviar: HTMLElement | null;
}

const ID_IFRAME = "frmCheckerProcessoPublicoPro";
/** Prazo para a Pesquisa Publica abrir; o resultado de uma pesquisa tem este prazo mais 10 s. */
const ESPERA_MS = 15000;

const texto = (el: Element | null | undefined): string => (el?.textContent ?? "").replace(/\s+/g, " ").trim();

function absoluta(url: string, base: string): string {
  try {
    return new URL(url, base).href;
  } catch {
    return "";
  }
}

/** Raiz do SEI a partir da pagina atual (`/sei/controlador.php` -> `.../sei/`). */
export function raizSei(local: { origin: string; pathname?: string }): string {
  const caminho = local.pathname ?? "/sei/";
  const i = caminho.indexOf("/sei/");
  return local.origin + (i >= 0 ? caminho.slice(0, i + 5) : caminho.replace(/[^/]*$/, ""));
}

/** Os controles da tela de pesquisa; null quando a pagina nao e a Pesquisa Publica. */
export function partesDaPesquisa(doc: Document): PartesDaPesquisa | null {
  const q = <T extends Element>(raiz: ParentNode, seletor: string) => raiz.querySelector<T>(seletor);
  const protocolo = q<HTMLInputElement>(doc, "#txtProtocoloPesquisa") ?? q<HTMLInputElement>(doc, 'input[name*="rotocolo"]');
  const form = q<HTMLFormElement>(doc, "#seiSearch") ?? (protocolo?.closest("form") as HTMLFormElement | null) ?? null;
  if (!form || !protocolo) return null;
  const img =
    q<HTMLImageElement>(form, "#imgCaptcha") ??
    q<HTMLImageElement>(form, "#lblCaptcha img") ??
    q<HTMLImageElement>(form, 'img[src*="aptcha"]') ??
    q<HTMLImageElement>(doc, "#imgCaptcha") ??
    q<HTMLImageElement>(doc, 'img[src*="aptcha"]');
  const captcha =
    q<HTMLInputElement>(form, "#txtCaptcha") ??
    q<HTMLInputElement>(form, "#txtInfraCaptcha") ??
    q<HTMLInputElement>(form, 'input[name*="aptcha"]:not([type="hidden"])');
  const recaptcha = !!doc.querySelector(
    '.g-recaptcha, .h-captcha, iframe[src*="recaptcha"], iframe[src*="hcaptcha"], script[src*="recaptcha"]',
  );
  const enviar = q<HTMLElement>(form, "#sbmPesquisar") ?? q<HTMLElement>(form, '[type="submit"]');
  return { form, protocolo, img, captcha, recaptcha, enviar };
}

/** Aviso vermelho do infra (SEI 5: `#divInfraMensagens > .alert-danger`, ex.: "Desafio nao foi resolvido."), sem o "X". */
function avisoDeErro(doc: Document): string {
  const el = doc.querySelector('#divInfraMensagens .alert-danger, [id^="divInfraMsg"].alert-danger, #divInfraMensagens .alert-warning');
  if (!el) return "";
  const copia = el.cloneNode(true) as Element;
  for (const b of copia.querySelectorAll("button")) b.remove();
  return texto(copia);
}

/** Mensagem que o SEI deu na pagina (validacao, aviso, excecao, `alert` solto ou um texto curto no conteudo). */
export function mensagemDaPagina(doc: Document): string {
  const validacao = texto(doc.querySelector("#txaInfraValidacao"));
  if (validacao) return validacao;
  const aviso = avisoDeErro(doc);
  if (aviso) return aviso;
  const excecao = texto(doc.querySelector("#divInfraExcecao, .infraExcecao, #divInfraMsg"));
  if (excecao) return excecao;
  // alert() solto (mensagem do servidor), nao o de dentro das funcoes de validacao.
  for (const script of doc.querySelectorAll("script:not([src])")) {
    const js = script.textContent ?? "";
    if (/function\s*[\w$]*\s*\(/.test(js)) continue;
    const m = /alert\(\s*\\?(['"])(.*?)\\?\1\s*\)/.exec(js);
    if (m?.[2]?.trim()) return m[2].replace(/\\n/g, " ").replace(/\\(.)/g, "$1").trim();
  }
  const conteudo = texto(doc.querySelector("#conteudo"));
  return conteudo && conteudo.length < 300 ? conteudo : "";
}

/** Numero do processo no cabecalho da pagina publica; sem ele, `reserva` (o que foi digitado). */
export function nomeDoProcesso(doc: Document, reserva = ""): string {
  const linhas = [...doc.querySelectorAll("#tblCabecalho tr")].map((tr) => [...tr.querySelectorAll("td")]);
  const rotulada = linhas.find((tds) => tds.length > 1 && /processo/i.test(texto(tds[0])));
  const linha = rotulada ?? linhas.find((tds) => tds.length > 1);
  return linha ? texto(linha[1]) : reserva;
}

/** Indices das colunas de numero e de tipo pelo cabecalho (-1 quando nao achou). */
function colunas(tabela: Element): { numero: number; tipo: number } {
  const cabecalho = tabela.querySelector("tr th")?.parentElement;
  const nomes = cabecalho ? [...cabecalho.children].map((c) => texto(c).toLowerCase()) : [];
  return {
    // "n.mero": "numero" com ou sem acento (o JS da extensao e so ASCII, e o literal de regex sai cru no bundle).
    numero: nomes.findIndex((n) => /documento|protocolo|n.mero/.test(n) && !/tipo/.test(n)),
    tipo: nomes.findIndex((n) => /tipo/.test(n)),
  };
}

function linkDaLinha(tr: Element, base: string): { a: Element | null; url: string } {
  const a =
    tr.querySelector("a.ancoraPadraoAzul") ?? tr.querySelector('a[onclick*="documento"]') ?? tr.querySelector('a[href*="documento"]');
  if (!a) return { a: null, url: "" };
  const onclick = a.getAttribute("onclick") ?? "";
  const m = /['"]([^'"]*documento[^'"]*)['"]/i.exec(onclick) ?? /['"]([^'"]+\.php[^'"]*)['"]/i.exec(onclick);
  const href = a.getAttribute("href") ?? "";
  const bruto = m?.[1] ?? (/^(#|javascript:)/i.test(href) ? "" : href);
  const url = bruto ? absoluta(bruto.replace(/&amp;/g, "&"), base) : "";
  return { a, url: urlHttpValida(url) ? url : "" };
}

/** Monta a lista a partir da pagina do processo publico: um item por documento e, por fim, o proprio processo. */
export function lerDocumentosPublicos(doc: Document, urlPagina: string, prefixo: string, processoDigitado = ""): DocumentoPublico[] {
  const itens: DocumentoPublico[] = [];
  const tabela = doc.querySelector("#tblDocumentos");
  if (tabela) {
    const col = colunas(tabela);
    for (const tr of tabela.querySelectorAll("tr")) {
      const tds = [...tr.querySelectorAll("td")];
      if (!tds.length) continue;
      const { a, url } = linkDaLinha(tr, urlPagina);
      let iNumero = a ? tds.findIndex((td) => td.contains(a)) : -1;
      if (iNumero < 0) iNumero = col.numero >= 0 ? col.numero : Math.min(1, tds.length - 1);
      const numero = texto(tds[iNumero]);
      const tipo = texto(tds[col.tipo >= 0 ? col.tipo : iNumero + 1]);
      if (!numero && !tipo) continue;
      const corpo = `${escaparHtml(tipo)}&nbsp;(${escaparHtml(prefixo)}${escaparHtml(numero)})`;
      itens.push({
        html: url ? `<a class="ancoraSei" href="${escaparHtml(url)}" target="_blank">${corpo}</a>` : corpo,
        rotulo: `${tipo} (${prefixo}${numero})${url ? "" : " [documento restrito]"}`,
        restrito: !url,
      });
    }
  }
  const processo = nomeDoProcesso(doc, processoDigitado);
  if (processo) {
    itens.push({
      html: urlHttpValida(urlPagina)
        ? `<a class="ancoraSei" href="${escaparHtml(urlPagina)}" target="_blank">${escaparHtml(processo)}</a>`
        : escaparHtml(processo),
      rotulo: `${processo} (o processo)`,
      restrito: false,
    });
  }
  return itens;
}

function visivel(el: Element, win: Window | null): boolean {
  for (let n: Element | null = el; n && n.tagName !== "HTML"; n = n.parentElement) {
    const estilo = (n as HTMLElement).style;
    if (estilo && (estilo.display === "none" || estilo.visibility === "hidden")) return false;
    const calculado = win?.getComputedStyle?.(n);
    if (calculado && (calculado.display === "none" || calculado.visibility === "hidden")) return false;
  }
  return true;
}

/** Aviso de carregamento visivel (".ajax-loading" com "Pesquisando..." na Pesquisa Publica do SEI 5). */
function carregando(doc: Document): boolean {
  const avisos = [...doc.querySelectorAll('.ajax-loading, [class*="loading"], #divInfraAvisoFundo')];
  return avisos.some((el) => visivel(el, doc.defaultView));
}

/** O link do PROCESSO primeiro: a lista de resultados tambem traz documentos (`protocoloNormal`). */
function linkDoProcesso(doc: Document): Element | null {
  return (
    doc.querySelector('a[href*="md_pesq_processo_exibir"]') ??
    doc.querySelector('a[href*="processo_exibir"]') ??
    doc.querySelector("a.protocoloNormal[href]")
  );
}

interface Monolito {
  dadosProcessoPro?: { listAndamento?: { processo?: string } };
  delayCrash?: boolean;
  getCitacaoDoc?(): string;
  setParamEditor?(el: Element | null): void;
}

export const recurso: Recurso = {
  id: "processo-publico",
  globais(c: Contexto) {
    const A = c.adaptador;
    const w = c.win as unknown as Monolito;
    const avisar = (t: string) => avisarEditor(c.doc, t);
    const urlPesquisa = () =>
      `${raizSei(c.win.location)}modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`;

    /** Recria o iframe oculto da pesquisa publica. */
    function getCheckerProcessoPublicoPro(): HTMLIFrameElement {
      c.doc.getElementById(ID_IFRAME)?.remove();
      const f = c.doc.createElement("iframe");
      f.id = ID_IFRAME;
      // Fora da tela, mas com layout (display:none deixaria a pagina sem estilos calculados).
      f.setAttribute("style", "width:1024px;height:768px;position:absolute;left:-12000px;top:0;visibility:hidden;pointer-events:none;");
      f.setAttribute("aria-hidden", "true");
      f.setAttribute("tabindex", "-1");
      f.setAttribute("scrolling", "no");
      c.doc.body.append(f);
      return f;
    }

    const documentoDoIframe = (): Document | null => {
      try {
        return (c.doc.getElementById(ID_IFRAME) as HTMLIFrameElement | null)?.contentDocument ?? null;
      } catch {
        return null;
      }
    };

    /** Baixa uma pagina do SEI (Latin-1 em geral) e devolve o documento. */
    async function baixar(url: string): Promise<{ doc: Document; url: string }> {
      const r = await (c.fetch ?? c.win.fetch.bind(c.win))(url, { credentials: "same-origin" });
      if (!r.ok) throw new Error(`O SEI respondeu ${r.status}.`);
      const charset = /charset=([^;]+)/i.exec(r.headers.get("content-type") ?? "")?.[1]?.trim();
      const bytes = await r.arrayBuffer();
      let html: string;
      try {
        html = new TextDecoder(charset || "iso-8859-1").decode(bytes);
      } catch {
        html = new TextDecoder("iso-8859-1").decode(bytes);
      }
      if (!charset && /utf-?8/i.test(/<meta[^>]+charset=["']?([\w-]+)/i.exec(html)?.[1] ?? "")) {
        html = new TextDecoder("utf-8").decode(bytes);
      }
      const Parser = (c.win as unknown as { DOMParser: typeof DOMParser }).DOMParser;
      return { doc: new Parser().parseFromString(html, "text/html"), url: r.url || url };
    }

    function openDialogProcessoPublicoPro(this_: Element | null): void {
      try {
        w.setParamEditor?.(this_);
      } catch {
        // sem o auxiliar: a insercao usa a instancia ativa
      }
      const ed = A.getInstance(this_);
      if (!ed) return;

      const processo = h("input", { type: "text", id: "processoPub", autocomplete: "off", placeholder: "Número do processo" });
      processo.value = w.dadosProcessoPro?.listAndamento?.processo ?? "";
      const codigo = h("input", { type: "text", id: "captchaPub", autocomplete: "off", placeholder: "Código da imagem" });
      const imagem = previa({ id: "searchPub_captcha" }, { vazio: "Carregando o código…" });
      const blocoCodigo = grade(
        "duas",
        grupo("Imagem de verificação", {}, imagem),
        grupo("Digite o código da imagem", { para: "captchaPub" }, codigo),
      );
      const estado = h("p", { id: "searchPub_result", class: "spro-dica", role: "status", style: "flex:1;" });
      const lista = h("div", {
        id: "listaDocPublico",
        class: "spro-checklist",
        role: "radiogroup",
        "aria-label": "Documentos do processo",
      });
      const blocoLista = grupo("Documentos do processo", { largo: true }, lista);
      blocoLista.setAttribute("hidden", "");

      let documentos: DocumentoPublico[] = [];
      let geracao = 0;
      let partes: PartesDaPesquisa | null = null;
      let enviando = false;
      let aguardandoResultado = false;
      let docEnviado: Document | null = null;
      let mensagemCliente = "";
      let mensagemPendente = "";
      let navegou = false;
      let semCodigo = false;

      const pesquisar = h("button", { type: "button", id: "searchPub_search", class: "spro-botao" }, icone("busca", 15), "Pesquisar");
      const inserir = h("button", { type: "button", class: "spro-botao primario", disabled: "" }, "Inserir");

      const ocupado = (sim: boolean) => {
        enviando = sim;
        w.delayCrash = sim;
        if (sim) pesquisar.setAttribute("disabled", "");
        else pesquisar.removeAttribute("disabled");
      };

      /** Linha de situacao da janela; `link` mostra "Abrir a Pesquisa Publica". */
      const situacao = (msg: string, link = false) => {
        estado.replaceChildren(msg);
        if (link) {
          estado.append(" ", h("a", { href: urlPesquisa(), target: "_blank", rel: "noopener noreferrer" }, "Abrir a Pesquisa Pública"));
        }
      };

      /** Mostra o erro guardado da pesquisa anterior, ou limpa a situacao. */
      const situacaoPendente = () => {
        const m = mensagemPendente;
        mensagemPendente = "";
        situacao(m);
      };

      const mostrarCampoCodigo = (sim: boolean) => {
        if (sim) blocoCodigo.removeAttribute("hidden");
        else blocoCodigo.setAttribute("hidden", "");
      };

      /** Cada pagina que abre no iframe: `alert()` vira mensagem na janela, e a saida marca a navegacao. */
      function prepararJanela(iframe: HTMLIFrameElement): void {
        let janela: Window | null = null;
        try {
          janela = iframe.contentWindow;
        } catch {
          janela = null;
        }
        if (!janela) return;
        try {
          janela.alert = (m?: unknown) => {
            mensagemCliente = String(m ?? "");
          };
          // beforeunload: a navegacao comecou (o pedido ainda vai ao servidor); pagehide: chegou.
          janela.addEventListener("beforeunload", () => {
            navegou = true;
          });
          janela.addEventListener("pagehide", () => {
            navegou = true;
          });
        } catch {
          // sem acesso a janela: a espera por prazo cobre
        }
      }

      /** Carrega (ou recarrega) a tela de pesquisa e mostra o codigo. */
      function getDadosIframeProcessoPublicoPro(): void {
        geracao += 1;
        const minha = geracao;
        aguardandoResultado = false;
        partes = null;
        const iframe = getCheckerProcessoPublicoPro();
        imagem.replaceChildren();
        codigo.value = "";
        ocupado(true);
        if (!mensagemPendente) situacao("Abrindo a Pesquisa Pública do SEI…");
        const desistir = setTimeout(() => {
          if (minha !== geracao) return;
          ocupado(false);
          situacao("A Pesquisa Pública não respondeu. Ela pode não estar instalada neste SEI ou estar fora do ar.", true);
        }, ESPERA_MS);
        iframe.addEventListener("load", () => {
          clearTimeout(desistir);
          if (minha !== geracao) return;
          prepararJanela(iframe);
          // Depois de pesquisar, a pagina nova e o resultado (ou o erro).
          if (!aguardandoResultado) conferirPesquisa(minha);
        });
        iframe.src = urlPesquisa();
      }

      function conferirPesquisa(minha: number): void {
        const doc = documentoDoIframe();
        partes = doc ? partesDaPesquisa(doc) : null;
        ocupado(false);
        if (!doc || !partes) {
          situacao("A Pesquisa Pública não foi encontrada neste SEI (a tela não tem o campo do processo).", true);
          return;
        }
        semCodigo = !partes.captcha;
        if (semCodigo) {
          if (partes.recaptcha) {
            situacao(
              "A Pesquisa Pública deste SEI usa reCAPTCHA, que só funciona na própria página. Abra a pesquisa, copie o link do documento e insira com o botão Link do editor.",
              true,
            );
            return;
          }
          mostrarCampoCodigo(false);
          situacaoPendente();
          processo.focus({ preventScroll: true });
          return;
        }
        mostrarCampoCodigo(true);
        if (!partes.img) {
          situacao("A imagem de verificação não foi encontrada na Pesquisa Pública.", true);
          return;
        }
        acompanharCodigo(doc, partes.img, minha);
      }

      /** Copia a imagem ja carregada (sem pedir de novo ao servidor). */
      function copiarImagem(img: HTMLImageElement): string {
        const bruto = img.getAttribute("src") ?? "";
        if (/^data:/i.test(bruto)) return bruto;
        try {
          const tela = c.doc.createElement("canvas");
          tela.width = img.naturalWidth || img.width;
          tela.height = img.naturalHeight || img.height;
          tela.getContext("2d")!.drawImage(img, 0, 0);
          return tela.toDataURL("image/png");
        } catch {
          return img.src || bruto;
        }
      }

      function esperarImagem(img: HTMLImageElement, pronto: () => void): void {
        if (img.complete && img.naturalWidth) {
          pronto();
          return;
        }
        let feito = false;
        let prazo: ReturnType<typeof setTimeout> | undefined;
        const fim = () => {
          if (feito) return;
          feito = true;
          clearTimeout(prazo);
          pronto();
        };
        img.addEventListener("load", fim);
        img.addEventListener("error", fim);
        prazo = setTimeout(fim, 5000);
      }

      /**
       * A pagina troca o codigo sozinha logo depois de abrir e depois de cada pesquisa. A imagem mostrada aqui segue a do
       * iframe: so aparece depois que a troca inicial acontece (ou o prazo passa), e se atualiza a cada troca.
       */
      function acompanharCodigo(doc: Document, inicial: HTMLImageElement, minha: number): void {
        let img = inicial;
        let mostrou = false;
        const mostrar = () => {
          if (minha !== geracao) return;
          img = (img.id ? (doc.getElementById(img.id) as HTMLImageElement | null) : null) ?? img;
          esperarImagem(img, () => {
            if (minha !== geracao) return;
            const src = copiarImagem(img);
            const atual = imagem.querySelector("img");
            if (atual) atual.setAttribute("src", src);
            else {
              const outro = h(
                "button",
                {
                  type: "button",
                  class: "spro-botao-icone pequeno",
                  title: "Outro código",
                  "aria-label": "Outro código",
                  onclick: () => {
                    mensagemPendente = "";
                    outroCodigo(doc);
                  },
                },
                icone("atualizar", 15),
              );
              imagem.replaceChildren(h("img", { src, alt: "Código de verificação" }), outro);
            }
            codigo.value = "";
            if (!mostrou) {
              mostrou = true;
              situacaoPendente();
              codigo.focus({ preventScroll: true });
            }
          });
        };
        // Sem troca em 2,5 s: a imagem da pagina ja e a valida.
        let prazo = setTimeout(mostrar, 2500);
        const Observador =
          (doc.defaultView as unknown as { MutationObserver?: typeof MutationObserver } | null)?.MutationObserver ??
          (c.win as unknown as { MutationObserver?: typeof MutationObserver }).MutationObserver;
        if (!Observador) return;
        try {
          const observador = new Observador(() => {
            if (minha !== geracao) {
              observador.disconnect();
              return;
            }
            clearTimeout(prazo);
            // Espera assentar (a pagina pode trocar mais de uma vez em seguida).
            prazo = setTimeout(mostrar, 250);
          });
          observador.observe(img, { attributes: true, attributeFilter: ["src"] });
        } catch {
          // sem observador: mostra pelo prazo
        }
      }

      /** Outro codigo pelo botao da propria pagina (sem recarregar); sem ele, recarrega. */
      function outroCodigo(doc: Document): void {
        const botao =
          doc.querySelector<HTMLElement>('button[onclick*="infraGerarNovoCaptcha"]') ??
          doc.getElementById("infraImgRecarregarCaptcha")?.closest<HTMLElement>("button");
        if (botao && doc === documentoDoIframe()) {
          botao.click();
          codigo.value = "";
          codigo.focus({ preventScroll: true });
          return;
        }
        getDadosIframeProcessoPublicoPro();
      }

      /** Erro na pesquisa: o codigo ja foi usado, entao vem outro. */
      function falhou(msg: string): void {
        ocupado(false);
        aguardandoResultado = false;
        mensagemPendente = msg + (semCodigo ? "" : " Digite o novo código.");
        getDadosIframeProcessoPublicoPro();
      }

      /** A propria pagina pesquisa (clique de verdade no botao dela): o JavaScript dela roda. */
      function loadListaProcessoPublicoPro(): void {
        if (enviando) return;
        const numero = processo.value.trim();
        const digitado = codigo.value.trim();
        if (!numero || (!digitado && !semCodigo)) {
          avisar(semCodigo ? "Informe o número do processo." : "Informe o número do processo e o código de verificação.");
          return;
        }
        if (!partes) {
          situacao("A Pesquisa Pública ainda não carregou.", true);
          return;
        }
        blocoLista.setAttribute("hidden", "");
        inserir.setAttribute("disabled", "");
        ocupado(true);
        situacao("Pesquisando…");
        mensagemCliente = "";
        mensagemPendente = "";
        navegou = false;
        aguardandoResultado = true;
        docEnviado = documentoDoIframe();
        partes.protocolo.value = numero;
        if (partes.captcha) partes.captcha.value = digitado;
        try {
          if (partes.enviar && typeof partes.enviar.click === "function") partes.enviar.click();
          else enviarFormulario(partes.form);
        } catch (e) {
          falhou(`Não foi possível pesquisar: ${e instanceof Error ? e.message : String(e)}.`);
          return;
        }
        aguardarResultado(geracao, Date.now());
      }

      /** `submit` pelo prototipo: um controle chamado `submit` no formulario esconderia o metodo. */
      function enviarFormulario(form: HTMLFormElement): void {
        (c.win as unknown as { HTMLFormElement: typeof HTMLFormElement }).HTMLFormElement.prototype.submit.call(form);
      }

      /** Espera o resultado aparecer: pagina nova (navegou) ou a mesma, preenchida por AJAX. */
      function aguardarResultado(minha: number, inicio: number): void {
        let viuCarregando = false;
        let semMudancaDesde = 0;
        let empurrou = false;
        const olhar = () => {
          if (minha !== geracao || !aguardandoResultado) return;
          const agora = Date.now();
          const doc = documentoDoIframe();
          if (mensagemCliente) {
            falhou(mensagemCliente);
            return;
          }
          if (doc?.body) {
            // Pagina nova com o aviso vermelho do SEI (codigo errado etc.): erro na hora.
            const erroSei = doc !== docEnviado ? avisoDeErro(doc) : "";
            if (erroSei) {
              falhou(/desafio/i.test(erroSei) ? `O código de confirmação não conferiu (${erroSei}).` : erroSei);
              return;
            }
            if (doc.querySelector("#tblDocumentos")) {
              aguardandoResultado = false;
              mostrarDocumentos({ doc, url: doc.location?.href || urlPesquisa() });
              return;
            }
            const a = linkDoProcesso(doc);
            if (a) {
              aguardandoResultado = false;
              void abrirProcesso(absoluta(a.getAttribute("href") ?? "", doc.location?.href || urlPesquisa()));
              return;
            }
            const mesmaPagina = doc === docEnviado;
            if (carregando(doc)) {
              viuCarregando = true;
              semMudancaDesde = 0;
            } else if (doc.readyState === "complete" && !semMudancaDesde) {
              semMudancaDesde = agora;
            }
            // Terminou sem resultado: pagina nova ja quieta, ou a mesma depois do "Pesquisando...".
            const quieta = semMudancaDesde > 0 && agora - semMudancaDesde > 1500;
            if (quieta && (!mesmaPagina || viuCarregando)) {
              falhou(mensagemDaPagina(doc) || "Nenhum processo público encontrado com esse número (ou código incorreto).");
              return;
            }
            // O botao nao fez nada: envia o formulario direto, uma vez.
            if (mesmaPagina && !navegou && !viuCarregando && !empurrou && agora - inicio > 2000 && partes) {
              empurrou = true;
              try {
                enviarFormulario(partes.form);
              } catch {
                // o prazo abaixo encerra a espera
              }
            }
          }
          if (agora - inicio > ESPERA_MS + 10000) {
            aguardandoResultado = false;
            ocupado(false);
            console.warn("[SEIPro/processo-publico] sem resultado; pagina da pesquisa:", doc?.body?.innerHTML.slice(0, 4000));
            situacao("A Pesquisa Pública não devolveu resultado. Tente de novo ou abra a pesquisa.", true);
            return;
          }
          setTimeout(olhar, 300);
        };
        olhar();
      }

      /** Pagina do processo: lida direto; se a lista vier por JavaScript, abre no iframe e espera. */
      async function abrirProcesso(url: string): Promise<void> {
        const minha = geracao;
        situacao("Lendo os documentos do processo…");
        try {
          const pagina = await baixar(url);
          if (minha !== geracao) return;
          if (pagina.doc.querySelector("#tblDocumentos")) {
            mostrarDocumentos(pagina);
            return;
          }
          const iframe = c.doc.getElementById(ID_IFRAME) as HTMLIFrameElement | null;
          if (!iframe) return;
          aguardandoResultado = true;
          docEnviado = documentoDoIframe();
          iframe.src = url;
          aguardarResultado(minha, Date.now());
        } catch (e) {
          if (minha !== geracao) return;
          ocupado(false);
          situacao(`Não foi possível abrir o processo: ${e instanceof Error ? e.message : String(e)}`);
        }
      }

      function mostrarDocumentos(pagina: { doc: Document; url: string }): void {
        ocupado(false);
        documentos = lerDocumentosPublicos(pagina.doc, pagina.url, w.getCitacaoDoc?.() ?? "SEI nº ", processo.value.trim());
        lista.replaceChildren(
          ...documentos.map((d, i) =>
            caixa({ name: "docPublico", value: String(i), ...(i === 0 ? { checked: "checked" } : {}) }, d.rotulo, "radio"),
          ),
        );
        blocoLista.removeAttribute("hidden");
        inserir.removeAttribute("disabled");
        // O ultimo item e o proprio processo.
        const dele = documentos.slice(0, -1);
        const publicos = dele.filter((d) => !d.restrito).length;
        situacao(
          dele.length
            ? `${publicos} de ${dele.length} documento(s) com link público.`
            : "O processo não tem documentos na lista pública. Dá para inserir o link do processo.",
        );
      }

      const aoEnter = (ev: Event) => {
        if ((ev as KeyboardEvent).key !== "Enter") return;
        ev.preventDefault();
        loadListaProcessoPublicoPro();
      };
      pesquisar.addEventListener("click", () => loadListaProcessoPublicoPro());
      processo.addEventListener("keydown", aoEnter);
      codigo.addEventListener("keydown", aoEnter);
      inserir.addEventListener("click", () => {
        const marcado = [...lista.querySelectorAll<HTMLInputElement>("input")].find((i) =>
          typeof i.checked === "boolean" ? i.checked : i.hasAttribute("checked"),
        );
        const escolhido = marcado ? documentos[Number(marcado.getAttribute("value"))] : undefined;
        if (!escolhido) {
          avisar("Escolha o documento a inserir.");
          return;
        }
        A.withEdit(ed, () => A.insertHtml(ed, escolhido.html));
        dialogo.fechar();
      });

      const raiz = formulario(
        grupo("Processo", { para: "processoPub" }, processo),
        blocoCodigo,
        h("div", { class: "spro-barra fim" }, estado, pesquisar),
        blocoLista,
        h("div", { class: "spro-dialogo-rodape" }, inserir),
      );
      const dialogo = abrirDialogo(c.doc, {
        titulo: "Adicionar link de documento público",
        largura: 640,
        conteudo: raiz,
        aoFechar: () => {
          geracao += 1;
          partes = null;
          aguardandoResultado = false;
          ocupado(false);
          c.doc.getElementById(ID_IFRAME)?.remove();
        },
      });
      getDadosIframeProcessoPublicoPro();
    }

    return { getCheckerProcessoPublicoPro, openDialogProcessoPublicoPro };
  },
};
