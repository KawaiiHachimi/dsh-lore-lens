/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var pn=Object.defineProperty;var ur=Object.getOwnPropertyDescriptor;var fr=Object.getOwnPropertyNames;var mr=Object.prototype.hasOwnProperty;var hr=(r,n)=>{for(var i in n)pn(r,i,{get:n[i],enumerable:!0})},gr=(r,n,i,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let e of fr(n))!mr.call(r,e)&&e!==i&&pn(r,e,{get:()=>n[e],enumerable:!(a=ur(n,e))||a.enumerable});return r};var kr=r=>gr(pn({},"__esModule",{value:!0}),r);var ea={};hr(ea,{plugin:()=>Xr});module.exports=kr(ea);var wn=require("react");var qt=require("react");function Ln(r){let n=t=>r.locale.subscribe(t),i=()=>r.locale.getSnapshot();function a(t="auto"){let d=(0,qt.useSyncExternalStore)(n,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(t==="auto"?o:t).toLowerCase().startsWith("zh");return(0,qt.useCallback)((f,h)=>s?f:h,[s])}function e(t="auto"){let d=(0,qt.useSyncExternalStore)(n,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(t==="auto"?o:t).toLowerCase().startsWith("zh");return{t:(0,qt.useCallback)((h,m)=>s?h:m,[s]),locale:s?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function Mn(r,n,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return n("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return n("\u521A\u521A","just now");if(e<60)return n(`${e} \u5206\u949F\u524D`,`${e}m ago`);let t=Math.floor(e/60);if(t<24)return n(`${t} \u5C0F\u65F6\u524D`,`${t}h ago`);let d=Math.floor(t/24);return d===1?n("\u6628\u5929","yesterday"):d<30?n(`${d} \u5929\u524D`,`${d}d ago`):br(r)}function br(r){if(!r||!Number.isFinite(r))return"\u2014";let n=new Date(r),i=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}`}function Mt(r,n="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(n==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function $t(r){return!Number.isFinite(r)||r<0?"0 B":r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KiB`:`${(r/(1024*1024)).toFixed(1)} MiB`}var Y=require("react");var vr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,yr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),xr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Sn(r){let n=r.toLowerCase(),i=n.split("/").pop()??n;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Nn(r){let n=r.trim();return n.startsWith('"')&&n.endsWith('"')&&(n=n.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),n==="/dev/null"?n:n.startsWith("a/")||n.startsWith("b/")?n.slice(2):n}function wr(r){let n=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let d=0;d<n.length;d+=1){if(/^diff --git /.test(n[d])){i=d;break}if(/^--- /.test(n[d])&&d+2<n.length&&/^\+\+\+ /.test(n[d+1])&&/^@@ /.test(n[d+2])){i=d;break}}if(i<0){let d=n.findIndex(o=>/^@@ -\d/.test(o));if(d>=0){let o=d;for(;o>0&&(/^--- /.test(n[o-1])||/^\+\+\+ /.test(n[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=n.slice(0,i).join(`
`),e=n.slice(i).join(`
`),t=[];for(let d of a.split(`
`)){if(/^---\s*$/.test(d))break;t.push(d)}return{diffText:e,commitMessage:t.join(`
`).trim()}}function Cr(r){let n={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of a){let t=vr.exec(e.trim());if(t===null)continue;let d=t[1];if(!yr.has(d.toLowerCase()))continue;let o=xr[d.toLowerCase()]??d;n[o]===void 0&&(n[o]=[]),n[o].includes(t[2].trim())||n[o].push(t[2].trim())}return n}function Lr(r){let n='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(n).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let e=a[1],t=a[2];if(e===t)return{oldPath:e,newPath:t};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),t=o.slice(1).join(" b/"),{oldPath:e,newPath:t}):{oldPath:e,newPath:t}}}function Tn(r){let n=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=wr(n),e=Cr(n);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let d=15e5,o=i.length>d,s=(o?i.slice(0,d):i).split(`
`),f=[],h,m,k=0,y=0,C=!1,I=!1,B=()=>{h!==void 0&&f.push(h),h=void 0,m=void 0},x=(M,l)=>{B();let g=l==="/dev/null"?M:l,R={oldPath:M,newPath:l,path:g,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Sn(g)};return h=R,C=!1,I=!1,R};for(let M=0;M<s.length;M+=1){let l=s[M];if(l.startsWith("diff --git ")){let N=Lr(l),$=N?.oldPath??"unknown",Z=N?.newPath??"unknown";x($,Z).headerLines.push(l);continue}if(l.startsWith("--- ")&&M+1<s.length&&s[M+1].startsWith("+++ ")){let N=Nn(l.slice(4).split("	")[0]),$=Nn(s[M+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!I?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&N==="/dev/null"?h.oldPath:N,h.newPath=$,h.path=$==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:N:$,h.language=Sn(h.path)):x(N,$),I=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(l),h.headerLines.push(s[M+1])),M+=1;continue}if(h===void 0)if(/^@@ -\d/.test(l))x("unknown","unknown");else continue;let g=h;if(g===void 0)continue;if(l.startsWith("new file mode")){g.status="added",g.headerLines.push(l);continue}if(l.startsWith("deleted file mode")){g.status="removed",g.headerLines.push(l);continue}if(l.startsWith("rename from ")){g.status="renamed",g.oldPath=l.slice(12).trim(),g.headerLines.push(l);continue}if(l.startsWith("rename to ")){g.status="renamed",g.newPath=l.slice(10).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("copy from ")){g.status="copied",g.oldPath=l.slice(10).trim(),g.headerLines.push(l);continue}if(l.startsWith("copy to ")){g.status="copied",g.newPath=l.slice(8).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("GIT binary patch")||l.startsWith("Binary files ")&&l.endsWith(" differ")){g.isBinary=!0,g.status="binary",g.headerLines.push(l),C=!0;continue}if(C){g.headerLines.length<40&&g.headerLines.push(l);continue}if(l.startsWith("index ")||l.startsWith("similarity index ")||l.startsWith("dissimilarity index ")||l.startsWith("old mode ")||l.startsWith("new mode ")){g.headerLines.push(l);continue}let R=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(l);if(R!==null){m={oldStart:Number(R[1]),oldLines:R[2]===void 0?1:Number(R[2]),newStart:Number(R[3]),newLines:R[4]===void 0?1:Number(R[4]),header:R[5].trim(),lines:[]},g.hunks.push(m),k=m.oldStart,y=m.newStart;continue}if(m!==void 0){if(k>=m.oldStart+m.oldLines&&y>=m.newStart+m.newLines&&!l.startsWith("\\")){m=void 0;continue}if(l.startsWith("+")&&!l.startsWith("+++ ")){let N=l.slice(1);m.lines.push({type:"+",text:N,newNo:y}),y+=1,g.additions+=1}else if(l.startsWith("-")&&!l.startsWith("--- ")){let N=l.slice(1);m.lines.push({type:"-",text:N,oldNo:k}),k+=1,g.deletions+=1}else if(l.startsWith(" ")){let N=l.slice(1);m.lines.push({type:" ",text:N,oldNo:k,newNo:y}),k+=1,y+=1}else l.startsWith("\\")?m.lines.push({type:"\\",text:l.slice(1).trim()}):l===""&&(m.lines.push({type:" ",text:"",oldNo:k,newNo:y}),k+=1,y+=1)}}B();let z=new Map;for(let M of f){let l=z.get(M.path);if(!l){z.set(M.path,M);continue}l.hunks.push(...M.hunks),l.headerLines.push(...M.headerLines),l.additions+=M.additions,l.deletions+=M.deletions,l.isBinary||=M.isBinary}let K=[...z.values()],E=0,L=0;for(let M of K)E+=M.additions,L+=M.deletions,M.status==="added"&&(M.oldPath="/dev/null"),M.status==="removed"&&(M.newPath="/dev/null"),M.isBinary&&(M.language="binary");for(let M of K)M.status==="modified"&&M.hunks.length===0&&M.headerLines.some(l=>l.startsWith("rename from"))&&(M.status="renamed");return{isPatch:!0,files:K,additions:E,deletions:L,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function Rn(r){let n=r.mail;if(!n?.patch?.isPatch||(n.parserVersion??0)>=3)return r;let i=n.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return r;let a=n.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let c=o.index+o[0].length,s=a.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===n.id.toLowerCase()){a=a.slice(0,o.index);break}}let t=Tn(a);if(!t.isPatch)return r;let d={files:t.files.map(o=>o.path),additions:t.additions,deletions:t.deletions};return{...r,summary:{...r.summary,...d},mail:{...n,...d,bodyText:a,patch:t}}}var Rt=class extends Error{code;detail;constructor(n,i="lore-lens/error",a){super(n),this.name="ApiError",this.code=i,this.detail=a}};async function Mr(r,n){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${n} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${n} failed`,e?.code??"lore-lens/rpc")}return a.value}async function re(r,n={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:n}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let t=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${t}`,"lore-lens/network",t)}return Mr(a,r)}async function lt(r,n){return Rn(await re("mail.get",r,n))}async function Ft(r,n,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let f=s instanceof Error?s.message:String(s);throw new Rt(`Unable to reach Lore Lens backend: ${f}`,"lore-lens/network",f)}if(!a.ok||!a.body){let s=await a.text().catch(()=>""),f=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let m=JSON.parse(s);m.error?.message&&(f=m.error.message),m.error?.code&&(h=m.error.code)}catch{s.trim()!==""&&(f=s.trim().slice(0,400))}n.onError?.({code:h,message:f});return}let e=a.body.getReader(),t=new TextDecoder,d="",o=!1,c=s=>{let f="message",h=[];for(let k of s.split(`
`)){let y=k.replace(/\r$/,"");y.startsWith("event:")?f=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let m;try{m=JSON.parse(h.join(`
`))}catch{m={text:h.join(`
`)}}f==="meta"?n.onMeta?.(m):f==="delta"?n.onDelta?.(typeof m.text=="string"?m.text:""):f==="done"?(o=!0,n.onDone?.(m)):f==="error"&&(o=!0,n.onError?.(m))};try{for(;;){let{done:s,value:f}=await e.read();if(s)break;d+=t.decode(f,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(d))!==null;){let m=d.slice(0,h.index);d=d.slice(h.index+h[0].length),c(m)}}d+=t.decode(),d.trim()&&c(d),!o&&!i?.aborted&&n.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;n.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function Xt(r,n,i="text/plain;charset=utf-8"){let a=new Blob([n],{type:i}),e=URL.createObjectURL(a),t=document.createElement("a");t.href=e,t.download=r,t.rel="noopener",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function xt(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let n=document.createElement("textarea");n.value=r,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let i=document.execCommand("copy");return n.remove(),i}catch{return!1}}var St=require("react");var In={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var be=require("react/jsx-runtime");function q({name:r,size:n=16,filled:i=!1}){let a=In[r];return(0,be.jsx)("svg",{"aria-hidden":"true",width:n,height:n,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,t)=>e.tag==="circle"?(0,be.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},t):e.tag==="ellipse"?(0,be.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},t):(0,be.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},t))})}function qe({children:r,title:n}){return(0,be.jsxs)("summary",{className:"kp-disclosure",title:n,children:[(0,be.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,be.jsx)(q,{name:"right",size:15})}),r]})}function Vt({expanded:r,onClick:n,children:i}){return(0,be.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:n,children:(0,be.jsxs)("span",{className:"kp-disclosure-label",children:[(0,be.jsx)(q,{name:"right",size:13}),i]})})}function wt({open:r,children:n}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(r);return(0,St.useLayoutEffect)(()=>{let t=i.current;if(t.inert=!r,r){e(!0);return}if(!a)return;let d=t.getAnimations?.()??[];if(!d.length){e(!1);return}let o=!1;return Promise.allSettled(d.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,a]),(0,be.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,be.jsx)("div",{children:(r||a)&&n})})}function fe({icon:r,label:n,className:i,onClick:a,active:e,expanded:t,disabled:d,count:o,type:c="button"}){return(0,be.jsxs)("button",{type:c,className:"kp-tool"+(i?" "+i:""),"aria-label":o?n+" ("+o+")":n,title:o?n+" ("+o+")":n,"aria-pressed":e,"aria-expanded":t,disabled:d,onClick:a,children:[(0,be.jsx)(q,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,be.jsx)("small",{"aria-hidden":"true",children:o})]})}function _t({title:r,close:n,children:i}){let a=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let e=a.current;return e.showModal(),()=>e.close()},[]),(0,be.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:n,onClick:e=>{e.target===a.current&&n()},children:(0,be.jsxs)("div",{children:[(0,be.jsxs)("header",{children:[(0,be.jsx)("h2",{children:r}),(0,be.jsx)(fe,{label:"\u5173\u95ED / Close",icon:"close",onClick:n})]}),i]})})}var Sr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function en({type:r,t:n,version:i}){return(0,be.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,be.jsx)(q,{name:Sr[r],size:13}),Nr(r,n),i?" v"+i:""]})}function Nr(r,n){switch(r){case"patch":return n("\u8865\u4E01","Patch");case"rfc":return n("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return n("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return n("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return n("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return n("\u8BC4\u5BA1","Review");default:return n("\u8BA8\u8BBA","Discussion")}}var Tr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function un(r,n,i){let a=r===void 0?void 0:Tr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:n}function ie(r,n){if(r instanceof Rt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return n?n(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return un(r.code,r.message,n)}return r instanceof Error?r.message:String(r)}function Rr(r,n){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==n.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Kt(r){let n=r.kind==="topic"?r:r.summary,i=n.baseSubject||n.subject,a=Rr(n.excerpt,i),e;if(r.kind==="topic"){let t=r.messages.find(d=>d.id===r.latestId);if(a&&t?.inReplyTo&&t.id!==r.rootId&&t.excerpt===n.excerpt&&(e="reply"),!a){let d=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);d&&(a=d.baseSubject,e="part")}}return{activity:r.activity,preview:a,previewSource:e,filePath:n.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||n.files?.length||0),additions:n.additions,deletions:n.deletions,authorEmail:n.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(t=>t.id),...(r.parts??[]).map(t=>t.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(t=>t.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:n.list,title:i,author:n.fromName||n.fromEmail,date:n.date,type:n.type,version:n.patchVersion,parts:n.patchTotal,replies:r.replyCount}}function Dn(r){return{rows:r.items.map(Kt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function fn(r){let n=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${n(r.getMonth()+1)}-${n(r.getDate())}`}function An(r,n){let i=fn(r),a=new Date(r);a.setDate(a.getDate()-1);let e=fn(a),t=new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return d=>{let o=new Date(d);if(!d||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=fn(o),s=c===i?n==="zh"?"\u4ECA\u5929":"Today":c===e?n==="zh"?"\u6628\u5929":"Yesterday":c,f=t.format(o);return{heading:s,label:c===i||c===e?s+" "+f:c,full:c+" "+f,iso:o.toISOString()}}}function Ut(r,n,i){return Math.round(Math.max(n,Math.min(r,i)))}function Pn(r,n,i,a,e){let t=Math.max(0,r-30),o=r<=730||t<600+(n?0:240),c=i&&!o,s=Math.max(240,Math.min(520,t-360-(c?240:0))),f=Ut(a??r*.31,240,s),h=t-(n?0:f),m=Math.max(240,Math.min(480,h-360)),k=Ut(e??h*.32,240,m);return{inbox:f,ai:k,overlay:o,aiMax:m,inboxMax:c?Math.min(s,t-360-k):s}}var tn=require("react");var En=require("react/jsx-runtime");function mn({label:r,size:n,min:i,max:a,reverse:e=!1,resize:t,dragging:d}){let o=(0,tn.useRef)();(0,tn.useEffect)(()=>()=>{o.current&&d(!1)},[d]);function c(){let s=o.current;s&&(o.current=void 0,t(s.last,!0),d(!1))}return(0,En.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":n,"aria-valuetext":n+" px",onDoubleClick:()=>t(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:n,last:n},d(!0))},onPointerMove:s=>{let f=o.current;!f||f.id!==s.pointerId||(f.last=Ut(f.start+(e?-1:1)*(s.clientX-f.x),i,a),t(f.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let f=s.shiftKey?32:12,h=e?-1:1,m;if(s.key==="Home")m=i;else if(s.key==="End")m=a;else if(s.key==="ArrowLeft")m=n-f*h;else if(s.key==="ArrowRight")m=n+f*h;else return;s.preventDefault(),t(Ut(m,i,a),!0)}})}var nn=require("react");function zn(){let r,n=!1,i=0,a=!1,e=-1/0;function t(o){n=o.scrollTop<=1,i=0,r=void 0,a=!1}function d(o,c,s){if(!o||a||c.clientHeight<=0)return;let f=o<0?"newer":"older";if(r!==f&&(i=0),r=f,i=(f==="newer"?n&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?i+Math.abs(o):0,!(i<s))return a=!0,f}return{beginTouch(o){t(o),e=-1/0},touch(o,c){return d(o,c,42)},wheel(o,c,s){let f=o<0?"newer":"older";return(s-e>180||r&&r!==f)&&t(c),e=s,d(o,c,24)}}}function jn(r,n,i){let a=(0,nn.useRef)(i);a.current=i,(0,nn.useEffect)(()=>{let e=r.current;if(!e)return;let t=zn(),d;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let y=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,C=t.wheel(k.deltaY*y,e,k.timeStamp);C&&a.current(C)}function c(k){let y=k.touches[0];d=k.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,d&&t.beginTouch(e)}function s(k){if(!d||!k||k.identifier!==d.id)return;let y=d.lastY-k.clientY;if(d.lastY=k.clientY,Math.abs(k.clientX-d.x)>Math.abs(k.clientY-d.y))return;let C=t.touch(y,e);C&&a.current(C)}function f(k){if(k.touches.length!==1){d=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),d=void 0}function m(){d=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",f,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",m),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",f),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",m)}},[r,n])}function rn(r){return r==="favorite"||r==="patch"||r==="unread"||r==="watch"?r:"all"}var W=require("react");var Hn="lore-lens/",Dr="kernel-post/";function et(r,n){try{let i=localStorage.getItem(Hn+r)??localStorage.getItem(Dr+r);return i===null?n:JSON.parse(i)??n}catch{return n}}function Fe(r,n){try{localStorage.setItem(Hn+r,JSON.stringify(n))}catch{}}function an(r,n){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+n}function Qt(r){let n={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return n;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let t=e[1],d=e[2]??e[3];if(!n[t]&&(t==="author"||(t==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(d))){n[t]=d;continue}}i.push(a)}return n.text=i.join(" "),n}function on(r){let n=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[n.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...n].filter(Boolean).join(" ").trim()}function Ar(r){let n={...r,...et("view/"+r.id,{})};return{...n,query:n.query,readFilter:rn(n.readFilter)}}function Yt(r){return r.filter(n=>!n.builtin).map(Ar)}function qn(r,n,i=8){let a=n.trim();return a===""?r.slice(0,i):[a,...r.filter(e=>e!==a)].slice(0,i)}function sn(r){re("ui.save",r).catch(()=>{})}function Fn(r,n=ie){let[i,a]=(0,W.useState)(r.settings),[e,t]=(0,W.useState)(r.ui.selectedList||""),[d,o]=(0,W.useState)(rn(r.ui.readFilter)),[c,s]=(0,W.useState)(r.ui.searchQuery||""),[f,h]=(0,W.useState)(c),[m,k]=(0,W.useState)(r.ui.listMode||i.listMode),[y,C]=(0,W.useState)(r.ui.compact===!0),[I,B]=(0,W.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{},watch:r.flags.watch??{}})),[x,z]=(0,W.useState)([]),[K]=(0,W.useState)(()=>et("reading",void 0)),[E,L]=(0,W.useState)(K?.row),[M,l]=(0,W.useState)(r.ui.diffMode||r.settings.diffMode),[g,R]=(0,W.useState)(Yt(r.views)),[N,$]=(0,W.useState)(r.sync),[Z,w]=(0,W.useState)({}),[_,V]=(0,W.useState)({}),[u,D]=(0,W.useState)("list"),pe=(0,W.useRef)(),ae=(0,W.useRef)(new Map),rt=(0,W.useRef)(x);rt.current=x;let Te=(0,W.useRef)(!0),[Re,Ke]=(0,W.useState)(0),[Ie,Oe]=(0,W.useState)(!1),[Pe,at]=(0,W.useState)(!1),[dt,kt]=(0,W.useState)(""),[bt,Ce]=(0,W.useState)(""),[Ee,se]=(0,W.useState)(""),[ce,ge]=(0,W.useState)([]),[P,G]=(0,W.useState)(!1),[ue,le]=(0,W.useState)(r.sync.pendingNew),[We,Ue]=(0,W.useState)(r.sync.lastSyncAt),[Qe,pt]=(0,W.useState)(!1),[Ot,Je]=(0,W.useState)(),[Ye,it]=(0,W.useState)(!1),[Me,mt]=(0,W.useState)(()=>{let U=et("search-history",[]);return Array.isArray(U)?U.filter(Q=>typeof Q=="string").slice(0,8):[]}),ot=(0,W.useRef)(),Pt=(0,W.useRef)(r.ui.selectedId),vt=(0,W.useRef)(),$e=(0,W.useRef)(),Se=(0,W.useRef)(),Ve=(0,W.useRef)(),Ct=(0,W.useRef)(),ze=(0,W.useRef)(!0),xe=JSON.stringify([e,c,m,d]),je=(0,W.useRef)(xe);je.current=xe,(0,W.useEffect)(()=>{let U=setTimeout(()=>s(f.trim()),240);return()=>clearTimeout(U)},[f]);let Et=U=>{h(U),s(U.trim()),p(U)};function p(U){U.trim()!==""&&mt(Q=>{let O=qn(Q,U);return Fe("search-history",O),O})}(0,W.useEffect)(()=>{sn({selectedList:e,searchQuery:c,readFilter:d,listMode:m,compact:y})},[e,c,d,m,y]);let A=(0,W.useCallback)(async(U=!1,Q=!1)=>{if(U&&(Se.current||$e.current||!ot.current))return;Se.current?.abort();let O=new AbortController;Se.current=O,Oe(!0),Ce("");try{async function ee(Ae,ht){let st=await re("list.query",{projection:"reader-v3",list:e,query:c,mode:m,readFilter:d,limit:i.pageSize,cursor:Ae,loadOlder:ht,includeNew:!1},O.signal);return"rows"in st?st:Dn(st)}let H=await ee(U?ot.current:null,U);if(O.signal.aborted||je.current!==xe)return;let he=ae.current.get(xe),Xe=[...H.rows],He=Q&&he?.rows[0],yt=new Set;for(;He&&H.cursor&&H.rows.length&&!yt.has(H.cursor);){let Ae=H.rows[H.rows.length-1];if(Ae.date<He.date||Ae.date===He.date&&Ae.key.localeCompare(He.key)>=0)break;if(yt.add(H.cursor),H=await ee(H.cursor,!1),O.signal.aborted||je.current!==xe)return;Xe.push(...H.rows)}let jt=he?.rows??[],Ht=Q&&jt.length>0,Jt=new Map((U||Ht?jt:[]).map(Ae=>[Ae.key,Ae]));for(let Ae of Xe)Jt.set(Ae.key,Ae);let Wt=[...Jt.values()].sort((Ae,ht)=>ht.date-Ae.date||Ae.key.localeCompare(ht.key));if(U&&!Xe.length&&H.olderError)return D("older"),Ce(H.olderError),!1;let dn=Ht?he?.cursor:H.cursor,Cn=Ht?he.more:H.hasMore&&!!dn;if(ot.current=dn,ae.current.set(xe,{rows:Wt,cursor:dn,more:Cn}),ae.current.size>12&&ae.current.delete(ae.current.keys().next().value),z(Wt),kt(xe),at(Cn),le(H.pending),Te.current){Te.current=!1;let Ae=Pt.current;if(!K?.row&&Ae&&!Wt.some(ht=>ht.id===Ae)){let ht=await re("mail.get",{id:Ae,fetch:!1},O.signal);if(!O.signal.aborted&&ht.mail){let st=ht.summary;L(pr=>pr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!K?.row&&!c&&d==="all"&&L(ht=>ht??Wt.find(st=>st.id===Ae)??Wt[0])}return!0}catch(ee){O.signal.aborted||(D(U?"older":"list"),Ce(n(ee)))}finally{Se.current===O&&(Se.current=void 0,Oe(!1))}},[e,c,d,m,i.pageSize,i.hideBots,xe,K,n]);(0,W.useEffect)(()=>{$e.current?.abort(),$e.current=void 0;let U=ae.current.get(xe);z(U?.rows??[]),kt(U?xe:""),at(U?.more??!1),ot.current=U?.cursor,Ve.current?.abort(),Ve.current=void 0,V({}),pt(!1),Je(void 0),it(!1)},[xe]),(0,W.useEffect)(()=>(A(!1,!!ae.current.get(xe)),()=>Se.current?.abort()),[A,Re]),(0,W.useEffect)(()=>{E&&sn({selectedId:E.id})},[E?.id]);let X=e?[e]:i.watchedLists;async function ke(U=!1){if(!c||Ve.current)return;let Q=new AbortController;Ve.current=Q,pt(!0),Je(void 0),Ce(""),p(c);let O={..._};try{for(let H of X){if(Q.signal.aborted)return;if(!(U&&!O[H]?.error)&&!(O[H]&&!O[H].error&&O[H].next===void 0)){Je(H);try{let he=await re("search.remote",{query:c,lists:[H],offset:O[H]?.next??0,limit:i.pageSize},Q.signal);if(Q.signal.aborted)return;if(he.error)throw new Error(he.error);O[H]={next:he.nextOffset}}catch(he){if(Q.signal.aborted)return;O[H]={next:O[H]?.next??0,error:n(he)}}if(Q.signal.aborted)return;V({...O})}}if(Q.signal.aborted)return;let ee=X.filter(H=>O[H]?.error);it(X.every(H=>!!O[H]&&!O[H].error&&O[H].next===void 0)),pt(!1),Ve.current=void 0,await A(!1,!0),ee.length&&je.current===xe&&(D("remote"),Ce(ee.map(H=>H+" \xB7 "+O[H].error).join(" | ")))}finally{Ve.current===Q&&(Ve.current=void 0,ze.current&&(pt(!1),Je(void 0)))}}let _e=(0,W.useCallback)(()=>{Ve.current?.abort(),Ve.current=void 0,pt(!1),Je(void 0),it(!1)},[]),Le=(0,W.useCallback)(U=>{if(vt.current)return vt.current;let Q=new AbortController;Ct.current=Q,G(!0);let O=U??[...new Set([...i.watchedLists,...e?[e]:[]])],ee=re("sync.run",{lists:O},Q.signal).then(H=>{if(Q.signal.aborted)return;se(H.errors.join(" \xB7 "));let he=O.filter(He=>H.errors.some(yt=>yt.startsWith(He+":")));ge(H.errors.length===0?[]:he.length>0?he:O),$(H.status),w(He=>{let yt={...He};for(let jt of O){delete yt[jt];let Ht=H.errors.find(Jt=>Jt.startsWith(jt+":"));Ht&&(yt[jt]=Ht)}return yt}),Ue(H.status.lastSyncAt),le(H.status.pendingNew);let Xe=JSON.parse(je.current)[3]==="favorite";return H.fetched&&(!rt.current.length||Xe)&&!$e.current&&Ke(He=>He+1),H}).catch(H=>{Q.signal.aborted||(se(n(H)),ge(O))}).finally(()=>{Ct.current===Q&&(vt.current=void 0,Ct.current=void 0,ze.current&&G(!1))});return vt.current=ee,ee},[e,i.watchedLists,n]);(0,W.useEffect)(()=>{let U=!1;async function Q(){vt.current&&await vt.current,U||await Le()}Q();let O=setInterval(()=>{document.hidden||Le()},i.syncIntervalMinutes*6e4);return()=>{U=!0,clearInterval(O)}},[Le,i.syncIntervalMinutes]),(0,W.useEffect)(()=>(ze.current=!0,()=>{ze.current=!1,Ct.current?.abort(),Ve.current?.abort(),$e.current?.abort()}),[]);let Ge=(0,W.useRef)(Promise.resolve()),Lt=(0,W.useCallback)((U,Q)=>(Ge.current=Ge.current.then(async()=>{let O=await re("flags.set",{id:U,kind:"favorite",value:Q});if(ze.current){B(O.flags);for(let ee of ae.current.keys()){let[,H,,he]=JSON.parse(ee);(he==="favorite"||/is:(?:starred|favorite)/.test(H))&&ae.current.delete(ee)}/favorite|is:starred/.test(je.current)&&Ke(ee=>ee+1)}}).catch(O=>{ze.current&&(D("flag"),pe.current=()=>{Lt(U,Q)},Ce(n(O)))}),Ge.current),[n]),Nt=(0,W.useCallback)((U,Q=!0)=>{let O=(Array.isArray(U)?U:[U]).filter(ee=>ee.trim()!=="");return O.length===0?Promise.resolve():(B(ee=>{let H={...ee.read??{}},he=Date.now();for(let Xe of O){let He=Xe.toLowerCase();Q?H[He]=he:delete H[He]}return{...ee,read:H}}),re("flags.set",{ids:O,kind:"read",value:Q}).then(ee=>{if(!ze.current)return;B(ee.flags);let[,H,,he]=JSON.parse(je.current);if(he==="unread"||/is:(?:unread|read)\b/i.test(H)){for(let Xe of ae.current.keys()){let[,He,,yt]=JSON.parse(Xe);(yt==="unread"||/is:(?:unread|read)\b/i.test(He))&&ae.current.delete(Xe)}Ke(Xe=>Xe+1)}}).catch(ee=>{ze.current&&Ce(n(ee))}))},[n]),zt=(0,W.useCallback)(async()=>{try{let[U,Q,O,ee]=JSON.parse(je.current),H=await re("read.markAll",{...U?{list:U}:{},query:Q??"",mode:O,readFilter:ee});if(!ze.current)return;B(H.flags);for(let he of ae.current.keys()){let[,Xe,,He]=JSON.parse(he);(He==="unread"||/is:(?:unread|read)\b/i.test(Xe))&&ae.current.delete(he)}(ee==="unread"||/is:(?:unread|read)\b/i.test(Q??""))&&Ke(he=>he+1)}catch(U){ze.current&&Ce(n(U))}},[n]),Tt=(0,W.useCallback)((U,Q)=>(B(O=>{let ee={...O.watch??{}},H=U.toLowerCase();return Q?ee[H]=Date.now():delete ee[H],{...O,watch:ee}}),re("flags.set",{id:U,kind:"watch",value:Q}).then(O=>{if(!ze.current)return;B(O.flags);let[,,,ee]=JSON.parse(je.current);if(ee==="watch"){for(let H of ae.current.keys()){let[,,,he]=JSON.parse(H);he==="watch"&&ae.current.delete(H)}Ke(H=>H+1)}}).catch(O=>{ze.current&&Ce(n(O))})),[n]),T=(0,W.useCallback)(U=>{ae.current.clear(),z([]),le(U.pendingNew),$(U),Ke(Q=>Q+1)},[]);async function J(U=!1){if($e.current||Se.current||Ve.current||je.current!==xe)return!1;let Q=new AbortController;$e.current=Q;try{let O=ue;if(U&&!O){let ee=await Le(e?[e]:void 0);if(!ee||Q.signal.aborted||je.current!==xe||(O=ee.status.pendingNew,!O&&!ee.ok))return!1}return O&&await re("sync.applyNew",{},Q.signal),Q.signal.aborted||je.current!==xe?!1:!!await A(!1,!0)}catch(O){return!Q.signal.aborted&&je.current===xe&&(D("new"),Ce(n(O))),!1}finally{$e.current===Q&&($e.current=void 0)}}function me(U){U.hideBots!==i.hideBots&&ae.current.clear(),a(U)}return{settings:i,bookmark:K,diffMode:M,setDiffMode:l,views:g,setViews:R,status:N,scopeErrors:Z,remoteState:_,remoteLists:X,applyQuery:Et,retry:()=>u==="remote"?ke(!0):u==="new"?J():u==="flag"?pe.current?.():A(u==="older"),applySettings:me,scope:e,setScope:t,filter:d,setFilter:o,query:c,draft:f,setDraft:h,mode:m,setMode:k,compact:y,setCompact:C,flags:I,favorite:Lt,markRead:Nt,markAllRead:zt,watch:Tt,cacheCleared:T,rows:x,loadedKey:dt,selected:E,setSelected:L,load:A,more:Pe,busy:Ie,error:bt,syncError:Ee,failedLists:ce,sync:Le,syncing:P,lastSync:We,pending:ue,showNew:J,searchArchive:ke,cancelSearch:_e,searching:Qe,searchingList:Ot,remoteDone:Ye,searchHistory:Me,listKey:xe}}var ve=require("react");var v=require("react/jsx-runtime");function Bn({boot:r,knownLists:n=r.knownLists,box:i,t:a,close:e}){let[t,d]=(0,ve.useState)(i.settings),[o,c]=(0,ve.useState)("archives"),[s,f]=(0,ve.useState)(""),[h,m]=(0,ve.useState)(""),k=n.filter(u=>!t.watchedLists.includes(u)&&u.toLowerCase().includes(s.trim().toLowerCase())),[y,C]=(0,ve.useState)(""),[I,B]=(0,ve.useState)(!1),[x,z]=(0,ve.useState)(""),[K,E]=(0,ve.useState)(!1),[L,M]=(0,ve.useState)(),[l,g]=(0,ve.useState)(),[R,N]=(0,ve.useState)();(0,ve.useEffect)(()=>{if(o!=="reading")return;let u=new AbortController;return re("models.list",{},u.signal).then(D=>{u.signal.aborted||M(D)}).catch(D=>{u.signal.aborted||C(ie(D,a))}),()=>u.abort()},[o]),(0,ve.useEffect)(()=>{if(o!=="storage")return;let u=new AbortController;return re("cache.stats",{},u.signal).then(D=>{u.signal.aborted||g(D)}).catch(D=>{u.signal.aborted||C(ie(D,a))}),()=>u.abort()},[o]);let $=(u,D)=>d(pe=>({...pe,[u]:D}));function Z(u){let D=u.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(D)){C(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!t.watchedLists.includes(D)){if(t.watchedLists.length>=20){C(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}$("watchedLists",[...t.watchedLists,D])}f(""),m(""),C("")}async function w(){B(!0),C("");try{let u=await re("settings.update",{settings:t});i.applySettings(u.settings),e()}catch(u){C(ie(u,a))}finally{B(!1)}}async function _(u){E(!0),z("");try{let D=await re("providers.probe",{providerId:u,config:t});z(D.probe.message)}catch(D){z(ie(D,a))}finally{E(!1)}}async function V(u){let D=u==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):u==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(D)){N(u),C("");try{let pe=await re("cache.clear",{scope:u});g(pe.cache),u!=="ai"&&i.cacheCleared(pe.sync)}catch(pe){C(ie(pe,a))}finally{N(void 0)}}}return(0,v.jsxs)(_t,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,v.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([u,D])=>(0,v.jsx)("button",{"aria-pressed":o===u,onClick:()=>c(u),children:D},u))}),(0,v.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"kp-archive-picker",children:[(0,v.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,v.jsx)("input",{value:s,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:u=>{f(u.target.value),m("")},onKeyDown:u=>{u.key==="Enter"&&!u.nativeEvent.isComposing&&s.trim()&&(u.preventDefault(),Z(s))}})]}),(0,v.jsxs)("div",{className:"kp-input-pair",children:[(0,v.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:u=>m(u.target.value),children:[(0,v.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(u=>(0,v.jsx)("option",{value:u,children:u},u))]}),(0,v.jsx)("button",{onClick:()=>Z(h||s),disabled:!h&&!s.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!t.watchedLists.length&&(0,v.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:t.watchedLists.map(u=>(0,v.jsxs)("li",{children:[(0,v.jsx)(q,{name:"inbox"}),(0,v.jsx)("span",{children:u}),(0,v.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+u,onClick:()=>$("watchedLists",t.watchedLists.filter(D=>D!==u)),children:(0,v.jsx)(q,{name:"close",size:14})})]},u))}),(0,v.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,v.jsx)("input",{type:"number",min:"1",max:"1440",value:t.syncIntervalMinutes,onChange:u=>$("syncIntervalMinutes",Number(u.target.value))})]})]}),o==="reading"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,v.jsxs)("select",{value:t.locale,onChange:u=>$("locale",u.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,v.jsxs)("select",{value:t.aiLanguage,onChange:u=>$("aiLanguage",u.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,v.jsxs)("select",{value:JSON.stringify([t.aiProvider,t.aiModel]),onChange:u=>{let[D,pe]=JSON.parse(u.target.value);d(ae=>({...ae,aiProvider:D,aiModel:pe}))},children:[(0,v.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(L?.defaultSelection?" \xB7 "+L.defaultSelection.model:"")}),t.aiModel&&!L?.models.some(u=>u.provider===t.aiProvider&&u.id===t.aiModel)&&(0,v.jsx)("option",{value:JSON.stringify([t.aiProvider,t.aiModel]),children:t.aiModel}),L?.models.map(u=>(0,v.jsxs)("option",{value:JSON.stringify([u.provider,u.id]),children:[u.providerName," \xB7 ",u.name]},u.provider+"/"+u.id))]})]}),(0,v.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,v.jsxs)("select",{value:t.aiReasoningEffort,onChange:u=>$("aiReasoningEffort",u.target.value),children:[(0,v.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,v.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,v.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.hideBots,onChange:u=>$("hideBots",u.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.loadRemoteImages,onChange:u=>$("loadRemoteImages",u.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(u=>{let D=i.status.cursors[u];return(0,v.jsxs)("li",{children:[(0,v.jsx)("b",{children:u})," ",(0,v.jsx)("span",{children:D?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,v.jsx)("small",{children:i.scopeErrors[u]||(D?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(D.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},u)})}),(0,v.jsxs)("details",{children:[(0,v.jsx)(qe,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,v.jsxs)("select",{value:t.primarySource,onChange:u=>$("primarySource",u.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,v.jsxs)("select",{value:t.fallbackSource,onChange:u=>$("fallbackSource",u.target.value),children:[(0,v.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:["HTTP URL",(0,v.jsx)("input",{type:"url",value:t.http.baseUrl,onChange:u=>$("http",{...t.http,baseUrl:u.target.value})})]}),(0,v.jsxs)("label",{children:["NNTP",(0,v.jsx)("input",{value:t.nntp.host,onChange:u=>$("nntp",{...t.nntp,host:u.target.value})})]}),(0,v.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,v.jsx)("input",{type:"number",min:"1",max:"65535",value:t.nntp.port,onChange:u=>$("nntp",{...t.nntp,port:Number(u.target.value)})})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.nntp.tls,onChange:u=>$("nntp",{...t.nntp,tls:u.target.checked})}),"TLS"]}),(0,v.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(u=>(0,v.jsxs)("button",{disabled:K,onClick:()=>_("lore-"+u),children:[a("\u6D4B\u8BD5 ","Test "),u.toUpperCase()]},u))}),x&&(0,v.jsx)("p",{role:"status",children:x})]})]})]}),o==="storage"&&(0,v.jsx)(v.Fragment,{children:l?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"kp-cache-dir",title:l.dataDir,children:l.dataDir}),(0,v.jsxs)("dl",{className:"kp-cache-stats",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,v.jsx)("dd",{children:l.mailCount})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,v.jsxs)("dd",{children:[l.rawCount," \xB7 ",$t(l.rawBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,v.jsx)("dd",{children:$t(l.parsedBytes)})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,v.jsxs)("dd",{children:[l.aiCount," \xB7 ",$t(l.aiBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,v.jsx)("dd",{children:l.favorites})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,v.jsx)("dd",{children:$t(l.totalBytes)})]})]}),(0,v.jsxs)("div",{className:"kp-cache-actions",children:[(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{V("ai")},children:R==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{V("mails")},children:R==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,v.jsx)("button",{type:"button",className:"kp-danger",disabled:!!R,onClick:()=>{V("all")},children:R==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,v.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,v.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,v.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,v.jsx)("button",{className:"kp-primary",onClick:w,disabled:I||!t.watchedLists.length||t.syncIntervalMinutes<1||t.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function On({box:r,t:n,close:i}){let a=Qt(r.draft),[e,t]=(0,ve.useState)(a.text),[d,o]=(0,ve.useState)(a.author),[c,s]=(0,ve.useState)(a.type),[f,h]=(0,ve.useState)(a.since),[m,k]=(0,ve.useState)(r.scope),[y,C]=(0,ve.useState)(r.filter),[I,B]=(0,ve.useState)(r.mode),{views:x,setViews:z}=r,[K,E]=(0,ve.useState)(""),[L,M]=(0,ve.useState)(""),l=on({text:e,author:d,type:c,since:f});function g(){r.setMode(I),r.applyQuery(l),r.setScope(m),r.setFilter(y),i()}async function R(){try{let N=await re("views.save",{name:K,query:l||"since:1970-01-01",mode:I,scope:m,readFilter:y});Fe("view/"+N.view.id,{scope:m,readFilter:y,query:l}),z(Yt(N.views)),E("")}catch(N){M(ie(N,n))}}return(0,v.jsxs)(_t,{title:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[n("\u663E\u793A\u65B9\u5F0F","Group by"),(0,v.jsxs)("select",{value:I,onChange:N=>B(N.target.value),children:[(0,v.jsx)("option",{value:"topic",children:n("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,v.jsx)("option",{value:"mail",children:n("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,v.jsx)("option",{value:"patch",children:n("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,v.jsxs)("details",{open:!!e,children:[(0,v.jsx)(qe,{children:n("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,v.jsxs)("label",{children:[n("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,v.jsx)("input",{value:e,onChange:N=>t(N.target.value)})]})]}),(0,v.jsxs)("label",{children:[n("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,v.jsx)("input",{value:d,onChange:N=>o(N.target.value)})]}),(0,v.jsxs)("div",{className:"kp-two",children:[(0,v.jsxs)("label",{children:[n("\u7C7B\u578B","Type"),(0,v.jsxs)("select",{value:c,onChange:N=>s(N.target.value),children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8","All")}),(0,v.jsx)("option",{value:"patch",children:"Patch"}),(0,v.jsx)("option",{value:"rfc",children:"RFC"}),(0,v.jsx)("option",{value:"pull",children:"Pull request"}),(0,v.jsx)("option",{value:"discuss",children:n("\u8BA8\u8BBA","Discussion")})]})]}),(0,v.jsxs)("label",{children:[n("\u65F6\u95F4\u8303\u56F4","Date range"),(0,v.jsxs)("select",{value:f,onChange:N=>h(N.target.value),children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(N=>(0,v.jsx)("option",{value:N+"d",children:n("\u8FC7\u53BB "+N+" \u5929","Last "+N+" days")},N))]})]})]}),(0,v.jsxs)("details",{children:[(0,v.jsxs)(qe,{children:[n("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",x.length]}),!x.length&&(0,v.jsx)("p",{className:"kp-muted",children:n("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:x.map(N=>(0,v.jsxs)("li",{children:[(0,v.jsx)("button",{onClick:()=>{let $=Qt(N.query);t($.text),o($.author),s($.type),h($.since),k(N.scope??""),C(N.readFilter??"all"),N.mode&&B(N.mode)},children:N.name}),(0,v.jsx)("button",{title:n("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":n("\u5220\u9664\u89C6\u56FE ","Delete view ")+N.name,onClick:async()=>{try{let $=await re("views.remove",{id:N.id});z(Yt($.views)),Fe("view/"+N.id,{})}catch($){M(ie($,n))}},children:(0,v.jsx)(q,{name:"trash",size:14})})]},N.id))}),(0,v.jsxs)("label",{children:[n("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,v.jsxs)("span",{className:"kp-input-pair",children:[(0,v.jsx)("input",{value:K,placeholder:n("\u89C6\u56FE\u540D\u79F0","View name"),onChange:N=>E(N.target.value)}),(0,v.jsx)("button",{onClick:R,disabled:!K.trim(),children:n("\u4FDD\u5B58","Save")})]})]})]}),L&&(0,v.jsx)("p",{className:"kp-notice",children:L})]}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:()=>{t(""),o(""),s(""),h(""),B("topic"),k(""),C("all")},children:n("\u91CD\u7F6E","Reset")}),(0,v.jsx)("button",{className:"kp-primary",onClick:g,children:n("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var tt=require("react");function hn(r,n=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,n-r*864e5),to:n}}var Pr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Bt(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(n=>!Pr.has(n)&&!/^v?\d+$/.test(n)))]}function Wn(r,n){let i=new Set(Bt([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=n.flatMap(Bt).filter(t=>i.has(t)),e=(r.files??[]).map(t=>t.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Bt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Bt(r.baseSubject)])].slice(0,7)}function $n(r,n,i,a,e,t){let{from:d,to:o}=hn(a,e),c=r.id.toLowerCase(),s=new Set([c,...(r.references||[]).map(k=>k.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),f=new Set(r.files||[]),h=new Set(Bt(r.baseSubject)),m=new Map;for(let k of n){let y=k.id.toLowerCase();if(!y||y===c||!Number.isFinite(k.date)||k.date<d||k.date>o)continue;let C=new Set(Bt(k.baseSubject+" "+(k.excerpt||""))),I=[...h].filter(E=>C.has(E)).length,B=t.filter(E=>C.has(E)),x=i.get(y);if(!x&&[...k.references||[],k.inReplyTo||"",k.id].some(E=>s.has(E.toLowerCase()))&&(x="thread"),!x&&r.seriesKey&&r.seriesKey===k.seriesKey&&(x="series"),!x&&k.files?.some(E=>f.has(E))&&(x="files"),!x&&h.size&&r.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(x="subject"),!x&&(I>=2||B.some(E=>/[_\d]/.test(E))&&(I||B.length>=2))&&(x="terms"),!x)continue;let z={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[x]+Math.min(I,8),K=m.get(y);(!K||K.score<z||K.score===z&&!K.source.mail.excerpt&&k.excerpt)&&m.set(y,{source:{mail:k,reason:x},score:z})}return[...m.values()].sort((k,y)=>y.score-k.score||y.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(y.source.mail.id)).map(k=>k.source)}var ye=require("react");function Er(r){let n=r.trim();if(/^https?:\/\//i.test(n)||/^mailto:/i.test(n))return n}function It(r,n=""){let i=[],a=r,e=0,t=d=>{d!==""&&i.push(d)};for(;a.length>0;){let d=/`([^`]+)`/.exec(a),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),c=/\*\*([^*]+)\*\*/.exec(a),s=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),f=[];if(d&&f.push({start:d.index,len:d[0].length,type:"code",match:d}),o&&f.push({start:o.index,len:o[0].length,type:"link",match:o}),c&&f.push({start:c.index,len:c[0].length,type:"bold",match:c}),s){let k=s[0].startsWith("*")?s.index:s.index+1,y=s[0].replace(/^[^*]/,"");f.push({start:k,len:y.length,type:"italic",match:{...s,0:y}})}if(f.length===0){t(a);break}f.sort((k,y)=>k.start-y.start||k.len-y.len);let h=f[0];t(a.slice(0,h.start));let m=`${n}-${e++}`;if(h.type==="code")i.push((0,ye.createElement)("code",{key:m},h.match[1]));else if(h.type==="link"){let k=Er(h.match[2]);k!==void 0?i.push((0,ye.createElement)("a",{key:m,href:k,target:"_blank",rel:"noopener noreferrer nofollow"},...It(h.match[1],m))):i.push(h.match[1])}else h.type==="bold"?i.push((0,ye.createElement)("strong",{key:m},...It(h.match[1],m))):h.type==="italic"&&i.push((0,ye.createElement)("em",{key:m},...It(h.match[1],m)));a=a.slice(h.start+h.len)}return i}function gn(r){let n=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,e=0;for(;a<n.length;){let t=n[a];if(t.trim()===""){a+=1;continue}let d=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(t.trim());if(d!==null){let f=[];for(a+=1;a<n.length&&!/^```\s*$/.test(n[a].trim());)f.push(n[a]),a+=1;a<n.length&&(a+=1),i.push((0,ye.createElement)("pre",{key:`code-${e++}`},(0,ye.createElement)("code",{className:d[1]?`language-${d[1]}`:void 0},f.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(t);if(o!==null){i.push((0,ye.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...It(o[2],`h${e}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(t)){i.push((0,ye.createElement)("hr",{key:`hr-${e++}`})),a+=1;continue}if(/^>\s?/.test(t)){let f=[];for(;a<n.length&&/^>\s?/.test(n[a]);)f.push(n[a].replace(/^>\s?/,"")),a+=1;i.push((0,ye.createElement)("blockquote",{key:`q-${e++}`},...gn(f.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(t)){let f=/^\s*\d+[.)]\s+/.test(t),h=[];for(;a<n.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(n[a]);){let m=n[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${e++}`,y=[];for(a+=1;a<n.length&&/^\s{2,}/.test(n[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(n[a]);)y.push(n[a].replace(/^\s{2,}/,"")),a+=1;h.push((0,ye.createElement)("li",{key:k},...It(m,k),...y.length>0?[(0,ye.createElement)(ye.Fragment,{key:`${k}-n`},...gn(y.join(`
`)))]:[]))}i.push((0,ye.createElement)(f?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(t)&&a+1<n.length&&/^\s*\|[\s:|-]+\|\s*$/.test(n[a+1])){let f=t.trim().replace(/^\||\|$/g,"").split("|").map(m=>m.trim());a+=2;let h=[];for(;a<n.length&&/^\s*\|.*\|\s*$/.test(n[a]);){let m=n[a].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());h.push((0,ye.createElement)("tr",{key:`tr-${e++}`},...m.map((k,y)=>(0,ye.createElement)("td",{key:y},...It(k,`td-${e}-${y}`))))),a+=1}i.push((0,ye.createElement)("table",{key:`table-${e++}`},(0,ye.createElement)("thead",null,(0,ye.createElement)("tr",null,...f.map((m,k)=>(0,ye.createElement)("th",{key:k},...It(m,`th-${k}`))))),(0,ye.createElement)("tbody",null,...h)));continue}let c=[];for(;a<n.length&&n[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(n[a]);)c.push(n[a]),a+=1;c.length||c.push(n[a++]);let s=`p-${e++}`;i.push((0,ye.createElement)("p",{key:s},...It(c.join(`
`),s)))}return i}function ln({text:r,className:n=""}){return r?(0,ye.createElement)("div",{className:`lr-md ${n}`.trim()},...gn(r)):null}var we=require("react/jsx-runtime"),Vn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function _n({data:r,lists:n,language:i,locale:a,budget:e,t,open:d}){let[o,c]=(0,tt.useState)(()=>String(et("timeline-days",7))),[s,f]=(0,tt.useState)(!1),[h,m]=(0,tt.useState)(""),[k,y]=(0,tt.useState)(""),[C,I]=(0,tt.useState)([]),[B,x]=(0,tt.useState)(0),[z,K]=(0,tt.useState)([]),[E,L]=(0,tt.useState)(""),[M,l]=(0,tt.useState)(""),g=(0,tt.useRef)();(0,tt.useEffect)(()=>()=>g.current?.abort(),[]);let R=Number(o),N=Number.isSafeInteger(R)&&R>=1;async function $(){if(!N||g.current)return;let w=new AbortController;g.current=w;let _=Date.now(),V=hn(R,_),u=r.mail??r.summary,D=[...new Set([u.list,...n].filter(Boolean))],pe=new Map,ae=[];function rt(Ie,Oe){for(let Pe of Ie)pe.set(Pe.id.toLowerCase(),Oe),ae.push(Pe)}function Te(Ie){w.signal.aborted||I(Oe=>[...Oe,Ie])}function Re(){w.signal.throwIfAborted()}async function Ke(Ie,Oe){let Pe="";if(await Ft(Ie,{onDelta:at=>{w.signal.aborted||Oe(at)},onError:at=>{Pe=at.message||t("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},w.signal),Re(),Pe)throw Error(Pe)}Fe("timeline-days",R),f(!0),m(t("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),L(""),K([]),x(0),I([]),y(""),l(Mt(V.from,a)+" \u2014 "+Mt(V.to,a));try{rt(r.thread?.flat.map(P=>P.summary)??[],"thread"),rt(r.seriesParts??[],"series");for(let P of r.revisions?.items??[])pe.set(P.id.toLowerCase(),"revision"),ae.push({...u,id:P.id,date:P.date,subject:P.subject,baseSubject:P.subject,fromName:P.author,excerpt:void 0,files:void 0});let Ie="";try{await Ke({mailId:u.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},P=>{Ie+=P})}catch{Re(),Te(t("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let Oe=[];try{let P=JSON.parse(Ie.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(P)&&(Oe=P.filter(G=>typeof G=="string"))}catch{}let Pe=Wn(u,Oe),at="since:"+new Date(V.from).toISOString().slice(0,10),dt=Pe.map(P=>"subject:"+P),kt=[...dt,...(u.files||[]).slice(0,3).map(P=>'path:"'+P.replace(/["()]/g," ")+'"')],bt=P=>P.map(G=>"("+at+" "+G+")").join(" OR ");if(m(t("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),kt.length)try{let P;for(let G=0;G<3;G++){let ue=await re("list.query",{mode:"mail",limit:200,query:bt(kt),cursor:P,includeNew:!0,loadOlder:!1},w.signal);Re();for(let le of ue.items)le.kind==="mail"&&ae.push(le.summary);if(ue.items.length<200||!ue.nextCursor||P===ue.nextCursor)break;P=ue.nextCursor}}catch(P){Re(),Te(t("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ie(P,t))}try{let P=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await re("thread.load",{id:u.id,fetchRemote:!0},w.signal);Re(),rt(P.thread?.flat.map(G=>G.summary)??[],"thread"),P.error&&Te(t("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+P.error)}catch(P){Re(),Te(t("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ie(P,t))}if(dt.length)for(let P of D){m(t("\u6B63\u5728\u68C0\u7D22 ","Searching ")+P+"\u2026");try{let G=0;for(let ue=0;ue<2;ue++){let le=await re("search.remote",{lists:[P],query:bt(dt),limit:100,offset:G},w.signal);if(Re(),ae.push(...le.items.map(We=>We.summary)),le.error){Te(P+" \xB7 "+le.error);break}if(le.nextOffset===void 0||le.nextOffset<=G)break;ue===1&&Te(P+" \xB7 "+t("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),G=le.nextOffset}}catch(G){Re(),Te(P+" \xB7 "+ie(G,t))}}Re();let Ce=$n(u,ae,pe,R,_,Pe);x(Ce.length);for(let P of Ce.filter(G=>!G.mail.excerpt?.trim()).slice(0,4))try{let G=await lt({id:P.mail.id,fetch:!0},w.signal);if(Re(),G.mail){let ue=G.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(le=>!/^>|^Signed-off-by:|^-- $/.test(le)).join(" ").trim();P.mail={...P.mail,excerpt:ue.slice(0,350)}}}catch{Re()}let Ee=Math.min(19e3,Math.floor((e||24e3)*.24)),se=0,ce=[],ge=P=>JSON.stringify({date:new Date(P.mail.date).toISOString(),id:P.mail.id,from:P.mail.fromName,subject:P.mail.subject,relation:P.reason,excerpt:(P.mail.excerpt||"").slice(0,350)});for(let P of Ce){let G=ge(P).length+1;if(!(G+se>Ee)&&(ce.push(P),se+=G,ce.length===16))break}if(ce.sort((P,G)=>P.mail.date-G.mail.date||P.mail.id.localeCompare(G.mail.id)),K(ce),!ce.length){m(t("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}m(t("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await Ke({mailId:u.id,action:"custom",scope:"selection",language:i,selectionText:ce.map(ge).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(V.from).toISOString()+" to "+new Date(_).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},P=>L(G=>G+P)),m("")}catch(Ie){w.signal.aborted||(y(ie(Ie,t)),m(""))}finally{g.current===w&&(g.current=void 0,w.signal.aborted||f(!1))}}function Z(){g.current?.abort(),g.current=void 0,f(!1),m(t("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,we.jsxs)("section",{className:"kp-timeline",children:[(0,we.jsxs)("form",{className:"kp-tools",onSubmit:w=>{w.preventDefault(),$()},children:[(0,we.jsxs)("label",{children:[t("\u6700\u8FD1","Last")," ",(0,we.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":t("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:w=>c(w.target.value)})," ",t("\u5929","days")]}),(0,we.jsxs)("button",{type:"submit",disabled:s||!N,children:[(0,we.jsx)(q,{name:"search"}),t("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,we.jsx)("button",{type:"button",onClick:Z,children:t("\u505C\u6B62","Stop")})]}),(0,we.jsx)("small",{children:M||t("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,we.jsx)("p",{role:"status",children:h}),k&&(0,we.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!C.length&&(0,we.jsxs)("details",{children:[(0,we.jsxs)(qe,{children:[t("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",C.length,")"]}),C.map((w,_)=>(0,we.jsx)("p",{children:w},_))]}),E&&(0,we.jsx)("div",{onClick:w=>{let _=w.target.closest("a");if(!_)return;let V=new URL(_.href);if(V.hostname!=="lore.kernel.org")return;let u="";try{u=decodeURIComponent(V.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let D=z.find(pe=>pe.mail.id===u);D&&(w.preventDefault(),d(u,D.mail.subject))},children:(0,we.jsx)(ln,{text:E})}),!!z.length&&(0,we.jsxs)("div",{className:"kp-related",children:[(0,we.jsxs)("h4",{children:[t("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",z.length," / ",B]}),z.map(({mail:w,reason:_})=>(0,we.jsxs)("button",{onClick:()=>d(w.id,w.baseSubject),children:[(0,we.jsx)("time",{children:Mt(w.date,a)}),(0,we.jsx)("span",{children:w.baseSubject}),(0,we.jsx)("small",{children:t(Vn[_][0],Vn[_][1])})]},w.id))]})]})}var oe=require("react");function Dt(r){let n=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?n.split(/^(?:diff --git |--- a\/)/m)[0]:n).split(`
`),e=[];for(let t=0;t<a.length;){if(!a[t].trim()||/^---\s*$/.test(a[t])){t++;continue}let d=a[t];if(/^--\s*$/.test(d)){e.push({kind:"signature",text:a.slice(t+1).join(`
`).trim()});break}let o="prose";/^>/.test(d)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(d)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(d.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(d)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(d)&&(o="code");let c=t++;for(;t<a.length&&a[t].trim();){let s=a[t];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;t++}e.push({kind:o,text:a.slice(c,t).join(`
`)})}return e}var ct=require("react");var jr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Hr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),qr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function kn(r,n=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||n&&i.startsWith("mailto:"))}function Kn(r,n){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let t=document.implementation.createHTMLDocument("sanitized"),d=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(t.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let f=c,h=f.tagName.toLowerCase();if(Hr.has(h))return;if(h==="img"){a+=1;let y=f.getAttribute("src")??"",C=f.getAttribute("alt")??"",I=/^https?:\/\//i.test(y.trim());if(!n.allowRemoteImages||!kn(y,!1)||!I){i+=1;let x=t.createElement("span");x.setAttribute("class","lr-img-blocked"),x.textContent=n.blockedLabel(C),s.appendChild(x);return}let B=t.createElement("img");B.setAttribute("src",y.trim()),B.setAttribute("alt",C.slice(0,200)),B.setAttribute("loading","lazy"),B.setAttribute("referrerpolicy","no-referrer"),s.appendChild(B);return}if(!jr.has(h)){for(let y of Array.from(f.childNodes))d(y,s);return}let m=t.createElement(h),k=qr[h];if(k!==void 0)for(let y of Array.from(f.attributes)){let C=y.name.toLowerCase();if(!C.startsWith("on")&&k.has(C)){if(C==="href"||C==="src"){h==="a"&&kn(y.value,!0)&&m.setAttribute("href",y.value.trim()),h==="img"&&kn(y.value,!1)&&m.setAttribute("src",y.value.trim());continue}if(C==="colspan"||C==="rowspan"||C==="span"||C==="start"){let I=Number(y.value);Number.isFinite(I)&&I>=1&&I<=100&&m.setAttribute(C,String(Math.floor(I)));continue}m.setAttribute(C,y.value.slice(0,500))}}h==="a"&&m.getAttribute("href")!==void 0&&(m.setAttribute("target","_blank"),m.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(f.childNodes))d(y,m);s.appendChild(m)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))d(c,t.body);return{html:t.body?.innerHTML??"",blockedImages:i,totalImages:a}}var j=require("react/jsx-runtime");function Gt(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((n,i)=>{if(!/^https?:\/\//.test(n))return n;let a=n.replace(/[.,;]+$/,"");return(0,j.jsxs)("span",{children:[(0,j.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),n.slice(a.length)]},i)})}function Fr({text:r}){let n=new Map,i,a;return(0,j.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,t)=>{let d=e.match(/^(?:> ?)+/)?.[0]||"",o=d.split(">").length-1,c=e.slice(d.length);for(let m of n.keys())m>o&&n.delete(m);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(c)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(a=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],f=n.get(o);f&&c.trim().startsWith(f)?n.delete(o):!f&&s&&n.set(o,s);let h=!!(f||s)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,j.jsxs)(ct.Fragment,{children:[t>0&&`
`,d,h?(0,j.jsx)("span",{translate:"no",children:Gt(c)}):c.split(/(`[^`]+`)/).map((m,k)=>m.startsWith("`")?(0,j.jsx)("code",{children:m},k):(0,j.jsx)(ct.Fragment,{children:Gt(m)},k))]},t)})})}function Un({mail:r,images:n,t:i,matches:a}){let e=(0,ct.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?Kn(r.bodyHtml,{allowRemoteImages:n,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,n,i]);return e?(0,j.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,j.jsx)("div",{className:"kp-prose",children:Dt(r).map((t,d)=>{let o=Gt(t.text);return t.kind==="quote"||t.kind==="signature"?(0,j.jsxs)("details",{"data-paragraph":d,className:"kp-fold",children:[(0,j.jsx)(qe,{children:t.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),t.kind==="quote"&&(0,j.jsx)("div",{className:"kp-review-slot","data-slot":d,translate:"no",children:a?.map((c,s)=>c.index===d&&(0,j.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,j.jsx)(q,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),t.kind==="quote"?(0,j.jsx)(Fr,{text:t.text}):(0,j.jsx)("pre",{children:o})]},d):t.kind==="code"?(0,j.jsx)("pre",{"data-paragraph":d,children:o},d):t.kind==="list"?(0,j.jsx)("ul",{"data-paragraph":d,children:t.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,j.jsx)("li",{children:Gt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},d):t.kind==="changelog"?(0,j.jsx)("blockquote",{"data-paragraph":d,"data-change-note":!0,children:o},d):(0,j.jsx)("p",{"data-paragraph":d,children:Gt(t.text.replace(/\n/g," "))},d)})})}function Qn({mail:r,parts:n,select:i,showFile:a,t:e}){let[t,d]=(0,ct.useState)(!1),[o,c]=(0,ct.useState)(!1),[s,f]=(0,ct.useState)(),[h,m]=(0,ct.useState)(!1),[k,y]=(0,ct.useState)(""),C=n.findIndex(l=>l.id===r.id),I=r.patch.files,B=Math.max(1,...I.map(l=>l.additions+l.deletions));(0,ct.useEffect)(()=>{if(n.length<=1)return;let l=new AbortController;return m(!0),y(""),re("series.review",{id:r.id},l.signal).then(g=>{l.signal.aborted||f(g)}).catch(g=>{l.signal.aborted||y(ie(g,e))}).finally(()=>{l.signal.aborted||m(!1)}),()=>l.abort()},[r.id,n.length,e]);async function x(){m(!0),y("");try{f(await re("series.review",{id:r.id,fetch:!0}))}catch(l){y(ie(l,e))}finally{m(!1)}}let z=new Map((s?.parts??[]).map(l=>[l.id,l])),K=n.filter(l=>!l.isCover),E=K.length>0?K:n,L=l=>E.filter(g=>(z.get(g.id)?.[l].length??0)>0).length,M=l=>{let g=z.get(l);return g===void 0?"":[g.reviewedBy.length>0?`Reviewed-by: ${g.reviewedBy.join(", ")}`:"",g.ackedBy.length>0?`Acked-by: ${g.ackedBy.join(", ")}`:"",g.testedBy.length>0?`Tested-by: ${g.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,j.jsxs)(j.Fragment,{children:[n.length>1&&(0,j.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,j.jsxs)(qe,{children:[(0,j.jsx)(q,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,j.jsx)("small",{children:n.length})]}),(0,j.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,C+1)," / ",n.length,(0,j.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([l,g])=>{let R=n[C+Number(l)];return(0,j.jsx)("button",{disabled:!R,onClick:()=>i(R),children:g},l)})]}),(0,j.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",L("reviewedBy"),"/",E.length]}),(0,j.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",L("ackedBy"),"/",E.length]}),(0,j.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",L("testedBy"),"/",E.length]}),s.missing>0&&(0,j.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{x()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,j.jsx)("span",{role:"alert",children:k})]}):h?(0,j.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,j.jsx)("span",{role:"alert",children:k}):null}),n.map((l,g)=>(0,j.jsx)(wt,{open:t||n.length<=5||g===0||Math.abs(g-Math.max(C,1))<=1,children:(0,j.jsxs)("button",{disabled:l.id===r.id,onClick:()=>i(l),children:[(0,j.jsx)("code",{children:l.isCover?"00":String(l.patchIndex??"\u2013").padStart(2,"0")}),(0,j.jsx)("span",{children:l.baseSubject}),z.get(l.id)&&(0,j.jsxs)("span",{className:"kp-review-tags",title:M(l.id),children:[(z.get(l.id)?.reviewedBy.length??0)>0&&(0,j.jsxs)("span",{"data-kind":"reviewed",children:["R",z.get(l.id).reviewedBy.length]}),(z.get(l.id)?.ackedBy.length??0)>0&&(0,j.jsxs)("span",{"data-kind":"acked",children:["A",z.get(l.id).ackedBy.length]}),(z.get(l.id)?.testedBy.length??0)>0&&(0,j.jsxs)("span",{"data-kind":"tested",children:["T",z.get(l.id).testedBy.length]})]}),(0,j.jsx)(q,{name:"right",size:12})]})},l.id)),n.length>5&&(0,j.jsx)(Vt,{expanded:t,onClick:()=>d(!t),children:t?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),I.length>0&&(0,j.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,j.jsxs)(qe,{children:[(0,j.jsx)(q,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,j.jsxs)("small",{children:[I.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),I.map((l,g)=>(0,j.jsx)(wt,{open:o||g<5,children:(0,j.jsxs)("button",{onClick:()=>a(l.path),children:[(0,j.jsx)("span",{className:"kp-path",children:l.path}),(0,j.jsxs)("small",{className:"kp-plus",children:["+",l.additions]}),(0,j.jsxs)("small",{className:"kp-minus",children:["\u2212",l.deletions]}),(0,j.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,j.jsx)("i",{style:{width:100*l.additions/B+"%"}}),(0,j.jsx)("b",{style:{width:100*l.deletions/B+"%"}})]})]})},l.path)),I.length>5&&(0,j.jsx)(Vt,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var nt=require("react");var Zt=class{diff(n,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let t=this.castInput(n,a),d=this.castInput(i,a),o=this.removeEmpty(this.tokenize(t,a)),c=this.removeEmpty(this.tokenize(d,a));return this.diffWithOptionsObj(o,c,a,e)}diffWithOptionsObj(n,i,a,e){var t;let d=x=>{if(x=this.postProcess(x,a),e){setTimeout(function(){e(x)},0);return}else return x},o=i.length,c=n.length,s=1,f=o+c;a.maxEditLength!=null&&(f=Math.min(f,a.maxEditLength));let h=(t=a.timeout)!==null&&t!==void 0?t:1/0,m=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(k[0],i,n,0,a);if(k[0].oldPos+1>=c&&y+1>=o)return d(this.buildValues(k[0].lastComponent,i,n));let C=-1/0,I=1/0,B=()=>{for(let x=Math.max(C,-s);x<=Math.min(I,s);x+=2){let z,K=k[x-1],E=k[x+1];K&&(k[x-1]=void 0);let L=!1;if(E){let l=E.oldPos-x;L=E&&0<=l&&l<o}let M=K&&K.oldPos+1<c;if(!L&&!M){k[x]=void 0;continue}if(!M||L&&K.oldPos<E.oldPos?z=this.addToPath(E,!0,!1,0,a):z=this.addToPath(K,!1,!0,1,a),y=this.extractCommon(z,i,n,x,a),z.oldPos+1>=c&&y+1>=o)return d(this.buildValues(z.lastComponent,i,n))||!0;k[x]=z,z.oldPos+1>=c&&(I=Math.min(I,x-1)),y+1>=o&&(C=Math.max(C,x+1))}s++};if(e)(function x(){setTimeout(function(){if(s>f||Date.now()>m)return e(void 0);B()||x()},0)})();else for(;s<=f&&Date.now()<=m;){let x=B();if(x)return x}}addToPath(n,i,a,e,t){let d=n.lastComponent;return d&&!t.oneChangePerToken&&d.added===i&&d.removed===a?{oldPos:n.oldPos+e,lastComponent:{count:d.count+1,added:i,removed:a,previousComponent:d.previousComponent}}:{oldPos:n.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:d}}}extractCommon(n,i,a,e,t){let d=i.length,o=a.length,c=n.oldPos,s=c-e,f=0;for(;s+1<d&&c+1<o&&this.equals(a[c+1],i[s+1],t);)s++,c++,f++,t.oneChangePerToken&&(n.lastComponent={count:1,previousComponent:n.lastComponent,added:!1,removed:!1});return f&&!t.oneChangePerToken&&(n.lastComponent={count:f,previousComponent:n.lastComponent,added:!1,removed:!1}),n.oldPos=c,s}equals(n,i,a){return a.comparator?a.comparator(n,i):n===i||!!a.ignoreCase&&n.toLowerCase()===i.toLowerCase()}removeEmpty(n){let i=[];for(let a=0;a<n.length;a++)n[a]&&i.push(n[a]);return i}castInput(n,i){return n}tokenize(n,i){return Array.from(n)}join(n){return n.join("")}postProcess(n,i){return n}get useLongestToken(){return!1}buildValues(n,i,a){let e=[],t;for(;n;)e.push(n),t=n.previousComponent,delete n.previousComponent,n=t;e.reverse();let d=e.length,o=0,c=0,s=0;for(;o<d;o++){let f=e[o];if(f.removed)f.value=this.join(a.slice(s,s+f.count)),s+=f.count;else{if(!f.added&&this.useLongestToken){let h=i.slice(c,c+f.count);h=h.map(function(m,k){let y=a[s+k];return y.length>m.length?y:m}),f.value=this.join(h)}else f.value=this.join(i.slice(c,c+f.count));c+=f.count,f.added||(s+=f.count)}}return e}};var bn=class extends Zt{constructor(){super(...arguments),this.tokenize=Br}equals(n,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!n.includes(`
`))&&(n=n.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(n.endsWith(`
`)&&(n=n.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(n,i,a)}},Yn=new bn;function vn(r,n,i){return Yn.diff(r,n,i)}function Br(r,n){n.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let t=a[e];e%2&&!n.newlineIsToken?i[i.length-1]+=t:i.push(t)}return i}var de=require("react/jsx-runtime");async function Gn(r,n,i){let a=await lt({id:r,fetch:!0},n);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,t=f=>new Map(f.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),d=t(a.seriesParts||[]);(e>1||a.summary.isCover)&&d.size<e&&(await re("thread.load",{id:r,fetchRemote:!0},n),a=await lt({id:r,fetch:!1},n),d=t(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[r]:Array.from({length:e},(f,h)=>d.get(h+1)?.id),c=o.flatMap((f,h)=>f?[]:[h+1]);if(c.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let f of o){let h=f===r?a.mail:(await lt({id:f,fetch:!0},n)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+f);for(let m of h.patch.files){if(m.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+m.path);let k=[...m.headerLines,...m.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(C=>C.type+C.text)])];s.set(m.path,(s.get(m.path)||"")+k.join(`
`)+`
`)}}return s}function Zn({compareFrom:r,mail:n,items:i,t:a,select:e,original:t}){let d=i.filter(L=>L.id!==n.id&&L.version!==n.patchVersion).sort((L,M)=>(M.version??0)-(L.version??0)),[o,c]=(0,nt.useState)(r||d[0]?.id||""),[s,f]=(0,nt.useState)(),[h,m]=(0,nt.useState)(!1),[k,y]=(0,nt.useState)(""),[C,I]=(0,nt.useState)(""),B=(0,nt.useRef)();(0,nt.useEffect)(()=>()=>B.current?.abort(),[]),(0,nt.useEffect)(()=>{r&&d.some(L=>L.id===r)&&x()},[r]);async function x(){let L=new AbortController;B.current=L,m(!0),f(void 0),y("");try{let M=await Gn(o,L.signal,a),l=await Gn(n.id,L.signal,a);L.signal.aborted||(f([M,l]),I([...new Set([...M.keys(),...l.keys()])].find(g=>M.get(g)!==l.get(g))||""))}catch(M){L.signal.aborted||y(ie(M,a))}finally{L.signal.aborted||m(!1)}}let z=(0,nt.useMemo)(()=>s&&C?vn(s[0].get(C)||"",s[1].get(C)||"",{timeout:350}):void 0,[s,C]),K=(0,nt.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(L=>s[0].get(L)!==s[1].get(L)):[],[s]),E=Dt(n).filter(L=>L.kind==="changelog");return(0,de.jsxs)("section",{className:"kp-document",children:[(0,de.jsx)("div",{className:"kp-section-head",children:(0,de.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),E.length>0?(0,de.jsxs)("div",{className:"kp-rev-note",children:[(0,de.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author\u2019s change notes")}),E.map((L,M)=>(0,de.jsx)("pre",{children:L.text},M)),(0,de.jsx)("button",{onClick:t,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,de.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,de.jsx)("div",{className:"kp-related",children:i.map(L=>(0,de.jsxs)("button",{disabled:L.id===n.id,onClick:()=>e(L.id,L.subject),children:[(0,de.jsxs)("code",{children:["v",L.version??"?"]}),(0,de.jsx)("span",{children:L.subject})]},L.id))}),d.length?(0,de.jsxs)("div",{className:"kp-tools",children:[(0,de.jsx)("select",{"aria-label":a("\u5BF9\u7167\u7248\u672C","Compare revision"),disabled:h,value:o,onChange:L=>{f(void 0),y(""),c(L.target.value)},children:d.map(L=>(0,de.jsxs)("option",{value:L.id,children:["v",L.version," \u2192 v",n.patchVersion]},L.id))}),(0,de.jsx)("button",{disabled:h,onClick:x,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}):(0,de.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,de.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(C?(0,de.jsxs)(de.Fragment,{children:[(0,de.jsxs)("div",{className:"kp-rev-files",children:[(0,de.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",K.length]}),K.map(L=>{let M=s[0].has(L)?s[1].has(L)?"":a("\u4EC5\u5F53\u524D\u7248\u672C","Only current"):a("\u4EC5\u5BF9\u6BD4\u7248\u672C","Only compared");return(0,de.jsx)("button",{type:"button","aria-pressed":C===L,title:M?L+" \xB7 "+M:L,onClick:()=>I(L),children:L},L)})]}),z?(0,de.jsx)("pre",{className:"kp-rev-code",children:z.map((L,M)=>(0,de.jsx)("span",{"data-side":L.added?"new":L.removed?"old":"both",children:L.value},M))}):(0,de.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,de.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Ze=require("react");function yn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*cn(r,n,{language:i,budget:a,t:e},t){let d=yn(a),o=!1;for(let c=0;c<r.length&&!t.aborted;){let s=[],f=0;for(let C=c;C<r.length;C++){let I="[[P"+(s.length+1)+`]]
`+r[C];if(s.length&&(o||f+I.length+2>d))break;s.push(I),f+=I.length+2}let h="",m="";if(await Ft({mailId:n,action:"translate",scope:"selection",language:i,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:C=>{h+=C},onError:C=>{m=C.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},t),t.aborted)return;if(m)throw Error(m);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=k.map(C=>C[2].trim());if(k.length!==s.length||k.some((C,I)=>Number(C[1])!==I+1)||y.some(C=>!C)){if(s.length>1){o=!0;continue}let C=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!C)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[C]}yield{offset:c,values:y},c+=y.length}}var At=require("react");function Jn(r){return r.split(`
`).some(n=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(n))}function Xn(r,n){let i=[],a,e,t=[];function d(){let o=t;if(t=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of n)if(!(a&&a!==s.path&&a!==s.oldPath&&a!==s.newPath)){for(let f of s.hunks)if(!(e!==void 0&&f.newStart!==e))for(let h=0;h+o.length<=f.lines.length;h++){if(!o.every((y,C)=>{let I=f.lines[h+C];return y===I.type+I.text||!/^[+-]/.test(y)&&y===I.text}))continue;if(c)return;let m=f.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],k=m.type==="-"?m.oldNo:m.newNo;k!==void 0&&(c={path:s.path,line:k,side:m.type==="-"?"old":"new"})}}c&&i.push(c)}for(let o of r.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){d();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),f=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||f||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(d(),s&&(a=s[1],e=void 0),f&&(e=Number(f[1])),c.startsWith("+++ b/")&&(a=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?t.push(c):d()}return d(),i}function er(r,n){let i=(0,At.useMemo)(()=>{let d=[];for(let[o,c]of Dt(r).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let f=s.match(/^(?:> ?)+/)?.[0]??"",h=f.split(">").length-1,m=d.at(-1),k="> "+s.slice(f.length);m?.index===o&&m.depth===h?m.lines.push(k):d.push({index:o,depth:h,lines:[k]})}return d.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>Jn(o.text))},[r]),a=(0,At.useRef)(new Map),[e,t]=(0,At.useState)();return(0,At.useEffect)(()=>{if(!n||!i.length||e?.source===r)return;let d=new AbortController;async function o(){let c=[],s=new Set([r.id.toLowerCase()]),f=r,h=Math.max(...i.map(m=>m.depth));for(let m=1;m<=h;m++){let k=f.inReplyTo||f.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let y=k.toLowerCase();s.add(y);let C=a.current.get(y)??(await lt({id:k,fetch:!0},d.signal)).mail;if(d.signal.aborted)return;if(!C||C.id.toLowerCase()!==y)break;if(a.current.set(y,C),C.isPatch&&!C.patch.truncated)for(let I of i.filter(B=>B.depth===m))for(let B of Xn(I.text,C.patch.files))c.push({index:I.index,location:B,mail:C});f=C}d.signal.aborted||t({source:r,matches:c})}return o().catch(()=>{}),()=>d.abort()},[r,i,n,e]),e?.source===r?e.matches:Or}var Or=[];var Ne=require("react/jsx-runtime");function Wr(r,n,i){n.replaceChildren(...Array.from(r.childNodes,t=>t.cloneNode(!0)));let a=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let t=a.currentNode,d=t.data;if(!(!d.trim()||!/\p{L}/u.test(d)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(d)||t.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<d.length;){let c=Math.min(o+i-24,d.length);if(c<d.length){let s=d.lastIndexOf(" ",c);s>o+i/3&&(c=s+1)}d.slice(o,c).trim()&&e.push({node:t,original:d,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function tr({mail:r,language:n,budget:i,visible:a,images:e,t,inspect:d},o){let c=(0,Ze.useRef)(null),s=(0,Ze.useRef)(null),f=(0,Ze.useRef)(),[h,m]=(0,Ze.useState)(0),[k,y]=(0,Ze.useState)(""),[C,I]=(0,Ze.useState)(0),B=yn(i);(0,Ze.useLayoutEffect)(()=>{f.current=void 0,m(0),y("")},[r,n,e,B]),(0,Ze.useLayoutEffect)(()=>{if(o&&!f.current&&c.current&&s.current&&(f.current=Wr(c.current,s.current,B),m(f.current.passages.length)),!f.current)return;let L=(o?c:s).current?.querySelectorAll("details"),M=(o?s:c).current?.querySelectorAll("details");L?.forEach((l,g)=>{M?.[g]&&(M[g].open=l.open)})},[r,e,n,B,o]),(0,Ze.useEffect)(()=>{if(!o||!a||!f.current)return;let L=f.current,M=new AbortController;async function l(){let g=L.passages.slice(L.cursor).map(R=>R.original.slice(R.start,R.end));for await(let{values:R}of cn(g,r.id,{language:n,budget:i,t},M.signal)){if(M.signal.aborted)return;let N=new Set;R.forEach(($,Z)=>{let w=L.passages[L.cursor+Z],_=w.original.slice(w.start,w.end);w.translation=_.replace(/^(\s*)[\s\S]*?(\s*)$/,(V,u,D)=>u+$+D),N.add(w.node)});for(let $ of N){let Z=L.passages.filter(u=>u.node===$),w=0,_="",V=Z[0].original;for(let u of Z)_+=V.slice(w,u.start)+(u.translation??V.slice(u.start,u.end)),w=u.end;$.data=_+V.slice(w)}L.cursor+=R.length,m(L.passages.length-L.cursor)}}return l().catch(g=>{M.signal.aborted||y(ie(g,t))}),()=>M.abort()},[o,a,r,e,n,i,C,t]);let x=er(r,a);(0,Ze.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let L of s.current.querySelectorAll(".kp-review-slot")){let M=c.current.querySelector(`[data-slot="${L.dataset.slot}"]`);M&&L.replaceChildren(...Array.from(M.childNodes,l=>l.cloneNode(!0)))}},[x,o,r,e,n,B]);function z(L){let M=L.target.closest("button[data-review-index]"),l=M&&x[Number(M.dataset.reviewIndex)];M&&l&&d({mail:l.mail,location:l.location,origin:M})}let K=o&&!k&&h>0;return{content:(0,Ne.jsxs)(Ne.Fragment,{children:[o&&k&&(0,Ne.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,Ne.jsx)("button",{onClick:()=>{y(""),I(L=>L+1)},children:t("\u91CD\u8BD5","Retry")})]}),(0,Ne.jsx)("div",{ref:c,hidden:o,onClick:z,children:(0,Ne.jsx)(Un,{mail:r,images:e,t,matches:x})}),(0,Ne.jsx)("div",{ref:s,hidden:!o,onClick:z})]}),running:K,readText:()=>(o?s:c).current?.innerText||""}}function nr(r){let{content:n,running:i}=tr(r,r.translated);return(0,Ne.jsxs)(Ne.Fragment,{children:[i&&(0,Ne.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),n]})}function rr(r){let{mail:n,t:i,notify:a}=r,[e,t]=(0,Ze.useState)(!1),{content:d,running:o,readText:c}=tr(r,e);return(0,Ne.jsxs)("article",{className:"kp-letter-card",children:[(0,Ne.jsxs)("header",{className:"kp-section-head",children:[(0,Ne.jsx)("h3",{children:n.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):n.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Ne.jsx)("span",{className:"kp-flex"}),o&&(0,Ne.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Ne.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>t(!e),children:[(0,Ne.jsx)(q,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Ne.jsx)(fe,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await xt(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),d]})}var Be=require("react");var te=require("react/jsx-runtime");function $r({id:r,...n}){let{t:i}=n,[a,e]=(0,Be.useState)(),[t,d]=(0,Be.useState)(""),[o,c]=(0,Be.useState)(0);return(0,Be.useEffect)(()=>{let s=new AbortController;return d(""),lt({id:r,fetch:!0},s.signal).then(f=>{s.signal.aborted||(e(f),d(f.error||""))}).catch(f=>{s.signal.aborted||d(ie(f,i))}),()=>s.abort()},[r,o]),a?.mail?(0,te.jsx)(nr,{mail:a.mail,images:!1,...n}):t?(0,te.jsxs)("p",{role:"alert",children:[t,(0,te.jsx)("button",{onClick:()=>c(s=>s+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,te.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function ar({thread:r,id:n,locale:i,language:a,budget:e,visible:t,inspect:d,t:o,busy:c,error:s,load:f,open:h}){let[m,k]=(0,Be.useState)(!1),[y,C]=(0,Be.useState)(()=>new Map),[I,B]=(0,Be.useState)(""),[x,z]=(0,Be.useState)(new Set),[K,E]=(0,Be.useState)(),L=(0,Be.useRef)(new Map),M=(0,Be.useMemo)(()=>{let g=r?.flat??[],R=new Map(g.map(Z=>[Z.id,Z])),N=new Map,$=new Set;return g.map(Z=>{let w=Z.parentId?R.get(Z.parentId):void 0;w&&(x.has(w.id)||$.has(w.id))&&$.add(Z.id);let _=w?(N.get(w.id)??0)+1:0;return N.set(Z.id,_),{node:Z,parent:w,level:_,visible:!$.has(Z.id)}})},[r,x]),l=(0,Be.useMemo)(()=>{let g=M.filter(({node:R,visible:N})=>N&&R.id!==K).map(({node:R})=>R.excerpt||R.summary.baseSubject).filter(R=>R&&!y.has(R));return[...new Set(g)]},[M,K,y]);return(0,Be.useEffect)(()=>{if(!t||!m||I||!l.length)return;let g=new AbortController;async function R(){for await(let{values:N}of cn(l,n,{language:a,budget:e,t:o},g.signal)){if(g.signal.aborted)return;C($=>{let Z=new Map($);return N.forEach((w,_)=>Z.set(l[_],w)),Z});return}}return R().catch(N=>{g.signal.aborted||B(ie(N,o))}),()=>g.abort()},[t,m,l,n,a,e,o,I]),(0,te.jsxs)("section",{className:"kp-discussion",children:[(0,te.jsxs)("header",{className:"kp-section-head",children:[(0,te.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,te.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,te.jsx)("span",{className:"kp-flex"}),m&&l.length>0&&!I&&(0,te.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,te.jsxs)("button",{className:"kp-btn","aria-pressed":m,disabled:!M.length,onClick:()=>{B(""),k(!m)},children:[(0,te.jsx)(q,{name:"translate",size:14}),m?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,te.jsxs)("button",{className:"kp-btn",onClick:f,disabled:c,children:[(0,te.jsx)(q,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),m&&I&&(0,te.jsxs)("p",{className:"kp-notice",role:"alert",children:[I," ",(0,te.jsx)("button",{onClick:()=>B(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,te.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!M.length&&(0,te.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),M.map(({node:g,parent:R,level:N,visible:$})=>{let Z=g.excerpt||g.summary.baseSubject,w=K===g.id,_=R&&(R.summary.fromName||R.summary.fromEmail),V=g.summary.fromName||g.summary.fromEmail;return(0,te.jsx)(wt,{open:$,children:(0,te.jsxs)("article",{ref:u=>{u?L.current.set(g.id,u):L.current.delete(g.id)},tabIndex:-1,className:"kp-thread-card","data-current":g.id===n,style:{marginInlineStart:Math.min(N,4)*10},children:[(0,te.jsxs)("header",{children:[(0,te.jsx)("strong",{children:V}),(0,te.jsx)("time",{children:Mt(g.summary.date,i)}),(0,te.jsx)("span",{className:"kp-flex"}),g.children.length>0&&(0,te.jsx)(fe,{icon:"right",expanded:!x.has(g.id),count:g.children.length,label:x.has(g.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>z(u=>{let D=new Set(u);return D.has(g.id)?D.delete(g.id):D.add(g.id),D})}),(0,te.jsx)(fe,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(g.id)})]}),(0,te.jsxs)("div",{className:"kp-reply-actions",children:[R&&(0,te.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+_,onClick:()=>{let u=L.current.get(R.id);u?.focus({preventScroll:!0}),u?.scrollIntoView({block:"nearest"})},children:[(0,te.jsx)(q,{name:"reply",size:12}),(0,te.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),_]})]}),(0,te.jsx)(Vt,{expanded:w,onClick:()=>E(w?void 0:g.id),children:w?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!w&&Z&&(0,te.jsx)("button",{className:"kp-reply-preview",onClick:u=>{u.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),E(g.id)},children:m&&y.get(Z)||Z}),(0,te.jsx)(wt,{open:w,children:(0,te.jsx)($r,{inspect:d,id:g.id,t:o,language:a,budget:e,translated:m,visible:t&&$&&w})})]})},g.id)})]})}var gt=require("react");var ft=require("react");var ut=require("react/jsx-runtime");function ir({choices:r,current:n,busy:i,t:a,send:e}){let[t,d]=(0,ft.useState)(""),[o,c]=(0,ft.useState)(!1),[s,f]=(0,ft.useState)(-1),h=JSON.stringify([n.scope,n.filePath]),[m,k]=(0,ft.useState)(),y=m?.context===h?m.task:n,C=(0,ft.useRef)(null),I=(0,ft.useRef)(null),B=(0,ft.useId)(),x=t.toLowerCase().trim(),z=r.filter(l=>l.label.toLowerCase().includes(x)).sort((l,g)=>+(g.scope===n.scope)-+(l.scope===n.scope)),K=o&&z.length>0,E=K&&s>=0&&s<z.length?s:-1;function L(l){k({task:l,context:h}),d(l.label),f(-1),C.current?.focus(),c(!1)}function M(){c(!1),f(-1)}return(0,ft.useLayoutEffect)(()=>{if(E<0||!I.current)return;let l=I.current.children[E];l.offsetTop<I.current.scrollTop?I.current.scrollTop=l.offsetTop:l.offsetTop+l.offsetHeight>I.current.scrollTop+I.current.clientHeight&&(I.current.scrollTop=l.offsetTop+l.offsetHeight-I.current.clientHeight)},[E]),(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ut.jsx)("strong",{children:y.filePath||y.source})]}),(0,ut.jsxs)("form",{className:"kp-question",onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||M()},onSubmit:l=>{l.preventDefault();let g=t.trim();!g||i||(M(),e(y,g),d(""),k(void 0))},children:[K&&(0,ut.jsx)("div",{id:B,ref:I,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:z.map((l,g)=>(0,ut.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:B+"-"+g,"aria-selected":E===g,onMouseDown:R=>R.preventDefault(),onClick:()=>L(l),children:l.label},l.scope+l.label))}),(0,ut.jsx)("input",{ref:C,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":K,"aria-controls":K?B:void 0,"aria-activedescendant":E>=0?B+"-"+E:void 0,autoComplete:"off",value:t,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:l=>{d(l.target.value),l.target.value.trim()||k(void 0),c(!0),f(-1)},onKeyDown:l=>{if(l.nativeEvent.isComposing){l.key==="Enter"&&l.preventDefault();return}l.key==="Escape"&&o?(l.preventDefault(),l.stopPropagation(),M()):(l.key==="ArrowDown"||l.key==="ArrowUp")&&z.length?(l.preventDefault(),c(!0),f(E<0?l.key==="ArrowDown"?0:z.length-1:(E+(l.key==="ArrowDown"?1:-1)+z.length)%z.length)):l.key==="Enter"&&E>=0&&(l.preventDefault(),L(z[E]))}}),(0,ut.jsx)(fe,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!t.trim()})]})]})}var ne=require("react/jsx-runtime");function or({id:r,initial:n,timeline:i,choices:a,current:e,evidence:t,viewSource:d,language:o,t:c,close:s,notify:f}){let[h,m]=(0,gt.useState)(!1),[k,y]=(0,gt.useState)([]),C=(0,gt.useRef)(),I=(0,gt.useRef)(null),B=(0,gt.useRef)(!0),x=k.at(-1),z=x?.answer.length??0,K=k.length>0,E=x?.status==="busy";function L(){C.current?.abort(),y(l=>l.map((g,R)=>R===l.length-1&&g.status==="busy"?{...g,status:"stopped"}:g))}function M(l,g,R){C.current?.abort();let N=new AbortController;C.current=N;let Z=k.filter(u=>u.status==="done"&&u.task.scope===l.scope&&u.task.filePath===l.filePath).slice(-2).map(u=>JSON.stringify([u.question||u.task.label,u.answer.slice(0,410)])).join(`
`),w=R?{...R.request,force:!0}:{mailId:r,action:g?"custom":l.action,scope:l.scope,filePath:l.filePath,language:o,question:[g,l.citationHint,Z&&g?"Earlier exchanges, context only: "+Z:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},_={task:l,request:w,sources:R?.sources??(l.scope==="thread"||l.scope==="series"?t:t.filter(u=>u.id===r)),question:g??R?.question,answer:"",model:"",cached:!1,status:"busy"};B.current=!0,y(u=>[...R?u.slice(0,-1):u,_]);function V(u){N.signal.aborted||y(D=>D.map((pe,ae)=>ae===D.length-1?u(pe):pe))}Ft(w,{onMeta:u=>{u&&typeof u=="object"&&V(D=>({...D,model:"model"in u?String(u.model):"",cached:"cached"in u&&u.cached===!0}))},onDelta:u=>V(D=>({...D,answer:D.answer+u})),onDone:()=>V(u=>({...u,status:"done"})),onError:u=>V(D=>({...D,status:"failed",error:un(u.code,u.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},N.signal).catch(u=>V(D=>({...D,status:"failed",error:ie(u,c)})))}return(0,gt.useEffect)(()=>(M(n),()=>C.current?.abort()),[]),(0,gt.useEffect)(()=>{if(!K)return;let l=I.current?.closest(".kp-companion");if(!l)return;let g=()=>{B.current=l.scrollHeight-l.scrollTop-l.clientHeight<80};return l.addEventListener("scroll",g,{passive:!0}),()=>l.removeEventListener("scroll",g)},[K]),(0,gt.useEffect)(()=>{(k.length>1||x?.status==="busy")&&B.current&&I.current?.scrollIntoView({block:"nearest"})},[k.length,z,x?.status]),(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("header",{className:"kp-section-head",children:[(0,ne.jsxs)("h3",{children:[(0,ne.jsx)(q,{name:n.action==="translate"?"translate":"idea"}),n.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,ne.jsx)("span",{className:"kp-flex"}),s&&(0,ne.jsx)(fe,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,ne.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,ne.jsxs)("button",{"aria-pressed":!h,onClick:()=>m(!1),children:[(0,ne.jsx)(q,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ne.jsxs)("button",{"aria-pressed":h,onClick:()=>m(!0),children:[(0,ne.jsx)(q,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ne.jsx)("div",{hidden:!h,children:i}),(0,ne.jsxs)("div",{hidden:h,children:[k.map((l,g)=>{let R=(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("p",{className:"kp-answer-source",children:[l.task.source," ",l.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),l.answer&&(0,ne.jsx)("div",{onClick:$=>{let Z=$.target.closest("a");if(!Z)return;let w=new URL(Z.href);if(w.hostname!=="lore.kernel.org")return;let _="";try{_=decodeURIComponent(w.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let V=l.sources.find(u=>u.id.toLowerCase()===_.toLowerCase());if(V){$.preventDefault();let u=w.hash.match(/^#(P|L)(\d+)$/);d(V.id,u?.[1]==="L"?l.task.filePath:void 0,u?Number(u[2]):void 0)}},children:(0,ne.jsx)(ln,{text:l.answer})}),l.status==="busy"&&(0,ne.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ne.jsx)("span",{className:"kp-spinner"}),l.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ne.jsx)(fe,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:L})]}),(l.status==="failed"||l.status==="stopped")&&(0,ne.jsxs)("p",{className:"kp-notice",role:"status",children:[l.error||c("\u5DF2\u505C\u6B62","Stopped")," ",g===k.length-1&&(0,ne.jsx)(fe,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>M(l.task,void 0,l)})]}),l.status==="done"&&(0,ne.jsxs)("div",{className:"kp-answer-meta",children:[(0,ne.jsx)("button",{className:"kp-text",onClick:()=>d(r,l.task.filePath,void 0,l.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:l.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ne.jsx)("small",{children:l.model}),(0,ne.jsx)(fe,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>f(await xt(l.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),N=l.question||l.task.label;return g===k.length-1?(0,ne.jsxs)("article",{ref:I,children:[(0,ne.jsx)("h4",{children:N}),R]},g):(0,ne.jsxs)("details",{className:"kp-prior",children:[(0,ne.jsx)(qe,{children:N}),R]},g)}),a&&(0,ne.jsx)(ir,{choices:a,current:e,busy:!!E,t:c,send:M})]})]})}var De=require("react");var F=require("react/jsx-runtime");function Vr(r){let n=[],i=[],a=[];function e(){for(let t=0;t<Math.max(i.length,a.length);t++)n.push({left:i[t],right:a[t]});i=[],a=[]}for(let t of r)t.type==="-"?(a.length&&e(),i.push(t)):t.type==="+"?a.push(t):(e(),n.push({left:t,right:t}));return e(),n}function _r({lines:r,wrap:n,t:i,onCopyLine:a}){let e=(0,De.useMemo)(()=>Vr(r),[r]);return(0,F.jsxs)("table",{className:"kp-paired-table","data-wrap":n,children:[(0,F.jsxs)("colgroup",{children:[(0,F.jsx)("col",{}),(0,F.jsx)("col",{})]}),(0,F.jsx)("thead",{children:(0,F.jsxs)("tr",{children:[(0,F.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u524D","Before")}),(0,F.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u540E","After")})]})}),(0,F.jsx)("tbody",{children:e.map(({left:t,right:d},o)=>(0,F.jsx)("tr",{"data-old-line":t?.oldNo,"data-new-line":d?.newNo,children:[t,d].map((c,s)=>(0,F.jsx)("td",{"data-change":c?.type,children:(0,F.jsxs)("div",{className:"kp-paired-line",children:[c?(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:i("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>a(c),children:s===0?c.oldNo:c.newNo}):(0,F.jsx)("span",{}),(0,F.jsxs)("code",{children:[c?.type==="-"?"\u2212 ":c?.type==="+"?"+ ":"",c?.text]})]})},s))},o))})]})}function xn({mail:r,path:n,selectPath:i,lineJump:a,mode:e,setMode:t,notify:d,t:o}){let c=r.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[f,h]=(0,De.useState)(c.length>1&&!a),[m,k]=(0,De.useState)(()=>et("diff-wrap",!1)),y=(0,De.useRef)(et("diff-scroll/"+r.id,{})),C=(0,De.useRef)(null),I=(0,De.useRef)(null),B=(0,De.useMemo)(()=>{let w=new Map;for(let _ of c){let V=_.path.lastIndexOf("/"),u=V<0?"./":_.path.slice(0,V+1),D=w.get(u);D?D.push(_):w.set(u,[_])}return[...w]},[c]),x=c.find(w=>w.path===n)||c[0],[z,K]=(0,De.useState)(700),[E,L]=(0,De.useState)(0),M=(0,De.useRef)(null),l=(0,De.useRef)(!1);(0,De.useLayoutEffect)(()=>{M.current&&x&&(M.current.scrollLeft=0,M.current.scrollTop=y.current[x.path]||0)},[x?.path]);function g(w){if(!x||w<0||w>=x.hunks.length)return;let _=x.hunks.slice(0,w+1).reduce((V,u)=>V+u.lines.length,0);K(V=>Math.max(V,_)),l.current=!0,L(w)}if((0,De.useEffect)(()=>{if(l.current){l.current=!1;let w=M.current?.querySelector('[data-hunk="'+E+'"]');w&&(w.open=!0,w.scrollIntoView({block:"start"}))}},[E,z]),(0,De.useEffect)(()=>{K(700),L(0)},[x?.path]),(0,De.useEffect)(()=>{if(!a||x?.path!==a.path)return;let w=x.hunks.findIndex(V=>V.lines.some(u=>(a.side==="old"?u.oldNo:u.newNo)===a.line));if(w<0)return;g(w),C.current&&C.current.clientWidth<=620&&h(!1);let _=requestAnimationFrame(()=>{let V=a.side||"new",u=M.current?.querySelector(`[data-${V}-line="${a.line}"]`);if(u){let D=u.closest("details");D&&(D.open=!0),u.tabIndex=-1,u.focus({preventScroll:!0}),(u.querySelector(`td:nth-child(${V==="old"?1:2}) .kp-paired-line > span`)||u).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(_)},[a,x?.path,e]),!x)return(0,F.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let R=async w=>{w&&d(await xt(w)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},N=w=>{let _=w?.newNo??w?.oldNo;_!==void 0&&R(`${x.path}:${_}`)},$=z,Z=x.hunks.reduce((w,_)=>w+_.lines.length,0);return(0,F.jsxs)("section",{className:"kp-changes",children:[(0,F.jsxs)("div",{className:"kp-change-toolbar",children:[(0,F.jsxs)("button",{ref:I,"aria-expanded":f,onClick:()=>h(!f),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,F.jsx)(q,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,F.jsx)("small",{children:c.length})]}),x.hunks.length>1&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("button",{disabled:!E,onClick:()=>g(E-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,F.jsxs)("small",{children:[E+1,"/",x.hunks.length]}),(0,F.jsx)("button",{disabled:E===x.hunks.length-1,onClick:()=>g(E+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,F.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,F.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":m,onClick:()=>{Fe("diff-wrap",!m),k(!m)},children:[(0,F.jsx)(q,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,F.jsx)("button",{"aria-label":s,title:s,onClick:()=>t(e==="split"?"unified":"split"),children:(0,F.jsx)(q,{name:e==="split"?"split":"unified"})}),(0,F.jsx)("button",{title:o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{R(x.path)},children:(0,F.jsx)(q,{name:"copy"})}),(0,F.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Xt(an(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,F.jsx)(q,{name:"download"})})]}),(0,F.jsxs)("div",{className:"kp-diff-workspace",ref:C,children:[(0,F.jsx)("nav",{hidden:!f,ref:w=>{w&&(w.inert=!f)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:B.map(([w,_])=>(0,F.jsxs)("details",{open:!0,children:[(0,F.jsx)(qe,{title:w,children:w}),_.map(V=>(0,F.jsxs)("button",{"aria-current":V.path===x.path,title:V.path,onClick:()=>{i(V.path),C.current&&C.current.clientWidth<=620&&(h(!1),I.current?.focus({preventScroll:!0}))},children:[(0,F.jsx)(q,{name:"files",size:12}),V.path.split("/").pop()]},V.path))]},w))}),(0,F.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!m,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:M,onScroll:w=>{!w.currentTarget.clientHeight||y.current[x.path]===w.currentTarget.scrollTop||(y.current[x.path]=w.currentTarget.scrollTop,Fe("diff-scroll/"+r.id,y.current))},children:[(0,F.jsxs)("div",{className:"kp-file-meta",children:[(0,F.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[x.status]}),(0,F.jsxs)("code",{children:[x.oldPath!==x.newPath&&x.status==="renamed"?x.oldPath+" \u2192 ":"",x.path]}),(0,F.jsxs)("span",{className:"kp-plus",children:["+",x.additions]}),(0,F.jsxs)("span",{className:"kp-minus",children:["\u2212",x.deletions]})]}),!x.hunks.length&&(0,F.jsx)("p",{children:x.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),x.hunks.map((w,_)=>{if($<=0)return null;let V=w.lines.slice(0,$);return $-=V.length,(0,F.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":_,children:[(0,F.jsxs)(qe,{children:["@@ \u2212",w.oldStart,",",w.oldLines," +",w.newStart,",",w.newLines," @@ ",w.header]}),(0,F.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,F.jsx)(_r,{lines:V,wrap:m,t:o,onCopyLine:N}):(0,F.jsx)("table",{children:(0,F.jsx)("tbody",{children:V.map((u,D)=>(0,F.jsxs)("tr",{"data-old-line":u.oldNo,"data-new-line":u.newNo,children:[(0,F.jsx)("th",{children:u.oldNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{R(`${x.path}:${u.oldNo}`)},children:u.oldNo})}),(0,F.jsx)("th",{children:u.newNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{R(`${x.path}:${u.newNo}`)},children:u.newNo})}),(0,F.jsxs)("td",{"data-change":u.type,children:[u.type," ",u.text]})]},D))})})})]},x.path+"/"+_)}),z<Z&&(0,F.jsx)("button",{className:"kp-btn",onClick:()=>K(w=>w+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,F.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var S=require("react/jsx-runtime");function Kr({id:r,filename:n,t:i,notify:a}){let[e,t]=(0,oe.useState)(),[d,o]=(0,oe.useState)("");(0,oe.useEffect)(()=>{let s=new AbortController;return re("raw.get",{id:r},s.signal).then(f=>{s.signal.aborted||t(f)}).catch(f=>{s.signal.aborted||o(ie(f,i))}),()=>s.abort()},[r]);async function c(s){a(await xt(s)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,S.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,S.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(r),children:[(0,S.jsx)(q,{name:"hash",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,S.jsx)(q,{name:"link",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,S.jsx)(q,{name:"copy",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,S.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Xt(n,e.raw,"message/rfc822"),children:[(0,S.jsx)(q,{name:"download",size:14}),(0,S.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,S.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,S.jsx)("p",{children:d||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Ur({label:r}){return(0,S.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,S.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-sr-only",children:r})]})}function sr({compareFrom:r,openLetter:n,id:i,row:a,box:e,t,locale:d,select:o,selectPart:c,notify:s,active:f,onReady:h,aiOpen:m,closeAi:k,overlay:y,divider:C,parent:I,back:B}){let[x,z]=(0,oe.useState)(),[K,E]=(0,oe.useState)(""),[L,M]=(0,oe.useState)(0),[l]=(0,oe.useState)(()=>et("position/"+i,{})),[g,R]=(0,oe.useState)(r?"versions":n?"letter":["raw","letter","thread","files","versions"].includes(l.tab||"")?l.tab:"letter"),[N,$]=(0,oe.useState)(l.file),[Z,w]=(0,oe.useState)(!1),_=(0,oe.useId)(),V=(0,oe.useRef)(l.positions||{}),u=g==="files"?g+"/"+(N||""):g,D=e.diffMode,pe=T=>{e.setDiffMode(T),sn({diffMode:T})},[ae,rt]=(0,oe.useState)(g==="thread"),[Te,Re]=(0,oe.useState)(g==="files"),[Ke,Ie]=(0,oe.useState)(g==="letter"),[Oe,Pe]=(0,oe.useState)(!1),[at,dt]=(0,oe.useState)(""),[kt,bt]=(0,oe.useState)(!1);(0,oe.useEffect)(()=>{m&&x?.mail&&bt(!0)},[m,x?.mail]),(0,oe.useEffect)(()=>{f&&h(x?.mail?i:void 0)},[f,h,i,x?.mail]);let Ce=(0,oe.useRef)(),Ee=(0,oe.useRef)(null);(0,oe.useEffect)(()=>{let T=new AbortController;return E(""),lt({id:i,fetch:!0},T.signal).then(J=>{T.signal.aborted||(z(J),E(J.error||""))}).catch(J=>{T.signal.aborted||E(ie(J,t))}),()=>T.abort()},[i,L]),(0,oe.useEffect)(()=>()=>Ce.current?.abort(),[]),(0,oe.useLayoutEffect)(()=>{if(!x)return;g==="thread"&&rt(!0),g==="files"&&Re(!0),g==="letter"&&Ie(!0);let T=Ee.current;T&&(T.scrollTop=V.current[u]||0),Fe("position/"+i,{tab:g,file:N,positions:V.current})},[g,u,x,N,i,ae,Te,Ke]);let se=x?.summary,ce=x?.mail,ge=e.settings.aiLanguage==="auto"?d:e.settings.aiLanguage,P=se?.baseSubject||(a.id===i?a.title:""),G=!!e.flags.favorite[i.toLowerCase()],ue=!!e.flags.read?.[i.toLowerCase()],le=e.flags.watch?.[i.toLowerCase()]!==void 0,We=x?.thread,Ue=ce?.patch.files||[],Qe=x?.revisions?.items||[],pt=x?.seriesParts||[],Ot={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},Je=[["letter",t("\u6B63\u6587","Letter")]];Je.push(["thread",t("\u8BA8\u8BBA","Discussion"),Math.max(0,(We?.count??1)-1)]),(Ue.length||!x)&&Je.push(["files",t("\u4EE3\u7801\u5DEE\u5F02","Diff"),Ue.length]),(Qe.length>1||(se?.patchVersion??a.version??0)>1)&&Je.push(["versions",t("\u7248\u672C","Versions"),Qe.length]),Je.push(["raw",t("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let Ye={action:"plain",scope:"mail",label:t("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:t("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+P,citationHint:ce&&ce.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(ce).slice(0,8).map((T,J)=>"P"+(J+1)+"="+T.text.slice(0,75)).join(" | "):void 0},it=[],Me=(T,J,me)=>it.push({...T,label:t(J,me)});if(ce?.isPatch?(Me(Ye,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),Me(Ye,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),Me(Ye,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(Me(Ye,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),Me(Ye,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),Me(Ye,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),Me(Ye,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),Me(Ye,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),pt.length>1){let T={action:"explain",scope:"series",label:"",source:t("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length};Me(T,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),Me(T,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let mt={action:"thread-summary",scope:"thread",label:t("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:t("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(We?.count??0)};(We?.count??0)>1&&(Me(mt,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),Me(mt,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),Me(mt,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let ot={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:N||Ue[0]?.path,label:t("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:N||Ue[0]?.path||""};g==="files"&&ot.filePath&&(Me(ot,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),Me(ot,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),Me(ot,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let Pt=g==="files"?ot:g==="thread"?mt:Ye,vt=[...We?.flat.map(T=>T.summary)??[],...pt],$e=Array.from(new Map([...se?[se]:[],...vt].map(T=>[T.id,{id:T.id,title:T.baseSubject||T.subject,author:T.fromName}])).values()),[Se,Ve]=(0,oe.useState)(),[Ct,ze]=(0,oe.useState)("");function xe(T){ze(T.location.path),Ve(T)}function je(){let T=Se?.origin;Ve(void 0),requestAnimationFrame(()=>T?.focus({preventScroll:!0}))}let[Et,p]=(0,oe.useState)();function A(T,J,me,U){if(J&&Ue.some(Q=>Q.path===J))ke(J),me&&p({path:J,line:me,sequence:Date.now()});else if(T===i)R("letter"),requestAnimationFrame(()=>{let Q=(me?Ee.current?.querySelector('[data-paragraph="'+(me-1)+'"]'):void 0)||Array.from(Ee.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(O=>U&&O.textContent?.includes(U));Q&&(Q.tabIndex=-1,Q.focus(),Q.scrollIntoView({block:"center"}))});else{let Q=$e.find(O=>O.id===T)||We?.flat.find(O=>O.id===T)?.summary;Q&&o(T,"title"in Q?Q.title:Q.baseSubject)}y&&k()}let X={...Ye,action:"custom",label:t("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",Ye.citationHint].filter(Boolean).join(`
`)};function ke(T){$(T),R("files")}async function _e(){if(Ce.current)return;let T=new AbortController;Ce.current=T,Pe(!0),dt("");try{let J=await re("thread.load",{id:i,fetchRemote:!0},T.signal);if(T.signal.aborted)return;if(J.error&&dt(J.error),J.thread&&z(me=>me&&{...me,thread:J.thread}),J.thread&&!J.error){let me=await lt({id:i,fetch:!1},T.signal);T.signal.aborted||z({...me,thread:J.thread})}}catch(J){T.signal.aborted||dt(ie(J,t))}finally{Ce.current=void 0,T.signal.aborted||Pe(!1)}}let Le=ce?.fromName||se?.fromName||(i===a.id?a.author:""),Ge=ce?.fromEmail||se?.fromEmail||(i===a.id?a.authorEmail:""),Lt=Le&&Ge&&Le!==Ge?`${Le} <${Ge}>`:Ge||Le,Nt=ce?.mime?.to??ce?.to??se?.to??[],zt=ce?.mime?.cc??[],Tt=ce?.rawHeaders?.find(([T])=>T.toLowerCase()==="date")?.[1]||Mt(se?.date||(i===a.id?a.date:0),d);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("div",{hidden:!!Se,className:"kp-primary-column","data-covered":y&&m,ref:T=>{T&&(T.inert=y&&m)},children:[I&&(0,S.jsxs)("button",{className:"kp-return",onClick:B,children:[(0,S.jsx)(q,{name:"back",size:14}),t("\u8FD4\u56DE ","Back to "),I]}),(0,S.jsxs)("header",{className:"kp-letterhead",children:[(0,S.jsx)("h2",{children:(0,S.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Z,"aria-controls":_,title:Z?t("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):t("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>w(!Z),children:[(0,S.jsx)("span",{children:P||t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,S.jsx)(q,{name:"right",size:15})]})}),(0,S.jsxs)("div",{className:"kp-byline",children:[(0,S.jsx)("span",{className:"kp-sender",title:se?.fromEmail,children:Le}),(0,S.jsx)("span",{children:"\xB7"}),(0,S.jsx)("span",{className:"kp-origin",children:se?.list||a.list}),(0,S.jsx)("time",{children:Mt(se?.date||a.date,d)}),(0,S.jsxs)("span",{className:"kp-type",children:[(0,S.jsx)(en,{type:se?.type||a.type,version:se?.patchVersion,t}),se?.patchTotal?" \xB7 "+(se.isCover?t("\u7CFB\u5217\u8BF4\u660E \xB7 "+se.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+se.patchTotal+" patches"):t("\u7B2C "+se.patchIndex+" \u4E2A\uFF0C\u5171 "+se.patchTotal+" \u4E2A","Patch "+se.patchIndex+" of "+se.patchTotal)):""]}),(0,S.jsx)("span",{className:"kp-flex"}),(0,S.jsx)(fe,{icon:"star",label:G?t("\u53D6\u6D88\u6536\u85CF","Unstar"):t("\u6536\u85CF\u90AE\u4EF6","Star message"),active:G,onClick:()=>{e.favorite(i,!G)}}),(0,S.jsx)(fe,{icon:"check",label:ue?t("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):t("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ue,onClick:()=>{e.markRead(i,!ue)}}),(0,S.jsx)(fe,{icon:"bell",label:le?t("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):t("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:le,onClick:()=>{e.watch(i,!le)}}),(0,S.jsx)(fe,{icon:"hash",label:t("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let T=await xt(i);s(T?t("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):t("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)(fe,{icon:"link",label:t("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let T=await xt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");s(T?t("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):t("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,S.jsx)("a",{className:"kp-tool","aria-label":t("\u5728 Lore \u6253\u5F00","Open on Lore"),title:t("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,S.jsx)(q,{name:"external"})})]}),(0,S.jsx)("div",{id:_,children:(0,S.jsx)(wt,{open:Z,children:(0,S.jsxs)("dl",{className:"kp-address-details",children:[Lt&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:t("\u53D1\u4EF6\u4EBA","From")}),(0,S.jsx)("dd",{children:Lt})]}),Nt.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:t("\u6536\u4EF6\u4EBA","To")}),(0,S.jsx)("dd",{children:Nt.join(", ")})]}),zt.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:t("\u6284\u9001","Cc")}),(0,S.jsx)("dd",{children:zt.join(", ")})]}),(0,S.jsx)("dt",{children:t("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,S.jsx)("dd",{children:Tt})]})})})]}),(0,S.jsxs)("nav",{className:"kp-tabs","aria-label":t("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[Je.map(([T,J,me])=>(0,S.jsxs)("button",{disabled:!x&&T!=="letter",className:"kp-view-button","aria-label":me?J+" ("+me+")":J,title:J,"aria-pressed":g===T,onClick:()=>R(T),children:[(0,S.jsx)(q,{name:Ot[T],size:14}),(0,S.jsx)("span",{children:J}),!!me&&(0,S.jsx)("small",{children:me})]},T)),(0,S.jsx)("span",{className:"kp-flex"})]}),(0,S.jsx)("div",{className:"kp-reading-layout",children:(0,S.jsxs)("div",{className:"kp-letter-scroll",ref:Ee,onScroll:T=>{!x||!T.currentTarget.clientHeight||(V.current[u]=T.currentTarget.scrollTop,Fe("position/"+i,{tab:g,file:N,positions:V.current}))},children:[K&&(0,S.jsxs)("div",{className:"kp-notice",role:"alert",children:[K," ",(0,S.jsx)("button",{onClick:()=>M(T=>T+1),children:t("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(Ke||g==="letter")&&(0,S.jsx)("div",{className:"kp-document",hidden:g!=="letter",children:ce?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(rr,{inspect:xe,mail:ce,images:e.settings.loadRemoteImages,language:ge,visible:f&&g==="letter",budget:e.settings.aiContextBudget,t,notify:s},i+ge),(0,S.jsx)(Qn,{mail:ce,parts:pt,select:c,showFile:ke,t})]}):K?(0,S.jsx)("p",{className:"kp-muted",children:se?.excerpt}):(0,S.jsx)(Ur,{label:t("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(g==="thread"||ae)&&(0,S.jsx)("div",{hidden:g!=="thread",children:(0,S.jsx)(ar,{inspect:xe,visible:f&&g==="thread",language:ge,budget:e.settings.aiContextBudget,thread:We,id:i,locale:d,t,busy:Oe,error:at,load:_e,open:T=>{if(T===i){R("letter");return}let J=We?.flat.find(me=>me.id===T)?.summary;o(T,J?.baseSubject||J?.subject,J?Kt({kind:"mail",summary:J,favorite:!!e.flags.favorite[T.toLowerCase()],replyCount:0,isReply:!!J.inReplyTo}):void 0)}},i+ge)}),(g==="files"||Te)&&ce&&(0,S.jsx)("div",{className:"kp-diff-view",hidden:g!=="files",children:(0,S.jsx)(xn,{mail:ce,t,notify:s,path:N,selectPath:$,lineJump:Et,mode:D,setMode:pe})}),g==="versions"&&ce&&(0,S.jsx)(Zn,{mail:ce,items:Qe,compareFrom:r,t,select:o,original:()=>{R("letter"),requestAnimationFrame(()=>Ee.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),g==="raw"&&(0,S.jsx)(Kr,{id:i,filename:an(se||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t,notify:s})]})})]}),Se&&(0,S.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&m,ref:T=>{T&&(T.inert=y&&m)},children:[(0,S.jsxs)("button",{className:"kp-return",onClick:je,children:[(0,S.jsx)(q,{name:"back",size:14})," ",t("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,S.jsx)("h3",{children:Se.mail.subject}),(0,S.jsx)("div",{className:"kp-diff-view",children:(0,S.jsx)(xn,{mail:Se.mail,path:Ct,selectPath:ze,mode:D,setMode:pe,notify:s,t,lineJump:Se.location})})]}),C,(m||kt)&&x?.mail&&(0,S.jsx)("aside",{hidden:!m,ref:T=>{T&&(T.inert=!m)},className:"kp-companion kp-analysis","aria-label":t("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,S.jsx)(or,{id:i,timeline:x&&(0,S.jsx)(_n,{data:x,lists:e.settings.watchedLists,language:ge,locale:d,budget:e.settings.aiContextBudget,t,open:o}),initial:X,choices:it,current:Pt,evidence:$e,viewSource:A,language:ge,t,notify:s,close:k},i+ge+e.settings.aiModel+e.settings.aiProvider)})]})}var lr=`.kp {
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
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent);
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
  gap: 7px;
  margin-top: 7px;
  flex: 1;
  min-height: 0;
  position: relative;
}
.kp-file-tree {
  flex: none;
  width: clamp(145px, 23%, 245px);
  min-width: 0;
  height: 100%;
  overflow: auto;
  padding: 4px;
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
  margin: 3px 0 8px;
  overflow-wrap: anywhere;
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
.kp-rev-code {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 11px var(--mono);
}
.kp-rev-code span[data-side='new'] {
  background: color-mix(in srgb, var(--paper) 82%, #4aaf74);
}
.kp-rev-code span[data-side='old'] {
  background: color-mix(in srgb, var(--paper) 82%, #d8766d);
  text-decoration: line-through;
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
.kp-paired-table[data-wrap='false'] code {
  white-space: pre;
  overflow-wrap: normal;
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
`;var b=require("react/jsx-runtime");function cr(r){let{t:n}=r.useLocale(),[i,a]=(0,Y.useState)(),[e,t]=(0,Y.useState)(""),[d,o]=(0,Y.useState)(0);return(0,Y.useEffect)(()=>{let c=new AbortController;return t(""),re("bootstrap",{},c.signal).then(s=>{c.signal.aborted||a(s)}).catch(s=>{c.signal.aborted||t(ie(s,n))}),()=>c.abort()},[d]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:lr}),i?(0,b.jsx)(Jr,{boot:i,...r}):e?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(q,{name:"post",size:30}),(0,b.jsx)("p",{children:e}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:n("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(Zr,{label:n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Zr({label:r}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(n,i)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:r})]})}function Jr({boot:r,useLocale:n}){let i=(0,Y.useRef)(p=>p),a=(0,Y.useCallback)(p=>ie(p,i.current),[]),e=Fn(r,a),{t,locale:d}=n(e.settings.locale);i.current=t;let[o,c]=(0,Y.useState)(()=>r.listCatalog??r.knownLists.map(p=>({name:p,description:""})));(0,Y.useEffect)(()=>{let p=new AbortController;return re("catalog.get",{},p.signal).then(A=>{p.signal.aborted||!Array.isArray(A.entries)||A.entries.length===0||c(A.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[s,f]=(0,Y.useState)(),[h,m]=(0,Y.useState)("inbox"),[k,y]=(0,Y.useState)(!1),C=(0,Y.useRef)(null),[I,B]=(0,Y.useState)(),x=I===void 0?void 0:I<=730,[z,K]=(0,Y.useState)(()=>et("inbox-width",void 0)),[E,L]=(0,Y.useState)(()=>et("ai-width",void 0)),[M,l]=(0,Y.useState)(!1),[g,R]=(0,Y.useState)(),[N,$]=(0,Y.useState)(),Z=(0,Y.useRef)(null),w=(0,Y.useRef)(null),_=(0,Y.useCallback)(()=>{R(void 0),requestAnimationFrame(()=>Z.current?.focus({preventScroll:!0}))},[]);(0,Y.useEffect)(()=>{let p=C.current,A=()=>B(p.clientWidth);A();let X=new ResizeObserver(A);return X.observe(p),()=>X.disconnect()},[]),(0,Y.useEffect)(()=>{let p=A=>{let X=w.current;X?.open&&!X.contains(A.target)&&(X.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[V,u]=(0,Y.useState)(e.bookmark?.trail??[]),[D,pe]=(0,Y.useState)(!1),[ae,rt]=(0,Y.useState)(0),Te=(0,Y.useRef)(),Re=(0,Y.useRef)([]),Ke=(0,Y.useRef)(new Map),Ie=(0,Y.useRef)(),Oe=(0,Y.useRef)(null),[Pe,at]=(0,Y.useState)(!1),[dt,kt]=(0,Y.useState)(""),bt=(0,Y.useRef)(),Ce=(0,Y.useRef)(null),Ee=(0,Y.useRef)(null),se=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(A=>A.name===p)),ce=[...o.map(p=>p.name),...se],ge=e.selected,P=ge?[{id:ge.id,title:ge.title},...V]:[],G=P.at(-1)?.id,ue=V.at(-1)?.seriesRow,le=(0,Y.useMemo)(()=>{let p=e.rows,A=G?.toLowerCase(),X=p.findIndex(Le=>Le.id.toLowerCase()===A);if(X!==-1)return{rows:p,current:X};let ke=ue&&A?p.findIndex(Le=>Le.memberIds?.some(Ge=>Ge.toLowerCase()===A)):-1,_e=ke>=0?ke:p.findIndex(Le=>Le.key===ge?.key);if(ue&&_e>=0){let Le=p.slice();return Le.splice(_e+1,0,ue),{rows:Le,current:_e+1,nested:ue}}return{rows:p,current:_e}},[e.rows,G,ge?.key,ue]),We=(0,Y.useRef)(!1),Ue=!!G&&g===G&&(!x||h==="mail"),Qe=Pn(I??1e3,k,Ue,z,E);function pt(p,A){K(p),A&&Fe("inbox-width",p??null)}function Ot(p,A){L(p),A&&Fe("ai-width",p??null)}function Je(p,A,X){let ke=P.findIndex(_e=>_e.id===p);ke!==P.length-1&&(R(void 0),X&&(We.current=!0),ke>=0?Re.current.length=ke:Re.current.push(document.activeElement),u(_e=>ke>=0?_e.slice(0,ke):[..._e,{id:p,title:A||p,seriesRow:X}]),pe(!0))}function Ye(){R(void 0),u(A=>A.slice(0,-1));let p=Re.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,Y.useEffect)(()=>{ge&&(D||e.bookmark?.row.id===ge.id)&&Fe("reading",{row:ge,trail:V})},[ge,V,D]),(0,Y.useEffect)(()=>{!D||!G||(e.markRead(G),e.flags.watch?.[G.toLowerCase()]!==void 0&&e.watch(G,!0))},[D,G,e.markRead,e.watch]);let it=Qt(e.draft),Me=(0,Y.useCallback)(p=>{clearTimeout(bt.current),kt(p),bt.current=setTimeout(()=>kt(""),3e3)},[]);(0,Y.useEffect)(()=>()=>clearTimeout(bt.current),[]),(0,Y.useLayoutEffect)(()=>{Ie.current=Ke.current.get(e.listKey)??0,rt(0)},[e.listKey]),(0,Y.useLayoutEffect)(()=>{Ee.current&&e.loadedKey===e.listKey&&e.rows.length&&Ie.current!==void 0&&(Ee.current.scrollTop=Ie.current,Ie.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,Y.useLayoutEffect)(()=>{if(!ue&&!We.current||le.current<0)return;rt(le.current);let p=Ee.current,A=p?.querySelector('[data-index="'+le.current+'"]');if(!p?.clientHeight||!A)return;let X=A.getBoundingClientRect(),ke=p.getBoundingClientRect();X.top<ke.top?p.scrollTop+=X.top-ke.top:X.bottom>ke.bottom&&(p.scrollTop+=X.bottom-ke.bottom),We.current=!!ue},[G,ue,le.current,k,h,x]),jn(Ee,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(A=>{A&&Me(t("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function mt(p){if(p===le.nested){m("mail");return}We.current=!1,R(void 0),e.setSelected(p),pe(!0);let A=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);u(A?[{id:p.matchId,title:p.title}]:[]),Re.current=[],m("mail")}(0,Y.useEffect)(()=>{Te.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Te.current||(Te.current=void 0,e.rows[0]&&mt(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function ot(p,A){mt(p),u(A.id===p.id?[]:[{...A,activityVisit:Date.now()}])}function Pt(p){let A=Math.max(0,Math.min(le.rows.length-1,p));rt(A),Ee.current?.querySelector('[data-index="'+A+'"]')?.focus()}function vt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let $e=()=>{e.sync()},Se=()=>{w.current&&(w.current.open=!1)},Ve=[{keys:["/"],label:t("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:t("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:t("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:t("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:t("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:t("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ct,ze]=(0,Y.useState)(()=>new Date);(0,Y.useEffect)(()=>{let p;function A(){clearTimeout(p);let X=new Date;ze(X);let ke=new Date(X);ke.setHours(24,0,0,0),p=setTimeout(A,ke.getTime()-X.getTime())}return A(),document.addEventListener("visibilitychange",A),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",A)}},[]);let xe=(0,Y.useMemo)(()=>An(Ct,d),[Ct,d]),je=le.rows.some(p=>(p.memberIds??[p.id]).some(A=>!e.flags.read?.[A.toLowerCase()])),Et="";return(0,b.jsxs)("section",{ref:C,"aria-label":t("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":M,"data-ai-overlay":Qe.overlay,style:{"--kp-inbox-width":Qe.inbox+"px","--kp-ai-width":Qe.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&w.current?.open){p.preventDefault(),Se();return}if(p.key==="Escape"&&Ue&&!s&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),_();return}if(!(s||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),f("shortcuts");return}p.key==="/"&&(p.preventDefault(),y(!1),m("inbox"),requestAnimationFrame(()=>Ce.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&e.rows.length&&Ee.current?.contains(p.target)&&(p.preventDefault(),Pt(ae+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,b.jsxs)("header",{className:"kp-bar",children:[x?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{m("inbox"),requestAnimationFrame(()=>Pt(ae))},children:[(0,b.jsx)(q,{name:"back",size:14}),t("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(fe,{icon:"panel",label:k?t("\u663E\u793A\u5217\u8868","Show list"):t("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(q,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":t("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),m("inbox"),y(!1)},children:[(0,b.jsx)("option",{value:"",children:t("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("optgroup",{label:t("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,b.jsx)("option",{value:p,children:p},p))}),(0,b.jsx)("optgroup",{label:t("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ce.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,b.jsx)("option",{value:p,children:p},p))})]}),(0,b.jsx)(q,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("label",{className:"kp-search",title:t("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(q,{name:"search"}),(0,b.jsx)("input",{ref:Ce,list:"kp-search-history",onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")Te.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let A=e.draft.trim();e.loadedKey===e.listKey&&A===e.query&&!e.busy?e.rows[0]&&mt(e.rows[0]):(Te.current=A,e.applyQuery(A))}else p.key==="ArrowDown"&&(p.preventDefault(),Pt(0))},type:"search",value:e.draft,placeholder:t("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":t("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:t("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{Te.current=void 0,e.setDraft(p.target.value),m("inbox"),y(!1)}}),(0,b.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(p=>(0,b.jsx)("option",{value:p},p))}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(fe,{icon:"tune",label:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>f("filter")}),(0,b.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,b.jsx)(fe,{icon:"refresh",label:e.syncing?t("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?t("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Mn(e.lastSync,t):t("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:$e})}),(0,b.jsx)(fe,{icon:"gear",label:t("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>f("settings")}),(0,b.jsx)(fe,{icon:"question",label:t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>f("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:w,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||Se()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?t("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):t("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?t("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):t("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,b.jsx)(q,{name:"more"}),e.syncing&&(0,b.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{Se(),f("filter")},children:[(0,b.jsx)(q,{name:"tune",size:14}),t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{Se(),$e()},children:[(0,b.jsx)(q,{name:"refresh",size:14}),e.syncing?t("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):t("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Se(),f("settings")},children:[(0,b.jsx)(q,{name:"gear",size:14}),t("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Se(),f("shortcuts")},children:[(0,b.jsx)(q,{name:"question",size:14}),t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:Z,className:"kp-ai-toggle","aria-expanded":Ue,"aria-label":t("AI \u89E3\u8BFB","AI reader"),title:t("AI \u89E3\u8BFB","AI reader"),disabled:!G||N!==G&&!(x&&h==="inbox"),onClick:()=>{Ue?_():(m("mail"),R(G))},children:[(0,b.jsx)(q,{name:Ue?"ideaOn":"idea",size:16}),(0,b.jsx)("span",{children:t("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(qe,{children:e.failedLists.length>0?t("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):t("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,b.jsx)(q,{name:"refresh",size:13}),e.syncing?t("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):t("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:p=>{p&&(p.inert=!x&&k)},className:"kp-inbox","aria-label":t("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":t("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",t("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",t("\u672A\u8BFB","Unread")],["favorite","star",t("\u6536\u85CF","Starred")],["watch","bell",t("\u5173\u6CE8","Watched")]].map(([p,A,X])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,b.jsx)(q,{name:A,size:14}),X]},p)),e.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:t("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:Oe,"aria-expanded":Pe,onClick:()=>at(!Pe),children:[t("\u89C6\u56FE","Views")," ",(0,b.jsx)(q,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:t("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,b.jsx)(fe,{icon:"check",label:t("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!je,onClick:()=>{e.markAllRead()}}),(0,b.jsx)(fe,{icon:e.compact?"dense":"detailed",label:e.compact?t("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):t("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,b.jsx)(wt,{open:Pe&&e.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,b.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),at(!1),Oe.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(it.author||it.type||it.since||e.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>it[p]).map(p=>(0,b.jsxs)("button",{title:t("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(on({...it,[p]:""})),children:[it[p]," \xD7"]},p)),e.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?t("\u4EC5\u8865\u4E01","Patches"):t("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?t("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):t("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:e.searchingList?t("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):t("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:e.cancelSearch,children:t("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?t("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?t("\u641C\u7D22 ","Search ")+e.scope:t("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:Ee,onScroll:p=>{Ie.current===void 0&&Ke.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,b.jsx)("button",{onClick:e.retry,children:t("\u91CD\u8BD5","Retry")})]}),le.rows.map((p,A)=>{let X=p.memberIds??[p.id],ke=X.some(me=>e.flags.favorite[me.toLowerCase()]),_e=X.some(me=>!e.flags.read?.[me.toLowerCase()]),Le=X.some(me=>{let U=e.flags.watch?.[me.toLowerCase()];return U!==void 0&&p.date>U}),Ge=xe(p.date),Lt=Ge.heading,Nt=p===le.nested,zt=!Nt&&Et!==Lt;Nt||(Et=Lt);let Tt=p.activity?.revision,T=p.activity?.reply,J=(0,b.jsx)(en,{type:p.type,t,version:p.version});return(0,b.jsxs)("div",{children:[zt&&(0,b.jsxs)("div",{className:"kp-day",children:[Lt," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":A,tabIndex:A===Math.min(ae,le.rows.length-1)?0:-1,onFocus:()=>rt(A),className:"kp-mail-row","data-kind":p.type,"data-series-child":Nt||void 0,"data-unread":_e||void 0,"aria-current":le.current===A,onClick:()=>mt(p),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[_e&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&J,(0,b.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&t("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&t("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:t("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,b.jsx)(q,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,b.jsx)("span",{children:t(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,b.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,b.jsx)("span",{children:t(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&J,(0,b.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+t("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),Le&&(0,b.jsx)("span",{className:"kp-watch-new",title:t("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")}),ke&&(0,b.jsx)(q,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:Ge.iso,title:Ge.full,children:Ge.label}),p.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(q,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(Tt||T)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[Tt&&(0,b.jsxs)("button",{onClick:()=>ot(p,Tt),children:[(0,b.jsx)(q,{name:"versions",size:12}),t("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Tt.version]}),T&&(0,b.jsxs)("button",{title:T.excerpt||T.title,onClick:()=>ot(p,T),children:[(0,b.jsx)(q,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[t("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+T.author,T.excerpt&&" \xB7 "+T.excerpt]})]})]})]},p.key)}),!e.rows.length&&(e.busy||e.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":t("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,A)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},A)),(0,b.jsx)("span",{className:"kp-sr-only",children:t("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[e.query?t("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?t("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?t("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?t("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?t("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):t("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:vt,children:t("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:$e,children:t("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?t("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):t("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!x&&!k&&(0,b.jsx)(mn,{label:t("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Qe.inboxMax,size:Qe.inbox,resize:pt,dragging:l}),(0,b.jsx)("main",{className:"kp-reader","aria-label":t("\u9605\u8BFB\u5668","Reader"),children:ge&&x!==void 0&&(D||!x||h==="mail")?P.map((p,A)=>(0,b.jsx)("div",{className:"kp-route",hidden:A!==P.length-1,children:(0,b.jsx)(sr,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:A===P.length-1,onReady:$,aiOpen:Ue&&A===P.length-1,closeAi:_,overlay:Qe.overlay,parent:A>0?P[A-1]?.title:void 0,back:Ye,divider:Ue&&!Qe.overlay&&A===P.length-1?(0,b.jsx)(mn,{reverse:!0,label:t("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Qe.ai,min:240,max:Qe.aiMax,resize:Ot,dragging:l}):null,row:ge,box:e,t,locale:d,notify:Me,select:Je,selectPart:X=>Je(X.id,X.baseSubject,Kt({kind:"mail",summary:X,favorite:!1,replyCount:0,isReply:!!X.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(q,{name:"envelope",size:36}),(0,b.jsx)("p",{children:e.busy?t("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):t("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(Bn,{boot:r,knownLists:ce,box:e,t,close:()=>f(void 0)}),s==="filter"&&(0,b.jsx)(On,{boot:r,box:e,t,close:()=>f(void 0)}),s==="shortcuts"&&(0,b.jsx)(_t,{title:t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>f(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Ve.map(p=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:p.keys.map(A=>(0,b.jsx)("kbd",{children:A},A))}),(0,b.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),dt&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:dt})]})}function dr(){return{inject:["slots","locale"],apply(r){let n=Ln(r),i=()=>(0,wn.createElement)(cr,{useLocale:n.useLocale}),a=({size:e=19}={})=>(0,wn.createElement)(q,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(n.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var Xr=dr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
