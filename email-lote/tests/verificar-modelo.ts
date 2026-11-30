import { lerXlsx } from "@doe/modelo/xlsx";
import { gerarXlsx } from "@doe/modelo/xlsxEscrita";
import { chaveDoNome, lerContatos, procurar, separarEmails } from "../src/modelo/contatos";
import { camposDesconhecidos, montarAssunto, preencher, valoresDe } from "../src/modelo/mensagem";
import { lerCabecalho, lerCabecalhoDeLinhas, separarTratamento } from "../src/modelo/oficio";
import { checar, fixture, secao } from "./util";

export async function verificarModelo(): Promise<void> {
  secao("ofício: o modelo do IPPLAM (fixture real, anonimizada)");
  const c = lerCabecalho(fixture("oficio.html"));
  checar("identificação", c.identificacao === "Ofício Circular nº 29/2026 - IPPLAM", c.identificacao);
  checar("tratamento", c.destinatario?.tratamento === "Ilustríssimo Senhor", c.destinatario);
  checar("nome", c.destinatario?.nome === "Fulano de Tal Exemplo", c.destinatario);
  checar("cargo", c.destinatario?.cargo[0] === "Superintendente da Secretaria Municipal de Fazenda", c.destinatario);
  checar("cargo não engole o Assunto", !c.destinatario?.cargo.some((l) => /assunto/i.test(l)), c.destinatario?.cargo);
  checar("assunto", c.assunto === "Convite para o Lançamento do Plano de Ação do Projeto Maringá em Ação pelo Clima", c.assunto);
  checar("vocativo", c.vocativo === "Prezado Senhor,", c.vocativo);

  secao("ofício: variações do tratamento");
  const base = (dest: string[]) =>
    lerCabecalhoDeLinhas([
      "PREFEITURA",
      "Ofício nº 3/2026 - IPPLAM",
      "Maringá, 2 de março de 2026.",
      ...dest,
      "Assunto: Teste",
      "Prezada Senhora,",
      "Texto.",
    ]);
  const casos: Array<[string[], string, string]> = [
    [["Ilustríssima Senhora", "Maria da Silva", "Diretora"], "Ilustríssima Senhora", "Maria da Silva"],
    [["A Sua Excelência o Senhor", "João Souza", "Prefeito Municipal"], "A Sua Excelência o Senhor", "João Souza"],
    [["Ao Senhor", "Dr. Pedro Alves"], "Ao Senhor", "Dr. Pedro Alves"],
    [["Ao Senhor Carlos Lima", "Secretário de Obras"], "Ao Senhor", "Carlos Lima"],
    [["Excelentíssimo Senhor Vereador", "Paulo Neto"], "Excelentíssimo Senhor Vereador", "Paulo Neto"],
    [["Ao Senhor Secretário Carlos Lima"], "Ao Senhor Secretário", "Carlos Lima"],
    [["Senhora", "Ana Rocha,"], "Senhora", "Ana Rocha"],
    [["À Secretaria Municipal de Fazenda"], "", "Secretaria Municipal de Fazenda"],
  ];
  for (const [dest, trat, nome] of casos) {
    const r = base(dest);
    checar(
      `"${dest.join(" / ")}" -> ${trat || "(sem tratamento)"} | ${nome}`,
      r.destinatario?.tratamento === trat && r.destinatario?.nome === nome,
      r.destinatario,
    );
  }
  checar("separarTratamento: 'A' sozinho não é tratamento", separarTratamento("A Ana Paula") === null);
  checar("separarTratamento: nome sem tratamento", separarTratamento("Maria da Silva") === null);
  const semAssunto = lerCabecalhoDeLinhas([
    "Ofício nº 1/2026",
    "Maringá, 1 de abril de 2026.",
    "Ao Senhor",
    "José",
    "Cargo",
    "Prezado Senhor,",
  ]);
  checar("sem 'Assunto:': ainda acha o destinatário", semAssunto.destinatario?.nome === "José", semAssunto);

  secao("planilha: cabeçalho, várias colunas, problemas");
  const p = lerContatos([
    ["Unidade", "Nome do servidor", "E-mail institucional", "Obs"],
    ["SEFAZ", "Fulano de Tal Exemplo", "fulano@maringa.pr.gov.br", ""],
    ["IAM", "Ana Paula de Teste", "Ana <ana.teste@maringa.pr.gov.br>; ana@gmail.com", ""],
    ["IAM", "Sem Email", "", ""],
    ["", "", "", ""],
    ["SAUDE", "Fabíola Testoni", "FABIOLA.TESTE@MARINGA.PR.GOV.BR", ""],
    ["SAUDE", "Ricardo Alfa", "ricardo.a@x.br", ""],
    ["SAUDE", "Ricardo Beta Gama", "ricardo.m@x.br", ""],
  ]);
  checar("colunas pelo cabeçalho", p.colunas.nome === "Nome do servidor" && p.colunas.email === "E-mail institucional", p.colunas);
  checar(
    "5 contatos",
    p.contatos.length === 5,
    p.contatos.map((x) => x.nome),
  );
  checar(
    "dois e-mails numa célula, minúsculos",
    p.contatos[1].emails.join(",") === "ana.teste@maringa.pr.gov.br,ana@gmail.com",
    p.contatos[1].emails,
  );
  checar("e-mail em maiúsculas normalizado", p.contatos[2].emails[0] === "fabiola.teste@maringa.pr.gov.br");
  checar("linha sem e-mail vira problema (com nº da linha)", p.problemas.length === 1 && p.problemas[0].includes("Linha 4"), p.problemas);
  const semCab = lerContatos([
    ["Maria", "maria@x.br"],
    ["José", "jose@x.br"],
  ]);
  checar("sem cabeçalho: a coluna com @ é o e-mail", semCab.contatos.length === 2 && semCab.contatos[0].nome === "Maria", semCab);
  checar("separarEmails ignora texto", separarEmails("ver: a@b.com.br, x").join() === "a@b.com.br");

  secao("busca: exato, aproximado, ambíguo, nenhum");
  const k = p.contatos;
  checar("exato com acento/caixa diferentes", procurar("FULANO DE TAL EXEMPLO", k).tipo === "exato");
  checar("exato ignora tratamento e ligação", chaveDoNome("Sr. Fulano Tal Exemplo") === chaveDoNome("Fulano de Tal Exemplo"));
  checar("ligação (de) não impede o exato", procurar("Ana Paula Teste", k).tipo === "exato");
  const ap = procurar("Ana Paula Teste Silva", k);
  checar("aproximado: um nome contém o outro", ap.tipo === "aproximado" && ap.contato.nome === "Ana Paula de Teste", ap);
  const fab = procurar("Fabiola Testonni", k);
  checar("aproximado: diferença de uma letra", fab.tipo === "aproximado", fab);
  const amb = procurar("Ricardo", k);
  checar("só o primeiro nome não casa ninguém sozinho", amb.tipo === "nenhum", amb);
  const dup = lerContatos([
    ["Nome", "Email"],
    ["Joana Lima", "j1@x.br"],
    ["Joana Lima", "j2@x.br"],
    ["Joana Lima", "j1@x.br"],
  ]);
  const r = procurar("Joana Lima", dup.contatos);
  checar(
    "mesmo nome com e-mails diferentes: ambíguo (a linha repetida igual não conta)",
    r.tipo === "ambiguo" && r.candidatos.length === 2,
    r,
  );
  checar("ninguém parecido", procurar("Beltrano Qualquer", k).tipo === "nenhum");
  const dois = lerContatos([
    ["Nome", "Email"],
    ["Marcos Cruz Silva", "a@x.br"],
    ["Marcos Cruz Souza", "b@x.br"],
  ]);
  checar("dois que contêm o nome: ambíguo", procurar("Marcos Cruz", dois.contatos).tipo === "ambiguo");

  secao("planilha .xlsx (gerada e lida de volta)");
  const xlsx = gerarXlsx([
    { nome: "Contatos", cabecalho: ["Nome", "E-mail"], linhas: [["Fulano de Tal Exemplo", "fulano@maringa.pr.gov.br"]] },
  ]);
  const lida = lerContatos(await lerXlsx(xlsx));
  checar("lê o .xlsx", lida.contatos.length === 1 && lida.contatos[0].emails[0] === "fulano@maringa.pr.gov.br", lida);

  secao("mensagem: campos");
  const v = valoresDe({ cabecalho: c, numero: "9832379", titulo: "Ofício nº 29", processo: "15.60.00000996/2026.72", unidade: "IPPLAM" });
  const assunto = montarAssunto("##oficio## - ##assunto##", v);
  checar(
    "assunto",
    assunto === "Ofício Circular nº 29/2026 - IPPLAM - Convite para o Lançamento do Plano de Ação do Projeto Maringá em Ação pelo Clima",
    assunto,
  );
  const msg = preencher("##vocativo##\n\nSegue o ##oficio## (SEI ##numero##).\n\n##cargo##\n\n\n\nAtenciosamente,", v);
  checar(
    "mensagem com vocativo do ofício",
    msg.startsWith("Prezado Senhor,\n\nSegue o Ofício Circular nº 29/2026 - IPPLAM (SEI 9832379)."),
    msg,
  );
  checar("linhas vazias em excesso somem", !msg.includes("\n\n\n"), msg);
  const vazio = valoresDe({
    cabecalho: { identificacao: "", destinatario: null, assunto: "", vocativo: "" },
    numero: "1",
    titulo: "Ofício 7",
    processo: "",
    unidade: "",
  });
  checar(
    "sem vocativo: o genérico; sem identificação: o título",
    vazio.vocativo === "Prezado(a) Senhor(a)," && vazio.oficio === "Ofício 7",
  );
  checar("assunto vazio não deixa traço solto", montarAssunto("##oficio## - ##assunto##", vazio) === "Ofício 7");
  checar("assunto longo cortado em 250", montarAssunto("x".repeat(400), v).length === 250);
  checar("campo desconhecido é apontado", camposDesconhecidos("##nome## ##nme##").join() === "nme");
}
