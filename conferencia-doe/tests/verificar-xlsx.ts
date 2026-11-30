import type { Arvore, DocumentoArvore } from "@nucleo/dominio/arvore";
import { assinaturaDe } from "../src/app/guarda";
import { lerXlsx } from "../src/modelo/xlsx";
import { crc32, gerarXlsx, letraDaColuna, nomeDeAba } from "../src/modelo/xlsxEscrita";
import { consultarProcesso, type Leitor } from "../src/pagina/consulta";
import { checar, secao } from "./util";

export async function verificarXlsx(): Promise<void> {
  secao("xlsx: o gerador, lido de volta pelo leitor");
  checar("crc32 conhecido", crc32(new TextEncoder().encode("123456789")) === 0xcbf43926);
  checar(
    "letras das colunas",
    letraDaColuna(0) === "A" && letraDaColuna(25) === "Z" && letraDaColuna(26) === "AA" && letraDaColuna(701) === "ZZ",
  );
  const usados = new Set<string>();
  checar(
    "nome de aba: sem caracteres proibidos, até 31, sem repetir",
    nomeDeAba("Prontos p/ despacho: GOOF [hoje]?", usados) === "Prontos p  despacho  GOOF  hoje" &&
      nomeDeAba("Prontos p  despacho  GOOF  hoje", usados) === "Prontos p  despacho  GOOF  ho 2",
    [...usados],
  );
  const bytes = gerarXlsx([
    {
      nome: "Um",
      cabecalho: ["Texto", "Número"],
      linhas: [
        ['Ação & <teste> "aspas"', 42],
        ["linha 1\nlinha 2", null],
        ["controle\u0001fora", 3.5],
      ],
    },
    { nome: "Dois", cabecalho: ["Só cabeçalho"], linhas: [] },
  ]);
  const um = await lerXlsx(bytes, 0);
  checar("acentos, & < > e aspas voltam iguais", um[1][0] === 'Ação & <teste> "aspas"' && um[1][1] === "42", um[1]);
  checar("quebra de linha na célula", um[2][0] === "linha 1\nlinha 2");
  checar("caractere de controle sai (o Excel recusaria o arquivo)", um[3][0] === "controlefora" && um[3][1] === "3.5", um[3]);
  const dois = await lerXlsx(bytes, 1);
  checar("segunda aba, só com o cabeçalho", dois.length === 1 && dois[0][0] === "Só cabeçalho");
  const texto = new TextDecoder().decode(bytes);
  checar("cabeçalho congelado e filtro na aba com dados", /state="frozen"/.test(texto) && /<autoFilter ref="A1:B4"\/>/.test(texto));

  secao("guarda: a assinatura muda com a planilha e com a sigla");
  checar("mesma assinatura em qualquer ordem e com zeros", assinaturaDe("goof", ["0123", "45"]) === assinaturaDe("GOOF", ["45", "123"]));
  checar("outro documento, outra assinatura", assinaturaDe("GOOF", ["1", "2"]) !== assinaturaDe("GOOF", ["1", "3"]));
  checar("outra sigla, outra assinatura", assinaturaDe("GOOF", ["1"]) !== assinaturaDe("DOM", ["1"]));

  secao("consulta: parada antecipada quando já está resolvido");
  const doc = (id: string, titulo: string, unidade?: string): DocumentoArvore =>
    ({
      id,
      numero: id,
      titulo,
      pasta: null,
      externo: false,
      formato: "interno",
      nivel: "publico",
      assinado: true,
      assinaturas: [],
      cancelado: false,
      link: "",
      src: "x",
      acoes: [],
      botoes: [],
      unidadeGeradora: unidade,
    }) as DocumentoArvore;
  const arvore = {
    idProcedimento: "1",
    protocolo: "1/2026",
    nivel: "publico",
    documentos: [
      doc("9752753", "Decreto 1816"),
      doc("10", "Despacho 1", "SMGP"),
      doc("20", "Despacho 2", "SMGP"),
      doc("30", "Despacho 3", "GOOF"),
    ],
  } as unknown as Arvore;
  const textos: Record<string, string> = {
    "30": "Informamos que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão) publicado(s) no Diário Oficial do Município de Maringá edição n.º 4936 de 01 de outubro de 2026:\n- Decreto 1816 (9752753)",
    "20": "À GOOF,\nSegue para publicação: - Decreto 1816 (9752753).",
    "10": "Ciente.",
  };
  const lidos: string[] = [];
  const leitor: Leitor = {
    arvore: async () => arvore,
    texto: async (_a, d) => {
      lidos.push(d.id);
      return textos[d.id] ?? "";
    },
    abertoEm: () => ["GOOF"],
  };
  const r = await consultarProcesso(leitor, "1/2026", { publicadora: "GOOF", documentos: ["9752753"], max: 15 });
  checar("aviso + pedido de todos os documentos: para e não lê o resto", lidos.join() === "30,20" && !r.truncado, lidos);
  const lidos2: string[] = [];
  const leitor2: Leitor = {
    arvore: async () => arvore,
    texto: async (_a, d) => {
      lidos2.push(d.id);
      return textos[d.id] ?? "";
    },
    abertoEm: () => ["GOOF"],
  };
  await consultarProcesso(leitor2, "1/2026", { publicadora: "GOOF", documentos: ["9752753", "5555555"], max: 15 });
  checar("faltando um documento, lê todos", lidos2.join() === "30,20,10", lidos2);
}
