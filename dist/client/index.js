/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var en=Object.defineProperty;var rr=Object.getOwnPropertyDescriptor;var ir=Object.getOwnPropertyNames;var ar=Object.prototype.hasOwnProperty;var or=(r,e)=>{for(var i in e)en(r,i,{get:e[i],enumerable:!0})},sr=(r,e,i,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let t of ir(e))!ar.call(r,t)&&t!==i&&en(r,t,{get:()=>e[t],enumerable:!(a=rr(e,t))||a.enumerable});return r};var lr=r=>sr(en({},"__esModule",{value:!0}),r);var Kr={};or(Kr,{plugin:()=>_r});module.exports=lr(Kr);var mn=require("react");var Nt=require("react");function gn(r){let e=n=>r.locale.subscribe(n),i=()=>r.locale.getSnapshot();function a(n="auto"){let o=(0,Nt.useSyncExternalStore)(e,i,i),s=typeof o?.active=="string"?o.active:"en",l=String(n==="auto"?s:n).toLowerCase().startsWith("zh");return(0,Nt.useCallback)((u,m)=>l?u:m,[l])}function t(n="auto"){let o=(0,Nt.useSyncExternalStore)(e,i,i),s=typeof o?.active=="string"?o.active:"en",l=String(n==="auto"?s:n).toLowerCase().startsWith("zh");return{t:(0,Nt.useCallback)((m,p)=>l?m:p,[l]),locale:l?"zh":"en"}}return{useT:a,useLocale:t,localeSnapshot:i}}function kn(r,e,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return e("\u521A\u521A","just now");let t=Math.floor(a/6e4);if(t<1)return e("\u521A\u521A","just now");if(t<60)return e(`${t} \u5206\u949F\u524D`,`${t}m ago`);let n=Math.floor(t/60);if(n<24)return e(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let o=Math.floor(n/24);return o===1?e("\u6628\u5929","yesterday"):o<30?e(`${o} \u5929\u524D`,`${o}d ago`):cr(r)}function cr(r){if(!r||!Number.isFinite(r))return"\u2014";let e=new Date(r),i=a=>String(a).padStart(2,"0");return`${e.getFullYear()}-${i(e.getMonth()+1)}-${i(e.getDate())}`}function kt(r,e="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(e==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}var $=require("react");var pr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,dr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),ur={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function bn(r){let e=r.toLowerCase(),i=e.split("/").pop()??e;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function vn(r){let e=r.trim();return e.startsWith('"')&&e.endsWith('"')&&(e=e.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),e==="/dev/null"?e:e.startsWith("a/")||e.startsWith("b/")?e.slice(2):e}function fr(r){let e=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let o=0;o<e.length;o+=1){if(/^diff --git /.test(e[o])){i=o;break}if(/^--- /.test(e[o])&&o+2<e.length&&/^\+\+\+ /.test(e[o+1])&&/^@@ /.test(e[o+2])){i=o;break}}if(i<0){let o=e.findIndex(s=>/^@@ -\d/.test(s));if(o>=0){let s=o;for(;s>0&&(/^--- /.test(e[s-1])||/^\+\+\+ /.test(e[s-1]));)s-=1;i=s}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=e.slice(0,i).join(`
`),t=e.slice(i).join(`
`),n=[];for(let o of a.split(`
`)){if(/^---\s*$/.test(o))break;n.push(o)}return{diffText:t,commitMessage:n.join(`
`).trim()}}function mr(r){let e={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let t of a){let n=pr.exec(t.trim());if(n===null)continue;let o=n[1];if(!dr.has(o.toLowerCase()))continue;let s=ur[o.toLowerCase()]??o;e[s]===void 0&&(e[s]=[]),e[s].includes(n[2].trim())||e[s].push(n[2].trim())}return e}function hr(r){let e='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(e).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let t=a[1],n=a[2];if(t===n)return{oldPath:t,newPath:n};let s=r.slice(11).split(" b/");return s.length>=2?(t=s[0].replace(/^a\//,""),n=s.slice(1).join(" b/"),{oldPath:t,newPath:n}):{oldPath:t,newPath:n}}}function yn(r){let e=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=fr(e),t=mr(e);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:t,patchIds:[],diffText:""};let o=15e5,s=i.length>o,l=(s?i.slice(0,o):i).split(`
`),u=[],m,p,h=0,k=0,C=!1,D=!1,I=()=>{m!==void 0&&u.push(m),m=void 0,p=void 0},w=(N,f)=>{I();let b=f==="/dev/null"?N:f,P={oldPath:N,newPath:f,path:b,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:bn(b)};return m=P,C=!1,D=!1,P};for(let N=0;N<l.length;N+=1){let f=l[N];if(f.startsWith("diff --git ")){let y=hr(f),v=y?.oldPath??"unknown",R=y?.newPath??"unknown";w(v,R).headerLines.push(f);continue}if(f.startsWith("--- ")&&N+1<l.length&&l[N+1].startsWith("+++ ")){let y=vn(f.slice(4).split("	")[0]),v=vn(l[N+1].slice(4).split("	")[0]);m!==void 0&&m.hunks.length===0&&!D?m!==void 0&&(m.oldPath=m.oldPath!=="unknown"&&y==="/dev/null"?m.oldPath:y,m.newPath=v,m.path=v==="/dev/null"?m.oldPath!=="/dev/null"?m.oldPath:y:v,m.language=bn(m.path)):w(y,v),D=!0,m!==void 0&&(m.newPath==="/dev/null"||m.status==="removed"?(m.status="removed",m.path=m.oldPath==="/dev/null"?m.path:m.oldPath):(m.oldPath==="/dev/null"||m.status==="added")&&(m.status="added"),m.headerLines.push(f),m.headerLines.push(l[N+1])),N+=1;continue}if(m===void 0)if(/^@@ -\d/.test(f))w("unknown","unknown");else continue;let b=m;if(b===void 0)continue;if(f.startsWith("new file mode")){b.status="added",b.headerLines.push(f);continue}if(f.startsWith("deleted file mode")){b.status="removed",b.headerLines.push(f);continue}if(f.startsWith("rename from ")){b.status="renamed",b.oldPath=f.slice(12).trim(),b.headerLines.push(f);continue}if(f.startsWith("rename to ")){b.status="renamed",b.newPath=f.slice(10).trim(),b.path=b.newPath,b.headerLines.push(f);continue}if(f.startsWith("copy from ")){b.status="copied",b.oldPath=f.slice(10).trim(),b.headerLines.push(f);continue}if(f.startsWith("copy to ")){b.status="copied",b.newPath=f.slice(8).trim(),b.path=b.newPath,b.headerLines.push(f);continue}if(f.startsWith("GIT binary patch")||f.startsWith("Binary files ")&&f.endsWith(" differ")){b.isBinary=!0,b.status="binary",b.headerLines.push(f),C=!0;continue}if(C){b.headerLines.length<40&&b.headerLines.push(f);continue}if(f.startsWith("index ")||f.startsWith("similarity index ")||f.startsWith("dissimilarity index ")||f.startsWith("old mode ")||f.startsWith("new mode ")){b.headerLines.push(f);continue}let P=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(f);if(P!==null){p={oldStart:Number(P[1]),oldLines:P[2]===void 0?1:Number(P[2]),newStart:Number(P[3]),newLines:P[4]===void 0?1:Number(P[4]),header:P[5].trim(),lines:[]},b.hunks.push(p),h=p.oldStart,k=p.newStart;continue}if(p!==void 0){if(h>=p.oldStart+p.oldLines&&k>=p.newStart+p.newLines&&!f.startsWith("\\")){p=void 0;continue}if(f.startsWith("+")&&!f.startsWith("+++ ")){let y=f.slice(1);p.lines.push({type:"+",text:y,newNo:k}),k+=1,b.additions+=1}else if(f.startsWith("-")&&!f.startsWith("--- ")){let y=f.slice(1);p.lines.push({type:"-",text:y,oldNo:h}),h+=1,b.deletions+=1}else if(f.startsWith(" ")){let y=f.slice(1);p.lines.push({type:" ",text:y,oldNo:h,newNo:k}),h+=1,k+=1}else f.startsWith("\\")?p.lines.push({type:"\\",text:f.slice(1).trim()}):f===""&&(p.lines.push({type:" ",text:"",oldNo:h,newNo:k}),h+=1,k+=1)}}I();let W=new Map;for(let N of u){let f=W.get(N.path);if(!f){W.set(N.path,N);continue}f.hunks.push(...N.hunks),f.headerLines.push(...N.headerLines),f.additions+=N.additions,f.deletions+=N.deletions,f.isBinary||=N.isBinary}let q=[...W.values()],L=0,j=0;for(let N of q)L+=N.additions,j+=N.deletions,N.status==="added"&&(N.oldPath="/dev/null"),N.status==="removed"&&(N.newPath="/dev/null"),N.isBinary&&(N.language="binary");for(let N of q)N.status==="modified"&&N.hunks.length===0&&N.headerLines.some(f=>f.startsWith("rename from"))&&(N.status="renamed");return{isPatch:!0,files:q,additions:L,deletions:j,subjectTags:[],commitMessage:a,trailers:t,patchIds:[],diffText:i,...s?{truncated:!0}:{}}}function xn(r){let e=r.mail;if(!e?.patch?.isPatch||(e.parserVersion??0)>=3)return r;let i=e.patch.files.map(s=>s.path);if(new Set(i).size===i.length)return r;let a=e.bodyText,t=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let s of a.matchAll(t)){let c=s.index+s[0].length,l=a.slice(c).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(l)?.[1]?.toLowerCase()===e.id.toLowerCase()){a=a.slice(0,s.index);break}}let n=yn(a);if(!n.isPatch)return r;let o={files:n.files.map(s=>s.path),additions:n.additions,deletions:n.deletions};return{...r,summary:{...r.summary,...o},mail:{...e,...o,bodyText:a,patch:n}}}var xt=class extends Error{code;detail;constructor(e,i="lore-lens/error",a){super(e),this.name="ApiError",this.code=i,this.detail=a}};async function gr(r,e){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new xt(`Lore Lens RPC ${e} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let t=a&&"error"in a?a.error:void 0;throw new xt(t?.message??`Lore Lens RPC ${e} failed`,t?.code??"lore-lens/rpc")}return a.value}async function ue(r,e={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:e}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(t){if(t instanceof DOMException&&t.name==="AbortError")throw t;let n=t instanceof Error?t.message:String(t);throw new xt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return gr(a,r)}async function Je(r,e){return xn(await ue("mail.get",r,e))}async function Rt(r,e,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;let u=l instanceof Error?l.message:String(l);throw new xt(`Unable to reach Lore Lens backend: ${u}`,"lore-lens/network",u)}if(!a.ok||!a.body){let l=await a.text().catch(()=>""),u=`AI request failed with HTTP ${a.status}`,m="ai/http";try{let p=JSON.parse(l);p.error?.message&&(u=p.error.message),p.error?.code&&(m=p.error.code)}catch{l.trim()!==""&&(u=l.trim().slice(0,400))}e.onError?.({code:m,message:u});return}let t=a.body.getReader(),n=new TextDecoder,o="",s=!1,c=l=>{let u="message",m=[];for(let h of l.split(`
`)){let k=h.replace(/\r$/,"");k.startsWith("event:")?u=k.slice(6).trim():k.startsWith("data:")&&m.push(k.slice(5).trim())}if(m.length===0)return;let p;try{p=JSON.parse(m.join(`
`))}catch{p={text:m.join(`
`)}}u==="meta"?e.onMeta?.(p):u==="delta"?e.onDelta?.(typeof p.text=="string"?p.text:""):u==="done"?(s=!0,e.onDone?.(p)):u==="error"&&(s=!0,e.onError?.(p))};try{for(;;){let{done:l,value:u}=await t.read();if(l)break;o+=n.decode(u,{stream:!0});let m;for(;(m=/\r?\n\r?\n/.exec(o))!==null;){let p=o.slice(0,m.index);o=o.slice(m.index+m[0].length),c(p)}}o+=n.decode(),o.trim()&&c(o),!s&&!i?.aborted&&e.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;e.onError?.({code:"ai/stream",message:l instanceof Error?l.message:String(l)})}finally{try{t.releaseLock()}catch{}}}function Bt(r,e,i="text/plain;charset=utf-8"){let a=new Blob([e],{type:i}),t=URL.createObjectURL(a),n=document.createElement("a");n.href=t,n.download=r,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),2e3)}async function It(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let e=document.createElement("textarea");e.value=r,e.style.position="fixed",e.style.opacity="0",document.body.appendChild(e),e.select();let i=document.execCommand("copy");return e.remove(),i}catch{return!1}}var bt=require("react");var wn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var he=require("react/jsx-runtime");function H({name:r,size:e=16,filled:i=!1}){let a=wn[r];return(0,he.jsx)("svg",{"aria-hidden":"true",width:e,height:e,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((t,n)=>t.tag==="circle"?(0,he.jsx)("circle",{cx:t.cx,cy:t.cy,r:t.r,fill:t.fill,stroke:t.stroke,strokeWidth:t.strokeWidth},n):t.tag==="ellipse"?(0,he.jsx)("ellipse",{cx:t.cx,cy:t.cy,rx:t.rx,ry:t.ry,fill:t.fill,stroke:t.stroke,strokeWidth:t.strokeWidth},n):(0,he.jsx)("path",{d:t.d,fill:t.fill,stroke:t.stroke,strokeLinejoin:t.strokeLinejoin,strokeLinecap:t.strokeLinecap,strokeWidth:t.strokeWidth},n))})}function Ae({children:r,title:e}){return(0,he.jsxs)("summary",{className:"kp-disclosure",title:e,children:[(0,he.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,he.jsx)(H,{name:"right",size:15})}),r]})}function Pt({expanded:r,onClick:e,children:i}){return(0,he.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:e,children:(0,he.jsxs)("span",{className:"kp-disclosure-label",children:[(0,he.jsx)(H,{name:"right",size:13}),i]})})}function gt({open:r,children:e}){let i=(0,bt.useRef)(null),[a,t]=(0,bt.useState)(r);return(0,bt.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!r,r){t(!0);return}if(!a)return;let o=n.getAnimations?.()??[];if(!o.length){t(!1);return}let s=!1;return Promise.allSettled(o.map(c=>c.finished)).then(()=>{s||t(!1)}),()=>{s=!0}},[r,a]),(0,he.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,he.jsx)("div",{children:(r||a)&&e})})}function xe({icon:r,label:e,className:i,onClick:a,active:t,expanded:n,disabled:o,count:s,type:c="button"}){return(0,he.jsxs)("button",{type:c,className:"kp-tool"+(i?" "+i:""),"aria-label":s?e+" ("+s+")":e,title:s?e+" ("+s+")":e,"aria-pressed":t,"aria-expanded":n,disabled:o,onClick:a,children:[(0,he.jsx)(H,{name:r,filled:r==="star"&&t}),s!==void 0&&s>0&&(0,he.jsx)("small",{"aria-hidden":"true",children:s})]})}function At({title:r,close:e,children:i}){let a=(0,bt.useRef)(null);return(0,bt.useEffect)(()=>{let t=a.current;return t.showModal(),()=>t.close()},[]),(0,he.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:e,onClick:t=>{t.target===a.current&&e()},children:(0,he.jsxs)("div",{children:[(0,he.jsxs)("header",{children:[(0,he.jsx)("h2",{children:r}),(0,he.jsx)(xe,{label:"\u5173\u95ED / Close",icon:"close",onClick:e})]}),i]})})}var kr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function $t({type:r,t:e,version:i}){return(0,he.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,he.jsx)(H,{name:kr[r],size:13}),br(r,e),i?" v"+i:""]})}function br(r,e){switch(r){case"patch":return e("\u8865\u4E01","Patch");case"rfc":return e("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return e("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return e("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return e("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return e("\u8BC4\u5BA1","Review");default:return e("\u8BA8\u8BBA","Discussion")}}var vr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function tn(r,e,i){let a=r===void 0?void 0:vr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:e}function ce(r,e){if(r instanceof xt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return e?e(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return tn(r.code,r.message,e)}return r instanceof Error?r.message:String(r)}function yr(r,e){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==e.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function jt(r){let e=r.kind==="topic"?r:r.summary,i=e.baseSubject||e.subject,a=yr(e.excerpt,i),t;if(r.kind==="topic"){let n=r.messages.find(o=>o.id===r.latestId);if(a&&n?.inReplyTo&&n.id!==r.rootId&&n.excerpt===e.excerpt&&(t="reply"),!a){let o=r.parts?.find(s=>!s.isCover&&s.baseSubject&&s.baseSubject!==i);o&&(a=o.baseSubject,t="part")}}return{activity:r.activity,preview:a,previewSource:t,filePath:e.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||e.files?.length||0),additions:e.additions,deletions:e.deletions,authorEmail:e.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(n=>n.id),...(r.parts??[]).map(n=>n.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(n=>n.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:e.list,title:i,author:e.fromName||e.fromEmail,date:e.date,type:e.type,version:e.patchVersion,parts:e.patchTotal,replies:r.replyCount}}function Cn(r){return{rows:r.items.map(jt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function nn(r){let e=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${e(r.getMonth()+1)}-${e(r.getDate())}`}function Ln(r,e){let i=nn(r),a=new Date(r);a.setDate(a.getDate()-1);let t=nn(a),n=new Intl.DateTimeFormat(e,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return o=>{let s=new Date(o);if(!o||!Number.isFinite(s.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let c=nn(s),l=c===i?e==="zh"?"\u4ECA\u5929":"Today":c===t?e==="zh"?"\u6628\u5929":"Yesterday":c,u=n.format(s);return{heading:l,label:c===i||c===t?l+" "+u:c,full:c+" "+u,iso:s.toISOString()}}}function zt(r,e,i){return Math.round(Math.max(e,Math.min(r,i)))}function Mn(r,e,i,a,t){let n=Math.max(0,r-30),s=r<=730||n<600+(e?0:240),c=i&&!s,l=Math.max(240,Math.min(520,n-360-(c?240:0))),u=zt(a??r*.31,240,l),m=n-(e?0:u),p=Math.max(240,Math.min(480,m-360)),h=zt(t??m*.32,240,p);return{inbox:u,ai:h,overlay:s,aiMax:p,inboxMax:c?Math.min(l,n-360-h):l}}var Vt=require("react");var Sn=require("react/jsx-runtime");function rn({label:r,size:e,min:i,max:a,reverse:t=!1,resize:n,dragging:o}){let s=(0,Vt.useRef)();(0,Vt.useEffect)(()=>()=>{s.current&&o(!1)},[o]);function c(){let l=s.current;l&&(s.current=void 0,n(l.last,!0),o(!1))}return(0,Sn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":e,"aria-valuetext":e+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:l=>{!l.isPrimary||l.button!==0||(l.preventDefault(),l.currentTarget.focus({preventScroll:!0}),l.currentTarget.setPointerCapture(l.pointerId),s.current={id:l.pointerId,x:l.clientX,start:e,last:e},o(!0))},onPointerMove:l=>{let u=s.current;!u||u.id!==l.pointerId||(u.last=zt(u.start+(t?-1:1)*(l.clientX-u.x),i,a),n(u.last,!1))},onPointerUp:l=>{s.current?.id===l.pointerId&&c()},onLostPointerCapture:c,onKeyDown:l=>{let u=l.shiftKey?32:12,m=t?-1:1,p;if(l.key==="Home")p=i;else if(l.key==="End")p=a;else if(l.key==="ArrowLeft")p=e-u*m;else if(l.key==="ArrowRight")p=e+u*m;else return;l.preventDefault(),n(zt(p,i,a),!0)}})}var _t=require("react");function Tn(){let r,e=!1,i=0,a=!1,t=-1/0;function n(s){e=s.scrollTop<=1,i=0,r=void 0,a=!1}function o(s,c,l){if(!s||a||c.clientHeight<=0)return;let u=s<0?"newer":"older";if(r!==u&&(i=0),r=u,i=(u==="newer"?e&&c.scrollTop<=1:c.scrollTop+c.clientHeight>=c.scrollHeight-1)?i+Math.abs(s):0,!(i<l))return a=!0,u}return{beginTouch(s){n(s),t=-1/0},touch(s,c){return o(s,c,42)},wheel(s,c,l){let u=s<0?"newer":"older";return(l-t>180||r&&r!==u)&&n(c),t=l,o(s,c,24)}}}function Nn(r,e,i){let a=(0,_t.useRef)(i);a.current=i,(0,_t.useEffect)(()=>{let t=r.current;if(!t)return;let n=Tn(),o;function s(h){if(h.ctrlKey||h.shiftKey||!h.deltaY||Math.abs(h.deltaX)>=Math.abs(h.deltaY))return;let k=h.deltaMode===1?16:h.deltaMode===2?t.clientHeight:1,C=n.wheel(h.deltaY*k,t,h.timeStamp);C&&a.current(C)}function c(h){let k=h.touches[0];o=h.touches.length===1?{id:k.identifier,x:k.clientX,y:k.clientY,lastY:k.clientY}:void 0,o&&n.beginTouch(t)}function l(h){if(!o||!h||h.identifier!==o.id)return;let k=o.lastY-h.clientY;if(o.lastY=h.clientY,Math.abs(h.clientX-o.x)>Math.abs(h.clientY-o.y))return;let C=n.touch(k,t);C&&a.current(C)}function u(h){if(h.touches.length!==1){o=void 0;return}l(h.touches[0])}function m(h){l(h.changedTouches[0]),o=void 0}function p(){o=void 0}return t.addEventListener("wheel",s,{passive:!0}),t.addEventListener("touchstart",c,{passive:!0}),t.addEventListener("touchmove",u,{passive:!0}),t.addEventListener("touchend",m,{passive:!0}),t.addEventListener("touchcancel",p),()=>{t.removeEventListener("wheel",s),t.removeEventListener("touchstart",c),t.removeEventListener("touchmove",u),t.removeEventListener("touchend",m),t.removeEventListener("touchcancel",p)}},[r,e])}function xr(r){let e=[],i=0;for(;i<r.length;){let a=r[i];if(/\s/.test(a)){i+=1;continue}if(a==="("||a==="\uFF08"||a===")"||a==="\uFF09"){let o=a===")"||a==="\uFF09";e.push({type:o?"rparen":"lparen",value:a}),i+=1;continue}if(a==='"'||a==="\u201C"){let o=a==='"'?'"':"\u201D";i+=1;let s="";for(;i<r.length&&r[i]!==o;){if(r[i]==="\\"&&i+1<r.length){s+=r[i+1],i+=2;continue}s+=r[i],i+=1}i<r.length&&(i+=1),e.push({type:"phrase",value:s});continue}let t="";for(;i<r.length&&!/\s/.test(r[i])&&r[i]!=="("&&r[i]!==")"&&r[i]!=='"';)t+=r[i],i+=1;if(t.endsWith(":")&&i<r.length&&(r[i]==='"'||r[i]==="\u201C")){let o=r[i]==='"'?'"':"\u201D";i+=1;let s="";for(;i<r.length&&r[i]!==o;)s+=r[i],i+=1;i<r.length&&(i+=1),e.push({type:"word",value:`${t}"${s}"`});continue}let n=t.toUpperCase();n==="AND"||n==="&&"?e.push({type:"and",value:t}):n==="OR"||n==="||"?e.push({type:"or",value:t}):n==="NOT"&&t==="NOT"?e.push({type:"not",value:t}):t!==""&&e.push({type:"word",value:t})}return e}var an=class{constructor(e){this.tokens=e}tokens;index=0;parse(){return this.tokens.length===0?void 0:this.parseOr()}peek(){return this.tokens[this.index]}parseOr(){let e=[this.parseAnd()];for(;this.peek()?.type==="or"&&(this.index+=1,this.peek()!==void 0);)e.push(this.parseAnd());return e.length===1?e[0]:{kind:"or",children:e}}parseAnd(){let e=[];for(;this.peek()!==void 0&&this.peek().type!=="or"&&this.peek().type!=="rparen";){if(this.peek().type==="and"){this.index+=1;continue}e.push(this.parseUnary())}return e.length===0?{kind:"term",value:""}:e.length===1?e[0]:{kind:"and",children:e}}parseUnary(){let e=this.peek();if(e===void 0)return{kind:"term",value:""};if(e.type==="not")return this.index+=1,{kind:"not",child:this.parseUnary()};if(e.type==="lparen"){this.index+=1;let i=this.parseOr();return this.peek()?.type==="rparen"&&(this.index+=1),i}if(e.type==="word"||e.type==="phrase"){this.index+=1;let i=e.value,a=!1;e.type==="word"&&i.startsWith("-")&&i.length>1&&(a=!0,i=i.slice(1));let t=i.indexOf(":");if(e.type==="word"&&t>0){let n=i.slice(0,t).toLowerCase(),o=i.slice(t+1);if(o.startsWith('"')&&o.endsWith('"')&&(o=o.slice(1,-1)),o!==""){let s={kind:"term",key:n,value:o};return a?{kind:"not",child:s}:s}}if(i!==""){let n={kind:"term",value:i};return a?{kind:"not",child:n}:n}return{kind:"term",value:""}}return this.index+=1,{kind:"term",value:""}}};function wr(r){let e=xr(r.trim()),a=new an(e).parse();if(!(a!==void 0&&on(a)))return a}function on(r){return r.kind==="term"?r.value.trim()==="":r.kind==="and"||r.kind==="or"?r.children.every(on):on(r.child)}function Kt(r){return r==="favorite"||r==="patch"?r:"all"}function Ut(r){if(!/is:(?:"|“)?(?:unread|read)\b/i.test(r))return r;let e=!1;function i(n){if(n.kind==="term"){if(n.key==="is"&&/^(unread|read)$/i.test(n.value))return e=!0,"";let s=n.key?/[\s()“”"]/.test(n.value)?JSON.stringify(n.value):n.value:JSON.stringify(n.value);return(n.key?n.key+":":"")+s}if(n.kind==="not"){let s=i(n.child);return s?"NOT "+s:""}let o=n.children.map(i).filter(Boolean);return o.length<2?o[0]||"":"("+o.join(n.kind==="and"?" AND ":" OR ")+")"}let a=wr(r),t=a?i(a):"";return e?t:r}var B=require("react");var Rn="lore-lens/",Cr="kernel-post/";function Xe(r,e){try{let i=localStorage.getItem(Rn+r)??localStorage.getItem(Cr+r);return i===null?e:JSON.parse(i)??e}catch{return e}}function Oe(r,e){try{localStorage.setItem(Rn+r,JSON.stringify(e))}catch{}}function Qt(r,e){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+e}function Ht(r){let e={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return e;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let t=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(t){let n=t[1],o=t[2]??t[3];if(!e[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(o))){e[n]=o;continue}}i.push(a)}return e.text=i.join(" "),e}function Gt(r){let e=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[e.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...e].filter(Boolean).join(" ").trim()}function Lr(r){let e={...r,...Xe("view/"+r.id,{})};return{...e,query:Ut(e.query),readFilter:Kt(e.readFilter)}}function qt(r){return r.filter(e=>!e.builtin).map(Lr)}function Yt(r){ue("ui.save",r).catch(()=>{})}function In(r,e=ce){let[i,a]=(0,B.useState)(r.settings),[t,n]=(0,B.useState)(r.ui.selectedList||""),[o,s]=(0,B.useState)(Kt(r.ui.readFilter)),[c,l]=(0,B.useState)(Ut(r.ui.searchQuery||"")),[u,m]=(0,B.useState)(c),[p,h]=(0,B.useState)(r.ui.listMode||i.listMode),[k,C]=(0,B.useState)(r.ui.compact===!0),[D,I]=(0,B.useState)(r.flags),[w,W]=(0,B.useState)([]),[q]=(0,B.useState)(()=>Xe("reading",void 0)),[L,j]=(0,B.useState)(q?.row),[N,f]=(0,B.useState)(r.ui.diffMode||r.settings.diffMode),[b,P]=(0,B.useState)(qt(r.views)),[y,v]=(0,B.useState)(r.sync),[R,M]=(0,B.useState)({}),[_,Y]=(0,B.useState)({}),[E,Z]=(0,B.useState)("list"),De=(0,B.useRef)(),fe=(0,B.useRef)(new Map),Ke=(0,B.useRef)(w);Ke.current=w;let Le=(0,B.useRef)(!0),[Me,lt]=(0,B.useState)(0),[Se,ze]=(0,B.useState)(!1),[Ie,Ue]=(0,B.useState)(!1),[tt,ft]=(0,B.useState)(""),[mt,Ne]=(0,B.useState)(""),[Pe,re]=(0,B.useState)(""),[oe,me]=(0,B.useState)([]),[A,Q]=(0,B.useState)(!1),[ie,ae]=(0,B.useState)(r.sync.pendingNew),[nt,$e]=(0,B.useState)(r.sync.lastSyncAt),[Qe,ct]=(0,B.useState)(!1),[qe,vt]=(0,B.useState)(!1),ke=(0,B.useRef)(),Ge=(0,B.useRef)(r.ui.selectedId),Fe=(0,B.useRef)(),He=(0,B.useRef)(),rt=(0,B.useRef)(),Ve=(0,B.useRef)(),Ye=(0,B.useRef)(),it=(0,B.useRef)(!0),pe=JSON.stringify([t,c,p,o]),We=(0,B.useRef)(pe);We.current=pe,(0,B.useEffect)(()=>{let K=setTimeout(()=>l(u.trim()),240);return()=>clearTimeout(K)},[u]);let St=K=>{m(K),l(K.trim())};(0,B.useEffect)(()=>{Yt({selectedList:t,searchQuery:c,readFilter:o,listMode:p,compact:k})},[t,c,o,p,k]);let ht=(0,B.useCallback)(async(K=!1,te=!1)=>{if(K&&(rt.current||He.current||!ke.current))return;rt.current?.abort();let U=new AbortController;rt.current=U,ze(!0),Ne("");try{async function de(Re,dt){let Ze=await ue("list.query",{projection:"reader-v3",list:t,query:c,mode:p,readFilter:o,limit:i.pageSize,cursor:Re,loadOlder:dt,includeNew:!1},U.signal);return"rows"in Ze?Ze:Cn(Ze)}let O=await de(K?ke.current:null,K);if(U.signal.aborted||We.current!==pe)return;let T=fe.current.get(pe),G=[...O.rows],le=te&&T?.rows[0],pt=new Set;for(;le&&O.cursor&&O.rows.length&&!pt.has(O.cursor);){let Re=O.rows[O.rows.length-1];if(Re.date<le.date||Re.date===le.date&&Re.key.localeCompare(le.key)>=0)break;if(pt.add(O.cursor),O=await de(O.cursor,!1),U.signal.aborted||We.current!==pe)return;G.push(...O.rows)}let Ee=T?.rows??[],at=te&&Ee.length>0,Ot=new Map((K||at?Ee:[]).map(Re=>[Re.key,Re]));for(let Re of G)Ot.set(Re.key,Re);let Dt=[...Ot.values()].sort((Re,dt)=>dt.date-Re.date||Re.key.localeCompare(dt.key));if(K&&!G.length&&O.olderError)return Z("older"),Ne(O.olderError),!1;let Xt=at?T?.cursor:O.cursor,hn=at?T.more:O.hasMore&&!!Xt;if(ke.current=Xt,fe.current.set(pe,{rows:Dt,cursor:Xt,more:hn}),fe.current.size>12&&fe.current.delete(fe.current.keys().next().value),W(Dt),ft(pe),Ue(hn),ae(O.pending),Le.current){Le.current=!1;let Re=Ge.current;if(!q?.row&&Re&&!Dt.some(dt=>dt.id===Re)){let dt=await ue("mail.get",{id:Re,fetch:!1},U.signal);if(!U.signal.aborted&&dt.mail){let Ze=dt.summary;j(nr=>nr??{key:Ze.id,id:Ze.id,list:Ze.list,title:Ze.baseSubject,author:Ze.fromName,date:Ze.date,type:Ze.type,replies:0})}}else!q?.row&&!c&&o==="all"&&j(dt=>dt??Dt.find(Ze=>Ze.id===Re)??Dt[0])}return!0}catch(de){U.signal.aborted||(Z(K?"older":"list"),Ne(e(de)))}finally{rt.current===U&&(rt.current=void 0,ze(!1))}},[t,c,o,p,i.pageSize,i.hideBots,pe,q,e]);(0,B.useEffect)(()=>{He.current?.abort(),He.current=void 0;let K=fe.current.get(pe);W(K?.rows??[]),ft(K?pe:""),Ue(K?.more??!1),ke.current=K?.cursor,Ve.current?.abort(),Ve.current=void 0,Y({}),ct(!1),vt(!1)},[pe]),(0,B.useEffect)(()=>(ht(!1,!!fe.current.get(pe)),()=>rt.current?.abort()),[ht,Me]),(0,B.useEffect)(()=>{L&&Yt({selectedId:L.id})},[L?.id]);let yt=t?[t]:i.watchedLists;async function Tt(K=!1){if(!c||Ve.current)return;let te=new AbortController;Ve.current=te,ct(!0),Ne("");let U={..._};for(let O of yt)if(!(K&&!U[O]?.error)&&!(U[O]&&!U[O].error&&U[O].next===void 0)){try{let T=await ue("search.remote",{query:c,lists:[O],offset:U[O]?.next??0,limit:i.pageSize},te.signal);if(te.signal.aborted)return;if(T.error)throw new Error(T.error);U[O]={next:T.nextOffset}}catch(T){if(te.signal.aborted)return;U[O]={next:U[O]?.next??0,error:e(T)}}Y({...U})}if(te.signal.aborted)return;let de=yt.filter(O=>U[O]?.error);vt(yt.every(O=>!!U[O]&&!U[O].error&&U[O].next===void 0)),ct(!1),Ve.current=void 0,await ht(!1,!0),de.length&&We.current===pe&&(Z("remote"),Ne(de.map(O=>O+" \xB7 "+U[O].error).join(" | ")))}let d=(0,B.useCallback)(K=>{if(Fe.current)return Fe.current;let te=new AbortController;Ye.current=te,Q(!0);let U=K??[...new Set([...i.watchedLists,...t?[t]:[]])],de=ue("sync.run",{lists:U},te.signal).then(O=>{if(te.signal.aborted)return;re(O.errors.join(" \xB7 "));let T=U.filter(le=>O.errors.some(pt=>pt.startsWith(le+":")));me(O.errors.length===0?[]:T.length>0?T:U),v(O.status),M(le=>{let pt={...le};for(let Ee of U){delete pt[Ee];let at=O.errors.find(Ot=>Ot.startsWith(Ee+":"));at&&(pt[Ee]=at)}return pt}),$e(O.status.lastSyncAt),ae(O.status.pendingNew);let G=JSON.parse(We.current)[3]==="favorite";return O.fetched&&(!Ke.current.length||G)&&!He.current&&lt(le=>le+1),O}).catch(O=>{te.signal.aborted||(re(e(O)),me(U))}).finally(()=>{Ye.current===te&&(Fe.current=void 0,Ye.current=void 0,it.current&&Q(!1))});return Fe.current=de,de},[t,i.watchedLists,e]);(0,B.useEffect)(()=>{let K=!1;async function te(){Fe.current&&await Fe.current,K||await d()}te();let U=setInterval(()=>{document.hidden||d()},i.syncIntervalMinutes*6e4);return()=>{K=!0,clearInterval(U)}},[d,i.syncIntervalMinutes]),(0,B.useEffect)(()=>(it.current=!0,()=>{it.current=!1,Ye.current?.abort(),Ve.current?.abort(),He.current?.abort()}),[]);let z=(0,B.useRef)(Promise.resolve()),ee=(0,B.useCallback)((K,te)=>(z.current=z.current.then(async()=>{let U=await ue("flags.set",{id:K,kind:"favorite",value:te});if(it.current){I(U.flags);for(let de of fe.current.keys()){let[,O,,T]=JSON.parse(de);(T==="favorite"||/is:(?:starred|favorite)/.test(O))&&fe.current.delete(de)}/favorite|is:starred/.test(We.current)&&lt(de=>de+1)}}).catch(U=>{it.current&&(Z("flag"),De.current=()=>{ee(K,te)},Ne(e(U)))}),z.current),[e]);async function be(K=!1){if(He.current||rt.current||Ve.current||We.current!==pe)return!1;let te=new AbortController;He.current=te;try{let U=ie;if(K&&!U){let de=await d(t?[t]:void 0);if(!de||te.signal.aborted||We.current!==pe||(U=de.status.pendingNew,!U&&!de.ok))return!1}return U&&await ue("sync.applyNew",{},te.signal),te.signal.aborted||We.current!==pe?!1:!!await ht(!1,!0)}catch(U){return!te.signal.aborted&&We.current===pe&&(Z("new"),Ne(e(U))),!1}finally{He.current===te&&(He.current=void 0)}}function ye(K){K.hideBots!==i.hideBots&&fe.current.clear(),a(K)}return{settings:i,bookmark:q,diffMode:N,setDiffMode:f,views:b,setViews:P,status:y,scopeErrors:R,remoteState:_,remoteLists:yt,applyQuery:St,retry:()=>E==="remote"?Tt(!0):E==="new"?be():E==="flag"?De.current?.():ht(E==="older"),applySettings:ye,scope:t,setScope:n,filter:o,setFilter:s,query:c,draft:u,setDraft:m,mode:p,setMode:h,compact:k,setCompact:C,flags:D,favorite:ee,rows:w,loadedKey:tt,selected:L,setSelected:j,load:ht,more:Ie,busy:Se,error:mt,syncError:Pe,failedLists:oe,sync:d,syncing:A,lastSync:nt,pending:ie,showNew:be,searchArchive:Tt,searching:Qe,remoteDone:qe,listKey:pe}}var we=require("react");var x=require("react/jsx-runtime");function En({boot:r,knownLists:e=r.knownLists,box:i,t:a,close:t}){let[n,o]=(0,we.useState)(i.settings),[s,c]=(0,we.useState)("archives"),[l,u]=(0,we.useState)(""),[m,p]=(0,we.useState)(""),h=e.filter(v=>!n.watchedLists.includes(v)&&v.toLowerCase().includes(l.trim().toLowerCase())),[k,C]=(0,we.useState)(""),[D,I]=(0,we.useState)(!1),[w,W]=(0,we.useState)(""),[q,L]=(0,we.useState)(!1),[j,N]=(0,we.useState)();(0,we.useEffect)(()=>{if(s!=="reading")return;let v=new AbortController;return ue("models.list",{},v.signal).then(R=>{v.signal.aborted||N(R)}).catch(R=>{v.signal.aborted||C(ce(R,a))}),()=>v.abort()},[s]);let f=(v,R)=>o(M=>({...M,[v]:R}));function b(v){let R=v.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(R)){C(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(R)){if(n.watchedLists.length>=20){C(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}f("watchedLists",[...n.watchedLists,R])}u(""),p(""),C("")}async function P(){I(!0),C("");try{let v=await ue("settings.update",{settings:n});i.applySettings(v.settings),t()}catch(v){C(ce(v,a))}finally{I(!1)}}async function y(v){L(!0),W("");try{let R=await ue("providers.probe",{providerId:v,config:n});W(R.probe.message)}catch(R){W(ce(R,a))}finally{L(!1)}}return(0,x.jsxs)(At,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:t,children:[(0,x.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")]].map(([v,R])=>(0,x.jsx)("button",{"aria-pressed":s===v,onClick:()=>c(v),children:R},v))}),(0,x.jsxs)("div",{className:"kp-form",children:[s==="archives"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("div",{className:"kp-archive-picker",children:[(0,x.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,x.jsx)("input",{value:l,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:v=>{u(v.target.value),p("")},onKeyDown:v=>{v.key==="Enter"&&!v.nativeEvent.isComposing&&l.trim()&&(v.preventDefault(),b(l))}})]}),(0,x.jsxs)("div",{className:"kp-input-pair",children:[(0,x.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:m,disabled:!h.length,onChange:v=>p(v.target.value),children:[(0,x.jsx)("option",{value:"",disabled:!0,children:h.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),h.map(v=>(0,x.jsx)("option",{value:v,children:v},v))]}),(0,x.jsx)("button",{onClick:()=>b(m||l),disabled:!m&&!l.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,x.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,x.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(v=>(0,x.jsxs)("li",{children:[(0,x.jsx)(H,{name:"inbox"}),(0,x.jsx)("span",{children:v}),(0,x.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+v,onClick:()=>f("watchedLists",n.watchedLists.filter(R=>R!==v)),children:(0,x.jsx)(H,{name:"close",size:14})})]},v))}),(0,x.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,x.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:v=>f("syncIntervalMinutes",Number(v.target.value))})]})]}),s==="reading"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,x.jsxs)("select",{value:n.locale,onChange:v=>f("locale",v.target.value),children:[(0,x.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,x.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,x.jsx)("option",{value:"en",children:"English"})]})]}),(0,x.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,x.jsxs)("select",{value:n.aiLanguage,onChange:v=>f("aiLanguage",v.target.value),children:[(0,x.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,x.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,x.jsx)("option",{value:"en",children:"English"})]})]}),(0,x.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,x.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:v=>{let[R,M]=JSON.parse(v.target.value);o(_=>({..._,aiProvider:R,aiModel:M}))},children:[(0,x.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(j?.defaultSelection?" \xB7 "+j.defaultSelection.model:"")}),n.aiModel&&!j?.models.some(v=>v.provider===n.aiProvider&&v.id===n.aiModel)&&(0,x.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),j?.models.map(v=>(0,x.jsxs)("option",{value:JSON.stringify([v.provider,v.id]),children:[v.providerName," \xB7 ",v.name]},v.provider+"/"+v.id))]})]}),(0,x.jsxs)("label",{className:"kp-check",children:[(0,x.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:v=>f("hideBots",v.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,x.jsxs)("label",{className:"kp-check",children:[(0,x.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:v=>f("loadRemoteImages",v.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),s==="network"&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(v=>{let R=i.status.cursors[v];return(0,x.jsxs)("li",{children:[(0,x.jsx)("b",{children:v})," ",(0,x.jsx)("span",{children:R?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,x.jsx)("small",{children:i.scopeErrors[v]||(R?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(R.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},v)})}),(0,x.jsxs)("details",{children:[(0,x.jsx)(Ae,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,x.jsxs)("div",{className:"kp-form",children:[(0,x.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,x.jsxs)("select",{value:n.primarySource,onChange:v=>f("primarySource",v.target.value),children:[(0,x.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,x.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,x.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,x.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,x.jsxs)("select",{value:n.fallbackSource,onChange:v=>f("fallbackSource",v.target.value),children:[(0,x.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,x.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,x.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,x.jsxs)("label",{children:["HTTP URL",(0,x.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:v=>f("http",{...n.http,baseUrl:v.target.value})})]}),(0,x.jsxs)("label",{children:["NNTP",(0,x.jsx)("input",{value:n.nntp.host,onChange:v=>f("nntp",{...n.nntp,host:v.target.value})})]}),(0,x.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,x.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:v=>f("nntp",{...n.nntp,port:Number(v.target.value)})})]}),(0,x.jsxs)("label",{className:"kp-check",children:[(0,x.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:v=>f("nntp",{...n.nntp,tls:v.target.checked})}),"TLS"]}),(0,x.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(v=>(0,x.jsxs)("button",{disabled:q,onClick:()=>y("lore-"+v),children:[a("\u6D4B\u8BD5 ","Test "),v.toUpperCase()]},v))}),w&&(0,x.jsx)("p",{role:"status",children:w})]})]})]})]}),k&&(0,x.jsx)("p",{className:"kp-notice",role:"alert",children:k}),(0,x.jsxs)("footer",{children:[(0,x.jsx)("button",{onClick:t,children:a("\u53D6\u6D88","Cancel")}),(0,x.jsx)("button",{className:"kp-primary",onClick:P,disabled:D||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Dn({box:r,t:e,close:i}){let a=Ht(r.draft),[t,n]=(0,we.useState)(a.text),[o,s]=(0,we.useState)(a.author),[c,l]=(0,we.useState)(a.type),[u,m]=(0,we.useState)(a.since),[p,h]=(0,we.useState)(r.scope),[k,C]=(0,we.useState)(r.filter),[D,I]=(0,we.useState)(r.mode),{views:w,setViews:W}=r,[q,L]=(0,we.useState)(""),[j,N]=(0,we.useState)(""),f=Gt({text:t,author:o,type:c,since:u});function b(){r.setMode(D),r.applyQuery(f),r.setScope(p),r.setFilter(k),i()}async function P(){try{let y=await ue("views.save",{name:q,query:f||"since:1970-01-01",mode:D,scope:p,readFilter:k});Oe("view/"+y.view.id,{scope:p,readFilter:k,query:f}),W(qt(y.views)),L("")}catch(y){N(ce(y,e))}}return(0,x.jsxs)(At,{title:e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,x.jsxs)("div",{className:"kp-form",children:[(0,x.jsxs)("label",{children:[e("\u663E\u793A\u65B9\u5F0F","Group by"),(0,x.jsxs)("select",{value:D,onChange:y=>I(y.target.value),children:[(0,x.jsx)("option",{value:"topic",children:e("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,x.jsx)("option",{value:"mail",children:e("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,x.jsx)("option",{value:"patch",children:e("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,x.jsxs)("details",{open:!!t,children:[(0,x.jsx)(Ae,{children:e("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,x.jsxs)("label",{children:[e("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,x.jsx)("input",{value:t,onChange:y=>n(y.target.value)})]})]}),(0,x.jsxs)("label",{children:[e("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,x.jsx)("input",{value:o,onChange:y=>s(y.target.value)})]}),(0,x.jsxs)("div",{className:"kp-two",children:[(0,x.jsxs)("label",{children:[e("\u7C7B\u578B","Type"),(0,x.jsxs)("select",{value:c,onChange:y=>l(y.target.value),children:[(0,x.jsx)("option",{value:"",children:e("\u5168\u90E8","All")}),(0,x.jsx)("option",{value:"patch",children:"Patch"}),(0,x.jsx)("option",{value:"rfc",children:"RFC"}),(0,x.jsx)("option",{value:"pull",children:"Pull request"}),(0,x.jsx)("option",{value:"discuss",children:e("\u8BA8\u8BBA","Discussion")})]})]}),(0,x.jsxs)("label",{children:[e("\u65F6\u95F4\u8303\u56F4","Date range"),(0,x.jsxs)("select",{value:u,onChange:y=>m(y.target.value),children:[(0,x.jsx)("option",{value:"",children:e("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(y=>(0,x.jsx)("option",{value:y+"d",children:e("\u8FC7\u53BB "+y+" \u5929","Last "+y+" days")},y))]})]})]}),(0,x.jsxs)("details",{children:[(0,x.jsxs)(Ae,{children:[e("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",w.length]}),!w.length&&(0,x.jsx)("p",{className:"kp-muted",children:e("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,x.jsx)("ul",{className:"kp-subscriptions",children:w.map(y=>(0,x.jsxs)("li",{children:[(0,x.jsx)("button",{onClick:()=>{let v=Ht(y.query);n(v.text),s(v.author),l(v.type),m(v.since),h(y.scope??""),C(y.readFilter??"all"),y.mode&&I(y.mode)},children:y.name}),(0,x.jsx)("button",{title:e("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":e("\u5220\u9664\u89C6\u56FE ","Delete view ")+y.name,onClick:async()=>{try{let v=await ue("views.remove",{id:y.id});W(qt(v.views)),Oe("view/"+y.id,{})}catch(v){N(ce(v,e))}},children:(0,x.jsx)(H,{name:"trash",size:14})})]},y.id))}),(0,x.jsxs)("label",{children:[e("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,x.jsxs)("span",{className:"kp-input-pair",children:[(0,x.jsx)("input",{value:q,placeholder:e("\u89C6\u56FE\u540D\u79F0","View name"),onChange:y=>L(y.target.value)}),(0,x.jsx)("button",{onClick:P,disabled:!q.trim(),children:e("\u4FDD\u5B58","Save")})]})]})]}),j&&(0,x.jsx)("p",{className:"kp-notice",children:j})]}),(0,x.jsxs)("footer",{children:[(0,x.jsx)("button",{onClick:()=>{n(""),s(""),l(""),m(""),I("topic"),h(""),C("all")},children:e("\u91CD\u7F6E","Reset")}),(0,x.jsx)("button",{className:"kp-primary",onClick:b,children:e("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var _e=require("react");function sn(r,e=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,e-r*864e5),to:e}}var Mr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Et(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(e=>!Mr.has(e)&&!/^v?\d+$/.test(e)))]}function Pn(r,e){let i=new Set(Et([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=e.flatMap(Et).filter(n=>i.has(n)),t=(r.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Et);return[...new Set([...a.slice(0,3),...t.slice(0,2),...Et(r.baseSubject)])].slice(0,7)}function An(r,e,i,a,t,n){let{from:o,to:s}=sn(a,t),c=r.id.toLowerCase(),l=new Set([c,...(r.references||[]).map(h=>h.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),u=new Set(r.files||[]),m=new Set(Et(r.baseSubject)),p=new Map;for(let h of e){let k=h.id.toLowerCase();if(!k||k===c||!Number.isFinite(h.date)||h.date<o||h.date>s)continue;let C=new Set(Et(h.baseSubject+" "+(h.excerpt||""))),D=[...m].filter(L=>C.has(L)).length,I=n.filter(L=>C.has(L)),w=i.get(k);if(!w&&[...h.references||[],h.inReplyTo||"",h.id].some(L=>l.has(L.toLowerCase()))&&(w="thread"),!w&&r.seriesKey&&r.seriesKey===h.seriesKey&&(w="series"),!w&&h.files?.some(L=>u.has(L))&&(w="files"),!w&&m.size&&r.baseSubject.toLowerCase()===h.baseSubject.toLowerCase()&&(w="subject"),!w&&(D>=2||I.some(L=>/[_\d]/.test(L))&&(D||I.length>=2))&&(w="terms"),!w)continue;let W={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[w]+Math.min(D,8),q=p.get(k);(!q||q.score<W||q.score===W&&!q.source.mail.excerpt&&h.excerpt)&&p.set(k,{source:{mail:h,reason:w},score:W})}return[...p.values()].sort((h,k)=>k.score-h.score||k.source.mail.date-h.source.mail.date||h.source.mail.id.localeCompare(k.source.mail.id)).map(h=>h.source)}var ge=require("react");function Sr(r){let e=r.trim();if(/^https?:\/\//i.test(e)||/^mailto:/i.test(e))return e}function wt(r,e=""){let i=[],a=r,t=0,n=o=>{o!==""&&i.push(o)};for(;a.length>0;){let o=/`([^`]+)`/.exec(a),s=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),c=/\*\*([^*]+)\*\*/.exec(a),l=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),u=[];if(o&&u.push({start:o.index,len:o[0].length,type:"code",match:o}),s&&u.push({start:s.index,len:s[0].length,type:"link",match:s}),c&&u.push({start:c.index,len:c[0].length,type:"bold",match:c}),l){let h=l[0].startsWith("*")?l.index:l.index+1,k=l[0].replace(/^[^*]/,"");u.push({start:h,len:k.length,type:"italic",match:{...l,0:k}})}if(u.length===0){n(a);break}u.sort((h,k)=>h.start-k.start||h.len-k.len);let m=u[0];n(a.slice(0,m.start));let p=`${e}-${t++}`;if(m.type==="code")i.push((0,ge.createElement)("code",{key:p},m.match[1]));else if(m.type==="link"){let h=Sr(m.match[2]);h!==void 0?i.push((0,ge.createElement)("a",{key:p,href:h,target:"_blank",rel:"noopener noreferrer nofollow"},...wt(m.match[1],p))):i.push(m.match[1])}else m.type==="bold"?i.push((0,ge.createElement)("strong",{key:p},...wt(m.match[1],p))):m.type==="italic"&&i.push((0,ge.createElement)("em",{key:p},...wt(m.match[1],p)));a=a.slice(m.start+m.len)}return i}function ln(r){let e=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,t=0;for(;a<e.length;){let n=e[a];if(n.trim()===""){a+=1;continue}let o=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(n.trim());if(o!==null){let u=[];for(a+=1;a<e.length&&!/^```\s*$/.test(e[a].trim());)u.push(e[a]),a+=1;a<e.length&&(a+=1),i.push((0,ge.createElement)("pre",{key:`code-${t++}`},(0,ge.createElement)("code",{className:o[1]?`language-${o[1]}`:void 0},u.join(`
`))));continue}let s=/^(#{1,6})\s+(.*)$/.exec(n);if(s!==null){i.push((0,ge.createElement)(`h${s[1].length}`,{key:`h-${t++}`},...wt(s[2],`h${t}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(n)){i.push((0,ge.createElement)("hr",{key:`hr-${t++}`})),a+=1;continue}if(/^>\s?/.test(n)){let u=[];for(;a<e.length&&/^>\s?/.test(e[a]);)u.push(e[a].replace(/^>\s?/,"")),a+=1;i.push((0,ge.createElement)("blockquote",{key:`q-${t++}`},...ln(u.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(n)){let u=/^\s*\d+[.)]\s+/.test(n),m=[];for(;a<e.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(e[a]);){let p=e[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),h=`li-${t++}`,k=[];for(a+=1;a<e.length&&/^\s{2,}/.test(e[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(e[a]);)k.push(e[a].replace(/^\s{2,}/,"")),a+=1;m.push((0,ge.createElement)("li",{key:h},...wt(p,h),...k.length>0?[(0,ge.createElement)(ge.Fragment,{key:`${h}-n`},...ln(k.join(`
`)))]:[]))}i.push((0,ge.createElement)(u?"ol":"ul",{key:`list-${t++}`},...m));continue}if(/^\s*\|.*\|\s*$/.test(n)&&a+1<e.length&&/^\s*\|[\s:|-]+\|\s*$/.test(e[a+1])){let u=n.trim().replace(/^\||\|$/g,"").split("|").map(p=>p.trim());a+=2;let m=[];for(;a<e.length&&/^\s*\|.*\|\s*$/.test(e[a]);){let p=e[a].trim().replace(/^\||\|$/g,"").split("|").map(h=>h.trim());m.push((0,ge.createElement)("tr",{key:`tr-${t++}`},...p.map((h,k)=>(0,ge.createElement)("td",{key:k},...wt(h,`td-${t}-${k}`))))),a+=1}i.push((0,ge.createElement)("table",{key:`table-${t++}`},(0,ge.createElement)("thead",null,(0,ge.createElement)("tr",null,...u.map((p,h)=>(0,ge.createElement)("th",{key:h},...wt(p,`th-${h}`))))),(0,ge.createElement)("tbody",null,...m)));continue}let c=[];for(;a<e.length&&e[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(e[a]);)c.push(e[a]),a+=1;c.length||c.push(e[a++]);let l=`p-${t++}`;i.push((0,ge.createElement)("p",{key:l},...wt(c.join(`
`),l)))}return i}function Zt({text:r,className:e=""}){return r?(0,ge.createElement)("div",{className:`lr-md ${e}`.trim()},...ln(r)):null}var ve=require("react/jsx-runtime"),jn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function zn({data:r,lists:e,language:i,locale:a,budget:t,t:n,open:o}){let[s,c]=(0,_e.useState)(()=>String(Xe("timeline-days",7))),[l,u]=(0,_e.useState)(!1),[m,p]=(0,_e.useState)(""),[h,k]=(0,_e.useState)(""),[C,D]=(0,_e.useState)([]),[I,w]=(0,_e.useState)(0),[W,q]=(0,_e.useState)([]),[L,j]=(0,_e.useState)(""),[N,f]=(0,_e.useState)(""),b=(0,_e.useRef)();(0,_e.useEffect)(()=>()=>b.current?.abort(),[]);let P=Number(s),y=Number.isSafeInteger(P)&&P>=1;async function v(){if(!y||b.current)return;let M=new AbortController;b.current=M;let _=Date.now(),Y=sn(P,_),E=r.mail??r.summary,Z=[...new Set([E.list,...e].filter(Boolean))],De=new Map,fe=[];function Ke(Se,ze){for(let Ie of Se)De.set(Ie.id.toLowerCase(),ze),fe.push(Ie)}function Le(Se){M.signal.aborted||D(ze=>[...ze,Se])}function Me(){M.signal.throwIfAborted()}async function lt(Se,ze){let Ie="";if(await Rt(Se,{onDelta:Ue=>{M.signal.aborted||ze(Ue)},onError:Ue=>{Ie=Ue.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},M.signal),Me(),Ie)throw Error(Ie)}Oe("timeline-days",P),u(!0),p(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),j(""),q([]),w(0),D([]),k(""),f(kt(Y.from,a)+" \u2014 "+kt(Y.to,a));try{Ke(r.thread?.flat.map(A=>A.summary)??[],"thread"),Ke(r.seriesParts??[],"series");for(let A of r.revisions?.items??[])De.set(A.id.toLowerCase(),"revision"),fe.push({...E,id:A.id,date:A.date,subject:A.subject,baseSubject:A.subject,fromName:A.author,excerpt:void 0,files:void 0});let Se="";try{await lt({mailId:E.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},A=>{Se+=A})}catch{Me(),Le(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let ze=[];try{let A=JSON.parse(Se.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(A)&&(ze=A.filter(Q=>typeof Q=="string"))}catch{}let Ie=Pn(E,ze),Ue="since:"+new Date(Y.from).toISOString().slice(0,10),tt=Ie.map(A=>"subject:"+A),ft=[...tt,...(E.files||[]).slice(0,3).map(A=>'path:"'+A.replace(/["()]/g," ")+'"')],mt=A=>A.map(Q=>"("+Ue+" "+Q+")").join(" OR ");if(p(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),ft.length)try{let A;for(let Q=0;Q<3;Q++){let ie=await ue("list.query",{mode:"mail",limit:200,query:mt(ft),cursor:A,includeNew:!0,loadOlder:!1},M.signal);Me();for(let ae of ie.items)ae.kind==="mail"&&fe.push(ae.summary);if(ie.items.length<200||!ie.nextCursor||A===ie.nextCursor)break;A=ie.nextCursor}}catch(A){Me(),Le(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ce(A,n))}try{let A=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await ue("thread.load",{id:E.id,fetchRemote:!0},M.signal);Me(),Ke(A.thread?.flat.map(Q=>Q.summary)??[],"thread"),A.error&&Le(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+A.error)}catch(A){Me(),Le(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ce(A,n))}if(tt.length)for(let A of Z){p(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+A+"\u2026");try{let Q=0;for(let ie=0;ie<2;ie++){let ae=await ue("search.remote",{lists:[A],query:mt(tt),limit:100,offset:Q},M.signal);if(Me(),fe.push(...ae.items.map(nt=>nt.summary)),ae.error){Le(A+" \xB7 "+ae.error);break}if(ae.nextOffset===void 0||ae.nextOffset<=Q)break;ie===1&&Le(A+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),Q=ae.nextOffset}}catch(Q){Me(),Le(A+" \xB7 "+ce(Q,n))}}Me();let Ne=An(E,fe,De,P,_,Ie);w(Ne.length);for(let A of Ne.filter(Q=>!Q.mail.excerpt?.trim()).slice(0,4))try{let Q=await Je({id:A.mail.id,fetch:!0},M.signal);if(Me(),Q.mail){let ie=Q.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(ae=>!/^>|^Signed-off-by:|^-- $/.test(ae)).join(" ").trim();A.mail={...A.mail,excerpt:ie.slice(0,350)}}}catch{Me()}let Pe=Math.min(19e3,Math.floor((t||24e3)*.24)),re=0,oe=[],me=A=>JSON.stringify({date:new Date(A.mail.date).toISOString(),id:A.mail.id,from:A.mail.fromName,subject:A.mail.subject,relation:A.reason,excerpt:(A.mail.excerpt||"").slice(0,350)});for(let A of Ne){let Q=me(A).length+1;if(!(Q+re>Pe)&&(oe.push(A),re+=Q,oe.length===16))break}if(oe.sort((A,Q)=>A.mail.date-Q.mail.date||A.mail.id.localeCompare(Q.mail.id)),q(oe),!oe.length){p(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}p(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await lt({mailId:E.id,action:"custom",scope:"selection",language:i,selectionText:oe.map(me).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(Y.from).toISOString()+" to "+new Date(_).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},A=>j(Q=>Q+A)),p("")}catch(Se){M.signal.aborted||(k(ce(Se,n)),p(""))}finally{b.current===M&&(b.current=void 0,M.signal.aborted||u(!1))}}function R(){b.current?.abort(),b.current=void 0,u(!1),p(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,ve.jsxs)("section",{className:"kp-timeline",children:[(0,ve.jsxs)("form",{className:"kp-tools",onSubmit:M=>{M.preventDefault(),v()},children:[(0,ve.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,ve.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:l,value:s,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:M=>c(M.target.value)})," ",n("\u5929","days")]}),(0,ve.jsxs)("button",{type:"submit",disabled:l||!y,children:[(0,ve.jsx)(H,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),l&&(0,ve.jsx)("button",{type:"button",onClick:R,children:n("\u505C\u6B62","Stop")})]}),(0,ve.jsx)("small",{children:N||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),m&&(0,ve.jsx)("p",{role:"status",children:m}),h&&(0,ve.jsx)("p",{className:"kp-notice",role:"alert",children:h}),!!C.length&&(0,ve.jsxs)("details",{children:[(0,ve.jsxs)(Ae,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",C.length,")"]}),C.map((M,_)=>(0,ve.jsx)("p",{children:M},_))]}),L&&(0,ve.jsx)("div",{onClick:M=>{let _=M.target.closest("a");if(!_)return;let Y=new URL(_.href);if(Y.hostname!=="lore.kernel.org")return;let E="";try{E=decodeURIComponent(Y.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let Z=W.find(De=>De.mail.id===E);Z&&(M.preventDefault(),o(E,Z.mail.subject))},children:(0,ve.jsx)(Zt,{text:L})}),!!W.length&&(0,ve.jsxs)("div",{className:"kp-related",children:[(0,ve.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",W.length," / ",I]}),W.map(({mail:M,reason:_})=>(0,ve.jsxs)("button",{onClick:()=>o(M.id,M.baseSubject),children:[(0,ve.jsx)("time",{children:kt(M.date,a)}),(0,ve.jsx)("span",{children:M.baseSubject}),(0,ve.jsx)("small",{children:n(jn[_][0],jn[_][1])})]},M.id))]})]})}var ne=require("react");function Ct(r){let e=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?e.split(/^(?:diff --git |--- a\/)/m)[0]:e).split(`
`),t=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let o=a[n];if(/^--\s*$/.test(o)){t.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let s="prose";/^>/.test(o)?s="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(o)?s="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(o.trim())?s="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(o)?s="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(o)&&(s="code");let c=n++;for(;n<a.length&&a[n].trim();){let l=a[n];if(/^---?\s*$/.test(l)||s==="quote"!==/^>/.test(l)||s==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(l)||s==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(l))break;n++}t.push({kind:s,text:a.slice(c,n).join(`
`)})}return t}var Lt=require("react");var Nr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Rr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Ir={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function cn(r,e=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||e&&i.startsWith("mailto:"))}function Hn(r,e){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let t;try{t=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),o=(c,l)=>{if(c.nodeType===Node.TEXT_NODE){l.appendChild(n.createTextNode(c.textContent??""));return}if(c.nodeType!==Node.ELEMENT_NODE)return;let u=c,m=u.tagName.toLowerCase();if(Rr.has(m))return;if(m==="img"){a+=1;let k=u.getAttribute("src")??"",C=u.getAttribute("alt")??"",D=/^https?:\/\//i.test(k.trim());if(!e.allowRemoteImages||!cn(k,!1)||!D){i+=1;let w=n.createElement("span");w.setAttribute("class","lr-img-blocked"),w.textContent=e.blockedLabel(C),l.appendChild(w);return}let I=n.createElement("img");I.setAttribute("src",k.trim()),I.setAttribute("alt",C.slice(0,200)),I.setAttribute("loading","lazy"),I.setAttribute("referrerpolicy","no-referrer"),l.appendChild(I);return}if(!Nr.has(m)){for(let k of Array.from(u.childNodes))o(k,l);return}let p=n.createElement(m),h=Ir[m];if(h!==void 0)for(let k of Array.from(u.attributes)){let C=k.name.toLowerCase();if(!C.startsWith("on")&&h.has(C)){if(C==="href"||C==="src"){m==="a"&&cn(k.value,!0)&&p.setAttribute("href",k.value.trim()),m==="img"&&cn(k.value,!1)&&p.setAttribute("src",k.value.trim());continue}if(C==="colspan"||C==="rowspan"||C==="span"||C==="start"){let D=Number(k.value);Number.isFinite(D)&&D>=1&&D<=100&&p.setAttribute(C,String(Math.floor(D)));continue}p.setAttribute(C,k.value.slice(0,500))}}m==="a"&&p.getAttribute("href")!==void 0&&(p.setAttribute("target","_blank"),p.setAttribute("rel","noopener noreferrer nofollow"));for(let k of Array.from(u.childNodes))o(k,p);l.appendChild(p)},s=t.body;if(s!==null)for(let c of Array.from(s.childNodes))o(c,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var V=require("react/jsx-runtime");function Ft(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((e,i)=>{if(!/^https?:\/\//.test(e))return e;let a=e.replace(/[.,;]+$/,"");return(0,V.jsxs)("span",{children:[(0,V.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),e.slice(a.length)]},i)})}function Er({text:r}){let e=new Map,i,a;return(0,V.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((t,n)=>{let o=t.match(/^(?:> ?)+/)?.[0]||"",s=o.split(">").length-1,c=t.slice(o.length);for(let p of e.keys())p>s&&e.delete(p);i!==void 0&&s<i&&(i=void 0),/^--\s*$/.test(c)&&(i=s),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(c)&&(a=s),a!==void 0&&(s<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(c))&&(a=void 0);let l=c.trimStart().match(/^(`{3,}|~{3,})/)?.[1],u=e.get(s);u&&c.trim().startsWith(u)?e.delete(s):!u&&l&&e.set(s,l);let m=!!(u||l)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(c)||/[;{}]\s*$/.test(c);return(0,V.jsxs)(Lt.Fragment,{children:[n>0&&`
`,o,m?(0,V.jsx)("span",{translate:"no",children:Ft(c)}):c.split(/(`[^`]+`)/).map((p,h)=>p.startsWith("`")?(0,V.jsx)("code",{children:p},h):(0,V.jsx)(Lt.Fragment,{children:Ft(p)},h))]},n)})})}function qn({mail:r,images:e,t:i,matches:a}){let t=(0,Lt.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?Hn(r.bodyHtml,{allowRemoteImages:e,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,e,i]);return t?(0,V.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:t}}):(0,V.jsx)("div",{className:"kp-prose",children:Ct(r).map((n,o)=>{let s=Ft(n.text);return n.kind==="quote"||n.kind==="signature"?(0,V.jsxs)("details",{"data-paragraph":o,className:"kp-fold",children:[(0,V.jsx)(Ae,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,V.jsx)("div",{className:"kp-review-slot","data-slot":o,translate:"no",children:a?.map((c,l)=>c.index===o&&(0,V.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":l,children:[(0,V.jsx)(H,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",c.location.path,":",c.location.line]},l))}),n.kind==="quote"?(0,V.jsx)(Er,{text:n.text}):(0,V.jsx)("pre",{children:s})]},o):n.kind==="code"?(0,V.jsx)("pre",{"data-paragraph":o,children:s},o):n.kind==="list"?(0,V.jsx)("ul",{"data-paragraph":o,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((c,l)=>(0,V.jsx)("li",{children:Ft(c.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},l))},o):n.kind==="changelog"?(0,V.jsx)("blockquote",{"data-paragraph":o,"data-change-note":!0,children:s},o):(0,V.jsx)("p",{"data-paragraph":o,children:Ft(n.text.replace(/\n/g," "))},o)})})}function Fn({mail:r,parts:e,select:i,showFile:a,t}){let[n,o]=(0,Lt.useState)(!1),[s,c]=(0,Lt.useState)(!1),l=e.findIndex(p=>p.id===r.id),u=r.patch.files,m=Math.max(1,...u.map(p=>p.additions+p.deletions));return(0,V.jsxs)(V.Fragment,{children:[e.length>1&&(0,V.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,V.jsxs)(Ae,{children:[(0,V.jsx)(H,{name:"envelope"}),t("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,V.jsx)("small",{children:e.length})]}),(0,V.jsxs)("div",{className:"kp-series-nav",children:[t("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,l+1)," / ",e.length,(0,V.jsx)("span",{className:"kp-flex"}),[[-1,t("\u4E0A\u4E00\u5C01","Previous")],[1,t("\u4E0B\u4E00\u5C01","Next")]].map(([p,h])=>{let k=e[l+Number(p)];return(0,V.jsx)("button",{disabled:!k,onClick:()=>i(k),children:h},p)})]}),e.map((p,h)=>(0,V.jsx)(gt,{open:n||e.length<=5||h===0||Math.abs(h-Math.max(l,1))<=1,children:(0,V.jsxs)("button",{disabled:p.id===r.id,onClick:()=>i(p),children:[(0,V.jsx)("code",{children:p.isCover?"00":String(p.patchIndex??"\u2013").padStart(2,"0")}),(0,V.jsx)("span",{children:p.baseSubject}),(0,V.jsx)(H,{name:"right",size:12})]})},p.id)),e.length>5&&(0,V.jsx)(Pt,{expanded:n,onClick:()=>o(!n),children:n?t("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):t("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),u.length>0&&(0,V.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,V.jsxs)(Ae,{children:[(0,V.jsx)(H,{name:"files"}),t("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,V.jsxs)("small",{children:[u.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),u.map((p,h)=>(0,V.jsx)(gt,{open:s||h<5,children:(0,V.jsxs)("button",{onClick:()=>a(p.path),children:[(0,V.jsx)("span",{className:"kp-path",children:p.path}),(0,V.jsxs)("small",{className:"kp-plus",children:["+",p.additions]}),(0,V.jsxs)("small",{className:"kp-minus",children:["\u2212",p.deletions]}),(0,V.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,V.jsx)("i",{style:{width:100*p.additions/m+"%"}}),(0,V.jsx)("b",{style:{width:100*p.deletions/m+"%"}})]})]})},p.path)),u.length>5&&(0,V.jsx)(Pt,{expanded:s,onClick:()=>c(!s),children:s?t("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):t("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var et=require("react");var Wt=class{diff(e,i,a={}){let t;typeof a=="function"?(t=a,a={}):"callback"in a&&(t=a.callback);let n=this.castInput(e,a),o=this.castInput(i,a),s=this.removeEmpty(this.tokenize(n,a)),c=this.removeEmpty(this.tokenize(o,a));return this.diffWithOptionsObj(s,c,a,t)}diffWithOptionsObj(e,i,a,t){var n;let o=w=>{if(w=this.postProcess(w,a),t){setTimeout(function(){t(w)},0);return}else return w},s=i.length,c=e.length,l=1,u=s+c;a.maxEditLength!=null&&(u=Math.min(u,a.maxEditLength));let m=(n=a.timeout)!==null&&n!==void 0?n:1/0,p=Date.now()+m,h=[{oldPos:-1,lastComponent:void 0}],k=this.extractCommon(h[0],i,e,0,a);if(h[0].oldPos+1>=c&&k+1>=s)return o(this.buildValues(h[0].lastComponent,i,e));let C=-1/0,D=1/0,I=()=>{for(let w=Math.max(C,-l);w<=Math.min(D,l);w+=2){let W,q=h[w-1],L=h[w+1];q&&(h[w-1]=void 0);let j=!1;if(L){let f=L.oldPos-w;j=L&&0<=f&&f<s}let N=q&&q.oldPos+1<c;if(!j&&!N){h[w]=void 0;continue}if(!N||j&&q.oldPos<L.oldPos?W=this.addToPath(L,!0,!1,0,a):W=this.addToPath(q,!1,!0,1,a),k=this.extractCommon(W,i,e,w,a),W.oldPos+1>=c&&k+1>=s)return o(this.buildValues(W.lastComponent,i,e))||!0;h[w]=W,W.oldPos+1>=c&&(D=Math.min(D,w-1)),k+1>=s&&(C=Math.max(C,w+1))}l++};if(t)(function w(){setTimeout(function(){if(l>u||Date.now()>p)return t(void 0);I()||w()},0)})();else for(;l<=u&&Date.now()<=p;){let w=I();if(w)return w}}addToPath(e,i,a,t,n){let o=e.lastComponent;return o&&!n.oneChangePerToken&&o.added===i&&o.removed===a?{oldPos:e.oldPos+t,lastComponent:{count:o.count+1,added:i,removed:a,previousComponent:o.previousComponent}}:{oldPos:e.oldPos+t,lastComponent:{count:1,added:i,removed:a,previousComponent:o}}}extractCommon(e,i,a,t,n){let o=i.length,s=a.length,c=e.oldPos,l=c-t,u=0;for(;l+1<o&&c+1<s&&this.equals(a[c+1],i[l+1],n);)l++,c++,u++,n.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return u&&!n.oneChangePerToken&&(e.lastComponent={count:u,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=c,l}equals(e,i,a){return a.comparator?a.comparator(e,i):e===i||!!a.ignoreCase&&e.toLowerCase()===i.toLowerCase()}removeEmpty(e){let i=[];for(let a=0;a<e.length;a++)e[a]&&i.push(e[a]);return i}castInput(e,i){return e}tokenize(e,i){return Array.from(e)}join(e){return e.join("")}postProcess(e,i){return e}get useLongestToken(){return!1}buildValues(e,i,a){let t=[],n;for(;e;)t.push(e),n=e.previousComponent,delete e.previousComponent,e=n;t.reverse();let o=t.length,s=0,c=0,l=0;for(;s<o;s++){let u=t[s];if(u.removed)u.value=this.join(a.slice(l,l+u.count)),l+=u.count;else{if(!u.added&&this.useLongestToken){let m=i.slice(c,c+u.count);m=m.map(function(p,h){let k=a[l+h];return k.length>p.length?k:p}),u.value=this.join(m)}else u.value=this.join(i.slice(c,c+u.count));c+=u.count,u.added||(l+=u.count)}}return t}};var pn=class extends Wt{constructor(){super(...arguments),this.tokenize=Dr}equals(e,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!e.includes(`
`))&&(e=e.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(e,i,a)}},Wn=new pn;function dn(r,e,i){return Wn.diff(r,e,i)}function Dr(r,e){e.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let t=0;t<a.length;t++){let n=a[t];t%2&&!e.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}var se=require("react/jsx-runtime");async function On(r,e,i){let a=await Je({id:r,fetch:!0},e);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let t=a.summary.patchTotal||1,n=u=>new Map(u.filter(m=>m.patchIndex&&!m.isCover).map(m=>[m.patchIndex,m])),o=n(a.seriesParts||[]);(t>1||a.summary.isCover)&&o.size<t&&(await ue("thread.load",{id:r,fetchRemote:!0},e),a=await Je({id:r,fetch:!1},e),o=n(a.seriesParts||[]));let s=t===1&&!a.summary.isCover?[r]:Array.from({length:t},(u,m)=>o.get(m+1)?.id),c=s.flatMap((u,m)=>u?[]:[m+1]);if(c.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+c.join(", "));let l=new Map;for(let u of s){let m=u===r?a.mail:(await Je({id:u,fetch:!0},e)).mail;if(!m?.patch.files.length||m.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+u);for(let p of m.patch.files){if(p.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+p.path);let h=[...p.headerLines,...p.hunks.flatMap(k=>["@@ -"+k.oldStart+","+k.oldLines+" +"+k.newStart+","+k.newLines+" @@ "+k.header,...k.lines.map(C=>C.type+C.text)])];l.set(p.path,(l.get(p.path)||"")+h.join(`
`)+`
`)}}return l}function Bn({compareFrom:r,mail:e,items:i,t:a,select:t,original:n}){let o=i.filter(L=>L.id!==e.id&&L.version!==e.patchVersion).sort((L,j)=>(j.version??0)-(L.version??0)),[s,c]=(0,et.useState)(r||o[0]?.id||""),[l,u]=(0,et.useState)(),[m,p]=(0,et.useState)(!1),[h,k]=(0,et.useState)(""),[C,D]=(0,et.useState)(""),I=(0,et.useRef)();(0,et.useEffect)(()=>()=>I.current?.abort(),[]),(0,et.useEffect)(()=>{r&&o.some(L=>L.id===r)&&w()},[r]);async function w(){let L=new AbortController;I.current=L,p(!0),u(void 0),k("");try{let j=await On(s,L.signal,a),N=await On(e.id,L.signal,a);L.signal.aborted||(u([j,N]),D([...new Set([...j.keys(),...N.keys()])].find(f=>j.get(f)!==N.get(f))||""))}catch(j){L.signal.aborted||k(ce(j,a))}finally{L.signal.aborted||p(!1)}}let W=(0,et.useMemo)(()=>l&&C?dn(l[0].get(C)||"",l[1].get(C)||"",{timeout:350}):void 0,[l,C]),q=Ct(e).filter(L=>L.kind==="changelog");return(0,se.jsxs)("section",{className:"kp-document",children:[(0,se.jsx)("div",{className:"kp-section-head",children:(0,se.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),q.length>0?(0,se.jsxs)("div",{className:"kp-rev-note",children:[(0,se.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author\u2019s change notes")}),q.map((L,j)=>(0,se.jsx)("pre",{children:L.text},j)),(0,se.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,se.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,se.jsx)("div",{className:"kp-related",children:i.map(L=>(0,se.jsxs)("button",{disabled:L.id===e.id,onClick:()=>t(L.id,L.subject),children:[(0,se.jsxs)("code",{children:["v",L.version??"?"]}),(0,se.jsx)("span",{children:L.subject})]},L.id))}),o.length?(0,se.jsxs)("div",{className:"kp-tools",children:[(0,se.jsx)("select",{"aria-label":a("\u5BF9\u7167\u7248\u672C","Compare revision"),disabled:m,value:s,onChange:L=>{u(void 0),k(""),c(L.target.value)},children:o.map(L=>(0,se.jsxs)("option",{value:L.id,children:["v",L.version," \u2192 v",e.patchVersion]},L.id))}),(0,se.jsx)("button",{disabled:m,onClick:w,children:m?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}):(0,se.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),h&&(0,se.jsx)("p",{role:"alert",className:"kp-notice",children:h}),l&&(C?(0,se.jsxs)(se.Fragment,{children:[(0,se.jsxs)("label",{children:[a("\u6709\u53D8\u5316\u7684\u6587\u4EF6","Changed file")," ",(0,se.jsx)("select",{value:C,onChange:L=>D(L.target.value),children:[...new Set([...l[0].keys(),...l[1].keys()])].filter(L=>l[0].get(L)!==l[1].get(L)).map(L=>(0,se.jsx)("option",{children:L},L))})]}),W?(0,se.jsx)("pre",{className:"kp-rev-code",children:W.map((L,j)=>(0,se.jsx)("span",{"data-side":L.added?"new":L.removed?"old":"both",children:L.value},j))}):(0,se.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,se.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Be=require("react");function un(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*Jt(r,e,{language:i,budget:a,t},n){let o=un(a),s=!1;for(let c=0;c<r.length&&!n.aborted;){let l=[],u=0;for(let C=c;C<r.length;C++){let D="[[P"+(l.length+1)+`]]
`+r[C];if(l.length&&(s||u+D.length+2>o))break;l.push(D),u+=D.length+2}let m="",p="";if(await Rt({mailId:e,action:"translate",scope:"selection",language:i,selectionText:l.join(`

`),question:"Translate each numbered passage under USER SELECTED CODE/TEXT, including quoted correspondence. Adjacent passages may continue the same sentence. Preserve the original order, line breaks, indentation, list markers and technical identifiers. Return exactly one [[Pn]] and its translation per passage. The page restores quote prefixes and formatting. Do not add quote markers, Markdown, explanations or original text alongside the translation."},{onDelta:C=>{m+=C},onError:C=>{p=C.message||t("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(p)throw Error(p);let h=[...m.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],k=h.map(C=>C[2].trim());if(h.length!==l.length||h.some((C,D)=>Number(C[1])!==D+1)||k.some(C=>!C)){if(l.length>1){s=!0;continue}let C=m.replace(/\[\[P\d+\]\]/g,"").trim();if(!C)throw Error(t("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));k=[C]}yield{offset:c,values:k},c+=k.length}}var Mt=require("react");function $n(r){return r.split(`
`).some(e=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(e))}function Vn(r,e){let i=[],a,t,n=[];function o(){let s=n;if(n=[],!s.length||!s.some(l=>/[\w]{3}/.test(l)&&(/^[+-]/.test(l)||/[();{}]|->/.test(l))))return;let c;for(let l of e)if(!(a&&a!==l.path&&a!==l.oldPath&&a!==l.newPath)){for(let u of l.hunks)if(!(t!==void 0&&u.newStart!==t))for(let m=0;m+s.length<=u.lines.length;m++){if(!s.every((k,C)=>{let D=u.lines[m+C];return k===D.type+D.text||!/^[+-]/.test(k)&&k===D.text}))continue;if(c)return;let p=u.lines[m+Math.max(0,s.findIndex(k=>/^[+-]/.test(k)))],h=p.type==="-"?p.oldNo:p.newNo;h!==void 0&&(c={path:l.path,line:h,side:p.type==="-"?"old":"new"})}}c&&i.push(c)}for(let s of r.split(`
`)){let c=/^> ?(.*)$/.exec(s)?.[1];if(c===void 0||c.startsWith(">")||!c.trim()){o();continue}let l=/^diff --git a\/.+ b\/(.+)$/.exec(c),u=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(c);l||u||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(c)?(o(),l&&(a=l[1],t=void 0),u&&(t=Number(u[1])),c.startsWith("+++ b/")&&(a=c.slice(6))):/^[ +\-\t]|[();{}]|->/.test(c)?n.push(c):o()}return o(),i}function _n(r,e){let i=(0,Mt.useMemo)(()=>{let o=[];for(let[s,c]of Ct(r).entries())if(c.kind==="quote")for(let l of c.text.split(`
`)){let u=l.match(/^(?:> ?)+/)?.[0]??"",m=u.split(">").length-1,p=o.at(-1),h="> "+l.slice(u.length);p?.index===s&&p.depth===m?p.lines.push(h):o.push({index:s,depth:m,lines:[h]})}return o.map(({index:s,depth:c,lines:l})=>({index:s,depth:c,text:l.join(`
`)})).filter(s=>$n(s.text))},[r]),a=(0,Mt.useRef)(new Map),[t,n]=(0,Mt.useState)();return(0,Mt.useEffect)(()=>{if(!e||!i.length||t?.source===r)return;let o=new AbortController;async function s(){let c=[],l=new Set([r.id.toLowerCase()]),u=r,m=Math.max(...i.map(p=>p.depth));for(let p=1;p<=m;p++){let h=u.inReplyTo||u.references?.at(-1);if(!h||l.has(h.toLowerCase()))break;let k=h.toLowerCase();l.add(k);let C=a.current.get(k)??(await Je({id:h,fetch:!0},o.signal)).mail;if(o.signal.aborted)return;if(!C||C.id.toLowerCase()!==k)break;if(a.current.set(k,C),C.isPatch&&!C.patch.truncated)for(let D of i.filter(I=>I.depth===p))for(let I of Vn(D.text,C.patch.files))c.push({index:D.index,location:I,mail:C});u=C}o.signal.aborted||n({source:r,matches:c})}return s().catch(()=>{}),()=>o.abort()},[r,i,e,t]),t?.source===r?t.matches:Pr}var Pr=[];var Ce=require("react/jsx-runtime");function Ar(r,e,i){e.replaceChildren(...Array.from(r.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),t=[];for(;a.nextNode();){let n=a.currentNode,o=n.data;if(!(!o.trim()||!/\p{L}/u.test(o)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(o)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let s=0;s<o.length;){let c=Math.min(s+i-24,o.length);if(c<o.length){let l=o.lastIndexOf(" ",c);l>s+i/3&&(c=l+1)}o.slice(s,c).trim()&&t.push({node:n,original:o,start:s,end:c}),s=c}}return{passages:t,cursor:0}}function Kn({mail:r,language:e,budget:i,visible:a,images:t,t:n,inspect:o},s){let c=(0,Be.useRef)(null),l=(0,Be.useRef)(null),u=(0,Be.useRef)(),[m,p]=(0,Be.useState)(0),[h,k]=(0,Be.useState)(""),[C,D]=(0,Be.useState)(0),I=un(i);(0,Be.useLayoutEffect)(()=>{u.current=void 0,p(0),k("")},[r,e,t,I]),(0,Be.useLayoutEffect)(()=>{if(s&&!u.current&&c.current&&l.current&&(u.current=Ar(c.current,l.current,I),p(u.current.passages.length)),!u.current)return;let j=(s?c:l).current?.querySelectorAll("details"),N=(s?l:c).current?.querySelectorAll("details");j?.forEach((f,b)=>{N?.[b]&&(N[b].open=f.open)})},[r,t,e,I,s]),(0,Be.useEffect)(()=>{if(!s||!a||!u.current)return;let j=u.current,N=new AbortController;async function f(){let b=j.passages.slice(j.cursor).map(P=>P.original.slice(P.start,P.end));for await(let{values:P}of Jt(b,r.id,{language:e,budget:i,t:n},N.signal)){if(N.signal.aborted)return;let y=new Set;P.forEach((v,R)=>{let M=j.passages[j.cursor+R],_=M.original.slice(M.start,M.end);M.translation=_.replace(/^(\s*)[\s\S]*?(\s*)$/,(Y,E,Z)=>E+v+Z),y.add(M.node)});for(let v of y){let R=j.passages.filter(E=>E.node===v),M=0,_="",Y=R[0].original;for(let E of R)_+=Y.slice(M,E.start)+(E.translation??Y.slice(E.start,E.end)),M=E.end;v.data=_+Y.slice(M)}j.cursor+=P.length,p(j.passages.length-j.cursor)}}return f().catch(b=>{N.signal.aborted||k(ce(b,n))}),()=>N.abort()},[s,a,r,t,e,i,C,n]);let w=_n(r,a);(0,Be.useLayoutEffect)(()=>{if(!(!s||!l.current||!c.current))for(let j of l.current.querySelectorAll(".kp-review-slot")){let N=c.current.querySelector(`[data-slot="${j.dataset.slot}"]`);N&&j.replaceChildren(...Array.from(N.childNodes,f=>f.cloneNode(!0)))}},[w,s,r,t,e,I]);function W(j){let N=j.target.closest("button[data-review-index]"),f=N&&w[Number(N.dataset.reviewIndex)];N&&f&&o({mail:f.mail,location:f.location,origin:N})}let q=s&&!h&&m>0;return{content:(0,Ce.jsxs)(Ce.Fragment,{children:[s&&h&&(0,Ce.jsxs)("div",{className:"kp-notice",role:"alert",children:[h,(0,Ce.jsx)("button",{onClick:()=>{k(""),D(j=>j+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,Ce.jsx)("div",{ref:c,hidden:s,onClick:W,children:(0,Ce.jsx)(qn,{mail:r,images:t,t:n,matches:w})}),(0,Ce.jsx)("div",{ref:l,hidden:!s,onClick:W})]}),running:q,readText:()=>(s?l:c).current?.innerText||""}}function Un(r){let{content:e,running:i}=Kn(r,r.translated);return(0,Ce.jsxs)(Ce.Fragment,{children:[i&&(0,Ce.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),e]})}function Qn(r){let{mail:e,t:i,notify:a}=r,[t,n]=(0,Be.useState)(!1),{content:o,running:s,readText:c}=Kn(r,t);return(0,Ce.jsxs)("article",{className:"kp-letter-card",children:[(0,Ce.jsxs)("header",{className:"kp-section-head",children:[(0,Ce.jsx)("h3",{children:e.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):e.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Ce.jsx)("span",{className:"kp-flex"}),s&&(0,Ce.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Ce.jsxs)("button",{className:"kp-btn","aria-pressed":t,onClick:()=>n(!t),children:[(0,Ce.jsx)(H,{name:"translate",size:14}),t?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Ce.jsx)(xe,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await It(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),o]})}var je=require("react");var J=require("react/jsx-runtime");function jr({id:r,...e}){let{t:i}=e,[a,t]=(0,je.useState)(),[n,o]=(0,je.useState)(""),[s,c]=(0,je.useState)(0);return(0,je.useEffect)(()=>{let l=new AbortController;return o(""),Je({id:r,fetch:!0},l.signal).then(u=>{l.signal.aborted||(t(u),o(u.error||""))}).catch(u=>{l.signal.aborted||o(ce(u,i))}),()=>l.abort()},[r,s]),a?.mail?(0,J.jsx)(Un,{mail:a.mail,images:!1,...e}):n?(0,J.jsxs)("p",{role:"alert",children:[n,(0,J.jsx)("button",{onClick:()=>c(l=>l+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,J.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function Gn({thread:r,id:e,locale:i,language:a,budget:t,visible:n,inspect:o,t:s,busy:c,error:l,load:u,open:m}){let[p,h]=(0,je.useState)(!1),[k,C]=(0,je.useState)(()=>new Map),[D,I]=(0,je.useState)(""),[w,W]=(0,je.useState)(new Set),[q,L]=(0,je.useState)(),j=(0,je.useRef)(new Map),N=(0,je.useMemo)(()=>{let b=r?.flat??[],P=new Map(b.map(R=>[R.id,R])),y=new Map,v=new Set;return b.map(R=>{let M=R.parentId?P.get(R.parentId):void 0;M&&(w.has(M.id)||v.has(M.id))&&v.add(R.id);let _=M?(y.get(M.id)??0)+1:0;return y.set(R.id,_),{node:R,parent:M,level:_,visible:!v.has(R.id)}})},[r,w]),f=(0,je.useMemo)(()=>{let b=N.filter(({node:P,visible:y})=>y&&P.id!==q).map(({node:P})=>P.excerpt||P.summary.baseSubject).filter(P=>P&&!k.has(P));return[...new Set(b)]},[N,q,k]);return(0,je.useEffect)(()=>{if(!n||!p||D||!f.length)return;let b=new AbortController;async function P(){for await(let{values:y}of Jt(f,e,{language:a,budget:t,t:s},b.signal)){if(b.signal.aborted)return;C(v=>{let R=new Map(v);return y.forEach((M,_)=>R.set(f[_],M)),R});return}}return P().catch(y=>{b.signal.aborted||I(ce(y,s))}),()=>b.abort()},[n,p,f,e,a,t,s,D]),(0,J.jsxs)("section",{className:"kp-discussion",children:[(0,J.jsxs)("header",{className:"kp-section-head",children:[(0,J.jsxs)("h3",{children:[s("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,J.jsx)("small",{children:s("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,J.jsx)("span",{className:"kp-flex"}),p&&f.length>0&&!D&&(0,J.jsx)("small",{role:"status",children:s("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,J.jsxs)("button",{className:"kp-btn","aria-pressed":p,disabled:!N.length,onClick:()=>{I(""),h(!p)},children:[(0,J.jsx)(H,{name:"translate",size:14}),p?s("\u663E\u793A\u539F\u6587","Show original"):s("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,J.jsxs)("button",{className:"kp-btn",onClick:u,disabled:c,children:[(0,J.jsx)(H,{name:"download",size:13}),c?s("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):s("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),p&&D&&(0,J.jsxs)("p",{className:"kp-notice",role:"alert",children:[D," ",(0,J.jsx)("button",{onClick:()=>I(""),children:s("\u91CD\u8BD5","Retry")})]}),l&&(0,J.jsx)("p",{className:"kp-notice",role:"alert",children:l}),!N.length&&(0,J.jsx)("p",{className:"kp-muted",children:s("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),N.map(({node:b,parent:P,level:y,visible:v})=>{let R=b.excerpt||b.summary.baseSubject,M=q===b.id,_=P&&(P.summary.fromName||P.summary.fromEmail),Y=b.summary.fromName||b.summary.fromEmail;return(0,J.jsx)(gt,{open:v,children:(0,J.jsxs)("article",{ref:E=>{E?j.current.set(b.id,E):j.current.delete(b.id)},tabIndex:-1,className:"kp-thread-card","data-current":b.id===e,style:{marginInlineStart:Math.min(y,4)*10},children:[(0,J.jsxs)("header",{children:[(0,J.jsx)("strong",{children:Y}),(0,J.jsx)("time",{children:kt(b.summary.date,i)}),(0,J.jsx)("span",{className:"kp-flex"}),b.children.length>0&&(0,J.jsx)(xe,{icon:"right",expanded:!w.has(b.id),count:b.children.length,label:w.has(b.id)?s("\u5C55\u5F00\u56DE\u590D","Show replies"):s("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>W(E=>{let Z=new Set(E);return Z.has(b.id)?Z.delete(b.id):Z.add(b.id),Z})}),(0,J.jsx)(xe,{icon:"envelope",label:s("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>m(b.id)})]}),(0,J.jsxs)("div",{className:"kp-reply-actions",children:[P&&(0,J.jsxs)("button",{className:"kp-parent",title:s("\u56DE\u590D ","Reply to ")+_,onClick:()=>{let E=j.current.get(P.id);E?.focus({preventScroll:!0}),E?.scrollIntoView({block:"nearest"})},children:[(0,J.jsx)(H,{name:"reply",size:12}),(0,J.jsxs)("span",{children:[s("\u56DE\u590D ","Reply to "),_]})]}),(0,J.jsx)(Pt,{expanded:M,onClick:()=>L(M?void 0:b.id),children:M?s("\u6536\u8D77\u6B63\u6587","Collapse message"):s("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!M&&R&&(0,J.jsx)("button",{className:"kp-reply-preview",onClick:E=>{E.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),L(b.id)},children:p&&k.get(R)||R}),(0,J.jsx)(gt,{open:M,children:(0,J.jsx)(jr,{inspect:o,id:b.id,t:s,language:a,budget:t,translated:p,visible:n&&v&&M})})]})},b.id)})]})}var ut=require("react");var st=require("react");var ot=require("react/jsx-runtime");function Yn({choices:r,current:e,busy:i,t:a,send:t}){let[n,o]=(0,st.useState)(""),[s,c]=(0,st.useState)(!1),[l,u]=(0,st.useState)(-1),m=JSON.stringify([e.scope,e.filePath]),[p,h]=(0,st.useState)(),k=p?.context===m?p.task:e,C=(0,st.useRef)(null),D=(0,st.useRef)(null),I=(0,st.useId)(),w=n.toLowerCase().trim(),W=r.filter(f=>f.label.toLowerCase().includes(w)).sort((f,b)=>+(b.scope===e.scope)-+(f.scope===e.scope)),q=s&&W.length>0,L=q&&l>=0&&l<W.length?l:-1;function j(f){h({task:f,context:m}),o(f.label),u(-1),C.current?.focus(),c(!1)}function N(){c(!1),u(-1)}return(0,st.useLayoutEffect)(()=>{if(L<0||!D.current)return;let f=D.current.children[L];f.offsetTop<D.current.scrollTop?D.current.scrollTop=f.offsetTop:f.offsetTop+f.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=f.offsetTop+f.offsetHeight-D.current.clientHeight)},[L]),(0,ot.jsxs)(ot.Fragment,{children:[(0,ot.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ot.jsx)("strong",{children:k.filePath||k.source})]}),(0,ot.jsxs)("form",{className:"kp-question",onBlur:f=>{f.currentTarget.contains(f.relatedTarget)||N()},onSubmit:f=>{f.preventDefault();let b=n.trim();!b||i||(N(),t(k,b),o(""),h(void 0))},children:[q&&(0,ot.jsx)("div",{id:I,ref:D,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:W.map((f,b)=>(0,ot.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:I+"-"+b,"aria-selected":L===b,onMouseDown:P=>P.preventDefault(),onClick:()=>j(f),children:f.label},f.scope+f.label))}),(0,ot.jsx)("input",{ref:C,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":q,"aria-controls":q?I:void 0,"aria-activedescendant":L>=0?I+"-"+L:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:f=>{o(f.target.value),f.target.value.trim()||h(void 0),c(!0),u(-1)},onKeyDown:f=>{if(f.nativeEvent.isComposing){f.key==="Enter"&&f.preventDefault();return}f.key==="Escape"&&s?(f.preventDefault(),f.stopPropagation(),N()):(f.key==="ArrowDown"||f.key==="ArrowUp")&&W.length?(f.preventDefault(),c(!0),u(L<0?f.key==="ArrowDown"?0:W.length-1:(L+(f.key==="ArrowDown"?1:-1)+W.length)%W.length)):f.key==="Enter"&&L>=0&&(f.preventDefault(),j(W[L]))}}),(0,ot.jsx)(xe,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!n.trim()})]})]})}var X=require("react/jsx-runtime");function Zn({id:r,initial:e,timeline:i,choices:a,current:t,evidence:n,viewSource:o,language:s,t:c,close:l,notify:u}){let[m,p]=(0,ut.useState)(!1),[h,k]=(0,ut.useState)([]),C=(0,ut.useRef)(),D=(0,ut.useRef)(null),I=(0,ut.useRef)(!0),w=h.at(-1),W=w?.answer.length??0,q=h.length>0,L=w?.status==="busy";function j(){C.current?.abort(),k(f=>f.map((b,P)=>P===f.length-1&&b.status==="busy"?{...b,status:"stopped"}:b))}function N(f,b,P){C.current?.abort();let y=new AbortController;C.current=y;let R=h.filter(E=>E.status==="done"&&E.task.scope===f.scope&&E.task.filePath===f.filePath).slice(-2).map(E=>JSON.stringify([E.question||E.task.label,E.answer.slice(0,410)])).join(`
`),M=P?{...P.request,force:!0}:{mailId:r,action:b?"custom":f.action,scope:f.scope,filePath:f.filePath,language:s,question:[b,f.citationHint,R&&b?"Earlier exchanges, context only: "+R:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},_={task:f,request:M,sources:P?.sources??(f.scope==="thread"||f.scope==="series"?n:n.filter(E=>E.id===r)),question:b??P?.question,answer:"",model:"",cached:!1,status:"busy"};I.current=!0,k(E=>[...P?E.slice(0,-1):E,_]);function Y(E){y.signal.aborted||k(Z=>Z.map((De,fe)=>fe===Z.length-1?E(De):De))}Rt(M,{onMeta:E=>{E&&typeof E=="object"&&Y(Z=>({...Z,model:"model"in E?String(E.model):"",cached:"cached"in E&&E.cached===!0}))},onDelta:E=>Y(Z=>({...Z,answer:Z.answer+E})),onDone:()=>Y(E=>({...E,status:"done"})),onError:E=>Y(Z=>({...Z,status:"failed",error:tn(E.code,E.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},y.signal).catch(E=>Y(Z=>({...Z,status:"failed",error:ce(E,c)})))}return(0,ut.useEffect)(()=>(N(e),()=>C.current?.abort()),[]),(0,ut.useEffect)(()=>{if(!q)return;let f=D.current?.closest(".kp-companion");if(!f)return;let b=()=>{I.current=f.scrollHeight-f.scrollTop-f.clientHeight<80};return f.addEventListener("scroll",b,{passive:!0}),()=>f.removeEventListener("scroll",b)},[q]),(0,ut.useEffect)(()=>{(h.length>1||w?.status==="busy")&&I.current&&D.current?.scrollIntoView({block:"nearest"})},[h.length,W,w?.status]),(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("header",{className:"kp-section-head",children:[(0,X.jsxs)("h3",{children:[(0,X.jsx)(H,{name:e.action==="translate"?"translate":"idea"}),e.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,X.jsx)("span",{className:"kp-flex"}),l&&(0,X.jsx)(xe,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:l})]}),(0,X.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,X.jsxs)("button",{"aria-pressed":!m,onClick:()=>p(!1),children:[(0,X.jsx)(H,{name:"post",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,X.jsxs)("button",{"aria-pressed":m,onClick:()=>p(!0),children:[(0,X.jsx)(H,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,X.jsx)("div",{hidden:!m,children:i}),(0,X.jsxs)("div",{hidden:m,children:[h.map((f,b)=>{let P=(0,X.jsxs)(X.Fragment,{children:[(0,X.jsxs)("p",{className:"kp-answer-source",children:[f.task.source," ",f.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),f.answer&&(0,X.jsx)("div",{onClick:v=>{let R=v.target.closest("a");if(!R)return;let M=new URL(R.href);if(M.hostname!=="lore.kernel.org")return;let _="";try{_=decodeURIComponent(M.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let Y=f.sources.find(E=>E.id.toLowerCase()===_.toLowerCase());if(Y){v.preventDefault();let E=M.hash.match(/^#(P|L)(\d+)$/);o(Y.id,E?.[1]==="L"?f.task.filePath:void 0,E?Number(E[2]):void 0)}},children:(0,X.jsx)(Zt,{text:f.answer})}),f.status==="busy"&&(0,X.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,X.jsx)("span",{className:"kp-spinner"}),f.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,X.jsx)(xe,{icon:"stop",label:c("\u505C\u6B62","Stop"),onClick:j})]}),(f.status==="failed"||f.status==="stopped")&&(0,X.jsxs)("p",{className:"kp-notice",role:"status",children:[f.error||c("\u5DF2\u505C\u6B62","Stopped")," ",b===h.length-1&&(0,X.jsx)(xe,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>N(f.task,void 0,f)})]}),f.status==="done"&&(0,X.jsxs)("div",{className:"kp-answer-meta",children:[(0,X.jsx)("button",{className:"kp-text",onClick:()=>o(r,f.task.filePath,void 0,f.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:f.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,X.jsx)("small",{children:f.model}),(0,X.jsx)(xe,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>u(await It(f.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),y=f.question||f.task.label;return b===h.length-1?(0,X.jsxs)("article",{ref:D,children:[(0,X.jsx)("h4",{children:y}),P]},b):(0,X.jsxs)("details",{className:"kp-prior",children:[(0,X.jsx)(Ae,{children:y}),P]},b)}),a&&(0,X.jsx)(Yn,{choices:a,current:t,busy:!!L,t:c,send:N})]})]})}var Te=require("react");var F=require("react/jsx-runtime");function zr(r){let e=[],i=[],a=[];function t(){for(let n=0;n<Math.max(i.length,a.length);n++)e.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of r)n.type==="-"?(a.length&&t(),i.push(n)):n.type==="+"?a.push(n):(t(),e.push({left:n,right:n}));return t(),e}function Hr({lines:r,wrap:e,t:i}){let a=(0,Te.useMemo)(()=>zr(r),[r]);return(0,F.jsxs)("table",{className:"kp-paired-table","data-wrap":e,children:[(0,F.jsxs)("colgroup",{children:[(0,F.jsx)("col",{}),(0,F.jsx)("col",{})]}),(0,F.jsx)("thead",{children:(0,F.jsxs)("tr",{children:[(0,F.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u524D","Before")}),(0,F.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u540E","After")})]})}),(0,F.jsx)("tbody",{children:a.map(({left:t,right:n},o)=>(0,F.jsx)("tr",{"data-old-line":t?.oldNo,"data-new-line":n?.newNo,children:[t,n].map((s,c)=>(0,F.jsx)("td",{"data-change":s?.type,children:(0,F.jsxs)("div",{className:"kp-paired-line",children:[(0,F.jsx)("span",{children:c===0?s?.oldNo:s?.newNo}),(0,F.jsxs)("code",{children:[s?.type==="-"?"\u2212 ":s?.type==="+"?"+ ":"",s?.text]})]})},c))},o))})]})}function fn({mail:r,path:e,selectPath:i,lineJump:a,mode:t,setMode:n,t:o}){let s=r.patch.files,c=t==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[l,u]=(0,Te.useState)(s.length>1&&!a),[m,p]=(0,Te.useState)(()=>Xe("diff-wrap",!1)),h=(0,Te.useRef)(Xe("diff-scroll/"+r.id,{})),k=(0,Te.useRef)(null),C=(0,Te.useRef)(null),D=(0,Te.useMemo)(()=>{let y=new Map;for(let v of s){let R=v.path.lastIndexOf("/"),M=R<0?"./":v.path.slice(0,R+1),_=y.get(M);_?_.push(v):y.set(M,[v])}return[...y]},[s]),I=s.find(y=>y.path===e)||s[0],[w,W]=(0,Te.useState)(700),[q,L]=(0,Te.useState)(0),j=(0,Te.useRef)(null),N=(0,Te.useRef)(!1);(0,Te.useLayoutEffect)(()=>{j.current&&I&&(j.current.scrollLeft=0,j.current.scrollTop=h.current[I.path]||0)},[I?.path]);function f(y){if(!I||y<0||y>=I.hunks.length)return;let v=I.hunks.slice(0,y+1).reduce((R,M)=>R+M.lines.length,0);W(R=>Math.max(R,v)),N.current=!0,L(y)}if((0,Te.useEffect)(()=>{if(N.current){N.current=!1;let y=j.current?.querySelector('[data-hunk="'+q+'"]');y&&(y.open=!0,y.scrollIntoView({block:"start"}))}},[q,w]),(0,Te.useEffect)(()=>{W(700),L(0)},[I?.path]),(0,Te.useEffect)(()=>{if(!a||I?.path!==a.path)return;let y=I.hunks.findIndex(R=>R.lines.some(M=>(a.side==="old"?M.oldNo:M.newNo)===a.line));if(y<0)return;f(y),k.current&&k.current.clientWidth<=620&&u(!1);let v=requestAnimationFrame(()=>{let R=a.side||"new",M=j.current?.querySelector(`[data-${R}-line="${a.line}"]`);if(M){let _=M.closest("details");_&&(_.open=!0),M.tabIndex=-1,M.focus({preventScroll:!0}),(M.querySelector(`td:nth-child(${R==="old"?1:2}) .kp-paired-line > span`)||M).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(v)},[a,I?.path,t]),!I)return(0,F.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let b=w,P=I.hunks.reduce((y,v)=>y+v.lines.length,0);return(0,F.jsxs)("section",{className:"kp-changes",children:[(0,F.jsxs)("div",{className:"kp-change-toolbar",children:[(0,F.jsxs)("button",{ref:C,"aria-expanded":l,onClick:()=>u(!l),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,F.jsx)(H,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,F.jsx)("small",{children:s.length})]}),I.hunks.length>1&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)("button",{disabled:!q,onClick:()=>f(q-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,F.jsxs)("small",{children:[q+1,"/",I.hunks.length]}),(0,F.jsx)("button",{disabled:q===I.hunks.length-1,onClick:()=>f(q+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,F.jsx)("span",{className:"kp-flex"}),t==="split"&&(0,F.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":m,onClick:()=>{Oe("diff-wrap",!m),p(!m)},children:[(0,F.jsx)(H,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,F.jsx)("button",{"aria-label":c,title:c,onClick:()=>n(t==="split"?"unified":"split"),children:(0,F.jsx)(H,{name:t==="split"?"split":"unified"})}),(0,F.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Bt(Qt(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,F.jsx)(H,{name:"download"})})]}),(0,F.jsxs)("div",{className:"kp-diff-workspace",ref:k,children:[(0,F.jsx)("nav",{hidden:!l,ref:y=>{y&&(y.inert=!l)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:D.map(([y,v])=>(0,F.jsxs)("details",{open:!0,children:[(0,F.jsx)(Ae,{title:y,children:y}),v.map(R=>(0,F.jsxs)("button",{"aria-current":R.path===I.path,title:R.path,onClick:()=>{i(R.path),k.current&&k.current.clientWidth<=620&&(u(!1),C.current?.focus({preventScroll:!0}))},children:[(0,F.jsx)(H,{name:"files",size:12}),R.path.split("/").pop()]},R.path))]},y))}),(0,F.jsxs)("div",{className:"kp-file-sheet","data-pan":t==="split"&&!m,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:j,onScroll:y=>{!y.currentTarget.clientHeight||h.current[I.path]===y.currentTarget.scrollTop||(h.current[I.path]=y.currentTarget.scrollTop,Oe("diff-scroll/"+r.id,h.current))},children:[(0,F.jsxs)("div",{className:"kp-file-meta",children:[(0,F.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[I.status]}),(0,F.jsxs)("code",{children:[I.oldPath!==I.newPath&&I.status==="renamed"?I.oldPath+" \u2192 ":"",I.path]}),(0,F.jsxs)("span",{className:"kp-plus",children:["+",I.additions]}),(0,F.jsxs)("span",{className:"kp-minus",children:["\u2212",I.deletions]})]}),!I.hunks.length&&(0,F.jsx)("p",{children:I.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),I.hunks.map((y,v)=>{if(b<=0)return null;let R=y.lines.slice(0,b);return b-=R.length,(0,F.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":v,children:[(0,F.jsxs)(Ae,{children:["@@ \u2212",y.oldStart,",",y.oldLines," +",y.newStart,",",y.newLines," @@ ",y.header]}),(0,F.jsx)("div",{className:"kp-code-scroll",children:t==="split"?(0,F.jsx)(Hr,{lines:R,wrap:m,t:o}):(0,F.jsx)("table",{children:(0,F.jsx)("tbody",{children:R.map((M,_)=>(0,F.jsxs)("tr",{"data-old-line":M.oldNo,"data-new-line":M.newNo,children:[(0,F.jsx)("th",{children:M.oldNo}),(0,F.jsx)("th",{children:M.newNo}),(0,F.jsxs)("td",{"data-change":M.type,children:[M.type," ",M.text]})]},_))})})})]},I.path+"/"+v)}),w<P&&(0,F.jsx)("button",{className:"kp-btn",onClick:()=>W(y=>y+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,F.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var S=require("react/jsx-runtime");function qr({id:r,filename:e,t:i,notify:a}){let[t,n]=(0,ne.useState)(),[o,s]=(0,ne.useState)("");(0,ne.useEffect)(()=>{let l=new AbortController;return ue("raw.get",{id:r},l.signal).then(u=>{l.signal.aborted||n(u)}).catch(u=>{l.signal.aborted||s(ce(u,i))}),()=>l.abort()},[r]);async function c(l){a(await It(l)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,S.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,S.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>c(r),children:[(0,S.jsx)(H,{name:"hash",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>c("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,S.jsx)(H,{name:"link",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!t?.available,onClick:()=>t&&c(t.raw),children:[(0,S.jsx)(H,{name:"copy",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,S.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!t?.available,onClick:()=>t&&Bt(e,t.raw,"message/rfc822"),children:[(0,S.jsx)(H,{name:"download",size:14}),(0,S.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),t?.available?(0,S.jsx)("pre",{className:"kp-raw",children:t.raw}):(0,S.jsx)("p",{children:o||(t?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Fr({label:r}){return(0,S.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,S.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-sr-only",children:r})]})}function Jn({compareFrom:r,openLetter:e,id:i,row:a,box:t,t:n,locale:o,select:s,selectPart:c,notify:l,active:u,onReady:m,aiOpen:p,closeAi:h,overlay:k,divider:C,parent:D,back:I}){let[w,W]=(0,ne.useState)(),[q,L]=(0,ne.useState)(""),[j,N]=(0,ne.useState)(0),[f]=(0,ne.useState)(()=>Xe("position/"+i,{})),[b,P]=(0,ne.useState)(r?"versions":e?"letter":["raw","letter","thread","files","versions"].includes(f.tab||"")?f.tab:"letter"),[y,v]=(0,ne.useState)(f.file),[R,M]=(0,ne.useState)(!1),_=(0,ne.useId)(),Y=(0,ne.useRef)(f.positions||{}),E=b==="files"?b+"/"+(y||""):b,Z=t.diffMode,De=T=>{t.setDiffMode(T),Yt({diffMode:T})},[fe,Ke]=(0,ne.useState)(b==="thread"),[Le,Me]=(0,ne.useState)(b==="files"),[lt,Se]=(0,ne.useState)(b==="letter"),[ze,Ie]=(0,ne.useState)(!1),[Ue,tt]=(0,ne.useState)(""),[ft,mt]=(0,ne.useState)(!1);(0,ne.useEffect)(()=>{p&&w?.mail&&mt(!0)},[p,w?.mail]),(0,ne.useEffect)(()=>{u&&m(w?.mail?i:void 0)},[u,m,i,w?.mail]);let Ne=(0,ne.useRef)(),Pe=(0,ne.useRef)(null);(0,ne.useEffect)(()=>{let T=new AbortController;return L(""),Je({id:i,fetch:!0},T.signal).then(G=>{T.signal.aborted||(W(G),L(G.error||""))}).catch(G=>{T.signal.aborted||L(ce(G,n))}),()=>T.abort()},[i,j]),(0,ne.useEffect)(()=>()=>Ne.current?.abort(),[]),(0,ne.useLayoutEffect)(()=>{if(!w)return;b==="thread"&&Ke(!0),b==="files"&&Me(!0),b==="letter"&&Se(!0);let T=Pe.current;T&&(T.scrollTop=Y.current[E]||0),Oe("position/"+i,{tab:b,file:y,positions:Y.current})},[b,E,w,y,i,fe,Le,lt]);let re=w?.summary,oe=w?.mail,me=t.settings.aiLanguage==="auto"?o:t.settings.aiLanguage,A=re?.baseSubject||(a.id===i?a.title:""),Q=!!t.flags.favorite[i.toLowerCase()],ie=w?.thread,ae=oe?.patch.files||[],nt=w?.revisions?.items||[],$e=w?.seriesParts||[],Qe={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},ct=[["letter",n("\u6B63\u6587","Letter")]];ct.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(ie?.count??1)-1)]),(ae.length||!w)&&ct.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),ae.length]),(nt.length>1||(re?.patchVersion??a.version??0)>1)&&ct.push(["versions",n("\u7248\u672C","Versions"),nt.length]),ct.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let qe={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+A,citationHint:oe&&oe.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Ct(oe).slice(0,8).map((T,G)=>"P"+(G+1)+"="+T.text.slice(0,75)).join(" | "):void 0},vt=[],ke=(T,G,le)=>vt.push({...T,label:n(G,le)});if(oe?.isPatch?(ke(qe,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),ke(qe,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),ke(qe,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(ke(qe,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),ke(qe,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),ke(qe,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),ke(qe,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),ke(qe,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),$e.length>1){let T={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+$e.length};ke(T,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),ke(T,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let Ge={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(ie?.count??0)};(ie?.count??0)>1&&(ke(Ge,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),ke(Ge,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),ke(Ge,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let Fe={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:y||ae[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:y||ae[0]?.path||""};b==="files"&&Fe.filePath&&(ke(Fe,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),ke(Fe,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),ke(Fe,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let He=b==="files"?Fe:b==="thread"?Ge:qe,rt=[...ie?.flat.map(T=>T.summary)??[],...$e],Ve=Array.from(new Map([...re?[re]:[],...rt].map(T=>[T.id,{id:T.id,title:T.baseSubject||T.subject,author:T.fromName}])).values()),[Ye,it]=(0,ne.useState)(),[pe,We]=(0,ne.useState)("");function St(T){We(T.location.path),it(T)}function ht(){let T=Ye?.origin;it(void 0),requestAnimationFrame(()=>T?.focus({preventScroll:!0}))}let[yt,Tt]=(0,ne.useState)();function d(T,G,le,pt){if(G&&ae.some(Ee=>Ee.path===G))ee(G),le&&Tt({path:G,line:le,sequence:Date.now()});else if(T===i)P("letter"),requestAnimationFrame(()=>{let Ee=(le?Pe.current?.querySelector('[data-paragraph="'+(le-1)+'"]'):void 0)||Array.from(Pe.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(at=>pt&&at.textContent?.includes(pt));Ee&&(Ee.tabIndex=-1,Ee.focus(),Ee.scrollIntoView({block:"center"}))});else{let Ee=Ve.find(at=>at.id===T)||ie?.flat.find(at=>at.id===T)?.summary;Ee&&s(T,"title"in Ee?Ee.title:Ee.baseSubject)}k&&h()}let z={...qe,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",qe.citationHint].filter(Boolean).join(`
`)};function ee(T){v(T),P("files")}async function be(){if(Ne.current)return;let T=new AbortController;Ne.current=T,Ie(!0),tt("");try{let G=await ue("thread.load",{id:i,fetchRemote:!0},T.signal);if(T.signal.aborted)return;if(G.error&&tt(G.error),G.thread&&W(le=>le&&{...le,thread:G.thread}),G.thread&&!G.error){let le=await Je({id:i,fetch:!1},T.signal);T.signal.aborted||W({...le,thread:G.thread})}}catch(G){T.signal.aborted||tt(ce(G,n))}finally{Ne.current=void 0,T.signal.aborted||Ie(!1)}}let ye=oe?.fromName||re?.fromName||(i===a.id?a.author:""),K=oe?.fromEmail||re?.fromEmail||(i===a.id?a.authorEmail:""),te=ye&&K&&ye!==K?`${ye} <${K}>`:K||ye,U=oe?.mime?.to??oe?.to??re?.to??[],de=oe?.mime?.cc??[],O=oe?.rawHeaders?.find(([T])=>T.toLowerCase()==="date")?.[1]||kt(re?.date||(i===a.id?a.date:0),o);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("div",{hidden:!!Ye,className:"kp-primary-column","data-covered":k&&p,ref:T=>{T&&(T.inert=k&&p)},children:[D&&(0,S.jsxs)("button",{className:"kp-return",onClick:I,children:[(0,S.jsx)(H,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),D]}),(0,S.jsxs)("header",{className:"kp-letterhead",children:[(0,S.jsx)("h2",{children:(0,S.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":R,"aria-controls":_,title:R?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>M(!R),children:[(0,S.jsx)("span",{children:A||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,S.jsx)(H,{name:"right",size:15})]})}),(0,S.jsxs)("div",{className:"kp-byline",children:[(0,S.jsx)("span",{className:"kp-sender",title:re?.fromEmail,children:ye}),(0,S.jsx)("span",{children:"\xB7"}),(0,S.jsx)("span",{className:"kp-origin",children:re?.list||a.list}),(0,S.jsx)("time",{children:kt(re?.date||a.date,o)}),(0,S.jsxs)("span",{className:"kp-type",children:[(0,S.jsx)($t,{type:re?.type||a.type,version:re?.patchVersion,t:n}),re?.patchTotal?" \xB7 "+(re.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+re.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+re.patchTotal+" patches"):n("\u7B2C "+re.patchIndex+" \u4E2A\uFF0C\u5171 "+re.patchTotal+" \u4E2A","Patch "+re.patchIndex+" of "+re.patchTotal)):""]}),(0,S.jsx)("span",{className:"kp-flex"}),(0,S.jsx)(xe,{icon:"star",label:Q?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:Q,onClick:()=>{t.favorite(i,!Q)}}),(0,S.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),title:n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,S.jsx)(H,{name:"external"})})]}),(0,S.jsx)("div",{id:_,children:(0,S.jsx)(gt,{open:R,children:(0,S.jsxs)("dl",{className:"kp-address-details",children:[te&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,S.jsx)("dd",{children:te})]}),U.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,S.jsx)("dd",{children:U.join(", ")})]}),de.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,S.jsx)("dd",{children:de.join(", ")})]}),(0,S.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,S.jsx)("dd",{children:O})]})})})]}),(0,S.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[ct.map(([T,G,le])=>(0,S.jsxs)("button",{disabled:!w&&T!=="letter",className:"kp-view-button","aria-label":le?G+" ("+le+")":G,title:G,"aria-pressed":b===T,onClick:()=>P(T),children:[(0,S.jsx)(H,{name:Qe[T],size:14}),(0,S.jsx)("span",{children:G}),!!le&&(0,S.jsx)("small",{children:le})]},T)),(0,S.jsx)("span",{className:"kp-flex"})]}),(0,S.jsx)("div",{className:"kp-reading-layout",children:(0,S.jsxs)("div",{className:"kp-letter-scroll",ref:Pe,onScroll:T=>{!w||!T.currentTarget.clientHeight||(Y.current[E]=T.currentTarget.scrollTop,Oe("position/"+i,{tab:b,file:y,positions:Y.current}))},children:[q&&(0,S.jsxs)("div",{className:"kp-notice",role:"alert",children:[q," ",(0,S.jsx)("button",{onClick:()=>N(T=>T+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(lt||b==="letter")&&(0,S.jsx)("div",{className:"kp-document",hidden:b!=="letter",children:oe?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Qn,{inspect:St,mail:oe,images:t.settings.loadRemoteImages,language:me,visible:u&&b==="letter",budget:t.settings.aiContextBudget,t:n,notify:l},i+me),(0,S.jsx)(Fn,{mail:oe,parts:$e,select:c,showFile:ee,t:n})]}):q?(0,S.jsx)("p",{className:"kp-muted",children:re?.excerpt}):(0,S.jsx)(Fr,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(b==="thread"||fe)&&(0,S.jsx)("div",{hidden:b!=="thread",children:(0,S.jsx)(Gn,{inspect:St,visible:u&&b==="thread",language:me,budget:t.settings.aiContextBudget,thread:ie,id:i,locale:o,t:n,busy:ze,error:Ue,load:be,open:T=>{if(T===i){P("letter");return}let G=ie?.flat.find(le=>le.id===T)?.summary;s(T,G?.baseSubject||G?.subject,G?jt({kind:"mail",summary:G,favorite:!!t.flags.favorite[T.toLowerCase()],replyCount:0,isReply:!!G.inReplyTo}):void 0)}},i+me)}),(b==="files"||Le)&&oe&&(0,S.jsx)("div",{className:"kp-diff-view",hidden:b!=="files",children:(0,S.jsx)(fn,{mail:oe,t:n,path:y,selectPath:v,lineJump:yt,mode:Z,setMode:De})}),b==="versions"&&oe&&(0,S.jsx)(Bn,{mail:oe,items:nt,compareFrom:r,t:n,select:s,original:()=>{P("letter"),requestAnimationFrame(()=>Pe.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),b==="raw"&&(0,S.jsx)(qr,{id:i,filename:Qt(re||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:l})]})})]}),Ye&&(0,S.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":k&&p,ref:T=>{T&&(T.inert=k&&p)},children:[(0,S.jsxs)("button",{className:"kp-return",onClick:ht,children:[(0,S.jsx)(H,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,S.jsx)("h3",{children:Ye.mail.subject}),(0,S.jsx)("div",{className:"kp-diff-view",children:(0,S.jsx)(fn,{mail:Ye.mail,path:pe,selectPath:We,mode:Z,setMode:De,t:n,lineJump:Ye.location})})]}),C,(p||ft)&&w?.mail&&(0,S.jsx)("aside",{hidden:!p,ref:T=>{T&&(T.inert=!p)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,S.jsx)(Zn,{id:i,timeline:w&&(0,S.jsx)(zn,{data:w,lists:t.settings.watchedLists,language:me,locale:o,budget:t.settings.aiContextBudget,t:n,open:s}),initial:z,choices:vt,current:He,evidence:Ve,viewSource:d,language:me,t:n,notify:l,close:h},i+me+t.settings.aiModel+t.settings.aiProvider)})]})}var Xn=`.kp {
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
`;var g=require("react/jsx-runtime");function er(r){let{t:e}=r.useLocale(),[i,a]=(0,$.useState)(),[t,n]=(0,$.useState)(""),[o,s]=(0,$.useState)(0);return(0,$.useEffect)(()=>{let c=new AbortController;return n(""),ue("bootstrap",{},c.signal).then(l=>{c.signal.aborted||a(l)}).catch(l=>{c.signal.aborted||n(ce(l,e))}),()=>c.abort()},[o]),(0,g.jsxs)("div",{className:"kp",children:[(0,g.jsx)("style",{children:Xn}),i?(0,g.jsx)(Vr,{boot:i,...r}):t?(0,g.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,g.jsx)(H,{name:"post",size:30}),(0,g.jsx)("p",{children:t}),(0,g.jsx)("button",{className:"kp-btn",onClick:()=>s(c=>c+1),children:e("\u91CD\u8BD5","Retry")})]}):(0,g.jsx)($r,{label:e("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function $r({label:r}){return(0,g.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,g.jsxs)("div",{className:"kp-boot-bar",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,g.jsxs)("div",{className:"kp-boot-body",children:[(0,g.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(e,i)=>(0,g.jsxs)("div",{className:"kp-skeleton-row",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,g.jsxs)("div",{className:"kp-boot-reader",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,g.jsx)("span",{className:"kp-sr-only",children:r})]})}function Vr({boot:r,useLocale:e}){let i=(0,$.useRef)(d=>d),a=(0,$.useCallback)(d=>ce(d,i.current),[]),t=In(r,a),{t:n,locale:o}=e(t.settings.locale);i.current=n;let[s,c]=(0,$.useState)(()=>r.listCatalog??r.knownLists.map(d=>({name:d,description:""})));(0,$.useEffect)(()=>{let d=new AbortController;return ue("catalog.get",{},d.signal).then(z=>{d.signal.aborted||!Array.isArray(z.entries)||z.entries.length===0||c(z.entries)}).catch(()=>{}),()=>d.abort()},[t.settings.http.baseUrl]);let[l,u]=(0,$.useState)(),[m,p]=(0,$.useState)("inbox"),[h,k]=(0,$.useState)(!1),C=(0,$.useRef)(null),[D,I]=(0,$.useState)(),w=D===void 0?void 0:D<=730,[W,q]=(0,$.useState)(()=>Xe("inbox-width",void 0)),[L,j]=(0,$.useState)(()=>Xe("ai-width",void 0)),[N,f]=(0,$.useState)(!1),[b,P]=(0,$.useState)(),[y,v]=(0,$.useState)(),R=(0,$.useRef)(null),M=(0,$.useRef)(null),_=(0,$.useCallback)(()=>{P(void 0),requestAnimationFrame(()=>R.current?.focus({preventScroll:!0}))},[]);(0,$.useEffect)(()=>{let d=C.current,z=()=>I(d.clientWidth);z();let ee=new ResizeObserver(z);return ee.observe(d),()=>ee.disconnect()},[]),(0,$.useEffect)(()=>{let d=z=>{let ee=M.current;ee?.open&&!ee.contains(z.target)&&(ee.open=!1)};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[]);let[Y,E]=(0,$.useState)(t.bookmark?.trail??[]),[Z,De]=(0,$.useState)(!1),[fe,Ke]=(0,$.useState)(0),Le=(0,$.useRef)(),Me=(0,$.useRef)([]),lt=(0,$.useRef)(new Map),Se=(0,$.useRef)(),ze=(0,$.useRef)(null),[Ie,Ue]=(0,$.useState)(!1),[tt,ft]=(0,$.useState)(""),mt=(0,$.useRef)(),Ne=(0,$.useRef)(null),Pe=(0,$.useRef)(null),re=[...new Set([...t.settings.watchedLists,...Object.keys(r.listCounts||{}),...t.scope?[t.scope]:[]])].filter(d=>!s.some(z=>z.name===d)),oe=[...s.map(d=>d.name),...re],me=t.selected,A=me?[{id:me.id,title:me.title},...Y]:[],Q=A.at(-1)?.id,ie=Y.at(-1)?.seriesRow,ae=(0,$.useMemo)(()=>{let d=t.rows,z=Q?.toLowerCase(),ee=d.findIndex(K=>K.id.toLowerCase()===z);if(ee!==-1)return{rows:d,current:ee};let be=ie&&z?d.findIndex(K=>K.memberIds?.some(te=>te.toLowerCase()===z)):-1,ye=be>=0?be:d.findIndex(K=>K.key===me?.key);if(ie&&ye>=0){let K=d.slice();return K.splice(ye+1,0,ie),{rows:K,current:ye+1,nested:ie}}return{rows:d,current:ye}},[t.rows,Q,me?.key,ie]),nt=(0,$.useRef)(!1),$e=!!Q&&b===Q&&(!w||m==="mail"),Qe=Mn(D??1e3,h,$e,W,L);function ct(d,z){q(d),z&&Oe("inbox-width",d??null)}function qe(d,z){j(d),z&&Oe("ai-width",d??null)}function vt(d,z,ee){let be=A.findIndex(ye=>ye.id===d);be!==A.length-1&&(P(void 0),ee&&(nt.current=!0),be>=0?Me.current.length=be:Me.current.push(document.activeElement),E(ye=>be>=0?ye.slice(0,be):[...ye,{id:d,title:z||d,seriesRow:ee}]),De(!0))}function ke(){P(void 0),E(z=>z.slice(0,-1));let d=Me.current.pop();requestAnimationFrame(()=>d?.focus({preventScroll:!0}))}(0,$.useEffect)(()=>{me&&(Z||t.bookmark?.row.id===me.id)&&Oe("reading",{row:me,trail:Y})},[me,Y,Z]);let Ge=Ht(t.draft),Fe=(0,$.useCallback)(d=>{clearTimeout(mt.current),ft(d),mt.current=setTimeout(()=>ft(""),3e3)},[]);(0,$.useEffect)(()=>()=>clearTimeout(mt.current),[]),(0,$.useLayoutEffect)(()=>{Se.current=lt.current.get(t.listKey)??0,Ke(0)},[t.listKey]),(0,$.useLayoutEffect)(()=>{Pe.current&&t.loadedKey===t.listKey&&t.rows.length&&Se.current!==void 0&&(Pe.current.scrollTop=Se.current,Se.current=void 0)},[t.rows,t.listKey,t.loadedKey]),(0,$.useLayoutEffect)(()=>{if(!ie&&!nt.current||ae.current<0)return;Ke(ae.current);let d=Pe.current,z=d?.querySelector('[data-index="'+ae.current+'"]');if(!d?.clientHeight||!z)return;let ee=z.getBoundingClientRect(),be=d.getBoundingClientRect();ee.top<be.top?d.scrollTop+=ee.top-be.top:ee.bottom>be.bottom&&(d.scrollTop+=ee.bottom-be.bottom),nt.current=!!ie},[Q,ie,ae.current,h,m,w]),Nn(Pe,t.listKey,d=>{t.draft.trim()!==t.query||t.loadedKey!==t.listKey||t.busy||t.searching||(d==="older"?t.more&&t.load(!0):t.showNew(!0).then(z=>{z&&Fe(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function He(d){if(d===ae.nested){p("mail");return}nt.current=!1,P(void 0),t.setSelected(d),De(!0);let z=d.matchId&&d.matchId!==d.id&&(t.filter==="favorite"||!!t.query);E(z?[{id:d.matchId,title:d.title}]:[]),Me.current=[],p("mail")}(0,$.useEffect)(()=>{Le.current===void 0||t.loadedKey!==t.listKey||t.busy||t.query!==Le.current||(Le.current=void 0,t.rows[0]&&He(t.rows[0]))},[t.rows,t.listKey,t.query,t.loadedKey,t.busy]);function rt(d,z){He(d),E(z.id===d.id?[]:[{...z,activityVisit:Date.now()}])}function Ve(d){let z=Math.max(0,Math.min(ae.rows.length-1,d));Ke(z),Pe.current?.querySelector('[data-index="'+z+'"]')?.focus()}function Ye(){t.applyQuery(""),t.setFilter("all"),t.setMode("topic")}let it=()=>{t.sync()},pe=()=>{M.current&&(M.current.open=!1)},We=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[St,ht]=(0,$.useState)(()=>new Date);(0,$.useEffect)(()=>{let d;function z(){clearTimeout(d);let ee=new Date;ht(ee);let be=new Date(ee);be.setHours(24,0,0,0),d=setTimeout(z,be.getTime()-ee.getTime())}return z(),document.addEventListener("visibilitychange",z),()=>{clearTimeout(d),document.removeEventListener("visibilitychange",z)}},[]);let yt=(0,$.useMemo)(()=>Ln(St,o),[St,o]),Tt="";return(0,g.jsxs)("section",{ref:C,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(h?" kp-focused":""),"data-screen":m,"data-dragging":N,"data-ai-overlay":Qe.overlay,style:{"--kp-inbox-width":Qe.inbox+"px","--kp-ai-width":Qe.ai+"px"},onKeyDown:d=>{if(d.key==="Escape"&&M.current?.open){d.preventDefault(),pe();return}if(d.key==="Escape"&&$e&&!l&&!d.defaultPrevented&&!d.nativeEvent.isComposing){d.preventDefault(),_();return}if(!(l||d.metaKey||d.ctrlKey||d.altKey||/INPUT|TEXTAREA|SELECT/.test(d.target.tagName))){if(d.key==="?"){d.preventDefault(),u("shortcuts");return}d.key==="/"&&(d.preventDefault(),k(!1),p("inbox"),requestAnimationFrame(()=>Ne.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(d.key)&&t.rows.length&&Pe.current?.contains(d.target)&&(d.preventDefault(),Ve(fe+(["j","ArrowDown"].includes(d.key)?1:-1)))}},children:[(0,g.jsxs)("header",{className:"kp-bar",children:[w?m==="mail"&&(0,g.jsxs)("button",{className:"kp-btn",onClick:()=>{p("inbox"),requestAnimationFrame(()=>Ve(fe))},children:[(0,g.jsx)(H,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,g.jsx)(xe,{icon:"panel",label:h?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>k(!h)}),(0,g.jsxs)("label",{className:"kp-scope",children:[(0,g.jsx)(H,{name:"inbox",size:16}),(0,g.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:t.scope,onChange:d=>{t.setScope(d.target.value),p("inbox"),k(!1)},children:[(0,g.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,g.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:t.settings.watchedLists.map(d=>(0,g.jsx)("option",{value:d,children:d},d))}),(0,g.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:oe.filter(d=>!t.settings.watchedLists.includes(d)).map(d=>(0,g.jsx)("option",{value:d,children:d},d))})]}),(0,g.jsx)(H,{name:"down",size:14})]}),(0,g.jsx)("div",{className:"kp-search-row",children:(0,g.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,g.jsx)(H,{name:"search"}),(0,g.jsx)("input",{ref:Ne,onKeyDown:d=>{if(!d.nativeEvent.isComposing)if(d.key==="Escape")Le.current=void 0,t.applyQuery("");else if(d.key==="Enter"){d.preventDefault();let z=t.draft.trim();t.loadedKey===t.listKey&&z===t.query&&!t.busy?t.rows[0]&&He(t.rows[0]):(Le.current=z,t.applyQuery(z))}else d.key==="ArrowDown"&&(d.preventDefault(),Ve(0))},type:"search",value:t.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:d=>{Le.current=void 0,t.setDraft(d.target.value),p("inbox"),k(!1)}}),(0,g.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,g.jsxs)("div",{className:"kp-secondary-controls",children:[(0,g.jsx)(xe,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>u("filter")}),(0,g.jsx)("span",{className:t.syncing?"kp-syncing":"",children:(0,g.jsx)(xe,{icon:"refresh",label:t.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):t.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+kn(t.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:t.syncing,onClick:it})}),(0,g.jsx)(xe,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>u("settings")}),(0,g.jsx)(xe,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>u("shortcuts")})]}),(0,g.jsxs)("details",{className:"kp-more-controls",ref:M,onBlur:d=>{d.currentTarget.contains(d.relatedTarget)||pe()},children:[(0,g.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":t.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),title:t.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,g.jsx)(H,{name:"more"}),t.syncing&&(0,g.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,g.jsxs)("div",{className:"kp-more-menu",children:[(0,g.jsxs)("button",{type:"button",onClick:()=>{pe(),u("filter")},children:[(0,g.jsx)(H,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,g.jsxs)("button",{type:"button",disabled:t.syncing,onClick:()=>{pe(),it()},children:[(0,g.jsx)(H,{name:"refresh",size:14}),t.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,g.jsxs)("button",{type:"button",onClick:()=>{pe(),u("settings")},children:[(0,g.jsx)(H,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,g.jsxs)("button",{type:"button",onClick:()=>{pe(),u("shortcuts")},children:[(0,g.jsx)(H,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,g.jsxs)("button",{ref:R,className:"kp-ai-toggle","aria-expanded":$e,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!Q||y!==Q&&!(w&&m==="inbox"),onClick:()=>{$e?_():(p("mail"),P(Q))},children:[(0,g.jsx)(H,{name:$e?"ideaOn":"idea",size:16}),(0,g.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),t.syncError&&(0,g.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,g.jsxs)("details",{className:"kp-notice",children:[(0,g.jsx)(Ae,{children:t.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+t.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+t.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,g.jsx)("p",{children:t.syncError})]}),t.failedLists.length>0&&(0,g.jsxs)("button",{type:"button",className:"kp-btn"+(t.syncing?" kp-syncing":""),disabled:t.syncing,onClick:()=>{t.sync(t.failedLists)},children:[(0,g.jsx)(H,{name:"refresh",size:13}),t.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,g.jsxs)("div",{className:"kp-layout",children:[(0,g.jsxs)("aside",{ref:d=>{d&&(d.inert=!w&&h)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,g.jsxs)("div",{className:"kp-inbox-tools",children:[(0,g.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["favorite","star",n("\u6536\u85CF","Starred")]].map(([d,z,ee])=>(0,g.jsxs)("button",{className:"kp-scope-choice","aria-pressed":t.filter===d,onClick:()=>t.setFilter(d),children:[(0,g.jsx)(H,{name:z,size:14}),ee]},d)),t.filter==="patch"&&(0,g.jsx)("button",{"aria-pressed":"true",onClick:()=>t.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),t.views.length>0&&(0,g.jsxs)("button",{className:"kp-text",ref:ze,"aria-expanded":Ie,onClick:()=>Ue(!Ie),children:[n("\u89C6\u56FE","Views")," ",(0,g.jsx)(H,{name:"down",size:12})]}),(0,g.jsx)("span",{className:"kp-flex"}),t.pending>0&&(0,g.jsx)("button",{className:"kp-new-inline",onClick:()=>{t.showNew()},children:n("\u2191 "+t.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+t.pending+" new")})]}),(0,g.jsx)(xe,{icon:t.compact?"dense":"detailed",label:t.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>t.setCompact(d=>!d)})]}),(0,g.jsx)(gt,{open:Ie&&t.views.length>0,children:(0,g.jsx)("div",{className:"kp-view-list",children:t.views.map(d=>(0,g.jsx)("button",{onClick:()=>{t.setMode(d.mode??"topic"),t.setScope(d.scope??""),t.setFilter(d.readFilter??"all"),t.applyQuery(d.query),Ue(!1),ze.current?.focus({preventScroll:!0})},children:d.name},d.id))})}),(Ge.author||Ge.type||Ge.since||t.mode!=="topic")&&(0,g.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(d=>Ge[d]).map(d=>(0,g.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>t.applyQuery(Gt({...Ge,[d]:""})),children:[Ge[d]," \xD7"]},d)),t.mode!=="topic"&&(0,g.jsxs)("button",{onClick:()=>t.setMode("topic"),children:[t.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),t.query&&(0,g.jsxs)("div",{className:"kp-search-scope",children:[(0,g.jsx)("span",{title:t.remoteLists.join(", "),children:Object.keys(t.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(t.remoteState).filter(([,d])=>!d.error).map(([d])=>d).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),(0,g.jsx)("button",{disabled:t.searching||t.remoteDone,onClick:()=>t.searchArchive(),children:t.searching?n("\u641C\u7D22\u4E2D\u2026","Searching\u2026"):t.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):t.scope?n("\u641C\u7D22 ","Search ")+t.scope:n("\u641C\u7D22 "+t.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+t.remoteLists.length+" subscriptions")})]}),(0,g.jsxs)("div",{className:"kp-inbox-scroll"+(t.compact?" kp-compact":""),ref:Pe,onScroll:d=>{Se.current===void 0&&lt.current.set(t.listKey,d.currentTarget.scrollTop)},children:[t.error&&(0,g.jsxs)("div",{className:"kp-notice",role:"alert",children:[t.error," ",(0,g.jsx)("button",{onClick:t.retry,children:n("\u91CD\u8BD5","Retry")})]}),ae.rows.map((d,z)=>{let be=(d.memberIds??[d.id]).some(G=>t.flags.favorite[G.toLowerCase()]),ye=yt(d.date),K=ye.heading,te=d===ae.nested,U=!te&&Tt!==K;te||(Tt=K);let de=d.activity?.revision,O=d.activity?.reply,T=(0,g.jsx)($t,{type:d.type,t:n,version:d.version});return(0,g.jsxs)("div",{children:[U&&(0,g.jsxs)("div",{className:"kp-day",children:[K," ",(0,g.jsx)("span",{})]}),(0,g.jsxs)("button",{"data-index":z,tabIndex:z===Math.min(fe,ae.rows.length-1)?0:-1,onFocus:()=>Ke(z),className:"kp-mail-row","data-series-child":te||void 0,"aria-current":ae.current===z,onClick:()=>He(d),children:[(0,g.jsxs)("span",{className:"kp-subject",children:[!t.compact&&T,(0,g.jsx)("strong",{title:d.title,children:d.title})]}),!t.compact&&d.preview&&(0,g.jsxs)("span",{className:"kp-row-preview",children:[d.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),d.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),d.preview]}),!t.compact&&d.filePath&&(0,g.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+d.filePath,children:[(0,g.jsx)(H,{name:"files",size:12}),d.fileCountLabel&&d.fileCountLabel!=="1"&&(0,g.jsx)("span",{children:n(d.fileCountLabel+" \u4E2A\u6587\u4EF6",d.fileCountLabel+" files")}),(0,g.jsx)("code",{children:d.filePath.split("/").pop()}),d.additions!==void 0&&(0,g.jsxs)("span",{className:"kp-plus",children:["+",d.additions]}),d.deletions!==void 0&&(0,g.jsxs)("span",{className:"kp-minus",children:["\u2212",d.deletions]})]}),(0,g.jsxs)("span",{className:"kp-row-meta",children:[!t.compact&&(d.parts??0)>1&&(0,g.jsx)("span",{children:n(d.parts+" \u4E2A\u8865\u4E01",d.parts+" patches")}),!t.scope&&(0,g.jsx)("span",{className:"kp-row-archive",children:d.list}),t.compact&&T,(0,g.jsxs)("span",{className:"kp-row-author",children:[d.lastAuthor?(t.compact?"":d.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+d.lastAuthor:d.author,!t.compact&&!d.preview&&!d.filePath&&!d.lastAuthor&&d.authorEmail&&d.authorEmail!==d.author&&" <"+d.authorEmail+">"]}),(0,g.jsx)("span",{className:"kp-flex"}),be&&(0,g.jsx)(H,{name:"star",size:12,filled:!0}),(0,g.jsx)("time",{dateTime:ye.iso,title:ye.full,children:ye.label}),d.replies>0&&(0,g.jsxs)("small",{children:[(0,g.jsx)(H,{name:"reply",size:12}),d.replies]})]})]}),t.filter==="favorite"&&(de||O)&&(0,g.jsxs)("div",{className:"kp-series-activity",children:[de&&(0,g.jsxs)("button",{onClick:()=>rt(d,de),children:[(0,g.jsx)(H,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+de.version]}),O&&(0,g.jsxs)("button",{title:O.excerpt||O.title,onClick:()=>rt(d,O),children:[(0,g.jsx)(H,{name:"reply",size:12}),(0,g.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+O.author,O.excerpt&&" \xB7 "+O.excerpt]})]})]})]},d.key)}),!t.rows.length&&(t.busy||t.syncing?(0,g.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(d,z)=>(0,g.jsxs)("div",{className:"kp-skeleton-row",children:[(0,g.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,g.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},z)),(0,g.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,g.jsxs)("p",{className:"kp-list-state",children:[t.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):t.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):t.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!t.busy&&(t.query||t.filter!=="all")&&(0,g.jsx)("button",{className:"kp-btn",onClick:Ye,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!t.busy&&!t.query&&t.filter==="all"&&(0,g.jsx)("button",{className:"kp-btn",onClick:it,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),t.more&&(0,g.jsx)("button",{className:"kp-load-more",disabled:t.busy,onClick:()=>t.load(!0),children:t.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!w&&!h&&(0,g.jsx)(rn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Qe.inboxMax,size:Qe.inbox,resize:ct,dragging:f}),(0,g.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:me&&w!==void 0&&(Z||!w||m==="mail")?A.map((d,z)=>(0,g.jsx)("div",{className:"kp-route",hidden:z!==A.length-1,children:(0,g.jsx)(Jn,{id:d.id,compareFrom:d.compareFrom,openLetter:!!d.activityVisit&&!d.compareFrom,active:z===A.length-1,onReady:v,aiOpen:$e&&z===A.length-1,closeAi:_,overlay:Qe.overlay,parent:z>0?A[z-1]?.title:void 0,back:ke,divider:$e&&!Qe.overlay&&z===A.length-1?(0,g.jsx)(rn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Qe.ai,min:240,max:Qe.aiMax,resize:qe,dragging:f}):null,row:me,box:t,t:n,locale:o,notify:Fe,select:vt,selectPart:ee=>vt(ee.id,ee.baseSubject,jt({kind:"mail",summary:ee,favorite:!1,replyCount:0,isReply:!!ee.inReplyTo}))})},JSON.stringify([d.id,d.activityVisit]))):(0,g.jsxs)("div",{className:"kp-empty",children:[(0,g.jsx)(H,{name:"envelope",size:36}),(0,g.jsx)("p",{children:t.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),l==="settings"&&(0,g.jsx)(En,{boot:r,knownLists:oe,box:t,t:n,close:()=>u(void 0)}),l==="filter"&&(0,g.jsx)(Dn,{boot:r,box:t,t:n,close:()=>u(void 0)}),l==="shortcuts"&&(0,g.jsx)(At,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>u(void 0),children:(0,g.jsx)("dl",{className:"kp-shortcuts",children:We.map(d=>(0,g.jsxs)("div",{children:[(0,g.jsx)("dt",{children:d.keys.map(z=>(0,g.jsx)("kbd",{children:z},z))}),(0,g.jsx)("dd",{children:d.label})]},d.keys.join("+")+d.label))})}),tt&&(0,g.jsx)("div",{className:"kp-toast",role:"status",children:tt})]})}function tr(){return{inject:["slots","locale"],apply(r){let e=gn(r),i=()=>(0,mn.createElement)(er,{useLocale:e.useLocale}),a=({size:t=19}={})=>(0,mn.createElement)(H,{name:"post",size:t});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(e.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var _r=tr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
