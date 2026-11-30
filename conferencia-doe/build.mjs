#!/usr/bin/env node
/**
 * Build da Conferencia do Diario Oficial.
 *
 *   dist/js/init_conferencia_doe.js     content script (IIFE, mundo isolado, janela de topo do SEI)
 *   dist/js/conferencia-doe/app.js      app de html/conferencia-doe.html (ESM): aba do painel lateral
 *   dist/html/conferencia-doe.html      copia de estatico/
 *   dist/css/conferencia-doe.css        sei-comum/src/ui/base.css + lista.css + acoesNumeroProcesso.css + estatico/conferencia-doe.css
 * JS todo ASCII e DOM seguro (portoes de bytes abaixo).
 */
import { build } from "esbuild";
import { copyFile, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = dirname(fileURLToPath(import.meta.url));
const DIST = resolve(AQUI, "..", "dist");

const comum = {
  bundle: true,
  minify: true,
  target: ["chrome116", "firefox115"],
  // Acentos saem como \uXXXX: regra do projeto para JS da extensao.
  charset: "ascii",
  logLevel: "warning",
  legalComments: "none",
  loader: { ".css": "text" },
  banner: { js: "/* GERADO por conferencia-doe/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */" },
};

await rm(join(DIST, "js", "conferencia-doe"), { recursive: true, force: true });
await mkdir(join(DIST, "js", "conferencia-doe"), { recursive: true });
await build({ ...comum, entryPoints: [resolve(AQUI, "src/app/main.ts")], outfile: join(DIST, "js", "conferencia-doe", "app.js"), format: "esm" });
await build({ ...comum, entryPoints: [resolve(AQUI, "src/pagina/main.ts")], outfile: join(DIST, "js", "init_conferencia_doe.js"), format: "iife" });

const SAIDAS = ["js/init_conferencia_doe.js", "js/conferencia-doe/app.js"];

await mkdir(join(DIST, "html"), { recursive: true });
await mkdir(join(DIST, "css"), { recursive: true });
await copyFile(resolve(AQUI, "estatico/conferencia-doe.html"), join(DIST, "html", "conferencia-doe.html"));
const css = await Promise.all(
  ["../sei-comum/src/ui/base.css", "../sei-comum/src/ui/lista.css", "../sei-comum/src/ui/acoesNumeroProcesso.css", "estatico/conferencia-doe.css"].map((f) =>
    readFile(resolve(AQUI, f), "utf8"),
  ),
);
await writeFile(join(DIST, "css", "conferencia-doe.css"), `/* GERADO por conferencia-doe/build.mjs. NAO EDITE ESTE ARQUIVO. */\n${css.join("\n")}`);

let falhou = false;
for (const f of SAIDAS) {
  const bytes = await readFile(join(DIST, f));
  const i = bytes.findIndex((b) => b > 0x7f);
  if (i >= 0) {
    console.error(`ERRO: byte nao-ASCII em dist/${f} (posicao ${i}): ${bytes.subarray(Math.max(0, i - 40), i + 10).toString("utf8")}`);
    falhou = true;
  }
  if (/\.(innerHTML|outerHTML)\s*=(?!=)|insertAdjacentHTML/.test(bytes.toString("utf8"))) {
    console.error(`ERRO: dist/${f} escreve innerHTML/outerHTML/insertAdjacentHTML`);
    falhou = true;
  }
}

const kb = async (f) => `${Math.round((await stat(join(DIST, f))).size / 1024)} KB`;
console.log("\nConferencia do Diario Oficial -- build");
for (const f of [...SAIDAS, "html/conferencia-doe.html", "css/conferencia-doe.css"]) console.log(`  ${f.padEnd(34)} ${await kb(f)}`);
if (falhou) process.exit(1);
