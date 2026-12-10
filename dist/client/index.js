/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var gn=Object.defineProperty;var Lr=Object.getOwnPropertyDescriptor;var Sr=Object.getOwnPropertyNames;var Mr=Object.prototype.hasOwnProperty;var Nr=(t,r)=>{for(var i in r)gn(t,i,{get:r[i],enumerable:!0})},Tr=(t,r,i,a)=>{if(r&&typeof r=="object"||typeof r=="function")for(let e of Sr(r))!Mr.call(t,e)&&e!==i&&gn(t,e,{get:()=>r[e],enumerable:!(a=Lr(r,e))||a.enumerable});return t};var Rr=t=>Tr(gn({},"__esModule",{value:!0}),t);var ga={};Nr(ga,{plugin:()=>ha});module.exports=Rr(ga);var Rn=require("react");var Ft=require("react");function Dn(t){let r=n=>t.locale.subscribe(n),i=()=>t.locale.getSnapshot();function a(n="auto"){let l=(0,Ft.useSyncExternalStore)(r,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(n==="auto"?s:n).toLowerCase().startsWith("zh");return(0,Ft.useCallback)((m,h)=>o?m:h,[o])}function e(n="auto"){let l=(0,Ft.useSyncExternalStore)(r,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(n==="auto"?s:n).toLowerCase().startsWith("zh");return{t:(0,Ft.useCallback)((h,f)=>o?h:f,[o]),locale:o?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function In(t,r,i=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let a=i-t;if(a<0)return r("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return r("\u521A\u521A","just now");if(e<60)return r(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return r(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let l=Math.floor(n/24);return l===1?r("\u6628\u5929","yesterday"):l<30?r(`${l} \u5929\u524D`,`${l}d ago`):Pr(t)}function Pr(t){if(!t||!Number.isFinite(t))return"\u2014";let r=new Date(t),i=a=>String(a).padStart(2,"0");return`${r.getFullYear()}-${i(r.getMonth()+1)}-${i(r.getDate())}`}function Ct(t,r="zh"){if(!t||!Number.isFinite(t))return"\u2014";let i=new Date(t);try{return i.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function _t(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var ee=require("react");var Dr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,Ir=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Ar={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function An(t){let r=t.toLowerCase(),i=r.split("/").pop()??r;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function En(t){let r=t.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function Er(t){let r=t.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let l=0;l<r.length;l+=1){if(/^diff --git /.test(r[l])){i=l;break}if(/^--- /.test(r[l])&&l+2<r.length&&/^\+\+\+ /.test(r[l+1])&&/^@@ /.test(r[l+2])){i=l;break}}if(i<0){let l=r.findIndex(s=>/^@@ -\d/.test(s));if(l>=0){let s=l;for(;s>0&&(/^--- /.test(r[s-1])||/^\+\+\+ /.test(r[s-1]));)s-=1;i=s}}if(i<0)return{diffText:"",commitMessage:t.trim()};let a=r.slice(0,i).join(`
`),e=r.slice(i).join(`
`),n=[];for(let l of a.split(`
`)){if(/^---\s*$/.test(l))break;n.push(l)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function zr(t){let r={},a=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let e of a){let n=Dr.exec(e.trim());if(n===null)continue;let l=n[1];if(!Ir.has(l.toLowerCase()))continue;let s=Ar[l.toLowerCase()]??l;r[s]===void 0&&(r[s]=[]),r[s].includes(n[2].trim())||r[s].push(n[2].trim())}return r}function jr(t){let r='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(r).exec(t);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(a!==null){let e=a[1],n=a[2];if(e===n)return{oldPath:e,newPath:n};let s=t.slice(11).split(" b/");return s.length>=2?(e=s[0].replace(/^a\//,""),n=s.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function zn(t){let r=(t??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=Er(r),e=zr(r);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let l=15e5,s=i.length>l,o=(s?i.slice(0,l):i).split(`
`),m=[],h,f,b=0,k=0,C=!1,R=!1,D=()=>{h!==void 0&&m.push(h),h=void 0,f=void 0},L=(P,g)=>{D();let p=g==="/dev/null"?P:g,T={oldPath:P,newPath:g,path:p,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:An(p)};return h=T,C=!1,R=!1,T};for(let P=0;P<o.length;P+=1){let g=o[P];if(g.startsWith("diff --git ")){let x=jr(g),V=x?.oldPath??"unknown",Y=x?.newPath??"unknown";L(V,Y).headerLines.push(g);continue}if(g.startsWith("--- ")&&P+1<o.length&&o[P+1].startsWith("+++ ")){let x=En(g.slice(4).split("	")[0]),V=En(o[P+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!R?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&x==="/dev/null"?h.oldPath:x,h.newPath=V,h.path=V==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:x:V,h.language=An(h.path)):L(x,V),R=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(g),h.headerLines.push(o[P+1])),P+=1;continue}if(h===void 0)if(/^@@ -\d/.test(g))L("unknown","unknown");else continue;let p=h;if(p===void 0)continue;if(g.startsWith("new file mode")){p.status="added",p.headerLines.push(g);continue}if(g.startsWith("deleted file mode")){p.status="removed",p.headerLines.push(g);continue}if(g.startsWith("rename from ")){p.status="renamed",p.oldPath=g.slice(12).trim(),p.headerLines.push(g);continue}if(g.startsWith("rename to ")){p.status="renamed",p.newPath=g.slice(10).trim(),p.path=p.newPath,p.headerLines.push(g);continue}if(g.startsWith("copy from ")){p.status="copied",p.oldPath=g.slice(10).trim(),p.headerLines.push(g);continue}if(g.startsWith("copy to ")){p.status="copied",p.newPath=g.slice(8).trim(),p.path=p.newPath,p.headerLines.push(g);continue}if(g.startsWith("GIT binary patch")||g.startsWith("Binary files ")&&g.endsWith(" differ")){p.isBinary=!0,p.status="binary",p.headerLines.push(g),C=!0;continue}if(C){p.headerLines.length<40&&p.headerLines.push(g);continue}if(g.startsWith("index ")||g.startsWith("similarity index ")||g.startsWith("dissimilarity index ")||g.startsWith("old mode ")||g.startsWith("new mode ")){p.headerLines.push(g);continue}let T=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(g);if(T!==null){f={oldStart:Number(T[1]),oldLines:T[2]===void 0?1:Number(T[2]),newStart:Number(T[3]),newLines:T[4]===void 0?1:Number(T[4]),header:T[5].trim(),lines:[]},p.hunks.push(f),b=f.oldStart,k=f.newStart;continue}if(f!==void 0){if(b>=f.oldStart+f.oldLines&&k>=f.newStart+f.newLines&&!g.startsWith("\\")){f=void 0;continue}if(g.startsWith("+")&&!g.startsWith("+++ ")){let x=g.slice(1);f.lines.push({type:"+",text:x,newNo:k}),k+=1,p.additions+=1}else if(g.startsWith("-")&&!g.startsWith("--- ")){let x=g.slice(1);f.lines.push({type:"-",text:x,oldNo:b}),b+=1,p.deletions+=1}else if(g.startsWith(" ")){let x=g.slice(1);f.lines.push({type:" ",text:x,oldNo:b,newNo:k}),b+=1,k+=1}else g.startsWith("\\")?f.lines.push({type:"\\",text:g.slice(1).trim()}):g===""&&(f.lines.push({type:" ",text:"",oldNo:b,newNo:k}),b+=1,k+=1)}}D();let q=new Map;for(let P of m){let g=q.get(P.path);if(!g){q.set(P.path,P);continue}g.hunks.push(...P.hunks),g.headerLines.push(...P.headerLines),g.additions+=P.additions,g.deletions+=P.deletions,g.isBinary||=P.isBinary}let te=[...q.values()],_=0,Q=0;for(let P of te)_+=P.additions,Q+=P.deletions,P.status==="added"&&(P.oldPath="/dev/null"),P.status==="removed"&&(P.newPath="/dev/null"),P.isBinary&&(P.language="binary");for(let P of te)P.status==="modified"&&P.hunks.length===0&&P.headerLines.some(g=>g.startsWith("rename from"))&&(P.status="renamed");return{isPatch:!0,files:te,additions:_,deletions:Q,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...s?{truncated:!0}:{}}}function jn(t){let r=t.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return t;let i=r.patch.files.map(s=>s.path);if(new Set(i).size===i.length)return t;let a=r.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let s of a.matchAll(e)){let u=s.index+s[0].length,o=a.slice(u).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(o)?.[1]?.toLowerCase()===r.id.toLowerCase()){a=a.slice(0,s.index);break}}let n=zn(a);if(!n.isPatch)return t;let l={files:n.files.map(s=>s.path),additions:n.additions,deletions:n.deletions};return{...t,summary:{...t.summary,...l},mail:{...r,...l,bodyText:a,patch:n}}}var Tt=class extends Error{code;detail;constructor(r,i="lore-lens/error",a){super(r),this.name="ApiError",this.code=i,this.detail=a}};async function qr(t,r){let i=await t.text(),a;try{a=JSON.parse(i)}catch{throw new Tt(`Lore Lens RPC ${r} returned HTTP ${t.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Tt(e?.message??`Lore Lens RPC ${r} failed`,e?.code??"lore-lens/rpc")}return a.value}async function me(t,r={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:r}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new Tt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return qr(a,t)}async function it(t,r){return jn(await me("mail.get",t,r))}async function Ht(t,r,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;let m=o instanceof Error?o.message:String(o);throw new Tt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!a.ok||!a.body){let o=await a.text().catch(()=>""),m=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let f=JSON.parse(o);f.error?.message&&(m=f.error.message),f.error?.code&&(h=f.error.code)}catch{o.trim()!==""&&(m=o.trim().slice(0,400))}r.onError?.({code:h,message:m});return}let e=a.body.getReader(),n=new TextDecoder,l="",s=!1,u=o=>{let m="message",h=[];for(let b of o.split(`
`)){let k=b.replace(/\r$/,"");k.startsWith("event:")?m=k.slice(6).trim():k.startsWith("data:")&&h.push(k.slice(5).trim())}if(h.length===0)return;let f;try{f=JSON.parse(h.join(`
`))}catch{f={text:h.join(`
`)}}m==="meta"?r.onMeta?.(f):m==="delta"?r.onDelta?.(typeof f.text=="string"?f.text:""):m==="done"?(s=!0,r.onDone?.(f)):m==="error"&&(s=!0,r.onError?.(f))};try{for(;;){let{done:o,value:m}=await e.read();if(o)break;l+=n.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(l))!==null;){let f=l.slice(0,h.index);l=l.slice(h.index+h[0].length),u(f)}}l+=n.decode(),l.trim()&&u(l),!s&&!i?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;r.onError?.({code:"ai/stream",message:o instanceof Error?o.message:String(o)})}finally{try{e.releaseLock()}catch{}}}function rn(t,r,i="text/plain;charset=utf-8"){let a=new Blob([r],{type:i}),e=URL.createObjectURL(a),n=document.createElement("a");n.href=e,n.download=t,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function vt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let i=document.execCommand("copy");return r.remove(),i}catch{return!1}}var Lt=require("react");var qn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var De=require("react/jsx-runtime");function O({name:t,size:r=16,filled:i=!1}){let a=qn[t];return(0,De.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,n)=>e.tag==="circle"?(0,De.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,De.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,De.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function Ye({children:t,title:r}){return(0,De.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,De.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,De.jsx)(O,{name:"right",size:15})}),t]})}function Kt({expanded:t,onClick:r,children:i}){return(0,De.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:r,children:(0,De.jsxs)("span",{className:"kp-disclosure-label",children:[(0,De.jsx)(O,{name:"right",size:13}),i]})})}function xt({open:t,children:r}){let i=(0,Lt.useRef)(null),[a,e]=(0,Lt.useState)(t);return(0,Lt.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!t,t){e(!0);return}if(!a)return;let l=n.getAnimations?.()??[];if(!l.length){e(!1);return}let s=!1;return Promise.allSettled(l.map(u=>u.finished)).then(()=>{s||e(!1)}),()=>{s=!0}},[t,a]),(0,De.jsx)("div",{ref:i,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,De.jsx)("div",{children:(t||a)&&r})})}function Le({icon:t,label:r,className:i,onClick:a,active:e,expanded:n,disabled:l,count:s,iconSize:u,type:o="button"}){return(0,De.jsxs)("button",{type:o,className:"kp-tool"+(i?" "+i:""),"aria-label":s?r+" ("+s+")":r,"data-tooltip":s?r+" ("+s+")":r,"aria-pressed":e,"aria-expanded":n,disabled:l,onClick:a,children:[(0,De.jsx)(O,{name:t,size:u,filled:t==="star"&&e}),s!==void 0&&s>0&&(0,De.jsx)("small",{"aria-hidden":"true",children:s})]})}function Qt({title:t,closeLabel:r="Close",close:i,children:a}){let e=(0,Lt.useRef)(null);return(0,Lt.useEffect)(()=>{let n=e.current;return n.showModal(),()=>n.close()},[]),(0,De.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":t,onCancel:i,onClick:n=>{n.target===e.current&&i()},children:(0,De.jsxs)("div",{children:[(0,De.jsxs)("header",{children:[(0,De.jsx)("h2",{children:t}),(0,De.jsx)(Le,{label:r,icon:"close",onClick:i})]}),a]})})}var Fr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function an({type:t,t:r,version:i}){return(0,De.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,De.jsx)(O,{name:Fr[t],size:13}),Hr(t,r),i?" v"+i:""]})}function Hr(t,r){switch(t){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var Wr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function kn(t,r,i){let a=t===void 0?void 0:Wr[t];return a!==void 0?i?i(a[0],a[1]):a[1]:r}function ke(t,r){if(t instanceof Tt){if(t.code==="lore-lens/network"){let i=t.detail??t.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):t.message}return kn(t.code,t.message,r)}return t instanceof Error?t.message:String(t)}function Br(t,r){if(!t)return;let i=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==r.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Yt(t){let r=t.kind==="topic"?t:t.summary,i=r.baseSubject||r.subject,a=Br(r.excerpt,i),e;if(t.kind==="topic"){let n=t.messages.find(l=>l.id===t.latestId);if(a&&n?.inReplyTo&&n.id!==t.rootId&&n.excerpt===r.excerpt&&(e="reply"),!a){let l=t.parts?.find(s=>!s.isCover&&s.baseSubject&&s.baseSubject!==i);l&&(a=l.baseSubject,e="part")}}return{activity:t.activity,preview:a,previewSource:e,filePath:r.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(n=>n.id),...(t.parts??[]).map(n=>n.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(n=>n.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:r.list,title:i,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:t.replyCount}}function Fn(t){return{rows:t.items.map(Yt),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function bn(t){let r=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function Hn(t,r){let i=bn(t),a=new Date(t);a.setDate(a.getDate()-1);let e=bn(a),n=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let s=new Date(l);if(!l||!Number.isFinite(s.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let u=bn(s),o=u===i?r==="zh"?"\u4ECA\u5929":"Today":u===e?r==="zh"?"\u6628\u5929":"Yesterday":u,m=n.format(s);return{heading:o,label:u===i||u===e?o+" "+m:u,full:u+" "+m,iso:s.toISOString()}}}function Gt(t,r,i){return Math.round(Math.max(r,Math.min(t,i)))}function Wn(t,r,i,a,e){let n=Math.max(0,t-30),s=t<=730||n<600+(r?0:240),u=i&&!s,o=Math.max(240,Math.min(520,n-360-(u?240:0))),m=Gt(a??t*.31,240,o),h=n-(r?0:m),f=Math.max(240,Math.min(480,h-360)),b=Gt(e??h*.32,240,f);return{inbox:m,ai:b,overlay:s,aiMax:f,inboxMax:u?Math.min(o,n-360-b):o}}var on=require("react");var Bn=require("react/jsx-runtime");function vn({label:t,size:r,min:i,max:a,reverse:e=!1,resize:n,dragging:l}){let s=(0,on.useRef)();(0,on.useEffect)(()=>()=>{s.current&&l(!1)},[l]);function u(){let o=s.current;o&&(s.current=void 0,n(o.last,!0),l(!1))}return(0,Bn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:o=>{!o.isPrimary||o.button!==0||(o.preventDefault(),o.currentTarget.focus({preventScroll:!0}),o.currentTarget.setPointerCapture(o.pointerId),s.current={id:o.pointerId,x:o.clientX,start:r,last:r},l(!0))},onPointerMove:o=>{let m=s.current;!m||m.id!==o.pointerId||(m.last=Gt(m.start+(e?-1:1)*(o.clientX-m.x),i,a),n(m.last,!1))},onPointerUp:o=>{s.current?.id===o.pointerId&&u()},onLostPointerCapture:u,onKeyDown:o=>{let m=o.shiftKey?32:12,h=e?-1:1,f;if(o.key==="Home")f=i;else if(o.key==="End")f=a;else if(o.key==="ArrowLeft")f=r-m*h;else if(o.key==="ArrowRight")f=r+m*h;else return;o.preventDefault(),n(Gt(f,i,a),!0)}})}var sn=require("react");function On(){let t,r=!1,i=0,a=!1,e=-1/0;function n(s){r=s.scrollTop<=1,i=0,t=void 0,a=!1}function l(s,u,o){if(!s||a||u.clientHeight<=0)return;let m=s<0?"newer":"older";if(t!==m&&(i=0),t=m,i=(m==="newer"?r&&u.scrollTop<=1:u.scrollTop+u.clientHeight>=u.scrollHeight-1)?i+Math.abs(s):0,!(i<o))return a=!0,m}return{beginTouch(s){n(s),e=-1/0},touch(s,u){return l(s,u,42)},wheel(s,u,o){let m=s<0?"newer":"older";return(o-e>180||t&&t!==m)&&n(u),e=o,l(s,u,24)}}}function $n(t,r,i){let a=(0,sn.useRef)(i);a.current=i,(0,sn.useEffect)(()=>{let e=t.current;if(!e)return;let n=On(),l;function s(b){if(b.ctrlKey||b.shiftKey||!b.deltaY||Math.abs(b.deltaX)>=Math.abs(b.deltaY))return;let k=b.deltaMode===1?16:b.deltaMode===2?e.clientHeight:1,C=n.wheel(b.deltaY*k,e,b.timeStamp);C&&a.current(C)}function u(b){let k=b.touches[0];l=b.touches.length===1?{id:k.identifier,x:k.clientX,y:k.clientY,lastY:k.clientY}:void 0,l&&n.beginTouch(e)}function o(b){if(!l||!b||b.identifier!==l.id)return;let k=l.lastY-b.clientY;if(l.lastY=b.clientY,Math.abs(b.clientX-l.x)>Math.abs(b.clientY-l.y))return;let C=n.touch(k,e);C&&a.current(C)}function m(b){if(b.touches.length!==1){l=void 0;return}o(b.touches[0])}function h(b){o(b.changedTouches[0]),l=void 0}function f(){l=void 0}return e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("touchstart",u,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",f),()=>{e.removeEventListener("wheel",s),e.removeEventListener("touchstart",u),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",f)}},[t,r])}function ln(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var K=require("react");var Vn="lore-lens/",$r="kernel-post/";function _e(t,r){try{let i=localStorage.getItem(Vn+t)??localStorage.getItem($r+t);return i===null?r:JSON.parse(i)??r}catch{return r}}function Ae(t,r){try{localStorage.setItem(Vn+t,JSON.stringify(r))}catch{}}function pn(t,r){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function Zt(t){let r={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return r;let i=[];for(let a of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let n=e[1],l=e[2]??e[3];if(!r[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){r[n]=l;continue}}i.push(a)}return r.text=i.join(" "),r}function cn(t){let r=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...r].filter(Boolean).join(" ").trim()}function Vr(t){let r={...t,..._e("view/"+t.id,{})};return{...r,query:r.query,readFilter:ln(r.readFilter)}}function Jt(t){return t.filter(r=>!r.builtin).map(Vr)}function Un(t,r,i=8){let a=r.trim();return a===""?t.slice(0,i):[a,...t.filter(e=>e!==a)].slice(0,i)}function Wt(t){me("ui.save",t).catch(()=>{})}function _n(t,r=ke){let[i,a]=(0,K.useState)(t.settings),[e,n]=(0,K.useState)(t.ui.selectedList||""),[l,s]=(0,K.useState)(ln(t.ui.readFilter)),[u,o]=(0,K.useState)(t.ui.searchQuery||""),[m,h]=(0,K.useState)(u),[f,b]=(0,K.useState)(t.ui.listMode||i.listMode),[k,C]=(0,K.useState)(t.ui.compact===!0),[R,D]=(0,K.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[L,q]=(0,K.useState)([]),[te]=(0,K.useState)(()=>_e("reading",void 0)),[_,Q]=(0,K.useState)(te?.row),[P,g]=(0,K.useState)(t.ui.diffMode||t.settings.diffMode),[p,T]=(0,K.useState)(Jt(t.views)),[x,V]=(0,K.useState)(t.sync),[Y,w]=(0,K.useState)({}),[I,ae]=(0,K.useState)({}),[F,j]=(0,K.useState)("list"),be=(0,K.useRef)(),pe=(0,K.useRef)(new Map),je=(0,K.useRef)(L);je.current=L;let we=(0,K.useRef)(!0),[se,N]=(0,K.useState)(0),[Z,oe]=(0,K.useState)(!1),[re,Ne]=(0,K.useState)(!1),[Ze,y]=(0,K.useState)(""),[X,ne]=(0,K.useState)(""),[ue,de]=(0,K.useState)(""),[ce,Te]=(0,K.useState)([]),[H,ie]=(0,K.useState)(!1),[Ce,ze]=(0,K.useState)(t.sync.pendingNew),[Re,st]=(0,K.useState)(t.sync.lastSyncAt),[tt,qe]=(0,K.useState)(!1),[$t,nt]=(0,K.useState)(),[ct,It]=(0,K.useState)(!1),[dt,St]=(0,K.useState)(()=>{let M=_e("search-history",[]);return Array.isArray(M)?M.filter(B=>typeof B=="string").slice(0,8):[]}),ut=(0,K.useRef)(),Vt=(0,K.useRef)(t.ui.selectedId),lt=(0,K.useRef)(),rt=(0,K.useRef)(),ft=(0,K.useRef)(),Oe=(0,K.useRef)(),$e=(0,K.useRef)(),Ke=(0,K.useRef)(!0),Ie=JSON.stringify([e,u,f,l]),Ve=(0,K.useRef)(Ie);Ve.current=Ie,(0,K.useEffect)(()=>{let M=setTimeout(()=>o(m.trim()),240);return()=>clearTimeout(M)},[m]);let Et=M=>{h(M),o(M.trim()),zt(M)};function zt(M){M.trim()!==""&&St(B=>{let G=Un(B,M);return Ae("search-history",G),G})}(0,K.useEffect)(()=>{Wt({selectedList:e,searchQuery:u,readFilter:l,listMode:f,compact:k})},[e,u,l,f,k]);let mt=(0,K.useCallback)(async(M=!1,B=!1)=>{if(M&&(ft.current||rt.current||!ut.current))return;ft.current?.abort();let G=new AbortController;ft.current=G,oe(!0),ne("");try{async function J(We,gt){let at=await me("list.query",{projection:"reader-v3",list:e,query:u,mode:f,readFilter:l,limit:i.pageSize,cursor:We,loadOlder:gt,includeNew:!1},G.signal);return"rows"in at?at:Fn(at)}let W=await J(M?ut.current:null,M);if(G.signal.aborted||Ve.current!==Ie)return;let xe=pe.current.get(Ie),Ue=[...W.rows],He=B&&xe?.rows[0],bt=new Set;for(;He&&W.cursor&&W.rows.length&&!bt.has(W.cursor);){let We=W.rows[W.rows.length-1];if(We.date<He.date||We.date===He.date&&We.key.localeCompare(He.key)>=0)break;if(bt.add(W.cursor),W=await J(W.cursor,!1),G.signal.aborted||Ve.current!==Ie)return;Ue.push(...W.rows)}let jt=xe?.rows??[],qt=B&&jt.length>0,nn=new Map((M||qt?jt:[]).map(We=>[We.key,We]));for(let We of Ue)nn.set(We.key,We);let Ut=[...nn.values()].sort((We,gt)=>gt.date-We.date||We.key.localeCompare(gt.key));if(M&&!Ue.length&&W.olderError)return j("older"),ne(W.olderError),!1;let hn=qt?xe?.cursor:W.cursor,Pn=qt?xe.more:W.hasMore&&!!hn;if(ut.current=hn,pe.current.set(Ie,{rows:Ut,cursor:hn,more:Pn}),pe.current.size>12&&pe.current.delete(pe.current.keys().next().value),q(Ut),y(Ie),Ne(Pn),ze(W.pending),we.current){we.current=!1;let We=Vt.current;if(!te?.row&&We&&!Ut.some(gt=>gt.id===We)){let gt=await me("mail.get",{id:We,fetch:!1},G.signal);if(!G.signal.aborted&&gt.mail){let at=gt.summary;Q(Cr=>Cr??{key:at.id,id:at.id,list:at.list,title:at.baseSubject,author:at.fromName,date:at.date,type:at.type,replies:0})}}else!te?.row&&!u&&l==="all"&&Q(gt=>gt??Ut.find(at=>at.id===We)??Ut[0])}return!0}catch(J){G.signal.aborted||(j(M?"older":"list"),ne(r(J)))}finally{ft.current===G&&(ft.current=void 0,oe(!1))}},[e,u,l,f,i.pageSize,i.hideBots,Ie,te,r]);(0,K.useEffect)(()=>{rt.current?.abort(),rt.current=void 0;let M=pe.current.get(Ie);q(M?.rows??[]),y(M?Ie:""),Ne(M?.more??!1),ut.current=M?.cursor,Oe.current?.abort(),Oe.current=void 0,ae({}),qe(!1),nt(void 0),It(!1)},[Ie]),(0,K.useEffect)(()=>(mt(!1,!!pe.current.get(Ie)),()=>ft.current?.abort()),[mt,se]),(0,K.useEffect)(()=>{_&&Wt({selectedId:_.id})},[_?.id]);let wt=e?[e]:i.watchedLists;async function At(M=!1){if(!u||Oe.current)return;let B=new AbortController;Oe.current=B,qe(!0),nt(void 0),ne(""),zt(u);let G={...I};try{for(let W of wt){if(B.signal.aborted)return;if(!(M&&!G[W]?.error)&&!(G[W]&&!G[W].error&&G[W].next===void 0)){nt(W);try{let xe=await me("search.remote",{query:u,lists:[W],offset:G[W]?.next??0,limit:i.pageSize},B.signal);if(B.signal.aborted)return;if(xe.error)throw new Error(xe.error);G[W]={next:xe.nextOffset}}catch(xe){if(B.signal.aborted)return;G[W]={next:G[W]?.next??0,error:r(xe)}}if(B.signal.aborted)return;ae({...G})}}if(B.signal.aborted)return;let J=wt.filter(W=>G[W]?.error);It(wt.every(W=>!!G[W]&&!G[W].error&&G[W].next===void 0)),qe(!1),Oe.current=void 0,await mt(!1,!0),J.length&&Ve.current===Ie&&(j("remote"),ne(J.map(W=>W+" \xB7 "+G[W].error).join(" | ")))}finally{Oe.current===B&&(Oe.current=void 0,Ke.current&&(qe(!1),nt(void 0)))}}let c=(0,K.useCallback)(()=>{Oe.current?.abort(),Oe.current=void 0,qe(!1),nt(void 0),It(!1)},[]),A=(0,K.useCallback)(M=>{if(lt.current)return lt.current;let B=new AbortController;$e.current=B,ie(!0);let G=M??[...new Set([...i.watchedLists,...e?[e]:[]])],J=me("sync.run",{lists:G},B.signal).then(W=>{if(B.signal.aborted)return;de(W.errors.join(" \xB7 "));let xe=G.filter(He=>W.errors.some(bt=>bt.startsWith(He+":")));Te(W.errors.length===0?[]:xe.length>0?xe:G),V(W.status),w(He=>{let bt={...He};for(let jt of G){delete bt[jt];let qt=W.errors.find(nn=>nn.startsWith(jt+":"));qt&&(bt[jt]=qt)}return bt}),st(W.status.lastSyncAt),ze(W.status.pendingNew);let Ue=JSON.parse(Ve.current)[3]==="favorite";return W.fetched&&(!je.current.length||Ue)&&!rt.current&&N(He=>He+1),W}).catch(W=>{B.signal.aborted||(de(r(W)),Te(G))}).finally(()=>{$e.current===B&&(lt.current=void 0,$e.current=void 0,Ke.current&&ie(!1))});return lt.current=J,J},[e,i.watchedLists,r]);(0,K.useEffect)(()=>{if(!i.autoSync)return;let M=!1;async function B(){lt.current&&await lt.current,M||await A()}B();let G=setInterval(()=>{document.hidden||A()},i.syncIntervalMinutes*6e4);return()=>{M=!0,clearInterval(G)}},[A,i.syncIntervalMinutes,i.autoSync]),(0,K.useEffect)(()=>(Ke.current=!0,()=>{Ke.current=!1,$e.current?.abort(),Oe.current?.abort(),rt.current?.abort()}),[]);let le=(0,K.useRef)(Promise.resolve()),fe=(0,K.useCallback)((M,B)=>(le.current=le.current.then(async()=>{let G=await me("flags.set",{id:M,kind:"favorite",value:B});if(Ke.current){D(G.flags);for(let J of pe.current.keys()){let[,W,,xe]=JSON.parse(J);(xe==="favorite"||/is:(?:starred|favorite)/.test(W))&&pe.current.delete(J)}/favorite|is:starred/.test(Ve.current)&&N(J=>J+1)}}).catch(G=>{Ke.current&&(j("flag"),be.current=()=>{fe(M,B)},ne(r(G)))}),le.current),[r]),Se=(0,K.useCallback)((M,B=!0)=>{let G=(Array.isArray(M)?M:[M]).filter(J=>J.trim()!=="");return G.length===0?Promise.resolve():(D(J=>{let W={...J.read??{}},xe=Date.now();for(let Ue of G){let He=Ue.toLowerCase();B?W[He]=xe:delete W[He]}return{...J,read:W}}),me("flags.set",{ids:G,kind:"read",value:B}).then(J=>{if(!Ke.current)return;D(J.flags);let[,W,,xe]=JSON.parse(Ve.current);if(xe!=="unread"&&/is:(?:unread|read)\b/i.test(W)){for(let Ue of pe.current.keys()){let[,He,,bt]=JSON.parse(Ue);bt!=="unread"&&/is:(?:unread|read)\b/i.test(He)&&pe.current.delete(Ue)}N(Ue=>Ue+1)}}).catch(J=>{Ke.current&&ne(r(J))}))},[r]),Qe=(0,K.useCallback)(async()=>{try{let[M,B,G,J]=JSON.parse(Ve.current),W=await me("read.markAll",{...M?{list:M}:{},query:B??"",mode:G,readFilter:J});if(!Ke.current)return;D(W.flags);for(let xe of pe.current.keys()){let[,Ue,,He]=JSON.parse(xe);(He==="unread"||/is:(?:unread|read)\b/i.test(Ue))&&pe.current.delete(xe)}(J==="unread"||/is:(?:unread|read)\b/i.test(B??""))&&N(xe=>xe+1)}catch(M){Ke.current&&ne(r(M))}},[r]),ht=(0,K.useCallback)((M,B)=>{let G=(Array.isArray(M)?M:[M]).filter(J=>J.trim()!=="");return G.length===0?Promise.resolve():(D(J=>{let W={...J.watch??{}},xe=Date.now();for(let Ue of G){let He=Ue.toLowerCase();B?W[He]=xe:delete W[He]}return{...J,watch:W}}),me("flags.set",{ids:G,kind:"watch",value:B}).then(J=>{if(!Ke.current)return;D(J.flags);let[,,,W]=JSON.parse(Ve.current);if(W==="watch"){for(let xe of pe.current.keys()){let[,,,Ue]=JSON.parse(xe);Ue==="watch"&&pe.current.delete(xe)}N(xe=>xe+1)}}).catch(J=>{Ke.current&&ne(r(J))}))},[r]),Mt=(0,K.useCallback)(M=>{pe.current.clear(),q([]),ze(M.pendingNew),V(M),N(B=>B+1)},[]);async function Nt(M=!1){if(rt.current||ft.current||Oe.current||Ve.current!==Ie)return!1;let B=new AbortController;rt.current=B;try{let G=Ce;if(M&&!G){let J=await A(e?[e]:void 0);if(!J||B.signal.aborted||Ve.current!==Ie||(G=J.status.pendingNew,!G&&!J.ok))return!1}return G&&await me("sync.applyNew",{},B.signal),B.signal.aborted||Ve.current!==Ie?!1:!!await mt(!1,!0)}catch(G){return!B.signal.aborted&&Ve.current===Ie&&(j("new"),ne(r(G))),!1}finally{rt.current===B&&(rt.current=void 0)}}function E(M){M.hideBots!==i.hideBots&&pe.current.clear(),M.diffMode!==i.diffMode&&(g(M.diffMode),Wt({diffMode:M.diffMode})),M.listMode!==i.listMode&&(b(M.listMode),Wt({listMode:M.listMode})),a(M)}return{settings:i,bookmark:te,diffMode:P,setDiffMode:g,views:p,setViews:T,status:x,scopeErrors:Y,remoteState:I,remoteLists:wt,applyQuery:Et,retry:()=>F==="remote"?At(!0):F==="new"?Nt():F==="flag"?be.current?.():mt(F==="older"),applySettings:E,scope:e,setScope:n,filter:l,setFilter:s,query:u,draft:m,setDraft:h,mode:f,setMode:b,compact:k,setCompact:C,flags:R,favorite:fe,markRead:Se,markAllRead:Qe,watch:ht,cacheCleared:Mt,rows:L,loadedKey:Ze,selected:_,setSelected:Q,load:mt,more:re,busy:Z,error:X,syncError:ue,failedLists:ce,sync:A,syncing:H,lastSync:Re,pending:Ce,showNew:Nt,searchArchive:At,cancelSearch:c,searching:tt,searchingList:$t,remoteDone:ct,searchHistory:dt,listKey:Ie}}var ye=require("react");var Ur=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function Xt(t){return Ur.map(r=>({id:r.id,scope:r.scope,text:t(r.zh,r.en),visible:!0}))}var d=require("react/jsx-runtime");function Kn({boot:t,knownLists:r=t.knownLists,box:i,t:a,close:e}){let[n,l]=(0,ye.useState)(i.settings),[s,u]=(0,ye.useState)("archives"),[o,m]=(0,ye.useState)(""),[h,f]=(0,ye.useState)(""),b=r.filter(y=>!n.watchedLists.includes(y)&&y.toLowerCase().includes(o.trim().toLowerCase())),[k,C]=(0,ye.useState)(""),[R,D]=(0,ye.useState)(!1),[L,q]=(0,ye.useState)(""),[te,_]=(0,ye.useState)(!1),[Q,P]=(0,ye.useState)(),[g,p]=(0,ye.useState)(),[T,x]=(0,ye.useState)(),[V,Y]=(0,ye.useState)(!1),[w,I]=(0,ye.useState)(()=>(i.settings.followUpPrompts??Xt(a)).map(y=>({...y}))),[ae,F]=(0,ye.useState)("mail"),[j,be]=(0,ye.useState)(""),pe={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},je=["mail","patch","discuss","series","thread","file"],we=(y,X,ne)=>(0,d.jsxs)("select",{value:JSON.stringify([y,X]),onChange:ue=>{let[de,ce]=JSON.parse(ue.target.value);ne(de,ce)},children:[(0,d.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(Q?.defaultSelection?" \xB7 "+Q.defaultSelection.model:"")}),X&&!Q?.models.some(ue=>ue.provider===y&&ue.id===X)&&(0,d.jsx)("option",{value:JSON.stringify([y,X]),children:X}),Q?.models.map(ue=>(0,d.jsxs)("option",{value:JSON.stringify([ue.provider,ue.id]),children:[ue.providerName," \xB7 ",ue.name]},ue.provider+"/"+ue.id))]});(0,ye.useEffect)(()=>{if(s!=="reading")return;let y=new AbortController;return me("models.list",{},y.signal).then(X=>{y.signal.aborted||P(X)}).catch(X=>{y.signal.aborted||C(ke(X,a))}),()=>y.abort()},[s]),(0,ye.useEffect)(()=>{if(s!=="storage")return;let y=new AbortController;return me("cache.stats",{},y.signal).then(X=>{y.signal.aborted||p(X)}).catch(X=>{y.signal.aborted||C(ke(X,a))}),()=>y.abort()},[s]);let se=(y,X)=>l(ne=>({...ne,[y]:X}));function N(){let y=j.trim();if(y==="")return;let X="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);I(ne=>[...ne,{id:X,scope:ae,text:y,visible:!0}]),be("")}function Z(y){let X=y.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(X)){C(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(X)){if(n.watchedLists.length>=20){C(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}se("watchedLists",[...n.watchedLists,X])}m(""),f(""),C("")}async function oe(){D(!0),C("");try{let y=w.map(ne=>({...ne,text:ne.text.trim()})).filter(ne=>ne.text!==""),X=await me("settings.update",{settings:{...n,followUpPrompts:y}});i.applySettings(X.settings),e()}catch(y){C(ke(y,a))}finally{D(!1)}}async function re(y){_(!0),q("");try{let X=await me("providers.probe",{providerId:y,config:n});q(X.probe.message)}catch(X){q(ke(X,a))}finally{_(!1)}}async function Ne(y){let X=y==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):y==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(X)){x(y),C("");try{let ne=await me("cache.clear",{scope:y});p(ne.cache),y!=="ai"&&i.cacheCleared(ne.sync)}catch(ne){C(ke(ne,a))}finally{x(void 0)}}}async function Ze(){Y(!0),C("");try{await me("data.open")}catch(y){C(ke(y,a))}finally{Y(!1)}}return(0,d.jsxs)(Qt,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:a("\u5173\u95ED","Close"),close:e,children:[(0,d.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["prompts",a("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([y,X])=>(0,d.jsx)("button",{"aria-pressed":s===y,onClick:()=>u(y),children:X},y))}),(0,d.jsxs)("div",{className:"kp-form",children:[s==="archives"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("div",{className:"kp-archive-picker",children:[(0,d.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,d.jsx)("input",{value:o,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:y=>{m(y.target.value),f("")},onKeyDown:y=>{y.key==="Enter"&&!y.nativeEvent.isComposing&&o.trim()&&(y.preventDefault(),Z(o))}})]}),(0,d.jsxs)("div",{className:"kp-input-pair",children:[(0,d.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!b.length,onChange:y=>f(y.target.value),children:[(0,d.jsx)("option",{value:"",disabled:!0,children:b.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),b.map(y=>(0,d.jsx)("option",{value:y,children:y},y))]}),(0,d.jsx)("button",{onClick:()=>Z(h||o),disabled:!h&&!o.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,d.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,d.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(y=>(0,d.jsxs)("li",{children:[(0,d.jsx)(O,{name:"inbox"}),(0,d.jsx)("span",{children:y}),(0,d.jsx)("button",{"data-tooltip":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+y,"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+y,onClick:()=>se("watchedLists",n.watchedLists.filter(X=>X!==y)),children:(0,d.jsx)(O,{name:"close",size:14})})]},y))}),(0,d.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,d.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:y=>se("syncIntervalMinutes",Number(y.target.value))})]}),(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.autoSync,onChange:y=>se("autoSync",y.target.checked)}),a("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),s==="reading"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,d.jsxs)("select",{value:n.locale,onChange:y=>se("locale",y.target.value),children:[(0,d.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,d.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,d.jsx)("option",{value:"en",children:"English"})]})]}),(0,d.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,d.jsxs)("select",{value:n.aiLanguage,onChange:y=>se("aiLanguage",y.target.value),children:[(0,d.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,d.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,d.jsx)("option",{value:"en",children:"English"})]})]}),(0,d.jsxs)("div",{className:"kp-settings-group",children:[(0,d.jsx)("h4",{children:a("AI \u89E3\u8BFB","AI analysis")}),(0,d.jsxs)("label",{children:[a("\u89E3\u8BFB\u6A21\u578B","Analysis model"),we(n.aiProvider,n.aiModel,(y,X)=>l(ne=>({...ne,aiProvider:y,aiModel:X})))]}),(0,d.jsxs)("label",{children:[a("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,d.jsxs)("select",{value:n.aiReasoningEffort,onChange:y=>se("aiReasoningEffort",y.target.value),children:[(0,d.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,d.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,d.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,d.jsxs)("label",{children:[a("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,d.jsxs)("select",{value:String(n.aiContextBudget),onChange:y=>se("aiContextBudget",Number(y.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(n.aiContextBudget)&&(0,d.jsxs)("option",{value:String(n.aiContextBudget),children:[Math.round(n.aiContextBudget/1e3),"k tokens"]}),(0,d.jsx)("option",{value:"8000",children:"8k tokens"}),(0,d.jsx)("option",{value:"16000",children:"16k tokens"}),(0,d.jsx)("option",{value:"24000",children:"24k tokens"}),(0,d.jsx)("option",{value:"48000",children:"48k tokens"}),(0,d.jsx)("option",{value:"80000",children:"80k tokens"}),(0,d.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,d.jsxs)("div",{className:"kp-settings-group",children:[(0,d.jsx)("h4",{children:a("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,d.jsxs)("label",{children:[a("\u7FFB\u8BD1\u6A21\u578B","Translation model"),we(n.translationProvider,n.translationModel,(y,X)=>l(ne=>({...ne,translationProvider:y,translationModel:X})))]}),(0,d.jsxs)("label",{children:[a("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,d.jsxs)("select",{value:n.translationReasoningEffort,onChange:y=>se("translationReasoningEffort",y.target.value),children:[(0,d.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,d.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,d.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]})]}),(0,d.jsxs)("div",{className:"kp-settings-group",children:[(0,d.jsx)("h4",{children:a("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,d.jsxs)("label",{children:[a("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,d.jsxs)("select",{value:n.listMode,onChange:y=>se("listMode",y.target.value),children:[(0,d.jsx)("option",{value:"topic",children:a("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,d.jsx)("option",{value:"mail",children:a("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,d.jsx)("option",{value:"patch",children:a("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,d.jsxs)("label",{children:[a("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,d.jsxs)("select",{value:n.diffMode,onChange:y=>se("diffMode",y.target.value),children:[(0,d.jsx)("option",{value:"unified",children:a("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,d.jsx)("option",{value:"split",children:a("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,d.jsxs)("label",{children:[a("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,d.jsx)("input",{type:"number",min:"20",max:"200",value:n.pageSize,onChange:y=>se("pageSize",Number(y.target.value))})]}),(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.markReadOnOpen,onChange:y=>se("markReadOnOpen",y.target.checked)}),a("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:y=>se("hideBots",y.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:y=>se("loadRemoteImages",y.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),s==="network"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(y=>{let X=i.status.cursors[y];return(0,d.jsxs)("li",{children:[(0,d.jsx)("b",{children:y})," ",(0,d.jsx)("span",{children:X?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,d.jsx)("small",{children:i.scopeErrors[y]||(X?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(X.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},y)})}),(0,d.jsxs)("details",{children:[(0,d.jsx)(Ye,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,d.jsxs)("div",{className:"kp-form",children:[(0,d.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,d.jsxs)("select",{value:n.primarySource,onChange:y=>se("primarySource",y.target.value),children:[(0,d.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,d.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,d.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,d.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,d.jsxs)("select",{value:n.fallbackSource,onChange:y=>se("fallbackSource",y.target.value),children:[(0,d.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,d.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,d.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,d.jsxs)("label",{children:["HTTP URL",(0,d.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:y=>se("http",{...n.http,baseUrl:y.target.value})})]}),(0,d.jsxs)("label",{children:["NNTP",(0,d.jsx)("input",{value:n.nntp.host,onChange:y=>se("nntp",{...n.nntp,host:y.target.value})})]}),(0,d.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,d.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:y=>se("nntp",{...n.nntp,port:Number(y.target.value)})})]}),(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:y=>se("nntp",{...n.nntp,tls:y.target.checked})}),"TLS"]}),(0,d.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(y=>(0,d.jsxs)("button",{disabled:te,onClick:()=>re("lore-"+y),children:[a("\u6D4B\u8BD5 ","Test "),y.toUpperCase()]},y))}),L&&(0,d.jsx)("p",{role:"status",children:L})]})]})]}),s==="prompts"&&(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("label",{className:"kp-check",children:[(0,d.jsx)("input",{type:"checkbox",checked:n.showFollowUpSuggestions,onChange:y=>se("showFollowUpSuggestions",y.target.checked)}),a("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,d.jsx)("p",{className:"kp-muted",children:a("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,d.jsxs)("div",{className:"kp-prompt-add",children:[(0,d.jsx)("select",{"aria-label":a("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:ae,onChange:y=>F(y.target.value),children:je.map(y=>(0,d.jsx)("option",{value:y,children:a(...pe[y])},y))}),(0,d.jsx)("input",{value:j,maxLength:240,"aria-label":a("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:a("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:y=>be(y.target.value),onKeyDown:y=>{y.key==="Enter"&&!y.nativeEvent.isComposing&&j.trim()&&(y.preventDefault(),N())}}),(0,d.jsx)("button",{type:"button",disabled:!j.trim(),onClick:N,children:a("\u6DFB\u52A0","Add")})]}),(0,d.jsx)("div",{className:"kp-prompt-groups",children:je.map(y=>{let X=w.filter(ne=>ne.scope===y);return(0,d.jsxs)("section",{className:"kp-prompt-group",children:[(0,d.jsxs)("h4",{children:[a(...pe[y]),(0,d.jsxs)("small",{children:[X.filter(ne=>ne.visible).length,"/",X.length]})]}),X.length===0&&(0,d.jsx)("p",{className:"kp-muted",children:a("\u6682\u65E0\u9884\u8BBE","No prompts")}),X.map(ne=>(0,d.jsxs)("div",{className:"kp-prompt-row",children:[(0,d.jsx)("input",{type:"checkbox",checked:ne.visible,"aria-label":a("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:ue=>I(de=>de.map(ce=>ce.id===ne.id?{...ce,visible:ue.target.checked}:ce))}),(0,d.jsx)("input",{value:ne.text,maxLength:240,"aria-label":a("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:ue=>I(de=>de.map(ce=>ce.id===ne.id?{...ce,text:ue.target.value}:ce))}),(0,d.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":a("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":a("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+ne.text,onClick:()=>I(ue=>ue.filter(de=>de.id!==ne.id)),children:(0,d.jsx)(O,{name:"trash",size:14})})]},ne.id))]},y)})}),(0,d.jsxs)("div",{className:"kp-prompt-actions",children:[(0,d.jsx)("span",{className:"kp-muted",children:a("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,d.jsx)("button",{type:"button",onClick:()=>I(Xt(a)),children:a("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),s==="storage"&&(0,d.jsx)(d.Fragment,{children:g?(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:V,"data-tooltip":a("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00","Open in file manager"),"aria-label":a("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+g.dataDir,onClick:()=>{Ze()},children:[(0,d.jsx)(O,{name:"files",size:14}),(0,d.jsx)("span",{children:g.dataDir})]}),(0,d.jsxs)("dl",{className:"kp-cache-stats",children:[(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,d.jsx)("dd",{children:g.mailCount})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,d.jsxs)("dd",{children:[g.rawCount," \xB7 ",_t(g.rawBytes)]})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,d.jsx)("dd",{children:_t(g.parsedBytes)})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,d.jsxs)("dd",{children:[g.aiCount," \xB7 ",_t(g.aiBytes)]})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,d.jsx)("dd",{children:g.favorites})]}),(0,d.jsxs)("div",{children:[(0,d.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,d.jsx)("dd",{children:_t(g.totalBytes)})]})]}),(0,d.jsxs)("div",{className:"kp-cache-actions",children:[(0,d.jsx)("button",{type:"button",disabled:!!T,onClick:()=>{Ne("ai")},children:T==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,d.jsx)("button",{type:"button",disabled:!!T,onClick:()=>{Ne("mails")},children:T==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,d.jsx)("button",{type:"button",className:"kp-danger",disabled:!!T,onClick:()=>{Ne("all")},children:T==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,d.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,d.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),k&&(0,d.jsx)("p",{className:"kp-notice",role:"alert",children:k}),(0,d.jsxs)("footer",{children:[(0,d.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,d.jsx)("button",{className:"kp-primary",onClick:oe,disabled:R||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Qn({box:t,t:r,close:i}){let a=Zt(t.draft),[e,n]=(0,ye.useState)(a.text),[l,s]=(0,ye.useState)(a.author),[u,o]=(0,ye.useState)(a.type),[m,h]=(0,ye.useState)(a.since),[f,b]=(0,ye.useState)(t.scope),[k,C]=(0,ye.useState)(t.filter),[R,D]=(0,ye.useState)(t.mode),{views:L,setViews:q}=t,[te,_]=(0,ye.useState)(""),[Q,P]=(0,ye.useState)(""),g=cn({text:e,author:l,type:u,since:m});function p(){t.setMode(R),t.applyQuery(g),t.setScope(f),t.setFilter(k),i()}async function T(){try{let x=await me("views.save",{name:te,query:g||"since:1970-01-01",mode:R,scope:f,readFilter:k});Ae("view/"+x.view.id,{scope:f,readFilter:k,query:g}),q(Jt(x.views)),_("")}catch(x){P(ke(x,r))}}return(0,d.jsxs)(Qt,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:i,children:[(0,d.jsxs)("div",{className:"kp-form",children:[(0,d.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,d.jsxs)("select",{value:R,onChange:x=>D(x.target.value),children:[(0,d.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,d.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,d.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,d.jsxs)("details",{open:!!e,children:[(0,d.jsx)(Ye,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,d.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,d.jsx)("input",{value:e,onChange:x=>n(x.target.value)})]})]}),(0,d.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,d.jsx)("input",{value:l,onChange:x=>s(x.target.value)})]}),(0,d.jsxs)("div",{className:"kp-two",children:[(0,d.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,d.jsxs)("select",{value:u,onChange:x=>o(x.target.value),children:[(0,d.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,d.jsx)("option",{value:"patch",children:"Patch"}),(0,d.jsx)("option",{value:"rfc",children:"RFC"}),(0,d.jsx)("option",{value:"pull",children:"Pull request"}),(0,d.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,d.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,d.jsxs)("select",{value:m,onChange:x=>h(x.target.value),children:[(0,d.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(x=>(0,d.jsx)("option",{value:x+"d",children:r("\u8FC7\u53BB "+x+" \u5929","Last "+x+" days")},x))]})]})]}),(0,d.jsxs)("details",{children:[(0,d.jsxs)(Ye,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",L.length]}),!L.length&&(0,d.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,d.jsx)("ul",{className:"kp-subscriptions",children:L.map(x=>(0,d.jsxs)("li",{children:[(0,d.jsx)("button",{onClick:()=>{let V=Zt(x.query);n(V.text),s(V.author),o(V.type),h(V.since),b(x.scope??""),C(x.readFilter??"all"),x.mode&&D(x.mode)},children:x.name}),(0,d.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+x.name,onClick:async()=>{try{let V=await me("views.remove",{id:x.id});q(Jt(V.views)),Ae("view/"+x.id,{})}catch(V){P(ke(V,r))}},children:(0,d.jsx)(O,{name:"trash",size:14})})]},x.id))}),(0,d.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,d.jsxs)("span",{className:"kp-input-pair",children:[(0,d.jsx)("input",{value:te,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:x=>_(x.target.value)}),(0,d.jsx)("button",{onClick:T,disabled:!te.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),Q&&(0,d.jsx)("p",{className:"kp-notice",children:Q})]}),(0,d.jsxs)("footer",{children:[(0,d.jsx)("button",{onClick:()=>{n(""),s(""),o(""),h(""),D("topic"),b(""),C("all")},children:r("\u91CD\u7F6E","Reset")}),(0,d.jsx)("button",{className:"kp-primary",onClick:p,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var et=require("react");function xn(t,r=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-t*864e5),to:r}}var _r=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Bt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!_r.has(r)&&!/^v?\d+$/.test(r)))]}function Yn(t,r){let i=new Set(Bt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),a=r.flatMap(Bt).filter(n=>i.has(n)),e=(t.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Bt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Bt(t.baseSubject)])].slice(0,7)}function Gn(t,r,i,a,e,n){let{from:l,to:s}=xn(a,e),u=t.id.toLowerCase(),o=new Set([u,...(t.references||[]).map(b=>b.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),m=new Set(t.files||[]),h=new Set(Bt(t.baseSubject)),f=new Map;for(let b of r){let k=b.id.toLowerCase();if(!k||k===u||!Number.isFinite(b.date)||b.date<l||b.date>s)continue;let C=new Set(Bt(b.baseSubject+" "+(b.excerpt||""))),R=[...h].filter(_=>C.has(_)).length,D=n.filter(_=>C.has(_)),L=i.get(k);if(!L&&[...b.references||[],b.inReplyTo||"",b.id].some(_=>o.has(_.toLowerCase()))&&(L="thread"),!L&&t.seriesKey&&t.seriesKey===b.seriesKey&&(L="series"),!L&&b.files?.some(_=>m.has(_))&&(L="files"),!L&&h.size&&t.baseSubject.toLowerCase()===b.baseSubject.toLowerCase()&&(L="subject"),!L&&(R>=2||D.some(_=>/[_\d]/.test(_))&&(R||D.length>=2))&&(L="terms"),!L)continue;let q={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[L]+Math.min(R,8),te=f.get(k);(!te||te.score<q||te.score===q&&!te.source.mail.excerpt&&b.excerpt)&&f.set(k,{source:{mail:b,reason:L},score:q})}return[...f.values()].sort((b,k)=>k.score-b.score||k.source.mail.date-b.source.mail.date||b.source.mail.id.localeCompare(k.source.mail.id)).map(b=>b.source)}var Pe=require("react");function yt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Ot(t){let r;try{r=new URL(t)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let i=r.pathname.split("/").filter(Boolean);if(i.length<2)return;i.shift(),i[i.length-1]?.toLowerCase()==="raw"&&i.pop();let a="";try{a=decodeURIComponent(i.join("/"))}catch{return}let e=a.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(e==="")return;let n=/^#([pl])(\d+)/i.exec(r.hash);return{id:e,...n?{anchor:{kind:n[1].toUpperCase(),value:Number(n[2])}}:{}}}function Kr(t){let r=t.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function Qr(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function Zn(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Rt(t,r="",i={}){let a=[],e=t,n=0,l,s=o=>{o!==""&&(a.push(o),o.trim()!==""&&(l=void 0))},u=()=>{let o=a[a.length-1];if(typeof o!="string")return;let m=o.replace(/\s+$/,"");m===""?a.pop():a[a.length-1]=m};for(;e.length>0;){let o=/`([^`]+)`/.exec(e),m=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(e),h=/\*\*([^*]+)\*\*/.exec(e),f=/(?:^|[^*])\*([^*\n]+)\*/.exec(e),b=[];if(o&&b.push({start:o.index,len:o[0].length,type:"code",match:o}),m&&b.push({start:m.index,len:m[0].length,type:"link",match:m}),h&&b.push({start:h.index,len:h[0].length,type:"bold",match:h}),f){let R=f[0].startsWith("*")?f.index:f.index+1,D=f[0].replace(/^[^*]/,"");b.push({start:R,len:D.length,type:"italic",match:{...f,0:D}})}if(b.length===0){s(e);break}b.sort((R,D)=>R.start-D.start||R.len-D.len);let k=b[0];s(e.slice(0,k.start));let C=`${r}-${n++}`;if(k.type==="code")a.push((0,Pe.createElement)("code",{key:C},k.match[1])),l=void 0;else if(k.type==="link"){let R=Kr(k.match[2]);if(R!==void 0){let D=i.enabled?Ot(R):void 0;D&&Qr(k.match[1])?l!==R&&(u(),a.push((0,Pe.createElement)("a",{key:C,href:R,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":i.title?.(D)??Zn(D),"aria-label":i.title?.(D)??R},Zn(D))),l=R):(a.push((0,Pe.createElement)("a",{key:C,href:R,target:"_blank",rel:"noopener noreferrer nofollow"},...Rt(k.match[1],C,i))),l=void 0)}else a.push(k.match[1])}else k.type==="bold"?(a.push((0,Pe.createElement)("strong",{key:C},...Rt(k.match[1],C,i))),l=void 0):k.type==="italic"&&(a.push((0,Pe.createElement)("em",{key:C},...Rt(k.match[1],C,i))),l=void 0);e=e.slice(k.start+k.len)}return a}function yn(t,r={}){let i=t.replace(/\r\n?/g,`
`).split(`
`),a=[],e=0,n=0;for(;e<i.length;){let l=i[e];if(l.trim()===""){e+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(s!==null){let h=[];for(e+=1;e<i.length&&!/^```\s*$/.test(i[e].trim());)h.push(i[e]),e+=1;e<i.length&&(e+=1),a.push((0,Pe.createElement)("pre",{key:`code-${n++}`},(0,Pe.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},h.join(`
`))));continue}let u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){a.push((0,Pe.createElement)(`h${u[1].length}`,{key:`h-${n++}`},...Rt(u[2],`h${n}`,r))),e+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){a.push((0,Pe.createElement)("hr",{key:`hr-${n++}`})),e+=1;continue}if(/^>\s?/.test(l)){let h=[];for(;e<i.length&&/^>\s?/.test(i[e]);)h.push(i[e].replace(/^>\s?/,"")),e+=1;a.push((0,Pe.createElement)("blockquote",{key:`q-${n++}`},...yn(h.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let h=/^\s*\d+[.)]\s+/.test(l),f=[];for(;e<i.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);){let b=i[e].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${n++}`,C=[];for(e+=1;e<i.length&&/^\s{2,}/.test(i[e])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);)C.push(i[e].replace(/^\s{2,}/,"")),e+=1;f.push((0,Pe.createElement)("li",{key:k},...Rt(b,k,r),...C.length>0?[(0,Pe.createElement)(Pe.Fragment,{key:`${k}-n`},...yn(C.join(`
`),r))]:[]))}a.push((0,Pe.createElement)(h?"ol":"ul",{key:`list-${n++}`},...f));continue}if(/^\s*\|.*\|\s*$/.test(l)&&e+1<i.length&&/^\s*\|[\s:|-]+\|\s*$/.test(i[e+1])){let h=l.trim().replace(/^\||\|$/g,"").split("|").map(b=>b.trim());e+=2;let f=[];for(;e<i.length&&/^\s*\|.*\|\s*$/.test(i[e]);){let b=i[e].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());f.push((0,Pe.createElement)("tr",{key:`tr-${n++}`},...b.map((k,C)=>(0,Pe.createElement)("td",{key:C},...Rt(k,`td-${n}-${C}`,r))))),e+=1}a.push((0,Pe.createElement)("table",{key:`table-${n++}`},(0,Pe.createElement)("thead",null,(0,Pe.createElement)("tr",null,...h.map((b,k)=>(0,Pe.createElement)("th",{key:k},...Rt(b,`th-${k}`,r))))),(0,Pe.createElement)("tbody",null,...f)));continue}let o=[];for(;e<i.length&&i[e].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(i[e]);)o.push(i[e]),e+=1;o.length||o.push(i[e++]);let m=`p-${n++}`;a.push((0,Pe.createElement)("p",{key:m},...Rt(o.join(`
`),m,r)))}return a}function dn({text:t,className:r="",citations:i=!1,citationTitle:a}){return t?(0,Pe.createElement)("div",{className:`lr-md ${r}`.trim()},...yn(t,{enabled:i,title:a})):null}var Ee=require("react/jsx-runtime"),Jn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Xn({data:t,lists:r,language:i,locale:a,budget:e,t:n,open:l}){let[s,u]=(0,et.useState)(()=>String(_e("timeline-days",7))),[o,m]=(0,et.useState)(!1),[h,f]=(0,et.useState)(""),[b,k]=(0,et.useState)(""),[C,R]=(0,et.useState)([]),[D,L]=(0,et.useState)(0),[q,te]=(0,et.useState)([]),[_,Q]=(0,et.useState)(""),[P,g]=(0,et.useState)(""),p=(0,et.useRef)();(0,et.useEffect)(()=>()=>p.current?.abort(),[]);let T=Number(s),x=Number.isSafeInteger(T)&&T>=1;async function V(){if(!x||p.current)return;let w=new AbortController;p.current=w;let I=Date.now(),ae=xn(T,I),F=t.mail??t.summary,j=[...new Set([F.list,...r].filter(Boolean))],be=new Map,pe=[];function je(Z,oe){for(let re of Z)be.set(re.id.toLowerCase(),oe),pe.push(re)}function we(Z){w.signal.aborted||R(oe=>[...oe,Z])}function se(){w.signal.throwIfAborted()}async function N(Z,oe){let re="";if(await Ht(Z,{onDelta:Ne=>{w.signal.aborted||oe(Ne)},onError:Ne=>{re=Ne.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},w.signal),se(),re)throw Error(re)}Ae("timeline-days",T),m(!0),f(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),Q(""),te([]),L(0),R([]),k(""),g(Ct(ae.from,a)+" \u2014 "+Ct(ae.to,a));try{je(t.thread?.flat.map(H=>H.summary)??[],"thread"),je(t.seriesParts??[],"series");for(let H of t.revisions?.items??[])be.set(H.id.toLowerCase(),"revision"),pe.push({...F,id:H.id,date:H.date,subject:H.subject,baseSubject:H.subject,fromName:H.author,excerpt:void 0,files:void 0});let Z="";try{await N({mailId:F.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},H=>{Z+=H})}catch{se(),we(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let oe=[];try{let H=JSON.parse(Z.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(H)&&(oe=H.filter(ie=>typeof ie=="string"))}catch{}let re=Yn(F,oe),Ne="since:"+new Date(ae.from).toISOString().slice(0,10),Ze=re.map(H=>"subject:"+H),y=[...Ze,...(F.files||[]).slice(0,3).map(H=>'path:"'+H.replace(/["()]/g," ")+'"')],X=H=>H.map(ie=>"("+Ne+" "+ie+")").join(" OR ");if(f(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),y.length)try{let H;for(let ie=0;ie<3;ie++){let Ce=await me("list.query",{mode:"mail",limit:200,query:X(y),cursor:H,includeNew:!0,loadOlder:!1},w.signal);se();for(let ze of Ce.items)ze.kind==="mail"&&pe.push(ze.summary);if(Ce.items.length<200||!Ce.nextCursor||H===Ce.nextCursor)break;H=Ce.nextCursor}}catch(H){se(),we(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ke(H,n))}try{let H=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await me("thread.load",{id:F.id,fetchRemote:!0},w.signal);se(),je(H.thread?.flat.map(ie=>ie.summary)??[],"thread"),H.error&&we(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+H.error)}catch(H){se(),we(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ke(H,n))}if(Ze.length)for(let H of j){f(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+H+"\u2026");try{let ie=0;for(let Ce=0;Ce<2;Ce++){let ze=await me("search.remote",{lists:[H],query:X(Ze),limit:100,offset:ie},w.signal);if(se(),pe.push(...ze.items.map(Re=>Re.summary)),ze.error){we(H+" \xB7 "+ze.error);break}if(ze.nextOffset===void 0||ze.nextOffset<=ie)break;Ce===1&&we(H+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ie=ze.nextOffset}}catch(ie){se(),we(H+" \xB7 "+ke(ie,n))}}se();let ne=Gn(F,pe,be,T,I,re);L(ne.length);for(let H of ne.filter(ie=>!ie.mail.excerpt?.trim()).slice(0,4))try{let ie=await it({id:H.mail.id,fetch:!0},w.signal);if(se(),ie.mail){let Ce=ie.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(ze=>!/^>|^Signed-off-by:|^-- $/.test(ze)).join(" ").trim();H.mail={...H.mail,excerpt:Ce.slice(0,350)}}}catch{se()}let ue=Math.min(19e3,Math.floor((e||24e3)*.24)),de=0,ce=[],Te=H=>JSON.stringify({date:new Date(H.mail.date).toISOString(),id:H.mail.id,from:H.mail.fromName,subject:H.mail.subject,relation:H.reason,excerpt:(H.mail.excerpt||"").slice(0,350)});for(let H of ne){let ie=Te(H).length+1;if(!(ie+de>ue)&&(ce.push(H),de+=ie,ce.length===16))break}if(ce.sort((H,ie)=>H.mail.date-ie.mail.date||H.mail.id.localeCompare(ie.mail.id)),te(ce),!ce.length){f(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}f(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await N({mailId:F.id,action:"custom",scope:"selection",language:i,selectionText:ce.map(Te).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(ae.from).toISOString()+" to "+new Date(I).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},H=>Q(ie=>ie+H)),f("")}catch(Z){w.signal.aborted||(k(ke(Z,n)),f(""))}finally{p.current===w&&(p.current=void 0,w.signal.aborted||m(!1))}}function Y(){p.current?.abort(),p.current=void 0,m(!1),f(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Ee.jsxs)("section",{className:"kp-timeline",children:[(0,Ee.jsxs)("form",{className:"kp-tools",onSubmit:w=>{w.preventDefault(),V()},children:[(0,Ee.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,Ee.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:o,value:s,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:w=>u(w.target.value)})," ",n("\u5929","days")]}),(0,Ee.jsxs)("button",{type:"submit",disabled:o||!x,children:[(0,Ee.jsx)(O,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),o&&(0,Ee.jsx)("button",{type:"button",onClick:Y,children:n("\u505C\u6B62","Stop")})]}),(0,Ee.jsx)("small",{children:P||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Ee.jsx)("p",{role:"status",children:h}),b&&(0,Ee.jsx)("p",{className:"kp-notice",role:"alert",children:b}),!!C.length&&(0,Ee.jsxs)("details",{children:[(0,Ee.jsxs)(Ye,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",C.length,")"]}),C.map((w,I)=>(0,Ee.jsx)("p",{children:w},I))]}),_&&(0,Ee.jsx)("div",{onClick:w=>{let I=w.target.closest("a");if(!I)return;let ae=Ot(I.href);if(!ae)return;let F=yt(ae.id),j=q.find(be=>yt(be.mail.id)===F);j&&(w.preventDefault(),l(j.mail.id,j.mail.subject))},children:(0,Ee.jsx)(dn,{text:_,citations:!0,citationTitle:()=>n("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!q.length&&(0,Ee.jsxs)("div",{className:"kp-related",children:[(0,Ee.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",q.length," / ",D]}),q.map(({mail:w,reason:I})=>(0,Ee.jsxs)("button",{onClick:()=>l(w.id,w.baseSubject),children:[(0,Ee.jsx)("time",{children:Ct(w.date,a)}),(0,Ee.jsx)("span",{children:w.baseSubject}),(0,Ee.jsx)("small",{children:n(Jn[I][0],Jn[I][1])})]},w.id))]})]})}var ve=require("react");function Pt(t){let r=t.bodyText.replace(/\r\n?/g,`
`),a=(t.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),e=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let l=a[n];if(/^--\s*$/.test(l)){e.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let s="prose";/^>/.test(l)?s="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?s="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?s="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?s="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(s="code");let u=n++;for(;n<a.length&&a[n].trim();){let o=a[n];if(/^---?\s*$/.test(o)||s==="quote"!==/^>/.test(o)||s==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(o)||s==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(o))break;n++}e.push({kind:s,text:a.slice(u,n).join(`
`)})}return e}var ot=require("react");var Gr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Zr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Jr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function wn(t,r=!0){let i=t.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||r&&i.startsWith("mailto:"))}function er(t,r){let i=0,a=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),l=(u,o)=>{if(u.nodeType===Node.TEXT_NODE){o.appendChild(n.createTextNode(u.textContent??""));return}if(u.nodeType!==Node.ELEMENT_NODE)return;let m=u,h=m.tagName.toLowerCase();if(Zr.has(h))return;if(h==="img"){a+=1;let k=m.getAttribute("src")??"",C=m.getAttribute("alt")??"",R=/^https?:\/\//i.test(k.trim());if(!r.allowRemoteImages||!wn(k,!1)||!R){i+=1;let L=n.createElement("span");L.setAttribute("class","lr-img-blocked"),L.textContent=r.blockedLabel(C),o.appendChild(L);return}let D=n.createElement("img");D.setAttribute("src",k.trim()),D.setAttribute("alt",C.slice(0,200)),D.setAttribute("loading","lazy"),D.setAttribute("referrerpolicy","no-referrer"),o.appendChild(D);return}if(!Gr.has(h)){for(let k of Array.from(m.childNodes))l(k,o);return}let f=n.createElement(h),b=Jr[h];if(b!==void 0)for(let k of Array.from(m.attributes)){let C=k.name.toLowerCase();if(!C.startsWith("on")&&b.has(C)){if(C==="href"||C==="src"){h==="a"&&wn(k.value,!0)&&f.setAttribute("href",k.value.trim()),h==="img"&&wn(k.value,!1)&&f.setAttribute("src",k.value.trim());continue}if(C==="colspan"||C==="rowspan"||C==="span"||C==="start"){let R=Number(k.value);Number.isFinite(R)&&R>=1&&R<=100&&f.setAttribute(C,String(Math.floor(R)));continue}f.setAttribute(C,k.value.slice(0,500))}}h==="a"&&f.getAttribute("href")!==void 0&&(f.setAttribute("target","_blank"),f.setAttribute("rel","noopener noreferrer nofollow"));for(let k of Array.from(m.childNodes))l(k,f);o.appendChild(f)},s=e.body;if(s!==null)for(let u of Array.from(s.childNodes))l(u,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var U=require("react/jsx-runtime");function en(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,i)=>{if(!/^https?:\/\//.test(r))return r;let a=r.replace(/[.,;]+$/,"");return(0,U.jsxs)("span",{children:[(0,U.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),r.slice(a.length)]},i)})}function Xr({text:t}){let r=new Map,i,a;return(0,U.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((e,n)=>{let l=e.match(/^(?:> ?)+/)?.[0]||"",s=l.split(">").length-1,u=e.slice(l.length);for(let f of r.keys())f>s&&r.delete(f);i!==void 0&&s<i&&(i=void 0),/^--\s*$/.test(u)&&(i=s),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(u)&&(a=s),a!==void 0&&(s<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(u))&&(a=void 0);let o=u.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=r.get(s);m&&u.trim().startsWith(m)?r.delete(s):!m&&o&&r.set(s,o);let h=!!(m||o)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(u)||/[;{}]\s*$/.test(u);return(0,U.jsxs)(ot.Fragment,{children:[n>0&&`
`,l,h?(0,U.jsx)("span",{translate:"no",children:en(u)}):u.split(/(`[^`]+`)/).map((f,b)=>f.startsWith("`")?(0,U.jsx)("code",{children:f},b):(0,U.jsx)(ot.Fragment,{children:en(f)},b))]},n)})})}function tr({mail:t,images:r,t:i,matches:a}){let e=(0,ot.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?er(t.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,r,i]);return e?(0,U.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,U.jsx)("div",{className:"kp-prose",children:Pt(t).map((n,l)=>{let s=en(n.text);return n.kind==="quote"||n.kind==="signature"?(0,U.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,U.jsx)(Ye,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,U.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:a?.map((u,o)=>u.index===l&&(0,U.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":o,children:[(0,U.jsx)(O,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",u.location.path,":",u.location.line]},o))}),n.kind==="quote"?(0,U.jsx)(Xr,{text:n.text}):(0,U.jsx)("pre",{children:s})]},l):n.kind==="code"?(0,U.jsx)("pre",{"data-paragraph":l,children:s},l):n.kind==="list"?(0,U.jsx)("ul",{"data-paragraph":l,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((u,o)=>(0,U.jsx)("li",{children:en(u.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},o))},l):n.kind==="changelog"?(0,U.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:s},l):(0,U.jsx)("p",{"data-paragraph":l,children:en(n.text.replace(/\n/g," "))},l)})})}function nr({mail:t,parts:r,select:i,showFile:a,t:e}){let[n,l]=(0,ot.useState)(!1),[s,u]=(0,ot.useState)(!1),[o,m]=(0,ot.useState)(),[h,f]=(0,ot.useState)(!1),[b,k]=(0,ot.useState)(""),C=r.findIndex(g=>g.id===t.id),R=t.patch.files,D=Math.max(1,...R.map(g=>g.additions+g.deletions));(0,ot.useEffect)(()=>{if(r.length<=1)return;let g=new AbortController;return f(!0),k(""),me("series.review",{id:t.id},g.signal).then(p=>{g.signal.aborted||m(p)}).catch(p=>{g.signal.aborted||k(ke(p,e))}).finally(()=>{g.signal.aborted||f(!1)}),()=>g.abort()},[t.id,r.length,e]);async function L(){f(!0),k("");try{m(await me("series.review",{id:t.id,fetch:!0}))}catch(g){k(ke(g,e))}finally{f(!1)}}let q=new Map((o?.parts??[]).map(g=>[g.id,g])),te=r.filter(g=>!g.isCover),_=te.length>0?te:r,Q=g=>_.filter(p=>(q.get(p.id)?.[g].length??0)>0).length,P=g=>{let p=q.get(g);return p===void 0?"":[p.reviewedBy.length>0?`Reviewed-by: ${p.reviewedBy.join(", ")}`:"",p.ackedBy.length>0?`Acked-by: ${p.ackedBy.join(", ")}`:"",p.testedBy.length>0?`Tested-by: ${p.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,U.jsxs)(U.Fragment,{children:[r.length>1&&(0,U.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,U.jsxs)(Ye,{children:[(0,U.jsx)(O,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,U.jsx)("small",{children:r.length})]}),(0,U.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,C+1)," / ",r.length,(0,U.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([g,p])=>{let T=r[C+Number(g)];return(0,U.jsx)("button",{disabled:!T,onClick:()=>i(T),children:p},g)})]}),(0,U.jsx)("div",{className:"kp-series-review",role:"status",children:o?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",Q("reviewedBy"),"/",_.length]}),(0,U.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",Q("ackedBy"),"/",_.length]}),(0,U.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",Q("testedBy"),"/",_.length]}),o.missing>0&&(0,U.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{L()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${o.missing}\uFF09`,`Load missing (${o.missing})`)}),b&&(0,U.jsx)("span",{role:"alert",children:b})]}):h?(0,U.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):b?(0,U.jsx)("span",{role:"alert",children:b}):null}),r.map((g,p)=>(0,U.jsx)(xt,{open:n||r.length<=5||p===0||Math.abs(p-Math.max(C,1))<=1,children:(0,U.jsxs)("button",{disabled:g.id===t.id,onClick:()=>i(g),children:[(0,U.jsx)("code",{children:g.isCover?"00":String(g.patchIndex??"\u2013").padStart(2,"0")}),(0,U.jsx)("span",{children:g.baseSubject}),q.get(g.id)&&(0,U.jsxs)("span",{className:"kp-review-tags",title:P(g.id),children:[(q.get(g.id)?.reviewedBy.length??0)>0&&(0,U.jsxs)("span",{"data-kind":"reviewed",children:["R",q.get(g.id).reviewedBy.length]}),(q.get(g.id)?.ackedBy.length??0)>0&&(0,U.jsxs)("span",{"data-kind":"acked",children:["A",q.get(g.id).ackedBy.length]}),(q.get(g.id)?.testedBy.length??0)>0&&(0,U.jsxs)("span",{"data-kind":"tested",children:["T",q.get(g.id).testedBy.length]})]}),(0,U.jsx)(O,{name:"right",size:12})]})},g.id)),r.length>5&&(0,U.jsx)(Kt,{expanded:n,onClick:()=>l(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),R.length>0&&(0,U.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,U.jsxs)(Ye,{children:[(0,U.jsx)(O,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,U.jsxs)("small",{children:[R.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),R.map((g,p)=>(0,U.jsx)(xt,{open:s||p<5,children:(0,U.jsxs)("button",{onClick:()=>a(g.path),children:[(0,U.jsx)("span",{className:"kp-path",children:g.path}),(0,U.jsxs)("small",{className:"kp-plus",children:["+",g.additions]}),(0,U.jsxs)("small",{className:"kp-minus",children:["\u2212",g.deletions]}),(0,U.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,U.jsx)("i",{style:{width:100*g.additions/D+"%"}}),(0,U.jsx)("b",{style:{width:100*g.deletions/D+"%"}})]})]})},g.path)),R.length>5&&(0,U.jsx)(Kt,{expanded:s,onClick:()=>u(!s),children:s?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var Be=require("react");var tn=class{diff(r,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let n=this.castInput(r,a),l=this.castInput(i,a),s=this.removeEmpty(this.tokenize(n,a)),u=this.removeEmpty(this.tokenize(l,a));return this.diffWithOptionsObj(s,u,a,e)}diffWithOptionsObj(r,i,a,e){var n;let l=L=>{if(L=this.postProcess(L,a),e){setTimeout(function(){e(L)},0);return}else return L},s=i.length,u=r.length,o=1,m=s+u;a.maxEditLength!=null&&(m=Math.min(m,a.maxEditLength));let h=(n=a.timeout)!==null&&n!==void 0?n:1/0,f=Date.now()+h,b=[{oldPos:-1,lastComponent:void 0}],k=this.extractCommon(b[0],i,r,0,a);if(b[0].oldPos+1>=u&&k+1>=s)return l(this.buildValues(b[0].lastComponent,i,r));let C=-1/0,R=1/0,D=()=>{for(let L=Math.max(C,-o);L<=Math.min(R,o);L+=2){let q,te=b[L-1],_=b[L+1];te&&(b[L-1]=void 0);let Q=!1;if(_){let g=_.oldPos-L;Q=_&&0<=g&&g<s}let P=te&&te.oldPos+1<u;if(!Q&&!P){b[L]=void 0;continue}if(!P||Q&&te.oldPos<_.oldPos?q=this.addToPath(_,!0,!1,0,a):q=this.addToPath(te,!1,!0,1,a),k=this.extractCommon(q,i,r,L,a),q.oldPos+1>=u&&k+1>=s)return l(this.buildValues(q.lastComponent,i,r))||!0;b[L]=q,q.oldPos+1>=u&&(R=Math.min(R,L-1)),k+1>=s&&(C=Math.max(C,L+1))}o++};if(e)(function L(){setTimeout(function(){if(o>m||Date.now()>f)return e(void 0);D()||L()},0)})();else for(;o<=m&&Date.now()<=f;){let L=D();if(L)return L}}addToPath(r,i,a,e,n){let l=r.lastComponent;return l&&!n.oneChangePerToken&&l.added===i&&l.removed===a?{oldPos:r.oldPos+e,lastComponent:{count:l.count+1,added:i,removed:a,previousComponent:l.previousComponent}}:{oldPos:r.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:l}}}extractCommon(r,i,a,e,n){let l=i.length,s=a.length,u=r.oldPos,o=u-e,m=0;for(;o+1<l&&u+1<s&&this.equals(a[u+1],i[o+1],n);)o++,u++,m++,n.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return m&&!n.oneChangePerToken&&(r.lastComponent={count:m,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=u,o}equals(r,i,a){return a.comparator?a.comparator(r,i):r===i||!!a.ignoreCase&&r.toLowerCase()===i.toLowerCase()}removeEmpty(r){let i=[];for(let a=0;a<r.length;a++)r[a]&&i.push(r[a]);return i}castInput(r,i){return r}tokenize(r,i){return Array.from(r)}join(r){return r.join("")}postProcess(r,i){return r}get useLongestToken(){return!1}buildValues(r,i,a){let e=[],n;for(;r;)e.push(r),n=r.previousComponent,delete r.previousComponent,r=n;e.reverse();let l=e.length,s=0,u=0,o=0;for(;s<l;s++){let m=e[s];if(m.removed)m.value=this.join(a.slice(o,o+m.count)),o+=m.count;else{if(!m.added&&this.useLongestToken){let h=i.slice(u,u+m.count);h=h.map(function(f,b){let k=a[o+b];return k.length>f.length?k:f}),m.value=this.join(h)}else m.value=this.join(i.slice(u,u+m.count));u+=m.count,m.added||(o+=m.count)}}return e}};var Cn=class extends tn{constructor(){super(...arguments),this.tokenize=ea}equals(r,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(r,i,a)}},rr=new Cn;function Ln(t,r,i){return rr.diff(t,r,i)}function ea(t,r){r.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let i=[],a=t.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let n=a[e];e%2&&!r.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}function Sn(t){let r=t.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function ar(t){let r=[],i=1,a=1,e=[],n=[],l=()=>{let s=Math.max(e.length,n.length);for(let u=0;u<s;u+=1){let o={};e[u]&&(o.left=e[u]),n[u]&&(o.right=n[u]),r.push(o)}e=[],n=[]};for(let s of t)if(s.removed)for(let u of Sn(s.value))e.push({no:i++,text:u});else if(s.added)for(let u of Sn(s.value))n.push({no:a++,text:u});else{l();for(let u of Sn(s.value))r.push({left:{no:i++,text:u},right:{no:a++,text:u}})}return l(),r}function ir(t){let r=0,i=0;for(let a of t)a.right&&(!a.left||a.left.text!==a.right.text)&&(r+=1),a.left&&(!a.right||a.left.text!==a.right.text)&&(i+=1);return{added:r,removed:i}}function un(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var z=require("react/jsx-runtime");async function or(t,r,i){let a=await it({id:t,fetch:!0},r);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,n=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),l=n(a.seriesParts||[]);(e>1||a.summary.isCover)&&l.size<e&&(await me("thread.load",{id:t,fetchRemote:!0},r),a=await it({id:t,fetch:!1},r),l=n(a.seriesParts||[]));let s=e===1&&!a.summary.isCover?[t]:Array.from({length:e},(m,h)=>l.get(h+1)?.id),u=s.flatMap((m,h)=>m?[]:[h+1]);if(u.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+u.join(", "));let o=new Map;for(let m of s){let h=m===t?a.mail:(await it({id:m,fetch:!0},r)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let f of h.patch.files){if(f.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+f.path);let b=[...f.headerLines,...f.hunks.flatMap(k=>["@@ -"+k.oldStart+","+k.oldLines+" +"+k.newStart+","+k.newLines+" @@ "+k.header,...k.lines.map(C=>C.type+C.text)])];o.set(f.path,(o.get(f.path)||"")+b.join(`
`)+`
`)}}return o}function Mn({line:t,sign:r,side:i}){return(0,z.jsxs)("div",{className:"kp-rev-line","data-side":t?i:"empty",children:[(0,z.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,z.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?r:""}),(0,z.jsx)("code",{children:t?.text??""})]})}function sr({row:t}){let r=un(t),i=t.left&&t.right&&!r?"old":"both",a=t.left&&t.right&&!r?"new":"both";return(0,z.jsxs)("div",{className:"kp-rev-row",children:[(0,z.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?i:"empty",children:[t.left&&(0,z.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,z.jsx)("code",{children:t.left?.text??""})]}),(0,z.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?a:"empty",children:[t.right&&(0,z.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,z.jsx)("code",{children:t.right?.text??""})]})]})}function lr({row:t}){if(un(t))return(0,z.jsx)(Mn,{line:t.left,sign:" ",side:"both"});let i=[];return t.left&&i.push((0,z.jsx)(Mn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&i.push((0,z.jsx)(Mn,{line:t.right,sign:"+",side:"new"},"new")),(0,z.jsx)(z.Fragment,{children:i})}function pr({compareFrom:t,mail:r,items:i,t:a,select:e,original:n}){let l=i.filter(w=>w.id!==r.id&&w.version!==r.patchVersion).sort((w,I)=>(I.version??0)-(w.version??0)),[s,u]=(0,Be.useState)(t||l[0]?.id||""),[o,m]=(0,Be.useState)(),[h,f]=(0,Be.useState)(!1),[b,k]=(0,Be.useState)(""),[C,R]=(0,Be.useState)(""),[D,L]=(0,Be.useState)("changes"),[q,te]=(0,Be.useState)(()=>_e("rev-layout","unified")==="split"?"split":"unified"),_=(0,Be.useRef)();(0,Be.useEffect)(()=>()=>_.current?.abort(),[]),(0,Be.useEffect)(()=>{t&&l.some(w=>w.id===t)&&Q()},[t]);async function Q(){let w=new AbortController;_.current=w,f(!0),m(void 0),k("");try{let I=await or(s,w.signal,a),ae=await or(r.id,w.signal,a);w.signal.aborted||(m([I,ae]),R([...new Set([...I.keys(),...ae.keys()])].find(F=>I.get(F)!==ae.get(F))||""))}catch(I){w.signal.aborted||k(ke(I,a))}finally{w.signal.aborted||f(!1)}}let P=(0,Be.useMemo)(()=>o&&C?Ln(o[0].get(C)||"",o[1].get(C)||"",{timeout:350}):void 0,[o,C]),g=(0,Be.useMemo)(()=>P?ar(P):void 0,[P]),p=(0,Be.useMemo)(()=>ir(g??[]),[g]),T=(0,Be.useMemo)(()=>{if(!g)return[];let w=[];for(let I of g){let ae=un(I),F=w.at(-1);F&&F.same===ae?F.rows.push(I):w.push({same:ae,rows:[I]})}return w},[g]),x=(0,Be.useMemo)(()=>o?[...new Set([...o[0].keys(),...o[1].keys()])].filter(w=>o[0].get(w)!==o[1].get(w)):[],[o]),V=Pt(r).filter(w=>w.kind==="changelog"),Y=w=>o?o[0].has(w)?o[1].has(w)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,z.jsxs)("section",{className:"kp-document",children:[(0,z.jsx)("div",{className:"kp-section-head",children:(0,z.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),V.length>0?(0,z.jsxs)("div",{className:"kp-rev-note",children:[(0,z.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),V.map((w,I)=>(0,z.jsx)("pre",{children:w.text},I)),(0,z.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,z.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,z.jsx)("div",{className:"kp-related",children:i.map(w=>(0,z.jsxs)("button",{disabled:w.id===r.id,"aria-current":w.id===r.id,onClick:()=>e(w.id,w.subject),children:[(0,z.jsxs)("code",{children:["v",w.version??"?"]}),(0,z.jsx)("span",{children:w.subject}),w.id===r.id&&(0,z.jsx)("small",{children:a("\u5F53\u524D","Current")})]},w.id))}),l.length?(0,z.jsxs)("div",{className:"kp-rev-compare",children:[(0,z.jsxs)("div",{className:"kp-tools",children:[(0,z.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:s,onChange:w=>{m(void 0),k(""),u(w.target.value)},children:l.map(w=>(0,z.jsxs)("option",{value:w.id,children:["v",w.version," \u2192 v",r.patchVersion??"?"]},w.id))}),(0,z.jsx)("button",{className:"kp-primary",disabled:h,onClick:Q,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),o&&C&&(0,z.jsxs)("div",{className:"kp-rev-summary",children:[(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:x.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,z.jsxs)("span",{className:"kp-plus",children:["+",p.added]}),(0,z.jsxs)("span",{className:"kp-minus",children:["-",p.removed]}),(0,z.jsx)("span",{className:"kp-flex"}),(0,z.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,z.jsx)("button",{type:"button","aria-pressed":q==="unified","data-tooltip":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{te("unified"),Ae("rev-layout","unified")},children:(0,z.jsx)(O,{name:"unified",size:14})}),(0,z.jsx)("button",{type:"button","aria-pressed":q==="split","data-tooltip":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{te("split"),Ae("rev-layout","split")},children:(0,z.jsx)(O,{name:"split",size:14})})]}),(0,z.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,z.jsx)("button",{type:"button","aria-pressed":D==="changes",onClick:()=>L("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,z.jsx)("button",{type:"button","aria-pressed":D==="full",onClick:()=>L("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,z.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),b&&(0,z.jsx)("p",{role:"alert",className:"kp-notice",children:b}),o&&(C?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("div",{className:"kp-rev-files",children:[(0,z.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",x.length]}),x.map(w=>{let I=Y(w);return(0,z.jsxs)("button",{type:"button","aria-pressed":C===w,title:I?w+" \xB7 "+I:w,onClick:()=>R(w),children:[w,I&&(0,z.jsx)("small",{children:I})]},w)})]}),g?(0,z.jsx)("div",{className:"kp-rev-table-scroll",children:(0,z.jsxs)("div",{className:"kp-rev-table","data-layout":q,children:[q==="split"&&(0,z.jsxs)("div",{className:"kp-rev-head",children:[(0,z.jsx)("span",{children:a("\u4FEE\u6539\u524D","Before")}),(0,z.jsx)("span",{children:a("\u4FEE\u6539\u540E","After")})]}),T.map((w,I)=>D==="changes"&&w.same&&w.rows.length>5?(0,z.jsxs)("details",{className:"kp-rev-skip",children:[(0,z.jsx)("summary",{children:a(`\u5C55\u5F00 ${w.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${w.rows.length} unchanged lines`)}),w.rows.map((F,j)=>(0,z.jsx)("div",{children:q==="split"?(0,z.jsx)(sr,{row:F}):(0,z.jsx)(lr,{row:F})},j))]},I):(0,z.jsx)("div",{children:w.rows.map((F,j)=>(0,z.jsx)("div",{children:q==="split"?(0,z.jsx)(sr,{row:F}):(0,z.jsx)(lr,{row:F})},j))},I))]})}):(0,z.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,z.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Je=require("react");function Nn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*fn(t,r,{language:i,budget:a,t:e},n){let l=Nn(a),s=!1;for(let u=0;u<t.length&&!n.aborted;){let o=[],m=0;for(let C=u;C<t.length;C++){let R="[[P"+(o.length+1)+`]]
`+t[C];if(o.length&&(s||m+R.length+2>l))break;o.push(R),m+=R.length+2}let h="",f="";if(await Ht({mailId:r,action:"translate",scope:"selection",language:i,selectionText:o.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:C=>{h+=C},onError:C=>{f=C.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(f)throw Error(f);let b=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],k=b.map(C=>C[2].trim());if(b.length!==o.length||b.some((C,R)=>Number(C[1])!==R+1)||k.some(C=>!C)){if(o.length>1){s=!0;continue}let C=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!C)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));k=[C]}yield{offset:u,values:k},u+=k.length}}var Dt=require("react");function cr(t){return t.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function dr(t,r){let i=[],a,e,n=[];function l(){let s=n;if(n=[],!s.length||!s.some(o=>/[\w]{3}/.test(o)&&(/^[+-]/.test(o)||/[();{}]|->/.test(o))))return;let u;for(let o of r)if(!(a&&a!==o.path&&a!==o.oldPath&&a!==o.newPath)){for(let m of o.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+s.length<=m.lines.length;h++){if(!s.every((k,C)=>{let R=m.lines[h+C];return k===R.type+R.text||!/^[+-]/.test(k)&&k===R.text}))continue;if(u)return;let f=m.lines[h+Math.max(0,s.findIndex(k=>/^[+-]/.test(k)))],b=f.type==="-"?f.oldNo:f.newNo;b!==void 0&&(u={path:o.path,line:b,side:f.type==="-"?"old":"new"})}}u&&i.push(u)}for(let s of t.split(`
`)){let u=/^> ?(.*)$/.exec(s)?.[1];if(u===void 0||u.startsWith(">")||!u.trim()){l();continue}let o=/^diff --git a\/.+ b\/(.+)$/.exec(u),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(u);o||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(u)?(l(),o&&(a=o[1],e=void 0),m&&(e=Number(m[1])),u.startsWith("+++ b/")&&(a=u.slice(6))):/^[ +\-\t]|[();{}]|->/.test(u)?n.push(u):l()}return l(),i}function ur(t,r){let i=(0,Dt.useMemo)(()=>{let l=[];for(let[s,u]of Pt(t).entries())if(u.kind==="quote")for(let o of u.text.split(`
`)){let m=o.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,f=l.at(-1),b="> "+o.slice(m.length);f?.index===s&&f.depth===h?f.lines.push(b):l.push({index:s,depth:h,lines:[b]})}return l.map(({index:s,depth:u,lines:o})=>({index:s,depth:u,text:o.join(`
`)})).filter(s=>cr(s.text))},[t]),a=(0,Dt.useRef)(new Map),[e,n]=(0,Dt.useState)();return(0,Dt.useEffect)(()=>{if(!r||!i.length||e?.source===t)return;let l=new AbortController;async function s(){let u=[],o=new Set([t.id.toLowerCase()]),m=t,h=Math.max(...i.map(f=>f.depth));for(let f=1;f<=h;f++){let b=m.inReplyTo||m.references?.at(-1);if(!b||o.has(b.toLowerCase()))break;let k=b.toLowerCase();o.add(k);let C=a.current.get(k)??(await it({id:b,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!C||C.id.toLowerCase()!==k)break;if(a.current.set(k,C),C.isPatch&&!C.patch.truncated)for(let R of i.filter(D=>D.depth===f))for(let D of dr(R.text,C.patch.files))u.push({index:R.index,location:D,mail:C});m=C}l.signal.aborted||n({source:t,matches:u})}return s().catch(()=>{}),()=>l.abort()},[t,i,r,e]),e?.source===t?e.matches:ta}var ta=[];var Fe=require("react/jsx-runtime");function na(t,r,i){r.replaceChildren(...Array.from(t.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let n=a.currentNode,l=n.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let s=0;s<l.length;){let u=Math.min(s+i-24,l.length);if(u<l.length){let o=l.lastIndexOf(" ",u);o>s+i/3&&(u=o+1)}l.slice(s,u).trim()&&e.push({node:n,original:l,start:s,end:u}),s=u}}return{passages:e,cursor:0}}function fr({mail:t,language:r,budget:i,visible:a,images:e,t:n,inspect:l},s){let u=(0,Je.useRef)(null),o=(0,Je.useRef)(null),m=(0,Je.useRef)(),[h,f]=(0,Je.useState)(0),[b,k]=(0,Je.useState)(""),[C,R]=(0,Je.useState)(0),D=Nn(i);(0,Je.useLayoutEffect)(()=>{m.current=void 0,f(0),k("")},[t,r,e,D]),(0,Je.useLayoutEffect)(()=>{if(s&&!m.current&&u.current&&o.current&&(m.current=na(u.current,o.current,D),f(m.current.passages.length)),!m.current)return;let Q=(s?u:o).current?.querySelectorAll("details"),P=(s?o:u).current?.querySelectorAll("details");Q?.forEach((g,p)=>{P?.[p]&&(P[p].open=g.open)})},[t,e,r,D,s]),(0,Je.useEffect)(()=>{if(!s||!a||!m.current)return;let Q=m.current,P=new AbortController;async function g(){let p=Q.passages.slice(Q.cursor).map(T=>T.original.slice(T.start,T.end));for await(let{values:T}of fn(p,t.id,{language:r,budget:i,t:n},P.signal)){if(P.signal.aborted)return;let x=new Set;T.forEach((V,Y)=>{let w=Q.passages[Q.cursor+Y],I=w.original.slice(w.start,w.end);w.translation=I.replace(/^(\s*)[\s\S]*?(\s*)$/,(ae,F,j)=>F+V+j),x.add(w.node)});for(let V of x){let Y=Q.passages.filter(F=>F.node===V),w=0,I="",ae=Y[0].original;for(let F of Y)I+=ae.slice(w,F.start)+(F.translation??ae.slice(F.start,F.end)),w=F.end;V.data=I+ae.slice(w)}Q.cursor+=T.length,f(Q.passages.length-Q.cursor)}}return g().catch(p=>{P.signal.aborted||k(ke(p,n))}),()=>P.abort()},[s,a,t,e,r,i,C,n]);let L=ur(t,a);(0,Je.useLayoutEffect)(()=>{if(!(!s||!o.current||!u.current))for(let Q of o.current.querySelectorAll(".kp-review-slot")){let P=u.current.querySelector(`[data-slot="${Q.dataset.slot}"]`);P&&Q.replaceChildren(...Array.from(P.childNodes,g=>g.cloneNode(!0)))}},[L,s,t,e,r,D]);function q(Q){let P=Q.target.closest("button[data-review-index]"),g=P&&L[Number(P.dataset.reviewIndex)];P&&g&&l({mail:g.mail,location:g.location,origin:P})}let te=s&&!b&&h>0;return{content:(0,Fe.jsxs)(Fe.Fragment,{children:[s&&b&&(0,Fe.jsxs)("div",{className:"kp-notice",role:"alert",children:[b,(0,Fe.jsx)("button",{onClick:()=>{k(""),R(Q=>Q+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,Fe.jsx)("div",{ref:u,hidden:s,onClick:q,children:(0,Fe.jsx)(tr,{mail:t,images:e,t:n,matches:L})}),(0,Fe.jsx)("div",{ref:o,hidden:!s,onClick:q})]}),running:te,readText:()=>(s?o:u).current?.innerText||""}}function mr(t){let{content:r,running:i}=fr(t,t.translated);return(0,Fe.jsxs)(Fe.Fragment,{children:[i&&(0,Fe.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function hr(t){let{mail:r,t:i,notify:a}=t,[e,n]=(0,Je.useState)(!1),{content:l,running:s,readText:u}=fr(t,e);return(0,Fe.jsxs)("article",{className:"kp-letter-card",children:[(0,Fe.jsxs)("header",{className:"kp-section-head",children:[(0,Fe.jsx)("h3",{children:r.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Fe.jsx)("span",{className:"kp-flex"}),s&&(0,Fe.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Fe.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,Fe.jsx)(O,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Fe.jsx)(Le,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await vt(u())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Ge=require("react");var he=require("react/jsx-runtime");function ra({id:t,...r}){let{t:i}=r,[a,e]=(0,Ge.useState)(),[n,l]=(0,Ge.useState)(""),[s,u]=(0,Ge.useState)(0);return(0,Ge.useEffect)(()=>{let o=new AbortController;return l(""),it({id:t,fetch:!0},o.signal).then(m=>{o.signal.aborted||(e(m),l(m.error||""))}).catch(m=>{o.signal.aborted||l(ke(m,i))}),()=>o.abort()},[t,s]),a?.mail?(0,he.jsx)(mr,{mail:a.mail,images:!1,...r}):n?(0,he.jsxs)("p",{role:"alert",children:[n,(0,he.jsx)("button",{onClick:()=>u(o=>o+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,he.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function gr({thread:t,id:r,locale:i,language:a,budget:e,visible:n,inspect:l,t:s,busy:u,error:o,load:m,open:h}){let[f,b]=(0,Ge.useState)(!1),[k,C]=(0,Ge.useState)(()=>new Map),[R,D]=(0,Ge.useState)(""),[L,q]=(0,Ge.useState)(new Set),[te,_]=(0,Ge.useState)(),Q=(0,Ge.useRef)(new Map),P=(0,Ge.useMemo)(()=>{let p=t?.flat??[],T=new Map(p.map(Y=>[Y.id,Y])),x=new Map,V=new Set;return p.map(Y=>{let w=Y.parentId?T.get(Y.parentId):void 0;w&&(L.has(w.id)||V.has(w.id))&&V.add(Y.id);let I=w?(x.get(w.id)??0)+1:0;return x.set(Y.id,I),{node:Y,parent:w,level:I,visible:!V.has(Y.id)}})},[t,L]),g=(0,Ge.useMemo)(()=>{let p=P.filter(({node:T,visible:x})=>x&&T.id!==te).map(({node:T})=>T.excerpt||T.summary.baseSubject).filter(T=>T&&!k.has(T));return[...new Set(p)]},[P,te,k]);return(0,Ge.useEffect)(()=>{if(!n||!f||R||!g.length)return;let p=new AbortController;async function T(){for await(let{values:x}of fn(g,r,{language:a,budget:e,t:s},p.signal)){if(p.signal.aborted)return;C(V=>{let Y=new Map(V);return x.forEach((w,I)=>Y.set(g[I],w)),Y});return}}return T().catch(x=>{p.signal.aborted||D(ke(x,s))}),()=>p.abort()},[n,f,g,r,a,e,s,R]),(0,he.jsxs)("section",{className:"kp-discussion",children:[(0,he.jsxs)("header",{className:"kp-section-head",children:[(0,he.jsxs)("h3",{children:[s("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,he.jsx)("small",{children:s("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,he.jsx)("span",{className:"kp-flex"}),f&&g.length>0&&!R&&(0,he.jsx)("small",{role:"status",children:s("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,he.jsxs)("button",{className:"kp-btn","aria-pressed":f,disabled:!P.length,onClick:()=>{D(""),b(!f)},children:[(0,he.jsx)(O,{name:"translate",size:14}),f?s("\u663E\u793A\u539F\u6587","Show original"):s("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,he.jsxs)("button",{className:"kp-btn",onClick:m,disabled:u,children:[(0,he.jsx)(O,{name:"download",size:13}),u?s("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):s("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),f&&R&&(0,he.jsxs)("p",{className:"kp-notice",role:"alert",children:[R," ",(0,he.jsx)("button",{onClick:()=>D(""),children:s("\u91CD\u8BD5","Retry")})]}),o&&(0,he.jsx)("p",{className:"kp-notice",role:"alert",children:o}),!P.length&&(0,he.jsx)("p",{className:"kp-muted",children:s("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),P.map(({node:p,parent:T,level:x,visible:V})=>{let Y=p.excerpt||p.summary.baseSubject,w=te===p.id,I=T&&(T.summary.fromName||T.summary.fromEmail),ae=p.summary.fromName||p.summary.fromEmail;return(0,he.jsx)(xt,{open:V,children:(0,he.jsxs)("article",{ref:F=>{F?Q.current.set(p.id,F):Q.current.delete(p.id)},tabIndex:-1,className:"kp-thread-card","data-current":p.id===r,style:{marginInlineStart:Math.min(x,4)*10},children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("strong",{children:ae}),(0,he.jsx)("time",{children:Ct(p.summary.date,i)}),(0,he.jsx)("span",{className:"kp-flex"}),p.children.length>0&&(0,he.jsx)(Le,{icon:"right",expanded:!L.has(p.id),count:p.children.length,label:L.has(p.id)?s("\u5C55\u5F00\u56DE\u590D","Show replies"):s("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>q(F=>{let j=new Set(F);return j.has(p.id)?j.delete(p.id):j.add(p.id),j})}),(0,he.jsx)(Le,{icon:"envelope",label:s("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(p.id)})]}),(0,he.jsxs)("div",{className:"kp-reply-actions",children:[T&&(0,he.jsxs)("button",{className:"kp-parent",title:s("\u56DE\u590D ","Reply to ")+I,onClick:()=>{let F=Q.current.get(T.id);F?.focus({preventScroll:!0}),F?.scrollIntoView({block:"nearest"})},children:[(0,he.jsx)(O,{name:"reply",size:12}),(0,he.jsxs)("span",{children:[s("\u56DE\u590D ","Reply to "),I]})]}),(0,he.jsx)(Kt,{expanded:w,onClick:()=>_(w?void 0:p.id),children:w?s("\u6536\u8D77\u6B63\u6587","Collapse message"):s("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!w&&Y&&(0,he.jsx)("button",{className:"kp-reply-preview",onClick:F=>{F.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),_(p.id)},children:f&&k.get(Y)||Y}),(0,he.jsx)(xt,{open:w,children:(0,he.jsx)(ra,{inspect:l,id:p.id,t:s,language:a,budget:e,translated:f,visible:n&&V&&w})})]})},p.id)})]})}var kt=require("react");var pt=require("react");var Xe=require("react/jsx-runtime");function kr({choices:t,current:r,busy:i,showSuggestions:a=!0,t:e,send:n}){let[l,s]=(0,pt.useState)(""),[u,o]=(0,pt.useState)(!1),[m,h]=(0,pt.useState)(-1),f=JSON.stringify([r.scope,r.filePath]),[b,k]=(0,pt.useState)(),C=b?.context===f?b.task:r,R=(0,pt.useRef)(null),D=(0,pt.useRef)(null),L=(0,pt.useId)(),q=l.toLowerCase().trim(),te=[...t].sort((x,V)=>+(V.scope===r.scope)-+(x.scope===r.scope)),_=a?te.filter(x=>x.label.toLowerCase().includes(q)):[],Q=a?te.slice(0,3):[],P=a&&u&&_.length>0,g=P&&m>=0&&m<_.length?m:-1;function p(x){k({task:x,context:f}),s(x.label),h(-1),R.current?.focus(),o(!1)}function T(){o(!1),h(-1)}return(0,pt.useLayoutEffect)(()=>{if(g<0||!D.current)return;let x=D.current.children[g];x.offsetTop<D.current.scrollTop?D.current.scrollTop=x.offsetTop:x.offsetTop+x.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=x.offsetTop+x.offsetHeight-D.current.clientHeight)},[g]),(0,Xe.jsxs)(Xe.Fragment,{children:[(0,Xe.jsxs)("p",{className:"kp-question-scope",children:[e("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,Xe.jsx)("strong",{children:C.filePath||C.source})]}),Q.length>0&&(0,Xe.jsxs)("div",{className:"kp-quick-asks","aria-label":e("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,Xe.jsx)("span",{children:e("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),Q.map((x,V)=>(0,Xe.jsx)("button",{type:"button",disabled:i,onClick:()=>p(x),children:x.label},x.scope+"-"+x.label+"-"+V))]}),(0,Xe.jsxs)("form",{className:"kp-question",onBlur:x=>{x.currentTarget.contains(x.relatedTarget)||T()},onSubmit:x=>{x.preventDefault();let V=l.trim();!V||i||(T(),n(C,V),s(""),k(void 0))},children:[P&&(0,Xe.jsx)("div",{id:L,ref:D,role:"listbox","aria-label":e("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:_.map((x,V)=>(0,Xe.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:L+"-"+V,"aria-selected":g===V,onMouseDown:Y=>Y.preventDefault(),onClick:()=>p(x),children:x.label},x.scope+"-"+x.label+"-"+V))}),(0,Xe.jsx)("input",{ref:R,role:"combobox","aria-label":e("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":P,"aria-controls":P?L:void 0,"aria-activedescendant":g>=0?L+"-"+g:void 0,autoComplete:"off",value:l,maxLength:900,placeholder:e("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>o(!0),onClick:()=>o(!0),onChange:x=>{s(x.target.value),x.target.value.trim()||k(void 0),o(!0),h(-1)},onKeyDown:x=>{if(x.nativeEvent.isComposing){x.key==="Enter"&&x.preventDefault();return}x.key==="Escape"&&u?(x.preventDefault(),x.stopPropagation(),T()):(x.key==="ArrowDown"||x.key==="ArrowUp")&&_.length?(x.preventDefault(),o(!0),h(g<0?x.key==="ArrowDown"?0:_.length-1:(g+(x.key==="ArrowDown"?1:-1)+_.length)%_.length)):x.key==="Enter"&&g>=0&&(x.preventDefault(),p(_[g]))}}),(0,Xe.jsx)(Le,{icon:"send",type:"submit",label:e("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!l.trim()})]})]})}var ge=require("react/jsx-runtime");function br({id:t,initial:r,timeline:i,choices:a,current:e,evidence:n,showSuggestions:l=!0,viewSource:s,language:u,t:o,close:m,notify:h}){let[f,b]=(0,kt.useState)(!1),[k,C]=(0,kt.useState)([]),R=(0,kt.useRef)(),D=(0,kt.useRef)(null),L=(0,kt.useRef)(!0),q=k.at(-1),te=q?.answer.length??0,_=k.length>0,Q=q?.status==="busy";function P(){R.current?.abort(),C(p=>p.map((T,x)=>x===p.length-1&&T.status==="busy"?{...T,status:"stopped"}:T))}function g(p,T,x){R.current?.abort();let V=new AbortController;R.current=V;let w=k.filter(j=>j.status==="done"&&j.task.scope===p.scope&&j.task.filePath===p.filePath).slice(-2).map(j=>JSON.stringify([j.question||j.task.label,j.answer.slice(0,410)])).join(`
`),I=x?{...x.request,force:!0}:{mailId:t,action:T?"custom":p.action,scope:p.scope,filePath:p.filePath,language:u,question:[T,p.citationHint,w&&T?"Earlier exchanges, context only: "+w:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},ae={task:p,request:I,sources:x?.sources??(p.scope==="thread"||p.scope==="series"?n:n.filter(j=>j.id===t)),question:T??x?.question,answer:"",model:"",cached:!1,status:"busy"};L.current=!0,C(j=>[...x?j.slice(0,-1):j,ae]);function F(j){V.signal.aborted||C(be=>be.map((pe,je)=>je===be.length-1?j(pe):pe))}Ht(I,{onMeta:j=>{j&&typeof j=="object"&&F(be=>({...be,model:"model"in j?String(j.model):"",cached:"cached"in j&&j.cached===!0}))},onDelta:j=>F(be=>({...be,answer:be.answer+j})),onDone:()=>F(j=>({...j,status:"done"})),onError:j=>F(be=>({...be,status:"failed",error:kn(j.code,j.message||o("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),o)}))},V.signal).catch(j=>F(be=>({...be,status:"failed",error:ke(j,o)})))}return(0,kt.useEffect)(()=>(g(r),()=>R.current?.abort()),[]),(0,kt.useEffect)(()=>{if(!_)return;let p=D.current?.closest(".kp-companion");if(!p)return;let T=()=>{L.current=p.scrollHeight-p.scrollTop-p.clientHeight<80};return p.addEventListener("scroll",T,{passive:!0}),()=>p.removeEventListener("scroll",T)},[_]),(0,kt.useEffect)(()=>{(k.length>1||q?.status==="busy")&&L.current&&D.current?.scrollIntoView({block:"nearest"})},[k.length,te,q?.status]),(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("header",{className:"kp-section-head",children:[(0,ge.jsxs)("h3",{children:[(0,ge.jsx)(O,{name:r.action==="translate"?"translate":"idea"}),r.action==="translate"?o("\u90AE\u4EF6\u8BD1\u6587","Translation"):o("AI \u89E3\u8BFB","AI reader")]}),(0,ge.jsx)("span",{className:"kp-flex"}),m&&(0,ge.jsx)(Le,{icon:"close",label:o("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:m})]}),(0,ge.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":o("AI \u5DE5\u5177","AI tools"),children:[(0,ge.jsxs)("button",{"aria-pressed":!f,onClick:()=>b(!1),children:[(0,ge.jsx)(O,{name:"post",size:13})," ",o("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ge.jsxs)("button",{"aria-pressed":f,onClick:()=>b(!0),children:[(0,ge.jsx)(O,{name:"versions",size:13})," ",o("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ge.jsx)("div",{hidden:!f,children:i}),(0,ge.jsxs)("div",{hidden:f,children:[k.map((p,T)=>{let x=(0,ge.jsxs)(ge.Fragment,{children:[(0,ge.jsxs)("p",{className:"kp-answer-source",children:[p.task.source," ",p.cached&&o(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),p.answer&&(0,ge.jsx)("div",{onClick:Y=>{let w=Y.target.closest("a");if(!w)return;let I=Ot(w.href);if(!I)return;let ae=yt(I.id),F=p.sources.find(j=>yt(j.id)===ae)??n.find(j=>yt(j.id)===ae);F&&(Y.preventDefault(),s(F.id,I.anchor?.kind==="L"?p.task.filePath:void 0,I.anchor?.value))},children:(0,ge.jsx)(dn,{text:p.answer,citations:!0,citationTitle:Y=>{if(Y.anchor?.kind==="P")return o(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${Y.anchor.value}`,`Jump to paragraph P${Y.anchor.value}`);if(Y.anchor?.kind==="L")return o(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${Y.anchor.value} \u884C`,`Jump to file line ${Y.anchor.value}`);let w=yt(Y.id),I=p.sources.find(ae=>yt(ae.id)===w)??n.find(ae=>yt(ae.id)===w);return I?o(`\u6253\u5F00\u6765\u6E90\uFF1A${I.title}`,`Open source: ${I.title}`):o("\u6253\u5F00\u6765\u6E90","Open source")}})}),p.status==="busy"&&(0,ge.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ge.jsx)("span",{className:"kp-spinner"}),p.answer?o("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):o("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ge.jsx)(Le,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:o("\u505C\u6B62","Stop"),onClick:P})]}),(p.status==="failed"||p.status==="stopped")&&(0,ge.jsxs)("p",{className:"kp-notice",role:"status",children:[p.error||o("\u5DF2\u505C\u6B62","Stopped")," ",T===k.length-1&&(0,ge.jsx)(Le,{icon:"refresh",label:o("\u91CD\u8BD5","Retry"),onClick:()=>g(p.task,void 0,p)})]}),p.status==="done"&&(0,ge.jsxs)("div",{className:"kp-answer-meta",children:[(0,ge.jsx)("button",{className:"kp-text",onClick:()=>s(t,p.task.filePath,void 0,p.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:p.task.filePath?o("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):o("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ge.jsx)("small",{children:p.model}),(0,ge.jsx)(Le,{icon:"copy",label:o("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>h(await vt(p.answer)?o("\u5DF2\u590D\u5236","Copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),V=p.question||p.task.label;return T===k.length-1?(0,ge.jsxs)("article",{ref:D,children:[(0,ge.jsx)("h4",{children:V}),x]},T):(0,ge.jsxs)("details",{className:"kp-prior",children:[(0,ge.jsx)(Ye,{children:V}),x]},T)}),a&&(0,ge.jsx)(kr,{choices:a,current:e,busy:!!Q,showSuggestions:l,t:o,send:g})]})]})}var Me=require("react");var $=require("react/jsx-runtime");function aa(t){let r=[],i=[],a=[];function e(){for(let n=0;n<Math.max(i.length,a.length);n++)r.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of t)n.type==="-"?(a.length&&e(),i.push(n)):n.type==="+"?a.push(n):(e(),r.push({left:n,right:n}));return e(),r}function mn(t,r=1e3){let i=Math.max(140,Math.min(360,r-220));return Math.min(i,Math.max(140,t))}function ia(t){let r=0;for(let i of t)r+=i==="	"?4:1;return r}function oa(t){return Math.abs(t-50)<=3.5?50:t}function sa({lines:t,wrap:r,split:i,tableWidth:a,onSplit:e,onEnsureWrap:n,t:l,onCopyLine:s}){let u=(0,Me.useMemo)(()=>aa(t),[t]),o=(0,Me.useRef)(),m=r?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,$.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,$.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:m,children:[(0,$.jsxs)("colgroup",{children:[(0,$.jsx)("col",{style:r?{width:`${i}%`}:{width:"50%"}}),(0,$.jsx)("col",{style:r?{width:`${100-i}%`}:{width:"50%"}})]}),(0,$.jsx)("thead",{children:(0,$.jsxs)("tr",{children:[(0,$.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,$.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,$.jsx)("tbody",{children:u.map(({left:h,right:f},b)=>(0,$.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":f?.newNo,children:[h,f].map((k,C)=>(0,$.jsx)("td",{"data-change":k?.type,children:(0,$.jsxs)("div",{className:"kp-paired-line",children:[k?(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>s(k),children:C===0?k.oldNo:k.newNo}):(0,$.jsx)("span",{}),(0,$.jsxs)("code",{children:[k?.type==="-"?"\u2212 ":k?.type==="+"?"+ ":"",k?.text]})]})},C))},b))})]}),(0,$.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${r?i:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),r||n(),h.currentTarget.setPointerCapture(h.pointerId);let f=h.currentTarget.parentElement?.getBoundingClientRect();f&&(o.current={id:h.pointerId,rect:f})},onPointerMove:h=>{let f=o.current;if(!f||f.id!==h.pointerId)return;let b=(h.clientX-f.rect.left)/f.rect.width*100;e(Math.min(80,Math.max(20,oa(b))))},onPointerUp:h=>{o.current?.id===h.pointerId&&(o.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let f=h.shiftKey?8:2,b;if(h.key==="Home")b=20;else if(h.key==="End")b=80;else if(h.key==="ArrowLeft")b=i-f;else if(h.key==="ArrowRight")b=i+f;else return;h.preventDefault(),r||n(),e(Math.min(80,Math.max(20,b)))}})]})}function Tn({mail:t,path:r,selectPath:i,lineJump:a,mode:e,setMode:n,notify:l,t:s}){let u=t.patch.files,o=e==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,Me.useState)(u.length>1&&!a),[f,b]=(0,Me.useState)(()=>_e("diff-wrap",!1)),[k,C]=(0,Me.useState)(()=>{let N=Number(_e("diff-split",50));return Number.isFinite(N)?Math.min(80,Math.max(20,N)):50}),R=(0,Me.useRef)(_e("diff-scroll/"+t.id,{})),D=(0,Me.useRef)(null),L=(0,Me.useRef)(null),[q,te]=(0,Me.useState)(()=>{let N=Number(_e("diff-tree-width",220));return mn(Number.isFinite(N)?N:220)}),[_,Q]=(0,Me.useState)(!1),P=(0,Me.useRef)(),g=(0,Me.useMemo)(()=>{let N=new Map;for(let Z of u){let oe=Z.path.lastIndexOf("/"),re=oe<0?"./":Z.path.slice(0,oe+1),Ne=N.get(re);Ne?Ne.push(Z):N.set(re,[Z])}return[...N]},[u]),p=u.find(N=>N.path===r)||u[0],T=(0,Me.useMemo)(()=>{if(!p)return 50;let N=16;for(let Z of p.hunks)for(let oe of Z.lines)N=Math.max(N,ia((oe.type===" "?"+":oe.type)+" "+oe.text));return(N+9)*2},[p]),[x,V]=(0,Me.useState)(700),[Y,w]=(0,Me.useState)(0),I=(0,Me.useRef)(null),ae=(0,Me.useRef)(!1);(0,Me.useLayoutEffect)(()=>{I.current&&p&&(I.current.scrollLeft=0,I.current.scrollTop=R.current[p.path]||0)},[p?.path]);function F(N){if(!p||N<0||N>=p.hunks.length)return;let Z=p.hunks.slice(0,N+1).reduce((oe,re)=>oe+re.lines.length,0);V(oe=>Math.max(oe,Z)),ae.current=!0,w(N)}(0,Me.useEffect)(()=>{if(ae.current){ae.current=!1;let N=I.current?.querySelector('[data-hunk="'+Y+'"]');N&&(N.open=!0,N.scrollIntoView({block:"start"}))}},[Y,x]),(0,Me.useEffect)(()=>{V(700),w(0)},[p?.path]);let j=N=>{let Z=Math.min(80,Math.max(20,N));C(Z),Ae("diff-split",Z)},be=N=>{let Z=mn(Math.round(N),D.current?.clientWidth??1e3);te(Z),Ae("diff-tree-width",Z)};if((0,Me.useEffect)(()=>{if(!a||p?.path!==a.path)return;let N=p.hunks.findIndex(oe=>oe.lines.some(re=>(a.side==="old"?re.oldNo:re.newNo)===a.line));if(N<0)return;F(N),D.current&&D.current.clientWidth<=620&&h(!1);let Z=requestAnimationFrame(()=>{let oe=a.side||"new",re=I.current?.querySelector(`[data-${oe}-line="${a.line}"]`);if(re){let Ne=re.closest("details");Ne&&(Ne.open=!0),re.tabIndex=-1,re.focus({preventScroll:!0}),(re.querySelector(`td:nth-child(${oe==="old"?1:2}) .kp-paired-line > span`)||re).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(Z)},[a,p?.path,e]),!p)return(0,$.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let pe=async N=>{N&&l(await vt(N)?s("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):s("\u590D\u5236\u5931\u8D25","Copy failed"))},je=N=>{let Z=N?.newNo??N?.oldNo;Z!==void 0&&pe(`${p.path}:${Z}`)},we=x,se=p.hunks.reduce((N,Z)=>N+Z.lines.length,0);return(0,$.jsxs)("section",{className:"kp-changes",children:[(0,$.jsxs)("div",{className:"kp-change-toolbar",children:[(0,$.jsxs)("button",{ref:L,"aria-expanded":m,onClick:()=>h(!m),title:s("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,$.jsx)(O,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,$.jsx)("small",{children:u.length})]}),p.hunks.length>1&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("button",{disabled:!Y,onClick:()=>F(Y-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,$.jsxs)("small",{children:[Y+1,"/",p.hunks.length]}),(0,$.jsx)("button",{disabled:Y===p.hunks.length-1,onClick:()=>F(Y+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,$.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,$.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"data-tooltip":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":f,onClick:()=>{Ae("diff-wrap",!f),b(!f)},children:[(0,$.jsx)(O,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,$.jsx)("button",{"aria-label":o,"data-tooltip":o,onClick:()=>n(e==="split"?"unified":"split"),children:(0,$.jsx)(O,{name:e==="split"?"split":"unified"})}),(0,$.jsx)("button",{"data-tooltip":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{pe(p.path)},children:(0,$.jsx)(O,{name:"copy"})}),(0,$.jsx)("button",{"data-tooltip":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>rn(pn(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,$.jsx)(O,{name:"download"})})]}),(0,$.jsxs)("div",{className:"kp-diff-workspace",ref:D,"data-tree-dragging":_||void 0,style:{"--kp-file-tree-width":q+"px"},children:[(0,$.jsx)("nav",{hidden:!m,ref:N=>{N&&(N.inert=!m)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:g.map(([N,Z])=>(0,$.jsxs)("details",{open:!0,children:[(0,$.jsx)(Ye,{title:N,children:N}),Z.map(oe=>(0,$.jsxs)("button",{"aria-current":oe.path===p.path,title:oe.path,onClick:()=>{i(oe.path),D.current&&D.current.clientWidth<=620&&(h(!1),L.current?.focus({preventScroll:!0}))},children:[(0,$.jsx)(O,{name:"files",size:12}),oe.path.split("/").pop()]},oe.path))]},N))}),(0,$.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":s("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:s("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":q,onPointerDown:N=>{!N.isPrimary||N.button!==0||(N.preventDefault(),N.currentTarget.setPointerCapture(N.pointerId),P.current={id:N.pointerId,startX:N.clientX,startWidth:q,workspaceWidth:D.current?.clientWidth??1e3},Q(!0))},onPointerMove:N=>{let Z=P.current;!Z||Z.id!==N.pointerId||be(mn(Z.startWidth+N.clientX-Z.startX,Z.workspaceWidth))},onPointerUp:N=>{P.current?.id===N.pointerId&&(P.current=void 0,Q(!1))},onLostPointerCapture:()=>{P.current=void 0,Q(!1)},onDoubleClick:()=>be(220),onKeyDown:N=>{let Z=N.shiftKey?32:12,oe=Math.max(140,Math.min(360,(D.current?.clientWidth??1e3)-220)),re;if(N.key==="Home")re=140;else if(N.key==="End")re=oe;else if(N.key==="ArrowLeft")re=q-Z;else if(N.key==="ArrowRight")re=q+Z;else return;N.preventDefault(),be(mn(re,D.current?.clientWidth??1e3))}}),(0,$.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!f,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:I,onScroll:N=>{!N.currentTarget.clientHeight||R.current[p.path]===N.currentTarget.scrollTop||(R.current[p.path]=N.currentTarget.scrollTop,Ae("diff-scroll/"+t.id,R.current))},children:[(0,$.jsxs)("div",{className:"kp-file-meta",children:[(0,$.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[p.status]}),(0,$.jsxs)("code",{children:[p.oldPath!==p.newPath&&p.status==="renamed"?p.oldPath+" \u2192 ":"",p.path]}),(0,$.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),(0,$.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),!p.hunks.length&&(0,$.jsx)("p",{children:p.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),p.hunks.map((N,Z)=>{if(we<=0)return null;let oe=N.lines.slice(0,we);return we-=oe.length,(0,$.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":Z,children:[(0,$.jsxs)(Ye,{children:["@@ \u2212",N.oldStart,",",N.oldLines," +",N.newStart,",",N.newLines," @@ ",N.header]}),(0,$.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,$.jsx)(sa,{lines:oe,wrap:f,split:k,tableWidth:T,onSplit:j,onEnsureWrap:()=>{b(!0),Ae("diff-wrap",!0)},t:s,onCopyLine:je}):(0,$.jsx)("table",{children:(0,$.jsx)("tbody",{children:oe.map((re,Ne)=>(0,$.jsxs)("tr",{"data-old-line":re.oldNo,"data-new-line":re.newNo,children:[(0,$.jsx)("th",{children:re.oldNo!==void 0&&(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${p.path}:${re.oldNo}`)},children:re.oldNo})}),(0,$.jsx)("th",{children:re.newNo!==void 0&&(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${p.path}:${re.newNo}`)},children:re.newNo})}),(0,$.jsxs)("td",{"data-change":re.type,children:[re.type," ",re.text]})]},Ne))})})})]},p.path+"/"+Z)}),x<se&&(0,$.jsx)("button",{className:"kp-btn",onClick:()=>V(N=>N+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,$.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var S=require("react/jsx-runtime");function la({id:t,filename:r,t:i,notify:a}){let[e,n]=(0,ve.useState)(),[l,s]=(0,ve.useState)("");(0,ve.useEffect)(()=>{let o=new AbortController;return me("raw.get",{id:t},o.signal).then(m=>{o.signal.aborted||n(m)}).catch(m=>{o.signal.aborted||s(ke(m,i))}),()=>o.abort()},[t]);async function u(o){a(await vt(o)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,S.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,S.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),"data-tooltip":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>u(t),children:[(0,S.jsx)(O,{name:"hash",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),"data-tooltip":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>u("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,S.jsx)(O,{name:"link",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),"data-tooltip":i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&u(e.raw),children:[(0,S.jsx)(O,{name:"copy",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,S.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),"data-tooltip":i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&rn(r,e.raw,"message/rfc822"),children:[(0,S.jsx)(O,{name:"download",size:14}),(0,S.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,S.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,S.jsx)("p",{children:l||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function pa({label:t}){return(0,S.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,S.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-sr-only",children:t})]})}function vr({compareFrom:t,openLetter:r,id:i,row:a,box:e,t:n,locale:l,select:s,selectPart:u,notify:o,active:m,onReady:h,aiOpen:f,closeAi:b,overlay:k,divider:C,parent:R,back:D}){let[L,q]=(0,ve.useState)(),[te,_]=(0,ve.useState)(""),[Q,P]=(0,ve.useState)(0),[g]=(0,ve.useState)(()=>_e("position/"+i,{})),[p,T]=(0,ve.useState)(t?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(g.tab||"")?g.tab:"letter"),[x,V]=(0,ve.useState)(g.file),[Y,w]=(0,ve.useState)(!1),I=(0,ve.useId)(),ae=(0,ve.useRef)(g.positions||{}),F=p==="files"?p+"/"+(x||""):p,j=e.diffMode,be=E=>{e.setDiffMode(E),Wt({diffMode:E})},[pe,je]=(0,ve.useState)(p==="thread"),[we,se]=(0,ve.useState)(p==="files"),[N,Z]=(0,ve.useState)(p==="letter"),[oe,re]=(0,ve.useState)(!1),[Ne,Ze]=(0,ve.useState)(""),[y,X]=(0,ve.useState)(!1);(0,ve.useEffect)(()=>{f&&L?.mail&&X(!0)},[f,L?.mail]),(0,ve.useEffect)(()=>{m&&h(L?.mail?i:void 0)},[m,h,i,L?.mail]);let ne=(0,ve.useRef)(),ue=(0,ve.useRef)(null);(0,ve.useEffect)(()=>{let E=new AbortController;return _(""),it({id:i,fetch:!0},E.signal).then(M=>{E.signal.aborted||(q(M),_(M.error||""))}).catch(M=>{E.signal.aborted||_(ke(M,n))}),()=>E.abort()},[i,Q]),(0,ve.useEffect)(()=>()=>ne.current?.abort(),[]),(0,ve.useLayoutEffect)(()=>{if(!L)return;p==="thread"&&je(!0),p==="files"&&se(!0),p==="letter"&&Z(!0);let E=ue.current;E&&(E.scrollTop=ae.current[F]||0),Ae("position/"+i,{tab:p,file:x,positions:ae.current})},[p,F,L,x,i,pe,we,N]);let de=L?.summary,ce=L?.mail,Te=e.settings.aiLanguage==="auto"?l:e.settings.aiLanguage,H=de?.baseSubject||(a.id===i?a.title:""),ie=!!e.flags.favorite[i.toLowerCase()],Ce=!!e.flags.read?.[i.toLowerCase()],ze=e.flags.watch?.[i.toLowerCase()]!==void 0,Re=L?.thread,st=ce?.patch.files||[],tt=L?.revisions?.items||[],qe=L?.seriesParts||[],$t={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},nt=[["letter",n("\u6B63\u6587","Letter")]];nt.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(Re?.count??1)-1)]),(st.length||!L)&&nt.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),st.length]),(tt.length>1||(de?.patchVersion??a.version??0)>1)&&nt.push(["versions",n("\u7248\u672C","Versions"),tt.length]),nt.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let ct={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+H,citationHint:ce&&ce.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Pt(ce).slice(0,8).map((E,M)=>"P"+(M+1)+"="+E.text.slice(0,75)).join(" | "):void 0},It={action:"explain",scope:"series",label:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length,source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length},dt={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Re?.count??0)},St={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:x||st[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:x||st[0]?.path||""},ut={mail:ct,...ce?.isPatch?{patch:ct}:{discuss:ct},...qe.length>1?{series:It}:{},...(Re?.count??0)>1?{thread:dt}:{},...p==="files"&&St.filePath?{file:St}:{}},lt=(e.settings.followUpPrompts??Xt(n)).flatMap(E=>{if(!E.visible)return[];let M=ut[E.scope];return M?[{...M,label:E.text}]:[]}),rt=p==="files"?St:p==="thread"?dt:ct,ft=[...Re?.flat.map(E=>E.summary)??[],...qe],Oe=Array.from(new Map([...de?[de]:[],...ft].map(E=>[E.id,{id:E.id,title:E.baseSubject||E.subject,author:E.fromName}])).values()),[$e,Ke]=(0,ve.useState)(),[Ie,Ve]=(0,ve.useState)("");function Et(E){Ve(E.location.path),Ke(E)}function zt(){let E=$e?.origin;Ke(void 0),requestAnimationFrame(()=>E?.focus({preventScroll:!0}))}let[mt,wt]=(0,ve.useState)();function At(E,M,B,G){if(M&&st.some(J=>J.path===M))A(M),B&&wt({path:M,line:B,sequence:Date.now()});else if(E===i)T("letter"),requestAnimationFrame(()=>{let J=(B?ue.current?.querySelector('[data-paragraph="'+(B-1)+'"]'):void 0)||Array.from(ue.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(W=>G&&W.textContent?.includes(G));J&&(J.tabIndex=-1,J.focus(),J.scrollIntoView({block:"center"}))});else{let J=Oe.find(W=>W.id===E)||Re?.flat.find(W=>W.id===E)?.summary;J&&s(E,"title"in J?J.title:J.baseSubject)}k&&b()}let c={...ct,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",ct.citationHint].filter(Boolean).join(`
`)};function A(E){V(E),T("files")}async function le(){if(ne.current)return;let E=new AbortController;ne.current=E,re(!0),Ze("");try{let M=await me("thread.load",{id:i,fetchRemote:!0},E.signal);if(E.signal.aborted)return;if(M.error&&Ze(M.error),M.thread&&q(B=>B&&{...B,thread:M.thread}),M.thread&&!M.error){let B=await it({id:i,fetch:!1},E.signal);E.signal.aborted||q({...B,thread:M.thread})}}catch(M){E.signal.aborted||Ze(ke(M,n))}finally{ne.current=void 0,E.signal.aborted||re(!1)}}let fe=ce?.fromName||de?.fromName||(i===a.id?a.author:""),Se=ce?.fromEmail||de?.fromEmail||(i===a.id?a.authorEmail:""),Qe=fe&&Se&&fe!==Se?`${fe} <${Se}>`:Se||fe,ht=ce?.mime?.to??ce?.to??de?.to??[],Mt=ce?.mime?.cc??[],Nt=ce?.rawHeaders?.find(([E])=>E.toLowerCase()==="date")?.[1]||Ct(de?.date||(i===a.id?a.date:0),l);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("div",{hidden:!!$e,className:"kp-primary-column","data-covered":k&&f,ref:E=>{E&&(E.inert=k&&f)},children:[R&&(0,S.jsxs)("button",{className:"kp-return",onClick:D,children:[(0,S.jsx)(O,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),R]}),(0,S.jsxs)("header",{className:"kp-letterhead",children:[(0,S.jsx)("h2",{children:(0,S.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Y,"aria-controls":I,"data-tooltip":Y?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>w(!Y),children:[(0,S.jsx)("span",{children:H||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,S.jsx)(O,{name:"right",size:15})]})}),(0,S.jsxs)("div",{className:"kp-byline",children:[(0,S.jsx)("span",{className:"kp-sender",title:de?.fromEmail,children:fe}),(0,S.jsx)("span",{children:"\xB7"}),(0,S.jsx)("span",{className:"kp-origin",children:de?.list||a.list}),(0,S.jsx)("time",{children:Ct(de?.date||a.date,l)}),(0,S.jsxs)("span",{className:"kp-type",children:[(0,S.jsx)(an,{type:de?.type||a.type,version:de?.patchVersion,t:n}),de?.patchTotal?" \xB7 "+(de.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+de.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+de.patchTotal+" patches"):n("\u7B2C "+de.patchIndex+" \u4E2A\uFF0C\u5171 "+de.patchTotal+" \u4E2A","Patch "+de.patchIndex+" of "+de.patchTotal)):""]}),(0,S.jsx)("span",{className:"kp-flex"}),(0,S.jsx)(Le,{icon:"star",label:ie?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:ie,onClick:()=>{e.favorite(i,!ie)}}),(0,S.jsx)(Le,{icon:"check",label:Ce?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:Ce,onClick:()=>{e.markRead(i,!Ce)}}),(0,S.jsx)(Le,{icon:"bell",label:ze?n("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):n("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:ze,onClick:()=>{e.watch(i,!ze)}}),(0,S.jsx)(Le,{icon:"hash",label:n("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let E=await vt(i);o(E?n("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)(Le,{icon:"link",label:n("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let E=await vt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");o(E?n("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,S.jsx)(O,{name:"external"})})]}),(0,S.jsx)("div",{id:I,children:(0,S.jsx)(xt,{open:Y,children:(0,S.jsxs)("dl",{className:"kp-address-details",children:[Qe&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,S.jsx)("dd",{children:Qe})]}),ht.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,S.jsx)("dd",{children:ht.join(", ")})]}),Mt.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,S.jsx)("dd",{children:Mt.join(", ")})]}),(0,S.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,S.jsx)("dd",{children:Nt})]})})})]}),(0,S.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[nt.map(([E,M,B])=>(0,S.jsxs)("button",{disabled:!L&&E!=="letter",className:"kp-view-button","aria-label":B?M+" ("+B+")":M,"aria-pressed":p===E,onClick:()=>T(E),children:[(0,S.jsx)(O,{name:$t[E],size:14}),(0,S.jsx)("span",{children:M}),!!B&&(0,S.jsx)("small",{children:B})]},E)),(0,S.jsx)("span",{className:"kp-flex"})]}),(0,S.jsx)("div",{className:"kp-reading-layout",children:(0,S.jsxs)("div",{className:"kp-letter-scroll",ref:ue,onScroll:E=>{!L||!E.currentTarget.clientHeight||(ae.current[F]=E.currentTarget.scrollTop,Ae("position/"+i,{tab:p,file:x,positions:ae.current}))},children:[te&&(0,S.jsxs)("div",{className:"kp-notice",role:"alert",children:[te," ",(0,S.jsx)("button",{onClick:()=>P(E=>E+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(N||p==="letter")&&(0,S.jsx)("div",{className:"kp-document",hidden:p!=="letter",children:ce?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(hr,{inspect:Et,mail:ce,images:e.settings.loadRemoteImages,language:Te,visible:m&&p==="letter",budget:e.settings.aiContextBudget,t:n,notify:o},i+Te),(0,S.jsx)(nr,{mail:ce,parts:qe,select:u,showFile:A,t:n})]}):te?(0,S.jsx)("p",{className:"kp-muted",children:de?.excerpt}):(0,S.jsx)(pa,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(p==="thread"||pe)&&(0,S.jsx)("div",{hidden:p!=="thread",children:(0,S.jsx)(gr,{inspect:Et,visible:m&&p==="thread",language:Te,budget:e.settings.aiContextBudget,thread:Re,id:i,locale:l,t:n,busy:oe,error:Ne,load:le,open:E=>{if(E===i){T("letter");return}let M=Re?.flat.find(B=>B.id===E)?.summary;s(E,M?.baseSubject||M?.subject,M?Yt({kind:"mail",summary:M,favorite:!!e.flags.favorite[E.toLowerCase()],replyCount:0,isReply:!!M.inReplyTo}):void 0)}},i+Te)}),(p==="files"||we)&&ce&&(0,S.jsx)("div",{className:"kp-diff-view",hidden:p!=="files",children:(0,S.jsx)(Tn,{mail:ce,t:n,notify:o,path:x,selectPath:V,lineJump:mt,mode:j,setMode:be})}),p==="versions"&&ce&&(0,S.jsx)(pr,{mail:ce,items:tt,compareFrom:t,t:n,select:s,original:()=>{T("letter"),requestAnimationFrame(()=>ue.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),p==="raw"&&(0,S.jsx)(la,{id:i,filename:pn(de||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:o})]})})]}),$e&&(0,S.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":k&&f,ref:E=>{E&&(E.inert=k&&f)},children:[(0,S.jsxs)("button",{className:"kp-return",onClick:zt,children:[(0,S.jsx)(O,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,S.jsx)("h3",{children:$e.mail.subject}),(0,S.jsx)("div",{className:"kp-diff-view",children:(0,S.jsx)(Tn,{mail:$e.mail,path:Ie,selectPath:Ve,mode:j,setMode:be,notify:o,t:n,lineJump:$e.location})})]}),C,(f||y)&&L?.mail&&(0,S.jsx)("aside",{hidden:!f,ref:E=>{E&&(E.inert=!f)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,S.jsx)(br,{id:i,timeline:L&&(0,S.jsx)(Xn,{data:L,lists:e.settings.watchedLists,language:Te,locale:l,budget:e.settings.aiContextBudget,t:n,open:s}),initial:c,choices:lt,current:rt,evidence:Oe,showSuggestions:e.settings.showFollowUpSuggestions!==!1,viewSource:At,language:Te,t:n,notify:o,close:b},i+Te+e.settings.aiModel+e.settings.aiProvider)})]})}var xr=`.kp {
  --kp-control-radius: var(--dsw-radius-sm, 7px);
  --kp-card-radius: var(--dsw-radius-md, 12px);
  --ink: var(--dsw-alias-label-primary, CanvasText);
  --muted: var(--dsw-alias-label-secondary, GrayText);
  --paper: var(--dsw-alias-bg-base, Canvas);
  --line: var(--dsw-alias-border-l1, color-mix(in srgb, CanvasText 12%, Canvas));
  --tint: var(--dsw-alias-bg-layer-1, var(--paper));
  --accent: var(--dsw-alias-brand-primary, var(--ink));
  --soft: var(--dsw-alias-button-ghost-active-fill, var(--dsw-alias-bg-layer-2, var(--line)));
  --mono: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, monospace);
  container: kp-workspace / inline-size;
  height: 100%;
  min-height: 0;
  min-width: 0;
  color: var(--ink);
  background: var(--paper);
  font: 13px/1.5 var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
}
.kp *,
.kp *::before,
.kp *::after {
  box-sizing: border-box;
}
.kp :where(button, input, select, textarea) {
  font: inherit;
  color: inherit;
}
.kp button,
.kp select,
.kp summary {
  cursor: pointer;
}
.kp button {
  background: none;
  border: 0;
}
.kp button:disabled {
  cursor: default;
  opacity: 0.55;
}
.kp :where(button, a, summary, input[type='checkbox']):focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--accent));
  outline-offset: -2px;
}
.kp svg {
  flex: none;
  vertical-align: middle;
}
.kp .kp-flex {
  flex: 1;
  min-width: 0;
}
.kp h1,
.kp h2,
.kp h3,
.kp p {
  margin: 0;
}
.kp code,
.kp pre {
  font-family: var(--mono);
}
.kp-space {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  position: relative;
  padding-top: max(14px, var(--dsh-frame-top-clearance, 0px));
}
.kp-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  min-height: 38px;
  flex: none;
  border-bottom: 1px solid var(--line);
}
.kp-sync-state {
  font-size: 11px;
  color: var(--muted);
  white-space: nowrap;
}
.kp-search-row {
  flex: 1;
  min-width: 0;
}
.kp-bar .kp-scope {
  margin: 0;
  width: auto;
  flex: 0 1 auto;
  gap: 4px;
}
.kp-bar .kp-scope select {
  font: inherit;
  font-weight: 550;
  max-width: 145px;
  width: clamp(88px, 12cqw, 140px);
}
.kp .kp-tool {
  width: 26px;
  height: 26px;
  line-height: 1;
  padding: 0;
  border-radius: 6px;
  display: inline-grid;
  place-items: center;
  color: var(--muted);
  background: transparent;
  text-decoration: none;
  position: relative;
}
.kp .kp-tool:hover,
.kp .kp-tool[aria-pressed='true'] {
  color: var(--accent);
  background: var(--soft);
}
.kp-layout {
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
.kp-inbox {
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: var(--kp-inbox-width, 340px);
  flex: none;
  background: var(--tint);
  border-right: 1px solid var(--line);
}
.kp-inbox-tools {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-bottom: 1px solid var(--line);
  flex: none;
}
.kp-inbox-tools .kp-scopes {
  flex: 1;
  min-width: 0;
  flex-wrap: wrap;
}
.kp-inbox-tools .kp-scope-choice {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-height: 26px;
  white-space: nowrap;
}
.kp-inbox-tools .kp-scopes .kp-scope-choice {
  padding: 2px 5px;
}
.kp-scope {
  display: flex;
  gap: 8px;
  align-items: center;
  width: fit-content;
  max-width: 100%;
  margin: 0 0 13px;
  color: var(--accent);
}
.kp-scope select {
  appearance: none;
  font-weight: 640;
  font-size: 16px;
  color: var(--ink);
  background: transparent;
  border: 0;
  min-width: 0;
  max-width: 200px;
}
.kp-scope option,
.kp-scope optgroup {
  color: var(--ink);
  background: var(--paper);
}
.kp-search-row,
.kp-scopes,
.kp-tools,
.kp-section-head,
.kp-reader-nav,
.kp-letter-type,
.kp-byline,
.kp-tabs,
.kp-row-source,
.kp-row-meta,
.kp-change-toolbar,
.kp-file-meta,
.kp-inline-state,
.kp-dialog-tabs,
.kp-input-pair {
  display: flex;
  align-items: center;
  gap: 7px;
}
.kp-search {
  position: relative;
  flex: 1;
  min-width: 0;
  display: block;
  color: var(--muted);
}
.kp-search > svg {
  position: absolute;
  left: 8px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.kp-search-kbd {
  position: absolute;
  right: 7px;
  top: 50%;
  transform: translateY(-50%);
  padding: 0 4px;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--paper);
  color: var(--muted);
  font: 11px/1.4 var(--mono);
  pointer-events: none;
}
.kp .kp-search input {
  width: 100%;
  min-width: 0;
  height: 28px;
  appearance: none;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  padding: 0 26px 0 30px;
  color: var(--ink);
  background: var(--dsw-alias-bg-layer-2, var(--paper));
  font: inherit;
  font-size: 12px;
}
.kp input:not([type='checkbox']):focus,
.kp select:focus,
.kp textarea:focus {
  outline: none;
  box-shadow: none;
  border-color: var(--dsw-focus-ring-color, var(--accent));
}
.kp .kp-scope:focus-within {
  outline: 1px solid var(--dsw-focus-ring-color, var(--accent));
  outline-offset: 0;
  border-radius: var(--kp-control-radius);
}
.kp input::placeholder {
  color: var(--dsw-alias-label-tertiary, var(--muted));
}
.kp-scopes {
  gap: 4px;
  margin-top: 0;
}
.kp-scopes button:not(.kp-tool),
.kp-dialog-tabs button {
  font-size: 12px;
  border-radius: 6px;
  padding: 4px 10px;
  color: var(--muted);
}
.kp-scopes button[aria-pressed='true'],
.kp-dialog-tabs button[aria-pressed='true'] {
  color: var(--accent);
  background: var(--soft);
  font-weight: 600;
}
.kp-inbox-scroll,
.kp-letter-scroll {
  min-height: 0;
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
}
.kp-day {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 21px;
  padding: 0 12px;
  color: var(--muted);
  font-size: 11px;
  background: var(--tint);
  border-bottom: 1px solid var(--line);
}
.kp .kp-mail-row {
  width: 100%;
  text-align: left;
  display: block;
  padding: 5px 10px 5px 7px;
  border-bottom: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
}
.kp-mail-row:hover {
  background: var(--dsw-alias-button-ghost-hover-fill, var(--tint));
}
.kp-row-meta {
  display: flex;
  align-items: baseline;
  gap: 5px;
  min-width: 0;
}
.kp-subject {
  font-size: 12.5px;
  line-height: 16px;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
}
.kp-subject strong {
  font-weight: 550;
}
.kp-unread-dot {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin-inline-end: 4px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--kind, var(--accent)) 80%, #171b20);
  vertical-align: middle;
}
.kp-watch-new {
  display: inline-block;
  width: 5px;
  height: 5px;
  border-radius: 2px;
  background: var(--dsw-alias-state-warning-primary, #b57d4b);
  box-shadow: 0 0 0 2px var(--paper);
}
.kp-mail-row[data-unread='true'] .kp-subject strong {
  font-weight: 650;
}
.kp-row-preview {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
  margin-block: 3px;
  color: var(--muted);
  font-size: 12px;
  line-height: 16px;
}
.kp-row-diff {
  display: flex;
  gap: 5px;
  align-items: center;
  margin-block: 3px;
  color: var(--muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.kp-row-diff code {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.kp-row-diff > span {
  flex: none;
}
.kp .kp-subject .kp-kind-label {
  margin-inline-end: 5px;
  font-size: 11px;
  vertical-align: top;
}
.kp-row-meta {
  align-items: center;
  font-size: 11px;
  color: var(--muted);
  line-height: 14px;
  margin-top: 2px;
  white-space: nowrap;
}
.kp-row-meta b {
  font-weight: 550;
  flex: none;
}
.kp-row-meta .kp-row-author,
.kp-row-meta .kp-row-archive {
  overflow: hidden;
  text-overflow: ellipsis;
}
.kp-row-meta time,
.kp-row-meta small {
  flex: none;
  font-variant-numeric: tabular-nums;
}
.kp-row-meta small {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-size: 11px;
}
.kp-compact .kp-mail-row {
  padding-block: 3px;
}
.kp-compact .kp-subject {
  -webkit-line-clamp: 1;
}
.kp-load-more,
.kp-list-state {
  display: block;
  text-align: center;
  width: 100%;
  padding: 16px;
  color: var(--muted);
  font-size: 12px;
}
.kp .kp-new,
.kp-search-scope {
  padding: 7px 15px;
  background: var(--soft);
  color: var(--accent);
  font-size: 11px;
}
.kp-search-scope {
  display: flex;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
}
.kp-search-scope button {
  text-decoration: underline;
}
.kp-search-actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted);
}
.kp-reader {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
}
.kp-focused .kp-inbox {
  display: none;
}
.kp-return {
  align-self: flex-start;
  margin: 3px 11px 0;
  padding: 2px 4px;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 11px;
  color: var(--muted);
}
.kp-letterhead {
  padding: 10px 16px 3px;
}
.kp-letterhead h2 {
  font-size: clamp(16px, 2.2cqw, 20px);
  font-weight: 600;
  line-height: 1.28;
  overflow-wrap: anywhere;
}
.kp .kp-header-toggle {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  padding: 0;
  text-align: start;
  font: inherit;
  color: inherit;
  border-radius: var(--kp-control-radius);
}
.kp-header-toggle > span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.kp-header-toggle svg {
  color: var(--muted);
}
.kp-header-toggle[aria-expanded='true'] svg {
  transform: rotate(90deg);
}
.kp-address-details {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-content: start;
  gap: 4px 10px;
  margin: 4px 0;
  padding: 7px 9px;
  max-height: min(12rem, 25vh);
  overflow: auto;
  overscroll-behavior: contain;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  font-size: 12px;
}
.kp-address-details dt {
  color: var(--muted);
}
.kp-address-details dd {
  margin: 0;
  overflow-wrap: anywhere;
  user-select: text;
}
.kp-byline {
  margin-top: 3px;
  min-height: 24px;
  gap: 6px;
  flex-wrap: wrap;
  color: var(--muted);
  font-size: 11px;
}
.kp-sender {
  color: var(--ink);
  font-weight: 550;
}
.kp-origin {
  font-family: var(--mono);
}
.kp-type {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  line-height: 15px;
}
.kp-thread time,
.kp-section-head small,
.kp-related small {
  font-size: 11px;
  color: var(--muted);
  font-weight: 400;
}
.kp-tabs {
  border-bottom: 1px solid var(--line);
  padding: 0 16px;
  gap: 14px;
  flex: none;
  overflow-x: auto;
}
.kp-tabs {
  gap: 2px;
}
.kp-tabs .kp-tool {
  width: auto;
  min-width: 32px;
  height: 31px;
  padding: 0 7px;
  border-radius: 0;
  border-bottom: 2px solid transparent;
}
.kp-tabs .kp-tool[aria-pressed='true'] {
  border-color: var(--accent);
  color: var(--ink);
}
.kp .kp-tool {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex: none;
}
.kp .kp-tool:has(small) {
  width: auto;
  min-width: 32px;
  padding-inline: 5px;
}
.kp [data-tooltip] {
  position: relative;
}
.kp [data-tooltip]::after {
  content: attr(data-tooltip);
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  z-index: 80;
  padding: 4px 8px;
  border-radius: 5px;
  background: color-mix(in srgb, #171b20 92%, transparent);
  color: #fff;
  font: 11px/1.35 var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-2px);
  transition: opacity 90ms ease, transform 90ms ease, visibility 0s linear 90ms;
  box-shadow: 0 2px 8px #0003;
}
.kp [data-tooltip]:hover::after,
.kp [data-tooltip]:focus-visible::after {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
  transition-delay: 60ms;
}
.kp [data-tooltip][data-tooltip-align='start']::after {
  right: auto;
  left: 0;
}
.kp-question [data-tooltip]::after {
  top: auto;
  bottom: calc(100% + 6px);
  transform: translateY(2px);
}
.kp-question [data-tooltip]:hover::after,
.kp-question [data-tooltip]:focus-visible::after {
  transform: translateY(0);
}
.kp-raw-tools [data-tooltip]::after {
  right: auto;
  left: 0;
}
.kp-answer-meta [data-tooltip]::after,
.kp-inline-state [data-tooltip]::after {
  top: auto;
  bottom: calc(100% + 6px);
  transform: translateY(2px);
}
.kp-answer-meta [data-tooltip]:hover::after,
.kp-answer-meta [data-tooltip]:focus-visible::after,
.kp-inline-state [data-tooltip]:hover::after,
.kp-inline-state [data-tooltip]:focus-visible::after {
  transform: translateY(0);
}
.kp-tool small {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.kp-syncing svg {
  animation: kp-spin 1.4s linear infinite;
}
.kp-document,
.kp-changes {
  padding: 10px 16px 24px;
  width: 100%;
}
.kp-prose,
.kp-analysis .lr-md {
  font-size: 13px;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.kp-prose p,
.kp-analysis p {
  margin: 0 0 0.6em;
}
.kp-prose pre,
.kp-prose details,
.kp-analysis pre,
.kp-raw {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font-size: 12px;
}
.kp pre {
  max-width: 100%;
  overflow: auto;
}
.kp-prose img {
  max-width: 100%;
}
.kp-prose details {
  margin: 10px 0;
  border-left: 2px solid var(--line);
  padding-left: 12px;
  color: var(--muted);
}
.kp-prose a,
.kp-analysis a {
  color: var(--accent);
}
.kp-analysis .lr-md {
  line-height: 1.68;
}
.kp-analysis .lr-md p {
  margin: 0 0 0.72em;
}
.kp-analysis .lr-md p:last-child {
  margin-bottom: 0;
}
.kp-analysis .lr-md h1,
.kp-analysis .lr-md h2,
.kp-analysis .lr-md h3,
.kp-analysis .lr-md h4 {
  margin: 14px 0 6px;
  line-height: 1.35;
  font-weight: 650;
}
.kp-analysis .lr-md h1:first-child,
.kp-analysis .lr-md h2:first-child,
.kp-analysis .lr-md h3:first-child,
.kp-analysis .lr-md h4:first-child {
  margin-top: 0;
}
.kp-analysis .lr-md ul,
.kp-analysis .lr-md ol {
  margin: 0 0 0.75em;
  padding-inline-start: 1.4em;
}
.kp-analysis .lr-md li {
  margin: 0.28em 0;
}
.kp-analysis .lr-md li > p {
  margin: 0;
}
.kp-analysis .lr-md code {
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-layer-2, var(--tint));
  font-size: 11.5px;
  overflow-wrap: anywhere;
}
.kp-analysis .lr-md pre {
  margin: 8px 0 12px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--tint);
}
.kp-analysis .lr-md pre code {
  padding: 0;
  background: transparent;
}
.kp-analysis .lr-md blockquote {
  margin: 8px 0 12px;
  padding: 2px 0 2px 10px;
  border-left: 2px solid var(--line);
  color: var(--muted);
}
.kp-analysis .lr-md table {
  width: 100%;
  margin: 8px 0 12px;
  border-collapse: collapse;
  font-size: 11.5px;
}
.kp-analysis .lr-md th,
.kp-analysis .lr-md td {
  padding: 4px 6px;
  border: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
}
.kp-analysis .lr-md th {
  background: var(--tint);
  font-weight: 600;
}
.kp-analysis .lr-md a:not(.kp-citation) {
  text-underline-offset: 2px;
}
.kp-citation {
  position: relative;
  display: inline-flex;
  align-items: center;
  margin-inline-start: 2px;
  padding: 0 1px;
  border: 0;
  background: none;
  color: color-mix(in srgb, var(--accent) 62%, var(--muted)) !important;
  font: 500 9.5px/1.4 var(--mono);
  opacity: 0.82;
  text-decoration: none !important;
  vertical-align: 0.35em;
}
.kp-citation:hover,
.kp-citation:focus-visible {
  color: var(--accent) !important;
  opacity: 1;
  text-decoration: underline !important;
}
.kp .kp-tool.kp-inline-tool {
  width: 20px;
  height: 20px;
  min-height: 20px;
  border-radius: 5px;
}
.kp-related {
  border-top: 1px solid var(--line);
  margin-top: 12px;
  padding-top: 8px;
}
.kp h3 {
  font-size: 14px;
  font-weight: 650;
}
.kp-related h3 {
  margin-bottom: 7px;
}
.kp-related button {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px;
  width: 100%;
  text-align: left;
  border-bottom: 1px solid var(--line);
  font-size: 12px;
}
.kp-related button:hover {
  background: var(--tint);
}
.kp-related button:disabled {
  opacity: 1;
  color: var(--accent);
}
.kp-related button > span {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.kp-related code {
  color: var(--muted);
  font-size: 11px;
}
.kp-rev-files {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin: 10px 0;
  color: var(--muted);
  font-size: 11px;
}
.kp-rev-files button {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 2px 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--tint);
  color: var(--muted);
  font-size: 11px;
}
.kp-rev-files button[aria-pressed='true'] {
  color: var(--accent);
  border-color: var(--accent);
  background: var(--soft);
}
.kp-rev-files button small {
  display: inline-block;
  margin-left: 4px;
  color: var(--muted);
  font-size: 11px;
}
.kp-rev-compare {
  display: grid;
  gap: 10px;
  margin: 12px 0 0;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
  background: var(--tint);
}
.kp-rev-compare .kp-tools {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.kp-rev-compare select {
  max-width: 100%;
  padding: 5px 8px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  color: var(--ink);
}
.kp-rev-compare .kp-primary {
  padding: 5px 10px;
  border: 1px solid var(--accent);
  border-radius: var(--kp-control-radius);
  background: var(--accent);
  color: var(--dsw-alias-bg-base, Canvas);
  font-weight: 550;
}
.kp-rev-summary {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--muted);
  font-variant-numeric: tabular-nums;
}
.kp-rev-summary b {
  color: var(--ink);
  font-weight: 650;
}
.kp-rev-segmented {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
}
.kp-rev-segmented button {
  padding: 3px 8px;
  border: 0;
  border-radius: calc(var(--kp-control-radius) - 2px);
  background: transparent;
  color: var(--muted);
  font-size: 11px;
}
.kp-rev-segmented button[aria-pressed='true'] {
  background: var(--soft);
  color: var(--accent);
  font-weight: 600;
}
.kp-rev-segmented button:has(svg) {
  display: inline-grid;
  place-items: center;
  padding: 4px 7px;
}
.kp-rev-table-scroll {
  margin-top: 10px;
  overflow: visible;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
}
.kp-rev-table {
  min-width: 100%;
  font: 11px/1.65 var(--mono);
}
.kp-rev-table[data-layout='split'] {
  min-width: min(100%, 480px);
}
.kp-rev-head {
  position: sticky;
  top: 0;
  z-index: 2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  background: var(--tint);
  border-bottom: 1px solid var(--line);
  color: var(--muted);
}
.kp-rev-head span {
  padding: 5px 8px;
}
.kp-rev-head span + span {
  border-inline-start: 1px solid var(--line);
}
.kp-rev-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.kp-rev-cell {
  display: grid;
  grid-template-columns: 4.5ch minmax(0, 1fr);
  gap: 4px;
  min-width: 0;
  padding: 0 6px 0 4px;
}
.kp-rev-cell + .kp-rev-cell {
  border-inline-start: 1px solid var(--line);
}
.kp-rev-line {
  display: grid;
  grid-template-columns: 4.5ch 1.5ch minmax(0, 1fr);
  gap: 4px;
  padding: 0 6px 0 4px;
  min-width: 0;
}
.kp-rev-no {
  color: var(--muted);
  text-align: right;
  user-select: none;
  font-variant-numeric: tabular-nums;
}
.kp-rev-sign {
  color: var(--muted);
  user-select: none;
  text-align: center;
}
.kp-rev-cell code,
.kp-rev-line code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: inherit;
}
.kp-rev-cell[data-side='old'],
.kp-rev-line[data-side='old'] {
  background: color-mix(in srgb, var(--paper) 84%, #d8766d);
}
.kp-rev-cell[data-side='new'],
.kp-rev-line[data-side='new'] {
  background: color-mix(in srgb, var(--paper) 84%, #4aaf74);
}
.kp-rev-cell[data-side='empty'] {
  background: color-mix(in srgb, var(--tint) 65%, transparent);
}
.kp-rev-skip {
  border-block: 1px solid var(--line);
}
.kp-rev-skip > summary {
  padding: 4px 10px;
  color: var(--muted);
  cursor: pointer;
  font-size: 11px;
  user-select: none;
}
.kp-rev-skip > summary:hover {
  color: var(--accent);
}
.kp-section-head {
  justify-content: space-between;
  margin: 0 0 15px;
}
.kp-section-head h3 {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}
.kp-analysis .kp-section-head {
  color: var(--accent);
}
.kp .kp-text {
  color: var(--accent);
  font-size: 12px;
  padding: 3px 0;
}
.kp .kp-text:hover {
  text-decoration: underline;
}
.kp .kp-btn,
.kp-tools button,
.kp-input-pair button,
.kp-change-toolbar button,
.kp-question button,
.kp-dialog footer button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 29px;
  padding: 4px 9px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 6px;
  font-size: 12px;
}
.kp-question {
  display: flex;
  gap: 6px;
  margin-top: 18px;
}
.kp-question input {
  flex: 1;
  min-width: 0;
}
.kp-inline-state,
.kp-muted,
.kp-empty {
  color: var(--muted);
}
.kp-inline-state {
  padding: 8px 0;
}
.kp-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 140px;
}
.kp-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}
.kp-skeleton {
  display: block;
  border-radius: 5px;
  background: color-mix(in srgb, var(--ink) 9%, var(--paper));
}
@media (prefers-reduced-motion: no-preference) {
  .kp-skeleton {
    animation: kp-skeleton-pulse 1.5s ease-in-out infinite;
  }
}
@keyframes kp-skeleton-pulse {
  0%,
  100% {
    opacity: 0.55;
  }
  50% {
    opacity: 0.95;
  }
}
.kp-boot {
  height: 100%;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding-top: max(14px, var(--dsh-frame-top-clearance, 0px));
}
.kp-boot-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 38px;
  padding: 4px 10px;
  border-bottom: 1px solid var(--line);
  flex: none;
}
.kp-sk-scope {
  width: 110px;
  height: 28px;
}
.kp-sk-search {
  flex: 1;
  height: 28px;
}
.kp-sk-tool {
  width: 28px;
  height: 28px;
  border-radius: 7px;
}
.kp-boot-body {
  display: flex;
  flex: 1;
  min-height: 0;
  padding: 5px 7px 7px;
}
.kp-boot-list {
  width: min(340px, 40%);
  flex: none;
  padding: 6px 8px;
  background: var(--tint);
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
}
.kp-boot-reader {
  flex: 1;
  min-width: 0;
  margin-left: 7px;
  padding: 24px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.kp-skeleton-row {
  display: grid;
  gap: 7px;
  padding: 10px 4px;
  border-bottom: 1px solid var(--line);
}
.kp-skeleton-row:last-child {
  border-bottom: 0;
}
.kp-sk-title {
  width: 78%;
  height: 12px;
}
.kp-sk-meta {
  width: 46%;
  height: 10px;
}
.kp-skeleton-row:nth-child(2n) .kp-sk-title {
  width: 62%;
}
.kp-skeleton-row:nth-child(3n) .kp-sk-meta {
  width: 58%;
}
.kp-sk-heading {
  width: 45%;
  height: 18px;
}
.kp-sk-line {
  width: 100%;
  height: 12px;
}
.kp-sk-line.short {
  width: 68%;
}
.kp-letter-skeleton {
  display: grid;
  gap: 10px;
  max-width: 76ch;
  padding: 6px 0;
}
.kp-letter-skeleton .kp-sk-heading {
  width: 46%;
  height: 15px;
}
.kp-letter-skeleton .kp-sk-line:nth-child(4n) {
  width: 64%;
}
.kp-letter-skeleton .kp-sk-line:nth-child(5n) {
  width: 78%;
}
.kp-letter-skeleton .kp-sk-line:last-child {
  width: 52%;
}
.kp-list-skeleton {
  padding: 4px 8px;
}
.kp-list-skeleton .kp-skeleton-row {
  padding: 11px 4px;
}
@container kp-workspace (max-width: 730px) {
  .kp-boot-list {
    width: 100%;
  }
  .kp-boot-reader {
    display: none;
  }
}
.kp-spinner {
  width: 12px;
  height: 12px;
  border: 2px solid var(--line);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: kp-spin 0.8s linear infinite;
}
@keyframes kp-spin {
  to {
    transform: rotate(360deg);
  }
}
.kp-change-toolbar {
  flex-wrap: wrap;
}
.kp-change-toolbar label {
  display: flex;
  gap: 7px;
  align-items: center;
  max-width: 100%;
  min-width: 0;
}
.kp-change-toolbar select {
  max-width: min(380px, 85cqw);
}
.kp-file-meta {
  flex-wrap: wrap;
  padding: 13px 0;
  font-size: 11px;
}
.kp-plus,
.kp .kp-plus {
  color: var(--dsw-alias-state-success-primary, #268060);
}
.kp-minus,
.kp .kp-minus {
  color: var(--dsw-alias-state-error-primary, #ad554a);
}
.kp-hunk {
  border: 1px solid var(--line);
  margin-bottom: 8px;
  border-radius: 6px;
  overflow: hidden;
}
.kp-hunk summary {
  background: var(--tint);
  padding: 7px;
  font: 11px var(--mono);
  overflow-wrap: anywhere;
}
.kp-code-scroll {
  overflow-x: auto;
}
.kp-code-scroll table {
  min-width: 100%;
  border-collapse: collapse;
  font: 11px/1.65 var(--mono);
}
.kp-code-scroll th {
  user-select: none;
  font-weight: 400;
  font-size: 11px;
  padding: 0 4px;
  color: var(--muted);
  width: 2em;
}
.kp-line-number {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  user-select: none;
}
.kp-line-number:hover,
.kp-line-number:focus-visible {
  color: var(--accent);
  text-decoration: underline;
}
.kp-paired-line .kp-line-number:hover,
.kp-paired-line .kp-line-number:focus-visible {
  color: var(--accent);
}
.kp-code-scroll td {
  white-space: pre;
  padding: 0 6px;
  tab-size: 4;
}
.kp td[data-change='+'] {
  background: color-mix(in srgb, var(--paper) 87%, #4aaf74);
}
.kp td[data-change='-'] {
  background: color-mix(in srgb, var(--paper) 88%, #d8766d);
}
.kp-notice {
  background: var(--tint);
  color: var(--muted);
  border-left: 2px solid #b57d4b;
  padding: 8px 13px;
  font-size: 12px;
  overflow-wrap: anywhere;
}
.kp-sync-notice {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 0 10px;
  background: var(--tint);
  border-bottom: 1px solid var(--line);
}
.kp-sync-notice .kp-notice {
  flex: 1;
  min-width: 0;
  padding: 8px 0;
  background: transparent;
  border-left: 0;
}
.kp-sync-notice .kp-notice p {
  margin-top: 4px;
}
.kp-sync-notice > .kp-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 7px;
}
.kp-toast {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  border-radius: 7px;
  padding: 8px 14px;
  background: var(--ink);
  color: var(--paper);
  z-index: 5;
  font-size: 12px;
}
.kp-dialog {
  width: min(500px, 94vw);
  max-height: 82vh;
  padding: 0;
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--paper);
  box-shadow: 0 18px 60px #0003;
}
.kp-dialog::backdrop {
  background: #101b173d;
}
.kp-dialog > div {
  padding: 20px 22px;
  max-height: 82vh;
  overflow-y: auto;
}
.kp-dialog header,
.kp-dialog footer {
  display: flex;
  align-items: center;
  gap: 8px;
}
.kp-dialog header {
  justify-content: space-between;
  margin-bottom: 14px;
}
.kp-dialog h2 {
  font-size: 18px;
}
.kp-dialog footer {
  justify-content: flex-end;
  padding-top: 16px;
  border-top: 1px solid var(--line);
}
.kp-dialog footer .kp-primary {
  color: white;
  background: var(--accent);
  color: var(--dsw-alias-bg-base, Canvas);
  border-color: var(--accent);
}
.kp-dialog-tabs {
  margin: 0 0 12px;
}
.kp-shortcuts {
  display: grid;
  gap: 2px;
  margin: 0;
}
.kp-shortcuts > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  padding: 7px 0;
  border-bottom: 1px solid var(--line);
}
.kp-shortcuts > div:last-child {
  border-bottom: 0;
}
.kp-shortcuts dt {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin: 0;
}
.kp-shortcuts dd {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
  text-align: right;
}
.kp-shortcuts kbd {
  min-width: 20px;
  padding: 1px 6px;
  border: 1px solid var(--line);
  border-bottom-width: 2px;
  border-radius: 5px;
  background: var(--paper);
  color: var(--ink);
  font: 11px/1.6 var(--mono);
  text-align: center;
}
.kp .kp-cache-dir {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--tint);
  color: var(--muted);
  font: 11px/1.5 var(--mono);
  text-align: left;
}
.kp .kp-cache-dir span {
  min-width: 0;
  overflow-wrap: anywhere;
}
.kp .kp-cache-dir:hover:not(:disabled),
.kp .kp-cache-dir:focus-visible {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--soft);
}
.kp-cache-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
}
.kp-cache-stats > div {
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
}
.kp-cache-stats dt {
  color: var(--muted);
  font-size: 11px;
}
.kp-cache-stats dd {
  margin: 2px 0 0;
  font-size: 13px;
  font-weight: 600;
}
.kp-cache-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.kp-cache-actions button {
  padding: 6px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  font-size: 12px;
}
.kp-cache-actions button:hover:not(:disabled) {
  background: var(--soft);
}
.kp-cache-actions .kp-danger {
  color: var(--dsw-alias-state-error-primary, #ad554a);
  border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary, #ad554a) 40%, var(--line));
}
.kp-prompt-add {
  display: flex;
  align-items: center;
  gap: 6px;
}
.kp-prompt-add select {
  flex: none;
  max-width: 110px;
}
.kp-prompt-add input {
  flex: 1;
  min-width: 0;
}
.kp-prompt-add button {
  flex: none;
  padding: 5px 9px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  font-size: 12px;
}
.kp-prompt-groups {
  display: grid;
  gap: 12px;
  max-height: 42vh;
  overflow: auto;
  overscroll-behavior: contain;
  padding-right: 2px;
}
.kp-prompt-group h4 {
  display: flex;
  align-items: center;
  gap: 6px;
  margin: 0 0 5px;
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
}
.kp-prompt-group h4 small {
  color: var(--muted);
  font-size: 11px;
  font-weight: 400;
  font-variant-numeric: tabular-nums;
}
.kp-prompt-row {
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr) 24px;
  align-items: center;
  gap: 6px;
  padding: 4px 0;
}
.kp-form .kp-prompt-row input[type='checkbox'] {
  width: 14px;
  height: 14px;
  margin: 0;
}
.kp-prompt-row > input:not([type='checkbox']) {
  min-width: 0;
  padding: 4px 7px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  color: var(--ink);
  font-size: 12px;
}
.kp-prompt-remove {
  width: 24px;
  height: 24px;
  display: inline-grid;
  place-items: center;
  border: 0;
  border-radius: 5px;
  color: var(--muted);
}
.kp-prompt-remove:hover {
  color: var(--dsw-alias-state-error-primary, #ad554a);
  background: var(--soft);
}
.kp-prompt-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
}
.kp-prompt-actions button {
  flex: none;
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  color: var(--ink);
  font-size: 11px;
}
.kp-settings-group {
  display: grid;
  gap: 12px;
  padding: 12px 0 2px;
  border-top: 1px solid var(--line);
}
.kp-settings-group > h4 {
  margin: 0;
  color: var(--ink);
  font-size: 12px;
  font-weight: 650;
}
.kp-form {
  display: grid;
  gap: 14px;
  padding-bottom: 18px;
}
.kp-form label {
  display: grid;
  gap: 5px;
  font-size: 12px;
  color: var(--muted);
}
.kp-form :is(input:not([type='checkbox']), select),
.kp-question input,
.kp-change-toolbar select {
  border: 1px solid var(--line);
  padding: 6px 8px;
  border-radius: 6px;
  color: var(--ink);
  background: var(--paper);
  min-width: 0;
}
.kp-input-pair input,
.kp-subscriptions li > span {
  flex: 1;
}
.kp-form .kp-check {
  display: flex;
  align-items: center;
}
.kp-subscriptions {
  list-style: none;
  margin: 0;
  padding: 0;
}
.kp-subscriptions li {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 5px 0;
  border-bottom: 1px solid var(--line);
}
.kp-subscriptions li > button:last-child {
  margin-left: auto;
}
.kp-two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.kp-raw {
  padding: 10px;
  background: var(--tint);
  max-height: 53vh;
}
@container kp-workspace (max-width: 730px) {
  .kp-space[data-screen='inbox'] .kp-inbox {
    width: 100%;
    display: flex;
    border: 0;
  }
  .kp-space[data-screen='inbox'] .kp-reader,
  .kp-space[data-screen='mail'] .kp-inbox {
    display: none;
  }
  .kp-space .kp-reader-nav > .kp-tool {
    display: none;
  }
  .kp-mobile-back {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
  }
  .kp-sync-state {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .kp-spinner,
  .kp-syncing svg {
    animation: none;
  }
}

@container kp-workspace (max-width: 500px) {
  .kp-bar {
    gap: 2px;
    padding-inline: 4px;
  }
  .kp-bar .kp-scope select {
    width: 80px;
  }
  .kp-scope > svg:first-child {
    display: none;
  }
  .kp-tabs {
    gap: 10px;
    padding-inline: 10px;
  }
  .kp-search-kbd {
    display: none;
  }
  .kp .kp-search input {
    padding-right: 8px;
  }
}

@container kp-workspace (max-width: 620px) {
  .kp-bar .kp-secondary-controls {
    display: none;
  }
  .kp-bar .kp-more-controls {
    display: block;
  }
}

/* Common surfaces use the same DSH layers and radii as KVMFlow's inspector and cards. */
.kp .kp-tool,
.kp .kp-btn,
.kp-form input:not([type='checkbox']),
.kp-form select,
.kp-question input,
.kp-scope {
  border-radius: var(--kp-control-radius);
}
.kp-bar > .kp-tool,
.kp-search-row > .kp-tool,
.kp-bar > span > .kp-tool,
.kp-secondary-controls .kp-tool,
.kp-more-controls > .kp-more-toggle {
  border: 1px solid var(--line);
  height: 28px;
  width: 28px;
}
.kp-secondary-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: none;
}
.kp-secondary-controls > span {
  display: inline-flex;
}
.kp-more-controls {
  display: none;
  position: relative;
  flex: none;
}
.kp-more-controls > summary {
  list-style: none;
  position: relative;
}
.kp-more-controls > summary::-webkit-details-marker {
  display: none;
}
.kp-more-controls[open] > summary {
  color: var(--accent);
  background: var(--soft);
}
.kp-sync-badge {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 2px var(--paper);
}
.kp-sync-badge[data-tone='error'] {
  background: var(--dsw-alias-state-error-primary, #ad554a);
  animation: none;
}
@media (prefers-reduced-motion: no-preference) {
  .kp-sync-badge {
    animation: kp-sync-pulse 1s ease-in-out infinite;
  }
}
@keyframes kp-sync-pulse {
  0%,
  100% {
    opacity: 0.45;
    transform: scale(0.85);
  }
  50% {
    opacity: 1;
    transform: scale(1);
  }
}
.kp-more-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 20;
  display: grid;
  gap: 2px;
  min-width: 184px;
  padding: 4px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
  box-shadow: 0 10px 28px #0002;
}
.kp-more-menu button {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 6px 8px;
  border-radius: 6px;
  color: var(--ink);
  font-size: 12px;
  text-align: left;
}
.kp-more-menu button:hover {
  background: var(--soft);
}
.kp-layout {
  gap: 0;
  padding: 5px 7px 7px;
}
.kp-inbox,
.kp-primary-column,
.kp-companion,
.kp-reader > .kp-empty {
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
  overflow: hidden;
  background: var(--paper);
}
.kp-day {
  border: 0;
  background: transparent;
}
.kp-day span {
  height: 1px;
  background: var(--line);
  flex: 1;
}
.kp .kp-mail-row {
  width: calc(100% - 8px);
  margin: 1px 4px;
  border: 1px solid transparent;
  border-radius: var(--kp-control-radius);
  padding-block: 4px;
}
.kp .kp-mail-row[data-series-child] {
  margin-inline-start: 16px;
  width: calc(100% - 20px);
}
.kp .kp-mail-row[aria-current='true'] {
  box-shadow: none;
  background: var(--soft);
  border-color: color-mix(in srgb, var(--accent) 22%, var(--line));
}
.kp .kp-compact .kp-mail-row {
  padding-block: 2px;
}
.kp-tabs {
  gap: 4px;
  padding: 0 10px;
}
.kp .kp-ai-toggle {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 28px;
  padding: 3px 7px;
  color: var(--muted);
  border: 1px solid transparent;
  border-radius: var(--kp-control-radius);
  font-size: 12px;
  white-space: nowrap;
}
.kp .kp-view-button small {
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.kp .kp-ai-toggle[aria-expanded='true'] {
  background: var(--soft);
  color: var(--ink);
}
.kp-tabs .kp-view-button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  flex: none;
  white-space: nowrap;
  gap: 6px;
  padding: 6px 10px 7px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 6px 6px 0 0;
  background: transparent;
  color: var(--muted);
  font: inherit;
}
.kp-tabs .kp-view-button small {
  min-width: 15px;
  padding: 0 4px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-2, var(--soft));
  color: var(--muted);
  text-align: center;
  line-height: 15px;
}
@media (hover: hover) {
  .kp-tabs .kp-view-button:where(:hover:enabled) {
    color: var(--ink);
    background: color-mix(in srgb, var(--dsw-alias-bg-layer-2, var(--soft)) 70%, transparent);
  }
}
.kp-tabs .kp-view-button[aria-pressed='true'] {
  color: var(--accent);
  border-bottom-color: var(--accent);
}
.kp-tabs .kp-view-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.kp .kp-ai-toggle {
  border-color: var(--line);
  color: var(--ink);
  font-weight: 550;
  background: var(--tint);
}
.kp-reading-layout {
  display: flex;
  flex: 1;
  min-height: 0;
  min-width: 0;
}
.kp-letter-scroll {
  min-width: 0;
  scrollbar-width: thin;
}
.kp-companion {
  width: var(--kp-ai-width, 320px);
  flex: none;
  min-width: 0;
  overflow: auto;
  overscroll-behavior: contain;
}
.kp-section-head {
  margin-bottom: 8px;
}
.kp-letter-card,
.kp-attachment,
.kp-thread-card,
.kp-file-tree,
.kp-file-sheet {
  background: var(--dsw-alias-bg-layer-1, var(--paper));
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
}
.kp-document,
.kp-discussion,
.kp-changes {
  padding: 9px 11px 20px;
}
.kp-letter-card,
.kp-analysis {
  padding: 10px 13px;
}
.kp-prose {
  max-width: 90ch;
  line-height: 1.65;
}
.kp-prose pre {
  margin: 6px 0;
  padding: 6px 9px;
  border-radius: var(--kp-control-radius);
  background: var(--dsw-alias-bg-layer-2, var(--tint));
  line-height: 1.55;
}
.kp-fold summary {
  cursor: pointer;
}
.kp-attachment {
  padding: 0 10px;
  margin: 8px 0;
}
.kp-attachment summary,
.kp-file-tree summary {
  cursor: pointer;
  font-size: 12px;
  padding: 7px 2px;
}
.kp-attachment summary svg {
  margin: 0 5px;
}
.kp-attachment summary small {
  color: var(--muted);
  margin-left: 4px;
}
.kp-attachment button {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 7px;
  text-align: left;
  padding: 4px 6px;
  border-radius: 6px;
  font-size: 12px;
}
.kp-attachment > button:last-child {
  margin-bottom: 5px;
}
.kp-attachment button:hover,
.kp-file-tree button:hover {
  background: var(--tint);
}
.kp-attachment button:disabled,
.kp-file-tree button[aria-current='true'] {
  background: var(--soft);
  color: var(--ink);
  opacity: 1;
}
.kp-attachment button > span {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.kp-path {
  font-family: var(--mono);
}
.kp-statbar {
  display: flex;
  width: 42px;
  height: 4px;
  background: var(--line);
  border-radius: 4px;
  overflow: hidden;
}
.kp-statbar i {
  background: var(--dsw-alias-state-success-primary, #268060);
}
.kp-statbar b {
  background: var(--dsw-alias-state-error-primary, #ad554a);
}
.kp-thread-card {
  padding: 6px 10px;
  margin-bottom: 6px;
}
.kp-thread-card header {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.kp-thread-card time,
.kp-answer-source,
.kp-answer-meta {
  font-size: 11px;
  color: var(--muted);
}
.kp-thread-card p {
  margin: 4px 0;
  overflow-wrap: anywhere;
}
.kp-thread-card[data-current='true'] {
  border-color: var(--dsw-alias-border-l2, var(--line));
}
.kp-reply-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.kp-reply-actions .kp-disclosure-action {
  flex: none;
}
.kp-parent > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.kp-thread-card .kp-parent {
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  color: var(--muted);
  padding: 2px 0;
  font-size: 11px;
}
.kp-thread-card:focus {
  outline: 2px solid var(--dsw-focus-ring-color, var(--accent));
  outline-offset: -2px;
}
.kp-discussion > .kp-section-head {
  flex-wrap: wrap;
}
.kp-discussion > .kp-reveal {
  grid-template-columns: minmax(0, 1fr);
}
.kp-diff-workspace {
  display: flex;
  align-items: stretch;
  gap: 0;
  margin-top: 7px;
  flex: 1;
  min-height: 0;
  position: relative;
}
.kp-file-tree {
  flex: none;
  width: var(--kp-file-tree-width, 220px);
  max-width: calc(100% - 220px);
  min-width: 0;
  height: 100%;
  overflow: auto;
  padding: 4px;
}
.kp-tree-divider {
  flex: none;
  width: 7px;
  cursor: col-resize;
  touch-action: none;
  position: relative;
  z-index: 1;
}
.kp-tree-divider::after {
  content: '';
  position: absolute;
  top: 8px;
  bottom: 8px;
  left: 3px;
  width: 1px;
  border-radius: 1px;
  background: transparent;
}
.kp-tree-divider:hover::after,
.kp-tree-divider:focus-visible::after {
  width: 2px;
  left: 2.5px;
  background: var(--accent);
}
.kp-diff-workspace[data-tree-dragging='true'] .kp-file-tree {
  transition: none !important;
}
.kp-file-tree summary {
  font: 11px/1.45 var(--mono);
  overflow-wrap: anywhere;
}
.kp-file-tree button {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  padding: 4px 6px;
  font: 11px/1.45 var(--mono);
  text-align: left;
  border-radius: 6px;
  overflow-wrap: anywhere;
}
.kp-file-sheet {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}
.kp-file-meta {
  padding: 8px 10px;
  overflow-wrap: anywhere;
}
.kp-file-sheet .kp-hunk {
  margin: 0;
  border: 0;
  border-top: 1px solid var(--line);
  border-radius: 0;
}
.kp-answer-meta {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.kp-analysis h4 {
  margin: 7px 0 0;
  font-size: 13px;
}
.kp-answer-meta {
  justify-content: flex-end;
}
.kp-analysis .kp-answer-source {
  margin: 2px 0 10px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}
.kp-analysis article + article {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid var(--line);
}
.kp-analysis article h4 {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 650;
}
.kp-prior {
  border-bottom: 1px solid var(--line);
  padding: 4px 0;
}
.kp-analysis .lr-md {
  overflow-wrap: anywhere;
}
.kp-analysis .lr-md :is(h1, h2, h3) {
  font-size: 13px;
  margin: 9px 0 4px;
}
.kp-analysis .lr-md :is(ul, ol) {
  padding-left: 1.5em;
}
.kp-question {
  margin-top: 7px;
}
@media (forced-colors: active) {
  .kp input:not([type='checkbox']):focus,
  .kp select:focus,
  .kp textarea:focus {
    border-color: Highlight;
  }
}

.kp-kind-label[data-kind='patch'],
.kp-mail-row[data-kind='patch'] {
  --kind: #335e9a;
}
.kp-kind-label[data-kind='discuss'],
.kp-mail-row[data-kind='discuss'] {
  --kind: #744b91;
}
.kp-kind-label[data-kind='review'],
.kp-mail-row[data-kind='review'] {
  --kind: #3c6850;
}
.kp-kind-label[data-kind='rfc'],
.kp-mail-row[data-kind='rfc'] {
  --kind: #875715;
}
.kp-kind-label[data-kind='pull'],
.kp-mail-row[data-kind='pull'] {
  --kind: #1b685e;
}
.kp-kind-label[data-kind='bug'],
.kp-mail-row[data-kind='bug'] {
  --kind: #98434c;
}
.kp-kind-label[data-kind='ci'],
.kp-mail-row[data-kind='ci'] {
  --kind: #475f74;
}
@media (forced-colors: active) {
  .kp .kp-mail-row[aria-current='true'] {
    border-color: Highlight;
  }
}

/* The host reserves the same 48px macOS strip with the DSH sidebar open or closed. */
.kp-route {
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: flex;
  position: relative;
}
.kp-primary-column {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.kp-divider {
  flex: 0 0 7px;
  align-self: stretch;
  position: relative;
  cursor: col-resize;
  touch-action: none;
  outline: none;
}
.kp-divider::after {
  content: '';
  position: absolute;
  inset: 0 2px;
  border-radius: 3px;
  background: transparent;
}
.kp-divider:hover::after,
.kp-divider:focus-visible::after,
.kp-divider:active::after {
  background: color-mix(in srgb, var(--accent) 48%, transparent);
}
.kp-space[data-dragging='true'] {
  cursor: col-resize;
  user-select: none;
}
.kp-space[data-dragging='true'] :is(.kp-inbox, .kp-companion) {
  transition: none;
}
.kp-space[data-ai-overlay='true'] .kp-route > .kp-companion {
  position: absolute;
  inset: 0;
  z-index: 3;
  width: 100%;
  background: var(--paper);
}
.kp-primary-column[data-covered='true'] {
  visibility: hidden;
}
.kp-bar .kp-ai-toggle[aria-expanded='true'] {
  background: var(--soft);
  border-color: var(--accent);
  color: var(--accent);
}
.kp-bar .kp-ai-toggle[aria-expanded='true'] svg {
  fill: color-mix(in srgb, #f2b73b 65%, transparent);
}
@container kp-workspace (max-width:460px) {
  .kp-bar .kp-ai-toggle span {
    display: none;
  }
  .kp-bar .kp-ai-toggle {
    width: 28px;
    padding: 0;
  }
}

.kp [hidden] {
  display: none !important;
}
.kp-return {
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.kp-new-inline,
.kp-chips button,
.kp-view-list button {
  font-size: 11px;
  color: var(--accent);
  border-radius: 6px;
  padding: 3px 6px;
  background: var(--tint);
}
.kp-chips,
.kp-view-list,
.kp-series-nav {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 4px 8px;
  align-items: center;
}
.kp-series-nav button {
  width: auto;
  font-size: 11px;
}
.kp-series-nav,
.kp-question-scope,
.kp-source-status small {
  font-size: 11px;
  color: var(--muted);
}
.kp-series-review {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  padding: 2px 8px 5px;
  font-size: 11px;
  color: var(--muted);
}
.kp-review-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--tint);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
}
.kp-review-chip[data-kind='reviewed'] {
  color: #3c6850;
}
.kp-review-chip[data-kind='acked'] {
  color: #335e9a;
}
.kp-review-chip[data-kind='tested'] {
  color: #875715;
}
.kp-series-review .kp-review-load {
  width: auto;
  padding: 2px 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--accent);
  font-size: 11px;
}
.kp-attachment button > span.kp-review-tags {
  flex: none;
  display: inline-flex;
  gap: 3px;
  overflow: visible;
}
.kp-review-tags > span {
  padding: 0 4px;
  border: 1px solid currentColor;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
}
.kp-review-tags > span[data-kind='reviewed'] {
  color: #3c6850;
}
.kp-review-tags > span[data-kind='acked'] {
  color: #335e9a;
}
.kp-review-tags > span[data-kind='tested'] {
  color: #875715;
}
.kp-source-status {
  list-style: none;
  padding: 0;
  margin: 0;
}
.kp-source-status li {
  padding: 5px 0;
  border-bottom: 1px solid var(--line);
}
.kp-source-status small {
  display: block;
}
.kp .kp-letter-card {
  border: 0;
  background: transparent;
  padding: 3px 2px;
}
.kp-chips button:hover,
.kp-view-list button:hover {
  background: var(--soft);
}
.kp .kp-disclosure-action {
  display: block;
  max-width: 100%;
  width: fit-content;
  padding: 2px 0;
  text-align: start;
  border-radius: var(--kp-control-radius);
}
.kp .kp-reply-preview {
  display: block;
  max-width: 100%;
  padding: 2px 0;
  text-align: start;
  color: var(--ink);
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.kp-disclosure-label {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-height: 22px;
  padding-inline: 3px 5px;
  border-radius: var(--kp-control-radius);
  color: var(--muted);
  font-size: 11px;
}
.kp-disclosure-action:hover .kp-disclosure-label,
.kp-disclosure-action:focus-visible .kp-disclosure-label {
  color: var(--ink);
  background: var(--soft);
}
.kp-disclosure-action[aria-expanded='true'] .kp-disclosure-label svg {
  transform: rotate(90deg);
}
.kp-translation details,
.kp-rev-note {
  padding: 5px 8px;
  background: var(--tint);
  border-radius: 6px;
  margin: 3px 0 8px;
}
.kp-translation details summary {
  color: var(--muted);
  font-size: 11px;
}
.kp-code-scroll thead th {
  width: auto;
  text-align: left;
  font: 11px var(--mono);
  padding: 4px 7px;
  background: var(--tint);
}
.kp-reading-layout {
  position: relative;
}
.kp .kp-kind-label {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 3px;
  vertical-align: middle;
  border-radius: 999px;
  padding: 1px 6px;
  line-height: 15px;
  white-space: nowrap;
  background-color: light-dark(
    color-mix(in srgb, white 86%, var(--kind)),
    color-mix(in srgb, #eef0f3 82%, var(--kind))
  );
  color: color-mix(in srgb, var(--kind) 80%, #171b20);
  font-weight: 650;
}
.kp-row-archive {
  font-family: var(--mono);
  font-size: 11px;
}
.kp-row-meta .kp-row-author {
  font-weight: 400;
}
.kp-raw-view .kp-raw {
  max-height: none;
}

.kp summary.kp-disclosure {
  display: flex;
  align-items: center;
  gap: 5px;
  list-style: none;
  cursor: pointer;
}
.kp summary.kp-disclosure::marker {
  content: '';
}
.kp summary.kp-disclosure::-webkit-details-marker {
  display: none;
}
.kp .kp-chevron {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 15px;
  color: var(--muted);
  transform: rotate(0deg);
}
.kp details[open] > summary.kp-disclosure > .kp-chevron {
  transform: rotate(90deg);
}
.kp .kp-chevron svg {
  margin: 0;
  stroke-width: 2;
}
@media (prefers-reduced-motion: no-preference) {
  .kp .kp-chevron {
    transition: transform 120ms ease;
  }
}

/* Native details keep their keyboard and accessibility semantics, including in translated copies. */
.kp {
  --kp-fold-time: 160ms;
  --kp-fold-ease: cubic-bezier(0.2, 0.7, 0.2, 1);
}
.kp-reveal {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  min-height: 0;
}
.kp-reveal[data-open='true'] {
  grid-template-rows: 1fr;
  opacity: 1;
}
.kp-reveal > div {
  min-height: 0;
  overflow: clip;
  display: flow-root;
}
.kp-thread-card header button[aria-expanded='true'] > svg {
  transform: rotate(90deg);
}
.kp .kp-scopes button[aria-expanded='true'] > svg {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: no-preference) {
  .kp-reveal {
    transition:
      grid-template-rows var(--kp-fold-time) var(--kp-fold-ease),
      opacity var(--kp-fold-time) ease-out;
  }
  .kp-header-toggle svg,
  .kp-disclosure-label svg,
  .kp-thread-card header button[aria-expanded] > svg,
  .kp .kp-scopes button[aria-expanded] > svg {
    transition: transform var(--kp-fold-time) var(--kp-fold-ease);
  }

  @supports selector(details::details-content) and (interpolate-size: allow-keywords) {
    .kp details::details-content {
      display: block;
      interpolate-size: allow-keywords;
      block-size: 0;
      opacity: 0;
      overflow: clip;
      transition:
        block-size var(--kp-fold-time) var(--kp-fold-ease),
        opacity var(--kp-fold-time) ease-out,
        content-visibility var(--kp-fold-time) allow-discrete;
    }
    .kp details[open]::details-content {
      block-size: auto;
      opacity: 1;
    }
  }

  @supports (transition-behavior: allow-discrete) {
    @container kp-workspace (min-width:731px) {
      .kp-inbox {
        transition:
          width var(--kp-fold-time) var(--kp-fold-ease),
          opacity var(--kp-fold-time),
          margin-inline-end var(--kp-fold-time),
          display var(--kp-fold-time) allow-discrete;
      }
      .kp-focused .kp-inbox {
        width: 0;
        opacity: 0;
        margin-inline-end: 0;
        border: 0;
      }
      .kp-inbox > * {
        min-inline-size: calc(var(--kp-inbox-width, 340px) - 2px);
      }
      @starting-style {
        .kp-space:not(.kp-focused) .kp-inbox {
          width: 0;
          opacity: 0;
          margin-inline-end: 0;
        }
      }
    }

    .kp-companion {
      transition:
        width var(--kp-fold-time) var(--kp-fold-ease),
        opacity var(--kp-fold-time),
        padding-inline var(--kp-fold-time),
        display var(--kp-fold-time) allow-discrete;
    }
    .kp-companion[hidden] {
      width: 0;
      opacity: 0;
      padding-inline: 0;
      border: 0;
    }
    @starting-style {
      .kp-companion:not([hidden]) {
        width: 0;
        opacity: 0;
        padding-inline: 0;
      }
    }

    .kp-file-tree {
      transition:
        width var(--kp-fold-time) var(--kp-fold-ease),
        opacity var(--kp-fold-time),
        padding var(--kp-fold-time),
        margin-inline-end var(--kp-fold-time),
        display var(--kp-fold-time) allow-discrete;
    }
    .kp-file-tree[hidden] {
      width: 0;
      min-width: 0;
      margin-inline-end: -7px;
      padding: 0;
      border: 0;
      opacity: 0;
    }
    @starting-style {
      .kp-file-tree:not([hidden]) {
        width: 0;
        min-width: 0;
        opacity: 0;
        padding: 0;
        margin-inline-end: -7px;
      }
    }

    .kp-space[data-ai-overlay='true'] .kp-companion {
      transition:
        opacity var(--kp-fold-time),
        transform var(--kp-fold-time) var(--kp-fold-ease),
        display var(--kp-fold-time) allow-discrete;
    }
    .kp-space[data-ai-overlay='true'] .kp-companion[hidden] {
      transform: translateX(7px);
    }
    @starting-style {
      .kp-space[data-ai-overlay='true'] .kp-companion:not([hidden]) {
        opacity: 0;
        transform: translateX(7px);
      }
    }
  }
}

.kp-letter-scroll:has(> .kp-diff-view:not([hidden])) {
  overflow: hidden;
}
.kp-diff-view,
.kp-diff-view > .kp-changes {
  height: 100%;
  min-height: 0;
}
.kp-diff-view > .kp-changes {
  container: kp-diff / inline-size;
  display: flex;
  flex-direction: column;
  padding-bottom: 8px;
}
.kp-change-toolbar {
  flex: none;
}
.kp-file-tree,
.kp-file-sheet {
  overscroll-behavior: contain;
}
.kp-file-sheet {
  height: 100%;
  overflow: auto;
}
.kp-file-sheet[data-pan='true'] .kp-hunk {
  width: max-content;
  min-width: 100%;
}
.kp-file-sheet[data-pan='true'] .kp-code-scroll {
  overflow: visible;
}
.kp-paired-table td + td,
.kp-paired-table th + th {
  border-inline-start: 1px solid var(--line);
}
.kp-code-scroll .kp-paired-table[data-wrap='true'] {
  table-layout: fixed;
  width: 100%;
}
.kp-paired-table[data-wrap='true'] col {
  width: 50%;
}
.kp-code-scroll .kp-paired-table td {
  vertical-align: top;
  padding: 0;
}
.kp-paired-line {
  display: grid;
  grid-template-columns: 4ch minmax(0, 1fr);
  gap: 4px;
  padding-inline: 4px;
}
.kp-paired-line span,
.kp-paired-line .kp-line-number {
  color: var(--muted);
  text-align: right;
  font-size: 11px;
  user-select: none;
}
.kp-paired-line code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: inherit;
}
.kp-paired-table[data-wrap='false'] .kp-paired-line {
  grid-template-columns: 4ch max-content;
}
.kp-paired-table[data-wrap='false'] {
  table-layout: fixed;
}
.kp-paired-table[data-wrap='false'] code {
  white-space: pre;
  overflow-wrap: normal;
}
.kp-split-wrap {
  position: relative;
}
.kp-split-wrap[data-wrap='true'] {
  width: 100%;
}
.kp-split-wrap[data-wrap='false'] {
  width: max-content;
  min-width: 100%;
}
.kp-split-handle {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 9px;
  margin-left: -4.5px;
  z-index: 2;
  cursor: col-resize;
  touch-action: none;
}
.kp-split-handle::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 4px;
  width: 1px;
  background: transparent;
}
.kp-split-handle:hover::after,
.kp-split-handle:focus-visible::after {
  left: 3.5px;
  width: 2px;
  background: var(--accent);
}
@container kp-diff (max-width: 520px) {
  .kp-split-handle {
    display: none;
  }
}
.kp-change-toolbar .kp-wrap-control[aria-pressed='true'] {
  background: var(--soft);
  border-color: var(--accent);
}
@container kp-diff (max-width:620px) {
  .kp-file-tree {
    position: absolute;
    inset: 0 auto 0 0;
    z-index: 2;
    width: min(260px, 78%);
    background: var(--paper);
    box-shadow: 0 3px 12px #0002;
    max-width: none;
  }
  .kp-tree-divider {
    display: none;
  }
}
.kp-timeline {
  display: grid;
  gap: 8px;
  margin-top: 10px;
  min-width: 0;
}
.kp-timeline .kp-tools {
  flex-wrap: wrap;
}
.kp-timeline input {
  width: 5em;
  min-height: 28px;
  padding: 2px 6px;
  background: var(--tint);
  color: var(--ink);
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
}
.kp-timeline time,
.kp-timeline > small {
  color: var(--muted);
  font-size: 11px;
}
.kp-timeline .kp-related button {
  flex-wrap: wrap;
  gap: 5px;
}

.kp .kp-raw-tools {
  flex-wrap: nowrap;
  gap: 6px;
  overflow-x: auto;
  padding: 1px 0 8px;
}
.kp-raw-tools button {
  flex: none;
  white-space: nowrap;
}
@container (max-width:450px) {
  .kp .kp-raw-tools {
    gap: 4px;
  }
  .kp .kp-raw-tools button {
    padding-inline: 6px;
  }
}
@container (max-width:300px) {
  .kp-raw-tools button span {
    display: none;
  }
  .kp .kp-raw-tools button {
    width: 28px;
  }
}

.kp-question {
  position: relative;
  align-items: center;
  --kp-question-height: 30px;
}
.kp-quick-asks {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 5px;
  margin: 4px 0 10px;
}
.kp-quick-asks > span {
  color: var(--muted);
  font-size: 11px;
}
.kp-quick-asks button {
  max-width: 100%;
  padding: 3px 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--tint);
  color: var(--ink);
  font-size: 11px;
  line-height: 1.35;
  text-align: start;
}
.kp-quick-asks button:hover:not(:disabled) {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--soft);
}
.kp-quick-asks button:disabled {
  opacity: 0.55;
}
.kp .kp-question > input,
.kp .kp-question > button {
  box-sizing: border-box;
  height: var(--kp-question-height);
  min-height: var(--kp-question-height);
  margin: 0;
  padding-block: 0;
}
.kp .kp-question > button {
  width: var(--kp-question-height);
  padding-inline: 0;
}
.kp-question-menu {
  position: absolute;
  inset: auto 0 calc(100% + 4px);
  z-index: 4;
  max-height: min(175px, 25vh);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  box-shadow: 0 3px 12px color-mix(in srgb, var(--ink) 12%, transparent);
}
.kp .kp-question-menu button {
  width: 100%;
  height: auto;
  min-height: 28px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 7px;
  text-align: start;
  white-space: normal;
  border: 0;
  border-radius: 4px;
  color: var(--ink);
  background: transparent;
}
.kp .kp-question-menu button:hover,
.kp .kp-question-menu button[aria-selected='true'] {
  background: var(--soft);
}

@media (forced-colors: active) {
  .kp .kp-kind-label {
    border: 1px solid CanvasText;
  }
}

.kp-archive-picker {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 5px;
}
.kp-archive-picker select {
  appearance: auto;
  flex: 1;
  min-width: 0;
}
.kp-archive-picker .kp-input-pair button {
  flex: none;
  white-space: nowrap;
}
.kp-series-activity {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: -1px 8px 4px 12px;
}
.kp .kp-series-activity button {
  display: inline-flex;
  align-items: center;
  min-width: 0;
  gap: 4px;
  padding: 2px;
  color: var(--muted);
  font-size: 11px;
  white-space: nowrap;
}
.kp-series-activity button:first-child { flex-shrink: 0; max-width: 100%; }
.kp-series-activity button span { overflow: hidden; text-overflow: ellipsis; }
.kp-series-activity button:hover { color: var(--accent); text-decoration: underline; }
.kp .kp-review-link {
  color: var(--accent);
  font-size: 11px;
  text-align: start;
  overflow-wrap: anywhere;
  padding: 3px 5px;
  border-radius: var(--kp-control-radius);
}
.kp-review-link:hover { background: var(--soft); }
.kp-review-slot:empty { display: none; }
.kp-review-diff > h3 { padding: 4px 12px; font-size: 14px; overflow-wrap: anywhere; }
.kp-review-diff > .kp-diff-view { flex: 1; min-height: 0; }
.kp-review-diff tr:focus { outline: 2px solid var(--accent); outline-offset: -2px; }
`;var v=require("react/jsx-runtime");function yr(t){let{t:r}=t.useLocale(),[i,a]=(0,ee.useState)(),[e,n]=(0,ee.useState)(""),[l,s]=(0,ee.useState)(0);return(0,ee.useEffect)(()=>{let u=new AbortController;return n(""),me("bootstrap",{},u.signal).then(o=>{u.signal.aborted||a(o)}).catch(o=>{u.signal.aborted||n(ke(o,r))}),()=>u.abort()},[l]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:xr}),i?(0,v.jsx)(ma,{boot:i,...t}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(O,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>s(u=>u+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(fa,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function fa({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function ma({boot:t,useLocale:r}){let i=(0,ee.useRef)(c=>c),a=(0,ee.useCallback)(c=>ke(c,i.current),[]),e=_n(t,a),{t:n,locale:l}=r(e.settings.locale);i.current=n;let[s,u]=(0,ee.useState)(()=>t.listCatalog??t.knownLists.map(c=>({name:c,description:""})));(0,ee.useEffect)(()=>{let c=new AbortController;return me("catalog.get",{},c.signal).then(A=>{c.signal.aborted||!Array.isArray(A.entries)||A.entries.length===0||u(A.entries)}).catch(()=>{}),()=>c.abort()},[e.settings.http.baseUrl]);let[o,m]=(0,ee.useState)(),[h,f]=(0,ee.useState)("inbox"),[b,k]=(0,ee.useState)(!1),C=(0,ee.useRef)(null),[R,D]=(0,ee.useState)(),L=R===void 0?void 0:R<=730,[q,te]=(0,ee.useState)(()=>_e("inbox-width",void 0)),[_,Q]=(0,ee.useState)(()=>_e("ai-width",void 0)),[P,g]=(0,ee.useState)(!1),[p,T]=(0,ee.useState)(),[x,V]=(0,ee.useState)(),Y=(0,ee.useRef)(null),w=(0,ee.useRef)(null),I=(0,ee.useCallback)(()=>{T(void 0),requestAnimationFrame(()=>Y.current?.focus({preventScroll:!0}))},[]);(0,ee.useEffect)(()=>{let c=C.current,A=()=>D(c.clientWidth);A();let le=new ResizeObserver(A);return le.observe(c),()=>le.disconnect()},[]),(0,ee.useEffect)(()=>{let c=A=>{let le=w.current;le?.open&&!le.contains(A.target)&&(le.open=!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[]);let[ae,F]=(0,ee.useState)(e.bookmark?.trail??[]),[j,be]=(0,ee.useState)(!1),[pe,je]=(0,ee.useState)(0),we=(0,ee.useRef)(),se=(0,ee.useRef)([]),N=(0,ee.useRef)(new Map),Z=(0,ee.useRef)(),oe=(0,ee.useRef)(null),[re,Ne]=(0,ee.useState)(!1),[Ze,y]=(0,ee.useState)(""),X=(0,ee.useRef)(),ne=(0,ee.useRef)(null),ue=(0,ee.useRef)(null),de=[...new Set([...e.settings.watchedLists,...Object.keys(t.listCounts||{}),...e.scope?[e.scope]:[]])].filter(c=>!s.some(A=>A.name===c)),ce=[...s.map(c=>c.name),...de],Te=e.selected,H=Te?[{id:Te.id,title:Te.title},...ae]:[],ie=H.at(-1)?.id,Ce=ae.at(-1)?.seriesRow,ze=(0,ee.useMemo)(()=>{if(e.filter!=="unread")return e.rows;let c=ie?.toLowerCase();return e.rows.filter(A=>{let le=A.memberIds??[A.id];return le.some(fe=>!e.flags.read?.[fe.toLowerCase()])?!0:c!==void 0&&(A.id.toLowerCase()===c||le.some(fe=>fe.toLowerCase()===c))})},[e.rows,e.filter,e.flags.read,ie]),Re=(0,ee.useMemo)(()=>{let c=ze,A=ie?.toLowerCase(),le=c.findIndex(Qe=>Qe.id.toLowerCase()===A);if(le!==-1)return{rows:c,current:le};let fe=Ce&&A?c.findIndex(Qe=>Qe.memberIds?.some(ht=>ht.toLowerCase()===A)):-1,Se=fe>=0?fe:c.findIndex(Qe=>Qe.key===Te?.key);if(Ce&&Se>=0){let Qe=c.slice();return Qe.splice(Se+1,0,Ce),{rows:Qe,current:Se+1,nested:Ce}}return{rows:c,current:Se}},[ze,ie,Te?.key,Ce]),st=(0,ee.useRef)(!1),tt=!!ie&&p===ie&&(!L||h==="mail"),qe=Wn(R??1e3,b,tt,q,_);function $t(c,A){te(c),A&&Ae("inbox-width",c??null)}function nt(c,A){Q(c),A&&Ae("ai-width",c??null)}function ct(c,A,le){let fe=H.findIndex(Se=>Se.id===c);fe!==H.length-1&&(T(void 0),le&&(st.current=!0),fe>=0?se.current.length=fe:se.current.push(document.activeElement),F(Se=>fe>=0?Se.slice(0,fe):[...Se,{id:c,title:A||c,seriesRow:le}]),be(!0))}function It(){T(void 0),F(A=>A.slice(0,-1));let c=se.current.pop();requestAnimationFrame(()=>c?.focus({preventScroll:!0}))}(0,ee.useEffect)(()=>{Te&&(j||e.bookmark?.row.id===Te.id)&&Ae("reading",{row:Te,trail:ae})},[Te,ae,j]),(0,ee.useEffect)(()=>{if(!j||!ie)return;let c=ie.toLowerCase(),le=(e.rows.find(Se=>Se.id.toLowerCase()===c||Se.memberIds?.some(Qe=>Qe.toLowerCase()===c))??(e.selected&&(e.selected.id.toLowerCase()===c||e.selected.memberIds?.some(Se=>Se.toLowerCase()===c))?e.selected:void 0))?.memberIds??[ie];e.settings.markReadOnOpen!==!1&&e.markRead(le);let fe=le.filter(Se=>e.flags.watch?.[Se.toLowerCase()]!==void 0);fe.length>0&&e.watch(fe,!0)},[j,ie,e.markRead,e.watch,e.settings.markReadOnOpen]);let dt=Zt(e.draft),St=(0,ee.useCallback)(c=>{clearTimeout(X.current),y(c),X.current=setTimeout(()=>y(""),3e3)},[]);(0,ee.useEffect)(()=>()=>clearTimeout(X.current),[]),(0,ee.useLayoutEffect)(()=>{Z.current=N.current.get(e.listKey)??0,je(0)},[e.listKey]),(0,ee.useLayoutEffect)(()=>{ue.current&&e.loadedKey===e.listKey&&e.rows.length&&Z.current!==void 0&&(ue.current.scrollTop=Z.current,Z.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,ee.useLayoutEffect)(()=>{if(!Ce&&!st.current||Re.current<0)return;je(Re.current);let c=ue.current,A=c?.querySelector('[data-index="'+Re.current+'"]');if(!c?.clientHeight||!A)return;let le=A.getBoundingClientRect(),fe=c.getBoundingClientRect();le.top<fe.top?c.scrollTop+=le.top-fe.top:le.bottom>fe.bottom&&(c.scrollTop+=le.bottom-fe.bottom),st.current=!!Ce},[ie,Ce,Re.current,b,h,L]),$n(ue,e.listKey,c=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(c==="older"?e.more&&e.load(!0):e.showNew(!0).then(A=>{A&&St(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ut(c){if(c===Re.nested){f("mail");return}st.current=!1,T(void 0),e.setSelected(c),be(!0);let A=c.matchId&&c.matchId!==c.id&&(e.filter==="favorite"||!!e.query);F(A?[{id:c.matchId,title:c.title}]:[]),se.current=[],f("mail")}(0,ee.useEffect)(()=>{we.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==we.current||(we.current=void 0,e.rows[0]&&ut(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function Vt(c,A){ut(c),F(A.id===c.id?[]:[{...A,activityVisit:Date.now()}])}function lt(c){let A=Math.max(0,Math.min(Re.rows.length-1,c));je(A),ue.current?.querySelector('[data-index="'+A+'"]')?.focus()}function rt(){let c=ue.current;if(!c)return;N.current.set(e.listKey,0),Z.current=0;let A=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof c.scrollTo=="function"?c.scrollTo({top:0,behavior:A?"auto":"smooth"}):c.scrollTop=0,je(0)}function ft(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Oe=()=>{e.sync()},$e=()=>{w.current&&(w.current.open=!1)},Ke=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ie,Ve]=(0,ee.useState)(()=>new Date);(0,ee.useEffect)(()=>{let c;function A(){clearTimeout(c);let le=new Date;Ve(le);let fe=new Date(le);fe.setHours(24,0,0,0),c=setTimeout(A,fe.getTime()-le.getTime())}return A(),document.addEventListener("visibilitychange",A),()=>{clearTimeout(c),document.removeEventListener("visibilitychange",A)}},[]);let Et=(0,ee.useMemo)(()=>Hn(Ie,l),[Ie,l]),zt=Re.rows.some(c=>(c.memberIds??[c.id]).some(A=>!e.flags.read?.[A.toLowerCase()])),mt=e.failedLists.length>0||e.syncError!=="",wt=e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):mt?n("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),At="";return(0,v.jsxs)("section",{ref:C,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(b?" kp-focused":""),"data-screen":h,"data-dragging":P,"data-ai-overlay":qe.overlay,style:{"--kp-inbox-width":qe.inbox+"px","--kp-ai-width":qe.ai+"px"},onKeyDown:c=>{if(c.key==="Escape"&&w.current?.open){c.preventDefault(),$e();return}if(c.key==="Escape"&&tt&&!o&&!c.defaultPrevented&&!c.nativeEvent.isComposing){c.preventDefault(),I();return}if(!(o||c.metaKey||c.ctrlKey||c.altKey||/INPUT|TEXTAREA|SELECT/.test(c.target.tagName))){if(c.key==="?"){c.preventDefault(),m("shortcuts");return}c.key==="/"&&(c.preventDefault(),k(!1),f("inbox"),requestAnimationFrame(()=>ne.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(c.key)&&Re.rows.length&&ue.current?.contains(c.target)&&(c.preventDefault(),lt(pe+(["j","ArrowDown"].includes(c.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[L?h==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{f("inbox"),requestAnimationFrame(()=>lt(pe))},children:[(0,v.jsx)(O,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(Le,{icon:"panel",label:b?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>k(!b)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(O,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:c=>{e.setScope(c.target.value),f("inbox"),k(!1)},children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(c=>(0,v.jsx)("option",{value:c,children:c},c))}),(0,v.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ce.filter(c=>!e.settings.watchedLists.includes(c)).map(c=>(0,v.jsx)("option",{value:c,children:c},c))})]}),(0,v.jsx)(O,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(O,{name:"search"}),(0,v.jsx)("input",{ref:ne,list:"kp-search-history",onKeyDown:c=>{if(!c.nativeEvent.isComposing)if(c.key==="Escape")we.current=void 0,e.applyQuery("");else if(c.key==="Enter"){c.preventDefault();let A=e.draft.trim();e.loadedKey===e.listKey&&A===e.query&&!e.busy?e.rows[0]&&ut(e.rows[0]):(we.current=A,e.applyQuery(A))}else c.key==="ArrowDown"&&(c.preventDefault(),lt(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:c=>{we.current=void 0,e.setDraft(c.target.value),f("inbox"),k(!1)}}),(0,v.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(c=>(0,v.jsx)("option",{value:c},c))}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(Le,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(Le,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+In(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Oe})}),(0,v.jsx)(Le,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,v.jsx)(Le,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:w,onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||$e()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":wt,"data-tooltip":wt,children:[(0,v.jsx)(O,{name:"more"}),(e.syncing||mt)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{$e(),m("filter")},children:[(0,v.jsx)(O,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{$e(),Oe()},children:[(0,v.jsx)(O,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{$e(),m("settings")},children:[(0,v.jsx)(O,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{$e(),m("shortcuts")},children:[(0,v.jsx)(O,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:Y,className:"kp-ai-toggle","aria-expanded":tt,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!ie||x!==ie&&!(L&&h==="inbox"),onClick:()=>{tt?I():(f("mail"),T(ie))},children:[(0,v.jsx)(O,{name:tt?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Ye,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(O,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:c=>{c&&(c.inert=!L&&b)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")],["watch","bell",n("\u5173\u6CE8","Watched")]].map(([c,A,le])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===c,onClick:()=>e.setFilter(c),onDoubleClick:fe=>{fe.preventDefault(),rt()},children:[(0,v.jsx)(O,{name:A,size:14}),le]},c)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:oe,"aria-expanded":re,onClick:()=>Ne(!re),children:[n("\u89C6\u56FE","Views")," ",(0,v.jsx)(O,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(Le,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!zt,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(Le,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(c=>!c)})]}),(0,v.jsx)(xt,{open:re&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(c=>(0,v.jsx)("button",{onClick:()=>{e.setMode(c.mode??"topic"),e.setScope(c.scope??""),e.setFilter(c.readFilter??"all"),e.applyQuery(c.query),Ne(!1),oe.current?.focus({preventScroll:!0})},children:c.name},c.id))})}),(dt.author||dt.type||dt.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(c=>dt[c]).map(c=>(0,v.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(cn({...dt,[c]:""})),children:[dt[c]," \xD7"]},c)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,c])=>!c.error).map(([c])=>c).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:e.searchingList?n("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):n("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:e.cancelSearch,children:n("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:ue,onScroll:c=>{Z.current===void 0&&N.current.set(e.listKey,c.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),Re.rows.map((c,A)=>{let le=c.memberIds??[c.id],fe=le.some(J=>e.flags.favorite[J.toLowerCase()]),Se=le.some(J=>!e.flags.read?.[J.toLowerCase()]),Qe=le.some(J=>{let W=e.flags.watch?.[J.toLowerCase()];return W!==void 0&&c.date>W}),ht=Et(c.date),Mt=ht.heading,Nt=c===Re.nested,E=!Nt&&At!==Mt;Nt||(At=Mt);let M=c.activity?.revision,B=c.activity?.reply,G=(0,v.jsx)(an,{type:c.type,t:n,version:c.version});return(0,v.jsxs)("div",{children:[E&&(0,v.jsxs)("div",{className:"kp-day",children:[Mt," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":A,tabIndex:A===Math.min(pe,Re.rows.length-1)?0:-1,onFocus:()=>je(A),className:"kp-mail-row","data-kind":c.type,"data-series-child":Nt||void 0,"data-unread":Se||void 0,"aria-current":Re.current===A,onClick:()=>ut(c),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[Se&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&G,(0,v.jsx)("strong",{title:c.title,children:c.title})]}),!e.compact&&c.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[c.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),c.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),c.preview]}),!e.compact&&c.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+c.filePath,children:[(0,v.jsx)(O,{name:"files",size:12}),c.fileCountLabel&&c.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:n(c.fileCountLabel+" \u4E2A\u6587\u4EF6",c.fileCountLabel+" files")}),(0,v.jsx)("code",{children:c.filePath.split("/").pop()}),c.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",c.additions]}),c.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",c.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(c.parts??0)>1&&(0,v.jsx)("span",{children:n(c.parts+" \u4E2A\u8865\u4E01",c.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:c.list}),e.compact&&G,(0,v.jsxs)("span",{className:"kp-row-author",children:[c.lastAuthor?(e.compact?"":c.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+c.lastAuthor:c.author,!e.compact&&!c.preview&&!c.filePath&&!c.lastAuthor&&c.authorEmail&&c.authorEmail!==c.author&&" <"+c.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),Qe&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),fe&&(0,v.jsx)(O,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:ht.iso,title:ht.full,children:ht.label}),c.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(O,{name:"reply",size:12}),c.replies]})]})]}),e.filter==="favorite"&&(M||B)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[M&&(0,v.jsxs)("button",{onClick:()=>Vt(c,M),children:[(0,v.jsx)(O,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+M.version]}),B&&(0,v.jsxs)("button",{title:B.excerpt||B.title,onClick:()=>Vt(c,B),children:[(0,v.jsx)(O,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+B.author,B.excerpt&&" \xB7 "+B.excerpt]})]})]})]},c.key)}),!Re.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(c,A)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},A)),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?n("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:ft,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:Oe,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!L&&!b&&(0,v.jsx)(vn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:qe.inboxMax,size:qe.inbox,resize:$t,dragging:g}),(0,v.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:Te&&L!==void 0&&(j||!L||h==="mail")?H.map((c,A)=>(0,v.jsx)("div",{className:"kp-route",hidden:A!==H.length-1,children:(0,v.jsx)(vr,{id:c.id,compareFrom:c.compareFrom,openLetter:!!c.activityVisit&&!c.compareFrom,active:A===H.length-1,onReady:V,aiOpen:tt&&A===H.length-1,closeAi:I,overlay:qe.overlay,parent:A>0?H[A-1]?.title:void 0,back:It,divider:tt&&!qe.overlay&&A===H.length-1?(0,v.jsx)(vn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:qe.ai,min:240,max:qe.aiMax,resize:nt,dragging:g}):null,row:Te,box:e,t:n,locale:l,notify:St,select:ct,selectPart:le=>ct(le.id,le.baseSubject,Yt({kind:"mail",summary:le,favorite:!1,replyCount:0,isReply:!!le.inReplyTo}))})},JSON.stringify([c.id,c.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(O,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),o==="settings"&&(0,v.jsx)(Kn,{boot:t,knownLists:ce,box:e,t:n,close:()=>m(void 0)}),o==="filter"&&(0,v.jsx)(Qn,{boot:t,box:e,t:n,close:()=>m(void 0)}),o==="shortcuts"&&(0,v.jsx)(Qt,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:n("\u5173\u95ED","Close"),close:()=>m(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:Ke.map(c=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:c.keys.map(A=>(0,v.jsx)("kbd",{children:A},A))}),(0,v.jsx)("dd",{children:c.label})]},c.keys.join("+")+c.label))})}),Ze&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:Ze})]})}function wr(){return{inject:["slots","locale"],apply(t){let r=Dn(t),i=()=>(0,Rn.createElement)(yr,{useLocale:r.useLocale}),a=({size:e=19}={})=>(0,Rn.createElement)(O,{name:"post",size:e});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},i)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var ha=wr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
