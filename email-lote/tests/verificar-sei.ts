import type { Arvore, DocumentoArvore } from "@nucleo/dominio/arvore";
import { ErroSei } from "@nucleo/sessao/erros";
import type { Http, Pagina } from "@nucleo/sessao/http";
import type { PedidoEnvio } from "../src/modelo/tipos";
import { recarregarArvore } from "../src/pagina/executor";
import {
  citacoesDoEmail,
  enviarOficio,
  linkDoEmail,
  listarProcesso,
  mensagensNovas,
  opcoesFormulario,
  type SessaoSei,
} from "../src/pagina/sei";
import { analisar, checar, fixture, lanca, pagina, secao } from "./util";

const ID = "10994570"; // o documento que a tela salva traz em hdnDocumentos
const doc = (id: string, titulo: string, o: Partial<DocumentoArvore> = {}): DocumentoArvore => ({
  id,
  numero: `9${id.slice(-6)}`,
  titulo,
  pasta: null,
  externo: false,
  formato: "interno",
  nivel: "publico",
  assinado: true,
  assinaturas: [],
  cancelado: false,
  link: `controlador.php?acao=arvore_visualizar&id_documento=${id}`,
  src: `controlador.php?acao=documento_visualizar&id_documento=${id}`,
  acoes: [],
  botoes: [],
  ...o,
});
const arvore = (documentos: DocumentoArvore[]): Arvore =>
  ({ idProcedimento: "10967140", protocolo: "15.60.00000996/2026.72", nivel: "publico", documentos }) as unknown as Arvore;

interface Falso {
  sei: SessaoSei;
  posts: Array<ReadonlyArray<readonly [string, string]>>;
  docs: DocumentoArvore[];
}

function seiFalso(
  o: { resposta?: (campos: ReadonlyArray<readonly [string, string]>) => Pagina; semLink?: boolean; registraEmail?: boolean } = {},
): Falso {
  const docs = [
    doc(ID, "Ofício nº 29 Circular - IPPLAM SEFAZ"),
    doc("10994571", "Ofício nº 29 Circular - IPPLAM IAM", { assinado: false }),
    doc("10994572", "Convite", { externo: true, formato: "pdf", assinado: false }),
    doc("10994573", "E-mail 10121491", { formato: "email", assinado: false }),
    doc("10994574", "Ofício antigo", { cancelado: true }),
  ];
  const posts: Falso["posts"] = [];
  const telaEmail = fixture("documento_enviar_email.html");
  const http: Http = {
    base: new URL("https://sei.exemplo.gov.br/sei/"),
    absoluta: (u) => u,
    baixar: async () => ({ bytes: new Uint8Array(), tipo: "", nome: "" }),
    obter: async (url) => {
      if (url.includes("acao=arvore_visualizar")) {
        return pagina(
          url,
          o.semLink
            ? "<html></html>"
            : `<script>var linkDocumentoEnviarEmail = 'controlador.php?acao=documento_enviar_email&amp;id_documento=${ID}';</script>`,
        );
      }
      if (url.includes("acao=documento_enviar_email")) return pagina(url, telaEmail);
      throw new Error(`url inesperada ${url}`);
    },
    enviar: async (url, campos) => {
      posts.push(campos);
      if (o.resposta && !o.registraEmail) return o.resposta(campos);
      if (o.registraEmail !== false) docs.push(doc("10999999", "E-mail 10199999", { formato: "email", numero: "10199999" }));
      return o.resposta ? o.resposta(campos) : pagina(url, "<html><body><script>window.close();</script></body></html>");
    },
  };
  const sei: SessaoSei = {
    http,
    arvore: async () => arvore([...docs]),
    invalidar: () => undefined,
    ajax: async () => [{ id: "34", texto: "Informação Pessoal (Art. 31 da Lei nº 12.527/2011)" }],
  };
  return { sei, posts, docs };
}

const PEDIDO: PedidoEnvio = {
  processo: "15.60.00000996/2026.72",
  idDocumento: ID,
  para: ["Fulano@Maringa.pr.gov.br", "fulano@maringa.pr.gov.br", "outro@x.br"],
  assunto: "Ofício Circular nº 29/2026 - IPPLAM - Convite",
  mensagem: "Prezado Senhor,\n\nSegue o ofício.",
  remetente: "",
  nivel: "publico",
};

const campo = (campos: ReadonlyArray<readonly [string, string]>, nome: string) => campos.filter(([n]) => n === nome).map(([, v]) => v);

export async function verificarSei(): Promise<void> {
  secao("árvore: ofícios, e-mails e outros");
  const f0 = seiFalso();
  const l = listarProcesso(arvore(f0.docs));
  checar("ofícios (pelo nome, sem anexo externo)", l.oficios.map((o) => o.id).join() === `${ID},10994571,10994574`, l.oficios);
  checar(
    "situação: pronto, não assinado, cancelado",
    l.oficios.map((o) => o.situacao).join() === "pronto,nao-assinado,cancelado",
    l.oficios,
  );
  checar("e-mails já registrados", l.emails.length === 1 && l.emails[0].id === "10994573");
  checar("outros (anexos possíveis)", l.outros.map((o) => o.id).join() === "10994572", l.outros);

  secao("tela do documento: link do e-mail");
  checar(
    "var linkDocumentoEnviarEmail",
    linkDoEmail("var linkDocumentoEnviarEmail = 'controlador.php?acao=documento_enviar_email&amp;x=1';") ===
      "controlador.php?acao=documento_enviar_email&x=1",
  );
  checar("sem var (SEI 5 declara antes)", linkDoEmail("linkDocumentoEnviarEmail = 'a?b';") === "a?b");

  secao("envio: o POST do formulário real do SEI 5 (Maringá)");
  const f = seiFalso();
  const r = await enviarOficio(f.sei, PEDIDO);
  const post = f.posts[0] ?? [];
  checar("um POST", f.posts.length === 1);
  checar("remetente: a única opção", campo(post, "selDe")[0]?.includes("ipplam_ddec@maringa.pr.gov.br") === true, campo(post, "selDe"));
  checar(
    "destinatários sem repetição, minúsculos, separados por ;",
    campo(post, "hdnDestinatario")[0] === "fulano@maringa.pr.gov.br;outro@x.br",
    campo(post, "hdnDestinatario"),
  );
  checar("assunto e mensagem", campo(post, "txtAssunto")[0] === PEDIDO.assunto && campo(post, "txaMensagem")[0] === PEDIDO.mensagem);
  checar("nível público", campo(post, "rdoNivelAcesso")[0] === "0" && campo(post, "selHipoteseLegal")[0] === "null");
  checar(
    "o ofício vai anexo (hdnDocumentos da tela)",
    campo(post, "hdnDocumentos")[0]?.startsWith(`${ID}±`) === true,
    campo(post, "hdnDocumentos"),
  );
  checar("hdnFlagEmail mantido", campo(post, "hdnFlagEmail")[0] === "1");
  checar("sem cópia oculta", !campo(post, "chkSinCCO").length);
  checar("confirmado pela árvore, com o nº do e-mail", r.confirmado && r.email === "10199999", r);

  secao("envio: restrito, anexo extra");
  const fr = seiFalso();
  await enviarOficio(fr.sei, { ...PEDIDO, nivel: "restrito", hipotese: "34", anexos: ["10994572"] });
  const pr = fr.posts[0] ?? [];
  checar("restrito com hipótese", campo(pr, "rdoNivelAcesso")[0] === "1" && campo(pr, "selHipoteseLegal")[0] === "34");
  const anexos = (campo(pr, "hdnDocumentos")[0] ?? "").split("¥").map((x) => x.split("±")[0]);
  checar("ofício + convite", anexos.join() === `${ID},10994572`, anexos);
  checar(
    "restrito sem hipótese: recusa antes do POST",
    (await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, nivel: "restrito" })))?.codigo === "ARGUMENTO_INVALIDO",
  );

  secao("envio: recusas");
  const naoAssinado = await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, idDocumento: "10994571" }));
  checar("não assinado", naoAssinado?.codigo === "SEI_ACAO_INDISPONIVEL" && /assinado/.test(naoAssinado.message ?? ""), naoAssinado);
  checar(
    "cancelado",
    (await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, idDocumento: "10994574" })))?.codigo === "SEI_ACAO_INDISPONIVEL",
  );
  checar(
    "fora da árvore",
    (await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, idDocumento: "1" })))?.codigo === "SEI_NAO_ENCONTRADO",
  );
  const fi = seiFalso();
  checar(
    "e-mail inválido: nenhum POST",
    (await lanca(() => enviarOficio(fi.sei, { ...PEDIDO, para: ["fulano@"] })))?.codigo === "ARGUMENTO_INVALIDO" && !fi.posts.length,
  );
  checar("sem destinatário", (await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, para: [] })))?.codigo === "ARGUMENTO_INVALIDO");
  checar(
    "sem link de e-mail na tela",
    (await lanca(() => enviarOficio(seiFalso({ semLink: true }).sei, PEDIDO)))?.codigo === "SEI_ACAO_INDISPONIVEL",
  );
  checar(
    "remetente que não existe",
    (await lanca(() => enviarOficio(seiFalso().sei, { ...PEDIDO, remetente: "outro@x" })))?.codigo === "ARGUMENTO_INVALIDO",
  );
  const tela = fixture("documento_enviar_email.html");
  const devolveuEnviou = await enviarOficio(seiFalso({ registraEmail: true, resposta: () => pagina("x", tela) }).sei, PEDIDO);
  checar(
    "SEI devolve a tela do e-mail, mas o e-mail entrou no processo: enviado",
    devolveuEnviou.confirmado && devolveuEnviou.email === "10199999",
    devolveuEnviou,
  );
  const avisoWarn = console.warn;
  console.warn = () => undefined;
  const devolveu = await lanca(() => enviarOficio(seiFalso({ resposta: () => pagina("x", tela) }).sei, PEDIDO));
  checar("SEI devolve a tela sem e-mail novo: falha", devolveu?.codigo === "SEI_RESPOSTA_INESPERADA", devolveu);
  const comAlerta = tela.replace("function finalizar(){", "alert('Nenhum servidor de e-mail configurado.');\nfunction finalizar(){");
  const alertou = await lanca(() => enviarOficio(seiFalso({ resposta: () => pagina("x", comAlerta) }).sei, PEDIDO));
  console.warn = avisoWarn;
  checar("a mensagem nova do SEI chega ao painel", /Nenhum servidor de e-mail configurado/.test(alertou?.message ?? ""), alertou);
  checar("os alerts da validação da tela não contam", mensagensNovas(tela, tela).length === 0);
  const recusou = seiFalso({
    resposta: () => {
      throw new ErroSei("SEI_VALIDACAO", "Endereço eletrônico inválido.");
    },
  });
  checar("validação do SEI chega como erro", (await lanca(() => enviarOficio(recusou.sei, PEDIDO)))?.codigo === "SEI_VALIDACAO");
  const semRegistro = await enviarOficio(seiFalso({ registraEmail: false }).sei, PEDIDO);
  checar("aceito sem e-mail novo na árvore: não confirmado", !semRegistro.confirmado, semRegistro);

  secao("opções do formulário");
  const op = await opcoesFormulario(seiFalso().sei, PEDIDO.processo, ID);
  checar("remetentes", op.remetentes.length === 1 && op.remetentes[0].texto.includes("IPPLAM"), op.remetentes);
  checar("hipóteses (pelo ajax da tela)", op.hipoteses.length === 1 && op.hipoteses[0].id === "34", op.hipoteses);

  secao("árvore da tela: recarga depois do lote");
  const tela2 = analisar(
    '<html><body><iframe id="ifrArvore" src="controlador.php?acao=procedimento_visualizar&amp;id_procedimento=777&amp;infra_hash=0"></iframe></body></html>',
  );
  checar("mesmo processo: recarrega", recarregarArvore(tela2, "777"));
  checar("outro processo na tela: não mexe", !recarregarArvore(tela2, "778"));
  checar("sem árvore na tela: não mexe", !recarregarArvore(analisar("<html><body></body></html>"), "777"));

  secao("e-mails já registrados: ofícios citados");
  const cit = citacoesDoEmail(
    "De: ipplam@x.br Para: fulano@x.br Anexos: SEI_9832379_Oficio.pdf, 15.60.00000996/2026.72, 1234567",
    new Set(["9832379", "9832384"]),
  );
  checar("só nº SEI de ofícios do processo", cit.oficios.join() === "9832379", cit);
  checar("endereços", cit.para.join() === "ipplam@x.br,fulano@x.br", cit);
}
