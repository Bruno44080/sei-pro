/**
 * As ações que escrevem no SEI (rodam na aba do SEI, que tem a sessão): gerar o despacho de publicação e
 * incluí-lo no bloco de assinatura, retificar um aviso ainda sem assinatura, cancelar um aviso assinado (depois de
 * gerado o que o substitui) e concluir o processo na unidade.
 *
 * A geração tem etapas e pode parar no meio (o SEI cai, a sessão expira): criado o documento, ele existe, e repetir
 * criaria outro. Por isso, depois do cadastro nada lança: o resultado diz até onde chegou (`etapa`) e o número do
 * documento, para o painel registrar e impedir um segundo despacho no mesmo processo.
 */

import { cancelarDocumento } from "@nucleo/dominio/acoesDocumento";
import { acharBloco, conteudoDoBloco, incluirNoBloco, retirarDoBloco } from "@nucleo/dominio/blocos";
import { criarDocumento, type DocumentoLocalizado, localizarDocumento } from "@nucleo/dominio/documento";
import { editarSecoes, type SecaoEditor } from "@nucleo/dominio/editor";
import { concluirProcesso } from "@nucleo/dominio/processo";
import type { Sei } from "@nucleo/sei";
import { ErroSei } from "@nucleo/sessao/erros";
import { classesDoEditor, htmlDoDespacho, type PartesDespacho } from "../modelo/modeloDespacho";

/** O bloco de assinatura, como o painel mostra na prévia. */
export interface BlocoConferido {
  numero: string;
  estado: string;
  descricao: string;
  geradora: string;
}

export interface PedidoGeracao {
  processo: string;
  partes: PartesDespacho;
  bloco: string;
  /** Tipo do documento a criar (padrão "Despacho"). */
  tipo?: string;
}

/** Até onde a geração chegou. */
export type EtapaGeracao = "criado" | "escrito" | "no-bloco";

export interface ResultadoGeracao {
  etapa: EtapaGeracao;
  numero: string;
  idDocumento: string;
  /** O que falhou depois do cadastro (o documento existe). */
  erro?: string;
}

/** O que a geração pede ao SEI; troca nas provas. */
export interface AcoesSei {
  bloco(numero: string): Promise<BlocoConferido>;
  gerar(p: PedidoGeracao): Promise<ResultadoGeracao>;
  /** Reescreve o texto de um aviso ainda sem assinatura. */
  retificar(p: { numero: string; partes: PartesDespacho }): Promise<{ numero: string }>;
  /** Cancela um documento assinado, com o motivo. */
  cancelar(p: { numero: string; motivo: string }): Promise<{ numero: string }>;
  /** Conclui o processo na unidade logada. */
  concluir(processo: string): Promise<{ resumo: string }>;
  /** O bloco de assinatura e os números SEI dos documentos que estão nele. */
  itensDoBloco(numero: string): Promise<{ bloco: BlocoConferido; documentos: string[] }>;
  /** Inclui documentos no bloco (os que já estão ficam como estão). */
  incluirNoBloco(p: { bloco: string; documentos: string[] }): Promise<{ resumo: string }>;
  /** Retira documentos do bloco (sem apagar nada do processo). */
  retirarDoBloco(p: { bloco: string; documentos: string[] }): Promise<{ resumo: string }>;
}

const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));

/** A classe de parágrafo de uma seção: o estilo padrão vem pelo nome ou pela classe. */
function classesDaSecao(s: SecaoEditor) {
  const classes = s.estilos.map((e) => e.classe).filter(Boolean);
  const padrao = s.estiloPadrao
    ? (s.estilos.find((e) => e.nome === s.estiloPadrao || e.classe === s.estiloPadrao)?.classe ?? s.estiloPadrao)
    : undefined;
  return classesDoEditor(classes, padrao);
}

/** Grava o despacho na seção principal do documento (uma gravação, conferida pelo núcleo). */
async function escrever(sei: Sei, local: DocumentoLocalizado, partes: PartesDespacho, documentoNovo: boolean): Promise<boolean> {
  let escreveu = false;
  await editarSecoes(
    sei,
    local,
    (s) => {
      if (!s.principal || escreveu) return null;
      escreveu = true;
      return htmlDoDespacho(partes, classesDaSecao(s));
    },
    { aplicar: true },
    documentoNovo ? { documentoNovo: true } : {},
  );
  return escreveu;
}

export function acoesDoSei(sei: Sei): AcoesSei {
  return {
    async bloco(numero) {
      const b = await acharBloco(sei, numero, "assinatura");
      return { numero: b.numero, estado: b.estado, descricao: b.descricao, geradora: b.geradora };
    },

    async gerar(p) {
      const cadastro = { fase: "antes" as "antes" | "enviando" | "enviado", idDocumento: "" };
      let numero = "";
      try {
        const r = await criarDocumento(
          sei,
          p.processo,
          {
            tipo: p.tipo || "Despacho",
            nivel: "publico",
            acompanharCadastro: (f) => {
              cadastro.fase = f.fase;
              if (f.fase === "enviado") cadastro.idDocumento = f.idDocumento;
            },
          },
          { aplicar: true },
        );
        numero = String(r.dados?.numero ?? "");
      } catch (e) {
        // Antes do POST, nada foi criado: o erro sobe e o painel pode tentar de novo.
        if (cadastro.fase === "antes") throw e;
        if (!cadastro.idDocumento)
          throw new ErroSei(
            "SEI_RESPOSTA_INESPERADA",
            `Não se sabe se o despacho foi criado: ${mensagem(e)} Confira a árvore do processo.`,
          );
        return {
          etapa: "criado",
          numero,
          idDocumento: cadastro.idDocumento,
          erro: `não foi possível conferir o documento novo: ${mensagem(e)}`,
        };
      }
      const criado = (erro: string): ResultadoGeracao => ({ etapa: "criado", numero, idDocumento: cadastro.idDocumento, erro });
      if (!cadastro.idDocumento) return criado("a resposta do SEI não trouxe o id do documento.");

      let local: DocumentoLocalizado;
      try {
        const arvore = await sei.arvore(p.processo);
        const noNovo = arvore.documentos.find((d) => d.id === cadastro.idDocumento);
        if (!noNovo) return criado("o documento novo não apareceu na árvore do processo.");
        numero = noNovo.numero || numero;
        local = { arvore, documento: noNovo };
      } catch (e) {
        return criado(`não foi possível conferi-lo na árvore: ${mensagem(e)}`);
      }

      try {
        if (!(await escrever(sei, local, p.partes, true))) return criado("o documento não tem a seção principal para o texto.");
      } catch (e) {
        return criado(`o texto não foi gravado: ${mensagem(e)}`);
      }

      try {
        await incluirNoBloco(sei, p.bloco, [numero], {}, { aplicar: true });
      } catch (e) {
        return { etapa: "escrito", numero, idDocumento: cadastro.idDocumento, erro: `não entrou no bloco ${p.bloco}: ${mensagem(e)}` };
      }
      return { etapa: "no-bloco", numero, idDocumento: cadastro.idDocumento };
    },

    async retificar(p) {
      const local = await localizarDocumento(sei, p.numero, { forcar: true });
      if (local.documento.cancelado) throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${p.numero} está cancelado.`);
      if (local.documento.assinado)
        throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${p.numero} já foi assinado: em vez de retificar, cancele e gere outro.`);
      if (!(await escrever(sei, local, p.partes, false)))
        throw new ErroSei("SEI_ACAO_INDISPONIVEL", `O documento ${p.numero} não tem a seção principal para o texto.`);
      return { numero: local.documento.numero };
    },

    async cancelar(p) {
      const r = await cancelarDocumento(sei, p.numero, p.motivo, { aplicar: true });
      return { numero: r.alvo };
    },

    async concluir(processo) {
      const r = await concluirProcesso(sei, processo, {}, { aplicar: true });
      return { resumo: r.resumo };
    },

    async itensDoBloco(numero) {
      const { bloco: b, itens } = await conteudoDoBloco(sei, numero, { tipo: "assinatura" });
      return {
        bloco: { numero: b.numero, estado: b.estado, descricao: b.descricao, geradora: b.geradora },
        documentos: itens.flatMap((i) => (i.documento ? [i.documento.replace(/\D/g, "").replace(/^0+/, "")] : [])),
      };
    },

    async incluirNoBloco(p) {
      const r = await incluirNoBloco(sei, p.bloco, p.documentos, {}, { aplicar: true });
      return { resumo: r.resumo };
    },

    async retirarDoBloco(p) {
      const r = await retirarDoBloco(sei, p.bloco, p.documentos, { aplicar: true });
      return { resumo: r.resumo };
    },
  };
}
