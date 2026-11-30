import { areaMemoria } from "@comum/armazenamento/area";
import { ErroRpc } from "@comum/ponte/rpc";
import { textoDoHtml } from "@nucleo/dominio/editor";
import { AppDoe, type DepsApp } from "../src/app/app";
import { guardaMemoria } from "../src/app/guarda";
import { citacoes, classificar, limparHtml, partesDoAviso } from "../src/modelo/despacho";
import { classesDoEditor, htmlDoDespacho, type PartesDespacho, referenciaSei } from "../src/modelo/modeloDespacho";
import type { ContextoDoe, DespachoLido, RespostaProcesso } from "../src/modelo/tipos";
import type { AcoesSei, PedidoGeracao, ResultadoGeracao } from "../src/pagina/acoes";
import { tratadoresDoe } from "../src/pagina/executor";
import { botao, checar, instalarDom, lanca, secao, tique } from "./util";

const PARTES: PartesDespacho = {
  pedidos: [{ titulo: "Despacho 12", numero: "9747000", id: "500" }],
  edicoes: [{ edicao: "4936", data: "2026-10-01", atos: [{ titulo: "Decreto <1816> & cia", numero: "9752753", id: "111" }] }],
  pendentes: [{ titulo: "Portaria 230", numero: "9752900" }],
};

const CTX = (sigla: string): ContextoDoe => ({
  host: "sei.maringa.pr.gov.br",
  login: "ana",
  nome: "Ana",
  unidade: { id: "1", sigla, nome: sigla },
  temaEscuro: false,
});

const PROC = "01.06.00172277/2026.04";
const pedido: DespachoLido = {
  id: "500",
  numero: "9747000",
  titulo: "Despacho 12",
  unidade: "SMGP",
  daPublicadora: false,
  classe: "solicitacao",
  trecho: "",
  edicoes: [],
  datas: [],
  documentos: ["9752753"],
  posicao: 5,
};
const avisoNovo = (numero: string): DespachoLido => ({
  ...pedido,
  id: "999",
  numero,
  titulo: "Despacho 31",
  unidade: "GOOF",
  daPublicadora: true,
  classe: "aviso",
  assinado: false,
  edicoes: ["4936"],
  datas: ["2026-10-01"],
  posicao: 9,
});
const resp = (despachos: DespachoLido[], abertoEm = ["GOOF"]): RespostaProcesso => ({
  status: "ok",
  protocolo: PROC,
  idProcedimento: "80799",
  abertoEm,
  despachos,
  totalDespachos: despachos.length,
  titulos: { "9752753": "Decreto 1816", "9747000": "Despacho 12" },
  ids: { "9752753": "111", "9747000": "500" },
  truncado: false,
});

/** A aba do SEI de mentira: o que responde a cada pedido, e o que foi pedido. */
function seiFalso(o: {
  consultas: RespostaProcesso[];
  gerar?: (a: unknown) => ResultadoGeracao | Error;
  bloco?: Error;
  /** Respostas por processo (na ordem das chamadas), em vez de \`consultas\`. */
  porProcesso?: Record<string, RespostaProcesso[]>;
  /** Outras operações (concluir, retificar, cancelar): o que respondem; um Error é lançado. */
  outros?: Record<string, (a: unknown) => unknown>;
}) {
  const chamadas: Array<{ op: string; args: unknown }> = [];
  let n = 0;
  const vezes = new Map<string, number>();
  return {
    chamadas,
    rpc: {
      chamar: async <T>(op: string, args?: unknown): Promise<T> => {
        chamadas.push({ op, args });
        if (op === "consultar") {
          const proc = (args as { processo: string }).processo;
          const lista = o.porProcesso?.[proc];
          if (lista) {
            const k = vezes.get(proc) ?? 0;
            vezes.set(proc, k + 1);
            return lista[Math.min(k, lista.length - 1)] as T;
          }
          return o.consultas[Math.min(n++, o.consultas.length - 1)] as T;
        }
        if (op === "bloco") {
          if (o.bloco) throw o.bloco;
          return { numero: "321", estado: "Gerado", descricao: "Avisos de publicação", geradora: "GOOF" } as T;
        }
        if (op === "gerarDespacho") {
          const r = o.gerar?.(args) ?? { etapa: "no-bloco", numero: "9760100", idDocumento: "999" };
          if (r instanceof Error) throw r;
          return r as T;
        }
        const outro = o.outros?.[op];
        if (outro) {
          const r = outro(args);
          if (r instanceof Error) throw r;
          return r as T;
        }
        if (op === "unidade") return { sigla: "GOOF" } as T;
        return undefined as T;
      },
    },
  };
}

async function montar(o: Parameters<typeof seiFalso>[0], area = areaMemoria(), csv = `${PROC};9752753;4936;01/10/2026`) {
  const doc = instalarDom('<html><body><div id="app"></div></body></html>');
  const raiz = doc.getElementById("app") as HTMLElement;
  const f = seiFalso(o);
  const deps: DepsApp = {
    ctx: CTX("GOOF"),
    area,
    guarda: guardaMemoria(),
    rpc: f.rpc,
    baixarBytes: () => undefined,
    copiar: async () => true,
    pausa: async () => undefined,
    agora: () => new Date(2026, 10, 25, 9, 0).getTime(),
  };
  const app = new AppDoe(raiz, deps);
  await app.iniciar();
  await app.carregarTexto(csv);
  await app.conferir();
  return { app, raiz, area, chamadas: f.chamadas };
}

const aba = (raiz: HTMLElement, a: string) => raiz.querySelector(`.doe-aba[data-aba="${a}"] strong`)?.textContent;
const ops = (t: { chamadas: Array<{ op: string; args: unknown }> }) => t.chamadas.map((c) => c.op);
const blocoNo = (raiz: HTMLElement, v: string) => {
  const campo = raiz.querySelector(".doe-bloco") as HTMLInputElement;
  campo.value = v;
  campo.dispatchEvent(new (campo.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("change"));
};

async function recusa(nome: string, fn: () => unknown, re: RegExp): Promise<void> {
  const e = await lanca(fn);
  checar(nome, !!e && re.test(e.message ?? ""), e);
}

export async function verificarGeracao(): Promise<void> {
  secao("despacho em HTML: links e referências do SEI");
  const classes = { corpo: "Texto_Justificado_Recuo_Primeira_Linha", item: "Texto_Justificado" };
  const html = htmlDoDespacho(PARTES, classes);
  checar(
    "o número da edição leva ao PDF do Diário",
    html.includes(
      'n.º <a href="https://venus.maringa.pr.gov.br/arquivos/orgao_oficial/arquivos/domm%204936.pdf" target="_blank">4936</a> de 01 de outubro de 2026:',
    ),
    html,
  );
  checar(
    "o ato e o pedido viram referência interna do SEI (id do documento)",
    html.includes('Decreto &lt;1816&gt; &amp; cia (<a class="ancoraSei" id="lnkSei111" style="text-indent:0px;">9752753</a>)') &&
      html.includes('Despacho 12 (<a class="ancoraSei" id="lnkSei500" style="text-indent:0px;">9747000</a>)') &&
      !html.includes("<span"),
    html,
  );
  checar("sem id interno, fica só o número", referenciaSei({ titulo: "x", numero: "9752900" }) === "9752900");
  checar("o texto do ato é escapado", html.includes("Decreto &lt;1816&gt; &amp; cia (") && !html.includes("<1816>"));
  checar(
    "leiaute do modelo: recuo na primeira linha, linhas em branco e a lista com recuo",
    html.startsWith(
      '<p class="Texto_Justificado_Recuo_Primeira_Linha">Prezados(as) Senhores(as):</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">Em atenção ao',
    ) &&
      html.includes(
        ':</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<ul style="margin-left:80px;"><li><p class="Texto_Justificado">Decreto',
      ) &&
      html.endsWith(
        '<p class="Texto_Justificado">&nbsp;</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">Atenciosamente.</p>',
      ),
    html,
  );
  checar(
    "o que ainda vai sair: frase própria e lista própria",
    html.includes(
      'oportunamente:</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<ul style="margin-left:80px;"><li><p class="Texto_Justificado">Portaria 230 (9752900)</p></li></ul>',
    ),
    html,
  );
  const duasEdicoes = htmlDoDespacho(
    {
      ...PARTES,
      pendentes: [],
      edicoes: [
        PARTES.edicoes[0],
        {
          edicao: "4942",
          data: "2026-10-09",
          atos: [
            { titulo: "Extrato 906", numero: "9813076", id: "222" },
            { titulo: "Extrato 907", numero: "9813077" },
          ],
        },
      ],
    },
    classes,
  );
  checar(
    "duas edições: a primeira na frase, a segunda em parágrafo próprio, e uma lista por edição",
    /Maringá: Edição n.º <a [^>]+>4936<\/a> de 01 de outubro de 2026:<\/p>/.test(duasEdicoes) &&
      duasEdicoes.includes(
        '<p class="Texto_Justificado_Recuo_Primeira_Linha">&nbsp;</p>\n<p class="Texto_Justificado_Recuo_Primeira_Linha">Edição n.º <a href="https://venus.maringa.pr.gov.br/arquivos/orgao_oficial/arquivos/domm%204942.pdf" target="_blank">4942</a> de 09 de outubro de 2026:</p>',
      ) &&
      duasEdicoes.includes('<li><p class="Texto_Justificado">Extrato 906 (<a class="ancoraSei" id="lnkSei222"') &&
      duasEdicoes.includes('</li><li><p class="Texto_Justificado">Extrato 907 (9813077)</p></li></ul>'),
    duasEdicoes,
  );
  const lido = textoDoHtml(limparHtml(html));
  const partesLidas = partesDoAviso(lido);
  checar(
    "o HTML gerado, lido de volta como o painel lê do SEI: aviso, com edição, data, atos e o que falta",
    classificar(lido, true) === "aviso" &&
      citacoes(partesLidas.publicado).edicoes.includes("4936") &&
      citacoes(partesLidas.publicado).datas.includes("2026-10-01") &&
      citacoes(partesLidas.publicado).documentos.includes("9752753") &&
      !citacoes(partesLidas.publicado).documentos.includes("9752900") &&
      citacoes(partesLidas.pendente).documentos.join() === "9752900",
    lido,
  );
  checar(
    "classes: as preferidas entre as que o editor permite",
    JSON.stringify(classesDoEditor(["Texto_Alinhado_Esquerda", "Texto_Justificado"])) ===
      JSON.stringify({ corpo: "Texto_Justificado", item: "Texto_Justificado" }),
  );
  checar(
    "classes: sem lista do editor, as do SEI",
    classesDoEditor([]).corpo === "Texto_Justificado_Recuo_Primeira_Linha" && classesDoEditor([], "Padrao").item === "Padrao",
  );

  secao("executor: só na unidade publicadora, com bloco e com atos");
  const gerados: PedidoGeracao[] = [];
  const acoes: AcoesSei = {
    bloco: async (numero) => ({ numero, estado: "Gerado", descricao: "", geradora: "GOOF" }),
    gerar: async (p) => {
      gerados.push(p);
      return { etapa: "no-bloco", numero: "1", idDocumento: "2" };
    },
    retificar: async (p) => ({ numero: p.numero }),
    cancelar: async (p) => ({ numero: p.numero }),
    concluir: async () => ({ resumo: "ok" }),
    itensDoBloco: async (numero) => ({ bloco: { numero, estado: "Gerado", descricao: "", geradora: "GOOF" }, documentos: [] }),
    incluirNoBloco: async () => ({ resumo: "ok" }),
    retirarDoBloco: async () => ({ resumo: "ok" }),
  };
  const doc = instalarDom("<html><body></body></html>");
  const leitor = { arvore: async () => ({}) as never, texto: async () => "", abertoEm: () => null };
  const naSmgp = tratadoresDoe({ doc, ctx: CTX("SMGP"), leitor, acoes });
  const naGoof = tratadoresDoe({ doc, ctx: CTX("GOOF"), leitor, acoes });
  await recusa(
    "logado em outra unidade: recusa, dizendo qual trocar",
    async () => naSmgp.gerarDespacho({ processo: PROC, publicadora: "GOOF", partes: PARTES, bloco: "321" }),
    /troque para a GOOF/,
  );
  await recusa("conferir o bloco também exige a GOOF", async () => naSmgp.bloco({ numero: "321", publicadora: "GOOF" }), /SMGP/);
  await recusa(
    "sem bloco: recusa",
    async () => naGoof.gerarDespacho({ processo: PROC, publicadora: "GOOF", partes: PARTES, bloco: "" }),
    /bloco/,
  );
  await recusa(
    "sem atos publicados: recusa",
    async () => naGoof.gerarDespacho({ processo: PROC, publicadora: "GOOF", partes: { ...PARTES, edicoes: [] }, bloco: "321" }),
    /não tem atos/,
  );
  await naGoof.gerarDespacho({ processo: PROC, publicadora: "GOOF", partes: PARTES, bloco: "nº 321" });
  checar("na GOOF: gera, com o bloco só em dígitos", gerados.length === 1 && gerados[0].bloco === "321" && gerados[0].processo === PROC);

  secao("painel: prévia antes de gravar");
  const g = await montar({ consultas: [resp([pedido]), resp([pedido]), resp([avisoNovo("9760100"), pedido])] });
  checar("o processo está em Gerar despacho, com o botão do cartão", !!botao(g.raiz, "Gerar este despacho"));
  botao(g.raiz, "Gerar despachos (1)")?.click();
  await tique(5);
  checar("sem o número do bloco, não pede nada ao SEI", !ops(g).includes("bloco"));
  blocoNo(g.raiz, "321");
  await tique(5);
  botao(g.raiz, "Gerar despachos (1)")?.click();
  await tique(10);
  const previa = g.raiz.querySelector(".doe-previa")?.textContent ?? "";
  checar(
    "a prévia diz o bloco (conferido no SEI) e mostra o texto; nada foi gerado",
    /Vai criar 1 despacho\(s\)\. Bloco 321 \(Avisos de publicação\), gerado/.test(previa) &&
      /Em atenção ao Despacho 12 \(9747000\)/.test(previa) &&
      !ops(g).includes("gerarDespacho"),
    previa,
  );
  botao(g.raiz, "Cancelar")?.click();
  checar("Cancelar fecha a prévia sem gravar", !g.raiz.querySelector(".doe-previa") && !ops(g).includes("gerarDespacho"));

  secao("painel: gerar e incluir no bloco");
  botao(g.raiz, "Gerar este despacho")?.click();
  await tique(10);
  botao(g.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "relê o processo (sem cache), gera e relê de novo",
    ops(g).slice(-3).join() === "consultar,gerarDespacho,consultar" &&
      (g.chamadas.at(-3)?.args as { forcar?: boolean } | undefined)?.forcar === true,
    ops(g),
  );
  const args = g.chamadas.find((c) => c.op === "gerarDespacho")?.args as { partes: PartesDespacho; bloco: string; publicadora: string };
  checar(
    "o pedido leva as partes do despacho (com os ids internos), o bloco e a sigla",
    args.bloco === "321" &&
      args.publicadora === "GOOF" &&
      args.partes.edicoes[0].atos[0].id === "111" &&
      args.partes.pedidos[0].id === "500",
    args,
  );
  checar(
    "o resultado diz o número do despacho criado",
    /Despacho 9760100 criado e incluído no bloco 321/.test(g.raiz.querySelector(".doe-resultados")?.textContent ?? ""),
  );
  checar(
    "o processo sai de Gerar e vai para Aguardando (o aviso está sem assinatura)",
    g.raiz.querySelector('.doe-aba[data-aba="aguardando"] strong')?.textContent === "1" &&
      g.raiz.querySelector('.doe-aba[data-aba="gerar"] strong')?.textContent === "0",
  );
  checar(
    "o despacho gerado fica registrado (e o bloco nas preferências)",
    JSON.stringify(await g.area.obter(null)).includes('"numero":"9760100"') &&
      JSON.stringify(await g.area.obter(null)).includes('"bloco":"321"'),
  );

  secao("painel: nunca dois despachos no mesmo processo");
  // A geração parou no meio: o documento existe vazio, o processo continua em Gerar.
  const meio = await montar({
    consultas: [resp([pedido]), resp([pedido]), resp([{ ...avisoNovo("9760200"), classe: "outro", documentos: [] }, pedido])],
    gerar: () => ({ etapa: "criado", numero: "9760200", idDocumento: "999", erro: "o texto não foi gravado: caiu." }),
  });
  blocoNo(meio.raiz, "321");
  botao(meio.raiz, "Gerar este despacho")?.click();
  await tique(10);
  botao(meio.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "falha depois de criar: o resultado diz o número e manda conferir",
    /Despacho 9760200 criado, mas o texto não foi gravado: caiu\. Confira no SEI/.test(meio.raiz.textContent ?? ""),
    meio.raiz.querySelector(".doe-resultados")?.textContent,
  );
  checar(
    "o processo continua em Gerar, com o aviso do que foi criado",
    /Gerado pelo painel em .*: 9760200, bloco 321 \(incompleto/.test(meio.raiz.textContent ?? ""),
  );
  botao(meio.raiz, "Gerar este despacho")?.click();
  await tique(10);
  checar(
    "a prévia seguinte deixa o processo de fora",
    /Ficam de fora: .*o painel já gerou o 9760200 neste processo e ele não foi lido como aviso/.test(
      meio.raiz.querySelector(".doe-previa")?.textContent ?? "",
    ) && !botao(meio.raiz, "Confirmar (1)"),
    meio.raiz.querySelector(".doe-previa")?.textContent,
  );

  // Outra pessoa despachou entre a conferência e a geração.
  const mudou = await montar({ consultas: [resp([pedido]), resp([{ ...avisoNovo("9760300"), assinado: true }, pedido])] });
  blocoNo(mudou.raiz, "321");
  botao(mudou.raiz, "Gerar este despacho")?.click();
  await tique(10);
  botao(mudou.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "a situação mudou desde a conferência: não gera",
    !ops(mudou).includes("gerarDespacho") && /a situação mudou para "Pronto para concluir/.test(mudou.raiz.textContent ?? ""),
    mudou.raiz.querySelector(".doe-resultados")?.textContent,
  );

  secao("painel: fora da GOOF, e na unidade errada");
  const fora = await montar({ consultas: [resp([pedido], ["SMGP"])] });
  blocoNo(fora.raiz, "321");
  botao(fora.raiz, "Gerar este despacho")?.click();
  await tique(10);
  checar(
    "processo fechado na GOOF fica de fora da prévia",
    /Ficam de fora: .*não está aberto na GOOF/.test(fora.raiz.querySelector(".doe-previa")?.textContent ?? ""),
  );
  const unidade = await montar({
    consultas: [resp([pedido])],
    bloco: new ErroRpc("UNIDADE_ERRADA", "O SEI está na unidade SMGP. Para esta ação, troque para a GOOF na aba do SEI."),
  });
  blocoNo(unidade.raiz, "321");
  botao(unidade.raiz, "Gerar este despacho")?.click();
  await tique(10);
  checar("na unidade errada, nem abre a prévia", !unidade.raiz.querySelector(".doe-previa") && !ops(unidade).includes("gerarDespacho"));

  secao("executor: conferir a unidade (ações sem bloco)");
  await recusa("unidade errada", async () => naSmgp.unidade({ publicadora: "GOOF" }), /troque para a GOOF/);
  checar("na GOOF, confirma", (await naGoof.unidade({ publicadora: "GOOF" })) !== undefined);

  secao("painel: concluir em lote, uma confirmação só");
  const P2 = "02.00.00000001/2026.01";
  const avisoOk: DespachoLido = { ...avisoNovo("9760500"), assinado: true };
  const de = (proc: string, abertoEm: string[]): RespostaProcesso => ({ ...resp([avisoOk, pedido], abertoEm), protocolo: proc });
  const cl = await montar(
    {
      consultas: [],
      porProcesso: {
        [PROC]: [de(PROC, ["GOOF"]), de(PROC, ["GOOF"]), de(PROC, [])],
        [P2]: [de(P2, ["GOOF", "SMGP"]), de(P2, ["GOOF", "SMGP"]), de(P2, ["SMGP"])],
      },
      outros: { concluirProcesso: () => ({ resumo: "ok" }) },
    },
    areaMemoria(),
    `${PROC};9752753;4936;01/10/2026\n${P2};9752753;4936;01/10/2026`,
  );
  checar("dois em Concluir", aba(cl.raiz, "concluir") === "2");
  botao(cl.raiz, "Concluir os processos desta aba (2)")?.click();
  await tique(10);
  checar(
    "a prévia lista os dois, sem pedir bloco (só confere a unidade)",
    /Vai concluir 2 processo\(s\) na GOOF/.test(cl.raiz.querySelector(".doe-previa")?.textContent ?? "") &&
      ops(cl).includes("unidade") &&
      !ops(cl).includes("bloco") &&
      !ops(cl).includes("concluirProcesso"),
    cl.raiz.querySelector(".doe-previa")?.textContent,
  );
  botao(cl.raiz, "Confirmar (2)")?.click();
  await tique(30);
  checar(
    "uma confirmação conclui os dois",
    ops(cl).filter((o) => o === "concluirProcesso").length === 2 && aba(cl.raiz, "resolvidos") === "2" && aba(cl.raiz, "concluir") === "0",
    ops(cl),
  );

  secao("painel: retificar o aviso sem assinatura");
  const errado = (assinado: boolean, numero = "9760600"): DespachoLido => ({ ...avisoNovo(numero), edicoes: ["4935"], assinado });
  const rt = await montar({
    consultas: [resp([errado(false), pedido]), resp([errado(false), pedido]), resp([avisoNovo("9760600"), pedido])],
    outros: { retificarAviso: (a) => ({ numero: (a as { numero: string }).numero }) },
  });
  botao(rt.raiz, "Retificar este aviso")?.click();
  await tique(10);
  checar(
    "a prévia diz qual aviso retificar",
    /retificar o Despacho 31 \(9760600\)/.test(rt.raiz.querySelector(".doe-previa")?.textContent ?? ""),
  );
  botao(rt.raiz, "Confirmar (1)")?.click();
  await tique(20);
  const ret = rt.chamadas.find((c) => c.op === "retificarAviso")?.args as { numero: string; partes: PartesDespacho };
  checar(
    "retifica o mesmo aviso com o texto correto (edição da planilha)",
    ret?.numero === "9760600" && ret.partes.edicoes[0].edicao === "4936" && !ops(rt).includes("gerarDespacho"),
    ret,
  );
  checar("o processo vai para Aguardando (assinatura)", aba(rt.raiz, "aguardando") === "1");

  secao("painel: substituir o aviso assinado (novo despacho e cancelar o antigo)");
  const sb = await montar({
    consultas: [resp([errado(true), pedido]), resp([errado(true), pedido]), resp([avisoNovo("9760700"), pedido])],
    gerar: () => ({ etapa: "no-bloco", numero: "9760700", idDocumento: "998" }),
    outros: { cancelarAviso: (a) => ({ numero: (a as { numero: string }).numero }) },
  });
  blocoNo(sb.raiz, "321");
  botao(sb.raiz, "Substituir este aviso")?.click();
  await tique(10);
  checar(
    "a prévia diz o que vai acontecer e o motivo do cancelamento",
    /gerar 1 despacho\(s\) novo\(s\) e cancelar/.test(sb.raiz.textContent ?? "") &&
      /substituído pelo documento nº/.test(sb.raiz.textContent ?? ""),
  );
  botao(sb.raiz, "Confirmar (1)")?.click();
  await tique(20);
  const canc = sb.chamadas.find((c) => c.op === "cancelarAviso")?.args as { numero: string; motivo: string };
  checar(
    "gera primeiro, cancela depois, com o número do novo no motivo",
    ops(sb).slice(-4).join() === "consultar,gerarDespacho,cancelarAviso,consultar" &&
      canc.numero === "9760600" &&
      canc.motivo === "Despacho com informação incorreta de publicação; substituído pelo documento nº 9760700.",
    [ops(sb), canc],
  );
  checar(
    "o resultado diz os dois",
    /Despacho 9760700 criado e incluído no bloco 321\. Aviso 9760600 cancelado\./.test(
      sb.raiz.querySelector(".doe-resultados")?.textContent ?? "",
    ),
  );
  const sf = await montar({
    consultas: [resp([errado(true), pedido]), resp([errado(true), pedido]), resp([avisoNovo("9760800"), errado(true), pedido])],
    gerar: () => ({ etapa: "no-bloco", numero: "9760800", idDocumento: "997" }),
    outros: { cancelarAviso: () => new Error("O SEI não oferece cancelar o documento 9760600.") },
  });
  blocoNo(sf.raiz, "321");
  botao(sf.raiz, "Substituir este aviso")?.click();
  await tique(10);
  botao(sf.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "o cancelamento falhou: o resultado manda cancelar no SEI",
    /aviso 9760600 NÃO foi cancelado \(O SEI não oferece/.test(sf.raiz.querySelector(".doe-resultados")?.textContent ?? ""),
  );
  const gerou = sf.chamadas.filter((c) => c.op === "gerarDespacho").length;
  checar("e não tenta cancelar sem o novo: gerou um só", gerou === 1);
  const semNovo = await montar({
    consultas: [resp([errado(true), pedido]), resp([errado(true), pedido])],
    gerar: () => ({ etapa: "criado", numero: "9760900", idDocumento: "996", erro: "o texto não foi gravado." }),
  });
  blocoNo(semNovo.raiz, "321");
  botao(semNovo.raiz, "Substituir este aviso")?.click();
  await tique(10);
  botao(semNovo.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "o novo ficou sem texto: o antigo NÃO é cancelado",
    !ops(semNovo).includes("cancelarAviso") && /O aviso 9760600 não foi cancelado/.test(semNovo.raiz.textContent ?? ""),
  );

  secao("painel: falta documento, as duas saídas");
  const pedidoFalta: DespachoLido = { ...pedido, documentos: ["9752753", "9752900"] };
  const ft = await montar({
    consultas: [resp([pedidoFalta]), resp([pedidoFalta])],
  });
  checar("em Falta documento", aba(ft.raiz, "falta") === "1");
  const linha = ft.raiz.querySelector('[data-documento="9752900"]') as HTMLElement;
  (linha.querySelector(".doe-edicao") as HTMLInputElement).value = "4940";
  (linha.querySelector(".doe-data") as HTMLInputElement).value = "07/10/2026";
  botao(linha, "Foi publicado")?.click();
  await tique(20);
  const releu = ft.chamadas.at(-1)?.args as { documentos: string[]; forcar?: boolean };
  checar(
    "foi publicado: entra na planilha e o processo é relido com ele",
    releu.documentos.join() === "9752753,9752900" && releu.forcar === true && aba(ft.raiz, "gerar") === "1",
    releu,
  );
  checar("a linha fica marcada como informada no painel", /informado no painel/.test(ft.raiz.textContent ?? ""));
  checar("e fica guardada com a planilha", JSON.stringify(await ft.area.obter(null)).includes('"manual":true'));
  const np = await montar({
    consultas: [resp([pedidoFalta]), resp([pedidoFalta]), resp([{ ...avisoNovo("9761000"), pendentes: ["9752900"] }, pedidoFalta])],
  });
  blocoNo(np.raiz, "321");
  botao(np.raiz, "Não foi publicado: gerar despacho parcial")?.click();
  await tique(10);
  checar("a prévia mostra o despacho parcial", /oportunamente/.test(np.raiz.querySelector(".doe-previa")?.textContent ?? ""));
  botao(np.raiz, "Confirmar (1)")?.click();
  await tique(20);
  const parc = np.chamadas.find((c) => c.op === "gerarDespacho")?.args as { partes: PartesDespacho };
  checar(
    "não foi publicado: gera o parcial, com o que falta como 'a publicar'",
    parc?.partes.pendentes.map((x) => x.numero).join() === "9752900" && parc.partes.edicoes[0].atos[0].numero === "9752753",
    parc,
  );
  checar("o processo vai para Aguardando", aba(np.raiz, "aguardando") === "1");

  secao("painel: caixas de seleção para escolher os processos");
  const P3 = "03.00.00000001/2026.01";
  const deP = (proc: string): RespostaProcesso => ({ ...resp([pedido]), protocolo: proc });
  const sel = await montar(
    {
      consultas: [],
      porProcesso: {
        [PROC]: [deP(PROC), deP(PROC), resp([avisoNovo("9761100"), pedido])],
        [P3]: [deP(P3)],
      },
    },
    areaMemoria(),
    `${PROC};9752753;4936;01/10/2026
${P3};9752753;4936;01/10/2026`,
  );
  checar("dois em Gerar, cada cartão com a caixa", aba(sel.raiz, "gerar") === "2" && sel.raiz.querySelectorAll(".doe-marcar").length === 2);
  const caixa = sel.raiz.querySelector(`.doe-marcar[aria-label="Selecionar ${PROC}"]`) as HTMLInputElement;
  caixa.checked = true;
  caixa.dispatchEvent(new (caixa.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("change"));
  checar("o botão passa a valer para os selecionados", !!botao(sel.raiz, "Gerar despachos selecionados (1)"));
  blocoNo(sel.raiz, "321");
  botao(sel.raiz, "Gerar despachos selecionados (1)")?.click();
  await tique(10);
  const pv = sel.raiz.querySelector(".doe-previa")?.textContent ?? "";
  checar("a prévia só tem o marcado", pv.includes(PROC) && !pv.includes(P3) && /criar 1 despacho/.test(pv), pv);
  botao(sel.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "gera só o marcado; o outro fica em Gerar, e a seleção é limpa",
    sel.chamadas.filter((c) => c.op === "gerarDespacho").length === 1 &&
      aba(sel.raiz, "gerar") === "1" &&
      !!botao(sel.raiz, "Gerar despachos (1)"),
  );
  botao(sel.raiz, "Marcar todos")?.click();
  checar(
    "Marcar todos marca os da aba",
    !!botao(sel.raiz, "Gerar despachos selecionados (1)") && !!sel.raiz.querySelector(".doe-marcar")?.hasAttribute("checked"),
  );
  botao(sel.raiz, "Desmarcar")?.click();
  checar("Desmarcar volta para a aba inteira", !!botao(sel.raiz, "Gerar despachos (1)"));

  secao("painel: o despacho comum e o parcial/complementar têm botões próprios");
  const P4 = "04.00.00000001/2026.01";
  // Pedido de dois atos: um saiu (planilha), o outro foi pedido para outro dia (fora da base): despacho parcial.
  const pedidoParcial: DespachoLido = { ...pedido, documentos: ["9752753", "9752900"], datas: ["2026-10-20"] };
  const dois = await montar(
    {
      consultas: [],
      porProcesso: {
        [PROC]: [deP(PROC), deP(PROC), resp([avisoNovo("9761200"), pedido])],
        [P4]: [{ ...resp([pedidoParcial]), protocolo: P4 }],
      },
    },
    areaMemoria(),
    `${PROC};9752753;4936;01/10/2026
${P4};9752753;4936;01/10/2026`,
  );
  checar(
    "dois em Gerar: um botão para o despacho, outro para o parcial",
    aba(dois.raiz, "gerar") === "2" && !!botao(dois.raiz, "Gerar despachos (1)") && !!botao(dois.raiz, "Gerar parciais/complementares (1)"),
    [...dois.raiz.querySelectorAll(".doe-lote")].map((b) => b.textContent),
  );
  checar(
    "o cartão diz o tipo do despacho",
    [...dois.raiz.querySelectorAll(".doe-selo-modo")].map((s) => s.textContent).join() === "Despacho,Parcial",
  );
  blocoNo(dois.raiz, "321");
  botao(dois.raiz, "Gerar parciais/complementares (1)")?.click();
  await tique(10);
  const veu = dois.raiz.querySelector(".doe-veu") as HTMLElement;
  const pvParcial = veu.querySelector(".doe-previa")?.textContent ?? "";
  checar(
    "a confirmação abre no popup, só com o parcial",
    !veu.hidden && pvParcial.includes(P4) && !pvParcial.includes(PROC) && /despacho parcial/.test(pvParcial),
    pvParcial,
  );
  // O linkedom não tem KeyboardEvent: um Event com a tecla.
  const esc = new (veu.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("keydown");
  Object.defineProperty(esc, "key", { value: "Escape" });
  veu.dispatchEvent(esc);
  checar("Esc fecha o popup sem gravar", veu.hidden && !ops(dois).includes("gerarDespacho"));
  botao(dois.raiz, "Gerar despachos (1)")?.click();
  await tique(10);
  botao(dois.raiz, "Confirmar (1)")?.click();
  await tique(20);
  checar(
    "o resultado fica no popup até fechar",
    !veu.hidden && /Resultado: 1 de 1/.test(veu.textContent ?? "") && /criado e incluído no bloco 321/.test(veu.textContent ?? ""),
    veu.textContent,
  );
  botao(veu, "Fechar")?.click();
  checar("Fechar some com o popup", veu.hidden && !dois.raiz.querySelector(".doe-resultados"));
  checar(
    "o selo da aba do painel conta os que pedem ação",
    (await dois.area.obter("conferenciaDoe/contadorPainel"))["conferenciaDoe/contadorPainel"] === 1,
  );

  secao("painel: Aguardando confere a assinatura e o bloco");
  const P5 = "05.00.00000001/2026.01";
  const P6 = "06.00.00000001/2026.01";
  const P7 = "07.00.00000001/2026.01";
  const av = (proc: string, numero: string, assinado: boolean): RespostaProcesso => ({
    ...resp([{ ...avisoNovo(numero), assinado }, pedido]),
    protocolo: proc,
  });
  const ag = await montar(
    {
      consultas: [],
      porProcesso: {
        // Sem assinatura e fora do bloco: entra.
        [PROC]: [av(PROC, "9761300", false)],
        // Sem assinatura e no bloco: nada.
        [P5]: [av(P5, "9761400", false)],
        // Assinado depois da conferência, ainda no bloco: sai, e o processo vai para Concluir.
        [P6]: [av(P6, "9761500", false), av(P6, "9761500", true)],
        // Assinado e já fora do bloco: só vai para Concluir.
        [P7]: [av(P7, "9761600", false), av(P7, "9761600", true)],
      },
      outros: {
        itensDoBloco: () => ({
          bloco: { numero: "321", estado: "Gerado", descricao: "Avisos de publicação", geradora: "GOOF" },
          documentos: ["9761400", "9761500"],
        }),
        incluirNoBloco: () => ({ resumo: "ok" }),
        retirarDoBloco: () => ({ resumo: "ok" }),
      },
    },
    areaMemoria(),
    [PROC, P5, P6, P7].map((p) => `${p};9752753;4936;01/10/2026`).join("\n"),
  );
  (ag.raiz.querySelector('.doe-aba[data-aba="aguardando"]') as HTMLElement).click();
  checar(
    "os quatro em Aguardando, com o botão da verificação",
    aba(ag.raiz, "aguardando") === "4" && !!botao(ag.raiz, "Verificar assinatura e bloco (4)"),
    [
      aba(ag.raiz, "aguardando"),
      [...ag.raiz.querySelectorAll(".doe-aba")].map((b) => `${b.getAttribute("data-aba")}=${b.textContent}`),
      [...ag.raiz.querySelectorAll("button")].map((b) => b.textContent).join("|"),
    ],
  );
  botao(ag.raiz, "Verificar assinatura e bloco (4)")?.click();
  await tique(10);
  checar("sem o número do bloco, não lê nada", !ops(ag).includes("itensDoBloco") && !ag.raiz.querySelector(".doe-previa"));
  blocoNo(ag.raiz, "321");
  botao(ag.raiz, "Verificar assinatura e bloco (4)")?.click();
  await tique(30);
  const pvAg = ag.raiz.querySelector(".doe-previa")?.textContent ?? "";
  checar(
    "a prévia: retirar o assinado, incluir o sem assinatura, e o que fica como está",
    /retirar 1 aviso\(s\) assinado\(s\) do bloco/.test(pvAg) &&
      /incluir 1 aviso\(s\) sem assinatura no bloco/.test(pvAg) &&
      pvAg.includes(`${P6}: retirar do bloco 9761500`) &&
      pvAg.includes(`${PROC}: incluir no bloco 9761300`) &&
      pvAg.includes(`${P5}: Despacho 31 (9761400) no bloco 321, aguardando a assinatura: nada a fazer`) &&
      pvAg.includes(`${P7}: aviso assinado e fora do bloco: vai para Concluir`) &&
      !ops(ag).includes("incluirNoBloco") &&
      !ops(ag).includes("retirarDoBloco"),
    pvAg,
  );
  checar("relidos sem cache, os assinados já estão em Concluir", aba(ag.raiz, "concluir") === "2" && aba(ag.raiz, "aguardando") === "2");
  botao(ag.raiz, "Confirmar (2)")?.click();
  await tique(30);
  const retirou = ag.chamadas.find((c) => c.op === "retirarDoBloco")?.args as { bloco: string; documentos: string[] };
  const incluiu = ag.chamadas.find((c) => c.op === "incluirNoBloco")?.args as { bloco: string; documentos: string[] };
  checar(
    "grava: retira 9761500 e inclui 9761300, no bloco 321",
    retirou?.bloco === "321" &&
      retirou.documentos.join() === "9761500" &&
      incluiu?.bloco === "321" &&
      incluiu.documentos.join() === "9761300",
    [retirou, incluiu],
  );
  const resAg = ag.raiz.querySelector(".doe-resultados")?.textContent ?? "";
  checar(
    "o resultado diz o que mudou",
    /9761500 \(assinado\) retirado\(s\) do bloco 321; o processo vai para Concluir/.test(resAg) &&
      /9761300 \(sem assinatura\) incluído\(s\) no bloco 321/.test(resAg),
    resAg,
  );
  botao(ag.raiz.querySelector(".doe-veu") as HTMLElement, "Fechar")?.click();
  checar(
    "o cartão de Aguardando diz se o aviso está no bloco",
    /Despacho 31 \(9761300\), sem assinatura, no bloco 321/.test(ag.raiz.textContent ?? ""),
    [...ag.raiz.querySelectorAll(".doe-no-bloco")].map((e) => e.textContent),
  );
}
