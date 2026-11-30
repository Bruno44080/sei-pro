import type { Arvore, DocumentoArvore } from "@nucleo/dominio/arvore";
import { ErroSei } from "@nucleo/sessao/erros";
import { consultarProcesso, type Leitor } from "../src/pagina/consulta";
import { checar, secao } from "./util";

const doc = (id: string, titulo: string, o: Partial<DocumentoArvore> = {}): DocumentoArvore => ({
  id,
  numero: id,
  titulo,
  pasta: null,
  externo: false,
  formato: "interno",
  nivel: "publico",
  assinado: true,
  assinaturas: [],
  cancelado: false,
  link: "",
  src: "x",
  acoes: [],
  botoes: [],
  ...o,
});

const arvore = (documentos: DocumentoArvore[], nivel: Arvore["nivel"] = "publico"): Arvore =>
  ({
    idProcedimento: "1",
    protocolo: "01.06.00172277/2026.04",
    tipo: "",
    nivel,
    marcadores: ["Inserido no DOM"],
    documentos,
  }) as unknown as Arvore;

function leitorFalso(a: Arvore | Error, textos: Record<string, string>, abertoEm: string[] | null = ["GOOF", "SMGP"]) {
  const lidos: string[] = [];
  const leitor: Leitor = {
    arvore: async () => {
      if (a instanceof Error) throw a;
      return a;
    },
    texto: async (_a, d) => {
      lidos.push(d.id);
      const t = textos[d.id];
      if (t === undefined) throw new Error("sem acesso");
      return t;
    },
    abertoEm: () => abertoEm,
  };
  return { leitor, lidos };
}

const O = { publicadora: "GOOF", documentos: [] as string[], max: 15 };

const SOLICITACAO =
  "Ao Diário Oficial do Município,\n\nSegue para publicação o(a) decreto/portaria abaixo relacionado(a):\n\n- Decreto 1809 (9747436);\n- Decreto 1810 (9747661);\n- Decreto 1999 (9999999);\n- Telefone 3220001.\n\nAtenciosamente,";
const AVISO = "Informamos que o Decreto 1809 (9747436) foi publicado no Diário Oficial do Município, edição nº 1.500, de 18/11/2026.";

export async function verificarConsulta(): Promise<void> {
  secao("consulta: lê todos os despachos, de baixo para cima");
  const docs = [
    doc("9747436", "Decreto 1809"),
    doc("9747661", "Decreto 1810"),
    doc("100", "Ofício 10"),
    doc("200", "Despacho 20", { unidadeGeradora: "SMGP" }),
    doc("300", "Despacho 21", { unidadeGeradora: "GOOF" }),
    doc("400", "Despacho 22", { unidadeGeradora: "SMGP" }),
  ];
  const textos = { "200": SOLICITACAO, "300": AVISO, "400": "Ciente." };
  const a = leitorFalso(arvore(docs), textos);
  const r = await consultarProcesso(a.leitor, "100/2026", { ...O, documentos: ["9747436", "9747661"] });
  checar(
    "lê os três despachos, do último ao primeiro",
    a.lidos.join() === "400,300,200" && r.despachos.map((d) => d.posicao).join() === "6,5,4",
    a.lidos,
  );
  checar(
    "classes: ciente=outro, GOOF=aviso, outra unidade=solicitação",
    r.despachos.map((d) => d.classe).join() === "outro,aviso,solicitacao",
  );
  checar(
    "citações só de documentos que existem na árvore (sem 9999999, sem telefone, sem o próprio despacho)",
    r.despachos[2].documentos.join() === "9747436,9747661",
    r.despachos[2].documentos,
  );
  checar("data e edição citadas", r.despachos[1].datas.join() === "2026-11-18" && r.despachos[1].edicoes.includes("1500"));
  checar("totais e sem corte", r.totalDespachos === 3 && !r.truncado);
  checar(
    "onde está aberto, marcadores e o id do processo vêm da árvore",
    r.abertoEm?.join() === "GOOF,SMGP" && r.marcadores?.join() === "Inserido no DOM" && r.idProcedimento === "1",
    r,
  );
  checar("ids internos dos documentos", r.ids?.["9747436"] === "9747436", r.ids);
  checar("assinatura do despacho e o id", r.despachos[1].assinado === true && r.despachos[1].id === "300");

  secao("consulta: o aviso parcial e o aviso sem assinatura");
  const PARCIAL =
    "Prezados(as) Senhores(as):\nInformamos que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão) publicado(s) no Diário Oficial do Município de Maringá edição n.º 4936 de 01 de outubro de 2026:\n- Decreto 1809 (9747436)\nO(s) ato(s) abaixo relacionado(s) será(ão) publicado(s) oportunamente:\n- Decreto 1810 (9747661)\nAtenciosamente.";
  const p = leitorFalso(
    arvore([
      doc("9747436", "Decreto 1809"),
      doc("9747661", "Decreto 1810"),
      doc("300", "Despacho 21", { unidadeGeradora: "GOOF", assinado: false }),
    ]),
    { "300": PARCIAL },
    null,
  );
  const rp = await consultarProcesso(p.leitor, "1", { ...O, documentos: ["9747436"] });
  const av = rp.despachos[0];
  checar(
    "aviso parcial: publicados e pendentes separados",
    av.classe === "aviso" && av.documentos.join() === "9747436" && av.pendentes?.join() === "9747661",
    av,
  );
  checar("sem assinatura é lido como tal", av.assinado === false);
  checar("o título do pendente vem junto", rp.titulos["9747661"] === "Decreto 1810");
  checar("a tela sem a mensagem de unidades: null", rp.abertoEm === null);
  checar(
    "títulos dos documentos da planilha e dos citados",
    r.titulos["9747436"] === "Decreto 1809" && r.titulos["9747661"] === "Decreto 1810",
    r.titulos,
  );

  secao("consulta: limite, cancelado, sigiloso, erro");
  const muitos = leitorFalso(arvore(Array.from({ length: 5 }, (_, i) => doc(String(i + 1), `Despacho ${i}`))), {});
  const corte = await consultarProcesso(muitos.leitor, "1", { ...O, max: 2 });
  checar("respeita o máximo e avisa que cortou", corte.despachos.length === 2 && corte.totalDespachos === 5 && corte.truncado);
  const c = leitorFalso(arvore([doc("2", "Despacho 20", { cancelado: true }), doc("3", "Despacho 21", { nivel: "sigiloso" })]), {});
  const rc = await consultarProcesso(c.leitor, "100/2026", O);
  checar(
    "cancelado é ignorado; sigiloso não é lido",
    rc.totalDespachos === 1 && c.lidos.length === 0 && rc.despachos[0].trecho === "(despacho sigiloso)",
    rc,
  );
  checar("processo sigiloso", (await consultarProcesso(leitorFalso(arvore([], "sigiloso"), {}).leitor, "1", O)).status === "sigiloso");
  const nf = await consultarProcesso(leitorFalso(new ErroSei("SEI_NAO_ENCONTRADO", "Nada encontrado"), {}).leitor, "1", O);
  checar("processo não encontrado", nf.status === "nao-encontrado" && /Nada/.test(nf.mensagem ?? ""));
  const er = await consultarProcesso(leitorFalso(new Error("rede caiu"), {}).leitor, "1", O);
  checar("erro qualquer", er.status === "erro" && er.mensagem === "rede caiu");
  const falha = await consultarProcesso(leitorFalso(arvore([doc("5", "Despacho 1", { unidadeGeradora: "SMGP" })]), {}).leitor, "1", O);
  checar(
    "despacho ilegível: processo ok, sem decisão, com a mensagem",
    falha.status === "ok" && falha.despachos[0].classe === "outro" && /Nao foi possivel ler/.test(falha.mensagem ?? ""),
    falha,
  );
}
