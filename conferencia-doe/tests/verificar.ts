import { resumo } from "./util";
import { verificarApp } from "./verificar-app";
import { verificarBase } from "./verificar-base";
import { verificarConsulta } from "./verificar-consulta";
import { verificarGeracao } from "./verificar-geracao";
import { verificarModelo } from "./verificar-modelo";
import { verificarSemaforo } from "./verificar-semaforo";
import { verificarSituacoes } from "./verificar-situacoes";
import { verificarXlsx } from "./verificar-xlsx";

await verificarModelo();
verificarSemaforo();
await verificarConsulta();
verificarSituacoes();
await verificarXlsx();
await verificarApp();
await verificarGeracao();
await verificarBase();
resumo();
