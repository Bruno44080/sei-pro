/**
 * O que o painel pede a aba do SEI: o contexto (quem, onde, tema), a consulta de um processo e as ações que
 * escrevem (conferir o bloco, gerar o despacho, retificar ou cancelar um aviso, concluir o processo). So a aba tem a sessao do SEI; o painel fica com a planilha e o
 * confronto.
 *
 * As ações só rodam com o SEI logado na unidade publicadora: o despacho é dela, e o bloco também.
 */

import { abrirProcesso } from "@comum/pagina/abrir";
import { ErroRpc, type Tratador } from "@comum/ponte/rpc";
import { MAX_DESPACHOS, UNIDADE_PUBLICADORA_PADRAO } from "../modelo/constantes";
import { unidadeEhPublicadora } from "../modelo/despacho";
import type { PartesDespacho } from "../modelo/modeloDespacho";
import type { ContextoDoe, RespostaProcesso } from "../modelo/tipos";
import type { AcoesSei, BlocoConferido, ResultadoGeracao } from "./acoes";
import { consultarProcesso, type Leitor } from "./consulta";

export interface DepsExecutor {
  doc: Document;
  ctx: ContextoDoe;
  leitor: Leitor;
  acoes: AcoesSei;
}

const texto = (v: unknown): string => String(v ?? "").trim();

export function tratadoresDoe(d: DepsExecutor): Record<string, Tratador> {
  /** A unidade logada tem de ser a publicadora (o SEI grava em nome dela). */
  const naPublicadora = (publicadora: string) => {
    const sigla = d.ctx.unidade?.sigla ?? "";
    if (!unidadeEhPublicadora(publicadora, sigla))
      throw new ErroRpc(
        "UNIDADE_ERRADA",
        `O SEI está na unidade ${sigla || "(desconhecida)"}. Para esta ação, troque para a ${publicadora} na aba do SEI.`,
      );
  };
  /** Bloco e documentos de uma inclusão ou retirada (na publicadora, com os dois informados). */
  const noBloco = (args: unknown) => {
    const a = (args ?? {}) as { bloco?: unknown; documentos?: unknown; publicadora?: unknown };
    naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
    const bloco = texto(a.bloco).replace(/\D/g, "");
    const documentos = Array.isArray(a.documentos) ? a.documentos.map(texto).filter(Boolean) : [];
    if (!bloco || !documentos.length) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o bloco e os documentos.");
    return { bloco, documentos };
  };
  return {
    contexto: () => d.ctx,
    consultar: (args): Promise<RespostaProcesso> => {
      const a = (args ?? {}) as { processo?: unknown; publicadora?: unknown; documentos?: unknown; forcar?: unknown };
      const processo = texto(a.processo);
      if (!processo) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o numero do processo.");
      return consultarProcesso(d.leitor, processo, {
        publicadora: texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO,
        documentos: Array.isArray(a.documentos) ? a.documentos.map(String) : [],
        max: MAX_DESPACHOS,
        forcar: a.forcar === true,
      });
    },
    unidade: (args) => {
      const a = (args ?? {}) as { publicadora?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      return { sigla: d.ctx.unidade?.sigla ?? "" };
    },
    bloco: (args): Promise<BlocoConferido> => {
      const a = (args ?? {}) as { numero?: unknown; publicadora?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const numero = texto(a.numero).replace(/\D/g, "");
      if (!numero) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o número do bloco de assinatura.");
      return d.acoes.bloco(numero);
    },
    gerarDespacho: (args): Promise<ResultadoGeracao> => {
      const a = (args ?? {}) as { processo?: unknown; publicadora?: unknown; partes?: unknown; bloco?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const processo = texto(a.processo);
      const bloco = texto(a.bloco).replace(/\D/g, "");
      const partes = a.partes as PartesDespacho | undefined;
      if (!processo || !bloco) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o processo e o bloco de assinatura.");
      if (!partes?.edicoes?.length || !partes.edicoes.every((e) => e.atos?.length))
        throw new ErroRpc("ARGUMENTO_INVALIDO", "O despacho não tem atos publicados para anunciar.");
      return d.acoes.gerar({ processo, partes, bloco });
    },
    retificarAviso: (args) => {
      const a = (args ?? {}) as { numero?: unknown; publicadora?: unknown; partes?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const numero = texto(a.numero);
      const partes = a.partes as PartesDespacho | undefined;
      if (!numero) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o aviso a retificar.");
      if (!partes?.edicoes?.length || !partes.edicoes.every((e) => e.atos?.length))
        throw new ErroRpc("ARGUMENTO_INVALIDO", "O despacho não tem atos publicados para anunciar.");
      return d.acoes.retificar({ numero, partes });
    },
    cancelarAviso: (args) => {
      const a = (args ?? {}) as { numero?: unknown; publicadora?: unknown; motivo?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const numero = texto(a.numero);
      const motivo = texto(a.motivo);
      if (!numero || !motivo) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o aviso e o motivo do cancelamento.");
      return d.acoes.cancelar({ numero, motivo });
    },
    concluirProcesso: (args) => {
      const a = (args ?? {}) as { processo?: unknown; publicadora?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const processo = texto(a.processo);
      if (!processo) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o processo.");
      return d.acoes.concluir(processo);
    },
    itensDoBloco: (args) => {
      const a = (args ?? {}) as { numero?: unknown; publicadora?: unknown };
      naPublicadora(texto(a.publicadora) || UNIDADE_PUBLICADORA_PADRAO);
      const numero = texto(a.numero).replace(/\D/g, "");
      if (!numero) throw new ErroRpc("ARGUMENTO_INVALIDO", "Informe o número do bloco de assinatura.");
      return d.acoes.itensDoBloco(numero);
    },
    incluirNoBloco: (args) => {
      const p = noBloco(args);
      return d.acoes.incluirNoBloco(p);
    },
    retirarDoBloco: (args) => {
      const p = noBloco(args);
      return d.acoes.retirarDoBloco(p);
    },
    abrirProcesso: (args) => {
      const a = (args ?? {}) as { protocolo?: unknown; novaAba?: unknown };
      return abrirProcesso(d.doc, "", String(a.protocolo ?? ""), a.novaAba === true);
    },
  };
}
