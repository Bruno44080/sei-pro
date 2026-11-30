/**
 * Provas do bloco de assinatura do lote e do link clicável:
 * - `linkOuTexto`/`preencherHtml`: endereço http(s) no texto vira link; em atributo, dentro de link ou com aspas, não;
 * - a ponte (`conferirBloco`, `incluirNoBloco`): JSON simples, sem o link assinado do bloco, nunca disponibiliza;
 * - a execução: o documento é gravado como criado ANTES da inclusão; a falha da inclusão não repete a linha;
 *   sessão expirada na inclusão pausa o lote;
 * - o resultado (coluna, observação, resumo, pendência) e o repositório (aceita os campos novos);
 * - a tela de cruzamento: bloco digitado só vale conferido na aba.
 */

import { areaMemoria } from "@comum/armazenamento/area";
import { foraDoBloco, incluirLinhaNoBloco } from "@dl/app/bloco";
import { ROTULO_COLUNA_NOME, TelaCruzamento } from "@dl/app/cruzamento";
import type { EstadoApp } from "@dl/app/estado";
import { ExecucaoDocumentos, MENSAGEM_SESSAO } from "@dl/app/execucao";
import { COLUNA_BLOCO, colunasDoResultado, linhasDoResultado, resumoDoBloco, temPendencia } from "@dl/app/resultado";
import { linkOuTexto, preencherHtml } from "@dl/modelo/campos";
import { prepararLinhas } from "@dl/modelo/destinos";
import type { ConfigLote } from "@dl/modelo/lote";
import type { Modelo } from "@dl/sei/modelo";
import { ErroSei } from "@nucleo/sessao/erros";
import type { ContextoDocumentos } from "../src/pagina/contexto";
import { type Chamadas, ERRO_BLOCO_NUMERO, tratadoresDocumentosLote } from "../src/pagina/executor";
import { type ItemLote, type LoteDocumentos, RepositorioLote } from "../src/repositorio";
import { checar, disparar, escolherCombo, igual, instalarDom, secao, tique } from "./util";

const URL_DIARIO = "https://www.maringa.pr.gov.br/diario/edicao?n=4321&p=2";
const HOST = "sei.x.gov.br";
const H = "f".repeat(64);
const ORIGEM = `https://${HOST}/sei/controlador.php`;

const MODELO: Modelo = {
  origem: "documento",
  numero: "0000123",
  titulo: "Despacho 1",
  tipoId: "8",
  tipoNome: "Despacho",
  campos: ["processo", "data", "diario", "link"],
};

const config = (parcial: Partial<ConfigLote> = {}): ConfigLote => ({
  camposCruzados: { data: "data", diario: "diario", link: "link" },
  colunaNome: "diario",
  modeloDescricao: "",
  destino: { tipo: "tela" },
  pausa: 200,
  modelo: MODELO,
  bloco: "41",
  ...parcial,
});

const registros = (n: number) =>
  Array.from({ length: n }, (_, k) => ({ diario: `DOMM ${4321 + k}`, data: `0${k + 1}/11/2026`, link: URL_DIARIO }));

function loteDe(cfg: ConfigLote, n: number): LoteDocumentos {
  const linhas = prepararLinhas(registros(n), cfg);
  return {
    id: "lote-b",
    host: HOST,
    login: "ana",
    iniciadoEm: 1000,
    atualizadoEm: 1000,
    config: cfg,
    linhas,
    itens: linhas.map(() => ({ situacao: "pendente" as const })),
    verificacoes: {},
    protocoloTela: "00001.000001/2026-11",
  };
}

const okCriar = (n: number) => ({
  situacao: "ok",
  criado: { numero: `000${n}`, idDocumento: `90${n}`, link: `${ORIGEM}?acao=procedimento_trabalhar&id_documento=90${n}` },
});

type Roteiro = (op: string, args: Record<string, unknown>, n: number) => unknown;

async function execucao(lote: LoteDocumentos, roteiro: Roteiro) {
  const area = areaMemoria();
  const repo = new RepositorioLote(area, () => 5000);
  await repo.gravar(lote);
  const chamadas: Array<{ op: string; args: Record<string, unknown> }> = [];
  const conta: Record<string, number> = {};
  const rpc = {
    chamar: (async (op: string, args?: unknown) => {
      const a = (args ?? {}) as Record<string, unknown>;
      chamadas.push({ op, args: a });
      conta[op] = (conta[op] ?? 0) + 1;
      await tique(1);
      const r = roteiro(op, a, conta[op] as number);
      if (r instanceof Error) throw r;
      return r;
    }) as never,
  };
  const ex = new ExecucaoDocumentos(lote, { rpc, repo, aoMudar: () => undefined, esperar: () => tique(0) });
  const guardado = async () => (await area.obter("docslote/lote"))["docslote/lote"] as LoteDocumentos | undefined;
  return { repo, rpc, chamadas, ex, guardado };
}

const CTX: ContextoDocumentos = {
  host: HOST,
  login: "ana",
  nomeUsuario: "Ana",
  unidadeSigla: "UNI",
  temaEscuro: false,
  base: `${ORIGEM}?acao=procedimento_trabalhar&id_procedimento=900&infra_hash=${H}`,
  linkArvore: `${ORIGEM}?acao=procedimento_visualizar&id_procedimento=900&infra_hash=${H}`,
  idProcedimento: "900",
  origem: ORIGEM,
  aba: "aba-1",
};

function ponte(chamadas: Partial<Chamadas>) {
  return tratadoresDocumentosLote({ sei: {} as never, ctx: CTX, fechar: () => undefined, minimizar: () => undefined, chamadas });
}

export async function verificarBloco(): Promise<void> {
  /* ---------------------------------------------------------------- link */
  secao("bloco: link clicável no documento");
  igual(
    "endereço vira link (escapado)",
    linkOuTexto(URL_DIARIO),
    `<a href="https://www.maringa.pr.gov.br/diario/edicao?n=4321&amp;p=2" target="_blank">https://www.maringa.pr.gov.br/diario/edicao?n=4321&amp;p=2</a>`,
  );
  igual("espaços em volta não impedem", linkOuTexto(`  ${URL_DIARIO} `).startsWith("<a href="), true);
  igual("texto comum só escapado", linkOuTexto("Edição <123> & cia"), "Edição &lt;123&gt; &amp; cia");
  igual("javascript: não vira link", linkOuTexto("javascript:alert(1)"), "javascript:alert(1)");
  igual("endereço com aspas não vira link", linkOuTexto('https://x.gov.br/"onmouseover="a').includes("<a"), false);
  igual("endereço com espaço no meio não vira link", linkOuTexto("https://x.gov.br/a b").includes("<a"), false);
  const noTexto = preencherHtml("<p>Publicado em ##link##.</p>", { link: URL_DIARIO });
  checar("no texto: link", noTexto.includes(`<a href="https://www.maringa.pr.gov.br/diario/edicao?n=4321&amp;p=2"`), noTexto);
  const noAtributo = preencherHtml('<p><a href="##link##">ver o diário</a></p>', { link: URL_DIARIO });
  igual(
    "no atributo: só escapado",
    noAtributo,
    '<p><a href="https://www.maringa.pr.gov.br/diario/edicao?n=4321&amp;p=2">ver o diário</a></p>',
  );
  const dentroDeLink = preencherHtml('<p><a href="x">##link##</a> e ##link##</p>', { link: URL_DIARIO });
  igual("dentro de link: sem link aninhado; fora dele: link", (dentroDeLink.match(/<a /g) ?? []).length, 2);
  igual("campo sem coluna fica literal", preencherHtml("<p>##outro##</p>", { link: URL_DIARIO }), "<p>##outro##</p>");
  igual("valor com marcação é escapado", preencherHtml("<p>##n##</p>", { n: "<b>x</b>" }), "<p>&lt;b&gt;x&lt;/b&gt;</p>");

  /* ---------------------------------------------------------------- ponte */
  secao("bloco: ponte da aba");
  const pedidos: unknown[][] = [];
  const t = ponte({
    acharBloco: (async (_s: unknown, numero: string, tipo: string) => {
      pedidos.push(["achar", numero, tipo]);
      if (numero === "99") throw new ErroSei("SEI_NAO_ENCONTRADO", "A unidade não tem o bloco 99 na lista de blocos de assinatura.");
      return {
        numero,
        tipo,
        estado: "Gerado",
        descricao: "Assinar devolutivas",
        geradora: "UNI",
        disponibilizado: [],
        grupo: "",
        atribuido: "",
        link: `${ORIGEM}?acao=rel_bloco_protocolo_listar&infra_hash=${H}`,
      };
    }) as never,
    incluirNoBloco: (async (_s: unknown, bloco: string, docs: string[], o: unknown, op: unknown) => {
      pedidos.push(["incluir", bloco, docs, o, op]);
      if (docs[0] === "0666") throw new ErroSei("SEI_SESSAO_EXPIRADA", "Sessão expirada.");
      if (docs[0] === "0500") throw new ErroSei("SEI_ACAO_INDISPONIVEL", "O documento 0500 não aparece na tela de incluir em bloco.");
      return { alvo: `bloco ${bloco}`, mudancas: [], aplicado: true, resumo: `1 documento(s) incluído(s) no bloco ${bloco}.` };
    }) as never,
  });
  const ok = (await t.conferirBloco!({ numero: " 41 " })) as Record<string, unknown>;
  igual("conferir: devolve número, descrição e estado", ok, {
    situacao: "ok",
    bloco: { numero: "41", descricao: "Assinar devolutivas", estado: "Gerado" },
  });
  checar("conferir: o link assinado do bloco não atravessa a ponte", !JSON.stringify(ok).includes("infra_hash"));
  igual("conferir: só bloco de assinatura", pedidos[0], ["achar", "41", "assinatura"]);
  const n0 = pedidos.length;
  igual("conferir: número inválido nem chega ao SEI", await t.conferirBloco!({ numero: "4a" }), {
    situacao: "erro",
    erro: ERRO_BLOCO_NUMERO,
  });
  igual("conferir: nada pedido", pedidos.length, n0);
  const nao = (await t.conferirBloco!({ numero: "99" })) as Record<string, unknown>;
  checar("conferir: bloco inexistente volta como erro de texto", nao.situacao === "erro" && String(nao.erro).includes("bloco 99"), nao);
  const inc = (await t.incluirNoBloco!({ bloco: "41", documento: "0200" })) as Record<string, unknown>;
  igual("incluir: ok", inc.situacao, "ok");
  igual("incluir: um documento, sem disponibilizar, aplicando", pedidos.at(-1), [
    "incluir",
    "41",
    ["0200"],
    { disponibilizar: false },
    { aplicar: true },
  ]);
  const exp = (await t.incluirNoBloco!({ bloco: "41", documento: "0666" })) as Record<string, unknown>;
  igual("incluir: sessão expirada marcada", exp.sessao, true);
  const ind = (await t.incluirNoBloco!({ bloco: "41", documento: "0500" })) as Record<string, unknown>;
  checar("incluir: falha com o motivo do SEI", ind.situacao === "erro" && String(ind.erro).includes("0500") && !ind.sessao, ind);
  igual("incluir: sem documento", ((await t.incluirNoBloco!({ bloco: "41" })) as Record<string, unknown>).situacao, "erro");

  /* ---------------------------------------------------------------- execução */
  secao("bloco: execução");
  {
    const lote = loteDe(config(), 3);
    const e = await execucao(lote, (op, _a, n) => {
      if (op === "criar") return okCriar(n);
      if (op === "incluirNoBloco")
        return n === 2 ? { situacao: "erro", erro: "O documento 0002 não aparece na tela." } : { situacao: "ok" };
      return null;
    });
    await e.ex.rodar();
    igual(
      "ordem: criar e incluir, linha a linha",
      e.chamadas.map((c) => c.op),
      ["criar", "incluirNoBloco", "criar", "incluirNoBloco", "criar", "incluirNoBloco"],
    );
    igual("incluir recebe o bloco e o número SEI criado", e.chamadas[1]?.args, { bloco: "41", documento: "0001" });
    igual(
      "todas criadas",
      lote.itens.map((i) => i.situacao),
      ["criada", "criada", "criada"],
    );
    igual(
      "no bloco: 1 e 3",
      lote.itens.map((i) => i.noBloco === true),
      [true, false, true],
    );
    checar(
      "a que falhou guarda o motivo",
      (lote.itens[1]?.erroBloco ?? "").startsWith("Não entrou no bloco 41: O documento 0002"),
      lote.itens[1],
    );
    const g = await e.guardado();
    igual(
      "o repositório tem o mesmo desfecho",
      g?.itens.map((i) => [i.situacao, i.noBloco ?? false, !!i.erroBloco]),
      [
        ["criada", true, false],
        ["criada", false, true],
        ["criada", true, false],
      ],
    );
    igual("foraDoBloco: só a linha 2", foraDoBloco(lote), [1]);
  }
  {
    const lote = loteDe(config({ bloco: undefined }), 2);
    const e = await execucao(lote, (op, _a, n) => (op === "criar" ? okCriar(n) : null));
    await e.ex.rodar();
    igual("sem bloco: nenhuma inclusão", e.chamadas.filter((c) => c.op === "incluirNoBloco").length, 0);
    igual("sem bloco: foraDoBloco vazio", foraDoBloco(lote), []);
  }
  {
    const lote = loteDe(config(), 3);
    const e = await execucao(lote, (op, _a, n) => {
      if (op === "criar") return okCriar(n);
      if (op === "incluirNoBloco") return { situacao: "erro", erro: "Sessão expirada.", sessao: true };
      return null;
    });
    await e.ex.rodar();
    igual("sessão na inclusão: pausa com o motivo da sessão", e.ex.motivo, MENSAGEM_SESSAO);
    igual(
      "sessão na inclusão: a linha segue criada, fora do bloco",
      [lote.itens[0]?.situacao, lote.itens[0]?.noBloco],
      ["criada", undefined],
    );
    igual(
      "sessão na inclusão: as próximas não foram enviadas",
      lote.itens.slice(1).map((i) => i.situacao),
      ["pendente", "pendente"],
    );
    igual("sessão na inclusão: um só criar", e.chamadas.filter((c) => c.op === "criar").length, 1);
  }
  {
    const lote = loteDe(config(), 2);
    const e = await execucao(lote, (op, _a, n) => {
      if (op === "criar") return okCriar(n);
      if (op === "incluirNoBloco" && n === 1) return new Error("prazo esgotado");
      return { situacao: "ok" };
    });
    await e.ex.rodar();
    checar("ponte caída na inclusão: não pausa e segue", e.ex.motivo === null && lote.itens[1]?.noBloco === true, {
      motivo: e.ex.motivo,
      itens: lote.itens,
    });
    checar("ponte caída: motivo na linha", (lote.itens[0]?.erroBloco ?? "").includes("não respondeu"), lote.itens[0]);
    igual("ponte caída: nenhum documento recriado", e.chamadas.filter((c) => c.op === "criar").length, 2);
  }
  {
    // Repetir só a inclusão (o que o resultado faz): o documento não é recriado.
    const lote = loteDe(config(), 2);
    lote.itens = [
      { situacao: "criada", criado: { numero: "0001", idDocumento: "901", link: "" }, erroBloco: "Não entrou no bloco 41: x" },
      { situacao: "criada", criado: { numero: "0002", idDocumento: "902", link: "" }, noBloco: true },
    ];
    const vistos: unknown[] = [];
    const rpc = {
      chamar: (async (op: string, a: unknown) => {
        vistos.push([op, a]);
        return { situacao: "ok" };
      }) as never,
    };
    const r = await incluirLinhaNoBloco(rpc, lote, 0);
    igual("repetir a inclusão: só incluirNoBloco", vistos, [["incluirNoBloco", { bloco: "41", documento: "0001" }]]);
    igual("repetir a inclusão: limpa o erro e marca no bloco", r?.item, {
      situacao: "criada",
      criado: { numero: "0001", idDocumento: "901", link: "" },
      noBloco: true,
    });
    igual("já no bloco: nada a pedir", await incluirLinhaNoBloco(rpc, lote, 1), null);
  }

  /* ---------------------------------------------------------------- resultado */
  secao("bloco: resultado");
  {
    const lote = loteDe(config(), 3);
    lote.itens = [
      { situacao: "criada", criado: { numero: "0001", idDocumento: "901", link: "" }, noBloco: true },
      { situacao: "criada", criado: { numero: "0002", idDocumento: "902", link: "" }, erroBloco: "Não entrou no bloco 41: motivo" },
      { situacao: "erro", erro: "Falha." },
    ];
    const colunas = colunasDoResultado(lote).map((c) => c.chave);
    checar("coluna do bloco antes da observação", colunas.indexOf(COLUNA_BLOCO) === colunas.indexOf("observacao") - 1, colunas);
    const linhas = linhasDoResultado(lote);
    igual(
      "coluna do bloco: número só para a que entrou",
      linhas.map((l) => l.campos[COLUNA_BLOCO]),
      ["41", "", ""],
    );
    igual("observação: o motivo da inclusão", linhas[1]?.campos.observacao, "Não entrou no bloco 41: motivo");
    igual("resumo do bloco", resumoDoBloco(lote), "Bloco de assinatura 41: 1 entrou, 1 ficou fora.");
    checar("fora do bloco conta como pendência", temPendencia({ ...lote, itens: lote.itens.slice(0, 2) }));
    const semBloco = loteDe(config({ bloco: undefined }), 1);
    checar("sem bloco: sem coluna", !colunasDoResultado(semBloco).some((c) => c.chave === COLUNA_BLOCO));
    igual("sem bloco: sem resumo", resumoDoBloco(semBloco), "");
  }

  /* ---------------------------------------------------------------- repositório */
  secao("bloco: repositório");
  {
    const area = areaMemoria();
    const repo = new RepositorioLote(area, () => 5000);
    const lote = loteDe(config(), 2);
    lote.itens = [
      { situacao: "criada", criado: { numero: "0001", idDocumento: "901", link: "" }, noBloco: true },
      { situacao: "criada", criado: { numero: "0002", idDocumento: "902", link: "" }, erroBloco: "x" },
    ];
    await repo.gravar(lote);
    const lido = await repo.carregar(HOST, "ana");
    igual(
      "lote com bloco volta inteiro",
      [lido?.config.bloco, lido?.itens.map((i: ItemLote) => [i.noBloco, i.erroBloco])],
      [
        "41",
        [
          [true, undefined],
          [undefined, "x"],
        ],
      ],
    );
    await area.gravar({ "docslote/lote": { ...lote, itens: [{ ...lote.itens[0], noBloco: "sim" }, lote.itens[1]] } });
    igual("noBloco torto: descartado", await repo.carregar(HOST, "ana"), null);
  }

  /* ---------------------------------------------------------------- cruzamento */
  secao("bloco: tela de cruzamento");
  {
    const doc = instalarDom('<html><body><div id="app"></div></body></html>');
    const estado: EstadoApp = { modelo: MODELO, colunas: ["processo", "data", "diario", "link"], registros: registros(3) };
    const respostas: Record<string, unknown> = {
      "41": { situacao: "ok", bloco: { numero: "41", descricao: "Assinar devolutivas", estado: "Gerado" } },
      "42": { situacao: "erro", erro: "A unidade não tem o bloco 42 na lista de blocos de assinatura." },
    };
    const pedidos: unknown[] = [];
    const rpc = {
      chamar: (async (op: string, a?: { numero?: string }) => {
        pedidos.push([op, a]);
        await tique(1);
        return op === "conferirBloco" ? respostas[a?.numero ?? ""] : null;
      }) as never,
    };
    const tl = new TelaCruzamento({ rpc, estado, aoMudar: () => undefined });
    doc.getElementById("app")!.append(tl.el);
    escolherCombo(tl.el, ROTULO_COLUNA_NOME, "diario");
    checar("sem bloco: config pronta, sem bloco", !!estado.config && estado.config.bloco === undefined);
    const campo = tl.el.querySelector<HTMLInputElement>('input[name="dl-bloco"]')!;
    const situacao = () => campo.closest(".dl-campo")?.querySelector("small")?.textContent ?? "";
    const digitar = (v: string) => {
      campo.value = v;
      disparar(campo, "input");
    };
    digitar("41");
    igual("bloco digitado e não conferido: não avança", estado.config, undefined);
    igual("pede para conferir", situacao(), "Confira o bloco para continuar.");
    disparar(campo, "change");
    await tique(5);
    igual("conferido na aba", pedidos.at(-1), ["conferirBloco", { numero: "41" }]);
    igual("conferido: config leva o bloco", estado.config?.bloco, "41");
    igual("mostra o bloco", situacao(), "Bloco 41: Assinar devolutivas (Gerado).");
    digitar("42");
    igual("outro número: a conferência anterior não vale", estado.config, undefined);
    disparar(campo, "change");
    await tique(5);
    igual("bloco inexistente: não avança", estado.config, undefined);
    checar("bloco inexistente: o motivo", situacao().startsWith("Bloco não confirmado: A unidade não tem o bloco 42"), situacao());
    digitar("");
    checar("apagado: config pronta, sem bloco", !!estado.config && estado.config.bloco === undefined);
    tl.destruir?.();
  }
}
