/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var gn=Object.defineProperty;var Lr=Object.getOwnPropertyDescriptor;var Sr=Object.getOwnPropertyNames;var Mr=Object.prototype.hasOwnProperty;var Nr=(t,r)=>{for(var a in r)gn(t,a,{get:r[a],enumerable:!0})},Tr=(t,r,a,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let e of Sr(r))!Mr.call(t,e)&&e!==a&&gn(t,e,{get:()=>r[e],enumerable:!(i=Lr(r,e))||i.enumerable});return t};var Rr=t=>Tr(gn({},"__esModule",{value:!0}),t);var gi={};Nr(gi,{plugin:()=>hi});module.exports=Rr(gi);var Rn=require("react");var Ft=require("react");function In(t){let r=n=>t.locale.subscribe(n),a=()=>t.locale.getSnapshot();function i(n="auto"){let l=(0,Ft.useSyncExternalStore)(r,a,a),o=typeof l?.active=="string"?l.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,Ft.useCallback)((m,h)=>s?m:h,[s])}function e(n="auto"){let l=(0,Ft.useSyncExternalStore)(r,a,a),o=typeof l?.active=="string"?l.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,Ft.useCallback)((h,u)=>s?h:u,[s]),locale:s?"zh":"en"}}return{useT:i,useLocale:e,localeSnapshot:a}}function Dn(t,r,a=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let i=a-t;if(i<0)return r("\u521A\u521A","just now");let e=Math.floor(i/6e4);if(e<1)return r("\u521A\u521A","just now");if(e<60)return r(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return r(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let l=Math.floor(n/24);return l===1?r("\u6628\u5929","yesterday"):l<30?r(`${l} \u5929\u524D`,`${l}d ago`):Pr(t)}function Pr(t){if(!t||!Number.isFinite(t))return"\u2014";let r=new Date(t),a=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${a(r.getMonth()+1)}-${a(r.getDate())}`}function Ct(t,r="zh"){if(!t||!Number.isFinite(t))return"\u2014";let a=new Date(t);try{return a.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return a.toISOString()}}function Ut(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var X=require("react");var Ir=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,Dr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Ar={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function An(t){let r=t.toLowerCase(),a=r.split("/").pop()??r;return/\.(c|h)$/.test(a)?"c":/\.(cc|cpp|hpp|cxx)$/.test(a)?"cpp":/\.(rs)$/.test(a)?"rust":/\.(py)$/.test(a)?"python":/\.(sh)$/.test(a)?"sh":a==="kconfig"||/\.(mk)$/.test(a)||a==="makefile"?"make":/\.(yaml|yml)$/.test(a)?"yaml":/\.(json)$/.test(a)?"json":/\.(ts|tsx|js|jsx)$/.test(a)?"javascript":(/\.(md|rst|txt)$/.test(a),"text")}function En(t){let r=t.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function Er(t){let r=t.replace(/\r\n/g,`
`).split(`
`),a=-1;for(let l=0;l<r.length;l+=1){if(/^diff --git /.test(r[l])){a=l;break}if(/^--- /.test(r[l])&&l+2<r.length&&/^\+\+\+ /.test(r[l+1])&&/^@@ /.test(r[l+2])){a=l;break}}if(a<0){let l=r.findIndex(o=>/^@@ -\d/.test(o));if(l>=0){let o=l;for(;o>0&&(/^--- /.test(r[o-1])||/^\+\+\+ /.test(r[o-1]));)o-=1;a=o}}if(a<0)return{diffText:"",commitMessage:t.trim()};let i=r.slice(0,a).join(`
`),e=r.slice(a).join(`
`),n=[];for(let l of i.split(`
`)){if(/^---\s*$/.test(l))break;n.push(l)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function zr(t){let r={},i=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let e of i){let n=Ir.exec(e.trim());if(n===null)continue;let l=n[1];if(!Dr.has(l.toLowerCase()))continue;let o=Ar[l.toLowerCase()]??l;r[o]===void 0&&(r[o]=[]),r[o].includes(n[2].trim())||r[o].push(n[2].trim())}return r}function jr(t){let r='^diff --git "a/(.+)" "b/(.+)"$',a=new RegExp(r).exec(t);if(a!==null)return{oldPath:a[1],newPath:a[2]};let i=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(i!==null){let e=i[1],n=i[2];if(e===n)return{oldPath:e,newPath:n};let o=t.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function zn(t){let r=(t??"").replace(/\r\n/g,`
`),{diffText:a,commitMessage:i}=Er(r),e=zr(r);if(!(a.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:""};let l=15e5,o=a.length>l,s=(o?a.slice(0,l):a).split(`
`),m=[],h,u,k=0,b=0,w=!1,R=!1,A=()=>{h!==void 0&&m.push(h),h=void 0,u=void 0},L=(N,d)=>{A();let f=d==="/dev/null"?N:d,C={oldPath:N,newPath:d,path:f,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:An(f)};return h=C,w=!1,R=!1,C};for(let N=0;N<s.length;N+=1){let d=s[N];if(d.startsWith("diff --git ")){let S=jr(d),Q=S?.oldPath??"unknown",G=S?.newPath??"unknown";L(Q,G).headerLines.push(d);continue}if(d.startsWith("--- ")&&N+1<s.length&&s[N+1].startsWith("+++ ")){let S=En(d.slice(4).split("	")[0]),Q=En(s[N+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!R?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&S==="/dev/null"?h.oldPath:S,h.newPath=Q,h.path=Q==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:S:Q,h.language=An(h.path)):L(S,Q),R=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(d),h.headerLines.push(s[N+1])),N+=1;continue}if(h===void 0)if(/^@@ -\d/.test(d))L("unknown","unknown");else continue;let f=h;if(f===void 0)continue;if(d.startsWith("new file mode")){f.status="added",f.headerLines.push(d);continue}if(d.startsWith("deleted file mode")){f.status="removed",f.headerLines.push(d);continue}if(d.startsWith("rename from ")){f.status="renamed",f.oldPath=d.slice(12).trim(),f.headerLines.push(d);continue}if(d.startsWith("rename to ")){f.status="renamed",f.newPath=d.slice(10).trim(),f.path=f.newPath,f.headerLines.push(d);continue}if(d.startsWith("copy from ")){f.status="copied",f.oldPath=d.slice(10).trim(),f.headerLines.push(d);continue}if(d.startsWith("copy to ")){f.status="copied",f.newPath=d.slice(8).trim(),f.path=f.newPath,f.headerLines.push(d);continue}if(d.startsWith("GIT binary patch")||d.startsWith("Binary files ")&&d.endsWith(" differ")){f.isBinary=!0,f.status="binary",f.headerLines.push(d),w=!0;continue}if(w){f.headerLines.length<40&&f.headerLines.push(d);continue}if(d.startsWith("index ")||d.startsWith("similarity index ")||d.startsWith("dissimilarity index ")||d.startsWith("old mode ")||d.startsWith("new mode ")){f.headerLines.push(d);continue}let C=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(d);if(C!==null){u={oldStart:Number(C[1]),oldLines:C[2]===void 0?1:Number(C[2]),newStart:Number(C[3]),newLines:C[4]===void 0?1:Number(C[4]),header:C[5].trim(),lines:[]},f.hunks.push(u),k=u.oldStart,b=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&b>=u.newStart+u.newLines&&!d.startsWith("\\")){u=void 0;continue}if(d.startsWith("+")&&!d.startsWith("+++ ")){let S=d.slice(1);u.lines.push({type:"+",text:S,newNo:b}),b+=1,f.additions+=1}else if(d.startsWith("-")&&!d.startsWith("--- ")){let S=d.slice(1);u.lines.push({type:"-",text:S,oldNo:k}),k+=1,f.deletions+=1}else if(d.startsWith(" ")){let S=d.slice(1);u.lines.push({type:" ",text:S,oldNo:k,newNo:b}),k+=1,b+=1}else d.startsWith("\\")?u.lines.push({type:"\\",text:d.slice(1).trim()}):d===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:b}),k+=1,b+=1)}}A();let H=new Map;for(let N of m){let d=H.get(N.path);if(!d){H.set(N.path,N);continue}d.hunks.push(...N.hunks),d.headerLines.push(...N.headerLines),d.additions+=N.additions,d.deletions+=N.deletions,d.isBinary||=N.isBinary}let Y=[...H.values()],J=0,V=0;for(let N of Y)J+=N.additions,V+=N.deletions,N.status==="added"&&(N.oldPath="/dev/null"),N.status==="removed"&&(N.newPath="/dev/null"),N.isBinary&&(N.language="binary");for(let N of Y)N.status==="modified"&&N.hunks.length===0&&N.headerLines.some(d=>d.startsWith("rename from"))&&(N.status="renamed");return{isPatch:!0,files:Y,additions:J,deletions:V,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:a,...o?{truncated:!0}:{}}}function jn(t){let r=t.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return t;let a=r.patch.files.map(o=>o.path);if(new Set(a).size===a.length)return t;let i=r.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of i.matchAll(e)){let c=o.index+o[0].length,s=i.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===r.id.toLowerCase()){i=i.slice(0,o.index);break}}let n=zn(i);if(!n.isPatch)return t;let l={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...t,summary:{...t.summary,...l},mail:{...r,...l,bodyText:i,patch:n}}}var Tt=class extends Error{code;detail;constructor(r,a="lore-lens/error",i){super(r),this.name="ApiError",this.code=a,this.detail=i}};async function qr(t,r){let a=await t.text(),i;try{i=JSON.parse(a)}catch{throw new Tt(`Lore Lens RPC ${r} returned HTTP ${t.status}`,"lore-lens/http")}if(!i||i.ok!==!0){let e=i&&"error"in i?i.error:void 0;throw new Tt(e?.message??`Lore Lens RPC ${r} failed`,e?.code??"lore-lens/rpc")}return i.value}async function ce(t,r={},a){let i;try{i=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:r}),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new Tt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return qr(i,t)}async function ot(t,r){return jn(await ce("mail.get",t,r))}async function Ht(t,r,a){let i;try{i=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let m=s instanceof Error?s.message:String(s);throw new Tt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!i.ok||!i.body){let s=await i.text().catch(()=>""),m=`AI request failed with HTTP ${i.status}`,h="ai/http";try{let u=JSON.parse(s);u.error?.message&&(m=u.error.message),u.error?.code&&(h=u.error.code)}catch{s.trim()!==""&&(m=s.trim().slice(0,400))}r.onError?.({code:h,message:m});return}let e=i.body.getReader(),n=new TextDecoder,l="",o=!1,c=s=>{let m="message",h=[];for(let k of s.split(`
`)){let b=k.replace(/\r$/,"");b.startsWith("event:")?m=b.slice(6).trim():b.startsWith("data:")&&h.push(b.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}m==="meta"?r.onMeta?.(u):m==="delta"?r.onDelta?.(typeof u.text=="string"?u.text:""):m==="done"?(o=!0,r.onDone?.(u)):m==="error"&&(o=!0,r.onError?.(u))};try{for(;;){let{done:s,value:m}=await e.read();if(s)break;l+=n.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(l))!==null;){let u=l.slice(0,h.index);l=l.slice(h.index+h[0].length),c(u)}}l+=n.decode(),l.trim()&&c(l),!o&&!a?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;r.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function nn(t,r,a="text/plain;charset=utf-8"){let i=new Blob([r],{type:a}),e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=t,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function vt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let a=document.execCommand("copy");return r.remove(),a}catch{return!1}}var Lt=require("react");var qn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var Ne=require("react/jsx-runtime");function B({name:t,size:r=16,filled:a=!1}){let i=qn[t];return(0,Ne.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:"0 0 24 24",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:i.map((e,n)=>e.tag==="circle"?(0,Ne.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,Ne.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,Ne.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function Qe({children:t,title:r}){return(0,Ne.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,Ne.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Ne.jsx)(B,{name:"right",size:15})}),t]})}function _t({expanded:t,onClick:r,children:a}){return(0,Ne.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:r,children:(0,Ne.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Ne.jsx)(B,{name:"right",size:13}),a]})})}function xt({open:t,children:r}){let a=(0,Lt.useRef)(null),[i,e]=(0,Lt.useState)(t);return(0,Lt.useLayoutEffect)(()=>{let n=a.current;if(n.inert=!t,t){e(!0);return}if(!i)return;let l=n.getAnimations?.()??[];if(!l.length){e(!1);return}let o=!1;return Promise.allSettled(l.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[t,i]),(0,Ne.jsx)("div",{ref:a,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,Ne.jsx)("div",{children:(t||i)&&r})})}function ve({icon:t,label:r,className:a,onClick:i,active:e,expanded:n,disabled:l,count:o,iconSize:c,type:s="button"}){return(0,Ne.jsxs)("button",{type:s,className:"kp-tool"+(a?" "+a:""),"aria-label":o?r+" ("+o+")":r,"data-tooltip":o?r+" ("+o+")":r,"aria-pressed":e,"aria-expanded":n,disabled:l,onClick:i,children:[(0,Ne.jsx)(B,{name:t,size:c,filled:t==="star"&&e}),o!==void 0&&o>0&&(0,Ne.jsx)("small",{"aria-hidden":"true",children:o})]})}function Kt({title:t,closeLabel:r="Close",close:a,children:i}){let e=(0,Lt.useRef)(null);return(0,Lt.useEffect)(()=>{let n=e.current;return n.showModal(),()=>n.close()},[]),(0,Ne.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":t,onCancel:a,onClick:n=>{n.target===e.current&&a()},children:(0,Ne.jsxs)("div",{children:[(0,Ne.jsxs)("header",{children:[(0,Ne.jsx)("h2",{children:t}),(0,Ne.jsx)(ve,{label:r,icon:"close",onClick:a})]}),i]})})}var Fr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function rn({type:t,t:r,version:a}){return(0,Ne.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,Ne.jsx)(B,{name:Fr[t],size:13}),Hr(t,r),a?" v"+a:""]})}function Hr(t,r){switch(t){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var Wr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function kn(t,r,a){let i=t===void 0?void 0:Wr[t];return i!==void 0?a?a(i[0],i[1]):i[1]:r}function pe(t,r){if(t instanceof Tt){if(t.code==="lore-lens/network"){let a=t.detail??t.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${a}`,`Cannot reach Lore Lens backend: ${a}`):t.message}return kn(t.code,t.message,r)}return t instanceof Error?t.message:String(t)}function Br(t,r){if(!t)return;let a=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(a&&!a.startsWith(">")&&a.toLowerCase()!==r.toLowerCase())return a.length>240?a.slice(0,239).trimEnd()+"\u2026":a}function Qt(t){let r=t.kind==="topic"?t:t.summary,a=r.baseSubject||r.subject,i=Br(r.excerpt,a),e;if(t.kind==="topic"){let n=t.messages.find(l=>l.id===t.latestId);if(i&&n?.inReplyTo&&n.id!==t.rootId&&n.excerpt===r.excerpt&&(e="reply"),!i){let l=t.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==a);l&&(i=l.baseSubject,e="part")}}return{activity:t.activity,preview:i,previewSource:e,filePath:r.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(n=>n.id),...(t.parts??[]).map(n=>n.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(n=>n.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:r.list,title:a,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:t.replyCount}}function Fn(t){return{rows:t.items.map(Qt),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function bn(t){let r=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function Hn(t,r){let a=bn(t),i=new Date(t);i.setDate(i.getDate()-1);let e=bn(i),n=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let o=new Date(l);if(!l||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=bn(o),s=c===a?r==="zh"?"\u4ECA\u5929":"Today":c===e?r==="zh"?"\u6628\u5929":"Yesterday":c,m=n.format(o);return{heading:s,label:c===a||c===e?s+" "+m:c,full:c+" "+m,iso:o.toISOString()}}}function Yt(t,r,a){return Math.round(Math.max(r,Math.min(t,a)))}function Wn(t,r,a,i,e){let n=Math.max(0,t-30),o=t<=730||n<600+(r?0:240),c=a&&!o,s=Math.max(240,Math.min(520,n-360-(c?240:0))),m=Yt(i??t*.31,240,s),h=n-(r?0:m),u=Math.max(240,Math.min(480,h-360)),k=Yt(e??h*.32,240,u);return{inbox:m,ai:k,overlay:o,aiMax:u,inboxMax:c?Math.min(s,n-360-k):s}}var an=require("react");var Bn=require("react/jsx-runtime");function vn({label:t,size:r,min:a,max:i,reverse:e=!1,resize:n,dragging:l}){let o=(0,an.useRef)();(0,an.useEffect)(()=>()=>{o.current&&l(!1)},[l]);function c(){let s=o.current;s&&(o.current=void 0,n(s.last,!0),l(!1))}return(0,Bn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":a,"aria-valuemax":i,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:r,last:r},l(!0))},onPointerMove:s=>{let m=o.current;!m||m.id!==s.pointerId||(m.last=Yt(m.start+(e?-1:1)*(s.clientX-m.x),a,i),n(m.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let m=s.shiftKey?32:12,h=e?-1:1,u;if(s.key==="Home")u=a;else if(s.key==="End")u=i;else if(s.key==="ArrowLeft")u=r-m*h;else if(s.key==="ArrowRight")u=r+m*h;else return;s.preventDefault(),n(Yt(u,a,i),!0)}})}var on=require("react");function $n(){let t,r=!1,a=0,i=!1,e=-1/0;function n(o){r=o.scrollTop<=1,a=0,t=void 0,i=!1}function l(o,c,s){if(!o||i||c.clientHeight<=0)return;let m=o<0?"newer":"older";if(t!==m&&(a=0),t=m,a=(m==="newer"?r&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?a+Math.abs(o):0,!(a<s))return i=!0,m}return{beginTouch(o){n(o),e=-1/0},touch(o,c){return l(o,c,42)},wheel(o,c,s){let m=o<0?"newer":"older";return(s-e>180||t&&t!==m)&&n(c),e=s,l(o,c,24)}}}function On(t,r,a){let i=(0,on.useRef)(a);i.current=a,(0,on.useEffect)(()=>{let e=t.current;if(!e)return;let n=$n(),l;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let b=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,w=n.wheel(k.deltaY*b,e,k.timeStamp);w&&i.current(w)}function c(k){let b=k.touches[0];l=k.touches.length===1?{id:b.identifier,x:b.clientX,y:b.clientY,lastY:b.clientY}:void 0,l&&n.beginTouch(e)}function s(k){if(!l||!k||k.identifier!==l.id)return;let b=l.lastY-k.clientY;if(l.lastY=k.clientY,Math.abs(k.clientX-l.x)>Math.abs(k.clientY-l.y))return;let w=n.touch(b,e);w&&i.current(w)}function m(k){if(k.touches.length!==1){l=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),l=void 0}function u(){l=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",u),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",u)}},[t,r])}function sn(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var K=require("react");var Vn="lore-lens/",Or="kernel-post/";function _e(t,r){try{let a=localStorage.getItem(Vn+t)??localStorage.getItem(Or+t);return a===null?r:JSON.parse(a)??r}catch{return r}}function Te(t,r){try{localStorage.setItem(Vn+t,JSON.stringify(r))}catch{}}function ln(t,r){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function Gt(t){let r={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return r;let a=[];for(let i of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(i);if(e){let n=e[1],l=e[2]??e[3];if(!r[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){r[n]=l;continue}}a.push(i)}return r.text=a.join(" "),r}function cn(t){let r=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...r].filter(Boolean).join(" ").trim()}function Vr(t){let r={...t,..._e("view/"+t.id,{})};return{...r,query:r.query,readFilter:sn(r.readFilter)}}function Zt(t){return t.filter(r=>!r.builtin).map(Vr)}function Un(t,r,a=8){let i=r.trim();return i===""?t.slice(0,a):[i,...t.filter(e=>e!==i)].slice(0,a)}function pn(t){ce("ui.save",t).catch(()=>{})}function _n(t,r=pe){let[a,i]=(0,K.useState)(t.settings),[e,n]=(0,K.useState)(t.ui.selectedList||""),[l,o]=(0,K.useState)(sn(t.ui.readFilter)),[c,s]=(0,K.useState)(t.ui.searchQuery||""),[m,h]=(0,K.useState)(c),[u,k]=(0,K.useState)(t.ui.listMode||a.listMode),[b,w]=(0,K.useState)(t.ui.compact===!0),[R,A]=(0,K.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[L,H]=(0,K.useState)([]),[Y]=(0,K.useState)(()=>_e("reading",void 0)),[J,V]=(0,K.useState)(Y?.row),[N,d]=(0,K.useState)(t.ui.diffMode||t.settings.diffMode),[f,C]=(0,K.useState)(Zt(t.views)),[S,Q]=(0,K.useState)(t.sync),[G,y]=(0,K.useState)({}),[j,te]=(0,K.useState)({}),[T,ae]=(0,K.useState)("list"),Se=(0,K.useRef)(),ne=(0,K.useRef)(new Map),Be=(0,K.useRef)(L);Be.current=L;let ke=(0,K.useRef)(!0),[Me,I]=(0,K.useState)(0),[Z,x]=(0,K.useState)(!1),[D,re]=(0,K.useState)(!1),[Ae,Ge]=(0,K.useState)(""),[$e,Pe]=(0,K.useState)(""),[Ke,ue]=(0,K.useState)(""),[he,we]=(0,K.useState)([]),[F,ie]=(0,K.useState)(!1),[be,Ie]=(0,K.useState)(t.sync.pendingNew),[Ce,lt]=(0,K.useState)(t.sync.lastSyncAt),[et,Ee]=(0,K.useState)(!1),[$t,tt]=(0,K.useState)(),[dt,Dt]=(0,K.useState)(!1),[ut,St]=(0,K.useState)(()=>{let P=_e("search-history",[]);return Array.isArray(P)?P.filter(U=>typeof U=="string").slice(0,8):[]}),ft=(0,K.useRef)(),Ot=(0,K.useRef)(t.ui.selectedId),ct=(0,K.useRef)(),nt=(0,K.useRef)(),rt=(0,K.useRef)(),ze=(0,K.useRef)(),it=(0,K.useRef)(),Oe=(0,K.useRef)(!0),De=JSON.stringify([e,c,u,l]),Ve=(0,K.useRef)(De);Ve.current=De,(0,K.useEffect)(()=>{let P=setTimeout(()=>s(m.trim()),240);return()=>clearTimeout(P)},[m]);let Et=P=>{h(P),s(P.trim()),At(P)};function At(P){P.trim()!==""&&St(U=>{let _=Un(U,P);return Te("search-history",_),_})}(0,K.useEffect)(()=>{pn({selectedList:e,searchQuery:c,readFilter:l,listMode:u,compact:b})},[e,c,l,u,b]);let mt=(0,K.useCallback)(async(P=!1,U=!1)=>{if(P&&(rt.current||nt.current||!ft.current))return;rt.current?.abort();let _=new AbortController;rt.current=_,x(!0),Pe("");try{async function ee(He,gt){let at=await ce("list.query",{projection:"reader-v3",list:e,query:c,mode:u,readFilter:l,limit:a.pageSize,cursor:He,loadOlder:gt,includeNew:!1},_.signal);return"rows"in at?at:Fn(at)}let W=await ee(P?ft.current:null,P);if(_.signal.aborted||Ve.current!==De)return;let me=ne.current.get(De),Ue=[...W.rows],qe=U&&me?.rows[0],bt=new Set;for(;qe&&W.cursor&&W.rows.length&&!bt.has(W.cursor);){let He=W.rows[W.rows.length-1];if(He.date<qe.date||He.date===qe.date&&He.key.localeCompare(qe.key)>=0)break;if(bt.add(W.cursor),W=await ee(W.cursor,!1),_.signal.aborted||Ve.current!==De)return;Ue.push(...W.rows)}let jt=me?.rows??[],qt=U&&jt.length>0,tn=new Map((P||qt?jt:[]).map(He=>[He.key,He]));for(let He of Ue)tn.set(He.key,He);let Vt=[...tn.values()].sort((He,gt)=>gt.date-He.date||He.key.localeCompare(gt.key));if(P&&!Ue.length&&W.olderError)return ae("older"),Pe(W.olderError),!1;let hn=qt?me?.cursor:W.cursor,Pn=qt?me.more:W.hasMore&&!!hn;if(ft.current=hn,ne.current.set(De,{rows:Vt,cursor:hn,more:Pn}),ne.current.size>12&&ne.current.delete(ne.current.keys().next().value),H(Vt),Ge(De),re(Pn),Ie(W.pending),ke.current){ke.current=!1;let He=Ot.current;if(!Y?.row&&He&&!Vt.some(gt=>gt.id===He)){let gt=await ce("mail.get",{id:He,fetch:!1},_.signal);if(!_.signal.aborted&&gt.mail){let at=gt.summary;V(Cr=>Cr??{key:at.id,id:at.id,list:at.list,title:at.baseSubject,author:at.fromName,date:at.date,type:at.type,replies:0})}}else!Y?.row&&!c&&l==="all"&&V(gt=>gt??Vt.find(at=>at.id===He)??Vt[0])}return!0}catch(ee){_.signal.aborted||(ae(P?"older":"list"),Pe(r(ee)))}finally{rt.current===_&&(rt.current=void 0,x(!1))}},[e,c,l,u,a.pageSize,a.hideBots,De,Y,r]);(0,K.useEffect)(()=>{nt.current?.abort(),nt.current=void 0;let P=ne.current.get(De);H(P?.rows??[]),Ge(P?De:""),re(P?.more??!1),ft.current=P?.cursor,ze.current?.abort(),ze.current=void 0,te({}),Ee(!1),tt(void 0),Dt(!1)},[De]),(0,K.useEffect)(()=>(mt(!1,!!ne.current.get(De)),()=>rt.current?.abort()),[mt,Me]),(0,K.useEffect)(()=>{J&&pn({selectedId:J.id})},[J?.id]);let wt=e?[e]:a.watchedLists;async function p(P=!1){if(!c||ze.current)return;let U=new AbortController;ze.current=U,Ee(!0),tt(void 0),Pe(""),At(c);let _={...j};try{for(let W of wt){if(U.signal.aborted)return;if(!(P&&!_[W]?.error)&&!(_[W]&&!_[W].error&&_[W].next===void 0)){tt(W);try{let me=await ce("search.remote",{query:c,lists:[W],offset:_[W]?.next??0,limit:a.pageSize},U.signal);if(U.signal.aborted)return;if(me.error)throw new Error(me.error);_[W]={next:me.nextOffset}}catch(me){if(U.signal.aborted)return;_[W]={next:_[W]?.next??0,error:r(me)}}if(U.signal.aborted)return;te({..._})}}if(U.signal.aborted)return;let ee=wt.filter(W=>_[W]?.error);Dt(wt.every(W=>!!_[W]&&!_[W].error&&_[W].next===void 0)),Ee(!1),ze.current=void 0,await mt(!1,!0),ee.length&&Ve.current===De&&(ae("remote"),Pe(ee.map(W=>W+" \xB7 "+_[W].error).join(" | ")))}finally{ze.current===U&&(ze.current=void 0,Oe.current&&(Ee(!1),tt(void 0)))}}let q=(0,K.useCallback)(()=>{ze.current?.abort(),ze.current=void 0,Ee(!1),tt(void 0),Dt(!1)},[]),oe=(0,K.useCallback)(P=>{if(ct.current)return ct.current;let U=new AbortController;it.current=U,ie(!0);let _=P??[...new Set([...a.watchedLists,...e?[e]:[]])],ee=ce("sync.run",{lists:_},U.signal).then(W=>{if(U.signal.aborted)return;ue(W.errors.join(" \xB7 "));let me=_.filter(qe=>W.errors.some(bt=>bt.startsWith(qe+":")));we(W.errors.length===0?[]:me.length>0?me:_),Q(W.status),y(qe=>{let bt={...qe};for(let jt of _){delete bt[jt];let qt=W.errors.find(tn=>tn.startsWith(jt+":"));qt&&(bt[jt]=qt)}return bt}),lt(W.status.lastSyncAt),Ie(W.status.pendingNew);let Ue=JSON.parse(Ve.current)[3]==="favorite";return W.fetched&&(!Be.current.length||Ue)&&!nt.current&&I(qe=>qe+1),W}).catch(W=>{U.signal.aborted||(ue(r(W)),we(_))}).finally(()=>{it.current===U&&(ct.current=void 0,it.current=void 0,Oe.current&&ie(!1))});return ct.current=ee,ee},[e,a.watchedLists,r]);(0,K.useEffect)(()=>{let P=!1;async function U(){ct.current&&await ct.current,P||await oe()}U();let _=setInterval(()=>{document.hidden||oe()},a.syncIntervalMinutes*6e4);return()=>{P=!0,clearInterval(_)}},[oe,a.syncIntervalMinutes]),(0,K.useEffect)(()=>(Oe.current=!0,()=>{Oe.current=!1,it.current?.abort(),ze.current?.abort(),nt.current?.abort()}),[]);let fe=(0,K.useRef)(Promise.resolve()),ge=(0,K.useCallback)((P,U)=>(fe.current=fe.current.then(async()=>{let _=await ce("flags.set",{id:P,kind:"favorite",value:U});if(Oe.current){A(_.flags);for(let ee of ne.current.keys()){let[,W,,me]=JSON.parse(ee);(me==="favorite"||/is:(?:starred|favorite)/.test(W))&&ne.current.delete(ee)}/favorite|is:starred/.test(Ve.current)&&I(ee=>ee+1)}}).catch(_=>{Oe.current&&(ae("flag"),Se.current=()=>{ge(P,U)},Pe(r(_)))}),fe.current),[r]),Fe=(0,K.useCallback)((P,U=!0)=>{let _=(Array.isArray(P)?P:[P]).filter(ee=>ee.trim()!=="");return _.length===0?Promise.resolve():(A(ee=>{let W={...ee.read??{}},me=Date.now();for(let Ue of _){let qe=Ue.toLowerCase();U?W[qe]=me:delete W[qe]}return{...ee,read:W}}),ce("flags.set",{ids:_,kind:"read",value:U}).then(ee=>{if(!Oe.current)return;A(ee.flags);let[,W,,me]=JSON.parse(Ve.current);if(me!=="unread"&&/is:(?:unread|read)\b/i.test(W)){for(let Ue of ne.current.keys()){let[,qe,,bt]=JSON.parse(Ue);bt!=="unread"&&/is:(?:unread|read)\b/i.test(qe)&&ne.current.delete(Ue)}I(Ue=>Ue+1)}}).catch(ee=>{Oe.current&&Pe(r(ee))}))},[r]),ht=(0,K.useCallback)(async()=>{try{let[P,U,_,ee]=JSON.parse(Ve.current),W=await ce("read.markAll",{...P?{list:P}:{},query:U??"",mode:_,readFilter:ee});if(!Oe.current)return;A(W.flags);for(let me of ne.current.keys()){let[,Ue,,qe]=JSON.parse(me);(qe==="unread"||/is:(?:unread|read)\b/i.test(Ue))&&ne.current.delete(me)}(ee==="unread"||/is:(?:unread|read)\b/i.test(U??""))&&I(me=>me+1)}catch(P){Oe.current&&Pe(r(P))}},[r]),Mt=(0,K.useCallback)((P,U)=>{let _=(Array.isArray(P)?P:[P]).filter(ee=>ee.trim()!=="");return _.length===0?Promise.resolve():(A(ee=>{let W={...ee.watch??{}},me=Date.now();for(let Ue of _){let qe=Ue.toLowerCase();U?W[qe]=me:delete W[qe]}return{...ee,watch:W}}),ce("flags.set",{ids:_,kind:"watch",value:U}).then(ee=>{if(!Oe.current)return;A(ee.flags);let[,,,W]=JSON.parse(Ve.current);if(W==="watch"){for(let me of ne.current.keys()){let[,,,Ue]=JSON.parse(me);Ue==="watch"&&ne.current.delete(me)}I(me=>me+1)}}).catch(ee=>{Oe.current&&Pe(r(ee))}))},[r]),Nt=(0,K.useCallback)(P=>{ne.current.clear(),H([]),Ie(P.pendingNew),Q(P),I(U=>U+1)},[]);async function zt(P=!1){if(nt.current||rt.current||ze.current||Ve.current!==De)return!1;let U=new AbortController;nt.current=U;try{let _=be;if(P&&!_){let ee=await oe(e?[e]:void 0);if(!ee||U.signal.aborted||Ve.current!==De||(_=ee.status.pendingNew,!_&&!ee.ok))return!1}return _&&await ce("sync.applyNew",{},U.signal),U.signal.aborted||Ve.current!==De?!1:!!await mt(!1,!0)}catch(_){return!U.signal.aborted&&Ve.current===De&&(ae("new"),Pe(r(_))),!1}finally{nt.current===U&&(nt.current=void 0)}}function E(P){P.hideBots!==a.hideBots&&ne.current.clear(),i(P)}return{settings:a,bookmark:Y,diffMode:N,setDiffMode:d,views:f,setViews:C,status:S,scopeErrors:G,remoteState:j,remoteLists:wt,applyQuery:Et,retry:()=>T==="remote"?p(!0):T==="new"?zt():T==="flag"?Se.current?.():mt(T==="older"),applySettings:E,scope:e,setScope:n,filter:l,setFilter:o,query:c,draft:m,setDraft:h,mode:u,setMode:k,compact:b,setCompact:w,flags:R,favorite:ge,markRead:Fe,markAllRead:ht,watch:Mt,cacheCleared:Nt,rows:L,loadedKey:Ae,selected:J,setSelected:V,load:mt,more:D,busy:Z,error:$e,syncError:Ke,failedLists:he,sync:oe,syncing:F,lastSync:Ce,pending:be,showNew:zt,searchArchive:p,cancelSearch:q,searching:et,searchingList:$t,remoteDone:dt,searchHistory:ut,listKey:De}}var xe=require("react");var Ur=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function Jt(t){return Ur.map(r=>({id:r.id,scope:r.scope,text:t(r.zh,r.en),visible:!0}))}var g=require("react/jsx-runtime");function Kn({boot:t,knownLists:r=t.knownLists,box:a,t:i,close:e}){let[n,l]=(0,xe.useState)(a.settings),[o,c]=(0,xe.useState)("archives"),[s,m]=(0,xe.useState)(""),[h,u]=(0,xe.useState)(""),k=r.filter(x=>!n.watchedLists.includes(x)&&x.toLowerCase().includes(s.trim().toLowerCase())),[b,w]=(0,xe.useState)(""),[R,A]=(0,xe.useState)(!1),[L,H]=(0,xe.useState)(""),[Y,J]=(0,xe.useState)(!1),[V,N]=(0,xe.useState)(),[d,f]=(0,xe.useState)(),[C,S]=(0,xe.useState)(),[Q,G]=(0,xe.useState)(()=>(a.settings.followUpPrompts??Jt(i)).map(x=>({...x}))),[y,j]=(0,xe.useState)("mail"),[te,T]=(0,xe.useState)(""),ae={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Se=["mail","patch","discuss","series","thread","file"];(0,xe.useEffect)(()=>{if(o!=="reading")return;let x=new AbortController;return ce("models.list",{},x.signal).then(D=>{x.signal.aborted||N(D)}).catch(D=>{x.signal.aborted||w(pe(D,i))}),()=>x.abort()},[o]),(0,xe.useEffect)(()=>{if(o!=="storage")return;let x=new AbortController;return ce("cache.stats",{},x.signal).then(D=>{x.signal.aborted||f(D)}).catch(D=>{x.signal.aborted||w(pe(D,i))}),()=>x.abort()},[o]);let ne=(x,D)=>l(re=>({...re,[x]:D}));function Be(){let x=te.trim();if(x==="")return;let D="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);G(re=>[...re,{id:D,scope:y,text:x,visible:!0}]),T("")}function ke(x){let D=x.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(D)){w(i("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(D)){if(n.watchedLists.length>=20){w(i("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}ne("watchedLists",[...n.watchedLists,D])}m(""),u(""),w("")}async function Me(){A(!0),w("");try{let x=Q.map(re=>({...re,text:re.text.trim()})).filter(re=>re.text!==""),D=await ce("settings.update",{settings:{...n,followUpPrompts:x}});a.applySettings(D.settings),e()}catch(x){w(pe(x,i))}finally{A(!1)}}async function I(x){J(!0),H("");try{let D=await ce("providers.probe",{providerId:x,config:n});H(D.probe.message)}catch(D){H(pe(D,i))}finally{J(!1)}}async function Z(x){let D=x==="ai"?i("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):x==="mails"?i("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):i("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(D)){S(x),w("");try{let re=await ce("cache.clear",{scope:x});f(re.cache),x!=="ai"&&a.cacheCleared(re.sync)}catch(re){w(pe(re,i))}finally{S(void 0)}}}return(0,g.jsxs)(Kt,{title:i("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:i("\u5173\u95ED","Close"),close:e,children:[(0,g.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",i("\u8BA2\u9605","Subscriptions")],["reading",i("\u9605\u8BFB","Reading")],["prompts",i("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",i("\u8FDE\u63A5","Connection")],["storage",i("\u6570\u636E","Data")]].map(([x,D])=>(0,g.jsx)("button",{"aria-pressed":o===x,onClick:()=>c(x),children:D},x))}),(0,g.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)("div",{className:"kp-archive-picker",children:[(0,g.jsxs)("label",{children:[i("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,g.jsx)("input",{value:s,"aria-label":i("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:i("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:x=>{m(x.target.value),u("")},onKeyDown:x=>{x.key==="Enter"&&!x.nativeEvent.isComposing&&s.trim()&&(x.preventDefault(),ke(s))}})]}),(0,g.jsxs)("div",{className:"kp-input-pair",children:[(0,g.jsxs)("select",{"aria-label":i("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:x=>u(x.target.value),children:[(0,g.jsx)("option",{value:"",disabled:!0,children:k.length?i("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):i("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(x=>(0,g.jsx)("option",{value:x,children:x},x))]}),(0,g.jsx)("button",{onClick:()=>ke(h||s),disabled:!h&&!s.trim(),children:i("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,g.jsx)("p",{role:"alert",children:i("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,g.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(x=>(0,g.jsxs)("li",{children:[(0,g.jsx)(B,{name:"inbox"}),(0,g.jsx)("span",{children:x}),(0,g.jsx)("button",{"data-tooltip":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+x,"aria-label":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+x,onClick:()=>ne("watchedLists",n.watchedLists.filter(D=>D!==x)),children:(0,g.jsx)(B,{name:"close",size:14})})]},x))}),(0,g.jsxs)("label",{children:[i("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,g.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:x=>ne("syncIntervalMinutes",Number(x.target.value))})]})]}),o==="reading"&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)("label",{children:[i("\u754C\u9762\u8BED\u8A00","Interface language"),(0,g.jsxs)("select",{value:n.locale,onChange:x=>ne("locale",x.target.value),children:[(0,g.jsx)("option",{value:"auto",children:i("\u8DDF\u968F DSH","Follow DSH")}),(0,g.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,g.jsx)("option",{value:"en",children:"English"})]})]}),(0,g.jsxs)("label",{children:[i("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,g.jsxs)("select",{value:n.aiLanguage,onChange:x=>ne("aiLanguage",x.target.value),children:[(0,g.jsx)("option",{value:"auto",children:i("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,g.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,g.jsx)("option",{value:"en",children:"English"})]})]}),(0,g.jsxs)("label",{children:[i("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,g.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:x=>{let[D,re]=JSON.parse(x.target.value);l(Ae=>({...Ae,aiProvider:D,aiModel:re}))},children:[(0,g.jsx)("option",{value:'["",""]',children:i("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(V?.defaultSelection?" \xB7 "+V.defaultSelection.model:"")}),n.aiModel&&!V?.models.some(x=>x.provider===n.aiProvider&&x.id===n.aiModel)&&(0,g.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),V?.models.map(x=>(0,g.jsxs)("option",{value:JSON.stringify([x.provider,x.id]),children:[x.providerName," \xB7 ",x.name]},x.provider+"/"+x.id))]})]}),(0,g.jsxs)("label",{children:[i("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,g.jsxs)("select",{value:n.aiReasoningEffort,onChange:x=>ne("aiReasoningEffort",x.target.value),children:[(0,g.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,g.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,g.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]}),(0,g.jsxs)("label",{className:"kp-check",children:[(0,g.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:x=>ne("hideBots",x.target.checked)}),i("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,g.jsxs)("label",{className:"kp-check",children:[(0,g.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:x=>ne("loadRemoteImages",x.target.checked)}),i("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("ul",{className:"kp-source-status",children:a.settings.watchedLists.map(x=>{let D=a.status.cursors[x];return(0,g.jsxs)("li",{children:[(0,g.jsx)("b",{children:x})," ",(0,g.jsx)("span",{children:D?.providerId??i("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,g.jsx)("small",{children:a.scopeErrors[x]||(D?.updatedAt?i("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(D.updatedAt).toLocaleString():i("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},x)})}),(0,g.jsxs)("details",{children:[(0,g.jsx)(Qe,{children:i("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,g.jsxs)("div",{className:"kp-form",children:[(0,g.jsxs)("label",{children:[i("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,g.jsxs)("select",{value:n.primarySource,onChange:x=>ne("primarySource",x.target.value),children:[(0,g.jsx)("option",{value:"auto",children:i("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,g.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,g.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,g.jsxs)("label",{children:[i("\u5907\u7528\u6765\u6E90","Fallback source"),(0,g.jsxs)("select",{value:n.fallbackSource,onChange:x=>ne("fallbackSource",x.target.value),children:[(0,g.jsx)("option",{value:"none",children:i("\u65E0","None")}),(0,g.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,g.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,g.jsxs)("label",{children:["HTTP URL",(0,g.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:x=>ne("http",{...n.http,baseUrl:x.target.value})})]}),(0,g.jsxs)("label",{children:["NNTP",(0,g.jsx)("input",{value:n.nntp.host,onChange:x=>ne("nntp",{...n.nntp,host:x.target.value})})]}),(0,g.jsxs)("label",{children:[i("\u7AEF\u53E3","Port"),(0,g.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:x=>ne("nntp",{...n.nntp,port:Number(x.target.value)})})]}),(0,g.jsxs)("label",{className:"kp-check",children:[(0,g.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:x=>ne("nntp",{...n.nntp,tls:x.target.checked})}),"TLS"]}),(0,g.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(x=>(0,g.jsxs)("button",{disabled:Y,onClick:()=>I("lore-"+x),children:[i("\u6D4B\u8BD5 ","Test "),x.toUpperCase()]},x))}),L&&(0,g.jsx)("p",{role:"status",children:L})]})]})]}),o==="prompts"&&(0,g.jsxs)(g.Fragment,{children:[(0,g.jsxs)("div",{className:"kp-prompt-add",children:[(0,g.jsx)("select",{"aria-label":i("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:y,onChange:x=>j(x.target.value),children:Se.map(x=>(0,g.jsx)("option",{value:x,children:i(...ae[x])},x))}),(0,g.jsx)("input",{value:te,maxLength:240,"aria-label":i("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:i("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:x=>T(x.target.value),onKeyDown:x=>{x.key==="Enter"&&!x.nativeEvent.isComposing&&te.trim()&&(x.preventDefault(),Be())}}),(0,g.jsx)("button",{type:"button",disabled:!te.trim(),onClick:Be,children:i("\u6DFB\u52A0","Add")})]}),(0,g.jsx)("div",{className:"kp-prompt-groups",children:Se.map(x=>{let D=Q.filter(re=>re.scope===x);return(0,g.jsxs)("section",{className:"kp-prompt-group",children:[(0,g.jsxs)("h4",{children:[i(...ae[x]),(0,g.jsxs)("small",{children:[D.filter(re=>re.visible).length,"/",D.length]})]}),D.length===0&&(0,g.jsx)("p",{className:"kp-muted",children:i("\u6682\u65E0\u9884\u8BBE","No prompts")}),D.map(re=>(0,g.jsxs)("div",{className:"kp-prompt-row",children:[(0,g.jsx)("input",{type:"checkbox",checked:re.visible,"aria-label":i("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:Ae=>G(Ge=>Ge.map($e=>$e.id===re.id?{...$e,visible:Ae.target.checked}:$e))}),(0,g.jsx)("input",{value:re.text,maxLength:240,"aria-label":i("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:Ae=>G(Ge=>Ge.map($e=>$e.id===re.id?{...$e,text:Ae.target.value}:$e))}),(0,g.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":i("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":i("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+re.text,onClick:()=>G(Ae=>Ae.filter(Ge=>Ge.id!==re.id)),children:(0,g.jsx)(B,{name:"trash",size:14})})]},re.id))]},x)})}),(0,g.jsxs)("div",{className:"kp-prompt-actions",children:[(0,g.jsx)("span",{className:"kp-muted",children:i("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,g.jsx)("button",{type:"button",onClick:()=>G(Jt(i)),children:i("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),o==="storage"&&(0,g.jsx)(g.Fragment,{children:d?(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)("p",{className:"kp-cache-dir",title:d.dataDir,children:d.dataDir}),(0,g.jsxs)("dl",{className:"kp-cache-stats",children:[(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,g.jsx)("dd",{children:d.mailCount})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,g.jsxs)("dd",{children:[d.rawCount," \xB7 ",Ut(d.rawBytes)]})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,g.jsx)("dd",{children:Ut(d.parsedBytes)})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("AI \u7F13\u5B58","AI cache")}),(0,g.jsxs)("dd",{children:[d.aiCount," \xB7 ",Ut(d.aiBytes)]})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("\u6536\u85CF","Favorites")}),(0,g.jsx)("dd",{children:d.favorites})]}),(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:i("\u5408\u8BA1","Total")}),(0,g.jsx)("dd",{children:Ut(d.totalBytes)})]})]}),(0,g.jsxs)("div",{className:"kp-cache-actions",children:[(0,g.jsx)("button",{type:"button",disabled:!!C,onClick:()=>{Z("ai")},children:C==="ai"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,g.jsx)("button",{type:"button",disabled:!!C,onClick:()=>{Z("mails")},children:C==="mails"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,g.jsx)("button",{type:"button",className:"kp-danger",disabled:!!C,onClick:()=>{Z("all")},children:C==="all"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,g.jsx)("p",{className:"kp-muted",children:i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,g.jsx)("p",{className:"kp-muted",children:i("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),b&&(0,g.jsx)("p",{className:"kp-notice",role:"alert",children:b}),(0,g.jsxs)("footer",{children:[(0,g.jsx)("button",{onClick:e,children:i("\u53D6\u6D88","Cancel")}),(0,g.jsx)("button",{className:"kp-primary",onClick:Me,disabled:R||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:i("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Qn({box:t,t:r,close:a}){let i=Gt(t.draft),[e,n]=(0,xe.useState)(i.text),[l,o]=(0,xe.useState)(i.author),[c,s]=(0,xe.useState)(i.type),[m,h]=(0,xe.useState)(i.since),[u,k]=(0,xe.useState)(t.scope),[b,w]=(0,xe.useState)(t.filter),[R,A]=(0,xe.useState)(t.mode),{views:L,setViews:H}=t,[Y,J]=(0,xe.useState)(""),[V,N]=(0,xe.useState)(""),d=cn({text:e,author:l,type:c,since:m});function f(){t.setMode(R),t.applyQuery(d),t.setScope(u),t.setFilter(b),a()}async function C(){try{let S=await ce("views.save",{name:Y,query:d||"since:1970-01-01",mode:R,scope:u,readFilter:b});Te("view/"+S.view.id,{scope:u,readFilter:b,query:d}),H(Zt(S.views)),J("")}catch(S){N(pe(S,r))}}return(0,g.jsxs)(Kt,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:a,children:[(0,g.jsxs)("div",{className:"kp-form",children:[(0,g.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,g.jsxs)("select",{value:R,onChange:S=>A(S.target.value),children:[(0,g.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,g.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,g.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,g.jsxs)("details",{open:!!e,children:[(0,g.jsx)(Qe,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,g.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,g.jsx)("input",{value:e,onChange:S=>n(S.target.value)})]})]}),(0,g.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,g.jsx)("input",{value:l,onChange:S=>o(S.target.value)})]}),(0,g.jsxs)("div",{className:"kp-two",children:[(0,g.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,g.jsxs)("select",{value:c,onChange:S=>s(S.target.value),children:[(0,g.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,g.jsx)("option",{value:"patch",children:"Patch"}),(0,g.jsx)("option",{value:"rfc",children:"RFC"}),(0,g.jsx)("option",{value:"pull",children:"Pull request"}),(0,g.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,g.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,g.jsxs)("select",{value:m,onChange:S=>h(S.target.value),children:[(0,g.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(S=>(0,g.jsx)("option",{value:S+"d",children:r("\u8FC7\u53BB "+S+" \u5929","Last "+S+" days")},S))]})]})]}),(0,g.jsxs)("details",{children:[(0,g.jsxs)(Qe,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",L.length]}),!L.length&&(0,g.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,g.jsx)("ul",{className:"kp-subscriptions",children:L.map(S=>(0,g.jsxs)("li",{children:[(0,g.jsx)("button",{onClick:()=>{let Q=Gt(S.query);n(Q.text),o(Q.author),s(Q.type),h(Q.since),k(S.scope??""),w(S.readFilter??"all"),S.mode&&A(S.mode)},children:S.name}),(0,g.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+S.name,onClick:async()=>{try{let Q=await ce("views.remove",{id:S.id});H(Zt(Q.views)),Te("view/"+S.id,{})}catch(Q){N(pe(Q,r))}},children:(0,g.jsx)(B,{name:"trash",size:14})})]},S.id))}),(0,g.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,g.jsxs)("span",{className:"kp-input-pair",children:[(0,g.jsx)("input",{value:Y,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:S=>J(S.target.value)}),(0,g.jsx)("button",{onClick:C,disabled:!Y.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),V&&(0,g.jsx)("p",{className:"kp-notice",children:V})]}),(0,g.jsxs)("footer",{children:[(0,g.jsx)("button",{onClick:()=>{n(""),o(""),s(""),h(""),A("topic"),k(""),w("all")},children:r("\u91CD\u7F6E","Reset")}),(0,g.jsx)("button",{className:"kp-primary",onClick:f,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var Xe=require("react");function xn(t,r=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-t*864e5),to:r}}var _r=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Wt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!_r.has(r)&&!/^v?\d+$/.test(r)))]}function Yn(t,r){let a=new Set(Wt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),i=r.flatMap(Wt).filter(n=>a.has(n)),e=(t.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Wt);return[...new Set([...i.slice(0,3),...e.slice(0,2),...Wt(t.baseSubject)])].slice(0,7)}function Gn(t,r,a,i,e,n){let{from:l,to:o}=xn(i,e),c=t.id.toLowerCase(),s=new Set([c,...(t.references||[]).map(k=>k.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),m=new Set(t.files||[]),h=new Set(Wt(t.baseSubject)),u=new Map;for(let k of r){let b=k.id.toLowerCase();if(!b||b===c||!Number.isFinite(k.date)||k.date<l||k.date>o)continue;let w=new Set(Wt(k.baseSubject+" "+(k.excerpt||""))),R=[...h].filter(J=>w.has(J)).length,A=n.filter(J=>w.has(J)),L=a.get(b);if(!L&&[...k.references||[],k.inReplyTo||"",k.id].some(J=>s.has(J.toLowerCase()))&&(L="thread"),!L&&t.seriesKey&&t.seriesKey===k.seriesKey&&(L="series"),!L&&k.files?.some(J=>m.has(J))&&(L="files"),!L&&h.size&&t.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(L="subject"),!L&&(R>=2||A.some(J=>/[_\d]/.test(J))&&(R||A.length>=2))&&(L="terms"),!L)continue;let H={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[L]+Math.min(R,8),Y=u.get(b);(!Y||Y.score<H||Y.score===H&&!Y.source.mail.excerpt&&k.excerpt)&&u.set(b,{source:{mail:k,reason:L},score:H})}return[...u.values()].sort((k,b)=>b.score-k.score||b.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(b.source.mail.id)).map(k=>k.source)}var Le=require("react");function yt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Bt(t){let r;try{r=new URL(t)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let a=r.pathname.split("/").filter(Boolean);if(a.length<2)return;a.shift(),a[a.length-1]?.toLowerCase()==="raw"&&a.pop();let i="";try{i=decodeURIComponent(a.join("/"))}catch{return}let e=i.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(e==="")return;let n=/^#([pl])(\d+)/i.exec(r.hash);return{id:e,...n?{anchor:{kind:n[1].toUpperCase(),value:Number(n[2])}}:{}}}function Kr(t){let r=t.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function Qr(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function Zn(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Rt(t,r="",a={}){let i=[],e=t,n=0,l,o=s=>{s!==""&&(i.push(s),s.trim()!==""&&(l=void 0))},c=()=>{let s=i[i.length-1];if(typeof s!="string")return;let m=s.replace(/\s+$/,"");m===""?i.pop():i[i.length-1]=m};for(;e.length>0;){let s=/`([^`]+)`/.exec(e),m=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(e),h=/\*\*([^*]+)\*\*/.exec(e),u=/(?:^|[^*])\*([^*\n]+)\*/.exec(e),k=[];if(s&&k.push({start:s.index,len:s[0].length,type:"code",match:s}),m&&k.push({start:m.index,len:m[0].length,type:"link",match:m}),h&&k.push({start:h.index,len:h[0].length,type:"bold",match:h}),u){let R=u[0].startsWith("*")?u.index:u.index+1,A=u[0].replace(/^[^*]/,"");k.push({start:R,len:A.length,type:"italic",match:{...u,0:A}})}if(k.length===0){o(e);break}k.sort((R,A)=>R.start-A.start||R.len-A.len);let b=k[0];o(e.slice(0,b.start));let w=`${r}-${n++}`;if(b.type==="code")i.push((0,Le.createElement)("code",{key:w},b.match[1])),l=void 0;else if(b.type==="link"){let R=Kr(b.match[2]);if(R!==void 0){let A=a.enabled?Bt(R):void 0;A&&Qr(b.match[1])?l!==R&&(c(),i.push((0,Le.createElement)("a",{key:w,href:R,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":a.title?.(A)??Zn(A),"aria-label":a.title?.(A)??R},Zn(A))),l=R):(i.push((0,Le.createElement)("a",{key:w,href:R,target:"_blank",rel:"noopener noreferrer nofollow"},...Rt(b.match[1],w,a))),l=void 0)}else i.push(b.match[1])}else b.type==="bold"?(i.push((0,Le.createElement)("strong",{key:w},...Rt(b.match[1],w,a))),l=void 0):b.type==="italic"&&(i.push((0,Le.createElement)("em",{key:w},...Rt(b.match[1],w,a))),l=void 0);e=e.slice(b.start+b.len)}return i}function yn(t,r={}){let a=t.replace(/\r\n?/g,`
`).split(`
`),i=[],e=0,n=0;for(;e<a.length;){let l=a[e];if(l.trim()===""){e+=1;continue}let o=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(o!==null){let h=[];for(e+=1;e<a.length&&!/^```\s*$/.test(a[e].trim());)h.push(a[e]),e+=1;e<a.length&&(e+=1),i.push((0,Le.createElement)("pre",{key:`code-${n++}`},(0,Le.createElement)("code",{className:o[1]?`language-${o[1]}`:void 0},h.join(`
`))));continue}let c=/^(#{1,6})\s+(.*)$/.exec(l);if(c!==null){i.push((0,Le.createElement)(`h${c[1].length}`,{key:`h-${n++}`},...Rt(c[2],`h${n}`,r))),e+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){i.push((0,Le.createElement)("hr",{key:`hr-${n++}`})),e+=1;continue}if(/^>\s?/.test(l)){let h=[];for(;e<a.length&&/^>\s?/.test(a[e]);)h.push(a[e].replace(/^>\s?/,"")),e+=1;i.push((0,Le.createElement)("blockquote",{key:`q-${n++}`},...yn(h.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let h=/^\s*\d+[.)]\s+/.test(l),u=[];for(;e<a.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[e]);){let k=a[e].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),b=`li-${n++}`,w=[];for(e+=1;e<a.length&&/^\s{2,}/.test(a[e])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[e]);)w.push(a[e].replace(/^\s{2,}/,"")),e+=1;u.push((0,Le.createElement)("li",{key:b},...Rt(k,b,r),...w.length>0?[(0,Le.createElement)(Le.Fragment,{key:`${b}-n`},...yn(w.join(`
`),r))]:[]))}i.push((0,Le.createElement)(h?"ol":"ul",{key:`list-${n++}`},...u));continue}if(/^\s*\|.*\|\s*$/.test(l)&&e+1<a.length&&/^\s*\|[\s:|-]+\|\s*$/.test(a[e+1])){let h=l.trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());e+=2;let u=[];for(;e<a.length&&/^\s*\|.*\|\s*$/.test(a[e]);){let k=a[e].trim().replace(/^\||\|$/g,"").split("|").map(b=>b.trim());u.push((0,Le.createElement)("tr",{key:`tr-${n++}`},...k.map((b,w)=>(0,Le.createElement)("td",{key:w},...Rt(b,`td-${n}-${w}`,r))))),e+=1}i.push((0,Le.createElement)("table",{key:`table-${n++}`},(0,Le.createElement)("thead",null,(0,Le.createElement)("tr",null,...h.map((k,b)=>(0,Le.createElement)("th",{key:b},...Rt(k,`th-${b}`,r))))),(0,Le.createElement)("tbody",null,...u)));continue}let s=[];for(;e<a.length&&a[e].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(a[e]);)s.push(a[e]),e+=1;s.length||s.push(a[e++]);let m=`p-${n++}`;i.push((0,Le.createElement)("p",{key:m},...Rt(s.join(`
`),m,r)))}return i}function dn({text:t,className:r="",citations:a=!1,citationTitle:i}){return t?(0,Le.createElement)("div",{className:`lr-md ${r}`.trim()},...yn(t,{enabled:a,title:i})):null}var Re=require("react/jsx-runtime"),Jn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Xn({data:t,lists:r,language:a,locale:i,budget:e,t:n,open:l}){let[o,c]=(0,Xe.useState)(()=>String(_e("timeline-days",7))),[s,m]=(0,Xe.useState)(!1),[h,u]=(0,Xe.useState)(""),[k,b]=(0,Xe.useState)(""),[w,R]=(0,Xe.useState)([]),[A,L]=(0,Xe.useState)(0),[H,Y]=(0,Xe.useState)([]),[J,V]=(0,Xe.useState)(""),[N,d]=(0,Xe.useState)(""),f=(0,Xe.useRef)();(0,Xe.useEffect)(()=>()=>f.current?.abort(),[]);let C=Number(o),S=Number.isSafeInteger(C)&&C>=1;async function Q(){if(!S||f.current)return;let y=new AbortController;f.current=y;let j=Date.now(),te=xn(C,j),T=t.mail??t.summary,ae=[...new Set([T.list,...r].filter(Boolean))],Se=new Map,ne=[];function Be(Z,x){for(let D of Z)Se.set(D.id.toLowerCase(),x),ne.push(D)}function ke(Z){y.signal.aborted||R(x=>[...x,Z])}function Me(){y.signal.throwIfAborted()}async function I(Z,x){let D="";if(await Ht(Z,{onDelta:re=>{y.signal.aborted||x(re)},onError:re=>{D=re.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},y.signal),Me(),D)throw Error(D)}Te("timeline-days",C),m(!0),u(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),V(""),Y([]),L(0),R([]),b(""),d(Ct(te.from,i)+" \u2014 "+Ct(te.to,i));try{Be(t.thread?.flat.map(F=>F.summary)??[],"thread"),Be(t.seriesParts??[],"series");for(let F of t.revisions?.items??[])Se.set(F.id.toLowerCase(),"revision"),ne.push({...T,id:F.id,date:F.date,subject:F.subject,baseSubject:F.subject,fromName:F.author,excerpt:void 0,files:void 0});let Z="";try{await I({mailId:T.id,language:a,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},F=>{Z+=F})}catch{Me(),ke(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let x=[];try{let F=JSON.parse(Z.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(F)&&(x=F.filter(ie=>typeof ie=="string"))}catch{}let D=Yn(T,x),re="since:"+new Date(te.from).toISOString().slice(0,10),Ae=D.map(F=>"subject:"+F),Ge=[...Ae,...(T.files||[]).slice(0,3).map(F=>'path:"'+F.replace(/["()]/g," ")+'"')],$e=F=>F.map(ie=>"("+re+" "+ie+")").join(" OR ");if(u(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),Ge.length)try{let F;for(let ie=0;ie<3;ie++){let be=await ce("list.query",{mode:"mail",limit:200,query:$e(Ge),cursor:F,includeNew:!0,loadOlder:!1},y.signal);Me();for(let Ie of be.items)Ie.kind==="mail"&&ne.push(Ie.summary);if(be.items.length<200||!be.nextCursor||F===be.nextCursor)break;F=be.nextCursor}}catch(F){Me(),ke(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+pe(F,n))}try{let F=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await ce("thread.load",{id:T.id,fetchRemote:!0},y.signal);Me(),Be(F.thread?.flat.map(ie=>ie.summary)??[],"thread"),F.error&&ke(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+F.error)}catch(F){Me(),ke(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+pe(F,n))}if(Ae.length)for(let F of ae){u(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+F+"\u2026");try{let ie=0;for(let be=0;be<2;be++){let Ie=await ce("search.remote",{lists:[F],query:$e(Ae),limit:100,offset:ie},y.signal);if(Me(),ne.push(...Ie.items.map(Ce=>Ce.summary)),Ie.error){ke(F+" \xB7 "+Ie.error);break}if(Ie.nextOffset===void 0||Ie.nextOffset<=ie)break;be===1&&ke(F+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ie=Ie.nextOffset}}catch(ie){Me(),ke(F+" \xB7 "+pe(ie,n))}}Me();let Pe=Gn(T,ne,Se,C,j,D);L(Pe.length);for(let F of Pe.filter(ie=>!ie.mail.excerpt?.trim()).slice(0,4))try{let ie=await ot({id:F.mail.id,fetch:!0},y.signal);if(Me(),ie.mail){let be=ie.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(Ie=>!/^>|^Signed-off-by:|^-- $/.test(Ie)).join(" ").trim();F.mail={...F.mail,excerpt:be.slice(0,350)}}}catch{Me()}let Ke=Math.min(19e3,Math.floor((e||24e3)*.24)),ue=0,he=[],we=F=>JSON.stringify({date:new Date(F.mail.date).toISOString(),id:F.mail.id,from:F.mail.fromName,subject:F.mail.subject,relation:F.reason,excerpt:(F.mail.excerpt||"").slice(0,350)});for(let F of Pe){let ie=we(F).length+1;if(!(ie+ue>Ke)&&(he.push(F),ue+=ie,he.length===16))break}if(he.sort((F,ie)=>F.mail.date-ie.mail.date||F.mail.id.localeCompare(ie.mail.id)),Y(he),!he.length){u(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await I({mailId:T.id,action:"custom",scope:"selection",language:a,selectionText:he.map(we).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(te.from).toISOString()+" to "+new Date(j).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},F=>V(ie=>ie+F)),u("")}catch(Z){y.signal.aborted||(b(pe(Z,n)),u(""))}finally{f.current===y&&(f.current=void 0,y.signal.aborted||m(!1))}}function G(){f.current?.abort(),f.current=void 0,m(!1),u(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Re.jsxs)("section",{className:"kp-timeline",children:[(0,Re.jsxs)("form",{className:"kp-tools",onSubmit:y=>{y.preventDefault(),Q()},children:[(0,Re.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,Re.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:y=>c(y.target.value)})," ",n("\u5929","days")]}),(0,Re.jsxs)("button",{type:"submit",disabled:s||!S,children:[(0,Re.jsx)(B,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,Re.jsx)("button",{type:"button",onClick:G,children:n("\u505C\u6B62","Stop")})]}),(0,Re.jsx)("small",{children:N||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Re.jsx)("p",{role:"status",children:h}),k&&(0,Re.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!w.length&&(0,Re.jsxs)("details",{children:[(0,Re.jsxs)(Qe,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",w.length,")"]}),w.map((y,j)=>(0,Re.jsx)("p",{children:y},j))]}),J&&(0,Re.jsx)("div",{onClick:y=>{let j=y.target.closest("a");if(!j)return;let te=Bt(j.href);if(!te)return;let T=yt(te.id),ae=H.find(Se=>yt(Se.mail.id)===T);ae&&(y.preventDefault(),l(ae.mail.id,ae.mail.subject))},children:(0,Re.jsx)(dn,{text:J,citations:!0,citationTitle:()=>n("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!H.length&&(0,Re.jsxs)("div",{className:"kp-related",children:[(0,Re.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",H.length," / ",A]}),H.map(({mail:y,reason:j})=>(0,Re.jsxs)("button",{onClick:()=>l(y.id,y.baseSubject),children:[(0,Re.jsx)("time",{children:Ct(y.date,i)}),(0,Re.jsx)("span",{children:y.baseSubject}),(0,Re.jsx)("small",{children:n(Jn[j][0],Jn[j][1])})]},y.id))]})]})}var de=require("react");function Pt(t){let r=t.bodyText.replace(/\r\n?/g,`
`),i=(t.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),e=[];for(let n=0;n<i.length;){if(!i[n].trim()||/^---\s*$/.test(i[n])){n++;continue}let l=i[n];if(/^--\s*$/.test(l)){e.push({kind:"signature",text:i.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(l)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(o="code");let c=n++;for(;n<i.length&&i[n].trim();){let s=i[n];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;n++}e.push({kind:o,text:i.slice(c,n).join(`
`)})}return e}var st=require("react");var Gr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Zr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Jr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function wn(t,r=!0){let a=t.trim().toLowerCase();return!!(a.startsWith("http://")||a.startsWith("https://")||r&&a.startsWith("mailto:"))}function er(t,r){let a=0,i=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),l=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(n.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let m=c,h=m.tagName.toLowerCase();if(Zr.has(h))return;if(h==="img"){i+=1;let b=m.getAttribute("src")??"",w=m.getAttribute("alt")??"",R=/^https?:\/\//i.test(b.trim());if(!r.allowRemoteImages||!wn(b,!1)||!R){a+=1;let L=n.createElement("span");L.setAttribute("class","lr-img-blocked"),L.textContent=r.blockedLabel(w),s.appendChild(L);return}let A=n.createElement("img");A.setAttribute("src",b.trim()),A.setAttribute("alt",w.slice(0,200)),A.setAttribute("loading","lazy"),A.setAttribute("referrerpolicy","no-referrer"),s.appendChild(A);return}if(!Gr.has(h)){for(let b of Array.from(m.childNodes))l(b,s);return}let u=n.createElement(h),k=Jr[h];if(k!==void 0)for(let b of Array.from(m.attributes)){let w=b.name.toLowerCase();if(!w.startsWith("on")&&k.has(w)){if(w==="href"||w==="src"){h==="a"&&wn(b.value,!0)&&u.setAttribute("href",b.value.trim()),h==="img"&&wn(b.value,!1)&&u.setAttribute("src",b.value.trim());continue}if(w==="colspan"||w==="rowspan"||w==="span"||w==="start"){let R=Number(b.value);Number.isFinite(R)&&R>=1&&R<=100&&u.setAttribute(w,String(Math.floor(R)));continue}u.setAttribute(w,b.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let b of Array.from(m.childNodes))l(b,u);s.appendChild(u)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))l(c,n.body);return{html:n.body?.innerHTML??"",blockedImages:a,totalImages:i}}var O=require("react/jsx-runtime");function Xt(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,a)=>{if(!/^https?:\/\//.test(r))return r;let i=r.replace(/[.,;]+$/,"");return(0,O.jsxs)("span",{children:[(0,O.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:i}),r.slice(i.length)]},a)})}function Xr({text:t}){let r=new Map,a,i;return(0,O.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((e,n)=>{let l=e.match(/^(?:> ?)+/)?.[0]||"",o=l.split(">").length-1,c=e.slice(l.length);for(let u of r.keys())u>o&&r.delete(u);a!==void 0&&o<a&&(a=void 0),/^--\s*$/.test(c)&&(a=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(i=o),i!==void 0&&(o<i||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(i=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=r.get(o);m&&c.trim().startsWith(m)?r.delete(o):!m&&s&&r.set(o,s);let h=!!(m||s)||a!==void 0||i!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,O.jsxs)(st.Fragment,{children:[n>0&&`
`,l,h?(0,O.jsx)("span",{translate:"no",children:Xt(c)}):c.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,O.jsx)("code",{children:u},k):(0,O.jsx)(st.Fragment,{children:Xt(u)},k))]},n)})})}function tr({mail:t,images:r,t:a,matches:i}){let e=(0,st.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?er(t.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>a("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,r,a]);return e?(0,O.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,O.jsx)("div",{className:"kp-prose",children:Pt(t).map((n,l)=>{let o=Xt(n.text);return n.kind==="quote"||n.kind==="signature"?(0,O.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,O.jsx)(Qe,{children:n.kind==="quote"?a("\u5F15\u7528\u90AE\u4EF6","Quoted message"):a("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,O.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:i?.map((c,s)=>c.index===l&&(0,O.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,O.jsx)(B,{name:"diff",size:13})," ",a("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),n.kind==="quote"?(0,O.jsx)(Xr,{text:n.text}):(0,O.jsx)("pre",{children:o})]},l):n.kind==="code"?(0,O.jsx)("pre",{"data-paragraph":l,children:o},l):n.kind==="list"?(0,O.jsx)("ul",{"data-paragraph":l,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,O.jsx)("li",{children:Xt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},l):n.kind==="changelog"?(0,O.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:o},l):(0,O.jsx)("p",{"data-paragraph":l,children:Xt(n.text.replace(/\n/g," "))},l)})})}function nr({mail:t,parts:r,select:a,showFile:i,t:e}){let[n,l]=(0,st.useState)(!1),[o,c]=(0,st.useState)(!1),[s,m]=(0,st.useState)(),[h,u]=(0,st.useState)(!1),[k,b]=(0,st.useState)(""),w=r.findIndex(d=>d.id===t.id),R=t.patch.files,A=Math.max(1,...R.map(d=>d.additions+d.deletions));(0,st.useEffect)(()=>{if(r.length<=1)return;let d=new AbortController;return u(!0),b(""),ce("series.review",{id:t.id},d.signal).then(f=>{d.signal.aborted||m(f)}).catch(f=>{d.signal.aborted||b(pe(f,e))}).finally(()=>{d.signal.aborted||u(!1)}),()=>d.abort()},[t.id,r.length,e]);async function L(){u(!0),b("");try{m(await ce("series.review",{id:t.id,fetch:!0}))}catch(d){b(pe(d,e))}finally{u(!1)}}let H=new Map((s?.parts??[]).map(d=>[d.id,d])),Y=r.filter(d=>!d.isCover),J=Y.length>0?Y:r,V=d=>J.filter(f=>(H.get(f.id)?.[d].length??0)>0).length,N=d=>{let f=H.get(d);return f===void 0?"":[f.reviewedBy.length>0?`Reviewed-by: ${f.reviewedBy.join(", ")}`:"",f.ackedBy.length>0?`Acked-by: ${f.ackedBy.join(", ")}`:"",f.testedBy.length>0?`Tested-by: ${f.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,O.jsxs)(O.Fragment,{children:[r.length>1&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Qe,{children:[(0,O.jsx)(B,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,O.jsx)("small",{children:r.length})]}),(0,O.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,w+1)," / ",r.length,(0,O.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([d,f])=>{let C=r[w+Number(d)];return(0,O.jsx)("button",{disabled:!C,onClick:()=>a(C),children:f},d)})]}),(0,O.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",V("reviewedBy"),"/",J.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",V("ackedBy"),"/",J.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",V("testedBy"),"/",J.length]}),s.missing>0&&(0,O.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{L()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,O.jsx)("span",{role:"alert",children:k})]}):h?(0,O.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,O.jsx)("span",{role:"alert",children:k}):null}),r.map((d,f)=>(0,O.jsx)(xt,{open:n||r.length<=5||f===0||Math.abs(f-Math.max(w,1))<=1,children:(0,O.jsxs)("button",{disabled:d.id===t.id,onClick:()=>a(d),children:[(0,O.jsx)("code",{children:d.isCover?"00":String(d.patchIndex??"\u2013").padStart(2,"0")}),(0,O.jsx)("span",{children:d.baseSubject}),H.get(d.id)&&(0,O.jsxs)("span",{className:"kp-review-tags",title:N(d.id),children:[(H.get(d.id)?.reviewedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"reviewed",children:["R",H.get(d.id).reviewedBy.length]}),(H.get(d.id)?.ackedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"acked",children:["A",H.get(d.id).ackedBy.length]}),(H.get(d.id)?.testedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"tested",children:["T",H.get(d.id).testedBy.length]})]}),(0,O.jsx)(B,{name:"right",size:12})]})},d.id)),r.length>5&&(0,O.jsx)(_t,{expanded:n,onClick:()=>l(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),R.length>0&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Qe,{children:[(0,O.jsx)(B,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,O.jsxs)("small",{children:[R.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),R.map((d,f)=>(0,O.jsx)(xt,{open:o||f<5,children:(0,O.jsxs)("button",{onClick:()=>i(d.path),children:[(0,O.jsx)("span",{className:"kp-path",children:d.path}),(0,O.jsxs)("small",{className:"kp-plus",children:["+",d.additions]}),(0,O.jsxs)("small",{className:"kp-minus",children:["\u2212",d.deletions]}),(0,O.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,O.jsx)("i",{style:{width:100*d.additions/A+"%"}}),(0,O.jsx)("b",{style:{width:100*d.deletions/A+"%"}})]})]})},d.path)),R.length>5&&(0,O.jsx)(_t,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var We=require("react");var en=class{diff(r,a,i={}){let e;typeof i=="function"?(e=i,i={}):"callback"in i&&(e=i.callback);let n=this.castInput(r,i),l=this.castInput(a,i),o=this.removeEmpty(this.tokenize(n,i)),c=this.removeEmpty(this.tokenize(l,i));return this.diffWithOptionsObj(o,c,i,e)}diffWithOptionsObj(r,a,i,e){var n;let l=L=>{if(L=this.postProcess(L,i),e){setTimeout(function(){e(L)},0);return}else return L},o=a.length,c=r.length,s=1,m=o+c;i.maxEditLength!=null&&(m=Math.min(m,i.maxEditLength));let h=(n=i.timeout)!==null&&n!==void 0?n:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],b=this.extractCommon(k[0],a,r,0,i);if(k[0].oldPos+1>=c&&b+1>=o)return l(this.buildValues(k[0].lastComponent,a,r));let w=-1/0,R=1/0,A=()=>{for(let L=Math.max(w,-s);L<=Math.min(R,s);L+=2){let H,Y=k[L-1],J=k[L+1];Y&&(k[L-1]=void 0);let V=!1;if(J){let d=J.oldPos-L;V=J&&0<=d&&d<o}let N=Y&&Y.oldPos+1<c;if(!V&&!N){k[L]=void 0;continue}if(!N||V&&Y.oldPos<J.oldPos?H=this.addToPath(J,!0,!1,0,i):H=this.addToPath(Y,!1,!0,1,i),b=this.extractCommon(H,a,r,L,i),H.oldPos+1>=c&&b+1>=o)return l(this.buildValues(H.lastComponent,a,r))||!0;k[L]=H,H.oldPos+1>=c&&(R=Math.min(R,L-1)),b+1>=o&&(w=Math.max(w,L+1))}s++};if(e)(function L(){setTimeout(function(){if(s>m||Date.now()>u)return e(void 0);A()||L()},0)})();else for(;s<=m&&Date.now()<=u;){let L=A();if(L)return L}}addToPath(r,a,i,e,n){let l=r.lastComponent;return l&&!n.oneChangePerToken&&l.added===a&&l.removed===i?{oldPos:r.oldPos+e,lastComponent:{count:l.count+1,added:a,removed:i,previousComponent:l.previousComponent}}:{oldPos:r.oldPos+e,lastComponent:{count:1,added:a,removed:i,previousComponent:l}}}extractCommon(r,a,i,e,n){let l=a.length,o=i.length,c=r.oldPos,s=c-e,m=0;for(;s+1<l&&c+1<o&&this.equals(i[c+1],a[s+1],n);)s++,c++,m++,n.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return m&&!n.oneChangePerToken&&(r.lastComponent={count:m,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=c,s}equals(r,a,i){return i.comparator?i.comparator(r,a):r===a||!!i.ignoreCase&&r.toLowerCase()===a.toLowerCase()}removeEmpty(r){let a=[];for(let i=0;i<r.length;i++)r[i]&&a.push(r[i]);return a}castInput(r,a){return r}tokenize(r,a){return Array.from(r)}join(r){return r.join("")}postProcess(r,a){return r}get useLongestToken(){return!1}buildValues(r,a,i){let e=[],n;for(;r;)e.push(r),n=r.previousComponent,delete r.previousComponent,r=n;e.reverse();let l=e.length,o=0,c=0,s=0;for(;o<l;o++){let m=e[o];if(m.removed)m.value=this.join(i.slice(s,s+m.count)),s+=m.count;else{if(!m.added&&this.useLongestToken){let h=a.slice(c,c+m.count);h=h.map(function(u,k){let b=i[s+k];return b.length>u.length?b:u}),m.value=this.join(h)}else m.value=this.join(a.slice(c,c+m.count));c+=m.count,m.added||(s+=m.count)}}return e}};var Cn=class extends en{constructor(){super(...arguments),this.tokenize=ei}equals(r,a,i){return i.ignoreWhitespace?((!i.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!i.newlineIsToken||!a.includes(`
`))&&(a=a.trim())):i.ignoreNewlineAtEof&&!i.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),a.endsWith(`
`)&&(a=a.slice(0,-1))),super.equals(r,a,i)}},rr=new Cn;function Ln(t,r,a){return rr.diff(t,r,a)}function ei(t,r){r.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let a=[],i=t.split(/(\n|\r\n)/);i[i.length-1]||i.pop();for(let e=0;e<i.length;e++){let n=i[e];e%2&&!r.newlineIsToken?a[a.length-1]+=n:a.push(n)}return a}function Sn(t){let r=t.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function ir(t){let r=[],a=1,i=1,e=[],n=[],l=()=>{let o=Math.max(e.length,n.length);for(let c=0;c<o;c+=1){let s={};e[c]&&(s.left=e[c]),n[c]&&(s.right=n[c]),r.push(s)}e=[],n=[]};for(let o of t)if(o.removed)for(let c of Sn(o.value))e.push({no:a++,text:c});else if(o.added)for(let c of Sn(o.value))n.push({no:i++,text:c});else{l();for(let c of Sn(o.value))r.push({left:{no:a++,text:c},right:{no:i++,text:c}})}return l(),r}function ar(t){let r=0,a=0;for(let i of t)i.right&&(!i.left||i.left.text!==i.right.text)&&(r+=1),i.left&&(!i.right||i.left.text!==i.right.text)&&(a+=1);return{added:r,removed:a}}function un(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var z=require("react/jsx-runtime");async function or(t,r,a){let i=await ot({id:t,fetch:!0},r);if(!i.mail)throw Error(i.error||a("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=i.summary.patchTotal||1,n=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),l=n(i.seriesParts||[]);(e>1||i.summary.isCover)&&l.size<e&&(await ce("thread.load",{id:t,fetchRemote:!0},r),i=await ot({id:t,fetch:!1},r),l=n(i.seriesParts||[]));let o=e===1&&!i.summary.isCover?[t]:Array.from({length:e},(m,h)=>l.get(h+1)?.id),c=o.flatMap((m,h)=>m?[]:[h+1]);if(c.length)throw Error(a("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let m of o){let h=m===t?i.mail:(await ot({id:m,fetch:!0},r)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(a("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let u of h.patch.files){if(u.isBinary)throw Error(a("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(b=>["@@ -"+b.oldStart+","+b.oldLines+" +"+b.newStart+","+b.newLines+" @@ "+b.header,...b.lines.map(w=>w.type+w.text)])];s.set(u.path,(s.get(u.path)||"")+k.join(`
`)+`
`)}}return s}function Mn({line:t,sign:r,side:a}){return(0,z.jsxs)("div",{className:"kp-rev-line","data-side":t?a:"empty",children:[(0,z.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,z.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?r:""}),(0,z.jsx)("code",{children:t?.text??""})]})}function sr({row:t}){let r=un(t),a=t.left&&t.right&&!r?"old":"both",i=t.left&&t.right&&!r?"new":"both";return(0,z.jsxs)("div",{className:"kp-rev-row",children:[(0,z.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?a:"empty",children:[t.left&&(0,z.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,z.jsx)("code",{children:t.left?.text??""})]}),(0,z.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?i:"empty",children:[t.right&&(0,z.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,z.jsx)("code",{children:t.right?.text??""})]})]})}function lr({row:t}){if(un(t))return(0,z.jsx)(Mn,{line:t.left,sign:" ",side:"both"});let a=[];return t.left&&a.push((0,z.jsx)(Mn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&a.push((0,z.jsx)(Mn,{line:t.right,sign:"+",side:"new"},"new")),(0,z.jsx)(z.Fragment,{children:a})}function cr({compareFrom:t,mail:r,items:a,t:i,select:e,original:n}){let l=a.filter(y=>y.id!==r.id&&y.version!==r.patchVersion).sort((y,j)=>(j.version??0)-(y.version??0)),[o,c]=(0,We.useState)(t||l[0]?.id||""),[s,m]=(0,We.useState)(),[h,u]=(0,We.useState)(!1),[k,b]=(0,We.useState)(""),[w,R]=(0,We.useState)(""),[A,L]=(0,We.useState)("changes"),[H,Y]=(0,We.useState)(()=>_e("rev-layout","unified")==="split"?"split":"unified"),J=(0,We.useRef)();(0,We.useEffect)(()=>()=>J.current?.abort(),[]),(0,We.useEffect)(()=>{t&&l.some(y=>y.id===t)&&V()},[t]);async function V(){let y=new AbortController;J.current=y,u(!0),m(void 0),b("");try{let j=await or(o,y.signal,i),te=await or(r.id,y.signal,i);y.signal.aborted||(m([j,te]),R([...new Set([...j.keys(),...te.keys()])].find(T=>j.get(T)!==te.get(T))||""))}catch(j){y.signal.aborted||b(pe(j,i))}finally{y.signal.aborted||u(!1)}}let N=(0,We.useMemo)(()=>s&&w?Ln(s[0].get(w)||"",s[1].get(w)||"",{timeout:350}):void 0,[s,w]),d=(0,We.useMemo)(()=>N?ir(N):void 0,[N]),f=(0,We.useMemo)(()=>ar(d??[]),[d]),C=(0,We.useMemo)(()=>{if(!d)return[];let y=[];for(let j of d){let te=un(j),T=y.at(-1);T&&T.same===te?T.rows.push(j):y.push({same:te,rows:[j]})}return y},[d]),S=(0,We.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(y=>s[0].get(y)!==s[1].get(y)):[],[s]),Q=Pt(r).filter(y=>y.kind==="changelog"),G=y=>s?s[0].has(y)?s[1].has(y)?"":i("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):i("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,z.jsxs)("section",{className:"kp-document",children:[(0,z.jsx)("div",{className:"kp-section-head",children:(0,z.jsx)("h3",{children:i("\u7248\u672C\u8BB0\u5F55","Revision history")})}),Q.length>0?(0,z.jsxs)("div",{className:"kp-rev-note",children:[(0,z.jsx)("strong",{children:i("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),Q.map((y,j)=>(0,z.jsx)("pre",{children:y.text},j)),(0,z.jsx)("button",{onClick:n,children:i("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,z.jsx)("p",{className:"kp-muted",children:i("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,z.jsx)("div",{className:"kp-related",children:a.map(y=>(0,z.jsxs)("button",{disabled:y.id===r.id,"aria-current":y.id===r.id,onClick:()=>e(y.id,y.subject),children:[(0,z.jsxs)("code",{children:["v",y.version??"?"]}),(0,z.jsx)("span",{children:y.subject}),y.id===r.id&&(0,z.jsx)("small",{children:i("\u5F53\u524D","Current")})]},y.id))}),l.length?(0,z.jsxs)("div",{className:"kp-rev-compare",children:[(0,z.jsxs)("div",{className:"kp-tools",children:[(0,z.jsx)("select",{"aria-label":i("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:o,onChange:y=>{m(void 0),b(""),c(y.target.value)},children:l.map(y=>(0,z.jsxs)("option",{value:y.id,children:["v",y.version," \u2192 v",r.patchVersion??"?"]},y.id))}),(0,z.jsx)("button",{className:"kp-primary",disabled:h,onClick:V,children:h?i("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):i("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),s&&w&&(0,z.jsxs)("div",{className:"kp-rev-summary",children:[(0,z.jsxs)("span",{children:[(0,z.jsx)("b",{children:S.length})," ",i("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,z.jsxs)("span",{className:"kp-plus",children:["+",f.added]}),(0,z.jsxs)("span",{className:"kp-minus",children:["-",f.removed]}),(0,z.jsx)("span",{className:"kp-flex"}),(0,z.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,z.jsx)("button",{type:"button","aria-pressed":H==="unified","data-tooltip":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{Y("unified"),Te("rev-layout","unified")},children:(0,z.jsx)(B,{name:"unified",size:14})}),(0,z.jsx)("button",{type:"button","aria-pressed":H==="split","data-tooltip":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{Y("split"),Te("rev-layout","split")},children:(0,z.jsx)(B,{name:"split",size:14})})]}),(0,z.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,z.jsx)("button",{type:"button","aria-pressed":A==="changes",onClick:()=>L("changes"),children:i("\u4EC5\u53D8\u5316","Changes")}),(0,z.jsx)("button",{type:"button","aria-pressed":A==="full",onClick:()=>L("full"),children:i("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,z.jsx)("p",{children:i("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,z.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(w?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("div",{className:"kp-rev-files",children:[(0,z.jsxs)("span",{children:[i("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",S.length]}),S.map(y=>{let j=G(y);return(0,z.jsxs)("button",{type:"button","aria-pressed":w===y,title:j?y+" \xB7 "+j:y,onClick:()=>R(y),children:[y,j&&(0,z.jsx)("small",{children:j})]},y)})]}),d?(0,z.jsx)("div",{className:"kp-rev-table-scroll",children:(0,z.jsxs)("div",{className:"kp-rev-table","data-layout":H,children:[H==="split"&&(0,z.jsxs)("div",{className:"kp-rev-head",children:[(0,z.jsx)("span",{children:i("\u4FEE\u6539\u524D","Before")}),(0,z.jsx)("span",{children:i("\u4FEE\u6539\u540E","After")})]}),C.map((y,j)=>A==="changes"&&y.same&&y.rows.length>5?(0,z.jsxs)("details",{className:"kp-rev-skip",children:[(0,z.jsx)("summary",{children:i(`\u5C55\u5F00 ${y.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${y.rows.length} unchanged lines`)}),y.rows.map((T,ae)=>(0,z.jsx)("div",{children:H==="split"?(0,z.jsx)(sr,{row:T}):(0,z.jsx)(lr,{row:T})},ae))]},j):(0,z.jsx)("div",{children:y.rows.map((T,ae)=>(0,z.jsx)("div",{children:H==="split"?(0,z.jsx)(sr,{row:T}):(0,z.jsx)(lr,{row:T})},ae))},j))]})}):(0,z.jsx)("p",{children:i("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,z.jsx)("p",{children:i("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Ze=require("react");function Nn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*fn(t,r,{language:a,budget:i,t:e},n){let l=Nn(i),o=!1;for(let c=0;c<t.length&&!n.aborted;){let s=[],m=0;for(let w=c;w<t.length;w++){let R="[[P"+(s.length+1)+`]]
`+t[w];if(s.length&&(o||m+R.length+2>l))break;s.push(R),m+=R.length+2}let h="",u="";if(await Ht({mailId:r,action:"translate",scope:"selection",language:a,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:w=>{h+=w},onError:w=>{u=w.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],b=k.map(w=>w[2].trim());if(k.length!==s.length||k.some((w,R)=>Number(w[1])!==R+1)||b.some(w=>!w)){if(s.length>1){o=!0;continue}let w=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!w)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));b=[w]}yield{offset:c,values:b},c+=b.length}}var It=require("react");function pr(t){return t.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function dr(t,r){let a=[],i,e,n=[];function l(){let o=n;if(n=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of r)if(!(i&&i!==s.path&&i!==s.oldPath&&i!==s.newPath)){for(let m of s.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+o.length<=m.lines.length;h++){if(!o.every((b,w)=>{let R=m.lines[h+w];return b===R.type+R.text||!/^[+-]/.test(b)&&b===R.text}))continue;if(c)return;let u=m.lines[h+Math.max(0,o.findIndex(b=>/^[+-]/.test(b)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(c={path:s.path,line:k,side:u.type==="-"?"old":"new"})}}c&&a.push(c)}for(let o of t.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){l();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(l(),s&&(i=s[1],e=void 0),m&&(e=Number(m[1])),c.startsWith("+++ b/")&&(i=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?n.push(c):l()}return l(),a}function ur(t,r){let a=(0,It.useMemo)(()=>{let l=[];for(let[o,c]of Pt(t).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let m=s.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,u=l.at(-1),k="> "+s.slice(m.length);u?.index===o&&u.depth===h?u.lines.push(k):l.push({index:o,depth:h,lines:[k]})}return l.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>pr(o.text))},[t]),i=(0,It.useRef)(new Map),[e,n]=(0,It.useState)();return(0,It.useEffect)(()=>{if(!r||!a.length||e?.source===t)return;let l=new AbortController;async function o(){let c=[],s=new Set([t.id.toLowerCase()]),m=t,h=Math.max(...a.map(u=>u.depth));for(let u=1;u<=h;u++){let k=m.inReplyTo||m.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let b=k.toLowerCase();s.add(b);let w=i.current.get(b)??(await ot({id:k,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!w||w.id.toLowerCase()!==b)break;if(i.current.set(b,w),w.isPatch&&!w.patch.truncated)for(let R of a.filter(A=>A.depth===u))for(let A of dr(R.text,w.patch.files))c.push({index:R.index,location:A,mail:w});m=w}l.signal.aborted||n({source:t,matches:c})}return o().catch(()=>{}),()=>l.abort()},[t,a,r,e]),e?.source===t?e.matches:ti}var ti=[];var je=require("react/jsx-runtime");function ni(t,r,a){r.replaceChildren(...Array.from(t.childNodes,n=>n.cloneNode(!0)));let i=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),e=[];for(;i.nextNode();){let n=i.currentNode,l=n.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<l.length;){let c=Math.min(o+a-24,l.length);if(c<l.length){let s=l.lastIndexOf(" ",c);s>o+a/3&&(c=s+1)}l.slice(o,c).trim()&&e.push({node:n,original:l,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function fr({mail:t,language:r,budget:a,visible:i,images:e,t:n,inspect:l},o){let c=(0,Ze.useRef)(null),s=(0,Ze.useRef)(null),m=(0,Ze.useRef)(),[h,u]=(0,Ze.useState)(0),[k,b]=(0,Ze.useState)(""),[w,R]=(0,Ze.useState)(0),A=Nn(a);(0,Ze.useLayoutEffect)(()=>{m.current=void 0,u(0),b("")},[t,r,e,A]),(0,Ze.useLayoutEffect)(()=>{if(o&&!m.current&&c.current&&s.current&&(m.current=ni(c.current,s.current,A),u(m.current.passages.length)),!m.current)return;let V=(o?c:s).current?.querySelectorAll("details"),N=(o?s:c).current?.querySelectorAll("details");V?.forEach((d,f)=>{N?.[f]&&(N[f].open=d.open)})},[t,e,r,A,o]),(0,Ze.useEffect)(()=>{if(!o||!i||!m.current)return;let V=m.current,N=new AbortController;async function d(){let f=V.passages.slice(V.cursor).map(C=>C.original.slice(C.start,C.end));for await(let{values:C}of fn(f,t.id,{language:r,budget:a,t:n},N.signal)){if(N.signal.aborted)return;let S=new Set;C.forEach((Q,G)=>{let y=V.passages[V.cursor+G],j=y.original.slice(y.start,y.end);y.translation=j.replace(/^(\s*)[\s\S]*?(\s*)$/,(te,T,ae)=>T+Q+ae),S.add(y.node)});for(let Q of S){let G=V.passages.filter(T=>T.node===Q),y=0,j="",te=G[0].original;for(let T of G)j+=te.slice(y,T.start)+(T.translation??te.slice(T.start,T.end)),y=T.end;Q.data=j+te.slice(y)}V.cursor+=C.length,u(V.passages.length-V.cursor)}}return d().catch(f=>{N.signal.aborted||b(pe(f,n))}),()=>N.abort()},[o,i,t,e,r,a,w,n]);let L=ur(t,i);(0,Ze.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let V of s.current.querySelectorAll(".kp-review-slot")){let N=c.current.querySelector(`[data-slot="${V.dataset.slot}"]`);N&&V.replaceChildren(...Array.from(N.childNodes,d=>d.cloneNode(!0)))}},[L,o,t,e,r,A]);function H(V){let N=V.target.closest("button[data-review-index]"),d=N&&L[Number(N.dataset.reviewIndex)];N&&d&&l({mail:d.mail,location:d.location,origin:N})}let Y=o&&!k&&h>0;return{content:(0,je.jsxs)(je.Fragment,{children:[o&&k&&(0,je.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,je.jsx)("button",{onClick:()=>{b(""),R(V=>V+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,je.jsx)("div",{ref:c,hidden:o,onClick:H,children:(0,je.jsx)(tr,{mail:t,images:e,t:n,matches:L})}),(0,je.jsx)("div",{ref:s,hidden:!o,onClick:H})]}),running:Y,readText:()=>(o?s:c).current?.innerText||""}}function mr(t){let{content:r,running:a}=fr(t,t.translated);return(0,je.jsxs)(je.Fragment,{children:[a&&(0,je.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function hr(t){let{mail:r,t:a,notify:i}=t,[e,n]=(0,Ze.useState)(!1),{content:l,running:o,readText:c}=fr(t,e);return(0,je.jsxs)("article",{className:"kp-letter-card",children:[(0,je.jsxs)("header",{className:"kp-section-head",children:[(0,je.jsx)("h3",{children:r.isCover?a("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?a("\u8865\u4E01\u8BF4\u660E","Patch description"):a("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,je.jsx)("span",{className:"kp-flex"}),o&&(0,je.jsx)("small",{role:"status",children:a("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,je.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,je.jsx)(B,{name:"translate",size:14}),e?a("\u663E\u793A\u539F\u6587","Show original"):a("\u7FFB\u8BD1","Translate")]}),(0,je.jsx)(ve,{icon:"copy",label:a("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>i(await vt(c())?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Ye=require("react");var se=require("react/jsx-runtime");function ri({id:t,...r}){let{t:a}=r,[i,e]=(0,Ye.useState)(),[n,l]=(0,Ye.useState)(""),[o,c]=(0,Ye.useState)(0);return(0,Ye.useEffect)(()=>{let s=new AbortController;return l(""),ot({id:t,fetch:!0},s.signal).then(m=>{s.signal.aborted||(e(m),l(m.error||""))}).catch(m=>{s.signal.aborted||l(pe(m,a))}),()=>s.abort()},[t,o]),i?.mail?(0,se.jsx)(mr,{mail:i.mail,images:!1,...r}):n?(0,se.jsxs)("p",{role:"alert",children:[n,(0,se.jsx)("button",{onClick:()=>c(s=>s+1),children:a("\u91CD\u8BD5","Retry")})]}):(0,se.jsx)("small",{children:a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function gr({thread:t,id:r,locale:a,language:i,budget:e,visible:n,inspect:l,t:o,busy:c,error:s,load:m,open:h}){let[u,k]=(0,Ye.useState)(!1),[b,w]=(0,Ye.useState)(()=>new Map),[R,A]=(0,Ye.useState)(""),[L,H]=(0,Ye.useState)(new Set),[Y,J]=(0,Ye.useState)(),V=(0,Ye.useRef)(new Map),N=(0,Ye.useMemo)(()=>{let f=t?.flat??[],C=new Map(f.map(G=>[G.id,G])),S=new Map,Q=new Set;return f.map(G=>{let y=G.parentId?C.get(G.parentId):void 0;y&&(L.has(y.id)||Q.has(y.id))&&Q.add(G.id);let j=y?(S.get(y.id)??0)+1:0;return S.set(G.id,j),{node:G,parent:y,level:j,visible:!Q.has(G.id)}})},[t,L]),d=(0,Ye.useMemo)(()=>{let f=N.filter(({node:C,visible:S})=>S&&C.id!==Y).map(({node:C})=>C.excerpt||C.summary.baseSubject).filter(C=>C&&!b.has(C));return[...new Set(f)]},[N,Y,b]);return(0,Ye.useEffect)(()=>{if(!n||!u||R||!d.length)return;let f=new AbortController;async function C(){for await(let{values:S}of fn(d,r,{language:i,budget:e,t:o},f.signal)){if(f.signal.aborted)return;w(Q=>{let G=new Map(Q);return S.forEach((y,j)=>G.set(d[j],y)),G});return}}return C().catch(S=>{f.signal.aborted||A(pe(S,o))}),()=>f.abort()},[n,u,d,r,i,e,o,R]),(0,se.jsxs)("section",{className:"kp-discussion",children:[(0,se.jsxs)("header",{className:"kp-section-head",children:[(0,se.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,se.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,se.jsx)("span",{className:"kp-flex"}),u&&d.length>0&&!R&&(0,se.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,se.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!N.length,onClick:()=>{A(""),k(!u)},children:[(0,se.jsx)(B,{name:"translate",size:14}),u?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,se.jsxs)("button",{className:"kp-btn",onClick:m,disabled:c,children:[(0,se.jsx)(B,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&R&&(0,se.jsxs)("p",{className:"kp-notice",role:"alert",children:[R," ",(0,se.jsx)("button",{onClick:()=>A(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,se.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!N.length&&(0,se.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),N.map(({node:f,parent:C,level:S,visible:Q})=>{let G=f.excerpt||f.summary.baseSubject,y=Y===f.id,j=C&&(C.summary.fromName||C.summary.fromEmail),te=f.summary.fromName||f.summary.fromEmail;return(0,se.jsx)(xt,{open:Q,children:(0,se.jsxs)("article",{ref:T=>{T?V.current.set(f.id,T):V.current.delete(f.id)},tabIndex:-1,className:"kp-thread-card","data-current":f.id===r,style:{marginInlineStart:Math.min(S,4)*10},children:[(0,se.jsxs)("header",{children:[(0,se.jsx)("strong",{children:te}),(0,se.jsx)("time",{children:Ct(f.summary.date,a)}),(0,se.jsx)("span",{className:"kp-flex"}),f.children.length>0&&(0,se.jsx)(ve,{icon:"right",expanded:!L.has(f.id),count:f.children.length,label:L.has(f.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>H(T=>{let ae=new Set(T);return ae.has(f.id)?ae.delete(f.id):ae.add(f.id),ae})}),(0,se.jsx)(ve,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(f.id)})]}),(0,se.jsxs)("div",{className:"kp-reply-actions",children:[C&&(0,se.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+j,onClick:()=>{let T=V.current.get(C.id);T?.focus({preventScroll:!0}),T?.scrollIntoView({block:"nearest"})},children:[(0,se.jsx)(B,{name:"reply",size:12}),(0,se.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),j]})]}),(0,se.jsx)(_t,{expanded:y,onClick:()=>J(y?void 0:f.id),children:y?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!y&&G&&(0,se.jsx)("button",{className:"kp-reply-preview",onClick:T=>{T.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),J(f.id)},children:u&&b.get(G)||G}),(0,se.jsx)(xt,{open:y,children:(0,se.jsx)(ri,{inspect:l,id:f.id,t:o,language:i,budget:e,translated:u,visible:n&&Q&&y})})]})},f.id)})]})}var kt=require("react");var pt=require("react");var Je=require("react/jsx-runtime");function kr({choices:t,current:r,busy:a,t:i,send:e}){let[n,l]=(0,pt.useState)(""),[o,c]=(0,pt.useState)(!1),[s,m]=(0,pt.useState)(-1),h=JSON.stringify([r.scope,r.filePath]),[u,k]=(0,pt.useState)(),b=u?.context===h?u.task:r,w=(0,pt.useRef)(null),R=(0,pt.useRef)(null),A=(0,pt.useId)(),L=n.toLowerCase().trim(),H=[...t].sort((C,S)=>+(S.scope===r.scope)-+(C.scope===r.scope)),Y=H.filter(C=>C.label.toLowerCase().includes(L)),J=H.slice(0,3),V=o&&Y.length>0,N=V&&s>=0&&s<Y.length?s:-1;function d(C){k({task:C,context:h}),l(C.label),m(-1),w.current?.focus(),c(!1)}function f(){c(!1),m(-1)}return(0,pt.useLayoutEffect)(()=>{if(N<0||!R.current)return;let C=R.current.children[N];C.offsetTop<R.current.scrollTop?R.current.scrollTop=C.offsetTop:C.offsetTop+C.offsetHeight>R.current.scrollTop+R.current.clientHeight&&(R.current.scrollTop=C.offsetTop+C.offsetHeight-R.current.clientHeight)},[N]),(0,Je.jsxs)(Je.Fragment,{children:[(0,Je.jsxs)("p",{className:"kp-question-scope",children:[i("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,Je.jsx)("strong",{children:b.filePath||b.source})]}),J.length>0&&(0,Je.jsxs)("div",{className:"kp-quick-asks","aria-label":i("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,Je.jsx)("span",{children:i("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),J.map((C,S)=>(0,Je.jsx)("button",{type:"button",disabled:a,onClick:()=>d(C),children:C.label},C.scope+"-"+C.label+"-"+S))]}),(0,Je.jsxs)("form",{className:"kp-question",onBlur:C=>{C.currentTarget.contains(C.relatedTarget)||f()},onSubmit:C=>{C.preventDefault();let S=n.trim();!S||a||(f(),e(b,S),l(""),k(void 0))},children:[V&&(0,Je.jsx)("div",{id:A,ref:R,role:"listbox","aria-label":i("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:Y.map((C,S)=>(0,Je.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:A+"-"+S,"aria-selected":N===S,onMouseDown:Q=>Q.preventDefault(),onClick:()=>d(C),children:C.label},C.scope+"-"+C.label+"-"+S))}),(0,Je.jsx)("input",{ref:w,role:"combobox","aria-label":i("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":V,"aria-controls":V?A:void 0,"aria-activedescendant":N>=0?A+"-"+N:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:i("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:C=>{l(C.target.value),C.target.value.trim()||k(void 0),c(!0),m(-1)},onKeyDown:C=>{if(C.nativeEvent.isComposing){C.key==="Enter"&&C.preventDefault();return}C.key==="Escape"&&o?(C.preventDefault(),C.stopPropagation(),f()):(C.key==="ArrowDown"||C.key==="ArrowUp")&&Y.length?(C.preventDefault(),c(!0),m(N<0?C.key==="ArrowDown"?0:Y.length-1:(N+(C.key==="ArrowDown"?1:-1)+Y.length)%Y.length)):C.key==="Enter"&&N>=0&&(C.preventDefault(),d(Y[N]))}}),(0,Je.jsx)(ve,{icon:"send",type:"submit",label:i("\u53D1\u9001\u95EE\u9898","Send question"),disabled:a||!n.trim()})]})]})}var le=require("react/jsx-runtime");function br({id:t,initial:r,timeline:a,choices:i,current:e,evidence:n,viewSource:l,language:o,t:c,close:s,notify:m}){let[h,u]=(0,kt.useState)(!1),[k,b]=(0,kt.useState)([]),w=(0,kt.useRef)(),R=(0,kt.useRef)(null),A=(0,kt.useRef)(!0),L=k.at(-1),H=L?.answer.length??0,Y=k.length>0,J=L?.status==="busy";function V(){w.current?.abort(),b(d=>d.map((f,C)=>C===d.length-1&&f.status==="busy"?{...f,status:"stopped"}:f))}function N(d,f,C){w.current?.abort();let S=new AbortController;w.current=S;let G=k.filter(T=>T.status==="done"&&T.task.scope===d.scope&&T.task.filePath===d.filePath).slice(-2).map(T=>JSON.stringify([T.question||T.task.label,T.answer.slice(0,410)])).join(`
`),y=C?{...C.request,force:!0}:{mailId:t,action:f?"custom":d.action,scope:d.scope,filePath:d.filePath,language:o,question:[f,d.citationHint,G&&f?"Earlier exchanges, context only: "+G:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},j={task:d,request:y,sources:C?.sources??(d.scope==="thread"||d.scope==="series"?n:n.filter(T=>T.id===t)),question:f??C?.question,answer:"",model:"",cached:!1,status:"busy"};A.current=!0,b(T=>[...C?T.slice(0,-1):T,j]);function te(T){S.signal.aborted||b(ae=>ae.map((Se,ne)=>ne===ae.length-1?T(Se):Se))}Ht(y,{onMeta:T=>{T&&typeof T=="object"&&te(ae=>({...ae,model:"model"in T?String(T.model):"",cached:"cached"in T&&T.cached===!0}))},onDelta:T=>te(ae=>({...ae,answer:ae.answer+T})),onDone:()=>te(T=>({...T,status:"done"})),onError:T=>te(ae=>({...ae,status:"failed",error:kn(T.code,T.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},S.signal).catch(T=>te(ae=>({...ae,status:"failed",error:pe(T,c)})))}return(0,kt.useEffect)(()=>(N(r),()=>w.current?.abort()),[]),(0,kt.useEffect)(()=>{if(!Y)return;let d=R.current?.closest(".kp-companion");if(!d)return;let f=()=>{A.current=d.scrollHeight-d.scrollTop-d.clientHeight<80};return d.addEventListener("scroll",f,{passive:!0}),()=>d.removeEventListener("scroll",f)},[Y]),(0,kt.useEffect)(()=>{(k.length>1||L?.status==="busy")&&A.current&&R.current?.scrollIntoView({block:"nearest"})},[k.length,H,L?.status]),(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("header",{className:"kp-section-head",children:[(0,le.jsxs)("h3",{children:[(0,le.jsx)(B,{name:r.action==="translate"?"translate":"idea"}),r.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,le.jsx)("span",{className:"kp-flex"}),s&&(0,le.jsx)(ve,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,le.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,le.jsxs)("button",{"aria-pressed":!h,onClick:()=>u(!1),children:[(0,le.jsx)(B,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,le.jsxs)("button",{"aria-pressed":h,onClick:()=>u(!0),children:[(0,le.jsx)(B,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,le.jsx)("div",{hidden:!h,children:a}),(0,le.jsxs)("div",{hidden:h,children:[k.map((d,f)=>{let C=(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("p",{className:"kp-answer-source",children:[d.task.source," ",d.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),d.answer&&(0,le.jsx)("div",{onClick:Q=>{let G=Q.target.closest("a");if(!G)return;let y=Bt(G.href);if(!y)return;let j=yt(y.id),te=d.sources.find(T=>yt(T.id)===j)??n.find(T=>yt(T.id)===j);te&&(Q.preventDefault(),l(te.id,y.anchor?.kind==="L"?d.task.filePath:void 0,y.anchor?.value))},children:(0,le.jsx)(dn,{text:d.answer,citations:!0,citationTitle:Q=>{if(Q.anchor?.kind==="P")return c(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${Q.anchor.value}`,`Jump to paragraph P${Q.anchor.value}`);if(Q.anchor?.kind==="L")return c(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${Q.anchor.value} \u884C`,`Jump to file line ${Q.anchor.value}`);let G=yt(Q.id),y=d.sources.find(j=>yt(j.id)===G)??n.find(j=>yt(j.id)===G);return y?c(`\u6253\u5F00\u6765\u6E90\uFF1A${y.title}`,`Open source: ${y.title}`):c("\u6253\u5F00\u6765\u6E90","Open source")}})}),d.status==="busy"&&(0,le.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,le.jsx)("span",{className:"kp-spinner"}),d.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,le.jsx)(ve,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:c("\u505C\u6B62","Stop"),onClick:V})]}),(d.status==="failed"||d.status==="stopped")&&(0,le.jsxs)("p",{className:"kp-notice",role:"status",children:[d.error||c("\u5DF2\u505C\u6B62","Stopped")," ",f===k.length-1&&(0,le.jsx)(ve,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>N(d.task,void 0,d)})]}),d.status==="done"&&(0,le.jsxs)("div",{className:"kp-answer-meta",children:[(0,le.jsx)("button",{className:"kp-text",onClick:()=>l(t,d.task.filePath,void 0,d.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:d.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,le.jsx)("small",{children:d.model}),(0,le.jsx)(ve,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>m(await vt(d.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),S=d.question||d.task.label;return f===k.length-1?(0,le.jsxs)("article",{ref:R,children:[(0,le.jsx)("h4",{children:S}),C]},f):(0,le.jsxs)("details",{className:"kp-prior",children:[(0,le.jsx)(Qe,{children:S}),C]},f)}),i&&(0,le.jsx)(kr,{choices:i,current:e,busy:!!J,t:c,send:N})]})]})}var ye=require("react");var $=require("react/jsx-runtime");function ii(t){let r=[],a=[],i=[];function e(){for(let n=0;n<Math.max(a.length,i.length);n++)r.push({left:a[n],right:i[n]});a=[],i=[]}for(let n of t)n.type==="-"?(i.length&&e(),a.push(n)):n.type==="+"?i.push(n):(e(),r.push({left:n,right:n}));return e(),r}function mn(t,r=1e3){let a=Math.max(140,Math.min(360,r-220));return Math.min(a,Math.max(140,t))}function ai(t){let r=0;for(let a of t)r+=a==="	"?4:1;return r}function oi(t){return Math.abs(t-50)<=3.5?50:t}function si({lines:t,wrap:r,split:a,tableWidth:i,onSplit:e,onEnsureWrap:n,t:l,onCopyLine:o}){let c=(0,ye.useMemo)(()=>ii(t),[t]),s=(0,ye.useRef)(),m=r?void 0:{width:`calc(${i}ch)`,minWidth:"100%"};return(0,$.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,$.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:m,children:[(0,$.jsxs)("colgroup",{children:[(0,$.jsx)("col",{style:r?{width:`${a}%`}:{width:"50%"}}),(0,$.jsx)("col",{style:r?{width:`${100-a}%`}:{width:"50%"}})]}),(0,$.jsx)("thead",{children:(0,$.jsxs)("tr",{children:[(0,$.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,$.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,$.jsx)("tbody",{children:c.map(({left:h,right:u},k)=>(0,$.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((b,w)=>(0,$.jsx)("td",{"data-change":b?.type,children:(0,$.jsxs)("div",{className:"kp-paired-line",children:[b?(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(b),children:w===0?b.oldNo:b.newNo}):(0,$.jsx)("span",{}),(0,$.jsxs)("code",{children:[b?.type==="-"?"\u2212 ":b?.type==="+"?"+ ":"",b?.text]})]})},w))},k))})]}),(0,$.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(a),style:{left:`${r?a:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),r||n(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(s.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=s.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;e(Math.min(80,Math.max(20,oi(k))))},onPointerUp:h=>{s.current?.id===h.pointerId&&(s.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=a-u;else if(h.key==="ArrowRight")k=a+u;else return;h.preventDefault(),r||n(),e(Math.min(80,Math.max(20,k)))}})]})}function Tn({mail:t,path:r,selectPath:a,lineJump:i,mode:e,setMode:n,notify:l,t:o}){let c=t.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,ye.useState)(c.length>1&&!i),[u,k]=(0,ye.useState)(()=>_e("diff-wrap",!1)),[b,w]=(0,ye.useState)(()=>{let I=Number(_e("diff-split",50));return Number.isFinite(I)?Math.min(80,Math.max(20,I)):50}),R=(0,ye.useRef)(_e("diff-scroll/"+t.id,{})),A=(0,ye.useRef)(null),L=(0,ye.useRef)(null),[H,Y]=(0,ye.useState)(()=>{let I=Number(_e("diff-tree-width",220));return mn(Number.isFinite(I)?I:220)}),[J,V]=(0,ye.useState)(!1),N=(0,ye.useRef)(),d=(0,ye.useMemo)(()=>{let I=new Map;for(let Z of c){let x=Z.path.lastIndexOf("/"),D=x<0?"./":Z.path.slice(0,x+1),re=I.get(D);re?re.push(Z):I.set(D,[Z])}return[...I]},[c]),f=c.find(I=>I.path===r)||c[0],C=(0,ye.useMemo)(()=>{if(!f)return 50;let I=16;for(let Z of f.hunks)for(let x of Z.lines)I=Math.max(I,ai((x.type===" "?"+":x.type)+" "+x.text));return(I+9)*2},[f]),[S,Q]=(0,ye.useState)(700),[G,y]=(0,ye.useState)(0),j=(0,ye.useRef)(null),te=(0,ye.useRef)(!1);(0,ye.useLayoutEffect)(()=>{j.current&&f&&(j.current.scrollLeft=0,j.current.scrollTop=R.current[f.path]||0)},[f?.path]);function T(I){if(!f||I<0||I>=f.hunks.length)return;let Z=f.hunks.slice(0,I+1).reduce((x,D)=>x+D.lines.length,0);Q(x=>Math.max(x,Z)),te.current=!0,y(I)}(0,ye.useEffect)(()=>{if(te.current){te.current=!1;let I=j.current?.querySelector('[data-hunk="'+G+'"]');I&&(I.open=!0,I.scrollIntoView({block:"start"}))}},[G,S]),(0,ye.useEffect)(()=>{Q(700),y(0)},[f?.path]);let ae=I=>{let Z=Math.min(80,Math.max(20,I));w(Z),Te("diff-split",Z)},Se=I=>{let Z=mn(Math.round(I),A.current?.clientWidth??1e3);Y(Z),Te("diff-tree-width",Z)};if((0,ye.useEffect)(()=>{if(!i||f?.path!==i.path)return;let I=f.hunks.findIndex(x=>x.lines.some(D=>(i.side==="old"?D.oldNo:D.newNo)===i.line));if(I<0)return;T(I),A.current&&A.current.clientWidth<=620&&h(!1);let Z=requestAnimationFrame(()=>{let x=i.side||"new",D=j.current?.querySelector(`[data-${x}-line="${i.line}"]`);if(D){let re=D.closest("details");re&&(re.open=!0),D.tabIndex=-1,D.focus({preventScroll:!0}),(D.querySelector(`td:nth-child(${x==="old"?1:2}) .kp-paired-line > span`)||D).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(Z)},[i,f?.path,e]),!f)return(0,$.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let ne=async I=>{I&&l(await vt(I)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Be=I=>{let Z=I?.newNo??I?.oldNo;Z!==void 0&&ne(`${f.path}:${Z}`)},ke=S,Me=f.hunks.reduce((I,Z)=>I+Z.lines.length,0);return(0,$.jsxs)("section",{className:"kp-changes",children:[(0,$.jsxs)("div",{className:"kp-change-toolbar",children:[(0,$.jsxs)("button",{ref:L,"aria-expanded":m,onClick:()=>h(!m),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,$.jsx)(B,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,$.jsx)("small",{children:c.length})]}),f.hunks.length>1&&(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)("button",{disabled:!G,onClick:()=>T(G-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,$.jsxs)("small",{children:[G+1,"/",f.hunks.length]}),(0,$.jsx)("button",{disabled:G===f.hunks.length-1,onClick:()=>T(G+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,$.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,$.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"data-tooltip":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{Te("diff-wrap",!u),k(!u)},children:[(0,$.jsx)(B,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,$.jsx)("button",{"aria-label":s,"data-tooltip":s,onClick:()=>n(e==="split"?"unified":"split"),children:(0,$.jsx)(B,{name:e==="split"?"split":"unified"})}),(0,$.jsx)("button",{"data-tooltip":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{ne(f.path)},children:(0,$.jsx)(B,{name:"copy"})}),(0,$.jsx)("button",{"data-tooltip":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>nn(ln(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,$.jsx)(B,{name:"download"})})]}),(0,$.jsxs)("div",{className:"kp-diff-workspace",ref:A,"data-tree-dragging":J||void 0,style:{"--kp-file-tree-width":H+"px"},children:[(0,$.jsx)("nav",{hidden:!m,ref:I=>{I&&(I.inert=!m)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:d.map(([I,Z])=>(0,$.jsxs)("details",{open:!0,children:[(0,$.jsx)(Qe,{title:I,children:I}),Z.map(x=>(0,$.jsxs)("button",{"aria-current":x.path===f.path,title:x.path,onClick:()=>{a(x.path),A.current&&A.current.clientWidth<=620&&(h(!1),L.current?.focus({preventScroll:!0}))},children:[(0,$.jsx)(B,{name:"files",size:12}),x.path.split("/").pop()]},x.path))]},I))}),(0,$.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:o("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":H,onPointerDown:I=>{!I.isPrimary||I.button!==0||(I.preventDefault(),I.currentTarget.setPointerCapture(I.pointerId),N.current={id:I.pointerId,startX:I.clientX,startWidth:H,workspaceWidth:A.current?.clientWidth??1e3},V(!0))},onPointerMove:I=>{let Z=N.current;!Z||Z.id!==I.pointerId||Se(mn(Z.startWidth+I.clientX-Z.startX,Z.workspaceWidth))},onPointerUp:I=>{N.current?.id===I.pointerId&&(N.current=void 0,V(!1))},onLostPointerCapture:()=>{N.current=void 0,V(!1)},onDoubleClick:()=>Se(220),onKeyDown:I=>{let Z=I.shiftKey?32:12,x=Math.max(140,Math.min(360,(A.current?.clientWidth??1e3)-220)),D;if(I.key==="Home")D=140;else if(I.key==="End")D=x;else if(I.key==="ArrowLeft")D=H-Z;else if(I.key==="ArrowRight")D=H+Z;else return;I.preventDefault(),Se(mn(D,A.current?.clientWidth??1e3))}}),(0,$.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!u,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:j,onScroll:I=>{!I.currentTarget.clientHeight||R.current[f.path]===I.currentTarget.scrollTop||(R.current[f.path]=I.currentTarget.scrollTop,Te("diff-scroll/"+t.id,R.current))},children:[(0,$.jsxs)("div",{className:"kp-file-meta",children:[(0,$.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[f.status]}),(0,$.jsxs)("code",{children:[f.oldPath!==f.newPath&&f.status==="renamed"?f.oldPath+" \u2192 ":"",f.path]}),(0,$.jsxs)("span",{className:"kp-plus",children:["+",f.additions]}),(0,$.jsxs)("span",{className:"kp-minus",children:["\u2212",f.deletions]})]}),!f.hunks.length&&(0,$.jsx)("p",{children:f.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),f.hunks.map((I,Z)=>{if(ke<=0)return null;let x=I.lines.slice(0,ke);return ke-=x.length,(0,$.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":Z,children:[(0,$.jsxs)(Qe,{children:["@@ \u2212",I.oldStart,",",I.oldLines," +",I.newStart,",",I.newLines," @@ ",I.header]}),(0,$.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,$.jsx)(si,{lines:x,wrap:u,split:b,tableWidth:C,onSplit:ae,onEnsureWrap:()=>{k(!0),Te("diff-wrap",!0)},t:o,onCopyLine:Be}):(0,$.jsx)("table",{children:(0,$.jsx)("tbody",{children:x.map((D,re)=>(0,$.jsxs)("tr",{"data-old-line":D.oldNo,"data-new-line":D.newNo,children:[(0,$.jsx)("th",{children:D.oldNo!==void 0&&(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ne(`${f.path}:${D.oldNo}`)},children:D.oldNo})}),(0,$.jsx)("th",{children:D.newNo!==void 0&&(0,$.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ne(`${f.path}:${D.newNo}`)},children:D.newNo})}),(0,$.jsxs)("td",{"data-change":D.type,children:[D.type," ",D.text]})]},re))})})})]},f.path+"/"+Z)}),S<Me&&(0,$.jsx)("button",{className:"kp-btn",onClick:()=>Q(I=>I+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,$.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var M=require("react/jsx-runtime");function li({id:t,filename:r,t:a,notify:i}){let[e,n]=(0,de.useState)(),[l,o]=(0,de.useState)("");(0,de.useEffect)(()=>{let s=new AbortController;return ce("raw.get",{id:t},s.signal).then(m=>{s.signal.aborted||n(m)}).catch(m=>{s.signal.aborted||o(pe(m,a))}),()=>s.abort()},[t]);async function c(s){i(await vt(s)?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,M.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":a("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,M.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":a("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,M.jsxs)("button",{"aria-label":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),"data-tooltip":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(t),children:[(0,M.jsx)(B,{name:"hash",size:14}),(0,M.jsx)("span",{children:a("\u590D\u5236 ID","Copy ID")})]}),(0,M.jsxs)("button",{"aria-label":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),"data-tooltip":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,M.jsx)(B,{name:"link",size:14}),(0,M.jsx)("span",{children:a("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,M.jsxs)("button",{"aria-label":a("\u590D\u5236\u539F\u4FE1","Copy original"),"data-tooltip":a("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,M.jsx)(B,{name:"copy",size:14}),(0,M.jsx)("span",{children:a("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,M.jsxs)("button",{"aria-label":a("\u5BFC\u51FA .eml","Export .eml"),"data-tooltip":a("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&nn(r,e.raw,"message/rfc822"),children:[(0,M.jsx)(B,{name:"download",size:14}),(0,M.jsx)("span",{children:a("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,M.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,M.jsx)("p",{children:l||(e?a("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function ci({label:t}){return(0,M.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,M.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-sr-only",children:t})]})}function vr({compareFrom:t,openLetter:r,id:a,row:i,box:e,t:n,locale:l,select:o,selectPart:c,notify:s,active:m,onReady:h,aiOpen:u,closeAi:k,overlay:b,divider:w,parent:R,back:A}){let[L,H]=(0,de.useState)(),[Y,J]=(0,de.useState)(""),[V,N]=(0,de.useState)(0),[d]=(0,de.useState)(()=>_e("position/"+a,{})),[f,C]=(0,de.useState)(t?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(d.tab||"")?d.tab:"letter"),[S,Q]=(0,de.useState)(d.file),[G,y]=(0,de.useState)(!1),j=(0,de.useId)(),te=(0,de.useRef)(d.positions||{}),T=f==="files"?f+"/"+(S||""):f,ae=e.diffMode,Se=E=>{e.setDiffMode(E),pn({diffMode:E})},[ne,Be]=(0,de.useState)(f==="thread"),[ke,Me]=(0,de.useState)(f==="files"),[I,Z]=(0,de.useState)(f==="letter"),[x,D]=(0,de.useState)(!1),[re,Ae]=(0,de.useState)(""),[Ge,$e]=(0,de.useState)(!1);(0,de.useEffect)(()=>{u&&L?.mail&&$e(!0)},[u,L?.mail]),(0,de.useEffect)(()=>{m&&h(L?.mail?a:void 0)},[m,h,a,L?.mail]);let Pe=(0,de.useRef)(),Ke=(0,de.useRef)(null);(0,de.useEffect)(()=>{let E=new AbortController;return J(""),ot({id:a,fetch:!0},E.signal).then(P=>{E.signal.aborted||(H(P),J(P.error||""))}).catch(P=>{E.signal.aborted||J(pe(P,n))}),()=>E.abort()},[a,V]),(0,de.useEffect)(()=>()=>Pe.current?.abort(),[]),(0,de.useLayoutEffect)(()=>{if(!L)return;f==="thread"&&Be(!0),f==="files"&&Me(!0),f==="letter"&&Z(!0);let E=Ke.current;E&&(E.scrollTop=te.current[T]||0),Te("position/"+a,{tab:f,file:S,positions:te.current})},[f,T,L,S,a,ne,ke,I]);let ue=L?.summary,he=L?.mail,we=e.settings.aiLanguage==="auto"?l:e.settings.aiLanguage,F=ue?.baseSubject||(i.id===a?i.title:""),ie=!!e.flags.favorite[a.toLowerCase()],be=!!e.flags.read?.[a.toLowerCase()],Ie=e.flags.watch?.[a.toLowerCase()]!==void 0,Ce=L?.thread,lt=he?.patch.files||[],et=L?.revisions?.items||[],Ee=L?.seriesParts||[],$t={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},tt=[["letter",n("\u6B63\u6587","Letter")]];tt.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(Ce?.count??1)-1)]),(lt.length||!L)&&tt.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),lt.length]),(et.length>1||(ue?.patchVersion??i.version??0)>1)&&tt.push(["versions",n("\u7248\u672C","Versions"),et.length]),tt.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let dt={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+F,citationHint:he&&he.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#P<number>). Passage anchors: "+Pt(he).slice(0,8).map((E,P)=>"P"+(P+1)+"="+E.text.slice(0,75)).join(" | "):void 0},Dt={action:"explain",scope:"series",label:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+Ee.length,source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+Ee.length},ut={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Ce?.count??0)},St={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#L<number>).",scope:"file",filePath:S||lt[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:S||lt[0]?.path||""},ft={mail:dt,...he?.isPatch?{patch:dt}:{discuss:dt},...Ee.length>1?{series:Dt}:{},...(Ce?.count??0)>1?{thread:ut}:{},...f==="files"&&St.filePath?{file:St}:{}},ct=(e.settings.followUpPrompts??Jt(n)).flatMap(E=>{if(!E.visible)return[];let P=ft[E.scope];return P?[{...P,label:E.text}]:[]}),nt=f==="files"?St:f==="thread"?ut:dt,rt=[...Ce?.flat.map(E=>E.summary)??[],...Ee],ze=Array.from(new Map([...ue?[ue]:[],...rt].map(E=>[E.id,{id:E.id,title:E.baseSubject||E.subject,author:E.fromName}])).values()),[it,Oe]=(0,de.useState)(),[De,Ve]=(0,de.useState)("");function Et(E){Ve(E.location.path),Oe(E)}function At(){let E=it?.origin;Oe(void 0),requestAnimationFrame(()=>E?.focus({preventScroll:!0}))}let[mt,wt]=(0,de.useState)();function p(E,P,U,_){if(P&&lt.some(ee=>ee.path===P))oe(P),U&&wt({path:P,line:U,sequence:Date.now()});else if(E===a)C("letter"),requestAnimationFrame(()=>{let ee=(U?Ke.current?.querySelector('[data-paragraph="'+(U-1)+'"]'):void 0)||Array.from(Ke.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(W=>_&&W.textContent?.includes(_));ee&&(ee.tabIndex=-1,ee.focus(),ee.scrollIntoView({block:"center"}))});else{let ee=ze.find(W=>W.id===E)||Ce?.flat.find(W=>W.id===E)?.summary;ee&&o(E,"title"in ee?ee.title:ee.baseSubject)}b&&k()}let q={...dt,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",dt.citationHint].filter(Boolean).join(`
`)};function oe(E){Q(E),C("files")}async function fe(){if(Pe.current)return;let E=new AbortController;Pe.current=E,D(!0),Ae("");try{let P=await ce("thread.load",{id:a,fetchRemote:!0},E.signal);if(E.signal.aborted)return;if(P.error&&Ae(P.error),P.thread&&H(U=>U&&{...U,thread:P.thread}),P.thread&&!P.error){let U=await ot({id:a,fetch:!1},E.signal);E.signal.aborted||H({...U,thread:P.thread})}}catch(P){E.signal.aborted||Ae(pe(P,n))}finally{Pe.current=void 0,E.signal.aborted||D(!1)}}let ge=he?.fromName||ue?.fromName||(a===i.id?i.author:""),Fe=he?.fromEmail||ue?.fromEmail||(a===i.id?i.authorEmail:""),ht=ge&&Fe&&ge!==Fe?`${ge} <${Fe}>`:Fe||ge,Mt=he?.mime?.to??he?.to??ue?.to??[],Nt=he?.mime?.cc??[],zt=he?.rawHeaders?.find(([E])=>E.toLowerCase()==="date")?.[1]||Ct(ue?.date||(a===i.id?i.date:0),l);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{hidden:!!it,className:"kp-primary-column","data-covered":b&&u,ref:E=>{E&&(E.inert=b&&u)},children:[R&&(0,M.jsxs)("button",{className:"kp-return",onClick:A,children:[(0,M.jsx)(B,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),R]}),(0,M.jsxs)("header",{className:"kp-letterhead",children:[(0,M.jsx)("h2",{children:(0,M.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":G,"aria-controls":j,"data-tooltip":G?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>y(!G),children:[(0,M.jsx)("span",{children:F||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,M.jsx)(B,{name:"right",size:15})]})}),(0,M.jsxs)("div",{className:"kp-byline",children:[(0,M.jsx)("span",{className:"kp-sender",title:ue?.fromEmail,children:ge}),(0,M.jsx)("span",{children:"\xB7"}),(0,M.jsx)("span",{className:"kp-origin",children:ue?.list||i.list}),(0,M.jsx)("time",{children:Ct(ue?.date||i.date,l)}),(0,M.jsxs)("span",{className:"kp-type",children:[(0,M.jsx)(rn,{type:ue?.type||i.type,version:ue?.patchVersion,t:n}),ue?.patchTotal?" \xB7 "+(ue.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+ue.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ue.patchTotal+" patches"):n("\u7B2C "+ue.patchIndex+" \u4E2A\uFF0C\u5171 "+ue.patchTotal+" \u4E2A","Patch "+ue.patchIndex+" of "+ue.patchTotal)):""]}),(0,M.jsx)("span",{className:"kp-flex"}),(0,M.jsx)(ve,{icon:"star",label:ie?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:ie,onClick:()=>{e.favorite(a,!ie)}}),(0,M.jsx)(ve,{icon:"check",label:be?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:be,onClick:()=>{e.markRead(a,!be)}}),(0,M.jsx)(ve,{icon:"bell",label:Ie?n("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):n("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:Ie,onClick:()=>{e.watch(a,!Ie)}}),(0,M.jsx)(ve,{icon:"hash",label:n("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let E=await vt(a);s(E?n("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)(ve,{icon:"link",label:n("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let E=await vt("https://lore.kernel.org/all/"+encodeURIComponent(a)+"/");s(E?n("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(a)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,M.jsx)(B,{name:"external"})})]}),(0,M.jsx)("div",{id:j,children:(0,M.jsx)(xt,{open:G,children:(0,M.jsxs)("dl",{className:"kp-address-details",children:[ht&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,M.jsx)("dd",{children:ht})]}),Mt.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,M.jsx)("dd",{children:Mt.join(", ")})]}),Nt.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,M.jsx)("dd",{children:Nt.join(", ")})]}),(0,M.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,M.jsx)("dd",{children:zt})]})})})]}),(0,M.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[tt.map(([E,P,U])=>(0,M.jsxs)("button",{disabled:!L&&E!=="letter",className:"kp-view-button","aria-label":U?P+" ("+U+")":P,"aria-pressed":f===E,onClick:()=>C(E),children:[(0,M.jsx)(B,{name:$t[E],size:14}),(0,M.jsx)("span",{children:P}),!!U&&(0,M.jsx)("small",{children:U})]},E)),(0,M.jsx)("span",{className:"kp-flex"})]}),(0,M.jsx)("div",{className:"kp-reading-layout",children:(0,M.jsxs)("div",{className:"kp-letter-scroll",ref:Ke,onScroll:E=>{!L||!E.currentTarget.clientHeight||(te.current[T]=E.currentTarget.scrollTop,Te("position/"+a,{tab:f,file:S,positions:te.current}))},children:[Y&&(0,M.jsxs)("div",{className:"kp-notice",role:"alert",children:[Y," ",(0,M.jsx)("button",{onClick:()=>N(E=>E+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(I||f==="letter")&&(0,M.jsx)("div",{className:"kp-document",hidden:f!=="letter",children:he?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(hr,{inspect:Et,mail:he,images:e.settings.loadRemoteImages,language:we,visible:m&&f==="letter",budget:e.settings.aiContextBudget,t:n,notify:s},a+we),(0,M.jsx)(nr,{mail:he,parts:Ee,select:c,showFile:oe,t:n})]}):Y?(0,M.jsx)("p",{className:"kp-muted",children:ue?.excerpt}):(0,M.jsx)(ci,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(f==="thread"||ne)&&(0,M.jsx)("div",{hidden:f!=="thread",children:(0,M.jsx)(gr,{inspect:Et,visible:m&&f==="thread",language:we,budget:e.settings.aiContextBudget,thread:Ce,id:a,locale:l,t:n,busy:x,error:re,load:fe,open:E=>{if(E===a){C("letter");return}let P=Ce?.flat.find(U=>U.id===E)?.summary;o(E,P?.baseSubject||P?.subject,P?Qt({kind:"mail",summary:P,favorite:!!e.flags.favorite[E.toLowerCase()],replyCount:0,isReply:!!P.inReplyTo}):void 0)}},a+we)}),(f==="files"||ke)&&he&&(0,M.jsx)("div",{className:"kp-diff-view",hidden:f!=="files",children:(0,M.jsx)(Tn,{mail:he,t:n,notify:s,path:S,selectPath:Q,lineJump:mt,mode:ae,setMode:Se})}),f==="versions"&&he&&(0,M.jsx)(cr,{mail:he,items:et,compareFrom:t,t:n,select:o,original:()=>{C("letter"),requestAnimationFrame(()=>Ke.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),f==="raw"&&(0,M.jsx)(li,{id:a,filename:ln(ue||{baseSubject:i.title,id:a,patchVersion:i.version},"eml"),t:n,notify:s})]})})]}),it&&(0,M.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":b&&u,ref:E=>{E&&(E.inert=b&&u)},children:[(0,M.jsxs)("button",{className:"kp-return",onClick:At,children:[(0,M.jsx)(B,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,M.jsx)("h3",{children:it.mail.subject}),(0,M.jsx)("div",{className:"kp-diff-view",children:(0,M.jsx)(Tn,{mail:it.mail,path:De,selectPath:Ve,mode:ae,setMode:Se,notify:s,t:n,lineJump:it.location})})]}),w,(u||Ge)&&L?.mail&&(0,M.jsx)("aside",{hidden:!u,ref:E=>{E&&(E.inert=!u)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,M.jsx)(br,{id:a,timeline:L&&(0,M.jsx)(Xn,{data:L,lists:e.settings.watchedLists,language:we,locale:l,budget:e.settings.aiContextBudget,t:n,open:o}),initial:q,choices:ct,current:nt,evidence:ze,viewSource:p,language:we,t:n,notify:s,close:k},a+we+e.settings.aiModel+e.settings.aiProvider)})]})}var xr=`.kp {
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
.kp-cache-dir {
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--tint);
  color: var(--muted);
  font: 11px/1.5 var(--mono);
  overflow-wrap: anywhere;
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
`;var v=require("react/jsx-runtime");function yr(t){let{t:r}=t.useLocale(),[a,i]=(0,X.useState)(),[e,n]=(0,X.useState)(""),[l,o]=(0,X.useState)(0);return(0,X.useEffect)(()=>{let c=new AbortController;return n(""),ce("bootstrap",{},c.signal).then(s=>{c.signal.aborted||i(s)}).catch(s=>{c.signal.aborted||n(pe(s,r))}),()=>c.abort()},[l]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:xr}),a?(0,v.jsx)(mi,{boot:a,...t}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(B,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(fi,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function fi({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,a)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},a))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function mi({boot:t,useLocale:r}){let a=(0,X.useRef)(p=>p),i=(0,X.useCallback)(p=>pe(p,a.current),[]),e=_n(t,i),{t:n,locale:l}=r(e.settings.locale);a.current=n;let[o,c]=(0,X.useState)(()=>t.listCatalog??t.knownLists.map(p=>({name:p,description:""})));(0,X.useEffect)(()=>{let p=new AbortController;return ce("catalog.get",{},p.signal).then(q=>{p.signal.aborted||!Array.isArray(q.entries)||q.entries.length===0||c(q.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[s,m]=(0,X.useState)(),[h,u]=(0,X.useState)("inbox"),[k,b]=(0,X.useState)(!1),w=(0,X.useRef)(null),[R,A]=(0,X.useState)(),L=R===void 0?void 0:R<=730,[H,Y]=(0,X.useState)(()=>_e("inbox-width",void 0)),[J,V]=(0,X.useState)(()=>_e("ai-width",void 0)),[N,d]=(0,X.useState)(!1),[f,C]=(0,X.useState)(),[S,Q]=(0,X.useState)(),G=(0,X.useRef)(null),y=(0,X.useRef)(null),j=(0,X.useCallback)(()=>{C(void 0),requestAnimationFrame(()=>G.current?.focus({preventScroll:!0}))},[]);(0,X.useEffect)(()=>{let p=w.current,q=()=>A(p.clientWidth);q();let oe=new ResizeObserver(q);return oe.observe(p),()=>oe.disconnect()},[]),(0,X.useEffect)(()=>{let p=q=>{let oe=y.current;oe?.open&&!oe.contains(q.target)&&(oe.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[te,T]=(0,X.useState)(e.bookmark?.trail??[]),[ae,Se]=(0,X.useState)(!1),[ne,Be]=(0,X.useState)(0),ke=(0,X.useRef)(),Me=(0,X.useRef)([]),I=(0,X.useRef)(new Map),Z=(0,X.useRef)(),x=(0,X.useRef)(null),[D,re]=(0,X.useState)(!1),[Ae,Ge]=(0,X.useState)(""),$e=(0,X.useRef)(),Pe=(0,X.useRef)(null),Ke=(0,X.useRef)(null),ue=[...new Set([...e.settings.watchedLists,...Object.keys(t.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(q=>q.name===p)),he=[...o.map(p=>p.name),...ue],we=e.selected,F=we?[{id:we.id,title:we.title},...te]:[],ie=F.at(-1)?.id,be=te.at(-1)?.seriesRow,Ie=(0,X.useMemo)(()=>{if(e.filter!=="unread")return e.rows;let p=ie?.toLowerCase();return e.rows.filter(q=>{let oe=q.memberIds??[q.id];return oe.some(fe=>!e.flags.read?.[fe.toLowerCase()])?!0:p!==void 0&&(q.id.toLowerCase()===p||oe.some(fe=>fe.toLowerCase()===p))})},[e.rows,e.filter,e.flags.read,ie]),Ce=(0,X.useMemo)(()=>{let p=Ie,q=ie?.toLowerCase(),oe=p.findIndex(Fe=>Fe.id.toLowerCase()===q);if(oe!==-1)return{rows:p,current:oe};let fe=be&&q?p.findIndex(Fe=>Fe.memberIds?.some(ht=>ht.toLowerCase()===q)):-1,ge=fe>=0?fe:p.findIndex(Fe=>Fe.key===we?.key);if(be&&ge>=0){let Fe=p.slice();return Fe.splice(ge+1,0,be),{rows:Fe,current:ge+1,nested:be}}return{rows:p,current:ge}},[Ie,ie,we?.key,be]),lt=(0,X.useRef)(!1),et=!!ie&&f===ie&&(!L||h==="mail"),Ee=Wn(R??1e3,k,et,H,J);function $t(p,q){Y(p),q&&Te("inbox-width",p??null)}function tt(p,q){V(p),q&&Te("ai-width",p??null)}function dt(p,q,oe){let fe=F.findIndex(ge=>ge.id===p);fe!==F.length-1&&(C(void 0),oe&&(lt.current=!0),fe>=0?Me.current.length=fe:Me.current.push(document.activeElement),T(ge=>fe>=0?ge.slice(0,fe):[...ge,{id:p,title:q||p,seriesRow:oe}]),Se(!0))}function Dt(){C(void 0),T(q=>q.slice(0,-1));let p=Me.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,X.useEffect)(()=>{we&&(ae||e.bookmark?.row.id===we.id)&&Te("reading",{row:we,trail:te})},[we,te,ae]),(0,X.useEffect)(()=>{if(!ae||!ie)return;let p=ie.toLowerCase(),oe=(e.rows.find(ge=>ge.id.toLowerCase()===p||ge.memberIds?.some(Fe=>Fe.toLowerCase()===p))??(e.selected&&(e.selected.id.toLowerCase()===p||e.selected.memberIds?.some(ge=>ge.toLowerCase()===p))?e.selected:void 0))?.memberIds??[ie];e.markRead(oe);let fe=oe.filter(ge=>e.flags.watch?.[ge.toLowerCase()]!==void 0);fe.length>0&&e.watch(fe,!0)},[ae,ie,e.markRead,e.watch]);let ut=Gt(e.draft),St=(0,X.useCallback)(p=>{clearTimeout($e.current),Ge(p),$e.current=setTimeout(()=>Ge(""),3e3)},[]);(0,X.useEffect)(()=>()=>clearTimeout($e.current),[]),(0,X.useLayoutEffect)(()=>{Z.current=I.current.get(e.listKey)??0,Be(0)},[e.listKey]),(0,X.useLayoutEffect)(()=>{Ke.current&&e.loadedKey===e.listKey&&e.rows.length&&Z.current!==void 0&&(Ke.current.scrollTop=Z.current,Z.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,X.useLayoutEffect)(()=>{if(!be&&!lt.current||Ce.current<0)return;Be(Ce.current);let p=Ke.current,q=p?.querySelector('[data-index="'+Ce.current+'"]');if(!p?.clientHeight||!q)return;let oe=q.getBoundingClientRect(),fe=p.getBoundingClientRect();oe.top<fe.top?p.scrollTop+=oe.top-fe.top:oe.bottom>fe.bottom&&(p.scrollTop+=oe.bottom-fe.bottom),lt.current=!!be},[ie,be,Ce.current,k,h,L]),On(Ke,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(q=>{q&&St(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ft(p){if(p===Ce.nested){u("mail");return}lt.current=!1,C(void 0),e.setSelected(p),Se(!0);let q=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);T(q?[{id:p.matchId,title:p.title}]:[]),Me.current=[],u("mail")}(0,X.useEffect)(()=>{ke.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==ke.current||(ke.current=void 0,e.rows[0]&&ft(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function Ot(p,q){ft(p),T(q.id===p.id?[]:[{...q,activityVisit:Date.now()}])}function ct(p){let q=Math.max(0,Math.min(Ce.rows.length-1,p));Be(q),Ke.current?.querySelector('[data-index="'+q+'"]')?.focus()}function nt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let rt=()=>{e.sync()},ze=()=>{y.current&&(y.current.open=!1)},it=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Oe,De]=(0,X.useState)(()=>new Date);(0,X.useEffect)(()=>{let p;function q(){clearTimeout(p);let oe=new Date;De(oe);let fe=new Date(oe);fe.setHours(24,0,0,0),p=setTimeout(q,fe.getTime()-oe.getTime())}return q(),document.addEventListener("visibilitychange",q),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",q)}},[]);let Ve=(0,X.useMemo)(()=>Hn(Oe,l),[Oe,l]),Et=Ce.rows.some(p=>(p.memberIds??[p.id]).some(q=>!e.flags.read?.[q.toLowerCase()])),At=e.failedLists.length>0||e.syncError!=="",mt=e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):At?n("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),wt="";return(0,v.jsxs)("section",{ref:w,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":N,"data-ai-overlay":Ee.overlay,style:{"--kp-inbox-width":Ee.inbox+"px","--kp-ai-width":Ee.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&y.current?.open){p.preventDefault(),ze();return}if(p.key==="Escape"&&et&&!s&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),j();return}if(!(s||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),m("shortcuts");return}p.key==="/"&&(p.preventDefault(),b(!1),u("inbox"),requestAnimationFrame(()=>Pe.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&Ce.rows.length&&Ke.current?.contains(p.target)&&(p.preventDefault(),ct(ne+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[L?h==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>ct(ne))},children:[(0,v.jsx)(B,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(ve,{icon:"panel",label:k?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>b(!k)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(B,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),u("inbox"),b(!1)},children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,v.jsx)("option",{value:p,children:p},p))}),(0,v.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:he.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,v.jsx)("option",{value:p,children:p},p))})]}),(0,v.jsx)(B,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(B,{name:"search"}),(0,v.jsx)("input",{ref:Pe,list:"kp-search-history",onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")ke.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let q=e.draft.trim();e.loadedKey===e.listKey&&q===e.query&&!e.busy?e.rows[0]&&ft(e.rows[0]):(ke.current=q,e.applyQuery(q))}else p.key==="ArrowDown"&&(p.preventDefault(),ct(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{ke.current=void 0,e.setDraft(p.target.value),u("inbox"),b(!1)}}),(0,v.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(p=>(0,v.jsx)("option",{value:p},p))}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(ve,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(ve,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Dn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:rt})}),(0,v.jsx)(ve,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,v.jsx)(ve,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:y,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||ze()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":mt,"data-tooltip":mt,children:[(0,v.jsx)(B,{name:"more"}),(e.syncing||At)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{ze(),m("filter")},children:[(0,v.jsx)(B,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{ze(),rt()},children:[(0,v.jsx)(B,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{ze(),m("settings")},children:[(0,v.jsx)(B,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{ze(),m("shortcuts")},children:[(0,v.jsx)(B,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:G,className:"kp-ai-toggle","aria-expanded":et,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!ie||S!==ie&&!(L&&h==="inbox"),onClick:()=>{et?j():(u("mail"),C(ie))},children:[(0,v.jsx)(B,{name:et?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Qe,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(B,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:p=>{p&&(p.inert=!L&&k)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")],["watch","bell",n("\u5173\u6CE8","Watched")]].map(([p,q,oe])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,v.jsx)(B,{name:q,size:14}),oe]},p)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:x,"aria-expanded":D,onClick:()=>re(!D),children:[n("\u89C6\u56FE","Views")," ",(0,v.jsx)(B,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(ve,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!Et,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(ve,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,v.jsx)(xt,{open:D&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,v.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),re(!1),x.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(ut.author||ut.type||ut.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>ut[p]).map(p=>(0,v.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(cn({...ut,[p]:""})),children:[ut[p]," \xD7"]},p)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:e.searchingList?n("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):n("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:e.cancelSearch,children:n("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:Ke,onScroll:p=>{Z.current===void 0&&I.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),Ce.rows.map((p,q)=>{let oe=p.memberIds??[p.id],fe=oe.some(_=>e.flags.favorite[_.toLowerCase()]),ge=oe.some(_=>!e.flags.read?.[_.toLowerCase()]),Fe=oe.some(_=>{let ee=e.flags.watch?.[_.toLowerCase()];return ee!==void 0&&p.date>ee}),ht=Ve(p.date),Mt=ht.heading,Nt=p===Ce.nested,zt=!Nt&&wt!==Mt;Nt||(wt=Mt);let E=p.activity?.revision,P=p.activity?.reply,U=(0,v.jsx)(rn,{type:p.type,t:n,version:p.version});return(0,v.jsxs)("div",{children:[zt&&(0,v.jsxs)("div",{className:"kp-day",children:[Mt," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":q,tabIndex:q===Math.min(ne,Ce.rows.length-1)?0:-1,onFocus:()=>Be(q),className:"kp-mail-row","data-kind":p.type,"data-series-child":Nt||void 0,"data-unread":ge||void 0,"aria-current":Ce.current===q,onClick:()=>ft(p),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[ge&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&U,(0,v.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,v.jsx)(B,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:n(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,v.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,v.jsx)("span",{children:n(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&U,(0,v.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),Fe&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),fe&&(0,v.jsx)(B,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:ht.iso,title:ht.full,children:ht.label}),p.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(B,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(E||P)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[E&&(0,v.jsxs)("button",{onClick:()=>Ot(p,E),children:[(0,v.jsx)(B,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+E.version]}),P&&(0,v.jsxs)("button",{title:P.excerpt||P.title,onClick:()=>Ot(p,P),children:[(0,v.jsx)(B,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+P.author,P.excerpt&&" \xB7 "+P.excerpt]})]})]})]},p.key)}),!Ce.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,q)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},q)),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?n("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:nt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:rt,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!L&&!k&&(0,v.jsx)(vn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Ee.inboxMax,size:Ee.inbox,resize:$t,dragging:d}),(0,v.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:we&&L!==void 0&&(ae||!L||h==="mail")?F.map((p,q)=>(0,v.jsx)("div",{className:"kp-route",hidden:q!==F.length-1,children:(0,v.jsx)(vr,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:q===F.length-1,onReady:Q,aiOpen:et&&q===F.length-1,closeAi:j,overlay:Ee.overlay,parent:q>0?F[q-1]?.title:void 0,back:Dt,divider:et&&!Ee.overlay&&q===F.length-1?(0,v.jsx)(vn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Ee.ai,min:240,max:Ee.aiMax,resize:tt,dragging:d}):null,row:we,box:e,t:n,locale:l,notify:St,select:dt,selectPart:oe=>dt(oe.id,oe.baseSubject,Qt({kind:"mail",summary:oe,favorite:!1,replyCount:0,isReply:!!oe.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(B,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,v.jsx)(Kn,{boot:t,knownLists:he,box:e,t:n,close:()=>m(void 0)}),s==="filter"&&(0,v.jsx)(Qn,{boot:t,box:e,t:n,close:()=>m(void 0)}),s==="shortcuts"&&(0,v.jsx)(Kt,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:n("\u5173\u95ED","Close"),close:()=>m(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:it.map(p=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:p.keys.map(q=>(0,v.jsx)("kbd",{children:q},q))}),(0,v.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),Ae&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:Ae})]})}function wr(){return{inject:["slots","locale"],apply(t){let r=In(t),a=()=>(0,Rn.createElement)(yr,{useLocale:r.useLocale}),i=({size:e=19}={})=>(0,Rn.createElement)(B,{name:"post",size:e});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},a)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},i))}}}var hi=wr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
