/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var wn=Object.defineProperty;var Hr=Object.getOwnPropertyDescriptor;var qr=Object.getOwnPropertyNames;var $r=Object.prototype.hasOwnProperty;var Br=(n,r)=>{for(var a in r)wn(n,a,{get:r[a],enumerable:!0})},Wr=(n,r,a,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let t of qr(r))!$r.call(n,t)&&t!==a&&wn(n,t,{get:()=>r[t],enumerable:!(i=Hr(r,t))||i.enumerable});return n};var Or=n=>Wr(wn({},"__esModule",{value:!0}),n);var Ai={};Br(Ai,{plugin:()=>Ei});module.exports=Or(Ai);var Hn=require("react");var Ut=require("react");function $n(n){let r=e=>n.locale.subscribe(e),a=()=>n.locale.getSnapshot();function i(e="auto"){let l=(0,Ut.useSyncExternalStore)(r,a,a),o=typeof l?.active=="string"?l.active:"en",s=String(e==="auto"?o:e).toLowerCase().startsWith("zh");return(0,Ut.useCallback)((p,h)=>s?p:h,[s])}function t(e="auto"){let l=(0,Ut.useSyncExternalStore)(r,a,a),o=typeof l?.active=="string"?l.active:"en",s=String(e==="auto"?o:e).toLowerCase().startsWith("zh");return{t:(0,Ut.useCallback)((h,u)=>s?h:u,[s]),locale:s?"zh":"en"}}return{useT:i,useLocale:t,localeSnapshot:a}}function Bn(n,r,a=Date.now()){if(!n||!Number.isFinite(n))return"\u2014";let i=a-n;if(i<0)return r("\u521A\u521A","just now");let t=Math.floor(i/6e4);if(t<1)return r("\u521A\u521A","just now");if(t<60)return r(`${t} \u5206\u949F\u524D`,`${t}m ago`);let e=Math.floor(t/60);if(e<24)return r(`${e} \u5C0F\u65F6\u524D`,`${e}h ago`);let l=Math.floor(e/24);return l===1?r("\u6628\u5929","yesterday"):l<30?r(`${l} \u5929\u524D`,`${l}d ago`):Vr(n)}function Vr(n){if(!n||!Number.isFinite(n))return"\u2014";let r=new Date(n),a=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${a(r.getMonth()+1)}-${a(r.getDate())}`}function Nt(n,r="zh"){if(!n||!Number.isFinite(n))return"\u2014";let a=new Date(n);try{return a.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return a.toISOString()}}function Xt(n){return!Number.isFinite(n)||n<0?"0 B":n<1024?`${n} B`:n<1024*1024?`${(n/1024).toFixed(1)} KiB`:`${(n/(1024*1024)).toFixed(1)} MiB`}var se=require("react");var Ur=/^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/,_r=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","base-commit","prerequisite-patch-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Kr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id","base-commit":"Base-commit","prerequisite-patch-id":"Prerequisite-patch-id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Wn(n){let r=n.toLowerCase(),a=r.split("/").pop()??r;return/\.(c|h)$/.test(a)?"c":/\.(cc|cpp|hpp|cxx)$/.test(a)?"cpp":/\.(rs)$/.test(a)?"rust":/\.(py)$/.test(a)?"python":/\.(sh)$/.test(a)?"sh":a==="kconfig"||/\.(mk)$/.test(a)||a==="makefile"?"make":/\.(yaml|yml)$/.test(a)?"yaml":/\.(json)$/.test(a)?"json":/\.(ts|tsx|js|jsx)$/.test(a)?"javascript":(/\.(md|rst|txt)$/.test(a),"text")}function On(n){let r=n.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function Qr(n){let r=n.replace(/\r\n/g,`
`).split(`
`),a=-1;for(let l=0;l<r.length;l+=1){if(/^diff --git /.test(r[l])){a=l;break}if(/^--- /.test(r[l])&&l+2<r.length&&/^\+\+\+ /.test(r[l+1])&&/^@@ /.test(r[l+2])){a=l;break}}if(a<0){let l=r.findIndex(o=>/^@@ -\d/.test(o));if(l>=0){let o=l;for(;o>0&&(/^--- /.test(r[o-1])||/^\+\+\+ /.test(r[o-1]));)o-=1;a=o}}if(a<0)return{diffText:"",commitMessage:n.trim()};let i=r.slice(0,a).join(`
`),t=r.slice(a).join(`
`),e=[];for(let l of i.split(`
`)){if(/^---\s*$/.test(l))break;e.push(l)}return{diffText:t,commitMessage:e.join(`
`).trim()}}function Gr(n){let r={},i=(n.split(/^diff --git /m)[0]??n).split(`
`);for(let t of i){let e=Ur.exec(t.trim());if(e===null)continue;let l=e[1];if(!_r.has(l.toLowerCase()))continue;let o=Kr[l.toLowerCase()]??l;r[o]===void 0&&(r[o]=[]),r[o].includes(e[2].trim())||r[o].push(e[2].trim())}return r}function Yr(n){let r='^diff --git "a/(.+)" "b/(.+)"$',a=new RegExp(r).exec(n);if(a!==null)return{oldPath:a[1],newPath:a[2]};let i=/^diff --git a\/(.+) b\/(.+)$/.exec(n);if(i!==null){let t=i[1],e=i[2];if(t===e)return{oldPath:t,newPath:e};let o=n.slice(11).split(" b/");return o.length>=2?(t=o[0].replace(/^a\//,""),e=o.slice(1).join(" b/"),{oldPath:t,newPath:e}):{oldPath:t,newPath:e}}}function Vn(n){let r=(n??"").replace(/\r\n/g,`
`),{diffText:a,commitMessage:i}=Qr(r),t=Gr(r);if(!(a.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:i,trailers:t,patchIds:[],diffText:""};let l=15e5,o=a.length>l,s=(o?a.slice(0,l):a).split(`
`),p=[],h,u,k=0,g=0,x=!1,L=!1,I=()=>{h!==void 0&&p.push(h),h=void 0,u=void 0},N=(z,v)=>{I();let m=v==="/dev/null"?z:v,S={oldPath:z,newPath:v,path:m,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Wn(m)};return h=S,x=!1,L=!1,S};for(let z=0;z<s.length;z+=1){let v=s[z];if(v.startsWith("diff --git ")){let y=Yr(v),J=y?.oldPath??"unknown",G=y?.newPath??"unknown";N(J,G).headerLines.push(v);continue}if(v.startsWith("--- ")&&z+1<s.length&&s[z+1].startsWith("+++ ")){let y=On(v.slice(4).split("	")[0]),J=On(s[z+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!L?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&y==="/dev/null"?h.oldPath:y,h.newPath=J,h.path=J==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:y:J,h.language=Wn(h.path)):N(y,J),L=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(v),h.headerLines.push(s[z+1])),z+=1;continue}if(h===void 0)if(/^@@ -\d/.test(v))N("unknown","unknown");else continue;let m=h;if(m===void 0)continue;if(v.startsWith("new file mode")){m.status="added",m.headerLines.push(v);continue}if(v.startsWith("deleted file mode")){m.status="removed",m.headerLines.push(v);continue}if(v.startsWith("rename from ")){m.status="renamed",m.oldPath=v.slice(12).trim(),m.headerLines.push(v);continue}if(v.startsWith("rename to ")){m.status="renamed",m.newPath=v.slice(10).trim(),m.path=m.newPath,m.headerLines.push(v);continue}if(v.startsWith("copy from ")){m.status="copied",m.oldPath=v.slice(10).trim(),m.headerLines.push(v);continue}if(v.startsWith("copy to ")){m.status="copied",m.newPath=v.slice(8).trim(),m.path=m.newPath,m.headerLines.push(v);continue}if(v.startsWith("GIT binary patch")||v.startsWith("Binary files ")&&v.endsWith(" differ")){m.isBinary=!0,m.status="binary",m.headerLines.push(v),x=!0;continue}if(x){m.headerLines.length<40&&m.headerLines.push(v);continue}if(v.startsWith("index ")||v.startsWith("similarity index ")||v.startsWith("dissimilarity index ")||v.startsWith("old mode ")||v.startsWith("new mode ")){m.headerLines.push(v);continue}let S=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(v);if(S!==null){u={oldStart:Number(S[1]),oldLines:S[2]===void 0?1:Number(S[2]),newStart:Number(S[3]),newLines:S[4]===void 0?1:Number(S[4]),header:S[5].trim(),lines:[]},m.hunks.push(u),k=u.oldStart,g=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&g>=u.newStart+u.newLines&&!v.startsWith("\\")){u=void 0;continue}if(v.startsWith("+")&&!v.startsWith("+++ ")){let y=v.slice(1);u.lines.push({type:"+",text:y,newNo:g}),g+=1,m.additions+=1}else if(v.startsWith("-")&&!v.startsWith("--- ")){let y=v.slice(1);u.lines.push({type:"-",text:y,oldNo:k}),k+=1,m.deletions+=1}else if(v.startsWith(" ")){let y=v.slice(1);u.lines.push({type:" ",text:y,oldNo:k,newNo:g}),k+=1,g+=1}else v.startsWith("\\")?u.lines.push({type:"\\",text:v.slice(1).trim()}):v===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:g}),k+=1,g+=1)}}I();let j=new Map;for(let z of p){let v=j.get(z.path);if(!v){j.set(z.path,z);continue}v.hunks.push(...z.hunks),v.headerLines.push(...z.headerLines),v.additions+=z.additions,v.deletions+=z.deletions,v.isBinary||=z.isBinary}let ae=[...j.values()],Z=0,F=0;for(let z of ae)Z+=z.additions,F+=z.deletions,z.status==="added"&&(z.oldPath="/dev/null"),z.status==="removed"&&(z.newPath="/dev/null"),z.isBinary&&(z.language="binary");for(let z of ae)z.status==="modified"&&z.hunks.length===0&&z.headerLines.some(v=>v.startsWith("rename from"))&&(z.status="renamed");return{isPatch:!0,files:ae,additions:Z,deletions:F,subjectTags:[],commitMessage:i,trailers:t,patchIds:[],diffText:a,...o?{truncated:!0}:{}}}function Un(n){let r=n.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return n;let a=r.patch.files.map(o=>o.path);if(new Set(a).size===a.length)return n;let i=r.bodyText,t=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of i.matchAll(t)){let d=o.index+o[0].length,s=i.slice(d).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===r.id.toLowerCase()){i=i.slice(0,o.index);break}}let e=Vn(i);if(!e.isPatch)return n;let l={files:e.files.map(o=>o.path),additions:e.additions,deletions:e.deletions};return{...n,summary:{...n.summary,...l},mail:{...r,...l,bodyText:i,patch:e}}}var Dt=class extends Error{code;detail;constructor(r,a="lore-lens/error",i){super(r),this.name="ApiError",this.code=a,this.detail=i}};async function Zr(n,r){let a=await n.text(),i;try{i=JSON.parse(a)}catch{throw new Dt(`Lore Lens RPC ${r} returned HTTP ${n.status}`,"lore-lens/http")}if(!i||i.ok!==!0){let t=i&&"error"in i?i.error:void 0;throw new Dt(t?.message??`Lore Lens RPC ${r} failed`,t?.code??"lore-lens/rpc")}return i.value}async function ke(n,r={},a){let i;try{i=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:n,params:r}),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(t){if(t instanceof DOMException&&t.name==="AbortError")throw t;let e=t instanceof Error?t.message:String(t);throw new Dt(`Unable to reach Lore Lens backend: ${e}`,"lore-lens/network",e)}return Zr(i,n)}async function rt(n,r){return Un(await ke("mail.get",n,r))}async function _t(n,r,a){let i;try{i=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(n),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let p=s instanceof Error?s.message:String(s);throw new Dt(`Unable to reach Lore Lens backend: ${p}`,"lore-lens/network",p)}if(!i.ok||!i.body){let s=await i.text().catch(()=>""),p=`AI request failed with HTTP ${i.status}`,h="ai/http";try{let u=JSON.parse(s);u.error?.message&&(p=u.error.message),u.error?.code&&(h=u.error.code)}catch{s.trim()!==""&&(p=s.trim().slice(0,400))}r.onError?.({code:h,message:p});return}let t=i.body.getReader(),e=new TextDecoder,l="",o=!1,d=s=>{let p="message",h=[];for(let k of s.split(`
`)){let g=k.replace(/\r$/,"");g.startsWith("event:")?p=g.slice(6).trim():g.startsWith("data:")&&h.push(g.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}p==="meta"?r.onMeta?.(u):p==="delta"?r.onDelta?.(typeof u.text=="string"?u.text:""):p==="done"?(o=!0,r.onDone?.(u)):p==="error"&&(o=!0,r.onError?.(u))};try{for(;;){let{done:s,value:p}=await t.read();if(s)break;l+=e.decode(p,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(l))!==null;){let u=l.slice(0,h.index);l=l.slice(h.index+h[0].length),d(u)}}l+=e.decode(),l.trim()&&d(l),!o&&!a?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;r.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{t.releaseLock()}catch{}}}function Kt(n,r,a="text/plain;charset=utf-8"){let i=new Blob([r],{type:a}),t=URL.createObjectURL(i),e=document.createElement("a");e.href=t,e.download=n,e.rel="noopener",document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}async function it(n){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(n),!0}catch{}try{let r=document.createElement("textarea");r.value=n,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let a=document.execCommand("copy");return r.remove(),a}catch{return!1}}var yt=require("react");var _n={post:[{tag:"path",d:"M18.967 13.741C18.967 15.805 18.967 16.904 18.151 17.72C17.334 18.537 16.021 18.537 13.394 18.537L10.606 18.537C7.979 18.537 6.666 18.537 5.849 17.72C5.033 16.904 5.033 15.591 5.033 12.964C5.033 10.337 5.033 9.022 5.849 8.207C6.666 7.39 7.979 7.39 10.606 7.39L12.381 7.39",strokeLinecap:"round",strokeWidth:1.125},{tag:"path",d:"M7.649 10.179L9.269 11.528C10.645 12.676 11.335 13.25 12.149 13.25C12.943 13.236 13.385 12.894 14.381 12.178",strokeLinecap:"round",strokeWidth:1.125},{tag:"ellipse",cx:17.261,cy:8.333,rx:2.869,ry:2.869,stroke:"#2563eb",strokeWidth:1.125},{tag:"path",d:"M20.608 12.69L18.978 10.645",strokeLinecap:"round",stroke:"#2563eb",strokeWidth:1.125}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],caretDown:[{tag:"path",d:"M12.3704 15.8351L18.8001 9.20467C19.2013 8.79094 18.9581 8 18.4297 8H5.5703C5.04189 8 4.79869 8.79094 5.1999 9.20467L11.6296 15.8351C11.8427 16.0549 12.1573 16.0549 12.3704 15.8351Z",fill:"currentColor",stroke:"none"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],sparkles:[{tag:"path",d:"M11.597 10.9016C11.8669 11.386 12.0131 11.5933 12.2123 11.7881C12.4115 11.9829 12.6142 12.1336 13.0985 12.4037L13.5393 12.6495C15.2434 13.5998 16.4286 14.0405 16.4286 14.7853C16.4286 15.5301 15.2434 15.9708 13.5393 16.9211L13.0985 17.167C12.6142 17.437 12.3998 17.592 12.2123 17.7825C12.0248 17.9731 11.8669 18.1846 11.597 18.669L11.3512 19.11C10.4013 20.8147 9.96076 22.0003 9.21627 22.0003C8.47178 22.0003 8.0311 20.8148 7.08116 19.11L6.8354 18.669C6.56546 18.1846 6.37271 17.9453 6.21633 17.7825C6.03141 17.6002 5.81445 17.437 5.33019 17.1669L4.88932 16.9211C3.18522 15.9708 2 15.53 2 14.7853C2 14.0405 3.18522 13.5998 4.88932 12.6495L5.33019 12.4036C5.81444 12.1336 6.05392 11.9709 6.21633 11.788C6.41103 11.6099 6.56545 11.3861 6.8354 10.9016L7.08116 10.4606C8.0311 8.75587 8.47178 7.57031 9.21627 7.57031C9.96076 7.57031 10.4013 8.75587 11.3512 10.4606L11.597 10.9016Z",strokeLinecap:"round"},{tag:"path",d:"M15.9908 3.38516C16.103 3.58659 16.1638 3.67274 16.2467 3.75375C16.3295 3.83476 16.4138 3.89743 16.6152 4.00971L16.7985 4.11194C17.5071 4.50706 18 4.69033 18 5C18 5.30967 17.5071 5.49294 16.7985 5.88806L16.6152 5.99029C16.4138 6.10257 16.3247 6.16703 16.2467 6.24625C16.1687 6.32547 16.103 6.41341 15.9908 6.61484L15.8886 6.79822C15.4936 7.50704 15.3104 8 15.0008 8C14.6912 8 14.508 7.50704 14.1129 6.79822L14.0107 6.61484C13.8985 6.41341 13.8183 6.31391 13.7533 6.24623C13.6764 6.17041 13.5862 6.10256 13.3848 5.99027L13.2015 5.88805C12.4929 5.49292 12 5.30966 12 4.99998C12 4.69031 12.4929 4.50705 13.2015 4.11192L13.3848 4.0097C13.5862 3.89741 13.6858 3.82975 13.7533 3.75374C13.8343 3.67966 13.8985 3.58659 14.0107 3.38516L14.1129 3.20178C14.508 2.49296 14.6912 2 15.0008 2C15.3104 2 15.4936 2.49296 15.8886 3.20178L15.9908 3.38516Z",strokeLinecap:"round"},{tag:"path",d:"M20.6605 8.92344C20.7354 9.05772 20.7759 9.11516 20.8311 9.16917C20.8863 9.22317 20.9425 9.26495 21.0768 9.33981L21.199 9.40796C21.6714 9.67138 22 9.79355 22 10C22 10.2064 21.6714 10.3286 21.199 10.592L21.0768 10.6602C20.9425 10.735 20.8831 10.778 20.8311 10.8308C20.7791 10.8836 20.7354 10.9423 20.6605 11.0766L20.5924 11.1988C20.329 11.6714 20.2069 12 20.0005 12C19.7941 12 19.672 11.6714 19.4086 11.1988L19.3405 11.0766C19.2657 10.9423 19.2122 10.8759 19.1689 10.8308C19.1176 10.7803 19.0575 10.735 18.9232 10.6602L18.801 10.592C18.3286 10.3286 18 10.2064 18 9.99999C18 9.79354 18.3286 9.67137 18.801 9.40795L18.9232 9.3398C19.0575 9.26494 19.1239 9.21983 19.1689 9.16916C19.2229 9.11977 19.2657 9.05772 19.3405 8.92344L19.4086 8.80119C19.672 8.32864 19.7941 8 20.0005 8C20.2069 8 20.329 8.32864 20.5924 8.80119L20.6605 8.92344Z",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}],document:[{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}]};var Pe=require("react/jsx-runtime");function Q({name:n,size:r=16,filled:a=!1,viewBox:i="0 0 24 24"}){let t=_n[n];return(0,Pe.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:i,fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:t.map((e,l)=>e.tag==="circle"?(0,Pe.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},l):e.tag==="ellipse"?(0,Pe.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},l):(0,Pe.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},l))})}function Kn(){return(0,yt.useEffect)(()=>{let n=document.createElement("div");n.className="kp-floating-tooltip",n.setAttribute("role","tooltip"),n.setAttribute("popover","manual"),document.body.appendChild(n);let r=null,a,i=0,t=()=>{n.dataset.visible="false";try{n.matches(":popover-open")&&n.hidePopover?.()}catch{n.style.display="none"}},e=()=>{clearTimeout(a),cancelAnimationFrame(i),r=null,t()},l=(g,x)=>{n.textContent=x,n.style.left="0px",n.style.top="0px",n.style.display="";try{n.showPopover?.()}catch{}n.dataset.visible="false";let L=g.getBoundingClientRect(),I=n.getBoundingClientRect(),N=6,j=8,ae=L.left+L.width/2-I.width/2;ae=Math.max(j,Math.min(window.innerWidth-I.width-j,ae));let F=!!g.closest(".kp-question, .kp-answer-meta, .kp-inline-state")?L.top-I.height-N:L.bottom+N;F<j&&(F=L.bottom+N),F+I.height>window.innerHeight-j&&(F=Math.max(j,L.top-I.height-N)),n.style.left=Math.round(ae)+"px",n.style.top=Math.round(F)+"px",i=requestAnimationFrame(()=>{r===g&&(n.dataset.visible="true")})},o=g=>{let x=g.dataset.tooltip;if(!x)return;let L=g.querySelector(".kp-scope-label, .kp-pending-label");L&&L.getClientRects().length>0||(clearTimeout(a),cancelAnimationFrame(i),a=setTimeout(()=>{r=g,l(g,x)},60))},d=g=>g instanceof Element?g.closest("[data-tooltip]"):null,s=g=>{let x=d(g.target);x!==r&&(x?o(x):r!==null&&e())},p=g=>{let x=d(g.target);if(!x)return;let L=g.relatedTarget;L instanceof Node&&x.contains(L)||(x===r||r===null)&&e()},h=g=>{let x=d(g.target);x&&x.matches(":focus-visible")&&o(x)},u=g=>{let x=d(g.target);if(!x)return;let L=g.relatedTarget;L instanceof Node&&x.contains(L)||e()},k=()=>{r!==null&&e()};return document.addEventListener("pointerover",s),document.addEventListener("pointerout",p),document.addEventListener("focusin",h),document.addEventListener("focusout",u),document.addEventListener("pointerdown",e,!0),window.addEventListener("scroll",k,!0),window.addEventListener("resize",k),()=>{clearTimeout(a),cancelAnimationFrame(i),document.removeEventListener("pointerover",s),document.removeEventListener("pointerout",p),document.removeEventListener("focusin",h),document.removeEventListener("focusout",u),document.removeEventListener("pointerdown",e,!0),window.removeEventListener("scroll",k,!0),window.removeEventListener("resize",k),n.remove()}},[]),null}function _e({children:n,title:r}){return(0,Pe.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,Pe.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Pe.jsx)(Q,{name:"right",size:15})}),n]})}function en({expanded:n,onClick:r,children:a}){return(0,Pe.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":n,onClick:r,children:(0,Pe.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Pe.jsx)(Q,{name:"right",size:13}),a]})})}function wt({open:n,children:r}){let a=(0,yt.useRef)(null),[i,t]=(0,yt.useState)(n);return(0,yt.useLayoutEffect)(()=>{let e=a.current;if(e.inert=!n,n){t(!0);return}if(!i)return;let l=e.getAnimations?.()??[];if(!l.length){t(!1);return}let o=!1;return Promise.allSettled(l.map(d=>d.finished)).then(()=>{o||t(!1)}),()=>{o=!0}},[n,i]),(0,Pe.jsx)("div",{ref:a,className:"kp-reveal","data-open":n,"aria-hidden":!n,children:(0,Pe.jsx)("div",{children:(n||i)&&r})})}function Ne({icon:n,label:r,className:a,onClick:i,active:t,expanded:e,disabled:l,count:o,iconSize:d,type:s="button"}){return(0,Pe.jsxs)("button",{type:s,className:"kp-tool"+(a?" "+a:""),"aria-label":o?r+" ("+o+")":r,"data-tooltip":o?r+" ("+o+")":r,"aria-pressed":t,"aria-expanded":e,disabled:l,onClick:i,children:[(0,Pe.jsx)(Q,{name:n,size:d,filled:n==="star"&&t}),o!==void 0&&o>0&&(0,Pe.jsx)("small",{"aria-hidden":"true",children:o})]})}function Ft({title:n,closeLabel:r="Close",close:a,children:i}){let t=(0,yt.useRef)(null);return(0,yt.useEffect)(()=>{let e=t.current;return e.showModal(),()=>e.close()},[]),(0,Pe.jsx)("dialog",{ref:t,className:"kp-dialog","aria-label":n,onCancel:a,onClick:e=>{e.target===t.current&&a()},children:(0,Pe.jsxs)("div",{children:[(0,Pe.jsxs)("header",{children:[(0,Pe.jsx)("h2",{children:n}),(0,Pe.jsx)(Ne,{label:r,icon:"close",onClick:a})]}),i]})})}var Jr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function pn({type:n,t:r,version:a}){return(0,Pe.jsxs)("span",{className:"kp-kind-label","data-kind":n,children:[(0,Pe.jsx)(Q,{name:Jr[n],size:13}),Xr(n,r),a?" v"+a:""]})}function Xr(n,r){switch(n){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var ei={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/b4-missing":["\u672A\u627E\u5230 b4 \u547D\u4EE4\uFF0C\u8BF7\u5148\u5728\u672C\u673A\u5B89\u88C5 b4\u3002","b4 was not found. Install b4 on this machine first."],"lore-lens/git-missing":["\u672A\u627E\u5230 git \u547D\u4EE4\u3002","git was not found."],"lore-lens/not-git-repo":["\u8BE5\u76EE\u5F55\u4E0D\u5728 Git \u5DE5\u4F5C\u6811\u4E2D\u3002","The directory is not inside a Git working tree."],"lore-lens/dirty-tree":["Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u3002","The Git working tree has uncommitted changes. Commit or stash them first."],"lore-lens/timeout":["\u547D\u4EE4\u6267\u884C\u8D85\u65F6\u3002","The command timed out."],"lore-lens/too-large":["\u5BFC\u51FA\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236\u3002","Export exceeds the size limit."]};function Cn(n,r,a){let i=n===void 0?void 0:ei[n];return i!==void 0?a?a(i[0],i[1]):i[1]:r}function ve(n,r){if(n instanceof Dt){if(n.code==="lore-lens/network"){let a=n.detail??n.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${a}`,`Cannot reach Lore Lens backend: ${a}`):n.message}return Cn(n.code,n.message,r)}return n instanceof Error?n.message:String(n)}function ti(n,r){if(!n)return;let a=n.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(a&&!a.startsWith(">")&&a.toLowerCase()!==r.toLowerCase())return a.length>240?a.slice(0,239).trimEnd()+"\u2026":a}function tn(n){let r=n.kind==="topic"?n:n.summary,a=r.baseSubject||r.subject,i=ti(r.excerpt,a),t;if(n.kind==="topic"){let e=n.messages.find(l=>l.id===n.latestId);if(i&&e?.inReplyTo&&e.id!==n.rootId&&e.excerpt===r.excerpt&&(t="reply"),!i){let l=n.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==a);l&&(i=l.baseSubject,t="part")}}return{activity:n.activity,preview:i,previewSource:t,filePath:r.files?.[0],fileCountLabel:n.kind==="topic"&&!n.fileCount&&n.files?.length===40?"40+":String(n.kind==="topic"&&n.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:n.kind==="topic"?n.memberIds??[...new Set([n.rootId,...n.messages.map(e=>e.id),...(n.parts??[]).map(e=>e.id)])]:[n.summary.id],matchId:n.kind==="topic"?n.latestId:n.summary.id,lastAuthor:n.kind==="topic"&&n.latestId!==n.rootId?n.messages.find(e=>e.id===n.latestId)?.fromName:void 0,favorite:n.favorite,key:n.kind==="topic"?n.key:n.summary.id,id:n.kind==="topic"?n.rootId:n.summary.id,list:r.list,title:a,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:n.replyCount}}function Qn(n){return{rows:n.items.map(tn),cursor:n.nextCursor,hasMore:n.hasMore,pending:n.pendingNew,olderError:n.olderError}}function Ln(n){let r=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${r(n.getMonth()+1)}-${r(n.getDate())}`}function Gn(n,r){let a=Ln(n),i=new Date(n);i.setDate(i.getDate()-1);let t=Ln(i),e=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let o=new Date(l);if(!l||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let d=Ln(o),s=d===a?r==="zh"?"\u4ECA\u5929":"Today":d===t?r==="zh"?"\u6628\u5929":"Yesterday":d,p=e.format(o);return{heading:s,label:d===a||d===t?s+" "+p:d,full:d+" "+p,iso:o.toISOString()}}}function nn(n,r,a){return Math.round(Math.max(r,Math.min(n,a)))}function Yn(n,r,a,i,t){let e=Math.max(0,n-30),o=n<=730||e<600+(r?0:240),d=a&&!o,s=Math.max(240,Math.min(520,e-360-(d?240:0))),p=nn(i??n*.31,240,s),h=e-(r?0:p),u=Math.max(240,Math.min(480,h-360)),k=nn(t??h*.32,240,u);return{inbox:p,ai:k,overlay:o,aiMax:u,inboxMax:d?Math.min(s,e-360-k):s}}var dn=require("react");var Zn=require("react/jsx-runtime");function Nn({label:n,size:r,min:a,max:i,reverse:t=!1,resize:e,dragging:l,collapse:o}){let d=(0,dn.useRef)();(0,dn.useEffect)(()=>()=>{d.current&&l(!1)},[l]);function s(){let p=d.current;if(p){if(d.current=void 0,l(!1),p.collapseArmed&&o){o();return}e(p.last,!0)}}return(0,Zn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":n,title:n,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":a,"aria-valuemax":i,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>e(void 0,!0),onPointerDown:p=>{!p.isPrimary||p.button!==0||(p.preventDefault(),p.currentTarget.focus({preventScroll:!0}),p.currentTarget.setPointerCapture(p.pointerId),d.current={id:p.pointerId,x:p.clientX,start:r,last:r,collapseArmed:!1},l(!0))},onPointerMove:p=>{let h=d.current;if(!h||h.id!==p.pointerId)return;let u=h.start+(t?-1:1)*(p.clientX-h.x);h.collapseArmed=o!==void 0&&u<a-48,h.last=nn(h.collapseArmed?a:u,a,i),e(h.last,!1)},onPointerUp:p=>{d.current?.id===p.pointerId&&s()},onLostPointerCapture:s,onKeyDown:p=>{let h=p.shiftKey?32:12,u=t?-1:1,k;if(p.key==="Home")k=a;else if(p.key==="End")k=i;else if(p.key==="ArrowLeft")k=r-h*u;else if(p.key==="ArrowRight")k=r+h*u;else return;p.preventDefault(),e(nn(k,a,i),!0)}})}var un=require("react");function Jn(){let n,r=!1,a=0,i=!1,t=-1/0;function e(o){r=o.scrollTop<=1,a=0,n=void 0,i=!1}function l(o,d,s){if(!o||i||d.clientHeight<=0)return;let p=o<0?"newer":"older";if(n!==p&&(a=0),n=p,a=(p==="newer"?r&&d.scrollTop<=1:d.scrollTop+d.clientHeight>=d.scrollHeight-1)?a+Math.abs(o):0,!(a<s))return i=!0,p}return{beginTouch(o){e(o),t=-1/0},touch(o,d){return l(o,d,42)},wheel(o,d,s){let p=o<0?"newer":"older";return(s-t>180||n&&n!==p)&&e(d),t=s,l(o,d,24)}}}function Xn(n,r,a){let i=(0,un.useRef)(a);i.current=a,(0,un.useEffect)(()=>{let t=n.current;if(!t)return;let e=Jn(),l;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let g=k.deltaMode===1?16:k.deltaMode===2?t.clientHeight:1,x=e.wheel(k.deltaY*g,t,k.timeStamp);x&&i.current(x)}function d(k){let g=k.touches[0];l=k.touches.length===1?{id:g.identifier,x:g.clientX,y:g.clientY,lastY:g.clientY}:void 0,l&&e.beginTouch(t)}function s(k){if(!l||!k||k.identifier!==l.id)return;let g=l.lastY-k.clientY;if(l.lastY=k.clientY,Math.abs(k.clientX-l.x)>Math.abs(k.clientY-l.y))return;let x=e.touch(g,t);x&&i.current(x)}function p(k){if(k.touches.length!==1){l=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),l=void 0}function u(){l=void 0}return t.addEventListener("wheel",o,{passive:!0}),t.addEventListener("touchstart",d,{passive:!0}),t.addEventListener("touchmove",p,{passive:!0}),t.addEventListener("touchend",h,{passive:!0}),t.addEventListener("touchcancel",u),()=>{t.removeEventListener("wheel",o),t.removeEventListener("touchstart",d),t.removeEventListener("touchmove",p),t.removeEventListener("touchend",h),t.removeEventListener("touchcancel",u)}},[n,r])}function mn(n){return n==="favorite"||n==="patch"||n==="unread"||n==="watch"?n:"all"}var ie=require("react");var er="lore-lens/",ri="kernel-post/";function qe(n,r){try{let a=localStorage.getItem(er+n)??localStorage.getItem(ri+n);return a===null?r:JSON.parse(a)??r}catch{return r}}function Se(n,r){try{localStorage.setItem(er+n,JSON.stringify(r))}catch{}}function Ht(n,r){return[(n.baseSubject||n.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",n.patchVersion&&"v"+n.patchVersion,n.patchIndex!==void 0&&String(n.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function rn(n){let r={text:n,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(n))return r;let a=[];for(let i of n.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let t=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(i);if(t){let e=t[1],l=t[2]??t[3];if(!r[e]&&(e==="author"||(e==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){r[e]=l;continue}}a.push(i)}return r.text=a.join(" "),r}function fn(n){let r=[n.author.trim()&&'author:"'+n.author.trim().replace(/"/g,"")+'"',n.type&&"type:"+n.type,n.since&&"since:"+n.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(n.text)?"("+n.text+")":n.text,...r].filter(Boolean).join(" ").trim()}function ii(n){let r={...n,...qe("view/"+n.id,{})};return{...r,query:r.query,readFilter:mn(r.readFilter)}}function an(n){return n.filter(r=>!r.builtin).map(ii)}function tr(n,r,a=8){let i=r.trim();return i===""?n.slice(0,a):[i,...n.filter(t=>t!==i)].slice(0,a)}function Qt(n){ke("ui.save",n).catch(()=>{})}function nr(n,r=ve){let[a,i]=(0,ie.useState)(n.settings),[t,e]=(0,ie.useState)(n.ui.selectedList||""),[l,o]=(0,ie.useState)(mn(n.ui.readFilter)),[d,s]=(0,ie.useState)(n.ui.searchQuery||""),[p,h]=(0,ie.useState)(d),[u,k]=(0,ie.useState)(n.ui.listMode||a.listMode),[g,x]=(0,ie.useState)(n.ui.compact===!0),[L,I]=(0,ie.useState)(()=>({favorite:n.flags.favorite??{},read:n.flags.read??{},watch:n.flags.watch??{}})),[N,j]=(0,ie.useState)([]),[ae]=(0,ie.useState)(()=>qe("reading",void 0)),[Z,F]=(0,ie.useState)(ae?.row),[z,v]=(0,ie.useState)(n.ui.diffMode||n.settings.diffMode),[m,S]=(0,ie.useState)(an(n.views)),[y,J]=(0,ie.useState)(n.sync),[G,H]=(0,ie.useState)({}),[Y,de]=(0,ie.useState)({}),[re,U]=(0,ie.useState)("list"),ge=(0,ie.useRef)(),me=(0,ie.useRef)(new Map),Te=(0,ie.useRef)(N);Te.current=N;let P=(0,ie.useRef)(!0),[X,T]=(0,ie.useState)(0),[$,M]=(0,ie.useState)(!1),[A,Ce]=(0,ie.useState)(!1),[$e,w]=(0,ie.useState)(""),[le,ce]=(0,ie.useState)(""),[je,ue]=(0,ie.useState)(""),[fe,st]=(0,ie.useState)([]),[ne,ee]=(0,ie.useState)(!1),[he,be]=(0,ie.useState)(n.sync.pendingNew),[Ke,St]=(0,ie.useState)(n.sync.lastSyncAt),[Be,nt]=(0,ie.useState)(!1),[Ge,Fe]=(0,ie.useState)(),[Mt,ct]=(0,ie.useState)(!1),[qt,Lt]=(0,ie.useState)(()=>{let R=qe("search-history",[]);return Array.isArray(R)?R.filter(_=>typeof _=="string").slice(0,8):[]}),Oe=(0,ie.useRef)(),$t=(0,ie.useRef)(n.ui.selectedId),pt=(0,ie.useRef)(),Ve=(0,ie.useRef)(),dt=(0,ie.useRef)(),Ye=(0,ie.useRef)(),Tt=(0,ie.useRef)(),Ze=(0,ie.useRef)(!0),Ae=JSON.stringify([t,d,u,l]),Ue=(0,ie.useRef)(Ae);Ue.current=Ae,(0,ie.useEffect)(()=>{let R=setTimeout(()=>s(p.trim()),240);return()=>clearTimeout(R)},[p]);let vt=R=>{h(R),s(R.trim()),At(R)};function At(R){R.trim()!==""&&Lt(_=>{let q=tr(_,R);return Se("search-history",q),q})}(0,ie.useEffect)(()=>{Qt({selectedList:t,searchQuery:d,readFilter:l,listMode:u,compact:g})},[t,d,l,u,g]);let xt=(0,ie.useCallback)(async(R=!1,_=!1)=>{if(R&&(dt.current||Ve.current||!Oe.current))return;dt.current?.abort();let q=new AbortController;dt.current=q,M(!0),ce("");try{async function pe(We,gt){let lt=await ke("list.query",{projection:"reader-v3",list:t,query:d,mode:u,readFilter:l,limit:a.pageSize,cursor:We,loadOlder:gt,includeNew:!1},q.signal);return"rows"in lt?lt:Qn(lt)}let B=await pe(R?Oe.current:null,R);if(q.signal.aborted||Ue.current!==Ae)return;let C=me.current.get(Ae),K=[...B.rows],oe=_&&C?.rows[0],ze=new Set;for(;oe&&B.cursor&&B.rows.length&&!ze.has(B.cursor);){let We=B.rows[B.rows.length-1];if(We.date<oe.date||We.date===oe.date&&We.key.localeCompare(oe.key)>=0)break;if(ze.add(B.cursor),B=await pe(B.cursor,!1),q.signal.aborted||Ue.current!==Ae)return;K.push(...B.rows)}let Le=C?.rows??[],Je=_&&Le.length>0,Xe=new Map((R||Je?Le:[]).map(We=>[We.key,We]));for(let We of K)Xe.set(We.key,We);let Rt=[...Xe.values()].sort((We,gt)=>gt.date-We.date||We.key.localeCompare(gt.key));if(R&&!K.length&&B.olderError)return U("older"),ce(B.olderError),!1;let yn=Je?C?.cursor:B.cursor,qn=Je?C.more:B.hasMore&&!!yn;if(Oe.current=yn,me.current.set(Ae,{rows:Rt,cursor:yn,more:qn}),me.current.size>12&&me.current.delete(me.current.keys().next().value),j(Rt),w(Ae),Ce(qn),be(B.pending),P.current){P.current=!1;let We=$t.current;if(!ae?.row&&We&&!Rt.some(gt=>gt.id===We)){let gt=await ke("mail.get",{id:We,fetch:!1},q.signal);if(!q.signal.aborted&&gt.mail){let lt=gt.summary;F(Fr=>Fr??{key:lt.id,id:lt.id,list:lt.list,title:lt.baseSubject,author:lt.fromName,date:lt.date,type:lt.type,replies:0})}}else!ae?.row&&!d&&l==="all"&&F(gt=>gt??Rt.find(lt=>lt.id===We)??Rt[0])}return!0}catch(pe){q.signal.aborted||(U(R?"older":"list"),ce(r(pe)))}finally{dt.current===q&&(dt.current=void 0,M(!1))}},[t,d,l,u,a.pageSize,a.hideBots,Ae,ae,r]);(0,ie.useEffect)(()=>{Ve.current?.abort(),Ve.current=void 0;let R=me.current.get(Ae);j(R?.rows??[]),w(R?Ae:""),Ce(R?.more??!1),Oe.current=R?.cursor,Ye.current?.abort(),Ye.current=void 0,de({}),nt(!1),Fe(void 0),ct(!1)},[Ae]),(0,ie.useEffect)(()=>(xt(!1,!!me.current.get(Ae)),()=>dt.current?.abort()),[xt,X]),(0,ie.useEffect)(()=>{Z&&Qt({selectedId:Z.id})},[Z?.id]);let mt=t?[t]:a.watchedLists;async function ft(R=!1){if(!d||Ye.current)return;let _=new AbortController;Ye.current=_,nt(!0),Fe(void 0),ce(""),At(d);let q={...Y};try{for(let B of mt){if(_.signal.aborted)return;if(!(R&&!q[B]?.error)&&!(q[B]&&!q[B].error&&q[B].next===void 0)){Fe(B);try{let C=await ke("search.remote",{query:d,lists:[B],offset:q[B]?.next??0,limit:a.pageSize},_.signal);if(_.signal.aborted)return;if(C.error)throw new Error(C.error);q[B]={next:C.nextOffset}}catch(C){if(_.signal.aborted)return;q[B]={next:q[B]?.next??0,error:r(C)}}if(_.signal.aborted)return;de({...q})}}if(_.signal.aborted)return;let pe=mt.filter(B=>q[B]?.error);ct(mt.every(B=>!!q[B]&&!q[B].error&&q[B].next===void 0)),nt(!1),Ye.current=void 0,await xt(!1,!0),pe.length&&Ue.current===Ae&&(U("remote"),ce(pe.map(B=>B+" \xB7 "+q[B].error).join(" | ")))}finally{Ye.current===_&&(Ye.current=void 0,Ze.current&&(nt(!1),Fe(void 0)))}}let Bt=(0,ie.useCallback)(()=>{Ye.current?.abort(),Ye.current=void 0,nt(!1),Fe(void 0),ct(!1)},[]),ht=(0,ie.useCallback)(R=>{if(pt.current)return pt.current;let _=new AbortController;Tt.current=_,ee(!0);let q=R??[...new Set([...a.watchedLists,...t?[t]:[]])],pe=ke("sync.run",{lists:q},_.signal).then(B=>{if(_.signal.aborted)return;ue(B.errors.join(" \xB7 "));let C=q.filter(oe=>B.errors.some(ze=>ze.startsWith(oe+":")));st(B.errors.length===0?[]:C.length>0?C:q),J(B.status),H(oe=>{let ze={...oe};for(let Le of q){delete ze[Le];let Je=B.errors.find(Xe=>Xe.startsWith(Le+":"));Je&&(ze[Le]=Je)}return ze}),St(B.status.lastSyncAt),be(B.status.pendingNew);let K=JSON.parse(Ue.current)[3]==="favorite";return B.fetched&&(!Te.current.length||K)&&!Ve.current&&T(oe=>oe+1),B}).catch(B=>{_.signal.aborted||(ue(r(B)),st(q))}).finally(()=>{Tt.current===_&&(pt.current=void 0,Tt.current=void 0,Ze.current&&ee(!1))});return pt.current=pe,pe},[t,a.watchedLists,r]);(0,ie.useEffect)(()=>{if(!a.autoSync)return;let R=!1;async function _(){pt.current&&await pt.current,R||await ht()}_();let q=setInterval(()=>{document.hidden||ht()},a.syncIntervalMinutes*6e4);return()=>{R=!0,clearInterval(q)}},[ht,a.syncIntervalMinutes,a.autoSync]),(0,ie.useEffect)(()=>(Ze.current=!0,()=>{Ze.current=!1,Tt.current?.abort(),Ye.current?.abort(),Ve.current?.abort()}),[]);let zt=(0,ie.useRef)(Promise.resolve()),Wt=(0,ie.useCallback)((R,_)=>(zt.current=zt.current.then(async()=>{let q=await ke("flags.set",{id:R,kind:"favorite",value:_});if(Ze.current){I(q.flags);for(let pe of me.current.keys()){let[,B,,C]=JSON.parse(pe);(C==="favorite"||/is:(?:starred|favorite)/.test(B))&&me.current.delete(pe)}/favorite|is:starred/.test(Ue.current)&&T(pe=>pe+1)}}).catch(q=>{Ze.current&&(U("flag"),ge.current=()=>{Wt(R,_)},ce(r(q)))}),zt.current),[r]),Jt=(0,ie.useCallback)((R,_=!0)=>{let q=(Array.isArray(R)?R:[R]).filter(pe=>pe.trim()!=="");return q.length===0?Promise.resolve():(I(pe=>{let B={...pe.read??{}},C=Date.now();for(let K of q){let oe=K.toLowerCase();_?B[oe]=C:delete B[oe]}return{...pe,read:B}}),ke("flags.set",{ids:q,kind:"read",value:_}).then(pe=>{if(!Ze.current)return;I(pe.flags);let[,B,,C]=JSON.parse(Ue.current);if(C!=="unread"&&/is:(?:unread|read)\b/i.test(B)){for(let K of me.current.keys()){let[,oe,,ze]=JSON.parse(K);ze!=="unread"&&/is:(?:unread|read)\b/i.test(oe)&&me.current.delete(K)}T(K=>K+1)}}).catch(pe=>{Ze.current&&ce(r(pe))}))},[r]),Ot=(0,ie.useCallback)(async()=>{try{let[R,_,q,pe]=JSON.parse(Ue.current),B=await ke("read.markAll",{...R?{list:R}:{},query:_??"",mode:q,readFilter:pe});if(!Ze.current)return;I(B.flags);for(let C of me.current.keys()){let[,K,,oe]=JSON.parse(C);(oe==="unread"||/is:(?:unread|read)\b/i.test(K))&&me.current.delete(C)}(pe==="unread"||/is:(?:unread|read)\b/i.test(_??""))&&T(C=>C+1)}catch(R){Ze.current&&ce(r(R))}},[r]),Vt=(0,ie.useCallback)((R,_)=>{let q=(Array.isArray(R)?R:[R]).filter(pe=>pe.trim()!=="");return q.length===0?Promise.resolve():(I(pe=>{let B={...pe.watch??{}},C=Date.now();for(let K of q){let oe=K.toLowerCase();_?B[oe]=C:delete B[oe]}return{...pe,watch:B}}),ke("flags.set",{ids:q,kind:"watch",value:_}).then(pe=>{if(!Ze.current)return;I(pe.flags);let[,,,B]=JSON.parse(Ue.current);if(B==="watch"){for(let C of me.current.keys()){let[,,,K]=JSON.parse(C);K==="watch"&&me.current.delete(C)}T(C=>C+1)}}).catch(pe=>{Ze.current&&ce(r(pe))}))},[r]),jt=(0,ie.useCallback)(R=>{me.current.clear(),j([]),be(R.pendingNew),J(R),T(_=>_+1)},[]);async function c(R=!1){if(Ve.current||dt.current||Ye.current||Ue.current!==Ae)return!1;let _=new AbortController;Ve.current=_;try{let q=he;if(R&&!q){let pe=await ht(t?[t]:void 0);if(!pe||_.signal.aborted||Ue.current!==Ae||(q=pe.status.pendingNew,!q&&!pe.ok))return!1}return q&&await ke("sync.applyNew",{},_.signal),_.signal.aborted||Ue.current!==Ae?!1:!!await xt(!1,!0)}catch(q){return!_.signal.aborted&&Ue.current===Ae&&(U("new"),ce(r(q))),!1}finally{Ve.current===_&&(Ve.current=void 0)}}function E(R){R.hideBots!==a.hideBots&&me.current.clear(),R.diffMode!==a.diffMode&&(v(R.diffMode),Qt({diffMode:R.diffMode})),R.listMode!==a.listMode&&(k(R.listMode),Qt({listMode:R.listMode})),i(R)}return{settings:a,bookmark:ae,diffMode:z,setDiffMode:v,views:m,setViews:S,status:y,scopeErrors:G,remoteState:Y,remoteLists:mt,applyQuery:vt,retry:()=>re==="remote"?ft(!0):re==="new"?c():re==="flag"?ge.current?.():xt(re==="older"),applySettings:E,scope:t,setScope:e,filter:l,setFilter:o,query:d,draft:p,setDraft:h,mode:u,setMode:k,compact:g,setCompact:x,flags:L,favorite:Wt,markRead:Jt,markAllRead:Ot,watch:Vt,cacheCleared:jt,rows:N,loadedKey:$e,selected:Z,setSelected:F,load:xt,more:A,busy:$,error:le,syncError:je,failedLists:fe,sync:ht,syncing:ne,lastSync:Ke,pending:he,showNew:c,searchArchive:ft,cancelSearch:Bt,searching:Be,searchingList:Ge,remoteDone:Mt,searchHistory:qt,listKey:Ae}}var Me=require("react");var ai=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function on(n){return ai.map(r=>({id:r.id,scope:r.scope,text:n(r.zh,r.en),visible:!0}))}var f=require("react/jsx-runtime");function rr({boot:n,knownLists:r=n.knownLists,box:a,t:i,close:t}){let[e,l]=(0,Me.useState)(a.settings),[o,d]=(0,Me.useState)("archives"),[s,p]=(0,Me.useState)(""),[h,u]=(0,Me.useState)(""),k=r.filter(w=>!e.watchedLists.includes(w)&&w.toLowerCase().includes(s.trim().toLowerCase())),[g,x]=(0,Me.useState)(""),[L,I]=(0,Me.useState)(!1),[N,j]=(0,Me.useState)(""),[ae,Z]=(0,Me.useState)(!1),[F,z]=(0,Me.useState)(),[v,m]=(0,Me.useState)(),[S,y]=(0,Me.useState)(),[J,G]=(0,Me.useState)(!1),[H,Y]=(0,Me.useState)(()=>(a.settings.followUpPrompts??on(i)).map(w=>({...w}))),[de,re]=(0,Me.useState)("mail"),[U,ge]=(0,Me.useState)(""),me={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Te=["mail","patch","discuss","series","thread","file"],P=(w,le,ce)=>{let je=[];for(let ue of F?.models??[]){let fe=je.find(st=>st.provider===ue.provider);fe===void 0&&(fe={provider:ue.provider,providerName:ue.providerName,items:[]},je.push(fe)),fe.items.push(ue)}return(0,f.jsxs)("select",{value:JSON.stringify([w,le]),onChange:ue=>{let[fe,st]=JSON.parse(ue.target.value);ce(fe,st)},children:[(0,f.jsx)("option",{value:'["",""]',children:i("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(F?.defaultSelection?" \xB7 "+F.defaultSelection.model:"")}),le&&!F?.models.some(ue=>ue.provider===w&&ue.id===le)&&(0,f.jsx)("option",{value:JSON.stringify([w,le]),children:le}),je.length===0?(F?.models??[]).map(ue=>(0,f.jsx)("option",{value:JSON.stringify([ue.provider,ue.id]),children:ue.name},ue.provider+"/"+ue.id)):je.map(ue=>(0,f.jsx)("optgroup",{label:ue.providerName||ue.provider,children:ue.items.map(fe=>(0,f.jsx)("option",{value:JSON.stringify([fe.provider,fe.id]),children:fe.name},fe.provider+"/"+fe.id))},ue.provider))]})};(0,Me.useEffect)(()=>{if(o!=="reading")return;let w=new AbortController;return ke("models.list",{},w.signal).then(le=>{w.signal.aborted||z(le)}).catch(le=>{w.signal.aborted||x(ve(le,i))}),()=>w.abort()},[o]),(0,Me.useEffect)(()=>{if(o!=="storage")return;let w=new AbortController;return ke("cache.stats",{},w.signal).then(le=>{w.signal.aborted||m(le)}).catch(le=>{w.signal.aborted||x(ve(le,i))}),()=>w.abort()},[o]);let X=(w,le)=>l(ce=>({...ce,[w]:le}));function T(){let w=U.trim();if(w==="")return;let le="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);Y(ce=>[...ce,{id:le,scope:de,text:w,visible:!0}]),ge("")}function $(w){let le=w.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(le)){x(i("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!e.watchedLists.includes(le)){if(e.watchedLists.length>=20){x(i("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}X("watchedLists",[...e.watchedLists,le])}p(""),u(""),x("")}async function M(){I(!0),x("");try{let w=H.map(ce=>({...ce,text:ce.text.trim()})).filter(ce=>ce.text!==""),le=await ke("settings.update",{settings:{...e,followUpPrompts:w}});a.applySettings(le.settings),t()}catch(w){x(ve(w,i))}finally{I(!1)}}async function A(w){Z(!0),j("");try{let le=await ke("providers.probe",{providerId:w,config:e});j(le.probe.message)}catch(le){j(ve(le,i))}finally{Z(!1)}}async function Ce(w){let le=w==="ai"?i("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):w==="mails"?i("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):i("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(le)){y(w),x("");try{let ce=await ke("cache.clear",{scope:w});m(ce.cache),w!=="ai"&&a.cacheCleared(ce.sync)}catch(ce){x(ve(ce,i))}finally{y(void 0)}}}async function $e(){G(!0),x("");try{await ke("data.open")}catch(w){x(ve(w,i))}finally{G(!1)}}return(0,f.jsxs)(Ft,{title:i("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:i("\u5173\u95ED","Close"),close:t,children:[(0,f.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",i("\u8BA2\u9605","Subscriptions")],["reading",i("\u9605\u8BFB","Reading")],["prompts",i("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",i("\u8FDE\u63A5","Connection")],["storage",i("\u6570\u636E","Data")]].map(([w,le])=>(0,f.jsx)("button",{"aria-pressed":o===w,onClick:()=>d(w),children:le},w))}),(0,f.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("div",{className:"kp-archive-picker",children:[(0,f.jsxs)("label",{children:[i("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,f.jsx)("input",{value:s,"aria-label":i("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:i("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:w=>{p(w.target.value),u("")},onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&s.trim()&&(w.preventDefault(),$(s))}})]}),(0,f.jsxs)("div",{className:"kp-input-pair",children:[(0,f.jsxs)("select",{"aria-label":i("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:w=>u(w.target.value),children:[(0,f.jsx)("option",{value:"",disabled:!0,children:k.length?i("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):i("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(w=>(0,f.jsx)("option",{value:w,children:w},w))]}),(0,f.jsx)("button",{onClick:()=>$(h||s),disabled:!h&&!s.trim(),children:i("\u6DFB\u52A0","Add")})]})]}),!e.watchedLists.length&&(0,f.jsx)("p",{role:"alert",children:i("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:e.watchedLists.map(w=>(0,f.jsxs)("li",{children:[(0,f.jsx)(Q,{name:"inbox"}),(0,f.jsx)("span",{children:w}),(0,f.jsx)("button",{"data-tooltip":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,"aria-label":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,onClick:()=>X("watchedLists",e.watchedLists.filter(le=>le!==w)),children:(0,f.jsx)(Q,{name:"close",size:14})})]},w))}),(0,f.jsxs)("label",{children:[i("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,f.jsx)("input",{type:"number",min:"1",max:"1440",value:e.syncIntervalMinutes,onChange:w=>X("syncIntervalMinutes",Number(w.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.autoSync,onChange:w=>X("autoSync",w.target.checked)}),i("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),o==="reading"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{children:[i("\u754C\u9762\u8BED\u8A00","Interface language"),(0,f.jsxs)("select",{value:e.locale,onChange:w=>X("locale",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u8DDF\u968F DSH","Follow DSH")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("label",{children:[i("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,f.jsxs)("select",{value:e.aiLanguage,onChange:w=>X("aiLanguage",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("AI \u89E3\u8BFB","AI analysis")}),(0,f.jsxs)("label",{children:[i("\u89E3\u8BFB\u6A21\u578B","Analysis model"),P(e.aiProvider,e.aiModel,(w,le)=>l(ce=>({...ce,aiProvider:w,aiModel:le})))]}),(0,f.jsxs)("label",{children:[i("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,f.jsxs)("select",{value:e.aiReasoningEffort,onChange:w=>X("aiReasoningEffort",w.target.value),children:[(0,f.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]}),(0,f.jsxs)("label",{children:[i("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,f.jsxs)("select",{value:String(e.aiContextBudget),onChange:w=>X("aiContextBudget",Number(w.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(e.aiContextBudget)&&(0,f.jsxs)("option",{value:String(e.aiContextBudget),children:[Math.round(e.aiContextBudget/1e3),"k tokens"]}),(0,f.jsx)("option",{value:"8000",children:"8k tokens"}),(0,f.jsx)("option",{value:"16000",children:"16k tokens"}),(0,f.jsx)("option",{value:"24000",children:"24k tokens"}),(0,f.jsx)("option",{value:"48000",children:"48k tokens"}),(0,f.jsx)("option",{value:"80000",children:"80k tokens"}),(0,f.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,f.jsxs)("label",{children:[i("\u7FFB\u8BD1\u6A21\u578B","Translation model"),P(e.translationProvider,e.translationModel,(w,le)=>l(ce=>({...ce,translationProvider:w,translationModel:le})))]}),(0,f.jsxs)("label",{children:[i("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,f.jsxs)("select",{value:e.translationReasoningEffort,onChange:w=>X("translationReasoningEffort",w.target.value),children:[(0,f.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,f.jsxs)("label",{children:[i("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,f.jsxs)("select",{value:e.listMode,onChange:w=>X("listMode",w.target.value),children:[(0,f.jsx)("option",{value:"topic",children:i("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:i("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:i("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("label",{children:[i("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,f.jsxs)("select",{value:e.diffMode,onChange:w=>X("diffMode",w.target.value),children:[(0,f.jsx)("option",{value:"unified",children:i("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,f.jsx)("option",{value:"split",children:i("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,f.jsxs)("label",{children:[i("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,f.jsx)("input",{type:"number",min:"20",max:"200",value:e.pageSize,onChange:w=>X("pageSize",Number(w.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.markReadOnOpen,onChange:w=>X("markReadOnOpen",w.target.checked)}),i("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.hideBots,onChange:w=>X("hideBots",w.target.checked)}),i("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.loadRemoteImages,onChange:w=>X("loadRemoteImages",w.target.checked)}),i("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("ul",{className:"kp-source-status",children:a.settings.watchedLists.map(w=>{let le=a.status.cursors[w];return(0,f.jsxs)("li",{children:[(0,f.jsx)("b",{children:w})," ",(0,f.jsx)("span",{children:le?.providerId??i("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,f.jsx)("small",{children:a.scopeErrors[w]||(le?.updatedAt?i("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(le.updatedAt).toLocaleString():i("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},w)})}),(0,f.jsxs)("details",{children:[(0,f.jsx)(_e,{children:i("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[i("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,f.jsxs)("select",{value:e.primarySource,onChange:w=>X("primarySource",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:[i("\u5907\u7528\u6765\u6E90","Fallback source"),(0,f.jsxs)("select",{value:e.fallbackSource,onChange:w=>X("fallbackSource",w.target.value),children:[(0,f.jsx)("option",{value:"none",children:i("\u65E0","None")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:["HTTP URL",(0,f.jsx)("input",{type:"url",value:e.http.baseUrl,onChange:w=>X("http",{...e.http,baseUrl:w.target.value})})]}),(0,f.jsxs)("label",{children:["NNTP",(0,f.jsx)("input",{value:e.nntp.host,onChange:w=>X("nntp",{...e.nntp,host:w.target.value})})]}),(0,f.jsxs)("label",{children:[i("\u7AEF\u53E3","Port"),(0,f.jsx)("input",{type:"number",min:"1",max:"65535",value:e.nntp.port,onChange:w=>X("nntp",{...e.nntp,port:Number(w.target.value)})})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.nntp.tls,onChange:w=>X("nntp",{...e.nntp,tls:w.target.checked})}),"TLS"]}),(0,f.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(w=>(0,f.jsxs)("button",{disabled:ae,onClick:()=>A("lore-"+w),children:[i("\u6D4B\u8BD5 ","Test "),w.toUpperCase()]},w))}),N&&(0,f.jsx)("p",{role:"status",children:N})]})]})]}),o==="prompts"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.showFollowUpSuggestions,onChange:w=>X("showFollowUpSuggestions",w.target.checked)}),i("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,f.jsx)("p",{className:"kp-muted",children:i("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,f.jsxs)("div",{className:"kp-prompt-add",children:[(0,f.jsx)("select",{"aria-label":i("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:de,onChange:w=>re(w.target.value),children:Te.map(w=>(0,f.jsx)("option",{value:w,children:i(...me[w])},w))}),(0,f.jsx)("input",{value:U,maxLength:240,"aria-label":i("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:i("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:w=>ge(w.target.value),onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&U.trim()&&(w.preventDefault(),T())}}),(0,f.jsx)("button",{type:"button",disabled:!U.trim(),onClick:T,children:i("\u6DFB\u52A0","Add")})]}),(0,f.jsx)("div",{className:"kp-prompt-groups",children:Te.map(w=>{let le=H.filter(ce=>ce.scope===w);return(0,f.jsxs)("section",{className:"kp-prompt-group",children:[(0,f.jsxs)("h4",{children:[i(...me[w]),(0,f.jsxs)("small",{children:[le.filter(ce=>ce.visible).length,"/",le.length]})]}),le.length===0&&(0,f.jsx)("p",{className:"kp-muted",children:i("\u6682\u65E0\u9884\u8BBE","No prompts")}),le.map(ce=>(0,f.jsxs)("div",{className:"kp-prompt-row",children:[(0,f.jsx)("input",{type:"checkbox",checked:ce.visible,"aria-label":i("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:je=>Y(ue=>ue.map(fe=>fe.id===ce.id?{...fe,visible:je.target.checked}:fe))}),(0,f.jsx)("input",{value:ce.text,maxLength:240,"aria-label":i("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:je=>Y(ue=>ue.map(fe=>fe.id===ce.id?{...fe,text:je.target.value}:fe))}),(0,f.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":i("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":i("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+ce.text,onClick:()=>Y(je=>je.filter(ue=>ue.id!==ce.id)),children:(0,f.jsx)(Q,{name:"trash",size:14})})]},ce.id))]},w)})}),(0,f.jsxs)("div",{className:"kp-prompt-actions",children:[(0,f.jsx)("span",{className:"kp-muted",children:i("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,f.jsx)("button",{type:"button",onClick:()=>Y(on(i)),children:i("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),o==="storage"&&(0,f.jsx)(f.Fragment,{children:v?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:J,"aria-label":i("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+v.dataDir,onClick:()=>{$e()},children:[(0,f.jsx)(Q,{name:"files",size:14}),(0,f.jsx)("span",{children:v.dataDir})]}),(0,f.jsxs)("dl",{className:"kp-cache-stats",children:[(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,f.jsx)("dd",{children:v.mailCount})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,f.jsxs)("dd",{children:[v.rawCount," \xB7 ",Xt(v.rawBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,f.jsx)("dd",{children:Xt(v.parsedBytes)})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("AI \u7F13\u5B58","AI cache")}),(0,f.jsxs)("dd",{children:[v.aiCount," \xB7 ",Xt(v.aiBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u6536\u85CF","Favorites")}),(0,f.jsx)("dd",{children:v.favorites})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u5408\u8BA1","Total")}),(0,f.jsx)("dd",{children:Xt(v.totalBytes)})]})]}),(0,f.jsxs)("div",{className:"kp-cache-actions",children:[(0,f.jsx)("button",{type:"button",disabled:!!S,onClick:()=>{Ce("ai")},children:S==="ai"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,f.jsx)("button",{type:"button",disabled:!!S,onClick:()=>{Ce("mails")},children:S==="mails"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,f.jsx)("button",{type:"button",className:"kp-danger",disabled:!!S,onClick:()=>{Ce("all")},children:S==="all"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,f.jsx)("p",{className:"kp-muted",children:i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,f.jsx)("p",{className:"kp-muted",children:i("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),g&&(0,f.jsx)("p",{className:"kp-notice",role:"alert",children:g}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:t,children:i("\u53D6\u6D88","Cancel")}),(0,f.jsx)("button",{className:"kp-primary",onClick:M,disabled:L||!e.watchedLists.length||e.syncIntervalMinutes<1||e.syncIntervalMinutes>1440,children:i("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function ir({box:n,t:r,close:a}){let i=rn(n.draft),[t,e]=(0,Me.useState)(i.text),[l,o]=(0,Me.useState)(i.author),[d,s]=(0,Me.useState)(i.type),[p,h]=(0,Me.useState)(i.since),[u,k]=(0,Me.useState)(n.scope),[g,x]=(0,Me.useState)(n.filter),[L,I]=(0,Me.useState)(n.mode),{views:N,setViews:j}=n,[ae,Z]=(0,Me.useState)(""),[F,z]=(0,Me.useState)(""),v=fn({text:t,author:l,type:d,since:p});function m(){n.setMode(L),n.applyQuery(v),n.setScope(u),n.setFilter(g),a()}async function S(){try{let y=await ke("views.save",{name:ae,query:v||"since:1970-01-01",mode:L,scope:u,readFilter:g});Se("view/"+y.view.id,{scope:u,readFilter:g,query:v}),j(an(y.views)),Z("")}catch(y){z(ve(y,r))}}return(0,f.jsxs)(Ft,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:a,children:[(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,f.jsxs)("select",{value:L,onChange:y=>I(y.target.value),children:[(0,f.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("details",{open:!!t,children:[(0,f.jsx)(_e,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,f.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,f.jsx)("input",{value:t,onChange:y=>e(y.target.value)})]})]}),(0,f.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,f.jsx)("input",{value:l,onChange:y=>o(y.target.value)})]}),(0,f.jsxs)("div",{className:"kp-two",children:[(0,f.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,f.jsxs)("select",{value:d,onChange:y=>s(y.target.value),children:[(0,f.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,f.jsx)("option",{value:"patch",children:"Patch"}),(0,f.jsx)("option",{value:"rfc",children:"RFC"}),(0,f.jsx)("option",{value:"pull",children:"Pull request"}),(0,f.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,f.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,f.jsxs)("select",{value:p,onChange:y=>h(y.target.value),children:[(0,f.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(y=>(0,f.jsx)("option",{value:y+"d",children:r("\u8FC7\u53BB "+y+" \u5929","Last "+y+" days")},y))]})]})]}),(0,f.jsxs)("details",{children:[(0,f.jsxs)(_e,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",N.length]}),!N.length&&(0,f.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:N.map(y=>(0,f.jsxs)("li",{children:[(0,f.jsx)("button",{onClick:()=>{let J=rn(y.query);e(J.text),o(J.author),s(J.type),h(J.since),k(y.scope??""),x(y.readFilter??"all"),y.mode&&I(y.mode)},children:y.name}),(0,f.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+y.name,onClick:async()=>{try{let J=await ke("views.remove",{id:y.id});j(an(J.views)),Se("view/"+y.id,{})}catch(J){z(ve(J,r))}},children:(0,f.jsx)(Q,{name:"trash",size:14})})]},y.id))}),(0,f.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,f.jsxs)("span",{className:"kp-input-pair",children:[(0,f.jsx)("input",{value:ae,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:y=>Z(y.target.value)}),(0,f.jsx)("button",{onClick:S,disabled:!ae.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),F&&(0,f.jsx)("p",{className:"kp-notice",children:F})]}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:()=>{e(""),o(""),s(""),h(""),I("topic"),k(""),x("all")},children:r("\u91CD\u7F6E","Reset")}),(0,f.jsx)("button",{className:"kp-primary",onClick:m,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var at=require("react");function Sn(n,r=Date.now()){if(!Number.isSafeInteger(n)||n<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-n*864e5),to:r}}var oi=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Gt(n){return[...new Set((n.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!oi.has(r)&&!/^v?\d+$/.test(r)))]}function ar(n,r){let a=new Set(Gt([n.baseSubject,n.excerpt,...n.files??[]].join(" "))),i=r.flatMap(Gt).filter(e=>a.has(e)),t=(n.files??[]).map(e=>e.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Gt);return[...new Set([...i.slice(0,3),...t.slice(0,2),...Gt(n.baseSubject)])].slice(0,7)}function or(n,r,a,i,t,e){let{from:l,to:o}=Sn(i,t),d=n.id.toLowerCase(),s=new Set([d,...(n.references||[]).map(k=>k.toLowerCase()),...n.inReplyTo?[n.inReplyTo.toLowerCase()]:[]]),p=new Set(n.files||[]),h=new Set(Gt(n.baseSubject)),u=new Map;for(let k of r){let g=k.id.toLowerCase();if(!g||g===d||!Number.isFinite(k.date)||k.date<l||k.date>o)continue;let x=new Set(Gt(k.baseSubject+" "+(k.excerpt||""))),L=[...h].filter(Z=>x.has(Z)).length,I=e.filter(Z=>x.has(Z)),N=a.get(g);if(!N&&[...k.references||[],k.inReplyTo||"",k.id].some(Z=>s.has(Z.toLowerCase()))&&(N="thread"),!N&&n.seriesKey&&n.seriesKey===k.seriesKey&&(N="series"),!N&&k.files?.some(Z=>p.has(Z))&&(N="files"),!N&&h.size&&n.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(N="subject"),!N&&(L>=2||I.some(Z=>/[_\d]/.test(Z))&&(L||I.length>=2))&&(N="terms"),!N)continue;let j={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[N]+Math.min(L,8),ae=u.get(g);(!ae||ae.score<j||ae.score===j&&!ae.source.mail.excerpt&&k.excerpt)&&u.set(g,{source:{mail:k,reason:N},score:j})}return[...u.values()].sort((k,g)=>g.score-k.score||g.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(g.source.mail.id)).map(k=>k.source)}var De=require("react");function Ct(n){return n.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Yt(n){let r;try{r=new URL(n)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let a=r.pathname.split("/").filter(Boolean);if(a.length<2)return;a.shift(),a[a.length-1]?.toLowerCase()==="raw"&&a.pop();let i="";try{i=decodeURIComponent(a.join("/"))}catch{return}let t=i.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(t==="")return;let e=/^#([pl])(\d+)/i.exec(r.hash);return{id:t,...e?{anchor:{kind:e[1].toUpperCase(),value:Number(e[2])}}:{}}}function si(n){let r=n.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function li(n){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(n.trim())}function sr(n){return n.anchor?.kind==="P"?`P${n.anchor.value}`:n.anchor?.kind==="L"?`L${n.anchor.value}`:"\u2197"}function Pt(n,r="",a={}){let i=[],t=n,e=0,l,o=s=>{s!==""&&(i.push(s),s.trim()!==""&&(l=void 0))},d=()=>{let s=i[i.length-1];if(typeof s!="string")return;let p=s.replace(/\s+$/,"");p===""?i.pop():i[i.length-1]=p};for(;t.length>0;){let s=/`([^`]+)`/.exec(t),p=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(t),h=/\*\*([^*]+)\*\*/.exec(t),u=/(?:^|[^*])\*([^*\n]+)\*/.exec(t),k=[];if(s&&k.push({start:s.index,len:s[0].length,type:"code",match:s}),p&&k.push({start:p.index,len:p[0].length,type:"link",match:p}),h&&k.push({start:h.index,len:h[0].length,type:"bold",match:h}),u){let L=u[0].startsWith("*")?u.index:u.index+1,I=u[0].replace(/^[^*]/,"");k.push({start:L,len:I.length,type:"italic",match:{...u,0:I}})}if(k.length===0){o(t);break}k.sort((L,I)=>L.start-I.start||L.len-I.len);let g=k[0];o(t.slice(0,g.start));let x=`${r}-${e++}`;if(g.type==="code")i.push((0,De.createElement)("code",{key:x},g.match[1])),l=void 0;else if(g.type==="link"){let L=si(g.match[2]);if(L!==void 0){let I=a.enabled?Yt(L):void 0;I&&li(g.match[1])?l!==L&&(d(),i.push((0,De.createElement)("a",{key:x,href:L,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":a.title?.(I)??sr(I),"aria-label":a.title?.(I)??L},sr(I))),l=L):(i.push((0,De.createElement)("a",{key:x,href:L,target:"_blank",rel:"noopener noreferrer nofollow"},...Pt(g.match[1],x,a))),l=void 0)}else i.push(g.match[1])}else g.type==="bold"?(i.push((0,De.createElement)("strong",{key:x},...Pt(g.match[1],x,a))),l=void 0):g.type==="italic"&&(i.push((0,De.createElement)("em",{key:x},...Pt(g.match[1],x,a))),l=void 0);t=t.slice(g.start+g.len)}return i}function Mn(n,r={}){let a=n.replace(/\r\n?/g,`
`).split(`
`),i=[],t=0,e=0;for(;t<a.length;){let l=a[t];if(l.trim()===""){t+=1;continue}let o=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(o!==null){let h=[];for(t+=1;t<a.length&&!/^```\s*$/.test(a[t].trim());)h.push(a[t]),t+=1;t<a.length&&(t+=1),i.push((0,De.createElement)("pre",{key:`code-${e++}`},(0,De.createElement)("code",{className:o[1]?`language-${o[1]}`:void 0},h.join(`
`))));continue}let d=/^(#{1,6})\s+(.*)$/.exec(l);if(d!==null){i.push((0,De.createElement)(`h${d[1].length}`,{key:`h-${e++}`},...Pt(d[2],`h${e}`,r))),t+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){i.push((0,De.createElement)("hr",{key:`hr-${e++}`})),t+=1;continue}if(/^>\s?/.test(l)){let h=[];for(;t<a.length&&/^>\s?/.test(a[t]);)h.push(a[t].replace(/^>\s?/,"")),t+=1;i.push((0,De.createElement)("blockquote",{key:`q-${e++}`},...Mn(h.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let h=/^\s*\d+[.)]\s+/.test(l),u=[];for(;t<a.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[t]);){let k=a[t].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),g=`li-${e++}`,x=[];for(t+=1;t<a.length&&/^\s{2,}/.test(a[t])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[t]);)x.push(a[t].replace(/^\s{2,}/,"")),t+=1;u.push((0,De.createElement)("li",{key:g},...Pt(k,g,r),...x.length>0?[(0,De.createElement)(De.Fragment,{key:`${g}-n`},...Mn(x.join(`
`),r))]:[]))}i.push((0,De.createElement)(h?"ol":"ul",{key:`list-${e++}`},...u));continue}if(/^\s*\|.*\|\s*$/.test(l)&&t+1<a.length&&/^\s*\|[\s:|-]+\|\s*$/.test(a[t+1])){let h=l.trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());t+=2;let u=[];for(;t<a.length&&/^\s*\|.*\|\s*$/.test(a[t]);){let k=a[t].trim().replace(/^\||\|$/g,"").split("|").map(g=>g.trim());u.push((0,De.createElement)("tr",{key:`tr-${e++}`},...k.map((g,x)=>(0,De.createElement)("td",{key:x},...Pt(g,`td-${e}-${x}`,r))))),t+=1}i.push((0,De.createElement)("table",{key:`table-${e++}`},(0,De.createElement)("thead",null,(0,De.createElement)("tr",null,...h.map((k,g)=>(0,De.createElement)("th",{key:g},...Pt(k,`th-${g}`,r))))),(0,De.createElement)("tbody",null,...u)));continue}let s=[];for(;t<a.length&&a[t].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(a[t]);)s.push(a[t]),t+=1;s.length||s.push(a[t++]);let p=`p-${e++}`;i.push((0,De.createElement)("p",{key:p},...Pt(s.join(`
`),p,r)))}return i}function hn({text:n,className:r="",citations:a=!1,citationTitle:i}){return n?(0,De.createElement)("div",{className:`lr-md ${r}`.trim()},...Mn(n,{enabled:a,title:i})):null}var Ie=require("react/jsx-runtime"),lr={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function cr({data:n,lists:r,language:a,locale:i,budget:t,t:e,open:l}){let[o,d]=(0,at.useState)(()=>String(qe("timeline-days",7))),[s,p]=(0,at.useState)(!1),[h,u]=(0,at.useState)(""),[k,g]=(0,at.useState)(""),[x,L]=(0,at.useState)([]),[I,N]=(0,at.useState)(0),[j,ae]=(0,at.useState)([]),[Z,F]=(0,at.useState)(""),[z,v]=(0,at.useState)(""),m=(0,at.useRef)();(0,at.useEffect)(()=>()=>m.current?.abort(),[]);let S=Number(o),y=Number.isSafeInteger(S)&&S>=1;async function J(){if(!y||m.current)return;let H=new AbortController;m.current=H;let Y=Date.now(),de=Sn(S,Y),re=n.mail??n.summary,U=[...new Set([re.list,...r].filter(Boolean))],ge=new Map,me=[];function Te($,M){for(let A of $)ge.set(A.id.toLowerCase(),M),me.push(A)}function P($){H.signal.aborted||L(M=>[...M,$])}function X(){H.signal.throwIfAborted()}async function T($,M){let A="";if(await _t($,{onDelta:Ce=>{H.signal.aborted||M(Ce)},onError:Ce=>{A=Ce.message||e("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},H.signal),X(),A)throw Error(A)}Se("timeline-days",S),p(!0),u(e("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),F(""),ae([]),N(0),L([]),g(""),v(Nt(de.from,i)+" \u2014 "+Nt(de.to,i));try{Te(n.thread?.flat.map(ne=>ne.summary)??[],"thread"),Te(n.seriesParts??[],"series");for(let ne of n.revisions?.items??[])ge.set(ne.id.toLowerCase(),"revision"),me.push({...re,id:ne.id,date:ne.date,subject:ne.subject,baseSubject:ne.subject,fromName:ne.author,excerpt:void 0,files:void 0});let $="";try{await T({mailId:re.id,language:a,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},ne=>{$+=ne})}catch{X(),P(e("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let M=[];try{let ne=JSON.parse($.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(ne)&&(M=ne.filter(ee=>typeof ee=="string"))}catch{}let A=ar(re,M),Ce="since:"+new Date(de.from).toISOString().slice(0,10),$e=A.map(ne=>"subject:"+ne),w=[...$e,...(re.files||[]).slice(0,3).map(ne=>'path:"'+ne.replace(/["()]/g," ")+'"')],le=ne=>ne.map(ee=>"("+Ce+" "+ee+")").join(" OR ");if(u(e("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),w.length)try{let ne;for(let ee=0;ee<3;ee++){let he=await ke("list.query",{mode:"mail",limit:200,query:le(w),cursor:ne,includeNew:!0,loadOlder:!1},H.signal);X();for(let be of he.items)be.kind==="mail"&&me.push(be.summary);if(he.items.length<200||!he.nextCursor||ne===he.nextCursor)break;ne=he.nextCursor}}catch(ne){X(),P(e("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ve(ne,e))}try{let ne=n.thread?.source==="remote-thread"?{thread:n.thread,error:void 0}:await ke("thread.load",{id:re.id,fetchRemote:!0},H.signal);X(),Te(ne.thread?.flat.map(ee=>ee.summary)??[],"thread"),ne.error&&P(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ne.error)}catch(ne){X(),P(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ve(ne,e))}if($e.length)for(let ne of U){u(e("\u6B63\u5728\u68C0\u7D22 ","Searching ")+ne+"\u2026");try{let ee=0;for(let he=0;he<2;he++){let be=await ke("search.remote",{lists:[ne],query:le($e),limit:100,offset:ee},H.signal);if(X(),me.push(...be.items.map(Ke=>Ke.summary)),be.error){P(ne+" \xB7 "+be.error);break}if(be.nextOffset===void 0||be.nextOffset<=ee)break;he===1&&P(ne+" \xB7 "+e("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ee=be.nextOffset}}catch(ee){X(),P(ne+" \xB7 "+ve(ee,e))}}X();let ce=or(re,me,ge,S,Y,A);N(ce.length);for(let ne of ce.filter(ee=>!ee.mail.excerpt?.trim()).slice(0,4))try{let ee=await rt({id:ne.mail.id,fetch:!0},H.signal);if(X(),ee.mail){let he=ee.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(be=>!/^>|^Signed-off-by:|^-- $/.test(be)).join(" ").trim();ne.mail={...ne.mail,excerpt:he.slice(0,350)}}}catch{X()}let je=Math.min(19e3,Math.floor((t||24e3)*.24)),ue=0,fe=[],st=ne=>JSON.stringify({date:new Date(ne.mail.date).toISOString(),id:ne.mail.id,from:ne.mail.fromName,subject:ne.mail.subject,relation:ne.reason,excerpt:(ne.mail.excerpt||"").slice(0,350)});for(let ne of ce){let ee=st(ne).length+1;if(!(ee+ue>je)&&(fe.push(ne),ue+=ee,fe.length===16))break}if(fe.sort((ne,ee)=>ne.mail.date-ee.mail.date||ne.mail.id.localeCompare(ee.mail.id)),ae(fe),!fe.length){u(e("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(e("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await T({mailId:re.id,action:"custom",scope:"selection",language:a,selectionText:fe.map(st).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(de.from).toISOString()+" to "+new Date(Y).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},ne=>F(ee=>ee+ne)),u("")}catch($){H.signal.aborted||(g(ve($,e)),u(""))}finally{m.current===H&&(m.current=void 0,H.signal.aborted||p(!1))}}function G(){m.current?.abort(),m.current=void 0,p(!1),u(e("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Ie.jsxs)("section",{className:"kp-timeline",children:[(0,Ie.jsxs)("form",{className:"kp-tools",onSubmit:H=>{H.preventDefault(),J()},children:[(0,Ie.jsxs)("label",{children:[e("\u6700\u8FD1","Last")," ",(0,Ie.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":e("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:H=>d(H.target.value)})," ",e("\u5929","days")]}),(0,Ie.jsxs)("button",{type:"submit",disabled:s||!y,children:[(0,Ie.jsx)(Q,{name:"search"}),e("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,Ie.jsx)("button",{type:"button",onClick:G,children:e("\u505C\u6B62","Stop")})]}),(0,Ie.jsx)("small",{children:z||e("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Ie.jsx)("p",{role:"status",children:h}),k&&(0,Ie.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!x.length&&(0,Ie.jsxs)("details",{children:[(0,Ie.jsxs)(_e,{children:[e("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",x.length,")"]}),x.map((H,Y)=>(0,Ie.jsx)("p",{children:H},Y))]}),Z&&(0,Ie.jsx)("div",{onClick:H=>{let Y=H.target.closest("a");if(!Y)return;let de=Yt(Y.href);if(!de)return;let re=Ct(de.id),U=j.find(ge=>Ct(ge.mail.id)===re);U&&(H.preventDefault(),l(U.mail.id,U.mail.subject))},children:(0,Ie.jsx)(hn,{text:Z,citations:!0,citationTitle:()=>e("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!j.length&&(0,Ie.jsxs)("div",{className:"kp-related",children:[(0,Ie.jsxs)("h4",{children:[e("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",j.length," / ",I]}),j.map(({mail:H,reason:Y})=>(0,Ie.jsxs)("button",{onClick:()=>l(H.id,H.baseSubject),children:[(0,Ie.jsx)("time",{children:Nt(H.date,i)}),(0,Ie.jsx)("span",{children:H.baseSubject}),(0,Ie.jsx)("small",{children:e(lr[Y][0],lr[Y][1])})]},H.id))]})]})}var xe=require("react");var pi=/^\s+\S.*\|\s+(?:Bin\s+)?\d+(?:\.\d+)?(?:\s+[+-]+)?\s*$/,di=/^\s*\d+\s+files?\s+changed/,ui=/^\s*(?:create|delete) mode \d{6}\s+\S+/;function pr(n){return pi.test(n)||di.test(n)||ui.test(n)}function It(n){let r=n.bodyText.replace(/\r\n?/g,`
`),i=(n.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),t=[];for(let e=0;e<i.length;){if(!i[e].trim()||/^---\s*$/.test(i[e])){e++;continue}let l=i[e];if(/^--\s*$/.test(l)){t.push({kind:"signature",text:i.slice(e+1).join(`
`).trim()});break}let o="prose";/^>/.test(l)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?o="signature":pr(l)?o="code":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(o="code");let d=e++;for(;e<i.length&&i[e].trim();){let s=i[e];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&pr(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;e++}t.push({kind:o,text:i.slice(d,e).join(`
`)})}return t}var ot=require("react");var mi=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),fi=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),hi={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function Tn(n,r=!0){let a=n.trim().toLowerCase();return!!(a.startsWith("http://")||a.startsWith("https://")||r&&a.startsWith("mailto:"))}function dr(n,r){let a=0,i=0;if(!n)return{html:"",blockedImages:0,totalImages:0};let t;try{t=new DOMParser().parseFromString(n,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let e=document.implementation.createHTMLDocument("sanitized"),l=(d,s)=>{if(d.nodeType===Node.TEXT_NODE){s.appendChild(e.createTextNode(d.textContent??""));return}if(d.nodeType!==Node.ELEMENT_NODE)return;let p=d,h=p.tagName.toLowerCase();if(fi.has(h))return;if(h==="img"){i+=1;let g=p.getAttribute("src")??"",x=p.getAttribute("alt")??"",L=/^https?:\/\//i.test(g.trim());if(!r.allowRemoteImages||!Tn(g,!1)||!L){a+=1;let N=e.createElement("span");N.setAttribute("class","lr-img-blocked"),N.textContent=r.blockedLabel(x),s.appendChild(N);return}let I=e.createElement("img");I.setAttribute("src",g.trim()),I.setAttribute("alt",x.slice(0,200)),I.setAttribute("loading","lazy"),I.setAttribute("referrerpolicy","no-referrer"),s.appendChild(I);return}if(!mi.has(h)){for(let g of Array.from(p.childNodes))l(g,s);return}let u=e.createElement(h),k=hi[h];if(k!==void 0)for(let g of Array.from(p.attributes)){let x=g.name.toLowerCase();if(!x.startsWith("on")&&k.has(x)){if(x==="href"||x==="src"){h==="a"&&Tn(g.value,!0)&&u.setAttribute("href",g.value.trim()),h==="img"&&Tn(g.value,!1)&&u.setAttribute("src",g.value.trim());continue}if(x==="colspan"||x==="rowspan"||x==="span"||x==="start"){let L=Number(g.value);Number.isFinite(L)&&L>=1&&L<=100&&u.setAttribute(x,String(Math.floor(L)));continue}u.setAttribute(x,g.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let g of Array.from(p.childNodes))l(g,u);s.appendChild(u)},o=t.body;if(o!==null)for(let d of Array.from(o.childNodes))l(d,e.body);return{html:e.body?.innerHTML??"",blockedImages:a,totalImages:i}}var W=require("react/jsx-runtime");function sn(n){return n.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,a)=>{if(!/^https?:\/\//.test(r))return r;let i=r.replace(/[.,;]+$/,"");return(0,W.jsxs)("span",{children:[(0,W.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:i}),r.slice(i.length)]},a)})}function gi({text:n}){let r=new Map,a,i;return(0,W.jsx)("pre",{className:"kp-quoted-text",children:n.split(`
`).map((t,e)=>{let l=t.match(/^(?:> ?)+/)?.[0]||"",o=l.split(">").length-1,d=t.slice(l.length);for(let u of r.keys())u>o&&r.delete(u);a!==void 0&&o<a&&(a=void 0),/^--\s*$/.test(d)&&(a=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(d)&&(i=o),i!==void 0&&(o<i||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(d))&&(i=void 0);let s=d.trimStart().match(/^(`{3,}|~{3,})/)?.[1],p=r.get(o);p&&d.trim().startsWith(p)?r.delete(o):!p&&s&&r.set(o,s);let h=!!(p||s)||a!==void 0||i!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(d)||/[;{}]\s*$/.test(d);return(0,W.jsxs)(ot.Fragment,{children:[e>0&&`
`,l,h?(0,W.jsx)("span",{translate:"no",children:sn(d)}):d.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,W.jsx)("code",{children:u},k):(0,W.jsx)(ot.Fragment,{children:sn(u)},k))]},e)})})}function ur({mail:n,images:r,t:a,matches:i}){let t=(0,ot.useMemo)(()=>n.bodyFormat==="html"&&n.bodyHtml?dr(n.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>a("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[n,r,a]);return t?(0,W.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:t}}):(0,W.jsx)("div",{className:"kp-prose",children:It(n).map((e,l)=>{let o=sn(e.text);return e.kind==="quote"||e.kind==="signature"?(0,W.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,W.jsx)(_e,{children:e.kind==="quote"?a("\u5F15\u7528\u90AE\u4EF6","Quoted message"):a("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),e.kind==="quote"&&(0,W.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:i?.map((d,s)=>d.index===l&&(0,W.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,W.jsx)(Q,{name:"diff",size:13})," ",a("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",d.location.path,":",d.location.line]},s))}),e.kind==="quote"?(0,W.jsx)(gi,{text:e.text}):(0,W.jsx)("pre",{children:o})]},l):e.kind==="code"?(0,W.jsx)("pre",{"data-paragraph":l,children:o},l):e.kind==="list"?(0,W.jsx)("ul",{"data-paragraph":l,children:e.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((d,s)=>(0,W.jsx)("li",{children:sn(d.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},l):e.kind==="changelog"?(0,W.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:o},l):(0,W.jsx)("p",{"data-paragraph":l,children:sn(e.text.replace(/\n/g," "))},l)})})}function mr({mail:n,parts:r,select:a,showFile:i,t}){let[e,l]=(0,ot.useState)(!1),[o,d]=(0,ot.useState)(!1),[s,p]=(0,ot.useState)(),[h,u]=(0,ot.useState)(!1),[k,g]=(0,ot.useState)(""),x=r.findIndex(v=>v.id===n.id),L=n.patch.files,I=Math.max(1,...L.map(v=>v.additions+v.deletions));(0,ot.useEffect)(()=>{if(r.length<=1)return;let v=new AbortController;return u(!0),g(""),ke("series.review",{id:n.id},v.signal).then(m=>{v.signal.aborted||p(m)}).catch(m=>{v.signal.aborted||g(ve(m,t))}).finally(()=>{v.signal.aborted||u(!1)}),()=>v.abort()},[n.id,r.length,t]);async function N(){u(!0),g("");try{p(await ke("series.review",{id:n.id,fetch:!0}))}catch(v){g(ve(v,t))}finally{u(!1)}}let j=new Map((s?.parts??[]).map(v=>[v.id,v])),ae=r.filter(v=>!v.isCover),Z=ae.length>0?ae:r,F=v=>Z.filter(m=>(j.get(m.id)?.[v].length??0)>0).length,z=v=>{let m=j.get(v);return m===void 0?"":[m.reviewedBy.length>0?`Reviewed-by: ${m.reviewedBy.join(", ")}`:"",m.ackedBy.length>0?`Acked-by: ${m.ackedBy.join(", ")}`:"",m.testedBy.length>0?`Tested-by: ${m.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,W.jsxs)(W.Fragment,{children:[r.length>1&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(_e,{children:[(0,W.jsx)(Q,{name:"envelope"}),t("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,W.jsx)("small",{children:r.length})]}),(0,W.jsxs)("div",{className:"kp-series-nav",children:[t("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,x+1)," / ",r.length,(0,W.jsx)("span",{className:"kp-flex"}),[[-1,t("\u4E0A\u4E00\u5C01","Previous")],[1,t("\u4E0B\u4E00\u5C01","Next")]].map(([v,m])=>{let S=r[x+Number(v)];return(0,W.jsx)("button",{disabled:!S,onClick:()=>a(S),children:m},v)})]}),(0,W.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[t("\u5DF2\u8BC4\u5BA1","Reviewed")," ",F("reviewedBy"),"/",Z.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[t("\u5DF2\u786E\u8BA4","Acked")," ",F("ackedBy"),"/",Z.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[t("\u5DF2\u6D4B\u8BD5","Tested")," ",F("testedBy"),"/",Z.length]}),s.missing>0&&(0,W.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{N()},children:h?t("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):t(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,W.jsx)("span",{role:"alert",children:k})]}):h?(0,W.jsx)("span",{children:t("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,W.jsx)("span",{role:"alert",children:k}):null}),r.map((v,m)=>(0,W.jsx)(wt,{open:e||r.length<=5||m===0||Math.abs(m-Math.max(x,1))<=1,children:(0,W.jsxs)("button",{disabled:v.id===n.id,onClick:()=>a(v),children:[(0,W.jsx)("code",{children:v.isCover?"00":String(v.patchIndex??"\u2013").padStart(2,"0")}),(0,W.jsx)("span",{children:v.baseSubject}),j.get(v.id)&&(0,W.jsxs)("span",{className:"kp-review-tags",title:z(v.id),children:[(j.get(v.id)?.reviewedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"reviewed",children:["R",j.get(v.id).reviewedBy.length]}),(j.get(v.id)?.ackedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"acked",children:["A",j.get(v.id).ackedBy.length]}),(j.get(v.id)?.testedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"tested",children:["T",j.get(v.id).testedBy.length]})]}),(0,W.jsx)(Q,{name:"right",size:12})]})},v.id)),r.length>5&&(0,W.jsx)(en,{expanded:e,onClick:()=>l(!e),children:e?t("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):t("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),(0,W.jsx)(ki,{mail:n,t}),L.length>0&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(_e,{children:[(0,W.jsx)(Q,{name:"files"}),t("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,W.jsxs)("small",{children:[L.length," \xB7 +",n.patch.additions," \u2212",n.patch.deletions]})]}),L.map((v,m)=>(0,W.jsx)(wt,{open:o||m<5,children:(0,W.jsxs)("button",{onClick:()=>i(v.path),children:[(0,W.jsx)("span",{className:"kp-path",children:v.path}),(0,W.jsxs)("small",{className:"kp-plus",children:["+",v.additions]}),(0,W.jsxs)("small",{className:"kp-minus",children:["\u2212",v.deletions]}),(0,W.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,W.jsx)("i",{style:{width:100*v.additions/I+"%"}}),(0,W.jsx)("b",{style:{width:100*v.deletions/I+"%"}})]})]})},v.path)),L.length>5&&(0,W.jsx)(en,{expanded:o,onClick:()=>d(!o),children:o?t("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):t("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}function ki({mail:n,t:r}){let[a,i]=(0,ot.useState)(""),t=n.patch?.trailers??{},e=t["Base-commit"]??t["base-commit"]??[],l=t["Prerequisite-patch-id"]??t["prerequisite-patch-id"]??[],o=t["Change-Id"]??t["change-id"]??[],d=t.Fixes??[],s=t.Link??[];if(e.length+l.length+o.length+d.length+s.length===0)return null;async function p(u,k){await it(k)&&(i(u),window.setTimeout(()=>i(x=>x===u?"":x),1500))}let h=(u,k,g,x=!0)=>(0,W.jsxs)("div",{className:"kp-meta-row",children:[(0,W.jsx)("dt",{children:u}),(0,W.jsx)("dd",{className:x?"kp-meta-mono":void 0,children:g??k}),x&&(0,W.jsx)("button",{type:"button",className:"kp-btn kp-copy-inline",onClick:()=>{p(u+k,k)},children:a===u+k?r("\u5DF2\u590D\u5236","Copied"):r("\u590D\u5236","Copy")})]},u+k);return(0,W.jsxs)("details",{open:!0,className:"kp-attachment kp-patch-meta",children:[(0,W.jsxs)(_e,{children:[(0,W.jsx)(Q,{name:"patch"}),r("\u63D0\u4EA4\u57FA\u7EBF\u4E0E\u4F9D\u8D56","Base and dependencies")]}),(0,W.jsxs)("dl",{className:"kp-meta-list",children:[e.map(u=>h(r("\u57FA\u7EBF\u63D0\u4EA4","Base commit"),u,u.slice(0,16))),l.map((u,k)=>h(r("\u4F9D\u8D56\u8865\u4E01 ","Prerequisite ")+(k+1),u,u.length>20?u.slice(0,20)+"\u2026":u)),o.map(u=>h(r("\u53D8\u66F4\u6807\u8BC6","Change-Id"),u)),d.map((u,k)=>h(r("\u4FEE\u590D\u63D0\u4EA4","Fixes")+(d.length>1?" "+(k+1):""),u,u.slice(0,24))),s.map((u,k)=>(0,W.jsxs)("div",{className:"kp-meta-row",children:[(0,W.jsx)("dt",{children:r("\u94FE\u63A5","Link")}),(0,W.jsx)("dd",{children:(0,W.jsx)("a",{href:u,target:"_blank",rel:"noopener noreferrer",children:u})})]},"link"+k))]})]})}var Ee=require("react");var ln=class{diff(r,a,i={}){let t;typeof i=="function"?(t=i,i={}):"callback"in i&&(t=i.callback);let e=this.castInput(r,i),l=this.castInput(a,i),o=this.removeEmpty(this.tokenize(e,i)),d=this.removeEmpty(this.tokenize(l,i));return this.diffWithOptionsObj(o,d,i,t)}diffWithOptionsObj(r,a,i,t){var e;let l=N=>{if(N=this.postProcess(N,i),t){setTimeout(function(){t(N)},0);return}else return N},o=a.length,d=r.length,s=1,p=o+d;i.maxEditLength!=null&&(p=Math.min(p,i.maxEditLength));let h=(e=i.timeout)!==null&&e!==void 0?e:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],g=this.extractCommon(k[0],a,r,0,i);if(k[0].oldPos+1>=d&&g+1>=o)return l(this.buildValues(k[0].lastComponent,a,r));let x=-1/0,L=1/0,I=()=>{for(let N=Math.max(x,-s);N<=Math.min(L,s);N+=2){let j,ae=k[N-1],Z=k[N+1];ae&&(k[N-1]=void 0);let F=!1;if(Z){let v=Z.oldPos-N;F=Z&&0<=v&&v<o}let z=ae&&ae.oldPos+1<d;if(!F&&!z){k[N]=void 0;continue}if(!z||F&&ae.oldPos<Z.oldPos?j=this.addToPath(Z,!0,!1,0,i):j=this.addToPath(ae,!1,!0,1,i),g=this.extractCommon(j,a,r,N,i),j.oldPos+1>=d&&g+1>=o)return l(this.buildValues(j.lastComponent,a,r))||!0;k[N]=j,j.oldPos+1>=d&&(L=Math.min(L,N-1)),g+1>=o&&(x=Math.max(x,N+1))}s++};if(t)(function N(){setTimeout(function(){if(s>p||Date.now()>u)return t(void 0);I()||N()},0)})();else for(;s<=p&&Date.now()<=u;){let N=I();if(N)return N}}addToPath(r,a,i,t,e){let l=r.lastComponent;return l&&!e.oneChangePerToken&&l.added===a&&l.removed===i?{oldPos:r.oldPos+t,lastComponent:{count:l.count+1,added:a,removed:i,previousComponent:l.previousComponent}}:{oldPos:r.oldPos+t,lastComponent:{count:1,added:a,removed:i,previousComponent:l}}}extractCommon(r,a,i,t,e){let l=a.length,o=i.length,d=r.oldPos,s=d-t,p=0;for(;s+1<l&&d+1<o&&this.equals(i[d+1],a[s+1],e);)s++,d++,p++,e.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return p&&!e.oneChangePerToken&&(r.lastComponent={count:p,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=d,s}equals(r,a,i){return i.comparator?i.comparator(r,a):r===a||!!i.ignoreCase&&r.toLowerCase()===a.toLowerCase()}removeEmpty(r){let a=[];for(let i=0;i<r.length;i++)r[i]&&a.push(r[i]);return a}castInput(r,a){return r}tokenize(r,a){return Array.from(r)}join(r){return r.join("")}postProcess(r,a){return r}get useLongestToken(){return!1}buildValues(r,a,i){let t=[],e;for(;r;)t.push(r),e=r.previousComponent,delete r.previousComponent,r=e;t.reverse();let l=t.length,o=0,d=0,s=0;for(;o<l;o++){let p=t[o];if(p.removed)p.value=this.join(i.slice(s,s+p.count)),s+=p.count;else{if(!p.added&&this.useLongestToken){let h=a.slice(d,d+p.count);h=h.map(function(u,k){let g=i[s+k];return g.length>u.length?g:u}),p.value=this.join(h)}else p.value=this.join(a.slice(d,d+p.count));d+=p.count,p.added||(s+=p.count)}}return t}};var Rn=class extends ln{constructor(){super(...arguments),this.tokenize=bi}equals(r,a,i){return i.ignoreWhitespace?((!i.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!i.newlineIsToken||!a.includes(`
`))&&(a=a.trim())):i.ignoreNewlineAtEof&&!i.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),a.endsWith(`
`)&&(a=a.slice(0,-1))),super.equals(r,a,i)}},fr=new Rn;function Dn(n,r,a){return fr.diff(n,r,a)}function bi(n,r){r.stripTrailingCr&&(n=n.replace(/\r\n/g,`
`));let a=[],i=n.split(/(\n|\r\n)/);i[i.length-1]||i.pop();for(let t=0;t<i.length;t++){let e=i[t];t%2&&!r.newlineIsToken?a[a.length-1]+=e:a.push(e)}return a}function Pn(n){let r=n.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function hr(n){let r=[],a=1,i=1,t=[],e=[],l=()=>{let o=Math.max(t.length,e.length);for(let d=0;d<o;d+=1){let s={};t[d]&&(s.left=t[d]),e[d]&&(s.right=e[d]),r.push(s)}t=[],e=[]};for(let o of n)if(o.removed)for(let d of Pn(o.value))t.push({no:a++,text:d});else if(o.added)for(let d of Pn(o.value))e.push({no:i++,text:d});else{l();for(let d of Pn(o.value))r.push({left:{no:a++,text:d},right:{no:i++,text:d}})}return l(),r}function gr(n){let r=0,a=0;for(let i of n)i.right&&(!i.left||i.left.text!==i.right.text)&&(r+=1),i.left&&(!i.right||i.left.text!==i.right.text)&&(a+=1);return{added:r,removed:a}}function gn(n){return!!(n.left&&n.right&&n.left.text===n.right.text)}var O=require("react/jsx-runtime");async function kr(n,r,a){let i=await rt({id:n,fetch:!0},r);if(!i.mail)throw Error(i.error||a("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let t=i.summary.patchTotal||1,e=p=>new Map(p.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),l=e(i.seriesParts||[]);(t>1||i.summary.isCover)&&l.size<t&&(await ke("thread.load",{id:n,fetchRemote:!0},r),i=await rt({id:n,fetch:!1},r),l=e(i.seriesParts||[]));let o=t===1&&!i.summary.isCover?[n]:Array.from({length:t},(p,h)=>l.get(h+1)?.id),d=o.flatMap((p,h)=>p?[]:[h+1]);if(d.length)throw Error(a("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+d.join(", "));let s=new Map;for(let p of o){let h=p===n?i.mail:(await rt({id:p,fetch:!0},r)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(a("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+p);for(let u of h.patch.files){if(u.isBinary)throw Error(a("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(g=>["@@ -"+g.oldStart+","+g.oldLines+" +"+g.newStart+","+g.newLines+" @@ "+g.header,...g.lines.map(x=>x.type+x.text)])];s.set(u.path,(s.get(u.path)||"")+k.join(`
`)+`
`)}}return s}function In({line:n,sign:r,side:a}){return(0,O.jsxs)("div",{className:"kp-rev-line","data-side":n?a:"empty",children:[(0,O.jsx)("span",{className:"kp-rev-no",children:n?.no??""}),(0,O.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:n?r:""}),(0,O.jsx)("code",{children:n?.text??""})]})}function br({row:n}){let r=gn(n),a=n.left&&n.right&&!r?"old":"both",i=n.left&&n.right&&!r?"new":"both";return(0,O.jsxs)("div",{className:"kp-rev-row",children:[(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":n.left?a:"empty",children:[n.left&&(0,O.jsx)("span",{className:"kp-rev-no",children:n.left.no}),(0,O.jsx)("code",{children:n.left?.text??""})]}),(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":n.right?i:"empty",children:[n.right&&(0,O.jsx)("span",{className:"kp-rev-no",children:n.right.no}),(0,O.jsx)("code",{children:n.right?.text??""})]})]})}function vr({row:n}){if(gn(n))return(0,O.jsx)(In,{line:n.left,sign:" ",side:"both"});let a=[];return n.left&&a.push((0,O.jsx)(In,{line:n.left,sign:"-",side:"old"},"old")),n.right&&a.push((0,O.jsx)(In,{line:n.right,sign:"+",side:"new"},"new")),(0,O.jsx)(O.Fragment,{children:a})}function xr({compareFrom:n,mail:r,items:a,t:i,select:t,original:e,onSearchVersions:l}){let o=a.filter(P=>P.id!==r.id&&P.version!==r.patchVersion).sort((P,X)=>(X.version??0)-(P.version??0)),[d,s]=(0,Ee.useState)(n||o[0]?.id||""),[p,h]=(0,Ee.useState)(),[u,k]=(0,Ee.useState)(!1),[g,x]=(0,Ee.useState)(""),[L,I]=(0,Ee.useState)(""),[N,j]=(0,Ee.useState)(!1),[ae,Z]=(0,Ee.useState)(""),[F,z]=(0,Ee.useState)(""),[v,m]=(0,Ee.useState)("changes"),[S,y]=(0,Ee.useState)(()=>qe("rev-layout","unified")==="split"?"split":"unified"),J=(0,Ee.useRef)();(0,Ee.useEffect)(()=>()=>J.current?.abort(),[]),(0,Ee.useEffect)(()=>{o.length>0&&!o.some(P=>P.id===d)?s(o[0].id):o.length===0&&d!==""&&s("")},[o.map(P=>P.id).join(","),d]),(0,Ee.useEffect)(()=>{n&&o.some(P=>P.id===n)&&G()},[n]);async function G(){let P=new AbortController;J.current=P,k(!0),h(void 0),x("");try{let X=await kr(d,P.signal,i),T=await kr(r.id,P.signal,i);P.signal.aborted||(h([X,T]),I([...new Set([...X.keys(),...T.keys()])].find($=>X.get($)!==T.get($))||""))}catch(X){P.signal.aborted||x(ve(X,i))}finally{P.signal.aborted||k(!1)}}let H=(0,Ee.useMemo)(()=>p&&L?Dn(p[0].get(L)||"",p[1].get(L)||"",{timeout:350}):void 0,[p,L]),Y=(0,Ee.useMemo)(()=>H?hr(H):void 0,[H]),de=(0,Ee.useMemo)(()=>gr(Y??[]),[Y]),re=(0,Ee.useMemo)(()=>{if(!Y)return[];let P=[];for(let X of Y){let T=gn(X),$=P.at(-1);$&&$.same===T?$.rows.push(X):P.push({same:T,rows:[X]})}return P},[Y]),U=(0,Ee.useMemo)(()=>p?[...new Set([...p[0].keys(),...p[1].keys()])].filter(P=>p[0].get(P)!==p[1].get(P)):[],[p]),ge=It(r).filter(P=>P.kind==="changelog"),me=P=>p?p[0].has(P)?p[1].has(P)?"":i("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):i("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";async function Te(){if(l){j(!0),z(""),Z("");try{let P=await l();Z(P.errors.length>0?i(`\u68C0\u7D22\u5B8C\u6210\uFF1A\u547D\u4E2D ${P.hits} \u5C01\uFF0C\u90E8\u5206\u5F52\u6863\u5931\u8D25\uFF08${P.errors.join("; ")}\uFF09`,`Search finished: ${P.hits} hits, some archives failed (${P.errors.join("; ")})`):i(`\u5DF2\u5728 ${P.lists.length} \u4E2A\u5F52\u6863\u4E2D\u68C0\u7D22\uFF0C\u547D\u4E2D ${P.hits} \u5C01\u3002`,`Searched ${P.lists.length} archive(s), ${P.hits} hit(s).`))}catch(P){z(ve(P,i))}finally{j(!1)}}}return(0,O.jsxs)("section",{className:"kp-document",children:[(0,O.jsxs)("div",{className:"kp-section-head",children:[(0,O.jsx)("h3",{children:i("\u7248\u672C\u8BB0\u5F55","Revision history")}),(0,O.jsx)("span",{className:"kp-flex"}),l&&(0,O.jsx)("button",{type:"button",className:"kp-btn",disabled:N,onClick:()=>{Te()},children:N?i("\u6B63\u5728\u68C0\u7D22\u2026","Searching\u2026"):i("\u68C0\u7D22\u5176\u4ED6\u7248\u672C","Find other revisions")})]}),(ae||F)&&(0,O.jsx)("p",{className:F?"kp-notice":"kp-muted",role:F?"alert":"status",children:F||ae}),ge.length>0?(0,O.jsxs)("div",{className:"kp-rev-note",children:[(0,O.jsx)("strong",{children:i("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),ge.map((P,X)=>(0,O.jsx)("pre",{children:P.text},X)),(0,O.jsx)("button",{onClick:e,children:i("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,O.jsx)("p",{className:"kp-muted",children:i("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,O.jsx)("div",{className:"kp-related",children:a.map(P=>(0,O.jsxs)("button",{disabled:P.id===r.id,"aria-current":P.id===r.id,onClick:()=>t(P.id,P.subject,P),children:[(0,O.jsxs)("code",{children:["v",P.version??"?"]}),(0,O.jsx)("span",{children:P.subject}),P.id===r.id&&(0,O.jsx)("small",{children:i("\u5F53\u524D","Current")})]},P.id))}),o.length===0&&(0,O.jsx)("p",{className:"kp-muted",children:i("\u672C\u5730\u5C1A\u672A\u5173\u8054\u5230\u5176\u4ED6\u7248\u672C\uFF0C\u53EF\u70B9\u51FB\u201C\u68C0\u7D22\u5176\u4ED6\u7248\u672C\u201D\u6309\u4F5C\u8005\u4E0E\u6807\u9898\u4ECE\u5F52\u6863\u8865\u5145\u67E5\u627E\u3002","No other revisions are linked locally yet. Use \u201CFind other revisions\u201D to search archives by author and title.")}),o.length?(0,O.jsxs)("div",{className:"kp-rev-compare",children:[(0,O.jsxs)("div",{className:"kp-tools",children:[(0,O.jsx)("select",{"aria-label":i("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:u,value:d,onChange:P=>{h(void 0),x(""),s(P.target.value)},children:o.map(P=>(0,O.jsxs)("option",{value:P.id,children:["v",P.version," \u2192 v",r.patchVersion??"?"]},P.id))}),(0,O.jsx)("button",{className:"kp-primary",disabled:u,onClick:G,children:u?i("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):i("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),p&&L&&(0,O.jsxs)("div",{className:"kp-rev-summary",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("b",{children:U.length})," ",i("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,O.jsxs)("span",{className:"kp-plus",children:["+",de.added]}),(0,O.jsxs)("span",{className:"kp-minus",children:["-",de.removed]}),(0,O.jsx)("span",{className:"kp-flex"}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":S==="unified","data-tooltip":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{y("unified"),Se("rev-layout","unified")},children:(0,O.jsx)(Q,{name:"unified",size:14})}),(0,O.jsx)("button",{type:"button","aria-pressed":S==="split","data-tooltip":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{y("split"),Se("rev-layout","split")},children:(0,O.jsx)(Q,{name:"split",size:14})})]}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":v==="changes",onClick:()=>m("changes"),children:i("\u4EC5\u53D8\u5316","Changes")}),(0,O.jsx)("button",{type:"button","aria-pressed":v==="full",onClick:()=>m("full"),children:i("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,O.jsx)("p",{children:i("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),g&&(0,O.jsx)("p",{role:"alert",className:"kp-notice",children:g}),p&&(L?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"kp-rev-files",children:[(0,O.jsxs)("span",{children:[i("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",U.length]}),U.map(P=>{let X=me(P);return(0,O.jsxs)("button",{type:"button","aria-pressed":L===P,onClick:()=>I(P),children:[P,X&&(0,O.jsx)("small",{children:X})]},P)})]}),Y?(0,O.jsx)("div",{className:"kp-rev-table-scroll",children:(0,O.jsxs)("div",{className:"kp-rev-table","data-layout":S,children:[S==="split"&&(0,O.jsxs)("div",{className:"kp-rev-head",children:[(0,O.jsx)("span",{children:i("\u4FEE\u6539\u524D","Before")}),(0,O.jsx)("span",{children:i("\u4FEE\u6539\u540E","After")})]}),re.map((P,X)=>v==="changes"&&P.same&&P.rows.length>5?(0,O.jsxs)("details",{className:"kp-rev-skip",children:[(0,O.jsx)("summary",{children:i(`\u5C55\u5F00 ${P.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${P.rows.length} unchanged lines`)}),P.rows.map(($,M)=>(0,O.jsx)("div",{children:S==="split"?(0,O.jsx)(br,{row:$}):(0,O.jsx)(vr,{row:$})},M))]},X):(0,O.jsx)("div",{children:P.rows.map(($,M)=>(0,O.jsx)("div",{children:S==="split"?(0,O.jsx)(br,{row:$}):(0,O.jsx)(vr,{row:$})},M))},X))]})}):(0,O.jsx)("p",{children:i("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,O.jsx)("p",{children:i("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var et=require("react");function En(n){return Math.min(3600,Math.max(600,Math.floor((n||24e3)*.22)))}async function*kn(n,r,{language:a,budget:i,t},e){let l=En(i),o=!1;for(let d=0;d<n.length&&!e.aborted;){let s=[],p=0;for(let x=d;x<n.length;x++){let L="[[P"+(s.length+1)+`]]
`+n[x];if(s.length&&(o||p+L.length+2>l))break;s.push(L),p+=L.length+2}let h="",u="";if(await _t({mailId:r,action:"translate",scope:"selection",language:a,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:x=>{h+=x},onError:x=>{u=x.message||t("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},e),e.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],g=k.map(x=>x[2].trim());if(k.length!==s.length||k.some((x,L)=>Number(x[1])!==L+1)||g.some(x=>!x)){if(s.length>1){o=!0;continue}let x=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!x)throw Error(t("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));g=[x]}yield{offset:d,values:g},d+=g.length}}var Et=require("react");function yr(n){return n.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function wr(n,r){let a=[],i,t,e=[];function l(){let o=e;if(e=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let d;for(let s of r)if(!(i&&i!==s.path&&i!==s.oldPath&&i!==s.newPath)){for(let p of s.hunks)if(!(t!==void 0&&p.newStart!==t))for(let h=0;h+o.length<=p.lines.length;h++){if(!o.every((g,x)=>{let L=p.lines[h+x];return g===L.type+L.text||!/^[+-]/.test(g)&&g===L.text}))continue;if(d)return;let u=p.lines[h+Math.max(0,o.findIndex(g=>/^[+-]/.test(g)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(d={path:s.path,line:k,side:u.type==="-"?"old":"new"})}}d&&a.push(d)}for(let o of n.split(`
`)){let d=/^> ?(.*)$/.exec(o)?.[1];if(d===void 0||d.startsWith(">")||!d.trim()){l();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(d),p=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(d);s||p||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(d)?(l(),s&&(i=s[1],t=void 0),p&&(t=Number(p[1])),d.startsWith("+++ b/")&&(i=d.slice(6))):/^[ +\-\t]|[();{}]|->/.test(d)?e.push(d):l()}return l(),a}function Cr(n,r){let a=(0,Et.useMemo)(()=>{let l=[];for(let[o,d]of It(n).entries())if(d.kind==="quote")for(let s of d.text.split(`
`)){let p=s.match(/^(?:> ?)+/)?.[0]??"",h=p.split(">").length-1,u=l.at(-1),k="> "+s.slice(p.length);u?.index===o&&u.depth===h?u.lines.push(k):l.push({index:o,depth:h,lines:[k]})}return l.map(({index:o,depth:d,lines:s})=>({index:o,depth:d,text:s.join(`
`)})).filter(o=>yr(o.text))},[n]),i=(0,Et.useRef)(new Map),[t,e]=(0,Et.useState)();return(0,Et.useEffect)(()=>{if(!r||!a.length||t?.source===n)return;let l=new AbortController;async function o(){let d=[],s=new Set([n.id.toLowerCase()]),p=n,h=Math.max(...a.map(u=>u.depth));for(let u=1;u<=h;u++){let k=p.inReplyTo||p.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let g=k.toLowerCase();s.add(g);let x=i.current.get(g)??(await rt({id:k,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!x||x.id.toLowerCase()!==g)break;if(i.current.set(g,x),x.isPatch&&!x.patch.truncated)for(let L of a.filter(I=>I.depth===u))for(let I of wr(L.text,x.patch.files))d.push({index:L.index,location:I,mail:x});p=x}l.signal.aborted||e({source:n,matches:d})}return o().catch(()=>{}),()=>l.abort()},[n,a,r,t]),t?.source===n?t.matches:vi}var vi=[];var He=require("react/jsx-runtime");function xi(n,r,a){r.replaceChildren(...Array.from(n.childNodes,e=>e.cloneNode(!0)));let i=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),t=[];for(;i.nextNode();){let e=i.currentNode,l=e.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||e.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<l.length;){let d=Math.min(o+a-24,l.length);if(d<l.length){let s=l.lastIndexOf(" ",d);s>o+a/3&&(d=s+1)}l.slice(o,d).trim()&&t.push({node:e,original:l,start:o,end:d}),o=d}}return{passages:t,cursor:0}}function Lr({mail:n,language:r,budget:a,visible:i,images:t,t:e,inspect:l},o){let d=(0,et.useRef)(null),s=(0,et.useRef)(null),p=(0,et.useRef)(),[h,u]=(0,et.useState)(0),[k,g]=(0,et.useState)(""),[x,L]=(0,et.useState)(0),I=En(a);(0,et.useLayoutEffect)(()=>{p.current=void 0,u(0),g("")},[n,r,t,I]),(0,et.useLayoutEffect)(()=>{if(o&&!p.current&&d.current&&s.current&&(p.current=xi(d.current,s.current,I),u(p.current.passages.length)),!p.current)return;let F=(o?d:s).current?.querySelectorAll("details"),z=(o?s:d).current?.querySelectorAll("details");F?.forEach((v,m)=>{z?.[m]&&(z[m].open=v.open)})},[n,t,r,I,o]),(0,et.useEffect)(()=>{if(!o||!i||!p.current)return;let F=p.current,z=new AbortController;async function v(){let m=F.passages.slice(F.cursor).map(S=>S.original.slice(S.start,S.end));for await(let{values:S}of kn(m,n.id,{language:r,budget:a,t:e},z.signal)){if(z.signal.aborted)return;let y=new Set;S.forEach((J,G)=>{let H=F.passages[F.cursor+G],Y=H.original.slice(H.start,H.end);H.translation=Y.replace(/^(\s*)[\s\S]*?(\s*)$/,(de,re,U)=>re+J+U),y.add(H.node)});for(let J of y){let G=F.passages.filter(re=>re.node===J),H=0,Y="",de=G[0].original;for(let re of G)Y+=de.slice(H,re.start)+(re.translation??de.slice(re.start,re.end)),H=re.end;J.data=Y+de.slice(H)}F.cursor+=S.length,u(F.passages.length-F.cursor)}}return v().catch(m=>{z.signal.aborted||g(ve(m,e))}),()=>z.abort()},[o,i,n,t,r,a,x,e]);let N=Cr(n,i);(0,et.useLayoutEffect)(()=>{if(!(!o||!s.current||!d.current))for(let F of s.current.querySelectorAll(".kp-review-slot")){let z=d.current.querySelector(`[data-slot="${F.dataset.slot}"]`);z&&F.replaceChildren(...Array.from(z.childNodes,v=>v.cloneNode(!0)))}},[N,o,n,t,r,I]);function j(F){let z=F.target.closest("button[data-review-index]"),v=z&&N[Number(z.dataset.reviewIndex)];z&&v&&l({mail:v.mail,location:v.location,origin:z})}let ae=o&&!k&&h>0;return{content:(0,He.jsxs)(He.Fragment,{children:[o&&k&&(0,He.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,He.jsx)("button",{onClick:()=>{g(""),L(F=>F+1)},children:e("\u91CD\u8BD5","Retry")})]}),(0,He.jsx)("div",{ref:d,hidden:o,onClick:j,children:(0,He.jsx)(ur,{mail:n,images:t,t:e,matches:N})}),(0,He.jsx)("div",{ref:s,hidden:!o,onClick:j})]}),running:ae,readText:()=>(o?s:d).current?.innerText||""}}function Nr(n){let{content:r,running:a}=Lr(n,n.translated);return(0,He.jsxs)(He.Fragment,{children:[a&&(0,He.jsx)("small",{role:"status",children:n.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function Sr(n){let{mail:r,t:a,notify:i}=n,[t,e]=(0,et.useState)(!1),{content:l,running:o,readText:d}=Lr(n,t);return(0,He.jsxs)("article",{className:"kp-letter-card",children:[(0,He.jsxs)("header",{className:"kp-section-head",children:[(0,He.jsx)("h3",{children:r.isCover?a("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?a("\u8865\u4E01\u8BF4\u660E","Patch description"):a("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,He.jsx)("span",{className:"kp-flex"}),o&&(0,He.jsx)("small",{role:"status",children:a("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,He.jsxs)("button",{className:"kp-btn","aria-pressed":t,onClick:()=>e(!t),children:[(0,He.jsx)(Q,{name:"translate",size:14}),t?a("\u663E\u793A\u539F\u6587","Show original"):a("\u7FFB\u8BD1","Translate")]}),(0,He.jsx)(Ne,{icon:"copy",label:a("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>i(await it(d())?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Qe=require("react");var ye=require("react/jsx-runtime");function yi({id:n,...r}){let{t:a}=r,[i,t]=(0,Qe.useState)(),[e,l]=(0,Qe.useState)(""),[o,d]=(0,Qe.useState)(0);return(0,Qe.useEffect)(()=>{let s=new AbortController;return l(""),rt({id:n,fetch:!0},s.signal).then(p=>{s.signal.aborted||(t(p),l(p.error||""))}).catch(p=>{s.signal.aborted||l(ve(p,a))}),()=>s.abort()},[n,o]),i?.mail?(0,ye.jsx)(Nr,{mail:i.mail,images:!1,...r}):e?(0,ye.jsxs)("p",{role:"alert",children:[e,(0,ye.jsx)("button",{onClick:()=>d(s=>s+1),children:a("\u91CD\u8BD5","Retry")})]}):(0,ye.jsx)("small",{children:a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function Mr({thread:n,id:r,locale:a,language:i,budget:t,visible:e,inspect:l,t:o,busy:d,error:s,load:p,open:h}){let[u,k]=(0,Qe.useState)(!1),[g,x]=(0,Qe.useState)(()=>new Map),[L,I]=(0,Qe.useState)(""),[N,j]=(0,Qe.useState)(new Set),[ae,Z]=(0,Qe.useState)(),F=(0,Qe.useRef)(new Map),z=(0,Qe.useMemo)(()=>{let m=n?.flat??[],S=new Map(m.map(G=>[G.id,G])),y=new Map,J=new Set;return m.map(G=>{let H=G.parentId?S.get(G.parentId):void 0;H&&(N.has(H.id)||J.has(H.id))&&J.add(G.id);let Y=H?(y.get(H.id)??0)+1:0;return y.set(G.id,Y),{node:G,parent:H,level:Y,visible:!J.has(G.id)}})},[n,N]),v=(0,Qe.useMemo)(()=>{let m=z.filter(({node:S,visible:y})=>y&&S.id!==ae).map(({node:S})=>S.excerpt||S.summary.baseSubject).filter(S=>S&&!g.has(S));return[...new Set(m)]},[z,ae,g]);return(0,Qe.useEffect)(()=>{if(!e||!u||L||!v.length)return;let m=new AbortController;async function S(){for await(let{values:y}of kn(v,r,{language:i,budget:t,t:o},m.signal)){if(m.signal.aborted)return;x(J=>{let G=new Map(J);return y.forEach((H,Y)=>G.set(v[Y],H)),G});return}}return S().catch(y=>{m.signal.aborted||I(ve(y,o))}),()=>m.abort()},[e,u,v,r,i,t,o,L]),(0,ye.jsxs)("section",{className:"kp-discussion",children:[(0,ye.jsxs)("header",{className:"kp-section-head",children:[(0,ye.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,ye.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(n?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(n?.count??0)+" messages including original")})]}),(0,ye.jsx)("span",{className:"kp-flex"}),u&&v.length>0&&!L&&(0,ye.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ye.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!z.length,onClick:()=>{I(""),k(!u)},children:[(0,ye.jsx)(Q,{name:"translate",size:14}),u?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),n?.source!=="remote-thread"&&(0,ye.jsxs)("button",{className:"kp-btn",onClick:p,disabled:d,children:[(0,ye.jsx)(Q,{name:"download",size:13}),d?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&L&&(0,ye.jsxs)("p",{className:"kp-notice",role:"alert",children:[L," ",(0,ye.jsx)("button",{onClick:()=>I(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,ye.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!z.length&&(0,ye.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),z.map(({node:m,parent:S,level:y,visible:J})=>{let G=m.excerpt||m.summary.baseSubject,H=ae===m.id,Y=S&&(S.summary.fromName||S.summary.fromEmail),de=m.summary.fromName||m.summary.fromEmail;return(0,ye.jsx)(wt,{open:J,children:(0,ye.jsxs)("article",{ref:re=>{re?F.current.set(m.id,re):F.current.delete(m.id)},tabIndex:-1,className:"kp-thread-card","data-current":m.id===r,style:{marginInlineStart:Math.min(y,4)*10},children:[(0,ye.jsxs)("header",{children:[(0,ye.jsx)("strong",{children:de}),(0,ye.jsx)("time",{children:Nt(m.summary.date,a)}),(0,ye.jsx)("span",{className:"kp-flex"}),m.children.length>0&&(0,ye.jsx)(Ne,{icon:"right",expanded:!N.has(m.id),count:m.children.length,label:N.has(m.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>j(re=>{let U=new Set(re);return U.has(m.id)?U.delete(m.id):U.add(m.id),U})}),(0,ye.jsx)(Ne,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(m.id)})]}),(0,ye.jsxs)("div",{className:"kp-reply-actions",children:[S&&(0,ye.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+Y,onClick:()=>{let re=F.current.get(S.id);re?.focus({preventScroll:!0}),re?.scrollIntoView({block:"nearest"})},children:[(0,ye.jsx)(Q,{name:"reply",size:12}),(0,ye.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),Y]})]}),(0,ye.jsx)(en,{expanded:H,onClick:()=>Z(H?void 0:m.id),children:H?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!H&&G&&(0,ye.jsx)("button",{className:"kp-reply-preview",onClick:re=>{re.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),Z(m.id)},children:u&&g.get(G)||G}),(0,ye.jsx)(wt,{open:H,children:(0,ye.jsx)(yi,{inspect:l,id:m.id,t:o,language:i,budget:t,translated:u,visible:e&&J&&H})})]})},m.id)})]})}var kt=require("react");var ut=require("react");var tt=require("react/jsx-runtime");function Tr({choices:n,current:r,busy:a,showSuggestions:i=!0,t,send:e}){let[l,o]=(0,ut.useState)(""),[d,s]=(0,ut.useState)(!1),[p,h]=(0,ut.useState)(-1),u=JSON.stringify([r.scope,r.filePath]),[k,g]=(0,ut.useState)(),x=k?.context===u?k.task:r,L=(0,ut.useRef)(null),I=(0,ut.useRef)(null),N=(0,ut.useId)(),j=l.toLowerCase().trim(),ae=[...n].sort((y,J)=>+(J.scope===r.scope)-+(y.scope===r.scope)),Z=i?ae.filter(y=>y.label.toLowerCase().includes(j)):[],F=i?ae.slice(0,3):[],z=i&&d&&Z.length>0,v=z&&p>=0&&p<Z.length?p:-1;function m(y){g({task:y,context:u}),o(y.label),h(-1),L.current?.focus(),s(!1)}function S(){s(!1),h(-1)}return(0,ut.useLayoutEffect)(()=>{if(v<0||!I.current)return;let y=I.current.children[v];y.offsetTop<I.current.scrollTop?I.current.scrollTop=y.offsetTop:y.offsetTop+y.offsetHeight>I.current.scrollTop+I.current.clientHeight&&(I.current.scrollTop=y.offsetTop+y.offsetHeight-I.current.clientHeight)},[v]),(0,tt.jsxs)(tt.Fragment,{children:[(0,tt.jsxs)("p",{className:"kp-question-scope",children:[t("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,tt.jsx)("strong",{children:x.filePath||x.source})]}),F.length>0&&(0,tt.jsxs)("div",{className:"kp-quick-asks","aria-label":t("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,tt.jsx)("span",{children:t("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),F.map((y,J)=>(0,tt.jsx)("button",{type:"button",disabled:a,onClick:()=>m(y),children:y.label},y.scope+"-"+y.label+"-"+J))]}),(0,tt.jsxs)("form",{className:"kp-question",onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||S()},onSubmit:y=>{y.preventDefault();let J=l.trim();!J||a||(S(),e(x,J),o(""),g(void 0))},children:[z&&(0,tt.jsx)("div",{id:N,ref:I,role:"listbox","aria-label":t("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:Z.map((y,J)=>(0,tt.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:N+"-"+J,"aria-selected":v===J,onMouseDown:G=>G.preventDefault(),onClick:()=>m(y),children:y.label},y.scope+"-"+y.label+"-"+J))}),(0,tt.jsx)("input",{ref:L,role:"combobox","aria-label":t("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":z,"aria-controls":z?N:void 0,"aria-activedescendant":v>=0?N+"-"+v:void 0,autoComplete:"off",value:l,maxLength:900,placeholder:t("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>s(!0),onClick:()=>s(!0),onChange:y=>{o(y.target.value),y.target.value.trim()||g(void 0),s(!0),h(-1)},onKeyDown:y=>{if(y.nativeEvent.isComposing){y.key==="Enter"&&y.preventDefault();return}y.key==="Escape"&&d?(y.preventDefault(),y.stopPropagation(),S()):(y.key==="ArrowDown"||y.key==="ArrowUp")&&Z.length?(y.preventDefault(),s(!0),h(v<0?y.key==="ArrowDown"?0:Z.length-1:(v+(y.key==="ArrowDown"?1:-1)+Z.length)%Z.length)):y.key==="Enter"&&v>=0&&(y.preventDefault(),m(Z[v]))}}),(0,tt.jsx)(Ne,{icon:"send",type:"submit",label:t("\u53D1\u9001\u95EE\u9898","Send question"),disabled:a||!l.trim()})]})]})}var we=require("react/jsx-runtime");function Rr({id:n,initial:r,timeline:a,choices:i,current:t,evidence:e,showSuggestions:l=!0,viewSource:o,language:d,t:s,close:p,notify:h}){let[u,k]=(0,kt.useState)(!1),[g,x]=(0,kt.useState)([]),L=(0,kt.useRef)(),I=(0,kt.useRef)(null),N=(0,kt.useRef)(!0),j=g.at(-1),ae=j?.answer.length??0,Z=g.length>0,F=j?.status==="busy";function z(){L.current?.abort(),x(m=>m.map((S,y)=>y===m.length-1&&S.status==="busy"?{...S,status:"stopped"}:S))}function v(m,S,y){L.current?.abort();let J=new AbortController;L.current=J;let H=g.filter(U=>U.status==="done"&&U.task.scope===m.scope&&U.task.filePath===m.filePath).slice(-2).map(U=>JSON.stringify([U.question||U.task.label,U.answer.slice(0,410)])).join(`
`),Y=y?{...y.request,force:!0}:{mailId:n,action:S?"custom":m.action,scope:m.scope,filePath:m.filePath,language:d,question:[S,m.citationHint,H&&S?"Earlier exchanges, context only: "+H:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},de={task:m,request:Y,sources:y?.sources??(m.scope==="thread"||m.scope==="series"?e:e.filter(U=>U.id===n)),question:S??y?.question,answer:"",model:"",cached:!1,status:"busy"};N.current=!0,x(U=>[...y?U.slice(0,-1):U,de]);function re(U){J.signal.aborted||x(ge=>ge.map((me,Te)=>Te===ge.length-1?U(me):me))}_t(Y,{onMeta:U=>{U&&typeof U=="object"&&re(ge=>({...ge,model:"model"in U?String(U.model):"",cached:"cached"in U&&U.cached===!0}))},onDelta:U=>re(ge=>({...ge,answer:ge.answer+U})),onDone:()=>re(U=>({...U,status:"done"})),onError:U=>re(ge=>({...ge,status:"failed",error:Cn(U.code,U.message||s("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),s)}))},J.signal).catch(U=>re(ge=>({...ge,status:"failed",error:ve(U,s)})))}return(0,kt.useEffect)(()=>(v(r),()=>L.current?.abort()),[]),(0,kt.useEffect)(()=>{if(!Z)return;let m=I.current?.closest(".kp-companion");if(!m)return;let S=()=>{N.current=m.scrollHeight-m.scrollTop-m.clientHeight<80};return m.addEventListener("scroll",S,{passive:!0}),()=>m.removeEventListener("scroll",S)},[Z]),(0,kt.useEffect)(()=>{(g.length>1||j?.status==="busy")&&N.current&&I.current?.scrollIntoView({block:"nearest"})},[g.length,ae,j?.status]),(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("header",{className:"kp-section-head",children:[(0,we.jsxs)("h3",{children:[(0,we.jsx)(Q,{name:r.action==="translate"?"translate":"sparkles"}),r.action==="translate"?s("\u90AE\u4EF6\u8BD1\u6587","Translation"):s("AI \u89E3\u8BFB","AI reader")]}),(0,we.jsx)("span",{className:"kp-flex"}),p&&(0,we.jsx)(Ne,{icon:"close",label:s("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:p})]}),(0,we.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":s("AI \u5DE5\u5177","AI tools"),children:[(0,we.jsxs)("button",{"aria-pressed":!u,onClick:()=>k(!1),children:[(0,we.jsx)(Q,{name:"post",size:13})," ",s("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,we.jsxs)("button",{"aria-pressed":u,onClick:()=>k(!0),children:[(0,we.jsx)(Q,{name:"versions",size:13})," ",s("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,we.jsx)("div",{hidden:!u,children:a}),(0,we.jsxs)("div",{hidden:u,children:[g.map((m,S)=>{let y=(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("p",{className:"kp-answer-source",children:[m.task.source," ",m.cached&&s(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),m.answer&&(0,we.jsx)("div",{onClick:G=>{let H=G.target.closest("a");if(!H)return;let Y=Yt(H.href);if(!Y)return;let de=Ct(Y.id),re=m.sources.find(U=>Ct(U.id)===de)??e.find(U=>Ct(U.id)===de);re&&(G.preventDefault(),o(re.id,Y.anchor?.kind==="L"?m.task.filePath:void 0,Y.anchor?.value))},children:(0,we.jsx)(hn,{text:m.answer,citations:!0,citationTitle:G=>{if(G.anchor?.kind==="P")return s(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${G.anchor.value}`,`Jump to paragraph P${G.anchor.value}`);if(G.anchor?.kind==="L")return s(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${G.anchor.value} \u884C`,`Jump to file line ${G.anchor.value}`);let H=Ct(G.id),Y=m.sources.find(de=>Ct(de.id)===H)??e.find(de=>Ct(de.id)===H);return Y?s(`\u6253\u5F00\u6765\u6E90\uFF1A${Y.title}`,`Open source: ${Y.title}`):s("\u6253\u5F00\u6765\u6E90","Open source")}})}),m.status==="busy"&&(0,we.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,we.jsx)("span",{className:"kp-spinner"}),m.answer?s("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):s("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,we.jsx)(Ne,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:s("\u505C\u6B62","Stop"),onClick:z})]}),(m.status==="failed"||m.status==="stopped")&&(0,we.jsxs)("p",{className:"kp-notice",role:"status",children:[m.error||s("\u5DF2\u505C\u6B62","Stopped")," ",S===g.length-1&&(0,we.jsx)(Ne,{icon:"refresh",label:s("\u91CD\u8BD5","Retry"),onClick:()=>v(m.task,void 0,m)})]}),m.status==="done"&&(0,we.jsxs)("div",{className:"kp-answer-meta",children:[(0,we.jsx)("button",{className:"kp-text",onClick:()=>o(n,m.task.filePath,void 0,m.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:m.task.filePath?s("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):s("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,we.jsx)("small",{children:m.model}),(0,we.jsx)(Ne,{icon:"copy",label:s("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>h(await it(m.answer)?s("\u5DF2\u590D\u5236","Copied"):s("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),J=m.question||m.task.label;return S===g.length-1?(0,we.jsxs)("article",{ref:I,children:[(0,we.jsx)("h4",{children:J}),y]},S):(0,we.jsxs)("details",{className:"kp-prior",children:[(0,we.jsx)(_e,{children:J}),y]},S)}),i&&(0,we.jsx)(Tr,{choices:i,current:t,busy:!!F,showSuggestions:l,t:s,send:v})]})]})}var Re=require("react");var te=require("react/jsx-runtime");function wi(n){let r=[],a=[],i=[];function t(){for(let e=0;e<Math.max(a.length,i.length);e++)r.push({left:a[e],right:i[e]});a=[],i=[]}for(let e of n)e.type==="-"?(i.length&&t(),a.push(e)):e.type==="+"?i.push(e):(t(),r.push({left:e,right:e}));return t(),r}function bn(n,r=1e3){let a=Math.max(140,Math.min(360,r-220));return Math.min(a,Math.max(140,n))}function Ci(n){let r=0;for(let a of n)r+=a==="	"?4:1;return r}function Li(n){return Math.abs(n-50)<=3.5?50:n}function Ni({lines:n,wrap:r,split:a,tableWidth:i,onSplit:t,onEnsureWrap:e,t:l,onCopyLine:o}){let d=(0,Re.useMemo)(()=>wi(n),[n]),s=(0,Re.useRef)(),p=r?void 0:{width:`calc(${i}ch)`,minWidth:"100%"};return(0,te.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,te.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:p,children:[(0,te.jsxs)("colgroup",{children:[(0,te.jsx)("col",{style:r?{width:`${a}%`}:{width:"50%"}}),(0,te.jsx)("col",{style:r?{width:`${100-a}%`}:{width:"50%"}})]}),(0,te.jsx)("thead",{children:(0,te.jsxs)("tr",{children:[(0,te.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,te.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,te.jsx)("tbody",{children:d.map(({left:h,right:u},k)=>(0,te.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((g,x)=>(0,te.jsx)("td",{"data-change":g?.type,children:(0,te.jsxs)("div",{className:"kp-paired-line",children:[g?(0,te.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(g),children:x===0?g.oldNo:g.newNo}):(0,te.jsx)("span",{}),(0,te.jsxs)("code",{children:[g?.type==="-"?"\u2212 ":g?.type==="+"?"+ ":"",g?.text]})]})},x))},k))})]}),(0,te.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(a),style:{left:`${r?a:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),r||e(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(s.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=s.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;t(Math.min(80,Math.max(20,Li(k))))},onPointerUp:h=>{s.current?.id===h.pointerId&&(s.current=void 0)},onDoubleClick:()=>t(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=a-u;else if(h.key==="ArrowRight")k=a+u;else return;h.preventDefault(),r||e(),t(Math.min(80,Math.max(20,k)))}})]})}function An({mail:n,path:r,selectPath:a,lineJump:i,mode:t,setMode:e,notify:l,t:o}){let d=n.patch.files,s=t==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[p,h]=(0,Re.useState)(d.length>1&&!i),[u,k]=(0,Re.useState)(()=>qe("diff-wrap",!1)),[g,x]=(0,Re.useState)(()=>{let T=Number(qe("diff-split",50));return Number.isFinite(T)?Math.min(80,Math.max(20,T)):50}),L=(0,Re.useRef)(qe("diff-scroll/"+n.id,{})),I=(0,Re.useRef)(null),N=(0,Re.useRef)(null),[j,ae]=(0,Re.useState)(()=>{let T=Number(qe("diff-tree-width",220));return bn(Number.isFinite(T)?T:220)}),[Z,F]=(0,Re.useState)(!1),z=(0,Re.useRef)(),v=(0,Re.useMemo)(()=>{let T=new Map;for(let $ of d){let M=$.path.lastIndexOf("/"),A=M<0?"./":$.path.slice(0,M+1),Ce=T.get(A);Ce?Ce.push($):T.set(A,[$])}return[...T]},[d]),m=d.find(T=>T.path===r)||d[0],S=(0,Re.useMemo)(()=>{if(!m)return 50;let T=16;for(let $ of m.hunks)for(let M of $.lines)T=Math.max(T,Ci((M.type===" "?"+":M.type)+" "+M.text));return(T+9)*2},[m]),[y,J]=(0,Re.useState)(700),[G,H]=(0,Re.useState)(0),Y=(0,Re.useRef)(null),de=(0,Re.useRef)(!1);(0,Re.useLayoutEffect)(()=>{Y.current&&m&&(Y.current.scrollLeft=0,Y.current.scrollTop=L.current[m.path]||0)},[m?.path]);function re(T){if(!m||T<0||T>=m.hunks.length)return;let $=m.hunks.slice(0,T+1).reduce((M,A)=>M+A.lines.length,0);J(M=>Math.max(M,$)),de.current=!0,H(T)}(0,Re.useEffect)(()=>{if(de.current){de.current=!1;let T=Y.current?.querySelector('[data-hunk="'+G+'"]');T&&(T.open=!0,T.scrollIntoView({block:"start"}))}},[G,y]),(0,Re.useEffect)(()=>{J(700),H(0)},[m?.path]);let U=T=>{let $=Math.min(80,Math.max(20,T));x($),Se("diff-split",$)},ge=T=>{let $=bn(Math.round(T),I.current?.clientWidth??1e3);ae($),Se("diff-tree-width",$)};if((0,Re.useEffect)(()=>{if(!i||m?.path!==i.path)return;let T=m.hunks.findIndex(M=>M.lines.some(A=>(i.side==="old"?A.oldNo:A.newNo)===i.line));if(T<0)return;re(T),I.current&&I.current.clientWidth<=620&&h(!1);let $=requestAnimationFrame(()=>{let M=i.side||"new",A=Y.current?.querySelector(`[data-${M}-line="${i.line}"]`);if(A){let Ce=A.closest("details");Ce&&(Ce.open=!0),A.tabIndex=-1,A.focus({preventScroll:!0}),(A.querySelector(`td:nth-child(${M==="old"?1:2}) .kp-paired-line > span`)||A).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame($)},[i,m?.path,t]),!m)return(0,te.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let me=async T=>{T&&l(await it(T)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Te=T=>{let $=T?.newNo??T?.oldNo;$!==void 0&&me(`${m.path}:${$}`)},P=y,X=m.hunks.reduce((T,$)=>T+$.lines.length,0);return(0,te.jsxs)("section",{className:"kp-changes",children:[(0,te.jsxs)("div",{className:"kp-change-toolbar",children:[(0,te.jsxs)("button",{ref:N,"aria-expanded":p,onClick:()=>h(!p),children:[(0,te.jsx)(Q,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,te.jsx)("small",{children:d.length})]}),m.hunks.length>1&&(0,te.jsxs)(te.Fragment,{children:[(0,te.jsx)("button",{disabled:!G,onClick:()=>re(G-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,te.jsxs)("small",{children:[G+1,"/",m.hunks.length]}),(0,te.jsx)("button",{disabled:G===m.hunks.length-1,onClick:()=>re(G+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,te.jsx)("span",{className:"kp-flex"}),t==="split"&&(0,te.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{Se("diff-wrap",!u),k(!u)},children:[(0,te.jsx)(Q,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,te.jsx)("button",{"aria-label":s,"data-tooltip":s,onClick:()=>e(t==="split"?"unified":"split"),children:(0,te.jsx)(Q,{name:t==="split"?"split":"unified"})}),(0,te.jsx)("button",{"data-tooltip":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{me(m.path)},children:(0,te.jsx)(Q,{name:"copy"})}),(0,te.jsx)("button",{"data-tooltip":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Kt(Ht(n,"patch"),n.patch.diffText||n.bodyText,"text/x-patch"),children:(0,te.jsx)(Q,{name:"download"})})]}),(0,te.jsxs)("div",{className:"kp-diff-workspace",ref:I,"data-tree-dragging":Z||void 0,style:{"--kp-file-tree-width":j+"px"},children:[(0,te.jsx)("nav",{hidden:!p,ref:T=>{T&&(T.inert=!p)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:v.map(([T,$])=>(0,te.jsxs)("details",{open:!0,children:[(0,te.jsx)(_e,{children:T}),$.map(M=>(0,te.jsxs)("button",{"aria-current":M.path===m.path,onClick:()=>{a(M.path),I.current&&I.current.clientWidth<=620&&(h(!1),N.current?.focus({preventScroll:!0}))},children:[(0,te.jsx)(Q,{name:"files",size:12}),M.path.split("/").pop()]},M.path))]},T))}),(0,te.jsx)("div",{className:"kp-tree-divider",hidden:!p,role:"separator",tabIndex:p?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:o("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":j,onPointerDown:T=>{!T.isPrimary||T.button!==0||(T.preventDefault(),T.currentTarget.setPointerCapture(T.pointerId),z.current={id:T.pointerId,startX:T.clientX,startWidth:j,workspaceWidth:I.current?.clientWidth??1e3,collapseArmed:!1},F(!0))},onPointerMove:T=>{let $=z.current;if(!$||$.id!==T.pointerId)return;let M=$.startWidth+T.clientX-$.startX;if($.collapseArmed=M<92,$.collapseArmed){ge(140);return}ge(bn(M,$.workspaceWidth))},onPointerUp:T=>{let $=z.current;$?.id===T.pointerId&&(z.current=void 0,F(!1),$.collapseArmed&&(h(!1),requestAnimationFrame(()=>N.current?.focus({preventScroll:!0}))))},onLostPointerCapture:()=>{z.current=void 0,F(!1)},onDoubleClick:()=>ge(220),onKeyDown:T=>{let $=T.shiftKey?32:12,M=Math.max(140,Math.min(360,(I.current?.clientWidth??1e3)-220)),A;if(T.key==="Home")A=140;else if(T.key==="End")A=M;else if(T.key==="ArrowLeft")A=j-$;else if(T.key==="ArrowRight")A=j+$;else return;T.preventDefault(),ge(bn(A,I.current?.clientWidth??1e3))}}),(0,te.jsxs)("div",{className:"kp-file-sheet","data-pan":t==="split"&&!u,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:Y,onScroll:T=>{!T.currentTarget.clientHeight||L.current[m.path]===T.currentTarget.scrollTop||(L.current[m.path]=T.currentTarget.scrollTop,Se("diff-scroll/"+n.id,L.current))},children:[(0,te.jsxs)("div",{className:"kp-file-meta",children:[(0,te.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[m.status]}),(0,te.jsxs)("code",{children:[m.oldPath!==m.newPath&&m.status==="renamed"?m.oldPath+" \u2192 ":"",m.path]}),(0,te.jsxs)("span",{className:"kp-plus",children:["+",m.additions]}),(0,te.jsxs)("span",{className:"kp-minus",children:["\u2212",m.deletions]})]}),!m.hunks.length&&(0,te.jsx)("p",{children:m.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),m.hunks.map((T,$)=>{if(P<=0)return null;let M=T.lines.slice(0,P);return P-=M.length,(0,te.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":$,children:[(0,te.jsxs)(_e,{children:["@@ \u2212",T.oldStart,",",T.oldLines," +",T.newStart,",",T.newLines," @@ ",T.header]}),(0,te.jsx)("div",{className:"kp-code-scroll",children:t==="split"?(0,te.jsx)(Ni,{lines:M,wrap:u,split:g,tableWidth:S,onSplit:U,onEnsureWrap:()=>{k(!0),Se("diff-wrap",!0)},t:o,onCopyLine:Te}):(0,te.jsx)("table",{children:(0,te.jsx)("tbody",{children:M.map((A,Ce)=>(0,te.jsxs)("tr",{"data-old-line":A.oldNo,"data-new-line":A.newNo,children:[(0,te.jsx)("th",{children:A.oldNo!==void 0&&(0,te.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{me(`${m.path}:${A.oldNo}`)},children:A.oldNo})}),(0,te.jsx)("th",{children:A.newNo!==void 0&&(0,te.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{me(`${m.path}:${A.newNo}`)},children:A.newNo})}),(0,te.jsxs)("td",{"data-change":A.type,children:[A.type," ",A.text]})]},Ce))})})})]},m.path+"/"+$)}),y<X&&(0,te.jsx)("button",{className:"kp-btn",onClick:()=>J(T=>T+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),n.patch.truncated&&(0,te.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}function Zt(n){let r=n.trim();return r===""||r.length>500||r.startsWith("-")||/[\s<>"'\\\u0000-\u001f\u007f]/.test(r)?!1:r.includes("@")}function vn(n){return`'${n.replace(/'/g,"'\\''")}'`}function xn(n,r){return`b4 ${n} ${vn(r.trim())}`}function Dr(n,r){return[`b4 am --no-cover -n ver1 ${vn(n.trim())}`,`b4 am --no-cover -n ver2 ${vn(r.trim())}`,"b4 diff -m ver1.mbx ver2.mbx"].join(`
`)}function Pr(n){return/^[0-9a-f]{7,40}$/i.test(n.trim())}function cn(n){let a=/\b[0-9a-f]{7,40}\b/i.exec(n.trim())?.[0]??"";return Pr(a)?a.toLowerCase():void 0}function zn(n,r=!1){return`git am${r?" --3way":""} ${vn(n)}`}function jn(n){if(!Pr(n))throw new Error("Invalid commit hash");return`git show --stat ${n.trim().toLowerCase()}`}var bt=require("react");var V=require("react/jsx-runtime");function Ir({id:n,parts:r,revisions:a,patchVersion:i,trailers:t={},t:e,notify:l,close:o}){let[d,s]=(0,bt.useState)(),[p,h]=(0,bt.useState)(()=>qe("b4-dir","")),[u,k]=(0,bt.useState)(!1),[g,x]=(0,bt.useState)(),[L,I]=(0,bt.useState)(),[N,j]=(0,bt.useState)(""),[ae,Z]=(0,bt.useState)(!1),[F,z]=(0,bt.useState)(),[v,m]=(0,bt.useState)(!1),[S,y]=(0,bt.useState)(),J=r.find(M=>M.isCover),G=r.length>1?J?.id??r[0]?.id??n:n,H=Ht({id:n,baseSubject:r[0]?.baseSubject??n,patchVersion:void 0,patchIndex:void 0},"mbox"),Y=M=>t[M]??t[M.toLowerCase()]??Object.entries(t).find(([A])=>A.toLowerCase()===M.toLowerCase())?.[1]??[],de=Y("base-commit").find(M=>cn(M)!==void 0),re=Y("fixes").map(M=>cn(M)).find(M=>M!==void 0),U=[{key:"mbox",label:"b4 mbox",description:e("\u4E0B\u8F7D\u5B8C\u6574\u8BA8\u8BBA\u4E32 mbox","Download the full thread as mbox"),text:Zt(n)?xn("mbox",n):"",target:n},{key:"am",label:"b4 am",description:e("\u51C6\u5907\u53EF git am \u7684\u8865\u4E01 mbox","Prepare a patch mbox for git am"),text:Zt(G)?xn("am",G):"",target:G},{key:"shazam",label:"b4 shazam",description:e("\u83B7\u53D6\u8865\u4E01\u7CFB\u5217\u5E76\u5E94\u7528\u5230\u5F53\u524D Git \u6811","Fetch and apply the series to the current Git tree"),text:Zt(G)?xn("shazam",G):"",target:G},{key:"git-am",label:"git am",description:e("\u5E94\u7528\u5BFC\u51FA\u7684\u7CFB\u5217 mbox","Apply the exported series mbox"),text:zn(H),target:H},{key:"git-am-3way",label:"git am --3way",description:e("\u4E09\u65B9\u5408\u5E76\u65B9\u5F0F\u5E94\u7528\u5BFC\u51FA\u7684 mbox","Apply the exported mbox with three-way merge"),text:zn(H,!0),target:H}];if(de!==void 0){let M=cn(de);M!==void 0&&U.push({key:"git-base",label:"git show base-commit",description:e("\u67E5\u770B\u8865\u4E01\u57FA\u7EBF\u63D0\u4EA4","Show the base commit of this patch"),text:jn(M),target:M})}re!==void 0&&U.push({key:"git-fixes",label:"git show Fixes",description:e("\u67E5\u770B\u4FEE\u590D\u63D0\u4EA4","Show the fixed commit"),text:jn(re),target:re});let ge=a.filter(M=>Zt(M.id)).sort((M,A)=>(M.version??1)-(A.version??1)||M.date-A.date);if(ge.length>=2){let M=ge[ge.length-2],A=ge[ge.length-1];U.push({key:"diff",label:"b4 diff",description:e(`\u6BD4\u8F83 v${M.version??"?"} \u4E0E v${A.version??"?"}`,`Compare v${M.version??"?"} with v${A.version??"?"}`),text:Dr(M.id,A.id),target:A.id})}async function me(M){let A=await it(M);l(A?e("\u5DF2\u590D\u5236\u547D\u4EE4","Command copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}async function Te(M){s(M);try{let A=await ke("export.mbox",{id:n,scope:M});Kt(Ht({id:n,baseSubject:r[0]?.baseSubject??n,patchVersion:void 0,patchIndex:void 0},"mbox"),A.content,"application/mbox"),l(A.missing>0?e(`\u5DF2\u5BFC\u51FA ${A.count} \u5C01\uFF0C${A.missing} \u5C01\u7F3A\u5C11\u539F\u59CB\u90AE\u4EF6`,`Exported ${A.count}, ${A.missing} missing source`):e(`\u5DF2\u5BFC\u51FA ${A.count} \u5C01\u90AE\u4EF6`,`Exported ${A.count} messages`))}catch(A){l(e("\u5BFC\u51FA\u5931\u8D25\uFF1A","Export failed: ")+(A instanceof Error?A.message:String(A)))}finally{s(void 0)}}async function P(M){j("");let A=p.trim();if(A===""){j(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}if(Se("b4-dir",A),M==="mbox"){await X(M,!1);return}k(!0);try{if(!(await ke("b4.run",{dir:A,id:n,command:M,previewOnly:!0})).clean){j(e("\u8BE5 Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u540E\u518D\u8FD0\u884C\u3002","This Git work tree has uncommitted changes. Commit or stash them first."));return}x({command:M})}catch(Ce){j(ve(Ce,e))}finally{k(!1)}}async function X(M,A){let Ce=p.trim();Se("b4-dir",Ce),j(""),k(!0),x(void 0);try{let $e=await ke("b4.run",{dir:Ce,id:G,command:M,confirm:A});I($e)}catch($e){j(ve($e,e))}finally{k(!1)}}async function T(){let M=p.trim();if(M===""){j(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}Se("b4-dir",M),j(""),m(!0);try{let A=await ke("series.check",{id:n,dir:M});y(A)}catch(A){j(ve(A,e))}finally{m(!1)}}async function $(){let M=p.trim();if(M===""){j(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}Se("b4-dir",M),j(""),Z(!0);try{let A=de===void 0?void 0:cn(de),Ce=await ke("git.info",{dir:M,...A===void 0?{}:{baseCommit:A}});z(Ce)}catch(A){j(ve(A,e))}finally{Z(!1)}}return(0,V.jsx)(Ft,{title:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),closeLabel:e("\u5173\u95ED","Close"),close:o,children:(0,V.jsxs)("section",{className:"kp-dev-tools",children:[(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsx)("div",{className:"kp-dev-command-head",children:(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5728\u672C\u673A\u8FD0\u884C b4","Run b4 locally")}),(0,V.jsx)("small",{children:e("\u53EA\u5141\u8BB8 mbox / am / shazam\uFF0C\u4F7F\u7528\u53C2\u6570\u6570\u7EC4\u8C03\u7528\uFF0C\u4E0D\u7ECF shell","Whitelisted mbox / am / shazam, spawned without a shell")})]})}),(0,V.jsx)("input",{className:"kp-dev-dir",value:p,placeholder:e("\u672C\u5730\u5185\u6838\u4ED3\u5E93\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 /home/me/linux","/absolute/path/to/linux"),"aria-label":e("\u672C\u5730\u76EE\u5F55\u8DEF\u5F84","Local directory path"),onChange:M=>h(M.target.value)}),(0,V.jsx)("div",{className:"kp-dev-export-actions",children:["mbox","am","shazam"].map(M=>(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:u||!p.trim()||!Zt(G),onClick:()=>{P(M)},children:u?e("\u8FD0\u884C\u4E2D\u2026","Running\u2026"):`b4 ${M}`},M))}),g&&(0,V.jsxs)("div",{className:"kp-dev-confirm",role:"alert",children:[(0,V.jsx)("p",{children:g.command==="am"?e("b4 am \u4F1A\u5728\u8BE5\u76EE\u5F55\u5199\u5165\u63D0\u53D6\u51FA\u7684\u8865\u4E01\u6587\u4EF6\u3002","b4 am writes extracted patch files into this directory."):e("b4 shazam \u4F1A\u76F4\u63A5\u628A\u8865\u4E01\u7CFB\u5217\u5E94\u7528\u5230\u5F53\u524D Git \u5206\u652F\u3002","b4 shazam applies the series directly to the current Git branch.")}),(0,V.jsx)("code",{children:p.trim()}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",onClick:()=>x(void 0),children:e("\u53D6\u6D88","Cancel")}),(0,V.jsx)("button",{type:"button",className:"kp-btn kp-primary",onClick:()=>{X(g.command,!0)},children:e("\u786E\u8BA4\u8FD0\u884C","Confirm and run")})]})]}),N&&(0,V.jsx)("p",{className:"kp-notice",role:"alert",children:N}),L&&(0,V.jsxs)("div",{className:"kp-dev-output",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsx)("code",{children:L.command}),(0,V.jsx)("small",{children:L.code===0?e("\u6210\u529F","Success"):e("\u9000\u51FA\u7801 ","Exit code ")+String(L.code)})]}),(L.stdout||L.stderr)&&(0,V.jsx)("pre",{className:"kp-dev-code",children:L.stdout+(L.stderr?`
`+L.stderr:"")})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u68C0\u67E5\u80FD\u5426\u5E72\u51C0\u5E94\u7528","Check whether it applies")}),(0,V.jsx)("small",{children:e("\u4F7F\u7528\u4E34\u65F6 Git \u7D22\u5F15\u9010\u5C01\u68C0\u67E5\uFF0C\u4E0D\u4F1A\u6539\u52A8\u5DE5\u4F5C\u533A\u548C\u6682\u5B58\u533A","Checks patches against a temporary Git index; leaves your tree untouched")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:v||!p.trim(),onClick:()=>{T()},children:v?e("\u68C0\u67E5\u4E2D\u2026","Checking\u2026"):e("\u68C0\u67E5\u5E94\u7528","Check")})]}),S&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsx)("p",{children:S.clean?e(`\u53EF\u5728 HEAD ${S.head} \u4E0A\u5E72\u51C0\u5E94\u7528 ${S.applied}/${S.total} \u4E2A\u8865\u4E01\u3002`,`All ${S.applied}/${S.total} patches apply cleanly onto ${S.head}.`):e(`\u524D ${S.applied}/${S.total} \u4E2A\u8865\u4E01\u53EF\u5E94\u7528\uFF0C\u5728\u201C${S.failed?.subject??""}\u201D\u5931\u8D25\u3002`,`${S.applied}/${S.total} applied, failed at "${S.failed?.subject??""}".`)}),S.baseCommit&&(0,V.jsx)("small",{children:S.baseCommit.present?e("\u57FA\u7EBF\u63D0\u4EA4\u5DF2\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is present: ")+S.baseCommit.sha.slice(0,12):e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is missing: ")+S.baseCommit.sha.slice(0,12)}),S.warnings.includes("dirty-worktree")&&(0,V.jsx)("small",{children:e("\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u4F5C\u6811\u6709\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u4F46\u68C0\u67E5\u4F7F\u7528\u4E34\u65F6\u7D22\u5F15\uFF0C\u4E0D\u53D7\u5F71\u54CD\u3002","Note: your work tree has uncommitted changes; the check uses a temporary index.")}),S.failed?.error&&(0,V.jsx)("pre",{className:"kp-dev-code",children:S.failed.error})]})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u4ED3\u5E93\u4FE1\u606F\uFF08\u53EA\u8BFB\uFF09","Repository info (read-only)")}),(0,V.jsx)("small",{children:e("\u67E5\u770B\u5F53\u524D\u5206\u652F\u3001HEAD\u3001\u5DE5\u4F5C\u6811\u72B6\u6001\u548C\u6700\u8FD1\u63D0\u4EA4","Inspect branch, HEAD, work tree state and recent commits")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:ae||!p.trim(),onClick:()=>{$()},children:ae?e("\u8BFB\u53D6\u4E2D\u2026","Reading\u2026"):e("\u8BFB\u53D6\u4FE1\u606F","Read info")})]}),F&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsxs)("p",{children:[e("\u5206\u652F\uFF1A","Branch: "),(0,V.jsx)("code",{children:F.branch})," \xB7 HEAD ",(0,V.jsx)("code",{children:F.head})," \xB7 ",F.dirty?e("\u5DE5\u4F5C\u6811\u6709\u6539\u52A8","Work tree has changes"):e("\u5DE5\u4F5C\u6811\u5E72\u51C0","Work tree is clean")]}),F.dirty&&F.status&&(0,V.jsx)("pre",{className:"kp-dev-code",children:F.status}),F.recent&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("small",{children:e("\u6700\u8FD1\u63D0\u4EA4","Recent commits")}),(0,V.jsx)("pre",{className:"kp-dev-code",children:F.recent})]}),F.baseCommit&&(F.baseCommit.present?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\uFF1A","Base commit: "),(0,V.jsx)("code",{children:F.baseCommit.sha.slice(0,12)})]}),F.baseCommit.summary&&(0,V.jsx)("pre",{className:"kp-dev-code",children:F.baseCommit.summary})]}):(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\uFF1A","Base commit is missing locally: "),(0,V.jsx)("code",{children:F.baseCommit.sha.slice(0,12)})]}))]})]})]}),(0,V.jsx)("div",{className:"kp-dev-export",children:(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5BFC\u51FA mbox","Export mbox")}),(0,V.jsx)("small",{children:e("\u79BB\u7EBF\u4FDD\u5B58\u8BA8\u8BBA\u4E32\u548C\u8865\u4E01\u7CFB\u5217\uFF0C\u53EF\u76F4\u63A5\u7528\u4E8E git am \u6216\u90AE\u4EF6\u5BA2\u6237\u7AEF","Save threads and series for git am or mail clients")})]}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!d,onClick:()=>{Te("thread")},children:d==="thread"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8BA8\u8BBA\u4E32","Thread")}),r.length>1&&(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!d,onClick:()=>{Te("series")},children:d==="series"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8865\u4E01\u7CFB\u5217","Series")})]})]})}),(0,V.jsxs)("div",{className:"kp-dev-head",children:[(0,V.jsx)("strong",{children:e("b4 \u547D\u4EE4","b4 commands")}),(0,V.jsx)("small",{children:r.length>1?e("\u4F7F\u7528\u7CFB\u5217 cover letter \u4F5C\u4E3A\u76EE\u6807","Using the series cover letter"):i?`v${i}`:""})]}),U.map(M=>(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:M.label}),(0,V.jsx)("small",{children:M.description})]}),(0,V.jsxs)("button",{type:"button",className:"kp-btn",disabled:M.text==="",onClick:()=>{me(M.text)},children:[(0,V.jsx)(Q,{name:"copy",size:13}),e("\u590D\u5236","Copy")]})]}),M.text?(0,V.jsx)("pre",{className:"kp-dev-code",children:M.text}):(0,V.jsx)("p",{className:"kp-muted",children:e("\u5F53\u524D\u90AE\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 Message-ID","No valid Message-ID")})]},M.key)),(0,V.jsx)("p",{className:"kp-muted",children:e("\u547D\u4EE4\u9700\u8981\u5728\u672C\u673A\u5DF2\u5B89\u88C5 b4 \u540E\u8FD0\u884C\uFF0C\u590D\u5236\u540E\u53EF\u5728\u7EC8\u7AEF\u4E2D\u6267\u884C\u3002","These commands require b4 on your machine. Copy and run them in a terminal.")})]})})}var D=require("react/jsx-runtime"),Fn=new Map;function Si({id:n,filename:r,t:a,notify:i}){let[t,e]=(0,xe.useState)(),[l,o]=(0,xe.useState)("");(0,xe.useEffect)(()=>{let s=new AbortController;return ke("raw.get",{id:n},s.signal).then(p=>{s.signal.aborted||e(p)}).catch(p=>{s.signal.aborted||o(ve(p,a))}),()=>s.abort()},[n]);async function d(s){i(await it(s)?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,D.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":a("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,D.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":a("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,D.jsxs)("button",{"aria-label":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>d(n),children:[(0,D.jsx)(Q,{name:"hash",size:14}),(0,D.jsx)("span",{children:a("\u590D\u5236 ID","Copy ID")})]}),(0,D.jsxs)("button",{"aria-label":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>d("https://lore.kernel.org/all/"+encodeURIComponent(n)+"/"),children:[(0,D.jsx)(Q,{name:"link",size:14}),(0,D.jsx)("span",{children:a("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,D.jsxs)("button",{"aria-label":a("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!t?.available,onClick:()=>t&&d(t.raw),children:[(0,D.jsx)(Q,{name:"copy",size:14}),(0,D.jsx)("span",{children:a("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,D.jsxs)("button",{"aria-label":a("\u5BFC\u51FA .eml","Export .eml"),disabled:!t?.available,onClick:()=>t&&Kt(r,t.raw,"message/rfc822"),children:[(0,D.jsx)(Q,{name:"download",size:14}),(0,D.jsx)("span",{children:a("\u5BFC\u51FA .eml","Export .eml")})]})]}),t?.available?(0,D.jsx)("pre",{className:"kp-raw",children:t.raw}):(0,D.jsx)("p",{children:l||(t?a("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Mi({label:n}){return(0,D.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":n,children:[(0,D.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,D.jsx)("span",{className:"kp-sr-only",children:n})]})}function Er({compareFrom:n,openLetter:r,id:a,row:i,box:t,t:e,locale:l,select:o,selectPart:d,notify:s,active:p,onReady:h,aiOpen:u,closeAi:k,overlay:g,divider:x,parent:L,back:I}){let[N,j]=(0,xe.useState)(),[ae,Z]=(0,xe.useState)(""),[F,z]=(0,xe.useState)(0),[v]=(0,xe.useState)(()=>qe("position/"+a,{})),[m,S]=(0,xe.useState)(n?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(v.tab||"")?v.tab:"letter"),[y,J]=(0,xe.useState)(v.file),[G,H]=(0,xe.useState)(!1),Y=(0,xe.useId)(),de=(0,xe.useRef)(v.positions||{}),re=m==="files"?m+"/"+(y||""):m,U=t.diffMode,ge=C=>{t.setDiffMode(C),Qt({diffMode:C})},[me,Te]=(0,xe.useState)(m==="thread"),[P,X]=(0,xe.useState)(m==="files"),[T,$]=(0,xe.useState)(m==="letter"),[M,A]=(0,xe.useState)(!1),[Ce,$e]=(0,xe.useState)(""),[w,le]=(0,xe.useState)(!1);(0,xe.useEffect)(()=>{u&&N?.mail&&le(!0)},[u,N?.mail]),(0,xe.useEffect)(()=>{p&&h(N?.mail?a:void 0)},[p,h,a,N?.mail]);let ce=(0,xe.useRef)(),je=(0,xe.useRef)(null),ue=(0,xe.useRef)(),fe=(0,xe.useRef)();function st(C){C instanceof HTMLDetailsElement&&(C.open=!0);let K=C.parentElement;for(;K;)K instanceof HTMLDetailsElement&&(K.open=!0),K=K.parentElement;C.tabIndex=-1,C.focus({preventScroll:!0}),C.scrollIntoView({block:"center"}),C.classList.remove("kp-citation-target"),C.offsetWidth,C.classList.add("kp-citation-target"),clearTimeout(ue.current),ue.current=setTimeout(()=>C.classList.remove("kp-citation-target"),1600)}function ne(C,K,oe=0){let ze=je.current,Le=null;if(C!==void 0?Le=Array.from(ze?.querySelectorAll('[data-paragraph="'+(C-1)+'"]')??[]).find(Xe=>!Xe.closest("[hidden]"))??null:K&&(Le=Array.from(ze?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(Xe=>!Xe.closest("[hidden]")&&Xe.textContent?.includes(K))??null),!Le&&(C!==void 0||K)&&oe<12){fe.current!==void 0&&cancelAnimationFrame(fe.current),fe.current=requestAnimationFrame(()=>ne(C,K,oe+1));return}Le&&st(Le)}(0,xe.useEffect)(()=>{let C=new AbortController;return Z(""),rt({id:a,fetch:!0},C.signal).then(K=>{C.signal.aborted||(j(K),Z(K.error||""))}).catch(K=>{C.signal.aborted||Z(ve(K,e))}),()=>C.abort()},[a,F]),(0,xe.useEffect)(()=>()=>ce.current?.abort(),[]),(0,xe.useEffect)(()=>()=>{fe.current!==void 0&&cancelAnimationFrame(fe.current),clearTimeout(ue.current)},[]),(0,xe.useEffect)(()=>{if(!p||!N?.mail)return;let C=a.toLowerCase(),K=Fn.get(C);K&&(Fn.delete(C),S("letter"),ne(K.line,K.quote))},[p,N?.mail,a]),(0,xe.useLayoutEffect)(()=>{if(!N)return;m==="thread"&&Te(!0),m==="files"&&X(!0),m==="letter"&&$(!0);let C=je.current;C&&(C.scrollTop=de.current[re]||0),Se("position/"+a,{tab:m,file:y,positions:de.current})},[m,re,N,y,a,me,P,T]);let ee=N?.summary,he=N?.mail,be=t.settings.aiLanguage==="auto"?l:t.settings.aiLanguage,Ke=ee?.baseSubject||(i.id===a?i.title:""),St=!!t.flags.favorite[a.toLowerCase()],Be=!!t.flags.read?.[a.toLowerCase()],nt=t.flags.watch?.[a.toLowerCase()]!==void 0,Ge=N?.thread,Fe=he?.patch.files||[],Mt=N?.revisions?.items||[],ct=N?.seriesParts||[],qt={letter:"envelope",raw:"document",thread:"chat",files:"diff",versions:"versions"},Lt=[["letter",e("\u6B63\u6587","Letter")]];Lt.push(["thread",e("\u8BA8\u8BBA","Discussion"),Math.max(0,(Ge?.count??1)-1)]),(Fe.length||!N)&&Lt.push(["files",e("\u4EE3\u7801\u5DEE\u5F02","Diff"),Fe.length]),(Mt.length>1||(ee?.patchVersion??i.version??0)>1)&&Lt.push(["versions",e("\u7248\u672C","Versions"),Mt.length]),Lt.push(["raw",e("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let Oe={action:"plain",scope:"mail",label:e("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:e("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+Ke,citationHint:he&&he.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#P<number>). Passage anchors: "+It(he).slice(0,8).map((C,K)=>"P"+(K+1)+"="+C.text.slice(0,75)).join(" | "):void 0},$t={action:"explain",scope:"series",label:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+ct.length,source:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+ct.length},pt={action:"thread-summary",scope:"thread",label:e("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:e("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Ge?.count??0)},Ve={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#L<number>).",scope:"file",filePath:y||Fe[0]?.path,label:e("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:y||Fe[0]?.path||""},dt={mail:Oe,...he?.isPatch?{patch:Oe}:{discuss:Oe},...ct.length>1?{series:$t}:{},...(Ge?.count??0)>1?{thread:pt}:{},...m==="files"&&Ve.filePath?{file:Ve}:{}},Tt=(t.settings.followUpPrompts??on(e)).flatMap(C=>{if(!C.visible)return[];let K=dt[C.scope];return K?[{...K,label:C.text}]:[]}),Ze=m==="files"?Ve:m==="thread"?pt:Oe,Ae=[...Ge?.flat.map(C=>C.summary)??[],...ct],Ue=Array.from(new Map([...ee?[ee]:[],...Ae].map(C=>[C.id,{id:C.id,title:C.baseSubject||C.subject,author:C.fromName}])).values()),[vt,At]=(0,xe.useState)(),[xt,mt]=(0,xe.useState)(""),[ft,Bt]=(0,xe.useState)(!1);function ht(C){mt(C.location.path),At(C)}function zt(){let C=vt?.origin;At(void 0),requestAnimationFrame(()=>C?.focus({preventScroll:!0}))}let[Wt,Jt]=(0,xe.useState)();function Ot(C,K,oe,ze){if(K&&Fe.some(Le=>Le.path===K))jt(K),oe&&Jt({path:K,line:oe,sequence:Date.now()});else if(C===a)S("letter"),ne(oe,ze);else{let Le=Ue.find(Je=>Je.id===C)||Ge?.flat.find(Je=>Je.id===C)?.summary;Le&&((oe!==void 0||ze!==void 0)&&Fn.set(C.toLowerCase(),{line:oe,quote:ze}),o(C,"title"in Le?Le.title:Le.baseSubject))}g&&k()}let Vt={...Oe,action:"custom",label:e("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",Oe.citationHint].filter(Boolean).join(`
`)};function jt(C){J(C),S("files")}async function c(){if(ce.current)return;let C=new AbortController;ce.current=C,A(!0),$e("");try{let K=await ke("thread.load",{id:a,fetchRemote:!0},C.signal);if(C.signal.aborted)return;if(K.error&&$e(K.error),K.thread&&j(oe=>oe&&{...oe,thread:K.thread}),K.thread&&!K.error){let oe=await rt({id:a,fetch:!1},C.signal);C.signal.aborted||j({...oe,thread:K.thread})}}catch(K){C.signal.aborted||$e(ve(K,e))}finally{ce.current=void 0,C.signal.aborted||A(!1)}}let E=he?.fromName||ee?.fromName||(a===i.id?i.author:""),R=he?.fromEmail||ee?.fromEmail||(a===i.id?i.authorEmail:""),_=E&&R&&E!==R?`${E} <${R}>`:R||E,q=he?.mime?.to??he?.to??ee?.to??[],pe=he?.mime?.cc??[],B=he?.rawHeaders?.find(([C])=>C.toLowerCase()==="date")?.[1]||Nt(ee?.date||(a===i.id?i.date:0),l);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)("div",{hidden:!!vt,className:"kp-primary-column","data-covered":g&&u,ref:C=>{C&&(C.inert=g&&u)},children:[L&&(0,D.jsxs)("button",{className:"kp-return",onClick:I,children:[(0,D.jsx)(Q,{name:"back",size:14}),e("\u8FD4\u56DE ","Back to "),L]}),(0,D.jsxs)("header",{className:"kp-letterhead",children:[(0,D.jsx)("h2",{children:(0,D.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":G,"aria-controls":Y,onClick:()=>H(!G),children:[(0,D.jsx)("span",{children:Ke||e("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,D.jsx)(Q,{name:"right",size:15})]})}),(0,D.jsxs)("div",{className:"kp-byline",children:[(0,D.jsx)("span",{className:"kp-sender",title:ee?.fromEmail,children:E}),(0,D.jsx)("span",{children:"\xB7"}),(0,D.jsx)("span",{className:"kp-origin",children:ee?.list||i.list}),(0,D.jsx)("time",{children:Nt(ee?.date||i.date,l)}),(0,D.jsxs)("span",{className:"kp-type",children:[(0,D.jsx)(pn,{type:ee?.type||i.type,version:ee?.patchVersion,t:e}),ee?.patchTotal?" \xB7 "+(ee.isCover?e("\u7CFB\u5217\u8BF4\u660E \xB7 "+ee.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ee.patchTotal+" patches"):e("\u7B2C "+ee.patchIndex+" \u4E2A\uFF0C\u5171 "+ee.patchTotal+" \u4E2A","Patch "+ee.patchIndex+" of "+ee.patchTotal)):""]}),(0,D.jsx)("span",{className:"kp-flex"}),(0,D.jsx)(Ne,{icon:"star",label:St?e("\u53D6\u6D88\u6536\u85CF","Unstar"):e("\u6536\u85CF\u90AE\u4EF6","Star message"),active:St,onClick:()=>{t.favorite(a,!St)}}),(0,D.jsx)(Ne,{icon:"check",label:Be?e("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):e("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:Be,onClick:()=>{t.markRead(a,!Be)}}),(0,D.jsx)(Ne,{icon:"bell",label:nt?e("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):e("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:nt,onClick:()=>{t.watch(a,!nt)}}),(0,D.jsx)(Ne,{icon:"hash",label:e("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let C=await it(a);s(C?e("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,D.jsx)(Ne,{icon:"link",label:e("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let C=await it("https://lore.kernel.org/all/"+encodeURIComponent(a)+"/");s(C?e("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,D.jsx)(Ne,{icon:"raw",label:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),onClick:()=>Bt(!0)}),(0,D.jsx)("a",{className:"kp-tool","aria-label":e("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":e("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(a)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,D.jsx)(Q,{name:"external"})})]}),(0,D.jsx)("div",{id:Y,children:(0,D.jsx)(wt,{open:G,children:(0,D.jsxs)("dl",{className:"kp-address-details",children:[_&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u53D1\u4EF6\u4EBA","From")}),(0,D.jsx)("dd",{children:_})]}),q.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u6536\u4EF6\u4EBA","To")}),(0,D.jsx)("dd",{children:q.join(", ")})]}),pe.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u6284\u9001","Cc")}),(0,D.jsx)("dd",{children:pe.join(", ")})]}),(0,D.jsx)("dt",{children:e("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,D.jsx)("dd",{children:B})]})})})]}),(0,D.jsxs)("nav",{className:"kp-tabs","aria-label":e("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[Lt.map(([C,K,oe])=>(0,D.jsxs)("button",{disabled:!N&&C!=="letter",className:"kp-view-button","aria-label":oe?K+" ("+oe+")":K,"aria-pressed":m===C,onClick:()=>S(C),children:[(0,D.jsx)(Q,{name:qt[C],size:14}),(0,D.jsx)("span",{children:K}),!!oe&&(0,D.jsx)("small",{children:oe})]},C)),(0,D.jsx)("span",{className:"kp-flex"})]}),(0,D.jsx)("div",{className:"kp-reading-layout",children:(0,D.jsxs)("div",{className:"kp-letter-scroll",ref:je,onScroll:C=>{!N||!C.currentTarget.clientHeight||(de.current[re]=C.currentTarget.scrollTop,Se("position/"+a,{tab:m,file:y,positions:de.current}))},children:[ae&&(0,D.jsxs)("div",{className:"kp-notice",role:"alert",children:[ae," ",(0,D.jsx)("button",{onClick:()=>z(C=>C+1),children:e("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(T||m==="letter")&&(0,D.jsx)("div",{className:"kp-document",hidden:m!=="letter",children:he?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Sr,{inspect:ht,mail:he,images:t.settings.loadRemoteImages,language:be,visible:p&&m==="letter",budget:t.settings.aiContextBudget,t:e,notify:s},a+be),(0,D.jsx)(mr,{mail:he,parts:ct,select:d,showFile:jt,t:e})]}):ae?(0,D.jsx)("p",{className:"kp-muted",children:ee?.excerpt}):(0,D.jsx)(Mi,{label:e("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(m==="thread"||me)&&(0,D.jsx)("div",{hidden:m!=="thread",children:(0,D.jsx)(Mr,{inspect:ht,visible:p&&m==="thread",language:be,budget:t.settings.aiContextBudget,thread:Ge,id:a,locale:l,t:e,busy:M,error:Ce,load:c,open:C=>{if(C===a){S("letter");return}let K=Ge?.flat.find(oe=>oe.id===C)?.summary;o(C,K?.baseSubject||K?.subject,K?tn({kind:"mail",summary:K,favorite:!!t.flags.favorite[C.toLowerCase()],replyCount:0,isReply:!!K.inReplyTo}):void 0)}},a+be)}),(m==="files"||P)&&he&&(0,D.jsx)("div",{className:"kp-diff-view",hidden:m!=="files",children:(0,D.jsx)(An,{mail:he,t:e,notify:s,path:y,selectPath:J,lineJump:Wt,mode:U,setMode:ge})}),m==="versions"&&he&&(0,D.jsx)(xr,{mail:he,items:Mt,compareFrom:n,t:e,select:(C,K,oe)=>o(C,K,oe?{key:oe.id,id:oe.id,list:ee?.list||i.list,title:oe.subject,author:oe.author,date:oe.date,type:"patch",...oe.version===void 0?{}:{version:oe.version},...oe.total===void 0?{}:{parts:oe.total},memberIds:[oe.id],replies:0}:void 0),original:()=>{S("letter"),requestAnimationFrame(()=>je.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))},onSearchVersions:async()=>{let C=await ke("versions.refresh",{id:a}),K=await rt({id:a,fetch:!1});return j(oe=>oe&&{...oe,revisions:K.revisions??C.revisions??oe.revisions,seriesParts:K.seriesParts?.length||C.seriesParts.length?K.seriesParts??C.seriesParts:oe.seriesParts}),C}}),m==="raw"&&(0,D.jsx)(Si,{id:a,filename:Ht(ee||{baseSubject:i.title,id:a,patchVersion:i.version},"eml"),t:e,notify:s})]})})]}),vt&&(0,D.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":g&&u,ref:C=>{C&&(C.inert=g&&u)},children:[(0,D.jsxs)("button",{className:"kp-return",onClick:zt,children:[(0,D.jsx)(Q,{name:"back",size:14})," ",e("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,D.jsx)("h3",{children:vt.mail.subject}),(0,D.jsx)("div",{className:"kp-diff-view",children:(0,D.jsx)(An,{mail:vt.mail,path:xt,selectPath:mt,mode:U,setMode:ge,notify:s,t:e,lineJump:vt.location})})]}),x,(u||w)&&N?.mail&&(0,D.jsx)("aside",{hidden:!u,ref:C=>{C&&(C.inert=!u)},className:"kp-companion kp-analysis","aria-label":e("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,D.jsx)(Rr,{id:a,timeline:N&&(0,D.jsx)(cr,{data:N,lists:t.settings.watchedLists,language:be,locale:l,budget:t.settings.aiContextBudget,t:e,open:o}),initial:Vt,choices:Tt,current:Ze,evidence:Ue,showSuggestions:t.settings.showFollowUpSuggestions!==!1,viewSource:Ot,language:be,t:e,notify:s,close:k},a+be+t.settings.aiModel+t.settings.aiProvider)}),ft&&(0,D.jsx)(Ir,{id:a,parts:ct,revisions:Mt,patchVersion:ee?.patchVersion,trailers:he?.patch?.trailers??{},t:e,notify:s,close:()=>Bt(!1)})]})}var Ar=`.kp {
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
  container-type: inline-size;
  container-name: kp-inbox;
  background: var(--tint);
  border-right: 1px solid var(--line);
}
.kp-inbox-tools {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border-bottom: 1px solid var(--line);
  flex: none;
}
.kp-inbox-tools .kp-scopes {
  flex: 1;
  min-width: 0;
  flex-wrap: nowrap;
}
.kp-inbox-tools .kp-scope-choice {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 26px;
  min-width: 26px;
  min-height: 26px;
  white-space: nowrap;
}
.kp-inbox-tools .kp-scopes .kp-scope-choice {
  padding: 0 6px;
}
.kp-inbox-tools .kp-new-inline {
  white-space: nowrap;
}
@container kp-inbox (max-width: 390px) {
  .kp-inbox-tools .kp-scopes .kp-scope-choice:not([aria-pressed='true']) {
    width: 26px;
    padding: 0;
    gap: 0;
  }
  .kp-inbox-tools .kp-scopes .kp-scope-choice:not([aria-pressed='true']) .kp-scope-label {
    display: none;
  }
}
@container kp-inbox (max-width: 470px) {
  .kp-inbox-tools .kp-view-label {
    display: none;
  }
}
@container kp-inbox (max-width: 440px) {
  .kp-inbox-tools .kp-pending-label {
    display: none;
  }
}
@container kp-inbox (max-width: 300px) {
  .kp-inbox-tools .kp-scopes .kp-scope-choice .kp-scope-label {
    display: none;
  }
  .kp-inbox-tools {
    gap: 4px;
    padding-inline: 6px;
  }
  .kp-inbox-tools .kp-scopes {
    gap: 2px;
  }
  .kp-inbox-tools .kp-scopes .kp-scope-choice,
  .kp-inbox-tools .kp-scopes .kp-scope-choice[aria-pressed='true'] {
    width: 26px;
    padding: 0;
    gap: 0;
  }
  .kp-inbox-tools .kp-new-inline {
    padding-inline: 4px;
  }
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
.kp-search-wrap {
  position: relative;
  flex: 1;
  min-width: 0;
}
.kp-search-panel {
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  right: 0;
  z-index: 30;
  display: grid;
  gap: 10px;
  padding: 10px 12px;
  max-height: min(340px, 50vh);
  overflow-y: auto;
  border: 1px solid var(--line);
  border-radius: var(--kp-card-radius);
  background: var(--paper);
  box-shadow: 0 6px 20px color-mix(in srgb, var(--ink) 14%, transparent);
}
.kp-search-panel section {
  display: grid;
  gap: 5px;
}
.kp-search-panel h4 {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  font-weight: 600;
}
.kp-search-panel p {
  margin: 1px 0 0;
  font-size: 11px;
}
.kp-search-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.kp .kp-search-chips button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 7px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--tint);
  color: var(--ink);
  font-size: 11px;
  min-height: 22px;
}
.kp .kp-search-chips button:hover,
.kp .kp-search-chips button:focus-visible {
  border-color: var(--accent);
  color: var(--accent);
}
.kp-search-chips code {
  font: 10px/1.3 var(--mono);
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
.kp .kp-search input::-webkit-calendar-picker-indicator,
.kp .kp-search input::-webkit-search-decoration,
.kp .kp-search input::-webkit-search-cancel-button {
  display: none;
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
  display: none !important;
}
.kp-floating-tooltip {
  position: fixed;
  inset: auto;
  margin: 0;
  border: 0;
  z-index: 10000;
  max-width: min(320px, calc(100vw - 16px));
  padding: 4px 8px;
  border-radius: 5px;
  background: color-mix(in srgb, #171b20 92%, transparent);
  color: #fff;
  font: 11px/1.35 var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);
  white-space: normal;
  text-align: center;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 90ms ease, transform 90ms ease;
  box-shadow: 0 2px 8px #0003;
}
.kp-floating-tooltip:not(:popover-open) {
  display: none;
}
.kp-floating-tooltip[data-visible='true'] {
  opacity: 1;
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
.kp-citation-target {
  animation: kp-citation-flash 1.5s ease;
  border-radius: 4px;
}
@keyframes kp-citation-flash {
  0%,
  35% {
    background: color-mix(in srgb, var(--accent) 16%, transparent);
    outline: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  }
  100% {
    background: transparent;
    outline: 1px solid transparent;
  }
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
  overflow-wrap: anywhere;
  text-align: start;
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
  overflow: hidden;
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
  max-height: calc(82vh - 2px);
  overflow-y: auto;
  overscroll-behavior: contain;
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
.kp-dev-tools {
  display: grid;
  gap: 12px;
}
.kp-dev-export {
  padding: 9px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
}
.kp-dev-export-actions {
  display: flex;
  gap: 6px;
  flex: none;
}
.kp-dev-export-actions .kp-btn {
  min-height: 26px;
  padding: 3px 8px;
  font-size: 11px;
}
.kp-dev-head,
.kp-dev-command-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.kp-dev-head small,
.kp-dev-command-head small {
  color: var(--muted);
  font-size: 11px;
}
.kp-dev-command {
  display: grid;
  gap: 6px;
  padding: 9px 10px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--tint);
}
.kp-dev-command-head > div {
  display: grid;
  gap: 2px;
  min-width: 0;
}
.kp-dev-command-head strong {
  font: 600 12px/1.4 var(--mono);
}
.kp-dev-command-head .kp-btn {
  flex: none;
  min-height: 26px;
  padding: 3px 8px;
  font-size: 11px;
}
.kp-dev-code {
  margin: 0;
  padding: 6px 8px;
  border: 1px solid var(--line);
  border-radius: 5px;
  background: var(--paper);
  color: var(--ink);
  font: 11px/1.5 var(--mono);
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.kp-patch-meta .kp-meta-list {
  display: grid;
  gap: 5px;
  margin: 6px 0 2px;
}
.kp-dev-dir {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  color: var(--ink);
  font: 11px/1.4 var(--mono);
}
.kp-dev-confirm,
.kp-dev-output {
  display: grid;
  gap: 6px;
  padding: 8px 9px;
  border: 1px solid var(--line);
  border-radius: var(--kp-control-radius);
  background: var(--paper);
  font-size: 11px;
}
.kp-dev-check {
  display: grid;
  gap: 6px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.kp-dev-output p {
  margin: 0;
}
.kp-dev-confirm p {
  margin: 0;
}
.kp-dev-confirm code,
.kp-dev-output code {
  font: 11px/1.4 var(--mono);
  overflow-wrap: anywhere;
}
.kp-meta-row {
  display: grid;
  grid-template-columns: 96px minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}
.kp-meta-row dt {
  color: var(--muted);
}
.kp-meta-row dd {
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
}
.kp-meta-mono {
  font-family: var(--mono);
}
.kp-copy-inline {
  min-height: 22px !important;
  padding: 1px 6px !important;
  font-size: 10px !important;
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
`;var b=require("react/jsx-runtime");function zr(n){let{t:r}=n.useLocale(),[a,i]=(0,se.useState)(),[t,e]=(0,se.useState)(""),[l,o]=(0,se.useState)(0);return(0,se.useEffect)(()=>{let d=new AbortController;return e(""),ke("bootstrap",{},d.signal).then(s=>{d.signal.aborted||i(s)}).catch(s=>{d.signal.aborted||e(ve(s,r))}),()=>d.abort()},[l]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:Ar}),a?(0,b.jsx)(Ii,{boot:a,...n}):t?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(Q,{name:"post",size:30}),(0,b.jsx)("p",{children:t}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(d=>d+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(Pi,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Pi({label:n}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":n,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,a)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},a))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:n})]})}function Ii({boot:n,useLocale:r}){let a=(0,se.useRef)(c=>c),i=(0,se.useCallback)(c=>ve(c,a.current),[]),t=nr(n,i),{t:e,locale:l}=r(t.settings.locale);a.current=e;let[o,d]=(0,se.useState)(()=>n.listCatalog??n.knownLists.map(c=>({name:c,description:""})));(0,se.useEffect)(()=>{let c=new AbortController;return ke("catalog.get",{},c.signal).then(E=>{c.signal.aborted||!Array.isArray(E.entries)||E.entries.length===0||d(E.entries)}).catch(()=>{}),()=>c.abort()},[t.settings.http.baseUrl]);let[s,p]=(0,se.useState)(),[h,u]=(0,se.useState)("inbox"),[k,g]=(0,se.useState)(!1),x=(0,se.useRef)(null),[L,I]=(0,se.useState)(),N=L===void 0?void 0:L<=730,[j,ae]=(0,se.useState)(()=>qe("inbox-width",void 0)),[Z,F]=(0,se.useState)(()=>qe("ai-width",void 0)),[z,v]=(0,se.useState)(!1),[m,S]=(0,se.useState)(),[y,J]=(0,se.useState)(),G=(0,se.useRef)(null),H=(0,se.useRef)(null),Y=(0,se.useCallback)(()=>{S(void 0),requestAnimationFrame(()=>G.current?.focus({preventScroll:!0}))},[]);(0,se.useEffect)(()=>{let c=x.current,E=()=>I(c.clientWidth);E();let R=new ResizeObserver(E);return R.observe(c),()=>R.disconnect()},[]),(0,se.useEffect)(()=>{let c=E=>{let R=H.current;R?.open&&!R.contains(E.target)&&(R.open=!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[]);let[de,re]=(0,se.useState)(t.bookmark?.trail??[]),[U,ge]=(0,se.useState)(!1),[me,Te]=(0,se.useState)(0),P=(0,se.useRef)(),X=(0,se.useRef)([]),T=(0,se.useRef)(new Map),$=(0,se.useRef)(),M=(0,se.useRef)(null),[A,Ce]=(0,se.useState)(!1),[$e,w]=(0,se.useState)(""),le=(0,se.useRef)(),ce=(0,se.useRef)(null),[je,ue]=(0,se.useState)(!1),fe=(0,se.useRef)(null),st=[...new Set([...t.settings.watchedLists,...Object.keys(n.listCounts||{}),...t.scope?[t.scope]:[]])].filter(c=>!o.some(E=>E.name===c)),ne=[...o.map(c=>c.name),...st],ee=t.selected,he=ee?[{id:ee.id,title:ee.title},...de]:[],be=he.at(-1)?.id,Ke=de.at(-1)?.seriesRow,St=(0,se.useMemo)(()=>{if(t.filter!=="unread")return t.rows;let c=be?.toLowerCase();return t.rows.filter(E=>{let R=E.memberIds??[E.id];return R.some(_=>!t.flags.read?.[_.toLowerCase()])?!0:c!==void 0&&(E.id.toLowerCase()===c||R.some(_=>_.toLowerCase()===c))})},[t.rows,t.filter,t.flags.read,be]),Be=(0,se.useMemo)(()=>{let c=St,E=be?.toLowerCase(),R=c.findIndex(B=>B.id.toLowerCase()===E);if(R!==-1)return{rows:c,current:R};let _=E!==void 0?c.findIndex(B=>B.memberIds?.some(C=>C.toLowerCase()===E)):-1,q=Ke?_:-1,pe=q>=0?q:Ke&&_>=0?_:c.findIndex(B=>B.key===ee?.key);if(Ke&&pe>=0){let B=c.slice();return B.splice(pe+1,0,Ke),{rows:B,current:pe+1,nested:Ke}}return!Ke&&_>=0?{rows:c,current:_}:{rows:c,current:pe}},[St,be,ee?.key,Ke]),nt=(0,se.useRef)(!1),Ge=!!be&&m===be&&(!N||h==="mail"),Fe=Yn(L??1e3,k,Ge,j,Z);function Mt(c,E){ae(c),E&&Se("inbox-width",c??null)}function ct(c,E){F(c),E&&Se("ai-width",c??null)}function qt(c,E,R){let _=he.findIndex(q=>q.id===c);_!==he.length-1&&(S(void 0),R&&(nt.current=!0),_>=0?X.current.length=_:X.current.push(document.activeElement),re(q=>_>=0?q.slice(0,_):[...q,{id:c,title:E||c,seriesRow:R}]),ge(!0))}function Lt(){S(void 0),re(E=>E.slice(0,-1));let c=X.current.pop();requestAnimationFrame(()=>c?.focus({preventScroll:!0}))}(0,se.useEffect)(()=>{ee&&(U||t.bookmark?.row.id===ee.id)&&Se("reading",{row:ee,trail:de})},[ee,de,U]),(0,se.useEffect)(()=>{if(!U||!be)return;let c=be.toLowerCase(),R=(t.rows.find(q=>q.id.toLowerCase()===c||q.memberIds?.some(pe=>pe.toLowerCase()===c))??(t.selected&&(t.selected.id.toLowerCase()===c||t.selected.memberIds?.some(q=>q.toLowerCase()===c))?t.selected:void 0))?.memberIds??[be];t.settings.markReadOnOpen!==!1&&t.markRead(R);let _=R.filter(q=>t.flags.watch?.[q.toLowerCase()]!==void 0);_.length>0&&t.watch(_,!0)},[U,be,t.markRead,t.watch,t.settings.markReadOnOpen]);let Oe=rn(t.draft),$t=(0,se.useCallback)(c=>{clearTimeout(le.current),w(c),le.current=setTimeout(()=>w(""),3e3)},[]);(0,se.useEffect)(()=>()=>clearTimeout(le.current),[]);let pt=(0,se.useRef)(be);(0,se.useLayoutEffect)(()=>{$.current=T.current.get(t.listKey)??0,Te(0)},[t.listKey]),(0,se.useLayoutEffect)(()=>{fe.current&&t.loadedKey===t.listKey&&t.rows.length&&$.current!==void 0&&(fe.current.scrollTop=$.current,$.current=void 0)},[t.rows,t.listKey,t.loadedKey]),(0,se.useLayoutEffect)(()=>{let c=be!==pt.current;if(pt.current=be,!c&&!Ke&&!nt.current||Be.current<0)return;Te(Be.current);let E=fe.current,R=E?.querySelector('[data-index="'+Be.current+'"]');if(!E?.clientHeight||!R)return;let _=R.getBoundingClientRect(),q=E.getBoundingClientRect();_.top<q.top?E.scrollTop+=_.top-q.top:_.bottom>q.bottom&&(E.scrollTop+=_.bottom-q.bottom),nt.current=!!Ke},[be,Ke,Be.current,k,h,N]),Xn(fe,t.listKey,c=>{t.draft.trim()!==t.query||t.loadedKey!==t.listKey||t.busy||t.searching||(c==="older"?t.more&&t.load(!0):t.showNew(!0).then(E=>{E&&$t(e("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function Ve(c){if(c===Be.nested){u("mail");return}nt.current=!1,S(void 0),t.setSelected(c),ge(!0);let E=c.matchId&&c.matchId!==c.id&&(t.filter==="favorite"||!!t.query);re(E?[{id:c.matchId,title:c.title}]:[]),X.current=[],u("mail")}(0,se.useEffect)(()=>{P.current===void 0||t.loadedKey!==t.listKey||t.busy||t.query!==P.current||(P.current=void 0,t.rows[0]&&Ve(t.rows[0]))},[t.rows,t.listKey,t.query,t.loadedKey,t.busy]);function dt(c,E){Ve(c),re(E.id===c.id?[]:[{...E,activityVisit:Date.now()}])}function Ye(c){let E=Math.max(0,Math.min(Be.rows.length-1,c));Te(E),fe.current?.querySelector('[data-index="'+E+'"]')?.focus()}function Tt(){let c=fe.current;if(!c)return;T.current.set(t.listKey,0),$.current=0;let E=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof c.scrollTo=="function"?c.scrollTo({top:0,behavior:E?"auto":"smooth"}):c.scrollTop=0,Te(0)}let Ze=[{label:e("\u672A\u8BFB","Unread"),expr:"is:unread"},{label:e("\u8865\u4E01","Patches"),expr:"is:patch"},{label:e("\u6709\u6539\u52A8\u6587\u4EF6","With files"),expr:"has:files"},{label:e("\u6709\u56DE\u590D","Replies"),expr:"is:reply"},{label:e("\u5DF2\u6536\u85CF","Starred"),expr:"is:favorite"},{label:e("\u6700\u8FD1 7 \u5929","Last 7 days"),expr:"since:7d"},{label:e("\u81EA\u52A8\u6D4B\u8BD5","Bots / CI"),expr:"is:bot"},{label:e("\u7CFB\u5217\u8BF4\u660E","Cover letters"),expr:"is:cover"}],Ae=[{label:"author:",insert:"author:"},{label:"subject:",insert:"subject:"},{label:"body:",insert:"body:"},{label:"path:",insert:"path:"},{label:"list:",insert:"list:"},{label:"type:",insert:"type:"},{label:"since:",insert:"since:"},{label:"v<\u7248\u672C>",insert:"v2"},{label:"has:diff",insert:"has:diff"},{label:"is:unread",insert:"is:unread"}];function Ue(c){let E=t.draft.trim(),R=E===""?c:`(${E}) AND ${c}`;ue(!1),t.applyQuery(R)}function vt(c){let E=t.draft,R=E===""||/\s$/.test(E)?"":" ";t.setDraft(E+R+c),ue(!0),requestAnimationFrame(()=>ce.current?.focus())}function At(c){ue(!1),t.applyQuery(c)}function xt(){t.applyQuery(""),t.setFilter("all"),t.setMode("topic")}let mt=()=>{t.sync()},ft=()=>{H.current&&(H.current.open=!1)},Bt=[{keys:["/"],label:e("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:e("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:e("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:e("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[ht,zt]=(0,se.useState)(()=>new Date);(0,se.useEffect)(()=>{let c;function E(){clearTimeout(c);let R=new Date;zt(R);let _=new Date(R);_.setHours(24,0,0,0),c=setTimeout(E,_.getTime()-R.getTime())}return E(),document.addEventListener("visibilitychange",E),()=>{clearTimeout(c),document.removeEventListener("visibilitychange",E)}},[]);let Wt=(0,se.useMemo)(()=>Gn(ht,l),[ht,l]),Jt=Be.rows.some(c=>(c.memberIds??[c.id]).some(E=>!t.flags.read?.[E.toLowerCase()])),Ot=t.failedLists.length>0||t.syncError!=="",Vt=t.syncing?e("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):Ot?e("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):e("\u66F4\u591A\u64CD\u4F5C","More actions"),jt="";return(0,b.jsxs)("section",{ref:x,"aria-label":e("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":z,"data-ai-overlay":Fe.overlay,style:{"--kp-inbox-width":Fe.inbox+"px","--kp-ai-width":Fe.ai+"px"},onKeyDown:c=>{if(c.key==="Escape"&&H.current?.open){c.preventDefault(),ft();return}if(c.key==="Escape"&&Ge&&!s&&!c.defaultPrevented&&!c.nativeEvent.isComposing){c.preventDefault(),Y();return}if(!(s||c.metaKey||c.ctrlKey||c.altKey||/INPUT|TEXTAREA|SELECT/.test(c.target.tagName))){if(c.key==="?"){c.preventDefault(),p("shortcuts");return}c.key==="/"&&(c.preventDefault(),g(!1),u("inbox"),requestAnimationFrame(()=>ce.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(c.key)&&Be.rows.length&&fe.current?.contains(c.target)&&(c.preventDefault(),Ye(me+(["j","ArrowDown"].includes(c.key)?1:-1)))}},children:[(0,b.jsx)(Kn,{}),(0,b.jsxs)("header",{className:"kp-bar",children:[N?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>Ye(me))},children:[(0,b.jsx)(Q,{name:"back",size:14}),e("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(Ne,{icon:"panel",label:k?e("\u663E\u793A\u5217\u8868","Show list"):e("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>g(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(Q,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":e("\u9009\u62E9\u5F52\u6863","Select archive"),value:t.scope,onChange:c=>{t.setScope(c.target.value),u("inbox"),g(!1)},children:[(0,b.jsx)("option",{value:"",children:e("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("option",{value:"all",children:e("\u5168\u90E8\u5F52\u6863 (all)","All archives (all)")}),(0,b.jsx)("optgroup",{label:e("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:t.settings.watchedLists.map(c=>(0,b.jsx)("option",{value:c,children:c},c))}),(0,b.jsx)("optgroup",{label:e("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ne.filter(c=>c!=="all"&&!t.settings.watchedLists.includes(c)).map(c=>(0,b.jsx)("option",{value:c,children:c},c))})]}),(0,b.jsx)(Q,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("div",{className:"kp-search-wrap",onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||ue(!1)},children:[(0,b.jsxs)("label",{className:"kp-search",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(Q,{name:"search"}),(0,b.jsx)("input",{ref:ce,onFocus:()=>ue(!0),onClick:()=>ue(!0),onKeyDown:c=>{if(!c.nativeEvent.isComposing)if(c.key==="Escape")P.current=void 0,ue(!1),t.applyQuery("");else if(c.key==="Enter"){c.preventDefault(),ue(!1);let E=t.draft.trim();t.loadedKey===t.listKey&&E===t.query&&!t.busy?t.rows[0]&&Ve(t.rows[0]):(P.current=E,t.applyQuery(E))}else c.key==="ArrowDown"&&(c.preventDefault(),Ye(0))},type:"search",value:t.draft,placeholder:e("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":e("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:c=>{P.current=void 0,t.setDraft(c.target.value),ue(!0),u("inbox"),g(!1)}}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]}),je&&(0,b.jsxs)("div",{className:"kp-search-panel",role:"dialog","aria-label":e("\u9AD8\u7EA7\u641C\u7D22","Advanced search"),children:[(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u5FEB\u901F\u7B5B\u9009","Quick filters")}),(0,b.jsx)("div",{className:"kp-search-chips",children:Ze.map(c=>(0,b.jsxs)("button",{type:"button",onMouseDown:E=>E.preventDefault(),onClick:()=>Ue(c.expr),children:[c.label," ",(0,b.jsx)("code",{children:c.expr})]},c.expr))})]}),(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u5B57\u6BB5\u4E0E\u8BED\u6CD5","Fields and syntax")}),(0,b.jsx)("div",{className:"kp-search-chips",children:Ae.map(c=>(0,b.jsx)("button",{type:"button",onMouseDown:E=>E.preventDefault(),onClick:()=>vt(c.insert),children:(0,b.jsx)("code",{children:c.label})},c.label))}),(0,b.jsx)("p",{className:"kp-muted",children:e('\u652F\u6301\u5F15\u53F7\u77ED\u8BED\u3001AND / OR / NOT \u548C\u62EC\u53F7\uFF0C\u4F8B\u5982 author:"li" AND is:patch\u3002','Phrases, AND / OR / NOT and parentheses are supported, e.g. author:"li" AND is:patch.')})]}),t.searchHistory.length>0&&(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u6700\u8FD1\u641C\u7D22","Recent searches")}),(0,b.jsx)("div",{className:"kp-search-chips",children:t.searchHistory.slice(0,6).map(c=>(0,b.jsx)("button",{type:"button",onMouseDown:E=>E.preventDefault(),onClick:()=>At(c),children:c},c))})]})]})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(Ne,{icon:"tune",label:e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>p("filter")}),(0,b.jsx)("span",{className:t.syncing?"kp-syncing":"",children:(0,b.jsx)(Ne,{icon:"refresh",label:t.syncing?e("\u6B63\u5728\u540C\u6B65","Syncing"):t.lastSync?e("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Bn(t.lastSync,e):e("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:t.syncing,onClick:mt})}),(0,b.jsx)(Ne,{icon:"gear",label:e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>p("settings")}),(0,b.jsx)(Ne,{icon:"question",label:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>p("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:H,onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||ft()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":Vt,"data-tooltip":Vt,children:[(0,b.jsx)(Q,{name:"more"}),(t.syncing||Ot)&&(0,b.jsx)("span",{className:"kp-sync-badge","data-tone":t.syncing?"sync":"error","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{ft(),p("filter")},children:[(0,b.jsx)(Q,{name:"tune",size:14}),e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:t.syncing,onClick:()=>{ft(),mt()},children:[(0,b.jsx)(Q,{name:"refresh",size:14}),t.syncing?e("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):e("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{ft(),p("settings")},children:[(0,b.jsx)(Q,{name:"gear",size:14}),e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{ft(),p("shortcuts")},children:[(0,b.jsx)(Q,{name:"question",size:14}),e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:G,className:"kp-ai-toggle","aria-expanded":Ge,"aria-label":e("AI \u89E3\u8BFB","AI reader"),disabled:!be||y!==be&&!(N&&h==="inbox"),onClick:()=>{Ge?Y():(u("mail"),S(be))},children:[(0,b.jsx)(Q,{name:"sparkles",size:16}),(0,b.jsx)("span",{children:e("AI \u89E3\u8BFB","AI reader")})]})]}),t.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(_e,{children:t.failedLists.length>0?e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+t.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+t.failedLists.join(", ")+"). Cached mail is still available."):e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:t.syncError})]}),t.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(t.syncing?" kp-syncing":""),disabled:t.syncing,onClick:()=>{t.sync(t.failedLists)},children:[(0,b.jsx)(Q,{name:"refresh",size:13}),t.syncing?e("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):e("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:c=>{c&&(c.inert=!N&&k)},className:"kp-inbox","aria-label":e("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":e("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",e("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",e("\u672A\u8BFB","Unread")],["favorite","star",e("\u6536\u85CF","Starred")],["watch","bell",e("\u5173\u6CE8","Watched")]].map(([c,E,R])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":t.filter===c,"aria-label":R,"data-tooltip":R,onClick:()=>t.setFilter(c),onDoubleClick:_=>{_.preventDefault(),Tt()},children:[(0,b.jsx)(Q,{name:E,size:14}),(0,b.jsx)("span",{className:"kp-scope-label",children:R})]},c)),t.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>t.setFilter("all"),children:e("\u8865\u4E01 \xD7","Patches \xD7")}),t.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:M,"aria-expanded":A,"aria-label":e("\u89C6\u56FE","Views"),"data-tooltip":e("\u89C6\u56FE","Views"),onClick:()=>Ce(!A),children:[(0,b.jsx)("span",{className:"kp-scope-label kp-view-label",children:e("\u89C6\u56FE","Views")})," ",(0,b.jsx)(Q,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),t.pending>0&&(0,b.jsxs)("button",{className:"kp-new-inline","data-tooltip":e("\u2191 "+t.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+t.pending+" new"),"aria-label":e("\u2191 "+t.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+t.pending+" new"),onClick:()=>{t.showNew()},children:[(0,b.jsxs)("span",{"aria-hidden":"true",children:["\u2191 ",t.pending]}),(0,b.jsx)("span",{className:"kp-pending-label",children:e(" \u5C01\u65B0\u90AE\u4EF6"," new")})]})]}),(0,b.jsx)(Ne,{icon:"check",label:e("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:t.busy||!Jt,onClick:()=>{t.markAllRead()}}),(0,b.jsx)(Ne,{icon:t.compact?"dense":"detailed",label:t.compact?e("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):e("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>t.setCompact(c=>!c)})]}),(0,b.jsx)(wt,{open:A&&t.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:t.views.map(c=>(0,b.jsx)("button",{onClick:()=>{t.setMode(c.mode??"topic"),t.setScope(c.scope??""),t.setFilter(c.readFilter??"all"),t.applyQuery(c.query),Ce(!1),M.current?.focus({preventScroll:!0})},children:c.name},c.id))})}),(Oe.author||Oe.type||Oe.since||t.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(c=>Oe[c]).map(c=>(0,b.jsxs)("button",{title:e("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>t.applyQuery(fn({...Oe,[c]:""})),children:[Oe[c]," \xD7"]},c)),t.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>t.setMode("topic"),children:[t.mode==="patch"?e("\u4EC5\u8865\u4E01","Patches"):e("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),t.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:t.remoteLists.join(", "),children:Object.keys(t.remoteState).length?e("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(t.remoteState).filter(([,c])=>!c.error).map(([c])=>c).join(", "):e("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),t.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:t.searchingList?e("\u641C\u7D22\u4E2D \xB7 "+t.searchingList,"Searching \xB7 "+t.searchingList):e("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:t.cancelSearch,children:e("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:t.remoteDone,onClick:()=>t.searchArchive(),children:t.remoteDone?e("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):t.scope?e("\u641C\u7D22 ","Search ")+t.scope:e("\u641C\u7D22 "+t.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+t.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(t.compact?" kp-compact":""),ref:fe,onScroll:c=>{$.current===void 0&&T.current.set(t.listKey,c.currentTarget.scrollTop)},children:[t.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[t.error," ",(0,b.jsx)("button",{onClick:t.retry,children:e("\u91CD\u8BD5","Retry")})]}),Be.rows.map((c,E)=>{let R=c.memberIds??[c.id],_=R.some(Xe=>t.flags.favorite[Xe.toLowerCase()]),q=R.some(Xe=>!t.flags.read?.[Xe.toLowerCase()]),pe=R.some(Xe=>{let Rt=t.flags.watch?.[Xe.toLowerCase()];return Rt!==void 0&&c.date>Rt}),B=Wt(c.date),C=B.heading,K=c===Be.nested,oe=!K&&jt!==C;K||(jt=C);let ze=c.activity?.revision,Le=c.activity?.reply,Je=(0,b.jsx)(pn,{type:c.type,t:e,version:c.version});return(0,b.jsxs)("div",{children:[oe&&(0,b.jsxs)("div",{className:"kp-day",children:[C," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":E,tabIndex:E===Math.min(me,Be.rows.length-1)?0:-1,onFocus:()=>Te(E),className:"kp-mail-row","data-kind":c.type,"data-series-child":K||void 0,"data-unread":q||void 0,"aria-current":Be.current===E,onClick:()=>Ve(c),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[q&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!t.compact&&Je,(0,b.jsx)("strong",{title:c.title,children:c.title})]}),!t.compact&&c.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[c.previewSource==="reply"&&e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),c.previewSource==="part"&&e("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),c.preview]}),!t.compact&&c.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:c.fileCountLabel&&c.fileCountLabel!=="1"?e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 "+c.fileCountLabel+" \u4E2A\u6587\u4EF6","Cached changes \xB7 "+c.fileCountLabel+" files"):e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+c.filePath,children:[(0,b.jsx)(Q,{name:"files",size:12}),c.fileCountLabel&&c.fileCountLabel!=="1"?(0,b.jsx)("span",{children:e(c.fileCountLabel+" \u4E2A\u6587\u4EF6",c.fileCountLabel+" files")}):(0,b.jsx)("code",{children:c.filePath.split("/").pop()}),c.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",c.additions]}),c.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",c.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!t.compact&&(c.parts??0)>1&&(0,b.jsx)("span",{children:e(c.parts+" \u4E2A\u8865\u4E01",c.parts+" patches")}),!t.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:c.list}),t.compact&&Je,(0,b.jsxs)("span",{className:"kp-row-author",children:[c.lastAuthor?(t.compact?"":c.author+" \xB7 ")+e("\u56DE\u590D ","Reply \xB7 ")+c.lastAuthor:c.author,!t.compact&&!c.preview&&!c.filePath&&!c.lastAuthor&&c.authorEmail&&c.authorEmail!==c.author&&" <"+c.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),pe&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"kp-watch-new",title:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,b.jsx)("span",{className:"kp-sr-only",children:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),_&&(0,b.jsx)(Q,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:B.iso,title:B.full,children:B.label}),c.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(Q,{name:"reply",size:12}),c.replies]})]})]}),t.filter==="favorite"&&(ze||Le)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[ze&&(0,b.jsxs)("button",{onClick:()=>dt(c,ze),children:[(0,b.jsx)(Q,{name:"versions",size:12}),e("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+ze.version]}),Le&&(0,b.jsxs)("button",{title:Le.excerpt||Le.title,onClick:()=>dt(c,Le),children:[(0,b.jsx)(Q,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+Le.author,Le.excerpt&&" \xB7 "+Le.excerpt]})]})]})]},c.key)}),!Be.rows.length&&(t.busy||t.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(c,E)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},E)),(0,b.jsx)("span",{className:"kp-sr-only",children:e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[t.query?e("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):t.filter==="unread"?e("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):t.filter==="watch"?e("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):t.filter==="favorite"?e("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):t.syncError?e("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):e("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!t.busy&&(t.query||t.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:xt,children:e("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!t.busy&&!t.query&&t.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:mt,children:e("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),t.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:t.busy,onClick:()=>t.load(!0),children:t.busy?e("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):e("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!N&&!k&&(0,b.jsx)(Nn,{label:e("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Fe.inboxMax,size:Fe.inbox,resize:Mt,dragging:v,collapse:()=>g(!0)}),(0,b.jsx)("main",{className:"kp-reader","aria-label":e("\u9605\u8BFB\u5668","Reader"),children:ee&&N!==void 0&&(U||!N||h==="mail")?he.map((c,E)=>(0,b.jsx)("div",{className:"kp-route",hidden:E!==he.length-1,children:(0,b.jsx)(Er,{id:c.id,compareFrom:c.compareFrom,openLetter:!!c.activityVisit&&!c.compareFrom,active:E===he.length-1,onReady:J,aiOpen:Ge&&E===he.length-1,closeAi:Y,overlay:Fe.overlay,parent:E>0?he[E-1]?.title:void 0,back:Lt,divider:Ge&&!Fe.overlay&&E===he.length-1?(0,b.jsx)(Nn,{reverse:!0,label:e("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Fe.ai,min:240,max:Fe.aiMax,resize:ct,dragging:v,collapse:Y}):null,row:ee,box:t,t:e,locale:l,notify:$t,select:qt,selectPart:R=>qt(R.id,R.baseSubject,tn({kind:"mail",summary:R,favorite:!1,replyCount:0,isReply:!!R.inReplyTo}))})},JSON.stringify([c.id,c.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(Q,{name:"envelope",size:36}),(0,b.jsx)("p",{children:t.busy?e("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):e("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(rr,{boot:n,knownLists:ne,box:t,t:e,close:()=>p(void 0)}),s==="filter"&&(0,b.jsx)(ir,{boot:n,box:t,t:e,close:()=>p(void 0)}),s==="shortcuts"&&(0,b.jsx)(Ft,{title:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:e("\u5173\u95ED","Close"),close:()=>p(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Bt.map(c=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:c.keys.map(E=>(0,b.jsx)("kbd",{children:E},E))}),(0,b.jsx)("dd",{children:c.label})]},c.keys.join("+")+c.label))})}),$e&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:$e})]})}function jr(){return{inject:["slots","locale"],apply(n){let r=$n(n),a=()=>(0,Hn.createElement)(zr,{useLocale:r.useLocale}),i=({size:t=19}={})=>(0,Hn.createElement)(Q,{name:"post",size:t,viewBox:"2.8 2.8 18.4 18.4"});n.slots.inject("main",()=>n.slots.register({name:"main",key:"lore-lens"},a)),n.slots.inject("sidebar.panellist",()=>n.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},i))}}}var Ei=jr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
