import { deflateRawSync } from "node:zlib";
import { conferirProcesso, conferirTodos, resumir } from "../src/modelo/confronto";
import { citacoes, classificar, ehDespacho, unidadeEhPublicadora } from "../src/modelo/despacho";
import { colunaDoCabecalho, dataBR, lerPlanilhaDeTexto, lerTabela, normalizarData, repetidos } from "../src/modelo/planilha";
import type { DespachoLido, LinhaDiario, RespostaProcesso } from "../src/modelo/tipos";
import { lerXlsx } from "../src/modelo/xlsx";
import { checar, secao } from "./util";

const desp = (x: Partial<DespachoLido> & { posicao: number }): DespachoLido => ({
  numero: `9${x.posicao}`,
  titulo: `Despacho ${x.posicao}`,
  unidade: "SMGP",
  daPublicadora: false,
  classe: "solicitacao",
  trecho: "",
  edicoes: [],
  datas: [],
  documentos: [],
  ...x,
});
const resp = (despachos: DespachoLido[], total = despachos.length): RespostaProcesso => ({
  status: "ok",
  protocolo: "",
  despachos,
  totalDespachos: total,
  titulos: {},
  truncado: false,
});
const lin = (n: number, processo: string, documento: string, edicao = "", publicacao = ""): LinhaDiario => ({
  n,
  processo,
  chaveProcesso: processo.replace(/\D/g, ""),
  documento,
  edicao,
  publicacao,
});

/** Zip minimo (um arquivo por entrada, deflate) para provar o leitor de .xlsx sem arquivo de fixture. */
function zip(arquivos: Record<string, string>): Uint8Array {
  const partes: Buffer[] = [];
  const central: Buffer[] = [];
  let deslocamento = 0;
  for (const [nome, texto] of Object.entries(arquivos)) {
    const dados = Buffer.from(texto, "utf8");
    const comp = deflateRawSync(dados);
    const nomeB = Buffer.from(nome);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(8, 8);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(dados.length, 22);
    local.writeUInt16LE(nomeB.length, 26);
    partes.push(local, nomeB, comp);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(8, 10);
    c.writeUInt32LE(comp.length, 20);
    c.writeUInt32LE(dados.length, 24);
    c.writeUInt16LE(nomeB.length, 28);
    c.writeUInt32LE(deslocamento, 42);
    central.push(c, nomeB);
    deslocamento += 30 + nomeB.length + comp.length;
  }
  const dir = Buffer.concat(central);
  const fim = Buffer.alloc(22);
  fim.writeUInt32LE(0x06054b50, 0);
  fim.writeUInt16LE(Object.keys(arquivos).length, 10);
  fim.writeUInt32LE(dir.length, 12);
  fim.writeUInt32LE(deslocamento, 16);
  return new Uint8Array(Buffer.concat([...partes, dir, fim]));
}

export async function verificarModelo(): Promise<void> {
  secao("planilha: cabecalhos, separadores e datas");
  checar("cabecalho do processo", colunaDoCabecalho("Número do processo") === "processo");
  checar("cabecalho do documento", colunaDoCabecalho("Número do documento") === "documento");
  checar("cabecalho do diario", colunaDoCabecalho("Número do diário oficial") === "edicao");
  checar("cabecalho da data", colunaDoCabecalho("Data de publicação") === "data");
  const csv =
    'Número do processo;Número do documento;Número do diário oficial;Data de publicação\r\n"12345/2026";0123456;1500;12/03/2026\r\n12345/2026;0123457;1500;12/03/2026\r\n99999/2025;0555555;1480;2026-02-01\r\n;0000001;1;1/1/2026\r\n77777/2026;;1;1/1/2026\r\n';
  const p = lerPlanilhaDeTexto(csv);
  checar("4 linhas validas? (3) e 2 problemas", p.linhas.length === 3 && p.problemas.length === 2, p);
  checar("documento so com digitos", p.linhas[0].documento === "0123456");
  checar("data BR vira ISO", p.linhas[0].publicacao === "2026-03-12" && p.linhas[2].publicacao === "2026-02-01");
  checar("dataBR volta", dataBR("2026-03-12") === "12/03/2026");
  checar(
    "processo repetido (mesma edicao) detectado",
    repetidos(p.linhas).size === 1 && repetidos(p.linhas).get("123452026")?.length === 2,
  );
  const tsv = lerPlanilhaDeTexto("12345/2026\t123456\t1500\t12/03/2026\n88888/2026\t222\t1501\t13/03/26");
  checar("TSV sem cabecalho usa a ordem combinada", tsv.linhas.length === 2 && tsv.linhas[1].publicacao === "2026-03-13", tsv);
  checar(
    "colunas fora de ordem pelo cabecalho",
    lerPlanilhaDeTexto("Data;Diário;Documento;Processo\n01/02/2026;7;55;100/2026").linhas[0]?.documento === "55",
  );
  checar("sem coluna de processo e erro unico", lerPlanilhaDeTexto("Documento;Diário\n1;2").problemas[0]?.n === 0);
  checar("data impossivel nao passa", normalizarData("31/02/2026") === "" && normalizarData("lixo") === "");
  checar("serial do Excel", normalizarData("46093") === "2026-03-12", normalizarData("46093"));
  checar("aspas e separador dentro da celula", lerTabela('a;"b;c";d')[0].join("|") === "a|b;c|d");

  secao("xlsx: leitor de zip com textos compartilhados");
  const xlsx = zip({
    "xl/sharedStrings.xml":
      "<sst><si><t>Número do processo</t></si><si><t>Número do documento</t></si><si><t>Número do diário oficial</t></si><si><t>Data de publicação</t></si><si><t>123/2026</t></si></sst>",
    "xl/worksheets/sheet1.xml":
      '<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="B1" t="s"><v>1</v></c><c r="C1" t="s"><v>2</v></c><c r="D1" t="s"><v>3</v></c></row>' +
      '<row r="2"><c r="A2" t="s"><v>4</v></c><c r="B2"><v>654321</v></c><c r="C2"><v>1500</v></c><c r="D2"><v>46093</v></c></row>' +
      '<row r="3"><c r="A3" t="inlineStr"><is><t>9/2026</t></is></c><c r="C3"><v>1501</v></c><c r="B3"><v>7</v></c></row></sheetData></worksheet>',
  });
  const celulas = await lerXlsx(xlsx);
  checar("xlsx: 3 linhas de celulas", celulas.length === 3 && celulas[1][0] === "123/2026" && celulas[1][1] === "654321", celulas);
  const { lerPlanilha } = await import("../src/modelo/planilha");
  const px = lerPlanilha(celulas);
  checar("xlsx: data serial vira ISO", px.linhas[0]?.publicacao === "2026-03-12" && px.linhas.length === 2, px);

  secao("despacho: classificacao e citacoes");
  checar("ehDespacho", ehDespacho("Despacho 123") && ehDespacho("Despacho de Encaminhamento 4") && !ehDespacho("Ofício 3"));
  const aviso =
    "Informamos que o Decreto nº 1234/2026 (documento 0123456) foi publicado no Diário Oficial do Município, edição nº 1.500, de 12/03/2026.";
  checar("GOOF + publicado + diario = aviso", classificar(aviso, true) === "aviso");
  checar(
    "GOOF dizendo que NAO foi publicado nao e aviso",
    classificar("O documento não foi publicado no Diário Oficial.", true) === "outro",
  );
  checar("GOOF devolvendo para correcao nao e aviso", classificar("Devolvo o processo para correção do texto.", true) === "outro");
  checar(
    "outra unidade: à GOOF, solicito a publicacao",
    classificar("À GOOF,\n\nSolicito a publicação do Decreto 0123456.", false) === "solicitacao",
  );
  checar(
    "outra unidade: encaminho ao Diário Oficial para publicacao",
    classificar("Encaminho o documento ao Diário Oficial do Município para publicação.", false) === "solicitacao",
  );
  checar(
    "endereçado: à Gerência do Órgão Oficial, Para: DOMM, Destinatário: GOOF, a sigla configurada",
    classificar("Encaminhe-se à Gerência do Órgão Oficial para publicação.", false) === "solicitacao" &&
      classificar("Para: DOMM\nSegue para publicação o Decreto 0123456.", false) === "solicitacao" &&
      classificar("Destinatário: GOOF\nSolicito a publicação.", false) === "solicitacao" &&
      classificar("À SEGOV-DO,\nSolicito a publicação.", false, "SEGOV-DO") === "solicitacao",
  );
  checar(
    "não endereçado à publicadora: só mencionar publicação não é pedido",
    classificar("Encaminho o documento para publicação.", false) === "outro" &&
      classificar("Ao Gabinete,\nEncaminho para providências quanto à publicação do edital no site.", false) === "outro" &&
      classificar("Solicito a publicação do Decreto 0123456 no Diário Oficial.", false) === "outro" &&
      classificar("À SEGOV,\nApós a publicação no Diário Oficial, encaminhe-se ao arquivo para publicação interna.", false) === "outro",
  );
  checar("outra unidade: despacho sem pedido", classificar("Ciente. Arquive-se.", false) === "outro");
  checar("outra unidade dizendo 'publicado' nao e aviso", classificar("O ato foi publicado ontem.", false) === "outro");
  const c = citacoes(aviso);
  checar(
    "citacoes: edicao 1500 (com ponto de milhar) e documento 0123456",
    c.edicoes.includes("1500") && c.documentos.includes("123456"),
    c,
  );
  checar("citacoes: nao confunde o numero do processo", !citacoes("Processo 00123.456789/2026-11").documentos.some((d) => d.length > 9));
  checar("unidade exata", unidadeEhPublicadora("GOOF", "GOOF"));
  checar("unidade hierarquica", unidadeEhPublicadora("GOOF", "PMM/GOOF"));
  checar("outra unidade", !unidadeEhPublicadora("GOOF", "GOOFY") && !unidadeEhPublicadora("GOOF", "SMGP"));
  checar("sem unidade geradora: assinatura", unidadeEhPublicadora("GOOF", "", "Despacho 5", ["Ana, Chefe, GOOF"]));
  checar("sem unidade e sem pista: nao e", !unidadeEhPublicadora("GOOF", "", "Despacho 5", ["Ana, Chefe, SMGP"]));

  secao("despacho: os textos reais da solicitação");
  const real1 =
    "Ao Diário Oficial do Município,\n\nSegue para publicação o(a) decreto/portaria abaixo relacionado(a):\n\n- Decreto 1809 (9747436);\n- Decreto 1810 (9747661);\n- Decreto 1811 (9747782);\n- Decreto 1812 (9747912);\n- Decreto 1813 (9748111).\n\nAtenciosamente,";
  const real2 =
    "À GOOF,\n\nSegue o Contrato para publicação no Diário Oficial do Município do dia 18/11/2026, conforme Extrato 10071379.\n\nAt.te,";
  checar("solicitação real 1 (lista de decretos)", classificar(real1, false) === "solicitacao");
  checar(
    "solicitação real 1 cita os 5 números",
    citacoes(real1).documentos.join() === "9747436,9747661,9747782,9747912,9748111",
    citacoes(real1),
  );
  checar("solicitação real 2 (contrato, extrato, data)", classificar(real2, false) === "solicitacao");
  checar(
    "solicitação real 2: extrato e data do diário",
    citacoes(real2).documentos.includes("10071379") && citacoes(real2).datas.join() === "2026-11-18",
    citacoes(real2),
  );

  secao("confronto: um cartão por processo, um status por documento");
  const D = ["9747436", "9747661", "9747782", "9747912", "9748111"];
  const linhasP = D.map((d, i) => lin(i + 1, "01.06.00172277/2026.04", d, "1500", "2026-11-18"));
  const titulos: Record<string, string> = Object.fromEntries([...D, "9748171"].map((d, i) => [d, `Decreto ${1809 + i}`]));
  const resp2 = (despachos: DespachoLido[], extra: Partial<RespostaProcesso> = {}): RespostaProcesso => ({
    ...resp(despachos),
    titulos,
    ...extra,
  });
  const sol = (posicao: number, documentos: string[], extra: Partial<DespachoLido> = {}) => desp({ posicao, documentos, ...extra });

  const tudo = conferirProcesso(linhasP, resp2([sol(5, D)]));
  checar(
    "todos solicitados: gerar o despacho da GOOF",
    tudo.estado === "gerar" && tudo.aba === "gerar" && tudo.documentos.every((d) => d.situacao === "solicitado"),
    tudo,
  );
  checar("o título vem do processo", tudo.documentos[0].titulo === "Decreto 1809");

  const faltou = conferirProcesso(linhasP, resp2([sol(5, [...D, "9748171"])]));
  checar(
    "solicitado e não publicado: falta documento",
    faltou.estado === "falta" && faltou.naoPublicados.length === 1 && faltou.naoPublicados[0].documento === "9748171",
    faltou,
  );
  checar(
    "o não publicado traz o título e o pedido",
    faltou.naoPublicados[0].titulo === "Decreto 1814" && faltou.naoPublicados[0].solicitacao.posicao === 5,
  );
  checar(
    "os cinco publicados seguem ok",
    faltou.documentos.every((d) => d.situacao === "solicitado"),
  );

  const outro = conferirProcesso(linhasP, resp2([sol(8, ["9748111"]), sol(5, D.slice(0, 4))]));
  checar(
    "publicado sem solicitação no primeiro despacho: acha em outro",
    outro.estado === "gerar" && outro.documentos[4].solicitacao?.posicao === 8 && outro.documentos[0].solicitacao?.posicao === 5,
    outro,
  );

  const sem = conferirProcesso(linhasP, resp2([sol(5, D.slice(0, 3))]));
  checar(
    "publicado sem nenhuma solicitação: pendência",
    sem.estado === "pendencia" &&
      sem.documentos.filter((d) => d.situacao === "sem-solicitacao").length === 2 &&
      /2 publicado/.test(sem.detalhe ?? ""),
    sem,
  );

  const goof = (posicao: number, documentos: string[], extra: Partial<DespachoLido> = {}) =>
    desp({ posicao, documentos, classe: "aviso", daPublicadora: true, unidade: "GOOF", edicoes: ["1500"], ...extra });
  const feito = conferirProcesso(linhasP, resp2([goof(9, D), sol(5, D)]));
  checar(
    "GOOF já despachou cobrindo tudo: concluir",
    feito.estado === "concluir" && feito.documentos.every((d) => d.aviso === "avisado"),
    feito,
  );
  const parcial = conferirProcesso(linhasP, resp2([goof(9, D.slice(0, 3)), sol(5, D)]));
  checar(
    "GOOF deixou atos da mesma edição de fora: corrigir o aviso",
    parcial.estado === "corrigir" &&
      parcial.documentos.filter((d) => d.omitido).length === 2 &&
      /2 ato\(s\) da mesma edição/.test(parcial.detalhe ?? ""),
    parcial,
  );
  const antigo = conferirProcesso(linhasP, resp2([goof(9, [...D, "9748171"]), sol(5, [...D, "9748171"])]));
  checar(
    "solicitado fora da planilha mas avisado pela GOOF = já publicado antes, não é pendência",
    antigo.naoPublicados.length === 0 && antigo.estado === "concluir",
    antigo,
  );
  const semLista = conferirProcesso(linhasP, resp2([goof(9, []), sol(5, D)]));
  checar(
    "aviso da GOOF sem a lista de atos: corrigir (fora do modelo)",
    semLista.estado === "corrigir" && /não lista os atos/.test(semLista.detalhe ?? ""),
    semLista,
  );

  const data = conferirProcesso(
    [lin(1, "1/2026", "9747436", "1500", "2026-11-19")],
    resp2([sol(5, ["9747436"], { datas: ["2026-11-18"] })]),
  );
  checar(
    "data pedida diferente da publicada: aviso no documento",
    data.documentos[0].avisos.length === 1 && /18\/11\/2026/.test(data.documentos[0].avisos[0]),
    data.documentos[0].avisos,
  );
  const forado = conferirProcesso([lin(1, "1/2026", "5555555", "1500", "2026-11-19")], resp2([sol(5, [])]));
  checar(
    "documento da planilha fora da árvore: aviso",
    forado.documentos[0].avisos.some((a) => /não está na árvore/.test(a)),
    forado,
  );
  const semNum = conferirProcesso(linhasP, resp2([sol(5, [])]));
  checar(
    "solicitação sem número: pendência por falta de cruzamento e aviso manual",
    semNum.estado === "pendencia" && semNum.avisos.some((a) => /sem citar o número/.test(a)),
    semNum,
  );
  const corte = conferirProcesso(linhasP, resp2([sol(5, D)], { truncado: true, totalDespachos: 30 }));
  checar(
    "limite de despachos lidos vira aviso",
    corte.avisos.some((a) => /30 despachos/.test(a)),
  );

  secao("confronto: falhas de leitura e vários processos");
  checar("sem resposta: não consultado", conferirProcesso(linhasP, undefined).estado === "nao-consultado");
  checar("sigiloso", conferirProcesso(linhasP, { ...resp2([]), status: "sigiloso" }).estado === "sigiloso");
  checar("não encontrado", conferirProcesso(linhasP, { ...resp2([]), status: "nao-encontrado", mensagem: "Nada" }).detalhe === "Nada");
  const outroProc = [lin(6, "02/2026", "111", "1500", "2026-11-18")];
  const todos = conferirTodos([...linhasP, ...outroProc], new Map([[linhasP[0].chaveProcesso, resp2([sol(5, D)])]]));
  checar(
    "um cartão por processo, na ordem; o não consultado fica pendente",
    todos.length === 2 && todos[0].estado === "gerar" && todos[1].estado === "nao-consultado",
  );
  const r = resumir(todos);
  checar("resumo por aba", r.processos === 2 && r.porAba.gerar === 1 && r.porAba["nao-lidos"] === 1 && r.documentos === 6, r);
  checar(
    "processo repetido na planilha vira um só cartão com todos os documentos",
    conferirTodos([lin(1, "9/2026", "1", "1500"), lin(2, "9/2026", "2", "1510")], new Map()).length === 1,
  );
}
