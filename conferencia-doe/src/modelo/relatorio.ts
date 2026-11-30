/**
 * A planilha de controle (.xlsx): as mesmas abas do painel (uma por situação), mais o resumo e todos os documentos.
 * Pura: recebe as conferências, devolve as abas (o `xlsxEscrita` transforma em bytes).
 */

import { ORDEM_ABAS, ROTULO_ABA, ROTULO_ESTADO, resumir } from "./confronto";
import { partesDoPlano, textoDoDespacho } from "./modeloDespacho";
import { dataBR } from "./planilha";
import type { Aba as AbaPainel, Conferencia, DocConferido, Semaforo } from "./tipos";
import type { Aba, Celula } from "./xlsxEscrita";

export interface DadosRelatorio {
  conferencias: Conferencia[];
  publicadora: string;
  nomePlanilha: string;
  geradoEm: Date;
}

const unicos = (xs: string[]): string[] => [...new Set(xs.filter(Boolean))];
const edicoes = (c: Conferencia) => unicos(c.documentos.map((d) => d.linha.edicao)).join(", ");
const datas = (c: Conferencia) => unicos(c.documentos.map((d) => dataBR(d.linha.publicacao))).join(", ");
const nomeDoc = (titulo: string | undefined, numero: string) => (titulo ? `${titulo} (${numero})` : numero);
const nome = (d: { titulo: string; numero: string }) => `${d.titulo} (${d.numero})`;
const COR: Record<Semaforo, string> = { verde: "Verde", amarelo: "Amarelo", vermelho: "Vermelho", cinza: "Cinza" };
const SIM_NAO = (b: boolean | null) => (b === null ? "?" : b ? "Sim" : "Não");
const dataHora = (d: Date) =>
  `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
const avisosDa = (c: Conferencia) => c.despachos.filter((d) => d.classe === "aviso");
const textoDe = (c: Conferencia) => (c.despacho ? textoDoDespacho(partesDoPlano(c.despacho)) : "");
const MODO: Record<string, string> = { completo: "Completo", complementar: "Complementar", parcial: "Parcial" };

/** O problema de um documento da aba Pendências, em uma frase. */
function problema(d: DocConferido): string {
  if (d.situacao === "sem-solicitacao") return "Publicado sem solicitação no processo";
  return "Conferir";
}

export function montarRelatorio(r: DadosRelatorio): Aba[] {
  const sigla = r.publicadora;
  const conf = r.conferencias;
  const na = (a: AbaPainel) => conf.filter((c) => c.aba === a);

  const documentos: Celula[][] = [];
  for (const c of conf) {
    const lido = c.aba !== "nao-lidos";
    for (const d of c.documentos) {
      const l = d.linha;
      documentos.push([
        c.processo,
        l.documento,
        d.titulo ?? "",
        l.edicao,
        dataBR(l.publicacao),
        COR[d.semaforo],
        "Sim",
        !lido ? "" : d.situacao === "solicitado" ? "Sim" : "Não",
        !lido ? "" : d.aviso === "avisado" ? "Sim" : d.aviso === "nao-avisado" ? "Não" : "Sem aviso",
        ROTULO_ABA[c.aba],
        d.avisos.join("\n"),
      ]);
    }
    for (const n of c.naoPublicados)
      documentos.push([
        c.processo,
        n.documento,
        n.titulo ?? "",
        "",
        "",
        COR[n.semaforo],
        "Não",
        "Sim",
        "",
        ROTULO_ABA[c.aba],
        n.avisos.join("\n"),
      ]);
  }

  const res = resumir(conf);
  const resumo: Celula[][] = [
    ...ORDEM_ABAS.map((a) => [ROTULO_ABA[a], res.porAba[a]] as Celula[]),
    ["", ""],
    ["Processos", res.processos],
    ["Documentos", res.documentos],
    ["Planilha do Diário", r.nomePlanilha],
    ["Unidade publicadora", sigla],
    ["Gerado em", dataHora(r.geradoEm)],
  ];

  const pendencias: Celula[][] = [];
  for (const c of na("pendencias")) {
    for (const d of c.documentos.filter((x) => x.semaforo === "vermelho"))
      pendencias.push([
        c.processo,
        d.linha.documento,
        d.titulo ?? "",
        d.linha.edicao,
        dataBR(d.linha.publicacao),
        problema(d),
        d.avisos.join("\n"),
      ]);
    for (const a of c.avisos) pendencias.push([c.processo, "", "", "", "", "Observação", a]);
  }

  const falta: Celula[][] = [];
  for (const c of na("falta"))
    for (const n of c.naoPublicados.filter((x) => !x.aguardando))
      falta.push([
        c.processo,
        n.documento,
        n.titulo ?? "",
        nome(n.solicitacao),
        n.solicitacao.datas.map(dataBR).join(", "),
        c.documentos.map((d) => nomeDoc(d.titulo, d.linha.documento)).join("\n"),
        textoDe(c),
      ]);

  const aguardando: Celula[][] = na("aguardando").map((c) => [
    c.processo,
    ROTULO_ESTADO[c.estado],
    c.acao,
    [...c.naoPublicados.filter((n) => n.aguardando).flatMap((n) => n.avisos)].join("\n"),
  ]);

  return [
    { nome: "Resumo", cabecalho: ["Situação", "Processos"], linhas: resumo },
    {
      nome: ROTULO_ABA.concluir,
      cabecalho: ["Processo", "Documentos", "Edição", "Publicação", `Despacho da ${sigla}`, "Aberto em"],
      linhas: na("concluir").map((c) => [
        c.processo,
        c.documentos.length,
        edicoes(c),
        datas(c),
        avisosDa(c).map(nome).join("\n"),
        (c.abertoEm ?? []).join(", "),
      ]),
    },
    {
      nome: ROTULO_ABA.gerar,
      cabecalho: ["Processo", "Tipo", "Edição", "Publicação", "Pedido(s)", `Aberto na ${sigla}`, "Texto do despacho", "Observações"],
      linhas: na("gerar").map((c) => [
        c.processo,
        MODO[c.despacho?.modo ?? "completo"],
        edicoes(c),
        datas(c),
        (c.despacho?.pedidos ?? []).map(nome).join("\n"),
        SIM_NAO(c.abertoNaPublicadora),
        textoDe(c),
        [...c.documentos.flatMap((d) => d.avisos), ...c.avisos].join("\n"),
      ]),
    },
    {
      nome: ROTULO_ABA.corrigir,
      cabecalho: ["Processo", "Aviso", "Assinado", "Ação", "Motivos", "Texto correto", "Observações"],
      linhas: na("corrigir").map((c) => [
        c.processo,
        c.correcao ? nome(c.correcao.aviso) : "",
        c.correcao ? SIM_NAO(c.correcao.aviso.assinado !== false) : "",
        c.correcao?.modo === "retificar" ? "Retificar" : "Cancelar e gerar novo",
        (c.correcao?.motivos ?? []).join("\n"),
        textoDe(c),
        c.documentos.flatMap((d) => d.avisos).join("\n"),
      ]),
    },
    {
      nome: ROTULO_ABA.falta,
      cabecalho: [
        "Processo",
        "Documento",
        "Título",
        "Pedido em",
        "Pedido para",
        "Publicados no processo",
        "Despacho parcial (se não saiu)",
      ],
      linhas: falta,
    },
    {
      nome: ROTULO_ABA.pendencias,
      cabecalho: ["Processo", "Documento", "Título", "Edição", "Publicação", "Problema", "Observações"],
      linhas: pendencias,
    },
    { nome: ROTULO_ABA.aguardando, cabecalho: ["Processo", "Situação", "Ação", "Detalhe"], linhas: aguardando },
    {
      nome: ROTULO_ABA.resolvidos,
      cabecalho: ["Processo", "Documentos", "Edição", "Publicação", `Despacho da ${sigla}`],
      linhas: na("resolvidos").map((c) => [c.processo, c.documentos.length, edicoes(c), datas(c), avisosDa(c).map(nome).join("\n")]),
    },
    {
      nome: ROTULO_ABA["nao-lidos"],
      cabecalho: ["Processo", "Situação", "Detalhe"],
      linhas: na("nao-lidos").map((c) => [c.processo, ROTULO_ESTADO[c.estado], c.detalhe ?? ""]),
    },
    {
      nome: "Documentos",
      cabecalho: [
        "Processo",
        "Documento",
        "Título",
        "Edição",
        "Publicação",
        "Semáforo",
        "Publicado",
        "Solicitado",
        `Aviso da ${sigla}`,
        "Situação do processo",
        "Observações",
      ],
      linhas: documentos,
    },
  ];
}
