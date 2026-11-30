/**
 * A planilha de contatos (nome e e-mail) e a busca do destinatário do ofício nela.
 *
 * Planilha: .xlsx (lido em `@doe/modelo/xlsx`) ou CSV, como matriz de células. As colunas são achadas pelo cabeçalho
 * ("Nome", "E-mail"); sem cabeçalho, a coluna com "@" é o e-mail e a primeira outra preenchida é o nome. Uma célula
 * pode ter mais de um e-mail (separados por ; , ou espaço). As demais colunas são ignoradas.
 *
 * Busca: o nome é comparado sem acento, caixa, pontuação, tratamento ("Sr.", "Dr.") e ligações (de, da, dos).
 *   exato       mesmo nome;
 *   aproximado  um único candidato: um nome contém o outro (Ana Paula Teste / Ana Paula de Teste Silva), mesmo primeiro e
 *               último nome, ou diferença de até 2 letras (Fabiola Testoni / Fabíola Testonni);
 *   ambiguo     mais de um candidato (ou o mesmo nome com e-mails diferentes): a pessoa escolhe;
 *   nenhum      ninguém parecido.
 * A busca nunca escolhe entre candidatos: o aproximado é sugerido e marcado para conferência.
 */

export interface Contato {
  nome: string;
  emails: string[];
  /** Linha na planilha (1 = a primeira). */
  linha: number;
}

export interface Contatos {
  contatos: Contato[];
  problemas: string[];
  /** Nomes das colunas usadas ("Nome", "E-mail"), para a tela dizer o que leu. */
  colunas: { nome: string; email: string };
}

export type Casamento =
  | { tipo: "exato"; contato: Contato }
  | { tipo: "aproximado"; contato: Contato }
  | { tipo: "ambiguo"; candidatos: Contato[] }
  | { tipo: "nenhum" };

// As marcas combinantes (os acentos separados pelo NFD), só com ASCII: o bundle da extensão tem de ser ASCII.
const ACENTOS = /\p{M}/gu;
const RE_EMAIL = /^[^\s@;,<>()]+@[^\s@;,<>()]+\.[^\s@;,<>()]+$/;

export const emailValido = (s: string): boolean => RE_EMAIL.test(s.trim());

/** "Fulano <fulano@x.br>; outro@y.br" -> ["fulano@x.br", "outro@y.br"]. */
export function separarEmails(celula: string): string[] {
  const achados = celula.match(/[^\s@;,<>()"']+@[^\s@;,<>()"']+\.[^\s@;,<>()"']+/g) ?? [];
  const vistos = new Set<string>();
  const saida: string[] = [];
  for (const e of achados) {
    const limpo = e.replace(/[.]+$/, "").toLowerCase();
    if (emailValido(limpo) && !vistos.has(limpo)) {
      vistos.add(limpo);
      saida.push(limpo);
    }
  }
  return saida;
}

const cabecalho = (s: string): string => s.normalize("NFD").replace(ACENTOS, "").toLowerCase().trim();
const ehColunaEmail = (s: string): boolean => /e-?mail|correio/.test(cabecalho(s));
const ehColunaNome = (s: string): boolean => /\bnome\b|destinatari|servidor|contato|responsavel/.test(cabecalho(s));

export function lerContatos(celulas: string[][]): Contatos {
  const problemas: string[] = [];
  const linhas = celulas.filter((l) => l.some((c) => (c ?? "").trim()));
  const vazio: Contatos = { contatos: [], problemas, colunas: { nome: "", email: "" } };
  if (!linhas.length) {
    problemas.push("A planilha está vazia.");
    return vazio;
  }
  const primeira = linhas[0].map((c) => (c ?? "").trim());
  let colEmail = primeira.findIndex(ehColunaEmail);
  let colNome = primeira.findIndex((c, i) => i !== colEmail && ehColunaNome(c));
  let inicio = 1;
  let rotulos = { nome: primeira[colNome] ?? "", email: primeira[colEmail] ?? "" };
  if (colEmail < 0 || colNome < 0) {
    // Sem cabeçalho reconhecido: a coluna com mais "@" é o e-mail; o nome, a primeira outra coluna com texto.
    const largura = Math.max(...linhas.map((l) => l.length));
    const contaArroba = (i: number) => linhas.filter((l) => separarEmails(l[i] ?? "").length > 0).length;
    const colunas = Array.from({ length: largura }, (_, i) => i);
    colEmail = colEmail >= 0 ? colEmail : colunas.sort((a, b) => contaArroba(b) - contaArroba(a))[0];
    if (colEmail === undefined || contaArroba(colEmail) === 0) {
      problemas.push('Não achei a coluna de e-mail. Use um cabeçalho "Nome" e "E-mail" na primeira linha.');
      return vazio;
    }
    if (colNome < 0)
      colNome =
        Array.from({ length: largura }, (_, i) => i).find(
          (i) => i !== colEmail && linhas.some((l) => (l[i] ?? "").trim() && !separarEmails(l[i] ?? "").length),
        ) ?? -1;
    if (colNome < 0) {
      problemas.push('Não achei a coluna do nome. Use um cabeçalho "Nome" e "E-mail" na primeira linha.');
      return vazio;
    }
    // A primeira linha é cabeçalho se não tem e-mail na coluna do e-mail.
    inicio = separarEmails(primeira[colEmail] ?? "").length ? 0 : 1;
    rotulos = inicio
      ? { nome: primeira[colNome] || "coluna do nome", email: primeira[colEmail] || "coluna do e-mail" }
      : { nome: "coluna do nome", email: "coluna do e-mail" };
  }

  const contatos: Contato[] = [];
  for (let i = inicio; i < linhas.length; i++) {
    const nome = (linhas[i][colNome] ?? "").replace(/\s+/g, " ").trim();
    const celula = (linhas[i][colEmail] ?? "").trim();
    const emails = separarEmails(celula);
    const linha = celulas.indexOf(linhas[i]) + 1;
    if (!nome && !emails.length) continue;
    if (!nome) {
      problemas.push(`Linha ${linha}: e-mail sem nome (${celula}).`);
      continue;
    }
    if (!emails.length) {
      problemas.push(`Linha ${linha}: ${nome} sem e-mail válido${celula ? ` ("${celula}")` : ""}.`);
      continue;
    }
    contatos.push({ nome, emails, linha });
  }
  if (!contatos.length && !problemas.length) problemas.push("A planilha não tem nenhuma linha com nome e e-mail.");
  return { contatos, problemas, colunas: rotulos };
}

// ---------- busca ----------

const TRATAMENTOS = new Set([
  "sr",
  "sra",
  "srs",
  "sras",
  "senhor",
  "senhora",
  "dr",
  "dra",
  "doutor",
  "doutora",
  "prof",
  "profa",
  "professor",
  "professora",
  "exmo",
  "exma",
  "ilmo",
  "ilma",
  "excelentissimo",
  "excelentissima",
  "ilustrissimo",
  "ilustrissima",
  "eng",
  "arq",
  "me",
  "ma",
]);
const LIGACOES = new Set(["de", "da", "do", "das", "dos", "e", "d"]);

/** Palavras do nome que contam na comparação. */
export function tokensDoNome(nome: string): string[] {
  const t = nome
    .normalize("NFD")
    .replace(ACENTOS, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  while (t.length && TRATAMENTOS.has(t[0])) t.shift();
  return t.filter((p) => !LIGACOES.has(p));
}

export const chaveDoNome = (nome: string): string => tokensDoNome(nome).join(" ");

function distancia(a: string, b: string, teto: number): number {
  if (Math.abs(a.length - b.length) > teto) return teto + 1;
  let ant = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const atual = [i];
    let menor = i;
    for (let j = 1; j <= b.length; j++) {
      atual[j] = Math.min(ant[j] + 1, atual[j - 1] + 1, ant[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      menor = Math.min(menor, atual[j]);
    }
    if (menor > teto) return teto + 1;
    ant = atual;
  }
  return ant[b.length];
}

const contem = (maior: string[], menor: string[]): boolean => menor.length >= 2 && menor.every((p) => maior.includes(p));

function parecido(a: string[], b: string[]): boolean {
  if (!a.length || !b.length) return false;
  if (contem(a, b) || contem(b, a)) return a[0] === b[0];
  if (a.length >= 2 && b.length >= 2 && a[0] === b[0] && a[a.length - 1] === b[b.length - 1]) return true;
  const ca = a.join(" ");
  const cb = b.join(" ");
  return Math.min(ca.length, cb.length) >= 10 && distancia(ca, cb, 2) <= 2;
}

/** Junta contatos com o mesmo nome e os mesmos e-mails (linha repetida na planilha): não é ambiguidade. */
function semRepetidos(lista: Contato[]): Contato[] {
  const vistos = new Map<string, Contato>();
  for (const c of lista) {
    const k = `${chaveDoNome(c.nome)}|${[...c.emails].sort().join(",")}`;
    if (!vistos.has(k)) vistos.set(k, c);
  }
  return [...vistos.values()];
}

export function procurar(nome: string, contatos: readonly Contato[]): Casamento {
  const alvo = tokensDoNome(nome);
  if (!alvo.length) return { tipo: "nenhum" };
  const chave = alvo.join(" ");
  const exatos = semRepetidos(contatos.filter((c) => chaveDoNome(c.nome) === chave));
  if (exatos.length === 1) return { tipo: "exato", contato: exatos[0] };
  if (exatos.length > 1) return { tipo: "ambiguo", candidatos: exatos };
  const proximos = semRepetidos(contatos.filter((c) => parecido(alvo, tokensDoNome(c.nome))));
  if (proximos.length === 1) return { tipo: "aproximado", contato: proximos[0] };
  if (proximos.length > 1) return { tipo: "ambiguo", candidatos: proximos };
  return { tipo: "nenhum" };
}
