import { textoDoHtml } from "@nucleo/dominio/editor";
import { conferirProcesso } from "../src/modelo/confronto";
import { citacoes, classificar, limparHtml, semAssinatura, trecho } from "../src/modelo/despacho";
import type { DespachoLido, LinhaDiario, RespostaProcesso } from "../src/modelo/tipos";
import { checar, secao } from "./util";

const AVISO_GOOF =
  "Prezados(as) Senhores(as):\n\nInformamos que o(s) seguinte(s) ato(s) abaixo relacionado(s) está(ão) publicado(s) no Diário Oficial do Município de Maringá edição n.º 4936 de 01 de outubro de 2026:\n\n- Decreto 1816 (9752753)\n\nAtenciosamente.";

/** O documento como o SEI devolve: página inteira, com estilos no <head> e o bloco de assinatura no fim. */
const HTML_SEI = `<!DOCTYPE html><html><head><title>SEI/PMM - 9747500 - Despacho</title>
<style>p.Texto_Justificado {font-size:12pt; text-align:justify;} .Tabela_Texto {margin:0}</style>
<script>var x = 1;</script></head><body>
<!-- cabeçalho -->
<p class="Texto_Justificado">Ao Diário Oficial do Município,</p>
<p class="Texto_Justificado">Segue para publicação o(a) decreto/portaria abaixo relacionado(a):</p>
<p class="Texto_Justificado">- Decreto 1809 (9747436);</p>
<p class="Texto_Justificado">- Decreto 1810 (9747661).</p>
<p class="Texto_Justificado">Atenciosamente,</p>
<table><tr><td><img src="x.png"></td><td><p>Documento assinado eletronicamente por <b>Ana Souza</b>, <b>Assessora</b>, em 17/11/2026, às 10:31, conforme horário oficial de Brasília.</p></td></tr></table>
<p>A autenticidade deste documento pode ser conferida no site, informando o código verificador <b>9747500</b> e o código CRC <b>ABC123</b>.</p>
</body></html>`;

const lin = (n: number, documento: string, edicao = "4936", publicacao = "2026-10-01"): LinhaDiario => ({
  n,
  processo: "01.06.00172277/2026.04",
  chaveProcesso: "0106001722772026O4".replace(/\D/g, ""),
  documento,
  edicao,
  publicacao,
});
const desp = (classe: DespachoLido["classe"], documentos: string[], extra: Partial<DespachoLido> = {}): DespachoLido => ({
  numero: "1",
  titulo: "Despacho",
  unidade: classe === "aviso" ? "GOOF" : "SMGP",
  daPublicadora: classe === "aviso",
  classe,
  trecho: "",
  edicoes: [],
  datas: [],
  documentos,
  posicao: classe === "aviso" ? 9 : 5,
  ...extra,
});
const resp = (despachos: DespachoLido[], titulos: Record<string, string> = {}): RespostaProcesso => ({
  status: "ok",
  protocolo: "",
  despachos,
  totalDespachos: despachos.length,
  titulos: { 9752753: "Decreto 1816", 9747436: "Decreto 1809", ...titulos },
  truncado: false,
});

export function verificarSemaforo(): void {
  secao("aviso real da GOOF");
  checar("é aviso (da publicadora)", classificar(AVISO_GOOF, true) === "aviso");
  checar("de outra unidade, o mesmo texto não é pedido", classificar(AVISO_GOOF, false) === "outro");
  const c = citacoes(AVISO_GOOF);
  checar(
    "edição 4936, data por extenso e o documento",
    c.edicoes.join() === "4936" && c.datas.join() === "2026-10-01" && c.documentos.join() === "9752753",
    c,
  );

  secao("limpeza do HTML antes de ler e de mostrar");
  const texto = semAssinatura(textoDoHtml(limparHtml(HTML_SEI)));
  checar("sem título, estilos, script e comentário", !/Texto_Justificado|font-size|var x|SEI\/PMM|cabeçalho/.test(texto), texto);
  checar("sem o bloco de assinatura e autenticação", !/assinado eletronicamente|autenticidade|9747500|17\/11\/2026/.test(texto), texto);
  checar("o conteúdo fica, com a lista em linhas", /Segue para publicação/.test(texto) && /Decreto 1810 \(9747661\)/.test(texto));
  const tr = trecho(texto);
  checar(
    "o trecho preserva as quebras de linha da lista",
    tr.split("\n").length >= 4 && tr.includes("- Decreto 1809 (9747436);\n- Decreto 1810"),
    tr,
  );
  checar(
    "a data da assinatura não vira data do Diário",
    citacoes("Ciente. Maringá, 30 de setembro de 2026. Em 17/11/2026.").datas.length === 0,
  );
  checar(
    "'do dia 18/11/2026' vira data do Diário",
    citacoes("para publicação no Diário Oficial do dia 18/11/2026").datas.join() === "2026-11-18",
  );

  secao("semáforo por documento");
  const verde = conferirProcesso(
    [lin(1, "9752753")],
    resp([desp("aviso", ["9752753"], { edicoes: ["4936"], datas: ["2026-10-01"] }), desp("solicitacao", ["9752753"])]),
  );
  checar(
    "publicado + solicitado + avisado = verde",
    verde.documentos[0].semaforo === "verde" && verde.estado === "concluir",
    verde.documentos[0],
  );
  const pronto = conferirProcesso([lin(1, "9752753")], resp([desp("solicitacao", ["9752753"])]));
  checar(
    "publicado + solicitado, aguardando a GOOF = verde (e o processo pronto)",
    pronto.documentos[0].semaforo === "verde" && pronto.estado === "gerar",
  );
  const edicaoErrada = conferirProcesso(
    [lin(1, "9752753", "4937")],
    resp([desp("aviso", ["9752753"], { edicoes: ["4936"] }), desp("solicitacao", ["9752753"])]),
  );
  checar(
    "aviso da GOOF cita outra edição = vermelho (a planilha manda) e o aviso vai para correção",
    edicaoErrada.documentos[0].semaforo === "vermelho" &&
      /pela planilha é a 4937/.test(edicaoErrada.documentos[0].avisos.join()) &&
      edicaoErrada.estado === "corrigir",
    edicaoErrada.documentos[0],
  );
  const dataErrada = conferirProcesso(
    [lin(1, "9752753", "4936", "2026-10-02")],
    resp([desp("aviso", ["9752753"], { datas: ["2026-10-01"] }), desp("solicitacao", ["9752753"])]),
  );
  checar(
    "aviso da GOOF cita outra data = vermelho",
    dataErrada.documentos[0].semaforo === "vermelho" && /diferente da planilha/.test(dataErrada.detalhe ?? ""),
    dataErrada.detalhe,
  );
  const semSol = conferirProcesso([lin(1, "9752753")], resp([]));
  checar("sem solicitação = vermelho", semSol.documentos[0].semaforo === "vermelho");
  const fora = conferirProcesso(
    [lin(1, "9752753"), lin(2, "9747436")],
    resp([desp("aviso", ["9752753"], { edicoes: ["4936"] }), desp("solicitacao", ["9752753", "9747436"])]),
  );
  checar(
    "fora do aviso da mesma edição = vermelho; o coberto fica verde",
    fora.documentos[0].semaforo === "verde" && fora.documentos[1].semaforo === "vermelho" && fora.estado === "corrigir",
  );
  const depois = conferirProcesso(
    [lin(1, "9752753"), lin(2, "9747436", "4940", "2026-10-07")],
    resp([desp("aviso", ["9752753"], { edicoes: ["4936"] }), desp("solicitacao", ["9752753", "9747436"])]),
  );
  checar(
    "ato de outra edição, depois do aviso: verde, despacho complementar só com ele",
    depois.documentos[1].semaforo === "verde" &&
      depois.estado === "gerar" &&
      depois.despacho?.modo === "complementar" &&
      depois.despacho.atos.map((d) => d.linha.documento).join() === "9747436",
    depois,
  );
  const semLista = conferirProcesso([lin(1, "9752753")], resp([desp("aviso", []), desp("solicitacao", ["9752753"])]));
  checar(
    "aviso sem lista de documentos = amarelo, e o aviso vai para correção",
    semLista.documentos[0].semaforo === "amarelo" && semLista.estado === "corrigir",
    semLista.documentos[0],
  );
  const naoPub = conferirProcesso([lin(1, "9752753")], resp([desp("solicitacao", ["9752753", "9747436"])]));
  checar(
    "solicitado e não publicado = vermelho",
    naoPub.naoPublicados[0]?.semaforo === "vermelho" && naoPub.naoPublicados[0].titulo === "Decreto 1809",
  );
  checar("processo não lido = cinza", conferirProcesso([lin(1, "9752753")], undefined).documentos[0].semaforo === "cinza");

  secao("planilha como verdade: data da solicitação e período");
  const pedidoOutroDia = conferirProcesso(
    [lin(1, "9752753", "4936", "2026-10-02")],
    resp([desp("solicitacao", ["9752753"], { datas: ["2026-10-01"] })]),
  );
  checar(
    "saiu em outro dia que o pedido: amarelo (observação), gerar o despacho",
    pedidoOutroDia.documentos[0].semaforo === "amarelo" &&
      pedidoOutroDia.estado === "gerar" &&
      /saiu em 02\/10\/2026/.test(pedidoOutroDia.documentos[0].avisos.join()),
    pedidoOutroDia.documentos[0].avisos,
  );
  const periodo = { inicio: "2026-09-28", fim: "2026-10-02" };
  const futuro = conferirProcesso(
    [lin(1, "9752753")],
    resp([desp("solicitacao", ["9752753"]), desp("solicitacao", ["9747436"], { datas: ["2026-10-09"] })]),
    { periodo },
  );
  checar(
    "pedido para dia fora do período da planilha: amarelo, e o despacho sai parcial",
    futuro.naoPublicados[0]?.semaforo === "amarelo" &&
      futuro.naoPublicados[0].aguardando &&
      futuro.estado === "gerar" &&
      futuro.despacho?.modo === "parcial" &&
      futuro.despacho.pendentes[0]?.documento === "9747436",
    futuro,
  );
  checar(
    "a observação diz o período da planilha",
    /28\/09\/2026 a 02\/10\/2026/.test(futuro.naoPublicados[0]?.avisos.join() ?? ""),
    futuro.naoPublicados[0]?.avisos,
  );
  const dentro = conferirProcesso(
    [lin(1, "9752753")],
    resp([desp("solicitacao", ["9752753"]), desp("solicitacao", ["9747436"], { datas: ["2026-09-30"] })]),
    { periodo },
  );
  checar(
    "pedido para dia dentro do período e ausente da planilha: vermelho, falta documento",
    dentro.naoPublicados[0]?.semaforo === "vermelho" && dentro.estado === "falta",
  );
  const semData = conferirProcesso([lin(1, "9752753")], resp([desp("solicitacao", ["9752753", "9747436"])]), { periodo });
  checar("pedido sem data e ausente da planilha: vermelho", semData.naoPublicados[0]?.semaforo === "vermelho");
  const misto = conferirProcesso([lin(1, "9752753")], resp([desp("solicitacao", ["9747436"], { datas: ["2026-10-09"] })]), { periodo });
  checar("aguardando + publicado sem solicitação = pendência (o vermelho manda)", misto.estado === "pendencia");
}
