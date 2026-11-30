/**
 * Onde a conferência guarda o andamento: a resposta de cada processo já consultado. Fica no
 * IndexedDB da extensão (sem a cota de 10 MB do chrome.storage, que os outros módulos dividem): 2.000 processos com
 * os trechos dos despachos passam de alguns MB. Com isso a conferência continua de onde parou depois de uma queda de
 * sessão, de fechar o painel ou de reiniciar o navegador.
 *
 * Cada resposta leva uma assinatura (a unidade publicadora e os documentos daquele processo na planilha): se a
 * planilha mudar para o processo, a resposta guardada não vale e ele é consultado de novo.
 */

import type { RespostaProcesso } from "../modelo/tipos";

export interface RegistroConsulta {
  chave: string;
  assinatura: string;
  quando: number;
  resposta: RespostaProcesso;
}

export interface Guarda {
  consultas(escopo: string): Promise<RegistroConsulta[]>;
  gravarConsulta(escopo: string, r: RegistroConsulta): Promise<void>;
  limparConsultas(escopo: string): Promise<void>;
}

/** Muda quando a consulta passa a trazer dados novos: as respostas antigas deixam de valer e são lidas de novo. */
const VERSAO_RESPOSTA = 3; // 3: o pedido de publicação só vale endereçado à publicadora

export const assinaturaDe = (publicadora: string, documentos: readonly string[]): string =>
  `v${VERSAO_RESPOSTA}|${publicadora.trim().toUpperCase()}|${[...documentos]
    .map((d) => d.replace(/\D/g, "").replace(/^0+/, ""))
    .sort()
    .join(",")}`;

/** Para as provas e para o navegador sem IndexedDB: vive enquanto o painel estiver aberto. */
export function guardaMemoria(): Guarda {
  const consultas = new Map<string, Map<string, RegistroConsulta>>();
  return {
    consultas: async (e) => [...(consultas.get(e)?.values() ?? [])],
    gravarConsulta: async (e, r) => {
      if (!consultas.has(e)) consultas.set(e, new Map());
      consultas.get(e)!.set(r.chave, structuredClone(r));
    },
    limparConsultas: async (e) => void consultas.delete(e),
  };
}

const BANCO = "seipro-conferencia-doe";
const VERSAO = 1;

function abrir(fabrica: IDBFactory): Promise<IDBDatabase> {
  return new Promise((ok, erro) => {
    const r = fabrica.open(BANCO, VERSAO);
    r.onupgradeneeded = () => {
      const db = r.result;
      if (!db.objectStoreNames.contains("consultas"))
        db.createObjectStore("consultas", { keyPath: ["escopo", "chave"] }).createIndex("escopo", "escopo");
    };
    r.onblocked = () =>
      erro(new Error("O banco da conferência está ocupado por outra janela. Feche as outras janelas do painel e tente de novo."));
    r.onsuccess = () => ok(r.result);
    r.onerror = () => erro(r.error);
  });
}

/** Uma operação numa transação própria; abre e fecha o banco a cada vez (são poucas, e nada fica preso). */
async function operar<T>(
  fabrica: IDBFactory,
  deposito: string,
  modo: IDBTransactionMode,
  fazer: (d: IDBObjectStore) => IDBRequest | undefined,
): Promise<T> {
  const db = await abrir(fabrica);
  try {
    return await new Promise<T>((ok, erro) => {
      const tx = db.transaction(deposito, modo);
      const pedido = fazer(tx.objectStore(deposito));
      tx.oncomplete = () => ok(pedido?.result as T);
      tx.onerror = () => erro(tx.error);
      tx.onabort = () => erro(tx.error ?? new Error("Transação interrompida (espaço em disco?)."));
    });
  } finally {
    db.close();
  }
}

export function guardaIndexedDB(fabrica: IDBFactory = globalThis.indexedDB): Guarda {
  return {
    async consultas(escopo) {
      const linhas = await operar<Array<RegistroConsulta & { escopo: string }>>(fabrica, "consultas", "readonly", (d) =>
        d.index("escopo").getAll(IDBKeyRange.only(escopo)),
      );
      return (linhas ?? []).map(({ escopo: _e, ...r }) => r);
    },
    gravarConsulta: (escopo, r) => operar(fabrica, "consultas", "readwrite", (d) => d.put({ ...r, escopo })),
    limparConsultas: (escopo) => operar(fabrica, "consultas", "readwrite", (d) => d.delete(IDBKeyRange.bound([escopo, ""], [escopo, "￿"]))),
  };
}
