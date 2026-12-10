/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var pn=Object.defineProperty;var ur=Object.getOwnPropertyDescriptor;var fr=Object.getOwnPropertyNames;var mr=Object.prototype.hasOwnProperty;var hr=(r,n)=>{for(var i in n)pn(r,i,{get:n[i],enumerable:!0})},gr=(r,n,i,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let e of fr(n))!mr.call(r,e)&&e!==i&&pn(r,e,{get:()=>n[e],enumerable:!(a=ur(n,e))||a.enumerable});return r};var kr=r=>gr(pn({},"__esModule",{value:!0}),r);var ea={};hr(ea,{plugin:()=>Xr});module.exports=kr(ea);var wn=require("react");var qt=require("react");function Ln(r){let n=t=>r.locale.subscribe(t),i=()=>r.locale.getSnapshot();function a(t="auto"){let d=(0,qt.useSyncExternalStore)(n,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(t==="auto"?o:t).toLowerCase().startsWith("zh");return(0,qt.useCallback)((p,h)=>s?p:h,[s])}function e(t="auto"){let d=(0,qt.useSyncExternalStore)(n,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(t==="auto"?o:t).toLowerCase().startsWith("zh");return{t:(0,qt.useCallback)((h,f)=>s?h:f,[s]),locale:s?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function Mn(r,n,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return n("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return n("\u521A\u521A","just now");if(e<60)return n(`${e} \u5206\u949F\u524D`,`${e}m ago`);let t=Math.floor(e/60);if(t<24)return n(`${t} \u5C0F\u65F6\u524D`,`${t}h ago`);let d=Math.floor(t/24);return d===1?n("\u6628\u5929","yesterday"):d<30?n(`${d} \u5929\u524D`,`${d}d ago`):br(r)}function br(r){if(!r||!Number.isFinite(r))return"\u2014";let n=new Date(r),i=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}`}function Mt(r,n="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(n==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function $t(r){return!Number.isFinite(r)||r<0?"0 B":r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KiB`:`${(r/(1024*1024)).toFixed(1)} MiB`}var Q=require("react");var vr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,yr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),xr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Sn(r){let n=r.toLowerCase(),i=n.split("/").pop()??n;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Nn(r){let n=r.trim();return n.startsWith('"')&&n.endsWith('"')&&(n=n.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),n==="/dev/null"?n:n.startsWith("a/")||n.startsWith("b/")?n.slice(2):n}function wr(r){let n=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let d=0;d<n.length;d+=1){if(/^diff --git /.test(n[d])){i=d;break}if(/^--- /.test(n[d])&&d+2<n.length&&/^\+\+\+ /.test(n[d+1])&&/^@@ /.test(n[d+2])){i=d;break}}if(i<0){let d=n.findIndex(o=>/^@@ -\d/.test(o));if(d>=0){let o=d;for(;o>0&&(/^--- /.test(n[o-1])||/^\+\+\+ /.test(n[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=n.slice(0,i).join(`
`),e=n.slice(i).join(`
`),t=[];for(let d of a.split(`
`)){if(/^---\s*$/.test(d))break;t.push(d)}return{diffText:e,commitMessage:t.join(`
`).trim()}}function Cr(r){let n={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of a){let t=vr.exec(e.trim());if(t===null)continue;let d=t[1];if(!yr.has(d.toLowerCase()))continue;let o=xr[d.toLowerCase()]??d;n[o]===void 0&&(n[o]=[]),n[o].includes(t[2].trim())||n[o].push(t[2].trim())}return n}function Lr(r){let n='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(n).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let e=a[1],t=a[2];if(e===t)return{oldPath:e,newPath:t};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),t=o.slice(1).join(" b/"),{oldPath:e,newPath:t}):{oldPath:e,newPath:t}}}function Tn(r){let n=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=wr(n),e=Cr(n);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let d=15e5,o=i.length>d,s=(o?i.slice(0,d):i).split(`
`),p=[],h,f,k=0,y=0,x=!1,D=!1,j=()=>{h!==void 0&&p.push(h),h=void 0,f=void 0},w=(L,l)=>{j();let g=l==="/dev/null"?L:l,P={oldPath:L,newPath:l,path:g,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Sn(g)};return h=P,x=!1,D=!1,P};for(let L=0;L<s.length;L+=1){let l=s[L];if(l.startsWith("diff --git ")){let R=Lr(l),_=R?.oldPath??"unknown",Z=R?.newPath??"unknown";w(_,Z).headerLines.push(l);continue}if(l.startsWith("--- ")&&L+1<s.length&&s[L+1].startsWith("+++ ")){let R=Nn(l.slice(4).split("	")[0]),_=Nn(s[L+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!D?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&R==="/dev/null"?h.oldPath:R,h.newPath=_,h.path=_==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:R:_,h.language=Sn(h.path)):w(R,_),D=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(l),h.headerLines.push(s[L+1])),L+=1;continue}if(h===void 0)if(/^@@ -\d/.test(l))w("unknown","unknown");else continue;let g=h;if(g===void 0)continue;if(l.startsWith("new file mode")){g.status="added",g.headerLines.push(l);continue}if(l.startsWith("deleted file mode")){g.status="removed",g.headerLines.push(l);continue}if(l.startsWith("rename from ")){g.status="renamed",g.oldPath=l.slice(12).trim(),g.headerLines.push(l);continue}if(l.startsWith("rename to ")){g.status="renamed",g.newPath=l.slice(10).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("copy from ")){g.status="copied",g.oldPath=l.slice(10).trim(),g.headerLines.push(l);continue}if(l.startsWith("copy to ")){g.status="copied",g.newPath=l.slice(8).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("GIT binary patch")||l.startsWith("Binary files ")&&l.endsWith(" differ")){g.isBinary=!0,g.status="binary",g.headerLines.push(l),x=!0;continue}if(x){g.headerLines.length<40&&g.headerLines.push(l);continue}if(l.startsWith("index ")||l.startsWith("similarity index ")||l.startsWith("dissimilarity index ")||l.startsWith("old mode ")||l.startsWith("new mode ")){g.headerLines.push(l);continue}let P=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(l);if(P!==null){f={oldStart:Number(P[1]),oldLines:P[2]===void 0?1:Number(P[2]),newStart:Number(P[3]),newLines:P[4]===void 0?1:Number(P[4]),header:P[5].trim(),lines:[]},g.hunks.push(f),k=f.oldStart,y=f.newStart;continue}if(f!==void 0){if(k>=f.oldStart+f.oldLines&&y>=f.newStart+f.newLines&&!l.startsWith("\\")){f=void 0;continue}if(l.startsWith("+")&&!l.startsWith("+++ ")){let R=l.slice(1);f.lines.push({type:"+",text:R,newNo:y}),y+=1,g.additions+=1}else if(l.startsWith("-")&&!l.startsWith("--- ")){let R=l.slice(1);f.lines.push({type:"-",text:R,oldNo:k}),k+=1,g.deletions+=1}else if(l.startsWith(" ")){let R=l.slice(1);f.lines.push({type:" ",text:R,oldNo:k,newNo:y}),k+=1,y+=1}else l.startsWith("\\")?f.lines.push({type:"\\",text:l.slice(1).trim()}):l===""&&(f.lines.push({type:" ",text:"",oldNo:k,newNo:y}),k+=1,y+=1)}}j();let H=new Map;for(let L of p){let l=H.get(L.path);if(!l){H.set(L.path,L);continue}l.hunks.push(...L.hunks),l.headerLines.push(...L.headerLines),l.additions+=L.additions,l.deletions+=L.deletions,l.isBinary||=L.isBinary}let N=[...H.values()],q=0,C=0;for(let L of N)q+=L.additions,C+=L.deletions,L.status==="added"&&(L.oldPath="/dev/null"),L.status==="removed"&&(L.newPath="/dev/null"),L.isBinary&&(L.language="binary");for(let L of N)L.status==="modified"&&L.hunks.length===0&&L.headerLines.some(l=>l.startsWith("rename from"))&&(L.status="renamed");return{isPatch:!0,files:N,additions:q,deletions:C,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function Rn(r){let n=r.mail;if(!n?.patch?.isPatch||(n.parserVersion??0)>=3)return r;let i=n.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return r;let a=n.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let c=o.index+o[0].length,s=a.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===n.id.toLowerCase()){a=a.slice(0,o.index);break}}let t=Tn(a);if(!t.isPatch)return r;let d={files:t.files.map(o=>o.path),additions:t.additions,deletions:t.deletions};return{...r,summary:{...r.summary,...d},mail:{...n,...d,bodyText:a,patch:t}}}var Rt=class extends Error{code;detail;constructor(n,i="lore-lens/error",a){super(n),this.name="ApiError",this.code=i,this.detail=a}};async function Mr(r,n){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${n} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${n} failed`,e?.code??"lore-lens/rpc")}return a.value}async function ie(r,n={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:n}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let t=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${t}`,"lore-lens/network",t)}return Mr(a,r)}async function lt(r,n){return Rn(await ie("mail.get",r,n))}async function Ft(r,n,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let p=s instanceof Error?s.message:String(s);throw new Rt(`Unable to reach Lore Lens backend: ${p}`,"lore-lens/network",p)}if(!a.ok||!a.body){let s=await a.text().catch(()=>""),p=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let f=JSON.parse(s);f.error?.message&&(p=f.error.message),f.error?.code&&(h=f.error.code)}catch{s.trim()!==""&&(p=s.trim().slice(0,400))}n.onError?.({code:h,message:p});return}let e=a.body.getReader(),t=new TextDecoder,d="",o=!1,c=s=>{let p="message",h=[];for(let k of s.split(`
`)){let y=k.replace(/\r$/,"");y.startsWith("event:")?p=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let f;try{f=JSON.parse(h.join(`
`))}catch{f={text:h.join(`
`)}}p==="meta"?n.onMeta?.(f):p==="delta"?n.onDelta?.(typeof f.text=="string"?f.text:""):p==="done"?(o=!0,n.onDone?.(f)):p==="error"&&(o=!0,n.onError?.(f))};try{for(;;){let{done:s,value:p}=await e.read();if(s)break;d+=t.decode(p,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(d))!==null;){let f=d.slice(0,h.index);d=d.slice(h.index+h[0].length),c(f)}}d+=t.decode(),d.trim()&&c(d),!o&&!i?.aborted&&n.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;n.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function Xt(r,n,i="text/plain;charset=utf-8"){let a=new Blob([n],{type:i}),e=URL.createObjectURL(a),t=document.createElement("a");t.href=e,t.download=r,t.rel="noopener",document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function xt(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let n=document.createElement("textarea");n.value=r,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let i=document.execCommand("copy");return n.remove(),i}catch{return!1}}var St=require("react");var In={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var be=require("react/jsx-runtime");function W({name:r,size:n=16,filled:i=!1}){let a=In[r];return(0,be.jsx)("svg",{"aria-hidden":"true",width:n,height:n,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,t)=>e.tag==="circle"?(0,be.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},t):e.tag==="ellipse"?(0,be.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},t):(0,be.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},t))})}function Fe({children:r,title:n}){return(0,be.jsxs)("summary",{className:"kp-disclosure",title:n,children:[(0,be.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,be.jsx)(W,{name:"right",size:15})}),r]})}function Vt({expanded:r,onClick:n,children:i}){return(0,be.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:n,children:(0,be.jsxs)("span",{className:"kp-disclosure-label",children:[(0,be.jsx)(W,{name:"right",size:13}),i]})})}function wt({open:r,children:n}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(r);return(0,St.useLayoutEffect)(()=>{let t=i.current;if(t.inert=!r,r){e(!0);return}if(!a)return;let d=t.getAnimations?.()??[];if(!d.length){e(!1);return}let o=!1;return Promise.allSettled(d.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,a]),(0,be.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,be.jsx)("div",{children:(r||a)&&n})})}function fe({icon:r,label:n,className:i,onClick:a,active:e,expanded:t,disabled:d,count:o,type:c="button"}){return(0,be.jsxs)("button",{type:c,className:"kp-tool"+(i?" "+i:""),"aria-label":o?n+" ("+o+")":n,title:o?n+" ("+o+")":n,"aria-pressed":e,"aria-expanded":t,disabled:d,onClick:a,children:[(0,be.jsx)(W,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,be.jsx)("small",{"aria-hidden":"true",children:o})]})}function _t({title:r,close:n,children:i}){let a=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let e=a.current;return e.showModal(),()=>e.close()},[]),(0,be.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:n,onClick:e=>{e.target===a.current&&n()},children:(0,be.jsxs)("div",{children:[(0,be.jsxs)("header",{children:[(0,be.jsx)("h2",{children:r}),(0,be.jsx)(fe,{label:"\u5173\u95ED / Close",icon:"close",onClick:n})]}),i]})})}var Sr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function en({type:r,t:n,version:i}){return(0,be.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,be.jsx)(W,{name:Sr[r],size:13}),Nr(r,n),i?" v"+i:""]})}function Nr(r,n){switch(r){case"patch":return n("\u8865\u4E01","Patch");case"rfc":return n("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return n("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return n("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return n("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return n("\u8BC4\u5BA1","Review");default:return n("\u8BA8\u8BBA","Discussion")}}var Tr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function un(r,n,i){let a=r===void 0?void 0:Tr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:n}function oe(r,n){if(r instanceof Rt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return n?n(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return un(r.code,r.message,n)}return r instanceof Error?r.message:String(r)}function Rr(r,n){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==n.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Kt(r){let n=r.kind==="topic"?r:r.summary,i=n.baseSubject||n.subject,a=Rr(n.excerpt,i),e;if(r.kind==="topic"){let t=r.messages.find(d=>d.id===r.latestId);if(a&&t?.inReplyTo&&t.id!==r.rootId&&t.excerpt===n.excerpt&&(e="reply"),!a){let d=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);d&&(a=d.baseSubject,e="part")}}return{activity:r.activity,preview:a,previewSource:e,filePath:n.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||n.files?.length||0),additions:n.additions,deletions:n.deletions,authorEmail:n.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(t=>t.id),...(r.parts??[]).map(t=>t.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(t=>t.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:n.list,title:i,author:n.fromName||n.fromEmail,date:n.date,type:n.type,version:n.patchVersion,parts:n.patchTotal,replies:r.replyCount}}function Dn(r){return{rows:r.items.map(Kt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function fn(r){let n=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${n(r.getMonth()+1)}-${n(r.getDate())}`}function Pn(r,n){let i=fn(r),a=new Date(r);a.setDate(a.getDate()-1);let e=fn(a),t=new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return d=>{let o=new Date(d);if(!d||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=fn(o),s=c===i?n==="zh"?"\u4ECA\u5929":"Today":c===e?n==="zh"?"\u6628\u5929":"Yesterday":c,p=t.format(o);return{heading:s,label:c===i||c===e?s+" "+p:c,full:c+" "+p,iso:o.toISOString()}}}function Ut(r,n,i){return Math.round(Math.max(n,Math.min(r,i)))}function An(r,n,i,a,e){let t=Math.max(0,r-30),o=r<=730||t<600+(n?0:240),c=i&&!o,s=Math.max(240,Math.min(520,t-360-(c?240:0))),p=Ut(a??r*.31,240,s),h=t-(n?0:p),f=Math.max(240,Math.min(480,h-360)),k=Ut(e??h*.32,240,f);return{inbox:p,ai:k,overlay:o,aiMax:f,inboxMax:c?Math.min(s,t-360-k):s}}var tn=require("react");var En=require("react/jsx-runtime");function mn({label:r,size:n,min:i,max:a,reverse:e=!1,resize:t,dragging:d}){let o=(0,tn.useRef)();(0,tn.useEffect)(()=>()=>{o.current&&d(!1)},[d]);function c(){let s=o.current;s&&(o.current=void 0,t(s.last,!0),d(!1))}return(0,En.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":n,"aria-valuetext":n+" px",onDoubleClick:()=>t(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:n,last:n},d(!0))},onPointerMove:s=>{let p=o.current;!p||p.id!==s.pointerId||(p.last=Ut(p.start+(e?-1:1)*(s.clientX-p.x),i,a),t(p.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let p=s.shiftKey?32:12,h=e?-1:1,f;if(s.key==="Home")f=i;else if(s.key==="End")f=a;else if(s.key==="ArrowLeft")f=n-p*h;else if(s.key==="ArrowRight")f=n+p*h;else return;s.preventDefault(),t(Ut(f,i,a),!0)}})}var nn=require("react");function zn(){let r,n=!1,i=0,a=!1,e=-1/0;function t(o){n=o.scrollTop<=1,i=0,r=void 0,a=!1}function d(o,c,s){if(!o||a||c.clientHeight<=0)return;let p=o<0?"newer":"older";if(r!==p&&(i=0),r=p,i=(p==="newer"?n&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?i+Math.abs(o):0,!(i<s))return a=!0,p}return{beginTouch(o){t(o),e=-1/0},touch(o,c){return d(o,c,42)},wheel(o,c,s){let p=o<0?"newer":"older";return(s-e>180||r&&r!==p)&&t(c),e=s,d(o,c,24)}}}function jn(r,n,i){let a=(0,nn.useRef)(i);a.current=i,(0,nn.useEffect)(()=>{let e=r.current;if(!e)return;let t=zn(),d;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let y=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,x=t.wheel(k.deltaY*y,e,k.timeStamp);x&&a.current(x)}function c(k){let y=k.touches[0];d=k.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,d&&t.beginTouch(e)}function s(k){if(!d||!k||k.identifier!==d.id)return;let y=d.lastY-k.clientY;if(d.lastY=k.clientY,Math.abs(k.clientX-d.x)>Math.abs(k.clientY-d.y))return;let x=t.touch(y,e);x&&a.current(x)}function p(k){if(k.touches.length!==1){d=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),d=void 0}function f(){d=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",p,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",f),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",p),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",f)}},[r,n])}function rn(r){return r==="favorite"||r==="patch"||r==="unread"||r==="watch"?r:"all"}var V=require("react");var Hn="lore-lens/",Dr="kernel-post/";function Ze(r,n){try{let i=localStorage.getItem(Hn+r)??localStorage.getItem(Dr+r);return i===null?n:JSON.parse(i)??n}catch{return n}}function Ae(r,n){try{localStorage.setItem(Hn+r,JSON.stringify(n))}catch{}}function an(r,n){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+n}function Qt(r){let n={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return n;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let t=e[1],d=e[2]??e[3];if(!n[t]&&(t==="author"||(t==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(d))){n[t]=d;continue}}i.push(a)}return n.text=i.join(" "),n}function on(r){let n=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[n.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...n].filter(Boolean).join(" ").trim()}function Pr(r){let n={...r,...Ze("view/"+r.id,{})};return{...n,query:n.query,readFilter:rn(n.readFilter)}}function Yt(r){return r.filter(n=>!n.builtin).map(Pr)}function qn(r,n,i=8){let a=n.trim();return a===""?r.slice(0,i):[a,...r.filter(e=>e!==a)].slice(0,i)}function sn(r){ie("ui.save",r).catch(()=>{})}function Fn(r,n=oe){let[i,a]=(0,V.useState)(r.settings),[e,t]=(0,V.useState)(r.ui.selectedList||""),[d,o]=(0,V.useState)(rn(r.ui.readFilter)),[c,s]=(0,V.useState)(r.ui.searchQuery||""),[p,h]=(0,V.useState)(c),[f,k]=(0,V.useState)(r.ui.listMode||i.listMode),[y,x]=(0,V.useState)(r.ui.compact===!0),[D,j]=(0,V.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{},watch:r.flags.watch??{}})),[w,H]=(0,V.useState)([]),[N]=(0,V.useState)(()=>Ze("reading",void 0)),[q,C]=(0,V.useState)(N?.row),[L,l]=(0,V.useState)(r.ui.diffMode||r.settings.diffMode),[g,P]=(0,V.useState)(Yt(r.views)),[R,_]=(0,V.useState)(r.sync),[Z,A]=(0,V.useState)({}),[J,S]=(0,V.useState)({}),[m,T]=(0,V.useState)("list"),Y=(0,V.useRef)(),X=(0,V.useRef)(new Map),Xe=(0,V.useRef)(w);Xe.current=w;let Re=(0,V.useRef)(!0),[Ie,Ke]=(0,V.useState)(0),[De,Oe]=(0,V.useState)(!1),[Ee,at]=(0,V.useState)(!1),[dt,kt]=(0,V.useState)(""),[bt,Le]=(0,V.useState)(""),[ze,le]=(0,V.useState)(""),[de,ge]=(0,V.useState)([]),[z,G]=(0,V.useState)(!1),[ue,ce]=(0,V.useState)(r.sync.pendingNew),[We,Ue]=(0,V.useState)(r.sync.lastSyncAt),[Qe,pt]=(0,V.useState)(!1),[Ot,et]=(0,V.useState)(),[Ye,it]=(0,V.useState)(!1),[Se,mt]=(0,V.useState)(()=>{let K=Ze("search-history",[]);return Array.isArray(K)?K.filter(U=>typeof U=="string").slice(0,8):[]}),ot=(0,V.useRef)(),At=(0,V.useRef)(r.ui.selectedId),vt=(0,V.useRef)(),$e=(0,V.useRef)(),Ne=(0,V.useRef)(),Ve=(0,V.useRef)(),Ct=(0,V.useRef)(),je=(0,V.useRef)(!0),xe=JSON.stringify([e,c,f,d]),He=(0,V.useRef)(xe);He.current=xe,(0,V.useEffect)(()=>{let K=setTimeout(()=>s(p.trim()),240);return()=>clearTimeout(K)},[p]);let Et=K=>{h(K),s(K.trim()),u(K)};function u(K){K.trim()!==""&&mt(U=>{let $=qn(U,K);return Ae("search-history",$),$})}(0,V.useEffect)(()=>{sn({selectedList:e,searchQuery:c,readFilter:d,listMode:f,compact:y})},[e,c,d,f,y]);let E=(0,V.useCallback)(async(K=!1,U=!1)=>{if(K&&(Ne.current||$e.current||!ot.current))return;Ne.current?.abort();let $=new AbortController;Ne.current=$,Oe(!0),Le("");try{async function ne(Pe,ht){let st=await ie("list.query",{projection:"reader-v3",list:e,query:c,mode:f,readFilter:d,limit:i.pageSize,cursor:Pe,loadOlder:ht,includeNew:!1},$.signal);return"rows"in st?st:Dn(st)}let O=await ne(K?ot.current:null,K);if($.signal.aborted||He.current!==xe)return;let he=X.current.get(xe),tt=[...O.rows],qe=U&&he?.rows[0],yt=new Set;for(;qe&&O.cursor&&O.rows.length&&!yt.has(O.cursor);){let Pe=O.rows[O.rows.length-1];if(Pe.date<qe.date||Pe.date===qe.date&&Pe.key.localeCompare(qe.key)>=0)break;if(yt.add(O.cursor),O=await ne(O.cursor,!1),$.signal.aborted||He.current!==xe)return;tt.push(...O.rows)}let jt=he?.rows??[],Ht=U&&jt.length>0,Jt=new Map((K||Ht?jt:[]).map(Pe=>[Pe.key,Pe]));for(let Pe of tt)Jt.set(Pe.key,Pe);let Wt=[...Jt.values()].sort((Pe,ht)=>ht.date-Pe.date||Pe.key.localeCompare(ht.key));if(K&&!tt.length&&O.olderError)return T("older"),Le(O.olderError),!1;let dn=Ht?he?.cursor:O.cursor,Cn=Ht?he.more:O.hasMore&&!!dn;if(ot.current=dn,X.current.set(xe,{rows:Wt,cursor:dn,more:Cn}),X.current.size>12&&X.current.delete(X.current.keys().next().value),H(Wt),kt(xe),at(Cn),ce(O.pending),Re.current){Re.current=!1;let Pe=At.current;if(!N?.row&&Pe&&!Wt.some(ht=>ht.id===Pe)){let ht=await ie("mail.get",{id:Pe,fetch:!1},$.signal);if(!$.signal.aborted&&ht.mail){let st=ht.summary;C(pr=>pr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!N?.row&&!c&&d==="all"&&C(ht=>ht??Wt.find(st=>st.id===Pe)??Wt[0])}return!0}catch(ne){$.signal.aborted||(T(K?"older":"list"),Le(n(ne)))}finally{Ne.current===$&&(Ne.current=void 0,Oe(!1))}},[e,c,d,f,i.pageSize,i.hideBots,xe,N,n]);(0,V.useEffect)(()=>{$e.current?.abort(),$e.current=void 0;let K=X.current.get(xe);H(K?.rows??[]),kt(K?xe:""),at(K?.more??!1),ot.current=K?.cursor,Ve.current?.abort(),Ve.current=void 0,S({}),pt(!1),et(void 0),it(!1)},[xe]),(0,V.useEffect)(()=>(E(!1,!!X.current.get(xe)),()=>Ne.current?.abort()),[E,Ie]),(0,V.useEffect)(()=>{q&&sn({selectedId:q.id})},[q?.id]);let te=e?[e]:i.watchedLists;async function ke(K=!1){if(!c||Ve.current)return;let U=new AbortController;Ve.current=U,pt(!0),et(void 0),Le(""),u(c);let $={...J};try{for(let O of te){if(U.signal.aborted)return;if(!(K&&!$[O]?.error)&&!($[O]&&!$[O].error&&$[O].next===void 0)){et(O);try{let he=await ie("search.remote",{query:c,lists:[O],offset:$[O]?.next??0,limit:i.pageSize},U.signal);if(U.signal.aborted)return;if(he.error)throw new Error(he.error);$[O]={next:he.nextOffset}}catch(he){if(U.signal.aborted)return;$[O]={next:$[O]?.next??0,error:n(he)}}if(U.signal.aborted)return;S({...$})}}if(U.signal.aborted)return;let ne=te.filter(O=>$[O]?.error);it(te.every(O=>!!$[O]&&!$[O].error&&$[O].next===void 0)),pt(!1),Ve.current=void 0,await E(!1,!0),ne.length&&He.current===xe&&(T("remote"),Le(ne.map(O=>O+" \xB7 "+$[O].error).join(" | ")))}finally{Ve.current===U&&(Ve.current=void 0,je.current&&(pt(!1),et(void 0)))}}let _e=(0,V.useCallback)(()=>{Ve.current?.abort(),Ve.current=void 0,pt(!1),et(void 0),it(!1)},[]),Me=(0,V.useCallback)(K=>{if(vt.current)return vt.current;let U=new AbortController;Ct.current=U,G(!0);let $=K??[...new Set([...i.watchedLists,...e?[e]:[]])],ne=ie("sync.run",{lists:$},U.signal).then(O=>{if(U.signal.aborted)return;le(O.errors.join(" \xB7 "));let he=$.filter(qe=>O.errors.some(yt=>yt.startsWith(qe+":")));ge(O.errors.length===0?[]:he.length>0?he:$),_(O.status),A(qe=>{let yt={...qe};for(let jt of $){delete yt[jt];let Ht=O.errors.find(Jt=>Jt.startsWith(jt+":"));Ht&&(yt[jt]=Ht)}return yt}),Ue(O.status.lastSyncAt),ce(O.status.pendingNew);let tt=JSON.parse(He.current)[3]==="favorite";return O.fetched&&(!Xe.current.length||tt)&&!$e.current&&Ke(qe=>qe+1),O}).catch(O=>{U.signal.aborted||(le(n(O)),ge($))}).finally(()=>{Ct.current===U&&(vt.current=void 0,Ct.current=void 0,je.current&&G(!1))});return vt.current=ne,ne},[e,i.watchedLists,n]);(0,V.useEffect)(()=>{let K=!1;async function U(){vt.current&&await vt.current,K||await Me()}U();let $=setInterval(()=>{document.hidden||Me()},i.syncIntervalMinutes*6e4);return()=>{K=!0,clearInterval($)}},[Me,i.syncIntervalMinutes]),(0,V.useEffect)(()=>(je.current=!0,()=>{je.current=!1,Ct.current?.abort(),Ve.current?.abort(),$e.current?.abort()}),[]);let Ge=(0,V.useRef)(Promise.resolve()),Lt=(0,V.useCallback)((K,U)=>(Ge.current=Ge.current.then(async()=>{let $=await ie("flags.set",{id:K,kind:"favorite",value:U});if(je.current){j($.flags);for(let ne of X.current.keys()){let[,O,,he]=JSON.parse(ne);(he==="favorite"||/is:(?:starred|favorite)/.test(O))&&X.current.delete(ne)}/favorite|is:starred/.test(He.current)&&Ke(ne=>ne+1)}}).catch($=>{je.current&&(T("flag"),Y.current=()=>{Lt(K,U)},Le(n($)))}),Ge.current),[n]),Nt=(0,V.useCallback)((K,U=!0)=>{let $=(Array.isArray(K)?K:[K]).filter(ne=>ne.trim()!=="");return $.length===0?Promise.resolve():(j(ne=>{let O={...ne.read??{}},he=Date.now();for(let tt of $){let qe=tt.toLowerCase();U?O[qe]=he:delete O[qe]}return{...ne,read:O}}),ie("flags.set",{ids:$,kind:"read",value:U}).then(ne=>{if(!je.current)return;j(ne.flags);let[,O,,he]=JSON.parse(He.current);if(he==="unread"||/is:(?:unread|read)\b/i.test(O)){for(let tt of X.current.keys()){let[,qe,,yt]=JSON.parse(tt);(yt==="unread"||/is:(?:unread|read)\b/i.test(qe))&&X.current.delete(tt)}Ke(tt=>tt+1)}}).catch(ne=>{je.current&&Le(n(ne))}))},[n]),zt=(0,V.useCallback)(async()=>{try{let[K,U,$,ne]=JSON.parse(He.current),O=await ie("read.markAll",{...K?{list:K}:{},query:U??"",mode:$,readFilter:ne});if(!je.current)return;j(O.flags);for(let he of X.current.keys()){let[,tt,,qe]=JSON.parse(he);(qe==="unread"||/is:(?:unread|read)\b/i.test(tt))&&X.current.delete(he)}(ne==="unread"||/is:(?:unread|read)\b/i.test(U??""))&&Ke(he=>he+1)}catch(K){je.current&&Le(n(K))}},[n]),Tt=(0,V.useCallback)((K,U)=>(j($=>{let ne={...$.watch??{}},O=K.toLowerCase();return U?ne[O]=Date.now():delete ne[O],{...$,watch:ne}}),ie("flags.set",{id:K,kind:"watch",value:U}).then($=>{if(!je.current)return;j($.flags);let[,,,ne]=JSON.parse(He.current);if(ne==="watch"){for(let O of X.current.keys()){let[,,,he]=JSON.parse(O);he==="watch"&&X.current.delete(O)}Ke(O=>O+1)}}).catch($=>{je.current&&Le(n($))})),[n]),I=(0,V.useCallback)(K=>{X.current.clear(),H([]),ce(K.pendingNew),_(K),Ke(U=>U+1)},[]);async function ee(K=!1){if($e.current||Ne.current||Ve.current||He.current!==xe)return!1;let U=new AbortController;$e.current=U;try{let $=ue;if(K&&!$){let ne=await Me(e?[e]:void 0);if(!ne||U.signal.aborted||He.current!==xe||($=ne.status.pendingNew,!$&&!ne.ok))return!1}return $&&await ie("sync.applyNew",{},U.signal),U.signal.aborted||He.current!==xe?!1:!!await E(!1,!0)}catch($){return!U.signal.aborted&&He.current===xe&&(T("new"),Le(n($))),!1}finally{$e.current===U&&($e.current=void 0)}}function me(K){K.hideBots!==i.hideBots&&X.current.clear(),a(K)}return{settings:i,bookmark:N,diffMode:L,setDiffMode:l,views:g,setViews:P,status:R,scopeErrors:Z,remoteState:J,remoteLists:te,applyQuery:Et,retry:()=>m==="remote"?ke(!0):m==="new"?ee():m==="flag"?Y.current?.():E(m==="older"),applySettings:me,scope:e,setScope:t,filter:d,setFilter:o,query:c,draft:p,setDraft:h,mode:f,setMode:k,compact:y,setCompact:x,flags:D,favorite:Lt,markRead:Nt,markAllRead:zt,watch:Tt,cacheCleared:I,rows:w,loadedKey:dt,selected:q,setSelected:C,load:E,more:Ee,busy:De,error:bt,syncError:ze,failedLists:de,sync:Me,syncing:z,lastSync:We,pending:ue,showNew:ee,searchArchive:ke,cancelSearch:_e,searching:Qe,searchingList:Ot,remoteDone:Ye,searchHistory:Se,listKey:xe}}var ve=require("react");var v=require("react/jsx-runtime");function Bn({boot:r,knownLists:n=r.knownLists,box:i,t:a,close:e}){let[t,d]=(0,ve.useState)(i.settings),[o,c]=(0,ve.useState)("archives"),[s,p]=(0,ve.useState)(""),[h,f]=(0,ve.useState)(""),k=n.filter(m=>!t.watchedLists.includes(m)&&m.toLowerCase().includes(s.trim().toLowerCase())),[y,x]=(0,ve.useState)(""),[D,j]=(0,ve.useState)(!1),[w,H]=(0,ve.useState)(""),[N,q]=(0,ve.useState)(!1),[C,L]=(0,ve.useState)(),[l,g]=(0,ve.useState)(),[P,R]=(0,ve.useState)();(0,ve.useEffect)(()=>{if(o!=="reading")return;let m=new AbortController;return ie("models.list",{},m.signal).then(T=>{m.signal.aborted||L(T)}).catch(T=>{m.signal.aborted||x(oe(T,a))}),()=>m.abort()},[o]),(0,ve.useEffect)(()=>{if(o!=="storage")return;let m=new AbortController;return ie("cache.stats",{},m.signal).then(T=>{m.signal.aborted||g(T)}).catch(T=>{m.signal.aborted||x(oe(T,a))}),()=>m.abort()},[o]);let _=(m,T)=>d(Y=>({...Y,[m]:T}));function Z(m){let T=m.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(T)){x(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!t.watchedLists.includes(T)){if(t.watchedLists.length>=20){x(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}_("watchedLists",[...t.watchedLists,T])}p(""),f(""),x("")}async function A(){j(!0),x("");try{let m=await ie("settings.update",{settings:t});i.applySettings(m.settings),e()}catch(m){x(oe(m,a))}finally{j(!1)}}async function J(m){q(!0),H("");try{let T=await ie("providers.probe",{providerId:m,config:t});H(T.probe.message)}catch(T){H(oe(T,a))}finally{q(!1)}}async function S(m){let T=m==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):m==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(T)){R(m),x("");try{let Y=await ie("cache.clear",{scope:m});g(Y.cache),m!=="ai"&&i.cacheCleared(Y.sync)}catch(Y){x(oe(Y,a))}finally{R(void 0)}}}return(0,v.jsxs)(_t,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,v.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([m,T])=>(0,v.jsx)("button",{"aria-pressed":o===m,onClick:()=>c(m),children:T},m))}),(0,v.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"kp-archive-picker",children:[(0,v.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,v.jsx)("input",{value:s,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:m=>{p(m.target.value),f("")},onKeyDown:m=>{m.key==="Enter"&&!m.nativeEvent.isComposing&&s.trim()&&(m.preventDefault(),Z(s))}})]}),(0,v.jsxs)("div",{className:"kp-input-pair",children:[(0,v.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:m=>f(m.target.value),children:[(0,v.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(m=>(0,v.jsx)("option",{value:m,children:m},m))]}),(0,v.jsx)("button",{onClick:()=>Z(h||s),disabled:!h&&!s.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!t.watchedLists.length&&(0,v.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:t.watchedLists.map(m=>(0,v.jsxs)("li",{children:[(0,v.jsx)(W,{name:"inbox"}),(0,v.jsx)("span",{children:m}),(0,v.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+m,onClick:()=>_("watchedLists",t.watchedLists.filter(T=>T!==m)),children:(0,v.jsx)(W,{name:"close",size:14})})]},m))}),(0,v.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,v.jsx)("input",{type:"number",min:"1",max:"1440",value:t.syncIntervalMinutes,onChange:m=>_("syncIntervalMinutes",Number(m.target.value))})]})]}),o==="reading"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,v.jsxs)("select",{value:t.locale,onChange:m=>_("locale",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,v.jsxs)("select",{value:t.aiLanguage,onChange:m=>_("aiLanguage",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,v.jsxs)("select",{value:JSON.stringify([t.aiProvider,t.aiModel]),onChange:m=>{let[T,Y]=JSON.parse(m.target.value);d(X=>({...X,aiProvider:T,aiModel:Y}))},children:[(0,v.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(C?.defaultSelection?" \xB7 "+C.defaultSelection.model:"")}),t.aiModel&&!C?.models.some(m=>m.provider===t.aiProvider&&m.id===t.aiModel)&&(0,v.jsx)("option",{value:JSON.stringify([t.aiProvider,t.aiModel]),children:t.aiModel}),C?.models.map(m=>(0,v.jsxs)("option",{value:JSON.stringify([m.provider,m.id]),children:[m.providerName," \xB7 ",m.name]},m.provider+"/"+m.id))]})]}),(0,v.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,v.jsxs)("select",{value:t.aiReasoningEffort,onChange:m=>_("aiReasoningEffort",m.target.value),children:[(0,v.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,v.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,v.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.hideBots,onChange:m=>_("hideBots",m.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.loadRemoteImages,onChange:m=>_("loadRemoteImages",m.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(m=>{let T=i.status.cursors[m];return(0,v.jsxs)("li",{children:[(0,v.jsx)("b",{children:m})," ",(0,v.jsx)("span",{children:T?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,v.jsx)("small",{children:i.scopeErrors[m]||(T?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(T.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},m)})}),(0,v.jsxs)("details",{children:[(0,v.jsx)(Fe,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,v.jsxs)("select",{value:t.primarySource,onChange:m=>_("primarySource",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,v.jsxs)("select",{value:t.fallbackSource,onChange:m=>_("fallbackSource",m.target.value),children:[(0,v.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:["HTTP URL",(0,v.jsx)("input",{type:"url",value:t.http.baseUrl,onChange:m=>_("http",{...t.http,baseUrl:m.target.value})})]}),(0,v.jsxs)("label",{children:["NNTP",(0,v.jsx)("input",{value:t.nntp.host,onChange:m=>_("nntp",{...t.nntp,host:m.target.value})})]}),(0,v.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,v.jsx)("input",{type:"number",min:"1",max:"65535",value:t.nntp.port,onChange:m=>_("nntp",{...t.nntp,port:Number(m.target.value)})})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:t.nntp.tls,onChange:m=>_("nntp",{...t.nntp,tls:m.target.checked})}),"TLS"]}),(0,v.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(m=>(0,v.jsxs)("button",{disabled:N,onClick:()=>J("lore-"+m),children:[a("\u6D4B\u8BD5 ","Test "),m.toUpperCase()]},m))}),w&&(0,v.jsx)("p",{role:"status",children:w})]})]})]}),o==="storage"&&(0,v.jsx)(v.Fragment,{children:l?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"kp-cache-dir",title:l.dataDir,children:l.dataDir}),(0,v.jsxs)("dl",{className:"kp-cache-stats",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,v.jsx)("dd",{children:l.mailCount})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,v.jsxs)("dd",{children:[l.rawCount," \xB7 ",$t(l.rawBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,v.jsx)("dd",{children:$t(l.parsedBytes)})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,v.jsxs)("dd",{children:[l.aiCount," \xB7 ",$t(l.aiBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,v.jsx)("dd",{children:l.favorites})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,v.jsx)("dd",{children:$t(l.totalBytes)})]})]}),(0,v.jsxs)("div",{className:"kp-cache-actions",children:[(0,v.jsx)("button",{type:"button",disabled:!!P,onClick:()=>{S("ai")},children:P==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,v.jsx)("button",{type:"button",disabled:!!P,onClick:()=>{S("mails")},children:P==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,v.jsx)("button",{type:"button",className:"kp-danger",disabled:!!P,onClick:()=>{S("all")},children:P==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,v.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,v.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,v.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,v.jsx)("button",{className:"kp-primary",onClick:A,disabled:D||!t.watchedLists.length||t.syncIntervalMinutes<1||t.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function On({box:r,t:n,close:i}){let a=Qt(r.draft),[e,t]=(0,ve.useState)(a.text),[d,o]=(0,ve.useState)(a.author),[c,s]=(0,ve.useState)(a.type),[p,h]=(0,ve.useState)(a.since),[f,k]=(0,ve.useState)(r.scope),[y,x]=(0,ve.useState)(r.filter),[D,j]=(0,ve.useState)(r.mode),{views:w,setViews:H}=r,[N,q]=(0,ve.useState)(""),[C,L]=(0,ve.useState)(""),l=on({text:e,author:d,type:c,since:p});function g(){r.setMode(D),r.applyQuery(l),r.setScope(f),r.setFilter(y),i()}async function P(){try{let R=await ie("views.save",{name:N,query:l||"since:1970-01-01",mode:D,scope:f,readFilter:y});Ae("view/"+R.view.id,{scope:f,readFilter:y,query:l}),H(Yt(R.views)),q("")}catch(R){L(oe(R,n))}}return(0,v.jsxs)(_t,{title:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[n("\u663E\u793A\u65B9\u5F0F","Group by"),(0,v.jsxs)("select",{value:D,onChange:R=>j(R.target.value),children:[(0,v.jsx)("option",{value:"topic",children:n("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,v.jsx)("option",{value:"mail",children:n("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,v.jsx)("option",{value:"patch",children:n("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,v.jsxs)("details",{open:!!e,children:[(0,v.jsx)(Fe,{children:n("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,v.jsxs)("label",{children:[n("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,v.jsx)("input",{value:e,onChange:R=>t(R.target.value)})]})]}),(0,v.jsxs)("label",{children:[n("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,v.jsx)("input",{value:d,onChange:R=>o(R.target.value)})]}),(0,v.jsxs)("div",{className:"kp-two",children:[(0,v.jsxs)("label",{children:[n("\u7C7B\u578B","Type"),(0,v.jsxs)("select",{value:c,onChange:R=>s(R.target.value),children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8","All")}),(0,v.jsx)("option",{value:"patch",children:"Patch"}),(0,v.jsx)("option",{value:"rfc",children:"RFC"}),(0,v.jsx)("option",{value:"pull",children:"Pull request"}),(0,v.jsx)("option",{value:"discuss",children:n("\u8BA8\u8BBA","Discussion")})]})]}),(0,v.jsxs)("label",{children:[n("\u65F6\u95F4\u8303\u56F4","Date range"),(0,v.jsxs)("select",{value:p,onChange:R=>h(R.target.value),children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(R=>(0,v.jsx)("option",{value:R+"d",children:n("\u8FC7\u53BB "+R+" \u5929","Last "+R+" days")},R))]})]})]}),(0,v.jsxs)("details",{children:[(0,v.jsxs)(Fe,{children:[n("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",w.length]}),!w.length&&(0,v.jsx)("p",{className:"kp-muted",children:n("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:w.map(R=>(0,v.jsxs)("li",{children:[(0,v.jsx)("button",{onClick:()=>{let _=Qt(R.query);t(_.text),o(_.author),s(_.type),h(_.since),k(R.scope??""),x(R.readFilter??"all"),R.mode&&j(R.mode)},children:R.name}),(0,v.jsx)("button",{title:n("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":n("\u5220\u9664\u89C6\u56FE ","Delete view ")+R.name,onClick:async()=>{try{let _=await ie("views.remove",{id:R.id});H(Yt(_.views)),Ae("view/"+R.id,{})}catch(_){L(oe(_,n))}},children:(0,v.jsx)(W,{name:"trash",size:14})})]},R.id))}),(0,v.jsxs)("label",{children:[n("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,v.jsxs)("span",{className:"kp-input-pair",children:[(0,v.jsx)("input",{value:N,placeholder:n("\u89C6\u56FE\u540D\u79F0","View name"),onChange:R=>q(R.target.value)}),(0,v.jsx)("button",{onClick:P,disabled:!N.trim(),children:n("\u4FDD\u5B58","Save")})]})]})]}),C&&(0,v.jsx)("p",{className:"kp-notice",children:C})]}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:()=>{t(""),o(""),s(""),h(""),j("topic"),k(""),x("all")},children:n("\u91CD\u7F6E","Reset")}),(0,v.jsx)("button",{className:"kp-primary",onClick:g,children:n("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var nt=require("react");function hn(r,n=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,n-r*864e5),to:n}}var Ar=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Bt(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(n=>!Ar.has(n)&&!/^v?\d+$/.test(n)))]}function Wn(r,n){let i=new Set(Bt([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=n.flatMap(Bt).filter(t=>i.has(t)),e=(r.files??[]).map(t=>t.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Bt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Bt(r.baseSubject)])].slice(0,7)}function $n(r,n,i,a,e,t){let{from:d,to:o}=hn(a,e),c=r.id.toLowerCase(),s=new Set([c,...(r.references||[]).map(k=>k.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),p=new Set(r.files||[]),h=new Set(Bt(r.baseSubject)),f=new Map;for(let k of n){let y=k.id.toLowerCase();if(!y||y===c||!Number.isFinite(k.date)||k.date<d||k.date>o)continue;let x=new Set(Bt(k.baseSubject+" "+(k.excerpt||""))),D=[...h].filter(q=>x.has(q)).length,j=t.filter(q=>x.has(q)),w=i.get(y);if(!w&&[...k.references||[],k.inReplyTo||"",k.id].some(q=>s.has(q.toLowerCase()))&&(w="thread"),!w&&r.seriesKey&&r.seriesKey===k.seriesKey&&(w="series"),!w&&k.files?.some(q=>p.has(q))&&(w="files"),!w&&h.size&&r.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(w="subject"),!w&&(D>=2||j.some(q=>/[_\d]/.test(q))&&(D||j.length>=2))&&(w="terms"),!w)continue;let H={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[w]+Math.min(D,8),N=f.get(y);(!N||N.score<H||N.score===H&&!N.source.mail.excerpt&&k.excerpt)&&f.set(y,{source:{mail:k,reason:w},score:H})}return[...f.values()].sort((k,y)=>y.score-k.score||y.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(y.source.mail.id)).map(k=>k.source)}var ye=require("react");function Er(r){let n=r.trim();if(/^https?:\/\//i.test(n)||/^mailto:/i.test(n))return n}function It(r,n=""){let i=[],a=r,e=0,t=d=>{d!==""&&i.push(d)};for(;a.length>0;){let d=/`([^`]+)`/.exec(a),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),c=/\*\*([^*]+)\*\*/.exec(a),s=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),p=[];if(d&&p.push({start:d.index,len:d[0].length,type:"code",match:d}),o&&p.push({start:o.index,len:o[0].length,type:"link",match:o}),c&&p.push({start:c.index,len:c[0].length,type:"bold",match:c}),s){let k=s[0].startsWith("*")?s.index:s.index+1,y=s[0].replace(/^[^*]/,"");p.push({start:k,len:y.length,type:"italic",match:{...s,0:y}})}if(p.length===0){t(a);break}p.sort((k,y)=>k.start-y.start||k.len-y.len);let h=p[0];t(a.slice(0,h.start));let f=`${n}-${e++}`;if(h.type==="code")i.push((0,ye.createElement)("code",{key:f},h.match[1]));else if(h.type==="link"){let k=Er(h.match[2]);k!==void 0?i.push((0,ye.createElement)("a",{key:f,href:k,target:"_blank",rel:"noopener noreferrer nofollow"},...It(h.match[1],f))):i.push(h.match[1])}else h.type==="bold"?i.push((0,ye.createElement)("strong",{key:f},...It(h.match[1],f))):h.type==="italic"&&i.push((0,ye.createElement)("em",{key:f},...It(h.match[1],f)));a=a.slice(h.start+h.len)}return i}function gn(r){let n=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,e=0;for(;a<n.length;){let t=n[a];if(t.trim()===""){a+=1;continue}let d=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(t.trim());if(d!==null){let p=[];for(a+=1;a<n.length&&!/^```\s*$/.test(n[a].trim());)p.push(n[a]),a+=1;a<n.length&&(a+=1),i.push((0,ye.createElement)("pre",{key:`code-${e++}`},(0,ye.createElement)("code",{className:d[1]?`language-${d[1]}`:void 0},p.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(t);if(o!==null){i.push((0,ye.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...It(o[2],`h${e}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(t)){i.push((0,ye.createElement)("hr",{key:`hr-${e++}`})),a+=1;continue}if(/^>\s?/.test(t)){let p=[];for(;a<n.length&&/^>\s?/.test(n[a]);)p.push(n[a].replace(/^>\s?/,"")),a+=1;i.push((0,ye.createElement)("blockquote",{key:`q-${e++}`},...gn(p.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(t)){let p=/^\s*\d+[.)]\s+/.test(t),h=[];for(;a<n.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(n[a]);){let f=n[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${e++}`,y=[];for(a+=1;a<n.length&&/^\s{2,}/.test(n[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(n[a]);)y.push(n[a].replace(/^\s{2,}/,"")),a+=1;h.push((0,ye.createElement)("li",{key:k},...It(f,k),...y.length>0?[(0,ye.createElement)(ye.Fragment,{key:`${k}-n`},...gn(y.join(`
`)))]:[]))}i.push((0,ye.createElement)(p?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(t)&&a+1<n.length&&/^\s*\|[\s:|-]+\|\s*$/.test(n[a+1])){let p=t.trim().replace(/^\||\|$/g,"").split("|").map(f=>f.trim());a+=2;let h=[];for(;a<n.length&&/^\s*\|.*\|\s*$/.test(n[a]);){let f=n[a].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());h.push((0,ye.createElement)("tr",{key:`tr-${e++}`},...f.map((k,y)=>(0,ye.createElement)("td",{key:y},...It(k,`td-${e}-${y}`))))),a+=1}i.push((0,ye.createElement)("table",{key:`table-${e++}`},(0,ye.createElement)("thead",null,(0,ye.createElement)("tr",null,...p.map((f,k)=>(0,ye.createElement)("th",{key:k},...It(f,`th-${k}`))))),(0,ye.createElement)("tbody",null,...h)));continue}let c=[];for(;a<n.length&&n[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(n[a]);)c.push(n[a]),a+=1;c.length||c.push(n[a++]);let s=`p-${e++}`;i.push((0,ye.createElement)("p",{key:s},...It(c.join(`
`),s)))}return i}function ln({text:r,className:n=""}){return r?(0,ye.createElement)("div",{className:`lr-md ${n}`.trim()},...gn(r)):null}var we=require("react/jsx-runtime"),Vn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function _n({data:r,lists:n,language:i,locale:a,budget:e,t,open:d}){let[o,c]=(0,nt.useState)(()=>String(Ze("timeline-days",7))),[s,p]=(0,nt.useState)(!1),[h,f]=(0,nt.useState)(""),[k,y]=(0,nt.useState)(""),[x,D]=(0,nt.useState)([]),[j,w]=(0,nt.useState)(0),[H,N]=(0,nt.useState)([]),[q,C]=(0,nt.useState)(""),[L,l]=(0,nt.useState)(""),g=(0,nt.useRef)();(0,nt.useEffect)(()=>()=>g.current?.abort(),[]);let P=Number(o),R=Number.isSafeInteger(P)&&P>=1;async function _(){if(!R||g.current)return;let A=new AbortController;g.current=A;let J=Date.now(),S=hn(P,J),m=r.mail??r.summary,T=[...new Set([m.list,...n].filter(Boolean))],Y=new Map,X=[];function Xe(De,Oe){for(let Ee of De)Y.set(Ee.id.toLowerCase(),Oe),X.push(Ee)}function Re(De){A.signal.aborted||D(Oe=>[...Oe,De])}function Ie(){A.signal.throwIfAborted()}async function Ke(De,Oe){let Ee="";if(await Ft(De,{onDelta:at=>{A.signal.aborted||Oe(at)},onError:at=>{Ee=at.message||t("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},A.signal),Ie(),Ee)throw Error(Ee)}Ae("timeline-days",P),p(!0),f(t("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),C(""),N([]),w(0),D([]),y(""),l(Mt(S.from,a)+" \u2014 "+Mt(S.to,a));try{Xe(r.thread?.flat.map(z=>z.summary)??[],"thread"),Xe(r.seriesParts??[],"series");for(let z of r.revisions?.items??[])Y.set(z.id.toLowerCase(),"revision"),X.push({...m,id:z.id,date:z.date,subject:z.subject,baseSubject:z.subject,fromName:z.author,excerpt:void 0,files:void 0});let De="";try{await Ke({mailId:m.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},z=>{De+=z})}catch{Ie(),Re(t("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let Oe=[];try{let z=JSON.parse(De.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(z)&&(Oe=z.filter(G=>typeof G=="string"))}catch{}let Ee=Wn(m,Oe),at="since:"+new Date(S.from).toISOString().slice(0,10),dt=Ee.map(z=>"subject:"+z),kt=[...dt,...(m.files||[]).slice(0,3).map(z=>'path:"'+z.replace(/["()]/g," ")+'"')],bt=z=>z.map(G=>"("+at+" "+G+")").join(" OR ");if(f(t("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),kt.length)try{let z;for(let G=0;G<3;G++){let ue=await ie("list.query",{mode:"mail",limit:200,query:bt(kt),cursor:z,includeNew:!0,loadOlder:!1},A.signal);Ie();for(let ce of ue.items)ce.kind==="mail"&&X.push(ce.summary);if(ue.items.length<200||!ue.nextCursor||z===ue.nextCursor)break;z=ue.nextCursor}}catch(z){Ie(),Re(t("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+oe(z,t))}try{let z=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await ie("thread.load",{id:m.id,fetchRemote:!0},A.signal);Ie(),Xe(z.thread?.flat.map(G=>G.summary)??[],"thread"),z.error&&Re(t("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+z.error)}catch(z){Ie(),Re(t("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+oe(z,t))}if(dt.length)for(let z of T){f(t("\u6B63\u5728\u68C0\u7D22 ","Searching ")+z+"\u2026");try{let G=0;for(let ue=0;ue<2;ue++){let ce=await ie("search.remote",{lists:[z],query:bt(dt),limit:100,offset:G},A.signal);if(Ie(),X.push(...ce.items.map(We=>We.summary)),ce.error){Re(z+" \xB7 "+ce.error);break}if(ce.nextOffset===void 0||ce.nextOffset<=G)break;ue===1&&Re(z+" \xB7 "+t("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),G=ce.nextOffset}}catch(G){Ie(),Re(z+" \xB7 "+oe(G,t))}}Ie();let Le=$n(m,X,Y,P,J,Ee);w(Le.length);for(let z of Le.filter(G=>!G.mail.excerpt?.trim()).slice(0,4))try{let G=await lt({id:z.mail.id,fetch:!0},A.signal);if(Ie(),G.mail){let ue=G.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(ce=>!/^>|^Signed-off-by:|^-- $/.test(ce)).join(" ").trim();z.mail={...z.mail,excerpt:ue.slice(0,350)}}}catch{Ie()}let ze=Math.min(19e3,Math.floor((e||24e3)*.24)),le=0,de=[],ge=z=>JSON.stringify({date:new Date(z.mail.date).toISOString(),id:z.mail.id,from:z.mail.fromName,subject:z.mail.subject,relation:z.reason,excerpt:(z.mail.excerpt||"").slice(0,350)});for(let z of Le){let G=ge(z).length+1;if(!(G+le>ze)&&(de.push(z),le+=G,de.length===16))break}if(de.sort((z,G)=>z.mail.date-G.mail.date||z.mail.id.localeCompare(G.mail.id)),N(de),!de.length){f(t("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}f(t("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await Ke({mailId:m.id,action:"custom",scope:"selection",language:i,selectionText:de.map(ge).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(S.from).toISOString()+" to "+new Date(J).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},z=>C(G=>G+z)),f("")}catch(De){A.signal.aborted||(y(oe(De,t)),f(""))}finally{g.current===A&&(g.current=void 0,A.signal.aborted||p(!1))}}function Z(){g.current?.abort(),g.current=void 0,p(!1),f(t("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,we.jsxs)("section",{className:"kp-timeline",children:[(0,we.jsxs)("form",{className:"kp-tools",onSubmit:A=>{A.preventDefault(),_()},children:[(0,we.jsxs)("label",{children:[t("\u6700\u8FD1","Last")," ",(0,we.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":t("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:A=>c(A.target.value)})," ",t("\u5929","days")]}),(0,we.jsxs)("button",{type:"submit",disabled:s||!R,children:[(0,we.jsx)(W,{name:"search"}),t("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,we.jsx)("button",{type:"button",onClick:Z,children:t("\u505C\u6B62","Stop")})]}),(0,we.jsx)("small",{children:L||t("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,we.jsx)("p",{role:"status",children:h}),k&&(0,we.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!x.length&&(0,we.jsxs)("details",{children:[(0,we.jsxs)(Fe,{children:[t("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",x.length,")"]}),x.map((A,J)=>(0,we.jsx)("p",{children:A},J))]}),q&&(0,we.jsx)("div",{onClick:A=>{let J=A.target.closest("a");if(!J)return;let S=new URL(J.href);if(S.hostname!=="lore.kernel.org")return;let m="";try{m=decodeURIComponent(S.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let T=H.find(Y=>Y.mail.id===m);T&&(A.preventDefault(),d(m,T.mail.subject))},children:(0,we.jsx)(ln,{text:q})}),!!H.length&&(0,we.jsxs)("div",{className:"kp-related",children:[(0,we.jsxs)("h4",{children:[t("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",H.length," / ",j]}),H.map(({mail:A,reason:J})=>(0,we.jsxs)("button",{onClick:()=>d(A.id,A.baseSubject),children:[(0,we.jsx)("time",{children:Mt(A.date,a)}),(0,we.jsx)("span",{children:A.baseSubject}),(0,we.jsx)("small",{children:t(Vn[J][0],Vn[J][1])})]},A.id))]})]})}var se=require("react");function Dt(r){let n=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?n.split(/^(?:diff --git |--- a\/)/m)[0]:n).split(`
`),e=[];for(let t=0;t<a.length;){if(!a[t].trim()||/^---\s*$/.test(a[t])){t++;continue}let d=a[t];if(/^--\s*$/.test(d)){e.push({kind:"signature",text:a.slice(t+1).join(`
`).trim()});break}let o="prose";/^>/.test(d)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(d)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(d.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(d)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(d)&&(o="code");let c=t++;for(;t<a.length&&a[t].trim();){let s=a[t];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;t++}e.push({kind:o,text:a.slice(c,t).join(`
`)})}return e}var ct=require("react");var jr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Hr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),qr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function kn(r,n=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||n&&i.startsWith("mailto:"))}function Kn(r,n){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let t=document.implementation.createHTMLDocument("sanitized"),d=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(t.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let p=c,h=p.tagName.toLowerCase();if(Hr.has(h))return;if(h==="img"){a+=1;let y=p.getAttribute("src")??"",x=p.getAttribute("alt")??"",D=/^https?:\/\//i.test(y.trim());if(!n.allowRemoteImages||!kn(y,!1)||!D){i+=1;let w=t.createElement("span");w.setAttribute("class","lr-img-blocked"),w.textContent=n.blockedLabel(x),s.appendChild(w);return}let j=t.createElement("img");j.setAttribute("src",y.trim()),j.setAttribute("alt",x.slice(0,200)),j.setAttribute("loading","lazy"),j.setAttribute("referrerpolicy","no-referrer"),s.appendChild(j);return}if(!jr.has(h)){for(let y of Array.from(p.childNodes))d(y,s);return}let f=t.createElement(h),k=qr[h];if(k!==void 0)for(let y of Array.from(p.attributes)){let x=y.name.toLowerCase();if(!x.startsWith("on")&&k.has(x)){if(x==="href"||x==="src"){h==="a"&&kn(y.value,!0)&&f.setAttribute("href",y.value.trim()),h==="img"&&kn(y.value,!1)&&f.setAttribute("src",y.value.trim());continue}if(x==="colspan"||x==="rowspan"||x==="span"||x==="start"){let D=Number(y.value);Number.isFinite(D)&&D>=1&&D<=100&&f.setAttribute(x,String(Math.floor(D)));continue}f.setAttribute(x,y.value.slice(0,500))}}h==="a"&&f.getAttribute("href")!==void 0&&(f.setAttribute("target","_blank"),f.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(p.childNodes))d(y,f);s.appendChild(f)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))d(c,t.body);return{html:t.body?.innerHTML??"",blockedImages:i,totalImages:a}}var B=require("react/jsx-runtime");function Gt(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((n,i)=>{if(!/^https?:\/\//.test(n))return n;let a=n.replace(/[.,;]+$/,"");return(0,B.jsxs)("span",{children:[(0,B.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),n.slice(a.length)]},i)})}function Fr({text:r}){let n=new Map,i,a;return(0,B.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,t)=>{let d=e.match(/^(?:> ?)+/)?.[0]||"",o=d.split(">").length-1,c=e.slice(d.length);for(let f of n.keys())f>o&&n.delete(f);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(c)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(a=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],p=n.get(o);p&&c.trim().startsWith(p)?n.delete(o):!p&&s&&n.set(o,s);let h=!!(p||s)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,B.jsxs)(ct.Fragment,{children:[t>0&&`
`,d,h?(0,B.jsx)("span",{translate:"no",children:Gt(c)}):c.split(/(`[^`]+`)/).map((f,k)=>f.startsWith("`")?(0,B.jsx)("code",{children:f},k):(0,B.jsx)(ct.Fragment,{children:Gt(f)},k))]},t)})})}function Un({mail:r,images:n,t:i,matches:a}){let e=(0,ct.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?Kn(r.bodyHtml,{allowRemoteImages:n,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,n,i]);return e?(0,B.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,B.jsx)("div",{className:"kp-prose",children:Dt(r).map((t,d)=>{let o=Gt(t.text);return t.kind==="quote"||t.kind==="signature"?(0,B.jsxs)("details",{"data-paragraph":d,className:"kp-fold",children:[(0,B.jsx)(Fe,{children:t.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),t.kind==="quote"&&(0,B.jsx)("div",{className:"kp-review-slot","data-slot":d,translate:"no",children:a?.map((c,s)=>c.index===d&&(0,B.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,B.jsx)(W,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),t.kind==="quote"?(0,B.jsx)(Fr,{text:t.text}):(0,B.jsx)("pre",{children:o})]},d):t.kind==="code"?(0,B.jsx)("pre",{"data-paragraph":d,children:o},d):t.kind==="list"?(0,B.jsx)("ul",{"data-paragraph":d,children:t.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,B.jsx)("li",{children:Gt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},d):t.kind==="changelog"?(0,B.jsx)("blockquote",{"data-paragraph":d,"data-change-note":!0,children:o},d):(0,B.jsx)("p",{"data-paragraph":d,children:Gt(t.text.replace(/\n/g," "))},d)})})}function Qn({mail:r,parts:n,select:i,showFile:a,t:e}){let[t,d]=(0,ct.useState)(!1),[o,c]=(0,ct.useState)(!1),[s,p]=(0,ct.useState)(),[h,f]=(0,ct.useState)(!1),[k,y]=(0,ct.useState)(""),x=n.findIndex(l=>l.id===r.id),D=r.patch.files,j=Math.max(1,...D.map(l=>l.additions+l.deletions));(0,ct.useEffect)(()=>{if(n.length<=1)return;let l=new AbortController;return f(!0),y(""),ie("series.review",{id:r.id},l.signal).then(g=>{l.signal.aborted||p(g)}).catch(g=>{l.signal.aborted||y(oe(g,e))}).finally(()=>{l.signal.aborted||f(!1)}),()=>l.abort()},[r.id,n.length,e]);async function w(){f(!0),y("");try{p(await ie("series.review",{id:r.id,fetch:!0}))}catch(l){y(oe(l,e))}finally{f(!1)}}let H=new Map((s?.parts??[]).map(l=>[l.id,l])),N=n.filter(l=>!l.isCover),q=N.length>0?N:n,C=l=>q.filter(g=>(H.get(g.id)?.[l].length??0)>0).length,L=l=>{let g=H.get(l);return g===void 0?"":[g.reviewedBy.length>0?`Reviewed-by: ${g.reviewedBy.join(", ")}`:"",g.ackedBy.length>0?`Acked-by: ${g.ackedBy.join(", ")}`:"",g.testedBy.length>0?`Tested-by: ${g.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,B.jsxs)(B.Fragment,{children:[n.length>1&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(Fe,{children:[(0,B.jsx)(W,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,B.jsx)("small",{children:n.length})]}),(0,B.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,x+1)," / ",n.length,(0,B.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([l,g])=>{let P=n[x+Number(l)];return(0,B.jsx)("button",{disabled:!P,onClick:()=>i(P),children:g},l)})]}),(0,B.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",C("reviewedBy"),"/",q.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",C("ackedBy"),"/",q.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",C("testedBy"),"/",q.length]}),s.missing>0&&(0,B.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{w()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,B.jsx)("span",{role:"alert",children:k})]}):h?(0,B.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,B.jsx)("span",{role:"alert",children:k}):null}),n.map((l,g)=>(0,B.jsx)(wt,{open:t||n.length<=5||g===0||Math.abs(g-Math.max(x,1))<=1,children:(0,B.jsxs)("button",{disabled:l.id===r.id,onClick:()=>i(l),children:[(0,B.jsx)("code",{children:l.isCover?"00":String(l.patchIndex??"\u2013").padStart(2,"0")}),(0,B.jsx)("span",{children:l.baseSubject}),H.get(l.id)&&(0,B.jsxs)("span",{className:"kp-review-tags",title:L(l.id),children:[(H.get(l.id)?.reviewedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"reviewed",children:["R",H.get(l.id).reviewedBy.length]}),(H.get(l.id)?.ackedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"acked",children:["A",H.get(l.id).ackedBy.length]}),(H.get(l.id)?.testedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"tested",children:["T",H.get(l.id).testedBy.length]})]}),(0,B.jsx)(W,{name:"right",size:12})]})},l.id)),n.length>5&&(0,B.jsx)(Vt,{expanded:t,onClick:()=>d(!t),children:t?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),D.length>0&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(Fe,{children:[(0,B.jsx)(W,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,B.jsxs)("small",{children:[D.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),D.map((l,g)=>(0,B.jsx)(wt,{open:o||g<5,children:(0,B.jsxs)("button",{onClick:()=>a(l.path),children:[(0,B.jsx)("span",{className:"kp-path",children:l.path}),(0,B.jsxs)("small",{className:"kp-plus",children:["+",l.additions]}),(0,B.jsxs)("small",{className:"kp-minus",children:["\u2212",l.deletions]}),(0,B.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,B.jsx)("i",{style:{width:100*l.additions/j+"%"}}),(0,B.jsx)("b",{style:{width:100*l.deletions/j+"%"}})]})]})},l.path)),D.length>5&&(0,B.jsx)(Vt,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var rt=require("react");var Zt=class{diff(n,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let t=this.castInput(n,a),d=this.castInput(i,a),o=this.removeEmpty(this.tokenize(t,a)),c=this.removeEmpty(this.tokenize(d,a));return this.diffWithOptionsObj(o,c,a,e)}diffWithOptionsObj(n,i,a,e){var t;let d=w=>{if(w=this.postProcess(w,a),e){setTimeout(function(){e(w)},0);return}else return w},o=i.length,c=n.length,s=1,p=o+c;a.maxEditLength!=null&&(p=Math.min(p,a.maxEditLength));let h=(t=a.timeout)!==null&&t!==void 0?t:1/0,f=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(k[0],i,n,0,a);if(k[0].oldPos+1>=c&&y+1>=o)return d(this.buildValues(k[0].lastComponent,i,n));let x=-1/0,D=1/0,j=()=>{for(let w=Math.max(x,-s);w<=Math.min(D,s);w+=2){let H,N=k[w-1],q=k[w+1];N&&(k[w-1]=void 0);let C=!1;if(q){let l=q.oldPos-w;C=q&&0<=l&&l<o}let L=N&&N.oldPos+1<c;if(!C&&!L){k[w]=void 0;continue}if(!L||C&&N.oldPos<q.oldPos?H=this.addToPath(q,!0,!1,0,a):H=this.addToPath(N,!1,!0,1,a),y=this.extractCommon(H,i,n,w,a),H.oldPos+1>=c&&y+1>=o)return d(this.buildValues(H.lastComponent,i,n))||!0;k[w]=H,H.oldPos+1>=c&&(D=Math.min(D,w-1)),y+1>=o&&(x=Math.max(x,w+1))}s++};if(e)(function w(){setTimeout(function(){if(s>p||Date.now()>f)return e(void 0);j()||w()},0)})();else for(;s<=p&&Date.now()<=f;){let w=j();if(w)return w}}addToPath(n,i,a,e,t){let d=n.lastComponent;return d&&!t.oneChangePerToken&&d.added===i&&d.removed===a?{oldPos:n.oldPos+e,lastComponent:{count:d.count+1,added:i,removed:a,previousComponent:d.previousComponent}}:{oldPos:n.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:d}}}extractCommon(n,i,a,e,t){let d=i.length,o=a.length,c=n.oldPos,s=c-e,p=0;for(;s+1<d&&c+1<o&&this.equals(a[c+1],i[s+1],t);)s++,c++,p++,t.oneChangePerToken&&(n.lastComponent={count:1,previousComponent:n.lastComponent,added:!1,removed:!1});return p&&!t.oneChangePerToken&&(n.lastComponent={count:p,previousComponent:n.lastComponent,added:!1,removed:!1}),n.oldPos=c,s}equals(n,i,a){return a.comparator?a.comparator(n,i):n===i||!!a.ignoreCase&&n.toLowerCase()===i.toLowerCase()}removeEmpty(n){let i=[];for(let a=0;a<n.length;a++)n[a]&&i.push(n[a]);return i}castInput(n,i){return n}tokenize(n,i){return Array.from(n)}join(n){return n.join("")}postProcess(n,i){return n}get useLongestToken(){return!1}buildValues(n,i,a){let e=[],t;for(;n;)e.push(n),t=n.previousComponent,delete n.previousComponent,n=t;e.reverse();let d=e.length,o=0,c=0,s=0;for(;o<d;o++){let p=e[o];if(p.removed)p.value=this.join(a.slice(s,s+p.count)),s+=p.count;else{if(!p.added&&this.useLongestToken){let h=i.slice(c,c+p.count);h=h.map(function(f,k){let y=a[s+k];return y.length>f.length?y:f}),p.value=this.join(h)}else p.value=this.join(i.slice(c,c+p.count));c+=p.count,p.added||(s+=p.count)}}return e}};var bn=class extends Zt{constructor(){super(...arguments),this.tokenize=Br}equals(n,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!n.includes(`
`))&&(n=n.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(n.endsWith(`
`)&&(n=n.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(n,i,a)}},Yn=new bn;function vn(r,n,i){return Yn.diff(r,n,i)}function Br(r,n){n.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let t=a[e];e%2&&!n.newlineIsToken?i[i.length-1]+=t:i.push(t)}return i}var pe=require("react/jsx-runtime");async function Gn(r,n,i){let a=await lt({id:r,fetch:!0},n);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,t=p=>new Map(p.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),d=t(a.seriesParts||[]);(e>1||a.summary.isCover)&&d.size<e&&(await ie("thread.load",{id:r,fetchRemote:!0},n),a=await lt({id:r,fetch:!1},n),d=t(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[r]:Array.from({length:e},(p,h)=>d.get(h+1)?.id),c=o.flatMap((p,h)=>p?[]:[h+1]);if(c.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let p of o){let h=p===r?a.mail:(await lt({id:p,fetch:!0},n)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+p);for(let f of h.patch.files){if(f.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+f.path);let k=[...f.headerLines,...f.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(x=>x.type+x.text)])];s.set(f.path,(s.get(f.path)||"")+k.join(`
`)+`
`)}}return s}function Zn({compareFrom:r,mail:n,items:i,t:a,select:e,original:t}){let d=i.filter(C=>C.id!==n.id&&C.version!==n.patchVersion).sort((C,L)=>(L.version??0)-(C.version??0)),[o,c]=(0,rt.useState)(r||d[0]?.id||""),[s,p]=(0,rt.useState)(),[h,f]=(0,rt.useState)(!1),[k,y]=(0,rt.useState)(""),[x,D]=(0,rt.useState)(""),j=(0,rt.useRef)();(0,rt.useEffect)(()=>()=>j.current?.abort(),[]),(0,rt.useEffect)(()=>{r&&d.some(C=>C.id===r)&&w()},[r]);async function w(){let C=new AbortController;j.current=C,f(!0),p(void 0),y("");try{let L=await Gn(o,C.signal,a),l=await Gn(n.id,C.signal,a);C.signal.aborted||(p([L,l]),D([...new Set([...L.keys(),...l.keys()])].find(g=>L.get(g)!==l.get(g))||""))}catch(L){C.signal.aborted||y(oe(L,a))}finally{C.signal.aborted||f(!1)}}let H=(0,rt.useMemo)(()=>s&&x?vn(s[0].get(x)||"",s[1].get(x)||"",{timeout:350}):void 0,[s,x]),N=(0,rt.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(C=>s[0].get(C)!==s[1].get(C)):[],[s]),q=Dt(n).filter(C=>C.kind==="changelog");return(0,pe.jsxs)("section",{className:"kp-document",children:[(0,pe.jsx)("div",{className:"kp-section-head",children:(0,pe.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),q.length>0?(0,pe.jsxs)("div",{className:"kp-rev-note",children:[(0,pe.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author\u2019s change notes")}),q.map((C,L)=>(0,pe.jsx)("pre",{children:C.text},L)),(0,pe.jsx)("button",{onClick:t,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,pe.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,pe.jsx)("div",{className:"kp-related",children:i.map(C=>(0,pe.jsxs)("button",{disabled:C.id===n.id,onClick:()=>e(C.id,C.subject),children:[(0,pe.jsxs)("code",{children:["v",C.version??"?"]}),(0,pe.jsx)("span",{children:C.subject})]},C.id))}),d.length?(0,pe.jsxs)("div",{className:"kp-tools",children:[(0,pe.jsx)("select",{"aria-label":a("\u5BF9\u7167\u7248\u672C","Compare revision"),disabled:h,value:o,onChange:C=>{p(void 0),y(""),c(C.target.value)},children:d.map(C=>(0,pe.jsxs)("option",{value:C.id,children:["v",C.version," \u2192 v",n.patchVersion]},C.id))}),(0,pe.jsx)("button",{disabled:h,onClick:w,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}):(0,pe.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,pe.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(x?(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("div",{className:"kp-rev-files",children:[(0,pe.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",N.length]}),N.map(C=>{let L=s[0].has(C)?s[1].has(C)?"":a("\u4EC5\u5F53\u524D\u7248\u672C","Only current"):a("\u4EC5\u5BF9\u6BD4\u7248\u672C","Only compared");return(0,pe.jsx)("button",{type:"button","aria-pressed":x===C,title:L?C+" \xB7 "+L:C,onClick:()=>D(C),children:C},C)})]}),H?(0,pe.jsx)("pre",{className:"kp-rev-code",children:H.map((C,L)=>(0,pe.jsx)("span",{"data-side":C.added?"new":C.removed?"old":"both",children:C.value},L))}):(0,pe.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,pe.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Je=require("react");function yn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*cn(r,n,{language:i,budget:a,t:e},t){let d=yn(a),o=!1;for(let c=0;c<r.length&&!t.aborted;){let s=[],p=0;for(let x=c;x<r.length;x++){let D="[[P"+(s.length+1)+`]]
`+r[x];if(s.length&&(o||p+D.length+2>d))break;s.push(D),p+=D.length+2}let h="",f="";if(await Ft({mailId:n,action:"translate",scope:"selection",language:i,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:x=>{h+=x},onError:x=>{f=x.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},t),t.aborted)return;if(f)throw Error(f);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=k.map(x=>x[2].trim());if(k.length!==s.length||k.some((x,D)=>Number(x[1])!==D+1)||y.some(x=>!x)){if(s.length>1){o=!0;continue}let x=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!x)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[x]}yield{offset:c,values:y},c+=y.length}}var Pt=require("react");function Jn(r){return r.split(`
`).some(n=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(n))}function Xn(r,n){let i=[],a,e,t=[];function d(){let o=t;if(t=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of n)if(!(a&&a!==s.path&&a!==s.oldPath&&a!==s.newPath)){for(let p of s.hunks)if(!(e!==void 0&&p.newStart!==e))for(let h=0;h+o.length<=p.lines.length;h++){if(!o.every((y,x)=>{let D=p.lines[h+x];return y===D.type+D.text||!/^[+-]/.test(y)&&y===D.text}))continue;if(c)return;let f=p.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],k=f.type==="-"?f.oldNo:f.newNo;k!==void 0&&(c={path:s.path,line:k,side:f.type==="-"?"old":"new"})}}c&&i.push(c)}for(let o of r.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){d();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),p=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||p||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(d(),s&&(a=s[1],e=void 0),p&&(e=Number(p[1])),c.startsWith("+++ b/")&&(a=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?t.push(c):d()}return d(),i}function er(r,n){let i=(0,Pt.useMemo)(()=>{let d=[];for(let[o,c]of Dt(r).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let p=s.match(/^(?:> ?)+/)?.[0]??"",h=p.split(">").length-1,f=d.at(-1),k="> "+s.slice(p.length);f?.index===o&&f.depth===h?f.lines.push(k):d.push({index:o,depth:h,lines:[k]})}return d.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>Jn(o.text))},[r]),a=(0,Pt.useRef)(new Map),[e,t]=(0,Pt.useState)();return(0,Pt.useEffect)(()=>{if(!n||!i.length||e?.source===r)return;let d=new AbortController;async function o(){let c=[],s=new Set([r.id.toLowerCase()]),p=r,h=Math.max(...i.map(f=>f.depth));for(let f=1;f<=h;f++){let k=p.inReplyTo||p.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let y=k.toLowerCase();s.add(y);let x=a.current.get(y)??(await lt({id:k,fetch:!0},d.signal)).mail;if(d.signal.aborted)return;if(!x||x.id.toLowerCase()!==y)break;if(a.current.set(y,x),x.isPatch&&!x.patch.truncated)for(let D of i.filter(j=>j.depth===f))for(let j of Xn(D.text,x.patch.files))c.push({index:D.index,location:j,mail:x});p=x}d.signal.aborted||t({source:r,matches:c})}return o().catch(()=>{}),()=>d.abort()},[r,i,n,e]),e?.source===r?e.matches:Or}var Or=[];var Te=require("react/jsx-runtime");function Wr(r,n,i){n.replaceChildren(...Array.from(r.childNodes,t=>t.cloneNode(!0)));let a=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let t=a.currentNode,d=t.data;if(!(!d.trim()||!/\p{L}/u.test(d)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(d)||t.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<d.length;){let c=Math.min(o+i-24,d.length);if(c<d.length){let s=d.lastIndexOf(" ",c);s>o+i/3&&(c=s+1)}d.slice(o,c).trim()&&e.push({node:t,original:d,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function tr({mail:r,language:n,budget:i,visible:a,images:e,t,inspect:d},o){let c=(0,Je.useRef)(null),s=(0,Je.useRef)(null),p=(0,Je.useRef)(),[h,f]=(0,Je.useState)(0),[k,y]=(0,Je.useState)(""),[x,D]=(0,Je.useState)(0),j=yn(i);(0,Je.useLayoutEffect)(()=>{p.current=void 0,f(0),y("")},[r,n,e,j]),(0,Je.useLayoutEffect)(()=>{if(o&&!p.current&&c.current&&s.current&&(p.current=Wr(c.current,s.current,j),f(p.current.passages.length)),!p.current)return;let C=(o?c:s).current?.querySelectorAll("details"),L=(o?s:c).current?.querySelectorAll("details");C?.forEach((l,g)=>{L?.[g]&&(L[g].open=l.open)})},[r,e,n,j,o]),(0,Je.useEffect)(()=>{if(!o||!a||!p.current)return;let C=p.current,L=new AbortController;async function l(){let g=C.passages.slice(C.cursor).map(P=>P.original.slice(P.start,P.end));for await(let{values:P}of cn(g,r.id,{language:n,budget:i,t},L.signal)){if(L.signal.aborted)return;let R=new Set;P.forEach((_,Z)=>{let A=C.passages[C.cursor+Z],J=A.original.slice(A.start,A.end);A.translation=J.replace(/^(\s*)[\s\S]*?(\s*)$/,(S,m,T)=>m+_+T),R.add(A.node)});for(let _ of R){let Z=C.passages.filter(m=>m.node===_),A=0,J="",S=Z[0].original;for(let m of Z)J+=S.slice(A,m.start)+(m.translation??S.slice(m.start,m.end)),A=m.end;_.data=J+S.slice(A)}C.cursor+=P.length,f(C.passages.length-C.cursor)}}return l().catch(g=>{L.signal.aborted||y(oe(g,t))}),()=>L.abort()},[o,a,r,e,n,i,x,t]);let w=er(r,a);(0,Je.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let C of s.current.querySelectorAll(".kp-review-slot")){let L=c.current.querySelector(`[data-slot="${C.dataset.slot}"]`);L&&C.replaceChildren(...Array.from(L.childNodes,l=>l.cloneNode(!0)))}},[w,o,r,e,n,j]);function H(C){let L=C.target.closest("button[data-review-index]"),l=L&&w[Number(L.dataset.reviewIndex)];L&&l&&d({mail:l.mail,location:l.location,origin:L})}let N=o&&!k&&h>0;return{content:(0,Te.jsxs)(Te.Fragment,{children:[o&&k&&(0,Te.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,Te.jsx)("button",{onClick:()=>{y(""),D(C=>C+1)},children:t("\u91CD\u8BD5","Retry")})]}),(0,Te.jsx)("div",{ref:c,hidden:o,onClick:H,children:(0,Te.jsx)(Un,{mail:r,images:e,t,matches:w})}),(0,Te.jsx)("div",{ref:s,hidden:!o,onClick:H})]}),running:N,readText:()=>(o?s:c).current?.innerText||""}}function nr(r){let{content:n,running:i}=tr(r,r.translated);return(0,Te.jsxs)(Te.Fragment,{children:[i&&(0,Te.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),n]})}function rr(r){let{mail:n,t:i,notify:a}=r,[e,t]=(0,Je.useState)(!1),{content:d,running:o,readText:c}=tr(r,e);return(0,Te.jsxs)("article",{className:"kp-letter-card",children:[(0,Te.jsxs)("header",{className:"kp-section-head",children:[(0,Te.jsx)("h3",{children:n.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):n.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Te.jsx)("span",{className:"kp-flex"}),o&&(0,Te.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Te.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>t(!e),children:[(0,Te.jsx)(W,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Te.jsx)(fe,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await xt(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),d]})}var Be=require("react");var re=require("react/jsx-runtime");function $r({id:r,...n}){let{t:i}=n,[a,e]=(0,Be.useState)(),[t,d]=(0,Be.useState)(""),[o,c]=(0,Be.useState)(0);return(0,Be.useEffect)(()=>{let s=new AbortController;return d(""),lt({id:r,fetch:!0},s.signal).then(p=>{s.signal.aborted||(e(p),d(p.error||""))}).catch(p=>{s.signal.aborted||d(oe(p,i))}),()=>s.abort()},[r,o]),a?.mail?(0,re.jsx)(nr,{mail:a.mail,images:!1,...n}):t?(0,re.jsxs)("p",{role:"alert",children:[t,(0,re.jsx)("button",{onClick:()=>c(s=>s+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,re.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function ar({thread:r,id:n,locale:i,language:a,budget:e,visible:t,inspect:d,t:o,busy:c,error:s,load:p,open:h}){let[f,k]=(0,Be.useState)(!1),[y,x]=(0,Be.useState)(()=>new Map),[D,j]=(0,Be.useState)(""),[w,H]=(0,Be.useState)(new Set),[N,q]=(0,Be.useState)(),C=(0,Be.useRef)(new Map),L=(0,Be.useMemo)(()=>{let g=r?.flat??[],P=new Map(g.map(Z=>[Z.id,Z])),R=new Map,_=new Set;return g.map(Z=>{let A=Z.parentId?P.get(Z.parentId):void 0;A&&(w.has(A.id)||_.has(A.id))&&_.add(Z.id);let J=A?(R.get(A.id)??0)+1:0;return R.set(Z.id,J),{node:Z,parent:A,level:J,visible:!_.has(Z.id)}})},[r,w]),l=(0,Be.useMemo)(()=>{let g=L.filter(({node:P,visible:R})=>R&&P.id!==N).map(({node:P})=>P.excerpt||P.summary.baseSubject).filter(P=>P&&!y.has(P));return[...new Set(g)]},[L,N,y]);return(0,Be.useEffect)(()=>{if(!t||!f||D||!l.length)return;let g=new AbortController;async function P(){for await(let{values:R}of cn(l,n,{language:a,budget:e,t:o},g.signal)){if(g.signal.aborted)return;x(_=>{let Z=new Map(_);return R.forEach((A,J)=>Z.set(l[J],A)),Z});return}}return P().catch(R=>{g.signal.aborted||j(oe(R,o))}),()=>g.abort()},[t,f,l,n,a,e,o,D]),(0,re.jsxs)("section",{className:"kp-discussion",children:[(0,re.jsxs)("header",{className:"kp-section-head",children:[(0,re.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,re.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,re.jsx)("span",{className:"kp-flex"}),f&&l.length>0&&!D&&(0,re.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,re.jsxs)("button",{className:"kp-btn","aria-pressed":f,disabled:!L.length,onClick:()=>{j(""),k(!f)},children:[(0,re.jsx)(W,{name:"translate",size:14}),f?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,re.jsxs)("button",{className:"kp-btn",onClick:p,disabled:c,children:[(0,re.jsx)(W,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),f&&D&&(0,re.jsxs)("p",{className:"kp-notice",role:"alert",children:[D," ",(0,re.jsx)("button",{onClick:()=>j(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,re.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!L.length&&(0,re.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),L.map(({node:g,parent:P,level:R,visible:_})=>{let Z=g.excerpt||g.summary.baseSubject,A=N===g.id,J=P&&(P.summary.fromName||P.summary.fromEmail),S=g.summary.fromName||g.summary.fromEmail;return(0,re.jsx)(wt,{open:_,children:(0,re.jsxs)("article",{ref:m=>{m?C.current.set(g.id,m):C.current.delete(g.id)},tabIndex:-1,className:"kp-thread-card","data-current":g.id===n,style:{marginInlineStart:Math.min(R,4)*10},children:[(0,re.jsxs)("header",{children:[(0,re.jsx)("strong",{children:S}),(0,re.jsx)("time",{children:Mt(g.summary.date,i)}),(0,re.jsx)("span",{className:"kp-flex"}),g.children.length>0&&(0,re.jsx)(fe,{icon:"right",expanded:!w.has(g.id),count:g.children.length,label:w.has(g.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>H(m=>{let T=new Set(m);return T.has(g.id)?T.delete(g.id):T.add(g.id),T})}),(0,re.jsx)(fe,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(g.id)})]}),(0,re.jsxs)("div",{className:"kp-reply-actions",children:[P&&(0,re.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+J,onClick:()=>{let m=C.current.get(P.id);m?.focus({preventScroll:!0}),m?.scrollIntoView({block:"nearest"})},children:[(0,re.jsx)(W,{name:"reply",size:12}),(0,re.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),J]})]}),(0,re.jsx)(Vt,{expanded:A,onClick:()=>q(A?void 0:g.id),children:A?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!A&&Z&&(0,re.jsx)("button",{className:"kp-reply-preview",onClick:m=>{m.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),q(g.id)},children:f&&y.get(Z)||Z}),(0,re.jsx)(wt,{open:A,children:(0,re.jsx)($r,{inspect:d,id:g.id,t:o,language:a,budget:e,translated:f,visible:t&&_&&A})})]})},g.id)})]})}var gt=require("react");var ft=require("react");var ut=require("react/jsx-runtime");function ir({choices:r,current:n,busy:i,t:a,send:e}){let[t,d]=(0,ft.useState)(""),[o,c]=(0,ft.useState)(!1),[s,p]=(0,ft.useState)(-1),h=JSON.stringify([n.scope,n.filePath]),[f,k]=(0,ft.useState)(),y=f?.context===h?f.task:n,x=(0,ft.useRef)(null),D=(0,ft.useRef)(null),j=(0,ft.useId)(),w=t.toLowerCase().trim(),H=r.filter(l=>l.label.toLowerCase().includes(w)).sort((l,g)=>+(g.scope===n.scope)-+(l.scope===n.scope)),N=o&&H.length>0,q=N&&s>=0&&s<H.length?s:-1;function C(l){k({task:l,context:h}),d(l.label),p(-1),x.current?.focus(),c(!1)}function L(){c(!1),p(-1)}return(0,ft.useLayoutEffect)(()=>{if(q<0||!D.current)return;let l=D.current.children[q];l.offsetTop<D.current.scrollTop?D.current.scrollTop=l.offsetTop:l.offsetTop+l.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=l.offsetTop+l.offsetHeight-D.current.clientHeight)},[q]),(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ut.jsx)("strong",{children:y.filePath||y.source})]}),(0,ut.jsxs)("form",{className:"kp-question",onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||L()},onSubmit:l=>{l.preventDefault();let g=t.trim();!g||i||(L(),e(y,g),d(""),k(void 0))},children:[N&&(0,ut.jsx)("div",{id:j,ref:D,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:H.map((l,g)=>(0,ut.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:j+"-"+g,"aria-selected":q===g,onMouseDown:P=>P.preventDefault(),onClick:()=>C(l),children:l.label},l.scope+l.label))}),(0,ut.jsx)("input",{ref:x,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":N,"aria-controls":N?j:void 0,"aria-activedescendant":q>=0?j+"-"+q:void 0,autoComplete:"off",value:t,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:l=>{d(l.target.value),l.target.value.trim()||k(void 0),c(!0),p(-1)},onKeyDown:l=>{if(l.nativeEvent.isComposing){l.key==="Enter"&&l.preventDefault();return}l.key==="Escape"&&o?(l.preventDefault(),l.stopPropagation(),L()):(l.key==="ArrowDown"||l.key==="ArrowUp")&&H.length?(l.preventDefault(),c(!0),p(q<0?l.key==="ArrowDown"?0:H.length-1:(q+(l.key==="ArrowDown"?1:-1)+H.length)%H.length)):l.key==="Enter"&&q>=0&&(l.preventDefault(),C(H[q]))}}),(0,ut.jsx)(fe,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!t.trim()})]})]})}var ae=require("react/jsx-runtime");function or({id:r,initial:n,timeline:i,choices:a,current:e,evidence:t,viewSource:d,language:o,t:c,close:s,notify:p}){let[h,f]=(0,gt.useState)(!1),[k,y]=(0,gt.useState)([]),x=(0,gt.useRef)(),D=(0,gt.useRef)(null),j=(0,gt.useRef)(!0),w=k.at(-1),H=w?.answer.length??0,N=k.length>0,q=w?.status==="busy";function C(){x.current?.abort(),y(l=>l.map((g,P)=>P===l.length-1&&g.status==="busy"?{...g,status:"stopped"}:g))}function L(l,g,P){x.current?.abort();let R=new AbortController;x.current=R;let Z=k.filter(m=>m.status==="done"&&m.task.scope===l.scope&&m.task.filePath===l.filePath).slice(-2).map(m=>JSON.stringify([m.question||m.task.label,m.answer.slice(0,410)])).join(`
`),A=P?{...P.request,force:!0}:{mailId:r,action:g?"custom":l.action,scope:l.scope,filePath:l.filePath,language:o,question:[g,l.citationHint,Z&&g?"Earlier exchanges, context only: "+Z:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},J={task:l,request:A,sources:P?.sources??(l.scope==="thread"||l.scope==="series"?t:t.filter(m=>m.id===r)),question:g??P?.question,answer:"",model:"",cached:!1,status:"busy"};j.current=!0,y(m=>[...P?m.slice(0,-1):m,J]);function S(m){R.signal.aborted||y(T=>T.map((Y,X)=>X===T.length-1?m(Y):Y))}Ft(A,{onMeta:m=>{m&&typeof m=="object"&&S(T=>({...T,model:"model"in m?String(m.model):"",cached:"cached"in m&&m.cached===!0}))},onDelta:m=>S(T=>({...T,answer:T.answer+m})),onDone:()=>S(m=>({...m,status:"done"})),onError:m=>S(T=>({...T,status:"failed",error:un(m.code,m.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},R.signal).catch(m=>S(T=>({...T,status:"failed",error:oe(m,c)})))}return(0,gt.useEffect)(()=>(L(n),()=>x.current?.abort()),[]),(0,gt.useEffect)(()=>{if(!N)return;let l=D.current?.closest(".kp-companion");if(!l)return;let g=()=>{j.current=l.scrollHeight-l.scrollTop-l.clientHeight<80};return l.addEventListener("scroll",g,{passive:!0}),()=>l.removeEventListener("scroll",g)},[N]),(0,gt.useEffect)(()=>{(k.length>1||w?.status==="busy")&&j.current&&D.current?.scrollIntoView({block:"nearest"})},[k.length,H,w?.status]),(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("header",{className:"kp-section-head",children:[(0,ae.jsxs)("h3",{children:[(0,ae.jsx)(W,{name:n.action==="translate"?"translate":"idea"}),n.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,ae.jsx)("span",{className:"kp-flex"}),s&&(0,ae.jsx)(fe,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,ae.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,ae.jsxs)("button",{"aria-pressed":!h,onClick:()=>f(!1),children:[(0,ae.jsx)(W,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ae.jsxs)("button",{"aria-pressed":h,onClick:()=>f(!0),children:[(0,ae.jsx)(W,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ae.jsx)("div",{hidden:!h,children:i}),(0,ae.jsxs)("div",{hidden:h,children:[k.map((l,g)=>{let P=(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("p",{className:"kp-answer-source",children:[l.task.source," ",l.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),l.answer&&(0,ae.jsx)("div",{onClick:_=>{let Z=_.target.closest("a");if(!Z)return;let A=new URL(Z.href);if(A.hostname!=="lore.kernel.org")return;let J="";try{J=decodeURIComponent(A.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let S=l.sources.find(m=>m.id.toLowerCase()===J.toLowerCase());if(S){_.preventDefault();let m=A.hash.match(/^#(P|L)(\d+)$/);d(S.id,m?.[1]==="L"?l.task.filePath:void 0,m?Number(m[2]):void 0)}},children:(0,ae.jsx)(ln,{text:l.answer})}),l.status==="busy"&&(0,ae.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ae.jsx)("span",{className:"kp-spinner"}),l.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ae.jsx)(fe,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:C})]}),(l.status==="failed"||l.status==="stopped")&&(0,ae.jsxs)("p",{className:"kp-notice",role:"status",children:[l.error||c("\u5DF2\u505C\u6B62","Stopped")," ",g===k.length-1&&(0,ae.jsx)(fe,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>L(l.task,void 0,l)})]}),l.status==="done"&&(0,ae.jsxs)("div",{className:"kp-answer-meta",children:[(0,ae.jsx)("button",{className:"kp-text",onClick:()=>d(r,l.task.filePath,void 0,l.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:l.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ae.jsx)("small",{children:l.model}),(0,ae.jsx)(fe,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>p(await xt(l.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),R=l.question||l.task.label;return g===k.length-1?(0,ae.jsxs)("article",{ref:D,children:[(0,ae.jsx)("h4",{children:R}),P]},g):(0,ae.jsxs)("details",{className:"kp-prior",children:[(0,ae.jsx)(Fe,{children:R}),P]},g)}),a&&(0,ae.jsx)(ir,{choices:a,current:e,busy:!!q,t:c,send:L})]})]})}var Ce=require("react");var F=require("react/jsx-runtime");function Vr(r){let n=[],i=[],a=[];function e(){for(let t=0;t<Math.max(i.length,a.length);t++)n.push({left:i[t],right:a[t]});i=[],a=[]}for(let t of r)t.type==="-"?(a.length&&e(),i.push(t)):t.type==="+"?a.push(t):(e(),n.push({left:t,right:t}));return e(),n}function _r({lines:r,wrap:n,split:i,onSplit:a,onEnsureWrap:e,t,onCopyLine:d}){let o=(0,Ce.useMemo)(()=>Vr(r),[r]),c=(0,Ce.useRef)();return(0,F.jsxs)("div",{className:"kp-split-wrap",children:[(0,F.jsxs)("table",{className:"kp-paired-table","data-wrap":n,children:[(0,F.jsxs)("colgroup",{children:[(0,F.jsx)("col",{style:n?{width:`${i}%`}:void 0}),(0,F.jsx)("col",{style:n?{width:`${100-i}%`}:void 0})]}),(0,F.jsx)("thead",{children:(0,F.jsxs)("tr",{children:[(0,F.jsx)("th",{scope:"col",children:t("\u4FEE\u6539\u524D","Before")}),(0,F.jsx)("th",{scope:"col",children:t("\u4FEE\u6539\u540E","After")})]})}),(0,F.jsx)("tbody",{children:o.map(({left:s,right:p},h)=>(0,F.jsx)("tr",{"data-old-line":s?.oldNo,"data-new-line":p?.newNo,children:[s,p].map((f,k)=>(0,F.jsx)("td",{"data-change":f?.type,children:(0,F.jsxs)("div",{className:"kp-paired-line",children:[f?(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:t("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>d(f),children:k===0?f.oldNo:f.newNo}):(0,F.jsx)("span",{}),(0,F.jsxs)("code",{children:[f?.type==="-"?"\u2212 ":f?.type==="+"?"+ ":"",f?.text]})]})},k))},h))})]}),(0,F.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":t("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:t("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${n?i:50}%`},onPointerDown:s=>{if(!s.isPrimary||s.button!==0)return;s.preventDefault(),n||e(),s.currentTarget.setPointerCapture(s.pointerId);let p=s.currentTarget.parentElement?.getBoundingClientRect();p&&(c.current={id:s.pointerId,rect:p})},onPointerMove:s=>{let p=c.current;if(!p||p.id!==s.pointerId)return;let h=(s.clientX-p.rect.left)/p.rect.width*100;a(Math.min(80,Math.max(20,h)))},onPointerUp:s=>{c.current?.id===s.pointerId&&(c.current=void 0)},onDoubleClick:()=>a(50),onKeyDown:s=>{let p=s.shiftKey?8:2,h;if(s.key==="Home")h=20;else if(s.key==="End")h=80;else if(s.key==="ArrowLeft")h=i-p;else if(s.key==="ArrowRight")h=i+p;else return;s.preventDefault(),n||e(),a(Math.min(80,Math.max(20,h)))}})]})}function xn({mail:r,path:n,selectPath:i,lineJump:a,mode:e,setMode:t,notify:d,t:o}){let c=r.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[p,h]=(0,Ce.useState)(c.length>1&&!a),[f,k]=(0,Ce.useState)(()=>Ze("diff-wrap",!1)),[y,x]=(0,Ce.useState)(()=>{let S=Number(Ze("diff-split",50));return Number.isFinite(S)?Math.min(80,Math.max(20,S)):50}),D=(0,Ce.useRef)(Ze("diff-scroll/"+r.id,{})),j=(0,Ce.useRef)(null),w=(0,Ce.useRef)(null),H=(0,Ce.useMemo)(()=>{let S=new Map;for(let m of c){let T=m.path.lastIndexOf("/"),Y=T<0?"./":m.path.slice(0,T+1),X=S.get(Y);X?X.push(m):S.set(Y,[m])}return[...S]},[c]),N=c.find(S=>S.path===n)||c[0],[q,C]=(0,Ce.useState)(700),[L,l]=(0,Ce.useState)(0),g=(0,Ce.useRef)(null),P=(0,Ce.useRef)(!1);(0,Ce.useLayoutEffect)(()=>{g.current&&N&&(g.current.scrollLeft=0,g.current.scrollTop=D.current[N.path]||0)},[N?.path]);function R(S){if(!N||S<0||S>=N.hunks.length)return;let m=N.hunks.slice(0,S+1).reduce((T,Y)=>T+Y.lines.length,0);C(T=>Math.max(T,m)),P.current=!0,l(S)}if((0,Ce.useEffect)(()=>{if(P.current){P.current=!1;let S=g.current?.querySelector('[data-hunk="'+L+'"]');S&&(S.open=!0,S.scrollIntoView({block:"start"}))}},[L,q]),(0,Ce.useEffect)(()=>{C(700),l(0)},[N?.path]),(0,Ce.useEffect)(()=>{let S=setTimeout(()=>Ae("diff-split",y),150);return()=>clearTimeout(S)},[y]),(0,Ce.useEffect)(()=>{if(!a||N?.path!==a.path)return;let S=N.hunks.findIndex(T=>T.lines.some(Y=>(a.side==="old"?Y.oldNo:Y.newNo)===a.line));if(S<0)return;R(S),j.current&&j.current.clientWidth<=620&&h(!1);let m=requestAnimationFrame(()=>{let T=a.side||"new",Y=g.current?.querySelector(`[data-${T}-line="${a.line}"]`);if(Y){let X=Y.closest("details");X&&(X.open=!0),Y.tabIndex=-1,Y.focus({preventScroll:!0}),(Y.querySelector(`td:nth-child(${T==="old"?1:2}) .kp-paired-line > span`)||Y).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(m)},[a,N?.path,e]),!N)return(0,F.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let _=async S=>{S&&d(await xt(S)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Z=S=>{let m=S?.newNo??S?.oldNo;m!==void 0&&_(`${N.path}:${m}`)},A=q,J=N.hunks.reduce((S,m)=>S+m.lines.length,0);return(0,F.jsxs)("section",{className:"kp-changes",children:[(0,F.jsxs)("div",{className:"kp-change-toolbar",children:[(0,F.jsxs)("button",{ref:w,"aria-expanded":p,onClick:()=>h(!p),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,F.jsx)(W,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,F.jsx)("small",{children:c.length})]}),N.hunks.length>1&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("button",{disabled:!L,onClick:()=>R(L-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,F.jsxs)("small",{children:[L+1,"/",N.hunks.length]}),(0,F.jsx)("button",{disabled:L===N.hunks.length-1,onClick:()=>R(L+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,F.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,F.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":f,onClick:()=>{Ae("diff-wrap",!f),k(!f)},children:[(0,F.jsx)(W,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,F.jsx)("button",{"aria-label":s,title:s,onClick:()=>t(e==="split"?"unified":"split"),children:(0,F.jsx)(W,{name:e==="split"?"split":"unified"})}),(0,F.jsx)("button",{title:o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{_(N.path)},children:(0,F.jsx)(W,{name:"copy"})}),(0,F.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Xt(an(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,F.jsx)(W,{name:"download"})})]}),(0,F.jsxs)("div",{className:"kp-diff-workspace",ref:j,children:[(0,F.jsx)("nav",{hidden:!p,ref:S=>{S&&(S.inert=!p)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:H.map(([S,m])=>(0,F.jsxs)("details",{open:!0,children:[(0,F.jsx)(Fe,{title:S,children:S}),m.map(T=>(0,F.jsxs)("button",{"aria-current":T.path===N.path,title:T.path,onClick:()=>{i(T.path),j.current&&j.current.clientWidth<=620&&(h(!1),w.current?.focus({preventScroll:!0}))},children:[(0,F.jsx)(W,{name:"files",size:12}),T.path.split("/").pop()]},T.path))]},S))}),(0,F.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!f,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:g,onScroll:S=>{!S.currentTarget.clientHeight||D.current[N.path]===S.currentTarget.scrollTop||(D.current[N.path]=S.currentTarget.scrollTop,Ae("diff-scroll/"+r.id,D.current))},children:[(0,F.jsxs)("div",{className:"kp-file-meta",children:[(0,F.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[N.status]}),(0,F.jsxs)("code",{children:[N.oldPath!==N.newPath&&N.status==="renamed"?N.oldPath+" \u2192 ":"",N.path]}),(0,F.jsxs)("span",{className:"kp-plus",children:["+",N.additions]}),(0,F.jsxs)("span",{className:"kp-minus",children:["\u2212",N.deletions]})]}),!N.hunks.length&&(0,F.jsx)("p",{children:N.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),N.hunks.map((S,m)=>{if(A<=0)return null;let T=S.lines.slice(0,A);return A-=T.length,(0,F.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":m,children:[(0,F.jsxs)(Fe,{children:["@@ \u2212",S.oldStart,",",S.oldLines," +",S.newStart,",",S.newLines," @@ ",S.header]}),(0,F.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,F.jsx)(_r,{lines:T,wrap:f,split:y,onSplit:x,onEnsureWrap:()=>{k(!0),Ae("diff-wrap",!0)},t:o,onCopyLine:Z}):(0,F.jsx)("table",{children:(0,F.jsx)("tbody",{children:T.map((Y,X)=>(0,F.jsxs)("tr",{"data-old-line":Y.oldNo,"data-new-line":Y.newNo,children:[(0,F.jsx)("th",{children:Y.oldNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{_(`${N.path}:${Y.oldNo}`)},children:Y.oldNo})}),(0,F.jsx)("th",{children:Y.newNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{_(`${N.path}:${Y.newNo}`)},children:Y.newNo})}),(0,F.jsxs)("td",{"data-change":Y.type,children:[Y.type," ",Y.text]})]},X))})})})]},N.path+"/"+m)}),q<J&&(0,F.jsx)("button",{className:"kp-btn",onClick:()=>C(S=>S+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,F.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var M=require("react/jsx-runtime");function Kr({id:r,filename:n,t:i,notify:a}){let[e,t]=(0,se.useState)(),[d,o]=(0,se.useState)("");(0,se.useEffect)(()=>{let s=new AbortController;return ie("raw.get",{id:r},s.signal).then(p=>{s.signal.aborted||t(p)}).catch(p=>{s.signal.aborted||o(oe(p,i))}),()=>s.abort()},[r]);async function c(s){a(await xt(s)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,M.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,M.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(r),children:[(0,M.jsx)(W,{name:"hash",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,M.jsx)(W,{name:"link",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,M.jsx)(W,{name:"copy",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,M.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Xt(n,e.raw,"message/rfc822"),children:[(0,M.jsx)(W,{name:"download",size:14}),(0,M.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,M.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,M.jsx)("p",{children:d||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Ur({label:r}){return(0,M.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,M.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-sr-only",children:r})]})}function sr({compareFrom:r,openLetter:n,id:i,row:a,box:e,t,locale:d,select:o,selectPart:c,notify:s,active:p,onReady:h,aiOpen:f,closeAi:k,overlay:y,divider:x,parent:D,back:j}){let[w,H]=(0,se.useState)(),[N,q]=(0,se.useState)(""),[C,L]=(0,se.useState)(0),[l]=(0,se.useState)(()=>Ze("position/"+i,{})),[g,P]=(0,se.useState)(r?"versions":n?"letter":["raw","letter","thread","files","versions"].includes(l.tab||"")?l.tab:"letter"),[R,_]=(0,se.useState)(l.file),[Z,A]=(0,se.useState)(!1),J=(0,se.useId)(),S=(0,se.useRef)(l.positions||{}),m=g==="files"?g+"/"+(R||""):g,T=e.diffMode,Y=I=>{e.setDiffMode(I),sn({diffMode:I})},[X,Xe]=(0,se.useState)(g==="thread"),[Re,Ie]=(0,se.useState)(g==="files"),[Ke,De]=(0,se.useState)(g==="letter"),[Oe,Ee]=(0,se.useState)(!1),[at,dt]=(0,se.useState)(""),[kt,bt]=(0,se.useState)(!1);(0,se.useEffect)(()=>{f&&w?.mail&&bt(!0)},[f,w?.mail]),(0,se.useEffect)(()=>{p&&h(w?.mail?i:void 0)},[p,h,i,w?.mail]);let Le=(0,se.useRef)(),ze=(0,se.useRef)(null);(0,se.useEffect)(()=>{let I=new AbortController;return q(""),lt({id:i,fetch:!0},I.signal).then(ee=>{I.signal.aborted||(H(ee),q(ee.error||""))}).catch(ee=>{I.signal.aborted||q(oe(ee,t))}),()=>I.abort()},[i,C]),(0,se.useEffect)(()=>()=>Le.current?.abort(),[]),(0,se.useLayoutEffect)(()=>{if(!w)return;g==="thread"&&Xe(!0),g==="files"&&Ie(!0),g==="letter"&&De(!0);let I=ze.current;I&&(I.scrollTop=S.current[m]||0),Ae("position/"+i,{tab:g,file:R,positions:S.current})},[g,m,w,R,i,X,Re,Ke]);let le=w?.summary,de=w?.mail,ge=e.settings.aiLanguage==="auto"?d:e.settings.aiLanguage,z=le?.baseSubject||(a.id===i?a.title:""),G=!!e.flags.favorite[i.toLowerCase()],ue=!!e.flags.read?.[i.toLowerCase()],ce=e.flags.watch?.[i.toLowerCase()]!==void 0,We=w?.thread,Ue=de?.patch.files||[],Qe=w?.revisions?.items||[],pt=w?.seriesParts||[],Ot={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},et=[["letter",t("\u6B63\u6587","Letter")]];et.push(["thread",t("\u8BA8\u8BBA","Discussion"),Math.max(0,(We?.count??1)-1)]),(Ue.length||!w)&&et.push(["files",t("\u4EE3\u7801\u5DEE\u5F02","Diff"),Ue.length]),(Qe.length>1||(le?.patchVersion??a.version??0)>1)&&et.push(["versions",t("\u7248\u672C","Versions"),Qe.length]),et.push(["raw",t("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let Ye={action:"plain",scope:"mail",label:t("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:t("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+z,citationHint:de&&de.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(de).slice(0,8).map((I,ee)=>"P"+(ee+1)+"="+I.text.slice(0,75)).join(" | "):void 0},it=[],Se=(I,ee,me)=>it.push({...I,label:t(ee,me)});if(de?.isPatch?(Se(Ye,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),Se(Ye,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),Se(Ye,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(Se(Ye,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),Se(Ye,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),Se(Ye,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),Se(Ye,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),Se(Ye,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),pt.length>1){let I={action:"explain",scope:"series",label:"",source:t("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length};Se(I,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),Se(I,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let mt={action:"thread-summary",scope:"thread",label:t("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:t("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(We?.count??0)};(We?.count??0)>1&&(Se(mt,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),Se(mt,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),Se(mt,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let ot={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:R||Ue[0]?.path,label:t("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:R||Ue[0]?.path||""};g==="files"&&ot.filePath&&(Se(ot,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),Se(ot,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),Se(ot,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let At=g==="files"?ot:g==="thread"?mt:Ye,vt=[...We?.flat.map(I=>I.summary)??[],...pt],$e=Array.from(new Map([...le?[le]:[],...vt].map(I=>[I.id,{id:I.id,title:I.baseSubject||I.subject,author:I.fromName}])).values()),[Ne,Ve]=(0,se.useState)(),[Ct,je]=(0,se.useState)("");function xe(I){je(I.location.path),Ve(I)}function He(){let I=Ne?.origin;Ve(void 0),requestAnimationFrame(()=>I?.focus({preventScroll:!0}))}let[Et,u]=(0,se.useState)();function E(I,ee,me,K){if(ee&&Ue.some(U=>U.path===ee))ke(ee),me&&u({path:ee,line:me,sequence:Date.now()});else if(I===i)P("letter"),requestAnimationFrame(()=>{let U=(me?ze.current?.querySelector('[data-paragraph="'+(me-1)+'"]'):void 0)||Array.from(ze.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find($=>K&&$.textContent?.includes(K));U&&(U.tabIndex=-1,U.focus(),U.scrollIntoView({block:"center"}))});else{let U=$e.find($=>$.id===I)||We?.flat.find($=>$.id===I)?.summary;U&&o(I,"title"in U?U.title:U.baseSubject)}y&&k()}let te={...Ye,action:"custom",label:t("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",Ye.citationHint].filter(Boolean).join(`
`)};function ke(I){_(I),P("files")}async function _e(){if(Le.current)return;let I=new AbortController;Le.current=I,Ee(!0),dt("");try{let ee=await ie("thread.load",{id:i,fetchRemote:!0},I.signal);if(I.signal.aborted)return;if(ee.error&&dt(ee.error),ee.thread&&H(me=>me&&{...me,thread:ee.thread}),ee.thread&&!ee.error){let me=await lt({id:i,fetch:!1},I.signal);I.signal.aborted||H({...me,thread:ee.thread})}}catch(ee){I.signal.aborted||dt(oe(ee,t))}finally{Le.current=void 0,I.signal.aborted||Ee(!1)}}let Me=de?.fromName||le?.fromName||(i===a.id?a.author:""),Ge=de?.fromEmail||le?.fromEmail||(i===a.id?a.authorEmail:""),Lt=Me&&Ge&&Me!==Ge?`${Me} <${Ge}>`:Ge||Me,Nt=de?.mime?.to??de?.to??le?.to??[],zt=de?.mime?.cc??[],Tt=de?.rawHeaders?.find(([I])=>I.toLowerCase()==="date")?.[1]||Mt(le?.date||(i===a.id?a.date:0),d);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{hidden:!!Ne,className:"kp-primary-column","data-covered":y&&f,ref:I=>{I&&(I.inert=y&&f)},children:[D&&(0,M.jsxs)("button",{className:"kp-return",onClick:j,children:[(0,M.jsx)(W,{name:"back",size:14}),t("\u8FD4\u56DE ","Back to "),D]}),(0,M.jsxs)("header",{className:"kp-letterhead",children:[(0,M.jsx)("h2",{children:(0,M.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Z,"aria-controls":J,title:Z?t("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):t("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>A(!Z),children:[(0,M.jsx)("span",{children:z||t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,M.jsx)(W,{name:"right",size:15})]})}),(0,M.jsxs)("div",{className:"kp-byline",children:[(0,M.jsx)("span",{className:"kp-sender",title:le?.fromEmail,children:Me}),(0,M.jsx)("span",{children:"\xB7"}),(0,M.jsx)("span",{className:"kp-origin",children:le?.list||a.list}),(0,M.jsx)("time",{children:Mt(le?.date||a.date,d)}),(0,M.jsxs)("span",{className:"kp-type",children:[(0,M.jsx)(en,{type:le?.type||a.type,version:le?.patchVersion,t}),le?.patchTotal?" \xB7 "+(le.isCover?t("\u7CFB\u5217\u8BF4\u660E \xB7 "+le.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+le.patchTotal+" patches"):t("\u7B2C "+le.patchIndex+" \u4E2A\uFF0C\u5171 "+le.patchTotal+" \u4E2A","Patch "+le.patchIndex+" of "+le.patchTotal)):""]}),(0,M.jsx)("span",{className:"kp-flex"}),(0,M.jsx)(fe,{icon:"star",label:G?t("\u53D6\u6D88\u6536\u85CF","Unstar"):t("\u6536\u85CF\u90AE\u4EF6","Star message"),active:G,onClick:()=>{e.favorite(i,!G)}}),(0,M.jsx)(fe,{icon:"check",label:ue?t("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):t("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ue,onClick:()=>{e.markRead(i,!ue)}}),(0,M.jsx)(fe,{icon:"bell",label:ce?t("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):t("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:ce,onClick:()=>{e.watch(i,!ce)}}),(0,M.jsx)(fe,{icon:"hash",label:t("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let I=await xt(i);s(I?t("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):t("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)(fe,{icon:"link",label:t("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let I=await xt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");s(I?t("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):t("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)("a",{className:"kp-tool","aria-label":t("\u5728 Lore \u6253\u5F00","Open on Lore"),title:t("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,M.jsx)(W,{name:"external"})})]}),(0,M.jsx)("div",{id:J,children:(0,M.jsx)(wt,{open:Z,children:(0,M.jsxs)("dl",{className:"kp-address-details",children:[Lt&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:t("\u53D1\u4EF6\u4EBA","From")}),(0,M.jsx)("dd",{children:Lt})]}),Nt.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:t("\u6536\u4EF6\u4EBA","To")}),(0,M.jsx)("dd",{children:Nt.join(", ")})]}),zt.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:t("\u6284\u9001","Cc")}),(0,M.jsx)("dd",{children:zt.join(", ")})]}),(0,M.jsx)("dt",{children:t("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,M.jsx)("dd",{children:Tt})]})})})]}),(0,M.jsxs)("nav",{className:"kp-tabs","aria-label":t("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[et.map(([I,ee,me])=>(0,M.jsxs)("button",{disabled:!w&&I!=="letter",className:"kp-view-button","aria-label":me?ee+" ("+me+")":ee,title:ee,"aria-pressed":g===I,onClick:()=>P(I),children:[(0,M.jsx)(W,{name:Ot[I],size:14}),(0,M.jsx)("span",{children:ee}),!!me&&(0,M.jsx)("small",{children:me})]},I)),(0,M.jsx)("span",{className:"kp-flex"})]}),(0,M.jsx)("div",{className:"kp-reading-layout",children:(0,M.jsxs)("div",{className:"kp-letter-scroll",ref:ze,onScroll:I=>{!w||!I.currentTarget.clientHeight||(S.current[m]=I.currentTarget.scrollTop,Ae("position/"+i,{tab:g,file:R,positions:S.current}))},children:[N&&(0,M.jsxs)("div",{className:"kp-notice",role:"alert",children:[N," ",(0,M.jsx)("button",{onClick:()=>L(I=>I+1),children:t("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(Ke||g==="letter")&&(0,M.jsx)("div",{className:"kp-document",hidden:g!=="letter",children:de?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(rr,{inspect:xe,mail:de,images:e.settings.loadRemoteImages,language:ge,visible:p&&g==="letter",budget:e.settings.aiContextBudget,t,notify:s},i+ge),(0,M.jsx)(Qn,{mail:de,parts:pt,select:c,showFile:ke,t})]}):N?(0,M.jsx)("p",{className:"kp-muted",children:le?.excerpt}):(0,M.jsx)(Ur,{label:t("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(g==="thread"||X)&&(0,M.jsx)("div",{hidden:g!=="thread",children:(0,M.jsx)(ar,{inspect:xe,visible:p&&g==="thread",language:ge,budget:e.settings.aiContextBudget,thread:We,id:i,locale:d,t,busy:Oe,error:at,load:_e,open:I=>{if(I===i){P("letter");return}let ee=We?.flat.find(me=>me.id===I)?.summary;o(I,ee?.baseSubject||ee?.subject,ee?Kt({kind:"mail",summary:ee,favorite:!!e.flags.favorite[I.toLowerCase()],replyCount:0,isReply:!!ee.inReplyTo}):void 0)}},i+ge)}),(g==="files"||Re)&&de&&(0,M.jsx)("div",{className:"kp-diff-view",hidden:g!=="files",children:(0,M.jsx)(xn,{mail:de,t,notify:s,path:R,selectPath:_,lineJump:Et,mode:T,setMode:Y})}),g==="versions"&&de&&(0,M.jsx)(Zn,{mail:de,items:Qe,compareFrom:r,t,select:o,original:()=>{P("letter"),requestAnimationFrame(()=>ze.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),g==="raw"&&(0,M.jsx)(Kr,{id:i,filename:an(le||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t,notify:s})]})})]}),Ne&&(0,M.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&f,ref:I=>{I&&(I.inert=y&&f)},children:[(0,M.jsxs)("button",{className:"kp-return",onClick:He,children:[(0,M.jsx)(W,{name:"back",size:14})," ",t("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,M.jsx)("h3",{children:Ne.mail.subject}),(0,M.jsx)("div",{className:"kp-diff-view",children:(0,M.jsx)(xn,{mail:Ne.mail,path:Ct,selectPath:je,mode:T,setMode:Y,notify:s,t,lineJump:Ne.location})})]}),x,(f||kt)&&w?.mail&&(0,M.jsx)("aside",{hidden:!f,ref:I=>{I&&(I.inert=!f)},className:"kp-companion kp-analysis","aria-label":t("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,M.jsx)(or,{id:i,timeline:w&&(0,M.jsx)(_n,{data:w,lists:e.settings.watchedLists,language:ge,locale:d,budget:e.settings.aiContextBudget,t,open:o}),initial:te,choices:it,current:At,evidence:$e,viewSource:E,language:ge,t,notify:s,close:k},i+ge+e.settings.aiModel+e.settings.aiProvider)})]})}var lr=`.kp {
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
.kp-split-wrap {
  position: relative;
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
`;var b=require("react/jsx-runtime");function cr(r){let{t:n}=r.useLocale(),[i,a]=(0,Q.useState)(),[e,t]=(0,Q.useState)(""),[d,o]=(0,Q.useState)(0);return(0,Q.useEffect)(()=>{let c=new AbortController;return t(""),ie("bootstrap",{},c.signal).then(s=>{c.signal.aborted||a(s)}).catch(s=>{c.signal.aborted||t(oe(s,n))}),()=>c.abort()},[d]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:lr}),i?(0,b.jsx)(Jr,{boot:i,...r}):e?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(W,{name:"post",size:30}),(0,b.jsx)("p",{children:e}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:n("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(Zr,{label:n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Zr({label:r}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(n,i)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:r})]})}function Jr({boot:r,useLocale:n}){let i=(0,Q.useRef)(u=>u),a=(0,Q.useCallback)(u=>oe(u,i.current),[]),e=Fn(r,a),{t,locale:d}=n(e.settings.locale);i.current=t;let[o,c]=(0,Q.useState)(()=>r.listCatalog??r.knownLists.map(u=>({name:u,description:""})));(0,Q.useEffect)(()=>{let u=new AbortController;return ie("catalog.get",{},u.signal).then(E=>{u.signal.aborted||!Array.isArray(E.entries)||E.entries.length===0||c(E.entries)}).catch(()=>{}),()=>u.abort()},[e.settings.http.baseUrl]);let[s,p]=(0,Q.useState)(),[h,f]=(0,Q.useState)("inbox"),[k,y]=(0,Q.useState)(!1),x=(0,Q.useRef)(null),[D,j]=(0,Q.useState)(),w=D===void 0?void 0:D<=730,[H,N]=(0,Q.useState)(()=>Ze("inbox-width",void 0)),[q,C]=(0,Q.useState)(()=>Ze("ai-width",void 0)),[L,l]=(0,Q.useState)(!1),[g,P]=(0,Q.useState)(),[R,_]=(0,Q.useState)(),Z=(0,Q.useRef)(null),A=(0,Q.useRef)(null),J=(0,Q.useCallback)(()=>{P(void 0),requestAnimationFrame(()=>Z.current?.focus({preventScroll:!0}))},[]);(0,Q.useEffect)(()=>{let u=x.current,E=()=>j(u.clientWidth);E();let te=new ResizeObserver(E);return te.observe(u),()=>te.disconnect()},[]),(0,Q.useEffect)(()=>{let u=E=>{let te=A.current;te?.open&&!te.contains(E.target)&&(te.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[]);let[S,m]=(0,Q.useState)(e.bookmark?.trail??[]),[T,Y]=(0,Q.useState)(!1),[X,Xe]=(0,Q.useState)(0),Re=(0,Q.useRef)(),Ie=(0,Q.useRef)([]),Ke=(0,Q.useRef)(new Map),De=(0,Q.useRef)(),Oe=(0,Q.useRef)(null),[Ee,at]=(0,Q.useState)(!1),[dt,kt]=(0,Q.useState)(""),bt=(0,Q.useRef)(),Le=(0,Q.useRef)(null),ze=(0,Q.useRef)(null),le=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(u=>!o.some(E=>E.name===u)),de=[...o.map(u=>u.name),...le],ge=e.selected,z=ge?[{id:ge.id,title:ge.title},...S]:[],G=z.at(-1)?.id,ue=S.at(-1)?.seriesRow,ce=(0,Q.useMemo)(()=>{let u=e.rows,E=G?.toLowerCase(),te=u.findIndex(Me=>Me.id.toLowerCase()===E);if(te!==-1)return{rows:u,current:te};let ke=ue&&E?u.findIndex(Me=>Me.memberIds?.some(Ge=>Ge.toLowerCase()===E)):-1,_e=ke>=0?ke:u.findIndex(Me=>Me.key===ge?.key);if(ue&&_e>=0){let Me=u.slice();return Me.splice(_e+1,0,ue),{rows:Me,current:_e+1,nested:ue}}return{rows:u,current:_e}},[e.rows,G,ge?.key,ue]),We=(0,Q.useRef)(!1),Ue=!!G&&g===G&&(!w||h==="mail"),Qe=An(D??1e3,k,Ue,H,q);function pt(u,E){N(u),E&&Ae("inbox-width",u??null)}function Ot(u,E){C(u),E&&Ae("ai-width",u??null)}function et(u,E,te){let ke=z.findIndex(_e=>_e.id===u);ke!==z.length-1&&(P(void 0),te&&(We.current=!0),ke>=0?Ie.current.length=ke:Ie.current.push(document.activeElement),m(_e=>ke>=0?_e.slice(0,ke):[..._e,{id:u,title:E||u,seriesRow:te}]),Y(!0))}function Ye(){P(void 0),m(E=>E.slice(0,-1));let u=Ie.current.pop();requestAnimationFrame(()=>u?.focus({preventScroll:!0}))}(0,Q.useEffect)(()=>{ge&&(T||e.bookmark?.row.id===ge.id)&&Ae("reading",{row:ge,trail:S})},[ge,S,T]),(0,Q.useEffect)(()=>{!T||!G||(e.markRead(G),e.flags.watch?.[G.toLowerCase()]!==void 0&&e.watch(G,!0))},[T,G,e.markRead,e.watch]);let it=Qt(e.draft),Se=(0,Q.useCallback)(u=>{clearTimeout(bt.current),kt(u),bt.current=setTimeout(()=>kt(""),3e3)},[]);(0,Q.useEffect)(()=>()=>clearTimeout(bt.current),[]),(0,Q.useLayoutEffect)(()=>{De.current=Ke.current.get(e.listKey)??0,Xe(0)},[e.listKey]),(0,Q.useLayoutEffect)(()=>{ze.current&&e.loadedKey===e.listKey&&e.rows.length&&De.current!==void 0&&(ze.current.scrollTop=De.current,De.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,Q.useLayoutEffect)(()=>{if(!ue&&!We.current||ce.current<0)return;Xe(ce.current);let u=ze.current,E=u?.querySelector('[data-index="'+ce.current+'"]');if(!u?.clientHeight||!E)return;let te=E.getBoundingClientRect(),ke=u.getBoundingClientRect();te.top<ke.top?u.scrollTop+=te.top-ke.top:te.bottom>ke.bottom&&(u.scrollTop+=te.bottom-ke.bottom),We.current=!!ue},[G,ue,ce.current,k,h,w]),jn(ze,e.listKey,u=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(u==="older"?e.more&&e.load(!0):e.showNew(!0).then(E=>{E&&Se(t("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function mt(u){if(u===ce.nested){f("mail");return}We.current=!1,P(void 0),e.setSelected(u),Y(!0);let E=u.matchId&&u.matchId!==u.id&&(e.filter==="favorite"||!!e.query);m(E?[{id:u.matchId,title:u.title}]:[]),Ie.current=[],f("mail")}(0,Q.useEffect)(()=>{Re.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Re.current||(Re.current=void 0,e.rows[0]&&mt(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function ot(u,E){mt(u),m(E.id===u.id?[]:[{...E,activityVisit:Date.now()}])}function At(u){let E=Math.max(0,Math.min(ce.rows.length-1,u));Xe(E),ze.current?.querySelector('[data-index="'+E+'"]')?.focus()}function vt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let $e=()=>{e.sync()},Ne=()=>{A.current&&(A.current.open=!1)},Ve=[{keys:["/"],label:t("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:t("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:t("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:t("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:t("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:t("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ct,je]=(0,Q.useState)(()=>new Date);(0,Q.useEffect)(()=>{let u;function E(){clearTimeout(u);let te=new Date;je(te);let ke=new Date(te);ke.setHours(24,0,0,0),u=setTimeout(E,ke.getTime()-te.getTime())}return E(),document.addEventListener("visibilitychange",E),()=>{clearTimeout(u),document.removeEventListener("visibilitychange",E)}},[]);let xe=(0,Q.useMemo)(()=>Pn(Ct,d),[Ct,d]),He=ce.rows.some(u=>(u.memberIds??[u.id]).some(E=>!e.flags.read?.[E.toLowerCase()])),Et="";return(0,b.jsxs)("section",{ref:x,"aria-label":t("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":L,"data-ai-overlay":Qe.overlay,style:{"--kp-inbox-width":Qe.inbox+"px","--kp-ai-width":Qe.ai+"px"},onKeyDown:u=>{if(u.key==="Escape"&&A.current?.open){u.preventDefault(),Ne();return}if(u.key==="Escape"&&Ue&&!s&&!u.defaultPrevented&&!u.nativeEvent.isComposing){u.preventDefault(),J();return}if(!(s||u.metaKey||u.ctrlKey||u.altKey||/INPUT|TEXTAREA|SELECT/.test(u.target.tagName))){if(u.key==="?"){u.preventDefault(),p("shortcuts");return}u.key==="/"&&(u.preventDefault(),y(!1),f("inbox"),requestAnimationFrame(()=>Le.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(u.key)&&e.rows.length&&ze.current?.contains(u.target)&&(u.preventDefault(),At(X+(["j","ArrowDown"].includes(u.key)?1:-1)))}},children:[(0,b.jsxs)("header",{className:"kp-bar",children:[w?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{f("inbox"),requestAnimationFrame(()=>At(X))},children:[(0,b.jsx)(W,{name:"back",size:14}),t("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(fe,{icon:"panel",label:k?t("\u663E\u793A\u5217\u8868","Show list"):t("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(W,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":t("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:u=>{e.setScope(u.target.value),f("inbox"),y(!1)},children:[(0,b.jsx)("option",{value:"",children:t("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("optgroup",{label:t("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(u=>(0,b.jsx)("option",{value:u,children:u},u))}),(0,b.jsx)("optgroup",{label:t("\u5176\u4ED6\u5F52\u6863","Other archives"),children:de.filter(u=>!e.settings.watchedLists.includes(u)).map(u=>(0,b.jsx)("option",{value:u,children:u},u))})]}),(0,b.jsx)(W,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("label",{className:"kp-search",title:t("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(W,{name:"search"}),(0,b.jsx)("input",{ref:Le,list:"kp-search-history",onKeyDown:u=>{if(!u.nativeEvent.isComposing)if(u.key==="Escape")Re.current=void 0,e.applyQuery("");else if(u.key==="Enter"){u.preventDefault();let E=e.draft.trim();e.loadedKey===e.listKey&&E===e.query&&!e.busy?e.rows[0]&&mt(e.rows[0]):(Re.current=E,e.applyQuery(E))}else u.key==="ArrowDown"&&(u.preventDefault(),At(0))},type:"search",value:e.draft,placeholder:t("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":t("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:t("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:u=>{Re.current=void 0,e.setDraft(u.target.value),f("inbox"),y(!1)}}),(0,b.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(u=>(0,b.jsx)("option",{value:u},u))}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(fe,{icon:"tune",label:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>p("filter")}),(0,b.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,b.jsx)(fe,{icon:"refresh",label:e.syncing?t("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?t("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Mn(e.lastSync,t):t("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:$e})}),(0,b.jsx)(fe,{icon:"gear",label:t("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>p("settings")}),(0,b.jsx)(fe,{icon:"question",label:t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>p("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:A,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||Ne()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?t("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):t("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?t("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):t("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,b.jsx)(W,{name:"more"}),e.syncing&&(0,b.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("filter")},children:[(0,b.jsx)(W,{name:"tune",size:14}),t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{Ne(),$e()},children:[(0,b.jsx)(W,{name:"refresh",size:14}),e.syncing?t("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):t("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("settings")},children:[(0,b.jsx)(W,{name:"gear",size:14}),t("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("shortcuts")},children:[(0,b.jsx)(W,{name:"question",size:14}),t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:Z,className:"kp-ai-toggle","aria-expanded":Ue,"aria-label":t("AI \u89E3\u8BFB","AI reader"),title:t("AI \u89E3\u8BFB","AI reader"),disabled:!G||R!==G&&!(w&&h==="inbox"),onClick:()=>{Ue?J():(f("mail"),P(G))},children:[(0,b.jsx)(W,{name:Ue?"ideaOn":"idea",size:16}),(0,b.jsx)("span",{children:t("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(Fe,{children:e.failedLists.length>0?t("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):t("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,b.jsx)(W,{name:"refresh",size:13}),e.syncing?t("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):t("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:u=>{u&&(u.inert=!w&&k)},className:"kp-inbox","aria-label":t("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":t("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",t("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",t("\u672A\u8BFB","Unread")],["favorite","star",t("\u6536\u85CF","Starred")],["watch","bell",t("\u5173\u6CE8","Watched")]].map(([u,E,te])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===u,onClick:()=>e.setFilter(u),children:[(0,b.jsx)(W,{name:E,size:14}),te]},u)),e.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:t("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:Oe,"aria-expanded":Ee,onClick:()=>at(!Ee),children:[t("\u89C6\u56FE","Views")," ",(0,b.jsx)(W,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:t("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,b.jsx)(fe,{icon:"check",label:t("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!He,onClick:()=>{e.markAllRead()}}),(0,b.jsx)(fe,{icon:e.compact?"dense":"detailed",label:e.compact?t("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):t("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(u=>!u)})]}),(0,b.jsx)(wt,{open:Ee&&e.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:e.views.map(u=>(0,b.jsx)("button",{onClick:()=>{e.setMode(u.mode??"topic"),e.setScope(u.scope??""),e.setFilter(u.readFilter??"all"),e.applyQuery(u.query),at(!1),Oe.current?.focus({preventScroll:!0})},children:u.name},u.id))})}),(it.author||it.type||it.since||e.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(u=>it[u]).map(u=>(0,b.jsxs)("button",{title:t("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(on({...it,[u]:""})),children:[it[u]," \xD7"]},u)),e.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?t("\u4EC5\u8865\u4E01","Patches"):t("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?t("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,u])=>!u.error).map(([u])=>u).join(", "):t("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:e.searchingList?t("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):t("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:e.cancelSearch,children:t("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?t("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?t("\u641C\u7D22 ","Search ")+e.scope:t("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:ze,onScroll:u=>{De.current===void 0&&Ke.current.set(e.listKey,u.currentTarget.scrollTop)},children:[e.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,b.jsx)("button",{onClick:e.retry,children:t("\u91CD\u8BD5","Retry")})]}),ce.rows.map((u,E)=>{let te=u.memberIds??[u.id],ke=te.some(me=>e.flags.favorite[me.toLowerCase()]),_e=te.some(me=>!e.flags.read?.[me.toLowerCase()]),Me=te.some(me=>{let K=e.flags.watch?.[me.toLowerCase()];return K!==void 0&&u.date>K}),Ge=xe(u.date),Lt=Ge.heading,Nt=u===ce.nested,zt=!Nt&&Et!==Lt;Nt||(Et=Lt);let Tt=u.activity?.revision,I=u.activity?.reply,ee=(0,b.jsx)(en,{type:u.type,t,version:u.version});return(0,b.jsxs)("div",{children:[zt&&(0,b.jsxs)("div",{className:"kp-day",children:[Lt," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":E,tabIndex:E===Math.min(X,ce.rows.length-1)?0:-1,onFocus:()=>Xe(E),className:"kp-mail-row","data-kind":u.type,"data-series-child":Nt||void 0,"data-unread":_e||void 0,"aria-current":ce.current===E,onClick:()=>mt(u),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[_e&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&ee,(0,b.jsx)("strong",{title:u.title,children:u.title})]}),!e.compact&&u.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[u.previewSource==="reply"&&t("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),u.previewSource==="part"&&t("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),u.preview]}),!e.compact&&u.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:t("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+u.filePath,children:[(0,b.jsx)(W,{name:"files",size:12}),u.fileCountLabel&&u.fileCountLabel!=="1"&&(0,b.jsx)("span",{children:t(u.fileCountLabel+" \u4E2A\u6587\u4EF6",u.fileCountLabel+" files")}),(0,b.jsx)("code",{children:u.filePath.split("/").pop()}),u.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",u.additions]}),u.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",u.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(u.parts??0)>1&&(0,b.jsx)("span",{children:t(u.parts+" \u4E2A\u8865\u4E01",u.parts+" patches")}),!e.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:u.list}),e.compact&&ee,(0,b.jsxs)("span",{className:"kp-row-author",children:[u.lastAuthor?(e.compact?"":u.author+" \xB7 ")+t("\u56DE\u590D ","Reply \xB7 ")+u.lastAuthor:u.author,!e.compact&&!u.preview&&!u.filePath&&!u.lastAuthor&&u.authorEmail&&u.authorEmail!==u.author&&" <"+u.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),Me&&(0,b.jsx)("span",{className:"kp-watch-new",title:t("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")}),ke&&(0,b.jsx)(W,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:Ge.iso,title:Ge.full,children:Ge.label}),u.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(W,{name:"reply",size:12}),u.replies]})]})]}),e.filter==="favorite"&&(Tt||I)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[Tt&&(0,b.jsxs)("button",{onClick:()=>ot(u,Tt),children:[(0,b.jsx)(W,{name:"versions",size:12}),t("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Tt.version]}),I&&(0,b.jsxs)("button",{title:I.excerpt||I.title,onClick:()=>ot(u,I),children:[(0,b.jsx)(W,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[t("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+I.author,I.excerpt&&" \xB7 "+I.excerpt]})]})]})]},u.key)}),!e.rows.length&&(e.busy||e.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":t("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(u,E)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},E)),(0,b.jsx)("span",{className:"kp-sr-only",children:t("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[e.query?t("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?t("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?t("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?t("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?t("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):t("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:vt,children:t("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:$e,children:t("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?t("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):t("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!w&&!k&&(0,b.jsx)(mn,{label:t("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Qe.inboxMax,size:Qe.inbox,resize:pt,dragging:l}),(0,b.jsx)("main",{className:"kp-reader","aria-label":t("\u9605\u8BFB\u5668","Reader"),children:ge&&w!==void 0&&(T||!w||h==="mail")?z.map((u,E)=>(0,b.jsx)("div",{className:"kp-route",hidden:E!==z.length-1,children:(0,b.jsx)(sr,{id:u.id,compareFrom:u.compareFrom,openLetter:!!u.activityVisit&&!u.compareFrom,active:E===z.length-1,onReady:_,aiOpen:Ue&&E===z.length-1,closeAi:J,overlay:Qe.overlay,parent:E>0?z[E-1]?.title:void 0,back:Ye,divider:Ue&&!Qe.overlay&&E===z.length-1?(0,b.jsx)(mn,{reverse:!0,label:t("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Qe.ai,min:240,max:Qe.aiMax,resize:Ot,dragging:l}):null,row:ge,box:e,t,locale:d,notify:Se,select:et,selectPart:te=>et(te.id,te.baseSubject,Kt({kind:"mail",summary:te,favorite:!1,replyCount:0,isReply:!!te.inReplyTo}))})},JSON.stringify([u.id,u.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(W,{name:"envelope",size:36}),(0,b.jsx)("p",{children:e.busy?t("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):t("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(Bn,{boot:r,knownLists:de,box:e,t,close:()=>p(void 0)}),s==="filter"&&(0,b.jsx)(On,{boot:r,box:e,t,close:()=>p(void 0)}),s==="shortcuts"&&(0,b.jsx)(_t,{title:t("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>p(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Ve.map(u=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:u.keys.map(E=>(0,b.jsx)("kbd",{children:E},E))}),(0,b.jsx)("dd",{children:u.label})]},u.keys.join("+")+u.label))})}),dt&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:dt})]})}function dr(){return{inject:["slots","locale"],apply(r){let n=Ln(r),i=()=>(0,wn.createElement)(cr,{useLocale:n.useLocale}),a=({size:e=19}={})=>(0,wn.createElement)(W,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(n.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var Xr=dr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
