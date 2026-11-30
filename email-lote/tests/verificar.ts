import { resumo } from "./util";
import { verificarApp } from "./verificar-app";
import { verificarModelo } from "./verificar-modelo";
import { verificarSei } from "./verificar-sei";

await verificarModelo();
await verificarSei();
await verificarApp();
resumo();
