/**
 * O confronto, processo a processo. De um lado a planilha (os documentos que saíram no Diário Oficial, a verdade),
 * do outro os despachos do processo. Cada processo cai numa situação, e cada situação tem uma ação; o objetivo é
 * que todos terminem resolvidos (aviso correto, assinado, e o processo fora da unidade publicadora):
 *
 *   pendencia   publicado sem solicitação no processo, ou o mesmo documento em mais de uma edição (possível
 *               republicação): alguém precisa olhar;
 *   corrigir    o aviso da GOOF diverge da planilha, deixou ato da mesma edição de fora ou não lista os atos:
 *               sem assinatura, retifica; assinado, cancela e gera outro;
 *   falta       o pedido cita documento que não está na planilha: publicado sem constar, ou faltou publicar?
 *   gerar       publicado e solicitado, sem aviso (completo), com atos novos depois de um aviso (complementar),
 *               ou com atos ainda por sair (parcial);
 *   assinatura  o aviso está certo, falta assinar;
 *   aguardando  tudo avisado, mas o processo tem o marcador de inserção (a GOOF espera a edição);
 *   concluir    tudo certo e assinado, o processo segue aberto na GOOF (mesmo com ato ainda por sair, já anunciado
 *               num aviso parcial ou pedido para outro dia: a ação diz qual);
 *   resolvido   tudo certo e assinado, o processo já não está aberto na GOOF.
 *
 * A primeira situação que couber vale (nessa ordem). Um documento pedido que um aviso da GOOF já deu como publicado
 * sem estar na planilha saiu em outro dia: não é falta.
 */

import { ehDespacho, normalizarTexto, normDoc, unidadeEhPublicadora } from "./despacho";
import { dataBR } from "./planilha";
import type {
  Aba,
  Conferencia,
  Correcao,
  DespachoLido,
  DocConferido,
  DocNaoPublicado,
  Estado,
  LinhaDiario,
  MotivoEspera,
  PlanoDespacho,
  RespostaProcesso,
  SituacaoAviso,
} from "./tipos";

/** As datas de publicação que a planilha cobre (AAAA-MM-DD). A planilha é a verdade: fora dela, não se sabe. */
export interface Periodo {
  inicio: string;
  fim: string;
}

export function periodoDa(linhas: readonly LinhaDiario[]): Periodo | null {
  const datas = linhas
    .map((l) => l.publicacao)
    .filter(Boolean)
    .sort();
  return datas.length ? { inicio: datas[0], fim: datas[datas.length - 1] } : null;
}

const noPeriodo = (data: string, p: Periodo): boolean => data >= p.inicio && data <= p.fim;
const textoPeriodo = (p: Periodo): string => (p.inicio === p.fim ? dataBR(p.inicio) : `${dataBR(p.inicio)} a ${dataBR(p.fim)}`);
const nome = (d: { titulo: string; numero: string }) => `${d.titulo} (${d.numero})`;
const nomeDoc = (titulo: string | undefined, numero: string) => (titulo ? `${titulo} (${numero})` : numero);

export interface OpcoesConferencia {
  /** As datas que a planilha inteira cobre (separa "faltou" de "pedido para outro dia"). */
  periodo: Periodo | null;
  /** Sigla da unidade publicadora. */
  publicadora: string;
  /** Nome (ou parte do nome) do marcador que a GOOF põe ao inserir a matéria no arquivo do Diário. */
  marcador: string;
}

export const ABA_DO_ESTADO: Record<Estado, Aba> = {
  concluir: "concluir",
  resolvido: "resolvidos",
  assinatura: "aguardando",
  gerar: "gerar",
  corrigir: "corrigir",
  falta: "falta",
  pendencia: "pendencias",
  aguardando: "aguardando",
  "nao-encontrado": "nao-lidos",
  sigiloso: "nao-lidos",
  erro: "nao-lidos",
  "nao-consultado": "nao-lidos",
};

/** Ordem das abas: o que tem ação primeiro. */
/**
 * Ordem das abas, em três linhas no painel: o fluxo (gerar, aguardando, concluir), o que pede análise (pendências,
 * falta documento, corrigir aviso, não lidos) e o êxito (resolvidos).
 */
export const ORDEM_ABAS: Aba[] = ["gerar", "aguardando", "concluir", "pendencias", "falta", "corrigir", "nao-lidos", "resolvidos"];
export const LINHAS_ABAS: Aba[][] = [["gerar", "aguardando", "concluir"], ["pendencias", "falta", "corrigir", "nao-lidos"], ["resolvidos"]];

export const ROTULO_ABA: Record<Aba, string> = {
  concluir: "Concluir",
  gerar: "Gerar despacho",
  corrigir: "Corrigir aviso",
  falta: "Falta documento",
  pendencias: "Pendências",
  aguardando: "Aguardando",
  resolvidos: "Resolvidos",
  "nao-lidos": "Não lidos",
};

/** O que cada aba quer dizer (e o que se faz com ela). */
export const EXPLICA_ABA: Record<Aba, string> = {
  concluir: "Aviso correto e assinado, processo ainda aberto na unidade publicadora: concluir o processo lá.",
  gerar: "Publicado e solicitado, sem aviso: gerar o despacho pelo modelo e incluir no bloco de assinatura.",
  corrigir: "O aviso diverge da planilha ou deixou ato de fora: sem assinatura, retificar; assinado, cancelar e gerar outro.",
  falta: "O pedido cita documento que não está na planilha: verifique se foi publicado sem constar ou se faltou publicar.",
  pendencias:
    "Publicado sem solicitação no processo, ou o mesmo documento em mais de uma edição (possível republicação): precisa de análise.",
  aguardando:
    "Aviso esperando a assinatura (no bloco), ou matéria com o marcador de inserção esperando a edição. Assinado o aviso, o processo vai para Concluir.",
  resolvidos: "Aviso correto e assinado, processo fora da unidade publicadora: nada a fazer.",
  "nao-lidos": "Não foi possível ler o processo (erro, sigiloso, não encontrado) ou ainda não foi conferido.",
};

export const ROTULO_ESTADO: Record<Estado, string> = {
  concluir: "Pronto para concluir na unidade publicadora",
  resolvido: "Resolvido",
  assinatura: "Aviso aguardando assinatura",
  gerar: "Gerar o despacho de publicação",
  corrigir: "Aviso da unidade publicadora a corrigir",
  falta: "Documento solicitado ausente da planilha",
  pendencia: "Pendência para análise",
  aguardando: "Aguardando publicação",
  "nao-encontrado": "Processo não encontrado no SEI",
  sigiloso: "Processo ou despacho sigiloso",
  erro: "Erro ao consultar o processo",
  "nao-consultado": "Ainda não conferido",
};

/**
 * Confere um processo: `linhas` são as da planilha (todas as edições) e `resposta` a leitura feita na aba do SEI.
 */
export function conferirProcesso(
  linhas: LinhaDiario[],
  resposta: RespostaProcesso | undefined,
  opcoes: Partial<OpcoesConferencia> = {},
): Conferencia {
  const o: OpcoesConferencia = {
    periodo: opcoes.periodo === undefined ? periodoDa(linhas) : opcoes.periodo,
    publicadora: opcoes.publicadora || "GOOF",
    marcador: opcoes.marcador?.trim() ?? "",
  };
  const sigla = o.publicadora;
  const base = { processo: linhas[0].processo, chaveProcesso: linhas[0].chaveProcesso, naoPublicados: [], despachos: [] as DespachoLido[] };
  const semLeitura = (estado: Estado, detalhe?: string): Conferencia => ({
    ...base,
    estado,
    aba: ABA_DO_ESTADO[estado],
    acao: estado === "nao-consultado" ? "Conferir." : "Abrir o processo e conferir manualmente.",
    abertoEm: null,
    abertoNaPublicadora: null,
    detalhe,
    avisos: [],
    documentos: linhas.map((linha) => ({ linha, situacao: "sem-solicitacao", aviso: "sem-aviso", semaforo: "cinza", avisos: [] })),
  });
  if (!resposta) return semLeitura("nao-consultado");
  if (resposta.status === "nao-encontrado") return semLeitura("nao-encontrado", resposta.mensagem);
  if (resposta.status === "sigiloso") return semLeitura("sigiloso", resposta.mensagem);
  if (resposta.status === "erro") return semLeitura("erro", resposta.mensagem);

  const titulos = resposta.titulos;
  const ids = resposta.ids ?? {};
  // Citar outro despacho ("conforme Despacho 9747000") não é pedir a publicação dele.
  const ehAto = (n: string) => !ehDespacho(titulos[n] ?? "");
  // De baixo para cima, como chegam: a solicitação/aviso mais recente de um documento vem primeiro.
  const solicitacoes = resposta.despachos.filter((d) => d.classe === "solicitacao");
  const avisosP = resposta.despachos.filter((d) => d.classe === "aviso");
  const comLista = avisosP.filter((d) => d.documentos.some(ehAto));
  const semLista = avisosP.filter((d) => !d.documentos.some(ehAto));
  const avisos: string[] = [];

  const mesmaEdicao = (a: DespachoLido, l: LinhaDiario) => {
    const ed = l.edicao.replace(/\D/g, "");
    return (!!ed && a.edicoes.includes(ed)) || (!!l.publicacao && a.datas.includes(l.publicacao));
  };

  // O mesmo documento em mais de uma edição (as planilhas se somam): erro de publicação e republicação, ou erro na
  // planilha. Quem decide é a pessoa.
  const porDoc = new Map<string, LinhaDiario[]>();
  for (const l of linhas) porDoc.set(normDoc(l.documento), [...(porDoc.get(normDoc(l.documento)) ?? []), l]);
  const qualEdicao = (l: LinhaDiario) => l.edicao.replace(/\D/g, "") || l.publicacao;
  const republicados = new Map<string, LinhaDiario[]>();
  for (const [n, ls] of porDoc) if (new Set(ls.map(qualEdicao)).size > 1) republicados.set(n, ls);
  const textoEdicao = (l: LinhaDiario) =>
    [l.edicao ? `edição ${l.edicao}` : "", l.publicacao ? dataBR(l.publicacao) : ""].filter(Boolean).join(" de ");

  const documentos: DocConferido[] = linhas.map((linha) => {
    const n = normDoc(linha.documento);
    const repub = republicados.get(n);
    const sol = solicitacoes.find((d) => d.documentos.includes(n));
    const doAviso = avisosP.find((d) => d.documentos.includes(n));
    const aviso: SituacaoAviso = !avisosP.length ? "sem-aviso" : doAviso ? "avisado" : "nao-avisado";
    const obs: string[] = [];
    const titulo = titulos[n];
    const edicao = linha.edicao.replace(/\D/g, "");
    if (!titulo) obs.push("O documento não está na árvore deste processo.");
    // O pedido pode ter saído em outro dia: observação. A planilha manda.
    if (sol?.datas.length && linha.publicacao && !sol.datas.includes(linha.publicacao))
      obs.push(`A solicitação pedia a publicação em ${sol.datas.map(dataBR).join(", ")}; saiu em ${dataBR(linha.publicacao)} (planilha).`);
    // O aviso da GOOF tem de dizer a verdade da planilha: edição ou data diferente é aviso a corrigir.
    let divergente = false;
    if (doAviso?.edicoes.length && edicao && !doAviso.edicoes.includes(edicao)) {
      obs.push(`O aviso da ${sigla} cita a edição ${doAviso.edicoes.join(", ")}; pela planilha é a ${linha.edicao}.`);
      divergente = true;
    }
    if (doAviso?.datas.length && linha.publicacao && !doAviso.datas.includes(linha.publicacao)) {
      obs.push(`O aviso da ${sigla} cita ${doAviso.datas.map(dataBR).join(", ")}; pela planilha é ${dataBR(linha.publicacao)}.`);
      divergente = true;
    }
    // Fora de um aviso da mesma edição: a estagiária esqueceu o ato. De outra edição: saiu depois, é complemento.
    const omissor = !doAviso ? comLista.find((a) => mesmaEdicao(a, linha)) : undefined;
    if (omissor) obs.push(`O aviso ${nome(omissor)} é da mesma edição e deixou este ato de fora.`);
    if (!doAviso && semLista.length) obs.push(`O aviso da ${sigla} não lista os atos: não dá para saber se este entrou.`);
    if (repub)
      obs.push(
        `Está na base em mais de uma edição (${repub.map(textoEdicao).join("; ")}): erro de publicação e republicação, ou erro na planilha?`,
      );
    const vermelho = !sol || divergente || !!omissor || !!repub;
    return {
      linha,
      titulo,
      ...(ids[n] ? { id: ids[n] } : {}),
      situacao: sol ? "solicitado" : "sem-solicitacao",
      solicitacao: sol,
      aviso,
      ...(doAviso ? { avisoDoc: doAviso } : {}),
      ...(divergente ? { divergente } : {}),
      ...(omissor ? { omitido: true } : {}),
      ...(repub ? { republicado: true } : {}),
      semaforo: vermelho ? "vermelho" : obs.length ? "amarelo" : "verde",
      avisos: obs,
    };
  });

  // Pedidos de publicação para documentos que não estão na planilha.
  const daPlanilha = new Set(linhas.map((l) => normDoc(l.documento)));
  const jaAvisados = new Set(avisosP.flatMap((d) => d.documentos));
  const anunciados = new Map<string, DespachoLido>();
  for (const a of avisosP) for (const n of a.pendentes ?? []) if (!anunciados.has(n)) anunciados.set(n, a);
  const alvo = normalizarTexto(o.marcador);
  const marcado = !!alvo && (resposta.marcadores ?? []).some((m) => normalizarTexto(m).includes(alvo));
  const naoPublicados: DocNaoPublicado[] = [];
  const vistos = new Set<string>();
  for (const sol of solicitacoes) {
    for (const n of sol.documentos) {
      if (daPlanilha.has(n) || vistos.has(n) || jaAvisados.has(n) || !ehAto(n)) continue;
      vistos.add(n);
      const p = o.periodo;
      const foraDoPeriodo = !!p && sol.datas.length > 0 && sol.datas.every((d) => !noPeriodo(d, p));
      const parcial = anunciados.get(n);
      const motivo: MotivoEspera | undefined = parcial ? "parcial" : foraDoPeriodo ? "periodo" : marcado ? "marcador" : undefined;
      const obs: string[] = [];
      if (parcial) obs.push(`Já anunciado como "a publicar" no aviso ${nome(parcial)}: aguardando a publicação.`);
      else if (foraDoPeriodo && p)
        obs.push(
          `Pedido para ${sol.datas.map(dataBR).join(", ")}, fora do período da planilha (${textoPeriodo(p)}): aguardando publicação.`,
        );
      else if (marcado) obs.push(`O processo tem o marcador "${o.marcador}": inserido no Diário, aguardando a edição.`);
      naoPublicados.push({
        documento: n,
        titulo: titulos[n],
        ...(ids[n] ? { id: ids[n] } : {}),
        solicitacao: sol,
        semaforo: motivo ? "amarelo" : "vermelho",
        aguardando: !!motivo,
        ...(motivo ? { motivo } : {}),
        avisos: obs,
      });
    }
  }

  for (const sol of solicitacoes.filter((d) => !d.documentos.some(ehAto)))
    avisos.push(`${nome(sol)} pede publicação sem citar o número de nenhum documento: confira manualmente.`);
  if (resposta.truncado)
    avisos.push(`O processo tem ${resposta.totalDespachos} despachos; só os ${resposta.despachos.length} mais recentes foram lidos.`);

  const abertoEm = resposta.abertoEm ?? null;
  const abertoNaPublicadora = abertoEm === null ? null : abertoEm.some((u) => unidadeEhPublicadora(sigla, u));
  if (abertoEm === null) avisos.push(`Não foi possível ler em que unidades o processo está aberto.`);

  const semSolicitacao = documentos.filter((d) => d.situacao === "sem-solicitacao");
  const divergentes = documentos.filter((d) => d.divergente);
  const omitidos = documentos.filter((d) => d.omitido);
  const semListaRelevante = semLista.length > 0 && documentos.some((d) => d.aviso !== "avisado");
  const faltam = naoPublicados.filter((d) => !d.aguardando);
  const esperando = naoPublicados.filter((d) => d.aguardando);
  const aDespachar = documentos.filter((d) => d.aviso !== "avisado");
  // O aviso mais recente da GOOF, se ainda sem assinatura: melhor acrescentar nele do que gerar outro.
  const ultimoAviso = avisosP[0];
  const avisoAberto = ultimoAviso && ultimoAviso.assinado === false ? ultimoAviso : undefined;
  const usados = new Set<DespachoLido>([...documentos.flatMap((d) => (d.avisoDoc ? [d.avisoDoc] : [])), ...anunciados.values()]);
  const semAssinatura = [...usados].filter((a) => a.assinado === false);

  const pedidosDe = (docs: Array<{ solicitacao?: DespachoLido }>) => [
    ...new Set(docs.flatMap((d) => (d.solicitacao ? [d.solicitacao] : []))),
  ];
  // Os que vão no despacho como "a publicar": aguardando e ainda não anunciados num aviso parcial.
  const pendentesNovos = esperando.filter((d) => d.motivo !== "parcial");
  const plano = (atos: DocConferido[]): PlanoDespacho => ({
    modo: pendentesNovos.length ? "parcial" : comLista.length ? "complementar" : "completo",
    atos,
    pendentes: pendentesNovos,
    pedidos: pedidosDe([...atos, ...pendentesNovos]),
  });

  let estado: Estado;
  let correcao: Correcao | undefined;
  let despacho: PlanoDespacho | undefined;
  const pendencias: string[] = [];
  if (semSolicitacao.length || republicados.size) {
    estado = "pendencia";
    if (semSolicitacao.length) pendencias.push(`${semSolicitacao.length} publicado(s) sem solicitação`);
    if (republicados.size) pendencias.push(`${republicados.size} documento(s) em mais de uma edição (possível republicação)`);
  } else if (divergentes.length || omitidos.length || semListaRelevante || (aDespachar.length && avisoAberto)) {
    estado = "corrigir";
    const alvoCorrecao =
      divergentes[0]?.avisoDoc ??
      (omitidos.length ? comLista.find((a) => omitidos.some((d) => mesmaEdicao(a, d.linha))) : undefined) ??
      (semListaRelevante ? semLista[0] : undefined) ??
      avisoAberto ??
      avisosP[0];
    const motivos: string[] = [];
    if (divergentes.length) motivos.push(`edição ou data diferente da planilha em ${divergentes.length} ato(s)`);
    if (omitidos.length) motivos.push(`${omitidos.length} ato(s) da mesma edição ficaram de fora`);
    if (semListaRelevante) motivos.push("o aviso não lista os atos");
    if (!motivos.length && avisoAberto)
      motivos.push(`${aDespachar.length} ato(s) publicado(s) a acrescentar no aviso ainda sem assinatura`);
    correcao = { modo: alvoCorrecao.assinado === false ? "retificar" : "cancelar", aviso: alvoCorrecao, motivos };
    // O texto correto: todos os atos da planilha (mais os que ainda vão sair).
    despacho = { ...plano(documentos), modo: pendentesNovos.length ? "parcial" : "completo" };
    pendencias.push(...motivos);
  } else if (faltam.length) {
    estado = "falta";
    pendencias.push(`${faltam.length} solicitado(s) e ausente(s) da planilha`);
    // O despacho que sairia se a resposta for "não publicado": parcial com os que faltam.
    despacho = aDespachar.length ? { ...plano(aDespachar), modo: "parcial", pendentes: [...pendentesNovos, ...faltam] } : undefined;
  } else if (aDespachar.length) {
    estado = "gerar";
    despacho = plano(aDespachar);
  } else if (semAssinatura.length) estado = "assinatura";
  // Aviso assinado: o processo vai para Concluir, mesmo com ato ainda por sair (o aviso já disse "a publicar", ou foi
  // pedido para outro dia). Só o marcador de inserção segura em Aguardando: a própria GOOF diz que ainda trabalha nele.
  else if (esperando.some((d) => d.motivo === "marcador") || (esperando.length && !usados.size)) estado = "aguardando";
  else estado = abertoNaPublicadora === false ? "resolvido" : "concluir";

  const listaFaltam = faltam.map((d) => nomeDoc(d.titulo, d.documento)).join(", ");
  const naPublicadora = abertoNaPublicadora === false ? ` O processo não está aberto na ${sigla}.` : "";
  const acao: Record<Estado, string> = {
    pendencia: semSolicitacao.length
      ? "Analisar: há ato publicado sem solicitação no processo."
      : "Analisar: o mesmo documento aparece em mais de uma edição. Confira se houve republicação.",
    corrigir: correcao
      ? correcao.modo === "retificar"
        ? `Retificar o ${nome(correcao.aviso)}, ainda sem assinatura.`
        : `Cancelar o ${nome(correcao.aviso)}, já assinado, e gerar um novo despacho.`
      : "Corrigir o aviso.",
    falta: `Verificar ${listaFaltam}: se saiu sem constar na planilha, informe a edição e gere o despacho; se não saiu, gere o despacho parcial.`,
    gerar:
      despacho?.modo === "parcial"
        ? `Gerar despacho parcial (publicados e a publicar) e incluir no bloco de assinatura.${naPublicadora}`
        : despacho?.modo === "complementar"
          ? `Gerar despacho complementar com os atos publicados depois do aviso e incluir no bloco.${naPublicadora}`
          : `Gerar o despacho de publicação e incluir no bloco de assinatura.${naPublicadora}`,
    assinatura: `Aguardar a assinatura de ${semAssinatura.map(nome).join(", ")}; depois, concluir.`,
    aguardando: `Aguardar a publicação de ${esperando.map((d) => nomeDoc(d.titulo, d.documento)).join(", ")}.`,
    concluir: `Concluir o processo na ${sigla}.${
      esperando.length ? ` Ainda por sair: ${esperando.map((d) => nomeDoc(d.titulo, d.documento)).join(", ")}.` : ""
    }`,
    resolvido: "Nada a fazer.",
    "nao-encontrado": "",
    sigiloso: "",
    erro: "",
    "nao-consultado": "",
  };

  return {
    ...base,
    estado,
    aba: ABA_DO_ESTADO[estado],
    acao: acao[estado],
    ...(resposta.idProcedimento ? { idProcedimento: resposta.idProcedimento } : {}),
    abertoEm,
    abertoNaPublicadora,
    documentos,
    naoPublicados,
    despachos: [...solicitacoes, ...avisosP].sort((a, b) => b.posicao - a.posicao),
    avisosEmUso: [...usados],
    ...(despacho ? { despacho } : {}),
    ...(correcao ? { correcao } : {}),
    avisos,
    detalhe: pendencias.join("; ") || undefined,
  };
}

/** Confere todos os processos da planilha, na ordem em que aparecem. `respostas` é indexado por `chaveProcesso`. */
export function conferirTodos(
  linhas: LinhaDiario[],
  respostas: ReadonlyMap<string, RespostaProcesso>,
  opcoes: Partial<Omit<OpcoesConferencia, "periodo">> = {},
): Conferencia[] {
  const periodo = periodoDa(linhas);
  const porProcesso = new Map<string, LinhaDiario[]>();
  for (const l of linhas) porProcesso.set(l.chaveProcesso, [...(porProcesso.get(l.chaveProcesso) ?? []), l]);
  return [...porProcesso].map(([chave, doProcesso]) => conferirProcesso(doProcesso, respostas.get(chave), { ...opcoes, periodo }));
}

export interface ResumoConferencia {
  processos: number;
  documentos: number;
  porEstado: Record<Estado, number>;
  porAba: Record<Aba, number>;
}

export function resumir(conf: readonly Conferencia[]): ResumoConferencia {
  const porEstado = Object.fromEntries(Object.keys(ABA_DO_ESTADO).map((e) => [e, 0])) as Record<Estado, number>;
  const porAba = Object.fromEntries(ORDEM_ABAS.map((a) => [a, 0])) as Record<Aba, number>;
  for (const c of conf) {
    porEstado[c.estado]++;
    porAba[c.aba]++;
  }
  return { processos: conf.length, documentos: conf.reduce((n, c) => n + c.documentos.length, 0), porEstado, porAba };
}
