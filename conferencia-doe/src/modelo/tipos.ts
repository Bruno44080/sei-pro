/** Uma linha da planilha: um documento publicado numa edicao do Diario Oficial. */
export interface LinhaDiario {
  /** Linha na planilha (1 = primeira linha de dados). */
  n: number;
  /** Como veio na planilha (e como e pesquisado no SEI). */
  processo: string;
  /** So os digitos, para comparar. */
  chaveProcesso: string;
  /** Numero SEI do documento publicado, so digitos. */
  documento: string;
  edicao: string;
  /** AAAA-MM-DD, ou "" quando a data nao foi entendida. */
  publicacao: string;
  /** Não veio da planilha: alguém informou no painel que o documento saiu ("falta documento" > "foi publicado"). */
  manual?: boolean;
  /** O arquivo da base de publicações de que a linha veio (ver modelo/base.ts). */
  arquivo?: string;
}

export interface ProblemaLinha {
  n: number;
  texto: string;
}

export interface Planilha {
  linhas: LinhaDiario[];
  problemas: ProblemaLinha[];
}

export type ClasseDespacho = "aviso" | "solicitacao" | "outro";

/** Um despacho do processo, ja lido e classificado (o texto inteiro nao sai da aba do SEI). */
export interface DespachoLido {
  /** id_documento interno do SEI (para o link interno e para retificar/cancelar). */
  id?: string;
  numero: string;
  titulo: string;
  unidade: string;
  daPublicadora: boolean;
  classe: ClasseDespacho;
  /** Já assinado; sem assinatura ainda pode ser retificado (ausente = assinado). */
  assinado?: boolean;
  /** Primeiras linhas do texto, para o usuario conferir. */
  trecho: string;
  /** Numeros de edicao citados no texto (no aviso, so na parte do que foi publicado). */
  edicoes: string[];
  /** Datas (AAAA-MM-DD) citadas no texto, tipicamente a do Diario em que se pede a publicacao. */
  datas: string[];
  /** Documentos do proprio processo citados no texto (numero SEI sem zeros a esquerda). No aviso: os publicados. */
  documentos: string[];
  /** Só no aviso parcial: os documentos que ele diz que "serão publicados oportunamente". */
  pendentes?: string[];
  /** Posicao na arvore, de cima (1) para baixo. */
  posicao: number;
}

export type StatusConsulta = "ok" | "nao-encontrado" | "sigiloso" | "erro";

export interface RespostaProcesso {
  status: StatusConsulta;
  protocolo: string;
  mensagem?: string;
  /** id interno do processo. */
  idProcedimento?: string;
  /**
   * Siglas das unidades em que o processo está aberto, lidas da própria árvore (vale em qualquer unidade logada);
   * [] = concluído em todas; null/ausente = a tela não disse.
   */
  abertoEm?: string[] | null;
  /** Marcadores que a árvore mostra (os da unidade logada). */
  marcadores?: string[];
  /** Despachos lidos, de baixo para cima. */
  despachos: DespachoLido[];
  /** Quantos despachos o processo tem ao todo. */
  totalDespachos: number;
  /** Titulo na arvore dos documentos da planilha e dos citados nos despachos (chave: numero sem zeros a esquerda). */
  titulos: Record<string, string>;
  /** id_documento interno dos mesmos documentos (para a referência interna #{id|numero}# do despacho). */
  ids?: Record<string, string>;
  /** Havia mais despachos do que o limite lido. */
  truncado: boolean;
}

/** Situacao de um documento publicado frente aos despachos do processo. */
export type SituacaoDoc = "solicitado" | "sem-solicitacao";
/** O aviso da unidade publicadora: sem aviso no processo, cobre o documento ou nao o cobre. */
export type SituacaoAviso = "sem-aviso" | "avisado" | "nao-avisado";

/**
 * O semáforo de cada documento: verde = conferido; amarelo = bate, mas há o que conferir (data pedida diferente,
 * aguardando publicação); vermelho = algo a corrigir ou decidir; cinza = o processo não foi lido.
 */
export type Semaforo = "verde" | "amarelo" | "vermelho" | "cinza";

export interface DocConferido {
  linha: LinhaDiario;
  titulo?: string;
  /** id_documento interno, quando o documento está na árvore. */
  id?: string;
  situacao: SituacaoDoc;
  /** O despacho que pediu a publicacao deste documento. */
  solicitacao?: DespachoLido;
  aviso: SituacaoAviso;
  /** O aviso da publicadora que cita este documento como publicado. */
  avisoDoc?: DespachoLido;
  /** O aviso cita edição ou data diferente da planilha. */
  divergente?: boolean;
  /** Um aviso da mesma edição deixou este documento de fora. */
  omitido?: boolean;
  /** O mesmo documento está na base em mais de uma edição (possível republicação). */
  republicado?: boolean;
  semaforo: Semaforo;
  /** Observacoes (data pedida diferente da publicada, documento fora do processo...). */
  avisos: string[];
}

/** Por que um documento pedido e ausente da planilha ainda não é "falta". */
export type MotivoEspera = "periodo" | "parcial" | "marcador";

/** Documento que um despacho pediu para publicar e que nao esta na planilha. */
export interface DocNaoPublicado {
  documento: string;
  titulo?: string;
  id?: string;
  solicitacao: DespachoLido;
  semaforo: Semaforo;
  /** Ainda não dá para dizer que faltou: pedido para outro dia, já citado num aviso parcial, ou marcado como inserido. */
  aguardando: boolean;
  motivo?: MotivoEspera;
  avisos: string[];
}

export type Estado =
  /** Aviso correto e assinado; o processo segue aberto na publicadora: concluir lá. */
  | "concluir"
  /** Aviso correto e assinado; o processo já não está aberto na publicadora. */
  | "resolvido"
  /** Aviso correto, falta a assinatura (no bloco). */
  | "assinatura"
  /** Publicado e solicitado, sem aviso (ou com atos novos depois de um aviso): gerar o despacho. */
  | "gerar"
  /** O aviso diverge da planilha, deixou ato de fora ou não lista os atos: retificar ou cancelar e gerar outro. */
  | "corrigir"
  /** Pedido citou documento que não está na planilha: foi publicado sem constar ou faltou publicar? */
  | "falta"
  /** Publicado sem solicitação no processo: alguém precisa olhar. */
  | "pendencia"
  /** Tudo avisado; falta sair documento pedido para outro dia (ou já anunciado num aviso parcial). */
  | "aguardando"
  | "nao-encontrado"
  | "sigiloso"
  | "erro"
  | "nao-consultado";

/** As abas do painel e da planilha: um destino por processo. */
export type Aba = "concluir" | "gerar" | "corrigir" | "falta" | "pendencias" | "aguardando" | "resolvidos" | "nao-lidos";

export type ModoDespacho = "completo" | "complementar" | "parcial";

/** O despacho de publicação a gerar (ou o texto correto de um aviso a corrigir). */
export interface PlanoDespacho {
  modo: ModoDespacho;
  /** Os atos publicados que o despacho anuncia (os da planilha). */
  atos: DocConferido[];
  /** Os que ainda vão sair ("serão publicados oportunamente"). */
  pendentes: DocNaoPublicado[];
  /** Os despachos que pediram a publicação (o despacho os referencia). */
  pedidos: DespachoLido[];
}

export interface Correcao {
  /** Sem assinatura: retifica o próprio despacho. Assinado: cancela e gera um novo. */
  modo: "retificar" | "cancelar";
  aviso: DespachoLido;
  motivos: string[];
}

export interface Conferencia {
  processo: string;
  chaveProcesso: string;
  estado: Estado;
  aba: Aba;
  /** O que fazer com o processo, em uma frase. */
  acao: string;
  idProcedimento?: string;
  /** Unidades em que o processo está aberto (null = não se sabe). */
  abertoEm: string[] | null;
  /** Aberto na unidade publicadora (null = não se sabe). */
  abertoNaPublicadora: boolean | null;
  documentos: DocConferido[];
  naoPublicados: DocNaoPublicado[];
  /** Despachos que pedem ou avisam publicacao (de baixo para cima). */
  despachos: DespachoLido[];
  /** Os avisos da publicadora que valem para os atos do processo (os que vão ou saem do bloco de assinatura). */
  avisosEmUso?: DespachoLido[];
  despacho?: PlanoDespacho;
  correcao?: Correcao;
  /** Observacoes do processo, em frase. */
  avisos: string[];
  detalhe?: string;
}

export interface ContextoDoe {
  host: string;
  login: string;
  nome: string;
  unidade: { id: string; sigla: string; nome: string } | null;
  temaEscuro: boolean;
  corTema?: string;
}
