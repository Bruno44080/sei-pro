/** O que passa pela ponte entre o painel (app) e a aba do SEI (pagina). */

export interface ContextoEmail {
  host: string;
  login: string;
  nome: string;
  unidade: { id: string; sigla: string; nome: string } | null;
  temaEscuro: boolean;
  corTema?: string;
}

/** Documento da árvore, só o que o painel precisa mostrar. */
export interface DocResumo {
  id: string;
  numero: string;
  titulo: string;
}

export type SituacaoOficio = "pronto" | "nao-assinado" | "sigiloso" | "cancelado";

export interface OficioListado extends DocResumo {
  situacao: SituacaoOficio;
}

/** A árvore do processo, já separada: ofícios, e-mails já enviados e o resto (anexos possíveis). */
export interface ListaProcesso {
  protocolo: string;
  idProcedimento: string;
  oficios: OficioListado[];
  emails: DocResumo[];
  outros: DocResumo[];
}

/** Destinatário lido do cabeçalho do ofício. */
export interface Destinatario {
  /** "Ilustríssimo Senhor", "A Sua Excelência o Senhor"... ("" quando o ofício não traz). */
  tratamento: string;
  nome: string;
  /** Linhas depois do nome e antes do "Assunto:" (cargo, órgão, endereço). */
  cargo: string[];
}

export interface CabecalhoOficio {
  /** "Ofício Circular nº 29/2026 - IPPLAM" ("" quando não achou). */
  identificacao: string;
  destinatario: Destinatario | null;
  assunto: string;
  /** "Prezado Senhor," ("" quando não achou). */
  vocativo: string;
}

export interface OficioLido extends CabecalhoOficio {
  id: string;
}

/** Um e-mail já registrado no processo: os ofícios dele (pelo nº SEI) e os destinatários. */
export interface EmailLido {
  id: string;
  numero: string;
  oficios: string[];
  para: string[];
}

/** O formulário de envio do SEI: as opções que a pessoa escolhe uma vez para o lote. */
export interface OpcoesFormulario {
  remetentes: Array<{ valor: string; texto: string }>;
  hipoteses: Array<{ id: string; texto: string }>;
}

export type NivelEmail = "publico" | "restrito";

export interface PedidoEnvio {
  processo: string;
  idDocumento: string;
  para: string[];
  assunto: string;
  mensagem: string;
  /** Valor (ou texto) de uma opção do "Remetente". Vazio vale só quando há um remetente. */
  remetente: string;
  nivel: NivelEmail;
  /** Id da hipótese legal (só restrito). */
  hipotese?: string;
  /** Ids de outros documentos do processo anexados junto (ex.: o convite em PDF). */
  anexos?: string[];
}

export interface ResultadoEnvio {
  /** O novo documento "E-mail" apareceu na árvore. */
  confirmado: boolean;
  /** Nº SEI do e-mail registrado no processo, quando confirmado. */
  email?: string;
}

/** Registro local do que esta função enviou (para não reenviar sem querer). */
export interface Enviado {
  para: string[];
  quando: number;
  email?: string;
}
