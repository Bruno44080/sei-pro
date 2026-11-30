import { conferirProcesso } from "../src/modelo/confronto";
import { citacoes, classificar, partesDoAviso } from "../src/modelo/despacho";
import { dataPorExtenso, linkDaEdicao, partesDoPlano, textoDoDespacho } from "../src/modelo/modeloDespacho";
import type { DespachoLido, LinhaDiario, RespostaProcesso } from "../src/modelo/tipos";
import { checar, secao } from "./util";

const PROC = "01.06.00172277/2026.04";
const lin = (documento: string, edicao = "4936", publicacao = "2026-10-01"): LinhaDiario => ({
  n: 1,
  processo: PROC,
  chaveProcesso: PROC.replace(/\D/g, ""),
  documento,
  edicao,
  publicacao,
});
const pedido = (documentos: string[], extra: Partial<DespachoLido> = {}): DespachoLido => ({
  id: "500",
  numero: "9747000",
  titulo: "Despacho 12",
  unidade: "SMGP",
  daPublicadora: false,
  classe: "solicitacao",
  trecho: "",
  edicoes: [],
  datas: [],
  documentos,
  posicao: 5,
  ...extra,
});
const aviso = (documentos: string[], extra: Partial<DespachoLido> = {}): DespachoLido => ({
  id: "900",
  numero: "9760000",
  titulo: "Despacho 30",
  unidade: "GOOF",
  daPublicadora: true,
  classe: "aviso",
  assinado: true,
  trecho: "",
  edicoes: ["4936"],
  datas: ["2026-10-01"],
  documentos,
  posicao: 9,
  ...extra,
});
const TITULOS: Record<string, string> = {
  "9752753": "Decreto 1816",
  "9752800": "Decreto 1817",
  "9752900": "Portaria 230",
  "9747000": "Despacho 12",
};
const resp = (despachos: DespachoLido[], extra: Partial<RespostaProcesso> = {}): RespostaProcesso => ({
  status: "ok",
  protocolo: PROC,
  idProcedimento: "80799",
  abertoEm: ["GOOF"],
  marcadores: [],
  despachos,
  totalDespachos: despachos.length,
  titulos: TITULOS,
  ids: { "9752753": "111", "9752800": "112", "9752900": "113", "9747000": "500" },
  truncado: false,
  ...extra,
});

export function verificarSituacoes(): void {
  secao("situação 1: concluir ou resolvido, pela unidade em que está aberto");
  const certo = [aviso(["9752753"]), pedido(["9752753"])];
  const aberto = conferirProcesso([lin("9752753")], resp(certo));
  checar("aviso certo e assinado, aberto na GOOF: concluir", aberto.estado === "concluir" && aberto.aba === "concluir", aberto);
  checar("a ação diz concluir na GOOF", /Concluir o processo na GOOF/.test(aberto.acao), aberto.acao);
  const fora = conferirProcesso([lin("9752753")], resp(certo, { abertoEm: ["SMGP"] }));
  checar("aberto só em outra unidade: resolvido", fora.estado === "resolvido" && fora.abertoNaPublicadora === false);
  const nenhuma = conferirProcesso([lin("9752753")], resp(certo, { abertoEm: [] }));
  checar("concluído em todas as unidades: resolvido", nenhuma.estado === "resolvido");
  const hierarquica = conferirProcesso([lin("9752753")], resp(certo, { abertoEm: ["PMM/GOOF"] }));
  checar("sigla hierárquica (PMM/GOOF) conta como GOOF", hierarquica.estado === "concluir");
  const naoSei = conferirProcesso([lin("9752753")], resp(certo, { abertoEm: null }));
  checar(
    "sem saber onde está aberto: fica em concluir, com a observação",
    naoSei.estado === "concluir" && naoSei.avisos.some((a) => /em que unidades/.test(a)),
  );
  const semAss = conferirProcesso([lin("9752753")], resp([aviso(["9752753"], { assinado: false }), pedido(["9752753"])]));
  checar("aviso certo sem assinatura: aguardando a assinatura", semAss.estado === "assinatura" && semAss.aba === "aguardando", semAss);

  secao("situação 2: gerar o despacho (completo, complementar, parcial)");
  const gerar = conferirProcesso([lin("9752753"), lin("9752800")], resp([pedido(["9752753", "9752800"])]));
  checar(
    "publicado e solicitado, sem aviso: gerar completo com os dois atos e o pedido",
    gerar.estado === "gerar" &&
      gerar.despacho?.modo === "completo" &&
      gerar.despacho.atos.length === 2 &&
      gerar.despacho.pedidos[0]?.numero === "9747000",
    gerar.despacho,
  );
  checar("os atos levam o id interno (para a referência do SEI)", gerar.despacho?.atos[0].id === "111");
  const foraGoof = conferirProcesso([lin("9752753")], resp([pedido(["9752753"])], { abertoEm: ["SMGP"] }));
  checar("gerar com o processo fora da GOOF: a ação avisa", /não está aberto na GOOF/.test(foraGoof.acao), foraGoof.acao);
  const acrescentar = conferirProcesso(
    [lin("9752753"), lin("9752800", "4940", "2026-10-07")],
    resp([aviso(["9752753"], { assinado: false }), pedido(["9752753", "9752800"])]),
  );
  checar(
    "aviso ainda sem assinatura e ato novo: retificar o aviso (em vez de gerar outro)",
    acrescentar.estado === "corrigir" && acrescentar.correcao?.modo === "retificar",
    acrescentar,
  );

  secao("aviso errado: retificar sem assinatura, cancelar assinado");
  const errado = (assinado: boolean) =>
    conferirProcesso([lin("9752753")], resp([aviso(["9752753"], { edicoes: ["4935"], assinado }), pedido(["9752753"])]));
  const r = errado(false);
  checar(
    "edição errada, sem assinatura: retificar o próprio aviso",
    r.estado === "corrigir" && r.correcao?.modo === "retificar" && r.correcao.aviso.numero === "9760000" && /Retificar/.test(r.acao),
    r,
  );
  const c = errado(true);
  checar(
    "edição errada, assinado: cancelar e gerar novo",
    c.correcao?.modo === "cancelar" && /Cancelar o Despacho 30 \(9760000\)/.test(c.acao),
    c.acao,
  );
  checar(
    "a correção traz o texto correto do aviso",
    !!c.despacho && /edição n.º 4936 de 01 de outubro de 2026/.test(textoDoDespacho(partesDoPlano(c.despacho))),
  );

  secao("situação 3: pedido citou documento ausente da planilha");
  const falta = conferirProcesso([lin("9752753")], resp([pedido(["9752753", "9752900"])]));
  checar(
    "falta documento, com a ação de verificar",
    falta.estado === "falta" && /Verificar Portaria 230 \(9752900\)/.test(falta.acao),
    falta.acao,
  );
  checar(
    "o despacho parcial (se não saiu) já vem montado",
    falta.despacho?.modo === "parcial" &&
      /será\(ão\) publicado\(s\) oportunamente:\n- Portaria 230 \(9752900\)/.test(textoDoDespacho(partesDoPlano(falta.despacho))),
    falta.despacho,
  );
  const citaDespacho = conferirProcesso([lin("9752753")], resp([pedido(["9752753", "9747000"], { numero: "9747999", posicao: 7 })]));
  checar(
    "citar outro despacho (o pedido anterior) não é pedir a publicação dele",
    citaDespacho.estado === "gerar" && citaDespacho.naoPublicados.length === 0,
    citaDespacho,
  );
  const marcado = conferirProcesso(
    [lin("9752753")],
    resp([aviso(["9752753"]), pedido(["9752753", "9752900"])], { marcadores: ["Inserido no DOM"] }),
    { marcador: "inserido" },
  );
  checar(
    "com o marcador de inserção: aguardando a edição, não falta",
    marcado.estado === "aguardando" && marcado.naoPublicados[0]?.motivo === "marcador",
    marcado,
  );
  const semMarcador = conferirProcesso(
    [lin("9752753")],
    resp([aviso(["9752753"]), pedido(["9752753", "9752900"])], { marcadores: ["Inserido no DOM"] }),
  );
  checar("sem o marcador configurado, é falta", semMarcador.estado === "falta");

  secao("aviso parcial: o que já saiu e o que ainda vai sair");
  const parcialTexto = textoDoDespacho({
    pedidos: [{ titulo: "Despacho 12", numero: "9747000" }],
    edicoes: [{ edicao: "4936", data: "2026-10-01", atos: [{ titulo: "Decreto 1816", numero: "9752753" }] }],
    pendentes: [{ titulo: "Portaria 230", numero: "9752900" }],
  });
  checar("o aviso parcial ainda é aviso", classificar(parcialTexto, true) === "aviso", parcialTexto);
  const partes = partesDoAviso(parcialTexto);
  checar(
    "publicado: só o Decreto; a publicar: a Portaria",
    citacoes(partes.publicado).documentos.includes("9752753") &&
      !citacoes(partes.publicado).documentos.includes("9752900") &&
      citacoes(partes.pendente).documentos.join() === "9752900",
    partes,
  );
  checar(
    "num parágrafo só, corta na frase",
    citacoes(
      partesDoAviso(
        "Informamos que o Decreto 1816 (9752753) está publicado no Diário Oficial edição 4936. A Portaria 230 (9752900) será publicada oportunamente.",
      ).pendente,
    ).documentos.join() === "9752900",
  );
  checar(
    "aviso que diz só 'será publicado' não é aviso",
    classificar("A Portaria 230 (9752900) será publicada no Diário Oficial oportunamente.", true) === "outro",
  );
  const avParcial = aviso(["9752753", "9747000"], { pendentes: ["9752900"] });
  const esperando = conferirProcesso([lin("9752753")], resp([avParcial, pedido(["9752753", "9752900"])]));
  checar(
    "aviso parcial assinado, a Portaria ainda não saiu: Concluir (não falta), e a ação diz o que falta sair",
    esperando.estado === "concluir" &&
      esperando.naoPublicados[0]?.motivo === "parcial" &&
      /Ainda por sair: Portaria 230 \(9752900\)/.test(esperando.acao),
    esperando,
  );
  const parcialSemAss = conferirProcesso([lin("9752753")], resp([{ ...avParcial, assinado: false }, pedido(["9752753", "9752900"])]));
  checar(
    "aviso parcial sem assinatura: Aguardando (assinatura)",
    parcialSemAss.estado === "assinatura" && parcialSemAss.aba === "aguardando",
  );
  checar(
    "os avisos em uso vêm no processo (para o bloco)",
    parcialSemAss.avisosEmUso?.map((a) => a.numero).join() === "9760000",
    parcialSemAss.avisosEmUso,
  );
  const saiu = conferirProcesso([lin("9752753"), lin("9752900", "4940", "2026-10-07")], resp([avParcial, pedido(["9752753", "9752900"])]));
  checar(
    "a Portaria saiu numa edição seguinte: despacho complementar só com ela",
    saiu.estado === "gerar" &&
      saiu.despacho?.modo === "complementar" &&
      saiu.despacho.atos.map((d) => d.linha.documento).join() === "9752900",
    saiu,
  );

  secao("o modelo do despacho");
  checar(
    "data por extenso",
    dataPorExtenso("2026-10-01") === "01 de outubro de 2026" && dataPorExtenso("2026-03-05") === "05 de março de 2026",
  );
  checar(
    "link da edição: domm XXXX.pdf",
    linkDaEdicao("4.971") === "https://venus.maringa.pr.gov.br/arquivos/orgao_oficial/arquivos/domm%204971.pdf",
  );
  const um = textoDoDespacho(partesDoPlano(gerar.despacho!));
  checar(
    "uma edição: o modelo da casa, com a referência ao pedido",
    um ===
      [
        "Prezados(as) Senhores(as):",
        "Em atenção ao Despacho 12 (9747000), informamos que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão) publicado(s) no Diário Oficial do Município de Maringá edição n.º 4936 de 01 de outubro de 2026:",
        "- Decreto 1816 (9752753)",
        "- Decreto 1817 (9752800)",
        "Atenciosamente.",
      ].join("\n"),
    um,
  );
  const duas = conferirProcesso(
    [lin("9752753"), lin("9752800", "4940", "2026-10-07")],
    resp([pedido(["9752753"]), pedido(["9752800"], { numero: "9748000", titulo: "Despacho 14", posicao: 7 })]),
  );
  const t2 = textoDoDespacho(partesDoPlano(duas.despacho!));
  checar(
    "duas edições: uma lista por edição e os dois pedidos",
    /Em atenção ao Despacho 12 \(9747000\) e Despacho 14 \(9748000\)/.test(t2) &&
      /Maringá: Edição n.º 4936 de 01 de outubro de 2026:\n- Decreto 1816 \(9752753\)\nEdição n.º 4940 de 07 de outubro de 2026:\n- Decreto 1817/.test(
        t2,
      ),
    t2,
  );
  checar(
    "o texto gerado é lido como aviso, com a edição e a data",
    (() => {
      const ci = citacoes(partesDoAviso(um).publicado);
      return classificar(um, true) === "aviso" && ci.edicoes.includes("4936") && ci.datas.includes("2026-10-01");
    })(),
  );
}
