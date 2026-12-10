/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var fn=Object.defineProperty;var yr=Object.getOwnPropertyDescriptor;var xr=Object.getOwnPropertyNames;var wr=Object.prototype.hasOwnProperty;var Cr=(n,t)=>{for(var a in t)fn(n,a,{get:t[a],enumerable:!0})},Lr=(n,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of xr(t))!wr.call(n,e)&&e!==a&&fn(n,e,{get:()=>t[e],enumerable:!(i=yr(t,e))||i.enumerable});return n};var Mr=n=>Lr(fn({},"__esModule",{value:!0}),n);var di={};Cr(di,{plugin:()=>ci});module.exports=Mr(di);var Sn=require("react");var qt=require("react");function Tn(n){let t=r=>n.locale.subscribe(r),a=()=>n.locale.getSnapshot();function i(r="auto"){let d=(0,qt.useSyncExternalStore)(t,a,a),o=typeof d?.active=="string"?d.active:"en",s=String(r==="auto"?o:r).toLowerCase().startsWith("zh");return(0,qt.useCallback)((m,h)=>s?m:h,[s])}function e(r="auto"){let d=(0,qt.useSyncExternalStore)(t,a,a),o=typeof d?.active=="string"?d.active:"en",s=String(r==="auto"?o:r).toLowerCase().startsWith("zh");return{t:(0,qt.useCallback)((h,u)=>s?h:u,[s]),locale:s?"zh":"en"}}return{useT:i,useLocale:e,localeSnapshot:a}}function Rn(n,t,a=Date.now()){if(!n||!Number.isFinite(n))return"\u2014";let i=a-n;if(i<0)return t("\u521A\u521A","just now");let e=Math.floor(i/6e4);if(e<1)return t("\u521A\u521A","just now");if(e<60)return t(`${e} \u5206\u949F\u524D`,`${e}m ago`);let r=Math.floor(e/60);if(r<24)return t(`${r} \u5C0F\u65F6\u524D`,`${r}h ago`);let d=Math.floor(r/24);return d===1?t("\u6628\u5929","yesterday"):d<30?t(`${d} \u5929\u524D`,`${d}d ago`):Sr(n)}function Sr(n){if(!n||!Number.isFinite(n))return"\u2014";let t=new Date(n),a=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${a(t.getMonth()+1)}-${a(t.getDate())}`}function Mt(n,t="zh"){if(!n||!Number.isFinite(n))return"\u2014";let a=new Date(n);try{return a.toLocaleString(t==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return a.toISOString()}}function $t(n){return!Number.isFinite(n)||n<0?"0 B":n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KiB`:`${(n/(1024*1024)).toFixed(1)} MiB`}var X=require("react");var Nr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,Tr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Rr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function In(n){let t=n.toLowerCase(),a=t.split("/").pop()??t;return/\.(c|h)$/.test(a)?"c":/\.(cc|cpp|hpp|cxx)$/.test(a)?"cpp":/\.(rs)$/.test(a)?"rust":/\.(py)$/.test(a)?"python":/\.(sh)$/.test(a)?"sh":a==="kconfig"||/\.(mk)$/.test(a)||a==="makefile"?"make":/\.(yaml|yml)$/.test(a)?"yaml":/\.(json)$/.test(a)?"json":/\.(ts|tsx|js|jsx)$/.test(a)?"javascript":(/\.(md|rst|txt)$/.test(a),"text")}function Dn(n){let t=n.trim();return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),t==="/dev/null"?t:t.startsWith("a/")||t.startsWith("b/")?t.slice(2):t}function Ir(n){let t=n.replace(/\r\n/g,`
`).split(`
`),a=-1;for(let d=0;d<t.length;d+=1){if(/^diff --git /.test(t[d])){a=d;break}if(/^--- /.test(t[d])&&d+2<t.length&&/^\+\+\+ /.test(t[d+1])&&/^@@ /.test(t[d+2])){a=d;break}}if(a<0){let d=t.findIndex(o=>/^@@ -\d/.test(o));if(d>=0){let o=d;for(;o>0&&(/^--- /.test(t[o-1])||/^\+\+\+ /.test(t[o-1]));)o-=1;a=o}}if(a<0)return{diffText:"",commitMessage:n.trim()};let i=t.slice(0,a).join(`
`),e=t.slice(a).join(`
`),r=[];for(let d of i.split(`
`)){if(/^---\s*$/.test(d))break;r.push(d)}return{diffText:e,commitMessage:r.join(`
`).trim()}}function Dr(n){let t={},i=(n.split(/^diff --git /m)[0]??n).split(`
`);for(let e of i){let r=Nr.exec(e.trim());if(r===null)continue;let d=r[1];if(!Tr.has(d.toLowerCase()))continue;let o=Rr[d.toLowerCase()]??d;t[o]===void 0&&(t[o]=[]),t[o].includes(r[2].trim())||t[o].push(r[2].trim())}return t}function Pr(n){let t='^diff --git "a/(.+)" "b/(.+)"$',a=new RegExp(t).exec(n);if(a!==null)return{oldPath:a[1],newPath:a[2]};let i=/^diff --git a\/(.+) b\/(.+)$/.exec(n);if(i!==null){let e=i[1],r=i[2];if(e===r)return{oldPath:e,newPath:r};let o=n.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),r=o.slice(1).join(" b/"),{oldPath:e,newPath:r}):{oldPath:e,newPath:r}}}function Pn(n){let t=(n??"").replace(/\r\n/g,`
`),{diffText:a,commitMessage:i}=Ir(t),e=Dr(t);if(!(a.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:""};let d=15e5,o=a.length>d,s=(o?a.slice(0,d):a).split(`
`),m=[],h,u,k=0,y=0,w=!1,T=!1,E=()=>{h!==void 0&&m.push(h),h=void 0,u=void 0},C=(N,l)=>{E();let f=l==="/dev/null"?N:l,R={oldPath:N,newPath:l,path:f,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:In(f)};return h=R,w=!1,T=!1,R};for(let N=0;N<s.length;N+=1){let l=s[N];if(l.startsWith("diff --git ")){let S=Pr(l),O=S?.oldPath??"unknown",Z=S?.newPath??"unknown";C(O,Z).headerLines.push(l);continue}if(l.startsWith("--- ")&&N+1<s.length&&s[N+1].startsWith("+++ ")){let S=Dn(l.slice(4).split("	")[0]),O=Dn(s[N+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!T?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&S==="/dev/null"?h.oldPath:S,h.newPath=O,h.path=O==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:S:O,h.language=In(h.path)):C(S,O),T=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(l),h.headerLines.push(s[N+1])),N+=1;continue}if(h===void 0)if(/^@@ -\d/.test(l))C("unknown","unknown");else continue;let f=h;if(f===void 0)continue;if(l.startsWith("new file mode")){f.status="added",f.headerLines.push(l);continue}if(l.startsWith("deleted file mode")){f.status="removed",f.headerLines.push(l);continue}if(l.startsWith("rename from ")){f.status="renamed",f.oldPath=l.slice(12).trim(),f.headerLines.push(l);continue}if(l.startsWith("rename to ")){f.status="renamed",f.newPath=l.slice(10).trim(),f.path=f.newPath,f.headerLines.push(l);continue}if(l.startsWith("copy from ")){f.status="copied",f.oldPath=l.slice(10).trim(),f.headerLines.push(l);continue}if(l.startsWith("copy to ")){f.status="copied",f.newPath=l.slice(8).trim(),f.path=f.newPath,f.headerLines.push(l);continue}if(l.startsWith("GIT binary patch")||l.startsWith("Binary files ")&&l.endsWith(" differ")){f.isBinary=!0,f.status="binary",f.headerLines.push(l),w=!0;continue}if(w){f.headerLines.length<40&&f.headerLines.push(l);continue}if(l.startsWith("index ")||l.startsWith("similarity index ")||l.startsWith("dissimilarity index ")||l.startsWith("old mode ")||l.startsWith("new mode ")){f.headerLines.push(l);continue}let R=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(l);if(R!==null){u={oldStart:Number(R[1]),oldLines:R[2]===void 0?1:Number(R[2]),newStart:Number(R[3]),newLines:R[4]===void 0?1:Number(R[4]),header:R[5].trim(),lines:[]},f.hunks.push(u),k=u.oldStart,y=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&y>=u.newStart+u.newLines&&!l.startsWith("\\")){u=void 0;continue}if(l.startsWith("+")&&!l.startsWith("+++ ")){let S=l.slice(1);u.lines.push({type:"+",text:S,newNo:y}),y+=1,f.additions+=1}else if(l.startsWith("-")&&!l.startsWith("--- ")){let S=l.slice(1);u.lines.push({type:"-",text:S,oldNo:k}),k+=1,f.deletions+=1}else if(l.startsWith(" ")){let S=l.slice(1);u.lines.push({type:" ",text:S,oldNo:k,newNo:y}),k+=1,y+=1}else l.startsWith("\\")?u.lines.push({type:"\\",text:l.slice(1).trim()}):l===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:y}),k+=1,y+=1)}}E();let D=new Map;for(let N of m){let l=D.get(N.path);if(!l){D.set(N.path,N);continue}l.hunks.push(...N.hunks),l.headerLines.push(...N.headerLines),l.additions+=N.additions,l.deletions+=N.deletions,l.isBinary||=N.isBinary}let Y=[...D.values()],B=0,_=0;for(let N of Y)B+=N.additions,_+=N.deletions,N.status==="added"&&(N.oldPath="/dev/null"),N.status==="removed"&&(N.newPath="/dev/null"),N.isBinary&&(N.language="binary");for(let N of Y)N.status==="modified"&&N.hunks.length===0&&N.headerLines.some(l=>l.startsWith("rename from"))&&(N.status="renamed");return{isPatch:!0,files:Y,additions:B,deletions:_,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:a,...o?{truncated:!0}:{}}}function An(n){let t=n.mail;if(!t?.patch?.isPatch||(t.parserVersion??0)>=3)return n;let a=t.patch.files.map(o=>o.path);if(new Set(a).size===a.length)return n;let i=t.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of i.matchAll(e)){let c=o.index+o[0].length,s=i.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===t.id.toLowerCase()){i=i.slice(0,o.index);break}}let r=Pn(i);if(!r.isPatch)return n;let d={files:r.files.map(o=>o.path),additions:r.additions,deletions:r.deletions};return{...n,summary:{...n.summary,...d},mail:{...t,...d,bodyText:i,patch:r}}}var Tt=class extends Error{code;detail;constructor(t,a="lore-lens/error",i){super(t),this.name="ApiError",this.code=a,this.detail=i}};async function Ar(n,t){let a=await n.text(),i;try{i=JSON.parse(a)}catch{throw new Tt(`Lore Lens RPC ${t} returned HTTP ${n.status}`,"lore-lens/http")}if(!i||i.ok!==!0){let e=i&&"error"in i?i.error:void 0;throw new Tt(e?.message??`Lore Lens RPC ${t} failed`,e?.code??"lore-lens/rpc")}return i.value}async function ce(n,t={},a){let i;try{i=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:n,params:t}),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let r=e instanceof Error?e.message:String(e);throw new Tt(`Unable to reach Lore Lens backend: ${r}`,"lore-lens/network",r)}return Ar(i,n)}async function lt(n,t){return An(await ce("mail.get",n,t))}async function Ft(n,t,a){let i;try{i=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let m=s instanceof Error?s.message:String(s);throw new Tt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!i.ok||!i.body){let s=await i.text().catch(()=>""),m=`AI request failed with HTTP ${i.status}`,h="ai/http";try{let u=JSON.parse(s);u.error?.message&&(m=u.error.message),u.error?.code&&(h=u.error.code)}catch{s.trim()!==""&&(m=s.trim().slice(0,400))}t.onError?.({code:h,message:m});return}let e=i.body.getReader(),r=new TextDecoder,d="",o=!1,c=s=>{let m="message",h=[];for(let k of s.split(`
`)){let y=k.replace(/\r$/,"");y.startsWith("event:")?m=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}m==="meta"?t.onMeta?.(u):m==="delta"?t.onDelta?.(typeof u.text=="string"?u.text:""):m==="done"?(o=!0,t.onDone?.(u)):m==="error"&&(o=!0,t.onError?.(u))};try{for(;;){let{done:s,value:m}=await e.read();if(s)break;d+=r.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(d))!==null;){let u=d.slice(0,h.index);d=d.slice(h.index+h[0].length),c(u)}}d+=r.decode(),d.trim()&&c(d),!o&&!a?.aborted&&t.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;t.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function Jt(n,t,a="text/plain;charset=utf-8"){let i=new Blob([t],{type:a}),e=URL.createObjectURL(i),r=document.createElement("a");r.href=e,r.download=n,r.rel="noopener",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function wt(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{let t=document.createElement("textarea");t.value=n,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a}catch{return!1}}var St=require("react");var En={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var Me=require("react/jsx-runtime");function q({name:n,size:t=16,filled:a=!1}){let i=En[n];return(0,Me.jsx)("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 24 24",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:i.map((e,r)=>e.tag==="circle"?(0,Me.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):e.tag==="ellipse"?(0,Me.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):(0,Me.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},r))})}function Ue({children:n,title:t}){return(0,Me.jsxs)("summary",{className:"kp-disclosure",title:t,children:[(0,Me.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Me.jsx)(q,{name:"right",size:15})}),n]})}function Vt({expanded:n,onClick:t,children:a}){return(0,Me.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":n,onClick:t,children:(0,Me.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Me.jsx)(q,{name:"right",size:13}),a]})})}function Ct({open:n,children:t}){let a=(0,St.useRef)(null),[i,e]=(0,St.useState)(n);return(0,St.useLayoutEffect)(()=>{let r=a.current;if(r.inert=!n,n){e(!0);return}if(!i)return;let d=r.getAnimations?.()??[];if(!d.length){e(!1);return}let o=!1;return Promise.allSettled(d.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[n,i]),(0,Me.jsx)("div",{ref:a,className:"kp-reveal","data-open":n,"aria-hidden":!n,children:(0,Me.jsx)("div",{children:(n||i)&&t})})}function xe({icon:n,label:t,className:a,onClick:i,active:e,expanded:r,disabled:d,count:o,type:c="button"}){return(0,Me.jsxs)("button",{type:c,className:"kp-tool"+(a?" "+a:""),"aria-label":o?t+" ("+o+")":t,title:o?t+" ("+o+")":t,"aria-pressed":e,"aria-expanded":r,disabled:d,onClick:i,children:[(0,Me.jsx)(q,{name:n,filled:n==="star"&&e}),o!==void 0&&o>0&&(0,Me.jsx)("small",{"aria-hidden":"true",children:o})]})}function _t({title:n,closeLabel:t="Close",close:a,children:i}){let e=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let r=e.current;return r.showModal(),()=>r.close()},[]),(0,Me.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":n,onCancel:a,onClick:r=>{r.target===e.current&&a()},children:(0,Me.jsxs)("div",{children:[(0,Me.jsxs)("header",{children:[(0,Me.jsx)("h2",{children:n}),(0,Me.jsx)(xe,{label:t,icon:"close",onClick:a})]}),i]})})}var Er={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function en({type:n,t,version:a}){return(0,Me.jsxs)("span",{className:"kp-kind-label","data-kind":n,children:[(0,Me.jsx)(q,{name:Er[n],size:13}),zr(n,t),a?" v"+a:""]})}function zr(n,t){switch(n){case"patch":return t("\u8865\u4E01","Patch");case"rfc":return t("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return t("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return t("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return t("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return t("\u8BC4\u5BA1","Review");default:return t("\u8BA8\u8BBA","Discussion")}}var jr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function mn(n,t,a){let i=n===void 0?void 0:jr[n];return i!==void 0?a?a(i[0],i[1]):i[1]:t}function de(n,t){if(n instanceof Tt){if(n.code==="lore-lens/network"){let a=n.detail??n.message;return t?t(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${a}`,`Cannot reach Lore Lens backend: ${a}`):n.message}return mn(n.code,n.message,t)}return n instanceof Error?n.message:String(n)}function Hr(n,t){if(!n)return;let a=n.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(a&&!a.startsWith(">")&&a.toLowerCase()!==t.toLowerCase())return a.length>240?a.slice(0,239).trimEnd()+"\u2026":a}function Ut(n){let t=n.kind==="topic"?n:n.summary,a=t.baseSubject||t.subject,i=Hr(t.excerpt,a),e;if(n.kind==="topic"){let r=n.messages.find(d=>d.id===n.latestId);if(i&&r?.inReplyTo&&r.id!==n.rootId&&r.excerpt===t.excerpt&&(e="reply"),!i){let d=n.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==a);d&&(i=d.baseSubject,e="part")}}return{activity:n.activity,preview:i,previewSource:e,filePath:t.files?.[0],fileCountLabel:n.kind==="topic"&&!n.fileCount&&n.files?.length===40?"40+":String(n.kind==="topic"&&n.fileCount||t.files?.length||0),additions:t.additions,deletions:t.deletions,authorEmail:t.fromEmail,memberIds:n.kind==="topic"?n.memberIds??[...new Set([n.rootId,...n.messages.map(r=>r.id),...(n.parts??[]).map(r=>r.id)])]:[n.summary.id],matchId:n.kind==="topic"?n.latestId:n.summary.id,lastAuthor:n.kind==="topic"&&n.latestId!==n.rootId?n.messages.find(r=>r.id===n.latestId)?.fromName:void 0,favorite:n.favorite,key:n.kind==="topic"?n.key:n.summary.id,id:n.kind==="topic"?n.rootId:n.summary.id,list:t.list,title:a,author:t.fromName||t.fromEmail,date:t.date,type:t.type,version:t.patchVersion,parts:t.patchTotal,replies:n.replyCount}}function zn(n){return{rows:n.items.map(Ut),cursor:n.nextCursor,hasMore:n.hasMore,pending:n.pendingNew,olderError:n.olderError}}function hn(n){let t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())}`}function jn(n,t){let a=hn(n),i=new Date(n);i.setDate(i.getDate()-1);let e=hn(i),r=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return d=>{let o=new Date(d);if(!d||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=hn(o),s=c===a?t==="zh"?"\u4ECA\u5929":"Today":c===e?t==="zh"?"\u6628\u5929":"Yesterday":c,m=r.format(o);return{heading:s,label:c===a||c===e?s+" "+m:c,full:c+" "+m,iso:o.toISOString()}}}function Kt(n,t,a){return Math.round(Math.max(t,Math.min(n,a)))}function Hn(n,t,a,i,e){let r=Math.max(0,n-30),o=n<=730||r<600+(t?0:240),c=a&&!o,s=Math.max(240,Math.min(520,r-360-(c?240:0))),m=Kt(i??n*.31,240,s),h=r-(t?0:m),u=Math.max(240,Math.min(480,h-360)),k=Kt(e??h*.32,240,u);return{inbox:m,ai:k,overlay:o,aiMax:u,inboxMax:c?Math.min(s,r-360-k):s}}var tn=require("react");var qn=require("react/jsx-runtime");function gn({label:n,size:t,min:a,max:i,reverse:e=!1,resize:r,dragging:d}){let o=(0,tn.useRef)();(0,tn.useEffect)(()=>()=>{o.current&&d(!1)},[d]);function c(){let s=o.current;s&&(o.current=void 0,r(s.last,!0),d(!1))}return(0,qn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":n,title:n,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":a,"aria-valuemax":i,"aria-valuenow":t,"aria-valuetext":t+" px",onDoubleClick:()=>r(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:t,last:t},d(!0))},onPointerMove:s=>{let m=o.current;!m||m.id!==s.pointerId||(m.last=Kt(m.start+(e?-1:1)*(s.clientX-m.x),a,i),r(m.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&c()},onLostPointerCapture:c,onKeyDown:s=>{let m=s.shiftKey?32:12,h=e?-1:1,u;if(s.key==="Home")u=a;else if(s.key==="End")u=i;else if(s.key==="ArrowLeft")u=t-m*h;else if(s.key==="ArrowRight")u=t+m*h;else return;s.preventDefault(),r(Kt(u,a,i),!0)}})}var nn=require("react");function Fn(){let n,t=!1,a=0,i=!1,e=-1/0;function r(o){t=o.scrollTop<=1,a=0,n=void 0,i=!1}function d(o,c,s){if(!o||i||c.clientHeight<=0)return;let m=o<0?"newer":"older";if(n!==m&&(a=0),n=m,a=(m==="newer"?t&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?a+Math.abs(o):0,!(a<s))return i=!0,m}return{beginTouch(o){r(o),e=-1/0},touch(o,c){return d(o,c,42)},wheel(o,c,s){let m=o<0?"newer":"older";return(s-e>180||n&&n!==m)&&r(c),e=s,d(o,c,24)}}}function Wn(n,t,a){let i=(0,nn.useRef)(a);i.current=a,(0,nn.useEffect)(()=>{let e=n.current;if(!e)return;let r=Fn(),d;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let y=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,w=r.wheel(k.deltaY*y,e,k.timeStamp);w&&i.current(w)}function c(k){let y=k.touches[0];d=k.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,d&&r.beginTouch(e)}function s(k){if(!d||!k||k.identifier!==d.id)return;let y=d.lastY-k.clientY;if(d.lastY=k.clientY,Math.abs(k.clientX-d.x)>Math.abs(k.clientY-d.y))return;let w=r.touch(y,e);w&&i.current(w)}function m(k){if(k.touches.length!==1){d=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),d=void 0}function u(){d=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",u),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",u)}},[n,t])}function rn(n){return n==="favorite"||n==="patch"||n==="unread"||n==="watch"?n:"all"}var V=require("react");var Bn="lore-lens/",Fr="kernel-post/";function Oe(n,t){try{let a=localStorage.getItem(Bn+n)??localStorage.getItem(Fr+n);return a===null?t:JSON.parse(a)??t}catch{return t}}function Re(n,t){try{localStorage.setItem(Bn+n,JSON.stringify(t))}catch{}}function an(n,t){return[(n.baseSubject||n.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",n.patchVersion&&"v"+n.patchVersion,n.patchIndex!==void 0&&String(n.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+t}function Qt(n){let t={text:n,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(n))return t;let a=[];for(let i of n.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(i);if(e){let r=e[1],d=e[2]??e[3];if(!t[r]&&(r==="author"||(r==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(d))){t[r]=d;continue}}a.push(i)}return t.text=a.join(" "),t}function on(n){let t=[n.author.trim()&&'author:"'+n.author.trim().replace(/"/g,"")+'"',n.type&&"type:"+n.type,n.since&&"since:"+n.since].filter(Boolean);return[t.length&&/\bOR\b/i.test(n.text)?"("+n.text+")":n.text,...t].filter(Boolean).join(" ").trim()}function Wr(n){let t={...n,...Oe("view/"+n.id,{})};return{...t,query:t.query,readFilter:rn(t.readFilter)}}function Yt(n){return n.filter(t=>!t.builtin).map(Wr)}function On(n,t,a=8){let i=t.trim();return i===""?n.slice(0,a):[i,...n.filter(e=>e!==i)].slice(0,a)}function sn(n){ce("ui.save",n).catch(()=>{})}function $n(n,t=de){let[a,i]=(0,V.useState)(n.settings),[e,r]=(0,V.useState)(n.ui.selectedList||""),[d,o]=(0,V.useState)(rn(n.ui.readFilter)),[c,s]=(0,V.useState)(n.ui.searchQuery||""),[m,h]=(0,V.useState)(c),[u,k]=(0,V.useState)(n.ui.listMode||a.listMode),[y,w]=(0,V.useState)(n.ui.compact===!0),[T,E]=(0,V.useState)(()=>({favorite:n.flags.favorite??{},read:n.flags.read??{},watch:n.flags.watch??{}})),[C,D]=(0,V.useState)([]),[Y]=(0,V.useState)(()=>Oe("reading",void 0)),[B,_]=(0,V.useState)(Y?.row),[N,l]=(0,V.useState)(n.ui.diffMode||n.settings.diffMode),[f,R]=(0,V.useState)(Yt(n.views)),[S,O]=(0,V.useState)(n.sync),[Z,x]=(0,V.useState)({}),[H,J]=(0,V.useState)({}),[g,A]=(0,V.useState)("list"),ge=(0,V.useRef)(),ae=(0,V.useRef)(new Map),Ze=(0,V.useRef)(C);Ze.current=C;let Le=(0,V.useRef)(!0),[De,M]=(0,V.useState)(0),[G,ne]=(0,V.useState)(!1),[ee,Ae]=(0,V.useState)(!1),[it,bt]=(0,V.useState)(""),[vt,Pe]=(0,V.useState)(""),[$e,fe]=(0,V.useState)(""),[ke,Ce]=(0,V.useState)([]),[z,te]=(0,V.useState)(!1),[ye,me]=(0,V.useState)(n.sync.pendingNew),[Qe,Xe]=(0,V.useState)(n.sync.lastSyncAt),[Je,dt]=(0,V.useState)(!1),[Bt,nt]=(0,V.useState)(),[et,at]=(0,V.useState)(!1),[Ee,ft]=(0,V.useState)(()=>{let Q=Oe("search-history",[]);return Array.isArray(Q)?Q.filter(K=>typeof K=="string").slice(0,8):[]}),ot=(0,V.useRef)(),Pt=(0,V.useRef)(n.ui.selectedId),yt=(0,V.useRef)(),Ye=(0,V.useRef)(),ze=(0,V.useRef)(),Ge=(0,V.useRef)(),Lt=(0,V.useRef)(),Ve=(0,V.useRef)(!0),Te=JSON.stringify([e,c,u,d]),_e=(0,V.useRef)(Te);_e.current=Te,(0,V.useEffect)(()=>{let Q=setTimeout(()=>s(m.trim()),240);return()=>clearTimeout(Q)},[m]);let zt=Q=>{h(Q),s(Q.trim()),At(Q)};function At(Q){Q.trim()!==""&&ft(K=>{let $=On(K,Q);return Re("search-history",$),$})}(0,V.useEffect)(()=>{sn({selectedList:e,searchQuery:c,readFilter:d,listMode:u,compact:y})},[e,c,d,u,y]);let mt=(0,V.useCallback)(async(Q=!1,K=!1)=>{if(Q&&(ze.current||Ye.current||!ot.current))return;ze.current?.abort();let $=new AbortController;ze.current=$,ne(!0),Pe("");try{async function ie(qe,gt){let st=await ce("list.query",{projection:"reader-v3",list:e,query:c,mode:u,readFilter:d,limit:a.pageSize,cursor:qe,loadOlder:gt,includeNew:!1},$.signal);return"rows"in st?st:zn(st)}let U=await ie(Q?ot.current:null,Q);if($.signal.aborted||_e.current!==Te)return;let he=ae.current.get(Te),Be=[...U.rows],He=K&&he?.rows[0],xt=new Set;for(;He&&U.cursor&&U.rows.length&&!xt.has(U.cursor);){let qe=U.rows[U.rows.length-1];if(qe.date<He.date||qe.date===He.date&&qe.key.localeCompare(He.key)>=0)break;if(xt.add(U.cursor),U=await ie(U.cursor,!1),$.signal.aborted||_e.current!==Te)return;Be.push(...U.rows)}let jt=he?.rows??[],Ht=K&&jt.length>0,Xt=new Map((Q||Ht?jt:[]).map(qe=>[qe.key,qe]));for(let qe of Be)Xt.set(qe.key,qe);let Ot=[...Xt.values()].sort((qe,gt)=>gt.date-qe.date||qe.key.localeCompare(gt.key));if(Q&&!Be.length&&U.olderError)return A("older"),Pe(U.olderError),!1;let un=Ht?he?.cursor:U.cursor,Nn=Ht?he.more:U.hasMore&&!!un;if(ot.current=un,ae.current.set(Te,{rows:Ot,cursor:un,more:Nn}),ae.current.size>12&&ae.current.delete(ae.current.keys().next().value),D(Ot),bt(Te),Ae(Nn),me(U.pending),Le.current){Le.current=!1;let qe=Pt.current;if(!Y?.row&&qe&&!Ot.some(gt=>gt.id===qe)){let gt=await ce("mail.get",{id:qe,fetch:!1},$.signal);if(!$.signal.aborted&&gt.mail){let st=gt.summary;_(vr=>vr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!Y?.row&&!c&&d==="all"&&_(gt=>gt??Ot.find(st=>st.id===qe)??Ot[0])}return!0}catch(ie){$.signal.aborted||(A(Q?"older":"list"),Pe(t(ie)))}finally{ze.current===$&&(ze.current=void 0,ne(!1))}},[e,c,d,u,a.pageSize,a.hideBots,Te,Y,t]);(0,V.useEffect)(()=>{Ye.current?.abort(),Ye.current=void 0;let Q=ae.current.get(Te);D(Q?.rows??[]),bt(Q?Te:""),Ae(Q?.more??!1),ot.current=Q?.cursor,Ge.current?.abort(),Ge.current=void 0,J({}),dt(!1),nt(void 0),at(!1)},[Te]),(0,V.useEffect)(()=>(mt(!1,!!ae.current.get(Te)),()=>ze.current?.abort()),[mt,De]),(0,V.useEffect)(()=>{B&&sn({selectedId:B.id})},[B?.id]);let p=e?[e]:a.watchedLists;async function j(Q=!1){if(!c||Ge.current)return;let K=new AbortController;Ge.current=K,dt(!0),nt(void 0),Pe(""),At(c);let $={...H};try{for(let U of p){if(K.signal.aborted)return;if(!(Q&&!$[U]?.error)&&!($[U]&&!$[U].error&&$[U].next===void 0)){nt(U);try{let he=await ce("search.remote",{query:c,lists:[U],offset:$[U]?.next??0,limit:a.pageSize},K.signal);if(K.signal.aborted)return;if(he.error)throw new Error(he.error);$[U]={next:he.nextOffset}}catch(he){if(K.signal.aborted)return;$[U]={next:$[U]?.next??0,error:t(he)}}if(K.signal.aborted)return;J({...$})}}if(K.signal.aborted)return;let ie=p.filter(U=>$[U]?.error);at(p.every(U=>!!$[U]&&!$[U].error&&$[U].next===void 0)),dt(!1),Ge.current=void 0,await mt(!1,!0),ie.length&&_e.current===Te&&(A("remote"),Pe(ie.map(U=>U+" \xB7 "+$[U].error).join(" | ")))}finally{Ge.current===K&&(Ge.current=void 0,Ve.current&&(dt(!1),nt(void 0)))}}let oe=(0,V.useCallback)(()=>{Ge.current?.abort(),Ge.current=void 0,dt(!1),nt(void 0),at(!1)},[]),pe=(0,V.useCallback)(Q=>{if(yt.current)return yt.current;let K=new AbortController;Lt.current=K,te(!0);let $=Q??[...new Set([...a.watchedLists,...e?[e]:[]])],ie=ce("sync.run",{lists:$},K.signal).then(U=>{if(K.signal.aborted)return;fe(U.errors.join(" \xB7 "));let he=$.filter(He=>U.errors.some(xt=>xt.startsWith(He+":")));Ce(U.errors.length===0?[]:he.length>0?he:$),O(U.status),x(He=>{let xt={...He};for(let jt of $){delete xt[jt];let Ht=U.errors.find(Xt=>Xt.startsWith(jt+":"));Ht&&(xt[jt]=Ht)}return xt}),Xe(U.status.lastSyncAt),me(U.status.pendingNew);let Be=JSON.parse(_e.current)[3]==="favorite";return U.fetched&&(!Ze.current.length||Be)&&!Ye.current&&M(He=>He+1),U}).catch(U=>{K.signal.aborted||(fe(t(U)),Ce($))}).finally(()=>{Lt.current===K&&(yt.current=void 0,Lt.current=void 0,Ve.current&&te(!1))});return yt.current=ie,ie},[e,a.watchedLists,t]);(0,V.useEffect)(()=>{let Q=!1;async function K(){yt.current&&await yt.current,Q||await pe()}K();let $=setInterval(()=>{document.hidden||pe()},a.syncIntervalMinutes*6e4);return()=>{Q=!0,clearInterval($)}},[pe,a.syncIntervalMinutes]),(0,V.useEffect)(()=>(Ve.current=!0,()=>{Ve.current=!1,Lt.current?.abort(),Ge.current?.abort(),Ye.current?.abort()}),[]);let ve=(0,V.useRef)(Promise.resolve()),We=(0,V.useCallback)((Q,K)=>(ve.current=ve.current.then(async()=>{let $=await ce("flags.set",{id:Q,kind:"favorite",value:K});if(Ve.current){E($.flags);for(let ie of ae.current.keys()){let[,U,,he]=JSON.parse(ie);(he==="favorite"||/is:(?:starred|favorite)/.test(U))&&ae.current.delete(ie)}/favorite|is:starred/.test(_e.current)&&M(ie=>ie+1)}}).catch($=>{Ve.current&&(A("flag"),ge.current=()=>{We(Q,K)},Pe(t($)))}),ve.current),[t]),ht=(0,V.useCallback)((Q,K=!0)=>{let $=(Array.isArray(Q)?Q:[Q]).filter(ie=>ie.trim()!=="");return $.length===0?Promise.resolve():(E(ie=>{let U={...ie.read??{}},he=Date.now();for(let Be of $){let He=Be.toLowerCase();K?U[He]=he:delete U[He]}return{...ie,read:U}}),ce("flags.set",{ids:$,kind:"read",value:K}).then(ie=>{if(!Ve.current)return;E(ie.flags);let[,U,,he]=JSON.parse(_e.current);if(he==="unread"||/is:(?:unread|read)\b/i.test(U)){for(let Be of ae.current.keys()){let[,He,,xt]=JSON.parse(Be);(xt==="unread"||/is:(?:unread|read)\b/i.test(He))&&ae.current.delete(Be)}M(Be=>Be+1)}}).catch(ie=>{Ve.current&&Pe(t(ie))}))},[t]),Nt=(0,V.useCallback)(async()=>{try{let[Q,K,$,ie]=JSON.parse(_e.current),U=await ce("read.markAll",{...Q?{list:Q}:{},query:K??"",mode:$,readFilter:ie});if(!Ve.current)return;E(U.flags);for(let he of ae.current.keys()){let[,Be,,He]=JSON.parse(he);(He==="unread"||/is:(?:unread|read)\b/i.test(Be))&&ae.current.delete(he)}(ie==="unread"||/is:(?:unread|read)\b/i.test(K??""))&&M(he=>he+1)}catch(Q){Ve.current&&Pe(t(Q))}},[t]),Et=(0,V.useCallback)((Q,K)=>{let $=(Array.isArray(Q)?Q:[Q]).filter(ie=>ie.trim()!=="");return $.length===0?Promise.resolve():(E(ie=>{let U={...ie.watch??{}},he=Date.now();for(let Be of $){let He=Be.toLowerCase();K?U[He]=he:delete U[He]}return{...ie,watch:U}}),ce("flags.set",{ids:$,kind:"watch",value:K}).then(ie=>{if(!Ve.current)return;E(ie.flags);let[,,,U]=JSON.parse(_e.current);if(U==="watch"){for(let he of ae.current.keys()){let[,,,Be]=JSON.parse(he);Be==="watch"&&ae.current.delete(he)}M(he=>he+1)}}).catch(ie=>{Ve.current&&Pe(t(ie))}))},[t]),I=(0,V.useCallback)(Q=>{ae.current.clear(),D([]),me(Q.pendingNew),O(Q),M(K=>K+1)},[]);async function re(Q=!1){if(Ye.current||ze.current||Ge.current||_e.current!==Te)return!1;let K=new AbortController;Ye.current=K;try{let $=ye;if(Q&&!$){let ie=await pe(e?[e]:void 0);if(!ie||K.signal.aborted||_e.current!==Te||($=ie.status.pendingNew,!$&&!ie.ok))return!1}return $&&await ce("sync.applyNew",{},K.signal),K.signal.aborted||_e.current!==Te?!1:!!await mt(!1,!0)}catch($){return!K.signal.aborted&&_e.current===Te&&(A("new"),Pe(t($))),!1}finally{Ye.current===K&&(Ye.current=void 0)}}function be(Q){Q.hideBots!==a.hideBots&&ae.current.clear(),i(Q)}return{settings:a,bookmark:Y,diffMode:N,setDiffMode:l,views:f,setViews:R,status:S,scopeErrors:Z,remoteState:H,remoteLists:p,applyQuery:zt,retry:()=>g==="remote"?j(!0):g==="new"?re():g==="flag"?ge.current?.():mt(g==="older"),applySettings:be,scope:e,setScope:r,filter:d,setFilter:o,query:c,draft:m,setDraft:h,mode:u,setMode:k,compact:y,setCompact:w,flags:T,favorite:We,markRead:ht,markAllRead:Nt,watch:Et,cacheCleared:I,rows:C,loadedKey:it,selected:B,setSelected:_,load:mt,more:ee,busy:G,error:vt,syncError:$e,failedLists:ke,sync:pe,syncing:z,lastSync:Qe,pending:ye,showNew:re,searchArchive:j,cancelSearch:oe,searching:Je,searchingList:Bt,remoteDone:et,searchHistory:Ee,listKey:Te}}var Se=require("react");var v=require("react/jsx-runtime");function Vn({boot:n,knownLists:t=n.knownLists,box:a,t:i,close:e}){let[r,d]=(0,Se.useState)(a.settings),[o,c]=(0,Se.useState)("archives"),[s,m]=(0,Se.useState)(""),[h,u]=(0,Se.useState)(""),k=t.filter(g=>!r.watchedLists.includes(g)&&g.toLowerCase().includes(s.trim().toLowerCase())),[y,w]=(0,Se.useState)(""),[T,E]=(0,Se.useState)(!1),[C,D]=(0,Se.useState)(""),[Y,B]=(0,Se.useState)(!1),[_,N]=(0,Se.useState)(),[l,f]=(0,Se.useState)(),[R,S]=(0,Se.useState)();(0,Se.useEffect)(()=>{if(o!=="reading")return;let g=new AbortController;return ce("models.list",{},g.signal).then(A=>{g.signal.aborted||N(A)}).catch(A=>{g.signal.aborted||w(de(A,i))}),()=>g.abort()},[o]),(0,Se.useEffect)(()=>{if(o!=="storage")return;let g=new AbortController;return ce("cache.stats",{},g.signal).then(A=>{g.signal.aborted||f(A)}).catch(A=>{g.signal.aborted||w(de(A,i))}),()=>g.abort()},[o]);let O=(g,A)=>d(ge=>({...ge,[g]:A}));function Z(g){let A=g.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(A)){w(i("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!r.watchedLists.includes(A)){if(r.watchedLists.length>=20){w(i("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}O("watchedLists",[...r.watchedLists,A])}m(""),u(""),w("")}async function x(){E(!0),w("");try{let g=await ce("settings.update",{settings:r});a.applySettings(g.settings),e()}catch(g){w(de(g,i))}finally{E(!1)}}async function H(g){B(!0),D("");try{let A=await ce("providers.probe",{providerId:g,config:r});D(A.probe.message)}catch(A){D(de(A,i))}finally{B(!1)}}async function J(g){let A=g==="ai"?i("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):g==="mails"?i("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):i("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(A)){S(g),w("");try{let ge=await ce("cache.clear",{scope:g});f(ge.cache),g!=="ai"&&a.cacheCleared(ge.sync)}catch(ge){w(de(ge,i))}finally{S(void 0)}}}return(0,v.jsxs)(_t,{title:i("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:i("\u5173\u95ED","Close"),close:e,children:[(0,v.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",i("\u8BA2\u9605","Subscriptions")],["reading",i("\u9605\u8BFB","Reading")],["network",i("\u8FDE\u63A5","Connection")],["storage",i("\u6570\u636E","Data")]].map(([g,A])=>(0,v.jsx)("button",{"aria-pressed":o===g,onClick:()=>c(g),children:A},g))}),(0,v.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"kp-archive-picker",children:[(0,v.jsxs)("label",{children:[i("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,v.jsx)("input",{value:s,"aria-label":i("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:i("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:g=>{m(g.target.value),u("")},onKeyDown:g=>{g.key==="Enter"&&!g.nativeEvent.isComposing&&s.trim()&&(g.preventDefault(),Z(s))}})]}),(0,v.jsxs)("div",{className:"kp-input-pair",children:[(0,v.jsxs)("select",{"aria-label":i("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:g=>u(g.target.value),children:[(0,v.jsx)("option",{value:"",disabled:!0,children:k.length?i("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):i("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(g=>(0,v.jsx)("option",{value:g,children:g},g))]}),(0,v.jsx)("button",{onClick:()=>Z(h||s),disabled:!h&&!s.trim(),children:i("\u6DFB\u52A0","Add")})]})]}),!r.watchedLists.length&&(0,v.jsx)("p",{role:"alert",children:i("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:r.watchedLists.map(g=>(0,v.jsxs)("li",{children:[(0,v.jsx)(q,{name:"inbox"}),(0,v.jsx)("span",{children:g}),(0,v.jsx)("button",{"aria-label":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+g,onClick:()=>O("watchedLists",r.watchedLists.filter(A=>A!==g)),children:(0,v.jsx)(q,{name:"close",size:14})})]},g))}),(0,v.jsxs)("label",{children:[i("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,v.jsx)("input",{type:"number",min:"1",max:"1440",value:r.syncIntervalMinutes,onChange:g=>O("syncIntervalMinutes",Number(g.target.value))})]})]}),o==="reading"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{children:[i("\u754C\u9762\u8BED\u8A00","Interface language"),(0,v.jsxs)("select",{value:r.locale,onChange:g=>O("locale",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:i("\u8DDF\u968F DSH","Follow DSH")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[i("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,v.jsxs)("select",{value:r.aiLanguage,onChange:g=>O("aiLanguage",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:i("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[i("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,v.jsxs)("select",{value:JSON.stringify([r.aiProvider,r.aiModel]),onChange:g=>{let[A,ge]=JSON.parse(g.target.value);d(ae=>({...ae,aiProvider:A,aiModel:ge}))},children:[(0,v.jsx)("option",{value:'["",""]',children:i("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(_?.defaultSelection?" \xB7 "+_.defaultSelection.model:"")}),r.aiModel&&!_?.models.some(g=>g.provider===r.aiProvider&&g.id===r.aiModel)&&(0,v.jsx)("option",{value:JSON.stringify([r.aiProvider,r.aiModel]),children:r.aiModel}),_?.models.map(g=>(0,v.jsxs)("option",{value:JSON.stringify([g.provider,g.id]),children:[g.providerName," \xB7 ",g.name]},g.provider+"/"+g.id))]})]}),(0,v.jsxs)("label",{children:[i("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,v.jsxs)("select",{value:r.aiReasoningEffort,onChange:g=>O("aiReasoningEffort",g.target.value),children:[(0,v.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,v.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,v.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:r.hideBots,onChange:g=>O("hideBots",g.target.checked)}),i("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:r.loadRemoteImages,onChange:g=>O("loadRemoteImages",g.target.checked)}),i("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("ul",{className:"kp-source-status",children:a.settings.watchedLists.map(g=>{let A=a.status.cursors[g];return(0,v.jsxs)("li",{children:[(0,v.jsx)("b",{children:g})," ",(0,v.jsx)("span",{children:A?.providerId??i("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,v.jsx)("small",{children:a.scopeErrors[g]||(A?.updatedAt?i("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(A.updatedAt).toLocaleString():i("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},g)})}),(0,v.jsxs)("details",{children:[(0,v.jsx)(Ue,{children:i("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[i("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,v.jsxs)("select",{value:r.primarySource,onChange:g=>O("primarySource",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:i("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:[i("\u5907\u7528\u6765\u6E90","Fallback source"),(0,v.jsxs)("select",{value:r.fallbackSource,onChange:g=>O("fallbackSource",g.target.value),children:[(0,v.jsx)("option",{value:"none",children:i("\u65E0","None")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:["HTTP URL",(0,v.jsx)("input",{type:"url",value:r.http.baseUrl,onChange:g=>O("http",{...r.http,baseUrl:g.target.value})})]}),(0,v.jsxs)("label",{children:["NNTP",(0,v.jsx)("input",{value:r.nntp.host,onChange:g=>O("nntp",{...r.nntp,host:g.target.value})})]}),(0,v.jsxs)("label",{children:[i("\u7AEF\u53E3","Port"),(0,v.jsx)("input",{type:"number",min:"1",max:"65535",value:r.nntp.port,onChange:g=>O("nntp",{...r.nntp,port:Number(g.target.value)})})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:r.nntp.tls,onChange:g=>O("nntp",{...r.nntp,tls:g.target.checked})}),"TLS"]}),(0,v.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(g=>(0,v.jsxs)("button",{disabled:Y,onClick:()=>H("lore-"+g),children:[i("\u6D4B\u8BD5 ","Test "),g.toUpperCase()]},g))}),C&&(0,v.jsx)("p",{role:"status",children:C})]})]})]}),o==="storage"&&(0,v.jsx)(v.Fragment,{children:l?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"kp-cache-dir",title:l.dataDir,children:l.dataDir}),(0,v.jsxs)("dl",{className:"kp-cache-stats",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,v.jsx)("dd",{children:l.mailCount})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,v.jsxs)("dd",{children:[l.rawCount," \xB7 ",$t(l.rawBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,v.jsx)("dd",{children:$t(l.parsedBytes)})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("AI \u7F13\u5B58","AI cache")}),(0,v.jsxs)("dd",{children:[l.aiCount," \xB7 ",$t(l.aiBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("\u6536\u85CF","Favorites")}),(0,v.jsx)("dd",{children:l.favorites})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:i("\u5408\u8BA1","Total")}),(0,v.jsx)("dd",{children:$t(l.totalBytes)})]})]}),(0,v.jsxs)("div",{className:"kp-cache-actions",children:[(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{J("ai")},children:R==="ai"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{J("mails")},children:R==="mails"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,v.jsx)("button",{type:"button",className:"kp-danger",disabled:!!R,onClick:()=>{J("all")},children:R==="all"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,v.jsx)("p",{className:"kp-muted",children:i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,v.jsx)("p",{className:"kp-muted",children:i("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,v.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:e,children:i("\u53D6\u6D88","Cancel")}),(0,v.jsx)("button",{className:"kp-primary",onClick:x,disabled:T||!r.watchedLists.length||r.syncIntervalMinutes<1||r.syncIntervalMinutes>1440,children:i("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function _n({box:n,t,close:a}){let i=Qt(n.draft),[e,r]=(0,Se.useState)(i.text),[d,o]=(0,Se.useState)(i.author),[c,s]=(0,Se.useState)(i.type),[m,h]=(0,Se.useState)(i.since),[u,k]=(0,Se.useState)(n.scope),[y,w]=(0,Se.useState)(n.filter),[T,E]=(0,Se.useState)(n.mode),{views:C,setViews:D}=n,[Y,B]=(0,Se.useState)(""),[_,N]=(0,Se.useState)(""),l=on({text:e,author:d,type:c,since:m});function f(){n.setMode(T),n.applyQuery(l),n.setScope(u),n.setFilter(y),a()}async function R(){try{let S=await ce("views.save",{name:Y,query:l||"since:1970-01-01",mode:T,scope:u,readFilter:y});Re("view/"+S.view.id,{scope:u,readFilter:y,query:l}),D(Yt(S.views)),B("")}catch(S){N(de(S,t))}}return(0,v.jsxs)(_t,{title:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:t("\u5173\u95ED","Close"),close:a,children:[(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[t("\u663E\u793A\u65B9\u5F0F","Group by"),(0,v.jsxs)("select",{value:T,onChange:S=>E(S.target.value),children:[(0,v.jsx)("option",{value:"topic",children:t("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,v.jsx)("option",{value:"mail",children:t("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,v.jsx)("option",{value:"patch",children:t("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,v.jsxs)("details",{open:!!e,children:[(0,v.jsx)(Ue,{children:t("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,v.jsxs)("label",{children:[t("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,v.jsx)("input",{value:e,onChange:S=>r(S.target.value)})]})]}),(0,v.jsxs)("label",{children:[t("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,v.jsx)("input",{value:d,onChange:S=>o(S.target.value)})]}),(0,v.jsxs)("div",{className:"kp-two",children:[(0,v.jsxs)("label",{children:[t("\u7C7B\u578B","Type"),(0,v.jsxs)("select",{value:c,onChange:S=>s(S.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8","All")}),(0,v.jsx)("option",{value:"patch",children:"Patch"}),(0,v.jsx)("option",{value:"rfc",children:"RFC"}),(0,v.jsx)("option",{value:"pull",children:"Pull request"}),(0,v.jsx)("option",{value:"discuss",children:t("\u8BA8\u8BBA","Discussion")})]})]}),(0,v.jsxs)("label",{children:[t("\u65F6\u95F4\u8303\u56F4","Date range"),(0,v.jsxs)("select",{value:m,onChange:S=>h(S.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(S=>(0,v.jsx)("option",{value:S+"d",children:t("\u8FC7\u53BB "+S+" \u5929","Last "+S+" days")},S))]})]})]}),(0,v.jsxs)("details",{children:[(0,v.jsxs)(Ue,{children:[t("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",C.length]}),!C.length&&(0,v.jsx)("p",{className:"kp-muted",children:t("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:C.map(S=>(0,v.jsxs)("li",{children:[(0,v.jsx)("button",{onClick:()=>{let O=Qt(S.query);r(O.text),o(O.author),s(O.type),h(O.since),k(S.scope??""),w(S.readFilter??"all"),S.mode&&E(S.mode)},children:S.name}),(0,v.jsx)("button",{title:t("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":t("\u5220\u9664\u89C6\u56FE ","Delete view ")+S.name,onClick:async()=>{try{let O=await ce("views.remove",{id:S.id});D(Yt(O.views)),Re("view/"+S.id,{})}catch(O){N(de(O,t))}},children:(0,v.jsx)(q,{name:"trash",size:14})})]},S.id))}),(0,v.jsxs)("label",{children:[t("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,v.jsxs)("span",{className:"kp-input-pair",children:[(0,v.jsx)("input",{value:Y,placeholder:t("\u89C6\u56FE\u540D\u79F0","View name"),onChange:S=>B(S.target.value)}),(0,v.jsx)("button",{onClick:R,disabled:!Y.trim(),children:t("\u4FDD\u5B58","Save")})]})]})]}),_&&(0,v.jsx)("p",{className:"kp-notice",children:_})]}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:()=>{r(""),o(""),s(""),h(""),E("topic"),k(""),w("all")},children:t("\u91CD\u7F6E","Reset")}),(0,v.jsx)("button",{className:"kp-primary",onClick:f,children:t("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var rt=require("react");function kn(n,t=Date.now()){if(!Number.isSafeInteger(n)||n<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,t-n*864e5),to:t}}var Br=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Wt(n){return[...new Set((n.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(t=>!Br.has(t)&&!/^v?\d+$/.test(t)))]}function Un(n,t){let a=new Set(Wt([n.baseSubject,n.excerpt,...n.files??[]].join(" "))),i=t.flatMap(Wt).filter(r=>a.has(r)),e=(n.files??[]).map(r=>r.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Wt);return[...new Set([...i.slice(0,3),...e.slice(0,2),...Wt(n.baseSubject)])].slice(0,7)}function Kn(n,t,a,i,e,r){let{from:d,to:o}=kn(i,e),c=n.id.toLowerCase(),s=new Set([c,...(n.references||[]).map(k=>k.toLowerCase()),...n.inReplyTo?[n.inReplyTo.toLowerCase()]:[]]),m=new Set(n.files||[]),h=new Set(Wt(n.baseSubject)),u=new Map;for(let k of t){let y=k.id.toLowerCase();if(!y||y===c||!Number.isFinite(k.date)||k.date<d||k.date>o)continue;let w=new Set(Wt(k.baseSubject+" "+(k.excerpt||""))),T=[...h].filter(B=>w.has(B)).length,E=r.filter(B=>w.has(B)),C=a.get(y);if(!C&&[...k.references||[],k.inReplyTo||"",k.id].some(B=>s.has(B.toLowerCase()))&&(C="thread"),!C&&n.seriesKey&&n.seriesKey===k.seriesKey&&(C="series"),!C&&k.files?.some(B=>m.has(B))&&(C="files"),!C&&h.size&&n.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(C="subject"),!C&&(T>=2||E.some(B=>/[_\d]/.test(B))&&(T||E.length>=2))&&(C="terms"),!C)continue;let D={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[C]+Math.min(T,8),Y=u.get(y);(!Y||Y.score<D||Y.score===D&&!Y.source.mail.excerpt&&k.excerpt)&&u.set(y,{source:{mail:k,reason:C},score:D})}return[...u.values()].sort((k,y)=>y.score-k.score||y.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(y.source.mail.id)).map(k=>k.source)}var Ne=require("react");function Or(n){let t=n.trim();if(/^https?:\/\//i.test(t)||/^mailto:/i.test(t))return t}function Rt(n,t=""){let a=[],i=n,e=0,r=d=>{d!==""&&a.push(d)};for(;i.length>0;){let d=/`([^`]+)`/.exec(i),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(i),c=/\*\*([^*]+)\*\*/.exec(i),s=/(?:^|[^*])\*([^*\n]+)\*/.exec(i),m=[];if(d&&m.push({start:d.index,len:d[0].length,type:"code",match:d}),o&&m.push({start:o.index,len:o[0].length,type:"link",match:o}),c&&m.push({start:c.index,len:c[0].length,type:"bold",match:c}),s){let k=s[0].startsWith("*")?s.index:s.index+1,y=s[0].replace(/^[^*]/,"");m.push({start:k,len:y.length,type:"italic",match:{...s,0:y}})}if(m.length===0){r(i);break}m.sort((k,y)=>k.start-y.start||k.len-y.len);let h=m[0];r(i.slice(0,h.start));let u=`${t}-${e++}`;if(h.type==="code")a.push((0,Ne.createElement)("code",{key:u},h.match[1]));else if(h.type==="link"){let k=Or(h.match[2]);k!==void 0?a.push((0,Ne.createElement)("a",{key:u,href:k,target:"_blank",rel:"noopener noreferrer nofollow"},...Rt(h.match[1],u))):a.push(h.match[1])}else h.type==="bold"?a.push((0,Ne.createElement)("strong",{key:u},...Rt(h.match[1],u))):h.type==="italic"&&a.push((0,Ne.createElement)("em",{key:u},...Rt(h.match[1],u)));i=i.slice(h.start+h.len)}return a}function bn(n){let t=n.replace(/\r\n?/g,`
`).split(`
`),a=[],i=0,e=0;for(;i<t.length;){let r=t[i];if(r.trim()===""){i+=1;continue}let d=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(r.trim());if(d!==null){let m=[];for(i+=1;i<t.length&&!/^```\s*$/.test(t[i].trim());)m.push(t[i]),i+=1;i<t.length&&(i+=1),a.push((0,Ne.createElement)("pre",{key:`code-${e++}`},(0,Ne.createElement)("code",{className:d[1]?`language-${d[1]}`:void 0},m.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(r);if(o!==null){a.push((0,Ne.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...Rt(o[2],`h${e}`))),i+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(r)){a.push((0,Ne.createElement)("hr",{key:`hr-${e++}`})),i+=1;continue}if(/^>\s?/.test(r)){let m=[];for(;i<t.length&&/^>\s?/.test(t[i]);)m.push(t[i].replace(/^>\s?/,"")),i+=1;a.push((0,Ne.createElement)("blockquote",{key:`q-${e++}`},...bn(m.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(r)){let m=/^\s*\d+[.)]\s+/.test(r),h=[];for(;i<t.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[i]);){let u=t[i].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${e++}`,y=[];for(i+=1;i<t.length&&/^\s{2,}/.test(t[i])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[i]);)y.push(t[i].replace(/^\s{2,}/,"")),i+=1;h.push((0,Ne.createElement)("li",{key:k},...Rt(u,k),...y.length>0?[(0,Ne.createElement)(Ne.Fragment,{key:`${k}-n`},...bn(y.join(`
`)))]:[]))}a.push((0,Ne.createElement)(m?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(r)&&i+1<t.length&&/^\s*\|[\s:|-]+\|\s*$/.test(t[i+1])){let m=r.trim().replace(/^\||\|$/g,"").split("|").map(u=>u.trim());i+=2;let h=[];for(;i<t.length&&/^\s*\|.*\|\s*$/.test(t[i]);){let u=t[i].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());h.push((0,Ne.createElement)("tr",{key:`tr-${e++}`},...u.map((k,y)=>(0,Ne.createElement)("td",{key:y},...Rt(k,`td-${e}-${y}`))))),i+=1}a.push((0,Ne.createElement)("table",{key:`table-${e++}`},(0,Ne.createElement)("thead",null,(0,Ne.createElement)("tr",null,...m.map((u,k)=>(0,Ne.createElement)("th",{key:k},...Rt(u,`th-${k}`))))),(0,Ne.createElement)("tbody",null,...h)));continue}let c=[];for(;i<t.length&&t[i].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(t[i]);)c.push(t[i]),i+=1;c.length||c.push(t[i++]);let s=`p-${e++}`;a.push((0,Ne.createElement)("p",{key:s},...Rt(c.join(`
`),s)))}return a}function ln({text:n,className:t=""}){return n?(0,Ne.createElement)("div",{className:`lr-md ${t}`.trim()},...bn(n)):null}var Ie=require("react/jsx-runtime"),Qn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Yn({data:n,lists:t,language:a,locale:i,budget:e,t:r,open:d}){let[o,c]=(0,rt.useState)(()=>String(Oe("timeline-days",7))),[s,m]=(0,rt.useState)(!1),[h,u]=(0,rt.useState)(""),[k,y]=(0,rt.useState)(""),[w,T]=(0,rt.useState)([]),[E,C]=(0,rt.useState)(0),[D,Y]=(0,rt.useState)([]),[B,_]=(0,rt.useState)(""),[N,l]=(0,rt.useState)(""),f=(0,rt.useRef)();(0,rt.useEffect)(()=>()=>f.current?.abort(),[]);let R=Number(o),S=Number.isSafeInteger(R)&&R>=1;async function O(){if(!S||f.current)return;let x=new AbortController;f.current=x;let H=Date.now(),J=kn(R,H),g=n.mail??n.summary,A=[...new Set([g.list,...t].filter(Boolean))],ge=new Map,ae=[];function Ze(G,ne){for(let ee of G)ge.set(ee.id.toLowerCase(),ne),ae.push(ee)}function Le(G){x.signal.aborted||T(ne=>[...ne,G])}function De(){x.signal.throwIfAborted()}async function M(G,ne){let ee="";if(await Ft(G,{onDelta:Ae=>{x.signal.aborted||ne(Ae)},onError:Ae=>{ee=Ae.message||r("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},x.signal),De(),ee)throw Error(ee)}Re("timeline-days",R),m(!0),u(r("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),_(""),Y([]),C(0),T([]),y(""),l(Mt(J.from,i)+" \u2014 "+Mt(J.to,i));try{Ze(n.thread?.flat.map(z=>z.summary)??[],"thread"),Ze(n.seriesParts??[],"series");for(let z of n.revisions?.items??[])ge.set(z.id.toLowerCase(),"revision"),ae.push({...g,id:z.id,date:z.date,subject:z.subject,baseSubject:z.subject,fromName:z.author,excerpt:void 0,files:void 0});let G="";try{await M({mailId:g.id,language:a,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},z=>{G+=z})}catch{De(),Le(r("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let ne=[];try{let z=JSON.parse(G.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(z)&&(ne=z.filter(te=>typeof te=="string"))}catch{}let ee=Un(g,ne),Ae="since:"+new Date(J.from).toISOString().slice(0,10),it=ee.map(z=>"subject:"+z),bt=[...it,...(g.files||[]).slice(0,3).map(z=>'path:"'+z.replace(/["()]/g," ")+'"')],vt=z=>z.map(te=>"("+Ae+" "+te+")").join(" OR ");if(u(r("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),bt.length)try{let z;for(let te=0;te<3;te++){let ye=await ce("list.query",{mode:"mail",limit:200,query:vt(bt),cursor:z,includeNew:!0,loadOlder:!1},x.signal);De();for(let me of ye.items)me.kind==="mail"&&ae.push(me.summary);if(ye.items.length<200||!ye.nextCursor||z===ye.nextCursor)break;z=ye.nextCursor}}catch(z){De(),Le(r("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+de(z,r))}try{let z=n.thread?.source==="remote-thread"?{thread:n.thread,error:void 0}:await ce("thread.load",{id:g.id,fetchRemote:!0},x.signal);De(),Ze(z.thread?.flat.map(te=>te.summary)??[],"thread"),z.error&&Le(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+z.error)}catch(z){De(),Le(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+de(z,r))}if(it.length)for(let z of A){u(r("\u6B63\u5728\u68C0\u7D22 ","Searching ")+z+"\u2026");try{let te=0;for(let ye=0;ye<2;ye++){let me=await ce("search.remote",{lists:[z],query:vt(it),limit:100,offset:te},x.signal);if(De(),ae.push(...me.items.map(Qe=>Qe.summary)),me.error){Le(z+" \xB7 "+me.error);break}if(me.nextOffset===void 0||me.nextOffset<=te)break;ye===1&&Le(z+" \xB7 "+r("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),te=me.nextOffset}}catch(te){De(),Le(z+" \xB7 "+de(te,r))}}De();let Pe=Kn(g,ae,ge,R,H,ee);C(Pe.length);for(let z of Pe.filter(te=>!te.mail.excerpt?.trim()).slice(0,4))try{let te=await lt({id:z.mail.id,fetch:!0},x.signal);if(De(),te.mail){let ye=te.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(me=>!/^>|^Signed-off-by:|^-- $/.test(me)).join(" ").trim();z.mail={...z.mail,excerpt:ye.slice(0,350)}}}catch{De()}let $e=Math.min(19e3,Math.floor((e||24e3)*.24)),fe=0,ke=[],Ce=z=>JSON.stringify({date:new Date(z.mail.date).toISOString(),id:z.mail.id,from:z.mail.fromName,subject:z.mail.subject,relation:z.reason,excerpt:(z.mail.excerpt||"").slice(0,350)});for(let z of Pe){let te=Ce(z).length+1;if(!(te+fe>$e)&&(ke.push(z),fe+=te,ke.length===16))break}if(ke.sort((z,te)=>z.mail.date-te.mail.date||z.mail.id.localeCompare(te.mail.id)),Y(ke),!ke.length){u(r("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(r("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await M({mailId:g.id,action:"custom",scope:"selection",language:a,selectionText:ke.map(Ce).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(J.from).toISOString()+" to "+new Date(H).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},z=>_(te=>te+z)),u("")}catch(G){x.signal.aborted||(y(de(G,r)),u(""))}finally{f.current===x&&(f.current=void 0,x.signal.aborted||m(!1))}}function Z(){f.current?.abort(),f.current=void 0,m(!1),u(r("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Ie.jsxs)("section",{className:"kp-timeline",children:[(0,Ie.jsxs)("form",{className:"kp-tools",onSubmit:x=>{x.preventDefault(),O()},children:[(0,Ie.jsxs)("label",{children:[r("\u6700\u8FD1","Last")," ",(0,Ie.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":r("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:x=>c(x.target.value)})," ",r("\u5929","days")]}),(0,Ie.jsxs)("button",{type:"submit",disabled:s||!S,children:[(0,Ie.jsx)(q,{name:"search"}),r("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,Ie.jsx)("button",{type:"button",onClick:Z,children:r("\u505C\u6B62","Stop")})]}),(0,Ie.jsx)("small",{children:N||r("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Ie.jsx)("p",{role:"status",children:h}),k&&(0,Ie.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!w.length&&(0,Ie.jsxs)("details",{children:[(0,Ie.jsxs)(Ue,{children:[r("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",w.length,")"]}),w.map((x,H)=>(0,Ie.jsx)("p",{children:x},H))]}),B&&(0,Ie.jsx)("div",{onClick:x=>{let H=x.target.closest("a");if(!H)return;let J=new URL(H.href);if(J.hostname!=="lore.kernel.org")return;let g="";try{g=decodeURIComponent(J.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let A=D.find(ge=>ge.mail.id===g);A&&(x.preventDefault(),d(g,A.mail.subject))},children:(0,Ie.jsx)(ln,{text:B})}),!!D.length&&(0,Ie.jsxs)("div",{className:"kp-related",children:[(0,Ie.jsxs)("h4",{children:[r("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",D.length," / ",E]}),D.map(({mail:x,reason:H})=>(0,Ie.jsxs)("button",{onClick:()=>d(x.id,x.baseSubject),children:[(0,Ie.jsx)("time",{children:Mt(x.date,i)}),(0,Ie.jsx)("span",{children:x.baseSubject}),(0,Ie.jsx)("small",{children:r(Qn[H][0],Qn[H][1])})]},x.id))]})]})}var ue=require("react");function It(n){let t=n.bodyText.replace(/\r\n?/g,`
`),i=(n.patch.files.length?t.split(/^(?:diff --git |--- a\/)/m)[0]:t).split(`
`),e=[];for(let r=0;r<i.length;){if(!i[r].trim()||/^---\s*$/.test(i[r])){r++;continue}let d=i[r];if(/^--\s*$/.test(d)){e.push({kind:"signature",text:i.slice(r+1).join(`
`).trim()});break}let o="prose";/^>/.test(d)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(d)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(d.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(d)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(d)&&(o="code");let c=r++;for(;r<i.length&&i[r].trim();){let s=i[r];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;r++}e.push({kind:o,text:i.slice(c,r).join(`
`)})}return e}var ct=require("react");var Vr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),_r=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Ur={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function vn(n,t=!0){let a=n.trim().toLowerCase();return!!(a.startsWith("http://")||a.startsWith("https://")||t&&a.startsWith("mailto:"))}function Gn(n,t){let a=0,i=0;if(!n)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(n,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let r=document.implementation.createHTMLDocument("sanitized"),d=(c,s)=>{if(c.nodeType===Node.TEXT_NODE){s.appendChild(r.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let m=c,h=m.tagName.toLowerCase();if(_r.has(h))return;if(h==="img"){i+=1;let y=m.getAttribute("src")??"",w=m.getAttribute("alt")??"",T=/^https?:\/\//i.test(y.trim());if(!t.allowRemoteImages||!vn(y,!1)||!T){a+=1;let C=r.createElement("span");C.setAttribute("class","lr-img-blocked"),C.textContent=t.blockedLabel(w),s.appendChild(C);return}let E=r.createElement("img");E.setAttribute("src",y.trim()),E.setAttribute("alt",w.slice(0,200)),E.setAttribute("loading","lazy"),E.setAttribute("referrerpolicy","no-referrer"),s.appendChild(E);return}if(!Vr.has(h)){for(let y of Array.from(m.childNodes))d(y,s);return}let u=r.createElement(h),k=Ur[h];if(k!==void 0)for(let y of Array.from(m.attributes)){let w=y.name.toLowerCase();if(!w.startsWith("on")&&k.has(w)){if(w==="href"||w==="src"){h==="a"&&vn(y.value,!0)&&u.setAttribute("href",y.value.trim()),h==="img"&&vn(y.value,!1)&&u.setAttribute("src",y.value.trim());continue}if(w==="colspan"||w==="rowspan"||w==="span"||w==="start"){let T=Number(y.value);Number.isFinite(T)&&T>=1&&T<=100&&u.setAttribute(w,String(Math.floor(T)));continue}u.setAttribute(w,y.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(m.childNodes))d(y,u);s.appendChild(u)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))d(c,r.body);return{html:r.body?.innerHTML??"",blockedImages:a,totalImages:i}}var W=require("react/jsx-runtime");function Gt(n){return n.split(/(https?:\/\/[^\s<>"\]]+)/g).map((t,a)=>{if(!/^https?:\/\//.test(t))return t;let i=t.replace(/[.,;]+$/,"");return(0,W.jsxs)("span",{children:[(0,W.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:i}),t.slice(i.length)]},a)})}function Kr({text:n}){let t=new Map,a,i;return(0,W.jsx)("pre",{className:"kp-quoted-text",children:n.split(`
`).map((e,r)=>{let d=e.match(/^(?:> ?)+/)?.[0]||"",o=d.split(">").length-1,c=e.slice(d.length);for(let u of t.keys())u>o&&t.delete(u);a!==void 0&&o<a&&(a=void 0),/^--\s*$/.test(c)&&(a=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(i=o),i!==void 0&&(o<i||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(i=void 0);let s=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=t.get(o);m&&c.trim().startsWith(m)?t.delete(o):!m&&s&&t.set(o,s);let h=!!(m||s)||a!==void 0||i!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,W.jsxs)(ct.Fragment,{children:[r>0&&`
`,d,h?(0,W.jsx)("span",{translate:"no",children:Gt(c)}):c.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,W.jsx)("code",{children:u},k):(0,W.jsx)(ct.Fragment,{children:Gt(u)},k))]},r)})})}function Zn({mail:n,images:t,t:a,matches:i}){let e=(0,ct.useMemo)(()=>n.bodyFormat==="html"&&n.bodyHtml?Gn(n.bodyHtml,{allowRemoteImages:t,blockedLabel:()=>a("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[n,t,a]);return e?(0,W.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,W.jsx)("div",{className:"kp-prose",children:It(n).map((r,d)=>{let o=Gt(r.text);return r.kind==="quote"||r.kind==="signature"?(0,W.jsxs)("details",{"data-paragraph":d,className:"kp-fold",children:[(0,W.jsx)(Ue,{children:r.kind==="quote"?a("\u5F15\u7528\u90AE\u4EF6","Quoted message"):a("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),r.kind==="quote"&&(0,W.jsx)("div",{className:"kp-review-slot","data-slot":d,translate:"no",children:i?.map((c,s)=>c.index===d&&(0,W.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,W.jsx)(q,{name:"diff",size:13})," ",a("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},s))}),r.kind==="quote"?(0,W.jsx)(Kr,{text:r.text}):(0,W.jsx)("pre",{children:o})]},d):r.kind==="code"?(0,W.jsx)("pre",{"data-paragraph":d,children:o},d):r.kind==="list"?(0,W.jsx)("ul",{"data-paragraph":d,children:r.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,s)=>(0,W.jsx)("li",{children:Gt(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},d):r.kind==="changelog"?(0,W.jsx)("blockquote",{"data-paragraph":d,"data-change-note":!0,children:o},d):(0,W.jsx)("p",{"data-paragraph":d,children:Gt(r.text.replace(/\n/g," "))},d)})})}function Xn({mail:n,parts:t,select:a,showFile:i,t:e}){let[r,d]=(0,ct.useState)(!1),[o,c]=(0,ct.useState)(!1),[s,m]=(0,ct.useState)(),[h,u]=(0,ct.useState)(!1),[k,y]=(0,ct.useState)(""),w=t.findIndex(l=>l.id===n.id),T=n.patch.files,E=Math.max(1,...T.map(l=>l.additions+l.deletions));(0,ct.useEffect)(()=>{if(t.length<=1)return;let l=new AbortController;return u(!0),y(""),ce("series.review",{id:n.id},l.signal).then(f=>{l.signal.aborted||m(f)}).catch(f=>{l.signal.aborted||y(de(f,e))}).finally(()=>{l.signal.aborted||u(!1)}),()=>l.abort()},[n.id,t.length,e]);async function C(){u(!0),y("");try{m(await ce("series.review",{id:n.id,fetch:!0}))}catch(l){y(de(l,e))}finally{u(!1)}}let D=new Map((s?.parts??[]).map(l=>[l.id,l])),Y=t.filter(l=>!l.isCover),B=Y.length>0?Y:t,_=l=>B.filter(f=>(D.get(f.id)?.[l].length??0)>0).length,N=l=>{let f=D.get(l);return f===void 0?"":[f.reviewedBy.length>0?`Reviewed-by: ${f.reviewedBy.join(", ")}`:"",f.ackedBy.length>0?`Acked-by: ${f.ackedBy.join(", ")}`:"",f.testedBy.length>0?`Tested-by: ${f.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,W.jsxs)(W.Fragment,{children:[t.length>1&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(Ue,{children:[(0,W.jsx)(q,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,W.jsx)("small",{children:t.length})]}),(0,W.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,w+1)," / ",t.length,(0,W.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([l,f])=>{let R=t[w+Number(l)];return(0,W.jsx)("button",{disabled:!R,onClick:()=>a(R),children:f},l)})]}),(0,W.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",_("reviewedBy"),"/",B.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",_("ackedBy"),"/",B.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",_("testedBy"),"/",B.length]}),s.missing>0&&(0,W.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{C()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,W.jsx)("span",{role:"alert",children:k})]}):h?(0,W.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,W.jsx)("span",{role:"alert",children:k}):null}),t.map((l,f)=>(0,W.jsx)(Ct,{open:r||t.length<=5||f===0||Math.abs(f-Math.max(w,1))<=1,children:(0,W.jsxs)("button",{disabled:l.id===n.id,onClick:()=>a(l),children:[(0,W.jsx)("code",{children:l.isCover?"00":String(l.patchIndex??"\u2013").padStart(2,"0")}),(0,W.jsx)("span",{children:l.baseSubject}),D.get(l.id)&&(0,W.jsxs)("span",{className:"kp-review-tags",title:N(l.id),children:[(D.get(l.id)?.reviewedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"reviewed",children:["R",D.get(l.id).reviewedBy.length]}),(D.get(l.id)?.ackedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"acked",children:["A",D.get(l.id).ackedBy.length]}),(D.get(l.id)?.testedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"tested",children:["T",D.get(l.id).testedBy.length]})]}),(0,W.jsx)(q,{name:"right",size:12})]})},l.id)),t.length>5&&(0,W.jsx)(Vt,{expanded:r,onClick:()=>d(!r),children:r?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),T.length>0&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(Ue,{children:[(0,W.jsx)(q,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,W.jsxs)("small",{children:[T.length," \xB7 +",n.patch.additions," \u2212",n.patch.deletions]})]}),T.map((l,f)=>(0,W.jsx)(Ct,{open:o||f<5,children:(0,W.jsxs)("button",{onClick:()=>i(l.path),children:[(0,W.jsx)("span",{className:"kp-path",children:l.path}),(0,W.jsxs)("small",{className:"kp-plus",children:["+",l.additions]}),(0,W.jsxs)("small",{className:"kp-minus",children:["\u2212",l.deletions]}),(0,W.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,W.jsx)("i",{style:{width:100*l.additions/E+"%"}}),(0,W.jsx)("b",{style:{width:100*l.deletions/E+"%"}})]})]})},l.path)),T.length>5&&(0,W.jsx)(Vt,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var Fe=require("react");var Zt=class{diff(t,a,i={}){let e;typeof i=="function"?(e=i,i={}):"callback"in i&&(e=i.callback);let r=this.castInput(t,i),d=this.castInput(a,i),o=this.removeEmpty(this.tokenize(r,i)),c=this.removeEmpty(this.tokenize(d,i));return this.diffWithOptionsObj(o,c,i,e)}diffWithOptionsObj(t,a,i,e){var r;let d=C=>{if(C=this.postProcess(C,i),e){setTimeout(function(){e(C)},0);return}else return C},o=a.length,c=t.length,s=1,m=o+c;i.maxEditLength!=null&&(m=Math.min(m,i.maxEditLength));let h=(r=i.timeout)!==null&&r!==void 0?r:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(k[0],a,t,0,i);if(k[0].oldPos+1>=c&&y+1>=o)return d(this.buildValues(k[0].lastComponent,a,t));let w=-1/0,T=1/0,E=()=>{for(let C=Math.max(w,-s);C<=Math.min(T,s);C+=2){let D,Y=k[C-1],B=k[C+1];Y&&(k[C-1]=void 0);let _=!1;if(B){let l=B.oldPos-C;_=B&&0<=l&&l<o}let N=Y&&Y.oldPos+1<c;if(!_&&!N){k[C]=void 0;continue}if(!N||_&&Y.oldPos<B.oldPos?D=this.addToPath(B,!0,!1,0,i):D=this.addToPath(Y,!1,!0,1,i),y=this.extractCommon(D,a,t,C,i),D.oldPos+1>=c&&y+1>=o)return d(this.buildValues(D.lastComponent,a,t))||!0;k[C]=D,D.oldPos+1>=c&&(T=Math.min(T,C-1)),y+1>=o&&(w=Math.max(w,C+1))}s++};if(e)(function C(){setTimeout(function(){if(s>m||Date.now()>u)return e(void 0);E()||C()},0)})();else for(;s<=m&&Date.now()<=u;){let C=E();if(C)return C}}addToPath(t,a,i,e,r){let d=t.lastComponent;return d&&!r.oneChangePerToken&&d.added===a&&d.removed===i?{oldPos:t.oldPos+e,lastComponent:{count:d.count+1,added:a,removed:i,previousComponent:d.previousComponent}}:{oldPos:t.oldPos+e,lastComponent:{count:1,added:a,removed:i,previousComponent:d}}}extractCommon(t,a,i,e,r){let d=a.length,o=i.length,c=t.oldPos,s=c-e,m=0;for(;s+1<d&&c+1<o&&this.equals(i[c+1],a[s+1],r);)s++,c++,m++,r.oneChangePerToken&&(t.lastComponent={count:1,previousComponent:t.lastComponent,added:!1,removed:!1});return m&&!r.oneChangePerToken&&(t.lastComponent={count:m,previousComponent:t.lastComponent,added:!1,removed:!1}),t.oldPos=c,s}equals(t,a,i){return i.comparator?i.comparator(t,a):t===a||!!i.ignoreCase&&t.toLowerCase()===a.toLowerCase()}removeEmpty(t){let a=[];for(let i=0;i<t.length;i++)t[i]&&a.push(t[i]);return a}castInput(t,a){return t}tokenize(t,a){return Array.from(t)}join(t){return t.join("")}postProcess(t,a){return t}get useLongestToken(){return!1}buildValues(t,a,i){let e=[],r;for(;t;)e.push(t),r=t.previousComponent,delete t.previousComponent,t=r;e.reverse();let d=e.length,o=0,c=0,s=0;for(;o<d;o++){let m=e[o];if(m.removed)m.value=this.join(i.slice(s,s+m.count)),s+=m.count;else{if(!m.added&&this.useLongestToken){let h=a.slice(c,c+m.count);h=h.map(function(u,k){let y=i[s+k];return y.length>u.length?y:u}),m.value=this.join(h)}else m.value=this.join(a.slice(c,c+m.count));c+=m.count,m.added||(s+=m.count)}}return e}};var yn=class extends Zt{constructor(){super(...arguments),this.tokenize=Qr}equals(t,a,i){return i.ignoreWhitespace?((!i.newlineIsToken||!t.includes(`
`))&&(t=t.trim()),(!i.newlineIsToken||!a.includes(`
`))&&(a=a.trim())):i.ignoreNewlineAtEof&&!i.newlineIsToken&&(t.endsWith(`
`)&&(t=t.slice(0,-1)),a.endsWith(`
`)&&(a=a.slice(0,-1))),super.equals(t,a,i)}},Jn=new yn;function xn(n,t,a){return Jn.diff(n,t,a)}function Qr(n,t){t.stripTrailingCr&&(n=n.replace(/\r\n/g,`
`));let a=[],i=n.split(/(\n|\r\n)/);i[i.length-1]||i.pop();for(let e=0;e<i.length;e++){let r=i[e];e%2&&!t.newlineIsToken?a[a.length-1]+=r:a.push(r)}return a}function wn(n){let t=n.split(`
`);return t.length>0&&t[t.length-1]===""&&t.pop(),t}function er(n){let t=[],a=1,i=1,e=[],r=[],d=()=>{let o=Math.max(e.length,r.length);for(let c=0;c<o;c+=1){let s={};e[c]&&(s.left=e[c]),r[c]&&(s.right=r[c]),t.push(s)}e=[],r=[]};for(let o of n)if(o.removed)for(let c of wn(o.value))e.push({no:a++,text:c});else if(o.added)for(let c of wn(o.value))r.push({no:i++,text:c});else{d();for(let c of wn(o.value))t.push({left:{no:a++,text:c},right:{no:i++,text:c}})}return d(),t}function tr(n){let t=0,a=0;for(let i of n)i.right&&(!i.left||i.left.text!==i.right.text)&&(t+=1),i.left&&(!i.right||i.left.text!==i.right.text)&&(a+=1);return{added:t,removed:a}}function cn(n){return!!(n.left&&n.right&&n.left.text===n.right.text)}var P=require("react/jsx-runtime");async function nr(n,t,a){let i=await lt({id:n,fetch:!0},t);if(!i.mail)throw Error(i.error||a("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=i.summary.patchTotal||1,r=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),d=r(i.seriesParts||[]);(e>1||i.summary.isCover)&&d.size<e&&(await ce("thread.load",{id:n,fetchRemote:!0},t),i=await lt({id:n,fetch:!1},t),d=r(i.seriesParts||[]));let o=e===1&&!i.summary.isCover?[n]:Array.from({length:e},(m,h)=>d.get(h+1)?.id),c=o.flatMap((m,h)=>m?[]:[h+1]);if(c.length)throw Error(a("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let s=new Map;for(let m of o){let h=m===n?i.mail:(await lt({id:m,fetch:!0},t)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(a("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let u of h.patch.files){if(u.isBinary)throw Error(a("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(w=>w.type+w.text)])];s.set(u.path,(s.get(u.path)||"")+k.join(`
`)+`
`)}}return s}function Cn({line:n,sign:t,side:a}){return(0,P.jsxs)("div",{className:"kp-rev-line","data-side":n?a:"empty",children:[(0,P.jsx)("span",{className:"kp-rev-no",children:n?.no??""}),(0,P.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:n?t:""}),(0,P.jsx)("code",{children:n?.text??""})]})}function rr({row:n}){let t=cn(n),a=n.left&&n.right&&!t?"old":"both",i=n.left&&n.right&&!t?"new":"both";return(0,P.jsxs)("div",{className:"kp-rev-row",children:[(0,P.jsxs)("div",{className:"kp-rev-cell","data-side":n.left?a:"empty",children:[n.left&&(0,P.jsx)("span",{className:"kp-rev-no",children:n.left.no}),(0,P.jsx)("code",{children:n.left?.text??""})]}),(0,P.jsxs)("div",{className:"kp-rev-cell","data-side":n.right?i:"empty",children:[n.right&&(0,P.jsx)("span",{className:"kp-rev-no",children:n.right.no}),(0,P.jsx)("code",{children:n.right?.text??""})]})]})}function ir({row:n}){if(cn(n))return(0,P.jsx)(Cn,{line:n.left,sign:" ",side:"both"});let a=[];return n.left&&a.push((0,P.jsx)(Cn,{line:n.left,sign:"-",side:"old"},"old")),n.right&&a.push((0,P.jsx)(Cn,{line:n.right,sign:"+",side:"new"},"new")),(0,P.jsx)(P.Fragment,{children:a})}function ar({compareFrom:n,mail:t,items:a,t:i,select:e,original:r}){let d=a.filter(x=>x.id!==t.id&&x.version!==t.patchVersion).sort((x,H)=>(H.version??0)-(x.version??0)),[o,c]=(0,Fe.useState)(n||d[0]?.id||""),[s,m]=(0,Fe.useState)(),[h,u]=(0,Fe.useState)(!1),[k,y]=(0,Fe.useState)(""),[w,T]=(0,Fe.useState)(""),[E,C]=(0,Fe.useState)("changes"),[D,Y]=(0,Fe.useState)(()=>Oe("rev-layout","unified")==="split"?"split":"unified"),B=(0,Fe.useRef)();(0,Fe.useEffect)(()=>()=>B.current?.abort(),[]),(0,Fe.useEffect)(()=>{n&&d.some(x=>x.id===n)&&_()},[n]);async function _(){let x=new AbortController;B.current=x,u(!0),m(void 0),y("");try{let H=await nr(o,x.signal,i),J=await nr(t.id,x.signal,i);x.signal.aborted||(m([H,J]),T([...new Set([...H.keys(),...J.keys()])].find(g=>H.get(g)!==J.get(g))||""))}catch(H){x.signal.aborted||y(de(H,i))}finally{x.signal.aborted||u(!1)}}let N=(0,Fe.useMemo)(()=>s&&w?xn(s[0].get(w)||"",s[1].get(w)||"",{timeout:350}):void 0,[s,w]),l=(0,Fe.useMemo)(()=>N?er(N):void 0,[N]),f=(0,Fe.useMemo)(()=>tr(l??[]),[l]),R=(0,Fe.useMemo)(()=>{if(!l)return[];let x=[];for(let H of l){let J=cn(H),g=x.at(-1);g&&g.same===J?g.rows.push(H):x.push({same:J,rows:[H]})}return x},[l]),S=(0,Fe.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(x=>s[0].get(x)!==s[1].get(x)):[],[s]),O=It(t).filter(x=>x.kind==="changelog"),Z=x=>s?s[0].has(x)?s[1].has(x)?"":i("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):i("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,P.jsxs)("section",{className:"kp-document",children:[(0,P.jsx)("div",{className:"kp-section-head",children:(0,P.jsx)("h3",{children:i("\u7248\u672C\u8BB0\u5F55","Revision history")})}),O.length>0?(0,P.jsxs)("div",{className:"kp-rev-note",children:[(0,P.jsx)("strong",{children:i("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),O.map((x,H)=>(0,P.jsx)("pre",{children:x.text},H)),(0,P.jsx)("button",{onClick:r,children:i("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,P.jsx)("p",{className:"kp-muted",children:i("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,P.jsx)("div",{className:"kp-related",children:a.map(x=>(0,P.jsxs)("button",{disabled:x.id===t.id,"aria-current":x.id===t.id,onClick:()=>e(x.id,x.subject),children:[(0,P.jsxs)("code",{children:["v",x.version??"?"]}),(0,P.jsx)("span",{children:x.subject}),x.id===t.id&&(0,P.jsx)("small",{children:i("\u5F53\u524D","Current")})]},x.id))}),d.length?(0,P.jsxs)("div",{className:"kp-rev-compare",children:[(0,P.jsxs)("div",{className:"kp-tools",children:[(0,P.jsx)("select",{"aria-label":i("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:o,onChange:x=>{m(void 0),y(""),c(x.target.value)},children:d.map(x=>(0,P.jsxs)("option",{value:x.id,children:["v",x.version," \u2192 v",t.patchVersion??"?"]},x.id))}),(0,P.jsx)("button",{className:"kp-primary",disabled:h,onClick:_,children:h?i("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):i("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),s&&w&&(0,P.jsxs)("div",{className:"kp-rev-summary",children:[(0,P.jsxs)("span",{children:[(0,P.jsx)("b",{children:S.length})," ",i("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,P.jsxs)("span",{className:"kp-plus",children:["+",f.added]}),(0,P.jsxs)("span",{className:"kp-minus",children:["-",f.removed]}),(0,P.jsx)("span",{className:"kp-flex"}),(0,P.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,P.jsx)("button",{type:"button","aria-pressed":D==="unified",title:i("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{Y("unified"),Re("rev-layout","unified")},children:(0,P.jsx)(q,{name:"unified",size:14})}),(0,P.jsx)("button",{type:"button","aria-pressed":D==="split",title:i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{Y("split"),Re("rev-layout","split")},children:(0,P.jsx)(q,{name:"split",size:14})})]}),(0,P.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,P.jsx)("button",{type:"button","aria-pressed":E==="changes",onClick:()=>C("changes"),children:i("\u4EC5\u53D8\u5316","Changes")}),(0,P.jsx)("button",{type:"button","aria-pressed":E==="full",onClick:()=>C("full"),children:i("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,P.jsx)("p",{children:i("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,P.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(w?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("div",{className:"kp-rev-files",children:[(0,P.jsxs)("span",{children:[i("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",S.length]}),S.map(x=>{let H=Z(x);return(0,P.jsxs)("button",{type:"button","aria-pressed":w===x,title:H?x+" \xB7 "+H:x,onClick:()=>T(x),children:[x,H&&(0,P.jsx)("small",{children:H})]},x)})]}),l?(0,P.jsx)("div",{className:"kp-rev-table-scroll",children:(0,P.jsxs)("div",{className:"kp-rev-table","data-layout":D,children:[D==="split"&&(0,P.jsxs)("div",{className:"kp-rev-head",children:[(0,P.jsx)("span",{children:i("\u4FEE\u6539\u524D","Before")}),(0,P.jsx)("span",{children:i("\u4FEE\u6539\u540E","After")})]}),R.map((x,H)=>E==="changes"&&x.same&&x.rows.length>5?(0,P.jsxs)("details",{className:"kp-rev-skip",children:[(0,P.jsx)("summary",{children:i(`\u5C55\u5F00 ${x.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${x.rows.length} unchanged lines`)}),x.rows.map((g,A)=>(0,P.jsx)("div",{children:D==="split"?(0,P.jsx)(rr,{row:g}):(0,P.jsx)(ir,{row:g})},A))]},H):(0,P.jsx)("div",{children:x.rows.map((g,A)=>(0,P.jsx)("div",{children:D==="split"?(0,P.jsx)(rr,{row:g}):(0,P.jsx)(ir,{row:g})},A))},H))]})}):(0,P.jsx)("p",{children:i("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,P.jsx)("p",{children:i("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var tt=require("react");function Ln(n){return Math.min(3600,Math.max(600,Math.floor((n||24e3)*.22)))}async function*dn(n,t,{language:a,budget:i,t:e},r){let d=Ln(i),o=!1;for(let c=0;c<n.length&&!r.aborted;){let s=[],m=0;for(let w=c;w<n.length;w++){let T="[[P"+(s.length+1)+`]]
`+n[w];if(s.length&&(o||m+T.length+2>d))break;s.push(T),m+=T.length+2}let h="",u="";if(await Ft({mailId:t,action:"translate",scope:"selection",language:a,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:w=>{h+=w},onError:w=>{u=w.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},r),r.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=k.map(w=>w[2].trim());if(k.length!==s.length||k.some((w,T)=>Number(w[1])!==T+1)||y.some(w=>!w)){if(s.length>1){o=!0;continue}let w=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!w)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[w]}yield{offset:c,values:y},c+=y.length}}var Dt=require("react");function or(n){return n.split(`
`).some(t=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(t))}function sr(n,t){let a=[],i,e,r=[];function d(){let o=r;if(r=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let c;for(let s of t)if(!(i&&i!==s.path&&i!==s.oldPath&&i!==s.newPath)){for(let m of s.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+o.length<=m.lines.length;h++){if(!o.every((y,w)=>{let T=m.lines[h+w];return y===T.type+T.text||!/^[+-]/.test(y)&&y===T.text}))continue;if(c)return;let u=m.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(c={path:s.path,line:k,side:u.type==="-"?"old":"new"})}}c&&a.push(c)}for(let o of n.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){d();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(c),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);s||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(d(),s&&(i=s[1],e=void 0),m&&(e=Number(m[1])),c.startsWith("+++ b/")&&(i=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?r.push(c):d()}return d(),a}function lr(n,t){let a=(0,Dt.useMemo)(()=>{let d=[];for(let[o,c]of It(n).entries())if(c.kind==="quote")for(let s of c.text.split(`
`)){let m=s.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,u=d.at(-1),k="> "+s.slice(m.length);u?.index===o&&u.depth===h?u.lines.push(k):d.push({index:o,depth:h,lines:[k]})}return d.map(({index:o,depth:c,lines:s})=>({index:o,depth:c,text:s.join(`
`)})).filter(o=>or(o.text))},[n]),i=(0,Dt.useRef)(new Map),[e,r]=(0,Dt.useState)();return(0,Dt.useEffect)(()=>{if(!t||!a.length||e?.source===n)return;let d=new AbortController;async function o(){let c=[],s=new Set([n.id.toLowerCase()]),m=n,h=Math.max(...a.map(u=>u.depth));for(let u=1;u<=h;u++){let k=m.inReplyTo||m.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let y=k.toLowerCase();s.add(y);let w=i.current.get(y)??(await lt({id:k,fetch:!0},d.signal)).mail;if(d.signal.aborted)return;if(!w||w.id.toLowerCase()!==y)break;if(i.current.set(y,w),w.isPatch&&!w.patch.truncated)for(let T of a.filter(E=>E.depth===u))for(let E of sr(T.text,w.patch.files))c.push({index:T.index,location:E,mail:w});m=w}d.signal.aborted||r({source:n,matches:c})}return o().catch(()=>{}),()=>d.abort()},[n,a,t,e]),e?.source===n?e.matches:Yr}var Yr=[];var je=require("react/jsx-runtime");function Gr(n,t,a){t.replaceChildren(...Array.from(n.childNodes,r=>r.cloneNode(!0)));let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),e=[];for(;i.nextNode();){let r=i.currentNode,d=r.data;if(!(!d.trim()||!/\p{L}/u.test(d)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(d)||r.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<d.length;){let c=Math.min(o+a-24,d.length);if(c<d.length){let s=d.lastIndexOf(" ",c);s>o+a/3&&(c=s+1)}d.slice(o,c).trim()&&e.push({node:r,original:d,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function cr({mail:n,language:t,budget:a,visible:i,images:e,t:r,inspect:d},o){let c=(0,tt.useRef)(null),s=(0,tt.useRef)(null),m=(0,tt.useRef)(),[h,u]=(0,tt.useState)(0),[k,y]=(0,tt.useState)(""),[w,T]=(0,tt.useState)(0),E=Ln(a);(0,tt.useLayoutEffect)(()=>{m.current=void 0,u(0),y("")},[n,t,e,E]),(0,tt.useLayoutEffect)(()=>{if(o&&!m.current&&c.current&&s.current&&(m.current=Gr(c.current,s.current,E),u(m.current.passages.length)),!m.current)return;let _=(o?c:s).current?.querySelectorAll("details"),N=(o?s:c).current?.querySelectorAll("details");_?.forEach((l,f)=>{N?.[f]&&(N[f].open=l.open)})},[n,e,t,E,o]),(0,tt.useEffect)(()=>{if(!o||!i||!m.current)return;let _=m.current,N=new AbortController;async function l(){let f=_.passages.slice(_.cursor).map(R=>R.original.slice(R.start,R.end));for await(let{values:R}of dn(f,n.id,{language:t,budget:a,t:r},N.signal)){if(N.signal.aborted)return;let S=new Set;R.forEach((O,Z)=>{let x=_.passages[_.cursor+Z],H=x.original.slice(x.start,x.end);x.translation=H.replace(/^(\s*)[\s\S]*?(\s*)$/,(J,g,A)=>g+O+A),S.add(x.node)});for(let O of S){let Z=_.passages.filter(g=>g.node===O),x=0,H="",J=Z[0].original;for(let g of Z)H+=J.slice(x,g.start)+(g.translation??J.slice(g.start,g.end)),x=g.end;O.data=H+J.slice(x)}_.cursor+=R.length,u(_.passages.length-_.cursor)}}return l().catch(f=>{N.signal.aborted||y(de(f,r))}),()=>N.abort()},[o,i,n,e,t,a,w,r]);let C=lr(n,i);(0,tt.useLayoutEffect)(()=>{if(!(!o||!s.current||!c.current))for(let _ of s.current.querySelectorAll(".kp-review-slot")){let N=c.current.querySelector(`[data-slot="${_.dataset.slot}"]`);N&&_.replaceChildren(...Array.from(N.childNodes,l=>l.cloneNode(!0)))}},[C,o,n,e,t,E]);function D(_){let N=_.target.closest("button[data-review-index]"),l=N&&C[Number(N.dataset.reviewIndex)];N&&l&&d({mail:l.mail,location:l.location,origin:N})}let Y=o&&!k&&h>0;return{content:(0,je.jsxs)(je.Fragment,{children:[o&&k&&(0,je.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,je.jsx)("button",{onClick:()=>{y(""),T(_=>_+1)},children:r("\u91CD\u8BD5","Retry")})]}),(0,je.jsx)("div",{ref:c,hidden:o,onClick:D,children:(0,je.jsx)(Zn,{mail:n,images:e,t:r,matches:C})}),(0,je.jsx)("div",{ref:s,hidden:!o,onClick:D})]}),running:Y,readText:()=>(o?s:c).current?.innerText||""}}function dr(n){let{content:t,running:a}=cr(n,n.translated);return(0,je.jsxs)(je.Fragment,{children:[a&&(0,je.jsx)("small",{role:"status",children:n.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),t]})}function pr(n){let{mail:t,t:a,notify:i}=n,[e,r]=(0,tt.useState)(!1),{content:d,running:o,readText:c}=cr(n,e);return(0,je.jsxs)("article",{className:"kp-letter-card",children:[(0,je.jsxs)("header",{className:"kp-section-head",children:[(0,je.jsx)("h3",{children:t.isCover?a("\u7CFB\u5217\u8BF4\u660E","Cover letter"):t.isPatch?a("\u8865\u4E01\u8BF4\u660E","Patch description"):a("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,je.jsx)("span",{className:"kp-flex"}),o&&(0,je.jsx)("small",{role:"status",children:a("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,je.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>r(!e),children:[(0,je.jsx)(q,{name:"translate",size:14}),e?a("\u663E\u793A\u539F\u6587","Show original"):a("\u7FFB\u8BD1","Translate")]}),(0,je.jsx)(xe,{icon:"copy",label:a("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>i(await wt(c())?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),d]})}var Ke=require("react");var se=require("react/jsx-runtime");function Zr({id:n,...t}){let{t:a}=t,[i,e]=(0,Ke.useState)(),[r,d]=(0,Ke.useState)(""),[o,c]=(0,Ke.useState)(0);return(0,Ke.useEffect)(()=>{let s=new AbortController;return d(""),lt({id:n,fetch:!0},s.signal).then(m=>{s.signal.aborted||(e(m),d(m.error||""))}).catch(m=>{s.signal.aborted||d(de(m,a))}),()=>s.abort()},[n,o]),i?.mail?(0,se.jsx)(dr,{mail:i.mail,images:!1,...t}):r?(0,se.jsxs)("p",{role:"alert",children:[r,(0,se.jsx)("button",{onClick:()=>c(s=>s+1),children:a("\u91CD\u8BD5","Retry")})]}):(0,se.jsx)("small",{children:a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function ur({thread:n,id:t,locale:a,language:i,budget:e,visible:r,inspect:d,t:o,busy:c,error:s,load:m,open:h}){let[u,k]=(0,Ke.useState)(!1),[y,w]=(0,Ke.useState)(()=>new Map),[T,E]=(0,Ke.useState)(""),[C,D]=(0,Ke.useState)(new Set),[Y,B]=(0,Ke.useState)(),_=(0,Ke.useRef)(new Map),N=(0,Ke.useMemo)(()=>{let f=n?.flat??[],R=new Map(f.map(Z=>[Z.id,Z])),S=new Map,O=new Set;return f.map(Z=>{let x=Z.parentId?R.get(Z.parentId):void 0;x&&(C.has(x.id)||O.has(x.id))&&O.add(Z.id);let H=x?(S.get(x.id)??0)+1:0;return S.set(Z.id,H),{node:Z,parent:x,level:H,visible:!O.has(Z.id)}})},[n,C]),l=(0,Ke.useMemo)(()=>{let f=N.filter(({node:R,visible:S})=>S&&R.id!==Y).map(({node:R})=>R.excerpt||R.summary.baseSubject).filter(R=>R&&!y.has(R));return[...new Set(f)]},[N,Y,y]);return(0,Ke.useEffect)(()=>{if(!r||!u||T||!l.length)return;let f=new AbortController;async function R(){for await(let{values:S}of dn(l,t,{language:i,budget:e,t:o},f.signal)){if(f.signal.aborted)return;w(O=>{let Z=new Map(O);return S.forEach((x,H)=>Z.set(l[H],x)),Z});return}}return R().catch(S=>{f.signal.aborted||E(de(S,o))}),()=>f.abort()},[r,u,l,t,i,e,o,T]),(0,se.jsxs)("section",{className:"kp-discussion",children:[(0,se.jsxs)("header",{className:"kp-section-head",children:[(0,se.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,se.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(n?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(n?.count??0)+" messages including original")})]}),(0,se.jsx)("span",{className:"kp-flex"}),u&&l.length>0&&!T&&(0,se.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,se.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!N.length,onClick:()=>{E(""),k(!u)},children:[(0,se.jsx)(q,{name:"translate",size:14}),u?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),n?.source!=="remote-thread"&&(0,se.jsxs)("button",{className:"kp-btn",onClick:m,disabled:c,children:[(0,se.jsx)(q,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&T&&(0,se.jsxs)("p",{className:"kp-notice",role:"alert",children:[T," ",(0,se.jsx)("button",{onClick:()=>E(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,se.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!N.length&&(0,se.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),N.map(({node:f,parent:R,level:S,visible:O})=>{let Z=f.excerpt||f.summary.baseSubject,x=Y===f.id,H=R&&(R.summary.fromName||R.summary.fromEmail),J=f.summary.fromName||f.summary.fromEmail;return(0,se.jsx)(Ct,{open:O,children:(0,se.jsxs)("article",{ref:g=>{g?_.current.set(f.id,g):_.current.delete(f.id)},tabIndex:-1,className:"kp-thread-card","data-current":f.id===t,style:{marginInlineStart:Math.min(S,4)*10},children:[(0,se.jsxs)("header",{children:[(0,se.jsx)("strong",{children:J}),(0,se.jsx)("time",{children:Mt(f.summary.date,a)}),(0,se.jsx)("span",{className:"kp-flex"}),f.children.length>0&&(0,se.jsx)(xe,{icon:"right",expanded:!C.has(f.id),count:f.children.length,label:C.has(f.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>D(g=>{let A=new Set(g);return A.has(f.id)?A.delete(f.id):A.add(f.id),A})}),(0,se.jsx)(xe,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(f.id)})]}),(0,se.jsxs)("div",{className:"kp-reply-actions",children:[R&&(0,se.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+H,onClick:()=>{let g=_.current.get(R.id);g?.focus({preventScroll:!0}),g?.scrollIntoView({block:"nearest"})},children:[(0,se.jsx)(q,{name:"reply",size:12}),(0,se.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),H]})]}),(0,se.jsx)(Vt,{expanded:x,onClick:()=>B(x?void 0:f.id),children:x?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!x&&Z&&(0,se.jsx)("button",{className:"kp-reply-preview",onClick:g=>{g.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),B(f.id)},children:u&&y.get(Z)||Z}),(0,se.jsx)(Ct,{open:x,children:(0,se.jsx)(Zr,{inspect:d,id:f.id,t:o,language:i,budget:e,translated:u,visible:r&&O&&x})})]})},f.id)})]})}var kt=require("react");var ut=require("react");var pt=require("react/jsx-runtime");function fr({choices:n,current:t,busy:a,t:i,send:e}){let[r,d]=(0,ut.useState)(""),[o,c]=(0,ut.useState)(!1),[s,m]=(0,ut.useState)(-1),h=JSON.stringify([t.scope,t.filePath]),[u,k]=(0,ut.useState)(),y=u?.context===h?u.task:t,w=(0,ut.useRef)(null),T=(0,ut.useRef)(null),E=(0,ut.useId)(),C=r.toLowerCase().trim(),D=n.filter(l=>l.label.toLowerCase().includes(C)).sort((l,f)=>+(f.scope===t.scope)-+(l.scope===t.scope)),Y=o&&D.length>0,B=Y&&s>=0&&s<D.length?s:-1;function _(l){k({task:l,context:h}),d(l.label),m(-1),w.current?.focus(),c(!1)}function N(){c(!1),m(-1)}return(0,ut.useLayoutEffect)(()=>{if(B<0||!T.current)return;let l=T.current.children[B];l.offsetTop<T.current.scrollTop?T.current.scrollTop=l.offsetTop:l.offsetTop+l.offsetHeight>T.current.scrollTop+T.current.clientHeight&&(T.current.scrollTop=l.offsetTop+l.offsetHeight-T.current.clientHeight)},[B]),(0,pt.jsxs)(pt.Fragment,{children:[(0,pt.jsxs)("p",{className:"kp-question-scope",children:[i("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,pt.jsx)("strong",{children:y.filePath||y.source})]}),(0,pt.jsxs)("form",{className:"kp-question",onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||N()},onSubmit:l=>{l.preventDefault();let f=r.trim();!f||a||(N(),e(y,f),d(""),k(void 0))},children:[Y&&(0,pt.jsx)("div",{id:E,ref:T,role:"listbox","aria-label":i("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:D.map((l,f)=>(0,pt.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:E+"-"+f,"aria-selected":B===f,onMouseDown:R=>R.preventDefault(),onClick:()=>_(l),children:l.label},l.scope+l.label))}),(0,pt.jsx)("input",{ref:w,role:"combobox","aria-label":i("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":Y,"aria-controls":Y?E:void 0,"aria-activedescendant":B>=0?E+"-"+B:void 0,autoComplete:"off",value:r,maxLength:900,placeholder:i("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:l=>{d(l.target.value),l.target.value.trim()||k(void 0),c(!0),m(-1)},onKeyDown:l=>{if(l.nativeEvent.isComposing){l.key==="Enter"&&l.preventDefault();return}l.key==="Escape"&&o?(l.preventDefault(),l.stopPropagation(),N()):(l.key==="ArrowDown"||l.key==="ArrowUp")&&D.length?(l.preventDefault(),c(!0),m(B<0?l.key==="ArrowDown"?0:D.length-1:(B+(l.key==="ArrowDown"?1:-1)+D.length)%D.length)):l.key==="Enter"&&B>=0&&(l.preventDefault(),_(D[B]))}}),(0,pt.jsx)(xe,{icon:"send",type:"submit",label:i("\u53D1\u9001\u95EE\u9898","Send question"),disabled:a||!r.trim()})]})]})}var le=require("react/jsx-runtime");function mr({id:n,initial:t,timeline:a,choices:i,current:e,evidence:r,viewSource:d,language:o,t:c,close:s,notify:m}){let[h,u]=(0,kt.useState)(!1),[k,y]=(0,kt.useState)([]),w=(0,kt.useRef)(),T=(0,kt.useRef)(null),E=(0,kt.useRef)(!0),C=k.at(-1),D=C?.answer.length??0,Y=k.length>0,B=C?.status==="busy";function _(){w.current?.abort(),y(l=>l.map((f,R)=>R===l.length-1&&f.status==="busy"?{...f,status:"stopped"}:f))}function N(l,f,R){w.current?.abort();let S=new AbortController;w.current=S;let Z=k.filter(g=>g.status==="done"&&g.task.scope===l.scope&&g.task.filePath===l.filePath).slice(-2).map(g=>JSON.stringify([g.question||g.task.label,g.answer.slice(0,410)])).join(`
`),x=R?{...R.request,force:!0}:{mailId:n,action:f?"custom":l.action,scope:l.scope,filePath:l.filePath,language:o,question:[f,l.citationHint,Z&&f?"Earlier exchanges, context only: "+Z:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},H={task:l,request:x,sources:R?.sources??(l.scope==="thread"||l.scope==="series"?r:r.filter(g=>g.id===n)),question:f??R?.question,answer:"",model:"",cached:!1,status:"busy"};E.current=!0,y(g=>[...R?g.slice(0,-1):g,H]);function J(g){S.signal.aborted||y(A=>A.map((ge,ae)=>ae===A.length-1?g(ge):ge))}Ft(x,{onMeta:g=>{g&&typeof g=="object"&&J(A=>({...A,model:"model"in g?String(g.model):"",cached:"cached"in g&&g.cached===!0}))},onDelta:g=>J(A=>({...A,answer:A.answer+g})),onDone:()=>J(g=>({...g,status:"done"})),onError:g=>J(A=>({...A,status:"failed",error:mn(g.code,g.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},S.signal).catch(g=>J(A=>({...A,status:"failed",error:de(g,c)})))}return(0,kt.useEffect)(()=>(N(t),()=>w.current?.abort()),[]),(0,kt.useEffect)(()=>{if(!Y)return;let l=T.current?.closest(".kp-companion");if(!l)return;let f=()=>{E.current=l.scrollHeight-l.scrollTop-l.clientHeight<80};return l.addEventListener("scroll",f,{passive:!0}),()=>l.removeEventListener("scroll",f)},[Y]),(0,kt.useEffect)(()=>{(k.length>1||C?.status==="busy")&&E.current&&T.current?.scrollIntoView({block:"nearest"})},[k.length,D,C?.status]),(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("header",{className:"kp-section-head",children:[(0,le.jsxs)("h3",{children:[(0,le.jsx)(q,{name:t.action==="translate"?"translate":"idea"}),t.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,le.jsx)("span",{className:"kp-flex"}),s&&(0,le.jsx)(xe,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,le.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,le.jsxs)("button",{"aria-pressed":!h,onClick:()=>u(!1),children:[(0,le.jsx)(q,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,le.jsxs)("button",{"aria-pressed":h,onClick:()=>u(!0),children:[(0,le.jsx)(q,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,le.jsx)("div",{hidden:!h,children:a}),(0,le.jsxs)("div",{hidden:h,children:[k.map((l,f)=>{let R=(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("p",{className:"kp-answer-source",children:[l.task.source," ",l.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),l.answer&&(0,le.jsx)("div",{onClick:O=>{let Z=O.target.closest("a");if(!Z)return;let x=new URL(Z.href);if(x.hostname!=="lore.kernel.org")return;let H="";try{H=decodeURIComponent(x.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let J=l.sources.find(g=>g.id.toLowerCase()===H.toLowerCase());if(J){O.preventDefault();let g=x.hash.match(/^#(P|L)(\d+)$/);d(J.id,g?.[1]==="L"?l.task.filePath:void 0,g?Number(g[2]):void 0)}},children:(0,le.jsx)(ln,{text:l.answer})}),l.status==="busy"&&(0,le.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,le.jsx)("span",{className:"kp-spinner"}),l.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,le.jsx)(xe,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:_})]}),(l.status==="failed"||l.status==="stopped")&&(0,le.jsxs)("p",{className:"kp-notice",role:"status",children:[l.error||c("\u5DF2\u505C\u6B62","Stopped")," ",f===k.length-1&&(0,le.jsx)(xe,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>N(l.task,void 0,l)})]}),l.status==="done"&&(0,le.jsxs)("div",{className:"kp-answer-meta",children:[(0,le.jsx)("button",{className:"kp-text",onClick:()=>d(n,l.task.filePath,void 0,l.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:l.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,le.jsx)("small",{children:l.model}),(0,le.jsx)(xe,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>m(await wt(l.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),S=l.question||l.task.label;return f===k.length-1?(0,le.jsxs)("article",{ref:T,children:[(0,le.jsx)("h4",{children:S}),R]},f):(0,le.jsxs)("details",{className:"kp-prior",children:[(0,le.jsx)(Ue,{children:S}),R]},f)}),i&&(0,le.jsx)(fr,{choices:i,current:e,busy:!!B,t:c,send:N})]})]})}var we=require("react");var F=require("react/jsx-runtime");function Xr(n){let t=[],a=[],i=[];function e(){for(let r=0;r<Math.max(a.length,i.length);r++)t.push({left:a[r],right:i[r]});a=[],i=[]}for(let r of n)r.type==="-"?(i.length&&e(),a.push(r)):r.type==="+"?i.push(r):(e(),t.push({left:r,right:r}));return e(),t}function pn(n,t=1e3){let a=Math.max(140,Math.min(360,t-220));return Math.min(a,Math.max(140,n))}function Jr(n){let t=0;for(let a of n)t+=a==="	"?4:1;return t}function ei(n){return Math.abs(n-50)<=3.5?50:n}function ti({lines:n,wrap:t,split:a,tableWidth:i,onSplit:e,onEnsureWrap:r,t:d,onCopyLine:o}){let c=(0,we.useMemo)(()=>Xr(n),[n]),s=(0,we.useRef)(),m=t?void 0:{width:`calc(${i}ch)`,minWidth:"100%"};return(0,F.jsxs)("div",{className:"kp-split-wrap","data-wrap":t,children:[(0,F.jsxs)("table",{className:"kp-paired-table","data-wrap":t,style:m,children:[(0,F.jsxs)("colgroup",{children:[(0,F.jsx)("col",{style:t?{width:`${a}%`}:{width:"50%"}}),(0,F.jsx)("col",{style:t?{width:`${100-a}%`}:{width:"50%"}})]}),(0,F.jsx)("thead",{children:(0,F.jsxs)("tr",{children:[(0,F.jsx)("th",{scope:"col",children:d("\u4FEE\u6539\u524D","Before")}),(0,F.jsx)("th",{scope:"col",children:d("\u4FEE\u6539\u540E","After")})]})}),(0,F.jsx)("tbody",{children:c.map(({left:h,right:u},k)=>(0,F.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((y,w)=>(0,F.jsx)("td",{"data-change":y?.type,children:(0,F.jsxs)("div",{className:"kp-paired-line",children:[y?(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:d("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(y),children:w===0?y.oldNo:y.newNo}):(0,F.jsx)("span",{}),(0,F.jsxs)("code",{children:[y?.type==="-"?"\u2212 ":y?.type==="+"?"+ ":"",y?.text]})]})},w))},k))})]}),(0,F.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":d("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:d("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(a),style:{left:`${t?a:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),t||r(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(s.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=s.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;e(Math.min(80,Math.max(20,ei(k))))},onPointerUp:h=>{s.current?.id===h.pointerId&&(s.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=a-u;else if(h.key==="ArrowRight")k=a+u;else return;h.preventDefault(),t||r(),e(Math.min(80,Math.max(20,k)))}})]})}function Mn({mail:n,path:t,selectPath:a,lineJump:i,mode:e,setMode:r,notify:d,t:o}){let c=n.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,we.useState)(c.length>1&&!i),[u,k]=(0,we.useState)(()=>Oe("diff-wrap",!1)),[y,w]=(0,we.useState)(()=>{let M=Number(Oe("diff-split",50));return Number.isFinite(M)?Math.min(80,Math.max(20,M)):50}),T=(0,we.useRef)(Oe("diff-scroll/"+n.id,{})),E=(0,we.useRef)(null),C=(0,we.useRef)(null),[D,Y]=(0,we.useState)(()=>{let M=Number(Oe("diff-tree-width",220));return pn(Number.isFinite(M)?M:220)}),[B,_]=(0,we.useState)(!1),N=(0,we.useRef)(),l=(0,we.useMemo)(()=>{let M=new Map;for(let G of c){let ne=G.path.lastIndexOf("/"),ee=ne<0?"./":G.path.slice(0,ne+1),Ae=M.get(ee);Ae?Ae.push(G):M.set(ee,[G])}return[...M]},[c]),f=c.find(M=>M.path===t)||c[0],R=(0,we.useMemo)(()=>{if(!f)return 50;let M=16;for(let G of f.hunks)for(let ne of G.lines)M=Math.max(M,Jr((ne.type===" "?"+":ne.type)+" "+ne.text));return(M+9)*2},[f]),[S,O]=(0,we.useState)(700),[Z,x]=(0,we.useState)(0),H=(0,we.useRef)(null),J=(0,we.useRef)(!1);(0,we.useLayoutEffect)(()=>{H.current&&f&&(H.current.scrollLeft=0,H.current.scrollTop=T.current[f.path]||0)},[f?.path]);function g(M){if(!f||M<0||M>=f.hunks.length)return;let G=f.hunks.slice(0,M+1).reduce((ne,ee)=>ne+ee.lines.length,0);O(ne=>Math.max(ne,G)),J.current=!0,x(M)}(0,we.useEffect)(()=>{if(J.current){J.current=!1;let M=H.current?.querySelector('[data-hunk="'+Z+'"]');M&&(M.open=!0,M.scrollIntoView({block:"start"}))}},[Z,S]),(0,we.useEffect)(()=>{O(700),x(0)},[f?.path]);let A=M=>{let G=Math.min(80,Math.max(20,M));w(G),Re("diff-split",G)},ge=M=>{let G=pn(Math.round(M),E.current?.clientWidth??1e3);Y(G),Re("diff-tree-width",G)};if((0,we.useEffect)(()=>{if(!i||f?.path!==i.path)return;let M=f.hunks.findIndex(ne=>ne.lines.some(ee=>(i.side==="old"?ee.oldNo:ee.newNo)===i.line));if(M<0)return;g(M),E.current&&E.current.clientWidth<=620&&h(!1);let G=requestAnimationFrame(()=>{let ne=i.side||"new",ee=H.current?.querySelector(`[data-${ne}-line="${i.line}"]`);if(ee){let Ae=ee.closest("details");Ae&&(Ae.open=!0),ee.tabIndex=-1,ee.focus({preventScroll:!0}),(ee.querySelector(`td:nth-child(${ne==="old"?1:2}) .kp-paired-line > span`)||ee).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(G)},[i,f?.path,e]),!f)return(0,F.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let ae=async M=>{M&&d(await wt(M)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Ze=M=>{let G=M?.newNo??M?.oldNo;G!==void 0&&ae(`${f.path}:${G}`)},Le=S,De=f.hunks.reduce((M,G)=>M+G.lines.length,0);return(0,F.jsxs)("section",{className:"kp-changes",children:[(0,F.jsxs)("div",{className:"kp-change-toolbar",children:[(0,F.jsxs)("button",{ref:C,"aria-expanded":m,onClick:()=>h(!m),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,F.jsx)(q,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,F.jsx)("small",{children:c.length})]}),f.hunks.length>1&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("button",{disabled:!Z,onClick:()=>g(Z-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,F.jsxs)("small",{children:[Z+1,"/",f.hunks.length]}),(0,F.jsx)("button",{disabled:Z===f.hunks.length-1,onClick:()=>g(Z+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,F.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,F.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{Re("diff-wrap",!u),k(!u)},children:[(0,F.jsx)(q,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,F.jsx)("button",{"aria-label":s,title:s,onClick:()=>r(e==="split"?"unified":"split"),children:(0,F.jsx)(q,{name:e==="split"?"split":"unified"})}),(0,F.jsx)("button",{title:o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{ae(f.path)},children:(0,F.jsx)(q,{name:"copy"})}),(0,F.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Jt(an(n,"patch"),n.patch.diffText||n.bodyText,"text/x-patch"),children:(0,F.jsx)(q,{name:"download"})})]}),(0,F.jsxs)("div",{className:"kp-diff-workspace",ref:E,"data-tree-dragging":B||void 0,style:{"--kp-file-tree-width":D+"px"},children:[(0,F.jsx)("nav",{hidden:!m,ref:M=>{M&&(M.inert=!m)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:l.map(([M,G])=>(0,F.jsxs)("details",{open:!0,children:[(0,F.jsx)(Ue,{title:M,children:M}),G.map(ne=>(0,F.jsxs)("button",{"aria-current":ne.path===f.path,title:ne.path,onClick:()=>{a(ne.path),E.current&&E.current.clientWidth<=620&&(h(!1),C.current?.focus({preventScroll:!0}))},children:[(0,F.jsx)(q,{name:"files",size:12}),ne.path.split("/").pop()]},ne.path))]},M))}),(0,F.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":D,onPointerDown:M=>{!M.isPrimary||M.button!==0||(M.preventDefault(),M.currentTarget.setPointerCapture(M.pointerId),N.current={id:M.pointerId,startX:M.clientX,startWidth:D,workspaceWidth:E.current?.clientWidth??1e3},_(!0))},onPointerMove:M=>{let G=N.current;!G||G.id!==M.pointerId||ge(pn(G.startWidth+M.clientX-G.startX,G.workspaceWidth))},onPointerUp:M=>{N.current?.id===M.pointerId&&(N.current=void 0,_(!1))},onLostPointerCapture:()=>{N.current=void 0,_(!1)},onDoubleClick:()=>ge(220),onKeyDown:M=>{let G=M.shiftKey?32:12,ne=Math.max(140,Math.min(360,(E.current?.clientWidth??1e3)-220)),ee;if(M.key==="Home")ee=140;else if(M.key==="End")ee=ne;else if(M.key==="ArrowLeft")ee=D-G;else if(M.key==="ArrowRight")ee=D+G;else return;M.preventDefault(),ge(pn(ee,E.current?.clientWidth??1e3))}}),(0,F.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!u,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:H,onScroll:M=>{!M.currentTarget.clientHeight||T.current[f.path]===M.currentTarget.scrollTop||(T.current[f.path]=M.currentTarget.scrollTop,Re("diff-scroll/"+n.id,T.current))},children:[(0,F.jsxs)("div",{className:"kp-file-meta",children:[(0,F.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[f.status]}),(0,F.jsxs)("code",{children:[f.oldPath!==f.newPath&&f.status==="renamed"?f.oldPath+" \u2192 ":"",f.path]}),(0,F.jsxs)("span",{className:"kp-plus",children:["+",f.additions]}),(0,F.jsxs)("span",{className:"kp-minus",children:["\u2212",f.deletions]})]}),!f.hunks.length&&(0,F.jsx)("p",{children:f.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),f.hunks.map((M,G)=>{if(Le<=0)return null;let ne=M.lines.slice(0,Le);return Le-=ne.length,(0,F.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":G,children:[(0,F.jsxs)(Ue,{children:["@@ \u2212",M.oldStart,",",M.oldLines," +",M.newStart,",",M.newLines," @@ ",M.header]}),(0,F.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,F.jsx)(ti,{lines:ne,wrap:u,split:y,tableWidth:R,onSplit:A,onEnsureWrap:()=>{k(!0),Re("diff-wrap",!0)},t:o,onCopyLine:Ze}):(0,F.jsx)("table",{children:(0,F.jsx)("tbody",{children:ne.map((ee,Ae)=>(0,F.jsxs)("tr",{"data-old-line":ee.oldNo,"data-new-line":ee.newNo,children:[(0,F.jsx)("th",{children:ee.oldNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${ee.oldNo}`)},children:ee.oldNo})}),(0,F.jsx)("th",{children:ee.newNo!==void 0&&(0,F.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${ee.newNo}`)},children:ee.newNo})}),(0,F.jsxs)("td",{"data-change":ee.type,children:[ee.type," ",ee.text]})]},Ae))})})})]},f.path+"/"+G)}),S<De&&(0,F.jsx)("button",{className:"kp-btn",onClick:()=>O(M=>M+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),n.patch.truncated&&(0,F.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var L=require("react/jsx-runtime");function ni({id:n,filename:t,t:a,notify:i}){let[e,r]=(0,ue.useState)(),[d,o]=(0,ue.useState)("");(0,ue.useEffect)(()=>{let s=new AbortController;return ce("raw.get",{id:n},s.signal).then(m=>{s.signal.aborted||r(m)}).catch(m=>{s.signal.aborted||o(de(m,a))}),()=>s.abort()},[n]);async function c(s){i(await wt(s)?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,L.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":a("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,L.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":a("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,L.jsxs)("button",{"aria-label":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(n),children:[(0,L.jsx)(q,{name:"hash",size:14}),(0,L.jsx)("span",{children:a("\u590D\u5236 ID","Copy ID")})]}),(0,L.jsxs)("button",{"aria-label":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(n)+"/"),children:[(0,L.jsx)(q,{name:"link",size:14}),(0,L.jsx)("span",{children:a("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,L.jsxs)("button",{"aria-label":a("\u590D\u5236\u539F\u4FE1","Copy original"),title:a("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,L.jsx)(q,{name:"copy",size:14}),(0,L.jsx)("span",{children:a("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,L.jsxs)("button",{"aria-label":a("\u5BFC\u51FA .eml","Export .eml"),title:a("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Jt(t,e.raw,"message/rfc822"),children:[(0,L.jsx)(q,{name:"download",size:14}),(0,L.jsx)("span",{children:a("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,L.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,L.jsx)("p",{children:d||(e?a("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function ri({label:n}){return(0,L.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":n,children:[(0,L.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-sr-only",children:n})]})}function hr({compareFrom:n,openLetter:t,id:a,row:i,box:e,t:r,locale:d,select:o,selectPart:c,notify:s,active:m,onReady:h,aiOpen:u,closeAi:k,overlay:y,divider:w,parent:T,back:E}){let[C,D]=(0,ue.useState)(),[Y,B]=(0,ue.useState)(""),[_,N]=(0,ue.useState)(0),[l]=(0,ue.useState)(()=>Oe("position/"+a,{})),[f,R]=(0,ue.useState)(n?"versions":t?"letter":["raw","letter","thread","files","versions"].includes(l.tab||"")?l.tab:"letter"),[S,O]=(0,ue.useState)(l.file),[Z,x]=(0,ue.useState)(!1),H=(0,ue.useId)(),J=(0,ue.useRef)(l.positions||{}),g=f==="files"?f+"/"+(S||""):f,A=e.diffMode,ge=I=>{e.setDiffMode(I),sn({diffMode:I})},[ae,Ze]=(0,ue.useState)(f==="thread"),[Le,De]=(0,ue.useState)(f==="files"),[M,G]=(0,ue.useState)(f==="letter"),[ne,ee]=(0,ue.useState)(!1),[Ae,it]=(0,ue.useState)(""),[bt,vt]=(0,ue.useState)(!1);(0,ue.useEffect)(()=>{u&&C?.mail&&vt(!0)},[u,C?.mail]),(0,ue.useEffect)(()=>{m&&h(C?.mail?a:void 0)},[m,h,a,C?.mail]);let Pe=(0,ue.useRef)(),$e=(0,ue.useRef)(null);(0,ue.useEffect)(()=>{let I=new AbortController;return B(""),lt({id:a,fetch:!0},I.signal).then(re=>{I.signal.aborted||(D(re),B(re.error||""))}).catch(re=>{I.signal.aborted||B(de(re,r))}),()=>I.abort()},[a,_]),(0,ue.useEffect)(()=>()=>Pe.current?.abort(),[]),(0,ue.useLayoutEffect)(()=>{if(!C)return;f==="thread"&&Ze(!0),f==="files"&&De(!0),f==="letter"&&G(!0);let I=$e.current;I&&(I.scrollTop=J.current[g]||0),Re("position/"+a,{tab:f,file:S,positions:J.current})},[f,g,C,S,a,ae,Le,M]);let fe=C?.summary,ke=C?.mail,Ce=e.settings.aiLanguage==="auto"?d:e.settings.aiLanguage,z=fe?.baseSubject||(i.id===a?i.title:""),te=!!e.flags.favorite[a.toLowerCase()],ye=!!e.flags.read?.[a.toLowerCase()],me=e.flags.watch?.[a.toLowerCase()]!==void 0,Qe=C?.thread,Xe=ke?.patch.files||[],Je=C?.revisions?.items||[],dt=C?.seriesParts||[],Bt={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},nt=[["letter",r("\u6B63\u6587","Letter")]];nt.push(["thread",r("\u8BA8\u8BBA","Discussion"),Math.max(0,(Qe?.count??1)-1)]),(Xe.length||!C)&&nt.push(["files",r("\u4EE3\u7801\u5DEE\u5F02","Diff"),Xe.length]),(Je.length>1||(fe?.patchVersion??i.version??0)>1)&&nt.push(["versions",r("\u7248\u672C","Versions"),Je.length]),nt.push(["raw",r("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let et={action:"plain",scope:"mail",label:r("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:r("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+z,citationHint:ke&&ke.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#P<number>). Passage anchors: "+It(ke).slice(0,8).map((I,re)=>"P"+(re+1)+"="+I.text.slice(0,75)).join(" | "):void 0},at=[],Ee=(I,re,be)=>at.push({...I,label:r(re,be)});if(ke?.isPatch?(Ee(et,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),Ee(et,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),Ee(et,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(Ee(et,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),Ee(et,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),Ee(et,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),Ee(et,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),Ee(et,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),dt.length>1){let I={action:"explain",scope:"series",label:"",source:r("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+dt.length};Ee(I,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),Ee(I,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let ft={action:"thread-summary",scope:"thread",label:r("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:r("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Qe?.count??0)};(Qe?.count??0)>1&&(Ee(ft,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),Ee(ft,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),Ee(ft,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let ot={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#L<number>).",scope:"file",filePath:S||Xe[0]?.path,label:r("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:S||Xe[0]?.path||""};f==="files"&&ot.filePath&&(Ee(ot,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),Ee(ot,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),Ee(ot,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let Pt=f==="files"?ot:f==="thread"?ft:et,yt=[...Qe?.flat.map(I=>I.summary)??[],...dt],Ye=Array.from(new Map([...fe?[fe]:[],...yt].map(I=>[I.id,{id:I.id,title:I.baseSubject||I.subject,author:I.fromName}])).values()),[ze,Ge]=(0,ue.useState)(),[Lt,Ve]=(0,ue.useState)("");function Te(I){Ve(I.location.path),Ge(I)}function _e(){let I=ze?.origin;Ge(void 0),requestAnimationFrame(()=>I?.focus({preventScroll:!0}))}let[zt,At]=(0,ue.useState)();function mt(I,re,be,Q){if(re&&Xe.some(K=>K.path===re))j(re),be&&At({path:re,line:be,sequence:Date.now()});else if(I===a)R("letter"),requestAnimationFrame(()=>{let K=(be?$e.current?.querySelector('[data-paragraph="'+(be-1)+'"]'):void 0)||Array.from($e.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find($=>Q&&$.textContent?.includes(Q));K&&(K.tabIndex=-1,K.focus(),K.scrollIntoView({block:"center"}))});else{let K=Ye.find($=>$.id===I)||Qe?.flat.find($=>$.id===I)?.summary;K&&o(I,"title"in K?K.title:K.baseSubject)}y&&k()}let p={...et,action:"custom",label:r("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",et.citationHint].filter(Boolean).join(`
`)};function j(I){O(I),R("files")}async function oe(){if(Pe.current)return;let I=new AbortController;Pe.current=I,ee(!0),it("");try{let re=await ce("thread.load",{id:a,fetchRemote:!0},I.signal);if(I.signal.aborted)return;if(re.error&&it(re.error),re.thread&&D(be=>be&&{...be,thread:re.thread}),re.thread&&!re.error){let be=await lt({id:a,fetch:!1},I.signal);I.signal.aborted||D({...be,thread:re.thread})}}catch(re){I.signal.aborted||it(de(re,r))}finally{Pe.current=void 0,I.signal.aborted||ee(!1)}}let pe=ke?.fromName||fe?.fromName||(a===i.id?i.author:""),ve=ke?.fromEmail||fe?.fromEmail||(a===i.id?i.authorEmail:""),We=pe&&ve&&pe!==ve?`${pe} <${ve}>`:ve||pe,ht=ke?.mime?.to??ke?.to??fe?.to??[],Nt=ke?.mime?.cc??[],Et=ke?.rawHeaders?.find(([I])=>I.toLowerCase()==="date")?.[1]||Mt(fe?.date||(a===i.id?i.date:0),d);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("div",{hidden:!!ze,className:"kp-primary-column","data-covered":y&&u,ref:I=>{I&&(I.inert=y&&u)},children:[T&&(0,L.jsxs)("button",{className:"kp-return",onClick:E,children:[(0,L.jsx)(q,{name:"back",size:14}),r("\u8FD4\u56DE ","Back to "),T]}),(0,L.jsxs)("header",{className:"kp-letterhead",children:[(0,L.jsx)("h2",{children:(0,L.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Z,"aria-controls":H,title:Z?r("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):r("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>x(!Z),children:[(0,L.jsx)("span",{children:z||r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,L.jsx)(q,{name:"right",size:15})]})}),(0,L.jsxs)("div",{className:"kp-byline",children:[(0,L.jsx)("span",{className:"kp-sender",title:fe?.fromEmail,children:pe}),(0,L.jsx)("span",{children:"\xB7"}),(0,L.jsx)("span",{className:"kp-origin",children:fe?.list||i.list}),(0,L.jsx)("time",{children:Mt(fe?.date||i.date,d)}),(0,L.jsxs)("span",{className:"kp-type",children:[(0,L.jsx)(en,{type:fe?.type||i.type,version:fe?.patchVersion,t:r}),fe?.patchTotal?" \xB7 "+(fe.isCover?r("\u7CFB\u5217\u8BF4\u660E \xB7 "+fe.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+fe.patchTotal+" patches"):r("\u7B2C "+fe.patchIndex+" \u4E2A\uFF0C\u5171 "+fe.patchTotal+" \u4E2A","Patch "+fe.patchIndex+" of "+fe.patchTotal)):""]}),(0,L.jsx)("span",{className:"kp-flex"}),(0,L.jsx)(xe,{icon:"star",label:te?r("\u53D6\u6D88\u6536\u85CF","Unstar"):r("\u6536\u85CF\u90AE\u4EF6","Star message"),active:te,onClick:()=>{e.favorite(a,!te)}}),(0,L.jsx)(xe,{icon:"check",label:ye?r("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):r("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ye,onClick:()=>{e.markRead(a,!ye)}}),(0,L.jsx)(xe,{icon:"bell",label:me?r("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):r("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:me,onClick:()=>{e.watch(a,!me)}}),(0,L.jsx)(xe,{icon:"hash",label:r("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let I=await wt(a);s(I?r("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)(xe,{icon:"link",label:r("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let I=await wt("https://lore.kernel.org/all/"+encodeURIComponent(a)+"/");s(I?r("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)("a",{className:"kp-tool","aria-label":r("\u5728 Lore \u6253\u5F00","Open on Lore"),title:r("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(a)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,L.jsx)(q,{name:"external"})})]}),(0,L.jsx)("div",{id:H,children:(0,L.jsx)(Ct,{open:Z,children:(0,L.jsxs)("dl",{className:"kp-address-details",children:[We&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:r("\u53D1\u4EF6\u4EBA","From")}),(0,L.jsx)("dd",{children:We})]}),ht.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:r("\u6536\u4EF6\u4EBA","To")}),(0,L.jsx)("dd",{children:ht.join(", ")})]}),Nt.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:r("\u6284\u9001","Cc")}),(0,L.jsx)("dd",{children:Nt.join(", ")})]}),(0,L.jsx)("dt",{children:r("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,L.jsx)("dd",{children:Et})]})})})]}),(0,L.jsxs)("nav",{className:"kp-tabs","aria-label":r("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[nt.map(([I,re,be])=>(0,L.jsxs)("button",{disabled:!C&&I!=="letter",className:"kp-view-button","aria-label":be?re+" ("+be+")":re,title:re,"aria-pressed":f===I,onClick:()=>R(I),children:[(0,L.jsx)(q,{name:Bt[I],size:14}),(0,L.jsx)("span",{children:re}),!!be&&(0,L.jsx)("small",{children:be})]},I)),(0,L.jsx)("span",{className:"kp-flex"})]}),(0,L.jsx)("div",{className:"kp-reading-layout",children:(0,L.jsxs)("div",{className:"kp-letter-scroll",ref:$e,onScroll:I=>{!C||!I.currentTarget.clientHeight||(J.current[g]=I.currentTarget.scrollTop,Re("position/"+a,{tab:f,file:S,positions:J.current}))},children:[Y&&(0,L.jsxs)("div",{className:"kp-notice",role:"alert",children:[Y," ",(0,L.jsx)("button",{onClick:()=>N(I=>I+1),children:r("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(M||f==="letter")&&(0,L.jsx)("div",{className:"kp-document",hidden:f!=="letter",children:ke?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(pr,{inspect:Te,mail:ke,images:e.settings.loadRemoteImages,language:Ce,visible:m&&f==="letter",budget:e.settings.aiContextBudget,t:r,notify:s},a+Ce),(0,L.jsx)(Xn,{mail:ke,parts:dt,select:c,showFile:j,t:r})]}):Y?(0,L.jsx)("p",{className:"kp-muted",children:fe?.excerpt}):(0,L.jsx)(ri,{label:r("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(f==="thread"||ae)&&(0,L.jsx)("div",{hidden:f!=="thread",children:(0,L.jsx)(ur,{inspect:Te,visible:m&&f==="thread",language:Ce,budget:e.settings.aiContextBudget,thread:Qe,id:a,locale:d,t:r,busy:ne,error:Ae,load:oe,open:I=>{if(I===a){R("letter");return}let re=Qe?.flat.find(be=>be.id===I)?.summary;o(I,re?.baseSubject||re?.subject,re?Ut({kind:"mail",summary:re,favorite:!!e.flags.favorite[I.toLowerCase()],replyCount:0,isReply:!!re.inReplyTo}):void 0)}},a+Ce)}),(f==="files"||Le)&&ke&&(0,L.jsx)("div",{className:"kp-diff-view",hidden:f!=="files",children:(0,L.jsx)(Mn,{mail:ke,t:r,notify:s,path:S,selectPath:O,lineJump:zt,mode:A,setMode:ge})}),f==="versions"&&ke&&(0,L.jsx)(ar,{mail:ke,items:Je,compareFrom:n,t:r,select:o,original:()=>{R("letter"),requestAnimationFrame(()=>$e.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),f==="raw"&&(0,L.jsx)(ni,{id:a,filename:an(fe||{baseSubject:i.title,id:a,patchVersion:i.version},"eml"),t:r,notify:s})]})})]}),ze&&(0,L.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&u,ref:I=>{I&&(I.inert=y&&u)},children:[(0,L.jsxs)("button",{className:"kp-return",onClick:_e,children:[(0,L.jsx)(q,{name:"back",size:14})," ",r("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,L.jsx)("h3",{children:ze.mail.subject}),(0,L.jsx)("div",{className:"kp-diff-view",children:(0,L.jsx)(Mn,{mail:ze.mail,path:Lt,selectPath:Ve,mode:A,setMode:ge,notify:s,t:r,lineJump:ze.location})})]}),w,(u||bt)&&C?.mail&&(0,L.jsx)("aside",{hidden:!u,ref:I=>{I&&(I.inert=!u)},className:"kp-companion kp-analysis","aria-label":r("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,L.jsx)(mr,{id:a,timeline:C&&(0,L.jsx)(Yn,{data:C,lists:e.settings.watchedLists,language:Ce,locale:d,budget:e.settings.aiContextBudget,t:r,open:o}),initial:p,choices:at,current:Pt,evidence:Ye,viewSource:mt,language:Ce,t:r,notify:s,close:k},a+Ce+e.settings.aiModel+e.settings.aiProvider)})]})}var gr=`.kp {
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
.kp-rev-segmented button:has(svg) {
  display: inline-grid;
  place-items: center;
  padding: 4px 7px;
}
.kp-rev-table-scroll {
  margin-top: 10px;
  overflow: auto;
  overscroll-behavior: contain;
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
`;var b=require("react/jsx-runtime");function kr(n){let{t}=n.useLocale(),[a,i]=(0,X.useState)(),[e,r]=(0,X.useState)(""),[d,o]=(0,X.useState)(0);return(0,X.useEffect)(()=>{let c=new AbortController;return r(""),ce("bootstrap",{},c.signal).then(s=>{c.signal.aborted||i(s)}).catch(s=>{c.signal.aborted||r(de(s,t))}),()=>c.abort()},[d]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:gr}),a?(0,b.jsx)(li,{boot:a,...n}):e?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(q,{name:"post",size:30}),(0,b.jsx)("p",{children:e}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:t("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(si,{label:t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function si({label:n}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":n,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(t,a)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},a))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:n})]})}function li({boot:n,useLocale:t}){let a=(0,X.useRef)(p=>p),i=(0,X.useCallback)(p=>de(p,a.current),[]),e=$n(n,i),{t:r,locale:d}=t(e.settings.locale);a.current=r;let[o,c]=(0,X.useState)(()=>n.listCatalog??n.knownLists.map(p=>({name:p,description:""})));(0,X.useEffect)(()=>{let p=new AbortController;return ce("catalog.get",{},p.signal).then(j=>{p.signal.aborted||!Array.isArray(j.entries)||j.entries.length===0||c(j.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[s,m]=(0,X.useState)(),[h,u]=(0,X.useState)("inbox"),[k,y]=(0,X.useState)(!1),w=(0,X.useRef)(null),[T,E]=(0,X.useState)(),C=T===void 0?void 0:T<=730,[D,Y]=(0,X.useState)(()=>Oe("inbox-width",void 0)),[B,_]=(0,X.useState)(()=>Oe("ai-width",void 0)),[N,l]=(0,X.useState)(!1),[f,R]=(0,X.useState)(),[S,O]=(0,X.useState)(),Z=(0,X.useRef)(null),x=(0,X.useRef)(null),H=(0,X.useCallback)(()=>{R(void 0),requestAnimationFrame(()=>Z.current?.focus({preventScroll:!0}))},[]);(0,X.useEffect)(()=>{let p=w.current,j=()=>E(p.clientWidth);j();let oe=new ResizeObserver(j);return oe.observe(p),()=>oe.disconnect()},[]),(0,X.useEffect)(()=>{let p=j=>{let oe=x.current;oe?.open&&!oe.contains(j.target)&&(oe.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[J,g]=(0,X.useState)(e.bookmark?.trail??[]),[A,ge]=(0,X.useState)(!1),[ae,Ze]=(0,X.useState)(0),Le=(0,X.useRef)(),De=(0,X.useRef)([]),M=(0,X.useRef)(new Map),G=(0,X.useRef)(),ne=(0,X.useRef)(null),[ee,Ae]=(0,X.useState)(!1),[it,bt]=(0,X.useState)(""),vt=(0,X.useRef)(),Pe=(0,X.useRef)(null),$e=(0,X.useRef)(null),fe=[...new Set([...e.settings.watchedLists,...Object.keys(n.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(j=>j.name===p)),ke=[...o.map(p=>p.name),...fe],Ce=e.selected,z=Ce?[{id:Ce.id,title:Ce.title},...J]:[],te=z.at(-1)?.id,ye=J.at(-1)?.seriesRow,me=(0,X.useMemo)(()=>{let p=e.rows,j=te?.toLowerCase(),oe=p.findIndex(We=>We.id.toLowerCase()===j);if(oe!==-1)return{rows:p,current:oe};let pe=ye&&j?p.findIndex(We=>We.memberIds?.some(ht=>ht.toLowerCase()===j)):-1,ve=pe>=0?pe:p.findIndex(We=>We.key===Ce?.key);if(ye&&ve>=0){let We=p.slice();return We.splice(ve+1,0,ye),{rows:We,current:ve+1,nested:ye}}return{rows:p,current:ve}},[e.rows,te,Ce?.key,ye]),Qe=(0,X.useRef)(!1),Xe=!!te&&f===te&&(!C||h==="mail"),Je=Hn(T??1e3,k,Xe,D,B);function dt(p,j){Y(p),j&&Re("inbox-width",p??null)}function Bt(p,j){_(p),j&&Re("ai-width",p??null)}function nt(p,j,oe){let pe=z.findIndex(ve=>ve.id===p);pe!==z.length-1&&(R(void 0),oe&&(Qe.current=!0),pe>=0?De.current.length=pe:De.current.push(document.activeElement),g(ve=>pe>=0?ve.slice(0,pe):[...ve,{id:p,title:j||p,seriesRow:oe}]),ge(!0))}function et(){R(void 0),g(j=>j.slice(0,-1));let p=De.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,X.useEffect)(()=>{Ce&&(A||e.bookmark?.row.id===Ce.id)&&Re("reading",{row:Ce,trail:J})},[Ce,J,A]),(0,X.useEffect)(()=>{if(!A||!te)return;let p=te.toLowerCase(),oe=(e.rows.find(ve=>ve.id.toLowerCase()===p||ve.memberIds?.some(We=>We.toLowerCase()===p))??(e.selected&&(e.selected.id.toLowerCase()===p||e.selected.memberIds?.some(ve=>ve.toLowerCase()===p))?e.selected:void 0))?.memberIds??[te];e.markRead(oe);let pe=oe.filter(ve=>e.flags.watch?.[ve.toLowerCase()]!==void 0);pe.length>0&&e.watch(pe,!0)},[A,te,e.markRead,e.watch]);let at=Qt(e.draft),Ee=(0,X.useCallback)(p=>{clearTimeout(vt.current),bt(p),vt.current=setTimeout(()=>bt(""),3e3)},[]);(0,X.useEffect)(()=>()=>clearTimeout(vt.current),[]),(0,X.useLayoutEffect)(()=>{G.current=M.current.get(e.listKey)??0,Ze(0)},[e.listKey]),(0,X.useLayoutEffect)(()=>{$e.current&&e.loadedKey===e.listKey&&e.rows.length&&G.current!==void 0&&($e.current.scrollTop=G.current,G.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,X.useLayoutEffect)(()=>{if(!ye&&!Qe.current||me.current<0)return;Ze(me.current);let p=$e.current,j=p?.querySelector('[data-index="'+me.current+'"]');if(!p?.clientHeight||!j)return;let oe=j.getBoundingClientRect(),pe=p.getBoundingClientRect();oe.top<pe.top?p.scrollTop+=oe.top-pe.top:oe.bottom>pe.bottom&&(p.scrollTop+=oe.bottom-pe.bottom),Qe.current=!!ye},[te,ye,me.current,k,h,C]),Wn($e,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(j=>{j&&Ee(r("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ft(p){if(p===me.nested){u("mail");return}Qe.current=!1,R(void 0),e.setSelected(p),ge(!0);let j=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);g(j?[{id:p.matchId,title:p.title}]:[]),De.current=[],u("mail")}(0,X.useEffect)(()=>{Le.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Le.current||(Le.current=void 0,e.rows[0]&&ft(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function ot(p,j){ft(p),g(j.id===p.id?[]:[{...j,activityVisit:Date.now()}])}function Pt(p){let j=Math.max(0,Math.min(me.rows.length-1,p));Ze(j),$e.current?.querySelector('[data-index="'+j+'"]')?.focus()}function yt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Ye=()=>{e.sync()},ze=()=>{x.current&&(x.current.open=!1)},Ge=[{keys:["/"],label:r("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:r("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:r("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:r("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Lt,Ve]=(0,X.useState)(()=>new Date);(0,X.useEffect)(()=>{let p;function j(){clearTimeout(p);let oe=new Date;Ve(oe);let pe=new Date(oe);pe.setHours(24,0,0,0),p=setTimeout(j,pe.getTime()-oe.getTime())}return j(),document.addEventListener("visibilitychange",j),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",j)}},[]);let Te=(0,X.useMemo)(()=>jn(Lt,d),[Lt,d]),_e=me.rows.some(p=>(p.memberIds??[p.id]).some(j=>!e.flags.read?.[j.toLowerCase()])),zt=e.failedLists.length>0||e.syncError!=="",At=e.syncing?r("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):zt?r("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):r("\u66F4\u591A\u64CD\u4F5C","More actions"),mt="";return(0,b.jsxs)("section",{ref:w,"aria-label":r("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":N,"data-ai-overlay":Je.overlay,style:{"--kp-inbox-width":Je.inbox+"px","--kp-ai-width":Je.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&x.current?.open){p.preventDefault(),ze();return}if(p.key==="Escape"&&Xe&&!s&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),H();return}if(!(s||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),m("shortcuts");return}p.key==="/"&&(p.preventDefault(),y(!1),u("inbox"),requestAnimationFrame(()=>Pe.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&e.rows.length&&$e.current?.contains(p.target)&&(p.preventDefault(),Pt(ae+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,b.jsxs)("header",{className:"kp-bar",children:[C?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>Pt(ae))},children:[(0,b.jsx)(q,{name:"back",size:14}),r("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(xe,{icon:"panel",label:k?r("\u663E\u793A\u5217\u8868","Show list"):r("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(q,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":r("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),u("inbox"),y(!1)},children:[(0,b.jsx)("option",{value:"",children:r("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("optgroup",{label:r("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,b.jsx)("option",{value:p,children:p},p))}),(0,b.jsx)("optgroup",{label:r("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ke.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,b.jsx)("option",{value:p,children:p},p))})]}),(0,b.jsx)(q,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("label",{className:"kp-search",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(q,{name:"search"}),(0,b.jsx)("input",{ref:Pe,list:"kp-search-history",onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")Le.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let j=e.draft.trim();e.loadedKey===e.listKey&&j===e.query&&!e.busy?e.rows[0]&&ft(e.rows[0]):(Le.current=j,e.applyQuery(j))}else p.key==="ArrowDown"&&(p.preventDefault(),Pt(0))},type:"search",value:e.draft,placeholder:r("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":r("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{Le.current=void 0,e.setDraft(p.target.value),u("inbox"),y(!1)}}),(0,b.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(p=>(0,b.jsx)("option",{value:p},p))}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(xe,{icon:"tune",label:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,b.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,b.jsx)(xe,{icon:"refresh",label:e.syncing?r("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?r("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Rn(e.lastSync,r):r("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Ye})}),(0,b.jsx)(xe,{icon:"gear",label:r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,b.jsx)(xe,{icon:"question",label:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:x,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||ze()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":At,title:At,children:[(0,b.jsx)(q,{name:"more"}),(e.syncing||zt)&&(0,b.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{ze(),m("filter")},children:[(0,b.jsx)(q,{name:"tune",size:14}),r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{ze(),Ye()},children:[(0,b.jsx)(q,{name:"refresh",size:14}),e.syncing?r("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):r("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{ze(),m("settings")},children:[(0,b.jsx)(q,{name:"gear",size:14}),r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{ze(),m("shortcuts")},children:[(0,b.jsx)(q,{name:"question",size:14}),r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:Z,className:"kp-ai-toggle","aria-expanded":Xe,"aria-label":r("AI \u89E3\u8BFB","AI reader"),title:r("AI \u89E3\u8BFB","AI reader"),disabled:!te||S!==te&&!(C&&h==="inbox"),onClick:()=>{Xe?H():(u("mail"),R(te))},children:[(0,b.jsx)(q,{name:Xe?"ideaOn":"idea",size:16}),(0,b.jsx)("span",{children:r("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(Ue,{children:e.failedLists.length>0?r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,b.jsx)(q,{name:"refresh",size:13}),e.syncing?r("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):r("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:p=>{p&&(p.inert=!C&&k)},className:"kp-inbox","aria-label":r("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":r("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",r("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",r("\u672A\u8BFB","Unread")],["favorite","star",r("\u6536\u85CF","Starred")],["watch","bell",r("\u5173\u6CE8","Watched")]].map(([p,j,oe])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,b.jsx)(q,{name:j,size:14}),oe]},p)),e.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:r("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:ne,"aria-expanded":ee,onClick:()=>Ae(!ee),children:[r("\u89C6\u56FE","Views")," ",(0,b.jsx)(q,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:r("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,b.jsx)(xe,{icon:"check",label:r("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!_e,onClick:()=>{e.markAllRead()}}),(0,b.jsx)(xe,{icon:e.compact?"dense":"detailed",label:e.compact?r("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):r("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,b.jsx)(Ct,{open:ee&&e.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,b.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),Ae(!1),ne.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(at.author||at.type||at.since||e.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>at[p]).map(p=>(0,b.jsxs)("button",{title:r("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(on({...at,[p]:""})),children:[at[p]," \xD7"]},p)),e.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?r("\u4EC5\u8865\u4E01","Patches"):r("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?r("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):r("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:e.searchingList?r("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):r("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:e.cancelSearch,children:r("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?r("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?r("\u641C\u7D22 ","Search ")+e.scope:r("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:$e,onScroll:p=>{G.current===void 0&&M.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,b.jsx)("button",{onClick:e.retry,children:r("\u91CD\u8BD5","Retry")})]}),me.rows.map((p,j)=>{let oe=p.memberIds??[p.id],pe=oe.some(K=>e.flags.favorite[K.toLowerCase()]),ve=oe.some(K=>!e.flags.read?.[K.toLowerCase()]),We=oe.some(K=>{let $=e.flags.watch?.[K.toLowerCase()];return $!==void 0&&p.date>$}),ht=Te(p.date),Nt=ht.heading,Et=p===me.nested,I=!Et&&mt!==Nt;Et||(mt=Nt);let re=p.activity?.revision,be=p.activity?.reply,Q=(0,b.jsx)(en,{type:p.type,t:r,version:p.version});return(0,b.jsxs)("div",{children:[I&&(0,b.jsxs)("div",{className:"kp-day",children:[Nt," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":j,tabIndex:j===Math.min(ae,me.rows.length-1)?0:-1,onFocus:()=>Ze(j),className:"kp-mail-row","data-kind":p.type,"data-series-child":Et||void 0,"data-unread":ve||void 0,"aria-current":me.current===j,onClick:()=>ft(p),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[ve&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&Q,(0,b.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&r("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:r("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,b.jsx)(q,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,b.jsx)("span",{children:r(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,b.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,b.jsx)("span",{children:r(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&Q,(0,b.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+r("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),We&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"kp-watch-new",title:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,b.jsx)("span",{className:"kp-sr-only",children:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),pe&&(0,b.jsx)(q,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:ht.iso,title:ht.full,children:ht.label}),p.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(q,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(re||be)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[re&&(0,b.jsxs)("button",{onClick:()=>ot(p,re),children:[(0,b.jsx)(q,{name:"versions",size:12}),r("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+re.version]}),be&&(0,b.jsxs)("button",{title:be.excerpt||be.title,onClick:()=>ot(p,be),children:[(0,b.jsx)(q,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+be.author,be.excerpt&&" \xB7 "+be.excerpt]})]})]})]},p.key)}),!e.rows.length&&(e.busy||e.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,j)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},j)),(0,b.jsx)("span",{className:"kp-sr-only",children:r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[e.query?r("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?r("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?r("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?r("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?r("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):r("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:yt,children:r("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:Ye,children:r("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?r("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):r("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!C&&!k&&(0,b.jsx)(gn,{label:r("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Je.inboxMax,size:Je.inbox,resize:dt,dragging:l}),(0,b.jsx)("main",{className:"kp-reader","aria-label":r("\u9605\u8BFB\u5668","Reader"),children:Ce&&C!==void 0&&(A||!C||h==="mail")?z.map((p,j)=>(0,b.jsx)("div",{className:"kp-route",hidden:j!==z.length-1,children:(0,b.jsx)(hr,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:j===z.length-1,onReady:O,aiOpen:Xe&&j===z.length-1,closeAi:H,overlay:Je.overlay,parent:j>0?z[j-1]?.title:void 0,back:et,divider:Xe&&!Je.overlay&&j===z.length-1?(0,b.jsx)(gn,{reverse:!0,label:r("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Je.ai,min:240,max:Je.aiMax,resize:Bt,dragging:l}):null,row:Ce,box:e,t:r,locale:d,notify:Ee,select:nt,selectPart:oe=>nt(oe.id,oe.baseSubject,Ut({kind:"mail",summary:oe,favorite:!1,replyCount:0,isReply:!!oe.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(q,{name:"envelope",size:36}),(0,b.jsx)("p",{children:e.busy?r("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):r("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(Vn,{boot:n,knownLists:ke,box:e,t:r,close:()=>m(void 0)}),s==="filter"&&(0,b.jsx)(_n,{boot:n,box:e,t:r,close:()=>m(void 0)}),s==="shortcuts"&&(0,b.jsx)(_t,{title:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:r("\u5173\u95ED","Close"),close:()=>m(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Ge.map(p=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:p.keys.map(j=>(0,b.jsx)("kbd",{children:j},j))}),(0,b.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),it&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:it})]})}function br(){return{inject:["slots","locale"],apply(n){let t=Tn(n),a=()=>(0,Sn.createElement)(kr,{useLocale:t.useLocale}),i=({size:e=19}={})=>(0,Sn.createElement)(q,{name:"post",size:e});n.slots.inject("main",()=>n.slots.register({name:"main",key:"lore-lens"},a)),n.slots.inject("sidebar.panellist",()=>n.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(t.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},i))}}}var ci=br();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
