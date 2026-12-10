/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var tn=Object.defineProperty;var nr=Object.getOwnPropertyDescriptor;var rr=Object.getOwnPropertyNames;var ir=Object.prototype.hasOwnProperty;var ar=(r,t)=>{for(var a in t)tn(r,a,{get:t[a],enumerable:!0})},or=(r,t,a,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of rr(t))!ir.call(r,e)&&e!==a&&tn(r,e,{get:()=>t[e],enumerable:!(i=nr(t,e))||i.enumerable});return r};var sr=r=>or(tn({},"__esModule",{value:!0}),r);var Vr={};ar(Vr,{plugin:()=>$r});module.exports=sr(Vr);var fn=require("react");var It=require("react");function hn(r){let t=n=>r.locale.subscribe(n),a=()=>r.locale.getSnapshot();function i(n="auto"){let s=(0,It.useSyncExternalStore)(t,a,a),o=typeof s?.active=="string"?s.active:"en",l=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,It.useCallback)((u,m)=>l?u:m,[l])}function e(n="auto"){let s=(0,It.useSyncExternalStore)(t,a,a),o=typeof s?.active=="string"?s.active:"en",l=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,It.useCallback)((m,d)=>l?m:d,[l]),locale:l?"zh":"en"}}return{useT:i,useLocale:e,localeSnapshot:a}}function gn(r,t,a=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let i=a-r;if(i<0)return t("\u521A\u521A","just now");let e=Math.floor(i/6e4);if(e<1)return t("\u521A\u521A","just now");if(e<60)return t(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return t(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let s=Math.floor(n/24);return s===1?t("\u6628\u5929","yesterday"):s<30?t(`${s} \u5929\u524D`,`${s}d ago`):lr(r)}function lr(r){if(!r||!Number.isFinite(r))return"\u2014";let t=new Date(r),a=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${a(t.getMonth()+1)}-${a(t.getDate())}`}function bt(r,t="zh"){if(!r||!Number.isFinite(r))return"\u2014";let a=new Date(r);try{return a.toLocaleString(t==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return a.toISOString()}}var $=require("react");var cr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,pr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),dr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function kn(r){let t=r.toLowerCase(),a=t.split("/").pop()??t;return/\.(c|h)$/.test(a)?"c":/\.(cc|cpp|hpp|cxx)$/.test(a)?"cpp":/\.(rs)$/.test(a)?"rust":/\.(py)$/.test(a)?"python":/\.(sh)$/.test(a)?"sh":a==="kconfig"||/\.(mk)$/.test(a)||a==="makefile"?"make":/\.(yaml|yml)$/.test(a)?"yaml":/\.(json)$/.test(a)?"json":/\.(ts|tsx|js|jsx)$/.test(a)?"javascript":(/\.(md|rst|txt)$/.test(a),"text")}function bn(r){let t=r.trim();return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),t==="/dev/null"?t:t.startsWith("a/")||t.startsWith("b/")?t.slice(2):t}function ur(r){let t=r.replace(/\r\n/g,`
`).split(`
`),a=-1;for(let s=0;s<t.length;s+=1){if(/^diff --git /.test(t[s])){a=s;break}if(/^--- /.test(t[s])&&s+2<t.length&&/^\+\+\+ /.test(t[s+1])&&/^@@ /.test(t[s+2])){a=s;break}}if(a<0){let s=t.findIndex(o=>/^@@ -\d/.test(o));if(s>=0){let o=s;for(;o>0&&(/^--- /.test(t[o-1])||/^\+\+\+ /.test(t[o-1]));)o-=1;a=o}}if(a<0)return{diffText:"",commitMessage:r.trim()};let i=t.slice(0,a).join(`
`),e=t.slice(a).join(`
`),n=[];for(let s of i.split(`
`)){if(/^---\s*$/.test(s))break;n.push(s)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function fr(r){let t={},i=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of i){let n=cr.exec(e.trim());if(n===null)continue;let s=n[1];if(!pr.has(s.toLowerCase()))continue;let o=dr[s.toLowerCase()]??s;t[o]===void 0&&(t[o]=[]),t[o].includes(n[2].trim())||t[o].push(n[2].trim())}return t}function mr(r){let t='^diff --git "a/(.+)" "b/(.+)"$',a=new RegExp(t).exec(r);if(a!==null)return{oldPath:a[1],newPath:a[2]};let i=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(i!==null){let e=i[1],n=i[2];if(e===n)return{oldPath:e,newPath:n};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function vn(r){let t=(r??"").replace(/\r\n/g,`
`),{diffText:a,commitMessage:i}=ur(t),e=fr(t);if(!(a.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:""};let s=15e5,o=a.length>s,l=(o?a.slice(0,s):a).split(`
`),u=[],m,d,h=0,k=0,L=!1,D=!1,N=()=>{m!==void 0&&u.push(m),m=void 0,d=void 0},C=(R,f)=>{N();let b=f==="/dev/null"?R:f,P={oldPath:R,newPath:f,path:b,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:kn(b)};return m=P,L=!1,D=!1,P};for(let R=0;R<l.length;R+=1){let f=l[R];if(f.startsWith("diff --git ")){let x=mr(f),v=x?.oldPath??"unknown",I=x?.newPath??"unknown";C(v,I).headerLines.push(f);continue}if(f.startsWith("--- ")&&R+1<l.length&&l[R+1].startsWith("+++ ")){let x=bn(f.slice(4).split("	")[0]),v=bn(l[R+1].slice(4).split("	")[0]);m!==void 0&&m.hunks.length===0&&!D?m!==void 0&&(m.oldPath=m.oldPath!=="unknown"&&x==="/dev/null"?m.oldPath:x,m.newPath=v,m.path=v==="/dev/null"?m.oldPath!=="/dev/null"?m.oldPath:x:v,m.language=kn(m.path)):C(x,v),D=!0,m!==void 0&&(m.newPath==="/dev/null"||m.status==="removed"?(m.status="removed",m.path=m.oldPath==="/dev/null"?m.path:m.oldPath):(m.oldPath==="/dev/null"||m.status==="added")&&(m.status="added"),m.headerLines.push(f),m.headerLines.push(l[R+1])),R+=1;continue}if(m===void 0)if(/^@@ -\d/.test(f))C("unknown","unknown");else continue;let b=m;if(b===void 0)continue;if(f.startsWith("new file mode")){b.status="added",b.headerLines.push(f);continue}if(f.startsWith("deleted file mode")){b.status="removed",b.headerLines.push(f);continue}if(f.startsWith("rename from ")){b.status="renamed",b.oldPath=f.slice(12).trim(),b.headerLines.push(f);continue}if(f.startsWith("rename to ")){b.status="renamed",b.newPath=f.slice(10).trim(),b.path=b.newPath,b.headerLines.push(f);continue}if(f.startsWith("copy from ")){b.status="copied",b.oldPath=f.slice(10).trim(),b.headerLines.push(f);continue}if(f.startsWith("copy to ")){b.status="copied",b.newPath=f.slice(8).trim(),b.path=b.newPath,b.headerLines.push(f);continue}if(f.startsWith("GIT binary patch")||f.startsWith("Binary files ")&&f.endsWith(" differ")){b.isBinary=!0,b.status="binary",b.headerLines.push(f),L=!0;continue}if(L){b.headerLines.length<40&&b.headerLines.push(f);continue}if(f.startsWith("index ")||f.startsWith("similarity index ")||f.startsWith("dissimilarity index ")||f.startsWith("old mode ")||f.startsWith("new mode ")){b.headerLines.push(f);continue}let P=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(f);if(P!==null){d={oldStart:Number(P[1]),oldLines:P[2]===void 0?1:Number(P[2]),newStart:Number(P[3]),newLines:P[4]===void 0?1:Number(P[4]),header:P[5].trim(),lines:[]},b.hunks.push(d),h=d.oldStart,k=d.newStart;continue}if(d!==void 0){if(h>=d.oldStart+d.oldLines&&k>=d.newStart+d.newLines&&!f.startsWith("\\")){d=void 0;continue}if(f.startsWith("+")&&!f.startsWith("+++ ")){let x=f.slice(1);d.lines.push({type:"+",text:x,newNo:k}),k+=1,b.additions+=1}else if(f.startsWith("-")&&!f.startsWith("--- ")){let x=f.slice(1);d.lines.push({type:"-",text:x,oldNo:h}),h+=1,b.deletions+=1}else if(f.startsWith(" ")){let x=f.slice(1);d.lines.push({type:" ",text:x,oldNo:h,newNo:k}),h+=1,k+=1}else f.startsWith("\\")?d.lines.push({type:"\\",text:f.slice(1).trim()}):f===""&&(d.lines.push({type:" ",text:"",oldNo:h,newNo:k}),h+=1,k+=1)}}N();let O=new Map;for(let R of u){let f=O.get(R.path);if(!f){O.set(R.path,R);continue}f.hunks.push(...R.hunks),f.headerLines.push(...R.headerLines),f.additions+=R.additions,f.deletions+=R.deletions,f.isBinary||=R.isBinary}let F=[...O.values()],M=0,j=0;for(let R of F)M+=R.additions,j+=R.deletions,R.status==="added"&&(R.oldPath="/dev/null"),R.status==="removed"&&(R.newPath="/dev/null"),R.isBinary&&(R.language="binary");for(let R of F)R.status==="modified"&&R.hunks.length===0&&R.headerLines.some(f=>f.startsWith("rename from"))&&(R.status="renamed");return{isPatch:!0,files:F,additions:M,deletions:j,subjectTags:[],commitMessage:i,trailers:e,patchIds:[],diffText:a,...o?{truncated:!0}:{}}}function yn(r){let t=r.mail;if(!t?.patch?.isPatch||(t.parserVersion??0)>=3)return r;let a=t.patch.files.map(o=>o.path);if(new Set(a).size===a.length)return r;let i=t.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of i.matchAll(e)){let c=o.index+o[0].length,l=i.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(l)?.[1]?.toLowerCase()===t.id.toLowerCase()){i=i.slice(0,o.index);break}}let n=vn(i);if(!n.isPatch)return r;let s={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...r,summary:{...r.summary,...s},mail:{...t,...s,bodyText:i,patch:n}}}var xt=class extends Error{code;detail;constructor(t,a="lore-lens/error",i){super(t),this.name="ApiError",this.code=a,this.detail=i}};async function hr(r,t){let a=await r.text(),i;try{i=JSON.parse(a)}catch{throw new xt(`Lore Lens RPC ${t} returned HTTP ${r.status}`,"lore-lens/http")}if(!i||i.ok!==!0){let e=i&&"error"in i?i.error:void 0;throw new xt(e?.message??`Lore Lens RPC ${t} failed`,e?.code??"lore-lens/rpc")}return i.value}async function ce(r,t={},a){let i;try{i=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:t}),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new xt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return hr(i,r)}async function et(r,t){return yn(await ce("mail.get",r,t))}async function Et(r,t,a){let i;try{i=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;let u=l instanceof Error?l.message:String(l);throw new xt(`Unable to reach Lore Lens backend: ${u}`,"lore-lens/network",u)}if(!i.ok||!i.body){let l=await i.text().catch(()=>""),u=`AI request failed with HTTP ${i.status}`,m="ai/http";try{let d=JSON.parse(l);d.error?.message&&(u=d.error.message),d.error?.code&&(m=d.error.code)}catch{l.trim()!==""&&(u=l.trim().slice(0,400))}t.onError?.({code:m,message:u});return}let e=i.body.getReader(),n=new TextDecoder,s="",o=!1,c=l=>{let u="message",m=[];for(let h of l.split(`
`)){let k=h.replace(/\r$/,"");k.startsWith("event:")?u=k.slice(6).trim():k.startsWith("data:")&&m.push(k.slice(5).trim())}if(m.length===0)return;let d;try{d=JSON.parse(m.join(`
`))}catch{d={text:m.join(`
`)}}u==="meta"?t.onMeta?.(d):u==="delta"?t.onDelta?.(typeof d.text=="string"?d.text:""):u==="done"?(o=!0,t.onDone?.(d)):u==="error"&&(o=!0,t.onError?.(d))};try{for(;;){let{done:l,value:u}=await e.read();if(l)break;s+=n.decode(u,{stream:!0});let m;for(;(m=/\r?\n\r?\n/.exec(s))!==null;){let d=s.slice(0,m.index);s=s.slice(m.index+m[0].length),c(d)}}s+=n.decode(),s.trim()&&c(s),!o&&!a?.aborted&&t.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;t.onError?.({code:"ai/stream",message:l instanceof Error?l.message:String(l)})}finally{try{e.releaseLock()}catch{}}}function Vt(r,t,a="text/plain;charset=utf-8"){let i=new Blob([t],{type:a}),e=URL.createObjectURL(i),n=document.createElement("a");n.href=e,n.download=r,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function Dt(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let t=document.createElement("textarea");t.value=r,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let a=document.execCommand("copy");return t.remove(),a}catch{return!1}}var vt=require("react");var xn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var he=require("react/jsx-runtime");function q({name:r,size:t=16,filled:a=!1}){let i=xn[r];return(0,he.jsx)("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 24 24",fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:i.map((e,n)=>e.tag==="circle"?(0,he.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,he.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,he.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function He({children:r,title:t}){return(0,he.jsxs)("summary",{className:"kp-disclosure",title:t,children:[(0,he.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,he.jsx)(q,{name:"right",size:15})}),r]})}function jt({expanded:r,onClick:t,children:a}){return(0,he.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:t,children:(0,he.jsxs)("span",{className:"kp-disclosure-label",children:[(0,he.jsx)(q,{name:"right",size:13}),a]})})}function mt({open:r,children:t}){let a=(0,vt.useRef)(null),[i,e]=(0,vt.useState)(r);return(0,vt.useLayoutEffect)(()=>{let n=a.current;if(n.inert=!r,r){e(!0);return}if(!i)return;let s=n.getAnimations?.()??[];if(!s.length){e(!1);return}let o=!1;return Promise.allSettled(s.map(c=>c.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,i]),(0,he.jsx)("div",{ref:a,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,he.jsx)("div",{children:(r||i)&&t})})}function ge({icon:r,label:t,className:a,onClick:i,active:e,expanded:n,disabled:s,count:o,type:c="button"}){return(0,he.jsxs)("button",{type:c,className:"kp-tool"+(a?" "+a:""),"aria-label":o?t+" ("+o+")":t,title:o?t+" ("+o+")":t,"aria-pressed":e,"aria-expanded":n,disabled:s,onClick:i,children:[(0,he.jsx)(q,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,he.jsx)("small",{"aria-hidden":"true",children:o})]})}function zt({title:r,close:t,children:a}){let i=(0,vt.useRef)(null);return(0,vt.useEffect)(()=>{let e=i.current;return e.showModal(),()=>e.close()},[]),(0,he.jsx)("dialog",{ref:i,className:"kp-dialog","aria-label":r,onCancel:t,onClick:e=>{e.target===i.current&&t()},children:(0,he.jsxs)("div",{children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("h2",{children:r}),(0,he.jsx)(ge,{label:"\u5173\u95ED / Close",icon:"close",onClick:t})]}),a]})})}var gr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function _t({type:r,t,version:a}){return(0,he.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,he.jsx)(q,{name:gr[r],size:13}),kr(r,t),a?" v"+a:""]})}function kr(r,t){switch(r){case"patch":return t("\u8865\u4E01","Patch");case"rfc":return t("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return t("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return t("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return t("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return t("\u8BC4\u5BA1","Review");default:return t("\u8BA8\u8BBA","Discussion")}}var br={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function nn(r,t,a){let i=r===void 0?void 0:br[r];return i!==void 0?a?a(i[0],i[1]):i[1]:t}function pe(r,t){if(r instanceof xt){if(r.code==="lore-lens/network"){let a=r.detail??r.message;return t?t(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${a}`,`Cannot reach Lore Lens backend: ${a}`):r.message}return nn(r.code,r.message,t)}return r instanceof Error?r.message:String(r)}function vr(r,t){if(!r)return;let a=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(a&&!a.startsWith(">")&&a.toLowerCase()!==t.toLowerCase())return a.length>240?a.slice(0,239).trimEnd()+"\u2026":a}function qt(r){let t=r.kind==="topic"?r:r.summary,a=t.baseSubject||t.subject,i=vr(t.excerpt,a),e;if(r.kind==="topic"){let n=r.messages.find(s=>s.id===r.latestId);if(i&&n?.inReplyTo&&n.id!==r.rootId&&n.excerpt===t.excerpt&&(e="reply"),!i){let s=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==a);s&&(i=s.baseSubject,e="part")}}return{activity:r.activity,preview:i,previewSource:e,filePath:t.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||t.files?.length||0),additions:t.additions,deletions:t.deletions,authorEmail:t.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(n=>n.id),...(r.parts??[]).map(n=>n.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(n=>n.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:t.list,title:a,author:t.fromName||t.fromEmail,date:t.date,type:t.type,version:t.patchVersion,parts:t.patchTotal,replies:r.replyCount}}function wn(r){return{rows:r.items.map(qt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function rn(r){let t=a=>String(a).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}function Cn(r,t){let a=rn(r),i=new Date(r);i.setDate(i.getDate()-1);let e=rn(i),n=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return s=>{let o=new Date(s);if(!s||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=rn(o),l=c===a?t==="zh"?"\u4ECA\u5929":"Today":c===e?t==="zh"?"\u6628\u5929":"Yesterday":c,u=n.format(o);return{heading:l,label:c===a||c===e?l+" "+u:c,full:c+" "+u,iso:o.toISOString()}}}function Ht(r,t,a){return Math.round(Math.max(t,Math.min(r,a)))}function Ln(r,t,a,i,e){let n=Math.max(0,r-30),o=r<=730||n<600+(t?0:240),c=a&&!o,l=Math.max(240,Math.min(520,n-360-(c?240:0))),u=Ht(i??r*.31,240,l),m=n-(t?0:u),d=Math.max(240,Math.min(480,m-360)),h=Ht(e??m*.32,240,d);return{inbox:u,ai:h,overlay:o,aiMax:d,inboxMax:c?Math.min(l,n-360-h):l}}var Kt=require("react");var Mn=require("react/jsx-runtime");function an({label:r,size:t,min:a,max:i,reverse:e=!1,resize:n,dragging:s}){let o=(0,Kt.useRef)();(0,Kt.useEffect)(()=>()=>{o.current&&s(!1)},[s]);function c(){let l=o.current;l&&(o.current=void 0,n(l.last,!0),s(!1))}return(0,Mn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":a,"aria-valuemax":i,"aria-valuenow":t,"aria-valuetext":t+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:l=>{!l.isPrimary||l.button!==0||(l.preventDefault(),l.currentTarget.focus({preventScroll:!0}),l.currentTarget.setPointerCapture(l.pointerId),o.current={id:l.pointerId,x:l.clientX,start:t,last:t},s(!0))},onPointerMove:l=>{let u=o.current;!u||u.id!==l.pointerId||(u.last=Ht(u.start+(e?-1:1)*(l.clientX-u.x),a,i),n(u.last,!1))},onPointerUp:l=>{o.current?.id===l.pointerId&&c()},onLostPointerCapture:c,onKeyDown:l=>{let u=l.shiftKey?32:12,m=e?-1:1,d;if(l.key==="Home")d=a;else if(l.key==="End")d=i;else if(l.key==="ArrowLeft")d=t-u*m;else if(l.key==="ArrowRight")d=t+u*m;else return;l.preventDefault(),n(Ht(d,a,i),!0)}})}var Ut=require("react");function Sn(){let r,t=!1,a=0,i=!1,e=-1/0;function n(o){t=o.scrollTop<=1,a=0,r=void 0,i=!1}function s(o,c,l){if(!o||i||c.clientHeight<=0)return;let u=o<0?"newer":"older";if(r!==u&&(a=0),r=u,a=(u==="newer"?t&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?a+Math.abs(o):0,!(a<l))return i=!0,u}return{beginTouch(o){n(o),e=-1/0},touch(o,c){return s(o,c,42)},wheel(o,c,l){let u=o<0?"newer":"older";return(l-e>180||r&&r!==u)&&n(c),e=l,s(o,c,24)}}}function Tn(r,t,a){let i=(0,Ut.useRef)(a);i.current=a,(0,Ut.useEffect)(()=>{let e=r.current;if(!e)return;let n=Sn(),s;function o(h){if(h.ctrlKey||h.shiftKey||!h.deltaY||Math.abs(h.deltaX)>=Math.abs(h.deltaY))return;let k=h.deltaMode===1?16:h.deltaMode===2?e.clientHeight:1,L=n.wheel(h.deltaY*k,e,h.timeStamp);L&&i.current(L)}function c(h){let k=h.touches[0];s=h.touches.length===1?{id:k.identifier,x:k.clientX,y:k.clientY,lastY:k.clientY}:void 0,s&&n.beginTouch(e)}function l(h){if(!s||!h||h.identifier!==s.id)return;let k=s.lastY-h.clientY;if(s.lastY=h.clientY,Math.abs(h.clientX-s.x)>Math.abs(h.clientY-s.y))return;let L=n.touch(k,e);L&&i.current(L)}function u(h){if(h.touches.length!==1){s=void 0;return}l(h.touches[0])}function m(h){l(h.changedTouches[0]),s=void 0}function d(){s=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",c,{passive:!0}),e.addEventListener("touchmove",u,{passive:!0}),e.addEventListener("touchend",m,{passive:!0}),e.addEventListener("touchcancel",d),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",c),e.removeEventListener("touchmove",u),e.removeEventListener("touchend",m),e.removeEventListener("touchcancel",d)}},[r,t])}function Qt(r){return r==="favorite"||r==="patch"||r==="unread"?r:"all"}var B=require("react");var Nn="lore-lens/",xr="kernel-post/";function tt(r,t){try{let a=localStorage.getItem(Nn+r)??localStorage.getItem(xr+r);return a===null?t:JSON.parse(a)??t}catch{return t}}function $e(r,t){try{localStorage.setItem(Nn+r,JSON.stringify(t))}catch{}}function Yt(r,t){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+t}function Ft(r){let t={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return t;let a=[];for(let i of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(i);if(e){let n=e[1],s=e[2]??e[3];if(!t[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(s))){t[n]=s;continue}}a.push(i)}return t.text=a.join(" "),t}function Gt(r){let t=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[t.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...t].filter(Boolean).join(" ").trim()}function wr(r){let t={...r,...tt("view/"+r.id,{})};return{...t,query:t.query,readFilter:Qt(t.readFilter)}}function Wt(r){return r.filter(t=>!t.builtin).map(wr)}function Zt(r){ce("ui.save",r).catch(()=>{})}function Rn(r,t=pe){let[a,i]=(0,B.useState)(r.settings),[e,n]=(0,B.useState)(r.ui.selectedList||""),[s,o]=(0,B.useState)(Qt(r.ui.readFilter)),[c,l]=(0,B.useState)(r.ui.searchQuery||""),[u,m]=(0,B.useState)(c),[d,h]=(0,B.useState)(r.ui.listMode||a.listMode),[k,L]=(0,B.useState)(r.ui.compact===!0),[D,N]=(0,B.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{}})),[C,O]=(0,B.useState)([]),[F]=(0,B.useState)(()=>tt("reading",void 0)),[M,j]=(0,B.useState)(F?.row),[R,f]=(0,B.useState)(r.ui.diffMode||r.settings.diffMode),[b,P]=(0,B.useState)(Wt(r.views)),[x,v]=(0,B.useState)(r.sync),[I,S]=(0,B.useState)({}),[K,J]=(0,B.useState)({}),[E,G]=(0,B.useState)("list"),je=(0,B.useRef)(),le=(0,B.useRef)(new Map),Qe=(0,B.useRef)(C);Qe.current=C;let Me=(0,B.useRef)(!0),[Se,Ye]=(0,B.useState)(0),[Te,We]=(0,B.useState)(!1),[Ae,Ge]=(0,B.useState)(!1),[rt,dt]=(0,B.useState)(""),[ut,xe]=(0,B.useState)(""),[ze,ae]=(0,B.useState)(""),[oe,fe]=(0,B.useState)([]),[A,Q]=(0,B.useState)(!1),[ue,re]=(0,B.useState)(r.sync.pendingNew),[_e,Ze]=(0,B.useState)(r.sync.lastSyncAt),[Oe,St]=(0,B.useState)(!1),[ht,qe]=(0,B.useState)(!1),gt=(0,B.useRef)(),me=(0,B.useRef)(r.ui.selectedId),Ke=(0,B.useRef)(),Ne=(0,B.useRef)(),it=(0,B.useRef)(),Je=(0,B.useRef)(),kt=(0,B.useRef)(),Re=(0,B.useRef)(!0),de=JSON.stringify([e,c,d,s]),Be=(0,B.useRef)(de);Be.current=de,(0,B.useEffect)(()=>{let U=setTimeout(()=>l(u.trim()),240);return()=>clearTimeout(U)},[u]);let Tt=U=>{m(U),l(U.trim())};(0,B.useEffect)(()=>{Zt({selectedList:e,searchQuery:c,readFilter:s,listMode:d,compact:k})},[e,c,s,d,k]);let lt=(0,B.useCallback)(async(U=!1,Y=!1)=>{if(U&&(it.current||Ne.current||!gt.current))return;it.current?.abort();let V=new AbortController;it.current=V,We(!0),xe("");try{async function Z(Pe,ct){let Xe=await ce("list.query",{projection:"reader-v3",list:e,query:c,mode:d,readFilter:s,limit:a.pageSize,cursor:Pe,loadOlder:ct,includeNew:!1},V.signal);return"rows"in Xe?Xe:wn(Xe)}let y=await Z(U?gt.current:null,U);if(V.signal.aborted||Be.current!==de)return;let H=le.current.get(de),X=[...y.rows],Ee=Y&&H?.rows[0],ye=new Set;for(;Ee&&y.cursor&&y.rows.length&&!ye.has(y.cursor);){let Pe=y.rows[y.rows.length-1];if(Pe.date<Ee.date||Pe.date===Ee.date&&Pe.key.localeCompare(Ee.key)>=0)break;if(ye.add(y.cursor),y=await Z(y.cursor,!1),V.signal.aborted||Be.current!==de)return;X.push(...y.rows)}let at=H?.rows??[],Rt=Y&&at.length>0,$t=new Map((U||Rt?at:[]).map(Pe=>[Pe.key,Pe]));for(let Pe of X)$t.set(Pe.key,Pe);let At=[...$t.values()].sort((Pe,ct)=>ct.date-Pe.date||Pe.key.localeCompare(ct.key));if(U&&!X.length&&y.olderError)return G("older"),xe(y.olderError),!1;let en=Rt?H?.cursor:y.cursor,mn=Rt?H.more:y.hasMore&&!!en;if(gt.current=en,le.current.set(de,{rows:At,cursor:en,more:mn}),le.current.size>12&&le.current.delete(le.current.keys().next().value),O(At),dt(de),Ge(mn),re(y.pending),Me.current){Me.current=!1;let Pe=me.current;if(!F?.row&&Pe&&!At.some(ct=>ct.id===Pe)){let ct=await ce("mail.get",{id:Pe,fetch:!1},V.signal);if(!V.signal.aborted&&ct.mail){let Xe=ct.summary;j(tr=>tr??{key:Xe.id,id:Xe.id,list:Xe.list,title:Xe.baseSubject,author:Xe.fromName,date:Xe.date,type:Xe.type,replies:0})}}else!F?.row&&!c&&s==="all"&&j(ct=>ct??At.find(Xe=>Xe.id===Pe)??At[0])}return!0}catch(Z){V.signal.aborted||(G(U?"older":"list"),xe(t(Z)))}finally{it.current===V&&(it.current=void 0,We(!1))}},[e,c,s,d,a.pageSize,a.hideBots,de,F,t]);(0,B.useEffect)(()=>{Ne.current?.abort(),Ne.current=void 0;let U=le.current.get(de);O(U?.rows??[]),dt(U?de:""),Ge(U?.more??!1),gt.current=U?.cursor,Je.current?.abort(),Je.current=void 0,J({}),St(!1),qe(!1)},[de]),(0,B.useEffect)(()=>(lt(!1,!!le.current.get(de)),()=>it.current?.abort()),[lt,Se]),(0,B.useEffect)(()=>{M&&Zt({selectedId:M.id})},[M?.id]);let yt=e?[e]:a.watchedLists;async function Nt(U=!1){if(!c||Je.current)return;let Y=new AbortController;Je.current=Y,St(!0),xe("");let V={...K};for(let y of yt)if(!(U&&!V[y]?.error)&&!(V[y]&&!V[y].error&&V[y].next===void 0)){try{let H=await ce("search.remote",{query:c,lists:[y],offset:V[y]?.next??0,limit:a.pageSize},Y.signal);if(Y.signal.aborted)return;if(H.error)throw new Error(H.error);V[y]={next:H.nextOffset}}catch(H){if(Y.signal.aborted)return;V[y]={next:V[y]?.next??0,error:t(H)}}J({...V})}if(Y.signal.aborted)return;let Z=yt.filter(y=>V[y]?.error);qe(yt.every(y=>!!V[y]&&!V[y].error&&V[y].next===void 0)),St(!1),Je.current=void 0,await lt(!1,!0),Z.length&&Be.current===de&&(G("remote"),xe(Z.map(y=>y+" \xB7 "+V[y].error).join(" | ")))}let ft=(0,B.useCallback)(U=>{if(Ke.current)return Ke.current;let Y=new AbortController;kt.current=Y,Q(!0);let V=U??[...new Set([...a.watchedLists,...e?[e]:[]])],Z=ce("sync.run",{lists:V},Y.signal).then(y=>{if(Y.signal.aborted)return;ae(y.errors.join(" \xB7 "));let H=V.filter(Ee=>y.errors.some(ye=>ye.startsWith(Ee+":")));fe(y.errors.length===0?[]:H.length>0?H:V),v(y.status),S(Ee=>{let ye={...Ee};for(let at of V){delete ye[at];let Rt=y.errors.find($t=>$t.startsWith(at+":"));Rt&&(ye[at]=Rt)}return ye}),Ze(y.status.lastSyncAt),re(y.status.pendingNew);let X=JSON.parse(Be.current)[3]==="favorite";return y.fetched&&(!Qe.current.length||X)&&!Ne.current&&Ye(Ee=>Ee+1),y}).catch(y=>{Y.signal.aborted||(ae(t(y)),fe(V))}).finally(()=>{kt.current===Y&&(Ke.current=void 0,kt.current=void 0,Re.current&&Q(!1))});return Ke.current=Z,Z},[e,a.watchedLists,t]);(0,B.useEffect)(()=>{let U=!1;async function Y(){Ke.current&&await Ke.current,U||await ft()}Y();let V=setInterval(()=>{document.hidden||ft()},a.syncIntervalMinutes*6e4);return()=>{U=!0,clearInterval(V)}},[ft,a.syncIntervalMinutes]),(0,B.useEffect)(()=>(Re.current=!0,()=>{Re.current=!1,kt.current?.abort(),Je.current?.abort(),Ne.current?.abort()}),[]);let p=(0,B.useRef)(Promise.resolve()),z=(0,B.useCallback)((U,Y)=>(p.current=p.current.then(async()=>{let V=await ce("flags.set",{id:U,kind:"favorite",value:Y});if(Re.current){N(V.flags);for(let Z of le.current.keys()){let[,y,,H]=JSON.parse(Z);(H==="favorite"||/is:(?:starred|favorite)/.test(y))&&le.current.delete(Z)}/favorite|is:starred/.test(Be.current)&&Ye(Z=>Z+1)}}).catch(V=>{Re.current&&(G("flag"),je.current=()=>{z(U,Y)},xe(t(V)))}),p.current),[t]),ee=(0,B.useCallback)((U,Y=!0)=>{let V=(Array.isArray(U)?U:[U]).filter(Z=>Z.trim()!=="");return V.length===0?Promise.resolve():(N(Z=>{let y={...Z.read??{}},H=Date.now();for(let X of V){let Ee=X.toLowerCase();Y?y[Ee]=H:delete y[Ee]}return{...Z,read:y}}),ce("flags.set",{ids:V,kind:"read",value:Y}).then(Z=>{if(!Re.current)return;N(Z.flags);let[,y,,H]=JSON.parse(Be.current);if(H==="unread"||/is:(?:unread|read)\b/i.test(y)){for(let X of le.current.keys()){let[,Ee,,ye]=JSON.parse(X);(ye==="unread"||/is:(?:unread|read)\b/i.test(Ee))&&le.current.delete(X)}Ye(X=>X+1)}}).catch(Z=>{Re.current&&xe(t(Z))}))},[t]),ve=(0,B.useCallback)(async()=>{try{let[U,Y,V,Z]=JSON.parse(Be.current),y=await ce("read.markAll",{...U?{list:U}:{},query:Y??"",mode:V,readFilter:Z});if(!Re.current)return;N(y.flags);for(let H of le.current.keys()){let[,X,,Ee]=JSON.parse(H);(Ee==="unread"||/is:(?:unread|read)\b/i.test(X))&&le.current.delete(H)}(Z==="unread"||/is:(?:unread|read)\b/i.test(Y??""))&&Ye(H=>H+1)}catch(U){Re.current&&xe(t(U))}},[t]);async function we(U=!1){if(Ne.current||it.current||Je.current||Be.current!==de)return!1;let Y=new AbortController;Ne.current=Y;try{let V=ue;if(U&&!V){let Z=await ft(e?[e]:void 0);if(!Z||Y.signal.aborted||Be.current!==de||(V=Z.status.pendingNew,!V&&!Z.ok))return!1}return V&&await ce("sync.applyNew",{},Y.signal),Y.signal.aborted||Be.current!==de?!1:!!await lt(!1,!0)}catch(V){return!Y.signal.aborted&&Be.current===de&&(G("new"),xe(t(V))),!1}finally{Ne.current===Y&&(Ne.current=void 0)}}function Ie(U){U.hideBots!==a.hideBots&&le.current.clear(),i(U)}return{settings:a,bookmark:F,diffMode:R,setDiffMode:f,views:b,setViews:P,status:x,scopeErrors:I,remoteState:K,remoteLists:yt,applyQuery:Tt,retry:()=>E==="remote"?Nt(!0):E==="new"?we():E==="flag"?je.current?.():lt(E==="older"),applySettings:Ie,scope:e,setScope:n,filter:s,setFilter:o,query:c,draft:u,setDraft:m,mode:d,setMode:h,compact:k,setCompact:L,flags:D,favorite:z,markRead:ee,markAllRead:ve,rows:C,loadedKey:rt,selected:M,setSelected:j,load:lt,more:Ae,busy:Te,error:ut,syncError:ze,failedLists:oe,sync:ft,syncing:A,lastSync:_e,pending:ue,showNew:we,searchArchive:Nt,searching:Oe,remoteDone:ht,listKey:de}}var Ce=require("react");var w=require("react/jsx-runtime");function In({boot:r,knownLists:t=r.knownLists,box:a,t:i,close:e}){let[n,s]=(0,Ce.useState)(a.settings),[o,c]=(0,Ce.useState)("archives"),[l,u]=(0,Ce.useState)(""),[m,d]=(0,Ce.useState)(""),h=t.filter(v=>!n.watchedLists.includes(v)&&v.toLowerCase().includes(l.trim().toLowerCase())),[k,L]=(0,Ce.useState)(""),[D,N]=(0,Ce.useState)(!1),[C,O]=(0,Ce.useState)(""),[F,M]=(0,Ce.useState)(!1),[j,R]=(0,Ce.useState)();(0,Ce.useEffect)(()=>{if(o!=="reading")return;let v=new AbortController;return ce("models.list",{},v.signal).then(I=>{v.signal.aborted||R(I)}).catch(I=>{v.signal.aborted||L(pe(I,i))}),()=>v.abort()},[o]);let f=(v,I)=>s(S=>({...S,[v]:I}));function b(v){let I=v.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(I)){L(i("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(I)){if(n.watchedLists.length>=20){L(i("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}f("watchedLists",[...n.watchedLists,I])}u(""),d(""),L("")}async function P(){N(!0),L("");try{let v=await ce("settings.update",{settings:n});a.applySettings(v.settings),e()}catch(v){L(pe(v,i))}finally{N(!1)}}async function x(v){M(!0),O("");try{let I=await ce("providers.probe",{providerId:v,config:n});O(I.probe.message)}catch(I){O(pe(I,i))}finally{M(!1)}}return(0,w.jsxs)(zt,{title:i("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,w.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",i("\u8BA2\u9605","Subscriptions")],["reading",i("\u9605\u8BFB","Reading")],["network",i("\u8FDE\u63A5","Connection")]].map(([v,I])=>(0,w.jsx)("button",{"aria-pressed":o===v,onClick:()=>c(v),children:I},v))}),(0,w.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("div",{className:"kp-archive-picker",children:[(0,w.jsxs)("label",{children:[i("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,w.jsx)("input",{value:l,"aria-label":i("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:i("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:v=>{u(v.target.value),d("")},onKeyDown:v=>{v.key==="Enter"&&!v.nativeEvent.isComposing&&l.trim()&&(v.preventDefault(),b(l))}})]}),(0,w.jsxs)("div",{className:"kp-input-pair",children:[(0,w.jsxs)("select",{"aria-label":i("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:m,disabled:!h.length,onChange:v=>d(v.target.value),children:[(0,w.jsx)("option",{value:"",disabled:!0,children:h.length?i("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):i("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),h.map(v=>(0,w.jsx)("option",{value:v,children:v},v))]}),(0,w.jsx)("button",{onClick:()=>b(m||l),disabled:!m&&!l.trim(),children:i("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,w.jsx)("p",{role:"alert",children:i("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,w.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(v=>(0,w.jsxs)("li",{children:[(0,w.jsx)(q,{name:"inbox"}),(0,w.jsx)("span",{children:v}),(0,w.jsx)("button",{"aria-label":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+v,onClick:()=>f("watchedLists",n.watchedLists.filter(I=>I!==v)),children:(0,w.jsx)(q,{name:"close",size:14})})]},v))}),(0,w.jsxs)("label",{children:[i("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,w.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:v=>f("syncIntervalMinutes",Number(v.target.value))})]})]}),o==="reading"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("label",{children:[i("\u754C\u9762\u8BED\u8A00","Interface language"),(0,w.jsxs)("select",{value:n.locale,onChange:v=>f("locale",v.target.value),children:[(0,w.jsx)("option",{value:"auto",children:i("\u8DDF\u968F DSH","Follow DSH")}),(0,w.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,w.jsx)("option",{value:"en",children:"English"})]})]}),(0,w.jsxs)("label",{children:[i("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,w.jsxs)("select",{value:n.aiLanguage,onChange:v=>f("aiLanguage",v.target.value),children:[(0,w.jsx)("option",{value:"auto",children:i("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,w.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,w.jsx)("option",{value:"en",children:"English"})]})]}),(0,w.jsxs)("label",{children:[i("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,w.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:v=>{let[I,S]=JSON.parse(v.target.value);s(K=>({...K,aiProvider:I,aiModel:S}))},children:[(0,w.jsx)("option",{value:'["",""]',children:i("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(j?.defaultSelection?" \xB7 "+j.defaultSelection.model:"")}),n.aiModel&&!j?.models.some(v=>v.provider===n.aiProvider&&v.id===n.aiModel)&&(0,w.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),j?.models.map(v=>(0,w.jsxs)("option",{value:JSON.stringify([v.provider,v.id]),children:[v.providerName," \xB7 ",v.name]},v.provider+"/"+v.id))]})]}),(0,w.jsxs)("label",{className:"kp-check",children:[(0,w.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:v=>f("hideBots",v.target.checked)}),i("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,w.jsxs)("label",{className:"kp-check",children:[(0,w.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:v=>f("loadRemoteImages",v.target.checked)}),i("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("ul",{className:"kp-source-status",children:a.settings.watchedLists.map(v=>{let I=a.status.cursors[v];return(0,w.jsxs)("li",{children:[(0,w.jsx)("b",{children:v})," ",(0,w.jsx)("span",{children:I?.providerId??i("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,w.jsx)("small",{children:a.scopeErrors[v]||(I?.updatedAt?i("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(I.updatedAt).toLocaleString():i("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},v)})}),(0,w.jsxs)("details",{children:[(0,w.jsx)(He,{children:i("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,w.jsxs)("div",{className:"kp-form",children:[(0,w.jsxs)("label",{children:[i("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,w.jsxs)("select",{value:n.primarySource,onChange:v=>f("primarySource",v.target.value),children:[(0,w.jsx)("option",{value:"auto",children:i("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,w.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,w.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,w.jsxs)("label",{children:[i("\u5907\u7528\u6765\u6E90","Fallback source"),(0,w.jsxs)("select",{value:n.fallbackSource,onChange:v=>f("fallbackSource",v.target.value),children:[(0,w.jsx)("option",{value:"none",children:i("\u65E0","None")}),(0,w.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,w.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,w.jsxs)("label",{children:["HTTP URL",(0,w.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:v=>f("http",{...n.http,baseUrl:v.target.value})})]}),(0,w.jsxs)("label",{children:["NNTP",(0,w.jsx)("input",{value:n.nntp.host,onChange:v=>f("nntp",{...n.nntp,host:v.target.value})})]}),(0,w.jsxs)("label",{children:[i("\u7AEF\u53E3","Port"),(0,w.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:v=>f("nntp",{...n.nntp,port:Number(v.target.value)})})]}),(0,w.jsxs)("label",{className:"kp-check",children:[(0,w.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:v=>f("nntp",{...n.nntp,tls:v.target.checked})}),"TLS"]}),(0,w.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(v=>(0,w.jsxs)("button",{disabled:F,onClick:()=>x("lore-"+v),children:[i("\u6D4B\u8BD5 ","Test "),v.toUpperCase()]},v))}),C&&(0,w.jsx)("p",{role:"status",children:C})]})]})]})]}),k&&(0,w.jsx)("p",{className:"kp-notice",role:"alert",children:k}),(0,w.jsxs)("footer",{children:[(0,w.jsx)("button",{onClick:e,children:i("\u53D6\u6D88","Cancel")}),(0,w.jsx)("button",{className:"kp-primary",onClick:P,disabled:D||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:i("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function En({box:r,t,close:a}){let i=Ft(r.draft),[e,n]=(0,Ce.useState)(i.text),[s,o]=(0,Ce.useState)(i.author),[c,l]=(0,Ce.useState)(i.type),[u,m]=(0,Ce.useState)(i.since),[d,h]=(0,Ce.useState)(r.scope),[k,L]=(0,Ce.useState)(r.filter),[D,N]=(0,Ce.useState)(r.mode),{views:C,setViews:O}=r,[F,M]=(0,Ce.useState)(""),[j,R]=(0,Ce.useState)(""),f=Gt({text:e,author:s,type:c,since:u});function b(){r.setMode(D),r.applyQuery(f),r.setScope(d),r.setFilter(k),a()}async function P(){try{let x=await ce("views.save",{name:F,query:f||"since:1970-01-01",mode:D,scope:d,readFilter:k});$e("view/"+x.view.id,{scope:d,readFilter:k,query:f}),O(Wt(x.views)),M("")}catch(x){R(pe(x,t))}}return(0,w.jsxs)(zt,{title:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:a,children:[(0,w.jsxs)("div",{className:"kp-form",children:[(0,w.jsxs)("label",{children:[t("\u663E\u793A\u65B9\u5F0F","Group by"),(0,w.jsxs)("select",{value:D,onChange:x=>N(x.target.value),children:[(0,w.jsx)("option",{value:"topic",children:t("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,w.jsx)("option",{value:"mail",children:t("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,w.jsx)("option",{value:"patch",children:t("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,w.jsxs)("details",{open:!!e,children:[(0,w.jsx)(He,{children:t("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,w.jsxs)("label",{children:[t("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,w.jsx)("input",{value:e,onChange:x=>n(x.target.value)})]})]}),(0,w.jsxs)("label",{children:[t("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,w.jsx)("input",{value:s,onChange:x=>o(x.target.value)})]}),(0,w.jsxs)("div",{className:"kp-two",children:[(0,w.jsxs)("label",{children:[t("\u7C7B\u578B","Type"),(0,w.jsxs)("select",{value:c,onChange:x=>l(x.target.value),children:[(0,w.jsx)("option",{value:"",children:t("\u5168\u90E8","All")}),(0,w.jsx)("option",{value:"patch",children:"Patch"}),(0,w.jsx)("option",{value:"rfc",children:"RFC"}),(0,w.jsx)("option",{value:"pull",children:"Pull request"}),(0,w.jsx)("option",{value:"discuss",children:t("\u8BA8\u8BBA","Discussion")})]})]}),(0,w.jsxs)("label",{children:[t("\u65F6\u95F4\u8303\u56F4","Date range"),(0,w.jsxs)("select",{value:u,onChange:x=>m(x.target.value),children:[(0,w.jsx)("option",{value:"",children:t("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(x=>(0,w.jsx)("option",{value:x+"d",children:t("\u8FC7\u53BB "+x+" \u5929","Last "+x+" days")},x))]})]})]}),(0,w.jsxs)("details",{children:[(0,w.jsxs)(He,{children:[t("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",C.length]}),!C.length&&(0,w.jsx)("p",{className:"kp-muted",children:t("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,w.jsx)("ul",{className:"kp-subscriptions",children:C.map(x=>(0,w.jsxs)("li",{children:[(0,w.jsx)("button",{onClick:()=>{let v=Ft(x.query);n(v.text),o(v.author),l(v.type),m(v.since),h(x.scope??""),L(x.readFilter??"all"),x.mode&&N(x.mode)},children:x.name}),(0,w.jsx)("button",{title:t("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":t("\u5220\u9664\u89C6\u56FE ","Delete view ")+x.name,onClick:async()=>{try{let v=await ce("views.remove",{id:x.id});O(Wt(v.views)),$e("view/"+x.id,{})}catch(v){R(pe(v,t))}},children:(0,w.jsx)(q,{name:"trash",size:14})})]},x.id))}),(0,w.jsxs)("label",{children:[t("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,w.jsxs)("span",{className:"kp-input-pair",children:[(0,w.jsx)("input",{value:F,placeholder:t("\u89C6\u56FE\u540D\u79F0","View name"),onChange:x=>M(x.target.value)}),(0,w.jsx)("button",{onClick:P,disabled:!F.trim(),children:t("\u4FDD\u5B58","Save")})]})]})]}),j&&(0,w.jsx)("p",{className:"kp-notice",children:j})]}),(0,w.jsxs)("footer",{children:[(0,w.jsx)("button",{onClick:()=>{n(""),o(""),l(""),m(""),N("topic"),h(""),L("all")},children:t("\u91CD\u7F6E","Reset")}),(0,w.jsx)("button",{className:"kp-primary",onClick:b,children:t("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var Ue=require("react");function on(r,t=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,t-r*864e5),to:t}}var Cr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Pt(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(t=>!Cr.has(t)&&!/^v?\d+$/.test(t)))]}function Dn(r,t){let a=new Set(Pt([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),i=t.flatMap(Pt).filter(n=>a.has(n)),e=(r.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Pt);return[...new Set([...i.slice(0,3),...e.slice(0,2),...Pt(r.baseSubject)])].slice(0,7)}function Pn(r,t,a,i,e,n){let{from:s,to:o}=on(i,e),c=r.id.toLowerCase(),l=new Set([c,...(r.references||[]).map(h=>h.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),u=new Set(r.files||[]),m=new Set(Pt(r.baseSubject)),d=new Map;for(let h of t){let k=h.id.toLowerCase();if(!k||k===c||!Number.isFinite(h.date)||h.date<s||h.date>o)continue;let L=new Set(Pt(h.baseSubject+" "+(h.excerpt||""))),D=[...m].filter(M=>L.has(M)).length,N=n.filter(M=>L.has(M)),C=a.get(k);if(!C&&[...h.references||[],h.inReplyTo||"",h.id].some(M=>l.has(M.toLowerCase()))&&(C="thread"),!C&&r.seriesKey&&r.seriesKey===h.seriesKey&&(C="series"),!C&&h.files?.some(M=>u.has(M))&&(C="files"),!C&&m.size&&r.baseSubject.toLowerCase()===h.baseSubject.toLowerCase()&&(C="subject"),!C&&(D>=2||N.some(M=>/[_\d]/.test(M))&&(D||N.length>=2))&&(C="terms"),!C)continue;let O={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[C]+Math.min(D,8),F=d.get(k);(!F||F.score<O||F.score===O&&!F.source.mail.excerpt&&h.excerpt)&&d.set(k,{source:{mail:h,reason:C},score:O})}return[...d.values()].sort((h,k)=>k.score-h.score||k.source.mail.date-h.source.mail.date||h.source.mail.id.localeCompare(k.source.mail.id)).map(h=>h.source)}var ke=require("react");function Lr(r){let t=r.trim();if(/^https?:\/\//i.test(t)||/^mailto:/i.test(t))return t}function wt(r,t=""){let a=[],i=r,e=0,n=s=>{s!==""&&a.push(s)};for(;i.length>0;){let s=/`([^`]+)`/.exec(i),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(i),c=/\*\*([^*]+)\*\*/.exec(i),l=/(?:^|[^*])\*([^*\n]+)\*/.exec(i),u=[];if(s&&u.push({start:s.index,len:s[0].length,type:"code",match:s}),o&&u.push({start:o.index,len:o[0].length,type:"link",match:o}),c&&u.push({start:c.index,len:c[0].length,type:"bold",match:c}),l){let h=l[0].startsWith("*")?l.index:l.index+1,k=l[0].replace(/^[^*]/,"");u.push({start:h,len:k.length,type:"italic",match:{...l,0:k}})}if(u.length===0){n(i);break}u.sort((h,k)=>h.start-k.start||h.len-k.len);let m=u[0];n(i.slice(0,m.start));let d=`${t}-${e++}`;if(m.type==="code")a.push((0,ke.createElement)("code",{key:d},m.match[1]));else if(m.type==="link"){let h=Lr(m.match[2]);h!==void 0?a.push((0,ke.createElement)("a",{key:d,href:h,target:"_blank",rel:"noopener noreferrer nofollow"},...wt(m.match[1],d))):a.push(m.match[1])}else m.type==="bold"?a.push((0,ke.createElement)("strong",{key:d},...wt(m.match[1],d))):m.type==="italic"&&a.push((0,ke.createElement)("em",{key:d},...wt(m.match[1],d)));i=i.slice(m.start+m.len)}return a}function sn(r){let t=r.replace(/\r\n?/g,`
`).split(`
`),a=[],i=0,e=0;for(;i<t.length;){let n=t[i];if(n.trim()===""){i+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(n.trim());if(s!==null){let u=[];for(i+=1;i<t.length&&!/^```\s*$/.test(t[i].trim());)u.push(t[i]),i+=1;i<t.length&&(i+=1),a.push((0,ke.createElement)("pre",{key:`code-${e++}`},(0,ke.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},u.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(n);if(o!==null){a.push((0,ke.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...wt(o[2],`h${e}`))),i+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(n)){a.push((0,ke.createElement)("hr",{key:`hr-${e++}`})),i+=1;continue}if(/^>\s?/.test(n)){let u=[];for(;i<t.length&&/^>\s?/.test(t[i]);)u.push(t[i].replace(/^>\s?/,"")),i+=1;a.push((0,ke.createElement)("blockquote",{key:`q-${e++}`},...sn(u.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(n)){let u=/^\s*\d+[.)]\s+/.test(n),m=[];for(;i<t.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[i]);){let d=t[i].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),h=`li-${e++}`,k=[];for(i+=1;i<t.length&&/^\s{2,}/.test(t[i])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[i]);)k.push(t[i].replace(/^\s{2,}/,"")),i+=1;m.push((0,ke.createElement)("li",{key:h},...wt(d,h),...k.length>0?[(0,ke.createElement)(ke.Fragment,{key:`${h}-n`},...sn(k.join(`
`)))]:[]))}a.push((0,ke.createElement)(u?"ol":"ul",{key:`list-${e++}`},...m));continue}if(/^\s*\|.*\|\s*$/.test(n)&&i+1<t.length&&/^\s*\|[\s:|-]+\|\s*$/.test(t[i+1])){let u=n.trim().replace(/^\||\|$/g,"").split("|").map(d=>d.trim());i+=2;let m=[];for(;i<t.length&&/^\s*\|.*\|\s*$/.test(t[i]);){let d=t[i].trim().replace(/^\||\|$/g,"").split("|").map(h=>h.trim());m.push((0,ke.createElement)("tr",{key:`tr-${e++}`},...d.map((h,k)=>(0,ke.createElement)("td",{key:k},...wt(h,`td-${e}-${k}`))))),i+=1}a.push((0,ke.createElement)("table",{key:`table-${e++}`},(0,ke.createElement)("thead",null,(0,ke.createElement)("tr",null,...u.map((d,h)=>(0,ke.createElement)("th",{key:h},...wt(d,`th-${h}`))))),(0,ke.createElement)("tbody",null,...m)));continue}let c=[];for(;i<t.length&&t[i].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(t[i]);)c.push(t[i]),i+=1;c.length||c.push(t[i++]);let l=`p-${e++}`;a.push((0,ke.createElement)("p",{key:l},...wt(c.join(`
`),l)))}return a}function Jt({text:r,className:t=""}){return r?(0,ke.createElement)("div",{className:`lr-md ${t}`.trim()},...sn(r)):null}var be=require("react/jsx-runtime"),An={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function jn({data:r,lists:t,language:a,locale:i,budget:e,t:n,open:s}){let[o,c]=(0,Ue.useState)(()=>String(tt("timeline-days",7))),[l,u]=(0,Ue.useState)(!1),[m,d]=(0,Ue.useState)(""),[h,k]=(0,Ue.useState)(""),[L,D]=(0,Ue.useState)([]),[N,C]=(0,Ue.useState)(0),[O,F]=(0,Ue.useState)([]),[M,j]=(0,Ue.useState)(""),[R,f]=(0,Ue.useState)(""),b=(0,Ue.useRef)();(0,Ue.useEffect)(()=>()=>b.current?.abort(),[]);let P=Number(o),x=Number.isSafeInteger(P)&&P>=1;async function v(){if(!x||b.current)return;let S=new AbortController;b.current=S;let K=Date.now(),J=on(P,K),E=r.mail??r.summary,G=[...new Set([E.list,...t].filter(Boolean))],je=new Map,le=[];function Qe(Te,We){for(let Ae of Te)je.set(Ae.id.toLowerCase(),We),le.push(Ae)}function Me(Te){S.signal.aborted||D(We=>[...We,Te])}function Se(){S.signal.throwIfAborted()}async function Ye(Te,We){let Ae="";if(await Et(Te,{onDelta:Ge=>{S.signal.aborted||We(Ge)},onError:Ge=>{Ae=Ge.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},S.signal),Se(),Ae)throw Error(Ae)}$e("timeline-days",P),u(!0),d(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),j(""),F([]),C(0),D([]),k(""),f(bt(J.from,i)+" \u2014 "+bt(J.to,i));try{Qe(r.thread?.flat.map(A=>A.summary)??[],"thread"),Qe(r.seriesParts??[],"series");for(let A of r.revisions?.items??[])je.set(A.id.toLowerCase(),"revision"),le.push({...E,id:A.id,date:A.date,subject:A.subject,baseSubject:A.subject,fromName:A.author,excerpt:void 0,files:void 0});let Te="";try{await Ye({mailId:E.id,language:a,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},A=>{Te+=A})}catch{Se(),Me(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let We=[];try{let A=JSON.parse(Te.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(A)&&(We=A.filter(Q=>typeof Q=="string"))}catch{}let Ae=Dn(E,We),Ge="since:"+new Date(J.from).toISOString().slice(0,10),rt=Ae.map(A=>"subject:"+A),dt=[...rt,...(E.files||[]).slice(0,3).map(A=>'path:"'+A.replace(/["()]/g," ")+'"')],ut=A=>A.map(Q=>"("+Ge+" "+Q+")").join(" OR ");if(d(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),dt.length)try{let A;for(let Q=0;Q<3;Q++){let ue=await ce("list.query",{mode:"mail",limit:200,query:ut(dt),cursor:A,includeNew:!0,loadOlder:!1},S.signal);Se();for(let re of ue.items)re.kind==="mail"&&le.push(re.summary);if(ue.items.length<200||!ue.nextCursor||A===ue.nextCursor)break;A=ue.nextCursor}}catch(A){Se(),Me(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+pe(A,n))}try{let A=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await ce("thread.load",{id:E.id,fetchRemote:!0},S.signal);Se(),Qe(A.thread?.flat.map(Q=>Q.summary)??[],"thread"),A.error&&Me(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+A.error)}catch(A){Se(),Me(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+pe(A,n))}if(rt.length)for(let A of G){d(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+A+"\u2026");try{let Q=0;for(let ue=0;ue<2;ue++){let re=await ce("search.remote",{lists:[A],query:ut(rt),limit:100,offset:Q},S.signal);if(Se(),le.push(...re.items.map(_e=>_e.summary)),re.error){Me(A+" \xB7 "+re.error);break}if(re.nextOffset===void 0||re.nextOffset<=Q)break;ue===1&&Me(A+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),Q=re.nextOffset}}catch(Q){Se(),Me(A+" \xB7 "+pe(Q,n))}}Se();let xe=Pn(E,le,je,P,K,Ae);C(xe.length);for(let A of xe.filter(Q=>!Q.mail.excerpt?.trim()).slice(0,4))try{let Q=await et({id:A.mail.id,fetch:!0},S.signal);if(Se(),Q.mail){let ue=Q.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(re=>!/^>|^Signed-off-by:|^-- $/.test(re)).join(" ").trim();A.mail={...A.mail,excerpt:ue.slice(0,350)}}}catch{Se()}let ze=Math.min(19e3,Math.floor((e||24e3)*.24)),ae=0,oe=[],fe=A=>JSON.stringify({date:new Date(A.mail.date).toISOString(),id:A.mail.id,from:A.mail.fromName,subject:A.mail.subject,relation:A.reason,excerpt:(A.mail.excerpt||"").slice(0,350)});for(let A of xe){let Q=fe(A).length+1;if(!(Q+ae>ze)&&(oe.push(A),ae+=Q,oe.length===16))break}if(oe.sort((A,Q)=>A.mail.date-Q.mail.date||A.mail.id.localeCompare(Q.mail.id)),F(oe),!oe.length){d(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}d(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await Ye({mailId:E.id,action:"custom",scope:"selection",language:a,selectionText:oe.map(fe).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(J.from).toISOString()+" to "+new Date(K).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},A=>j(Q=>Q+A)),d("")}catch(Te){S.signal.aborted||(k(pe(Te,n)),d(""))}finally{b.current===S&&(b.current=void 0,S.signal.aborted||u(!1))}}function I(){b.current?.abort(),b.current=void 0,u(!1),d(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,be.jsxs)("section",{className:"kp-timeline",children:[(0,be.jsxs)("form",{className:"kp-tools",onSubmit:S=>{S.preventDefault(),v()},children:[(0,be.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,be.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:l,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:S=>c(S.target.value)})," ",n("\u5929","days")]}),(0,be.jsxs)("button",{type:"submit",disabled:l||!x,children:[(0,be.jsx)(q,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),l&&(0,be.jsx)("button",{type:"button",onClick:I,children:n("\u505C\u6B62","Stop")})]}),(0,be.jsx)("small",{children:R||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),m&&(0,be.jsx)("p",{role:"status",children:m}),h&&(0,be.jsx)("p",{className:"kp-notice",role:"alert",children:h}),!!L.length&&(0,be.jsxs)("details",{children:[(0,be.jsxs)(He,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",L.length,")"]}),L.map((S,K)=>(0,be.jsx)("p",{children:S},K))]}),M&&(0,be.jsx)("div",{onClick:S=>{let K=S.target.closest("a");if(!K)return;let J=new URL(K.href);if(J.hostname!=="lore.kernel.org")return;let E="";try{E=decodeURIComponent(J.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let G=O.find(je=>je.mail.id===E);G&&(S.preventDefault(),s(E,G.mail.subject))},children:(0,be.jsx)(Jt,{text:M})}),!!O.length&&(0,be.jsxs)("div",{className:"kp-related",children:[(0,be.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",O.length," / ",N]}),O.map(({mail:S,reason:K})=>(0,be.jsxs)("button",{onClick:()=>s(S.id,S.baseSubject),children:[(0,be.jsx)("time",{children:bt(S.date,i)}),(0,be.jsx)("span",{children:S.baseSubject}),(0,be.jsx)("small",{children:n(An[K][0],An[K][1])})]},S.id))]})]})}var ie=require("react");function Ct(r){let t=r.bodyText.replace(/\r\n?/g,`
`),i=(r.patch.files.length?t.split(/^(?:diff --git |--- a\/)/m)[0]:t).split(`
`),e=[];for(let n=0;n<i.length;){if(!i[n].trim()||/^---\s*$/.test(i[n])){n++;continue}let s=i[n];if(/^--\s*$/.test(s)){e.push({kind:"signature",text:i.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(s)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(s)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(s.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(s)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(s)&&(o="code");let c=n++;for(;n<i.length&&i[n].trim();){let l=i[n];if(/^---?\s*$/.test(l)||o==="quote"!==/^>/.test(l)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(l)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(l))break;n++}e.push({kind:o,text:i.slice(c,n).join(`
`)})}return e}var Lt=require("react");var Sr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Tr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Nr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function ln(r,t=!0){let a=r.trim().toLowerCase();return!!(a.startsWith("http://")||a.startsWith("https://")||t&&a.startsWith("mailto:"))}function zn(r,t){let a=0,i=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),s=(c,l)=>{if(c.nodeType===Node.TEXT_NODE){l.appendChild(n.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let u=c,m=u.tagName.toLowerCase();if(Tr.has(m))return;if(m==="img"){i+=1;let k=u.getAttribute("src")??"",L=u.getAttribute("alt")??"",D=/^https?:\/\//i.test(k.trim());if(!t.allowRemoteImages||!ln(k,!1)||!D){a+=1;let C=n.createElement("span");C.setAttribute("class","lr-img-blocked"),C.textContent=t.blockedLabel(L),l.appendChild(C);return}let N=n.createElement("img");N.setAttribute("src",k.trim()),N.setAttribute("alt",L.slice(0,200)),N.setAttribute("loading","lazy"),N.setAttribute("referrerpolicy","no-referrer"),l.appendChild(N);return}if(!Sr.has(m)){for(let k of Array.from(u.childNodes))s(k,l);return}let d=n.createElement(m),h=Nr[m];if(h!==void 0)for(let k of Array.from(u.attributes)){let L=k.name.toLowerCase();if(!L.startsWith("on")&&h.has(L)){if(L==="href"||L==="src"){m==="a"&&ln(k.value,!0)&&d.setAttribute("href",k.value.trim()),m==="img"&&ln(k.value,!1)&&d.setAttribute("src",k.value.trim());continue}if(L==="colspan"||L==="rowspan"||L==="span"||L==="start"){let D=Number(k.value);Number.isFinite(D)&&D>=1&&D<=100&&d.setAttribute(L,String(Math.floor(D)));continue}d.setAttribute(L,k.value.slice(0,500))}}m==="a"&&d.getAttribute("href")!==void 0&&(d.setAttribute("target","_blank"),d.setAttribute("rel","noopener noreferrer nofollow"));for(let k of Array.from(u.childNodes))s(k,d);l.appendChild(d)},o=e.body;if(o!==null)for(let c of Array.from(o.childNodes))s(c,n.body);return{html:n.body?.innerHTML??"",blockedImages:a,totalImages:i}}var _=require("react/jsx-runtime");function Ot(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((t,a)=>{if(!/^https?:\/\//.test(t))return t;let i=t.replace(/[.,;]+$/,"");return(0,_.jsxs)("span",{children:[(0,_.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:i}),t.slice(i.length)]},a)})}function Rr({text:r}){let t=new Map,a,i;return(0,_.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,n)=>{let s=e.match(/^(?:> ?)+/)?.[0]||"",o=s.split(">").length-1,c=e.slice(s.length);for(let d of t.keys())d>o&&t.delete(d);a!==void 0&&o<a&&(a=void 0),/^--\s*$/.test(c)&&(a=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(i=o),i!==void 0&&(o<i||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(i=void 0);let l=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],u=t.get(o);u&&c.trim().startsWith(u)?t.delete(o):!u&&l&&t.set(o,l);let m=!!(u||l)||a!==void 0||i!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,_.jsxs)(Lt.Fragment,{children:[n>0&&`
`,s,m?(0,_.jsx)("span",{translate:"no",children:Ot(c)}):c.split(/(`[^`]+`)/).map((d,h)=>d.startsWith("`")?(0,_.jsx)("code",{children:d},h):(0,_.jsx)(Lt.Fragment,{children:Ot(d)},h))]},n)})})}function qn({mail:r,images:t,t:a,matches:i}){let e=(0,Lt.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?zn(r.bodyHtml,{allowRemoteImages:t,blockedLabel:()=>a("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,t,a]);return e?(0,_.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,_.jsx)("div",{className:"kp-prose",children:Ct(r).map((n,s)=>{let o=Ot(n.text);return n.kind==="quote"||n.kind==="signature"?(0,_.jsxs)("details",{"data-paragraph":s,className:"kp-fold",children:[(0,_.jsx)(He,{children:n.kind==="quote"?a("\u5F15\u7528\u90AE\u4EF6","Quoted message"):a("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,_.jsx)("div",{className:"kp-review-slot","data-slot":s,translate:"no",children:i?.map((c,l)=>c.index===s&&(0,_.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":l,children:[(0,_.jsx)(q,{name:"diff",size:13})," ",a("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},l))}),n.kind==="quote"?(0,_.jsx)(Rr,{text:n.text}):(0,_.jsx)("pre",{children:o})]},s):n.kind==="code"?(0,_.jsx)("pre",{"data-paragraph":s,children:o},s):n.kind==="list"?(0,_.jsx)("ul",{"data-paragraph":s,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,l)=>(0,_.jsx)("li",{children:Ot(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},l))},s):n.kind==="changelog"?(0,_.jsx)("blockquote",{"data-paragraph":s,"data-change-note":!0,children:o},s):(0,_.jsx)("p",{"data-paragraph":s,children:Ot(n.text.replace(/\n/g," "))},s)})})}function Hn({mail:r,parts:t,select:a,showFile:i,t:e}){let[n,s]=(0,Lt.useState)(!1),[o,c]=(0,Lt.useState)(!1),l=t.findIndex(d=>d.id===r.id),u=r.patch.files,m=Math.max(1,...u.map(d=>d.additions+d.deletions));return(0,_.jsxs)(_.Fragment,{children:[t.length>1&&(0,_.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,_.jsxs)(He,{children:[(0,_.jsx)(q,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,_.jsx)("small",{children:t.length})]}),(0,_.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,l+1)," / ",t.length,(0,_.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([d,h])=>{let k=t[l+Number(d)];return(0,_.jsx)("button",{disabled:!k,onClick:()=>a(k),children:h},d)})]}),t.map((d,h)=>(0,_.jsx)(mt,{open:n||t.length<=5||h===0||Math.abs(h-Math.max(l,1))<=1,children:(0,_.jsxs)("button",{disabled:d.id===r.id,onClick:()=>a(d),children:[(0,_.jsx)("code",{children:d.isCover?"00":String(d.patchIndex??"\u2013").padStart(2,"0")}),(0,_.jsx)("span",{children:d.baseSubject}),(0,_.jsx)(q,{name:"right",size:12})]})},d.id)),t.length>5&&(0,_.jsx)(jt,{expanded:n,onClick:()=>s(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),u.length>0&&(0,_.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,_.jsxs)(He,{children:[(0,_.jsx)(q,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,_.jsxs)("small",{children:[u.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),u.map((d,h)=>(0,_.jsx)(mt,{open:o||h<5,children:(0,_.jsxs)("button",{onClick:()=>i(d.path),children:[(0,_.jsx)("span",{className:"kp-path",children:d.path}),(0,_.jsxs)("small",{className:"kp-plus",children:["+",d.additions]}),(0,_.jsxs)("small",{className:"kp-minus",children:["\u2212",d.deletions]}),(0,_.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,_.jsx)("i",{style:{width:100*d.additions/m+"%"}}),(0,_.jsx)("b",{style:{width:100*d.deletions/m+"%"}})]})]})},d.path)),u.length>5&&(0,_.jsx)(jt,{expanded:o,onClick:()=>c(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var nt=require("react");var Bt=class{diff(t,a,i={}){let e;typeof i=="function"?(e=i,i={}):"callback"in i&&(e=i.callback);let n=this.castInput(t,i),s=this.castInput(a,i),o=this.removeEmpty(this.tokenize(n,i)),c=this.removeEmpty(this.tokenize(s,i));return this.diffWithOptionsObj(o,c,i,e)}diffWithOptionsObj(t,a,i,e){var n;let s=C=>{if(C=this.postProcess(C,i),e){setTimeout(function(){e(C)},0);return}else return C},o=a.length,c=t.length,l=1,u=o+c;i.maxEditLength!=null&&(u=Math.min(u,i.maxEditLength));let m=(n=i.timeout)!==null&&n!==void 0?n:1/0,d=Date.now()+m,h=[{oldPos:-1,lastComponent:void 0}],k=this.extractCommon(h[0],a,t,0,i);if(h[0].oldPos+1>=c&&k+1>=o)return s(this.buildValues(h[0].lastComponent,a,t));let L=-1/0,D=1/0,N=()=>{for(let C=Math.max(L,-l);C<=Math.min(D,l);C+=2){let O,F=h[C-1],M=h[C+1];F&&(h[C-1]=void 0);let j=!1;if(M){let f=M.oldPos-C;j=M&&0<=f&&f<o}let R=F&&F.oldPos+1<c;if(!j&&!R){h[C]=void 0;continue}if(!R||j&&F.oldPos<M.oldPos?O=this.addToPath(M,!0,!1,0,i):O=this.addToPath(F,!1,!0,1,i),k=this.extractCommon(O,a,t,C,i),O.oldPos+1>=c&&k+1>=o)return s(this.buildValues(O.lastComponent,a,t))||!0;h[C]=O,O.oldPos+1>=c&&(D=Math.min(D,C-1)),k+1>=o&&(L=Math.max(L,C+1))}l++};if(e)(function C(){setTimeout(function(){if(l>u||Date.now()>d)return e(void 0);N()||C()},0)})();else for(;l<=u&&Date.now()<=d;){let C=N();if(C)return C}}addToPath(t,a,i,e,n){let s=t.lastComponent;return s&&!n.oneChangePerToken&&s.added===a&&s.removed===i?{oldPos:t.oldPos+e,lastComponent:{count:s.count+1,added:a,removed:i,previousComponent:s.previousComponent}}:{oldPos:t.oldPos+e,lastComponent:{count:1,added:a,removed:i,previousComponent:s}}}extractCommon(t,a,i,e,n){let s=a.length,o=i.length,c=t.oldPos,l=c-e,u=0;for(;l+1<s&&c+1<o&&this.equals(i[c+1],a[l+1],n);)l++,c++,u++,n.oneChangePerToken&&(t.lastComponent={count:1,previousComponent:t.lastComponent,added:!1,removed:!1});return u&&!n.oneChangePerToken&&(t.lastComponent={count:u,previousComponent:t.lastComponent,added:!1,removed:!1}),t.oldPos=c,l}equals(t,a,i){return i.comparator?i.comparator(t,a):t===a||!!i.ignoreCase&&t.toLowerCase()===a.toLowerCase()}removeEmpty(t){let a=[];for(let i=0;i<t.length;i++)t[i]&&a.push(t[i]);return a}castInput(t,a){return t}tokenize(t,a){return Array.from(t)}join(t){return t.join("")}postProcess(t,a){return t}get useLongestToken(){return!1}buildValues(t,a,i){let e=[],n;for(;t;)e.push(t),n=t.previousComponent,delete t.previousComponent,t=n;e.reverse();let s=e.length,o=0,c=0,l=0;for(;o<s;o++){let u=e[o];if(u.removed)u.value=this.join(i.slice(l,l+u.count)),l+=u.count;else{if(!u.added&&this.useLongestToken){let m=a.slice(c,c+u.count);m=m.map(function(d,h){let k=i[l+h];return k.length>d.length?k:d}),u.value=this.join(m)}else u.value=this.join(a.slice(c,c+u.count));c+=u.count,u.added||(l+=u.count)}}return e}};var cn=class extends Bt{constructor(){super(...arguments),this.tokenize=Ir}equals(t,a,i){return i.ignoreWhitespace?((!i.newlineIsToken||!t.includes(`
`))&&(t=t.trim()),(!i.newlineIsToken||!a.includes(`
`))&&(a=a.trim())):i.ignoreNewlineAtEof&&!i.newlineIsToken&&(t.endsWith(`
`)&&(t=t.slice(0,-1)),a.endsWith(`
`)&&(a=a.slice(0,-1))),super.equals(t,a,i)}},Fn=new cn;function pn(r,t,a){return Fn.diff(r,t,a)}function Ir(r,t){t.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let a=[],i=r.split(/(\n|\r\n)/);i[i.length-1]||i.pop();for(let e=0;e<i.length;e++){let n=i[e];e%2&&!t.newlineIsToken?a[a.length-1]+=n:a.push(n)}return a}var se=require("react/jsx-runtime");async function Wn(r,t,a){let i=await et({id:r,fetch:!0},t);if(!i.mail)throw Error(i.error||a("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=i.summary.patchTotal||1,n=u=>new Map(u.filter(m=>m.patchIndex&&!m.isCover).map(m=>[m.patchIndex,m])),s=n(i.seriesParts||[]);(e>1||i.summary.isCover)&&s.size<e&&(await ce("thread.load",{id:r,fetchRemote:!0},t),i=await et({id:r,fetch:!1},t),s=n(i.seriesParts||[]));let o=e===1&&!i.summary.isCover?[r]:Array.from({length:e},(u,m)=>s.get(m+1)?.id),c=o.flatMap((u,m)=>u?[]:[m+1]);if(c.length)throw Error(a("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let l=new Map;for(let u of o){let m=u===r?i.mail:(await et({id:u,fetch:!0},t)).mail;if(!m?.patch.files.length||m.patch.truncated)throw Error(a("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+u);for(let d of m.patch.files){if(d.isBinary)throw Error(a("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+d.path);let h=[...d.headerLines,...d.hunks.flatMap(k=>["@@ -"+k.oldStart+","+k.oldLines+" +"+k.newStart+","+k.newLines+" @@ "+k.header,...k.lines.map(L=>L.type+L.text)])];l.set(d.path,(l.get(d.path)||"")+h.join(`
`)+`
`)}}return l}function On({compareFrom:r,mail:t,items:a,t:i,select:e,original:n}){let s=a.filter(M=>M.id!==t.id&&M.version!==t.patchVersion).sort((M,j)=>(j.version??0)-(M.version??0)),[o,c]=(0,nt.useState)(r||s[0]?.id||""),[l,u]=(0,nt.useState)(),[m,d]=(0,nt.useState)(!1),[h,k]=(0,nt.useState)(""),[L,D]=(0,nt.useState)(""),N=(0,nt.useRef)();(0,nt.useEffect)(()=>()=>N.current?.abort(),[]),(0,nt.useEffect)(()=>{r&&s.some(M=>M.id===r)&&C()},[r]);async function C(){let M=new AbortController;N.current=M,d(!0),u(void 0),k("");try{let j=await Wn(o,M.signal,i),R=await Wn(t.id,M.signal,i);M.signal.aborted||(u([j,R]),D([...new Set([...j.keys(),...R.keys()])].find(f=>j.get(f)!==R.get(f))||""))}catch(j){M.signal.aborted||k(pe(j,i))}finally{M.signal.aborted||d(!1)}}let O=(0,nt.useMemo)(()=>l&&L?pn(l[0].get(L)||"",l[1].get(L)||"",{timeout:350}):void 0,[l,L]),F=Ct(t).filter(M=>M.kind==="changelog");return(0,se.jsxs)("section",{className:"kp-document",children:[(0,se.jsx)("div",{className:"kp-section-head",children:(0,se.jsx)("h3",{children:i("\u7248\u672C\u8BB0\u5F55","Revision history")})}),F.length>0?(0,se.jsxs)("div",{className:"kp-rev-note",children:[(0,se.jsx)("strong",{children:i("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author\u2019s change notes")}),F.map((M,j)=>(0,se.jsx)("pre",{children:M.text},j)),(0,se.jsx)("button",{onClick:n,children:i("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,se.jsx)("p",{className:"kp-muted",children:i("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,se.jsx)("div",{className:"kp-related",children:a.map(M=>(0,se.jsxs)("button",{disabled:M.id===t.id,onClick:()=>e(M.id,M.subject),children:[(0,se.jsxs)("code",{children:["v",M.version??"?"]}),(0,se.jsx)("span",{children:M.subject})]},M.id))}),s.length?(0,se.jsxs)("div",{className:"kp-tools",children:[(0,se.jsx)("select",{"aria-label":i("\u5BF9\u7167\u7248\u672C","Compare revision"),disabled:m,value:o,onChange:M=>{u(void 0),k(""),c(M.target.value)},children:s.map(M=>(0,se.jsxs)("option",{value:M.id,children:["v",M.version," \u2192 v",t.patchVersion]},M.id))}),(0,se.jsx)("button",{disabled:m,onClick:C,children:m?i("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):i("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}):(0,se.jsx)("p",{children:i("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),h&&(0,se.jsx)("p",{role:"alert",className:"kp-notice",children:h}),l&&(L?(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("label",{children:[i("\u6709\u53D8\u5316\u7684\u6587\u4EF6","Changed file")," ",(0,se.jsx)("select",{value:L,onChange:M=>D(M.target.value),children:[...new Set([...l[0].keys(),...l[1].keys()])].filter(M=>l[0].get(M)!==l[1].get(M)).map(M=>(0,se.jsx)("option",{children:M},M))})]}),O?(0,se.jsx)("pre",{className:"kp-rev-code",children:O.map((M,j)=>(0,se.jsx)("span",{"data-side":M.added?"new":M.removed?"old":"both",children:M.value},j))}):(0,se.jsx)("p",{children:i("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,se.jsx)("p",{children:i("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Ve=require("react");function dn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*Xt(r,t,{language:a,budget:i,t:e},n){let s=dn(i),o=!1;for(let c=0;c<r.length&&!n.aborted;){let l=[],u=0;for(let L=c;L<r.length;L++){let D="[[P"+(l.length+1)+`]]
`+r[L];if(l.length&&(o||u+D.length+2>s))break;l.push(D),u+=D.length+2}let m="",d="";if(await Et({mailId:t,action:"translate",scope:"selection",language:a,selectionText:l.join(`

`),question:"Translate each numbered passage under USER SELECTED CODE/TEXT, including quoted correspondence. Adjacent passages may continue the same sentence. Preserve the original order, line breaks, indentation, list markers and technical identifiers. Return exactly one [[Pn]] and its translation per passage. The page restores quote prefixes and formatting. Do not add quote markers, Markdown, explanations or original text alongside the translation."},{onDelta:L=>{m+=L},onError:L=>{d=L.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(d)throw Error(d);let h=[...m.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],k=h.map(L=>L[2].trim());if(h.length!==l.length||h.some((L,D)=>Number(L[1])!==D+1)||k.some(L=>!L)){if(l.length>1){o=!0;continue}let L=m.replace(/\[\[P\d+\]\]/g,"").trim();if(!L)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));k=[L]}yield{offset:c,values:k},c+=k.length}}var Mt=require("react");function Bn(r){return r.split(`
`).some(t=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(t))}function $n(r,t){let a=[],i,e,n=[];function s(){let o=n;if(n=[],!o.length||!o.some(l=>/[\w]{3}/.test(l)&&(/^[+-]/.test(l)||/[();{}]|->/.test(l))))return;let c;for(let l of t)if(!(i&&i!==l.path&&i!==l.oldPath&&i!==l.newPath)){for(let u of l.hunks)if(!(e!==void 0&&u.newStart!==e))for(let m=0;m+o.length<=u.lines.length;m++){if(!o.every((k,L)=>{let D=u.lines[m+L];return k===D.type+D.text||!/^[+-]/.test(k)&&k===D.text}))continue;if(c)return;let d=u.lines[m+Math.max(0,o.findIndex(k=>/^[+-]/.test(k)))],h=d.type==="-"?d.oldNo:d.newNo;h!==void 0&&(c={path:l.path,line:h,side:d.type==="-"?"old":"new"})}}c&&a.push(c)}for(let o of r.split(`
`)){let c=/^> ?(.*)$/.exec(o)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){s();continue}let l=/^diff --git a\/.+ b\/(.+)$/.exec(c),u=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);l||u||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(s(),l&&(i=l[1],e=void 0),u&&(e=Number(u[1])),c.startsWith("+++ b/")&&(i=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?n.push(c):s()}return s(),a}function Vn(r,t){let a=(0,Mt.useMemo)(()=>{let s=[];for(let[o,c]of Ct(r).entries())if(c.kind==="quote")for(let l of c.text.split(`
`)){let u=l.match(/^(?:> ?)+/)?.[0]??"",m=u.split(">").length-1,d=s.at(-1),h="> "+l.slice(u.length);d?.index===o&&d.depth===m?d.lines.push(h):s.push({index:o,depth:m,lines:[h]})}return s.map(({index:o,depth:c,lines:l})=>({index:o,depth:c,text:l.join(`
`)})).filter(o=>Bn(o.text))},[r]),i=(0,Mt.useRef)(new Map),[e,n]=(0,Mt.useState)();return(0,Mt.useEffect)(()=>{if(!t||!a.length||e?.source===r)return;let s=new AbortController;async function o(){let c=[],l=new Set([r.id.toLowerCase()]),u=r,m=Math.max(...a.map(d=>d.depth));for(let d=1;d<=m;d++){let h=u.inReplyTo||u.references?.at(-1);if(!h||l.has(h.toLowerCase()))break;let k=h.toLowerCase();l.add(k);let L=i.current.get(k)??(await et({id:h,fetch:!0},s.signal)).mail;if(s.signal.aborted)return;if(!L||L.id.toLowerCase()!==k)break;if(i.current.set(k,L),L.isPatch&&!L.patch.truncated)for(let D of a.filter(N=>N.depth===d))for(let N of $n(D.text,L.patch.files))c.push({index:D.index,location:N,mail:L});u=L}s.signal.aborted||n({source:r,matches:c})}return o().catch(()=>{}),()=>s.abort()},[r,a,t,e]),e?.source===r?e.matches:Er}var Er=[];var Le=require("react/jsx-runtime");function Dr(r,t,a){t.replaceChildren(...Array.from(r.childNodes,n=>n.cloneNode(!0)));let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),e=[];for(;i.nextNode();){let n=i.currentNode,s=n.data;if(!(!s.trim()||!/\p{L}/u.test(s)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(s)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<s.length;){let c=Math.min(o+a-24,s.length);if(c<s.length){let l=s.lastIndexOf(" ",c);l>o+a/3&&(c=l+1)}s.slice(o,c).trim()&&e.push({node:n,original:s,start:o,end:c}),o=c}}return{passages:e,cursor:0}}function _n({mail:r,language:t,budget:a,visible:i,images:e,t:n,inspect:s},o){let c=(0,Ve.useRef)(null),l=(0,Ve.useRef)(null),u=(0,Ve.useRef)(),[m,d]=(0,Ve.useState)(0),[h,k]=(0,Ve.useState)(""),[L,D]=(0,Ve.useState)(0),N=dn(a);(0,Ve.useLayoutEffect)(()=>{u.current=void 0,d(0),k("")},[r,t,e,N]),(0,Ve.useLayoutEffect)(()=>{if(o&&!u.current&&c.current&&l.current&&(u.current=Dr(c.current,l.current,N),d(u.current.passages.length)),!u.current)return;let j=(o?c:l).current?.querySelectorAll("details"),R=(o?l:c).current?.querySelectorAll("details");j?.forEach((f,b)=>{R?.[b]&&(R[b].open=f.open)})},[r,e,t,N,o]),(0,Ve.useEffect)(()=>{if(!o||!i||!u.current)return;let j=u.current,R=new AbortController;async function f(){let b=j.passages.slice(j.cursor).map(P=>P.original.slice(P.start,P.end));for await(let{values:P}of Xt(b,r.id,{language:t,budget:a,t:n},R.signal)){if(R.signal.aborted)return;let x=new Set;P.forEach((v,I)=>{let S=j.passages[j.cursor+I],K=S.original.slice(S.start,S.end);S.translation=K.replace(/^(\s*)[\s\S]*?(\s*)$/,(J,E,G)=>E+v+G),x.add(S.node)});for(let v of x){let I=j.passages.filter(E=>E.node===v),S=0,K="",J=I[0].original;for(let E of I)K+=J.slice(S,E.start)+(E.translation??J.slice(E.start,E.end)),S=E.end;v.data=K+J.slice(S)}j.cursor+=P.length,d(j.passages.length-j.cursor)}}return f().catch(b=>{R.signal.aborted||k(pe(b,n))}),()=>R.abort()},[o,i,r,e,t,a,L,n]);let C=Vn(r,i);(0,Ve.useLayoutEffect)(()=>{if(!(!o||!l.current||!c.current))for(let j of l.current.querySelectorAll(".kp-review-slot")){let R=c.current.querySelector(`[data-slot="${j.dataset.slot}"]`);R&&j.replaceChildren(...Array.from(R.childNodes,f=>f.cloneNode(!0)))}},[C,o,r,e,t,N]);function O(j){let R=j.target.closest("button[data-review-index]"),f=R&&C[Number(R.dataset.reviewIndex)];R&&f&&s({mail:f.mail,location:f.location,origin:R})}let F=o&&!h&&m>0;return{content:(0,Le.jsxs)(Le.Fragment,{children:[o&&h&&(0,Le.jsxs)("div",{className:"kp-notice",role:"alert",children:[h,(0,Le.jsx)("button",{onClick:()=>{k(""),D(j=>j+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,Le.jsx)("div",{ref:c,hidden:o,onClick:O,children:(0,Le.jsx)(qn,{mail:r,images:e,t:n,matches:C})}),(0,Le.jsx)("div",{ref:l,hidden:!o,onClick:O})]}),running:F,readText:()=>(o?l:c).current?.innerText||""}}function Kn(r){let{content:t,running:a}=_n(r,r.translated);return(0,Le.jsxs)(Le.Fragment,{children:[a&&(0,Le.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),t]})}function Un(r){let{mail:t,t:a,notify:i}=r,[e,n]=(0,Ve.useState)(!1),{content:s,running:o,readText:c}=_n(r,e);return(0,Le.jsxs)("article",{className:"kp-letter-card",children:[(0,Le.jsxs)("header",{className:"kp-section-head",children:[(0,Le.jsx)("h3",{children:t.isCover?a("\u7CFB\u5217\u8BF4\u660E","Cover letter"):t.isPatch?a("\u8865\u4E01\u8BF4\u660E","Patch description"):a("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Le.jsx)("span",{className:"kp-flex"}),o&&(0,Le.jsx)("small",{role:"status",children:a("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Le.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,Le.jsx)(q,{name:"translate",size:14}),e?a("\u663E\u793A\u539F\u6587","Show original"):a("\u7FFB\u8BD1","Translate")]}),(0,Le.jsx)(ge,{icon:"copy",label:a("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>i(await Dt(c())?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),s]})}var Fe=require("react");var te=require("react/jsx-runtime");function Pr({id:r,...t}){let{t:a}=t,[i,e]=(0,Fe.useState)(),[n,s]=(0,Fe.useState)(""),[o,c]=(0,Fe.useState)(0);return(0,Fe.useEffect)(()=>{let l=new AbortController;return s(""),et({id:r,fetch:!0},l.signal).then(u=>{l.signal.aborted||(e(u),s(u.error||""))}).catch(u=>{l.signal.aborted||s(pe(u,a))}),()=>l.abort()},[r,o]),i?.mail?(0,te.jsx)(Kn,{mail:i.mail,images:!1,...t}):n?(0,te.jsxs)("p",{role:"alert",children:[n,(0,te.jsx)("button",{onClick:()=>c(l=>l+1),children:a("\u91CD\u8BD5","Retry")})]}):(0,te.jsx)("small",{children:a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function Qn({thread:r,id:t,locale:a,language:i,budget:e,visible:n,inspect:s,t:o,busy:c,error:l,load:u,open:m}){let[d,h]=(0,Fe.useState)(!1),[k,L]=(0,Fe.useState)(()=>new Map),[D,N]=(0,Fe.useState)(""),[C,O]=(0,Fe.useState)(new Set),[F,M]=(0,Fe.useState)(),j=(0,Fe.useRef)(new Map),R=(0,Fe.useMemo)(()=>{let b=r?.flat??[],P=new Map(b.map(I=>[I.id,I])),x=new Map,v=new Set;return b.map(I=>{let S=I.parentId?P.get(I.parentId):void 0;S&&(C.has(S.id)||v.has(S.id))&&v.add(I.id);let K=S?(x.get(S.id)??0)+1:0;return x.set(I.id,K),{node:I,parent:S,level:K,visible:!v.has(I.id)}})},[r,C]),f=(0,Fe.useMemo)(()=>{let b=R.filter(({node:P,visible:x})=>x&&P.id!==F).map(({node:P})=>P.excerpt||P.summary.baseSubject).filter(P=>P&&!k.has(P));return[...new Set(b)]},[R,F,k]);return(0,Fe.useEffect)(()=>{if(!n||!d||D||!f.length)return;let b=new AbortController;async function P(){for await(let{values:x}of Xt(f,t,{language:i,budget:e,t:o},b.signal)){if(b.signal.aborted)return;L(v=>{let I=new Map(v);return x.forEach((S,K)=>I.set(f[K],S)),I});return}}return P().catch(x=>{b.signal.aborted||N(pe(x,o))}),()=>b.abort()},[n,d,f,t,i,e,o,D]),(0,te.jsxs)("section",{className:"kp-discussion",children:[(0,te.jsxs)("header",{className:"kp-section-head",children:[(0,te.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,te.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,te.jsx)("span",{className:"kp-flex"}),d&&f.length>0&&!D&&(0,te.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,te.jsxs)("button",{className:"kp-btn","aria-pressed":d,disabled:!R.length,onClick:()=>{N(""),h(!d)},children:[(0,te.jsx)(q,{name:"translate",size:14}),d?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,te.jsxs)("button",{className:"kp-btn",onClick:u,disabled:c,children:[(0,te.jsx)(q,{name:"download",size:13}),c?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),d&&D&&(0,te.jsxs)("p",{className:"kp-notice",role:"alert",children:[D," ",(0,te.jsx)("button",{onClick:()=>N(""),children:o("\u91CD\u8BD5","Retry")})]}),l&&(0,te.jsx)("p",{className:"kp-notice",role:"alert",children:l}),!R.length&&(0,te.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),R.map(({node:b,parent:P,level:x,visible:v})=>{let I=b.excerpt||b.summary.baseSubject,S=F===b.id,K=P&&(P.summary.fromName||P.summary.fromEmail),J=b.summary.fromName||b.summary.fromEmail;return(0,te.jsx)(mt,{open:v,children:(0,te.jsxs)("article",{ref:E=>{E?j.current.set(b.id,E):j.current.delete(b.id)},tabIndex:-1,className:"kp-thread-card","data-current":b.id===t,style:{marginInlineStart:Math.min(x,4)*10},children:[(0,te.jsxs)("header",{children:[(0,te.jsx)("strong",{children:J}),(0,te.jsx)("time",{children:bt(b.summary.date,a)}),(0,te.jsx)("span",{className:"kp-flex"}),b.children.length>0&&(0,te.jsx)(ge,{icon:"right",expanded:!C.has(b.id),count:b.children.length,label:C.has(b.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>O(E=>{let G=new Set(E);return G.has(b.id)?G.delete(b.id):G.add(b.id),G})}),(0,te.jsx)(ge,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>m(b.id)})]}),(0,te.jsxs)("div",{className:"kp-reply-actions",children:[P&&(0,te.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+K,onClick:()=>{let E=j.current.get(P.id);E?.focus({preventScroll:!0}),E?.scrollIntoView({block:"nearest"})},children:[(0,te.jsx)(q,{name:"reply",size:12}),(0,te.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),K]})]}),(0,te.jsx)(jt,{expanded:S,onClick:()=>M(S?void 0:b.id),children:S?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!S&&I&&(0,te.jsx)("button",{className:"kp-reply-preview",onClick:E=>{E.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),M(b.id)},children:d&&k.get(I)||I}),(0,te.jsx)(mt,{open:S,children:(0,te.jsx)(Pr,{inspect:s,id:b.id,t:o,language:i,budget:e,translated:d,visible:n&&v&&S})})]})},b.id)})]})}var pt=require("react");var st=require("react");var ot=require("react/jsx-runtime");function Yn({choices:r,current:t,busy:a,t:i,send:e}){let[n,s]=(0,st.useState)(""),[o,c]=(0,st.useState)(!1),[l,u]=(0,st.useState)(-1),m=JSON.stringify([t.scope,t.filePath]),[d,h]=(0,st.useState)(),k=d?.context===m?d.task:t,L=(0,st.useRef)(null),D=(0,st.useRef)(null),N=(0,st.useId)(),C=n.toLowerCase().trim(),O=r.filter(f=>f.label.toLowerCase().includes(C)).sort((f,b)=>+(b.scope===t.scope)-+(f.scope===t.scope)),F=o&&O.length>0,M=F&&l>=0&&l<O.length?l:-1;function j(f){h({task:f,context:m}),s(f.label),u(-1),L.current?.focus(),c(!1)}function R(){c(!1),u(-1)}return(0,st.useLayoutEffect)(()=>{if(M<0||!D.current)return;let f=D.current.children[M];f.offsetTop<D.current.scrollTop?D.current.scrollTop=f.offsetTop:f.offsetTop+f.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=f.offsetTop+f.offsetHeight-D.current.clientHeight)},[M]),(0,ot.jsxs)(ot.Fragment,{children:[(0,ot.jsxs)("p",{className:"kp-question-scope",children:[i("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ot.jsx)("strong",{children:k.filePath||k.source})]}),(0,ot.jsxs)("form",{className:"kp-question",onBlur:f=>{f.currentTarget.contains(f.relatedTarget)||R()},onSubmit:f=>{f.preventDefault();let b=n.trim();!b||a||(R(),e(k,b),s(""),h(void 0))},children:[F&&(0,ot.jsx)("div",{id:N,ref:D,role:"listbox","aria-label":i("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:O.map((f,b)=>(0,ot.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:N+"-"+b,"aria-selected":M===b,onMouseDown:P=>P.preventDefault(),onClick:()=>j(f),children:f.label},f.scope+f.label))}),(0,ot.jsx)("input",{ref:L,role:"combobox","aria-label":i("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":F,"aria-controls":F?N:void 0,"aria-activedescendant":M>=0?N+"-"+M:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:i("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:f=>{s(f.target.value),f.target.value.trim()||h(void 0),c(!0),u(-1)},onKeyDown:f=>{if(f.nativeEvent.isComposing){f.key==="Enter"&&f.preventDefault();return}f.key==="Escape"&&o?(f.preventDefault(),f.stopPropagation(),R()):(f.key==="ArrowDown"||f.key==="ArrowUp")&&O.length?(f.preventDefault(),c(!0),u(M<0?f.key==="ArrowDown"?0:O.length-1:(M+(f.key==="ArrowDown"?1:-1)+O.length)%O.length)):f.key==="Enter"&&M>=0&&(f.preventDefault(),j(O[M]))}}),(0,ot.jsx)(ge,{icon:"send",type:"submit",label:i("\u53D1\u9001\u95EE\u9898","Send question"),disabled:a||!n.trim()})]})]})}var ne=require("react/jsx-runtime");function Gn({id:r,initial:t,timeline:a,choices:i,current:e,evidence:n,viewSource:s,language:o,t:c,close:l,notify:u}){let[m,d]=(0,pt.useState)(!1),[h,k]=(0,pt.useState)([]),L=(0,pt.useRef)(),D=(0,pt.useRef)(null),N=(0,pt.useRef)(!0),C=h.at(-1),O=C?.answer.length??0,F=h.length>0,M=C?.status==="busy";function j(){L.current?.abort(),k(f=>f.map((b,P)=>P===f.length-1&&b.status==="busy"?{...b,status:"stopped"}:b))}function R(f,b,P){L.current?.abort();let x=new AbortController;L.current=x;let I=h.filter(E=>E.status==="done"&&E.task.scope===f.scope&&E.task.filePath===f.filePath).slice(-2).map(E=>JSON.stringify([E.question||E.task.label,E.answer.slice(0,410)])).join(`
`),S=P?{...P.request,force:!0}:{mailId:r,action:b?"custom":f.action,scope:f.scope,filePath:f.filePath,language:o,question:[b,f.citationHint,I&&b?"Earlier exchanges, context only: "+I:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},K={task:f,request:S,sources:P?.sources??(f.scope==="thread"||f.scope==="series"?n:n.filter(E=>E.id===r)),question:b??P?.question,answer:"",model:"",cached:!1,status:"busy"};N.current=!0,k(E=>[...P?E.slice(0,-1):E,K]);function J(E){x.signal.aborted||k(G=>G.map((je,le)=>le===G.length-1?E(je):je))}Et(S,{onMeta:E=>{E&&typeof E=="object"&&J(G=>({...G,model:"model"in E?String(E.model):"",cached:"cached"in E&&E.cached===!0}))},onDelta:E=>J(G=>({...G,answer:G.answer+E})),onDone:()=>J(E=>({...E,status:"done"})),onError:E=>J(G=>({...G,status:"failed",error:nn(E.code,E.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},x.signal).catch(E=>J(G=>({...G,status:"failed",error:pe(E,c)})))}return(0,pt.useEffect)(()=>(R(t),()=>L.current?.abort()),[]),(0,pt.useEffect)(()=>{if(!F)return;let f=D.current?.closest(".kp-companion");if(!f)return;let b=()=>{N.current=f.scrollHeight-f.scrollTop-f.clientHeight<80};return f.addEventListener("scroll",b,{passive:!0}),()=>f.removeEventListener("scroll",b)},[F]),(0,pt.useEffect)(()=>{(h.length>1||C?.status==="busy")&&N.current&&D.current?.scrollIntoView({block:"nearest"})},[h.length,O,C?.status]),(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("header",{className:"kp-section-head",children:[(0,ne.jsxs)("h3",{children:[(0,ne.jsx)(q,{name:t.action==="translate"?"translate":"idea"}),t.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,ne.jsx)("span",{className:"kp-flex"}),l&&(0,ne.jsx)(ge,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:l})]}),(0,ne.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,ne.jsxs)("button",{"aria-pressed":!m,onClick:()=>d(!1),children:[(0,ne.jsx)(q,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ne.jsxs)("button",{"aria-pressed":m,onClick:()=>d(!0),children:[(0,ne.jsx)(q,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ne.jsx)("div",{hidden:!m,children:a}),(0,ne.jsxs)("div",{hidden:m,children:[h.map((f,b)=>{let P=(0,ne.jsxs)(ne.Fragment,{children:[(0,ne.jsxs)("p",{className:"kp-answer-source",children:[f.task.source," ",f.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),f.answer&&(0,ne.jsx)("div",{onClick:v=>{let I=v.target.closest("a");if(!I)return;let S=new URL(I.href);if(S.hostname!=="lore.kernel.org")return;let K="";try{K=decodeURIComponent(S.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let J=f.sources.find(E=>E.id.toLowerCase()===K.toLowerCase());if(J){v.preventDefault();let E=S.hash.match(/^#(P|L)(\d+)$/);s(J.id,E?.[1]==="L"?f.task.filePath:void 0,E?Number(E[2]):void 0)}},children:(0,ne.jsx)(Jt,{text:f.answer})}),f.status==="busy"&&(0,ne.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ne.jsx)("span",{className:"kp-spinner"}),f.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ne.jsx)(ge,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:j})]}),(f.status==="failed"||f.status==="stopped")&&(0,ne.jsxs)("p",{className:"kp-notice",role:"status",children:[f.error||c("\u5DF2\u505C\u6B62","Stopped")," ",b===h.length-1&&(0,ne.jsx)(ge,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>R(f.task,void 0,f)})]}),f.status==="done"&&(0,ne.jsxs)("div",{className:"kp-answer-meta",children:[(0,ne.jsx)("button",{className:"kp-text",onClick:()=>s(r,f.task.filePath,void 0,f.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:f.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ne.jsx)("small",{children:f.model}),(0,ne.jsx)(ge,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>u(await Dt(f.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),x=f.question||f.task.label;return b===h.length-1?(0,ne.jsxs)("article",{ref:D,children:[(0,ne.jsx)("h4",{children:x}),P]},b):(0,ne.jsxs)("details",{className:"kp-prior",children:[(0,ne.jsx)(He,{children:x}),P]},b)}),i&&(0,ne.jsx)(Yn,{choices:i,current:e,busy:!!M,t:c,send:R})]})]})}var De=require("react");var W=require("react/jsx-runtime");function Ar(r){let t=[],a=[],i=[];function e(){for(let n=0;n<Math.max(a.length,i.length);n++)t.push({left:a[n],right:i[n]});a=[],i=[]}for(let n of r)n.type==="-"?(i.length&&e(),a.push(n)):n.type==="+"?i.push(n):(e(),t.push({left:n,right:n}));return e(),t}function jr({lines:r,wrap:t,t:a}){let i=(0,De.useMemo)(()=>Ar(r),[r]);return(0,W.jsxs)("table",{className:"kp-paired-table","data-wrap":t,children:[(0,W.jsxs)("colgroup",{children:[(0,W.jsx)("col",{}),(0,W.jsx)("col",{})]}),(0,W.jsx)("thead",{children:(0,W.jsxs)("tr",{children:[(0,W.jsx)("th",{scope:"col",children:a("\u4FEE\u6539\u524D","Before")}),(0,W.jsx)("th",{scope:"col",children:a("\u4FEE\u6539\u540E","After")})]})}),(0,W.jsx)("tbody",{children:i.map(({left:e,right:n},s)=>(0,W.jsx)("tr",{"data-old-line":e?.oldNo,"data-new-line":n?.newNo,children:[e,n].map((o,c)=>(0,W.jsx)("td",{"data-change":o?.type,children:(0,W.jsxs)("div",{className:"kp-paired-line",children:[(0,W.jsx)("span",{children:c===0?o?.oldNo:o?.newNo}),(0,W.jsxs)("code",{children:[o?.type==="-"?"\u2212 ":o?.type==="+"?"+ ":"",o?.text]})]})},c))},s))})]})}function un({mail:r,path:t,selectPath:a,lineJump:i,mode:e,setMode:n,t:s}){let o=r.patch.files,c=e==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[l,u]=(0,De.useState)(o.length>1&&!i),[m,d]=(0,De.useState)(()=>tt("diff-wrap",!1)),h=(0,De.useRef)(tt("diff-scroll/"+r.id,{})),k=(0,De.useRef)(null),L=(0,De.useRef)(null),D=(0,De.useMemo)(()=>{let x=new Map;for(let v of o){let I=v.path.lastIndexOf("/"),S=I<0?"./":v.path.slice(0,I+1),K=x.get(S);K?K.push(v):x.set(S,[v])}return[...x]},[o]),N=o.find(x=>x.path===t)||o[0],[C,O]=(0,De.useState)(700),[F,M]=(0,De.useState)(0),j=(0,De.useRef)(null),R=(0,De.useRef)(!1);(0,De.useLayoutEffect)(()=>{j.current&&N&&(j.current.scrollLeft=0,j.current.scrollTop=h.current[N.path]||0)},[N?.path]);function f(x){if(!N||x<0||x>=N.hunks.length)return;let v=N.hunks.slice(0,x+1).reduce((I,S)=>I+S.lines.length,0);O(I=>Math.max(I,v)),R.current=!0,M(x)}if((0,De.useEffect)(()=>{if(R.current){R.current=!1;let x=j.current?.querySelector('[data-hunk="'+F+'"]');x&&(x.open=!0,x.scrollIntoView({block:"start"}))}},[F,C]),(0,De.useEffect)(()=>{O(700),M(0)},[N?.path]),(0,De.useEffect)(()=>{if(!i||N?.path!==i.path)return;let x=N.hunks.findIndex(I=>I.lines.some(S=>(i.side==="old"?S.oldNo:S.newNo)===i.line));if(x<0)return;f(x),k.current&&k.current.clientWidth<=620&&u(!1);let v=requestAnimationFrame(()=>{let I=i.side||"new",S=j.current?.querySelector(`[data-${I}-line="${i.line}"]`);if(S){let K=S.closest("details");K&&(K.open=!0),S.tabIndex=-1,S.focus({preventScroll:!0}),(S.querySelector(`td:nth-child(${I==="old"?1:2}) .kp-paired-line > span`)||S).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(v)},[i,N?.path,e]),!N)return(0,W.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let b=C,P=N.hunks.reduce((x,v)=>x+v.lines.length,0);return(0,W.jsxs)("section",{className:"kp-changes",children:[(0,W.jsxs)("div",{className:"kp-change-toolbar",children:[(0,W.jsxs)("button",{ref:L,"aria-expanded":l,onClick:()=>u(!l),title:s("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,W.jsx)(q,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,W.jsx)("small",{children:o.length})]}),N.hunks.length>1&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)("button",{disabled:!F,onClick:()=>f(F-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,W.jsxs)("small",{children:[F+1,"/",N.hunks.length]}),(0,W.jsx)("button",{disabled:F===N.hunks.length-1,onClick:()=>f(F+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,W.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,W.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":m,onClick:()=>{$e("diff-wrap",!m),d(!m)},children:[(0,W.jsx)(q,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,W.jsx)("button",{"aria-label":c,title:c,onClick:()=>n(e==="split"?"unified":"split"),children:(0,W.jsx)(q,{name:e==="split"?"split":"unified"})}),(0,W.jsx)("button",{title:s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Vt(Yt(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,W.jsx)(q,{name:"download"})})]}),(0,W.jsxs)("div",{className:"kp-diff-workspace",ref:k,children:[(0,W.jsx)("nav",{hidden:!l,ref:x=>{x&&(x.inert=!l)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:D.map(([x,v])=>(0,W.jsxs)("details",{open:!0,children:[(0,W.jsx)(He,{title:x,children:x}),v.map(I=>(0,W.jsxs)("button",{"aria-current":I.path===N.path,title:I.path,onClick:()=>{a(I.path),k.current&&k.current.clientWidth<=620&&(u(!1),L.current?.focus({preventScroll:!0}))},children:[(0,W.jsx)(q,{name:"files",size:12}),I.path.split("/").pop()]},I.path))]},x))}),(0,W.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!m,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:j,onScroll:x=>{!x.currentTarget.clientHeight||h.current[N.path]===x.currentTarget.scrollTop||(h.current[N.path]=x.currentTarget.scrollTop,$e("diff-scroll/"+r.id,h.current))},children:[(0,W.jsxs)("div",{className:"kp-file-meta",children:[(0,W.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[N.status]}),(0,W.jsxs)("code",{children:[N.oldPath!==N.newPath&&N.status==="renamed"?N.oldPath+" \u2192 ":"",N.path]}),(0,W.jsxs)("span",{className:"kp-plus",children:["+",N.additions]}),(0,W.jsxs)("span",{className:"kp-minus",children:["\u2212",N.deletions]})]}),!N.hunks.length&&(0,W.jsx)("p",{children:N.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),N.hunks.map((x,v)=>{if(b<=0)return null;let I=x.lines.slice(0,b);return b-=I.length,(0,W.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":v,children:[(0,W.jsxs)(He,{children:["@@ \u2212",x.oldStart,",",x.oldLines," +",x.newStart,",",x.newLines," @@ ",x.header]}),(0,W.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,W.jsx)(jr,{lines:I,wrap:m,t:s}):(0,W.jsx)("table",{children:(0,W.jsx)("tbody",{children:I.map((S,K)=>(0,W.jsxs)("tr",{"data-old-line":S.oldNo,"data-new-line":S.newNo,children:[(0,W.jsx)("th",{children:S.oldNo}),(0,W.jsx)("th",{children:S.newNo}),(0,W.jsxs)("td",{"data-change":S.type,children:[S.type," ",S.text]})]},K))})})})]},N.path+"/"+v)}),C<P&&(0,W.jsx)("button",{className:"kp-btn",onClick:()=>O(x=>x+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,W.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var T=require("react/jsx-runtime");function zr({id:r,filename:t,t:a,notify:i}){let[e,n]=(0,ie.useState)(),[s,o]=(0,ie.useState)("");(0,ie.useEffect)(()=>{let l=new AbortController;return ce("raw.get",{id:r},l.signal).then(u=>{l.signal.aborted||n(u)}).catch(u=>{l.signal.aborted||o(pe(u,a))}),()=>l.abort()},[r]);async function c(l){i(await Dt(l)?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,T.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":a("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,T.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":a("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,T.jsxs)("button",{"aria-label":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(r),children:[(0,T.jsx)(q,{name:"hash",size:14}),(0,T.jsx)("span",{children:a("\u590D\u5236 ID","Copy ID")})]}),(0,T.jsxs)("button",{"aria-label":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,T.jsx)(q,{name:"link",size:14}),(0,T.jsx)("span",{children:a("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,T.jsxs)("button",{"aria-label":a("\u590D\u5236\u539F\u4FE1","Copy original"),title:a("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&c(e.raw),children:[(0,T.jsx)(q,{name:"copy",size:14}),(0,T.jsx)("span",{children:a("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,T.jsxs)("button",{"aria-label":a("\u5BFC\u51FA .eml","Export .eml"),title:a("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Vt(t,e.raw,"message/rfc822"),children:[(0,T.jsx)(q,{name:"download",size:14}),(0,T.jsx)("span",{children:a("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,T.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,T.jsx)("p",{children:s||(e?a("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function qr({label:r}){return(0,T.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,T.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,T.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,T.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,T.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,T.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,T.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,T.jsx)("span",{className:"kp-sr-only",children:r})]})}function Zn({compareFrom:r,openLetter:t,id:a,row:i,box:e,t:n,locale:s,select:o,selectPart:c,notify:l,active:u,onReady:m,aiOpen:d,closeAi:h,overlay:k,divider:L,parent:D,back:N}){let[C,O]=(0,ie.useState)(),[F,M]=(0,ie.useState)(""),[j,R]=(0,ie.useState)(0),[f]=(0,ie.useState)(()=>tt("position/"+a,{})),[b,P]=(0,ie.useState)(r?"versions":t?"letter":["raw","letter","thread","files","versions"].includes(f.tab||"")?f.tab:"letter"),[x,v]=(0,ie.useState)(f.file),[I,S]=(0,ie.useState)(!1),K=(0,ie.useId)(),J=(0,ie.useRef)(f.positions||{}),E=b==="files"?b+"/"+(x||""):b,G=e.diffMode,je=y=>{e.setDiffMode(y),Zt({diffMode:y})},[le,Qe]=(0,ie.useState)(b==="thread"),[Me,Se]=(0,ie.useState)(b==="files"),[Ye,Te]=(0,ie.useState)(b==="letter"),[We,Ae]=(0,ie.useState)(!1),[Ge,rt]=(0,ie.useState)(""),[dt,ut]=(0,ie.useState)(!1);(0,ie.useEffect)(()=>{d&&C?.mail&&ut(!0)},[d,C?.mail]),(0,ie.useEffect)(()=>{u&&m(C?.mail?a:void 0)},[u,m,a,C?.mail]);let xe=(0,ie.useRef)(),ze=(0,ie.useRef)(null);(0,ie.useEffect)(()=>{let y=new AbortController;return M(""),et({id:a,fetch:!0},y.signal).then(H=>{y.signal.aborted||(O(H),M(H.error||""))}).catch(H=>{y.signal.aborted||M(pe(H,n))}),()=>y.abort()},[a,j]),(0,ie.useEffect)(()=>()=>xe.current?.abort(),[]),(0,ie.useLayoutEffect)(()=>{if(!C)return;b==="thread"&&Qe(!0),b==="files"&&Se(!0),b==="letter"&&Te(!0);let y=ze.current;y&&(y.scrollTop=J.current[E]||0),$e("position/"+a,{tab:b,file:x,positions:J.current})},[b,E,C,x,a,le,Me,Ye]);let ae=C?.summary,oe=C?.mail,fe=e.settings.aiLanguage==="auto"?s:e.settings.aiLanguage,A=ae?.baseSubject||(i.id===a?i.title:""),Q=!!e.flags.favorite[a.toLowerCase()],ue=!!e.flags.read?.[a.toLowerCase()],re=C?.thread,_e=oe?.patch.files||[],Ze=C?.revisions?.items||[],Oe=C?.seriesParts||[],St={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},ht=[["letter",n("\u6B63\u6587","Letter")]];ht.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(re?.count??1)-1)]),(_e.length||!C)&&ht.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),_e.length]),(Ze.length>1||(ae?.patchVersion??i.version??0)>1)&&ht.push(["versions",n("\u7248\u672C","Versions"),Ze.length]),ht.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let qe={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+A,citationHint:oe&&oe.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#P<number>). Passage anchors: "+Ct(oe).slice(0,8).map((y,H)=>"P"+(H+1)+"="+y.text.slice(0,75)).join(" | "):void 0},gt=[],me=(y,H,X)=>gt.push({...y,label:n(H,X)});if(oe?.isPatch?(me(qe,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),me(qe,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),me(qe,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(me(qe,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),me(qe,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),me(qe,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),me(qe,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),me(qe,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),Oe.length>1){let y={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+Oe.length};me(y,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),me(y,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let Ke={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(re?.count??0)};(re?.count??0)>1&&(me(Ke,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),me(Ke,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),me(Ke,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let Ne={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#L<number>).",scope:"file",filePath:x||_e[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:x||_e[0]?.path||""};b==="files"&&Ne.filePath&&(me(Ne,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),me(Ne,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),me(Ne,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let it=b==="files"?Ne:b==="thread"?Ke:qe,Je=[...re?.flat.map(y=>y.summary)??[],...Oe],kt=Array.from(new Map([...ae?[ae]:[],...Je].map(y=>[y.id,{id:y.id,title:y.baseSubject||y.subject,author:y.fromName}])).values()),[Re,de]=(0,ie.useState)(),[Be,Tt]=(0,ie.useState)("");function lt(y){Tt(y.location.path),de(y)}function yt(){let y=Re?.origin;de(void 0),requestAnimationFrame(()=>y?.focus({preventScroll:!0}))}let[Nt,ft]=(0,ie.useState)();function p(y,H,X,Ee){if(H&&_e.some(ye=>ye.path===H))ee(H),X&&ft({path:H,line:X,sequence:Date.now()});else if(y===a)P("letter"),requestAnimationFrame(()=>{let ye=(X?ze.current?.querySelector('[data-paragraph="'+(X-1)+'"]'):void 0)||Array.from(ze.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(at=>Ee&&at.textContent?.includes(Ee));ye&&(ye.tabIndex=-1,ye.focus(),ye.scrollIntoView({block:"center"}))});else{let ye=kt.find(at=>at.id===y)||re?.flat.find(at=>at.id===y)?.summary;ye&&o(y,"title"in ye?ye.title:ye.baseSubject)}k&&h()}let z={...qe,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",qe.citationHint].filter(Boolean).join(`
`)};function ee(y){v(y),P("files")}async function ve(){if(xe.current)return;let y=new AbortController;xe.current=y,Ae(!0),rt("");try{let H=await ce("thread.load",{id:a,fetchRemote:!0},y.signal);if(y.signal.aborted)return;if(H.error&&rt(H.error),H.thread&&O(X=>X&&{...X,thread:H.thread}),H.thread&&!H.error){let X=await et({id:a,fetch:!1},y.signal);y.signal.aborted||O({...X,thread:H.thread})}}catch(H){y.signal.aborted||rt(pe(H,n))}finally{xe.current=void 0,y.signal.aborted||Ae(!1)}}let we=oe?.fromName||ae?.fromName||(a===i.id?i.author:""),Ie=oe?.fromEmail||ae?.fromEmail||(a===i.id?i.authorEmail:""),U=we&&Ie&&we!==Ie?`${we} <${Ie}>`:Ie||we,Y=oe?.mime?.to??oe?.to??ae?.to??[],V=oe?.mime?.cc??[],Z=oe?.rawHeaders?.find(([y])=>y.toLowerCase()==="date")?.[1]||bt(ae?.date||(a===i.id?i.date:0),s);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)("div",{hidden:!!Re,className:"kp-primary-column","data-covered":k&&d,ref:y=>{y&&(y.inert=k&&d)},children:[D&&(0,T.jsxs)("button",{className:"kp-return",onClick:N,children:[(0,T.jsx)(q,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),D]}),(0,T.jsxs)("header",{className:"kp-letterhead",children:[(0,T.jsx)("h2",{children:(0,T.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":I,"aria-controls":K,title:I?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>S(!I),children:[(0,T.jsx)("span",{children:A||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,T.jsx)(q,{name:"right",size:15})]})}),(0,T.jsxs)("div",{className:"kp-byline",children:[(0,T.jsx)("span",{className:"kp-sender",title:ae?.fromEmail,children:we}),(0,T.jsx)("span",{children:"\xB7"}),(0,T.jsx)("span",{className:"kp-origin",children:ae?.list||i.list}),(0,T.jsx)("time",{children:bt(ae?.date||i.date,s)}),(0,T.jsxs)("span",{className:"kp-type",children:[(0,T.jsx)(_t,{type:ae?.type||i.type,version:ae?.patchVersion,t:n}),ae?.patchTotal?" \xB7 "+(ae.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+ae.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ae.patchTotal+" patches"):n("\u7B2C "+ae.patchIndex+" \u4E2A\uFF0C\u5171 "+ae.patchTotal+" \u4E2A","Patch "+ae.patchIndex+" of "+ae.patchTotal)):""]}),(0,T.jsx)("span",{className:"kp-flex"}),(0,T.jsx)(ge,{icon:"star",label:Q?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:Q,onClick:()=>{e.favorite(a,!Q)}}),(0,T.jsx)(ge,{icon:"check",label:ue?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ue,onClick:()=>{e.markRead(a,!ue)}}),(0,T.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),title:n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(a)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,T.jsx)(q,{name:"external"})})]}),(0,T.jsx)("div",{id:K,children:(0,T.jsx)(mt,{open:I,children:(0,T.jsxs)("dl",{className:"kp-address-details",children:[U&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,T.jsx)("dd",{children:U})]}),Y.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,T.jsx)("dd",{children:Y.join(", ")})]}),V.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,T.jsx)("dd",{children:V.join(", ")})]}),(0,T.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,T.jsx)("dd",{children:Z})]})})})]}),(0,T.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[ht.map(([y,H,X])=>(0,T.jsxs)("button",{disabled:!C&&y!=="letter",className:"kp-view-button","aria-label":X?H+" ("+X+")":H,title:H,"aria-pressed":b===y,onClick:()=>P(y),children:[(0,T.jsx)(q,{name:St[y],size:14}),(0,T.jsx)("span",{children:H}),!!X&&(0,T.jsx)("small",{children:X})]},y)),(0,T.jsx)("span",{className:"kp-flex"})]}),(0,T.jsx)("div",{className:"kp-reading-layout",children:(0,T.jsxs)("div",{className:"kp-letter-scroll",ref:ze,onScroll:y=>{!C||!y.currentTarget.clientHeight||(J.current[E]=y.currentTarget.scrollTop,$e("position/"+a,{tab:b,file:x,positions:J.current}))},children:[F&&(0,T.jsxs)("div",{className:"kp-notice",role:"alert",children:[F," ",(0,T.jsx)("button",{onClick:()=>R(y=>y+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(Ye||b==="letter")&&(0,T.jsx)("div",{className:"kp-document",hidden:b!=="letter",children:oe?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Un,{inspect:lt,mail:oe,images:e.settings.loadRemoteImages,language:fe,visible:u&&b==="letter",budget:e.settings.aiContextBudget,t:n,notify:l},a+fe),(0,T.jsx)(Hn,{mail:oe,parts:Oe,select:c,showFile:ee,t:n})]}):F?(0,T.jsx)("p",{className:"kp-muted",children:ae?.excerpt}):(0,T.jsx)(qr,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(b==="thread"||le)&&(0,T.jsx)("div",{hidden:b!=="thread",children:(0,T.jsx)(Qn,{inspect:lt,visible:u&&b==="thread",language:fe,budget:e.settings.aiContextBudget,thread:re,id:a,locale:s,t:n,busy:We,error:Ge,load:ve,open:y=>{if(y===a){P("letter");return}let H=re?.flat.find(X=>X.id===y)?.summary;o(y,H?.baseSubject||H?.subject,H?qt({kind:"mail",summary:H,favorite:!!e.flags.favorite[y.toLowerCase()],replyCount:0,isReply:!!H.inReplyTo}):void 0)}},a+fe)}),(b==="files"||Me)&&oe&&(0,T.jsx)("div",{className:"kp-diff-view",hidden:b!=="files",children:(0,T.jsx)(un,{mail:oe,t:n,path:x,selectPath:v,lineJump:Nt,mode:G,setMode:je})}),b==="versions"&&oe&&(0,T.jsx)(On,{mail:oe,items:Ze,compareFrom:r,t:n,select:o,original:()=>{P("letter"),requestAnimationFrame(()=>ze.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),b==="raw"&&(0,T.jsx)(zr,{id:a,filename:Yt(ae||{baseSubject:i.title,id:a,patchVersion:i.version},"eml"),t:n,notify:l})]})})]}),Re&&(0,T.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":k&&d,ref:y=>{y&&(y.inert=k&&d)},children:[(0,T.jsxs)("button",{className:"kp-return",onClick:yt,children:[(0,T.jsx)(q,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,T.jsx)("h3",{children:Re.mail.subject}),(0,T.jsx)("div",{className:"kp-diff-view",children:(0,T.jsx)(un,{mail:Re.mail,path:Be,selectPath:Tt,mode:G,setMode:je,t:n,lineJump:Re.location})})]}),L,(d||dt)&&C?.mail&&(0,T.jsx)("aside",{hidden:!d,ref:y=>{y&&(y.inert=!d)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,T.jsx)(Gn,{id:a,timeline:C&&(0,T.jsx)(jn,{data:C,lists:e.settings.watchedLists,language:fe,locale:s,budget:e.settings.aiContextBudget,t:n,open:o}),initial:z,choices:gt,current:it,evidence:kt,viewSource:p,language:fe,t:n,notify:l,close:h},a+fe+e.settings.aiModel+e.settings.aiProvider)})]})}var Jn=`.kp {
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
  width: 6px;
  height: 6px;
  margin-inline-end: 5px;
  border-radius: 50%;
  background: var(--accent);
  vertical-align: middle;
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

.kp-kind-label[data-kind='patch'] {
  --kind: #335e9a;
}
.kp-kind-label[data-kind='discuss'] {
  --kind: #744b91;
}
.kp-kind-label[data-kind='review'] {
  --kind: #3c6850;
}
.kp-kind-label[data-kind='rfc'] {
  --kind: #875715;
}
.kp-kind-label[data-kind='pull'] {
  --kind: #1b685e;
}
.kp-kind-label[data-kind='bug'] {
  --kind: #98434c;
}
.kp-kind-label[data-kind='ci'] {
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
.kp-paired-line span {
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
`;var g=require("react/jsx-runtime");function Xn(r){let{t}=r.useLocale(),[a,i]=(0,$.useState)(),[e,n]=(0,$.useState)(""),[s,o]=(0,$.useState)(0);return(0,$.useEffect)(()=>{let c=new AbortController;return n(""),ce("bootstrap",{},c.signal).then(l=>{c.signal.aborted||i(l)}).catch(l=>{c.signal.aborted||n(pe(l,t))}),()=>c.abort()},[s]),(0,g.jsxs)("div",{className:"kp",children:[(0,g.jsx)("style",{children:Jn}),a?(0,g.jsx)(Br,{boot:a,...r}):e?(0,g.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,g.jsx)(q,{name:"post",size:30}),(0,g.jsx)("p",{children:e}),(0,g.jsx)("button",{className:"kp-btn",onClick:()=>o(c=>c+1),children:t("\u91CD\u8BD5","Retry")})]}):(0,g.jsx)(Or,{label:t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Or({label:r}){return(0,g.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,g.jsxs)("div",{className:"kp-boot-bar",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,g.jsxs)("div",{className:"kp-boot-body",children:[(0,g.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(t,a)=>(0,g.jsxs)("div",{className:"kp-skeleton-row",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},a))}),(0,g.jsxs)("div",{className:"kp-boot-reader",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,g.jsx)("span",{className:"kp-sr-only",children:r})]})}function Br({boot:r,useLocale:t}){let a=(0,$.useRef)(p=>p),i=(0,$.useCallback)(p=>pe(p,a.current),[]),e=Rn(r,i),{t:n,locale:s}=t(e.settings.locale);a.current=n;let[o,c]=(0,$.useState)(()=>r.listCatalog??r.knownLists.map(p=>({name:p,description:""})));(0,$.useEffect)(()=>{let p=new AbortController;return ce("catalog.get",{},p.signal).then(z=>{p.signal.aborted||!Array.isArray(z.entries)||z.entries.length===0||c(z.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[l,u]=(0,$.useState)(),[m,d]=(0,$.useState)("inbox"),[h,k]=(0,$.useState)(!1),L=(0,$.useRef)(null),[D,N]=(0,$.useState)(),C=D===void 0?void 0:D<=730,[O,F]=(0,$.useState)(()=>tt("inbox-width",void 0)),[M,j]=(0,$.useState)(()=>tt("ai-width",void 0)),[R,f]=(0,$.useState)(!1),[b,P]=(0,$.useState)(),[x,v]=(0,$.useState)(),I=(0,$.useRef)(null),S=(0,$.useRef)(null),K=(0,$.useCallback)(()=>{P(void 0),requestAnimationFrame(()=>I.current?.focus({preventScroll:!0}))},[]);(0,$.useEffect)(()=>{let p=L.current,z=()=>N(p.clientWidth);z();let ee=new ResizeObserver(z);return ee.observe(p),()=>ee.disconnect()},[]),(0,$.useEffect)(()=>{let p=z=>{let ee=S.current;ee?.open&&!ee.contains(z.target)&&(ee.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[J,E]=(0,$.useState)(e.bookmark?.trail??[]),[G,je]=(0,$.useState)(!1),[le,Qe]=(0,$.useState)(0),Me=(0,$.useRef)(),Se=(0,$.useRef)([]),Ye=(0,$.useRef)(new Map),Te=(0,$.useRef)(),We=(0,$.useRef)(null),[Ae,Ge]=(0,$.useState)(!1),[rt,dt]=(0,$.useState)(""),ut=(0,$.useRef)(),xe=(0,$.useRef)(null),ze=(0,$.useRef)(null),ae=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(z=>z.name===p)),oe=[...o.map(p=>p.name),...ae],fe=e.selected,A=fe?[{id:fe.id,title:fe.title},...J]:[],Q=A.at(-1)?.id,ue=J.at(-1)?.seriesRow,re=(0,$.useMemo)(()=>{let p=e.rows,z=Q?.toLowerCase(),ee=p.findIndex(Ie=>Ie.id.toLowerCase()===z);if(ee!==-1)return{rows:p,current:ee};let ve=ue&&z?p.findIndex(Ie=>Ie.memberIds?.some(U=>U.toLowerCase()===z)):-1,we=ve>=0?ve:p.findIndex(Ie=>Ie.key===fe?.key);if(ue&&we>=0){let Ie=p.slice();return Ie.splice(we+1,0,ue),{rows:Ie,current:we+1,nested:ue}}return{rows:p,current:we}},[e.rows,Q,fe?.key,ue]),_e=(0,$.useRef)(!1),Ze=!!Q&&b===Q&&(!C||m==="mail"),Oe=Ln(D??1e3,h,Ze,O,M);function St(p,z){F(p),z&&$e("inbox-width",p??null)}function ht(p,z){j(p),z&&$e("ai-width",p??null)}function qe(p,z,ee){let ve=A.findIndex(we=>we.id===p);ve!==A.length-1&&(P(void 0),ee&&(_e.current=!0),ve>=0?Se.current.length=ve:Se.current.push(document.activeElement),E(we=>ve>=0?we.slice(0,ve):[...we,{id:p,title:z||p,seriesRow:ee}]),je(!0))}function gt(){P(void 0),E(z=>z.slice(0,-1));let p=Se.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,$.useEffect)(()=>{fe&&(G||e.bookmark?.row.id===fe.id)&&$e("reading",{row:fe,trail:J})},[fe,J,G]),(0,$.useEffect)(()=>{G&&Q&&e.markRead(Q)},[G,Q,e.markRead]);let me=Ft(e.draft),Ke=(0,$.useCallback)(p=>{clearTimeout(ut.current),dt(p),ut.current=setTimeout(()=>dt(""),3e3)},[]);(0,$.useEffect)(()=>()=>clearTimeout(ut.current),[]),(0,$.useLayoutEffect)(()=>{Te.current=Ye.current.get(e.listKey)??0,Qe(0)},[e.listKey]),(0,$.useLayoutEffect)(()=>{ze.current&&e.loadedKey===e.listKey&&e.rows.length&&Te.current!==void 0&&(ze.current.scrollTop=Te.current,Te.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,$.useLayoutEffect)(()=>{if(!ue&&!_e.current||re.current<0)return;Qe(re.current);let p=ze.current,z=p?.querySelector('[data-index="'+re.current+'"]');if(!p?.clientHeight||!z)return;let ee=z.getBoundingClientRect(),ve=p.getBoundingClientRect();ee.top<ve.top?p.scrollTop+=ee.top-ve.top:ee.bottom>ve.bottom&&(p.scrollTop+=ee.bottom-ve.bottom),_e.current=!!ue},[Q,ue,re.current,h,m,C]),Tn(ze,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(z=>{z&&Ke(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function Ne(p){if(p===re.nested){d("mail");return}_e.current=!1,P(void 0),e.setSelected(p),je(!0);let z=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);E(z?[{id:p.matchId,title:p.title}]:[]),Se.current=[],d("mail")}(0,$.useEffect)(()=>{Me.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Me.current||(Me.current=void 0,e.rows[0]&&Ne(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function it(p,z){Ne(p),E(z.id===p.id?[]:[{...z,activityVisit:Date.now()}])}function Je(p){let z=Math.max(0,Math.min(re.rows.length-1,p));Qe(z),ze.current?.querySelector('[data-index="'+z+'"]')?.focus()}function kt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Re=()=>{e.sync()},de=()=>{S.current&&(S.current.open=!1)},Be=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Tt,lt]=(0,$.useState)(()=>new Date);(0,$.useEffect)(()=>{let p;function z(){clearTimeout(p);let ee=new Date;lt(ee);let ve=new Date(ee);ve.setHours(24,0,0,0),p=setTimeout(z,ve.getTime()-ee.getTime())}return z(),document.addEventListener("visibilitychange",z),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",z)}},[]);let yt=(0,$.useMemo)(()=>Cn(Tt,s),[Tt,s]),Nt=re.rows.some(p=>(p.memberIds??[p.id]).some(z=>!e.flags.read?.[z.toLowerCase()])),ft="";return(0,g.jsxs)("section",{ref:L,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(h?" kp-focused":""),"data-screen":m,"data-dragging":R,"data-ai-overlay":Oe.overlay,style:{"--kp-inbox-width":Oe.inbox+"px","--kp-ai-width":Oe.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&S.current?.open){p.preventDefault(),de();return}if(p.key==="Escape"&&Ze&&!l&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),K();return}if(!(l||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),u("shortcuts");return}p.key==="/"&&(p.preventDefault(),k(!1),d("inbox"),requestAnimationFrame(()=>xe.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&e.rows.length&&ze.current?.contains(p.target)&&(p.preventDefault(),Je(le+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,g.jsxs)("header",{className:"kp-bar",children:[C?m==="mail"&&(0,g.jsxs)("button",{className:"kp-btn",onClick:()=>{d("inbox"),requestAnimationFrame(()=>Je(le))},children:[(0,g.jsx)(q,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,g.jsx)(ge,{icon:"panel",label:h?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>k(!h)}),(0,g.jsxs)("label",{className:"kp-scope",children:[(0,g.jsx)(q,{name:"inbox",size:16}),(0,g.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),d("inbox"),k(!1)},children:[(0,g.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,g.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,g.jsx)("option",{value:p,children:p},p))}),(0,g.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:oe.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,g.jsx)("option",{value:p,children:p},p))})]}),(0,g.jsx)(q,{name:"down",size:14})]}),(0,g.jsx)("div",{className:"kp-search-row",children:(0,g.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,g.jsx)(q,{name:"search"}),(0,g.jsx)("input",{ref:xe,onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")Me.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let z=e.draft.trim();e.loadedKey===e.listKey&&z===e.query&&!e.busy?e.rows[0]&&Ne(e.rows[0]):(Me.current=z,e.applyQuery(z))}else p.key==="ArrowDown"&&(p.preventDefault(),Je(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{Me.current=void 0,e.setDraft(p.target.value),d("inbox"),k(!1)}}),(0,g.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,g.jsxs)("div",{className:"kp-secondary-controls",children:[(0,g.jsx)(ge,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>u("filter")}),(0,g.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,g.jsx)(ge,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+gn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Re})}),(0,g.jsx)(ge,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>u("settings")}),(0,g.jsx)(ge,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>u("shortcuts")})]}),(0,g.jsxs)("details",{className:"kp-more-controls",ref:S,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||de()},children:[(0,g.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,g.jsx)(q,{name:"more"}),e.syncing&&(0,g.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,g.jsxs)("div",{className:"kp-more-menu",children:[(0,g.jsxs)("button",{type:"button",onClick:()=>{de(),u("filter")},children:[(0,g.jsx)(q,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,g.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{de(),Re()},children:[(0,g.jsx)(q,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,g.jsxs)("button",{type:"button",onClick:()=>{de(),u("settings")},children:[(0,g.jsx)(q,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,g.jsxs)("button",{type:"button",onClick:()=>{de(),u("shortcuts")},children:[(0,g.jsx)(q,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,g.jsxs)("button",{ref:I,className:"kp-ai-toggle","aria-expanded":Ze,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!Q||x!==Q&&!(C&&m==="inbox"),onClick:()=>{Ze?K():(d("mail"),P(Q))},children:[(0,g.jsx)(q,{name:Ze?"ideaOn":"idea",size:16}),(0,g.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,g.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,g.jsxs)("details",{className:"kp-notice",children:[(0,g.jsx)(He,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,g.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,g.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,g.jsx)(q,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,g.jsxs)("div",{className:"kp-layout",children:[(0,g.jsxs)("aside",{ref:p=>{p&&(p.inert=!C&&h)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,g.jsxs)("div",{className:"kp-inbox-tools",children:[(0,g.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")]].map(([p,z,ee])=>(0,g.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,g.jsx)(q,{name:z,size:14}),ee]},p)),e.filter==="patch"&&(0,g.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,g.jsxs)("button",{className:"kp-text",ref:We,"aria-expanded":Ae,onClick:()=>Ge(!Ae),children:[n("\u89C6\u56FE","Views")," ",(0,g.jsx)(q,{name:"down",size:12})]}),(0,g.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,g.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,g.jsx)(ge,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!Nt,onClick:()=>{e.markAllRead()}}),(0,g.jsx)(ge,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,g.jsx)(mt,{open:Ae&&e.views.length>0,children:(0,g.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,g.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),Ge(!1),We.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(me.author||me.type||me.since||e.mode!=="topic")&&(0,g.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>me[p]).map(p=>(0,g.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(Gt({...me,[p]:""})),children:[me[p]," \xD7"]},p)),e.mode!=="topic"&&(0,g.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,g.jsxs)("div",{className:"kp-search-scope",children:[(0,g.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),(0,g.jsx)("button",{disabled:e.searching||e.remoteDone,onClick:()=>e.searchArchive(),children:e.searching?n("\u641C\u7D22\u4E2D\u2026","Searching\u2026"):e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,g.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:ze,onScroll:p=>{Te.current===void 0&&Ye.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,g.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,g.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),re.rows.map((p,z)=>{let ee=p.memberIds??[p.id],ve=ee.some(X=>e.flags.favorite[X.toLowerCase()]),we=ee.some(X=>!e.flags.read?.[X.toLowerCase()]),Ie=yt(p.date),U=Ie.heading,Y=p===re.nested,V=!Y&&ft!==U;Y||(ft=U);let Z=p.activity?.revision,y=p.activity?.reply,H=(0,g.jsx)(_t,{type:p.type,t:n,version:p.version});return(0,g.jsxs)("div",{children:[V&&(0,g.jsxs)("div",{className:"kp-day",children:[U," ",(0,g.jsx)("span",{})]}),(0,g.jsxs)("button",{"data-index":z,tabIndex:z===Math.min(le,re.rows.length-1)?0:-1,onFocus:()=>Qe(z),className:"kp-mail-row","data-series-child":Y||void 0,"data-unread":we||void 0,"aria-current":re.current===z,onClick:()=>Ne(p),children:[(0,g.jsxs)("span",{className:"kp-subject",children:[we&&(0,g.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&H,(0,g.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,g.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,g.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,g.jsx)(q,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,g.jsx)("span",{children:n(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,g.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,g.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,g.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,g.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,g.jsx)("span",{children:n(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,g.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&H,(0,g.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,g.jsx)("span",{className:"kp-flex"}),ve&&(0,g.jsx)(q,{name:"star",size:12,filled:!0}),(0,g.jsx)("time",{dateTime:Ie.iso,title:Ie.full,children:Ie.label}),p.replies>0&&(0,g.jsxs)("small",{children:[(0,g.jsx)(q,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(Z||y)&&(0,g.jsxs)("div",{className:"kp-series-activity",children:[Z&&(0,g.jsxs)("button",{onClick:()=>it(p,Z),children:[(0,g.jsx)(q,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Z.version]}),y&&(0,g.jsxs)("button",{title:y.excerpt||y.title,onClick:()=>it(p,y),children:[(0,g.jsx)(q,{name:"reply",size:12}),(0,g.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+y.author,y.excerpt&&" \xB7 "+y.excerpt]})]})]})]},p.key)}),!e.rows.length&&(e.busy||e.syncing?(0,g.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,z)=>(0,g.jsxs)("div",{className:"kp-skeleton-row",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},z)),(0,g.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,g.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,g.jsx)("button",{className:"kp-btn",onClick:kt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,g.jsx)("button",{className:"kp-btn",onClick:Re,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,g.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!C&&!h&&(0,g.jsx)(an,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Oe.inboxMax,size:Oe.inbox,resize:St,dragging:f}),(0,g.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:fe&&C!==void 0&&(G||!C||m==="mail")?A.map((p,z)=>(0,g.jsx)("div",{className:"kp-route",hidden:z!==A.length-1,children:(0,g.jsx)(Zn,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:z===A.length-1,onReady:v,aiOpen:Ze&&z===A.length-1,closeAi:K,overlay:Oe.overlay,parent:z>0?A[z-1]?.title:void 0,back:gt,divider:Ze&&!Oe.overlay&&z===A.length-1?(0,g.jsx)(an,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Oe.ai,min:240,max:Oe.aiMax,resize:ht,dragging:f}):null,row:fe,box:e,t:n,locale:s,notify:Ke,select:qe,selectPart:ee=>qe(ee.id,ee.baseSubject,qt({kind:"mail",summary:ee,favorite:!1,replyCount:0,isReply:!!ee.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,g.jsxs)("div",{className:"kp-empty",children:[(0,g.jsx)(q,{name:"envelope",size:36}),(0,g.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),l==="settings"&&(0,g.jsx)(In,{boot:r,knownLists:oe,box:e,t:n,close:()=>u(void 0)}),l==="filter"&&(0,g.jsx)(En,{boot:r,box:e,t:n,close:()=>u(void 0)}),l==="shortcuts"&&(0,g.jsx)(zt,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>u(void 0),children:(0,g.jsx)("dl",{className:"kp-shortcuts",children:Be.map(p=>(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:p.keys.map(z=>(0,g.jsx)("kbd",{children:z},z))}),(0,g.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),rt&&(0,g.jsx)("div",{className:"kp-toast",role:"status",children:rt})]})}function er(){return{inject:["slots","locale"],apply(r){let t=hn(r),a=()=>(0,fn.createElement)(Xn,{useLocale:t.useLocale}),i=({size:e=19}={})=>(0,fn.createElement)(q,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},a)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(t.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},i))}}}var $r=er();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
