import { areaMemoria } from "@comum/armazenamento/area";
import { ErroRpc } from "@comum/ponte/rpc";
import { AppDoe, type DepsApp } from "../src/app/app";
import { type Guarda, guardaMemoria } from "../src/app/guarda";
import type { ContextoDoe, DespachoLido, RespostaProcesso } from "../src/modelo/tipos";
import { lerXlsx } from "../src/modelo/xlsx";
import { botao, checar, instalarDom, secao, tique } from "./util";

const CTX: ContextoDoe = {
  host: "sei.maringa.pr.gov.br",
  login: "ana",
  nome: "Ana",
  unidade: { id: "1", sigla: "SMGP", nome: "Secretaria" },
  temaEscuro: false,
};

const PROC = "01.06.00172277/2026.04";
const DOCS = ["9747436", "9747661", "9747782", "9747912", "9748111"];
const CSV = [
  "Número do processo;Número do documento;Número do diário oficial;Data de publicação",
  ...DOCS.map((d) => `${PROC};${d};1500;18/11/2026`),
  "200/2026;222;1500;18/11/2026",
].join("\n");

const desp = (
  classe: DespachoLido["classe"],
  unidade: string,
  documentos: string[],
  posicao = 5,
  extra: Partial<DespachoLido> = {},
): DespachoLido => ({
  numero: `9${posicao}`,
  titulo: `Despacho ${posicao}`,
  unidade,
  daPublicadora: unidade === "GOOF",
  classe,
  trecho: "Texto do despacho",
  edicoes: classe === "aviso" ? ["1500"] : [],
  datas: [],
  documentos,
  posicao,
  ...extra,
});

const resposta = (
  despachos: DespachoLido[],
  titulos: Record<string, string> = {},
  extra: Partial<RespostaProcesso> = {},
): RespostaProcesso => ({
  status: "ok",
  protocolo: "",
  abertoEm: ["GOOF"],
  despachos,
  totalDespachos: despachos.length,
  titulos,
  truncado: false,
  ...extra,
});
const TITULOS = Object.fromEntries([...DOCS, "9748171"].map((d, i) => [d, `Decreto ${1809 + i}`]));

type Resposta = RespostaProcesso | Error | Array<RespostaProcesso | Error>;

/** `porProcesso`: a resposta de cada processo; uma lista = uma resposta por chamada (a última se repete). */
function rpcFalso(porProcesso: Record<string, Resposta>) {
  const chamadas: Array<{ op: string; args: unknown }> = [];
  const vezes = new Map<string, number>();
  return {
    chamadas,
    rpc: {
      chamar: async <T>(op: string, args?: unknown): Promise<T> => {
        chamadas.push({ op, args });
        if (op === "consultar") {
          const p = (args as { processo: string }).processo;
          const n = vezes.get(p) ?? 0;
          vezes.set(p, n + 1);
          const r0 = porProcesso[p];
          const r = Array.isArray(r0) ? r0[Math.min(n, r0.length - 1)] : r0;
          if (r instanceof Error) throw r;
          return (r ?? { ...resposta([]), status: "nao-encontrado" }) as T;
        }
        return undefined as T;
      },
    },
  };
}

function montar(porProcesso: Record<string, Resposta>, o: { guarda?: Guarda; area?: ReturnType<typeof areaMemoria> } = {}) {
  const doc = instalarDom('<html><body><div id="app"></div></body></html>');
  const raiz = doc.getElementById("app") as HTMLElement;
  const area = o.area ?? areaMemoria();
  const guarda = o.guarda ?? guardaMemoria();
  const f = rpcFalso(porProcesso);
  const baixados: Array<{ nome: string; bytes: Uint8Array }> = [];
  const copiados: string[] = [];
  const deps: DepsApp = {
    ctx: CTX,
    area,
    guarda,
    rpc: f.rpc,
    baixarBytes: (nome, bytes) => void baixados.push({ nome, bytes }),
    copiar: async (t) => {
      copiados.push(t);
      return true;
    },
    pausa: async () => undefined,
    agora: () => new Date(2026, 10, 24, 10, 0).getTime(),
  };
  return { raiz, area, guarda, deps, chamadas: f.chamadas, baixados, copiados };
}

const consultas = (t: { chamadas: Array<{ op: string; args: unknown }> }) => t.chamadas.filter((c) => c.op === "consultar");
const mudar = (el: Element) =>
  el.dispatchEvent(new (el.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("change", { bubbles: true }));
const aba = (raiz: HTMLElement, a: string) => raiz.querySelector(`.doe-aba[data-aba="${a}"]`) as HTMLElement | null;
const contagem = (raiz: HTMLElement, a: string) => Number(aba(raiz, a)?.querySelector("strong")?.textContent ?? "-1");
const abaAberta = (raiz: HTMLElement) => raiz.querySelector('.doe-aba[aria-selected="true"]')?.getAttribute("data-aba");
const cartoes = (raiz: HTMLElement) => [...raiz.querySelectorAll(".doe-proc")];

export async function verificarApp(): Promise<void> {
  secao("app: uma aba por situação, um cartão por processo");
  const t = montar({
    [PROC]: resposta([desp("solicitacao", "SMGP", [...DOCS, "9748171"])], TITULOS),
    "200/2026": resposta([desp("outro", "SMGP", [])]),
  });
  const app = new AppDoe(t.raiz, t.deps);
  await app.iniciar();
  await app.carregarTexto(CSV, "diario.csv");
  checar("resumo da planilha na tela", /6 publicações em 2 processos/.test(t.raiz.textContent ?? ""), t.raiz.textContent);
  checar(
    "a planilha fica guardada",
    Object.keys(await t.area.obter(null)).some((k) => k.endsWith("/planilha")),
  );
  await app.conferir();
  checar(
    "contagem nas abas: 1 falta documento, 1 pendência",
    contagem(t.raiz, "falta") === 1 && contagem(t.raiz, "pendencias") === 1 && contagem(t.raiz, "gerar") === 0,
  );
  checar("abre na primeira aba com processos (pendências vem antes de falta)", abaAberta(t.raiz) === "pendencias");
  checar(
    "abas em três linhas: o fluxo, o que pede análise e o êxito",
    [...t.raiz.querySelectorAll(".doe-abas-linha")]
      .map((l) => [...l.querySelectorAll(".doe-aba")].map((b) => b.getAttribute("data-aba")).join(","))
      .join(" | ") === "gerar,aguardando,concluir | pendencias,falta,corrigir,nao-lidos | resolvidos",
  );
  aba(t.raiz, "falta")?.click();
  const c1 = cartoes(t.raiz);
  checar("só os cartões da aba aberta", c1.length === 1, c1.length);
  checar(
    "5 documentos + o solicitado ausente da planilha",
    c1[0].querySelectorAll("tr.doe-sem").length === 6,
    c1[0].querySelectorAll("tr.doe-sem").length,
  );
  checar("título e número do documento", /Decreto 1809 \(9747436\)/.test(c1[0].textContent ?? ""));
  checar(
    "os cinco publicados verdes, o ausente vermelho",
    c1[0].querySelectorAll("tr.doe-sem-verde").length === 5 && c1[0].querySelectorAll("tr.doe-sem-vermelho").length === 1,
  );
  checar("a ação diz o que verificar", /Ação: Verificar Decreto 1814 \(9748171\)/.test(c1[0].textContent ?? ""), c1[0].textContent);
  checar("diz onde está aberto", /Aberto em: GOOF/.test(c1[0].textContent ?? ""));
  checar(
    "a consulta leva os documentos da planilha e a sigla",
    JSON.stringify(consultas(t)[0].args) === JSON.stringify({ processo: PROC, publicadora: "GOOF", documentos: DOCS }),
  );
  aba(t.raiz, "pendencias")?.click();
  checar(
    "trocar de aba mostra o outro processo",
    abaAberta(t.raiz) === "pendencias" && cartoes(t.raiz).length === 1 && /200\/2026/.test(cartoes(t.raiz)[0].textContent ?? ""),
  );

  secao("app: o andamento fica guardado e a conferência retoma");
  const t2 = montar(
    { [PROC]: resposta([desp("solicitacao", "SMGP", DOCS)], TITULOS), "200/2026": resposta([desp("solicitacao", "SMGP", ["222"])]) },
    { guarda: t.guarda, area: t.area },
  );
  const reaberto = new AppDoe(t2.raiz, t2.deps);
  await reaberto.iniciar();
  checar(
    "reabre com a planilha e os resultados, sem consultar nada",
    /6 publicações/.test(t2.raiz.textContent ?? "") && contagem(t2.raiz, "falta") === 1 && consultas(t2).length === 0,
  );
  checar("diz quantos já foram conferidos", /2 de 2 processos conferidos/.test(t2.raiz.textContent ?? ""), t2.raiz.textContent);
  await reaberto.conferir("continuar");
  checar("Continuar com tudo conferido não consulta de novo", consultas(t2).length === 0);
  aba(t2.raiz, "falta")?.click();
  botao(t2.raiz, "Reconferir esta aba")?.click();
  await tique(10);
  checar(
    "Reconferir esta aba refaz só os da aba aberta",
    consultas(t2).length === 1 && (consultas(t2)[0].args as { processo: string }).processo === PROC,
  );
  checar("o processo corrigido vai para Gerar despacho", contagem(t2.raiz, "gerar") === 1 && contagem(t2.raiz, "falta") === 0);
  await reaberto.conferir("tudo");
  checar("Conferir tudo de novo refaz todos", consultas(t2).length === 3);
  checar("agora os dois estão em Gerar despacho", contagem(t2.raiz, "gerar") === 2);

  secao("app: o texto do despacho no cartão");
  aba(t2.raiz, "gerar")?.click();
  const cg = cartoes(t2.raiz)[0];
  const modelo = cg.querySelector(".doe-modelo .doe-trecho")?.textContent ?? "";
  checar(
    "o modelo vem pronto, com o pedido e a edição por extenso",
    /Em atenção ao Despacho 5 \(95\)/.test(modelo) && /edição n.º 1500 de 18 de novembro de 2026:\n- Decreto 1809 \(9747436\)/.test(modelo),
    modelo,
  );
  botao(cg, "Copiar o texto")?.click();
  await tique(5);
  checar("copiar leva o texto", t2.copiados.at(-1) === modelo);

  secao("app: parar e continuar de onde parou");
  const muitos = Array.from({ length: 5 }, (_, i) => `${100 + i}/2026;${1000 + i};1500;18/11/2026`).join("\n");
  const respMuitos = Object.fromEntries(
    Array.from({ length: 5 }, (_, i) => [`${100 + i}/2026`, resposta([desp("solicitacao", "SMGP", [String(1000 + i)])])]),
  );
  const p = montar(respMuitos);
  const appP = new AppDoe(p.raiz, p.deps);
  await appP.iniciar();
  await appP.carregarTexto(muitos);
  // Para depois do segundo processo.
  const chamarOriginal = p.deps.rpc.chamar;
  p.deps.rpc.chamar = async <T>(op: string, args?: unknown, prazo?: number) => {
    const r = await chamarOriginal<T>(op, args, prazo);
    if (op === "consultar" && consultas(p).length === 2) appP.parar();
    return r;
  };
  await appP.conferir();
  checar("parou depois do segundo", consultas(p).length === 2);
  checar("os dois ficaram guardados", (await p.guarda.consultas("sei.maringa.pr.gov.br|ana")).length === 2);
  await appP.conferir("continuar");
  const segunda = consultas(p)
    .slice(2)
    .map((c) => (c.args as { processo: string }).processo);
  checar("Continuar consulta só os três que faltavam", segunda.join() === "102/2026,103/2026,104/2026", segunda);

  secao("app: concluir ou resolvido, pela unidade em que o processo está aberto");
  const g = montar({
    [PROC]: resposta([desp("aviso", "GOOF", DOCS, 9), desp("solicitacao", "SMGP", DOCS)], TITULOS, { abertoEm: ["GOOF", "SMGP"] }),
    "200/2026": resposta([desp("aviso", "GOOF", ["222"], 9), desp("solicitacao", "SMGP", ["222"])], {}, { abertoEm: ["SMGP"] }),
  });
  const appG = new AppDoe(g.raiz, g.deps);
  await appG.iniciar();
  await appG.carregarTexto(CSV, "diario.csv");
  await appG.conferir();
  checar(
    "logado em outra unidade (SMGP), confere pela GOOF: 1 concluir, 1 resolvido",
    contagem(g.raiz, "concluir") === 1 && contagem(g.raiz, "resolvidos") === 1,
  );
  checar(
    "Concluir é a aba aberta",
    abaAberta(g.raiz) === "concluir" && /Concluir o processo na GOOF/.test(cartoes(g.raiz)[0].textContent ?? ""),
  );

  secao("app: aviso que deixou ato de fora");
  const ag = montar({
    [PROC]: resposta([desp("aviso", "GOOF", DOCS.slice(0, 3), 9, { assinado: false }), desp("solicitacao", "SMGP", DOCS)], TITULOS),
  });
  const appAg = new AppDoe(ag.raiz, ag.deps);
  await appAg.iniciar();
  await appAg.carregarTexto(CSV, "diario.csv");
  await appAg.conferir();
  const cc = cartoes(ag.raiz)[0];
  checar(
    "corrigir: retificar o aviso ainda sem assinatura",
    abaAberta(ag.raiz) === "corrigir" && /Retificar o Despacho 9 \(99\)/.test(cc.textContent ?? ""),
    cc.textContent,
  );
  checar("traz o texto correto", /Texto correto do aviso/.test(cc.textContent ?? ""));

  secao("app: planilha de controle (.xlsx), as mesmas abas do painel");
  botao(t2.raiz, "Baixar planilha de controle (.xlsx)")?.click();
  checar(
    "baixou o .xlsx com o nome do dia",
    t2.baixados.length === 1 && t2.baixados[0].nome === "controle-diario-oficial-2026-11-24.xlsx",
    t2.baixados[0]?.nome,
  );
  const x = t2.baixados[0].bytes;
  const resumo = await lerXlsx(x, 0);
  checar(
    "aba Resumo: 2 em Gerar despacho",
    resumo.some((l) => l[0] === "Gerar despacho" && l[1] === "2"),
    resumo,
  );
  const gerar = await lerXlsx(x, 2);
  checar(
    "aba Gerar despacho: o processo, o tipo e o texto pronto",
    gerar.length === 3 &&
      gerar[1][0] === PROC &&
      gerar[1][1] === "Completo" &&
      gerar[1][6].includes("- Decreto 1809 (9747436)\n- Decreto 1810"),
    gerar[1],
  );
  const documentos = await lerXlsx(x, 9);
  checar(
    "aba Documentos: uma linha por documento, com o semáforo e a situação",
    documentos.length === 7 &&
      documentos.slice(1, 6).every((l) => l[5] === "Verde") &&
      documentos[6][5] === "Amarelo" &&
      documentos.slice(1).every((l) => l[9] === "Gerar despacho"),
    documentos,
  );
  const xg = (() => {
    botao(g.raiz, "Baixar planilha de controle (.xlsx)")?.click();
    return g.baixados[0].bytes;
  })();
  const concluir = await lerXlsx(xg, 1);
  const resolvidos = await lerXlsx(xg, 7);
  checar("abas Concluir e Resolvidos", concluir[1]?.[0] === PROC && concluir[1][5] === "GOOF, SMGP" && resolvidos[1]?.[0] === "200/2026", [
    concluir,
    resolvidos,
  ]);

  secao("app: erros e a aba do SEI que some");
  const e = montar({ [PROC]: new Error("falhou"), "200/2026": resposta([desp("solicitacao", "SMGP", ["222"])]) });
  const appE = new AppDoe(e.raiz, e.deps);
  await appE.iniciar();
  await appE.carregarTexto(CSV, "diario.csv");
  await appE.conferir();
  checar("o erro vai para Não lidos, só aquele processo", contagem(e.raiz, "nao-lidos") === 1 && contagem(e.raiz, "gerar") === 1);
  aba(e.raiz, "nao-lidos")?.click();
  checar("o cartão diz o erro", /Erro ao consultar/.test(cartoes(e.raiz)[0]?.textContent ?? ""));
  const volta = montar({
    [PROC]: [new ErroRpc("DESCONECTADO", "A conexão com a aba do SEI caiu."), resposta([desp("solicitacao", "SMGP", DOCS)], TITULOS)],
    "200/2026": resposta([desp("solicitacao", "SMGP", ["222"])]),
  });
  const appV = new AppDoe(volta.raiz, volta.deps);
  await appV.iniciar();
  await appV.carregarTexto(CSV, "diario.csv");
  await appV.conferir();
  checar(
    "a aba caiu e voltou (página recarregada): repete o mesmo processo e segue",
    consultas(volta).length === 3 && contagem(volta.raiz, "gerar") === 2,
  );
  const s = montar({ [PROC]: new ErroRpc("SEM_ABA", "A aba do SEI não está aberta."), "200/2026": resposta([]) });
  const appS = new AppDoe(s.raiz, s.deps);
  await appS.iniciar();
  await appS.carregarTexto(CSV, "diario.csv");
  await appS.conferir();
  checar(
    "sem aba por ~1 minuto: interrompe, sem passar ao próximo",
    consultas(s).length === 13 && consultas(s).every((x) => (x.args as { processo: string }).processo === PROC),
    consultas(s).length,
  );

  secao("app: unidade publicadora e marcador");
  const u = montar({
    [PROC]: resposta([desp("solicitacao", "SMGP", ["9747436", "9748171"])], TITULOS, { marcadores: ["Inserido no DOM"] }),
  });
  const appU = new AppDoe(u.raiz, u.deps);
  await appU.iniciar();
  await appU.carregarTexto(`${PROC};9747436;1;18/11/2026`);
  await appU.conferir();
  checar("sem marcador configurado: falta documento", contagem(u.raiz, "falta") === 1);
  const marcador = u.raiz.querySelector(".doe-marcador") as HTMLInputElement;
  marcador.value = "inserido no dom";
  mudar(marcador);
  await tique(10);
  checar(
    "com o marcador: o pedido vira parcial (aguardando a edição), sem consultar de novo",
    contagem(u.raiz, "gerar") === 1 && contagem(u.raiz, "falta") === 0 && consultas(u).length === 1,
  );
  checar("o marcador fica nas preferências", JSON.stringify(Object.values(await u.area.obter(null))).includes("inserido no dom"));
  const campo = u.raiz.querySelector(".doe-unidade") as HTMLInputElement;
  campo.value = "DOM";
  mudar(campo);
  await tique(10);
  checar("trocar a sigla tira o resultado da tela", cartoes(u.raiz).length === 0);
  await appU.conferir();
  checar("a nova sigla segue na consulta", (consultas(u).at(-1)?.args as { publicadora?: string } | undefined)?.publicadora === "DOM");

  secao("app: lista paginada para milhares de processos");
  const n = 120;
  const grande = Array.from({ length: n }, (_, i) => `${5000 + i}/2026;${7000 + i};1500;18/11/2026`).join("\n");
  const respGrande = Object.fromEntries(
    Array.from({ length: n }, (_, i) => [`${5000 + i}/2026`, resposta([desp("solicitacao", "SMGP", [String(7000 + i)])])]),
  );
  const l = montar(respGrande);
  const appL = new AppDoe(l.raiz, l.deps);
  await appL.iniciar();
  await appL.carregarTexto(grande);
  await appL.conferir();
  checar("mostra 50 cartões por vez", cartoes(l.raiz).length === 50);
  (l.raiz.querySelector(".doe-mais") as HTMLElement).click();
  checar("Mostrar mais: 100", cartoes(l.raiz).length === 100);
  checar("a contagem da aba é de todos", contagem(l.raiz, "gerar") === 120);
}
