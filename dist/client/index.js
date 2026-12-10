/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var hn=Object.defineProperty;var Cr=Object.getOwnPropertyDescriptor;var Lr=Object.getOwnPropertyNames;var Mr=Object.prototype.hasOwnProperty;var Sr=(t,r)=>{for(var i in r)hn(t,i,{get:r[i],enumerable:!0})},Nr=(t,r,i,a)=>{if(r&&typeof r=="object"||typeof r=="function")for(let e of Lr(r))!Mr.call(t,e)&&e!==i&&hn(t,e,{get:()=>r[e],enumerable:!(a=Cr(r,e))||a.enumerable});return t};var Tr=t=>Nr(hn({},"__esModule",{value:!0}),t);var mi={};Sr(mi,{plugin:()=>fi});module.exports=Tr(mi);var Tn=require("react");var Ht=require("react");function In(t){let r=n=>t.locale.subscribe(n),i=()=>t.locale.getSnapshot();function a(n="auto"){let l=(0,Ht.useSyncExternalStore)(r,i,i),o=typeof l?.active=="string"?l.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,Ht.useCallback)((m,h)=>s?m:h,[s])}function e(n="auto"){let l=(0,Ht.useSyncExternalStore)(r,i,i),o=typeof l?.active=="string"?l.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,Ht.useCallback)((h,u)=>s?h:u,[s]),locale:s?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function Dn(t,r,i=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let a=i-t;if(a<0)return r("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return r("\u521A\u521A","just now");if(e<60)return r(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return r(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let l=Math.floor(n/24);return l===1?r("\u6628\u5929","yesterday"):l<30?r(`${l} \u5929\u524D`,`${l}d ago`):Rr(t)}function Rr(t){if(!t||!Number.isFinite(t))return"\u2014";let r=new Date(t),i=a=>String(a).padStart(2,"0");return`${r.getFullYear()}-${i(r.getMonth()+1)}-${i(r.getDate())}`}function Mt(t,r="zh"){if(!t||!Number.isFinite(t))return"\u2014";let i=new Date(t);try{return i.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function _t(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var J=require("react");var Ir=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,Dr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Pr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Pn(t){let r=t.toLowerCase(),i=r.split("/").pop()??r;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function An(t){let r=t.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function Ar(t){let r=t.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let l=0;l<r.length;l+=1){if(/^diff --git /.test(r[l])){i=l;break}if(/^--- /.test(r[l])&&l+2<r.length&&/^\+\+\+ /.test(r[l+1])&&/^@@ /.test(r[l+2])){i=l;break}}if(i<0){let l=r.findIndex(o=>/^@@ -\d/.test(o));if(l>=0){let o=l;for(;o>0&&(/^--- /.test(r[o-1])||/^\+\+\+ /.test(r[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:t.trim()};let a=r.slice(0,i).join(`
`),e=r.slice(i).join(`
`),n=[];for(let l of a.split(`
`)){if(/^---\s*$/.test(l))break;n.push(l)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function Er(t){let r={},a=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let e of a){let n=Ir.exec(e.trim());if(n===null)continue;let l=n[1];if(!Dr.has(l.toLowerCase()))continue;let o=Pr[l.toLowerCase()]??l;r[o]===void 0&&(r[o]=[]),r[o].includes(n[2].trim())||r[o].push(n[2].trim())}return r}function zr(t){let r='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(r).exec(t);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(a!==null){let e=a[1],n=a[2];if(e===n)return{oldPath:e,newPath:n};let o=t.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function En(t){let r=(t??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=Ar(r),e=Er(r);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let l=15e5,o=i.length>l,s=(o?i.slice(0,l):i).split(`
`),m=[],h,u,k=0,b=0,w=!1,T=!1,I=()=>{h!==void 0&&m.push(h),h=void 0,u=void 0},L=(N,p)=>{I();let f=p==="/dev/null"?N:p,C={oldPath:N,newPath:p,path:f,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Pn(f)};return h=C,w=!1,T=!1,C};for(let N=0;N<s.length;N+=1){let p=s[N];if(p.startsWith("diff --git ")){let M=zr(p),P=M?.oldPath??"unknown",Y=M?.newPath??"unknown";L(P,Y).headerLines.push(p);continue}if(p.startsWith("--- ")&&N+1<s.length&&s[N+1].startsWith("+++ ")){let M=An(p.slice(4).split("	")[0]),P=An(s[N+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!T?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&M==="/dev/null"?h.oldPath:M,h.newPath=P,h.path=P==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:M:P,h.language=Pn(h.path)):L(M,P),T=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(p),h.headerLines.push(s[N+1])),N+=1;continue}if(h===void 0)if(/^@@ -\d/.test(p))L("unknown","unknown");else continue;let f=h;if(f===void 0)continue;if(p.startsWith("new file mode")){f.status="added",f.headerLines.push(p);continue}if(p.startsWith("deleted file mode")){f.status="removed",f.headerLines.push(p);continue}if(p.startsWith("rename from ")){f.status="renamed",f.oldPath=p.slice(12).trim(),f.headerLines.push(p);continue}if(p.startsWith("rename to ")){f.status="renamed",f.newPath=p.slice(10).trim(),f.path=f.newPath,f.headerLines.push(p);continue}if(p.startsWith("copy from ")){f.status="copied",f.oldPath=p.slice(10).trim(),f.headerLines.push(p);continue}if(p.startsWith("copy to ")){f.status="copied",f.newPath=p.slice(8).trim(),f.path=f.newPath,f.headerLines.push(p);continue}if(p.startsWith("GIT binary patch")||p.startsWith("Binary files ")&&p.endsWith(" differ")){f.isBinary=!0,f.status="binary",f.headerLines.push(p),w=!0;continue}if(w){f.headerLines.length<40&&f.headerLines.push(p);continue}if(p.startsWith("index ")||p.startsWith("similarity index ")||p.startsWith("dissimilarity index ")||p.startsWith("old mode ")||p.startsWith("new mode ")){f.headerLines.push(p);continue}let C=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(p);if(C!==null){u={oldStart:Number(C[1]),oldLines:C[2]===void 0?1:Number(C[2]),newStart:Number(C[3]),newLines:C[4]===void 0?1:Number(C[4]),header:C[5].trim(),lines:[]},f.hunks.push(u),k=u.oldStart,b=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&b>=u.newStart+u.newLines&&!p.startsWith("\\")){u=void 0;continue}if(p.startsWith("+")&&!p.startsWith("+++ ")){let M=p.slice(1);u.lines.push({type:"+",text:M,newNo:b}),b+=1,f.additions+=1}else if(p.startsWith("-")&&!p.startsWith("--- ")){let M=p.slice(1);u.lines.push({type:"-",text:M,oldNo:k}),k+=1,f.deletions+=1}else if(p.startsWith(" ")){let M=p.slice(1);u.lines.push({type:" ",text:M,oldNo:k,newNo:b}),k+=1,b+=1}else p.startsWith("\\")?u.lines.push({type:"\\",text:p.slice(1).trim()}):p===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:b}),k+=1,b+=1)}}I();let H=new Map;for(let N of m){let p=H.get(N.path);if(!p){H.set(N.path,N);continue}p.hunks.push(...N.hunks),p.headerLines.push(...N.headerLines),p.additions+=N.additions,p.deletions+=N.deletions,p.isBinary||=N.isBinary}let K=[...H.values()],G=0,V=0;for(let N of K)G+=N.additions,V+=N.deletions,N.status==="added"&&(N.oldPath="/dev/null"),N.status==="removed"&&(N.newPath="/dev/null"),N.isBinary&&(N.language="binary");for(let N of K)N.status==="modified"&&N.hunks.length===0&&N.headerLines.some(p=>p.startsWith("rename from"))&&(N.status="renamed");return{isPatch:!0,files:K,additions:G,deletions:V,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function zn(t){let r=t.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return t;let i=r.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return t;let a=r.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let c=o.index+o[0].length,s=a.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===r.id.toLowerCase()){a=a.slice(0,o.index);break}}let n=En(a);if(!n.isPatch)return t;let l={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...t,summary:{...t.summary,...l},mail:{...r,...l,bodyText:a,patch:n}}}var Rt=class extends Error{code;detail;constructor(r,i="lore-lens/error",a){super(r),this.name="ApiError",this.code=i,this.detail=a}};async function jr(t,r){let i=await t.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${r} returned HTTP ${t.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${r} failed`,e?.code??"lore-lens/rpc")}return a.value}async function ce(t,r={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:r}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return jr(a,t)}async function lt(t,r){return zn(await ce("mail.get",t,r))}async function Ft(t,r,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let m=s instanceof Error?s.message:String(s);throw new Rt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!a.ok||!a.body){let s=await a.text().catch(()=>""),m=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let u=JSON.parse(s);u.error?.message&&(m=u.error.message),u.error?.code&&(h=u.error.code)}catch{s.trim()!==""&&(m=s.trim().slice(0,400))}r.onError?.({code:h,message:m});return}let e=a.body.getReader(),n=new TextDecoder,l="",o=!1,c=s=>{let m="message",h=[];for(let k of s.split(`
`)){let b=k.replace(/\r$/,"");b.startsWith("event:")?m=b.slice(6).trim():b.startsWith("data:")&&h.push(b.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}m==="meta"?r.onMeta?.(u):m==="delta"?r.onDelta?.(typeof u.text=="string"?u.text:""):m==="done"?(o=!0,r.onDone?.(u)):m==="error"&&(o=!0,r.onError?.(u))};try{for(;;){let{done:s,value:m}=await e.read();if(s)break;l+=n.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(l))!==null;){let u=l.slice(0,h.index);l=l.slice(h.index+h[0].length),c(u)}}l+=n.decode(),l.trim()&&c(l),!o&&!i?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;r.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function tn(t,r,i="text/plain;charset=utf-8"){let a=new Blob([r],{type:i}),e=URL.createObjectURL(a),n=document.createElement("a");n.href=e,n.download=t,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function yt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let i=document.execCommand("copy");return r.remove(),i}catch{return!1}}var St=require("react");var jn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var Ne=require("react/jsx-runtime");function F({name:t,size:r=16,filled:i=!1}){let a=jn[t];return(0,Ne.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,n)=>e.tag==="circle"?(0,Ne.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,Ne.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,Ne.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function Ge({children:t,title:r}){return(0,Ne.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,Ne.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Ne.jsx)(F,{name:"right",size:15})}),t]})}function Ut({expanded:t,onClick:r,children:i}){return(0,Ne.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:r,children:(0,Ne.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Ne.jsx)(F,{name:"right",size:13}),i]})})}function xt({open:t,children:r}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(t);return(0,St.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!t,t){e(!0);return}if(!a)return;let l=n.getAnimations?.()??[];if(!l.length){e(!1);return}let o=!1;return Promise.allSettled(l.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[t,a]),(0,Ne.jsx)("div",{ref:i,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,Ne.jsx)("div",{children:(t||a)&&r})})}function ve({icon:t,label:r,className:i,onClick:a,active:e,expanded:n,disabled:l,count:o,iconSize:c,type:s="button"}){return(0,Ne.jsxs)("button",{type:s,className:"kp-tool"+(i?" "+i:""),"aria-label":o?r+" ("+o+")":r,"data-tooltip":o?r+" ("+o+")":r,"aria-pressed":e,"aria-expanded":n,disabled:l,onClick:a,children:[(0,Ne.jsx)(F,{name:t,size:c,filled:t==="star"&&e}),o!==void 0&&o>0&&(0,Ne.jsx)("small",{"aria-hidden":"true",children:o})]})}function Kt({title:t,closeLabel:r="Close",close:i,children:a}){let e=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let n=e.current;return n.showModal(),()=>n.close()},[]),(0,Ne.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":t,onCancel:i,onClick:n=>{n.target===e.current&&i()},children:(0,Ne.jsxs)("div",{children:[(0,Ne.jsxs)("header",{children:[(0,Ne.jsx)("h2",{children:t}),(0,Ne.jsx)(ve,{label:r,icon:"close",onClick:i})]}),a]})})}var qr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function nn({type:t,t:r,version:i}){return(0,Ne.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,Ne.jsx)(F,{name:qr[t],size:13}),Hr(t,r),i?" v"+i:""]})}function Hr(t,r){switch(t){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var Fr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function gn(t,r,i){let a=t===void 0?void 0:Fr[t];return a!==void 0?i?i(a[0],a[1]):a[1]:r}function pe(t,r){if(t instanceof Rt){if(t.code==="lore-lens/network"){let i=t.detail??t.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):t.message}return gn(t.code,t.message,r)}return t instanceof Error?t.message:String(t)}function Wr(t,r){if(!t)return;let i=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==r.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Qt(t){let r=t.kind==="topic"?t:t.summary,i=r.baseSubject||r.subject,a=Wr(r.excerpt,i),e;if(t.kind==="topic"){let n=t.messages.find(l=>l.id===t.latestId);if(a&&n?.inReplyTo&&n.id!==t.rootId&&n.excerpt===r.excerpt&&(e="reply"),!a){let l=t.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);l&&(a=l.baseSubject,e="part")}}return{activity:t.activity,preview:a,previewSource:e,filePath:r.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(n=>n.id),...(t.parts??[]).map(n=>n.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(n=>n.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:r.list,title:i,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:t.replyCount}}function qn(t){return{rows:t.items.map(Qt),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function kn(t){let r=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function Hn(t,r){let i=kn(t),a=new Date(t);a.setDate(a.getDate()-1);let e=kn(a),n=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let o=new Date(l);if(!l||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=kn(o),s=c===i?r==="zh"?"\u4ECA\u5929":"Today":c===e?r==="zh"?"\u6628\u5929":"Yesterday":c,m=n.format(o);return{heading:s,label:c===i||c===e?s+" "+m:c,full:c+" "+m,iso:o.toISOString()}}}function Yt(t,r,i){return Math.round(Math.max(r,Math.min(t,i)))}function Fn(t,r,i,a,e){let n=Math.max(0,t-30),o=t<=730||n<600+(r?0:240),c=i&&!o,s=Math.max(240,Math.min(520,n-360-(c?240:0))),m=Yt(a??t*.31,240,s),h=n-(r?0:m),u=Math.max(240,Math.min(480,h-360)),k=Yt(e??h*.32,240,u);return{inbox:m,ai:k,overlay:o,aiMax:u,inboxMax:c?Math.min(s,n-360-k):s}}var rn=require("react");var Wn=require("react/jsx-runtime");function bn({label:t,size:r,min:i,max:a,reverse:e=!1,resize:n,dragging:l}){let o=(0,rn.useRef)();(0,rn.useEffect)(()=>()=>{o.current&&l(!1)},[l]);function c(){let s=o.current;s&&(o.current=void 0,n(s.last,!0),l(!1))}return(0,Wn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:r,last:r},l(!0))},onPointerMove:s=>{let m=o.current;!m||m.id!==s.pointerId||(m.last=Yt(m.start+(e?-1:1)*(s.clientX-m.x),i,a),n(m.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let m=s.shiftKey?32:12,h=e?-1:1,u;if(s.key==="Home")u=i;else if(s.key==="End")u=a;else if(s.key==="ArrowLeft")u=r-m*h;else if(s.key==="ArrowRight")u=r+m*h;else return;s.preventDefault(),n(Yt(u,i,a),!0)}})}var an=require("react");function Bn(){let t,r=!1,i=0,a=!1,e=-1/0;function n(o){r=o.scrollTop<=1,i=0,t=void 0,a=!1}function l(o,c,s){if(!o||a||c.clientHeight<=0)return;let m=o<0?"newer":"older";if(t!==m&&(i=0),t=m,i=(m==="newer"?r&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?i+Math.abs(o):0,!(i<s))return a=!0,m}return{beginTouch(o){n(o),e=-1/0},touch(o,c){return l(o,c,42)},wheel(o,c,s){let m=o<0?"newer":"older";return(s-e>180||t&&t!==m)&&n(c),e=s,l(o,c,24)}}}function $n(t,r,i){let a=(0,an.useRef)(i);a.current=i,(0,an.useEffect)(()=>{let e=t.current;if(!e)return;let n=Bn(),l;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let b=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,w=n.wheel(k.deltaY*b,e,k.timeStamp);w&&a.current(w)}function c(k){let b=k.touches[0];l=k.touches.length===1?{id:b.identifier,x:b.clientX,y:b.clientY,lastY:b.clientY}:void 0,l&&n.beginTouch(e)}function s(k){if(!l||!k||k.identifier!==l.id)return;let b=l.lastY-k.clientY;if(l.lastY=k.clientY,Math.abs(k.clientX-l.x)>Math.abs(k.clientY-l.y))return;let w=n.touch(b,e);w&&a.current(w)}function m(k){if(k.touches.length!==1){l=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),l=void 0}function u(){l=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",u),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",u)}},[t,r])}function on(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var _=require("react");var On="lore-lens/",$r="kernel-post/";function Ue(t,r){try{let i=localStorage.getItem(On+t)??localStorage.getItem($r+t);return i===null?r:JSON.parse(i)??r}catch{return r}}function Ie(t,r){try{localStorage.setItem(On+t,JSON.stringify(r))}catch{}}function sn(t,r){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function Gt(t){let r={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return r;let i=[];for(let a of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let n=e[1],l=e[2]??e[3];if(!r[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){r[n]=l;continue}}i.push(a)}return r.text=i.join(" "),r}function ln(t){let r=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...r].filter(Boolean).join(" ").trim()}function Or(t){let r={...t,...Ue("view/"+t.id,{})};return{...r,query:r.query,readFilter:on(r.readFilter)}}function Zt(t){return t.filter(r=>!r.builtin).map(Or)}function Vn(t,r,i=8){let a=r.trim();return a===""?t.slice(0,i):[a,...t.filter(e=>e!==a)].slice(0,i)}function cn(t){ce("ui.save",t).catch(()=>{})}function _n(t,r=pe){let[i,a]=(0,_.useState)(t.settings),[e,n]=(0,_.useState)(t.ui.selectedList||""),[l,o]=(0,_.useState)(on(t.ui.readFilter)),[c,s]=(0,_.useState)(t.ui.searchQuery||""),[m,h]=(0,_.useState)(c),[u,k]=(0,_.useState)(t.ui.listMode||i.listMode),[b,w]=(0,_.useState)(t.ui.compact===!0),[T,I]=(0,_.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[L,H]=(0,_.useState)([]),[K]=(0,_.useState)(()=>Ue("reading",void 0)),[G,V]=(0,_.useState)(K?.row),[N,p]=(0,_.useState)(t.ui.diffMode||t.settings.diffMode),[f,C]=(0,_.useState)(Zt(t.views)),[M,P]=(0,_.useState)(t.sync),[Y,x]=(0,_.useState)({}),[z,X]=(0,_.useState)({}),[g,A]=(0,_.useState)("list"),he=(0,_.useRef)(),ae=(0,_.useRef)(new Map),Je=(0,_.useRef)(L);Je.current=L;let Se=(0,_.useRef)(!0),[Pe,R]=(0,_.useState)(0),[Z,re]=(0,_.useState)(!1),[ee,ze]=(0,_.useState)(!1),[it,kt]=(0,_.useState)(""),[bt,Ae]=(0,_.useState)(""),[Ke,fe]=(0,_.useState)(""),[ge,xe]=(0,_.useState)([]),[q,ne]=(0,_.useState)(!1),[be,Ee]=(0,_.useState)(t.sync.pendingNew),[we,dt]=(0,_.useState)(t.sync.lastSyncAt),[at,He]=(0,_.useState)(!1),[$t,ot]=(0,_.useState)(),[$e,Nt]=(0,_.useState)(!1),[ke,Ct]=(0,_.useState)(()=>{let $=Ue("search-history",[]);return Array.isArray($)?$.filter(Q=>typeof Q=="string").slice(0,8):[]}),Xe=(0,_.useRef)(),zt=(0,_.useRef)(t.ui.selectedId),pt=(0,_.useRef)(),nt=(0,_.useRef)(),Oe=(0,_.useRef)(),je=(0,_.useRef)(),Tt=(0,_.useRef)(),Ve=(0,_.useRef)(!0),Re=JSON.stringify([e,c,u,l]),Qe=(0,_.useRef)(Re);Qe.current=Re,(0,_.useEffect)(()=>{let $=setTimeout(()=>s(m.trim()),240);return()=>clearTimeout($)},[m]);let Ot=$=>{h($),s($.trim()),At($)};function At($){$.trim()!==""&&Ct(Q=>{let B=Vn(Q,$);return Ie("search-history",B),B})}(0,_.useEffect)(()=>{cn({selectedList:e,searchQuery:c,readFilter:l,listMode:u,compact:b})},[e,c,l,u,b]);let ft=(0,_.useCallback)(async($=!1,Q=!1)=>{if($&&(Oe.current||nt.current||!Xe.current))return;Oe.current?.abort();let B=new AbortController;Oe.current=B,re(!0),Ae("");try{async function ie(We,ht){let st=await ce("list.query",{projection:"reader-v3",list:e,query:c,mode:u,readFilter:l,limit:i.pageSize,cursor:We,loadOlder:ht,includeNew:!1},B.signal);return"rows"in st?st:qn(st)}let U=await ie($?Xe.current:null,$);if(B.signal.aborted||Qe.current!==Re)return;let me=ae.current.get(Re),_e=[...U.rows],Fe=Q&&me?.rows[0],vt=new Set;for(;Fe&&U.cursor&&U.rows.length&&!vt.has(U.cursor);){let We=U.rows[U.rows.length-1];if(We.date<Fe.date||We.date===Fe.date&&We.key.localeCompare(Fe.key)>=0)break;if(vt.add(U.cursor),U=await ie(U.cursor,!1),B.signal.aborted||Qe.current!==Re)return;_e.push(...U.rows)}let jt=me?.rows??[],qt=Q&&jt.length>0,en=new Map(($||qt?jt:[]).map(We=>[We.key,We]));for(let We of _e)en.set(We.key,We);let Vt=[...en.values()].sort((We,ht)=>ht.date-We.date||We.key.localeCompare(ht.key));if($&&!_e.length&&U.olderError)return A("older"),Ae(U.olderError),!1;let mn=qt?me?.cursor:U.cursor,Rn=qt?me.more:U.hasMore&&!!mn;if(Xe.current=mn,ae.current.set(Re,{rows:Vt,cursor:mn,more:Rn}),ae.current.size>12&&ae.current.delete(ae.current.keys().next().value),H(Vt),kt(Re),ze(Rn),Ee(U.pending),Se.current){Se.current=!1;let We=zt.current;if(!K?.row&&We&&!Vt.some(ht=>ht.id===We)){let ht=await ce("mail.get",{id:We,fetch:!1},B.signal);if(!B.signal.aborted&&ht.mail){let st=ht.summary;V(wr=>wr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!K?.row&&!c&&l==="all"&&V(ht=>ht??Vt.find(st=>st.id===We)??Vt[0])}return!0}catch(ie){B.signal.aborted||(A($?"older":"list"),Ae(r(ie)))}finally{Oe.current===B&&(Oe.current=void 0,re(!1))}},[e,c,l,u,i.pageSize,i.hideBots,Re,K,r]);(0,_.useEffect)(()=>{nt.current?.abort(),nt.current=void 0;let $=ae.current.get(Re);H($?.rows??[]),kt($?Re:""),ze($?.more??!1),Xe.current=$?.cursor,je.current?.abort(),je.current=void 0,X({}),He(!1),ot(void 0),Nt(!1)},[Re]),(0,_.useEffect)(()=>(ft(!1,!!ae.current.get(Re)),()=>Oe.current?.abort()),[ft,Pe]),(0,_.useEffect)(()=>{G&&cn({selectedId:G.id})},[G?.id]);let Lt=e?[e]:i.watchedLists;async function d($=!1){if(!c||je.current)return;let Q=new AbortController;je.current=Q,He(!0),ot(void 0),Ae(""),At(c);let B={...z};try{for(let U of Lt){if(Q.signal.aborted)return;if(!($&&!B[U]?.error)&&!(B[U]&&!B[U].error&&B[U].next===void 0)){ot(U);try{let me=await ce("search.remote",{query:c,lists:[U],offset:B[U]?.next??0,limit:i.pageSize},Q.signal);if(Q.signal.aborted)return;if(me.error)throw new Error(me.error);B[U]={next:me.nextOffset}}catch(me){if(Q.signal.aborted)return;B[U]={next:B[U]?.next??0,error:r(me)}}if(Q.signal.aborted)return;X({...B})}}if(Q.signal.aborted)return;let ie=Lt.filter(U=>B[U]?.error);Nt(Lt.every(U=>!!B[U]&&!B[U].error&&B[U].next===void 0)),He(!1),je.current=void 0,await ft(!1,!0),ie.length&&Qe.current===Re&&(A("remote"),Ae(ie.map(U=>U+" \xB7 "+B[U].error).join(" | ")))}finally{je.current===Q&&(je.current=void 0,Ve.current&&(He(!1),ot(void 0)))}}let j=(0,_.useCallback)(()=>{je.current?.abort(),je.current=void 0,He(!1),ot(void 0),Nt(!1)},[]),te=(0,_.useCallback)($=>{if(pt.current)return pt.current;let Q=new AbortController;Tt.current=Q,ne(!0);let B=$??[...new Set([...i.watchedLists,...e?[e]:[]])],ie=ce("sync.run",{lists:B},Q.signal).then(U=>{if(Q.signal.aborted)return;fe(U.errors.join(" \xB7 "));let me=B.filter(Fe=>U.errors.some(vt=>vt.startsWith(Fe+":")));xe(U.errors.length===0?[]:me.length>0?me:B),P(U.status),x(Fe=>{let vt={...Fe};for(let jt of B){delete vt[jt];let qt=U.errors.find(en=>en.startsWith(jt+":"));qt&&(vt[jt]=qt)}return vt}),dt(U.status.lastSyncAt),Ee(U.status.pendingNew);let _e=JSON.parse(Qe.current)[3]==="favorite";return U.fetched&&(!Je.current.length||_e)&&!nt.current&&R(Fe=>Fe+1),U}).catch(U=>{Q.signal.aborted||(fe(r(U)),xe(B))}).finally(()=>{Tt.current===Q&&(pt.current=void 0,Tt.current=void 0,Ve.current&&ne(!1))});return pt.current=ie,ie},[e,i.watchedLists,r]);(0,_.useEffect)(()=>{let $=!1;async function Q(){pt.current&&await pt.current,$||await te()}Q();let B=setInterval(()=>{document.hidden||te()},i.syncIntervalMinutes*6e4);return()=>{$=!0,clearInterval(B)}},[te,i.syncIntervalMinutes]),(0,_.useEffect)(()=>(Ve.current=!0,()=>{Ve.current=!1,Tt.current?.abort(),je.current?.abort(),nt.current?.abort()}),[]);let de=(0,_.useRef)(Promise.resolve()),Ce=(0,_.useCallback)(($,Q)=>(de.current=de.current.then(async()=>{let B=await ce("flags.set",{id:$,kind:"favorite",value:Q});if(Ve.current){I(B.flags);for(let ie of ae.current.keys()){let[,U,,me]=JSON.parse(ie);(me==="favorite"||/is:(?:starred|favorite)/.test(U))&&ae.current.delete(ie)}/favorite|is:starred/.test(Qe.current)&&R(ie=>ie+1)}}).catch(B=>{Ve.current&&(A("flag"),he.current=()=>{Ce($,Q)},Ae(r(B)))}),de.current),[r]),Ye=(0,_.useCallback)(($,Q=!0)=>{let B=(Array.isArray($)?$:[$]).filter(ie=>ie.trim()!=="");return B.length===0?Promise.resolve():(I(ie=>{let U={...ie.read??{}},me=Date.now();for(let _e of B){let Fe=_e.toLowerCase();Q?U[Fe]=me:delete U[Fe]}return{...ie,read:U}}),ce("flags.set",{ids:B,kind:"read",value:Q}).then(ie=>{if(!Ve.current)return;I(ie.flags);let[,U,,me]=JSON.parse(Qe.current);if(me!=="unread"&&/is:(?:unread|read)\b/i.test(U)){for(let _e of ae.current.keys()){let[,Fe,,vt]=JSON.parse(_e);vt!=="unread"&&/is:(?:unread|read)\b/i.test(Fe)&&ae.current.delete(_e)}R(_e=>_e+1)}}).catch(ie=>{Ve.current&&Ae(r(ie))}))},[r]),mt=(0,_.useCallback)(async()=>{try{let[$,Q,B,ie]=JSON.parse(Qe.current),U=await ce("read.markAll",{...$?{list:$}:{},query:Q??"",mode:B,readFilter:ie});if(!Ve.current)return;I(U.flags);for(let me of ae.current.keys()){let[,_e,,Fe]=JSON.parse(me);(Fe==="unread"||/is:(?:unread|read)\b/i.test(_e))&&ae.current.delete(me)}(ie==="unread"||/is:(?:unread|read)\b/i.test(Q??""))&&R(me=>me+1)}catch($){Ve.current&&Ae(r($))}},[r]),Et=(0,_.useCallback)(($,Q)=>{let B=(Array.isArray($)?$:[$]).filter(ie=>ie.trim()!=="");return B.length===0?Promise.resolve():(I(ie=>{let U={...ie.watch??{}},me=Date.now();for(let _e of B){let Fe=_e.toLowerCase();Q?U[Fe]=me:delete U[Fe]}return{...ie,watch:U}}),ce("flags.set",{ids:B,kind:"watch",value:Q}).then(ie=>{if(!Ve.current)return;I(ie.flags);let[,,,U]=JSON.parse(Qe.current);if(U==="watch"){for(let me of ae.current.keys()){let[,,,_e]=JSON.parse(me);_e==="watch"&&ae.current.delete(me)}R(me=>me+1)}}).catch(ie=>{Ve.current&&Ae(r(ie))}))},[r]),D=(0,_.useCallback)($=>{ae.current.clear(),H([]),Ee($.pendingNew),P($),R(Q=>Q+1)},[]);async function oe($=!1){if(nt.current||Oe.current||je.current||Qe.current!==Re)return!1;let Q=new AbortController;nt.current=Q;try{let B=be;if($&&!B){let ie=await te(e?[e]:void 0);if(!ie||Q.signal.aborted||Qe.current!==Re||(B=ie.status.pendingNew,!B&&!ie.ok))return!1}return B&&await ce("sync.applyNew",{},Q.signal),Q.signal.aborted||Qe.current!==Re?!1:!!await ft(!1,!0)}catch(B){return!Q.signal.aborted&&Qe.current===Re&&(A("new"),Ae(r(B))),!1}finally{nt.current===Q&&(nt.current=void 0)}}function Le($){$.hideBots!==i.hideBots&&ae.current.clear(),a($)}return{settings:i,bookmark:K,diffMode:N,setDiffMode:p,views:f,setViews:C,status:M,scopeErrors:Y,remoteState:z,remoteLists:Lt,applyQuery:Ot,retry:()=>g==="remote"?d(!0):g==="new"?oe():g==="flag"?he.current?.():ft(g==="older"),applySettings:Le,scope:e,setScope:n,filter:l,setFilter:o,query:c,draft:m,setDraft:h,mode:u,setMode:k,compact:b,setCompact:w,flags:T,favorite:Ce,markRead:Ye,markAllRead:mt,watch:Et,cacheCleared:D,rows:L,loadedKey:it,selected:G,setSelected:V,load:ft,more:ee,busy:Z,error:bt,syncError:Ke,failedLists:ge,sync:te,syncing:q,lastSync:we,pending:be,showNew:oe,searchArchive:d,cancelSearch:j,searching:at,searchingList:$t,remoteDone:$e,searchHistory:ke,listKey:Re}}var Te=require("react");var y=require("react/jsx-runtime");function Un({boot:t,knownLists:r=t.knownLists,box:i,t:a,close:e}){let[n,l]=(0,Te.useState)(i.settings),[o,c]=(0,Te.useState)("archives"),[s,m]=(0,Te.useState)(""),[h,u]=(0,Te.useState)(""),k=r.filter(g=>!n.watchedLists.includes(g)&&g.toLowerCase().includes(s.trim().toLowerCase())),[b,w]=(0,Te.useState)(""),[T,I]=(0,Te.useState)(!1),[L,H]=(0,Te.useState)(""),[K,G]=(0,Te.useState)(!1),[V,N]=(0,Te.useState)(),[p,f]=(0,Te.useState)(),[C,M]=(0,Te.useState)();(0,Te.useEffect)(()=>{if(o!=="reading")return;let g=new AbortController;return ce("models.list",{},g.signal).then(A=>{g.signal.aborted||N(A)}).catch(A=>{g.signal.aborted||w(pe(A,a))}),()=>g.abort()},[o]),(0,Te.useEffect)(()=>{if(o!=="storage")return;let g=new AbortController;return ce("cache.stats",{},g.signal).then(A=>{g.signal.aborted||f(A)}).catch(A=>{g.signal.aborted||w(pe(A,a))}),()=>g.abort()},[o]);let P=(g,A)=>l(he=>({...he,[g]:A}));function Y(g){let A=g.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(A)){w(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(A)){if(n.watchedLists.length>=20){w(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}P("watchedLists",[...n.watchedLists,A])}m(""),u(""),w("")}async function x(){I(!0),w("");try{let g=await ce("settings.update",{settings:n});i.applySettings(g.settings),e()}catch(g){w(pe(g,a))}finally{I(!1)}}async function z(g){G(!0),H("");try{let A=await ce("providers.probe",{providerId:g,config:n});H(A.probe.message)}catch(A){H(pe(A,a))}finally{G(!1)}}async function X(g){let A=g==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):g==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(A)){M(g),w("");try{let he=await ce("cache.clear",{scope:g});f(he.cache),g!=="ai"&&i.cacheCleared(he.sync)}catch(he){w(pe(he,a))}finally{M(void 0)}}}return(0,y.jsxs)(Kt,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:a("\u5173\u95ED","Close"),close:e,children:[(0,y.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([g,A])=>(0,y.jsx)("button",{"aria-pressed":o===g,onClick:()=>c(g),children:A},g))}),(0,y.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("div",{className:"kp-archive-picker",children:[(0,y.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,y.jsx)("input",{value:s,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:g=>{m(g.target.value),u("")},onKeyDown:g=>{g.key==="Enter"&&!g.nativeEvent.isComposing&&s.trim()&&(g.preventDefault(),Y(s))}})]}),(0,y.jsxs)("div",{className:"kp-input-pair",children:[(0,y.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:g=>u(g.target.value),children:[(0,y.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(g=>(0,y.jsx)("option",{value:g,children:g},g))]}),(0,y.jsx)("button",{onClick:()=>Y(h||s),disabled:!h&&!s.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,y.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,y.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(g=>(0,y.jsxs)("li",{children:[(0,y.jsx)(F,{name:"inbox"}),(0,y.jsx)("span",{children:g}),(0,y.jsx)("button",{"data-tooltip":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+g,"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+g,onClick:()=>P("watchedLists",n.watchedLists.filter(A=>A!==g)),children:(0,y.jsx)(F,{name:"close",size:14})})]},g))}),(0,y.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,y.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:g=>P("syncIntervalMinutes",Number(g.target.value))})]})]}),o==="reading"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,y.jsxs)("select",{value:n.locale,onChange:g=>P("locale",g.target.value),children:[(0,y.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,y.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,y.jsx)("option",{value:"en",children:"English"})]})]}),(0,y.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,y.jsxs)("select",{value:n.aiLanguage,onChange:g=>P("aiLanguage",g.target.value),children:[(0,y.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,y.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,y.jsx)("option",{value:"en",children:"English"})]})]}),(0,y.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,y.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:g=>{let[A,he]=JSON.parse(g.target.value);l(ae=>({...ae,aiProvider:A,aiModel:he}))},children:[(0,y.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(V?.defaultSelection?" \xB7 "+V.defaultSelection.model:"")}),n.aiModel&&!V?.models.some(g=>g.provider===n.aiProvider&&g.id===n.aiModel)&&(0,y.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),V?.models.map(g=>(0,y.jsxs)("option",{value:JSON.stringify([g.provider,g.id]),children:[g.providerName," \xB7 ",g.name]},g.provider+"/"+g.id))]})]}),(0,y.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,y.jsxs)("select",{value:n.aiReasoningEffort,onChange:g=>P("aiReasoningEffort",g.target.value),children:[(0,y.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,y.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,y.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,y.jsxs)("label",{className:"kp-check",children:[(0,y.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:g=>P("hideBots",g.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,y.jsxs)("label",{className:"kp-check",children:[(0,y.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:g=>P("loadRemoteImages",g.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(g=>{let A=i.status.cursors[g];return(0,y.jsxs)("li",{children:[(0,y.jsx)("b",{children:g})," ",(0,y.jsx)("span",{children:A?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,y.jsx)("small",{children:i.scopeErrors[g]||(A?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(A.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},g)})}),(0,y.jsxs)("details",{children:[(0,y.jsx)(Ge,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,y.jsxs)("div",{className:"kp-form",children:[(0,y.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,y.jsxs)("select",{value:n.primarySource,onChange:g=>P("primarySource",g.target.value),children:[(0,y.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,y.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,y.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,y.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,y.jsxs)("select",{value:n.fallbackSource,onChange:g=>P("fallbackSource",g.target.value),children:[(0,y.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,y.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,y.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,y.jsxs)("label",{children:["HTTP URL",(0,y.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:g=>P("http",{...n.http,baseUrl:g.target.value})})]}),(0,y.jsxs)("label",{children:["NNTP",(0,y.jsx)("input",{value:n.nntp.host,onChange:g=>P("nntp",{...n.nntp,host:g.target.value})})]}),(0,y.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,y.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:g=>P("nntp",{...n.nntp,port:Number(g.target.value)})})]}),(0,y.jsxs)("label",{className:"kp-check",children:[(0,y.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:g=>P("nntp",{...n.nntp,tls:g.target.checked})}),"TLS"]}),(0,y.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(g=>(0,y.jsxs)("button",{disabled:K,onClick:()=>z("lore-"+g),children:[a("\u6D4B\u8BD5 ","Test "),g.toUpperCase()]},g))}),L&&(0,y.jsx)("p",{role:"status",children:L})]})]})]}),o==="storage"&&(0,y.jsx)(y.Fragment,{children:p?(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{className:"kp-cache-dir",title:p.dataDir,children:p.dataDir}),(0,y.jsxs)("dl",{className:"kp-cache-stats",children:[(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,y.jsx)("dd",{children:p.mailCount})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,y.jsxs)("dd",{children:[p.rawCount," \xB7 ",_t(p.rawBytes)]})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,y.jsx)("dd",{children:_t(p.parsedBytes)})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,y.jsxs)("dd",{children:[p.aiCount," \xB7 ",_t(p.aiBytes)]})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,y.jsx)("dd",{children:p.favorites})]}),(0,y.jsxs)("div",{children:[(0,y.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,y.jsx)("dd",{children:_t(p.totalBytes)})]})]}),(0,y.jsxs)("div",{className:"kp-cache-actions",children:[(0,y.jsx)("button",{type:"button",disabled:!!C,onClick:()=>{X("ai")},children:C==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,y.jsx)("button",{type:"button",disabled:!!C,onClick:()=>{X("mails")},children:C==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,y.jsx)("button",{type:"button",className:"kp-danger",disabled:!!C,onClick:()=>{X("all")},children:C==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,y.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,y.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),b&&(0,y.jsx)("p",{className:"kp-notice",role:"alert",children:b}),(0,y.jsxs)("footer",{children:[(0,y.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,y.jsx)("button",{className:"kp-primary",onClick:x,disabled:T||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Kn({box:t,t:r,close:i}){let a=Gt(t.draft),[e,n]=(0,Te.useState)(a.text),[l,o]=(0,Te.useState)(a.author),[c,s]=(0,Te.useState)(a.type),[m,h]=(0,Te.useState)(a.since),[u,k]=(0,Te.useState)(t.scope),[b,w]=(0,Te.useState)(t.filter),[T,I]=(0,Te.useState)(t.mode),{views:L,setViews:H}=t,[K,G]=(0,Te.useState)(""),[V,N]=(0,Te.useState)(""),p=ln({text:e,author:l,type:c,since:m});function f(){t.setMode(T),t.applyQuery(p),t.setScope(u),t.setFilter(b),i()}async function C(){try{let M=await ce("views.save",{name:K,query:p||"since:1970-01-01",mode:T,scope:u,readFilter:b});Ie("view/"+M.view.id,{scope:u,readFilter:b,query:p}),H(Zt(M.views)),G("")}catch(M){N(pe(M,r))}}return(0,y.jsxs)(Kt,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:i,children:[(0,y.jsxs)("div",{className:"kp-form",children:[(0,y.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,y.jsxs)("select",{value:T,onChange:M=>I(M.target.value),children:[(0,y.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,y.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,y.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,y.jsxs)("details",{open:!!e,children:[(0,y.jsx)(Ge,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,y.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,y.jsx)("input",{value:e,onChange:M=>n(M.target.value)})]})]}),(0,y.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,y.jsx)("input",{value:l,onChange:M=>o(M.target.value)})]}),(0,y.jsxs)("div",{className:"kp-two",children:[(0,y.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,y.jsxs)("select",{value:c,onChange:M=>s(M.target.value),children:[(0,y.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,y.jsx)("option",{value:"patch",children:"Patch"}),(0,y.jsx)("option",{value:"rfc",children:"RFC"}),(0,y.jsx)("option",{value:"pull",children:"Pull request"}),(0,y.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,y.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,y.jsxs)("select",{value:m,onChange:M=>h(M.target.value),children:[(0,y.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(M=>(0,y.jsx)("option",{value:M+"d",children:r("\u8FC7\u53BB "+M+" \u5929","Last "+M+" days")},M))]})]})]}),(0,y.jsxs)("details",{children:[(0,y.jsxs)(Ge,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",L.length]}),!L.length&&(0,y.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,y.jsx)("ul",{className:"kp-subscriptions",children:L.map(M=>(0,y.jsxs)("li",{children:[(0,y.jsx)("button",{onClick:()=>{let P=Gt(M.query);n(P.text),o(P.author),s(P.type),h(P.since),k(M.scope??""),w(M.readFilter??"all"),M.mode&&I(M.mode)},children:M.name}),(0,y.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+M.name,onClick:async()=>{try{let P=await ce("views.remove",{id:M.id});H(Zt(P.views)),Ie("view/"+M.id,{})}catch(P){N(pe(P,r))}},children:(0,y.jsx)(F,{name:"trash",size:14})})]},M.id))}),(0,y.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,y.jsxs)("span",{className:"kp-input-pair",children:[(0,y.jsx)("input",{value:K,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:M=>G(M.target.value)}),(0,y.jsx)("button",{onClick:C,disabled:!K.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),V&&(0,y.jsx)("p",{className:"kp-notice",children:V})]}),(0,y.jsxs)("footer",{children:[(0,y.jsx)("button",{onClick:()=>{n(""),o(""),s(""),h(""),I("topic"),k(""),w("all")},children:r("\u91CD\u7F6E","Reset")}),(0,y.jsx)("button",{className:"kp-primary",onClick:f,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var rt=require("react");function vn(t,r=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-t*864e5),to:r}}var Vr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Wt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!Vr.has(r)&&!/^v?\d+$/.test(r)))]}function Qn(t,r){let i=new Set(Wt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),a=r.flatMap(Wt).filter(n=>i.has(n)),e=(t.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Wt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Wt(t.baseSubject)])].slice(0,7)}function Yn(t,r,i,a,e,n){let{from:l,to:o}=vn(a,e),c=t.id.toLowerCase(),s=new Set([c,...(t.references||[]).map(k=>k.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),m=new Set(t.files||[]),h=new Set(Wt(t.baseSubject)),u=new Map;for(let k of r){let b=k.id.toLowerCase();if(!b||b===c||!Number.isFinite(k.date)||k.date<l||k.date>o)continue;let w=new Set(Wt(k.baseSubject+" "+(k.excerpt||""))),T=[...h].filter(G=>w.has(G)).length,I=n.filter(G=>w.has(G)),L=i.get(b);if(!L&&[...k.references||[],k.inReplyTo||"",k.id].some(G=>s.has(G.toLowerCase()))&&(L="thread"),!L&&t.seriesKey&&t.seriesKey===k.seriesKey&&(L="series"),!L&&k.files?.some(G=>m.has(G))&&(L="files"),!L&&h.size&&t.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(L="subject"),!L&&(T>=2||I.some(G=>/[_\d]/.test(G))&&(T||I.length>=2))&&(L="terms"),!L)continue;let H={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[L]+Math.min(T,8),K=u.get(b);(!K||K.score<H||K.score===H&&!K.source.mail.excerpt&&k.excerpt)&&u.set(b,{source:{mail:k,reason:L},score:H})}return[...u.values()].sort((k,b)=>b.score-k.score||b.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(b.source.mail.id)).map(k=>k.source)}var Me=require("react");function wt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Bt(t){let r;try{r=new URL(t)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let i=r.pathname.split("/").filter(Boolean);if(i.length<2)return;i.shift(),i[i.length-1]?.toLowerCase()==="raw"&&i.pop();let a="";try{a=decodeURIComponent(i.join("/"))}catch{return}let e=a.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(e==="")return;let n=/^#([pl])(\d+)/i.exec(r.hash);return{id:e,...n?{anchor:{kind:n[1].toUpperCase(),value:Number(n[2])}}:{}}}function _r(t){let r=t.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function Ur(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function Gn(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function It(t,r="",i={}){let a=[],e=t,n=0,l,o=s=>{s!==""&&(a.push(s),s.trim()!==""&&(l=void 0))},c=()=>{let s=a[a.length-1];if(typeof s!="string")return;let m=s.replace(/\s+$/,"");m===""?a.pop():a[a.length-1]=m};for(;e.length>0;){let s=/`([^`]+)`/.exec(e),m=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(e),h=/\*\*([^*]+)\*\*/.exec(e),u=/(?:^|[^*])\*([^*\n]+)\*/.exec(e),k=[];if(s&&k.push({start:s.index,len:s[0].length,type:"code",match:s}),m&&k.push({start:m.index,len:m[0].length,type:"link",match:m}),h&&k.push({start:h.index,len:h[0].length,type:"bold",match:h}),u){let T=u[0].startsWith("*")?u.index:u.index+1,I=u[0].replace(/^[^*]/,"");k.push({start:T,len:I.length,type:"italic",match:{...u,0:I}})}if(k.length===0){o(e);break}k.sort((T,I)=>T.start-I.start||T.len-I.len);let b=k[0];o(e.slice(0,b.start));let w=`${r}-${n++}`;if(b.type==="code")a.push((0,Me.createElement)("code",{key:w},b.match[1])),l=void 0;else if(b.type==="link"){let T=_r(b.match[2]);if(T!==void 0){let I=i.enabled?Bt(T):void 0;I&&Ur(b.match[1])?l!==T&&(c(),a.push((0,Me.createElement)("a",{key:w,href:T,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":i.title?.(I)??Gn(I),"aria-label":i.title?.(I)??T},Gn(I))),l=T):(a.push((0,Me.createElement)("a",{key:w,href:T,target:"_blank",rel:"noopener noreferrer nofollow"},...It(b.match[1],w,i))),l=void 0)}else a.push(b.match[1])}else b.type==="bold"?(a.push((0,Me.createElement)("strong",{key:w},...It(b.match[1],w,i))),l=void 0):b.type==="italic"&&(a.push((0,Me.createElement)("em",{key:w},...It(b.match[1],w,i))),l=void 0);e=e.slice(b.start+b.len)}return a}function yn(t,r={}){let i=t.replace(/\r\n?/g,`
`).split(`
`),a=[],e=0,n=0;for(;e<i.length;){let l=i[e];if(l.trim()===""){e+=1;continue}let o=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(o!==null){let h=[];for(e+=1;e<i.length&&!/^```\s*$/.test(i[e].trim());)h.push(i[e]),e+=1;e<i.length&&(e+=1),a.push((0,Me.createElement)("pre",{key:`code-${n++}`},(0,Me.createElement)("code",{className:o[1]?`language-${o[1]}`:void 0},h.join(`
`))));continue}let c=/^(#{1,6})\s+(.*)$/.exec(l);if(c!==null){a.push((0,Me.createElement)(`h${c[1].length}`,{key:`h-${n++}`},...It(c[2],`h${n}`,r))),e+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){a.push((0,Me.createElement)("hr",{key:`hr-${n++}`})),e+=1;continue}if(/^>\s?/.test(l)){let h=[];for(;e<i.length&&/^>\s?/.test(i[e]);)h.push(i[e].replace(/^>\s?/,"")),e+=1;a.push((0,Me.createElement)("blockquote",{key:`q-${n++}`},...yn(h.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let h=/^\s*\d+[.)]\s+/.test(l),u=[];for(;e<i.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);){let k=i[e].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),b=`li-${n++}`,w=[];for(e+=1;e<i.length&&/^\s{2,}/.test(i[e])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);)w.push(i[e].replace(/^\s{2,}/,"")),e+=1;u.push((0,Me.createElement)("li",{key:b},...It(k,b,r),...w.length>0?[(0,Me.createElement)(Me.Fragment,{key:`${b}-n`},...yn(w.join(`
`),r))]:[]))}a.push((0,Me.createElement)(h?"ol":"ul",{key:`list-${n++}`},...u));continue}if(/^\s*\|.*\|\s*$/.test(l)&&e+1<i.length&&/^\s*\|[\s:|-]+\|\s*$/.test(i[e+1])){let h=l.trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());e+=2;let u=[];for(;e<i.length&&/^\s*\|.*\|\s*$/.test(i[e]);){let k=i[e].trim().replace(/^\||\|$/g,"").split("|").map(b=>b.trim());u.push((0,Me.createElement)("tr",{key:`tr-${n++}`},...k.map((b,w)=>(0,Me.createElement)("td",{key:w},...It(b,`td-${n}-${w}`,r))))),e+=1}a.push((0,Me.createElement)("table",{key:`table-${n++}`},(0,Me.createElement)("thead",null,(0,Me.createElement)("tr",null,...h.map((k,b)=>(0,Me.createElement)("th",{key:b},...It(k,`th-${b}`,r))))),(0,Me.createElement)("tbody",null,...u)));continue}let s=[];for(;e<i.length&&i[e].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(i[e]);)s.push(i[e]),e+=1;s.length||s.push(i[e++]);let m=`p-${n++}`;a.push((0,Me.createElement)("p",{key:m},...It(s.join(`
`),m,r)))}return a}function dn({text:t,className:r="",citations:i=!1,citationTitle:a}){return t?(0,Me.createElement)("div",{className:`lr-md ${r}`.trim()},...yn(t,{enabled:i,title:a})):null}var De=require("react/jsx-runtime"),Zn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Jn({data:t,lists:r,language:i,locale:a,budget:e,t:n,open:l}){let[o,c]=(0,rt.useState)(()=>String(Ue("timeline-days",7))),[s,m]=(0,rt.useState)(!1),[h,u]=(0,rt.useState)(""),[k,b]=(0,rt.useState)(""),[w,T]=(0,rt.useState)([]),[I,L]=(0,rt.useState)(0),[H,K]=(0,rt.useState)([]),[G,V]=(0,rt.useState)(""),[N,p]=(0,rt.useState)(""),f=(0,rt.useRef)();(0,rt.useEffect)(()=>()=>f.current?.abort(),[]);let C=Number(o),M=Number.isSafeInteger(C)&&C>=1;async function P(){if(!M||f.current)return;let x=new AbortController;f.current=x;let z=Date.now(),X=vn(C,z),g=t.mail??t.summary,A=[...new Set([g.list,...r].filter(Boolean))],he=new Map,ae=[];function Je(Z,re){for(let ee of Z)he.set(ee.id.toLowerCase(),re),ae.push(ee)}function Se(Z){x.signal.aborted||T(re=>[...re,Z])}function Pe(){x.signal.throwIfAborted()}async function R(Z,re){let ee="";if(await Ft(Z,{onDelta:ze=>{x.signal.aborted||re(ze)},onError:ze=>{ee=ze.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},x.signal),Pe(),ee)throw Error(ee)}Ie("timeline-days",C),m(!0),u(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),V(""),K([]),L(0),T([]),b(""),p(Mt(X.from,a)+" \u2014 "+Mt(X.to,a));try{Je(t.thread?.flat.map(q=>q.summary)??[],"thread"),Je(t.seriesParts??[],"series");for(let q of t.revisions?.items??[])he.set(q.id.toLowerCase(),"revision"),ae.push({...g,id:q.id,date:q.date,subject:q.subject,baseSubject:q.subject,fromName:q.author,excerpt:void 0,files:void 0});let Z="";try{await R({mailId:g.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},q=>{Z+=q})}catch{Pe(),Se(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let re=[];try{let q=JSON.parse(Z.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(q)&&(re=q.filter(ne=>typeof ne=="string"))}catch{}let ee=Qn(g,re),ze="since:"+new Date(X.from).toISOString().slice(0,10),it=ee.map(q=>"subject:"+q),kt=[...it,...(g.files||[]).slice(0,3).map(q=>'path:"'+q.replace(/["()]/g," ")+'"')],bt=q=>q.map(ne=>"("+ze+" "+ne+")").join(" OR ");if(u(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),kt.length)try{let q;for(let ne=0;ne<3;ne++){let be=await ce("list.query",{mode:"mail",limit:200,query:bt(kt),cursor:q,includeNew:!0,loadOlder:!1},x.signal);Pe();for(let Ee of be.items)Ee.kind==="mail"&&ae.push(Ee.summary);if(be.items.length<200||!be.nextCursor||q===be.nextCursor)break;q=be.nextCursor}}catch(q){Pe(),Se(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+pe(q,n))}try{let q=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await ce("thread.load",{id:g.id,fetchRemote:!0},x.signal);Pe(),Je(q.thread?.flat.map(ne=>ne.summary)??[],"thread"),q.error&&Se(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+q.error)}catch(q){Pe(),Se(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+pe(q,n))}if(it.length)for(let q of A){u(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+q+"\u2026");try{let ne=0;for(let be=0;be<2;be++){let Ee=await ce("search.remote",{lists:[q],query:bt(it),limit:100,offset:ne},x.signal);if(Pe(),ae.push(...Ee.items.map(we=>we.summary)),Ee.error){Se(q+" \xB7 "+Ee.error);break}if(Ee.nextOffset===void 0||Ee.nextOffset<=ne)break;be===1&&Se(q+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ne=Ee.nextOffset}}catch(ne){Pe(),Se(q+" \xB7 "+pe(ne,n))}}Pe();let Ae=Yn(g,ae,he,C,z,ee);L(Ae.length);for(let q of Ae.filter(ne=>!ne.mail.excerpt?.trim()).slice(0,4))try{let ne=await lt({id:q.mail.id,fetch:!0},x.signal);if(Pe(),ne.mail){let be=ne.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(Ee=>!/^>|^Signed-off-by:|^-- $/.test(Ee)).join(" ").trim();q.mail={...q.mail,excerpt:be.slice(0,350)}}}catch{Pe()}let Ke=Math.min(19e3,Math.floor((e||24e3)*.24)),fe=0,ge=[],xe=q=>JSON.stringify({date:new Date(q.mail.date).toISOString(),id:q.mail.id,from:q.mail.fromName,subject:q.mail.subject,relation:q.reason,excerpt:(q.mail.excerpt||"").slice(0,350)});for(let q of Ae){let ne=xe(q).length+1;if(!(ne+fe>Ke)&&(ge.push(q),fe+=ne,ge.length===16))break}if(ge.sort((q,ne)=>q.mail.date-ne.mail.date||q.mail.id.localeCompare(ne.mail.id)),K(ge),!ge.length){u(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await R({mailId:g.id,action:"custom",scope:"selection",language:i,selectionText:ge.map(xe).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(X.from).toISOString()+" to "+new Date(z).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},q=>V(ne=>ne+q)),u("")}catch(Z){x.signal.aborted||(b(pe(Z,n)),u(""))}finally{f.current===x&&(f.current=void 0,x.signal.aborted||m(!1))}}function Y(){f.current?.abort(),f.current=void 0,m(!1),u(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,De.jsxs)("section",{className:"kp-timeline",children:[(0,De.jsxs)("form",{className:"kp-tools",onSubmit:x=>{x.preventDefault(),P()},children:[(0,De.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,De.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:x=>c(x.target.value)})," ",n("\u5929","days")]}),(0,De.jsxs)("button",{type:"submit",disabled:s||!M,children:[(0,De.jsx)(F,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,De.jsx)("button",{type:"button",onClick:Y,children:n("\u505C\u6B62","Stop")})]}),(0,De.jsx)("small",{children:N||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,De.jsx)("p",{role:"status",children:h}),k&&(0,De.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!w.length&&(0,De.jsxs)("details",{children:[(0,De.jsxs)(Ge,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",w.length,")"]}),w.map((x,z)=>(0,De.jsx)("p",{children:x},z))]}),G&&(0,De.jsx)("div",{onClick:x=>{let z=x.target.closest("a");if(!z)return;let X=Bt(z.href);if(!X)return;let g=wt(X.id),A=H.find(he=>wt(he.mail.id)===g);A&&(x.preventDefault(),l(A.mail.id,A.mail.subject))},children:(0,De.jsx)(dn,{text:G,citations:!0,citationTitle:()=>n("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!H.length&&(0,De.jsxs)("div",{className:"kp-related",children:[(0,De.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",H.length," / ",I]}),H.map(({mail:x,reason:z})=>(0,De.jsxs)("button",{onClick:()=>l(x.id,x.baseSubject),children:[(0,De.jsx)("time",{children:Mt(x.date,a)}),(0,De.jsx)("span",{children:x.baseSubject}),(0,De.jsx)("small",{children:n(Zn[z][0],Zn[z][1])})]},x.id))]})]})}var ue=require("react");function Dt(t){let r=t.bodyText.replace(/\r\n?/g,`
`),a=(t.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),e=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let l=a[n];if(/^--\s*$/.test(l)){e.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(l)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(o="code");let c=n++;for(;n<a.length&&a[n].trim();){let s=a[n];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;n++}e.push({kind:o,text:a.slice(c,n).join(`
`)})}return e}var ct=require("react");var Qr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Yr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Gr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function xn(t,r=!0){let i=t.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||r&&i.startsWith("mailto:"))}function Xn(t,r){let i=0,a=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),l=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(n.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let m=c,h=m.tagName.toLowerCase();if(Yr.has(h))return;if(h==="img"){a+=1;let b=m.getAttribute("src")??"",w=m.getAttribute("alt")??"",T=/^https?:\/\//i.test(b.trim());if(!r.allowRemoteImages||!xn(b,!1)||!T){i+=1;let L=n.createElement("span");L.setAttribute("class","lr-img-blocked"),L.textContent=r.blockedLabel(w),s.appendChild(L);return}let I=n.createElement("img");I.setAttribute("src",b.trim()),I.setAttribute("alt",w.slice(0,200)),I.setAttribute("loading","lazy"),I.setAttribute("referrerpolicy","no-referrer"),s.appendChild(I);return}if(!Qr.has(h)){for(let b of Array.from(m.childNodes))l(b,s);return}let u=n.createElement(h),k=Gr[h];if(k!==void 0)for(let b of Array.from(m.attributes)){let w=b.name.toLowerCase();if(!w.startsWith("on")&&k.has(w)){if(w==="href"||w==="src"){h==="a"&&xn(b.value,!0)&&u.setAttribute("href",b.value.trim()),h==="img"&&xn(b.value,!1)&&u.setAttribute("src",b.value.trim());continue}if(w==="colspan"||w==="rowspan"||w==="span"||w==="start"){let T=Number(b.value);Number.isFinite(T)&&T>=1&&T<=100&&u.setAttribute(w,String(Math.floor(T)));continue}u.setAttribute(w,b.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let b of Array.from(m.childNodes))l(b,u);s.appendChild(u)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))l(c,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var O=require("react/jsx-runtime");function Jt(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,i)=>{if(!/^https?:\/\//.test(r))return r;let a=r.replace(/[.,;]+$/,"");return(0,O.jsxs)("span",{children:[(0,O.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),r.slice(a.length)]},i)})}function Zr({text:t}){let r=new Map,i,a;return(0,O.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((e,n)=>{let l=e.match(/^(?:> ?)+/)?.[0]||"",o=l.split(">").length-1,c=e.slice(l.length);for(let u of r.keys())u>o&&r.delete(u);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(c)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(a=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=r.get(o);m&&c.trim().startsWith(m)?r.delete(o):!m&&s&&r.set(o,s);let h=!!(m||s)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,O.jsxs)(ct.Fragment,{children:[n>0&&`
`,l,h?(0,O.jsx)("span",{translate:"no",children:Jt(c)}):c.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,O.jsx)("code",{children:u},k):(0,O.jsx)(ct.Fragment,{children:Jt(u)},k))]},n)})})}function er({mail:t,images:r,t:i,matches:a}){let e=(0,ct.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?Xn(t.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,r,i]);return e?(0,O.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,O.jsx)("div",{className:"kp-prose",children:Dt(t).map((n,l)=>{let o=Jt(n.text);return n.kind==="quote"||n.kind==="signature"?(0,O.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,O.jsx)(Ge,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,O.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:a?.map((c,s)=>c.index===l&&(0,O.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,O.jsx)(F,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),n.kind==="quote"?(0,O.jsx)(Zr,{text:n.text}):(0,O.jsx)("pre",{children:o})]},l):n.kind==="code"?(0,O.jsx)("pre",{"data-paragraph":l,children:o},l):n.kind==="list"?(0,O.jsx)("ul",{"data-paragraph":l,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,O.jsx)("li",{children:Jt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},l):n.kind==="changelog"?(0,O.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:o},l):(0,O.jsx)("p",{"data-paragraph":l,children:Jt(n.text.replace(/\n/g," "))},l)})})}function tr({mail:t,parts:r,select:i,showFile:a,t:e}){let[n,l]=(0,ct.useState)(!1),[o,c]=(0,ct.useState)(!1),[s,m]=(0,ct.useState)(),[h,u]=(0,ct.useState)(!1),[k,b]=(0,ct.useState)(""),w=r.findIndex(p=>p.id===t.id),T=t.patch.files,I=Math.max(1,...T.map(p=>p.additions+p.deletions));(0,ct.useEffect)(()=>{if(r.length<=1)return;let p=new AbortController;return u(!0),b(""),ce("series.review",{id:t.id},p.signal).then(f=>{p.signal.aborted||m(f)}).catch(f=>{p.signal.aborted||b(pe(f,e))}).finally(()=>{p.signal.aborted||u(!1)}),()=>p.abort()},[t.id,r.length,e]);async function L(){u(!0),b("");try{m(await ce("series.review",{id:t.id,fetch:!0}))}catch(p){b(pe(p,e))}finally{u(!1)}}let H=new Map((s?.parts??[]).map(p=>[p.id,p])),K=r.filter(p=>!p.isCover),G=K.length>0?K:r,V=p=>G.filter(f=>(H.get(f.id)?.[p].length??0)>0).length,N=p=>{let f=H.get(p);return f===void 0?"":[f.reviewedBy.length>0?`Reviewed-by: ${f.reviewedBy.join(", ")}`:"",f.ackedBy.length>0?`Acked-by: ${f.ackedBy.join(", ")}`:"",f.testedBy.length>0?`Tested-by: ${f.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,O.jsxs)(O.Fragment,{children:[r.length>1&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Ge,{children:[(0,O.jsx)(F,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,O.jsx)("small",{children:r.length})]}),(0,O.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,w+1)," / ",r.length,(0,O.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([p,f])=>{let C=r[w+Number(p)];return(0,O.jsx)("button",{disabled:!C,onClick:()=>i(C),children:f},p)})]}),(0,O.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",V("reviewedBy"),"/",G.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",V("ackedBy"),"/",G.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",V("testedBy"),"/",G.length]}),s.missing>0&&(0,O.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{L()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,O.jsx)("span",{role:"alert",children:k})]}):h?(0,O.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,O.jsx)("span",{role:"alert",children:k}):null}),r.map((p,f)=>(0,O.jsx)(xt,{open:n||r.length<=5||f===0||Math.abs(f-Math.max(w,1))<=1,children:(0,O.jsxs)("button",{disabled:p.id===t.id,onClick:()=>i(p),children:[(0,O.jsx)("code",{children:p.isCover?"00":String(p.patchIndex??"\u2013").padStart(2,"0")}),(0,O.jsx)("span",{children:p.baseSubject}),H.get(p.id)&&(0,O.jsxs)("span",{className:"kp-review-tags",title:N(p.id),children:[(H.get(p.id)?.reviewedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"reviewed",children:["R",H.get(p.id).reviewedBy.length]}),(H.get(p.id)?.ackedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"acked",children:["A",H.get(p.id).ackedBy.length]}),(H.get(p.id)?.testedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"tested",children:["T",H.get(p.id).testedBy.length]})]}),(0,O.jsx)(F,{name:"right",size:12})]})},p.id)),r.length>5&&(0,O.jsx)(Ut,{expanded:n,onClick:()=>l(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),T.length>0&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Ge,{children:[(0,O.jsx)(F,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,O.jsxs)("small",{children:[T.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),T.map((p,f)=>(0,O.jsx)(xt,{open:o||f<5,children:(0,O.jsxs)("button",{onClick:()=>a(p.path),children:[(0,O.jsx)("span",{className:"kp-path",children:p.path}),(0,O.jsxs)("small",{className:"kp-plus",children:["+",p.additions]}),(0,O.jsxs)("small",{className:"kp-minus",children:["\u2212",p.deletions]}),(0,O.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,O.jsx)("i",{style:{width:100*p.additions/I+"%"}}),(0,O.jsx)("b",{style:{width:100*p.deletions/I+"%"}})]})]})},p.path)),T.length>5&&(0,O.jsx)(Ut,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var Be=require("react");var Xt=class{diff(r,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let n=this.castInput(r,a),l=this.castInput(i,a),o=this.removeEmpty(this.tokenize(n,a)),c=this.removeEmpty(this.tokenize(l,a));return this.diffWithOptionsObj(o,c,a,e)}diffWithOptionsObj(r,i,a,e){var n;let l=L=>{if(L=this.postProcess(L,a),e){setTimeout(function(){e(L)},0);return}else return L},o=i.length,c=r.length,s=1,m=o+c;a.maxEditLength!=null&&(m=Math.min(m,a.maxEditLength));let h=(n=a.timeout)!==null&&n!==void 0?n:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],b=this.extractCommon(k[0],i,r,0,a);if(k[0].oldPos+1>=c&&b+1>=o)return l(this.buildValues(k[0].lastComponent,i,r));let w=-1/0,T=1/0,I=()=>{for(let L=Math.max(w,-s);L<=Math.min(T,s);L+=2){let H,K=k[L-1],G=k[L+1];K&&(k[L-1]=void 0);let V=!1;if(G){let p=G.oldPos-L;V=G&&0<=p&&p<o}let N=K&&K.oldPos+1<c;if(!V&&!N){k[L]=void 0;continue}if(!N||V&&K.oldPos<G.oldPos?H=this.addToPath(G,!0,!1,0,a):H=this.addToPath(K,!1,!0,1,a),b=this.extractCommon(H,i,r,L,a),H.oldPos+1>=c&&b+1>=o)return l(this.buildValues(H.lastComponent,i,r))||!0;k[L]=H,H.oldPos+1>=c&&(T=Math.min(T,L-1)),b+1>=o&&(w=Math.max(w,L+1))}s++};if(e)(function L(){setTimeout(function(){if(s>m||Date.now()>u)return e(void 0);I()||L()},0)})();else for(;s<=m&&Date.now()<=u;){let L=I();if(L)return L}}addToPath(r,i,a,e,n){let l=r.lastComponent;return l&&!n.oneChangePerToken&&l.added===i&&l.removed===a?{oldPos:r.oldPos+e,lastComponent:{count:l.count+1,added:i,removed:a,previousComponent:l.previousComponent}}:{oldPos:r.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:l}}}extractCommon(r,i,a,e,n){let l=i.length,o=a.length,c=r.oldPos,s=c-e,m=0;for(;s+1<l&&c+1<o&&this.equals(a[c+1],i[s+1],n);)s++,c++,m++,n.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return m&&!n.oneChangePerToken&&(r.lastComponent={count:m,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=c,s}equals(r,i,a){return a.comparator?a.comparator(r,i):r===i||!!a.ignoreCase&&r.toLowerCase()===i.toLowerCase()}removeEmpty(r){let i=[];for(let a=0;a<r.length;a++)r[a]&&i.push(r[a]);return i}castInput(r,i){return r}tokenize(r,i){return Array.from(r)}join(r){return r.join("")}postProcess(r,i){return r}get useLongestToken(){return!1}buildValues(r,i,a){let e=[],n;for(;r;)e.push(r),n=r.previousComponent,delete r.previousComponent,r=n;e.reverse();let l=e.length,o=0,c=0,s=0;for(;o<l;o++){let m=e[o];if(m.removed)m.value=this.join(a.slice(s,s+m.count)),s+=m.count;else{if(!m.added&&this.useLongestToken){let h=i.slice(c,c+m.count);h=h.map(function(u,k){let b=a[s+k];return b.length>u.length?b:u}),m.value=this.join(h)}else m.value=this.join(i.slice(c,c+m.count));c+=m.count,m.added||(s+=m.count)}}return e}};var wn=class extends Xt{constructor(){super(...arguments),this.tokenize=Jr}equals(r,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(r,i,a)}},nr=new wn;function Cn(t,r,i){return nr.diff(t,r,i)}function Jr(t,r){r.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let i=[],a=t.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let n=a[e];e%2&&!r.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}function Ln(t){let r=t.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function rr(t){let r=[],i=1,a=1,e=[],n=[],l=()=>{let o=Math.max(e.length,n.length);for(let c=0;c<o;c+=1){let s={};e[c]&&(s.left=e[c]),n[c]&&(s.right=n[c]),r.push(s)}e=[],n=[]};for(let o of t)if(o.removed)for(let c of Ln(o.value))e.push({no:i++,text:c});else if(o.added)for(let c of Ln(o.value))n.push({no:a++,text:c});else{l();for(let c of Ln(o.value))r.push({left:{no:i++,text:c},right:{no:a++,text:c}})}return l(),r}function ir(t){let r=0,i=0;for(let a of t)a.right&&(!a.left||a.left.text!==a.right.text)&&(r+=1),a.left&&(!a.right||a.left.text!==a.right.text)&&(i+=1);return{added:r,removed:i}}function pn(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var E=require("react/jsx-runtime");async function ar(t,r,i){let a=await lt({id:t,fetch:!0},r);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,n=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),l=n(a.seriesParts||[]);(e>1||a.summary.isCover)&&l.size<e&&(await ce("thread.load",{id:t,fetchRemote:!0},r),a=await lt({id:t,fetch:!1},r),l=n(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[t]:Array.from({length:e},(m,h)=>l.get(h+1)?.id),c=o.flatMap((m,h)=>m?[]:[h+1]);if(c.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let m of o){let h=m===t?a.mail:(await lt({id:m,fetch:!0},r)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let u of h.patch.files){if(u.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(b=>["@@ -"+b.oldStart+","+b.oldLines+" +"+b.newStart+","+b.newLines+" @@ "+b.header,...b.lines.map(w=>w.type+w.text)])];s.set(u.path,(s.get(u.path)||"")+k.join(`
`)+`
`)}}return s}function Mn({line:t,sign:r,side:i}){return(0,E.jsxs)("div",{className:"kp-rev-line","data-side":t?i:"empty",children:[(0,E.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,E.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?r:""}),(0,E.jsx)("code",{children:t?.text??""})]})}function or({row:t}){let r=pn(t),i=t.left&&t.right&&!r?"old":"both",a=t.left&&t.right&&!r?"new":"both";return(0,E.jsxs)("div",{className:"kp-rev-row",children:[(0,E.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?i:"empty",children:[t.left&&(0,E.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,E.jsx)("code",{children:t.left?.text??""})]}),(0,E.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?a:"empty",children:[t.right&&(0,E.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,E.jsx)("code",{children:t.right?.text??""})]})]})}function sr({row:t}){if(pn(t))return(0,E.jsx)(Mn,{line:t.left,sign:" ",side:"both"});let i=[];return t.left&&i.push((0,E.jsx)(Mn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&i.push((0,E.jsx)(Mn,{line:t.right,sign:"+",side:"new"},"new")),(0,E.jsx)(E.Fragment,{children:i})}function lr({compareFrom:t,mail:r,items:i,t:a,select:e,original:n}){let l=i.filter(x=>x.id!==r.id&&x.version!==r.patchVersion).sort((x,z)=>(z.version??0)-(x.version??0)),[o,c]=(0,Be.useState)(t||l[0]?.id||""),[s,m]=(0,Be.useState)(),[h,u]=(0,Be.useState)(!1),[k,b]=(0,Be.useState)(""),[w,T]=(0,Be.useState)(""),[I,L]=(0,Be.useState)("changes"),[H,K]=(0,Be.useState)(()=>Ue("rev-layout","unified")==="split"?"split":"unified"),G=(0,Be.useRef)();(0,Be.useEffect)(()=>()=>G.current?.abort(),[]),(0,Be.useEffect)(()=>{t&&l.some(x=>x.id===t)&&V()},[t]);async function V(){let x=new AbortController;G.current=x,u(!0),m(void 0),b("");try{let z=await ar(o,x.signal,a),X=await ar(r.id,x.signal,a);x.signal.aborted||(m([z,X]),T([...new Set([...z.keys(),...X.keys()])].find(g=>z.get(g)!==X.get(g))||""))}catch(z){x.signal.aborted||b(pe(z,a))}finally{x.signal.aborted||u(!1)}}let N=(0,Be.useMemo)(()=>s&&w?Cn(s[0].get(w)||"",s[1].get(w)||"",{timeout:350}):void 0,[s,w]),p=(0,Be.useMemo)(()=>N?rr(N):void 0,[N]),f=(0,Be.useMemo)(()=>ir(p??[]),[p]),C=(0,Be.useMemo)(()=>{if(!p)return[];let x=[];for(let z of p){let X=pn(z),g=x.at(-1);g&&g.same===X?g.rows.push(z):x.push({same:X,rows:[z]})}return x},[p]),M=(0,Be.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(x=>s[0].get(x)!==s[1].get(x)):[],[s]),P=Dt(r).filter(x=>x.kind==="changelog"),Y=x=>s?s[0].has(x)?s[1].has(x)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,E.jsxs)("section",{className:"kp-document",children:[(0,E.jsx)("div",{className:"kp-section-head",children:(0,E.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),P.length>0?(0,E.jsxs)("div",{className:"kp-rev-note",children:[(0,E.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),P.map((x,z)=>(0,E.jsx)("pre",{children:x.text},z)),(0,E.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,E.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,E.jsx)("div",{className:"kp-related",children:i.map(x=>(0,E.jsxs)("button",{disabled:x.id===r.id,"aria-current":x.id===r.id,onClick:()=>e(x.id,x.subject),children:[(0,E.jsxs)("code",{children:["v",x.version??"?"]}),(0,E.jsx)("span",{children:x.subject}),x.id===r.id&&(0,E.jsx)("small",{children:a("\u5F53\u524D","Current")})]},x.id))}),l.length?(0,E.jsxs)("div",{className:"kp-rev-compare",children:[(0,E.jsxs)("div",{className:"kp-tools",children:[(0,E.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:o,onChange:x=>{m(void 0),b(""),c(x.target.value)},children:l.map(x=>(0,E.jsxs)("option",{value:x.id,children:["v",x.version," \u2192 v",r.patchVersion??"?"]},x.id))}),(0,E.jsx)("button",{className:"kp-primary",disabled:h,onClick:V,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),s&&w&&(0,E.jsxs)("div",{className:"kp-rev-summary",children:[(0,E.jsxs)("span",{children:[(0,E.jsx)("b",{children:M.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,E.jsxs)("span",{className:"kp-plus",children:["+",f.added]}),(0,E.jsxs)("span",{className:"kp-minus",children:["-",f.removed]}),(0,E.jsx)("span",{className:"kp-flex"}),(0,E.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,E.jsx)("button",{type:"button","aria-pressed":H==="unified","data-tooltip":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{K("unified"),Ie("rev-layout","unified")},children:(0,E.jsx)(F,{name:"unified",size:14})}),(0,E.jsx)("button",{type:"button","aria-pressed":H==="split","data-tooltip":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{K("split"),Ie("rev-layout","split")},children:(0,E.jsx)(F,{name:"split",size:14})})]}),(0,E.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,E.jsx)("button",{type:"button","aria-pressed":I==="changes",onClick:()=>L("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,E.jsx)("button",{type:"button","aria-pressed":I==="full",onClick:()=>L("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,E.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,E.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(w?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)("div",{className:"kp-rev-files",children:[(0,E.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",M.length]}),M.map(x=>{let z=Y(x);return(0,E.jsxs)("button",{type:"button","aria-pressed":w===x,title:z?x+" \xB7 "+z:x,onClick:()=>T(x),children:[x,z&&(0,E.jsx)("small",{children:z})]},x)})]}),p?(0,E.jsx)("div",{className:"kp-rev-table-scroll",children:(0,E.jsxs)("div",{className:"kp-rev-table","data-layout":H,children:[H==="split"&&(0,E.jsxs)("div",{className:"kp-rev-head",children:[(0,E.jsx)("span",{children:a("\u4FEE\u6539\u524D","Before")}),(0,E.jsx)("span",{children:a("\u4FEE\u6539\u540E","After")})]}),C.map((x,z)=>I==="changes"&&x.same&&x.rows.length>5?(0,E.jsxs)("details",{className:"kp-rev-skip",children:[(0,E.jsx)("summary",{children:a(`\u5C55\u5F00 ${x.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${x.rows.length} unchanged lines`)}),x.rows.map((g,A)=>(0,E.jsx)("div",{children:H==="split"?(0,E.jsx)(or,{row:g}):(0,E.jsx)(sr,{row:g})},A))]},z):(0,E.jsx)("div",{children:x.rows.map((g,A)=>(0,E.jsx)("div",{children:H==="split"?(0,E.jsx)(or,{row:g}):(0,E.jsx)(sr,{row:g})},A))},z))]})}):(0,E.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,E.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var et=require("react");function Sn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*un(t,r,{language:i,budget:a,t:e},n){let l=Sn(a),o=!1;for(let c=0;c<t.length&&!n.aborted;){let s=[],m=0;for(let w=c;w<t.length;w++){let T="[[P"+(s.length+1)+`]]
`+t[w];if(s.length&&(o||m+T.length+2>l))break;s.push(T),m+=T.length+2}let h="",u="";if(await Ft({mailId:r,action:"translate",scope:"selection",language:i,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:w=>{h+=w},onError:w=>{u=w.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],b=k.map(w=>w[2].trim());if(k.length!==s.length||k.some((w,T)=>Number(w[1])!==T+1)||b.some(w=>!w)){if(s.length>1){o=!0;continue}let w=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!w)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));b=[w]}yield{offset:c,values:b},c+=b.length}}var Pt=require("react");function cr(t){return t.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function dr(t,r){let i=[],a,e,n=[];function l(){let o=n;if(n=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of r)if(!(a&&a!==s.path&&a!==s.oldPath&&a!==s.newPath)){for(let m of s.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+o.length<=m.lines.length;h++){if(!o.every((b,w)=>{let T=m.lines[h+w];return b===T.type+T.text||!/^[+-]/.test(b)&&b===T.text}))continue;if(c)return;let u=m.lines[h+Math.max(0,o.findIndex(b=>/^[+-]/.test(b)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(c={path:s.path,line:k,side:u.type==="-"?"old":"new"})}}c&&i.push(c)}for(let o of t.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){l();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(l(),s&&(a=s[1],e=void 0),m&&(e=Number(m[1])),c.startsWith("+++ b/")&&(a=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?n.push(c):l()}return l(),i}function pr(t,r){let i=(0,Pt.useMemo)(()=>{let l=[];for(let[o,c]of Dt(t).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let m=s.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,u=l.at(-1),k="> "+s.slice(m.length);u?.index===o&&u.depth===h?u.lines.push(k):l.push({index:o,depth:h,lines:[k]})}return l.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>cr(o.text))},[t]),a=(0,Pt.useRef)(new Map),[e,n]=(0,Pt.useState)();return(0,Pt.useEffect)(()=>{if(!r||!i.length||e?.source===t)return;let l=new AbortController;async function o(){let c=[],s=new Set([t.id.toLowerCase()]),m=t,h=Math.max(...i.map(u=>u.depth));for(let u=1;u<=h;u++){let k=m.inReplyTo||m.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let b=k.toLowerCase();s.add(b);let w=a.current.get(b)??(await lt({id:k,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!w||w.id.toLowerCase()!==b)break;if(a.current.set(b,w),w.isPatch&&!w.patch.truncated)for(let T of i.filter(I=>I.depth===u))for(let I of dr(T.text,w.patch.files))c.push({index:T.index,location:I,mail:w});m=w}l.signal.aborted||n({source:t,matches:c})}return o().catch(()=>{}),()=>l.abort()},[t,i,r,e]),e?.source===t?e.matches:Xr}var Xr=[];var qe=require("react/jsx-runtime");function ei(t,r,i){r.replaceChildren(...Array.from(t.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let n=a.currentNode,l=n.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<l.length;){let c=Math.min(o+i-24,l.length);if(c<l.length){let s=l.lastIndexOf(" ",c);s>o+i/3&&(c=s+1)}l.slice(o,c).trim()&&e.push({node:n,original:l,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function ur({mail:t,language:r,budget:i,visible:a,images:e,t:n,inspect:l},o){let c=(0,et.useRef)(null),s=(0,et.useRef)(null),m=(0,et.useRef)(),[h,u]=(0,et.useState)(0),[k,b]=(0,et.useState)(""),[w,T]=(0,et.useState)(0),I=Sn(i);(0,et.useLayoutEffect)(()=>{m.current=void 0,u(0),b("")},[t,r,e,I]),(0,et.useLayoutEffect)(()=>{if(o&&!m.current&&c.current&&s.current&&(m.current=ei(c.current,s.current,I),u(m.current.passages.length)),!m.current)return;let V=(o?c:s).current?.querySelectorAll("details"),N=(o?s:c).current?.querySelectorAll("details");V?.forEach((p,f)=>{N?.[f]&&(N[f].open=p.open)})},[t,e,r,I,o]),(0,et.useEffect)(()=>{if(!o||!a||!m.current)return;let V=m.current,N=new AbortController;async function p(){let f=V.passages.slice(V.cursor).map(C=>C.original.slice(C.start,C.end));for await(let{values:C}of un(f,t.id,{language:r,budget:i,t:n},N.signal)){if(N.signal.aborted)return;let M=new Set;C.forEach((P,Y)=>{let x=V.passages[V.cursor+Y],z=x.original.slice(x.start,x.end);x.translation=z.replace(/^(\s*)[\s\S]*?(\s*)$/,(X,g,A)=>g+P+A),M.add(x.node)});for(let P of M){let Y=V.passages.filter(g=>g.node===P),x=0,z="",X=Y[0].original;for(let g of Y)z+=X.slice(x,g.start)+(g.translation??X.slice(g.start,g.end)),x=g.end;P.data=z+X.slice(x)}V.cursor+=C.length,u(V.passages.length-V.cursor)}}return p().catch(f=>{N.signal.aborted||b(pe(f,n))}),()=>N.abort()},[o,a,t,e,r,i,w,n]);let L=pr(t,a);(0,et.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let V of s.current.querySelectorAll(".kp-review-slot")){let N=c.current.querySelector(`[data-slot="${V.dataset.slot}"]`);N&&V.replaceChildren(...Array.from(N.childNodes,p=>p.cloneNode(!0)))}},[L,o,t,e,r,I]);function H(V){let N=V.target.closest("button[data-review-index]"),p=N&&L[Number(N.dataset.reviewIndex)];N&&p&&l({mail:p.mail,location:p.location,origin:N})}let K=o&&!k&&h>0;return{content:(0,qe.jsxs)(qe.Fragment,{children:[o&&k&&(0,qe.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,qe.jsx)("button",{onClick:()=>{b(""),T(V=>V+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,qe.jsx)("div",{ref:c,hidden:o,onClick:H,children:(0,qe.jsx)(er,{mail:t,images:e,t:n,matches:L})}),(0,qe.jsx)("div",{ref:s,hidden:!o,onClick:H})]}),running:K,readText:()=>(o?s:c).current?.innerText||""}}function fr(t){let{content:r,running:i}=ur(t,t.translated);return(0,qe.jsxs)(qe.Fragment,{children:[i&&(0,qe.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function mr(t){let{mail:r,t:i,notify:a}=t,[e,n]=(0,et.useState)(!1),{content:l,running:o,readText:c}=ur(t,e);return(0,qe.jsxs)("article",{className:"kp-letter-card",children:[(0,qe.jsxs)("header",{className:"kp-section-head",children:[(0,qe.jsx)("h3",{children:r.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,qe.jsx)("span",{className:"kp-flex"}),o&&(0,qe.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,qe.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,qe.jsx)(F,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,qe.jsx)(ve,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await yt(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Ze=require("react");var se=require("react/jsx-runtime");function ti({id:t,...r}){let{t:i}=r,[a,e]=(0,Ze.useState)(),[n,l]=(0,Ze.useState)(""),[o,c]=(0,Ze.useState)(0);return(0,Ze.useEffect)(()=>{let s=new AbortController;return l(""),lt({id:t,fetch:!0},s.signal).then(m=>{s.signal.aborted||(e(m),l(m.error||""))}).catch(m=>{s.signal.aborted||l(pe(m,i))}),()=>s.abort()},[t,o]),a?.mail?(0,se.jsx)(fr,{mail:a.mail,images:!1,...r}):n?(0,se.jsxs)("p",{role:"alert",children:[n,(0,se.jsx)("button",{onClick:()=>c(s=>s+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,se.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function hr({thread:t,id:r,locale:i,language:a,budget:e,visible:n,inspect:l,t:o,busy:c,error:s,load:m,open:h}){let[u,k]=(0,Ze.useState)(!1),[b,w]=(0,Ze.useState)(()=>new Map),[T,I]=(0,Ze.useState)(""),[L,H]=(0,Ze.useState)(new Set),[K,G]=(0,Ze.useState)(),V=(0,Ze.useRef)(new Map),N=(0,Ze.useMemo)(()=>{let f=t?.flat??[],C=new Map(f.map(Y=>[Y.id,Y])),M=new Map,P=new Set;return f.map(Y=>{let x=Y.parentId?C.get(Y.parentId):void 0;x&&(L.has(x.id)||P.has(x.id))&&P.add(Y.id);let z=x?(M.get(x.id)??0)+1:0;return M.set(Y.id,z),{node:Y,parent:x,level:z,visible:!P.has(Y.id)}})},[t,L]),p=(0,Ze.useMemo)(()=>{let f=N.filter(({node:C,visible:M})=>M&&C.id!==K).map(({node:C})=>C.excerpt||C.summary.baseSubject).filter(C=>C&&!b.has(C));return[...new Set(f)]},[N,K,b]);return(0,Ze.useEffect)(()=>{if(!n||!u||T||!p.length)return;let f=new AbortController;async function C(){for await(let{values:M}of un(p,r,{language:a,budget:e,t:o},f.signal)){if(f.signal.aborted)return;w(P=>{let Y=new Map(P);return M.forEach((x,z)=>Y.set(p[z],x)),Y});return}}return C().catch(M=>{f.signal.aborted||I(pe(M,o))}),()=>f.abort()},[n,u,p,r,a,e,o,T]),(0,se.jsxs)("section",{className:"kp-discussion",children:[(0,se.jsxs)("header",{className:"kp-section-head",children:[(0,se.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,se.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,se.jsx)("span",{className:"kp-flex"}),u&&p.length>0&&!T&&(0,se.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,se.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!N.length,onClick:()=>{I(""),k(!u)},children:[(0,se.jsx)(F,{name:"translate",size:14}),u?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,se.jsxs)("button",{className:"kp-btn",onClick:m,disabled:c,children:[(0,se.jsx)(F,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&T&&(0,se.jsxs)("p",{className:"kp-notice",role:"alert",children:[T," ",(0,se.jsx)("button",{onClick:()=>I(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,se.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!N.length&&(0,se.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),N.map(({node:f,parent:C,level:M,visible:P})=>{let Y=f.excerpt||f.summary.baseSubject,x=K===f.id,z=C&&(C.summary.fromName||C.summary.fromEmail),X=f.summary.fromName||f.summary.fromEmail;return(0,se.jsx)(xt,{open:P,children:(0,se.jsxs)("article",{ref:g=>{g?V.current.set(f.id,g):V.current.delete(f.id)},tabIndex:-1,className:"kp-thread-card","data-current":f.id===r,style:{marginInlineStart:Math.min(M,4)*10},children:[(0,se.jsxs)("header",{children:[(0,se.jsx)("strong",{children:X}),(0,se.jsx)("time",{children:Mt(f.summary.date,i)}),(0,se.jsx)("span",{className:"kp-flex"}),f.children.length>0&&(0,se.jsx)(ve,{icon:"right",expanded:!L.has(f.id),count:f.children.length,label:L.has(f.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>H(g=>{let A=new Set(g);return A.has(f.id)?A.delete(f.id):A.add(f.id),A})}),(0,se.jsx)(ve,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(f.id)})]}),(0,se.jsxs)("div",{className:"kp-reply-actions",children:[C&&(0,se.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+z,onClick:()=>{let g=V.current.get(C.id);g?.focus({preventScroll:!0}),g?.scrollIntoView({block:"nearest"})},children:[(0,se.jsx)(F,{name:"reply",size:12}),(0,se.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),z]})]}),(0,se.jsx)(Ut,{expanded:x,onClick:()=>G(x?void 0:f.id),children:x?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!x&&Y&&(0,se.jsx)("button",{className:"kp-reply-preview",onClick:g=>{g.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),G(f.id)},children:u&&b.get(Y)||Y}),(0,se.jsx)(xt,{open:x,children:(0,se.jsx)(ti,{inspect:l,id:f.id,t:o,language:a,budget:e,translated:u,visible:n&&P&&x})})]})},f.id)})]})}var gt=require("react");var ut=require("react");var tt=require("react/jsx-runtime");function gr({choices:t,current:r,busy:i,t:a,send:e}){let[n,l]=(0,ut.useState)(""),[o,c]=(0,ut.useState)(!1),[s,m]=(0,ut.useState)(-1),h=JSON.stringify([r.scope,r.filePath]),[u,k]=(0,ut.useState)(),b=u?.context===h?u.task:r,w=(0,ut.useRef)(null),T=(0,ut.useRef)(null),I=(0,ut.useId)(),L=n.toLowerCase().trim(),H=[...t].sort((C,M)=>+(M.scope===r.scope)-+(C.scope===r.scope)),K=H.filter(C=>C.label.toLowerCase().includes(L)),G=H.slice(0,3),V=o&&K.length>0,N=V&&s>=0&&s<K.length?s:-1;function p(C){k({task:C,context:h}),l(C.label),m(-1),w.current?.focus(),c(!1)}function f(){c(!1),m(-1)}return(0,ut.useLayoutEffect)(()=>{if(N<0||!T.current)return;let C=T.current.children[N];C.offsetTop<T.current.scrollTop?T.current.scrollTop=C.offsetTop:C.offsetTop+C.offsetHeight>T.current.scrollTop+T.current.clientHeight&&(T.current.scrollTop=C.offsetTop+C.offsetHeight-T.current.clientHeight)},[N]),(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,tt.jsx)("strong",{children:b.filePath||b.source})]}),G.length>0&&(0,tt.jsxs)("div",{className:"kp-quick-asks","aria-label":a("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,tt.jsx)("span",{children:a("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),G.map(C=>(0,tt.jsx)("button",{type:"button",disabled:i,onClick:()=>p(C),children:C.label},C.scope+C.label))]}),(0,tt.jsxs)("form",{className:"kp-question",onBlur:C=>{C.currentTarget.contains(C.relatedTarget)||f()},onSubmit:C=>{C.preventDefault();let M=n.trim();!M||i||(f(),e(b,M),l(""),k(void 0))},children:[V&&(0,tt.jsx)("div",{id:I,ref:T,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:K.map((C,M)=>(0,tt.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:I+"-"+M,"aria-selected":N===M,onMouseDown:P=>P.preventDefault(),onClick:()=>p(C),children:C.label},C.scope+C.label))}),(0,tt.jsx)("input",{ref:w,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":V,"aria-controls":V?I:void 0,"aria-activedescendant":N>=0?I+"-"+N:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:C=>{l(C.target.value),C.target.value.trim()||k(void 0),c(!0),m(-1)},onKeyDown:C=>{if(C.nativeEvent.isComposing){C.key==="Enter"&&C.preventDefault();return}C.key==="Escape"&&o?(C.preventDefault(),C.stopPropagation(),f()):(C.key==="ArrowDown"||C.key==="ArrowUp")&&K.length?(C.preventDefault(),c(!0),m(N<0?C.key==="ArrowDown"?0:K.length-1:(N+(C.key==="ArrowDown"?1:-1)+K.length)%K.length)):C.key==="Enter"&&N>=0&&(C.preventDefault(),p(K[N]))}}),(0,tt.jsx)(ve,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!n.trim()})]})]})}var le=require("react/jsx-runtime");function kr({id:t,initial:r,timeline:i,choices:a,current:e,evidence:n,viewSource:l,language:o,t:c,close:s,notify:m}){let[h,u]=(0,gt.useState)(!1),[k,b]=(0,gt.useState)([]),w=(0,gt.useRef)(),T=(0,gt.useRef)(null),I=(0,gt.useRef)(!0),L=k.at(-1),H=L?.answer.length??0,K=k.length>0,G=L?.status==="busy";function V(){w.current?.abort(),b(p=>p.map((f,C)=>C===p.length-1&&f.status==="busy"?{...f,status:"stopped"}:f))}function N(p,f,C){w.current?.abort();let M=new AbortController;w.current=M;let Y=k.filter(g=>g.status==="done"&&g.task.scope===p.scope&&g.task.filePath===p.filePath).slice(-2).map(g=>JSON.stringify([g.question||g.task.label,g.answer.slice(0,410)])).join(`
`),x=C?{...C.request,force:!0}:{mailId:t,action:f?"custom":p.action,scope:p.scope,filePath:p.filePath,language:o,question:[f,p.citationHint,Y&&f?"Earlier exchanges, context only: "+Y:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},z={task:p,request:x,sources:C?.sources??(p.scope==="thread"||p.scope==="series"?n:n.filter(g=>g.id===t)),question:f??C?.question,answer:"",model:"",cached:!1,status:"busy"};I.current=!0,b(g=>[...C?g.slice(0,-1):g,z]);function X(g){M.signal.aborted||b(A=>A.map((he,ae)=>ae===A.length-1?g(he):he))}Ft(x,{onMeta:g=>{g&&typeof g=="object"&&X(A=>({...A,model:"model"in g?String(g.model):"",cached:"cached"in g&&g.cached===!0}))},onDelta:g=>X(A=>({...A,answer:A.answer+g})),onDone:()=>X(g=>({...g,status:"done"})),onError:g=>X(A=>({...A,status:"failed",error:gn(g.code,g.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},M.signal).catch(g=>X(A=>({...A,status:"failed",error:pe(g,c)})))}return(0,gt.useEffect)(()=>(N(r),()=>w.current?.abort()),[]),(0,gt.useEffect)(()=>{if(!K)return;let p=T.current?.closest(".kp-companion");if(!p)return;let f=()=>{I.current=p.scrollHeight-p.scrollTop-p.clientHeight<80};return p.addEventListener("scroll",f,{passive:!0}),()=>p.removeEventListener("scroll",f)},[K]),(0,gt.useEffect)(()=>{(k.length>1||L?.status==="busy")&&I.current&&T.current?.scrollIntoView({block:"nearest"})},[k.length,H,L?.status]),(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("header",{className:"kp-section-head",children:[(0,le.jsxs)("h3",{children:[(0,le.jsx)(F,{name:r.action==="translate"?"translate":"idea"}),r.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,le.jsx)("span",{className:"kp-flex"}),s&&(0,le.jsx)(ve,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,le.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,le.jsxs)("button",{"aria-pressed":!h,onClick:()=>u(!1),children:[(0,le.jsx)(F,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,le.jsxs)("button",{"aria-pressed":h,onClick:()=>u(!0),children:[(0,le.jsx)(F,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,le.jsx)("div",{hidden:!h,children:i}),(0,le.jsxs)("div",{hidden:h,children:[k.map((p,f)=>{let C=(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("p",{className:"kp-answer-source",children:[p.task.source," ",p.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),p.answer&&(0,le.jsx)("div",{onClick:P=>{let Y=P.target.closest("a");if(!Y)return;let x=Bt(Y.href);if(!x)return;let z=wt(x.id),X=p.sources.find(g=>wt(g.id)===z)??n.find(g=>wt(g.id)===z);X&&(P.preventDefault(),l(X.id,x.anchor?.kind==="L"?p.task.filePath:void 0,x.anchor?.value))},children:(0,le.jsx)(dn,{text:p.answer,citations:!0,citationTitle:P=>{if(P.anchor?.kind==="P")return c(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${P.anchor.value}`,`Jump to paragraph P${P.anchor.value}`);if(P.anchor?.kind==="L")return c(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${P.anchor.value} \u884C`,`Jump to file line ${P.anchor.value}`);let Y=wt(P.id),x=p.sources.find(z=>wt(z.id)===Y)??n.find(z=>wt(z.id)===Y);return x?c(`\u6253\u5F00\u6765\u6E90\uFF1A${x.title}`,`Open source: ${x.title}`):c("\u6253\u5F00\u6765\u6E90","Open source")}})}),p.status==="busy"&&(0,le.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,le.jsx)("span",{className:"kp-spinner"}),p.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,le.jsx)(ve,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:c("\u505C\u6B62","Stop"),onClick:V})]}),(p.status==="failed"||p.status==="stopped")&&(0,le.jsxs)("p",{className:"kp-notice",role:"status",children:[p.error||c("\u5DF2\u505C\u6B62","Stopped")," ",f===k.length-1&&(0,le.jsx)(ve,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>N(p.task,void 0,p)})]}),p.status==="done"&&(0,le.jsxs)("div",{className:"kp-answer-meta",children:[(0,le.jsx)("button",{className:"kp-text",onClick:()=>l(t,p.task.filePath,void 0,p.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:p.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,le.jsx)("small",{children:p.model}),(0,le.jsx)(ve,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>m(await yt(p.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),M=p.question||p.task.label;return f===k.length-1?(0,le.jsxs)("article",{ref:T,children:[(0,le.jsx)("h4",{children:M}),C]},f):(0,le.jsxs)("details",{className:"kp-prior",children:[(0,le.jsx)(Ge,{children:M}),C]},f)}),a&&(0,le.jsx)(gr,{choices:a,current:e,busy:!!G,t:c,send:N})]})]})}var ye=require("react");var W=require("react/jsx-runtime");function ni(t){let r=[],i=[],a=[];function e(){for(let n=0;n<Math.max(i.length,a.length);n++)r.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of t)n.type==="-"?(a.length&&e(),i.push(n)):n.type==="+"?a.push(n):(e(),r.push({left:n,right:n}));return e(),r}function fn(t,r=1e3){let i=Math.max(140,Math.min(360,r-220));return Math.min(i,Math.max(140,t))}function ri(t){let r=0;for(let i of t)r+=i==="	"?4:1;return r}function ii(t){return Math.abs(t-50)<=3.5?50:t}function ai({lines:t,wrap:r,split:i,tableWidth:a,onSplit:e,onEnsureWrap:n,t:l,onCopyLine:o}){let c=(0,ye.useMemo)(()=>ni(t),[t]),s=(0,ye.useRef)(),m=r?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,W.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,W.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:m,children:[(0,W.jsxs)("colgroup",{children:[(0,W.jsx)("col",{style:r?{width:`${i}%`}:{width:"50%"}}),(0,W.jsx)("col",{style:r?{width:`${100-i}%`}:{width:"50%"}})]}),(0,W.jsx)("thead",{children:(0,W.jsxs)("tr",{children:[(0,W.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,W.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,W.jsx)("tbody",{children:c.map(({left:h,right:u},k)=>(0,W.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((b,w)=>(0,W.jsx)("td",{"data-change":b?.type,children:(0,W.jsxs)("div",{className:"kp-paired-line",children:[b?(0,W.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(b),children:w===0?b.oldNo:b.newNo}):(0,W.jsx)("span",{}),(0,W.jsxs)("code",{children:[b?.type==="-"?"\u2212 ":b?.type==="+"?"+ ":"",b?.text]})]})},w))},k))})]}),(0,W.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${r?i:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),r||n(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(s.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=s.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;e(Math.min(80,Math.max(20,ii(k))))},onPointerUp:h=>{s.current?.id===h.pointerId&&(s.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=i-u;else if(h.key==="ArrowRight")k=i+u;else return;h.preventDefault(),r||n(),e(Math.min(80,Math.max(20,k)))}})]})}function Nn({mail:t,path:r,selectPath:i,lineJump:a,mode:e,setMode:n,notify:l,t:o}){let c=t.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,ye.useState)(c.length>1&&!a),[u,k]=(0,ye.useState)(()=>Ue("diff-wrap",!1)),[b,w]=(0,ye.useState)(()=>{let R=Number(Ue("diff-split",50));return Number.isFinite(R)?Math.min(80,Math.max(20,R)):50}),T=(0,ye.useRef)(Ue("diff-scroll/"+t.id,{})),I=(0,ye.useRef)(null),L=(0,ye.useRef)(null),[H,K]=(0,ye.useState)(()=>{let R=Number(Ue("diff-tree-width",220));return fn(Number.isFinite(R)?R:220)}),[G,V]=(0,ye.useState)(!1),N=(0,ye.useRef)(),p=(0,ye.useMemo)(()=>{let R=new Map;for(let Z of c){let re=Z.path.lastIndexOf("/"),ee=re<0?"./":Z.path.slice(0,re+1),ze=R.get(ee);ze?ze.push(Z):R.set(ee,[Z])}return[...R]},[c]),f=c.find(R=>R.path===r)||c[0],C=(0,ye.useMemo)(()=>{if(!f)return 50;let R=16;for(let Z of f.hunks)for(let re of Z.lines)R=Math.max(R,ri((re.type===" "?"+":re.type)+" "+re.text));return(R+9)*2},[f]),[M,P]=(0,ye.useState)(700),[Y,x]=(0,ye.useState)(0),z=(0,ye.useRef)(null),X=(0,ye.useRef)(!1);(0,ye.useLayoutEffect)(()=>{z.current&&f&&(z.current.scrollLeft=0,z.current.scrollTop=T.current[f.path]||0)},[f?.path]);function g(R){if(!f||R<0||R>=f.hunks.length)return;let Z=f.hunks.slice(0,R+1).reduce((re,ee)=>re+ee.lines.length,0);P(re=>Math.max(re,Z)),X.current=!0,x(R)}(0,ye.useEffect)(()=>{if(X.current){X.current=!1;let R=z.current?.querySelector('[data-hunk="'+Y+'"]');R&&(R.open=!0,R.scrollIntoView({block:"start"}))}},[Y,M]),(0,ye.useEffect)(()=>{P(700),x(0)},[f?.path]);let A=R=>{let Z=Math.min(80,Math.max(20,R));w(Z),Ie("diff-split",Z)},he=R=>{let Z=fn(Math.round(R),I.current?.clientWidth??1e3);K(Z),Ie("diff-tree-width",Z)};if((0,ye.useEffect)(()=>{if(!a||f?.path!==a.path)return;let R=f.hunks.findIndex(re=>re.lines.some(ee=>(a.side==="old"?ee.oldNo:ee.newNo)===a.line));if(R<0)return;g(R),I.current&&I.current.clientWidth<=620&&h(!1);let Z=requestAnimationFrame(()=>{let re=a.side||"new",ee=z.current?.querySelector(`[data-${re}-line="${a.line}"]`);if(ee){let ze=ee.closest("details");ze&&(ze.open=!0),ee.tabIndex=-1,ee.focus({preventScroll:!0}),(ee.querySelector(`td:nth-child(${re==="old"?1:2}) .kp-paired-line > span`)||ee).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(Z)},[a,f?.path,e]),!f)return(0,W.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let ae=async R=>{R&&l(await yt(R)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Je=R=>{let Z=R?.newNo??R?.oldNo;Z!==void 0&&ae(`${f.path}:${Z}`)},Se=M,Pe=f.hunks.reduce((R,Z)=>R+Z.lines.length,0);return(0,W.jsxs)("section",{className:"kp-changes",children:[(0,W.jsxs)("div",{className:"kp-change-toolbar",children:[(0,W.jsxs)("button",{ref:L,"aria-expanded":m,onClick:()=>h(!m),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,W.jsx)(F,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,W.jsx)("small",{children:c.length})]}),f.hunks.length>1&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)("button",{disabled:!Y,onClick:()=>g(Y-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,W.jsxs)("small",{children:[Y+1,"/",f.hunks.length]}),(0,W.jsx)("button",{disabled:Y===f.hunks.length-1,onClick:()=>g(Y+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,W.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,W.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"data-tooltip":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{Ie("diff-wrap",!u),k(!u)},children:[(0,W.jsx)(F,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,W.jsx)("button",{"aria-label":s,"data-tooltip":s,onClick:()=>n(e==="split"?"unified":"split"),children:(0,W.jsx)(F,{name:e==="split"?"split":"unified"})}),(0,W.jsx)("button",{"data-tooltip":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{ae(f.path)},children:(0,W.jsx)(F,{name:"copy"})}),(0,W.jsx)("button",{"data-tooltip":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>tn(sn(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,W.jsx)(F,{name:"download"})})]}),(0,W.jsxs)("div",{className:"kp-diff-workspace",ref:I,"data-tree-dragging":G||void 0,style:{"--kp-file-tree-width":H+"px"},children:[(0,W.jsx)("nav",{hidden:!m,ref:R=>{R&&(R.inert=!m)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:p.map(([R,Z])=>(0,W.jsxs)("details",{open:!0,children:[(0,W.jsx)(Ge,{title:R,children:R}),Z.map(re=>(0,W.jsxs)("button",{"aria-current":re.path===f.path,title:re.path,onClick:()=>{i(re.path),I.current&&I.current.clientWidth<=620&&(h(!1),L.current?.focus({preventScroll:!0}))},children:[(0,W.jsx)(F,{name:"files",size:12}),re.path.split("/").pop()]},re.path))]},R))}),(0,W.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:o("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":H,onPointerDown:R=>{!R.isPrimary||R.button!==0||(R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),N.current={id:R.pointerId,startX:R.clientX,startWidth:H,workspaceWidth:I.current?.clientWidth??1e3},V(!0))},onPointerMove:R=>{let Z=N.current;!Z||Z.id!==R.pointerId||he(fn(Z.startWidth+R.clientX-Z.startX,Z.workspaceWidth))},onPointerUp:R=>{N.current?.id===R.pointerId&&(N.current=void 0,V(!1))},onLostPointerCapture:()=>{N.current=void 0,V(!1)},onDoubleClick:()=>he(220),onKeyDown:R=>{let Z=R.shiftKey?32:12,re=Math.max(140,Math.min(360,(I.current?.clientWidth??1e3)-220)),ee;if(R.key==="Home")ee=140;else if(R.key==="End")ee=re;else if(R.key==="ArrowLeft")ee=H-Z;else if(R.key==="ArrowRight")ee=H+Z;else return;R.preventDefault(),he(fn(ee,I.current?.clientWidth??1e3))}}),(0,W.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!u,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:z,onScroll:R=>{!R.currentTarget.clientHeight||T.current[f.path]===R.currentTarget.scrollTop||(T.current[f.path]=R.currentTarget.scrollTop,Ie("diff-scroll/"+t.id,T.current))},children:[(0,W.jsxs)("div",{className:"kp-file-meta",children:[(0,W.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[f.status]}),(0,W.jsxs)("code",{children:[f.oldPath!==f.newPath&&f.status==="renamed"?f.oldPath+" \u2192 ":"",f.path]}),(0,W.jsxs)("span",{className:"kp-plus",children:["+",f.additions]}),(0,W.jsxs)("span",{className:"kp-minus",children:["\u2212",f.deletions]})]}),!f.hunks.length&&(0,W.jsx)("p",{children:f.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),f.hunks.map((R,Z)=>{if(Se<=0)return null;let re=R.lines.slice(0,Se);return Se-=re.length,(0,W.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":Z,children:[(0,W.jsxs)(Ge,{children:["@@ \u2212",R.oldStart,",",R.oldLines," +",R.newStart,",",R.newLines," @@ ",R.header]}),(0,W.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,W.jsx)(ai,{lines:re,wrap:u,split:b,tableWidth:C,onSplit:A,onEnsureWrap:()=>{k(!0),Ie("diff-wrap",!0)},t:o,onCopyLine:Je}):(0,W.jsx)("table",{children:(0,W.jsx)("tbody",{children:re.map((ee,ze)=>(0,W.jsxs)("tr",{"data-old-line":ee.oldNo,"data-new-line":ee.newNo,children:[(0,W.jsx)("th",{children:ee.oldNo!==void 0&&(0,W.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${ee.oldNo}`)},children:ee.oldNo})}),(0,W.jsx)("th",{children:ee.newNo!==void 0&&(0,W.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${ee.newNo}`)},children:ee.newNo})}),(0,W.jsxs)("td",{"data-change":ee.type,children:[ee.type," ",ee.text]})]},ze))})})})]},f.path+"/"+Z)}),M<Pe&&(0,W.jsx)("button",{className:"kp-btn",onClick:()=>P(R=>R+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,W.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var S=require("react/jsx-runtime");function oi({id:t,filename:r,t:i,notify:a}){let[e,n]=(0,ue.useState)(),[l,o]=(0,ue.useState)("");(0,ue.useEffect)(()=>{let s=new AbortController;return ce("raw.get",{id:t},s.signal).then(m=>{s.signal.aborted||n(m)}).catch(m=>{s.signal.aborted||o(pe(m,i))}),()=>s.abort()},[t]);async function c(s){a(await yt(s)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,S.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,S.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),"data-tooltip":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(t),children:[(0,S.jsx)(F,{name:"hash",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),"data-tooltip":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,S.jsx)(F,{name:"link",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),"data-tooltip":i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,S.jsx)(F,{name:"copy",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,S.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),"data-tooltip":i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&tn(r,e.raw,"message/rfc822"),children:[(0,S.jsx)(F,{name:"download",size:14}),(0,S.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,S.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,S.jsx)("p",{children:l||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function si({label:t}){return(0,S.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,S.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-sr-only",children:t})]})}function br({compareFrom:t,openLetter:r,id:i,row:a,box:e,t:n,locale:l,select:o,selectPart:c,notify:s,active:m,onReady:h,aiOpen:u,closeAi:k,overlay:b,divider:w,parent:T,back:I}){let[L,H]=(0,ue.useState)(),[K,G]=(0,ue.useState)(""),[V,N]=(0,ue.useState)(0),[p]=(0,ue.useState)(()=>Ue("position/"+i,{})),[f,C]=(0,ue.useState)(t?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(p.tab||"")?p.tab:"letter"),[M,P]=(0,ue.useState)(p.file),[Y,x]=(0,ue.useState)(!1),z=(0,ue.useId)(),X=(0,ue.useRef)(p.positions||{}),g=f==="files"?f+"/"+(M||""):f,A=e.diffMode,he=D=>{e.setDiffMode(D),cn({diffMode:D})},[ae,Je]=(0,ue.useState)(f==="thread"),[Se,Pe]=(0,ue.useState)(f==="files"),[R,Z]=(0,ue.useState)(f==="letter"),[re,ee]=(0,ue.useState)(!1),[ze,it]=(0,ue.useState)(""),[kt,bt]=(0,ue.useState)(!1);(0,ue.useEffect)(()=>{u&&L?.mail&&bt(!0)},[u,L?.mail]),(0,ue.useEffect)(()=>{m&&h(L?.mail?i:void 0)},[m,h,i,L?.mail]);let Ae=(0,ue.useRef)(),Ke=(0,ue.useRef)(null);(0,ue.useEffect)(()=>{let D=new AbortController;return G(""),lt({id:i,fetch:!0},D.signal).then(oe=>{D.signal.aborted||(H(oe),G(oe.error||""))}).catch(oe=>{D.signal.aborted||G(pe(oe,n))}),()=>D.abort()},[i,V]),(0,ue.useEffect)(()=>()=>Ae.current?.abort(),[]),(0,ue.useLayoutEffect)(()=>{if(!L)return;f==="thread"&&Je(!0),f==="files"&&Pe(!0),f==="letter"&&Z(!0);let D=Ke.current;D&&(D.scrollTop=X.current[g]||0),Ie("position/"+i,{tab:f,file:M,positions:X.current})},[f,g,L,M,i,ae,Se,R]);let fe=L?.summary,ge=L?.mail,xe=e.settings.aiLanguage==="auto"?l:e.settings.aiLanguage,q=fe?.baseSubject||(a.id===i?a.title:""),ne=!!e.flags.favorite[i.toLowerCase()],be=!!e.flags.read?.[i.toLowerCase()],Ee=e.flags.watch?.[i.toLowerCase()]!==void 0,we=L?.thread,dt=ge?.patch.files||[],at=L?.revisions?.items||[],He=L?.seriesParts||[],$t={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},ot=[["letter",n("\u6B63\u6587","Letter")]];ot.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(we?.count??1)-1)]),(dt.length||!L)&&ot.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),dt.length]),(at.length>1||(fe?.patchVersion??a.version??0)>1)&&ot.push(["versions",n("\u7248\u672C","Versions"),at.length]),ot.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let $e={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+q,citationHint:ge&&ge.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(ge).slice(0,8).map((D,oe)=>"P"+(oe+1)+"="+D.text.slice(0,75)).join(" | "):void 0},Nt=[],ke=(D,oe,Le)=>Nt.push({...D,label:n(oe,Le)});if(ge?.isPatch?(ke($e,"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F","Which key paths and edge cases does the change touch?"),ke($e,"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F","What risks could this patch introduce?"),ke($e,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),ke($e,"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F","What follow-up questions are worth asking the author?")):(ke($e,"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F","What are the main points of disagreement?"),ke($e,"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F","What is settled and what remains open?"),ke($e,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),ke($e,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F","What tests or verification evidence does the email provide?"),ke($e,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),ke($e,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),He.length>1){let D={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+He.length};ke(D,"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F","What are the dependencies between these patches?"),ke(D,"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","What does each patch change, and in what order should I read them?"),ke(D,"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F","Which patches deserve the closest review?")}let Ct={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(we?.count??0)};(we?.count??0)>1&&(ke(Ct,"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),ke(Ct,"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F","What conclusions and open questions does the thread have?"),ke(Ct,"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F","What needs to be confirmed next?"));let Xe={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:M||dt[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:M||dt[0]?.path||""};f==="files"&&Xe.filePath&&(ke(Xe,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F","Which execution paths does this file change affect?"),ke(Xe,"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F","What risks and edge cases could this change have?"),ke(Xe,"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F","What tests should be added to verify this?"));let zt=f==="files"?Xe:f==="thread"?Ct:$e,pt=[...we?.flat.map(D=>D.summary)??[],...He],nt=Array.from(new Map([...fe?[fe]:[],...pt].map(D=>[D.id,{id:D.id,title:D.baseSubject||D.subject,author:D.fromName}])).values()),[Oe,je]=(0,ue.useState)(),[Tt,Ve]=(0,ue.useState)("");function Re(D){Ve(D.location.path),je(D)}function Qe(){let D=Oe?.origin;je(void 0),requestAnimationFrame(()=>D?.focus({preventScroll:!0}))}let[Ot,At]=(0,ue.useState)();function ft(D,oe,Le,$){if(oe&&dt.some(Q=>Q.path===oe))d(oe),Le&&At({path:oe,line:Le,sequence:Date.now()});else if(D===i)C("letter"),requestAnimationFrame(()=>{let Q=(Le?Ke.current?.querySelector('[data-paragraph="'+(Le-1)+'"]'):void 0)||Array.from(Ke.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(B=>$&&B.textContent?.includes($));Q&&(Q.tabIndex=-1,Q.focus(),Q.scrollIntoView({block:"center"}))});else{let Q=nt.find(B=>B.id===D)||we?.flat.find(B=>B.id===D)?.summary;Q&&o(D,"title"in Q?Q.title:Q.baseSubject)}b&&k()}let Lt={...$e,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",$e.citationHint].filter(Boolean).join(`
`)};function d(D){P(D),C("files")}async function j(){if(Ae.current)return;let D=new AbortController;Ae.current=D,ee(!0),it("");try{let oe=await ce("thread.load",{id:i,fetchRemote:!0},D.signal);if(D.signal.aborted)return;if(oe.error&&it(oe.error),oe.thread&&H(Le=>Le&&{...Le,thread:oe.thread}),oe.thread&&!oe.error){let Le=await lt({id:i,fetch:!1},D.signal);D.signal.aborted||H({...Le,thread:oe.thread})}}catch(oe){D.signal.aborted||it(pe(oe,n))}finally{Ae.current=void 0,D.signal.aborted||ee(!1)}}let te=ge?.fromName||fe?.fromName||(i===a.id?a.author:""),de=ge?.fromEmail||fe?.fromEmail||(i===a.id?a.authorEmail:""),Ce=te&&de&&te!==de?`${te} <${de}>`:de||te,Ye=ge?.mime?.to??ge?.to??fe?.to??[],mt=ge?.mime?.cc??[],Et=ge?.rawHeaders?.find(([D])=>D.toLowerCase()==="date")?.[1]||Mt(fe?.date||(i===a.id?a.date:0),l);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("div",{hidden:!!Oe,className:"kp-primary-column","data-covered":b&&u,ref:D=>{D&&(D.inert=b&&u)},children:[T&&(0,S.jsxs)("button",{className:"kp-return",onClick:I,children:[(0,S.jsx)(F,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),T]}),(0,S.jsxs)("header",{className:"kp-letterhead",children:[(0,S.jsx)("h2",{children:(0,S.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Y,"aria-controls":z,"data-tooltip":Y?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>x(!Y),children:[(0,S.jsx)("span",{children:q||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,S.jsx)(F,{name:"right",size:15})]})}),(0,S.jsxs)("div",{className:"kp-byline",children:[(0,S.jsx)("span",{className:"kp-sender",title:fe?.fromEmail,children:te}),(0,S.jsx)("span",{children:"\xB7"}),(0,S.jsx)("span",{className:"kp-origin",children:fe?.list||a.list}),(0,S.jsx)("time",{children:Mt(fe?.date||a.date,l)}),(0,S.jsxs)("span",{className:"kp-type",children:[(0,S.jsx)(nn,{type:fe?.type||a.type,version:fe?.patchVersion,t:n}),fe?.patchTotal?" \xB7 "+(fe.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+fe.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+fe.patchTotal+" patches"):n("\u7B2C "+fe.patchIndex+" \u4E2A\uFF0C\u5171 "+fe.patchTotal+" \u4E2A","Patch "+fe.patchIndex+" of "+fe.patchTotal)):""]}),(0,S.jsx)("span",{className:"kp-flex"}),(0,S.jsx)(ve,{icon:"star",label:ne?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:ne,onClick:()=>{e.favorite(i,!ne)}}),(0,S.jsx)(ve,{icon:"check",label:be?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:be,onClick:()=>{e.markRead(i,!be)}}),(0,S.jsx)(ve,{icon:"bell",label:Ee?n("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):n("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:Ee,onClick:()=>{e.watch(i,!Ee)}}),(0,S.jsx)(ve,{icon:"hash",label:n("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let D=await yt(i);s(D?n("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)(ve,{icon:"link",label:n("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let D=await yt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");s(D?n("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,S.jsx)(F,{name:"external"})})]}),(0,S.jsx)("div",{id:z,children:(0,S.jsx)(xt,{open:Y,children:(0,S.jsxs)("dl",{className:"kp-address-details",children:[Ce&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,S.jsx)("dd",{children:Ce})]}),Ye.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,S.jsx)("dd",{children:Ye.join(", ")})]}),mt.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,S.jsx)("dd",{children:mt.join(", ")})]}),(0,S.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,S.jsx)("dd",{children:Et})]})})})]}),(0,S.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[ot.map(([D,oe,Le])=>(0,S.jsxs)("button",{disabled:!L&&D!=="letter",className:"kp-view-button","aria-label":Le?oe+" ("+Le+")":oe,"aria-pressed":f===D,onClick:()=>C(D),children:[(0,S.jsx)(F,{name:$t[D],size:14}),(0,S.jsx)("span",{children:oe}),!!Le&&(0,S.jsx)("small",{children:Le})]},D)),(0,S.jsx)("span",{className:"kp-flex"})]}),(0,S.jsx)("div",{className:"kp-reading-layout",children:(0,S.jsxs)("div",{className:"kp-letter-scroll",ref:Ke,onScroll:D=>{!L||!D.currentTarget.clientHeight||(X.current[g]=D.currentTarget.scrollTop,Ie("position/"+i,{tab:f,file:M,positions:X.current}))},children:[K&&(0,S.jsxs)("div",{className:"kp-notice",role:"alert",children:[K," ",(0,S.jsx)("button",{onClick:()=>N(D=>D+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(R||f==="letter")&&(0,S.jsx)("div",{className:"kp-document",hidden:f!=="letter",children:ge?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(mr,{inspect:Re,mail:ge,images:e.settings.loadRemoteImages,language:xe,visible:m&&f==="letter",budget:e.settings.aiContextBudget,t:n,notify:s},i+xe),(0,S.jsx)(tr,{mail:ge,parts:He,select:c,showFile:d,t:n})]}):K?(0,S.jsx)("p",{className:"kp-muted",children:fe?.excerpt}):(0,S.jsx)(si,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(f==="thread"||ae)&&(0,S.jsx)("div",{hidden:f!=="thread",children:(0,S.jsx)(hr,{inspect:Re,visible:m&&f==="thread",language:xe,budget:e.settings.aiContextBudget,thread:we,id:i,locale:l,t:n,busy:re,error:ze,load:j,open:D=>{if(D===i){C("letter");return}let oe=we?.flat.find(Le=>Le.id===D)?.summary;o(D,oe?.baseSubject||oe?.subject,oe?Qt({kind:"mail",summary:oe,favorite:!!e.flags.favorite[D.toLowerCase()],replyCount:0,isReply:!!oe.inReplyTo}):void 0)}},i+xe)}),(f==="files"||Se)&&ge&&(0,S.jsx)("div",{className:"kp-diff-view",hidden:f!=="files",children:(0,S.jsx)(Nn,{mail:ge,t:n,notify:s,path:M,selectPath:P,lineJump:Ot,mode:A,setMode:he})}),f==="versions"&&ge&&(0,S.jsx)(lr,{mail:ge,items:at,compareFrom:t,t:n,select:o,original:()=>{C("letter"),requestAnimationFrame(()=>Ke.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),f==="raw"&&(0,S.jsx)(oi,{id:i,filename:sn(fe||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:s})]})})]}),Oe&&(0,S.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":b&&u,ref:D=>{D&&(D.inert=b&&u)},children:[(0,S.jsxs)("button",{className:"kp-return",onClick:Qe,children:[(0,S.jsx)(F,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,S.jsx)("h3",{children:Oe.mail.subject}),(0,S.jsx)("div",{className:"kp-diff-view",children:(0,S.jsx)(Nn,{mail:Oe.mail,path:Tt,selectPath:Ve,mode:A,setMode:he,notify:s,t:n,lineJump:Oe.location})})]}),w,(u||kt)&&L?.mail&&(0,S.jsx)("aside",{hidden:!u,ref:D=>{D&&(D.inert=!u)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,S.jsx)(kr,{id:i,timeline:L&&(0,S.jsx)(Jn,{data:L,lists:e.settings.watchedLists,language:xe,locale:l,budget:e.settings.aiContextBudget,t:n,open:o}),initial:Lt,choices:Nt,current:zt,evidence:nt,viewSource:ft,language:xe,t:n,notify:s,close:k},i+xe+e.settings.aiModel+e.settings.aiProvider)})]})}var vr=`.kp {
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
`;var v=require("react/jsx-runtime");function yr(t){let{t:r}=t.useLocale(),[i,a]=(0,J.useState)(),[e,n]=(0,J.useState)(""),[l,o]=(0,J.useState)(0);return(0,J.useEffect)(()=>{let c=new AbortController;return n(""),ce("bootstrap",{},c.signal).then(s=>{c.signal.aborted||a(s)}).catch(s=>{c.signal.aborted||n(pe(s,r))}),()=>c.abort()},[l]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:vr}),i?(0,v.jsx)(ui,{boot:i,...t}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(F,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(pi,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function pi({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function ui({boot:t,useLocale:r}){let i=(0,J.useRef)(d=>d),a=(0,J.useCallback)(d=>pe(d,i.current),[]),e=_n(t,a),{t:n,locale:l}=r(e.settings.locale);i.current=n;let[o,c]=(0,J.useState)(()=>t.listCatalog??t.knownLists.map(d=>({name:d,description:""})));(0,J.useEffect)(()=>{let d=new AbortController;return ce("catalog.get",{},d.signal).then(j=>{d.signal.aborted||!Array.isArray(j.entries)||j.entries.length===0||c(j.entries)}).catch(()=>{}),()=>d.abort()},[e.settings.http.baseUrl]);let[s,m]=(0,J.useState)(),[h,u]=(0,J.useState)("inbox"),[k,b]=(0,J.useState)(!1),w=(0,J.useRef)(null),[T,I]=(0,J.useState)(),L=T===void 0?void 0:T<=730,[H,K]=(0,J.useState)(()=>Ue("inbox-width",void 0)),[G,V]=(0,J.useState)(()=>Ue("ai-width",void 0)),[N,p]=(0,J.useState)(!1),[f,C]=(0,J.useState)(),[M,P]=(0,J.useState)(),Y=(0,J.useRef)(null),x=(0,J.useRef)(null),z=(0,J.useCallback)(()=>{C(void 0),requestAnimationFrame(()=>Y.current?.focus({preventScroll:!0}))},[]);(0,J.useEffect)(()=>{let d=w.current,j=()=>I(d.clientWidth);j();let te=new ResizeObserver(j);return te.observe(d),()=>te.disconnect()},[]),(0,J.useEffect)(()=>{let d=j=>{let te=x.current;te?.open&&!te.contains(j.target)&&(te.open=!1)};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[]);let[X,g]=(0,J.useState)(e.bookmark?.trail??[]),[A,he]=(0,J.useState)(!1),[ae,Je]=(0,J.useState)(0),Se=(0,J.useRef)(),Pe=(0,J.useRef)([]),R=(0,J.useRef)(new Map),Z=(0,J.useRef)(),re=(0,J.useRef)(null),[ee,ze]=(0,J.useState)(!1),[it,kt]=(0,J.useState)(""),bt=(0,J.useRef)(),Ae=(0,J.useRef)(null),Ke=(0,J.useRef)(null),fe=[...new Set([...e.settings.watchedLists,...Object.keys(t.listCounts||{}),...e.scope?[e.scope]:[]])].filter(d=>!o.some(j=>j.name===d)),ge=[...o.map(d=>d.name),...fe],xe=e.selected,q=xe?[{id:xe.id,title:xe.title},...X]:[],ne=q.at(-1)?.id,be=X.at(-1)?.seriesRow,Ee=(0,J.useMemo)(()=>{if(e.filter!=="unread")return e.rows;let d=ne?.toLowerCase();return e.rows.filter(j=>{let te=j.memberIds??[j.id];return te.some(de=>!e.flags.read?.[de.toLowerCase()])?!0:d!==void 0&&(j.id.toLowerCase()===d||te.some(de=>de.toLowerCase()===d))})},[e.rows,e.filter,e.flags.read,ne]),we=(0,J.useMemo)(()=>{let d=Ee,j=ne?.toLowerCase(),te=d.findIndex(Ye=>Ye.id.toLowerCase()===j);if(te!==-1)return{rows:d,current:te};let de=be&&j?d.findIndex(Ye=>Ye.memberIds?.some(mt=>mt.toLowerCase()===j)):-1,Ce=de>=0?de:d.findIndex(Ye=>Ye.key===xe?.key);if(be&&Ce>=0){let Ye=d.slice();return Ye.splice(Ce+1,0,be),{rows:Ye,current:Ce+1,nested:be}}return{rows:d,current:Ce}},[Ee,ne,xe?.key,be]),dt=(0,J.useRef)(!1),at=!!ne&&f===ne&&(!L||h==="mail"),He=Fn(T??1e3,k,at,H,G);function $t(d,j){K(d),j&&Ie("inbox-width",d??null)}function ot(d,j){V(d),j&&Ie("ai-width",d??null)}function $e(d,j,te){let de=q.findIndex(Ce=>Ce.id===d);de!==q.length-1&&(C(void 0),te&&(dt.current=!0),de>=0?Pe.current.length=de:Pe.current.push(document.activeElement),g(Ce=>de>=0?Ce.slice(0,de):[...Ce,{id:d,title:j||d,seriesRow:te}]),he(!0))}function Nt(){C(void 0),g(j=>j.slice(0,-1));let d=Pe.current.pop();requestAnimationFrame(()=>d?.focus({preventScroll:!0}))}(0,J.useEffect)(()=>{xe&&(A||e.bookmark?.row.id===xe.id)&&Ie("reading",{row:xe,trail:X})},[xe,X,A]),(0,J.useEffect)(()=>{if(!A||!ne)return;let d=ne.toLowerCase(),te=(e.rows.find(Ce=>Ce.id.toLowerCase()===d||Ce.memberIds?.some(Ye=>Ye.toLowerCase()===d))??(e.selected&&(e.selected.id.toLowerCase()===d||e.selected.memberIds?.some(Ce=>Ce.toLowerCase()===d))?e.selected:void 0))?.memberIds??[ne];e.markRead(te);let de=te.filter(Ce=>e.flags.watch?.[Ce.toLowerCase()]!==void 0);de.length>0&&e.watch(de,!0)},[A,ne,e.markRead,e.watch]);let ke=Gt(e.draft),Ct=(0,J.useCallback)(d=>{clearTimeout(bt.current),kt(d),bt.current=setTimeout(()=>kt(""),3e3)},[]);(0,J.useEffect)(()=>()=>clearTimeout(bt.current),[]),(0,J.useLayoutEffect)(()=>{Z.current=R.current.get(e.listKey)??0,Je(0)},[e.listKey]),(0,J.useLayoutEffect)(()=>{Ke.current&&e.loadedKey===e.listKey&&e.rows.length&&Z.current!==void 0&&(Ke.current.scrollTop=Z.current,Z.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,J.useLayoutEffect)(()=>{if(!be&&!dt.current||we.current<0)return;Je(we.current);let d=Ke.current,j=d?.querySelector('[data-index="'+we.current+'"]');if(!d?.clientHeight||!j)return;let te=j.getBoundingClientRect(),de=d.getBoundingClientRect();te.top<de.top?d.scrollTop+=te.top-de.top:te.bottom>de.bottom&&(d.scrollTop+=te.bottom-de.bottom),dt.current=!!be},[ne,be,we.current,k,h,L]),$n(Ke,e.listKey,d=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(d==="older"?e.more&&e.load(!0):e.showNew(!0).then(j=>{j&&Ct(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function Xe(d){if(d===we.nested){u("mail");return}dt.current=!1,C(void 0),e.setSelected(d),he(!0);let j=d.matchId&&d.matchId!==d.id&&(e.filter==="favorite"||!!e.query);g(j?[{id:d.matchId,title:d.title}]:[]),Pe.current=[],u("mail")}(0,J.useEffect)(()=>{Se.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Se.current||(Se.current=void 0,e.rows[0]&&Xe(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function zt(d,j){Xe(d),g(j.id===d.id?[]:[{...j,activityVisit:Date.now()}])}function pt(d){let j=Math.max(0,Math.min(we.rows.length-1,d));Je(j),Ke.current?.querySelector('[data-index="'+j+'"]')?.focus()}function nt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Oe=()=>{e.sync()},je=()=>{x.current&&(x.current.open=!1)},Tt=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ve,Re]=(0,J.useState)(()=>new Date);(0,J.useEffect)(()=>{let d;function j(){clearTimeout(d);let te=new Date;Re(te);let de=new Date(te);de.setHours(24,0,0,0),d=setTimeout(j,de.getTime()-te.getTime())}return j(),document.addEventListener("visibilitychange",j),()=>{clearTimeout(d),document.removeEventListener("visibilitychange",j)}},[]);let Qe=(0,J.useMemo)(()=>Hn(Ve,l),[Ve,l]),Ot=we.rows.some(d=>(d.memberIds??[d.id]).some(j=>!e.flags.read?.[j.toLowerCase()])),At=e.failedLists.length>0||e.syncError!=="",ft=e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):At?n("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),Lt="";return(0,v.jsxs)("section",{ref:w,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":N,"data-ai-overlay":He.overlay,style:{"--kp-inbox-width":He.inbox+"px","--kp-ai-width":He.ai+"px"},onKeyDown:d=>{if(d.key==="Escape"&&x.current?.open){d.preventDefault(),je();return}if(d.key==="Escape"&&at&&!s&&!d.defaultPrevented&&!d.nativeEvent.isComposing){d.preventDefault(),z();return}if(!(s||d.metaKey||d.ctrlKey||d.altKey||/INPUT|TEXTAREA|SELECT/.test(d.target.tagName))){if(d.key==="?"){d.preventDefault(),m("shortcuts");return}d.key==="/"&&(d.preventDefault(),b(!1),u("inbox"),requestAnimationFrame(()=>Ae.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(d.key)&&we.rows.length&&Ke.current?.contains(d.target)&&(d.preventDefault(),pt(ae+(["j","ArrowDown"].includes(d.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[L?h==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>pt(ae))},children:[(0,v.jsx)(F,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(ve,{icon:"panel",label:k?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>b(!k)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(F,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:d=>{e.setScope(d.target.value),u("inbox"),b(!1)},children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(d=>(0,v.jsx)("option",{value:d,children:d},d))}),(0,v.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ge.filter(d=>!e.settings.watchedLists.includes(d)).map(d=>(0,v.jsx)("option",{value:d,children:d},d))})]}),(0,v.jsx)(F,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(F,{name:"search"}),(0,v.jsx)("input",{ref:Ae,list:"kp-search-history",onKeyDown:d=>{if(!d.nativeEvent.isComposing)if(d.key==="Escape")Se.current=void 0,e.applyQuery("");else if(d.key==="Enter"){d.preventDefault();let j=e.draft.trim();e.loadedKey===e.listKey&&j===e.query&&!e.busy?e.rows[0]&&Xe(e.rows[0]):(Se.current=j,e.applyQuery(j))}else d.key==="ArrowDown"&&(d.preventDefault(),pt(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:d=>{Se.current=void 0,e.setDraft(d.target.value),u("inbox"),b(!1)}}),(0,v.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(d=>(0,v.jsx)("option",{value:d},d))}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(ve,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(ve,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Dn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Oe})}),(0,v.jsx)(ve,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,v.jsx)(ve,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:x,onBlur:d=>{d.currentTarget.contains(d.relatedTarget)||je()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":ft,"data-tooltip":ft,children:[(0,v.jsx)(F,{name:"more"}),(e.syncing||At)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{je(),m("filter")},children:[(0,v.jsx)(F,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{je(),Oe()},children:[(0,v.jsx)(F,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{je(),m("settings")},children:[(0,v.jsx)(F,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{je(),m("shortcuts")},children:[(0,v.jsx)(F,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:Y,className:"kp-ai-toggle","aria-expanded":at,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!ne||M!==ne&&!(L&&h==="inbox"),onClick:()=>{at?z():(u("mail"),C(ne))},children:[(0,v.jsx)(F,{name:at?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Ge,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(F,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:d=>{d&&(d.inert=!L&&k)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")],["watch","bell",n("\u5173\u6CE8","Watched")]].map(([d,j,te])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===d,onClick:()=>e.setFilter(d),children:[(0,v.jsx)(F,{name:j,size:14}),te]},d)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:re,"aria-expanded":ee,onClick:()=>ze(!ee),children:[n("\u89C6\u56FE","Views")," ",(0,v.jsx)(F,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(ve,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!Ot,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(ve,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(d=>!d)})]}),(0,v.jsx)(xt,{open:ee&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(d=>(0,v.jsx)("button",{onClick:()=>{e.setMode(d.mode??"topic"),e.setScope(d.scope??""),e.setFilter(d.readFilter??"all"),e.applyQuery(d.query),ze(!1),re.current?.focus({preventScroll:!0})},children:d.name},d.id))})}),(ke.author||ke.type||ke.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(d=>ke[d]).map(d=>(0,v.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(ln({...ke,[d]:""})),children:[ke[d]," \xD7"]},d)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,d])=>!d.error).map(([d])=>d).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:e.searchingList?n("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):n("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:e.cancelSearch,children:n("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:Ke,onScroll:d=>{Z.current===void 0&&R.current.set(e.listKey,d.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),we.rows.map((d,j)=>{let te=d.memberIds??[d.id],de=te.some(B=>e.flags.favorite[B.toLowerCase()]),Ce=te.some(B=>!e.flags.read?.[B.toLowerCase()]),Ye=te.some(B=>{let ie=e.flags.watch?.[B.toLowerCase()];return ie!==void 0&&d.date>ie}),mt=Qe(d.date),Et=mt.heading,D=d===we.nested,oe=!D&&Lt!==Et;D||(Lt=Et);let Le=d.activity?.revision,$=d.activity?.reply,Q=(0,v.jsx)(nn,{type:d.type,t:n,version:d.version});return(0,v.jsxs)("div",{children:[oe&&(0,v.jsxs)("div",{className:"kp-day",children:[Et," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":j,tabIndex:j===Math.min(ae,we.rows.length-1)?0:-1,onFocus:()=>Je(j),className:"kp-mail-row","data-kind":d.type,"data-series-child":D||void 0,"data-unread":Ce||void 0,"aria-current":we.current===j,onClick:()=>Xe(d),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[Ce&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&Q,(0,v.jsx)("strong",{title:d.title,children:d.title})]}),!e.compact&&d.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[d.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),d.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),d.preview]}),!e.compact&&d.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+d.filePath,children:[(0,v.jsx)(F,{name:"files",size:12}),d.fileCountLabel&&d.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:n(d.fileCountLabel+" \u4E2A\u6587\u4EF6",d.fileCountLabel+" files")}),(0,v.jsx)("code",{children:d.filePath.split("/").pop()}),d.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",d.additions]}),d.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",d.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(d.parts??0)>1&&(0,v.jsx)("span",{children:n(d.parts+" \u4E2A\u8865\u4E01",d.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:d.list}),e.compact&&Q,(0,v.jsxs)("span",{className:"kp-row-author",children:[d.lastAuthor?(e.compact?"":d.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+d.lastAuthor:d.author,!e.compact&&!d.preview&&!d.filePath&&!d.lastAuthor&&d.authorEmail&&d.authorEmail!==d.author&&" <"+d.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),Ye&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),de&&(0,v.jsx)(F,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:mt.iso,title:mt.full,children:mt.label}),d.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(F,{name:"reply",size:12}),d.replies]})]})]}),e.filter==="favorite"&&(Le||$)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[Le&&(0,v.jsxs)("button",{onClick:()=>zt(d,Le),children:[(0,v.jsx)(F,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Le.version]}),$&&(0,v.jsxs)("button",{title:$.excerpt||$.title,onClick:()=>zt(d,$),children:[(0,v.jsx)(F,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+$.author,$.excerpt&&" \xB7 "+$.excerpt]})]})]})]},d.key)}),!we.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(d,j)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},j)),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?n("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:nt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:Oe,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!L&&!k&&(0,v.jsx)(bn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:He.inboxMax,size:He.inbox,resize:$t,dragging:p}),(0,v.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:xe&&L!==void 0&&(A||!L||h==="mail")?q.map((d,j)=>(0,v.jsx)("div",{className:"kp-route",hidden:j!==q.length-1,children:(0,v.jsx)(br,{id:d.id,compareFrom:d.compareFrom,openLetter:!!d.activityVisit&&!d.compareFrom,active:j===q.length-1,onReady:P,aiOpen:at&&j===q.length-1,closeAi:z,overlay:He.overlay,parent:j>0?q[j-1]?.title:void 0,back:Nt,divider:at&&!He.overlay&&j===q.length-1?(0,v.jsx)(bn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:He.ai,min:240,max:He.aiMax,resize:ot,dragging:p}):null,row:xe,box:e,t:n,locale:l,notify:Ct,select:$e,selectPart:te=>$e(te.id,te.baseSubject,Qt({kind:"mail",summary:te,favorite:!1,replyCount:0,isReply:!!te.inReplyTo}))})},JSON.stringify([d.id,d.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(F,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,v.jsx)(Un,{boot:t,knownLists:ge,box:e,t:n,close:()=>m(void 0)}),s==="filter"&&(0,v.jsx)(Kn,{boot:t,box:e,t:n,close:()=>m(void 0)}),s==="shortcuts"&&(0,v.jsx)(Kt,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:n("\u5173\u95ED","Close"),close:()=>m(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:Tt.map(d=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:d.keys.map(j=>(0,v.jsx)("kbd",{children:j},j))}),(0,v.jsx)("dd",{children:d.label})]},d.keys.join("+")+d.label))})}),it&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:it})]})}function xr(){return{inject:["slots","locale"],apply(t){let r=In(t),i=()=>(0,Tn.createElement)(yr,{useLocale:r.useLocale}),a=({size:e=19}={})=>(0,Tn.createElement)(F,{name:"post",size:e});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},i)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var fi=xr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
