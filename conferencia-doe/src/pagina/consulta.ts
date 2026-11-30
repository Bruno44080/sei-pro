/**
 * Consulta de um processo: abre a arvore (que ja diz onde o processo esta aberto e que marcadores tem), le os despachos de baixo para cima (ate o limite, ou ate todos os
 * documentos da planilha estarem pedidos e avisados) e classifica cada um. Roda na aba do SEI (so ela tem a sessao). O texto inteiro nunca sai daqui: o painel recebe a classe, as
 * citacoes e um trecho.
 *
 * As citacoes de documento so valem se o numero e de um documento da arvore deste processo (descarta numero de
 * processo, de telefone, de extrato de outro processo). Os titulos dos documentos citados e dos da planilha voltam
 * junto, para o painel dizer "Decreto 1813 (9748171)" e nao so o numero.
 */

import type { Arvore, DocumentoArvore } from "@nucleo/dominio/arvore";
import { lerConteudo } from "@nucleo/dominio/documento";
import { textoDoHtml } from "@nucleo/dominio/editor";
import { lerAtribuicaoDaPagina } from "@nucleo/dominio/painelProcesso";
import type { Sei } from "@nucleo/sei";
import { ehErroSei } from "@nucleo/sessao/erros";
import {
  citacoes,
  classificar,
  ehDespacho,
  limparHtml,
  normDoc,
  partesDoAviso,
  semAssinatura,
  trecho,
  unidadeEhPublicadora,
} from "../modelo/despacho";
import type { DespachoLido, RespostaProcesso } from "../modelo/tipos";

/** O que a consulta pede ao SEI; troca nas provas. */
export interface Leitor {
  /** `forcar`: ignora o cache da árvore (antes de uma escrita, vale o estado de agora). */
  arvore(processo: string, forcar?: boolean): Promise<Arvore>;
  /** Texto puro do documento; "" quando nao e documento editado no SEI (anexo). */
  texto(arvore: Arvore, documento: DocumentoArvore): Promise<string>;
  /**
   * Siglas das unidades em que o processo está aberto, pela mensagem que o SEI mostra sob o nome do processo
   * ("Processo aberto nas unidades: ..."): vale em qualquer unidade logada. [] = concluído em todas; null = a
   * mensagem não veio.
   */
  abertoEm(arvore: Arvore): string[] | null;
}

export function leitorDoSei(sei: Sei): Leitor {
  return {
    arvore: (processo, forcar) => sei.arvore(processo, { forcar: !!forcar }),
    async texto(arvore, documento) {
      if (documento.externo) return "";
      const c = await lerConteudo(sei, { arvore, documento });
      return c.forma === "html" ? textoDoHtml(limparHtml(c.html)) : "";
    },
    abertoEm(arvore) {
      const a = lerAtribuicaoDaPagina(arvore);
      if (!a.texto.trim()) return null;
      return [...new Set(a.linhas.map((l) => l.unidade).filter(Boolean))];
    },
  };
}

export interface OpcoesConsulta {
  /** Sigla da unidade publicadora (GOOF). */
  publicadora: string;
  /** Numeros SEI dos documentos da planilha neste processo (para devolver os titulos). */
  documentos: string[];
  max: number;
  /** Relê a árvore sem cache. */
  forcar?: boolean;
}

const vazia = (r: Partial<RespostaProcesso> & Pick<RespostaProcesso, "status">): RespostaProcesso => ({
  protocolo: "",
  despachos: [],
  totalDespachos: 0,
  titulos: {},
  truncado: false,
  ...r,
});

export async function consultarProcesso(leitor: Leitor, processo: string, o: OpcoesConsulta): Promise<RespostaProcesso> {
  let arvore: Arvore;
  try {
    arvore = await leitor.arvore(processo, o.forcar);
  } catch (e) {
    if (ehErroSei(e) && e.codigo === "SEI_NAO_ENCONTRADO") return vazia({ status: "nao-encontrado", mensagem: e.message });
    if (ehErroSei(e) && e.codigo === "SEI_SIGILOSO") return vazia({ status: "sigiloso", mensagem: e.message });
    return vazia({ status: "erro", mensagem: e instanceof Error ? e.message : String(e) });
  }
  if (arvore.nivel === "sigiloso") return vazia({ status: "sigiloso", protocolo: arvore.protocolo, mensagem: "Processo sigiloso." });

  const naArvore = new Map<string, DocumentoArvore>();
  for (const d of arvore.documentos) if (d.numero) naArvore.set(normDoc(d.numero), d);

  const todos = arvore.documentos.map((d, i) => ({ d, posicao: i + 1 })).filter((x) => !x.d.cancelado && ehDespacho(x.d.titulo));
  const debaixoParaCima = todos.reverse();
  const lidos: DespachoLido[] = [];
  const falhas: string[] = [];
  const citados = new Set<string>();
  // Parada antecipada: com todos os documentos da planilha já pedidos E avisados pela publicadora, o processo está
  // resolvido; os despachos mais antigos não mudam isso (é o caso comum na triagem de milhares de processos).
  const daPlanilha = o.documentos.map(normDoc).filter(Boolean);
  const pedidos = new Set<string>();
  const avisados = new Set<string>();
  let parouCedo = false;
  for (const { d, posicao } of debaixoParaCima.slice(0, o.max)) {
    const daPublicadora = unidadeEhPublicadora(o.publicadora, d.unidadeGeradora ?? "", d.titulo, d.assinaturas);
    let texto = "";
    try {
      texto = d.nivel === "sigiloso" ? "" : semAssinatura(await leitor.texto(arvore, d));
    } catch (e) {
      falhas.push(`${d.titulo}: ${e instanceof Error ? e.message : String(e)}`);
    }
    const classe = texto ? classificar(texto, daPublicadora, o.publicadora) : "outro";
    // No aviso, as citações valem só para a parte do que saiu; o que "será publicado oportunamente" vai à parte.
    const partes = classe === "aviso" ? partesDoAviso(texto) : { publicado: texto, pendente: "" };
    const c = citacoes(partes.publicado);
    const proprio = normDoc(d.numero);
    // So documentos que existem neste processo, e nunca o proprio despacho.
    const doProcesso = (ns: string[]) => ns.filter((n) => n !== proprio && naArvore.has(n));
    const documentos = doProcesso(c.documentos);
    const pendentes = partes.pendente ? doProcesso(citacoes(partes.pendente).documentos) : [];
    if (classe !== "outro") for (const n of [...documentos, ...pendentes]) citados.add(n);
    lidos.push({
      id: d.id,
      numero: d.numero,
      titulo: d.titulo,
      unidade: d.unidadeGeradora ?? "",
      daPublicadora,
      classe,
      assinado: d.assinado,
      trecho: d.nivel === "sigiloso" ? "(despacho sigiloso)" : texto ? trecho(texto) : "(sem texto lido)",
      edicoes: c.edicoes,
      datas: c.datas,
      documentos,
      ...(pendentes.length ? { pendentes } : {}),
      posicao,
    });
    for (const n of documentos) (classe === "aviso" ? avisados : classe === "solicitacao" ? pedidos : null)?.add(n);
    if (daPlanilha.length && daPlanilha.every((n) => pedidos.has(n) && avisados.has(n))) {
      parouCedo = true;
      break;
    }
  }
  const titulos: Record<string, string> = {};
  const ids: Record<string, string> = {};
  for (const n of [...o.documentos.map(normDoc), ...citados]) {
    const d = naArvore.get(n);
    if (!d) continue;
    titulos[n] = d.titulo;
    if (d.id) ids[n] = d.id;
  }
  let abertoEm: string[] | null = null;
  try {
    abertoEm = leitor.abertoEm(arvore);
  } catch {
    abertoEm = null;
  }
  const r = vazia({
    status: "ok",
    protocolo: arvore.protocolo,
    idProcedimento: arvore.idProcedimento,
    abertoEm,
    marcadores: arvore.marcadores ?? [],
    ids,
    despachos: lidos,
    totalDespachos: todos.length,
    titulos,
    truncado: !parouCedo && todos.length > lidos.length,
  });
  if (falhas.length && !lidos.some((l) => l.classe !== "outro")) r.mensagem = `Nao foi possivel ler: ${falhas.join("; ")}`;
  return r;
}
