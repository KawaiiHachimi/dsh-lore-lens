/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var pn=Object.defineProperty;var ur=Object.getOwnPropertyDescriptor;var fr=Object.getOwnPropertyNames;var mr=Object.prototype.hasOwnProperty;var hr=(r,t)=>{for(var i in t)pn(r,i,{get:t[i],enumerable:!0})},gr=(r,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of fr(t))!mr.call(r,e)&&e!==i&&pn(r,e,{get:()=>t[e],enumerable:!(a=ur(t,e))||a.enumerable});return r};var kr=r=>gr(pn({},"__esModule",{value:!0}),r);var ta={};hr(ta,{plugin:()=>ea});module.exports=kr(ta);var wn=require("react");var qt=require("react");function Ln(r){let t=n=>r.locale.subscribe(n),i=()=>r.locale.getSnapshot();function a(n="auto"){let d=(0,qt.useSyncExternalStore)(t,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,qt.useCallback)((p,h)=>s?p:h,[s])}function e(n="auto"){let d=(0,qt.useSyncExternalStore)(t,i,i),o=typeof d?.active=="string"?d.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,qt.useCallback)((h,f)=>s?h:f,[s]),locale:s?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function Mn(r,t,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return t("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return t("\u521A\u521A","just now");if(e<60)return t(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return t(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let d=Math.floor(n/24);return d===1?t("\u6628\u5929","yesterday"):d<30?t(`${d} \u5929\u524D`,`${d}d ago`):br(r)}function br(r){if(!r||!Number.isFinite(r))return"\u2014";let t=new Date(r),i=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}function Mt(r,t="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(t==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function $t(r){return!Number.isFinite(r)||r<0?"0 B":r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KiB`:`${(r/(1024*1024)).toFixed(1)} MiB`}var Y=require("react");var vr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,yr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),xr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Sn(r){let t=r.toLowerCase(),i=t.split("/").pop()??t;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Nn(r){let t=r.trim();return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),t==="/dev/null"?t:t.startsWith("a/")||t.startsWith("b/")?t.slice(2):t}function wr(r){let t=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let d=0;d<t.length;d+=1){if(/^diff --git /.test(t[d])){i=d;break}if(/^--- /.test(t[d])&&d+2<t.length&&/^\+\+\+ /.test(t[d+1])&&/^@@ /.test(t[d+2])){i=d;break}}if(i<0){let d=t.findIndex(o=>/^@@ -\d/.test(o));if(d>=0){let o=d;for(;o>0&&(/^--- /.test(t[o-1])||/^\+\+\+ /.test(t[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=t.slice(0,i).join(`
`),e=t.slice(i).join(`
`),n=[];for(let d of a.split(`
`)){if(/^---\s*$/.test(d))break;n.push(d)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function Cr(r){let t={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of a){let n=vr.exec(e.trim());if(n===null)continue;let d=n[1];if(!yr.has(d.toLowerCase()))continue;let o=xr[d.toLowerCase()]??d;t[o]===void 0&&(t[o]=[]),t[o].includes(n[2].trim())||t[o].push(n[2].trim())}return t}function Lr(r){let t='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(t).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let e=a[1],n=a[2];if(e===n)return{oldPath:e,newPath:n};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function Tn(r){let t=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=wr(t),e=Cr(t);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let d=15e5,o=i.length>d,s=(o?i.slice(0,d):i).split(`
`),p=[],h,f,k=0,y=0,w=!1,P=!1,z=()=>{h!==void 0&&p.push(h),h=void 0,f=void 0},C=(M,l)=>{z();let g=l==="/dev/null"?M:l,I={oldPath:M,newPath:l,path:g,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Sn(g)};return h=I,w=!1,P=!1,I};for(let M=0;M<s.length;M+=1){let l=s[M];if(l.startsWith("diff --git ")){let S=Lr(l),x=S?.oldPath??"unknown",j=S?.newPath??"unknown";C(x,j).headerLines.push(l);continue}if(l.startsWith("--- ")&&M+1<s.length&&s[M+1].startsWith("+++ ")){let S=Nn(l.slice(4).split("	")[0]),x=Nn(s[M+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!P?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&S==="/dev/null"?h.oldPath:S,h.newPath=x,h.path=x==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:S:x,h.language=Sn(h.path)):C(S,x),P=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(l),h.headerLines.push(s[M+1])),M+=1;continue}if(h===void 0)if(/^@@ -\d/.test(l))C("unknown","unknown");else continue;let g=h;if(g===void 0)continue;if(l.startsWith("new file mode")){g.status="added",g.headerLines.push(l);continue}if(l.startsWith("deleted file mode")){g.status="removed",g.headerLines.push(l);continue}if(l.startsWith("rename from ")){g.status="renamed",g.oldPath=l.slice(12).trim(),g.headerLines.push(l);continue}if(l.startsWith("rename to ")){g.status="renamed",g.newPath=l.slice(10).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("copy from ")){g.status="copied",g.oldPath=l.slice(10).trim(),g.headerLines.push(l);continue}if(l.startsWith("copy to ")){g.status="copied",g.newPath=l.slice(8).trim(),g.path=g.newPath,g.headerLines.push(l);continue}if(l.startsWith("GIT binary patch")||l.startsWith("Binary files ")&&l.endsWith(" differ")){g.isBinary=!0,g.status="binary",g.headerLines.push(l),w=!0;continue}if(w){g.headerLines.length<40&&g.headerLines.push(l);continue}if(l.startsWith("index ")||l.startsWith("similarity index ")||l.startsWith("dissimilarity index ")||l.startsWith("old mode ")||l.startsWith("new mode ")){g.headerLines.push(l);continue}let I=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(l);if(I!==null){f={oldStart:Number(I[1]),oldLines:I[2]===void 0?1:Number(I[2]),newStart:Number(I[3]),newLines:I[4]===void 0?1:Number(I[4]),header:I[5].trim(),lines:[]},g.hunks.push(f),k=f.oldStart,y=f.newStart;continue}if(f!==void 0){if(k>=f.oldStart+f.oldLines&&y>=f.newStart+f.newLines&&!l.startsWith("\\")){f=void 0;continue}if(l.startsWith("+")&&!l.startsWith("+++ ")){let S=l.slice(1);f.lines.push({type:"+",text:S,newNo:y}),y+=1,g.additions+=1}else if(l.startsWith("-")&&!l.startsWith("--- ")){let S=l.slice(1);f.lines.push({type:"-",text:S,oldNo:k}),k+=1,g.deletions+=1}else if(l.startsWith(" ")){let S=l.slice(1);f.lines.push({type:" ",text:S,oldNo:k,newNo:y}),k+=1,y+=1}else l.startsWith("\\")?f.lines.push({type:"\\",text:l.slice(1).trim()}):l===""&&(f.lines.push({type:" ",text:"",oldNo:k,newNo:y}),k+=1,y+=1)}}z();let F=new Map;for(let M of p){let l=F.get(M.path);if(!l){F.set(M.path,M);continue}l.hunks.push(...M.hunks),l.headerLines.push(...M.headerLines),l.additions+=M.additions,l.deletions+=M.deletions,l.isBinary||=M.isBinary}let T=[...F.values()],q=0,W=0;for(let M of T)q+=M.additions,W+=M.deletions,M.status==="added"&&(M.oldPath="/dev/null"),M.status==="removed"&&(M.newPath="/dev/null"),M.isBinary&&(M.language="binary");for(let M of T)M.status==="modified"&&M.hunks.length===0&&M.headerLines.some(l=>l.startsWith("rename from"))&&(M.status="renamed");return{isPatch:!0,files:T,additions:q,deletions:W,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function Rn(r){let t=r.mail;if(!t?.patch?.isPatch||(t.parserVersion??0)>=3)return r;let i=t.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return r;let a=t.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let c=o.index+o[0].length,s=a.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===t.id.toLowerCase()){a=a.slice(0,o.index);break}}let n=Tn(a);if(!n.isPatch)return r;let d={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...r,summary:{...r.summary,...d},mail:{...t,...d,bodyText:a,patch:n}}}var Rt=class extends Error{code;detail;constructor(t,i="lore-lens/error",a){super(t),this.name="ApiError",this.code=i,this.detail=a}};async function Mr(r,t){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${t} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${t} failed`,e?.code??"lore-lens/rpc")}return a.value}async function oe(r,t={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:t}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return Mr(a,r)}async function lt(r,t){return Rn(await oe("mail.get",r,t))}async function Ft(r,t,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let p=s instanceof Error?s.message:String(s);throw new Rt(`Unable to reach Lore Lens backend: ${p}`,"lore-lens/network",p)}if(!a.ok||!a.body){let s=await a.text().catch(()=>""),p=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let f=JSON.parse(s);f.error?.message&&(p=f.error.message),f.error?.code&&(h=f.error.code)}catch{s.trim()!==""&&(p=s.trim().slice(0,400))}t.onError?.({code:h,message:p});return}let e=a.body.getReader(),n=new TextDecoder,d="",o=!1,c=s=>{let p="message",h=[];for(let k of s.split(`
`)){let y=k.replace(/\r$/,"");y.startsWith("event:")?p=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let f;try{f=JSON.parse(h.join(`
`))}catch{f={text:h.join(`
`)}}p==="meta"?t.onMeta?.(f):p==="delta"?t.onDelta?.(typeof f.text=="string"?f.text:""):p==="done"?(o=!0,t.onDone?.(f)):p==="error"&&(o=!0,t.onError?.(f))};try{for(;;){let{done:s,value:p}=await e.read();if(s)break;d+=n.decode(p,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(d))!==null;){let f=d.slice(0,h.index);d=d.slice(h.index+h[0].length),c(f)}}d+=n.decode(),d.trim()&&c(d),!o&&!i?.aborted&&t.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;t.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function Xt(r,t,i="text/plain;charset=utf-8"){let a=new Blob([t],{type:i}),e=URL.createObjectURL(a),n=document.createElement("a");n.href=e,n.download=r,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function xt(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let t=document.createElement("textarea");t.value=r,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let i=document.execCommand("copy");return t.remove(),i}catch{return!1}}var St=require("react");var In={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var be=require("react/jsx-runtime");function V({name:r,size:t=16,filled:i=!1}){let a=In[r];return(0,be.jsx)("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,n)=>e.tag==="circle"?(0,be.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,be.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,be.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function Fe({children:r,title:t}){return(0,be.jsxs)("summary",{className:"kp-disclosure",title:t,children:[(0,be.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,be.jsx)(V,{name:"right",size:15})}),r]})}function Vt({expanded:r,onClick:t,children:i}){return(0,be.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:t,children:(0,be.jsxs)("span",{className:"kp-disclosure-label",children:[(0,be.jsx)(V,{name:"right",size:13}),i]})})}function wt({open:r,children:t}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(r);return(0,St.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!r,r){e(!0);return}if(!a)return;let d=n.getAnimations?.()??[];if(!d.length){e(!1);return}let o=!1;return Promise.allSettled(d.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,a]),(0,be.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,be.jsx)("div",{children:(r||a)&&t})})}function fe({icon:r,label:t,className:i,onClick:a,active:e,expanded:n,disabled:d,count:o,type:c="button"}){return(0,be.jsxs)("button",{type:c,className:"kp-tool"+(i?" "+i:""),"aria-label":o?t+" ("+o+")":t,title:o?t+" ("+o+")":t,"aria-pressed":e,"aria-expanded":n,disabled:d,onClick:a,children:[(0,be.jsx)(V,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,be.jsx)("small",{"aria-hidden":"true",children:o})]})}function _t({title:r,close:t,children:i}){let a=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let e=a.current;return e.showModal(),()=>e.close()},[]),(0,be.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:t,onClick:e=>{e.target===a.current&&t()},children:(0,be.jsxs)("div",{children:[(0,be.jsxs)("header",{children:[(0,be.jsx)("h2",{children:r}),(0,be.jsx)(fe,{label:"\u5173\u95ED / Close",icon:"close",onClick:t})]}),i]})})}var Sr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function en({type:r,t,version:i}){return(0,be.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,be.jsx)(V,{name:Sr[r],size:13}),Nr(r,t),i?" v"+i:""]})}function Nr(r,t){switch(r){case"patch":return t("\u8865\u4E01","Patch");case"rfc":return t("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return t("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return t("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return t("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return t("\u8BC4\u5BA1","Review");default:return t("\u8BA8\u8BBA","Discussion")}}var Tr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function un(r,t,i){let a=r===void 0?void 0:Tr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:t}function se(r,t){if(r instanceof Rt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return t?t(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return un(r.code,r.message,t)}return r instanceof Error?r.message:String(r)}function Rr(r,t){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==t.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Kt(r){let t=r.kind==="topic"?r:r.summary,i=t.baseSubject||t.subject,a=Rr(t.excerpt,i),e;if(r.kind==="topic"){let n=r.messages.find(d=>d.id===r.latestId);if(a&&n?.inReplyTo&&n.id!==r.rootId&&n.excerpt===t.excerpt&&(e="reply"),!a){let d=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);d&&(a=d.baseSubject,e="part")}}return{activity:r.activity,preview:a,previewSource:e,filePath:t.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||t.files?.length||0),additions:t.additions,deletions:t.deletions,authorEmail:t.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(n=>n.id),...(r.parts??[]).map(n=>n.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(n=>n.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:t.list,title:i,author:t.fromName||t.fromEmail,date:t.date,type:t.type,version:t.patchVersion,parts:t.patchTotal,replies:r.replyCount}}function Dn(r){return{rows:r.items.map(Kt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function fn(r){let t=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}function Pn(r,t){let i=fn(r),a=new Date(r);a.setDate(a.getDate()-1);let e=fn(a),n=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return d=>{let o=new Date(d);if(!d||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=fn(o),s=c===i?t==="zh"?"\u4ECA\u5929":"Today":c===e?t==="zh"?"\u6628\u5929":"Yesterday":c,p=n.format(o);return{heading:s,label:c===i||c===e?s+" "+p:c,full:c+" "+p,iso:o.toISOString()}}}function Ut(r,t,i){return Math.round(Math.max(t,Math.min(r,i)))}function An(r,t,i,a,e){let n=Math.max(0,r-30),o=r<=730||n<600+(t?0:240),c=i&&!o,s=Math.max(240,Math.min(520,n-360-(c?240:0))),p=Ut(a??r*.31,240,s),h=n-(t?0:p),f=Math.max(240,Math.min(480,h-360)),k=Ut(e??h*.32,240,f);return{inbox:p,ai:k,overlay:o,aiMax:f,inboxMax:c?Math.min(s,n-360-k):s}}var tn=require("react");var En=require("react/jsx-runtime");function mn({label:r,size:t,min:i,max:a,reverse:e=!1,resize:n,dragging:d}){let o=(0,tn.useRef)();(0,tn.useEffect)(()=>()=>{o.current&&d(!1)},[d]);function c(){let s=o.current;s&&(o.current=void 0,n(s.last,!0),d(!1))}return(0,En.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":t,"aria-valuetext":t+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:t,last:t},d(!0))},onPointerMove:s=>{let p=o.current;!p||p.id!==s.pointerId||(p.last=Ut(p.start+(e?-1:1)*(s.clientX-p.x),i,a),n(p.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let p=s.shiftKey?32:12,h=e?-1:1,f;if(s.key==="Home")f=i;else if(s.key==="End")f=a;else if(s.key==="ArrowLeft")f=t-p*h;else if(s.key==="ArrowRight")f=t+p*h;else return;s.preventDefault(),n(Ut(f,i,a),!0)}})}var nn=require("react");function zn(){let r,t=!1,i=0,a=!1,e=-1/0;function n(o){t=o.scrollTop<=1,i=0,r=void 0,a=!1}function d(o,c,s){if(!o||a||c.clientHeight<=0)return;let p=o<0?"newer":"older";if(r!==p&&(i=0),r=p,i=(p==="newer"?t&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?i+Math.abs(o):0,!(i<s))return a=!0,p}return{beginTouch(o){n(o),e=-1/0},touch(o,c){return d(o,c,42)},wheel(o,c,s){let p=o<0?"newer":"older";return(s-e>180||r&&r!==p)&&n(c),e=s,d(o,c,24)}}}function jn(r,t,i){let a=(0,nn.useRef)(i);a.current=i,(0,nn.useEffect)(()=>{let e=r.current;if(!e)return;let n=zn(),d;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let y=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,w=n.wheel(k.deltaY*y,e,k.timeStamp);w&&a.current(w)}function c(k){let y=k.touches[0];d=k.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,d&&n.beginTouch(e)}function s(k){if(!d||!k||k.identifier!==d.id)return;let y=d.lastY-k.clientY;if(d.lastY=k.clientY,Math.abs(k.clientX-d.x)>Math.abs(k.clientY-d.y))return;let w=n.touch(y,e);w&&a.current(w)}function p(k){if(k.touches.length!==1){d=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),d=void 0}function f(){d=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",p,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",f),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",p),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",f)}},[r,t])}function rn(r){return r==="favorite"||r==="patch"||r==="unread"||r==="watch"?r:"all"}var K=require("react");var Hn="lore-lens/",Dr="kernel-post/";function Je(r,t){try{let i=localStorage.getItem(Hn+r)??localStorage.getItem(Dr+r);return i===null?t:JSON.parse(i)??t}catch{return t}}function Ae(r,t){try{localStorage.setItem(Hn+r,JSON.stringify(t))}catch{}}function an(r,t){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+t}function Qt(r){let t={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return t;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let n=e[1],d=e[2]??e[3];if(!t[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(d))){t[n]=d;continue}}i.push(a)}return t.text=i.join(" "),t}function on(r){let t=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[t.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...t].filter(Boolean).join(" ").trim()}function Pr(r){let t={...r,...Je("view/"+r.id,{})};return{...t,query:t.query,readFilter:rn(t.readFilter)}}function Yt(r){return r.filter(t=>!t.builtin).map(Pr)}function qn(r,t,i=8){let a=t.trim();return a===""?r.slice(0,i):[a,...r.filter(e=>e!==a)].slice(0,i)}function sn(r){oe("ui.save",r).catch(()=>{})}function Fn(r,t=se){let[i,a]=(0,K.useState)(r.settings),[e,n]=(0,K.useState)(r.ui.selectedList||""),[d,o]=(0,K.useState)(rn(r.ui.readFilter)),[c,s]=(0,K.useState)(r.ui.searchQuery||""),[p,h]=(0,K.useState)(c),[f,k]=(0,K.useState)(r.ui.listMode||i.listMode),[y,w]=(0,K.useState)(r.ui.compact===!0),[P,z]=(0,K.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{},watch:r.flags.watch??{}})),[C,F]=(0,K.useState)([]),[T]=(0,K.useState)(()=>Je("reading",void 0)),[q,W]=(0,K.useState)(T?.row),[M,l]=(0,K.useState)(r.ui.diffMode||r.settings.diffMode),[g,I]=(0,K.useState)(Yt(r.views)),[S,x]=(0,K.useState)(r.sync),[j,A]=(0,K.useState)({}),[J,N]=(0,K.useState)({}),[m,R]=(0,K.useState)("list"),G=(0,K.useRef)(),ee=(0,K.useRef)(new Map),et=(0,K.useRef)(C);et.current=C;let Re=(0,K.useRef)(!0),[Ie,Ue]=(0,K.useState)(0),[De,Oe]=(0,K.useState)(!1),[Ee,at]=(0,K.useState)(!1),[dt,kt]=(0,K.useState)(""),[bt,Le]=(0,K.useState)(""),[ze,ce]=(0,K.useState)(""),[pe,ge]=(0,K.useState)([]),[H,Z]=(0,K.useState)(!1),[ue,de]=(0,K.useState)(r.sync.pendingNew),[We,Qe]=(0,K.useState)(r.sync.lastSyncAt),[Ye,pt]=(0,K.useState)(!1),[Ot,tt]=(0,K.useState)(),[Ge,it]=(0,K.useState)(!1),[Se,mt]=(0,K.useState)(()=>{let U=Je("search-history",[]);return Array.isArray(U)?U.filter(Q=>typeof Q=="string").slice(0,8):[]}),ot=(0,K.useRef)(),At=(0,K.useRef)(r.ui.selectedId),vt=(0,K.useRef)(),$e=(0,K.useRef)(),Ne=(0,K.useRef)(),Ve=(0,K.useRef)(),Ct=(0,K.useRef)(),je=(0,K.useRef)(!0),xe=JSON.stringify([e,c,f,d]),He=(0,K.useRef)(xe);He.current=xe,(0,K.useEffect)(()=>{let U=setTimeout(()=>s(p.trim()),240);return()=>clearTimeout(U)},[p]);let Et=U=>{h(U),s(U.trim()),u(U)};function u(U){U.trim()!==""&&mt(Q=>{let _=qn(Q,U);return Ae("search-history",_),_})}(0,K.useEffect)(()=>{sn({selectedList:e,searchQuery:c,readFilter:d,listMode:f,compact:y})},[e,c,d,f,y]);let E=(0,K.useCallback)(async(U=!1,Q=!1)=>{if(U&&(Ne.current||$e.current||!ot.current))return;Ne.current?.abort();let _=new AbortController;Ne.current=_,Oe(!0),Le("");try{async function re(Pe,ht){let st=await oe("list.query",{projection:"reader-v3",list:e,query:c,mode:f,readFilter:d,limit:i.pageSize,cursor:Pe,loadOlder:ht,includeNew:!1},_.signal);return"rows"in st?st:Dn(st)}let $=await re(U?ot.current:null,U);if(_.signal.aborted||He.current!==xe)return;let he=ee.current.get(xe),nt=[...$.rows],qe=Q&&he?.rows[0],yt=new Set;for(;qe&&$.cursor&&$.rows.length&&!yt.has($.cursor);){let Pe=$.rows[$.rows.length-1];if(Pe.date<qe.date||Pe.date===qe.date&&Pe.key.localeCompare(qe.key)>=0)break;if(yt.add($.cursor),$=await re($.cursor,!1),_.signal.aborted||He.current!==xe)return;nt.push(...$.rows)}let jt=he?.rows??[],Ht=Q&&jt.length>0,Jt=new Map((U||Ht?jt:[]).map(Pe=>[Pe.key,Pe]));for(let Pe of nt)Jt.set(Pe.key,Pe);let Wt=[...Jt.values()].sort((Pe,ht)=>ht.date-Pe.date||Pe.key.localeCompare(ht.key));if(U&&!nt.length&&$.olderError)return R("older"),Le($.olderError),!1;let dn=Ht?he?.cursor:$.cursor,Cn=Ht?he.more:$.hasMore&&!!dn;if(ot.current=dn,ee.current.set(xe,{rows:Wt,cursor:dn,more:Cn}),ee.current.size>12&&ee.current.delete(ee.current.keys().next().value),F(Wt),kt(xe),at(Cn),de($.pending),Re.current){Re.current=!1;let Pe=At.current;if(!T?.row&&Pe&&!Wt.some(ht=>ht.id===Pe)){let ht=await oe("mail.get",{id:Pe,fetch:!1},_.signal);if(!_.signal.aborted&&ht.mail){let st=ht.summary;W(pr=>pr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!T?.row&&!c&&d==="all"&&W(ht=>ht??Wt.find(st=>st.id===Pe)??Wt[0])}return!0}catch(re){_.signal.aborted||(R(U?"older":"list"),Le(t(re)))}finally{Ne.current===_&&(Ne.current=void 0,Oe(!1))}},[e,c,d,f,i.pageSize,i.hideBots,xe,T,t]);(0,K.useEffect)(()=>{$e.current?.abort(),$e.current=void 0;let U=ee.current.get(xe);F(U?.rows??[]),kt(U?xe:""),at(U?.more??!1),ot.current=U?.cursor,Ve.current?.abort(),Ve.current=void 0,N({}),pt(!1),tt(void 0),it(!1)},[xe]),(0,K.useEffect)(()=>(E(!1,!!ee.current.get(xe)),()=>Ne.current?.abort()),[E,Ie]),(0,K.useEffect)(()=>{q&&sn({selectedId:q.id})},[q?.id]);let ne=e?[e]:i.watchedLists;async function ke(U=!1){if(!c||Ve.current)return;let Q=new AbortController;Ve.current=Q,pt(!0),tt(void 0),Le(""),u(c);let _={...J};try{for(let $ of ne){if(Q.signal.aborted)return;if(!(U&&!_[$]?.error)&&!(_[$]&&!_[$].error&&_[$].next===void 0)){tt($);try{let he=await oe("search.remote",{query:c,lists:[$],offset:_[$]?.next??0,limit:i.pageSize},Q.signal);if(Q.signal.aborted)return;if(he.error)throw new Error(he.error);_[$]={next:he.nextOffset}}catch(he){if(Q.signal.aborted)return;_[$]={next:_[$]?.next??0,error:t(he)}}if(Q.signal.aborted)return;N({..._})}}if(Q.signal.aborted)return;let re=ne.filter($=>_[$]?.error);it(ne.every($=>!!_[$]&&!_[$].error&&_[$].next===void 0)),pt(!1),Ve.current=void 0,await E(!1,!0),re.length&&He.current===xe&&(R("remote"),Le(re.map($=>$+" \xB7 "+_[$].error).join(" | ")))}finally{Ve.current===Q&&(Ve.current=void 0,je.current&&(pt(!1),tt(void 0)))}}let _e=(0,K.useCallback)(()=>{Ve.current?.abort(),Ve.current=void 0,pt(!1),tt(void 0),it(!1)},[]),Me=(0,K.useCallback)(U=>{if(vt.current)return vt.current;let Q=new AbortController;Ct.current=Q,Z(!0);let _=U??[...new Set([...i.watchedLists,...e?[e]:[]])],re=oe("sync.run",{lists:_},Q.signal).then($=>{if(Q.signal.aborted)return;ce($.errors.join(" \xB7 "));let he=_.filter(qe=>$.errors.some(yt=>yt.startsWith(qe+":")));ge($.errors.length===0?[]:he.length>0?he:_),x($.status),A(qe=>{let yt={...qe};for(let jt of _){delete yt[jt];let Ht=$.errors.find(Jt=>Jt.startsWith(jt+":"));Ht&&(yt[jt]=Ht)}return yt}),Qe($.status.lastSyncAt),de($.status.pendingNew);let nt=JSON.parse(He.current)[3]==="favorite";return $.fetched&&(!et.current.length||nt)&&!$e.current&&Ue(qe=>qe+1),$}).catch($=>{Q.signal.aborted||(ce(t($)),ge(_))}).finally(()=>{Ct.current===Q&&(vt.current=void 0,Ct.current=void 0,je.current&&Z(!1))});return vt.current=re,re},[e,i.watchedLists,t]);(0,K.useEffect)(()=>{let U=!1;async function Q(){vt.current&&await vt.current,U||await Me()}Q();let _=setInterval(()=>{document.hidden||Me()},i.syncIntervalMinutes*6e4);return()=>{U=!0,clearInterval(_)}},[Me,i.syncIntervalMinutes]),(0,K.useEffect)(()=>(je.current=!0,()=>{je.current=!1,Ct.current?.abort(),Ve.current?.abort(),$e.current?.abort()}),[]);let Ze=(0,K.useRef)(Promise.resolve()),Lt=(0,K.useCallback)((U,Q)=>(Ze.current=Ze.current.then(async()=>{let _=await oe("flags.set",{id:U,kind:"favorite",value:Q});if(je.current){z(_.flags);for(let re of ee.current.keys()){let[,$,,he]=JSON.parse(re);(he==="favorite"||/is:(?:starred|favorite)/.test($))&&ee.current.delete(re)}/favorite|is:starred/.test(He.current)&&Ue(re=>re+1)}}).catch(_=>{je.current&&(R("flag"),G.current=()=>{Lt(U,Q)},Le(t(_)))}),Ze.current),[t]),Nt=(0,K.useCallback)((U,Q=!0)=>{let _=(Array.isArray(U)?U:[U]).filter(re=>re.trim()!=="");return _.length===0?Promise.resolve():(z(re=>{let $={...re.read??{}},he=Date.now();for(let nt of _){let qe=nt.toLowerCase();Q?$[qe]=he:delete $[qe]}return{...re,read:$}}),oe("flags.set",{ids:_,kind:"read",value:Q}).then(re=>{if(!je.current)return;z(re.flags);let[,$,,he]=JSON.parse(He.current);if(he==="unread"||/is:(?:unread|read)\b/i.test($)){for(let nt of ee.current.keys()){let[,qe,,yt]=JSON.parse(nt);(yt==="unread"||/is:(?:unread|read)\b/i.test(qe))&&ee.current.delete(nt)}Ue(nt=>nt+1)}}).catch(re=>{je.current&&Le(t(re))}))},[t]),zt=(0,K.useCallback)(async()=>{try{let[U,Q,_,re]=JSON.parse(He.current),$=await oe("read.markAll",{...U?{list:U}:{},query:Q??"",mode:_,readFilter:re});if(!je.current)return;z($.flags);for(let he of ee.current.keys()){let[,nt,,qe]=JSON.parse(he);(qe==="unread"||/is:(?:unread|read)\b/i.test(nt))&&ee.current.delete(he)}(re==="unread"||/is:(?:unread|read)\b/i.test(Q??""))&&Ue(he=>he+1)}catch(U){je.current&&Le(t(U))}},[t]),Tt=(0,K.useCallback)((U,Q)=>(z(_=>{let re={..._.watch??{}},$=U.toLowerCase();return Q?re[$]=Date.now():delete re[$],{..._,watch:re}}),oe("flags.set",{id:U,kind:"watch",value:Q}).then(_=>{if(!je.current)return;z(_.flags);let[,,,re]=JSON.parse(He.current);if(re==="watch"){for(let $ of ee.current.keys()){let[,,,he]=JSON.parse($);he==="watch"&&ee.current.delete($)}Ue($=>$+1)}}).catch(_=>{je.current&&Le(t(_))})),[t]),D=(0,K.useCallback)(U=>{ee.current.clear(),F([]),de(U.pendingNew),x(U),Ue(Q=>Q+1)},[]);async function te(U=!1){if($e.current||Ne.current||Ve.current||He.current!==xe)return!1;let Q=new AbortController;$e.current=Q;try{let _=ue;if(U&&!_){let re=await Me(e?[e]:void 0);if(!re||Q.signal.aborted||He.current!==xe||(_=re.status.pendingNew,!_&&!re.ok))return!1}return _&&await oe("sync.applyNew",{},Q.signal),Q.signal.aborted||He.current!==xe?!1:!!await E(!1,!0)}catch(_){return!Q.signal.aborted&&He.current===xe&&(R("new"),Le(t(_))),!1}finally{$e.current===Q&&($e.current=void 0)}}function me(U){U.hideBots!==i.hideBots&&ee.current.clear(),a(U)}return{settings:i,bookmark:T,diffMode:M,setDiffMode:l,views:g,setViews:I,status:S,scopeErrors:j,remoteState:J,remoteLists:ne,applyQuery:Et,retry:()=>m==="remote"?ke(!0):m==="new"?te():m==="flag"?G.current?.():E(m==="older"),applySettings:me,scope:e,setScope:n,filter:d,setFilter:o,query:c,draft:p,setDraft:h,mode:f,setMode:k,compact:y,setCompact:w,flags:P,favorite:Lt,markRead:Nt,markAllRead:zt,watch:Tt,cacheCleared:D,rows:C,loadedKey:dt,selected:q,setSelected:W,load:E,more:Ee,busy:De,error:bt,syncError:ze,failedLists:pe,sync:Me,syncing:H,lastSync:We,pending:ue,showNew:te,searchArchive:ke,cancelSearch:_e,searching:Ye,searchingList:Ot,remoteDone:Ge,searchHistory:Se,listKey:xe}}var ve=require("react");var v=require("react/jsx-runtime");function Bn({boot:r,knownLists:t=r.knownLists,box:i,t:a,close:e}){let[n,d]=(0,ve.useState)(i.settings),[o,c]=(0,ve.useState)("archives"),[s,p]=(0,ve.useState)(""),[h,f]=(0,ve.useState)(""),k=t.filter(m=>!n.watchedLists.includes(m)&&m.toLowerCase().includes(s.trim().toLowerCase())),[y,w]=(0,ve.useState)(""),[P,z]=(0,ve.useState)(!1),[C,F]=(0,ve.useState)(""),[T,q]=(0,ve.useState)(!1),[W,M]=(0,ve.useState)(),[l,g]=(0,ve.useState)(),[I,S]=(0,ve.useState)();(0,ve.useEffect)(()=>{if(o!=="reading")return;let m=new AbortController;return oe("models.list",{},m.signal).then(R=>{m.signal.aborted||M(R)}).catch(R=>{m.signal.aborted||w(se(R,a))}),()=>m.abort()},[o]),(0,ve.useEffect)(()=>{if(o!=="storage")return;let m=new AbortController;return oe("cache.stats",{},m.signal).then(R=>{m.signal.aborted||g(R)}).catch(R=>{m.signal.aborted||w(se(R,a))}),()=>m.abort()},[o]);let x=(m,R)=>d(G=>({...G,[m]:R}));function j(m){let R=m.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(R)){w(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(R)){if(n.watchedLists.length>=20){w(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}x("watchedLists",[...n.watchedLists,R])}p(""),f(""),w("")}async function A(){z(!0),w("");try{let m=await oe("settings.update",{settings:n});i.applySettings(m.settings),e()}catch(m){w(se(m,a))}finally{z(!1)}}async function J(m){q(!0),F("");try{let R=await oe("providers.probe",{providerId:m,config:n});F(R.probe.message)}catch(R){F(se(R,a))}finally{q(!1)}}async function N(m){let R=m==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):m==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(R)){S(m),w("");try{let G=await oe("cache.clear",{scope:m});g(G.cache),m!=="ai"&&i.cacheCleared(G.sync)}catch(G){w(se(G,a))}finally{S(void 0)}}}return(0,v.jsxs)(_t,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,v.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([m,R])=>(0,v.jsx)("button",{"aria-pressed":o===m,onClick:()=>c(m),children:R},m))}),(0,v.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"kp-archive-picker",children:[(0,v.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,v.jsx)("input",{value:s,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:m=>{p(m.target.value),f("")},onKeyDown:m=>{m.key==="Enter"&&!m.nativeEvent.isComposing&&s.trim()&&(m.preventDefault(),j(s))}})]}),(0,v.jsxs)("div",{className:"kp-input-pair",children:[(0,v.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:m=>f(m.target.value),children:[(0,v.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(m=>(0,v.jsx)("option",{value:m,children:m},m))]}),(0,v.jsx)("button",{onClick:()=>j(h||s),disabled:!h&&!s.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,v.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(m=>(0,v.jsxs)("li",{children:[(0,v.jsx)(V,{name:"inbox"}),(0,v.jsx)("span",{children:m}),(0,v.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+m,onClick:()=>x("watchedLists",n.watchedLists.filter(R=>R!==m)),children:(0,v.jsx)(V,{name:"close",size:14})})]},m))}),(0,v.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,v.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:m=>x("syncIntervalMinutes",Number(m.target.value))})]})]}),o==="reading"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,v.jsxs)("select",{value:n.locale,onChange:m=>x("locale",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,v.jsxs)("select",{value:n.aiLanguage,onChange:m=>x("aiLanguage",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,v.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:m=>{let[R,G]=JSON.parse(m.target.value);d(ee=>({...ee,aiProvider:R,aiModel:G}))},children:[(0,v.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(W?.defaultSelection?" \xB7 "+W.defaultSelection.model:"")}),n.aiModel&&!W?.models.some(m=>m.provider===n.aiProvider&&m.id===n.aiModel)&&(0,v.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),W?.models.map(m=>(0,v.jsxs)("option",{value:JSON.stringify([m.provider,m.id]),children:[m.providerName," \xB7 ",m.name]},m.provider+"/"+m.id))]})]}),(0,v.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,v.jsxs)("select",{value:n.aiReasoningEffort,onChange:m=>x("aiReasoningEffort",m.target.value),children:[(0,v.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,v.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,v.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:m=>x("hideBots",m.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:m=>x("loadRemoteImages",m.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(m=>{let R=i.status.cursors[m];return(0,v.jsxs)("li",{children:[(0,v.jsx)("b",{children:m})," ",(0,v.jsx)("span",{children:R?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,v.jsx)("small",{children:i.scopeErrors[m]||(R?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(R.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},m)})}),(0,v.jsxs)("details",{children:[(0,v.jsx)(Fe,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,v.jsxs)("select",{value:n.primarySource,onChange:m=>x("primarySource",m.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,v.jsxs)("select",{value:n.fallbackSource,onChange:m=>x("fallbackSource",m.target.value),children:[(0,v.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:["HTTP URL",(0,v.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:m=>x("http",{...n.http,baseUrl:m.target.value})})]}),(0,v.jsxs)("label",{children:["NNTP",(0,v.jsx)("input",{value:n.nntp.host,onChange:m=>x("nntp",{...n.nntp,host:m.target.value})})]}),(0,v.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,v.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:m=>x("nntp",{...n.nntp,port:Number(m.target.value)})})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:m=>x("nntp",{...n.nntp,tls:m.target.checked})}),"TLS"]}),(0,v.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(m=>(0,v.jsxs)("button",{disabled:T,onClick:()=>J("lore-"+m),children:[a("\u6D4B\u8BD5 ","Test "),m.toUpperCase()]},m))}),C&&(0,v.jsx)("p",{role:"status",children:C})]})]})]}),o==="storage"&&(0,v.jsx)(v.Fragment,{children:l?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"kp-cache-dir",title:l.dataDir,children:l.dataDir}),(0,v.jsxs)("dl",{className:"kp-cache-stats",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,v.jsx)("dd",{children:l.mailCount})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,v.jsxs)("dd",{children:[l.rawCount," \xB7 ",$t(l.rawBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,v.jsx)("dd",{children:$t(l.parsedBytes)})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,v.jsxs)("dd",{children:[l.aiCount," \xB7 ",$t(l.aiBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,v.jsx)("dd",{children:l.favorites})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,v.jsx)("dd",{children:$t(l.totalBytes)})]})]}),(0,v.jsxs)("div",{className:"kp-cache-actions",children:[(0,v.jsx)("button",{type:"button",disabled:!!I,onClick:()=>{N("ai")},children:I==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,v.jsx)("button",{type:"button",disabled:!!I,onClick:()=>{N("mails")},children:I==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,v.jsx)("button",{type:"button",className:"kp-danger",disabled:!!I,onClick:()=>{N("all")},children:I==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,v.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,v.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,v.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,v.jsx)("button",{className:"kp-primary",onClick:A,disabled:P||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function On({box:r,t,close:i}){let a=Qt(r.draft),[e,n]=(0,ve.useState)(a.text),[d,o]=(0,ve.useState)(a.author),[c,s]=(0,ve.useState)(a.type),[p,h]=(0,ve.useState)(a.since),[f,k]=(0,ve.useState)(r.scope),[y,w]=(0,ve.useState)(r.filter),[P,z]=(0,ve.useState)(r.mode),{views:C,setViews:F}=r,[T,q]=(0,ve.useState)(""),[W,M]=(0,ve.useState)(""),l=on({text:e,author:d,type:c,since:p});function g(){r.setMode(P),r.applyQuery(l),r.setScope(f),r.setFilter(y),i()}async function I(){try{let S=await oe("views.save",{name:T,query:l||"since:1970-01-01",mode:P,scope:f,readFilter:y});Ae("view/"+S.view.id,{scope:f,readFilter:y,query:l}),F(Yt(S.views)),q("")}catch(S){M(se(S,t))}}return(0,v.jsxs)(_t,{title:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[t("\u663E\u793A\u65B9\u5F0F","Group by"),(0,v.jsxs)("select",{value:P,onChange:S=>z(S.target.value),children:[(0,v.jsx)("option",{value:"topic",children:t("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,v.jsx)("option",{value:"mail",children:t("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,v.jsx)("option",{value:"patch",children:t("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,v.jsxs)("details",{open:!!e,children:[(0,v.jsx)(Fe,{children:t("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,v.jsxs)("label",{children:[t("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,v.jsx)("input",{value:e,onChange:S=>n(S.target.value)})]})]}),(0,v.jsxs)("label",{children:[t("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,v.jsx)("input",{value:d,onChange:S=>o(S.target.value)})]}),(0,v.jsxs)("div",{className:"kp-two",children:[(0,v.jsxs)("label",{children:[t("\u7C7B\u578B","Type"),(0,v.jsxs)("select",{value:c,onChange:S=>s(S.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8","All")}),(0,v.jsx)("option",{value:"patch",children:"Patch"}),(0,v.jsx)("option",{value:"rfc",children:"RFC"}),(0,v.jsx)("option",{value:"pull",children:"Pull request"}),(0,v.jsx)("option",{value:"discuss",children:t("\u8BA8\u8BBA","Discussion")})]})]}),(0,v.jsxs)("label",{children:[t("\u65F6\u95F4\u8303\u56F4","Date range"),(0,v.jsxs)("select",{value:p,onChange:S=>h(S.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(S=>(0,v.jsx)("option",{value:S+"d",children:t("\u8FC7\u53BB "+S+" \u5929","Last "+S+" days")},S))]})]})]}),(0,v.jsxs)("details",{children:[(0,v.jsxs)(Fe,{children:[t("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",C.length]}),!C.length&&(0,v.jsx)("p",{className:"kp-muted",children:t("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:C.map(S=>(0,v.jsxs)("li",{children:[(0,v.jsx)("button",{onClick:()=>{let x=Qt(S.query);n(x.text),o(x.author),s(x.type),h(x.since),k(S.scope??""),w(S.readFilter??"all"),S.mode&&z(S.mode)},children:S.name}),(0,v.jsx)("button",{title:t("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":t("\u5220\u9664\u89C6\u56FE ","Delete view ")+S.name,onClick:async()=>{try{let x=await oe("views.remove",{id:S.id});F(Yt(x.views)),Ae("view/"+S.id,{})}catch(x){M(se(x,t))}},children:(0,v.jsx)(V,{name:"trash",size:14})})]},S.id))}),(0,v.jsxs)("label",{children:[t("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,v.jsxs)("span",{className:"kp-input-pair",children:[(0,v.jsx)("input",{value:T,placeholder:t("\u89C6\u56FE\u540D\u79F0","View name"),onChange:S=>q(S.target.value)}),(0,v.jsx)("button",{onClick:I,disabled:!T.trim(),children:t("\u4FDD\u5B58","Save")})]})]})]}),W&&(0,v.jsx)("p",{className:"kp-notice",children:W})]}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:()=>{n(""),o(""),s(""),h(""),z("topic"),k(""),w("all")},children:t("\u91CD\u7F6E","Reset")}),(0,v.jsx)("button",{className:"kp-primary",onClick:g,children:t("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var rt=require("react");function hn(r,t=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,t-r*864e5),to:t}}var Ar=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Bt(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(t=>!Ar.has(t)&&!/^v?\d+$/.test(t)))]}function Wn(r,t){let i=new Set(Bt([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=t.flatMap(Bt).filter(n=>i.has(n)),e=(r.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Bt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Bt(r.baseSubject)])].slice(0,7)}function $n(r,t,i,a,e,n){let{from:d,to:o}=hn(a,e),c=r.id.toLowerCase(),s=new Set([c,...(r.references||[]).map(k=>k.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),p=new Set(r.files||[]),h=new Set(Bt(r.baseSubject)),f=new Map;for(let k of t){let y=k.id.toLowerCase();if(!y||y===c||!Number.isFinite(k.date)||k.date<d||k.date>o)continue;let w=new Set(Bt(k.baseSubject+" "+(k.excerpt||""))),P=[...h].filter(q=>w.has(q)).length,z=n.filter(q=>w.has(q)),C=i.get(y);if(!C&&[...k.references||[],k.inReplyTo||"",k.id].some(q=>s.has(q.toLowerCase()))&&(C="thread"),!C&&r.seriesKey&&r.seriesKey===k.seriesKey&&(C="series"),!C&&k.files?.some(q=>p.has(q))&&(C="files"),!C&&h.size&&r.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(C="subject"),!C&&(P>=2||z.some(q=>/[_\d]/.test(q))&&(P||z.length>=2))&&(C="terms"),!C)continue;let F={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[C]+Math.min(P,8),T=f.get(y);(!T||T.score<F||T.score===F&&!T.source.mail.excerpt&&k.excerpt)&&f.set(y,{source:{mail:k,reason:C},score:F})}return[...f.values()].sort((k,y)=>y.score-k.score||y.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(y.source.mail.id)).map(k=>k.source)}var ye=require("react");function Er(r){let t=r.trim();if(/^https?:\/\//i.test(t)||/^mailto:/i.test(t))return t}function It(r,t=""){let i=[],a=r,e=0,n=d=>{d!==""&&i.push(d)};for(;a.length>0;){let d=/`([^`]+)`/.exec(a),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),c=/\*\*([^*]+)\*\*/.exec(a),s=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),p=[];if(d&&p.push({start:d.index,len:d[0].length,type:"code",match:d}),o&&p.push({start:o.index,len:o[0].length,type:"link",match:o}),c&&p.push({start:c.index,len:c[0].length,type:"bold",match:c}),s){let k=s[0].startsWith("*")?s.index:s.index+1,y=s[0].replace(/^[^*]/,"");p.push({start:k,len:y.length,type:"italic",match:{...s,0:y}})}if(p.length===0){n(a);break}p.sort((k,y)=>k.start-y.start||k.len-y.len);let h=p[0];n(a.slice(0,h.start));let f=`${t}-${e++}`;if(h.type==="code")i.push((0,ye.createElement)("code",{key:f},h.match[1]));else if(h.type==="link"){let k=Er(h.match[2]);k!==void 0?i.push((0,ye.createElement)("a",{key:f,href:k,target:"_blank",rel:"noopener noreferrer nofollow"},...It(h.match[1],f))):i.push(h.match[1])}else h.type==="bold"?i.push((0,ye.createElement)("strong",{key:f},...It(h.match[1],f))):h.type==="italic"&&i.push((0,ye.createElement)("em",{key:f},...It(h.match[1],f)));a=a.slice(h.start+h.len)}return i}function gn(r){let t=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,e=0;for(;a<t.length;){let n=t[a];if(n.trim()===""){a+=1;continue}let d=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(n.trim());if(d!==null){let p=[];for(a+=1;a<t.length&&!/^```\s*$/.test(t[a].trim());)p.push(t[a]),a+=1;a<t.length&&(a+=1),i.push((0,ye.createElement)("pre",{key:`code-${e++}`},(0,ye.createElement)("code",{className:d[1]?`language-${d[1]}`:void 0},p.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(n);if(o!==null){i.push((0,ye.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...It(o[2],`h${e}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(n)){i.push((0,ye.createElement)("hr",{key:`hr-${e++}`})),a+=1;continue}if(/^>\s?/.test(n)){let p=[];for(;a<t.length&&/^>\s?/.test(t[a]);)p.push(t[a].replace(/^>\s?/,"")),a+=1;i.push((0,ye.createElement)("blockquote",{key:`q-${e++}`},...gn(p.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(n)){let p=/^\s*\d+[.)]\s+/.test(n),h=[];for(;a<t.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);){let f=t[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${e++}`,y=[];for(a+=1;a<t.length&&/^\s{2,}/.test(t[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);)y.push(t[a].replace(/^\s{2,}/,"")),a+=1;h.push((0,ye.createElement)("li",{key:k},...It(f,k),...y.length>0?[(0,ye.createElement)(ye.Fragment,{key:`${k}-n`},...gn(y.join(`
`)))]:[]))}i.push((0,ye.createElement)(p?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(n)&&a+1<t.length&&/^\s*\|[\s:|-]+\|\s*$/.test(t[a+1])){let p=n.trim().replace(/^\||\|$/g,"").split("|").map(f=>f.trim());a+=2;let h=[];for(;a<t.length&&/^\s*\|.*\|\s*$/.test(t[a]);){let f=t[a].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());h.push((0,ye.createElement)("tr",{key:`tr-${e++}`},...f.map((k,y)=>(0,ye.createElement)("td",{key:y},...It(k,`td-${e}-${y}`))))),a+=1}i.push((0,ye.createElement)("table",{key:`table-${e++}`},(0,ye.createElement)("thead",null,(0,ye.createElement)("tr",null,...p.map((f,k)=>(0,ye.createElement)("th",{key:k},...It(f,`th-${k}`))))),(0,ye.createElement)("tbody",null,...h)));continue}let c=[];for(;a<t.length&&t[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(t[a]);)c.push(t[a]),a+=1;c.length||c.push(t[a++]);let s=`p-${e++}`;i.push((0,ye.createElement)("p",{key:s},...It(c.join(`
`),s)))}return i}function ln({text:r,className:t=""}){return r?(0,ye.createElement)("div",{className:`lr-md ${t}`.trim()},...gn(r)):null}var we=require("react/jsx-runtime"),Vn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function _n({data:r,lists:t,language:i,locale:a,budget:e,t:n,open:d}){let[o,c]=(0,rt.useState)(()=>String(Je("timeline-days",7))),[s,p]=(0,rt.useState)(!1),[h,f]=(0,rt.useState)(""),[k,y]=(0,rt.useState)(""),[w,P]=(0,rt.useState)([]),[z,C]=(0,rt.useState)(0),[F,T]=(0,rt.useState)([]),[q,W]=(0,rt.useState)(""),[M,l]=(0,rt.useState)(""),g=(0,rt.useRef)();(0,rt.useEffect)(()=>()=>g.current?.abort(),[]);let I=Number(o),S=Number.isSafeInteger(I)&&I>=1;async function x(){if(!S||g.current)return;let A=new AbortController;g.current=A;let J=Date.now(),N=hn(I,J),m=r.mail??r.summary,R=[...new Set([m.list,...t].filter(Boolean))],G=new Map,ee=[];function et(De,Oe){for(let Ee of De)G.set(Ee.id.toLowerCase(),Oe),ee.push(Ee)}function Re(De){A.signal.aborted||P(Oe=>[...Oe,De])}function Ie(){A.signal.throwIfAborted()}async function Ue(De,Oe){let Ee="";if(await Ft(De,{onDelta:at=>{A.signal.aborted||Oe(at)},onError:at=>{Ee=at.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},A.signal),Ie(),Ee)throw Error(Ee)}Ae("timeline-days",I),p(!0),f(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),W(""),T([]),C(0),P([]),y(""),l(Mt(N.from,a)+" \u2014 "+Mt(N.to,a));try{et(r.thread?.flat.map(H=>H.summary)??[],"thread"),et(r.seriesParts??[],"series");for(let H of r.revisions?.items??[])G.set(H.id.toLowerCase(),"revision"),ee.push({...m,id:H.id,date:H.date,subject:H.subject,baseSubject:H.subject,fromName:H.author,excerpt:void 0,files:void 0});let De="";try{await Ue({mailId:m.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},H=>{De+=H})}catch{Ie(),Re(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let Oe=[];try{let H=JSON.parse(De.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(H)&&(Oe=H.filter(Z=>typeof Z=="string"))}catch{}let Ee=Wn(m,Oe),at="since:"+new Date(N.from).toISOString().slice(0,10),dt=Ee.map(H=>"subject:"+H),kt=[...dt,...(m.files||[]).slice(0,3).map(H=>'path:"'+H.replace(/["()]/g," ")+'"')],bt=H=>H.map(Z=>"("+at+" "+Z+")").join(" OR ");if(f(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),kt.length)try{let H;for(let Z=0;Z<3;Z++){let ue=await oe("list.query",{mode:"mail",limit:200,query:bt(kt),cursor:H,includeNew:!0,loadOlder:!1},A.signal);Ie();for(let de of ue.items)de.kind==="mail"&&ee.push(de.summary);if(ue.items.length<200||!ue.nextCursor||H===ue.nextCursor)break;H=ue.nextCursor}}catch(H){Ie(),Re(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+se(H,n))}try{let H=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await oe("thread.load",{id:m.id,fetchRemote:!0},A.signal);Ie(),et(H.thread?.flat.map(Z=>Z.summary)??[],"thread"),H.error&&Re(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+H.error)}catch(H){Ie(),Re(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+se(H,n))}if(dt.length)for(let H of R){f(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+H+"\u2026");try{let Z=0;for(let ue=0;ue<2;ue++){let de=await oe("search.remote",{lists:[H],query:bt(dt),limit:100,offset:Z},A.signal);if(Ie(),ee.push(...de.items.map(We=>We.summary)),de.error){Re(H+" \xB7 "+de.error);break}if(de.nextOffset===void 0||de.nextOffset<=Z)break;ue===1&&Re(H+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),Z=de.nextOffset}}catch(Z){Ie(),Re(H+" \xB7 "+se(Z,n))}}Ie();let Le=$n(m,ee,G,I,J,Ee);C(Le.length);for(let H of Le.filter(Z=>!Z.mail.excerpt?.trim()).slice(0,4))try{let Z=await lt({id:H.mail.id,fetch:!0},A.signal);if(Ie(),Z.mail){let ue=Z.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(de=>!/^>|^Signed-off-by:|^-- $/.test(de)).join(" ").trim();H.mail={...H.mail,excerpt:ue.slice(0,350)}}}catch{Ie()}let ze=Math.min(19e3,Math.floor((e||24e3)*.24)),ce=0,pe=[],ge=H=>JSON.stringify({date:new Date(H.mail.date).toISOString(),id:H.mail.id,from:H.mail.fromName,subject:H.mail.subject,relation:H.reason,excerpt:(H.mail.excerpt||"").slice(0,350)});for(let H of Le){let Z=ge(H).length+1;if(!(Z+ce>ze)&&(pe.push(H),ce+=Z,pe.length===16))break}if(pe.sort((H,Z)=>H.mail.date-Z.mail.date||H.mail.id.localeCompare(Z.mail.id)),T(pe),!pe.length){f(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}f(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await Ue({mailId:m.id,action:"custom",scope:"selection",language:i,selectionText:pe.map(ge).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(N.from).toISOString()+" to "+new Date(J).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},H=>W(Z=>Z+H)),f("")}catch(De){A.signal.aborted||(y(se(De,n)),f(""))}finally{g.current===A&&(g.current=void 0,A.signal.aborted||p(!1))}}function j(){g.current?.abort(),g.current=void 0,p(!1),f(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,we.jsxs)("section",{className:"kp-timeline",children:[(0,we.jsxs)("form",{className:"kp-tools",onSubmit:A=>{A.preventDefault(),x()},children:[(0,we.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,we.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:A=>c(A.target.value)})," ",n("\u5929","days")]}),(0,we.jsxs)("button",{type:"submit",disabled:s||!S,children:[(0,we.jsx)(V,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,we.jsx)("button",{type:"button",onClick:j,children:n("\u505C\u6B62","Stop")})]}),(0,we.jsx)("small",{children:M||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,we.jsx)("p",{role:"status",children:h}),k&&(0,we.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!w.length&&(0,we.jsxs)("details",{children:[(0,we.jsxs)(Fe,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",w.length,")"]}),w.map((A,J)=>(0,we.jsx)("p",{children:A},J))]}),q&&(0,we.jsx)("div",{onClick:A=>{let J=A.target.closest("a");if(!J)return;let N=new URL(J.href);if(N.hostname!=="lore.kernel.org")return;let m="";try{m=decodeURIComponent(N.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let R=F.find(G=>G.mail.id===m);R&&(A.preventDefault(),d(m,R.mail.subject))},children:(0,we.jsx)(ln,{text:q})}),!!F.length&&(0,we.jsxs)("div",{className:"kp-related",children:[(0,we.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",F.length," / ",z]}),F.map(({mail:A,reason:J})=>(0,we.jsxs)("button",{onClick:()=>d(A.id,A.baseSubject),children:[(0,we.jsx)("time",{children:Mt(A.date,a)}),(0,we.jsx)("span",{children:A.baseSubject}),(0,we.jsx)("small",{children:n(Vn[J][0],Vn[J][1])})]},A.id))]})]})}var le=require("react");function Dt(r){let t=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?t.split(/^(?:diff --git |--- a\/)/m)[0]:t).split(`
`),e=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let d=a[n];if(/^--\s*$/.test(d)){e.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(d)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(d)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(d.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(d)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(d)&&(o="code");let c=n++;for(;n<a.length&&a[n].trim();){let s=a[n];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;n++}e.push({kind:o,text:a.slice(c,n).join(`
`)})}return e}var ct=require("react");var jr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Hr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),qr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function kn(r,t=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||t&&i.startsWith("mailto:"))}function Kn(r,t){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),d=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(n.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let p=c,h=p.tagName.toLowerCase();if(Hr.has(h))return;if(h==="img"){a+=1;let y=p.getAttribute("src")??"",w=p.getAttribute("alt")??"",P=/^https?:\/\//i.test(y.trim());if(!t.allowRemoteImages||!kn(y,!1)||!P){i+=1;let C=n.createElement("span");C.setAttribute("class","lr-img-blocked"),C.textContent=t.blockedLabel(w),s.appendChild(C);return}let z=n.createElement("img");z.setAttribute("src",y.trim()),z.setAttribute("alt",w.slice(0,200)),z.setAttribute("loading","lazy"),z.setAttribute("referrerpolicy","no-referrer"),s.appendChild(z);return}if(!jr.has(h)){for(let y of Array.from(p.childNodes))d(y,s);return}let f=n.createElement(h),k=qr[h];if(k!==void 0)for(let y of Array.from(p.attributes)){let w=y.name.toLowerCase();if(!w.startsWith("on")&&k.has(w)){if(w==="href"||w==="src"){h==="a"&&kn(y.value,!0)&&f.setAttribute("href",y.value.trim()),h==="img"&&kn(y.value,!1)&&f.setAttribute("src",y.value.trim());continue}if(w==="colspan"||w==="rowspan"||w==="span"||w==="start"){let P=Number(y.value);Number.isFinite(P)&&P>=1&&P<=100&&f.setAttribute(w,String(Math.floor(P)));continue}f.setAttribute(w,y.value.slice(0,500))}}h==="a"&&f.getAttribute("href")!==void 0&&(f.setAttribute("target","_blank"),f.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(p.childNodes))d(y,f);s.appendChild(f)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))d(c,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var O=require("react/jsx-runtime");function Gt(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((t,i)=>{if(!/^https?:\/\//.test(t))return t;let a=t.replace(/[.,;]+$/,"");return(0,O.jsxs)("span",{children:[(0,O.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),t.slice(a.length)]},i)})}function Fr({text:r}){let t=new Map,i,a;return(0,O.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,n)=>{let d=e.match(/^(?:> ?)+/)?.[0]||"",o=d.split(">").length-1,c=e.slice(d.length);for(let f of t.keys())f>o&&t.delete(f);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(c)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(a=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],p=t.get(o);p&&c.trim().startsWith(p)?t.delete(o):!p&&s&&t.set(o,s);let h=!!(p||s)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,O.jsxs)(ct.Fragment,{children:[n>0&&`
`,d,h?(0,O.jsx)("span",{translate:"no",children:Gt(c)}):c.split(/(`[^`]+`)/).map((f,k)=>f.startsWith("`")?(0,O.jsx)("code",{children:f},k):(0,O.jsx)(ct.Fragment,{children:Gt(f)},k))]},n)})})}function Un({mail:r,images:t,t:i,matches:a}){let e=(0,ct.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?Kn(r.bodyHtml,{allowRemoteImages:t,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,t,i]);return e?(0,O.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,O.jsx)("div",{className:"kp-prose",children:Dt(r).map((n,d)=>{let o=Gt(n.text);return n.kind==="quote"||n.kind==="signature"?(0,O.jsxs)("details",{"data-paragraph":d,className:"kp-fold",children:[(0,O.jsx)(Fe,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,O.jsx)("div",{className:"kp-review-slot","data-slot":d,translate:"no",children:a?.map((c,s)=>c.index===d&&(0,O.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,O.jsx)(V,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),n.kind==="quote"?(0,O.jsx)(Fr,{text:n.text}):(0,O.jsx)("pre",{children:o})]},d):n.kind==="code"?(0,O.jsx)("pre",{"data-paragraph":d,children:o},d):n.kind==="list"?(0,O.jsx)("ul",{"data-paragraph":d,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,O.jsx)("li",{children:Gt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},d):n.kind==="changelog"?(0,O.jsx)("blockquote",{"data-paragraph":d,"data-change-note":!0,children:o},d):(0,O.jsx)("p",{"data-paragraph":d,children:Gt(n.text.replace(/\n/g," "))},d)})})}function Qn({mail:r,parts:t,select:i,showFile:a,t:e}){let[n,d]=(0,ct.useState)(!1),[o,c]=(0,ct.useState)(!1),[s,p]=(0,ct.useState)(),[h,f]=(0,ct.useState)(!1),[k,y]=(0,ct.useState)(""),w=t.findIndex(l=>l.id===r.id),P=r.patch.files,z=Math.max(1,...P.map(l=>l.additions+l.deletions));(0,ct.useEffect)(()=>{if(t.length<=1)return;let l=new AbortController;return f(!0),y(""),oe("series.review",{id:r.id},l.signal).then(g=>{l.signal.aborted||p(g)}).catch(g=>{l.signal.aborted||y(se(g,e))}).finally(()=>{l.signal.aborted||f(!1)}),()=>l.abort()},[r.id,t.length,e]);async function C(){f(!0),y("");try{p(await oe("series.review",{id:r.id,fetch:!0}))}catch(l){y(se(l,e))}finally{f(!1)}}let F=new Map((s?.parts??[]).map(l=>[l.id,l])),T=t.filter(l=>!l.isCover),q=T.length>0?T:t,W=l=>q.filter(g=>(F.get(g.id)?.[l].length??0)>0).length,M=l=>{let g=F.get(l);return g===void 0?"":[g.reviewedBy.length>0?`Reviewed-by: ${g.reviewedBy.join(", ")}`:"",g.ackedBy.length>0?`Acked-by: ${g.ackedBy.join(", ")}`:"",g.testedBy.length>0?`Tested-by: ${g.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,O.jsxs)(O.Fragment,{children:[t.length>1&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Fe,{children:[(0,O.jsx)(V,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,O.jsx)("small",{children:t.length})]}),(0,O.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,w+1)," / ",t.length,(0,O.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([l,g])=>{let I=t[w+Number(l)];return(0,O.jsx)("button",{disabled:!I,onClick:()=>i(I),children:g},l)})]}),(0,O.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",W("reviewedBy"),"/",q.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",W("ackedBy"),"/",q.length]}),(0,O.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",W("testedBy"),"/",q.length]}),s.missing>0&&(0,O.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{C()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,O.jsx)("span",{role:"alert",children:k})]}):h?(0,O.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,O.jsx)("span",{role:"alert",children:k}):null}),t.map((l,g)=>(0,O.jsx)(wt,{open:n||t.length<=5||g===0||Math.abs(g-Math.max(w,1))<=1,children:(0,O.jsxs)("button",{disabled:l.id===r.id,onClick:()=>i(l),children:[(0,O.jsx)("code",{children:l.isCover?"00":String(l.patchIndex??"\u2013").padStart(2,"0")}),(0,O.jsx)("span",{children:l.baseSubject}),F.get(l.id)&&(0,O.jsxs)("span",{className:"kp-review-tags",title:M(l.id),children:[(F.get(l.id)?.reviewedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"reviewed",children:["R",F.get(l.id).reviewedBy.length]}),(F.get(l.id)?.ackedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"acked",children:["A",F.get(l.id).ackedBy.length]}),(F.get(l.id)?.testedBy.length??0)>0&&(0,O.jsxs)("span",{"data-kind":"tested",children:["T",F.get(l.id).testedBy.length]})]}),(0,O.jsx)(V,{name:"right",size:12})]})},l.id)),t.length>5&&(0,O.jsx)(Vt,{expanded:n,onClick:()=>d(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),P.length>0&&(0,O.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,O.jsxs)(Fe,{children:[(0,O.jsx)(V,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,O.jsxs)("small",{children:[P.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),P.map((l,g)=>(0,O.jsx)(wt,{open:o||g<5,children:(0,O.jsxs)("button",{onClick:()=>a(l.path),children:[(0,O.jsx)("span",{className:"kp-path",children:l.path}),(0,O.jsxs)("small",{className:"kp-plus",children:["+",l.additions]}),(0,O.jsxs)("small",{className:"kp-minus",children:["\u2212",l.deletions]}),(0,O.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,O.jsx)("i",{style:{width:100*l.additions/z+"%"}}),(0,O.jsx)("b",{style:{width:100*l.deletions/z+"%"}})]})]})},l.path)),P.length>5&&(0,O.jsx)(Vt,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var Ke=require("react");var Zt=class{diff(t,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let n=this.castInput(t,a),d=this.castInput(i,a),o=this.removeEmpty(this.tokenize(n,a)),c=this.removeEmpty(this.tokenize(d,a));return this.diffWithOptionsObj(o,c,a,e)}diffWithOptionsObj(t,i,a,e){var n;let d=C=>{if(C=this.postProcess(C,a),e){setTimeout(function(){e(C)},0);return}else return C},o=i.length,c=t.length,s=1,p=o+c;a.maxEditLength!=null&&(p=Math.min(p,a.maxEditLength));let h=(n=a.timeout)!==null&&n!==void 0?n:1/0,f=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(k[0],i,t,0,a);if(k[0].oldPos+1>=c&&y+1>=o)return d(this.buildValues(k[0].lastComponent,i,t));let w=-1/0,P=1/0,z=()=>{for(let C=Math.max(w,-s);C<=Math.min(P,s);C+=2){let F,T=k[C-1],q=k[C+1];T&&(k[C-1]=void 0);let W=!1;if(q){let l=q.oldPos-C;W=q&&0<=l&&l<o}let M=T&&T.oldPos+1<c;if(!W&&!M){k[C]=void 0;continue}if(!M||W&&T.oldPos<q.oldPos?F=this.addToPath(q,!0,!1,0,a):F=this.addToPath(T,!1,!0,1,a),y=this.extractCommon(F,i,t,C,a),F.oldPos+1>=c&&y+1>=o)return d(this.buildValues(F.lastComponent,i,t))||!0;k[C]=F,F.oldPos+1>=c&&(P=Math.min(P,C-1)),y+1>=o&&(w=Math.max(w,C+1))}s++};if(e)(function C(){setTimeout(function(){if(s>p||Date.now()>f)return e(void 0);z()||C()},0)})();else for(;s<=p&&Date.now()<=f;){let C=z();if(C)return C}}addToPath(t,i,a,e,n){let d=t.lastComponent;return d&&!n.oneChangePerToken&&d.added===i&&d.removed===a?{oldPos:t.oldPos+e,lastComponent:{count:d.count+1,added:i,removed:a,previousComponent:d.previousComponent}}:{oldPos:t.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:d}}}extractCommon(t,i,a,e,n){let d=i.length,o=a.length,c=t.oldPos,s=c-e,p=0;for(;s+1<d&&c+1<o&&this.equals(a[c+1],i[s+1],n);)s++,c++,p++,n.oneChangePerToken&&(t.lastComponent={count:1,previousComponent:t.lastComponent,added:!1,removed:!1});return p&&!n.oneChangePerToken&&(t.lastComponent={count:p,previousComponent:t.lastComponent,added:!1,removed:!1}),t.oldPos=c,s}equals(t,i,a){return a.comparator?a.comparator(t,i):t===i||!!a.ignoreCase&&t.toLowerCase()===i.toLowerCase()}removeEmpty(t){let i=[];for(let a=0;a<t.length;a++)t[a]&&i.push(t[a]);return i}castInput(t,i){return t}tokenize(t,i){return Array.from(t)}join(t){return t.join("")}postProcess(t,i){return t}get useLongestToken(){return!1}buildValues(t,i,a){let e=[],n;for(;t;)e.push(t),n=t.previousComponent,delete t.previousComponent,t=n;e.reverse();let d=e.length,o=0,c=0,s=0;for(;o<d;o++){let p=e[o];if(p.removed)p.value=this.join(a.slice(s,s+p.count)),s+=p.count;else{if(!p.added&&this.useLongestToken){let h=i.slice(c,c+p.count);h=h.map(function(f,k){let y=a[s+k];return y.length>f.length?y:f}),p.value=this.join(h)}else p.value=this.join(i.slice(c,c+p.count));c+=p.count,p.added||(s+=p.count)}}return e}};var bn=class extends Zt{constructor(){super(...arguments),this.tokenize=Br}equals(t,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!t.includes(`
`))&&(t=t.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(t.endsWith(`
`)&&(t=t.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(t,i,a)}},Yn=new bn;function vn(r,t,i){return Yn.diff(r,t,i)}function Br(r,t){t.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let n=a[e];e%2&&!t.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}var X=require("react/jsx-runtime");async function Gn(r,t,i){let a=await lt({id:r,fetch:!0},t);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,n=p=>new Map(p.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),d=n(a.seriesParts||[]);(e>1||a.summary.isCover)&&d.size<e&&(await oe("thread.load",{id:r,fetchRemote:!0},t),a=await lt({id:r,fetch:!1},t),d=n(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[r]:Array.from({length:e},(p,h)=>d.get(h+1)?.id),c=o.flatMap((p,h)=>p?[]:[h+1]);if(c.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let p of o){let h=p===r?a.mail:(await lt({id:p,fetch:!0},t)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+p);for(let f of h.patch.files){if(f.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+f.path);let k=[...f.headerLines,...f.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(w=>w.type+w.text)])];s.set(f.path,(s.get(f.path)||"")+k.join(`
`)+`
`)}}return s}function Or(r){let t=[];for(let i of r){let a=t[t.length-1];if(a&&(a.added||a.removed)&&(i.added||i.removed)){if(a.added&&i.added){a.value+=i.value;continue}if(a.removed&&i.removed){a.value+=i.value;continue}}t.push({...i})}return t}function Zn({compareFrom:r,mail:t,items:i,t:a,select:e,original:n}){let d=i.filter(x=>x.id!==t.id&&x.version!==t.patchVersion).sort((x,j)=>(j.version??0)-(x.version??0)),[o,c]=(0,Ke.useState)(r||d[0]?.id||""),[s,p]=(0,Ke.useState)(),[h,f]=(0,Ke.useState)(!1),[k,y]=(0,Ke.useState)(""),[w,P]=(0,Ke.useState)(""),[z,C]=(0,Ke.useState)("changes"),F=(0,Ke.useRef)();(0,Ke.useEffect)(()=>()=>F.current?.abort(),[]),(0,Ke.useEffect)(()=>{r&&d.some(x=>x.id===r)&&T()},[r]);async function T(){let x=new AbortController;F.current=x,f(!0),p(void 0),y("");try{let j=await Gn(o,x.signal,a),A=await Gn(t.id,x.signal,a);x.signal.aborted||(p([j,A]),P([...new Set([...j.keys(),...A.keys()])].find(J=>j.get(J)!==A.get(J))||""))}catch(j){x.signal.aborted||y(se(j,a))}finally{x.signal.aborted||f(!1)}}let q=(0,Ke.useMemo)(()=>s&&w?vn(s[0].get(w)||"",s[1].get(w)||"",{timeout:350}):void 0,[s,w]),W=(0,Ke.useMemo)(()=>q?z==="changes"?Or(q):q:void 0,[q,z]),M=(0,Ke.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(x=>s[0].get(x)!==s[1].get(x)):[],[s]),l=W?.reduce((x,j)=>x+(j.added?j.value.split(`
`).filter(Boolean).length:0),0)??0,g=W?.reduce((x,j)=>x+(j.removed?j.value.split(`
`).filter(Boolean).length:0),0)??0,I=Dt(t).filter(x=>x.kind==="changelog"),S=x=>s?s[0].has(x)?s[1].has(x)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,X.jsxs)("section",{className:"kp-document",children:[(0,X.jsx)("div",{className:"kp-section-head",children:(0,X.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),I.length>0?(0,X.jsxs)("div",{className:"kp-rev-note",children:[(0,X.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),I.map((x,j)=>(0,X.jsx)("pre",{children:x.text},j)),(0,X.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,X.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,X.jsx)("div",{className:"kp-related",children:i.map(x=>(0,X.jsxs)("button",{disabled:x.id===t.id,"aria-current":x.id===t.id,onClick:()=>e(x.id,x.subject),children:[(0,X.jsxs)("code",{children:["v",x.version??"?"]}),(0,X.jsx)("span",{children:x.subject}),x.id===t.id&&(0,X.jsx)("small",{children:a("\u5F53\u524D","Current")})]},x.id))}),d.length?(0,X.jsxs)("div",{className:"kp-rev-compare",children:[(0,X.jsxs)("div",{className:"kp-tools",children:[(0,X.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:o,onChange:x=>{p(void 0),y(""),c(x.target.value)},children:d.map(x=>(0,X.jsxs)("option",{value:x.id,children:["v",x.version," \u2192 v",t.patchVersion??"?"]},x.id))}),(0,X.jsx)("button",{className:"kp-primary",disabled:h,onClick:T,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),s&&w&&(0,X.jsxs)("div",{className:"kp-rev-summary",children:[(0,X.jsxs)("span",{children:[(0,X.jsx)("b",{children:M.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,X.jsxs)("span",{className:"kp-plus",children:["+",l]}),(0,X.jsxs)("span",{className:"kp-minus",children:["-",g]}),(0,X.jsx)("span",{className:"kp-flex"}),(0,X.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,X.jsx)("button",{type:"button","aria-pressed":z==="changes",onClick:()=>C("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,X.jsx)("button",{type:"button","aria-pressed":z==="full",onClick:()=>C("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,X.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,X.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(w?(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("div",{className:"kp-rev-files",children:[(0,X.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",M.length]}),M.map(x=>{let j=S(x);return(0,X.jsxs)("button",{type:"button","aria-pressed":w===x,title:j?x+" \xB7 "+j:x,onClick:()=>P(x),children:[x,j&&(0,X.jsx)("small",{children:j})]},x)})]}),W?(0,X.jsx)("pre",{className:"kp-rev-code","data-view":z,children:W.map((x,j)=>{if(z==="full")return(0,X.jsx)("span",{"data-side":x.added?"new":x.removed?"old":"both",children:x.value},j);if(!x.added&&!x.removed){let A=x.value.split(`
`);return(0,X.jsx)("span",{className:"kp-rev-unchanged","data-side":"both",children:A.length<=5?x.value:(0,X.jsxs)("details",{children:[(0,X.jsx)("summary",{children:a(`\u5C55\u5F00 ${A.length-1} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${A.length-1} unchanged lines`)}),x.value]})},j)}return(0,X.jsx)("span",{"data-side":x.added?"new":"old",children:x.value},j)})}):(0,X.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,X.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Xe=require("react");function yn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*cn(r,t,{language:i,budget:a,t:e},n){let d=yn(a),o=!1;for(let c=0;c<r.length&&!n.aborted;){let s=[],p=0;for(let w=c;w<r.length;w++){let P="[[P"+(s.length+1)+`]]
`+r[w];if(s.length&&(o||p+P.length+2>d))break;s.push(P),p+=P.length+2}let h="",f="";if(await Ft({mailId:t,action:"translate",scope:"selection",language:i,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:w=>{h+=w},onError:w=>{f=w.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(f)throw Error(f);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=k.map(w=>w[2].trim());if(k.length!==s.length||k.some((w,P)=>Number(w[1])!==P+1)||y.some(w=>!w)){if(s.length>1){o=!0;continue}let w=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!w)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[w]}yield{offset:c,values:y},c+=y.length}}var Pt=require("react");function Jn(r){return r.split(`
`).some(t=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(t))}function Xn(r,t){let i=[],a,e,n=[];function d(){let o=n;if(n=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of t)if(!(a&&a!==s.path&&a!==s.oldPath&&a!==s.newPath)){for(let p of s.hunks)if(!(e!==void 0&&p.newStart!==e))for(let h=0;h+o.length<=p.lines.length;h++){if(!o.every((y,w)=>{let P=p.lines[h+w];return y===P.type+P.text||!/^[+-]/.test(y)&&y===P.text}))continue;if(c)return;let f=p.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],k=f.type==="-"?f.oldNo:f.newNo;k!==void 0&&(c={path:s.path,line:k,side:f.type==="-"?"old":"new"})}}c&&i.push(c)}for(let o of r.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){d();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),p=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||p||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(d(),s&&(a=s[1],e=void 0),p&&(e=Number(p[1])),c.startsWith("+++ b/")&&(a=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?n.push(c):d()}return d(),i}function er(r,t){let i=(0,Pt.useMemo)(()=>{let d=[];for(let[o,c]of Dt(r).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let p=s.match(/^(?:> ?)+/)?.[0]??"",h=p.split(">").length-1,f=d.at(-1),k="> "+s.slice(p.length);f?.index===o&&f.depth===h?f.lines.push(k):d.push({index:o,depth:h,lines:[k]})}return d.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>Jn(o.text))},[r]),a=(0,Pt.useRef)(new Map),[e,n]=(0,Pt.useState)();return(0,Pt.useEffect)(()=>{if(!t||!i.length||e?.source===r)return;let d=new AbortController;async function o(){let c=[],s=new Set([r.id.toLowerCase()]),p=r,h=Math.max(...i.map(f=>f.depth));for(let f=1;f<=h;f++){let k=p.inReplyTo||p.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let y=k.toLowerCase();s.add(y);let w=a.current.get(y)??(await lt({id:k,fetch:!0},d.signal)).mail;if(d.signal.aborted)return;if(!w||w.id.toLowerCase()!==y)break;if(a.current.set(y,w),w.isPatch&&!w.patch.truncated)for(let P of i.filter(z=>z.depth===f))for(let z of Xn(P.text,w.patch.files))c.push({index:P.index,location:z,mail:w});p=w}d.signal.aborted||n({source:r,matches:c})}return o().catch(()=>{}),()=>d.abort()},[r,i,t,e]),e?.source===r?e.matches:Wr}var Wr=[];var Te=require("react/jsx-runtime");function $r(r,t,i){t.replaceChildren(...Array.from(r.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let n=a.currentNode,d=n.data;if(!(!d.trim()||!/\p{L}/u.test(d)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(d)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<d.length;){let c=Math.min(o+i-24,d.length);if(c<d.length){let s=d.lastIndexOf(" ",c);s>o+i/3&&(c=s+1)}d.slice(o,c).trim()&&e.push({node:n,original:d,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function tr({mail:r,language:t,budget:i,visible:a,images:e,t:n,inspect:d},o){let c=(0,Xe.useRef)(null),s=(0,Xe.useRef)(null),p=(0,Xe.useRef)(),[h,f]=(0,Xe.useState)(0),[k,y]=(0,Xe.useState)(""),[w,P]=(0,Xe.useState)(0),z=yn(i);(0,Xe.useLayoutEffect)(()=>{p.current=void 0,f(0),y("")},[r,t,e,z]),(0,Xe.useLayoutEffect)(()=>{if(o&&!p.current&&c.current&&s.current&&(p.current=$r(c.current,s.current,z),f(p.current.passages.length)),!p.current)return;let W=(o?c:s).current?.querySelectorAll("details"),M=(o?s:c).current?.querySelectorAll("details");W?.forEach((l,g)=>{M?.[g]&&(M[g].open=l.open)})},[r,e,t,z,o]),(0,Xe.useEffect)(()=>{if(!o||!a||!p.current)return;let W=p.current,M=new AbortController;async function l(){let g=W.passages.slice(W.cursor).map(I=>I.original.slice(I.start,I.end));for await(let{values:I}of cn(g,r.id,{language:t,budget:i,t:n},M.signal)){if(M.signal.aborted)return;let S=new Set;I.forEach((x,j)=>{let A=W.passages[W.cursor+j],J=A.original.slice(A.start,A.end);A.translation=J.replace(/^(\s*)[\s\S]*?(\s*)$/,(N,m,R)=>m+x+R),S.add(A.node)});for(let x of S){let j=W.passages.filter(m=>m.node===x),A=0,J="",N=j[0].original;for(let m of j)J+=N.slice(A,m.start)+(m.translation??N.slice(m.start,m.end)),A=m.end;x.data=J+N.slice(A)}W.cursor+=I.length,f(W.passages.length-W.cursor)}}return l().catch(g=>{M.signal.aborted||y(se(g,n))}),()=>M.abort()},[o,a,r,e,t,i,w,n]);let C=er(r,a);(0,Xe.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let W of s.current.querySelectorAll(".kp-review-slot")){let M=c.current.querySelector(`[data-slot="${W.dataset.slot}"]`);M&&W.replaceChildren(...Array.from(M.childNodes,l=>l.cloneNode(!0)))}},[C,o,r,e,t,z]);function F(W){let M=W.target.closest("button[data-review-index]"),l=M&&C[Number(M.dataset.reviewIndex)];M&&l&&d({mail:l.mail,location:l.location,origin:M})}let T=o&&!k&&h>0;return{content:(0,Te.jsxs)(Te.Fragment,{children:[o&&k&&(0,Te.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,Te.jsx)("button",{onClick:()=>{y(""),P(W=>W+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,Te.jsx)("div",{ref:c,hidden:o,onClick:F,children:(0,Te.jsx)(Un,{mail:r,images:e,t:n,matches:C})}),(0,Te.jsx)("div",{ref:s,hidden:!o,onClick:F})]}),running:T,readText:()=>(o?s:c).current?.innerText||""}}function nr(r){let{content:t,running:i}=tr(r,r.translated);return(0,Te.jsxs)(Te.Fragment,{children:[i&&(0,Te.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),t]})}function rr(r){let{mail:t,t:i,notify:a}=r,[e,n]=(0,Xe.useState)(!1),{content:d,running:o,readText:c}=tr(r,e);return(0,Te.jsxs)("article",{className:"kp-letter-card",children:[(0,Te.jsxs)("header",{className:"kp-section-head",children:[(0,Te.jsx)("h3",{children:t.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):t.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Te.jsx)("span",{className:"kp-flex"}),o&&(0,Te.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Te.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,Te.jsx)(V,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Te.jsx)(fe,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await xt(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),d]})}var Be=require("react");var ae=require("react/jsx-runtime");function Vr({id:r,...t}){let{t:i}=t,[a,e]=(0,Be.useState)(),[n,d]=(0,Be.useState)(""),[o,c]=(0,Be.useState)(0);return(0,Be.useEffect)(()=>{let s=new AbortController;return d(""),lt({id:r,fetch:!0},s.signal).then(p=>{s.signal.aborted||(e(p),d(p.error||""))}).catch(p=>{s.signal.aborted||d(se(p,i))}),()=>s.abort()},[r,o]),a?.mail?(0,ae.jsx)(nr,{mail:a.mail,images:!1,...t}):n?(0,ae.jsxs)("p",{role:"alert",children:[n,(0,ae.jsx)("button",{onClick:()=>c(s=>s+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,ae.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function ar({thread:r,id:t,locale:i,language:a,budget:e,visible:n,inspect:d,t:o,busy:c,error:s,load:p,open:h}){let[f,k]=(0,Be.useState)(!1),[y,w]=(0,Be.useState)(()=>new Map),[P,z]=(0,Be.useState)(""),[C,F]=(0,Be.useState)(new Set),[T,q]=(0,Be.useState)(),W=(0,Be.useRef)(new Map),M=(0,Be.useMemo)(()=>{let g=r?.flat??[],I=new Map(g.map(j=>[j.id,j])),S=new Map,x=new Set;return g.map(j=>{let A=j.parentId?I.get(j.parentId):void 0;A&&(C.has(A.id)||x.has(A.id))&&x.add(j.id);let J=A?(S.get(A.id)??0)+1:0;return S.set(j.id,J),{node:j,parent:A,level:J,visible:!x.has(j.id)}})},[r,C]),l=(0,Be.useMemo)(()=>{let g=M.filter(({node:I,visible:S})=>S&&I.id!==T).map(({node:I})=>I.excerpt||I.summary.baseSubject).filter(I=>I&&!y.has(I));return[...new Set(g)]},[M,T,y]);return(0,Be.useEffect)(()=>{if(!n||!f||P||!l.length)return;let g=new AbortController;async function I(){for await(let{values:S}of cn(l,t,{language:a,budget:e,t:o},g.signal)){if(g.signal.aborted)return;w(x=>{let j=new Map(x);return S.forEach((A,J)=>j.set(l[J],A)),j});return}}return I().catch(S=>{g.signal.aborted||z(se(S,o))}),()=>g.abort()},[n,f,l,t,a,e,o,P]),(0,ae.jsxs)("section",{className:"kp-discussion",children:[(0,ae.jsxs)("header",{className:"kp-section-head",children:[(0,ae.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,ae.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,ae.jsx)("span",{className:"kp-flex"}),f&&l.length>0&&!P&&(0,ae.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ae.jsxs)("button",{className:"kp-btn","aria-pressed":f,disabled:!M.length,onClick:()=>{z(""),k(!f)},children:[(0,ae.jsx)(V,{name:"translate",size:14}),f?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,ae.jsxs)("button",{className:"kp-btn",onClick:p,disabled:c,children:[(0,ae.jsx)(V,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),f&&P&&(0,ae.jsxs)("p",{className:"kp-notice",role:"alert",children:[P," ",(0,ae.jsx)("button",{onClick:()=>z(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,ae.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!M.length&&(0,ae.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),M.map(({node:g,parent:I,level:S,visible:x})=>{let j=g.excerpt||g.summary.baseSubject,A=T===g.id,J=I&&(I.summary.fromName||I.summary.fromEmail),N=g.summary.fromName||g.summary.fromEmail;return(0,ae.jsx)(wt,{open:x,children:(0,ae.jsxs)("article",{ref:m=>{m?W.current.set(g.id,m):W.current.delete(g.id)},tabIndex:-1,className:"kp-thread-card","data-current":g.id===t,style:{marginInlineStart:Math.min(S,4)*10},children:[(0,ae.jsxs)("header",{children:[(0,ae.jsx)("strong",{children:N}),(0,ae.jsx)("time",{children:Mt(g.summary.date,i)}),(0,ae.jsx)("span",{className:"kp-flex"}),g.children.length>0&&(0,ae.jsx)(fe,{icon:"right",expanded:!C.has(g.id),count:g.children.length,label:C.has(g.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>F(m=>{let R=new Set(m);return R.has(g.id)?R.delete(g.id):R.add(g.id),R})}),(0,ae.jsx)(fe,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(g.id)})]}),(0,ae.jsxs)("div",{className:"kp-reply-actions",children:[I&&(0,ae.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+J,onClick:()=>{let m=W.current.get(I.id);m?.focus({preventScroll:!0}),m?.scrollIntoView({block:"nearest"})},children:[(0,ae.jsx)(V,{name:"reply",size:12}),(0,ae.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),J]})]}),(0,ae.jsx)(Vt,{expanded:A,onClick:()=>q(A?void 0:g.id),children:A?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!A&&j&&(0,ae.jsx)("button",{className:"kp-reply-preview",onClick:m=>{m.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),q(g.id)},children:f&&y.get(j)||j}),(0,ae.jsx)(wt,{open:A,children:(0,ae.jsx)(Vr,{inspect:d,id:g.id,t:o,language:a,budget:e,translated:f,visible:n&&x&&A})})]})},g.id)})]})}var gt=require("react");var ft=require("react");var ut=require("react/jsx-runtime");function ir({choices:r,current:t,busy:i,t:a,send:e}){let[n,d]=(0,ft.useState)(""),[o,c]=(0,ft.useState)(!1),[s,p]=(0,ft.useState)(-1),h=JSON.stringify([t.scope,t.filePath]),[f,k]=(0,ft.useState)(),y=f?.context===h?f.task:t,w=(0,ft.useRef)(null),P=(0,ft.useRef)(null),z=(0,ft.useId)(),C=n.toLowerCase().trim(),F=r.filter(l=>l.label.toLowerCase().includes(C)).sort((l,g)=>+(g.scope===t.scope)-+(l.scope===t.scope)),T=o&&F.length>0,q=T&&s>=0&&s<F.length?s:-1;function W(l){k({task:l,context:h}),d(l.label),p(-1),w.current?.focus(),c(!1)}function M(){c(!1),p(-1)}return(0,ft.useLayoutEffect)(()=>{if(q<0||!P.current)return;let l=P.current.children[q];l.offsetTop<P.current.scrollTop?P.current.scrollTop=l.offsetTop:l.offsetTop+l.offsetHeight>P.current.scrollTop+P.current.clientHeight&&(P.current.scrollTop=l.offsetTop+l.offsetHeight-P.current.clientHeight)},[q]),(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ut.jsx)("strong",{children:y.filePath||y.source})]}),(0,ut.jsxs)("form",{className:"kp-question",onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||M()},onSubmit:l=>{l.preventDefault();let g=n.trim();!g||i||(M(),e(y,g),d(""),k(void 0))},children:[T&&(0,ut.jsx)("div",{id:z,ref:P,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:F.map((l,g)=>(0,ut.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:z+"-"+g,"aria-selected":q===g,onMouseDown:I=>I.preventDefault(),onClick:()=>W(l),children:l.label},l.scope+l.label))}),(0,ut.jsx)("input",{ref:w,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":T,"aria-controls":T?z:void 0,"aria-activedescendant":q>=0?z+"-"+q:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:l=>{d(l.target.value),l.target.value.trim()||k(void 0),c(!0),p(-1)},onKeyDown:l=>{if(l.nativeEvent.isComposing){l.key==="Enter"&&l.preventDefault();return}l.key==="Escape"&&o?(l.preventDefault(),l.stopPropagation(),M()):(l.key==="ArrowDown"||l.key==="ArrowUp")&&F.length?(l.preventDefault(),c(!0),p(q<0?l.key==="ArrowDown"?0:F.length-1:(q+(l.key==="ArrowDown"?1:-1)+F.length)%F.length)):l.key==="Enter"&&q>=0&&(l.preventDefault(),W(F[q]))}}),(0,ut.jsx)(fe,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!n.trim()})]})]})}var ie=require("react/jsx-runtime");function or({id:r,initial:t,timeline:i,choices:a,current:e,evidence:n,viewSource:d,language:o,t:c,close:s,notify:p}){let[h,f]=(0,gt.useState)(!1),[k,y]=(0,gt.useState)([]),w=(0,gt.useRef)(),P=(0,gt.useRef)(null),z=(0,gt.useRef)(!0),C=k.at(-1),F=C?.answer.length??0,T=k.length>0,q=C?.status==="busy";function W(){w.current?.abort(),y(l=>l.map((g,I)=>I===l.length-1&&g.status==="busy"?{...g,status:"stopped"}:g))}function M(l,g,I){w.current?.abort();let S=new AbortController;w.current=S;let j=k.filter(m=>m.status==="done"&&m.task.scope===l.scope&&m.task.filePath===l.filePath).slice(-2).map(m=>JSON.stringify([m.question||m.task.label,m.answer.slice(0,410)])).join(`
`),A=I?{...I.request,force:!0}:{mailId:r,action:g?"custom":l.action,scope:l.scope,filePath:l.filePath,language:o,question:[g,l.citationHint,j&&g?"Earlier exchanges, context only: "+j:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},J={task:l,request:A,sources:I?.sources??(l.scope==="thread"||l.scope==="series"?n:n.filter(m=>m.id===r)),question:g??I?.question,answer:"",model:"",cached:!1,status:"busy"};z.current=!0,y(m=>[...I?m.slice(0,-1):m,J]);function N(m){S.signal.aborted||y(R=>R.map((G,ee)=>ee===R.length-1?m(G):G))}Ft(A,{onMeta:m=>{m&&typeof m=="object"&&N(R=>({...R,model:"model"in m?String(m.model):"",cached:"cached"in m&&m.cached===!0}))},onDelta:m=>N(R=>({...R,answer:R.answer+m})),onDone:()=>N(m=>({...m,status:"done"})),onError:m=>N(R=>({...R,status:"failed",error:un(m.code,m.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},S.signal).catch(m=>N(R=>({...R,status:"failed",error:se(m,c)})))}return(0,gt.useEffect)(()=>(M(t),()=>w.current?.abort()),[]),(0,gt.useEffect)(()=>{if(!T)return;let l=P.current?.closest(".kp-companion");if(!l)return;let g=()=>{z.current=l.scrollHeight-l.scrollTop-l.clientHeight<80};return l.addEventListener("scroll",g,{passive:!0}),()=>l.removeEventListener("scroll",g)},[T]),(0,gt.useEffect)(()=>{(k.length>1||C?.status==="busy")&&z.current&&P.current?.scrollIntoView({block:"nearest"})},[k.length,F,C?.status]),(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("header",{className:"kp-section-head",children:[(0,ie.jsxs)("h3",{children:[(0,ie.jsx)(V,{name:t.action==="translate"?"translate":"idea"}),t.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,ie.jsx)("span",{className:"kp-flex"}),s&&(0,ie.jsx)(fe,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,ie.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,ie.jsxs)("button",{"aria-pressed":!h,onClick:()=>f(!1),children:[(0,ie.jsx)(V,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ie.jsxs)("button",{"aria-pressed":h,onClick:()=>f(!0),children:[(0,ie.jsx)(V,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ie.jsx)("div",{hidden:!h,children:i}),(0,ie.jsxs)("div",{hidden:h,children:[k.map((l,g)=>{let I=(0,ie.jsxs)(ie.Fragment,{children:[(0,ie.jsxs)("p",{className:"kp-answer-source",children:[l.task.source," ",l.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),l.answer&&(0,ie.jsx)("div",{onClick:x=>{let j=x.target.closest("a");if(!j)return;let A=new URL(j.href);if(A.hostname!=="lore.kernel.org")return;let J="";try{J=decodeURIComponent(A.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let N=l.sources.find(m=>m.id.toLowerCase()===J.toLowerCase());if(N){x.preventDefault();let m=A.hash.match(/^#(P|L)(\d+)$/);d(N.id,m?.[1]==="L"?l.task.filePath:void 0,m?Number(m[2]):void 0)}},children:(0,ie.jsx)(ln,{text:l.answer})}),l.status==="busy"&&(0,ie.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ie.jsx)("span",{className:"kp-spinner"}),l.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ie.jsx)(fe,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:W})]}),(l.status==="failed"||l.status==="stopped")&&(0,ie.jsxs)("p",{className:"kp-notice",role:"status",children:[l.error||c("\u5DF2\u505C\u6B62","Stopped")," ",g===k.length-1&&(0,ie.jsx)(fe,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>M(l.task,void 0,l)})]}),l.status==="done"&&(0,ie.jsxs)("div",{className:"kp-answer-meta",children:[(0,ie.jsx)("button",{className:"kp-text",onClick:()=>d(r,l.task.filePath,void 0,l.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:l.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ie.jsx)("small",{children:l.model}),(0,ie.jsx)(fe,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>p(await xt(l.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),S=l.question||l.task.label;return g===k.length-1?(0,ie.jsxs)("article",{ref:P,children:[(0,ie.jsx)("h4",{children:S}),I]},g):(0,ie.jsxs)("details",{className:"kp-prior",children:[(0,ie.jsx)(Fe,{children:S}),I]},g)}),a&&(0,ie.jsx)(ir,{choices:a,current:e,busy:!!q,t:c,send:M})]})]})}var Ce=require("react");var B=require("react/jsx-runtime");function _r(r){let t=[],i=[],a=[];function e(){for(let n=0;n<Math.max(i.length,a.length);n++)t.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of r)n.type==="-"?(a.length&&e(),i.push(n)):n.type==="+"?a.push(n):(e(),t.push({left:n,right:n}));return e(),t}function Kr({lines:r,wrap:t,split:i,onSplit:a,onEnsureWrap:e,t:n,onCopyLine:d}){let o=(0,Ce.useMemo)(()=>_r(r),[r]),c=(0,Ce.useRef)();return(0,B.jsxs)("div",{className:"kp-split-wrap",children:[(0,B.jsxs)("table",{className:"kp-paired-table","data-wrap":t,children:[(0,B.jsxs)("colgroup",{children:[(0,B.jsx)("col",{style:t?{width:`${i}%`}:void 0}),(0,B.jsx)("col",{style:t?{width:`${100-i}%`}:void 0})]}),(0,B.jsx)("thead",{children:(0,B.jsxs)("tr",{children:[(0,B.jsx)("th",{scope:"col",children:n("\u4FEE\u6539\u524D","Before")}),(0,B.jsx)("th",{scope:"col",children:n("\u4FEE\u6539\u540E","After")})]})}),(0,B.jsx)("tbody",{children:o.map(({left:s,right:p},h)=>(0,B.jsx)("tr",{"data-old-line":s?.oldNo,"data-new-line":p?.newNo,children:[s,p].map((f,k)=>(0,B.jsx)("td",{"data-change":f?.type,children:(0,B.jsxs)("div",{className:"kp-paired-line",children:[f?(0,B.jsx)("button",{type:"button",className:"kp-line-number",title:n("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>d(f),children:k===0?f.oldNo:f.newNo}):(0,B.jsx)("span",{}),(0,B.jsxs)("code",{children:[f?.type==="-"?"\u2212 ":f?.type==="+"?"+ ":"",f?.text]})]})},k))},h))})]}),(0,B.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":n("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:n("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${t?i:50}%`},onPointerDown:s=>{if(!s.isPrimary||s.button!==0)return;s.preventDefault(),t||e(),s.currentTarget.setPointerCapture(s.pointerId);let p=s.currentTarget.parentElement?.getBoundingClientRect();p&&(c.current={id:s.pointerId,rect:p})},onPointerMove:s=>{let p=c.current;if(!p||p.id!==s.pointerId)return;let h=(s.clientX-p.rect.left)/p.rect.width*100;a(Math.min(80,Math.max(20,h)))},onPointerUp:s=>{c.current?.id===s.pointerId&&(c.current=void 0)},onDoubleClick:()=>a(50),onKeyDown:s=>{let p=s.shiftKey?8:2,h;if(s.key==="Home")h=20;else if(s.key==="End")h=80;else if(s.key==="ArrowLeft")h=i-p;else if(s.key==="ArrowRight")h=i+p;else return;s.preventDefault(),t||e(),a(Math.min(80,Math.max(20,h)))}})]})}function xn({mail:r,path:t,selectPath:i,lineJump:a,mode:e,setMode:n,notify:d,t:o}){let c=r.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[p,h]=(0,Ce.useState)(c.length>1&&!a),[f,k]=(0,Ce.useState)(()=>Je("diff-wrap",!1)),[y,w]=(0,Ce.useState)(()=>{let N=Number(Je("diff-split",50));return Number.isFinite(N)?Math.min(80,Math.max(20,N)):50}),P=(0,Ce.useRef)(Je("diff-scroll/"+r.id,{})),z=(0,Ce.useRef)(null),C=(0,Ce.useRef)(null),F=(0,Ce.useMemo)(()=>{let N=new Map;for(let m of c){let R=m.path.lastIndexOf("/"),G=R<0?"./":m.path.slice(0,R+1),ee=N.get(G);ee?ee.push(m):N.set(G,[m])}return[...N]},[c]),T=c.find(N=>N.path===t)||c[0],[q,W]=(0,Ce.useState)(700),[M,l]=(0,Ce.useState)(0),g=(0,Ce.useRef)(null),I=(0,Ce.useRef)(!1);(0,Ce.useLayoutEffect)(()=>{g.current&&T&&(g.current.scrollLeft=0,g.current.scrollTop=P.current[T.path]||0)},[T?.path]);function S(N){if(!T||N<0||N>=T.hunks.length)return;let m=T.hunks.slice(0,N+1).reduce((R,G)=>R+G.lines.length,0);W(R=>Math.max(R,m)),I.current=!0,l(N)}if((0,Ce.useEffect)(()=>{if(I.current){I.current=!1;let N=g.current?.querySelector('[data-hunk="'+M+'"]');N&&(N.open=!0,N.scrollIntoView({block:"start"}))}},[M,q]),(0,Ce.useEffect)(()=>{W(700),l(0)},[T?.path]),(0,Ce.useEffect)(()=>{let N=setTimeout(()=>Ae("diff-split",y),150);return()=>clearTimeout(N)},[y]),(0,Ce.useEffect)(()=>{if(!a||T?.path!==a.path)return;let N=T.hunks.findIndex(R=>R.lines.some(G=>(a.side==="old"?G.oldNo:G.newNo)===a.line));if(N<0)return;S(N),z.current&&z.current.clientWidth<=620&&h(!1);let m=requestAnimationFrame(()=>{let R=a.side||"new",G=g.current?.querySelector(`[data-${R}-line="${a.line}"]`);if(G){let ee=G.closest("details");ee&&(ee.open=!0),G.tabIndex=-1,G.focus({preventScroll:!0}),(G.querySelector(`td:nth-child(${R==="old"?1:2}) .kp-paired-line > span`)||G).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(m)},[a,T?.path,e]),!T)return(0,B.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let x=async N=>{N&&d(await xt(N)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},j=N=>{let m=N?.newNo??N?.oldNo;m!==void 0&&x(`${T.path}:${m}`)},A=q,J=T.hunks.reduce((N,m)=>N+m.lines.length,0);return(0,B.jsxs)("section",{className:"kp-changes",children:[(0,B.jsxs)("div",{className:"kp-change-toolbar",children:[(0,B.jsxs)("button",{ref:C,"aria-expanded":p,onClick:()=>h(!p),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,B.jsx)(V,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,B.jsx)("small",{children:c.length})]}),T.hunks.length>1&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)("button",{disabled:!M,onClick:()=>S(M-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,B.jsxs)("small",{children:[M+1,"/",T.hunks.length]}),(0,B.jsx)("button",{disabled:M===T.hunks.length-1,onClick:()=>S(M+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,B.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,B.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":f,onClick:()=>{Ae("diff-wrap",!f),k(!f)},children:[(0,B.jsx)(V,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,B.jsx)("button",{"aria-label":s,title:s,onClick:()=>n(e==="split"?"unified":"split"),children:(0,B.jsx)(V,{name:e==="split"?"split":"unified"})}),(0,B.jsx)("button",{title:o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{x(T.path)},children:(0,B.jsx)(V,{name:"copy"})}),(0,B.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Xt(an(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,B.jsx)(V,{name:"download"})})]}),(0,B.jsxs)("div",{className:"kp-diff-workspace",ref:z,children:[(0,B.jsx)("nav",{hidden:!p,ref:N=>{N&&(N.inert=!p)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:F.map(([N,m])=>(0,B.jsxs)("details",{open:!0,children:[(0,B.jsx)(Fe,{title:N,children:N}),m.map(R=>(0,B.jsxs)("button",{"aria-current":R.path===T.path,title:R.path,onClick:()=>{i(R.path),z.current&&z.current.clientWidth<=620&&(h(!1),C.current?.focus({preventScroll:!0}))},children:[(0,B.jsx)(V,{name:"files",size:12}),R.path.split("/").pop()]},R.path))]},N))}),(0,B.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!f,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:g,onScroll:N=>{!N.currentTarget.clientHeight||P.current[T.path]===N.currentTarget.scrollTop||(P.current[T.path]=N.currentTarget.scrollTop,Ae("diff-scroll/"+r.id,P.current))},children:[(0,B.jsxs)("div",{className:"kp-file-meta",children:[(0,B.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[T.status]}),(0,B.jsxs)("code",{children:[T.oldPath!==T.newPath&&T.status==="renamed"?T.oldPath+" \u2192 ":"",T.path]}),(0,B.jsxs)("span",{className:"kp-plus",children:["+",T.additions]}),(0,B.jsxs)("span",{className:"kp-minus",children:["\u2212",T.deletions]})]}),!T.hunks.length&&(0,B.jsx)("p",{children:T.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),T.hunks.map((N,m)=>{if(A<=0)return null;let R=N.lines.slice(0,A);return A-=R.length,(0,B.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":m,children:[(0,B.jsxs)(Fe,{children:["@@ \u2212",N.oldStart,",",N.oldLines," +",N.newStart,",",N.newLines," @@ ",N.header]}),(0,B.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,B.jsx)(Kr,{lines:R,wrap:f,split:y,onSplit:w,onEnsureWrap:()=>{k(!0),Ae("diff-wrap",!0)},t:o,onCopyLine:j}):(0,B.jsx)("table",{children:(0,B.jsx)("tbody",{children:R.map((G,ee)=>(0,B.jsxs)("tr",{"data-old-line":G.oldNo,"data-new-line":G.newNo,children:[(0,B.jsx)("th",{children:G.oldNo!==void 0&&(0,B.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{x(`${T.path}:${G.oldNo}`)},children:G.oldNo})}),(0,B.jsx)("th",{children:G.newNo!==void 0&&(0,B.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{x(`${T.path}:${G.newNo}`)},children:G.newNo})}),(0,B.jsxs)("td",{"data-change":G.type,children:[G.type," ",G.text]})]},ee))})})})]},T.path+"/"+m)}),q<J&&(0,B.jsx)("button",{className:"kp-btn",onClick:()=>W(N=>N+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,B.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var L=require("react/jsx-runtime");function Ur({id:r,filename:t,t:i,notify:a}){let[e,n]=(0,le.useState)(),[d,o]=(0,le.useState)("");(0,le.useEffect)(()=>{let s=new AbortController;return oe("raw.get",{id:r},s.signal).then(p=>{s.signal.aborted||n(p)}).catch(p=>{s.signal.aborted||o(se(p,i))}),()=>s.abort()},[r]);async function c(s){a(await xt(s)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,L.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,L.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(r),children:[(0,L.jsx)(V,{name:"hash",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,L.jsx)(V,{name:"link",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,L.jsx)(V,{name:"copy",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,L.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Xt(t,e.raw,"message/rfc822"),children:[(0,L.jsx)(V,{name:"download",size:14}),(0,L.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,L.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,L.jsx)("p",{children:d||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Qr({label:r}){return(0,L.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,L.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-sr-only",children:r})]})}function sr({compareFrom:r,openLetter:t,id:i,row:a,box:e,t:n,locale:d,select:o,selectPart:c,notify:s,active:p,onReady:h,aiOpen:f,closeAi:k,overlay:y,divider:w,parent:P,back:z}){let[C,F]=(0,le.useState)(),[T,q]=(0,le.useState)(""),[W,M]=(0,le.useState)(0),[l]=(0,le.useState)(()=>Je("position/"+i,{})),[g,I]=(0,le.useState)(r?"versions":t?"letter":["raw","letter","thread","files","versions"].includes(l.tab||"")?l.tab:"letter"),[S,x]=(0,le.useState)(l.file),[j,A]=(0,le.useState)(!1),J=(0,le.useId)(),N=(0,le.useRef)(l.positions||{}),m=g==="files"?g+"/"+(S||""):g,R=e.diffMode,G=D=>{e.setDiffMode(D),sn({diffMode:D})},[ee,et]=(0,le.useState)(g==="thread"),[Re,Ie]=(0,le.useState)(g==="files"),[Ue,De]=(0,le.useState)(g==="letter"),[Oe,Ee]=(0,le.useState)(!1),[at,dt]=(0,le.useState)(""),[kt,bt]=(0,le.useState)(!1);(0,le.useEffect)(()=>{f&&C?.mail&&bt(!0)},[f,C?.mail]),(0,le.useEffect)(()=>{p&&h(C?.mail?i:void 0)},[p,h,i,C?.mail]);let Le=(0,le.useRef)(),ze=(0,le.useRef)(null);(0,le.useEffect)(()=>{let D=new AbortController;return q(""),lt({id:i,fetch:!0},D.signal).then(te=>{D.signal.aborted||(F(te),q(te.error||""))}).catch(te=>{D.signal.aborted||q(se(te,n))}),()=>D.abort()},[i,W]),(0,le.useEffect)(()=>()=>Le.current?.abort(),[]),(0,le.useLayoutEffect)(()=>{if(!C)return;g==="thread"&&et(!0),g==="files"&&Ie(!0),g==="letter"&&De(!0);let D=ze.current;D&&(D.scrollTop=N.current[m]||0),Ae("position/"+i,{tab:g,file:S,positions:N.current})},[g,m,C,S,i,ee,Re,Ue]);let ce=C?.summary,pe=C?.mail,ge=e.settings.aiLanguage==="auto"?d:e.settings.aiLanguage,H=ce?.baseSubject||(a.id===i?a.title:""),Z=!!e.flags.favorite[i.toLowerCase()],ue=!!e.flags.read?.[i.toLowerCase()],de=e.flags.watch?.[i.toLowerCase()]!==void 0,We=C?.thread,Qe=pe?.patch.files||[],Ye=C?.revisions?.items||[],pt=C?.seriesParts||[],Ot={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},tt=[["letter",n("\u6B63\u6587","Letter")]];tt.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(We?.count??1)-1)]),(Qe.length||!C)&&tt.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),Qe.length]),(Ye.length>1||(ce?.patchVersion??a.version??0)>1)&&tt.push(["versions",n("\u7248\u672C","Versions"),Ye.length]),tt.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let Ge={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+H,citationHint:pe&&pe.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(pe).slice(0,8).map((D,te)=>"P"+(te+1)+"="+D.text.slice(0,75)).join(" | "):void 0},it=[],Se=(D,te,me)=>it.push({...D,label:n(te,me)});if(pe?.isPatch?(Se(Ge,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),Se(Ge,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),Se(Ge,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(Se(Ge,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),Se(Ge,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),Se(Ge,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),Se(Ge,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),Se(Ge,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),pt.length>1){let D={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length};Se(D,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),Se(D,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let mt={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(We?.count??0)};(We?.count??0)>1&&(Se(mt,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),Se(mt,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),Se(mt,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let ot={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:S||Qe[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:S||Qe[0]?.path||""};g==="files"&&ot.filePath&&(Se(ot,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),Se(ot,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),Se(ot,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let At=g==="files"?ot:g==="thread"?mt:Ge,vt=[...We?.flat.map(D=>D.summary)??[],...pt],$e=Array.from(new Map([...ce?[ce]:[],...vt].map(D=>[D.id,{id:D.id,title:D.baseSubject||D.subject,author:D.fromName}])).values()),[Ne,Ve]=(0,le.useState)(),[Ct,je]=(0,le.useState)("");function xe(D){je(D.location.path),Ve(D)}function He(){let D=Ne?.origin;Ve(void 0),requestAnimationFrame(()=>D?.focus({preventScroll:!0}))}let[Et,u]=(0,le.useState)();function E(D,te,me,U){if(te&&Qe.some(Q=>Q.path===te))ke(te),me&&u({path:te,line:me,sequence:Date.now()});else if(D===i)I("letter"),requestAnimationFrame(()=>{let Q=(me?ze.current?.querySelector('[data-paragraph="'+(me-1)+'"]'):void 0)||Array.from(ze.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(_=>U&&_.textContent?.includes(U));Q&&(Q.tabIndex=-1,Q.focus(),Q.scrollIntoView({block:"center"}))});else{let Q=$e.find(_=>_.id===D)||We?.flat.find(_=>_.id===D)?.summary;Q&&o(D,"title"in Q?Q.title:Q.baseSubject)}y&&k()}let ne={...Ge,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",Ge.citationHint].filter(Boolean).join(`
`)};function ke(D){x(D),I("files")}async function _e(){if(Le.current)return;let D=new AbortController;Le.current=D,Ee(!0),dt("");try{let te=await oe("thread.load",{id:i,fetchRemote:!0},D.signal);if(D.signal.aborted)return;if(te.error&&dt(te.error),te.thread&&F(me=>me&&{...me,thread:te.thread}),te.thread&&!te.error){let me=await lt({id:i,fetch:!1},D.signal);D.signal.aborted||F({...me,thread:te.thread})}}catch(te){D.signal.aborted||dt(se(te,n))}finally{Le.current=void 0,D.signal.aborted||Ee(!1)}}let Me=pe?.fromName||ce?.fromName||(i===a.id?a.author:""),Ze=pe?.fromEmail||ce?.fromEmail||(i===a.id?a.authorEmail:""),Lt=Me&&Ze&&Me!==Ze?`${Me} <${Ze}>`:Ze||Me,Nt=pe?.mime?.to??pe?.to??ce?.to??[],zt=pe?.mime?.cc??[],Tt=pe?.rawHeaders?.find(([D])=>D.toLowerCase()==="date")?.[1]||Mt(ce?.date||(i===a.id?a.date:0),d);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("div",{hidden:!!Ne,className:"kp-primary-column","data-covered":y&&f,ref:D=>{D&&(D.inert=y&&f)},children:[P&&(0,L.jsxs)("button",{className:"kp-return",onClick:z,children:[(0,L.jsx)(V,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),P]}),(0,L.jsxs)("header",{className:"kp-letterhead",children:[(0,L.jsx)("h2",{children:(0,L.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":j,"aria-controls":J,title:j?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>A(!j),children:[(0,L.jsx)("span",{children:H||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,L.jsx)(V,{name:"right",size:15})]})}),(0,L.jsxs)("div",{className:"kp-byline",children:[(0,L.jsx)("span",{className:"kp-sender",title:ce?.fromEmail,children:Me}),(0,L.jsx)("span",{children:"\xB7"}),(0,L.jsx)("span",{className:"kp-origin",children:ce?.list||a.list}),(0,L.jsx)("time",{children:Mt(ce?.date||a.date,d)}),(0,L.jsxs)("span",{className:"kp-type",children:[(0,L.jsx)(en,{type:ce?.type||a.type,version:ce?.patchVersion,t:n}),ce?.patchTotal?" \xB7 "+(ce.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+ce.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ce.patchTotal+" patches"):n("\u7B2C "+ce.patchIndex+" \u4E2A\uFF0C\u5171 "+ce.patchTotal+" \u4E2A","Patch "+ce.patchIndex+" of "+ce.patchTotal)):""]}),(0,L.jsx)("span",{className:"kp-flex"}),(0,L.jsx)(fe,{icon:"star",label:Z?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:Z,onClick:()=>{e.favorite(i,!Z)}}),(0,L.jsx)(fe,{icon:"check",label:ue?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ue,onClick:()=>{e.markRead(i,!ue)}}),(0,L.jsx)(fe,{icon:"bell",label:de?n("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):n("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:de,onClick:()=>{e.watch(i,!de)}}),(0,L.jsx)(fe,{icon:"hash",label:n("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let D=await xt(i);s(D?n("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)(fe,{icon:"link",label:n("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let D=await xt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");s(D?n("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),title:n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,L.jsx)(V,{name:"external"})})]}),(0,L.jsx)("div",{id:J,children:(0,L.jsx)(wt,{open:j,children:(0,L.jsxs)("dl",{className:"kp-address-details",children:[Lt&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,L.jsx)("dd",{children:Lt})]}),Nt.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,L.jsx)("dd",{children:Nt.join(", ")})]}),zt.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,L.jsx)("dd",{children:zt.join(", ")})]}),(0,L.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,L.jsx)("dd",{children:Tt})]})})})]}),(0,L.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[tt.map(([D,te,me])=>(0,L.jsxs)("button",{disabled:!C&&D!=="letter",className:"kp-view-button","aria-label":me?te+" ("+me+")":te,title:te,"aria-pressed":g===D,onClick:()=>I(D),children:[(0,L.jsx)(V,{name:Ot[D],size:14}),(0,L.jsx)("span",{children:te}),!!me&&(0,L.jsx)("small",{children:me})]},D)),(0,L.jsx)("span",{className:"kp-flex"})]}),(0,L.jsx)("div",{className:"kp-reading-layout",children:(0,L.jsxs)("div",{className:"kp-letter-scroll",ref:ze,onScroll:D=>{!C||!D.currentTarget.clientHeight||(N.current[m]=D.currentTarget.scrollTop,Ae("position/"+i,{tab:g,file:S,positions:N.current}))},children:[T&&(0,L.jsxs)("div",{className:"kp-notice",role:"alert",children:[T," ",(0,L.jsx)("button",{onClick:()=>M(D=>D+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(Ue||g==="letter")&&(0,L.jsx)("div",{className:"kp-document",hidden:g!=="letter",children:pe?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(rr,{inspect:xe,mail:pe,images:e.settings.loadRemoteImages,language:ge,visible:p&&g==="letter",budget:e.settings.aiContextBudget,t:n,notify:s},i+ge),(0,L.jsx)(Qn,{mail:pe,parts:pt,select:c,showFile:ke,t:n})]}):T?(0,L.jsx)("p",{className:"kp-muted",children:ce?.excerpt}):(0,L.jsx)(Qr,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(g==="thread"||ee)&&(0,L.jsx)("div",{hidden:g!=="thread",children:(0,L.jsx)(ar,{inspect:xe,visible:p&&g==="thread",language:ge,budget:e.settings.aiContextBudget,thread:We,id:i,locale:d,t:n,busy:Oe,error:at,load:_e,open:D=>{if(D===i){I("letter");return}let te=We?.flat.find(me=>me.id===D)?.summary;o(D,te?.baseSubject||te?.subject,te?Kt({kind:"mail",summary:te,favorite:!!e.flags.favorite[D.toLowerCase()],replyCount:0,isReply:!!te.inReplyTo}):void 0)}},i+ge)}),(g==="files"||Re)&&pe&&(0,L.jsx)("div",{className:"kp-diff-view",hidden:g!=="files",children:(0,L.jsx)(xn,{mail:pe,t:n,notify:s,path:S,selectPath:x,lineJump:Et,mode:R,setMode:G})}),g==="versions"&&pe&&(0,L.jsx)(Zn,{mail:pe,items:Ye,compareFrom:r,t:n,select:o,original:()=>{I("letter"),requestAnimationFrame(()=>ze.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),g==="raw"&&(0,L.jsx)(Ur,{id:i,filename:an(ce||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:s})]})})]}),Ne&&(0,L.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&f,ref:D=>{D&&(D.inert=y&&f)},children:[(0,L.jsxs)("button",{className:"kp-return",onClick:He,children:[(0,L.jsx)(V,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,L.jsx)("h3",{children:Ne.mail.subject}),(0,L.jsx)("div",{className:"kp-diff-view",children:(0,L.jsx)(xn,{mail:Ne.mail,path:Ct,selectPath:je,mode:R,setMode:G,notify:s,t:n,lineJump:Ne.location})})]}),w,(f||kt)&&C?.mail&&(0,L.jsx)("aside",{hidden:!f,ref:D=>{D&&(D.inert=!f)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,L.jsx)(or,{id:i,timeline:C&&(0,L.jsx)(_n,{data:C,lists:e.settings.watchedLists,language:ge,locale:d,budget:e.settings.aiContextBudget,t:n,open:o}),initial:ne,choices:it,current:At,evidence:$e,viewSource:E,language:ge,t:n,notify:s,close:k},i+ge+e.settings.aiModel+e.settings.aiProvider)})]})}var lr=`.kp {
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
.kp-rev-code .kp-rev-unchanged {
  color: var(--muted);
}
.kp-rev-code .kp-rev-unchanged summary {
  cursor: pointer;
  padding: 4px 8px;
  border: 1px dashed var(--line);
  border-radius: 5px;
  color: var(--muted);
  list-style: none;
}
.kp-rev-code .kp-rev-unchanged summary::-webkit-details-marker {
  display: none;
}
.kp-rev-code .kp-rev-unchanged summary:hover {
  color: var(--accent);
  border-color: var(--accent);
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
`;var b=require("react/jsx-runtime");function cr(r){let{t}=r.useLocale(),[i,a]=(0,Y.useState)(),[e,n]=(0,Y.useState)(""),[d,o]=(0,Y.useState)(0);return(0,Y.useEffect)(()=>{let c=new AbortController;return n(""),oe("bootstrap",{},c.signal).then(s=>{c.signal.aborted||a(s)}).catch(s=>{c.signal.aborted||n(se(s,t))}),()=>c.abort()},[d]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:lr}),i?(0,b.jsx)(Xr,{boot:i,...r}):e?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(V,{name:"post",size:30}),(0,b.jsx)("p",{children:e}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:t("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(Jr,{label:t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Jr({label:r}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(t,i)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:r})]})}function Xr({boot:r,useLocale:t}){let i=(0,Y.useRef)(u=>u),a=(0,Y.useCallback)(u=>se(u,i.current),[]),e=Fn(r,a),{t:n,locale:d}=t(e.settings.locale);i.current=n;let[o,c]=(0,Y.useState)(()=>r.listCatalog??r.knownLists.map(u=>({name:u,description:""})));(0,Y.useEffect)(()=>{let u=new AbortController;return oe("catalog.get",{},u.signal).then(E=>{u.signal.aborted||!Array.isArray(E.entries)||E.entries.length===0||c(E.entries)}).catch(()=>{}),()=>u.abort()},[e.settings.http.baseUrl]);let[s,p]=(0,Y.useState)(),[h,f]=(0,Y.useState)("inbox"),[k,y]=(0,Y.useState)(!1),w=(0,Y.useRef)(null),[P,z]=(0,Y.useState)(),C=P===void 0?void 0:P<=730,[F,T]=(0,Y.useState)(()=>Je("inbox-width",void 0)),[q,W]=(0,Y.useState)(()=>Je("ai-width",void 0)),[M,l]=(0,Y.useState)(!1),[g,I]=(0,Y.useState)(),[S,x]=(0,Y.useState)(),j=(0,Y.useRef)(null),A=(0,Y.useRef)(null),J=(0,Y.useCallback)(()=>{I(void 0),requestAnimationFrame(()=>j.current?.focus({preventScroll:!0}))},[]);(0,Y.useEffect)(()=>{let u=w.current,E=()=>z(u.clientWidth);E();let ne=new ResizeObserver(E);return ne.observe(u),()=>ne.disconnect()},[]),(0,Y.useEffect)(()=>{let u=E=>{let ne=A.current;ne?.open&&!ne.contains(E.target)&&(ne.open=!1)};return document.addEventListener("pointerdown",u),()=>document.removeEventListener("pointerdown",u)},[]);let[N,m]=(0,Y.useState)(e.bookmark?.trail??[]),[R,G]=(0,Y.useState)(!1),[ee,et]=(0,Y.useState)(0),Re=(0,Y.useRef)(),Ie=(0,Y.useRef)([]),Ue=(0,Y.useRef)(new Map),De=(0,Y.useRef)(),Oe=(0,Y.useRef)(null),[Ee,at]=(0,Y.useState)(!1),[dt,kt]=(0,Y.useState)(""),bt=(0,Y.useRef)(),Le=(0,Y.useRef)(null),ze=(0,Y.useRef)(null),ce=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(u=>!o.some(E=>E.name===u)),pe=[...o.map(u=>u.name),...ce],ge=e.selected,H=ge?[{id:ge.id,title:ge.title},...N]:[],Z=H.at(-1)?.id,ue=N.at(-1)?.seriesRow,de=(0,Y.useMemo)(()=>{let u=e.rows,E=Z?.toLowerCase(),ne=u.findIndex(Me=>Me.id.toLowerCase()===E);if(ne!==-1)return{rows:u,current:ne};let ke=ue&&E?u.findIndex(Me=>Me.memberIds?.some(Ze=>Ze.toLowerCase()===E)):-1,_e=ke>=0?ke:u.findIndex(Me=>Me.key===ge?.key);if(ue&&_e>=0){let Me=u.slice();return Me.splice(_e+1,0,ue),{rows:Me,current:_e+1,nested:ue}}return{rows:u,current:_e}},[e.rows,Z,ge?.key,ue]),We=(0,Y.useRef)(!1),Qe=!!Z&&g===Z&&(!C||h==="mail"),Ye=An(P??1e3,k,Qe,F,q);function pt(u,E){T(u),E&&Ae("inbox-width",u??null)}function Ot(u,E){W(u),E&&Ae("ai-width",u??null)}function tt(u,E,ne){let ke=H.findIndex(_e=>_e.id===u);ke!==H.length-1&&(I(void 0),ne&&(We.current=!0),ke>=0?Ie.current.length=ke:Ie.current.push(document.activeElement),m(_e=>ke>=0?_e.slice(0,ke):[..._e,{id:u,title:E||u,seriesRow:ne}]),G(!0))}function Ge(){I(void 0),m(E=>E.slice(0,-1));let u=Ie.current.pop();requestAnimationFrame(()=>u?.focus({preventScroll:!0}))}(0,Y.useEffect)(()=>{ge&&(R||e.bookmark?.row.id===ge.id)&&Ae("reading",{row:ge,trail:N})},[ge,N,R]),(0,Y.useEffect)(()=>{!R||!Z||(e.markRead(Z),e.flags.watch?.[Z.toLowerCase()]!==void 0&&e.watch(Z,!0))},[R,Z,e.markRead,e.watch]);let it=Qt(e.draft),Se=(0,Y.useCallback)(u=>{clearTimeout(bt.current),kt(u),bt.current=setTimeout(()=>kt(""),3e3)},[]);(0,Y.useEffect)(()=>()=>clearTimeout(bt.current),[]),(0,Y.useLayoutEffect)(()=>{De.current=Ue.current.get(e.listKey)??0,et(0)},[e.listKey]),(0,Y.useLayoutEffect)(()=>{ze.current&&e.loadedKey===e.listKey&&e.rows.length&&De.current!==void 0&&(ze.current.scrollTop=De.current,De.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,Y.useLayoutEffect)(()=>{if(!ue&&!We.current||de.current<0)return;et(de.current);let u=ze.current,E=u?.querySelector('[data-index="'+de.current+'"]');if(!u?.clientHeight||!E)return;let ne=E.getBoundingClientRect(),ke=u.getBoundingClientRect();ne.top<ke.top?u.scrollTop+=ne.top-ke.top:ne.bottom>ke.bottom&&(u.scrollTop+=ne.bottom-ke.bottom),We.current=!!ue},[Z,ue,de.current,k,h,C]),jn(ze,e.listKey,u=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(u==="older"?e.more&&e.load(!0):e.showNew(!0).then(E=>{E&&Se(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function mt(u){if(u===de.nested){f("mail");return}We.current=!1,I(void 0),e.setSelected(u),G(!0);let E=u.matchId&&u.matchId!==u.id&&(e.filter==="favorite"||!!e.query);m(E?[{id:u.matchId,title:u.title}]:[]),Ie.current=[],f("mail")}(0,Y.useEffect)(()=>{Re.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Re.current||(Re.current=void 0,e.rows[0]&&mt(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function ot(u,E){mt(u),m(E.id===u.id?[]:[{...E,activityVisit:Date.now()}])}function At(u){let E=Math.max(0,Math.min(de.rows.length-1,u));et(E),ze.current?.querySelector('[data-index="'+E+'"]')?.focus()}function vt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let $e=()=>{e.sync()},Ne=()=>{A.current&&(A.current.open=!1)},Ve=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ct,je]=(0,Y.useState)(()=>new Date);(0,Y.useEffect)(()=>{let u;function E(){clearTimeout(u);let ne=new Date;je(ne);let ke=new Date(ne);ke.setHours(24,0,0,0),u=setTimeout(E,ke.getTime()-ne.getTime())}return E(),document.addEventListener("visibilitychange",E),()=>{clearTimeout(u),document.removeEventListener("visibilitychange",E)}},[]);let xe=(0,Y.useMemo)(()=>Pn(Ct,d),[Ct,d]),He=de.rows.some(u=>(u.memberIds??[u.id]).some(E=>!e.flags.read?.[E.toLowerCase()])),Et="";return(0,b.jsxs)("section",{ref:w,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":M,"data-ai-overlay":Ye.overlay,style:{"--kp-inbox-width":Ye.inbox+"px","--kp-ai-width":Ye.ai+"px"},onKeyDown:u=>{if(u.key==="Escape"&&A.current?.open){u.preventDefault(),Ne();return}if(u.key==="Escape"&&Qe&&!s&&!u.defaultPrevented&&!u.nativeEvent.isComposing){u.preventDefault(),J();return}if(!(s||u.metaKey||u.ctrlKey||u.altKey||/INPUT|TEXTAREA|SELECT/.test(u.target.tagName))){if(u.key==="?"){u.preventDefault(),p("shortcuts");return}u.key==="/"&&(u.preventDefault(),y(!1),f("inbox"),requestAnimationFrame(()=>Le.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(u.key)&&e.rows.length&&ze.current?.contains(u.target)&&(u.preventDefault(),At(ee+(["j","ArrowDown"].includes(u.key)?1:-1)))}},children:[(0,b.jsxs)("header",{className:"kp-bar",children:[C?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{f("inbox"),requestAnimationFrame(()=>At(ee))},children:[(0,b.jsx)(V,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(fe,{icon:"panel",label:k?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(V,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:u=>{e.setScope(u.target.value),f("inbox"),y(!1)},children:[(0,b.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(u=>(0,b.jsx)("option",{value:u,children:u},u))}),(0,b.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:pe.filter(u=>!e.settings.watchedLists.includes(u)).map(u=>(0,b.jsx)("option",{value:u,children:u},u))})]}),(0,b.jsx)(V,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(V,{name:"search"}),(0,b.jsx)("input",{ref:Le,list:"kp-search-history",onKeyDown:u=>{if(!u.nativeEvent.isComposing)if(u.key==="Escape")Re.current=void 0,e.applyQuery("");else if(u.key==="Enter"){u.preventDefault();let E=e.draft.trim();e.loadedKey===e.listKey&&E===e.query&&!e.busy?e.rows[0]&&mt(e.rows[0]):(Re.current=E,e.applyQuery(E))}else u.key==="ArrowDown"&&(u.preventDefault(),At(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:u=>{Re.current=void 0,e.setDraft(u.target.value),f("inbox"),y(!1)}}),(0,b.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(u=>(0,b.jsx)("option",{value:u},u))}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(fe,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>p("filter")}),(0,b.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,b.jsx)(fe,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Mn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:$e})}),(0,b.jsx)(fe,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>p("settings")}),(0,b.jsx)(fe,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>p("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:A,onBlur:u=>{u.currentTarget.contains(u.relatedTarget)||Ne()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,b.jsx)(V,{name:"more"}),e.syncing&&(0,b.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("filter")},children:[(0,b.jsx)(V,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{Ne(),$e()},children:[(0,b.jsx)(V,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("settings")},children:[(0,b.jsx)(V,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ne(),p("shortcuts")},children:[(0,b.jsx)(V,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:j,className:"kp-ai-toggle","aria-expanded":Qe,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!Z||S!==Z&&!(C&&h==="inbox"),onClick:()=>{Qe?J():(f("mail"),I(Z))},children:[(0,b.jsx)(V,{name:Qe?"ideaOn":"idea",size:16}),(0,b.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(Fe,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,b.jsx)(V,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:u=>{u&&(u.inert=!C&&k)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")],["watch","bell",n("\u5173\u6CE8","Watched")]].map(([u,E,ne])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===u,onClick:()=>e.setFilter(u),children:[(0,b.jsx)(V,{name:E,size:14}),ne]},u)),e.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:Oe,"aria-expanded":Ee,onClick:()=>at(!Ee),children:[n("\u89C6\u56FE","Views")," ",(0,b.jsx)(V,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,b.jsx)(fe,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!He,onClick:()=>{e.markAllRead()}}),(0,b.jsx)(fe,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(u=>!u)})]}),(0,b.jsx)(wt,{open:Ee&&e.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:e.views.map(u=>(0,b.jsx)("button",{onClick:()=>{e.setMode(u.mode??"topic"),e.setScope(u.scope??""),e.setFilter(u.readFilter??"all"),e.applyQuery(u.query),at(!1),Oe.current?.focus({preventScroll:!0})},children:u.name},u.id))})}),(it.author||it.type||it.since||e.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(u=>it[u]).map(u=>(0,b.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(on({...it,[u]:""})),children:[it[u]," \xD7"]},u)),e.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,u])=>!u.error).map(([u])=>u).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:e.searchingList?n("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):n("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:e.cancelSearch,children:n("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:ze,onScroll:u=>{De.current===void 0&&Ue.current.set(e.listKey,u.currentTarget.scrollTop)},children:[e.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,b.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),de.rows.map((u,E)=>{let ne=u.memberIds??[u.id],ke=ne.some(me=>e.flags.favorite[me.toLowerCase()]),_e=ne.some(me=>!e.flags.read?.[me.toLowerCase()]),Me=ne.some(me=>{let U=e.flags.watch?.[me.toLowerCase()];return U!==void 0&&u.date>U}),Ze=xe(u.date),Lt=Ze.heading,Nt=u===de.nested,zt=!Nt&&Et!==Lt;Nt||(Et=Lt);let Tt=u.activity?.revision,D=u.activity?.reply,te=(0,b.jsx)(en,{type:u.type,t:n,version:u.version});return(0,b.jsxs)("div",{children:[zt&&(0,b.jsxs)("div",{className:"kp-day",children:[Lt," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":E,tabIndex:E===Math.min(ee,de.rows.length-1)?0:-1,onFocus:()=>et(E),className:"kp-mail-row","data-kind":u.type,"data-series-child":Nt||void 0,"data-unread":_e||void 0,"aria-current":de.current===E,onClick:()=>mt(u),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[_e&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&te,(0,b.jsx)("strong",{title:u.title,children:u.title})]}),!e.compact&&u.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[u.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),u.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),u.preview]}),!e.compact&&u.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+u.filePath,children:[(0,b.jsx)(V,{name:"files",size:12}),u.fileCountLabel&&u.fileCountLabel!=="1"&&(0,b.jsx)("span",{children:n(u.fileCountLabel+" \u4E2A\u6587\u4EF6",u.fileCountLabel+" files")}),(0,b.jsx)("code",{children:u.filePath.split("/").pop()}),u.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",u.additions]}),u.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",u.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(u.parts??0)>1&&(0,b.jsx)("span",{children:n(u.parts+" \u4E2A\u8865\u4E01",u.parts+" patches")}),!e.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:u.list}),e.compact&&te,(0,b.jsxs)("span",{className:"kp-row-author",children:[u.lastAuthor?(e.compact?"":u.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+u.lastAuthor:u.author,!e.compact&&!u.preview&&!u.filePath&&!u.lastAuthor&&u.authorEmail&&u.authorEmail!==u.author&&" <"+u.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),Me&&(0,b.jsx)("span",{className:"kp-watch-new",title:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")}),ke&&(0,b.jsx)(V,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:Ze.iso,title:Ze.full,children:Ze.label}),u.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(V,{name:"reply",size:12}),u.replies]})]})]}),e.filter==="favorite"&&(Tt||D)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[Tt&&(0,b.jsxs)("button",{onClick:()=>ot(u,Tt),children:[(0,b.jsx)(V,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Tt.version]}),D&&(0,b.jsxs)("button",{title:D.excerpt||D.title,onClick:()=>ot(u,D),children:[(0,b.jsx)(V,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+D.author,D.excerpt&&" \xB7 "+D.excerpt]})]})]})]},u.key)}),!e.rows.length&&(e.busy||e.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(u,E)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},E)),(0,b.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?n("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:vt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:$e,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!C&&!k&&(0,b.jsx)(mn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Ye.inboxMax,size:Ye.inbox,resize:pt,dragging:l}),(0,b.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:ge&&C!==void 0&&(R||!C||h==="mail")?H.map((u,E)=>(0,b.jsx)("div",{className:"kp-route",hidden:E!==H.length-1,children:(0,b.jsx)(sr,{id:u.id,compareFrom:u.compareFrom,openLetter:!!u.activityVisit&&!u.compareFrom,active:E===H.length-1,onReady:x,aiOpen:Qe&&E===H.length-1,closeAi:J,overlay:Ye.overlay,parent:E>0?H[E-1]?.title:void 0,back:Ge,divider:Qe&&!Ye.overlay&&E===H.length-1?(0,b.jsx)(mn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Ye.ai,min:240,max:Ye.aiMax,resize:Ot,dragging:l}):null,row:ge,box:e,t:n,locale:d,notify:Se,select:tt,selectPart:ne=>tt(ne.id,ne.baseSubject,Kt({kind:"mail",summary:ne,favorite:!1,replyCount:0,isReply:!!ne.inReplyTo}))})},JSON.stringify([u.id,u.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(V,{name:"envelope",size:36}),(0,b.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(Bn,{boot:r,knownLists:pe,box:e,t:n,close:()=>p(void 0)}),s==="filter"&&(0,b.jsx)(On,{boot:r,box:e,t:n,close:()=>p(void 0)}),s==="shortcuts"&&(0,b.jsx)(_t,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>p(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Ve.map(u=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:u.keys.map(E=>(0,b.jsx)("kbd",{children:E},E))}),(0,b.jsx)("dd",{children:u.label})]},u.keys.join("+")+u.label))})}),dt&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:dt})]})}function dr(){return{inject:["slots","locale"],apply(r){let t=Ln(r),i=()=>(0,wn.createElement)(cr,{useLocale:t.useLocale}),a=({size:e=19}={})=>(0,wn.createElement)(V,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(t.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var ea=dr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
