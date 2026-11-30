export const CANAL_LATERAL = "seipro-email-lote-lateral";
export const CHAVE_LATERAL = "emailLote/lateralAberto";
/** Por pessoa (host|login): assunto, mensagem, nível de acesso e remetente da última vez. */
export const chavePreferencias = (escopo: string): string => `emailLote/${escopo}/preferencias`;
/** Por pessoa (host|login): o que já foi enviado por esta função, por processo e documento. */
export const chaveEnviados = (escopo: string): string => `emailLote/${escopo}/enviados`;
export const chaveEscopo = (host: string, login: string): string => `${host}|${login.trim().toLowerCase()}`;

/** Pausa entre um e-mail e o próximo, para não martelar o SEI (e o servidor de e-mail dele). */
export const PAUSA_ENTRE_ENVIOS_MS = 1500;
/** Pausa entre a leitura de um ofício e a do próximo. */
export const PAUSA_ENTRE_LEITURAS_MS = 100;
/** O SEI corta o assunto em 250 caracteres (`maxlength` do txtAssunto). */
export const MAX_ASSUNTO = 250;

export const ASSUNTO_PADRAO = "##oficio## - ##assunto##";
export const MENSAGEM_PADRAO = [
  "##vocativo##",
  "",
  "Encaminhamos, em anexo, o ##oficio##, referente a: ##assunto##.",
  "",
  "Atenciosamente,",
  "",
  "##unidade##",
].join("\n");
