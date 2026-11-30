import { type Area, areaMemoria } from "@comum/armazenamento/area";
import { ErroRpc } from "@comum/ponte/rpc";
import { AppEmail, type DepsApp } from "../src/app/app";
import { chaveEnviados } from "../src/modelo/constantes";
import type { ContextoEmail, EmailLido, ListaProcesso, OficioLido } from "../src/modelo/tipos";
import { botao, checar, instalarDom, secao } from "./util";

const CTX: ContextoEmail = {
  host: "sei.maringa.pr.gov.br",
  login: "ana",
  nome: "Ana",
  unidade: { id: "1", sigla: "IPPLAM", nome: "Instituto" },
  temaEscuro: false,
};
const PROC = "15.60.00000996/2026.72";

const LISTA: ListaProcesso = {
  protocolo: PROC,
  idProcedimento: "777",
  oficios: [
    { id: "a", numero: "9000001", titulo: "Ofício nº 29 Circular - SEFAZ", situacao: "pronto" },
    { id: "b", numero: "9000002", titulo: "Ofício nº 29 Circular - IAM", situacao: "pronto" },
    { id: "c", numero: "9000003", titulo: "Ofício nº 29 Circular - SAUDE", situacao: "pronto" },
    { id: "d", numero: "9000004", titulo: "Ofício nº 29 Circular - SECOM", situacao: "nao-assinado" },
    { id: "e", numero: "9000005", titulo: "Ofício nº 29 Circular - PROGE", situacao: "pronto" },
  ],
  emails: [{ id: "m1", numero: "10121491", titulo: "E-mail 10121491" }],
  outros: [{ id: "p", numero: "9000009", titulo: "Convite" }],
};

const lido = (id: string, nome: string): OficioLido => ({
  id,
  identificacao: "Ofício Circular nº 29/2026 - IPPLAM",
  destinatario: { tratamento: "Ilustríssimo Senhor", nome, cargo: ["Superintendente"] },
  assunto: "Convite para o Lançamento",
  vocativo: "Prezado Senhor,",
});
const LIDOS: Record<string, OficioLido> = {
  a: lido("a", "Fulano de Tal Exemplo"),
  b: lido("b", "Ana Paula Teste Silva"),
  c: lido("c", "Beltrano Desconhecido"),
  e: lido("e", "Sicrano Silva"),
};

const CSV = [
  "Nome;E-mail",
  "Fulano de Tal Exemplo;fulano@maringa.pr.gov.br",
  "Ana Paula de Teste;ana@maringa.pr.gov.br",
  "Sicrano Silva;sicrano@maringa.pr.gov.br",
].join("\n");

function montar(o: { area?: Area; enviar?: (args: Record<string, unknown>, n: number) => unknown; confirmar?: boolean } = {}) {
  const chamadas: Array<{ op: string; args: Record<string, unknown> }> = [];
  const confirmacoes: string[] = [];
  const baixados: Array<{ nome: string; conteudo: string }> = [];
  let envios = 0;
  const area = o.area ?? areaMemoria();
  const deps: DepsApp = {
    ctx: CTX,
    area,
    rpc: {
      chamar: async <T>(op: string, args?: unknown): Promise<T> => {
        const a = (args ?? {}) as Record<string, unknown>;
        chamadas.push({ op, args: a });
        if (op === "listar") return structuredClone(LISTA) as T;
        if (op === "lerOficio") return LIDOS[String(a.id)] as T;
        if (op === "lerEmail")
          return { id: "m1", numero: "10121491", oficios: ["9000005"], para: ["sicrano@maringa.pr.gov.br"] } satisfies EmailLido as T;
        if (op === "opcoes")
          return {
            remetentes: [{ valor: "IPPLAM <ipplam@x.br>", texto: "IPPLAM <ipplam@x.br>" }],
            hipoteses: [{ id: "34", texto: "Informação Pessoal" }],
          } as T;
        if (op === "recarregarArvore") return true as T;
        if (op === "enviar") {
          envios += 1;
          if (o.enviar) return o.enviar(a, envios) as T;
          return { confirmado: true, email: `1020000${envios}` } as T;
        }
        throw new Error(`op inesperada ${op}`);
      },
    },
    confirmar: async (texto) => {
      confirmacoes.push(texto);
      return o.confirmar ?? true;
    },
    baixar: (nome, conteudo) => baixados.push({ nome, conteudo }),
    pausa: async () => undefined,
    agora: () => Date.UTC(2026, 10, 25, 12),
  };
  const doc = instalarDom();
  const raiz = doc.createElement("div");
  doc.body.append(raiz);
  const app = new AppEmail(raiz, deps);
  return { app, raiz, chamadas, confirmacoes, baixados, area };
}

const item = (app: AppEmail, id: string) =>
  (app as unknown as { itens: Array<{ of: { id: string } } & Record<string, unknown>> }).itens.find((i) => i.of.id === id)!;

export async function verificarApp(): Promise<void> {
  secao("painel: leitura do processo");
  const m = montar();
  await m.app.iniciar();
  const ops = m.chamadas.map((c) => c.op);
  checar("lista o processo da tela (sem número)", m.chamadas[0]?.op === "listar" && m.chamadas[0].args.processo === "");
  checar(
    "lê só os ofícios prontos (4), não o não assinado",
    ops.filter((o) => o === "lerOficio").length === 4 && !m.chamadas.some((c) => c.op === "lerOficio" && c.args.id === "d"),
  );
  checar("lê os e-mails já registrados e as opções", ops.includes("lerEmail") && ops.includes("opcoes"));
  checar(
    "sem planilha: nada marcado, envio bloqueado",
    m.app.marcados().length === 0 && /Nenhum ofício/.test(m.app.impedimento()),
    m.app.impedimento(),
  );
  checar(
    "o ofício citado num e-mail do processo aparece como já enviado",
    /citado no e-mail 10121491/.test(String(item(m.app, "e").jaEnviado)),
    item(m.app, "e").jaEnviado,
  );

  secao("painel: planilha e conferência");
  await m.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  const marcados = () =>
    m.app
      .marcados()
      .map((i) => i.of.id)
      .join();
  checar("marca o exato e o aproximado; não o desconhecido nem o já enviado", marcados() === "a,b", marcados());
  checar("aproximado pede conferência na tela", /nome parecido na planilha: Ana Paula de Teste/.test(m.raiz.textContent ?? ""));
  checar("desconhecido pede o e-mail", /não está na planilha/.test(m.raiz.textContent ?? ""));
  m.app.definirEmails(item(m.app, "c") as never, "Beltrano <beltrano@x.br>");
  checar("e-mail digitado à mão marca o ofício", marcados() === "a,b,c", marcados());
  const t = m.app.textosDe(item(m.app, "a") as never);
  checar(
    "prévia: assunto com os campos do ofício",
    t.assunto === "Ofício Circular nº 29/2026 - IPPLAM - Convite para o Lançamento",
    t.assunto,
  );
  checar(
    "prévia: mensagem começa pelo vocativo e termina na unidade",
    t.mensagem.startsWith("Prezado Senhor,") && t.mensagem.endsWith("IPPLAM"),
    t.mensagem,
  );

  secao("painel: envio");
  const b = botao(m.raiz, "Enviar 3 e-mails");
  checar("botão com a contagem, habilitado", !!b && !b.disabled, b?.textContent);
  await m.app.enviar();
  const envios = m.chamadas.filter((c) => c.op === "enviar");
  checar(
    "pede confirmação antes",
    m.confirmacoes.length === 1 && /Enviar 3 e-mails/.test(m.confirmacoes[0]) && /nome só parecido/.test(m.confirmacoes[0]),
    m.confirmacoes,
  );
  checar("um envio por ofício marcado", envios.map((e) => e.args.idDocumento).join() === "a,b,c");
  checar(
    "pedido completo",
    envios[0]?.args.processo === PROC &&
      (envios[0].args.para as string[]).join() === "fulano@maringa.pr.gov.br" &&
      envios[0].args.nivel === "publico" &&
      envios[0].args.remetente === "IPPLAM <ipplam@x.br>",
    envios[0]?.args,
  );
  checar("ninguém fica marcado depois", m.app.marcados().length === 0);
  const recargas = m.chamadas.filter((c) => c.op === "recarregarArvore");
  checar(
    "recarrega a árvore da tela uma vez, no fim, com o processo",
    recargas.length === 1 && recargas[0].args.idProcedimento === "777" && m.chamadas.at(-1)?.op === "recarregarArvore",
    recargas,
  );
  const reg = (await m.area.obter(chaveEnviados("sei.maringa.pr.gov.br|ana")))[chaveEnviados("sei.maringa.pr.gov.br|ana")] as Record<
    string,
    unknown
  >;
  checar("registro local por processo e documento", !!reg && Object.keys(reg).sort().join() === "777:a,777:b,777:c", reg);
  m.app.exportar();
  checar(
    "relatório CSV",
    m.baixados.length === 1 && /Enviado \(E-mail 10200001\)/.test(m.baixados[0].conteudo) && /não assinado/.test(m.baixados[0].conteudo),
    m.baixados[0]?.conteudo,
  );

  secao("painel: reabrir não reenvia");
  const m2 = montar({ area: m.area });
  await m2.app.iniciar();
  await m2.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  checar(
    "o que esta função já enviou começa desmarcado",
    m2.app.marcados().length === 0 && /enviado por esta função/.test(String(item(m2.app, "a").jaEnviado)),
    item(m2.app, "a").jaEnviado,
  );

  secao("painel: sessão expirada para o lote");
  const m3 = montar({
    enviar: () => {
      throw new ErroRpc("SEI_SESSAO_EXPIRADA", "A sessão do SEI foi encerrada.");
    },
  });
  await m3.app.iniciar();
  await m3.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  await m3.app.enviar();
  checar("uma tentativa só", m3.chamadas.filter((c) => c.op === "enviar").length === 1);
  checar(
    "o resto continua marcado para depois",
    m3.app
      .marcados()
      .map((i) => i.of.id)
      .join() === "b",
    m3.app.marcados().map((i) => i.of.id),
  );
  checar("a tela diz por que parou", /Envio interrompido/.test(m3.raiz.textContent ?? ""));

  secao("painel: falha de um não para os outros; não confirmado fica registrado");
  const m4 = montar({
    enviar: (_a, n) => (n === 1 ? Promise.reject(new ErroRpc("SEI_VALIDACAO", "Endereço inválido.")) : { confirmado: false }),
  });
  await m4.app.iniciar();
  await m4.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  await m4.app.enviar();
  checar("dois envios", m4.chamadas.filter((c) => c.op === "enviar").length === 2);
  checar("estados: falhou e não confirmado", item(m4.app, "a").estado === "falhou" && item(m4.app, "b").estado === "nao-confirmado");
  const reg4 = (await m4.area.obter(chaveEnviados("sei.maringa.pr.gov.br|ana")))[chaveEnviados("sei.maringa.pr.gov.br|ana")] as Record<
    string,
    unknown
  >;
  checar("só o aceito pelo SEI entra no registro", Object.keys(reg4 ?? {}).join() === "777:b", reg4);

  secao("painel: confirmação recusada não envia");
  const m5 = montar({ confirmar: false });
  await m5.app.iniciar();
  await m5.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  await m5.app.enviar();
  checar("nenhum envio", !m5.chamadas.some((c) => c.op === "enviar"));
  checar("nem recarga da árvore", !m5.chamadas.some((c) => c.op === "recarregarArvore"));

  secao("painel: restrito exige hipótese");
  const m6 = montar();
  await m6.app.iniciar();
  await m6.app.carregarBytes(new TextEncoder().encode(CSV), "contatos.csv");
  const restrito = m6.raiz.querySelector<HTMLInputElement>('input[value="restrito"]')!;
  restrito.checked = true;
  restrito.dispatchEvent(new (m6.raiz.ownerDocument.defaultView as unknown as { Event: typeof Event }).Event("change"));
  checar("sem hipótese: bloqueado", /hipótese legal/.test(m6.app.impedimento()), m6.app.impedimento());
}
