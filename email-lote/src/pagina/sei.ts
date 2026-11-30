/**
 * O que roda na aba do SEI (só ela tem a sessão): separar a árvore, ler o cabeçalho de cada ofício, ler os e-mails
 * já registrados no processo e enviar um ofício por e-mail pela tela "Enviar Documento por Correio Eletrônico".
 *
 * O texto inteiro dos documentos nunca sai daqui: o painel recebe só o cabeçalho lido, e dos e-mails só os nº SEI
 * dos ofícios citados e os endereços.
 *
 * Envio (`enviarOficio`), um POST por ofício, o mesmo que a pessoa faria à mão:
 *   1. a árvore é relida (forçada): o ofício tem de estar lá, assinado, não cancelado e não sigiloso;
 *   2. a tela do documento (`arvore_visualizar`) traz o link assinado `linkDocumentoEnviarEmail`;
 *   3. o formulário `#frmEmail` já vem com o ofício em "Documentos do processo" (hdnDocumentos), e isso é conferido;
 *   4. remetente, destinatários (hdnDestinatario, separados por ";"), assunto, mensagem e nível de acesso;
 *   5. depois do POST, a tela do e-mail não pode voltar (seria recusa sem mensagem), e a árvore relida deve ter um
 *      documento "E-mail" novo. Sem ele, o resultado é "enviado, não confirmado" e nunca é reenviado sozinho.
 */

import type { Arvore, DocumentoArvore } from "@nucleo/dominio/arvore";
import { lerConteudo } from "@nucleo/dominio/documento";
import { textoDoHtml } from "@nucleo/dominio/editor";
import { hipotesesDoFormulario } from "@nucleo/dominio/escrita";
import { Formulario, type ItemLupa } from "@nucleo/formulario/formulario";
import type { Sei } from "@nucleo/sei";
import { ErroSei } from "@nucleo/sessao/erros";
import type { Http } from "@nucleo/sessao/http";
import { emailValido } from "../modelo/contatos";
import { lerCabecalho } from "../modelo/oficio";
import type { EmailLido, ListaProcesso, OficioLido, OpcoesFormulario, PedidoEnvio, ResultadoEnvio, SituacaoOficio } from "../modelo/tipos";

/** O pedaço do `Sei` que este módulo usa (as provas passam um falso). */
export type SessaoSei = Pick<Sei, "arvore" | "invalidar" | "ajax"> & { http: Http };

export const ehOficio = (d: Pick<DocumentoArvore, "titulo" | "externo">): boolean =>
  !d.externo && /^of(?:i|\xed)cio\b/i.test(d.titulo.trim());
export const ehEmail = (d: Pick<DocumentoArvore, "formato">): boolean => d.formato === "email";

const resumo = (d: DocumentoArvore) => ({ id: d.id, numero: d.numero, titulo: d.titulo });

function situacaoDe(d: DocumentoArvore, arvore: Arvore): SituacaoOficio {
  if (d.cancelado) return "cancelado";
  if (d.nivel === "sigiloso" || arvore.nivel === "sigiloso") return "sigiloso";
  if (!d.assinado) return "nao-assinado";
  return "pronto";
}

export function listarProcesso(arvore: Arvore): ListaProcesso {
  const oficios = arvore.documentos.filter(ehOficio).map((d) => ({ ...resumo(d), situacao: situacaoDe(d, arvore) }));
  const emails = arvore.documentos.filter((d) => ehEmail(d) && !d.cancelado).map(resumo);
  const outros = arvore.documentos.filter((d) => !ehOficio(d) && !ehEmail(d) && !d.cancelado && d.nivel !== "sigiloso").map(resumo);
  return { protocolo: arvore.protocolo, idProcedimento: arvore.idProcedimento, oficios, emails, outros };
}

function acharDocumento(arvore: Arvore, id: string): DocumentoArvore {
  const d = arvore.documentos.find((x) => x.id === id);
  if (!d) throw new ErroSei("SEI_NAO_ENCONTRADO", `O documento não está mais na árvore do processo ${arvore.protocolo}.`);
  return d;
}

export async function lerOficio(sei: SessaoSei, processo: string, id: string): Promise<OficioLido> {
  const arvore = await sei.arvore(processo);
  const d = acharDocumento(arvore, id);
  const s = situacaoDe(d, arvore);
  if (s !== "pronto") throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${d.numero} não pode ser enviado (${s}).`);
  const c = await lerConteudo(sei as unknown as Sei, { arvore, documento: d });
  if (c.forma !== "html") throw new ErroSei("SEI_RESPOSTA_INESPERADA", `O documento ${d.numero} não é um documento editado no SEI.`);
  return { id, ...lerCabecalho(c.html) };
}

/** Os nº SEI de ofícios citados no texto de um e-mail registrado no processo, e os endereços dele. */
export function citacoesDoEmail(texto: string, numerosDeOficios: ReadonlySet<string>): { oficios: string[]; para: string[] } {
  const oficios = [...new Set(texto.match(/\d{6,}/g) ?? [])].filter((n) => numerosDeOficios.has(n));
  const para = [...new Set((texto.match(/[^\s@;,<>()"':]+@[^\s@;,<>()"']+\.[a-z]{2,}/gi) ?? []).map((e) => e.toLowerCase()))].filter(
    emailValido,
  );
  return { oficios, para };
}

export async function lerEmail(sei: SessaoSei, processo: string, id: string): Promise<EmailLido> {
  const arvore = await sei.arvore(processo);
  const d = acharDocumento(arvore, id);
  const numeros = new Set(arvore.documentos.filter(ehOficio).map((o) => o.numero.replace(/\D/g, "")));
  const c = await lerConteudo(sei as unknown as Sei, { arvore, documento: d });
  const texto = c.forma === "html" ? textoDoHtml(c.html) : "";
  return { id, numero: d.numero, ...citacoesDoEmail(texto, numeros) };
}

/** Link assinado da tela de e-mail do documento, pela variável que a tela do documento declara. */
export function linkDoEmail(htmlTelaDocumento: string): string | null {
  const m = /\blinkDocumentoEnviarEmail\s*=\s*'([^']+)'/.exec(htmlTelaDocumento);
  return m ? m[1].replace(/&amp;/g, "&") : null;
}

async function abrirFormulario(sei: SessaoSei, d: DocumentoArvore): Promise<Formulario> {
  if (!d.link) throw new ErroSei("SEI_ACAO_INDISPONIVEL", `Você não tem acesso ao documento ${d.numero}.`);
  const tela = await sei.http.obter(d.link);
  const link = linkDoEmail(tela.html);
  if (!link) throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O SEI não oferece o envio por e-mail do documento ${d.numero} nesta unidade.`);
  const form = await Formulario.abrir(sei.http, link, "#frmEmail");
  const anexados = form.itensLupa("selDocumentos").map((i) => i.id);
  if (!anexados.includes(d.id)) {
    throw new ErroSei("SEI_RESPOSTA_INESPERADA", `A tela de e-mail do SEI não trouxe o documento ${d.numero} como anexo.`);
  }
  return form;
}

const remetentesDe = (form: Formulario) => form.opcoes("selDe").filter((o) => o.valor !== "null" && o.valor.trim());

export async function opcoesFormulario(sei: SessaoSei, processo: string, id: string): Promise<OpcoesFormulario> {
  const arvore = await sei.arvore(processo);
  const form = await abrirFormulario(sei, acharDocumento(arvore, id));
  const remetentes = remetentesDe(form).map((o) => ({ valor: o.valor, texto: o.texto }));
  let hipoteses: OpcoesFormulario["hipoteses"] = [];
  try {
    hipoteses = await hipotesesDoFormulario(sei as unknown as Sei, form, "1");
  } catch {
    /* sem hipóteses: o painel só oferece "Público" */
  }
  return { remetentes, hipoteses };
}

/** Preenche o formulário (exportado para as provas conferirem o POST). */
export function preencherFormulario(form: Formulario, p: PedidoEnvio, arvore: Arvore): void {
  const para = [...new Set(p.para.map((e) => e.trim().toLowerCase()))];
  if (!para.length) throw new ErroSei("ARGUMENTO_INVALIDO", "Nenhum destinatário para o e-mail.");
  const invalido = para.find((e) => !emailValido(e));
  if (invalido) throw new ErroSei("ARGUMENTO_INVALIDO", `Endereço eletrônico "${invalido}" inválido.`);
  if (!p.assunto.trim()) throw new ErroSei("ARGUMENTO_INVALIDO", "Informe o assunto.");
  if (!p.mensagem.trim()) throw new ErroSei("ARGUMENTO_INVALIDO", "Informe a mensagem.");

  const remetentes = remetentesDe(form);
  if (p.remetente) form.escolher("selDe", p.remetente);
  else if (remetentes.length === 1) form.definir({ selDe: remetentes[0].valor });
  else
    throw new ErroSei(
      "ARGUMENTO_INVALIDO",
      remetentes.length ? "Escolha o remetente." : "A sua unidade não tem e-mail de remetente cadastrado no SEI.",
    );

  if (p.nivel === "restrito" && !p.hipotese) throw new ErroSei("ARGUMENTO_INVALIDO", "E-mail restrito exige hipótese legal.");

  form.definir({
    hdnDestinatario: para.join(";"),
    txtAssunto: p.assunto.trim(),
    txaMensagem: p.mensagem,
    rdoNivelAcesso: p.nivel === "restrito" ? "1" : "0",
    selHipoteseLegal: p.nivel === "restrito" ? (p.hipotese ?? "null") : "null",
    selGrauSigilo: "null",
    selTextoPadrao: "null",
    chkSinCCO: null,
  });

  if (p.anexos?.length) {
    const itens: ItemLupa[] = form.itensLupa("selDocumentos");
    for (const id of p.anexos) {
      if (itens.some((i) => i.id === id)) continue;
      const d = acharDocumento(arvore, id);
      if (d.cancelado || d.nivel === "sigiloso") throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O anexo ${d.numero} não pode ir por e-mail.`);
      itens.push({ id: d.id, texto: `${d.numero} - ${d.titulo}` });
    }
    form.definirLupa("selDocumentos", itens);
  }
}

export async function enviarOficio(sei: SessaoSei, p: PedidoEnvio): Promise<ResultadoEnvio> {
  const arvore = await sei.arvore(p.processo, { forcar: true });
  const d = acharDocumento(arvore, p.idDocumento);
  const s = situacaoDe(d, arvore);
  if (s === "nao-assinado") throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${d.numero} não está assinado.`);
  if (s !== "pronto") throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${d.numero} não pode ser enviado (${s}).`);
  const antes = new Set(arvore.documentos.filter(ehEmail).map((x) => x.id));

  const form = await abrirFormulario(sei, d);
  preencherFormulario(form, p, arvore);
  // Erro de validação (txaInfraValidacao) e exceção do SEI já viram ErroSei no `enviar`.
  const r = await form.enviar({ operacao: "o envio do e-mail" });
  sei.invalidar(arvore.idProcedimento);
  // A prova do envio é o documento "E-mail" novo na árvore, e não a tela que volta: depois de enviar, o SEI pode
  // redesenhar a mesma tela de e-mail (com o script que fecha a janela), e tomá-la por recusa marcava como falha um
  // e-mail que tinha saído.
  let depois: Arvore;
  try {
    depois = await sei.arvore(p.processo, { forcar: true });
  } catch {
    // Sem como conferir: "não confirmado" (fica registrado e não é reenviado sozinho), nunca "falhou".
    return { confirmado: false };
  }
  const novo = depois.documentos.filter((x) => ehEmail(x) && !antes.has(x.id)).pop();
  if (novo) return { confirmado: true, email: novo.numero };
  if (r.doc.querySelector("#frmEmail #txtAssunto")) {
    const motivo = mensagensNovas(form.pagina.html, r.html);
    console.warn("[SEI Pro] e-mail em lote: o SEI devolveu a tela do e-mail e nenhum e-mail novo apareceu no processo.", {
      documento: d.numero,
      url: r.url.replace(/infra_hash=\w+/, "infra_hash=..."),
      motivo,
      texto: (r.doc.body?.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 1500),
    });
    throw new ErroSei(
      "SEI_RESPOSTA_INESPERADA",
      motivo.length
        ? `O SEI não enviou: ${motivo.join(" ")}`
        : "O SEI devolveu a tela do e-mail e nenhum e-mail novo apareceu no processo (detalhes no console da aba do SEI).",
    );
  }
  return { confirmado: false };
}

/**
 * Mensagens que o SEI pôs na tela devolvida e que não estavam na tela original: os `alert('...')` novos (a tela
 * original já tem os da validação do formulário) e o aviso da barra, quando houver.
 */
export function mensagensNovas(original: string, devolvida: string): string[] {
  const alertas = (html: string) =>
    new Set([...html.matchAll(/alert\(\s*(['"])((?:\\.|(?!\1).)*)\1\s*\)/g)].map((m) => m[2].replace(/\\(.)/g, "$1").trim()));
  const antes = alertas(original);
  return [...alertas(devolvida)].filter((a) => a && !antes.has(a));
}
