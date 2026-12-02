/* GERADO por grade-controle/build.mjs. NAO EDITE. Rode: npm run build */
"use strict";(()=>{function Ui(o){let e={};for(let[r,t]of Object.entries(o)){let a={};t&&"newValue"in t&&(a.novo=t.newValue),t&&"oldValue"in t&&(a.antigo=t.oldValue),e[r]=a}return e}function _r(o,e){return{obter:async(r=null)=>await o.get(r),gravar:async r=>{await o.set(r)},remover:async r=>{await o.remove(r)},chaves:typeof o.getKeys=="function"?async()=>await o.getKeys():void 0,aoMudar(r){let t=(a,n)=>{n===e&&r(Ui(a))};try{chrome.storage.onChanged.addListener(t)}catch{}return()=>{try{chrome.storage.onChanged.removeListener(t)}catch{}}}}}var fa=o=>String(o).padStart(2,"0");function oe(o=new Date){return`${o.getFullYear()}-${fa(o.getMonth()+1)}-${fa(o.getDate())}`}function ze(o){let e=/^(\d{4})-(\d{2})-(\d{2})$/.exec(o);if(!e)throw new Error(`Data inv\xE1lida: ${o}`);return new Date(Number(e[1]),Number(e[2])-1,Number(e[3]),12)}function Fo(o,e){return Math.round((ze(e).getTime()-ze(o).getTime())/864e5)}function xo(o){let[e,r,t]=o.split("-");return`${t}/${r}/${e}`}function ga(o,e){let r=o;if(typeof o=="string"){if(!o.trim())return;try{r=JSON.parse(o)}catch{return}}return!Array.isArray(r)||r.length===0?void 0:r.map(a=>a?.configGeral).find(Array.isArray)?.find(a=>a?.name===e)?.value}function ha(o,e){let r=ga(o,e);return!(r===!1||r===0||r==="")}function ba(o,e){let r=ga(o,e);return r===!0||r===1||r==="1"}function va(o){try{return!!o.getItem("darkModePro")}catch{return!1}}function xa(o){let e=o.documentElement?.getAttribute("data-spro-tema");return e==="claro"||e==="escuro"?e:null}function Aa(o,e){let r=o.defaultView?.MutationObserver??globalThis.MutationObserver;if(typeof r!="function"||!o.documentElement)return()=>{};let t=new r(e);return t.observe(o.documentElement,{attributes:!0,attributeFilter:["data-spro-tema"]}),()=>t.disconnect()}function ya(o=crypto){if(typeof o.randomUUID=="function")return o.randomUUID();let e=o.getRandomValues(new Uint8Array(16));e[6]=(e[6]??0)&15|64,e[8]=(e[8]??0)&63|128;let r=[...e].map(t=>t.toString(16).padStart(2,"0")).join("");return`${r.slice(0,8)}-${r.slice(8,12)}-${r.slice(12,16)}-${r.slice(16,20)}-${r.slice(20)}`}var Ea=`/*\r
 * Base visual dos m\xF3dulos novos do SEI Pro.\r
 *\r
 * Tokens no :root (e no :host, para valerem dentro de Shadow DOM: o bal\xE3o que o\r
 * content script abre na p\xE1gina do SEI). O modo escuro vem de duas formas:\r
 * for\xE7ado por data-tema (o painel abaixo da lista segue o SEI, que s\xF3 \xE9 escuro\r
 * com o modo noturno do SEI Pro) ou pelo sistema, quando ningu\xE9m for\xE7ou nada\r
 * (o painel lateral). A cor de destaque pode vir do tema do SEI\r
 * (--spro-cor-sei, posta pelo app embutido).\r
 */\r
:root,\r
:host {\r
  --spro-fundo: #ffffff;\r
  --spro-fundo-2: #f6f7f9;\r
  --spro-fundo-3: #eceef2;\r
  --spro-pagina: #f3f4f7;\r
  --spro-texto: #1b1f24;\r
  --spro-suave: #5d6772;\r
  --spro-fraco: #8b939c;\r
  --spro-borda: #e3e6eb;\r
  --spro-borda-forte: #cfd4db;\r
  --spro-destaque: #1f5fbf;\r
  --spro-destaque-texto: #ffffff;\r
  --spro-perigo: #d1352b;\r
  --spro-aviso: #b45c0a;\r
  --spro-ok: #12805c;\r
  --spro-novidade: #6d4fd8;\r
  --spro-estrela: #f2a516;\r
  --spro-sombra-1: 0 1px 2px rgb(16 24 40 / 6%);\r
  --spro-sombra-2: 0 2px 4px -2px rgb(16 24 40 / 8%), 0 6px 14px -4px rgb(16 24 40 / 12%);\r
  --spro-sombra-3: 0 10px 24px -6px rgb(16 24 40 / 18%), 0 24px 56px -12px rgb(16 24 40 / 24%);\r
  --spro-veu: rgb(17 21 28 / 46%);\r
  --spro-raio-p: 6px;\r
  --spro-raio: 8px;\r
  --spro-raio-g: 12px;\r
  --spro-raio-xg: 16px;\r
  --spro-fonte: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;\r
  --spro-mono: ui-monospace, "SF Mono", "Cascadia Mono", "Roboto Mono", Menlo, Consolas, monospace;\r
  --spro-dur: 150ms;\r
  --spro-curva: cubic-bezier(0.2, 0.8, 0.2, 1);\r
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 10%, transparent);\r
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 18%, transparent);\r
  --spro-anel: 0 0 0 3px color-mix(in srgb, var(--spro-destaque) 30%, transparent);\r
  color-scheme: light;\r
}\r
:root[data-tema="escuro"],\r
:host([data-tema="escuro"]) {\r
  --spro-fundo: #1a1d21;\r
  --spro-fundo-2: #22262b;\r
  --spro-fundo-3: #2b3036;\r
  --spro-pagina: #141619;\r
  --spro-texto: #e7e9ec;\r
  --spro-suave: #a4abb3;\r
  --spro-fraco: #767e87;\r
  --spro-borda: #2f343a;\r
  --spro-borda-forte: #3d434a;\r
  --spro-destaque: #79acff;\r
  --spro-destaque-texto: #0a1526;\r
  --spro-perigo: #ff7d73;\r
  --spro-aviso: #e8b04a;\r
  --spro-ok: #4fcf96;\r
  --spro-novidade: #ab98ff;\r
  --spro-estrela: #f6b73c;\r
  --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);\r
  --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);\r
  --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);\r
  --spro-veu: rgb(0 0 0 / 58%);\r
  --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);\r
  --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);\r
  color-scheme: dark;\r
}\r
@media (prefers-color-scheme: dark) {\r
  :root:not([data-tema]),\r
  :host(:not([data-tema])) {\r
    --spro-fundo: #1a1d21;\r
    --spro-fundo-2: #22262b;\r
    --spro-fundo-3: #2b3036;\r
    --spro-pagina: #141619;\r
    --spro-texto: #e7e9ec;\r
    --spro-suave: #a4abb3;\r
    --spro-fraco: #767e87;\r
    --spro-borda: #2f343a;\r
    --spro-borda-forte: #3d434a;\r
    --spro-destaque: #79acff;\r
    --spro-destaque-texto: #0a1526;\r
    --spro-perigo: #ff7d73;\r
    --spro-aviso: #e8b04a;\r
    --spro-ok: #4fcf96;\r
    --spro-novidade: #ab98ff;\r
    --spro-estrela: #f6b73c;\r
    --spro-sombra-1: 0 1px 2px rgb(0 0 0 / 30%);\r
    --spro-sombra-2: 0 2px 4px -2px rgb(0 0 0 / 40%), 0 6px 14px -4px rgb(0 0 0 / 45%);\r
    --spro-sombra-3: 0 10px 24px -6px rgb(0 0 0 / 50%), 0 24px 56px -12px rgb(0 0 0 / 60%);\r
    --spro-veu: rgb(0 0 0 / 58%);\r
    --spro-destaque-suave: color-mix(in srgb, var(--spro-destaque) 14%, transparent);\r
    --spro-destaque-medio: color-mix(in srgb, var(--spro-destaque) 24%, transparent);\r
    color-scheme: dark;\r
  }\r
}\r
/* Destaque na cor do tema do SEI (painel abaixo da lista). No escuro, clareado para ter contraste. */\r
:root[data-cor-sei] {\r
  --spro-destaque: var(--spro-cor-sei);\r
}\r
:root[data-cor-sei][data-tema="escuro"] {\r
  --spro-destaque: color-mix(in srgb, var(--spro-cor-sei) 45%, #ffffff);\r
}\r
\r
/* [hidden] perde para display de classe; o agente aprendeu isso do jeito dif\xEDcil. */\r
[hidden] {\r
  /* biome-ignore lint/complexity/noImportantStyles: [hidden] precisa vencer o display das classes */\r
  display: none !important;\r
}\r
.spro-icone {\r
  flex: none;\r
  vertical-align: middle;\r
}\r
\r
/* ---------- Bot\xF5es ---------- */\r
.spro-botao {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  min-height: 30px;\r
  padding: 0 12px;\r
  font: inherit;\r
  font-size: 13px;\r
  font-weight: 500;\r
  line-height: 1.2;\r
  white-space: nowrap;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda-forte);\r
  border-radius: var(--spro-raio);\r
  box-shadow: var(--spro-sombra-1);\r
  cursor: pointer;\r
  transition:\r
    background var(--spro-dur),\r
    border-color var(--spro-dur),\r
    box-shadow var(--spro-dur),\r
    color var(--spro-dur);\r
}\r
.spro-botao:hover {\r
  background: var(--spro-fundo-2);\r
  border-color: color-mix(in srgb, var(--spro-borda-forte) 60%, var(--spro-texto));\r
}\r
.spro-botao:active {\r
  background: var(--spro-fundo-3);\r
}\r
.spro-botao .spro-icone {\r
  color: var(--spro-suave);\r
}\r
.spro-botao.primario {\r
  color: var(--spro-destaque-texto);\r
  background: var(--spro-destaque);\r
  border-color: transparent;\r
  box-shadow:\r
    var(--spro-sombra-1),\r
    inset 0 1px 0 rgb(255 255 255 / 14%);\r
}\r
.spro-botao.primario .spro-icone {\r
  color: inherit;\r
}\r
.spro-botao.primario:hover {\r
  background: color-mix(in srgb, var(--spro-destaque) 88%, #000000);\r
}\r
.spro-botao.perigo {\r
  color: var(--spro-perigo);\r
}\r
.spro-botao.perigo .spro-icone {\r
  color: inherit;\r
}\r
.spro-botao.primario.perigo {\r
  color: #ffffff;\r
  background: var(--spro-perigo);\r
}\r
.spro-botao.fantasma {\r
  background: transparent;\r
  border-color: transparent;\r
  box-shadow: none;\r
}\r
.spro-botao.fantasma:hover {\r
  background: var(--spro-fundo-3);\r
}\r
.spro-botao.pequeno {\r
  min-height: 26px;\r
  padding: 0 9px;\r
  font-size: 12px;\r
}\r
.spro-botao:disabled,\r
.spro-botao-icone:disabled {\r
  opacity: 0.5;\r
  cursor: default;\r
  pointer-events: none;\r
}\r
.spro-botao-icone {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex: none;\r
  width: 30px;\r
  height: 30px;\r
  padding: 0;\r
  color: var(--spro-suave);\r
  background: none;\r
  border: 0;\r
  border-radius: var(--spro-raio);\r
  cursor: pointer;\r
  transition:\r
    background var(--spro-dur),\r
    color var(--spro-dur);\r
}\r
.spro-botao-icone:hover,\r
.spro-botao-icone[aria-expanded="true"] {\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo-3);\r
}\r
.spro-botao-icone.pequeno {\r
  width: 26px;\r
  height: 26px;\r
}\r
\r
/* ---------- Campos ---------- */\r
.spro-campo {\r
  box-sizing: border-box;\r
  min-height: 32px;\r
  min-width: 0;\r
  padding: 5px 10px;\r
  font: inherit;\r
  font-size: 13px;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda-forte);\r
  border-radius: var(--spro-raio);\r
  transition:\r
    border-color var(--spro-dur),\r
    box-shadow var(--spro-dur);\r
}\r
.spro-campo::placeholder {\r
  color: var(--spro-fraco);\r
}\r
.spro-campo:hover {\r
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto));\r
}\r
textarea.spro-campo {\r
  resize: vertical;\r
  line-height: 1.45;\r
  padding: 8px 10px;\r
}\r
.spro-campo:focus,\r
.spro-campo:focus-visible {\r
  outline: none;\r
  border-color: var(--spro-destaque);\r
  box-shadow: var(--spro-anel);\r
}\r
.spro-botao:focus-visible,\r
.spro-botao-icone:focus-visible,\r
.spro-combo:focus-visible,\r
.spro-chip:focus-visible,\r
.spro-segmentado button:focus-visible {\r
  outline: none;\r
  box-shadow: var(--spro-anel);\r
}\r
/* No menu o fundo j\xE1 mostra o item em foco (o foco anda junto com o mouse). */\r
.spro-menu-item:focus-visible {\r
  outline: none;\r
}\r
input[type="checkbox"],\r
input[type="radio"] {\r
  accent-color: var(--spro-destaque);\r
}\r
\r
/* ---------- Controle segmentado ---------- */\r
.spro-segmentado {\r
  display: inline-flex;\r
  align-items: stretch;\r
  gap: 2px;\r
  padding: 2px;\r
  background: var(--spro-fundo-3);\r
  border-radius: calc(var(--spro-raio) + 1px);\r
}\r
.spro-segmentado button {\r
  all: unset;\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  gap: 6px;\r
  min-height: 26px;\r
  padding: 0 11px;\r
  font-size: 12.5px;\r
  font-weight: 500;\r
  color: var(--spro-suave);\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
  white-space: nowrap;\r
  transition:\r
    background var(--spro-dur),\r
    color var(--spro-dur),\r
    box-shadow var(--spro-dur);\r
}\r
.spro-segmentado button:hover {\r
  color: var(--spro-texto);\r
}\r
.spro-segmentado button[aria-selected="true"],\r
.spro-segmentado button[aria-pressed="true"],\r
.spro-segmentado button[aria-checked="true"] {\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  box-shadow: var(--spro-sombra-1);\r
  font-weight: 600;\r
}\r
\r
/* ---------- Chips (etiquetas) e p\xEDlulas ---------- */\r
.spro-chip {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  min-height: 24px;\r
  padding: 0 10px;\r
  font: inherit;\r
  font-size: 12px;\r
  font-weight: 500;\r
  color: var(--spro-texto);\r
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 30%, var(--spro-fundo));\r
  border: 1px solid color-mix(in srgb, var(--cor, var(--spro-borda-forte)) 60%, transparent);\r
  border-radius: 999px;\r
  cursor: pointer;\r
  transition:\r
    background var(--spro-dur),\r
    border-color var(--spro-dur),\r
    opacity var(--spro-dur);\r
}\r
:root[data-tema="escuro"] .spro-chip,\r
:host([data-tema="escuro"]) .spro-chip {\r
  background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));\r
}\r
@media (prefers-color-scheme: dark) {\r
  :root:not([data-tema]) .spro-chip,\r
  :host(:not([data-tema])) .spro-chip {\r
    background: color-mix(in srgb, var(--cor, var(--spro-fundo-3)) 16%, var(--spro-fundo));\r
  }\r
}\r
.spro-chip::before {\r
  content: "";\r
  width: 7px;\r
  height: 7px;\r
  border-radius: 50%;\r
  background: var(--cor, var(--spro-fraco));\r
}\r
.spro-chip[aria-pressed="false"] {\r
  color: var(--spro-suave);\r
  background: transparent;\r
  border-color: var(--spro-borda-forte);\r
  border-style: dashed;\r
}\r
.spro-pilula {\r
  --tom: var(--spro-suave);\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 4px;\r
  min-height: 20px;\r
  max-width: 100%;\r
  padding: 0 7px;\r
  font-size: 11.5px;\r
  font-weight: 500;\r
  line-height: 1;\r
  white-space: nowrap;\r
  color: var(--tom);\r
  background: color-mix(in srgb, var(--tom) 11%, transparent);\r
  border-radius: 999px;\r
  box-sizing: border-box;\r
}\r
.spro-pilula > span {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
\r
/* ---------- Seletor inteligente (combobox) ---------- */\r
.spro-combo {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  box-sizing: border-box;\r
  min-height: 30px;\r
  min-width: 0;\r
  max-width: 100%;\r
  padding: 0 8px 0 10px;\r
  font: inherit;\r
  font-size: 13px;\r
  text-align: left;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda-forte);\r
  border-radius: var(--spro-raio);\r
  box-shadow: var(--spro-sombra-1);\r
  cursor: pointer;\r
  transition:\r
    background var(--spro-dur),\r
    border-color var(--spro-dur),\r
    box-shadow var(--spro-dur);\r
}\r
.spro-combo:hover {\r
  background: var(--spro-fundo-2);\r
}\r
.spro-combo > .spro-icone {\r
  color: var(--spro-suave);\r
}\r
.spro-combo > .spro-icone:last-child {\r
  margin-left: auto;\r
  color: var(--spro-fraco);\r
  transition: transform var(--spro-dur) var(--spro-curva);\r
}\r
.spro-combo-aberto {\r
  border-color: var(--spro-destaque);\r
  box-shadow: var(--spro-anel);\r
}\r
.spro-combo-aberto > .spro-icone:last-child {\r
  transform: rotate(180deg);\r
}\r
.spro-combo-ativo {\r
  color: var(--spro-destaque);\r
  background: var(--spro-destaque-suave);\r
  border-color: color-mix(in srgb, var(--spro-destaque) 45%, transparent);\r
}\r
.spro-combo-ativo:hover {\r
  background: var(--spro-destaque-medio);\r
}\r
.spro-combo-ativo > .spro-icone {\r
  color: inherit;\r
}\r
.spro-combo-texto {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 6px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
.spro-combo-rotulo {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.spro-combo-vazio {\r
  color: var(--spro-suave);\r
  white-space: nowrap;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
.spro-combo-compl {\r
  flex: 0 1 auto;\r
  min-width: 0;\r
  overflow: hidden;\r
  font-size: 12px;\r
  color: var(--spro-suave);\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.spro-combo-erro {\r
  border-color: var(--spro-perigo);\r
}\r
.spro-combo-mais {\r
  flex: none;\r
  padding: 1px 6px;\r
  font-size: 11px;\r
  font-weight: 600;\r
  color: var(--spro-destaque-texto);\r
  background: var(--spro-destaque);\r
  border-radius: 999px;\r
}\r
.spro-combo-cor {\r
  flex: none;\r
  width: 9px;\r
  height: 9px;\r
  border-radius: 50%;\r
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 12%);\r
}\r
.spro-combo-pop,\r
.spro-menu-pop {\r
  position: fixed;\r
  z-index: 2147483000;\r
  display: flex;\r
  flex-direction: column;\r
  box-sizing: border-box;\r
  overflow: hidden;\r
  font-family: var(--spro-fonte);\r
  font-size: 13px;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
  box-shadow: var(--spro-sombra-3);\r
  animation: spro-surgir 140ms var(--spro-curva);\r
  transform-origin: top center;\r
}\r
.spro-flutuante-cima {\r
  transform-origin: bottom center;\r
}\r
@keyframes spro-surgir {\r
  from {\r
    opacity: 0;\r
    transform: translateY(-4px) scale(0.98);\r
  }\r
}\r
.spro-combo-cabeca {\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  padding: 0 10px;\r
  color: var(--spro-fraco);\r
  border-bottom: 1px solid var(--spro-borda);\r
}\r
.spro-combo-busca {\r
  flex: 1;\r
  min-width: 0;\r
  height: 38px;\r
  padding: 0;\r
  font: inherit;\r
  color: var(--spro-texto);\r
  background: transparent;\r
  border: 0;\r
  outline: none;\r
}\r
.spro-combo-busca::placeholder {\r
  color: var(--spro-fraco);\r
}\r
.spro-combo-lista {\r
  flex: 1 1 auto;\r
  min-height: 0;\r
  margin: 0;\r
  padding: 4px;\r
  overflow: auto;\r
  list-style: none;\r
  outline: none;\r
  overscroll-behavior: contain;\r
  scrollbar-width: thin;\r
}\r
.spro-combo-op {\r
  display: flex;\r
  align-items: center;\r
  gap: 9px;\r
  padding: 6px 8px;\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
  user-select: none;\r
}\r
.spro-combo-op > .spro-icone {\r
  color: var(--spro-suave);\r
}\r
.spro-combo-op-ativa {\r
  background: var(--spro-fundo-3);\r
}\r
.spro-combo-op[aria-selected="true"] {\r
  font-weight: 600;\r
}\r
.spro-combo-op-textos {\r
  display: grid;\r
  gap: 1px;\r
  min-width: 0;\r
  flex: 1 1 auto;\r
}\r
.spro-combo-op-rotulo {\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.spro-combo-op-rotulo mark {\r
  color: inherit;\r
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);\r
  border-radius: 2px;\r
}\r
.spro-combo-op-linha {\r
  display: flex;\r
  align-items: baseline;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
.spro-combo-op-linha > .spro-combo-op-rotulo {\r
  flex: none;\r
  max-width: 55%;\r
}\r
.spro-combo-op-compl {\r
  min-width: 0;\r
  overflow: hidden;\r
  font-size: 12px;\r
  font-weight: 400;\r
  color: var(--spro-suave);\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.spro-combo-op-compl mark {\r
  color: inherit;\r
  background: color-mix(in srgb, var(--spro-estrela) 35%, transparent);\r
  border-radius: 2px;\r
}\r
.spro-combo-op-desc {\r
  font-size: 11.5px;\r
  font-weight: 400;\r
  color: var(--spro-suave);\r
  white-space: normal;\r
}\r
.spro-combo-caixa {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex: none;\r
  width: 16px;\r
  height: 16px;\r
  box-sizing: border-box;\r
  color: var(--spro-destaque-texto);\r
  border: 1.5px solid var(--spro-borda-forte);\r
  border-radius: 5px;\r
  transition:\r
    background var(--spro-dur),\r
    border-color var(--spro-dur);\r
}\r
.spro-combo-op[aria-selected="true"] .spro-combo-caixa {\r
  background: var(--spro-destaque);\r
  border-color: var(--spro-destaque);\r
}\r
.spro-combo-caixa .spro-icone {\r
  stroke-width: 3;\r
}\r
.spro-combo-conta {\r
  flex: none;\r
  margin-left: auto;\r
  min-width: 18px;\r
  padding: 0 6px;\r
  font-size: 11px;\r
  font-weight: 500;\r
  font-variant-numeric: tabular-nums;\r
  text-align: center;\r
  color: var(--spro-suave);\r
  background: var(--spro-fundo-3);\r
  border-radius: 999px;\r
}\r
.spro-combo-marca {\r
  flex: none;\r
  margin-left: auto;\r
  display: inline-flex;\r
  color: var(--spro-destaque);\r
}\r
.spro-combo-conta + .spro-combo-marca {\r
  margin-left: 0;\r
}\r
.spro-combo-extras:empty {\r
  display: none;\r
}\r
.spro-combo-nada {\r
  margin: 0;\r
  padding: 14px 12px;\r
  text-align: center;\r
  color: var(--spro-suave);\r
}\r
.spro-combo-resumo {\r
  margin: 0;\r
  padding: 6px 12px 7px;\r
  font-size: 11.5px;\r
  color: var(--spro-fraco);\r
  border-top: 1px solid var(--spro-borda);\r
}\r
.spro-combo-falha {\r
  color: var(--spro-perigo);\r
}\r
.spro-combo-esqueleto {\r
  display: flex;\r
  align-items: center;\r
  height: 32px;\r
  padding: 0 8px;\r
}\r
.spro-combo-esqueleto > span {\r
  display: block;\r
  height: 10px;\r
  background: linear-gradient(90deg, var(--spro-fundo-3) 25%, var(--spro-fundo-2) 50%, var(--spro-fundo-3) 75%);\r
  background-size: 200% 100%;\r
  border-radius: 5px;\r
  animation: spro-brilho-esqueleto 1.3s linear infinite;\r
}\r
@keyframes spro-brilho-esqueleto {\r
  to {\r
    background-position: -200% 0;\r
  }\r
}\r
.spro-combo-criar {\r
  all: unset;\r
  display: flex;\r
  align-items: center;\r
  gap: 8px;\r
  margin: 0 4px 4px;\r
  padding: 7px 8px;\r
  font-weight: 500;\r
  color: var(--spro-destaque);\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
}\r
.spro-combo-criar:hover,\r
.spro-combo-criar:focus-visible {\r
  background: var(--spro-destaque-suave);\r
}\r
.spro-combo-rodape {\r
  display: flex;\r
  align-items: center;\r
  gap: 4px;\r
  padding: 6px 6px 6px 12px;\r
  background: var(--spro-fundo-2);\r
  border-top: 1px solid var(--spro-borda);\r
}\r
.spro-combo-total {\r
  flex: 1;\r
  font-size: 12px;\r
  color: var(--spro-suave);\r
  white-space: nowrap;\r
}\r
.spro-combo-acao {\r
  all: unset;\r
  padding: 4px 8px;\r
  font-size: 12px;\r
  font-weight: 500;\r
  color: var(--spro-destaque);\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
}\r
.spro-combo-acao:hover,\r
.spro-combo-acao:focus-visible {\r
  background: var(--spro-destaque-suave);\r
}\r
.spro-combo-acao:disabled {\r
  color: var(--spro-fraco);\r
  pointer-events: none;\r
}\r
\r
/* ---------- Menu ---------- */\r
.spro-menu-pop {\r
  padding: 5px;\r
  overflow: auto;\r
}\r
.spro-menu-item {\r
  all: unset;\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  padding: 7px 10px 7px 8px;\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
  white-space: nowrap;\r
}\r
.spro-menu-item:hover,\r
.spro-menu-item:focus {\r
  background: var(--spro-fundo-3);\r
}\r
.spro-menu-icone {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  width: 24px;\r
  height: 24px;\r
  flex: none;\r
  color: var(--spro-suave);\r
  background: var(--spro-fundo-2);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-p);\r
  box-sizing: border-box;\r
}\r
.spro-menu-item:hover .spro-menu-icone,\r
.spro-menu-item:focus .spro-menu-icone {\r
  color: var(--spro-destaque);\r
  background: var(--spro-fundo);\r
}\r
.spro-menu-rotulo {\r
  flex: 1;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
.spro-menu-dica {\r
  font-size: 11.5px;\r
  color: var(--spro-fraco);\r
  font-variant-numeric: tabular-nums;\r
}\r
.spro-menu-perigo {\r
  color: var(--spro-perigo);\r
}\r
.spro-menu-perigo .spro-menu-icone,\r
.spro-menu-perigo:hover .spro-menu-icone,\r
.spro-menu-perigo:focus .spro-menu-icone {\r
  color: var(--spro-perigo);\r
  background: color-mix(in srgb, var(--spro-perigo) 10%, transparent);\r
  border-color: color-mix(in srgb, var(--spro-perigo) 22%, transparent);\r
}\r
.spro-menu-sep {\r
  height: 1px;\r
  margin: 5px 6px;\r
  background: var(--spro-borda);\r
}\r
\r
/* ---------- Di\xE1logo ---------- */\r
dialog.spro-dialogo {\r
  box-sizing: border-box;\r
  width: min(580px, calc(100vw - 24px));\r
  max-width: none;\r
  max-height: min(calc(100vh - 32px), 820px);\r
  padding: 0;\r
  font-family: var(--spro-fonte);\r
  font-size: 13px;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-xg);\r
  box-shadow: var(--spro-sombra-3);\r
  overflow: hidden;\r
}\r
dialog.spro-dialogo[open] {\r
  display: flex;\r
  flex-direction: column;\r
  animation: spro-dialogo-entrar 180ms var(--spro-curva);\r
}\r
@keyframes spro-dialogo-entrar {\r
  from {\r
    opacity: 0;\r
    transform: translateY(8px) scale(0.985);\r
  }\r
}\r
dialog.spro-dialogo::backdrop {\r
  background: var(--spro-veu);\r
  backdrop-filter: blur(2px);\r
}\r
dialog.spro-dialogo > header {\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  padding: 16px 16px 12px 18px;\r
  flex: none;\r
}\r
.spro-dialogo-icone {\r
  display: inline-flex;\r
  align-items: center;\r
  justify-content: center;\r
  flex: none;\r
  width: 34px;\r
  height: 34px;\r
  color: var(--spro-destaque);\r
  background: var(--spro-destaque-suave);\r
  border-radius: var(--spro-raio);\r
}\r
dialog.spro-dialogo > header h2 {\r
  flex: 1;\r
  min-width: 0;\r
  margin: 0;\r
  text-align: left;\r
  font-size: 15.5px;\r
  font-weight: 650;\r
  letter-spacing: -0.005em;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
  white-space: nowrap;\r
}\r
.spro-dialogo-corpo {\r
  display: grid;\r
  gap: 12px;\r
  min-height: 0;\r
  padding: 2px 18px 18px;\r
  overflow: auto;\r
  scrollbar-width: thin;\r
}\r
.spro-dialogo-rodape {\r
  position: sticky;\r
  bottom: -18px;\r
  z-index: 1;\r
  display: flex;\r
  flex-wrap: wrap;\r
  justify-content: flex-end;\r
  gap: 8px;\r
  margin: 6px -18px -18px;\r
  padding: 12px 18px;\r
  background: var(--spro-fundo-2);\r
  border-top: 1px solid var(--spro-borda);\r
}\r
.spro-dialogo-rodape > .spro-esquerda {\r
  margin-right: auto;\r
}\r
\r
/* ---------- Aviso (toast) ---------- */\r
.spro-aviso {\r
  position: fixed;\r
  left: 50%;\r
  bottom: 16px;\r
  z-index: 2147483001;\r
  display: flex;\r
  align-items: center;\r
  gap: 12px;\r
  max-width: min(560px, calc(100vw - 24px));\r
  box-sizing: border-box;\r
  padding: 10px 10px 10px 14px;\r
  font-family: var(--spro-fonte);\r
  font-size: 13px;\r
  line-height: 1.35;\r
  color: #f3f5f8;\r
  background: #1f2329;\r
  border: 1px solid rgb(255 255 255 / 8%);\r
  border-radius: var(--spro-raio-g);\r
  box-shadow: var(--spro-sombra-3);\r
  transform: translateX(-50%);\r
  animation: spro-aviso-entrar 220ms var(--spro-curva);\r
}\r
/* Como popover (camada de cima, acima de di\xE1logo aberto): sem a posi\xE7\xE3o e a margem padr\xE3o do navegador. */\r
.spro-aviso[popover] {\r
  inset: auto auto 16px 50%;\r
  margin: 0;\r
  overflow: visible;\r
}\r
.spro-aviso > .spro-icone {\r
  color: #8fd6b4;\r
}\r
.spro-aviso > span {\r
  flex: 1;\r
}\r
@keyframes spro-aviso-entrar {\r
  from {\r
    opacity: 0;\r
    transform: translate(-50%, 10px);\r
  }\r
}\r
.spro-aviso button {\r
  flex: none;\r
  padding: 5px 10px;\r
  font: inherit;\r
  font-weight: 600;\r
  color: #9cc3ff;\r
  background: rgb(255 255 255 / 6%);\r
  border: 0;\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
}\r
.spro-aviso button:hover {\r
  background: rgb(255 255 255 / 12%);\r
}\r
\r
@media (prefers-reduced-motion: reduce) {\r
  .spro-combo-pop,\r
  .spro-menu-pop,\r
  dialog.spro-dialogo[open],\r
  .spro-combo-esqueleto > span,\r
  .spro-aviso {\r
    animation: none;\r
  }\r
  * {\r
    transition-duration: 0ms !important;\r
  }\r
}\r
`;function d(o,e={},...r){let t=document.createElement(o);for(let[a,n]of Object.entries(e))n===void 0||n===!1||(typeof n=="function"?t.addEventListener(a.replace(/^on/,""),n):n===!0?t.setAttribute(a,""):a==="class"?t.className=n:a==="value"&&o==="textarea"?t.value=n:t.setAttribute(a,n));for(let a of r)a!=null&&a!==!1&&t.append(a);return t}var Ao={fill:"currentColor",stroke:"none"},Pa="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",Sa={estrela:[["path",{d:Pa}]],estrelaCheia:[["path",{d:Pa,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Ao}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Ao}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Ao}],["circle",{cx:"12",cy:"12",r:"1.4",...Ao}],["circle",{cx:"19",cy:"12",r:"1.4",...Ao}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Ao}],["circle",{cx:"15",cy:"6",r:"1.3",...Ao}],["circle",{cx:"9",cy:"12",r:"1.3",...Ao}],["circle",{cx:"15",cy:"12",r:"1.3",...Ao}],["circle",{cx:"9",cy:"18",r:"1.3",...Ao}],["circle",{cx:"15",cy:"18",r:"1.3",...Ao}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},pu=Object.keys(Sa);function q(o,e=18,r=document){let t="http://www.w3.org/2000/svg",a=r.createElementNS(t,"svg"),n={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[s,i]of Object.entries(n))a.setAttribute(s,i);for(let[s,i]of Sa[o]){let c=r.createElementNS(t,s);for(let[l,u]of Object.entries(i))c.setAttribute(l,u);a.append(c)}return a}function wa(o,e,r,t=1e4){let a=URL.createObjectURL(new Blob([e],{type:r})),n=d("a",{href:a,download:o});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),t).unref?.()}var R=class extends Error{codigo;detalhe;constructor(e,r,t){super(r),this.name="ErroSei",this.codigo=e,this.detalhe=t}paraJSON(){return{codigo:this.codigo,mensagem:this.message,detalhe:this.detalhe}}};function No(o){if(o instanceof R)return o;if(o instanceof DOMException&&o.name==="AbortError")return new R("CANCELADO","Opera\xE7\xE3o cancelada.");let e=o instanceof Error?o.message:String(o);return new R("SEI_REDE",`Falha ao falar com o SEI: ${e}`)}var Qi={AElig:198,Aacute:193,Acirc:194,Agrave:192,Aring:197,Atilde:195,Auml:196,Ccedil:199,ETH:208,Eacute:201,Ecirc:202,Egrave:200,Euml:203,Iacute:205,Icirc:206,Igrave:204,Iuml:207,Ntilde:209,Oacute:211,Ocirc:212,Ograve:210,Oslash:216,Otilde:213,Ouml:214,THORN:222,Uacute:218,Ucirc:219,Ugrave:217,Uuml:220,Yacute:221,aacute:225,acirc:226,acute:180,aelig:230,agrave:224,amp:38,apos:39,aring:229,atilde:227,auml:228,brvbar:166,bull:8226,ccedil:231,cedil:184,cent:162,copy:169,curren:164,deg:176,divide:247,eacute:233,ecirc:234,egrave:232,eth:240,euml:235,euro:8364,frac12:189,frac14:188,frac34:190,gt:62,hellip:8230,iacute:237,icirc:238,iexcl:161,igrave:236,iquest:191,iuml:239,laquo:171,ldquo:8220,lsquo:8216,lt:60,macr:175,mdash:8212,micro:181,middot:183,nbsp:160,ndash:8211,not:172,ntilde:241,oacute:243,ocirc:244,ograve:242,ordf:170,ordm:186,oslash:248,otilde:245,ouml:246,para:182,plusmn:177,pound:163,quot:34,raquo:187,rdquo:8221,reg:174,rsquo:8217,sect:167,shy:173,sup1:185,sup2:178,sup3:179,szlig:223,thorn:254,times:215,trade:8482,uacute:250,ucirc:251,ugrave:249,uml:168,uuml:252,yacute:253,yen:165,yuml:255};function j(o){return o.includes("&")?o.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]*);/g,(e,r)=>{let t=r[0]==="#"?r[1]==="x"||r[1]==="X"?parseInt(r.slice(2),16):parseInt(r.slice(1),10):Qi[r];return t===void 0||Number.isNaN(t)?e:String.fromCodePoint(t)}):o}var Da={128:8364,130:8218,131:402,132:8222,133:8230,134:8224,135:8225,136:710,137:8240,138:352,139:8249,140:338,142:381,145:8216,146:8217,147:8220,148:8221,149:8226,150:8211,151:8212,152:732,153:8482,154:353,155:8250,156:339,158:382,159:376};var Ma=null;function _e(o){return Ma?Ma(o):new DOMParser().parseFromString(o,"text/html")}function H(o){return(o?.textContent??"").replace(/\s+/g," ").trim()}var Xi={n:`
`,r:"\r",t:"	",b:"\b",f:"\f",v:"\v",0:"\0"};function qr(o,e){let r=o[e],t="";for(e+=1;e<o.length;){let a=o[e];if(a==="\\"){let n=o[e+1];if(n==="u"&&/^[0-9a-fA-F]{4}$/.test(o.slice(e+2,e+6))){t+=String.fromCharCode(parseInt(o.slice(e+2,e+6),16)),e+=6;continue}t+=Xi[n]??n,e+=2;continue}if(a===r)return[t,e+1];t+=a,e+=1}return[t,e]}function qe(o,e){let r=[],t=e;for(;t<o.length;){let a=o[t];if(a===")")return[r,t+1];if(a===","||/\s/.test(a)){t+=1;continue}if(a==='"'||a==="'"){let[i,c]=qr(o,t);r.push(i),t=c;continue}let n=/^(null|true|false|-?\d+(?:\.\d+)?)/.exec(o.slice(t,t+32));if(n){let i=n[1];r.push(i==="null"?null:i==="true"?!0:i==="false"?!1:Number(i)),t+=i.length;continue}let s=0;for(;t<o.length;){let i=o[t];if(i==="(")s+=1;else if(i===")"){if(s===0)break;s-=1}else if(i===","&&s===0)break;t+=1}r.push(null)}return[r,t]}function fo(o,e){let r=[],t=new RegExp(`\\b${e}\\(`,"g");for(let a of o.matchAll(t)){let[n]=qe(o,a.index+a[0].length);r.push(n)}return r}function V(o){return typeof o=="string"?j(o):o==null?"":String(o)}var Ji=/controlador(?:_ajax)?\.php\?acao=[^"'\s<>\\]*?infra_hash=[0-9a-f]{64,192}/g;function Lo(o){let e=new Set;for(let r of o.replace(/&amp;/g,"&").matchAll(Ji))e.add(r[0]);return[...e]}function Y(o){let e=o.indexOf("?");return new URLSearchParams(e>=0?o.slice(e+1):"")}function no(o,e,r={}){let t=Array.isArray(o)?o:Lo(o);for(let a of t){let n=Y(a),s=n.get("acao")??"";if(!(typeof e=="string"?s!==e:!e.test(s))&&Object.entries(r).every(([i,c])=>n.get(i)===c))return a}return null}function Ca(o,e){let r=[...o.doc.querySelectorAll("#infraMenu a[href], #main-menu a[href], .infraMenu a[href]")].map(s=>s.getAttribute("href")??"").join(`
`),t=Lo(r).filter(s=>Y(s).get("acao")===e),n=(t.length?t:Lo(o.html).filter(s=>Y(s).get("acao")===e)).sort((s,i)=>[...Y(s).keys()].length-[...Y(i).keys()].length)[0];if(!n)throw new R("SEI_ACAO_INDISPONIVEL",`O menu do SEI n\xE3o oferece "${e}" para este usu\xE1rio.`);return n}function Ki(o){let e=new Map;for(let r of o.matchAll(/Nos\[(\d+)\]\s*=\s*new\s+infraArvoreNo\(/g)){let[t]=qe(o,r.index+r[0].length);e.set(Number(r[1]),{indice:Number(r[1]),args:t,props:{}})}for(let r of o.matchAll(/Nos\[(\d+)\]\.(\w+)\s*=\s*(['"])/g)){let t=e.get(Number(r[1]));if(!t)continue;let[a]=qr(o,r.index+r[0].length-1);t.props[r[2]]=a}return[...e.values()].sort((r,t)=>r.indice-t.indice)}function Wi(o){let e=[];for(let r of o.matchAll(/new\s+infraArvoreAcao\(/g)){let[t]=qe(o,r.index+r[0].length);e.push({tipo:V(t[0]),idPai:V(t[2]),href:V(t[3]),titulo:V(t[5]),icone:V(t[6]),extra:t[8]==null?void 0:V(t[8])})}return e}function ka(o,e){let r=o.find(s=>s.tipo==="NIVEL_ACESSO"&&s.idPai===e);if(!r)return{nivel:"publico"};let[t,...a]=r.titulo.split(`
`);return{nivel:/sigilos/i.test(t)||/sigiloso/.test(r.icone)?"sigiloso":"restrito",hipotese:a.join(" ").trim()||void 0}}function Oa(o){return[...new Set([...o.matchAll(/<img[^>]*\btitle="([^"]+)"/g)].map(e=>V(e[1])))]}function La(o){return[...new Set([...o.matchAll(/onclick=\\?"([A-Za-z_]\w*)\(/g)].map(e=>e[1]))]}var Zi=/\s*\(\d{5,}\)\s*$/;function Yi(o,e){return o.filter(r=>r.args[0]==="DOCUMENTO").map(r=>{let t=V(r.args[1]),a=V(r.args[5]),n=V(r.args[7]),s=(r.props.src??"").replace(/&amp;/g,"&"),i=e.find(p=>p.tipo==="ASSINATURA"&&p.idPai===t),{nivel:c,hipotese:l}=ka(e,t),u=(/documento_([a-z0-9]+)\.svg/.exec(n)?.[1]??"interno").replace("cancelado","interno");return{id:t,numero:V(r.args[15])||(/\((\d{5,})\)\s*$/.exec(a)?.[1]??""),titulo:a.replace(Zi,""),pasta:r.args[2]&&String(r.args[2]).startsWith("PASTA")?String(r.args[2]):null,externo:/documento_download_anexo/.test(s)||!/documento_interno|documento_cancelado|formulario|email/.test(n),formato:u,nivel:c,hipotese:l,assinado:!!i,assinaturas:i?i.titulo.split(`
`).slice(1).filter(Boolean):[],cancelado:/documento_cancelado/.test(n),unidadeGeradora:e.find(p=>p.tipo==="UNIDADE_GERADORA"&&p.idPai===t)?.extra,link:V(r.args[3]).replace(/&amp;/g,"&"),src:s,acoes:Lo(r.props.acoes??""),botoes:Oa(r.props.acoes??""),funcoes:La(r.props.acoes??"")}})}function oc(o){let e=o.html,r=Ki(e),t=Wi(e),a=r.find(c=>c.args[0]==="PROCESSO");if(!a)throw new R("SEI_VERSAO_NAO_SUPORTADA","A \xE1rvore do processo n\xE3o tem o n\xF3 do processo.");let n=V(a.args[1]),s=ka(t,n),i=Yi(r,t);return{idProcedimento:n,protocolo:V(a.args[5])||V(a.args[15]),tipo:V(a.args[6]),nivel:s.nivel,hipotese:s.hipotese,marcadores:t.filter(c=>c.tipo==="MARCADOR"&&c.idPai===n).map(c=>c.titulo.replace(/^Marcador\n/,"").replace(/\n/g," \u2014 ")),documentos:i,acoesProcesso:Lo(a.props.acoes??""),botoesProcesso:Oa(a.props.acoes??""),funcoesProcesso:La(a.props.acoes??""),linkProcesso:V(a.args[3]).replace(/&amp;/g,"&"),sinais:t.filter(c=>c.idPai===n),links:Lo(e),pagina:o}}async function Ia(o,e,r){let t=await o.obter(e,r);if(!/acao=procedimento_visualizar/.test(t.url)){let a=t.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!a)throw new R("SEI_NAO_ENCONTRADO","N\xE3o foi poss\xEDvel abrir a \xE1rvore do processo.");t=await o.obter(a,r)}if(/infraArvoreNo\("PASTA"/.test(t.html)){let a=no(t.html,"procedimento_visualizar")&&Lo(t.html).find(n=>/abrir_pastas=1/.test(n));a&&(t=await o.obter(a,r))}return oc(t)}function Po(o,e,r){if(r){let t=o.documentos.find(a=>a.id===r);return t?no(t.acoes,e):null}return no(o.acoesProcesso,e)??no(o.links,e,{id_procedimento:o.idProcedimento})}function uo(o,e,r){let t=(e??"").trim(),a=(r??"").trim();return r===void 0||t===a?[]:[{campo:o,antes:t,depois:a}]}var ge={publico:"0",restrito:"1"},He={0:"P\xFAblico",1:"Restrito",2:"Sigiloso"};async function he(o,e,r,t){let a=/controlador_ajax\.php\?acao_ajax=hipotese_legal_select[^'"]*/.exec(e.pagina.html)?.[0];return a?o.ajax(j(a),[["primeiroItemValor","null"],["primeiroItemDescricao"," "],["valorItemSelecionado",""],["staNivelAcesso",r]],{sinal:t}):e.opcoes("selHipoteseLegal").filter(n=>n.valor!=="null").map(n=>({id:n.valor,texto:n.texto}))}var Ta="\xA5",Hr="\xB1";function Na(o){return o.map(e=>`${e.id}${Hr}${e.texto}`).join(Ta)}function ec(o){return o?o.split(Ta).map(e=>{let[r,...t]=e.split(Hr);return{id:r,texto:t.join(Hr)}}):[]}function Ra(o){let e=[];for(let r of o.matchAll(/new\s+infraLupaSelect\(\s*['"]([\w-]+)['"]\s*,\s*['"]([\w-]+)['"]/g))e.push([r[1],r[2]]);return e}var Q=class o{constructor(e,r,t){this.http=e;this.pagina=r;this.elemento=t,this.id=t.id,this.action=(t.getAttribute("action")??"").replace(/&amp;/g,"&"),this.campos=rc(t),this.sincronizarLupas()}id;action;campos;elemento;static async abrir(e,r,t,a){let n=await e.obter(r,a);return o.de(n,t,e)}static de(e,r,t=null){let a=e.doc.querySelector(r);if(!a)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A tela do SEI n\xE3o tem o formul\xE1rio esperado (${r}).`,H(e.doc.querySelector("title")));return new o(t,e,a)}pares(){return this.campos.map(e=>[e.nome,e.valor])}valor(e){return this.campos.find(r=>r.nome===e)?.valor}tem(e){return this.elemento.querySelector(`[name="${e}"]`)!==null||this.campos.some(r=>r.nome===e)}opcoes(e){let r=this.elemento.querySelector(`select[name="${e}"], select#${$a(e)}`);return r?[...r.querySelectorAll("option")].map(t=>({valor:t.getAttribute("value")??H(t),texto:H(t),selecionada:t.hasAttribute("selected")})):[]}definir(e){for(let[r,t]of Object.entries(e)){if(t===void 0)continue;if(t===null){this.campos=this.campos.filter(n=>n.nome!==r);continue}let a=this.campos.find(n=>n.nome===r);a?a.valor=t:this.campos.push({nome:r,valor:t})}return this}escolher(e,r){let t=this.opcoes(e),a=to(r),n=t.find(s=>s.valor===r)??t.find(s=>to(s.texto)===a)??Vr(t.filter(s=>to(s.texto).includes(a)));if(!n)throw new R("ARGUMENTO_INVALIDO",`"${r}" n\xE3o \xE9 uma op\xE7\xE3o de ${e}.`,t.slice(0,40).map(s=>s.texto).join(" | "));return this.definir({[e]:n.valor}),n}linhas(e){return[...this.elemento.querySelectorAll(`${e} tr`)].filter(r=>r.querySelector("input[type=checkbox]"))}itensLupa(e){let r=this.hiddenDaLupa(e);return r?ec(this.valor(r)??""):[]}definirLupa(e,r){let t=this.hiddenDaLupa(e);if(!t)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A lupa ${e} n\xE3o existe nesta tela.`);return this.definir({[t]:Na(r)}),this.campos=this.campos.filter(a=>a.nome!==e&&a.nome!==`${e}[]`),this}async enviar(e={}){if(!this.http)throw new R("SEI_RESPOSTA_INESPERADA","Formul\xE1rio sem transporte HTTP.");if(!this.action)throw new R("SEI_VERSAO_NAO_SUPORTADA",`O formul\xE1rio ${this.id} n\xE3o tem action.`);let r=this.pares();e.botao&&r.push(this.botaoDeEnvio(e.botao));let t=await this.http.enviar(this.action,r,e);if(e.sucesso&&!e.sucesso(t))throw new R("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o confirmou ${e.operacao??"a opera\xE7\xE3o"}.`,`${H(t.doc.querySelector("title"))} \u2014 ${t.url.replace(/infra_hash=\w+/,"infra_hash=\u2026")}`);return t}botaoDeEnvio(e){let r=this.elemento.querySelector(`[name="${e}"]`)??Vr([...this.elemento.querySelectorAll('button[type="submit"][name^="sbm"], input[type="submit"][name^="sbm"]')]);return r?[r.getAttribute("name")??e,r.getAttribute("value")??H(r)??e]:[e,e]}hiddenDaLupa(e){let r=Ra(this.pagina.html).find(([t])=>t===e);return r?r[1]:null}sincronizarLupas(){for(let[e,r]of Ra(this.pagina.html)){let t=this.elemento.querySelector(`select#${$a(e)}`);if(!t)continue;let a=[...t.querySelectorAll("option")].map(n=>({id:n.getAttribute("value")??"",texto:H(n)}));(this.valor(r)??"")||this.definir({[r]:Na(a)}),this.campos=this.campos.filter(n=>n.nome!==e&&n.nome!==`${e}[]`)}}};function rc(o){let e=[];for(let r of o.querySelectorAll("input, select, textarea")){let t=r.getAttribute("name");if(!t||r.hasAttribute("disabled"))continue;let a=r.tagName.toLowerCase();if(a==="input"){let n=(r.getAttribute("type")??"text").toLowerCase();if(["submit","button","image","reset","file"].includes(n)||(n==="checkbox"||n==="radio")&&!r.hasAttribute("checked"))continue;e.push({nome:t,valor:r.getAttribute("value")??(n==="checkbox"||n==="radio"?"on":"")})}else if(a==="textarea")e.push({nome:t,valor:r.textContent??""});else{let n=[...r.querySelectorAll("option")],s=n.filter(l=>l.hasAttribute("selected")),i=r.hasAttribute("multiple"),c=s.length?s:!i&&n.length?[n[0]]:[];for(let l of c)e.push({nome:t,valor:l.getAttribute("value")??H(l)})}}return e}function to(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}function Fr(o,e,r){let t=to(e),a=o.find(n=>n.id===e)??o.find(n=>to(n.texto)===t)??Vr(o.filter(n=>to(n.texto).includes(t)));if(!a)throw new R("ARGUMENTO_INVALIDO",`${r} "${e}" n\xE3o encontrado(a) ou amb\xEDguo(a).`,o.slice(0,40).map(n=>n.texto).join(" | "));return a}function Vr(o){return o.length===1?o[0]:void 0}function $a(o){return o.replace(/([^\w-])/g,"\\$1")}var tc={"\u2010":"-","\u2011":"-","\u2012":"-","\u2013":"-","\u2014":"-","\u2015":"-","\u2212":"-","\u2018":"'","\u2019":"'","\u201A":"'","\u201B":"'","\u2032":"'","\u201C":'"',"\u201D":'"',"\u201E":'"',"\u201F":'"',"\u2033":'"',"\u2026":"...","\u2022":"-","\u2002":" ","\u2003":" ","\u2009":" ","\u202F":" ","\u205F":" ","\u200B":"","\u200C":"","\u200D":"","\u2060":"","\uFEFF":"","\u20AC":"EUR","\u2122":"(TM)","\u2192":"->","\u2190":"<-"};function Ve(o,e="texto"){let r="";for(let t of o){let a=t.codePointAt(0);if(a<=255){r+=t;continue}let n=tc[t];if(e==="html"){r+=n===""?"":`&#${a};`;continue}if(n!==void 0){r+=n;continue}let s=t.normalize("NFKD").replace(/[\u0300-\u036F]/g,"");r+=[...s].every(i=>i.codePointAt(0)<=255)?s:""}return r}var ac=/[A-Za-z0-9\-_.*]/;function za(o){let e="";for(let r of o)r===" "?e+="+":ac.test(r)?e+=r:e+="%"+r.charCodeAt(0).toString(16).toUpperCase().padStart(2,"0");return e}function _a(o,e={}){return o.map(([r,t])=>{let a=e[r]??"texto";return`${za(Ve(r))}=${za(Ve(t??"",a))}`}).join("&")}function qa(o){let e=r=>encodeURIComponent(Ve(r)).replace(/%20/g,"+");return o.map(([r,t])=>`${e(r)}=${e(t??"")}`).join("&")}var Ha="application/x-www-form-urlencoded";function jr(o){let e=o instanceof Uint8Array?o:new Uint8Array(o),r=[],t=16384;for(let a=0;a<e.length;a+=t){let n=e.subarray(a,a+t),s=new Array(n.length);for(let i=0;i<n.length;i+=1)s[i]=Da[n[i]]??n[i];r.push(String.fromCharCode(...s))}return r.join("")}var Va="application/x-www-form-urlencoded; charset=ISO-8859-1";function Gr(o,e){let r=e==="assunto"?"arrAssuntosNegados":"arrInteressadosNegados",t=e==="assunto"?"id_assunto":"id_contato",a=new RegExp(`${r}\\[\\d+\\]\\s*=\\s*\\{\\s*${t}\\s*:\\s*['"]([^'"]*)['"]\\s*,\\s*sigla_unidade\\s*:\\s*['"]([^'"]*)['"]`,"g"),n=new Map;for(let s of o.matchAll(a))n.set(s[1],s[2]);return n}async function nc(o,e,r){let t=Po(e,"documento_escolher_tipo");if(!t)throw new R("SEI_ACAO_INDISPONIVEL",`N\xE3o \xE9 poss\xEDvel incluir documento no processo ${e.protocolo} (fechado na unidade?).`);let a=await Q.abrir(o.http,t,"#frmDocumentoEscolherTipo",{sinal:r});if(a.tem("hdnFiltroSerie")&&a.valor("hdnFiltroSerie")!=="T"){let n=await a.definir({hdnFiltroSerie:"T"}).enviar({sinal:r});a=Q.de(n,"#frmDocumentoEscolherTipo",o.http)}return a}function sc(o){let e=new Map;for(let r of o.doc.querySelectorAll("[onclick*='escolher(']")){let t=/escolher\((-?\d+)\)/.exec(r.getAttribute("onclick")??"")?.[1];t&&!e.has(t)&&e.set(t,H(r))}for(let r of o.doc.querySelectorAll("a[href*='id_serie=']")){let t=Y(r.getAttribute("href")??"").get("id_serie");t&&!e.has(t)&&e.set(t,H(r))}return[...e].filter(([,r])=>r).map(([r,t])=>({id:r,nome:t}))}async function Fa(o,e,r){let t=await o.arvore(e,{sinal:r});return sc((await nc(o,t,r)).pagina)}var ja={tipos_processo:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selTipoProcedimento"},hipoteses_legais:{acao:"procedimento_alterar",form:"#frmProcedimentoCadastro",campo:"selHipoteseLegal"},usuarios:{acao:"procedimento_atribuicao_cadastrar",form:"#frmAtividadeAtribuir",campo:"selAtribuicao"},marcadores:{acao:"andamento_marcador_gerenciar",form:"#frmAndamentoMarcadorCadastro",campo:"selMarcador"},grupos_acompanhamento:{acao:"acompanhamento_gerenciar",form:"#frmAcompanhamentoCadastro",campo:"selGrupoAcompanhamento"}};async function Ga(o,e,r,t={}){let a;if(e==="tipos_documento")a=(await Fa(o,r,t.sinal)).map(s=>({id:s.id,nome:s.nome}));else{let s=ja[e];if(!s)throw new R("ARGUMENTO_INVALIDO",`Lista desconhecida: ${e}.`,Object.keys(ja).concat("tipos_documento").join(" | "));let i=await o.arvore(r,{sinal:t.sinal}),c=Po(i,s.acao);if(!c)throw new R("SEI_ACAO_INDISPONIVEL",`Para listar ${e} use um processo aberto na sua unidade.`);if(e==="marcadores"&&(c=no((await o.http.obter(c,{sinal:t.sinal,aceitarValidacao:!0})).html,"andamento_marcador_cadastrar"),!c))throw new R("SEI_VERSAO_NAO_SUPORTADA","Tela de marcadores n\xE3o reconhecida.");let l=await Q.abrir(o.http,c,s.form,{sinal:t.sinal,aceitarValidacao:!0});a=e==="hipoteses_legais"?(await he(o,l,"1",t.sinal)).map(u=>({id:u.id,nome:u.texto})):l.opcoes(s.campo).filter(u=>u.valor&&u.valor!=="null"&&u.texto).map(u=>({id:u.valor,nome:u.texto}))}let n=t.filtro?to(t.filtro):"";return n?a.filter(s=>to(s.nome).includes(n)):a}function Ua(o,e){let r=o.valor(e);return o.opcoes(e).find(t=>t.valor===r&&r!=="null")?.texto??""}async function ic(o,e,r){let t=Po(e,"procedimento_alterar"),a=t??Po(e,"procedimento_consultar");if(!a)throw new R("SEI_ACAO_INDISPONIVEL",`O SEI n\xE3o oferece a consulta do processo ${e.protocolo} para voc\xEA.`);return{form:await Q.abrir(o,a,"#frmProcedimentoCadastro",r),editavel:!!t}}function Fe(o){return o.map(e=>e.texto).filter(Boolean)}function Ba(o,e,r,t){let a=new Set(e.map(n=>n.id));for(let n of o){let s=r.get(n.id);if(s!==void 0&&!a.has(n.id))throw new R("ARGUMENTO_INVALIDO",`${t} "${n.texto}" n\xE3o pode ser removido porque foi adicionado pela unidade ${s}.`)}}async function Qa(o,e,r,t){let a=await o.arvore(e,{sinal:t.sinal});if(a.nivel==="sigiloso")throw new R("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");let{form:n,editavel:s}=await ic(o.http,a,{sinal:t.sinal});if(!s)throw new R("SEI_ACAO_INDISPONIVEL",`O processo ${a.protocolo} n\xE3o est\xE1 aberto na sua unidade.`);let i=[];if(r.especificacao!==void 0&&(i.push(...uo("Especifica\xE7\xE3o",n.valor("txtDescricao"),r.especificacao)),n.definir({txtDescricao:r.especificacao.slice(0,100)})),r.tipo!==void 0){let l=Ua(n,"selTipoProcedimento"),u=n.escolher("selTipoProcedimento",r.tipo);n.definir({hdnIdTipoProcedimento:u.valor}),i.push(...uo("Tipo",l,u.texto))}if(r.nivel!==void 0){let l=He[n.valor("rdoNivelAcesso")??""]??"";n.definir({rdoNivelAcesso:ge[r.nivel]}),i.push(...uo("N\xEDvel de acesso",l,He[ge[r.nivel]])),r.nivel==="publico"&&n.definir({selHipoteseLegal:"null"})}if(r.hipotese!==void 0){let l=Ua(n,"selHipoteseLegal"),u=n.valor("rdoNivelAcesso")||ge.restrito,p=Fr(await he(o,n,u,t.sinal),r.hipotese,"Hip\xF3tese legal");n.definir({selHipoteseLegal:p.id}),i.push(...uo("Hip\xF3tese legal",l,p.texto))}if(n.valor("rdoNivelAcesso")==="1"&&(n.valor("selHipoteseLegal")??"null")==="null")throw new R("ARGUMENTO_INVALIDO","Processo restrito exige hip\xF3tese legal. Informe a hip\xF3tese.");if(r.observacoes!==void 0&&(i.push(...uo("Observa\xE7\xF5es da unidade",n.valor("txaObservacoes"),r.observacoes)),n.definir({txaObservacoes:r.observacoes})),r.interessados!==void 0){let l=n.itensLupa("selInteressadosProcedimento");Ba(l,r.interessados,Gr(n.pagina.html,"interessado"),"Interessado"),i.push(...uo("Interessados",Fe(l).join("; "),Fe(r.interessados).join("; "))),n.definirLupa("selInteressadosProcedimento",r.interessados)}if(r.assuntos!==void 0){if(!r.assuntos.length)throw new R("ARGUMENTO_INVALIDO","Informe os assuntos: o processo precisa ter ao menos um.");let l=n.itensLupa("selAssuntos");Ba(l,r.assuntos,Gr(n.pagina.html,"assunto"),"Assunto"),i.push(...uo("Assuntos",Fe(l).join("; "),Fe(r.assuntos).join("; "))),n.definirLupa("selAssuntos",r.assuntos)}let c={alvo:a.protocolo,mudancas:i,aplicado:!1,resumo:""};return i.length?t.aplicar?(n.definir({hdnFlagProcedimentoCadastro:"2"}),await n.enviar({sinal:t.sinal,operacao:`a altera\xE7\xE3o do processo ${a.protocolo}`,sucesso:l=>Y(l.url).get("acao")!=="procedimento_alterar"}),o.invalidar(a.idProcedimento),{...c,aplicado:!0,resumo:`Processo ${a.protocolo} alterado.`}):{...c,resumo:`${i.length} campo(s) a alterar.`}:{...c,resumo:"Nada a alterar: os valores j\xE1 s\xE3o esses."}}async function Ja(o,e,r){let t=await o.arvore(e,{sinal:r});if(t.nivel==="sigiloso")throw new R("SEI_SIGILOSO","Processo sigiloso: o agente n\xE3o atua nele.");return t}function Ka(o,e,r){let t=Po(o,e);if(!t)throw new R("SEI_ACAO_INDISPONIVEL",`"${r}" n\xE3o est\xE1 dispon\xEDvel no processo ${o.protocolo} (processo fechado na unidade ou sem permiss\xE3o).`);return t}var Wa=o=>e=>Y(e.url).get("acao")!==o;async function cc(o,e,r,t){let a=await o.http.obter(Ka(e,r.acao,r.nomeAcao),{sinal:t,aceitarValidacao:!0});if(a.doc.querySelector(r.form))return Q.de(a,r.form,o.http);let n=(r.formularios??[]).map(s=>no(a.html,s)).find(Boolean);if(!n)throw new R("SEI_VERSAO_NAO_SUPORTADA",`A tela "${r.nomeAcao}" n\xE3o tem o formul\xE1rio esperado.`);return Q.abrir(o.http,n,r.form,{sinal:t,aceitarValidacao:!0})}async function Za(o,e,r,t){let a=await Ja(o,e,t.sinal),n=await cc(o,a,r,t.sinal),s=r.preparar(n),i={alvo:a.protocolo,mudancas:s,aplicado:!1,resumo:""};return s.length?t.aplicar?(await n.enviar({sinal:t.sinal,botao:r.botao,operacao:`${r.nomeAcao} em ${a.protocolo}`,sucesso:r.sucesso??Wa(r.acao)}),o.invalidar(a.idProcedimento),{...i,aplicado:!0,resumo:r.resumo(a.protocolo).replace(/^Vai /,"")}):{...i,resumo:r.resumo(a.protocolo)}:{...i,resumo:"Nada a alterar: j\xE1 est\xE1 assim."}}function Ya(o,e,r,t){return Za(o,e,{acao:"anotacao_registrar",nomeAcao:"Anota\xE7\xF5es",form:"#frmAnotacaoCadastro",botao:"sbmRegistrarAnotacao",preparar:a=>{let n=r.texto.slice(0,500),s=uo("Anota\xE7\xE3o",a.valor("txaDescricao"),n),i=a.valor("chkSinPrioridade")?"sim":"n\xE3o",c=n?r.prioridade===void 0?i:r.prioridade?"sim":"n\xE3o":"n\xE3o";return a.definir({txaDescricao:n,chkSinPrioridade:c==="sim"?"on":null}),[...s,...uo("Prioridade",i,c)]},resumo:a=>r.texto?`Anota\xE7\xE3o definida em ${a}.`:`Anota\xE7\xE3o removida de ${a}.`},t)}function on(o,e,r,t){return Za(o,e,{acao:"procedimento_atribuicao_cadastrar",nomeAcao:"Atribuir Processo",form:"#frmAtividadeAtribuir",botao:"sbmSalvar",preparar:a=>{let n=a.opcoes("selAtribuicao").find(l=>l.valor===a.valor("selAtribuicao")&&l.valor!=="null")?.texto??"";if(r===null)return a.definir({selAtribuicao:"null"}),[{campo:"Atribui\xE7\xE3o",antes:n||"(atribui\xE7\xE3o atual)",depois:"(nenhuma)"}];let s=to(r),i=a.opcoes("selAtribuicao").filter(l=>l.valor!=="null"),c=i.find(l=>l.valor===r)??i.find(l=>to(l.texto.split(" - ")[0])===s)??i.find(l=>to(l.texto.split(" - ").slice(1).join(" - "))===s)??(i.filter(l=>to(l.texto).includes(s)).length===1?i.find(l=>to(l.texto).includes(s)):void 0);if(!c)throw new R("ARGUMENTO_INVALIDO",`Usu\xE1rio "${r}" n\xE3o encontrado (ou amb\xEDguo) na unidade.`,i.map(l=>l.texto).join(" | "));return a.definir({selAtribuicao:c.valor}),uo("Atribui\xE7\xE3o",n,c.texto)},resumo:a=>r?`Processo ${a} atribu\xEDdo.`:`Atribui\xE7\xE3o removida de ${a}.`},t)}async function lc(o,e,r){let t=Ka(e,"andamento_marcador_gerenciar","Gerenciar Marcador");return o.http.obter(t,{sinal:r,aceitarValidacao:!0})}function Xa(o){return[...o.doc.querySelectorAll("#tblMarcadores tr")].filter(r=>r.querySelector("input[type=checkbox]")).map(r=>{let t=[...r.querySelectorAll("td")];return{id:r.querySelector("input[type=checkbox]")?.getAttribute("value")??"",marcador:H(t[1]),texto:H(t[2]),usuario:H(t[3]),data:H(t[4])}})}async function en(o,e,r,t){let a=await Ja(o,e,t.sinal),n=await lc(o,a,t.sinal),s=Xa(n),i=to(r.marcador),c=s.find(f=>to(f.marcador)===i),l={alvo:a.protocolo,mudancas:[],aplicado:!1,resumo:""};if(r.remover){if(!c)return{...l,resumo:`O processo ${a.protocolo} n\xE3o tem o marcador "${r.marcador}".`};if(l.mudancas=[{campo:"Marcador",antes:`${c.marcador}${c.texto?`: ${c.texto}`:""}`,depois:""}],!t.aplicar)return{...l,resumo:`Vai remover o marcador "${c.marcador}" de ${a.protocolo}.`};let f=no(n.html,"andamento_marcador_remover");if(!f)throw new R("SEI_ACAO_INDISPONIVEL","A tela de marcadores n\xE3o oferece remo\xE7\xE3o.");let h=Q.de(n,"#frmGerenciarMarcador",o.http);h.definir({hdnInfraItemId:c.id,hdnInfraItensSelecionados:c.id});let g=await o.http.enviar(f,h.pares(),{sinal:t.sinal,aceitarValidacao:!0});if(Xa(g).some(A=>A.id===c.id))throw new R("SEI_RESPOSTA_INESPERADA",`O SEI n\xE3o removeu o marcador "${c.marcador}".`);return o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${c.marcador}" removido de ${a.protocolo}.`}}let u;if(n.doc.querySelector("#frmAndamentoMarcadorCadastro"))u=Q.de(n,"#frmAndamentoMarcadorCadastro",o.http);else{let f=no(n.html,"andamento_marcador_cadastrar");if(!f)throw new R("SEI_VERSAO_NAO_SUPORTADA","Esta vers\xE3o do SEI n\xE3o tem a tela de marcadores esperada (4.1 ou superior).");u=await Q.abrir(o.http,f,"#frmAndamentoMarcadorCadastro",{sinal:t.sinal})}let p=u.escolher("selMarcador",r.marcador);return u.definir({hdnIdMarcador:p.valor,txaTexto:(r.texto??c?.texto??"").slice(0,250)}),l.mudancas=c?uo(`Texto do marcador ${p.texto}`,c.texto,r.texto):[{campo:"Marcador",antes:"",depois:`${p.texto}${r.texto?`: ${r.texto}`:""}`}],l.mudancas.length?t.aplicar?(await u.enviar({sinal:t.sinal,botao:"sbmSalvar",operacao:`o marcador em ${a.protocolo}`,sucesso:Wa("andamento_marcador_cadastrar")}),o.invalidar(a.idProcedimento),{...l,aplicado:!0,resumo:`Marcador "${p.texto}" aplicado em ${a.protocolo}.`}):{...l,resumo:`Vai marcar ${a.protocolo} com "${p.texto}".`}:{...l,resumo:"Nada a alterar: o marcador j\xE1 est\xE1 assim."}}function dc(){let o=globalThis,e=o.wrappedJSObject??o.window?.wrappedJSObject,r=o.exportFunction;return!e||typeof r!="function"?null:{pagina:e,exportFunction:t=>r(t,e)}}function uc(o,e){if(!e.pagina.Object)return o;let r=new e.pagina.Object;for(let[t,a]of Object.entries(o))a!==void 0&&(r[t]=a);return r}function rn(o,e,r,t,a=dc()){if(!a)return r?o.request(e,r,t):o.request(e,t);let n=null,{pagina:s,exportFunction:i}=a,c=i(u=>new s.Promise(i(p=>{t(u).then(f=>{n={ok:!0,valor:f},p()},f=>{n={ok:!1,erro:f},p()})}))),l=r?o.request(e,uc(r,a),c):o.request(e,c);return Promise.resolve(l).then(()=>{let u=n;if(!u)throw new Error("trava: o gerente de travas soltou sem rodar a fun\xE7\xE3o");if(u.ok)return u.valor;throw u.erro})}var pc="seipro-historico-sessao",Ur="seiProHistoricoRestauro",mc=600*1e3,tn;function Br(){if(tn!==void 0)return tn;try{return typeof localStorage<"u"?localStorage:null}catch{return null}}function nn(o,e,r=Date.now()){try{let t={host:o,tipo:e.tipo,pagina:e.pagina,em:r};Br()?.setItem(Ur,JSON.stringify(t))}catch{}}function je(){try{Br()?.removeItem(Ur)}catch{}}function Qr(o,e=Date.now()){try{let r=Br()?.getItem(Ur);if(!r)return null;let t=JSON.parse(r);return t.host!==o||typeof t.tipo!="string"||typeof t.pagina!="string"||typeof t.em!="number"||e-t.em>mc?null:{tipo:t.tipo,pagina:t.pagina}}catch{return null}}var an=Promise.resolve();function sn(o,e){let r=typeof navigator<"u"?navigator.locks:void 0;if(r?.request)return rn(r,pc,e?{signal:e}:null,()=>o()).catch(n=>{throw No(n)});let t=an.then(()=>{if(e?.aborted)throw No(new DOMException("cancelado","AbortError"));return o()});return an=t.catch(()=>{}),t}var yo={gerado:["Processo p\xFAblico gerado","Processo restrito gerado","Processo sigiloso gerado"],recebido:"Processo recebido na unidade",remetidoPrefixo:"Processo remetido pela unidade",reabertura:"Reabertura do processo na unidade",conclusao:"Conclus\xE3o do processo na unidade",documentoGerado:"Gerado documento",documentoAssinado:"Assinado Documento"},fc=120*1e3;function bo(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var Ro=(o,e)=>o.startsWith(bo(e));function Xr(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})\s+(\d{1,2}):(\d{2})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}T${e[4].padStart(2,"0")}:${e[5]}:00`:""}function gc(o){if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(o))return null;let e=new Date(`${o.length===16?`${o}:00`:o}Z`);return Number.isNaN(e.getTime())?null:e}function Jr(o){return new Date(Date.UTC(o.getFullYear(),o.getMonth(),o.getDate(),o.getHours(),o.getMinutes(),o.getSeconds()))}function hc(o){let e=[];return o.forEach((r,t)=>{let a=gc(r.dataISO||Xr(r.data));a&&e.push({a:r,t:a,i:t,d:bo(r.descricao)})}),e.sort((r,t)=>r.t.getTime()-t.t.getTime()||t.i-r.i)}function ln(o,e){return bo(o)===bo(e)}function dn(o,e,r){return ln(o.unidade,e)?!o.unidadeNome||!r||bo(o.unidadeNome)===bo(r):!1}function be(o,e,r){let t=o.filter(s=>ln(s.unidade,e));if(new Set(t.map(s=>s.unidadeNome?bo(s.unidadeNome):"").filter(Boolean)).size<=1||!r)return t;let n=t.filter(s=>dn(s,e,r));return n.length?n:t}function bc(o,e){let r=n=>n.remetido?.getTime()??e,t=(n,s)=>n.recebido.getTime()<r(s)&&s.recebido.getTime()<r(n),a=new Map;for(let n of o)a.set(bo(n.unidade),[...a.get(bo(n.unidade))??[],n]);for(let[n,s]of a){let i=s.some(c=>s.some(l=>c.unidadeNome&&l.unidadeNome&&bo(c.unidadeNome)!==bo(l.unidadeNome)&&t(c,l)));for(let c of s)c.chave=i&&c.unidadeNome?`${n}|${bo(c.unidadeNome)}`:n}}function cn(o){return(o.unidadeCitada||o.descricao.replace(new RegExp(`^${yo.remetidoPrefixo}`,"i"),"")).trim()}function vc(o){let e=o.nrSei?o.descricao.indexOf(o.nrSei):-1;return(e>=0?o.descricao.slice(e):o.descricao).trim()}function un(o,e){let r=hc(o),t=[],a=[],n=[],s=[],i=(h,g)=>be(a,h,g)[0],c=(h,g)=>{let A=be(n,h,g)[0];return A?n.indexOf(A):-1},l=(h,g)=>{let{a:A}=h;if(a.some(M=>dn(M,A.unidade,A.unidadeNome)))return;let b={unidade:A.unidade,...A.unidadeNome?{unidadeNome:A.unidadeNome}:{},chave:"",recebido:h.t,remetido:null,emCurso:!0,duracaoMs:0,inicio:g,fim:null,destinos:[],documentos:[],assinaturas:[],usuarioRecebeu:A.usuario,...A.usuarioNome?{usuarioRecebeuNome:A.usuarioNome}:{}},D=c(A.unidade,A.unidadeNome);if(D>=0){let[M]=n.splice(D,1);b.chegouEm=M.em,b.origem=M.origem}a.push(b),t.push(b)},u=(h,g,A)=>{h.remetido=g.t,h.fim=A,h.usuarioEnviou=g.a.usuario,g.a.usuarioNome&&(h.usuarioEnviouNome=g.a.usuarioNome),a.splice(a.indexOf(h),1)},p=h=>{let{a:g}=h;if(i(g.unidade,g.unidadeNome))return;let A=c(g.unidade,g.unidadeNome),b={em:h.t,unidade:g.unidade,...g.unidadeNome?{unidadeNome:g.unidadeNome}:{},origem:cn(g),usuario:g.usuario,...g.usuarioNome?{usuarioNome:g.usuarioNome}:{}};A>=0?n[A]=b:n.push(b)};for(let h=0;h<r.length;){let g=h+1;for(;g<r.length&&r[g].t.getTime()===r[h].t.getTime();)g+=1;let A=r.slice(h,g);h=g;for(let b of A)Ro(b.d,yo.remetidoPrefixo)&&p(b);for(let b of A)Ro(b.d,yo.recebido)&&l(b,"recebido");for(let b of A){let{a:D,d:M}=b;if(yo.gerado.some(x=>Ro(M,x)))l(b,"gerado");else if(Ro(M,yo.reabertura))l(b,"reabertura");else if(Ro(M,yo.conclusao)){let x=i(D.unidade,D.unidadeNome);x&&u(x,b,"conclusao")}else if(Ro(M,yo.remetidoPrefixo)){let x=cn(D),k=D.unidadeCitadaNome,w=i(x,k);if(w)u(w,b,"remessa"),w.destinos.push(D.unidade);else{let S=be(t,x,k).at(-1);S?.fim==="remessa"&&S.remetido&&b.t.getTime()-S.remetido.getTime()<=fc&&!S.destinos.includes(D.unidade)&&S.destinos.push(D.unidade)}}else Ro(M,yo.documentoGerado)?s.push({ev:b,assinado:!1}):Ro(M,yo.documentoAssinado)&&s.push({ev:b,assinado:!0})}}for(let h of n)t.push({unidade:h.unidade,...h.unidadeNome?{unidadeNome:h.unidadeNome}:{},chave:"",recebido:h.em,remetido:null,emCurso:!0,duracaoMs:0,inicio:"remessa",fim:null,chegouEm:h.em,origem:h.origem,destinos:[],pendenteRecebimento:!0,documentos:[],assinaturas:[],usuarioEnviou:h.usuario,...h.usuarioNome?{usuarioEnviouNome:h.usuarioNome}:{}});for(let{ev:h,assinado:g}of s){let{a:A}=h,b=be(t.filter(x=>!x.pendenteRecebimento&&x.recebido.getTime()<=h.t.getTime()),A.unidade,A.unidadeNome),D=[...b].reverse().find(x=>x.remetido===null||h.t.getTime()<=x.remetido.getTime())??b[b.length-1];if(!D)continue;let M={...A.nrSei?{nrSei:A.nrSei}:{},...A.idDocumento?{idDocumento:A.idDocumento}:{},em:h.t,titulo:vc(A),...A.usuario?{usuario:A.usuario}:{}};(g?D.assinaturas:D.documentos).push(M)}t.sort((h,g)=>h.recebido.getTime()-g.recebido.getTime());for(let h of o){if(!h.aberto)continue;let g=be(t.filter(A=>!A.pendenteRecebimento),h.unidade,h.unidadeNome).at(-1);g?.fim==="remessa"&&g.remetido&&(g.enviouEm=g.remetido,g.remetido=null,g.fim=null,g.mantidoAberto=!0)}let f=Jr(e).getTime();for(let h of t)h.emCurso=h.remetido===null,h.duracaoMs=Math.max(0,(h.remetido?.getTime()??f)-h.recebido.getTime());return bc(t,f),t.sort((h,g)=>h.recebido.getTime()-g.recebido.getTime())}var xc={resumido:"R",completo:"P",total:"T"},pn=500,Ac=2e3;function mn(o){return o.normalize("NFD").replace(/[\u0300-\u036F]/g,"").toLowerCase()}function yc(o){let e=[...o.querySelectorAll("td")],r=H(e[0]),t=e[1]?.querySelector("a")?.getAttribute("title")??"",a=e[2]?.querySelector("a")?.getAttribute("title")??"",n=H(e[3]),s={data:r,unidade:H(e[1]),...t?{unidadeNome:t}:{},usuario:H(e[2]),descricao:n},i=Xr(r);i&&(s.dataISO=i),a&&(s.usuarioNome=a),o.classList.contains("andamentoAberto")&&(s.aberto=!0);let c=e[3]?.querySelector("a.ancoraHistoricoProcesso");if(c){let l=H(c);/^\d+$/.test(l)&&(s.nrSei=l);let u=Y(c.getAttribute("href")??"").get("id_documento");u&&(s.idDocumento=u)}if(mn(n).startsWith(mn(yo.remetidoPrefixo))){let l=e[3]?.querySelector("a.ancoraSigla"),u=H(l);u&&(s.unidadeCitada=u);let p=l?.getAttribute("title")??"";p&&(s.unidadeCitadaNome=p)}return s}function Kr(o){let e=o.doc.querySelector("#tblHistorico"),r=Number(/\((\d+)\s+registro/.exec(H(e?.querySelector("caption")))?.[1]??0);return{itens:[...e?.querySelectorAll("tr")??[]].filter(a=>a.querySelector("td")).map(yc),total:r}}async function hn(o,e,r={}){let t=await Pc(o,e,{tipo:xc[r.tipo??"resumido"],limite:r.limite??pn,sinal:r.sinal});return{total:t.total,andamentos:t.andamentos.slice(0,r.limite??pn)}}function ee(o,e){return o.doc.querySelector(`#frmProcedimentoHistorico input[name="${e}"]`)?.getAttribute("value")??""}function Ge(o){let e=/\((\d+)\s+registros?\s*-\s*\d+\s+a\s+(\d+)\)/.exec(H(o.doc.querySelector("#tblHistorico caption")));if(e)return Number(e[2])<Number(e[1]);if([...o.doc.querySelectorAll("#lnkInfraProximaPaginaSuperior, #lnkInfraProximaPaginaInferior")].some(a=>!a.classList.contains("disabled")&&a.getAttribute("aria-disabled")!=="true"))return!0;let t=[...o.doc.querySelectorAll("#selInfraPaginacaoSuperior option")];return t.length>0&&!t[t.length-1].hasAttribute("selected")}function fn(o){return[o.dataISO||o.data,o.unidade,o.usuario,o.descricao].join("|")}function Ec(o,e,r,t){if(!o||!e||!r||o.hash!==e||!o.andamentos.length||o.andamentos.length!==o.total||!t.length)return null;let a=r-o.total;if(a<0)return null;let n=Math.min(10,o.andamentos.length);for(let s=0;s<=a&&s+n<=t.length;s+=1){let i=!0;for(let c=0;c<n;c+=1)if(fn(t[s+c])!==fn(o.andamentos[c])){i=!1;break}if(i)return[...t.slice(0,s),...o.andamentos]}return null}async function Pc(o,e,r){try{r.sinal?.throwIfAborted();let t=await o.http.obter(e,{sinal:r.sinal}),a=await Sc(o,t,r);return a||await sn(()=>wc(o,e,r),r.sinal)}catch(t){throw No(t)}}async function Sc(o,e,r){if(!e.doc.querySelector("#frmProcedimentoHistorico")||!e.doc.querySelector("#tblHistorico")||(ee(e,"hdnTipoHistorico")||"R")!==r.tipo||(ee(e,"hdnInfraPaginaAtual")||"0")!=="0"||Qr(o.http.base.host))return null;let{itens:t,total:a}=Kr(e);return Ge(e)&&t.length<r.limite&&!await r.pararQuando?.(t)?null:(r.aoProgresso?.(1,1),{andamentos:t,total:a||t.length,hash:ee(e,"hdnInfraHashCriterios"),completo:a?t.length>=a:!Ge(e),aproveitouCache:!1})}async function gn(o,e,r){await Q.de(e,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:r.tipo,hdnInfraPaginaAtual:r.pagina}).enviar()}async function wc(o,e,r){let t=o.http.base.host,a=await o.http.obter(e,{sinal:r.sinal});if(!a.doc.querySelector("#frmProcedimentoHistorico"))throw new R("SEI_VERSAO_NAO_SUPORTADA","A tela do SEI n\xE3o \xE9 a do hist\xF3rico do processo.",H(a.doc.querySelector("title")));let n=Qr(t);if(n){try{await gn(o,a,n),je()}catch{}a=await o.http.obter(e,{sinal:r.sinal})}let s={tipo:ee(a,"hdnTipoHistorico")||"R",pagina:ee(a,"hdnInfraPaginaAtual")||"0"},i=s,c=!1,l=async(u,p)=>{c||(nn(t,s),c=!0);let f={tipo:r.tipo,pagina:String(p)},h=await Q.de(u,"#frmProcedimentoHistorico",o.http).definir({hdnTipoHistorico:f.tipo,hdnInfraPaginaAtual:f.pagina}).enviar({sinal:r.sinal});return i=f,h};try{let u=s.tipo===r.tipo&&s.pagina==="0"?a:await l(a,0);if(!u.doc.querySelector("#tblHistorico"))throw new R("SEI_RESPOSTA_INESPERADA","O SEI n\xE3o devolveu a tabela de andamentos.",H(u.doc.querySelector("title")));let p=Kr(u),f=ee(u,"hdnInfraHashCriterios"),h=p.total,g=h?Math.min(h,r.limite):r.limite,A=Ec(r.cache,f,h,p.itens);if(A)return r.aoProgresso?.(1,1),{andamentos:A,total:h,hash:f,completo:!0,aproveitouCache:!0};let b=[...p.itens],D=p.itens.length,M=u.doc.querySelectorAll("#selInfraPaginacaoSuperior option").length,x=M>0?M:h>D&&D>0?Math.ceil(h/D):1;r.aoProgresso?.(1,x);for(let w=1;b.length<g&&Ge(u)&&w<Ac&&!await r.pararQuando?.(b);w+=1){u=await l(u,w);let S=Kr(u);if(!S.itens.length)break;b.push(...S.itens),r.aoProgresso?.(w+1,Math.max(x,w+1))}let k=h?b.length>=h:!Ge(u);return{andamentos:b,total:h||b.length,hash:f,completo:k,aproveitouCache:!1}}finally{if(c)if(i.tipo!==s.tipo||i.pagina!==s.pagina)try{await gn(o,a,s),je()}catch{}else je()}}function bn(o){let e=/^(\d{2})\/(\d{2})\/(\d{4})/.exec(o.trim());return e?`${e[3]}-${e[2]}-${e[1]}`:void 0}var Dc=["Processo recebido na unidade","Reabertura do processo na unidade"],Ue=/^Processo (?:p\u00FAblico|restrito|sigiloso) gerado/i,Mc=/^Processo remetido pela unidade\s+(.+)$/i;function Cc(o,e){return o.unidade.trim()===e.sigla.trim()&&e.sigla.trim()?!0:!!e.nome?.trim()&&o.unidadeNome?.trim()===e.nome.trim()}function vn(o,e){let r=typeof e=="string"?{sigla:e}:e,t={},a=o.filter(i=>Ue.test(i.descricao.trim())),n=a[a.length-1],s=n?bn(n.data):void 0;s&&(t.autuacao=s);for(let i of o){if(!Cc(i,r))continue;let c=i.descricao.trim(),l=bn(i.data);if(l&&(!t.recebimento&&(Dc.includes(c)||Ue.test(c))&&(t.recebimento=l),!t.envio)){let u=Mc.exec(c);u&&(t.envio=l,t.unidadeEnvio=u[1].trim())}}return t}var Wr=[["hoje","Hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["trimestre","Nos \xFAltimos 90 dias"],["antigo","H\xE1 mais de 90 dias"],["sem","Sem informa\xE7\xE3o"]];function xn(o,e){if(!o)return"sem";let r=Fo(o,e);return Number.isNaN(r)||r<0?"sem":r<1?"hoje":r<=7?"semana":r<=30?"mes":r<=90?"trimestre":"antigo"}var Zr=1440*6e4,ve=(o,e)=>e-o.consultadoEm>=0&&e-o.consultadoEm<Zr;function G(o){return o.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/\s+/g," ").trim()}var Be=o=>`${o} ${Math.abs(o)===1?"dia":"dias"}`,An=Number.MAX_SAFE_INTEGER;function Yr(o,e){let r=[e];return o.hora&&o.vencimento&&(r[0]=e.replace(/\.$/,"")+` \xE0s ${o.hora}.`),o.texto&&r.push(o.texto),o.sigla&&r.push(`Definido por ${o.sigla} no controle de prazo do SEI.`),r.join(`
`)}function yn(o,e){let r=o.vencimento;if(o.concluidoEm&&r)return{situacao:"concluido",texto:`conclu\xEDdo em ${xo(o.concluidoEm).slice(0,5)}`,dica:Yr(o,`Prazo de ${xo(r)} conclu\xEDdo em ${xo(o.concluidoEm)}.`),ordem:An,sorter:`${r} 23:59:59`};if(r){let s=Fo(e,r),i=`${r} ${o.hora??"23:59"}:00`,c=Yr(o,`Vence em ${xo(r)}.`);return s===0?{situacao:"hoje",texto:"vence hoje",dica:c,ordem:0,sorter:i}:s<0?{situacao:"atrasado",texto:`${Be(-s)} de atraso`,dica:c,ordem:s,sorter:i}:{situacao:"noPrazo",texto:`vence em ${Be(s)}`,dica:c,ordem:s,sorter:i}}let t=o.inicio??e,a=Fo(t,e);return{situacao:"desde",texto:a===0?"hoje":a>0?`h\xE1 ${Be(a)}`:`em ${Be(-a)}`,dica:Yr(o,`Contando desde ${xo(t)}.`),ordem:An-1,sorter:`${t} ${o.hora??"23:59"}:00`}}function go(o,e){return o.prazo?yn(o.prazo,e.hoje):null}function So(o,e){return o.vistoEm===void 0?null:Math.max(0,Math.floor((e.agora-o.vistoEm)/864e5))}function $o(o,e){return o.ultimaMov?Math.max(0,Fo(o.ultimaMov,e.hoje)):null}function Pn(o,e){return e.visitaAnterior!==void 0&&o.vistoEm!==void 0&&o.vistoEm>e.visitaAnterior}function xe(o,e){let r=go(o,e);return!r||r.situacao==="concluido"||r.situacao==="desde"?null:r.ordem}var kc=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function Oc(o,e=[]){return[...o.values()].sort((r,t)=>{let a=e.indexOf(r.chave),n=e.indexOf(t.chave);return a>=0||n>=0?(a<0?-1:a)-(n<0?-1:n):kc.compare(r.rotulo,t.rotulo)})}function K(o,e,r,t){let a=o.get(e);return a||(a={chave:e,rotulo:r,itens:[],...t?{tom:t}:{}},o.set(e,a)),a}var re=[["atrasado","Atrasados","perigo"],["hoje","Vencem hoje","aviso"],["semana","Pr\xF3ximos 7 dias","aviso"],["mes","Pr\xF3ximos 30 dias","neutro"],["depois","Depois de 30 dias","neutro"],["desde","Contando desde uma data","neutro"],["concluido","Prazo conclu\xEDdo","neutro"],["sem","Sem prazo","neutro"]];function Ae(o,e){let r=go(o,e);if(!r)return"sem";if(r.situacao==="concluido")return"concluido";if(r.situacao==="desde")return"desde";if(r.situacao==="atrasado")return"atrasado";if(r.situacao==="hoje")return"hoje";let t=xe(o,e)??0;return t<=7?"semana":t<=30?"mes":"depois"}var Sn=[["recente","Chegaram hoje"],["semana","Nos \xFAltimos 7 dias"],["mes","Nos \xFAltimos 30 dias"],["antigo","H\xE1 mais de 30 dias"],["desconhecido","Sem registro"]];function Lc(o,e){let r=So(o,e);return r===null?"desconhecido":r<1?"recente":r<=7?"semana":r<=30?"mes":"antigo"}function To(o,e){return e.map(r=>o.get(r[0])).filter(r=>!!r)}function ye(o){if(!o.marcadores.length)return;if(o.marcadores.length===1)return o.marcadores[0];let e=o.marcadores[o.marcadores.length-1],r=e.dataHora!==void 0;for(let t=0;t<o.marcadores.length;t++){let a=o.marcadores[t];a.dataHora!==void 0&&(!r||a.dataHora>e.dataHora)&&(e=a,r=!0)}return e}function Qe(o,e,r){if(e==="nenhum")return[{chave:"todos",rotulo:"Todos",itens:o}];let t=new Map;for(let a of o)switch(e){case"responsavel":a.atribuicao?K(t,`u:${a.atribuicao.sigla}`,a.atribuicao.nome===a.atribuicao.sigla?a.atribuicao.sigla:`${a.atribuicao.nome} (${a.atribuicao.sigla})`).itens.push(a):K(t,"sem","Sem respons\xE1vel").itens.push(a);break;case"tipo":K(t,`t:${a.tipo||"-"}`,a.tipo||"Sem tipo").itens.push(a);break;case"marcador":{let n=ye(a);n?K(t,`m:${n.nome}`,n.nome).itens.push(a):K(t,"sem","Sem marcador").itens.push(a);break}case"prazo":{let n=Ae(a,r),s=re.find(i=>i[0]===n);K(t,n,s[1],s[2]).itens.push(a);break}case"situacao":a.naoVisualizado?K(t,"novo","N\xE3o visualizados","aviso").itens.push(a):K(t,"lido","Visualizados").itens.push(a);break;case"grupo":K(t,a.grupo,a.grupo==="recebidos"?"Recebidos":"Gerados").itens.push(a);break;case"anotacao":a.anotacao?.prioridade?K(t,"prio","Anota\xE7\xE3o com prioridade","aviso").itens.push(a):a.anotacao?K(t,"com","Com anota\xE7\xE3o").itens.push(a):K(t,"sem","Sem anota\xE7\xE3o").itens.push(a);break;case"acompanhamento":a.acompanhamentoEspecial?K(t,"com","Em acompanhamento especial").itens.push(a):K(t,"sem","Fora do acompanhamento especial").itens.push(a);break;case"retorno":a.retornos.some(n=>n.atrasado)?K(t,"atrasado","Retorno atrasado","perigo").itens.push(a):a.retornos.some(n=>n.tipo==="aguardando")?K(t,"aguardando","Aguardando retorno").itens.push(a):a.retornos.length?K(t,"programado","Retorno programado").itens.push(a):K(t,"sem","Sem retorno").itens.push(a);break;case"caixa":{let n=Lc(a,r);K(t,n,Sn.find(s=>s[0]===n)[1]).itens.push(a);break}case"autuacao":case"recebimento":case"envio":{let n=xn(r.andamentos?.[a.id]?.[e],r.hoje);K(t,n,Wr.find(s=>s[0]===n)[1]).itens.push(a);break}case"unidadeEnvio":{let n=r.andamentos?.[a.id]?.unidadeEnvio;n?K(t,`u:${n}`,n).itens.push(a):K(t,"sem","Sem informa\xE7\xE3o").itens.push(a);break}}return e==="prazo"?To(t,re):e==="caixa"?To(t,Sn):e==="autuacao"||e==="recebimento"||e==="envio"?To(t,Wr):e==="situacao"?To(t,[["novo",""],["lido",""]]):e==="grupo"?To(t,[["recebidos",""],["gerados",""]]):e==="anotacao"?To(t,[["prio",""],["com",""],["sem",""]]):e==="acompanhamento"?To(t,[["com",""],["sem",""]]):e==="retorno"?To(t,[["atrasado",""],["aguardando",""],["programado",""],["sem",""]]):Oc(t,["sem"])}var ot={nenhum:"Sem agrupamento",responsavel:"Respons\xE1vel",tipo:"Tipo de processo",marcador:"Marcador",prazo:"Prazo",situacao:"Visualiza\xE7\xE3o",grupo:"Recebidos e gerados",anotacao:"Anota\xE7\xE3o",acompanhamento:"Acompanhamento especial",retorno:"Retorno programado",caixa:"Tempo na caixa",autuacao:"Data de autua\xE7\xE3o",recebimento:"Data de recebimento",envio:"Data de envio",unidadeEnvio:"Unidade de envio"};var Ic=30*6e4,wn=5e3,et=()=>({vistoEm:{}});function Dn(o){if(!o||typeof o!="object")return et();let e=o,r={};if(e.vistoEm&&typeof e.vistoEm=="object")for(let[i,c]of Object.entries(e.vistoEm))typeof c=="number"&&Number.isFinite(c)&&c>0&&(r[i]=c);let t=i=>typeof i=="number"&&Number.isFinite(i)?i:void 0,a={vistoEm:r},n=t(e.visitaAtual),s=t(e.visitaAnterior);return n!==void 0&&(a.visitaAtual=n),s!==void 0&&(a.visitaAnterior=s),a}function Mn(o,e){return o.visitaAtual===void 0?{...o,visitaAtual:e}:e-o.visitaAtual>Ic?{...o,visitaAnterior:o.visitaAtual,visitaAtual:e}:o}function rt(o,e,r,t){let a={...o.vistoEm};for(let s of e)a[s]===void 0&&(a[s]=r);if(t){let s=new Set(e);for(let i of Object.keys(a))s.has(i)||delete a[i]}let n=Object.keys(a);if(n.length>wn)for(let s of n.sort((i,c)=>a[c]-a[i]).slice(wn))delete a[s];return{...o,vistoEm:a}}function Cn(o,e){return o.map(r=>e.vistoEm[r.id]!==void 0?{...r,vistoEm:e.vistoEm[r.id]}:r)}function te(o){if(o===null)return"";if(o<1)return"hoje";if(o===1)return"1 dia";if(o<60)return`${o} dias`;let e=Math.floor(o/30);return e<24?`${e} meses`:`${Math.floor(o/365)} anos`}var kn="Contado desde a primeira vez que o SEI Pro viu o processo nesta unidade (o SEI n\xE3o informa a data de chegada).";var ae=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao","caixa","parado","sinais"],jo={processo:"Processo",tipo:"Tipo",especificacao:"Especifica\xE7\xE3o",responsavel:"Respons\xE1vel",marcadores:"Marcadores",prazo:"Prazo",anotacao:"Anota\xE7\xE3o",caixa:"Na caixa",parado:"Parado h\xE1",sinais:"Sinais"};function Ee(o){let e=[];o.sigiloso&&e.push("Sigiloso"),o.naoVisualizado&&e.push("N\xE3o visualizado"),o.documentoNovo&&e.push("Documento novo"),o.urgente&&e.push("Urgente"),o.trancado&&e.push("Trancado"),o.acompanhamentoEspecial&&e.push(o.acompanhamentoGrupo?`Acompanhamento especial (${o.acompanhamentoGrupo})`:"Acompanhamento especial");for(let r of o.retornos)e.push(`${r.tipo==="aguardando"?"Aguardando retorno":"Retorno programado"}${r.atrasado?" (atrasado)":""}`);return e}function tt(o,e){let r=go(o,e);if(!o.prazo||!r)return"";let t=o.prazo.vencimento??o.prazo.inicio;return`${t?xo(t):""}${o.prazo.hora?` ${o.prazo.hora}`:""} (${r.texto})`.trim()}var Nc=(o,e,r)=>{switch(e){case"processo":return o.protocolo;case"tipo":return o.tipo;case"especificacao":return o.especificacao;case"responsavel":return o.atribuicao?o.atribuicao.nome===o.atribuicao.sigla?o.atribuicao.sigla:`${o.atribuicao.nome} (${o.atribuicao.sigla})`:"";case"marcadores":return o.marcadores.map(t=>t.texto?`${t.nome}: ${t.texto}`:t.nome).join("; ");case"prazo":return tt(o,r);case"anotacao":return o.anotacao?.texto.replace(/\s*\n\s*/g," / ")??"";case"caixa":return te(So(o,r));case"parado":return te($o(o,r));case"sinais":return Ee(o).join("; ")}};function On(o,e,r){return[e.map(t=>jo[t]),...o.map(t=>e.map(a=>Nc(t,a,r)))]}var Ln=o=>`processos-${o}.csv`,Rc=["ID","Protocolo","Link_Permanente","Atribuicao","Etiqueta","Etiqueta_Descricao","Anotacao","Anotacao_Responsavel","Ponto_Controle","Especificacao","Tipo","Data_Autuacao","Data_Autuacao_Descricao","Data_Recebimento","Data_Recebimento_Descricao","Data_Envio","Data_Envio_Descricao","Unidade_Envio","Documento_Incluido","Observacoes","Acompanhamento_Especial"];function In(o){let e=new Map;if(!o)return e;try{let r=o.getItem("configDataRecebimentoPro");if(!r)return e;let t=JSON.parse(r);if(!Array.isArray(t))return e;for(let a of t)a&&typeof a=="object"&&a.id_procedimento&&e.set(String(a.id_procedimento),a)}catch{}return e}function ne(o){if(!o)return"-";let e=/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}(?::\d{2})?))?/.exec(o.trim());if(!e)return o.trim()||"-";let r=e[4]?e[4].length===5?`${e[4]}:00`:e[4]:"00:00:00";return`${e[3]}/${e[2]}/${e[1]} ${r}`}var so=(o,e="-")=>(o??"").replace(/;/g,"").trim()||e;function $c(o,e){if(o?.observacoes&&Array.isArray(o.observacoes)){let r=o.observacoes.filter(t=>t&&t.unidade).map(t=>`${t.unidade}: ${t.observacao??""}`);if(r.length)return so(r.join(","))}return typeof o?.observacoes=="string"&&o.observacoes.trim()?so(o.observacoes):so(e)}function Nn(o,e,r={}){let t=r.urlBase??"",a=r.recebimentos;return[[...Rc],...o.map(n=>{let s=ye(n),i=a?.get(n.id),c=e.andamentos?.[n.id],l=t?`${t}?acao=procedimento_trabalhar&id_procedimento=${n.id}`:n.link??"-",u=i?.datageracao?ne(i.datageracao):c?.autuacao?ne(c.autuacao):"-",p=i?.datahora?ne(i.datahora):c?.recebimento?ne(c.recebimento):"-",f=i?.datesend?ne(i.datesend):c?.envio?ne(c.envio):"-",h=so(i?.unidadesend??c?.unidadeEnvio),g=so(i?.acompanhamentoesp??n.acompanhamentoGrupo);return[n.id,n.protocolo,l,so(n.atribuicao?.sigla),so(s?.nome),so(s?.texto),so(n.anotacao?.texto),so(n.anotacao?.autor),so(n.pontoControle),so(n.especificacao),so(n.tipo),u,so(i?.descricaodatageracao),p,so(i?.descricao),f,so(i?.descricaosend),h,n.documentoNovo?"Um novo documento foi incluido ou assinado":"",$c(i,n.observacao),g]})]}function Rn(o){let e=r=>{let t=r.replace(/;/g,""),a=t!=="-"&&/^[=+\-@\t\r]/.test(t)?`'${t}`:t;return/["\n\r]/.test(a)?`"${a.replace(/"/g,'""')}"`:a};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}function $n(o){let e=new Date(o),r=t=>String(t).padStart(2,"0");return`ListaProcessos_SEIPro_${e.getFullYear()}${r(e.getMonth()+1)}${r(e.getDate())}_${r(e.getHours())}_${r(e.getMinutes())}_${r(e.getSeconds())}.csv`}var Tc=1440*6e4;function Tn(o){let e=r=>String(r).padStart(2,"0");return`${e(o.getUTCDate())}/${e(o.getUTCMonth()+1)}/${o.getUTCFullYear()} ${e(o.getUTCHours())}:${e(o.getUTCMinutes())}`}var at=o=>o.chegouEm??o.recebido;function zc(o,e){let r=(c,l)=>!!c?.trim()&&!!l?.trim()&&G(c.trim())===G(l.trim()),t=o.filter(c=>c.emCurso),a=t.filter(c=>r(c.unidade,e.sigla)),n=c=>c.filter(l=>r(l.unidadeNome,e.nome)),s=n(a);return(s.length?s:a.length?a:n(t)).reduce((c,l)=>!c||at(l).getTime()<at(c).getTime()?l:c,null)}function zn(o,e,r,t){if(!e)return{incompleto:!0};let a={},n=o.filter(c=>Ue.test(c.descricao.trim())).at(-1);n&&(a.criadoEm=n.data,a.unidadeGeradora=n.unidade);let s=zc(un(o,t),r);if(!s)return a;let i=at(s);return a.desde=Tn(i),a.dias=Math.max(0,Math.floor((Jr(t).getTime()-i.getTime())/Tc)),a.inicio=s.chegouEm?"remessa":s.inicio,s.inicio==="recebido"&&(a.recebidoEm=Tn(s.recebido)),s.origem&&(a.origem=s.origem),s.mantidoAberto&&(a.mantidoAberto=!0),a}var _c={naoVisualizado:"N\xE3o consultado: ainda n\xE3o visualizado na unidade (consultar o marcaria como visualizado)",sigiloso:"N\xE3o consultado: processo sigiloso",semLink:"N\xE3o consultado: sem acesso ao processo pela lista",semHistorico:"Hist\xF3rico indispon\xEDvel",falhou:"Falha ao consultar o hist\xF3rico; gere o relat\xF3rio de novo",interrompido:"N\xE3o consultado: a consulta foi interrompida"};function qc(o){if(o.situacao!=="consultado")return _c[o.situacao];let e=o.dados??{};if(e.incompleto)return"Hist\xF3rico grande demais: lido s\xF3 em parte, datas n\xE3o calculadas";let r=[];return e.criadoEm||r.push("O hist\xF3rico n\xE3o traz a gera\xE7\xE3o do processo"),e.desde||r.push("O hist\xF3rico n\xE3o permite calcular a perman\xEAncia na unidade"),e.mantidoAberto&&r.push("Enviado a outra unidade e mantido aberto nesta"),r.join("; ")}function Hc(o){return o.inicio==="gerado"?"Gerado na unidade":o.inicio==="reabertura"?"Reaberto na unidade":o.inicio==="remessa"?o.origem?`Enviado por ${o.origem}`:"Enviado por outra unidade":o.inicio==="recebido"?"Recebido na unidade":""}var Vc=["N\xFAmero do processo","Tipo de processo","Especifica\xE7\xE3o","Criado em","Aberto na unidade desde","Dias ininterruptos na unidade","Recebido em","Como chegou","Unidade geradora","Atribu\xEDdo a","Marcadores","Anota\xE7\xE3o","Sinais","Link","Unidade do relat\xF3rio","Relat\xF3rio gerado em","Observa\xE7\xE3o"];function _n(o,e,r){let t=o.map(a=>{let n=e.get(a.id)??{situacao:"interrompido"},s=n.dados??{};return{dias:s.dias,protocolo:a.protocolo,celulas:[a.protocolo,a.tipo,a.especificacao,s.criadoEm??"",s.desde??"",s.dias===void 0?"":String(s.dias),s.recebidoEm??"",Hc(s),s.unidadeGeradora??"",a.atribuicao?a.atribuicao.nome===a.atribuicao.sigla?a.atribuicao.sigla:`${a.atribuicao.nome} (${a.atribuicao.sigla})`:"",a.marcadores.map(i=>i.texto?`${i.nome}: ${i.texto}`:i.nome).join("; "),a.anotacao?.texto.replace(/\s*\n\s*/g," / ")??"",Ee(a).join("; "),r.urlBase?`${r.urlBase}?acao=procedimento_trabalhar&id_procedimento=${a.id}`:"",r.unidade,r.geradoEm,qc(n)]}});return t.sort((a,n)=>(n.dias??-1)-(a.dias??-1)||a.protocolo.localeCompare(n.protocolo)),[[...Vc],...t.map(a=>a.celulas)]}function qn(o,e){let r=new Date(e),t=s=>String(s).padStart(2,"0"),n=[...o.normalize("NFD")].filter(s=>s.charCodeAt(0)<128).join("").replace(/[^A-Za-z0-9]+/g,"-").replace(/^-+|-+$/g,"");return`relatorio-unidade${n?`-${n}`:""}-${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}_${t(r.getHours())}${t(r.getMinutes())}.csv`}var Xe=class extends Error{sessao=!0},Fc=2,jc=250,Gc=5,Uc=o=>new Promise(e=>setTimeout(e,o));async function Je(o){let e=[...o.alvos],r=o.esperar??Uc,t={feitos:0,total:e.length,semDados:0},a="concluida",n=0,s=o.limiteErros??Gc;async function i(){for(;a==="concluida";){if(o.sinal.aborted){a="cancelada";return}let c=e.shift();if(!c)return;try{let l=await o.consultar(c,o.sinal);n=0,t.feitos+=1,l||(t.semDados+=1),o.aoResolver(c,l,{...t},!1)}catch(l){if(o.sinal.aborted){a="cancelada";return}if(l.sessao){a="sessao";return}if(n+=1,t.feitos+=1,t.semDados+=1,o.aoResolver(c,null,{...t},!0),n>=s){a="erros";return}}e.length&&await r(o.pausaMs??jc)}}return await Promise.all(Array.from({length:Math.max(1,o.simultaneas??Fc)},()=>i())),{motivo:a,progresso:t}}var Bc=500,Qc=1e4;async function Hn(o,e,r,t){if(!e.link)return null;try{let a=await o.http.obter(e.link,{sinal:t});if(!/acao=procedimento_visualizar/.test(a.url)){let s=a.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!s)return null;a=await o.http.obter(s.replace(/&amp;/g,"&"),{sinal:t})}let n=no(a.html,"procedimento_consultar_historico");return n?await hn(o,n,{tipo:"resumido",limite:r,sinal:t}):null}catch(a){if(a instanceof R&&a.codigo==="SEI_SESSAO_EXPIRADA")throw new Xe(a.message);if(a instanceof R&&(a.codigo==="SEI_SIGILOSO"||a.codigo==="SEI_ACAO_INDISPONIVEL"||a.codigo==="SEI_NAO_ENCONTRADO"))return null;throw a}}async function Vn(o,e,r,t){let a=await Hn(o,e,Bc,t);if(!a)return null;let n=vn(a.andamentos,r);return Object.keys(n).length?n:null}async function Fn(o,e,r,t,a){let n=await Hn(o,e,Qc,a);return n?.andamentos.length?zn(n.andamentos,n.andamentos.length>=n.total,r,t):null}function jn(o,e,r){let t=null;return{url:o,status:e,html:r,get doc(){return t??=_e(r)}}}function Gn(o,e={}){if(/\/login\.php/i.test(o.url)||/[?&]acao=(?:infra_)?sair\b/.test(o.url))throw new R("SEI_SESSAO_EXPIRADA","A sess\xE3o do SEI foi encerrada. Fa\xE7a login de novo no SEI e repita o pedido.");if(o.status>=500)throw new R("SEI_EXCECAO",`O SEI respondeu com erro ${o.status}.`);if(o.html.includes('id="divInfraExcecao"')){let r=o.doc.querySelector("#divInfraExcecao");if(r){let t=H(r);throw new R("SEI_EXCECAO",t||"O SEI exibiu uma p\xE1gina de erro.",t)}}if(!e.aceitarValidacao&&o.html.includes("txaInfraValidacao")){let r=o.doc.querySelector("#txaInfraValidacao")?.textContent?.trim()??"";if(r)throw new R("SEI_VALIDACAO",r,r)}return o}function Un(o,e={}){let r=new URL(".",o),t=e.fetch??((...p)=>fetch(...p)),a=Math.max(1,e.concorrencia??3),n=0,s=[];async function i(p){n>=a&&await new Promise(f=>s.push(f)),n+=1;try{return await p()}finally{n-=1,s.shift()?.()}}let c=p=>new URL(p.replace(/&amp;/g,"&"),r).href;async function l(p,f,h){return i(async()=>{try{let g=await t(c(p),{credentials:"same-origin",redirect:"follow",...f,signal:h.sinal}),A=jr(await g.arrayBuffer());return Gn(jn(g.url||c(p),g.status,A),h)}catch(g){throw No(g)}})}async function u(p,f={}){return i(async()=>{try{let h=await t(c(p),{credentials:"same-origin",redirect:"follow",signal:f.sinal}),g=new Uint8Array(await h.arrayBuffer()),A=(h.headers?.get("content-type")??"").split(";")[0].trim().toLowerCase();A==="text/html"&&Gn(jn(h.url||c(p),h.status,jr(g)),f);let b=h.headers?.get("content-disposition")??"",D=decodeURIComponent(/filename\*=UTF-8''([^;]+)/i.exec(b)?.[1]??/filename="?([^";]+)"?/i.exec(b)?.[1]??"");return{bytes:g,tipo:A,nome:D}}catch(h){throw No(h)}})}return{base:r,absoluta:c,baixar:u,obter:(p,f={})=>l(p,{method:"GET"},f),enviar:(p,f,h={})=>l(p,h.utf8?{method:"POST",headers:{"Content-Type":Ha},body:qa(f)}:{method:"POST",headers:{"Content-Type":Va},body:_a(f,h.modos)},h)}}function Xc(o){let e=/Sistema Eletr(?:\u00F4|&ocirc;|\\u00F4)nico de Informa[^"]*?Vers(?:\u00E3|&atilde;)o\s*([\d.]+)/i.exec(o);return e?e[1]:/\.(?:js|svg|css)\?(\d+\.\d+\.\d+)-/.exec(o)?.[1]??""}function Jc(o){let e=o.doc.querySelector("#lnkInfraUnidade")?.getAttribute("onclick")??"",r=/infra_unidade_atual=(\d+)/.exec(e)?.[1];if(r)return r;let t=/[?&]infra_unidade_atual=(\d+)/.exec(o.url)?.[1];return t||(o.doc.querySelector("#selInfraUnidades option[selected]")?.getAttribute("value")??"")}function nt(o){let e=o.doc,r=e.querySelector("#lnkInfraUnidade"),t=e.querySelector("#lnkUsuarioSistema")?.getAttribute("title")??"",[,a="",n="",s=""]=/^(.*?)\s*\(([^/)]+)(?:\/([^)]+))?/.exec(t)??[],i=Xc(o.html);return{host:new URL(o.url).host,versao:i,maior:Number(i.split(".")[0])||0,unidade:{id:Jc(o),sigla:H(r)||H(e.querySelector("#selInfraUnidades option[selected]")),nome:r?.getAttribute("title")??""},usuario:{nome:a.trim(),login:n.trim(),orgao:s.trim()}}}var Kc=3e4,Ke=class{constructor(e,r=null,t){this.paginaViva=r;this.http=Un(e,t)}http;paginaBase=null;arvores=new Map;localizados=new Map;base(){let e=this.paginaViva?.();if(e&&e.html.includes("frmProtocoloPesquisaRapida"))return e;if(this.paginaBase)return this.paginaBase;if(e)return e;throw new R("SEI_NAO_ENCONTRADO","Abra uma tela do SEI (por exemplo, Controle de Processos) nesta aba.")}contexto(){return nt(this.base())}linkMenu(e){return Ca(this.base(),e)}async renovarBase(e){return this.paginaBase=await this.http.obter(this.linkMenu("procedimento_controlar"),e),this.arvores.clear(),this.localizados.clear(),this.paginaBase}async localizar(e,r){let t=e.trim();if(!t)throw new R("ARGUMENTO_INVALIDO","Informe o n\xFAmero do processo ou o n\xBA SEI do documento.");let a=this.localizados.get(t);if(a)return a;let n=Q.de(this.base(),"#frmProtocoloPesquisaRapida",this.http);n.definir({txtPesquisaRapida:t});let s=await n.enviar(r),i=Y(s.url);if(i.get("acao")!=="procedimento_trabalhar")throw new R("SEI_NAO_ENCONTRADO",`Nada encontrado no SEI para "${t}", ou voc\xEA n\xE3o tem acesso a ele.`);let c=s.doc.querySelector("#ifrArvore")?.getAttribute("src");if(!c)throw new R("SEI_VERSAO_NAO_SUPORTADA","A tela do processo n\xE3o trouxe a \xE1rvore.");let u=Y(j(c)).get("id_procedimento")??"",p=i.get("id_protocolo")??"",f={idProcedimento:u,idDocumento:p&&p!==u?p:void 0,linkArvore:j(c)};return this.localizados.set(t,f),f}async arvore(e,r={}){let t=await this.localizar(e,r),a=this.arvores.get(t.idProcedimento);if(a&&!r.forcar&&Date.now()-a.quando<Kc)return a.arvore;let n=await Ia(this.http,t.linkArvore,r);return this.arvores.set(t.idProcedimento,{quando:Date.now(),arvore:n}),n}invalidar(e){e?this.arvores.delete(e):this.arvores.clear()}esquecer(e){this.localizados.delete(e.trim())}async ajax(e,r,t){let a=await this.http.enviar(e,r,{...t,aceitarValidacao:!0}),n=[];for(let s of a.html.matchAll(/<option[^>]*value="([^"]*)"[^>]*>([^<]*)<\/option>/g))n.push({id:j(s[1]),texto:j(s[2]).trim()});for(let s of a.html.matchAll(/<item\s+([^>]*)>/g)){let i=_e(`<i ${s[1]}></i>`).querySelector("i");n.push({id:i?.getAttribute("id")??"",texto:i?.getAttribute("descricao")??i?.getAttribute("complemento")??""})}return n.filter(s=>s.id&&s.id!=="null")}};function Pe(o,e=o.location?.href??"https://sei.invalido/sei/controlador.php"){return{url:e,status:200,get html(){return o.documentElement.outerHTML},doc:o}}var Bn={recebidos:"Recebidos",gerados:"Gerados",detalhado:"Detalhado"},Go=(o,e)=>`${o}:${e}`;function Qn(o,e,r="resumida"){let t={},a=r==="detalhada"?["detalhado"]:["recebidos","gerados"];for(let n of a){let s=n==="detalhado"?[...o]:o.filter(p=>p.grupo===n);if(!s.length)continue;let i=[...new Set(s.map(p=>p.pagina))].sort((p,f)=>p-f),c=n==="detalhado"?"na lista":`em ${Bn[n]}`;if(i.length>1){let p=i.map(f=>f+1).join(" e ");return{ok:!1,motivo:`O SEI s\xF3 aceita, de uma vez, processos de uma mesma p\xE1gina ${c} (marcados nas p\xE1ginas ${p}). Deixe s\xF3 uma p\xE1gina marcada.`}}let l=i[0],u=e.get(Go(n,l));if(!u?.itens||!u.hash)return{ok:!1,motivo:`Os dados da p\xE1gina ${l+1} ainda n\xE3o foram lidos. Espere o carregamento terminar.`};t[n]={ids:s.map(p=>p.id),pagina:l,selecao:u}}return{ok:!0,plano:{porGrupo:t,todosNaPaginaAtual:o.every(n=>n.naPaginaAtual)}}}function Wc(o){let e={},r=o.porGrupo.detalhado?["detalhado"]:["recebidos","gerados"];for(let t of r){let a=o.porGrupo[t],n=Bn[t];if(e[`hdn${n}ItemId`]="",!a){e[`hdn${n}ItensSelecionados`]="";continue}e[`hdn${n}ItensSelecionados`]=a.ids.join(","),e[`hdn${n}Itens`]=a.selecao.itens,e[`hdn${n}ItensHash`]=a.selecao.hash}return e}function Xn(o,e,r){let t=o.getElementById("frmProcedimentoControlar");if(!t)throw new Error("Formul\xE1rio do Controle de Processos n\xE3o encontrado.");let a=o.createElement("form");a.setAttribute("method","post"),a.setAttribute("action",e),a.style.display="none";let n=new Map;for(let s of Array.from(t.querySelectorAll("input, select, textarea")))!s.name||s.disabled||s.type==="checkbox"||s.type==="radio"||s.type==="button"||s.type==="submit"||n.set(s.name,s.value);for(let[s,i]of Object.entries(Wc(r)))n.set(s,i);for(let[s,i]of n){let c=o.createElement("input");c.setAttribute("type","hidden"),c.setAttribute("name",s),c.setAttribute("value",i),a.append(c)}o.body.append(a),a.submit()}var Jn=o=>o.some(e=>e.sigiloso);var Zc='a[onclick*="acaoControleProcessos"]';function Kn(o){let e=/acaoControleProcessos\(\s*'([^']*)'\s*,\s*(true|false)\s*,\s*(true|false)/.exec(o.elemento.getAttribute("onclick")??"");return e?{url:e[1].replace(/&amp;/g,"&"),requerSelecao:e[2]==="true",aceitaSigiloso:e[3]==="true"}:null}function Wn(o){let e=new Set,r=[];for(let t of o.querySelectorAll(Zc)){let a=/[?&]acao=([a-z0-9_]+)/.exec(t.getAttribute("onclick")??"")?.[1],n=t.querySelector("img");if(!a||!n||e.has(a))continue;e.add(a);let s=n.getAttribute("title")||n.getAttribute("alt")||a,i=n.getAttribute("src")??"";try{i=new URL(i,o.baseURI||o.location?.href).href}catch{}r.push({acao:a,rotulo:s,icone:i,elemento:t})}return r}var Yc="data-spro-recolhido",ol=".collapseTabelaProcesso";function el(o){let e=[...o.querySelectorAll(ol)].filter(r=>r.id!=="spro-grade");return e.length>0&&e.some(r=>r.classList.contains("displayNone"))}function Zn(o,e,r=o.defaultView?.MutationObserver){let t=()=>e.toggleAttribute(Yc,el(o));if(t(),!r)return()=>{};let a=new r(t);return a.observe(o.body??o.documentElement,{attributes:!0,attributeFilter:["class"],subtree:!0}),()=>a.disconnect()}var rl=/^\s*\[( |x|X)\]\s?(.*)$/;function Io(o){return o.replace(/\r\n?/g,`
`).split(`
`).map(e=>{let r=rl.exec(e);return r?{marca:r[1]!==" ",texto:r[2]}:{marca:null,texto:e}})}function We(o){return o.map(e=>e.marca===null?e.texto:`${e.marca?"[X]":"[ ]"} ${e.texto}`).join(`
`)}function st(o,e){let r=new Set(e.filter(a=>a>=0&&a<o.length));if(!r.size)return[...o];let t=[...r].every(a=>o[a].marca!==null);return o.map((a,n)=>r.has(n)?{...a,marca:t?null:a.marca??!1}:a)}function Ze(o,e){return o.map((r,t)=>t===e&&r.marca!==null?{...r,marca:!r.marca}:r)}function Yn(o){return Io(o).filter(e=>e.marca!==null||e.texto.trim()).map(e=>e.marca===null?e.texto:`${e.marca?"\u2611":"\u2610"} ${e.texto}`).join(" / ")}var or="data-tip",os="data-tip-nota",tl="data-tip-autor",Ye=0,al=`
:host { all: initial; }
.dica { position: fixed; inset: auto; margin: 0; border: 0; overflow: visible; z-index: 2147483647; max-width: 320px; padding: 6px 10px; font: 12px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #fff; white-space: pre-line; pointer-events: none; background: #1b1f24; border-radius: 8px; box-shadow: 0 6px 18px rgb(0 0 0 / 28%); opacity: 0; transform: translateY(2px); transition: opacity 120ms ease, transform 120ms ease; }
.dica.claro { color: #1b1f24; background: #fff; box-shadow: 0 6px 18px rgb(0 0 0 / 22%), 0 0 0 1px rgb(0 0 0 / 10%); }
.dica.on { opacity: 1; transform: none; }
.nota { display: flex; flex-direction: column; gap: 3px; }
.nota-l { position: relative; min-height: 1.45em; }
.nota-l[data-t] { padding-left: 22px; }
.nota-l[data-t]::before { content: ""; position: absolute; left: 1px; top: 0.2em; box-sizing: border-box; width: 14px; height: 14px; border: 1.6px solid currentColor; border-radius: 4px; opacity: 0.75; }
.nota-l[data-t="x"] { text-decoration: line-through; opacity: 0.8; }
.nota-l[data-t="x"]::before { content: "\\2713"; opacity: 1; text-align: center; font: 700 11px/11px system-ui; color: #fff; background: #4a8f5a; border-color: #4a8f5a; }
.nota-autor { margin-top: 4px; font-size: 11px; opacity: 0.7; }
.dica[hidden] { display: none; }
@media (prefers-reduced-motion: reduce) { .dica { transition: none; } }
`,es=o=>o.nodeType===1,nl=o=>o.some(e=>es(e)&&(e.id==="spro-grade"||e.classList.contains("spro-grade-botao")));function it(o){if(!nl(o))return null;for(let e of o)if(es(e)){if(e.id==="spro-grade")return null;if(e.hasAttribute(or)||e.hasAttribute(os)||e.hasAttribute("title"))return e}return null}function Uo(o){let e=o.getAttribute("title");return e&&(o.hasAttribute(or)||o.setAttribute(or,e),!o.hasAttribute("aria-label")&&!(o.textContent??"").trim()&&o.setAttribute("aria-label",e.split(`
`)[0]),o.removeAttribute("title")),o.getAttribute(or)??""}function sl(o,e,r){let t=o.ownerDocument,a=t.createElement("div");a.className="nota";for(let n of Io(e)){if(n.marca===null&&!n.texto.trim())continue;let s=t.createElement("div");s.className="nota-l",n.marca!==null&&s.setAttribute("data-t",n.marca?"x":"o"),s.textContent=n.texto,a.append(s)}if(r){let n=t.createElement("div");n.className="nota-autor",n.textContent=r,a.append(n)}o.replaceChildren(a)}var ct=null;function rs(o){let e=a=>{if(a.nodeType!==1)return;let n=a;n.hasAttribute("title")&&Uo(n);for(let s of Array.from(n.querySelectorAll("[title]")))Uo(s)};if(e(o.nodeType===11?o.host:o),o.nodeType===11)for(let a of Array.from(o.querySelectorAll("[title]")))Uo(a);let r=(o.ownerDocument??o).defaultView?.MutationObserver;if(!r)return()=>{};let t=new r(a=>{for(let n of a)if(n.type==="attributes")e(n.target);else for(let s of Array.from(n.addedNodes))e(s);ct?.()});return t.observe(o,{attributes:!0,attributeFilter:["title"],childList:!0,subtree:!0}),()=>t.disconnect()}function il(o){let e=[],r=o;for(;r;)e.push(r),r=r.nodeType===11?r.host??null:r.parentNode;return e}function cl(o,e,r){let a=o.bottom+8,n=!1;a+e.altura>r.h-4&&o.top-8-e.altura>=4&&(a=o.top-8-e.altura,n=!0);let s=o.left+o.width/2-e.largura/2;return s=Math.max(4,Math.min(s,r.w-e.largura-4)),{x:Math.round(s),y:Math.round(Math.max(4,a)),acima:n}}function ts(o,e=()=>!1){let r=o.defaultView;if(!r)return()=>{};let t=o.createElement("div");t.id="spro-dica-host";let a=t.attachShadow({mode:"open"}),n=o.createElement("style");n.textContent=al;let s=o.createElement("div");s.className="dica",s.setAttribute("role","tooltip"),s.hidden=!0,s.setAttribute("popover","manual"),a.append(n,s),o.documentElement.append(t);let i=null,c,l=!1,u=null;function p(){clearTimeout(c),i=null,l=!1,s.classList.remove("on"),s.hidden=!0;try{s.matches?.(":popover-open")&&s.hidePopover()}catch{}}function f(){if(!i||!i.isConnected)return g();let M=i.getAttribute(os),x=M!==null?M:Uo(i);if(!x)return p();M!==null?sl(s,M,i.getAttribute(tl)??""):s.textContent=x,s.classList.toggle("claro",!e()),s.hidden=!1;try{typeof s.showPopover=="function"&&!s.matches(":popover-open")&&s.showPopover()}catch{}let k=i.getBoundingClientRect(),w=s.getBoundingClientRect(),S=cl(k,{largura:w.width,altura:w.height},{w:r.innerWidth,h:r.innerHeight});s.style.left=`${S.x}px`,s.style.top=`${S.y}px`,s.classList.add("on"),l=!0}function h(M,x){let k=o.elementFromPoint(M,x);for(let w=0;w<4&&k?.shadowRoot;w++){let S=k.shadowRoot.elementFromPoint(M,x);if(!S||S===k)break;k=S}return k}function g(){if(!u)return p();let M=h(u.x,u.y),x=M?it(il(M)):null;if(x===i&&i?.isConnected)return;let k=l;p(),x&&(Uo(x),i=x,k||Ye===0?f():c=setTimeout(f,Ye))}ct=()=>{i&&!i.isConnected&&g()};let A=M=>{let x=M;typeof x.clientX=="number"&&(u={x:x.clientX,y:x.clientY});let k=it(M.composedPath());k===i&&i?.isConnected||(p(),k&&(Uo(k),i=k,Ye>0?c=setTimeout(f,Ye):f()))},b=M=>{let x=it(M.composedPath());!x||!x.matches?.(":focus-visible")||(p(),Uo(x),i=x,f())},D=()=>p();return o.addEventListener("pointerover",A,!0),o.addEventListener("mouseover",A,!0),o.addEventListener("pointermove",A,!0),o.addEventListener("mousemove",A,!0),o.addEventListener("focusin",b,!0),o.addEventListener("focusout",p,!0),o.addEventListener("pointerdown",p,!0),o.addEventListener("keydown",p,!0),o.addEventListener("scroll",p,!0),o.documentElement.addEventListener("pointerleave",D),()=>{p(),ct=null,o.removeEventListener("pointerover",A,!0),o.removeEventListener("mouseover",A,!0),o.removeEventListener("pointermove",A,!0),o.removeEventListener("mousemove",A,!0),o.documentElement.removeEventListener("pointerleave",D),o.removeEventListener("focusin",b,!0),o.removeEventListener("focusout",p,!0),o.removeEventListener("pointerdown",p,!0),o.removeEventListener("keydown",p,!0),o.removeEventListener("scroll",p,!0),t.remove()}}var io="data-spro-grade",wo="data-spro-grade-pronta",Se="data-spro-grade-escuro",lt="spro_grade",dt="spro-grade-pre";var ll="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado";function dl(){let o=ll.split(", ").map(t=>`html[${io}] ${t}`).join(`,
`),e=`html[${io}]:not([${wo}]) #divTabelaProcesso::before,
html[${io}]:not([${wo}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before`,r=["#divFiltro","#newFiltro","#processosProActions","#processosKanban"].map(t=>`html[${io}] ${t}`).join(`,
`);return`${o} { display: none !important; }
/* Com a grade pronta, o container nativo das tabelas (min-height: 200px) so deixaria um vazio entre a grade e o painel de baixo. */
html[${io}][${wo}] #divTabelaProcesso { display: none !important; }
${r} { display: none !important; }
html[${io}] #divRecebidosAreaPaginacaoSuperior, html[${io}] #divRecebidosAreaPaginacaoInferior,
html[${io}] #divGeradosAreaPaginacaoSuperior, html[${io}] #divGeradosAreaPaginacaoInferior { display: none !important; }
${e} {
  content: "";
  display: block;
  flex: 0 0 100%;
  box-sizing: border-box;
  width: 100%;
  height: 392px;
  margin: 6px 0;
  border-radius: 10px;
  --spro-sk: #e6e9ee;
  --spro-sk-2: #f3f4f7;
  background:
    linear-gradient(var(--spro-sk), var(--spro-sk)) 0 0 / 38% 36px no-repeat,
    linear-gradient(var(--spro-sk-2), var(--spro-sk-2)) 100% 0 / 56% 36px no-repeat,
    linear-gradient(var(--spro-sk-2), var(--spro-sk-2)) 0 52px / 100% 34px no-repeat,
    repeating-linear-gradient(to bottom, var(--spro-sk) 0 20px, transparent 20px 44px) 0 100px / 100% 352px no-repeat;
  animation: spro-grade-pulso 1.3s ease-in-out infinite;
}
html[${io}][${Se}]:not([${wo}]) #divTabelaProcesso::before,
html[${io}][${Se}]:not([${wo}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { --spro-sk: #2c333b; --spro-sk-2: #232a31; }
@keyframes spro-grade-pulso { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }
@media (prefers-reduced-motion: reduce) {
  html[${io}]:not([${wo}]) #divTabelaProcesso::before,
  html[${io}]:not([${wo}]) #frmProcedimentoControlar:not(:has(#divTabelaProcesso))::before { animation: none; }
}`}function as(o){try{return o.getItem(lt)==="1"}catch{return!1}}function er(o,e){try{e?o.setItem(lt,"1"):o.removeItem(lt)}catch{}}function rr(o,e){let r=o.documentElement;if(r.setAttribute(io,"1"),r.removeAttribute(wo),e?r.setAttribute(Se,"1"):r.removeAttribute(Se),!o.getElementById(dt)){let t=o.createElement("style");t.id=dt,t.textContent=dl(),(o.head??r).append(t)}}function tr(o){let e=o.documentElement;e.removeAttribute(io),e.removeAttribute(wo),e.removeAttribute(Se),o.getElementById(dt)?.remove()}var Bo=o=>o.documentElement.hasAttribute(io);function ut(o){o.documentElement.setAttribute(wo,"1")}function ar(o,e={setTimeout:(r,t)=>setTimeout(r,t),clearTimeout:r=>clearTimeout(r)}){let r=!1,t,a=s=>{r||(r=!0,e.clearTimeout(n),e.clearTimeout(t),o(s))},n=e.setTimeout(()=>a("teto"),1e4);return{iniciarContagem(){r||(t=e.setTimeout(()=>a("prazo"),1500))},pronta(){r=!0,e.clearTimeout(n),e.clearTimeout(t)},falhou:s=>a(s),encerrada:()=>r}}var ns="http://www.w3.org/2000/svg",ul={grade:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M3.5 9.5h17M9 9.5v10M3.5 14.5h17"}]],quadro:[["rect",{x:"3.5",y:"4.5",width:"4.6",height:"15",rx:"1.2"}],["rect",{x:"9.7",y:"4.5",width:"4.6",height:"9",rx:"1.2"}],["rect",{x:"15.9",y:"4.5",width:"4.6",height:"12",rx:"1.2"}]],lista:[["path",{d:"M8 6.5h12M8 12h12M8 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01"}]],agrupar:[["path",{d:"M4 6h16M4 12h10M4 18h13"}],["path",{d:"M18 10l3 2-3 2"}]],colunas:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M9.2 4.5v15M14.8 4.5v15"}]],disquete:[["path",{d:"M5 4.5h11l3.5 3.5v11a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 19z"}],["path",{d:"M8 4.5v5h7v-5M8 20v-6h8v6"}]],densidade:[["path",{d:"M4 6h16M4 10h16M4 14h16M4 18h16"}]],semPessoa:[["circle",{cx:"12",cy:"8.5",r:"3.6"}],["path",{d:"M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5M4 4l16 16"}]],olhoFechado:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}],["path",{d:"M4 4l16 16"}]],recebido:[["path",{d:"M4 13.5l2.2-7A1.6 1.6 0 0 1 7.7 5.4h8.6a1.6 1.6 0 0 1 1.5 1.1l2.2 7"}],["path",{d:"M4 13.5V18a1.6 1.6 0 0 0 1.6 1.6h12.8A1.6 1.6 0 0 0 20 18v-4.5h-4.6a3.4 3.4 0 0 1-6.8 0z"}]],gerado:[["path",{d:"M14 3.5H7.5A1.5 1.5 0 0 0 6 5v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 19V7.5z"}],["path",{d:"M14 3.5V7.5h4M9.5 14.5h5M9.5 17h3"}],["path",{d:"M9.5 11.5l2-2 2 2M11.5 9.5v3.5"}]],novaGuia:[["path",{d:"M14 4.5h5.5V10M19.5 4.5L11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],prioridade:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 7.5v5.5M12 16.4h.01"}]],seta:[["path",{d:"M6 9l6 6 6-6"}]],setaDireita:[["path",{d:"M9 6l6 6-6 6"}]],desfazer:[["path",{d:"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"}]],bloquear:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],informacao:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M12 11v5M12 8h.01"}]]};function ho(o,e=16,r=document){let t=r.createElementNS(ns,"svg"),a={viewBox:"0 0 24 24",width:String(e),height:String(e),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[n,s]of Object.entries(a))t.setAttribute(n,s);for(let[n,s]of ul[o]){let i=r.createElementNS(ns,n);for(let[c,l]of Object.entries(s))i.setAttribute(c,l);t.append(i)}return t}var nr="spro-grade-botao",pl="#processosSEIPro .titlePanelHome, #processosSEIPro #divInfraBarraLocalizacao, #divInfraBarraLocalizacao.titlePanelHome, #divInfraBarraLocalizacao",ml="Usar o Novo Controle de Processos",fl="Voltar \xE0 vis\xE3o nativa do SEI";function gl(o,e,r){let t=o.querySelector(pl);if(!t)return!1;let a=e?fl:ml,n=t.querySelector(`.${nr}`);n||(n=o.createElement("button"),n.type="button",n.className=nr,n.append(ho("grade",18,o)),t.append(n));let s=[...t.children].filter(i=>i.classList.contains("spro-pnl-botao")).at(-1);return s&&s.compareDocumentPosition(n)&2&&s.after(n),n.setAttribute("data-tip",a),n.removeAttribute("title"),n.setAttribute("aria-label",a),n.setAttribute("aria-pressed",String(e)),!0}function is(o,e){let r=t=>{(t.composedPath?.()[0]??t.target)?.closest?.(`.${nr}`)&&(t.preventDefault(),t.stopPropagation(),e())};return o.addEventListener("click",r,!0),()=>o.removeEventListener("click",r,!0)}var ss=o=>{for(let e of o.querySelectorAll(`.${nr}`))e.remove()};function sr(o,e,r){let t=()=>gl(o,e(),r);t();let a=o.defaultView?.MutationObserver;if(!a||!o.body)return()=>ss(o);let n=!1,s=new a(()=>{n||(n=!0,queueMicrotask(()=>{n=!1,s.disconnect(),t(),s.observe(o.body,{childList:!0,subtree:!0})}))});return s.observe(o.body,{childList:!0,subtree:!0}),()=>{s.disconnect(),ss(o)}}var hl=/<div(?: style="text-decoration: line-through;")?><i class="(far fa-square|fas fa-check-square)"><\/i> ?([\s\S]*?)<\/div>/g;function bl(o){return o.includes("<div")?o.replace(hl,(e,r,t)=>`
${r==="far fa-square"?"[ ]":"[X]"} ${t}
`).replace(/\n{2,}/g,`
`).trim():o}var vl=/^Anota[\u00e7c][\u00e3a]o( com prioridade)?\s+\/\s+([\s\S]*)\s+\/\s+(.*)$/i;function cs(o){let e=o.querySelector('a[href*="acao=anotacao_registrar"]');if(!e)return null;let r=e.querySelector("img")?.getAttribute("src")??"",t=/anotacao2\.|prioridade/i.test(r),a=vl.exec(e.getAttribute("aria-label")??"");if(a){let i=j(a[2]).replace(/\r\n?/g,`
`).trim();return i?{texto:i,autor:a[3].trim(),prioridade:!!a[1]||t}:null}let n=fo(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];if(typeof n?.[0]!="string")return null;let s=bl(V(n[0])).trim();return s?{texto:s,autor:V(n[1]).trim(),prioridade:t}:null}function ls(o,e,r){if(e){let a={idProcedimento:o,origem:"nativo",vencimento:e.data,idControlePrazo:e.idControlePrazo,sigla:e.sigla,linkNativo:e.link,...e.concluidoEm?{concluidoEm:e.concluidoEm}:{}};return r?.vencimento&&r.data===e.data?{...a,origem:"ambos",hora:r.hora,texto:r.texto||void 0}:a}if(!r)return null;let t={idProcedimento:o,origem:"marcador",hora:r.hora,texto:r.texto||void 0};return r.vencimento?{...t,vencimento:r.data}:{...t,inicio:r.data}}var xl='a[href*="acao=controle_prazo_definir"]',Al=/^Controle de Prazo\s*\/\s*(\S+)\s+(\d{2})\/(\d{2})\/(\d{4})\s*\(([^)]*)\)\s*$/s,ds=(o,e,r)=>`${r}-${e}-${o}`;function yl(o){let e=o.trim().toLowerCase(),r=/^conclu[i\u00ED]do em (\d{2})\/(\d{2})\/(\d{4})$/.exec(e);return r?{estado:"concluido",concluidoEm:ds(r[1],r[2],r[3])}:/^at[e\u00E9] hoje$/.test(e)?{estado:"hoje"}:/^atrasado \d+ dias?$/.test(e)?{estado:"atrasado"}:/^\d+ dias?$/.test(e)?{estado:"noPrazo"}:null}function pt(o){let e=o.querySelector(xl);if(!e)return null;let r=e.getAttribute("aria-label")??"";if(!r){let l=fo(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof l?.[0]=="string"&&(r=`Controle de Prazo / ${V(l[0])}`)}let t=Al.exec(j(r).replace(/\s+/g," ").trim());if(!t)return null;let a=yl(t[5]);if(!a)return null;let n=j(e.getAttribute("href")??""),s=Y(n),i=s.get("id_controle_prazo")??"",c=s.get("id_procedimento")??o.id.replace(/^P/,"");return!i||!c?null:{idControlePrazo:i,idProcedimento:c,sigla:t[1],data:ds(t[2],t[3],t[4]),link:n,...a}}var us=/(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(\d{4})/,ps=/\b([01]?\d|2[0-3]):([0-5]\d)\b/,ms=new RegExp("(?<!\\p{L})at[e\\u00E9](?!\\p{L})","iu");function El(o,e,r){let t=`${r}-${e}-${o}`;try{return oe(ze(t))===t?t:null}catch{return null}}var Pl=o=>o.padStart(2,"0");function mt(o){let e=o.replace(/\r\n?/g,`
`),r=us.exec(e);if(!r)return null;let t=El(r[1],r[2],r[3]);if(!t)return null;let a=ps.exec(e),n=a?`${Pl(a[1])}:${a[2]}`:void 0,s=ms.test(e),i=e.replace(ms,"").replace(us,"");return a&&(i=i.replace(ps,"")),i=i.replace(/[ \t]+/g," ").replace(/^[ \t]*\n+|\n+[ \t]*$/g,"").trim(),{data:t,hora:n,vencimento:s,texto:i}}function fs(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=fo(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof t?.[0]=="string"&&e.push({texto:V(t[0]),nome:V(t[1])})}return e}function Sl(o,e){let r=/Tipo (.*?)(?: \/ Especifica|$)/.exec(o)?.[1]?.trim()??"",t=/Especifica\S* (.*)$/.exec(o)?.[1]?.trim()??"";if(r)return{tipo:r,especificacao:t};let a=fo(e.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];return a&&a.length>=2?{tipo:V(a[1]).trim(),especificacao:V(a[0]).trim()}:{tipo:r,especificacao:t}}function gs(o,e){let r=o.querySelector("input[type=checkbox]"),t=o.querySelector("a[href*='procedimento_trabalhar']");if(!r||!t)return null;let a=r.getAttribute("aria-label")??"",n=/^Sigiloso\b/.test(a)||/Sigiloso/.test(t.getAttribute("class")??""),s=Sl(a,t),i=[...o.querySelectorAll("td")],c=n?[]:[...i[1]?.querySelectorAll("a[aria-label]")??[]].map(l=>l.getAttribute("aria-label")??"");return{idProcedimento:r.getAttribute("value")??Y(t.getAttribute("href")??"").get("id_procedimento")??"",protocolo:r.getAttribute("title")??H(t),grupo:e,tipo:s.tipo,especificacao:n?"":s.especificacao,sigiloso:n,novo:/NaoVisualizado/.test(t.getAttribute("class")??""),atribuido:H(i[i.length-1]).replace(/^\(|\)$/g,""),sinais:c,documentoNovo:!!i[1]?.querySelector("img[src*='exclamacao']")||c.some(l=>/documento foi inclu/i.test(l))}}var wl=/marcador_([a-z0-9_]+)\.svg/i,Dl=/\b(\d{2})\/(\d{2})\/(\d{4})(?:\s+(\d{2}):(\d{2})(?::(\d{2}))?)?\b/;function hs(o){let e=Dl.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]??0),Number(e[5]??0),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function Ml(o){let e=[];for(let r of o.querySelectorAll('a[href*="acao=andamento_marcador_gerenciar"]')){let t=fo(r.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],a=j(r.getAttribute("aria-label")??"").trim(),n=/^Marcador\s*\/\s*(.*)$/s.exec(a),s=(typeof t?.[1]=="string"&&t[1]?V(t[1]):n?.[1]??"").trim();if(!s)continue;let i=typeof t?.[0]=="string"?V(t[0]).trim():"",c=hs(a)??hs(i);e.push({nome:s,cor:wl.exec(r.querySelector("img")?.getAttribute("src")??"")?.[1]??"",texto:i,...c!==void 0?{dataHora:c}:{}})}return e}function Cl(o){let e=[];for(let r of o.querySelectorAll("a")){let t=r.querySelector("img")?.getAttribute("src")??"",a=/retorno_(programado|aguardando)(\d)?\.svg/.exec(t);if(!a)continue;let n=j(r.getAttribute("aria-label")??"").trim();e.push({tipo:a[1],descricao:n,atrasado:a[2]==="3"||/atrasad/i.test(n)})}return e}function kl(o){let e=o.querySelector('a[href*="acao=procedimento_atribuicao_listar"], a.ancoraSigla'),r=e?.textContent?.trim();if(!e||!r)return;let t=j(e.getAttribute("title")??"").replace(/^Atribu[i\u00ED]do para\s+/i,"").trim();return{sigla:r,nome:t||r}}function ft(o,e){let r=gs(o,e.grupo);if(!r?.idProcedimento)return null;let t=Ml(o),a=null;for(let g of fs(o)){let A=mt(g.texto);if(A){a=A;break}}let n={id:r.idProcedimento,protocolo:r.protocolo,grupo:e.grupo,tipo:r.tipo,especificacao:r.especificacao,sigiloso:r.sigiloso,naoVisualizado:r.novo,marcadores:r.sigiloso?[]:t,retornos:r.sigiloso?[]:Cl(o),acompanhamentoEspecial:!r.sigiloso&&!!o.querySelector('a[href*="acao=acompanhamento"] , img[src*="acompanhamento_especial"], .acompanhamentoesp_icon'),documentoNovo:r.documentoNovo,pagina:e.pagina,naPaginaAtual:e.naPaginaAtual},s=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("onmouseover")??"";/\(URGENTE\)/.test(s)&&(n.urgente=!0),/\(TRANCADO\)/.test(s)&&(n.trancado=!0);let i=o.querySelector(".acompanhamentoesp_icon");if(i){let g=fo(i.getAttribute("onmouseover")??"","infraTooltipMostrar")[0];typeof g?.[1]=="string"&&g[1]&&(n.acompanhamentoGrupo=V(g[1]))}let c=o.querySelector('a[href*="acao=procedimento_trabalhar"]')?.getAttribute("href");c&&(n.link=j(c));let l=o.querySelector('a[href*="acao=andamento_marcador_gerenciar"]')?.getAttribute("href");l&&!r.sigiloso&&(n.linkMarcadores=j(l));let u=o.querySelector('img[src*="exclamacao"]'),p=u?.closest("a")??u;if(p){let g=fo(p.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],A=((typeof g?.[0]=="string"&&g[0]?V(g[0]):"")||j(p.getAttribute("aria-label")??"")||j(p.getAttribute("title")??"")||j(u?.getAttribute("title")??"")||j(u?.getAttribute("alt")??"")).trim();A&&(n.documentoNovoDica=A)}let f=o.querySelector('a[href*="andamento_situacao_gerenciar"]');if(f&&!r.sigiloso){let g=fo(f.getAttribute("onmouseover")??"","infraTooltipMostrar")[0],A=((typeof g?.[0]=="string"&&g[0]?V(g[0]):"")||j(f.getAttribute("aria-label")??"")).trim();A&&(n.pontoControle=A)}let h=kl(o);if(h&&(n.atribuicao=h),!r.sigiloso){let g=cs(o);g&&(n.anotacao=g);let A=ls(n.id,pt(o),a);A&&(n.prazo=A)}return n}var vs="#tblProcessosRecebidos, #tblProcessosGerados, #tblProcessosDetalhado",Ol={recebidos:"tblProcessosRecebidos",gerados:"tblProcessosGerados"},Ll=[[/^tipo( do processo)?$/,"tipo"],[/^especificacao$/,"especificacao"],[/^(atribuicao|atribuido( para)?|responsavel)$/,"atribuicao"],[/^marcador(es)?$/,"marcador"],[/^prioridade$/,"prioridade"],[/^interessados?$/,"interessados"],[/^observacao$/,"observacao"],[/^ultima mov/,"ultimaMov"]];function Il(o){let e=new Map;return[...(o.querySelector("thead tr")??[...o.querySelectorAll("tr")].find(t=>t.querySelector("th")))?.children??[]].forEach((t,a)=>{let n=G(t.textContent??""),s=Ll.find(([i])=>i.test(n));s&&e.set(a,s[1])}),e}function bs(o){let e=(o?.querySelector("caption")?.textContent??"").replace(/\s+/g," "),r=Number(/(\d+)\s+registro/.exec(e)?.[1]??0),t=/(\d+)\s+a\s+(\d+)\s*\)?/.exec(e);return{total:r,porPagina:t?Number(t[2])-Number(t[1])+1:0}}function Nl(o,e,r){if(!r.size)return;let t=[...e.children];for(let[a,n]of r){let s=(t[a]?.textContent??"").replace(/\s+/g," ").trim();if(s)if(n==="tipo"&&!o.tipo)o.tipo=s;else if(n==="especificacao"&&!o.especificacao&&!o.sigiloso)o.especificacao=s;else if(n==="atribuicao"&&!o.atribuicao){let i=s.replace(/^\(|\)$/g,"");o.atribuicao={sigla:i,nome:i}}else if(n==="marcador"&&!o.marcadores.length&&!o.sigiloso)o.marcadores=[{nome:s,cor:"",texto:""}];else{if(o.sigiloso&&(n==="interessados"||n==="observacao"))continue;if(n==="prioridade")o.prioridade=s;else if(n==="interessados")o.interessados=s;else if(n==="observacao")o.observacao=s;else if(n==="ultimaMov"){let i=/(\d{2})\/(\d{2})\/(\d{4})/.exec(s);i&&(o.ultimaMov=`${i[3]}-${i[2]}-${i[1]}`)}}}}function Rl(o){let e=o.querySelector("input[type=checkbox]")?.getAttribute("name")??"";return/^chkGerados/i.test(e)?"gerados":"recebidos"}function se(o,e={}){let r=e.pagina??0,t=e.naPaginaAtual??!0,a=[],n={recebidos:0,gerados:0},s={recebidos:0,gerados:0},i=o.getElementById("tblProcessosDetalhado"),c=new Set,l=f=>{f&&!c.has(f.id)&&(c.add(f.id),a.push(f))};for(let f of["recebidos","gerados"]){let h=o.getElementById(Ol[f]),{total:g,porPagina:A}=bs(h);n[f]=g,s[f]=A;for(let b of h?.querySelectorAll('tr[id^="P"]')??[]){let D=b.classList.contains("typeGerados")?"gerados":f;l(ft(b,{grupo:D,pagina:r,naPaginaAtual:t}))}}if(i){let f=Il(i),{total:h,porPagina:g}=bs(i);for(let A of i.querySelectorAll("tr")){if(!A.querySelector('a[href*="procedimento_trabalhar"]'))continue;let b=Rl(A),D=ft(A,{grupo:b,pagina:r,naPaginaAtual:t});D&&!c.has(D.id)&&(Nl(D,A,f),l(D),n[b]=Math.max(n[b],h),s[b]=Math.max(s[b],g))}}let u=f=>o.getElementById(f)?.getAttribute("value")??"",p={recebidos:{itens:u("hdnRecebidosItens"),hash:u("hdnRecebidosItensHash")},gerados:{itens:u("hdnGeradosItens"),hash:u("hdnGeradosItensHash")},detalhado:{itens:u("hdnDetalhadoItens"),hash:u("hdnDetalhadoItensHash")}};return{processos:a,totais:n,porPagina:s,visao:i?"detalhada":"resumida",selecoes:p}}var $l=/\b(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})(?::(\d{2}))?\b/;function Tl(o){let e=$l.exec(o);if(!e)return;let r=new Date(Number(e[3]),Number(e[2])-1,Number(e[1]),Number(e[4]),Number(e[5]),Number(e[6]??0)).getTime();return Number.isFinite(r)?r:void 0}function zl(o){let e={};for(let r of o.querySelectorAll("tr.infraTrClara, tr.infraTrEscura, table.infraTable tr")){let t=[...r.children].filter(i=>i.tagName==="TD");if(t.length<3)continue;let a="",n;for(let i of t){let c=(i.textContent??"").replace(/\u00A0/g," ").replace(/\s+/g," ").trim();if(!a&&i.querySelector('img[src*="marcador_"]')&&(a=c||(i.querySelector("img")?.getAttribute("title")??"").trim()),n===void 0){let l=Tl(c);l!==void 0&&(n=l)}}if(!a||n===void 0)continue;let s=G(a);(e[s]===void 0||n>e[s])&&(e[s]=n)}return e}async function xs(o,e,r){if(!e.linkMarcadores)return null;try{let t=await o.http.obter(e.linkMarcadores,{sinal:r}),a=zl(t.doc);return Object.keys(a).length?a:null}catch(t){return t instanceof R&&(t.codigo==="SEI_SIGILOSO"||t.codigo==="SEI_ACAO_INDISPONIVEL"||t.codigo==="SEI_NAO_ENCONTRADO"||t.codigo==="CANCELADO"),null}}var _l=60;async function As(o,e,r={}){let t=r.maxPaginas??_l,a=[],n=new Set(o.processos.map(l=>l.id)),s=!0,i,c=!1;try{for(let l of["recebidos","gerados"]){let u=o.totais[l],p=o.processos.filter(g=>g.grupo===l).length,f=o.porPagina[l]||p||1,h=Math.max(1,Math.ceil(u/f));for(let g=1;p<u;g+=1){if(r.sinal?.aborted)return s=!1,{processos:a,completo:s,...i?{erro:i}:{}};if(g>=t){s=!1;break}c=!0;let A=await e.pagina(l,g,r.sinal),b=se(A,{pagina:g,naPaginaAtual:!1}),D=b.processos.filter(M=>M.grupo===l&&!n.has(M.id));if(!D.length)break;for(let M of D)n.add(M.id);p+=D.length,a.push(...D),b.visao==="detalhada"?r.aoSelecao?.("detalhado",g,b.selecoes.detalhado):r.aoSelecao?.(l,g,b.selecoes[l]),r.aoPagina?.(D),r.aoProgresso?.({grupo:l,paginasLidas:g+1,paginasTotal:h,processos:p,total:u})}p<u&&(s=!1)}}catch(l){s=!1,i=l instanceof Error?l.message:String(l)}finally{if(c)try{await e.restaurar()}catch(l){i??=`N\xE3o foi poss\xEDvel voltar \xE0 primeira p\xE1gina: ${l instanceof Error?l.message:String(l)}`}}return{processos:a,completo:s,...i?{erro:i}:{}}}var ql=["hdnRecebidosItensSelecionados","hdnGeradosItensSelecionados","hdnRecebidosItemId","hdnGeradosItemId","hdnDetalhadoItensSelecionados","hdnDetalhadoItemId"];function gt(o,e,r="resumida"){let t="#frmProcedimentoControlar",a=()=>({hdnRecebidosPaginaAtual:"0",hdnGeradosPaginaAtual:"0",hdnDetalhadoPaginaAtual:"0",...Object.fromEntries(ql.map(n=>[n,""]))});return{async pagina(n,s,i){let c=r==="detalhada"?"hdnDetalhadoPaginaAtual":n==="recebidos"?"hdnRecebidosPaginaAtual":"hdnGeradosPaginaAtual";return(await Q.de(e,t,o).definir({...a(),[c]:String(s)}).enviar({sinal:i,aceitarValidacao:!0})).doc},async restaurar(n){await Q.de(e,t,o).definir(a()).enviar({sinal:n,aceitarValidacao:!0})},restaurarAoSair(){try{let n=Q.de(e,t,o);fetch(o.absoluta(n.action),{method:"POST",keepalive:!0,credentials:"include",headers:{"content-type":"application/x-www-form-urlencoded"},body:new URLSearchParams(n.definir(a()).pares()).toString()}).catch(()=>{})}catch{}}}}var Hl=30,Vl=40,Fl=()=>({colunas:"marcador",limite:0,raiasPorResponsavel:!1}),jl=["processo","especificacao","tipo","responsavel","marcadores","prazo","anotacao"],ht=2;function ie(){return{id:"",nome:"Padr\xE3o",busca:"",ordem:[],agrupar:"nenhum",modo:"tabela",colv:ht,colunas:[...jl],densidade:"confortavel",quadro:Fl()}}var Gl=["nenhum","responsavel","tipo","marcador","prazo","situacao","grupo","anotacao","acompanhamento","retorno","caixa","autuacao","recebimento","envio","unidadeEnvio"],Ul=["protocolo","tipo","responsavel","marcador","prazo","caixa","parado","novo"],Bl=["marcador","responsavel","prazo","tipo"];function ir(o){let e=ie();if(!o||typeof o!="object")return e;let r=o,t=Array.isArray(r.ordem)?r.ordem.filter(l=>!!l&&typeof l=="object"&&Ul.includes(l.campo)).slice(0,4).map(l=>({campo:l.campo,decrescente:l.decrescente===!0})):[],a=Array.isArray(r.colunas)?[...new Set(r.colunas.filter(l=>ae.includes(l)))]:[];if(a.includes("processo")&&r.colv!==ht&&!a.includes("especificacao")){let l=a.indexOf("processo");a=[...a.slice(0,l+1),"especificacao",...a.slice(l+1)]}let n=r.quadro&&typeof r.quadro=="object"?r.quadro:{},s=Array.isArray(n.ordemColunas)?[...new Set(n.ordemColunas.filter(l=>typeof l=="string"&&l.length>0))].slice(0,200):void 0,i=Array.isArray(n.colunasRecolhidas)?[...new Set(n.colunasRecolhidas.filter(l=>typeof l=="string"&&l.length>0))].slice(0,200):void 0,c=typeof n.larguraColuna=="number"&&Number.isFinite(n.larguraColuna)?Math.max(200,Math.min(500,Math.round(n.larguraColuna))):void 0;return{id:typeof r.id=="string"?r.id:"",colv:ht,nome:typeof r.nome=="string"&&r.nome.trim()?r.nome.trim().slice(0,Vl):e.nome,busca:typeof r.busca=="string"?r.busca.slice(0,500):"",ordem:t,agrupar:Gl.includes(r.agrupar)?r.agrupar:"nenhum",modo:r.modo==="quadro"?"quadro":"tabela",colunas:a.length?a:e.colunas,densidade:r.densidade==="compacta"?"compacta":"confortavel",quadro:{colunas:Bl.includes(n.colunas)?n.colunas:"marcador",limite:typeof n.limite=="number"&&n.limite>0?Math.min(99,Math.floor(n.limite)):0,raiasPorResponsavel:n.raiasPorResponsavel===!0,...s?.length?{ordemColunas:s}:{},...i?.length?{colunasRecolhidas:i}:{},...c!==void 0?{larguraColuna:c}:{},...n.colunasVazias===!0?{colunasVazias:!0}:{}}}}function ys(o,e,r){let t=ir(e),a=t.id?o.findIndex(s=>s.id===t.id):-1;if(a>=0){let s=[...o];return s[a]=t,{lista:s,visao:t}}if(o.length>=Hl)return null;let n={...t,id:r()};return{lista:[...o,n],visao:n}}var Es=(o,e)=>o.filter(r=>r.id!==e);function Ps(o,e){let r=t=>JSON.stringify({...t,id:"",nome:""});return r(o)!==r(e)}var cr="spro_grade_v_ids",lr=o=>`spro_grade_v:${o}`,Ql=o=>`spro_grade:${o||"x"}`,Xl=(o,e)=>`spro_grade_and:${o||"x"}:${e||"x"}`,Ss=5e3;function Jl(){return{visao:ie(),idade:et(),recolhidos:[]}}function Kl(o){if(!o||typeof o!="object")return Jl();let e=o;return{visao:ir(e.visao),idade:Dn(e.idade),recolhidos:Array.isArray(e.recolhidos)?e.recolhidos.filter(r=>typeof r=="string").slice(0,200):[]}}var Wl=/^\d{4}-\d{2}-\d{2}$/;function Zl(o){if(!o||typeof o!="object")return null;let e=o;if(typeof e.consultadoEm!="number"||!Number.isFinite(e.consultadoEm))return null;let r={consultadoEm:e.consultadoEm};for(let t of["autuacao","recebimento","envio"])typeof e[t]=="string"&&Wl.test(e[t])&&(r[t]=e[t]);return typeof e.unidadeEnvio=="string"&&e.unidadeEnvio&&(r.unidadeEnvio=e.unidadeEnvio.slice(0,120)),r}function ws(o,e,r=""){let{local:t,sync:a}=o,n=Ql(e),s=Xl(e,r);async function i(){return Kl((await t.obter(n))[n])}async function c(h){let g=await i();await t.gravar({[n]:{...g,...h}})}async function l(){let h=(await a.obter(cr))[cr],g=Array.isArray(h)?h.filter(b=>typeof b=="string"):[];if(!g.length)return[];let A=await a.obter(g.map(lr));return g.flatMap(b=>{let D=A[lr(b)];return D?[{...ir(D),id:b}]:[]})}async function u(h,g=[]){let A=new Set(h.map(M=>M.id)),b={[cr]:h.map(M=>M.id)};for(let M of h)b[lr(M.id)]=M;await a.gravar(b);let D=g.filter(M=>!A.has(M.id)).map(M=>lr(M.id));D.length&&await a.remover(D)}async function p(h){let g=(await t.obter(s))[s],A=g&&typeof g=="object"?g.itens:void 0,b={};if(!A||typeof A!="object")return b;for(let[D,M]of Object.entries(A)){let x=Zl(M);x&&ve(x,h)&&(b[D]=x)}return b}async function f(h){let g=Object.keys(h),A=g.length>Ss?Object.fromEntries(g.sort((b,D)=>h[D].consultadoEm-h[b].consultadoEm).slice(0,Ss).map(b=>[b,h[b]])):h;await t.gravar({[s]:{itens:A}})}return{areaLocal:t,lerAndamentos:p,gravarAndamentos:f,lerEstado:i,gravarVisao:h=>c({visao:h}),gravarIdade:h=>c({idade:h}),gravarRecolhidos:h=>c({recolhidos:h}),lerVisoes:l,gravarVisoes:u,aoMudarVisoes:h=>a.aoMudar(g=>cr in g||Object.keys(g).some(A=>A.startsWith("spro_grade_v:"))?h():void 0)}}function dr(o){let e=r=>{let t=/^[=+\-@\t\r]/.test(r)?`'${r}`:r;return/[;"\n\r]/.test(t)?`"${t.replace(/"/g,'""')}"`:t};return`\uFEFF${o.map(r=>r.map(e).join(";")).join(`\r
`)}`}var Ds=new Set;var Yl=null;function od(o){let e=o.closest?.("dialog[open]");if(e)return e;let r=o.getRootNode?.(),t=o.ownerDocument;return r&&r!==t&&r.host?r:t.body??t.documentElement}function Ms(o,e){let r=o;try{r?.CustomEvent&&r.dispatchEvent(new r.CustomEvent("spro-popover",{detail:{fundo:e}}))}catch{}}function Cs(o,e,r){let t=o.ownerDocument,a=t.defaultView;od(o).append(e);let n=!0,s=()=>{if(!n)return;let f=o.getBoundingClientRect?.();if(!f)return;let h=a?.innerHeight??0,g=a?.innerWidth??0,A=Math.min(r.largura??Math.max(f.width,r.larguraMinima??0),Math.max(180,g-16)),b=r.alinharDireita?f.right-A:f.left,D=Math.max(8,Math.min(b,g-A-8)),M=r.alturaMaxima??360,x=r.distancia??4;e.style.maxHeight="none";let k=Math.min(e.scrollHeight||M,M),w=h-f.bottom-8,S=f.top-8,N=Yl?.()??!1,$=!N&&w<Math.min(k,200)&&S>w;e.style.left=`${D}px`,e.style.width=`${A}px`,e.style.maxHeight=`${N?M:Math.max(140,Math.min(M,$?S:w>140?w:M))}px`,e.classList.toggle("spro-flutuante-cima",$),$?(e.style.top="",e.style.bottom=`${h-f.top+x}px`):(e.style.bottom="",e.style.top=`${f.bottom+x}px`),Ms(a,$?0:Math.ceil(f.bottom+x+k+12))},i=f=>{let h=f.composedPath?.()??[],g=f.target,A=b=>h.includes(b)||!!g&&!!b.contains?.(g);A(e)||A(o)||r.aoFechar()},c=()=>{o.isConnected?s():r.aoFechar()},l=f=>{f.target instanceof Node&&e.contains(f.target)||c()},u=()=>r.aoFechar();t.addEventListener("pointerdown",i,!0),a?.addEventListener("scroll",l,!0),a?.addEventListener("resize",c),a?.addEventListener("blur",u);let p={ancora:o,fechar:()=>r.aoFechar()};return Ds.add(p),s(),{posicionar:s,fechar(){n&&(n=!1,Ds.delete(p),t.removeEventListener("pointerdown",i,!0),a?.removeEventListener("scroll",l,!0),a?.removeEventListener("resize",c),a?.removeEventListener("blur",u),e.remove(),Ms(a,0))}}}function ks(o,e){let r=G(e);if(!r)return[...o];let t=r.split(" "),a=[];return o.forEach((n,s)=>{let i=G(n.rotulo),c=G(n.complemento??""),l=`${i} ${c} ${G(n.descricao??"")}`;if(!t.every(p=>l.includes(p)))return;let u=i.startsWith(r)?0:`${i} ${c}`.split(" ").some(p=>p.startsWith(t[0]))?1:2;a.push({o:n,nota:u,i:s})}),a.sort((n,s)=>n.nota-s.nota||n.i-s.i).map(n=>n.o)}function Os(o,e){let r=o.normalize("NFC"),t=G(e).split(" ").filter(Boolean);if(!t.length)return[{texto:r,marcado:!1}];let a=[...r],n="",s=[];a.forEach((l,u)=>{let p=l.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();for(let f of p)n+=f,s.push(u)});let i=new Array(a.length).fill(!1);for(let l of t){let u=n.indexOf(l);if(!(u<0))for(let p=u;p<u+l.length;p++)i[s[p]]=!0}let c=[];return a.forEach((l,u)=>{let p=c[c.length-1];p&&p.marcado===i[u]?p.texto+=l:c.push({texto:l,marcado:i[u]})}),c}var ed=0;function zo(o){let e=`spro-combo-${++ed}`,r=()=>typeof o.opcoes=="function"?o.opcoes():o.opcoes,t=new Map,a=P=>r().find(T=>T.valor===P)??t.get(P),n=[...o.valor??[]],s=null,i="",c=0,l=[],u=null,p=o.vazio??"Escolher\u2026",f={tipo:"pronto"},h=0,g=d("button",{type:"button",class:`spro-combo${o.classe?` ${o.classe}`:""}`,role:"combobox","aria-haspopup":"listbox","aria-expanded":"false","aria-label":o.rotulo,title:o.rotulo}),A=()=>o.aoMudar?.([...n]);function b(){let P=[];o.icone&&P.push(q(o.icone,15));let T=n.map(O=>a(O)).filter(O=>!!O),C=d("span",{class:"spro-combo-texto"});if(!T.length)C.classList.add("spro-combo-vazio"),C.append(p);else{let O=T[0];O.marca&&C.append(O.marca()),O.cor&&C.append(d("span",{class:"spro-combo-cor",style:`background:${O.cor}`})),C.append(d("span",{class:"spro-combo-rotulo"},O.rotulo)),O.complemento&&C.append(d("span",{class:"spro-combo-compl"},O.complemento)),T.length>1&&C.append(d("span",{class:"spro-combo-mais"},`+${T.length-1}`))}P.push(C,q("chevron",14)),g.setAttribute("aria-busy",f.tipo==="carregando"?"true":"false"),g.classList.toggle("spro-combo-erro",f.tipo==="erro"),g.classList.toggle("spro-combo-ativo",o.multiplo===!0&&T.length>0),g.replaceChildren(...P)}let D=()=>o.busca??(r().length>7||!!o.multiplo||!!o.criar);function M(P){if(o.multiplo){n=n.includes(P.valor)?n.filter(C=>C!==P.valor):[...n,P.valor],A(),b(),S();return}let T=n.length!==1||n[0]!==P.valor;n=[P.valor],b(),J(!0),T&&A()}async function x(){if(!o.criar)return;let P=i.trim();if(!P)return;let T=await o.criar(P);if(T){if(t.set(T.valor,T),i="",s){let C=s.querySelector(".spro-combo-busca");C&&(C.value="")}o.multiplo&&n.includes(T.valor)?S():M(T)}}function k(P,T){let C=n.includes(P.valor),O=d("span",{class:"spro-combo-op-rotulo"});for(let z of Os(P.rotulo,i))O.append(z.marcado?d("mark",{},z.texto):z.texto);let U=P.complemento?d("span",{class:"spro-combo-op-compl"}):null;if(U&&P.complemento)for(let z of Os(P.complemento,i))U.append(z.marcado?d("mark",{},z.texto):z.texto);let eo=d("li",{role:"option",id:`${e}-op-${T}`,class:`spro-combo-op${T===c?" spro-combo-op-ativa":""}`,"data-valor":P.valor,"aria-selected":C?"true":"false"},o.multiplo?d("span",{class:"spro-combo-caixa","aria-hidden":"true"},C?q("check",12):null):null,P.marca?P.marca():null,P.cor?d("span",{class:"spro-combo-cor",style:`background:${P.cor}`}):null,P.icone?q(P.icone,15):null,d("span",{class:"spro-combo-op-textos"},U?d("span",{class:"spro-combo-op-linha"},O,U):O,P.descricao?d("span",{class:"spro-combo-op-desc"},P.descricao):null),P.contagem!==void 0?d("span",{class:"spro-combo-conta"},String(P.contagem)):null,!o.multiplo&&C?d("span",{class:"spro-combo-marca"},q("check",14)):null);return eo.addEventListener("pointerdown",z=>z.preventDefault()),eo.addEventListener("click",()=>{c=T,M(P)}),eo.addEventListener("pointermove",()=>{c!==T&&(c=T,w())}),eo}function w(){if(!s)return;let P=[...s.querySelectorAll('[role="option"]')];P.forEach((U,eo)=>{U.classList.toggle("spro-combo-op-ativa",eo===c)});let T=P[c],O=s.querySelector(".spro-combo-busca")??s.querySelector('[role="listbox"]');T?(O?.setAttribute("aria-activedescendant",T.id),T.scrollIntoView?.({block:"nearest"})):O?.removeAttribute("aria-activedescendant")}function S(){if(!s)return;let P=ks(r(),i);h=P.length,l=o.limite!==void 0&&P.length>o.limite?P.slice(0,o.limite):P,f.tipo!=="pronto"&&(l=[]),c>=l.length&&(c=Math.max(0,l.length-1));let T=s.querySelector('[role="listbox"]');T.setAttribute("aria-busy",f.tipo==="carregando"?"true":"false");let C=s.querySelector(".spro-combo-extras");if(C.replaceChildren(),f.tipo==="carregando")T.replaceChildren(...[62,84,48,74].map(z=>d("li",{role:"presentation",class:"spro-combo-esqueleto","aria-hidden":"true"},d("span",{style:`width:${z}%`})))),C.append(d("p",{class:"spro-combo-nada",role:"status"},"Carregando\u2026"));else if(f.tipo==="erro"){T.replaceChildren();let z=f.tentar;if(C.append(d("p",{class:"spro-combo-nada spro-combo-falha",role:"alert"},f.mensagem)),z){let ro=d("button",{type:"button",class:"spro-combo-criar spro-combo-de-novo"},q("atualizar",14),d("span",{},"Tentar de novo"));ro.addEventListener("pointerdown",mo=>mo.preventDefault()),ro.addEventListener("click",z),C.append(ro)}}else{T.replaceChildren(...l.map(k));let z=i.trim();l.length||C.append(d("p",{class:"spro-combo-nada"},z?"Nada encontrado.":"Nenhuma op\xE7\xE3o."));let ro=l.length?o.resumo?.(l.length,h,r().length):void 0;ro&&C.append(d("p",{class:"spro-combo-resumo",role:"status"},ro)),l.length<h&&C.append(d("p",{class:"spro-combo-resumo",role:"status"},`Mostrando ${l.length} de ${h}. Digite para refinar.`))}let O=i.trim(),U=r().some(z=>G(z.rotulo)===G(O));if(o.criar&&O&&!U&&f.tipo==="pronto"){let z=d("button",{type:"button",class:"spro-combo-criar"},q("mais",14),d("span",{},o.rotuloCriar?o.rotuloCriar(O):`Criar \u201C${O}\u201D`));z.addEventListener("pointerdown",ro=>ro.preventDefault()),z.addEventListener("click",()=>void x()),C.append(z)}let eo=s.querySelector(".spro-combo-rodape");if(eo){let z=l.filter(ao=>!n.includes(ao.valor)),ro=d("button",{type:"button",class:"spro-combo-acao",disabled:!O||!z.length},`Marcar os filtrados${O&&z.length?` (${z.length})`:""}`);ro.addEventListener("click",()=>{n=[...n,...z.map(ao=>ao.valor)],A(),b(),S()});let mo=d("button",{type:"button",class:"spro-combo-acao spro-combo-limpar",disabled:!n.length},"Limpar");mo.addEventListener("click",()=>{n=[],A(),b(),S()}),eo.replaceChildren(d("span",{class:"spro-combo-total"},n.length?`${n.length} marcado${n.length>1?"s":""}`:""),ro,mo)}w()}let N=()=>u?.posicionar();function $(P){let T=l.length,C=P.target,O=s?[...s.querySelectorAll(".spro-combo-rodape button:not(:disabled), .spro-combo-de-novo")]:[],U=!!C?.closest?.(".spro-combo-rodape, .spro-combo-criar");if(P.key==="Tab"){let z=O.indexOf(C);if(!P.shiftKey&&z<O.length-1)O[z+1]?.focus();else if(P.shiftKey&&z>=0)z>0?O[z-1]?.focus():(s?.querySelector(".spro-combo-busca")??s?.querySelector('[role="listbox"]'))?.focus();else{J(!0);return}P.preventDefault(),P.stopPropagation();return}if(U&&P.key!=="Escape")return;let eo=!s?.querySelector(".spro-combo-busca");if(eo&&P.key===" "){let z=l[c];z&&M(z),P.preventDefault(),P.stopPropagation();return}if(eo&&P.key.length===1&&!P.ctrlKey&&!P.metaKey&&!P.altKey){let z=G(P.key),mo=[...l.keys()].map(ao=>(c+1+ao)%Math.max(1,T)).find(ao=>G(l[ao]?.rotulo??"").startsWith(z));mo!==void 0&&(c=mo,w()),P.preventDefault(),P.stopPropagation();return}switch(P.key){case"ArrowDown":c=T?(c+1)%T:0,w();break;case"ArrowUp":c=T?(c-1+T)%T:0,w();break;case"Home":if(P.target?.classList?.contains("spro-combo-busca")&&i)return;c=0,w();break;case"End":if(P.target?.classList?.contains("spro-combo-busca")&&i)return;c=Math.max(0,T-1),w();break;case"Enter":{let z=l[c];z?M(z):x();break}case"Escape":J(!0);break;case"Backspace":if(!o.multiplo||i||!n.length)return;n=n.slice(0,-1),A(),b(),S();break;default:return}P.preventDefault(),P.stopPropagation()}function oo(P=""){if(s)return;i=P,c=P?0:(()=>{let U=ks(r(),i).findIndex(eo=>eo.valor===n[n.length-1]);return U<0?0:U})();let C=D()?d("input",{type:"text",class:"spro-combo-busca",placeholder:o.dicaBusca??(o.criar?"Buscar ou criar\u2026":"Buscar\u2026"),"aria-label":`Filtrar ${o.rotulo.toLowerCase()}`,"aria-controls":`${e}-lista`,"aria-autocomplete":"list",autocomplete:"off",spellcheck:"false",value:P}):null;if(C&&(C.value=P,C.addEventListener("input",()=>{i=C.value,c=0,S(),N()})),s=d("div",{class:`spro-combo-pop${o.multiplo?" spro-combo-pop-multi":""}`},C?d("div",{class:"spro-combo-cabeca"},q("busca",15),C):null,d("ul",{role:"listbox",id:`${e}-lista`,class:"spro-combo-lista",tabindex:C?void 0:"-1","aria-label":o.rotulo,"aria-multiselectable":o.multiplo?"true":void 0}),d("div",{class:"spro-combo-extras"}),o.multiplo?d("div",{class:"spro-combo-rodape"}):null),s.addEventListener("keydown",$),u=Cs(g,s,{larguraMinima:o.larguraLista??220,alturaMaxima:360,aoFechar:()=>J(!1)}),g.setAttribute("aria-expanded","true"),g.setAttribute("aria-controls",`${e}-lista`),g.classList.add("spro-combo-aberto"),S(),N(),!s)return;(C??s.querySelector('[role="listbox"]'))?.focus?.({preventScroll:!0}),C&&P&&C.setSelectionRange?.(P.length,P.length)}function J(P=!1){s&&(u?.fechar(),u=null,s=null,i="",g.setAttribute("aria-expanded","false"),g.removeAttribute("aria-controls"),g.classList.remove("spro-combo-aberto"),P&&g.focus?.({preventScroll:!0}))}return g.addEventListener("click",()=>s?J(!0):oo()),g.addEventListener("keydown",P=>{s||(P.key==="ArrowDown"||P.key==="ArrowUp"?(P.preventDefault(),oo()):P.key.length===1&&P.key!==" "&&!P.ctrlKey&&!P.metaKey&&!P.altKey&&D()&&(P.preventDefault(),oo(P.key)))}),b(),{el:g,valor:()=>[...n],definir(P,T=!1){n=[...P],b(),S(),T&&A()},atualizar(){b(),S()},definirVazio(P){p=P,b()},definirEstado(P){f=P,b(),S(),N()},abrir:oo,fechar:()=>J(!1)}}var Ls="#tblProcessosRecebidos input[type=checkbox], #tblProcessosGerados input[type=checkbox], #tblProcessosDetalhado input[type=checkbox]",bt=o=>o.getAttribute("value")??o.closest("tr")?.id.replace(/^P/,"")??"";function vt(o){let e=new Set;for(let r of o.querySelectorAll(Ls))r.checked&&bt(r)&&e.add(bt(r));return e}function Is(o,e){let r=new Set(e);for(let t of o.querySelectorAll(Ls)){let a=bt(t);a&&(r.delete(a),!t.disabled&&!!t.checked!==e.has(a)&&t.click())}return[...r]}function rd(o){let e=o.composedPath?.()??[];if(e.length)return e.some(r=>r.id==="spro-grade");for(let r=o.target;r;r=r.parentNode)if(r.id==="spro-grade")return!0;return!1}function Ns(o,e){let r=!1,t=a=>{a&&rd(a)||r||(r=!0,queueMicrotask(()=>{r=!1,e(vt(o))}))};return o.addEventListener("click",t,!0),o.addEventListener("change",t,!0),()=>{o.removeEventListener("click",t,!0),o.removeEventListener("change",t,!0)}}function td(o){return/acaoControleProcessos\(\s*['"][^'"]*['"]\s*,\s*true/.test(o.elemento.getAttribute("onclick")??"")}function Rs(o,e){return td(o)&&e===0?{ok:!1,motivo:"Marque ao menos um processo."}:(o.elemento.click(),{ok:!0})}var ad=o=>o instanceof Error?o.message:String(o);function $s(o){if(o.tipo==="atribuicao")return{...o,para:o.de,de:o.para};let e={tipo:"marcador",id:o.id,protocolo:o.protocolo};return o.adicionar&&(e.remover=o.adicionar),o.remover&&(e.adicionar=o.remover,o.texto&&(e.texto=o.texto)),e}async function nd(o,e){try{if(o.tipo==="atribuicao")return await e.atribuir(o.protocolo,o.para),{ok:!0,desfazer:$s(o)};if(o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,...o.texto?{texto:o.texto}:{}}),o.remover)try{await e.marcador(o.protocolo,{marcador:o.remover,remover:!0})}catch(r){throw o.adicionar&&await e.marcador(o.protocolo,{marcador:o.adicionar,remover:!0}).catch(()=>{}),r}return{ok:!0,desfazer:$s(o)}}catch(r){return{ok:!1,erro:ad(r)}}}function Ts(o){let e=Promise.resolve();return{mover(r){let t=e.then(()=>nd(r,o));return e=t.catch(()=>{}),t}}}var sd={resp:"resp",responsavel:"resp",atribuido:"resp",atribuicao:"resp",tipo:"tipo",marcador:"marcador",marcadores:"marcador",marc:"marcador",espec:"espec",especificacao:"espec",anot:"anot",anotacao:"anot",nota:"anot",prazo:"prazo",caixa:"caixa",idade:"caixa",novo:"novo",sigilo:"sigilo",sigiloso:"sigilo",grupo:"grupo",retorno:"retorno",protocolo:"protocolo",proc:"protocolo",processo:"protocolo",parado:"parado",mov:"parado",prio:"prio",prioridade:"prio",interessado:"interessado",interessados:"interessado"};function yt(o){let e=[],r="",t=!1;for(let a of o)a==='"'?(t=!t,r+=a):/\s/.test(a)&&!t?(r&&e.push(r),r=""):r+=a;return r&&e.push(r),e}var id=o=>o.replace(/^"|"$/g,"");function Et(o){let e=[],r=[];for(let t of yt(o)){let a=t,n=!1;a.startsWith("-")&&a.length>1&&(n=!0,a=a.slice(1));let s,i=/^([a-zA-Z\u00C0-\u017F]+):(.*)$/.exec(a);if(i){let p=sd[G(i[1])];p&&(s=p,a=i[2])}let c="=";s&&/^[<>]/.test(a)&&(c=a[0],a=a.slice(1));let l=G(id(a));if(!l&&!s)continue;let u={...s?{campo:s}:{},valor:l,original:t,negado:n,comparador:c};e.push(u),r.push({texto:t,termo:u})}return{termos:e,tokens:r}}var cd=o=>G([o.protocolo,o.protocolo.replace(/\D/g,""),o.tipo,o.especificacao,o.atribuicao?.sigla,o.atribuicao?.nome,...o.marcadores.flatMap(e=>[e.nome,e.texto]),o.anotacao?.texto,o.prazo?.texto,o.prioridade,o.interessados,o.observacao].filter(Boolean).join(" ")),Do=(o,e)=>G(o??"").includes(e),zs=/^(s|sim|1|true|yes)$/;function xt(o){let e=/^(\d+)\s*(d|dia|dias)?$/.exec(o);return e?Number(e[1]):null}function At(o,e,r){return o===null?!1:e==="<"?o<r:e===">"?o>r:o===r}function ld(o,e,r){let t=go(o,r),a=e.valor;if(a==="sem"||a==="nenhum"||a==="nao")return!o.prazo;if(a==="com"||a==="sim")return!!o.prazo;if(!t)return!1;if(a==="atrasado"||a==="atrasados"||a==="vencido")return t.situacao==="atrasado";if(a==="hoje")return t.situacao==="hoje";if(a==="concluido"||a==="concluidos")return t.situacao==="concluido";if(a==="semana"){let s=xe(o,r);return s!==null&&s>=0&&s<=7}let n=xt(a);return n!==null?At(xe(o,r),e.comparador==="="?"<":e.comparador,n):Do(o.prazo?.texto,a)}function dd(o,e,r){let t=e.valor;switch(e.campo){case"resp":return t==="sem"||t==="ninguem"?!o.atribuicao:t==="eu"?!!r.eu&&G(o.atribuicao?.sigla??"")===G(r.eu):Do(o.atribuicao?.sigla,t)||Do(o.atribuicao?.nome,t);case"tipo":return Do(o.tipo,t);case"marcador":return t==="sem"||t==="nenhum"?o.marcadores.length===0:t==="com"?o.marcadores.length>0:o.marcadores.some(a=>Do(a.nome,t)||Do(a.texto,t));case"espec":return Do(o.especificacao,t);case"anot":return t==="sem"||t==="nao"?!o.anotacao:t==="com"||t==="sim"?!!o.anotacao:t==="prioridade"||t==="prioritaria"?!!o.anotacao?.prioridade:Do(o.anotacao?.texto,t);case"prazo":return ld(o,e,r);case"caixa":{let a=xt(t);return a===null?!1:At(So(o,r),e.comparador==="="?">":e.comparador,a)}case"novo":return t==="visita"?Pn(o,r):zs.test(t)?o.naoVisualizado:t==="nao"?!o.naoVisualizado:!1;case"sigilo":return zs.test(t)?o.sigiloso:!o.sigiloso;case"grupo":return t.startsWith("rec")?o.grupo==="recebidos":t.startsWith("ger")?o.grupo==="gerados":!1;case"retorno":return t==="sem"||t==="nao"?o.retornos.length===0:t==="atrasado"?o.retornos.some(a=>a.atrasado):t==="aguardando"?o.retornos.some(a=>a.tipo==="aguardando"):t==="programado"?o.retornos.some(a=>a.tipo==="programado"):o.retornos.length>0;case"parado":{let a=xt(t);return a===null?!1:At($o(o,r),e.comparador==="="?">":e.comparador,a)}case"prio":return Do(o.prioridade,t);case"interessado":return Do(o.interessados,t);case"protocolo":return G(o.protocolo).includes(t)||o.protocolo.replace(/\D/g,"").includes(t.replace(/\D/g,"")||"\0");default:return!0}}function ud(o,e,r){if(!o.termos.length)return!0;let t;for(let a of o.termos){let n;if(a.campo?n=dd(e,a,r):(t??=cd(e),n=t.includes(a.valor)),a.negado?n:!n)return!1}return!0}var _s=(o,e,r)=>{let t=Et(e);return t.termos.length?o.filter(a=>ud(t,a,r)):o};function ur(o,e){return yt(o).filter(r=>r!==e).join(" ")}function qs(o,e,r){let t=/\s/.test(r)?`"${r}"`:r,a=`${e}:${t}`,n=yt(o);return n.includes(a)?o:[...n,a].join(" ")}var pd=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0});function pr(o,e){let r=new Map;for(let t of o)for(let a of e(t)){let n=r.get(a.valor)??{valor:a.valor,rotulo:a.rotulo,n:0};n.n+=1,r.set(a.valor,n)}return[...r.values()].sort((t,a)=>a.n-t.n||pd.compare(t.rotulo,a.rotulo))}function Pt(o,e){let r=pr(o,t=>{let a=Ae(t,e),n=re.find(i=>i[0]===a)[1],s=a==="atrasado"?"atrasado":a==="hoje"?"hoje":a==="semana"?"semana":a==="sem"?"sem":a==="concluido"?"concluido":"";return s?[{valor:s,rotulo:n}]:[]});return{responsaveis:pr(o,t=>t.atribuicao?[{valor:t.atribuicao.sigla,rotulo:`${t.atribuicao.nome} (${t.atribuicao.sigla})`}]:[{valor:"sem",rotulo:"Sem respons\xE1vel"}]),tipos:pr(o,t=>t.tipo?[{valor:t.tipo,rotulo:t.tipo}]:[]),marcadores:pr(o,t=>t.marcadores.length?t.marcadores.map(a=>({valor:a.nome,rotulo:a.nome})):[{valor:"sem",rotulo:"Sem marcador"}]),prazos:r}}function Hs(o,e,r){let t=[];for(let a of o){let n=r&&e.has(a.chave);if(r&&t.push({tipo:"grupo",grupo:a,recolhido:n}),!n)for(let s of a.itens)t.push({tipo:"processo",processo:s,grupo:a.chave})}return t}var St=new Intl.Collator("pt-BR",{numeric:!0,sensitivity:"base"});function Vs(o){let e=/(\d+)\/(\d{4})-\d+\s*$/.exec(o);if(!e)return null;let r=/(\d+)\s*$/.exec(e[1].split(/[.-]/).pop()??"")?.[1]??e[1];return[Number(e[2]),Number(r)]}function md(o,e){let r=Vs(o),t=Vs(e);return r&&t&&(r[0]-t[0]||r[1]-t[1])||St.compare(o,e)}function Fs(o,e,r){switch(e){case"tipo":return o.tipo||null;case"responsavel":return o.atribuicao?.sigla??null;case"marcador":return o.marcadores[0]?.nome??null;case"prazo":{let t=go(o,r);return t?t.ordem:null}case"caixa":return So(o,r);case"parado":return $o(o,r);case"novo":return o.naoVisualizado?0:1}}function fd(o,e){return(r,t)=>{for(let a of o){let n;if(a.campo==="protocolo")n=md(r.protocolo,t.protocolo),a.decrescente&&(n=-n);else{let s=Fs(r,a.campo,e),i=Fs(t,a.campo,e);if(s===null&&i===null)continue;if(s===null)return 1;if(i===null)return-1;n=typeof s=="number"&&typeof i=="number"?s-i:St.compare(String(s),String(i)),a.decrescente&&(n=-n)}if(n)return n}return 0}}function js(o,e,r){return e.length?[...o].sort(fd(e,r)):o}function Gs(o,e,r){let t=o.findIndex(s=>s.campo===e),a=t<0?{campo:e,decrescente:!1}:o[t].decrescente?null:{campo:e,decrescente:!0};if(!r)return a?[a]:[];if(t<0)return[...o,a];let n=[...o];return a?n[t]=a:n.splice(t,1),n}function Us(o,e){let r=s=>s.trim().toLowerCase(),t=new Map;for(let s of e)s.nome.trim()&&!t.has(r(s.nome))&&t.set(r(s.nome),{nome:s.nome.trim(),texto:s.texto.trim().slice(0,250)});let a=new Map(o.map(s=>[r(s.nome),s])),n=[];for(let s of o)t.has(r(s.nome))||n.push({tipo:"remover",nome:s.nome});for(let[s,i]of t)a.has(s)||n.push({tipo:"adicionar",nome:i.nome,texto:i.texto});for(let[s,i]of t){let c=a.get(s);c&&c.texto.trim()!==i.texto&&n.push({tipo:"texto",nome:c.nome,texto:i.texto})}return n}function Bs(o,e,r=()=>""){let t=[...o.marcadores];for(let a of e)a.tipo==="remover"?t=t.filter(n=>n.nome!==a.nome):a.tipo==="adicionar"?t.push({nome:a.nome,cor:r(a.nome),texto:a.texto}):t=t.map(n=>n.nome===a.nome?{...n,texto:a.texto}:n);return{...o,marcadores:t}}function mr(o){return o.replace(/\r\n?/g,`
`).trim().slice(0,500)}function fr(o,e,r,t=""){let a=mr(e);if(!a){let{anotacao:n,...s}=o;return s}return{...o,anotacao:{texto:a,autor:o.anotacao?.autor??t,prioridade:r}}}function Qs(o,e){if(!e){let{atribuicao:r,...t}=o;return t}return{...o,atribuicao:e}}function gr(o,e,r,t,a){let n=new Set([o.id]);if(t)for(let s of e)n.add(s);return r.filter(s=>n.has(s.id)&&a(s))}function wt(o,e){let r=new Set(e.marcadores.map(t=>t.nome.trim().toLowerCase()));return o.filter(t=>{let a=r.has(t.nome.trim().toLowerCase());return t.tipo==="adicionar"?!a:a})}var hr=new Intl.Collator("pt-BR",{sensitivity:"base",numeric:!0}),vo="sem";function Xs(o,e,r,t={}){let a=new Map,n=(i,c,l,u,p)=>{let f=a.get(i);return f||(f={chave:i,titulo:c,itens:[],aceitaSoltar:l,excedeu:!1,...u?{motivoSomenteLeitura:u}:{},...p?{tom:p}:{}},a.set(i,f)),f};if(e.colunas==="marcador"){if(e.colunasVazias){n(vo,"Sem marcador",!0);for(let i of[...t.marcadores??[]].sort(hr.compare))n(`m:${i}`,i,!0)}for(let i of o){let c=ye(i);c?n(`m:${c.nome}`,c.nome,!0).itens.push(i):n(vo,"Sem marcador",!0).itens.push(i)}}else if(e.colunas==="responsavel"){n(vo,"Sem respons\xE1vel",!0);for(let i of t.responsaveis??[])n(`u:${i.sigla}`,`${i.nome} (${i.sigla})`,!0);for(let i of o)i.atribuicao?n(`u:${i.atribuicao.sigla}`,`${i.atribuicao.nome} (${i.atribuicao.sigla})`,!0).itens.push(i):n(vo,"Sem respons\xE1vel",!0).itens.push(i)}else if(e.colunas==="prazo"){for(let[i,c,l]of re)i!=="desde"&&n(i,c,!1,"O prazo \xE9 definido pelo bot\xE3o de prazo, n\xE3o arrastando.",l);for(let i of o){let c=Ae(i,r);n(c==="desde"?"sem":c,"",!1).itens.push(i)}}else for(let i of o)n(`t:${i.tipo}`,i.tipo||"Sem tipo",!1,"O tipo do processo n\xE3o muda arrastando.").itens.push(i);let s=[...a.values()];if(e.colunas==="prazo"&&(s=s.filter(i=>i.itens.length||i.titulo)),e.colunas==="marcador"?(e.colunasVazias||(s=s.filter(i=>i.itens.length>0)),s.sort((i,c)=>{let l=c.itens.length-i.itens.length;return l!==0?l:i.chave===vo?1:c.chave===vo?-1:hr.compare(i.titulo,c.titulo)})):e.colunas==="responsavel"?s.sort((i,c)=>i.chave===vo?-1:c.chave===vo?1:hr.compare(i.titulo,c.titulo)):e.colunas==="tipo"&&s.sort((i,c)=>hr.compare(i.titulo,c.titulo)),e.ordemColunas?.length){let i=new Map(e.ordemColunas.map((c,l)=>[c,l]));s.sort((c,l)=>{let u=i.get(c.chave),p=i.get(l.chave);return u!==void 0&&p!==void 0?u-p:u!==void 0?-1:p!==void 0?1:0})}if(e.limite>0)for(let i of s)i.excedeu=i.itens.length>e.limite;return s}function Js(o,e,r){if(e===r)return[...o];let t=o.indexOf(e),a=o.indexOf(r);if(t<0||a<0)return[...o];let n=[...o];return n.splice(t,1),n.splice(a,0,e),n}var br=o=>o.slice(o.indexOf(":")+1);function Ks(o,e,r,t){if(r===t)return{ok:!1,motivo:"Mesma coluna."};if(o==="marcador"){let a=r===vo?void 0:br(r),n=t===vo?void 0:br(t);if(a&&!e.marcadores.some(l=>l.nome===a))return{ok:!1,motivo:"O processo j\xE1 n\xE3o tem esse marcador."};let s=n?e.marcadores.some(l=>l.nome===n):!1,i=a?e.marcadores.find(l=>l.nome===a)?.texto:void 0,c={tipo:"marcador",id:e.id,protocolo:e.protocolo};return a&&(c.remover=a),n&&!s&&(c.adicionar=n,i&&(c.texto=i)),!c.remover&&!c.adicionar?{ok:!1,motivo:"Nada a mudar."}:{ok:!0,movimento:c}}return o==="responsavel"?{ok:!0,movimento:{tipo:"atribuicao",id:e.id,protocolo:e.protocolo,para:t===vo?null:br(t),de:r===vo?null:br(r)}}:{ok:!1,motivo:"Esta divis\xE3o do quadro \xE9 s\xF3 de leitura."}}function Dt(o,e,r={}){if(e.tipo==="atribuicao"){if(e.para===null){let{atribuicao:a,...n}=o;return n}return{...o,atribuicao:{sigla:e.para,nome:r[e.para]??e.para}}}let t=o.marcadores;return e.remover&&(t=t.filter(a=>a.nome!==e.remover)),e.adicionar&&(t=[...t,{nome:e.adicionar,cor:"",texto:e.texto??"",dataHora:Date.now()}]),{...o,marcadores:t}}function _o(o,e){let r=o.ownerDocument??document;for(let n of Array.from(o.querySelectorAll("dialog.spro-dialogo-grade")))n.remove();let t=d("dialog",{class:`spro-dialogo spro-dialogo-grade${e.largo?" spro-dialogo-largo":""}`,"aria-label":e.titulo}),a=()=>{t.open?t.close():t.remove()};return t.append(d("header",{},e.icone?d("span",{class:"spro-dialogo-icone","aria-hidden":"true"},q(e.icone,18)):null,d("h2",{},e.titulo,e.subtitulo?d("small",{class:"spro-dialogo-sub"},e.subtitulo):null),d("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:a},q("fechar",16))),d("div",{class:"spro-dialogo-corpo"},e.conteudo)),t.addEventListener("close",()=>{t.remove(),e.aoFechar?.()}),o.append(t),typeof t.showModal=="function"?t.showModal():t.setAttribute("open",""),t.querySelector(".spro-combo, textarea, input:not([type=checkbox])")?.focus({preventScroll:!0}),{fechar:a,dlg:t}}var gd=["autuacao","recebimento","envio","unidadeEnvio"],De=o=>gd.includes(o);function hd(o){let e=Math.floor(o/6e4);return e<1?"agora h\xE1 pouco":e<60?`h\xE1 ${e} min`:`h\xE1 ${Math.floor(e/60)} h`}var we=(o,e,r)=>`${o} ${o===1?e:r}`;function Ws(o){let e={},r=null,t=!1,a=!1,n,s=d("div",{class:"spro-andamento",hidden:!0,role:"status","aria-live":"polite"}),i=()=>o.processos().filter(x=>!!x.link&&!x.sigiloso&&!x.naoVisualizado),c=()=>Object.values(e).filter(x=>ve(x,o.agora())),l=()=>i().filter(x=>!e[x.id]||!ve(e[x.id],o.agora())),u=()=>{let x=o.processos();return{naoVistos:x.filter(k=>k.naoVisualizado&&!k.sigiloso).length,sigilosos:x.filter(k=>k.sigiloso).length,semLink:x.filter(k=>!k.link&&!k.sigiloso&&!k.naoVisualizado).length}};async function p(){try{e=await o.armazem.lerAndamentos(o.agora())}catch{e={}}o.aoMudar()}function f(x,k){return new Promise(w=>{let S=!1,N=u(),$=[];N.naoVistos&&$.push(`${we(N.naoVistos,"processo ainda n\xE3o visualizado","processos ainda n\xE3o visualizados")} nesta unidade (abrir o andamento o marcaria como visualizado ou recebido em seu nome)`),N.sigilosos&&$.push(`${we(N.sigilosos,"processo sigiloso","processos sigilosos")}`);let oo=d("button",{type:"button",class:"spro-botao primario",onclick:()=>{S=!0,w(!0),P.fechar()}},q("busca",15),"Consultar andamento"),J=d("div",{class:"spro-confirma-andamento"},d("p",{},"Para agrupar por data ou por unidade de envio, o SEI Pro precisa ",d("strong",{},"abrir o andamento de cada processo, um por um")," no SEI. A consulta \xE9 s\xF3 de leitura, mas faz v\xE1rias requisi\xE7\xF5es por processo e pode levar alguns minutos."),d("p",{},d("strong",{},`Ser\xE3o consultados ${we(x,"processo","processos")}.`),k?` Outros ${k} j\xE1 est\xE3o guardados e ficam como est\xE3o.`:""),$.length?d("div",{},d("p",{},"Ficam de fora:"),d("ul",{},...$.map(T=>d("li",{},T)))):null,d("p",{class:"spro-suave"},"O resultado fica guardado neste navegador por 24 horas: ao recarregar a p\xE1gina, ele reaparece sem nova consulta. Voc\xEA pode cancelar a consulta a qualquer momento."),d("div",{class:"spro-dialogo-rodape"},oo)),P=_o(o.sombra,{titulo:"Consultar o andamento dos processos",icone:"alerta",conteudo:J,aoFechar:()=>w(S)})})}function h(){if(o.semDebounce)return o.aoMudar();n||(n=setTimeout(()=>{n=void 0,t||o.aoMudar()},400))}async function g(){try{await o.armazem.gravarAndamentos(e)}catch{}}async function A(x){if(r||!x.length||t)return;let k=new AbortController;r={ctl:k,progresso:{feitos:0,total:x.length,semDados:0}},M();let w=0,S=await Je({alvos:x,sinal:k.signal,simultaneas:o.simultaneas,pausaMs:o.pausaMs,esperar:o.esperar,consultar:(N,$)=>o.consultar(N,$),aoResolver:(N,$,oo,J)=>{r&&(r.progresso=oo),J||(e[N.id]={...$??{},consultadoEm:o.agora()}),w+=1,w>=10&&(w=0,g()),M(),h()}});r=null,await g(),clearTimeout(n),n=void 0,!t&&(o.aoMudar(),S.motivo==="sessao"?o.aviso("A sess\xE3o do SEI expirou: a consulta parou. O que j\xE1 foi lido ficou guardado."):S.motivo==="erros"?o.aviso("O SEI parou de responder: a consulta foi interrompida. O que j\xE1 foi lido ficou guardado."):S.motivo==="concluida"&&o.aviso(`Andamento consultado: ${we(S.progresso.feitos-S.progresso.semDados,"processo","processos")} com dados${S.progresso.semDados?`, ${S.progresso.semDados} sem informa\xE7\xE3o`:""}.`))}async function b(x){if(r)return!0;let k=x==="todos"?i():l();if(!k.length)return o.aviso(x==="todos"?"Nenhum processo eleg\xEDvel para consultar.":"Todos os processos j\xE1 t\xEAm o andamento guardado."),!1;let w=x==="todos"?0:i().length-k.length;return await f(k.length,w)?(A(k),!0):!1}async function D(){return r||!l().length?!0:await b("novo")||c().length>0}function M(){if(s.hidden=!a||t,s.hidden)return;if(r){let{feitos:N,total:$}=r.progresso;s.replaceChildren(d("span",{},`Consultando o andamento dos processos\u2026 ${N} de ${$}`),d("progress",{max:String($),value:String(N),"aria-label":"Progresso da consulta"}),d("button",{type:"button",class:"spro-link",onclick:()=>r?.ctl.abort()},"Cancelar"));return}let x=c();if(!x.length){s.replaceChildren(d("span",{},'O andamento dos processos ainda n\xE3o foi consultado, por isso todos aparecem em "Sem informa\xE7\xE3o".'),d("button",{type:"button",class:"spro-link",onclick:()=>void b("novo")},"Consultar agora"));return}let k=Math.min(...x.map(N=>N.consultadoEm)),w=k+Zr,S=l().length;s.replaceChildren(d("span",{},`Andamento consultado ${hd(o.agora()-k)} (guardado at\xE9 ${new Date(w).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})})`,S?` \xB7 ${we(S,"processo ainda sem consulta","processos ainda sem consulta")}`:""),d("button",{type:"button",class:"spro-link",onclick:()=>void b("todos")},q("atualizar",13)," Atualizar"))}return{faixa:s,carregar:p,dados:()=>e,definirAtivo(x){a=x,M()},atualizarFaixa:M,aoEscolherAgrupamento:D,pedir:b,emAndamento:()=>!!r,fechar(){t=!0,r?.ctl.abort(),clearTimeout(n)}}}var Qo=(o,e,r)=>`${o} ${o===1?e:r}`;function Zs(o){return o.sigiloso?"sigiloso":o.naoVisualizado?"naoVisualizado":o.link?null:"semLink"}function Ys(o){let e=null,r=!1,t=!1,a=d("div",{class:"spro-andamento spro-relatorio",hidden:!0,role:"status","aria-live":"polite"});function n(){if(a.hidden=!e||t,!e||t)return;let{feitos:c,total:l}=e.progresso;a.replaceChildren(d("span",{},`Gerando o relat\xF3rio da unidade\u2026 ${c} de ${l}`),d("progress",{max:String(l),value:String(c),"aria-label":"Progresso do relat\xF3rio"}),d("button",{type:"button",class:"spro-link",onclick:()=>e?.ctl.abort()},"Cancelar"))}function s(c,l){return new Promise(u=>{let p=!1,f=w=>c.filter(S=>Zs(S)===w).length,h=f("naoVisualizado"),g=f("sigiloso"),A=f("semLink"),b=[];h&&b.push(`${Qo(h,"processo ainda n\xE3o visualizado","processos ainda n\xE3o visualizados")} (consultar o marcaria como visualizado ou recebido em seu nome)`),g&&b.push(Qo(g,"processo sigiloso","processos sigilosos")),A&&b.push(Qo(A,"processo sem acesso pela lista","processos sem acesso pela lista"));let D=c.length-h-g-A,M=d("button",{type:"button",class:"spro-botao primario",onclick:()=>{p=!0,u(!0),k.fechar()}},q("planilha",15),"Gerar relat\xF3rio"),x=d("div",{class:"spro-confirma-andamento"},d("p",{},`A planilha traz os ${Qo(c.length,"processo aberto","processos abertos")} na unidade ${o.unidade}, sem o filtro da tela, com n\xFAmero, tipo, especifica\xE7\xE3o, data de cria\xE7\xE3o e h\xE1 quantos dias cada um est\xE1 aberto aqui sem interrup\xE7\xE3o.`),d("p",{},"Para as datas, o SEI Pro precisa ",d("strong",{},"abrir o andamento de cada processo, um por um"),". A consulta \xE9 s\xF3 de leitura e pode levar alguns minutos."),d("p",{},d("strong",{},`Ser\xE3o consultados ${Qo(D,"processo","processos")}.`)),b.length?d("div",{},d("p",{},"Entram na planilha sem as datas:"),d("ul",{},...b.map(w=>d("li",{},w)))):null,l>0?d("p",{},d("strong",{},`Aten\xE7\xE3o: ${Qo(l,"processo n\xE3o foi carregado","processos n\xE3o foram carregados")} da lista do SEI e n\xE3o entra no relat\xF3rio.`)," Recarregue a p\xE1gina para tentar de novo."):null,d("p",{class:"spro-suave"},"Deixe esta aba aberta at\xE9 o arquivo ser baixado. Voc\xEA pode cancelar a qualquer momento."),d("div",{class:"spro-dialogo-rodape"},M)),k=_o(o.sombra,{titulo:"Relat\xF3rio da unidade",icone:"planilha",conteudo:x,aoFechar:()=>u(p)})})}async function i(c){let l=new Map,u=[];for(let w of c){let S=Zs(w);S?l.set(w.id,{situacao:S}):u.push(w)}let p=new AbortController;e={ctl:p,progresso:{feitos:0,total:u.length,semDados:0}},n();let f=await Je({alvos:u,sinal:p.signal,simultaneas:o.simultaneas,pausaMs:o.pausaMs,consultar:(w,S)=>o.consultar(w,S),aoResolver:(w,S,N,$)=>{e&&(e.progresso=N),l.set(w.id,S?{situacao:"consultado",dados:S}:{situacao:$?"falhou":"semHistorico"}),n()}});if(e=null,n(),t)return;if(f.motivo==="cancelada")return o.aviso("Relat\xF3rio cancelado: nenhum arquivo foi gerado.");let h=o.agora(),g=_n(c,l,{unidade:o.unidade,urlBase:o.urlBase,geradoEm:new Date(h).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"}).replace(",","")}),A=qn(o.unidade,h),b=dr(g),D=()=>o.baixar(A,b,"text/csv;charset=utf-8");D();let M=c.filter(w=>l.get(w.id)?.dados?.desde===void 0).length,x=`${Qo(c.length,"processo","processos")}${M?`, ${M} sem a contagem de dias (veja a coluna Observa\xE7\xE3o)`:""}.`,k=f.motivo==="sessao"?"A sess\xE3o do SEI expirou e o relat\xF3rio saiu incompleto: ":f.motivo==="erros"?"O SEI parou de responder e o relat\xF3rio saiu incompleto: ":"Relat\xF3rio gerado: ";o.aviso(k+x,{rotulo:"Baixar de novo",fazer:D})}return{faixa:a,async pedir(){if(t||r)return;if(e)return o.aviso("O relat\xF3rio j\xE1 est\xE1 sendo gerado.");let{carregando:c,faltam:l}=o.carga();if(c)return o.aviso("A lista ainda est\xE1 carregando todas as p\xE1ginas. Tente de novo em instantes.");let u=o.processos();if(!u.length)return o.aviso("N\xE3o h\xE1 processos abertos na unidade.");r=!0;let p=await s(u,l);r=!1,p&&!t&&await i(u)},emAndamento:()=>!!e,fechar(){t=!0,e?.ctl.abort()}}}var bd=[[/azul_marinho|marinho/,"#1d3557"],[/azul_claro|ciano|celeste/,"#2a9fd6"],[/azul/,"#2563c9"],[/verde_escuro/,"#166534"],[/verde|lima/,"#2e9e4f"],[/amarelo/,"#e0b000"],[/laranja/,"#ee7d11"],[/vermelho/,"#d1352b"],[/rosa|magenta/,"#d6409f"],[/roxo|violeta|lilas/,"#7048c6"],[/marrom/,"#8a5a3c"],[/preto/,"#222831"],[/branco/,"#ffffff"],[/cinza/,"#7b838c"]];function Xo(o){let e=o.toLowerCase();return bd.find(([r])=>r.test(e))?.[1]??"#8b939c"}var vd="http://www.w3.org/2000/svg";function Jo(o,e,r=document){let t=r.createElementNS(vd,o);for(let[a,n]of Object.entries(e))t.setAttribute(a,n);return t}function xd(){let o=Jo("svg",{viewBox:"0 0 24 24",width:"17",height:"17","aria-hidden":"true",focusable:"false"});return o.append(Jo("path",{d:"M12 3L2.2 20h19.6L12 3z",fill:"#facc15",stroke:"#9ca3af","stroke-width":"1.4","stroke-linejoin":"round"}),Jo("path",{d:"M12 9.2v5.2",stroke:"#111827","stroke-width":"2.1","stroke-linecap":"round"}),Jo("circle",{cx:"12",cy:"17.3",r:"1.2",fill:"#111827"})),o}function Ad(o){let e=Xo(o),r=e==="#ffffff"||e==="#e0b000",t=Jo("svg",{viewBox:"0 0 24 24",width:"16",height:"16","aria-hidden":"true",focusable:"false"});return t.append(Jo("path",{d:"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z",fill:e,stroke:r?"#9ca3af":"none","stroke-width":r?"1.5":"0","stroke-linejoin":"round"}),Jo("circle",{cx:"7.2",cy:"7.2",r:"1.7",fill:r?"#9ca3af":"#ffffff"})),t}var Mt="application/x-spro-cartao",vr="application/x-spro-coluna";function yd(o,e){if(!o.anotacao?.texto?.trim())return null;let t=!o.sigiloso&&!!e.aoEditarAnotacao,n=Io(o.anotacao.texto).map((c,l)=>{if(c.marca===null)return d("div",{class:"spro-anot-linha"},c.texto||"\xA0");let u=d("button",{type:"button",role:"checkbox",class:`spro-anot-check${c.marca?" spro-anot-check-on":""}`,"aria-checked":String(c.marca),"aria-label":c.marca?`Desmarcar ${c.texto}`:`Marcar ${c.texto}`,title:c.marca?"Desmarcar tarefa":"Marcar tarefa como conclu\xEDda",draggable:"false",onmousedown:p=>p.stopPropagation(),onclick:p=>{p.preventDefault(),p.stopPropagation(),e.aoAlternarTarefa?.(o.id,l)}},c.marca?"\u2713":"");return d("div",{class:`spro-anot-linha spro-anot-tarefa${c.marca?" spro-anot-feita":""}`},u,d("span",{class:"spro-anot-txt"},c.texto))}),s=[o.anotacao?.autor?`\xDAltima edi\xE7\xE3o: ${o.anotacao.autor}`:"",t?"Clique para editar a anota\xE7\xE3o":""].filter(Boolean).join(`
`);return d("div",{class:`spro-cartao-anotacao${o.anotacao?.prioridade?" spro-cartao-anotacao-prio":""}${t?" spro-cartao-anotacao-editavel":""}`,title:s||void 0,...t?{onclick:c=>{c.stopPropagation(),e.aoEditarAnotacao?.(o.id)}}:{}},...n)}function Ed(o,e,r){let t=[];if(o.documentoNovo){let n=o.documentoNovoDica||"Um documento foi inclu\xEDdo ou assinado neste processo";t.push(d("span",{class:"spro-cartao-excl",title:n,"aria-label":n},xd()))}let a=r.cfg.colunas==="marcador"?o.marcadores.filter(n=>`m:${n.nome}`!==e):o.marcadores;for(let n of a){let s=n.texto?`${n.nome}
${n.texto}`:n.nome;t.push(d("span",{class:"spro-cartao-marc-ic",title:s,"aria-label":s},Ad(n.cor)))}return t.length?d("div",{class:"spro-cartao-sinais"},...t):null}function Pd(o,e,r){let t=go(o,r.ctx),a=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${o.protocolo}`});a.checked=r.selecionados.has(o.id),a.addEventListener("change",()=>r.aoSelecionar(o.id,a.checked));let n=t?"Editar o prazo":"Definir um prazo",s=r.aoAbrirPrazo?d("button",{type:"button",class:"spro-prazo-b",title:t?`${t.dica}

${n}`:n,"aria-label":n,onclick:p=>{p.preventDefault(),p.stopPropagation(),r.aoAbrirPrazo?.(o.id)}},t?d("span",{class:`spro-prazo spro-prazo-${t.situacao}`},t.texto):d("span",{class:"spro-prazo-vazio"},"definir")):t?d("span",{class:`spro-prazo spro-prazo-${t.situacao}`,title:t.dica},t.texto):null,i=yd(o,r),c=Ed(o,e,r),l=!i&&!o.sigiloso&&r.aoEditarAnotacao?d("button",{type:"button",class:"spro-anot-vazia",title:"Adicionar anota\xE7\xE3o","aria-label":"Adicionar anota\xE7\xE3o",onclick:p=>{p.preventDefault(),p.stopPropagation(),r.aoEditarAnotacao?.(o.id)}},"+ anota\xE7\xE3o"):null,u=d("div",{class:`spro-cartao${a.checked?" spro-sel":""}`,draggable:"true","data-id":o.id,"data-de":e},d("div",{class:"spro-cartao-topo"},a,d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",draggable:"false"},o.protocolo)),o.tipo?d("div",{class:"spro-cartao-tipo"},o.tipo):null,o.especificacao?d("div",{class:"spro-cartao-espec",title:o.especificacao},o.especificacao):null,i,c,d("div",{class:"spro-cartao-rodape"},d("div",{class:"spro-cartao-acoes"},s,l),o.atribuicao?d("span",{class:"spro-avatar",title:o.atribuicao.nome},o.atribuicao.sigla.slice(0,2).toUpperCase()):null));return u.addEventListener("dragstart",p=>{p.stopPropagation(),p.dataTransfer?.setData(Mt,JSON.stringify({id:o.id,de:e})),p.dataTransfer?.setData("text/plain",o.protocolo),p.dataTransfer&&(p.dataTransfer.effectAllowed="move"),u.classList.add("spro-arrastando")}),u.addEventListener("dragend",()=>u.classList.remove("spro-arrastando")),u}function Sd(o,e,r){let t=r.cfg.colunasRecolhidas?.includes(o.chave)??!1,a=d("div",{class:"spro-col-corpo"},...o.itens.map(u=>Pd(u,o.chave,r)));o.itens.length||a.append(d("div",{class:"spro-col-vazia"},o.aceitaSoltar?"Solte aqui":"Vazia"));let n=r.cfg.limite,s=!!r.aoReordenarColuna,i=r.aoAlternarColuna?d("button",{type:"button",class:"spro-col-recolher","aria-expanded":String(!t),"aria-label":t?`Expandir coluna ${o.titulo}`:`Recolher coluna ${o.titulo}`,title:t?"Expandir coluna":"Recolher coluna",draggable:"false",onmousedown:u=>u.stopPropagation(),onclick:u=>{u.preventDefault(),u.stopPropagation(),r.aoAlternarColuna?.(o.chave)}},t?"+":"\u2212"):null,c=d("div",{class:`spro-col-topo${s?" spro-col-arrastavel":""}`,...s?{draggable:"true",title:"Arraste para reordenar a coluna"}:{}},s?d("span",{class:"spro-col-alca","aria-hidden":"true"},"\u22EE\u22EE"):null,d("span",{class:"spro-col-titulo",title:o.titulo},o.titulo),d("span",{class:`spro-col-n${o.excedeu?" spro-excedeu":""}`,title:o.excedeu?`Passou do limite de ${n}`:void 0},n>0?`${o.itens.length}/${n}`:String(o.itens.length)),i,o.aceitaSoltar?null:d("span",{class:"spro-col-trava",title:o.motivoSomenteLeitura},ho("bloquear",13))),l=d("section",{class:`spro-col${o.tom?` spro-tom-${o.tom}`:""}${o.excedeu?" spro-col-cheia":""}${t?" spro-col-recolhida":""}`,"data-chave":o.chave},c,a);return s&&(c.addEventListener("dragstart",u=>{u.stopPropagation(),u.dataTransfer?.setData(vr,o.chave),u.dataTransfer?.setData("text/plain",o.titulo),u.dataTransfer&&(u.dataTransfer.effectAllowed="move"),l.classList.add("spro-col-arrastando")}),c.addEventListener("dragend",()=>l.classList.remove("spro-col-arrastando"))),l.addEventListener("dragover",u=>{if(s&&u.dataTransfer?.types.includes(vr)){u.preventDefault(),l.classList.add("spro-col-alvo");return}u.dataTransfer?.types.includes(Mt)&&o.aceitaSoltar&&(u.preventDefault(),l.classList.add("spro-alvo"))}),l.addEventListener("dragleave",()=>{l.classList.remove("spro-alvo"),l.classList.remove("spro-col-alvo")}),l.addEventListener("drop",u=>{if(l.classList.remove("spro-alvo"),l.classList.remove("spro-col-alvo"),s&&u.dataTransfer?.types.includes(vr)){let f=u.dataTransfer.getData(vr);if(f){u.preventDefault(),f!==o.chave&&r.aoReordenarColuna?.(f,o.chave,e);return}}let p=u.dataTransfer?.getData(Mt);if(p){u.preventDefault();try{let{id:f,de:h}=JSON.parse(p);r.aoMover(f,h,o.chave)}catch{}}}),l}function oi(o){let e=d("div",{class:"spro-quadro"});e.style.setProperty("--spro-col-largura",`${o.cfg.larguraColuna??280}px`);let r=t=>{let a=Xs(t,o.cfg,o.ctx,o.extras),n=a.map(s=>s.chave);return d("div",{class:"spro-colunas"},...a.map(s=>Sd(s,n,o)))};if(o.cfg.raiasPorResponsavel&&o.cfg.colunas!=="responsavel")for(let t of Qe(o.processos,"responsavel",o.ctx))e.append(d("div",{class:"spro-raia"},d("div",{class:"spro-raia-nome"},t.rotulo,d("span",{class:"spro-grupo-n"},String(t.itens.length))),r(t.itens)));else e.append(r(o.processos));return o.processos.length||e.prepend(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro.")),e}var ei=".spro-fav-estrela, .spro-prj-ic, .spro-dem-cx",wd=[".spro-fav-",".spro-prj-",".spro-dem-cx"],ri=(o,e)=>o.getElementById(`P${e}`)?.querySelectorAll("td")[1],xr=["spro-fav-estrela","spro-prj-ic","spro-dem-cx"],Ct=o=>xr.find(e=>o.classList.contains(e))??"";function Dd(o,e,r){for(let t of Array.from(o.attributes))!e.hasAttribute(t.name)&&t.name!=="data-spro-id"&&t.name!=="data-tip"&&o.removeAttribute(t.name);for(let t of Array.from(e.attributes))t.name!=="aria-busy"&&t.name!=="title"&&o.getAttribute(t.name)!==t.value&&o.setAttribute(t.name,t.value);e.getAttribute("title")&&o.getAttribute("data-tip")!==e.getAttribute("title")&&o.setAttribute("data-tip",e.getAttribute("title")),o.removeAttribute("aria-busy"),o.setAttribute("data-spro-id",r),o.innerHTML!==e.innerHTML&&o.replaceChildren(...Array.from(e.cloneNode(!0).childNodes))}function ti(){let o=new Map;return function(r,t){let a=ri(r,t),n=new Set,s=[];if(a){let i=[...a.querySelectorAll(ei)].sort((c,l)=>xr.indexOf(Ct(c))-xr.indexOf(Ct(l)));for(let c of i){let l=`${t}|${Ct(c)}`;n.add(l);let u=o.get(l);u?Dd(u,c,t):(u=c.cloneNode(!0),u.removeAttribute("aria-busy"),u.setAttribute("data-spro-id",t),o.set(l,u)),s.push(u)}}for(let i of xr)n.has(`${t}|${i}`)||o.delete(`${t}|${i}`);return s}}function kt(o,e){let r=ri(o,e);return r?[...r.querySelectorAll(`${ei}, .acompanhamentoesp_icon`)].map(t=>`${t.className}|${t.getAttribute("aria-pressed")??""}|${t.getAttribute("aria-label")??""}|${t.hasAttribute("data-atraso")?1:0}|${t.querySelector('[class$="-n"]')?.textContent??""}`).join(";"):""}function ai(o){let e=[];for(let r of Array.from(o.styleSheets??[])){let t;try{t=r.cssRules}catch{continue}for(let a of Array.from(t)){let n=a.cssText;wd.some(s=>n.includes(s))&&e.push(n)}}return e.join(`
`)}var Md=30;function Cd(o){let e=[],r=(a,n)=>{let s=a?.getAttribute("data-tarefa");e.push({marca:s==null?null:s==="x",texto:n.replace(/\u00a0/g," ").replace(/\n+$/,"")})},t="";for(let a of Array.from(o.childNodes))if(a.nodeType===3)t+=a.textContent??"";else if(a.nodeType===1){let n=a;if(t){for(let s of t.split(`
`))r(null,s);t=""}n.tagName==="BR"?r(null,""):r(n,n.textContent??"")}if(t)for(let a of t.split(`
`))r(null,a);return e.length?e:[{marca:null,texto:""}]}function ni(o,e){let r=o.ownerDocument;o.replaceChildren(...e.map(t=>{let a=r.createElement("div");return a.className="spro-pi-linha",t.marca!==null&&a.setAttribute("data-tarefa",t.marca?"x":"o"),t.texto?a.textContent=t.texto:a.append(r.createElement("br")),a}))}function si(o,e){let r=o.prioridade,t=()=>{},a=d("div",{class:"spro-pi-editor",contenteditable:"true",role:"textbox","aria-multiline":"true","aria-label":"Anota\xE7\xE3o",spellcheck:"true"}),n=d("span",{class:"spro-pi-contador"}),s=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Lista de tarefas (nas linhas selecionadas)","aria-label":"Lista de tarefas"},q("check",16)),i=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Prioridade","aria-label":"Prioridade"},ho("prioridade",16)),c=d("button",{type:"button",class:"spro-pi-bt","data-tip":"Inserir a data de hoje","aria-label":"Inserir a data de hoje"},q("calendario",16)),l=d("div",{class:"spro-pi-barra"},s,c,i,n),u=d("div",{class:"spro-pi"},a,l),p=()=>Cd(a),f=()=>We(p());function h(){u.classList.toggle("spro-pi-prio",r),i.setAttribute("aria-pressed",String(r));let b=f().length;n.textContent=`${b}/${500}`,n.classList.toggle("spro-pi-estouro",b>500),t()}ni(a,Io(o.texto)),h();function g(){let b=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,D=Array.from(a.children),M=N=>{let $=N;for(;$&&$.parentNode!==a;)$=$.parentNode;return $?D.indexOf($):-1};if(!b||!b.rangeCount)return[];let x=M(b.anchorNode),k=M(b.focusNode);if(x<0&&k<0)return[];let[w,S]=[Math.min(x<0?k:x,k<0?x:k),Math.max(x,k)];return Array.from({length:S-w+1},(N,$)=>w+$)}let A=b=>{ni(a,b),h()};for(let b of[s,c,i])b.addEventListener("mousedown",D=>D.preventDefault());return s.addEventListener("click",()=>{let b=p(),D=g();A(st(b,D.length?D:b.map((M,x)=>x).filter(M=>M===b.length-1))),a.focus()}),i.addEventListener("click",()=>{r=!r,h()}),c.addEventListener("click",()=>{a.focus();let b=xo(oe());e.ownerDocument.execCommand?.("insertText",!1,b)||(a.append(b),h())}),a.addEventListener("input",h),a.addEventListener("paste",b=>{b.preventDefault();let D=b.clipboardData?.getData("text/plain")??"";e.ownerDocument.execCommand?.("insertText",!1,D.replace(/\r\n?/g,`
`))}),a.addEventListener("mousedown",b=>{let D=b.target.closest?.(".spro-pi-linha");!D||!D.hasAttribute("data-tarefa")||b.clientX-D.getBoundingClientRect().left>Md||(b.preventDefault(),A(Ze(p(),Array.from(a.children).indexOf(D))))}),a.addEventListener("keydown",b=>{if(b.key!=="Enter"||b.shiftKey)return;let D=e.getSelection?.()??e.ownerDocument.getSelection?.()??null,M=g(),x=p();D?.isCollapsed&&M.length===1&&x[M[0]]?.marca!==null&&!x[M[0]].texto.trim()&&(b.preventDefault(),A(st(x,[M[0]])))}),{el:u,texto:f,prioridade:()=>r,aoMudar:b=>{t=b},foco:()=>{a.focus()}}}var Od=o=>o instanceof Error?o.message:String(o);async function Ot(o,e,r,t,a){let n=0,s=[],i=0;for(let c of e){let l=o.todos().find(u=>u.id===c.id)??c;o.aplicarLocal(l.id,r(l));try{await o.gravar(()=>t(l)),n+=1}catch(u){o.aplicarLocal(l.id,l),s.push(`${l.protocolo}: ${Od(u)}`)}a?.(i+=1,e.length)}return{ok:n,falhas:s}}function Lt(o,e,r){e.falhas.length?o.aviso(`${r}: ${e.ok} ok, ${e.falhas.length} com erro \u2014 ${e.falhas[0]}`):o.aviso(`${r}: ${e.ok} ${e.ok===1?"processo atualizado":"processos atualizados"}.`)}function ii(o,e,r){let t=gr(e,o.selecionados(),o.todos(),!0,r).filter(n=>n.id!==e.id);if(!t.length)return null;let a=d("input",{type:"checkbox"});return{el:d("label",{class:"spro-rotulo-linha spro-estender"},a,` Aplicar tamb\xE9m aos ${t.length} ${t.length===1?"outro selecionado":"outros selecionados"}`),marcado:()=>a.checked,n:()=>t.length}}var It=(...o)=>d("div",{class:"spro-dialogo-rodape"},...o),Nt=(o="Salvar")=>d("button",{type:"button",class:"spro-botao primario"},q("check",15),o);function ci(o,e){let r=[],t=e.atribuicao?.sigla??"",a=zo({rotulo:"Respons\xE1vel",icone:"pessoa",busca:!0,larguraLista:320,vazio:"Escolher o respons\xE1vel\u2026",opcoes:()=>[{valor:"",rotulo:"Sem respons\xE1vel",descricao:"Remove a atribui\xE7\xE3o"},...r.map(u=>({valor:u.sigla,rotulo:u.nome===u.sigla?u.sigla:u.nome,descricao:u.sigla}))],valor:[t],aoMudar:([u])=>{t=u??"",c()}}),n=ii(o,e,()=>!0),s=Nt(),i=d("p",{class:"spro-suave"},"Carregando os usu\xE1rios da unidade\u2026"),c=()=>{s.disabled=!r.length||t===(e.atribuicao?.sigla??"")},l=_o(o.raiz,{titulo:"Respons\xE1vel",subtitulo:e.protocolo,icone:"pessoa",conteudo:d("div",{class:"spro-form"},d("label",{class:"spro-campo-rotulo"},"Atribuir a",a.el),i,n?.el??null,It(s))});o.extras().then(u=>{r=u.responsaveis??[],i.textContent=r.length?"":"N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade.",a.atualizar(),c()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os usu\xE1rios da unidade."}),c(),s.addEventListener("click",async()=>{let u=t?r.find(f=>f.sigla===t)??{sigla:t,nome:t}:null,p=n?.marcado()?gr(e,o.selecionados(),o.todos(),!0,()=>!0):[e];s.disabled=!0,l.fechar(),Lt(o,await Ot(o,p,f=>Qs(f,u),f=>o.atribuir(f.protocolo,u?.sigla??null)),u?`Respons\xE1vel: ${u.nome}`:"Atribui\xE7\xE3o removida")})}function Rt(o,e){let r=si({texto:e.anotacao?.texto??"",prioridade:e.anotacao?.prioridade??!1},o.raiz),t=Nt(),a=e.anotacao?d("button",{type:"button",class:"spro-botao perigo"},q("lixeira",15),"Remover anota\xE7\xE3o"):null,n=()=>{let c=mr(r.texto()),l=r.texto().length>500;t.disabled=!c||l||c===(e.anotacao?.texto??"")&&r.prioridade()===(e.anotacao?.prioridade??!1)};r.aoMudar(n);let s=_o(o.raiz,{titulo:"Anota\xE7\xE3o",subtitulo:e.protocolo,icone:"nota",largo:!0,conteudo:d("div",{class:"spro-form"},r.el,e.anotacao?.autor?d("p",{class:"spro-suave"},`\xDAltima edi\xE7\xE3o: ${e.anotacao.autor}`):null,It(a,t))});r.foco(),n();let i=async(c,l,u)=>{s.fechar(),Lt(o,await Ot(o,[e],p=>fr(p,c,l,o.autor),p=>o.anotar(p.protocolo,{texto:c,prioridade:l})),u)};t.addEventListener("click",()=>void i(mr(r.texto()),r.prioridade(),"Anota\xE7\xE3o salva")),a?.addEventListener("click",()=>void i("",!1,"Anota\xE7\xE3o removida"))}function li(o,e){let r=e.marcadores.map(f=>({nome:f.nome,texto:f.texto})),t=[],a=d("div",{class:"spro-marcadores-lista"}),n=ii(o,e,f=>!f.sigiloso),s=Nt(),i=d("p",{class:"spro-suave"},"Carregando os marcadores da unidade\u2026"),c=zo({rotulo:"Adicionar marcador",icone:"etiqueta",busca:!0,larguraLista:320,vazio:"Adicionar marcador\u2026",opcoes:()=>t.filter(f=>!r.some(h=>h.nome.toLowerCase()===f.toLowerCase())).map(f=>({valor:f,rotulo:f,cor:Xo(o.corDoMarcador(f))})),aoMudar:([f])=>{f&&(r=[...r,{nome:f,texto:""}],c.definir([],!1),u())}}),l=()=>Us(e.marcadores,r);function u(){a.replaceChildren(...r.length?r.map((f,h)=>{let g=d("input",{type:"text",class:"spro-campo",maxlength:String(250),placeholder:"Texto do marcador (opcional)","aria-label":`Texto de ${f.nome}`,value:f.texto});return g.addEventListener("input",()=>{r[h]={...f,texto:g.value},s.disabled=!l().length}),d("div",{class:"spro-marcador-linha"},d("span",{class:"spro-marcador",title:f.nome},d("i",{style:`background:${Xo(o.corDoMarcador(f.nome))}`}),f.nome),g,d("button",{type:"button",class:"spro-botao-icone pequeno",title:`Remover ${f.nome}`,"aria-label":`Remover ${f.nome}`,onclick:()=>{r=r.filter((A,b)=>b!==h),u()}},q("fechar",13)))}):[d("p",{class:"spro-suave"},"Nenhum marcador. Adicione abaixo.")]),c.atualizar(),s.disabled=!l().length}let p=_o(o.raiz,{titulo:"Marcadores",subtitulo:e.protocolo,icone:"etiqueta",conteudo:d("div",{class:"spro-form"},a,c.el,i,n?.el??null,It(s))});u(),o.extras().then(f=>{t=f.marcadores??[],i.textContent=t.length?"":"N\xE3o foi poss\xEDvel ler os marcadores da unidade.",u()}).catch(()=>{i.textContent="N\xE3o foi poss\xEDvel ler os marcadores da unidade."}),s.addEventListener("click",async()=>{let f=l();if(!f.length)return;let h=n?.marcado()?gr(e,o.selecionados(),o.todos(),!0,g=>!g.sigiloso):[e];p.fechar(),Lt(o,await Ot(o,h,g=>Bs(g,wt(f,g),o.corDoMarcador),async g=>{for(let A of wt(f,g))A.tipo==="remover"?await o.marcar(g.protocolo,{marcador:A.nome,remover:!0}):await o.marcar(g.protocolo,{marcador:A.nome,texto:A.texto})}),"Marcadores")})}function di(o,e,r,t,a=8){let n=Math.max(1,e),s=t>0?t:n*40,i=Math.max(0,Math.min(o,Math.floor(r/n)-a)),c=Math.min(o,Math.ceil((r+s)/n)+a);return{inicio:i,fim:c,antes:i*n,depois:Math.max(0,o-c)*n}}async function Ld(o,e){let r=o.defaultView?.navigator?.clipboard?o.defaultView.navigator:globalThis.navigator;try{if(r?.clipboard?.writeText)return await r.clipboard.writeText(e),!0}catch{}try{let t=d("textarea",{readonly:!0,"aria-hidden":"true",style:"position:fixed;top:0;left:-9999px;opacity:0"});t.value=e,o.body.append(t),t.select();let a=o.execCommand("copy");return t.remove(),a}catch{return!1}}var Id=1500;function ui(o){let r=p=>`${p}${o.compacto?" spro-acao-num-compacta":""}`,t=`Abrir ${o.protocolo} em nova aba`,a;o.href?(a=d("a",{class:r("spro-nova-guia"),href:o.href,target:"_blank",rel:"noopener","aria-label":t},q("novaAba",14)),a.addEventListener("click",p=>p.stopPropagation())):(a=d("button",{type:"button",class:r("spro-nova-guia"),"aria-label":t},q("novaAba",14)),a.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),o.aoAbrirNovaAba?.()})),a.addEventListener("keydown",p=>p.stopPropagation());let n=o.copiar??(p=>Ld(o.doc,p)),s=d("span",{class:"spro-sr",role:"status","aria-live":"polite"}),i=d("button",{type:"button",class:r("spro-copiar-num"),"aria-label":"Copiar n\xFAmero do processo"},q("copiar",14),s),c,l=p=>{i.classList.toggle("spro-copiado",p),i.querySelector("svg")?.replaceWith(q(p?"check":"copiar",14))};i.addEventListener("keydown",p=>p.stopPropagation()),i.addEventListener("click",p=>{p.preventDefault(),p.stopPropagation(),n(o.protocolo).then(f=>{s.textContent=f?"N\xFAmero copiado":"N\xE3o foi poss\xEDvel copiar",f&&(l(!0),clearTimeout(c),c=setTimeout(()=>{l(!1),s.textContent=""},Id))})});let u=o.doc.createDocumentFragment();return u.append(a,i),u}var $t=5e3,mi=120,Nd=480,Rd=24,$d=96,Td="spro_altura:",zd={},pi=new WeakMap,_d=o=>{let e=o??zd,r=pi.get(e);if(r)return r;let t=new Map;return pi.set(e,t),t};function qd(o,e=mi,r=$t){let t=typeof o=="object"&&o!==null?o:{},a=typeof t.px=="number"&&Number.isFinite(t.px)?Math.round(Math.min(r,Math.max(e,t.px))):null;return{auto:t.auto===!0,px:a}}function fi(o){let{rolagem:e}=o,r=e.ownerDocument,t=o.minPx??mi,a=Math.max(t,o.maxPx??$t),n=o.area??null,s=_d(n),i=`${Td}${o.chave}`,c=o.padraoVh!==void 0?`${o.padraoVh}vh`:`${o.padraoPx??Nd}px`,l=C=>Math.round(Math.min(a,Math.max(t,C))),u=s.get(o.chave)??{auto:!1,px:null},p=s.has(o.chave),f=!1,h=0,g=null,A=`spro-altura-${o.chave.replace(/[^\w-]/g,"-")}`;e.classList.add("spro-altura-rolagem"),e.id||(e.id=A);let b=d("div",{class:"spro-altura-alca",role:"separator","aria-orientation":"horizontal","aria-label":o.rotulo??"Redimensionar a altura da lista","aria-controls":e.id,"aria-valuemin":String(t),"aria-valuemax":String(a),tabindex:"0"}),D=()=>{let C=e.getBoundingClientRect?.().height||e.offsetHeight||0;return C>0?C:u.px??t};function M(){e.style.setProperty("--spro-altura-max",u.auto?`${$t}px`:u.px!==null?`${u.px}px`:c);let C=u.auto?"auto":"limitada";e.setAttribute("data-altura",C),b.setAttribute("data-altura",C);let O=Math.round(D());b.setAttribute("aria-valuenow",String(Math.min(a,Math.max(t,O)))),b.setAttribute("aria-valuetext",u.auto?"Ajustada ao conte\xFAdo":`${O} pixels`),b.setAttribute("title",u.auto?"Duplo clique: voltar \xE0 altura limitada":"Arraste para mudar a altura. Duplo clique: ajustar ao conte\xFAdo")}function x(){if(s.set(o.chave,{...u}),!!n)try{n.gravar({[i]:{auto:u.auto,px:u.px}}).catch(()=>{})}catch{}}function k(C){let O=()=>{h=0,f||o.aoMudar?.({...u})},U=r.defaultView;if(C||!U?.requestAnimationFrame){h&&U?.cancelAnimationFrame&&U.cancelAnimationFrame(h),O();return}h||(h=U.requestAnimationFrame(O))}function w(C,O=!1){p=!0,u=C,M(),k(!O),O||x()}let S=()=>w({auto:!0,px:u.px}),N=C=>w({auto:!1,px:C!==void 0?l(C):u.px});function $(C){let O=C;if(!(O.button!==void 0&&O.button>0)){C.preventDefault(),g={y:O.clientY,base:D()},b.classList.add("spro-altura-arrastando");try{b.setPointerCapture?.(O.pointerId)}catch{}}}function oo(C){if(!g)return;let O=C;if(O.buttons===0)return J(C);w({auto:!1,px:l(g.base+(O.clientY-g.y))},!0)}function J(C){if(!g)return;let O=C;g=null,b.classList.remove("spro-altura-arrastando");try{b.releasePointerCapture?.(O.pointerId)}catch{}x(),k(!0)}function P(C){C.preventDefault(),u.auto?N():S()}function T(C){let O=C;C.stopPropagation();let U=O.shiftKey?$d:Rd;switch(O.key){case"ArrowUp":N(D()-U);break;case"ArrowDown":N(D()+U);break;case"Home":N(t);break;case"End":S();break;case"Enter":case" ":u.auto?N():S();break;default:return}C.preventDefault()}if(b.addEventListener("pointerdown",$),b.addEventListener("pointermove",oo),b.addEventListener("pointerup",J),b.addEventListener("pointercancel",J),b.addEventListener("lostpointercapture",J),b.addEventListener("dblclick",P),b.addEventListener("keydown",T),b.addEventListener("click",C=>C.stopPropagation()),M(),!p&&n)try{n.obter(i).then(C=>{p||f||!(i in C)||(u=qd(C[i],t,a),s.set(o.chave,{...u}),M(),k(!0))}).catch(()=>{})}catch{}return{alca:b,estado:()=>({...u}),ajustarAoConteudo:S,limitar:C=>N(C),destruir(){f=!0,g=null}}}var yr={compacta:34,confortavel:48},Hd={processo:"minmax(340px, 370px)",tipo:"minmax(120px, 1.2fr)",especificacao:"minmax(200px, 2fr)",responsavel:"minmax(90px, 130px)",marcadores:"minmax(120px, 1.3fr)",prazo:"minmax(120px, 150px)",anotacao:"minmax(130px, 1.4fr)",caixa:"84px",parado:"84px",sinais:"minmax(110px, 150px)"},Vd={processo:"protocolo",tipo:"tipo",responsavel:"responsavel",marcadores:"marcador",prazo:"prazo",caixa:"caixa",parado:"parado",sinais:"novo"};function Fd(o){let e=o.trim().split(/\s+/);return e.length>2?`${e[0]} ${e[e.length-1]}`:o}function Er(o,e){return d("button",{type:"button",class:"spro-lapis",title:o,"aria-label":o,onclick:r=>{r.preventDefault(),r.stopPropagation(),e()}},q("lapis",13))}var po=(o,e,r)=>d(o,{class:e},r);function jd(o,e,r,t){let a=po("div",`spro-c spro-c-${e}`);switch(e){case"processo":{let n=t.icones(o.id),s=u=>n.find(p=>p.classList.contains(u))??d("span",{class:"spro-slot"}),i=o.acompanhamentoEspecial?d("span",{class:"spro-acomp",title:o.acompanhamentoGrupo?`Acompanhamento especial: ${o.acompanhamentoGrupo}`:"Acompanhamento especial"},q("olho",15)):d("span",{class:"spro-slot"});a.append(d("span",{class:"spro-icones"},s("spro-fav-estrela"),s("spro-prj-ic"),s("spro-dem-cx"),i));let c=o.grupo==="recebidos";t.semOrigem||a.append(d("span",{class:`spro-origem spro-origem-${o.grupo}`,title:c?"Processo recebido: veio de outra unidade":"Processo gerado: autuado nesta unidade",role:"img","aria-label":c?"Processo recebido":"Processo gerado"},ho(c?"recebido":"gerado",16)));let l=d("a",{class:`spro-proc${o.naoVisualizado?" spro-novo":""}`,href:o.link??"#",title:"Abrir o processo"},o.protocolo);a.append(l),a.append(ui({protocolo:o.protocolo,doc:document,href:o.link})),o.sigiloso&&a.append(d("span",{class:"spro-sigilo",title:"Processo sigiloso"},"sigiloso")),o.urgente&&a.append(d("span",{class:"spro-urgente",title:"Marcado como urgente"},"urgente")),o.trancado&&a.append(d("span",{class:"spro-sigilo",title:"Processo trancado"},"trancado"));break}case"tipo":a.append(po("span","spro-corta",o.tipo)),a.title=o.tipo;break;case"especificacao":{if(a.classList.add("spro-editavel"),t.editando===o.id){let n=d("input",{type:"text",class:"spro-espec-input",maxlength:"100",value:t.rascunho,"aria-label":"Especifica\xE7\xE3o do processo"});n.addEventListener("input",()=>t.aoDigitarEspec(n.value)),n.addEventListener("keydown",l=>{l.stopPropagation(),l.key==="Enter"?t.aoSalvarEspec(o.id):l.key==="Escape"&&t.aoCancelarEspec()});let s=l=>l.preventDefault(),i=d("button",{type:"button",class:"spro-lapis spro-lapis-ok",title:"Salvar (Enter)","aria-label":"Salvar",onclick:()=>t.aoSalvarEspec(o.id)},q("check",14)),c=d("button",{type:"button",class:"spro-lapis",title:"Cancelar (Esc)","aria-label":"Cancelar",onclick:()=>t.aoCancelarEspec()},q("fechar",14));i.addEventListener("pointerdown",s),c.addEventListener("pointerdown",s),a.append(d("span",{class:"spro-edicao"},n,i,c));break}a.append(po("span","spro-corta",o.especificacao)),a.title=o.especificacao,o.sigiloso||a.append(Er("Editar a especifica\xE7\xE3o",()=>t.aoEditarEspec(o.id)));break}case"responsavel":a.classList.add("spro-editavel"),o.atribuicao?(a.append(po("span","spro-corta",t.nomesCompletos?Fd(o.atribuicao.nome):o.atribuicao.sigla)),a.title=t.nomesCompletos?o.atribuicao.sigla:o.atribuicao.nome):a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"atribuir")),a.append(Er(o.atribuicao?"Mudar o respons\xE1vel":"Atribuir a algu\xE9m",()=>t.aoEditar(o.id,"responsavel")));break;case"marcadores":a.classList.add("spro-editavel"),o.marcadores.length&&a.append(d("span",{class:"spro-pilulas"},...o.marcadores.map(n=>d("span",{class:"spro-marcador",title:n.texto?`${n.nome}: ${n.texto}`:n.nome},d("i",{style:`background:${Xo(n.cor)}`}),n.nome)))),o.sigiloso||(o.marcadores.length||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"marcar")),a.append(Er(o.marcadores.length?"Editar os marcadores":"Adicionar marcador",()=>t.aoEditar(o.id,"marcadores"))));break;case"prazo":{let n=go(o,r);a.classList.add("spro-editavel");let s=n?"Editar o prazo":"Definir um prazo",i=d("button",{type:"button",class:"spro-prazo-b",title:n?`${tt(o,r)}
${n.dica}

${s}`:s,"aria-label":s,onclick:c=>{c.preventDefault(),c.stopPropagation(),t.aoAbrirPrazo(o.id)}},n?po("span",`spro-prazo spro-prazo-${n.situacao}`,n.texto):po("span","spro-prazo-vazio","definir"));a.append(i,d("span",{class:"spro-lapis spro-lapis-fixo","aria-hidden":"true"},q("lapis",13)));break}case"anotacao":a.classList.add("spro-editavel"),o.anotacao?(a.append(po("span",`spro-corta${o.anotacao.prioridade?" spro-prio":""}`,Yn(o.anotacao.texto))),a.setAttribute("data-tip-nota",o.anotacao.texto),a.setAttribute("data-tip-autor",o.anotacao.autor)):o.sigiloso||a.append(d("span",{class:"spro-prazo-vazio spro-vazio-edicao"},"anotar")),o.sigiloso||a.append(Er(o.anotacao?"Editar a anota\xE7\xE3o":"Adicionar anota\xE7\xE3o",()=>t.aoEditar(o.id,"anotacao")));break;case"caixa":{let n=te(So(o,r));a.append(po("span","spro-suave",n)),n&&(a.title=kn);break}case"parado":{let n=$o(o,r);a.append(po("span","spro-suave",te(n))),n!==null&&(a.title="Dias desde a \xFAltima movimenta\xE7\xE3o (vis\xE3o detalhada do SEI).");break}case"sinais":for(let n of Ee(o))a.append(po("span","spro-sinal",n));break}return a}var Gd=68;function gi(o,e={}){let r=o,t=po("div","spro-cab"),a=po("div","spro-corpo"),n=d("div",{class:"spro-rolagem",tabindex:"-1"},a),s=d("div",{class:"spro-tabela",role:"table"},t,n),i=fi({rolagem:n,chave:"grade-controle",padraoVh:Gd,area:e.area??null,rotulo:"Redimensionar a altura da grade de processos",aoMudar:()=>{r.linhas.length&&A()}});s.append(i.alca);let c="",l=!1,u=!1,p=()=>`36px ${r.colunas.map(x=>Hd[x]).join(" ")}`;function f(){t.replaceChildren(),t.style.gridTemplateColumns=p();let x=r.linhas.filter(S=>S.tipo==="processo").map(S=>S.processo.id),k=x.filter(S=>r.selecionados.has(S)).length,w=d("input",{type:"checkbox",class:"spro-cb","aria-label":"Marcar todos os processos vis\xEDveis",title:"Marcar todos os vis\xEDveis",disabled:!x.length});w.checked=x.length>0&&k===x.length,w.indeterminate=k>0&&k<x.length,w.addEventListener("change",()=>r.aoMarcarGrupo(x,w.checked)),t.append(po("div","spro-c spro-c-cb")),t.firstElementChild.append(w);for(let S of r.colunas){let N=Vd[S],$=N?r.ordem.findIndex(J=>J.campo===N):-1,oo=d("div",{class:`spro-c spro-th${N?" spro-ordenavel":""}`,role:"columnheader",...$>=0?{"aria-sort":r.ordem[$].decrescente?"descending":"ascending"}:{}});if(N){let J=d("button",{type:"button",class:"spro-th-b",title:"Ordenar (Shift acrescenta outro crit\xE9rio)",onclick:P=>r.aoOrdenar(N,P.shiftKey)},jo[S]);$>=0&&J.append(d("span",{class:"spro-seta-ordem"},`${r.ordem[$].decrescente?"\u2193":"\u2191"}${r.ordem.length>1?$+1:""}`)),oo.append(J)}else oo.append(jo[S]);t.append(oo)}}function h(x,k){let w=r.selecionados.has(x.id),S=d("input",{type:"checkbox",class:"spro-cb","aria-label":`Marcar ${x.protocolo}`,title:x.naPaginaAtual?void 0:`Est\xE1 na p\xE1gina ${x.pagina+1} do SEI: as a\xE7\xF5es do SEI aceitam processos de uma p\xE1gina por vez`});S.checked=w,S.addEventListener("change",()=>r.aoSelecionar(x.id,S.checked));let N=d("div",{class:`spro-linha${w?" spro-sel":""}${r.foco===x.id?" spro-foco":""}${x.urgente?" spro-linha-urgente":""}`,role:"row","data-id":x.id,"data-grupo":k});N.style.gridTemplateColumns=p(),N.style.height=`${yr[r.densidade]}px`;let $=po("div","spro-c spro-c-cb");return $.append(S),N.append($,...r.colunas.map(oo=>jd(x,oo,r.ctx,r))),N}function g(x){let k=x.grupo.itens.map(N=>N.id),w=d("button",{type:"button",class:"spro-grupo-b","aria-expanded":String(!x.recolhido),onclick:()=>r.aoGrupo(x.grupo.chave)},d("span",{class:`spro-grupo-seta${x.recolhido?" spro-fechado":""}`},ho("seta",14)),d("span",{class:"spro-grupo-nome"},x.grupo.rotulo),d("span",{class:"spro-grupo-n"},String(x.grupo.itens.length))),S=d("div",{class:`spro-grupo${x.grupo.tom?` spro-tom-${x.grupo.tom}`:""}`,role:"row"},w);if(k.length){let N=k.every($=>r.selecionados.has($));S.append(d("button",{type:"button",class:"spro-link",onclick:()=>r.aoMarcarGrupo(k,!N)},N?"Desmarcar grupo":"Marcar grupo"))}return S.style.height=`${yr[r.densidade]}px`,S}function A(){let x=yr[r.densidade],k=di(r.linhas.length,x,n.scrollTop||0,n.clientHeight||0);a.style.paddingTop=`${k.antes}px`,a.style.paddingBottom=`${k.depois}px`,a.replaceChildren(...r.linhas.slice(k.inicio,k.fim).map(S=>S.tipo==="grupo"?g(S):h(S.processo,S.grupo)));let w=a.querySelector(".spro-espec-input");w&&l?(l=!1,w.focus(),w.setSelectionRange?.(w.value.length,w.value.length)):w&&w.getRootNode()instanceof ShadowRoot&&w.getRootNode().activeElement!==w&&u&&w.focus()}let b=0;n.addEventListener("scroll",()=>{if(b)return;let x=n.ownerDocument.defaultView;if(!x?.requestAnimationFrame)return A();b=x.requestAnimationFrame(()=>{b=0,A()})});function D(x){let k=x.colunas.join()!==r.colunas.join()||x.ordem!==r.ordem||x.selecionados!==r.selecionados;x.editando&&x.editando!==r.editando&&(l=!0),u=!!x.editando,r=x;let w=`${r.colunas.join()}|${r.densidade}`;if((k||w!==c)&&(f(),c=w),!r.linhas.length){a.style.paddingTop=a.style.paddingBottom="0",a.replaceChildren(d("div",{class:"spro-vazio"},"Nenhum processo corresponde ao filtro."));return}A()}function M(x){let k=r.linhas.findIndex(S=>S.tipo==="processo"&&S.processo.id===x);if(k<0)return!1;let w=yr[r.densidade];return k*w<n.scrollTop?n.scrollTop=k*w:(k+1)*w>n.scrollTop+n.clientHeight&&n.clientHeight>0&&(n.scrollTop=(k+1)*w-n.clientHeight),A(),!0}return D(o),{el:s,atualizar:D,mostrar:M,rolagem:n,altura:i}}var Ud=[["/","Buscar"],["j / k","Linha seguinte / anterior"],["x","Marcar a linha"],["Enter","Abrir o processo"],["g t","Ver a tabela"],["g q","Ver o quadro"],["Esc","Limpar a busca ou a sele\xE7\xE3o"],["?","Esta ajuda"]],hi=o=>o==="grupo:recebidos"?"grupo:gerados":o==="grupo:gerados"?"grupo:recebidos":null,Bd={"resp:eu":"Processos atribu\xEDdos a voc\xEA","grupo:recebidos":"Processos que vieram de outra unidade","grupo:gerados":"Processos autuados nesta unidade","prazo:atrasado":"Prazo vencido e ainda n\xE3o conclu\xEDdo","prazo:semana":"Vencem nos pr\xF3ximos 7 dias","resp:sem":"Processos sem respons\xE1vel","novo:sim":"Ainda n\xE3o abertos nesta unidade","novo:visita":"Chegaram depois da sua \xFAltima visita","parado:>30d":"Sem movimenta\xE7\xE3o h\xE1 mais de 30 dias (vis\xE3o detalhada do SEI)"},Qd=[["Meus","resp:eu",{comum:"pessoa"},""],["Recebidos","grupo:recebidos",{grade:"recebido"},""],["Gerados","grupo:gerados",{grade:"gerado"},""],["Atrasados","prazo:atrasado",{comum:"alerta"},"perigo"],["Vencem na semana","prazo:semana",{comum:"calendario"},"aviso"],["Sem respons\xE1vel","resp:sem",{grade:"semPessoa"},""],["N\xE3o visualizados","novo:sim",{grade:"olhoFechado"},""],["Novos desde a \xFAltima visita","novo:visita",{comum:"brilho"},"novo"],["Parados h\xE1 +30 dias","parado:>30d",{comum:"historico"},""]];function bi(o){let{doc:e}=o,r=o.inicial.processos,t=ie(),a=[],n="",s=new Set,i=new Set(vt(e)),c=null,l={vistoEm:{}},u,p=null,f=!1,h=!1,g="",A={},b=!1,D=!1,M,x=!1,k=Ts(o.mover),w=new AbortController,S=()=>({hoje:o.hoje(),agora:o.agora(),...o.eu?{eu:o.eu}:{},...u!==void 0?{visitaAnterior:u}:{},...C?{andamentos:C.dados()}:{}}),N=e.createElement("div");N.id="spro-grade",N.setAttribute("data-spro-grade-host","1"),N.setAttribute("data-tema",o.escuro?"escuro":"claro");let $=N.attachShadow({mode:"open"}),oo=e.createElement("style");oo.textContent=o.css;let J=d("div",{class:`spro-app${o.escuro?" spro-escuro":""}`}),P=e.createElement("style");$.append(oo,P,J);let T=rs($),C=o.consultarAndamento?Ws({sombra:$,agora:()=>o.agora(),armazem:o.armazem,consultar:(m,v)=>o.consultarAndamento(m,v),processos:()=>r,aoMudar:()=>Z(),aviso:m=>W(m),simultaneas:o.andamentoSimultaneas,pausaMs:o.andamentoPausaMs,semDebounce:o.semDebounce}):null,O=d("input",{type:"search",class:"spro-busca",placeholder:"Buscar: texto, resp:ana, prazo:<7d, marcador:urgente...","aria-label":"Buscar processos",spellcheck:"false",autocomplete:"off"}),U=d("div",{class:"spro-chips"}),eo=d("div",{class:"spro-rapidos"}),z=d("div",{class:"spro-status",role:"status","aria-live":"polite"}),ro=d("div",{class:"spro-lote",hidden:!0}),mo=d("div",{class:"spro-conteudo"}),ao=d("div",{class:"spro-painel",hidden:!0}),_t=d("div",{class:"spro-avisos","aria-live":"polite"}),de=d("div",{class:"spro-ajuda-atalhos",hidden:!0},d("strong",{},"Atalhos"),...Ud.map(([m,v])=>d("div",{},d("kbd",{},m),` ${v}`))),wi=[["protocolo","N\xFAmero do processo"],["prazo","Prazo"],["tipo","Tipo"],["responsavel","Respons\xE1vel"],["marcador","Marcador"],["caixa","Tempo na caixa"],["parado","Parado h\xE1"],["novo","N\xE3o visualizados"]],Dr=zo({rotulo:"Agrupar por",icone:"camadas",classe:"spro-combo-compacto",busca:!1,vazio:"Sem agrupamento",opcoes:Object.keys(ot).filter(m=>C||!De(m)).map(m=>({valor:m,rotulo:m==="nenhum"?"Sem agrupamento":`Agrupar: ${ot[m]}`,...De(m)?{descricao:"Consulta o andamento de cada processo"}:{}})),valor:["nenhum"],aoMudar:([m])=>{let v=m??"nenhum",y=t.agrupar;B({agrupar:v}),C&&De(v)&&C.aoEscolherAgrupamento().then(E=>{!E&&t.agrupar===v&&B({agrupar:y})})}}),qt=zo({rotulo:"Ordenar por",icone:"ordenar",classe:"spro-combo-compacto",busca:!1,vazio:"Ordem do SEI",opcoes:[{valor:"",rotulo:"Ordem do SEI"},...wi.flatMap(([m,v])=>[{valor:`${m}:a`,rotulo:`${v} \u2191`,descricao:"Crescente"},{valor:`${m}:d`,rotulo:`${v} \u2193`,descricao:"Decrescente"}])],valor:[""],aoMudar:([m])=>{let[v,y]=(m??"").split(":");B({ordem:v?[{campo:v,decrescente:y==="d"}]:[]})}}),Ce=Pt([],S()),Mr=(m,v,y,E,L)=>{let I=zo({rotulo:m,vazio:v,icone:E,classe:"spro-combo-compacto",busca:!0,larguraLista:260,opcoes:()=>L().map(_=>({valor:_.valor,rotulo:_.rotulo,contagem:_.n})),aoMudar:([_])=>{_&&(B({busca:qs(t.busca,y,_)}),O.value=t.busca,I.definir([],!1))}});return I},Ht=Mr("Filtrar por respons\xE1vel","Respons\xE1vel\u2026","resp","pessoa",()=>Ce.responsaveis),Vt=Mr("Filtrar por tipo","Tipo\u2026","tipo","documento",()=>Ce.tipos),Ft=Mr("Filtrar por marcador","Marcador\u2026","marcador","etiqueta",()=>Ce.marcadores),jt=(m,v)=>d("button",{type:"button",class:"spro-seg-b","data-modo":m,title:v,onclick:()=>B({modo:m})},ho(m==="tabela"?"lista":"quadro",16),d("span",{},v)),Gt=d("div",{class:"spro-seg",role:"group","aria-label":"Modo de exibi\xE7\xE3o"},jt("tabela","Tabela"),jt("quadro","Quadro")),ue=(m,v,y,E="")=>d("button",{type:"button",class:`spro-bt ${E}`.trim(),title:v,"aria-label":v,onclick:y},ho(m,16),d("span",{},v)),Ut=ue("colunas","Colunas",()=>Zo("colunas")),Di=ue("disquete","Vis\xF5es",()=>Zo("visoes")),Mi=ue("lista","Exportar CSV",()=>qi()),Bt=ue("lista","CSV completo",()=>Hi());Bt.title="CSV completo (ListaProcessos_SEIPro, 21 colunas)";let Qt=()=>{let m=e.defaultView?.location;return m&&/^https?:$/i.test(m.protocol)?`${m.origin}${m.pathname}`:""},pe=o.relatorio?Ys({sombra:$,agora:()=>o.agora(),unidade:o.relatorio.unidade,urlBase:Qt(),consultar:(m,v)=>o.relatorio.consultar(m,v),processos:()=>r,carga:()=>({carregando:f,faltam:h?0:Math.max(0,o.inicial.totais.recebidos+o.inicial.totais.gerados-r.length)}),baixar:(m,v,y)=>o.baixar(m,v,y),aviso:(m,v)=>W(m,v),simultaneas:o.andamentoSimultaneas,pausaMs:o.andamentoPausaMs}):null,Xt=pe?d("button",{type:"button",class:"spro-bt spro-bt-rotulo",title:"Relat\xF3rio da unidade","aria-label":"Relat\xF3rio da unidade",onclick:()=>void pe.pedir()},q("planilha",16,e),d("span",{},"Relat\xF3rio da unidade")):null,Ci=d("button",{type:"button",class:"spro-bt spro-bt-icone",title:"Atalhos de teclado (?)","aria-label":"Atalhos de teclado",onclick:()=>{de.hidden=!de.hidden}},"?"),Jt=ue("densidade","Densidade",()=>B({densidade:t.densidade==="compacta"?"confortavel":"compacta"})),ke=d("div",{class:"spro-quadro-cfg",hidden:!0});J.append(d("div",{class:"spro-barra"},Gt,d("div",{class:"spro-busca-caixa"},O),Dr.el,qt.el,Ut,Jt,Di,Mi,Bt,...Xt?[Xt]:[],Ci),U,d("div",{class:"spro-faixa"},eo,Ht.el,Vt.el,Ft.el),ke,de,ao,z,...C?[C.faixa]:[],...pe?[pe.faixa]:[],ro,mo,_t);let Kt=()=>Cn(r,l),me="",fe=()=>_s(Kt(),`${t.busca} ${me}`.trim(),S()),Oe=()=>js(fe(),t.ordem,S());function B(m){t={...t,...m},m.busca===void 0?o.armazem.gravarVisao(t).catch(()=>{}):ki(),Z()}let Cr;function ki(){clearTimeout(Cr),Cr=setTimeout(()=>void o.armazem.gravarVisao(t).catch(()=>{}),400)}function W(m,v){let y=d("div",{class:"spro-aviso",role:"status"},d("span",{},m));v&&y.append(d("button",{type:"button",class:"spro-link",onclick:()=>{v.fazer(),y.remove()}},v.rotulo)),y.append(d("button",{type:"button",class:"spro-aviso-x","aria-label":"Fechar aviso",onclick:()=>y.remove()},"\xD7")),_t.append(y),setTimeout(()=>y.remove(),v?9e3:6e3).unref?.()}function Wo(m,v){let y=new Set(i);for(let E of m)v?y.add(E):y.delete(E);i=y,Is(e,y),Ir(),Eo()}let Le=new Map;function ko(m,v){let y=r.find(E=>E.id===m);if(y){let E=Le.get(m)??{};for(let L of new Set([...Object.keys(y),...Object.keys(v)]))JSON.stringify(y[L])!==JSON.stringify(v[L])&&(E[L]=v[L]);Le.set(m,E)}r=r.map(E=>E.id===m?v:E)}let Wt=Promise.resolve();function Zt(m){Ho+=1;let v=Wt.then(m,m);return Wt=v.catch(()=>{}).finally(()=>{Ho-=1}),v}let kr=null,Ie={raiz:$,extras:()=>(kr??=(o.extras?o.extras().then(m=>(A=m,m)):Promise.resolve({})).catch(m=>{throw kr=null,m}),kr),todos:()=>r,selecionados:()=>i,corDoMarcador:m=>r.flatMap(v=>v.marcadores).find(v=>v.nome===m)?.cor??"",autor:o.eu??"",aplicarLocal:(m,v)=>{ko(m,v),Z()},gravar:Zt,atribuir:(m,v)=>o.mover.atribuir(m,v),marcar:(m,v)=>o.mover.marcador(m,v),anotar:(m,v)=>o.anotar(m,v),aviso:m=>W(m)};async function Oi(m,v,y){let E=r.find(F=>F.id===m);if(!E)return;let L=Ks(t.quadro.colunas,E,v,y);if(!L.ok)return W(L.motivo);let I=Object.fromEntries((A.responsaveis??[]).map(F=>[F.sigla,F.nome]));ko(m,Dt(E,L.movimento,I)),Z(),Ho+=1;let _=await k.mover(L.movimento).finally(()=>{Ho-=1});if(!D){if(!_.ok)return ko(m,E),Z(),W(`N\xE3o foi poss\xEDvel mover ${E.protocolo}: ${_.erro}`);W(`${E.protocolo} movido.`,{rotulo:"Desfazer",fazer:()=>{let F=r.find(co=>co.id===m)??E;ko(m,Dt(F,_.desfazer,I)),Z(),k.mover(_.desfazer).then(co=>{co.ok||D||(ko(m,F),Z(),W(`N\xE3o foi poss\xEDvel desfazer: ${co.erro}`))})}})}}let Li=ti(),Or=new Map([[Go("recebidos",0),o.inicial.selecoes.recebidos],[Go("gerados",0),o.inicial.selecoes.gerados],[Go("detalhado",0),o.inicial.selecoes.detalhado]]),Lr=o.inicial.visao==="detalhada";function Ii(m){let v=r.filter(L=>i.has(L.id)),y=Kn(m);if(y?.requerSelecao&&!v.length)return W("Marque ao menos um processo.");if(y&&!y.aceitaSigiloso&&Jn(v))return W("Opera\xE7\xE3o n\xE3o aplic\xE1vel em processo sigiloso.");let E=Qn(v,Or,Lr?"detalhada":"resumida");if(!E.ok)return W(E.motivo);if(E.plano.todosNaPaginaAtual||!y){let L=Rs(m,v.length);!L.ok&&L.motivo&&W(L.motivo);return}try{o.enviarAcao(y.url,E.plano)}catch(L){W(`N\xE3o foi poss\xEDvel enviar a a\xE7\xE3o: ${L instanceof Error?L.message:String(L)}`)}}let Ho=0,Ne=null,Re="",Yt=!1,oa=m=>({linhas:m,colunas:t.colunas,densidade:t.densidade,ctx:S(),ordem:t.ordem,selecionados:i,foco:c,icones:v=>Li(e,v),nomesCompletos:Yt,editando:Ne,rascunho:Re,semOrigem:Lr,aoOrdenar:(v,y)=>B({ordem:Gs(t.ordem,v,y)}),aoSelecionar:(v,y)=>Wo([v],y),aoGrupo:v=>{let y=new Set(s);y.has(v)?y.delete(v):y.add(v),s=y,o.armazem.gravarRecolhidos([...y]).catch(()=>{}),Eo()},aoMarcarGrupo:(v,y)=>Wo(v,y),aoEditarEspec:v=>{Ne=v,Re=r.find(y=>y.id===v)?.especificacao??"",Eo()},aoDigitarEspec:v=>{Re=v},aoCancelarEspec:()=>{Ne=null,Eo()},aoSalvarEspec:v=>void Ni(v),aoAbrirPrazo:v=>o.abrirPrazo(v),aoEditar:(v,y)=>{let E=r.find(L=>L.id===v);E&&(y==="responsavel"?ci(Ie,E):y==="anotacao"?Rt(Ie,E):li(Ie,E))}}),$e=gi(oa([]),{area:o.armazem.areaLocal});async function Ni(m){let v=r.find(E=>E.id===m),y=Re.trim();if(Ne=null,!v||y===v.especificacao.trim())return Eo();if(!y)return W("A especifica\xE7\xE3o n\xE3o pode ficar vazia."),Eo();ko(m,{...v,especificacao:y}),Z(),Ho+=1;try{await o.editarEspecificacao(v.protocolo,y),W(`Especifica\xE7\xE3o de ${v.protocolo} salva.`)}catch(E){ko(m,v),Z(),W(`N\xE3o foi poss\xEDvel salvar a especifica\xE7\xE3o: ${E instanceof Error?E.message:String(E)}`)}finally{Ho-=1}}async function Ri(m,v){let y=r.find(_=>_.id===m);if(!y?.anotacao||y.sigiloso)return;let E=Io(y.anotacao.texto);if(E[v]?.marca==null)return;let L=We(Ze(E,v)),I=y.anotacao.prioridade;ko(m,fr(y,L,I,o.eu??"")),Z();try{await Zt(()=>o.anotar(y.protocolo,{texto:L,prioridade:I}))}catch(_){ko(m,y),Z(),W(`N\xE3o foi poss\xEDvel atualizar a anota\xE7\xE3o: ${_ instanceof Error?_.message:String(_)}`)}}function $i(m){let v=t.quadro.colunasRecolhidas??[],y=v.includes(m)?v.filter(I=>I!==m):[...v,m],{colunasRecolhidas:E,...L}=t.quadro;B({quadro:y.length?{...L,colunasRecolhidas:y}:L})}function Eo(){let m=Oe();if(t.modo==="quadro"){mo.replaceChildren(oi({processos:m,cfg:t.quadro,ctx:S(),extras:A,selecionados:i,aoMover:(y,E,L)=>void Oi(y,E,L),aoSelecionar:(y,E)=>Wo([y],E),aoAbrirPrazo:y=>o.abrirPrazo(y),aoReordenarColuna:(y,E,L)=>B({quadro:{...t.quadro,ordemColunas:Js(L,y,E)}}),aoEditarAnotacao:y=>{let E=r.find(L=>L.id===y);E&&!E.sigiloso&&Rt(Ie,E)},aoAlternarTarefa:(y,E)=>void Ri(y,E),aoAlternarColuna:y=>$i(y)}));return}let v=Qe(m,t.agrupar,S());$e.atualizar(oa(Hs(v,s,t.agrupar!=="nenhum"))),mo.firstElementChild!==$e.el&&mo.replaceChildren($e.el)}function ea(m){let v=[`${m} de ${r.length} processo${r.length===1?"":"s"}`];me&&v.push(`filtro da pesquisa r\xE1pida: ${me}`);let y=o.inicial.totais.recebidos+o.inicial.totais.gerados;f&&p?v.push(`carregando ${p.grupo} (${p.paginasLidas}/${p.paginasTotal})\u2026`):!h&&y>r.length&&v.push(`o SEI informa ${y}; os demais n\xE3o foram carregados`),g&&v.push(`aviso: ${g}`),z.replaceChildren(v.join(" \xB7 ")),z.classList.toggle("spro-status-alerta",!!g||!h&&!f&&y>r.length)}function Ir(){let m=i.size;if(ro.hidden=m===0,!m)return ro.replaceChildren();let v=new Set(fe().map(E=>E.id)),y=[...i].filter(E=>!v.has(E)).length;ro.replaceChildren(d("strong",{},`${m} selecionado${m===1?"":"s"}`),...y?[d("span",{class:"spro-suave"},`(${y} fora do filtro atual)`)]:[],...o.acoes().map(E=>d("button",{type:"button",class:"spro-bt",title:E.rotulo,onclick:()=>Ii(E)},d("img",{src:E.icone,alt:"",width:"16",height:"16"}),d("span",{},E.rotulo))),d("button",{type:"button",class:"spro-link",onclick:()=>Wo([...i],!1)},"Limpar sele\xE7\xE3o"))}function Ti(){let m=Et(t.busca);U.replaceChildren(...m.tokens.map(y=>d("span",{class:`spro-chip${y.termo.negado?" spro-chip-neg":""}`},y.texto,d("button",{type:"button","aria-label":`Remover ${y.texto}`,onclick:()=>{B({busca:ur(t.busca,y.texto)}),O.value=t.busca}},"\xD7")))),U.hidden=!m.tokens.length;let v=new Set(m.tokens.map(y=>y.texto));eo.replaceChildren(...Qd.filter(([,y])=>!(Lr&&y.startsWith("grupo:"))).map(([y,E,L,I])=>d("button",{type:"button","data-tip":`${y}
${Bd[E]??""}
Busca: ${E}${v.has(E)?`
Clique para desligar`:""}`,"aria-label":y,class:`spro-rapido${I?` spro-rapido-${I}`:""}${v.has(E)?" spro-rapido-on":""}`,"aria-pressed":String(v.has(E)),onclick:()=>{B({busca:v.has(E)?ur(t.busca,E):`${hi(E)?ur(t.busca,hi(E)):t.busca} ${E}`.trim()}),O.value=t.busca}},"comum"in L?q(L.comum,14,e):ho(L.grade,14,e),d("span",{class:"spro-rapido-rotulo"},y)))),ra()}let Oo=N.shadowRoot.querySelector(".spro-faixa");function ra(){D||(Oo.classList.remove("spro-faixa-c1","spro-faixa-c2"),Oo.clientWidth&&(Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c1"),Oo.scrollWidth>Oo.clientWidth+1&&Oo.classList.add("spro-faixa-c2")))}let ta=e.defaultView?.ResizeObserver,aa=ta?new ta(()=>ra()):null;aa?.observe(Oo);let na=new Map,sa=new Set,ia=m=>`${m.id}|${m.marcadores.map(v=>v.nome).join("|")}`;function ca(m){if(m.marcadores.length<=1)return m;let v=na.get(m.id);if(!v)return m;let y=!1,E=m.marcadores.map(L=>{if(L.dataHora!==void 0)return L;let I=v[G(L.nome)];return I===void 0?L:(y=!0,{...L,dataHora:I})});return y?{...m,marcadores:E}:m}function zi(){if(!o.consultarDatasMarcadores||D||!(t.modo==="quadro"&&t.quadro.colunas==="marcador"||t.modo==="tabela"&&t.agrupar==="marcador"))return;let v=r.filter(I=>I.marcadores.length>1&&I.linkMarcadores&&!sa.has(ia(I)));if(!v.length)return;for(let I of v)sa.add(ia(I));let y=[...v],E=Math.min(4,y.length),L=async()=>{for(;y.length&&!D&&!w.signal.aborted;){let I=y.shift(),_=await o.consultarDatasMarcadores(I,w.signal).catch(()=>null);!_||D||(na.set(I.id,_),r=r.map(F=>F.id===I.id?ca(F):F),Z())}};for(let I=0;I<E;I++)L()}function Z(){if(D)return;Ce=Pt(Kt(),S());for(let v of[Ht,Vt,Ft])v.atualizar();Dr.definir([t.agrupar],!1),Dr.el.disabled=t.modo==="quadro",qt.definir([t.ordem[0]?`${t.ordem[0].campo}:${t.ordem[0].decrescente?"d":"a"}`:""],!1);for(let v of Gt.querySelectorAll("[data-modo]"))v.setAttribute("aria-pressed",String(v.getAttribute("data-modo")===t.modo));Jt.title=t.densidade==="compacta"?"Linhas confort\xE1veis":"Linhas compactas",Ut.hidden=t.modo==="quadro",_i(),Ti(),C?.definirAtivo(De(t.agrupar)&&t.modo==="tabela"),Eo(),ea(fe().length),Ir(),zi(),t.modo==="quadro"&&!b&&o.extras&&(b=!0,o.extras().then(v=>{A=v,D||Eo()}).catch(()=>{}))}function _i(){if(ke.hidden=t.modo!=="quadro",ke.hidden)return;let m=t.quadro,v=zo({rotulo:"Colunas do quadro",icone:"mapa",classe:"spro-combo-compacto",busca:!1,opcoes:[{valor:"marcador",rotulo:"Colunas: marcador"},{valor:"responsavel",rotulo:"Colunas: respons\xE1vel"},{valor:"prazo",rotulo:"Colunas: prazo (leitura)"},{valor:"tipo",rotulo:"Colunas: tipo (leitura)"}],valor:[m.colunas],aoMudar:([lo])=>{b=!1,B({quadro:{...m,colunas:lo??"marcador"}})}}),y=d("input",{type:"number",min:"0",max:"99",class:"spro-num",value:String(m.limite),"aria-label":"Limite de cart\xF5es por coluna (0 = sem limite)",title:"Limite de cart\xF5es por coluna (0 = sem limite)",onchange:lo=>B({quadro:{...m,limite:Math.max(0,Math.min(99,Number(lo.target.value)||0))}})}),E=d("input",{type:"checkbox",onchange:lo=>{let{colunasVazias:Vo,...ma}=t.quadro;B({quadro:lo.target.checked?{...ma,colunasVazias:!0}:ma})}});E.checked=m.colunasVazias===!0;let L=d("input",{type:"checkbox",onchange:lo=>B({quadro:{...m,raiasPorResponsavel:lo.target.checked}})});L.checked=m.raiasPorResponsavel;let I=m.larguraColuna??280,_=lo=>{let Vo=Math.max(200,Math.min(500,Math.round(lo)));B({quadro:{...t.quadro,larguraColuna:Vo}})},F=d("span",{class:"spro-largura-val"},`${I}px`),co=d("input",{type:"range",min:"200",max:"500",step:"20",value:String(I),class:"spro-largura-range","aria-label":"Largura das colunas",title:"Ajustar largura das colunas e cart\xF5es",oninput:lo=>{let Vo=Number(lo.target.value)||280;F.textContent=`${Vo}px`,mo.querySelector(".spro-quadro")?.style.setProperty("--spro-col-largura",`${Vo}px`)},onchange:lo=>_(Number(lo.target.value)||280)}),Te=d("div",{class:"spro-largura-ctrl"},d("span",{},"Largura"),d("button",{type:"button",class:"spro-largura-bt","aria-label":"Diminuir largura das colunas",title:"Diminuir largura das colunas",onclick:()=>_(I-20)},"\u2212"),co,d("button",{type:"button",class:"spro-largura-bt","aria-label":"Aumentar largura das colunas",title:"Aumentar largura das colunas",onclick:()=>_(I+20)},"+"),F),Yo=m.ordemColunas?.length?d("button",{type:"button",class:"spro-link",title:"Voltar \xE0 ordena\xE7\xE3o autom\xE1tica das colunas",onclick:()=>{let{ordemColunas:lo,...Vo}=t.quadro;B({quadro:Vo})}},"Restaurar ordem"):null;ke.replaceChildren(v.el,d("label",{class:"spro-rotulo-inline"},"Limite ",y),Te,d("label",{class:"spro-rotulo-inline"},L," Raias por respons\xE1vel"),...m.colunas==="marcador"?[d("label",{class:"spro-rotulo-inline",title:"Mostra marcadores sem processos, para arrastar cart\xF5es at\xE9 eles"},E," Colunas vazias")]:[],...Yo?[Yo]:[],d("span",{class:"spro-suave"},m.colunas==="marcador"||m.colunas==="responsavel"?"Arraste cart\xF5es ou cabe\xE7alhos das colunas.":"Arraste os cabe\xE7alhos para reordenar as colunas."))}function Zo(m){if(!ao.hidden&&ao.getAttribute("data-qual")===m){ao.hidden=!0;return}if(ao.setAttribute("data-qual",m),ao.hidden=!1,m==="colunas"){ao.replaceChildren(d("strong",{},"Colunas"),...ae.map(I=>{let _=d("input",{type:"checkbox",disabled:I==="processo"});return _.checked=t.colunas.includes(I),_.addEventListener("change",()=>{let F=_.checked?ae.filter(co=>co===I||t.colunas.includes(co)):t.colunas.filter(co=>co!==I);B({colunas:F})}),d("label",{class:"spro-rotulo-linha"},_,` ${jo[I]}`)}),d("button",{type:"button",class:"spro-link",onclick:()=>B({colunas:ie().colunas})},"Restaurar padr\xE3o"));return}let v=d("input",{type:"text",class:"spro-nome",maxlength:"40",placeholder:"Nome da vis\xE3o","aria-label":"Nome da vis\xE3o"}),y=a.find(I=>I.id===n);v.value=y?.nome??"";let E=async(I,_=a)=>{a=I,await o.armazem.gravarVisoes(I,_).catch(()=>W("N\xE3o foi poss\xEDvel sincronizar as vis\xF5es."))},L=async I=>{let _={...t,nome:v.value.trim()||"Minha vis\xE3o",id:I==="atualizar"?n:""},F=ys(a,_,o.novoId);if(!F)return W("Limite de vis\xF5es salvas atingido.");n=F.visao.id,await E(F.lista),W(`Vis\xE3o "${F.visao.nome}" salva.`),Zo("visoes"),Zo("visoes")};ao.replaceChildren(d("strong",{},"Vis\xF5es salvas"),a.length?d("ul",{class:"spro-lista-visoes"},...a.map(I=>d("li",{},d("button",{type:"button",class:`spro-link${I.id===n?" spro-ativa":""}`,onclick:()=>{n=I.id,O.value=I.busca,B({...I,id:""})}},I.nome),d("button",{type:"button",class:"spro-aviso-x","aria-label":`Excluir ${I.nome}`,title:"Excluir",onclick:async()=>{await E(Es(a,I.id),a),n===I.id&&(n=""),Zo("visoes"),Zo("visoes")}},"\xD7")))):d("p",{class:"spro-suave"},"Nenhuma vis\xE3o salva ainda."),d("div",{class:"spro-linha-form"},v,d("button",{type:"button",class:"spro-bt",onclick:()=>void L("nova")},"Salvar como nova"),y&&Ps(t,y)?d("button",{type:"button",class:"spro-bt",onclick:()=>void L("atualizar")},"Atualizar"):null))}function qi(){let m=On(Oe(),t.modo==="quadro"?[...ae]:t.colunas,S());o.baixar(Ln(o.hoje()),dr(m),"text/csv;charset=utf-8"),W(`${m.length-1} processos exportados.`)}function Hi(){let m=Qt(),v=In(e.defaultView?.localStorage),y=Nn(Oe(),S(),{urlBase:m,recebimentos:v});o.baixar($n(o.agora()),Rn(y),"text/csv;charset=utf-8"),W(`${y.length-1} processos exportados.`)}O.addEventListener("input",()=>{let m=O.value;if(o.semDebounce)return B({busca:m});clearTimeout(M),M=setTimeout(()=>B({busca:m}),120)}),O.addEventListener("keydown",m=>{m.key==="Escape"&&(O.value="",B({busca:""}),O.blur())});function la(m){if(D||m.ctrlKey||m.metaKey||m.altKey)return;let v=m.target;if(v&&(/^(input|textarea|select)$/i.test(v.tagName)||v.isContentEditable)||N.hidden)return;let E=m.key;if(x){x=!1,E==="t"?B({modo:"tabela"}):E==="q"&&B({modo:"quadro"});return}let L=Oe().map(_=>_.id),I=c?L.indexOf(c):-1;if(E==="/")m.preventDefault(),O.focus();else if(E==="?")de.hidden=!de.hidden;else if(E==="g")x=!0;else if(E==="Escape")i.size&&Wo([...i],!1);else if((E==="j"||E==="k")&&t.modo==="tabela"&&L.length)c=L[Math.max(0,Math.min(L.length-1,I+(E==="j"?1:-1)))],Eo(),$e.mostrar(c);else if(E==="x"&&c)r.find(F=>F.id===c)&&Wo([c],!i.has(c));else if(E==="Enter"&&c){let _=r.find(F=>F.id===c)?.link;_&&e.defaultView?.location.assign(_)}}e.addEventListener("keydown",la);let Vi=Ns(e,m=>{i=m,Ir(),Eo()}),Fi=o.armazem.aoMudarVisoes(()=>void o.armazem.lerVisoes().then(m=>{a=m}).catch(()=>{})),Nr=new Map;function Rr(){if(D||Ho>0)return;let m=se(e),v=new Map(m.processos.map(E=>[E.id,E])),y=!1;r=r.map(E=>{if(!E.naPaginaAtual)return E;let L=v.get(E.id);if(!L)return E;let I=Le.get(E.id),_=kt(e,E.id),F=Nr.get(E.id);Nr.set(E.id,_);let co=ca(L);if(I){for(let Yo of Object.keys(I))JSON.stringify(L[Yo])===JSON.stringify(I[Yo])&&delete I[Yo];Object.keys(I).length?co={...L,...I}:Le.delete(E.id)}let Te=JSON.stringify(co)===JSON.stringify(E);return Te&&F===_?E:(y=!0,Te?E:co)}),y&&(zr(),Z())}let $r,da=e.defaultView?.MutationObserver,Tr=da?new da(()=>{clearTimeout($r),$r=setTimeout(Rr,o.semDebounce?0:150)}):null,ua=e.querySelector("#frmProcedimentoControlar")??e.body;Tr&&ua&&Tr.observe(ua,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["aria-pressed","aria-label","onmouseover","src","href","class"]});function zr(){let m=ai(e);P.textContent!==m&&(P.textContent=m)}async function ji(){if(!o.fonte)return h=!0,pa(!0);f=!0,Z();let m=()=>o.fonte?.restaurarAoSair?.();e.defaultView?.addEventListener("pagehide",m);let v=await As(o.inicial,o.fonte,{sinal:w.signal,aoProgresso:y=>{p=y,ea(fe().length)},aoSelecao:(y,E,L)=>{Or.set(Go(y,E),L)},aoPagina:y=>{r=[...r,...y],Z()}});e.defaultView?.removeEventListener("pagehide",m),f=!1,h=v.completo,v.erro&&(g=v.erro),pa(v.completo)}function pa(m){l=rt(l,r.map(v=>v.id),o.agora(),m),o.armazem.gravarIdade(l).catch(()=>{}),Z()}async function Gi(){try{let m=await o.armazem.lerEstado();t=m.visao,s=new Set(m.recolhidos),l=Mn(m.idade,o.agora()),u=l.visitaAnterior,a=await o.armazem.lerVisoes()}catch{}l=rt(l,r.map(m=>m.id),o.agora(),!1),C&&await C.carregar(),O.value=t.busca,zr();for(let[m]of r.map(v=>[v.id]))Nr.set(m,kt(e,m));Z(),ji();for(let m of[1200,3500])setTimeout(()=>{zr(),Rr()},m).unref?.()}return{host:N,iniciar:Gi,render:Z,estado:()=>({visao:t,todos:r,selecionados:i,completo:h,carregando:f,filtrados:fe().length}),definirVisao:m=>{t={...t,...m},O.value=t.busca,Z()},fechar(){D=!0,w.abort(),C?.fechar(),pe?.fechar(),clearTimeout(M),clearTimeout(Cr),clearTimeout($r),Tr?.disconnect(),aa?.disconnect(),T(),e.removeEventListener("keydown",la),Vi(),Fi(),N.remove()},mostrar:m=>{N.hidden=!m},definirTema:m=>{N.setAttribute("data-tema",m?"escuro":"claro"),J.classList.toggle("spro-escuro",m)},definirNomesCompletos:m=>{Yt=m,Z()},definirFiltroExterno:m=>{let v=m.trim();v!==me&&(me=v,Z())},sincronizar:Rr,registrarSelecaoParaTeste:(m,v,y)=>void Or.set(Go(m,v),y)}}var vi=`/* Dentro do Shadow DOM: o base.css do sei-comum (tokens) vem antes deste arquivo. */\r
:host { display: block; all: initial; font-family: var(--spro-fonte); }\r
:host([hidden]) { display: none; }\r
.spro-app { --fundo: var(--spro-fundo); display: block; box-sizing: border-box; margin: 4px 0 12px; color: var(--spro-texto); font: 13px/1.4 var(--spro-fonte); }\r
.spro-app *, .spro-app *::before, .spro-app *::after { box-sizing: border-box; }\r
.spro-escuro { color-scheme: dark; }\r
button, input, select { font: inherit; color: inherit; }\r
a { color: var(--spro-destaque); text-decoration: none; }\r
a:hover { text-decoration: underline; }\r
:focus-visible { outline: 2px solid var(--spro-destaque); outline-offset: 1px; }\r
\r
.spro-barra { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 8px; }\r
.spro-busca-caixa { flex: 1 1 260px; min-width: 200px; }\r
.spro-busca { width: 100%; height: 34px; padding: 0 12px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }\r
.spro-busca:focus { border-color: var(--spro-destaque); }\r
.spro-combo-compacto { height: 34px; min-width: 150px; max-width: 220px; }\r
.spro-faixa .spro-combo-compacto { height: 28px; font-size: 12px; min-width: 130px; }\r
.spro-sel-campo, .spro-nome, .spro-num { height: 34px; max-width: 190px; padding: 0 8px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }\r
.spro-num { width: 64px; }\r
.spro-nome { max-width: none; flex: 1; }\r
.spro-bt { display: inline-flex; gap: 6px; align-items: center; height: 34px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); }\r
.spro-bt:hover { background: var(--spro-fundo-2); }\r
.spro-bt-icone { width: 34px; justify-content: center; padding: 0; font-weight: 600; }\r
.spro-bt[hidden] { display: none; }\r
/* Botoes so com icone: o rotulo fica no tooltip (title) e no aria-label. */\r
.spro-barra .spro-bt span, .spro-seg-b span, .spro-lote .spro-bt span { display: none; }\r
.spro-barra .spro-bt, .spro-lote .spro-bt { width: 34px; justify-content: center; padding: 0; }\r
/* O relatorio da unidade leva o nome no botao; em tela estreita fica so o icone. */\r
.spro-barra .spro-bt.spro-bt-rotulo { width: auto; padding: 0 10px; }\r
@media (min-width: 761px) { .spro-barra .spro-bt.spro-bt-rotulo span { display: inline; } }\r
.spro-seg-b { width: 34px; justify-content: center; padding: 0; }\r
.spro-seg { display: inline-flex; border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); overflow: hidden; }\r
.spro-seg-b { display: inline-flex; gap: 6px; align-items: center; height: 32px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 0; }\r
.spro-seg-b[aria-pressed="true"] { background: var(--spro-destaque); color: var(--spro-destaque-texto); }\r
.spro-link { padding: 0; cursor: pointer; background: none; border: 0; color: var(--spro-destaque); }\r
.spro-link:hover { text-decoration: underline; }\r
.spro-ativa { font-weight: 700; }\r
\r
.spro-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px; }\r
.spro-chip { display: inline-flex; gap: 4px; align-items: center; padding: 2px 4px 2px 10px; background: color-mix(in srgb, var(--spro-destaque) 14%, transparent); border-radius: 99px; }\r
.spro-chip-neg { background: color-mix(in srgb, var(--spro-perigo) 16%, transparent); }\r
.spro-chip button, .spro-aviso-x { width: 20px; height: 20px; line-height: 1; cursor: pointer; background: none; border: 0; border-radius: 99px; }\r
.spro-chip button:hover, .spro-aviso-x:hover { background: color-mix(in srgb, currentColor 16%, transparent); }\r
.spro-faixa { display: flex; flex-wrap: nowrap; gap: 6px; align-items: center; margin-bottom: 8px; overflow: hidden; }\r
.spro-rapidos { display: flex; flex: none; flex-wrap: nowrap; gap: 6px; }\r
.spro-faixa .spro-rapido { flex: none; white-space: nowrap; }\r
.spro-faixa .spro-combo-compacto { flex: none; }\r
/* Sem espaco: os filtros rapidos viram so icone (o nome fica na dica). */\r
/* Os tres primeiros (Meus, Recebidos, Gerados) mantem o rotulo sempre. */\r
.spro-faixa-c1 .spro-rapido:nth-child(n+4) .spro-rapido-rotulo { display: none; }\r
.spro-faixa-c1 .spro-rapido:nth-child(n+4) { width: 30px; padding: 0; justify-content: center; }\r
/* Ainda sem espaco: os seletores encolhem e cortam o texto com reticencias. */\r
.spro-faixa-c2 .spro-combo-compacto { flex: 0 1 auto; min-width: 74px; }\r
.spro-faixa-c2 .spro-combo-compacto .spro-combo-texto { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
.spro-rapido { height: 26px; padding: 0 10px; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: 99px; font-size: 12px; }\r
.spro-rapido { display: inline-flex; gap: 5px; align-items: center; }\r
.spro-rapido-perigo .spro-icone { color: var(--spro-perigo); }\r
.spro-rapido-aviso .spro-icone { color: var(--spro-aviso); }\r
.spro-rapido-novo .spro-icone { color: var(--spro-novidade); }\r
.spro-rapido-on .spro-icone { color: inherit; }\r
.spro-rapido-on { color: var(--spro-destaque-texto); background: var(--spro-destaque); border-color: var(--spro-destaque); }\r
.spro-faixa .spro-sel-campo { height: 28px; font-size: 12px; }\r
.spro-quadro-cfg { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin-bottom: 8px; }\r
.spro-rotulo-inline { display: inline-flex; gap: 4px; align-items: center; }\r
.spro-painel, .spro-ajuda-atalhos { display: flex; flex-direction: column; gap: 6px; max-width: 420px; padding: 12px; margin-bottom: 8px; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-2); }\r
.spro-painel[hidden], .spro-ajuda-atalhos[hidden], .spro-lote[hidden], .spro-quadro-cfg[hidden], .spro-chips[hidden] { display: none; }\r
.spro-rotulo-linha { display: flex; gap: 6px; align-items: center; }\r
.spro-linha-form { display: flex; gap: 6px; flex-wrap: wrap; }\r
.spro-lista-visoes { padding: 0; margin: 0; list-style: none; }\r
.spro-lista-visoes li { display: flex; gap: 6px; align-items: center; justify-content: space-between; }\r
kbd { padding: 0 5px; font: 12px var(--spro-mono); background: var(--spro-fundo-3); border: 1px solid var(--spro-borda-forte); border-radius: 4px; }\r
.spro-status { margin: 4px 2px 8px; color: var(--spro-suave); font-size: 12px; }\r
.spro-status-alerta { color: var(--spro-aviso); }\r
.spro-suave { color: var(--spro-suave); }\r
.spro-lote { position: sticky; top: 0; z-index: 5; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; padding: 8px 10px; margin-bottom: 8px; background: var(--spro-fundo); border: 1px solid var(--spro-destaque); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-2); }\r
.spro-lote .spro-bt { height: 30px; }\r
\r
.spro-tabela { background: var(--spro-fundo); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio-g); overflow: hidden; }\r
.spro-cab, .spro-linha { display: grid; align-items: center; column-gap: 8px; padding: 0 10px; }\r
.spro-cab { height: 38px; font-weight: 600; background: var(--spro-fundo-2); border-bottom: 1px solid var(--spro-borda); }\r
.spro-th-b { display: inline-flex; gap: 4px; align-items: center; padding: 0; font-weight: 600; cursor: pointer; background: none; border: 0; }\r
.spro-seta-ordem { color: var(--spro-destaque); font-size: 11px; }\r
/* A altura (68vh por padrao) e a rolagem vem de .spro-altura-rolagem (sei-comum/ui/alturaRedimensionavel.css). */\r
.spro-rolagem { overflow: auto; }\r
.spro-linha { border-bottom: 1px solid var(--spro-borda); }\r
.spro-linha:hover { background: var(--spro-fundo-2); }\r
.spro-sel { background: color-mix(in srgb, var(--spro-destaque) 10%, transparent); }\r
.spro-foco { box-shadow: inset 3px 0 0 var(--spro-destaque); }\r
.spro-c { min-width: 0; overflow: hidden; }\r
.spro-c-marcadores, .spro-c-sinais { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; max-height: 100%; }\r
/* Marcadores: as p\xEDlulas quebram dentro de .spro-pilulas; o l\xE1pis nunca desce para a linha de baixo. */\r
.spro-c-marcadores { flex-wrap: nowrap; }\r
.spro-corta { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
.spro-proc { font-weight: 600; white-space: nowrap; }\r
.spro-novo { font-weight: 800; color: var(--spro-perigo); }\r
.spro-novo:hover { color: var(--spro-perigo); }\r
.spro-novo::before { content: ""; display: inline-block; width: 7px; height: 7px; margin-right: 5px; background: var(--spro-perigo); border-radius: 50%; }\r
.spro-sigilo { margin-left: 6px; padding: 0 5px; font-size: 11px; color: var(--spro-perigo); border: 1px solid currentColor; border-radius: 99px; }\r
.spro-pilulas { display: flex; flex: 0 1 auto; flex-wrap: wrap; gap: 4px; align-items: center; min-width: 0; }\r
.spro-marcador { display: inline-flex; gap: 4px; align-items: center; max-width: 100%; box-sizing: border-box; height: 20px; padding: 0 7px; overflow: hidden; font-size: 12px; text-overflow: ellipsis; white-space: nowrap; background: var(--spro-fundo-3); border-radius: 99px; }\r
.spro-marcador i { flex: none; width: 8px; height: 8px; border-radius: 50%; }\r
.spro-prazo { display: inline-flex; align-items: center; box-sizing: border-box; height: 20px; padding: 0 7px; font-size: 12px; white-space: nowrap; border-radius: 99px; background: var(--spro-fundo-3); }\r
.spro-prazo-atrasado { color: #fff; background: var(--spro-perigo); }\r
.spro-prazo-hoje { color: #fff; background: var(--spro-aviso); }\r
.spro-prazo-noPrazo { background: color-mix(in srgb, var(--spro-ok) 18%, transparent); }\r
.spro-prazo-concluido { color: var(--spro-suave); text-decoration: line-through; }\r
.spro-prio { color: var(--spro-aviso); font-weight: 600; }\r
.spro-sinal { padding: 0 6px; font-size: 11px; color: var(--spro-suave); border: 1px solid var(--spro-borda-forte); border-radius: 99px; white-space: nowrap; }\r
.spro-grupo { display: flex; gap: 12px; align-items: center; padding: 0 10px; background: var(--spro-fundo-2); border-bottom: 1px solid var(--spro-borda); }\r
.spro-tom-perigo > .spro-grupo-b, .spro-tom-perigo .spro-col-titulo { color: var(--spro-perigo); }\r
.spro-grupo-b { display: inline-flex; gap: 6px; align-items: center; font-weight: 700; cursor: pointer; background: none; border: 0; }\r
.spro-grupo-seta { display: inline-flex; transition: transform var(--spro-dur); }\r
.spro-fechado { transform: rotate(-90deg); }\r
.spro-grupo-n { padding: 0 7px; font-size: 11px; font-weight: 600; color: var(--spro-suave); background: var(--spro-fundo-3); border-radius: 99px; }\r
.spro-vazio { padding: 32px 16px; text-align: center; color: var(--spro-suave); }\r
.spro-cb { width: 16px; height: 16px; cursor: pointer; }\r
\r
.spro-quadro { display: flex; flex-direction: column; gap: 14px; }\r
.spro-colunas { display: flex; gap: 10px; padding-bottom: 8px; overflow-x: auto; align-items: flex-start; }\r
.spro-raia-nome { margin-bottom: 6px; font-weight: 700; }\r
.spro-col { flex: 0 0 var(--spro-col-largura, 280px); width: var(--spro-col-largura, 280px); max-height: 70vh; display: flex; flex-direction: column; background: var(--spro-fundo-2); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio-g); }\r
.spro-col-topo { display: flex; gap: 6px; align-items: center; padding: 8px 10px; font-weight: 700; border-bottom: 1px solid var(--spro-borda); }\r
.spro-col-arrastavel { cursor: grab; user-select: none; }\r
.spro-col-arrastavel:active { cursor: grabbing; }\r
.spro-col-alca { color: var(--spro-fraco); font-size: 12px; letter-spacing: -2px; line-height: 1; flex: none; }\r
.spro-col-arrastando { opacity: 0.45; }\r
.spro-col-alvo { outline: 2px solid var(--spro-destaque); outline-offset: -2px; }\r
.spro-col-titulo { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\r
.spro-col-n { padding: 0 7px; font-size: 11px; color: var(--spro-suave); background: var(--spro-fundo-3); border-radius: 99px; }\r
.spro-col-recolher { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 22px; padding: 0; font-size: 14px; font-weight: 700; line-height: 1; color: var(--spro-suave); cursor: pointer; background: none; border: 1px solid transparent; border-radius: var(--spro-raio-p); }\r
.spro-col-recolher:hover { color: var(--spro-texto); background: var(--spro-fundo-3); border-color: var(--spro-borda-forte); }\r
.spro-col-recolhida .spro-col-topo { border-bottom: 0; }\r
.spro-col-recolhida .spro-col-corpo { display: none; }\r
.spro-excedeu { color: #fff; background: var(--spro-perigo); }\r
.spro-col-cheia { border-color: var(--spro-perigo); }\r
.spro-col-trava { color: var(--spro-fraco); display: inline-flex; }\r
.spro-col-corpo { display: flex; flex-direction: column; gap: 8px; padding: 8px; overflow-y: auto; min-height: 60px; }\r
.spro-col-vazia { padding: 18px 0; text-align: center; color: var(--spro-fraco); font-size: 12px; border: 1px dashed var(--spro-borda-forte); border-radius: var(--spro-raio); }\r
.spro-alvo { outline: 2px dashed var(--spro-destaque); outline-offset: -2px; }\r
.spro-cartao { display: flex; flex-direction: column; gap: 6px; padding: 8px 10px; cursor: grab; background: var(--spro-fundo); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-1); }\r
.spro-cartao:hover { border-color: var(--spro-borda-forte); box-shadow: var(--spro-sombra-2); }\r
.spro-arrastando { opacity: 0.45; }\r
.spro-cartao-topo { display: flex; gap: 6px; align-items: center; }\r
.spro-cartao-tipo { font-size: 12px; color: var(--spro-suave); }\r
.spro-cartao-espec { padding: 5px 8px; font-size: 12px; line-height: 1.35; background: rgba(34, 197, 94, 0.14); border: 1px solid rgba(34, 197, 94, 0.28); border-radius: 8px; word-break: break-word; }\r
.spro-escuro .spro-cartao-espec { background: rgba(34, 197, 94, 0.16); border-color: rgba(74, 222, 128, 0.28); }\r
.spro-cartao-anotacao { display: flex; flex-direction: column; gap: 3px; padding: 6px 8px; font-size: 12px; line-height: 1.4; background: rgba(250, 204, 21, 0.2); border: 1px solid rgba(234, 179, 8, 0.35); border-radius: 8px; word-break: break-word; }\r
.spro-cartao-anotacao-editavel { cursor: pointer; transition: border-color var(--spro-dur), background-color var(--spro-dur); }\r
.spro-cartao-anotacao-editavel:hover { background: rgba(250, 204, 21, 0.28); border-color: rgba(202, 138, 4, 0.55); }\r
.spro-escuro .spro-cartao-anotacao { background: rgba(250, 204, 21, 0.16); border-color: rgba(250, 204, 21, 0.3); }\r
.spro-escuro .spro-cartao-anotacao-editavel:hover { background: rgba(250, 204, 21, 0.24); border-color: rgba(250, 204, 21, 0.55); }\r
.spro-cartao-anotacao-prio { border-color: rgba(234, 179, 8, 0.65); }\r
.spro-anot-linha { min-height: 1.2em; }\r
.spro-anot-tarefa { display: flex; gap: 6px; align-items: flex-start; }\r
.spro-anot-check { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 15px; height: 15px; margin-top: 1px; padding: 0; font: 700 11px/1 system-ui; color: #fff; cursor: pointer; background: rgba(255, 255, 255, 0.55); border: 1.6px solid rgba(75, 85, 99, 0.8); border-radius: 3px; }\r
.spro-anot-check:hover { border-color: var(--spro-texto); }\r
.spro-anot-check-on { background: #4b5563; border-color: #4b5563; }\r
.spro-escuro .spro-anot-check { background: rgba(255, 255, 255, 0.08); border-color: rgba(209, 213, 219, 0.7); }\r
.spro-escuro .spro-anot-check-on { background: #9ca3af; border-color: #9ca3af; color: #111827; }\r
.spro-anot-txt { flex: 1; min-width: 0; }\r
.spro-anot-feita .spro-anot-txt { text-decoration: line-through; opacity: 0.72; }\r
.spro-cartao-sinais { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; padding-top: 2px; }\r
.spro-cartao-excl, .spro-cartao-marc-ic { display: inline-flex; align-items: center; justify-content: center; line-height: 0; cursor: default; }\r
.spro-cartao-rodape { display: flex; gap: 6px; align-items: center; justify-content: space-between; }\r
.spro-cartao-acoes { display: inline-flex; gap: 6px; align-items: center; flex-wrap: wrap; }\r
.spro-anot-vazia { padding: 1px 8px; font-size: 12px; color: var(--spro-fraco); cursor: pointer; background: none; border: 1px dashed var(--spro-borda-forte); border-radius: 99px; opacity: 0; }\r
.spro-cartao:hover .spro-anot-vazia, .spro-anot-vazia:focus-visible { opacity: 1; }\r
.spro-anot-vazia:hover { color: var(--spro-texto); border-color: var(--spro-destaque); }\r
.spro-avatar { display: inline-grid; place-items: center; width: 24px; height: 24px; font-size: 10px; font-weight: 700; color: var(--spro-destaque-texto); background: var(--spro-destaque); border-radius: 50%; }\r
.spro-largura-ctrl { display: inline-flex; gap: 4px; align-items: center; }\r
.spro-largura-bt { display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; padding: 0; font-weight: 700; cursor: pointer; background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio-p); }\r
.spro-largura-bt:hover { background: var(--spro-fundo-2); }\r
.spro-largura-range { width: 84px; accent-color: var(--spro-destaque); cursor: pointer; }\r
.spro-largura-val { min-width: 38px; font-size: 11px; color: var(--spro-suave); text-align: right; }\r
\r
.spro-avisos { position: fixed; right: 16px; bottom: 16px; z-index: 2147483000; display: flex; flex-direction: column; gap: 8px; }\r
.spro-aviso { display: flex; gap: 10px; align-items: center; max-width: 420px; padding: 10px 12px; color: var(--spro-texto); background: var(--spro-fundo); border: 1px solid var(--spro-borda-forte); border-radius: var(--spro-raio); box-shadow: var(--spro-sombra-3); }\r
@media (max-width: 760px) { .spro-seg-b span, .spro-bt span { display: none; } .spro-col { flex-basis: min(var(--spro-col-largura, 280px), 85vw); width: min(var(--spro-col-largura, 280px), 85vw); } }\r
@media (prefers-reduced-motion: reduce) { .spro-grupo-seta { transition: none; } }\r
\r
/* ---- Icones dos outros modulos, edicao inline ---- */\r
.spro-icones { display: inline-flex; gap: 2px; align-items: center; margin-right: 6px; vertical-align: middle; }\r
.spro-icones > * { box-sizing: border-box; flex: 0 0 22px; width: 22px; min-width: 0; max-width: 22px; height: 24px; padding: 0 !important; margin: 0 !important; }\r
.spro-slot { display: inline-block; }\r
.spro-acomp { align-items: center; justify-content: center; }\r
.spro-icones button { display: inline-flex; align-items: center; justify-content: center; padding: 2px; cursor: pointer; background: none; border: 0; border-radius: 6px; color: var(--spro-suave); position: relative; }\r
.spro-icones button:hover { background: var(--spro-fundo-3); }\r
.spro-icones .spro-fav-estrela[aria-pressed="true"] { color: var(--spro-estrela); }\r
.spro-acomp { display: inline-flex; color: var(--spro-destaque); }\r
.spro-urgente { margin-left: 6px; padding: 0 6px; font-size: 11px; font-weight: 700; color: #fff; background: var(--spro-perigo); border-radius: 99px; }\r
.spro-linha-urgente { box-shadow: inset 3px 0 0 var(--spro-perigo); }\r
.spro-c-processo { display: flex; align-items: center; min-width: 0; }\r
.spro-c-processo .spro-proc { flex: none; }\r
.spro-editavel { position: relative; display: flex; align-items: center; gap: 4px; }\r
.spro-lapis { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 22px; padding: 0; cursor: pointer; color: var(--spro-suave); background: none; border: 0; border-radius: 6px; opacity: 0; transition: opacity var(--spro-dur); }\r
.spro-linha:hover .spro-lapis, .spro-lapis:focus-visible, .spro-edicao .spro-lapis { opacity: 1; }\r
.spro-lapis:hover { color: var(--spro-destaque); background: var(--spro-fundo-3); }\r
.spro-lapis-ok { color: var(--spro-ok); }\r
.spro-lapis-fixo { cursor: default; pointer-events: none; }\r
.spro-edicao { display: flex; flex: 1; gap: 2px; align-items: center; min-width: 0; }\r
.spro-espec-input { flex: 1; min-width: 0; height: 28px; padding: 0 8px; background: var(--spro-fundo); border: 1px solid var(--spro-destaque); border-radius: var(--spro-raio-p); }\r
.spro-prazo-b { display: inline-flex; padding: 0; cursor: pointer; background: none; border: 0; text-align: left; }\r
.spro-prazo-vazio { padding: 1px 8px; font-size: 12px; color: var(--spro-fraco); border: 1px dashed var(--spro-borda-forte); border-radius: 99px; opacity: 0; }\r
.spro-linha:hover .spro-prazo-vazio, .spro-cartao:hover .spro-prazo-vazio, .spro-prazo-b:focus-visible .spro-prazo-vazio { opacity: 1; }\r
.spro-prazo-b:hover .spro-prazo, .spro-prazo-b:hover .spro-prazo-vazio { outline: 2px solid color-mix(in srgb, var(--spro-destaque) 40%, transparent); }\r
.spro-corta { flex: 1; min-width: 0; }\r
\r
/* ---- Modais de edicao (responsavel, anotacao, marcadores) ---- */\r
.spro-form { display: flex; flex-direction: column; gap: 12px; min-width: min(420px, 80vw); }\r
.spro-campo-rotulo { display: flex; flex-direction: column; gap: 6px; font-weight: 600; }\r
.spro-area { width: 100%; min-height: 120px; padding: 8px 10px; resize: vertical; font: inherit; }\r
.spro-contador { margin-left: auto; font-size: 12px; }\r
.spro-estender { padding: 8px 10px; background: var(--spro-fundo-2); border-radius: var(--spro-raio); }\r
.spro-dialogo-sub { display: block; margin-top: 2px; font-size: 12px; font-weight: 400; color: var(--spro-suave); }\r
.spro-marcadores-lista { display: flex; flex-direction: column; gap: 8px; }\r
.spro-marcador-linha { display: grid; grid-template-columns: minmax(120px, 190px) 1fr auto; gap: 8px; align-items: center; }\r
.spro-vazio-edicao { opacity: 0; font-size: 11px; }\r
.spro-linha:hover .spro-vazio-edicao { opacity: 1; }\r
\r
/* ---- Origem do processo e abrir em nova guia ---- */\r
.spro-origem { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 22px; height: 24px; margin-right: 4px; color: var(--spro-suave); }\r
.spro-origem-recebidos { color: var(--spro-destaque); }\r
.spro-origem-gerados { color: var(--spro-ok); }\r
\r
/* ---- Anotacao em post-it com lista de tarefas ---- */\r
.spro-dialogo-largo { width: min(640px, 94vw); }\r
.spro-dialogo-largo .spro-form { min-width: 0; }\r
.spro-pi { position: relative; display: flex; flex-direction: column; border-radius: 3px; background: linear-gradient(rgb(249, 239, 175), rgb(247, 233, 141)); box-shadow: rgb(0 0 0 / 14%) 0 4px 8px; transition: background 300ms linear; }\r
.spro-pi-prio { background: linear-gradient(rgb(253, 221, 221), rgb(250, 194, 195)); }\r
.spro-pi-prio::after { content: "!"; position: absolute; top: 6px; right: 20px; font: 700 54px/1 var(--spro-fonte); color: #e46f642d; pointer-events: none; }\r
.spro-pi-editor { min-height: 170px; max-height: 46vh; padding: 20px 34px 16px; overflow-y: auto; outline: none; font-size: 14.5px; line-height: 1.55; color: rgb(97, 97, 97); word-break: break-word; white-space: pre-wrap; }\r
.spro-pi-linha { position: relative; min-height: 1.55em; }\r
.spro-pi-linha[data-tarefa] { padding-left: 30px; }\r
.spro-pi-linha[data-tarefa]::before { content: ""; position: absolute; left: 2px; top: 0.28em; width: 16px; height: 16px; box-sizing: border-box; cursor: pointer; border: 1.8px solid rgb(120, 110, 60); border-radius: 4px; background: rgb(255 255 255 / 55%); }\r
.spro-pi-linha[data-tarefa="x"] { text-decoration: line-through; opacity: 0.8; }\r
.spro-pi-linha[data-tarefa="x"]::before { content: "\\2713"; text-align: center; font: 700 13px/13px system-ui; color: #fff; background: #4a8f5a; border-color: #4a8f5a; }\r
.spro-pi-barra { display: flex; gap: 4px; align-items: center; padding: 6px 12px 10px 28px; }\r
.spro-pi-bt { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0; cursor: pointer; color: #4285f4; background: none; border: 0; border-radius: 6px; }\r
.spro-pi-bt:hover { background: rgb(0 0 0 / 7%); }\r
.spro-pi-bt[aria-pressed="true"] { color: #e46e64; background: rgb(228 110 100 / 14%); }\r
.spro-pi-contador { margin-left: auto; font-size: 11px; color: #666; }\r
.spro-pi-estouro { color: var(--spro-perigo); font-weight: 700; }\r
.spro-escuro .spro-pi-editor { color: #4b4b4b; }\r
\r
/* ---- Consulta do andamento (agrupar por data de recebimento, envio, autuacao e unidade de envio) ---- */\r
.spro-andamento { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 8px; padding: 6px 10px; font-size: 12px; color: var(--spro-suave); background: var(--spro-fundo-2); border: 1px solid var(--spro-borda); border-radius: var(--spro-raio); }\r
.spro-andamento[hidden] { display: none; }\r
.spro-andamento progress { flex: 1 1 120px; max-width: 260px; height: 8px; accent-color: var(--spro-destaque); }\r
.spro-andamento .spro-link { display: inline-flex; gap: 4px; align-items: center; }\r
.spro-confirma-andamento p { margin: 0 0 10px; line-height: 1.45; }\r
.spro-confirma-andamento ul { margin: 0 0 10px 18px; padding: 0; }\r
.spro-confirma-andamento .spro-dialogo-rodape { margin-top: 14px; }\r
`;var xi=`/* Botoes "Abrir em nova aba" e "Copiar numero do processo" ao lado do numero (acoesNumeroProcesso.ts). */\r
.spro-nova-guia,\r
.spro-copiar-num {\r
  position: relative;\r
  display: inline-flex;\r
  flex: none;\r
  align-items: center;\r
  justify-content: center;\r
  width: 22px;\r
  height: 22px;\r
  padding: 0;\r
  cursor: pointer;\r
  color: var(--spro-suave);\r
  background: none;\r
  border: 0;\r
  border-radius: 6px;\r
  opacity: 0;\r
  transition: opacity var(--spro-dur);\r
}\r
.spro-nova-guia {\r
  margin-left: 4px;\r
}\r
.spro-copiar-num {\r
  margin-left: 2px;\r
}\r
.spro-acao-num-compacta {\r
  width: 20px;\r
  height: 20px;\r
}\r
.spro-linha:hover .spro-nova-guia,\r
.spro-linha:hover .spro-copiar-num,\r
.spro-lista-item:hover .spro-nova-guia,\r
.spro-lista-item:hover .spro-copiar-num,\r
.spro-lista-item:focus-within .spro-nova-guia,\r
.spro-lista-item:focus-within .spro-copiar-num,\r
.fav-item:hover .spro-nova-guia,\r
.fav-item:hover .spro-copiar-num,\r
.fav-item:focus-within .spro-nova-guia,\r
.fav-item:focus-within .spro-copiar-num,\r
.spro-nova-guia:focus-visible,\r
.spro-copiar-num:focus-visible,\r
.spro-copiar-num.spro-copiado {\r
  opacity: 1;\r
}\r
@media (hover: none) {\r
  .spro-nova-guia,\r
  .spro-copiar-num {\r
    opacity: 1;\r
  }\r
}\r
.spro-nova-guia:hover,\r
.spro-copiar-num:hover {\r
  color: var(--spro-destaque);\r
  background: var(--spro-fundo-3);\r
  text-decoration: none;\r
}\r
.spro-nova-guia:focus-visible,\r
.spro-copiar-num:focus-visible {\r
  outline: none;\r
  box-shadow: var(--spro-anel);\r
}\r
.spro-copiar-num.spro-copiado {\r
  color: var(--spro-ok);\r
}\r
.spro-sr {\r
  position: absolute;\r
  width: 1px;\r
  height: 1px;\r
  margin: -1px;\r
  padding: 0;\r
  overflow: hidden;\r
  clip: rect(0 0 0 0);\r
  white-space: nowrap;\r
  border: 0;\r
}\r
`;var Ai=`/* Altura limitada com rolagem interna e a alca que a redimensiona (alturaRedimensionavel.ts). Usa os tokens de base.css. */\r
.spro-altura-rolagem {\r
  max-height: var(--spro-altura-max, 480px);\r
  overflow: auto;\r
}\r
/* Tabela dentro da area: o cabecalho acompanha a rolagem. */\r
.spro-altura-rolagem > table > thead th {\r
  position: sticky;\r
  top: 0;\r
  z-index: 1;\r
  background: var(--spro-fundo);\r
  box-shadow: inset 0 -1px 0 var(--spro-borda);\r
}\r
.spro-altura-alca {\r
  position: relative;\r
  box-sizing: border-box;\r
  height: 14px;\r
  cursor: ns-resize;\r
  touch-action: none;\r
  user-select: none;\r
  -webkit-user-select: none;\r
  background: var(--spro-fundo-2);\r
  border-top: 1px solid var(--spro-borda);\r
  outline: none;\r
}\r
.spro-altura-alca::before {\r
  position: absolute;\r
  top: 50%;\r
  left: 50%;\r
  width: 44px;\r
  height: 4px;\r
  content: "";\r
  background: var(--spro-borda-forte);\r
  border-radius: 2px;\r
  transform: translate(-50%, -50%);\r
  transition: background var(--spro-dur), width var(--spro-dur);\r
}\r
.spro-altura-alca[data-altura="auto"]::before {\r
  width: 28px;\r
}\r
.spro-altura-alca:hover::before,\r
.spro-altura-alca.spro-altura-arrastando::before {\r
  background: var(--spro-destaque);\r
}\r
.spro-altura-alca:focus-visible {\r
  box-shadow: inset var(--spro-anel);\r
}\r
.spro-altura-alca:focus-visible::before {\r
  background: var(--spro-destaque);\r
}\r
@media (pointer: coarse) {\r
  .spro-altura-alca {\r
    height: 22px;\r
  }\r
}\r
@media (prefers-reduced-motion: reduce) {\r
  .spro-altura-alca::before {\r
    transition: none;\r
  }\r
}\r
`;var yi=`/* Na p\xE1gina do SEI (fora do Shadow DOM): o bot\xE3o alternador e o espa\xE7o da grade. */\r
/* Mesmo tamanho, margem e cor dos botoes vizinhos da barra de titulo (seta de recolher e ordenar os paineis). */\r
.spro-grade-botao { display: inline-flex; flex: none; align-items: center; justify-content: center; margin-left: 4px; padding: 2px; line-height: 0; color: inherit; vertical-align: middle; position: relative; top: -3px; cursor: pointer; background: none; border: 0; border-radius: 6px; }\r
.spro-grade-botao:hover { background: color-mix(in srgb, currentColor 14%, transparent); }\r
.spro-grade-botao[aria-pressed="true"] { background: color-mix(in srgb, currentColor 9%, transparent); }\r
.spro-grade-botao:focus-visible { outline: 2px solid #1f5fbf; outline-offset: 1px; }\r
/* Com a grade ativa a barra de acoes sobe um pouco e ganha respiro antes da barra de ferramentas da grade. */\r
html[data-spro-grade] #collapseControle { margin-top: -6px; margin-bottom: 22px; }\r
#spro-grade { display: block; width: 100%; flex: 0 0 100%; }\r
#spro-grade[hidden], #spro-grade[data-spro-recolhido] { display: none !important; }\r
\r
/* A seta de recolher (do legado) e os outros botoes da barra de titulo ficam na mesma linha de centro. */\r
#divInfraBarraLocalizacao:has(.spro-grade-botao) .spro-fav-recolher { vertical-align: middle; position: relative; top: -3px; }\r
`;var Zd="gradecontrole",Ei="data-spro-pesquisa-rapida";function Yd(){return new URL(location.href).searchParams.get("acao")==="procedimento_controlar"}var le=()=>{let o=xa(document);return o?o==="escuro":!!document.body?.classList.contains("dark-mode")||va(localStorage)},Sr=null,Mo=!1,X=null,Co=null,ce=null,Pi=0,Tt=!1,Pr=null,Si=null,Ko=null,zt=document.readyState!=="loading";function ou(){let o=document.querySelector(vs);return document.getElementById("divTabelaProcesso")??o?.parentElement??null}function qo(o){Co?.pronta(),X?.mostrar(!1),tr(document),o&&o!=="usuario"&&console.warn("[SEI Pro] Grade do controle indispon\xEDvel, usando a vis\xE3o nativa:",o)}function wr(){if(X||!Mo)return;let o=new Ke(location.href,()=>Pe(document,location.href)),e=nt(Pe(document,location.href)),r=e.unidade.id,t=ws({local:_r(chrome.storage.local,"local"),sync:_r(chrome.storage.sync,"sync")},String(r),e.usuario.login);if(["hdnRecebidosPaginaAtual","hdnGeradosPaginaAtual","hdnDetalhadoPaginaAtual"].some(c=>document.getElementById(c)?.value&&document.getElementById(c).value!=="0")&&!sessionStorage.getItem("spro_grade_reset")){try{sessionStorage.setItem("spro_grade_reset","1")}catch{}gt(o.http,Pe(document,location.href)).restaurar().then(()=>location.reload()).catch(()=>qo("pagina intermediaria"));return}try{sessionStorage.removeItem("spro_grade_reset")}catch{}let n=se(document);if(!n.processos.length&&!n.totais.recebidos&&!n.totais.gerados)return Co?.pronta(),qo("caixa vazia");let s=ou();if(!s)return qo("sem ponto de encaixe");let i=n.processos.filter(c=>!c.sigiloso&&c.naPaginaAtual).slice(0,6).map(c=>c.protocolo);X=bi({doc:document,inicial:n,agora:()=>Date.now(),hoje:()=>oe(),eu:e.usuario.login||void 0,armazem:t,fonte:gt(o.http,Pe(document,location.href),n.visao),mover:{marcador:async(c,l)=>void await en(o,c,l,{aplicar:!0}),atribuir:async(c,l)=>void await on(o,c,l,{aplicar:!0})},acoes:()=>Wn(document),css:`${Ea}
${xi}
${Ai}
${vi}`,escuro:le(),baixar:(c,l,u)=>wa(c,l,u),novoId:()=>ya(),extras:i.length?async()=>{let c=async p=>{let f;for(let h of i)try{return await Ga(o,p,h)}catch(g){f=g}return console.warn(`[SEI Pro] Grade: nao foi possivel ler a lista de ${p}`,f instanceof Error?f.message:f),[]},[l,u]=await Promise.all([c("marcadores"),c("usuarios")]);return{marcadores:l.map(p=>p.nome),responsaveis:u.map(p=>{let[f,...h]=p.nome.split(" - ");return{sigla:f.trim(),nome:h.join(" - ").trim()||f.trim()}})}}:void 0,aoVoltarNativa:()=>Me(),enviarAcao:(c,l)=>Xn(document,c,l),editarEspecificacao:async(c,l)=>void await Qa(o,c,{especificacao:l},{aplicar:!0}),abrirPrazo:c=>{document.documentElement.setAttribute("data-spro-prazos-alvo",c),document.dispatchEvent(new CustomEvent("spro-prazos-abrir"))},anotar:async(c,l)=>void await Ya(o,c,l,{aplicar:!0}),consultarAndamento:(c,l)=>Vn(o,c,{sigla:e.unidade.sigla,nome:e.unidade.nome},l),consultarDatasMarcadores:(c,l)=>xs(o,c,l),relatorio:{unidade:e.unidade.sigla,consultar:(c,l)=>Fn(o,c,{sigla:e.unidade.sigla,nome:e.unidade.nome},new Date,l)}}),X.definirNomesCompletos(Tt),eu(X),Si?.(),Si=Aa(document,()=>X?.definirTema(le())),s.before(X.host),Zn(document,X.host),ru(),X.iniciar().then(()=>{Co?.pronta(),Bo(document)&&ut(document)}).catch(c=>qo(String(c)))}function eu(o){Ko?.disconnect();let e=()=>o.definirFiltroExterno(document.documentElement.getAttribute(Ei)??"");e(),Ko=new window.MutationObserver(e),Ko.observe(document.documentElement,{attributes:!0,attributeFilter:[Ei]})}function ru(){Pr?.disconnect();let o=window.MutationObserver,e=!1;Pr=new o(()=>{e||(e=!0,setTimeout(()=>{if(e=!1,!(!X||!Mo||X.host.isConnected&&!!X.host.shadowRoot&&document.querySelectorAll("#spro-grade").length===1||Pi>=6)){Pi+=1,X.fechar(),X=null,Ko?.disconnect(),Ko=null;for(let t of document.querySelectorAll("#spro-grade"))t.remove();(Bo(document)||Mo)&&wr()}},150))}),Pr.observe(document.body??document.documentElement,{childList:!0,subtree:!0})}function Me(){Sr&&(Bo(document)?(Mo=!1,er(localStorage,!1),X?.mostrar(!1),tr(document)):(Mo=!0,er(localStorage,!0),rr(document,le()),X&&X.host.isConnected&&X.host.shadowRoot?(X.mostrar(!0),ut(document)):(X&&(X.fechar(),X=null),Co=ar(qo),Co.iniciarContagem(),wr())),ce?.(),ce=sr(document,()=>Bo(document),Me))}function tu(o){o!==Sr&&(Sr=o,o?(zt&&(ce??=sr(document,()=>Bo(document),Me)),Mo&&(rr(document,le()),Co??=ar(qo),zt&&(Co.iniciarContagem(),wr()))):(Mo=!1,er(localStorage,!1),ce?.(),ce=null,Pr?.disconnect(),Ko?.disconnect(),Ko=null,X?.fechar(),X=null,Co?.pronta(),tr(document)))}function au(){if(!Yd())return;let o=document.createElement("style");o.textContent=yi,(document.head??document.documentElement).append(o),as(localStorage)&&(Mo=!0,rr(document,le()),Co=ar(qo)),is(document,Me),ts(document,le);let e=()=>{zt=!0,Mo&&(Co?.iniciarContagem(),wr()),Sr&&(ce??=sr(document,()=>Bo(document),Me))};document.readyState==="loading"?document.addEventListener("DOMContentLoaded",e,{once:!0}):e();let r=a=>{Tt=ba(a,"nomesusuarios"),X?.definirNomesCompletos(Tt),tu(ha(a,Zd))},t=!1;chrome.storage.onChanged.addListener((a,n)=>{n!=="sync"||!("dataValues"in a)||(t=!0,r(a.dataValues.newValue))}),chrome.storage.sync.get("dataValues").then(a=>{t||r(a.dataValues)}).catch(()=>{Mo&&qo("sem prefer\xEAncias")})}au();})();
