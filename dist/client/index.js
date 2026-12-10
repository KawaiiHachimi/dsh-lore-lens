/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var xn=Object.defineProperty;var Dr=Object.getOwnPropertyDescriptor;var Ir=Object.getOwnPropertyNames;var Er=Object.prototype.hasOwnProperty;var Ar=(t,n)=>{for(var i in n)xn(t,i,{get:n[i],enumerable:!0})},zr=(t,n,i,a)=>{if(n&&typeof n=="object"||typeof n=="function")for(let e of Ir(n))!Er.call(t,e)&&e!==i&&xn(t,e,{get:()=>n[e],enumerable:!(a=Dr(n,e))||a.enumerable});return t};var jr=t=>zr(xn({},"__esModule",{value:!0}),t);var La={};Ar(La,{plugin:()=>Ca});module.exports=jr(La);var An=require("react");var $t=require("react");function jn(t){let n=r=>t.locale.subscribe(r),i=()=>t.locale.getSnapshot();function a(r="auto"){let l=(0,$t.useSyncExternalStore)(n,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(r==="auto"?s:r).toLowerCase().startsWith("zh");return(0,$t.useCallback)((h,f)=>o?h:f,[o])}function e(r="auto"){let l=(0,$t.useSyncExternalStore)(n,i,i),s=typeof l?.active=="string"?l.active:"en",o=String(r==="auto"?s:r).toLowerCase().startsWith("zh");return{t:(0,$t.useCallback)((f,d)=>o?f:d,[o]),locale:o?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function qn(t,n,i=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let a=i-t;if(a<0)return n("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return n("\u521A\u521A","just now");if(e<60)return n(`${e} \u5206\u949F\u524D`,`${e}m ago`);let r=Math.floor(e/60);if(r<24)return n(`${r} \u5C0F\u65F6\u524D`,`${r}h ago`);let l=Math.floor(r/24);return l===1?n("\u6628\u5929","yesterday"):l<30?n(`${l} \u5929\u524D`,`${l}d ago`):qr(t)}function qr(t){if(!t||!Number.isFinite(t))return"\u2014";let n=new Date(t),i=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${i(n.getMonth()+1)}-${i(n.getDate())}`}function Lt(t,n="zh"){if(!t||!Number.isFinite(t))return"\u2014";let i=new Date(t);try{return i.toLocaleString(n==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function Jt(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var ne=require("react");var Fr=/^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/,Hr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","base-commit","prerequisite-patch-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),$r={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id","base-commit":"Base-commit","prerequisite-patch-id":"Prerequisite-patch-id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Fn(t){let n=t.toLowerCase(),i=n.split("/").pop()??n;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Hn(t){let n=t.trim();return n.startsWith('"')&&n.endsWith('"')&&(n=n.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),n==="/dev/null"?n:n.startsWith("a/")||n.startsWith("b/")?n.slice(2):n}function Br(t){let n=t.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let l=0;l<n.length;l+=1){if(/^diff --git /.test(n[l])){i=l;break}if(/^--- /.test(n[l])&&l+2<n.length&&/^\+\+\+ /.test(n[l+1])&&/^@@ /.test(n[l+2])){i=l;break}}if(i<0){let l=n.findIndex(s=>/^@@ -\d/.test(s));if(l>=0){let s=l;for(;s>0&&(/^--- /.test(n[s-1])||/^\+\+\+ /.test(n[s-1]));)s-=1;i=s}}if(i<0)return{diffText:"",commitMessage:t.trim()};let a=n.slice(0,i).join(`
`),e=n.slice(i).join(`
`),r=[];for(let l of a.split(`
`)){if(/^---\s*$/.test(l))break;r.push(l)}return{diffText:e,commitMessage:r.join(`
`).trim()}}function Wr(t){let n={},a=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let e of a){let r=Fr.exec(e.trim());if(r===null)continue;let l=r[1];if(!Hr.has(l.toLowerCase()))continue;let s=$r[l.toLowerCase()]??l;n[s]===void 0&&(n[s]=[]),n[s].includes(r[2].trim())||n[s].push(r[2].trim())}return n}function Or(t){let n='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(n).exec(t);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(a!==null){let e=a[1],r=a[2];if(e===r)return{oldPath:e,newPath:r};let s=t.slice(11).split(" b/");return s.length>=2?(e=s[0].replace(/^a\//,""),r=s.slice(1).join(" b/"),{oldPath:e,newPath:r}):{oldPath:e,newPath:r}}}function $n(t){let n=(t??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=Br(n),e=Wr(n);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let l=15e5,s=i.length>l,o=(s?i.slice(0,l):i).split(`
`),h=[],f,d,k=0,b=0,x=!1,P=!1,D=()=>{f!==void 0&&h.push(f),f=void 0,d=void 0},N=(I,g)=>{D();let p=g==="/dev/null"?I:g,T={oldPath:I,newPath:g,path:p,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Fn(p)};return f=T,x=!1,P=!1,T};for(let I=0;I<o.length;I+=1){let g=o[I];if(g.startsWith("diff --git ")){let y=Or(g),V=y?.oldPath??"unknown",G=y?.newPath??"unknown";N(V,G).headerLines.push(g);continue}if(g.startsWith("--- ")&&I+1<o.length&&o[I+1].startsWith("+++ ")){let y=Hn(g.slice(4).split("	")[0]),V=Hn(o[I+1].slice(4).split("	")[0]);f!==void 0&&f.hunks.length===0&&!P?f!==void 0&&(f.oldPath=f.oldPath!=="unknown"&&y==="/dev/null"?f.oldPath:y,f.newPath=V,f.path=V==="/dev/null"?f.oldPath!=="/dev/null"?f.oldPath:y:V,f.language=Fn(f.path)):N(y,V),P=!0,f!==void 0&&(f.newPath==="/dev/null"||f.status==="removed"?(f.status="removed",f.path=f.oldPath==="/dev/null"?f.path:f.oldPath):(f.oldPath==="/dev/null"||f.status==="added")&&(f.status="added"),f.headerLines.push(g),f.headerLines.push(o[I+1])),I+=1;continue}if(f===void 0)if(/^@@ -\d/.test(g))N("unknown","unknown");else continue;let p=f;if(p===void 0)continue;if(g.startsWith("new file mode")){p.status="added",p.headerLines.push(g);continue}if(g.startsWith("deleted file mode")){p.status="removed",p.headerLines.push(g);continue}if(g.startsWith("rename from ")){p.status="renamed",p.oldPath=g.slice(12).trim(),p.headerLines.push(g);continue}if(g.startsWith("rename to ")){p.status="renamed",p.newPath=g.slice(10).trim(),p.path=p.newPath,p.headerLines.push(g);continue}if(g.startsWith("copy from ")){p.status="copied",p.oldPath=g.slice(10).trim(),p.headerLines.push(g);continue}if(g.startsWith("copy to ")){p.status="copied",p.newPath=g.slice(8).trim(),p.path=p.newPath,p.headerLines.push(g);continue}if(g.startsWith("GIT binary patch")||g.startsWith("Binary files ")&&g.endsWith(" differ")){p.isBinary=!0,p.status="binary",p.headerLines.push(g),x=!0;continue}if(x){p.headerLines.length<40&&p.headerLines.push(g);continue}if(g.startsWith("index ")||g.startsWith("similarity index ")||g.startsWith("dissimilarity index ")||g.startsWith("old mode ")||g.startsWith("new mode ")){p.headerLines.push(g);continue}let T=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(g);if(T!==null){d={oldStart:Number(T[1]),oldLines:T[2]===void 0?1:Number(T[2]),newStart:Number(T[3]),newLines:T[4]===void 0?1:Number(T[4]),header:T[5].trim(),lines:[]},p.hunks.push(d),k=d.oldStart,b=d.newStart;continue}if(d!==void 0){if(k>=d.oldStart+d.oldLines&&b>=d.newStart+d.newLines&&!g.startsWith("\\")){d=void 0;continue}if(g.startsWith("+")&&!g.startsWith("+++ ")){let y=g.slice(1);d.lines.push({type:"+",text:y,newNo:b}),b+=1,p.additions+=1}else if(g.startsWith("-")&&!g.startsWith("--- ")){let y=g.slice(1);d.lines.push({type:"-",text:y,oldNo:k}),k+=1,p.deletions+=1}else if(g.startsWith(" ")){let y=g.slice(1);d.lines.push({type:" ",text:y,oldNo:k,newNo:b}),k+=1,b+=1}else g.startsWith("\\")?d.lines.push({type:"\\",text:g.slice(1).trim()}):g===""&&(d.lines.push({type:" ",text:"",oldNo:k,newNo:b}),k+=1,b+=1)}}D();let $=new Map;for(let I of h){let g=$.get(I.path);if(!g){$.set(I.path,I);continue}g.hunks.push(...I.hunks),g.headerLines.push(...I.headerLines),g.additions+=I.additions,g.deletions+=I.deletions,g.isBinary||=I.isBinary}let X=[...$.values()],z=0,Q=0;for(let I of X)z+=I.additions,Q+=I.deletions,I.status==="added"&&(I.oldPath="/dev/null"),I.status==="removed"&&(I.newPath="/dev/null"),I.isBinary&&(I.language="binary");for(let I of X)I.status==="modified"&&I.hunks.length===0&&I.headerLines.some(g=>g.startsWith("rename from"))&&(I.status="renamed");return{isPatch:!0,files:X,additions:z,deletions:Q,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...s?{truncated:!0}:{}}}function Bn(t){let n=t.mail;if(!n?.patch?.isPatch||(n.parserVersion??0)>=3)return t;let i=n.patch.files.map(s=>s.path);if(new Set(i).size===i.length)return t;let a=n.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let s of a.matchAll(e)){let u=s.index+s[0].length,o=a.slice(u).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(o)?.[1]?.toLowerCase()===n.id.toLowerCase()){a=a.slice(0,s.index);break}}let r=$n(a);if(!r.isPatch)return t;let l={files:r.files.map(s=>s.path),additions:r.additions,deletions:r.deletions};return{...t,summary:{...t.summary,...l},mail:{...n,...l,bodyText:a,patch:r}}}var Rt=class extends Error{code;detail;constructor(n,i="lore-lens/error",a){super(n),this.name="ApiError",this.code=i,this.detail=a}};async function Vr(t,n){let i=await t.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${n} returned HTTP ${t.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${n} failed`,e?.code??"lore-lens/rpc")}return a.value}async function ce(t,n={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:n}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let r=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${r}`,"lore-lens/network",r)}return Vr(a,t)}async function lt(t,n){return Bn(await ce("mail.get",t,n))}async function Bt(t,n,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;let h=o instanceof Error?o.message:String(o);throw new Rt(`Unable to reach Lore Lens backend: ${h}`,"lore-lens/network",h)}if(!a.ok||!a.body){let o=await a.text().catch(()=>""),h=`AI request failed with HTTP ${a.status}`,f="ai/http";try{let d=JSON.parse(o);d.error?.message&&(h=d.error.message),d.error?.code&&(f=d.error.code)}catch{o.trim()!==""&&(h=o.trim().slice(0,400))}n.onError?.({code:f,message:h});return}let e=a.body.getReader(),r=new TextDecoder,l="",s=!1,u=o=>{let h="message",f=[];for(let k of o.split(`
`)){let b=k.replace(/\r$/,"");b.startsWith("event:")?h=b.slice(6).trim():b.startsWith("data:")&&f.push(b.slice(5).trim())}if(f.length===0)return;let d;try{d=JSON.parse(f.join(`
`))}catch{d={text:f.join(`
`)}}h==="meta"?n.onMeta?.(d):h==="delta"?n.onDelta?.(typeof d.text=="string"?d.text:""):h==="done"?(s=!0,n.onDone?.(d)):h==="error"&&(s=!0,n.onError?.(d))};try{for(;;){let{done:o,value:h}=await e.read();if(o)break;l+=r.decode(h,{stream:!0});let f;for(;(f=/\r?\n\r?\n/.exec(l))!==null;){let d=l.slice(0,f.index);l=l.slice(f.index+f[0].length),u(d)}}l+=r.decode(),l.trim()&&u(l),!s&&!i?.aborted&&n.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(o){if(o instanceof DOMException&&o.name==="AbortError")return;n.onError?.({code:"ai/stream",message:o instanceof Error?o.message:String(o)})}finally{try{e.releaseLock()}catch{}}}function Wt(t,n,i="text/plain;charset=utf-8"){let a=new Blob([n],{type:i}),e=URL.createObjectURL(a),r=document.createElement("a");r.href=e,r.download=t,r.rel="noopener",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function tt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let n=document.createElement("textarea");n.value=t,n.style.position="fixed",n.style.opacity="0",document.body.appendChild(n),n.select();let i=document.execCommand("copy");return n.remove(),i}catch{return!1}}var Nt=require("react");var Wn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}],document:[{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}]};var Ie=require("react/jsx-runtime");function W({name:t,size:n=16,filled:i=!1}){let a=Wn[t];return(0,Ie.jsx)("svg",{"aria-hidden":"true",width:n,height:n,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,r)=>e.tag==="circle"?(0,Ie.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):e.tag==="ellipse"?(0,Ie.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},r):(0,Ie.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},r))})}function Qe({children:t,title:n}){return(0,Ie.jsxs)("summary",{className:"kp-disclosure",title:n,children:[(0,Ie.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Ie.jsx)(W,{name:"right",size:15})}),t]})}function Xt({expanded:t,onClick:n,children:i}){return(0,Ie.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:n,children:(0,Ie.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Ie.jsx)(W,{name:"right",size:13}),i]})})}function xt({open:t,children:n}){let i=(0,Nt.useRef)(null),[a,e]=(0,Nt.useState)(t);return(0,Nt.useLayoutEffect)(()=>{let r=i.current;if(r.inert=!t,t){e(!0);return}if(!a)return;let l=r.getAnimations?.()??[];if(!l.length){e(!1);return}let s=!1;return Promise.allSettled(l.map(u=>u.finished)).then(()=>{s||e(!1)}),()=>{s=!0}},[t,a]),(0,Ie.jsx)("div",{ref:i,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,Ie.jsx)("div",{children:(t||a)&&n})})}function ye({icon:t,label:n,className:i,onClick:a,active:e,expanded:r,disabled:l,count:s,iconSize:u,type:o="button"}){return(0,Ie.jsxs)("button",{type:o,className:"kp-tool"+(i?" "+i:""),"aria-label":s?n+" ("+s+")":n,"data-tooltip":s?n+" ("+s+")":n,"aria-pressed":e,"aria-expanded":r,disabled:l,onClick:a,children:[(0,Ie.jsx)(W,{name:t,size:u,filled:t==="star"&&e}),s!==void 0&&s>0&&(0,Ie.jsx)("small",{"aria-hidden":"true",children:s})]})}function jt({title:t,closeLabel:n="Close",close:i,children:a}){let e=(0,Nt.useRef)(null);return(0,Nt.useEffect)(()=>{let r=e.current;return r.showModal(),()=>r.close()},[]),(0,Ie.jsx)("dialog",{ref:e,className:"kp-dialog","aria-label":t,onCancel:i,onClick:r=>{r.target===e.current&&i()},children:(0,Ie.jsxs)("div",{children:[(0,Ie.jsxs)("header",{children:[(0,Ie.jsx)("h2",{children:t}),(0,Ie.jsx)(ye,{label:n,icon:"close",onClick:i})]}),a]})})}var Ur={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function dn({type:t,t:n,version:i}){return(0,Ie.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,Ie.jsx)(W,{name:Ur[t],size:13}),_r(t,n),i?" v"+i:""]})}function _r(t,n){switch(t){case"patch":return n("\u8865\u4E01","Patch");case"rfc":return n("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return n("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return n("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return n("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return n("\u8BC4\u5BA1","Review");default:return n("\u8BA8\u8BBA","Discussion")}}var Kr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/b4-missing":["\u672A\u627E\u5230 b4 \u547D\u4EE4\uFF0C\u8BF7\u5148\u5728\u672C\u673A\u5B89\u88C5 b4\u3002","b4 was not found. Install b4 on this machine first."],"lore-lens/git-missing":["\u672A\u627E\u5230 git \u547D\u4EE4\u3002","git was not found."],"lore-lens/not-git-repo":["\u8BE5\u76EE\u5F55\u4E0D\u5728 Git \u5DE5\u4F5C\u6811\u4E2D\u3002","The directory is not inside a Git working tree."],"lore-lens/dirty-tree":["Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u3002","The Git working tree has uncommitted changes. Commit or stash them first."],"lore-lens/timeout":["\u547D\u4EE4\u6267\u884C\u8D85\u65F6\u3002","The command timed out."],"lore-lens/too-large":["\u5BFC\u51FA\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236\u3002","Export exceeds the size limit."]};function yn(t,n,i){let a=t===void 0?void 0:Kr[t];return a!==void 0?i?i(a[0],a[1]):a[1]:n}function fe(t,n){if(t instanceof Rt){if(t.code==="lore-lens/network"){let i=t.detail??t.message;return n?n(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):t.message}return yn(t.code,t.message,n)}return t instanceof Error?t.message:String(t)}function Qr(t,n){if(!t)return;let i=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==n.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function en(t){let n=t.kind==="topic"?t:t.summary,i=n.baseSubject||n.subject,a=Qr(n.excerpt,i),e;if(t.kind==="topic"){let r=t.messages.find(l=>l.id===t.latestId);if(a&&r?.inReplyTo&&r.id!==t.rootId&&r.excerpt===n.excerpt&&(e="reply"),!a){let l=t.parts?.find(s=>!s.isCover&&s.baseSubject&&s.baseSubject!==i);l&&(a=l.baseSubject,e="part")}}return{activity:t.activity,preview:a,previewSource:e,filePath:n.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||n.files?.length||0),additions:n.additions,deletions:n.deletions,authorEmail:n.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(r=>r.id),...(t.parts??[]).map(r=>r.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(r=>r.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:n.list,title:i,author:n.fromName||n.fromEmail,date:n.date,type:n.type,version:n.patchVersion,parts:n.patchTotal,replies:t.replyCount}}function On(t){return{rows:t.items.map(en),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function wn(t){let n=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}`}function Vn(t,n){let i=wn(t),a=new Date(t);a.setDate(a.getDate()-1);let e=wn(a),r=new Intl.DateTimeFormat(n,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let s=new Date(l);if(!l||!Number.isFinite(s.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let u=wn(s),o=u===i?n==="zh"?"\u4ECA\u5929":"Today":u===e?n==="zh"?"\u6628\u5929":"Yesterday":u,h=r.format(s);return{heading:o,label:u===i||u===e?o+" "+h:u,full:u+" "+h,iso:s.toISOString()}}}function tn(t,n,i){return Math.round(Math.max(n,Math.min(t,i)))}function Un(t,n,i,a,e){let r=Math.max(0,t-30),s=t<=730||r<600+(n?0:240),u=i&&!s,o=Math.max(240,Math.min(520,r-360-(u?240:0))),h=tn(a??t*.31,240,o),f=r-(n?0:h),d=Math.max(240,Math.min(480,f-360)),k=tn(e??f*.32,240,d);return{inbox:h,ai:k,overlay:s,aiMax:d,inboxMax:u?Math.min(o,r-360-k):o}}var pn=require("react");var _n=require("react/jsx-runtime");function Cn({label:t,size:n,min:i,max:a,reverse:e=!1,resize:r,dragging:l}){let s=(0,pn.useRef)();(0,pn.useEffect)(()=>()=>{s.current&&l(!1)},[l]);function u(){let o=s.current;o&&(s.current=void 0,r(o.last,!0),l(!1))}return(0,_n.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":n,"aria-valuetext":n+" px",onDoubleClick:()=>r(void 0,!0),onPointerDown:o=>{!o.isPrimary||o.button!==0||(o.preventDefault(),o.currentTarget.focus({preventScroll:!0}),o.currentTarget.setPointerCapture(o.pointerId),s.current={id:o.pointerId,x:o.clientX,start:n,last:n},l(!0))},onPointerMove:o=>{let h=s.current;!h||h.id!==o.pointerId||(h.last=tn(h.start+(e?-1:1)*(o.clientX-h.x),i,a),r(h.last,!1))},onPointerUp:o=>{s.current?.id===o.pointerId&&u()},onLostPointerCapture:u,onKeyDown:o=>{let h=o.shiftKey?32:12,f=e?-1:1,d;if(o.key==="Home")d=i;else if(o.key==="End")d=a;else if(o.key==="ArrowLeft")d=n-h*f;else if(o.key==="ArrowRight")d=n+h*f;else return;o.preventDefault(),r(tn(d,i,a),!0)}})}var cn=require("react");function Kn(){let t,n=!1,i=0,a=!1,e=-1/0;function r(s){n=s.scrollTop<=1,i=0,t=void 0,a=!1}function l(s,u,o){if(!s||a||u.clientHeight<=0)return;let h=s<0?"newer":"older";if(t!==h&&(i=0),t=h,i=(h==="newer"?n&&u.scrollTop<=1:u.scrollTop+u.clientHeight>=u.scrollHeight-1)?i+Math.abs(s):0,!(i<o))return a=!0,h}return{beginTouch(s){r(s),e=-1/0},touch(s,u){return l(s,u,42)},wheel(s,u,o){let h=s<0?"newer":"older";return(o-e>180||t&&t!==h)&&r(u),e=o,l(s,u,24)}}}function Qn(t,n,i){let a=(0,cn.useRef)(i);a.current=i,(0,cn.useEffect)(()=>{let e=t.current;if(!e)return;let r=Kn(),l;function s(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let b=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,x=r.wheel(k.deltaY*b,e,k.timeStamp);x&&a.current(x)}function u(k){let b=k.touches[0];l=k.touches.length===1?{id:b.identifier,x:b.clientX,y:b.clientY,lastY:b.clientY}:void 0,l&&r.beginTouch(e)}function o(k){if(!l||!k||k.identifier!==l.id)return;let b=l.lastY-k.clientY;if(l.lastY=k.clientY,Math.abs(k.clientX-l.x)>Math.abs(k.clientY-l.y))return;let x=r.touch(b,e);x&&a.current(x)}function h(k){if(k.touches.length!==1){l=void 0;return}o(k.touches[0])}function f(k){o(k.changedTouches[0]),l=void 0}function d(){l=void 0}return e.addEventListener("wheel",s,{passive:!0}),e.addEventListener("touchstart",u,{passive:!0}),e.addEventListener("touchmove",h,{passive:!0}),e.addEventListener("touchend",f,{passive:!0}),e.addEventListener("touchcancel",d),()=>{e.removeEventListener("wheel",s),e.removeEventListener("touchstart",u),e.removeEventListener("touchmove",h),e.removeEventListener("touchend",f),e.removeEventListener("touchcancel",d)}},[t,n])}function un(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var Y=require("react");var Gn="lore-lens/",Yr="kernel-post/";function We(t,n){try{let i=localStorage.getItem(Gn+t)??localStorage.getItem(Yr+t);return i===null?n:JSON.parse(i)??n}catch{return n}}function Ne(t,n){try{localStorage.setItem(Gn+t,JSON.stringify(n))}catch{}}function Ot(t,n){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+n}function nn(t){let n={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return n;let i=[];for(let a of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let r=e[1],l=e[2]??e[3];if(!n[r]&&(r==="author"||(r==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){n[r]=l;continue}}i.push(a)}return n.text=i.join(" "),n}function mn(t){let n=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[n.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...n].filter(Boolean).join(" ").trim()}function Zr(t){let n={...t,...We("view/"+t.id,{})};return{...n,query:n.query,readFilter:un(n.readFilter)}}function rn(t){return t.filter(n=>!n.builtin).map(Zr)}function Yn(t,n,i=8){let a=n.trim();return a===""?t.slice(0,i):[a,...t.filter(e=>e!==a)].slice(0,i)}function Vt(t){ce("ui.save",t).catch(()=>{})}function Zn(t,n=fe){let[i,a]=(0,Y.useState)(t.settings),[e,r]=(0,Y.useState)(t.ui.selectedList||""),[l,s]=(0,Y.useState)(un(t.ui.readFilter)),[u,o]=(0,Y.useState)(t.ui.searchQuery||""),[h,f]=(0,Y.useState)(u),[d,k]=(0,Y.useState)(t.ui.listMode||i.listMode),[b,x]=(0,Y.useState)(t.ui.compact===!0),[P,D]=(0,Y.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[N,$]=(0,Y.useState)([]),[X]=(0,Y.useState)(()=>We("reading",void 0)),[z,Q]=(0,Y.useState)(X?.row),[I,g]=(0,Y.useState)(t.ui.diffMode||t.settings.diffMode),[p,T]=(0,Y.useState)(rn(t.views)),[y,V]=(0,Y.useState)(t.sync),[G,C]=(0,Y.useState)({}),[j,A]=(0,Y.useState)({}),[S,F]=(0,Y.useState)("list"),he=(0,Y.useRef)(),pe=(0,Y.useRef)(new Map),Fe=(0,Y.useRef)(N);Fe.current=N;let Ce=(0,Y.useRef)(!0),[oe,R]=(0,Y.useState)(0),[J,se]=(0,Y.useState)(!1),[ae,Me]=(0,Y.useState)(!1),[Ze,w]=(0,Y.useState)(""),[ee,re]=(0,Y.useState)(""),[ge,ue]=(0,Y.useState)(""),[me,Te]=(0,Y.useState)([]),[O,ie]=(0,Y.useState)(!1),[Le,je]=(0,Y.useState)(t.sync.pendingNew),[Re,dt]=(0,Y.useState)(t.sync.lastSyncAt),[et,qe]=(0,Y.useState)(!1),[Qt,at]=(0,Y.useState)(),[mt,Et]=(0,Y.useState)(!1),[ft,Mt]=(0,Y.useState)(()=>{let K=We("search-history",[]);return Array.isArray(K)?K.filter(L=>typeof L=="string").slice(0,8):[]}),ht=(0,Y.useRef)(),Gt=(0,Y.useRef)(t.ui.selectedId),pt=(0,Y.useRef)(),it=(0,Y.useRef)(),gt=(0,Y.useRef)(),Ue=(0,Y.useRef)(),_e=(0,Y.useRef)(),Ge=(0,Y.useRef)(!0),Ee=JSON.stringify([e,u,d,l]),Ke=(0,Y.useRef)(Ee);Ke.current=Ee,(0,Y.useEffect)(()=>{let K=setTimeout(()=>o(h.trim()),240);return()=>clearTimeout(K)},[h]);let Yt=K=>{f(K),o(K.trim()),At(K)};function At(K){K.trim()!==""&&Mt(L=>{let E=Yn(L,K);return Ne("search-history",E),E})}(0,Y.useEffect)(()=>{Vt({selectedList:e,searchQuery:u,readFilter:l,listMode:d,compact:b})},[e,u,l,d,b]);let ct=(0,Y.useCallback)(async(K=!1,L=!1)=>{if(K&&(gt.current||it.current||!ht.current))return;gt.current?.abort();let E=new AbortController;gt.current=E,se(!0),re("");try{async function Z(Oe,kt){let st=await ce("list.query",{projection:"reader-v3",list:e,query:u,mode:d,readFilter:l,limit:i.pageSize,cursor:Oe,loadOlder:kt,includeNew:!1},E.signal);return"rows"in st?st:On(st)}let U=await Z(K?ht.current:null,K);if(E.signal.aborted||Ke.current!==Ee)return;let de=pe.current.get(Ee),De=[...U.rows],Be=L&&de?.rows[0],vt=new Set;for(;Be&&U.cursor&&U.rows.length&&!vt.has(U.cursor);){let Oe=U.rows[U.rows.length-1];if(Oe.date<Be.date||Oe.date===Be.date&&Oe.key.localeCompare(Be.key)>=0)break;if(vt.add(U.cursor),U=await Z(U.cursor,!1),E.signal.aborted||Ke.current!==Ee)return;De.push(...U.rows)}let Ft=de?.rows??[],Ht=L&&Ft.length>0,ln=new Map((K||Ht?Ft:[]).map(Oe=>[Oe.key,Oe]));for(let Oe of De)ln.set(Oe.key,Oe);let Zt=[...ln.values()].sort((Oe,kt)=>kt.date-Oe.date||Oe.key.localeCompare(kt.key));if(K&&!De.length&&U.olderError)return F("older"),re(U.olderError),!1;let vn=Ht?de?.cursor:U.cursor,zn=Ht?de.more:U.hasMore&&!!vn;if(ht.current=vn,pe.current.set(Ee,{rows:Zt,cursor:vn,more:zn}),pe.current.size>12&&pe.current.delete(pe.current.keys().next().value),$(Zt),w(Ee),Me(zn),je(U.pending),Ce.current){Ce.current=!1;let Oe=Gt.current;if(!X?.row&&Oe&&!Zt.some(kt=>kt.id===Oe)){let kt=await ce("mail.get",{id:Oe,fetch:!1},E.signal);if(!E.signal.aborted&&kt.mail){let st=kt.summary;Q(Pr=>Pr??{key:st.id,id:st.id,list:st.list,title:st.baseSubject,author:st.fromName,date:st.date,type:st.type,replies:0})}}else!X?.row&&!u&&l==="all"&&Q(kt=>kt??Zt.find(st=>st.id===Oe)??Zt[0])}return!0}catch(Z){E.signal.aborted||(F(K?"older":"list"),re(n(Z)))}finally{gt.current===E&&(gt.current=void 0,se(!1))}},[e,u,l,d,i.pageSize,i.hideBots,Ee,X,n]);(0,Y.useEffect)(()=>{it.current?.abort(),it.current=void 0;let K=pe.current.get(Ee);$(K?.rows??[]),w(K?Ee:""),Me(K?.more??!1),ht.current=K?.cursor,Ue.current?.abort(),Ue.current=void 0,A({}),qe(!1),at(void 0),Et(!1)},[Ee]),(0,Y.useEffect)(()=>(ct(!1,!!pe.current.get(Ee)),()=>gt.current?.abort()),[ct,oe]),(0,Y.useEffect)(()=>{z&&Vt({selectedId:z.id})},[z?.id]);let wt=e?[e]:i.watchedLists;async function zt(K=!1){if(!u||Ue.current)return;let L=new AbortController;Ue.current=L,qe(!0),at(void 0),re(""),At(u);let E={...j};try{for(let U of wt){if(L.signal.aborted)return;if(!(K&&!E[U]?.error)&&!(E[U]&&!E[U].error&&E[U].next===void 0)){at(U);try{let de=await ce("search.remote",{query:u,lists:[U],offset:E[U]?.next??0,limit:i.pageSize},L.signal);if(L.signal.aborted)return;if(de.error)throw new Error(de.error);E[U]={next:de.nextOffset}}catch(de){if(L.signal.aborted)return;E[U]={next:E[U]?.next??0,error:n(de)}}if(L.signal.aborted)return;A({...E})}}if(L.signal.aborted)return;let Z=wt.filter(U=>E[U]?.error);Et(wt.every(U=>!!E[U]&&!E[U].error&&E[U].next===void 0)),qe(!1),Ue.current=void 0,await ct(!1,!0),Z.length&&Ke.current===Ee&&(F("remote"),re(Z.map(U=>U+" \xB7 "+E[U].error).join(" | ")))}finally{Ue.current===L&&(Ue.current=void 0,Ge.current&&(qe(!1),at(void 0)))}}let c=(0,Y.useCallback)(()=>{Ue.current?.abort(),Ue.current=void 0,qe(!1),at(void 0),Et(!1)},[]),q=(0,Y.useCallback)(K=>{if(pt.current)return pt.current;let L=new AbortController;_e.current=L,ie(!0);let E=K??[...new Set([...i.watchedLists,...e?[e]:[]])],Z=ce("sync.run",{lists:E},L.signal).then(U=>{if(L.signal.aborted)return;ue(U.errors.join(" \xB7 "));let de=E.filter(Be=>U.errors.some(vt=>vt.startsWith(Be+":")));Te(U.errors.length===0?[]:de.length>0?de:E),V(U.status),C(Be=>{let vt={...Be};for(let Ft of E){delete vt[Ft];let Ht=U.errors.find(ln=>ln.startsWith(Ft+":"));Ht&&(vt[Ft]=Ht)}return vt}),dt(U.status.lastSyncAt),je(U.status.pendingNew);let De=JSON.parse(Ke.current)[3]==="favorite";return U.fetched&&(!Fe.current.length||De)&&!it.current&&R(Be=>Be+1),U}).catch(U=>{L.signal.aborted||(ue(n(U)),Te(E))}).finally(()=>{_e.current===L&&(pt.current=void 0,_e.current=void 0,Ge.current&&ie(!1))});return pt.current=Z,Z},[e,i.watchedLists,n]);(0,Y.useEffect)(()=>{if(!i.autoSync)return;let K=!1;async function L(){pt.current&&await pt.current,K||await q()}L();let E=setInterval(()=>{document.hidden||q()},i.syncIntervalMinutes*6e4);return()=>{K=!0,clearInterval(E)}},[q,i.syncIntervalMinutes,i.autoSync]),(0,Y.useEffect)(()=>(Ge.current=!0,()=>{Ge.current=!1,_e.current?.abort(),Ue.current?.abort(),it.current?.abort()}),[]);let le=(0,Y.useRef)(Promise.resolve()),xe=(0,Y.useCallback)((K,L)=>(le.current=le.current.then(async()=>{let E=await ce("flags.set",{id:K,kind:"favorite",value:L});if(Ge.current){D(E.flags);for(let Z of pe.current.keys()){let[,U,,de]=JSON.parse(Z);(de==="favorite"||/is:(?:starred|favorite)/.test(U))&&pe.current.delete(Z)}/favorite|is:starred/.test(Ke.current)&&R(Z=>Z+1)}}).catch(E=>{Ge.current&&(F("flag"),he.current=()=>{xe(K,L)},re(n(E)))}),le.current),[n]),Ae=(0,Y.useCallback)((K,L=!0)=>{let E=(Array.isArray(K)?K:[K]).filter(Z=>Z.trim()!=="");return E.length===0?Promise.resolve():(D(Z=>{let U={...Z.read??{}},de=Date.now();for(let De of E){let Be=De.toLowerCase();L?U[Be]=de:delete U[Be]}return{...Z,read:U}}),ce("flags.set",{ids:E,kind:"read",value:L}).then(Z=>{if(!Ge.current)return;D(Z.flags);let[,U,,de]=JSON.parse(Ke.current);if(de!=="unread"&&/is:(?:unread|read)\b/i.test(U)){for(let De of pe.current.keys()){let[,Be,,vt]=JSON.parse(De);vt!=="unread"&&/is:(?:unread|read)\b/i.test(Be)&&pe.current.delete(De)}R(De=>De+1)}}).catch(Z=>{Ge.current&&re(n(Z))}))},[n]),$e=(0,Y.useCallback)(async()=>{try{let[K,L,E,Z]=JSON.parse(Ke.current),U=await ce("read.markAll",{...K?{list:K}:{},query:L??"",mode:E,readFilter:Z});if(!Ge.current)return;D(U.flags);for(let de of pe.current.keys()){let[,De,,Be]=JSON.parse(de);(Be==="unread"||/is:(?:unread|read)\b/i.test(De))&&pe.current.delete(de)}(Z==="unread"||/is:(?:unread|read)\b/i.test(L??""))&&R(de=>de+1)}catch(K){Ge.current&&re(n(K))}},[n]),ot=(0,Y.useCallback)((K,L)=>{let E=(Array.isArray(K)?K:[K]).filter(Z=>Z.trim()!=="");return E.length===0?Promise.resolve():(D(Z=>{let U={...Z.watch??{}},de=Date.now();for(let De of E){let Be=De.toLowerCase();L?U[Be]=de:delete U[Be]}return{...Z,watch:U}}),ce("flags.set",{ids:E,kind:"watch",value:L}).then(Z=>{if(!Ge.current)return;D(Z.flags);let[,,,U]=JSON.parse(Ke.current);if(U==="watch"){for(let de of pe.current.keys()){let[,,,De]=JSON.parse(de);De==="watch"&&pe.current.delete(de)}R(de=>de+1)}}).catch(Z=>{Ge.current&&re(n(Z))}))},[n]),Tt=(0,Y.useCallback)(K=>{pe.current.clear(),$([]),je(K.pendingNew),V(K),R(L=>L+1)},[]);async function Ct(K=!1){if(it.current||gt.current||Ue.current||Ke.current!==Ee)return!1;let L=new AbortController;it.current=L;try{let E=Le;if(K&&!E){let Z=await q(e?[e]:void 0);if(!Z||L.signal.aborted||Ke.current!==Ee||(E=Z.status.pendingNew,!E&&!Z.ok))return!1}return E&&await ce("sync.applyNew",{},L.signal),L.signal.aborted||Ke.current!==Ee?!1:!!await ct(!1,!0)}catch(E){return!L.signal.aborted&&Ke.current===Ee&&(F("new"),re(n(E))),!1}finally{it.current===L&&(it.current=void 0)}}function qt(K){K.hideBots!==i.hideBots&&pe.current.clear(),K.diffMode!==i.diffMode&&(g(K.diffMode),Vt({diffMode:K.diffMode})),K.listMode!==i.listMode&&(k(K.listMode),Vt({listMode:K.listMode})),a(K)}return{settings:i,bookmark:X,diffMode:I,setDiffMode:g,views:p,setViews:T,status:y,scopeErrors:G,remoteState:j,remoteLists:wt,applyQuery:Yt,retry:()=>S==="remote"?zt(!0):S==="new"?Ct():S==="flag"?he.current?.():ct(S==="older"),applySettings:qt,scope:e,setScope:r,filter:l,setFilter:s,query:u,draft:h,setDraft:f,mode:d,setMode:k,compact:b,setCompact:x,flags:P,favorite:xe,markRead:Ae,markAllRead:$e,watch:ot,cacheCleared:Tt,rows:N,loadedKey:Ze,selected:z,setSelected:Q,load:ct,more:ae,busy:J,error:ee,syncError:ge,failedLists:me,sync:q,syncing:O,lastSync:Re,pending:Le,showNew:Ct,searchArchive:zt,cancelSearch:c,searching:et,searchingList:Qt,remoteDone:mt,searchHistory:ft,listKey:Ee}}var we=require("react");var Jr=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function an(t){return Jr.map(n=>({id:n.id,scope:n.scope,text:t(n.zh,n.en),visible:!0}))}var m=require("react/jsx-runtime");function Jn({boot:t,knownLists:n=t.knownLists,box:i,t:a,close:e}){let[r,l]=(0,we.useState)(i.settings),[s,u]=(0,we.useState)("archives"),[o,h]=(0,we.useState)(""),[f,d]=(0,we.useState)(""),k=n.filter(w=>!r.watchedLists.includes(w)&&w.toLowerCase().includes(o.trim().toLowerCase())),[b,x]=(0,we.useState)(""),[P,D]=(0,we.useState)(!1),[N,$]=(0,we.useState)(""),[X,z]=(0,we.useState)(!1),[Q,I]=(0,we.useState)(),[g,p]=(0,we.useState)(),[T,y]=(0,we.useState)(),[V,G]=(0,we.useState)(!1),[C,j]=(0,we.useState)(()=>(i.settings.followUpPrompts??an(a)).map(w=>({...w}))),[A,S]=(0,we.useState)("mail"),[F,he]=(0,we.useState)(""),pe={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Fe=["mail","patch","discuss","series","thread","file"],Ce=(w,ee,re)=>(0,m.jsxs)("select",{value:JSON.stringify([w,ee]),onChange:ge=>{let[ue,me]=JSON.parse(ge.target.value);re(ue,me)},children:[(0,m.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(Q?.defaultSelection?" \xB7 "+Q.defaultSelection.model:"")}),ee&&!Q?.models.some(ge=>ge.provider===w&&ge.id===ee)&&(0,m.jsx)("option",{value:JSON.stringify([w,ee]),children:ee}),Q?.models.map(ge=>(0,m.jsxs)("option",{value:JSON.stringify([ge.provider,ge.id]),children:[ge.providerName," \xB7 ",ge.name]},ge.provider+"/"+ge.id))]});(0,we.useEffect)(()=>{if(s!=="reading")return;let w=new AbortController;return ce("models.list",{},w.signal).then(ee=>{w.signal.aborted||I(ee)}).catch(ee=>{w.signal.aborted||x(fe(ee,a))}),()=>w.abort()},[s]),(0,we.useEffect)(()=>{if(s!=="storage")return;let w=new AbortController;return ce("cache.stats",{},w.signal).then(ee=>{w.signal.aborted||p(ee)}).catch(ee=>{w.signal.aborted||x(fe(ee,a))}),()=>w.abort()},[s]);let oe=(w,ee)=>l(re=>({...re,[w]:ee}));function R(){let w=F.trim();if(w==="")return;let ee="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);j(re=>[...re,{id:ee,scope:A,text:w,visible:!0}]),he("")}function J(w){let ee=w.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(ee)){x(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!r.watchedLists.includes(ee)){if(r.watchedLists.length>=20){x(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}oe("watchedLists",[...r.watchedLists,ee])}h(""),d(""),x("")}async function se(){D(!0),x("");try{let w=C.map(re=>({...re,text:re.text.trim()})).filter(re=>re.text!==""),ee=await ce("settings.update",{settings:{...r,followUpPrompts:w}});i.applySettings(ee.settings),e()}catch(w){x(fe(w,a))}finally{D(!1)}}async function ae(w){z(!0),$("");try{let ee=await ce("providers.probe",{providerId:w,config:r});$(ee.probe.message)}catch(ee){$(fe(ee,a))}finally{z(!1)}}async function Me(w){let ee=w==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):w==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(ee)){y(w),x("");try{let re=await ce("cache.clear",{scope:w});p(re.cache),w!=="ai"&&i.cacheCleared(re.sync)}catch(re){x(fe(re,a))}finally{y(void 0)}}}async function Ze(){G(!0),x("");try{await ce("data.open")}catch(w){x(fe(w,a))}finally{G(!1)}}return(0,m.jsxs)(jt,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:a("\u5173\u95ED","Close"),close:e,children:[(0,m.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["prompts",a("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([w,ee])=>(0,m.jsx)("button",{"aria-pressed":s===w,onClick:()=>u(w),children:ee},w))}),(0,m.jsxs)("div",{className:"kp-form",children:[s==="archives"&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)("div",{className:"kp-archive-picker",children:[(0,m.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,m.jsx)("input",{value:o,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:w=>{h(w.target.value),d("")},onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&o.trim()&&(w.preventDefault(),J(o))}})]}),(0,m.jsxs)("div",{className:"kp-input-pair",children:[(0,m.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:f,disabled:!k.length,onChange:w=>d(w.target.value),children:[(0,m.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(w=>(0,m.jsx)("option",{value:w,children:w},w))]}),(0,m.jsx)("button",{onClick:()=>J(f||o),disabled:!f&&!o.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!r.watchedLists.length&&(0,m.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,m.jsx)("ul",{className:"kp-subscriptions",children:r.watchedLists.map(w=>(0,m.jsxs)("li",{children:[(0,m.jsx)(W,{name:"inbox"}),(0,m.jsx)("span",{children:w}),(0,m.jsx)("button",{"data-tooltip":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+w,onClick:()=>oe("watchedLists",r.watchedLists.filter(ee=>ee!==w)),children:(0,m.jsx)(W,{name:"close",size:14})})]},w))}),(0,m.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,m.jsx)("input",{type:"number",min:"1",max:"1440",value:r.syncIntervalMinutes,onChange:w=>oe("syncIntervalMinutes",Number(w.target.value))})]}),(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.autoSync,onChange:w=>oe("autoSync",w.target.checked)}),a("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),s==="reading"&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,m.jsxs)("select",{value:r.locale,onChange:w=>oe("locale",w.target.value),children:[(0,m.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,m.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,m.jsx)("option",{value:"en",children:"English"})]})]}),(0,m.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,m.jsxs)("select",{value:r.aiLanguage,onChange:w=>oe("aiLanguage",w.target.value),children:[(0,m.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,m.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,m.jsx)("option",{value:"en",children:"English"})]})]}),(0,m.jsxs)("div",{className:"kp-settings-group",children:[(0,m.jsx)("h4",{children:a("AI \u89E3\u8BFB","AI analysis")}),(0,m.jsxs)("label",{children:[a("\u89E3\u8BFB\u6A21\u578B","Analysis model"),Ce(r.aiProvider,r.aiModel,(w,ee)=>l(re=>({...re,aiProvider:w,aiModel:ee})))]}),(0,m.jsxs)("label",{children:[a("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,m.jsxs)("select",{value:r.aiReasoningEffort,onChange:w=>oe("aiReasoningEffort",w.target.value),children:[(0,m.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,m.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,m.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,m.jsxs)("label",{children:[a("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,m.jsxs)("select",{value:String(r.aiContextBudget),onChange:w=>oe("aiContextBudget",Number(w.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(r.aiContextBudget)&&(0,m.jsxs)("option",{value:String(r.aiContextBudget),children:[Math.round(r.aiContextBudget/1e3),"k tokens"]}),(0,m.jsx)("option",{value:"8000",children:"8k tokens"}),(0,m.jsx)("option",{value:"16000",children:"16k tokens"}),(0,m.jsx)("option",{value:"24000",children:"24k tokens"}),(0,m.jsx)("option",{value:"48000",children:"48k tokens"}),(0,m.jsx)("option",{value:"80000",children:"80k tokens"}),(0,m.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,m.jsxs)("div",{className:"kp-settings-group",children:[(0,m.jsx)("h4",{children:a("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,m.jsxs)("label",{children:[a("\u7FFB\u8BD1\u6A21\u578B","Translation model"),Ce(r.translationProvider,r.translationModel,(w,ee)=>l(re=>({...re,translationProvider:w,translationModel:ee})))]}),(0,m.jsxs)("label",{children:[a("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,m.jsxs)("select",{value:r.translationReasoningEffort,onChange:w=>oe("translationReasoningEffort",w.target.value),children:[(0,m.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,m.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,m.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]})]}),(0,m.jsxs)("div",{className:"kp-settings-group",children:[(0,m.jsx)("h4",{children:a("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,m.jsxs)("label",{children:[a("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,m.jsxs)("select",{value:r.listMode,onChange:w=>oe("listMode",w.target.value),children:[(0,m.jsx)("option",{value:"topic",children:a("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,m.jsx)("option",{value:"mail",children:a("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,m.jsx)("option",{value:"patch",children:a("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,m.jsxs)("label",{children:[a("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,m.jsxs)("select",{value:r.diffMode,onChange:w=>oe("diffMode",w.target.value),children:[(0,m.jsx)("option",{value:"unified",children:a("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,m.jsx)("option",{value:"split",children:a("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,m.jsxs)("label",{children:[a("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,m.jsx)("input",{type:"number",min:"20",max:"200",value:r.pageSize,onChange:w=>oe("pageSize",Number(w.target.value))})]}),(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.markReadOnOpen,onChange:w=>oe("markReadOnOpen",w.target.checked)}),a("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.hideBots,onChange:w=>oe("hideBots",w.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.loadRemoteImages,onChange:w=>oe("loadRemoteImages",w.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),s==="network"&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(w=>{let ee=i.status.cursors[w];return(0,m.jsxs)("li",{children:[(0,m.jsx)("b",{children:w})," ",(0,m.jsx)("span",{children:ee?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,m.jsx)("small",{children:i.scopeErrors[w]||(ee?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(ee.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},w)})}),(0,m.jsxs)("details",{children:[(0,m.jsx)(Qe,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,m.jsxs)("div",{className:"kp-form",children:[(0,m.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,m.jsxs)("select",{value:r.primarySource,onChange:w=>oe("primarySource",w.target.value),children:[(0,m.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,m.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,m.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,m.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,m.jsxs)("select",{value:r.fallbackSource,onChange:w=>oe("fallbackSource",w.target.value),children:[(0,m.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,m.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,m.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,m.jsxs)("label",{children:["HTTP URL",(0,m.jsx)("input",{type:"url",value:r.http.baseUrl,onChange:w=>oe("http",{...r.http,baseUrl:w.target.value})})]}),(0,m.jsxs)("label",{children:["NNTP",(0,m.jsx)("input",{value:r.nntp.host,onChange:w=>oe("nntp",{...r.nntp,host:w.target.value})})]}),(0,m.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,m.jsx)("input",{type:"number",min:"1",max:"65535",value:r.nntp.port,onChange:w=>oe("nntp",{...r.nntp,port:Number(w.target.value)})})]}),(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.nntp.tls,onChange:w=>oe("nntp",{...r.nntp,tls:w.target.checked})}),"TLS"]}),(0,m.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(w=>(0,m.jsxs)("button",{disabled:X,onClick:()=>ae("lore-"+w),children:[a("\u6D4B\u8BD5 ","Test "),w.toUpperCase()]},w))}),N&&(0,m.jsx)("p",{role:"status",children:N})]})]})]}),s==="prompts"&&(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)("label",{className:"kp-check",children:[(0,m.jsx)("input",{type:"checkbox",checked:r.showFollowUpSuggestions,onChange:w=>oe("showFollowUpSuggestions",w.target.checked)}),a("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,m.jsx)("p",{className:"kp-muted",children:a("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,m.jsxs)("div",{className:"kp-prompt-add",children:[(0,m.jsx)("select",{"aria-label":a("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:A,onChange:w=>S(w.target.value),children:Fe.map(w=>(0,m.jsx)("option",{value:w,children:a(...pe[w])},w))}),(0,m.jsx)("input",{value:F,maxLength:240,"aria-label":a("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:a("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:w=>he(w.target.value),onKeyDown:w=>{w.key==="Enter"&&!w.nativeEvent.isComposing&&F.trim()&&(w.preventDefault(),R())}}),(0,m.jsx)("button",{type:"button",disabled:!F.trim(),onClick:R,children:a("\u6DFB\u52A0","Add")})]}),(0,m.jsx)("div",{className:"kp-prompt-groups",children:Fe.map(w=>{let ee=C.filter(re=>re.scope===w);return(0,m.jsxs)("section",{className:"kp-prompt-group",children:[(0,m.jsxs)("h4",{children:[a(...pe[w]),(0,m.jsxs)("small",{children:[ee.filter(re=>re.visible).length,"/",ee.length]})]}),ee.length===0&&(0,m.jsx)("p",{className:"kp-muted",children:a("\u6682\u65E0\u9884\u8BBE","No prompts")}),ee.map(re=>(0,m.jsxs)("div",{className:"kp-prompt-row",children:[(0,m.jsx)("input",{type:"checkbox",checked:re.visible,"aria-label":a("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:ge=>j(ue=>ue.map(me=>me.id===re.id?{...me,visible:ge.target.checked}:me))}),(0,m.jsx)("input",{value:re.text,maxLength:240,"aria-label":a("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:ge=>j(ue=>ue.map(me=>me.id===re.id?{...me,text:ge.target.value}:me))}),(0,m.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":a("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":a("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+re.text,onClick:()=>j(ge=>ge.filter(ue=>ue.id!==re.id)),children:(0,m.jsx)(W,{name:"trash",size:14})})]},re.id))]},w)})}),(0,m.jsxs)("div",{className:"kp-prompt-actions",children:[(0,m.jsx)("span",{className:"kp-muted",children:a("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,m.jsx)("button",{type:"button",onClick:()=>j(an(a)),children:a("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),s==="storage"&&(0,m.jsx)(m.Fragment,{children:g?(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:V,"aria-label":a("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+g.dataDir,onClick:()=>{Ze()},children:[(0,m.jsx)(W,{name:"files",size:14}),(0,m.jsx)("span",{children:g.dataDir})]}),(0,m.jsxs)("dl",{className:"kp-cache-stats",children:[(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,m.jsx)("dd",{children:g.mailCount})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,m.jsxs)("dd",{children:[g.rawCount," \xB7 ",Jt(g.rawBytes)]})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,m.jsx)("dd",{children:Jt(g.parsedBytes)})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,m.jsxs)("dd",{children:[g.aiCount," \xB7 ",Jt(g.aiBytes)]})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,m.jsx)("dd",{children:g.favorites})]}),(0,m.jsxs)("div",{children:[(0,m.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,m.jsx)("dd",{children:Jt(g.totalBytes)})]})]}),(0,m.jsxs)("div",{className:"kp-cache-actions",children:[(0,m.jsx)("button",{type:"button",disabled:!!T,onClick:()=>{Me("ai")},children:T==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,m.jsx)("button",{type:"button",disabled:!!T,onClick:()=>{Me("mails")},children:T==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,m.jsx)("button",{type:"button",className:"kp-danger",disabled:!!T,onClick:()=>{Me("all")},children:T==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,m.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,m.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),b&&(0,m.jsx)("p",{className:"kp-notice",role:"alert",children:b}),(0,m.jsxs)("footer",{children:[(0,m.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,m.jsx)("button",{className:"kp-primary",onClick:se,disabled:P||!r.watchedLists.length||r.syncIntervalMinutes<1||r.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function Xn({box:t,t:n,close:i}){let a=nn(t.draft),[e,r]=(0,we.useState)(a.text),[l,s]=(0,we.useState)(a.author),[u,o]=(0,we.useState)(a.type),[h,f]=(0,we.useState)(a.since),[d,k]=(0,we.useState)(t.scope),[b,x]=(0,we.useState)(t.filter),[P,D]=(0,we.useState)(t.mode),{views:N,setViews:$}=t,[X,z]=(0,we.useState)(""),[Q,I]=(0,we.useState)(""),g=mn({text:e,author:l,type:u,since:h});function p(){t.setMode(P),t.applyQuery(g),t.setScope(d),t.setFilter(b),i()}async function T(){try{let y=await ce("views.save",{name:X,query:g||"since:1970-01-01",mode:P,scope:d,readFilter:b});Ne("view/"+y.view.id,{scope:d,readFilter:b,query:g}),$(rn(y.views)),z("")}catch(y){I(fe(y,n))}}return(0,m.jsxs)(jt,{title:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:n("\u5173\u95ED","Close"),close:i,children:[(0,m.jsxs)("div",{className:"kp-form",children:[(0,m.jsxs)("label",{children:[n("\u663E\u793A\u65B9\u5F0F","Group by"),(0,m.jsxs)("select",{value:P,onChange:y=>D(y.target.value),children:[(0,m.jsx)("option",{value:"topic",children:n("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,m.jsx)("option",{value:"mail",children:n("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,m.jsx)("option",{value:"patch",children:n("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,m.jsxs)("details",{open:!!e,children:[(0,m.jsx)(Qe,{children:n("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,m.jsxs)("label",{children:[n("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,m.jsx)("input",{value:e,onChange:y=>r(y.target.value)})]})]}),(0,m.jsxs)("label",{children:[n("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,m.jsx)("input",{value:l,onChange:y=>s(y.target.value)})]}),(0,m.jsxs)("div",{className:"kp-two",children:[(0,m.jsxs)("label",{children:[n("\u7C7B\u578B","Type"),(0,m.jsxs)("select",{value:u,onChange:y=>o(y.target.value),children:[(0,m.jsx)("option",{value:"",children:n("\u5168\u90E8","All")}),(0,m.jsx)("option",{value:"patch",children:"Patch"}),(0,m.jsx)("option",{value:"rfc",children:"RFC"}),(0,m.jsx)("option",{value:"pull",children:"Pull request"}),(0,m.jsx)("option",{value:"discuss",children:n("\u8BA8\u8BBA","Discussion")})]})]}),(0,m.jsxs)("label",{children:[n("\u65F6\u95F4\u8303\u56F4","Date range"),(0,m.jsxs)("select",{value:h,onChange:y=>f(y.target.value),children:[(0,m.jsx)("option",{value:"",children:n("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(y=>(0,m.jsx)("option",{value:y+"d",children:n("\u8FC7\u53BB "+y+" \u5929","Last "+y+" days")},y))]})]})]}),(0,m.jsxs)("details",{children:[(0,m.jsxs)(Qe,{children:[n("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",N.length]}),!N.length&&(0,m.jsx)("p",{className:"kp-muted",children:n("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,m.jsx)("ul",{className:"kp-subscriptions",children:N.map(y=>(0,m.jsxs)("li",{children:[(0,m.jsx)("button",{onClick:()=>{let V=nn(y.query);r(V.text),s(V.author),o(V.type),f(V.since),k(y.scope??""),x(y.readFilter??"all"),y.mode&&D(y.mode)},children:y.name}),(0,m.jsx)("button",{"data-tooltip":n("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":n("\u5220\u9664\u89C6\u56FE ","Delete view ")+y.name,onClick:async()=>{try{let V=await ce("views.remove",{id:y.id});$(rn(V.views)),Ne("view/"+y.id,{})}catch(V){I(fe(V,n))}},children:(0,m.jsx)(W,{name:"trash",size:14})})]},y.id))}),(0,m.jsxs)("label",{children:[n("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,m.jsxs)("span",{className:"kp-input-pair",children:[(0,m.jsx)("input",{value:X,placeholder:n("\u89C6\u56FE\u540D\u79F0","View name"),onChange:y=>z(y.target.value)}),(0,m.jsx)("button",{onClick:T,disabled:!X.trim(),children:n("\u4FDD\u5B58","Save")})]})]})]}),Q&&(0,m.jsx)("p",{className:"kp-notice",children:Q})]}),(0,m.jsxs)("footer",{children:[(0,m.jsx)("button",{onClick:()=>{r(""),s(""),o(""),f(""),D("topic"),k(""),x("all")},children:n("\u91CD\u7F6E","Reset")}),(0,m.jsx)("button",{className:"kp-primary",onClick:p,children:n("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var nt=require("react");function Ln(t,n=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,n-t*864e5),to:n}}var Xr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Ut(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(n=>!Xr.has(n)&&!/^v?\d+$/.test(n)))]}function er(t,n){let i=new Set(Ut([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),a=n.flatMap(Ut).filter(r=>i.has(r)),e=(t.files??[]).map(r=>r.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Ut);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Ut(t.baseSubject)])].slice(0,7)}function tr(t,n,i,a,e,r){let{from:l,to:s}=Ln(a,e),u=t.id.toLowerCase(),o=new Set([u,...(t.references||[]).map(k=>k.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),h=new Set(t.files||[]),f=new Set(Ut(t.baseSubject)),d=new Map;for(let k of n){let b=k.id.toLowerCase();if(!b||b===u||!Number.isFinite(k.date)||k.date<l||k.date>s)continue;let x=new Set(Ut(k.baseSubject+" "+(k.excerpt||""))),P=[...f].filter(z=>x.has(z)).length,D=r.filter(z=>x.has(z)),N=i.get(b);if(!N&&[...k.references||[],k.inReplyTo||"",k.id].some(z=>o.has(z.toLowerCase()))&&(N="thread"),!N&&t.seriesKey&&t.seriesKey===k.seriesKey&&(N="series"),!N&&k.files?.some(z=>h.has(z))&&(N="files"),!N&&f.size&&t.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(N="subject"),!N&&(P>=2||D.some(z=>/[_\d]/.test(z))&&(P||D.length>=2))&&(N="terms"),!N)continue;let $={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[N]+Math.min(P,8),X=d.get(b);(!X||X.score<$||X.score===$&&!X.source.mail.excerpt&&k.excerpt)&&d.set(b,{source:{mail:k,reason:N},score:$})}return[...d.values()].sort((k,b)=>b.score-k.score||b.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(b.source.mail.id)).map(k=>k.source)}var Pe=require("react");function yt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function _t(t){let n;try{n=new URL(t)}catch{return}if(n.protocol!=="https:"&&n.protocol!=="http:"||n.hostname!=="lore.kernel.org")return;let i=n.pathname.split("/").filter(Boolean);if(i.length<2)return;i.shift(),i[i.length-1]?.toLowerCase()==="raw"&&i.pop();let a="";try{a=decodeURIComponent(i.join("/"))}catch{return}let e=a.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(e==="")return;let r=/^#([pl])(\d+)/i.exec(n.hash);return{id:e,...r?{anchor:{kind:r[1].toUpperCase(),value:Number(r[2])}}:{}}}function ea(t){let n=t.trim();if(/^https?:\/\//i.test(n)||/^mailto:/i.test(n))return n}function ta(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function nr(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Pt(t,n="",i={}){let a=[],e=t,r=0,l,s=o=>{o!==""&&(a.push(o),o.trim()!==""&&(l=void 0))},u=()=>{let o=a[a.length-1];if(typeof o!="string")return;let h=o.replace(/\s+$/,"");h===""?a.pop():a[a.length-1]=h};for(;e.length>0;){let o=/`([^`]+)`/.exec(e),h=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(e),f=/\*\*([^*]+)\*\*/.exec(e),d=/(?:^|[^*])\*([^*\n]+)\*/.exec(e),k=[];if(o&&k.push({start:o.index,len:o[0].length,type:"code",match:o}),h&&k.push({start:h.index,len:h[0].length,type:"link",match:h}),f&&k.push({start:f.index,len:f[0].length,type:"bold",match:f}),d){let P=d[0].startsWith("*")?d.index:d.index+1,D=d[0].replace(/^[^*]/,"");k.push({start:P,len:D.length,type:"italic",match:{...d,0:D}})}if(k.length===0){s(e);break}k.sort((P,D)=>P.start-D.start||P.len-D.len);let b=k[0];s(e.slice(0,b.start));let x=`${n}-${r++}`;if(b.type==="code")a.push((0,Pe.createElement)("code",{key:x},b.match[1])),l=void 0;else if(b.type==="link"){let P=ea(b.match[2]);if(P!==void 0){let D=i.enabled?_t(P):void 0;D&&ta(b.match[1])?l!==P&&(u(),a.push((0,Pe.createElement)("a",{key:x,href:P,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":i.title?.(D)??nr(D),"aria-label":i.title?.(D)??P},nr(D))),l=P):(a.push((0,Pe.createElement)("a",{key:x,href:P,target:"_blank",rel:"noopener noreferrer nofollow"},...Pt(b.match[1],x,i))),l=void 0)}else a.push(b.match[1])}else b.type==="bold"?(a.push((0,Pe.createElement)("strong",{key:x},...Pt(b.match[1],x,i))),l=void 0):b.type==="italic"&&(a.push((0,Pe.createElement)("em",{key:x},...Pt(b.match[1],x,i))),l=void 0);e=e.slice(b.start+b.len)}return a}function Nn(t,n={}){let i=t.replace(/\r\n?/g,`
`).split(`
`),a=[],e=0,r=0;for(;e<i.length;){let l=i[e];if(l.trim()===""){e+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(s!==null){let f=[];for(e+=1;e<i.length&&!/^```\s*$/.test(i[e].trim());)f.push(i[e]),e+=1;e<i.length&&(e+=1),a.push((0,Pe.createElement)("pre",{key:`code-${r++}`},(0,Pe.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},f.join(`
`))));continue}let u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){a.push((0,Pe.createElement)(`h${u[1].length}`,{key:`h-${r++}`},...Pt(u[2],`h${r}`,n))),e+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){a.push((0,Pe.createElement)("hr",{key:`hr-${r++}`})),e+=1;continue}if(/^>\s?/.test(l)){let f=[];for(;e<i.length&&/^>\s?/.test(i[e]);)f.push(i[e].replace(/^>\s?/,"")),e+=1;a.push((0,Pe.createElement)("blockquote",{key:`q-${r++}`},...Nn(f.join(`
`),n)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let f=/^\s*\d+[.)]\s+/.test(l),d=[];for(;e<i.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);){let k=i[e].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),b=`li-${r++}`,x=[];for(e+=1;e<i.length&&/^\s{2,}/.test(i[e])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[e]);)x.push(i[e].replace(/^\s{2,}/,"")),e+=1;d.push((0,Pe.createElement)("li",{key:b},...Pt(k,b,n),...x.length>0?[(0,Pe.createElement)(Pe.Fragment,{key:`${b}-n`},...Nn(x.join(`
`),n))]:[]))}a.push((0,Pe.createElement)(f?"ol":"ul",{key:`list-${r++}`},...d));continue}if(/^\s*\|.*\|\s*$/.test(l)&&e+1<i.length&&/^\s*\|[\s:|-]+\|\s*$/.test(i[e+1])){let f=l.trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());e+=2;let d=[];for(;e<i.length&&/^\s*\|.*\|\s*$/.test(i[e]);){let k=i[e].trim().replace(/^\||\|$/g,"").split("|").map(b=>b.trim());d.push((0,Pe.createElement)("tr",{key:`tr-${r++}`},...k.map((b,x)=>(0,Pe.createElement)("td",{key:x},...Pt(b,`td-${r}-${x}`,n))))),e+=1}a.push((0,Pe.createElement)("table",{key:`table-${r++}`},(0,Pe.createElement)("thead",null,(0,Pe.createElement)("tr",null,...f.map((k,b)=>(0,Pe.createElement)("th",{key:b},...Pt(k,`th-${b}`,n))))),(0,Pe.createElement)("tbody",null,...d)));continue}let o=[];for(;e<i.length&&i[e].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(i[e]);)o.push(i[e]),e+=1;o.length||o.push(i[e++]);let h=`p-${r++}`;a.push((0,Pe.createElement)("p",{key:h},...Pt(o.join(`
`),h,n)))}return a}function fn({text:t,className:n="",citations:i=!1,citationTitle:a}){return t?(0,Pe.createElement)("div",{className:`lr-md ${n}`.trim()},...Nn(t,{enabled:i,title:a})):null}var ze=require("react/jsx-runtime"),rr={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function ar({data:t,lists:n,language:i,locale:a,budget:e,t:r,open:l}){let[s,u]=(0,nt.useState)(()=>String(We("timeline-days",7))),[o,h]=(0,nt.useState)(!1),[f,d]=(0,nt.useState)(""),[k,b]=(0,nt.useState)(""),[x,P]=(0,nt.useState)([]),[D,N]=(0,nt.useState)(0),[$,X]=(0,nt.useState)([]),[z,Q]=(0,nt.useState)(""),[I,g]=(0,nt.useState)(""),p=(0,nt.useRef)();(0,nt.useEffect)(()=>()=>p.current?.abort(),[]);let T=Number(s),y=Number.isSafeInteger(T)&&T>=1;async function V(){if(!y||p.current)return;let C=new AbortController;p.current=C;let j=Date.now(),A=Ln(T,j),S=t.mail??t.summary,F=[...new Set([S.list,...n].filter(Boolean))],he=new Map,pe=[];function Fe(J,se){for(let ae of J)he.set(ae.id.toLowerCase(),se),pe.push(ae)}function Ce(J){C.signal.aborted||P(se=>[...se,J])}function oe(){C.signal.throwIfAborted()}async function R(J,se){let ae="";if(await Bt(J,{onDelta:Me=>{C.signal.aborted||se(Me)},onError:Me=>{ae=Me.message||r("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},C.signal),oe(),ae)throw Error(ae)}Ne("timeline-days",T),h(!0),d(r("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),Q(""),X([]),N(0),P([]),b(""),g(Lt(A.from,a)+" \u2014 "+Lt(A.to,a));try{Fe(t.thread?.flat.map(O=>O.summary)??[],"thread"),Fe(t.seriesParts??[],"series");for(let O of t.revisions?.items??[])he.set(O.id.toLowerCase(),"revision"),pe.push({...S,id:O.id,date:O.date,subject:O.subject,baseSubject:O.subject,fromName:O.author,excerpt:void 0,files:void 0});let J="";try{await R({mailId:S.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},O=>{J+=O})}catch{oe(),Ce(r("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let se=[];try{let O=JSON.parse(J.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(O)&&(se=O.filter(ie=>typeof ie=="string"))}catch{}let ae=er(S,se),Me="since:"+new Date(A.from).toISOString().slice(0,10),Ze=ae.map(O=>"subject:"+O),w=[...Ze,...(S.files||[]).slice(0,3).map(O=>'path:"'+O.replace(/["()]/g," ")+'"')],ee=O=>O.map(ie=>"("+Me+" "+ie+")").join(" OR ");if(d(r("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),w.length)try{let O;for(let ie=0;ie<3;ie++){let Le=await ce("list.query",{mode:"mail",limit:200,query:ee(w),cursor:O,includeNew:!0,loadOlder:!1},C.signal);oe();for(let je of Le.items)je.kind==="mail"&&pe.push(je.summary);if(Le.items.length<200||!Le.nextCursor||O===Le.nextCursor)break;O=Le.nextCursor}}catch(O){oe(),Ce(r("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+fe(O,r))}try{let O=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await ce("thread.load",{id:S.id,fetchRemote:!0},C.signal);oe(),Fe(O.thread?.flat.map(ie=>ie.summary)??[],"thread"),O.error&&Ce(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+O.error)}catch(O){oe(),Ce(r("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+fe(O,r))}if(Ze.length)for(let O of F){d(r("\u6B63\u5728\u68C0\u7D22 ","Searching ")+O+"\u2026");try{let ie=0;for(let Le=0;Le<2;Le++){let je=await ce("search.remote",{lists:[O],query:ee(Ze),limit:100,offset:ie},C.signal);if(oe(),pe.push(...je.items.map(Re=>Re.summary)),je.error){Ce(O+" \xB7 "+je.error);break}if(je.nextOffset===void 0||je.nextOffset<=ie)break;Le===1&&Ce(O+" \xB7 "+r("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ie=je.nextOffset}}catch(ie){oe(),Ce(O+" \xB7 "+fe(ie,r))}}oe();let re=tr(S,pe,he,T,j,ae);N(re.length);for(let O of re.filter(ie=>!ie.mail.excerpt?.trim()).slice(0,4))try{let ie=await lt({id:O.mail.id,fetch:!0},C.signal);if(oe(),ie.mail){let Le=ie.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(je=>!/^>|^Signed-off-by:|^-- $/.test(je)).join(" ").trim();O.mail={...O.mail,excerpt:Le.slice(0,350)}}}catch{oe()}let ge=Math.min(19e3,Math.floor((e||24e3)*.24)),ue=0,me=[],Te=O=>JSON.stringify({date:new Date(O.mail.date).toISOString(),id:O.mail.id,from:O.mail.fromName,subject:O.mail.subject,relation:O.reason,excerpt:(O.mail.excerpt||"").slice(0,350)});for(let O of re){let ie=Te(O).length+1;if(!(ie+ue>ge)&&(me.push(O),ue+=ie,me.length===16))break}if(me.sort((O,ie)=>O.mail.date-ie.mail.date||O.mail.id.localeCompare(ie.mail.id)),X(me),!me.length){d(r("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}d(r("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await R({mailId:S.id,action:"custom",scope:"selection",language:i,selectionText:me.map(Te).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(A.from).toISOString()+" to "+new Date(j).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},O=>Q(ie=>ie+O)),d("")}catch(J){C.signal.aborted||(b(fe(J,r)),d(""))}finally{p.current===C&&(p.current=void 0,C.signal.aborted||h(!1))}}function G(){p.current?.abort(),p.current=void 0,h(!1),d(r("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,ze.jsxs)("section",{className:"kp-timeline",children:[(0,ze.jsxs)("form",{className:"kp-tools",onSubmit:C=>{C.preventDefault(),V()},children:[(0,ze.jsxs)("label",{children:[r("\u6700\u8FD1","Last")," ",(0,ze.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:o,value:s,"aria-label":r("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:C=>u(C.target.value)})," ",r("\u5929","days")]}),(0,ze.jsxs)("button",{type:"submit",disabled:o||!y,children:[(0,ze.jsx)(W,{name:"search"}),r("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),o&&(0,ze.jsx)("button",{type:"button",onClick:G,children:r("\u505C\u6B62","Stop")})]}),(0,ze.jsx)("small",{children:I||r("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),f&&(0,ze.jsx)("p",{role:"status",children:f}),k&&(0,ze.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!x.length&&(0,ze.jsxs)("details",{children:[(0,ze.jsxs)(Qe,{children:[r("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",x.length,")"]}),x.map((C,j)=>(0,ze.jsx)("p",{children:C},j))]}),z&&(0,ze.jsx)("div",{onClick:C=>{let j=C.target.closest("a");if(!j)return;let A=_t(j.href);if(!A)return;let S=yt(A.id),F=$.find(he=>yt(he.mail.id)===S);F&&(C.preventDefault(),l(F.mail.id,F.mail.subject))},children:(0,ze.jsx)(fn,{text:z,citations:!0,citationTitle:()=>r("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!$.length&&(0,ze.jsxs)("div",{className:"kp-related",children:[(0,ze.jsxs)("h4",{children:[r("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",$.length," / ",D]}),$.map(({mail:C,reason:j})=>(0,ze.jsxs)("button",{onClick:()=>l(C.id,C.baseSubject),children:[(0,ze.jsx)("time",{children:Lt(C.date,a)}),(0,ze.jsx)("span",{children:C.baseSubject}),(0,ze.jsx)("small",{children:r(rr[j][0],rr[j][1])})]},C.id))]})]})}var ve=require("react");function Dt(t){let n=t.bodyText.replace(/\r\n?/g,`
`),a=(t.patch.files.length?n.split(/^(?:diff --git |--- a\/)/m)[0]:n).split(`
`),e=[];for(let r=0;r<a.length;){if(!a[r].trim()||/^---\s*$/.test(a[r])){r++;continue}let l=a[r];if(/^--\s*$/.test(l)){e.push({kind:"signature",text:a.slice(r+1).join(`
`).trim()});break}let s="prose";/^>/.test(l)?s="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?s="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?s="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?s="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(s="code");let u=r++;for(;r<a.length&&a[r].trim();){let o=a[r];if(/^---?\s*$/.test(o)||s==="quote"!==/^>/.test(o)||s==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(o)||s==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(o))break;r++}e.push({kind:s,text:a.slice(u,r).join(`
`)})}return e}var rt=require("react");var ra=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),aa=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),ia={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function Sn(t,n=!0){let i=t.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||n&&i.startsWith("mailto:"))}function ir(t,n){let i=0,a=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let r=document.implementation.createHTMLDocument("sanitized"),l=(u,o)=>{if(u.nodeType===Node.TEXT_NODE){o.appendChild(r.createTextNode(u.textContent??""));return}if(u.nodeType!==Node.ELEMENT_NODE)return;let h=u,f=h.tagName.toLowerCase();if(aa.has(f))return;if(f==="img"){a+=1;let b=h.getAttribute("src")??"",x=h.getAttribute("alt")??"",P=/^https?:\/\//i.test(b.trim());if(!n.allowRemoteImages||!Sn(b,!1)||!P){i+=1;let N=r.createElement("span");N.setAttribute("class","lr-img-blocked"),N.textContent=n.blockedLabel(x),o.appendChild(N);return}let D=r.createElement("img");D.setAttribute("src",b.trim()),D.setAttribute("alt",x.slice(0,200)),D.setAttribute("loading","lazy"),D.setAttribute("referrerpolicy","no-referrer"),o.appendChild(D);return}if(!ra.has(f)){for(let b of Array.from(h.childNodes))l(b,o);return}let d=r.createElement(f),k=ia[f];if(k!==void 0)for(let b of Array.from(h.attributes)){let x=b.name.toLowerCase();if(!x.startsWith("on")&&k.has(x)){if(x==="href"||x==="src"){f==="a"&&Sn(b.value,!0)&&d.setAttribute("href",b.value.trim()),f==="img"&&Sn(b.value,!1)&&d.setAttribute("src",b.value.trim());continue}if(x==="colspan"||x==="rowspan"||x==="span"||x==="start"){let P=Number(b.value);Number.isFinite(P)&&P>=1&&P<=100&&d.setAttribute(x,String(Math.floor(P)));continue}d.setAttribute(x,b.value.slice(0,500))}}f==="a"&&d.getAttribute("href")!==void 0&&(d.setAttribute("target","_blank"),d.setAttribute("rel","noopener noreferrer nofollow"));for(let b of Array.from(h.childNodes))l(b,d);o.appendChild(d)},s=e.body;if(s!==null)for(let u of Array.from(s.childNodes))l(u,r.body);return{html:r.body?.innerHTML??"",blockedImages:i,totalImages:a}}var H=require("react/jsx-runtime");function on(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((n,i)=>{if(!/^https?:\/\//.test(n))return n;let a=n.replace(/[.,;]+$/,"");return(0,H.jsxs)("span",{children:[(0,H.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),n.slice(a.length)]},i)})}function oa({text:t}){let n=new Map,i,a;return(0,H.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((e,r)=>{let l=e.match(/^(?:> ?)+/)?.[0]||"",s=l.split(">").length-1,u=e.slice(l.length);for(let d of n.keys())d>s&&n.delete(d);i!==void 0&&s<i&&(i=void 0),/^--\s*$/.test(u)&&(i=s),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(u)&&(a=s),a!==void 0&&(s<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(u))&&(a=void 0);let o=u.trimStart().match(/^(`{3,}|~{3,})/)?.[1],h=n.get(s);h&&u.trim().startsWith(h)?n.delete(s):!h&&o&&n.set(s,o);let f=!!(h||o)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(u)||/[;{}]\s*$/.test(u);return(0,H.jsxs)(rt.Fragment,{children:[r>0&&`
`,l,f?(0,H.jsx)("span",{translate:"no",children:on(u)}):u.split(/(`[^`]+`)/).map((d,k)=>d.startsWith("`")?(0,H.jsx)("code",{children:d},k):(0,H.jsx)(rt.Fragment,{children:on(d)},k))]},r)})})}function or({mail:t,images:n,t:i,matches:a}){let e=(0,rt.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?ir(t.bodyHtml,{allowRemoteImages:n,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,n,i]);return e?(0,H.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,H.jsx)("div",{className:"kp-prose",children:Dt(t).map((r,l)=>{let s=on(r.text);return r.kind==="quote"||r.kind==="signature"?(0,H.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,H.jsx)(Qe,{children:r.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),r.kind==="quote"&&(0,H.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:a?.map((u,o)=>u.index===l&&(0,H.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":o,children:[(0,H.jsx)(W,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",u.location.path,":",u.location.line]},o))}),r.kind==="quote"?(0,H.jsx)(oa,{text:r.text}):(0,H.jsx)("pre",{children:s})]},l):r.kind==="code"?(0,H.jsx)("pre",{"data-paragraph":l,children:s},l):r.kind==="list"?(0,H.jsx)("ul",{"data-paragraph":l,children:r.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((u,o)=>(0,H.jsx)("li",{children:on(u.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},o))},l):r.kind==="changelog"?(0,H.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:s},l):(0,H.jsx)("p",{"data-paragraph":l,children:on(r.text.replace(/\n/g," "))},l)})})}function sr({mail:t,parts:n,select:i,showFile:a,t:e}){let[r,l]=(0,rt.useState)(!1),[s,u]=(0,rt.useState)(!1),[o,h]=(0,rt.useState)(),[f,d]=(0,rt.useState)(!1),[k,b]=(0,rt.useState)(""),x=n.findIndex(g=>g.id===t.id),P=t.patch.files,D=Math.max(1,...P.map(g=>g.additions+g.deletions));(0,rt.useEffect)(()=>{if(n.length<=1)return;let g=new AbortController;return d(!0),b(""),ce("series.review",{id:t.id},g.signal).then(p=>{g.signal.aborted||h(p)}).catch(p=>{g.signal.aborted||b(fe(p,e))}).finally(()=>{g.signal.aborted||d(!1)}),()=>g.abort()},[t.id,n.length,e]);async function N(){d(!0),b("");try{h(await ce("series.review",{id:t.id,fetch:!0}))}catch(g){b(fe(g,e))}finally{d(!1)}}let $=new Map((o?.parts??[]).map(g=>[g.id,g])),X=n.filter(g=>!g.isCover),z=X.length>0?X:n,Q=g=>z.filter(p=>($.get(p.id)?.[g].length??0)>0).length,I=g=>{let p=$.get(g);return p===void 0?"":[p.reviewedBy.length>0?`Reviewed-by: ${p.reviewedBy.join(", ")}`:"",p.ackedBy.length>0?`Acked-by: ${p.ackedBy.join(", ")}`:"",p.testedBy.length>0?`Tested-by: ${p.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,H.jsxs)(H.Fragment,{children:[n.length>1&&(0,H.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,H.jsxs)(Qe,{children:[(0,H.jsx)(W,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,H.jsx)("small",{children:n.length})]}),(0,H.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,x+1)," / ",n.length,(0,H.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([g,p])=>{let T=n[x+Number(g)];return(0,H.jsx)("button",{disabled:!T,onClick:()=>i(T),children:p},g)})]}),(0,H.jsx)("div",{className:"kp-series-review",role:"status",children:o?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",Q("reviewedBy"),"/",z.length]}),(0,H.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",Q("ackedBy"),"/",z.length]}),(0,H.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",Q("testedBy"),"/",z.length]}),o.missing>0&&(0,H.jsx)("button",{type:"button",className:"kp-review-load",disabled:f,onClick:()=>{N()},children:f?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${o.missing}\uFF09`,`Load missing (${o.missing})`)}),k&&(0,H.jsx)("span",{role:"alert",children:k})]}):f?(0,H.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,H.jsx)("span",{role:"alert",children:k}):null}),n.map((g,p)=>(0,H.jsx)(xt,{open:r||n.length<=5||p===0||Math.abs(p-Math.max(x,1))<=1,children:(0,H.jsxs)("button",{disabled:g.id===t.id,onClick:()=>i(g),children:[(0,H.jsx)("code",{children:g.isCover?"00":String(g.patchIndex??"\u2013").padStart(2,"0")}),(0,H.jsx)("span",{children:g.baseSubject}),$.get(g.id)&&(0,H.jsxs)("span",{className:"kp-review-tags",title:I(g.id),children:[($.get(g.id)?.reviewedBy.length??0)>0&&(0,H.jsxs)("span",{"data-kind":"reviewed",children:["R",$.get(g.id).reviewedBy.length]}),($.get(g.id)?.ackedBy.length??0)>0&&(0,H.jsxs)("span",{"data-kind":"acked",children:["A",$.get(g.id).ackedBy.length]}),($.get(g.id)?.testedBy.length??0)>0&&(0,H.jsxs)("span",{"data-kind":"tested",children:["T",$.get(g.id).testedBy.length]})]}),(0,H.jsx)(W,{name:"right",size:12})]})},g.id)),n.length>5&&(0,H.jsx)(Xt,{expanded:r,onClick:()=>l(!r),children:r?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),(0,H.jsx)(sa,{mail:t,t:e}),P.length>0&&(0,H.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,H.jsxs)(Qe,{children:[(0,H.jsx)(W,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,H.jsxs)("small",{children:[P.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),P.map((g,p)=>(0,H.jsx)(xt,{open:s||p<5,children:(0,H.jsxs)("button",{onClick:()=>a(g.path),children:[(0,H.jsx)("span",{className:"kp-path",children:g.path}),(0,H.jsxs)("small",{className:"kp-plus",children:["+",g.additions]}),(0,H.jsxs)("small",{className:"kp-minus",children:["\u2212",g.deletions]}),(0,H.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,H.jsx)("i",{style:{width:100*g.additions/D+"%"}}),(0,H.jsx)("b",{style:{width:100*g.deletions/D+"%"}})]})]})},g.path)),P.length>5&&(0,H.jsx)(Xt,{expanded:s,onClick:()=>u(!s),children:s?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}function sa({mail:t,t:n}){let[i,a]=(0,rt.useState)(""),e=t.patch?.trailers??{},r=e["Base-commit"]??e["base-commit"]??[],l=e["Prerequisite-patch-id"]??e["prerequisite-patch-id"]??[],s=e["Change-Id"]??e["change-id"]??[],u=e.Fixes??[],o=e.Link??[];if(r.length+l.length+s.length+u.length+o.length===0)return null;async function h(d,k){await tt(k)&&(a(d),window.setTimeout(()=>a(x=>x===d?"":x),1500))}let f=(d,k,b,x=!0)=>(0,H.jsxs)("div",{className:"kp-meta-row",children:[(0,H.jsx)("dt",{children:d}),(0,H.jsx)("dd",{className:x?"kp-meta-mono":void 0,children:b??k}),x&&(0,H.jsx)("button",{type:"button",className:"kp-btn kp-copy-inline",onClick:()=>{h(d+k,k)},children:i===d+k?n("\u5DF2\u590D\u5236","Copied"):n("\u590D\u5236","Copy")})]},d+k);return(0,H.jsxs)("details",{open:!0,className:"kp-attachment kp-patch-meta",children:[(0,H.jsxs)(Qe,{children:[(0,H.jsx)(W,{name:"patch"}),n("\u63D0\u4EA4\u57FA\u7EBF\u4E0E\u4F9D\u8D56","Base and dependencies")]}),(0,H.jsxs)("dl",{className:"kp-meta-list",children:[r.map(d=>f(n("\u57FA\u7EBF\u63D0\u4EA4","Base commit"),d,d.slice(0,16))),l.map((d,k)=>f(n("\u4F9D\u8D56\u8865\u4E01 ","Prerequisite ")+(k+1),d,d.length>20?d.slice(0,20)+"\u2026":d)),s.map(d=>f(n("\u53D8\u66F4\u6807\u8BC6","Change-Id"),d)),u.map((d,k)=>f(n("\u4FEE\u590D\u63D0\u4EA4","Fixes")+(u.length>1?" "+(k+1):""),d,d.slice(0,24))),o.map((d,k)=>(0,H.jsxs)("div",{className:"kp-meta-row",children:[(0,H.jsx)("dt",{children:n("\u94FE\u63A5","Link")}),(0,H.jsx)("dd",{children:(0,H.jsx)("a",{href:d,target:"_blank",rel:"noopener noreferrer",children:d})})]},"link"+k))]})]})}var Ve=require("react");var sn=class{diff(n,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let r=this.castInput(n,a),l=this.castInput(i,a),s=this.removeEmpty(this.tokenize(r,a)),u=this.removeEmpty(this.tokenize(l,a));return this.diffWithOptionsObj(s,u,a,e)}diffWithOptionsObj(n,i,a,e){var r;let l=N=>{if(N=this.postProcess(N,a),e){setTimeout(function(){e(N)},0);return}else return N},s=i.length,u=n.length,o=1,h=s+u;a.maxEditLength!=null&&(h=Math.min(h,a.maxEditLength));let f=(r=a.timeout)!==null&&r!==void 0?r:1/0,d=Date.now()+f,k=[{oldPos:-1,lastComponent:void 0}],b=this.extractCommon(k[0],i,n,0,a);if(k[0].oldPos+1>=u&&b+1>=s)return l(this.buildValues(k[0].lastComponent,i,n));let x=-1/0,P=1/0,D=()=>{for(let N=Math.max(x,-o);N<=Math.min(P,o);N+=2){let $,X=k[N-1],z=k[N+1];X&&(k[N-1]=void 0);let Q=!1;if(z){let g=z.oldPos-N;Q=z&&0<=g&&g<s}let I=X&&X.oldPos+1<u;if(!Q&&!I){k[N]=void 0;continue}if(!I||Q&&X.oldPos<z.oldPos?$=this.addToPath(z,!0,!1,0,a):$=this.addToPath(X,!1,!0,1,a),b=this.extractCommon($,i,n,N,a),$.oldPos+1>=u&&b+1>=s)return l(this.buildValues($.lastComponent,i,n))||!0;k[N]=$,$.oldPos+1>=u&&(P=Math.min(P,N-1)),b+1>=s&&(x=Math.max(x,N+1))}o++};if(e)(function N(){setTimeout(function(){if(o>h||Date.now()>d)return e(void 0);D()||N()},0)})();else for(;o<=h&&Date.now()<=d;){let N=D();if(N)return N}}addToPath(n,i,a,e,r){let l=n.lastComponent;return l&&!r.oneChangePerToken&&l.added===i&&l.removed===a?{oldPos:n.oldPos+e,lastComponent:{count:l.count+1,added:i,removed:a,previousComponent:l.previousComponent}}:{oldPos:n.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:l}}}extractCommon(n,i,a,e,r){let l=i.length,s=a.length,u=n.oldPos,o=u-e,h=0;for(;o+1<l&&u+1<s&&this.equals(a[u+1],i[o+1],r);)o++,u++,h++,r.oneChangePerToken&&(n.lastComponent={count:1,previousComponent:n.lastComponent,added:!1,removed:!1});return h&&!r.oneChangePerToken&&(n.lastComponent={count:h,previousComponent:n.lastComponent,added:!1,removed:!1}),n.oldPos=u,o}equals(n,i,a){return a.comparator?a.comparator(n,i):n===i||!!a.ignoreCase&&n.toLowerCase()===i.toLowerCase()}removeEmpty(n){let i=[];for(let a=0;a<n.length;a++)n[a]&&i.push(n[a]);return i}castInput(n,i){return n}tokenize(n,i){return Array.from(n)}join(n){return n.join("")}postProcess(n,i){return n}get useLongestToken(){return!1}buildValues(n,i,a){let e=[],r;for(;n;)e.push(n),r=n.previousComponent,delete n.previousComponent,n=r;e.reverse();let l=e.length,s=0,u=0,o=0;for(;s<l;s++){let h=e[s];if(h.removed)h.value=this.join(a.slice(o,o+h.count)),o+=h.count;else{if(!h.added&&this.useLongestToken){let f=i.slice(u,u+h.count);f=f.map(function(d,k){let b=a[o+k];return b.length>d.length?b:d}),h.value=this.join(f)}else h.value=this.join(i.slice(u,u+h.count));u+=h.count,h.added||(o+=h.count)}}return e}};var Mn=class extends sn{constructor(){super(...arguments),this.tokenize=la}equals(n,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!n.includes(`
`))&&(n=n.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(n.endsWith(`
`)&&(n=n.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(n,i,a)}},lr=new Mn;function Tn(t,n,i){return lr.diff(t,n,i)}function la(t,n){n.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let i=[],a=t.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let r=a[e];e%2&&!n.newlineIsToken?i[i.length-1]+=r:i.push(r)}return i}function Rn(t){let n=t.split(`
`);return n.length>0&&n[n.length-1]===""&&n.pop(),n}function dr(t){let n=[],i=1,a=1,e=[],r=[],l=()=>{let s=Math.max(e.length,r.length);for(let u=0;u<s;u+=1){let o={};e[u]&&(o.left=e[u]),r[u]&&(o.right=r[u]),n.push(o)}e=[],r=[]};for(let s of t)if(s.removed)for(let u of Rn(s.value))e.push({no:i++,text:u});else if(s.added)for(let u of Rn(s.value))r.push({no:a++,text:u});else{l();for(let u of Rn(s.value))n.push({left:{no:i++,text:u},right:{no:a++,text:u}})}return l(),n}function pr(t){let n=0,i=0;for(let a of t)a.right&&(!a.left||a.left.text!==a.right.text)&&(n+=1),a.left&&(!a.right||a.left.text!==a.right.text)&&(i+=1);return{added:n,removed:i}}function hn(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var B=require("react/jsx-runtime");async function cr(t,n,i){let a=await lt({id:t,fetch:!0},n);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,r=h=>new Map(h.filter(f=>f.patchIndex&&!f.isCover).map(f=>[f.patchIndex,f])),l=r(a.seriesParts||[]);(e>1||a.summary.isCover)&&l.size<e&&(await ce("thread.load",{id:t,fetchRemote:!0},n),a=await lt({id:t,fetch:!1},n),l=r(a.seriesParts||[]));let s=e===1&&!a.summary.isCover?[t]:Array.from({length:e},(h,f)=>l.get(f+1)?.id),u=s.flatMap((h,f)=>h?[]:[f+1]);if(u.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+u.join(", "));let o=new Map;for(let h of s){let f=h===t?a.mail:(await lt({id:h,fetch:!0},n)).mail;if(!f?.patch.files.length||f.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+h);for(let d of f.patch.files){if(d.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+d.path);let k=[...d.headerLines,...d.hunks.flatMap(b=>["@@ -"+b.oldStart+","+b.oldLines+" +"+b.newStart+","+b.newLines+" @@ "+b.header,...b.lines.map(x=>x.type+x.text)])];o.set(d.path,(o.get(d.path)||"")+k.join(`
`)+`
`)}}return o}function Pn({line:t,sign:n,side:i}){return(0,B.jsxs)("div",{className:"kp-rev-line","data-side":t?i:"empty",children:[(0,B.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,B.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?n:""}),(0,B.jsx)("code",{children:t?.text??""})]})}function ur({row:t}){let n=hn(t),i=t.left&&t.right&&!n?"old":"both",a=t.left&&t.right&&!n?"new":"both";return(0,B.jsxs)("div",{className:"kp-rev-row",children:[(0,B.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?i:"empty",children:[t.left&&(0,B.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,B.jsx)("code",{children:t.left?.text??""})]}),(0,B.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?a:"empty",children:[t.right&&(0,B.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,B.jsx)("code",{children:t.right?.text??""})]})]})}function mr({row:t}){if(hn(t))return(0,B.jsx)(Pn,{line:t.left,sign:" ",side:"both"});let i=[];return t.left&&i.push((0,B.jsx)(Pn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&i.push((0,B.jsx)(Pn,{line:t.right,sign:"+",side:"new"},"new")),(0,B.jsx)(B.Fragment,{children:i})}function fr({compareFrom:t,mail:n,items:i,t:a,select:e,original:r}){let l=i.filter(C=>C.id!==n.id&&C.version!==n.patchVersion).sort((C,j)=>(j.version??0)-(C.version??0)),[s,u]=(0,Ve.useState)(t||l[0]?.id||""),[o,h]=(0,Ve.useState)(),[f,d]=(0,Ve.useState)(!1),[k,b]=(0,Ve.useState)(""),[x,P]=(0,Ve.useState)(""),[D,N]=(0,Ve.useState)("changes"),[$,X]=(0,Ve.useState)(()=>We("rev-layout","unified")==="split"?"split":"unified"),z=(0,Ve.useRef)();(0,Ve.useEffect)(()=>()=>z.current?.abort(),[]),(0,Ve.useEffect)(()=>{t&&l.some(C=>C.id===t)&&Q()},[t]);async function Q(){let C=new AbortController;z.current=C,d(!0),h(void 0),b("");try{let j=await cr(s,C.signal,a),A=await cr(n.id,C.signal,a);C.signal.aborted||(h([j,A]),P([...new Set([...j.keys(),...A.keys()])].find(S=>j.get(S)!==A.get(S))||""))}catch(j){C.signal.aborted||b(fe(j,a))}finally{C.signal.aborted||d(!1)}}let I=(0,Ve.useMemo)(()=>o&&x?Tn(o[0].get(x)||"",o[1].get(x)||"",{timeout:350}):void 0,[o,x]),g=(0,Ve.useMemo)(()=>I?dr(I):void 0,[I]),p=(0,Ve.useMemo)(()=>pr(g??[]),[g]),T=(0,Ve.useMemo)(()=>{if(!g)return[];let C=[];for(let j of g){let A=hn(j),S=C.at(-1);S&&S.same===A?S.rows.push(j):C.push({same:A,rows:[j]})}return C},[g]),y=(0,Ve.useMemo)(()=>o?[...new Set([...o[0].keys(),...o[1].keys()])].filter(C=>o[0].get(C)!==o[1].get(C)):[],[o]),V=Dt(n).filter(C=>C.kind==="changelog"),G=C=>o?o[0].has(C)?o[1].has(C)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,B.jsxs)("section",{className:"kp-document",children:[(0,B.jsx)("div",{className:"kp-section-head",children:(0,B.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),V.length>0?(0,B.jsxs)("div",{className:"kp-rev-note",children:[(0,B.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),V.map((C,j)=>(0,B.jsx)("pre",{children:C.text},j)),(0,B.jsx)("button",{onClick:r,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,B.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,B.jsx)("div",{className:"kp-related",children:i.map(C=>(0,B.jsxs)("button",{disabled:C.id===n.id,"aria-current":C.id===n.id,onClick:()=>e(C.id,C.subject),children:[(0,B.jsxs)("code",{children:["v",C.version??"?"]}),(0,B.jsx)("span",{children:C.subject}),C.id===n.id&&(0,B.jsx)("small",{children:a("\u5F53\u524D","Current")})]},C.id))}),l.length?(0,B.jsxs)("div",{className:"kp-rev-compare",children:[(0,B.jsxs)("div",{className:"kp-tools",children:[(0,B.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:f,value:s,onChange:C=>{h(void 0),b(""),u(C.target.value)},children:l.map(C=>(0,B.jsxs)("option",{value:C.id,children:["v",C.version," \u2192 v",n.patchVersion??"?"]},C.id))}),(0,B.jsx)("button",{className:"kp-primary",disabled:f,onClick:Q,children:f?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),o&&x&&(0,B.jsxs)("div",{className:"kp-rev-summary",children:[(0,B.jsxs)("span",{children:[(0,B.jsx)("b",{children:y.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,B.jsxs)("span",{className:"kp-plus",children:["+",p.added]}),(0,B.jsxs)("span",{className:"kp-minus",children:["-",p.removed]}),(0,B.jsx)("span",{className:"kp-flex"}),(0,B.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,B.jsx)("button",{type:"button","aria-pressed":$==="unified","data-tooltip":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{X("unified"),Ne("rev-layout","unified")},children:(0,B.jsx)(W,{name:"unified",size:14})}),(0,B.jsx)("button",{type:"button","aria-pressed":$==="split","data-tooltip":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{X("split"),Ne("rev-layout","split")},children:(0,B.jsx)(W,{name:"split",size:14})})]}),(0,B.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,B.jsx)("button",{type:"button","aria-pressed":D==="changes",onClick:()=>N("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,B.jsx)("button",{type:"button","aria-pressed":D==="full",onClick:()=>N("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,B.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,B.jsx)("p",{role:"alert",className:"kp-notice",children:k}),o&&(x?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)("div",{className:"kp-rev-files",children:[(0,B.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",y.length]}),y.map(C=>{let j=G(C);return(0,B.jsxs)("button",{type:"button","aria-pressed":x===C,onClick:()=>P(C),children:[C,j&&(0,B.jsx)("small",{children:j})]},C)})]}),g?(0,B.jsx)("div",{className:"kp-rev-table-scroll",children:(0,B.jsxs)("div",{className:"kp-rev-table","data-layout":$,children:[$==="split"&&(0,B.jsxs)("div",{className:"kp-rev-head",children:[(0,B.jsx)("span",{children:a("\u4FEE\u6539\u524D","Before")}),(0,B.jsx)("span",{children:a("\u4FEE\u6539\u540E","After")})]}),T.map((C,j)=>D==="changes"&&C.same&&C.rows.length>5?(0,B.jsxs)("details",{className:"kp-rev-skip",children:[(0,B.jsx)("summary",{children:a(`\u5C55\u5F00 ${C.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${C.rows.length} unchanged lines`)}),C.rows.map((S,F)=>(0,B.jsx)("div",{children:$==="split"?(0,B.jsx)(ur,{row:S}):(0,B.jsx)(mr,{row:S})},F))]},j):(0,B.jsx)("div",{children:C.rows.map((S,F)=>(0,B.jsx)("div",{children:$==="split"?(0,B.jsx)(ur,{row:S}):(0,B.jsx)(mr,{row:S})},F))},j))]})}):(0,B.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,B.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Je=require("react");function Dn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*gn(t,n,{language:i,budget:a,t:e},r){let l=Dn(a),s=!1;for(let u=0;u<t.length&&!r.aborted;){let o=[],h=0;for(let x=u;x<t.length;x++){let P="[[P"+(o.length+1)+`]]
`+t[x];if(o.length&&(s||h+P.length+2>l))break;o.push(P),h+=P.length+2}let f="",d="";if(await Bt({mailId:n,action:"translate",scope:"selection",language:i,selectionText:o.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:x=>{f+=x},onError:x=>{d=x.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},r),r.aborted)return;if(d)throw Error(d);let k=[...f.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],b=k.map(x=>x[2].trim());if(k.length!==o.length||k.some((x,P)=>Number(x[1])!==P+1)||b.some(x=>!x)){if(o.length>1){s=!0;continue}let x=f.replace(/\[\[P\d+\]\]/g,"").trim();if(!x)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));b=[x]}yield{offset:u,values:b},u+=b.length}}var It=require("react");function hr(t){return t.split(`
`).some(n=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(n))}function gr(t,n){let i=[],a,e,r=[];function l(){let s=r;if(r=[],!s.length||!s.some(o=>/[\w]{3}/.test(o)&&(/^[+-]/.test(o)||/[();{}]|->/.test(o))))return;let u;for(let o of n)if(!(a&&a!==o.path&&a!==o.oldPath&&a!==o.newPath)){for(let h of o.hunks)if(!(e!==void 0&&h.newStart!==e))for(let f=0;f+s.length<=h.lines.length;f++){if(!s.every((b,x)=>{let P=h.lines[f+x];return b===P.type+P.text||!/^[+-]/.test(b)&&b===P.text}))continue;if(u)return;let d=h.lines[f+Math.max(0,s.findIndex(b=>/^[+-]/.test(b)))],k=d.type==="-"?d.oldNo:d.newNo;k!==void 0&&(u={path:o.path,line:k,side:d.type==="-"?"old":"new"})}}u&&i.push(u)}for(let s of t.split(`
`)){let u=/^> ?(.*)$/.exec(s)?.[1];if(u===void 0||u.startsWith(">")||!u.trim()){l();continue}let o=/^diff --git a\/.+ b\/(.+)$/.exec(u),h=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(u);o||h||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(u)?(l(),o&&(a=o[1],e=void 0),h&&(e=Number(h[1])),u.startsWith("+++ b/")&&(a=u.slice(6))):/^[ +\-\t]|[();{}]|->/.test(u)?r.push(u):l()}return l(),i}function kr(t,n){let i=(0,It.useMemo)(()=>{let l=[];for(let[s,u]of Dt(t).entries())if(u.kind==="quote")for(let o of u.text.split(`
`)){let h=o.match(/^(?:> ?)+/)?.[0]??"",f=h.split(">").length-1,d=l.at(-1),k="> "+o.slice(h.length);d?.index===s&&d.depth===f?d.lines.push(k):l.push({index:s,depth:f,lines:[k]})}return l.map(({index:s,depth:u,lines:o})=>({index:s,depth:u,text:o.join(`
`)})).filter(s=>hr(s.text))},[t]),a=(0,It.useRef)(new Map),[e,r]=(0,It.useState)();return(0,It.useEffect)(()=>{if(!n||!i.length||e?.source===t)return;let l=new AbortController;async function s(){let u=[],o=new Set([t.id.toLowerCase()]),h=t,f=Math.max(...i.map(d=>d.depth));for(let d=1;d<=f;d++){let k=h.inReplyTo||h.references?.at(-1);if(!k||o.has(k.toLowerCase()))break;let b=k.toLowerCase();o.add(b);let x=a.current.get(b)??(await lt({id:k,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!x||x.id.toLowerCase()!==b)break;if(a.current.set(b,x),x.isPatch&&!x.patch.truncated)for(let P of i.filter(D=>D.depth===d))for(let D of gr(P.text,x.patch.files))u.push({index:P.index,location:D,mail:x});h=x}l.signal.aborted||r({source:t,matches:u})}return s().catch(()=>{}),()=>l.abort()},[t,i,n,e]),e?.source===t?e.matches:da}var da=[];var He=require("react/jsx-runtime");function pa(t,n,i){n.replaceChildren(...Array.from(t.childNodes,r=>r.cloneNode(!0)));let a=document.createTreeWalker(n,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let r=a.currentNode,l=r.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||r.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let s=0;s<l.length;){let u=Math.min(s+i-24,l.length);if(u<l.length){let o=l.lastIndexOf(" ",u);o>s+i/3&&(u=o+1)}l.slice(s,u).trim()&&e.push({node:r,original:l,start:s,end:u}),s=u}}return{passages:e,cursor:0}}function br({mail:t,language:n,budget:i,visible:a,images:e,t:r,inspect:l},s){let u=(0,Je.useRef)(null),o=(0,Je.useRef)(null),h=(0,Je.useRef)(),[f,d]=(0,Je.useState)(0),[k,b]=(0,Je.useState)(""),[x,P]=(0,Je.useState)(0),D=Dn(i);(0,Je.useLayoutEffect)(()=>{h.current=void 0,d(0),b("")},[t,n,e,D]),(0,Je.useLayoutEffect)(()=>{if(s&&!h.current&&u.current&&o.current&&(h.current=pa(u.current,o.current,D),d(h.current.passages.length)),!h.current)return;let Q=(s?u:o).current?.querySelectorAll("details"),I=(s?o:u).current?.querySelectorAll("details");Q?.forEach((g,p)=>{I?.[p]&&(I[p].open=g.open)})},[t,e,n,D,s]),(0,Je.useEffect)(()=>{if(!s||!a||!h.current)return;let Q=h.current,I=new AbortController;async function g(){let p=Q.passages.slice(Q.cursor).map(T=>T.original.slice(T.start,T.end));for await(let{values:T}of gn(p,t.id,{language:n,budget:i,t:r},I.signal)){if(I.signal.aborted)return;let y=new Set;T.forEach((V,G)=>{let C=Q.passages[Q.cursor+G],j=C.original.slice(C.start,C.end);C.translation=j.replace(/^(\s*)[\s\S]*?(\s*)$/,(A,S,F)=>S+V+F),y.add(C.node)});for(let V of y){let G=Q.passages.filter(S=>S.node===V),C=0,j="",A=G[0].original;for(let S of G)j+=A.slice(C,S.start)+(S.translation??A.slice(S.start,S.end)),C=S.end;V.data=j+A.slice(C)}Q.cursor+=T.length,d(Q.passages.length-Q.cursor)}}return g().catch(p=>{I.signal.aborted||b(fe(p,r))}),()=>I.abort()},[s,a,t,e,n,i,x,r]);let N=kr(t,a);(0,Je.useLayoutEffect)(()=>{if(!(!s||!o.current||!u.current))for(let Q of o.current.querySelectorAll(".kp-review-slot")){let I=u.current.querySelector(`[data-slot="${Q.dataset.slot}"]`);I&&Q.replaceChildren(...Array.from(I.childNodes,g=>g.cloneNode(!0)))}},[N,s,t,e,n,D]);function $(Q){let I=Q.target.closest("button[data-review-index]"),g=I&&N[Number(I.dataset.reviewIndex)];I&&g&&l({mail:g.mail,location:g.location,origin:I})}let X=s&&!k&&f>0;return{content:(0,He.jsxs)(He.Fragment,{children:[s&&k&&(0,He.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,He.jsx)("button",{onClick:()=>{b(""),P(Q=>Q+1)},children:r("\u91CD\u8BD5","Retry")})]}),(0,He.jsx)("div",{ref:u,hidden:s,onClick:$,children:(0,He.jsx)(or,{mail:t,images:e,t:r,matches:N})}),(0,He.jsx)("div",{ref:o,hidden:!s,onClick:$})]}),running:X,readText:()=>(s?o:u).current?.innerText||""}}function vr(t){let{content:n,running:i}=br(t,t.translated);return(0,He.jsxs)(He.Fragment,{children:[i&&(0,He.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),n]})}function xr(t){let{mail:n,t:i,notify:a}=t,[e,r]=(0,Je.useState)(!1),{content:l,running:s,readText:u}=br(t,e);return(0,He.jsxs)("article",{className:"kp-letter-card",children:[(0,He.jsxs)("header",{className:"kp-section-head",children:[(0,He.jsx)("h3",{children:n.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):n.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,He.jsx)("span",{className:"kp-flex"}),s&&(0,He.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,He.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>r(!e),children:[(0,He.jsx)(W,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,He.jsx)(ye,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await tt(u())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),l]})}var Ye=require("react");var ke=require("react/jsx-runtime");function ca({id:t,...n}){let{t:i}=n,[a,e]=(0,Ye.useState)(),[r,l]=(0,Ye.useState)(""),[s,u]=(0,Ye.useState)(0);return(0,Ye.useEffect)(()=>{let o=new AbortController;return l(""),lt({id:t,fetch:!0},o.signal).then(h=>{o.signal.aborted||(e(h),l(h.error||""))}).catch(h=>{o.signal.aborted||l(fe(h,i))}),()=>o.abort()},[t,s]),a?.mail?(0,ke.jsx)(vr,{mail:a.mail,images:!1,...n}):r?(0,ke.jsxs)("p",{role:"alert",children:[r,(0,ke.jsx)("button",{onClick:()=>u(o=>o+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,ke.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function yr({thread:t,id:n,locale:i,language:a,budget:e,visible:r,inspect:l,t:s,busy:u,error:o,load:h,open:f}){let[d,k]=(0,Ye.useState)(!1),[b,x]=(0,Ye.useState)(()=>new Map),[P,D]=(0,Ye.useState)(""),[N,$]=(0,Ye.useState)(new Set),[X,z]=(0,Ye.useState)(),Q=(0,Ye.useRef)(new Map),I=(0,Ye.useMemo)(()=>{let p=t?.flat??[],T=new Map(p.map(G=>[G.id,G])),y=new Map,V=new Set;return p.map(G=>{let C=G.parentId?T.get(G.parentId):void 0;C&&(N.has(C.id)||V.has(C.id))&&V.add(G.id);let j=C?(y.get(C.id)??0)+1:0;return y.set(G.id,j),{node:G,parent:C,level:j,visible:!V.has(G.id)}})},[t,N]),g=(0,Ye.useMemo)(()=>{let p=I.filter(({node:T,visible:y})=>y&&T.id!==X).map(({node:T})=>T.excerpt||T.summary.baseSubject).filter(T=>T&&!b.has(T));return[...new Set(p)]},[I,X,b]);return(0,Ye.useEffect)(()=>{if(!r||!d||P||!g.length)return;let p=new AbortController;async function T(){for await(let{values:y}of gn(g,n,{language:a,budget:e,t:s},p.signal)){if(p.signal.aborted)return;x(V=>{let G=new Map(V);return y.forEach((C,j)=>G.set(g[j],C)),G});return}}return T().catch(y=>{p.signal.aborted||D(fe(y,s))}),()=>p.abort()},[r,d,g,n,a,e,s,P]),(0,ke.jsxs)("section",{className:"kp-discussion",children:[(0,ke.jsxs)("header",{className:"kp-section-head",children:[(0,ke.jsxs)("h3",{children:[s("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,ke.jsx)("small",{children:s("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,ke.jsx)("span",{className:"kp-flex"}),d&&g.length>0&&!P&&(0,ke.jsx)("small",{role:"status",children:s("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ke.jsxs)("button",{className:"kp-btn","aria-pressed":d,disabled:!I.length,onClick:()=>{D(""),k(!d)},children:[(0,ke.jsx)(W,{name:"translate",size:14}),d?s("\u663E\u793A\u539F\u6587","Show original"):s("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,ke.jsxs)("button",{className:"kp-btn",onClick:h,disabled:u,children:[(0,ke.jsx)(W,{name:"download",size:13}),u?s("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):s("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),d&&P&&(0,ke.jsxs)("p",{className:"kp-notice",role:"alert",children:[P," ",(0,ke.jsx)("button",{onClick:()=>D(""),children:s("\u91CD\u8BD5","Retry")})]}),o&&(0,ke.jsx)("p",{className:"kp-notice",role:"alert",children:o}),!I.length&&(0,ke.jsx)("p",{className:"kp-muted",children:s("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),I.map(({node:p,parent:T,level:y,visible:V})=>{let G=p.excerpt||p.summary.baseSubject,C=X===p.id,j=T&&(T.summary.fromName||T.summary.fromEmail),A=p.summary.fromName||p.summary.fromEmail;return(0,ke.jsx)(xt,{open:V,children:(0,ke.jsxs)("article",{ref:S=>{S?Q.current.set(p.id,S):Q.current.delete(p.id)},tabIndex:-1,className:"kp-thread-card","data-current":p.id===n,style:{marginInlineStart:Math.min(y,4)*10},children:[(0,ke.jsxs)("header",{children:[(0,ke.jsx)("strong",{children:A}),(0,ke.jsx)("time",{children:Lt(p.summary.date,i)}),(0,ke.jsx)("span",{className:"kp-flex"}),p.children.length>0&&(0,ke.jsx)(ye,{icon:"right",expanded:!N.has(p.id),count:p.children.length,label:N.has(p.id)?s("\u5C55\u5F00\u56DE\u590D","Show replies"):s("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>$(S=>{let F=new Set(S);return F.has(p.id)?F.delete(p.id):F.add(p.id),F})}),(0,ke.jsx)(ye,{icon:"envelope",label:s("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>f(p.id)})]}),(0,ke.jsxs)("div",{className:"kp-reply-actions",children:[T&&(0,ke.jsxs)("button",{className:"kp-parent",title:s("\u56DE\u590D ","Reply to ")+j,onClick:()=>{let S=Q.current.get(T.id);S?.focus({preventScroll:!0}),S?.scrollIntoView({block:"nearest"})},children:[(0,ke.jsx)(W,{name:"reply",size:12}),(0,ke.jsxs)("span",{children:[s("\u56DE\u590D ","Reply to "),j]})]}),(0,ke.jsx)(Xt,{expanded:C,onClick:()=>z(C?void 0:p.id),children:C?s("\u6536\u8D77\u6B63\u6587","Collapse message"):s("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!C&&G&&(0,ke.jsx)("button",{className:"kp-reply-preview",onClick:S=>{S.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),z(p.id)},children:d&&b.get(G)||G}),(0,ke.jsx)(xt,{open:C,children:(0,ke.jsx)(ca,{inspect:l,id:p.id,t:s,language:a,budget:e,translated:d,visible:r&&V&&C})})]})},p.id)})]})}var bt=require("react");var ut=require("react");var Xe=require("react/jsx-runtime");function wr({choices:t,current:n,busy:i,showSuggestions:a=!0,t:e,send:r}){let[l,s]=(0,ut.useState)(""),[u,o]=(0,ut.useState)(!1),[h,f]=(0,ut.useState)(-1),d=JSON.stringify([n.scope,n.filePath]),[k,b]=(0,ut.useState)(),x=k?.context===d?k.task:n,P=(0,ut.useRef)(null),D=(0,ut.useRef)(null),N=(0,ut.useId)(),$=l.toLowerCase().trim(),X=[...t].sort((y,V)=>+(V.scope===n.scope)-+(y.scope===n.scope)),z=a?X.filter(y=>y.label.toLowerCase().includes($)):[],Q=a?X.slice(0,3):[],I=a&&u&&z.length>0,g=I&&h>=0&&h<z.length?h:-1;function p(y){b({task:y,context:d}),s(y.label),f(-1),P.current?.focus(),o(!1)}function T(){o(!1),f(-1)}return(0,ut.useLayoutEffect)(()=>{if(g<0||!D.current)return;let y=D.current.children[g];y.offsetTop<D.current.scrollTop?D.current.scrollTop=y.offsetTop:y.offsetTop+y.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=y.offsetTop+y.offsetHeight-D.current.clientHeight)},[g]),(0,Xe.jsxs)(Xe.Fragment,{children:[(0,Xe.jsxs)("p",{className:"kp-question-scope",children:[e("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,Xe.jsx)("strong",{children:x.filePath||x.source})]}),Q.length>0&&(0,Xe.jsxs)("div",{className:"kp-quick-asks","aria-label":e("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,Xe.jsx)("span",{children:e("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),Q.map((y,V)=>(0,Xe.jsx)("button",{type:"button",disabled:i,onClick:()=>p(y),children:y.label},y.scope+"-"+y.label+"-"+V))]}),(0,Xe.jsxs)("form",{className:"kp-question",onBlur:y=>{y.currentTarget.contains(y.relatedTarget)||T()},onSubmit:y=>{y.preventDefault();let V=l.trim();!V||i||(T(),r(x,V),s(""),b(void 0))},children:[I&&(0,Xe.jsx)("div",{id:N,ref:D,role:"listbox","aria-label":e("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:z.map((y,V)=>(0,Xe.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:N+"-"+V,"aria-selected":g===V,onMouseDown:G=>G.preventDefault(),onClick:()=>p(y),children:y.label},y.scope+"-"+y.label+"-"+V))}),(0,Xe.jsx)("input",{ref:P,role:"combobox","aria-label":e("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":I,"aria-controls":I?N:void 0,"aria-activedescendant":g>=0?N+"-"+g:void 0,autoComplete:"off",value:l,maxLength:900,placeholder:e("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>o(!0),onClick:()=>o(!0),onChange:y=>{s(y.target.value),y.target.value.trim()||b(void 0),o(!0),f(-1)},onKeyDown:y=>{if(y.nativeEvent.isComposing){y.key==="Enter"&&y.preventDefault();return}y.key==="Escape"&&u?(y.preventDefault(),y.stopPropagation(),T()):(y.key==="ArrowDown"||y.key==="ArrowUp")&&z.length?(y.preventDefault(),o(!0),f(g<0?y.key==="ArrowDown"?0:z.length-1:(g+(y.key==="ArrowDown"?1:-1)+z.length)%z.length)):y.key==="Enter"&&g>=0&&(y.preventDefault(),p(z[g]))}}),(0,Xe.jsx)(ye,{icon:"send",type:"submit",label:e("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!l.trim()})]})]})}var be=require("react/jsx-runtime");function Cr({id:t,initial:n,timeline:i,choices:a,current:e,evidence:r,showSuggestions:l=!0,viewSource:s,language:u,t:o,close:h,notify:f}){let[d,k]=(0,bt.useState)(!1),[b,x]=(0,bt.useState)([]),P=(0,bt.useRef)(),D=(0,bt.useRef)(null),N=(0,bt.useRef)(!0),$=b.at(-1),X=$?.answer.length??0,z=b.length>0,Q=$?.status==="busy";function I(){P.current?.abort(),x(p=>p.map((T,y)=>y===p.length-1&&T.status==="busy"?{...T,status:"stopped"}:T))}function g(p,T,y){P.current?.abort();let V=new AbortController;P.current=V;let C=b.filter(F=>F.status==="done"&&F.task.scope===p.scope&&F.task.filePath===p.filePath).slice(-2).map(F=>JSON.stringify([F.question||F.task.label,F.answer.slice(0,410)])).join(`
`),j=y?{...y.request,force:!0}:{mailId:t,action:T?"custom":p.action,scope:p.scope,filePath:p.filePath,language:u,question:[T,p.citationHint,C&&T?"Earlier exchanges, context only: "+C:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},A={task:p,request:j,sources:y?.sources??(p.scope==="thread"||p.scope==="series"?r:r.filter(F=>F.id===t)),question:T??y?.question,answer:"",model:"",cached:!1,status:"busy"};N.current=!0,x(F=>[...y?F.slice(0,-1):F,A]);function S(F){V.signal.aborted||x(he=>he.map((pe,Fe)=>Fe===he.length-1?F(pe):pe))}Bt(j,{onMeta:F=>{F&&typeof F=="object"&&S(he=>({...he,model:"model"in F?String(F.model):"",cached:"cached"in F&&F.cached===!0}))},onDelta:F=>S(he=>({...he,answer:he.answer+F})),onDone:()=>S(F=>({...F,status:"done"})),onError:F=>S(he=>({...he,status:"failed",error:yn(F.code,F.message||o("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),o)}))},V.signal).catch(F=>S(he=>({...he,status:"failed",error:fe(F,o)})))}return(0,bt.useEffect)(()=>(g(n),()=>P.current?.abort()),[]),(0,bt.useEffect)(()=>{if(!z)return;let p=D.current?.closest(".kp-companion");if(!p)return;let T=()=>{N.current=p.scrollHeight-p.scrollTop-p.clientHeight<80};return p.addEventListener("scroll",T,{passive:!0}),()=>p.removeEventListener("scroll",T)},[z]),(0,bt.useEffect)(()=>{(b.length>1||$?.status==="busy")&&N.current&&D.current?.scrollIntoView({block:"nearest"})},[b.length,X,$?.status]),(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("header",{className:"kp-section-head",children:[(0,be.jsxs)("h3",{children:[(0,be.jsx)(W,{name:n.action==="translate"?"translate":"idea"}),n.action==="translate"?o("\u90AE\u4EF6\u8BD1\u6587","Translation"):o("AI \u89E3\u8BFB","AI reader")]}),(0,be.jsx)("span",{className:"kp-flex"}),h&&(0,be.jsx)(ye,{icon:"close",label:o("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:h})]}),(0,be.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":o("AI \u5DE5\u5177","AI tools"),children:[(0,be.jsxs)("button",{"aria-pressed":!d,onClick:()=>k(!1),children:[(0,be.jsx)(W,{name:"post",size:13})," ",o("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,be.jsxs)("button",{"aria-pressed":d,onClick:()=>k(!0),children:[(0,be.jsx)(W,{name:"versions",size:13})," ",o("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,be.jsx)("div",{hidden:!d,children:i}),(0,be.jsxs)("div",{hidden:d,children:[b.map((p,T)=>{let y=(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("p",{className:"kp-answer-source",children:[p.task.source," ",p.cached&&o(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),p.answer&&(0,be.jsx)("div",{onClick:G=>{let C=G.target.closest("a");if(!C)return;let j=_t(C.href);if(!j)return;let A=yt(j.id),S=p.sources.find(F=>yt(F.id)===A)??r.find(F=>yt(F.id)===A);S&&(G.preventDefault(),s(S.id,j.anchor?.kind==="L"?p.task.filePath:void 0,j.anchor?.value))},children:(0,be.jsx)(fn,{text:p.answer,citations:!0,citationTitle:G=>{if(G.anchor?.kind==="P")return o(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${G.anchor.value}`,`Jump to paragraph P${G.anchor.value}`);if(G.anchor?.kind==="L")return o(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${G.anchor.value} \u884C`,`Jump to file line ${G.anchor.value}`);let C=yt(G.id),j=p.sources.find(A=>yt(A.id)===C)??r.find(A=>yt(A.id)===C);return j?o(`\u6253\u5F00\u6765\u6E90\uFF1A${j.title}`,`Open source: ${j.title}`):o("\u6253\u5F00\u6765\u6E90","Open source")}})}),p.status==="busy"&&(0,be.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,be.jsx)("span",{className:"kp-spinner"}),p.answer?o("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):o("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,be.jsx)(ye,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:o("\u505C\u6B62","Stop"),onClick:I})]}),(p.status==="failed"||p.status==="stopped")&&(0,be.jsxs)("p",{className:"kp-notice",role:"status",children:[p.error||o("\u5DF2\u505C\u6B62","Stopped")," ",T===b.length-1&&(0,be.jsx)(ye,{icon:"refresh",label:o("\u91CD\u8BD5","Retry"),onClick:()=>g(p.task,void 0,p)})]}),p.status==="done"&&(0,be.jsxs)("div",{className:"kp-answer-meta",children:[(0,be.jsx)("button",{className:"kp-text",onClick:()=>s(t,p.task.filePath,void 0,p.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:p.task.filePath?o("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):o("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,be.jsx)("small",{children:p.model}),(0,be.jsx)(ye,{icon:"copy",label:o("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>f(await tt(p.answer)?o("\u5DF2\u590D\u5236","Copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),V=p.question||p.task.label;return T===b.length-1?(0,be.jsxs)("article",{ref:D,children:[(0,be.jsx)("h4",{children:V}),y]},T):(0,be.jsxs)("details",{className:"kp-prior",children:[(0,be.jsx)(Qe,{children:V}),y]},T)}),a&&(0,be.jsx)(wr,{choices:a,current:e,busy:!!Q,showSuggestions:l,t:o,send:g})]})]})}var Se=require("react");var _=require("react/jsx-runtime");function ua(t){let n=[],i=[],a=[];function e(){for(let r=0;r<Math.max(i.length,a.length);r++)n.push({left:i[r],right:a[r]});i=[],a=[]}for(let r of t)r.type==="-"?(a.length&&e(),i.push(r)):r.type==="+"?a.push(r):(e(),n.push({left:r,right:r}));return e(),n}function kn(t,n=1e3){let i=Math.max(140,Math.min(360,n-220));return Math.min(i,Math.max(140,t))}function ma(t){let n=0;for(let i of t)n+=i==="	"?4:1;return n}function fa(t){return Math.abs(t-50)<=3.5?50:t}function ha({lines:t,wrap:n,split:i,tableWidth:a,onSplit:e,onEnsureWrap:r,t:l,onCopyLine:s}){let u=(0,Se.useMemo)(()=>ua(t),[t]),o=(0,Se.useRef)(),h=n?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,_.jsxs)("div",{className:"kp-split-wrap","data-wrap":n,children:[(0,_.jsxs)("table",{className:"kp-paired-table","data-wrap":n,style:h,children:[(0,_.jsxs)("colgroup",{children:[(0,_.jsx)("col",{style:n?{width:`${i}%`}:{width:"50%"}}),(0,_.jsx)("col",{style:n?{width:`${100-i}%`}:{width:"50%"}})]}),(0,_.jsx)("thead",{children:(0,_.jsxs)("tr",{children:[(0,_.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,_.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,_.jsx)("tbody",{children:u.map(({left:f,right:d},k)=>(0,_.jsx)("tr",{"data-old-line":f?.oldNo,"data-new-line":d?.newNo,children:[f,d].map((b,x)=>(0,_.jsx)("td",{"data-change":b?.type,children:(0,_.jsxs)("div",{className:"kp-paired-line",children:[b?(0,_.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>s(b),children:x===0?b.oldNo:b.newNo}):(0,_.jsx)("span",{}),(0,_.jsxs)("code",{children:[b?.type==="-"?"\u2212 ":b?.type==="+"?"+ ":"",b?.text]})]})},x))},k))})]}),(0,_.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${n?i:50}%`},onPointerDown:f=>{if(!f.isPrimary||f.button!==0)return;f.preventDefault(),n||r(),f.currentTarget.setPointerCapture(f.pointerId);let d=f.currentTarget.parentElement?.getBoundingClientRect();d&&(o.current={id:f.pointerId,rect:d})},onPointerMove:f=>{let d=o.current;if(!d||d.id!==f.pointerId)return;let k=(f.clientX-d.rect.left)/d.rect.width*100;e(Math.min(80,Math.max(20,fa(k))))},onPointerUp:f=>{o.current?.id===f.pointerId&&(o.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:f=>{let d=f.shiftKey?8:2,k;if(f.key==="Home")k=20;else if(f.key==="End")k=80;else if(f.key==="ArrowLeft")k=i-d;else if(f.key==="ArrowRight")k=i+d;else return;f.preventDefault(),n||r(),e(Math.min(80,Math.max(20,k)))}})]})}function In({mail:t,path:n,selectPath:i,lineJump:a,mode:e,setMode:r,notify:l,t:s}){let u=t.patch.files,o=e==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[h,f]=(0,Se.useState)(u.length>1&&!a),[d,k]=(0,Se.useState)(()=>We("diff-wrap",!1)),[b,x]=(0,Se.useState)(()=>{let R=Number(We("diff-split",50));return Number.isFinite(R)?Math.min(80,Math.max(20,R)):50}),P=(0,Se.useRef)(We("diff-scroll/"+t.id,{})),D=(0,Se.useRef)(null),N=(0,Se.useRef)(null),[$,X]=(0,Se.useState)(()=>{let R=Number(We("diff-tree-width",220));return kn(Number.isFinite(R)?R:220)}),[z,Q]=(0,Se.useState)(!1),I=(0,Se.useRef)(),g=(0,Se.useMemo)(()=>{let R=new Map;for(let J of u){let se=J.path.lastIndexOf("/"),ae=se<0?"./":J.path.slice(0,se+1),Me=R.get(ae);Me?Me.push(J):R.set(ae,[J])}return[...R]},[u]),p=u.find(R=>R.path===n)||u[0],T=(0,Se.useMemo)(()=>{if(!p)return 50;let R=16;for(let J of p.hunks)for(let se of J.lines)R=Math.max(R,ma((se.type===" "?"+":se.type)+" "+se.text));return(R+9)*2},[p]),[y,V]=(0,Se.useState)(700),[G,C]=(0,Se.useState)(0),j=(0,Se.useRef)(null),A=(0,Se.useRef)(!1);(0,Se.useLayoutEffect)(()=>{j.current&&p&&(j.current.scrollLeft=0,j.current.scrollTop=P.current[p.path]||0)},[p?.path]);function S(R){if(!p||R<0||R>=p.hunks.length)return;let J=p.hunks.slice(0,R+1).reduce((se,ae)=>se+ae.lines.length,0);V(se=>Math.max(se,J)),A.current=!0,C(R)}(0,Se.useEffect)(()=>{if(A.current){A.current=!1;let R=j.current?.querySelector('[data-hunk="'+G+'"]');R&&(R.open=!0,R.scrollIntoView({block:"start"}))}},[G,y]),(0,Se.useEffect)(()=>{V(700),C(0)},[p?.path]);let F=R=>{let J=Math.min(80,Math.max(20,R));x(J),Ne("diff-split",J)},he=R=>{let J=kn(Math.round(R),D.current?.clientWidth??1e3);X(J),Ne("diff-tree-width",J)};if((0,Se.useEffect)(()=>{if(!a||p?.path!==a.path)return;let R=p.hunks.findIndex(se=>se.lines.some(ae=>(a.side==="old"?ae.oldNo:ae.newNo)===a.line));if(R<0)return;S(R),D.current&&D.current.clientWidth<=620&&f(!1);let J=requestAnimationFrame(()=>{let se=a.side||"new",ae=j.current?.querySelector(`[data-${se}-line="${a.line}"]`);if(ae){let Me=ae.closest("details");Me&&(Me.open=!0),ae.tabIndex=-1,ae.focus({preventScroll:!0}),(ae.querySelector(`td:nth-child(${se==="old"?1:2}) .kp-paired-line > span`)||ae).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(J)},[a,p?.path,e]),!p)return(0,_.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let pe=async R=>{R&&l(await tt(R)?s("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):s("\u590D\u5236\u5931\u8D25","Copy failed"))},Fe=R=>{let J=R?.newNo??R?.oldNo;J!==void 0&&pe(`${p.path}:${J}`)},Ce=y,oe=p.hunks.reduce((R,J)=>R+J.lines.length,0);return(0,_.jsxs)("section",{className:"kp-changes",children:[(0,_.jsxs)("div",{className:"kp-change-toolbar",children:[(0,_.jsxs)("button",{ref:N,"aria-expanded":h,onClick:()=>f(!h),children:[(0,_.jsx)(W,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,_.jsx)("small",{children:u.length})]}),p.hunks.length>1&&(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("button",{disabled:!G,onClick:()=>S(G-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,_.jsxs)("small",{children:[G+1,"/",p.hunks.length]}),(0,_.jsx)("button",{disabled:G===p.hunks.length-1,onClick:()=>S(G+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,_.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,_.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":d,onClick:()=>{Ne("diff-wrap",!d),k(!d)},children:[(0,_.jsx)(W,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,_.jsx)("button",{"aria-label":o,"data-tooltip":o,onClick:()=>r(e==="split"?"unified":"split"),children:(0,_.jsx)(W,{name:e==="split"?"split":"unified"})}),(0,_.jsx)("button",{"data-tooltip":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{pe(p.path)},children:(0,_.jsx)(W,{name:"copy"})}),(0,_.jsx)("button",{"data-tooltip":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Wt(Ot(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,_.jsx)(W,{name:"download"})})]}),(0,_.jsxs)("div",{className:"kp-diff-workspace",ref:D,"data-tree-dragging":z||void 0,style:{"--kp-file-tree-width":$+"px"},children:[(0,_.jsx)("nav",{hidden:!h,ref:R=>{R&&(R.inert=!h)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:g.map(([R,J])=>(0,_.jsxs)("details",{open:!0,children:[(0,_.jsx)(Qe,{children:R}),J.map(se=>(0,_.jsxs)("button",{"aria-current":se.path===p.path,onClick:()=>{i(se.path),D.current&&D.current.clientWidth<=620&&(f(!1),N.current?.focus({preventScroll:!0}))},children:[(0,_.jsx)(W,{name:"files",size:12}),se.path.split("/").pop()]},se.path))]},R))}),(0,_.jsx)("div",{className:"kp-tree-divider",hidden:!h,role:"separator",tabIndex:h?0:-1,"aria-orientation":"vertical","aria-label":s("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:s("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":$,onPointerDown:R=>{!R.isPrimary||R.button!==0||(R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),I.current={id:R.pointerId,startX:R.clientX,startWidth:$,workspaceWidth:D.current?.clientWidth??1e3},Q(!0))},onPointerMove:R=>{let J=I.current;!J||J.id!==R.pointerId||he(kn(J.startWidth+R.clientX-J.startX,J.workspaceWidth))},onPointerUp:R=>{I.current?.id===R.pointerId&&(I.current=void 0,Q(!1))},onLostPointerCapture:()=>{I.current=void 0,Q(!1)},onDoubleClick:()=>he(220),onKeyDown:R=>{let J=R.shiftKey?32:12,se=Math.max(140,Math.min(360,(D.current?.clientWidth??1e3)-220)),ae;if(R.key==="Home")ae=140;else if(R.key==="End")ae=se;else if(R.key==="ArrowLeft")ae=$-J;else if(R.key==="ArrowRight")ae=$+J;else return;R.preventDefault(),he(kn(ae,D.current?.clientWidth??1e3))}}),(0,_.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!d,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:j,onScroll:R=>{!R.currentTarget.clientHeight||P.current[p.path]===R.currentTarget.scrollTop||(P.current[p.path]=R.currentTarget.scrollTop,Ne("diff-scroll/"+t.id,P.current))},children:[(0,_.jsxs)("div",{className:"kp-file-meta",children:[(0,_.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[p.status]}),(0,_.jsxs)("code",{children:[p.oldPath!==p.newPath&&p.status==="renamed"?p.oldPath+" \u2192 ":"",p.path]}),(0,_.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),(0,_.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),!p.hunks.length&&(0,_.jsx)("p",{children:p.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),p.hunks.map((R,J)=>{if(Ce<=0)return null;let se=R.lines.slice(0,Ce);return Ce-=se.length,(0,_.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":J,children:[(0,_.jsxs)(Qe,{children:["@@ \u2212",R.oldStart,",",R.oldLines," +",R.newStart,",",R.newLines," @@ ",R.header]}),(0,_.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,_.jsx)(ha,{lines:se,wrap:d,split:b,tableWidth:T,onSplit:F,onEnsureWrap:()=>{k(!0),Ne("diff-wrap",!0)},t:s,onCopyLine:Fe}):(0,_.jsx)("table",{children:(0,_.jsx)("tbody",{children:se.map((ae,Me)=>(0,_.jsxs)("tr",{"data-old-line":ae.oldNo,"data-new-line":ae.newNo,children:[(0,_.jsx)("th",{children:ae.oldNo!==void 0&&(0,_.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${p.path}:${ae.oldNo}`)},children:ae.oldNo})}),(0,_.jsx)("th",{children:ae.newNo!==void 0&&(0,_.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${p.path}:${ae.newNo}`)},children:ae.newNo})}),(0,_.jsxs)("td",{"data-change":ae.type,children:[ae.type," ",ae.text]})]},Me))})})})]},p.path+"/"+J)}),y<oe&&(0,_.jsx)("button",{className:"kp-btn",onClick:()=>V(R=>R+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,_.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}function Kt(t){let n=t.trim();return n===""||n.length>500||n.startsWith("-")||/[\s<>"'\\\u0000-\u001f\u007f]/.test(n)?!1:n.includes("@")}function En(t){return`'${t.replace(/'/g,"'\\''")}'`}function bn(t,n){return`b4 ${t} ${En(n.trim())}`}function Lr(t,n){return[`b4 am --no-cover -n ver1 ${En(t.trim())}`,`b4 am --no-cover -n ver2 ${En(n.trim())}`,"b4 diff -m ver1.mbx ver2.mbx"].join(`
`)}var St=require("react");var te=require("react/jsx-runtime");function Nr({id:t,parts:n,revisions:i,patchVersion:a,t:e,notify:r,close:l}){let[s,u]=(0,St.useState)(),[o,h]=(0,St.useState)(()=>We("b4-dir","")),[f,d]=(0,St.useState)(!1),[k,b]=(0,St.useState)(),[x,P]=(0,St.useState)(),[D,N]=(0,St.useState)(""),[$,X]=(0,St.useState)(!1),[z,Q]=(0,St.useState)(),I=n.find(A=>A.isCover),g=n.length>1?I?.id??n[0]?.id??t:t,p=[{key:"mbox",label:"b4 mbox",description:e("\u4E0B\u8F7D\u5B8C\u6574\u8BA8\u8BBA\u4E32 mbox","Download the full thread as mbox"),text:Kt(t)?bn("mbox",t):"",target:t},{key:"am",label:"b4 am",description:e("\u51C6\u5907\u53EF git am \u7684\u8865\u4E01 mbox","Prepare a patch mbox for git am"),text:Kt(g)?bn("am",g):"",target:g},{key:"shazam",label:"b4 shazam",description:e("\u83B7\u53D6\u8865\u4E01\u7CFB\u5217\u5E76\u5E94\u7528\u5230\u5F53\u524D Git \u6811","Fetch and apply the series to the current Git tree"),text:Kt(g)?bn("shazam",g):"",target:g}],T=i.filter(A=>Kt(A.id)).sort((A,S)=>(A.version??1)-(S.version??1)||A.date-S.date);if(T.length>=2){let A=T[T.length-2],S=T[T.length-1];p.push({key:"diff",label:"b4 diff",description:e(`\u6BD4\u8F83 v${A.version??"?"} \u4E0E v${S.version??"?"}`,`Compare v${A.version??"?"} with v${S.version??"?"}`),text:Lr(A.id,S.id),target:S.id})}async function y(A){let S=await tt(A);r(S?e("\u5DF2\u590D\u5236\u547D\u4EE4","Command copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}async function V(A){u(A);try{let S=await ce("export.mbox",{id:t,scope:A});Wt(Ot({id:t,baseSubject:n[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),S.content,"application/mbox"),r(S.missing>0?e(`\u5DF2\u5BFC\u51FA ${S.count} \u5C01\uFF0C${S.missing} \u5C01\u7F3A\u5C11\u539F\u59CB\u90AE\u4EF6`,`Exported ${S.count}, ${S.missing} missing source`):e(`\u5DF2\u5BFC\u51FA ${S.count} \u5C01\u90AE\u4EF6`,`Exported ${S.count} messages`))}catch(S){r(e("\u5BFC\u51FA\u5931\u8D25\uFF1A","Export failed: ")+(S instanceof Error?S.message:String(S)))}finally{u(void 0)}}async function G(A){N("");let S=o.trim();if(S===""){N(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}if(Ne("b4-dir",S),A==="mbox"){await C(A,!1);return}d(!0);try{if(!(await ce("b4.run",{dir:S,id:t,command:A,previewOnly:!0})).clean){N(e("\u8BE5 Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u540E\u518D\u8FD0\u884C\u3002","This Git work tree has uncommitted changes. Commit or stash them first."));return}b({command:A})}catch(F){N(fe(F,e))}finally{d(!1)}}async function C(A,S){let F=o.trim();Ne("b4-dir",F),N(""),d(!0),b(void 0);try{let he=await ce("b4.run",{dir:F,id:g,command:A,confirm:S});P(he)}catch(he){N(fe(he,e))}finally{d(!1)}}async function j(){let A=o.trim();if(A===""){N(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}Ne("b4-dir",A),N(""),X(!0);try{let S=await ce("series.check",{id:t,dir:A});Q(S)}catch(S){N(fe(S,e))}finally{X(!1)}}return(0,te.jsx)(jt,{title:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),closeLabel:e("\u5173\u95ED","Close"),close:l,children:(0,te.jsxs)("section",{className:"kp-dev-tools",children:[(0,te.jsxs)("div",{className:"kp-dev-command",children:[(0,te.jsx)("div",{className:"kp-dev-command-head",children:(0,te.jsxs)("div",{children:[(0,te.jsx)("strong",{children:e("\u5728\u672C\u673A\u8FD0\u884C b4","Run b4 locally")}),(0,te.jsx)("small",{children:e("\u53EA\u5141\u8BB8 mbox / am / shazam\uFF0C\u4F7F\u7528\u53C2\u6570\u6570\u7EC4\u8C03\u7528\uFF0C\u4E0D\u7ECF shell","Whitelisted mbox / am / shazam, spawned without a shell")})]})}),(0,te.jsx)("input",{className:"kp-dev-dir",value:o,placeholder:e("\u672C\u5730\u5185\u6838\u4ED3\u5E93\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 /home/me/linux","/absolute/path/to/linux"),"aria-label":e("\u672C\u5730\u76EE\u5F55\u8DEF\u5F84","Local directory path"),onChange:A=>h(A.target.value)}),(0,te.jsx)("div",{className:"kp-dev-export-actions",children:["mbox","am","shazam"].map(A=>(0,te.jsx)("button",{type:"button",className:"kp-btn",disabled:f||!o.trim()||!Kt(g),onClick:()=>{G(A)},children:f?e("\u8FD0\u884C\u4E2D\u2026","Running\u2026"):`b4 ${A}`},A))}),k&&(0,te.jsxs)("div",{className:"kp-dev-confirm",role:"alert",children:[(0,te.jsx)("p",{children:k.command==="am"?e("b4 am \u4F1A\u5728\u8BE5\u76EE\u5F55\u5199\u5165\u63D0\u53D6\u51FA\u7684\u8865\u4E01\u6587\u4EF6\u3002","b4 am writes extracted patch files into this directory."):e("b4 shazam \u4F1A\u76F4\u63A5\u628A\u8865\u4E01\u7CFB\u5217\u5E94\u7528\u5230\u5F53\u524D Git \u5206\u652F\u3002","b4 shazam applies the series directly to the current Git branch.")}),(0,te.jsx)("code",{children:o.trim()}),(0,te.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,te.jsx)("button",{type:"button",className:"kp-btn",onClick:()=>b(void 0),children:e("\u53D6\u6D88","Cancel")}),(0,te.jsx)("button",{type:"button",className:"kp-btn kp-primary",onClick:()=>{C(k.command,!0)},children:e("\u786E\u8BA4\u8FD0\u884C","Confirm and run")})]})]}),D&&(0,te.jsx)("p",{className:"kp-notice",role:"alert",children:D}),x&&(0,te.jsxs)("div",{className:"kp-dev-output",children:[(0,te.jsxs)("div",{className:"kp-dev-command-head",children:[(0,te.jsx)("code",{children:x.command}),(0,te.jsx)("small",{children:x.code===0?e("\u6210\u529F","Success"):e("\u9000\u51FA\u7801 ","Exit code ")+String(x.code)})]}),(x.stdout||x.stderr)&&(0,te.jsx)("pre",{className:"kp-dev-code",children:x.stdout+(x.stderr?`
`+x.stderr:"")})]}),(0,te.jsxs)("div",{className:"kp-dev-check",children:[(0,te.jsxs)("div",{className:"kp-dev-command-head",children:[(0,te.jsxs)("div",{children:[(0,te.jsx)("strong",{children:e("\u68C0\u67E5\u80FD\u5426\u5E72\u51C0\u5E94\u7528","Check whether it applies")}),(0,te.jsx)("small",{children:e("\u4F7F\u7528\u4E34\u65F6 Git \u7D22\u5F15\u9010\u5C01\u68C0\u67E5\uFF0C\u4E0D\u4F1A\u6539\u52A8\u5DE5\u4F5C\u533A\u548C\u6682\u5B58\u533A","Checks patches against a temporary Git index; leaves your tree untouched")})]}),(0,te.jsx)("button",{type:"button",className:"kp-btn",disabled:$||!o.trim(),onClick:()=>{j()},children:$?e("\u68C0\u67E5\u4E2D\u2026","Checking\u2026"):e("\u68C0\u67E5\u5E94\u7528","Check")})]}),z&&(0,te.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,te.jsx)("p",{children:z.clean?e(`\u53EF\u5728 HEAD ${z.head} \u4E0A\u5E72\u51C0\u5E94\u7528 ${z.applied}/${z.total} \u4E2A\u8865\u4E01\u3002`,`All ${z.applied}/${z.total} patches apply cleanly onto ${z.head}.`):e(`\u524D ${z.applied}/${z.total} \u4E2A\u8865\u4E01\u53EF\u5E94\u7528\uFF0C\u5728\u201C${z.failed?.subject??""}\u201D\u5931\u8D25\u3002`,`${z.applied}/${z.total} applied, failed at "${z.failed?.subject??""}".`)}),z.baseCommit&&(0,te.jsx)("small",{children:z.baseCommit.present?e("\u57FA\u7EBF\u63D0\u4EA4\u5DF2\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is present: ")+z.baseCommit.sha.slice(0,12):e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is missing: ")+z.baseCommit.sha.slice(0,12)}),z.warnings.includes("dirty-worktree")&&(0,te.jsx)("small",{children:e("\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u4F5C\u6811\u6709\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u4F46\u68C0\u67E5\u4F7F\u7528\u4E34\u65F6\u7D22\u5F15\uFF0C\u4E0D\u53D7\u5F71\u54CD\u3002","Note: your work tree has uncommitted changes; the check uses a temporary index.")}),z.failed?.error&&(0,te.jsx)("pre",{className:"kp-dev-code",children:z.failed.error})]})]})]}),(0,te.jsx)("div",{className:"kp-dev-export",children:(0,te.jsxs)("div",{className:"kp-dev-command-head",children:[(0,te.jsxs)("div",{children:[(0,te.jsx)("strong",{children:e("\u5BFC\u51FA mbox","Export mbox")}),(0,te.jsx)("small",{children:e("\u79BB\u7EBF\u4FDD\u5B58\u8BA8\u8BBA\u4E32\u548C\u8865\u4E01\u7CFB\u5217\uFF0C\u53EF\u76F4\u63A5\u7528\u4E8E git am \u6216\u90AE\u4EF6\u5BA2\u6237\u7AEF","Save threads and series for git am or mail clients")})]}),(0,te.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,te.jsx)("button",{type:"button",className:"kp-btn",disabled:!!s,onClick:()=>{V("thread")},children:s==="thread"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8BA8\u8BBA\u4E32","Thread")}),n.length>1&&(0,te.jsx)("button",{type:"button",className:"kp-btn",disabled:!!s,onClick:()=>{V("series")},children:s==="series"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8865\u4E01\u7CFB\u5217","Series")})]})]})}),(0,te.jsxs)("div",{className:"kp-dev-head",children:[(0,te.jsx)("strong",{children:e("b4 \u547D\u4EE4","b4 commands")}),(0,te.jsx)("small",{children:n.length>1?e("\u4F7F\u7528\u7CFB\u5217 cover letter \u4F5C\u4E3A\u76EE\u6807","Using the series cover letter"):a?`v${a}`:""})]}),p.map(A=>(0,te.jsxs)("div",{className:"kp-dev-command",children:[(0,te.jsxs)("div",{className:"kp-dev-command-head",children:[(0,te.jsxs)("div",{children:[(0,te.jsx)("strong",{children:A.label}),(0,te.jsx)("small",{children:A.description})]}),(0,te.jsxs)("button",{type:"button",className:"kp-btn",disabled:A.text==="",onClick:()=>{y(A.text)},children:[(0,te.jsx)(W,{name:"copy",size:13}),e("\u590D\u5236","Copy")]})]}),A.text?(0,te.jsx)("pre",{className:"kp-dev-code",children:A.text}):(0,te.jsx)("p",{className:"kp-muted",children:e("\u5F53\u524D\u90AE\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 Message-ID","No valid Message-ID")})]},A.key)),(0,te.jsx)("p",{className:"kp-muted",children:e("\u547D\u4EE4\u9700\u8981\u5728\u672C\u673A\u5DF2\u5B89\u88C5 b4 \u540E\u8FD0\u884C\uFF0C\u590D\u5236\u540E\u53EF\u5728\u7EC8\u7AEF\u4E2D\u6267\u884C\u3002","These commands require b4 on your machine. Copy and run them in a terminal.")})]})})}var M=require("react/jsx-runtime");function ga({id:t,filename:n,t:i,notify:a}){let[e,r]=(0,ve.useState)(),[l,s]=(0,ve.useState)("");(0,ve.useEffect)(()=>{let o=new AbortController;return ce("raw.get",{id:t},o.signal).then(h=>{o.signal.aborted||r(h)}).catch(h=>{o.signal.aborted||s(fe(h,i))}),()=>o.abort()},[t]);async function u(o){a(await tt(o)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,M.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,M.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>u(t),children:[(0,M.jsx)(W,{name:"hash",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>u("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,M.jsx)(W,{name:"link",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,M.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&u(e.raw),children:[(0,M.jsx)(W,{name:"copy",size:14}),(0,M.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,M.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Wt(n,e.raw,"message/rfc822"),children:[(0,M.jsx)(W,{name:"download",size:14}),(0,M.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,M.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,M.jsx)("p",{children:l||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function ka({label:t}){return(0,M.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,M.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,M.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,M.jsx)("span",{className:"kp-sr-only",children:t})]})}function Sr({compareFrom:t,openLetter:n,id:i,row:a,box:e,t:r,locale:l,select:s,selectPart:u,notify:o,active:h,onReady:f,aiOpen:d,closeAi:k,overlay:b,divider:x,parent:P,back:D}){let[N,$]=(0,ve.useState)(),[X,z]=(0,ve.useState)(""),[Q,I]=(0,ve.useState)(0),[g]=(0,ve.useState)(()=>We("position/"+i,{})),[p,T]=(0,ve.useState)(t?"versions":n?"letter":["raw","letter","thread","files","versions"].includes(g.tab||"")?g.tab:"letter"),[y,V]=(0,ve.useState)(g.file),[G,C]=(0,ve.useState)(!1),j=(0,ve.useId)(),A=(0,ve.useRef)(g.positions||{}),S=p==="files"?p+"/"+(y||""):p,F=e.diffMode,he=L=>{e.setDiffMode(L),Vt({diffMode:L})},[pe,Fe]=(0,ve.useState)(p==="thread"),[Ce,oe]=(0,ve.useState)(p==="files"),[R,J]=(0,ve.useState)(p==="letter"),[se,ae]=(0,ve.useState)(!1),[Me,Ze]=(0,ve.useState)(""),[w,ee]=(0,ve.useState)(!1);(0,ve.useEffect)(()=>{d&&N?.mail&&ee(!0)},[d,N?.mail]),(0,ve.useEffect)(()=>{h&&f(N?.mail?i:void 0)},[h,f,i,N?.mail]);let re=(0,ve.useRef)(),ge=(0,ve.useRef)(null);(0,ve.useEffect)(()=>{let L=new AbortController;return z(""),lt({id:i,fetch:!0},L.signal).then(E=>{L.signal.aborted||($(E),z(E.error||""))}).catch(E=>{L.signal.aborted||z(fe(E,r))}),()=>L.abort()},[i,Q]),(0,ve.useEffect)(()=>()=>re.current?.abort(),[]),(0,ve.useLayoutEffect)(()=>{if(!N)return;p==="thread"&&Fe(!0),p==="files"&&oe(!0),p==="letter"&&J(!0);let L=ge.current;L&&(L.scrollTop=A.current[S]||0),Ne("position/"+i,{tab:p,file:y,positions:A.current})},[p,S,N,y,i,pe,Ce,R]);let ue=N?.summary,me=N?.mail,Te=e.settings.aiLanguage==="auto"?l:e.settings.aiLanguage,O=ue?.baseSubject||(a.id===i?a.title:""),ie=!!e.flags.favorite[i.toLowerCase()],Le=!!e.flags.read?.[i.toLowerCase()],je=e.flags.watch?.[i.toLowerCase()]!==void 0,Re=N?.thread,dt=me?.patch.files||[],et=N?.revisions?.items||[],qe=N?.seriesParts||[],Qt={letter:"envelope",raw:"document",thread:"chat",files:"diff",versions:"versions"},at=[["letter",r("\u6B63\u6587","Letter")]];at.push(["thread",r("\u8BA8\u8BBA","Discussion"),Math.max(0,(Re?.count??1)-1)]),(dt.length||!N)&&at.push(["files",r("\u4EE3\u7801\u5DEE\u5F02","Diff"),dt.length]),(et.length>1||(ue?.patchVersion??a.version??0)>1)&&at.push(["versions",r("\u7248\u672C","Versions"),et.length]),at.push(["raw",r("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let mt={action:"plain",scope:"mail",label:r("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:r("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+O,citationHint:me&&me.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(me).slice(0,8).map((L,E)=>"P"+(E+1)+"="+L.text.slice(0,75)).join(" | "):void 0},Et={action:"explain",scope:"series",label:r("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length,source:r("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length},ft={action:"thread-summary",scope:"thread",label:r("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:r("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Re?.count??0)},Mt={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:y||dt[0]?.path,label:r("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:y||dt[0]?.path||""},ht={mail:mt,...me?.isPatch?{patch:mt}:{discuss:mt},...qe.length>1?{series:Et}:{},...(Re?.count??0)>1?{thread:ft}:{},...p==="files"&&Mt.filePath?{file:Mt}:{}},pt=(e.settings.followUpPrompts??an(r)).flatMap(L=>{if(!L.visible)return[];let E=ht[L.scope];return E?[{...E,label:L.text}]:[]}),it=p==="files"?Mt:p==="thread"?ft:mt,gt=[...Re?.flat.map(L=>L.summary)??[],...qe],Ue=Array.from(new Map([...ue?[ue]:[],...gt].map(L=>[L.id,{id:L.id,title:L.baseSubject||L.subject,author:L.fromName}])).values()),[_e,Ge]=(0,ve.useState)(),[Ee,Ke]=(0,ve.useState)(""),[Yt,At]=(0,ve.useState)(!1);function ct(L){Ke(L.location.path),Ge(L)}function wt(){let L=_e?.origin;Ge(void 0),requestAnimationFrame(()=>L?.focus({preventScroll:!0}))}let[zt,c]=(0,ve.useState)();function q(L,E,Z,U){if(E&&dt.some(de=>de.path===E))xe(E),Z&&c({path:E,line:Z,sequence:Date.now()});else if(L===i)T("letter"),requestAnimationFrame(()=>{let de=(Z?ge.current?.querySelector('[data-paragraph="'+(Z-1)+'"]'):void 0)||Array.from(ge.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(De=>U&&De.textContent?.includes(U));de&&(de.tabIndex=-1,de.focus(),de.scrollIntoView({block:"center"}))});else{let de=Ue.find(De=>De.id===L)||Re?.flat.find(De=>De.id===L)?.summary;de&&s(L,"title"in de?de.title:de.baseSubject)}b&&k()}let le={...mt,action:"custom",label:r("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",mt.citationHint].filter(Boolean).join(`
`)};function xe(L){V(L),T("files")}async function Ae(){if(re.current)return;let L=new AbortController;re.current=L,ae(!0),Ze("");try{let E=await ce("thread.load",{id:i,fetchRemote:!0},L.signal);if(L.signal.aborted)return;if(E.error&&Ze(E.error),E.thread&&$(Z=>Z&&{...Z,thread:E.thread}),E.thread&&!E.error){let Z=await lt({id:i,fetch:!1},L.signal);L.signal.aborted||$({...Z,thread:E.thread})}}catch(E){L.signal.aborted||Ze(fe(E,r))}finally{re.current=void 0,L.signal.aborted||ae(!1)}}let $e=me?.fromName||ue?.fromName||(i===a.id?a.author:""),ot=me?.fromEmail||ue?.fromEmail||(i===a.id?a.authorEmail:""),Tt=$e&&ot&&$e!==ot?`${$e} <${ot}>`:ot||$e,Ct=me?.mime?.to??me?.to??ue?.to??[],qt=me?.mime?.cc??[],K=me?.rawHeaders?.find(([L])=>L.toLowerCase()==="date")?.[1]||Lt(ue?.date||(i===a.id?a.date:0),l);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{hidden:!!_e,className:"kp-primary-column","data-covered":b&&d,ref:L=>{L&&(L.inert=b&&d)},children:[P&&(0,M.jsxs)("button",{className:"kp-return",onClick:D,children:[(0,M.jsx)(W,{name:"back",size:14}),r("\u8FD4\u56DE ","Back to "),P]}),(0,M.jsxs)("header",{className:"kp-letterhead",children:[(0,M.jsx)("h2",{children:(0,M.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":G,"aria-controls":j,onClick:()=>C(!G),children:[(0,M.jsx)("span",{children:O||r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,M.jsx)(W,{name:"right",size:15})]})}),(0,M.jsxs)("div",{className:"kp-byline",children:[(0,M.jsx)("span",{className:"kp-sender",title:ue?.fromEmail,children:$e}),(0,M.jsx)("span",{children:"\xB7"}),(0,M.jsx)("span",{className:"kp-origin",children:ue?.list||a.list}),(0,M.jsx)("time",{children:Lt(ue?.date||a.date,l)}),(0,M.jsxs)("span",{className:"kp-type",children:[(0,M.jsx)(dn,{type:ue?.type||a.type,version:ue?.patchVersion,t:r}),ue?.patchTotal?" \xB7 "+(ue.isCover?r("\u7CFB\u5217\u8BF4\u660E \xB7 "+ue.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ue.patchTotal+" patches"):r("\u7B2C "+ue.patchIndex+" \u4E2A\uFF0C\u5171 "+ue.patchTotal+" \u4E2A","Patch "+ue.patchIndex+" of "+ue.patchTotal)):""]}),(0,M.jsx)("span",{className:"kp-flex"}),(0,M.jsx)(ye,{icon:"star",label:ie?r("\u53D6\u6D88\u6536\u85CF","Unstar"):r("\u6536\u85CF\u90AE\u4EF6","Star message"),active:ie,onClick:()=>{e.favorite(i,!ie)}}),(0,M.jsx)(ye,{icon:"check",label:Le?r("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):r("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:Le,onClick:()=>{e.markRead(i,!Le)}}),(0,M.jsx)(ye,{icon:"bell",label:je?r("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):r("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:je,onClick:()=>{e.watch(i,!je)}}),(0,M.jsx)(ye,{icon:"hash",label:r("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let L=await tt(i);o(L?r("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)(ye,{icon:"link",label:r("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let L=await tt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");o(L?r("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):r("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,M.jsx)(ye,{icon:"raw",label:r("\u5F00\u53D1\u5DE5\u5177","Developer tools"),onClick:()=>At(!0)}),(0,M.jsx)("a",{className:"kp-tool","aria-label":r("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":r("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,M.jsx)(W,{name:"external"})})]}),(0,M.jsx)("div",{id:j,children:(0,M.jsx)(xt,{open:G,children:(0,M.jsxs)("dl",{className:"kp-address-details",children:[Tt&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:r("\u53D1\u4EF6\u4EBA","From")}),(0,M.jsx)("dd",{children:Tt})]}),Ct.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:r("\u6536\u4EF6\u4EBA","To")}),(0,M.jsx)("dd",{children:Ct.join(", ")})]}),qt.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("dt",{children:r("\u6284\u9001","Cc")}),(0,M.jsx)("dd",{children:qt.join(", ")})]}),(0,M.jsx)("dt",{children:r("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,M.jsx)("dd",{children:K})]})})})]}),(0,M.jsxs)("nav",{className:"kp-tabs","aria-label":r("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[at.map(([L,E,Z])=>(0,M.jsxs)("button",{disabled:!N&&L!=="letter",className:"kp-view-button","aria-label":Z?E+" ("+Z+")":E,"aria-pressed":p===L,onClick:()=>T(L),children:[(0,M.jsx)(W,{name:Qt[L],size:14}),(0,M.jsx)("span",{children:E}),!!Z&&(0,M.jsx)("small",{children:Z})]},L)),(0,M.jsx)("span",{className:"kp-flex"})]}),(0,M.jsx)("div",{className:"kp-reading-layout",children:(0,M.jsxs)("div",{className:"kp-letter-scroll",ref:ge,onScroll:L=>{!N||!L.currentTarget.clientHeight||(A.current[S]=L.currentTarget.scrollTop,Ne("position/"+i,{tab:p,file:y,positions:A.current}))},children:[X&&(0,M.jsxs)("div",{className:"kp-notice",role:"alert",children:[X," ",(0,M.jsx)("button",{onClick:()=>I(L=>L+1),children:r("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(R||p==="letter")&&(0,M.jsx)("div",{className:"kp-document",hidden:p!=="letter",children:me?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(xr,{inspect:ct,mail:me,images:e.settings.loadRemoteImages,language:Te,visible:h&&p==="letter",budget:e.settings.aiContextBudget,t:r,notify:o},i+Te),(0,M.jsx)(sr,{mail:me,parts:qe,select:u,showFile:xe,t:r})]}):X?(0,M.jsx)("p",{className:"kp-muted",children:ue?.excerpt}):(0,M.jsx)(ka,{label:r("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(p==="thread"||pe)&&(0,M.jsx)("div",{hidden:p!=="thread",children:(0,M.jsx)(yr,{inspect:ct,visible:h&&p==="thread",language:Te,budget:e.settings.aiContextBudget,thread:Re,id:i,locale:l,t:r,busy:se,error:Me,load:Ae,open:L=>{if(L===i){T("letter");return}let E=Re?.flat.find(Z=>Z.id===L)?.summary;s(L,E?.baseSubject||E?.subject,E?en({kind:"mail",summary:E,favorite:!!e.flags.favorite[L.toLowerCase()],replyCount:0,isReply:!!E.inReplyTo}):void 0)}},i+Te)}),(p==="files"||Ce)&&me&&(0,M.jsx)("div",{className:"kp-diff-view",hidden:p!=="files",children:(0,M.jsx)(In,{mail:me,t:r,notify:o,path:y,selectPath:V,lineJump:zt,mode:F,setMode:he})}),p==="versions"&&me&&(0,M.jsx)(fr,{mail:me,items:et,compareFrom:t,t:r,select:s,original:()=>{T("letter"),requestAnimationFrame(()=>ge.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),p==="raw"&&(0,M.jsx)(ga,{id:i,filename:Ot(ue||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:r,notify:o})]})})]}),_e&&(0,M.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":b&&d,ref:L=>{L&&(L.inert=b&&d)},children:[(0,M.jsxs)("button",{className:"kp-return",onClick:wt,children:[(0,M.jsx)(W,{name:"back",size:14})," ",r("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,M.jsx)("h3",{children:_e.mail.subject}),(0,M.jsx)("div",{className:"kp-diff-view",children:(0,M.jsx)(In,{mail:_e.mail,path:Ee,selectPath:Ke,mode:F,setMode:he,notify:o,t:r,lineJump:_e.location})})]}),x,(d||w)&&N?.mail&&(0,M.jsx)("aside",{hidden:!d,ref:L=>{L&&(L.inert=!d)},className:"kp-companion kp-analysis","aria-label":r("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,M.jsx)(Cr,{id:i,timeline:N&&(0,M.jsx)(ar,{data:N,lists:e.settings.watchedLists,language:Te,locale:l,budget:e.settings.aiContextBudget,t:r,open:s}),initial:le,choices:pt,current:it,evidence:Ue,showSuggestions:e.settings.showFollowUpSuggestions!==!1,viewSource:q,language:Te,t:r,notify:o,close:k},i+Te+e.settings.aiModel+e.settings.aiProvider)}),Yt&&(0,M.jsx)(Nr,{id:i,parts:qe,revisions:et,patchVersion:ue?.patchVersion,t:r,notify:o,close:()=>At(!1)})]})}var Mr=`.kp {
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
`;var v=require("react/jsx-runtime");function Tr(t){let{t:n}=t.useLocale(),[i,a]=(0,ne.useState)(),[e,r]=(0,ne.useState)(""),[l,s]=(0,ne.useState)(0);return(0,ne.useEffect)(()=>{let u=new AbortController;return r(""),ce("bootstrap",{},u.signal).then(o=>{u.signal.aborted||a(o)}).catch(o=>{u.signal.aborted||r(fe(o,n))}),()=>u.abort()},[l]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:Mr}),i?(0,v.jsx)(wa,{boot:i,...t}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(W,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>s(u=>u+1),children:n("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(ya,{label:n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function ya({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(n,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function wa({boot:t,useLocale:n}){let i=(0,ne.useRef)(c=>c),a=(0,ne.useCallback)(c=>fe(c,i.current),[]),e=Zn(t,a),{t:r,locale:l}=n(e.settings.locale);i.current=r;let[s,u]=(0,ne.useState)(()=>t.listCatalog??t.knownLists.map(c=>({name:c,description:""})));(0,ne.useEffect)(()=>{let c=new AbortController;return ce("catalog.get",{},c.signal).then(q=>{c.signal.aborted||!Array.isArray(q.entries)||q.entries.length===0||u(q.entries)}).catch(()=>{}),()=>c.abort()},[e.settings.http.baseUrl]);let[o,h]=(0,ne.useState)(),[f,d]=(0,ne.useState)("inbox"),[k,b]=(0,ne.useState)(!1),x=(0,ne.useRef)(null),[P,D]=(0,ne.useState)(),N=P===void 0?void 0:P<=730,[$,X]=(0,ne.useState)(()=>We("inbox-width",void 0)),[z,Q]=(0,ne.useState)(()=>We("ai-width",void 0)),[I,g]=(0,ne.useState)(!1),[p,T]=(0,ne.useState)(),[y,V]=(0,ne.useState)(),G=(0,ne.useRef)(null),C=(0,ne.useRef)(null),j=(0,ne.useCallback)(()=>{T(void 0),requestAnimationFrame(()=>G.current?.focus({preventScroll:!0}))},[]);(0,ne.useEffect)(()=>{let c=x.current,q=()=>D(c.clientWidth);q();let le=new ResizeObserver(q);return le.observe(c),()=>le.disconnect()},[]),(0,ne.useEffect)(()=>{let c=q=>{let le=C.current;le?.open&&!le.contains(q.target)&&(le.open=!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[]);let[A,S]=(0,ne.useState)(e.bookmark?.trail??[]),[F,he]=(0,ne.useState)(!1),[pe,Fe]=(0,ne.useState)(0),Ce=(0,ne.useRef)(),oe=(0,ne.useRef)([]),R=(0,ne.useRef)(new Map),J=(0,ne.useRef)(),se=(0,ne.useRef)(null),[ae,Me]=(0,ne.useState)(!1),[Ze,w]=(0,ne.useState)(""),ee=(0,ne.useRef)(),re=(0,ne.useRef)(null),ge=(0,ne.useRef)(null),ue=[...new Set([...e.settings.watchedLists,...Object.keys(t.listCounts||{}),...e.scope?[e.scope]:[]])].filter(c=>!s.some(q=>q.name===c)),me=[...s.map(c=>c.name),...ue],Te=e.selected,O=Te?[{id:Te.id,title:Te.title},...A]:[],ie=O.at(-1)?.id,Le=A.at(-1)?.seriesRow,je=(0,ne.useMemo)(()=>{if(e.filter!=="unread")return e.rows;let c=ie?.toLowerCase();return e.rows.filter(q=>{let le=q.memberIds??[q.id];return le.some(xe=>!e.flags.read?.[xe.toLowerCase()])?!0:c!==void 0&&(q.id.toLowerCase()===c||le.some(xe=>xe.toLowerCase()===c))})},[e.rows,e.filter,e.flags.read,ie]),Re=(0,ne.useMemo)(()=>{let c=je,q=ie?.toLowerCase(),le=c.findIndex($e=>$e.id.toLowerCase()===q);if(le!==-1)return{rows:c,current:le};let xe=Le&&q?c.findIndex($e=>$e.memberIds?.some(ot=>ot.toLowerCase()===q)):-1,Ae=xe>=0?xe:c.findIndex($e=>$e.key===Te?.key);if(Le&&Ae>=0){let $e=c.slice();return $e.splice(Ae+1,0,Le),{rows:$e,current:Ae+1,nested:Le}}return{rows:c,current:Ae}},[je,ie,Te?.key,Le]),dt=(0,ne.useRef)(!1),et=!!ie&&p===ie&&(!N||f==="mail"),qe=Un(P??1e3,k,et,$,z);function Qt(c,q){X(c),q&&Ne("inbox-width",c??null)}function at(c,q){Q(c),q&&Ne("ai-width",c??null)}function mt(c,q,le){let xe=O.findIndex(Ae=>Ae.id===c);xe!==O.length-1&&(T(void 0),le&&(dt.current=!0),xe>=0?oe.current.length=xe:oe.current.push(document.activeElement),S(Ae=>xe>=0?Ae.slice(0,xe):[...Ae,{id:c,title:q||c,seriesRow:le}]),he(!0))}function Et(){T(void 0),S(q=>q.slice(0,-1));let c=oe.current.pop();requestAnimationFrame(()=>c?.focus({preventScroll:!0}))}(0,ne.useEffect)(()=>{Te&&(F||e.bookmark?.row.id===Te.id)&&Ne("reading",{row:Te,trail:A})},[Te,A,F]),(0,ne.useEffect)(()=>{if(!F||!ie)return;let c=ie.toLowerCase(),le=(e.rows.find(Ae=>Ae.id.toLowerCase()===c||Ae.memberIds?.some($e=>$e.toLowerCase()===c))??(e.selected&&(e.selected.id.toLowerCase()===c||e.selected.memberIds?.some(Ae=>Ae.toLowerCase()===c))?e.selected:void 0))?.memberIds??[ie];e.settings.markReadOnOpen!==!1&&e.markRead(le);let xe=le.filter(Ae=>e.flags.watch?.[Ae.toLowerCase()]!==void 0);xe.length>0&&e.watch(xe,!0)},[F,ie,e.markRead,e.watch,e.settings.markReadOnOpen]);let ft=nn(e.draft),Mt=(0,ne.useCallback)(c=>{clearTimeout(ee.current),w(c),ee.current=setTimeout(()=>w(""),3e3)},[]);(0,ne.useEffect)(()=>()=>clearTimeout(ee.current),[]),(0,ne.useLayoutEffect)(()=>{J.current=R.current.get(e.listKey)??0,Fe(0)},[e.listKey]),(0,ne.useLayoutEffect)(()=>{ge.current&&e.loadedKey===e.listKey&&e.rows.length&&J.current!==void 0&&(ge.current.scrollTop=J.current,J.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,ne.useLayoutEffect)(()=>{if(!Le&&!dt.current||Re.current<0)return;Fe(Re.current);let c=ge.current,q=c?.querySelector('[data-index="'+Re.current+'"]');if(!c?.clientHeight||!q)return;let le=q.getBoundingClientRect(),xe=c.getBoundingClientRect();le.top<xe.top?c.scrollTop+=le.top-xe.top:le.bottom>xe.bottom&&(c.scrollTop+=le.bottom-xe.bottom),dt.current=!!Le},[ie,Le,Re.current,k,f,N]),Qn(ge,e.listKey,c=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(c==="older"?e.more&&e.load(!0):e.showNew(!0).then(q=>{q&&Mt(r("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ht(c){if(c===Re.nested){d("mail");return}dt.current=!1,T(void 0),e.setSelected(c),he(!0);let q=c.matchId&&c.matchId!==c.id&&(e.filter==="favorite"||!!e.query);S(q?[{id:c.matchId,title:c.title}]:[]),oe.current=[],d("mail")}(0,ne.useEffect)(()=>{Ce.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Ce.current||(Ce.current=void 0,e.rows[0]&&ht(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function Gt(c,q){ht(c),S(q.id===c.id?[]:[{...q,activityVisit:Date.now()}])}function pt(c){let q=Math.max(0,Math.min(Re.rows.length-1,c));Fe(q),ge.current?.querySelector('[data-index="'+q+'"]')?.focus()}function it(){let c=ge.current;if(!c)return;R.current.set(e.listKey,0),J.current=0;let q=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof c.scrollTo=="function"?c.scrollTo({top:0,behavior:q?"auto":"smooth"}):c.scrollTop=0,Fe(0)}function gt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Ue=()=>{e.sync()},_e=()=>{C.current&&(C.current.open=!1)},Ge=[{keys:["/"],label:r("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:r("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:r("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:r("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:r("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ee,Ke]=(0,ne.useState)(()=>new Date);(0,ne.useEffect)(()=>{let c;function q(){clearTimeout(c);let le=new Date;Ke(le);let xe=new Date(le);xe.setHours(24,0,0,0),c=setTimeout(q,xe.getTime()-le.getTime())}return q(),document.addEventListener("visibilitychange",q),()=>{clearTimeout(c),document.removeEventListener("visibilitychange",q)}},[]);let Yt=(0,ne.useMemo)(()=>Vn(Ee,l),[Ee,l]),At=Re.rows.some(c=>(c.memberIds??[c.id]).some(q=>!e.flags.read?.[q.toLowerCase()])),ct=e.failedLists.length>0||e.syncError!=="",wt=e.syncing?r("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):ct?r("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):r("\u66F4\u591A\u64CD\u4F5C","More actions"),zt="";return(0,v.jsxs)("section",{ref:x,"aria-label":r("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":f,"data-dragging":I,"data-ai-overlay":qe.overlay,style:{"--kp-inbox-width":qe.inbox+"px","--kp-ai-width":qe.ai+"px"},onKeyDown:c=>{if(c.key==="Escape"&&C.current?.open){c.preventDefault(),_e();return}if(c.key==="Escape"&&et&&!o&&!c.defaultPrevented&&!c.nativeEvent.isComposing){c.preventDefault(),j();return}if(!(o||c.metaKey||c.ctrlKey||c.altKey||/INPUT|TEXTAREA|SELECT/.test(c.target.tagName))){if(c.key==="?"){c.preventDefault(),h("shortcuts");return}c.key==="/"&&(c.preventDefault(),b(!1),d("inbox"),requestAnimationFrame(()=>re.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(c.key)&&Re.rows.length&&ge.current?.contains(c.target)&&(c.preventDefault(),pt(pe+(["j","ArrowDown"].includes(c.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[N?f==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{d("inbox"),requestAnimationFrame(()=>pt(pe))},children:[(0,v.jsx)(W,{name:"back",size:14}),r("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(ye,{icon:"panel",label:k?r("\u663E\u793A\u5217\u8868","Show list"):r("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>b(!k)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(W,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":r("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:c=>{e.setScope(c.target.value),d("inbox"),b(!1)},children:[(0,v.jsx)("option",{value:"",children:r("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:r("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(c=>(0,v.jsx)("option",{value:c,children:c},c))}),(0,v.jsx)("optgroup",{label:r("\u5176\u4ED6\u5F52\u6863","Other archives"),children:me.filter(c=>!e.settings.watchedLists.includes(c)).map(c=>(0,v.jsx)("option",{value:c,children:c},c))})]}),(0,v.jsx)(W,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(W,{name:"search"}),(0,v.jsx)("input",{ref:re,list:"kp-search-history",onKeyDown:c=>{if(!c.nativeEvent.isComposing)if(c.key==="Escape")Ce.current=void 0,e.applyQuery("");else if(c.key==="Enter"){c.preventDefault();let q=e.draft.trim();e.loadedKey===e.listKey&&q===e.query&&!e.busy?e.rows[0]&&ht(e.rows[0]):(Ce.current=q,e.applyQuery(q))}else c.key==="ArrowDown"&&(c.preventDefault(),pt(0))},type:"search",value:e.draft,placeholder:r("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":r("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:r("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:c=>{Ce.current=void 0,e.setDraft(c.target.value),d("inbox"),b(!1)}}),(0,v.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(c=>(0,v.jsx)("option",{value:c},c))}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(ye,{icon:"tune",label:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>h("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(ye,{icon:"refresh",label:e.syncing?r("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?r("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+qn(e.lastSync,r):r("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Ue})}),(0,v.jsx)(ye,{icon:"gear",label:r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>h("settings")}),(0,v.jsx)(ye,{icon:"question",label:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>h("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:C,onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||_e()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":wt,"data-tooltip":wt,children:[(0,v.jsx)(W,{name:"more"}),(e.syncing||ct)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":e.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{_e(),h("filter")},children:[(0,v.jsx)(W,{name:"tune",size:14}),r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{_e(),Ue()},children:[(0,v.jsx)(W,{name:"refresh",size:14}),e.syncing?r("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):r("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{_e(),h("settings")},children:[(0,v.jsx)(W,{name:"gear",size:14}),r("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{_e(),h("shortcuts")},children:[(0,v.jsx)(W,{name:"question",size:14}),r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:G,className:"kp-ai-toggle","aria-expanded":et,"aria-label":r("AI \u89E3\u8BFB","AI reader"),disabled:!ie||y!==ie&&!(N&&f==="inbox"),onClick:()=>{et?j():(d("mail"),T(ie))},children:[(0,v.jsx)(W,{name:et?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:r("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Qe,{children:e.failedLists.length>0?r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):r("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(W,{name:"refresh",size:13}),e.syncing?r("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):r("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:c=>{c&&(c.inert=!N&&k)},className:"kp-inbox","aria-label":r("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":r("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",r("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",r("\u672A\u8BFB","Unread")],["favorite","star",r("\u6536\u85CF","Starred")],["watch","bell",r("\u5173\u6CE8","Watched")]].map(([c,q,le])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===c,onClick:()=>e.setFilter(c),onDoubleClick:xe=>{xe.preventDefault(),it()},children:[(0,v.jsx)(W,{name:q,size:14}),le]},c)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:r("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:se,"aria-expanded":ae,onClick:()=>Me(!ae),children:[r("\u89C6\u56FE","Views")," ",(0,v.jsx)(W,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:r("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(ye,{icon:"check",label:r("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!At,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(ye,{icon:e.compact?"dense":"detailed",label:e.compact?r("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):r("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(c=>!c)})]}),(0,v.jsx)(xt,{open:ae&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(c=>(0,v.jsx)("button",{onClick:()=>{e.setMode(c.mode??"topic"),e.setScope(c.scope??""),e.setFilter(c.readFilter??"all"),e.applyQuery(c.query),Me(!1),se.current?.focus({preventScroll:!0})},children:c.name},c.id))})}),(ft.author||ft.type||ft.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(c=>ft[c]).map(c=>(0,v.jsxs)("button",{title:r("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(mn({...ft,[c]:""})),children:[ft[c]," \xD7"]},c)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?r("\u4EC5\u8865\u4E01","Patches"):r("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?r("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,c])=>!c.error).map(([c])=>c).join(", "):r("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:e.searchingList?r("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):r("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:e.cancelSearch,children:r("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?r("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?r("\u641C\u7D22 ","Search ")+e.scope:r("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:ge,onScroll:c=>{J.current===void 0&&R.current.set(e.listKey,c.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:r("\u91CD\u8BD5","Retry")})]}),Re.rows.map((c,q)=>{let le=c.memberIds??[c.id],xe=le.some(Z=>e.flags.favorite[Z.toLowerCase()]),Ae=le.some(Z=>!e.flags.read?.[Z.toLowerCase()]),$e=le.some(Z=>{let U=e.flags.watch?.[Z.toLowerCase()];return U!==void 0&&c.date>U}),ot=Yt(c.date),Tt=ot.heading,Ct=c===Re.nested,qt=!Ct&&zt!==Tt;Ct||(zt=Tt);let K=c.activity?.revision,L=c.activity?.reply,E=(0,v.jsx)(dn,{type:c.type,t:r,version:c.version});return(0,v.jsxs)("div",{children:[qt&&(0,v.jsxs)("div",{className:"kp-day",children:[Tt," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":q,tabIndex:q===Math.min(pe,Re.rows.length-1)?0:-1,onFocus:()=>Fe(q),className:"kp-mail-row","data-kind":c.type,"data-series-child":Ct||void 0,"data-unread":Ae||void 0,"aria-current":Re.current===q,onClick:()=>ht(c),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[Ae&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&E,(0,v.jsx)("strong",{title:c.title,children:c.title})]}),!e.compact&&c.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[c.previewSource==="reply"&&r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),c.previewSource==="part"&&r("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),c.preview]}),!e.compact&&c.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:r("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+c.filePath,children:[(0,v.jsx)(W,{name:"files",size:12}),c.fileCountLabel&&c.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:r(c.fileCountLabel+" \u4E2A\u6587\u4EF6",c.fileCountLabel+" files")}),(0,v.jsx)("code",{children:c.filePath.split("/").pop()}),c.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",c.additions]}),c.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",c.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(c.parts??0)>1&&(0,v.jsx)("span",{children:r(c.parts+" \u4E2A\u8865\u4E01",c.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:c.list}),e.compact&&E,(0,v.jsxs)("span",{className:"kp-row-author",children:[c.lastAuthor?(e.compact?"":c.author+" \xB7 ")+r("\u56DE\u590D ","Reply \xB7 ")+c.lastAuthor:c.author,!e.compact&&!c.preview&&!c.filePath&&!c.lastAuthor&&c.authorEmail&&c.authorEmail!==c.author&&" <"+c.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),$e&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:r("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),xe&&(0,v.jsx)(W,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:ot.iso,title:ot.full,children:ot.label}),c.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(W,{name:"reply",size:12}),c.replies]})]})]}),e.filter==="favorite"&&(K||L)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[K&&(0,v.jsxs)("button",{onClick:()=>Gt(c,K),children:[(0,v.jsx)(W,{name:"versions",size:12}),r("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+K.version]}),L&&(0,v.jsxs)("button",{title:L.excerpt||L.title,onClick:()=>Gt(c,L),children:[(0,v.jsx)(W,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[r("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+L.author,L.excerpt&&" \xB7 "+L.excerpt]})]})]})]},c.key)}),!Re.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(c,q)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},q)),(0,v.jsx)("span",{className:"kp-sr-only",children:r("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?r("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?r("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?r("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?r("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?r("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):r("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:gt,children:r("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:Ue,children:r("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?r("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):r("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!N&&!k&&(0,v.jsx)(Cn,{label:r("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:qe.inboxMax,size:qe.inbox,resize:Qt,dragging:g}),(0,v.jsx)("main",{className:"kp-reader","aria-label":r("\u9605\u8BFB\u5668","Reader"),children:Te&&N!==void 0&&(F||!N||f==="mail")?O.map((c,q)=>(0,v.jsx)("div",{className:"kp-route",hidden:q!==O.length-1,children:(0,v.jsx)(Sr,{id:c.id,compareFrom:c.compareFrom,openLetter:!!c.activityVisit&&!c.compareFrom,active:q===O.length-1,onReady:V,aiOpen:et&&q===O.length-1,closeAi:j,overlay:qe.overlay,parent:q>0?O[q-1]?.title:void 0,back:Et,divider:et&&!qe.overlay&&q===O.length-1?(0,v.jsx)(Cn,{reverse:!0,label:r("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:qe.ai,min:240,max:qe.aiMax,resize:at,dragging:g}):null,row:Te,box:e,t:r,locale:l,notify:Mt,select:mt,selectPart:le=>mt(le.id,le.baseSubject,en({kind:"mail",summary:le,favorite:!1,replyCount:0,isReply:!!le.inReplyTo}))})},JSON.stringify([c.id,c.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(W,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?r("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):r("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),o==="settings"&&(0,v.jsx)(Jn,{boot:t,knownLists:me,box:e,t:r,close:()=>h(void 0)}),o==="filter"&&(0,v.jsx)(Xn,{boot:t,box:e,t:r,close:()=>h(void 0)}),o==="shortcuts"&&(0,v.jsx)(jt,{title:r("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:r("\u5173\u95ED","Close"),close:()=>h(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:Ge.map(c=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:c.keys.map(q=>(0,v.jsx)("kbd",{children:q},q))}),(0,v.jsx)("dd",{children:c.label})]},c.keys.join("+")+c.label))})}),Ze&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:Ze})]})}function Rr(){return{inject:["slots","locale"],apply(t){let n=jn(t),i=()=>(0,An.createElement)(Tr,{useLocale:n.useLocale}),a=({size:e=19}={})=>(0,An.createElement)(W,{name:"post",size:e});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},i)),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(n.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var Ca=Rr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
