import { areaMemoria } from "@comum/armazenamento/area";
import { AppDoe, type DepsApp } from "../src/app/app";
import { guardaMemoria } from "../src/app/guarda";
import { baseVazia, lerBaseGuardada, mesesDa, nomeDoMes, retirarArquivo, somarManual, somarNaBase } from "../src/modelo/base";
import { conferirProcesso } from "../src/modelo/confronto";
import { lerPlanilhaDeTexto } from "../src/modelo/planilha";
import type { DespachoLido, LinhaDiario, RespostaProcesso } from "../src/modelo/tipos";
import { botao, checar, instalarDom, secao, tique } from "./util";

const PROC = "01.06.00172277/2026.04";
const P2 = "02.00.00000002/2026.01";
const OUTUBRO = `${PROC};9752753;4936;01/10/2026\n${P2};9752800;4940;07/10/2026`;
const ONTEM = `${PROC};9752753;4936;01/10/2026\n${P2};9800000;5001;25/11/2026`;

const pedido = (documentos: string[]): DespachoLido => ({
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
});
const resp = (despachos: DespachoLido[]): RespostaProcesso => ({
  status: "ok",
  protocolo: "",
  abertoEm: ["GOOF"],
  despachos,
  totalDespachos: despachos.length,
  titulos: {},
  truncado: false,
});

function montar(area = areaMemoria(), guarda = guardaMemoria()) {
  const doc = instalarDom('<html><body><div id="app"></div></body></html>');
  const raiz = doc.getElementById("app") as HTMLElement;
  const chamadas: Array<{ op: string; args: unknown }> = [];
  const deps: DepsApp = {
    ctx: { host: "sei.maringa.pr.gov.br", login: "ana", nome: "Ana", unidade: null, temaEscuro: false },
    area,
    guarda,
    rpc: {
      chamar: async <T>(op: string, args?: unknown): Promise<T> => {
        chamadas.push({ op, args });
        const docs = (args as { documentos?: string[] }).documentos ?? [];
        return resp([pedido(docs)]) as T;
      },
    },
    baixarBytes: () => undefined,
    copiar: async () => true,
    pausa: async () => undefined,
    agora: () => new Date(2026, 10, 26, 9, 0).getTime(),
  };
  return { raiz, area, guarda, chamadas, app: new AppDoe(raiz, deps) };
}

export async function verificarBase(): Promise<void> {
  secao("base de publicações: as planilhas se somam");
  const a = somarNaBase(baseVazia(), lerPlanilhaDeTexto(OUTUBRO), { id: "a1", nome: "outubro.xlsx", quando: 1 });
  const b = somarNaBase(a.base, lerPlanilhaDeTexto(ONTEM), { id: "a2", nome: "ontem.csv", quando: 2 });
  checar(
    "somar: a linha repetida não entra de novo; a nova entra",
    b.novas === 1 && b.repetidas === 1 && b.base.linhas.length === 3 && b.base.arquivos.map((x) => x.linhas).join() === "2,1",
    b,
  );
  checar("cada linha sabe de que arquivo veio", b.base.linhas.map((l) => l.arquivo).join() === "a1,a1,a2");
  const sem = retirarArquivo(b.base, "a1");
  checar(
    "retirar um arquivo leva só as linhas dele",
    sem.linhas.length === 1 && sem.arquivos.length === 1 && sem.linhas[0].documento === "9800000",
  );
  const antiga = lerBaseGuardada({ nome: "velha.xlsx", planilha: lerPlanilhaDeTexto(OUTUBRO) }, 5);
  checar(
    "a planilha guardada no formato antigo vira o primeiro arquivo da base",
    antiga?.arquivos.length === 1 && antiga.arquivos[0].nome === "velha.xlsx" && antiga.linhas.length === 2,
    antiga,
  );
  checar("lixo guardado: nenhuma base", lerBaseGuardada("x", 1) === null && lerBaseGuardada({}, 1) === null);
  const manual = somarManual(b.base, { ...b.base.linhas[0], documento: "9752900" }, 9);
  checar(
    "o informado no painel entra num arquivo próprio",
    manual.arquivos.at(-1)?.nome === "Informados no painel" && manual.linhas.at(-1)?.manual === true,
  );
  checar(
    "os meses da base, do mais recente",
    mesesDa(b.base.linhas).join() === "2026-11,2026-10" && nomeDoMes("2026-10") === "outubro de 2026",
  );

  secao("base de publicações: o mesmo documento em duas edições vira pendência");
  const linhas: LinhaDiario[] = lerPlanilhaDeTexto(`${PROC};9752753;4936;01/10/2026\n${PROC};9752753;4940;07/10/2026`).linhas;
  const c = conferirProcesso(linhas, resp([pedido(["9752753"])]));
  checar(
    "republicação: Pendências, com as duas edições na observação",
    c.estado === "pendencia" &&
      c.documentos.every((d) => d.republicado && d.semaforo === "vermelho") &&
      /edição 4936 de 01\/10\/2026; edição 4940 de 07\/10\/2026/.test(c.documentos[0].avisos.join()) &&
      /possível republicação/.test(c.detalhe ?? ""),
    c,
  );
  const mesma = conferirProcesso(
    lerPlanilhaDeTexto(`${PROC};9752753;4936;01/10/2026\n${PROC};9752800;4936;01/10/2026`).linhas,
    resp([pedido(["9752753", "9752800"])]),
  );
  checar("dois documentos na mesma edição não é republicação", mesma.estado === "gerar", mesma.estado);

  secao("painel: carregar outra planilha soma, não apaga a anterior");
  const t = montar();
  await t.app.iniciar();
  await t.app.carregarTexto(OUTUBRO, "outubro.xlsx");
  await t.app.conferir();
  checar("outubro conferido: 2 processos", t.chamadas.length === 2);
  await t.app.carregarTexto(ONTEM, "ontem.csv");
  const texto = t.raiz.textContent ?? "";
  checar(
    "com a planilha de ontem, a base tem as 3 publicações e os 2 arquivos",
    /3 publicações em 2 processos/.test(texto) &&
      /2 arquivos carregados/.test(texto) &&
      /outubro\.xlsx/.test(texto) &&
      /ontem\.csv/.test(texto),
    texto,
  );
  checar("diz o que entrou do último arquivo", /Último arquivo \(ontem\.csv\): 1 publicação nova, 1 já estavam na base/.test(texto), texto);
  await t.app.conferir();
  checar(
    "Continuar só consulta o processo que mudou",
    t.chamadas.length === 3 && (t.chamadas[2].args as { processo: string }).processo === P2,
    t.chamadas.map((x) => (x.args as { processo: string }).processo),
  );

  secao("painel: a base fica guardada e reabre inteira");
  const t2 = montar(t.area, t.guarda);
  await t2.app.iniciar();
  checar("reabre com os 2 arquivos, sem consultar", /2 arquivos carregados/.test(t2.raiz.textContent ?? "") && t2.chamadas.length === 0);

  secao("painel: filtro por mês");
  const sel = t2.raiz.querySelector('select[aria-label="Mês das publicações"]') as HTMLSelectElement | null;
  checar(
    "com dois meses na base, aparece o filtro",
    !!sel &&
      [...(sel?.querySelectorAll("option") ?? [])].map((o) => o.textContent).join() === "todos os meses,novembro de 2026,outubro de 2026",
  );
  const contaGerar = () => Number(t2.raiz.querySelector('.doe-aba[data-aba="gerar"] strong')?.textContent ?? "-1");
  checar("todos os meses: 2 em Gerar", contaGerar() === 2);
  if (sel) {
    // O linkedom não deixa atribuir `value` ao select: marca a opção.
    for (const o of sel.querySelectorAll("option")) o.toggleAttribute("selected", o.getAttribute("value") === "2026-11");
    sel.dispatchEvent(new (sel.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("change"));
  }
  checar("novembro: só o processo com publicação de novembro", contaGerar() === 1 && t2.raiz.querySelectorAll(".doe-proc").length === 1);

  secao("painel: retirar um arquivo e esvaziar a base pedem confirmação no popup");
  botao(t2.raiz, "Retirar")?.click();
  const veu = t2.raiz.querySelector(".doe-veu") as HTMLElement;
  checar("Retirar abre a confirmação", !veu.hidden && /Retirar "outubro\.xlsx" da base\?/.test(veu.textContent ?? ""), veu.textContent);
  botao(veu, "Cancelar")?.click();
  checar("Cancelar não retira nada", veu.hidden && /2 arquivos carregados/.test(t2.raiz.textContent ?? ""));
  botao(t2.raiz, "Retirar")?.click();
  botao(veu, "Retirar")?.click();
  await tique(5);
  checar(
    "confirmado: sai o arquivo de outubro (fica a linha de ontem)",
    /1 publicação em 1 processo/.test(t2.raiz.textContent ?? "") && /1 arquivo carregado/.test(t2.raiz.textContent ?? ""),
    t2.raiz.textContent,
  );
  botao(t2.raiz, "Esvaziar a base")?.click();
  botao(veu, "Esvaziar")?.click();
  await tique(5);
  checar(
    "esvaziar: volta ao começo, e a base vazia fica guardada",
    /Escolher planilha/.test(t2.raiz.textContent ?? "") &&
      !/arquivo carregado/.test(t2.raiz.textContent ?? "") &&
      !t2.raiz.querySelector(".doe-proc"),
  );
  const t3 = montar(t.area, t.guarda);
  await t3.app.iniciar();
  checar(
    "reaberto: continua vazia",
    /Escolher planilha/.test(t3.raiz.textContent ?? "") && !/Base de publicações/.test(t3.raiz.textContent ?? ""),
  );
}
