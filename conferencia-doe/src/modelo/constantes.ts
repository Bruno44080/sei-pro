export const CANAL_LATERAL = "seipro-conferencia-doe-lateral";
export const CHAVE_LATERAL = "conferenciaDoe/lateralAberto";
export const CHAVE_PREFERENCIAS = "conferenciaDoe/preferencias";
/** Sigla da unidade que avisa a publicacao (padrao; o usuario pode trocar no painel). */
export const UNIDADE_PUBLICADORA_PADRAO = "GOOF";
/** Despachos lidos por processo, de baixo para cima, antes de desistir. */
export const MAX_DESPACHOS = 15;
/** Pausa entre processos, para nao martelar o SEI. */
export const PAUSA_ENTRE_PROCESSOS_MS = 150;
export const chaveEscopo = (host: string, login: string): string => `${host}|${login.trim().toLowerCase()}`;
