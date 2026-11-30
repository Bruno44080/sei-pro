/* GERADO por editor/build.mjs. NAO EDITE ESTE ARQUIVO. Rode: npm run build */
"use strict";(()=>{function Ee(e,o){let t=e.defaultView?.DOMParser??globalThis.DOMParser,r=new t().parseFromString(`<!doctype html><html><body>${o}</body></html>`,"text/html");return Array.from(r.body.childNodes).map(n=>e.importNode(n,!0))}function go(e,o){if(!e||typeof o!="function")return;let t=e,r=t.__seiProCtxBuilders;if(!r){let n=[];r=t.__seiProCtxBuilders=n,e.addEventListener("contextmenu",i=>{let l=i;if(l.shiftKey)return;let d=[];for(let a of n)try{d=d.concat(a(l.target)||[])}catch{}d.length&&(l.preventDefault(),za(e.ownerDocument,d,l.clientX,l.clientY))})}r.includes(o)||r.push(o)}function za(e,o,t,r){e.getElementById("seiProCtxMenu")?.remove();let n=e.createElement("div");n.id="seiProCtxMenu",n.style.cssText="position:fixed;z-index:2147483647;background:#fff;border:1px solid #ccc;box-shadow:0 2px 8px rgba(0,0,0,.2);border-radius:4px;padding:4px 0;min-width:160px;font:13px sans-serif;",n.style.left=`${t}px`,n.style.top=`${r}px`;for(let l of o){let d=e.createElement("div");d.textContent=l.label,d.style.cssText="padding:6px 14px;cursor:pointer;white-space:nowrap;",d.addEventListener("mouseenter",()=>{d.style.background="#eef"}),d.addEventListener("mouseleave",()=>{d.style.background=""}),d.addEventListener("click",()=>{n.remove(),l.action()}),n.append(d)}e.body.append(n);let i=()=>{n.remove(),e.removeEventListener("mousedown",i)};setTimeout(()=>e.addEventListener("mousedown",i),0)}function Rt(e,o,t){if(typeof t!="function")return;let r=e.__seiProCtx;if(!r){let n={acoes:{},construtores:[]};r=e.__seiProCtx=n;try{e.addMenuGroup("seiProGroup",5)}catch{}e.contextMenu.addListener(i=>{let l=i?.$??null,d=null;for(let a of n.construtores){let c=[];try{c=a(l)||[]}catch{c=[]}for(let s of c){let m=`seiPro_${String(s.label).replace(/[^A-Za-z0-9]/g,"_")}`;n.acoes[m]=s.action,e.getCommand(m)||e.addCommand(m,{exec:()=>(n.acoes[m]?.(),!0)}),e.getMenuItem(m)||e.addMenuItem(m,{label:s.label,command:m,group:"seiProGroup"}),d=d??{},d[m]=o}}return d})}r.construtores.includes(t)||r.construtores.push(t)}var ve=e=>e;function Nt(e,o={}){let t=()=>e.CKEDITOR,r=a=>!!a?.name&&t()?.instances[a.name]===a,n=a=>r(a)&&!a.readOnly,i=a=>ve(a).document?.getBody()?.$??null,l=(a,c)=>{if(!a)return;let s=ve(a);if(s.readOnly){o.fn?.();return}c(s)},d={versao:4,getInstance(a){let c=t();if(!c?.instances)return null;if(r(c.currentInstance))return c.currentInstance;let s=a?.closest?.("div.cke"),m=s?c.instances[s.id.replace("cke_","")]:void 0;if(n(m))return m;if(n(e.oEditor))return e.oEditor;let y=Object.values(c.instances);return y.find(p=>n(p))??y[0]??null},getAllInstances:()=>Object.values(t()?.instances??{}),focus:a=>ve(a).focus(),saveSnapshot:a=>ve(a).fire("saveSnapshot"),withEdit(a,c){let s=ve(a);s.focus(),s.fire("saveSnapshot"),s.fire("lockSnapshot",{dontUpdate:!0});try{c()}finally{s.fire("unlockSnapshot"),s.fire("saveSnapshot")}},insertHtml:(a,c)=>l(a,s=>s.insertHtml(c)),insertText:(a,c)=>l(a,s=>s.insertText(c)),getSelectionElement:a=>ve(a).getSelection()?.getStartElement()?.$??null,getSelectionParagraph(a){return d.getSelectionElement(a)?.closest("p")??null},insertHtmlBefore(a,c,s){l(a,()=>c.before(...Ee(c.ownerDocument,s)))},getToolbarContainer:a=>ve(a).container?.$.querySelector("span.cke_toolbox")??null,getBodyContainer:a=>i(a),findInBody(a,c){let s=i(a);return s?Array.from(s.querySelectorAll(c)):[]},appendToBody(a,c){l(a,s=>{let m=i(s);m&&m.append(...Ee(m.ownerDocument,c))})},transformBodyHtml(a,c){l(a,s=>{let m=i(s);if(!m)return;let y=m.innerHTML,p=c(y);typeof p=="string"&&p!==y&&m.replaceChildren(...Ee(m.ownerDocument,p))})},execCommand:(a,c,s)=>ve(a).execCommand(c,s),applyStyle(a,c){let s=t()?.style;s&&ve(a).applyStyle(new s(c))},getData:a=>ve(a).getData(),setData:(a,c)=>l(a,s=>s.setData(c)),insertElement(a,c){l(a,s=>{let m=t()?.dom?.element.createFromHtml;m&&s.insertElement?s.insertElement(m(c,s.document)):s.insertHtml(c)})},saveSelection:a=>ve(a).getSelection()?.createBookmarks(!0)??null,restoreSelection(a,c){let s=ve(a).getSelection();s&&c&&s.selectBookmarks(c)},getSelectedText:a=>ve(a).getSelection()?.getSelectedText()??"",getSelectedHtml(a){return ve(a).getSelectedHtml?.()?.getHtml?.()??""},on:(a,c,s)=>ve(a).on(c,s),off:(a,c,s)=>ve(a).removeListener(c,s),fire:(a,c,s)=>ve(a).fire(c,s),addContextMenu(a,c){let s=ve(a),m=t();if(m&&s.contextMenu&&typeof s.addMenuItem=="function"){Rt(s,m.TRISTATE_OFF,c);return}go(i(a),c)},waitReady(a){return new Promise((c,s)=>{let m=Date.now(),y=()=>{let p=Object.values(t()?.instances??{}).find(b=>b.status==="ready");if(p)return c(p);if(Date.now()-m>a)return s(new Error("Timeout aguardando CKEditor 4"));setTimeout(y,100)};y()})},somenteLeitura:a=>!!ve(a).readOnly,aoRecusarEscrita(a){o.fn=a},recusarEscrita(){o.fn?.()}};return d}var ge=e=>e,Ba={strike:"strikethrough",strikethrough:"strikethrough"},Fa={strong:"bold",b:"bold",em:"italic",i:"italic",u:"underline",s:"strikethrough",strike:"strikethrough"},ja=0;function qt(e,o={}){let t=e.document,r=p=>Array.from(p.model.document.roots??[]).filter(b=>b.isAttached()&&b.rootName!=="$graveyard"),n=p=>e.INFRA_EDITOR_CONFIG?.rootsAttributes?.[p],i=(p,b)=>{let u=p.editing.view.document.getRoot(b);return u?p.editing.view.domConverter.mapViewToDom(u):null},l=p=>{for(let h of r(p))if(n(h.rootName)?.principal){let S=i(p,h.rootName);if(S)return S}let b=t.querySelector('.ck-editor__editable_inline[aria-label="Corpo do Texto"]');return b||Array.from(t.querySelectorAll(".ck-editor__editable_inline")).reduce((h,S)=>S.childElementCount>(h?h.childElementCount:-1)?S:h,null)},d=p=>{let b=l(p);return b&&r(p).find(u=>i(p,u.rootName)===b)||null},a=p=>p.model.document.selection.getFirstPosition()?.root.rootName??null,c=p=>!!p&&!!n(p)?.somenteLeitura,s=(p,b)=>p.data.toModel(p.data.processor.toView(b)),m=(p,b)=>{let u=ge(p);if(c(a(u)))return o.fn?.();u.model.change(()=>u.model.insertContent(s(u,b),u.model.document.selection))},y={versao:5,getInstance(){let p=t.querySelector(".ck-editor__editable_inline")?.ckeditorInstance;return p&&p.state==="ready"?p:null},getAllInstances(){let p=y.getInstance();return p?[p]:[]},focus:p=>ge(p).focus(),saveSnapshot(){},withEdit(p,b){let u=ge(p);u.focus(),u.model.change(()=>b())},insertHtml:m,insertText(p,b){let u=ge(p);if(c(a(u)))return o.fn?.();u.model.change(h=>u.model.insertContent(h.createText(b)))},getSelectionElement(){let p=e.getSelection?.(),b=p&&p.rangeCount>0?p.anchorNode:null;return b?b.nodeType===1?b:b.parentElement:null},getSelectionParagraph:p=>y.getSelectionElement(p)?.closest("p")??null,insertHtmlBefore(p,b,u){let h=ge(p),S=h.editing.view.domConverter.mapDomToView(b),E=S?h.editing.mapper.toModelElement(S):null;if(E){if(c(E.root?.rootName))return o.fn?.();h.model.change(k=>h.model.insertContent(s(h,u),k.createPositionBefore(E)));return}m(p,u)},getToolbarContainer(p){let b=ge(p).ui?.view?.toolbar?.element;return b?b.querySelector(".ck-toolbar__items")??b:null},getBodyContainer:p=>l(ge(p)),findInBody(p,b){let u=l(ge(p));return u?Array.from(u.querySelectorAll(b)):[]},appendToBody(p,b){let u=ge(p),h=d(u);if(!h)return m(p,b);if(c(h.rootName))return o.fn?.();u.model.change(S=>u.model.insertContent(s(u,b),S.createPositionAt(h,"end")))},transformBodyHtml(p,b){let u=ge(p),h=d(u);if(!h)return;let S=u.data.get({rootName:h.rootName,seiProInterno:!0}),E=b(S);if(typeof E!="string"||E===S)return;let k=u.model.document.selection.getFirstRange(),x=k&&k.start.root.rootName===k.end.root.rootName?{raiz:k.start.root,ps:[...k.start.path],pe:[...k.end.path]}:null,P=u.model.document.selection.isBackward;u.data.set({[h.rootName]:E}),x&&u.model.change(N=>{let B,H;try{B=u.model.createPositionFromPath(x.raiz,x.ps),H=u.model.createPositionFromPath(x.raiz,x.pe)}catch{B=H=N.createPositionAt(x.raiz,"end")}N.setSelection(N.createRange(B,H),{backward:P})})},execCommand(p,b,u){ge(p).execute(Ba[b]??b,u!==void 0?{value:u}:void 0)},applyStyle(p,b){let u=Fa[b.element.toLowerCase()];u&&ge(p).execute(u)},getData(p){let b=ge(p),u=d(b);return u?b.data.get({rootName:u.rootName}):b.data.get()},setData(p,b){let u=ge(p),h=d(u);h?u.data.set({[h.rootName]:b}):u.data.set(b)},insertElement:(p,b)=>y.insertHtml(p,b),saveSelection(p){let b=ge(p),u=`spro-ed:${ja++}`;return b.model.change(h=>{let S=b.model.document.selection.getFirstRange();S&&h.addMarker(u,{range:S,usingOperation:!1})}),u},restoreSelection(p,b){let u=ge(p);if(typeof b!="string")return;let h=u.model.markers.get(b);h&&u.model.change(S=>S.setSelection(h.getRange())),u.model.change(S=>{u.model.markers.has(b)&&S.removeMarker(b)})},getSelectedText:()=>String(e.getSelection?.()??""),getSelectedHtml(){let p=e.getSelection?.();if(!p||p.rangeCount===0)return"";let b=t.createElement("div");return b.append(p.getRangeAt(0).cloneContents()),b.innerHTML},on(p,b,u){if(b==="change")return ge(p).model.document.on("change:data",u);l(ge(p))?.addEventListener(b,u)},off(p,b,u){if(b==="change")return ge(p).model.document.off("change:data",u);l(ge(p))?.removeEventListener(b,u)},fire(p,b,u){l(ge(p))?.dispatchEvent(new CustomEvent(b,{detail:u}))},addContextMenu(p,b){go(l(ge(p)),b)},waitReady(p){return new Promise((b,u)=>{let h=Date.now(),S=()=>{let E=y.getInstance();if(E)return b(E);if(Date.now()-h>p)return u(new Error("Timeout aguardando CKEditor 5"));setTimeout(S,100)};S()})},somenteLeitura:p=>c(a(ge(p))),aoRecusarEscrita(p){o.fn=p},recusarEscrita(){o.fn?.()}};return y}function No(e){return e.document.querySelector(".ck-editor__editable")?5:e.CKEDITOR?.instances?4:0}function $t(e){let o=null,t={},r=()=>{if(o)return o;let l=No(e);return l===5?o=qt(e,t):l===4&&(o=Nt(e,t)),o},n=()=>{let l=r();if(!l)throw new Error("Editor ainda nao detectado (nem CK4 nem CK5)");return l},i=l=>((...d)=>n()[l](...d));return{get versao(){return r()?.versao??0},getInstance:l=>r()?.getInstance(l)??null,getAllInstances:()=>r()?.getAllInstances()??[],focus:i("focus"),saveSnapshot:i("saveSnapshot"),withEdit:i("withEdit"),insertHtml:i("insertHtml"),insertText:i("insertText"),getSelectionElement:i("getSelectionElement"),getSelectionParagraph:i("getSelectionParagraph"),insertHtmlBefore:i("insertHtmlBefore"),getToolbarContainer:i("getToolbarContainer"),getBodyContainer:i("getBodyContainer"),findInBody:i("findInBody"),appendToBody:i("appendToBody"),transformBodyHtml:i("transformBodyHtml"),execCommand:i("execCommand"),applyStyle:i("applyStyle"),getData:i("getData"),setData:i("setData"),insertElement:i("insertElement"),saveSelection:i("saveSelection"),restoreSelection:i("restoreSelection"),getSelectedText:i("getSelectedText"),getSelectedHtml:i("getSelectedHtml"),on:i("on"),off:i("off"),fire:i("fire"),addContextMenu:i("addContextMenu"),somenteLeitura:i("somenteLeitura"),aoRecusarEscrita(l){t.fn=l},recusarEscrita(){t.fn?.()},waitReady(l){let d=Date.now();return new Promise((a,c)=>{let s=()=>{let m=r();if(m)return m.waitReady(Math.max(1,l-(Date.now()-d))).then(a,c);if(Date.now()-d>l)return c(new Error("Editor nao detectado (nem CK4 nem CK5)"));setTimeout(s,100)};s()})}}}var Ot="data-base";function Ht(e,o){let t=e;if(typeof e=="string"){if(!e.trim())return;try{t=JSON.parse(e)}catch{return}}return!Array.isArray(t)||t.length===0?void 0:t.map(n=>n?.configGeral).find(Array.isArray)?.find(n=>n?.name===o)?.value}function zt(e,o){let t=Ht(e,o);return!(t===!1||t===0||t==="")}function Bt(e,o){let t=Ht(e,o);return t===!0||t===1||t==="1"}function Ft(e=localStorage){try{return e.getItem("configBasePro")}catch{return null}}function jt(e,o=localStorage){return zt(Ft(o),e)}function Qt(e,o=localStorage){return Bt(Ft(o),e)}function fo(e){e.style.display="",e.ownerDocument.defaultView?.getComputedStyle?.(e)?.display==="none"&&(e.style.display="block")}function bo(e){e.style.display="none"}var Ut=e=>(e?.nodeType===1?e:e?.parentElement??null)?.closest("p")??null;function Vt(e){let o=()=>e.adaptador.versao===5,t=(r,n)=>{let i=r.editing.view.domConverter.mapDomToView(n);return i?r.editing.mapper.toModelElement(i):null};return{selecionados(r){let n=()=>{let p=e.adaptador.getSelectionParagraph(r);return p?[p]:[]};if(o()){let p=r,u=[...p.model.document.selection.getSelectedBlocks()].map(h=>{let S=p.editing.mapper.toViewElement(h);return S?p.editing.view.domConverter.mapViewToDom(S):null}).filter(h=>!!h&&h.tagName==="P");return u.length?u:n()}let l=e.adaptador.getBodyContainer(r)?.ownerDocument?.getSelection?.();if(!l||l.rangeCount===0||!l.anchorNode)return n();let d=Ut(l.anchorNode),a=Ut(l.focusNode);if(!d&&!a||(d=d??a,a=a??d,!d||!a))return n();if(d===a)return[d];let c=d,s=a;d.compareDocumentPosition(a)&2&&(c=a,s=d);let m=[],y=c;for(let p=0;y&&p<5e3&&(y.tagName.toLowerCase()==="p"&&m.push(y),y!==s);p+=1)y=y.nextElementSibling;return m.length?m:[c]},classeDeEstilo(r,n){return o()?t(r,n)?.getAttribute("estilo")??"":n.getAttribute("class")??""},definirClasse(r,n,i){if(o()){let l=r,d=t(l,n);d&&l.model.change(a=>a.setAttribute("estilo",i,d)),e.win.SeiProGhs?.setEstilos(n,{"text-align":null},r);return}n.removeAttribute("style"),n.setAttribute("class",i)},definirTextAlign(r,n,i){if(o()){e.win.SeiProGhs?.setEstilos(n,{"text-align":i},r);return}n.removeAttribute("style"),n.style.textAlign=i}}}var Qa=[{left:"Texto_Alinhado_Esquerda",center:"Texto_Centralizado",right:"Texto_Alinhado_Direita",justify:"Texto_Justificado"},{left:"Tabela_Texto_Alinhado_Esquerda",center:"Tabela_Texto_Centralizado",right:"Tabela_Texto_Alinhado_Direita",justify:"Tabela_Texto_Justificado"},{left:"Texto_Alinhado_Esquerda_Maiusc",center:"Texto_Centralizado_Maiusculas",right:"Texto_Alinhado_Direita_Maiusc",justify:"Texto_Justificado_Maiusculas"}];function Ua(e,o){let t=Qa.find(r=>Object.values(r).includes(e));return t?t[o]:null}function Va(e,o){let t=e?.closest(".cke_top")?.querySelector(".divAlignText");if(t)return t;for(let r=e?.parentElement??null;r;r=r.parentElement){let n=r.querySelector(".divAlignText");if(n)return n}return o.querySelector(".divAlignText")}var Gt={id:"align",globais(e){let o=Vt(e);return{setAlignText(t,r){let n=e.adaptador.getInstance(t);if(!n||e.adaptador.somenteLeitura(n))return;let i=o.selecionados(n);i.length&&e.adaptador.withEdit(n,()=>{for(let l of i){let d=Ua(o.classeDeEstilo(n,l),r);d?o.definirClasse(n,l,d):o.definirTextAlign(n,l,r)}})},openAlignText(t){if(!t)return;let r=Va(t,e.doc);t.classList.contains("cke_button_on")?(t.classList.replace("cke_button_on","cke_button_off"),r&&bo(r)):(t.classList.remove("cke_button_off"),t.classList.add("cke_button_on"),r&&fo(r))},closeAlignText(){for(let t of e.doc.querySelectorAll(".getAlignButtom"))t.classList.remove("cke_button_on"),t.classList.add("cke_button_off");for(let t of e.doc.querySelectorAll(".divAlignText"))t.style.display="none"}}}};var qo=["contenteditable","spellcheck","data-editor","data-processed","data-complete","data-hveid"],$o=["data-cke-saved-","data-sfc-","data-copy-service"],Oo=["cke_","dark-mode-"],Kt=["contenteditable"],Ga=/<[^>]*\s(on[a-z]+\s*=|(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)\s*=\s*["']?[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html))/i,Wa=/^[\s\u0000- ]*(javascript|vbscript|livescript|data\s*:\s*text\/html)/i,Ka=/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,Ho=(e,o)=>!!e&&e.indexOf(o)!==-1;function ho(e,o,t){let r=n=>{let i=(n&255).toString(16);return i.length===1?`0${i}`:i};return`#${r(e)}${r(o)}${r(t)}`}function Jt(e,o=ho){return e&&e.replace(/rgba?\(\s*(\d+)(?:\s*,\s*|\s+)(\d+)(?:\s*,\s*|\s+)(\d+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)/gi,(t,r,n,i,l,d)=>{let a=Number.parseInt(r,10),c=Number.parseInt(n,10),s=Number.parseInt(i,10),m=l?Number.parseFloat(l)/(d?100:1):1;if(Number.isNaN(m)||m>=1)return o(a,c,s);if(m<=0)return"transparent";let y=p=>Math.round(m*p+(1-m)*255);return o(y(a),y(c),y(s))})}function zo(e,o){return/rgba?\(|cke_protected|data-cke-saved|data-sfc|data-copy-service|data-hveid|dark-mode-|\sspellcheck|\bcke_/i.test(e)||Ga.test(e)?!0:!Ho(o,"contenteditable")&&/\scontenteditable/i.test(e)}function Xt(e,o){for(let t of Array.from(e.childNodes))t.nodeType===8?/cke_protected/.test(t.nodeValue??"")&&o.push(t):t.nodeType===1&&Xt(t,o)}function Zt(e,o,t=ho){let r=[];Xt(e,r);for(let i of r)i.parentNode?.removeChild(i);let n=e.querySelectorAll("*");for(let i=0;i<n.length;i++){let l=n[i];for(let a of qo)Ho(o,a)||l.hasAttribute(a)&&l.removeAttribute(a);for(let a of Array.from(l.attributes)){let c=a.name;if(/^on/i.test(c)||Ka.test(c)&&Wa.test(a.value||"")){l.removeAttribute(c);continue}for(let s of $o)if(c.indexOf(s)===0){l.removeAttribute(c);break}}if(l.classList?.length){for(let a of Array.from(l.classList))for(let c of Oo)if(a.indexOf(c)===0){l.classList.remove(a);break}l.classList.length||l.removeAttribute("class")}let d=l.getAttribute("style");d&&/rgba?\(/i.test(d)&&l.setAttribute("style",Jt(d,t))}return e}function Ja(e,o,t,r=ho){if(typeof e!="string"||e===""||!zo(e,o))return e;let n=new t().parseFromString(`<!doctype html><html><body>${e}</body></html>`,"text/html");return Zt(n.body,o,r),n.body.innerHTML}var to=e=>e,Xa='.cke_button__save, button[data-cke-tooltip-text*="Salvar"], button[aria-label*="Salvar"], #divInfraBarraComandosSuperior button';function Wt(e){let o=e.adaptador,t=e.win,r=()=>e.doc.defaultView?.DOMParser??globalThis.DOMParser,n=(u,h,S)=>typeof t.rgbToHex=="function"?t.rgbToHex(u,h,S):ho(u,h,S),i=()=>Kt,l=(u,h)=>Ja(u,h,r(),n),d=u=>Jt(u,n),a=(u,h)=>Zt(u,h,n);function c(u){let h=u||o.getInstance();if(!h)return!1;let S=o.getData(h),E=l(S,i());return E===S?!1:(o.setData(h,E),typeof t.enableButtonSavePro=="function"&&t.enableButtonSavePro(),!0)}function s(u){let h=to(u);if(!h._limpezaProEmAndamento){h._limpezaProEmAndamento=!0;try{o.transformBodyHtml(u,S=>l(S,i()))}catch{}setTimeout(()=>{h._limpezaProEmAndamento=!1},0)}}function m(u){let h=to(u).dataProcessor;if(!h?.htmlFilter||typeof h.htmlFilter.addRules!="function")return!1;let S=i();return h.htmlFilter.addRules({elements:{$:E=>{let k=E.attributes;if(k){for(let x in k)if(!(!Object.hasOwn(k,x)||Ho(S,x))){if(qo.indexOf(x)!==-1){delete k[x];continue}for(let P of $o)if(P!=="data-cke-saved-"&&x.indexOf(P)===0){delete k[x];break}}if(typeof k.class=="string"){let x=k.class.split(/\s+/).filter(P=>{if(!P)return!1;for(let N of Oo)if(P.indexOf(N)===0)return!1;return!0});x.length?k.class=x.join(" "):delete k.class}typeof k.style=="string"&&/rgba?\(/i.test(k.style)&&(k.style=d(k.style))}}}},{applyToAll:!0}),!0}function y(u){let h=to(u).data;if(!h||typeof h.on!="function")return!1;let S=i();return h.on("get",(E,k)=>{k?.[0]?.seiProInterno||typeof E.return=="string"&&(E.return=l(E.return,S))},{priority:"low"}),!0}function p(u){let h=to(u);h._limpezaProSalvarHook||(h._limpezaProSalvarHook=!0,e.doc.addEventListener("mousedown",S=>{let E=S.target,k=!1;try{k=!!E?.closest?.(Xa)}catch{k=!1}k&&s(u)}))}function b(u){if(!u)return;let h=to(u);if(h._limpezaProRegistrada||(h._limpezaProRegistrada=!0,h.model&&y(u)))return;if(!h.model&&m(u)){o.on(u,"paste",E=>{let k=E;k?.data&&typeof k.data.dataValue=="string"&&(k.data.dataValue=l(k.data.dataValue,i()))});return}o.on(u,"paste",E=>{let k=E;if(k?.data&&typeof k.data.dataValue=="string"){k.data.dataValue=l(k.data.dataValue,i());return}setTimeout(()=>s(u),0)}),p(u);let S=!1;o.on(u,"change",()=>{h._limpezaProEmAndamento||S||(S=!0,setTimeout(()=>{S=!1;let E=o.getData(u);typeof E=="string"&&zo(E,i())&&s(u)},400))})}return{limparHtmlPro:l,rgbParaHexPro:d,limparRaizPro:a,limparEditorPro:c,registrarLimpezaAutomaticaPro:b}}var Yt={id:"auto-cleanup",globais(e){let o=Wt(e);return{ATRIBUTOS_LIXO_PRO:qo,PREFIXOS_ATRIBUTO_LIXO_PRO:$o,PREFIXOS_CLASSE_LIXO_PRO:Oo,ATRIBUTOS_PRESERVADOS_CK4_PRO:Kt,precisaLimparEditorPro:zo,rgbParaHexPro:o.rgbParaHexPro,limparRaizEditorPro:o.limparRaizPro,limparHtmlEditorPro:o.limparHtmlPro,limparEditorPro:o.limparEditorPro,registrarLimpezaAutomaticaPro:o.registrarLimpezaAutomaticaPro}},iniciar(e){if(e.adaptador.versao===5)try{Wt(e).registrarLimpezaAutomaticaPro(e.adaptador.getInstance())}catch{}}};function g(e,o={},...t){let r=document.createElement(e);for(let[n,i]of Object.entries(o))i===void 0||i===!1||(typeof i=="function"?r.addEventListener(n.replace(/^on/,""),i):i===!0?r.setAttribute(n,""):n==="class"?r.className=i:n==="value"&&e==="textarea"?r.value=i:r.setAttribute(n,i));for(let n of t)n!=null&&n!==!1&&r.append(n);return r}var Te={fill:"currentColor",stroke:"none"},er="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1 6L12 17l-5.35 2.85 1-6L3.3 9.6l6-.9z",or={estrela:[["path",{d:er}]],estrelaCheia:[["path",{d:er,fill:"currentColor"}]],alvo:[["circle",{cx:"12",cy:"12",r:"7.5"}],["circle",{cx:"12",cy:"12",r:"3.2"}]],alvoAtivo:[["circle",{cx:"12",cy:"12",r:"6.6"}],["circle",{cx:"12",cy:"12",r:"2.4",fill:"currentColor"}],["path",{d:"M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4"}]],pasta:[["path",{d:"M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"}]],etiqueta:[["path",{d:"M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0z"}],["circle",{cx:"8",cy:"8",r:"1.4",...Te}]],relogio:[["circle",{cx:"12",cy:"12",r:"9"}],["path",{d:"M12 7.2V12l3.2 1.9"}]],nota:[["path",{d:"M6 3.5h9l3.5 3.5v13.5H6z"}],["path",{d:"M9 11h6"}],["path",{d:"M9 15h6"}]],lixeira:[["path",{d:"M4.5 6.5h15"}],["path",{d:"M9.5 6.5V4.8c0-.7.6-1.3 1.3-1.3h2.4c.7 0 1.3.6 1.3 1.3v1.7"}],["path",{d:"M6.8 6.5 7.6 19c0 .8.7 1.5 1.5 1.5h5.8c.8 0 1.5-.7 1.5-1.5l.8-12.5"}]],lapis:[["path",{d:"M17.5 3.5a2.1 2.1 0 0 1 3 3L9 18l-4.5 1.5L6 15z"}],["path",{d:"M15 6l3 3"}]],fechar:[["path",{d:"M18 6 6 18"}],["path",{d:"M6 6l12 12"}]],mais:[["path",{d:"M12 5v14"}],["path",{d:"M5 12h14"}]],busca:[["circle",{cx:"11",cy:"11",r:"6.5"}],["path",{d:"M20.5 20.5l-4.8-4.8"}]],baixar:[["path",{d:"M12 3.5v11"}],["path",{d:"M7.5 10.2 12 14.7l4.5-4.5"}],["path",{d:"M4.5 19.5h15"}]],subir:[["path",{d:"M12 14.5v-11"}],["path",{d:"M7.5 7.8 12 3.3l4.5 4.5"}],["path",{d:"M4.5 19.5h15"}]],copiar:[["rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}],["path",{d:"M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"}]],restaurar:[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h9a7 7 0 0 1 7 7v4"}]],check:[["path",{d:"M20 6.5 9.2 17.3 4 12.1"}]],alerta:[["path",{d:"M10.3 4.4 2.8 17.6a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.4a2 2 0 0 0-3.4 0z"}],["path",{d:"M12 9.5v4"}],["circle",{cx:"12",cy:"16.8",r:"1",...Te}]],menu:[["circle",{cx:"5",cy:"12",r:"1.4",...Te}],["circle",{cx:"12",cy:"12",r:"1.4",...Te}],["circle",{cx:"19",cy:"12",r:"1.4",...Te}]],alca:[["circle",{cx:"9",cy:"6",r:"1.3",...Te}],["circle",{cx:"15",cy:"6",r:"1.3",...Te}],["circle",{cx:"9",cy:"12",r:"1.3",...Te}],["circle",{cx:"15",cy:"12",r:"1.3",...Te}],["circle",{cx:"9",cy:"18",r:"1.3",...Te}],["circle",{cx:"15",cy:"18",r:"1.3",...Te}]],ajustes:[["path",{d:"M4 7h5"}],["path",{d:"M13 7h7"}],["circle",{cx:"11",cy:"7",r:"2.1"}],["path",{d:"M4 17h9"}],["path",{d:"M17 17h3"}],["circle",{cx:"15",cy:"17",r:"2.1"}]],setaCima:[["path",{d:"M12 19V6"}],["path",{d:"M6 12l6-6 6 6"}]],setaBaixo:[["path",{d:"M12 5v13"}],["path",{d:"M18 12l-6 6-6-6"}]],recolher:[["path",{d:"M6 15l6-6 6 6"}]],expandir:[["path",{d:"M6 9l6 6 6-6"}]],local:[["path",{d:"M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11z"}],["circle",{cx:"12",cy:"10",r:"2.3"}]],sino:[["path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"}],["path",{d:"M10 20.5a2 2 0 0 0 4 0"}]],documento:[["path",{d:"M7 3.5h7l4 4v13H7z"}],["path",{d:"M14 3.5v4h4"}]],painel:[["rect",{x:"3.5",y:"4.5",width:"17",height:"15",rx:"2"}],["path",{d:"M14.5 4.5v15"}]],atualizar:[["path",{d:"M19.5 12a7.5 7.5 0 1 1-2.2-5.3"}],["path",{d:"M19.5 4.5v4h-4"}]],nuvem:[["path",{d:"M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9z"}]],chevron:[["path",{d:"M7 9.5l5 5 5-5"}]],pino:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z"}],["path",{d:"M12 13.5v7"}]],pinoCheio:[["path",{d:"M9.5 3.5h5l-.8 5.2 3.3 3.1v1.7H7v-1.7l3.3-3.1z",fill:"currentColor"}],["path",{d:"M12 13.5v7"}]],filtro:[["path",{d:"M4 5.5h16l-6.2 7.3v5.4l-3.6 1.8v-7.2z"}]],ordenar:[["path",{d:"M7.5 4.5v15"}],["path",{d:"M4 16l3.5 3.5L11 16"}],["path",{d:"M16.5 19.5v-15"}],["path",{d:"M13 8l3.5-3.5L20 8"}]],mapa:[["path",{d:"M9 4.5 3.5 6.6v13l5.5-2.1 6 2.1 5.5-2.1v-13L15 6.6z"}],["path",{d:"M9 4.5v13"}],["path",{d:"M15 6.6v13"}]],olho:[["path",{d:"M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"}],["circle",{cx:"12",cy:"12",r:"2.8"}]],camadas:[["path",{d:"M12 3.5 20.5 8 12 12.5 3.5 8z"}],["path",{d:"M3.5 12 12 16.5 20.5 12"}],["path",{d:"M3.5 16 12 20.5 20.5 16"}]],historico:[["path",{d:"M3.8 12.5A8.3 8.3 0 1 0 6.2 6"}],["path",{d:"M3.8 4.2v4.3h4.3"}],["path",{d:"M12 8v4.2l2.8 1.7"}]],pessoa:[["circle",{cx:"12",cy:"8",r:"3.6"}],["path",{d:"M5 20c.9-3.7 3.6-5.6 7-5.6s6.1 1.9 7 5.6"}]],predio:[["path",{d:"M5 20.5v-15a1 1 0 0 1 1-1h7.5a1 1 0 0 1 1 1v15"}],["path",{d:"M14.5 9.5H18a1 1 0 0 1 1 1v10"}],["path",{d:"M3 20.5h18"}],["path",{d:"M8.5 8.5h3"}],["path",{d:"M8.5 12h3"}],["path",{d:"M8.5 15.5h3"}]],brilho:[["path",{d:"M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z"}],["path",{d:"M18.5 16.5v4"}],["path",{d:"M16.5 18.5h4"}]],calendario:[["rect",{x:"4",y:"5.5",width:"16",height:"15",rx:"2"}],["path",{d:"M4 10h16"}],["path",{d:"M8.5 3.5v4"}],["path",{d:"M15.5 3.5v4"}]],cadeado:[["rect",{x:"5.5",y:"10.5",width:"13",height:"10",rx:"2"}],["path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}]],saida:[["path",{d:"M14 4.5h4.5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H14"}],["path",{d:"M10 16l4-4-4-4"}],["path",{d:"M14 12H4.5"}]],planilha:[["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["path",{d:"M4 9.5h16"}],["path",{d:"M4 15h16"}],["path",{d:"M10 9.5V20"}]],mover:[["path",{d:"M4.5 12h14"}],["path",{d:"M13.5 6.5 19 12l-5.5 5.5"}]],sol:[["circle",{cx:"12",cy:"12",r:"3.8"}],["path",{d:"M12 2.8v2M12 19.2v2M2.8 12h2M19.2 12h2M5.5 5.5l1.4 1.4M17.1 17.1l1.4 1.4M5.5 18.5l1.4-1.4M17.1 6.9l1.4-1.4"}]],teclado:[["rect",{x:"3",y:"6.5",width:"18",height:"11",rx:"2"}],["path",{d:"M7 10h.01M10.3 10h.01M13.7 10h.01M17 10h.01M8 14h8"}]],gantt:[["path",{d:"M4 5h9M7 12h11M4 19h7"}],["path",{d:"M3 3v18"}]],demandas:[["circle",{cx:"10",cy:"7.8",r:"3.2"}],["path",{d:"M3.8 19.5a6.2 5.2 0 0 1 11.8-2.6"}],["circle",{cx:"17.6",cy:"17.6",r:"4.2"}],["path",{d:"m15.6 17.7 1.5 1.5 2.5-3"}]],link:[["path",{d:"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"}],["path",{d:"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"}]],novaAba:[["path",{d:"M13.5 4.5H19.5V10.5"}],["path",{d:"M19.5 4.5 11 13"}],["path",{d:"M17.5 14v4a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4"}]],imprimir:[["path",{d:"M7 9V4.5h10V9"}],["rect",{x:"4",y:"9",width:"16",height:"8",rx:"2"}],["path",{d:"M7 14h10v5.5H7z"}]],caneta:[["path",{d:"M14.5 5.5 18.5 9.5"}],["path",{d:"M4.5 19.5 5.6 15 16 4.6a1.5 1.5 0 0 1 2.1 0l1.3 1.3a1.5 1.5 0 0 1 0 2.1L9 18.4z"}],["path",{d:"M13 20h7"}]],cancelar:[["circle",{cx:"12",cy:"12",r:"8.5"}],["path",{d:"M6 6l12 12"}]],duplicar:[["path",{d:"M6.5 3.5h7l4 4v13h-11z"}],["path",{d:"M13.5 3.5v4h4"}],["path",{d:"M12 11.5v5M9.5 14h5"}]],email:[["rect",{x:"3.5",y:"5.5",width:"17",height:"13",rx:"2"}],["path",{d:"M4 7.5l8 6 8-6"}]]},uc=Object.keys(or);function he(e,o=18,t=document){let r="http://www.w3.org/2000/svg",n=t.createElementNS(r,"svg"),i={viewBox:"0 0 24 24",width:String(o),height:String(o),fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true",focusable:"false",class:"spro-icone"};for(let[l,d]of Object.entries(i))n.setAttribute(l,d);for(let[l,d]of or[e]){let a=t.createElementNS(r,l);for(let[c,s]of Object.entries(d))a.setAttribute(c,s);n.append(a)}return n}function Za(e){return e===void 0?[]:"rotulo"in e?[e]:[...e]}function tr(e){let o=[...e.querySelectorAll("dialog[open]")],t=!0;return o.filter(i=>{try{return i.matches(":modal")}catch{return t=!1,!1}}).at(-1)??(t?void 0:o.at(-1))??e.body??e.documentElement}function rr(e,o,t,r,n){let i=e.body??e.documentElement;for(let m of[i,...e.querySelectorAll("dialog")])for(let y of[...m.children])y.classList.contains("spro-aviso")&&y.remove();let l=g("div",{class:"spro-aviso",role:"status"},he("check",16),g("span",{},o),...Za(t).map(m=>g("button",{type:"button",onclick:()=>{l.remove(),m.fazer()}},m.rotulo)));l.setAttribute("popover","manual");let d=()=>{try{l.showPopover?.()}catch{}},a=Date.now()+r,c=()=>{let m=tr(e);m.append(l),d(),m.localName==="dialog"&&m.addEventListener("close",()=>{if(!(!s||!m.contains(l))){if(n&&tr(e).localName!=="dialog"&&n(o,t,Math.max(0,a-Date.now()))){s=!1,l.remove();return}c()}},{once:!0})},s=!0;return c(),setTimeout(()=>{s=!1,l.remove()},r),l}var Ya=".spro-dialogo-corpo :is(input:not([type=hidden]):not([type=radio]):not([type=checkbox]), textarea, .spro-combo, .spro-botao.primario)";function vo(e={}){return({titulo:o,conteudo:t,icone:r,largura:n,aoFechar:i})=>{let l=g("dialog",{class:"spro-dialogo","aria-label":o});n&&(l.style.width=`min(${n}px, calc(100vw - 24px))`);let d=()=>{l.open&&l.close()};return l.append(g("header",{},r?g("span",{class:"spro-dialogo-icone","aria-hidden":"true"},he(r,18)):null,g("h2",{},o),g("button",{type:"button",class:"spro-botao-icone","aria-label":"Fechar",title:"Fechar (Esc)",onclick:d},he("fechar",16))),g("div",{class:"spro-dialogo-corpo"},t)),l.addEventListener("close",()=>{l.remove(),e.aoFechar?.(),i?.()}),document.body.append(l),e.aoAbrir?.(),l.showModal(),l.querySelector(Ya)?.focus({preventScroll:!0}),{fechar:d}}}function nr(e){return(o,t="Confirmar",r="Cancelar")=>new Promise(n=>{let i=!1,l=null,d=g("div",{},g("p",{},o),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>l?.fechar()},r),g("button",{type:"button",class:"spro-botao perigo",onclick:()=>{i=!0,l?.fechar()}},t)));l=e({titulo:"Confirmar",icone:"alerta",conteudo:d,aoFechar:()=>n(i)})})}function ar(e){let o=vo();return(t,r)=>(Fo(t,e),Bo(t),o(r))}function Bo(e){let o=e.documentElement.getAttribute("data-spro-tema")==="escuro";try{o||=!!e.defaultView?.localStorage?.getItem("darkModePro")}catch{}e.documentElement.setAttribute("data-tema",o?"escuro":"claro")}function Fo(e,o){if(e.querySelector('style[data-seipro-editor="base"]'))return;let t=e.createElement("style");t.setAttribute("data-seipro-editor","base"),t.textContent=o,(e.head??e.documentElement).append(t)}var jo="";function Qo(e){jo=e}var re=(e,o)=>ar(jo)(e,o);function xo(e){Fo(e,jo),Bo(e)}function ee(e,o){xo(e),rr(e,o,void 0,7e3)}var ei=new Set(["a","\xE0","algo","algu\xE9m","algum","alguma","algumas","alguns","ao","aos","aquela","aquelas","aquele","aqueles","aquilo","as","\xE0s","cada","certa","certas","certo","certos","com","comigo","como","conosco","consigo","contigo","convosco","cuja","cujas","cujo","cujos","da","das","de","dessa","dessas","desse","desses","desta","destas","do","dos","dum","duma","dumas","duns","e","\xE9","ela","elas","ele","eles","em","entre","essa","essas","esse","esses","esta","estas","este","estes","eu","isso","isto","la","las","lhe","lhes","lo","los","me","mesma","mesmas","mesmo","mesmos","meu","meus","mim","minha","minhas","muita","muitas","muito","muitos","na","nada","n\xE3o","nas","nenhum","nenhuma","nenhumas","nenhuns","ningu\xE9m","no","nos","n\xF3s","nossa","nossas","nosso","nossos","num","numa","numas","nuns","o","onde","os","ou","outra","outras","outrem","outro","outros","para","pela","pelas","pelo","por","pouca","poucas","pouco","poucos","quais","quaisquer","qual","qualquer","quando","quanta","quantas","quanto","quantos","que","quem","s\xE3o","se","seja","sem","seu","seus","si","sob","sobre","sua","suas","tanta","tantas","tanto","tantos","te","teu","teus","ti","toda","todas","todo","todos","tu","tua","tuas","tudo","um","uma","umas","uns","v\xE1ria","v\xE1rias","v\xE1rio","v\xE1rios","voc\xEA","voc\xEAs","vos","v\xF3s","vossa","vossas","vosso","vossos"," "," "," ","","0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"]),ir=new Map([["I",1],["V",5],["X",10],["L",50],["C",100],["D",500],["M",1e3]]);function oi(e){let o=0,t=e.split("");return t.forEach((r,n)=>{let i=ir.get(r),l=ir.get(t[n+1]);o+=i<l?-i:i}),o}function Qe(e){return!e||typeof e!="string"||e.trim()===""?"":e.includes(" ")?e.split(" ").map((o,t)=>o===""?o:ei.has(o.toLowerCase())&&t!==0?o.toLowerCase():oi(o)>0?o.toUpperCase():o[0].toUpperCase()+o.substring(1).toLowerCase()).join(" "):e[0].toUpperCase()+e.substring(1).toLowerCase()}function ae(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var sr={id:"cap-letter",globais:e=>({convertFirstLetter(o){let t=e.adaptador.getInstance(o);if(!t)return;let r=e.adaptador.getSelectedText(t);if(!r||r.trim()===""){ee(e.doc,"Selecione um texto para converter");return}e.adaptador.insertHtml(t,ae(Qe(r)))}})};var lr="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function _e(e){let o=new Uint32Array(Math.max(0,e));crypto.getRandomValues(o);let t="";for(let r of o)t+=lr[r%lr.length];return t}var ti=()=>`<span class="ancoraSei checkboxSEI" data-id="${_e(16)}" style="font-size: 1.5em;font-weight: bold;">&#9744;</span>&nbsp;`,cr={id:"checkbox",globais:e=>({getInsertCheckboxButtom(o){let t=e.adaptador.getInstance(o);t&&e.adaptador.withEdit(t,()=>e.adaptador.insertHtml(t,ti()))}})};function ne(...e){return g("div",{class:"spro-form"},...e)}function ce(e,...o){return g("div",{class:e==="auto"?"spro-grade":`spro-grade ${e}`},...o)}function pe(...e){return g("p",{class:"spro-dica"},...e)}var ri=new Set(["text","number","date","url","search","password","email","tel","file",""]);function ni(e){if(e.nodeType!==1)return e;let o=e,t=o.tagName;return t==="SELECT"?(o.classList.add("spro-campo"),o.hasAttribute("multiple")?o:g("div",{class:"spro-seletor"},o)):((t==="TEXTAREA"||t==="INPUT"&&ri.has(o.getAttribute("type")??""))&&o.classList.add("spro-campo"),o)}function Q(e,o,...t){let r=[e??""];o.opcional&&r.push(" ",g("span",{class:"spro-opcional"},"(opcional)"));let n=e?g(o.para?"label":"div",{class:"spro-rotulo",...o.para?{for:o.para}:{}},g("span",{},...r),o.valor!==void 0?g("span",{class:"spro-valor",...o.para?{"data-valor-de":o.para}:{}},o.valor):null):null;return g("div",{class:o.largo?"spro-grupo spro-largo":"spro-grupo"},n,...t.map(ni),o.dica?g("p",{class:"spro-dica"},o.dica):null)}function Ue(e,o,t){let r=e.querySelector(`[data-valor-de="${o}"]`);r&&(r.textContent=t)}function Go(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo spro-prefixo"},g("span",{},o),e)}function ro(e,o){return e.classList.add("spro-campo"),g("div",{class:"spro-sufixo"},e,g("span",{},o))}function Uo(e){let o=Number(e.getAttribute("min")??0),t=Number(e.getAttribute("max")??100),r=t>o?(Number(e.value)-o)/(t-o)*100:0;e.style.setProperty("--p",`${Math.min(100,Math.max(0,r))}%`)}function no(e){let o=g("input",{type:"range",class:"spro-intervalo",id:e.id,min:String(e.min),max:String(e.max),step:String(e.step),...e.value!==void 0?{value:String(e.value)}:{}});return Uo(o),o.addEventListener("input",()=>Uo(o)),o}function be(e,o,t="checkbox"){return g("label",{class:"spro-caixa"},g("input",{type:t,...e}),g("span",{},o))}function Vo(e){let o=e.parentElement?.querySelector(".spro-cor-hex");o&&(o.textContent=e.value)}function ao(e){let o=g("input",{type:"color",...e}),t=g("label",{class:"spro-cor"},o,g("span",{class:"spro-cor-hex"},e.value));return o.addEventListener("input",()=>Vo(o)),o.addEventListener("change",()=>Vo(o)),t}function Ve(e){for(let o of e.querySelectorAll("input.spro-intervalo"))Uo(o);for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))Vo(o)}function De(e,o,t={}){let r=g("button",{type:"button",class:"spro-botao-texto",...t.id?{id:t.id}:{},...t.expansivel?{"aria-expanded":"false"}:{}},e,t.expansivel?he("chevron",14):null);return r.addEventListener("click",()=>{t.expansivel&&r.setAttribute("aria-expanded",String(r.getAttribute("aria-expanded")!=="true")),o()}),r}function Wo(e,...o){return g("div",{class:"spro-painel",...e},...o)}function $e(e,o={}){return g("div",{class:o.xadrez?"spro-previa xadrez":"spro-previa",...o.vazio?{"data-vazio":o.vazio}:{},...e})}function we(e,o,t,r){let n=new Map,i=new Map,l=a=>{for(let[c]of o){let s=c===a;n.get(c)?.setAttribute("aria-selected",String(s)),n.get(c)?.setAttribute("tabindex",s?"0":"-1"),s?i.get(c)?.removeAttribute("hidden"):i.get(c)?.setAttribute("hidden","")}r?.(a)},d=g("div",{class:"spro-segmentado largo",role:"tablist"});return o.forEach(([a,c],s)=>{let m=g("button",{type:"button",role:"tab",id:`${e}Tab_${a}`,"aria-controls":`${e}Painel_${a}`,"aria-selected":"false",tabindex:"-1",onclick:()=>l(a),onkeydown:y=>{let p=y.key,b=p==="ArrowRight"?1:p==="ArrowLeft"?-1:0,u=o[(s+b+o.length)%o.length]?.[0];!b||!u||(y.preventDefault(),l(u),n.get(u)?.focus())}},c);n.set(a,m),d.append(m),i.set(a,g("div",{role:"tabpanel",id:`${e}Painel_${a}`,"aria-labelledby":`${e}Tab_${a}`,hidden:""},t[a]))}),{barra:d,paineis:[...i.values()],selecionar:l}}function Fe(...e){return ne(...e)}function Se(e,o,t={}){return Q(e,{para:o.id||void 0,...t},o)}function dr(e){return e.nr_sei!==""?`${e.documento} (${e.nr_sei})`:e.documento}var ur=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase(),pr={id:"citacao",globais(e){let o=e.adaptador,t=e.win,r=a=>ee(e.doc,a),n=()=>t.dadosProcessoPro?.listDocumentos??[];function i(a,c=9e3){if(t.checkProcessoSigiloso?.()){r("N\xE3o dispon\xEDvel para processos sigilosos"),o.getInstance(a);return}if(!(c<=0)){if(t.dadosProcessoPro?.listDocumentos!==void 0){o.getInstance(a),l(a);return}setTimeout(()=>i(a,c-100),500)}}function l(a){if(t.checkProcessoSigiloso?.())return;let c=o.getInstance(a);if(!c)return;let s=n().filter(x=>x.documento!==""),m=g("input",{type:"search",id:"filtroCitacao",placeholder:"Filtrar por tipo ou n\xFAmero SEI\u2026",autocomplete:"off"}),y=g("div",{id:"listaCitacao",class:"spro-checklist",role:"group","aria-label":"Documentos do processo"}),p=s.map(x=>{let P=be({value:x.id_protocolo,name:"citacaoDocumento"},dr(x));return P.setAttribute("data-busca",ur(dr(x))),P});y.append(...p);let b=g("p",{class:"spro-dica",id:"resumoCitacao"}),u=()=>p.map(x=>x.querySelector("input")).filter(x=>typeof x.checked=="boolean"?x.checked:x.hasAttribute("checked")).map(x=>x.getAttribute("value")??""),h=()=>{let x=u().length;Ue(E,"filtroCitacao",`${x} ${x===1?"selecionado":"selecionados"}`);let P=ur(m.value.trim()),N=0;for(let B of p)P===""||(B.getAttribute("data-busca")??"").includes(P)?(B.removeAttribute("hidden"),N+=1):B.setAttribute("hidden","");b.textContent=s.length===0?"O processo ainda n\xE3o tem documentos para referenciar.":N===0?"Nenhum documento corresponde ao filtro.":""};m.addEventListener("input",h),y.addEventListener("change",h);let S=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let x=u();if(!x.length){r("Selecione ao menos um documento.");return}x.forEach((P,N)=>{let B=d(P,c);B&&N<x.length-2&&o.insertText(c,", "),B&&N===x.length-2&&o.insertText(c," e ")}),k.fechar()}},"Inserir"),E=ne(Q("Documentos do processo",{para:"filtroCitacao",valor:"0 selecionados"},m),y,b,pe("Cada documento marcado entra no texto como refer\xEAncia, na ordem da lista, separados por v\xEDrgula e \u201Ce\u201D."),g("div",{class:"spro-dialogo-rodape"},S)),k=re(e.doc,{titulo:"Inserir refer\xEAncia de documento do processo",largura:600,conteudo:E});h(),m.focus({preventScroll:!0})}function d(a,c){let s=c??o.getInstance();if(!s)return!1;let m=n().find(S=>S.id_protocolo===a);if(!m?.documento)return!1;let y=t.textoParaHtmlPro??ae,p=m.nr_sei!==""?m.nr_sei:m.documento,b=t.getCitacaoDoc?.()??"SEI n\xBA ",u=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${y(m.id_protocolo)}" style="text-indent:0;">${y(p)}</a></span>`,h=m.nr_sei!==""||t.getConfigValue?.("citacaodoc")==="citacaodoc_4"?`${y(m.documento.trim())}&nbsp;(${b}${u})`:u;return t.htmlLinksProtocoloEditorPro&&(h=t.htmlLinksProtocoloEditorPro(h,s)),o.withEdit(s,()=>o.insertHtml(s,h)),!0}return{getCitacaoDocumento:i,getDialogCitacaoDocumento:l,insertCitacaoDocumento:d}}};var ai="Texto_Justificado_Recuo_Primeira_Linha";function Re(e,o){if(!e)return null;let t=e.nodeType===1?e:e.parentElement;return t?.closest?t.closest(o):null}function mr(e,o){let t=-1,r=e.childNodes;for(let n=0;n<r.length;n++)if(r[n]?.nodeType===1&&(t++,t===o))return n;return 0}var gr=e=>(e?.textContent??"").trim();function ii(e,o,t,r){let n=gr(e.childNodes[mr(e,t)]),i=gr(o.childNodes[mr(o,t)]);return n?i?r==="desc"?i.localeCompare(n,void 0,{numeric:!0}):n.localeCompare(i,void 0,{numeric:!0}):-1:i?1:0}var fr={id:"context-menu",globais(e){let o=e.adaptador,t=e.win,r=b=>{if(typeof t.hasSelection=="function")try{return!!t.hasSelection(b)}catch{}return o.getSelectedText(b).length>0},n=b=>o.somenteLeitura(b)?(o.recusarEscrita(),!0):!1;function i(b){typeof t.openDialogSyleTable=="function"?t.openDialogSyleTable(b):typeof t.getSyleSelectedTable=="function"&&t.getSyleSelectedTable(null)}let l=(b,u)=>Re(u,"table")??Re(o.getSelectionElement(b),"table");function d(b,u){let h=l(b,u);if(!h||n(b))return;let S=o.versao===5?e.doc:h.ownerDocument,E=S.createElement("p");E.className=ai,E.append(S.createElement("br")),o.withEdit(b,()=>{o.versao===5?o.insertHtmlBefore(b,h.nextElementSibling??h,E.outerHTML+h.outerHTML):h.after(E,h.cloneNode(!0))})}function a(b,u,h){let S=Re(u,"td,th")??Re(o.getSelectionElement(b),"td,th"),E=Re(u,"table")??Re(o.getSelectionElement(b),"table");if(!S||!E||n(b))return;let k=0;for(let P=S.previousElementSibling;P;P=P.previousElementSibling)k++;let x=E.querySelector("tbody")??E;o.withEdit(b,()=>{let P=Array.from(x.childNodes).filter(N=>N.nodeType===1);P.sort((N,B)=>ii(N,B,k,h));for(let N of P)x.appendChild(N)})}function c(b,u){if(o.versao===5){typeof t.alertaBoxPro=="function"&&t.alertaBoxPro("Info","info-circle","Bloquear Edi\xE7\xE3o ainda n\xE3o est\xE1 dispon\xEDvel no editor do SEI 5.");return}let h=Re(u,"p")??o.getSelectionParagraph(b);if(!h||n(b))return;let S=h;try{let k=o.getBodyContainer(b)?.ownerDocument,x=k?.getSelection?.()??k?.defaultView?.getSelection?.()??null,P=Re(x?.focusNode,"p");P&&(S=P)}catch{}o.withEdit(b,()=>{let E=h;for(let k=0;E&&k<5e3;k++){let x=E.getAttribute("contenteditable")==="false";if(E.setAttribute("contenteditable",x?"true":"false"),E===S)break;E=E.nextElementSibling}})}function s(b){b&&o.addContextMenu(b,u=>o.versao===5?[]:Re(u,"p")&&r(b)?[{label:"Bloquear Edi\xE7\xE3o",action:()=>c(b,u)}]:[])}function m(b){b&&o.addContextMenu(b,u=>Re(u,"tr")?[{label:"Adicionar Estilo",action:()=>i(b)},{label:"Duplicar Tabela",action:()=>d(b,u)},{label:"Classificar A \u2192 Z",action:()=>a(b,u,"asc")},{label:"Classificar Z \u2192 A",action:()=>a(b,u,"desc")}]:[])}function y(b){let u=b;if(!u||u.__seiProCtxIniciado)return;u.__seiProCtxIniciado=!0,m(u),typeof t.menuCopyStyle=="function"&&t.menuCopyStyle(u),s(u),(typeof t.restrictConfigValue=="function"?!!t.restrictConfigValue("ferramentasia"):!1)&&typeof t.menuPlataformAI=="function"&&t.menuPlataformAI(u),e.checkOpcao("editarimagens")&&typeof t.editImgPro=="function"&&t.editImgPro(u)}function p(){let b=(o.getAllInstances()||[]).filter(u=>u&&!u.readOnly);if(!b.length){let u=o.getInstance();u&&(b=[u])}for(let u of b)y(u)}return{menuBlockEdition:s,tableSorterPro:m,initContextMenuPro:p}}};var Ko="copyStylePro",Jo="cke_copyformatting_active",br=/^(?:#[0-9a-f]{3,8}|rgba?\(\s*\d{1,3}(?:\.\d+)?\s*(?:,\s*\d{1,3}(?:\.\d+)?\s*){2,3}\)|[a-z]{3,30})$/i,si="rgb(251, 251, 254)";function li(e){let o=e.ownerDocument.defaultView?.getComputedStyle?.(e),t=Number.parseFloat(o?.fontSize??""),r=!!e.ownerDocument.documentElement.classList.contains("dark-mode"),n=!!e.closest("sub")||!!e.closest("sup");return{fontSize:Number.isNaN(t)||t===16&&n?!1:t,color:!o?.color||o.color==="rgb(0, 0, 0)"||o.color===si&&r?!1:o.color,backgroundColor:!o?.backgroundColor||o.backgroundColor==="rgba(0, 0, 0, 0)"?!1:o.backgroundColor,bold:!!e.closest("strong, b"),underline:!!e.closest("u"),italic:!!e.closest("em, i"),strike:!!e.closest("s, strike, del"),subscript:!!e.closest("sub"),superscript:!!e.closest("sup")}}var hr={id:"copy-style",globais(e){let o=e.adaptador,t=()=>e.win.sessionStorage,r=()=>{try{return JSON.parse(t().getItem(Ko)??"null")}catch{return null}},n=s=>o.getSelectedHtml(s).trim()!==""||o.getSelectedText(s).trim()!=="",i=s=>!!o.getBodyContainer(s)?.classList.contains(Jo),l=s=>{for(let m of e.doc.querySelectorAll(".getCopyStyleButtom"))s==="desabilitar"?m.classList.add("cke_button_disabled"):s==="habilitar"?m.classList.remove("cke_button_disabled"):(m.classList.toggle("cke_button_on",s),m.classList.toggle("cke_button_off",!s))};function d(){let s=o.getInstance();s&&o.getBodyContainer(s)?.classList.remove(Jo),t().removeItem(Ko),l(!1)}function a(s){let m=s??o.getInstance();if(!m)return;if(i(m)){d();return}let y=o.getSelectionElement(m);y&&(t().setItem(Ko,JSON.stringify(li(y))),o.getBodyContainer(m)?.classList.add(Jo),l(!0))}function c(){let s=o.getInstance();if(!s)return;let m=n(s),y=i(s);l(m||y?"habilitar":"desabilitar");let p=r();if(!(p&&m&&y))return;o.withEdit(s,()=>{o.execCommand(s,"removeFormat");for(let[h,S]of[[p.bold,"bold"],[p.underline,"underline"],[p.italic,"italic"],[p.strike,"strike"],[p.subscript,"subscript"],[p.superscript,"superscript"]])h===!0&&o.execCommand(s,S);let u=[];if(typeof p.backgroundColor=="string"&&br.test(p.backgroundColor)&&u.push(`background-color: ${p.backgroundColor}`),typeof p.fontSize=="number"&&Number.isFinite(p.fontSize)&&p.fontSize>0&&p.fontSize<400&&u.push(`font-size: ${p.fontSize}px`),typeof p.color=="string"&&br.test(p.color)&&u.push(`color: ${p.color}`),u.length){let h=o.getSelectedHtml(s);h!==""&&o.insertHtml(s,`<span style="${u.join("; ")}">${h}</span>`)}}),!!e.win.event?.altKey||d()}return{setCopyStyle(s){let m=o.getInstance(s);m&&a(m)},actionCopyStyle:a,getCopyStyle:r,applyCopyStyle:c,removeCopyStyle:d,menuCopyStyle(s){s&&o.addContextMenu(s,m=>o.versao===5?[]:m?.closest("p")&&n(s)?[{label:"Copiar formata\xE7\xE3o",action:()=>a(s)}]:[])}}}};var vr=[["processo","N\xFAmero do processo","com link"],["processo_texto","N\xFAmero do processo","sem link"],["autuacao","Data de autua\xE7\xE3o do processo","formato DD/MM/AAAA"],["tipo","Tipo do processo"],["especificacao","Especifica\xE7\xE3o do processo"],["assuntos","Classifica\xE7\xE3o por assuntos do processo","separados por v\xEDrgula"],["assuntos_lista","Classifica\xE7\xE3o por assuntos do processo","em formato de lista"],["interessados","Interessados do processo","separados por v\xEDrgula"],["interessados_lista","Interessados do processo","em formato de lista"],["observacoes","Observa\xE7\xF5es do processo","separadas por v\xEDrgula"],["observacoes_lista","Observa\xE7\xF5es do processo","em formato de lista"],["observacao","Observa\xE7\xE3o da unidade atual"],["acesso","N\xEDvel de acesso do processo"],["acesso_texto","N\xEDvel de acesso do processo","sem \xEDcone"],["documentos","Lista de todos os documentos do processo","separados por v\xEDrgula"],["totaldocumentos","N\xFAmero de documentos do processo"],["documentos_lista","Lista de todos os documentos do processo","em formato de lista"],["hoje","Data de hoje","formato [dia] de [m\xEAs] de [ano]"],["ano","Ano corrente","4 d\xEDgitos [YYYY]"],["qrcode","QR Code do link para acesso ao processo (SEI interno)"]],xr=[["assunto1","Primeiro assunto do processo"],["assunto3","Terceiro assunto do processo"],["interessado1","Primeiro interessado do processo"],["interessado4","Quarto interessado do processo"],["observacao1","Primeira observa\xE7\xE3o do processo"],["observacao2","Segunda observa\xE7\xE3o do processo"],["documento1","Primeiro documento do processo"],["documento5","Quinto documento do processo"],["documento+1","Pr\xF3ximo documento do processo em rela\xE7\xE3o ao atual"],["documento+3","Terceiro documento do processo em rela\xE7\xE3o ao atual"],["documento-1","Primeiro documento do processo anterior ao atual"],["documento-6","Sexto documento do processo anterior ao atual"],["hoje+1","Amanh\xE3","formato [dia] de [m\xEAs] de [ano]"],["hoje-1","Ontem","formato [dia] de [m\xEAs] de [ano]"],["hoje+7","Data daqui a 7 dias","formato [dia] de [m\xEAs] de [ano]"],["hoje-5","Data de 5 dias atr\xE1s","formato [dia] de [m\xEAs] de [ano]"]],ci=new Set([...vr,...xr].map(([e])=>e.replace(/[^a-zA-Z_]+/g,""))),di={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:"\xA0"};function ui(e){return e.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi,(o,t,r,n)=>t?String.fromCodePoint(Number.parseInt(t,16)):r?String.fromCodePoint(Number(r)):n&&di[n.toLowerCase()]||o)}var pi=/[\u0300-\u036f]/g,mi=e=>e.normalize("NFD").replace(pi,""),yr={id:"dados-processo",globais(e){let o=e.adaptador,t=e.win,r=c=>ee(e.doc,c),n=()=>String(t.siglaUnidadeAtual??""),i=()=>{let c=t.dadosProcessoPro?.propProcesso?.txaTagsObservacoes??[];return c.find(s=>s.unidade===n())??c.find(s=>s.unidade==="")};function l(c,s=9e3){if(t.checkProcessoSigiloso?.()){o.getInstance(c),r("N\xE3o dispon\xEDvel para processos sigilosos");return}if(s<=0)return;let m=t.dadosProcessoPro;if(m?.propProcesso!==void 0&&m.listDocumentos!==void 0&&(t.arrayDadosEditor?.().length??0)>0){d(c);return}setTimeout(()=>{if(t.dadosProcessoPro?.propProcesso===void 0){let y=t.getDadosProcessoSession?.();y&&(t.dadosProcessoPro=y)}l(c,s-100)},500)}function d(c){if(c===void 0||t.checkProcessoSigiloso?.())return;let s=o.getInstance(c);if(!s)return;try{t.setParamEditor?.(c)}catch{}let m=t.arrayDadosEditor?.()??[],y=g("select",{id:"listDados"},...m.map(([I,R])=>g("option",{value:String(R??"")},ui(String(I??""))||"Selecione um dado\u2026"))),p=Q("Dado do processo",{para:"listDados",dica:"O valor escolhido entra no documento, no ponto do cursor."},y),u=o.findInBody(s,"p").map(I=>I.textContent??"").join(" "),h=t.getHashTagsPro?.(u).length??0,S=g("div",{id:"tabReplaceTag_result",class:"spro-nota"});S.append(g("label",{},`${h} ${h===1?"campo din\xE2mico detectado":"campos din\xE2micos detectados"} no documento.`));let E=g("button",{type:"button",class:"spro-botao",onclick:()=>t.replaceDadosEditor?.(E)},"Substituir campos din\xE2micos"),k=ne(pe("Troca as #hashtags j\xE1 digitadas no documento (como #processo ou #hoje) pelos valores reais do processo."),g("div",{},E),S),x=g("input",{type:"text",id:"dinNome",placeholder:"ex.: gestor ou prazo_resposta",autocomplete:"off",spellcheck:"false"}),P=g("input",{type:"text",id:"dinValor",placeholder:"Texto que substitui o campo",autocomplete:"off"}),N=g("div",{id:"tabNewDynamicField_alert",class:"spro-nota",hidden:""}),B=g("div",{id:"tabNewDynamicField_result",class:"spro-lista-campos","data-vazio":"Nenhum campo personalizado nesta unidade ainda"}),H=I=>{N.replaceChildren(g("label",{},I)),N.removeAttribute("hidden")},O=(I,R)=>{let q=g("div",{class:"spro-linha-campo","data-tag":I,"data-valor":R});return q.append(g("b",{class:"spro-hash"},`#${I}`),g("span",{class:"spro-linha-valor"},R),g("div",{class:"spro-linha-acoes"},g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Editar","aria-label":`Editar #${I}`,onclick:()=>W(q)},he("lapis",15)),g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Remover","aria-label":`Remover #${I}`,onclick:()=>K(q)},he("lixeira",15)))),q};for(let I of i()?.tags??[])B.append(O(I.name,I.value));function F(){for(let j of[...y.querySelectorAll("option")])(j.textContent??"").trim().startsWith("Personalizado")&&j.remove();let I=[...B.querySelectorAll(".spro-linha-campo")].map(j=>({name:j.getAttribute("data-tag")??"",value:j.getAttribute("data-valor")??""})),R="";for(let{name:j,value:X}of I){let oe=t.textoParaHtmlPro?t.textoParaHtmlPro(X):X;y.append(g("option",{value:oe},`Personalizado (${n()}) #${j}: ${X}`)),R+=`#${j}: ${X}
`}let q=t.dadosProcessoPro?.propProcesso;for(let j of q?.txaTagsObservacoes??[])j.unidade===n()&&(j.tags=I);let z=q?.txaObservacoes?.find(j=>j.unidade===n())?.observacao;t.updateDadosProcesso?.("txaObservacoes",z!=null?R+z:R)}function K(I){I.remove(),F(),H("Campo din\xE2mico exclu\xEDdo com sucesso.")}function W(I){x.value=I.getAttribute("data-tag")??"",P.value=I.getAttribute("data-valor")??"",P.focus()}function J(){N.setAttribute("hidden","");let I=X=>t.removeAcentos?t.removeAcentos(X):mi(X),R=x.value.trim(),q=R===""?"":I(R.split(":")[0]?.replace("#","")??"").replace(/ /g,"").toLowerCase().trim(),z=P.value.trim();if(q===""||z===""){H("Informe o nome e o valor do campo.");return}if(ci.has(q)){H("Esse nome \xE9 reservado para uso interno (veja a aba Lista de campos). Escolha outro.");return}let j=[...B.querySelectorAll(".spro-linha-campo")].find(X=>X.getAttribute("data-tag")===q);j?j.replaceWith(O(q,z)):B.prepend(O(q,z)),x.value="",P.value="",F(),H("Campo din\xE2mico salvo com sucesso.")}let M=g("button",{type:"button",id:"buttonNewDynamicField",class:"spro-botao",onclick:J},"Salvar campo"),C=ne(pe("Crie campos pr\xF3prios, como #gestor, para usar nos documentos deste processo. Ficam salvos nas observa\xE7\xF5es da unidade."),Q("Nome do campo",{para:"dinNome",dica:"Sem acentos nem espa\xE7os."},Go(x,"#")),Q("Valor do campo",{para:"dinValor"},P),g("div",{},M),N,Q("Campos salvos",{},B)),f=(I,R)=>Q(I,{},g("div",{class:"spro-lista-campos spro-referencia"},...R.map(([q,z,j])=>g("div",{class:"spro-linha-campo"},g("b",{class:"spro-hash"},`#${q}`),g("span",{class:"spro-linha-valor"},z,j?g("em",{},` (${j})`):null))))),v=ne(f("Campos dispon\xEDveis",vr),f("Campos avan\xE7ados (posi\xE7\xE3o ou data relativa)",xr)),T=null,L=we("dados",[["inserir","Inserir dados"],["substituir","Substituir campos"],["personalizados","Personalizados"],["lista","Lista de campos"]],{inserir:p,substituir:k,personalizados:C,lista:v},I=>{T&&(I==="inserir"?T.removeAttribute("hidden"):T.setAttribute("hidden",""))}),w=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let I=y.value;if(!I){r("Escolha o dado a inserir.");return}a(I,s),_.fechar()}},"Inserir");T=g("div",{class:"spro-dialogo-rodape"},w);let _=re(e.doc,{titulo:"Dados do processo",largura:700,conteudo:g("div",{class:"spro-form"},L.barra,g("div",{},...L.paineis),T)});L.selecionar("inserir"),y.focus({preventScroll:!0})}function a(c,s){let m=s??o.getInstance();if(!m)return;let y=t.htmlLinksProtocoloEditorPro?t.htmlLinksProtocoloEditorPro(c,m):c;o.withEdit(m,()=>o.insertHtml(m,y))}return{getDadosEditor:l,getDialogDadosEditor:d,insertDadosEditor:a}}};var gi=[["Afrikaans",["af-ZA"]],["Bahasa Indonesia",["id-ID"]],["Bahasa Melayu",["ms-MY"]],["Catal\xE0",["ca-ES"]],["\u010Ce\u0161tina",["cs-CZ"]],["Deutsch",["de-DE"]],["English",["en-AU","Australia"],["en-CA","Canada"],["en-IN","India"],["en-NZ","New Zealand"],["en-ZA","South Africa"],["en-GB","United Kingdom"],["en-US","United States"]],["Espa\xF1ol",["es-AR","Argentina"],["es-BO","Bolivia"],["es-CL","Chile"],["es-CO","Colombia"],["es-CR","Costa Rica"],["es-EC","Ecuador"],["es-SV","El Salvador"],["es-ES","Espa\xF1a"],["es-US","Estados Unidos"],["es-GT","Guatemala"],["es-HN","Honduras"],["es-MX","M\xE9xico"],["es-NI","Nicaragua"],["es-PA","Panam\xE1"],["es-PY","Paraguay"],["es-PE","Per\xFA"],["es-PR","Puerto Rico"],["es-DO","Rep\xFAblica Dominicana"],["es-UY","Uruguay"],["es-VE","Venezuela"]],["Euskara",["eu-ES"]],["Fran\xE7ais",["fr-FR"]],["Galego",["gl-ES"]],["Hrvatski",["hr_HR"]],["IsiZulu",["zu-ZA"]],["\xCDslenska",["is-IS"]],["Italiano",["it-IT","Italia"],["it-CH","Svizzera"]],["Magyar",["hu-HU"]],["Nederlands",["nl-NL"]],["Norsk bokm\xE5l",["nb-NO"]],["Polski",["pl-PL"]],["Portugu\xEAs",["pt-BR","Brasil"],["pt-PT","Portugal"]],["Rom\xE2n\u0103",["ro-RO"]],["Sloven\u010Dina",["sk-SK"]],["Suomi",["fi-FI"]],["Svenska",["sv-SE"]],["T\xFCrk\xE7e",["tr-TR"]],["\u0431\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",["bg-BG"]],["P\u0443\u0441\u0441\u043A\u0438\u0439",["ru-RU"]],["\u0421\u0440\u043F\u0441\u043A\u0438",["sr-RS"]],["\uD55C\uAD6D\uC5B4",["ko-KR"]],["\u4E2D\u6587",["cmn-Hans-CN","\u666E\u901A\u8BDD (\u4E2D\u56FD\u5927\u9646)"],["cmn-Hans-HK","\u666E\u901A\u8BDD (\u9999\u6E2F)"],["cmn-Hant-TW","\u4E2D\u6587 (\u53F0\u7063)"],["yue-Hant-HK","\u7CB5\u8A9E (\u9999\u6E2F)"]],["\u65E5\u672C\u8A9E",["ja-JP"]],["Lingua lat\u012Bna",["la"]]],fi=[[" abre par\xEAnteses ","("],[" fecha par\xEAnteses ",")"],[" abre colchete ","["],[" fecha colchete ","]"],[" abre aspas ",'"'],[" fecha aspas ",'"'],[" espa\xE7o "," "],[" aspas ",'"'],[" travess\xE3o "," \u2013 "],[" tra\xE7o ","- "],[" ponto e v\xEDrgula ","; "],[" dois pontos ",": "],[" 2 pontos ",": "],[" ponto ",". "],[" v\xEDrgula ",", "]];function Er(e){for(let[r,n]of fi)e.includes(r)&&(e=e.replace(r,n));let o=Array.from(e.trim())[0];return(o===","||o===";"||o===":"||o==="-"||o==="."?"":" ")+e.trim()}var bi=["nova linha","ponto final","novo par\xE1grafo"],Xo=class{constructor(o,t,r,n,i){this._langs=o;this.amb=r;this.A=n;this.editor=i;this.iniciarServico(),t!==void 0&&this.setDialectByCulture(t)}_currentCulture={val:"pt-BR",langVal:19};_recognizing=!1;_recognition=null;_start_timestamp=0;isUnlockedService(){return"webkitSpeechRecognition"in this.amb.win||"SpeechRecognition"in this.amb.win}iniciarServico(){if(!this.isUnlockedService())return;let o=this.amb.win,t=o.webkitSpeechRecognition??o.SpeechRecognition;if(!t)return;let r=new t;r.continuous=!0,r.interimResults=!1,r.onstart=()=>this.onStart(),r.onerror=()=>this.onError(),r.onend=()=>this.onEnd(),r.onresult=n=>this.onResult(n),r.onspeechstart=()=>{},r.onspeechend=()=>this.updateIcons(),this._recognition=r}updateIcons(){let{doc:o,base:t}=this.amb,r=this._recognizing,n=r?`url('${t}icons/editor/webspeech-enable.gif')`:`url('${t}icons/editor/webspeech.png')`;for(let i of o.querySelectorAll(".cke_button__ditado_icon"))i.style.setProperty("background",n);for(let i of o.querySelectorAll(".getDitadoButton"))i.classList.add(r?"cke_button_on":"cke_button_off"),i.classList.remove(r?"cke_button_off":"cke_button_on")}onStart(){this._recognizing=!0,this.updateIcons()}onError(){this.updateIcons()}onEnd(){this._recognizing=!1,this.updateIcons()}ed(){return this.editor??=this.A.getInstance(),this.editor}onResult(o){let t=this.ed();if(typeof o.results>"u"){this._recognizing=!1,this._recognition&&(this._recognition.onend=null,this._recognition.stop()),this.updateIcons();return}if(t)for(let r=o.resultIndex;r<o.results.length;++r){let n=o.results[r];n?.isFinal&&this.inserirTranscricao(t,` ${n[0]?.transcript??""} `)}}escrever(o,t){this.A.insertText(o,t)}comando(o,t){if(this.A.somenteLeitura(o)){this.A.recusarEscrita();return}this.A.execCommand(o,t)}inserirTranscricao(o,t){let r=bi.filter(i=>t.includes(` ${i} `));if(r.length){let i=r[r.length-1],l=t.trim().split(i).filter(d=>d);if(!l.length){this.comando(o,"enter");return}l.forEach((d,a)=>{if(d.trim()==="")return;let c=a<l.length-1?".":"";this.escrever(o,Er(d)+c),c!==""&&this.comando(o,"enter")});return}let n=t.trim().toLocaleLowerCase();n==="desfazer"?this.comando(o,"undo"):n==="refazer"?this.comando(o,"redo"):this.escrever(o,Er(t))}toogleSpeech(){if(!this._recognition){this.amb.avisarIndisponivel();return}if(this._recognizing)this._recognition.stop();else{this._recognition.lang=this._currentCulture.val;try{this._recognition.start()}catch{}this._start_timestamp=Date.now()}}setDialectByCulture(o){for(let t=0;t<this._langs.length;t++){let r=this._langs[t];for(let n=1;n<r.length;n++){let i=r[n][0];if(i.toLowerCase()===o.toLowerCase())return this._currentCulture={val:i,langVal:t},this._currentCulture}}return this._currentCulture}setDialectByLanguage(o){let t=this._langs[o]?.[1]?.[0];t&&this.setDialectByCulture(t)}getLanguages(){return this._langs.map((o,t)=>[o[0],t])}getCultures(o=this._currentCulture.langVal){let t=this._langs[o];return t?t.slice(1).map(r=>[r[0]]):[]}nomeDaCultura(o,t){return this._langs[o]?.slice(1).find(i=>i[0]===t)?.[1]??""}},kr={id:"ditado",globais(e){let o=e.adaptador,t=e.win,r={win:e.win,doc:e.doc,base:e.base,avisarIndisponivel(){let d="Seu navegador n\xE3o suporta reconhecimento de voz (webkitSpeechRecognition).";typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Ditado indispon\xEDvel","exclamation-triangle",d):ee(e.doc,d)}};function n(d){if(!d)return null;let a=d;if(a.ckWebSpeech===void 0||a.ckWebSpeech===null){a.ckWebSpeech=new Xo(gi,"pt-BR",r,o,d);try{o.addContextMenu(d,()=>o.versao===5?[]:e.checkOpcao("ditado")?[{label:"Ditado",action:()=>a.ckWebSpeech?.toogleSpeech()}]:[])}catch{}try{let c=o.getBodyContainer(d);c&&!c.__seiProDitadoKey&&(c.__seiProDitadoKey=!0,c.addEventListener("keydown",s=>{let m=s;m.ctrlKey&&m.shiftKey&&(m.code==="Space"||m.key===" "||m.keyCode===32)&&(m.preventDefault(),a.ckWebSpeech?.toogleSpeech())}))}catch{}}return a.ckWebSpeech??null}function i(d){let a=d._currentCulture,c=b=>{for(;b.firstChild;)b.removeChild(b.firstChild)},s=g("select",{id:"wslanguages"},...d.getLanguages().map(([b,u])=>g("option",{value:String(u),selected:u===a.langVal},b))),m=g("select",{id:"wscultures"}),y=(b,u)=>{c(m);for(let[h]of d.getCultures(b)){let S=d.nomeDaCultura(b,h);m.append(g("option",{value:h,selected:h===u},S?`${h} \u2013 ${S}`:h))}};y(a.langVal,a.val),s.addEventListener("change",()=>{let b=Number.parseInt(s.value,10);Number.isNaN(b)||y(b,d.getCultures(b)[0]?.[0]??"")});let p=re(e.doc,{titulo:"Configura\xE7\xF5es do Ditado",largura:460,conteudo:ne(ce("duas",Q("Idioma",{para:"wslanguages"},s),Q("Cultura",{para:"wscultures"},m)),pe("Atalho: ",g("strong",{},"Ctrl + Shift + Espa\xE7o")," liga/desliga o ditado."),pe("Comandos de voz: \u201Cnova linha\u201D, \u201Cnovo par\xE1grafo\u201D e \u201Cponto final\u201D quebram a linha; \u201Cv\xEDrgula\u201D, \u201Cponto\u201D, \u201Cdois pontos\u201D, \u201Cponto e v\xEDrgula\u201D, \u201Cabre/fecha par\xEAnteses\u201D e \u201Cabre/fecha aspas\u201D inserem a pontua\xE7\xE3o; \u201Cdesfazer\u201D e \u201Crefazer\u201D voltam e refazem."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",id:"dialogDitadoOk",class:"spro-botao primario",onclick:()=>{let b=m.value;b&&d.setDialectByCulture(b),p.fechar()}},"OK")))})}function l(){}return{instanceDitadoPro(d){n(d||o.getInstance())},getBoxDitado(d){let a=[...e.doc.querySelectorAll(".getDitadoButton")],c=a.some(m=>m.classList.contains("cke_button_off"));for(let m of a)m.classList.add(c?"cke_button_on":"cke_button_off"),m.classList.remove(c?"cke_button_off":"cke_button_on");let s=o.getInstance(d);s&&n(s)?.toogleSpeech()},getBoxCtrDitado(d){if(typeof t.setParamEditor=="function")try{t.setParamEditor(d)}catch{}let a=o.getInstance(d);if(!a)return;let c=n(a);c&&i(c)},getDialogDitado(){e.checkOpcao("revisaotexto")&&void 0},initDitadoPro:l}}};var Tr=40,hi=2,wr=60,Zo=30,vi=1e4;function io(e){let o=String(e??"");try{o=o.normalize("NFD").replace(/[\u0300-\u036f]/g,"")}catch{}return o.toLowerCase()}function Yo(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}var xi=/[\s\u00a0([{"'\u201c\u2018\u00ab]/;function Ar(e,o=["#","@"]){let t=String(e??""),r=null;for(let n of o){let i=t.lastIndexOf(n);if(i<0||i>0&&!xi.test(t.charAt(i-1)))continue;let l=t.slice(i+1);/[\r\n]/.test(l)||/^[\s\u00a0]/.test(l)||l.length>Tr||(!r||i>r.inicio)&&(r={marcador:n,consulta:l.replace(/\u00a0/g," "),inicio:i})}return r}function Sr(e){return typeof e=="string"&&!/^[\s\u00a0]/.test(e)&&!/[\r\n]/.test(e)&&e.length<=Tr}var Cr=new WeakMap;function Pr(e,o={}){let t=Cr.get(e);if(t)return t;let r=yi(e,o);return Cr.set(e,r),r}function yi(e,o){let t=e.adaptador,r=e.doc,n=e.win,i=o.tempoLimiteUnidadesMs??vi,l=()=>{try{return!!e.verifyOpcao("escrivainterativa")}catch{return!1}},d=w=>Ee(r,String(w??"")).map(_=>_.textContent??"").join("").replace(/\s+/g," ").trim();function a(){let w=[],_=(I,R,q)=>{if(!I||!R)return;let z=d(I);z&&w.push({rotulo:z,html:String(R),tipo:q,chave:io(z)})};try{if(typeof n.arrayDadosEditor=="function")for(let I of n.arrayDadosEditor()??[])I&&_(I[0],I[1],"dado")}catch(I){console.warn("[SEIPro] escrita interativa: dados do processo",I?.message)}try{let I=n.dadosProcessoPro?.listDocumentos??[],R=typeof n.getCitacaoDoc=="function"?n.getCitacaoDoc():"",q=typeof n.getConfigValue=="function"&&n.getConfigValue("citacaodoc")==="citacaodoc_4",z=j=>typeof n.textoParaHtmlPro=="function"?n.textoParaHtmlPro(String(j??"")):Yo(j);for(let j of I){if(!j?.documento)continue;let X=(j.nr_sei??"")!=="",oe=X?j.nr_sei:j.documento,se=X?`${j.documento} (${j.nr_sei})`:j.documento,Z=`<span contenteditable="false" style="text-indent:0;"><a class="ancoraSei" id="lnkSei${z(j.id_protocolo)}" style="text-indent:0;">${z(oe)}</a></span>`,de=X||q?`${z(String(j.documento).trim())}&nbsp;(${R}${Z})`:Z;_(z(se),de,"documento")}}catch(I){console.warn("[SEIPro] escrita interativa: documentos",I?.message)}return w}let c={marcador:"#",buscar(w){let _=io(w),I=a(),R=_?I.filter(q=>q.chave.indexOf(_)!==-1):I;return _&&R.sort((q,z)=>(q.chave.indexOf(_)===0?0:1)-(z.chave.indexOf(_)===0?0:1)),R.slice(0,wr).map((q,z)=>({id:`#seipro${z}`,text:q.rotulo,seiPro:"campo",tipo:q.tipo,rotulo:q.rotulo,html:q.html}))}},s={},m=!1;function y(w){let _=io(w),I=s[_];return I?Promise.resolve(I):new Promise(R=>{if(typeof n.getInteressadosProcesso!="function")return R([]);let q=!1,z=j=>{q||(q=!0,R(Array.isArray(j)?j:[]))};setTimeout(()=>z([]),i);try{n.getInteressadosProcesso(w,z)}catch{z([])}}).then(R=>(R.length&&(s[_]=R),R))}let b={"#":c,"@":{marcador:"@",buscar(w){if(w===""&&n.linkPesquisaInteressado===void 0&&!m&&typeof n.getInteressadosProcesso=="function"){m=!0;try{n.getInteressadosProcesso("",()=>{})}catch{}}if(!Sr(w)||w.length<hi||w.indexOf("@")!==-1)return Promise.resolve([]);let _=io(w);return y(w).then(I=>{let R=I.filter(q=>q?.id&&q.descricao).map(q=>{let z=String(q.descricao),j=z.indexOf(" - "),X=j>0?z.slice(0,j):z,oe=j>0?z.slice(j+3):"",se=io(X),Z=se===_?0:se.indexOf(_)===0?1:se.indexOf(_)!==-1?2:3;return{id:`@seipro${q.id}`,text:z,seiPro:"unidade",rank:Z,idUnidade:String(q.id),sigla:X,nome:oe,rotulo:z,html:`<span class="ancoraSei interessadoSeiPro" data-id="${Yo(q.id)}" style="text-indent:0px;">${Yo(z)}</span>`}});return R.sort((q,z)=>(q.rank??0)-(z.rank??0)||(q.sigla?.length??0)-(z.sigla?.length??0)),R.slice(0,Zo)})}}};function u(w,_){let I=b[w];if(!I||!l()||!Sr(_))return Promise.resolve([]);try{return Promise.resolve(I.buscar(_))}catch{return Promise.resolve([])}}function h(w){let _=r.createElement("span");_.className=`seipro-escrita-item seipro-escrita-${w.seiPro}`;let I=r.createElement("i");I.className=`fas ${w.seiPro==="unidade"?"fa-building":w.tipo==="documento"?"fa-file-alt":"fa-hashtag"}`,_.appendChild(I);let R=r.createElement("span");if(R.className="seipro-escrita-texto",w.seiPro==="unidade"){let q=r.createElement("b");q.textContent=w.sigla??"",R.appendChild(q),w.nome&&R.appendChild(r.createTextNode(` \u2014 ${w.nome}`))}else R.textContent=w.rotulo;return R.title=w.rotulo,_.appendChild(R),_}function S(){if(r.getElementById("seipro-escrita-css"))return;let w=r.createElement("style");w.id="seipro-escrita-css",w.textContent=[".seipro-escrita-item { display: flex !important; align-items: baseline; gap: 7px; max-width: 520px; width: 100%; text-align: left; cursor: pointer; }",".seipro-escrita-item i { width: 14px; flex: none; text-align: center; opacity: .6; font-size: 11px; }",'.seipro-escrita-item i.fas { font-family: "Font Awesome 5 Pro" !important; font-weight: 900 !important; font-style: normal !important; }',".seipro-escrita-texto { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }",".ck.ck-mentions .seipro-escrita-item { padding: 6px 10px; box-sizing: border-box; }",".seipro-escrita-lista { position: fixed; z-index: 99999; min-width: 260px; max-width: 540px; max-height: 300px; overflow-y: auto; margin: 0; padding: 4px 0; list-style: none; background: #fff; border: 1px solid #c4c4c4; border-radius: 3px; box-shadow: 0 2px 8px rgba(0,0,0,.18); font: 13px/1.4 Arial, sans-serif; color: #333; }",".seipro-escrita-lista li { padding: 5px 10px; }",".seipro-escrita-lista li.ativo { background: #3875d7; color: #fff; }",".seipro-escrita-lista li.vazio { color: #888; font-style: italic; cursor: default; }","html.dark-mode .seipro-escrita-lista { background: #3d3d3d; border-color: #555; color: #fbfbfe; }"].join(`
`),(r.head||r.documentElement).appendChild(w)}function E(w){let _=w;if(!_?.plugins?.has?.("MentionUI"))return!1;let I=_.plugins.get("MentionUI");if(I._seiProEscrita)return!0;if(!I._mentionsConfigurations||typeof I._setupTextWatcher!="function"||!I._mentionsView)return console.warn("[SEIPro] escrita interativa: MentionUI sem a API esperada"),!1;S();let R=z=>j=>j?.seiPro?h(j):typeof z=="function"?z(j):j.id,q=I._mentionsConfigurations.get("@");if(q){let z=q.feedCallback;q.feedCallback=j=>{let X;try{X=z?z(j):[]}catch{X=[]}return Promise.resolve(X).then(oe=>{let se=Array.isArray(oe)?oe:[];return u("@",j).then(Z=>se.concat(Z))})},q.itemRenderer=R(q.itemRenderer),q.dropdownLimit=Math.max(q.dropdownLimit||_.config?.get?.("mention.dropdownLimit")||10,Zo+10)}else I._mentionsConfigurations.set("@",{marker:"@",feedCallback:z=>u("@",z),itemRenderer:R(null),dropdownLimit:Zo});return I._mentionsConfigurations.set("#",{marker:"#",feedCallback:z=>u("#",z),itemRenderer:R(null),dropdownLimit:wr}),I._setupTextWatcher([{marker:"@",minimumCharacters:0},{marker:"#",minimumCharacters:0}]),I._mentionsView.on("execute",(z,j)=>{let X=j?.item;if(!X?.seiPro)return;z.stop();let oe=_.model,se=oe.markers.get("mention");if(!se)return;let Z=oe.createRange(oe.createPositionAt(se.getStart()),oe.createPositionAt(oe.document.selection.focus));I._hideUIAndRemoveMarker();let de=typeof n.htmlLinksProtocoloEditorPro=="function"?n.htmlLinksProtocoloEditorPro(X.html,_):X.html;try{oe.change(ue=>{let ie=_.data.toModel(_.data.processor.toView(de),"$block"),A=oe.insertContent(ie,Z),D=oe.insertContent(ue.createText(" "),A.end);ue.setSelection(D.end)})}catch(ue){console.warn("[SEIPro] escrita interativa: falha ao inserir",ue?.message)}_.editing.view.focus()},{priority:"highest"}),I._seiProEscrita=!0,!0}let k={lista:null,itens:[],indice:0,gatilho:null,editor:null,seq:0,scrollJanelaLigado:!1},x=()=>e.win.CKEDITOR;function P(w){let I=w.getSelection()?.getRanges()[0];if(!I?.collapsed)return null;I=I.clone();let R=I.startPath(),q=R.block||R.blockLimit;return q?(I.setStartAt(q,x().POSITION_AFTER_START),I.cloneContents().$.textContent):null}function N(){k.lista&&(k.lista.remove(),k.lista=null),k.itens=[],k.indice=0,k.gatilho=null,k.seq++}function B(w){try{let _=w.window.$,I=_.getSelection();if(!I?.rangeCount)return null;let R=I.getRangeAt(0).cloneRange(),q=R.getClientRects(),z=q.length?q[q.length-1]:null;(!z||!z.width&&!z.height)&&R.startContainer.nodeType===3&&R.startOffset>0&&(R.setStart(R.startContainer,R.startOffset-1),q=R.getClientRects(),z=q.length?q[q.length-1]:null),z||(z=R.startContainer.nodeType===1?R.startContainer.getBoundingClientRect():R.startContainer.parentNode.getBoundingClientRect());let j=_.frameElement?_.frameElement.getBoundingClientRect():{left:0,top:0};return{left:j.left+z.right,top:j.top+z.top,bottom:j.top+z.bottom}}catch{return null}}function H(w){if(!k.lista||!k.itens.length)return;let _=k.itens.length;k.indice=(w+_)%_;let I=k.lista.querySelectorAll("li[data-i]");Array.prototype.forEach.call(I,q=>q.classList.toggle("ativo",Number(q.getAttribute("data-i"))===k.indice));let R=I[k.indice];R?.scrollIntoView&&R.scrollIntoView({block:"nearest"})}let O=w=>w.target?.closest?.("li[data-i]")??null;function F(w,_){if(S(),!k.lista){let Z=r.createElement("ul");Z.className="seipro-escrita-lista",Z.addEventListener("mousedown",de=>{de.preventDefault();let ue=O(de);ue&&W(Number(ue.getAttribute("data-i")))}),Z.addEventListener("mouseover",de=>{let ue=O(de);ue&&H(Number(ue.getAttribute("data-i")))}),r.body.appendChild(Z),k.lista=Z}let I=k.lista;for(;I.firstChild;)I.removeChild(I.firstChild);if(k.itens=_,k.indice=0,!_.length){let Z=r.createElement("li");Z.className="vazio",Z.textContent="Nenhum resultado encontrado",I.appendChild(Z)}_.forEach((Z,de)=>{let ue=r.createElement("li");ue.setAttribute("data-i",String(de)),ue.appendChild(h(Z)),I.appendChild(ue)}),H(0);let R=B(w);if(!R){N();return}let q=I.offsetHeight||0,z=I.offsetWidth||0,j=e.win.innerHeight||Number.POSITIVE_INFINITY,X=e.win.innerWidth||Number.POSITIVE_INFINITY,oe=R.bottom+4+q>j&&R.top-4-q>0?R.top-4-q:R.bottom+4,se=Math.max(4,Math.min(R.left,X-z-8));I.style.top=`${oe}px`,I.style.left=`${se}px`}function K(w,_){let I=w.window.$,R=I.getSelection();if(!R?.rangeCount)return!1;let q=R.getRangeAt(0),z=q.startContainer,j=q.startOffset;if(z.nodeType!==3){let ie=z,A=j>0?ie.childNodes[j-1]??null:null;for(;A&&A.nodeType!==3&&A.lastChild;)A=A.lastChild;if(A?.nodeType!==3)return!1;z=A,j=z.data.length}let X=z.parentNode;for(;X&&X.nodeType===1&&!/^(P|DIV|LI|TD|TH|H[1-6]|BODY|BLOCKQUOTE)$/.test(X.nodeName);)X=X.parentNode;let oe=I.document.createTreeWalker(X||I.document.body,4,null);oe.currentNode=z;let se=_;for(;se>j;){se-=j;let ie=oe.previousNode();if(!ie)return!1;z=ie,j=ie.data.length}let Z=I.document.createRange();Z.setStart(z,j-se),Z.setEnd(q.endContainer,q.endOffset);let de=w.createRange(),ue=x().dom.node;return de.setStart(new ue(Z.startContainer),Z.startOffset),de.setEnd(new ue(Z.endContainer),Z.endOffset),de.select(),!0}function W(w){let _=k.itens[w],I=k.gatilho,R=k.editor;N(),!(!_||!I||!R)&&t.withEdit(R,()=>{K(R,1+I.consulta.length)&&t.insertHtml(R,`${_.html}&nbsp;`)})}function J(w){if(!(!w||w._seiProEscrita)){w._seiProEscrita=!0,w.on("blur",()=>N()),w.on("destroy",()=>N());try{w.window.$.addEventListener("scroll",N,!0)}catch{}k.scrollJanelaLigado||(k.scrollJanelaLigado=!0,e.win.addEventListener("scroll",()=>{k.lista&&N()},!0))}}function M(w,_){let I=w;return!k.lista||k.editor!==I?!1:_===40?(H(k.indice+1),!0):_===38?(H(k.indice-1),!0):_===27?(N(),!0):_===13||_===9?k.itens.length?(W(k.indice),!0):(N(),!1):!1}let C=w=>{try{return!!w.readOnly}catch{return!1}};function f(w){let _=w;if(!_||!l()||C(_)){N();return}J(_);let I;try{I=P(_)}catch{I=null}let R=I?Ar(I):null;if(!R){N();return}if(k.gatilho&&k.editor===_&&k.gatilho.marcador===R.marcador&&k.gatilho.consulta===R.consulta&&k.gatilho.inicio===R.inicio)return;let q=++k.seq;u(R.marcador,R.consulta).then(z=>{if(q===k.seq){if(!z.length&&(R.marcador==="@"||!R.consulta)){N();return}k.gatilho=R,k.editor=_,F(_,z),k.seq=q}})}let v={detectarGatilho:Ar,buscar:u,provedores:b,instalarCK5:E,ck4Tecla:M,ck4AoDigitar:f,ck4Fechar:N},T=!1;return{api:v,iniciar:()=>{T||(T=!0,t.waitReady(3e4).then(()=>{if(t.versao!==5)return;let w=t.getInstance();E(w)||console.warn("[SEIPro] escrita interativa: CK5 sem plugin Mention")}).catch(()=>{}))}}}var Ir={id:"escrita-interativa",globais:e=>({SeiProEscritaInterativa:Pr(e).api}),iniciar:e=>Pr(e).iniciar()};var et="spro_editor_folha",Mr="seipro-folha-editor",yo="data-spro-folha-editor";function Ei(e){return`html:root, html:root body, html:root body.cke_editable.cke_editable.cke_editable, html:root body[contenteditable] { background-color: ${e} !important; background-image: none !important; }
`}function ki(e){let o=`html[${yo}]`,t=`[${yo}]`,r=e?"#141619":"#f3f4f7",n=e?"#2a2d33":"#e3e6ee",i=e?"#202123":"#ffffff",l="rgba(20, 25, 50, .13)",d=`14px 0 24px -14px ${l}, -14px 0 24px -14px ${l}`,a=`0 14px 24px -14px ${l}`,c=`${o} .cke_contents[data-spro-folha]`;return`${o} #divEditores, ${o} .cke_inner, ${o} .cke { background-color: ${r} !important; }
${o} #divEditores { padding-bottom: 28px; }
${c} { max-width: 828px; margin: 0 auto; padding: 0 56px; background-color: ${i} !important; border: 0 solid ${n}; border-width: 0 1px; box-shadow: ${d}; clip-path: inset(0 -30px); }
${c}[data-spro-folha~="primeira"] { margin-top: 24px; padding-top: 40px; border-top-width: 1px; border-radius: 12px 12px 0 0; }
${c}[data-spro-folha~="ultima"] { padding-bottom: 40px; border-bottom-width: 1px; border-radius: 0 0 12px 12px; box-shadow: ${d}, ${a}; clip-path: inset(0 -30px -30px); }
${c}[data-spro-folha~="primeira"][data-spro-folha~="ultima"] { border-radius: 12px; }
@media (max-width: 1000px) { ${c} { padding-left: 20px; padding-right: 20px; } }
${o} .infra-editor__editor-completo { background-color: ${r} !important; }
${o} .infra-editor__editable-inner-container { box-sizing: border-box; width: min(940px, calc(100% - 24px)); margin: 28px auto; padding: 0; background-color: ${i} !important; border: 1px solid ${n}; border-radius: 12px; box-shadow: 0 1px 2px rgba(20, 25, 50, .08), 0 8px 28px rgba(20, 25, 50, .12); }
${o} .infra-editor__editable-inner-container > .ck-content { box-sizing: border-box; width: 100%; max-width: none; margin: 0 !important; padding: 12px 56px !important; background-color: transparent !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; }
${o} .infra-editor__editable-inner-container > .ck-content:first-child { padding-top: 40px !important; }
${o} .infra-editor__editable-inner-container > .ck-content:last-child { padding-bottom: 40px !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editor-completo { background-color: #141619 !important; }
html[data-spro-tema="escuro"]${t} .infra-editor__editable-inner-container { background-color: #202123 !important; border-color: #2a2d33; }
`}function Lr(e,o){if(!e.head||(e.querySelector(`style[data-style="${Mr}"]`)?.remove(),!o))return;let t=e.createElement("style");t.setAttribute("data-style",Mr),t.textContent=o,e.head.append(t)}function _r(e,o,t="#ffffff"){if(!e?.style)return;let r=e.getAttribute("data-spro-folha-bg");if(o)r===null&&e.setAttribute("data-spro-folha-bg",`${e.style.getPropertyValue("background-color")}|${e.style.getPropertyPriority("background-color")}`),e.style.setProperty("background-color",t,"important");else if(r!==null){let[n,i]=r.split("|");e.removeAttribute("data-spro-folha-bg"),e.style.removeProperty("background-color"),n&&e.style.setProperty("background-color",n,i||"")}}var Dr={id:"folha-papel",globais(e){let o=e.doc,t=()=>!!e.win.localStorage?.getItem(et),r=()=>!!e.win.localStorage?.getItem("darkModePro")||o.documentElement.getAttribute("data-spro-tema")==="escuro",n=!1;function i(a){for(let c of o.querySelectorAll("iframe.cke_wysiwyg_frame")){let s=c.contentDocument;if(!s?.head)continue;let m=r()?"#202123":"#ffffff";Lr(s,a?Ei(m):null),_r(s.documentElement,a,m),_r(s.body,a,m)}}function l(a){let c=[...o.querySelectorAll(".cke_contents")];c.forEach((s,m)=>{if(!a){s.removeAttribute("data-spro-folha");return}let y=[m===0?"primeira":"",m===c.length-1?"ultima":""].filter(Boolean);s.setAttribute("data-spro-folha",y.join(" ")||"meio")})}function d(a){Lr(o,a?ki(r()):null),i(a),l(a),a?o.documentElement.setAttribute(yo,""):o.documentElement.removeAttribute(yo);for(let c of o.querySelectorAll(".getPaperViewButtom"))c.classList.toggle("cke_button_on",a),c.classList.toggle("cke_button_off",!a),c.setAttribute("aria-pressed",a?"true":"false")}return{aplicarFolhaEditorPro:d,getPaperViewButtom(a){let c=!t();c?e.win.localStorage.setItem(et,"1"):e.win.localStorage.removeItem(et),d(c)},initFolhaEditorPro(){let a=e.win.CKEDITOR;if(typeof a?.on=="function"&&!n){n=!0;let c=s=>s.on("contentDom",()=>t()&&i(!0));for(let s of Object.values(a.instances??{}))c(s);a.on("instanceReady",s=>c(s.editor))}d(t())}}}};function wi(e){if(!e)return 16;let o=Number.parseFloat(e.ownerDocument.defaultView?.getComputedStyle?.(e)?.fontSize??"");return Number.isNaN(o)?16:o}var Rr={id:"font-size",globais:e=>({changeFontSize(o,t){let r=e.adaptador.getInstance(o);if(!r)return;let n=e.adaptador.getSelectedHtml(r);if(!n||n.trim()===""){ee(e.doc,"Selecione um texto para alterar o tamanho da fonte");return}let i=wi(e.adaptador.getSelectionElement(r)),l=t==="up"?i+2:i-2;l>7&&l<70&&e.adaptador.withEdit(r,()=>{e.adaptador.versao===4?e.adaptador.applyStyle(r,{element:"span",attributes:{style:`font-size: ${l}px`}}):e.adaptador.insertHtml(r,`<span style="font-size: ${l}px">${n}</span>`)})}})};var Eo=/^(p|span|a|div|section|font|strong|b|em|i|u|s|strike|sub|sup|br|hr|img|style|table|thead|tbody|tfoot|tr|td|th|caption|colgroup|col|ul|ol|li|dl|dt|dd|blockquote|pre|code|h1|h2|h3|h4|h5|h6)$/,Ai=[{name:Eo,attributes:!0},{name:Eo,classes:!0},{name:Eo,styles:!0}],so=e=>e.split("").join("[\\t\\n\\r]*"),ot=new RegExp(`^[\\s\\x00-\\x20]*(${so("javascript")}|${so("vbscript")}|${so("livescript")}|${so("data")}[\\t\\n\\r\\s]*:[\\t\\n\\r\\s]*${so("text/html")})`,"i"),Si=[{name:/[\s\S]+/,attributes:[{key:/^on/i,value:!0}]},{name:/[\s\S]+/,attributes:[{key:/^(href|src|srcset|action|formaction|background|poster|lowsrc|dynsrc|data|xlink:href)$/i,value:ot}]}];function Je(e,o){console.log("%c[SEIPro/GHS]","color:#3f51b5;font-weight:bold;",e,o===void 0?"":o)}function lo(e,o){try{return e?.plugins?.has(o)?e.plugins.get(o):null}catch{return null}}var Ci=e=>!!(e?.model&&e.editing&&e.conversion),Pi=e=>lo(e,"EstiloEditing")?.estilos??{},Nr=(e,o)=>Object.hasOwn(e,o);function Or(e,o){let t=lo(e,"GeneralHtmlSupport");if(typeof t?.getGhsAttributeNameForElement=="function")try{return t.getGhsAttributeNameForElement(o)}catch{}return`html${o.charAt(0).toUpperCase()}${o.slice(1)}Attributes`}function Ti(e,o){let t=e?.getAttribute?.(o)?.classes;return t?Array.isArray(t)?[...t]:Object.keys(t):[]}function Ii(e,o,t){if(!o?.is?.("element"))return;let r=t.mapper.toViewElement(o);if(!r)return;let n=Pi(e),i=o.getAttribute("estilo"),l=Ti(o,Or(e,"p")),d=t.writer,a=[];try{a=Array.from(r.getClassNames())}catch{}for(let c of a)c!==i&&Nr(n,c)&&d.removeClass(c,r);for(let c of l)Nr(n,c)||d.addClass(c,r);i&&d.addClass(i,r)}function Mi(e){if(e.__seiProGhsConversor)return;e.__seiProGhsConversor=!0;let o=["attribute:estilo:paragraph",`attribute:${Or(e,"p")}:paragraph`];e.conversion.for("downcast").add(t=>{for(let r of o)t.on(r,(n,i,l)=>{try{Ii(e,i.item,l)}catch{}},{priority:"lowest"})})}function Li(e){try{return Array.from(e.model.markers).some(o=>/coment/i.test(o.name))}catch{return!1}}function qr(e,o){let t=lo(o,"Salvar"),r=t?!!t.isDirty:!1;try{e()}finally{if(t&&!r)try{t.resetDirty()}catch{}}}function _i(e){try{return e.model.document.history.getOperations().some(o=>o.batch?.isUndoable)}catch{return!0}}function Di(e,o){let t=e.getFullData({seiProInterno:!0}),r=o.INFRA_EDITOR_CONFIG?.initialData;return!r||typeof r!="object"||_i(e)?t:Object.fromEntries(Object.keys(t).map(n=>[n,typeof r[n]=="string"?r[n]:t[n]]))}function Ri(e,o,t){try{let r=t??e.adaptador.getSelectionParagraph(o);if(!r)return null;if(typeof r.is=="function"&&r.is("element"))return r;let n=r.jquery?r.get(0):r;if(n?.nodeType!==1)return null;let i=o.editing.view.domConverter.mapDomToView(n);return i?o.editing.mapper.toModelElement(i):null}catch{return null}}function Ni(e,o){try{return e.editing.mapper.toViewElement(o)?.name??null}catch{return null}}function $r(e){let o=i=>i??e.adaptador.getInstance();function t(i){let l=o(i);if(!Ci(l))return!1;if(l.__seiProGhsLiberado)return!0;let d=lo(l,"DataFilter");if(!d)return Je("DataFilter (GHS) ausente neste editor; nada a liberar"),!1;try{d.allowElement({name:Eo,attributes:!0,classes:!0,styles:!0});for(let a of Ai)d.allowAttributes(a);if(typeof d.disallowAttributes=="function")for(let a of Si)d.disallowAttributes(a)}catch(a){return Je("falha ao liberar o GHS",a),!1}return l.__seiProGhsLiberado=!0,Mi(l),!0}function r(i){let l=o(i);if(!t(l)||typeof l.getFullData!="function")return!1;let d=!0;return qr(()=>{try{l.data.set(Di(l,e.win))}catch(a){Je("falha ao reprocessar o conteudo",a),d=!1}},l),d}function n(i,l,d){let a=o(i);if(!t(a))return!1;let c=lo(a,"GeneralHtmlSupport"),s=Ri(e,a,l),m=s?Ni(a,s):null;if(!c||!s||!m)return!1;try{return d(c,m,s),!0}catch(y){return Je("falha ao aplicar no model",y),!1}}return{liberar:t,aplicarRegras:r,semSujar:(i,l)=>qr(i,o(l)),estaLiberado:i=>!!o(i)?.__seiProGhsLiberado,addClasse:(i,l,d)=>n(d,i,(a,c,s)=>a.addModelHtmlClass(c,l,s)),removeClasse:(i,l,d)=>n(d,i,(a,c,s)=>a.removeModelHtmlClass(c,l,s)),setEstilos:(i,l,d)=>n(d,i,(a,c,s)=>a.setModelHtmlStyles(c,l,s)),setAtributos:(i,l,d)=>n(d,i,(a,c,s)=>a.setModelHtmlAttributes(c,l,s))}}var Hr={id:"ghs-unlock",globais:e=>({SeiProGhs:$r(e)}),iniciar(e){if(e.adaptador.versao!==5)return;let o=$r(e),t=e.adaptador.getInstance();if(!(!t||!o.liberar(t))){if(e.win.SEIPRO_GHS_AUTO===!1||Li(t)){Je("regras liberadas (ativacao no pr\xF3ximo data.set)");return}o.aplicarRegras(t)&&Je("classes, estilos e atributos liberados no editor")}}};var zr="\u{1F5A8}\uFE0F * CONFIGURA\xC7\xD5ES DE IMPRESS\xC3O",qi="Configura\xE7\xF5es de impress\xE3o (r\xF3tulo recuperado pelo SEI Pro)",Br='style[data-style="seipro-imagebg-print"]',Fr="dialogPageImageBackground",Wr=[["landscape","Paisagem"],["portrait","Retrato"]],Kr=[["A5","A5"],["A4","A4"],["A3","A3"],["tabloid","Tabloid"],["letter","Letter"],["legal","Legal"]],Jr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Xr=[["3cm 2cm 3cm 2cm","Padr\xE3o (3cm 2cm)"],["0cm","Nenhuma (0cm)"],["1cm 1cm 1cm 1cm","M\xEDnima (1cm)"]],Zr=["Helvetica","Arial","Arial Black","Calibri","Verdana","Tahoma","Trebuchet MS","Impact","Gill Sans","Times New Roman","Georgia","Palatino","Baskerville","Andal\xE9 Mono","Courier","Lucida","Monaco","Bradley Hand","Brush Script MT","Luminari","Comic Sans MS"],Yr=[["top center","Topo Centralizada \u2238"],["top right","Top Direito \u25F3"],["top left","Top Esquerdo \u25F0"],["bottom center","Inferior Centralizado \u2A66"],["bottom right","Inferior Direito \u25F2"],["bottom left","Inferior Esquerdo \u25F1"],["center center","Meio Direito \u27E5"],["center left","Meio Esquerdo \u27E4"]],en=[["cover","Capa (cover)"],["contain","Contida (contain)"]],on=[["no-repeat","Sem repeti\xE7\xE3o"],["repeat-x","Repeti\xE7\xE3o horizontal"],["repeat-y","Repeti\xE7\xE3o vertical"],["repeat","Repeti\xE7\xE3o vertical e horizontal"],["round","Comprimida ou estivada"],["space","Repeti\xE7\xE3o em corte"]],tn=[["background","Imagem de fundo"],["page_cover","Imagem como capa de livro"]],ye={primeirapg:!1,cabecalho:"",rodape:"",visivel:!0,reducao:!0,layout:"portrait",papel:"A4",margem:"0cm",padding:"3cm 2cm 3cm 2cm",escala:"100",fonte:"Calibri",posicao:"top center",disposicao:"contain",utilizacao:"background",repeticao:"no-repeat"},jr={A5:[148,210],A4:[210,297],A3:[297,420],tabloid:[279,432],letter:[215.9,279.4],legal:[216,356]},$i={"A4 landscape":"21cm","A4 portrait":"29.7cm","letter landscape":"21.59cm","letter portrait":"27.94cm","legal landscape":"21.6cm","legal portrait":"35.6cm","tabloid landscape":"27.9cm","tabloid portrait":"43.2cm","A5 landscape":"14.8cm","A5 portrait":"21cm","A3 landscape":"29.7cm","A3 portrait":"42cm"},Oi=["Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ut mi lacus. Nulla et metus finibus, pretium enim at, ultrices dui. Aliquam ut mauris convallis, eleifend orci quis, pulvinar augue. Aenean ultrices malesuada ante, non tempor sem placerat in. Nunc ultrices odio ut lorem gravida volutpat. Praesent sed arcu sollicitudin, molestie urna eget, consectetur nulla. Ut sed orci mollis, consequat tortor sed, congue leo.","Donec ac auctor libero, eu rutrum libero. Nunc sollicitudin felis tempor, convallis augue vitae, tincidunt elit. In quis volutpat erat. Phasellus feugiat purus porta libero vehicula sodales. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Interdum et malesuada fames ac ante ipsum primis in faucibus.","Sed convallis ante leo, eu rhoncus nisi dignissim a. Nullam convallis magna sed magna consectetur, nec gravida velit suscipit. Donec sit amet mi ut massa dapibus imperdiet nec quis eros. Vestibulum fringilla mattis metus at lobortis."],je=e=>e.map(o=>o[0]),Oe=(e,o,t)=>typeof e=="string"&&o.includes(e)?e:t;function rn(e){let o=Number(String(e??"").trim());return Number.isFinite(o)&&o>0&&o<=1e3?String(o):ye.escala}function rt(e){let o=ye,t=(n,i)=>typeof n=="boolean"?n:i,r=n=>typeof n=="string"?n:typeof n=="number"?String(n):"";return{primeirapg:t(e.primeirapg,o.primeirapg),cabecalho:r(e.cabecalho),rodape:r(e.rodape),visivel:t(e.visivel,o.visivel),reducao:t(e.reducao,o.reducao),layout:Oe(e.layout,je(Wr),o.layout),papel:Oe(e.papel,je(Kr),o.papel),margem:Oe(e.margem,je(Jr),o.margem),padding:Oe(e.padding,je(Xr),o.padding),escala:rn(e.escala),fonte:Oe(e.fonte,Zr,o.fonte),posicao:Oe(e.posicao,je(Yr),o.posicao),disposicao:Oe(e.disposicao,je(en),o.disposicao),utilizacao:Oe(e.utilizacao,je(tn),o.utilizacao),repeticao:Oe(e.repeticao,je(on),o.repeticao)}}function Qr(e,o){let[t,r]=jr[e]??jr.A4;return o==="landscape"?[r,t]:[t,r]}function Ur(e){return e.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/[\r\n]+/g," ").replace(/</g,"\\3c ")}function tt(e){return/^(data:image\/[a-z0-9.+-]+(;[a-z0-9=.+-]+)*[;,][^"'()<>\s\\]*|https?:\/\/[^"'()<>\s\\]+)$/i.test(e)}function Hi(e,o){let t=o.cabecalho===""?"":`body:before { display: block; position: fixed; text-align: center; content: "${Ur(o.cabecalho)}"; top: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,r=o.rodape===""?"":`body:after { display: block; position: fixed; text-align: center; content: "${Ur(o.rodape)}"; bottom: 0.5cm; width: 100%; color: #717171; font-size: 8pt; font-family: Calibri; }`,n="";if(o.utilizacao==="page_cover"){let i=$i[`${o.papel} ${o.layout}`];i&&(n=`padding-top: ${i} !important;`)}return`.imgBgAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; } html.dark-mode .imgBgAncora, html.dark-mode .imgBgAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; } body.cke_editable .imgBgAncora:after { content: " [delete isto para remover]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; } @media print {   @page${o.primeirapg?":first":""} { size: ${o.papel} ${o.layout}; margin: ${o.margem}; }`+(o.visivel?"":" }")+`   body p, body p * { font-size: ${o.escala}% !important; font-family: ${o.fonte} !important; }   .imgBgAncora { display: none; }   body { padding: ${o.padding}; ${n} background-position: ${o.posicao}; background-size: ${o.disposicao}; background-repeat: ${o.repeticao}; background-image: url("${e}"); }   ${t}   ${r}`+(o.visivel?" }":"")}function zi(e){let o=[`Layout: ${e.layout==="portrait"?"Retrato":"Paisagem"}`,`Tamanho do Papel: ${e.papel}`,`Escala (%): ${e.escala}`,`Margens Externas: ${e.margem}`,`Margens Internas: ${e.padding}`,`Fonte: ${e.fonte}`,`Posi\xE7\xE3o da Imagem: ${e.posicao}`,`Disposi\xE7\xE3o da Imagem: ${e.disposicao}`,`Repeti\xE7\xE3o da Imagem: ${e.repeticao}`,`Utiliza\xE7\xE3o da Imagem: ${e.utilizacao==="page_cover"?"Imagem como capa de livro":"Imagem de fundo"}`];return e.cabecalho&&o.push(`Texto do Cabe\xE7alho: ${e.cabecalho}`),e.rodape&&o.push(`Texto do Rodap\xE9: ${e.rodape}`),o.push(`Vis\xEDvel apenas ao imprimir: ${e.visivel?"Sim":"N\xE3o"}`),o.push(`Aplicar apenas na primeira p\xE1gina: ${e.primeirapg?"Sim":"N\xE3o"}`),o.push(`Reduzir qualidade da imagem: ${e.reducao?"Sim":"N\xE3o"}`),o.join(`
`)}function Vr(e){let o=r=>e.getAttribute(`data-${r}`)??void 0,t=r=>{let n=o(r);return n===void 0?void 0:n==="true"};return rt({primeirapg:t("primeirapg"),cabecalho:o("cabecalho"),rodape:o("rodape"),visivel:t("visivel"),reducao:t("reducao"),layout:o("layout"),papel:o("papel"),margem:o("margem"),padding:o("padding"),escala:o("escala"),fonte:o("fonte"),posicao:o("posicao"),disposicao:o("disposicao"),utilizacao:o("utilizacao"),repeticao:o("repeticao")})}function Gr(e){if(!e?.querySelector||e.querySelector(".imgBgAncora")||!e.querySelector("style"))return!1;let o=e.cloneNode(!0);for(let t of Array.from(o.querySelectorAll("style")))t.remove();return(o.textContent??"").replace(/[\s\u00a0]/g,"")===""}var nt={id:"image-background",globais(e){let o=e.adaptador,t=e.win,r=M=>ee(e.doc,M),n=null,i=M=>M??e.doc.querySelector(`#${Fr}`)??e.doc,l=(M,C)=>M.querySelector(`#${C}`),d=(M,C)=>l(M,C)?.value??"",a=(M,C,f)=>{let v=l(M,C);v&&(v.value=f)},c=(M,C)=>{let f=l(M,C);return!!f&&(typeof f.checked=="boolean"?f.checked:f.hasAttribute("checked"))},s=(M,C,f)=>{let v=l(M,C);v&&(v.checked=f,f?v.setAttribute("checked",""):v.removeAttribute("checked"))};function m(M,C,f){return g("select",{id:M,class:M},...C.map(([v,T])=>g("option",{value:v,selected:v===f},T)))}function y(){let[M,C]=Qr(ye.papel,ye.layout),f=[];return Oi.forEach((v,T)=>{T>0&&f.push(g("br")),f.push(v)}),g("div",{class:"spro-pagina-previa"},g("div",{class:"spro-previa papel"},g("div",{id:"boxBgPreview",style:`text-align:left;width:${M}px;height:${C}px;margin:18px auto;background:#fff;border:1px solid rgb(204,204,204);border-radius:5px;box-shadow:rgb(219,219,219) 0px 6px 5px -5px;overflow:hidden;font-size:100%;`},g("div",{id:"imgBgPreview",style:"padding:30px 20px;"},g("p",{style:"font-family:Calibri;color:rgb(119,119,119);font-size:100%;white-space:pre-line;"},...f)))))}function p(M){let C=l(M,"boxBgPreview"),f=l(M,"imgBgPreview");if(!C||!f)return;let[v,T]=Qr(d(M,"tipoPapel"),d(M,"tipoLayout"));C.style.setProperty("width",`${v}px`),C.style.setProperty("height",`${T}px`);let L=C.querySelector("p");L&&(L.style.setProperty("font-size",`${rn(d(M,"tipoEscala"))}%`),L.style.setProperty("font-family",d(M,"tipoFonte")),L.style.setProperty("visibility",d(M,"tipoUtilizacao")==="page_cover"?"hidden":"visible")),f.style.setProperty("background-position",d(M,"tipoPosicao")),f.style.setProperty("background-size",d(M,"tipoDisposicao")),f.style.setProperty("background-repeat",d(M,"tipoRepeticao"));let w=_=>_==="3cm 2cm 3cm 2cm"?"30px 20px":_==="1cm 1cm 1cm 1cm"?"10px":"0";f.style.setProperty("padding",w(d(M,"tipoPadding"))),f.style.setProperty("margin",w(d(M,"tipoMargem")))}function b(M,C){let f=i(M),v=l(f,"imgBgPreview");x(f,C,!1,T=>{v&&tt(T)&&v.style.setProperty("background-image",`url("${T}")`)})}function u(M,C){try{if(C){let v=C.querySelector("style");if(v||(v=C.closest("p")?.querySelector("style")??null),v)return v.textContent??""}let f=o.findInBody(M,Br)[0];if(f)return f.textContent??""}catch{}return""}function h(M){return o.findInBody(M,".imgBgAncora")[0]}function S(M,C){let f=C??n??o.getInstance(),v=i(M),T=l(v,"imgBgPreview");if(!f)return T?.style.setProperty("background-image","none"),!1;let L=h(f),w=L?Vr(L):null,_=u(f,L).match(/\((.*?)\)/),I=_?.[1]?_[1].replace(/('|")/g,""):"";return I&&tt(I)?(T?.style.setProperty("background-image",`url("${I}")`),w&&(T?.style.setProperty("background-position",w.posicao),T?.style.setProperty("background-size",w.disposicao),T?.style.setProperty("background-repeat",w.repeticao)),I):(T?.style.setProperty("background-image","none"),!1)}function E(M,C){let f=C??n??o.getInstance(),v=i(M),T=f?h(f):void 0,L=T?Vr(T):ye,w=l(v,"fileInputImportImage");w&&(w.value=""),a(v,"tipoLayout",L.layout),a(v,"tipoPapel",L.papel),a(v,"tipoEscala",L.escala),a(v,"tipoMargem",L.margem),a(v,"tipoPadding",L.padding),a(v,"tipoFonte",L.fonte),a(v,"tipoPosicao",L.posicao),a(v,"tipoDisposicao",L.disposicao),a(v,"textoCabecalho",L.cabecalho),a(v,"textoRodape",L.rodape),s(v,"visibleOnPrint",L.visivel),s(v,"onlyFirst",L.primeirapg),s(v,"reduceQualityImg",L.reducao),a(v,"tipoRepeticao",L.repeticao),a(v,"tipoUtilizacao",L.utilizacao),p(v),f&&S(v,f),b(v,f)}function k(M){return rt({primeirapg:c(M,"onlyFirst"),cabecalho:d(M,"textoCabecalho"),rodape:d(M,"textoRodape"),visivel:c(M,"visibleOnPrint"),reducao:c(M,"reduceQualityImg"),layout:d(M,"tipoLayout"),papel:d(M,"tipoPapel"),margem:d(M,"tipoMargem"),padding:d(M,"tipoPadding"),escala:d(M,"tipoEscala"),fonte:d(M,"tipoFonte"),posicao:d(M,"tipoPosicao"),disposicao:d(M,"tipoDisposicao"),utilizacao:d(M,"tipoUtilizacao"),repeticao:d(M,"tipoRepeticao")})}function x(M,C,f=!1,v){let T=C??n??o.getInstance(),L=i(M),w=T?S(L,T):!1,_=l(L,"fileInputImportImage")?.files?.[0],I=k(L);return _?_.type&&!/^image\//i.test(_.type)?(r("Escolha um arquivo de imagem."),!1):(P(_,I,v||void 0),!0):f&&w?(O(w,I,T),!0):!f&&w&&typeof v=="function"?(v(w,I),!0):!1}function P(M,C,f){let v=new t.FileReader;v.onload=()=>{let T=String(v.result??"");if(!/^data:image\//i.test(T)){r("Escolha um arquivo de imagem.");return}if(Number(t.qualidadeImagens??0)>0&&C.reducao&&typeof t.qualityImages=="function"){let w=e.doc.createElement("img");w.className="img-base64",w.onload=()=>{try{t.qualityImages?.(w,w)}catch{}let _=0,I=()=>{_+=1;let R=w.getAttribute("src")??T;R!==T||_>=50?f?.(R,C):setTimeout(I,60)};setTimeout(I,60)},w.src=T}else setTimeout(()=>f?.(T,C),10)},v.onerror=()=>r("N\xE3o foi poss\xEDvel ler a imagem."),v.readAsDataURL(M)}function N(M){let C=e.win.DOMParser??globalThis.DOMParser;return new C().parseFromString(`<!doctype html><html><body>${M}</body></html>`,"text/html")}function B(M,C,f){let v=M.createElement("p");v.setAttribute("class","Tabela_Texto_Alinhado_Esquerda");let T=M.createElement("span");T.setAttribute("class","imgBgAncora"),T.setAttribute("title",zi(f));let L=[["cabecalho",f.cabecalho],["rodape",f.rodape],["primeirapg",String(f.primeirapg)],["visivel",String(f.visivel)],["reducao",String(f.reducao)],["layout",f.layout],["papel",f.papel],["margem",f.margem],["padding",f.padding],["escala",f.escala],["fonte",f.fonte],["posicao",f.posicao],["disposicao",f.disposicao],["utilizacao",f.utilizacao],["repeticao",f.repeticao]];for(let[_,I]of L)T.setAttribute(`data-${_}`,I);T.append(M.createTextNode(zr));let w=M.createElement("style");return w.setAttribute("data-style","seipro-imagebg-print"),w.setAttribute("type","text/css"),w.append(M.createTextNode(Hi(C,f))),v.append(T,w),v}function H(M){let C=h(M);if(!C)return;let f=[0,1,0,1];C.style.setProperty("transition","opacity .1s"),f.forEach((v,T)=>{setTimeout(()=>{C.style.setProperty("opacity",String(v)),T===f.length-1&&(C.style.removeProperty("opacity"),C.style.removeProperty("transition"))},T*100)});try{C.scrollIntoView?.()}catch{}}function O(M,C,f){let v=f??n??o.getInstance();if(!v)return;if(!tt(M)){r("Imagem de fundo inv\xE1lida: use uma imagem do computador (PNG, JPG ou SVG).");return}if(o.somenteLeitura(v)){o.recusarEscrita();return}let T=rt(C);o.focus(v),o.saveSnapshot(v),o.transformBodyHtml(v,L=>{let w=N(L),_=w.body,I=_.querySelector(".imgBgAncora");I&&(I.closest("p")??I).remove();for(let R of Array.from(_.querySelectorAll(Br)))(R.closest("p")??R).remove();return _.prepend(B(w,M,T)),_.innerHTML}),o.saveSnapshot(v),t.enableButtonSavePro?.(),setTimeout(()=>H(v),0)}function F(M){return o.findInBody(M,"style").some(C=>Gr(C.closest("p")))}function K(M){let C=M??o.getInstance();if(!C||!F(C))return!1;let f=()=>{o.transformBodyHtml(C,v=>{let T=N(v);for(let L of Array.from(T.body.querySelectorAll("p > style"))){let w=L.parentElement;if(!w||!Gr(w))continue;let _=T.createElement("span");_.setAttribute("class","imgBgAncora"),_.setAttribute("title",qi),_.append(T.createTextNode(zr)),w.prepend(_)}return T.body.innerHTML})};return t.SeiProGhs?.semSujar?t.SeiProGhs.semSujar(f,C):f(),!0}function W(M){let C=M??n??o.getInstance();if(!C)return;n=C;let f=g("input",{type:"file",id:"fileInputImportImage",accept:"image/*"}),v=g("input",{type:"number",step:"10",id:"tipoEscala",class:"tipoEscala",value:ye.escala}),T=g("input",{type:"text",id:"textoCabecalho",class:"textoCabecalho",value:""}),L=g("input",{type:"text",id:"textoRodape",class:"textoRodape",value:""}),w=Zr.map(j=>[j,j]),_=De("Restaurar padr\xF5es",()=>E(q,C),{id:"resetImgBgLink"}),I=g("button",{type:"button",id:"okImgBg",class:"spro-botao primario",onclick:()=>{if(o.somenteLeitura(C)){o.recusarEscrita();return}if(!x(q,C,!0,(X,oe)=>O(X,oe,C))){l(q,"fileInputImportImage")?.files?.[0]||r("Selecione uma imagem para usar como fundo da p\xE1gina.");return}z.fechar()}},"OK"),R=ne(Q("Importar imagem (PNG, JPG ou SVG)",{para:"fileInputImportImage"},f),ce("tres",Q("Layout",{para:"tipoLayout"},m("tipoLayout",Wr,ye.layout)),Q("Tamanho do Papel",{para:"tipoPapel"},m("tipoPapel",Kr,ye.papel)),Q("Escala (%)",{para:"tipoEscala"},ro(v,"%"))),ce("tres",Q("Margens Externas",{para:"tipoMargem"},m("tipoMargem",Jr,ye.margem)),Q("Margens Internas",{para:"tipoPadding"},m("tipoPadding",Xr,ye.padding)),Q("Fonte",{para:"tipoFonte"},m("tipoFonte",w,ye.fonte))),ce("tres",Q("Posi\xE7\xE3o da Imagem",{para:"tipoPosicao"},m("tipoPosicao",Yr,ye.posicao)),Q("Disposi\xE7\xE3o da Imagem",{para:"tipoDisposicao"},m("tipoDisposicao",en,ye.disposicao)),Q("Repeti\xE7\xE3o da Imagem",{para:"tipoRepeticao"},m("tipoRepeticao",on,ye.repeticao))),ce("tres",Q("Utiliza\xE7\xE3o da Imagem",{para:"tipoUtilizacao"},m("tipoUtilizacao",tn,ye.utilizacao)),Q("Texto do Cabe\xE7alho",{para:"textoCabecalho"},T),Q("Texto do Rodap\xE9",{para:"textoRodape"},L)),g("div",{class:"spro-checklist"},be({id:"visibleOnPrint",class:"visibleOnPrint",checked:!0},"Vis\xEDvel apenas ao imprimir"),be({id:"onlyFirst",class:"onlyFirst"},"Aplicar apenas na primeira p\xE1gina"),be({id:"reduceQualityImg",class:"reduceQualityImg",checked:!0},"Reduzir qualidade da imagem")),g("div",{class:"spro-dialogo-rodape"},_,I)),q=g("div",{id:Fr,class:"spro-lateral-imgbg"},R,y());for(let j of Array.from(q.querySelectorAll("input, select")))j.addEventListener("change",()=>{p(q),b(q,C)});v.addEventListener("input",()=>p(q));let z=re(e.doc,{titulo:"Adicionar Imagem de Fundo e Configura\xE7\xF5es de P\xE1gina para Impress\xE3o",largura:960,conteudo:q});E(q,C)}function J(M){t.setParamEditor?.(M);let C=o.getInstance(M);if(!C){typeof t.alertaBoxPro=="function"?t.alertaBoxPro("Aten\xE7\xE3o","exclamation-circle","Editor n\xE3o encontrado."):r("Editor n\xE3o encontrado.");return}n=C,W(C)}return{pageImageBackground:J,getDialogPageImageBackground:()=>{},openDialogPageImageBackground:W,getImagemBgOnEditor:S,resetOptionsImgBg:E,getPreviewImagePageBackground:b,getImagePageBackground:x,loadImagePageBackground:P,templateImagePageBackground:O,normalizeImgBgAncora:K}},iniciar(e){if(e.adaptador.versao!==5)return;let o=e.win,t=nt.globais(e),r=15,n=()=>{let i=e.adaptador.getInstance();if(i&&o.SeiProGhs?.estaLiberado?.(i)){t.normalizeImgBgAncora(i);return}r-=1,r>0&&setTimeout(n,200)};n()}};function nn(e){return{onclick:e,onkeydown:o=>{let t=o.key;t!=="Enter"&&t!==" "||(o.preventDefault(),e(o))}}}function ko(e,o){return new Promise((t,r)=>{let n=new e.Image;n.crossOrigin="anonymous",n.onload=()=>{try{let i=e.document.createElement("canvas");i.width=n.width,i.height=n.height,i.getContext("2d")?.drawImage(n,0,0),t(i.toDataURL("image/png"))}catch(i){r(i)}},n.onerror=()=>r(new Error("imagem nao carregou")),n.src=o})}function xe(e){try{let o=new URL(e);return o.protocol==="http:"||o.protocol==="https:"}catch{return!1}}function at(e){let o=Number.parseInt(String(e??""),10);return Number.isNaN(o)?60:Math.min(100,Math.max(1,o))}var an={id:"image-quality",globais(e){let o=e.adaptador,t=e.win;function r(n){let i=o.getInstance(n);if(!i)return;let l=no({id:"batchImgQualityRange",min:1,max:100,step:1,value:at(t.qualidadeImagens)});l.addEventListener("input",()=>Ue(a,"batchImgQualityRange",`${l.value}%`));let d=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let s=Number(l.value);o.withEdit(i,()=>{for(let m of o.findInBody(i,"img"))t.qualityImages?.(m,m,s*.01)}),c.fechar()}},"Aplicar"),a=ne(Q("Qualidade da imagem",{para:"batchImgQualityRange",valor:`${l.value}%`},l),pe("Qualidade menor deixa o arquivo mais leve, com mais perda de nitidez. Vale para todas as imagens do documento."),g("div",{class:"spro-dialogo-rodape"},d)),c=re(e.doc,{titulo:"Reduzir qualidade das imagens",largura:460,conteudo:a})}return{openDialogBatchImgQuality:r,getDialogBatchImgQuality:()=>{}}}};var Bi="Escolha um arquivo de imagem.",Fi="Escolha uma imagem ou informe a URL.",ji="Informe uma URL de imagem v\xE1lida (http ou https).",Qi="N\xE3o foi poss\xEDvel converter a imagem da URL em base64 (o servidor da imagem n\xE3o permite a c\xF3pia). Baixe a imagem e envie o arquivo.",Ui="Na imagem centralizada (em bloco) o SEI 5 guarda s\xF3 o tamanho e o texto alternativo. Para margens, borda, filtro e alinhamento, escolha antes \u201CTexto ao redor\u201D na barra da imagem.";function Vi(e){return e>1099511627776?`${Math.round(e/1099511627776*100)/100} Tb`:e>1073741824?`${Math.round(e/1073741824*100)/100} Gb`:e>1048576?`${Math.round(e/1048576*100)/100} Mb`:`${Math.round(e/1024*100)/100} Kb`}function Gi(e){let o=e.replace(/\s+/g,"");if(!/^[A-Za-z0-9+/]*={0,2}$/.test(o))return null;let t=o.endsWith("==")?2:o.endsWith("=")?1:0;return Math.floor(o.length*3/4)-t}function Wi(e){let o=new Map;for(let t of(e.getAttribute("style")??"").split(";")){let r=t.indexOf(":");if(r<0)continue;let n=t.slice(0,r).trim().toLowerCase();n&&o.set(n,t.slice(r+1).trim())}return o}function sn(e,o,t){let r=`<img src="${ae(e)}"`;for(let[n,i]of Object.entries(o)){if(i===""){n==="alt"&&(r+=' alt=""');continue}r+=` ${n}="${ae(i)}"`}return t&&(r+=` style="${ae(t)}"`),`${r}>`}var Ki=[{k:"width",attr:"width",css:"width:#;",minimo:1},{k:"height",attr:"height",css:"height:#;",minimo:1},{k:"maxwidth",attr:"maxwidth",css:"max-width:#;object-fit: contain;",minimo:1},{k:"maxheight",attr:"maxheight",css:"max-height:#;object-fit: contain;",minimo:1},{k:"vmargin",attr:"vspace",css:"margin-top:#;margin-bottom:#;",minimo:0},{k:"hmargin",attr:"hspace",css:"margin-left:#;margin-right:#;",minimo:0},{k:"align",attr:"align",css:""},{k:"filter",attr:"filter",css:""},{k:"border",attr:"border",css:"border:# solid black;",minimo:0}],ln={grayscale:"filter:grayscale(1);",blur:"filter:blur(3px);",shadow:"filter:drop-shadow(2px 4px 6px black);",invert:"filter:invert(1);",sepia:"filter:sepia(1);"},Ji=[["none","N\xE3o definido"],["top","Superior"],["bottom","Inferior"],["left","Esquerda"],["right","Direita"]],Xi=[["none","N\xE3o definido"],["grayscale","Escala de Cinza"],["blur","Borrado"],["shadow","Caixa Sombreada"],["invert","Cores Invertidas"],["sepia","Envelhecido"]],Zi=e=>e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1,cn={id:"image-base64",globais(e){let o=e.adaptador,t=e.win,r=f=>ee(e.doc,f),n=f=>{let v=Number.parseFloat(String(t.qualidadeImagens));return Number.isNaN(v)?f:v},i=()=>{let f=e.win.Image;return f?new f:e.doc.createElement("img")},l=f=>(e.imagemParaDataUri??(v=>ko(e.win,v)))(f),d=(f,v)=>f.querySelector(`#${v}`),a=(f,v)=>d(f,v)?.value??"",c=(f,v,T)=>{let L=d(f,v);L&&(L.value=T)},s=(f,v,T)=>{if(typeof T!="string"||T==="")return;let L=d(f,v);L&&(L.tagName==="SELECT"&&![...L.querySelectorAll("option")].some(w=>w.getAttribute("value")===T)||(L.value=T))},m=(f,v)=>{let T=f.querySelector("#b64_loading");T&&(T.textContent=v)};function y(f){let v=_=>a(f,_),T=_=>{let I=Number.parseInt(_,10);return Number.isNaN(I)?0:I},[L,w]=[v("b64_width"),v("b64_height")];return{w:T(L),h:T(w),uw:L.includes("%")?"%":"px",uh:w.includes("%")?"%":"px"}}function p(f,v,T){let L=y(f),w="px";T==="width"?(L.uw==="%"&&(w="%"),L.h=Math.round(L.w/v.imgScal)):(L.uh==="%"&&(w="%"),L.w=Math.round(L.h*v.imgScal)),c(f,"b64_width",w==="%"?`${L.w}%`:String(L.w)),c(f,"b64_height",w==="%"?`${L.h}%`:String(L.h))}function b(f,v){let T=a(f,v),L=Number.parseInt(T,10);c(f,v,`${Number.isNaN(L)?0:L}${T.includes("%")?"%":""}`)}function u(f,v,T){if(typeof T!="string"||!T){m(f,"");return}let L=f.querySelector("#b64_preview"),w=i();m(f,"Carregando..."),w.onload=()=>{m(f,"");let _=w.naturalWidth||w.width||0,I=w.naturalHeight||w.height||0,R=!a(f,"b64_width"),q=!a(f,"b64_height");R&&(c(f,"b64_width",String(_)),v.autoW=String(_)),q&&(c(f,"b64_height",String(I)),v.autoH=String(I)),R&&q&&_>0&&I>0&&(v.imgScal=_/I),w.classList.add("previewImage"),w.setAttribute("alt",""),w.getAttribute("data-width")||w.setAttribute("data-width",String(_)),w.getAttribute("data-height")||w.setAttribute("data-height",String(I)),L?.append(w)},w.onerror=()=>m(f,""),w.onabort=()=>m(f,""),w.src=T,/^data:/i.test(T)||l(T).then(_=>{w.setAttribute("src",_)},()=>{})}function h(f,v,T){if(!T?.length)return;m(f,"Carregando...");let L=e.win.FileReader,w=!1,_=!1;for(let I of Array.from(T)){if(I?.type&&!/image.*/.test(I.type)){_=!0;continue}if(!L)continue;w=!0;let R=new L;R.onload=()=>{m(f,""),u(f,v,String(R.result??""))},R.onerror=()=>m(f,""),R.onabort=()=>m(f,"");try{R.readAsDataURL(I)}catch{m(f,"")}}w||(m(f,""),_&&r(Bi))}function S(f){let v=o.getSelectionElement(f);return v?.tagName&&v.tagName.toLowerCase()==="img"?v:v?.querySelector?.("img")??null}function E(f,v,T){let L=T.getAttribute("src"),w=T;if(typeof L=="string"&&L.startsWith("data:")){let q=Gi(L.slice(L.indexOf(",")+1)),z=f.querySelector("#b64_imglength");q!==null&&z&&(z.textContent=`Tamanho da imagem: ${Vi(q)}`)}let _=T.getAttribute("width"),I=T.getAttribute("height");if((_===null||I===null)&&w.naturalWidth&&(_=String(w.width||w.naturalWidth),I=String(w.height||w.naturalHeight||"")),_!==null&&I!==null){c(f,"b64_width",_),c(f,"b64_height",I);let q=Number.parseInt(_,10),z=Number.parseInt(I,10);v.imgScal=!Number.isNaN(q)&&!Number.isNaN(z)&&z>0&&q>0?q/z:1}typeof L=="string"&&(L.startsWith("data:")?u(f,v,L):(c(f,"b64_url",L),v.ultimaUrl=L)),s(f,"b64_alt",T.getAttribute("alt")),s(f,"b64_hmargin",T.getAttribute("hspace")),s(f,"b64_vmargin",T.getAttribute("vspace")),s(f,"b64_border",T.getAttribute("border")),s(f,"b64_maxwidth",T.getAttribute("maxwidth")),s(f,"b64_maxheight",T.getAttribute("maxheight")),s(f,"b64_filter",T.getAttribute("filter"));let R=T.getAttribute("quality");if(typeof R=="string"&&R!==""){let q=Math.round(Number.parseFloat(R)*100);Number.isNaN(q)||c(f,"b64_quality",String(q))}switch(T.getAttribute("align")){case"top":case"text-top":c(f,"b64_align","top");break;case"baseline":case"bottom":case"text-bottom":c(f,"b64_align","bottom");break;case"left":c(f,"b64_align","left");break;case"right":c(f,"b64_align","right");break}}function k(f,v){let L=v.closest?.(".ck-widget")?.parentElement;if(L?.tagName!=="SPAN"||!L.getAttribute("style"))return;let w=Wi(L),_=se=>{let Z=Number.parseInt(se??"",10);return Number.isNaN(Z)?"":String(Z)},I=w.get("border"),[R,q]=I?I.split(/\s+/):[w.get("border-top-width"),w.get("border-top-style")];q&&q!=="none"&&s(f,"b64_border",_(R)),s(f,"b64_hmargin",_(w.get("margin-left"))),s(f,"b64_vmargin",_(w.get("margin-top"))),s(f,"b64_maxwidth",_(w.get("max-width"))),s(f,"b64_maxheight",_(w.get("max-height")));let z=w.get("filter")??"",j=/invert/.test(z)?"invert":/grayscale/.test(z)?"grayscale":/blur/.test(z)?"blur":/drop-shadow/.test(z)?"shadow":/sepia/.test(z)?"sepia":"";s(f,"b64_filter",j);let X=w.get("float"),oe=w.get("vertical-align");s(f,"b64_align",X==="left"||X==="right"?X:oe==="top"||oe==="bottom"?oe:"")}function x(f,v,T,L){let w=T.getAttribute("src");if(typeof w!="string"||w==="")return null;let _=T.getAttribute("data-width"),I=T.getAttribute("data-height"),R={src:w,attrs:{alt:a(f,"b64_alt").trim()},css:[]},q=!1,z=!1;for(let{k:se,attr:Z,css:de,minimo:ue}of Ki){let ie=a(f,`b64_${se}`),A=ie,D=ie,$=ie,U=de;if(se==="align"?ie==="top"||ie==="bottom"?U="vertical-align:#;":ie==="left"||ie==="right"?U="float:#;":A=null:se==="filter"&&(ln[ie]?U=ln[ie]:A=null),ue!==void 0){let G=Number.parseInt(ie,10);Number.isNaN(G)||G<ue?A=null:ie.includes("%")?(D=`${G}%`,$=`${G}%`):(D=String(G),$=`${G}px`)}A!==null&&(se==="width"&&_&&!L&&ie===v.autoW?R.attrs.width=_:se==="height"&&I&&!L&&ie===v.autoH?R.attrs.height=I:(R.attrs[Z]=D,R.css.push(U.replace(/#/g,$)),se==="maxwidth"&&(q=!0),se==="maxheight"&&(z=!0)))}q&&delete R.attrs.height,z&&delete R.attrs.width;let j=n(60),X=a(f,"b64_quality").trim(),oe=X!==""?Number.parseInt(X,10)*.01:j*.01;return Number.isNaN(oe)&&(oe=j*.01),oe=Math.round(Math.min(1,Math.max(0,oe))*100)/100,j>0&&(R.attrs.quality=String(oe)),R}function P(f,v){let T=f.attrs.width,L=T?`width:${/%$/.test(T)?T:`${Number.parseInt(T,10)}px`};`:"",w=sn(f.src,{alt:f.attrs.alt??""},L),_=f.css.filter(I=>!/^(width|height):/.test(I)&&!/^(border|margin)[^:]*:0(px|%)?[ ;]/.test(I)).map(I=>I.replace(/object-fit:\s*contain;?/g,"")).filter(I=>I);return!v||!_.length?{html:w,estilos:_}:(_.some(I=>/^(margin|border)/.test(I))&&_.unshift("display:inline-block;"),{html:`<span style="${ae(_.join(""))}">${w}</span>`,estilos:_})}function N(f,v){return new Promise(T=>{if(!/^data:image\/(png|jpe?g|webp|bmp)/i.test(f)||!(v>0&&v<1))return T(f);let L=i();L.onload=()=>{try{let w=e.doc.createElement("canvas");w.width=L.naturalWidth,w.height=L.naturalHeight;let _=w.getContext("2d");if(!_)return T(f);_.fillStyle="#fff",_.fillRect(0,0,w.width,w.height),_.drawImage(L,0,0);let I=w.toDataURL("image/jpeg",v);T(I.length<f.length?I:f)}catch{T(f)}},L.onerror=()=>T(f),L.onabort=()=>T(f),L.src=f})}function B(f,v){try{let T=v.closest?.(".ck-widget"),L=T?f.editing.view.domConverter.mapDomToView(T):null;return L?f.editing.mapper.toModelElement(L):null}catch{return null}}function H(f,v,T){try{let L=B(f,v);if(!L||!/^image/.test(L.name))return!1;let w=L.name==="imageBlock"?"$root":"$block",_=f.data.toModel(f.data.processor.toView(T),w),I=null,R=z=>{if(!(I||!z.is?.("element"))){if(/^image/.test(z.name)){I=z;return}for(let j of z.getChildren())R(j)}};for(let z of _.getChildren())R(z);let q=I;return q?(f.model.change(z=>{if(q.name!==L.name){f.model.insertContent(_,f.model.createRangeOn(L));return}let j=new Set;for(let[X]of q.getAttributes())j.add(X);for(let X of Array.from(L.getAttributeKeys()))j.has(X)||z.removeAttribute(X,L);for(let[X,oe]of q.getAttributes())z.setAttribute(X,oe,L)}),!0):!1}catch(L){return console.warn("[SEIPro] Formatar imagem (SEI 5):",L instanceof Error?L.message:L),!1}}async function O(f,v,T){let L=f,_=(T?B(L,T):null)?.name==="imageBlock",R=!T||T.getAttribute("src")!==v.src?Number.parseFloat(v.attrs.quality??""):Number.NaN;v.src=await N(v.src,R);let q=P(v,!_);if(T&&H(L,T,q.html)){_&&q.estilos.length&&r(Ui);return}o.withEdit(f,()=>o.insertHtml(f,q.html))}function F(f,v,T){o.withEdit(f,()=>{if(T&&typeof T.setAttribute=="function"){T.setAttribute("src",v.src);for(let[w,_]of Object.entries(v.attrs))_!==""&&T.setAttribute(w,_);v.css.length&&T.setAttribute("style",v.css.join(""))}else o.insertElement(f,sn(v.src,v.attrs,v.css.join("")))});let L=n(0);L>0&&typeof t.qualityImages=="function"&&setTimeout(()=>{try{for(let w of o.findInBody(f,"img")){if(w.getAttribute("data-cke-quality-applied"))continue;let _=w.getAttribute("quality");t.qualityImages?.(w,w,_?Number.parseFloat(_):L*.01),w.setAttribute("data-cke-quality-applied","1")}}catch{}},0)}async function K(f,v,T){o.versao===5&&"model"in f?await O(f,v,T):F(f,v,T)}async function W(f,v,T,L){if(o.somenteLeitura(T))return o.recusarEscrita(),!1;let w=[...f.querySelectorAll("#b64_preview img.previewImage")];if(!w.length){let I=a(f,"b64_url").trim();if(!I)return r(Fi),!1;if(!xe(I)&&!/^data:image\//i.test(I))return r(ji),!1;let R=e.doc.createElement("img");R.setAttribute("src",I);let q=x(f,v,R,L);return q&&await K(T,q,L),!0}let _=!1;for(let I of w){if(xe(I.getAttribute("src")??""))continue;let R=x(f,v,I,L);R&&(await K(T,R,L),_=!0)}return _?!0:(r(Qi),!1)}let J=(f,v={})=>g("input",{type:"text",id:f,autocomplete:"off",...v}),M=(f,v)=>g("select",{id:f},...v.map(([T,L])=>g("option",{value:T},L)));function C(f,v){let L=f!==null&&typeof f=="object"&&("model"in f||"insertElement"in f||"getSelection"in f)?f:o.getInstance(f??null);if(!L)return;let w=typeof e.win.FileReader<"u",I=(v&&v.nodeType===1?v:null)??S(L),R={imgScal:1,lock:!0,autoW:"",autoH:"",ultimaUrl:""},q=J("b64_url",{spellcheck:"false",placeholder:"https://\u2026"}),z=w?be({id:"b64_urlcheckbox"},"URL da Imagem:"):null,j=[],X=null,oe=null;if(w){oe=g("input",{type:"file",id:"b64_file",accept:"image/*",multiple:!0,style:"display:none;"});let V=oe;X=g("div",{id:"b64_dropzone",class:"spro-zona dropFilePro",role:"button",tabindex:"0",...nn(Y=>{Y.target?.getAttribute?.("id")!=="b64_file"&&typeof V.click=="function"&&V.click()})},g("span",{},"Arraste arquivos para c\xE1 ou clique para selecionar"),oe),j.push(Q(null,{},be({id:"b64_filecheckbox",checked:"checked"},"Navegar neste computador:"),X)),j.push(Q(null,{para:"b64_url"},z,q))}else j.push(Q("URL da Imagem:",{para:"b64_url"},q));let se=ne(...j,g("div",{id:"b64_loading",class:"spro-dica",role:"status","aria-live":"polite"}),g("div",{id:"b64_preview",class:"spro-previa lista dropFilePro","data-vazio":"Nenhuma imagem selecionada"}));se.id="b64TabSource";let Z=J("b64_width"),de=J("b64_height"),ue=g("input",{type:"number",id:"b64_quality",min:"1",max:"100",value:String(at(t.qualidadeImagens))}),ie=ne(Q("Texto Alternativo",{para:"b64_alt",largo:!0},J("b64_alt")),ce("tres",Q("Largura",{para:"b64_width"},Z),Q("Altura",{para:"b64_height"},de),Q(null,{},be({id:"b64_lock",checked:"checked"},"Travar Propor\xE7\xF5es"))),ce("tres",Q("Margem Vertical",{para:"b64_vmargin"},J("b64_vmargin",{value:"0"})),Q("Margem Horizontal",{para:"b64_hmargin"},J("b64_hmargin",{value:"0"})),Q("Borda",{para:"b64_border"},J("b64_border",{value:"0"}))),ce("tres",Q("Largura M\xE1xima",{para:"b64_maxwidth"},J("b64_maxwidth",{value:"0"})),Q("Altura M\xE1xima",{para:"b64_maxheight"},J("b64_maxheight",{value:"0"})),Q("Alinhamento",{para:"b64_align"},M("b64_align",Ji))),ce("tres",Q("Qualidade da Imagem (1 = baixa / 100 = alta)",{para:"b64_quality"},ue),Q("Filtro",{para:"b64_filter"},M("b64_filter",Xi)),Q(null,{},g("div",{id:"b64_imglength",class:"spro-dica"}))));ie.id="b64TabProps";let A=we("b64",[["source","Imagem"],["props","Propriedades"]],{source:se,props:ie}),D=g("button",{type:"button",class:"spro-botao primario"},I?"Aplicar":"Inserir"),$=g("div",{id:"dialogUploadImgBase64Pro",class:"spro-form seipro-b64-dialog"},g("div",{id:"b64Tabs"},A.barra,g("div",{},...A.paineis)),g("div",{class:"spro-dialogo-rodape"},D));X&&oe&&(X.addEventListener("dragover",V=>{V.preventDefault(),V.stopPropagation()}),X.addEventListener("drop",V=>{V.preventDefault(),V.stopPropagation(),h($,R,V.dataTransfer?.files)}),oe.addEventListener("change",()=>h($,R,oe?.files)));let U=()=>{let V=q.value.trim();if(z){let Y=z.querySelector("input");Y&&(typeof Y.checked=="boolean"?Y.checked=!!V:V?Y.setAttribute("checked","checked"):Y.removeAttribute("checked"))}!V||V===R.ultimaUrl||(R.ultimaUrl=V,u($,R,V))};q.addEventListener("change",U),q.addEventListener("blur",U),d($,"b64_lock")?.addEventListener("change",()=>{R.lock=Zi(d($,"b64_lock")),R.lock&&p($,R,"width")});for(let V of["input","keyup"]){Z.addEventListener(V,()=>R.lock&&p($,R,"width")),de.addEventListener(V,()=>R.lock&&p($,R,"height"));for(let Y of["b64_vmargin","b64_hmargin","b64_border","b64_maxwidth","b64_maxheight"])d($,Y)?.addEventListener(V,()=>b($,Y))}I&&(E($,R,I),o.versao===5&&k($,I)),D.addEventListener("click",()=>{D.hasAttribute("disabled")||(D.setAttribute("disabled",""),W($,R,L,I).then(V=>{V&&G.fechar()}).catch(V=>r(`N\xE3o foi poss\xEDvel inserir a imagem: ${V instanceof Error?V.message:String(V)}`)).finally(()=>D.removeAttribute("disabled")))});let G=re(e.doc,{titulo:"Imagem",largura:760,conteudo:$});A.selecionar(I?"props":"source")}return{initDialogUploadImgBase64:()=>{},getDialogUploadImgBase64:()=>{},openDialogUploadImgBase64:C}}};function Ie(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelElement(t):null}function Xe(e,o){let t=o?.root?.rootName;return!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[t]?.somenteLeitura}var Yi='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V8h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H8V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M16.4 9.6l1.99 2a.75.75 0 0 1 0 1.06l-5.3 5.3a.75.75 0 0 1-.4.2l-2.4.4a.5.5 0 0 1-.57-.57l.4-2.4a.75.75 0 0 1 .2-.4l5.3-5.3a.75.75 0 0 1 1.06 0zm-.53 1.6l-4.6 4.6-.2 1.13 1.13-.2 4.6-4.6-.93-.93z"/></svg>',es='<svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 3h11A1.5 1.5 0 0 1 15 4.5V9h-1.5V4.5h-11v8.2l3.1-3.1a.75.75 0 0 1 1.06 0l2 2-1.06 1.06L6.13 11.2 2.5 14.83v.67H9V17H2.5A1.5 1.5 0 0 1 1 15.5v-11A1.5 1.5 0 0 1 2.5 3z"/><circle cx="10.5" cy="6.8" r="1.3"/><path d="M11 11h8v1.5h-8zM11 14h8v1.5h-8zM11 17h8v1.5h-8z"/><path d="M13 10h1.5v3.5H13zM16.5 13h1.5v3.5h-1.5zM13.5 16h1.5v3.5h-1.5z"/></svg>',os=".ck-widget_selected img, .image_selected img, img.ck-widget_selected";function dn(e){let o=e.adaptador,t=e.win,r=h=>ee(e.doc,h),n=[{nome:"seiProFormatarImagem",label:"Formatar imagem (SEI Pro)",rotuloMenu:"Formatar Imagem",icone:es,executar:(h,S)=>{typeof t.openDialogUploadImgBase64=="function"&&t.openDialogUploadImgBase64(h,S)}},{nome:"seiProEditarImagem",label:"Editar imagem (SEI Pro)",rotuloMenu:"Editar Imagem",icone:Yi,executar:(h,S)=>a(null,S)}];function i(h){let S=o.getSelectionElement(h);if(S){if(S.tagName?.toLowerCase()==="img")return S;let E=S.querySelector?.("img");if(E)return E;let x=S.closest?.("figure, .image, .image-inline, .ck-widget")?.querySelector("img");if(x)return x}try{let E=o.findInBody(h,os);if(E.length)return E[0]}catch{}try{let E=o.findInBody(h,"img");if(E.length===1)return E[0]}catch{}return null}function l(h,S,E){try{let k=S.closest(".ck-widget"),x=k?Ie(h,k):null;if(x?.hasAttribute("src"))return h.model.change(P=>P.setAttribute("src",E,x)),!0}catch{}return!1}function d(h,S,E,k){if(!S||!k)return;if(o.versao!==5){o.withEdit(h,()=>S.setAttribute("src",k));return}let x=!1;if(o.withEdit(h,()=>{x=l(h,S,k)}),x)return;let P=!1;try{o.transformBodyHtml(h,N=>{if(typeof N!="string"||!E)return N;let B=N.indexOf(E);return B===-1?N:(P=!0,N.slice(0,B)+k+N.slice(B+E.length))})}catch{}if(!P){try{S.setAttribute("src",k)}catch{}r("A imagem foi editada, mas a grava\xE7\xE3o no SEI 5 pode n\xE3o persistir. Verifique antes de salvar.")}}function a(h,S){if(!e.checkOpcao("editarimagens"))return;let E=h,k=E&&typeof E=="object"&&E.nodeType===void 0?E:o.getInstance(E??null);if(!k)return;let x=S||i(k),P=x?.getAttribute("src");if(!x||typeof P!="string"){r("Selecione uma imagem para editar.");return}if(o.somenteLeitura(k)){o.recusarEscrita();return}let N=Math.max(320,Math.min((t.innerWidth||905)-5,900)),B=Math.max(320,Math.min((t.innerHeight||700)-170,900)),H=!1,O=null,F=()=>O?.fechar(),K=C=>{C&&(o.somenteLeitura(k)?o.recusarEscrita():d(k,x,P,C)),F()},W=g("div",{id:"ImageEditorPro",style:`width:100%;height:${B}px;`}),J=g("button",{type:"button",id:"ImageEditorProAplicar",class:"spro-botao primario",onclick:()=>{let C=t.imgEditor;if(!C||typeof C.getCurrentImgData!="function")return F();K(C.getCurrentImgData()?.imageData?.imageBase64)}},"Aplicar");O=re(e.doc,{titulo:"Editar Imagem",conteudo:g("div",{style:`width:min(${N}px,calc(100vw - 80px));`},W,g("div",{class:"spro-barra fim"},J)),aoFechar:()=>{H=!0;try{t.imgEditor?.terminate?.()}catch{}t.imgEditor=null}});let M=()=>{if(H)return;let C=t.FilerobotImageEditor;if(typeof C>"u"){F(),r("N\xE3o foi poss\xEDvel carregar o editor de imagem.");return}let{TABS:f,TOOLS:v}=C,T=new C(W,{source:P,onSave:L=>K(L?.imageBase64),annotationsCommon:{fill:"#ff0000"},Text:{text:`${t.NAMESPACE_SPRO??""}...`},translations:{"toolbar.adjust":"Ajustes"},language:"pt",tabsIds:[f.ADJUST,f.ANNOTATE,f.FINETUNE,f.FILTERS,f.RESIZE,f.WATERMARK],defaultTabId:f.ADJUST,defaultToolId:v.TEXT,loadableDesignState:!1,observePluginContainerSize:!0});T.render({onClose:()=>{try{T.terminate?.()}catch{}F()}}),t.imgEditor=T,setTimeout(()=>{W.style.height=`${B}px`},500)};typeof t.checkLoadFileRobot=="function"?t.checkLoadFileRobot(M):M()}function c(h,S){try{let E=S.closest(".ck-widget"),k=E?Ie(h,E):null;k&&h.model.change(x=>x.setSelection(k,"on"))}catch{}}function s(h){let S=h.model.document.selection.getSelectedElement();if(!S?.is("element")||!/^image/.test(S.name))return null;let E=h.editing.mapper.toViewElement(S),k=E?h.editing.view.domConverter.mapViewToDom(E):null;return k?k.tagName==="IMG"?k:k.querySelector("img"):null}function m(h){if(!h?.ui||!h.plugins?.has("WidgetToolbarRepository"))return!1;let E=h.plugins.get("WidgetToolbarRepository")._toolbarDefinitions?.get("image");if(!E)return!1;let k=h.ui.componentFactory,x=n[0];if(!x||k.has(x.nome))return!0;let P=null;try{P=k.create("imageTextAlternative").constructor}catch{}if(!P)return!1;for(let B of n)k.add(B.nome,H=>{let O=new P(H);return O.set({label:B.label,icon:B.icone,tooltip:!0,withText:!1}),O.bind("isEnabled").to(h,"isReadOnly",F=>!F),O.on("execute",()=>B.executar(h,s(h))),O});let N=n.map(B=>B.nome);if(Array.isArray(E.itemsConfig)&&!E.itemsConfig.includes(N[0])&&E.itemsConfig.push("|",...N),E.initialized&&E.view?.items){let B=null;for(let H of E.view.items)if(H.element?.classList.contains("ck-toolbar__separator")){B=H;break}if(B)try{E.view.items.add(new B.constructor(h.locale))}catch{}for(let H of N)E.view.items.add(k.create(H))}return!0}function y(h){h?.model&&o.addContextMenu(h,S=>{let E=S&&(S.nodeType===1?S:S.parentElement),k=E?.closest?.(".ck-widget"),x=E?.tagName==="IMG"?E:k?.querySelector("img")??null;return!x||h.isReadOnly?[]:n.map(P=>({label:P.rotuloMenu,action:()=>{c(h,x),P.executar(h,x)}}))})}function p(){}function b(){return{imgEditor:null,openImageEditorPro:a,initDialogImageEditorPro:()=>{e.checkOpcao("editarimagens")&&void 0},getDialogImageEditorPro:p,menuImagemCK5Pro:y}}function u(){o.waitReady(3e4).then(h=>{o.versao!==5||!e.checkOpcao("editarimagens")||m(h)}).catch(()=>{})}return{globais:b,iniciar:u}}var un={id:"image-editor",globais:e=>dn(e).globais(),iniciar:e=>dn(e).iniciar()};var pn="Nenhum documento encontrado! Confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet e tente novamente.",ts="https://docs.google.com/feeds/download/documents/export/Export?id=",rs="https://docs.google.com/spreadsheets/d/e/";function gn(e){for(let o of[...e.childNodes])o.nodeType===8?o.parentNode?.removeChild(o):gn(o)}function mn(e){for(;e.firstChild;)e.parentNode?.insertBefore(e.firstChild,e);e.parentNode?.removeChild(e)}function ns(e,o){let t=o(`<!doctype html><html><body>${e}</body></html>`),r=t.body;for(let n of r.querySelectorAll("link, script, style, meta"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("o\\:p"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a.msocomanchor"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll('div[style="mso-element:comment-list"]'))n.parentNode?.removeChild(n);gn(r);for(let n of r.querySelectorAll("p.MsoNormal")){let i=n.getAttribute("align")==="center"?"Texto_Centralizado":"Texto_Justificado_Recuo_Primeira_Linha";n.classList.remove("MsoNormal"),n.removeAttribute("align"),n.removeAttribute("style"),n.classList.add(i);for(let d of[...n.querySelectorAll("span")])mn(d);let l=(d,a,c)=>{if((d.textContent??"").replace(/\u00a0/g," ").trim()!==""||d.querySelector("*")){let s=t.createElement("span");s.setAttribute("style",a);let m=t.createElement(c);for(;d.firstChild;)m.append(d.firstChild);s.append(m),d.parentNode?.insertBefore(s,d),d.parentNode?.insertBefore(t.createTextNode(" "),d)}d.parentNode?.removeChild(d)};for(let d of[...n.querySelectorAll("del")])l(d,"color:#FF0000;","s");for(let d of[...n.querySelectorAll("ins")])l(d,"color:#0000FF;","u")}for(let n of[...r.querySelectorAll(".WordSection1")])mn(n);return r.innerHTML}function as(e,o){let t=o(e),r=t.body??t.documentElement;for(let n of r.querySelectorAll("link, script, style, meta, title"))n.parentNode?.removeChild(n);for(let n of r.querySelectorAll("a[href]")){let i=n.getAttribute("href")??"";if(i.includes("https://www.google.com/url?q="))try{let l=new URL(i).searchParams.get("q");l&&(i=l)}catch{}n.setAttribute("href",i),n.setAttribute("target","_blank"),n.setAttribute("rel","noreferrer")}return r.innerHTML}var fn={id:"importar-doc",globais(e){let o=e.adaptador,t=e.win,r=E=>ee(e.doc,E),n=E=>new e.win.DOMParser().parseFromString(E,"text/html"),i=E=>(e.fetch??e.win.fetch.bind(e.win))(E),l=null;function d(){return t.mammoth?Promise.resolve():(l??=new Promise(E=>{let k=e.doc.createElement("script");k.src=`${e.base}js/lib/mammoth.browser.min.js`,k.onload=()=>E(),k.onerror=()=>E(),e.doc.head.append(k)}),l)}async function a(){return xo(e.doc),nr(vo())("Substituir todo o conte\xFAdo atual do documento pelo conte\xFAdo importado?","Substituir","Voltar")}function c(E,k,x){let P=x??o.getInstance();P&&(o.withEdit(P,()=>{if(k.substituir)o.setData(P,E);else{let N=o.getSelectionParagraph(P);N?o.insertHtmlBefore(P,N,E):o.insertHtml(P,E)}}),setTimeout(()=>{s(P),t.enableButtonSavePro?.()},0))}function s(E){let k=E,x=k&&(k.model||k.name)?k:o.getInstance();x&&o.transformBodyHtml(x,P=>ns(P,n))}async function m(E,k){let x=await E.arrayBuffer();return new TextDecoder(k?"windows-1252":"utf-8").decode(x)}async function y(E){return await d(),t.mammoth?(await t.mammoth.convertToHtml({arrayBuffer:await E.arrayBuffer()})).value:(r("Conversor de Word n\xE3o carregado. Tente novamente em instantes."),null)}async function p(E,k,x){let P=E.name.split(".").pop()?.toLowerCase()??"";if(P!=="docx"&&P!=="html"&&P!=="htm")return r("Formato n\xE3o suportado. Use um arquivo .docx ou .html"),!1;if(k.substituir&&!await a())return!1;try{let N=P==="docx"?await y(E):await m(E,k.windows1252);return N===null?!1:(c(N,k,x),k.trocarCampos&&setTimeout(()=>t.replaceDadosEditor?.(null),500),!0)}catch{return r("N\xE3o foi poss\xEDvel ler o arquivo. Confira se ele n\xE3o est\xE1 corrompido."),!1}}async function b(E,k,x,P){let N=P??o.getInstance();if(o.versao===4&&typeof t.loadGoogleDocs=="function"&&t.iframeEditor)return t.loadGoogleDocs(E,t.iframeEditor,k),!0;if(!N)return r("Editor n\xE3o encontrado."),!1;if(x&&!await a())return!1;try{let B=await i(E),H=B.ok?await B.text():"";return H?(c(as(H,n),{substituir:x},N),!0):(r(pn),!1)}catch{return r(pn),!1}}function u(E,k,x){let P=/\/d\/(.*?)(\/|$)/.exec(E);return P?b(`${ts}${P[1]}&exportFormat=html`,"docs",k,x):(r("Endere\xE7o do documento inv\xE1lido!"),Promise.resolve(!1))}function h(E,k,x){let P=/\/e\/(.*?)(\/|$)/.exec(E);return P?b(`${rs}${P[1]}/pubhtml`,"sheets",k,x):(r("Endere\xE7o da planilha inv\xE1lido!"),Promise.resolve(!1))}function S(E){try{t.setParamEditor?.(E)}catch{}let k=o.getInstance(E);if(!k)return;d();let x=g("input",{type:"file",id:"fileInputImportHTMLDocx",accept:".docx,.html,.htm"}),P=(f,v,T)=>be({id:f,...T?{checked:"checked"}:{}},v),N=ne(Q("Arquivo do computador",{para:"fileInputImportHTMLDocx",dica:"Aceita Word (.docx) e HTML (.html)."},x),Q("Op\xE7\xF5es",{},P("replaceText","Substituir todo o documento pelo conte\xFAdo externo",!0),P("replaceTags","Substituir campos din\xE2micos no documento (se dispon\xEDvel)",!0),P("importWord","Corrigir erros de codifica\xE7\xE3o de documentos Word (acentos quebrados em .html)",!1))),B=g("input",{type:"text",id:"urlGDocs",placeholder:"https://docs.google.com/document/d/\u2026",autocomplete:"off",spellcheck:"false"}),H=ne(Q("Endere\xE7o do Google Docs",{para:"urlGDocs"},B),P("replaceTextDocs","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se o documento est\xE1 acess\xEDvel por qualquer pessoa na internet. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRDOC.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),O=g("input",{type:"text",id:"urlGSheets",placeholder:"https://docs.google.com/spreadsheets/d/e/\u2026",autocomplete:"off",spellcheck:"false"}),F=ne(Q("Endere\xE7o do Google Planilhas (Publicar na Web)",{para:"urlGSheets"},O),P("replaceTextSheets","Substituir todo o documento pelo conte\xFAdo externo",!0),g("div",{class:"spro-aviso-inline"},g("span",{},"Antes de importar, confira se a planilha est\xE1 publicada na web. O endere\xE7o publicado \xE9 diferente do endere\xE7o da planilha. ",g("a",{class:"spro-link",href:"https://seipro.app/pages/INSERIRPLANILHA.html",target:"_blank",rel:"noopener noreferrer"},"Veja a ajuda"),"."))),K="arquivo",W=we("imp",[["arquivo","Word ou HTML"],["docs","Google Docs"],["sheets","Google Planilhas"]],{arquivo:N,docs:H,sheets:F},f=>{K=f}),J=f=>bn(e.doc.querySelector(`#${f}`)),M=g("button",{type:"button",class:"spro-botao primario"},"Inserir");M.addEventListener("click",()=>{(async()=>{let f=!1;if(K==="arquivo"){let v=x.files?.[0];if(!v)return void r("Escolha um arquivo .docx ou .html.");f=await p(v,{substituir:J("replaceText"),trocarCampos:J("replaceTags"),windows1252:J("importWord")},k)}else if(K==="docs"){let v=B.value.trim();if(!v)return void r("Informe o endere\xE7o do Google Docs.");f=await u(v,J("replaceTextDocs"),k)}else{let v=O.value.trim();if(!v)return void r("Informe o endere\xE7o da planilha publicada.");f=await h(v,J("replaceTextSheets"),k)}f&&C.fechar()})()});let C=re(e.doc,{titulo:"Inserir conte\xFAdo externo",largura:640,conteudo:g("div",{class:"spro-form"},W.barra,g("div",{},...W.paineis),g("div",{class:"spro-dialogo-rodape"},M))});W.selecionar("arquivo"),x.focus({preventScroll:!0})}return{importDocPro:S,getGoogleDocs:(E,k,x)=>u(E,Me(e.doc,"replaceTextDocs"),x),getGoogleSheets:(E,k,x)=>h(E,Me(e.doc,"replaceTextSheets"),x),importGoogleByUrl:(E,k,x)=>b(E,k,Me(e.doc,k==="sheets"?"replaceTextSheets":"replaceTextDocs"),x),handleFileImport:(E,k,x)=>E[0]?p(E[0],{substituir:Me(e.doc,"replaceText"),trocarCampos:Me(e.doc,"replaceTags"),windows1252:Me(e.doc,"importWord")},x):Promise.resolve(!1),converterDocxParaHtml:(E,k,x)=>E[0]?p(E[0],{substituir:Me(e.doc,"replaceText"),trocarCampos:!1,windows1252:!1},x):Promise.resolve(!1),loadFileImportHTML:(E,k,x)=>E[0]?p(E[0],{substituir:Me(e.doc,"replaceText"),trocarCampos:Me(e.doc,"replaceTags"),windows1252:Me(e.doc,"importWord")},x):Promise.resolve(!1),loadFileImportEditor:(E,k,x)=>c(E,{substituir:Me(e.doc,"replaceText")},x),wordToSEI:s}}};function bn(e){return e?typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked"):!1}function Me(e,o){let t=e.querySelector(`#${o}`);return t?bn(t):o.startsWith("replaceText")}var is="https://latex.codecogs.com/png.latex?",ss="https://pt.wikipedia.org/wiki/Ajuda:Guia_de_edi%C3%A7%C3%A3o/F%C3%B3rmulas_TeX",ls="https://editor.codecogs.com/",hn={id:"latex",globais(e){let o=null,t=e.imagemParaDataUri??(a=>ko(e.win,a)),r=a=>ee(e.doc,a);function n(){let a=o;if(!a)return;let c=a.texto.value;a.geracao+=1;let s=a.geracao;if(a.previa.replaceChildren(),a.pronta=!1,a.falhou=!1,c==="")return;let m=g("img",{src:`${is}${encodeURI(c)}`});a.previa.append(m),t(m.getAttribute("src")??"").then(y=>{o!==a||a.geracao!==s||(m.setAttribute("src",y),m.className="img-base64",a.pronta=!0)},()=>{o===a&&a.geracao===s&&(a.falhou=!0)})}function i(){let a=o;if(!a)return!1;let c=a.texto.value;if(c==="")return r("Digite a equa\xE7\xE3o"),!1;if(a.falhou)return r("N\xE3o foi poss\xEDvel carregar a imagem da equa\xE7\xE3o"),!1;let s=a.previa.querySelector("img");if(!a.pronta||!s)return r("Aguarde a equa\xE7\xE3o carregar e tente de novo"),!1;let m=a.ed,y=`<img class="img-base64" src="${ae(s.getAttribute("src")??"")}" alt="${ae(c)}">`;return e.adaptador.withEdit(m,()=>e.adaptador.insertHtml(m,y)),!0}function l(a){let c=e.adaptador.getInstance(a);if(!c)return;let s=g("textarea",{id:"MathText",rows:"4",placeholder:"\\frac{a}{b} + \\sqrt{x^2}",spellcheck:"false"});s.addEventListener("input",n);let m=$e({id:"latexPreview"},{vazio:"A equa\xE7\xE3o aparece aqui"});m.classList.add("papel");let y=re(e.doc,{titulo:"Inserir Equa\xE7\xE3o",aoFechar:()=>{o=null},conteudo:Fe(Se("Equa\xE7\xE3o em LaTeX",s),m,pe("Consulte o ",g("a",{href:ss,target:"_blank",rel:"noopener noreferrer"},"Guia de edi\xE7\xE3o/F\xF3rmulas TeX")," para utilizar a linguagem LaTeX. Se preferir, utilize um ",g("a",{href:ls,target:"_blank",rel:"noopener noreferrer"},"editor visual de equa\xE7\xF5es LaTeX"),"."),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{i()&&y.fechar()}},"Inserir")))});o={ed:c,texto:s,previa:m,geracao:0,pronta:!1,falhou:!1};let p=String(e.win.getSelection?.()??"").trim();p!==""&&(s.value=p,n())}function d(){}return{updatePreviewLatex:n,openDialogLatex:l,getDialogLatex:d}}};var co="https://legis.seipro.app/v1",cs=50,ds={lei:"Lei","lei.complementar":"LC",decreto:"Dec","decreto.lei":"DecLei","medida.provisoria":"Mp","emenda.constitucional":"Ec","decreto.legislativo":"DecLeg",resolucao:"Res"};function us(e){let o=String(e??""),t=o.split(","),r=/(\d{4})\s*$/.exec(o);return t.length>1&&r?`${(t[0]??"").trim()}, de ${r[1]}`:o}function ps(e){let o=String(e??"").replace(/\s+/g," ").trim();for(;/\s*\([^()]*\)$/.test(o);)o=o.replace(/\s*\([^()]*\)$/,"").trim();return!o||o===o.toUpperCase()?"":o}var ms=e=>xe(e)?e:"";function vn(e){return{sigla:e.tipo==="constituicao"?"Cf":(ds[e.tipo??""]??String(e.tipo??"").replace(/[^A-Za-z]/g,""))+String(e.numero??"").replace(/[^0-9-]/g,""),titulo:e.titulo||e.titulo_curto||"",curto:e.titulo_curto||us(e.titulo),apelido:ps(e.apelido),url:ms(e.url||(e.urn?`https://normas.leg.br/?urn=${e.urn}`:"")),ementa:e.ementa||"",revogada:e.situacao==="revogada"}}function xn(e,o){let t=ae,r=o?t(e.curto||e.titulo):t(e.titulo)+(e.apelido?`&nbsp;(${t(e.apelido)})`:""),n=e.url?` href="${t(e.url)}" target="_blank"`:"";return`<a class="ancoraSei legisSeiPro" data-norma="${t(e.sigla)}" data-normafull="${t(e.titulo)}" data-index="0"${n}>${r}</a>`}async function it(e,o,t){let r=new URLSearchParams({per_page:String(cs)});for(let[d,a]of Object.entries(t))a!==""&&a!==null&&a!==void 0&&r.set(d,String(a));let n=await e(`${o}/normas?${r}`);if(!n.ok)throw new Error(`HTTP ${n.status}`);let i=await n.json(),l=(i?.itens??[]).map(vn);return{total:i?.total??l.length,normas:l}}async function st(e,o,t,r=!1){let n=[];for(let l of t){let d=String(l??"").trim().slice(0,60);d&&!n.includes(d)&&n.push(d)}let i={};if(!n.length)return i;try{let l=await e(`${o}/normas/resolver`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({refs:n.slice(0,200)})});if(!l.ok){if(r)throw new Error(`HTTP ${l.status}`);return i}let d=await l.json();for(let[a,c]of Object.entries(d?.resultados??{}))c&&(i[a]=vn(c))}catch(l){if(r)throw l}return i}var lt=e=>({ano:"exato",ate:"ate",apos:"apos"})[e]??"exato";function ct(e){let o=String(e??"").split(/[/-]/)[0]?.replace(/[^0-9]+/g,"");return o?Number.parseInt(o,10):""}function yn(e){let o=String(e??"").toLowerCase();return/emenda constitucional|\bec\b/.test(o)?"emenda.constitucional":/decreto legislativo/.test(o)?"decreto.legislativo":/lei complementar|\blc\b/.test(o)?"lei.complementar":/decreto-lei|decreto lei|\bdl\b/.test(o)?"decreto.lei":/medida provis[o\u00f3]ria|\bmp\b/.test(o)?"medida.provisoria":/decreto|\bdec\b/.test(o)?"decreto":/\blei\b/.test(o)?"lei":""}var gs=[["",""],["Lei","lei"],["Lei Complementar","lei.complementar"],["Decreto","decreto"],["Decreto-Lei","decreto.lei"],["Medida Provis\xF3ria","medida.provisoria"],["Emenda Constitucional","emenda.constitucional"],["Decreto Legislativo","decreto.legislativo"]],fs=[["",""],["No ano","ano"],["At\xE9 o ano de...","ate"],["Ap\xF3s o ano de...","apos"]],bs=[["",""],["ANTAQ","Antaq"],["Cade","Cade"],["PRF","PRF"],["TSE","Tse"],["TRE RR","Trerr"],["TJ RR","TJRR"],["CNJ","CNJ"]],hs=[["",""],["Acordo/Plano/Ato/Nota","acord"],["Ata e Certid\xF5es de Julgamento","atas"],["Constitui\xE7\xE3o Estadual","ce"],["Decreto Estadual","decest"],["Edital","Edit"],["Enunciado Administrativo","enumadm"],["Emenda Constitucional","ec"],["Emenda Regimental","er"],["Emendas","Emenda"],["Instru\xE7\xE3o Normativa","in"],["Instru\xE7\xE3o Normativa Conjunta","resconj"],["Lei Complementar Estadual","lce"],["Lei Estadual","leiest"],["Lei Municipal","leimun"],["Nota T\xE9cnica","nt"],["Orienta\xE7\xE3o Normativa","on"],["Portaria","port"],["Portaria Conjunta","portconj"],["Portaria Interministerial","portinter"],["Portaria Interinstitucional","portinst"],["Provimento","prov"],["Recomenda\xE7\xE3o","Rec"],["Regimento Interno","regim"],["Resolu\xE7\xE3o Normativa","rn"],["Resolu\xE7\xE3o","res"],["Resolu\xE7\xE3o Conjunta","resconj"],["S\xFAmula Administrativa","sum"]],vs=[["",""],["C\xF3digo Brasileiro de Aeron\xE1utica","Lei7565/1986"],["C\xF3digo Brasileiro de Telecomunica\xE7\xF5es","Lei4117/1962"],["C\xF3digo Civil","Lei10406/2002"],["C\xF3digo Comercial","Lei556/1850"],["C\xF3digo de Defesa do Consumidor","Lei8078/1990"],["Constitui\xE7\xE3o Federal","Cf"],["C\xF3digo Florestal","Lei12651/2012"],["Consolida\xE7\xE3o das Leis do Trabalho","DecLei5452/1943"],["C\xF3digo de \xC1guas","Dec24643/1934"],["C\xF3digo Eleitoral","Lei4737/1965"],["C\xF3digo de Minas","DecLei227/1967"],["C\xF3digo Penal","DecLei2848/1940"],["C\xF3digo de Processo Civil","Lei13105/2015"],["C\xF3digo Penal Militar","DecLei1001/1969"],["C\xF3digo de Processo Penal","DecLei3689/1941"],["C\xF3digo de Processo Penal Militar","DecLei1002/1969"],["C\xF3digo de Tr\xE2nsito Brasileiro","Lei9503/1997"],["C\xF3digo Tribut\xE1rio Nacional","Lei5172/1966"],["Estatuto da Crian\xE7a e do Adolescente","Lei8069/1990"],["Estatuto da Cidade","Lei10257/2001"],["Estatuto do Desarmamento","Lei10826/2003"],["Estatuto do Idoso","Lei10741/2003"],["Estatuto da Igualdade Racial","Lei12288/2010"],["Estatuto do \xCDndio","Lei6001/1973"],["Estatuto da Juventude","Lei12852/2013"],["Estatuto Nacional da Microempresa e da Empresa de Pequeno Porte","LC123/2006"],["Estatuto dos Militares","Lei6880/1980"],["Estatuto dos Museus","Lei11904/2009"],["Estatuto da Advocacia e da Ordem dos Advogados do Brasil (OAB)","Lei8906/1994"],["Estatuto da Pessoa com Defici\xEAncia","Lei13146/2015"],["Estatuto dos Refugiados","Lei9474/1997"],["Estatuto da Terra","Lei4504/1964"],["Estatuto de Defesa do Torcedor","Lei10671/2003"]],En="Servi\xE7o de legisla\xE7\xE3o indispon\xEDvel no momento. Tente novamente mais tarde.",kn="Nenhuma legisla\xE7\xE3o encontrada";function xs(e){let o=e.replace(/(\r\n|\n|\r)/gm," ").trim();/[A-Z]/.test(o)&&o===o.toUpperCase()&&(o=o.charAt(0)+o.toLocaleLowerCase().slice(1));let t=o.length>170;return{curta:t?`${o.replace(/^(.{170}\S*)[\s\S]*/,"$1")}...`:o,completa:o,longa:t}}var wn={id:"legis",globais(e){let o=e.adaptador,t=H=>ee(e.doc,H),r=(H,O)=>(e.fetch??e.win.fetch.bind(e.win))(H,O),n=[],i=null,l=0,d=null;function a(H,O){st(r,co,H??[]).then(O)}function c(H,O){let F=O??o.getInstance();if(!F||!H)return;let K=o.findInBody(F,"a").some(J=>H.url&&J.getAttribute("href")===H.url||J.getAttribute("data-norma")===H.sigla),W=o.saveSelection(F);o.focus(F),W&&o.restoreSelection(F,W),o.withEdit(F,()=>{o.insertElement(F,xn(H,K))})}function s(H,O){let F=O??d??o.getInstance();F&&st(r,co,[H],!0).then(K=>{let W=K[String(H??"").trim()];if(!W)return t(kn);c(W,F)},()=>t(En))}function m(H,O){let F=xs(H.ementa),K=H.url?g("a",{class:"spro-link",href:H.url,target:"_blank",rel:"noopener noreferrer"},H.titulo," \u2197"):g("span",{},H.titulo),W=g("button",{type:"button",class:"spro-botao pequeno","data-legis-idx":String(O),onclick:()=>k(W)},"Adicionar"),J=C=>g("button",{type:"button",class:"spro-botao-texto",onclick:f=>x(f.currentTarget)},C),M=g("div",{class:H.revogada?"searchLegis_linha spro-resultado revogada":"searchLegis_linha spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},K,H.apelido?g("span",{class:"spro-resultado-apelido"},` (${H.apelido})`):null,H.revogada?g("span",{class:"spro-selo"},"Revogada"):null),W));return F.completa&&M.append(g("p",{class:"searchLegis_ementa spro-ementa"},`${F.curta} `,F.longa?J("mais"):null),g("p",{class:"searchLegis_ementafull spro-ementa",style:"display:none;"},`${F.completa} `,J("menos"))),M}let y=H=>g("div",{class:"spro-aviso-inline spro-resultado-aviso"},H);function p(H,O,F,K){n=O;let W=H.querySelector("#searchLegis_result");if(!W)return;let J=[];K&&J.push(y(K)),J.push(...O.map((C,f)=>m(C,f))),F>O.length?J.push(y(`Mostrando ${O.length} de ${F} resultados. Restrinja sua pesquisa.`)):O.length||J.push(y("Nenhum resultado encontrado :(")),W.replaceChildren(...J),W.style.display="";let M=H.querySelector("#searchLegis_load");M&&(M.style.display="none")}function b(H){let O=H.querySelector("#searchLegis_load");O&&(O.style.display="none"),t(En)}let u=(H,O)=>H.querySelector(`#${O}`)?.value??"",h=(H,O)=>{let F=H.querySelector("#searchLegis_load");F&&(F.style.display=O?"":"none")};function S(H){let O=H?.closest(".spro-legis")??e.doc.querySelector(".spro-legis");if(!O)return;let F=u(O,"legis_anoNorma").trim();h(O,!0);let K=O.querySelector("#searchLegis_result");K&&(K.style.display="none"),l+=1;let W=l;it(r,co,{q:u(O,"legis_termoNorma").trim(),tipo:u(O,"legis_tipoNorma"),numero:ct(u(O,"legis_numeroNorma")),ano:F,periodo:F?lt(u(O,"legis_periodoNorma")):""}).then(J=>W===l&&p(O,J.normas,J.total),()=>W===l&&b(O))}function E(H,O,F,K,W,J){h(H,!0),l+=1;let M=l;it(r,co,{tipo:O,numero:F,ano:K,periodo:K?lt(W):""}).then(({normas:C,total:f})=>{M===l&&(h(H,!1),C.length===1&&f<=1?(i?.(),c(C[0],J)):C.length?p(H,C,f||C.length,`H\xE1 ${f||C.length} normas com esse n\xFAmero. Escolha abaixo ou informe o ano.`):t(kn))},()=>M===l&&b(H))}function k(H){let O=n[Number.parseInt(H?.getAttribute("data-legis-idx")??"",10)];if(!O)return;let F=d??void 0;i?.(),c(O,F)}function x(H){let O=H?.closest(".searchLegis_linha"),F=O?.querySelector(".searchLegis_ementa"),K=O?.querySelector(".searchLegis_ementafull");if(!F||!K)return;let W=F.style.display==="none";F.style.display=W?"":"none",K.style.display=W?"none":""}function P(H,O,F,K=!1){return Q(H,{para:O,largo:K},g("select",{id:O},...F.map(([W,J])=>g("option",{value:J},W===""?"Selecione\u2026":W))))}function N(H,O,F="text",K=!1){return Q(H,{para:O,largo:K},g("input",{type:F,id:O,autocomplete:"off"}))}function B(H){let O=H??o.getInstance();if(!O)return;n=[];let F=[["federal","Legisla\xE7\xE3o Federal"],["infra","Norma Infralegal"],["lista","Lista de Normas"]],K=g("span",{id:"searchLegis_load",class:"spro-dica",style:"display:none;"},"Pesquisando\u2026"),W={federal:g("div",{class:"spro-form"},ce("duas",P("Tipo de legisla\xE7\xE3o","legis_tipoNorma",gs),N("N\xFAmero","legis_numeroNorma","number"),P("Per\xEDodo da publica\xE7\xE3o","legis_periodoNorma",fs),N("Ano da publica\xE7\xE3o","legis_anoNorma","number"),N("Palavras-chave do conte\xFAdo","legis_termoNorma","text",!0)),g("div",{class:"spro-barra fim"},K,g("button",{type:"button",id:"searchLegis_uiElement",class:"spro-botao",title:"Pesquisar",onclick:w=>S(w.currentTarget)},"Pesquisar")),g("div",{id:"searchLegis_result",class:"spro-resultados",style:"display:none;"})),infra:g("div",{class:"spro-form"},ce("duas",P("Autoridade signat\xE1ria","legis_orgaoInfraNorma",bs),P("Tipo de legisla\xE7\xE3o","legis_tipoInfraNorma",hs),N("N\xFAmero da norma","legis_numeroInfraNorma","number"))),lista:g("div",{class:"spro-form"},P("Nome da legisla\xE7\xE3o","legis_nomeNorma",vs))},J=we("legis",F,W),M=J.selecionar,C=g("div",{class:"spro-form spro-legis"},J.barra,g("div",{},...J.paineis),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let w=u(C,"legis_tipoNorma"),_=ct(u(C,"legis_numeroNorma")),I=u(C,"legis_tipoInfraNorma"),R=u(C,"legis_numeroInfraNorma"),q=u(C,"legis_nomeNorma");if(w!==""&&_!=="")return E(C,w,_,u(C,"legis_anoNorma").trim(),u(C,"legis_periodoNorma"),O);if(I!==""&&R!==""){let z=(R.includes("/")?R.split("/")[0]??"":R).replace(/[^0-9-]+/g,"");s(u(C,"legis_orgaoInfraNorma")+I+z,O)}else if(q!=="")s(q,O);else return t("Informe o tipo e o n\xFAmero da norma, ou escolha uma norma da lista.");i?.()}},"Inserir")));d=O;let f=re(e.doc,{titulo:"Adicionar link de legisla\xE7\xE3o",largura:640,conteudo:C,aoFechar:()=>{l+=1,d=null}});i=()=>f.fechar(),M("federal"),C.querySelector("#legis_tipoNorma")?.focus({preventScroll:!0});let v=o.getSelectedText(O)||"",T=yn(v),L=C.querySelector("#legis_tipoNorma");if(T&&L&&(L.value=T),/\d/.test(v)){let w=v.includes("/")?v.split("/")[0]??"":v;w=v.includes(",")?v.split(",")[0]??"":w;let _=C.querySelector("#legis_numeroNorma");_&&(_.value=/\d/.test(w)?w.replace(/\D/g,""):"");let I=/(?:\/|\bde\s+)(\d{4})\b/.exec(v),R=C.querySelector("#legis_anoNorma");I&&R&&(R.value=I[1]??"")}try{let w=e.win;e.verifyOpcao("substituiselecao")&&typeof w.setChosenInCke=="function"&&w.setChosenInCke()}catch{}}return{resolverNormasLegisPro:a,sendLegisSEI:s,insertLegisSEI:k,getLegisSEI(H){let O=o.getInstance(H);O&&B(O)},getSearchLegisMore:x,getSearchLegis:S,getDialogLegisSEI:()=>{}}}};function dt(e,o){let t=e.adaptador;return t.versao===5?t.getInstance():t.getAllInstances().find(r=>t.getBodyContainer(r)?.ownerDocument===o.ownerDocument)??t.getInstance()}function ut(e,o){let t=e.editing.view.domConverter.mapDomToView(o);return t?e.editing.mapper.toModelRange(e.editing.view.createRangeOn(t)):null}function Ze(e,o,t,r){let n=e.adaptador.versao===5?!!e.win.INFRA_EDITOR_CONFIG?.rootsAttributes?.[r?.root?.rootName]?.somenteLeitura:e.adaptador.somenteLeitura(o);return n&&e.adaptador.recusarEscrita(),n}function An(e,o){return o.isConnected?!0:(ee(e.doc,"O link n\xE3o est\xE1 mais no documento."),!1)}function Sn(e,o){if(!An(e,o))return!1;let t=dt(e,o);if(!t)return!1;if(e.adaptador.versao===5){let r=t,n=ut(r,o);return n?Ze(e,t,o,n)?!1:(r.model.change(i=>i.setSelection(n)),r.execute("unlink"),!0):(ee(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ze(e,t,o,null)?!1:(e.adaptador.withEdit(t,()=>o.replaceWith(...Array.from(o.childNodes))),!0)}function Cn(e,o,t,r){if(!An(e,o))return!1;let n=dt(e,o);if(!n)return!1;if(e.adaptador.versao===5){let i=n,l=ut(i,o);return l?Ze(e,n,o,l)?!1:(i.model.change(d=>{d.setSelection(l),i.model.insertContent(d.createText(t,{linkHref:r}))}),!0):(ee(e.doc,"N\xE3o foi poss\xEDvel localizar o link no editor."),!1)}return Ze(e,n,o,null)?!1:(e.adaptador.withEdit(n,()=>{o.setAttribute("href",r),o.setAttribute("data-cke-saved-href",r),o.textContent=t}),!0)}function ys(e,o){let t=[],r=l=>{for(let d of Array.from(l.childNodes))d.nodeType===3?t.push(d):r(d)};r(e);let[n,...i]=t;if(!n){e.textContent=o;return}n.textContent=o;for(let l of i)l.parentNode?.removeChild(l)}function pt(e,o){let t=0,r=[];for(let{a:i,texto:l}of o){let d=dt(e,i);if(d)if(e.adaptador.versao===5){let a=ut(d,i);if(!a||Ze(e,d,i,a))continue;r.push({a:i,texto:l,intervalo:a,ed:d})}else{if(Ze(e,d,i,null))continue;ys(i,l),t+=1}}let n=r[0]?.ed;return n&&n.model.change(i=>{for(let{a:l,texto:d,intervalo:a}of[...r].reverse()){let c={},s=[...a.getItems?.()??[]].find(m=>typeof m.getAttributes=="function");if(s)for(let[m,y]of s.getAttributes())c[m]=y;c.linkHref=l.getAttribute("href")??"",i.remove(a),i.insertText(d,c,a.start),t+=1}}),t}var Es="position:fixed;z-index:2147483000;display:flex;gap:10px;align-items:center;max-width:90%;padding:6px 12px;font:13px sans-serif;background:#fff;color:#1155cc;border:1px solid #ccc;border-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.2);",Pn=new WeakMap,ks=e=>{let o=Pn.get(e);if(o)return o;let t={balao:null};return Pn.set(e,t),t},ws=e=>e.length>50?`${e.replace(/^(.{50}[^\s]*).*/,"$1")}...`:e;function Tn(e){let o=ks(e),t=p=>ee(e.doc,p);function r(p){let b=o.balao;if(b){if(!p){let u=!1;try{u=b.el.matches(":hover")}catch{u=!1}if(u)return}b.el.remove(),o.balao=null}}function n(){if(o.balao)return o.balao.link;let p=e.adaptador.getInstance();return(p?e.adaptador.getSelectionElement(p):null)?.closest("a[href]")??null}async function i(p){try{await(e.areaDeTransferencia??e.win.navigator.clipboard).writeText(p),t("Link copiado!")}catch{t("N\xE3o foi poss\xEDvel copiar o link")}}function l(p,b){r(!0);let u=p?.closest?.("a[href]"),h=u?.getAttribute("href")??"";if(!u||!xe(h))return;let S=g("a",{href:h,target:"_blank",rel:"noopener noreferrer",title:u.textContent??"",style:"color:inherit;text-decoration:underline;"},g("strong",{},ws(h))),E=(P,N,B)=>g("button",{type:"button",class:P,title:N,style:"background:none;border:0;color:#777;cursor:pointer;font:inherit;padding:0 2px;text-decoration:underline;",onclick:B},N),k=g("div",{class:"linkDisplayPro",style:Es},S,E("spro-copiar","Copiar",()=>void i(h)),E("spro-editar","Editar",()=>s()),E("spro-remover","Remover",()=>d()));e.doc.body.append(k),o.balao={el:k,link:u};let x=u.getBoundingClientRect?.();if(x){let P=u.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),N=k.getBoundingClientRect?.().width??0,B=Math.max(8,Math.min(x.left+(P?.left??0),(e.win.innerWidth||0)-N-8));k.style.left=`${B}px`,k.style.top=`${x.bottom+(P?.top??0)+4}px`}}function d(p,b){let u=n();u&&(Sn(e,u),r(!0))}function a(p,b){let u=n()?.getAttribute("href");u&&xe(u)&&e.win.open(u,"_blank","noopener,noreferrer")}function c(p,b){let u=n()?.getAttribute("href");u&&i(u)}function s(){let p=n();if(!p)return;let b=g("input",{type:"text",id:"linkProNome",autocomplete:"off"}),u=g("input",{type:"text",id:"linkProUrl",placeholder:"https://",autocomplete:"off",spellcheck:"false"});b.value=p.textContent??"",u.value=p.getAttribute("href")??"";let h=re(e.doc,{titulo:"Editar link",conteudo:Fe(Se("Texto do link",b),Se("Endere\xE7o (URL)",u),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let S=u.value.trim(),E=b.value.trim()||S;if(S==="")return t("Digite um link");if(ot.test(S))return t("O link informado \xE9 inv\xE1lido.");Cn(e,p,E,S)&&(r(!0),h.fechar())}},"Salvar")))})}function m(){e.adaptador.versao===5&&e.doc.addEventListener("mousedown",p=>{let b=p.target;if(!b||o.balao?.el.contains(b))return;let u=b.closest?.("a[href]");u&&b.closest(".ck-editor__editable_inline")&&e.checkOpcao("editarlinks")?l(u):r(!1)},!0)}return{globais:{showLinkTips:l,hideLinkTips:p=>r(!1),openLinkPro:a,removeLinkPro:d,copyLinkPro:c,editLinkPro:p=>s(),openDialogLinkPro:s,getDialogLinkPro:()=>{}},iniciar:m}}var In={id:"link-pro",globais:e=>Tn(e).globais,iniciar:e=>Tn(e).iniciar()};var mt=300,wo={pausa:500,assentar:900,espia:150,limiteDialogo:8e3},As="\\d[\\d.\\-]{3,}\\d\\/(?:19|20)\\d{2}-\\d{2}",Ss="00000.000000/0000-00",Mn="Converter n\xFAmeros SEI em links";function Cs(e){return String(e).replace(/\d+|\D/g,o=>/\d/.test(o)?`\\d{${o.length}}`:o.replace(/[.*+?^${}()|[\]\\/]/g,"\\$&"))}function Ps(e){return new RegExp(`\\b(${e.map(o=>`\\d{${o}}`).join("|")})\\b`,"g")}function Ts(e){return new RegExp(`(?<![\\w./]|\\d-)(?:${e.join("|")})(?![\\w]|[./-]\\d)`,"g")}function Is(e,o){let t=[];o.processo.lastIndex=0;for(let n=o.processo.exec(e);n!==null;n=o.processo.exec(e))t.push({numero:n[0],tipo:"processo",proprio:n[0]===o.processoAtual,inicio:n.index,fim:n.index+n[0].length});let r=t.slice();o.documento.lastIndex=0;for(let n=o.documento.exec(e);n!==null;n=o.documento.exec(e)){let i=n.index,l=i+n[0].length;r.some(d=>i<d.fim&&l>d.inicio)||t.push({numero:n[0],tipo:"documento",proprio:!1,inicio:i,fim:l})}return t.sort((n,i)=>n.inicio-i.inicio)}function gt(e){let o={};for(let t of e)o[t.numero]=(o[t.numero]??0)+1;return o}function Ms(e,o,t){let r=e.slice(Math.max(0,o-40),o).replace(/\s+/g," "),n=e.slice(t,t+40).replace(/\s+/g," ");return`${o>40?"...":""}${r}\u2039${e.slice(o,t)}\u203A${n}${t+40<e.length?"...":""}`}function Ls(e){let o=[],t=n=>{let i=n.pai??n.no,l=o.indexOf(i);return l===-1&&(o.push(i),l=o.length-1),l};return e.map(n=>({oc:n,chave:t(n)})).sort((n,i)=>n.chave!==i.chave?n.chave-i.chave:i.oc.inicio-n.oc.inicio).map(n=>n.oc)}var Ln=e=>e===1?"n\xFAmero":"n\xFAmeros";function _n(e){return typeof e.checked=="boolean"?e.checked:e.hasAttribute("checked")}function Dn(e,o){e.checked=o,o?e.setAttribute("checked","checked"):e.removeAttribute("checked")}var ft=e=>new Promise(o=>setTimeout(o,e)),Ao=(e,o)=>String(e).slice(0,o),Rn={id:"link-sei-lote",globais(e){let o=e.adaptador,t=e.win,r=M=>ee(e.doc,M),n=()=>o.versao===5,i=!1,l=()=>e.win.location?.search??"";function d(){let M=t.dadosProcessoPro??{};if(M.propProcesso)return M;try{let C=new URLSearchParams(l()).get("id_procedimento"),f=typeof t.sessionStorageRestorePro=="function"?t.sessionStorageRestorePro("dadosSessionProcessoPro"):null;if(C&&Array.isArray(f)){for(let v of f)if(v?.propProcesso&&String(v.propProcesso.hdnIdProcedimento)===C)return v}}catch{}return M}function a(){let M=[],C=d().listDocumentos;for(let f of Array.isArray(C)?C:[]){let v=String(f?.nr_sei??"").replace(/\D/g,"");v.length>=5&&v.length<=12&&!M.includes(v.length)&&M.push(v.length)}return M.length?M.sort((f,v)=>f-v):[7,8]}function c(){let M=d().propProcesso;return M?String(M.txtProtocoloExibir||M.hdnProtocoloFormatado||"").trim():""}function s(){let M=c(),C=[As];M.replace(/\D/g,"").length>=8&&C.unshift(Cs(M));let f=a();return{tamanhos:f,processoAtual:M,exemploProcesso:M||Ss,documento:Ps(f),processo:Ts(C)}}let m=(M,C)=>Is(M,C).map(f=>({...f,trecho:Ms(M,f.inicio,f.fim)}));function y(M){let C=[];try{C=Array.from(M.model.document.getRootNames())}catch{return[]}let f=e.win.INFRA_EDITOR_CONFIG?.rootsAttributes;return C.filter(v=>{if(v==="$graveyard"||f?.[v]?.somenteLeitura)return!1;let T=null;try{T=M.ui?.getEditableElement?.(v)}catch{T=null}return T??=e.doc.getElementById(v),!T?.classList.contains("ck-read-only")})}function p(M,C){let f=[];for(let v of y(M)){let T=M.model.document.getRoot(v);if(!T)continue;let L=M.model.createRangeIn(T).getItems();for(let w=L.next();!w.done;w=L.next()){let _=w.value;if(!_.is?.("$textProxy"))continue;let I=_.textNode?.parent,R=_.startOffset??0;for(let q of m(String(_.data??""),C))f.push({...q,pai:I,inicio:R+q.inicio,fim:R+q.fim})}}return f}function b(M){let C=o.getAllInstances().filter(f=>!o.somenteLeitura(f)&&!!o.getBodyContainer(f));return C.length?C:o.somenteLeitura(M)?[]:[M]}function u(M,C){for(let f of Array.from(M.childNodes))if(f.nodeType===3)C.push(f);else if(f.nodeType===1){let v=f.tagName.toLowerCase();v!=="a"&&v!=="script"&&v!=="style"&&u(f,C)}}function h(M,C){let f=[];for(let v of b(M)){let T=o.getBodyContainer(v);if(!T?.ownerDocument)continue;let L=[];u(T,L);for(let w of L)for(let _ of m(w.nodeValue??"",C))f.push({..._,inst:v,no:w})}return f}let S=(M,C)=>n()?p(M,C):h(M,C);function E(M){return n()?y(M).length===0:b(M).length===0}async function k(M){let C=t.INFRA_EDITOR_CONFIG?.sei?.urlBuscarProtocoloSei;if(!C)return{erro:"O SEI n\xE3o exp\xF4s o endere\xE7o de consulta de protocolo"};try{let f=new URLSearchParams(l()),v=`idProtocoloDigitado=${encodeURIComponent(M)}&idProcedimento=${encodeURIComponent(f.get("id_procedimento")??"")}&idDocumento=${encodeURIComponent(f.get("id_documento")??"")}`,L=await(e.fetch??e.win.fetch.bind(e.win))(new URL(C,e.win.location.href).href,{method:"POST",credentials:"include",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8"},body:v}),w=new TextDecoder("iso-8859-1").decode(await L.arrayBuffer()),_=new e.win.DOMParser().parseFromString(w,"text/xml"),I=_.querySelector("erro");if(I)return{erro:I.getAttribute("descricao")||"Protocolo n\xE3o encontrado."};let R={};for(let q of Array.from(_.querySelectorAll("complemento")))R[q.getAttribute("nome")??""]=q.textContent??"";return R.IdProtocolo?{idProtocolo:R.IdProtocolo,formatado:R.ProtocoloFormatado||M,identificacao:R.Identificacao||""}:{erro:"Resposta do SEI sem o identificador do protocolo"}}catch(f){return{erro:`Falha ao consultar o SEI: ${Ao(f,80)}`}}}async function x(M,C){let f=await k(C.numero);return f.erro||M.model.change(v=>{let T=v.createRange(v.createPositionAt(C.pai,C.inicio),v.createPositionAt(C.pai,C.fim)),L=v.createElement("SEILink",{id:`lnkSei${f.idProtocolo}`,text:f.formatado??C.numero});v.remove(T),v.insert(L,v.createPositionAt(C.pai,C.inicio))}),f}function P(M,C){let f=C.inst??M,v=t.CKEDITOR?.dom;if(!v||!C.no)throw new Error("CKEditor 4 indispon\xEDvel");f.focus();let T=new v.range(f.document),L=new v.text(C.no);T.setStart(L,C.inicio),T.setEnd(L,C.fim),f.getSelection()?.selectRanges([T]),o.execCommand(C.inst??M,"linkseiDialog")}async function N(){let M=Date.now()+wo.limiteDialogo,C=()=>{try{return t.CKEDITOR?.dialog?.getCurrent()??null}catch{return null}};for(;C()&&Date.now()<=M;)await ft(wo.espia);try{C()?.hide()}catch{}}async function B(M){let C=t.alert,f=[];t.alert=v=>{f.push(String(v))};try{return{resultado:await M(),avisos:f}}finally{t.alert=C}}function H(M,C,f,v,T){let L=gt(S(M,s()));for(let R of Object.keys(T))L[R]&&(L[R]=Math.max(0,L[R]-(T[R]??0)));let w=new Set(f.map(R=>R.numero)),_=v.length?String(v[0]).replace(/\s+/g," ").trim():"O SEI n\xE3o converteu este n\xFAmero",I=0;for(let R of C)(L[R.numero]??0)>0&&(L[R.numero]=(L[R.numero]??0)-1,I++,w.has(R.numero)||(f.push({numero:R.numero,motivo:_}),w.add(R.numero)));return{total:C.length,falhas:f,semLink:I}}async function O(M,C,f){let v=Ls(C),T=[],L=async()=>{for(let w of v){if(n()){let _=await x(M,w);_.erro&&T.push({numero:w.numero,motivo:_.erro})}else try{P(M,w),await N()}catch(_){T.push({numero:w.numero,motivo:Ao(_,90)})}await ft(wo.pausa)}};try{let w=await B(L);return await ft(wo.assentar),H(M,v,T,w.avisos,f)}catch(w){return H(M,v,T.concat([{numero:"-",motivo:Ao(w,90)}]),[],f)}}function F(M,C){let f=0,v=0;for(let L of M)L.tipo==="processo"&&v++;f=M.length-v;let T=[];return f&&T.push(g("strong",{},String(f)),` de documento (${C.tamanhos.join(" ou ")} d\xEDgitos, como os documentos deste processo)`),v&&(T.length&&T.push(" e "),T.push(g("strong",{},String(v))," de processo")),T}function K(M){let C=M.total-M.semLink,f=T=>`${T} ${T===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}`;if(!M.falhas.length){r(`${f(C)} em link.`);return}let v=g("div",{class:"spro-resultados",id:"linkSeiLoteFalhas"},...M.falhas.map(T=>g("div",{class:"spro-resultado"},g("div",{class:"spro-resultado-topo"},g("div",{class:"spro-resultado-titulo"},T.numero,g("span",{class:"spro-selo aviso"},T.motivo))))));re(e.doc,{titulo:Mn,largura:560,conteudo:ne(g("div",{id:"linkSeiLoteResumo"},pe(`${C} de ${M.total} ${M.total===1?"n\xFAmero convertido":"n\xFAmeros convertidos"}.`)),g("p",{class:"spro-subtitulo"},"Ficaram sem link"),v)})}function W(M,C,f,v,T){let L=C.some(Z=>Z.proprio),w=C.map((Z,de)=>be({class:"linkSeiLoteItem","data-i":String(de),...Z.proprio?{}:{checked:"checked"}},g("span",{class:"spro-item-corpo"},g("b",{},Z.numero),g("small",{},Z.proprio?"este processo":Z.tipo),g("span",{class:"spro-trecho"},Z.trecho)))),_=g("div",{class:"spro-checklist",id:"linkSeiLoteLista"},...w),I=()=>Array.from(_.querySelectorAll("input.linkSeiLoteItem")),R=g("span",{id:"linkSeiLoteContagem",class:"spro-dica"}),q=()=>{let Z=I().filter(_n).length;R.textContent=`${Z} de ${C.length} marcados`};_.addEventListener("change",q),q();let z=De("Marcar todos",()=>{for(let Z of I())Dn(Z,!0);q()},{id:"linkSeiLoteTodos"}),j=De("Desmarcar todos",()=>{for(let Z of I())Dn(Z,!1);q()},{id:"linkSeiLoteNenhum"}),X=g("button",{type:"button",class:"spro-botao primario",id:"linkSeiLoteConverter"},"Converter"),oe=ne(pe("Encontrei ",g("strong",{},String(C.length)),` ${Ln(C.length)} neste texto: `,...F(C,f),"."),pe(`Desmarque o que n\xE3o for documento ou processo do SEI.${L?" O n\xFAmero deste pr\xF3prio processo vem desmarcado.":""} Cada n\xFAmero marcado \xE9 uma consulta ao servidor.`),T>0?pe(`Foram listadas as primeiras ${mt} ocorr\xEAncias; converta e abra de novo para tratar as ${T} restantes.`):null,g("div",{class:"spro-barra"},g("div",{class:"spro-linha"},z,j),R),_,g("div",{class:"spro-barra fim"},X));oe.id="linkSeiLoteBox";let se=re(e.doc,{titulo:Mn,largura:620,conteudo:oe});X.addEventListener("click",()=>{let Z=I().filter(_n).map(ie=>C[Number.parseInt(ie.getAttribute("data-i")??"",10)]).filter(ie=>!!ie);if(se.fechar(),!Z.length)return;let de=gt(Z),ue={};for(let ie of Object.keys(v))ue[ie]=(v[ie]??0)-(de[ie]??0);i=!0,r(`Convertendo ${Z.length} ${Ln(Z.length)}...`),O(M,Z,ue).then(K).catch(ie=>r(`N\xE3o foi poss\xEDvel converter: ${Ao(ie,90)}`)).finally(()=>{i=!1})})}function J(M){let C=o.getInstance(M);if(!C)return;if(i){r("J\xE1 h\xE1 uma convers\xE3o em andamento. Aguarde o fim para iniciar outra.");return}if(E(C)){o.recusarEscrita();return}let f=s(),v=S(C,f);if(!v.length){r(`Nenhum n\xFAmero de documento (${f.tamanhos.join(" ou ")} d\xEDgitos) ou de processo (como ${f.exemploProcesso}) foi encontrado no texto. Os que j\xE1 s\xE3o link n\xE3o entram na conta.`);return}let T=gt(v),L=Math.max(0,v.length-mt);L&&(v=v.slice(0,mt)),W(C,v,f,T,L)}return{converterNumerosSeiEmLotePro:J}}};function _s(e,o){return`<p class="Texto_Alinhado_Esquerda">
   <span contenteditable="false" class="minutaAncora" data-type="${o}">
      <a class="ancoraSei" contenteditable="false" style="text-indent:0;">
          <style type="text/css" data-style="seipro-watermark">
              body:after, .ck-editor__editable_inline:after { content: "${e}"; font-size: 9em; color: rgb(167 167 167 / 20%); z-index: 999; display: flex; align-items: center; justify-content: center; position: fixed; transform: rotate(-45deg); top: 0; right: 0; left: 0; bottom: 0; pointer-events: none; user-select: none; font-family: Arial; }
              html.dark-mode .minutaAncora, html.dark-mode .minutaAncora:after { background: #6f7071 !important; color: #f9f9f9 !important; }
              .minutaAncora { text-indent: 0; font-size: .8em; padding: 2px 5px; background: #e4e4e4; border-radius: 5px; font-weight: bold; color:#d45656; margin: 0 5px; }
              body.cke_editable .minutaAncora:after, .ck-editor__editable_inline .minutaAncora:after { content: " [delete isto para remover a marca d'agua]"; color:#888; font-weight: normal; font-size: .85em; margin: 0 5px; }
              body.cke_editable:after, .ck-editor__editable_inline:after { width: fit-content; margin: 0 33%; overflow: hidden; }
          </style>
          * ${e} DE DOCUMENTO      </a>   </span>&nbsp;&nbsp;
</p>
`}var Nn={id:"minuta-watermark",globais(e){let o=e.adaptador,t=e.win;function r(s,m){let y=e.win.DOMParser??globalThis.DOMParser,p=new y().parseFromString(`<!doctype html><html><body>${s}</body></html>`,"text/html");return m(p.body),p.body.innerHTML}function n(s,m){o.transformBodyHtml(s,y=>r(y,p=>{for(let b of Array.from(p.querySelectorAll(m))){let u=b.closest("p");u?.parentNode?u.parentNode.removeChild(u):b.parentNode?.removeChild(b)}}))}function i(){try{let s=t.dadosProcessoPro?.listDocumentos;if(!Array.isArray(s))return null;let m=new URL(e.win.location.href).searchParams.get("id_documento"),y=s.find(p=>p.id_protocolo===m)?.documento;return typeof y=="string"?y:null}catch{return null}}function l(s,m,y="minuta"){let p=o.getInstance();if(!p)return;let u=(i()?.toLowerCase().includes("modelo")??!1)||y==="modelo"?"MODELO":"MINUTA",h=_s(u,m);o.transformBodyHtml(p,S=>h+(S||"")),t.enableButtonSavePro?.()}function d(s){setTimeout(()=>{let m=o.findInBody(s,".minutaAncora")[0];if(!m)return;let y=[0,1,0,1];y.forEach((p,b)=>{setTimeout(()=>{m.style.opacity=String(p)},100*(b+1))}),setTimeout(()=>m.style.removeProperty("opacity"),100*(y.length+1)),m.scrollIntoView?.()},0)}function a(s){let m=o.getInstance(s);if(!m)return;let y=o.findInBody(m,".minutaAncora");if(y.length===0){l(null,"manual");return}let b=y.map(u=>u.textContent??"").join("").includes("MINUTA")?"modelo":"minuta";n(m,".minutaAncora"),l(null,"manual",b),d(m)}function c(){let s=o.getInstance();if(!s)return;i()?.toLowerCase().includes("minuta")?o.findInBody(s,".minutaAncora").length===0&&l(null,"auto"):o.findInBody(s,'.minutaAncora[data-type="auto"]').length>0&&n(s,'.minutaAncora[data-type="auto"]')}return{getMinutaWatermark:a,insertMinutaWatermark:l,insertAutomaticMinutaWatermark:c}}};var Ds=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];function qn(e){let o=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e.trim());if(!o)return"";let[t,r,n]=[Number(o[1]),Number(o[2]),Number(o[3])],i=new Date(t,r-1,n);return i.getFullYear()!==t||i.getMonth()!==r-1||i.getDate()!==n?"":`${n} de ${Ds[r-1]} de ${t}`}function bt(e){let o=h=>ae(h),t=h=>h!=="",r=t(e.nome)?`, ${o(Qe(e.nome.trim()))}`:"",n=o(e.sobrenome.toUpperCase()),i=t(e.titulo)?`. <strong>${o(Qe(e.titulo.trim()))}</strong>`:"",l=t(e.edicao)?`. ${o(e.edicao)}. ed.`:"",d=t(e.local)?`, ${o(Qe(e.local.trim()))}`:"",a=t(e.editora)?`: ${o(Qe(e.editora.trim()))}`:"",c=t(e.ano)?`, ${o(e.ano)}`:"",s=t(e.volume)?`, v. ${o(e.volume)}`:"",m=t(e.paginas)?`. p.${o(e.paginas)}`:"",y=t(e.link)&&xe(e.link)?`. Dispon\xEDvel em: <a href="${o(e.link)}" target="_blank">&lt;${o(e.link)}&gt;</a>`:"",p=qn(e.data),b=p?`. Acesso em: ${p}`:"",u=n+r+i+l+d+a+c+s+m+y+b;return u===""?"":`${u}.`}var vt="ntRodape_item",Ge="ntRodape_footer",On=".ntRodape_item, .ntRodape, .ntRodape_tr",Hn='<p class="Tabela_Texto_Alinhado_Esquerda ntRodape_tr">____________________________</p>';function zn(e,o){let t=ae(e);return`<p class="Tabela_Texto_Alinhado_Esquerda ntRodape"><a name="footer_${t}" href="#item_${t}" class="anchorRefInternaPro"><span class="ntRodape_footer ancoraSei" data-ntrodape-ref="${t}" data-ntrodape="?" contenteditable="false">[?]</span></a> ${o}</p>`}function Bn(e){let o=ae(e);return`<sup><a href="#footer_${o}" name="item_${o}" class="anchorRefInternaPro"><span class="ntRodape_item ancoraSei" data-ntrodape="?" data-ntrodape-ref="${o}" contenteditable="false">[?]</span></a></sup> `}function Fn(e,o=new Set){let t=new Map,r=0;for(let l of e)l.tipo==="item"&&(r+=1,t.set(l.ref,r));let n=[],i=[];for(let l of e){if(l.tipo!=="footer")continue;let d=t.get(l.ref);d!==void 0?n.push({ref:l.ref,chave:d}):o.has(l.ref)?n.push({ref:l.ref,chave:Number.isFinite(l.numero)?l.numero:Number.MAX_SAFE_INTEGER}):i.push(l.ref)}return n.sort((l,d)=>l.chave-d.chave),{numeroDe:t,ordem:n.map(l=>l.ref),orfaos:i}}var ht=e=>e.getAttribute("data-ntrodape-ref")??"";function jn(e,o=new Set){let t=Array.from(e.querySelectorAll(`.${vt}[data-ntrodape-ref]`)),r=Array.from(e.querySelectorAll("p.ntRodape")).filter(d=>d.querySelector(`.${Ge}[data-ntrodape-ref]`)),n=d=>Number.parseInt(d.querySelector(`.${Ge}`)?.getAttribute("data-ntrodape")??"",10),i=Fn([...t.map(d=>({tipo:"item",ref:ht(d)})),...r.map(d=>({tipo:"footer",ref:ht(d.querySelector(`.${Ge}`)),numero:n(d)}))],o);t.forEach((d,a)=>{d.setAttribute("data-ntrodape",String(a+1)),d.textContent=`[${a+1}]`});let l=new Map;for(let d of r){let a=ht(d.querySelector(`.${Ge}`)),c=i.numeroDe.get(a),s=d.querySelector(`.${Ge}`);c!==void 0&&(s.setAttribute("data-ntrodape",String(c)),s.textContent=`[${c}]`),d.remove(),l.set(a,d)}for(let d of i.ordem){let a=l.get(d);a&&e.append(a)}if(!i.ordem.length)for(let d of e.querySelectorAll(".ntRodape_tr"))d.remove();return i}function Qn(e){for(let o of e.querySelectorAll(".ntRodape, .ntRodape_tr"))o.remove();for(let o of e.querySelectorAll(`.${vt}[data-ntrodape-ref]`))(o.closest("sup")??o).remove();for(let o of e.querySelectorAll('a[href^="#footer_"], a[href^="#item_"]'))o.remove()}var $n=e=>e.getAttribute?.("htmlSpan")?.classes??[],Rs=e=>e.getAttribute?.("htmlPAttributes")?.classes??[];function Un(e,o){let t={itens:[],textos:[],rodapes:[],separadores:[]};for(let r of e.createRangeIn(o).getItems())if(r.is("$textProxy")||r.is("$text")){let n=$n(r);n.includes(vt)?(t.itens.push(r),t.textos.push({no:r,tipo:"item"})):n.includes(Ge)&&t.textos.push({no:r,tipo:"rodape"})}else if(r.is("element")&&r.parent===o){let n=Rs(r);if(n.includes("ntRodape_tr"))t.separadores.push(r);else if(n.includes("ntRodape")){let l=Array.from(e.createRangeIn(r).getItems()).find(d=>(d.is("$textProxy")||d.is("$text"))&&$n(d).includes(Ge))?.getAttribute("htmlSpan")?.attributes??{};l["data-ntrodape-ref"]&&t.rodapes.push({bloco:r,ref:l["data-ntrodape-ref"],numero:Number.parseInt(l["data-ntrodape"],10)})}}return t}function Ns(e,o,t){let r=o.getAttribute("htmlSpan")??{},n=`[${t}]`;if(o.data===n&&r.attributes?.["data-ntrodape"]===String(t))return;let i=Object.fromEntries(o.getAttributes());i.htmlSpan={...r,attributes:{...r.attributes,"data-ntrodape":String(t)}};let l=e.createRangeOn(o),d=l.start;e.remove(l),e.insertText(n,i,d)}function Vn(e,o,t=new Set){let r={numeroDe:new Map,ordem:[],orfaos:[]};return e.model.change(n=>{let i=Un(n,o),l=c=>c.getAttribute("htmlSpan")?.attributes?.["data-ntrodape-ref"]??"";r=Fn([...i.itens.map(c=>({tipo:"item",ref:l(c)})),...i.rodapes.map(c=>({tipo:"footer",ref:c.ref,numero:c.numero}))],t);let d=[],a=0;for(let c of i.textos)if(c.tipo==="item")a+=1,d.push({no:c.no,n:a});else{let s=r.numeroDe.get(l(c.no));s!==void 0&&d.push({no:c.no,n:s})}for(let c of[...d].reverse())Ns(n,c.no,c.n);for(let c of r.orfaos){let s=i.rodapes.find(m=>m.ref===c);s&&n.remove(n.createRangeOn(s.bloco))}for(let c of r.ordem){let s=i.rodapes.find(m=>m.ref===c);s&&n.move(n.createRangeOn(s.bloco),n.createPositionAt(o,"end"))}if(!r.ordem.length)for(let c of i.separadores)n.remove(n.createRangeOn(c))}),r}function Gn(e,o){e.model.change(t=>{let r=Un(t,o),n=[...r.itens,...r.rodapes.map(i=>i.bloco),...r.separadores];for(let i of[...n].reverse())t.remove(t.createRangeOn(i))})}function uo(e,o){if(!e?.model||!e.editing||!o)return null;for(let t of Array.from(e.model.document.roots??[]))if(!(!t||t.rootName==="$graveyard"))try{let r=e.editing.view.document.getRoot(t.rootName);if(r&&e.editing.view.domConverter.mapViewToDom(r)===o)return t}catch{}return null}function Wn(e,o,t){let r=new Set;for(let n of Array.from(e.model.document.roots??[]))if(!(!n||n===o||n.rootName==="$graveyard"))for(let i of t(e.data.get({rootName:n.rootName})))r.add(i);return r}var qs='a[href^="#RefPro_"], a[href^="#footer_"], a[href^="#item_"]',Kn=new WeakSet,Jn=new WeakSet,xt=e=>e.replace(/["\\]/g,"\\$&");function $s(e,o){let t=e.querySelector(`[name="${xt(o)}"], [id="${xt(o)}"]`);if(t)return t;let r=/^(item|footer)_(.+)$/.exec(o);return r?e.querySelector(`.ntRodape_${r[1]}[data-ntrodape-ref="${xt(r[2]??"")}"]`):null}function Ne(e){if(e.adaptador.versao!==5)for(let t of e.adaptador.getAllInstances())Jn.has(t)||(Jn.add(t),e.adaptador.on(t,"contentDom",()=>Ne(e)));let o=e.adaptador.versao===5?[e.doc]:e.adaptador.getAllInstances().map(t=>e.adaptador.getBodyContainer(t)?.ownerDocument);for(let t of o)!t||Kn.has(t)||(Kn.add(t),t.addEventListener("click",r=>{let n=r.target?.closest?.(qs);if(!n)return;let i=$s(t,(n.getAttribute("href")??"").slice(1));(i?.closest("p")??i)?.scrollIntoView?.({behavior:"smooth",block:"center"})}))}var Os=[["nome","nr_Nome"],["sobrenome","nr_Sobrenome"],["titulo","nr_Titulo"],["edicao","nr_Edicao"],["ano","nr_Ano"],["local","nr_Local"],["editora","nr_Editora"],["volume","nr_Volume"],["paginas","nr_Paginas"],["link","nr_Link"],["data","nr_Data"]],Xn={id:"nota-rodape",globais(e){let o=e.adaptador,t=u=>ee(e.doc,u),r=u=>o.getBodyContainer(u),n=u=>o.findInBody(u,On).length>0;function i(u,h){let S=o.versao===5?Xe(e,h):o.somenteLeitura(u);return S&&o.recusarEscrita(),S}function l(u){let h=e.doc.createElement("div");return h.append(...Ee(e.doc,u)),Array.from(h.querySelectorAll(".ntRodape_item[data-ntrodape-ref]")).map(S=>S.getAttribute("data-ntrodape-ref")??"")}function d(u){if(o.versao===5){let h=uo(u,r(u));h&&Vn(u,h,Wn(u,h,l))}else{let h=r(u);h&&jn(h)}}function a(u){let S=typeof u=="object"&&u!==null&&("model"in u||o.getAllInstances().includes(u))?u:o.getInstance();if(!S)return!1;let E=o.versao===5?uo(S,r(S)):null;return o.versao===5&&!E?(t("N\xE3o foi poss\xEDvel localizar o corpo do documento para atualizar as notas."),!1):i(S,E)?!1:(o.withEdit(S,()=>d(S)),!0)}function c(u){let h=u??o.getInstance();if(h){if(!n(h)){t("O documento n\xE3o tem notas de rodap\xE9.");return}a(h)&&(Ne(e),t("Notas de rodap\xE9 atualizadas com sucesso"))}}function s(u,h){let S=h??o.getInstance();if(!S)return;if(!n(S)){t("O documento n\xE3o tem notas de rodap\xE9.");return}let E=o.versao===5?uo(S,r(S)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para remover as notas.");return}i(S,E)||(o.withEdit(S,()=>{if(o.versao===5)Gn(S,E);else{let k=r(S);k&&Qn(k)}}),t("Notas de rodap\xE9 removidas com sucesso"))}function m(u,h){let S=h??o.getInstance();if(!S||u.trim()==="")return;let E=o.versao===5?uo(S,r(S)):null;if(o.versao===5&&!E){t("N\xE3o foi poss\xEDvel localizar o corpo do documento para inserir a nota.");return}if(i(S,E))return;let k=_e(16);o.withEdit(S,()=>{if(o.versao===5){let x=S;x.model.document.selection.getFirstPosition()?.root!==E&&x.model.change(P=>P.setSelection(E,"end"))}o.findInBody(S,".ntRodape_tr").length||o.appendToBody(S,Hn),o.appendToBody(S,zn(k,u)),o.insertHtml(S,Bn(k)),d(S)}),Ne(e)}function y(u){let h=S=>(u.querySelector(`#${S}`)?.value??"").toString();return Object.fromEntries(Os.map(([S,E])=>[S,h(E)]))}function p(u){let h=u??e.doc,S=h.querySelector("#nrABNTResult");S&&S.replaceChildren(...Ee(e.doc,bt(y(h))))}function b(u){let h=u??o.getInstance();if(!h)return;let S=[["livre","Texto livre"],["abnt","Padr\xE3o ABNT"],["atualizar","Atualizar notas"],["remover","Remover notas"]],E=null,k=K=>{E&&(K==="livre"||K==="abnt"?E.removeAttribute("hidden"):E.setAttribute("hidden",""))},x=g("textarea",{id:"textNotaRodape",rows:"4",placeholder:"Digite o texto da nota de rodap\xE9"}),P=(K,W,J="text",M={})=>Q(K,{para:W,largo:M.largo},g("input",{type:J,id:W,autocomplete:"off",...M.placeholder?{placeholder:M.placeholder}:{}})),N=$e({id:"nrABNTResult"},{vazio:"A nota formatada aparece aqui"});N.classList.add("texto");let B=ne(ce("duas",P("Nome do autor","nr_Nome"),P("Sobrenome do autor","nr_Sobrenome")),P("T\xEDtulo da publica\xE7\xE3o","nr_Titulo"),ce("tres",P("Edi\xE7\xE3o","nr_Edicao","number"),P("Ano","nr_Ano","number"),P("Volume","nr_Volume","number")),ce("duas",P("Local (cidade)","nr_Local"),P("Editora","nr_Editora")),ce("duas",P("P\xE1ginas (inicial-final)","nr_Paginas"),P("Data do acesso","nr_Data","date")),P("Link da publica\xE7\xE3o","nr_Link","text",{placeholder:"https://"}),Q("Nota formatada",{},N));B.classList.add("compacto");let H={livre:Q("Texto da nota de rodap\xE9",{para:"textNotaRodape"},x),abnt:B,atualizar:g("div",{class:"spro-form"},pe("Atualiza a numera\xE7\xE3o e a ordem das notas de rodap\xE9 que j\xE1 existem no documento."),g("div",{},g("button",{type:"button",id:"btnNrUpdate",class:"spro-botao",onclick:()=>c(h)},"Atualizar notas"))),remover:g("div",{class:"spro-form"},pe("Remove todas as notas de rodap\xE9 do documento. Ctrl+Z desfaz."),g("div",{},g("button",{type:"button",id:"btnNrRemove",class:"spro-botao perigo",onclick:()=>{s(null,h),F.fechar()}},"Remover todas")))},O=we("nt",S,H,k);E=g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let K=(N.textContent??"").trim()?bt(y(B)):"",W=x.value.trim(),J=K||ae(W).replace(/\r?\n/g,"<br>");if(!J){t("Digite o texto da nota de rodap\xE9.");return}m(J,h),F.fechar()}},"Inserir");for(let K of B.querySelectorAll("input"))K.addEventListener("input",()=>p(B)),K.addEventListener("change",()=>p(B));let F=re(e.doc,{titulo:"Inserir nota de rodap\xE9",largura:640,conteudo:g("div",{class:"spro-form"},O.barra,g("div",{},...O.paineis),g("div",{class:"spro-dialogo-rodape"},E))});O.selecionar("livre"),x.focus({preventScroll:!0})}return{getNotaRodape(u){let h=o.getInstance(u);h&&b(h)},getDialogNotaRodape:()=>{},openDialogNotaRodape:b,removeNtRodape:s,updateNrABNT:p,insertNtRodape:m,updateNtRodape:c,reorderNtRodape:a}},iniciar(e){Ne(e)}};function So(e,o,t,r){let n=e.adaptador.getInstance(o);if(!n)return;let i=e.adaptador.getSelectionParagraph(n);if(i){if(e.adaptador.somenteLeitura(n)){e.adaptador.recusarEscrita();return}e.adaptador.withEdit(n,()=>{e.adaptador.insertHtmlBefore(n,i,t),r?.(n,i)})}}var Hs='<div class="pageBreakPro" style="page-break-after: always"></div>',Zn={id:"page-break",globais:e=>({getPageBreak:o=>So(e,o,Hs)})};var po="frmCheckerProcessoPublicoPro",Yn=15e3,He=e=>(e?.textContent??"").replace(/\s+/g," ").trim();function ea(e,o){try{return new URL(e,o).href}catch{return""}}function zs(e){let o=e.pathname??"/sei/",t=o.indexOf("/sei/");return e.origin+(t>=0?o.slice(0,t+5):o.replace(/[^/]*$/,""))}function Bs(e){let o=(a,c)=>a.querySelector(c),t=o(e,"#txtProtocoloPesquisa")??o(e,'input[name*="rotocolo"]'),r=o(e,"#seiSearch")??t?.closest("form")??null;if(!r||!t)return null;let n=o(r,"#imgCaptcha")??o(r,"#lblCaptcha img")??o(r,'img[src*="aptcha"]')??o(e,"#imgCaptcha")??o(e,'img[src*="aptcha"]'),i=o(r,"#txtCaptcha")??o(r,"#txtInfraCaptcha")??o(r,'input[name*="aptcha"]:not([type="hidden"])'),l=!!e.querySelector('.g-recaptcha, .h-captcha, iframe[src*="recaptcha"], iframe[src*="hcaptcha"], script[src*="recaptcha"]'),d=o(r,"#sbmPesquisar")??o(r,'[type="submit"]');return{form:r,protocolo:t,img:n,captcha:i,recaptcha:l,enviar:d}}function oa(e){let o=e.querySelector('#divInfraMensagens .alert-danger, [id^="divInfraMsg"].alert-danger, #divInfraMensagens .alert-warning');if(!o)return"";let t=o.cloneNode(!0);for(let r of t.querySelectorAll("button"))r.remove();return He(t)}function Fs(e){let o=He(e.querySelector("#txaInfraValidacao"));if(o)return o;let t=oa(e);if(t)return t;let r=He(e.querySelector("#divInfraExcecao, .infraExcecao, #divInfraMsg"));if(r)return r;for(let i of e.querySelectorAll("script:not([src])")){let l=i.textContent??"";if(/function\s*[\w$]*\s*\(/.test(l))continue;let d=/alert\(\s*\\?(['"])(.*?)\\?\1\s*\)/.exec(l);if(d?.[2]?.trim())return d[2].replace(/\\n/g," ").replace(/\\(.)/g,"$1").trim()}let n=He(e.querySelector("#conteudo"));return n&&n.length<300?n:""}function js(e,o=""){let t=[...e.querySelectorAll("#tblCabecalho tr")].map(i=>[...i.querySelectorAll("td")]),n=t.find(i=>i.length>1&&/processo/i.test(He(i[0])))??t.find(i=>i.length>1);return n?He(n[1]):o}function Qs(e){let o=e.querySelector("tr th")?.parentElement,t=o?[...o.children].map(r=>He(r).toLowerCase()):[];return{numero:t.findIndex(r=>/documento|protocolo|n.mero/.test(r)&&!/tipo/.test(r)),tipo:t.findIndex(r=>/tipo/.test(r))}}function Us(e,o){let t=e.querySelector("a.ancoraPadraoAzul")??e.querySelector('a[onclick*="documento"]')??e.querySelector('a[href*="documento"]');if(!t)return{a:null,url:""};let r=t.getAttribute("onclick")??"",n=/['"]([^'"]*documento[^'"]*)['"]/i.exec(r)??/['"]([^'"]+\.php[^'"]*)['"]/i.exec(r),i=t.getAttribute("href")??"",l=n?.[1]??(/^(#|javascript:)/i.test(i)?"":i),d=l?ea(l.replace(/&amp;/g,"&"),o):"";return{a:t,url:xe(d)?d:""}}function Vs(e,o,t,r=""){let n=[],i=e.querySelector("#tblDocumentos");if(i){let d=Qs(i);for(let a of i.querySelectorAll("tr")){let c=[...a.querySelectorAll("td")];if(!c.length)continue;let{a:s,url:m}=Us(a,o),y=s?c.findIndex(h=>h.contains(s)):-1;y<0&&(y=d.numero>=0?d.numero:Math.min(1,c.length-1));let p=He(c[y]),b=He(c[d.tipo>=0?d.tipo:y+1]);if(!p&&!b)continue;let u=`${ae(b)}&nbsp;(${ae(t)}${ae(p)})`;n.push({html:m?`<a class="ancoraSei" href="${ae(m)}" target="_blank">${u}</a>`:u,rotulo:`${b} (${t}${p})${m?"":" [documento restrito]"}`,restrito:!m})}}let l=js(e,r);return l&&n.push({html:xe(o)?`<a class="ancoraSei" href="${ae(o)}" target="_blank">${ae(l)}</a>`:ae(l),rotulo:`${l} (o processo)`,restrito:!1}),n}function Gs(e,o){for(let t=e;t&&t.tagName!=="HTML";t=t.parentElement){let r=t.style;if(r&&(r.display==="none"||r.visibility==="hidden"))return!1;let n=o?.getComputedStyle?.(t);if(n&&(n.display==="none"||n.visibility==="hidden"))return!1}return!0}function Ws(e){return[...e.querySelectorAll('.ajax-loading, [class*="loading"], #divInfraAvisoFundo')].some(t=>Gs(t,e.defaultView))}function Ks(e){return e.querySelector('a[href*="md_pesq_processo_exibir"]')??e.querySelector('a[href*="processo_exibir"]')??e.querySelector("a.protocoloNormal[href]")}var ta={id:"processo-publico",globais(e){let o=e.adaptador,t=e.win,r=c=>ee(e.doc,c),n=()=>`${zs(e.win.location)}modulos/pesquisa/md_pesq_processo_pesquisar.php?acao_externa=protocolo_pesquisar&acao_origem_externa=protocolo_pesquisar&id_orgao_acesso_externo=0`;function i(){e.doc.getElementById(po)?.remove();let c=e.doc.createElement("iframe");return c.id=po,c.setAttribute("style","width:1024px;height:768px;position:absolute;left:-12000px;top:0;visibility:hidden;pointer-events:none;"),c.setAttribute("aria-hidden","true"),c.setAttribute("tabindex","-1"),c.setAttribute("scrolling","no"),e.doc.body.append(c),c}let l=()=>{try{return e.doc.getElementById(po)?.contentDocument??null}catch{return null}};async function d(c){let s=await(e.fetch??e.win.fetch.bind(e.win))(c,{credentials:"same-origin"});if(!s.ok)throw new Error(`O SEI respondeu ${s.status}.`);let m=/charset=([^;]+)/i.exec(s.headers.get("content-type")??"")?.[1]?.trim(),y=await s.arrayBuffer(),p;try{p=new TextDecoder(m||"iso-8859-1").decode(y)}catch{p=new TextDecoder("iso-8859-1").decode(y)}!m&&/utf-?8/i.test(/<meta[^>]+charset=["']?([\w-]+)/i.exec(p)?.[1]??"")&&(p=new TextDecoder("utf-8").decode(y));let b=e.win.DOMParser;return{doc:new b().parseFromString(p,"text/html"),url:s.url||c}}function a(c){try{t.setParamEditor?.(c)}catch{}let s=o.getInstance(c);if(!s)return;let m=g("input",{type:"text",id:"processoPub",autocomplete:"off",placeholder:"N\xFAmero do processo"});m.value=t.dadosProcessoPro?.listAndamento?.processo??"";let y=g("input",{type:"text",id:"captchaPub",autocomplete:"off",placeholder:"C\xF3digo da imagem"}),p=$e({id:"searchPub_captcha"},{vazio:"Carregando o c\xF3digo\u2026"}),b=ce("duas",Q("Imagem de verifica\xE7\xE3o",{},p),Q("Digite o c\xF3digo da imagem",{para:"captchaPub"},y)),u=g("p",{id:"searchPub_result",class:"spro-dica",role:"status",style:"flex:1;"}),h=g("div",{id:"listaDocPublico",class:"spro-checklist",role:"radiogroup","aria-label":"Documentos do processo"}),S=Q("Documentos do processo",{largo:!0},h);S.setAttribute("hidden","");let E=[],k=0,x=null,P=!1,N=!1,B=null,H="",O="",F=!1,K=!1,W=g("button",{type:"button",id:"searchPub_search",class:"spro-botao"},he("busca",15),"Pesquisar"),J=g("button",{type:"button",class:"spro-botao primario",disabled:""},"Inserir"),M=A=>{P=A,t.delayCrash=A,A?W.setAttribute("disabled",""):W.removeAttribute("disabled")},C=(A,D=!1)=>{u.replaceChildren(A),D&&u.append(" ",g("a",{href:n(),target:"_blank",rel:"noopener noreferrer"},"Abrir a Pesquisa P\xFAblica"))},f=()=>{let A=O;O="",C(A)},v=A=>{A?b.removeAttribute("hidden"):b.setAttribute("hidden","")};function T(A){let D=null;try{D=A.contentWindow}catch{D=null}if(D)try{D.alert=$=>{H=String($??"")},D.addEventListener("beforeunload",()=>{F=!0}),D.addEventListener("pagehide",()=>{F=!0})}catch{}}function L(){k+=1;let A=k;N=!1,x=null;let D=i();p.replaceChildren(),y.value="",M(!0),O||C("Abrindo a Pesquisa P\xFAblica do SEI\u2026");let $=setTimeout(()=>{A===k&&(M(!1),C("A Pesquisa P\xFAblica n\xE3o respondeu. Ela pode n\xE3o estar instalada neste SEI ou estar fora do ar.",!0))},Yn);D.addEventListener("load",()=>{clearTimeout($),A===k&&(T(D),N||w(A))}),D.src=n()}function w(A){let D=l();if(x=D?Bs(D):null,M(!1),!D||!x){C("A Pesquisa P\xFAblica n\xE3o foi encontrada neste SEI (a tela n\xE3o tem o campo do processo).",!0);return}if(K=!x.captcha,K){if(x.recaptcha){C("A Pesquisa P\xFAblica deste SEI usa reCAPTCHA, que s\xF3 funciona na pr\xF3pria p\xE1gina. Abra a pesquisa, copie o link do documento e insira com o bot\xE3o Link do editor.",!0);return}v(!1),f(),m.focus({preventScroll:!0});return}if(v(!0),!x.img){C("A imagem de verifica\xE7\xE3o n\xE3o foi encontrada na Pesquisa P\xFAblica.",!0);return}R(D,x.img,A)}function _(A){let D=A.getAttribute("src")??"";if(/^data:/i.test(D))return D;try{let $=e.doc.createElement("canvas");return $.width=A.naturalWidth||A.width,$.height=A.naturalHeight||A.height,$.getContext("2d").drawImage(A,0,0),$.toDataURL("image/png")}catch{return A.src||D}}function I(A,D){if(A.complete&&A.naturalWidth){D();return}let $=!1,U,G=()=>{$||($=!0,clearTimeout(U),D())};A.addEventListener("load",G),A.addEventListener("error",G),U=setTimeout(G,5e3)}function R(A,D,$){let U=D,G=!1,V=()=>{$===k&&(U=(U.id?A.getElementById(U.id):null)??U,I(U,()=>{if($!==k)return;let le=_(U),me=p.querySelector("img");if(me)me.setAttribute("src",le);else{let fe=g("button",{type:"button",class:"spro-botao-icone pequeno",title:"Outro c\xF3digo","aria-label":"Outro c\xF3digo",onclick:()=>{O="",q(A)}},he("atualizar",15));p.replaceChildren(g("img",{src:le,alt:"C\xF3digo de verifica\xE7\xE3o"}),fe)}y.value="",G||(G=!0,f(),y.focus({preventScroll:!0}))}))},Y=setTimeout(V,2500),te=A.defaultView?.MutationObserver??e.win.MutationObserver;if(te)try{let le=new te(()=>{if($!==k){le.disconnect();return}clearTimeout(Y),Y=setTimeout(V,250)});le.observe(U,{attributes:!0,attributeFilter:["src"]})}catch{}}function q(A){let D=A.querySelector('button[onclick*="infraGerarNovoCaptcha"]')??A.getElementById("infraImgRecarregarCaptcha")?.closest("button");if(D&&A===l()){D.click(),y.value="",y.focus({preventScroll:!0});return}L()}function z(A){M(!1),N=!1,O=A+(K?"":" Digite o novo c\xF3digo."),L()}function j(){if(P)return;let A=m.value.trim(),D=y.value.trim();if(!A||!D&&!K){r(K?"Informe o n\xFAmero do processo.":"Informe o n\xFAmero do processo e o c\xF3digo de verifica\xE7\xE3o.");return}if(!x){C("A Pesquisa P\xFAblica ainda n\xE3o carregou.",!0);return}S.setAttribute("hidden",""),J.setAttribute("disabled",""),M(!0),C("Pesquisando\u2026"),H="",O="",F=!1,N=!0,B=l(),x.protocolo.value=A,x.captcha&&(x.captcha.value=D);try{x.enviar&&typeof x.enviar.click=="function"?x.enviar.click():X(x.form)}catch($){z(`N\xE3o foi poss\xEDvel pesquisar: ${$ instanceof Error?$.message:String($)}.`);return}oe(k,Date.now())}function X(A){e.win.HTMLFormElement.prototype.submit.call(A)}function oe(A,D){let $=!1,U=0,G=!1,V=()=>{if(A!==k||!N)return;let Y=Date.now(),te=l();if(H){z(H);return}if(te?.body){let le=te!==B?oa(te):"";if(le){z(/desafio/i.test(le)?`O c\xF3digo de confirma\xE7\xE3o n\xE3o conferiu (${le}).`:le);return}if(te.querySelector("#tblDocumentos")){N=!1,Z({doc:te,url:te.location?.href||n()});return}let me=Ks(te);if(me){N=!1,se(ea(me.getAttribute("href")??"",te.location?.href||n()));return}let fe=te===B;if(Ws(te)?($=!0,U=0):te.readyState==="complete"&&!U&&(U=Y),U>0&&Y-U>1500&&(!fe||$)){z(Fs(te)||"Nenhum processo p\xFAblico encontrado com esse n\xFAmero (ou c\xF3digo incorreto).");return}if(fe&&!F&&!$&&!G&&Y-D>2e3&&x){G=!0;try{X(x.form)}catch{}}}if(Y-D>Yn+1e4){N=!1,M(!1),console.warn("[SEIPro/processo-publico] sem resultado; pagina da pesquisa:",te?.body?.innerHTML.slice(0,4e3)),C("A Pesquisa P\xFAblica n\xE3o devolveu resultado. Tente de novo ou abra a pesquisa.",!0);return}setTimeout(V,300)};V()}async function se(A){let D=k;C("Lendo os documentos do processo\u2026");try{let $=await d(A);if(D!==k)return;if($.doc.querySelector("#tblDocumentos")){Z($);return}let U=e.doc.getElementById(po);if(!U)return;N=!0,B=l(),U.src=A,oe(D,Date.now())}catch($){if(D!==k)return;M(!1),C(`N\xE3o foi poss\xEDvel abrir o processo: ${$ instanceof Error?$.message:String($)}`)}}function Z(A){M(!1),E=Vs(A.doc,A.url,t.getCitacaoDoc?.()??"SEI n\xBA ",m.value.trim()),h.replaceChildren(...E.map((U,G)=>be({name:"docPublico",value:String(G),...G===0?{checked:"checked"}:{}},U.rotulo,"radio"))),S.removeAttribute("hidden"),J.removeAttribute("disabled");let D=E.slice(0,-1),$=D.filter(U=>!U.restrito).length;C(D.length?`${$} de ${D.length} documento(s) com link p\xFAblico.`:"O processo n\xE3o tem documentos na lista p\xFAblica. D\xE1 para inserir o link do processo.")}let de=A=>{A.key==="Enter"&&(A.preventDefault(),j())};W.addEventListener("click",()=>j()),m.addEventListener("keydown",de),y.addEventListener("keydown",de),J.addEventListener("click",()=>{let A=[...h.querySelectorAll("input")].find($=>typeof $.checked=="boolean"?$.checked:$.hasAttribute("checked")),D=A?E[Number(A.getAttribute("value"))]:void 0;if(!D){r("Escolha o documento a inserir.");return}o.withEdit(s,()=>o.insertHtml(s,D.html)),ie.fechar()});let ue=ne(Q("Processo",{para:"processoPub"},m),b,g("div",{class:"spro-barra fim"},u,W),S,g("div",{class:"spro-dialogo-rodape"},J)),ie=re(e.doc,{titulo:"Adicionar link de documento p\xFAblico",largura:640,conteudo:ue,aoFechar:()=>{k+=1,x=null,N=!1,M(!1),e.doc.getElementById(po)?.remove()}});L()}return{getCheckerProcessoPublicoPro:i,openDialogProcessoPublicoPro:a}}};function ra(e,o,t){let r=e.jQuery,n=r?.(o).qrcode;if(!r||typeof n!="function")return null;o.replaceChildren();try{r(o).qrcode?.(t)}catch{return o.replaceChildren(),null}return o.querySelector("img, canvas")}var mo={"QrPro-size":"140","QrPro-fill":"#333333","QrPro-background":"#ffffff","QrPro-minversion":"6","QrPro-eclevel":"L","QrPro-quiet":"1","QrPro-radius":"50","QrPro-mode":"0","QrPro-msize":"20","QrPro-mposx":"50","QrPro-mposy":"50","QrPro-font":"Arial","QrPro-fontcolor":"#ff9818"},Js=[["QrPro-size"," px"],["QrPro-minversion",""],["QrPro-quiet","m\xF3dulo"],["QrPro-radius","%"],["QrPro-msize","%"],["QrPro-mposx","%"],["QrPro-mposy","%"]],Xs=["Arial","Helvetica","Times","Times New Roman","Courier","Courier New","Verdana","Tahoma","Impact"],Zs=[["0","Normal"],["1","Etiqueta em faixa"],["2","Etiqueta em caixa"],["3","Imagem em faixa"],["4","Imagem em caixa"]],Ys=[["L","Baixo (7%)"],["M","M\xE9dio (15%)"],["Q","1/4 (25%)"],["H","Alto (30%)"]],na={id:"qr-code",globais(e){let o=e.adaptador,t=x=>ee(e.doc,x),r=x=>e.doc.querySelector(x),n=x=>r(`#${x}`)?.value??"",i=()=>e.win.NAMESPACE_SPRO??"SEI Pro",l=()=>`${e.base}icons/menu/seipro.png`,d=(x,P,N,B)=>no({id:x,min:P,max:N,step:B,value:mo[x]??""}),a=x=>g("p",{class:"spro-subtitulo"},x);function c(){let x=Wo({id:"optionsQrAdvanced",style:"display:none;"},a("Tamanho e margens"),ce("duas",Q("Tamanho do QR",{para:"QrPro-size",valor:"140 px"},d("QrPro-size",100,500,50)),Q("Vers\xE3o",{para:"QrPro-minversion",valor:"6"},d("QrPro-minversion",1,10,1)),Q("Margem de folga",{para:"QrPro-quiet",valor:"1 m\xF3dulo"},d("QrPro-quiet",0,4,1)),Q("Raio de canto",{para:"QrPro-radius",valor:"50%"},d("QrPro-radius",0,50,10))),a("Cores"),ce("duas",Q("Preenchimento",{para:"QrPro-fill"},ao({id:"QrPro-fill",value:mo["QrPro-fill"]??""})),Q("Fundo",{para:"QrPro-background"},ao({id:"QrPro-background",value:mo["QrPro-background"]??""}),be({id:"QrPro-background-transparent"},"Fundo transparente"))),a("Corre\xE7\xE3o e modo"),ce("duas",Q("Corre\xE7\xE3o de erros",{para:"QrPro-eclevel"},g("select",{id:"QrPro-eclevel"},...Ys.map(([N,B])=>g("option",{value:N},B)))),Q("Modo",{para:"QrPro-mode"},g("select",{id:"QrPro-mode"},...Zs.map(([N,B])=>g("option",{value:N},B))))),g("div",{class:"QrMode-etiqueta QrMode-imagem",style:"display:none;"},ce("tres",Q("Tamanho da etiqueta",{para:"QrPro-msize",valor:"20%"},d("QrPro-msize",0,40,1)),Q("Posi\xE7\xE3o X",{para:"QrPro-mposx",valor:"50%"},d("QrPro-mposx",0,100,1)),Q("Posi\xE7\xE3o Y",{para:"QrPro-mposy",valor:"50%"},d("QrPro-mposy",0,100,1)))),g("div",{class:"QrMode-etiqueta",style:"display:none;"},ce("tres",Q("Nome da fonte",{para:"QrPro-font"},g("select",{id:"QrPro-font"},...Xs.map(N=>g("option",{value:N},N)))),Q("Cor da fonte",{para:"QrPro-fontcolor"},ao({id:"QrPro-fontcolor",value:mo["QrPro-fontcolor"]??""})),Q("Etiqueta",{para:"QrPro-label"},g("input",{id:"QrPro-label",type:"text",value:i()})))),g("div",{class:"QrMode-imagem",style:"display:none;"},Q("Imagem",{para:"QrPro-image",dica:"A imagem entra no QR conforme o modo escolhido."},g("input",{id:"QrPro-image",type:"file",accept:"image/*"})),g("img",{id:"QrPro-img-buffer",style:"display:none",src:l(),alt:""}))),P=De("Restaurar padr\xF5es",()=>m(),{id:"QrPro-reset"});return P.style.display="none",g("div",{id:"qrCodeLab",class:"spro-form spro-lateral"},$e({id:"qrCodeResult"},{vazio:"A pr\xE9via do QR aparece aqui",xadrez:!1}),g("div",{class:"spro-barra"},De("Op\xE7\xF5es avan\xE7adas",()=>s(),{id:"toggleOptionsQR",expansivel:!0}),P),x)}function s(){let x=r("#optionsQrAdvanced");if(!x)return;x.style.display=x.style.display==="none"?"":"none";let P=r("#qrCodeLab");x.style.display===""?P?.setAttribute("data-aberto",""):P?.removeAttribute("data-aberto");let N=r("#QrPro-reset");N&&(N.style.display=x.style.display)}function m(){for(let[B,H]of Object.entries(mo)){let O=r(`#${B}`);O&&(O.value=H)}let x=r("#QrPro-label");x&&(x.value=i());let P=r("#QrPro-background-transparent");P&&(P.checked=!1,P.removeAttribute("checked")),r("#QrPro-img-buffer")?.setAttribute("src",l());let N=r("#qrCodeLab");N&&Ve(N),S()}function y(x){r("#tipQrCodeUrl")?.remove();let P=r("#qrCodeResult");if(x===""||!xe(x)||x.length<=50||!P)return;let N=g("div",{id:"tipQrCodeUrl",class:"spro-aviso-inline"},g("span",{},"Endere\xE7o longo deixa o QR denso e dif\xEDcil de ler."),De("Gerar link curto",()=>b()));P.before(N)}function p(x){let P=r("#qrCodeText");P&&(P.value=x),S()}function b(){let x=n("qrCodeText").trim(),P=e.win.ajaxTinyUrl;if(typeof P!="function"){t("O servi\xE7o de link curto n\xE3o est\xE1 dispon\xEDvel.");return}Promise.resolve(P(x,"","setinput")).catch(()=>t("Erro: n\xE3o foi poss\xEDvel gerar o link curto"))}function u(){let x=r("#qrCodeLab");if(x)for(let[P,N]of Js){let B=n(P);Ue(x,P,N==="m\xF3dulo"?`${B} ${B==="1"?"m\xF3dulo":"m\xF3dulos"}`:`${B}${N}`)}}function h(x){let P=N=>Number.parseInt(n(N),10);return{render:"image",ecLevel:n("QrPro-eclevel"),minVersion:P("QrPro-minversion"),fill:n("QrPro-fill"),background:r("#QrPro-background-transparent:checked")?null:n("QrPro-background"),text:x,size:P("QrPro-size"),radius:P("QrPro-radius")*.01,quiet:P("QrPro-quiet"),mode:P("QrPro-mode"),mSize:P("QrPro-msize")*.01,mPosX:P("QrPro-mposx")*.01,mPosY:P("QrPro-mposy")*.01,label:n("QrPro-label"),fontname:n("QrPro-font"),fontcolor:n("QrPro-fontcolor"),image:r("#QrPro-img-buffer")}}function S(){let x=r("#qrCodeResult");if(!x)return;x.replaceChildren(),x.classList.toggle("xadrez",r("#QrPro-background-transparent:checked")!==null);for(let B of e.doc.querySelectorAll(".QrMode-etiqueta, .QrMode-imagem"))B.style.display="none";u();let P=n("QrPro-mode");if(P==="1"||P==="2")for(let B of e.doc.querySelectorAll(".QrMode-etiqueta"))B.style.display="";else if(P==="3"||P==="4")for(let B of e.doc.querySelectorAll(".QrMode-imagem"))B.style.display="";let N=n("qrCodeText");N!==""&&!ra(e.win,x,h(N))&&t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),y(N)}function E(x,P){let N=P??o.getInstance();if(!N)return!1;let B=r("#qrCodeResult img")?.getAttribute("src")??"";return/^data:image\/(png|jpeg|gif|webp);base64,/i.test(B)?o.somenteLeitura(N)?(o.recusarEscrita(),!1):(o.withEdit(N,()=>o.insertHtml(N,`<img src="${ae(B)}" alt="${ae(x)}">`)),!0):(t("N\xE3o foi poss\xEDvel gerar o QR Code para este texto."),!1)}function k(x){let P=x??o.getInstance();if(!P)return;let N=g("input",{type:"text",id:"qrCodeText",placeholder:"Endere\xE7o, texto ou qualquer dado",autocomplete:"off"}),B=(o.getSelectedText(P)||String(e.win.getSelection?.()??"")).trim();B&&(N.value=B),N.addEventListener("input",()=>S()),N.addEventListener("change",()=>S());let H=c();for(let F of["input","change"])H.querySelector("#optionsQrAdvanced")?.addEventListener(F,()=>S());H.querySelector("#QrPro-image")?.addEventListener("change",F=>{let K=F.target.files?.[0];if(!K)return;let W=new FileReader;W.onload=()=>{let J=String(W.result??"");if(!/^data:image\//i.test(J)){t("Escolha um arquivo de imagem.");return}r("#QrPro-img-buffer")?.setAttribute("src",J);let M=r("#QrPro-mode");M&&(M.value="4"),setTimeout(S,200)},W.readAsDataURL(K)});let O=re(e.doc,{titulo:"Gerar C\xF3digo QR",largura:760,conteudo:ne(Q("Texto a codificar",{para:"qrCodeText"},N),H,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let F=N.value.trim();if(!F){t("Digite o texto a codificar");return}E(F,P)&&O.fechar()}},"Inserir")))});B&&S()}return{getQrCode(x){let P=o.getInstance(x);P&&k(P)},getDialogQrCode:()=>{},openDialogQrCode:k,buildHtmlQrCodeLab:c,resetOptionsQR:m,toggleOptionsQR:s,tipQrCodeUrl:y,setInputTinyUrl:p,convertTinyURL:b,updateQrCode:S,setQrCode:E}}};var aa=5,ia=5,sa=49,Ce=(e,o)=>Number.parseInt(e?.getAttribute(o)??"",10);function el(e,o){let t=e?.closest(".cke_toolgroup")?.querySelector(".divQuickTable");if(t)return t;let r=e?.closest(".ck-toolbar__items")?.querySelector(".divQuickTable");if(r)return r;for(let n=e?.previousElementSibling??null;n;n=n.previousElementSibling)if(n.classList.contains("divQuickTable"))return n;return o.querySelector(".divQuickTable")}var la={id:"quick-table",globais(e){let o=e.adaptador;function t(){for(let s of e.doc.querySelectorAll(".divQuickTable"))s.replaceChildren(),bo(s);for(let s of e.doc.querySelectorAll(".getQuickTableButtom"))s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")}function r(s){if(!s)return;let m=Ce(s,"data-row"),y=Ce(s,"data-col"),p=s.closest("table");if(!p)return;for(let h of p.querySelectorAll("td"))h.classList.remove("td_hover");let b=()=>[...p.querySelectorAll("tr")];if(m>=3&&Ce(b().at(-1)?.querySelector("td"),"data-row")>m+1&&(b().at(-1)?.remove(),p.setAttribute("data-row",String(Ce(p,"data-row")-1))),y>=3&&Ce(b().at(-1)?.lastElementChild,"data-col")>y+1){for(let h of b())h.lastElementChild?.remove();p.setAttribute("data-col",String(Ce(p,"data-col")-1))}for(let h of p.querySelectorAll("td"))Ce(h,"data-row")<=m&&Ce(h,"data-col")<=y&&h.classList.add("td_hover");let u=s.closest(".divQuickTable")?.querySelector(".quickTableInfo");if(u&&(u.textContent=`Tabela ${m+1}x${y+1}`),m===Ce(p,"data-row")&&m<sa){let h=b().at(-1)?.cloneNode(!0);h&&(h.querySelectorAll("td").forEach((S,E)=>{S.setAttribute("data-row",String(m+1)),S.setAttribute("data-col",String(E)),S.classList.remove("td_hover")}),(p.querySelector("tbody")??p).append(h),p.setAttribute("data-row",String(m+1)))}if(y===Ce(p,"data-col")&&y<sa){for(let h of b()){let S=h.lastElementChild?.cloneNode(!0);S&&(S.setAttribute("data-col",String(y+1)),S.classList.remove("td_hover"),h.append(S))}p.setAttribute("data-col",String(y+1))}}function n(){let s=e.doc,m=s.createDocumentFragment(),y=s.createElement("div");y.className="quickTableInfo",y.textContent="Inserir Tabela";let p=s.createElement("table");p.setAttribute("data-row",String(aa-1)),p.setAttribute("data-col",String(ia-1));for(let u=0;u<aa;u+=1){let h=s.createElement("tr");for(let S=0;S<ia;S+=1){let E=s.createElement("td");E.setAttribute("data-row",String(u)),E.setAttribute("data-col",String(S)),h.append(E)}p.append(h)}let b=u=>r(u.target?.closest("td")??null);return p.addEventListener("mouseover",b),p.addEventListener("mouseout",b),p.addEventListener("click",u=>{let h=u.target?.closest("td");h&&c(h)}),m.append(y,p),m}function i(s){if(!s)return;let m=el(s,e.doc);s.classList.contains("cke_button_on")?(t(),s.classList.add("cke_button_off"),s.classList.remove("cke_button_on")):(m&&(m.replaceChildren(n()),fo(m)),s.classList.remove("cke_button_off"),s.classList.add("cke_button_on"))}function l(s){let m=s?.closest(".ck-toolbar__items, .cke_toolbox, .cke"),y=m?[...m.querySelectorAll(".getTablestylesButtom")]:[];y.length||(y=[...e.doc.querySelectorAll(".getTablestylesButtom")]);for(let p of y)p.classList.remove("cke_button_disabled")}function d(s,m){let y='<table border="1" cellspacing="1" cellpadding="1" style="border-collapse:collapse; border-color:#646464;margin-left:auto; margin-right:auto; width:80%;">';y+="  <tbody>";for(let p=0;p<=s;p+=1){y+="      <tr>";for(let b=0;b<=m;b+=1)y+='          <td><p class="Tabela_Texto_Alinhado_Esquerda" ><br></p></td>';y+="      </tr>"}return`${y}  </tbody></table>`}function a(s,m){let y=m?m.nextElementSibling:o.getBodyContainer(s)?.lastElementChild,p=y?.tagName==="TABLE"?y.querySelector("td p"):null;if(!p)return;let b=p.ownerDocument,u=b.defaultView?.getSelection?.();if(!u)return;let h=b.createRange();h.setStart(p.firstChild??p,0),h.collapse(!0),u.removeAllRanges(),u.addRange(h)}function c(s){let m=o.getInstance(s);if(!m){t();return}let y=d(Ce(s,"data-row"),Ce(s,"data-col")),p=o.getSelectionParagraph(m);o.withEdit(m,()=>{if(!p)return o.insertHtml(m,y);let b=p.nextElementSibling;b?o.insertHtmlBefore(m,b,y):o.appendToBody(m,y)}),t(),l(s),a(m,p)}return{getQuickTable:i,quickTableOver:r,hideQuickTable:t,quickTableClick:c}}};function Co(e,o,t,r,n){let i=e.adaptador;if(i.versao===5){let d=Ie(o,t);return d&&Xe(e,d)?(i.recusarEscrita(),!1):t.id?!0:!!e.win.SeiProGhs?.setAtributos(t,{id:r},o)}if(i.somenteLeitura(o))return i.recusarEscrita(),!1;if(n)for(let d of t.querySelectorAll(`a.${n}`))d.remove();let l=t.ownerDocument.createElement("a");return l.setAttribute("name",r),n&&(l.className=n),t.prepend(l),!0}function Po(e,o,t=!1){if(t&&e.id)return e.id;let r=e.querySelector(`a[name^="${o}"]`);return r?r.getAttribute("name"):e.id?.startsWith(o)?e.id:null}var ol=[1,2,3,4],yt=["Paragrafo_Numerado_Nivel","Item_Nivel"];function ca(e){let o=yt.map(()=>[0,0,0,0]);return e.map(({classe:t})=>{if(t==="sessionBreakPro"){for(let r of o)r.fill(0);return{item:""}}for(let r=0;r<yt.length;r+=1)for(let n of ol){if(t!==`${yt[r]}${n}`)continue;let i=o[r];i[n-1]=(i[n-1]??0)+1;for(let l=n;l<4;l+=1)i[l]=0;return{item:i.slice(0,n).join(".")}}return{item:""}})}var Ye="RefPro_",tl="refpro",da=(e,o,t)=>`[${o||e.trim()===""?"":`${e.trim()} `}${t}]`,ua={id:"ref-interna",globais(e){let o=e.adaptador,t=s=>ee(e.doc,s);function r(s){let m=s??o.getInstance();if(!m)return!1;let y=o.findInBody(m,"p");if(!y.length)return!1;let p=ca(y.map(u=>({classe:(u.getAttribute("class")??"").trim()}))),b=[];return y.forEach((u,h)=>{let S=p[h]?.item;if(!S)return;let E=Po(u,Ye,o.versao===5),k=E?.startsWith(Ye)?E.slice(Ye.length):E??_e(16);b.push({ref:k,nome:E??`${Ye}${k}`,item:S,text:u.textContent??"",ancorado:!!E,el:u})}),b}function n(s,m){let y=new Set(m.filter(p=>p.ancorado&&!p.nome.startsWith(Ye)).map(p=>p.nome));return o.findInBody(s,'a[href^="#"]').filter(p=>(p.getAttribute("href")??"").startsWith(`#${Ye}`)||y.has((p.getAttribute("href")??"").slice(1))&&/^\[[^\]]*\d[^\]]*\]$/.test((p.textContent??"").trim()))}function i(s,m,y){let p=r(s),b=[];if(!p)return{mudar:b,perdidas:0};let u=n(s,p);if(!u.length)return{mudar:b,perdidas:0};let h=new Map(p.filter(E=>E.ancorado).map(E=>[E.nome,E.item])),S=0;for(let E of u){let k=h.get((E.getAttribute("href")??"").slice(1));if(k===void 0){S+=1;continue}let x=da(m,y,k);(E.textContent??"")!==x&&b.push({a:E,texto:x})}return{mudar:b,perdidas:S}}function l(s,m,y){let{mudar:p,perdidas:b}=i(s,m,y),u=0;return p.length&&o.withEdit(s,()=>u=pt(e,p)),{atualizadas:u,perdidas:b,recusadas:p.length-u}}function d(s,m,y){let p,b,u;typeof s=="string"||s===void 0?(p=o.getInstance(),b=s??"",u=m===!0):(p=s,b=typeof m=="string"?m:"",u=y===!0),p&&l(p,b,u)}function a(s){let m=o.getInstance(s);if(!m)return;let y=r(m);if(!y||y.length===0){t("O documento n\xE3o tem par\xE1grafos numerados para referenciar.");return}let p=g("input",{type:"text",id:"prefixo",placeholder:"ex.: item, par\xE1grafo, art.",autocomplete:"off"}),b=g("input",{type:"checkbox",id:"hidePrefix"}),u=g("label",{class:"spro-caixa"},b,g("span",{},"N\xE3o utilizar prefixo")),h=g("select",{id:"selectRef",multiple:"multiple",size:String(Math.min(8,Math.max(4,y.length)))},...y.map(k=>{let x=k.text.trim(),P=x.replace(/^(.{50}[^\s]*)[\s\S]*/,"$1");return g("option",{value:`${k.ref}-${k.item}`},`${k.item}. ${P}${P.length<x.length?"...":""}`)})),S=()=>b.matches(":checked")||p.value.trim()==="",E=re(e.doc,{titulo:"Inserir refer\xEAncia interna",largura:640,conteudo:ne(Q("Prefixo",{para:"prefixo"},p,u),Q("Par\xE1grafos numerados",{para:"selectRef",dica:"Selecione um ou mais (Ctrl ou Shift para v\xE1rios)."},h),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao",onclick:()=>{let{perdidas:k,recusadas:x}=l(m,p.value,S());Ne(e),!x&&t(k?`Refer\xEAncias atualizadas. ${k} apontam para par\xE1grafos que n\xE3o existem mais.`:"Refer\xEAncias atualizadas com sucesso")}},"Atualizar refer\xEAncias"),g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let k=y.filter(x=>[...h.querySelectorAll("option")].some(P=>P.value===`${x.ref}-${x.item}`&&P.selected));if(!k.length){t("Selecione ao menos um par\xE1grafo numerado.");return}c(m,k,p.value,S())&&E.fechar()}},"Inserir")))})}function c(s,m,y,p){if(o.somenteLeitura(s))return o.recusarEscrita(),!1;let b=m.filter(E=>E.el.isConnected);if(!b.length)return t("Os par\xE1grafos escolhidos n\xE3o existem mais no documento."),!1;let u=b.map(E=>`<a href="#${ae(E.nome)}" class="ancoraSei refInternaPro anchorRefInternaPro" contenteditable="false">${ae(da(y,p,E.item))}</a>`),h=u.length>1?`${u.slice(0,-1).join(", ")} e ${u.at(-1)}`:u[0]??"",S=!1;return o.withEdit(s,()=>{let{mudar:E}=i(s,y,p);E.length&&pt(e,E);for(let k of b)if(!k.ancorado&&!Co(e,s,k.el,k.nome,tl))return;o.insertHtml(s,` ${h} `),S=!0}),Ne(e),S}return{getRefInterna:a,updateRefsInternas:d,getNiveisParagrafos:r,clickScroolToRef:()=>Ne(e)}},iniciar(e){Ne(e)}};var rl={fundo:"#F0F8FF",texto:"#0000FF",tag:"u"},nl={fundo:"#FFF0F5",texto:"#FF0000",tag:"s"},eo=e=>e==="add"?rl:nl,al="position:fixed;z-index:2147483000;padding:10px;background:#fff;border:1px solid #ccc;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,.2);text-align:left;",il=new Set(["Shift","Meta","Control","Alt","AltGraph","CapsLock","NumLock","ScrollLock","Escape","ContextMenu","Dead","Unidentified","Process","Home","End","PageUp","PageDown","Insert"]),sl="Nenhuma revis\xE3o identificada neste documento.",ll="Revis\xF5es realizadas com sucesso",cl="No editor do SEI 5, o rastreio autom\xE1tico de altera\xE7\xF5es ao digitar ainda n\xE3o est\xE1 dispon\xEDvel. Selecione um trecho antes de digitar para registrar a revis\xE3o, ou use o gerenciador de revis\xF5es.";function Et(){let e=new Date,o=t=>String(t).padStart(2,"0");return`${o(e.getDate())}/${o(e.getMonth()+1)}/${e.getFullYear()} ${o(e.getHours())}:${o(e.getMinutes())}`}function To(e){let o=e.parentNode;o&&(o.insertBefore(e.ownerDocument.createTextNode(e.textContent??""),e),o.removeChild(e))}function pa(e){let o=e.previousElementSibling;o?.classList?.contains("reviewSP")&&o.parentNode?.removeChild(o)}function We(e){e.parentNode?.removeChild(e)}function dl(e,o){for(let i of[...e.querySelectorAll(".reviewDisplayPro")])We(i);let t=o.mode;if(t==="acceptAll"||t==="rejectAll"){for(let i of[...e.querySelectorAll(".reviewSeiPro")]){let l=i.getAttribute("data-review");l==="add"?(pa(i),t==="acceptAll"?To(i):We(i)):l==="delete"&&(t==="acceptAll"?We(i):To(i))}return}if(t!=="accept"&&t!=="reject")return;let r=[...e.querySelectorAll("span[data-id-review]")].find(i=>i.getAttribute("data-id-review")===String(o.idReview));if(!r)return;let n=(r.getAttribute("data-review")??o.type)==="add";n&&pa(r),t==="accept"?n?To(r):We(r):n?We(r):To(r)}var ul=new Set(["P","SPAN","B","I","U","S","STRONG","EM","BR","SUB","SUP","DEL","INS"]),pl=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","LINK","META","BASE","FORM","SVG","MATH","TEMPLATE","NOSCRIPT"]),ml=new Set(["class","style"]);function gl(e){for(let o of[...e.querySelectorAll(".reviewDisplayPro")])We(o);for(let o of[...e.querySelectorAll("*")]){if(!o.parentNode)continue;let t=o.tagName.toUpperCase();pl.has(t)?We(o):ul.has(t)||o.replaceWith(...o.childNodes)}for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes]){let r=t.name.toLowerCase(),n=r==="style"&&/url\s*\(|expression|javascript:|@import/i.test(t.value);(!ml.has(r)||n)&&o.removeAttribute(t.name)}}var ma=new WeakMap,fl=e=>{let o=ma.get(e);if(o)return o;let t={balao:null,gerenciador:null,instrumentados:new WeakSet,avisouCk5:!1,mousedownLigado:!1};return ma.set(e,t),t};function ga(e){let o=e.adaptador,t=fl(e),r=e.win,n=e.doc,i=A=>ee(n,A),l=()=>{let A=r.getOptionsPro?.("usuarioSistema");return typeof A=="string"?A:""},d=A=>new e.win.DOMParser().parseFromString(`<!doctype html><html><body>${A}</body></html>`,"text/html");function a(A,D,$){let U=A.comment??"",G=String(A.id_review),V=String(A.type),Y=eo(V),te=A.html?typeof A.html=="string"?Ee(n,A.html):A.html:null,le=(Pe,ke,Ke,Oa,Ha)=>{let Ro=g("span",{class:"action",role:"button",tabindex:"0",style:`float:right;font-size:80%;margin-left:10px;cursor:pointer;color:${ke};`,...$?{}:{"data-spro-click":"parent.removeReviewPro"},"data-readonly":String(D),"data-id-review":G,"data-mode":Pe,"data-type":V,title:Oa},he(Ha,14,n),` ${Ke}`);return $&&(Ro.addEventListener("click",()=>$.decidir(Pe,G,V,D)),Ro.addEventListener("keydown",_t=>{let Dt=_t.key;(Dt==="Enter"||Dt===" ")&&(_t.preventDefault(),$.decidir(Pe,G,V,D))})),Ro},me=U===""?D?"Nenhum coment\xE1rio":"Adicionar coment\xE1rio":U,fe=Pe=>{let ke=g("span",{style:"color:#777;font-size:90%;display:block;font-style:italic;margin:10px 0 5px 0;padding:5px;border-radius:5px;",...Pe?{"data-info":U===""?"new":"update",...$?{}:{"data-spro-click":"parent.addCommentReviewPro"}}:{}},he("nota",14,n)," ",g("span",{class:"commentReview info",style:"padding:3px;"},me));return Pe&&$&&ke.addEventListener("click",()=>$.comentar(ke)),ke},qe=l()===A.user&&!D;return g("div",{class:"reviewDisplayPro",unselectable:"on"},g("span",{contenteditable:"false"},A.text?g("span",{style:"margin:5px;display:block;"},g("span",{style:`background-color:${Y.fundo};`},g(Y.tag,{style:`color:${Y.texto};`},A.text))):null,te?g("div",{class:"textReview","data-spro-tip":"Clique para rolar at\xE9 o texto",...$?{onclick:()=>$.rolar(G)}:{"data-spro-click":"scroolToReview","data-spro-args":JSON.stringify([G])}},...te):null,g("span",{style:"color:#777;font-size:90%;margin-left:5px;"},he("pessoa",14,n),g("span",{class:"info"})," ",g("strong",{class:"title-reviewtip",title:A.user},A.user)),g("span",{style:"color:#777;font-size:80%;margin-left:10px;font-style:italic;"},he("relogio",13,n),` ${A.date}`),le("accept","#9CB639","Aceitar","Aceitar revis\xE3o","check"),le("reject","#E46E64","Rejeitar","Rejeitar revis\xE3o","cancelar"),qe?fe(!0):U===""&&!D?null:fe(!1)))}function c(A){return{date:A.getAttribute("data-date-review")??"",id_review:A.getAttribute("data-id-review")??"",type:A.getAttribute("data-review")??"",user:A.getAttribute("data-user-review")??"",comment:A.getAttribute("data-comment")??"",text:!1}}function s(A,D){return o.somenteLeitura(A)?(o.recusarEscrita(),!1):(o.versao===4?o.withEdit(A,()=>o.transformBodyHtml(A,D)):o.transformBodyHtml(A,D),!0)}function m(A,D){let $=d(A).body;return D($),$.innerHTML}function y(A){let D=t.balao;if(D){if(!A){let $=!1;try{$=D.el.matches(":hover")}catch{$=!1}if($)return}D.el.remove(),t.balao=null}}function p(A,D){y(!0);let $=A?.closest?.("span.reviewSeiPro");if(!$)return;let U={rolar:Y=>H(Y),decidir:(Y,te,le,me)=>P({mode:Y,idReview:te,type:le,readonly:me}),comentar:Y=>S(Y)},G=a(c($),!1,U);G.setAttribute("style",al),n.body.append(G),t.balao={el:G,marca:$};let V=$.getBoundingClientRect?.();if(V){let Y=$.ownerDocument.defaultView?.frameElement?.getBoundingClientRect?.(),te=G.getBoundingClientRect?.().width??0,le=Math.max(8,Math.min(V.left+(Y?.left??0),(e.win.innerWidth||0)-te-8));G.style.left=`${le}px`,G.style.top=`${V.bottom+(Y?.top??0)+4}px`,G.style.setProperty("margin","0","important")}}function b(A){y(!1)}function u(A,D){D!==""?(A.setAttribute("data-comment",D.replace(/(\r\n|\n|\r)/gm," ")),A.setAttribute("data-date-review",Et())):A.removeAttribute("data-comment")}function h(A){let D=o.getInstance(A);if(!D)return;if(o.versao!==5){o.saveSnapshot(D);return}let $=A.getAttribute("data-id-review")??"",U=A.getAttribute("data-comment"),G=A.getAttribute("data-date-review");s(D,V=>m(V,Y=>{let te=[...Y.querySelectorAll("span[data-id-review]")].find(le=>le.getAttribute("data-id-review")===$);te&&(U!==null?(te.setAttribute("data-comment",U),G!==null&&te.setAttribute("data-date-review",G)):te.removeAttribute("data-comment"))}))}function S(A){let D=A.querySelector(".commentReview");if(!D)return;let $=o.getInstance(A);if($&&o.somenteLeitura($)){o.recusarEscrita();return}let U=(t.balao?.el.contains(A)?t.balao.marca:null)??A.closest(".reviewSeiPro");if(!U||(A.getAttribute("data-info")==="new"&&(D.textContent=""),D.setAttribute("contenteditable","true"),D.focus?.(),D.getAttribute("data-spro-edicao")))return;D.setAttribute("data-spro-edicao","sim");let G=()=>{let V=(D.textContent??"").trim();A.setAttribute("data-info",V!==""?"update":"new"),u(U,V)};D.addEventListener("keydown",V=>{if(V.key==="Enter"){V.preventDefault(),D.blur?.();return}setTimeout(G,100)}),D.addEventListener("blur",()=>{G(),h(U)})}function E(A){A&&S(A)}function k(A){let D=n.querySelector("#boxReviews");D&&(D.replaceChildren(g("div",{class:"spro-nota"},g("label",{},A))),n.querySelector("#reviewBarra")?.setAttribute("hidden",""))}function x(A,D,$){let U=D??o.getInstance(A);if(!U)return;let G=$??{mode:A?.getAttribute("data-mode")??void 0,idReview:A?.getAttribute("data-id-review")??void 0,type:A?.getAttribute("data-type")??void 0,readonly:A?.getAttribute("data-readonly")==="true"};if(y(!0),!s(U,Y=>m(Y,te=>dl(te,G))))return;if(G.mode==="acceptAll"||G.mode==="rejectAll"){if(!n.querySelector("#boxReviews"))return;k(ll);let Y=t.gerenciador;setTimeout(()=>{Y&&t.gerenciador===Y&&Y.fechar()},3e3)}else G.readonly&&Z()}function P(A){let D=o.getInstance();D&&x(null,D,A)}function N(A){let D=o.getInstance(A);D&&x(A,D)}function B(A){for(let D of o.getAllInstances()){let $=o.findInBody(D,".reviewSeiPro").find(U=>U.getAttribute("data-id-review")===A);if($)return $}return null}function H(A){let D=B(String(A));if(!D)return;let $=n.getElementById("divEditores");if(o.versao===4&&$?.scrollTo){let U=D.closest("p")??D,G=U.getBoundingClientRect?.();if(G){$.scrollTo({top:G.top+(U.ownerDocument.defaultView?.pageYOffset??0)+200,behavior:"smooth"});return}}D.scrollIntoView?.({behavior:"smooth",block:"center"})}function O(A,D,$,U=!0){let G=eo(A);return g("span",{"data-review":A,class:"reviewSeiPro","data-id-review":D,"data-date-review":Et(),"data-user-review":l(),style:`background-color:${G.fundo};`},...U?[g(G.tag,{style:`color:${G.texto};`},...$)]:$)}function F(A,D,$,U,G,V){let Y=_e(8);if($==="change"){if(o.versao===4){let Ke={"data-review":D,"data-user-review":l(),"data-date-review":Et(),"data-id-review":Y,class:"reviewSeiPro"};o.applyStyle(A,{element:"span",attributes:{...Ke,style:`background-color: ${eo(D).fundo}`}}),o.applyStyle(A,{element:eo(D).tag,attributes:{...Ke,style:`color:${eo(D).texto}`}});return}let fe=o.getSelectedHtml(A),qe=eo(D),Pe=fe?Ee(n,fe):[g(qe.tag,{style:`color:${qe.texto};`})],ke=O(D,Y,Pe,!1);o.withEdit(A,()=>o.insertHtml(A,ke.outerHTML));return}let te=O(D,Y,[n.createTextNode(U)]),le=G?'<span class="reviewSP">&nbsp;</span> ':"",me=V?`${g("p",{class:V},te).outerHTML} `:te.outerHTML+le;o.withEdit(A,()=>o.insertHtml(A,me))}function K(A,D,$,U,G){let V=o.getInstance();V&&F(V,A==="delete"?"delete":"add",D==="change"?"change":"insert",$??"",U??!1,G??!1)}let W=()=>[...n.querySelectorAll(".getReviewButton")],J=()=>W().some(A=>A.classList.contains("cke_button_on"));function M(A){let D=A,$=typeof D.getSelection=="function"?D.getSelection():null;return $&&typeof $.getRanges=="function"&&typeof D.createRange=="function"?D:null}let C=()=>e.win.CKEDITOR??{};function f(A){let D=A.getSelection()?.getRanges()??[],$=D[D.length-1];if(!$||!A.createRange)return null;let U=A.createRange();return U.setStart($.endContainer,$.endOffset),U.setEnd($.endContainer,$.endOffset),U}function v(A,D){let $=A.getSelection()?.getRanges()[0];if(!$)return null;let U=$.startContainer,G=C(),V=G.NODE_TEXT??3,Y=D==="prev"?$.startOffset-1:$.startOffset;if(U.type===V&&$.startOffset)return U.getText()[Y]??null;let te=G.dom?.walker;if(!te||!A.editable)return null;$.collapse(!0),$.setStartAt(A.editable(),G.POSITION_AFTER_START??3);let le=new te($);for(let me=le.previous();me;me=le.previous())if(me.type===V)return me.getText().slice(-1);return null}function T(A){let D=A.getSelection()?.getNative?.(),$=D?.focusNode?.parentElement??null,U=D?.anchorNode?.parentElement??null,G=[];for(let V=$;V&&(G.push(V.cloneNode(!0)),V!==U);V=V.nextElementSibling);return G}let L=A=>A?.closest("span")?.getAttribute("data-review")==="add";function w(A,D,$){let U=$.data?.keyCode,G=$.data?.domEvent?.$?.key??"",V=D.getSelection();if(!V)return;let Y=V.getStartElement()?.$??null,te=Y?.closest("span")??null,le=V.getSelectedText();if(te?.classList.contains("commentReview"))return;let me=fe=>fe===" "?"\xA0":fe;if(le===""&&U===8&&te?.getAttribute("data-review")!=="add"){o.saveSnapshot(A);let fe=f(D),qe=v(D,"prev");qe&&F(A,"delete","insert",me(qe),!1,!1),fe&&V.selectRanges([fe]),o.saveSnapshot(A)}else if(le===""&&U===46){o.saveSnapshot(A),f(D);let fe=v(D,"next");fe&&F(A,"delete","insert",me(fe),!1,!1),o.saveSnapshot(A)}else if(!_(G,$))if(le!==""){o.saveSnapshot(A);let fe=R(U,G);if(le.includes(`

`)){for(let ke of T(D))F(A,"delete","insert",ke.textContent??"",!0,ke.getAttribute("class")??!1);o.saveSnapshot(A)}else F(A,"delete","insert",le,!0,!1),F(A,"add","insert",fe,!1,!1),o.saveSnapshot(A);let Pe=(D.getSelection()?.getStartElement()?.$??null)?.closest("span")??null;if(U!==8&&U!==46&&G.length===1&&Pe?.getAttribute("data-review")==="add"){let ke=f(D);setTimeout(()=>{for(let Ke of Pe.querySelectorAll("u"))Ke.textContent=G;ke&&D.getSelection()?.selectRanges([ke])})}}else L(Y)||(o.saveSnapshot(A),F(A,"add","change","",!1,!1),o.saveSnapshot(A))}let _=(A,D)=>A===""||il.has(A)||A.startsWith("Arrow")||I(D),I=A=>{let D=A.data?.domEvent?.$;return!!(D&&(D.ctrlKey||D.metaKey)&&!D.altKey)};function R(A,D){return A===8?" ":A===46||A===32?"":D.length===1?D:""}function q(A,D){let $=D.data?.keyCode,U=D.data?.domEvent?.$?.key??"";if(_(U,D))return;let G=o.getSelectedText(A);if(G!==""){let V=R($,U);F(A,"delete","insert",G,!0,!1),V&&F(A,"add","insert",V,!1,!1);return}t.avisouCk5||(t.avisouCk5=!0,i(cl))}function z(A){let D=o.getInstance();D&&X(D,A??{})}function j(A){let D=o.getInstance(A??null);return!D||t.instrumentados.has(D)?!1:(o.versao===4?o.on(D,"key",$=>{J()&&X(D,$)}):o.on(D,"keydown",$=>{let U=$;J()&&X(D,{data:{keyCode:U.keyCode,domEvent:{$:U}}})}),t.instrumentados.add(D),!0)}function X(A,D){let $=o.versao===4?M(A):null;$?w(A,$,D):q(A,D)}function oe(A){let D=W(),$=!J();for(let U of D)U.classList.add($?"cke_button_on":"cke_button_off"),U.classList.remove($?"cke_button_off":"cke_button_on"),U.setAttribute("aria-pressed",String($));$&&j(A??null)}function se(A){let D=o.findInBody(A,".reviewSeiPro"),$=new Set,U={rolar:V=>H(V),decidir:(V,Y,te,le)=>P({mode:V,idReview:Y,type:te,readonly:le}),comentar:()=>{}},G=[];for(let V of D){let Y=V.getAttribute("data-id-review")??"";if(Y!==""&&$.has(Y))continue;$.add(Y);let te=(V.closest("p")??V).cloneNode(!0);for(let me of[te,...te.querySelectorAll(".reviewSeiPro")])me.classList.contains("reviewSeiPro")&&(me.getAttribute("data-id-review")??"")===Y&&me.classList.add("reviewHighlights");gl(te);let le=[...te.childNodes].map(me=>n.importNode(me,!0));G.push(a({...c(V),html:le},!0,U))}return G}function Z(A){let D=n.querySelector("#boxReviews");if(!D)return;y(!0);let $=o.getInstance(),U=$?se($):[],G=n.querySelector("#reviewBarra");if(U.length===0){D.replaceChildren(g("div",{class:"spro-nota"},g("label",{},A??sl))),G?.setAttribute("hidden","");return}D.replaceChildren(...U),G?.removeAttribute("hidden");let V=n.querySelector("#reviewContagem");V&&(V.textContent=U.length===1?"1 revis\xE3o no documento":`${U.length} revis\xF5es no documento`)}function de(A){if(!o.getInstance(A??null))return;t.gerenciador?.fechar();let $=te=>()=>P({mode:te}),U=g("button",{type:"button",class:"spro-botao",id:"reviewRejectAll",title:"Rejeitar todas as revis\xF5es",onclick:$("rejectAll")},"Rejeitar todas"),G=g("button",{type:"button",class:"spro-botao primario",id:"reviewAcceptAll",title:"Aceitar todas as revis\xF5es",onclick:$("acceptAll")},"Aceitar todas"),V=ne(pe("Altera\xE7\xF5es e coment\xE1rios marcados no texto. Aceitar mant\xE9m a altera\xE7\xE3o; rejeitar a desfaz. Clique no trecho para ir at\xE9 ele no documento."),g("div",{class:"spro-barra",id:"reviewBarra"},g("span",{class:"spro-nota",id:"reviewContagem"}),g("div",{style:"display:flex;gap:8px;"},U,G)),g("div",{id:"boxReviews"}));V.id="dialogReviewPro";let Y=re(n,{titulo:"Gerenciar Revis\xF5es",largura:700,conteudo:V,aoFechar:()=>{t.gerenciador===Y&&(t.gerenciador=null),y(!0)}});t.gerenciador=Y,Z()}return{globais:{setStyleReview:K,showReviewTips:p,hideReviewTips:b,scroolToReview:H,getHtmlReviewDisplayPro:(A,D)=>a(A,D??!1,null).outerHTML,addCommentReviewPro:E,removeReviewPro:N,setRemoveReviewPro:x,getBoxCtrReview:de,getDialogReview:()=>{},contentDialogReview:Z,getBoxReview:oe,initStyleReview:j,getStyleReview:z},iniciar:()=>{o.versao!==5||t.mousedownLigado||(t.mousedownLigado=!0,n.addEventListener("mousedown",A=>{let D=A.target;if(!D||t.balao?.el.contains(D))return;let $=D.closest?.("span.reviewSeiPro");$&&D.closest(".ck-editor__editable_inline")&&e.checkOpcao("revisaotexto")?p($):y(!1)},!0))}}}var fa={id:"review",globais:e=>ga(e).globais,iniciar:e=>ga(e).iniciar()};var bl='<p class="sessionBreakPro" style="counter-reset: paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 "></p>',hl="paragrafo-n1 paragrafo-n2 paragrafo-n3 paragrafo-n4 romano_maiusculo letra_minuscula item-n1 item-n2 item-n3 item-n4 ",ba={id:"session-break",globais:e=>({getSessionBreak:o=>So(e,o,bl,(t,r)=>{if(e.adaptador.versao!==5)return;let n=t,i=n.plugins?.has("GeneralHtmlSupport")?n.plugins.get("GeneralHtmlSupport"):null,l=Ie(n,r)?.previousSibling;i&&l?.name==="paragraph"&&i.setModelHtmlStyles("p",{"counter-reset":hl},l)})})};var vl="\u2588",Ae="sigiloSEI",Be="sigiloSEI_tarja",xl="https://seipro.app/pages/SIGILODOC.html",Lo=e=>e,yl=e=>String(e).replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Mo=(e,o)=>new RegExp(`\\b${yl(e)}\\b`,o),ze=(e,o,t)=>e===1?o:t,El=e=>e.match(/([a-zA-Z0-9._+-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi)??[],kl=e=>e.match(/(([0-9]{3}.[0-9]{3}.[0-9]{3}-[0-9]{2}))/gi)??[],ha=e=>[...e].sort().filter((o,t,r)=>!t||o!==r[t-1]);function kt(e){let o=e.parentNode;if(o){for(;e.firstChild;)o.insertBefore(e.firstChild,e);o.removeChild(e)}}function va(e,o){let t=Mo(o,"igm");for(let r of[...e.childNodes])if(r.nodeType===3){let n=r.nodeValue??"";if(t.lastIndex=0,!t.test(n))continue;t.lastIndex=0;let i=r.ownerDocument,l=i.createDocumentFragment(),d=0,a=t.exec(n);for(;a!==null;){if(a[0]==="")t.lastIndex++;else{a.index>d&&l.appendChild(i.createTextNode(n.slice(d,a.index)));let c=i.createElement("span");c.className=Ae,c.textContent=a[0],l.appendChild(c),d=a.index+a[0].length}a=t.exec(n)}d<n.length&&l.appendChild(i.createTextNode(n.slice(d))),r.parentNode?.insertBefore(l,r),r.parentNode?.removeChild(r)}else if(r.nodeType===1){let n=r;if(n.classList?.contains(Ae)||n.classList?.contains(Be))continue;va(n,o)}}function xa(e){let o=e?.classes;if(!o)return[];if(typeof o=="string")return o.split(/\s+/);if(Array.isArray(o))return o.slice();let t=o;if(typeof t.forEach=="function"){let r=[];return t.forEach(n=>{r.push(n)}),r}return Object.keys(o)}function Io(e){return!e||typeof e.is!="function"||!e.is("$text")?!1:xa(e.getAttribute("htmlSpan")).includes(Ae)}function wl(e){let o={...e},t=xa(e).filter(n=>n&&n!==Ae);t.length?o.classes=t:delete o.classes;let r=n=>!n||typeof n=="object"&&Object.keys(n).length===0;return r(o.classes)&&r(o.attributes)&&r(o.styles)?null:o}function Al(e){try{let o=e.document.selection,t=o.getFirstPosition();if(!t)return null;let r=t.textNode;if(Io(r)||(r=Io(t.nodeAfter)?t.nodeAfter:o.isCollapsed&&Io(t.nodeBefore)?t.nodeBefore:null),!r)return null;let n=r.getAttribute("htmlSpan"),i=JSON.stringify(n),l=c=>Io(c)&&JSON.stringify(c.getAttribute("htmlSpan"))===i,d=r,a=r;for(;l(d.previousSibling);)d=d.previousSibling;for(;l(a.nextSibling);)a=a.nextSibling;return{range:e.createRange(e.createPositionBefore(d),e.createPositionAfter(a)),valor:n}}catch{return null}}function wt(e){if(!e)return;let o=Lo(e);if(o.model||o._saidaSigiloProRegistrada)return;let t=o.dataProcessor?.htmlFilter;!t||typeof t.addRules!="function"||(o._saidaSigiloProRegistrada=!0,t.addRules({elements:{span(r){let n=r.attributes;n&&/(^|\s)sigiloSEI_tarja(\s|$)/.test(n.class??"")&&delete n["data-text"]}}},{applyToAll:!0}))}function Sl(e){if(!e)return!1;if(typeof e=="string")return/(^|\s)sigiloSEI_tarja(\s|$)/.test(e);let o=e;return typeof o.indexOf=="function"?o.indexOf(Be)!==-1:typeof o.has=="function"?o.has(Be):Object.hasOwn(e,Be)}function At(e){if(!e)return;let o=Lo(e);if(!o.model||o._saidaSigiloCK5ProRegistrada)return;let t=o.data?.downcastDispatcher;!t||typeof t.on!="function"||(o._saidaSigiloCK5ProRegistrada=!0,t.on("attribute",(r,n,i)=>{if(i?.options?.seiProInterno)return;let l=n?.attributeNewValue;if(!l||typeof l!="object"||!l.attributes||!Object.hasOwn(l.attributes,"data-text")||!Sl(l.classes))return;let d={};for(let a of Object.keys(l.attributes))a!=="data-text"&&(d[a]=l.attributes[a]);n.attributeNewValue={...l,attributes:d}},{priority:"high"}))}function Cl(e){wt(e),At(e)}function Le(e,...o){let t=e==="ok"?"check":e==="aviso"?"alerta":"nota",r=e==="ok"?"var(--spro-ok)":e==="aviso"?"var(--spro-aviso)":"var(--spro-destaque)",n=he(t,15);return n.setAttribute("style",`color:${r};vertical-align:-2px;margin-right:6px;`),g("label",{},n,...o)}var Pl=()=>g("br"),ya={id:"sigilo",globais(e){let o=e.adaptador,t=e.win,r=x=>ee(e.doc,x);function n(x,P){let N=e.doc.defaultView?.DOMParser??globalThis.DOMParser,B=new N().parseFromString(`<!doctype html><html><body>${x}</body></html>`,"text/html");return P(B.body),B.body.innerHTML}function i(x){let P=null;return o.transformBodyHtml(x,N=>(P=N,N)),P}let l=(x,P)=>typeof t.randomNumber=="function"?t.randomNumber(x,P):Math.floor(Math.random()*(P-x+1)+x);function d(x,P){if(typeof t.hasSelection=="function"&&!t.hasSelection(x))return r(P),null;let N=o.getSelectedHtml(x);return N||(r(P),null)}function a(x){let P=o.getInstance(x);if(!P)return;if(o.somenteLeitura(P)){o.recusarEscrita();return}let N=Lo(P).model;if(N){let F=Al(N);if(F){N.change(K=>{let W=wl(F.valor);W?K.setAttribute("htmlSpan",W,F.range):K.removeAttribute("htmlSpan",F.range)});return}}let B=N?null:o.getSelectionElement(P),H=B?.closest?B.closest(`span.${Ae}`):null;if(H){let F=`seiProUnmark_${Date.now()}`;try{H.setAttribute("data-seipro-unmark",F)}catch{}o.transformBodyHtml(P,K=>n(K,W=>{let J=W.querySelector(`span.${Ae}[data-seipro-unmark="${F}"]`);J&&kt(J)}));return}let O=d(P,"Selecione um texto para adicionar a marca de sigilo.");O!==null&&o.withEdit(P,()=>o.insertHtml(P,`<span class="${Ae}">${O}</span>`))}function c(x){let P=o.getInstance(x);if(!P)return;if(o.somenteLeitura(P)){o.recusarEscrita();return}let N=d(P,"Selecione um texto para tarjar.");N!==null&&(o.withEdit(P,()=>o.insertHtml(P,`<span class="${Ae}">${N}</span>`)),setTimeout(()=>h(null,"apply",!1,!1,P),0))}let s=(x,P)=>x?.querySelector(`#${P}`)??null,m=(x,...P)=>{x&&(x.replaceChildren(...P),x.removeAttribute("hidden"))},y=x=>{x&&(x.replaceChildren(),x.setAttribute("hidden",""))},p=x=>x&&typeof x.querySelector=="function"?x:null;function b(x,P){let N=p(x);if(!N)return;let B=P??o.getInstance();if(!B)return;let H=o.getBodyContainer(B),O=H?H.querySelectorAll(`p span.${Ae}`).length:0;m(s(N,"tabSigilo1_result"),O===0?Le("info",'Nenhuma marca de sigilo no documento! Adicione marcas de sigilo na aba "Localizar texto" ou adicione manualmente com o bot\xE3o de marca de sigilo da barra de ferramentas.'):Le("info",`${O} ${ze(O,"marca","marcas")} de sigilo ${ze(O,"encontrada","encontradas")} no documento!`))}function u(x){let P=x??o.getInstance();P&&o.transformBodyHtml(P,N=>n(N,B=>{let H=B.querySelectorAll(`.${Be}`).length;for(let O of B.querySelectorAll(".sigiloSEI_sigilo_mark"))O.parentNode?.removeChild(O);if(H>0){let O=B.ownerDocument.createElement("p");O.setAttribute("class","sigiloSEI_sigilo_mark"),O.setAttribute("contenteditable","false"),O.setAttribute("style","font-size: 6pt;color: #ccc;font-family: monospace;"),O.textContent=`#_contem_${H}_marcas_sigilo`,B.appendChild(O)}}))}function h(x,P,N=!1,B=!1,H){let O=H??o.getInstance();if(!O)return;let F=p(x),K=s(F,"tabSigilo1_result"),W=s(F,"tabSigilo2_result"),J=s(F,"tabSigilo3_result"),M=Lo(O).model;if(P==="replace"){let C=s(F,"inputSigiloTexto"),f=N||(F?(C?.value??"").trim():""),v;if(f!==""){let T=0;B&&F&&(T=Number.parseInt(W?.querySelector(".count")?.textContent??"0",10)||0);let L=0,w=0;if(o.transformBodyHtml(O,_=>n(_,I=>{for(let q of I.querySelectorAll("p")){for(let z of q.querySelectorAll(`span.${Ae}`))Mo(f,"igm").test(z.textContent??"")&&kt(z);va(q,f)}L=[...I.querySelectorAll("p")].map(q=>q.textContent).join(" ").match(Mo(f,"igm"))?.length??0})),M&&L>0){let _=Mo(f,"i"),I=i(O);w=L,L=0,typeof I=="string"&&n(I,R=>{for(let q of R.querySelectorAll(`p span.${Ae}`))_.test(q.textContent??"")&&L++})}if(L===0&&w>0)v=Le("aviso","Texto encontrado, mas o editor n\xE3o manteve a marca de sigilo.");else if(L>0){let _=L+T;v=Le("ok",g("span",{class:"count"},String(_)),` ${ze(_,"marca","marcas")} ${ze(_,"adicionada","adicionadas")} com sucesso!`)}else v=Le("info","Nenhum texto encontrado!")}else v=Le("info","Digite um texto para adicionar a marca de sigilo");F&&(m(W,v),y(J),b(F,O))}else if(P==="remove"){let C=0;o.transformBodyHtml(O,v=>n(v,T=>{for(let L of T.querySelectorAll(`span.${Ae}`))kt(L),C++;for(let L of T.querySelectorAll(`span.${Be}`)){let w=L.getAttribute("data-text");if(typeof w!="string"||w==="")continue;let _=Ee(T.ownerDocument,`<div>${w}</div>`)[0];for(;_?.firstChild;)L.parentNode?.insertBefore(_.firstChild,L);L.parentNode?.removeChild(L),C++}}));let f=C===0?Le("info","Nenhuma marca encontrada!"):Le("ok",`${C} ${ze(C,"marca","marcas")} ${ze(C,"removida","removidas")} com sucesso!`);F&&(m(J,f),y(W),b(F,O)),u(O)}else if(P==="apply"){Cl(O);let C=0,f=0;if(o.transformBodyHtml(O,v=>n(v,T=>{f=T.querySelectorAll(`span.${Be}`).length;for(let L of T.querySelectorAll(`span.${Ae}`))T.contains(L)&&(L.setAttribute("data-text",L.innerHTML),L.textContent=vl.repeat(l(8,15)),L.setAttribute("class",Be),C++)})),M&&C>0){let v=i(O);typeof v=="string"&&n(v,T=>{C=Math.min(C,Math.max(0,T.querySelectorAll(`span.${Be}`).length-f))})}C>0?m(K,Le("ok",`${C} ${ze(C,"marca","marcas")} ${ze(C,"tarjada","tarjadas")} com sucesso!`,Pl(),`${ze(C,"Esta marca tarjada poder\xE1 ser revertida","Estas marcas tarjadas poder\xE3o ser revertidas")} na aba "Remover marcas" somente enquanto aberto este editor de documentos.`)):F&&b(F,O),F&&(y(W),y(J)),u(O)}else if(P==="email_cpf"){F&&y(W);let f=o.getBodyContainer(O)?.textContent??"",v=ha(El(f)),L=[...ha(kl(f)),...v];if(L.length===0){F&&m(W,Le("info","Nenhum dado pessoal (e-mail ou CPF) encontrado!"));return}for(let w of L)h(F,"replace",w,!0,O)}}function S(x){let P=x??o.getInstance();if(!P)return;let N=o.getSelectedText(P)||"",B=g("input",{type:"text",id:"inputSigiloTexto",value:N,placeholder:"Texto a marcar",autocomplete:"off",spellcheck:"false"}),H=(v,T,L,w=!0)=>g("button",{type:"button",id:v,class:w?"spro-botao primario":"spro-botao",onclick:L},T),O=v=>g("div",{id:v,class:"spro-nota",hidden:""}),F=g("div",{id:"dialogSigiloPro",class:"spro-form"}),K=v=>()=>h(F,v,!1,!1,P),W=ne(pe("Marque de uma vez, em todo o documento, um texto ou os dados pessoais encontrados nele."),Q("Localizar texto e adicionar marca de sigilo",{para:"inputSigiloTexto",dica:"Cada ocorr\xEAncia do texto, no documento inteiro, recebe a marca de sigilo."},g("div",{class:"spro-linha"},B,H("btnSigiloReplace","Adicionar",K("replace")))),Q("Localizar dados pessoais",{dica:"Procura e-mails e CPFs em todo o documento e adiciona a marca de sigilo a cada um."},g("div",{},H("btnSigiloEmailCpf","Localizar dados pessoais",K("email_cpf"),!1))),O("tabSigilo2_result")),J=ne(pe("A tarja cobre com blocos pretos todo o texto que est\xE1 com marca de sigilo."),Q("Aplicar tarja de sigilo no documento",{},g("div",{},H("btnSigiloApply","Aplicar tarja",K("apply")))),O("tabSigilo1_result")),M=ne(pe("Tira as marcas de sigilo e devolve o texto original das tarjas."),Q("Remover todas as marcas de sigilo do documento",{},g("div",{},H("btnSigiloRemove","Remover marcas",K("remove")))),O("tabSigilo3_result"),g("div",{id:"tabSigilo3_info",class:"spro-nota"},Le("aviso","Marcas de sigilo j\xE1 tarjadas n\xE3o poder\xE3o ser revertidas ap\xF3s salvar e abandonar este editor de documentos."))),C=ne(pe("Acesse o guia r\xE1pido sobre como ",g("a",{href:xl,target:"_blank",rel:"noopener noreferrer",class:"linkDialog"},"adicionar marca de sigilo e tarjas pretas de confidencialidade"),".")),f=we("sigilo",[["localizar","1. Localizar texto e dados pessoais"],["tarjar","2. Tarjar marcas de sigilo"],["remover","Remover marcas"],["guia","Guia r\xE1pido"]],{localizar:W,tarjar:J,remover:M,guia:C});F.append(g("div",{id:"sigiloTabs"},f.barra,g("div",{},...f.paineis))),re(e.doc,{titulo:"Gerenciar marcas de sigilo do documento",largura:720,conteudo:F}),f.selecionar("localizar"),b(F,P)}function E(x){let P=o.getInstance(x);P&&S(P)}function k(){}return{getMarkSigilo:a,getTarjaSigilo:c,getBoxSigilo:E,getDialogSigilo:k,openDialogSigilo:S,actionsMarkSigilo:h,registrarSaidaSigiloCK4Pro:wt,registrarSaidaSigiloCK5Pro:At,rodapeSigiloMark:u,htmlTabSigiloResult:b}},iniciar(e){if(e.adaptador.versao===5)At(e.adaptador.getInstance());else for(let o of e.adaptador.getAllInstances())wt(o)}};var Ea=["seiSlim","seiSlim_parent","seiSlim_view"],_o="seiSlim_editor";function ka(e,o){for(let t of e.doc.querySelectorAll(".getNewStyleButton"))t.classList.toggle("cke_button_on",o),t.classList.toggle("cke_button_off",!o)}function wa(e,o){if(o){for(let t of e.doc.head.querySelectorAll('link[data-style="seipro-fonticon"], style[data-style="seipro-fonticon"]'))t.remove();e.win.insertFontIcon?.("head"),e.doc.body.classList.add(...Ea),(e.win.localStorage?.getItem("darkModePro")||e.doc.documentElement.getAttribute("data-spro-tema")==="escuro")&&e.doc.body.classList.add("dark-mode")}else e.doc.body.classList.remove(...Ea),e.win.localStorage?.getItem("seiSlim")||e.doc.body.classList.remove("dark-mode")}var Aa={id:"style-editor",iniciar(e){e.win.addEventListener("storage",o=>{let t=o;if(t.key!==_o)return;let r=!!t.newValue;ka(e,r),wa(e,r)})},globais(e){function o(t){t==="set"?e.win.localStorage.setItem(_o,"true"):e.win.localStorage.removeItem(_o),wa(e,t==="set")}return{getBoxStyleEditor(t){let r=!e.win.localStorage.getItem(_o);ka(e,r),o(r?"set":"remove")},updateStyleEditor:o}}};var Tl="seipro-bookmark",Sa="bookmark-",Il=e=>e.replace(/^\./,""),Ca={id:"sumario",globais(e){let o=e.adaptador,t=a=>ee(e.doc,a);function r(a){let c=new Set;for(let s of o.findInBody(a,"p")){let m=(s.getAttribute("class")??"").trim().split(/\s+/)[0];m&&c.add(m)}return[...c]}function n(a,c,s){let m=a.map(y=>g("option",{value:`.${y}`,...y===s?{selected:"selected"}:{}},y));return c?[g("option",{value:""},"(nenhum)"),...m]:m}function i(a,c,s){let m=e.doc.querySelector(`select#${c}`);m&&m.replaceChildren(...s.map(([y,p])=>g("option",{value:p},y)))}function l(a,c,s){let m=s??o.getInstance();if(!m)return!1;let y=new Set(c.map(Il).filter(Boolean));if(!y.size)return!1;if(o.somenteLeitura(m))return o.recusarEscrita(),!1;let p=o.findInBody(m,"p").filter(h=>(h.textContent??"").trim()!==""&&[...h.classList].some(S=>y.has(S)));if(!p.length)return t("Nenhum par\xE1grafo do documento tem os estilos escolhidos."),!1;let b='<p class="Texto_Alinhado_Esquerda"><strong>SUM\xC1RIO</strong></p>',u=0;return o.withEdit(m,()=>{for(let S of p){let E=Po(S,Sa,o.versao===5)??`${Sa}${_e(16)}`;Co(e,m,S,E,Tl)&&(b+=`<p class="Texto_Alinhado_Esquerda"><a href="#${ae(E)}">${ae((S.textContent??"").trim())}</a></p>`,u+=1)}if(!u)return;let h=o.versao===5?o.getSelectionParagraph(m):null;h?o.insertHtmlBefore(m,h,b):o.insertHtml(m,b)}),u?!0:(t("N\xE3o foi poss\xEDvel criar o sum\xE1rio: nenhum t\xEDtulo aceitou a \xE2ncora."),!1)}function d(a,c){let s=c??o.getInstance();if(!s)return;let m=r(s);if(!m.length){t("O documento n\xE3o tem par\xE1grafos com estilo para montar o sum\xE1rio.");return}let y=(S,E,k)=>g("select",{id:S},...n(m,E,k)),p=y("listStyle1",!1,"Item_Nivel1"),b=y("listStyle2",!0,"Item_Nivel2"),u=y("listStyle3",!0,"Item_Nivel3"),h=re(e.doc,{titulo:"Inserir sum\xE1rio",conteudo:Fe(Se("Estilo do T\xEDtulo 1",p,{dica:"Obrigat\xF3rio. Cada par\xE1grafo com este estilo vira um item do sum\xE1rio."}),Se("Estilo do T\xEDtulo 2",b,{opcional:!0}),Se("Estilo do T\xEDtulo 3",u,{opcional:!0}),g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let S=[p.value,b.value,u.value].filter(E=>E!=="");if(!S.length){t("Escolha o estilo do T\xEDtulo 1.");return}l(null,[...new Set(S)],s)&&h.fechar()}},"Inserir")))});p.focus({preventScroll:!0})}return{getSumarioDocumento(a){let c=o.getInstance(a);c&&d(null,c)},getListStylesDocumento(a,c){let s=c??o.getInstance();return s?n(r(s),!1):[]},updateSelectDialog:(a,c)=>i(null,a,c),getDialogSumarioDocumento:a=>d(null,a),getDialogSumarioDocumento_:()=>d(null),insertSumarioDocumento:(a,c)=>l(null,a,c)}}};var oo={color1:{light:"#dddddd",dark:"#646464"},color2:{light:"#e2daf1",dark:"#7b54c0"},color3:{light:"#eed7e9",dark:"#b1489c"},color4:{light:"#f2d7dc",dark:"#c2495e"},color5:{light:"#ecdacf",dark:"#a85723"},color6:{light:"#dfdfc8",dark:"#6e6b06"},color7:{light:"#d1e2cc",dark:"#2f7c16"},color8:{light:"#c9e4d7",dark:"#0a824a"},color9:{light:"#cae2e6",dark:"#0e7a8b"},color10:{light:"#d4def0",dark:"#3b68b9"}};function St(e,o=80){return{tableStyle1:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle2:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light};`,tr:["",`background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle3:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle4:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle5:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:"border: none;",tr:"border: none;",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle6:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:`background-color: ${e.light};`,td:"",tdPrimeira:`background-color: ${e.light}; border-left: none; border-top: none; border-bottom: none; border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle7:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle8:{table:`border-collapse:collapse; border-bottom: 1px solid ${e.dark}; border-left: none; border-right: none; border-top: none;margin-left: auto;margin-right:auto; width:${o}%;`,trCabecalho:`border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:`border-left: 1px solid ${e.dark};`,tdPrimeira:"border-right: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle9:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle10:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle11:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%; border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important`,tr:"border: none;",tdCabecalho:`background-color: ${e.dark};`,td:`background-color: ${e.light}; border-bottom: 1px solid #fff; border-right: 1px solid #fff`,tdPrimeira:`color: #fff;background-color: ${e.dark}; border: 1px solid ${e.dark}; border-bottom: 1px solid #fff !important;`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle12:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:`background-color: ${e.light}; border-bottom: 3px solid ${e.dark};`,tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle13:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto ;width:${o}%; border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:"border: none;",tdCabecalho:"",td:`border: 1px solid ${e.dark};`,tdPrimeira:`border-left: none;border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle14:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle15:{table:`border-collapse:collapse;margin-left:auto;margin-right:auto;width:${o}%;border-left: none; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:`border-bottom: 1px solid ${e.dark};`,tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle16:{table:`border-collapse:collapse; border-color:${e.dark}; margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"color: #fff;",tr:"",tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle17:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto;width:${o}%;`,trCabecalho:"color: #fff;",tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:`background-color: ${e.dark};`,td:"border: none;",tdPrimeira:"border: none;",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle18:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto; width:${o}%;border: none;`,trCabecalho:`color: #fff; border: 1px solid ${e.dark}; border-bottom: 3px solid #fff !important`,tr:[`border: none; background-color: ${e.light};`,`color: #fff; border: none; background-color: ${e.dark};`],tdCabecalho:`background-color: ${e.dark};`,td:"border:none;",tdPrimeira:"border: none; border-right: 3px solid #fff",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle19:{table:`border-collapse:collapse; margin-left:auto; margin-right:auto;width:${o}%; border-left: none;border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark}; border-right: none;`,trCabecalho:`background-color: ${e.light}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle20:{table:`border-collapse:collapse; margin-left:auto;margin-right:auto;width:${o}%;border: none;`,trCabecalho:`background-color: ${e.light}; border-top: 1px solid ${e.dark}; border-bottom: 1px solid ${e.dark};`,tr:["border: none;",`border: none; background-color: ${e.light};`],tdCabecalho:"",td:"",tdPrimeira:`border-left: none; border-top: none;border-bottom: none;border-right: 1px solid ${e.dark};`,pCabecalho:"Texto_Centralizado",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0},tableStyle21:{table:`border-collapse:collapse; border-color:${e.dark};margin-left:auto; margin-right:auto; width:${o}%;`,trCabecalho:"",tr:"",tdCabecalho:"",td:"",tdPrimeira:"",pCabecalho:"Tabela_Texto_Alinhado_Esquerda",p:"Tabela_Texto_Alinhado_Esquerda",cabecalho:!0}}}function Do(e){let o={};for(let t of e.split(";")){let r=t.indexOf(":");if(r<=0)continue;let n=t.slice(0,r).trim(),i=t.slice(r+1).trim();n&&i&&(o[n]=i)}return o}function Ml(e,o,t){let r=[];for(let n=0;n<o;n+=1){let i=n===0,l=i?e.trCabecalho:Array.isArray(e.tr)?n%2===0?e.tr[1]:e.tr[0]:e.tr,d=Array.from({length:t},(a,c)=>({td:i?e.tdCabecalho:c===0?e.tdPrimeira:e.td,p:i?e.pCabecalho:e.p}));r.push({tr:l,celulas:d})}return{linhas:r}}var Ct=e=>Array.from(e.children).filter(o=>o.tagName==="TD"||o.tagName==="TH"),Ll=e=>Array.from(e.querySelectorAll("tr")).filter(o=>o.closest("table")===e);function Pa(e,o,t,r,n){let i=e.adaptador,l=Ll(t),d=Ml(r,l.length,Math.max(0,...l.map(a=>Ct(a).length)));if(i.versao===5){let a=o,c=a.plugins?.has("GeneralHtmlSupport")?a.plugins.get("GeneralHtmlSupport"):null,s=Ie(a,t.closest("figure")??t);if(!c||!s)return ee(e.doc,"N\xE3o foi poss\xEDvel aplicar o estilo: a tabela n\xE3o foi reconhecida pelo editor."),!1;if(Xe(e,s))return i.recusarEscrita(),!1;let m=(y,p,b)=>{let u=Object.keys(Do(p.getAttribute("style")??""));u.length&&b&&typeof c.removeModelHtmlStyles=="function"&&c.removeModelHtmlStyles(y,u,b)};return i.withEdit(o,()=>{m("table",t,s),c.setModelHtmlStyles("table",Do(r.table),s),l.forEach((y,p)=>{let b=d.linhas[p];if(!b)return;let u=Ie(a,y);m("tr",y,u),u&&c.setModelHtmlStyles("tr",Do(b.tr),u),Ct(y).forEach((h,S)=>{let E=Ie(a,h);if(E){m("td",h,E),c.setModelHtmlStyles("td",Do(b.celulas[S]?.td??""),E);for(let k of E.getChildren())k.name==="paragraph"&&a.model.change(x=>x.setAttribute("estilo",b.celulas[S]?.p,k))}})}),r.cabecalho&&a.model.change(y=>y.setAttribute("headingRows",1,s))}),!0}return i.somenteLeitura(o)?(i.recusarEscrita(),!1):(i.withEdit(o,()=>{let a=t.ownerDocument;if(t.setAttribute("style",r.table),l.forEach((c,s)=>{let m=d.linhas[s];m&&(c.setAttribute("style",m.tr),Ct(c).forEach((y,p)=>{y.setAttribute("style",m.celulas[p]?.td??"");let b=m.celulas[p]?.p??"",u=Array.from(y.querySelectorAll("p")).filter(h=>h.closest("td, th")===y);if(u.length)for(let h of u)h.setAttribute("class",b);else{let h=a.createElement("p");h.setAttribute("class",b),h.append(...Array.from(y.childNodes)),y.append(h)}}))}),r.cabecalho&&l[0]&&!t.querySelector("thead")){let c=a.createElement("thead");c.append(l[0]),t.prepend(c)}n?.aoFinalCk4?.(t)}),!0)}var Ta="color1",_l="Clique na tabela que deseja aplicar o estilo!",Pt="dark-mode-color-";function Dl(e){let o=Number.parseInt(e.slice(1,7),16);return Math.round(((o>>16&255)*299+(o>>8&255)*587+(o&255)*114)/1e3)}function Rl(e){for(let o of e.querySelectorAll("tr, td")){let t=/background-color:\s*(#[0-9a-fA-F]{6})\b/.exec(o.getAttribute("style")??"")?.[1];t&&(o.classList.remove(`${Pt}black`,`${Pt}white`),o.classList.add(`${Pt}${Dl(t)>125?"black":"white"}`))}}var Ia={id:"table-styles",globais(e){let o=e.adaptador,t=a=>o.getSelectionElement(a)?.closest("table")??null;function r(a,c){let s=a.querySelector("#addEstiloTabela");s&&c&&/^color\d+$/.test(c)&&(s.className=`spro-opcoes grade ${c}`)}function n(a,c,s,m=!0,y){let p=s??o.getInstance();if(!p||!c)return;let[b,u,h]=c,S=oo[u],E=Number(h),k=S&&Number.isFinite(E)?St(S,E)[b]:void 0,x=y?.isConnected?y:y?null:t(p);if(k){if(!x){ee(e.doc,"A tabela n\xE3o est\xE1 mais no documento.");return}Pa(e,p,x,{...k,cabecalho:m},{aoFinalCk4:Rl})}}function i(){let a=Object.keys(oo),c=Object.keys(St(oo[Ta])),s=g("div",{id:"selectColorTabela",class:"spro-opcoes",role:"radiogroup","aria-label":"Cor da tabela"},...a.map((p,b)=>g("label",{class:"spro-opcao",for:`colorStyle${b+1}`,title:`Varia\xE7\xE3o ${b+1}`},g("input",{type:"radio",name:"colorStyle","data-colorid":p,id:`colorStyle${b+1}`,value:`colorStyle${b+1}`,...b===0?{checked:"checked"}:{}}),g("span",{class:"spro-amostra"},g("span",{style:`background-color: ${oo[p]?.light}`}),g("span",{style:`background-color: ${oo[p]?.dark}`}))))),m=g("div",{id:"addEstiloTabela",class:`spro-opcoes grade ${Ta}`,role:"radiogroup","aria-label":"Estilo da tabela"},...c.map((p,b)=>{let u=b+1;return g("label",{class:"spro-opcao",for:`tableStyle${u}`,title:`Estilo ${u}`},g("input",{type:"radio",name:"tableStyle",id:`tableStyle${u}`,value:`tableStyle${u}`,...b===0?{checked:"checked"}:{}}),g("a",{class:"iconSelectStyleTable",style:`background-position-y: -${u*43}px`}))})),y=g("input",{type:"number",id:"addEstiloTableWidth",max:"100",step:"5",min:"5"});return ne(Q("Cor",{},s),Q("Estilo",{},m),ce("duas",Q("Largura da tabela",{para:"addEstiloTableWidth"},ro(y,"%")),Q("Cabe\xE7alho",{},be({id:"addEstiloTableHeader",checked:"checked"},"Primeira linha como cabe\xE7alho"))))}function l(a){try{let c=m=>Number.parseFloat(m?e.win.getComputedStyle(m).width:""),s=Math.round(100*c(a)/c(a?.parentElement??null));return Number.isFinite(s)?Math.min(100,Math.max(5,s)):80}catch{return 80}}function d(a,c){let s=c??o.getInstance();if(!s)return;let m=t(s),y=i(),p=y.querySelector("#addEstiloTableWidth");p&&(p.value=String(l(m)));for(let u of y.querySelectorAll('input[name="colorStyle"]'))u.addEventListener("change",()=>r(y,u.getAttribute("data-colorid")));let b=re(e.doc,{titulo:"Inserir estilo \xE0 tabela",largura:660,conteudo:g("div",{class:"spro-form"},y,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:()=>{let u=y.querySelector('input[name="tableStyle"]:checked')?.value,h=y.querySelector('input[name="colorStyle"]:checked')?.getAttribute("data-colorid"),S=y.querySelector("#addEstiloTableWidth")?.value,E=y.querySelector("#addEstiloTableHeader:checked")!==null;!u||!h||!S||(n(null,[u,h,S],s,E,m),b.fechar())}},"Aplicar")))})}return{getSyleSelectedTable(a){let c=o.getInstance(a);c&&(t(c)?d(null,c):ee(e.doc,_l))},changeColorTable(a){r(e.doc,a?.getAttribute("data-colorid")??null)},getDialogSyleTable(){},buildHtmlSyleTable:i,openDialogSyleTable:a=>d(null,a),getSyleTable(a){let c=o.getInstance(a);c&&o.withEdit(c,()=>{})},setSyleTable:(a,c)=>n(null,a,c)}}};var Ma=/^[0-9A-Za-z-]+$/,Nl="O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es!",ql=/^https?:\/\/tinyurl\.com\/[0-9A-Za-z-]+$/,La={id:"tiny-url",globais(e){let o=l=>ee(e.doc,l),t=l=>(e.fetch??e.win.fetch.bind(e.win))(l);async function r(l,d,a,c){let s=new URLSearchParams({url:l});d!==""&&s.set("alias",d);let m;try{m=await t(`https://tinyurl.com/api-create.php?${s}`)}catch{return o("Erro: n\xE3o foi poss\xEDvel gerar o link curto"),!1}if(m.status===400)return o("Erro: Nenhuma link gerado"),!1;if(m.status===422)return o("Erro: O nome personalizado j\xE1 existe. Insira outro."),!1;let y=(await m.text()).trim();if(m.status!==200||!ql.test(y))return o("Erro: Nenhuma link gerado"),!1;if(a==="setinput")return e.win.setInputTinyUrl?.(y),!0;let p=c??e.adaptador.getInstance();if(!p)return!1;let b=`<a href="${ae(y)}" class="ancoraSei" target="_blank">${ae(y)}</a>`;return e.adaptador.withEdit(p,()=>e.adaptador.insertHtml(p,b)),!0}function n(l){let d=e.adaptador.getInstance(l);if(!d)return;let a=g("input",{type:"text",id:"urlTiny",placeholder:"https://exemplo.gov.br/endereco-muito-longo",autocomplete:"off"}),c=g("input",{type:"text",id:"aliasTiny",placeholder:"ex.: relatorio-2026",autocomplete:"off"}),s=g("p",{id:"tinyResult",class:"spro-dica"}),m=String(e.win.getSelection?.()??"").trim();m!==""&&xe(m)&&(a.value=m),c.addEventListener("input",()=>{s.replaceChildren();let p=c.value;p!==""&&(Ma.test(p)?s.append(`Resultado: https://tinyurl.com/${p}`):s.append(g("span",{class:"spro-erro"},"O nome personalizado deve conter apenas letras, n\xFAmeros e travess\xF5es.")))});let y=re(e.doc,{titulo:"Gerar link curto do TinyURL",conteudo:Fe(Se("Link que deseja encurtar",a),Se("Nome personalizado",c,{opcional:!0,dica:"Letras, n\xFAmeros e travess\xF5es, com 5 caracteres ou mais."}),s,g("div",{class:"spro-dialogo-rodape"},g("button",{type:"button",class:"spro-botao primario",onclick:async()=>{let p=a.value.trim(),b=c.value.trim();if(p===""||!xe(p))return o("Digite um link v\xE1lido!");if(b!==""&&!Ma.test(b))return o(Nl);if(b!==""&&b.length<5)return o("O nome personalizado deve ter mais de 4 (quatro) caracteres");await r(p,b,"insert",d)&&y.fechar()}},"Inserir")))})}return{getTinyUrl:n,ajaxTinyUrl:(l,d,a)=>r(l,d,a)}}};var Tt=[Hr,Zn,ba,cr,sr,Gt,Rr,Aa,la,Dr,La,hn,hr,In,Ia,Ca,yr,fn,pr,an,ta,ua,Xn,na,wn,kr,un,ya,Rn,fa,cn,nt,Nn,fr,Yt,Ir];function _a(e,o,t){let r=e,n=[],i=[];for(let l of o){let d=!0;try{for(let[a,c]of Object.entries(l.globais(t))){if(r[a]!==void 0){d=!1,i.push({id:l.id,erro:new Error(`global ja definido: ${a}`)});continue}r[a]=c}}catch(a){d=!1,i.push({id:l.id,erro:a})}d&&n.push(l.id);try{r.SeiProEditorAdapter?.registerFeature?.({id:l.id})}catch{}}return{instalados:n,falhas:i}}function Da(e,o){let t=[];for(let r of e)try{r.iniciar?.(o)}catch(n){t.push({id:r.id,erro:n})}return t}var Ra=`/*\r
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
`;var Na=`/*\r
 * Kit de formul\xE1rio dos di\xE1logos do SEI Pro (editor e demais m\xF3dulos): grupo com r\xF3tulo e dica, grade responsiva,\r
 * seletor, controle deslizante, caixa, cor, bot\xE3o de texto, painel recolh\xEDvel, pr\xE9via e abas.\r
 *\r
 * Tudo usa os tokens do base.css (claro/escuro v\xEAm de l\xE1) e fica sob \`dialog.spro-dialogo\`, para vencer o CSS da\r
 * p\xE1gina do SEI e do CKEditor, que estiliza \`label\`, \`select\`, \`input\` e \`a\` de forma gen\xE9rica.\r
 */\r
\r
/* ---------- Estrutura ---------- */\r
dialog.spro-dialogo .spro-form {\r
  display: grid;\r
  gap: 16px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-grupo {\r
  display: grid;\r
  gap: 6px;\r
  min-width: 0;\r
  align-content: start;\r
}\r
dialog.spro-dialogo .spro-rotulo {\r
  display: flex;\r
  align-items: baseline;\r
  justify-content: space-between;\r
  gap: 8px;\r
  margin: 0;\r
  padding: 0;\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  line-height: 1.3;\r
  color: var(--spro-texto);\r
}\r
dialog.spro-dialogo .spro-rotulo .spro-opcional {\r
  font-weight: 400;\r
  color: var(--spro-fraco);\r
}\r
dialog.spro-dialogo .spro-valor {\r
  flex: none;\r
  padding: 1px 8px;\r
  font-size: 11.5px;\r
  font-weight: 500;\r
  font-variant-numeric: tabular-nums;\r
  color: var(--spro-suave);\r
  background: var(--spro-fundo-3);\r
  border-radius: 999px;\r
}\r
dialog.spro-dialogo .spro-dica {\r
  margin: 0;\r
  font-size: 12px;\r
  line-height: 1.45;\r
  color: var(--spro-suave);\r
}\r
dialog.spro-dialogo .spro-dica a,\r
dialog.spro-dialogo a.spro-link {\r
  color: var(--spro-destaque);\r
  text-decoration: underline;\r
  text-underline-offset: 2px;\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo .spro-dica a:hover,\r
dialog.spro-dialogo a.spro-link:hover {\r
  text-decoration-thickness: 2px;\r
}\r
dialog.spro-dialogo .spro-erro {\r
  margin: 0;\r
  font-size: 12px;\r
  line-height: 1.4;\r
  color: var(--spro-perigo);\r
}\r
dialog.spro-dialogo .spro-grade {\r
  display: grid;\r
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\r
  gap: 14px 16px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-grade.duas {\r
  grid-template-columns: repeat(2, minmax(0, 1fr));\r
}\r
dialog.spro-dialogo .spro-grade.tres {\r
  grid-template-columns: repeat(3, minmax(0, 1fr));\r
}\r
dialog.spro-dialogo .spro-grade > .spro-largo {\r
  grid-column: 1 / -1;\r
}\r
@media (max-width: 540px) {\r
  dialog.spro-dialogo .spro-grade.duas,\r
  dialog.spro-dialogo .spro-grade.tres {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
}\r
\r
/* ---------- Campos ---------- */\r
/* A p\xE1gina do SEI e o CKEditor estilizam input/select/textarea de forma gen\xE9rica (margens, preenchimento, fonte):\r
   o reset abaixo vale s\xF3 dentro do di\xE1logo e tem especificidade para venc\xEA-los. */\r
dialog.spro-dialogo :is(input, select, textarea).spro-campo {\r
  box-sizing: border-box;\r
  max-width: 100%;\r
  margin: 0 !important;\r
  padding: 6px 11px;\r
  font: inherit;\r
  font-size: 13px;\r
  line-height: 1.4;\r
  color: var(--spro-texto) !important;\r
  background-color: var(--spro-fundo) !important;\r
  background-image: none;\r
  border: 1px solid var(--spro-borda-forte) !important;\r
  border-radius: var(--spro-raio) !important;\r
  box-shadow: none;\r
}\r
dialog.spro-dialogo :is(input, select, textarea).spro-campo:hover {\r
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto)) !important;\r
}\r
dialog.spro-dialogo :is(input, select, textarea).spro-campo:focus,\r
dialog.spro-dialogo :is(input, select, textarea).spro-campo:focus-visible {\r
  border-color: var(--spro-destaque) !important;\r
  box-shadow: var(--spro-anel);\r
}\r
dialog.spro-dialogo textarea.spro-campo {\r
  padding: 8px 11px;\r
  line-height: 1.5;\r
}\r
dialog.spro-dialogo .spro-grupo > .spro-campo,\r
dialog.spro-dialogo .spro-grupo > .spro-seletor,\r
dialog.spro-dialogo textarea.spro-campo,\r
dialog.spro-dialogo input.spro-campo {\r
  width: 100%;\r
}\r
dialog.spro-dialogo input.spro-campo,\r
dialog.spro-dialogo select.spro-campo {\r
  min-height: 34px;\r
}\r
dialog.spro-dialogo textarea.spro-campo {\r
  min-height: 84px;\r
}\r
dialog.spro-dialogo input[type="number"].spro-campo {\r
  font-variant-numeric: tabular-nums;\r
}\r
dialog.spro-dialogo .spro-campo:disabled {\r
  opacity: 0.55;\r
  cursor: not-allowed;\r
}\r
dialog.spro-dialogo input[type="file"].spro-campo {\r
  padding: 3px;\r
  color: var(--spro-suave);\r
}\r
dialog.spro-dialogo input[type="file"].spro-campo::file-selector-button {\r
  margin-right: 10px;\r
  padding: 4px 11px;\r
  font: inherit;\r
  font-weight: 500;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo-3);\r
  border: 0;\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo input[type="file"].spro-campo::file-selector-button:hover {\r
  background: var(--spro-borda-forte);\r
}\r
\r
/* ---------- Seletor (select) ---------- */\r
dialog.spro-dialogo .spro-seletor {\r
  position: relative;\r
  display: block;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-seletor > select.spro-campo {\r
  width: 100%;\r
  margin: 0 !important;\r
  padding-right: 34px;\r
  appearance: none;\r
  -webkit-appearance: none;\r
  text-overflow: ellipsis;\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo .spro-seletor::after {\r
  content: "";\r
  position: absolute;\r
  top: 50%;\r
  right: 12px;\r
  width: 12px;\r
  height: 12px;\r
  margin-top: -6px;\r
  background: var(--spro-suave);\r
  pointer-events: none;\r
  -webkit-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.5 9.5l6.5 6.5 6.5-6.5'/%3E%3C/svg%3E") center / contain no-repeat;\r
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5.5 9.5l6.5 6.5 6.5-6.5'/%3E%3C/svg%3E") center / contain no-repeat;\r
}\r
dialog.spro-dialogo .spro-seletor:hover::after {\r
  background: var(--spro-texto);\r
}\r
dialog.spro-dialogo select[multiple].spro-campo {\r
  width: 100%;\r
  height: auto !important;\r
  min-height: 132px;\r
  padding: 4px;\r
  cursor: default;\r
}\r
dialog.spro-dialogo select[multiple].spro-campo option {\r
  padding: 6px 8px;\r
  border-radius: var(--spro-raio-p);\r
}\r
dialog.spro-dialogo select[multiple].spro-campo option:checked {\r
  color: var(--spro-texto);\r
  background: var(--spro-destaque-medio) linear-gradient(0deg, var(--spro-destaque-medio), var(--spro-destaque-medio));\r
}\r
\r
/* ---------- Controle deslizante ---------- */\r
dialog.spro-dialogo input.spro-intervalo {\r
  --p: 50%;\r
  box-sizing: border-box;\r
  width: 100%;\r
  height: 22px;\r
  min-height: 0;\r
  margin: 0;\r
  padding: 0;\r
  background: transparent;\r
  border: 0 !important;\r
  border-radius: 0 !important;\r
  box-shadow: none;\r
  appearance: none;\r
  -webkit-appearance: none;\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo input.spro-intervalo:focus,\r
dialog.spro-dialogo input.spro-intervalo:focus-visible {\r
  outline: none !important;\r
  box-shadow: none !important;\r
}\r
dialog.spro-dialogo input.spro-intervalo::-webkit-slider-runnable-track {\r
  height: 6px;\r
  background: linear-gradient(to right, var(--spro-destaque) var(--p), var(--spro-fundo-3) var(--p));\r
  border-radius: 999px;\r
}\r
dialog.spro-dialogo input.spro-intervalo::-webkit-slider-thumb {\r
  -webkit-appearance: none;\r
  width: 16px;\r
  height: 16px;\r
  margin-top: -5px;\r
  background: var(--spro-fundo);\r
  border: 2px solid var(--spro-destaque);\r
  border-radius: 50%;\r
  box-shadow: var(--spro-sombra-1);\r
  transition: box-shadow var(--spro-dur);\r
}\r
dialog.spro-dialogo input.spro-intervalo:hover::-webkit-slider-thumb {\r
  box-shadow: 0 0 0 4px var(--spro-destaque-suave);\r
}\r
dialog.spro-dialogo input.spro-intervalo:focus-visible::-webkit-slider-thumb {\r
  box-shadow: var(--spro-anel);\r
}\r
dialog.spro-dialogo input.spro-intervalo::-moz-range-track {\r
  height: 6px;\r
  background: var(--spro-fundo-3);\r
  border-radius: 999px;\r
}\r
dialog.spro-dialogo input.spro-intervalo::-moz-range-progress {\r
  height: 6px;\r
  background: var(--spro-destaque);\r
  border-radius: 999px;\r
}\r
dialog.spro-dialogo input.spro-intervalo::-moz-range-thumb {\r
  width: 12px;\r
  height: 12px;\r
  background: var(--spro-fundo);\r
  border: 2px solid var(--spro-destaque);\r
  border-radius: 50%;\r
}\r
\r
/* ---------- Caixa de marca\xE7\xE3o e op\xE7\xE3o ---------- */\r
dialog.spro-dialogo label.spro-caixa {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 9px;\r
  margin: 0;\r
  font-size: 13px;\r
  font-weight: 400;\r
  line-height: 1.35;\r
  color: var(--spro-texto);\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo .spro-caixa > input[type="checkbox"],\r
dialog.spro-dialogo .spro-caixa > input[type="radio"] {\r
  display: grid;\r
  flex: none;\r
  place-content: center;\r
  width: 17px;\r
  height: 17px;\r
  margin: 0;\r
  background: var(--spro-fundo) !important;\r
  border: 1.5px solid var(--spro-borda-forte) !important;\r
  border-radius: 5px !important;\r
  appearance: none;\r
  -webkit-appearance: none;\r
  cursor: pointer;\r
  transition:\r
    background var(--spro-dur),\r
    border-color var(--spro-dur),\r
    box-shadow var(--spro-dur);\r
}\r
dialog.spro-dialogo .spro-caixa > input[type="radio"] {\r
  border-radius: 50% !important;\r
}\r
dialog.spro-dialogo .spro-caixa > input:hover {\r
  border-color: var(--spro-destaque) !important;\r
}\r
dialog.spro-dialogo .spro-caixa > input:checked {\r
  background: var(--spro-destaque) !important;\r
  border-color: var(--spro-destaque) !important;\r
}\r
dialog.spro-dialogo .spro-caixa > input[type="checkbox"]:checked::after {\r
  content: "";\r
  width: 9px;\r
  height: 5px;\r
  margin-top: -1px;\r
  border-bottom: 2px solid var(--spro-destaque-texto);\r
  border-left: 2px solid var(--spro-destaque-texto);\r
  transform: rotate(-45deg);\r
}\r
dialog.spro-dialogo .spro-caixa > input[type="radio"]:checked::after {\r
  content: "";\r
  width: 7px;\r
  height: 7px;\r
  background: var(--spro-destaque-texto);\r
  border-radius: 50%;\r
}\r
dialog.spro-dialogo .spro-caixa > input:focus-visible {\r
  outline: none;\r
  box-shadow: var(--spro-anel);\r
}\r
\r
/* ---------- Cor ---------- */\r
dialog.spro-dialogo label.spro-cor {\r
  display: flex;\r
  align-items: center;\r
  gap: 10px;\r
  box-sizing: border-box;\r
  min-height: 34px;\r
  margin: 0;\r
  padding: 3px 12px 3px 4px;\r
  color: var(--spro-texto);\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda-forte);\r
  border-radius: var(--spro-raio);\r
  cursor: pointer;\r
  transition: border-color var(--spro-dur);\r
}\r
dialog.spro-dialogo label.spro-cor:hover {\r
  border-color: color-mix(in srgb, var(--spro-borda-forte) 70%, var(--spro-texto));\r
}\r
dialog.spro-dialogo label.spro-cor:focus-within {\r
  border-color: var(--spro-destaque);\r
  box-shadow: var(--spro-anel);\r
}\r
dialog.spro-dialogo .spro-cor > input[type="color"] {\r
  flex: none;\r
  width: 26px;\r
  height: 26px;\r
  padding: 0;\r
  background: none;\r
  border: 0 !important;\r
  appearance: none;\r
  -webkit-appearance: none;\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo .spro-cor > input[type="color"]::-webkit-color-swatch-wrapper {\r
  padding: 0;\r
}\r
dialog.spro-dialogo .spro-cor > input[type="color"]::-webkit-color-swatch {\r
  border: 1px solid color-mix(in srgb, var(--spro-texto) 24%, transparent);\r
  border-radius: 6px;\r
}\r
dialog.spro-dialogo .spro-cor > input[type="color"]::-moz-color-swatch {\r
  border: 1px solid color-mix(in srgb, var(--spro-texto) 24%, transparent);\r
  border-radius: 6px;\r
}\r
dialog.spro-dialogo .spro-cor-hex {\r
  font-family: var(--spro-mono);\r
  font-size: 12px;\r
  text-transform: uppercase;\r
  color: var(--spro-suave);\r
}\r
\r
/* ---------- Bot\xE3o de texto, painel recolh\xEDvel e pr\xE9via ---------- */\r
dialog.spro-dialogo .spro-botao-texto {\r
  display: inline-flex;\r
  align-items: center;\r
  gap: 5px;\r
  margin: 0;\r
  padding: 3px 4px;\r
  font: inherit;\r
  font-size: 12.5px;\r
  font-weight: 600;\r
  color: var(--spro-destaque);\r
  background: none;\r
  border: 0;\r
  border-radius: var(--spro-raio-p);\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo .spro-botao-texto:hover {\r
  background: var(--spro-destaque-suave);\r
}\r
dialog.spro-dialogo .spro-botao-texto:focus-visible {\r
  outline: none;\r
  box-shadow: var(--spro-anel);\r
}\r
dialog.spro-dialogo .spro-botao-texto .spro-icone {\r
  transition: transform var(--spro-dur) var(--spro-curva);\r
}\r
dialog.spro-dialogo .spro-botao-texto[aria-expanded="true"] .spro-icone {\r
  transform: rotate(180deg);\r
}\r
dialog.spro-dialogo .spro-barra {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-painel {\r
  display: grid;\r
  gap: 16px;\r
  padding: 14px 16px;\r
  background: var(--spro-fundo-2);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
}\r
dialog.spro-dialogo .spro-previa {\r
  display: grid;\r
  place-items: center;\r
  box-sizing: border-box;\r
  min-height: 96px;\r
  padding: 16px;\r
  overflow: auto;\r
  text-align: center;\r
  background: var(--spro-fundo-2);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
}\r
dialog.spro-dialogo .spro-previa:empty::before {\r
  content: attr(data-vazio);\r
  font-size: 12px;\r
  color: var(--spro-fraco);\r
}\r
dialog.spro-dialogo .spro-previa img {\r
  max-width: 100%;\r
  height: auto;\r
  border-radius: 4px;\r
}\r
dialog.spro-dialogo .spro-previa.xadrez {\r
  background-color: var(--spro-fundo-2);\r
  background-image:\r
    linear-gradient(45deg, var(--spro-fundo-3) 25%, transparent 25%, transparent 75%, var(--spro-fundo-3) 75%),\r
    linear-gradient(45deg, var(--spro-fundo-3) 25%, transparent 25%, transparent 75%, var(--spro-fundo-3) 75%);\r
  background-position:\r
    0 0,\r
    8px 8px;\r
  background-size: 16px 16px;\r
}\r
\r
/* ---------- Abas (no estilo do .spro-segmentado) ---------- */\r
dialog.spro-dialogo .spro-segmentado.largo {\r
  display: flex;\r
  width: 100%;\r
  box-sizing: border-box;\r
}\r
dialog.spro-dialogo .spro-segmentado.largo button {\r
  flex: 1;\r
  min-width: 0;\r
  padding: 0 8px;\r
  overflow: hidden;\r
  text-overflow: ellipsis;\r
}\r
dialog.spro-dialogo [role="tabpanel"] {\r
  display: grid;\r
  gap: 14px;\r
  min-width: 0;\r
  margin-top: 14px;\r
}\r
dialog.spro-dialogo [role="tabpanel"][hidden] {\r
  display: none;\r
}\r
\r
/* Rodap\xE9 fixo: o bot\xE3o principal fica sempre \xE0 vista, mesmo com o corpo rolando */\r
dialog.spro-dialogo .spro-dialogo-rodape .spro-botao.primario {\r
  min-width: 96px;\r
  min-height: 34px;\r
}\r
\r
/* ---------- Subt\xEDtulo de se\xE7\xE3o e aviso embutido ---------- */\r
dialog.spro-dialogo .spro-subtitulo {\r
  margin: 0;\r
  font-size: 11px;\r
  font-weight: 650;\r
  letter-spacing: 0.05em;\r
  text-transform: uppercase;\r
  color: var(--spro-fraco);\r
}\r
dialog.spro-dialogo .spro-painel > .spro-subtitulo:not(:first-child) {\r
  margin-top: 2px;\r
  padding-top: 14px;\r
  border-top: 1px solid var(--spro-borda);\r
}\r
dialog.spro-dialogo .spro-aviso-inline {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  gap: 12px;\r
  padding: 8px 8px 8px 12px;\r
  font-size: 12px;\r
  line-height: 1.4;\r
  color: var(--spro-texto);\r
  background: color-mix(in srgb, var(--spro-aviso) 12%, var(--spro-fundo));\r
  border: 1px solid color-mix(in srgb, var(--spro-aviso) 35%, var(--spro-fundo));\r
  border-radius: var(--spro-raio);\r
}\r
dialog.spro-dialogo .spro-aviso-inline .spro-botao-texto {\r
  flex: none;\r
  color: var(--spro-texto);\r
}\r
\r
/* ---------- Pr\xE9via ao lado das op\xE7\xF5es (QR): com as op\xE7\xF5es abertas, a pr\xE9via fica fixa \xE0 esquerda ---------- */\r
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] {\r
  grid-template-columns: 240px minmax(0, 1fr);\r
  align-items: start;\r
  column-gap: 18px;\r
}\r
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-aviso-inline {\r
  grid-column: 1 / -1;\r
}\r
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-previa {\r
  position: sticky;\r
  top: 0;\r
  grid-column: 1;\r
  grid-row: span 2;\r
}\r
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-barra,\r
dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-painel {\r
  grid-column: 2;\r
}\r
@media (max-width: 640px) {\r
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-previa,\r
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-barra,\r
  dialog.spro-dialogo .spro-form.spro-lateral[data-aberto] > .spro-painel {\r
    position: static;\r
    grid-column: 1;\r
    grid-row: auto;\r
  }\r
}\r
\r
/* ---------- Op\xE7\xF5es selecion\xE1veis (cart\xF5es e amostras com radio escondido) ---------- */\r
dialog.spro-dialogo .spro-opcoes {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-opcoes.grade {\r
  display: grid;\r
  grid-template-columns: repeat(var(--colunas, 7), minmax(0, 1fr));\r
}\r
@media (max-width: 720px) {\r
  dialog.spro-dialogo .spro-opcoes.grade {\r
    grid-template-columns: repeat(auto-fill, minmax(78px, 1fr));\r
  }\r
}\r
dialog.spro-dialogo label.spro-opcao {\r
  position: relative;\r
  display: grid;\r
  place-items: center;\r
  box-sizing: border-box;\r
  margin: 0;\r
  padding: 6px;\r
  background: var(--spro-fundo);\r
  border: 2px solid var(--spro-borda);\r
  border-radius: var(--spro-raio);\r
  cursor: pointer;\r
  transition:\r
    border-color var(--spro-dur),\r
    background var(--spro-dur),\r
    box-shadow var(--spro-dur);\r
}\r
dialog.spro-dialogo label.spro-opcao > input[type="radio"] {\r
  position: absolute;\r
  inset: 0;\r
  width: 100%;\r
  height: 100%;\r
  margin: 0;\r
  opacity: 0;\r
  cursor: pointer;\r
}\r
dialog.spro-dialogo label.spro-opcao:hover {\r
  border-color: var(--spro-borda-forte);\r
}\r
dialog.spro-dialogo label.spro-opcao:has(> input:checked) {\r
  background: var(--spro-destaque-suave);\r
  border-color: var(--spro-destaque);\r
}\r
dialog.spro-dialogo label.spro-opcao:has(> input:focus-visible) {\r
  box-shadow: var(--spro-anel);\r
}\r
dialog.spro-dialogo .spro-amostra {\r
  display: inline-flex;\r
  width: 36px;\r
  height: 22px;\r
  overflow: hidden;\r
  border: 1px solid color-mix(in srgb, var(--spro-texto) 16%, transparent);\r
  border-radius: 6px;\r
}\r
dialog.spro-dialogo .spro-amostra > span {\r
  flex: 1;\r
}\r
\r
/* Campo com sufixo fixo ("80 %") */\r
dialog.spro-dialogo .spro-sufixo {\r
  position: relative;\r
  display: block;\r
}\r
dialog.spro-dialogo .spro-sufixo > input.spro-campo {\r
  padding-right: 34px;\r
}\r
dialog.spro-dialogo .spro-sufixo > span {\r
  position: absolute;\r
  top: 50%;\r
  right: 12px;\r
  font-size: 12.5px;\r
  color: var(--spro-suave);\r
  transform: translateY(-50%);\r
  pointer-events: none;\r
}\r
\r
/* ---------- Pr\xE9via de texto e lista de resultados ---------- */\r
dialog.spro-dialogo .spro-previa.texto {\r
  place-items: start;\r
  min-height: 56px;\r
  font-size: 12.5px;\r
  line-height: 1.5;\r
  text-align: left;\r
  white-space: break-spaces;\r
  color: var(--spro-texto);\r
}\r
dialog.spro-dialogo .spro-resultados {\r
  max-height: 300px;\r
  overflow: auto;\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
  scrollbar-width: thin;\r
}\r
dialog.spro-dialogo .spro-resultado {\r
  display: grid;\r
  gap: 6px;\r
  padding: 10px 12px;\r
  border-bottom: 1px solid var(--spro-borda);\r
}\r
dialog.spro-dialogo .spro-resultado:last-child {\r
  border-bottom: 0;\r
}\r
dialog.spro-dialogo .spro-resultado-topo {\r
  display: flex;\r
  align-items: flex-start;\r
  justify-content: space-between;\r
  gap: 12px;\r
}\r
dialog.spro-dialogo .spro-resultado-titulo {\r
  min-width: 0;\r
  font-size: 13px;\r
  font-weight: 600;\r
  line-height: 1.4;\r
  overflow-wrap: anywhere;\r
}\r
dialog.spro-dialogo .spro-resultado-apelido {\r
  font-weight: 400;\r
  color: var(--spro-suave);\r
}\r
dialog.spro-dialogo .spro-selo {\r
  margin-left: 8px;\r
  padding: 1px 8px;\r
  font-size: 11px;\r
  font-weight: 600;\r
  color: var(--spro-suave);\r
  background: var(--spro-fundo-3);\r
  border-radius: 999px;\r
}\r
dialog.spro-dialogo .spro-ementa {\r
  margin: 0;\r
  font-size: 12.5px;\r
  line-height: 1.5;\r
  color: var(--spro-suave);\r
  overflow-wrap: anywhere;\r
  white-space: break-spaces;\r
}\r
dialog.spro-dialogo .spro-resultado.revogada .spro-ementa,\r
dialog.spro-dialogo .spro-resultado.revogada .spro-resultado-titulo > a {\r
  text-decoration: line-through;\r
  opacity: 0.7;\r
}\r
dialog.spro-dialogo .spro-resultado-aviso {\r
  margin: 8px;\r
  justify-content: center;\r
}\r
dialog.spro-dialogo .spro-ementa .spro-botao-texto {\r
  padding: 0 4px;\r
  vertical-align: baseline;\r
}\r
\r
/* ---------- Variantes de densidade e de barra ---------- */\r
dialog.spro-dialogo .spro-form.compacto {\r
  gap: 12px;\r
}\r
dialog.spro-dialogo .spro-form.compacto .spro-grade {\r
  gap: 12px 14px;\r
}\r
dialog.spro-dialogo .spro-barra.fim {\r
  justify-content: flex-end;\r
}\r
\r
/* Pr\xE9via que mostra o resultado como ele entra no documento (equa\xE7\xE3o: PNG escuro e transparente): sempre sobre papel branco */\r
dialog.spro-dialogo .spro-previa.papel {\r
  background: #fff;\r
  border-color: var(--spro-borda);\r
}\r
\r
/* O CSS escuro do estilo antigo inverte cores de checkbox/radio/color por \`filter\`: dentro do di\xE1logo as cores s\xE3o as do kit */\r
dialog.spro-dialogo :is(input, select, textarea, label.spro-opcao, label.spro-cor) {\r
  filter: none !important;\r
}\r
\r
dialog.spro-dialogo .spro-prefixo > input.spro-campo {\r
  padding-right: 11px;\r
  padding-left: 28px;\r
}\r
dialog.spro-dialogo .spro-prefixo > span {\r
  right: auto;\r
  left: 12px;\r
}\r
\r
/* ---------- Campos din\xE2micos (lista com a\xE7\xF5es) e refer\xEAncia de hashtags ---------- */\r
dialog.spro-dialogo .spro-lista-campos {\r
  display: grid;\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
  overflow: hidden;\r
}\r
dialog.spro-dialogo .spro-lista-campos:empty {\r
  padding: 16px;\r
  border-style: dashed;\r
}\r
dialog.spro-dialogo .spro-lista-campos:empty::before {\r
  content: attr(data-vazio);\r
  font-size: 12.5px;\r
  text-align: center;\r
  color: var(--spro-fraco);\r
}\r
dialog.spro-dialogo .spro-linha-campo {\r
  display: grid;\r
  grid-template-columns: minmax(90px, 30%) minmax(0, 1fr) auto;\r
  align-items: center;\r
  gap: 12px;\r
  padding: 8px 8px 8px 12px;\r
  border-bottom: 1px solid var(--spro-borda);\r
}\r
dialog.spro-dialogo .spro-linha-campo:last-child {\r
  border-bottom: 0;\r
}\r
dialog.spro-dialogo .spro-hash {\r
  font-family: var(--spro-mono);\r
  font-size: 12px;\r
  font-weight: 600;\r
  color: var(--spro-destaque);\r
  overflow-wrap: anywhere;\r
}\r
dialog.spro-dialogo .spro-linha-valor {\r
  min-width: 0;\r
  font-size: 12.5px;\r
  color: var(--spro-suave);\r
  overflow-wrap: anywhere;\r
}\r
dialog.spro-dialogo .spro-linha-acoes {\r
  display: flex;\r
  gap: 2px;\r
}\r
dialog.spro-dialogo .spro-referencia .spro-linha-campo {\r
  grid-template-columns: minmax(130px, 34%) minmax(0, 1fr);\r
  align-items: baseline;\r
  padding: 8px 12px;\r
}\r
dialog.spro-dialogo .spro-referencia .spro-linha-valor em {\r
  color: var(--spro-fraco);\r
}\r
dialog.spro-dialogo .spro-nota label,\r
dialog.spro-dialogo .spro-nota i {\r
  font-size: 12.5px;\r
  font-style: normal;\r
}\r
dialog.spro-dialogo .spro-nota label {\r
  display: block;\r
  margin: 0;\r
  line-height: 1.5;\r
  color: var(--spro-suave);\r
}\r
\r
/* ---------- Lista de marca\xE7\xE3o com filtro (documentos do processo) ---------- */\r
dialog.spro-dialogo .spro-checklist {\r
  display: grid;\r
  align-content: start;\r
  max-height: 300px;\r
  overflow: auto;\r
  background: var(--spro-fundo);\r
  border: 1px solid var(--spro-borda);\r
  border-radius: var(--spro-raio-g);\r
  scrollbar-width: thin;\r
}\r
dialog.spro-dialogo .spro-checklist:empty {\r
  display: none;\r
}\r
dialog.spro-dialogo .spro-checklist > label.spro-caixa {\r
  display: flex;\r
  padding: 9px 12px;\r
  border-bottom: 1px solid var(--spro-borda);\r
}\r
dialog.spro-dialogo .spro-checklist > label.spro-caixa[hidden] {\r
  display: none;\r
}\r
dialog.spro-dialogo .spro-checklist > label.spro-caixa:last-child {\r
  border-bottom: 0;\r
}\r
dialog.spro-dialogo .spro-checklist > label.spro-caixa:hover {\r
  background: var(--spro-destaque-suave);\r
}\r
\r
dialog.spro-dialogo .spro-dica:empty {\r
  display: none;\r
}\r
\r
/* ---------- Campo e bot\xE3o na mesma linha ---------- */\r
dialog.spro-dialogo .spro-linha {\r
  display: flex;\r
  align-items: stretch;\r
  gap: 8px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-linha > .spro-campo,\r
dialog.spro-dialogo .spro-linha > .spro-seletor {\r
  flex: 1;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-linha > .spro-botao {\r
  flex: none;\r
}\r
\r
/* ---------- Item de lista de marca\xE7\xE3o com t\xEDtulo, etiqueta e trecho ---------- */\r
dialog.spro-dialogo .spro-item-corpo {\r
  display: grid;\r
  gap: 2px;\r
  min-width: 0;\r
}\r
dialog.spro-dialogo .spro-item-corpo > b {\r
  font-size: 13px;\r
  font-weight: 650;\r
  overflow-wrap: anywhere;\r
}\r
dialog.spro-dialogo .spro-item-corpo > small,\r
dialog.spro-dialogo .spro-trecho {\r
  font-size: 12px;\r
  line-height: 1.4;\r
  color: var(--spro-suave);\r
  overflow-wrap: anywhere;\r
}\r
dialog.spro-dialogo .spro-selo.aviso {\r
  margin-left: 0;\r
  color: var(--spro-aviso);\r
  background: color-mix(in srgb, var(--spro-aviso) 14%, var(--spro-fundo));\r
}\r
\r
/* ---------- Cart\xF5es de revis\xE3o (o mesmo markup do bal\xE3o do editor), dentro do di\xE1logo ---------- */\r
dialog.spro-dialogo .reviewDisplayPro {\r
  position: static !important;\r
  inset: auto !important;\r
  display: block !important;\r
  max-width: 100% !important;\r
  margin: 0 !important;\r
  padding: 12px 14px !important;\r
  font-size: 13px;\r
  line-height: 1.5;\r
  color: var(--spro-texto);\r
  white-space: normal;\r
  background: var(--spro-fundo) !important;\r
  border: 1px solid var(--spro-borda) !important;\r
  border-radius: var(--spro-raio-g) !important;\r
}\r
dialog.spro-dialogo #boxReviews {\r
  max-height: 420px;\r
  overflow: auto;\r
  scrollbar-width: thin;\r
}\r
\r
/* ---------- Zona de soltar arquivos e pr\xE9via de v\xE1rias imagens ---------- */\r
dialog.spro-dialogo .spro-zona {\r
  display: grid;\r
  gap: 4px;\r
  place-items: center;\r
  padding: 22px 14px;\r
  font-size: 13px;\r
  text-align: center;\r
  color: var(--spro-suave);\r
  background: var(--spro-fundo-2);\r
  border: 1.5px dashed var(--spro-borda-forte);\r
  border-radius: var(--spro-raio-g);\r
  cursor: pointer;\r
  transition:\r
    border-color var(--spro-dur),\r
    background var(--spro-dur);\r
}\r
dialog.spro-dialogo .spro-zona:hover {\r
  background: var(--spro-destaque-suave);\r
  border-color: var(--spro-destaque);\r
}\r
dialog.spro-dialogo .spro-zona strong {\r
  color: var(--spro-texto);\r
}\r
dialog.spro-dialogo .spro-previa.lista {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 8px;\r
  align-content: flex-start;\r
  justify-content: center;\r
}\r
dialog.spro-dialogo .spro-previa.lista:empty {\r
  display: grid;\r
}\r
dialog.spro-dialogo .spro-previa .previewImage {\r
  float: none;\r
  max-width: 220px;\r
  max-height: 110px;\r
  margin: 0;\r
  cursor: move;\r
  border: 1px solid var(--spro-borda);\r
}\r
\r
/* ---------- Imagem de fundo: op\xE7\xF5es \xE0 esquerda, pr\xE9via da p\xE1gina \xE0 direita ---------- */\r
dialog.spro-dialogo .spro-lateral-imgbg {\r
  display: grid;\r
  grid-template-columns: minmax(0, 1fr) 320px;\r
  gap: 22px;\r
  align-items: start;\r
}\r
dialog.spro-dialogo .spro-lateral-imgbg > .spro-pagina-previa {\r
  position: sticky;\r
  top: 0;\r
}\r
dialog.spro-dialogo .spro-previa.papel {\r
  min-height: 0;\r
  overflow: auto;\r
}\r
@media (max-width: 860px) {\r
  dialog.spro-dialogo .spro-lateral-imgbg {\r
    grid-template-columns: minmax(0, 1fr);\r
  }\r
  dialog.spro-dialogo .spro-lateral-imgbg > .spro-pagina-previa {\r
    position: static;\r
  }\r
}\r
`;Qo(`${Ra}
${Na}`);var Hl=0,It=new Map;function zl(e){return e?Array.isArray(e)?e:Object.entries(e).map(([o,t])=>({text:o,click:()=>t.call(null)})):[]}function Bl(e){for(let o of[...e.querySelectorAll("script")])o.remove();for(let o of[e,...e.querySelectorAll("*")])for(let t of[...o.attributes])/^on/i.test(t.name)&&o.removeAttribute(t.name)}function Mt(e){Ve(e);for(let o of e.querySelectorAll("input.spro-intervalo"))o.getAttribute("data-spro-ligado")||(o.setAttribute("data-spro-ligado","1"),o.addEventListener("input",()=>Ve(o.parentElement??e)));for(let o of e.querySelectorAll(".spro-cor > input[type='color']"))if(!o.getAttribute("data-spro-ligado")){o.setAttribute("data-spro-ligado","1");for(let t of["input","change"])o.addEventListener(t,()=>Ve(o.parentElement??e))}for(let o of e.querySelectorAll("[data-spro-abas]")){if(o.getAttribute("data-spro-ligado"))continue;o.setAttribute("data-spro-ligado","1");let t=[...o.querySelectorAll("[role='tab'][data-aba]")],r=[...o.querySelectorAll("[data-painel]")],n=l=>{for(let d of t){let a=d.getAttribute("data-aba")===l;d.setAttribute("aria-selected",String(a)),d.setAttribute("tabindex",a?"0":"-1")}for(let d of r)d.getAttribute("data-painel")===l?d.removeAttribute("hidden"):d.setAttribute("hidden","")};t.forEach((l,d)=>{l.addEventListener("click",()=>n(l.getAttribute("data-aba")??"")),l.addEventListener("keydown",a=>{let c=a.key,s=c==="ArrowRight"?1:c==="ArrowLeft"?-1:0,m=t[(d+s+t.length)%t.length];!s||!m||(a.preventDefault(),n(m.getAttribute("data-aba")??""),m.focus())})});let i=t.find(l=>l.getAttribute("aria-selected")==="true")??t[0];i&&n(i.getAttribute("data-aba")??"")}}function qa(e,o,t){let r=t.id??`seiProDialog_${++Hl}`;It.get(r)?.fechar();let n=g("div",{id:r,class:"spro-form spro-legado"}),i=new e.DOMParser().parseFromString(`<!doctype html><html><body>${t.html??""}</body></html>`,"text/html");Bl(i.body),n.append(...[...i.body.childNodes].map(p=>o.importNode(p,!0)));let l=e.jQuery??e.$,d=l?l(n):n,a=()=>y.fechar();d.dialog=p=>((p==="close"||p==="destroy")&&a(),d);let c=zl(t.buttons),s=c.length?g("div",{class:"spro-dialogo-rodape"},...c.map(p=>g("button",{type:"button",class:p.primary?"spro-botao primario":"spro-botao",onclick:()=>p.click?.call(n,d)},p.text??""))):null,m=typeof t.width=="number"?t.width:void 0,y=re(o,{titulo:t.title??"",...m?{largura:m}:{},conteudo:g("div",{},n,s),aoFechar:()=>{It.delete(r),t.onClose?.()}});return It.set(r,y),Mt(n),t.onOpen?.(d),d}var $a="__seiProEditorTs",Lt=window;if(!Lt[$a]){Lt[$a]=!0,Lt.SeiProUi={abrirHtml:t=>qa(window,document,t),ligar:Mt};let e=$t(window);e.aoRecusarEscrita(()=>ee(document,"Esta se\xE7\xE3o do documento \xE9 somente leitura."));let o={adaptador:e,doc:document,win:window,base:document.currentScript?.getAttribute(Ot)??"",checkOpcao:t=>jt(t),verifyOpcao:t=>Qt(t)};for(let t of _a(window,Tt,o).falhas)console.warn(`[SEIPro] recurso ${t.id} nao instalado:`,t.erro);e.waitReady(2e4).then(()=>{for(let t of Da(Tt,o))console.warn(`[SEIPro] recurso ${t.id} falhou ao iniciar:`,t.erro)}).catch(t=>console.warn("[SEIPro] editor nao detectado:",t))}})();
