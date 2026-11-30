/**
 * O painel "Diário Oficial": carrega a planilha das publicações (a verdade), consulta cada processo pela aba do SEI
 * e põe cada um numa aba conforme a situação (concluir, gerar despacho, corrigir aviso, falta documento,
 * pendências, aguardando, resolvidos). Feito para milhares de processos: o andamento fica guardado (`Guarda`,
 * IndexedDB) e a conferência continua de onde parou; a tela mostra uma página da lista por vez; e a planilha de
 * controle (.xlsx) sai com as mesmas abas.
 *
 * As ações que escrevem no SEI (gerar o despacho e incluir no bloco, despacho parcial, retificar ou substituir o
 * aviso, concluir na unidade) passam sempre por uma prévia e relêem o processo antes de gravar. Não toca o navegador direto (armazenamento, download e a aba do SEI chegam por `DepsApp`), então roda
 * inteiro nos testes com linkedom.
 */

import type { Area } from "@comum/armazenamento/area";
import { CHAVE_CONTADOR_DOE } from "@comum/painel/contadores";
import type { Rpc } from "@comum/ponte/rpc";
import { acoesDoNumero } from "@comum/ui/acoesNumeroProcesso";
import { avisar } from "@comum/ui/aviso";
import { h, icone } from "@comum/ui/dom";
import {
  ARQUIVO_MANUAL,
  type Base,
  baseVazia,
  lerBaseGuardada,
  mesesDa,
  nomeDoMes,
  retirarArquivo,
  somarManual,
  somarNaBase,
} from "../modelo/base";
import {
  conferirProcesso,
  conferirTodos,
  EXPLICA_ABA,
  LINHAS_ABAS,
  ORDEM_ABAS,
  periodoDa,
  ROTULO_ABA,
  ROTULO_ESTADO,
  resumir,
} from "../modelo/confronto";
import { CHAVE_PREFERENCIAS, chaveEscopo, PAUSA_ENTRE_PROCESSOS_MS, UNIDADE_PUBLICADORA_PADRAO } from "../modelo/constantes";
import { normDoc } from "../modelo/despacho";
import { partesDoPlano, textoDoDespacho } from "../modelo/modeloDespacho";
import { dataBR, lerPlanilha, lerPlanilhaDeTexto, normalizarData, repetidos } from "../modelo/planilha";
import { montarRelatorio } from "../modelo/relatorio";
import type { Aba, Conferencia, ContextoDoe, Estado, LinhaDiario, Planilha, RespostaProcesso, Semaforo } from "../modelo/tipos";
import { lerXlsx } from "../modelo/xlsx";
import { gerarXlsx } from "../modelo/xlsxEscrita";
import type { BlocoConferido, ResultadoGeracao } from "../pagina/acoes";
import { assinaturaDe, type Guarda, type RegistroConsulta } from "./guarda";

export interface DepsApp {
  ctx: ContextoDoe;
  area: Area;
  /** `contexto`, `consultar` e `abrirProcesso`, atendidos pela aba do SEI. */
  rpc: Pick<Rpc, "chamar">;
  /** O andamento da conferência (a resposta de cada processo). */
  guarda: Guarda;
  baixarBytes(nome: string, bytes: Uint8Array, tipo: string): void;
  copiar(texto: string): Promise<boolean>;
  /** Pausa entre processos (as provas passam uma vazia). */
  pausa?(ms: number): Promise<void>;
  /** Prazo de cada consulta, em ms. */
  prazoConsulta?: number;
  agora?(): number;
}

/** continuar: só os que ainda não têm resposta guardada; aba: refaz os da aba aberta; tudo: refaz todos. */
export type ModoConferencia = "continuar" | "aba" | "tudo";

interface Preferencias {
  publicadora?: unknown;
  marcador?: unknown;
  bloco?: unknown;
}

/** As ações que escrevem no SEI. */
/** bloco: o aviso assinado sai do bloco de assinatura; o sem assinatura, fora dele, entra. */
export type TipoAcao = "gerar" | "parcial" | "retificar" | "substituir" | "concluir" | "bloco";
/** O que se pede na aba (a ação de cada processo sai da situação dele). */
type PedidoAcao = "gerar" | "parcial" | "corrigir" | "concluir" | "bloco";
const CRIA_DOCUMENTO = new Set<TipoAcao>(["gerar", "parcial", "substituir"]);
/** Uma ação em lote: o botão vale para os processos da aba que passam no `filtro` (os marcados, se houver). */
interface Lote {
  pedido: PedidoAcao;
  todos: string;
  selecionados: string;
  filtro?: (c: Conferencia) => boolean;
}
/** O despacho de publicação comum, e o parcial/complementar (texto diferente: botão à parte). */
const ehCompleto = (c: Conferencia) => c.despacho?.modo === "completo";
/** As abas com ação em lote (e caixas de seleção nos cartões). */
const LOTE: Partial<Record<Aba, { lotes: Lote[]; explica: string }>> = {
  gerar: {
    lotes: [
      { pedido: "gerar", todos: "Gerar despachos", selecionados: "Gerar despachos selecionados", filtro: ehCompleto },
      {
        pedido: "gerar",
        todos: "Gerar parciais/complementares",
        selecionados: "Gerar parciais/complementares selecionados",
        filtro: (c) => !ehCompleto(c),
      },
    ],
    explica:
      "Cria o despacho em cada processo, com o texto do modelo (edição com link para o PDF do Diário e os atos como referência do SEI), e inclui no bloco. Os parciais (com atos ainda por sair) e os complementares (atos publicados depois de um aviso) têm botão próprio.",
  },
  corrigir: {
    lotes: [{ pedido: "corrigir", todos: "Corrigir os avisos desta aba", selecionados: "Corrigir os selecionados" }],
    explica:
      "Sem assinatura, o aviso é retificado com o texto correto. Assinado, um novo despacho vai para o bloco e o aviso antigo é cancelado com o motivo.",
  },
  aguardando: {
    lotes: [{ pedido: "bloco", todos: "Verificar assinatura e bloco", selecionados: "Verificar os selecionados" }],
    explica:
      "Relê cada processo no SEI e o bloco de assinatura: aviso assinado sai do bloco e o processo vai para Concluir; sem assinatura e fora do bloco, entra nele; sem assinatura e já no bloco, fica como está.",
  },
  concluir: {
    lotes: [{ pedido: "concluir", todos: "Concluir os processos desta aba", selecionados: "Concluir os selecionados" }],
    explica: "Conclui cada processo na unidade publicadora, com uma confirmação só.",
  },
};
/** O selo do tipo de despacho no cartão de "Gerar despacho". */
const ROTULO_MODO: Record<string, string> = { completo: "Despacho", parcial: "Parcial", complementar: "Complementar" };
/** As abas que contam no selo da aba "Diário Oficial" do painel (as que pedem ação). */
const CONTAM_NO_SELO = new Set<Aba>(["gerar", "corrigir", "falta", "concluir"]);

/** O que o painel já fez num processo (para nunca gerar um segundo despacho por engano). */
export interface RegistroAcao {
  tipo: TipoAcao;
  /** O documento gerado (ou o aviso retificado). */
  numero: string;
  idDocumento: string;
  etapa: ResultadoGeracao["etapa"] | "feito";
  bloco: string;
  quando: number;
  erro?: string;
  /** Substituir: o aviso antigo e se ele foi cancelado. */
  cancelado?: { numero: string; ok: boolean; erro?: string };
}

interface ItemPrevia {
  chave: string;
  processo: string;
  tipo: TipoAcao;
  /** O texto do despacho (vazio em concluir). */
  texto: string;
  detalhe: string;
  /** O aviso a retificar ou cancelar. */
  aviso?: string;
  /** bloco: os avisos sem assinatura a incluir e os assinados a retirar. */
  incluir?: string[];
  retirar?: string[];
}

/** A prévia de uma ação: o que vai acontecer, e o que fica de fora (e por quê). */
interface Previa {
  aba: Aba;
  bloco: BlocoConferido | null;
  itens: ItemPrevia[];
  fora: Array<{ processo: string; motivo: string }>;
}

/** O resultado de cada processo na última execução. */
interface Resultado {
  processo: string;
  tom: "ok" | "pend" | "espera";
  texto: string;
}

const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));
const esperar = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
/** Cartões por página da lista (2.000 cartões de uma vez travariam o painel). */
const POR_PAGINA = 50;
/** A lista inteira é redesenhada a cada tantos processos; entre um e outro, só a barra de progresso. */
const REDESENHO_A_CADA = 20;
/** Sem aba do SEI: tentativas e intervalo antes de interromper (12 x 5 s = 1 min). */
const TENTATIVAS_SEM_ABA = 12;
const ESPERA_ABA_MS = 5000;
const MIME_XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const nome = (d: { titulo: string; numero: string }) => `${d.titulo} (${d.numero})`;
const nomeDoc = (titulo: string | undefined, numero: string) => (titulo ? `${titulo} (${numero})` : numero);

/** A cor do selo de cada aba. */
const TOM: Record<Aba, string> = {
  concluir: "ok",
  resolvidos: "ok",
  gerar: "acao",
  corrigir: "pend",
  falta: "pend",
  pendencias: "pend",
  aguardando: "espera",
  "nao-lidos": "cinza",
};

export class AppDoe {
  /** As planilhas carregadas, somadas (ver modelo/base.ts). */
  private base: Base = baseVazia();
  /** Os problemas de leitura do último arquivo carregado. */
  private ultimoArquivo: { nome: string; novas: number; repetidas: number; problemas: Planilha["problemas"] } | null = null;
  /** O mês (AAAA-MM) das publicações que a lista mostra; "" = todos. */
  private mes = "";
  private ultimoSelo = -1;
  /** Executando a prévia (o popup mostra o andamento e, no fim, o resultado). */
  private executando = false;
  private interrompida = "";
  private publicadora = UNIDADE_PUBLICADORA_PADRAO;
  private marcador = "";
  /** Tudo o que está guardado para este usuário, por processo (vale o que bater com a planilha atual). */
  private registros = new Map<string, RegistroConsulta>();
  private conf: Conferencia[] = [];
  /** A aba aberta; null = a primeira com processos. */
  private aba: Aba | null = null;
  private mostrando = POR_PAGINA;
  private rodando = false;
  private cancelar = false;
  private progresso = { feitos: 0, total: 0 };
  private destruido = false;
  private bloco = "";
  private previa: Previa | null = null;
  private preparando = false;
  private resultados: Resultado[] = [];
  /** Por processo (chave): o despacho que o painel gerou. */
  private acoesFeitas: Record<string, RegistroAcao> = {};
  /** Processos marcados nas caixas de seleção (as ações em lote valem só para eles, quando há algum). */
  private selecionados = new Set<string>();
  /** Os botões das ações em lote da aba aberta (o rótulo muda com a seleção, sem redesenhar a lista). */
  private botoesLote: Array<{ el: HTMLButtonElement; rotulo: () => string }> = [];

  private readonly escopo: string;
  private readonly chaveGuardado: string;
  private readonly chaveAcoes: string;
  private readonly corpo = h("div", { class: "doe-corpo" });
  private readonly cartaoPlanilha = h("section", { class: "doe-cartao", "aria-label": "Planilha" });
  private readonly cartaoConferencia = h("section", { class: "doe-cartao", "aria-label": "Conferência" });
  private readonly cartaoResultado = h("section", { class: "doe-resultado", "aria-label": "Resultado" });
  /** O popup da confirmação (prévia), do andamento e do resultado das ações no SEI. */
  private readonly modal = h("div", {
    class: "doe-modal",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Confirmação",
    tabindex: "-1",
  });
  private readonly veu = h(
    "div",
    {
      class: "doe-veu",
      hidden: true,
      onkeydown: (ev) => {
        if ((ev as KeyboardEvent).key === "Escape") this.fecharModal();
      },
    },
    this.modal,
  );
  private readonly barra = h("progress", { max: "1", value: "0", "aria-label": "Processos consultados" });
  private readonly barraTexto = h("span", {});
  private readonly entradaArquivo = h("input", {
    type: "file",
    accept: ".xlsx,.csv,.tsv,.txt",
    class: "doe-arquivo",
    "aria-label": "Escolher a planilha",
    onchange: () => void this.aoEscolherArquivo(),
  });
  private readonly campoColar = h("textarea", {
    class: "spro-campo doe-colar",
    rows: "4",
    placeholder: "Cole aqui as linhas da planilha (4 colunas: processo, documento, diário, data).",
    "aria-label": "Colar a planilha",
  });
  private readonly campoUnidade = h("input", {
    type: "text",
    class: "spro-campo doe-unidade",
    value: UNIDADE_PUBLICADORA_PADRAO,
    "aria-label": "Sigla da unidade publicadora",
    maxlength: "40",
    onchange: () => void this.aoMudarPreferencias(),
  });
  private readonly campoBloco = h("input", {
    type: "text",
    inputmode: "numeric",
    class: "spro-campo doe-bloco",
    value: "",
    placeholder: "nº do bloco",
    "aria-label": "Número do bloco de assinatura",
    maxlength: "12",
    onchange: () => void this.aoMudarPreferencias(),
  });
  private readonly campoMarcador = h("input", {
    type: "text",
    class: "spro-campo doe-marcador",
    value: "",
    placeholder: "nome do marcador (opcional)",
    "aria-label": "Marcador de matéria inserida no Diário",
    maxlength: "80",
    onchange: () => void this.aoMudarPreferencias(),
  });

  constructor(
    private readonly raiz: HTMLElement,
    private readonly d: DepsApp,
  ) {
    this.escopo = chaveEscopo(d.ctx.host, d.ctx.login);
    this.chaveGuardado = `conferenciaDoe/${this.escopo}/planilha`;
    this.chaveAcoes = `conferenciaDoe/${this.escopo}/acoes`;
    this.corpo.append(this.cartaoPlanilha, this.cartaoConferencia, this.cartaoResultado);
    this.raiz.replaceChildren(
      h("header", { class: "doe-topo" }, icone("planilha", 18), h("h1", {}, "Conferência do Diário Oficial")),
      this.corpo,
      this.veu,
    );
    this.atualizar();
  }

  private agora(): number {
    return this.d.agora?.() ?? Date.now();
  }

  async iniciar(): Promise<void> {
    const lido = await this.d.area
      .obter([this.chaveGuardado, CHAVE_PREFERENCIAS, this.chaveAcoes])
      .catch(() => ({}) as Record<string, unknown>);
    const prefs = lido[CHAVE_PREFERENCIAS] as Preferencias | undefined;
    if (typeof prefs?.publicadora === "string" && prefs.publicadora.trim()) this.publicadora = prefs.publicadora.trim();
    if (typeof prefs?.marcador === "string") this.marcador = prefs.marcador.trim();
    if (typeof prefs?.bloco === "string") this.bloco = prefs.bloco.trim();
    const acoes = lido[this.chaveAcoes];
    if (acoes && typeof acoes === "object") this.acoesFeitas = acoes as Record<string, RegistroAcao>;
    this.campoBloco.value = this.bloco;
    this.campoUnidade.value = this.publicadora;
    this.campoMarcador.value = this.marcador;
    // A base de agora, ou a planilha única de antes (vira o primeiro arquivo da base).
    const b = lerBaseGuardada(lido[this.chaveGuardado], this.agora());
    if (b) this.base = b;
    const registros = await this.d.guarda.consultas(this.escopo).catch(() => [] as RegistroConsulta[]);
    this.registros = new Map(registros.map((r) => [r.chave, r]));
    if (this.destruido) return;
    this.recalcular();
    this.atualizar();
  }

  destruir(): void {
    this.destruido = true;
    this.cancelar = true;
  }

  // ---------- entrada da planilha ----------

  /** Texto (CSV, TSV ou colado do Excel). */
  async carregarTexto(texto: string, nome = "colado"): Promise<void> {
    await this.definirPlanilha(lerPlanilhaDeTexto(texto), nome);
  }

  /** Arquivo inteiro: `.xlsx` pelo leitor de zip, o resto como texto. */
  async carregarBytes(bytes: Uint8Array, nome: string): Promise<void> {
    if (/\.xlsx$/i.test(nome) || (bytes[0] === 0x50 && bytes[1] === 0x4b)) {
      await this.definirPlanilha(lerPlanilha(await lerXlsx(bytes)), nome);
      return;
    }
    // CSV do Excel brasileiro costuma sair em windows-1252: se o UTF-8 trouxer o caractere de substituição, tenta de novo.
    let texto = new TextDecoder("utf-8").decode(bytes);
    if (texto.includes("�")) texto = new TextDecoder("windows-1252").decode(bytes);
    await this.definirPlanilha(lerPlanilhaDeTexto(texto), nome);
  }

  private async aoEscolherArquivo(): Promise<void> {
    const f = this.entradaArquivo.files?.[0];
    if (!f) return;
    try {
      await this.carregarBytes(new Uint8Array(await f.arrayBuffer()), f.name);
    } catch (e) {
      avisar(`Não foi possível ler a planilha: ${mensagem(e)}`);
    } finally {
      this.entradaArquivo.value = "";
    }
  }

  /**
   * Soma a planilha à base (não substitui: outubro inteiro e depois a edição de ontem ficam juntos). As respostas
   * guardadas continuam valendo para os processos cujos documentos não mudaram (assinatura): só os novos ou
   * alterados são consultados de novo.
   */
  private async definirPlanilha(p: Planilha, nome: string): Promise<void> {
    if (!p.linhas.length) {
      avisar(p.problemas[0]?.texto ?? "A planilha não tem nenhuma linha utilizável.");
      this.desenharPlanilha();
      return;
    }
    const quando = this.agora();
    const r = somarNaBase(this.base, p, { id: `a${quando.toString(36)}${this.base.arquivos.length}`, nome, quando });
    this.base = r.base;
    this.ultimoArquivo = { nome, novas: r.novas, repetidas: r.repetidas, problemas: p.problemas };
    this.mostrando = POR_PAGINA;
    this.recalcular();
    await this.gravarBase();
    this.atualizar();
    if (!r.novas) avisar(`${nome}: todas as ${r.repetidas} linhas já estavam na base.`);
  }

  private async gravarBase(): Promise<void> {
    await this.d.area.gravar({ [this.chaveGuardado]: this.base }).catch(() => undefined);
  }

  /** Tira da base um arquivo carregado (e as linhas dele). */
  async retirarArquivo(id: string): Promise<void> {
    if (this.rodando) return;
    this.base = retirarArquivo(this.base, id);
    if (!this.base.linhas.length) this.base = baseVazia();
    this.recalcular();
    await this.gravarBase();
    this.atualizar();
  }

  /** Esvazia a base (as leituras do SEI e o registro das ações ficam). */
  async esvaziarBase(): Promise<void> {
    if (this.rodando) return;
    this.base = baseVazia();
    this.ultimoArquivo = null;
    this.mes = "";
    this.recalcular();
    await this.gravarBase();
    this.atualizar();
  }

  private async aoMudarPreferencias(): Promise<void> {
    const v = this.campoUnidade.value.trim() || UNIDADE_PUBLICADORA_PADRAO;
    this.publicadora = v;
    this.campoUnidade.value = v;
    this.marcador = this.campoMarcador.value.trim();
    this.bloco = this.campoBloco.value.replace(/\D/g, "");
    this.campoBloco.value = this.bloco;
    // Com outra sigla, as respostas guardadas foram classificadas com a antiga: a assinatura não bate mais e elas
    // saem da conta. O marcador só muda a leitura (não precisa consultar de novo).
    this.recalcular();
    await this.d.area
      .gravar({ [CHAVE_PREFERENCIAS]: { publicadora: v, marcador: this.marcador, bloco: this.bloco } })
      .catch(() => undefined);
    this.atualizar();
  }

  // ---------- conferência ----------

  /** Processos da planilha (chave -> linhas), na ordem da planilha. */
  private porProcesso(): Map<string, LinhaDiario[]> {
    const m = new Map<string, LinhaDiario[]>();
    for (const l of this.base.linhas) m.set(l.chaveProcesso, [...(m.get(l.chaveProcesso) ?? []), l]);
    return m;
  }

  /** O processo entra na lista do mês escolhido (alguma publicação dele é do mês). */
  private doMes(c: Conferencia): boolean {
    return !this.mes || c.documentos.some((d) => d.linha.publicacao.startsWith(this.mes));
  }

  private assinatura(linhas: readonly LinhaDiario[]): string {
    return assinaturaDe(
      this.publicadora,
      linhas.map((l) => l.documento),
    );
  }

  /** Refaz as conferências com o que está guardado (sem consultar nada). */
  private recalcular(): void {
    const linhas = this.base.linhas;
    const respostas = new Map<string, RespostaProcesso>();
    for (const [chave, ls] of this.porProcesso()) {
      const r = this.registros.get(chave);
      if (r && r.assinatura === this.assinatura(ls)) respostas.set(chave, r.resposta);
    }
    this.conf = linhas.length ? conferirTodos(linhas, respostas, { publicadora: this.publicadora, marcador: this.marcador }) : [];
    if (this.mes && !mesesDa(linhas).includes(this.mes)) this.mes = "";
    this.gravarSelo();
  }

  /** O selo da aba "Diário Oficial" no painel: quantos processos pedem ação. */
  private gravarSelo(): void {
    const n = this.conf.filter((c) => CONTAM_NO_SELO.has(c.aba)).length;
    if (n === this.ultimoSelo) return;
    this.ultimoSelo = n;
    void this.d.area.gravar({ [CHAVE_CONTADOR_DOE]: n }).catch(() => undefined);
  }

  /** Quantos processos já têm resposta guardada e válida. */
  private jaConferidos(): number {
    let n = 0;
    for (const [chave, ls] of this.porProcesso()) if (this.registros.get(chave)?.assinatura === this.assinatura(ls)) n++;
    return n;
  }

  /** A aba que está aberta (a escolhida, ou a primeira que tem processos). */
  private abaAtual(): Aba {
    if (this.aba) return this.aba;
    const porAba = resumir(this.conf.filter((c) => c.estado !== "nao-consultado" && this.doMes(c))).porAba;
    return ORDEM_ABAS.find((a) => porAba[a] > 0) ?? "gerar";
  }

  /** Consulta os processos e guarda cada resposta assim que chega. Devolve quando termina ou é interrompida. */
  async conferir(modo: ModoConferencia = "continuar"): Promise<void> {
    if (this.rodando || !this.base.linhas.length) return;
    const aba = this.abaAtual();
    const daAba = new Set(
      this.conf.filter((c) => c.aba === aba && c.estado !== "nao-consultado" && this.doMes(c)).map((c) => c.chaveProcesso),
    );
    const fila = [...this.porProcesso()].filter(([chave, ls]) => {
      if (modo === "tudo") return true;
      if (modo === "aba") return daAba.has(chave);
      return this.registros.get(chave)?.assinatura !== this.assinatura(ls);
    });
    if (!fila.length) {
      avisar(
        modo === "continuar"
          ? "Todos os processos já foram conferidos. Use Reconferir esta aba ou Conferir tudo de novo."
          : "Nada a conferir.",
      );
      return;
    }
    this.rodando = true;
    this.cancelar = false;
    this.progresso = { feitos: 0, total: fila.length };
    this.atualizar();
    const pausa = this.d.pausa ?? esperar;
    let interrompidaPor = "";
    for (const [, doProcesso] of fila) {
      if (this.cancelar || this.destruido) break;
      const { resposta, interrompida } = await this.consultarUm(doProcesso);
      if (interrompida) interrompidaPor = interrompida;
      if (!resposta) break;
      this.progresso.feitos++;
      if (this.progresso.feitos % REDESENHO_A_CADA === 0) {
        this.recalcular();
        this.atualizar();
      } else this.desenharProgresso();
      await pausa(PAUSA_ENTRE_PROCESSOS_MS);
    }
    const parou = this.cancelar;
    this.rodando = false;
    this.recalcular();
    this.atualizar();
    if (interrompidaPor) avisar(`Conferência interrompida: ${interrompidaPor} O que já foi conferido está guardado.`);
    else if (parou) avisar("Conferência interrompida. O que já foi conferido está guardado: Continuar retoma daqui.");
  }

  /**
   * Consulta um processo pela aba do SEI. A aba some por um instante quando a página recarrega (o usuário navegou
   * no SEI): espera ela voltar e repete. Só desiste depois de ~1 minuto sem aba (`interrompida`). Outro erro vira a
   * resposta "erro" daquele processo. A resposta fica guardada.
   */
  private async consultarUm(
    doProcesso: LinhaDiario[],
    forcar = false,
  ): Promise<{ resposta: RespostaProcesso | null; interrompida?: string }> {
    const pausa = this.d.pausa ?? esperar;
    let resposta: RespostaProcesso | null = null;
    for (let tentativa = 0; resposta === null; tentativa++) {
      try {
        resposta = await this.d.rpc.chamar<RespostaProcesso>(
          "consultar",
          {
            processo: doProcesso[0].processo,
            publicadora: this.publicadora,
            documentos: doProcesso.map((l) => l.documento),
            ...(forcar ? { forcar: true } : {}),
          },
          this.d.prazoConsulta ?? 120_000,
        );
      } catch (e) {
        const codigo = (e as { codigo?: string }).codigo;
        if (codigo === "SEM_ABA" || codigo === "DESCONECTADO") {
          if (tentativa >= TENTATIVAS_SEM_ABA || this.cancelar || this.destruido) return { resposta: null, interrompida: mensagem(e) };
          this.barraTexto.textContent = "Esperando a aba do SEI voltar…";
          await pausa(ESPERA_ABA_MS);
          continue;
        }
        resposta = { status: "erro", protocolo: "", mensagem: mensagem(e), despachos: [], totalDespachos: 0, titulos: {}, truncado: false };
      }
    }
    const chave = doProcesso[0].chaveProcesso;
    const registro: RegistroConsulta = { chave, assinatura: this.assinatura(doProcesso), quando: this.agora(), resposta };
    this.registros.set(chave, registro);
    await this.d.guarda.gravarConsulta(this.escopo, registro).catch(() => undefined);
    return { resposta };
  }

  // ---------- ações no SEI (gerar, parcial, retificar, substituir, concluir) ----------

  /**
   * O despacho que o painel gerou neste processo e que está na árvore sem ser lido como aviso (a geração parou no
   * meio: o documento existe vazio ou sem o texto certo). Enquanto ele estiver lá, não se gera outro por cima. Um
   * aviso completo já entra no confronto, e aí um despacho complementar depois é legítimo.
   */
  private jaGerado(chave: string, r: RespostaProcesso | undefined): RegistroAcao | null {
    const a = this.acoesFeitas[chave];
    if (!a?.numero || !r || a.tipo === "retificar" || a.tipo === "concluir") return null;
    const doc = r.despachos.find((d) => d.numero === a.numero);
    return doc && doc.classe !== "aviso" ? a : null;
  }

  /** A ação que cabe ao processo para o pedido (ou por que fica de fora). */
  private itemDe(c: Conferencia, pedido: PedidoAcao): ItemPrevia | string {
    const sigla = this.publicadora;
    const feito = this.jaGerado(c.chaveProcesso, this.registros.get(c.chaveProcesso)?.resposta);
    if (c.abertoNaPublicadora === false) return `não está aberto na ${sigla}`;
    const base = { chave: c.chaveProcesso, processo: c.processo };
    const texto = c.despacho ? textoDoDespacho(partesDoPlano(c.despacho)) : "";
    if (pedido === "concluir") return { ...base, tipo: "concluir", texto: "", detalhe: `concluir na ${sigla}` };
    if (feito) return `o painel já gerou o ${feito.numero} neste processo e ele não foi lido como aviso: confira no SEI`;
    if (!c.despacho) return "não há atos publicados para o despacho";
    if (pedido === "gerar")
      return { ...base, tipo: "gerar", texto, detalhe: c.despacho.modo === "completo" ? "despacho" : `despacho ${c.despacho.modo}` };
    if (pedido === "parcial") return { ...base, tipo: "parcial", texto, detalhe: "despacho parcial" };
    const av = c.correcao?.aviso;
    if (!c.correcao || !av) return "não há aviso a corrigir";
    return c.correcao.modo === "retificar"
      ? { ...base, tipo: "retificar", texto, detalhe: `retificar o ${nome(av)}`, aviso: av.numero }
      : { ...base, tipo: "substituir", texto, detalhe: `novo despacho no bloco e cancelar o ${nome(av)}`, aviso: av.numero };
  }

  /**
   * Monta a prévia de uma ação para os processos da aba (todos, ou `chaves`): confere a unidade logada (e o bloco,
   * quando a ação cria documento) e lista o que vai acontecer em cada processo. Nada é gravado aqui.
   */
  async prepararAcao(pedido: PedidoAcao, chaves?: string[]): Promise<void> {
    if (this.rodando || this.preparando) return;
    if (pedido === "bloco") return this.prepararBloco(chaves);
    const estado: Record<Exclude<PedidoAcao, "bloco">, Estado> = {
      gerar: "gerar",
      parcial: "falta",
      corrigir: "corrigir",
      concluir: "concluir",
    };
    const alvo = chaves ? new Set(chaves) : null;
    const candidatos = this.conf.filter((c) => c.estado === estado[pedido] && (alvo ? alvo.has(c.chaveProcesso) : this.doMes(c)));
    if (!candidatos.length) return avisar("Nenhum processo para esta ação.");
    const itens: ItemPrevia[] = [];
    const fora: Previa["fora"] = [];
    for (const c of candidatos) {
      const i = this.itemDe(c, pedido);
      if (typeof i === "string") fora.push({ processo: c.processo, motivo: i });
      else itens.push(i);
    }
    const precisaBloco = itens.some((i) => CRIA_DOCUMENTO.has(i.tipo));
    this.bloco = this.campoBloco.value.replace(/\D/g, "");
    if (precisaBloco && !this.bloco) {
      avisar("Informe o número do bloco de assinatura.");
      this.campoBloco.focus();
      return;
    }
    this.preparando = true;
    this.desenharResultado();
    try {
      // Os dois pedidos conferem a unidade logada; o do bloco confere também o bloco.
      let bloco: BlocoConferido | null = null;
      if (precisaBloco)
        bloco = await this.d.rpc.chamar<BlocoConferido>("bloco", { numero: this.bloco, publicadora: this.publicadora }, 60_000);
      else await this.d.rpc.chamar("unidade", { publicadora: this.publicadora }, 30_000);
      this.aba = this.abaAtual();
      this.previa = { aba: this.aba, bloco, itens, fora };
    } catch (e) {
      avisar(`Não foi possível preparar: ${mensagem(e)}`);
    } finally {
      this.preparando = false;
      this.desenharResultado();
    }
  }

  /**
   * Aguardando: o que fazer com o bloco em cada processo. Aviso assinado ainda no bloco sai dele (o processo vai para
   * Concluir); sem assinatura e fora do bloco, entra; sem assinatura e já no bloco, nada.
   */
  private acertoDoBloco(c: Conferencia, noBloco: ReadonlySet<string>): { incluir: string[]; retirar: string[]; nada: string } {
    const avisos = c.avisosEmUso ?? [];
    const esta = (d: { numero: string }) => noBloco.has(d.numero.replace(/\D/g, "").replace(/^0+/, ""));
    const incluir = avisos.filter((a) => a.assinado === false && !esta(a));
    const retirar = avisos.filter((a) => a.assinado !== false && esta(a));
    const naoAssinadoNoBloco = avisos.filter((a) => a.assinado === false && esta(a));
    const nada = naoAssinadoNoBloco.length
      ? `${naoAssinadoNoBloco.map(nome).join(", ")} no bloco ${this.bloco}, aguardando a assinatura: nada a fazer`
      : avisos.length
        ? `aviso assinado e fora do bloco${c.estado === "concluir" ? ": vai para Concluir" : ""}`
        : "sem aviso da unidade publicadora para o bloco";
    return { incluir: incluir.map((a) => a.numero), retirar: retirar.map((a) => a.numero), nada };
  }

  /** O que o painel leu do bloco na última verificação (mostrado nos cartões de Aguardando). */
  private blocoLido: { numero: string; documentos: Set<string> } | null = null;

  /**
   * A verificação de Aguardando: lê o bloco de assinatura, relê cada processo sem cache (a assinatura pode ter vindo
   * depois da conferência) e monta a prévia do que muda no bloco. Nada é gravado aqui.
   */
  private async prepararBloco(chaves?: string[]): Promise<void> {
    const alvo = chaves ? new Set(chaves) : null;
    const candidatos = this.conf.filter((c) => c.aba === "aguardando" && (alvo ? alvo.has(c.chaveProcesso) : this.doMes(c)));
    if (!candidatos.length) return avisar("Nenhum processo para esta ação.");
    this.bloco = this.campoBloco.value.replace(/\D/g, "");
    if (!this.bloco) {
      avisar("Informe o número do bloco de assinatura.");
      this.campoBloco.focus();
      return;
    }
    this.preparando = true;
    this.desenharResultado();
    const todos = this.porProcesso();
    const periodo = periodoDa(this.base.linhas);
    const pausa = this.d.pausa ?? esperar;
    try {
      const lido = await this.d.rpc.chamar<{ bloco: BlocoConferido; documentos: string[] }>(
        "itensDoBloco",
        { numero: this.bloco, publicadora: this.publicadora },
        60_000,
      );
      const noBloco = new Set(lido.documentos);
      this.blocoLido = { numero: lido.bloco.numero, documentos: noBloco };
      const itens: ItemPrevia[] = [];
      const fora: Previa["fora"] = [];
      for (const antes of candidatos) {
        if (this.destruido) return;
        const linhas = todos.get(antes.chaveProcesso);
        if (!linhas) continue;
        const r = await this.consultarUm(linhas, true);
        if (!r.resposta) throw new Error(r.interrompida ?? "a aba do SEI não respondeu.");
        const c = conferirProcesso(linhas, r.resposta, { periodo, publicadora: this.publicadora, marcador: this.marcador });
        const { incluir, retirar, nada } = this.acertoDoBloco(c, noBloco);
        if (incluir.length && c.abertoNaPublicadora === false) {
          fora.push({
            processo: c.processo,
            motivo: `aviso sem assinatura fora do bloco, mas o processo não está aberto na ${this.publicadora}`,
          });
          continue;
        }
        if (!incluir.length && !retirar.length) {
          fora.push({ processo: c.processo, motivo: nada });
          continue;
        }
        const frases = [
          retirar.length ? `retirar do bloco ${retirar.join(", ")} (assinado): o processo vai para Concluir` : "",
          incluir.length ? `incluir no bloco ${incluir.join(", ")} (sem assinatura)` : "",
        ].filter(Boolean);
        itens.push({
          chave: c.chaveProcesso,
          processo: c.processo,
          tipo: "bloco",
          texto: "",
          detalhe: frases.join("; "),
          incluir,
          retirar,
        });
        await pausa(PAUSA_ENTRE_PROCESSOS_MS);
      }
      this.recalcular();
      this.aba = "aguardando";
      this.previa = { aba: "aguardando", bloco: lido.bloco, itens, fora };
    } catch (e) {
      this.recalcular();
      avisar(`Não foi possível verificar: ${mensagem(e)}`);
    } finally {
      this.preparando = false;
      this.atualizar();
    }
  }

  cancelarPrevia(): void {
    this.previa = null;
    this.desenharResultado();
  }

  /** Fecha o popup: a prévia é cancelada, o resultado é dispensado; durante a execução, não fecha. */
  fecharModal(): void {
    if (this.executando) return;
    this.previa = null;
    this.pergunta = null;
    this.resultados = [];
    this.interrompida = "";
    this.desenharResultado();
  }

  /** Uma confirmação simples no popup (retirar um arquivo, esvaziar a base). */
  private pergunta: { titulo: string; texto: string; rotulo: string; fazer: () => Promise<void> } | null = null;
  private perguntar(titulo: string, texto: string, rotulo: string, fazer: () => Promise<void>): void {
    this.pergunta = { titulo, texto, rotulo, fazer };
    this.desenharModal();
  }

  /** A situação de agora ainda pede a ação da prévia? */
  private aindaVale(c: Conferencia, item: ItemPrevia): boolean {
    if (item.tipo === "concluir") return c.estado === "concluir";
    if (item.tipo === "bloco") {
      const avisos = c.avisosEmUso ?? [];
      // Ausente = assinado (como na leitura).
      const assinado = (n: string) => {
        const a = avisos.find((x) => x.numero === n);
        return a ? a.assinado !== false : undefined;
      };
      return (item.retirar ?? []).every((n) => assinado(n) === true) && (item.incluir ?? []).every((n) => assinado(n) === false);
    }
    if (!c.despacho) return false;
    if (item.tipo === "gerar") return c.estado === "gerar";
    if (item.tipo === "parcial") return c.estado === "falta" && c.despacho.modo === "parcial";
    const modo = item.tipo === "retificar" ? "retificar" : "cancelar";
    return c.estado === "corrigir" && c.correcao?.modo === modo && c.correcao.aviso.numero === item.aviso;
  }

  private async registrarAcao(chave: string, a: RegistroAcao): Promise<void> {
    this.acoesFeitas[chave] = a;
    await this.d.area.gravar({ [this.chaveAcoes]: this.acoesFeitas }).catch(() => undefined);
  }

  /** Gera o despacho (e inclui no bloco); devolve o resultado, já registrado. */
  private async gerarNo(item: ItemPrevia, c: Conferencia, bloco: string): Promise<ResultadoGeracao> {
    const r = await this.d.rpc.chamar<ResultadoGeracao>(
      "gerarDespacho",
      { processo: item.processo, publicadora: this.publicadora, partes: partesDoPlano(c.despacho!), bloco },
      300_000,
    );
    await this.registrarAcao(item.chave, {
      tipo: item.tipo,
      numero: r.numero,
      idDocumento: r.idDocumento,
      etapa: r.etapa,
      bloco,
      quando: this.agora(),
      ...(r.erro ? { erro: r.erro } : {}),
    });
    return r;
  }

  /** Executa um item da prévia (o processo já relido e conferido). */
  private async executar(item: ItemPrevia, c: Conferencia, bloco: string): Promise<Resultado> {
    const res = (tom: Resultado["tom"], texto: string): Resultado => ({ processo: item.processo, tom, texto });
    if (item.tipo === "bloco") {
      const feitos: string[] = [];
      const args = { bloco, publicadora: this.publicadora };
      if (item.retirar?.length) {
        await this.d.rpc.chamar("retirarDoBloco", { ...args, documentos: item.retirar }, 120_000);
        feitos.push(`${item.retirar.join(", ")} (assinado) retirado(s) do bloco ${bloco}; o processo vai para Concluir.`);
      }
      if (item.incluir?.length) {
        try {
          await this.d.rpc.chamar("incluirNoBloco", { ...args, documentos: item.incluir }, 120_000);
        } catch (e) {
          if (!feitos.length) throw e;
          return res("pend", `${feitos.join(" ")} Mas ${item.incluir.join(", ")} não entrou no bloco: ${mensagem(e)}`);
        }
        feitos.push(`${item.incluir.join(", ")} (sem assinatura) incluído(s) no bloco ${bloco}.`);
      }
      const lido = this.blocoLido;
      if (lido?.numero === bloco) {
        for (const n of item.retirar ?? []) lido.documentos.delete(n.replace(/\D/g, "").replace(/^0+/, ""));
        for (const n of item.incluir ?? []) lido.documentos.add(n.replace(/\D/g, "").replace(/^0+/, ""));
      }
      return res("ok", feitos.join(" "));
    }
    if (item.tipo === "concluir") {
      await this.d.rpc.chamar("concluirProcesso", { processo: item.processo, publicadora: this.publicadora }, 120_000);
      await this.registrarAcao(item.chave, {
        tipo: "concluir",
        numero: "",
        idDocumento: "",
        etapa: "feito",
        bloco: "",
        quando: this.agora(),
      });
      return res("ok", `Concluído na ${this.publicadora}.`);
    }
    if (item.tipo === "retificar") {
      await this.d.rpc.chamar(
        "retificarAviso",
        { numero: item.aviso, publicadora: this.publicadora, partes: partesDoPlano(c.despacho!) },
        180_000,
      );
      await this.registrarAcao(item.chave, {
        tipo: "retificar",
        numero: item.aviso ?? "",
        idDocumento: "",
        etapa: "feito",
        bloco: "",
        quando: this.agora(),
      });
      return res("ok", `Aviso ${item.aviso} retificado.`);
    }
    const r = await this.gerarNo(item, c, bloco);
    const criado = r.etapa === "no-bloco" ? `Despacho ${r.numero} criado e incluído no bloco ${bloco}.` : "";
    const incompleto = `Despacho ${r.numero || "(sem número)"} criado, mas ${r.erro ?? "a geração não terminou"}`;
    if (item.tipo !== "substituir") return r.etapa === "no-bloco" ? res("ok", criado) : res("pend", `${incompleto} Confira no SEI.`);
    // Substituir: só cancela o aviso antigo quando o novo está escrito (no bloco ou não).
    if (r.etapa === "criado") return res("pend", `${incompleto} O aviso ${item.aviso} não foi cancelado. Confira no SEI.`);
    const motivo = `Despacho com informação incorreta de publicação; substituído pelo documento nº ${r.numero}.`;
    try {
      await this.d.rpc.chamar("cancelarAviso", { numero: item.aviso, publicadora: this.publicadora, motivo }, 120_000);
      await this.registrarAcao(item.chave, { ...this.acoesFeitas[item.chave], cancelado: { numero: item.aviso ?? "", ok: true } });
    } catch (e) {
      await this.registrarAcao(item.chave, {
        ...this.acoesFeitas[item.chave],
        cancelado: { numero: item.aviso ?? "", ok: false, erro: mensagem(e) },
      });
      return res("pend", `${criado || incompleto} Mas o aviso ${item.aviso} NÃO foi cancelado (${mensagem(e)}): cancele no SEI.`);
    }
    return r.etapa === "no-bloco"
      ? res("ok", `${criado} Aviso ${item.aviso} cancelado.`)
      : res("pend", `${incompleto} Aviso ${item.aviso} cancelado. Inclua o novo no bloco.`);
  }

  /**
   * Executa a prévia, um processo por vez: relê o processo sem cache (se a situação mudou, pula), executa,
   * registra o que foi feito e relê de novo.
   */
  async confirmarAcao(): Promise<void> {
    const p = this.previa;
    if (!p || this.rodando) return;
    this.previa = null;
    for (const i of p.itens) this.selecionados.delete(i.chave);
    this.rodando = true;
    this.executando = true;
    this.interrompida = "";
    this.cancelar = false;
    this.resultados = [];
    this.progresso = { feitos: 0, total: p.itens.length };
    this.atualizar();
    const todos = this.porProcesso();
    const periodo = periodoDa(this.base.linhas);
    const pausa = this.d.pausa ?? esperar;
    let interrompidaPor = "";
    for (const item of p.itens) {
      if (this.cancelar || this.destruido) break;
      const linhas = todos.get(item.chave);
      if (!linhas) continue;
      const anota = (r: Resultado) => this.resultados.push(r);
      // 1. O estado de agora (outra pessoa pode ter mexido depois da conferência).
      const antes = await this.consultarUm(linhas, true);
      if (!antes.resposta) {
        interrompidaPor = antes.interrompida ?? "";
        break;
      }
      const c = conferirProcesso(linhas, antes.resposta, { periodo, publicadora: this.publicadora, marcador: this.marcador });
      const feito = CRIA_DOCUMENTO.has(item.tipo) ? this.jaGerado(item.chave, antes.resposta) : null;
      const pula = (t: string) => anota({ processo: item.processo, tom: "espera", texto: `Não feito: ${t}` });
      if (feito) pula(`o ${feito.numero} já foi gerado pelo painel neste processo.`);
      else if (!this.aindaVale(c, item)) pula(`a situação mudou para "${ROTULO_ESTADO[c.estado]}".`);
      // Retirar do bloco não depende do processo estar aberto; o resto, sim.
      else if (c.abertoNaPublicadora === false && (item.tipo !== "bloco" || item.incluir?.length))
        pula(`o processo não está aberto na ${this.publicadora}.`);
      else {
        try {
          anota(await this.executar(item, c, p.bloco?.numero ?? ""));
        } catch (e) {
          const codigo = (e as { codigo?: string }).codigo;
          if (codigo === "UNIDADE_ERRADA" || codigo === "SEM_ABA" || codigo === "DESCONECTADO") {
            interrompidaPor = mensagem(e);
            break;
          }
          anota({ processo: item.processo, tom: "pend", texto: `Não feito: ${mensagem(e)}` });
        }
        // 2. Relê: o processo muda de aba.
        await this.consultarUm(linhas, true);
      }
      this.progresso.feitos++;
      this.desenharProgresso();
      this.desenharModal();
      await pausa(PAUSA_ENTRE_PROCESSOS_MS);
    }
    this.rodando = false;
    this.executando = false;
    // O resultado fica no popup até a pessoa fechar.
    this.interrompida = interrompidaPor ? `Interrompido: ${interrompidaPor}` : this.cancelar ? "Interrompido a pedido." : "";
    if (!this.resultados.length && !this.interrompida) this.interrompida = "Nada foi feito.";
    this.recalcular();
    this.atualizar();
  }

  /**
   * "Foi publicado, só faltou na planilha": o documento entra na planilha com a edição e a data informadas (marcado
   * como informado no painel), e o processo é relido (passa a "Gerar despacho").
   */
  async informarPublicacao(chave: string, documento: string, edicao: string, data: string): Promise<void> {
    if (this.rodando || !this.base.linhas.length) return;
    const ed = edicao.replace(/\D/g, "");
    const iso = normalizarData(data.trim());
    if (!ed || !iso) return avisar("Informe a edição (número) e a data da publicação (dd/mm/aaaa).");
    const doProcesso = this.porProcesso().get(chave);
    if (!doProcesso) return;
    if (doProcesso.some((l) => normDoc(l.documento) === normDoc(documento))) return avisar("Este documento já está na planilha.");
    const linha: LinhaDiario = {
      n: 0,
      processo: doProcesso[0].processo,
      chaveProcesso: chave,
      documento,
      edicao: ed,
      publicacao: iso,
      manual: true,
    };
    this.base = somarManual(this.base, linha, this.agora());
    await this.gravarBase();
    this.rodando = true;
    this.cancelar = false;
    this.progresso = { feitos: 0, total: 1 };
    this.atualizar();
    const r = await this.consultarUm(this.porProcesso().get(chave) ?? [...doProcesso, linha], true);
    this.rodando = false;
    this.recalcular();
    this.atualizar();
    if (r.interrompida) avisar(`O documento entrou na planilha, mas o processo não foi relido: ${r.interrompida}`);
  }

  /** Para depois do processo em andamento. */
  parar(): void {
    this.cancelar = true;
  }

  /** Esquece as respostas guardadas deste usuário (a planilha fica). */
  async esquecerConferencia(): Promise<void> {
    if (this.rodando) return;
    await this.d.guarda.limparConsultas(this.escopo).catch(() => undefined);
    this.registros = new Map();
    this.recalcular();
    this.atualizar();
  }

  private atualizar(): void {
    if (this.destruido) return;
    this.desenharPlanilha();
    this.desenharConferencia();
    this.desenharResultado();
  }

  // ---------- desenho ----------

  private desenharPlanilha(): void {
    const b = this.base;
    const tem = b.linhas.length > 0;
    const nos: Array<Node | null> = [];
    nos.push(
      h(
        "div",
        { class: "doe-linha-botoes" },
        h(
          "label",
          { class: "spro-botao" },
          icone("planilha", 14),
          h("span", {}, tem ? "Somar planilha" : "Escolher planilha"),
          this.entradaArquivo,
        ),
        h(
          "button",
          {
            type: "button",
            class: "spro-botao",
            onclick: () => {
              const t = this.campoColar.value;
              if (!t.trim()) return avisar("Cole as linhas da planilha primeiro.");
              void this.carregarTexto(t, "colado").then(() => {
                this.campoColar.value = "";
              });
            },
          },
          "Usar o texto colado",
        ),
      ),
      tem ? null : this.campoColar,
    );
    if (tem) {
      const vezes = repetidos(b.linhas);
      const processos = new Set(b.linhas.map((l) => l.chaveProcesso)).size;
      nos.push(
        h(
          "p",
          { class: "doe-resumo-planilha" },
          h("strong", {}, "Base de publicações"),
          ` — ${b.linhas.length} ${b.linhas.length === 1 ? "publicação" : "publicações"} em ${processos} ${processos === 1 ? "processo" : "processos"}`,
          vezes.size
            ? `; ${vezes.size} ${vezes.size === 1 ? "processo aparece" : "processos aparecem"} mais de uma vez (edições ou documentos diferentes).`
            : ".",
          " Cada planilha carregada se soma às anteriores.",
        ),
      );
      const periodo = periodoDa(b.linhas);
      if (periodo)
        nos.push(
          h(
            "p",
            { class: "doe-resumo-planilha" },
            periodo.inicio === periodo.fim
              ? `Publicações de ${dataBR(periodo.inicio)}.`
              : `Publicações de ${dataBR(periodo.inicio)} a ${dataBR(periodo.fim)}.`,
            " Pedidos para outros dias ficam como aguardando publicação.",
          ),
        );
      const quando = (ms: number) => new Date(ms).toLocaleDateString("pt-BR");
      nos.push(
        h(
          "details",
          { class: "doe-arquivos" },
          h("summary", {}, `${b.arquivos.length} ${b.arquivos.length === 1 ? "arquivo carregado" : "arquivos carregados"}`),
          h(
            "ul",
            {},
            ...b.arquivos.map((a) =>
              h(
                "li",
                { class: "doe-arquivo-item" },
                h(
                  "span",
                  {},
                  h("strong", {}, a.nome),
                  ` · ${a.linhas} ${a.linhas === 1 ? "linha" : "linhas"}${a.repetidas ? ` (+${a.repetidas} já na base)` : ""} · ${quando(a.quando)}`,
                ),
                h(
                  "button",
                  {
                    type: "button",
                    class: "spro-botao fantasma",
                    disabled: this.rodando,
                    "aria-label": `Retirar ${a.nome}`,
                    onclick: () =>
                      this.perguntar(
                        "Retirar arquivo",
                        `Retirar "${a.nome}" da base? Saem as ${a.linhas} publicações que vieram dele${a.id === ARQUIVO_MANUAL ? " (as informadas no painel)" : ""}. As leituras do SEI ficam guardadas.`,
                        "Retirar",
                        () => this.retirarArquivo(a.id),
                      ),
                  },
                  "Retirar",
                ),
              ),
            ),
          ),
          h(
            "button",
            {
              type: "button",
              class: "spro-botao perigo",
              disabled: this.rodando,
              onclick: () =>
                this.perguntar(
                  "Esvaziar a base",
                  `Esvaziar a base de publicações? Saem as ${b.linhas.length} publicações de ${b.arquivos.length} arquivo(s). As leituras do SEI e o registro do que o painel gerou ficam guardados.`,
                  "Esvaziar",
                  () => this.esvaziarBase(),
                ),
            },
            "Esvaziar a base",
          ),
        ),
      );
      const u = this.ultimoArquivo;
      if (u)
        nos.push(
          h(
            "p",
            { class: "doe-apoio" },
            `Último arquivo (${u.nome}): ${u.novas} ${u.novas === 1 ? "publicação nova" : "publicações novas"}${u.repetidas ? `, ${u.repetidas} já estavam na base` : ""}.`,
          ),
        );
      if (u?.problemas.length) {
        nos.push(
          h(
            "details",
            { class: "doe-problemas" },
            h("summary", {}, `${u.problemas.length} ${u.problemas.length === 1 ? "linha com problema" : "linhas com problema"}`),
            h("ul", {}, ...u.problemas.slice(0, 50).map((x) => h("li", {}, x.n ? `Linha ${x.n}: ${x.texto}` : x.texto))),
          ),
        );
      }
      nos.push(h("details", { class: "doe-colar-depois" }, h("summary", {}, "Colar outra planilha"), this.campoColar));
    }
    nos.push(
      h("label", { class: "doe-rotulo" }, "Unidade publicadora (a que avisa a publicação)", this.campoUnidade),
      h(
        "label",
        { class: "doe-rotulo" },
        "Marcador de matéria inserida no Diário",
        this.campoMarcador,
        h("span", { class: "doe-apoio" }, "Pedido com este marcador e fora da planilha fica como aguardando a edição."),
      ),
    );
    this.cartaoPlanilha.replaceChildren(...(nos.filter(Boolean) as Node[]));
  }

  /** Os comandos da conferência e a planilha de controle. */
  private desenharConferencia(): void {
    if (!this.base.linhas.length) {
      this.cartaoConferencia.hidden = true;
      return;
    }
    this.cartaoConferencia.hidden = false;
    const total = this.porProcesso().size;
    const feitos = this.jaConferidos();
    const botoes = h("div", { class: "doe-linha-botoes" });
    if (this.rodando)
      botoes.append(
        h("button", { type: "button", class: "spro-botao perigo", onclick: () => this.parar() }, icone("cancelar", 14), "Parar"),
      );
    else {
      botoes.append(
        h(
          "button",
          { type: "button", class: "spro-botao primario", disabled: feitos >= total, onclick: () => void this.conferir("continuar") },
          icone("atualizar", 14),
          feitos ? "Continuar" : "Conferir",
        ),
      );
      if (feitos)
        botoes.append(
          h("button", { type: "button", class: "spro-botao fantasma", onclick: () => void this.conferir("tudo") }, "Conferir tudo de novo"),
        );
    }
    this.cartaoConferencia.replaceChildren(
      h(
        "p",
        { class: "doe-apoio" },
        `${feitos} de ${total} ${total === 1 ? "processo conferido" : "processos conferidos"} (o andamento fica guardado). ` +
          `A conferência só lê o SEI e vale para a ${this.publicadora} em qualquer unidade logada; as ações pedem o SEI na ${this.publicadora}.`,
      ),
      botoes,
      h(
        "div",
        { class: "doe-linha-botoes" },
        h(
          "button",
          { type: "button", class: "spro-botao", disabled: !feitos, onclick: () => this.exportar() },
          icone("baixar", 14),
          "Baixar planilha de controle (.xlsx)",
        ),
      ),
    );
  }

  private desenharProgresso(): void {
    const { feitos, total } = this.progresso;
    this.barra.max = Math.max(1, total);
    this.barra.value = feitos;
    this.barraTexto.textContent = `${feitos}/${total} processos`;
  }

  private desenharResultado(): void {
    this.desenharModal();
    if (!this.conf.length && !this.rodando) {
      this.cartaoResultado.replaceChildren(
        h("p", { class: "spro-lista-dica" }, "Carregue a planilha e toque em Conferir. A aba do SEI aberta nesta janela faz as consultas."),
      );
      return;
    }
    const nos: Node[] = [];
    // Durante uma ação no SEI, o andamento fica no popup.
    if (this.rodando && !this.executando) {
      this.desenharProgresso();
      nos.push(h("div", { class: "doe-progresso", role: "status" }, this.barra, this.barraTexto));
    }
    const meses = mesesDa(this.base.linhas);
    if (meses.length > 1)
      nos.push(
        h(
          "label",
          { class: "doe-rotulo-linha doe-mes" },
          "Publicações de",
          h(
            "select",
            {
              class: "spro-campo",
              "aria-label": "Mês das publicações",
              onchange: (ev) => {
                this.mes = (ev.target as HTMLSelectElement).value;
                this.aba = null;
                this.mostrando = POR_PAGINA;
                this.desenharResultado();
              },
            },
            h("option", { value: "", ...(this.mes ? {} : { selected: true }) }, "todos os meses"),
            ...meses.map((m) => h("option", { value: m, ...(m === this.mes ? { selected: true } : {}) }, nomeDoMes(m))),
          ),
        ),
      );
    const lidos = this.conf.filter((c) => c.estado !== "nao-consultado" && this.doMes(c));
    const porAba = resumir(lidos).porAba;
    const aba = this.abaAtual();
    const botaoAba = (a: Aba) =>
      h(
        "button",
        {
          type: "button",
          role: "tab",
          class: `doe-aba doe-aba-${TOM[a]}${porAba[a] ? "" : " doe-aba-vazia"}`,
          "aria-selected": String(a === aba),
          "data-aba": a,
          onclick: () => {
            this.aba = a;
            this.mostrando = POR_PAGINA;
            this.desenharResultado();
          },
        },
        a === "resolvidos" ? icone("check", 14) : null,
        h("span", {}, ROTULO_ABA[a]),
        h("strong", {}, String(porAba[a])),
      );
    // Três linhas: o fluxo (gerar > aguardando > concluir), o que pede análise e o êxito.
    nos.push(
      h(
        "div",
        { class: "doe-abas", role: "tablist", "aria-label": "Situação dos processos" },
        ...LINHAS_ABAS.map((linha, i) =>
          h(
            "div",
            { class: `doe-abas-linha doe-abas-linha-${i + 1}`, role: "presentation" },
            ...linha.flatMap((a, j) =>
              i === 0 && j > 0 ? [h("span", { class: "doe-seta", "aria-hidden": "true" }, "›"), botaoAba(a)] : [botaoAba(a)],
            ),
          ),
        ),
      ),
    );
    const naoConferidos = this.conf.filter((c) => c.estado === "nao-consultado" && this.doMes(c)).length;
    nos.push(
      h(
        "div",
        { class: "doe-aba-topo", role: "tabpanel" },
        h("p", { class: "doe-apoio" }, EXPLICA_ABA[aba]),
        porAba[aba] && !this.rodando
          ? h(
              "button",
              { type: "button", class: "spro-botao fantasma", onclick: () => void this.conferir("aba") },
              icone("atualizar", 14),
              "Reconferir esta aba",
            )
          : null,
      ),
    );
    const visiveis = lidos.filter((c) => c.aba === aba);
    if (LOTE[aba] || aba === "falta") nos.push(...this.desenharAcoes(aba, visiveis));
    if (aba === "nao-lidos" && naoConferidos)
      nos.push(h("p", { class: "doe-apoio" }, `${naoConferidos} ainda não conferidos (Continuar consulta).`));
    nos.push(
      h(
        "div",
        { class: "doe-legenda", "aria-label": "Legenda do semáforo" },
        ...(
          [
            ["verde", "conferido"],
            ["amarelo", "observação"],
            ["vermelho", "corrigir ou decidir"],
          ] as const
        ).map(([cor, t]) => h("span", {}, h("span", { class: `doe-luz doe-luz-${cor}` }), t)),
      ),
    );
    const pagina = visiveis.slice(0, this.mostrando);
    nos.push(
      pagina.length
        ? h("ul", { class: "doe-lista" }, ...pagina.map((c) => this.desenharProcesso(c)))
        : h("p", { class: "spro-lista-dica" }, this.rodando ? "Consultando…" : "Nenhum processo nesta situação."),
    );
    if (visiveis.length > pagina.length)
      nos.push(
        h(
          "button",
          {
            type: "button",
            class: "spro-botao doe-mais",
            onclick: () => {
              this.mostrando += POR_PAGINA;
              this.desenharResultado();
            },
          },
          `Mostrar mais ${Math.min(POR_PAGINA, visiveis.length - pagina.length)} (de ${visiveis.length - pagina.length} restantes)`,
        ),
      );
    this.cartaoResultado.replaceChildren(...nos);
  }

  /** A barra das abas com ação (gerar, aguardando, corrigir, falta, concluir): o bloco, os botões em lote e a seleção. */
  private desenharAcoes(aba: Aba, visiveis: Conferencia[]): Node[] {
    const ocupado = this.rodando || this.preparando;
    const sigla = this.publicadora;
    const l = LOTE[aba];
    const comBloco = aba === "gerar" || aba === "corrigir" || aba === "falta" || aba === "aguardando";
    this.botoesLote = [];
    const botoes = (l?.lotes ?? []).map((lote) => {
      const doLote = visiveis.filter((c) => !lote.filtro || lote.filtro(c)).map((c) => c.chaveProcesso);
      const marcados = () => doLote.filter((k) => this.selecionados.has(k));
      const algumMarcado = () => visiveis.some((c) => this.selecionados.has(c.chaveProcesso));
      // Com algo marcado na aba, cada botão vale para os marcados do seu tipo; sem nada marcado, para todos do tipo.
      const alvo = () => (algumMarcado() ? marcados() : doLote);
      const rotulo = () =>
        this.preparando
          ? "Conferindo no SEI…"
          : algumMarcado()
            ? `${lote.selecionados} (${marcados().length})`
            : `${lote.todos} (${doLote.length})`;
      const el = h(
        "button",
        {
          type: "button",
          class: "spro-botao primario doe-lote",
          disabled: ocupado || !doLote.length,
          onclick: () => {
            const a = alvo();
            if (!a.length) return avisar("Nenhum processo marcado para esta ação.");
            void this.prepararAcao(lote.pedido, a);
          },
        },
        icone(lote.pedido === "concluir" ? "check" : "documento", 14),
        h("span", {}, rotulo()),
      );
      this.botoesLote.push({ el, rotulo });
      return el;
    });
    const daAba = visiveis.map((c) => c.chaveProcesso);
    const marcarTodos = (sim: boolean) => {
      for (const k of daAba)
        if (sim) this.selecionados.add(k);
        else this.selecionados.delete(k);
      this.desenharResultado();
    };
    const partes: Array<Node | null> = [
      comBloco ? h("div", { class: "doe-gerar" }, h("label", { class: "doe-rotulo-linha" }, "Bloco de assinatura", this.campoBloco)) : null,
      botoes.length ? h("div", { class: "doe-gerar" }, ...botoes) : null,
      l && daAba.length
        ? h(
            "div",
            { class: "doe-selecao" },
            h(
              "button",
              { type: "button", class: "spro-botao fantasma", disabled: ocupado, onclick: () => marcarTodos(true) },
              "Marcar todos",
            ),
            h(
              "button",
              { type: "button", class: "spro-botao fantasma", disabled: ocupado, onclick: () => marcarTodos(false) },
              "Desmarcar",
            ),
          )
        : null,
      h(
        "p",
        { class: "doe-apoio" },
        `${l ? `${l.explica} Marque os processos para agir só neles; sem nenhum marcado, vale a aba inteira.` : "Decida processo a processo: se o documento saiu sem constar na planilha, informe a edição e a data; se não saiu, gere o despacho parcial."} Exige o SEI logado na ${sigla}. Antes de gravar, pede a confirmação.`,
      ),
    ];
    return partes.filter(Boolean) as Node[];
  }

  /**
   * O popup: a prévia de uma ação (o que vai acontecer, Confirmar/Cancelar), o andamento enquanto executa e o
   * resultado no fim (Fechar). Também as confirmações simples (retirar arquivo, esvaziar a base).
   */
  private desenharModal(): void {
    const sigla = this.publicadora;
    const titulo = h("h2", { class: "doe-modal-titulo", id: "doe-modal-titulo" });
    const corpo: Array<Node | null> = [];
    const rodape: Node[] = [];
    const botaoFechar = (rotulo = "Fechar") =>
      h("button", { type: "button", class: "spro-botao", onclick: () => this.fecharModal() }, rotulo);
    const q = this.pergunta;
    const p = this.previa;
    if (q) {
      titulo.textContent = q.titulo;
      corpo.push(h("p", {}, q.texto));
      rodape.push(
        botaoFechar("Cancelar"),
        h(
          "button",
          {
            type: "button",
            class: "spro-botao perigo doe-modal-ok",
            onclick: () => {
              this.pergunta = null;
              this.desenharModal();
              void q.fazer();
            },
          },
          q.rotulo,
        ),
      );
    } else if (p) {
      const conta = (t: TipoAcao) => p.itens.filter((i) => i.tipo === t).length;
      const somaBloco = (k: "incluir" | "retirar") => p.itens.reduce((n, i) => n + (i[k]?.length ?? 0), 0);
      const frases = [
        conta("gerar") ? `criar ${conta("gerar")} despacho(s)` : "",
        conta("parcial") ? `criar ${conta("parcial")} despacho(s) parcial(is)` : "",
        conta("retificar") ? `retificar ${conta("retificar")} aviso(s) sem assinatura` : "",
        conta("substituir") ? `gerar ${conta("substituir")} despacho(s) novo(s) e cancelar o(s) aviso(s) assinado(s)` : "",
        conta("concluir") ? `concluir ${conta("concluir")} processo(s) na ${sigla}` : "",
        ...(conta("bloco")
          ? [
              somaBloco("retirar") ? `retirar ${somaBloco("retirar")} aviso(s) assinado(s) do bloco (os processos vão para Concluir)` : "",
              somaBloco("incluir") ? `incluir ${somaBloco("incluir")} aviso(s) sem assinatura no bloco` : "",
            ]
          : []),
      ].filter(Boolean);
      titulo.textContent = "Confirmar a ação no SEI";
      corpo.push(
        h(
          "section",
          { class: "doe-previa", "aria-label": "Prévia" },
          h("p", { class: "doe-apoio" }, "Nada foi gravado ainda."),
          h(
            "p",
            {},
            `Vai ${frases.join("; ") || "fazer nada"}`,
            p.bloco
              ? h(
                  "span",
                  {},
                  ". Bloco ",
                  h("strong", {}, p.bloco.numero),
                  `${p.bloco.descricao ? ` (${p.bloco.descricao})` : ""}, ${p.bloco.estado.toLowerCase() || "estado não informado"}.`,
                )
              : ".",
          ),
          conta("substituir")
            ? h(
                "p",
                { class: "doe-apoio" },
                "Motivo do cancelamento: Despacho com informação incorreta de publicação; substituído pelo documento nº (o novo).",
              )
            : null,
          ...p.itens.map((i) =>
            i.texto
              ? h(
                  "details",
                  { class: "doe-modelo", ...(p.itens.length === 1 ? { open: true } : {}) },
                  h("summary", {}, `${i.processo}: ${i.detalhe}`),
                  h("p", { class: "doe-trecho" }, i.texto),
                )
              : h("div", { class: "doe-apoio" }, `${i.processo}: ${i.detalhe}`),
          ),
          p.fora.length
            ? h(
                "div",
                { class: "doe-apoio" },
                h("strong", {}, "Ficam de fora: "),
                h("ul", {}, ...p.fora.map((f) => h("li", {}, `${f.processo}: ${f.motivo}`))),
              )
            : null,
        ),
      );
      rodape.push(
        botaoFechar("Cancelar"),
        h(
          "button",
          {
            type: "button",
            class: "spro-botao primario doe-modal-ok",
            disabled: !p.itens.length,
            onclick: () => void this.confirmarAcao(),
          },
          icone("check", 14),
          `Confirmar (${p.itens.length})`,
        ),
      );
    } else if (this.executando) {
      titulo.textContent = "Gravando no SEI…";
      this.desenharProgresso();
      corpo.push(
        h("div", { class: "doe-progresso", role: "status" }, this.barra, this.barraTexto),
        h("p", { class: "doe-apoio" }, "Não feche o SEI nem troque de unidade até terminar."),
        this.listaResultados(),
      );
      rodape.push(h("button", { type: "button", class: "spro-botao perigo", onclick: () => this.parar() }, icone("cancelar", 14), "Parar"));
    } else if (this.resultados.length || this.interrompida) {
      const ok = this.resultados.filter((r) => r.tom === "ok").length;
      titulo.textContent = `Resultado: ${ok} de ${this.resultados.length} feito(s)`;
      corpo.push(this.interrompida ? h("p", { class: "doe-aviso" }, icone("alerta", 12), this.interrompida) : null, this.listaResultados());
      rodape.push(botaoFechar());
    }
    const aberto = rodape.length > 0;
    const estava = !this.veu.hidden;
    this.veu.hidden = !aberto;
    if (!aberto) {
      this.modal.replaceChildren();
      return;
    }
    this.modal.setAttribute("aria-labelledby", "doe-modal-titulo");
    this.modal.replaceChildren(
      h(
        "header",
        { class: "doe-modal-topo" },
        titulo,
        this.executando
          ? null
          : h(
              "button",
              {
                type: "button",
                class: "spro-botao-icone",
                "aria-label": "Fechar",
                title: "Fechar (Esc)",
                onclick: () => this.fecharModal(),
              },
              icone("fechar", 16),
            ),
      ),
      h("div", { class: "doe-modal-corpo" }, ...(corpo.filter(Boolean) as Node[])),
      h("div", { class: "doe-modal-rodape" }, ...rodape),
    );
    if (!estava) (this.modal.querySelector<HTMLElement>(".doe-modal-ok") ?? this.modal).focus?.({ preventScroll: true });
  }

  /** O que aconteceu em cada processo na execução (no popup). */
  private listaResultados(): Node {
    return h(
      "ul",
      { class: "doe-resultados", "aria-label": "Resultado" },
      ...this.resultados.map((r) => h("li", { class: `doe-res doe-res-${r.tom}` }, h("strong", {}, r.processo), ` ${r.texto}`)),
    );
  }

  /** Aguardando: os avisos do processo estão no bloco lido na última verificação? */
  private linhaDoBloco(c: Conferencia): Node | null {
    const lido = this.blocoLido;
    const avisos = c.avisosEmUso ?? [];
    if (!lido || c.aba !== "aguardando" || !avisos.length) return null;
    const partes = avisos.map((a) => {
      const esta = lido.documentos.has(a.numero.replace(/\D/g, "").replace(/^0+/, ""));
      const ass = a.assinado === false ? "sem assinatura" : "assinado";
      return `${nome(a)}, ${ass}, ${esta ? "no" : "fora do"} bloco ${lido.numero}`;
    });
    return h("div", { class: "doe-apoio doe-no-bloco" }, `${partes.join("; ")}.`);
  }

  /** O que o painel já fez no processo, em uma linha. */
  private linhaDaAcao(a: RegistroAcao): string {
    const quando = new Date(a.quando).toLocaleDateString("pt-BR");
    if (a.tipo === "concluir") return `Concluído pelo painel em ${quando}.`;
    if (a.tipo === "retificar") return `Aviso ${a.numero} retificado pelo painel em ${quando}.`;
    const base = `Gerado pelo painel em ${quando}: ${a.numero || "(sem número)"}${a.bloco ? `, bloco ${a.bloco}` : ""}${a.erro ? ` (incompleto: ${a.erro})` : ""}`;
    if (!a.cancelado) return `${base}.`;
    return a.cancelado.ok
      ? `${base}; aviso ${a.cancelado.numero} cancelado.`
      : `${base}; o aviso ${a.cancelado.numero} NÃO foi cancelado (${a.cancelado.erro ?? "erro"}): cancele no SEI.`;
  }

  /** Os botões de ação do cartão, conforme a situação. */
  private botoesDoCartao(c: Conferencia): Node | null {
    if (this.rodando) return null;
    const k = c.chaveProcesso;
    const b = (rotulo: string, pedido: PedidoAcao, ic: "documento" | "check" | "lapis") =>
      h(
        "button",
        { type: "button", class: "spro-botao", disabled: this.preparando, onclick: () => void this.prepararAcao(pedido, [k]) },
        icone(ic, 14),
        rotulo,
      );
    if (c.estado === "gerar") return h("div", { class: "doe-linha-botoes" }, b("Gerar este despacho", "gerar", "documento"));
    if (c.estado === "concluir") return h("div", { class: "doe-linha-botoes" }, b("Concluir este processo", "concluir", "check"));
    if (c.aba === "aguardando" && c.avisosEmUso?.length)
      return h("div", { class: "doe-linha-botoes" }, b("Verificar assinatura e bloco", "bloco", "check"));
    if (c.estado === "corrigir" && c.correcao)
      return h(
        "div",
        { class: "doe-linha-botoes" },
        b(c.correcao.modo === "retificar" ? "Retificar este aviso" : "Substituir este aviso", "corrigir", "lapis"),
      );
    if (c.estado !== "falta") return null;
    const faltam = c.naoPublicados.filter((n) => !n.aguardando);
    return h(
      "div",
      { class: "doe-decisao" },
      ...faltam.map((n) => {
        const edicao = h("input", {
          type: "text",
          inputmode: "numeric",
          class: "spro-campo doe-edicao",
          placeholder: "edição",
          "aria-label": `Edição em que saiu ${n.documento}`,
        });
        const data = h("input", {
          type: "text",
          class: "spro-campo doe-data",
          placeholder: "dd/mm/aaaa",
          "aria-label": `Data em que saiu ${n.documento}`,
        });
        return h(
          "div",
          { class: "doe-linha-botoes", "data-documento": n.documento },
          h("span", { class: "doe-apoio" }, `${nomeDoc(n.titulo, n.documento)} saiu na`),
          edicao,
          data,
          h(
            "button",
            {
              type: "button",
              class: "spro-botao",
              onclick: () => void this.informarPublicacao(k, n.documento, edicao.value, data.value),
            },
            "Foi publicado",
          ),
        );
      }),
      c.despacho
        ? h("div", { class: "doe-linha-botoes" }, b("Não foi publicado: gerar despacho parcial", "parcial", "documento"))
        : h("div", { class: "doe-apoio" }, "Sem ato publicado a anunciar: aguarde a publicação do que falta."),
    );
  }

  private desenharProcesso(c: Conferencia): HTMLLIElement {
    const tom = TOM[c.aba];
    const abrir = (novaAba: boolean) =>
      void this.d.rpc.chamar("abrirProcesso", { protocolo: c.processo, novaAba }).catch((e) => avisar(mensagem(e)));
    const sigla = this.publicadora;
    const onde =
      c.abertoEm === null
        ? null
        : c.abertoEm.length
          ? `Aberto em: ${c.abertoEm.join(", ")}${c.abertoNaPublicadora ? "" : ` (não está aberto na ${sigla})`}`
          : "Não está aberto em nenhuma unidade.";
    const texto = c.despacho ? textoDoDespacho(partesDoPlano(c.despacho)) : "";
    return h(
      "li",
      { class: `doe-proc doe-proc-${tom}`, "data-estado": c.estado },
      h(
        "div",
        { class: "doe-proc-topo" },
        h(
          "div",
          { class: "doe-processo-num" },
          h(
            "button",
            { type: "button", class: "doe-numero", title: "Abrir o processo", onclick: (ev) => abrir(!!(ev as MouseEvent).ctrlKey) },
            c.processo,
          ),
          acoesDoNumero({
            protocolo: c.processo,
            doc: this.raiz.ownerDocument,
            aoAbrirNovaAba: () => abrir(true),
            copiar: (t) => this.d.copiar(t),
            compacto: true,
          }),
        ),
        h(
          "span",
          { class: "doe-topo-dir" },
          LOTE[c.aba] && !this.rodando
            ? h("input", {
                type: "checkbox",
                class: "doe-marcar",
                checked: this.selecionados.has(c.chaveProcesso),
                "aria-label": `Selecionar ${c.processo}`,
                title: "Selecionar para a ação em lote",
                onchange: (ev) => {
                  if ((ev.target as HTMLInputElement).checked) this.selecionados.add(c.chaveProcesso);
                  else this.selecionados.delete(c.chaveProcesso);
                  for (const b of this.botoesLote) b.el.querySelector("span")!.textContent = b.rotulo();
                },
              })
            : null,
          c.estado === "gerar" && c.despacho
            ? h("span", { class: `doe-selo doe-selo-modo doe-selo-${c.despacho.modo}` }, ROTULO_MODO[c.despacho.modo])
            : null,
          h("span", { class: `doe-selo doe-selo-${tom}` }, ROTULO_ABA[c.aba]),
        ),
      ),
      h("div", { class: "doe-estado" }, ROTULO_ESTADO[c.estado]),
      c.acao ? h("div", { class: "doe-acao" }, h("strong", {}, "Ação: "), c.acao) : null,
      onde ? h("div", { class: "doe-apoio" }, onde) : null,
      this.linhaDoBloco(c),
      this.acoesFeitas[c.chaveProcesso] ? h("div", { class: "doe-apoio" }, this.linhaDaAcao(this.acoesFeitas[c.chaveProcesso])) : null,
      this.botoesDoCartao(c),
      c.detalhe ? h("div", { class: "doe-apoio" }, c.detalhe) : null,
      this.desenharSemaforo(c),
      ...c.avisos.map((a) => h("div", { class: "doe-aviso" }, icone("alerta", 12), a)),
      texto
        ? h(
            "details",
            { class: "doe-modelo" },
            h(
              "summary",
              {},
              c.estado === "corrigir"
                ? "Texto correto do aviso"
                : c.estado === "falta"
                  ? "Despacho parcial (se não foi publicado)"
                  : "Texto do despacho",
            ),
            h("p", { class: "doe-trecho" }, texto),
            h(
              "button",
              {
                type: "button",
                class: "spro-botao fantasma",
                onclick: () => void this.d.copiar(texto).then((ok) => avisar(ok ? "Texto copiado." : "Não foi possível copiar.")),
              },
              icone("copiar", 14),
              "Copiar o texto",
            ),
          )
        : null,
      c.despachos.length
        ? h(
            "details",
            { class: "doe-despachos" },
            h("summary", {}, `${c.despachos.length} ${c.despachos.length === 1 ? "despacho de publicação" : "despachos de publicação"}`),
            ...c.despachos.map((d) =>
              h(
                "div",
                { class: "doe-despacho" },
                h(
                  "div",
                  { class: "doe-apoio" },
                  `${nome(d)}${d.unidade ? ` · ${d.unidade}` : ""} · ${d.classe === "aviso" ? "aviso" : "solicitação"}${d.assinado === false ? " · sem assinatura" : ""}`,
                ),
                h("p", { class: "doe-trecho" }, d.trecho),
              ),
            ),
          )
        : null,
    );
  }

  /**
   * O semáforo do processo: uma linha por documento (os da planilha e os pedidos sem publicação), com uma luz geral
   * e as três conferências: publicado (planilha), solicitado (despacho de pedido) e o aviso da unidade publicadora.
   */
  private desenharSemaforo(c: Conferencia): HTMLTableElement | null {
    if (!c.documentos.length && !c.naoPublicados.length) return null;
    const sigla = this.publicadora;
    const ROTULO_LUZ: Record<Semaforo, string> = {
      verde: "Conferido",
      amarelo: "Há observação",
      vermelho: "Corrigir ou decidir",
      cinza: "Não conferido",
    };
    const luz = (cor: Semaforo) =>
      h("span", { class: `doe-luz doe-luz-${cor}`, role: "img", "aria-label": ROTULO_LUZ[cor], title: ROTULO_LUZ[cor] });
    type Marca = "sim" | "nao" | "espera" | "talvez" | "nada";
    const marca = (m: Marca, dica: string) =>
      h(
        "span",
        { class: `doe-marca doe-marca-${m}`, role: "img", "aria-label": dica, title: dica },
        m === "sim" ? icone("check", 13) : m === "nao" ? icone("fechar", 13) : m === "talvez" ? "?" : m === "espera" ? "…" : "–",
      );
    const lido = c.aba !== "nao-lidos";
    const linhas: HTMLTableRowElement[] = [];
    const obs = (avisos: string[]) => {
      for (const a of avisos)
        linhas.push(
          h(
            "tr",
            { class: "doe-sem-obs" },
            h("td", {}),
            h("td", { colspan: "4" }, h("div", { class: "doe-aviso" }, icone("alerta", 12), a)),
          ),
        );
    };
    for (const d of c.documentos) {
      const l = d.linha;
      const apoio = [l.edicao ? `Diário ${l.edicao}` : "", l.publicacao ? dataBR(l.publicacao) : "", l.manual ? "informado no painel" : ""]
        .filter(Boolean)
        .join(" · ");
      const solic: [Marca, string] = !lido
        ? ["nada", "Processo não lido"]
        : d.solicitacao
          ? ["sim", `Solicitado em ${nome(d.solicitacao)}`]
          : ["nao", "Nenhum despacho pede a publicação deste documento"];
      const goof: [Marca, string] = !lido
        ? ["nada", "Processo não lido"]
        : d.divergente
          ? ["nao", `O aviso da ${sigla} diverge da planilha`]
          : d.omitido
            ? ["nao", `O aviso da ${sigla} desta edição deixou o ato de fora`]
            : d.avisoDoc
              ? d.avisoDoc.assinado === false
                ? ["espera", `No aviso ${nome(d.avisoDoc)}, ainda sem assinatura`]
                : ["sim", `Avisado em ${nome(d.avisoDoc)}`]
              : d.aviso === "nao-avisado" && d.semaforo === "amarelo" && d.avisos.some((a) => a.includes("não lista os atos"))
                ? ["talvez", `O aviso da ${sigla} não lista os atos`]
                : ["espera", `Falta o despacho da ${sigla}`];
      linhas.push(
        h(
          "tr",
          { class: `doe-sem doe-sem-${d.semaforo}` },
          h("td", {}, luz(d.semaforo)),
          h(
            "td",
            {},
            h("div", { class: "doe-sem-nome" }, nomeDoc(d.titulo, l.documento)),
            apoio ? h("div", { class: "doe-apoio" }, apoio) : null,
          ),
          h("td", {}, marca("sim", "Publicado no Diário (está na planilha)")),
          h("td", {}, marca(...solic)),
          h("td", {}, marca(...goof)),
        ),
      );
      obs(d.avisos);
    }
    for (const n of c.naoPublicados) {
      linhas.push(
        h(
          "tr",
          { class: `doe-sem doe-sem-${n.semaforo}` },
          h("td", {}, luz(n.semaforo)),
          h(
            "td",
            {},
            h("div", { class: "doe-sem-nome" }, nomeDoc(n.titulo, n.documento)),
            h(
              "div",
              { class: "doe-apoio" },
              `${n.aguardando ? "Solicitado, aguardando publicação" : "Solicitado, ausente da planilha"} · pedido em ${nome(n.solicitacao)}`,
            ),
          ),
          h("td", {}, n.aguardando ? marca("espera", "Aguardando publicação") : marca("nao", "Não está na planilha do Diário")),
          h("td", {}, marca("sim", `Solicitado em ${nome(n.solicitacao)}`)),
          h("td", {}, n.motivo === "parcial" ? marca("sim", "Anunciado como a publicar no aviso parcial") : marca("nada", "Sem aviso")),
        ),
      );
      obs(n.avisos);
    }
    return h(
      "table",
      { class: "doe-semaforo" },
      h(
        "thead",
        {},
        h(
          "tr",
          {},
          h("th", { "aria-label": "Situação" }),
          h("th", {}, "Documento"),
          h("th", { title: "Publicado no Diário (planilha)" }, "Publ."),
          h("th", { title: "Solicitação de publicação no processo" }, "Solic."),
          h("th", { title: `Aviso da ${sigla}` }, sigla),
        ),
      ),
      h("tbody", {}, ...linhas),
    );
  }

  // ---------- saída ----------

  /** A planilha de controle: as mesmas abas do painel (ver modelo/relatorio.ts). */
  exportar(): void {
    const abas = montarRelatorio({
      conferencias: this.conf,
      publicadora: this.publicadora,
      nomePlanilha: this.base.arquivos.map((a) => a.nome).join(", "),
      geradoEm: new Date(this.agora()),
    });
    const hoje = new Date(this.agora());
    const nome = `controle-diario-oficial-${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, "0")}-${String(hoje.getDate()).padStart(2, "0")}.xlsx`;
    this.d.baixarBytes(nome, gerarXlsx(abas), MIME_XLSX);
  }
}
