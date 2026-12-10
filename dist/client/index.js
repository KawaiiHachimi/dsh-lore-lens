/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var vn=Object.defineProperty;var Dr=Object.getOwnPropertyDescriptor;var Ir=Object.getOwnPropertyNames;var Ar=Object.prototype.hasOwnProperty;var Er=(t,n)=>{for(var i in n)vn(t,i,{get:n[i],enumerable:!0})},zr=(t,n,i,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let e of Ir(n))!Ar.call(t,e)&&e!==i&&vn(t,e,{get:()=>n[e],enumerable:!(a=Dr(n,e))||a.enumerable});return t};var jr=t=>zr(vn({},"__esModule",{value:!0}),t);var La={};Er(La,{plugin:()=>Ca});module.exports=jr(La);var An=require("react");var Ht=require("react");function zn(t){let n=r=>t.locale.subscribe(r),i=()=>t.locale.getSnapshot();function a(r="auto"){let l=(0,Ht.useSyncExternalStore)(n,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(r==="auto"?s:r).toLowerCase().startsWith("zh");return(0,Ht.useCallback)((m,h)=>o?m:h,[o])}function e(r="auto"){let l=(0,Ht.useSyncExternalStore)(n,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(r==="auto"?s:r).toLowerCase().startsWith("zh");return{t:(0,Ht.useCallback)((h,p)=>o?h:p,[o]),locale:o?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function jn(t,n,i=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let a=i-t;if(a<0)return n("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return n("\u521A\u521A","just now");if(e<60)return n(`${e} \u5206\u949F\u524D`,`${e}m ago`);let r=Math.floor(e/60);if(r<24)return n(`${r} \u5C0F\u65F6\u524D`,`${r}h ago`);let l=Math.floor(r/24);return l===1?n("\u6628\u5929","yesterday"):l<30?n(`${l} \u5929\u524D`,`${l}d ago`):qr(t)}function qr(t){if(!t||!Number.isFinite(t))return"\u2014";let n=new Date(t),i=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}`}function Lt(t,n="zh"){if(!t||!Number.isFinite(t))return"\u2014";let i=new Date(t);try{return i.toLocaleString(n==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function Gt(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var X=require("react");var Fr=/^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/,Hr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","base-commit","prerequisite-patch-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),Br={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id","base-commit":"Base-commit","prerequisite-patch-id":"Prerequisite-patch-id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function qn(t){let n=t.toLowerCase(),i=n.split("/").pop()??n;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Fn(t){let n=t.trim();return n.startsWith('"')&&n.endsWith('"')&&(n=n.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),n==="/dev/null"?n:n.startsWith("a/")||n.startsWith("b/")?n.slice(2):n}function Wr(t){let n=t.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let l=0;l<n.length;l+=1){if(/^diff --git /.test(n[l])){i=l;break}if(/^--- /.test(n[l])&&l+2<n.length&&/^\+\+\+ /.test(n[l+1])&&/^@@ /.test(n[l+2])){i=l;break}}if(i<0){let l=n.findIndex(s=>/^@@ -\d/.test(s));if(l>=0){let s=l;for(;s>0&&(/^--- /.test(n[s-1])||/^\+\+\+ /.test(n[s-1]));)s-=1;i=s}}if(i<0)return{diffText:"",commitMessage:t.trim()};let a=n.slice(0,i).join(`
`),e=n.slice(i).join(`
`),r=[];for(let l of a.split(`
`)){if(/^---\s*$/.test(l))break;r.push(l)}return{diffText:e,commitMessage:r.join(`
`).trim()}}function $r(t){let n={},a=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let e of a){let r=Fr.exec(e.trim());if(r===null)continue;let l=r[1];if(!Hr.has(l.toLowerCase()))continue;let s=Br[l.toLowerCase()]??l;n[s]===void 0&&(n[s]=[]),n[s].includes(r[2].trim())||n[s].push(r[2].trim())}return n}function Or(t){let n='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(n).exec(t);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(a!==null){let e=a[1],r=a[2];if(e===r)return{oldPath:e,newPath:r};let s=t.slice(11).split(" b/");return s.length>=2?(e=s[0].replace(/^a\//,""),r=s.slice(1).join(" b/"),{oldPath:e,newPath:r}):{oldPath:e,newPath:r}}}function Hn(t){let n=(t??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=Wr(n),e=$r(n);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let l=15e5,s=i.length>l,o=(s?i.slice(0,l):i).split(`
`),m=[],h,p,g=0,b=0,x=!1,S=!1,I=()=>{h!==void 0&&m.push(h),h=void 0,p=void 0},M=(D,k)=>{I();let d=k==="/dev/null"?D:k,R={oldPath:D,newPath:k,path:d,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:qn(d)};return h=R,x=!1,S=!1,R};for(let D=0;D<o.length;D+=1){let k=o[D];if(k.startsWith("diff --git ")){let y=Or(k),U=y?.oldPath??"unknown",G=y?.newPath??"unknown";M(U,G).headerLines.push(k);continue}if(k.startsWith("--- ")&&D+1<o.length&&o[D+1].startsWith("+++ ")){let y=Fn(k.slice(4).split("	")[0]),U=Fn(o[D+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!S?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&y==="/dev/null"?h.oldPath:y,h.newPath=U,h.path=U==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:y:U,h.language=qn(h.path)):M(y,U),S=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(k),h.headerLines.push(o[D+1])),D+=1;continue}if(h===void 0)if(/^@@ -\d/.test(k))M("unknown","unknown");else continue;let d=h;if(d===void 0)continue;if(k.startsWith("new file mode")){d.status="added",d.headerLines.push(k);continue}if(k.startsWith("deleted file mode")){d.status="removed",d.headerLines.push(k);continue}if(k.startsWith("rename from ")){d.status="renamed",d.oldPath=k.slice(12).trim(),d.headerLines.push(k);continue}if(k.startsWith("rename to ")){d.status="renamed",d.newPath=k.slice(10).trim(),d.path=d.newPath,d.headerLines.push(k);continue}if(k.startsWith("copy from ")){d.status="copied",d.oldPath=k.slice(10).trim(),d.headerLines.push(k);continue}if(k.startsWith("copy to ")){d.status="copied",d.newPath=k.slice(8).trim(),d.path=d.newPath,d.headerLines.push(k);continue}if(k.startsWith("GIT binary patch")||k.startsWith("Binary files ")&&k.endsWith(" differ")){d.isBinary=!0,d.status="binary",d.headerLines.push(k),x=!0;continue}if(x){d.headerLines.length<40&&d.headerLines.push(k);continue}if(k.startsWith("index ")||k.startsWith("similarity index ")||k.startsWith("dissimilarity index ")||k.startsWith("old mode ")||k.startsWith("new mode ")){d.headerLines.push(k);continue}let R=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(k);if(R!==null){p={oldStart:Number(R[1]),oldLines:R[2]===void 0?1:Number(R[2]),newStart:Number(R[3]),newLines:R[4]===void 0?1:Number(R[4]),header:R[5].trim(),lines:[]},d.hunks.push(p),g=p.oldStart,b=p.newStart;continue}if(p!==void 0){if(g>=p.oldStart+p.oldLines&&b>=p.newStart+p.newLines&&!k.startsWith("\\")){p=void 0;continue}if(k.startsWith("+")&&!k.startsWith("+++ ")){let y=k.slice(1);p.lines.push({type:"+",text:y,newNo:b}),b+=1,d.additions+=1}else if(k.startsWith("-")&&!k.startsWith("--- ")){let y=k.slice(1);p.lines.push({type:"-",text:y,oldNo:g}),g+=1,d.deletions+=1}else if(k.startsWith(" ")){let y=k.slice(1);p.lines.push({type:" ",text:y,oldNo:g,newNo:b}),g+=1,b+=1}else k.startsWith("\\")?p.lines.push({type:"\\",text:k.slice(1).trim()}):k===""&&(p.lines.push({type:" ",text:"",oldNo:g,newNo:b}),g+=1,b+=1)}}I();let H=new Map;for(let D of m){let k=H.get(D.path);if(!k){H.set(D.path,D);continue}k.hunks.push(...D.hunks),k.headerLines.push(...D.headerLines),k.additions+=D.additions,k.deletions+=D.deletions,k.isBinary||=D.isBinary}let ee=[...H.values()],_=0,Q=0;for(let D of ee)_+=D.additions,Q+=D.deletions,D.status==="added"&&(D.oldPath="/dev/null"),D.status==="removed"&&(D.newPath="/dev/null"),D.isBinary&&(D.language="binary");for(let D of ee)D.status==="modified"&&D.hunks.length===0&&D.headerLines.some(k=>k.startsWith("rename from"))&&(D.status="renamed");return{isPatch:!0,files:ee,additions:_,deletions:Q,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...s?{truncated:!0}:{}}}function Bn(t){let n=t.mail;if(!n?.patch?.isPatch||(n.parserVersion??0)>=3)return t;let i=n.patch.files.map(s=>s.path);if(new Set(i).size===i.length)return t;let a=n.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let s of a.matchAll(e)){let u=s.index+s[0].length,o=a.slice(u).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(o)?.[1]?.toLowerCase()===n.id.toLowerCase()){a=a.slice(0,s.index);break}}let r=Hn(a);if(!r.isPatch)return t;let l={files:r.files.map(s=>s.path),additions:r.additions,deletions:r.deletions};return{...t,summary:{...t.summary,...l},mail:{...n,...l,bodyText:a,patch:r}}}var Tt=class extends Error{code;detail;constructor(n,i="lore-lens/error",a){super(n),this.name="ApiError",this.code=i,this.detail=a}};async function Vr(t,n){let i=await t.text(),a;try{a=JSON.parse(i)}catch{throw new Tt(`Lore Lens RPC ${n} returned HTTP ${t.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Tt(e?.message??`Lore Lens RPC ${n} failed`,e?.code??"lore-lens/rpc")}return a.value}async function ue(t,n={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:n}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let r=e instanceof Error?e.message:String(e);throw new Tt(`Unable to reach Lore Lens backend: ${r}`,"lore-lens/network",r)}return Vr(a,t)}async function lt(t,n){return Bn(await ue("mail.get",t,n))}async function Bt(t,n,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;let m=o instanceof Error?o.message:String(o);throw new Tt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!a.ok||!a.body){let o=await a.text().catch(()=>""),m=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let p=JSON.parse(o);p.error?.message&&(m=p.error.message),p.error?.code&&(h=p.error.code)}catch{o.trim()!==""&&(m=o.trim().slice(0,400))}n.onError?.({code:h,message:m});return}let e=a.body.getReader(),r=new TextDecoder,l="",s=!1,u=o=>{let m="message",h=[];for(let g of o.split(`
`)){let b=g.replace(/\r$/,"");b.startsWith("event:")?m=b.slice(6).trim():b.startsWith("data:")&&h.push(b.slice(5).trim())}if(h.length===0)return;let p;try{p=JSON.parse(h.join(`
`))}catch{p={text:h.join(`
`)}}m==="meta"?n.onMeta?.(p):m==="delta"?n.onDelta?.(typeof p.text=="string"?p.text:""):m==="done"?(s=!0,n.onDone?.(p)):m==="error"&&(s=!0,n.onError?.(p))};try{for(;;){let{done:o,value:m}=await e.read();if(o)break;l+=r.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(l))!==null;){let p=l.slice(0,h.index);l=l.slice(h.index+h[0].length),u(p)}}l+=r.decode(),l.trim()&&u(l),!s&&!i?.aborted&&n.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;n.onError?.({code:"ai/stream",message:o instanceof Error?o.message:String(o)})}finally{try{e.releaseLock()}catch{}}}function Wt(t,n,i="text/plain;charset=utf-8"){let a=new Blob([n],{type:i}),e=URL.createObjectURL(a),r=document.createElement("a");r.href=e,r.download=t,r.rel="noopener",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function tt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=document.createElement("textarea");n.value=t,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let i=document.execCommand("copy");return n.remove(),i}catch{return!1}}var St=require("react");var Wn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var De=require("react/jsx-runtime");function F({name:t,size:n=16,filled:i=!1}){let a=Wn[t];return(0,De.jsx)("svg",{"aria-hidden":"true",width:n,height:n,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,r)=>e.tag==="circle"?(0,De.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):e.tag==="ellipse"?(0,De.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):(0,De.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},r))})}function Ke({children:t,title:n}){return(0,De.jsxs)("summary",{className:"kp-disclosure",title:n,children:[(0,De.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,De.jsx)(F,{name:"right",size:15})}),t]})}function Zt({expanded:t,onClick:n,children:i}){return(0,De.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:n,children:(0,De.jsxs)("span",{className:"kp-disclosure-label",children:[(0,De.jsx)(F,{name:"right",size:13}),i]})})}function xt({open:t,children:n}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(t);return(0,St.useLayoutEffect)(()=>{let r=i.current;if(r.inert=!t,t){e(!0);return}if(!a)return;let l=r.getAnimations?.()??[];if(!l.length){e(!1);return}let s=!1;return Promise.allSettled(l.map(u=>u.finished)).then(()=>{s||e(!1)}),()=>{s=!0}},[t,a]),(0,De.jsx)("div",{ref:i,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,De.jsx)("div",{children:(t||a)&&n})})}function xe({icon:t,label:n,className:i,onClick:a,active:e,expanded:r,disabled:l,count:s,iconSize:u,type:o="button"}){return(0,De.jsxs)("button",{type:o,className:"kp-tool"+(i?" "+i:""),"aria-label":s?n+" ("+s+")":n,"data-tooltip":s?n+" ("+s+")":n,"aria-pressed":e,"aria-expanded":r,disabled:l,onClick:a,children:[(0,De.jsx)(F,{name:t,size:u,filled:t==="star"&&e}),s!==void 0&&s>0&&(0,De.jsx)("small",{"aria-hidden":"true",children:s})]})}function zt({title:t,closeLabel:n="Close",close:i,children:a}){let e=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let r=e.current;return r.showModal(),()=>r.close()},[]),(0,De.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":t,onCancel:i,onClick:r=>{r.target===e.current&&i()},children:(0,De.jsxs)("div",{children:[(0,De.jsxs)("header",{children:[(0,De.jsx)("h2",{children:t}),(0,De.jsx)(xe,{label:n,icon:"close",onClick:i})]}),a]})})}var Ur={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function ln({type:t,t:n,version:i}){return(0,De.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,De.jsx)(F,{name:Ur[t],size:13}),_r(t,n),i?" v"+i:""]})}function _r(t,n){switch(t){case"patch":return n("\u8865\u4E01","Patch");case"rfc":return n("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return n("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return n("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return n("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return n("\u8BC4\u5BA1","Review");default:return n("\u8BA8\u8BBA","Discussion")}}var Kr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function xn(t,n,i){let a=t===void 0?void 0:Kr[t];return a!==void 0?i?i(a[0],a[1]):a[1]:n}function ge(t,n){if(t instanceof Tt){if(t.code==="lore-lens/network"){let i=t.detail??t.message;return n?n(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):t.message}return xn(t.code,t.message,n)}return t instanceof Error?t.message:String(t)}function Qr(t,n){if(!t)return;let i=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==n.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Jt(t){let n=t.kind==="topic"?t:t.summary,i=n.baseSubject||n.subject,a=Qr(n.excerpt,i),e;if(t.kind==="topic"){let r=t.messages.find(l=>l.id===t.latestId);if(a&&r?.inReplyTo&&r.id!==t.rootId&&r.excerpt===n.excerpt&&(e="reply"),!a){let l=t.parts?.find(s=>!s.isCover&&s.baseSubject&&s.baseSubject!==i);l&&(a=l.baseSubject,e="part")}}return{activity:t.activity,preview:a,previewSource:e,filePath:n.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||n.files?.length||0),additions:n.additions,deletions:n.deletions,authorEmail:n.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(r=>r.id),...(t.parts??[]).map(r=>r.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(r=>r.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:n.list,title:i,author:n.fromName||n.fromEmail,date:n.date,type:n.type,version:n.patchVersion,parts:n.patchTotal,replies:t.replyCount}}function $n(t){return{rows:t.items.map(Jt),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function yn(t){let n=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function On(t,n){let i=yn(t),a=new Date(t);a.setDate(a.getDate()-1);let e=yn(a),r=new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let s=new Date(l);if(!l||!Number.isFinite(s.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let u=yn(s),o=u===i?n==="zh"?"\u4ECA\u5929":"Today":u===e?n==="zh"?"\u6628\u5929":"Yesterday":u,m=r.format(s);return{heading:o,label:u===i||u===e?o+" "+m:u,full:u+" "+m,iso:s.toISOString()}}}function Xt(t,n,i){return Math.round(Math.max(n,Math.min(t,i)))}function Vn(t,n,i,a,e){let r=Math.max(0,t-30),s=t<=730||r<600+(n?0:240),u=i&&!s,o=Math.max(240,Math.min(520,r-360-(u?240:0))),m=Xt(a??t*.31,240,o),h=r-(n?0:m),p=Math.max(240,Math.min(480,h-360)),g=Xt(e??h*.32,240,p);return{inbox:m,ai:g,overlay:s,aiMax:p,inboxMax:u?Math.min(o,r-360-g):o}}var pn=require("react");var Un=require("react/jsx-runtime");function wn({label:t,size:n,min:i,max:a,reverse:e=!1,resize:r,dragging:l}){let s=(0,pn.useRef)();(0,pn.useEffect)(()=>()=>{s.current&&l(!1)},[l]);function u(){let o=s.current;o&&(s.current=void 0,r(o.last,!0),l(!1))}return(0,Un.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":n,"aria-valuetext":n+" px",onDoubleClick:()=>r(void 0,!0),onPointerDown:o=>{!o.isPrimary||o.button!==0||(o.preventDefault(),o.currentTarget.focus({preventScroll:!0}),o.currentTarget.setPointerCapture(o.pointerId),s.current={id:o.pointerId,x:o.clientX,start:n,last:n},l(!0))},onPointerMove:o=>{let m=s.current;!m||m.id!==o.pointerId||(m.last=Xt(m.start+(e?-1:1)*(o.clientX-m.x),i,a),r(m.last,!1))},onPointerUp:o=>{s.current?.id===o.pointerId&&u()},onLostPointerCapture:u,onKeyDown:o=>{let m=o.shiftKey?32:12,h=e?-1:1,p;if(o.key==="Home")p=i;else if(o.key==="End")p=a;else if(o.key==="ArrowLeft")p=n-m*h;else if(o.key==="ArrowRight")p=n+m*h;else return;o.preventDefault(),r(Xt(p,i,a),!0)}})}var dn=require("react");function _n(){let t,n=!1,i=0,a=!1,e=-1/0;function r(s){n=s.scrollTop<=1,i=0,t=void 0,a=!1}function l(s,u,o){if(!s||a||u.clientHeight<=0)return;let m=s<0?"newer":"older";if(t!==m&&(i=0),t=m,i=(m==="newer"?n&&u.scrollTop<=1:u.scrollTop+u.clientHeight>=u.scrollHeight-1)?i+Math.abs(s):0,!(i<o))return a=!0,m}return{beginTouch(s){r(s),e=-1/0},touch(s,u){return l(s,u,42)},wheel(s,u,o){let m=s<0?"newer":"older";return(o-e>180||t&&t!==m)&&r(u),e=o,l(s,u,24)}}}function Kn(t,n,i){let a=(0,dn.useRef)(i);a.current=i,(0,dn.useEffect)(()=>{let e=t.current;if(!e)return;let r=_n(),l;function s(g){if(g.ctrlKey||g.shiftKey||!g.deltaY||Math.abs(g.deltaX)>=Math.abs(g.deltaY))return;let b=g.deltaMode===1?16:g.deltaMode===2?e.clientHeight:1,x=r.wheel(g.deltaY*b,e,g.timeStamp);x&&a.current(x)}function u(g){let b=g.touches[0];l=g.touches.length===1?{id:b.identifier,x:b.clientX,y:b.clientY,lastY:b.clientY}:void 0,l&&r.beginTouch(e)}function o(g){if(!l||!g||g.identifier!==l.id)return;let b=l.lastY-g.clientY;if(l.lastY=g.clientY,Math.abs(g.clientX-l.x)>Math.abs(g.clientY-l.y))return;let x=r.touch(b,e);x&&a.current(x)}function m(g){if(g.touches.length!==1){l=void 0;return}o(g.touches[0])}function h(g){o(g.changedTouches[0]),l=void 0}function p(){l=void 0}return e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("touchstart",u,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",p),()=>{e.removeEventListener("wheel",s),e.removeEventListener("touchstart",u),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",p)}},[t,n])}function cn(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var K=require("react");var Qn="lore-lens/",Gr="kernel-post/";function Qe(t,n){try{let i=localStorage.getItem(Qn+t)??localStorage.getItem(Gr+t);return i===null?n:JSON.parse(i)??n}catch{return n}}function Ee(t,n){try{localStorage.setItem(Qn+t,JSON.stringify(n))}catch{}}function $t(t,n){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+n}function en(t){let n={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return n;let i=[];for(let a of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let r=e[1],l=e[2]??e[3];if(!n[r]&&(r==="author"||(r==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){n[r]=l;continue}}i.push(a)}return n.text=i.join(" "),n}function un(t){let n=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[n.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...n].filter(Boolean).join(" ").trim()}function Zr(t){let n={...t,...Qe("view/"+t.id,{})};return{...n,query:n.query,readFilter:cn(n.readFilter)}}function tn(t){return t.filter(n=>!n.builtin).map(Zr)}function Yn(t,n,i=8){let a=n.trim();return a===""?t.slice(0,i):[a,...t.filter(e=>e!==a)].slice(0,i)}function Ot(t){ue("ui.save",t).catch(()=>{})}function Gn(t,n=ge){let[i,a]=(0,K.useState)(t.settings),[e,r]=(0,K.useState)(t.ui.selectedList||""),[l,s]=(0,K.useState)(cn(t.ui.readFilter)),[u,o]=(0,K.useState)(t.ui.searchQuery||""),[m,h]=(0,K.useState)(u),[p,g]=(0,K.useState)(t.ui.listMode||i.listMode),[b,x]=(0,K.useState)(t.ui.compact===!0),[S,I]=(0,K.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[M,H]=(0,K.useState)([]),[ee]=(0,K.useState)(()=>Qe("reading",void 0)),[_,Q]=(0,K.useState)(ee?.row),[D,k]=(0,K.useState)(t.ui.diffMode||t.settings.diffMode),[d,R]=(0,K.useState)(tn(t.views)),[y,U]=(0,K.useState)(t.sync),[G,C]=(0,K.useState)({}),[E,re]=(0,K.useState)({}),[B,q]=(0,K.useState)("list"),be=(0,K.useRef)(),pe=(0,K.useRef)(new Map),Fe=(0,K.useRef)(M);Fe.current=M;let we=(0,K.useRef)(!0),[ie,T]=(0,K.useState)(0),[Z,oe]=(0,K.useState)(!1),[ne,Se]=(0,K.useState)(!1),[Ze,w]=(0,K.useState)(""),[J,te]=(0,K.useState)(""),[fe,de]=(0,K.useState)(""),[ce,Me]=(0,K.useState)([]),[W,ae]=(0,K.useState)(!1),[Ce,je]=(0,K.useState)(t.sync.pendingNew),[Ne,pt]=(0,K.useState)(t.sync.lastSyncAt),[et,qe]=(0,K.useState)(!1),[_t,at]=(0,K.useState)(),[ft,It]=(0,K.useState)(!1),[mt,Mt]=(0,K.useState)(()=>{let V=Qe("search-history",[]);return Array.isArray(V)?V.filter(L=>typeof L=="string").slice(0,8):[]}),ht=(0,K.useRef)(),Kt=(0,K.useRef)(t.ui.selectedId),dt=(0,K.useRef)(),it=(0,K.useRef)(),gt=(0,K.useRef)(),Ve=(0,K.useRef)(),Ue=(0,K.useRef)(),Ye=(0,K.useRef)(!0),Ie=JSON.stringify([e,u,p,l]),_e=(0,K.useRef)(Ie);_e.current=Ie,(0,K.useEffect)(()=>{let V=setTimeout(()=>o(m.trim()),240);return()=>clearTimeout(V)},[m]);let Qt=V=>{h(V),o(V.trim()),At(V)};function At(V){V.trim()!==""&&Mt(L=>{let P=Yn(L,V);return Ee("search-history",P),P})}(0,K.useEffect)(()=>{Ot({selectedList:e,searchQuery:u,readFilter:l,listMode:p,compact:b})},[e,u,l,p,b]);let ct=(0,K.useCallback)(async(V=!1,L=!1)=>{if(V&&(gt.current||it.current||!ht.current))return;gt.current?.abort();let P=new AbortController;gt.current=P,oe(!0),te("");try{async function Y($e,kt){let st=await ue("list.query",{projection:"reader-v3",list:e,query:u,mode:p,readFilter:l,limit:i.pageSize,cursor:$e,loadOlder:kt,includeNew:!1},P.signal);return"rows"in st?st:$n(st)}let $=await Y(V?ht.current:null,V);if(P.signal.aborted||_e.current!==Ie)return;let le=pe.current.get(Ie),Pe=[...$.rows],We=L&&le?.rows[0],vt=new Set;for(;We&&$.cursor&&$.rows.length&&!vt.has($.cursor);){let $e=$.rows[$.rows.length-1];if($e.date<We.date||$e.date===We.date&&$e.key.localeCompare(We.key)>=0)break;if(vt.add($.cursor),$=await Y($.cursor,!1),P.signal.aborted||_e.current!==Ie)return;Pe.push(...$.rows)}let qt=le?.rows??[],Ft=L&&qt.length>0,sn=new Map((V||Ft?qt:[]).map($e=>[$e.key,$e]));for(let $e of Pe)sn.set($e.key,$e);let Yt=[...sn.values()].sort(($e,kt)=>kt.date-$e.date||$e.key.localeCompare(kt.key));if(V&&!Pe.length&&$.olderError)return q("older"),te($.olderError),!1;let bn=Ft?le?.cursor:$.cursor,En=Ft?le.more:$.hasMore&&!!bn;if(ht.current=bn,pe.current.set(Ie,{rows:Yt,cursor:bn,more:En}),pe.current.size>12&&pe.current.delete(pe.current.keys().next().value),H(Yt),w(Ie),Se(En),je($.pending),we.current){we.current=!1;let $e=Kt.current;if(!ee?.row&&$e&&!Yt.some(kt=>kt.id===$e)){let kt=await ue("mail.get",{id:$e,fetch:!1},P.signal);if(!P.signal.aborted&&kt.mail){let st=kt.summary;Q(Pr=>Pr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!ee?.row&&!u&&l==="all"&&Q(kt=>kt??Yt.find(st=>st.id===$e)??Yt[0])}return!0}catch(Y){P.signal.aborted||(q(V?"older":"list"),te(n(Y)))}finally{gt.current===P&&(gt.current=void 0,oe(!1))}},[e,u,l,p,i.pageSize,i.hideBots,Ie,ee,n]);(0,K.useEffect)(()=>{it.current?.abort(),it.current=void 0;let V=pe.current.get(Ie);H(V?.rows??[]),w(V?Ie:""),Se(V?.more??!1),ht.current=V?.cursor,Ve.current?.abort(),Ve.current=void 0,re({}),qe(!1),at(void 0),It(!1)},[Ie]),(0,K.useEffect)(()=>(ct(!1,!!pe.current.get(Ie)),()=>gt.current?.abort()),[ct,ie]),(0,K.useEffect)(()=>{_&&Ot({selectedId:_.id})},[_?.id]);let wt=e?[e]:i.watchedLists;async function Et(V=!1){if(!u||Ve.current)return;let L=new AbortController;Ve.current=L,qe(!0),at(void 0),te(""),At(u);let P={...E};try{for(let $ of wt){if(L.signal.aborted)return;if(!(V&&!P[$]?.error)&&!(P[$]&&!P[$].error&&P[$].next===void 0)){at($);try{let le=await ue("search.remote",{query:u,lists:[$],offset:P[$]?.next??0,limit:i.pageSize},L.signal);if(L.signal.aborted)return;if(le.error)throw new Error(le.error);P[$]={next:le.nextOffset}}catch(le){if(L.signal.aborted)return;P[$]={next:P[$]?.next??0,error:n(le)}}if(L.signal.aborted)return;re({...P})}}if(L.signal.aborted)return;let Y=wt.filter($=>P[$]?.error);It(wt.every($=>!!P[$]&&!P[$].error&&P[$].next===void 0)),qe(!1),Ve.current=void 0,await ct(!1,!0),Y.length&&_e.current===Ie&&(q("remote"),te(Y.map($=>$+" \xB7 "+P[$].error).join(" | ")))}finally{Ve.current===L&&(Ve.current=void 0,Ye.current&&(qe(!1),at(void 0)))}}let c=(0,K.useCallback)(()=>{Ve.current?.abort(),Ve.current=void 0,qe(!1),at(void 0),It(!1)},[]),A=(0,K.useCallback)(V=>{if(dt.current)return dt.current;let L=new AbortController;Ue.current=L,ae(!0);let P=V??[...new Set([...i.watchedLists,...e?[e]:[]])],Y=ue("sync.run",{lists:P},L.signal).then($=>{if(L.signal.aborted)return;de($.errors.join(" \xB7 "));let le=P.filter(We=>$.errors.some(vt=>vt.startsWith(We+":")));Me($.errors.length===0?[]:le.length>0?le:P),U($.status),C(We=>{let vt={...We};for(let qt of P){delete vt[qt];let Ft=$.errors.find(sn=>sn.startsWith(qt+":"));Ft&&(vt[qt]=Ft)}return vt}),pt($.status.lastSyncAt),je($.status.pendingNew);let Pe=JSON.parse(_e.current)[3]==="favorite";return $.fetched&&(!Fe.current.length||Pe)&&!it.current&&T(We=>We+1),$}).catch($=>{L.signal.aborted||(de(n($)),Me(P))}).finally(()=>{Ue.current===L&&(dt.current=void 0,Ue.current=void 0,Ye.current&&ae(!1))});return dt.current=Y,Y},[e,i.watchedLists,n]);(0,K.useEffect)(()=>{if(!i.autoSync)return;let V=!1;async function L(){dt.current&&await dt.current,V||await A()}L();let P=setInterval(()=>{document.hidden||A()},i.syncIntervalMinutes*6e4);return()=>{V=!0,clearInterval(P)}},[A,i.syncIntervalMinutes,i.autoSync]),(0,K.useEffect)(()=>(Ye.current=!0,()=>{Ye.current=!1,Ue.current?.abort(),Ve.current?.abort(),it.current?.abort()}),[]);let se=(0,K.useRef)(Promise.resolve()),ve=(0,K.useCallback)((V,L)=>(se.current=se.current.then(async()=>{let P=await ue("flags.set",{id:V,kind:"favorite",value:L});if(Ye.current){I(P.flags);for(let Y of pe.current.keys()){let[,$,,le]=JSON.parse(Y);(le==="favorite"||/is:(?:starred|favorite)/.test($))&&pe.current.delete(Y)}/favorite|is:starred/.test(_e.current)&&T(Y=>Y+1)}}).catch(P=>{Ye.current&&(q("flag"),be.current=()=>{ve(V,L)},te(n(P)))}),se.current),[n]),Ae=(0,K.useCallback)((V,L=!0)=>{let P=(Array.isArray(V)?V:[V]).filter(Y=>Y.trim()!=="");return P.length===0?Promise.resolve():(I(Y=>{let $={...Y.read??{}},le=Date.now();for(let Pe of P){let We=Pe.toLowerCase();L?$[We]=le:delete $[We]}return{...Y,read:$}}),ue("flags.set",{ids:P,kind:"read",value:L}).then(Y=>{if(!Ye.current)return;I(Y.flags);let[,$,,le]=JSON.parse(_e.current);if(le!=="unread"&&/is:(?:unread|read)\b/i.test($)){for(let Pe of pe.current.keys()){let[,We,,vt]=JSON.parse(Pe);vt!=="unread"&&/is:(?:unread|read)\b/i.test(We)&&pe.current.delete(Pe)}T(Pe=>Pe+1)}}).catch(Y=>{Ye.current&&te(n(Y))}))},[n]),Be=(0,K.useCallback)(async()=>{try{let[V,L,P,Y]=JSON.parse(_e.current),$=await ue("read.markAll",{...V?{list:V}:{},query:L??"",mode:P,readFilter:Y});if(!Ye.current)return;I($.flags);for(let le of pe.current.keys()){let[,Pe,,We]=JSON.parse(le);(We==="unread"||/is:(?:unread|read)\b/i.test(Pe))&&pe.current.delete(le)}(Y==="unread"||/is:(?:unread|read)\b/i.test(L??""))&&T(le=>le+1)}catch(V){Ye.current&&te(n(V))}},[n]),ot=(0,K.useCallback)((V,L)=>{let P=(Array.isArray(V)?V:[V]).filter(Y=>Y.trim()!=="");return P.length===0?Promise.resolve():(I(Y=>{let $={...Y.watch??{}},le=Date.now();for(let Pe of P){let We=Pe.toLowerCase();L?$[We]=le:delete $[We]}return{...Y,watch:$}}),ue("flags.set",{ids:P,kind:"watch",value:L}).then(Y=>{if(!Ye.current)return;I(Y.flags);let[,,,$]=JSON.parse(_e.current);if($==="watch"){for(let le of pe.current.keys()){let[,,,Pe]=JSON.parse(le);Pe==="watch"&&pe.current.delete(le)}T(le=>le+1)}}).catch(Y=>{Ye.current&&te(n(Y))}))},[n]),Nt=(0,K.useCallback)(V=>{pe.current.clear(),H([]),je(V.pendingNew),U(V),T(L=>L+1)},[]);async function Ct(V=!1){if(it.current||gt.current||Ve.current||_e.current!==Ie)return!1;let L=new AbortController;it.current=L;try{let P=Ce;if(V&&!P){let Y=await A(e?[e]:void 0);if(!Y||L.signal.aborted||_e.current!==Ie||(P=Y.status.pendingNew,!P&&!Y.ok))return!1}return P&&await ue("sync.applyNew",{},L.signal),L.signal.aborted||_e.current!==Ie?!1:!!await ct(!1,!0)}catch(P){return!L.signal.aborted&&_e.current===Ie&&(q("new"),te(n(P))),!1}finally{it.current===L&&(it.current=void 0)}}function jt(V){V.hideBots!==i.hideBots&&pe.current.clear(),V.diffMode!==i.diffMode&&(k(V.diffMode),Ot({diffMode:V.diffMode})),V.listMode!==i.listMode&&(g(V.listMode),Ot({listMode:V.listMode})),a(V)}return{settings:i,bookmark:ee,diffMode:D,setDiffMode:k,views:d,setViews:R,status:y,scopeErrors:G,remoteState:E,remoteLists:wt,applyQuery:Qt,retry:()=>B==="remote"?Et(!0):B==="new"?Ct():B==="flag"?be.current?.():ct(B==="older"),applySettings:jt,scope:e,setScope:r,filter:l,setFilter:s,query:u,draft:m,setDraft:h,mode:p,setMode:g,compact:b,setCompact:x,flags:S,favorite:ve,markRead:Ae,markAllRead:Be,watch:ot,cacheCleared:Nt,rows:M,loadedKey:Ze,selected:_,setSelected:Q,load:ct,more:ne,busy:Z,error:J,syncError:fe,failedLists:ce,sync:A,syncing:W,lastSync:Ne,pending:Ce,showNew:Ct,searchArchive:Et,cancelSearch:c,searching:et,searchingList:_t,remoteDone:ft,searchHistory:mt,listKey:Ie}}var ye=require("react");var Jr=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function nn(t){return Jr.map(n=>({id:n.id,scope:n.scope,text:t(n.zh,n.en),visible:!0}))}var f=require("react/jsx-runtime");function Zn({boot:t,knownLists:n=t.knownLists,box:i,t:a,close:e}){let[r,l]=(0,ye.useState)(i.settings),[s,u]=(0,ye.useState)("archives"),[o,m]=(0,ye.useState)(""),[h,p]=(0,ye.useState)(""),g=n.filter(w=>!r.watchedLists.includes(w)&&w.toLowerCase().includes(o.trim().toLowerCase())),[b,x]=(0,ye.useState)(""),[S,I]=(0,ye.useState)(!1),[M,H]=(0,ye.useState)(""),[ee,_]=(0,ye.useState)(!1),[Q,D]=(0,ye.useState)(),[k,d]=(0,ye.useState)(),[R,y]=(0,ye.useState)(),[U,G]=(0,ye.useState)(!1),[C,E]=(0,ye.useState)(()=>(i.settings.followUpPrompts??nn(a)).map(w=>({...w}))),[re,B]=(0,ye.useState)("mail"),[q,be]=(0,ye.useState)(""),pe={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Fe=["mail","patch","discuss","series","thread","file"],we=(w,J,te)=>(0,f.jsxs)("select",{value:JSON.stringify([w,J]),onChange:fe=>{let[de,ce]=JSON.parse(fe.target.value);te(de,ce)},children:[(0,f.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(Q?.defaultSelection?" \xB7 "+Q.defaultSelection.model:"")}),J&&!Q?.models.some(fe=>fe.provider===w&&fe.id===J)&&(0,f.jsx)("option",{value:JSON.stringify([w,J]),children:J}),Q?.models.map(fe=>(0,f.jsxs)("option",{value:JSON.stringify([fe.provider,fe.id]),children:[fe.providerName," \xB7 ",fe.name]},fe.provider+"/"+fe.id))]});(0,ye.useEffect)(()=>{if(s!=="reading")return;let w=new AbortController;return ue("models.list",{},w.signal).then(J=>{w.signal.aborted||D(J)}).catch(J=>{w.signal.aborted||x(ge(J,a))}),()=>w.abort()},[s]),(0,ye.useEffect)(()=>{if(s!=="storage")return;let w=new AbortController;return ue("cache.stats",{},w.signal).then(J=>{w.signal.aborted||d(J)}).catch(J=>{w.signal.aborted||x(ge(J,a))}),()=>w.abort()},[s]);let ie=(w,J)=>l(te=>({...te,[w]:J}));function T(){let w=q.trim();if(w==="")return;let J="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);E(te=>[...te,{id:J,scope:re,text:w,visible:!0}]),be("")}function Z(w){let J=w.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(J)){x(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!r.watchedLists.includes(J)){if(r.watchedLists.length>=20){x(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}ie("watchedLists",[...r.watchedLists,J])}m(""),p(""),x("")}async function oe(){I(!0),x("");try{let w=C.map(te=>({...te,text:te.text.trim()})).filter(te=>te.text!==""),J=await ue("settings.update",{settings:{...r,followUpPrompts:w}});i.applySettings(J.settings),e()}catch(w){x(ge(w,a))}finally{I(!1)}}async function ne(w){_(!0),H("");try{let J=await ue("providers.probe",{providerId:w,config:r});H(J.probe.message)}catch(J){H(ge(J,a))}finally{_(!1)}}async function Se(w){let J=w==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):w==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(J)){y(w),x("");try{let te=await ue("cache.clear",{scope:w});d(te.cache),w!=="ai"&&i.cacheCleared(te.sync)}catch(te){x(ge(te,a))}finally{y(void 0)}}}async function Ze(){G(!0),x("");try{await ue("data.open")}catch(w){x(ge(w,a))}finally{G(!1)}}return(0,f.jsxs)(zt,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:a("\u5173\u95ED","Close"),close:e,children:[(0,f.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["prompts",a("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([w,J])=>(0,f.jsx)("button",{"aria-pressed":s===w,onClick:()=>u(w),children:J},w))}),(0,f.jsxs)("div",{className:"kp-form",children:[s==="archives"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("div",{className:"kp-archive-picker",children:[(0,f.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,f.jsx)("input",{value:o,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:w=>{m(w.target.value),p("")},onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&o.trim()&&(w.preventDefault(),Z(o))}})]}),(0,f.jsxs)("div",{className:"kp-input-pair",children:[(0,f.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!g.length,onChange:w=>p(w.target.value),children:[(0,f.jsx)("option",{value:"",disabled:!0,children:g.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),g.map(w=>(0,f.jsx)("option",{value:w,children:w},w))]}),(0,f.jsx)("button",{onClick:()=>Z(h||o),disabled:!h&&!o.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!r.watchedLists.length&&(0,f.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:r.watchedLists.map(w=>(0,f.jsxs)("li",{children:[(0,f.jsx)(F,{name:"inbox"}),(0,f.jsx)("span",{children:w}),(0,f.jsx)("button",{"data-tooltip":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,onClick:()=>ie("watchedLists",r.watchedLists.filter(J=>J!==w)),children:(0,f.jsx)(F,{name:"close",size:14})})]},w))}),(0,f.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,f.jsx)("input",{type:"number",min:"1",max:"1440",value:r.syncIntervalMinutes,onChange:w=>ie("syncIntervalMinutes",Number(w.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.autoSync,onChange:w=>ie("autoSync",w.target.checked)}),a("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),s==="reading"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,f.jsxs)("select",{value:r.locale,onChange:w=>ie("locale",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,f.jsxs)("select",{value:r.aiLanguage,onChange:w=>ie("aiLanguage",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:a("AI \u89E3\u8BFB","AI analysis")}),(0,f.jsxs)("label",{children:[a("\u89E3\u8BFB\u6A21\u578B","Analysis model"),we(r.aiProvider,r.aiModel,(w,J)=>l(te=>({...te,aiProvider:w,aiModel:J})))]}),(0,f.jsxs)("label",{children:[a("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,f.jsxs)("select",{value:r.aiReasoningEffort,onChange:w=>ie("aiReasoningEffort",w.target.value),children:[(0,f.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,f.jsxs)("label",{children:[a("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,f.jsxs)("select",{value:String(r.aiContextBudget),onChange:w=>ie("aiContextBudget",Number(w.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(r.aiContextBudget)&&(0,f.jsxs)("option",{value:String(r.aiContextBudget),children:[Math.round(r.aiContextBudget/1e3),"k tokens"]}),(0,f.jsx)("option",{value:"8000",children:"8k tokens"}),(0,f.jsx)("option",{value:"16000",children:"16k tokens"}),(0,f.jsx)("option",{value:"24000",children:"24k tokens"}),(0,f.jsx)("option",{value:"48000",children:"48k tokens"}),(0,f.jsx)("option",{value:"80000",children:"80k tokens"}),(0,f.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:a("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,f.jsxs)("label",{children:[a("\u7FFB\u8BD1\u6A21\u578B","Translation model"),we(r.translationProvider,r.translationModel,(w,J)=>l(te=>({...te,translationProvider:w,translationModel:J})))]}),(0,f.jsxs)("label",{children:[a("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,f.jsxs)("select",{value:r.translationReasoningEffort,onChange:w=>ie("translationReasoningEffort",w.target.value),children:[(0,f.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:a("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,f.jsxs)("label",{children:[a("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,f.jsxs)("select",{value:r.listMode,onChange:w=>ie("listMode",w.target.value),children:[(0,f.jsx)("option",{value:"topic",children:a("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:a("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:a("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("label",{children:[a("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,f.jsxs)("select",{value:r.diffMode,onChange:w=>ie("diffMode",w.target.value),children:[(0,f.jsx)("option",{value:"unified",children:a("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,f.jsx)("option",{value:"split",children:a("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,f.jsxs)("label",{children:[a("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,f.jsx)("input",{type:"number",min:"20",max:"200",value:r.pageSize,onChange:w=>ie("pageSize",Number(w.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.markReadOnOpen,onChange:w=>ie("markReadOnOpen",w.target.checked)}),a("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.hideBots,onChange:w=>ie("hideBots",w.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.loadRemoteImages,onChange:w=>ie("loadRemoteImages",w.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),s==="network"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(w=>{let J=i.status.cursors[w];return(0,f.jsxs)("li",{children:[(0,f.jsx)("b",{children:w})," ",(0,f.jsx)("span",{children:J?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,f.jsx)("small",{children:i.scopeErrors[w]||(J?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(J.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},w)})}),(0,f.jsxs)("details",{children:[(0,f.jsx)(Ke,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,f.jsxs)("select",{value:r.primarySource,onChange:w=>ie("primarySource",w.target.value),children:[(0,f.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,f.jsxs)("select",{value:r.fallbackSource,onChange:w=>ie("fallbackSource",w.target.value),children:[(0,f.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:["HTTP URL",(0,f.jsx)("input",{type:"url",value:r.http.baseUrl,onChange:w=>ie("http",{...r.http,baseUrl:w.target.value})})]}),(0,f.jsxs)("label",{children:["NNTP",(0,f.jsx)("input",{value:r.nntp.host,onChange:w=>ie("nntp",{...r.nntp,host:w.target.value})})]}),(0,f.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,f.jsx)("input",{type:"number",min:"1",max:"65535",value:r.nntp.port,onChange:w=>ie("nntp",{...r.nntp,port:Number(w.target.value)})})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.nntp.tls,onChange:w=>ie("nntp",{...r.nntp,tls:w.target.checked})}),"TLS"]}),(0,f.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(w=>(0,f.jsxs)("button",{disabled:ee,onClick:()=>ne("lore-"+w),children:[a("\u6D4B\u8BD5 ","Test "),w.toUpperCase()]},w))}),M&&(0,f.jsx)("p",{role:"status",children:M})]})]})]}),s==="prompts"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:r.showFollowUpSuggestions,onChange:w=>ie("showFollowUpSuggestions",w.target.checked)}),a("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,f.jsx)("p",{className:"kp-muted",children:a("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,f.jsxs)("div",{className:"kp-prompt-add",children:[(0,f.jsx)("select",{"aria-label":a("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:re,onChange:w=>B(w.target.value),children:Fe.map(w=>(0,f.jsx)("option",{value:w,children:a(...pe[w])},w))}),(0,f.jsx)("input",{value:q,maxLength:240,"aria-label":a("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:a("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:w=>be(w.target.value),onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&q.trim()&&(w.preventDefault(),T())}}),(0,f.jsx)("button",{type:"button",disabled:!q.trim(),onClick:T,children:a("\u6DFB\u52A0","Add")})]}),(0,f.jsx)("div",{className:"kp-prompt-groups",children:Fe.map(w=>{let J=C.filter(te=>te.scope===w);return(0,f.jsxs)("section",{className:"kp-prompt-group",children:[(0,f.jsxs)("h4",{children:[a(...pe[w]),(0,f.jsxs)("small",{children:[J.filter(te=>te.visible).length,"/",J.length]})]}),J.length===0&&(0,f.jsx)("p",{className:"kp-muted",children:a("\u6682\u65E0\u9884\u8BBE","No prompts")}),J.map(te=>(0,f.jsxs)("div",{className:"kp-prompt-row",children:[(0,f.jsx)("input",{type:"checkbox",checked:te.visible,"aria-label":a("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:fe=>E(de=>de.map(ce=>ce.id===te.id?{...ce,visible:fe.target.checked}:ce))}),(0,f.jsx)("input",{value:te.text,maxLength:240,"aria-label":a("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:fe=>E(de=>de.map(ce=>ce.id===te.id?{...ce,text:fe.target.value}:ce))}),(0,f.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":a("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":a("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+te.text,onClick:()=>E(fe=>fe.filter(de=>de.id!==te.id)),children:(0,f.jsx)(F,{name:"trash",size:14})})]},te.id))]},w)})}),(0,f.jsxs)("div",{className:"kp-prompt-actions",children:[(0,f.jsx)("span",{className:"kp-muted",children:a("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,f.jsx)("button",{type:"button",onClick:()=>E(nn(a)),children:a("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),s==="storage"&&(0,f.jsx)(f.Fragment,{children:k?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:U,"aria-label":a("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+k.dataDir,onClick:()=>{Ze()},children:[(0,f.jsx)(F,{name:"files",size:14}),(0,f.jsx)("span",{children:k.dataDir})]}),(0,f.jsxs)("dl",{className:"kp-cache-stats",children:[(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,f.jsx)("dd",{children:k.mailCount})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,f.jsxs)("dd",{children:[k.rawCount," \xB7 ",Gt(k.rawBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,f.jsx)("dd",{children:Gt(k.parsedBytes)})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,f.jsxs)("dd",{children:[k.aiCount," \xB7 ",Gt(k.aiBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,f.jsx)("dd",{children:k.favorites})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,f.jsx)("dd",{children:Gt(k.totalBytes)})]})]}),(0,f.jsxs)("div",{className:"kp-cache-actions",children:[(0,f.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{Se("ai")},children:R==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,f.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{Se("mails")},children:R==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,f.jsx)("button",{type:"button",className:"kp-danger",disabled:!!R,onClick:()=>{Se("all")},children:R==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,f.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,f.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),b&&(0,f.jsx)("p",{className:"kp-notice",role:"alert",children:b}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,f.jsx)("button",{className:"kp-primary",onClick:oe,disabled:S||!r.watchedLists.length||r.syncIntervalMinutes<1||r.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Jn({box:t,t:n,close:i}){let a=en(t.draft),[e,r]=(0,ye.useState)(a.text),[l,s]=(0,ye.useState)(a.author),[u,o]=(0,ye.useState)(a.type),[m,h]=(0,ye.useState)(a.since),[p,g]=(0,ye.useState)(t.scope),[b,x]=(0,ye.useState)(t.filter),[S,I]=(0,ye.useState)(t.mode),{views:M,setViews:H}=t,[ee,_]=(0,ye.useState)(""),[Q,D]=(0,ye.useState)(""),k=un({text:e,author:l,type:u,since:m});function d(){t.setMode(S),t.applyQuery(k),t.setScope(p),t.setFilter(b),i()}async function R(){try{let y=await ue("views.save",{name:ee,query:k||"since:1970-01-01",mode:S,scope:p,readFilter:b});Ee("view/"+y.view.id,{scope:p,readFilter:b,query:k}),H(tn(y.views)),_("")}catch(y){D(ge(y,n))}}return(0,f.jsxs)(zt,{title:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:n("\u5173\u95ED","Close"),close:i,children:[(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[n("\u663E\u793A\u65B9\u5F0F","Group by"),(0,f.jsxs)("select",{value:S,onChange:y=>I(y.target.value),children:[(0,f.jsx)("option",{value:"topic",children:n("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:n("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:n("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("details",{open:!!e,children:[(0,f.jsx)(Ke,{children:n("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,f.jsxs)("label",{children:[n("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,f.jsx)("input",{value:e,onChange:y=>r(y.target.value)})]})]}),(0,f.jsxs)("label",{children:[n("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,f.jsx)("input",{value:l,onChange:y=>s(y.target.value)})]}),(0,f.jsxs)("div",{className:"kp-two",children:[(0,f.jsxs)("label",{children:[n("\u7C7B\u578B","Type"),(0,f.jsxs)("select",{value:u,onChange:y=>o(y.target.value),children:[(0,f.jsx)("option",{value:"",children:n("\u5168\u90E8","All")}),(0,f.jsx)("option",{value:"patch",children:"Patch"}),(0,f.jsx)("option",{value:"rfc",children:"RFC"}),(0,f.jsx)("option",{value:"pull",children:"Pull request"}),(0,f.jsx)("option",{value:"discuss",children:n("\u8BA8\u8BBA","Discussion")})]})]}),(0,f.jsxs)("label",{children:[n("\u65F6\u95F4\u8303\u56F4","Date range"),(0,f.jsxs)("select",{value:m,onChange:y=>h(y.target.value),children:[(0,f.jsx)("option",{value:"",children:n("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(y=>(0,f.jsx)("option",{value:y+"d",children:n("\u8FC7\u53BB "+y+" \u5929","Last "+y+" days")},y))]})]})]}),(0,f.jsxs)("details",{children:[(0,f.jsxs)(Ke,{children:[n("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",M.length]}),!M.length&&(0,f.jsx)("p",{className:"kp-muted",children:n("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:M.map(y=>(0,f.jsxs)("li",{children:[(0,f.jsx)("button",{onClick:()=>{let U=en(y.query);r(U.text),s(U.author),o(U.type),h(U.since),g(y.scope??""),x(y.readFilter??"all"),y.mode&&I(y.mode)},children:y.name}),(0,f.jsx)("button",{"data-tooltip":n("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":n("\u5220\u9664\u89C6\u56FE ","Delete view ")+y.name,onClick:async()=>{try{let U=await ue("views.remove",{id:y.id});H(tn(U.views)),Ee("view/"+y.id,{})}catch(U){D(ge(U,n))}},children:(0,f.jsx)(F,{name:"trash",size:14})})]},y.id))}),(0,f.jsxs)("label",{children:[n("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,f.jsxs)("span",{className:"kp-input-pair",children:[(0,f.jsx)("input",{value:ee,placeholder:n("\u89C6\u56FE\u540D\u79F0","View name"),onChange:y=>_(y.target.value)}),(0,f.jsx)("button",{onClick:R,disabled:!ee.trim(),children:n("\u4FDD\u5B58","Save")})]})]})]}),Q&&(0,f.jsx)("p",{className:"kp-notice",children:Q})]}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:()=>{r(""),s(""),o(""),h(""),I("topic"),g(""),x("all")},children:n("\u91CD\u7F6E","Reset")}),(0,f.jsx)("button",{className:"kp-primary",onClick:d,children:n("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var nt=require("react");function Cn(t,n=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,n-t*864e5),to:n}}var Xr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Vt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(n=>!Xr.has(n)&&!/^v?\d+$/.test(n)))]}function Xn(t,n){let i=new Set(Vt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),a=n.flatMap(Vt).filter(r=>i.has(r)),e=(t.files??[]).map(r=>r.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Vt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Vt(t.baseSubject)])].slice(0,7)}function er(t,n,i,a,e,r){let{from:l,to:s}=Cn(a,e),u=t.id.toLowerCase(),o=new Set([u,...(t.references||[]).map(g=>g.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),m=new Set(t.files||[]),h=new Set(Vt(t.baseSubject)),p=new Map;for(let g of n){let b=g.id.toLowerCase();if(!b||b===u||!Number.isFinite(g.date)||g.date<l||g.date>s)continue;let x=new Set(Vt(g.baseSubject+" "+(g.excerpt||""))),S=[...h].filter(_=>x.has(_)).length,I=r.filter(_=>x.has(_)),M=i.get(b);if(!M&&[...g.references||[],g.inReplyTo||"",g.id].some(_=>o.has(_.toLowerCase()))&&(M="thread"),!M&&t.seriesKey&&t.seriesKey===g.seriesKey&&(M="series"),!M&&g.files?.some(_=>m.has(_))&&(M="files"),!M&&h.size&&t.baseSubject.toLowerCase()===g.baseSubject.toLowerCase()&&(M="subject"),!M&&(S>=2||I.some(_=>/[_\d]/.test(_))&&(S||I.length>=2))&&(M="terms"),!M)continue;let H={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[M]+Math.min(S,8),ee=p.get(b);(!ee||ee.score<H||ee.score===H&&!ee.source.mail.excerpt&&g.excerpt)&&p.set(b,{source:{mail:g,reason:M},score:H})}return[...p.values()].sort((g,b)=>b.score-g.score||b.source.mail.date-g.source.mail.date||g.source.mail.id.localeCompare(b.source.mail.id)).map(g=>g.source)}var Te=require("react");function yt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Ut(t){let n;try{n=new URL(t)}catch{return}if(n.protocol!=="https:"&&n.protocol!=="http:"||n.hostname!=="lore.kernel.org")return;let i=n.pathname.split("/").filter(Boolean);if(i.length<2)return;i.shift(),i[i.length-1]?.toLowerCase()==="raw"&&i.pop();let a="";try{a=decodeURIComponent(i.join("/"))}catch{return}let e=a.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(e==="")return;let r=/^#([pl])(\d+)/i.exec(n.hash);return{id:e,...r?{anchor:{kind:r[1].toUpperCase(),value:Number(r[2])}}:{}}}function ea(t){let n=t.trim();if(/^https?:\/\//i.test(n)||/^mailto:/i.test(n))return n}function ta(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function tr(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Rt(t,n="",i={}){let a=[],e=t,r=0,l,s=o=>{o!==""&&(a.push(o),o.trim()!==""&&(l=void 0))},u=()=>{let o=a[a.length-1];if(typeof o!="string")return;let m=o.replace(/\s+$/,"");m===""?a.pop():a[a.length-1]=m};for(;e.length>0;){let o=/`([^`]+)`/.exec(e),m=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(e),h=/\*\*([^*]+)\*\*/.exec(e),p=/(?:^|[^*])\*([^*\n]+)\*/.exec(e),g=[];if(o&&g.push({start:o.index,len:o[0].length,type:"code",match:o}),m&&g.push({start:m.index,len:m[0].length,type:"link",match:m}),h&&g.push({start:h.index,len:h[0].length,type:"bold",match:h}),p){let S=p[0].startsWith("*")?p.index:p.index+1,I=p[0].replace(/^[^*]/,"");g.push({start:S,len:I.length,type:"italic",match:{...p,0:I}})}if(g.length===0){s(e);break}g.sort((S,I)=>S.start-I.start||S.len-I.len);let b=g[0];s(e.slice(0,b.start));let x=`${n}-${r++}`;if(b.type==="code")a.push((0,Te.createElement)("code",{key:x},b.match[1])),l=void 0;else if(b.type==="link"){let S=ea(b.match[2]);if(S!==void 0){let I=i.enabled?Ut(S):void 0;I&&ta(b.match[1])?l!==S&&(u(),a.push((0,Te.createElement)("a",{key:x,href:S,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":i.title?.(I)??tr(I),"aria-label":i.title?.(I)??S},tr(I))),l=S):(a.push((0,Te.createElement)("a",{key:x,href:S,target:"_blank",rel:"noopener noreferrer nofollow"},...Rt(b.match[1],x,i))),l=void 0)}else a.push(b.match[1])}else b.type==="bold"?(a.push((0,Te.createElement)("strong",{key:x},...Rt(b.match[1],x,i))),l=void 0):b.type==="italic"&&(a.push((0,Te.createElement)("em",{key:x},...Rt(b.match[1],x,i))),l=void 0);e=e.slice(b.start+b.len)}return a}function Ln(t,n={}){let i=t.replace(/\r\n?/g,`
`).split(`
`),a=[],e=0,r=0;for(;e<i.length;){let l=i[e];if(l.trim()===""){e+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(s!==null){let h=[];for(e+=1;e<i.length&&!/^```\s*$/.test(i[e].trim());)h.push(i[e]),e+=1;e<i.length&&(e+=1),a.push((0,Te.createElement)("pre",{key:`code-${r++}`},(0,Te.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},h.join(`
`))));continue}let u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){a.push((0,Te.createElement)(`h${u[1].length}`,{key:`h-${r++}`},...Rt(u[2],`h${r}`,n))),e+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){a.push((0,Te.createElement)("hr",{key:`hr-${r++}`})),e+=1;continue}if(/^>\s?/.test(l)){let h=[];for(;e<i.length&&/^>\s?/.test(i[e]);)h.push(i[e].replace(/^>\s?/,"")),e+=1;a.push((0,Te.createElement)("blockquote",{key:`q-${r++}`},...Ln(h.join(`
`),n)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let h=/^\s*\d+[.)]\s+/.test(l),p=[];for(;e<i.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);){let g=i[e].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),b=`li-${r++}`,x=[];for(e+=1;e<i.length&&/^\s{2,}/.test(i[e])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);)x.push(i[e].replace(/^\s{2,}/,"")),e+=1;p.push((0,Te.createElement)("li",{key:b},...Rt(g,b,n),...x.length>0?[(0,Te.createElement)(Te.Fragment,{key:`${b}-n`},...Ln(x.join(`
`),n))]:[]))}a.push((0,Te.createElement)(h?"ol":"ul",{key:`list-${r++}`},...p));continue}if(/^\s*\|.*\|\s*$/.test(l)&&e+1<i.length&&/^\s*\|[\s:|-]+\|\s*$/.test(i[e+1])){let h=l.trim().replace(/^\||\|$/g,"").split("|").map(g=>g.trim());e+=2;let p=[];for(;e<i.length&&/^\s*\|.*\|\s*$/.test(i[e]);){let g=i[e].trim().replace(/^\||\|$/g,"").split("|").map(b=>b.trim());p.push((0,Te.createElement)("tr",{key:`tr-${r++}`},...g.map((b,x)=>(0,Te.createElement)("td",{key:x},...Rt(b,`td-${r}-${x}`,n))))),e+=1}a.push((0,Te.createElement)("table",{key:`table-${r++}`},(0,Te.createElement)("thead",null,(0,Te.createElement)("tr",null,...h.map((g,b)=>(0,Te.createElement)("th",{key:b},...Rt(g,`th-${b}`,n))))),(0,Te.createElement)("tbody",null,...p)));continue}let o=[];for(;e<i.length&&i[e].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(i[e]);)o.push(i[e]),e+=1;o.length||o.push(i[e++]);let m=`p-${r++}`;a.push((0,Te.createElement)("p",{key:m},...Rt(o.join(`
`),m,n)))}return a}function fn({text:t,className:n="",citations:i=!1,citationTitle:a}){return t?(0,Te.createElement)("div",{className:`lr-md ${n}`.trim()},...Ln(t,{enabled:i,title:a})):null}var ze=require("react/jsx-runtime"),nr={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function rr({data:t,lists:n,language:i,locale:a,budget:e,t:r,open:l}){let[s,u]=(0,nt.useState)(()=>String(Qe("timeline-days",7))),[o,m]=(0,nt.useState)(!1),[h,p]=(0,nt.useState)(""),[g,b]=(0,nt.useState)(""),[x,S]=(0,nt.useState)([]),[I,M]=(0,nt.useState)(0),[H,ee]=(0,nt.useState)([]),[_,Q]=(0,nt.useState)(""),[D,k]=(0,nt.useState)(""),d=(0,nt.useRef)();(0,nt.useEffect)(()=>()=>d.current?.abort(),[]);let R=Number(s),y=Number.isSafeInteger(R)&&R>=1;async function U(){if(!y||d.current)return;let C=new AbortController;d.current=C;let E=Date.now(),re=Cn(R,E),B=t.mail??t.summary,q=[...new Set([B.list,...n].filter(Boolean))],be=new Map,pe=[];function Fe(Z,oe){for(let ne of Z)be.set(ne.id.toLowerCase(),oe),pe.push(ne)}function we(Z){C.signal.aborted||S(oe=>[...oe,Z])}function ie(){C.signal.throwIfAborted()}async function T(Z,oe){let ne="";if(await Bt(Z,{onDelta:Se=>{C.signal.aborted||oe(Se)},onError:Se=>{ne=Se.message||r("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},C.signal),ie(),ne)throw Error(ne)}Ee("timeline-days",R),m(!0),p(r("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),Q(""),ee([]),M(0),S([]),b(""),k(Lt(re.from,a)+" \u2014 "+Lt(re.to,a));try{Fe(t.thread?.flat.map(W=>W.summary)??[],"thread"),Fe(t.seriesParts??[],"series");for(let W of t.revisions?.items??[])be.set(W.id.toLowerCase(),"revision"),pe.push({...B,id:W.id,date:W.date,subject:W.subject,baseSubject:W.subject,fromName:W.author,excerpt:void 0,files:void 0});let Z="";try{await T({mailId:B.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},W=>{Z+=W})}catch{ie(),we(r("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let oe=[];try{let W=JSON.parse(Z.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(W)&&(oe=W.filter(ae=>typeof ae=="string"))}catch{}let ne=Xn(B,oe),Se="since:"+new Date(re.from).toISOString().slice(0,10),Ze=ne.map(W=>"subject:"+W),w=[...Ze,...(B.files||[]).slice(0,3).map(W=>'path:"'+W.replace(/["()]/g," ")+'"')],J=W=>W.map(ae=>"("+Se+" "+ae+")").join(" OR ");if(p(r("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),w.length)try{let W;for(let ae=0;ae<3;ae++){let Ce=await ue("list.query",{mode:"mail",limit:200,query:J(w),cursor:W,includeNew:!0,loadOlder:!1},C.signal);ie();for(let je of Ce.items)je.kind==="mail"&&pe.push(je.summary);if(Ce.items.length<200||!Ce.nextCursor||W===Ce.nextCursor)break;W=Ce.nextCursor}}catch(W){ie(),we(r("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ge(W,r))}try{let W=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await ue("thread.load",{id:B.id,fetchRemote:!0},C.signal);ie(),Fe(W.thread?.flat.map(ae=>ae.summary)??[],"thread"),W.error&&we(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+W.error)}catch(W){ie(),we(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ge(W,r))}if(Ze.length)for(let W of q){p(r("\u6B63\u5728\u68C0\u7D22 ","Searching ")+W+"\u2026");try{let ae=0;for(let Ce=0;Ce<2;Ce++){let je=await ue("search.remote",{lists:[W],query:J(Ze),limit:100,offset:ae},C.signal);if(ie(),pe.push(...je.items.map(Ne=>Ne.summary)),je.error){we(W+" \xB7 "+je.error);break}if(je.nextOffset===void 0||je.nextOffset<=ae)break;Ce===1&&we(W+" \xB7 "+r("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ae=je.nextOffset}}catch(ae){ie(),we(W+" \xB7 "+ge(ae,r))}}ie();let te=er(B,pe,be,R,E,ne);M(te.length);for(let W of te.filter(ae=>!ae.mail.excerpt?.trim()).slice(0,4))try{let ae=await lt({id:W.mail.id,fetch:!0},C.signal);if(ie(),ae.mail){let Ce=ae.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(je=>!/^>|^Signed-off-by:|^-- $/.test(je)).join(" ").trim();W.mail={...W.mail,excerpt:Ce.slice(0,350)}}}catch{ie()}let fe=Math.min(19e3,Math.floor((e||24e3)*.24)),de=0,ce=[],Me=W=>JSON.stringify({date:new Date(W.mail.date).toISOString(),id:W.mail.id,from:W.mail.fromName,subject:W.mail.subject,relation:W.reason,excerpt:(W.mail.excerpt||"").slice(0,350)});for(let W of te){let ae=Me(W).length+1;if(!(ae+de>fe)&&(ce.push(W),de+=ae,ce.length===16))break}if(ce.sort((W,ae)=>W.mail.date-ae.mail.date||W.mail.id.localeCompare(ae.mail.id)),ee(ce),!ce.length){p(r("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}p(r("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await T({mailId:B.id,action:"custom",scope:"selection",language:i,selectionText:ce.map(Me).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(re.from).toISOString()+" to "+new Date(E).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},W=>Q(ae=>ae+W)),p("")}catch(Z){C.signal.aborted||(b(ge(Z,r)),p(""))}finally{d.current===C&&(d.current=void 0,C.signal.aborted||m(!1))}}function G(){d.current?.abort(),d.current=void 0,m(!1),p(r("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,ze.jsxs)("section",{className:"kp-timeline",children:[(0,ze.jsxs)("form",{className:"kp-tools",onSubmit:C=>{C.preventDefault(),U()},children:[(0,ze.jsxs)("label",{children:[r("\u6700\u8FD1","Last")," ",(0,ze.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:o,value:s,"aria-label":r("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:C=>u(C.target.value)})," ",r("\u5929","days")]}),(0,ze.jsxs)("button",{type:"submit",disabled:o||!y,children:[(0,ze.jsx)(F,{name:"search"}),r("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),o&&(0,ze.jsx)("button",{type:"button",onClick:G,children:r("\u505C\u6B62","Stop")})]}),(0,ze.jsx)("small",{children:D||r("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,ze.jsx)("p",{role:"status",children:h}),g&&(0,ze.jsx)("p",{className:"kp-notice",role:"alert",children:g}),!!x.length&&(0,ze.jsxs)("details",{children:[(0,ze.jsxs)(Ke,{children:[r("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",x.length,")"]}),x.map((C,E)=>(0,ze.jsx)("p",{children:C},E))]}),_&&(0,ze.jsx)("div",{onClick:C=>{let E=C.target.closest("a");if(!E)return;let re=Ut(E.href);if(!re)return;let B=yt(re.id),q=H.find(be=>yt(be.mail.id)===B);q&&(C.preventDefault(),l(q.mail.id,q.mail.subject))},children:(0,ze.jsx)(fn,{text:_,citations:!0,citationTitle:()=>r("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!H.length&&(0,ze.jsxs)("div",{className:"kp-related",children:[(0,ze.jsxs)("h4",{children:[r("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",H.length," / ",I]}),H.map(({mail:C,reason:E})=>(0,ze.jsxs)("button",{onClick:()=>l(C.id,C.baseSubject),children:[(0,ze.jsx)("time",{children:Lt(C.date,a)}),(0,ze.jsx)("span",{children:C.baseSubject}),(0,ze.jsx)("small",{children:r(nr[E][0],nr[E][1])})]},C.id))]})]})}var ke=require("react");function Pt(t){let n=t.bodyText.replace(/\r\n?/g,`
`),a=(t.patch.files.length?n.split(/^(?:diff --git |--- a\/)/m)[0]:n).split(`
`),e=[];for(let r=0;r<a.length;){if(!a[r].trim()||/^---\s*$/.test(a[r])){r++;continue}let l=a[r];if(/^--\s*$/.test(l)){e.push({kind:"signature",text:a.slice(r+1).join(`
`).trim()});break}let s="prose";/^>/.test(l)?s="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?s="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?s="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?s="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(s="code");let u=r++;for(;r<a.length&&a[r].trim();){let o=a[r];if(/^---?\s*$/.test(o)||s==="quote"!==/^>/.test(o)||s==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(o)||s==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(o))break;r++}e.push({kind:s,text:a.slice(u,r).join(`
`)})}return e}var rt=require("react");var ra=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),aa=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),ia={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function Sn(t,n=!0){let i=t.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||n&&i.startsWith("mailto:"))}function ar(t,n){let i=0,a=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let r=document.implementation.createHTMLDocument("sanitized"),l=(u,o)=>{if(u.nodeType===Node.TEXT_NODE){o.appendChild(r.createTextNode(u.textContent??""));return}if(u.nodeType!==Node.ELEMENT_NODE)return;let m=u,h=m.tagName.toLowerCase();if(aa.has(h))return;if(h==="img"){a+=1;let b=m.getAttribute("src")??"",x=m.getAttribute("alt")??"",S=/^https?:\/\//i.test(b.trim());if(!n.allowRemoteImages||!Sn(b,!1)||!S){i+=1;let M=r.createElement("span");M.setAttribute("class","lr-img-blocked"),M.textContent=n.blockedLabel(x),o.appendChild(M);return}let I=r.createElement("img");I.setAttribute("src",b.trim()),I.setAttribute("alt",x.slice(0,200)),I.setAttribute("loading","lazy"),I.setAttribute("referrerpolicy","no-referrer"),o.appendChild(I);return}if(!ra.has(h)){for(let b of Array.from(m.childNodes))l(b,o);return}let p=r.createElement(h),g=ia[h];if(g!==void 0)for(let b of Array.from(m.attributes)){let x=b.name.toLowerCase();if(!x.startsWith("on")&&g.has(x)){if(x==="href"||x==="src"){h==="a"&&Sn(b.value,!0)&&p.setAttribute("href",b.value.trim()),h==="img"&&Sn(b.value,!1)&&p.setAttribute("src",b.value.trim());continue}if(x==="colspan"||x==="rowspan"||x==="span"||x==="start"){let S=Number(b.value);Number.isFinite(S)&&S>=1&&S<=100&&p.setAttribute(x,String(Math.floor(S)));continue}p.setAttribute(x,b.value.slice(0,500))}}h==="a"&&p.getAttribute("href")!==void 0&&(p.setAttribute("target","_blank"),p.setAttribute("rel","noopener noreferrer nofollow"));for(let b of Array.from(m.childNodes))l(b,p);o.appendChild(p)},s=e.body;if(s!==null)for(let u of Array.from(s.childNodes))l(u,r.body);return{html:r.body?.innerHTML??"",blockedImages:i,totalImages:a}}var z=require("react/jsx-runtime");function rn(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((n,i)=>{if(!/^https?:\/\//.test(n))return n;let a=n.replace(/[.,;]+$/,"");return(0,z.jsxs)("span",{children:[(0,z.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),n.slice(a.length)]},i)})}function oa({text:t}){let n=new Map,i,a;return(0,z.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((e,r)=>{let l=e.match(/^(?:> ?)+/)?.[0]||"",s=l.split(">").length-1,u=e.slice(l.length);for(let p of n.keys())p>s&&n.delete(p);i!==void 0&&s<i&&(i=void 0),/^--\s*$/.test(u)&&(i=s),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(u)&&(a=s),a!==void 0&&(s<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(u))&&(a=void 0);let o=u.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=n.get(s);m&&u.trim().startsWith(m)?n.delete(s):!m&&o&&n.set(s,o);let h=!!(m||o)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(u)||/[;{}]\s*$/.test(u);return(0,z.jsxs)(rt.Fragment,{children:[r>0&&`
`,l,h?(0,z.jsx)("span",{translate:"no",children:rn(u)}):u.split(/(`[^`]+`)/).map((p,g)=>p.startsWith("`")?(0,z.jsx)("code",{children:p},g):(0,z.jsx)(rt.Fragment,{children:rn(p)},g))]},r)})})}function ir({mail:t,images:n,t:i,matches:a}){let e=(0,rt.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?ar(t.bodyHtml,{allowRemoteImages:n,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,n,i]);return e?(0,z.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,z.jsx)("div",{className:"kp-prose",children:Pt(t).map((r,l)=>{let s=rn(r.text);return r.kind==="quote"||r.kind==="signature"?(0,z.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,z.jsx)(Ke,{children:r.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),r.kind==="quote"&&(0,z.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:a?.map((u,o)=>u.index===l&&(0,z.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":o,children:[(0,z.jsx)(F,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",u.location.path,":",u.location.line]},o))}),r.kind==="quote"?(0,z.jsx)(oa,{text:r.text}):(0,z.jsx)("pre",{children:s})]},l):r.kind==="code"?(0,z.jsx)("pre",{"data-paragraph":l,children:s},l):r.kind==="list"?(0,z.jsx)("ul",{"data-paragraph":l,children:r.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((u,o)=>(0,z.jsx)("li",{children:rn(u.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},o))},l):r.kind==="changelog"?(0,z.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:s},l):(0,z.jsx)("p",{"data-paragraph":l,children:rn(r.text.replace(/\n/g," "))},l)})})}function or({mail:t,parts:n,select:i,showFile:a,t:e}){let[r,l]=(0,rt.useState)(!1),[s,u]=(0,rt.useState)(!1),[o,m]=(0,rt.useState)(),[h,p]=(0,rt.useState)(!1),[g,b]=(0,rt.useState)(""),x=n.findIndex(k=>k.id===t.id),S=t.patch.files,I=Math.max(1,...S.map(k=>k.additions+k.deletions));(0,rt.useEffect)(()=>{if(n.length<=1)return;let k=new AbortController;return p(!0),b(""),ue("series.review",{id:t.id},k.signal).then(d=>{k.signal.aborted||m(d)}).catch(d=>{k.signal.aborted||b(ge(d,e))}).finally(()=>{k.signal.aborted||p(!1)}),()=>k.abort()},[t.id,n.length,e]);async function M(){p(!0),b("");try{m(await ue("series.review",{id:t.id,fetch:!0}))}catch(k){b(ge(k,e))}finally{p(!1)}}let H=new Map((o?.parts??[]).map(k=>[k.id,k])),ee=n.filter(k=>!k.isCover),_=ee.length>0?ee:n,Q=k=>_.filter(d=>(H.get(d.id)?.[k].length??0)>0).length,D=k=>{let d=H.get(k);return d===void 0?"":[d.reviewedBy.length>0?`Reviewed-by: ${d.reviewedBy.join(", ")}`:"",d.ackedBy.length>0?`Acked-by: ${d.ackedBy.join(", ")}`:"",d.testedBy.length>0?`Tested-by: ${d.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,z.jsxs)(z.Fragment,{children:[n.length>1&&(0,z.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,z.jsxs)(Ke,{children:[(0,z.jsx)(F,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,z.jsx)("small",{children:n.length})]}),(0,z.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,x+1)," / ",n.length,(0,z.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([k,d])=>{let R=n[x+Number(k)];return(0,z.jsx)("button",{disabled:!R,onClick:()=>i(R),children:d},k)})]}),(0,z.jsx)("div",{className:"kp-series-review",role:"status",children:o?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",Q("reviewedBy"),"/",_.length]}),(0,z.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",Q("ackedBy"),"/",_.length]}),(0,z.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",Q("testedBy"),"/",_.length]}),o.missing>0&&(0,z.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{M()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${o.missing}\uFF09`,`Load missing (${o.missing})`)}),g&&(0,z.jsx)("span",{role:"alert",children:g})]}):h?(0,z.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):g?(0,z.jsx)("span",{role:"alert",children:g}):null}),n.map((k,d)=>(0,z.jsx)(xt,{open:r||n.length<=5||d===0||Math.abs(d-Math.max(x,1))<=1,children:(0,z.jsxs)("button",{disabled:k.id===t.id,onClick:()=>i(k),children:[(0,z.jsx)("code",{children:k.isCover?"00":String(k.patchIndex??"\u2013").padStart(2,"0")}),(0,z.jsx)("span",{children:k.baseSubject}),H.get(k.id)&&(0,z.jsxs)("span",{className:"kp-review-tags",title:D(k.id),children:[(H.get(k.id)?.reviewedBy.length??0)>0&&(0,z.jsxs)("span",{"data-kind":"reviewed",children:["R",H.get(k.id).reviewedBy.length]}),(H.get(k.id)?.ackedBy.length??0)>0&&(0,z.jsxs)("span",{"data-kind":"acked",children:["A",H.get(k.id).ackedBy.length]}),(H.get(k.id)?.testedBy.length??0)>0&&(0,z.jsxs)("span",{"data-kind":"tested",children:["T",H.get(k.id).testedBy.length]})]}),(0,z.jsx)(F,{name:"right",size:12})]})},k.id)),n.length>5&&(0,z.jsx)(Zt,{expanded:r,onClick:()=>l(!r),children:r?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),(0,z.jsx)(sa,{mail:t,t:e}),S.length>0&&(0,z.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,z.jsxs)(Ke,{children:[(0,z.jsx)(F,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,z.jsxs)("small",{children:[S.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),S.map((k,d)=>(0,z.jsx)(xt,{open:s||d<5,children:(0,z.jsxs)("button",{onClick:()=>a(k.path),children:[(0,z.jsx)("span",{className:"kp-path",children:k.path}),(0,z.jsxs)("small",{className:"kp-plus",children:["+",k.additions]}),(0,z.jsxs)("small",{className:"kp-minus",children:["\u2212",k.deletions]}),(0,z.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,z.jsx)("i",{style:{width:100*k.additions/I+"%"}}),(0,z.jsx)("b",{style:{width:100*k.deletions/I+"%"}})]})]})},k.path)),S.length>5&&(0,z.jsx)(Zt,{expanded:s,onClick:()=>u(!s),children:s?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}function sa({mail:t,t:n}){let[i,a]=(0,rt.useState)(""),e=t.patch?.trailers??{},r=e["Base-commit"]??e["base-commit"]??[],l=e["Prerequisite-patch-id"]??e["prerequisite-patch-id"]??[],s=e["Change-Id"]??e["change-id"]??[],u=e.Fixes??[],o=e.Link??[];if(r.length+l.length+s.length+u.length+o.length===0)return null;async function m(p,g){await tt(g)&&(a(p),window.setTimeout(()=>a(x=>x===p?"":x),1500))}let h=(p,g,b,x=!0)=>(0,z.jsxs)("div",{className:"kp-meta-row",children:[(0,z.jsx)("dt",{children:p}),(0,z.jsx)("dd",{className:x?"kp-meta-mono":void 0,children:b??g}),x&&(0,z.jsx)("button",{type:"button",className:"kp-btn kp-copy-inline",onClick:()=>{m(p+g,g)},children:i===p+g?n("\u5DF2\u590D\u5236","Copied"):n("\u590D\u5236","Copy")})]},p+g);return(0,z.jsxs)("details",{open:!0,className:"kp-attachment kp-patch-meta",children:[(0,z.jsxs)(Ke,{children:[(0,z.jsx)(F,{name:"patch"}),n("\u63D0\u4EA4\u57FA\u7EBF\u4E0E\u4F9D\u8D56","Base and dependencies")]}),(0,z.jsxs)("dl",{className:"kp-meta-list",children:[r.map(p=>h(n("\u57FA\u7EBF\u63D0\u4EA4","Base commit"),p,p.slice(0,16))),l.map((p,g)=>h(n("\u4F9D\u8D56\u8865\u4E01 ","Prerequisite ")+(g+1),p,p.length>20?p.slice(0,20)+"\u2026":p)),s.map(p=>h(n("\u53D8\u66F4\u6807\u8BC6","Change-Id"),p)),u.map((p,g)=>h(n("\u4FEE\u590D\u63D0\u4EA4","Fixes")+(u.length>1?" "+(g+1):""),p,p.slice(0,24))),o.map((p,g)=>(0,z.jsxs)("div",{className:"kp-meta-row",children:[(0,z.jsx)("dt",{children:n("\u94FE\u63A5","Link")}),(0,z.jsx)("dd",{children:(0,z.jsx)("a",{href:p,target:"_blank",rel:"noopener noreferrer",children:p})})]},"link"+g))]})]})}var Oe=require("react");var an=class{diff(n,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let r=this.castInput(n,a),l=this.castInput(i,a),s=this.removeEmpty(this.tokenize(r,a)),u=this.removeEmpty(this.tokenize(l,a));return this.diffWithOptionsObj(s,u,a,e)}diffWithOptionsObj(n,i,a,e){var r;let l=M=>{if(M=this.postProcess(M,a),e){setTimeout(function(){e(M)},0);return}else return M},s=i.length,u=n.length,o=1,m=s+u;a.maxEditLength!=null&&(m=Math.min(m,a.maxEditLength));let h=(r=a.timeout)!==null&&r!==void 0?r:1/0,p=Date.now()+h,g=[{oldPos:-1,lastComponent:void 0}],b=this.extractCommon(g[0],i,n,0,a);if(g[0].oldPos+1>=u&&b+1>=s)return l(this.buildValues(g[0].lastComponent,i,n));let x=-1/0,S=1/0,I=()=>{for(let M=Math.max(x,-o);M<=Math.min(S,o);M+=2){let H,ee=g[M-1],_=g[M+1];ee&&(g[M-1]=void 0);let Q=!1;if(_){let k=_.oldPos-M;Q=_&&0<=k&&k<s}let D=ee&&ee.oldPos+1<u;if(!Q&&!D){g[M]=void 0;continue}if(!D||Q&&ee.oldPos<_.oldPos?H=this.addToPath(_,!0,!1,0,a):H=this.addToPath(ee,!1,!0,1,a),b=this.extractCommon(H,i,n,M,a),H.oldPos+1>=u&&b+1>=s)return l(this.buildValues(H.lastComponent,i,n))||!0;g[M]=H,H.oldPos+1>=u&&(S=Math.min(S,M-1)),b+1>=s&&(x=Math.max(x,M+1))}o++};if(e)(function M(){setTimeout(function(){if(o>m||Date.now()>p)return e(void 0);I()||M()},0)})();else for(;o<=m&&Date.now()<=p;){let M=I();if(M)return M}}addToPath(n,i,a,e,r){let l=n.lastComponent;return l&&!r.oneChangePerToken&&l.added===i&&l.removed===a?{oldPos:n.oldPos+e,lastComponent:{count:l.count+1,added:i,removed:a,previousComponent:l.previousComponent}}:{oldPos:n.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:l}}}extractCommon(n,i,a,e,r){let l=i.length,s=a.length,u=n.oldPos,o=u-e,m=0;for(;o+1<l&&u+1<s&&this.equals(a[u+1],i[o+1],r);)o++,u++,m++,r.oneChangePerToken&&(n.lastComponent={count:1,previousComponent:n.lastComponent,added:!1,removed:!1});return m&&!r.oneChangePerToken&&(n.lastComponent={count:m,previousComponent:n.lastComponent,added:!1,removed:!1}),n.oldPos=u,o}equals(n,i,a){return a.comparator?a.comparator(n,i):n===i||!!a.ignoreCase&&n.toLowerCase()===i.toLowerCase()}removeEmpty(n){let i=[];for(let a=0;a<n.length;a++)n[a]&&i.push(n[a]);return i}castInput(n,i){return n}tokenize(n,i){return Array.from(n)}join(n){return n.join("")}postProcess(n,i){return n}get useLongestToken(){return!1}buildValues(n,i,a){let e=[],r;for(;n;)e.push(n),r=n.previousComponent,delete n.previousComponent,n=r;e.reverse();let l=e.length,s=0,u=0,o=0;for(;s<l;s++){let m=e[s];if(m.removed)m.value=this.join(a.slice(o,o+m.count)),o+=m.count;else{if(!m.added&&this.useLongestToken){let h=i.slice(u,u+m.count);h=h.map(function(p,g){let b=a[o+g];return b.length>p.length?b:p}),m.value=this.join(h)}else m.value=this.join(i.slice(u,u+m.count));u+=m.count,m.added||(o+=m.count)}}return e}};var Mn=class extends an{constructor(){super(...arguments),this.tokenize=la}equals(n,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!n.includes(`
`))&&(n=n.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(n.endsWith(`
`)&&(n=n.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(n,i,a)}},sr=new Mn;function Nn(t,n,i){return sr.diff(t,n,i)}function la(t,n){n.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let i=[],a=t.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let r=a[e];e%2&&!n.newlineIsToken?i[i.length-1]+=r:i.push(r)}return i}function Tn(t){let n=t.split(`
`);return n.length>0&&n[n.length-1]===""&&n.pop(),n}function lr(t){let n=[],i=1,a=1,e=[],r=[],l=()=>{let s=Math.max(e.length,r.length);for(let u=0;u<s;u+=1){let o={};e[u]&&(o.left=e[u]),r[u]&&(o.right=r[u]),n.push(o)}e=[],r=[]};for(let s of t)if(s.removed)for(let u of Tn(s.value))e.push({no:i++,text:u});else if(s.added)for(let u of Tn(s.value))r.push({no:a++,text:u});else{l();for(let u of Tn(s.value))n.push({left:{no:i++,text:u},right:{no:a++,text:u}})}return l(),n}function pr(t){let n=0,i=0;for(let a of t)a.right&&(!a.left||a.left.text!==a.right.text)&&(n+=1),a.left&&(!a.right||a.left.text!==a.right.text)&&(i+=1);return{added:n,removed:i}}function mn(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var j=require("react/jsx-runtime");async function dr(t,n,i){let a=await lt({id:t,fetch:!0},n);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,r=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),l=r(a.seriesParts||[]);(e>1||a.summary.isCover)&&l.size<e&&(await ue("thread.load",{id:t,fetchRemote:!0},n),a=await lt({id:t,fetch:!1},n),l=r(a.seriesParts||[]));let s=e===1&&!a.summary.isCover?[t]:Array.from({length:e},(m,h)=>l.get(h+1)?.id),u=s.flatMap((m,h)=>m?[]:[h+1]);if(u.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+u.join(", "));let o=new Map;for(let m of s){let h=m===t?a.mail:(await lt({id:m,fetch:!0},n)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let p of h.patch.files){if(p.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+p.path);let g=[...p.headerLines,...p.hunks.flatMap(b=>["@@ -"+b.oldStart+","+b.oldLines+" +"+b.newStart+","+b.newLines+" @@ "+b.header,...b.lines.map(x=>x.type+x.text)])];o.set(p.path,(o.get(p.path)||"")+g.join(`
`)+`
`)}}return o}function Rn({line:t,sign:n,side:i}){return(0,j.jsxs)("div",{className:"kp-rev-line","data-side":t?i:"empty",children:[(0,j.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,j.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?n:""}),(0,j.jsx)("code",{children:t?.text??""})]})}function cr({row:t}){let n=mn(t),i=t.left&&t.right&&!n?"old":"both",a=t.left&&t.right&&!n?"new":"both";return(0,j.jsxs)("div",{className:"kp-rev-row",children:[(0,j.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?i:"empty",children:[t.left&&(0,j.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,j.jsx)("code",{children:t.left?.text??""})]}),(0,j.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?a:"empty",children:[t.right&&(0,j.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,j.jsx)("code",{children:t.right?.text??""})]})]})}function ur({row:t}){if(mn(t))return(0,j.jsx)(Rn,{line:t.left,sign:" ",side:"both"});let i=[];return t.left&&i.push((0,j.jsx)(Rn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&i.push((0,j.jsx)(Rn,{line:t.right,sign:"+",side:"new"},"new")),(0,j.jsx)(j.Fragment,{children:i})}function fr({compareFrom:t,mail:n,items:i,t:a,select:e,original:r}){let l=i.filter(C=>C.id!==n.id&&C.version!==n.patchVersion).sort((C,E)=>(E.version??0)-(C.version??0)),[s,u]=(0,Oe.useState)(t||l[0]?.id||""),[o,m]=(0,Oe.useState)(),[h,p]=(0,Oe.useState)(!1),[g,b]=(0,Oe.useState)(""),[x,S]=(0,Oe.useState)(""),[I,M]=(0,Oe.useState)("changes"),[H,ee]=(0,Oe.useState)(()=>Qe("rev-layout","unified")==="split"?"split":"unified"),_=(0,Oe.useRef)();(0,Oe.useEffect)(()=>()=>_.current?.abort(),[]),(0,Oe.useEffect)(()=>{t&&l.some(C=>C.id===t)&&Q()},[t]);async function Q(){let C=new AbortController;_.current=C,p(!0),m(void 0),b("");try{let E=await dr(s,C.signal,a),re=await dr(n.id,C.signal,a);C.signal.aborted||(m([E,re]),S([...new Set([...E.keys(),...re.keys()])].find(B=>E.get(B)!==re.get(B))||""))}catch(E){C.signal.aborted||b(ge(E,a))}finally{C.signal.aborted||p(!1)}}let D=(0,Oe.useMemo)(()=>o&&x?Nn(o[0].get(x)||"",o[1].get(x)||"",{timeout:350}):void 0,[o,x]),k=(0,Oe.useMemo)(()=>D?lr(D):void 0,[D]),d=(0,Oe.useMemo)(()=>pr(k??[]),[k]),R=(0,Oe.useMemo)(()=>{if(!k)return[];let C=[];for(let E of k){let re=mn(E),B=C.at(-1);B&&B.same===re?B.rows.push(E):C.push({same:re,rows:[E]})}return C},[k]),y=(0,Oe.useMemo)(()=>o?[...new Set([...o[0].keys(),...o[1].keys()])].filter(C=>o[0].get(C)!==o[1].get(C)):[],[o]),U=Pt(n).filter(C=>C.kind==="changelog"),G=C=>o?o[0].has(C)?o[1].has(C)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,j.jsxs)("section",{className:"kp-document",children:[(0,j.jsx)("div",{className:"kp-section-head",children:(0,j.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),U.length>0?(0,j.jsxs)("div",{className:"kp-rev-note",children:[(0,j.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),U.map((C,E)=>(0,j.jsx)("pre",{children:C.text},E)),(0,j.jsx)("button",{onClick:r,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,j.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,j.jsx)("div",{className:"kp-related",children:i.map(C=>(0,j.jsxs)("button",{disabled:C.id===n.id,"aria-current":C.id===n.id,onClick:()=>e(C.id,C.subject),children:[(0,j.jsxs)("code",{children:["v",C.version??"?"]}),(0,j.jsx)("span",{children:C.subject}),C.id===n.id&&(0,j.jsx)("small",{children:a("\u5F53\u524D","Current")})]},C.id))}),l.length?(0,j.jsxs)("div",{className:"kp-rev-compare",children:[(0,j.jsxs)("div",{className:"kp-tools",children:[(0,j.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:s,onChange:C=>{m(void 0),b(""),u(C.target.value)},children:l.map(C=>(0,j.jsxs)("option",{value:C.id,children:["v",C.version," \u2192 v",n.patchVersion??"?"]},C.id))}),(0,j.jsx)("button",{className:"kp-primary",disabled:h,onClick:Q,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),o&&x&&(0,j.jsxs)("div",{className:"kp-rev-summary",children:[(0,j.jsxs)("span",{children:[(0,j.jsx)("b",{children:y.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,j.jsxs)("span",{className:"kp-plus",children:["+",d.added]}),(0,j.jsxs)("span",{className:"kp-minus",children:["-",d.removed]}),(0,j.jsx)("span",{className:"kp-flex"}),(0,j.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,j.jsx)("button",{type:"button","aria-pressed":H==="unified","data-tooltip":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{ee("unified"),Ee("rev-layout","unified")},children:(0,j.jsx)(F,{name:"unified",size:14})}),(0,j.jsx)("button",{type:"button","aria-pressed":H==="split","data-tooltip":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{ee("split"),Ee("rev-layout","split")},children:(0,j.jsx)(F,{name:"split",size:14})})]}),(0,j.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,j.jsx)("button",{type:"button","aria-pressed":I==="changes",onClick:()=>M("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,j.jsx)("button",{type:"button","aria-pressed":I==="full",onClick:()=>M("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,j.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),g&&(0,j.jsx)("p",{role:"alert",className:"kp-notice",children:g}),o&&(x?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)("div",{className:"kp-rev-files",children:[(0,j.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",y.length]}),y.map(C=>{let E=G(C);return(0,j.jsxs)("button",{type:"button","aria-pressed":x===C,onClick:()=>S(C),children:[C,E&&(0,j.jsx)("small",{children:E})]},C)})]}),k?(0,j.jsx)("div",{className:"kp-rev-table-scroll",children:(0,j.jsxs)("div",{className:"kp-rev-table","data-layout":H,children:[H==="split"&&(0,j.jsxs)("div",{className:"kp-rev-head",children:[(0,j.jsx)("span",{children:a("\u4FEE\u6539\u524D","Before")}),(0,j.jsx)("span",{children:a("\u4FEE\u6539\u540E","After")})]}),R.map((C,E)=>I==="changes"&&C.same&&C.rows.length>5?(0,j.jsxs)("details",{className:"kp-rev-skip",children:[(0,j.jsx)("summary",{children:a(`\u5C55\u5F00 ${C.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${C.rows.length} unchanged lines`)}),C.rows.map((B,q)=>(0,j.jsx)("div",{children:H==="split"?(0,j.jsx)(cr,{row:B}):(0,j.jsx)(ur,{row:B})},q))]},E):(0,j.jsx)("div",{children:C.rows.map((B,q)=>(0,j.jsx)("div",{children:H==="split"?(0,j.jsx)(cr,{row:B}):(0,j.jsx)(ur,{row:B})},q))},E))]})}):(0,j.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,j.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Je=require("react");function Pn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*hn(t,n,{language:i,budget:a,t:e},r){let l=Pn(a),s=!1;for(let u=0;u<t.length&&!r.aborted;){let o=[],m=0;for(let x=u;x<t.length;x++){let S="[[P"+(o.length+1)+`]]
`+t[x];if(o.length&&(s||m+S.length+2>l))break;o.push(S),m+=S.length+2}let h="",p="";if(await Bt({mailId:n,action:"translate",scope:"selection",language:i,selectionText:o.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:x=>{h+=x},onError:x=>{p=x.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},r),r.aborted)return;if(p)throw Error(p);let g=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],b=g.map(x=>x[2].trim());if(g.length!==o.length||g.some((x,S)=>Number(x[1])!==S+1)||b.some(x=>!x)){if(o.length>1){s=!0;continue}let x=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!x)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));b=[x]}yield{offset:u,values:b},u+=b.length}}var Dt=require("react");function mr(t){return t.split(`
`).some(n=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(n))}function hr(t,n){let i=[],a,e,r=[];function l(){let s=r;if(r=[],!s.length||!s.some(o=>/[\w]{3}/.test(o)&&(/^[+-]/.test(o)||/[();{}]|->/.test(o))))return;let u;for(let o of n)if(!(a&&a!==o.path&&a!==o.oldPath&&a!==o.newPath)){for(let m of o.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+s.length<=m.lines.length;h++){if(!s.every((b,x)=>{let S=m.lines[h+x];return b===S.type+S.text||!/^[+-]/.test(b)&&b===S.text}))continue;if(u)return;let p=m.lines[h+Math.max(0,s.findIndex(b=>/^[+-]/.test(b)))],g=p.type==="-"?p.oldNo:p.newNo;g!==void 0&&(u={path:o.path,line:g,side:p.type==="-"?"old":"new"})}}u&&i.push(u)}for(let s of t.split(`
`)){let u=/^> ?(.*)$/.exec(s)?.[1];if(u===void 0||u.startsWith(">")||!u.trim()){l();continue}let o=/^diff --git a\/.+ b\/(.+)$/.exec(u),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(u);o||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(u)?(l(),o&&(a=o[1],e=void 0),m&&(e=Number(m[1])),u.startsWith("+++ b/")&&(a=u.slice(6))):/^[ +\-\t]|[();{}]|->/.test(u)?r.push(u):l()}return l(),i}function gr(t,n){let i=(0,Dt.useMemo)(()=>{let l=[];for(let[s,u]of Pt(t).entries())if(u.kind==="quote")for(let o of u.text.split(`
`)){let m=o.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,p=l.at(-1),g="> "+o.slice(m.length);p?.index===s&&p.depth===h?p.lines.push(g):l.push({index:s,depth:h,lines:[g]})}return l.map(({index:s,depth:u,lines:o})=>({index:s,depth:u,text:o.join(`
`)})).filter(s=>mr(s.text))},[t]),a=(0,Dt.useRef)(new Map),[e,r]=(0,Dt.useState)();return(0,Dt.useEffect)(()=>{if(!n||!i.length||e?.source===t)return;let l=new AbortController;async function s(){let u=[],o=new Set([t.id.toLowerCase()]),m=t,h=Math.max(...i.map(p=>p.depth));for(let p=1;p<=h;p++){let g=m.inReplyTo||m.references?.at(-1);if(!g||o.has(g.toLowerCase()))break;let b=g.toLowerCase();o.add(b);let x=a.current.get(b)??(await lt({id:g,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!x||x.id.toLowerCase()!==b)break;if(a.current.set(b,x),x.isPatch&&!x.patch.truncated)for(let S of i.filter(I=>I.depth===p))for(let I of hr(S.text,x.patch.files))u.push({index:S.index,location:I,mail:x});m=x}l.signal.aborted||r({source:t,matches:u})}return s().catch(()=>{}),()=>l.abort()},[t,i,n,e]),e?.source===t?e.matches:pa}var pa=[];var He=require("react/jsx-runtime");function da(t,n,i){n.replaceChildren(...Array.from(t.childNodes,r=>r.cloneNode(!0)));let a=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let r=a.currentNode,l=r.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||r.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let s=0;s<l.length;){let u=Math.min(s+i-24,l.length);if(u<l.length){let o=l.lastIndexOf(" ",u);o>s+i/3&&(u=o+1)}l.slice(s,u).trim()&&e.push({node:r,original:l,start:s,end:u}),s=u}}return{passages:e,cursor:0}}function kr({mail:t,language:n,budget:i,visible:a,images:e,t:r,inspect:l},s){let u=(0,Je.useRef)(null),o=(0,Je.useRef)(null),m=(0,Je.useRef)(),[h,p]=(0,Je.useState)(0),[g,b]=(0,Je.useState)(""),[x,S]=(0,Je.useState)(0),I=Pn(i);(0,Je.useLayoutEffect)(()=>{m.current=void 0,p(0),b("")},[t,n,e,I]),(0,Je.useLayoutEffect)(()=>{if(s&&!m.current&&u.current&&o.current&&(m.current=da(u.current,o.current,I),p(m.current.passages.length)),!m.current)return;let Q=(s?u:o).current?.querySelectorAll("details"),D=(s?o:u).current?.querySelectorAll("details");Q?.forEach((k,d)=>{D?.[d]&&(D[d].open=k.open)})},[t,e,n,I,s]),(0,Je.useEffect)(()=>{if(!s||!a||!m.current)return;let Q=m.current,D=new AbortController;async function k(){let d=Q.passages.slice(Q.cursor).map(R=>R.original.slice(R.start,R.end));for await(let{values:R}of hn(d,t.id,{language:n,budget:i,t:r},D.signal)){if(D.signal.aborted)return;let y=new Set;R.forEach((U,G)=>{let C=Q.passages[Q.cursor+G],E=C.original.slice(C.start,C.end);C.translation=E.replace(/^(\s*)[\s\S]*?(\s*)$/,(re,B,q)=>B+U+q),y.add(C.node)});for(let U of y){let G=Q.passages.filter(B=>B.node===U),C=0,E="",re=G[0].original;for(let B of G)E+=re.slice(C,B.start)+(B.translation??re.slice(B.start,B.end)),C=B.end;U.data=E+re.slice(C)}Q.cursor+=R.length,p(Q.passages.length-Q.cursor)}}return k().catch(d=>{D.signal.aborted||b(ge(d,r))}),()=>D.abort()},[s,a,t,e,n,i,x,r]);let M=gr(t,a);(0,Je.useLayoutEffect)(()=>{if(!(!s||!o.current||!u.current))for(let Q of o.current.querySelectorAll(".kp-review-slot")){let D=u.current.querySelector(`[data-slot="${Q.dataset.slot}"]`);D&&Q.replaceChildren(...Array.from(D.childNodes,k=>k.cloneNode(!0)))}},[M,s,t,e,n,I]);function H(Q){let D=Q.target.closest("button[data-review-index]"),k=D&&M[Number(D.dataset.reviewIndex)];D&&k&&l({mail:k.mail,location:k.location,origin:D})}let ee=s&&!g&&h>0;return{content:(0,He.jsxs)(He.Fragment,{children:[s&&g&&(0,He.jsxs)("div",{className:"kp-notice",role:"alert",children:[g,(0,He.jsx)("button",{onClick:()=>{b(""),S(Q=>Q+1)},children:r("\u91CD\u8BD5","Retry")})]}),(0,He.jsx)("div",{ref:u,hidden:s,onClick:H,children:(0,He.jsx)(ir,{mail:t,images:e,t:r,matches:M})}),(0,He.jsx)("div",{ref:o,hidden:!s,onClick:H})]}),running:ee,readText:()=>(s?o:u).current?.innerText||""}}function br(t){let{content:n,running:i}=kr(t,t.translated);return(0,He.jsxs)(He.Fragment,{children:[i&&(0,He.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),n]})}function vr(t){let{mail:n,t:i,notify:a}=t,[e,r]=(0,Je.useState)(!1),{content:l,running:s,readText:u}=kr(t,e);return(0,He.jsxs)("article",{className:"kp-letter-card",children:[(0,He.jsxs)("header",{className:"kp-section-head",children:[(0,He.jsx)("h3",{children:n.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):n.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,He.jsx)("span",{className:"kp-flex"}),s&&(0,He.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,He.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>r(!e),children:[(0,He.jsx)(F,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,He.jsx)(xe,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await tt(u())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Ge=require("react");var me=require("react/jsx-runtime");function ca({id:t,...n}){let{t:i}=n,[a,e]=(0,Ge.useState)(),[r,l]=(0,Ge.useState)(""),[s,u]=(0,Ge.useState)(0);return(0,Ge.useEffect)(()=>{let o=new AbortController;return l(""),lt({id:t,fetch:!0},o.signal).then(m=>{o.signal.aborted||(e(m),l(m.error||""))}).catch(m=>{o.signal.aborted||l(ge(m,i))}),()=>o.abort()},[t,s]),a?.mail?(0,me.jsx)(br,{mail:a.mail,images:!1,...n}):r?(0,me.jsxs)("p",{role:"alert",children:[r,(0,me.jsx)("button",{onClick:()=>u(o=>o+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,me.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function xr({thread:t,id:n,locale:i,language:a,budget:e,visible:r,inspect:l,t:s,busy:u,error:o,load:m,open:h}){let[p,g]=(0,Ge.useState)(!1),[b,x]=(0,Ge.useState)(()=>new Map),[S,I]=(0,Ge.useState)(""),[M,H]=(0,Ge.useState)(new Set),[ee,_]=(0,Ge.useState)(),Q=(0,Ge.useRef)(new Map),D=(0,Ge.useMemo)(()=>{let d=t?.flat??[],R=new Map(d.map(G=>[G.id,G])),y=new Map,U=new Set;return d.map(G=>{let C=G.parentId?R.get(G.parentId):void 0;C&&(M.has(C.id)||U.has(C.id))&&U.add(G.id);let E=C?(y.get(C.id)??0)+1:0;return y.set(G.id,E),{node:G,parent:C,level:E,visible:!U.has(G.id)}})},[t,M]),k=(0,Ge.useMemo)(()=>{let d=D.filter(({node:R,visible:y})=>y&&R.id!==ee).map(({node:R})=>R.excerpt||R.summary.baseSubject).filter(R=>R&&!b.has(R));return[...new Set(d)]},[D,ee,b]);return(0,Ge.useEffect)(()=>{if(!r||!p||S||!k.length)return;let d=new AbortController;async function R(){for await(let{values:y}of hn(k,n,{language:a,budget:e,t:s},d.signal)){if(d.signal.aborted)return;x(U=>{let G=new Map(U);return y.forEach((C,E)=>G.set(k[E],C)),G});return}}return R().catch(y=>{d.signal.aborted||I(ge(y,s))}),()=>d.abort()},[r,p,k,n,a,e,s,S]),(0,me.jsxs)("section",{className:"kp-discussion",children:[(0,me.jsxs)("header",{className:"kp-section-head",children:[(0,me.jsxs)("h3",{children:[s("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,me.jsx)("small",{children:s("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,me.jsx)("span",{className:"kp-flex"}),p&&k.length>0&&!S&&(0,me.jsx)("small",{role:"status",children:s("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,me.jsxs)("button",{className:"kp-btn","aria-pressed":p,disabled:!D.length,onClick:()=>{I(""),g(!p)},children:[(0,me.jsx)(F,{name:"translate",size:14}),p?s("\u663E\u793A\u539F\u6587","Show original"):s("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,me.jsxs)("button",{className:"kp-btn",onClick:m,disabled:u,children:[(0,me.jsx)(F,{name:"download",size:13}),u?s("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):s("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),p&&S&&(0,me.jsxs)("p",{className:"kp-notice",role:"alert",children:[S," ",(0,me.jsx)("button",{onClick:()=>I(""),children:s("\u91CD\u8BD5","Retry")})]}),o&&(0,me.jsx)("p",{className:"kp-notice",role:"alert",children:o}),!D.length&&(0,me.jsx)("p",{className:"kp-muted",children:s("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),D.map(({node:d,parent:R,level:y,visible:U})=>{let G=d.excerpt||d.summary.baseSubject,C=ee===d.id,E=R&&(R.summary.fromName||R.summary.fromEmail),re=d.summary.fromName||d.summary.fromEmail;return(0,me.jsx)(xt,{open:U,children:(0,me.jsxs)("article",{ref:B=>{B?Q.current.set(d.id,B):Q.current.delete(d.id)},tabIndex:-1,className:"kp-thread-card","data-current":d.id===n,style:{marginInlineStart:Math.min(y,4)*10},children:[(0,me.jsxs)("header",{children:[(0,me.jsx)("strong",{children:re}),(0,me.jsx)("time",{children:Lt(d.summary.date,i)}),(0,me.jsx)("span",{className:"kp-flex"}),d.children.length>0&&(0,me.jsx)(xe,{icon:"right",expanded:!M.has(d.id),count:d.children.length,label:M.has(d.id)?s("\u5C55\u5F00\u56DE\u590D","Show replies"):s("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>H(B=>{let q=new Set(B);return q.has(d.id)?q.delete(d.id):q.add(d.id),q})}),(0,me.jsx)(xe,{icon:"envelope",label:s("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(d.id)})]}),(0,me.jsxs)("div",{className:"kp-reply-actions",children:[R&&(0,me.jsxs)("button",{className:"kp-parent",title:s("\u56DE\u590D ","Reply to ")+E,onClick:()=>{let B=Q.current.get(R.id);B?.focus({preventScroll:!0}),B?.scrollIntoView({block:"nearest"})},children:[(0,me.jsx)(F,{name:"reply",size:12}),(0,me.jsxs)("span",{children:[s("\u56DE\u590D ","Reply to "),E]})]}),(0,me.jsx)(Zt,{expanded:C,onClick:()=>_(C?void 0:d.id),children:C?s("\u6536\u8D77\u6B63\u6587","Collapse message"):s("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!C&&G&&(0,me.jsx)("button",{className:"kp-reply-preview",onClick:B=>{B.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),_(d.id)},children:p&&b.get(G)||G}),(0,me.jsx)(xt,{open:C,children:(0,me.jsx)(ca,{inspect:l,id:d.id,t:s,language:a,budget:e,translated:p,visible:r&&U&&C})})]})},d.id)})]})}var bt=require("react");var ut=require("react");var Xe=require("react/jsx-runtime");function yr({choices:t,current:n,busy:i,showSuggestions:a=!0,t:e,send:r}){let[l,s]=(0,ut.useState)(""),[u,o]=(0,ut.useState)(!1),[m,h]=(0,ut.useState)(-1),p=JSON.stringify([n.scope,n.filePath]),[g,b]=(0,ut.useState)(),x=g?.context===p?g.task:n,S=(0,ut.useRef)(null),I=(0,ut.useRef)(null),M=(0,ut.useId)(),H=l.toLowerCase().trim(),ee=[...t].sort((y,U)=>+(U.scope===n.scope)-+(y.scope===n.scope)),_=a?ee.filter(y=>y.label.toLowerCase().includes(H)):[],Q=a?ee.slice(0,3):[],D=a&&u&&_.length>0,k=D&&m>=0&&m<_.length?m:-1;function d(y){b({task:y,context:p}),s(y.label),h(-1),S.current?.focus(),o(!1)}function R(){o(!1),h(-1)}return(0,ut.useLayoutEffect)(()=>{if(k<0||!I.current)return;let y=I.current.children[k];y.offsetTop<I.current.scrollTop?I.current.scrollTop=y.offsetTop:y.offsetTop+y.offsetHeight>I.current.scrollTop+I.current.clientHeight&&(I.current.scrollTop=y.offsetTop+y.offsetHeight-I.current.clientHeight)},[k]),(0,Xe.jsxs)(Xe.Fragment,{children:[(0,Xe.jsxs)("p",{className:"kp-question-scope",children:[e("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,Xe.jsx)("strong",{children:x.filePath||x.source})]}),Q.length>0&&(0,Xe.jsxs)("div",{className:"kp-quick-asks","aria-label":e("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,Xe.jsx)("span",{children:e("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),Q.map((y,U)=>(0,Xe.jsx)("button",{type:"button",disabled:i,onClick:()=>d(y),children:y.label},y.scope+"-"+y.label+"-"+U))]}),(0,Xe.jsxs)("form",{className:"kp-question",onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||R()},onSubmit:y=>{y.preventDefault();let U=l.trim();!U||i||(R(),r(x,U),s(""),b(void 0))},children:[D&&(0,Xe.jsx)("div",{id:M,ref:I,role:"listbox","aria-label":e("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:_.map((y,U)=>(0,Xe.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:M+"-"+U,"aria-selected":k===U,onMouseDown:G=>G.preventDefault(),onClick:()=>d(y),children:y.label},y.scope+"-"+y.label+"-"+U))}),(0,Xe.jsx)("input",{ref:S,role:"combobox","aria-label":e("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":D,"aria-controls":D?M:void 0,"aria-activedescendant":k>=0?M+"-"+k:void 0,autoComplete:"off",value:l,maxLength:900,placeholder:e("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>o(!0),onClick:()=>o(!0),onChange:y=>{s(y.target.value),y.target.value.trim()||b(void 0),o(!0),h(-1)},onKeyDown:y=>{if(y.nativeEvent.isComposing){y.key==="Enter"&&y.preventDefault();return}y.key==="Escape"&&u?(y.preventDefault(),y.stopPropagation(),R()):(y.key==="ArrowDown"||y.key==="ArrowUp")&&_.length?(y.preventDefault(),o(!0),h(k<0?y.key==="ArrowDown"?0:_.length-1:(k+(y.key==="ArrowDown"?1:-1)+_.length)%_.length)):y.key==="Enter"&&k>=0&&(y.preventDefault(),d(_[k]))}}),(0,Xe.jsx)(xe,{icon:"send",type:"submit",label:e("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!l.trim()})]})]})}var he=require("react/jsx-runtime");function wr({id:t,initial:n,timeline:i,choices:a,current:e,evidence:r,showSuggestions:l=!0,viewSource:s,language:u,t:o,close:m,notify:h}){let[p,g]=(0,bt.useState)(!1),[b,x]=(0,bt.useState)([]),S=(0,bt.useRef)(),I=(0,bt.useRef)(null),M=(0,bt.useRef)(!0),H=b.at(-1),ee=H?.answer.length??0,_=b.length>0,Q=H?.status==="busy";function D(){S.current?.abort(),x(d=>d.map((R,y)=>y===d.length-1&&R.status==="busy"?{...R,status:"stopped"}:R))}function k(d,R,y){S.current?.abort();let U=new AbortController;S.current=U;let C=b.filter(q=>q.status==="done"&&q.task.scope===d.scope&&q.task.filePath===d.filePath).slice(-2).map(q=>JSON.stringify([q.question||q.task.label,q.answer.slice(0,410)])).join(`
`),E=y?{...y.request,force:!0}:{mailId:t,action:R?"custom":d.action,scope:d.scope,filePath:d.filePath,language:u,question:[R,d.citationHint,C&&R?"Earlier exchanges, context only: "+C:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},re={task:d,request:E,sources:y?.sources??(d.scope==="thread"||d.scope==="series"?r:r.filter(q=>q.id===t)),question:R??y?.question,answer:"",model:"",cached:!1,status:"busy"};M.current=!0,x(q=>[...y?q.slice(0,-1):q,re]);function B(q){U.signal.aborted||x(be=>be.map((pe,Fe)=>Fe===be.length-1?q(pe):pe))}Bt(E,{onMeta:q=>{q&&typeof q=="object"&&B(be=>({...be,model:"model"in q?String(q.model):"",cached:"cached"in q&&q.cached===!0}))},onDelta:q=>B(be=>({...be,answer:be.answer+q})),onDone:()=>B(q=>({...q,status:"done"})),onError:q=>B(be=>({...be,status:"failed",error:xn(q.code,q.message||o("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),o)}))},U.signal).catch(q=>B(be=>({...be,status:"failed",error:ge(q,o)})))}return(0,bt.useEffect)(()=>(k(n),()=>S.current?.abort()),[]),(0,bt.useEffect)(()=>{if(!_)return;let d=I.current?.closest(".kp-companion");if(!d)return;let R=()=>{M.current=d.scrollHeight-d.scrollTop-d.clientHeight<80};return d.addEventListener("scroll",R,{passive:!0}),()=>d.removeEventListener("scroll",R)},[_]),(0,bt.useEffect)(()=>{(b.length>1||H?.status==="busy")&&M.current&&I.current?.scrollIntoView({block:"nearest"})},[b.length,ee,H?.status]),(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("header",{className:"kp-section-head",children:[(0,he.jsxs)("h3",{children:[(0,he.jsx)(F,{name:n.action==="translate"?"translate":"idea"}),n.action==="translate"?o("\u90AE\u4EF6\u8BD1\u6587","Translation"):o("AI \u89E3\u8BFB","AI reader")]}),(0,he.jsx)("span",{className:"kp-flex"}),m&&(0,he.jsx)(xe,{icon:"close",label:o("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:m})]}),(0,he.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":o("AI \u5DE5\u5177","AI tools"),children:[(0,he.jsxs)("button",{"aria-pressed":!p,onClick:()=>g(!1),children:[(0,he.jsx)(F,{name:"post",size:13})," ",o("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,he.jsxs)("button",{"aria-pressed":p,onClick:()=>g(!0),children:[(0,he.jsx)(F,{name:"versions",size:13})," ",o("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,he.jsx)("div",{hidden:!p,children:i}),(0,he.jsxs)("div",{hidden:p,children:[b.map((d,R)=>{let y=(0,he.jsxs)(he.Fragment,{children:[(0,he.jsxs)("p",{className:"kp-answer-source",children:[d.task.source," ",d.cached&&o(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),d.answer&&(0,he.jsx)("div",{onClick:G=>{let C=G.target.closest("a");if(!C)return;let E=Ut(C.href);if(!E)return;let re=yt(E.id),B=d.sources.find(q=>yt(q.id)===re)??r.find(q=>yt(q.id)===re);B&&(G.preventDefault(),s(B.id,E.anchor?.kind==="L"?d.task.filePath:void 0,E.anchor?.value))},children:(0,he.jsx)(fn,{text:d.answer,citations:!0,citationTitle:G=>{if(G.anchor?.kind==="P")return o(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${G.anchor.value}`,`Jump to paragraph P${G.anchor.value}`);if(G.anchor?.kind==="L")return o(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${G.anchor.value} \u884C`,`Jump to file line ${G.anchor.value}`);let C=yt(G.id),E=d.sources.find(re=>yt(re.id)===C)??r.find(re=>yt(re.id)===C);return E?o(`\u6253\u5F00\u6765\u6E90\uFF1A${E.title}`,`Open source: ${E.title}`):o("\u6253\u5F00\u6765\u6E90","Open source")}})}),d.status==="busy"&&(0,he.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,he.jsx)("span",{className:"kp-spinner"}),d.answer?o("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):o("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,he.jsx)(xe,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:o("\u505C\u6B62","Stop"),onClick:D})]}),(d.status==="failed"||d.status==="stopped")&&(0,he.jsxs)("p",{className:"kp-notice",role:"status",children:[d.error||o("\u5DF2\u505C\u6B62","Stopped")," ",R===b.length-1&&(0,he.jsx)(xe,{icon:"refresh",label:o("\u91CD\u8BD5","Retry"),onClick:()=>k(d.task,void 0,d)})]}),d.status==="done"&&(0,he.jsxs)("div",{className:"kp-answer-meta",children:[(0,he.jsx)("button",{className:"kp-text",onClick:()=>s(t,d.task.filePath,void 0,d.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:d.task.filePath?o("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):o("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,he.jsx)("small",{children:d.model}),(0,he.jsx)(xe,{icon:"copy",label:o("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>h(await tt(d.answer)?o("\u5DF2\u590D\u5236","Copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),U=d.question||d.task.label;return R===b.length-1?(0,he.jsxs)("article",{ref:I,children:[(0,he.jsx)("h4",{children:U}),y]},R):(0,he.jsxs)("details",{className:"kp-prior",children:[(0,he.jsx)(Ke,{children:U}),y]},R)}),a&&(0,he.jsx)(yr,{choices:a,current:e,busy:!!Q,showSuggestions:l,t:o,send:k})]})]})}var Le=require("react");var O=require("react/jsx-runtime");function ua(t){let n=[],i=[],a=[];function e(){for(let r=0;r<Math.max(i.length,a.length);r++)n.push({left:i[r],right:a[r]});i=[],a=[]}for(let r of t)r.type==="-"?(a.length&&e(),i.push(r)):r.type==="+"?a.push(r):(e(),n.push({left:r,right:r}));return e(),n}function gn(t,n=1e3){let i=Math.max(140,Math.min(360,n-220));return Math.min(i,Math.max(140,t))}function fa(t){let n=0;for(let i of t)n+=i==="	"?4:1;return n}function ma(t){return Math.abs(t-50)<=3.5?50:t}function ha({lines:t,wrap:n,split:i,tableWidth:a,onSplit:e,onEnsureWrap:r,t:l,onCopyLine:s}){let u=(0,Le.useMemo)(()=>ua(t),[t]),o=(0,Le.useRef)(),m=n?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,O.jsxs)("div",{className:"kp-split-wrap","data-wrap":n,children:[(0,O.jsxs)("table",{className:"kp-paired-table","data-wrap":n,style:m,children:[(0,O.jsxs)("colgroup",{children:[(0,O.jsx)("col",{style:n?{width:`${i}%`}:{width:"50%"}}),(0,O.jsx)("col",{style:n?{width:`${100-i}%`}:{width:"50%"}})]}),(0,O.jsx)("thead",{children:(0,O.jsxs)("tr",{children:[(0,O.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,O.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,O.jsx)("tbody",{children:u.map(({left:h,right:p},g)=>(0,O.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":p?.newNo,children:[h,p].map((b,x)=>(0,O.jsx)("td",{"data-change":b?.type,children:(0,O.jsxs)("div",{className:"kp-paired-line",children:[b?(0,O.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>s(b),children:x===0?b.oldNo:b.newNo}):(0,O.jsx)("span",{}),(0,O.jsxs)("code",{children:[b?.type==="-"?"\u2212 ":b?.type==="+"?"+ ":"",b?.text]})]})},x))},g))})]}),(0,O.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${n?i:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),n||r(),h.currentTarget.setPointerCapture(h.pointerId);let p=h.currentTarget.parentElement?.getBoundingClientRect();p&&(o.current={id:h.pointerId,rect:p})},onPointerMove:h=>{let p=o.current;if(!p||p.id!==h.pointerId)return;let g=(h.clientX-p.rect.left)/p.rect.width*100;e(Math.min(80,Math.max(20,ma(g))))},onPointerUp:h=>{o.current?.id===h.pointerId&&(o.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let p=h.shiftKey?8:2,g;if(h.key==="Home")g=20;else if(h.key==="End")g=80;else if(h.key==="ArrowLeft")g=i-p;else if(h.key==="ArrowRight")g=i+p;else return;h.preventDefault(),n||r(),e(Math.min(80,Math.max(20,g)))}})]})}function Dn({mail:t,path:n,selectPath:i,lineJump:a,mode:e,setMode:r,notify:l,t:s}){let u=t.patch.files,o=e==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,Le.useState)(u.length>1&&!a),[p,g]=(0,Le.useState)(()=>Qe("diff-wrap",!1)),[b,x]=(0,Le.useState)(()=>{let T=Number(Qe("diff-split",50));return Number.isFinite(T)?Math.min(80,Math.max(20,T)):50}),S=(0,Le.useRef)(Qe("diff-scroll/"+t.id,{})),I=(0,Le.useRef)(null),M=(0,Le.useRef)(null),[H,ee]=(0,Le.useState)(()=>{let T=Number(Qe("diff-tree-width",220));return gn(Number.isFinite(T)?T:220)}),[_,Q]=(0,Le.useState)(!1),D=(0,Le.useRef)(),k=(0,Le.useMemo)(()=>{let T=new Map;for(let Z of u){let oe=Z.path.lastIndexOf("/"),ne=oe<0?"./":Z.path.slice(0,oe+1),Se=T.get(ne);Se?Se.push(Z):T.set(ne,[Z])}return[...T]},[u]),d=u.find(T=>T.path===n)||u[0],R=(0,Le.useMemo)(()=>{if(!d)return 50;let T=16;for(let Z of d.hunks)for(let oe of Z.lines)T=Math.max(T,fa((oe.type===" "?"+":oe.type)+" "+oe.text));return(T+9)*2},[d]),[y,U]=(0,Le.useState)(700),[G,C]=(0,Le.useState)(0),E=(0,Le.useRef)(null),re=(0,Le.useRef)(!1);(0,Le.useLayoutEffect)(()=>{E.current&&d&&(E.current.scrollLeft=0,E.current.scrollTop=S.current[d.path]||0)},[d?.path]);function B(T){if(!d||T<0||T>=d.hunks.length)return;let Z=d.hunks.slice(0,T+1).reduce((oe,ne)=>oe+ne.lines.length,0);U(oe=>Math.max(oe,Z)),re.current=!0,C(T)}(0,Le.useEffect)(()=>{if(re.current){re.current=!1;let T=E.current?.querySelector('[data-hunk="'+G+'"]');T&&(T.open=!0,T.scrollIntoView({block:"start"}))}},[G,y]),(0,Le.useEffect)(()=>{U(700),C(0)},[d?.path]);let q=T=>{let Z=Math.min(80,Math.max(20,T));x(Z),Ee("diff-split",Z)},be=T=>{let Z=gn(Math.round(T),I.current?.clientWidth??1e3);ee(Z),Ee("diff-tree-width",Z)};if((0,Le.useEffect)(()=>{if(!a||d?.path!==a.path)return;let T=d.hunks.findIndex(oe=>oe.lines.some(ne=>(a.side==="old"?ne.oldNo:ne.newNo)===a.line));if(T<0)return;B(T),I.current&&I.current.clientWidth<=620&&h(!1);let Z=requestAnimationFrame(()=>{let oe=a.side||"new",ne=E.current?.querySelector(`[data-${oe}-line="${a.line}"]`);if(ne){let Se=ne.closest("details");Se&&(Se.open=!0),ne.tabIndex=-1,ne.focus({preventScroll:!0}),(ne.querySelector(`td:nth-child(${oe==="old"?1:2}) .kp-paired-line > span`)||ne).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(Z)},[a,d?.path,e]),!d)return(0,O.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let pe=async T=>{T&&l(await tt(T)?s("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):s("\u590D\u5236\u5931\u8D25","Copy failed"))},Fe=T=>{let Z=T?.newNo??T?.oldNo;Z!==void 0&&pe(`${d.path}:${Z}`)},we=y,ie=d.hunks.reduce((T,Z)=>T+Z.lines.length,0);return(0,O.jsxs)("section",{className:"kp-changes",children:[(0,O.jsxs)("div",{className:"kp-change-toolbar",children:[(0,O.jsxs)("button",{ref:M,"aria-expanded":m,onClick:()=>h(!m),children:[(0,O.jsx)(F,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,O.jsx)("small",{children:u.length})]}),d.hunks.length>1&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("button",{disabled:!G,onClick:()=>B(G-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,O.jsxs)("small",{children:[G+1,"/",d.hunks.length]}),(0,O.jsx)("button",{disabled:G===d.hunks.length-1,onClick:()=>B(G+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,O.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,O.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":p,onClick:()=>{Ee("diff-wrap",!p),g(!p)},children:[(0,O.jsx)(F,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,O.jsx)("button",{"aria-label":o,"data-tooltip":o,onClick:()=>r(e==="split"?"unified":"split"),children:(0,O.jsx)(F,{name:e==="split"?"split":"unified"})}),(0,O.jsx)("button",{"data-tooltip":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{pe(d.path)},children:(0,O.jsx)(F,{name:"copy"})}),(0,O.jsx)("button",{"data-tooltip":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Wt($t(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,O.jsx)(F,{name:"download"})})]}),(0,O.jsxs)("div",{className:"kp-diff-workspace",ref:I,"data-tree-dragging":_||void 0,style:{"--kp-file-tree-width":H+"px"},children:[(0,O.jsx)("nav",{hidden:!m,ref:T=>{T&&(T.inert=!m)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:k.map(([T,Z])=>(0,O.jsxs)("details",{open:!0,children:[(0,O.jsx)(Ke,{children:T}),Z.map(oe=>(0,O.jsxs)("button",{"aria-current":oe.path===d.path,onClick:()=>{i(oe.path),I.current&&I.current.clientWidth<=620&&(h(!1),M.current?.focus({preventScroll:!0}))},children:[(0,O.jsx)(F,{name:"files",size:12}),oe.path.split("/").pop()]},oe.path))]},T))}),(0,O.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":s("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:s("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":H,onPointerDown:T=>{!T.isPrimary||T.button!==0||(T.preventDefault(),T.currentTarget.setPointerCapture(T.pointerId),D.current={id:T.pointerId,startX:T.clientX,startWidth:H,workspaceWidth:I.current?.clientWidth??1e3},Q(!0))},onPointerMove:T=>{let Z=D.current;!Z||Z.id!==T.pointerId||be(gn(Z.startWidth+T.clientX-Z.startX,Z.workspaceWidth))},onPointerUp:T=>{D.current?.id===T.pointerId&&(D.current=void 0,Q(!1))},onLostPointerCapture:()=>{D.current=void 0,Q(!1)},onDoubleClick:()=>be(220),onKeyDown:T=>{let Z=T.shiftKey?32:12,oe=Math.max(140,Math.min(360,(I.current?.clientWidth??1e3)-220)),ne;if(T.key==="Home")ne=140;else if(T.key==="End")ne=oe;else if(T.key==="ArrowLeft")ne=H-Z;else if(T.key==="ArrowRight")ne=H+Z;else return;T.preventDefault(),be(gn(ne,I.current?.clientWidth??1e3))}}),(0,O.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!p,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:E,onScroll:T=>{!T.currentTarget.clientHeight||S.current[d.path]===T.currentTarget.scrollTop||(S.current[d.path]=T.currentTarget.scrollTop,Ee("diff-scroll/"+t.id,S.current))},children:[(0,O.jsxs)("div",{className:"kp-file-meta",children:[(0,O.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[d.status]}),(0,O.jsxs)("code",{children:[d.oldPath!==d.newPath&&d.status==="renamed"?d.oldPath+" \u2192 ":"",d.path]}),(0,O.jsxs)("span",{className:"kp-plus",children:["+",d.additions]}),(0,O.jsxs)("span",{className:"kp-minus",children:["\u2212",d.deletions]})]}),!d.hunks.length&&(0,O.jsx)("p",{children:d.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),d.hunks.map((T,Z)=>{if(we<=0)return null;let oe=T.lines.slice(0,we);return we-=oe.length,(0,O.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":Z,children:[(0,O.jsxs)(Ke,{children:["@@ \u2212",T.oldStart,",",T.oldLines," +",T.newStart,",",T.newLines," @@ ",T.header]}),(0,O.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,O.jsx)(ha,{lines:oe,wrap:p,split:b,tableWidth:R,onSplit:q,onEnsureWrap:()=>{g(!0),Ee("diff-wrap",!0)},t:s,onCopyLine:Fe}):(0,O.jsx)("table",{children:(0,O.jsx)("tbody",{children:oe.map((ne,Se)=>(0,O.jsxs)("tr",{"data-old-line":ne.oldNo,"data-new-line":ne.newNo,children:[(0,O.jsx)("th",{children:ne.oldNo!==void 0&&(0,O.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${d.path}:${ne.oldNo}`)},children:ne.oldNo})}),(0,O.jsx)("th",{children:ne.newNo!==void 0&&(0,O.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${d.path}:${ne.newNo}`)},children:ne.newNo})}),(0,O.jsxs)("td",{"data-change":ne.type,children:[ne.type," ",ne.text]})]},Se))})})})]},d.path+"/"+Z)}),y<ie&&(0,O.jsx)("button",{className:"kp-btn",onClick:()=>U(T=>T+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,O.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}function on(t){let n=t.trim();return n===""||n.length>500||n.startsWith("-")||/[\s<>"'\\\u0000-\u001f\u007f]/.test(n)?!1:n.includes("@")}function In(t){return`'${t.replace(/'/g,"'\\''")}'`}function kn(t,n){return`b4 ${t} ${In(n.trim())}`}function Cr(t,n){return[`b4 am --no-cover -n ver1 ${In(t.trim())}`,`b4 am --no-cover -n ver2 ${In(n.trim())}`,"b4 diff -m ver1.mbx ver2.mbx"].join(`
`)}var Lr=require("react");var Re=require("react/jsx-runtime");function Sr({id:t,parts:n,revisions:i,patchVersion:a,t:e,notify:r,close:l}){let[s,u]=(0,Lr.useState)(),o=n.find(x=>x.isCover),m=n.length>1?o?.id??n[0]?.id??t:t,h=[{key:"mbox",label:"b4 mbox",description:e("\u4E0B\u8F7D\u5B8C\u6574\u8BA8\u8BBA\u4E32 mbox","Download the full thread as mbox"),text:on(t)?kn("mbox",t):"",target:t},{key:"am",label:"b4 am",description:e("\u51C6\u5907\u53EF git am \u7684\u8865\u4E01 mbox","Prepare a patch mbox for git am"),text:on(m)?kn("am",m):"",target:m},{key:"shazam",label:"b4 shazam",description:e("\u83B7\u53D6\u8865\u4E01\u7CFB\u5217\u5E76\u5E94\u7528\u5230\u5F53\u524D Git \u6811","Fetch and apply the series to the current Git tree"),text:on(m)?kn("shazam",m):"",target:m}],p=i.filter(x=>on(x.id)).sort((x,S)=>(x.version??1)-(S.version??1)||x.date-S.date);if(p.length>=2){let x=p[p.length-2],S=p[p.length-1];h.push({key:"diff",label:"b4 diff",description:e(`\u6BD4\u8F83 v${x.version??"?"} \u4E0E v${S.version??"?"}`,`Compare v${x.version??"?"} with v${S.version??"?"}`),text:Cr(x.id,S.id),target:S.id})}async function g(x){let S=await tt(x);r(S?e("\u5DF2\u590D\u5236\u547D\u4EE4","Command copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}async function b(x){u(x);try{let S=await ue("export.mbox",{id:t,scope:x});Wt($t({id:t,baseSubject:n[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),S.content,"application/mbox"),r(S.missing>0?e(`\u5DF2\u5BFC\u51FA ${S.count} \u5C01\uFF0C${S.missing} \u5C01\u7F3A\u5C11\u539F\u59CB\u90AE\u4EF6`,`Exported ${S.count}, ${S.missing} missing source`):e(`\u5DF2\u5BFC\u51FA ${S.count} \u5C01\u90AE\u4EF6`,`Exported ${S.count} messages`))}catch(S){r(e("\u5BFC\u51FA\u5931\u8D25\uFF1A","Export failed: ")+(S instanceof Error?S.message:String(S)))}finally{u(void 0)}}return(0,Re.jsx)(zt,{title:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),closeLabel:e("\u5173\u95ED","Close"),close:l,children:(0,Re.jsxs)("section",{className:"kp-dev-tools",children:[(0,Re.jsx)("div",{className:"kp-dev-export",children:(0,Re.jsxs)("div",{className:"kp-dev-command-head",children:[(0,Re.jsxs)("div",{children:[(0,Re.jsx)("strong",{children:e("\u5BFC\u51FA mbox","Export mbox")}),(0,Re.jsx)("small",{children:e("\u79BB\u7EBF\u4FDD\u5B58\u8BA8\u8BBA\u4E32\u548C\u8865\u4E01\u7CFB\u5217\uFF0C\u53EF\u76F4\u63A5\u7528\u4E8E git am \u6216\u90AE\u4EF6\u5BA2\u6237\u7AEF","Save threads and series for git am or mail clients")})]}),(0,Re.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,Re.jsx)("button",{type:"button",className:"kp-btn",disabled:!!s,onClick:()=>{b("thread")},children:s==="thread"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8BA8\u8BBA\u4E32","Thread")}),n.length>1&&(0,Re.jsx)("button",{type:"button",className:"kp-btn",disabled:!!s,onClick:()=>{b("series")},children:s==="series"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8865\u4E01\u7CFB\u5217","Series")})]})]})}),(0,Re.jsxs)("div",{className:"kp-dev-head",children:[(0,Re.jsx)("strong",{children:e("b4 \u547D\u4EE4","b4 commands")}),(0,Re.jsx)("small",{children:n.length>1?e("\u4F7F\u7528\u7CFB\u5217 cover letter \u4F5C\u4E3A\u76EE\u6807","Using the series cover letter"):a?`v${a}`:""})]}),h.map(x=>(0,Re.jsxs)("div",{className:"kp-dev-command",children:[(0,Re.jsxs)("div",{className:"kp-dev-command-head",children:[(0,Re.jsxs)("div",{children:[(0,Re.jsx)("strong",{children:x.label}),(0,Re.jsx)("small",{children:x.description})]}),(0,Re.jsxs)("button",{type:"button",className:"kp-btn",disabled:x.text==="",onClick:()=>{g(x.text)},children:[(0,Re.jsx)(F,{name:"copy",size:13}),e("\u590D\u5236","Copy")]})]}),x.text?(0,Re.jsx)("pre",{className:"kp-dev-code",children:x.text}):(0,Re.jsx)("p",{className:"kp-muted",children:e("\u5F53\u524D\u90AE\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 Message-ID","No valid Message-ID")})]},x.key)),(0,Re.jsx)("p",{className:"kp-muted",children:e("\u547D\u4EE4\u9700\u8981\u5728\u672C\u673A\u5DF2\u5B89\u88C5 b4 \u540E\u8FD0\u884C\uFF0C\u590D\u5236\u540E\u53EF\u5728\u7EC8\u7AEF\u4E2D\u6267\u884C\u3002","These commands require b4 on your machine. Copy and run them in a terminal.")})]})})}var N=require("react/jsx-runtime");function ga({id:t,filename:n,t:i,notify:a}){let[e,r]=(0,ke.useState)(),[l,s]=(0,ke.useState)("");(0,ke.useEffect)(()=>{let o=new AbortController;return ue("raw.get",{id:t},o.signal).then(m=>{o.signal.aborted||r(m)}).catch(m=>{o.signal.aborted||s(ge(m,i))}),()=>o.abort()},[t]);async function u(o){a(await tt(o)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,N.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,N.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,N.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>u(t),children:[(0,N.jsx)(F,{name:"hash",size:14}),(0,N.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,N.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>u("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,N.jsx)(F,{name:"link",size:14}),(0,N.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,N.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&u(e.raw),children:[(0,N.jsx)(F,{name:"copy",size:14}),(0,N.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,N.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Wt(n,e.raw,"message/rfc822"),children:[(0,N.jsx)(F,{name:"download",size:14}),(0,N.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,N.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,N.jsx)("p",{children:l||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function ka({label:t}){return(0,N.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,N.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,N.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,N.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,N.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,N.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,N.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,N.jsx)("span",{className:"kp-sr-only",children:t})]})}function Mr({compareFrom:t,openLetter:n,id:i,row:a,box:e,t:r,locale:l,select:s,selectPart:u,notify:o,active:m,onReady:h,aiOpen:p,closeAi:g,overlay:b,divider:x,parent:S,back:I}){let[M,H]=(0,ke.useState)(),[ee,_]=(0,ke.useState)(""),[Q,D]=(0,ke.useState)(0),[k]=(0,ke.useState)(()=>Qe("position/"+i,{})),[d,R]=(0,ke.useState)(t?"versions":n?"letter":["raw","letter","thread","files","versions"].includes(k.tab||"")?k.tab:"letter"),[y,U]=(0,ke.useState)(k.file),[G,C]=(0,ke.useState)(!1),E=(0,ke.useId)(),re=(0,ke.useRef)(k.positions||{}),B=d==="files"?d+"/"+(y||""):d,q=e.diffMode,be=L=>{e.setDiffMode(L),Ot({diffMode:L})},[pe,Fe]=(0,ke.useState)(d==="thread"),[we,ie]=(0,ke.useState)(d==="files"),[T,Z]=(0,ke.useState)(d==="letter"),[oe,ne]=(0,ke.useState)(!1),[Se,Ze]=(0,ke.useState)(""),[w,J]=(0,ke.useState)(!1);(0,ke.useEffect)(()=>{p&&M?.mail&&J(!0)},[p,M?.mail]),(0,ke.useEffect)(()=>{m&&h(M?.mail?i:void 0)},[m,h,i,M?.mail]);let te=(0,ke.useRef)(),fe=(0,ke.useRef)(null);(0,ke.useEffect)(()=>{let L=new AbortController;return _(""),lt({id:i,fetch:!0},L.signal).then(P=>{L.signal.aborted||(H(P),_(P.error||""))}).catch(P=>{L.signal.aborted||_(ge(P,r))}),()=>L.abort()},[i,Q]),(0,ke.useEffect)(()=>()=>te.current?.abort(),[]),(0,ke.useLayoutEffect)(()=>{if(!M)return;d==="thread"&&Fe(!0),d==="files"&&ie(!0),d==="letter"&&Z(!0);let L=fe.current;L&&(L.scrollTop=re.current[B]||0),Ee("position/"+i,{tab:d,file:y,positions:re.current})},[d,B,M,y,i,pe,we,T]);let de=M?.summary,ce=M?.mail,Me=e.settings.aiLanguage==="auto"?l:e.settings.aiLanguage,W=de?.baseSubject||(a.id===i?a.title:""),ae=!!e.flags.favorite[i.toLowerCase()],Ce=!!e.flags.read?.[i.toLowerCase()],je=e.flags.watch?.[i.toLowerCase()]!==void 0,Ne=M?.thread,pt=ce?.patch.files||[],et=M?.revisions?.items||[],qe=M?.seriesParts||[],_t={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},at=[["letter",r("\u6B63\u6587","Letter")]];at.push(["thread",r("\u8BA8\u8BBA","Discussion"),Math.max(0,(Ne?.count??1)-1)]),(pt.length||!M)&&at.push(["files",r("\u4EE3\u7801\u5DEE\u5F02","Diff"),pt.length]),(et.length>1||(de?.patchVersion??a.version??0)>1)&&at.push(["versions",r("\u7248\u672C","Versions"),et.length]),at.push(["raw",r("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let ft={action:"plain",scope:"mail",label:r("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:r("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+W,citationHint:ce&&ce.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Pt(ce).slice(0,8).map((L,P)=>"P"+(P+1)+"="+L.text.slice(0,75)).join(" | "):void 0},It={action:"explain",scope:"series",label:r("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length,source:r("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length},mt={action:"thread-summary",scope:"thread",label:r("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:r("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Ne?.count??0)},Mt={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:y||pt[0]?.path,label:r("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:y||pt[0]?.path||""},ht={mail:ft,...ce?.isPatch?{patch:ft}:{discuss:ft},...qe.length>1?{series:It}:{},...(Ne?.count??0)>1?{thread:mt}:{},...d==="files"&&Mt.filePath?{file:Mt}:{}},dt=(e.settings.followUpPrompts??nn(r)).flatMap(L=>{if(!L.visible)return[];let P=ht[L.scope];return P?[{...P,label:L.text}]:[]}),it=d==="files"?Mt:d==="thread"?mt:ft,gt=[...Ne?.flat.map(L=>L.summary)??[],...qe],Ve=Array.from(new Map([...de?[de]:[],...gt].map(L=>[L.id,{id:L.id,title:L.baseSubject||L.subject,author:L.fromName}])).values()),[Ue,Ye]=(0,ke.useState)(),[Ie,_e]=(0,ke.useState)(""),[Qt,At]=(0,ke.useState)(!1);function ct(L){_e(L.location.path),Ye(L)}function wt(){let L=Ue?.origin;Ye(void 0),requestAnimationFrame(()=>L?.focus({preventScroll:!0}))}let[Et,c]=(0,ke.useState)();function A(L,P,Y,$){if(P&&pt.some(le=>le.path===P))ve(P),Y&&c({path:P,line:Y,sequence:Date.now()});else if(L===i)R("letter"),requestAnimationFrame(()=>{let le=(Y?fe.current?.querySelector('[data-paragraph="'+(Y-1)+'"]'):void 0)||Array.from(fe.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(Pe=>$&&Pe.textContent?.includes($));le&&(le.tabIndex=-1,le.focus(),le.scrollIntoView({block:"center"}))});else{let le=Ve.find(Pe=>Pe.id===L)||Ne?.flat.find(Pe=>Pe.id===L)?.summary;le&&s(L,"title"in le?le.title:le.baseSubject)}b&&g()}let se={...ft,action:"custom",label:r("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",ft.citationHint].filter(Boolean).join(`
`)};function ve(L){U(L),R("files")}async function Ae(){if(te.current)return;let L=new AbortController;te.current=L,ne(!0),Ze("");try{let P=await ue("thread.load",{id:i,fetchRemote:!0},L.signal);if(L.signal.aborted)return;if(P.error&&Ze(P.error),P.thread&&H(Y=>Y&&{...Y,thread:P.thread}),P.thread&&!P.error){let Y=await lt({id:i,fetch:!1},L.signal);L.signal.aborted||H({...Y,thread:P.thread})}}catch(P){L.signal.aborted||Ze(ge(P,r))}finally{te.current=void 0,L.signal.aborted||ne(!1)}}let Be=ce?.fromName||de?.fromName||(i===a.id?a.author:""),ot=ce?.fromEmail||de?.fromEmail||(i===a.id?a.authorEmail:""),Nt=Be&&ot&&Be!==ot?`${Be} <${ot}>`:ot||Be,Ct=ce?.mime?.to??ce?.to??de?.to??[],jt=ce?.mime?.cc??[],V=ce?.rawHeaders?.find(([L])=>L.toLowerCase()==="date")?.[1]||Lt(de?.date||(i===a.id?a.date:0),l);return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)("div",{hidden:!!Ue,className:"kp-primary-column","data-covered":b&&p,ref:L=>{L&&(L.inert=b&&p)},children:[S&&(0,N.jsxs)("button",{className:"kp-return",onClick:I,children:[(0,N.jsx)(F,{name:"back",size:14}),r("\u8FD4\u56DE ","Back to "),S]}),(0,N.jsxs)("header",{className:"kp-letterhead",children:[(0,N.jsx)("h2",{children:(0,N.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":G,"aria-controls":E,onClick:()=>C(!G),children:[(0,N.jsx)("span",{children:W||r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,N.jsx)(F,{name:"right",size:15})]})}),(0,N.jsxs)("div",{className:"kp-byline",children:[(0,N.jsx)("span",{className:"kp-sender",title:de?.fromEmail,children:Be}),(0,N.jsx)("span",{children:"\xB7"}),(0,N.jsx)("span",{className:"kp-origin",children:de?.list||a.list}),(0,N.jsx)("time",{children:Lt(de?.date||a.date,l)}),(0,N.jsxs)("span",{className:"kp-type",children:[(0,N.jsx)(ln,{type:de?.type||a.type,version:de?.patchVersion,t:r}),de?.patchTotal?" \xB7 "+(de.isCover?r("\u7CFB\u5217\u8BF4\u660E \xB7 "+de.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+de.patchTotal+" patches"):r("\u7B2C "+de.patchIndex+" \u4E2A\uFF0C\u5171 "+de.patchTotal+" \u4E2A","Patch "+de.patchIndex+" of "+de.patchTotal)):""]}),(0,N.jsx)("span",{className:"kp-flex"}),(0,N.jsx)(xe,{icon:"star",label:ae?r("\u53D6\u6D88\u6536\u85CF","Unstar"):r("\u6536\u85CF\u90AE\u4EF6","Star message"),active:ae,onClick:()=>{e.favorite(i,!ae)}}),(0,N.jsx)(xe,{icon:"check",label:Ce?r("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):r("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:Ce,onClick:()=>{e.markRead(i,!Ce)}}),(0,N.jsx)(xe,{icon:"bell",label:je?r("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):r("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:je,onClick:()=>{e.watch(i,!je)}}),(0,N.jsx)(xe,{icon:"hash",label:r("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let L=await tt(i);o(L?r("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,N.jsx)(xe,{icon:"link",label:r("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let L=await tt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");o(L?r("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,N.jsx)(xe,{icon:"raw",label:r("\u5F00\u53D1\u5DE5\u5177","Developer tools"),onClick:()=>At(!0)}),(0,N.jsx)("a",{className:"kp-tool","aria-label":r("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":r("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,N.jsx)(F,{name:"external"})})]}),(0,N.jsx)("div",{id:E,children:(0,N.jsx)(xt,{open:G,children:(0,N.jsxs)("dl",{className:"kp-address-details",children:[Nt&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("dt",{children:r("\u53D1\u4EF6\u4EBA","From")}),(0,N.jsx)("dd",{children:Nt})]}),Ct.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("dt",{children:r("\u6536\u4EF6\u4EBA","To")}),(0,N.jsx)("dd",{children:Ct.join(", ")})]}),jt.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)("dt",{children:r("\u6284\u9001","Cc")}),(0,N.jsx)("dd",{children:jt.join(", ")})]}),(0,N.jsx)("dt",{children:r("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,N.jsx)("dd",{children:V})]})})})]}),(0,N.jsxs)("nav",{className:"kp-tabs","aria-label":r("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[at.map(([L,P,Y])=>(0,N.jsxs)("button",{disabled:!M&&L!=="letter",className:"kp-view-button","aria-label":Y?P+" ("+Y+")":P,"aria-pressed":d===L,onClick:()=>R(L),children:[(0,N.jsx)(F,{name:_t[L],size:14}),(0,N.jsx)("span",{children:P}),!!Y&&(0,N.jsx)("small",{children:Y})]},L)),(0,N.jsx)("span",{className:"kp-flex"})]}),(0,N.jsx)("div",{className:"kp-reading-layout",children:(0,N.jsxs)("div",{className:"kp-letter-scroll",ref:fe,onScroll:L=>{!M||!L.currentTarget.clientHeight||(re.current[B]=L.currentTarget.scrollTop,Ee("position/"+i,{tab:d,file:y,positions:re.current}))},children:[ee&&(0,N.jsxs)("div",{className:"kp-notice",role:"alert",children:[ee," ",(0,N.jsx)("button",{onClick:()=>D(L=>L+1),children:r("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(T||d==="letter")&&(0,N.jsx)("div",{className:"kp-document",hidden:d!=="letter",children:ce?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(vr,{inspect:ct,mail:ce,images:e.settings.loadRemoteImages,language:Me,visible:m&&d==="letter",budget:e.settings.aiContextBudget,t:r,notify:o},i+Me),(0,N.jsx)(or,{mail:ce,parts:qe,select:u,showFile:ve,t:r})]}):ee?(0,N.jsx)("p",{className:"kp-muted",children:de?.excerpt}):(0,N.jsx)(ka,{label:r("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(d==="thread"||pe)&&(0,N.jsx)("div",{hidden:d!=="thread",children:(0,N.jsx)(xr,{inspect:ct,visible:m&&d==="thread",language:Me,budget:e.settings.aiContextBudget,thread:Ne,id:i,locale:l,t:r,busy:oe,error:Se,load:Ae,open:L=>{if(L===i){R("letter");return}let P=Ne?.flat.find(Y=>Y.id===L)?.summary;s(L,P?.baseSubject||P?.subject,P?Jt({kind:"mail",summary:P,favorite:!!e.flags.favorite[L.toLowerCase()],replyCount:0,isReply:!!P.inReplyTo}):void 0)}},i+Me)}),(d==="files"||we)&&ce&&(0,N.jsx)("div",{className:"kp-diff-view",hidden:d!=="files",children:(0,N.jsx)(Dn,{mail:ce,t:r,notify:o,path:y,selectPath:U,lineJump:Et,mode:q,setMode:be})}),d==="versions"&&ce&&(0,N.jsx)(fr,{mail:ce,items:et,compareFrom:t,t:r,select:s,original:()=>{R("letter"),requestAnimationFrame(()=>fe.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),d==="raw"&&(0,N.jsx)(ga,{id:i,filename:$t(de||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:r,notify:o})]})})]}),Ue&&(0,N.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":b&&p,ref:L=>{L&&(L.inert=b&&p)},children:[(0,N.jsxs)("button",{className:"kp-return",onClick:wt,children:[(0,N.jsx)(F,{name:"back",size:14})," ",r("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,N.jsx)("h3",{children:Ue.mail.subject}),(0,N.jsx)("div",{className:"kp-diff-view",children:(0,N.jsx)(Dn,{mail:Ue.mail,path:Ie,selectPath:_e,mode:q,setMode:be,notify:o,t:r,lineJump:Ue.location})})]}),x,(p||w)&&M?.mail&&(0,N.jsx)("aside",{hidden:!p,ref:L=>{L&&(L.inert=!p)},className:"kp-companion kp-analysis","aria-label":r("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,N.jsx)(wr,{id:i,timeline:M&&(0,N.jsx)(rr,{data:M,lists:e.settings.watchedLists,language:Me,locale:l,budget:e.settings.aiContextBudget,t:r,open:s}),initial:se,choices:dt,current:it,evidence:Ve,showSuggestions:e.settings.showFollowUpSuggestions!==!1,viewSource:A,language:Me,t:r,notify:o,close:g},i+Me+e.settings.aiModel+e.settings.aiProvider)}),Qt&&(0,N.jsx)(Sr,{id:i,parts:qe,revisions:et,patchVersion:de?.patchVersion,t:r,notify:o,close:()=>At(!1)})]})}var Nr=`.kp {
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
`;var v=require("react/jsx-runtime");function Tr(t){let{t:n}=t.useLocale(),[i,a]=(0,X.useState)(),[e,r]=(0,X.useState)(""),[l,s]=(0,X.useState)(0);return(0,X.useEffect)(()=>{let u=new AbortController;return r(""),ue("bootstrap",{},u.signal).then(o=>{u.signal.aborted||a(o)}).catch(o=>{u.signal.aborted||r(ge(o,n))}),()=>u.abort()},[l]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:Nr}),i?(0,v.jsx)(wa,{boot:i,...t}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(F,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>s(u=>u+1),children:n("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(ya,{label:n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function ya({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(n,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function wa({boot:t,useLocale:n}){let i=(0,X.useRef)(c=>c),a=(0,X.useCallback)(c=>ge(c,i.current),[]),e=Gn(t,a),{t:r,locale:l}=n(e.settings.locale);i.current=r;let[s,u]=(0,X.useState)(()=>t.listCatalog??t.knownLists.map(c=>({name:c,description:""})));(0,X.useEffect)(()=>{let c=new AbortController;return ue("catalog.get",{},c.signal).then(A=>{c.signal.aborted||!Array.isArray(A.entries)||A.entries.length===0||u(A.entries)}).catch(()=>{}),()=>c.abort()},[e.settings.http.baseUrl]);let[o,m]=(0,X.useState)(),[h,p]=(0,X.useState)("inbox"),[g,b]=(0,X.useState)(!1),x=(0,X.useRef)(null),[S,I]=(0,X.useState)(),M=S===void 0?void 0:S<=730,[H,ee]=(0,X.useState)(()=>Qe("inbox-width",void 0)),[_,Q]=(0,X.useState)(()=>Qe("ai-width",void 0)),[D,k]=(0,X.useState)(!1),[d,R]=(0,X.useState)(),[y,U]=(0,X.useState)(),G=(0,X.useRef)(null),C=(0,X.useRef)(null),E=(0,X.useCallback)(()=>{R(void 0),requestAnimationFrame(()=>G.current?.focus({preventScroll:!0}))},[]);(0,X.useEffect)(()=>{let c=x.current,A=()=>I(c.clientWidth);A();let se=new ResizeObserver(A);return se.observe(c),()=>se.disconnect()},[]),(0,X.useEffect)(()=>{let c=A=>{let se=C.current;se?.open&&!se.contains(A.target)&&(se.open=!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[]);let[re,B]=(0,X.useState)(e.bookmark?.trail??[]),[q,be]=(0,X.useState)(!1),[pe,Fe]=(0,X.useState)(0),we=(0,X.useRef)(),ie=(0,X.useRef)([]),T=(0,X.useRef)(new Map),Z=(0,X.useRef)(),oe=(0,X.useRef)(null),[ne,Se]=(0,X.useState)(!1),[Ze,w]=(0,X.useState)(""),J=(0,X.useRef)(),te=(0,X.useRef)(null),fe=(0,X.useRef)(null),de=[...new Set([...e.settings.watchedLists,...Object.keys(t.listCounts||{}),...e.scope?[e.scope]:[]])].filter(c=>!s.some(A=>A.name===c)),ce=[...s.map(c=>c.name),...de],Me=e.selected,W=Me?[{id:Me.id,title:Me.title},...re]:[],ae=W.at(-1)?.id,Ce=re.at(-1)?.seriesRow,je=(0,X.useMemo)(()=>{if(e.filter!=="unread")return e.rows;let c=ae?.toLowerCase();return e.rows.filter(A=>{let se=A.memberIds??[A.id];return se.some(ve=>!e.flags.read?.[ve.toLowerCase()])?!0:c!==void 0&&(A.id.toLowerCase()===c||se.some(ve=>ve.toLowerCase()===c))})},[e.rows,e.filter,e.flags.read,ae]),Ne=(0,X.useMemo)(()=>{let c=je,A=ae?.toLowerCase(),se=c.findIndex(Be=>Be.id.toLowerCase()===A);if(se!==-1)return{rows:c,current:se};let ve=Ce&&A?c.findIndex(Be=>Be.memberIds?.some(ot=>ot.toLowerCase()===A)):-1,Ae=ve>=0?ve:c.findIndex(Be=>Be.key===Me?.key);if(Ce&&Ae>=0){let Be=c.slice();return Be.splice(Ae+1,0,Ce),{rows:Be,current:Ae+1,nested:Ce}}return{rows:c,current:Ae}},[je,ae,Me?.key,Ce]),pt=(0,X.useRef)(!1),et=!!ae&&d===ae&&(!M||h==="mail"),qe=Vn(S??1e3,g,et,H,_);function _t(c,A){ee(c),A&&Ee("inbox-width",c??null)}function at(c,A){Q(c),A&&Ee("ai-width",c??null)}function ft(c,A,se){let ve=W.findIndex(Ae=>Ae.id===c);ve!==W.length-1&&(R(void 0),se&&(pt.current=!0),ve>=0?ie.current.length=ve:ie.current.push(document.activeElement),B(Ae=>ve>=0?Ae.slice(0,ve):[...Ae,{id:c,title:A||c,seriesRow:se}]),be(!0))}function It(){R(void 0),B(A=>A.slice(0,-1));let c=ie.current.pop();requestAnimationFrame(()=>c?.focus({preventScroll:!0}))}(0,X.useEffect)(()=>{Me&&(q||e.bookmark?.row.id===Me.id)&&Ee("reading",{row:Me,trail:re})},[Me,re,q]),(0,X.useEffect)(()=>{if(!q||!ae)return;let c=ae.toLowerCase(),se=(e.rows.find(Ae=>Ae.id.toLowerCase()===c||Ae.memberIds?.some(Be=>Be.toLowerCase()===c))??(e.selected&&(e.selected.id.toLowerCase()===c||e.selected.memberIds?.some(Ae=>Ae.toLowerCase()===c))?e.selected:void 0))?.memberIds??[ae];e.settings.markReadOnOpen!==!1&&e.markRead(se);let ve=se.filter(Ae=>e.flags.watch?.[Ae.toLowerCase()]!==void 0);ve.length>0&&e.watch(ve,!0)},[q,ae,e.markRead,e.watch,e.settings.markReadOnOpen]);let mt=en(e.draft),Mt=(0,X.useCallback)(c=>{clearTimeout(J.current),w(c),J.current=setTimeout(()=>w(""),3e3)},[]);(0,X.useEffect)(()=>()=>clearTimeout(J.current),[]),(0,X.useLayoutEffect)(()=>{Z.current=T.current.get(e.listKey)??0,Fe(0)},[e.listKey]),(0,X.useLayoutEffect)(()=>{fe.current&&e.loadedKey===e.listKey&&e.rows.length&&Z.current!==void 0&&(fe.current.scrollTop=Z.current,Z.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,X.useLayoutEffect)(()=>{if(!Ce&&!pt.current||Ne.current<0)return;Fe(Ne.current);let c=fe.current,A=c?.querySelector('[data-index="'+Ne.current+'"]');if(!c?.clientHeight||!A)return;let se=A.getBoundingClientRect(),ve=c.getBoundingClientRect();se.top<ve.top?c.scrollTop+=se.top-ve.top:se.bottom>ve.bottom&&(c.scrollTop+=se.bottom-ve.bottom),pt.current=!!Ce},[ae,Ce,Ne.current,g,h,M]),Kn(fe,e.listKey,c=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(c==="older"?e.more&&e.load(!0):e.showNew(!0).then(A=>{A&&Mt(r("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ht(c){if(c===Ne.nested){p("mail");return}pt.current=!1,R(void 0),e.setSelected(c),be(!0);let A=c.matchId&&c.matchId!==c.id&&(e.filter==="favorite"||!!e.query);B(A?[{id:c.matchId,title:c.title}]:[]),ie.current=[],p("mail")}(0,X.useEffect)(()=>{we.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==we.current||(we.current=void 0,e.rows[0]&&ht(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function Kt(c,A){ht(c),B(A.id===c.id?[]:[{...A,activityVisit:Date.now()}])}function dt(c){let A=Math.max(0,Math.min(Ne.rows.length-1,c));Fe(A),fe.current?.querySelector('[data-index="'+A+'"]')?.focus()}function it(){let c=fe.current;if(!c)return;T.current.set(e.listKey,0),Z.current=0;let A=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof c.scrollTo=="function"?c.scrollTo({top:0,behavior:A?"auto":"smooth"}):c.scrollTop=0,Fe(0)}function gt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Ve=()=>{e.sync()},Ue=()=>{C.current&&(C.current.open=!1)},Ye=[{keys:["/"],label:r("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:r("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:r("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:r("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ie,_e]=(0,X.useState)(()=>new Date);(0,X.useEffect)(()=>{let c;function A(){clearTimeout(c);let se=new Date;_e(se);let ve=new Date(se);ve.setHours(24,0,0,0),c=setTimeout(A,ve.getTime()-se.getTime())}return A(),document.addEventListener("visibilitychange",A),()=>{clearTimeout(c),document.removeEventListener("visibilitychange",A)}},[]);let Qt=(0,X.useMemo)(()=>On(Ie,l),[Ie,l]),At=Ne.rows.some(c=>(c.memberIds??[c.id]).some(A=>!e.flags.read?.[A.toLowerCase()])),ct=e.failedLists.length>0||e.syncError!=="",wt=e.syncing?r("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):ct?r("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):r("\u66F4\u591A\u64CD\u4F5C","More actions"),Et="";return(0,v.jsxs)("section",{ref:x,"aria-label":r("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(g?" kp-focused":""),"data-screen":h,"data-dragging":D,"data-ai-overlay":qe.overlay,style:{"--kp-inbox-width":qe.inbox+"px","--kp-ai-width":qe.ai+"px"},onKeyDown:c=>{if(c.key==="Escape"&&C.current?.open){c.preventDefault(),Ue();return}if(c.key==="Escape"&&et&&!o&&!c.defaultPrevented&&!c.nativeEvent.isComposing){c.preventDefault(),E();return}if(!(o||c.metaKey||c.ctrlKey||c.altKey||/INPUT|TEXTAREA|SELECT/.test(c.target.tagName))){if(c.key==="?"){c.preventDefault(),m("shortcuts");return}c.key==="/"&&(c.preventDefault(),b(!1),p("inbox"),requestAnimationFrame(()=>te.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(c.key)&&Ne.rows.length&&fe.current?.contains(c.target)&&(c.preventDefault(),dt(pe+(["j","ArrowDown"].includes(c.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[M?h==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{p("inbox"),requestAnimationFrame(()=>dt(pe))},children:[(0,v.jsx)(F,{name:"back",size:14}),r("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(xe,{icon:"panel",label:g?r("\u663E\u793A\u5217\u8868","Show list"):r("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>b(!g)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(F,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":r("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:c=>{e.setScope(c.target.value),p("inbox"),b(!1)},children:[(0,v.jsx)("option",{value:"",children:r("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:r("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(c=>(0,v.jsx)("option",{value:c,children:c},c))}),(0,v.jsx)("optgroup",{label:r("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ce.filter(c=>!e.settings.watchedLists.includes(c)).map(c=>(0,v.jsx)("option",{value:c,children:c},c))})]}),(0,v.jsx)(F,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(F,{name:"search"}),(0,v.jsx)("input",{ref:te,list:"kp-search-history",onKeyDown:c=>{if(!c.nativeEvent.isComposing)if(c.key==="Escape")we.current=void 0,e.applyQuery("");else if(c.key==="Enter"){c.preventDefault();let A=e.draft.trim();e.loadedKey===e.listKey&&A===e.query&&!e.busy?e.rows[0]&&ht(e.rows[0]):(we.current=A,e.applyQuery(A))}else c.key==="ArrowDown"&&(c.preventDefault(),dt(0))},type:"search",value:e.draft,placeholder:r("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":r("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:c=>{we.current=void 0,e.setDraft(c.target.value),p("inbox"),b(!1)}}),(0,v.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(c=>(0,v.jsx)("option",{value:c},c))}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(xe,{icon:"tune",label:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(xe,{icon:"refresh",label:e.syncing?r("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?r("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+jn(e.lastSync,r):r("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Ve})}),(0,v.jsx)(xe,{icon:"gear",label:r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,v.jsx)(xe,{icon:"question",label:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:C,onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||Ue()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":wt,"data-tooltip":wt,children:[(0,v.jsx)(F,{name:"more"}),(e.syncing||ct)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{Ue(),m("filter")},children:[(0,v.jsx)(F,{name:"tune",size:14}),r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{Ue(),Ve()},children:[(0,v.jsx)(F,{name:"refresh",size:14}),e.syncing?r("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):r("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{Ue(),m("settings")},children:[(0,v.jsx)(F,{name:"gear",size:14}),r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{Ue(),m("shortcuts")},children:[(0,v.jsx)(F,{name:"question",size:14}),r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:G,className:"kp-ai-toggle","aria-expanded":et,"aria-label":r("AI \u89E3\u8BFB","AI reader"),disabled:!ae||y!==ae&&!(M&&h==="inbox"),onClick:()=>{et?E():(p("mail"),R(ae))},children:[(0,v.jsx)(F,{name:et?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:r("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Ke,{children:e.failedLists.length>0?r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(F,{name:"refresh",size:13}),e.syncing?r("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):r("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:c=>{c&&(c.inert=!M&&g)},className:"kp-inbox","aria-label":r("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":r("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",r("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",r("\u672A\u8BFB","Unread")],["favorite","star",r("\u6536\u85CF","Starred")],["watch","bell",r("\u5173\u6CE8","Watched")]].map(([c,A,se])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===c,onClick:()=>e.setFilter(c),onDoubleClick:ve=>{ve.preventDefault(),it()},children:[(0,v.jsx)(F,{name:A,size:14}),se]},c)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:r("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:oe,"aria-expanded":ne,onClick:()=>Se(!ne),children:[r("\u89C6\u56FE","Views")," ",(0,v.jsx)(F,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:r("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(xe,{icon:"check",label:r("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!At,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(xe,{icon:e.compact?"dense":"detailed",label:e.compact?r("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):r("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(c=>!c)})]}),(0,v.jsx)(xt,{open:ne&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(c=>(0,v.jsx)("button",{onClick:()=>{e.setMode(c.mode??"topic"),e.setScope(c.scope??""),e.setFilter(c.readFilter??"all"),e.applyQuery(c.query),Se(!1),oe.current?.focus({preventScroll:!0})},children:c.name},c.id))})}),(mt.author||mt.type||mt.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(c=>mt[c]).map(c=>(0,v.jsxs)("button",{title:r("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(un({...mt,[c]:""})),children:[mt[c]," \xD7"]},c)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?r("\u4EC5\u8865\u4E01","Patches"):r("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?r("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,c])=>!c.error).map(([c])=>c).join(", "):r("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:e.searchingList?r("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):r("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:e.cancelSearch,children:r("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?r("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?r("\u641C\u7D22 ","Search ")+e.scope:r("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:fe,onScroll:c=>{Z.current===void 0&&T.current.set(e.listKey,c.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:r("\u91CD\u8BD5","Retry")})]}),Ne.rows.map((c,A)=>{let se=c.memberIds??[c.id],ve=se.some(Y=>e.flags.favorite[Y.toLowerCase()]),Ae=se.some(Y=>!e.flags.read?.[Y.toLowerCase()]),Be=se.some(Y=>{let $=e.flags.watch?.[Y.toLowerCase()];return $!==void 0&&c.date>$}),ot=Qt(c.date),Nt=ot.heading,Ct=c===Ne.nested,jt=!Ct&&Et!==Nt;Ct||(Et=Nt);let V=c.activity?.revision,L=c.activity?.reply,P=(0,v.jsx)(ln,{type:c.type,t:r,version:c.version});return(0,v.jsxs)("div",{children:[jt&&(0,v.jsxs)("div",{className:"kp-day",children:[Nt," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":A,tabIndex:A===Math.min(pe,Ne.rows.length-1)?0:-1,onFocus:()=>Fe(A),className:"kp-mail-row","data-kind":c.type,"data-series-child":Ct||void 0,"data-unread":Ae||void 0,"aria-current":Ne.current===A,onClick:()=>ht(c),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[Ae&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&P,(0,v.jsx)("strong",{title:c.title,children:c.title})]}),!e.compact&&c.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[c.previewSource==="reply"&&r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),c.previewSource==="part"&&r("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),c.preview]}),!e.compact&&c.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:r("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+c.filePath,children:[(0,v.jsx)(F,{name:"files",size:12}),c.fileCountLabel&&c.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:r(c.fileCountLabel+" \u4E2A\u6587\u4EF6",c.fileCountLabel+" files")}),(0,v.jsx)("code",{children:c.filePath.split("/").pop()}),c.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",c.additions]}),c.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",c.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(c.parts??0)>1&&(0,v.jsx)("span",{children:r(c.parts+" \u4E2A\u8865\u4E01",c.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:c.list}),e.compact&&P,(0,v.jsxs)("span",{className:"kp-row-author",children:[c.lastAuthor?(e.compact?"":c.author+" \xB7 ")+r("\u56DE\u590D ","Reply \xB7 ")+c.lastAuthor:c.author,!e.compact&&!c.preview&&!c.filePath&&!c.lastAuthor&&c.authorEmail&&c.authorEmail!==c.author&&" <"+c.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),Be&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),ve&&(0,v.jsx)(F,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:ot.iso,title:ot.full,children:ot.label}),c.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(F,{name:"reply",size:12}),c.replies]})]})]}),e.filter==="favorite"&&(V||L)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[V&&(0,v.jsxs)("button",{onClick:()=>Kt(c,V),children:[(0,v.jsx)(F,{name:"versions",size:12}),r("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+V.version]}),L&&(0,v.jsxs)("button",{title:L.excerpt||L.title,onClick:()=>Kt(c,L),children:[(0,v.jsx)(F,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+L.author,L.excerpt&&" \xB7 "+L.excerpt]})]})]})]},c.key)}),!Ne.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(c,A)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},A)),(0,v.jsx)("span",{className:"kp-sr-only",children:r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?r("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?r("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?r("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?r("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?r("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):r("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:gt,children:r("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:Ve,children:r("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?r("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):r("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!M&&!g&&(0,v.jsx)(wn,{label:r("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:qe.inboxMax,size:qe.inbox,resize:_t,dragging:k}),(0,v.jsx)("main",{className:"kp-reader","aria-label":r("\u9605\u8BFB\u5668","Reader"),children:Me&&M!==void 0&&(q||!M||h==="mail")?W.map((c,A)=>(0,v.jsx)("div",{className:"kp-route",hidden:A!==W.length-1,children:(0,v.jsx)(Mr,{id:c.id,compareFrom:c.compareFrom,openLetter:!!c.activityVisit&&!c.compareFrom,active:A===W.length-1,onReady:U,aiOpen:et&&A===W.length-1,closeAi:E,overlay:qe.overlay,parent:A>0?W[A-1]?.title:void 0,back:It,divider:et&&!qe.overlay&&A===W.length-1?(0,v.jsx)(wn,{reverse:!0,label:r("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:qe.ai,min:240,max:qe.aiMax,resize:at,dragging:k}):null,row:Me,box:e,t:r,locale:l,notify:Mt,select:ft,selectPart:se=>ft(se.id,se.baseSubject,Jt({kind:"mail",summary:se,favorite:!1,replyCount:0,isReply:!!se.inReplyTo}))})},JSON.stringify([c.id,c.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(F,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?r("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):r("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),o==="settings"&&(0,v.jsx)(Zn,{boot:t,knownLists:ce,box:e,t:r,close:()=>m(void 0)}),o==="filter"&&(0,v.jsx)(Jn,{boot:t,box:e,t:r,close:()=>m(void 0)}),o==="shortcuts"&&(0,v.jsx)(zt,{title:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:r("\u5173\u95ED","Close"),close:()=>m(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:Ye.map(c=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:c.keys.map(A=>(0,v.jsx)("kbd",{children:A},A))}),(0,v.jsx)("dd",{children:c.label})]},c.keys.join("+")+c.label))})}),Ze&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:Ze})]})}function Rr(){return{inject:["slots","locale"],apply(t){let n=zn(t),i=()=>(0,An.createElement)(Tr,{useLocale:n.useLocale}),a=({size:e=19}={})=>(0,An.createElement)(F,{name:"post",size:e});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},i)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(n.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var Ca=Rr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
