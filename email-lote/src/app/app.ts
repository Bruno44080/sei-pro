/**
 * A aba "E-mail em Lote" do painel lateral. Percorre os ofícios do processo, lê o destinatário do cabeçalho de cada
 * um, acha o e-mail dele na planilha (nome e e-mail) e envia o ofício pelo e-mail do SEI, um por vez.
 *
 * Passos na tela:
 *   1. Processo: o aberto na tela (ou outro, digitado). A leitura traz os ofícios, o cabeçalho de cada um assinado e
 *      os e-mails já registrados no processo (para não reenviar o que já foi).
 *   2. Planilha (.xlsx ou .csv) com nome e e-mail.
 *   3. Mensagem: remetente, assunto e texto com ##campos##, nível de acesso, anexos extras (ex.: o convite em PDF).
 *   4. Conferência: um cartão por ofício, com o destinatário lido e o e-mail achado. Nome parecido ou ambíguo pede
 *      conferência; a pessoa pode digitar ou escolher outro e-mail. Só vai o que está marcado.
 *   5. Envio, com confirmação, um e-mail por ofício. O relatório sai em CSV.
 *
 * Proteções: só ofício assinado; já enviado (por esta função ou citado num e-mail do processo) começa desmarcado;
 * envio "não confirmado" também é registrado e nunca é refeito sozinho; sessão expirada ou aba fechada param o lote.
 *
 * Não toca o navegador direto (armazenamento, download, confirmação e a aba do SEI chegam por `DepsApp`), então roda
 * inteiro nos testes com linkedom.
 */

import type { Area } from "@comum/armazenamento/area";
import { gerarCsv } from "@comum/csv";
import type { Rpc } from "@comum/ponte/rpc";
import { h, icone } from "@comum/ui/dom";
import { lerTabela } from "@doe/modelo/planilha";
import { lerXlsx } from "@doe/modelo/xlsx";
import {
  ASSUNTO_PADRAO,
  chaveEnviados,
  chaveEscopo,
  chavePreferencias,
  MENSAGEM_PADRAO,
  PAUSA_ENTRE_ENVIOS_MS,
  PAUSA_ENTRE_LEITURAS_MS,
} from "../modelo/constantes";
import { type Casamento, type Contato, type Contatos, lerContatos, procurar, separarEmails } from "../modelo/contatos";
import { CAMPOS, camposDesconhecidos, DESCRICAO_CAMPO, montarAssunto, preencher, valoresDe } from "../modelo/mensagem";
import type {
  ContextoEmail,
  DocResumo,
  EmailLido,
  Enviado,
  ListaProcesso,
  NivelEmail,
  OficioLido,
  OficioListado,
  OpcoesFormulario,
  ResultadoEnvio,
} from "../modelo/tipos";

export interface DepsApp {
  ctx: ContextoEmail;
  area: Area;
  /** `listar`, `lerOficio`, `lerEmail`, `opcoes` e `enviar`, atendidos pela aba do SEI. */
  rpc: Pick<Rpc, "chamar">;
  confirmar(texto: string, rotuloOk: string): Promise<boolean>;
  baixar(nome: string, conteudo: string, tipo: string): void;
  /** Pausa entre envios e leituras (as provas passam uma vazia). */
  pausa?(ms: number): Promise<void>;
  agora?(): number;
}

interface Preferencias {
  assunto: string;
  mensagem: string;
  nivel: NivelEmail;
  hipotese: string;
  remetente: string;
}

type Origem = "planilha" | "manual" | "nenhuma";
type Estado = "aguardando" | "enviando" | "enviado" | "nao-confirmado" | "falhou";

export interface Item {
  of: OficioListado;
  lido?: OficioLido;
  erroLeitura?: string;
  casamento?: Casamento;
  emails: string[];
  origem: Origem;
  /** Texto do campo de e-mail quando não tem e-mail válido (para não apagar o que a pessoa digita). */
  digitado?: string;
  incluir: boolean;
  /** Já enviado antes: pelo registro desta função ou citado num e-mail do processo. */
  jaEnviado?: string;
  estado: Estado;
  resultado?: string;
  verPrevia?: boolean;
}

type Filtro = "todos" | "conferir" | "marcados" | "enviados";

const mensagem = (e: unknown): string => (e instanceof Error ? e.message : String(e));
const codigo = (e: unknown): string => String((e as { codigo?: unknown })?.codigo ?? "");
const esperar = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
const PRAZO_LEITURA = 60_000;
const PRAZO_ENVIO = 180_000;
/** Erros que valem para o lote inteiro: parar em vez de tentar o próximo. */
const FATAIS = new Set(["SEI_SESSAO_EXPIRADA", "SEM_ABA", "DESCONECTADO"]);

const NOME_SITUACAO: Record<OficioListado["situacao"], string> = {
  pronto: "pronto",
  "nao-assinado": "não assinado (ignorado)",
  sigiloso: "sigiloso (ignorado)",
  cancelado: "cancelado (ignorado)",
};

export class AppEmail {
  private lista: ListaProcesso | null = null;
  private itens: Item[] = [];
  private contatos: Contatos | null = null;
  private nomeArquivo = "";
  private opcoes: OpcoesFormulario | null = null;
  private anexos = new Set<string>();
  private enviados: Record<string, Enviado> = {};
  /** nº SEI do ofício -> nº SEI dos e-mails do processo que o citam. */
  private citados = new Map<string, string[]>();
  private prefs: Preferencias = { assunto: ASSUNTO_PADRAO, mensagem: MENSAGEM_PADRAO, nivel: "publico", hipotese: "", remetente: "" };
  private filtro: Filtro = "todos";
  private ocupado: "" | "lendo" | "enviando" = "";
  private progresso = { feitos: 0, total: 0, rotulo: "" };
  private erroProcesso = "";
  private cancelar = false;
  private destruido = false;

  private readonly escopo: string;
  private readonly cartaoProcesso = h("section", { class: "el-cartao", "aria-label": "Processo" });
  private readonly cartaoPlanilha = h("section", { class: "el-cartao", "aria-label": "Planilha" });
  private readonly cartaoMensagem = h("section", { class: "el-cartao", "aria-label": "Mensagem" });
  private readonly cartaoOficios = h("section", { class: "el-oficios", "aria-label": "Ofícios" });
  private readonly datalist = h("datalist", { id: "el-contatos" });

  // Campos que não podem ser recriados enquanto a pessoa digita.
  private readonly campoProcesso = h("input", {
    type: "text",
    class: "spro-campo el-processo",
    placeholder: "Processo da tela (ou digite outro número)",
    "aria-label": "Número do processo",
    onkeydown: (ev: Event) => {
      if ((ev as KeyboardEvent).key === "Enter") void this.lerProcesso();
    },
  });
  private readonly entradaArquivo = h("input", {
    type: "file",
    accept: ".xlsx,.csv,.tsv,.txt",
    class: "el-arquivo",
    "aria-label": "Escolher a planilha",
    onchange: () => void this.aoEscolherArquivo(),
  });
  private readonly campoAssunto = h("input", {
    type: "text",
    class: "spro-campo",
    "aria-label": "Assunto do e-mail",
    oninput: () => this.aoEditarTexto(),
  });
  private readonly campoMensagem = h("textarea", {
    class: "spro-campo el-mensagem",
    rows: "8",
    "aria-label": "Mensagem do e-mail",
    oninput: () => this.aoEditarTexto(),
  });
  private readonly avisoCampos = h("p", { class: "el-alerta", hidden: true });
  private readonly selRemetente = h("select", { class: "spro-campo", "aria-label": "Remetente", onchange: () => this.aoMudarOpcao() });
  private readonly optPublico = h("input", { type: "radio", name: "el-nivel", value: "publico", onchange: () => this.aoMudarOpcao() });
  private readonly optRestrito = h("input", { type: "radio", name: "el-nivel", value: "restrito", onchange: () => this.aoMudarOpcao() });
  private readonly selHipotese = h("select", { class: "spro-campo", "aria-label": "Hipótese legal", onchange: () => this.aoMudarOpcao() });
  private readonly blocoHipotese = h("label", { class: "el-rotulo", hidden: true }, "Hipótese legal", this.selHipotese);
  private readonly listaAnexos = h("div", { class: "el-anexos" });
  private salvarPrefs: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly raiz: HTMLElement,
    private readonly d: DepsApp,
  ) {
    this.escopo = chaveEscopo(d.ctx.host, d.ctx.login);
    this.montarMensagem();
    this.raiz.replaceChildren(
      h("header", { class: "el-topo" }, icone("email", 18), h("h1", {}, "E-mail em Lote")),
      this.cartaoProcesso,
      this.cartaoPlanilha,
      this.cartaoMensagem,
      this.cartaoOficios,
      this.datalist,
    );
    this.atualizar();
  }

  private agora(): number {
    return this.d.agora?.() ?? Date.now();
  }
  private pausa(ms: number): Promise<void> {
    return this.d.pausa ? this.d.pausa(ms) : esperar(ms);
  }

  async iniciar(): Promise<void> {
    const lido = await this.d.area
      .obter([chavePreferencias(this.escopo), chaveEnviados(this.escopo)])
      .catch(() => ({}) as Record<string, unknown>);
    const p = lido[chavePreferencias(this.escopo)] as Partial<Preferencias> | undefined;
    if (p && typeof p === "object") {
      if (typeof p.assunto === "string" && p.assunto.trim()) this.prefs.assunto = p.assunto;
      if (typeof p.mensagem === "string" && p.mensagem.trim()) this.prefs.mensagem = p.mensagem;
      if (p.nivel === "restrito") this.prefs.nivel = "restrito";
      if (typeof p.hipotese === "string") this.prefs.hipotese = p.hipotese;
      if (typeof p.remetente === "string") this.prefs.remetente = p.remetente;
    }
    const e = lido[chaveEnviados(this.escopo)];
    if (e && typeof e === "object") this.enviados = e as Record<string, Enviado>;
    this.campoAssunto.value = this.prefs.assunto;
    this.campoMensagem.value = this.prefs.mensagem;
    this.optPublico.checked = this.prefs.nivel === "publico";
    this.optRestrito.checked = this.prefs.nivel === "restrito";
    if (this.destruido) return;
    this.aoEditarTexto(false);
    this.atualizar();
    await this.lerProcesso();
  }

  destruir(): void {
    this.destruido = true;
    this.cancelar = true;
  }

  // ---------- processo ----------

  /** Lê a árvore, o cabeçalho de cada ofício pronto, os e-mails já registrados e as opções do formulário. */
  async lerProcesso(): Promise<void> {
    if (this.ocupado) return;
    this.ocupado = "lendo";
    this.cancelar = false;
    this.erroProcesso = "";
    this.progresso = { feitos: 0, total: 0, rotulo: "Lendo a árvore do processo…" };
    this.atualizar();
    try {
      const lista = await this.d.rpc.chamar<ListaProcesso>("listar", { processo: this.campoProcesso.value.trim() }, PRAZO_LEITURA);
      if (this.destruido) return;
      this.lista = lista;
      this.campoProcesso.value = lista.protocolo;
      this.itens = lista.oficios.map((of) => ({ of, emails: [], origem: "nenhuma", incluir: false, estado: "aguardando" }));
      this.anexos = new Set([...this.anexos].filter((id) => lista.outros.some((o) => o.id === id)));
      this.citados = new Map();
      this.opcoes = null;
      const prontos = this.itens.filter((i) => i.of.situacao === "pronto");
      this.progresso = { feitos: 0, total: prontos.length + lista.emails.length, rotulo: "Lendo os ofícios…" };
      this.atualizar();
      for (const item of prontos) {
        if (this.cancelar || this.destruido) break;
        try {
          item.lido = await this.d.rpc.chamar<OficioLido>("lerOficio", { processo: lista.protocolo, id: item.of.id }, PRAZO_LEITURA);
        } catch (e) {
          if (FATAIS.has(codigo(e))) throw e;
          item.erroLeitura = mensagem(e);
        }
        this.progresso.feitos += 1;
        this.atualizarProgresso();
        await this.pausa(PAUSA_ENTRE_LEITURAS_MS);
      }
      this.progresso.rotulo = "Conferindo os e-mails já enviados no processo…";
      for (const em of lista.emails) {
        if (this.cancelar || this.destruido) break;
        try {
          const lido = await this.d.rpc.chamar<EmailLido>("lerEmail", { processo: lista.protocolo, id: em.id }, PRAZO_LEITURA);
          for (const n of lido.oficios) this.citados.set(n, [...(this.citados.get(n) ?? []), lido.numero]);
        } catch (e) {
          if (FATAIS.has(codigo(e))) throw e;
        }
        this.progresso.feitos += 1;
        this.atualizarProgresso();
      }
      const primeiro = prontos.find((i) => i.lido);
      if (primeiro && !this.cancelar) {
        try {
          this.opcoes = await this.d.rpc.chamar<OpcoesFormulario>(
            "opcoes",
            { processo: lista.protocolo, id: primeiro.of.id },
            PRAZO_LEITURA,
          );
        } catch (e) {
          this.erroProcesso = `Não foi possível abrir a tela de e-mail do SEI: ${mensagem(e)}`;
        }
      }
      this.casarTodos();
    } catch (e) {
      this.erroProcesso = mensagem(e);
    } finally {
      this.ocupado = "";
      this.atualizar();
    }
  }

  // ---------- planilha ----------

  async carregarBytes(bytes: Uint8Array, nome: string): Promise<void> {
    let celulas: string[][];
    if (/\.xlsx$/i.test(nome) || (bytes[0] === 0x50 && bytes[1] === 0x4b)) celulas = await lerXlsx(bytes);
    else {
      let texto = new TextDecoder("utf-8").decode(bytes);
      if (texto.includes("�")) texto = new TextDecoder("windows-1252").decode(bytes);
      celulas = lerTabela(texto);
    }
    this.contatos = lerContatos(celulas);
    this.nomeArquivo = nome;
    this.casarTodos();
    this.atualizar();
  }

  private async aoEscolherArquivo(): Promise<void> {
    const f = this.entradaArquivo.files?.[0];
    if (!f) return;
    try {
      await this.carregarBytes(new Uint8Array(await f.arrayBuffer()), f.name);
    } catch (e) {
      this.contatos = { contatos: [], problemas: [`Não foi possível ler a planilha: ${mensagem(e)}`], colunas: { nome: "", email: "" } };
      this.atualizar();
    } finally {
      this.entradaArquivo.value = "";
    }
  }

  // ---------- casamento ----------

  private chaveEnviado(item: Item): string {
    return `${this.lista?.idProcedimento ?? ""}:${item.of.id}`;
  }

  private jaEnviadoDe(item: Item): string | undefined {
    const r = this.enviados[this.chaveEnviado(item)];
    if (r) return `enviado por esta função em ${new Date(r.quando).toLocaleDateString("pt-BR")}${r.email ? ` (E-mail ${r.email})` : ""}`;
    const c = this.citados.get(item.of.numero.replace(/\D/g, ""));
    if (c?.length) return `citado no e-mail ${c.join(", ")} deste processo`;
    return undefined;
  }

  /** Refaz a busca na planilha. O que a pessoa escolheu à mão fica; o que já foi enviado nesta sessão também. */
  private casarTodos(): void {
    for (const item of this.itens) {
      if (item.estado !== "aguardando") continue;
      item.jaEnviado = this.jaEnviadoDe(item);
      if (item.origem === "manual") continue;
      const nome = item.lido?.destinatario?.nome;
      if (!nome || !this.contatos) {
        item.casamento = undefined;
        item.emails = [];
        item.origem = "nenhuma";
        item.incluir = false;
        continue;
      }
      const c = procurar(nome, this.contatos.contatos);
      item.casamento = c;
      if (c.tipo === "exato" || c.tipo === "aproximado") {
        item.emails = c.contato.emails;
        item.origem = "planilha";
      } else {
        item.emails = [];
        item.origem = "nenhuma";
      }
      item.incluir = item.emails.length > 0 && !item.jaEnviado;
    }
  }

  definirEmails(item: Item, texto: string, incluir = true): void {
    const emails = separarEmails(texto);
    item.emails = emails;
    item.origem = emails.length ? "manual" : "nenhuma";
    item.digitado = emails.length ? undefined : texto;
    item.incluir = emails.length > 0 && incluir;
    this.atualizar();
  }

  // ---------- mensagem ----------

  private montarMensagem(): void {
    const ajuda = h(
      "details",
      { class: "el-ajuda" },
      h("summary", {}, "Campos que você pode usar"),
      h("ul", {}, ...CAMPOS.map((c) => h("li", {}, h("code", {}, `##${c}##`), ` ${DESCRICAO_CAMPO[c]}`))),
    );
    this.cartaoMensagem.append(
      h("h2", {}, "3. Mensagem"),
      h("label", { class: "el-rotulo" }, "Remetente", this.selRemetente),
      h("label", { class: "el-rotulo" }, "Assunto", this.campoAssunto),
      h("label", { class: "el-rotulo" }, "Mensagem", this.campoMensagem),
      this.avisoCampos,
      ajuda,
      h(
        "fieldset",
        { class: "el-nivel" },
        h("legend", {}, "Nível de acesso do e-mail no processo"),
        h("label", {}, this.optPublico, " Público"),
        h("label", {}, this.optRestrito, " Restrito"),
      ),
      this.blocoHipotese,
      h("details", { class: "el-ajuda" }, h("summary", {}, "Anexar também outros documentos do processo"), this.listaAnexos),
    );
  }

  private aoEditarTexto(gravar = true): void {
    this.prefs.assunto = this.campoAssunto.value;
    this.prefs.mensagem = this.campoMensagem.value;
    const ruins = camposDesconhecidos(`${this.prefs.assunto}\n${this.prefs.mensagem}`);
    this.avisoCampos.hidden = !ruins.length;
    this.avisoCampos.textContent = ruins.length
      ? `Campo desconhecido: ${ruins.map((r) => `##${r}##`).join(", ")}. Ele iria literal no e-mail.`
      : "";
    if (gravar) {
      this.gravarPrefs();
      // As prévias abertas acompanham o texto.
      if (this.itens.some((i) => i.verPrevia)) this.desenharOficios();
      this.desenharRodape();
    }
  }

  private aoMudarOpcao(): void {
    this.prefs.nivel = this.optRestrito.checked ? "restrito" : "publico";
    this.prefs.hipotese = this.selHipotese.value === "null" ? "" : this.selHipotese.value;
    this.prefs.remetente = this.selRemetente.value;
    this.gravarPrefs();
    this.desenharOpcoes();
    this.desenharRodape();
  }

  private gravarPrefs(): void {
    if (this.salvarPrefs) clearTimeout(this.salvarPrefs);
    this.salvarPrefs = setTimeout(
      () => void this.d.area.gravar({ [chavePreferencias(this.escopo)]: this.prefs }).catch(() => undefined),
      400,
    );
  }

  textosDe(item: Item): { assunto: string; mensagem: string } {
    const v = valoresDe({
      cabecalho: item.lido ?? { identificacao: "", destinatario: null, assunto: "", vocativo: "" },
      numero: item.of.numero,
      titulo: item.of.titulo,
      processo: this.lista?.protocolo ?? "",
      unidade: this.d.ctx.unidade?.sigla ?? "",
    });
    return { assunto: montarAssunto(this.prefs.assunto, v), mensagem: preencher(this.prefs.mensagem, v) };
  }

  // ---------- envio ----------

  marcados(): Item[] {
    return this.itens.filter((i) => i.incluir && i.estado === "aguardando" && i.emails.length && i.lido);
  }

  /** O que impede o envio (vazio: pode enviar). */
  impedimento(): string {
    if (!this.lista) return "Leia um processo primeiro.";
    if (!this.marcados().length) return "Nenhum ofício marcado com e-mail.";
    if (!this.opcoes) return "A tela de e-mail do SEI não foi lida.";
    if (!this.opcoes.remetentes.length) return "A sua unidade não tem e-mail de remetente cadastrado no SEI.";
    if (!this.remetente()) return "Escolha o remetente.";
    if (!this.prefs.assunto.trim() || !this.prefs.mensagem.trim()) return "Preencha o assunto e a mensagem.";
    if (camposDesconhecidos(`${this.prefs.assunto}\n${this.prefs.mensagem}`).length) return "Corrija o campo desconhecido do texto.";
    if (this.prefs.nivel === "restrito" && !this.prefs.hipotese) return "Escolha a hipótese legal (e-mail restrito).";
    return "";
  }

  private remetente(): string {
    const r = this.opcoes?.remetentes ?? [];
    if (r.length === 1) return r[0].valor;
    return r.some((x) => x.valor === this.prefs.remetente) ? this.prefs.remetente : "";
  }

  async enviar(): Promise<void> {
    if (this.ocupado || this.impedimento()) return;
    const fila = this.marcados();
    const reenvios = fila.filter((i) => i.jaEnviado).length;
    const conferir = fila.filter((i) => i.casamento?.tipo === "aproximado" && i.origem === "planilha").length;
    const avisos = [
      reenvios ? `${reenvios} já tinha${reenvios > 1 ? "m" : ""} sido enviado${reenvios > 1 ? "s" : ""} antes.` : "",
      conferir ? `${conferir} com nome só parecido com o da planilha.` : "",
    ].filter(Boolean);
    const remetente = this.opcoes?.remetentes.find((r) => r.valor === this.remetente())?.texto ?? "";
    const ok = await this.d.confirmar(
      `Enviar ${fila.length} e-mail${fila.length > 1 ? "s" : ""} pelo SEI, um por ofício, como ${remetente}? ` +
        `Cada envio fica registrado no processo e não pode ser desfeito.${avisos.length ? ` Atenção: ${avisos.join(" ")}` : ""}`,
      `Enviar ${fila.length}`,
    );
    if (!ok || this.destruido) return;
    this.ocupado = "enviando";
    this.cancelar = false;
    this.progresso = { feitos: 0, total: fila.length, rotulo: "Enviando…" };
    this.atualizar();
    try {
      for (const item of fila) {
        if (this.cancelar || this.destruido) break;
        item.estado = "enviando";
        this.desenharOficios();
        const t = this.textosDe(item);
        try {
          const r = await this.d.rpc.chamar<ResultadoEnvio>(
            "enviar",
            {
              processo: this.lista?.protocolo,
              idDocumento: item.of.id,
              para: item.emails,
              assunto: t.assunto,
              mensagem: t.mensagem,
              remetente: this.remetente(),
              nivel: this.prefs.nivel,
              hipotese: this.prefs.nivel === "restrito" ? this.prefs.hipotese : "",
              anexos: [...this.anexos],
            },
            PRAZO_ENVIO,
          );
          item.estado = r.confirmado ? "enviado" : "nao-confirmado";
          item.resultado = r.confirmado
            ? `Enviado (E-mail ${r.email})`
            : "O SEI aceitou, mas o e-mail não apareceu na árvore. Confira antes de reenviar.";
          this.enviados[this.chaveEnviado(item)] = { para: item.emails, quando: this.agora(), email: r.email };
          await this.d.area.gravar({ [chaveEnviados(this.escopo)]: this.enviados }).catch(() => undefined);
        } catch (e) {
          item.estado = "falhou";
          item.resultado = mensagem(e);
          if (FATAIS.has(codigo(e))) {
            this.erroProcesso = `Envio interrompido: ${mensagem(e)}`;
            break;
          }
        }
        this.progresso.feitos += 1;
        this.atualizar();
        if (!this.cancelar) await this.pausa(PAUSA_ENTRE_ENVIOS_MS);
      }
    } finally {
      this.ocupado = "";
      this.atualizar();
      // Uma vez no fim (e não a cada e-mail, que faria a árvore piscar): a árvore da tela passa a mostrar os e-mails.
      if (fila.some((i) => i.estado === "enviado" || i.estado === "nao-confirmado")) {
        await this.d.rpc.chamar("recarregarArvore", { idProcedimento: this.lista?.idProcedimento ?? "" }, 10_000).catch(() => undefined);
      }
    }
  }

  parar(): void {
    this.cancelar = true;
    this.progresso.rotulo = "Parando depois do atual…";
    this.atualizarProgresso();
  }

  exportar(): void {
    const linhas = [
      ["Nº SEI", "Ofício", "Destinatário lido", "Cargo", "E-mail", "Origem do e-mail", "Situação", "Resultado"],
      ...this.itens.map((i) => [
        i.of.numero,
        i.lido?.identificacao || i.of.titulo,
        i.lido?.destinatario?.nome ?? "",
        i.lido?.destinatario?.cargo[0] ?? "",
        i.emails.join("; "),
        i.origem === "manual" ? "informado à mão" : i.casamento ? ROTULO_CASAMENTO[i.casamento.tipo] : "",
        i.of.situacao !== "pronto" ? NOME_SITUACAO[i.of.situacao] : i.erroLeitura ? "erro na leitura" : ROTULO_ESTADO[i.estado],
        i.resultado ?? i.erroLeitura ?? i.jaEnviado ?? "",
      ]),
    ];
    const nome = `emails-${(this.lista?.protocolo ?? "processo").replace(/[^\d]+/g, "-")}.csv`;
    this.d.baixar(nome, `﻿${gerarCsv(linhas)}`, "text/csv;charset=utf-8");
  }

  // ---------- desenho ----------

  private atualizar(): void {
    if (this.destruido) return;
    this.desenharProcesso();
    this.desenharPlanilha();
    this.desenharOpcoes();
    this.desenharOficios();
  }

  private readonly barra = h("progress", { max: "1", value: "0", "aria-label": "Progresso" });
  private readonly barraTexto = h("span", {});

  private atualizarProgresso(): void {
    this.barra.max = Math.max(1, this.progresso.total);
    this.barra.value = this.progresso.feitos;
    this.barraTexto.textContent = `${this.progresso.rotulo} ${this.progresso.feitos} de ${this.progresso.total}`;
  }

  private desenharProcesso(): void {
    const l = this.lista;
    const prontos = this.itens.filter((i) => i.of.situacao === "pronto").length;
    const ignorados = this.itens.length - prontos;
    trocar(
      this.cartaoProcesso,
      h("h2", {}, "1. Processo"),
      h(
        "div",
        { class: "el-linha" },
        this.campoProcesso,
        h(
          "button",
          { type: "button", class: "spro-botao", disabled: !!this.ocupado, onclick: () => void this.lerProcesso() },
          icone("atualizar", 14),
          l ? "Reler" : "Ler",
        ),
      ),
      l
        ? h(
            "p",
            { class: "el-resumo" },
            `${l.oficios.length} ofício${l.oficios.length === 1 ? "" : "s"}: ${prontos} assinado${prontos === 1 ? "" : "s"}` +
              (ignorados ? `, ${ignorados} ignorado${ignorados === 1 ? "" : "s"} (não assinado, sigiloso ou cancelado)` : "") +
              (l.emails.length
                ? `. ${l.emails.length} e-mail${l.emails.length === 1 ? "" : "s"} já registrado${l.emails.length === 1 ? "" : "s"} no processo.`
                : "."),
          )
        : null,
      this.ocupado === "lendo" ? this.blocoProgresso() : null,
      this.erroProcesso ? h("p", { class: "el-erro" }, this.erroProcesso) : null,
    );
    if (this.ocupado) this.atualizarProgresso();
  }

  private blocoProgresso(): HTMLElement {
    return h(
      "div",
      { class: "el-progresso" },
      this.barra,
      this.barraTexto,
      h("button", { type: "button", class: "spro-botao perigo", onclick: () => this.parar() }, icone("cancelar", 14), "Parar"),
    );
  }

  private desenharPlanilha(): void {
    const c = this.contatos;
    this.datalist.replaceChildren(...(c?.contatos ?? []).map((x) => h("option", { value: `${x.nome} <${x.emails.join("; ")}>` })));
    trocar(
      this.cartaoPlanilha,
      h("h2", {}, "2. Planilha de contatos"),
      h(
        "label",
        { class: "spro-botao el-escolher" },
        icone("planilha", 14),
        c ? "Trocar planilha" : "Escolher planilha (.xlsx ou .csv)",
        this.entradaArquivo,
      ),
      c
        ? h(
            "p",
            { class: "el-resumo" },
            `${this.nomeArquivo}: ${c.contatos.length} contato${c.contatos.length === 1 ? "" : "s"}` +
              (c.colunas.nome ? ` (colunas "${c.colunas.nome}" e "${c.colunas.email}")` : ""),
          )
        : h("p", { class: "el-dica" }, 'Uma linha por pessoa, com as colunas "Nome" e "E-mail". As demais colunas são ignoradas.'),
      c?.problemas.length
        ? h(
            "details",
            { class: "el-problemas" },
            h(
              "summary",
              {},
              `${c.problemas.length} linha${c.problemas.length === 1 ? "" : "s"} ignorada${c.problemas.length === 1 ? "" : "s"}`,
            ),
            h("ul", {}, ...c.problemas.slice(0, 200).map((p) => h("li", {}, p))),
          )
        : null,
    );
  }

  private desenharOpcoes(): void {
    const o = this.opcoes;
    const remetentes = o?.remetentes ?? [];
    this.selRemetente.replaceChildren(
      ...(remetentes.length === 1 ? [] : [h("option", { value: "" }, remetentes.length ? "Escolha o remetente" : "(leia um processo)")]),
      ...remetentes.map((r) => h("option", { value: r.valor, selected: r.valor === this.remetente() }, r.texto)),
    );
    this.selRemetente.disabled = !remetentes.length;
    const hipoteses = o?.hipoteses ?? [];
    this.optRestrito.disabled = !hipoteses.length;
    this.blocoHipotese.hidden = this.prefs.nivel !== "restrito";
    this.selHipotese.replaceChildren(
      h("option", { value: "null" }, "Escolha a hipótese legal"),
      ...hipoteses.map((x) => h("option", { value: x.id, selected: x.id === this.prefs.hipotese }, x.texto)),
    );
    const outros: DocResumo[] = this.lista?.outros ?? [];
    this.listaAnexos.replaceChildren(
      ...(outros.length
        ? outros.map((d) =>
            h(
              "label",
              { class: "el-anexo" },
              h("input", {
                type: "checkbox",
                checked: this.anexos.has(d.id),
                onchange: (ev: Event) => {
                  if ((ev.target as HTMLInputElement).checked) this.anexos.add(d.id);
                  else this.anexos.delete(d.id);
                },
              }),
              ` ${d.titulo} (${d.numero})`,
            ),
          )
        : [h("p", { class: "el-dica" }, "Nenhum outro documento no processo.")]),
    );
  }

  private visiveis(): Item[] {
    return this.itens.filter((i) => aceita(this.filtro, i));
  }

  private desenharOficios(): void {
    if (this.destruido) return;
    if (!this.itens.length) {
      trocar(
        this.cartaoOficios,
        this.lista && !this.ocupado
          ? h("p", { class: "el-dica" }, "Este processo não tem ofícios (documentos cujo nome começa com “Ofício”).")
          : "",
      );
      return;
    }
    const conta = (f: Filtro) => this.itens.filter((i) => aceita(f, i)).length;
    const filtros: Array<[Filtro, string]> = [
      ["todos", "Todos"],
      ["conferir", "Conferir"],
      ["marcados", "Marcados"],
      ["enviados", "Enviados"],
    ];
    trocar(
      this.cartaoOficios,
      h("h2", {}, "4. Ofícios"),
      h(
        "div",
        { class: "el-filtros", role: "group", "aria-label": "Filtro" },
        ...filtros.map(([f, r]) =>
          h(
            "button",
            {
              type: "button",
              class: `spro-botao fantasma${this.filtro === f ? " ativo" : ""}`,
              "aria-pressed": this.filtro === f ? "true" : "false",
              onclick: () => {
                this.filtro = f;
                this.desenharOficios();
              },
            },
            `${r} (${conta(f)})`,
          ),
        ),
      ),
      h("div", { class: "el-lista" }, ...this.visiveis().map((i) => this.cartaoItem(i))),
      this.rodape,
    );
    this.desenharRodape();
  }

  private cartaoItem(i: Item): HTMLElement {
    const dest = i.lido?.destinatario;
    const travado = i.of.situacao !== "pronto" || !i.lido || i.estado !== "aguardando" || !!this.ocupado;
    const caixa = h("input", {
      type: "checkbox",
      "aria-label": `Enviar ${i.of.titulo}`,
      checked: i.incluir && !!i.emails.length,
      disabled: travado || !i.emails.length,
      onchange: (ev: Event) => {
        i.incluir = (ev.target as HTMLInputElement).checked;
        this.desenharOficios();
      },
    });
    const campo = h("input", {
      type: "text",
      class: "spro-campo el-email",
      list: "el-contatos",
      placeholder: "e-mail ou nome da planilha",
      "aria-label": `E-mail de ${dest?.nome ?? i.of.titulo}`,
      value: i.emails.length ? i.emails.join("; ") : (i.digitado ?? ""),
      disabled: travado,
      onchange: (ev: Event) => this.definirEmails(i, (ev.target as HTMLInputElement).value, !i.jaEnviado),
    });
    const t = i.verPrevia && i.lido ? this.textosDe(i) : null;
    return h(
      "article",
      { class: `el-item el-${classeDe(i)}` },
      h(
        "div",
        { class: "el-item-topo" },
        caixa,
        h(
          "div",
          { class: "el-item-titulo" },
          h("strong", {}, i.lido?.identificacao || i.of.titulo),
          h("span", { class: "el-numero" }, ` ${i.of.numero}`),
        ),
      ),
      i.of.situacao !== "pronto"
        ? h("p", { class: "el-dica" }, NOME_SITUACAO[i.of.situacao])
        : i.erroLeitura
          ? h("p", { class: "el-erro" }, `Não foi possível ler: ${i.erroLeitura}`)
          : !i.lido
            ? h("p", { class: "el-dica" }, "Aguardando leitura…")
            : h(
                "div",
                { class: "el-item-corpo" },
                dest
                  ? h(
                      "p",
                      { class: "el-dest" },
                      dest.tratamento ? `${dest.tratamento} ` : "",
                      h("strong", {}, dest.nome),
                      dest.cargo[0] ? h("span", { class: "el-cargo" }, ` — ${dest.cargo[0]}`) : null,
                    )
                  : h("p", { class: "el-erro" }, "Não achei o destinatário no cabeçalho. Informe o e-mail."),
                campo,
                this.selo(i),
                i.casamento?.tipo === "ambiguo" && i.origem !== "manual" ? this.candidatos(i, i.casamento.candidatos) : null,
                i.jaEnviado && i.estado === "aguardando"
                  ? h("p", { class: "el-alerta" }, `Já enviado: ${i.jaEnviado}. Marque só se quiser reenviar.`)
                  : null,
                i.resultado ? h("p", { class: i.estado === "enviado" ? "el-ok" : "el-erro" }, i.resultado) : null,
                h(
                  "button",
                  {
                    type: "button",
                    class: "spro-botao fantasma el-ver",
                    "aria-expanded": i.verPrevia ? "true" : "false",
                    onclick: () => {
                      i.verPrevia = !i.verPrevia;
                      this.desenharOficios();
                    },
                  },
                  i.verPrevia ? "Ocultar prévia" : "Ver prévia do e-mail",
                ),
                t ? h("div", { class: "el-previa" }, h("p", {}, h("strong", {}, "Assunto: "), t.assunto), h("pre", {}, t.mensagem)) : null,
              ),
    );
  }

  private selo(i: Item): HTMLElement | null {
    if (i.estado === "enviando") return h("span", { class: "el-selo" }, "enviando…");
    if (i.origem === "manual") return h("span", { class: "el-selo" }, "informado à mão");
    const c = i.casamento;
    if (!this.contatos) return h("span", { class: "el-selo" }, "escolha a planilha");
    if (!c) return null;
    if (c.tipo === "exato") return h("span", { class: "el-selo ok" }, "achado na planilha");
    if (c.tipo === "aproximado")
      return h("span", { class: "el-selo aviso" }, `nome parecido na planilha: ${c.contato.nome} (linha ${c.contato.linha}). Confira.`);
    if (c.tipo === "ambiguo") return h("span", { class: "el-selo aviso" }, `${c.candidatos.length} nomes parecidos na planilha: escolha`);
    return h("span", { class: "el-selo erro" }, "não está na planilha: informe o e-mail");
  }

  private candidatos(i: Item, lista: Contato[]): HTMLElement {
    return h(
      "div",
      { class: "el-candidatos" },
      ...lista
        .slice(0, 6)
        .map((c) =>
          h(
            "button",
            { type: "button", class: "spro-botao fantasma", onclick: () => this.definirEmails(i, c.emails.join("; "), !i.jaEnviado) },
            `${c.nome} (${c.emails.join(", ")})`,
          ),
        ),
    );
  }

  private readonly rodape = h("div", { class: "el-rodape" });

  private desenharRodape(): void {
    const n = this.marcados().length;
    const motivo = this.impedimento();
    const feitos = this.itens.some((i) => i.estado !== "aguardando");
    trocar(
      this.rodape,
      this.ocupado === "enviando" ? this.blocoProgresso() : null,
      h(
        "div",
        { class: "el-linha" },
        h(
          "button",
          { type: "button", class: "spro-botao primario", disabled: !!motivo || !!this.ocupado, onclick: () => void this.enviar() },
          icone("email", 14),
          `Enviar ${n} e-mail${n === 1 ? "" : "s"}`,
        ),
        h(
          "button",
          { type: "button", class: "spro-botao", disabled: !this.itens.length, onclick: () => this.exportar() },
          icone("baixar", 14),
          feitos ? "Relatório (CSV)" : "Lista (CSV)",
        ),
      ),
      motivo && !this.ocupado ? h("p", { class: "el-dica" }, motivo) : null,
    );
    if (this.ocupado === "enviando") this.atualizarProgresso();
  }
}

const ROTULO_CASAMENTO: Record<Casamento["tipo"], string> = {
  exato: "planilha (nome igual)",
  aproximado: "planilha (nome parecido)",
  ambiguo: "ambíguo",
  nenhum: "não achado",
};

const ROTULO_ESTADO: Record<Estado, string> = {
  aguardando: "não enviado",
  enviando: "enviando",
  enviado: "enviado",
  "nao-confirmado": "enviado, não confirmado",
  falhou: "falhou",
};

function precisaConferir(i: Item): boolean {
  if (!i.lido) return !!i.erroLeitura;
  if (!i.lido.destinatario) return true;
  if (i.origem === "manual") return false;
  return i.casamento?.tipo !== "exato" || !!i.jaEnviado;
}

function aceita(f: Filtro, i: Item): boolean {
  switch (f) {
    case "conferir":
      return i.of.situacao === "pronto" && i.estado === "aguardando" && precisaConferir(i);
    case "marcados":
      return i.incluir && i.estado === "aguardando";
    case "enviados":
      return i.estado !== "aguardando" || !!i.jaEnviado;
    default:
      return true;
  }
}

function classeDe(i: Item): string {
  if (i.estado === "enviado") return "enviado";
  if (i.estado === "falhou" || i.estado === "nao-confirmado") return "falhou";
  if (i.of.situacao !== "pronto") return "ignorado";
  return precisaConferir(i) ? "conferir" : "pronto";
}

/** `replaceChildren` que aceita os vazios de `h()` (null, false), para os blocos opcionais. */
function trocar(el: Element, ...filhos: Array<Node | string | null | undefined | false>): void {
  el.replaceChildren(...filhos.filter((f): f is Node | string => f !== null && f !== undefined && f !== false));
}
