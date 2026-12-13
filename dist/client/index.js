/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var Nn=Object.defineProperty;var Ur=Object.getOwnPropertyDescriptor;var _r=Object.getOwnPropertyNames;var Kr=Object.prototype.hasOwnProperty;var Qr=(t,r)=>{for(var i in r)Nn(t,i,{get:r[i],enumerable:!0})},Gr=(t,r,i,a)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of _r(r))!Kr.call(t,n)&&n!==i&&Nn(t,n,{get:()=>r[n],enumerable:!(a=Ur(r,n))||a.enumerable});return t};var Yr=t=>Gr(Nn({},"__esModule",{value:!0}),t);var Ba={};Qr(Ba,{plugin:()=>qa});module.exports=Yr(Ba);var Wt=require("react");var _t=require("react");function Un(t){let r=e=>t.locale.subscribe(e),i=()=>t.locale.getSnapshot();function a(e="auto"){let l=(0,_t.useSyncExternalStore)(r,i,i),o=typeof l?.active=="string"?l.active:"en",c=String(e==="auto"?o:e).toLowerCase().startsWith("zh");return(0,_t.useCallback)((d,f)=>c?d:f,[c])}function n(e="auto"){let l=(0,_t.useSyncExternalStore)(r,i,i),o=typeof l?.active=="string"?l.active:"en",c=String(e==="auto"?o:e).toLowerCase().startsWith("zh");return{t:(0,_t.useCallback)((f,g)=>c?f:g,[c]),locale:c?"zh":"en"}}return{useT:a,useLocale:n,localeSnapshot:i}}function _n(t,r,i=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let a=i-t;if(a<0)return r("\u521A\u521A","just now");let n=Math.floor(a/6e4);if(n<1)return r("\u521A\u521A","just now");if(n<60)return r(`${n} \u5206\u949F\u524D`,`${n}m ago`);let e=Math.floor(n/60);if(e<24)return r(`${e} \u5C0F\u65F6\u524D`,`${e}h ago`);let l=Math.floor(e/24);return l===1?r("\u6628\u5929","yesterday"):l<30?r(`${l} \u5929\u524D`,`${l}d ago`):Zr(t)}function Zr(t){if(!t||!Number.isFinite(t))return"\u2014";let r=new Date(t),i=a=>String(a).padStart(2,"0");return`${r.getFullYear()}-${i(r.getMonth()+1)}-${i(r.getDate())}`}function Tt(t,r="zh"){if(!t||!Number.isFinite(t))return"\u2014";let i=new Date(t);try{return i.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function rn(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var ne=require("react");var Jr=/^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/,Xr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","base-commit","prerequisite-patch-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),ea={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id","base-commit":"Base-commit","prerequisite-patch-id":"Prerequisite-patch-id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Kn(t){let r=t.toLowerCase(),i=r.split("/").pop()??r;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Qn(t){let r=t.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function ta(t){let r=t.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let l=0;l<r.length;l+=1){if(/^diff --git /.test(r[l])){i=l;break}if(/^--- /.test(r[l])&&l+2<r.length&&/^\+\+\+ /.test(r[l+1])&&/^@@ /.test(r[l+2])){i=l;break}}if(i<0){let l=r.findIndex(o=>/^@@ -\d/.test(o));if(l>=0){let o=l;for(;o>0&&(/^--- /.test(r[o-1])||/^\+\+\+ /.test(r[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:t.trim()};let a=r.slice(0,i).join(`
`),n=r.slice(i).join(`
`),e=[];for(let l of a.split(`
`)){if(/^---\s*$/.test(l))break;e.push(l)}return{diffText:n,commitMessage:e.join(`
`).trim()}}function na(t){let r={},a=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let n of a){let e=Jr.exec(n.trim());if(e===null)continue;let l=e[1];if(!Xr.has(l.toLowerCase()))continue;let o=ea[l.toLowerCase()]??l;r[o]===void 0&&(r[o]=[]),r[o].includes(e[2].trim())||r[o].push(e[2].trim())}return r}function ra(t){let r='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(r).exec(t);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(a!==null){let n=a[1],e=a[2];if(n===e)return{oldPath:n,newPath:e};let o=t.slice(11).split(" b/");return o.length>=2?(n=o[0].replace(/^a\//,""),e=o.slice(1).join(" b/"),{oldPath:n,newPath:e}):{oldPath:n,newPath:e}}}function Gn(t){let r=(t??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=ta(r),n=na(r);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:n,patchIds:[],diffText:""};let l=15e5,o=i.length>l,c=(o?i.slice(0,l):i).split(`
`),d=[],f,g,m=0,h=0,y=!1,M=!1,P=()=>{f!==void 0&&d.push(f),f=void 0,g=void 0},N=(I,L)=>{P();let k=L==="/dev/null"?I:L,b={oldPath:I,newPath:L,path:k,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Kn(k)};return f=b,y=!1,M=!1,b};for(let I=0;I<c.length;I+=1){let L=c[I];if(L.startsWith("diff --git ")){let x=ra(L),_=x?.oldPath??"unknown",ee=x?.newPath??"unknown";N(_,ee).headerLines.push(L);continue}if(L.startsWith("--- ")&&I+1<c.length&&c[I+1].startsWith("+++ ")){let x=Qn(L.slice(4).split("	")[0]),_=Qn(c[I+1].slice(4).split("	")[0]);f!==void 0&&f.hunks.length===0&&!M?f!==void 0&&(f.oldPath=f.oldPath!=="unknown"&&x==="/dev/null"?f.oldPath:x,f.newPath=_,f.path=_==="/dev/null"?f.oldPath!=="/dev/null"?f.oldPath:x:_,f.language=Kn(f.path)):N(x,_),M=!0,f!==void 0&&(f.newPath==="/dev/null"||f.status==="removed"?(f.status="removed",f.path=f.oldPath==="/dev/null"?f.path:f.oldPath):(f.oldPath==="/dev/null"||f.status==="added")&&(f.status="added"),f.headerLines.push(L),f.headerLines.push(c[I+1])),I+=1;continue}if(f===void 0)if(/^@@ -\d/.test(L))N("unknown","unknown");else continue;let k=f;if(k===void 0)continue;if(L.startsWith("new file mode")){k.status="added",k.headerLines.push(L);continue}if(L.startsWith("deleted file mode")){k.status="removed",k.headerLines.push(L);continue}if(L.startsWith("rename from ")){k.status="renamed",k.oldPath=L.slice(12).trim(),k.headerLines.push(L);continue}if(L.startsWith("rename to ")){k.status="renamed",k.newPath=L.slice(10).trim(),k.path=k.newPath,k.headerLines.push(L);continue}if(L.startsWith("copy from ")){k.status="copied",k.oldPath=L.slice(10).trim(),k.headerLines.push(L);continue}if(L.startsWith("copy to ")){k.status="copied",k.newPath=L.slice(8).trim(),k.path=k.newPath,k.headerLines.push(L);continue}if(L.startsWith("GIT binary patch")||L.startsWith("Binary files ")&&L.endsWith(" differ")){k.isBinary=!0,k.status="binary",k.headerLines.push(L),y=!0;continue}if(y){k.headerLines.length<40&&k.headerLines.push(L);continue}if(L.startsWith("index ")||L.startsWith("similarity index ")||L.startsWith("dissimilarity index ")||L.startsWith("old mode ")||L.startsWith("new mode ")){k.headerLines.push(L);continue}let b=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(L);if(b!==null){g={oldStart:Number(b[1]),oldLines:b[2]===void 0?1:Number(b[2]),newStart:Number(b[3]),newLines:b[4]===void 0?1:Number(b[4]),header:b[5].trim(),lines:[]},k.hunks.push(g),m=g.oldStart,h=g.newStart;continue}if(g!==void 0){if(m>=g.oldStart+g.oldLines&&h>=g.newStart+g.newLines&&!L.startsWith("\\")){g=void 0;continue}if(L.startsWith("+")&&!L.startsWith("+++ ")){let x=L.slice(1);g.lines.push({type:"+",text:x,newNo:h}),h+=1,k.additions+=1}else if(L.startsWith("-")&&!L.startsWith("--- ")){let x=L.slice(1);g.lines.push({type:"-",text:x,oldNo:m}),m+=1,k.deletions+=1}else if(L.startsWith(" ")){let x=L.slice(1);g.lines.push({type:" ",text:x,oldNo:m,newNo:h}),m+=1,h+=1}else L.startsWith("\\")?g.lines.push({type:"\\",text:L.slice(1).trim()}):L===""&&(g.lines.push({type:" ",text:"",oldNo:m,newNo:h}),m+=1,h+=1)}}P();let $=new Map;for(let I of d){let L=$.get(I.path);if(!L){$.set(I.path,I);continue}L.hunks.push(...I.hunks),L.headerLines.push(...I.headerLines),L.additions+=I.additions,L.deletions+=I.deletions,L.isBinary||=I.isBinary}let ae=[...$.values()],K=0,H=0;for(let I of ae)K+=I.additions,H+=I.deletions,I.status==="added"&&(I.oldPath="/dev/null"),I.status==="removed"&&(I.newPath="/dev/null"),I.isBinary&&(I.language="binary");for(let I of ae)I.status==="modified"&&I.hunks.length===0&&I.headerLines.some(L=>L.startsWith("rename from"))&&(I.status="renamed");return{isPatch:!0,files:ae,additions:K,deletions:H,subjectTags:[],commitMessage:a,trailers:n,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function Yn(t){let r=t.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return t;let i=r.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return t;let a=r.bodyText,n=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(n)){let u=o.index+o[0].length,c=a.slice(u).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(c)?.[1]?.toLowerCase()===r.id.toLowerCase()){a=a.slice(0,o.index);break}}let e=Gn(a);if(!e.isPatch)return t;let l={files:e.files.map(o=>o.path),additions:e.additions,deletions:e.deletions};return{...t,summary:{...t.summary,...l},mail:{...r,...l,bodyText:a,patch:e}}}var Et=class extends Error{code;detail;constructor(r,i="lore-lens/error",a){super(r),this.name="ApiError",this.code=i,this.detail=a}};async function aa(t,r){let i=await t.text(),a;try{a=JSON.parse(i)}catch{throw new Et(`Lore Lens RPC ${r} returned HTTP ${t.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let n=a&&"error"in a?a.error:void 0;throw new Et(n?.message??`Lore Lens RPC ${r} failed`,n?.code??"lore-lens/rpc")}return a.value}async function pe(t,r={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:r}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(n){if(n instanceof DOMException&&n.name==="AbortError")throw n;let e=n instanceof Error?n.message:String(n);throw new Et(`Unable to reach Lore Lens backend: ${e}`,"lore-lens/network",e)}return aa(a,t)}async function at(t,r){return Yn(await pe("mail.get",t,r))}async function Kt(t,r,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(c){if(c instanceof DOMException&&c.name==="AbortError")return;let d=c instanceof Error?c.message:String(c);throw new Et(`Unable to reach Lore Lens backend: ${d}`,"lore-lens/network",d)}if(!a.ok||!a.body){let c=await a.text().catch(()=>""),d=`AI request failed with HTTP ${a.status}`,f="ai/http";try{let g=JSON.parse(c);g.error?.message&&(d=g.error.message),g.error?.code&&(f=g.error.code)}catch{c.trim()!==""&&(d=c.trim().slice(0,400))}r.onError?.({code:f,message:d});return}let n=a.body.getReader(),e=new TextDecoder,l="",o=!1,u=c=>{let d="message",f=[];for(let m of c.split(`
`)){let h=m.replace(/\r$/,"");h.startsWith("event:")?d=h.slice(6).trim():h.startsWith("data:")&&f.push(h.slice(5).trim())}if(f.length===0)return;let g;try{g=JSON.parse(f.join(`
`))}catch{g={text:f.join(`
`)}}d==="meta"?r.onMeta?.(g):d==="delta"?r.onDelta?.(typeof g.text=="string"?g.text:""):d==="done"?(o=!0,r.onDone?.(g)):d==="error"&&(o=!0,r.onError?.(g))};try{for(;;){let{done:c,value:d}=await n.read();if(c)break;l+=e.decode(d,{stream:!0});let f;for(;(f=/\r?\n\r?\n/.exec(l))!==null;){let g=l.slice(0,f.index);l=l.slice(f.index+f[0].length),u(g)}}l+=e.decode(),l.trim()&&u(l),!o&&!i?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(c){if(c instanceof DOMException&&c.name==="AbortError")return;r.onError?.({code:"ai/stream",message:c instanceof Error?c.message:String(c)})}finally{try{n.releaseLock()}catch{}}}function Qt(t,r,i="text/plain;charset=utf-8"){let a=new Blob([r],{type:i}),n=URL.createObjectURL(a),e=document.createElement("a");e.href=n,e.download=t,e.rel="noopener",document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}async function lt(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let i=document.execCommand("copy");return r.remove(),i}catch{return!1}}var Lt=require("react");var Zn={post:[{tag:"path",d:"M18.967 13.741C18.967 15.805 18.967 16.904 18.151 17.72C17.334 18.537 16.021 18.537 13.394 18.537L10.606 18.537C7.979 18.537 6.666 18.537 5.849 17.72C5.033 16.904 5.033 15.591 5.033 12.964C5.033 10.337 5.033 9.022 5.849 8.207C6.666 7.39 7.979 7.39 10.606 7.39L12.381 7.39",strokeLinecap:"round",strokeWidth:1.125},{tag:"path",d:"M7.649 10.179L9.269 11.528C10.645 12.676 11.335 13.25 12.149 13.25C12.943 13.236 13.385 12.894 14.381 12.178",strokeLinecap:"round",strokeWidth:1.125},{tag:"ellipse",cx:17.261,cy:8.333,rx:2.869,ry:2.869,stroke:"#2563eb",strokeWidth:1.125},{tag:"path",d:"M20.608 12.69L18.978 10.645",strokeLinecap:"round",stroke:"#2563eb",strokeWidth:1.125}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],caretDown:[{tag:"path",d:"M12.3704 15.8351L18.8001 9.20467C19.2013 8.79094 18.9581 8 18.4297 8H5.5703C5.04189 8 4.79869 8.79094 5.1999 9.20467L11.6296 15.8351C11.8427 16.0549 12.1573 16.0549 12.3704 15.8351Z",fill:"currentColor",stroke:"none"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],sparkles:[{tag:"path",d:"M11.597 10.9016C11.8669 11.386 12.0131 11.5933 12.2123 11.7881C12.4115 11.9829 12.6142 12.1336 13.0985 12.4037L13.5393 12.6495C15.2434 13.5998 16.4286 14.0405 16.4286 14.7853C16.4286 15.5301 15.2434 15.9708 13.5393 16.9211L13.0985 17.167C12.6142 17.437 12.3998 17.592 12.2123 17.7825C12.0248 17.9731 11.8669 18.1846 11.597 18.669L11.3512 19.11C10.4013 20.8147 9.96076 22.0003 9.21627 22.0003C8.47178 22.0003 8.0311 20.8148 7.08116 19.11L6.8354 18.669C6.56546 18.1846 6.37271 17.9453 6.21633 17.7825C6.03141 17.6002 5.81445 17.437 5.33019 17.1669L4.88932 16.9211C3.18522 15.9708 2 15.53 2 14.7853C2 14.0405 3.18522 13.5998 4.88932 12.6495L5.33019 12.4036C5.81444 12.1336 6.05392 11.9709 6.21633 11.788C6.41103 11.6099 6.56545 11.3861 6.8354 10.9016L7.08116 10.4606C8.0311 8.75587 8.47178 7.57031 9.21627 7.57031C9.96076 7.57031 10.4013 8.75587 11.3512 10.4606L11.597 10.9016Z",strokeLinecap:"round"},{tag:"path",d:"M15.9908 3.38516C16.103 3.58659 16.1638 3.67274 16.2467 3.75375C16.3295 3.83476 16.4138 3.89743 16.6152 4.00971L16.7985 4.11194C17.5071 4.50706 18 4.69033 18 5C18 5.30967 17.5071 5.49294 16.7985 5.88806L16.6152 5.99029C16.4138 6.10257 16.3247 6.16703 16.2467 6.24625C16.1687 6.32547 16.103 6.41341 15.9908 6.61484L15.8886 6.79822C15.4936 7.50704 15.3104 8 15.0008 8C14.6912 8 14.508 7.50704 14.1129 6.79822L14.0107 6.61484C13.8985 6.41341 13.8183 6.31391 13.7533 6.24623C13.6764 6.17041 13.5862 6.10256 13.3848 5.99027L13.2015 5.88805C12.4929 5.49292 12 5.30966 12 4.99998C12 4.69031 12.4929 4.50705 13.2015 4.11192L13.3848 4.0097C13.5862 3.89741 13.6858 3.82975 13.7533 3.75374C13.8343 3.67966 13.8985 3.58659 14.0107 3.38516L14.1129 3.20178C14.508 2.49296 14.6912 2 15.0008 2C15.3104 2 15.4936 2.49296 15.8886 3.20178L15.9908 3.38516Z",strokeLinecap:"round"},{tag:"path",d:"M20.6605 8.92344C20.7354 9.05772 20.7759 9.11516 20.8311 9.16917C20.8863 9.22317 20.9425 9.26495 21.0768 9.33981L21.199 9.40796C21.6714 9.67138 22 9.79355 22 10C22 10.2064 21.6714 10.3286 21.199 10.592L21.0768 10.6602C20.9425 10.735 20.8831 10.778 20.8311 10.8308C20.7791 10.8836 20.7354 10.9423 20.6605 11.0766L20.5924 11.1988C20.329 11.6714 20.2069 12 20.0005 12C19.7941 12 19.672 11.6714 19.4086 11.1988L19.3405 11.0766C19.2657 10.9423 19.2122 10.8759 19.1689 10.8308C19.1176 10.7803 19.0575 10.735 18.9232 10.6602L18.801 10.592C18.3286 10.3286 18 10.2064 18 9.99999C18 9.79354 18.3286 9.67137 18.801 9.40795L18.9232 9.3398C19.0575 9.26494 19.1239 9.21983 19.1689 9.16916C19.2229 9.11977 19.2657 9.05772 19.3405 8.92344L19.4086 8.80119C19.672 8.32864 19.7941 8 20.0005 8C20.2069 8 20.329 8.32864 20.5924 8.80119L20.6605 8.92344Z",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}],document:[{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}]};var Ie=require("react/jsx-runtime");function G({name:t,size:r=16,filled:i=!1,viewBox:a="0 0 24 24"}){let n=Zn[t];return(0,Ie.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:a,fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:n.map((e,l)=>e.tag==="circle"?(0,Ie.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},l):e.tag==="ellipse"?(0,Ie.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},l):(0,Ie.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},l))})}function Jn(){return(0,Lt.useEffect)(()=>{let t=document.createElement("div");t.className="kp-floating-tooltip",t.setAttribute("role","tooltip"),t.setAttribute("popover","manual"),document.body.appendChild(t);let r=null,i,a=0,n=()=>{t.dataset.visible="false";try{t.matches(":popover-open")&&t.hidePopover?.()}catch{t.style.display="none"}},e=()=>{clearTimeout(i),cancelAnimationFrame(a),r=null,n()},l=(h,y)=>{t.textContent=y,t.style.left="0px",t.style.top="0px",t.style.display="";try{t.showPopover?.()}catch{}t.dataset.visible="false";let M=h.getBoundingClientRect(),P=t.getBoundingClientRect(),N=6,$=8,ae=M.left+M.width/2-P.width/2;ae=Math.max($,Math.min(window.innerWidth-P.width-$,ae));let H=!!h.closest(".kp-question, .kp-answer-meta, .kp-inline-state")?M.top-P.height-N:M.bottom+N;H<$&&(H=M.bottom+N),H+P.height>window.innerHeight-$&&(H=Math.max($,M.top-P.height-N)),t.style.left=Math.round(ae)+"px",t.style.top=Math.round(H)+"px",a=requestAnimationFrame(()=>{r===h&&(t.dataset.visible="true")})},o=h=>{let y=h.dataset.tooltip;if(!y)return;let M=h.querySelector(".kp-scope-label, .kp-pending-label");M&&M.getClientRects().length>0||(clearTimeout(i),cancelAnimationFrame(a),i=setTimeout(()=>{r=h,l(h,y)},60))},u=h=>h instanceof Element?h.closest("[data-tooltip]"):null,c=h=>{let y=u(h.target);y!==r&&(y?o(y):r!==null&&e())},d=h=>{let y=u(h.target);if(!y)return;let M=h.relatedTarget;M instanceof Node&&y.contains(M)||(y===r||r===null)&&e()},f=h=>{let y=u(h.target);y&&y.matches(":focus-visible")&&o(y)},g=h=>{let y=u(h.target);if(!y)return;let M=h.relatedTarget;M instanceof Node&&y.contains(M)||e()},m=()=>{r!==null&&e()};return document.addEventListener("pointerover",c),document.addEventListener("pointerout",d),document.addEventListener("focusin",f),document.addEventListener("focusout",g),document.addEventListener("pointerdown",e,!0),window.addEventListener("scroll",m,!0),window.addEventListener("resize",m),()=>{clearTimeout(i),cancelAnimationFrame(a),document.removeEventListener("pointerover",c),document.removeEventListener("pointerout",d),document.removeEventListener("focusin",f),document.removeEventListener("focusout",g),document.removeEventListener("pointerdown",e,!0),window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",m),t.remove()}},[]),null}function Ye({children:t,title:r}){return(0,Ie.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,Ie.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Ie.jsx)(G,{name:"right",size:15})}),t]})}function an({expanded:t,onClick:r,children:i}){return(0,Ie.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:r,children:(0,Ie.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Ie.jsx)(G,{name:"right",size:13}),i]})})}function Nt({open:t,children:r}){let i=(0,Lt.useRef)(null),[a,n]=(0,Lt.useState)(t);return(0,Lt.useLayoutEffect)(()=>{let e=i.current;if(e.inert=!t,t){n(!0);return}if(!a)return;let l=e.getAnimations?.()??[];if(!l.length){n(!1);return}let o=!1;return Promise.allSettled(l.map(u=>u.finished)).then(()=>{o||n(!1)}),()=>{o=!0}},[t,a]),(0,Ie.jsx)("div",{ref:i,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,Ie.jsx)("div",{children:(t||a)&&r})})}function Re({icon:t,label:r,className:i,onClick:a,active:n,expanded:e,disabled:l,count:o,iconSize:u,type:c="button"}){return(0,Ie.jsxs)("button",{type:c,className:"kp-tool"+(i?" "+i:""),"aria-label":o?r+" ("+o+")":r,"data-tooltip":o?r+" ("+o+")":r,"aria-pressed":n,"aria-expanded":e,disabled:l,onClick:a,children:[(0,Ie.jsx)(G,{name:t,size:u,filled:t==="star"&&n}),o!==void 0&&o>0&&(0,Ie.jsx)("small",{"aria-hidden":"true",children:o})]})}function $t({title:t,closeLabel:r="Close",close:i,children:a}){let n=(0,Lt.useRef)(null);return(0,Lt.useEffect)(()=>{let e=n.current;return e.showModal(),()=>e.close()},[]),(0,Ie.jsx)("dialog",{ref:n,className:"kp-dialog","aria-label":t,onCancel:i,onClick:e=>{e.target===n.current&&i()},children:(0,Ie.jsxs)("div",{children:[(0,Ie.jsxs)("header",{children:[(0,Ie.jsx)("h2",{children:t}),(0,Ie.jsx)(Re,{label:r,icon:"close",onClick:i})]}),a]})})}var ia={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function fn({type:t,t:r,version:i}){return(0,Ie.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,Ie.jsx)(G,{name:ia[t],size:13}),oa(t,r),i?" v"+i:""]})}function oa(t,r){switch(t){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var sa={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/b4-missing":["\u672A\u627E\u5230 b4 \u547D\u4EE4\uFF0C\u8BF7\u5148\u5728\u672C\u673A\u5B89\u88C5 b4\u3002","b4 was not found. Install b4 on this machine first."],"lore-lens/git-missing":["\u672A\u627E\u5230 git \u547D\u4EE4\u3002","git was not found."],"lore-lens/not-git-repo":["\u8BE5\u76EE\u5F55\u4E0D\u5728 Git \u5DE5\u4F5C\u6811\u4E2D\u3002","The directory is not inside a Git working tree."],"lore-lens/dirty-tree":["Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u3002","The Git working tree has uncommitted changes. Commit or stash them first."],"lore-lens/timeout":["\u547D\u4EE4\u6267\u884C\u8D85\u65F6\u3002","The command timed out."],"lore-lens/too-large":["\u5BFC\u51FA\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236\u3002","Export exceeds the size limit."]};function Sn(t,r,i){let a=t===void 0?void 0:sa[t];return a!==void 0?i?i(a[0],a[1]):a[1]:r}function he(t,r){if(t instanceof Et){if(t.code==="lore-lens/network"){let i=t.detail??t.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):t.message}return Sn(t.code,t.message,r)}return t instanceof Error?t.message:String(t)}function la(t,r){if(!t)return;let i=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==r.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function on(t){let r=t.kind==="topic"?t:t.summary,i=r.baseSubject||r.subject,a=la(r.excerpt,i),n;if(t.kind==="topic"){let e=t.messages.find(l=>l.id===t.latestId);if(a&&e?.inReplyTo&&e.id!==t.rootId&&e.excerpt===r.excerpt&&(n="reply"),!a){let l=t.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);l&&(a=l.baseSubject,n="part")}}return{activity:t.activity,preview:a,previewSource:n,filePath:r.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(e=>e.id),...(t.parts??[]).map(e=>e.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(e=>e.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:r.list,title:i,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:t.replyCount}}function Xn(t){return{rows:t.items.map(on),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function Mn(t){let r=i=>String(i).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function er(t,r){let i=Mn(t),a=new Date(t);a.setDate(a.getDate()-1);let n=Mn(a),e=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return l=>{let o=new Date(l);if(!l||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let u=Mn(o),c=u===i?r==="zh"?"\u4ECA\u5929":"Today":u===n?r==="zh"?"\u6628\u5929":"Yesterday":u,d=e.format(o);return{heading:c,label:u===i||u===n?c+" "+d:u,full:u+" "+d,iso:o.toISOString()}}}function sn(t,r,i){return Math.round(Math.max(r,Math.min(t,i)))}function tr(t,r,i,a,n){let e=Math.max(0,t-30),o=t<=730||e<600+(r?0:220),u=i&&!o,c=Math.max(220,Math.min(520,e-360-(u?240:0))),d=sn(a??t*.31,220,c),f=e-(r?0:d),g=Math.max(240,Math.min(480,f-360)),m=sn(n??f*.32,240,g);return{inbox:d,ai:m,overlay:o,aiMax:g,inboxMax:u?Math.min(c,e-360-m):c}}var hn=require("react");var nr=require("react/jsx-runtime");function Tn({label:t,size:r,min:i,max:a,reverse:n=!1,resize:e,dragging:l,collapse:o}){let u=(0,hn.useRef)();(0,hn.useEffect)(()=>()=>{u.current&&l(!1)},[l]);function c(){let d=u.current;if(d){if(u.current=void 0,l(!1),d.collapseArmed&&o){o();return}e(d.last,!0)}}return(0,nr.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>e(void 0,!0),onPointerDown:d=>{!d.isPrimary||d.button!==0||(d.preventDefault(),d.currentTarget.focus({preventScroll:!0}),d.currentTarget.setPointerCapture(d.pointerId),u.current={id:d.pointerId,x:d.clientX,start:r,last:r,collapseArmed:!1},l(!0))},onPointerMove:d=>{let f=u.current;if(!f||f.id!==d.pointerId)return;let g=f.start+(n?-1:1)*(d.clientX-f.x);f.collapseArmed=o!==void 0&&g<i-48,f.last=sn(f.collapseArmed?i:g,i,a),e(f.last,!1)},onPointerUp:d=>{u.current?.id===d.pointerId&&c()},onLostPointerCapture:c,onKeyDown:d=>{let f=d.shiftKey?32:12,g=n?-1:1,m;if(d.key==="Home")m=i;else if(d.key==="End")m=a;else if(d.key==="ArrowLeft")m=r-f*g;else if(d.key==="ArrowRight")m=r+f*g;else return;d.preventDefault(),e(sn(m,i,a),!0)}})}var gn=require("react");function rr(){let t,r=!1,i=0,a=!1,n=-1/0;function e(o){r=o.scrollTop<=1,i=0,t=void 0,a=!1}function l(o,u,c){if(!o||a||u.clientHeight<=0)return;let d=o<0?"newer":"older";if(t!==d&&(i=0),t=d,i=(d==="newer"?r&&u.scrollTop<=1:u.scrollTop+u.clientHeight>=u.scrollHeight-1)?i+Math.abs(o):0,!(i<c))return a=!0,d}return{beginTouch(o){e(o),n=-1/0},touch(o,u){return l(o,u,42)},wheel(o,u,c){let d=o<0?"newer":"older";return(c-n>180||t&&t!==d)&&e(u),n=c,l(o,u,24)}}}function ar(t,r,i){let a=(0,gn.useRef)(i);a.current=i,(0,gn.useEffect)(()=>{let n=t.current;if(!n)return;let e=rr(),l;function o(m){if(m.ctrlKey||m.shiftKey||!m.deltaY||Math.abs(m.deltaX)>=Math.abs(m.deltaY))return;let h=m.deltaMode===1?16:m.deltaMode===2?n.clientHeight:1,y=e.wheel(m.deltaY*h,n,m.timeStamp);y&&a.current(y)}function u(m){let h=m.touches[0];l=m.touches.length===1?{id:h.identifier,x:h.clientX,y:h.clientY,lastY:h.clientY}:void 0,l&&e.beginTouch(n)}function c(m){if(!l||!m||m.identifier!==l.id)return;let h=l.lastY-m.clientY;if(l.lastY=m.clientY,Math.abs(m.clientX-l.x)>Math.abs(m.clientY-l.y))return;let y=e.touch(h,n);y&&a.current(y)}function d(m){if(m.touches.length!==1){l=void 0;return}c(m.touches[0])}function f(m){c(m.changedTouches[0]),l=void 0}function g(){l=void 0}return n.addEventListener("wheel",o,{passive:!0}),n.addEventListener("touchstart",u,{passive:!0}),n.addEventListener("touchmove",d,{passive:!0}),n.addEventListener("touchend",f,{passive:!0}),n.addEventListener("touchcancel",g),()=>{n.removeEventListener("wheel",o),n.removeEventListener("touchstart",u),n.removeEventListener("touchmove",d),n.removeEventListener("touchend",f),n.removeEventListener("touchcancel",g)}},[t,r])}function kn(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var te=require("react");var ir="lore-lens/",da="kernel-post/";function $e(t,r){try{let i=localStorage.getItem(ir+t)??localStorage.getItem(da+t);return i===null?r:JSON.parse(i)??r}catch{return r}}function Me(t,r){try{localStorage.setItem(ir+t,JSON.stringify(r))}catch{}}function qt(t,r){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function ln(t){let r={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return r;let i=[];for(let a of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let n=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(n){let e=n[1],l=n[2]??n[3];if(!r[e]&&(e==="author"||(e==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(l))){r[e]=l;continue}}i.push(a)}return r.text=i.join(" "),r}function bn(t){let r=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...r].filter(Boolean).join(" ").trim()}function pa(t){let r={...t,...$e("view/"+t.id,{})};return{...r,query:r.query,readFilter:kn(r.readFilter)}}function cn(t){return t.filter(r=>!r.builtin).map(pa)}function or(t,r,i=8){let a=r.trim();return a===""?t.slice(0,i):[a,...t.filter(n=>n!==a)].slice(0,i)}function Rt(t){pe("ui.save",t).catch(()=>{})}function sr(t,r=he){let[i,a]=(0,te.useState)(t.settings),[n,e]=(0,te.useState)(t.ui.selectedList||""),[l,o]=(0,te.useState)(kn(t.ui.readFilter)),[u,c]=(0,te.useState)(t.ui.searchQuery||""),[d,f]=(0,te.useState)(u),[g,m]=(0,te.useState)(t.ui.listMode||i.listMode),[h,y]=(0,te.useState)(t.ui.compact===!0),[M,P]=(0,te.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[N,$]=(0,te.useState)([]),[ae]=(0,te.useState)(()=>$e("reading",void 0)),[K,H]=(0,te.useState)(ae?.row),[I,L]=(0,te.useState)(t.ui.diffMode||t.settings.diffMode),[k,b]=(0,te.useState)(cn(t.views)),[x,_]=(0,te.useState)(t.sync),[ee,F]=(0,te.useState)({}),[U,oe]=(0,te.useState)({}),[se,B]=(0,te.useState)("list"),de=(0,te.useRef)(),ue=(0,te.useRef)(new Map),Ee=(0,te.useRef)(N);Ee.current=N;let E=(0,te.useRef)(!0),[Q,R]=(0,te.useState)(0),[W,T]=(0,te.useState)(!1),[z,Le]=(0,te.useState)(!1),[Oe,C]=(0,te.useState)(""),[ie,le]=(0,te.useState)(""),[Ve,me]=(0,te.useState)(""),[fe,Je]=(0,te.useState)([]),[J,ve]=(0,te.useState)(!1),[Ue,Ne]=(0,te.useState)(t.sync.pendingNew),[ke,be]=(0,te.useState)(t.sync.lastSyncAt),[Be,xt]=(0,te.useState)(!1),[_e,ot]=(0,te.useState)(),[Mt,Qe]=(0,te.useState)(!1),[Xe,Dt]=(0,te.useState)(()=>{let X=$e("search-history",[]);return Array.isArray(X)?X.filter(s=>typeof s=="string").slice(0,8):[]}),pt=(0,te.useRef)(),Ot=(0,te.useRef)(t.ui.selectedId),st=(0,te.useRef)(),ze=(0,te.useRef)(),gt=(0,te.useRef)(),et=(0,te.useRef)(),ut=(0,te.useRef)(),tt=(0,te.useRef)(!0),je=JSON.stringify([n,u,g,l]),nt=(0,te.useRef)(je);nt.current=je,(0,te.useEffect)(()=>{let X=setTimeout(()=>c(d.trim()),240);return()=>clearTimeout(X)},[d]);let Jt=X=>{f(X),c(X.trim()),Vt(X)};function Vt(X){X.trim()!==""&&Dt(s=>{let w=or(s,X);return Me("search-history",w),w})}(0,te.useEffect)(()=>{Rt({selectedList:n,searchQuery:u,readFilter:l,listMode:g,compact:h})},[n,u,l,g,h]);let yt=(0,te.useCallback)(async(X=!1,s=!1)=>{if(X&&(gt.current||ze.current||!pt.current))return;gt.current?.abort();let w=new AbortController;gt.current=w,T(!0),le("");try{async function j(Se,Ke){let ht=await pe("list.query",{projection:"reader-v3",list:n,query:u,mode:g,readFilter:l,limit:i.pageSize,cursor:Se,loadOlder:Ke,includeNew:!1},w.signal);return"rows"in ht?ht:Xn(ht)}let A=await j(X?pt.current:null,X);if(w.signal.aborted||nt.current!==je)return;let re=ue.current.get(je),Ce=[...A.rows],xe=s&&re?.rows[0],S=new Set;for(;xe&&A.cursor&&A.rows.length&&!S.has(A.cursor);){let Se=A.rows[A.rows.length-1];if(Se.date<xe.date||Se.date===xe.date&&Se.key.localeCompare(xe.key)>=0)break;if(S.add(A.cursor),A=await j(A.cursor,!1),w.signal.aborted||nt.current!==je)return;Ce.push(...A.rows)}let Y=re?.rows??[],ce=s&&Y.length>0,Ge=new Map((X||ce?Y:[]).map(Se=>[Se.key,Se]));for(let Se of Ce)Ge.set(Se.key,Se);let Te=[...Ge.values()].sort((Se,Ke)=>Ke.date-Se.date||Se.key.localeCompare(Ke.key));if(X&&!Ce.length&&A.olderError)return B("older"),le(A.olderError),!1;let ft=ce?re?.cursor:A.cursor,We=ce?re.more:A.hasMore&&!!ft;if(pt.current=ft,ue.current.set(je,{rows:Te,cursor:ft,more:We}),ue.current.size>12&&ue.current.delete(ue.current.keys().next().value),$(Te),C(je),Le(We),Ne(A.pending),E.current){E.current=!1;let Se=Ot.current;if(!ae?.row&&Se&&!Te.some(Ke=>Ke.id===Se)){let Ke=await pe("mail.get",{id:Se,fetch:!1},w.signal);if(!w.signal.aborted&&Ke.mail){let ht=Ke.summary;H(Vr=>Vr??{key:ht.id,id:ht.id,list:ht.list,title:ht.baseSubject,author:ht.fromName,date:ht.date,type:ht.type,replies:0})}}else!ae?.row&&!u&&l==="all"&&H(Ke=>Ke??Te.find(ht=>ht.id===Se)??Te[0])}return!0}catch(j){w.signal.aborted||(B(X?"older":"list"),le(r(j)))}finally{gt.current===w&&(gt.current=void 0,T(!1))}},[n,u,l,g,i.pageSize,i.hideBots,je,ae,r]);(0,te.useEffect)(()=>{ze.current?.abort(),ze.current=void 0;let X=ue.current.get(je);$(X?.rows??[]),C(X?je:""),Le(X?.more??!1),pt.current=X?.cursor,et.current?.abort(),et.current=void 0,oe({}),xt(!1),ot(void 0),Qe(!1)},[je]),(0,te.useEffect)(()=>(yt(!1,!!ue.current.get(je)),()=>gt.current?.abort()),[yt,Q]),(0,te.useEffect)(()=>{K&&Rt({selectedId:K.id})},[K?.id]);let mt=n?[n]:i.watchedLists;async function zt(X=!1){if(!u||et.current)return;let s=new AbortController;et.current=s,xt(!0),ot(void 0),le(""),Vt(u);let w={...U};try{for(let A of mt){if(s.signal.aborted)return;if(!(X&&!w[A]?.error)&&!(w[A]&&!w[A].error&&w[A].next===void 0)){ot(A);try{let re=await pe("search.remote",{query:u,lists:[A],offset:w[A]?.next??0,limit:i.pageSize},s.signal);if(s.signal.aborted)return;if(re.error)throw new Error(re.error);w[A]={next:re.nextOffset}}catch(re){if(s.signal.aborted)return;w[A]={next:w[A]?.next??0,error:r(re)}}if(s.signal.aborted)return;oe({...w})}}if(s.signal.aborted)return;let j=mt.filter(A=>w[A]?.error);Qe(mt.every(A=>!!w[A]&&!w[A].error&&w[A].next===void 0)),xt(!1),et.current=void 0,await yt(!1,!0),j.length&&nt.current===je&&(B("remote"),le(j.map(A=>A+" \xB7 "+w[A].error).join(" | ")))}finally{et.current===s&&(et.current=void 0,tt.current&&(xt(!1),ot(void 0)))}}let Xt=(0,te.useCallback)(()=>{et.current?.abort(),et.current=void 0,xt(!1),ot(void 0),Qe(!1)},[]),kt=(0,te.useCallback)(X=>{if(st.current)return st.current;let s=new AbortController;ut.current=s,ve(!0);let w=X??[...new Set([...i.watchedLists,...n?[n]:[]])],j=pe("sync.run",{lists:w},s.signal).then(A=>{if(s.signal.aborted)return;me(A.errors.join(" \xB7 "));let re=w.filter(xe=>A.errors.some(S=>S.startsWith(xe+":")));Je(A.errors.length===0?[]:re.length>0?re:w),_(A.status),F(xe=>{let S={...xe};for(let Y of w){delete S[Y];let ce=A.errors.find(Ge=>Ge.startsWith(Y+":"));ce&&(S[Y]=ce)}return S}),be(A.status.lastSyncAt),Ne(A.status.pendingNew);let Ce=JSON.parse(nt.current)[3]==="favorite";return A.fetched&&(!Ee.current.length||Ce)&&!ze.current&&R(xe=>xe+1),A}).catch(A=>{s.signal.aborted||(me(r(A)),Je(w))}).finally(()=>{ut.current===s&&(st.current=void 0,ut.current=void 0,tt.current&&ve(!1))});return st.current=j,j},[n,i.watchedLists,r]);(0,te.useEffect)(()=>{if(!i.autoSync)return;let X=!1;async function s(){st.current&&await st.current,X||await kt()}s();let w=setInterval(()=>{document.hidden||kt()},i.syncIntervalMinutes*6e4);return()=>{X=!0,clearInterval(w)}},[kt,i.syncIntervalMinutes,i.autoSync]),(0,te.useEffect)(()=>(tt.current=!0,()=>{tt.current=!1,ut.current?.abort(),et.current?.abort(),ze.current?.abort()}),[]);let bt=(0,te.useRef)(Promise.resolve()),jt=(0,te.useCallback)((X,s)=>(bt.current=bt.current.then(async()=>{let w=await pe("flags.set",{id:X,kind:"favorite",value:s});if(tt.current){P(w.flags);for(let j of ue.current.keys()){let[,A,,re]=JSON.parse(j);(re==="favorite"||/is:(?:starred|favorite)/.test(A))&&ue.current.delete(j)}/favorite|is:starred/.test(nt.current)&&R(j=>j+1)}}).catch(w=>{tt.current&&(B("flag"),de.current=()=>{jt(X,s)},le(r(w)))}),bt.current),[r]),Ft=(0,te.useCallback)((X,s=!0)=>{let w=(Array.isArray(X)?X:[X]).filter(j=>j.trim()!=="");return w.length===0?Promise.resolve():(P(j=>{let A={...j.read??{}},re=Date.now();for(let Ce of w){let xe=Ce.toLowerCase();s?A[xe]=re:delete A[xe]}return{...j,read:A}}),pe("flags.set",{ids:w,kind:"read",value:s}).then(j=>{if(!tt.current)return;P(j.flags);let[,A,,re]=JSON.parse(nt.current);if(re!=="unread"&&/is:(?:unread|read)\b/i.test(A)){for(let Ce of ue.current.keys()){let[,xe,,S]=JSON.parse(Ce);S!=="unread"&&/is:(?:unread|read)\b/i.test(xe)&&ue.current.delete(Ce)}R(Ce=>Ce+1)}}).catch(j=>{tt.current&&le(r(j))}))},[r]),en=(0,te.useCallback)(async()=>{try{let[X,s,w,j]=JSON.parse(nt.current),A=await pe("read.markAll",{...X?{list:X}:{},query:s??"",mode:w,readFilter:j});if(!tt.current)return;P(A.flags);for(let re of ue.current.keys()){let[,Ce,,xe]=JSON.parse(re);(xe==="unread"||/is:(?:unread|read)\b/i.test(Ce))&&ue.current.delete(re)}(j==="unread"||/is:(?:unread|read)\b/i.test(s??""))&&R(re=>re+1)}catch(X){tt.current&&le(r(X))}},[r]),tn=(0,te.useCallback)((X,s)=>{let w=(Array.isArray(X)?X:[X]).filter(j=>j.trim()!=="");return w.length===0?Promise.resolve():(P(j=>{let A={...j.watch??{}},re=Date.now();for(let Ce of w){let xe=Ce.toLowerCase();s?A[xe]=re:delete A[xe]}return{...j,watch:A}}),pe("flags.set",{ids:w,kind:"watch",value:s}).then(j=>{if(!tt.current)return;P(j.flags);let[,,,A]=JSON.parse(nt.current);if(A==="watch"){for(let re of ue.current.keys()){let[,,,Ce]=JSON.parse(re);Ce==="watch"&&ue.current.delete(re)}R(re=>re+1)}}).catch(j=>{tt.current&&le(r(j))}))},[r]),nn=(0,te.useCallback)(X=>{ue.current.clear(),$([]),Ne(X.pendingNew),_(X),R(s=>s+1)},[]);async function Ht(X=!1){if(ze.current||gt.current||et.current||nt.current!==je)return!1;let s=new AbortController;ze.current=s;try{let w=Ue;if(X&&!w){let j=await kt(n?[n]:void 0);if(!j||s.signal.aborted||nt.current!==je||(w=j.status.pendingNew,!w&&!j.ok))return!1}return w&&await pe("sync.applyNew",{},s.signal),s.signal.aborted||nt.current!==je?!1:!!await yt(!1,!0)}catch(w){return!s.signal.aborted&&nt.current===je&&(B("new"),le(r(w))),!1}finally{ze.current===s&&(ze.current=void 0)}}function Ut(X){X.hideBots!==i.hideBots&&ue.current.clear(),X.diffMode!==i.diffMode&&(L(X.diffMode),Rt({diffMode:X.diffMode})),X.listMode!==i.listMode&&(m(X.listMode),Rt({listMode:X.listMode})),a(X)}return{settings:i,bookmark:ae,diffMode:I,setDiffMode:L,views:k,setViews:b,status:x,scopeErrors:ee,remoteState:U,remoteLists:mt,applyQuery:Jt,retry:()=>se==="remote"?zt(!0):se==="new"?Ht():se==="flag"?de.current?.():yt(se==="older"),applySettings:Ut,scope:n,setScope:e,filter:l,setFilter:o,query:u,draft:d,setDraft:f,mode:g,setMode:m,compact:h,setCompact:y,flags:M,favorite:jt,markRead:Ft,markAllRead:en,watch:tn,cacheCleared:nn,rows:N,loadedKey:Oe,selected:K,setSelected:H,load:yt,more:z,busy:W,error:ie,syncError:Ve,failedLists:fe,sync:kt,syncing:J,lastSync:ke,pending:Ue,showNew:Ht,searchArchive:zt,cancelSearch:Xt,searching:Be,searchingList:_e,remoteDone:Mt,searchHistory:Xe,listKey:je}}var De=require("react");var ua=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function dn(t){return ua.map(r=>({id:r.id,scope:r.scope,text:t(r.zh,r.en),visible:!0}))}var lr=$e("sidebar-entries",{}),Bt={left:lr.left!==!1,right:lr.right!==!1},Rn=new Set;function Dn(){return Bt}function cr(t){return Rn.add(t),()=>Rn.delete(t)}function En(t){let r=typeof t.showLeftEntry=="boolean"?t.showLeftEntry:Bt.left,i=typeof t.showRightEntry=="boolean"?t.showRightEntry:Bt.right;if(!(r===Bt.left&&i===Bt.right)){Bt={left:r,right:i},Me("sidebar-entries",Bt);for(let a of Rn)a()}}async function dr(){try{let t=await pe("bootstrap");t?.settings&&En(t.settings)}catch{}}var p=require("react/jsx-runtime");function pr({boot:t,knownLists:r=t.knownLists,box:i,t:a,close:n}){let[e,l]=(0,De.useState)(i.settings),[o,u]=(0,De.useState)("archives"),[c,d]=(0,De.useState)(""),[f,g]=(0,De.useState)(""),m=r.filter(C=>!e.watchedLists.includes(C)&&C.toLowerCase().includes(c.trim().toLowerCase())),[h,y]=(0,De.useState)(""),[M,P]=(0,De.useState)(!1),[N,$]=(0,De.useState)(""),[ae,K]=(0,De.useState)(!1),[H,I]=(0,De.useState)(),[L,k]=(0,De.useState)(),[b,x]=(0,De.useState)(),[_,ee]=(0,De.useState)(!1),[F,U]=(0,De.useState)(()=>(i.settings.followUpPrompts??dn(a)).map(C=>({...C}))),[oe,se]=(0,De.useState)("mail"),[B,de]=(0,De.useState)(""),ue={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Ee=["mail","patch","discuss","series","thread","file"],E=(C,ie,le)=>{let Ve=[];for(let me of H?.models??[]){let fe=Ve.find(Je=>Je.provider===me.provider);fe===void 0&&(fe={provider:me.provider,providerName:me.providerName,items:[]},Ve.push(fe)),fe.items.push(me)}return(0,p.jsxs)("select",{value:JSON.stringify([C,ie]),onChange:me=>{let[fe,Je]=JSON.parse(me.target.value);le(fe,Je)},children:[(0,p.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(H?.defaultSelection?" \xB7 "+H.defaultSelection.model:"")}),ie&&!H?.models.some(me=>me.provider===C&&me.id===ie)&&(0,p.jsx)("option",{value:JSON.stringify([C,ie]),children:ie}),Ve.length===0?(H?.models??[]).map(me=>(0,p.jsx)("option",{value:JSON.stringify([me.provider,me.id]),children:me.name},me.provider+"/"+me.id)):Ve.map(me=>(0,p.jsx)("optgroup",{label:me.providerName||me.provider,children:me.items.map(fe=>(0,p.jsx)("option",{value:JSON.stringify([fe.provider,fe.id]),children:fe.name},fe.provider+"/"+fe.id))},me.provider))]})};(0,De.useEffect)(()=>{if(o!=="reading")return;let C=new AbortController;return pe("models.list",{},C.signal).then(ie=>{C.signal.aborted||I(ie)}).catch(ie=>{C.signal.aborted||y(he(ie,a))}),()=>C.abort()},[o]),(0,De.useEffect)(()=>{if(o!=="storage")return;let C=new AbortController;return pe("cache.stats",{},C.signal).then(ie=>{C.signal.aborted||k(ie)}).catch(ie=>{C.signal.aborted||y(he(ie,a))}),()=>C.abort()},[o]);let Q=(C,ie)=>l(le=>({...le,[C]:ie}));function R(){let C=B.trim();if(C==="")return;let ie="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);U(le=>[...le,{id:ie,scope:oe,text:C,visible:!0}]),de("")}function W(C){let ie=C.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(ie)){y(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!e.watchedLists.includes(ie)){if(e.watchedLists.length>=20){y(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}Q("watchedLists",[...e.watchedLists,ie])}d(""),g(""),y("")}async function T(){P(!0),y("");try{let C=F.map(le=>({...le,text:le.text.trim()})).filter(le=>le.text!==""),ie=await pe("settings.update",{settings:{...e,followUpPrompts:C}});i.applySettings(ie.settings),En(ie.settings),n()}catch(C){y(he(C,a))}finally{P(!1)}}async function z(C){K(!0),$("");try{let ie=await pe("providers.probe",{providerId:C,config:e});$(ie.probe.message)}catch(ie){$(he(ie,a))}finally{K(!1)}}async function Le(C){let ie=C==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):C==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(ie)){x(C),y("");try{let le=await pe("cache.clear",{scope:C});k(le.cache),C!=="ai"&&i.cacheCleared(le.sync)}catch(le){y(he(le,a))}finally{x(void 0)}}}async function Oe(){ee(!0),y("");try{await pe("data.open")}catch(C){y(he(C,a))}finally{ee(!1)}}return(0,p.jsxs)($t,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:a("\u5173\u95ED","Close"),close:n,children:[(0,p.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["interface",a("\u754C\u9762","Interface")],["reading",a("\u9605\u8BFB","Reading")],["prompts",a("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([C,ie])=>(0,p.jsx)("button",{"aria-pressed":o===C,onClick:()=>u(C),children:ie},C))}),(0,p.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"kp-archive-picker",children:[(0,p.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,p.jsx)("input",{value:c,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:C=>{d(C.target.value),g("")},onKeyDown:C=>{C.key==="Enter"&&!C.nativeEvent.isComposing&&c.trim()&&(C.preventDefault(),W(c))}})]}),(0,p.jsxs)("div",{className:"kp-input-pair",children:[(0,p.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:f,disabled:!m.length,onChange:C=>g(C.target.value),children:[(0,p.jsx)("option",{value:"",disabled:!0,children:m.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),m.map(C=>(0,p.jsx)("option",{value:C,children:C},C))]}),(0,p.jsx)("button",{onClick:()=>W(f||c),disabled:!f&&!c.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!e.watchedLists.length&&(0,p.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,p.jsx)("ul",{className:"kp-subscriptions",children:e.watchedLists.map(C=>(0,p.jsxs)("li",{children:[(0,p.jsx)(G,{name:"inbox"}),(0,p.jsx)("span",{children:C}),(0,p.jsx)("button",{"data-tooltip":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+C,"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+C,onClick:()=>Q("watchedLists",e.watchedLists.filter(ie=>ie!==C)),children:(0,p.jsx)(G,{name:"close",size:14})})]},C))}),(0,p.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,p.jsx)("input",{type:"number",min:"1",max:"1440",value:e.syncIntervalMinutes,onChange:C=>Q("syncIntervalMinutes",Number(C.target.value))})]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.autoSync,onChange:C=>Q("autoSync",C.target.checked)}),a("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),o==="reading"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("div",{className:"kp-settings-group",children:[(0,p.jsx)("h4",{children:a("AI \u89E3\u8BFB","AI analysis")}),(0,p.jsxs)("label",{children:[a("\u89E3\u8BFB\u6A21\u578B","Analysis model"),E(e.aiProvider,e.aiModel,(C,ie)=>l(le=>({...le,aiProvider:C,aiModel:ie})))]}),(0,p.jsxs)("label",{children:[a("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,p.jsxs)("select",{value:e.aiReasoningEffort,onChange:C=>Q("aiReasoningEffort",C.target.value),children:[(0,p.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,p.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,p.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,p.jsxs)("label",{children:[a("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,p.jsxs)("select",{value:String(e.aiContextBudget),onChange:C=>Q("aiContextBudget",Number(C.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(e.aiContextBudget)&&(0,p.jsxs)("option",{value:String(e.aiContextBudget),children:[Math.round(e.aiContextBudget/1e3),"k tokens"]}),(0,p.jsx)("option",{value:"8000",children:"8k tokens"}),(0,p.jsx)("option",{value:"16000",children:"16k tokens"}),(0,p.jsx)("option",{value:"24000",children:"24k tokens"}),(0,p.jsx)("option",{value:"48000",children:"48k tokens"}),(0,p.jsx)("option",{value:"80000",children:"80k tokens"}),(0,p.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,p.jsxs)("div",{className:"kp-settings-group",children:[(0,p.jsx)("h4",{children:a("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,p.jsxs)("label",{children:[a("\u7FFB\u8BD1\u6A21\u578B","Translation model"),E(e.translationProvider,e.translationModel,(C,ie)=>l(le=>({...le,translationProvider:C,translationModel:ie})))]}),(0,p.jsxs)("label",{children:[a("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,p.jsxs)("select",{value:e.translationReasoningEffort,onChange:C=>Q("translationReasoningEffort",C.target.value),children:[(0,p.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,p.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,p.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]})]}),(0,p.jsxs)("div",{className:"kp-settings-group",children:[(0,p.jsx)("h4",{children:a("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,p.jsxs)("label",{children:[a("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,p.jsxs)("select",{value:e.listMode,onChange:C=>Q("listMode",C.target.value),children:[(0,p.jsx)("option",{value:"topic",children:a("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,p.jsx)("option",{value:"mail",children:a("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,p.jsx)("option",{value:"patch",children:a("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,p.jsxs)("label",{children:[a("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,p.jsxs)("select",{value:e.diffMode,onChange:C=>Q("diffMode",C.target.value),children:[(0,p.jsx)("option",{value:"unified",children:a("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,p.jsx)("option",{value:"split",children:a("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,p.jsxs)("label",{children:[a("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,p.jsx)("input",{type:"number",min:"20",max:"200",value:e.pageSize,onChange:C=>Q("pageSize",Number(C.target.value))})]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.markReadOnOpen,onChange:C=>Q("markReadOnOpen",C.target.checked)}),a("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.hideBots,onChange:C=>Q("hideBots",C.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.loadRemoteImages,onChange:C=>Q("loadRemoteImages",C.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]}),(0,p.jsxs)("div",{className:"kp-settings-group",children:[(0,p.jsx)("h4",{children:a("\u81EA\u52A8\u7FFB\u8BD1\u4E0E\u89E3\u8BFB","Auto translate and analysis")}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.autoTranslate,onChange:C=>Q("autoTranslate",C.target.checked)}),a("\u5141\u8BB8\u5F00\u542F\u81EA\u52A8\u7FFB\u8BD1","Enable automatic translation")]}),e.autoTranslate&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.autoTranslateLetter,onChange:C=>Q("autoTranslateLetter",C.target.checked)}),a("\u90AE\u4EF6\u6B63\u6587\u9875\u81EA\u52A8\u7FFB\u8BD1","Translate the letter page automatically")]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.autoTranslateThread,onChange:C=>Q("autoTranslateThread",C.target.checked)}),a("\u8BA8\u8BBA\u9875\u81EA\u52A8\u7FFB\u8BD1","Translate the discussion page automatically")]})]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.autoAiAnalysis,onChange:C=>Q("autoAiAnalysis",C.target.checked)}),a("\u81EA\u52A8 AI \u89E3\u8BFB\uFF08\u9762\u677F\u5E38\u9A7B\u5E76\u81EA\u52A8\u751F\u6210\uFF09","Automatic AI analysis (panel stays open and runs automatically)")]}),(0,p.jsx)("p",{className:"kp-muted",children:a("\u4E24\u9879\u9ED8\u8BA4\u5173\u95ED\uFF1B\u53EA\u6709\u52FE\u9009\u7684\u9875\u9762\u4F1A\u81EA\u52A8\u89E6\u53D1\u7FFB\u8BD1\u3002","Both are off by default; only selected pages trigger translation automatically.")})]})]}),o==="interface"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,p.jsxs)("select",{value:e.locale,onChange:C=>Q("locale",C.target.value),children:[(0,p.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,p.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,p.jsx)("option",{value:"en",children:"English"})]})]}),(0,p.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,p.jsxs)("select",{value:e.aiLanguage,onChange:C=>Q("aiLanguage",C.target.value),children:[(0,p.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,p.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,p.jsx)("option",{value:"en",children:"English"})]})]}),(0,p.jsxs)("div",{className:"kp-settings-group",children:[(0,p.jsx)("h4",{children:a("\u4FA7\u8FB9\u680F\u5165\u53E3","Sidebar entries")}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.showLeftEntry,disabled:e.showLeftEntry&&!e.showRightEntry,onChange:C=>Q("showLeftEntry",C.target.checked)}),a("\u663E\u793A\u5DE6\u4FA7\u680F\u5165\u53E3","Show left sidebar entry")]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.showRightEntry,disabled:e.showRightEntry&&!e.showLeftEntry,onChange:C=>Q("showRightEntry",C.target.checked)}),a("\u663E\u793A\u53F3\u4FA7\u680F\u5165\u53E3","Show right sidebar entry")]}),(0,p.jsx)("p",{className:"kp-muted",children:a("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u4FA7\u8FB9\u680F\u5165\u53E3\uFF0C\u907F\u514D\u9690\u85CF\u540E\u65E0\u6CD5\u6253\u5F00\u63D2\u4EF6\u754C\u9762\u3002","Keep at least one sidebar entry so the plugin UI stays reachable.")})]})]}),o==="network"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(C=>{let ie=i.status.cursors[C];return(0,p.jsxs)("li",{children:[(0,p.jsx)("b",{children:C})," ",(0,p.jsx)("span",{children:ie?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,p.jsx)("small",{children:i.scopeErrors[C]||(ie?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(ie.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},C)})}),(0,p.jsxs)("details",{children:[(0,p.jsx)(Ye,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,p.jsxs)("div",{className:"kp-form",children:[(0,p.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,p.jsxs)("select",{value:e.primarySource,onChange:C=>Q("primarySource",C.target.value),children:[(0,p.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,p.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,p.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,p.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,p.jsxs)("select",{value:e.fallbackSource,onChange:C=>Q("fallbackSource",C.target.value),children:[(0,p.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,p.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,p.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,p.jsxs)("label",{children:["HTTP URL",(0,p.jsx)("input",{type:"url",value:e.http.baseUrl,onChange:C=>Q("http",{...e.http,baseUrl:C.target.value})})]}),(0,p.jsxs)("label",{children:["NNTP",(0,p.jsx)("input",{value:e.nntp.host,onChange:C=>Q("nntp",{...e.nntp,host:C.target.value})})]}),(0,p.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,p.jsx)("input",{type:"number",min:"1",max:"65535",value:e.nntp.port,onChange:C=>Q("nntp",{...e.nntp,port:Number(C.target.value)})})]}),(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.nntp.tls,onChange:C=>Q("nntp",{...e.nntp,tls:C.target.checked})}),"TLS"]}),(0,p.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(C=>(0,p.jsxs)("button",{disabled:ae,onClick:()=>z("lore-"+C),children:[a("\u6D4B\u8BD5 ","Test "),C.toUpperCase()]},C))}),N&&(0,p.jsx)("p",{role:"status",children:N})]})]})]}),o==="prompts"&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("label",{className:"kp-check",children:[(0,p.jsx)("input",{type:"checkbox",checked:e.showFollowUpSuggestions,onChange:C=>Q("showFollowUpSuggestions",C.target.checked)}),a("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,p.jsx)("p",{className:"kp-muted",children:a("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,p.jsxs)("div",{className:"kp-prompt-add",children:[(0,p.jsx)("select",{"aria-label":a("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:oe,onChange:C=>se(C.target.value),children:Ee.map(C=>(0,p.jsx)("option",{value:C,children:a(...ue[C])},C))}),(0,p.jsx)("input",{value:B,maxLength:240,"aria-label":a("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:a("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:C=>de(C.target.value),onKeyDown:C=>{C.key==="Enter"&&!C.nativeEvent.isComposing&&B.trim()&&(C.preventDefault(),R())}}),(0,p.jsx)("button",{type:"button",disabled:!B.trim(),onClick:R,children:a("\u6DFB\u52A0","Add")})]}),(0,p.jsx)("div",{className:"kp-prompt-groups",children:Ee.map(C=>{let ie=F.filter(le=>le.scope===C);return(0,p.jsxs)("section",{className:"kp-prompt-group",children:[(0,p.jsxs)("h4",{children:[a(...ue[C]),(0,p.jsxs)("small",{children:[ie.filter(le=>le.visible).length,"/",ie.length]})]}),ie.length===0&&(0,p.jsx)("p",{className:"kp-muted",children:a("\u6682\u65E0\u9884\u8BBE","No prompts")}),ie.map(le=>(0,p.jsxs)("div",{className:"kp-prompt-row",children:[(0,p.jsx)("input",{type:"checkbox",checked:le.visible,"aria-label":a("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:Ve=>U(me=>me.map(fe=>fe.id===le.id?{...fe,visible:Ve.target.checked}:fe))}),(0,p.jsx)("input",{value:le.text,maxLength:240,"aria-label":a("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:Ve=>U(me=>me.map(fe=>fe.id===le.id?{...fe,text:Ve.target.value}:fe))}),(0,p.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":a("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":a("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+le.text,onClick:()=>U(Ve=>Ve.filter(me=>me.id!==le.id)),children:(0,p.jsx)(G,{name:"trash",size:14})})]},le.id))]},C)})}),(0,p.jsxs)("div",{className:"kp-prompt-actions",children:[(0,p.jsx)("span",{className:"kp-muted",children:a("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,p.jsx)("button",{type:"button",onClick:()=>U(dn(a)),children:a("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),o==="storage"&&(0,p.jsx)(p.Fragment,{children:L?(0,p.jsxs)(p.Fragment,{children:[(0,p.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:_,"aria-label":a("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+L.dataDir,onClick:()=>{Oe()},children:[(0,p.jsx)(G,{name:"files",size:14}),(0,p.jsx)("span",{children:L.dataDir})]}),(0,p.jsxs)("dl",{className:"kp-cache-stats",children:[(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,p.jsx)("dd",{children:L.mailCount})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,p.jsxs)("dd",{children:[L.rawCount," \xB7 ",rn(L.rawBytes)]})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,p.jsx)("dd",{children:rn(L.parsedBytes)})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,p.jsxs)("dd",{children:[L.aiCount," \xB7 ",rn(L.aiBytes)]})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,p.jsx)("dd",{children:L.favorites})]}),(0,p.jsxs)("div",{children:[(0,p.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,p.jsx)("dd",{children:rn(L.totalBytes)})]})]}),(0,p.jsxs)("div",{className:"kp-cache-actions",children:[(0,p.jsx)("button",{type:"button",disabled:!!b,onClick:()=>{Le("ai")},children:b==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,p.jsx)("button",{type:"button",disabled:!!b,onClick:()=>{Le("mails")},children:b==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,p.jsx)("button",{type:"button",className:"kp-danger",disabled:!!b,onClick:()=>{Le("all")},children:b==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,p.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,p.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),h&&(0,p.jsx)("p",{className:"kp-notice",role:"alert",children:h}),(0,p.jsxs)("footer",{children:[(0,p.jsx)("button",{onClick:n,children:a("\u53D6\u6D88","Cancel")}),(0,p.jsx)("button",{className:"kp-primary",onClick:T,disabled:M||!e.watchedLists.length||e.syncIntervalMinutes<1||e.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function ur({box:t,t:r,close:i}){let a=ln(t.draft),[n,e]=(0,De.useState)(a.text),[l,o]=(0,De.useState)(a.author),[u,c]=(0,De.useState)(a.type),[d,f]=(0,De.useState)(a.since),[g,m]=(0,De.useState)(t.scope),[h,y]=(0,De.useState)(t.filter),[M,P]=(0,De.useState)(t.mode),{views:N,setViews:$}=t,[ae,K]=(0,De.useState)(""),[H,I]=(0,De.useState)(""),L=bn({text:n,author:l,type:u,since:d});function k(){t.setMode(M),t.applyQuery(L),t.setScope(g),t.setFilter(h),i()}async function b(){try{let x=await pe("views.save",{name:ae,query:L||"since:1970-01-01",mode:M,scope:g,readFilter:h});Me("view/"+x.view.id,{scope:g,readFilter:h,query:L}),$(cn(x.views)),K("")}catch(x){I(he(x,r))}}return(0,p.jsxs)($t,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:i,children:[(0,p.jsxs)("div",{className:"kp-form",children:[(0,p.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,p.jsxs)("select",{value:M,onChange:x=>P(x.target.value),children:[(0,p.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,p.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,p.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,p.jsxs)("details",{open:!!n,children:[(0,p.jsx)(Ye,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,p.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,p.jsx)("input",{value:n,onChange:x=>e(x.target.value)})]})]}),(0,p.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,p.jsx)("input",{value:l,onChange:x=>o(x.target.value)})]}),(0,p.jsxs)("div",{className:"kp-two",children:[(0,p.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,p.jsxs)("select",{value:u,onChange:x=>c(x.target.value),children:[(0,p.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,p.jsx)("option",{value:"patch",children:"Patch"}),(0,p.jsx)("option",{value:"rfc",children:"RFC"}),(0,p.jsx)("option",{value:"pull",children:"Pull request"}),(0,p.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,p.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,p.jsxs)("select",{value:d,onChange:x=>f(x.target.value),children:[(0,p.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(x=>(0,p.jsx)("option",{value:x+"d",children:r("\u8FC7\u53BB "+x+" \u5929","Last "+x+" days")},x))]})]})]}),(0,p.jsxs)("details",{children:[(0,p.jsxs)(Ye,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",N.length]}),!N.length&&(0,p.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,p.jsx)("ul",{className:"kp-subscriptions",children:N.map(x=>(0,p.jsxs)("li",{children:[(0,p.jsx)("button",{onClick:()=>{let _=ln(x.query);e(_.text),o(_.author),c(_.type),f(_.since),m(x.scope??""),y(x.readFilter??"all"),x.mode&&P(x.mode)},children:x.name}),(0,p.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+x.name,onClick:async()=>{try{let _=await pe("views.remove",{id:x.id});$(cn(_.views)),Me("view/"+x.id,{})}catch(_){I(he(_,r))}},children:(0,p.jsx)(G,{name:"trash",size:14})})]},x.id))}),(0,p.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,p.jsxs)("span",{className:"kp-input-pair",children:[(0,p.jsx)("input",{value:ae,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:x=>K(x.target.value)}),(0,p.jsx)("button",{onClick:b,disabled:!ae.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),H&&(0,p.jsx)("p",{className:"kp-notice",children:H})]}),(0,p.jsxs)("footer",{children:[(0,p.jsx)("button",{onClick:()=>{e(""),o(""),c(""),f(""),P("topic"),m(""),y("all")},children:r("\u91CD\u7F6E","Reset")}),(0,p.jsx)("button",{className:"kp-primary",onClick:k,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var ct=require("react");function Pn(t,r=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-t*864e5),to:r}}var ma=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Gt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!ma.has(r)&&!/^v?\d+$/.test(r)))]}function mr(t,r){let i=new Set(Gt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),a=r.flatMap(Gt).filter(e=>i.has(e)),n=(t.files??[]).map(e=>e.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Gt);return[...new Set([...a.slice(0,3),...n.slice(0,2),...Gt(t.baseSubject)])].slice(0,7)}function fr(t,r,i,a,n,e){let{from:l,to:o}=Pn(a,n),u=t.id.toLowerCase(),c=new Set([u,...(t.references||[]).map(m=>m.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),d=new Set(t.files||[]),f=new Set(Gt(t.baseSubject)),g=new Map;for(let m of r){let h=m.id.toLowerCase();if(!h||h===u||!Number.isFinite(m.date)||m.date<l||m.date>o)continue;let y=new Set(Gt(m.baseSubject+" "+(m.excerpt||""))),M=[...f].filter(K=>y.has(K)).length,P=e.filter(K=>y.has(K)),N=i.get(h);if(!N&&[...m.references||[],m.inReplyTo||"",m.id].some(K=>c.has(K.toLowerCase()))&&(N="thread"),!N&&t.seriesKey&&t.seriesKey===m.seriesKey&&(N="series"),!N&&m.files?.some(K=>d.has(K))&&(N="files"),!N&&f.size&&t.baseSubject.toLowerCase()===m.baseSubject.toLowerCase()&&(N="subject"),!N&&(M>=2||P.some(K=>/[_\d]/.test(K))&&(M||P.length>=2))&&(N="terms"),!N)continue;let $={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[N]+Math.min(M,8),ae=g.get(h);(!ae||ae.score<$||ae.score===$&&!ae.source.mail.excerpt&&m.excerpt)&&g.set(h,{source:{mail:m,reason:N},score:$})}return[...g.values()].sort((m,h)=>h.score-m.score||h.source.mail.date-m.source.mail.date||m.source.mail.id.localeCompare(h.source.mail.id)).map(m=>m.source)}var Ae=require("react");function St(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Yt(t){let r;try{r=new URL(t)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let i=r.pathname.split("/").filter(Boolean);if(i.length<2)return;i.shift(),i[i.length-1]?.toLowerCase()==="raw"&&i.pop();let a="";try{a=decodeURIComponent(i.join("/"))}catch{return}let n=a.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(n==="")return;let e=/^#([pl])(\d+)/i.exec(r.hash);return{id:n,...e?{anchor:{kind:e[1].toUpperCase(),value:Number(e[2])}}:{}}}function fa(t){let r=t.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function ha(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function hr(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Pt(t,r="",i={}){let a=[],n=t,e=0,l,o=c=>{c!==""&&(a.push(c),c.trim()!==""&&(l=void 0))},u=()=>{let c=a[a.length-1];if(typeof c!="string")return;let d=c.replace(/\s+$/,"");d===""?a.pop():a[a.length-1]=d};for(;n.length>0;){let c=/`([^`]+)`/.exec(n),d=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(n),f=/\*\*([^*]+)\*\*/.exec(n),g=/(?:^|[^*])\*([^*\n]+)\*/.exec(n),m=[];if(c&&m.push({start:c.index,len:c[0].length,type:"code",match:c}),d&&m.push({start:d.index,len:d[0].length,type:"link",match:d}),f&&m.push({start:f.index,len:f[0].length,type:"bold",match:f}),g){let M=g[0].startsWith("*")?g.index:g.index+1,P=g[0].replace(/^[^*]/,"");m.push({start:M,len:P.length,type:"italic",match:{...g,0:P}})}if(m.length===0){o(n);break}m.sort((M,P)=>M.start-P.start||M.len-P.len);let h=m[0];o(n.slice(0,h.start));let y=`${r}-${e++}`;if(h.type==="code")a.push((0,Ae.createElement)("code",{key:y},h.match[1])),l=void 0;else if(h.type==="link"){let M=fa(h.match[2]);if(M!==void 0){let P=i.enabled?Yt(M):void 0;P&&ha(h.match[1])?l!==M&&(u(),a.push((0,Ae.createElement)("a",{key:y,href:M,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":i.title?.(P)??hr(P),"aria-label":i.title?.(P)??M},hr(P))),l=M):(a.push((0,Ae.createElement)("a",{key:y,href:M,target:"_blank",rel:"noopener noreferrer nofollow"},...Pt(h.match[1],y,i))),l=void 0)}else a.push(h.match[1])}else h.type==="bold"?(a.push((0,Ae.createElement)("strong",{key:y},...Pt(h.match[1],y,i))),l=void 0):h.type==="italic"&&(a.push((0,Ae.createElement)("em",{key:y},...Pt(h.match[1],y,i))),l=void 0);n=n.slice(h.start+h.len)}return a}function An(t,r={}){let i=t.replace(/\r\n?/g,`
`).split(`
`),a=[],n=0,e=0;for(;n<i.length;){let l=i[n];if(l.trim()===""){n+=1;continue}let o=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(l.trim());if(o!==null){let f=[];for(n+=1;n<i.length&&!/^```\s*$/.test(i[n].trim());)f.push(i[n]),n+=1;n<i.length&&(n+=1),a.push((0,Ae.createElement)("pre",{key:`code-${e++}`},(0,Ae.createElement)("code",{className:o[1]?`language-${o[1]}`:void 0},f.join(`
`))));continue}let u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){a.push((0,Ae.createElement)(`h${u[1].length}`,{key:`h-${e++}`},...Pt(u[2],`h${e}`,r))),n+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(l)){a.push((0,Ae.createElement)("hr",{key:`hr-${e++}`})),n+=1;continue}if(/^>\s?/.test(l)){let f=[];for(;n<i.length&&/^>\s?/.test(i[n]);)f.push(i[n].replace(/^>\s?/,"")),n+=1;a.push((0,Ae.createElement)("blockquote",{key:`q-${e++}`},...An(f.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(l)){let f=/^\s*\d+[.)]\s+/.test(l),g=[];for(;n<i.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[n]);){let m=i[n].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),h=`li-${e++}`,y=[];for(n+=1;n<i.length&&/^\s{2,}/.test(i[n])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(i[n]);)y.push(i[n].replace(/^\s{2,}/,"")),n+=1;g.push((0,Ae.createElement)("li",{key:h},...Pt(m,h,r),...y.length>0?[(0,Ae.createElement)(Ae.Fragment,{key:`${h}-n`},...An(y.join(`
`),r))]:[]))}a.push((0,Ae.createElement)(f?"ol":"ul",{key:`list-${e++}`},...g));continue}if(/^\s*\|.*\|\s*$/.test(l)&&n+1<i.length&&/^\s*\|[\s:|-]+\|\s*$/.test(i[n+1])){let f=l.trim().replace(/^\||\|$/g,"").split("|").map(m=>m.trim());n+=2;let g=[];for(;n<i.length&&/^\s*\|.*\|\s*$/.test(i[n]);){let m=i[n].trim().replace(/^\||\|$/g,"").split("|").map(h=>h.trim());g.push((0,Ae.createElement)("tr",{key:`tr-${e++}`},...m.map((h,y)=>(0,Ae.createElement)("td",{key:y},...Pt(h,`td-${e}-${y}`,r))))),n+=1}a.push((0,Ae.createElement)("table",{key:`table-${e++}`},(0,Ae.createElement)("thead",null,(0,Ae.createElement)("tr",null,...f.map((m,h)=>(0,Ae.createElement)("th",{key:h},...Pt(m,`th-${h}`,r))))),(0,Ae.createElement)("tbody",null,...g)));continue}let c=[];for(;n<i.length&&i[n].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(i[n]);)c.push(i[n]),n+=1;c.length||c.push(i[n++]);let d=`p-${e++}`;a.push((0,Ae.createElement)("p",{key:d},...Pt(c.join(`
`),d,r)))}return a}function vn({text:t,className:r="",citations:i=!1,citationTitle:a}){return t?(0,Ae.createElement)("div",{className:`lr-md ${r}`.trim()},...An(t,{enabled:i,title:a})):null}var Fe=require("react/jsx-runtime"),gr={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function kr({data:t,lists:r,language:i,locale:a,budget:n,t:e,open:l}){let[o,u]=(0,ct.useState)(()=>String($e("timeline-days",7))),[c,d]=(0,ct.useState)(!1),[f,g]=(0,ct.useState)(""),[m,h]=(0,ct.useState)(""),[y,M]=(0,ct.useState)([]),[P,N]=(0,ct.useState)(0),[$,ae]=(0,ct.useState)([]),[K,H]=(0,ct.useState)(""),[I,L]=(0,ct.useState)(""),k=(0,ct.useRef)();(0,ct.useEffect)(()=>()=>k.current?.abort(),[]);let b=Number(o),x=Number.isSafeInteger(b)&&b>=1;async function _(){if(!x||k.current)return;let F=new AbortController;k.current=F;let U=Date.now(),oe=Pn(b,U),se=t.mail??t.summary,B=[...new Set([se.list,...r].filter(Boolean))],de=new Map,ue=[];function Ee(W,T){for(let z of W)de.set(z.id.toLowerCase(),T),ue.push(z)}function E(W){F.signal.aborted||M(T=>[...T,W])}function Q(){F.signal.throwIfAborted()}async function R(W,T){let z="";if(await Kt(W,{onDelta:Le=>{F.signal.aborted||T(Le)},onError:Le=>{z=Le.message||e("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},F.signal),Q(),z)throw Error(z)}Me("timeline-days",b),d(!0),g(e("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),H(""),ae([]),N(0),M([]),h(""),L(Tt(oe.from,a)+" \u2014 "+Tt(oe.to,a));try{Ee(t.thread?.flat.map(J=>J.summary)??[],"thread"),Ee(t.seriesParts??[],"series");for(let J of t.revisions?.items??[])de.set(J.id.toLowerCase(),"revision"),ue.push({...se,id:J.id,date:J.date,subject:J.subject,baseSubject:J.subject,fromName:J.author,excerpt:void 0,files:void 0});let W="";try{await R({mailId:se.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},J=>{W+=J})}catch{Q(),E(e("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let T=[];try{let J=JSON.parse(W.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(J)&&(T=J.filter(ve=>typeof ve=="string"))}catch{}let z=mr(se,T),Le="since:"+new Date(oe.from).toISOString().slice(0,10),Oe=z.map(J=>"subject:"+J),C=[...Oe,...(se.files||[]).slice(0,3).map(J=>'path:"'+J.replace(/["()]/g," ")+'"')],ie=J=>J.map(ve=>"("+Le+" "+ve+")").join(" OR ");if(g(e("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),C.length)try{let J;for(let ve=0;ve<3;ve++){let Ue=await pe("list.query",{mode:"mail",limit:200,query:ie(C),cursor:J,includeNew:!0,loadOlder:!1},F.signal);Q();for(let Ne of Ue.items)Ne.kind==="mail"&&ue.push(Ne.summary);if(Ue.items.length<200||!Ue.nextCursor||J===Ue.nextCursor)break;J=Ue.nextCursor}}catch(J){Q(),E(e("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+he(J,e))}try{let J=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await pe("thread.load",{id:se.id,fetchRemote:!0},F.signal);Q(),Ee(J.thread?.flat.map(ve=>ve.summary)??[],"thread"),J.error&&E(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+J.error)}catch(J){Q(),E(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+he(J,e))}if(Oe.length)for(let J of B){g(e("\u6B63\u5728\u68C0\u7D22 ","Searching ")+J+"\u2026");try{let ve=0;for(let Ue=0;Ue<2;Ue++){let Ne=await pe("search.remote",{lists:[J],query:ie(Oe),limit:100,offset:ve},F.signal);if(Q(),ue.push(...Ne.items.map(ke=>ke.summary)),Ne.error){E(J+" \xB7 "+Ne.error);break}if(Ne.nextOffset===void 0||Ne.nextOffset<=ve)break;Ue===1&&E(J+" \xB7 "+e("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),ve=Ne.nextOffset}}catch(ve){Q(),E(J+" \xB7 "+he(ve,e))}}Q();let le=fr(se,ue,de,b,U,z);N(le.length);for(let J of le.filter(ve=>!ve.mail.excerpt?.trim()).slice(0,4))try{let ve=await at({id:J.mail.id,fetch:!0},F.signal);if(Q(),ve.mail){let Ue=ve.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(Ne=>!/^>|^Signed-off-by:|^-- $/.test(Ne)).join(" ").trim();J.mail={...J.mail,excerpt:Ue.slice(0,350)}}}catch{Q()}let Ve=Math.min(19e3,Math.floor((n||24e3)*.24)),me=0,fe=[],Je=J=>JSON.stringify({date:new Date(J.mail.date).toISOString(),id:J.mail.id,from:J.mail.fromName,subject:J.mail.subject,relation:J.reason,excerpt:(J.mail.excerpt||"").slice(0,350)});for(let J of le){let ve=Je(J).length+1;if(!(ve+me>Ve)&&(fe.push(J),me+=ve,fe.length===16))break}if(fe.sort((J,ve)=>J.mail.date-ve.mail.date||J.mail.id.localeCompare(ve.mail.id)),ae(fe),!fe.length){g(e("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}g(e("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await R({mailId:se.id,action:"custom",scope:"selection",language:i,selectionText:fe.map(Je).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(oe.from).toISOString()+" to "+new Date(U).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},J=>H(ve=>ve+J)),g("")}catch(W){F.signal.aborted||(h(he(W,e)),g(""))}finally{k.current===F&&(k.current=void 0,F.signal.aborted||d(!1))}}function ee(){k.current?.abort(),k.current=void 0,d(!1),g(e("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Fe.jsxs)("section",{className:"kp-timeline",children:[(0,Fe.jsxs)("form",{className:"kp-tools",onSubmit:F=>{F.preventDefault(),_()},children:[(0,Fe.jsxs)("label",{children:[e("\u6700\u8FD1","Last")," ",(0,Fe.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:c,value:o,"aria-label":e("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:F=>u(F.target.value)})," ",e("\u5929","days")]}),(0,Fe.jsxs)("button",{type:"submit",disabled:c||!x,children:[(0,Fe.jsx)(G,{name:"search"}),e("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),c&&(0,Fe.jsx)("button",{type:"button",onClick:ee,children:e("\u505C\u6B62","Stop")})]}),(0,Fe.jsx)("small",{children:I||e("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),f&&(0,Fe.jsx)("p",{role:"status",children:f}),m&&(0,Fe.jsx)("p",{className:"kp-notice",role:"alert",children:m}),!!y.length&&(0,Fe.jsxs)("details",{children:[(0,Fe.jsxs)(Ye,{children:[e("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",y.length,")"]}),y.map((F,U)=>(0,Fe.jsx)("p",{children:F},U))]}),K&&(0,Fe.jsx)("div",{onClick:F=>{let U=F.target.closest("a");if(!U)return;let oe=Yt(U.href);if(!oe)return;let se=St(oe.id),B=$.find(de=>St(de.mail.id)===se);B&&(F.preventDefault(),l(B.mail.id,B.mail.subject))},children:(0,Fe.jsx)(vn,{text:K,citations:!0,citationTitle:()=>e("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!$.length&&(0,Fe.jsxs)("div",{className:"kp-related",children:[(0,Fe.jsxs)("h4",{children:[e("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",$.length," / ",P]}),$.map(({mail:F,reason:U})=>(0,Fe.jsxs)("button",{onClick:()=>l(F.id,F.baseSubject),children:[(0,Fe.jsx)("time",{children:Tt(F.date,a)}),(0,Fe.jsx)("span",{children:F.baseSubject}),(0,Fe.jsx)("small",{children:e(gr[U][0],gr[U][1])})]},F.id))]})]})}var ge=require("react");var ka=/^\s+\S.*\|\s+(?:Bin\s+)?\d+(?:\.\d+)?(?:\s+[+-]+)?\s*$/,ba=/^\s*\d+\s+files?\s+changed/,va=/^\s*(?:create|delete) mode \d{6}\s+\S+/;function br(t){return ka.test(t)||ba.test(t)||va.test(t)}function At(t){let r=t.bodyText.replace(/\r\n?/g,`
`),a=(t.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),n=[];for(let e=0;e<a.length;){if(!a[e].trim()||/^---\s*$/.test(a[e])){e++;continue}let l=a[e];if(/^--\s*$/.test(l)){n.push({kind:"signature",text:a.slice(e+1).join(`
`).trim()});break}let o="prose";/^>/.test(l)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(l)?o="signature":br(l)?o="code":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(l.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(l)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(l)&&(o="code");let u=e++;for(;e<a.length&&a[e].trim();){let c=a[e];if(/^---?\s*$/.test(c)||o==="quote"!==/^>/.test(c)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(c)||o==="prose"&&br(c)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(c))break;e++}n.push({kind:o,text:a.slice(u,e).join(`
`)})}return n}var dt=require("react");var xa=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),ya=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),wa={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function In(t,r=!0){let i=t.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||r&&i.startsWith("mailto:"))}function vr(t,r){let i=0,a=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let n;try{n=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let e=document.implementation.createHTMLDocument("sanitized"),l=(u,c)=>{if(u.nodeType===Node.TEXT_NODE){c.appendChild(e.createTextNode(u.textContent??""));return}if(u.nodeType!==Node.ELEMENT_NODE)return;let d=u,f=d.tagName.toLowerCase();if(ya.has(f))return;if(f==="img"){a+=1;let h=d.getAttribute("src")??"",y=d.getAttribute("alt")??"",M=/^https?:\/\//i.test(h.trim());if(!r.allowRemoteImages||!In(h,!1)||!M){i+=1;let N=e.createElement("span");N.setAttribute("class","lr-img-blocked"),N.textContent=r.blockedLabel(y),c.appendChild(N);return}let P=e.createElement("img");P.setAttribute("src",h.trim()),P.setAttribute("alt",y.slice(0,200)),P.setAttribute("loading","lazy"),P.setAttribute("referrerpolicy","no-referrer"),c.appendChild(P);return}if(!xa.has(f)){for(let h of Array.from(d.childNodes))l(h,c);return}let g=e.createElement(f),m=wa[f];if(m!==void 0)for(let h of Array.from(d.attributes)){let y=h.name.toLowerCase();if(!y.startsWith("on")&&m.has(y)){if(y==="href"||y==="src"){f==="a"&&In(h.value,!0)&&g.setAttribute("href",h.value.trim()),f==="img"&&In(h.value,!1)&&g.setAttribute("src",h.value.trim());continue}if(y==="colspan"||y==="rowspan"||y==="span"||y==="start"){let M=Number(h.value);Number.isFinite(M)&&M>=1&&M<=100&&g.setAttribute(y,String(Math.floor(M)));continue}g.setAttribute(y,h.value.slice(0,500))}}f==="a"&&g.getAttribute("href")!==void 0&&(g.setAttribute("target","_blank"),g.setAttribute("rel","noopener noreferrer nofollow"));for(let h of Array.from(d.childNodes))l(h,g);c.appendChild(g)},o=n.body;if(o!==null)for(let u of Array.from(o.childNodes))l(u,e.body);return{html:e.body?.innerHTML??"",blockedImages:i,totalImages:a}}var q=require("react/jsx-runtime");function pn(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,i)=>{if(!/^https?:\/\//.test(r))return r;let a=r.replace(/[.,;]+$/,"");return(0,q.jsxs)("span",{children:[(0,q.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),r.slice(a.length)]},i)})}function Ca({text:t}){let r=new Map,i,a;return(0,q.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((n,e)=>{let l=n.match(/^(?:> ?)+/)?.[0]||"",o=l.split(">").length-1,u=n.slice(l.length);for(let g of r.keys())g>o&&r.delete(g);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(u)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(u)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(u))&&(a=void 0);let c=u.trimStart().match(/^(`{3,}|~{3,})/)?.[1],d=r.get(o);d&&u.trim().startsWith(d)?r.delete(o):!d&&c&&r.set(o,c);let f=!!(d||c)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(u)||/[;{}]\s*$/.test(u);return(0,q.jsxs)(dt.Fragment,{children:[e>0&&`
`,l,f?(0,q.jsx)("span",{translate:"no",children:pn(u)}):u.split(/(`[^`]+`)/).map((g,m)=>g.startsWith("`")?(0,q.jsx)("code",{children:g},m):(0,q.jsx)(dt.Fragment,{children:pn(g)},m))]},e)})})}function xr({mail:t,images:r,t:i,matches:a}){let n=(0,dt.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?vr(t.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,r,i]);return n?(0,q.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:n}}):(0,q.jsx)("div",{className:"kp-prose",children:At(t).map((e,l)=>{let o=pn(e.text);return e.kind==="quote"||e.kind==="signature"?(0,q.jsxs)("details",{"data-paragraph":l,className:"kp-fold",children:[(0,q.jsx)(Ye,{children:e.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),e.kind==="quote"&&(0,q.jsx)("div",{className:"kp-review-slot","data-slot":l,translate:"no",children:a?.map((u,c)=>u.index===l&&(0,q.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":c,children:[(0,q.jsx)(G,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",u.location.path,":",u.location.line]},c))}),e.kind==="quote"?(0,q.jsx)(Ca,{text:e.text}):(0,q.jsx)("pre",{children:o})]},l):e.kind==="code"?(0,q.jsx)("pre",{"data-paragraph":l,children:o},l):e.kind==="list"?(0,q.jsx)("ul",{"data-paragraph":l,children:e.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((u,c)=>(0,q.jsx)("li",{children:pn(u.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},c))},l):e.kind==="changelog"?(0,q.jsx)("blockquote",{"data-paragraph":l,"data-change-note":!0,children:o},l):(0,q.jsx)("p",{"data-paragraph":l,children:pn(e.text.replace(/\n/g," "))},l)})})}function yr({mail:t,parts:r,seriesBusy:i,seriesTotal:a,select:n,showFile:e,t:l}){let[o,u]=(0,dt.useState)(!1),[c,d]=(0,dt.useState)(!1),[f,g]=(0,dt.useState)(),[m,h]=(0,dt.useState)(!1),[y,M]=(0,dt.useState)(""),P=r.findIndex(b=>b.id===t.id),N=t.patch.files,$=Math.max(1,...N.map(b=>b.additions+b.deletions));(0,dt.useEffect)(()=>{if(r.length<=1)return;let b=new AbortController;return h(!0),M(""),pe("series.review",{id:t.id},b.signal).then(x=>{b.signal.aborted||g(x)}).catch(x=>{b.signal.aborted||M(he(x,l))}).finally(()=>{b.signal.aborted||h(!1)}),()=>b.abort()},[t.id,r.length,l]);async function ae(){h(!0),M("");try{g(await pe("series.review",{id:t.id,fetch:!0}))}catch(b){M(he(b,l))}finally{h(!1)}}let K=new Map((f?.parts??[]).map(b=>[b.id,b])),H=r.filter(b=>!b.isCover),I=H.length>0?H:r,L=b=>I.filter(x=>(K.get(x.id)?.[b].length??0)>0).length,k=b=>{let x=K.get(b);return x===void 0?"":[x.reviewedBy.length>0?`Reviewed-by: ${x.reviewedBy.join(", ")}`:"",x.ackedBy.length>0?`Acked-by: ${x.ackedBy.join(", ")}`:"",x.testedBy.length>0?`Tested-by: ${x.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,q.jsxs)(q.Fragment,{children:[(r.length>1||(a??0)>1)&&(0,q.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,q.jsxs)(Ye,{children:[(0,q.jsx)(G,{name:"envelope"}),l("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,q.jsx)("small",{children:r.length})]}),(0,q.jsxs)("div",{className:"kp-series-nav",children:[l("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,P+1)," / ",r.length,i&&(0,q.jsx)("small",{role:"status",children:l(" \xB7 \u6B63\u5728\u52A0\u8F7D\u5B8C\u6574\u7CFB\u5217\u2026"," \xB7 Loading full series\u2026")}),!i&&(()=>{let b=a??0,x=r.filter(_=>(_.patchIndex??0)>0).length;return b<=0||x>=b?null:(0,q.jsxs)("small",{children:[" \xB7 ",l(`\u4EC5\u6536\u5F55 ${x} / ${b} \u4E2A\u8865\u4E01`,`${x} / ${b} patches cached`)]})})(),(0,q.jsx)("span",{className:"kp-flex"}),[[-1,l("\u4E0A\u4E00\u5C01","Previous")],[1,l("\u4E0B\u4E00\u5C01","Next")]].map(([b,x])=>{let _=r[P+Number(b)];return(0,q.jsx)("button",{disabled:!_,onClick:()=>n(_),children:x},b)})]}),(0,q.jsx)("div",{className:"kp-series-review",role:"status",children:f?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[l("\u5DF2\u8BC4\u5BA1","Reviewed")," ",L("reviewedBy"),"/",I.length]}),(0,q.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[l("\u5DF2\u786E\u8BA4","Acked")," ",L("ackedBy"),"/",I.length]}),(0,q.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[l("\u5DF2\u6D4B\u8BD5","Tested")," ",L("testedBy"),"/",I.length]}),f.missing>0&&(0,q.jsx)("button",{type:"button",className:"kp-review-load",disabled:m,onClick:()=>{ae()},children:m?l("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):l(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${f.missing}\uFF09`,`Load missing (${f.missing})`)}),y&&(0,q.jsx)("span",{role:"alert",children:y})]}):m?(0,q.jsx)("span",{children:l("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):y?(0,q.jsx)("span",{role:"alert",children:y}):null}),r.map((b,x)=>(0,q.jsx)(Nt,{open:o||r.length<=5||x===0||Math.abs(x-Math.max(P,1))<=1,children:(0,q.jsxs)("button",{disabled:b.id===t.id,onClick:()=>n(b),children:[(0,q.jsx)("code",{children:b.isCover?"00":String(b.patchIndex??"\u2013").padStart(2,"0")}),(0,q.jsx)("span",{children:b.baseSubject}),K.get(b.id)&&(0,q.jsxs)("span",{className:"kp-review-tags",title:k(b.id),children:[(K.get(b.id)?.reviewedBy.length??0)>0&&(0,q.jsxs)("span",{"data-kind":"reviewed",children:["R",K.get(b.id).reviewedBy.length]}),(K.get(b.id)?.ackedBy.length??0)>0&&(0,q.jsxs)("span",{"data-kind":"acked",children:["A",K.get(b.id).ackedBy.length]}),(K.get(b.id)?.testedBy.length??0)>0&&(0,q.jsxs)("span",{"data-kind":"tested",children:["T",K.get(b.id).testedBy.length]})]}),(0,q.jsx)(G,{name:"right",size:12})]})},b.id)),r.length>5&&(0,q.jsx)(an,{expanded:o,onClick:()=>u(!o),children:o?l("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):l("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),(0,q.jsx)(La,{mail:t,t:l}),N.length>0&&(0,q.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,q.jsxs)(Ye,{children:[(0,q.jsx)(G,{name:"files"}),l("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,q.jsxs)("small",{children:[N.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),N.map((b,x)=>(0,q.jsx)(Nt,{open:c||x<5,children:(0,q.jsxs)("button",{onClick:()=>e(b.path),children:[(0,q.jsx)("span",{className:"kp-path",children:b.path}),(0,q.jsxs)("small",{className:"kp-plus",children:["+",b.additions]}),(0,q.jsxs)("small",{className:"kp-minus",children:["\u2212",b.deletions]}),(0,q.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,q.jsx)("i",{style:{width:100*b.additions/$+"%"}}),(0,q.jsx)("b",{style:{width:100*b.deletions/$+"%"}})]})]})},b.path)),N.length>5&&(0,q.jsx)(an,{expanded:c,onClick:()=>d(!c),children:c?l("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):l("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}function La({mail:t,t:r}){let[i,a]=(0,dt.useState)(""),n=t.patch?.trailers??{},e=n["Base-commit"]??n["base-commit"]??[],l=n["Prerequisite-patch-id"]??n["prerequisite-patch-id"]??[],o=n["Change-Id"]??n["change-id"]??[],u=n.Fixes??[],c=n.Link??[];if(e.length+l.length+o.length+u.length+c.length===0)return null;async function d(m,h){await lt(h)&&(a(m),window.setTimeout(()=>a(M=>M===m?"":M),1500))}let f=(m,h,y,M=!0)=>(0,q.jsxs)("div",{className:"kp-meta-row",children:[(0,q.jsx)("dt",{title:m,children:m}),(0,q.jsx)("dd",{className:M?"kp-meta-mono":void 0,title:h,children:y??h}),M&&(0,q.jsx)("button",{type:"button",className:"kp-btn kp-copy-inline",onClick:()=>{d(m+h,h)},children:i===m+h?r("\u5DF2\u590D\u5236","Copied"):r("\u590D\u5236","Copy")})]},m+h),g=m=>{let h=/^([0-9a-f]{7,40})\s*(?:\((.*)\))?/i.exec(m.trim());if(h===null)return m;let y=h[1],M=h[2]?.replace(/^["']|["']$/g,"");return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("code",{children:y}),M&&M!==""&&(0,q.jsx)("span",{className:"kp-meta-title",children:M})]})};return(0,q.jsxs)("details",{open:!0,className:"kp-attachment kp-patch-meta",children:[(0,q.jsxs)(Ye,{children:[(0,q.jsx)(G,{name:"patch"}),r("\u63D0\u4EA4\u57FA\u7EBF\u4E0E\u4F9D\u8D56","Base and dependencies")]}),(0,q.jsxs)("dl",{className:"kp-meta-list",children:[e.map(m=>f(r("\u57FA\u7EBF\u63D0\u4EA4","Base commit"),m,m.slice(0,16))),l.map((m,h)=>f(r("\u4F9D\u8D56\u8865\u4E01 ","Prerequisite ")+(h+1),m,m.length>20?m.slice(0,20)+"\u2026":m)),o.map(m=>f(r("\u53D8\u66F4\u6807\u8BC6","Change-Id"),m)),u.map((m,h)=>f(r("\u4FEE\u590D\u63D0\u4EA4","Fixes")+(u.length>1?" "+(h+1):""),m,g(m))),c.map((m,h)=>(0,q.jsxs)("div",{className:"kp-meta-row",children:[(0,q.jsx)("dt",{children:r("\u94FE\u63A5","Link")}),(0,q.jsx)("dd",{children:(0,q.jsx)("a",{href:m,target:"_blank",rel:"noopener noreferrer",children:m})})]},"link"+h))]})]})}var He=require("react");var un=class{diff(r,i,a={}){let n;typeof a=="function"?(n=a,a={}):"callback"in a&&(n=a.callback);let e=this.castInput(r,a),l=this.castInput(i,a),o=this.removeEmpty(this.tokenize(e,a)),u=this.removeEmpty(this.tokenize(l,a));return this.diffWithOptionsObj(o,u,a,n)}diffWithOptionsObj(r,i,a,n){var e;let l=N=>{if(N=this.postProcess(N,a),n){setTimeout(function(){n(N)},0);return}else return N},o=i.length,u=r.length,c=1,d=o+u;a.maxEditLength!=null&&(d=Math.min(d,a.maxEditLength));let f=(e=a.timeout)!==null&&e!==void 0?e:1/0,g=Date.now()+f,m=[{oldPos:-1,lastComponent:void 0}],h=this.extractCommon(m[0],i,r,0,a);if(m[0].oldPos+1>=u&&h+1>=o)return l(this.buildValues(m[0].lastComponent,i,r));let y=-1/0,M=1/0,P=()=>{for(let N=Math.max(y,-c);N<=Math.min(M,c);N+=2){let $,ae=m[N-1],K=m[N+1];ae&&(m[N-1]=void 0);let H=!1;if(K){let L=K.oldPos-N;H=K&&0<=L&&L<o}let I=ae&&ae.oldPos+1<u;if(!H&&!I){m[N]=void 0;continue}if(!I||H&&ae.oldPos<K.oldPos?$=this.addToPath(K,!0,!1,0,a):$=this.addToPath(ae,!1,!0,1,a),h=this.extractCommon($,i,r,N,a),$.oldPos+1>=u&&h+1>=o)return l(this.buildValues($.lastComponent,i,r))||!0;m[N]=$,$.oldPos+1>=u&&(M=Math.min(M,N-1)),h+1>=o&&(y=Math.max(y,N+1))}c++};if(n)(function N(){setTimeout(function(){if(c>d||Date.now()>g)return n(void 0);P()||N()},0)})();else for(;c<=d&&Date.now()<=g;){let N=P();if(N)return N}}addToPath(r,i,a,n,e){let l=r.lastComponent;return l&&!e.oneChangePerToken&&l.added===i&&l.removed===a?{oldPos:r.oldPos+n,lastComponent:{count:l.count+1,added:i,removed:a,previousComponent:l.previousComponent}}:{oldPos:r.oldPos+n,lastComponent:{count:1,added:i,removed:a,previousComponent:l}}}extractCommon(r,i,a,n,e){let l=i.length,o=a.length,u=r.oldPos,c=u-n,d=0;for(;c+1<l&&u+1<o&&this.equals(a[u+1],i[c+1],e);)c++,u++,d++,e.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return d&&!e.oneChangePerToken&&(r.lastComponent={count:d,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=u,c}equals(r,i,a){return a.comparator?a.comparator(r,i):r===i||!!a.ignoreCase&&r.toLowerCase()===i.toLowerCase()}removeEmpty(r){let i=[];for(let a=0;a<r.length;a++)r[a]&&i.push(r[a]);return i}castInput(r,i){return r}tokenize(r,i){return Array.from(r)}join(r){return r.join("")}postProcess(r,i){return r}get useLongestToken(){return!1}buildValues(r,i,a){let n=[],e;for(;r;)n.push(r),e=r.previousComponent,delete r.previousComponent,r=e;n.reverse();let l=n.length,o=0,u=0,c=0;for(;o<l;o++){let d=n[o];if(d.removed)d.value=this.join(a.slice(c,c+d.count)),c+=d.count;else{if(!d.added&&this.useLongestToken){let f=i.slice(u,u+d.count);f=f.map(function(g,m){let h=a[c+m];return h.length>g.length?h:g}),d.value=this.join(f)}else d.value=this.join(i.slice(u,u+d.count));u+=d.count,d.added||(c+=d.count)}}return n}};var zn=class extends un{constructor(){super(...arguments),this.tokenize=Na}equals(r,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(r,i,a)}},wr=new zn;function jn(t,r,i){return wr.diff(t,r,i)}function Na(t,r){r.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let i=[],a=t.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let n=0;n<a.length;n++){let e=a[n];n%2&&!r.newlineIsToken?i[i.length-1]+=e:i.push(e)}return i}function Fn(t){let r=t.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function Cr(t){let r=[],i=1,a=1,n=[],e=[],l=()=>{let o=Math.max(n.length,e.length);for(let u=0;u<o;u+=1){let c={};n[u]&&(c.left=n[u]),e[u]&&(c.right=e[u]),r.push(c)}n=[],e=[]};for(let o of t)if(o.removed)for(let u of Fn(o.value))n.push({no:i++,text:u});else if(o.added)for(let u of Fn(o.value))e.push({no:a++,text:u});else{l();for(let u of Fn(o.value))r.push({left:{no:i++,text:u},right:{no:a++,text:u}})}return l(),r}function Lr(t){let r=0,i=0;for(let a of t)a.right&&(!a.left||a.left.text!==a.right.text)&&(r+=1),a.left&&(!a.right||a.left.text!==a.right.text)&&(i+=1);return{added:r,removed:i}}function xn(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var O=require("react/jsx-runtime");async function Nr(t,r,i){let a=await at({id:t,fetch:!0},r);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let n=a.summary.patchTotal||1,e=d=>new Map(d.filter(f=>f.patchIndex&&!f.isCover).map(f=>[f.patchIndex,f])),l=e(a.seriesParts||[]);(n>1||a.summary.isCover)&&l.size<n&&(await pe("thread.load",{id:t,fetchRemote:!0},r),a=await at({id:t,fetch:!1},r),l=e(a.seriesParts||[]));let o=n===1&&!a.summary.isCover?[t]:Array.from({length:n},(d,f)=>l.get(f+1)?.id),u=o.flatMap((d,f)=>d?[]:[f+1]);if(u.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+u.join(", "));let c=new Map;for(let d of o){let f=d===t?a.mail:(await at({id:d,fetch:!0},r)).mail;if(!f?.patch.files.length||f.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+d);for(let g of f.patch.files){if(g.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+g.path);let m=[...g.headerLines,...g.hunks.flatMap(h=>["@@ -"+h.oldStart+","+h.oldLines+" +"+h.newStart+","+h.newLines+" @@ "+h.header,...h.lines.map(y=>y.type+y.text)])];c.set(g.path,(c.get(g.path)||"")+m.join(`
`)+`
`)}}return c}function Hn({line:t,sign:r,side:i}){return(0,O.jsxs)("div",{className:"kp-rev-line","data-side":t?i:"empty",children:[(0,O.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,O.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?r:""}),(0,O.jsx)("code",{children:t?.text??""})]})}function Sr({row:t}){let r=xn(t),i=t.left&&t.right&&!r?"old":"both",a=t.left&&t.right&&!r?"new":"both";return(0,O.jsxs)("div",{className:"kp-rev-row",children:[(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?i:"empty",children:[t.left&&(0,O.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,O.jsx)("code",{children:t.left?.text??""})]}),(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?a:"empty",children:[t.right&&(0,O.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,O.jsx)("code",{children:t.right?.text??""})]})]})}function Mr({row:t}){if(xn(t))return(0,O.jsx)(Hn,{line:t.left,sign:" ",side:"both"});let i=[];return t.left&&i.push((0,O.jsx)(Hn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&i.push((0,O.jsx)(Hn,{line:t.right,sign:"+",side:"new"},"new")),(0,O.jsx)(O.Fragment,{children:i})}function Tr({compareFrom:t,mail:r,items:i,t:a,select:n,original:e,onSearchVersions:l}){let o=i.filter(E=>E.id!==r.id&&E.version!==r.patchVersion).sort((E,Q)=>(Q.version??0)-(E.version??0)),[u,c]=(0,He.useState)(t||o[0]?.id||""),[d,f]=(0,He.useState)(),[g,m]=(0,He.useState)(!1),[h,y]=(0,He.useState)(""),[M,P]=(0,He.useState)(""),[N,$]=(0,He.useState)(!1),[ae,K]=(0,He.useState)(""),[H,I]=(0,He.useState)(""),[L,k]=(0,He.useState)("changes"),[b,x]=(0,He.useState)(()=>$e("rev-layout","unified")==="split"?"split":"unified"),_=(0,He.useRef)();(0,He.useEffect)(()=>()=>_.current?.abort(),[]),(0,He.useEffect)(()=>{o.length>0&&!o.some(E=>E.id===u)?c(o[0].id):o.length===0&&u!==""&&c("")},[o.map(E=>E.id).join(","),u]),(0,He.useEffect)(()=>{t&&o.some(E=>E.id===t)&&ee()},[t]);async function ee(){let E=new AbortController;_.current=E,m(!0),f(void 0),y("");try{let Q=await Nr(u,E.signal,a),R=await Nr(r.id,E.signal,a);E.signal.aborted||(f([Q,R]),P([...new Set([...Q.keys(),...R.keys()])].find(W=>Q.get(W)!==R.get(W))||""))}catch(Q){E.signal.aborted||y(he(Q,a))}finally{E.signal.aborted||m(!1)}}let F=(0,He.useMemo)(()=>d&&M?jn(d[0].get(M)||"",d[1].get(M)||"",{timeout:350}):void 0,[d,M]),U=(0,He.useMemo)(()=>F?Cr(F):void 0,[F]),oe=(0,He.useMemo)(()=>Lr(U??[]),[U]),se=(0,He.useMemo)(()=>{if(!U)return[];let E=[];for(let Q of U){let R=xn(Q),W=E.at(-1);W&&W.same===R?W.rows.push(Q):E.push({same:R,rows:[Q]})}return E},[U]),B=(0,He.useMemo)(()=>d?[...new Set([...d[0].keys(),...d[1].keys()])].filter(E=>d[0].get(E)!==d[1].get(E)):[],[d]),de=At(r).filter(E=>E.kind==="changelog"),ue=E=>d?d[0].has(E)?d[1].has(E)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";async function Ee(){if(l){$(!0),I(""),K("");try{let E=await l();K(E.errors.length>0?a(`\u68C0\u7D22\u5B8C\u6210\uFF1A\u547D\u4E2D ${E.hits} \u5C01\uFF0C\u90E8\u5206\u5F52\u6863\u5931\u8D25\uFF08${E.errors.join("; ")}\uFF09`,`Search finished: ${E.hits} hits, some archives failed (${E.errors.join("; ")})`):a(`\u5DF2\u5728 ${E.lists.length} \u4E2A\u5F52\u6863\u4E2D\u68C0\u7D22\uFF0C\u547D\u4E2D ${E.hits} \u5C01\u3002`,`Searched ${E.lists.length} archive(s), ${E.hits} hit(s).`))}catch(E){I(he(E,a))}finally{$(!1)}}}return(0,O.jsxs)("section",{className:"kp-document",children:[(0,O.jsxs)("div",{className:"kp-section-head",children:[(0,O.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")}),(0,O.jsx)("span",{className:"kp-flex"}),l&&(0,O.jsx)("button",{type:"button",className:"kp-btn",disabled:N,onClick:()=>{Ee()},children:N?a("\u6B63\u5728\u68C0\u7D22\u2026","Searching\u2026"):a("\u68C0\u7D22\u5176\u4ED6\u7248\u672C","Find other revisions")})]}),(ae||H)&&(0,O.jsx)("p",{className:H?"kp-notice":"kp-muted",role:H?"alert":"status",children:H||ae}),de.length>0?(0,O.jsxs)("div",{className:"kp-rev-note",children:[(0,O.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),de.map((E,Q)=>(0,O.jsx)("pre",{children:E.text},Q)),(0,O.jsx)("button",{onClick:e,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,O.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,O.jsx)("div",{className:"kp-related",children:i.map(E=>(0,O.jsxs)("button",{disabled:E.id===r.id,"aria-current":E.id===r.id,onClick:()=>n(E.id,E.subject,E),children:[(0,O.jsxs)("code",{children:["v",E.version??"?"]}),(0,O.jsx)("span",{children:E.subject}),E.id===r.id&&(0,O.jsx)("small",{children:a("\u5F53\u524D","Current")})]},E.id))}),o.length===0&&(0,O.jsx)("p",{className:"kp-muted",children:a("\u672C\u5730\u5C1A\u672A\u5173\u8054\u5230\u5176\u4ED6\u7248\u672C\uFF0C\u53EF\u70B9\u51FB\u201C\u68C0\u7D22\u5176\u4ED6\u7248\u672C\u201D\u6309\u4F5C\u8005\u4E0E\u6807\u9898\u4ECE\u5F52\u6863\u8865\u5145\u67E5\u627E\u3002","No other revisions are linked locally yet. Use \u201CFind other revisions\u201D to search archives by author and title.")}),o.length?(0,O.jsxs)("div",{className:"kp-rev-compare",children:[(0,O.jsxs)("div",{className:"kp-tools",children:[(0,O.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:g,value:u,onChange:E=>{f(void 0),y(""),c(E.target.value)},children:o.map(E=>(0,O.jsxs)("option",{value:E.id,children:["v",E.version," \u2192 v",r.patchVersion??"?"]},E.id))}),(0,O.jsx)("button",{className:"kp-primary",disabled:g,onClick:ee,children:g?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),d&&M&&(0,O.jsxs)("div",{className:"kp-rev-summary",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("b",{children:B.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,O.jsxs)("span",{className:"kp-plus",children:["+",oe.added]}),(0,O.jsxs)("span",{className:"kp-minus",children:["-",oe.removed]}),(0,O.jsx)("span",{className:"kp-flex"}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":b==="unified","data-tooltip":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":a("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{x("unified"),Me("rev-layout","unified")},children:(0,O.jsx)(G,{name:"unified",size:14})}),(0,O.jsx)("button",{type:"button","aria-pressed":b==="split","data-tooltip":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":a("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{x("split"),Me("rev-layout","split")},children:(0,O.jsx)(G,{name:"split",size:14})})]}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":L==="changes",onClick:()=>k("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,O.jsx)("button",{type:"button","aria-pressed":L==="full",onClick:()=>k("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,O.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),h&&(0,O.jsx)("p",{role:"alert",className:"kp-notice",children:h}),d&&(M?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"kp-rev-files",children:[(0,O.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",B.length]}),B.map(E=>{let Q=ue(E);return(0,O.jsxs)("button",{type:"button","aria-pressed":M===E,onClick:()=>P(E),children:[E,Q&&(0,O.jsx)("small",{children:Q})]},E)})]}),U?(0,O.jsx)("div",{className:"kp-rev-table-scroll",children:(0,O.jsxs)("div",{className:"kp-rev-table","data-layout":b,children:[b==="split"&&(0,O.jsxs)("div",{className:"kp-rev-head",children:[(0,O.jsx)("span",{children:a("\u4FEE\u6539\u524D","Before")}),(0,O.jsx)("span",{children:a("\u4FEE\u6539\u540E","After")})]}),se.map((E,Q)=>L==="changes"&&E.same&&E.rows.length>5?(0,O.jsxs)("details",{className:"kp-rev-skip",children:[(0,O.jsx)("summary",{children:a(`\u5C55\u5F00 ${E.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${E.rows.length} unchanged lines`)}),E.rows.map((W,T)=>(0,O.jsx)("div",{children:b==="split"?(0,O.jsx)(Sr,{row:W}):(0,O.jsx)(Mr,{row:W})},T))]},Q):(0,O.jsx)("div",{children:E.rows.map((W,T)=>(0,O.jsx)("div",{children:b==="split"?(0,O.jsx)(Sr,{row:W}):(0,O.jsx)(Mr,{row:W})},T))},Q))]})}):(0,O.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,O.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var rt=require("react");function $n(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*yn(t,r,{language:i,budget:a,t:n},e){let l=$n(a),o=!1;for(let u=0;u<t.length&&!e.aborted;){let c=[],d=0;for(let y=u;y<t.length;y++){let M="[[P"+(c.length+1)+`]]
`+t[y];if(c.length&&(o||d+M.length+2>l))break;c.push(M),d+=M.length+2}let f="",g="";if(await Kt({mailId:r,action:"translate",scope:"selection",language:i,selectionText:c.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:y=>{f+=y},onError:y=>{g=y.message||n("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},e),e.aborted)return;if(g)throw Error(g);let m=[...f.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],h=m.map(y=>y[2].trim());if(m.length!==c.length||m.some((y,M)=>Number(y[1])!==M+1)||h.some(y=>!y)){if(c.length>1){o=!0;continue}let y=f.replace(/\[\[P\d+\]\]/g,"").trim();if(!y)throw Error(n("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));h=[y]}yield{offset:u,values:h},u+=h.length}}var It=require("react");function Rr(t){return t.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function Dr(t,r){let i=[],a,n,e=[];function l(){let o=e;if(e=[],!o.length||!o.some(c=>/[\w]{3}/.test(c)&&(/^[+-]/.test(c)||/[();{}]|->/.test(c))))return;let u;for(let c of r)if(!(a&&a!==c.path&&a!==c.oldPath&&a!==c.newPath)){for(let d of c.hunks)if(!(n!==void 0&&d.newStart!==n))for(let f=0;f+o.length<=d.lines.length;f++){if(!o.every((h,y)=>{let M=d.lines[f+y];return h===M.type+M.text||!/^[+-]/.test(h)&&h===M.text}))continue;if(u)return;let g=d.lines[f+Math.max(0,o.findIndex(h=>/^[+-]/.test(h)))],m=g.type==="-"?g.oldNo:g.newNo;m!==void 0&&(u={path:c.path,line:m,side:g.type==="-"?"old":"new"})}}u&&i.push(u)}for(let o of t.split(`
`)){let u=/^> ?(.*)$/.exec(o)?.[1];if(u===void 0||u.startsWith(">")||!u.trim()){l();continue}let c=/^diff --git a\/.+ b\/(.+)$/.exec(u),d=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(u);c||d||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(u)?(l(),c&&(a=c[1],n=void 0),d&&(n=Number(d[1])),u.startsWith("+++ b/")&&(a=u.slice(6))):/^[ +\-\t]|[();{}]|->/.test(u)?e.push(u):l()}return l(),i}function Er(t,r){let i=(0,It.useMemo)(()=>{let l=[];for(let[o,u]of At(t).entries())if(u.kind==="quote")for(let c of u.text.split(`
`)){let d=c.match(/^(?:> ?)+/)?.[0]??"",f=d.split(">").length-1,g=l.at(-1),m="> "+c.slice(d.length);g?.index===o&&g.depth===f?g.lines.push(m):l.push({index:o,depth:f,lines:[m]})}return l.map(({index:o,depth:u,lines:c})=>({index:o,depth:u,text:c.join(`
`)})).filter(o=>Rr(o.text))},[t]),a=(0,It.useRef)(new Map),[n,e]=(0,It.useState)();return(0,It.useEffect)(()=>{if(!r||!i.length||n?.source===t)return;let l=new AbortController;async function o(){let u=[],c=new Set([t.id.toLowerCase()]),d=t,f=Math.max(...i.map(g=>g.depth));for(let g=1;g<=f;g++){let m=d.inReplyTo||d.references?.at(-1);if(!m||c.has(m.toLowerCase()))break;let h=m.toLowerCase();c.add(h);let y=a.current.get(h)??(await at({id:m,fetch:!0},l.signal)).mail;if(l.signal.aborted)return;if(!y||y.id.toLowerCase()!==h)break;if(a.current.set(h,y),y.isPatch&&!y.patch.truncated)for(let M of i.filter(P=>P.depth===g))for(let P of Dr(M.text,y.patch.files))u.push({index:M.index,location:P,mail:y});d=y}l.signal.aborted||e({source:t,matches:u})}return o().catch(()=>{}),()=>l.abort()},[t,i,r,n]),n?.source===t?n.matches:Sa}var Sa=[];var qe=require("react/jsx-runtime");function Ma(t,r,i){r.replaceChildren(...Array.from(t.childNodes,e=>e.cloneNode(!0)));let a=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n=[];for(;a.nextNode();){let e=a.currentNode,l=e.data;if(!(!l.trim()||!/\p{L}/u.test(l)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(l)||e.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<l.length;){let u=Math.min(o+i-24,l.length);if(u<l.length){let c=l.lastIndexOf(" ",u);c>o+i/3&&(u=c+1)}l.slice(o,u).trim()&&n.push({node:e,original:l,start:o,end:u}),o=u}}return{passages:n,cursor:0}}function Pr({mail:t,language:r,budget:i,visible:a,images:n,t:e,inspect:l},o){let u=(0,rt.useRef)(null),c=(0,rt.useRef)(null),d=(0,rt.useRef)(),[f,g]=(0,rt.useState)(0),[m,h]=(0,rt.useState)(""),[y,M]=(0,rt.useState)(0),P=$n(i);(0,rt.useLayoutEffect)(()=>{d.current=void 0,g(0),h("")},[t,r,n,P]),(0,rt.useLayoutEffect)(()=>{if(o&&!d.current&&u.current&&c.current&&(d.current=Ma(u.current,c.current,P),g(d.current.passages.length)),!d.current)return;let H=(o?u:c).current?.querySelectorAll("details"),I=(o?c:u).current?.querySelectorAll("details");H?.forEach((L,k)=>{I?.[k]&&(I[k].open=L.open)})},[t,n,r,P,o]),(0,rt.useEffect)(()=>{if(!o||!a||!d.current)return;let H=d.current,I=new AbortController;async function L(){let k=H.passages.slice(H.cursor).map(b=>b.original.slice(b.start,b.end));for await(let{values:b}of yn(k,t.id,{language:r,budget:i,t:e},I.signal)){if(I.signal.aborted)return;let x=new Set;b.forEach((_,ee)=>{let F=H.passages[H.cursor+ee],U=F.original.slice(F.start,F.end);F.translation=U.replace(/^(\s*)[\s\S]*?(\s*)$/,(oe,se,B)=>se+_+B),x.add(F.node)});for(let _ of x){let ee=H.passages.filter(se=>se.node===_),F=0,U="",oe=ee[0].original;for(let se of ee)U+=oe.slice(F,se.start)+(se.translation??oe.slice(se.start,se.end)),F=se.end;_.data=U+oe.slice(F)}H.cursor+=b.length,g(H.passages.length-H.cursor)}}return L().catch(k=>{I.signal.aborted||h(he(k,e))}),()=>I.abort()},[o,a,t,n,r,i,y,e]);let N=Er(t,a);(0,rt.useLayoutEffect)(()=>{if(!(!o||!c.current||!u.current))for(let H of c.current.querySelectorAll(".kp-review-slot")){let I=u.current.querySelector(`[data-slot="${H.dataset.slot}"]`);I&&H.replaceChildren(...Array.from(I.childNodes,L=>L.cloneNode(!0)))}},[N,o,t,n,r,P]);function $(H){let I=H.target.closest("button[data-review-index]"),L=I&&N[Number(I.dataset.reviewIndex)];I&&L&&l({mail:L.mail,location:L.location,origin:I})}let ae=o&&!m&&f>0;return{content:(0,qe.jsxs)(qe.Fragment,{children:[o&&m&&(0,qe.jsxs)("div",{className:"kp-notice",role:"alert",children:[m,(0,qe.jsx)("button",{onClick:()=>{h(""),M(H=>H+1)},children:e("\u91CD\u8BD5","Retry")})]}),(0,qe.jsx)("div",{ref:u,hidden:o,onClick:$,children:(0,qe.jsx)(xr,{mail:t,images:n,t:e,matches:N})}),(0,qe.jsx)("div",{ref:c,hidden:!o,onClick:$})]}),running:ae,readText:()=>(o?c:u).current?.innerText||""}}function Ar(t){let{content:r,running:i}=Pr(t,t.translated);return(0,qe.jsxs)(qe.Fragment,{children:[i&&(0,qe.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function Ir(t){let{mail:r,t:i,notify:a,autoTranslate:n}=t,[e,l]=(0,rt.useState)(!1);(0,rt.useEffect)(()=>{n&&l(!0)},[n,r.id]);let{content:o,running:u,readText:c}=Pr(t,e);return(0,qe.jsxs)("article",{className:"kp-letter-card",children:[(0,qe.jsxs)("header",{className:"kp-section-head",children:[(0,qe.jsx)("h3",{children:r.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,qe.jsx)("span",{className:"kp-flex"}),u&&(0,qe.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,qe.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>l(!e),children:[(0,qe.jsx)(G,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,qe.jsx)(Re,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await lt(c())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),o]})}var Ze=require("react");var ye=require("react/jsx-runtime");function Ta({id:t,...r}){let{t:i}=r,[a,n]=(0,Ze.useState)(),[e,l]=(0,Ze.useState)(""),[o,u]=(0,Ze.useState)(0);return(0,Ze.useEffect)(()=>{let c=new AbortController;return l(""),at({id:t,fetch:!0},c.signal).then(d=>{c.signal.aborted||(n(d),l(d.error||""))}).catch(d=>{c.signal.aborted||l(he(d,i))}),()=>c.abort()},[t,o]),a?.mail?(0,ye.jsx)(Ar,{mail:a.mail,images:!1,...r}):e?(0,ye.jsxs)("p",{role:"alert",children:[e,(0,ye.jsx)("button",{onClick:()=>u(c=>c+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,ye.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function zr({thread:t,id:r,locale:i,language:a,budget:n,visible:e,inspect:l,t:o,busy:u,error:c,load:d,open:f,autoTranslate:g}){let[m,h]=(0,Ze.useState)(!1);(0,Ze.useEffect)(()=>{g&&(N(""),h(!0))},[g,r]);let[y,M]=(0,Ze.useState)(()=>new Map),[P,N]=(0,Ze.useState)(""),[$,ae]=(0,Ze.useState)(new Set),[K,H]=(0,Ze.useState)(),I=(0,Ze.useRef)(new Map),L=(0,Ze.useMemo)(()=>{let b=t?.flat??[],x=new Map(b.map(F=>[F.id,F])),_=new Map,ee=new Set;return b.map(F=>{let U=F.parentId?x.get(F.parentId):void 0;U&&($.has(U.id)||ee.has(U.id))&&ee.add(F.id);let oe=U?(_.get(U.id)??0)+1:0;return _.set(F.id,oe),{node:F,parent:U,level:oe,visible:!ee.has(F.id)}})},[t,$]),k=(0,Ze.useMemo)(()=>{let b=L.filter(({node:x,visible:_})=>_&&x.id!==K).map(({node:x})=>x.excerpt||x.summary.baseSubject).filter(x=>x&&!y.has(x));return[...new Set(b)]},[L,K,y]);return(0,Ze.useEffect)(()=>{if(!e||!m||P||!k.length)return;let b=new AbortController;async function x(){for await(let{values:_}of yn(k,r,{language:a,budget:n,t:o},b.signal)){if(b.signal.aborted)return;M(ee=>{let F=new Map(ee);return _.forEach((U,oe)=>F.set(k[oe],U)),F});return}}return x().catch(_=>{b.signal.aborted||N(he(_,o))}),()=>b.abort()},[e,m,k,r,a,n,o,P]),(0,ye.jsxs)("section",{className:"kp-discussion",children:[(0,ye.jsxs)("header",{className:"kp-section-head",children:[(0,ye.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,ye.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,ye.jsx)("span",{className:"kp-flex"}),m&&k.length>0&&!P&&(0,ye.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ye.jsxs)("button",{className:"kp-btn","aria-pressed":m,disabled:!L.length,onClick:()=>{N(""),h(!m)},children:[(0,ye.jsx)(G,{name:"translate",size:14}),m?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,ye.jsxs)("button",{className:"kp-btn",onClick:d,disabled:u,children:[(0,ye.jsx)(G,{name:"download",size:13}),u?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),m&&P&&(0,ye.jsxs)("p",{className:"kp-notice",role:"alert",children:[P," ",(0,ye.jsx)("button",{onClick:()=>N(""),children:o("\u91CD\u8BD5","Retry")})]}),c&&(0,ye.jsx)("p",{className:"kp-notice",role:"alert",children:c}),!L.length&&(0,ye.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),L.map(({node:b,parent:x,level:_,visible:ee})=>{let F=b.excerpt||b.summary.baseSubject,U=K===b.id,oe=x&&(x.summary.fromName||x.summary.fromEmail),se=b.summary.fromName||b.summary.fromEmail;return(0,ye.jsx)(Nt,{open:ee,children:(0,ye.jsxs)("article",{ref:B=>{B?I.current.set(b.id,B):I.current.delete(b.id)},tabIndex:-1,className:"kp-thread-card","data-current":b.id===r,style:{marginInlineStart:Math.min(_,4)*10},children:[(0,ye.jsxs)("header",{children:[(0,ye.jsx)("strong",{children:se}),(0,ye.jsx)("time",{children:Tt(b.summary.date,i)}),(0,ye.jsx)("span",{className:"kp-flex"}),b.children.length>0&&(0,ye.jsx)(Re,{icon:"right",expanded:!$.has(b.id),count:b.children.length,label:$.has(b.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>ae(B=>{let de=new Set(B);return de.has(b.id)?de.delete(b.id):de.add(b.id),de})}),(0,ye.jsx)(Re,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>f(b.id)})]}),(0,ye.jsxs)("div",{className:"kp-reply-actions",children:[x&&(0,ye.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+oe,onClick:()=>{let B=I.current.get(x.id);B?.focus({preventScroll:!0}),B?.scrollIntoView({block:"nearest"})},children:[(0,ye.jsx)(G,{name:"reply",size:12}),(0,ye.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),oe]})]}),(0,ye.jsx)(an,{expanded:U,onClick:()=>H(U?void 0:b.id),children:U?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!U&&F&&(0,ye.jsx)("button",{className:"kp-reply-preview",onClick:B=>{B.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),H(b.id)},children:m&&y.get(F)||F}),(0,ye.jsx)(Nt,{open:U,children:(0,ye.jsx)(Ta,{inspect:l,id:b.id,t:o,language:a,budget:n,translated:m,visible:e&&ee&&U})})]})},b.id)})]})}var wt=require("react");var vt=require("react");var it=require("react/jsx-runtime");function jr({choices:t,current:r,busy:i,showSuggestions:a=!0,t:n,send:e}){let[l,o]=(0,vt.useState)(""),[u,c]=(0,vt.useState)(!1),[d,f]=(0,vt.useState)(-1),g=JSON.stringify([r.scope,r.filePath]),[m,h]=(0,vt.useState)(),y=m?.context===g?m.task:r,M=(0,vt.useRef)(null),P=(0,vt.useRef)(null),N=(0,vt.useId)(),$=l.toLowerCase().trim(),ae=[...t].sort((x,_)=>+(_.scope===r.scope)-+(x.scope===r.scope)),K=a?ae.filter(x=>x.label.toLowerCase().includes($)):[],H=a?ae.slice(0,3):[],I=a&&u&&K.length>0,L=I&&d>=0&&d<K.length?d:-1;function k(x){h({task:x,context:g}),o(x.label),f(-1),M.current?.focus(),c(!1)}function b(){c(!1),f(-1)}return(0,vt.useLayoutEffect)(()=>{if(L<0||!P.current)return;let x=P.current.children[L];x.offsetTop<P.current.scrollTop?P.current.scrollTop=x.offsetTop:x.offsetTop+x.offsetHeight>P.current.scrollTop+P.current.clientHeight&&(P.current.scrollTop=x.offsetTop+x.offsetHeight-P.current.clientHeight)},[L]),(0,it.jsxs)(it.Fragment,{children:[(0,it.jsxs)("p",{className:"kp-question-scope",children:[n("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,it.jsx)("strong",{children:y.filePath||y.source})]}),H.length>0&&(0,it.jsxs)("div",{className:"kp-quick-asks","aria-label":n("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,it.jsx)("span",{children:n("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),H.map((x,_)=>(0,it.jsx)("button",{type:"button",disabled:i,onClick:()=>k(x),children:x.label},x.scope+"-"+x.label+"-"+_))]}),(0,it.jsxs)("form",{className:"kp-question",onBlur:x=>{x.currentTarget.contains(x.relatedTarget)||b()},onSubmit:x=>{x.preventDefault();let _=l.trim();!_||i||(b(),e(y,_),o(""),h(void 0))},children:[I&&(0,it.jsx)("div",{id:N,ref:P,role:"listbox","aria-label":n("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:K.map((x,_)=>(0,it.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:N+"-"+_,"aria-selected":L===_,onMouseDown:ee=>ee.preventDefault(),onClick:()=>k(x),children:x.label},x.scope+"-"+x.label+"-"+_))}),(0,it.jsx)("input",{ref:M,role:"combobox","aria-label":n("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":I,"aria-controls":I?N:void 0,"aria-activedescendant":L>=0?N+"-"+L:void 0,autoComplete:"off",value:l,maxLength:900,placeholder:n("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>c(!0),onClick:()=>c(!0),onChange:x=>{o(x.target.value),x.target.value.trim()||h(void 0),c(!0),f(-1)},onKeyDown:x=>{if(x.nativeEvent.isComposing){x.key==="Enter"&&x.preventDefault();return}x.key==="Escape"&&u?(x.preventDefault(),x.stopPropagation(),b()):(x.key==="ArrowDown"||x.key==="ArrowUp")&&K.length?(x.preventDefault(),c(!0),f(L<0?x.key==="ArrowDown"?0:K.length-1:(L+(x.key==="ArrowDown"?1:-1)+K.length)%K.length)):x.key==="Enter"&&L>=0&&(x.preventDefault(),k(K[L]))}}),(0,it.jsx)(Re,{icon:"send",type:"submit",label:n("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!l.trim()})]})]})}var we=require("react/jsx-runtime");function Fr({id:t,initial:r,timeline:i,choices:a,current:n,evidence:e,showSuggestions:l=!0,viewSource:o,language:u,t:c,close:d,notify:f}){let[g,m]=(0,wt.useState)(!1),[h,y]=(0,wt.useState)([]),M=(0,wt.useRef)(),P=(0,wt.useRef)(null),N=(0,wt.useRef)(!0),$=h.at(-1),ae=$?.answer.length??0,K=h.length>0,H=$?.status==="busy";function I(){M.current?.abort(),y(k=>k.map((b,x)=>x===k.length-1&&b.status==="busy"?{...b,status:"stopped"}:b))}function L(k,b,x){M.current?.abort();let _=new AbortController;M.current=_;let F=h.filter(B=>B.status==="done"&&B.task.scope===k.scope&&B.task.filePath===k.filePath).slice(-2).map(B=>JSON.stringify([B.question||B.task.label,B.answer.slice(0,410)])).join(`
`),U=x?{...x.request,force:!0}:{mailId:t,action:b?"custom":k.action,scope:k.scope,filePath:k.filePath,language:u,question:[b,k.citationHint,F&&b?"Earlier exchanges, context only: "+F:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},oe={task:k,request:U,sources:x?.sources??(k.scope==="thread"||k.scope==="series"?e:e.filter(B=>B.id===t)),question:b??x?.question,answer:"",model:"",cached:!1,status:"busy"};N.current=!0,y(B=>[...x?B.slice(0,-1):B,oe]);function se(B){_.signal.aborted||y(de=>de.map((ue,Ee)=>Ee===de.length-1?B(ue):ue))}Kt(U,{onMeta:B=>{B&&typeof B=="object"&&se(de=>({...de,model:"model"in B?String(B.model):"",cached:"cached"in B&&B.cached===!0}))},onDelta:B=>se(de=>({...de,answer:de.answer+B})),onDone:()=>se(B=>({...B,status:"done"})),onError:B=>se(de=>({...de,status:"failed",error:Sn(B.code,B.message||c("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),c)}))},_.signal).catch(B=>se(de=>({...de,status:"failed",error:he(B,c)})))}return(0,wt.useEffect)(()=>(L(r),()=>M.current?.abort()),[]),(0,wt.useEffect)(()=>{if(!K)return;let k=P.current?.closest(".kp-companion");if(!k)return;let b=()=>{N.current=k.scrollHeight-k.scrollTop-k.clientHeight<80};return k.addEventListener("scroll",b,{passive:!0}),()=>k.removeEventListener("scroll",b)},[K]),(0,wt.useEffect)(()=>{(h.length>1||$?.status==="busy")&&N.current&&P.current?.scrollIntoView({block:"nearest"})},[h.length,ae,$?.status]),(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("header",{className:"kp-section-head",children:[(0,we.jsxs)("h3",{children:[(0,we.jsx)(G,{name:r.action==="translate"?"translate":"sparkles"}),r.action==="translate"?c("\u90AE\u4EF6\u8BD1\u6587","Translation"):c("AI \u89E3\u8BFB","AI reader")]}),(0,we.jsx)("span",{className:"kp-flex"}),d&&(0,we.jsx)(Re,{icon:"close",label:c("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:d})]}),(0,we.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":c("AI \u5DE5\u5177","AI tools"),children:[(0,we.jsxs)("button",{"aria-pressed":!g,onClick:()=>m(!1),children:[(0,we.jsx)(G,{name:"chat",size:13})," ",c("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,we.jsxs)("button",{"aria-pressed":g,onClick:()=>m(!0),children:[(0,we.jsx)(G,{name:"versions",size:13})," ",c("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,we.jsx)("div",{hidden:!g,children:i}),(0,we.jsxs)("div",{hidden:g,children:[h.map((k,b)=>{let x=(0,we.jsxs)(we.Fragment,{children:[(0,we.jsxs)("p",{className:"kp-answer-source",children:[k.task.source," ",k.cached&&c(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),k.answer&&(0,we.jsx)("div",{onClick:ee=>{let F=ee.target.closest("a");if(!F)return;let U=Yt(F.href);if(!U)return;let oe=St(U.id),se=k.sources.find(B=>St(B.id)===oe)??e.find(B=>St(B.id)===oe);se&&(ee.preventDefault(),o(se.id,U.anchor?.kind==="L"?k.task.filePath:void 0,U.anchor?.value))},children:(0,we.jsx)(vn,{text:k.answer,citations:!0,citationTitle:ee=>{if(ee.anchor?.kind==="P")return c(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${ee.anchor.value}`,`Jump to paragraph P${ee.anchor.value}`);if(ee.anchor?.kind==="L")return c(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${ee.anchor.value} \u884C`,`Jump to file line ${ee.anchor.value}`);let F=St(ee.id),U=k.sources.find(oe=>St(oe.id)===F)??e.find(oe=>St(oe.id)===F);return U?c(`\u6253\u5F00\u6765\u6E90\uFF1A${U.title}`,`Open source: ${U.title}`):c("\u6253\u5F00\u6765\u6E90","Open source")}})}),k.status==="busy"&&(0,we.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,we.jsx)("span",{className:"kp-spinner"}),k.answer?c("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):c("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,we.jsx)(Re,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:c("\u505C\u6B62","Stop"),onClick:I})]}),(k.status==="failed"||k.status==="stopped")&&(0,we.jsxs)("p",{className:"kp-notice",role:"status",children:[k.error||c("\u5DF2\u505C\u6B62","Stopped")," ",b===h.length-1&&(0,we.jsx)(Re,{icon:"refresh",label:c("\u91CD\u8BD5","Retry"),onClick:()=>L(k.task,void 0,k)})]}),k.status==="done"&&(0,we.jsxs)("div",{className:"kp-answer-meta",children:[(0,we.jsx)("button",{className:"kp-text",onClick:()=>o(t,k.task.filePath,void 0,k.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:k.task.filePath?c("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):c("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,we.jsx)("small",{children:k.model}),(0,we.jsx)(Re,{icon:"copy",label:c("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>f(await lt(k.answer)?c("\u5DF2\u590D\u5236","Copied"):c("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),_=k.question||k.task.label;return b===h.length-1?(0,we.jsxs)("article",{ref:P,children:[(0,we.jsx)("h4",{children:_}),x]},b):(0,we.jsxs)("details",{className:"kp-prior",children:[(0,we.jsx)(Ye,{children:_}),x]},b)}),a&&(0,we.jsx)(jr,{choices:a,current:n,busy:!!H,showSuggestions:l,t:c,send:L})]})]})}var Pe=require("react");var Z=require("react/jsx-runtime");function Ra(t){let r=[],i=[],a=[];function n(){for(let e=0;e<Math.max(i.length,a.length);e++)r.push({left:i[e],right:a[e]});i=[],a=[]}for(let e of t)e.type==="-"?(a.length&&n(),i.push(e)):e.type==="+"?a.push(e):(n(),r.push({left:e,right:e}));return n(),r}function wn(t,r=1e3){let i=Math.max(140,Math.min(360,r-220));return Math.min(i,Math.max(140,t))}function Da(t){let r=0;for(let i of t)r+=i==="	"?4:1;return r}function Ea(t){return Math.abs(t-50)<=3.5?50:t}function Pa({lines:t,wrap:r,split:i,tableWidth:a,onSplit:n,onEnsureWrap:e,t:l,onCopyLine:o}){let u=(0,Pe.useMemo)(()=>Ra(t),[t]),c=(0,Pe.useRef)(),d=r?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,Z.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,Z.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:d,children:[(0,Z.jsxs)("colgroup",{children:[(0,Z.jsx)("col",{style:r?{width:`${i}%`}:{width:"50%"}}),(0,Z.jsx)("col",{style:r?{width:`${100-i}%`}:{width:"50%"}})]}),(0,Z.jsx)("thead",{children:(0,Z.jsxs)("tr",{children:[(0,Z.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u524D","Before")}),(0,Z.jsx)("th",{scope:"col",children:l("\u4FEE\u6539\u540E","After")})]})}),(0,Z.jsx)("tbody",{children:u.map(({left:f,right:g},m)=>(0,Z.jsx)("tr",{"data-old-line":f?.oldNo,"data-new-line":g?.newNo,children:[f,g].map((h,y)=>(0,Z.jsx)("td",{"data-change":h?.type,children:(0,Z.jsxs)("div",{className:"kp-paired-line",children:[h?(0,Z.jsx)("button",{type:"button",className:"kp-line-number",title:l("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(h),children:y===0?h.oldNo:h.newNo}):(0,Z.jsx)("span",{}),(0,Z.jsxs)("code",{children:[h?.type==="-"?"\u2212 ":h?.type==="+"?"+ ":"",h?.text]})]})},y))},m))})]}),(0,Z.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":l("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:l("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${r?i:50}%`},onPointerDown:f=>{if(!f.isPrimary||f.button!==0)return;f.preventDefault(),r||e(),f.currentTarget.setPointerCapture(f.pointerId);let g=f.currentTarget.parentElement?.getBoundingClientRect();g&&(c.current={id:f.pointerId,rect:g})},onPointerMove:f=>{let g=c.current;if(!g||g.id!==f.pointerId)return;let m=(f.clientX-g.rect.left)/g.rect.width*100;n(Math.min(80,Math.max(20,Ea(m))))},onPointerUp:f=>{c.current?.id===f.pointerId&&(c.current=void 0)},onDoubleClick:()=>n(50),onKeyDown:f=>{let g=f.shiftKey?8:2,m;if(f.key==="Home")m=20;else if(f.key==="End")m=80;else if(f.key==="ArrowLeft")m=i-g;else if(f.key==="ArrowRight")m=i+g;else return;f.preventDefault(),r||e(),n(Math.min(80,Math.max(20,m)))}})]})}function qn({mail:t,path:r,selectPath:i,lineJump:a,mode:n,setMode:e,notify:l,t:o}){let u=t.patch.files,c=n==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[d,f]=(0,Pe.useState)(u.length>1&&!a),[g,m]=(0,Pe.useState)(()=>$e("diff-wrap",!1)),[h,y]=(0,Pe.useState)(()=>{let R=Number($e("diff-split",50));return Number.isFinite(R)?Math.min(80,Math.max(20,R)):50}),M=(0,Pe.useRef)($e("diff-scroll/"+t.id,{})),P=(0,Pe.useRef)(null),N=(0,Pe.useRef)(null),[$,ae]=(0,Pe.useState)(()=>{let R=Number($e("diff-tree-width",220));return wn(Number.isFinite(R)?R:220)}),[K,H]=(0,Pe.useState)(!1),I=(0,Pe.useRef)(),L=(0,Pe.useMemo)(()=>{let R=new Map;for(let W of u){let T=W.path.lastIndexOf("/"),z=T<0?"./":W.path.slice(0,T+1),Le=R.get(z);Le?Le.push(W):R.set(z,[W])}return[...R]},[u]),k=u.find(R=>R.path===r)||u[0],b=(0,Pe.useMemo)(()=>{if(!k)return 50;let R=16;for(let W of k.hunks)for(let T of W.lines)R=Math.max(R,Da((T.type===" "?"+":T.type)+" "+T.text));return(R+9)*2},[k]),[x,_]=(0,Pe.useState)(700),[ee,F]=(0,Pe.useState)(0),U=(0,Pe.useRef)(null),oe=(0,Pe.useRef)(!1);(0,Pe.useLayoutEffect)(()=>{U.current&&k&&(U.current.scrollLeft=0,U.current.scrollTop=M.current[k.path]||0)},[k?.path]);function se(R){if(!k||R<0||R>=k.hunks.length)return;let W=k.hunks.slice(0,R+1).reduce((T,z)=>T+z.lines.length,0);_(T=>Math.max(T,W)),oe.current=!0,F(R)}(0,Pe.useEffect)(()=>{if(oe.current){oe.current=!1;let R=U.current?.querySelector('[data-hunk="'+ee+'"]');R&&(R.open=!0,R.scrollIntoView({block:"start"}))}},[ee,x]),(0,Pe.useEffect)(()=>{_(700),F(0)},[k?.path]);let B=R=>{let W=Math.min(80,Math.max(20,R));y(W),Me("diff-split",W)},de=R=>{let W=wn(Math.round(R),P.current?.clientWidth??1e3);ae(W),Me("diff-tree-width",W)};if((0,Pe.useEffect)(()=>{if(!a||k?.path!==a.path)return;let R=k.hunks.findIndex(T=>T.lines.some(z=>(a.side==="old"?z.oldNo:z.newNo)===a.line));if(R<0)return;se(R),P.current&&P.current.clientWidth<=620&&f(!1);let W=requestAnimationFrame(()=>{let T=a.side||"new",z=U.current?.querySelector(`[data-${T}-line="${a.line}"]`);if(z){let Le=z.closest("details");Le&&(Le.open=!0),z.tabIndex=-1,z.focus({preventScroll:!0}),(z.querySelector(`td:nth-child(${T==="old"?1:2}) .kp-paired-line > span`)||z).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(W)},[a,k?.path,n]),!k)return(0,Z.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let ue=async R=>{R&&l(await lt(R)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Ee=R=>{let W=R?.newNo??R?.oldNo;W!==void 0&&ue(`${k.path}:${W}`)},E=x,Q=k.hunks.reduce((R,W)=>R+W.lines.length,0);return(0,Z.jsxs)("section",{className:"kp-changes",children:[(0,Z.jsxs)("div",{className:"kp-change-toolbar",children:[(0,Z.jsxs)("button",{ref:N,"aria-expanded":d,onClick:()=>f(!d),children:[(0,Z.jsx)(G,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,Z.jsx)("small",{children:u.length})]}),k.hunks.length>1&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)("button",{disabled:!ee,onClick:()=>se(ee-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,Z.jsxs)("small",{children:[ee+1,"/",k.hunks.length]}),(0,Z.jsx)("button",{disabled:ee===k.hunks.length-1,onClick:()=>se(ee+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,Z.jsx)("span",{className:"kp-flex"}),n==="split"&&(0,Z.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":g,onClick:()=>{Me("diff-wrap",!g),m(!g)},children:[(0,Z.jsx)(G,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,Z.jsx)("button",{"aria-label":c,"data-tooltip":c,onClick:()=>e(n==="split"?"unified":"split"),children:(0,Z.jsx)(G,{name:n==="split"?"split":"unified"})}),(0,Z.jsx)("button",{"data-tooltip":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{ue(k.path)},children:(0,Z.jsx)(G,{name:"copy"})}),(0,Z.jsx)("button",{"data-tooltip":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Qt(qt(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,Z.jsx)(G,{name:"download"})})]}),(0,Z.jsxs)("div",{className:"kp-diff-workspace",ref:P,"data-tree-dragging":K||void 0,style:{"--kp-file-tree-width":$+"px"},children:[(0,Z.jsx)("nav",{hidden:!d,ref:R=>{R&&(R.inert=!d)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:L.map(([R,W])=>(0,Z.jsxs)("details",{open:!0,children:[(0,Z.jsx)(Ye,{children:R}),W.map(T=>(0,Z.jsxs)("button",{"aria-current":T.path===k.path,onClick:()=>{i(T.path),P.current&&P.current.clientWidth<=620&&(f(!1),N.current?.focus({preventScroll:!0}))},children:[(0,Z.jsx)(G,{name:"files",size:12}),T.path.split("/").pop()]},T.path))]},R))}),(0,Z.jsx)("div",{className:"kp-tree-divider",hidden:!d,role:"separator",tabIndex:d?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:o("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":$,onPointerDown:R=>{!R.isPrimary||R.button!==0||(R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),I.current={id:R.pointerId,startX:R.clientX,startWidth:$,workspaceWidth:P.current?.clientWidth??1e3,collapseArmed:!1},H(!0))},onPointerMove:R=>{let W=I.current;if(!W||W.id!==R.pointerId)return;let T=W.startWidth+R.clientX-W.startX;if(W.collapseArmed=T<92,W.collapseArmed){de(140);return}de(wn(T,W.workspaceWidth))},onPointerUp:R=>{let W=I.current;W?.id===R.pointerId&&(I.current=void 0,H(!1),W.collapseArmed&&(f(!1),requestAnimationFrame(()=>N.current?.focus({preventScroll:!0}))))},onLostPointerCapture:()=>{I.current=void 0,H(!1)},onDoubleClick:()=>de(220),onKeyDown:R=>{let W=R.shiftKey?32:12,T=Math.max(140,Math.min(360,(P.current?.clientWidth??1e3)-220)),z;if(R.key==="Home")z=140;else if(R.key==="End")z=T;else if(R.key==="ArrowLeft")z=$-W;else if(R.key==="ArrowRight")z=$+W;else return;R.preventDefault(),de(wn(z,P.current?.clientWidth??1e3))}}),(0,Z.jsxs)("div",{className:"kp-file-sheet","data-pan":n==="split"&&!g,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:U,onScroll:R=>{!R.currentTarget.clientHeight||M.current[k.path]===R.currentTarget.scrollTop||(M.current[k.path]=R.currentTarget.scrollTop,Me("diff-scroll/"+t.id,M.current))},children:[(0,Z.jsxs)("div",{className:"kp-file-meta",children:[(0,Z.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[k.status]}),(0,Z.jsxs)("code",{children:[k.oldPath!==k.newPath&&k.status==="renamed"?k.oldPath+" \u2192 ":"",k.path]}),(0,Z.jsxs)("span",{className:"kp-plus",children:["+",k.additions]}),(0,Z.jsxs)("span",{className:"kp-minus",children:["\u2212",k.deletions]})]}),!k.hunks.length&&(0,Z.jsx)("p",{children:k.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),k.hunks.map((R,W)=>{if(E<=0)return null;let T=R.lines.slice(0,E);return E-=T.length,(0,Z.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":W,children:[(0,Z.jsxs)(Ye,{children:["@@ \u2212",R.oldStart,",",R.oldLines," +",R.newStart,",",R.newLines," @@ ",R.header]}),(0,Z.jsx)("div",{className:"kp-code-scroll",children:n==="split"?(0,Z.jsx)(Pa,{lines:T,wrap:g,split:h,tableWidth:b,onSplit:B,onEnsureWrap:()=>{m(!0),Me("diff-wrap",!0)},t:o,onCopyLine:Ee}):(0,Z.jsx)("table",{children:(0,Z.jsx)("tbody",{children:T.map((z,Le)=>(0,Z.jsxs)("tr",{"data-old-line":z.oldNo,"data-new-line":z.newNo,children:[(0,Z.jsx)("th",{children:z.oldNo!==void 0&&(0,Z.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ue(`${k.path}:${z.oldNo}`)},children:z.oldNo})}),(0,Z.jsx)("th",{children:z.newNo!==void 0&&(0,Z.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ue(`${k.path}:${z.newNo}`)},children:z.newNo})}),(0,Z.jsxs)("td",{"data-change":z.type,children:[z.type," ",z.text]})]},Le))})})})]},k.path+"/"+W)}),x<Q&&(0,Z.jsx)("button",{className:"kp-btn",onClick:()=>_(R=>R+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,Z.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}function Zt(t){let r=t.trim();return r===""||r.length>500||r.startsWith("-")||/[\s<>"'\\\u0000-\u001f\u007f]/.test(r)?!1:r.includes("@")}function Cn(t){return`'${t.replace(/'/g,"'\\''")}'`}function Ln(t,r){return`b4 ${t} ${Cn(r.trim())}`}function Hr(t,r){return[`b4 am --no-cover -n ver1 ${Cn(t.trim())}`,`b4 am --no-cover -n ver2 ${Cn(r.trim())}`,"b4 diff -m ver1.mbx ver2.mbx"].join(`
`)}function $r(t){return/^[0-9a-f]{7,40}$/i.test(t.trim())}function mn(t){let i=/\b[0-9a-f]{7,40}\b/i.exec(t.trim())?.[0]??"";return $r(i)?i.toLowerCase():void 0}function Bn(t,r=!1){return`git am${r?" --3way":""} ${Cn(t)}`}function Wn(t){if(!$r(t))throw new Error("Invalid commit hash");return`git show --stat ${t.trim().toLowerCase()}`}var Ct=require("react");var V=require("react/jsx-runtime");function qr({id:t,parts:r,revisions:i,patchVersion:a,trailers:n={},t:e,notify:l,close:o}){let[u,c]=(0,Ct.useState)(),[d,f]=(0,Ct.useState)(()=>$e("b4-dir","")),[g,m]=(0,Ct.useState)(!1),[h,y]=(0,Ct.useState)(),[M,P]=(0,Ct.useState)(),[N,$]=(0,Ct.useState)(""),[ae,K]=(0,Ct.useState)(!1),[H,I]=(0,Ct.useState)(),[L,k]=(0,Ct.useState)(!1),[b,x]=(0,Ct.useState)(),_=r.find(T=>T.isCover),ee=r.length>1?_?.id??r[0]?.id??t:t,F=qt({id:t,baseSubject:r[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),U=T=>n[T]??n[T.toLowerCase()]??Object.entries(n).find(([z])=>z.toLowerCase()===T.toLowerCase())?.[1]??[],oe=U("base-commit").find(T=>mn(T)!==void 0),se=U("fixes").map(T=>mn(T)).find(T=>T!==void 0),B=[{key:"mbox",label:"b4 mbox",description:e("\u4E0B\u8F7D\u5B8C\u6574\u8BA8\u8BBA\u4E32 mbox","Download the full thread as mbox"),text:Zt(t)?Ln("mbox",t):"",target:t},{key:"am",label:"b4 am",description:e("\u51C6\u5907\u53EF git am \u7684\u8865\u4E01 mbox","Prepare a patch mbox for git am"),text:Zt(ee)?Ln("am",ee):"",target:ee},{key:"shazam",label:"b4 shazam",description:e("\u83B7\u53D6\u8865\u4E01\u7CFB\u5217\u5E76\u5E94\u7528\u5230\u5F53\u524D Git \u6811","Fetch and apply the series to the current Git tree"),text:Zt(ee)?Ln("shazam",ee):"",target:ee},{key:"git-am",label:"git am",description:e("\u5E94\u7528\u5BFC\u51FA\u7684\u7CFB\u5217 mbox","Apply the exported series mbox"),text:Bn(F),target:F},{key:"git-am-3way",label:"git am --3way",description:e("\u4E09\u65B9\u5408\u5E76\u65B9\u5F0F\u5E94\u7528\u5BFC\u51FA\u7684 mbox","Apply the exported mbox with three-way merge"),text:Bn(F,!0),target:F}];if(oe!==void 0){let T=mn(oe);T!==void 0&&B.push({key:"git-base",label:"git show base-commit",description:e("\u67E5\u770B\u8865\u4E01\u57FA\u7EBF\u63D0\u4EA4","Show the base commit of this patch"),text:Wn(T),target:T})}se!==void 0&&B.push({key:"git-fixes",label:"git show Fixes",description:e("\u67E5\u770B\u4FEE\u590D\u63D0\u4EA4","Show the fixed commit"),text:Wn(se),target:se});let de=i.filter(T=>Zt(T.id)).sort((T,z)=>(T.version??1)-(z.version??1)||T.date-z.date);if(de.length>=2){let T=de[de.length-2],z=de[de.length-1];B.push({key:"diff",label:"b4 diff",description:e(`\u6BD4\u8F83 v${T.version??"?"} \u4E0E v${z.version??"?"}`,`Compare v${T.version??"?"} with v${z.version??"?"}`),text:Hr(T.id,z.id),target:z.id})}async function ue(T){let z=await lt(T);l(z?e("\u5DF2\u590D\u5236\u547D\u4EE4","Command copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}async function Ee(T){c(T);try{let z=await pe("export.mbox",{id:t,scope:T});Qt(qt({id:t,baseSubject:r[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),z.content,"application/mbox"),l(z.missing>0?e(`\u5DF2\u5BFC\u51FA ${z.count} \u5C01\uFF0C${z.missing} \u5C01\u7F3A\u5C11\u539F\u59CB\u90AE\u4EF6`,`Exported ${z.count}, ${z.missing} missing source`):e(`\u5DF2\u5BFC\u51FA ${z.count} \u5C01\u90AE\u4EF6`,`Exported ${z.count} messages`))}catch(z){l(e("\u5BFC\u51FA\u5931\u8D25\uFF1A","Export failed: ")+(z instanceof Error?z.message:String(z)))}finally{c(void 0)}}async function E(T){$("");let z=d.trim();if(z===""){$(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}if(Me("b4-dir",z),T==="mbox"){await Q(T,!1);return}m(!0);try{if(!(await pe("b4.run",{dir:z,id:t,command:T,previewOnly:!0})).clean){$(e("\u8BE5 Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u540E\u518D\u8FD0\u884C\u3002","This Git work tree has uncommitted changes. Commit or stash them first."));return}y({command:T})}catch(Le){$(he(Le,e))}finally{m(!1)}}async function Q(T,z){let Le=d.trim();Me("b4-dir",Le),$(""),m(!0),y(void 0);try{let Oe=await pe("b4.run",{dir:Le,id:ee,command:T,confirm:z});P(Oe)}catch(Oe){$(he(Oe,e))}finally{m(!1)}}async function R(){let T=d.trim();if(T===""){$(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}Me("b4-dir",T),$(""),k(!0);try{let z=await pe("series.check",{id:t,dir:T});x(z)}catch(z){$(he(z,e))}finally{k(!1)}}async function W(){let T=d.trim();if(T===""){$(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}Me("b4-dir",T),$(""),K(!0);try{let z=oe===void 0?void 0:mn(oe),Le=await pe("git.info",{dir:T,...z===void 0?{}:{baseCommit:z}});I(Le)}catch(z){$(he(z,e))}finally{K(!1)}}return(0,V.jsx)($t,{title:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),closeLabel:e("\u5173\u95ED","Close"),close:o,children:(0,V.jsxs)("section",{className:"kp-dev-tools",children:[(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsx)("div",{className:"kp-dev-command-head",children:(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5728\u672C\u673A\u8FD0\u884C b4","Run b4 locally")}),(0,V.jsx)("small",{children:e("\u53EA\u5141\u8BB8 mbox / am / shazam\uFF0C\u4F7F\u7528\u53C2\u6570\u6570\u7EC4\u8C03\u7528\uFF0C\u4E0D\u7ECF shell","Whitelisted mbox / am / shazam, spawned without a shell")})]})}),(0,V.jsx)("input",{className:"kp-dev-dir",value:d,placeholder:e("\u672C\u5730\u5185\u6838\u4ED3\u5E93\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 /home/me/linux","/absolute/path/to/linux"),"aria-label":e("\u672C\u5730\u76EE\u5F55\u8DEF\u5F84","Local directory path"),onChange:T=>f(T.target.value)}),(0,V.jsx)("div",{className:"kp-dev-export-actions",children:["mbox","am","shazam"].map(T=>(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:g||!d.trim()||!Zt(ee),onClick:()=>{E(T)},children:g?e("\u8FD0\u884C\u4E2D\u2026","Running\u2026"):`b4 ${T}`},T))}),h&&(0,V.jsxs)("div",{className:"kp-dev-confirm",role:"alert",children:[(0,V.jsx)("p",{children:h.command==="am"?e("b4 am \u4F1A\u5728\u8BE5\u76EE\u5F55\u5199\u5165\u63D0\u53D6\u51FA\u7684\u8865\u4E01\u6587\u4EF6\u3002","b4 am writes extracted patch files into this directory."):e("b4 shazam \u4F1A\u76F4\u63A5\u628A\u8865\u4E01\u7CFB\u5217\u5E94\u7528\u5230\u5F53\u524D Git \u5206\u652F\u3002","b4 shazam applies the series directly to the current Git branch.")}),(0,V.jsx)("code",{children:d.trim()}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",onClick:()=>y(void 0),children:e("\u53D6\u6D88","Cancel")}),(0,V.jsx)("button",{type:"button",className:"kp-btn kp-primary",onClick:()=>{Q(h.command,!0)},children:e("\u786E\u8BA4\u8FD0\u884C","Confirm and run")})]})]}),N&&(0,V.jsx)("p",{className:"kp-notice",role:"alert",children:N}),M&&(0,V.jsxs)("div",{className:"kp-dev-output",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsx)("code",{children:M.command}),(0,V.jsx)("small",{children:M.code===0?e("\u6210\u529F","Success"):e("\u9000\u51FA\u7801 ","Exit code ")+String(M.code)})]}),(M.stdout||M.stderr)&&(0,V.jsx)("pre",{className:"kp-dev-code",children:M.stdout+(M.stderr?`
`+M.stderr:"")})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u68C0\u67E5\u80FD\u5426\u5E72\u51C0\u5E94\u7528","Check whether it applies")}),(0,V.jsx)("small",{children:e("\u4F7F\u7528\u4E34\u65F6 Git \u7D22\u5F15\u9010\u5C01\u68C0\u67E5\uFF0C\u4E0D\u4F1A\u6539\u52A8\u5DE5\u4F5C\u533A\u548C\u6682\u5B58\u533A","Checks patches against a temporary Git index; leaves your tree untouched")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:L||!d.trim(),onClick:()=>{R()},children:L?e("\u68C0\u67E5\u4E2D\u2026","Checking\u2026"):e("\u68C0\u67E5\u5E94\u7528","Check")})]}),b&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsx)("p",{children:b.clean?e(`\u53EF\u5728 HEAD ${b.head} \u4E0A\u5E72\u51C0\u5E94\u7528 ${b.applied}/${b.total} \u4E2A\u8865\u4E01\u3002`,`All ${b.applied}/${b.total} patches apply cleanly onto ${b.head}.`):e(`\u524D ${b.applied}/${b.total} \u4E2A\u8865\u4E01\u53EF\u5E94\u7528\uFF0C\u5728\u201C${b.failed?.subject??""}\u201D\u5931\u8D25\u3002`,`${b.applied}/${b.total} applied, failed at "${b.failed?.subject??""}".`)}),b.baseCommit&&(0,V.jsx)("small",{children:b.baseCommit.present?e("\u57FA\u7EBF\u63D0\u4EA4\u5DF2\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is present: ")+b.baseCommit.sha.slice(0,12):e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is missing: ")+b.baseCommit.sha.slice(0,12)}),b.warnings.includes("dirty-worktree")&&(0,V.jsx)("small",{children:e("\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u4F5C\u6811\u6709\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u4F46\u68C0\u67E5\u4F7F\u7528\u4E34\u65F6\u7D22\u5F15\uFF0C\u4E0D\u53D7\u5F71\u54CD\u3002","Note: your work tree has uncommitted changes; the check uses a temporary index.")}),b.failed?.error&&(0,V.jsx)("pre",{className:"kp-dev-code",children:b.failed.error})]})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u4ED3\u5E93\u4FE1\u606F\uFF08\u53EA\u8BFB\uFF09","Repository info (read-only)")}),(0,V.jsx)("small",{children:e("\u67E5\u770B\u5F53\u524D\u5206\u652F\u3001HEAD\u3001\u5DE5\u4F5C\u6811\u72B6\u6001\u548C\u6700\u8FD1\u63D0\u4EA4","Inspect branch, HEAD, work tree state and recent commits")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:ae||!d.trim(),onClick:()=>{W()},children:ae?e("\u8BFB\u53D6\u4E2D\u2026","Reading\u2026"):e("\u8BFB\u53D6\u4FE1\u606F","Read info")})]}),H&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsxs)("p",{children:[e("\u5206\u652F\uFF1A","Branch: "),(0,V.jsx)("code",{children:H.branch})," \xB7 HEAD ",(0,V.jsx)("code",{children:H.head})," \xB7 ",H.dirty?e("\u5DE5\u4F5C\u6811\u6709\u6539\u52A8","Work tree has changes"):e("\u5DE5\u4F5C\u6811\u5E72\u51C0","Work tree is clean")]}),H.dirty&&H.status&&(0,V.jsx)("pre",{className:"kp-dev-code",children:H.status}),H.recent&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("small",{children:e("\u6700\u8FD1\u63D0\u4EA4","Recent commits")}),(0,V.jsx)("pre",{className:"kp-dev-code",children:H.recent})]}),H.baseCommit&&(H.baseCommit.present?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\uFF1A","Base commit: "),(0,V.jsx)("code",{children:H.baseCommit.sha.slice(0,12)})]}),H.baseCommit.summary&&(0,V.jsx)("pre",{className:"kp-dev-code",children:H.baseCommit.summary})]}):(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\uFF1A","Base commit is missing locally: "),(0,V.jsx)("code",{children:H.baseCommit.sha.slice(0,12)})]}))]})]})]}),(0,V.jsx)("div",{className:"kp-dev-export",children:(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5BFC\u51FA mbox","Export mbox")}),(0,V.jsx)("small",{children:e("\u79BB\u7EBF\u4FDD\u5B58\u8BA8\u8BBA\u4E32\u548C\u8865\u4E01\u7CFB\u5217\uFF0C\u53EF\u76F4\u63A5\u7528\u4E8E git am \u6216\u90AE\u4EF6\u5BA2\u6237\u7AEF","Save threads and series for git am or mail clients")})]}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!u,onClick:()=>{Ee("thread")},children:u==="thread"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8BA8\u8BBA\u4E32","Thread")}),r.length>1&&(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!u,onClick:()=>{Ee("series")},children:u==="series"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8865\u4E01\u7CFB\u5217","Series")})]})]})}),(0,V.jsxs)("div",{className:"kp-dev-head",children:[(0,V.jsx)("strong",{children:e("b4 \u547D\u4EE4","b4 commands")}),(0,V.jsx)("small",{children:r.length>1?e("\u4F7F\u7528\u7CFB\u5217 cover letter \u4F5C\u4E3A\u76EE\u6807","Using the series cover letter"):a?`v${a}`:""})]}),B.map(T=>(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:T.label}),(0,V.jsx)("small",{children:T.description})]}),(0,V.jsxs)("button",{type:"button",className:"kp-btn",disabled:T.text==="",onClick:()=>{ue(T.text)},children:[(0,V.jsx)(G,{name:"copy",size:13}),e("\u590D\u5236","Copy")]})]}),T.text?(0,V.jsx)("pre",{className:"kp-dev-code",children:T.text}):(0,V.jsx)("p",{className:"kp-muted",children:e("\u5F53\u524D\u90AE\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 Message-ID","No valid Message-ID")})]},T.key)),(0,V.jsx)("p",{className:"kp-muted",children:e("\u547D\u4EE4\u9700\u8981\u5728\u672C\u673A\u5DF2\u5B89\u88C5 b4 \u540E\u8FD0\u884C\uFF0C\u590D\u5236\u540E\u53EF\u5728\u7EC8\u7AEF\u4E2D\u6267\u884C\u3002","These commands require b4 on your machine. Copy and run them in a terminal.")})]})})}var D=require("react/jsx-runtime"),On=new Map;function Aa({id:t,filename:r,t:i,notify:a}){let[n,e]=(0,ge.useState)(),[l,o]=(0,ge.useState)("");(0,ge.useEffect)(()=>{let c=new AbortController;return pe("raw.get",{id:t},c.signal).then(d=>{c.signal.aborted||e(d)}).catch(d=>{c.signal.aborted||o(he(d,i))}),()=>c.abort()},[t]);async function u(c){a(await lt(c)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,D.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,D.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,D.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>u(t),children:[(0,D.jsx)(G,{name:"hash",size:14}),(0,D.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,D.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>u("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,D.jsx)(G,{name:"link",size:14}),(0,D.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,D.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!n?.available,onClick:()=>n&&u(n.raw),children:[(0,D.jsx)(G,{name:"copy",size:14}),(0,D.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,D.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),disabled:!n?.available,onClick:()=>n&&Qt(r,n.raw,"message/rfc822"),children:[(0,D.jsx)(G,{name:"download",size:14}),(0,D.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),n?.available?(0,D.jsx)("pre",{className:"kp-raw",children:n.raw}):(0,D.jsx)("p",{children:l||(n?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Ia({label:t}){return(0,D.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,D.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,D.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,D.jsx)("span",{className:"kp-sr-only",children:t})]})}function Br({compareFrom:t,openLetter:r,id:i,row:a,box:n,t:e,locale:l,select:o,selectPart:u,notify:c,active:d,onReady:f,aiOpen:g,closeAi:m,overlay:h,divider:y,parent:M,back:P}){let[N,$]=(0,ge.useState)(),[ae,K]=(0,ge.useState)(""),[H,I]=(0,ge.useState)(0),[L]=(0,ge.useState)(()=>$e("position/"+i,{})),[k,b]=(0,ge.useState)(t?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(L.tab||"")?L.tab:"letter"),[x,_]=(0,ge.useState)(L.file),[ee,F]=(0,ge.useState)(!1),U=(0,ge.useId)(),oe=(0,ge.useRef)(L.positions||{}),se=k==="files"?k+"/"+(x||""):k,B=n.diffMode,de=S=>{n.setDiffMode(S),Rt({diffMode:S})},[ue,Ee]=(0,ge.useState)(k==="thread"),[E,Q]=(0,ge.useState)(k==="files"),[R,W]=(0,ge.useState)(k==="letter"),[T,z]=(0,ge.useState)(!1),[Le,Oe]=(0,ge.useState)(""),[C,ie]=(0,ge.useState)(!1);(0,ge.useEffect)(()=>{g&&N?.mail&&ie(!0)},[g,N?.mail]),(0,ge.useEffect)(()=>{d&&f(N?.mail?i:void 0)},[d,f,i,N?.mail]);let le=(0,ge.useRef)(),Ve=(0,ge.useRef)(),[me,fe]=(0,ge.useState)(!1),Je=(0,ge.useRef)(null),J=(0,ge.useRef)(),ve=(0,ge.useRef)();function Ue(S){S instanceof HTMLDetailsElement&&(S.open=!0);let Y=S.parentElement;for(;Y;)Y instanceof HTMLDetailsElement&&(Y.open=!0),Y=Y.parentElement;S.tabIndex=-1,S.focus({preventScroll:!0}),S.scrollIntoView({block:"center"}),S.classList.remove("kp-citation-target"),S.offsetWidth,S.classList.add("kp-citation-target"),clearTimeout(J.current),J.current=setTimeout(()=>S.classList.remove("kp-citation-target"),1600)}function Ne(S,Y,ce=0){let Ge=Je.current,Te=null;if(S!==void 0?Te=Array.from(Ge?.querySelectorAll('[data-paragraph="'+(S-1)+'"]')??[]).find(We=>!We.closest("[hidden]"))??null:Y&&(Te=Array.from(Ge?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(We=>!We.closest("[hidden]")&&We.textContent?.includes(Y))??null),!Te&&(S!==void 0||Y)&&ce<12){ve.current!==void 0&&cancelAnimationFrame(ve.current),ve.current=requestAnimationFrame(()=>Ne(S,Y,ce+1));return}Te&&Ue(Te)}(0,ge.useEffect)(()=>{let S=new AbortController;return K(""),at({id:i,fetch:!0},S.signal).then(Y=>{S.signal.aborted||($(Y),K(Y.error||""))}).catch(Y=>{S.signal.aborted||K(he(Y,e))}),()=>S.abort()},[i,H]),(0,ge.useEffect)(()=>()=>le.current?.abort(),[]),(0,ge.useEffect)(()=>()=>{ve.current!==void 0&&cancelAnimationFrame(ve.current),clearTimeout(J.current)},[]),(0,ge.useEffect)(()=>{if(!d||!N?.mail)return;let S=i.toLowerCase(),Y=On.get(S);Y&&(On.delete(S),b("letter"),Ne(Y.line,Y.quote))},[d,N?.mail,i]),(0,ge.useEffect)(()=>{let S=N?.summary;if(!S)return;let Y=S.patchTotal??0;if(Y<=1&&!S.isCover||Y<=1)return;let ce=N?.seriesParts??[],Ge=new Set(ce.map(Se=>Se.patchIndex));if(Array.from({length:Y},(Se,Ke)=>Ke+1).every(Se=>Ge.has(Se))||Ve.current===S.id)return;Ve.current=S.id;let We=new AbortController;return fe(!0),pe("thread.load",{id:S.id,fetchRemote:!0},We.signal).then(async()=>{if(We.signal.aborted)return;let Se=await at({id:S.id,fetch:!1},We.signal);We.signal.aborted||$(Ke=>Ke&&{...Ke,seriesParts:Se.seriesParts??Ke.seriesParts,thread:Se.thread??Ke.thread})}).catch(()=>{}).finally(()=>{We.signal.aborted||fe(!1)}),()=>We.abort()},[N?.summary?.id,N?.seriesParts]),(0,ge.useLayoutEffect)(()=>{if(!N)return;k==="thread"&&Ee(!0),k==="files"&&Q(!0),k==="letter"&&W(!0);let S=Je.current;S&&(S.scrollTop=oe.current[se]||0),Me("position/"+i,{tab:k,file:x,positions:oe.current})},[k,se,N,x,i,ue,E,R]);let ke=N?.summary,be=N?.mail,Be=n.settings.aiLanguage==="auto"?l:n.settings.aiLanguage,xt=ke?.baseSubject||(a.id===i?a.title:""),_e=!!n.flags.favorite[i.toLowerCase()],ot=!!n.flags.read?.[i.toLowerCase()],Mt=n.flags.watch?.[i.toLowerCase()]!==void 0,Qe=N?.thread,Xe=be?.patch.files||[],Dt=N?.revisions?.items||[],pt=N?.seriesParts||[],Ot={letter:"envelope",raw:"document",thread:"chat",files:"diff",versions:"versions"},st=[["letter",e("\u6B63\u6587","Letter")]];st.push(["thread",e("\u8BA8\u8BBA","Discussion"),Math.max(0,(Qe?.count??1)-1)]),(Xe.length||!N)&&st.push(["files",e("\u4EE3\u7801\u5DEE\u5F02","Diff"),Xe.length]),(Dt.length>1||(ke?.patchVersion??a.version??0)>1)&&st.push(["versions",e("\u7248\u672C","Versions"),Dt.length]),st.push(["raw",e("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let ze={action:"plain",scope:"mail",label:e("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:e("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+xt,citationHint:be&&be.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+At(be).slice(0,8).map((S,Y)=>"P"+(Y+1)+"="+S.text.slice(0,75)).join(" | "):void 0},gt={action:"explain",scope:"series",label:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length,source:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length},et={action:"thread-summary",scope:"thread",label:e("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:e("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Qe?.count??0)},ut={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:x||Xe[0]?.path,label:e("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:x||Xe[0]?.path||""},tt={mail:ze,...be?.isPatch?{patch:ze}:{discuss:ze},...pt.length>1?{series:gt}:{},...(Qe?.count??0)>1?{thread:et}:{},...k==="files"&&ut.filePath?{file:ut}:{}},nt=(n.settings.followUpPrompts??dn(e)).flatMap(S=>{if(!S.visible)return[];let Y=tt[S.scope];return Y?[{...Y,label:S.text}]:[]}),Jt=k==="files"?ut:k==="thread"?et:ze,Vt=[...Qe?.flat.map(S=>S.summary)??[],...pt],yt=Array.from(new Map([...ke?[ke]:[],...Vt].map(S=>[S.id,{id:S.id,title:S.baseSubject||S.subject,author:S.fromName}])).values()),[mt,zt]=(0,ge.useState)(),[Xt,kt]=(0,ge.useState)(""),[bt,jt]=(0,ge.useState)(!1);function Ft(S){kt(S.location.path),zt(S)}function en(){let S=mt?.origin;zt(void 0),requestAnimationFrame(()=>S?.focus({preventScroll:!0}))}let[tn,nn]=(0,ge.useState)();function Ht(S,Y,ce,Ge){if(Y&&Xe.some(Te=>Te.path===Y))X(Y),ce&&nn({path:Y,line:ce,sequence:Date.now()});else if(S===i)b("letter"),Ne(ce,Ge);else{let Te=yt.find(ft=>ft.id===S)||Qe?.flat.find(ft=>ft.id===S)?.summary;Te&&((ce!==void 0||Ge!==void 0)&&On.set(S.toLowerCase(),{line:ce,quote:Ge}),o(S,"title"in Te?Te.title:Te.baseSubject))}h&&m()}let Ut={...ze,action:"custom",label:e("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",ze.citationHint].filter(Boolean).join(`
`)};function X(S){_(S),b("files")}async function s(){if(le.current)return;let S=new AbortController;le.current=S,z(!0),Oe("");try{let Y=await pe("thread.load",{id:i,fetchRemote:!0},S.signal);if(S.signal.aborted)return;if(Y.error&&Oe(Y.error),Y.thread&&$(ce=>ce&&{...ce,thread:Y.thread}),Y.thread&&!Y.error){let ce=await at({id:i,fetch:!1},S.signal);S.signal.aborted||$({...ce,thread:Y.thread})}}catch(Y){S.signal.aborted||Oe(he(Y,e))}finally{le.current=void 0,S.signal.aborted||z(!1)}}let w=be?.fromName||ke?.fromName||(i===a.id?a.author:""),j=be?.fromEmail||ke?.fromEmail||(i===a.id?a.authorEmail:""),A=w&&j&&w!==j?`${w} <${j}>`:j||w,re=be?.mime?.to??be?.to??ke?.to??[],Ce=be?.mime?.cc??[],xe=be?.rawHeaders?.find(([S])=>S.toLowerCase()==="date")?.[1]||Tt(ke?.date||(i===a.id?a.date:0),l);return(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)("div",{hidden:!!mt,className:"kp-primary-column","data-covered":h&&g,ref:S=>{S&&(S.inert=h&&g)},children:[M&&(0,D.jsxs)("button",{className:"kp-return",onClick:P,children:[(0,D.jsx)(G,{name:"back",size:14}),e("\u8FD4\u56DE ","Back to "),M]}),(0,D.jsxs)("header",{className:"kp-letterhead",children:[(0,D.jsx)("h2",{children:(0,D.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":ee,"aria-controls":U,onClick:()=>F(!ee),children:[(0,D.jsx)("span",{children:xt||e("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,D.jsx)(G,{name:"right",size:15})]})}),(0,D.jsxs)("div",{className:"kp-byline",children:[(0,D.jsx)("span",{className:"kp-sender",title:ke?.fromEmail,children:w}),(0,D.jsx)("span",{children:"\xB7"}),(0,D.jsx)("span",{className:"kp-origin",children:ke?.list||a.list}),(0,D.jsx)("time",{children:Tt(ke?.date||a.date,l)}),(0,D.jsxs)("span",{className:"kp-type",children:[(0,D.jsx)(fn,{type:ke?.type||a.type,version:ke?.patchVersion,t:e}),ke?.patchTotal?" \xB7 "+(ke.isCover?e("\u7CFB\u5217\u8BF4\u660E \xB7 "+ke.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ke.patchTotal+" patches"):e("\u7B2C "+ke.patchIndex+" \u4E2A\uFF0C\u5171 "+ke.patchTotal+" \u4E2A","Patch "+ke.patchIndex+" of "+ke.patchTotal)):""]}),(0,D.jsx)("span",{className:"kp-flex"}),(0,D.jsx)(Re,{icon:"star",label:_e?e("\u53D6\u6D88\u6536\u85CF","Unstar"):e("\u6536\u85CF\u90AE\u4EF6","Star message"),active:_e,onClick:()=>{n.favorite(i,!_e)}}),(0,D.jsx)(Re,{icon:"check",label:ot?e("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):e("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ot,onClick:()=>{n.markRead(i,!ot)}}),(0,D.jsx)(Re,{icon:"bell",label:Mt?e("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):e("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:Mt,onClick:()=>{n.watch(i,!Mt)}}),(0,D.jsx)(Re,{icon:"hash",label:e("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let S=await lt(i);c(S?e("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,D.jsx)(Re,{icon:"link",label:e("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let S=await lt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");c(S?e("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,D.jsx)(Re,{icon:"raw",label:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),onClick:()=>jt(!0)}),(0,D.jsx)("a",{className:"kp-tool","aria-label":e("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":e("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,D.jsx)(G,{name:"external"})})]}),(0,D.jsx)("div",{id:U,children:(0,D.jsx)(Nt,{open:ee,children:(0,D.jsxs)("dl",{className:"kp-address-details",children:[A&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u53D1\u4EF6\u4EBA","From")}),(0,D.jsx)("dd",{children:A})]}),re.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u6536\u4EF6\u4EBA","To")}),(0,D.jsx)("dd",{children:re.join(", ")})]}),Ce.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("dt",{children:e("\u6284\u9001","Cc")}),(0,D.jsx)("dd",{children:Ce.join(", ")})]}),(0,D.jsx)("dt",{children:e("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,D.jsx)("dd",{children:xe})]})})})]}),(0,D.jsxs)("nav",{className:"kp-tabs","aria-label":e("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[st.map(([S,Y,ce])=>(0,D.jsxs)("button",{disabled:!N&&S!=="letter",className:"kp-view-button","aria-label":ce?Y+" ("+ce+")":Y,"aria-pressed":k===S,onClick:()=>b(S),children:[(0,D.jsx)(G,{name:Ot[S],size:14}),(0,D.jsx)("span",{children:Y}),!!ce&&(0,D.jsx)("small",{children:ce})]},S)),(0,D.jsx)("span",{className:"kp-flex"})]}),(0,D.jsx)("div",{className:"kp-reading-layout",children:(0,D.jsxs)("div",{className:"kp-letter-scroll",ref:Je,onScroll:S=>{!N||!S.currentTarget.clientHeight||(oe.current[se]=S.currentTarget.scrollTop,Me("position/"+i,{tab:k,file:x,positions:oe.current}))},children:[ae&&(0,D.jsxs)("div",{className:"kp-notice",role:"alert",children:[ae," ",(0,D.jsx)("button",{onClick:()=>I(S=>S+1),children:e("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(R||k==="letter")&&(0,D.jsx)("div",{className:"kp-document",hidden:k!=="letter",children:be?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(Ir,{inspect:Ft,mail:be,images:n.settings.loadRemoteImages,language:Be,visible:d&&k==="letter",autoTranslate:n.settings.autoTranslate&&n.settings.autoTranslateLetter&&d&&k==="letter",budget:n.settings.aiContextBudget,t:e,notify:c},i+Be),(0,D.jsx)(yr,{mail:be,parts:pt,seriesBusy:me,seriesTotal:ke?.patchTotal,select:u,showFile:X,t:e})]}):ae?(0,D.jsx)("p",{className:"kp-muted",children:ke?.excerpt}):(0,D.jsx)(Ia,{label:e("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(k==="thread"||ue)&&(0,D.jsx)("div",{hidden:k!=="thread",children:(0,D.jsx)(zr,{inspect:Ft,visible:d&&k==="thread",autoTranslate:n.settings.autoTranslate&&n.settings.autoTranslateThread&&d&&k==="thread",language:Be,budget:n.settings.aiContextBudget,thread:Qe,id:i,locale:l,t:e,busy:T,error:Le,load:s,open:S=>{if(S===i){b("letter");return}let Y=Qe?.flat.find(ce=>ce.id===S)?.summary;o(S,Y?.baseSubject||Y?.subject,Y?on({kind:"mail",summary:Y,favorite:!!n.flags.favorite[S.toLowerCase()],replyCount:0,isReply:!!Y.inReplyTo}):void 0)}},i+Be)}),(k==="files"||E)&&be&&(0,D.jsx)("div",{className:"kp-diff-view",hidden:k!=="files",children:(0,D.jsx)(qn,{mail:be,t:e,notify:c,path:x,selectPath:_,lineJump:tn,mode:B,setMode:de})}),k==="versions"&&be&&(0,D.jsx)(Tr,{mail:be,items:Dt,compareFrom:t,t:e,select:(S,Y,ce)=>o(S,Y,ce?{key:ce.id,id:ce.id,list:ke?.list||a.list,title:ce.subject,author:ce.author,date:ce.date,type:"patch",...ce.version===void 0?{}:{version:ce.version},...ce.total===void 0?{}:{parts:ce.total},memberIds:[ce.id],replies:0}:void 0),original:()=>{b("letter"),requestAnimationFrame(()=>Je.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))},onSearchVersions:async()=>{let S=await pe("versions.refresh",{id:i}),Y=await at({id:i,fetch:!1});return $(ce=>ce&&{...ce,revisions:Y.revisions??S.revisions??ce.revisions,seriesParts:Y.seriesParts?.length||S.seriesParts.length?Y.seriesParts??S.seriesParts:ce.seriesParts}),S}}),k==="raw"&&(0,D.jsx)(Aa,{id:i,filename:qt(ke||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:e,notify:c})]})})]}),mt&&(0,D.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":h&&g,ref:S=>{S&&(S.inert=h&&g)},children:[(0,D.jsxs)("button",{className:"kp-return",onClick:en,children:[(0,D.jsx)(G,{name:"back",size:14})," ",e("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,D.jsx)("h3",{children:mt.mail.subject}),(0,D.jsx)("div",{className:"kp-diff-view",children:(0,D.jsx)(qn,{mail:mt.mail,path:Xt,selectPath:kt,mode:B,setMode:de,notify:c,t:e,lineJump:mt.location})})]}),y,(g||C)&&N?.mail&&(0,D.jsx)("aside",{hidden:!g,ref:S=>{S&&(S.inert=!g)},className:"kp-companion kp-analysis","aria-label":e("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,D.jsx)(Fr,{id:i,timeline:N&&(0,D.jsx)(kr,{data:N,lists:n.settings.watchedLists,language:Be,locale:l,budget:n.settings.aiContextBudget,t:e,open:o}),initial:Ut,choices:nt,current:Jt,evidence:yt,showSuggestions:n.settings.showFollowUpSuggestions!==!1,viewSource:Ht,language:Be,t:e,notify:c,close:n.settings.autoAiAnalysis?void 0:m},i+Be+n.settings.aiModel+n.settings.aiProvider)}),bt&&(0,D.jsx)(qr,{id:i,parts:pt,revisions:Dt,patchVersion:ke?.patchVersion,trailers:be?.patch?.trailers??{},t:e,notify:c,close:()=>jt(!1)})]})}var Wr=`.kp {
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
.kp[data-compact='true'] .kp-space,
.kp[data-compact='true'] .kp-boot {
  padding-top: 0;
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
  flex: none;
  gap: 4px;
  height: 26px;
  min-width: 26px;
  min-height: 26px;
  white-space: nowrap;
}
.kp-inbox-tools .kp-scopes .kp-scope-choice {
  padding: 0 6px;
}
.kp-inbox-tools .kp-scopes .kp-text {
  flex: none;
}
.kp-inbox-tools:has(+ .kp-pending-row) {
  border-bottom: 0;
}
.kp-pending-row {
  display: flex;
  align-items: center;
  padding: 1px 7px 4px;
  border-bottom: 1px solid var(--line);
  flex: none;
}
.kp-new-inline {
  white-space: nowrap;
}
.kp-scopes[data-density='selected'] .kp-scope-choice:not([aria-pressed='true']) {
  width: 26px;
  padding: 0;
  gap: 0;
}
.kp-scopes[data-density='selected'] .kp-scope-choice:not([aria-pressed='true']) .kp-scope-label {
  display: none;
}
.kp-scopes[data-density='icons'] .kp-view-label,
.kp-scopes[data-density='icons'] .kp-scope-label {
  display: none;
}
.kp-scopes[data-density='icons'] .kp-scope-choice {
  width: 26px;
  padding: 0;
  gap: 0;
}
.kp-scopes[data-density='icons'] .kp-text {
  width: 26px;
  padding: 0;
  justify-content: center;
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
  display: inline-flex;
  align-items: center;
  gap: 5px;
  line-height: 1.25;
  font-size: 12px;
  border-radius: 6px;
  padding: 4px 10px;
  color: var(--muted);
}
.kp-dialog-tabs button > svg {
  flex: none;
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
.kp-meta-row dd:has(.kp-meta-title) {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
  overflow: hidden;
}
.kp-meta-row dd code {
  flex: none;
}
.kp-meta-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--dsw-font-family, inherit);
  color: var(--muted);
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
`;var v=require("react/jsx-runtime");function Vn(t){let{t:r}=t.useLocale(),[i,a]=(0,ne.useState)(),[n,e]=(0,ne.useState)(""),[l,o]=(0,ne.useState)(0);return(0,ne.useEffect)(()=>{let u=new AbortController;return e(""),pe("bootstrap",{},u.signal).then(c=>{u.signal.aborted||a(c)}).catch(c=>{u.signal.aborted||e(he(c,r))}),()=>u.abort()},[l]),(0,v.jsxs)("div",{className:"kp","data-compact":t.compact?"true":void 0,children:[(0,v.jsx)("style",{children:Wr}),i?(0,v.jsx)($a,{boot:i,...t}):n?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(G,{name:"post",size:30}),(0,v.jsx)("p",{children:n}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>o(u=>u+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)(Ha,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Ha({label:t}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:t})]})}function $a({boot:t,useLocale:r}){let i=(0,ne.useRef)(s=>s),a=(0,ne.useCallback)(s=>he(s,i.current),[]),n=sr(t,a),{t:e,locale:l}=r(n.settings.locale);i.current=e;let[o,u]=(0,ne.useState)(()=>t.listCatalog??t.knownLists.map(s=>({name:s,description:""})));(0,ne.useEffect)(()=>{let s=new AbortController;return pe("catalog.get",{},s.signal).then(w=>{s.signal.aborted||!Array.isArray(w.entries)||w.entries.length===0||u(w.entries)}).catch(()=>{}),()=>s.abort()},[n.settings.http.baseUrl]);let[c,d]=(0,ne.useState)(),[f,g]=(0,ne.useState)("inbox"),[m,h]=(0,ne.useState)(!1),y=(0,ne.useRef)(null),[M,P]=(0,ne.useState)(),N=M===void 0?void 0:M<=730,[$,ae]=(0,ne.useState)(()=>{let s=$e("inbox-width",0);if(typeof s=="number"&&s>0)return s;let w=t.ui.inboxWidth;return typeof w=="number"&&w>0?w:void 0}),[K,H]=(0,ne.useState)(()=>{let s=$e("ai-width",0);if(typeof s=="number"&&s>0)return s;let w=t.ui.aiWidth;return typeof w=="number"&&w>0?w:void 0}),[I,L]=(0,ne.useState)(!1),[k,b]=(0,ne.useState)(),[x,_]=(0,ne.useState)(),ee=(0,ne.useRef)(null),F=(0,ne.useRef)(null),U=(0,ne.useCallback)(()=>{b(void 0),requestAnimationFrame(()=>ee.current?.focus({preventScroll:!0}))},[]);(0,ne.useEffect)(()=>{let s=y.current,w=()=>P(s.clientWidth);w();let j=new ResizeObserver(w);return j.observe(s),()=>j.disconnect()},[]),(0,ne.useEffect)(()=>{let s=w=>{let j=F.current;j?.open&&!j.contains(w.target)&&(j.open=!1)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[]);let[oe,se]=(0,ne.useState)(n.bookmark?.trail??[]),[B,de]=(0,ne.useState)(!1),[ue,Ee]=(0,ne.useState)(0),E=(0,ne.useRef)(),Q=(0,ne.useRef)([]),R=(0,ne.useRef)(new Map),W=(0,ne.useRef)(),T=(0,ne.useRef)(null),[z,Le]=(0,ne.useState)(!1),[Oe,C]=(0,ne.useState)(""),ie=(0,ne.useRef)(),le=(0,ne.useRef)(null),[Ve,me]=(0,ne.useState)(!1),fe=(0,ne.useRef)(null),Je=(0,ne.useRef)(null),J=(0,ne.useRef)(null),ve=[...new Set([...n.settings.watchedLists,...Object.keys(t.listCounts||{}),...n.scope?[n.scope]:[]])].filter(s=>!o.some(w=>w.name===s)),Ue=[...o.map(s=>s.name),...ve],Ne=n.selected,ke=Ne?[{id:Ne.id,title:Ne.title},...oe]:[],be=ke.at(-1)?.id,Be=oe.at(-1)?.seriesRow,xt=(0,ne.useMemo)(()=>{if(n.filter!=="unread")return n.rows;let s=be?.toLowerCase();return n.rows.filter(w=>{let j=w.memberIds??[w.id];return j.some(A=>!n.flags.read?.[A.toLowerCase()])?!0:s!==void 0&&(w.id.toLowerCase()===s||j.some(A=>A.toLowerCase()===s))})},[n.rows,n.filter,n.flags.read,be]),_e=(0,ne.useMemo)(()=>{let s=xt,w=be?.toLowerCase(),j=s.findIndex(xe=>xe.id.toLowerCase()===w);if(j!==-1)return{rows:s,current:j};let A=w!==void 0?s.findIndex(xe=>xe.memberIds?.some(S=>S.toLowerCase()===w)):-1,re=Be?A:-1,Ce=re>=0?re:Be&&A>=0?A:s.findIndex(xe=>xe.key===Ne?.key);if(Be&&Ce>=0){let xe=s.slice();return xe.splice(Ce+1,0,Be),{rows:xe,current:Ce+1,nested:Be}}return!Be&&A>=0?{rows:s,current:A}:{rows:s,current:Ce}},[xt,be,Ne?.key,Be]),ot=(0,ne.useRef)(!1),Mt=n.settings.autoAiAnalysis===!0,Qe=!!be&&(Mt||k===be)&&(!N||f==="mail"),Xe=tr(M??1e3,m,Qe,$,K);function Dt(s,w){ae(s),w&&(Me("inbox-width",s??0),Rt({inboxWidth:s??0}))}function pt(s,w){H(s),w&&(Me("ai-width",s??0),Rt({aiWidth:s??0}))}function Ot(s,w,j){let A=ke.findIndex(re=>re.id===s);A!==ke.length-1&&(b(void 0),j&&(ot.current=!0),A>=0?Q.current.length=A:Q.current.push(document.activeElement),se(re=>A>=0?re.slice(0,A):[...re,{id:s,title:w||s,seriesRow:j}]),de(!0))}function st(){b(void 0),se(w=>w.slice(0,-1));let s=Q.current.pop();requestAnimationFrame(()=>s?.focus({preventScroll:!0}))}(0,ne.useEffect)(()=>{Ne&&(B||n.bookmark?.row.id===Ne.id)&&Me("reading",{row:Ne,trail:oe})},[Ne,oe,B]),(0,ne.useEffect)(()=>{if(!B||!be)return;let s=be.toLowerCase(),j=(n.rows.find(re=>re.id.toLowerCase()===s||re.memberIds?.some(Ce=>Ce.toLowerCase()===s))??(n.selected&&(n.selected.id.toLowerCase()===s||n.selected.memberIds?.some(re=>re.toLowerCase()===s))?n.selected:void 0))?.memberIds??[be];n.settings.markReadOnOpen!==!1&&n.markRead(j);let A=j.filter(re=>n.flags.watch?.[re.toLowerCase()]!==void 0);A.length>0&&n.watch(A,!0)},[B,be,n.markRead,n.watch,n.settings.markReadOnOpen]);let ze=ln(n.draft),gt=(0,ne.useCallback)(s=>{clearTimeout(ie.current),C(s),ie.current=setTimeout(()=>C(""),3e3)},[]);(0,ne.useEffect)(()=>()=>clearTimeout(ie.current),[]);let et=(0,ne.useRef)(be);(0,ne.useLayoutEffect)(()=>{W.current=R.current.get(n.listKey)??0,Ee(0)},[n.listKey]),(0,ne.useLayoutEffect)(()=>{fe.current&&n.loadedKey===n.listKey&&n.rows.length&&W.current!==void 0&&(fe.current.scrollTop=W.current,W.current=void 0)},[n.rows,n.listKey,n.loadedKey]),(0,ne.useLayoutEffect)(()=>{let s=be!==et.current;if(et.current=be,!s&&!Be&&!ot.current||_e.current<0)return;Ee(_e.current);let w=fe.current,j=w?.querySelector('[data-index="'+_e.current+'"]');if(!w?.clientHeight||!j)return;let A=j.getBoundingClientRect(),re=w.getBoundingClientRect();A.top<re.top?w.scrollTop+=A.top-re.top:A.bottom>re.bottom&&(w.scrollTop+=A.bottom-re.bottom),ot.current=!!Be},[be,Be,_e.current,m,f,N]),ar(fe,n.listKey,s=>{n.draft.trim()!==n.query||n.loadedKey!==n.listKey||n.busy||n.searching||(s==="older"?n.more&&n.load(!0):n.showNew(!0).then(w=>{w&&gt(e("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function ut(s){if(s===_e.nested){g("mail");return}ot.current=!1,b(void 0),n.setSelected(s),de(!0);let w=s.matchId&&s.matchId!==s.id&&(n.filter==="favorite"||!!n.query);se(w?[{id:s.matchId,title:s.title}]:[]),Q.current=[],g("mail")}(0,ne.useEffect)(()=>{E.current===void 0||n.loadedKey!==n.listKey||n.busy||n.query!==E.current||(E.current=void 0,n.rows[0]&&ut(n.rows[0]))},[n.rows,n.listKey,n.query,n.loadedKey,n.busy]);function tt(s,w){ut(s),se(w.id===s.id?[]:[{...w,activityVisit:Date.now()}])}function je(s){let w=Math.max(0,Math.min(_e.rows.length-1,s));Ee(w),fe.current?.querySelector('[data-index="'+w+'"]')?.focus()}function nt(){let s=fe.current;if(!s)return;R.current.set(n.listKey,0),W.current=0;let w=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof s.scrollTo=="function"?s.scrollTo({top:0,behavior:w?"auto":"smooth"}):s.scrollTop=0,Ee(0)}let Jt=[{label:e("\u672A\u8BFB","Unread"),expr:"is:unread"},{label:e("\u8865\u4E01","Patches"),expr:"is:patch"},{label:e("\u6709\u6539\u52A8\u6587\u4EF6","With files"),expr:"has:files"},{label:e("\u6709\u56DE\u590D","Replies"),expr:"is:reply"},{label:e("\u5DF2\u6536\u85CF","Starred"),expr:"is:favorite"},{label:e("\u6700\u8FD1 7 \u5929","Last 7 days"),expr:"since:7d"},{label:e("\u81EA\u52A8\u6D4B\u8BD5","Bots / CI"),expr:"is:bot"},{label:e("\u7CFB\u5217\u8BF4\u660E","Cover letters"),expr:"is:cover"}],Vt=[{label:"author:",insert:"author:"},{label:"subject:",insert:"subject:"},{label:"body:",insert:"body:"},{label:"path:",insert:"path:"},{label:"list:",insert:"list:"},{label:"type:",insert:"type:"},{label:"since:",insert:"since:"},{label:"v<\u7248\u672C>",insert:"v2"},{label:"has:diff",insert:"has:diff"},{label:"is:unread",insert:"is:unread"}];function yt(s){let w=n.draft.trim(),j=w===""?s:`(${w}) AND ${s}`;me(!1),n.applyQuery(j)}function mt(s){let w=n.draft,j=w===""||/\s$/.test(w)?"":" ";n.setDraft(w+j+s),me(!0),requestAnimationFrame(()=>le.current?.focus())}function zt(s){me(!1),n.applyQuery(s)}function Xt(){n.applyQuery(""),n.setFilter("all"),n.setMode("topic")}let kt=()=>{n.sync()},bt=()=>{F.current&&(F.current.open=!1)},jt=[{keys:["/"],label:e("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:e("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:e("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:e("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ft,en]=(0,ne.useState)(()=>new Date);(0,ne.useEffect)(()=>{let s;function w(){clearTimeout(s);let j=new Date;en(j);let A=new Date(j);A.setHours(24,0,0,0),s=setTimeout(w,A.getTime()-j.getTime())}return w(),document.addEventListener("visibilitychange",w),()=>{clearTimeout(s),document.removeEventListener("visibilitychange",w)}},[]);let tn=(0,ne.useMemo)(()=>er(Ft,l),[Ft,l]),nn=_e.rows.some(s=>(s.memberIds??[s.id]).some(w=>!n.flags.read?.[w.toLowerCase()])),Ht=n.failedLists.length>0||n.syncError!=="",Ut=n.syncing?e("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):Ht?e("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):e("\u66F4\u591A\u64CD\u4F5C","More actions");(0,ne.useLayoutEffect)(()=>{let s=Je.current,w=J.current;if(!s||!w)return;let j=0,A=()=>{let xe=["full","selected","icons"];for(let S of xe)if(w.dataset.density=S,w.scrollWidth<=w.clientWidth+.5)return;w.dataset.density="icons"},re=()=>{cancelAnimationFrame(j),j=requestAnimationFrame(A)};A();let Ce=new ResizeObserver(re);return Ce.observe(s),Ce.observe(w),()=>{cancelAnimationFrame(j),Ce.disconnect()}});let X="";return(0,v.jsxs)("section",{ref:y,"aria-label":e("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(m?" kp-focused":""),"data-screen":f,"data-dragging":I,"data-ai-overlay":Xe.overlay,style:{"--kp-inbox-width":Xe.inbox+"px","--kp-ai-width":Xe.ai+"px"},onKeyDown:s=>{if(s.key==="Escape"&&F.current?.open){s.preventDefault(),bt();return}if(s.key==="Escape"&&Qe&&!Mt&&!c&&!s.defaultPrevented&&!s.nativeEvent.isComposing){s.preventDefault(),U();return}if(!(c||s.metaKey||s.ctrlKey||s.altKey||/INPUT|TEXTAREA|SELECT/.test(s.target.tagName))){if(s.key==="?"){s.preventDefault(),d("shortcuts");return}s.key==="/"&&(s.preventDefault(),h(!1),g("inbox"),requestAnimationFrame(()=>le.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(s.key)&&_e.rows.length&&fe.current?.contains(s.target)&&(s.preventDefault(),je(ue+(["j","ArrowDown"].includes(s.key)?1:-1)))}},children:[(0,v.jsx)(Jn,{}),(0,v.jsxs)("header",{className:"kp-bar",children:[N?f==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{g("inbox"),requestAnimationFrame(()=>je(ue))},children:[(0,v.jsx)(G,{name:"back",size:14}),e("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(Re,{icon:"panel",label:m?e("\u663E\u793A\u5217\u8868","Show list"):e("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>h(!m)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(G,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":e("\u9009\u62E9\u5F52\u6863","Select archive"),value:n.scope,onChange:s=>{n.setScope(s.target.value),g("inbox"),h(!1)},children:[(0,v.jsx)("option",{value:"",children:e("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("option",{value:"all",children:e("\u5168\u90E8\u5F52\u6863 (all)","All archives (all)")}),(0,v.jsx)("optgroup",{label:e("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:n.settings.watchedLists.map(s=>(0,v.jsx)("option",{value:s,children:s},s))}),(0,v.jsx)("optgroup",{label:e("\u5176\u4ED6\u5F52\u6863","Other archives"),children:Ue.filter(s=>s!=="all"&&!n.settings.watchedLists.includes(s)).map(s=>(0,v.jsx)("option",{value:s,children:s},s))})]}),(0,v.jsx)(G,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("div",{className:"kp-search-wrap",onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||me(!1)},children:[(0,v.jsxs)("label",{className:"kp-search",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(G,{name:"search"}),(0,v.jsx)("input",{ref:le,onFocus:()=>me(!0),onClick:()=>me(!0),onKeyDown:s=>{if(!s.nativeEvent.isComposing)if(s.key==="Escape")E.current=void 0,me(!1),n.applyQuery("");else if(s.key==="Enter"){s.preventDefault(),me(!1);let w=n.draft.trim();n.loadedKey===n.listKey&&w===n.query&&!n.busy?n.rows[0]&&ut(n.rows[0]):(E.current=w,n.applyQuery(w))}else s.key==="ArrowDown"&&(s.preventDefault(),je(0))},type:"search",value:n.draft,placeholder:e("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":e("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:s=>{E.current=void 0,n.setDraft(s.target.value),me(!0),g("inbox"),h(!1)}}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]}),Ve&&(0,v.jsxs)("div",{className:"kp-search-panel",role:"dialog","aria-label":e("\u9AD8\u7EA7\u641C\u7D22","Advanced search"),children:[(0,v.jsxs)("section",{children:[(0,v.jsx)("h4",{children:e("\u5FEB\u901F\u7B5B\u9009","Quick filters")}),(0,v.jsx)("div",{className:"kp-search-chips",children:Jt.map(s=>(0,v.jsxs)("button",{type:"button",onMouseDown:w=>w.preventDefault(),onClick:()=>yt(s.expr),children:[s.label," ",(0,v.jsx)("code",{children:s.expr})]},s.expr))})]}),(0,v.jsxs)("section",{children:[(0,v.jsx)("h4",{children:e("\u5B57\u6BB5\u4E0E\u8BED\u6CD5","Fields and syntax")}),(0,v.jsx)("div",{className:"kp-search-chips",children:Vt.map(s=>(0,v.jsx)("button",{type:"button",onMouseDown:w=>w.preventDefault(),onClick:()=>mt(s.insert),children:(0,v.jsx)("code",{children:s.label})},s.label))}),(0,v.jsx)("p",{className:"kp-muted",children:e('\u652F\u6301\u5F15\u53F7\u77ED\u8BED\u3001AND / OR / NOT \u548C\u62EC\u53F7\uFF0C\u4F8B\u5982 author:"li" AND is:patch\u3002','Phrases, AND / OR / NOT and parentheses are supported, e.g. author:"li" AND is:patch.')})]}),n.searchHistory.length>0&&(0,v.jsxs)("section",{children:[(0,v.jsx)("h4",{children:e("\u6700\u8FD1\u641C\u7D22","Recent searches")}),(0,v.jsx)("div",{className:"kp-search-chips",children:n.searchHistory.slice(0,6).map(s=>(0,v.jsx)("button",{type:"button",onMouseDown:w=>w.preventDefault(),onClick:()=>zt(s),children:s},s))})]})]})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(Re,{icon:"tune",label:e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>d("filter")}),(0,v.jsx)("span",{className:n.syncing?"kp-syncing":"",children:(0,v.jsx)(Re,{icon:"refresh",label:n.syncing?e("\u6B63\u5728\u540C\u6B65","Syncing"):n.lastSync?e("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+_n(n.lastSync,e):e("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:n.syncing,onClick:kt})}),(0,v.jsx)(Re,{icon:"gear",label:e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>d("settings")}),(0,v.jsx)(Re,{icon:"question",label:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>d("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:F,onBlur:s=>{s.currentTarget.contains(s.relatedTarget)||bt()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":Ut,"data-tooltip":Ut,children:[(0,v.jsx)(G,{name:"more"}),(n.syncing||Ht)&&(0,v.jsx)("span",{className:"kp-sync-badge","data-tone":n.syncing?"sync":"error","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{bt(),d("filter")},children:[(0,v.jsx)(G,{name:"tune",size:14}),e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:n.syncing,onClick:()=>{bt(),kt()},children:[(0,v.jsx)(G,{name:"refresh",size:14}),n.syncing?e("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):e("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{bt(),d("settings")},children:[(0,v.jsx)(G,{name:"gear",size:14}),e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{bt(),d("shortcuts")},children:[(0,v.jsx)(G,{name:"question",size:14}),e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:ee,className:"kp-ai-toggle","aria-expanded":Qe,"aria-label":e("AI \u89E3\u8BFB","AI reader"),disabled:!be||x!==be&&!(N&&f==="inbox"),onClick:()=>{if(Mt){g("mail");return}Qe?U():(g("mail"),b(be))},children:[(0,v.jsx)(G,{name:"sparkles",size:16}),(0,v.jsx)("span",{children:e("AI \u89E3\u8BFB","AI reader")})]})]}),n.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(Ye,{children:n.failedLists.length>0?e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+n.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+n.failedLists.join(", ")+"). Cached mail is still available."):e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:n.syncError})]}),n.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(n.syncing?" kp-syncing":""),disabled:n.syncing,onClick:()=>{n.sync(n.failedLists)},children:[(0,v.jsx)(G,{name:"refresh",size:13}),n.syncing?e("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):e("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:s=>{s&&(s.inert=!N&&m)},className:"kp-inbox","aria-label":e("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",ref:Je,children:[(0,v.jsxs)("nav",{className:"kp-scopes",ref:J,"aria-label":e("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",e("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",e("\u672A\u8BFB","Unread")],["favorite","star",e("\u6536\u85CF","Starred")],["watch","bell",e("\u5173\u6CE8","Watched")]].map(([s,w,j])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":n.filter===s,"aria-label":j,"data-tooltip":j,onClick:()=>n.setFilter(s),onDoubleClick:A=>{A.preventDefault(),nt()},children:[(0,v.jsx)(G,{name:w,size:14}),(0,v.jsx)("span",{className:"kp-scope-label",children:j})]},s)),n.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>n.setFilter("all"),children:e("\u8865\u4E01 \xD7","Patches \xD7")}),n.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:T,"aria-expanded":z,"aria-label":e("\u89C6\u56FE","Views"),"data-tooltip":e("\u89C6\u56FE","Views"),onClick:()=>Le(!z),children:[(0,v.jsx)("span",{className:"kp-scope-label kp-view-label",children:e("\u89C6\u56FE","Views")})," ",(0,v.jsx)(G,{name:"down",size:12})]})]}),(0,v.jsx)(Re,{icon:"check",label:e("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:n.busy||!nn,onClick:()=>{n.markAllRead()}}),(0,v.jsx)(Re,{icon:n.compact?"dense":"detailed",label:n.compact?e("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):e("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>n.setCompact(s=>!s)})]}),n.pending>0&&(0,v.jsx)("div",{className:"kp-pending-row",children:(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{n.showNew()},children:e("\u2191 "+n.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+n.pending+" new")})}),(0,v.jsx)(Nt,{open:z&&n.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:n.views.map(s=>(0,v.jsx)("button",{onClick:()=>{n.setMode(s.mode??"topic"),n.setScope(s.scope??""),n.setFilter(s.readFilter??"all"),n.applyQuery(s.query),Le(!1),T.current?.focus({preventScroll:!0})},children:s.name},s.id))})}),(ze.author||ze.type||ze.since||n.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(s=>ze[s]).map(s=>(0,v.jsxs)("button",{title:e("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>n.applyQuery(bn({...ze,[s]:""})),children:[ze[s]," \xD7"]},s)),n.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>n.setMode("topic"),children:[n.mode==="patch"?e("\u4EC5\u8865\u4E01","Patches"):e("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),n.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:n.remoteLists.join(", "),children:Object.keys(n.remoteState).length?e("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(n.remoteState).filter(([,s])=>!s.error).map(([s])=>s).join(", "):e("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),n.searching?(0,v.jsxs)("span",{className:"kp-search-actions",children:[(0,v.jsx)("small",{role:"status",children:n.searchingList?e("\u641C\u7D22\u4E2D \xB7 "+n.searchingList,"Searching \xB7 "+n.searchingList):e("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,v.jsx)("button",{type:"button",onClick:n.cancelSearch,children:e("\u53D6\u6D88","Cancel")})]}):(0,v.jsx)("button",{disabled:n.remoteDone,onClick:()=>n.searchArchive(),children:n.remoteDone?e("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):n.scope?e("\u641C\u7D22 ","Search ")+n.scope:e("\u641C\u7D22 "+n.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+n.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(n.compact?" kp-compact":""),ref:fe,onScroll:s=>{W.current===void 0&&R.current.set(n.listKey,s.currentTarget.scrollTop)},children:[n.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[n.error," ",(0,v.jsx)("button",{onClick:n.retry,children:e("\u91CD\u8BD5","Retry")})]}),_e.rows.map((s,w)=>{let j=s.memberIds??[s.id],A=j.some(We=>n.flags.favorite[We.toLowerCase()]),re=j.some(We=>!n.flags.read?.[We.toLowerCase()]),Ce=j.some(We=>{let Se=n.flags.watch?.[We.toLowerCase()];return Se!==void 0&&s.date>Se}),xe=tn(s.date),S=xe.heading,Y=s===_e.nested,ce=!Y&&X!==S;Y||(X=S);let Ge=s.activity?.revision,Te=s.activity?.reply,ft=(0,v.jsx)(fn,{type:s.type,t:e,version:s.version});return(0,v.jsxs)("div",{children:[ce&&(0,v.jsxs)("div",{className:"kp-day",children:[S," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":w,tabIndex:w===Math.min(ue,_e.rows.length-1)?0:-1,onFocus:()=>Ee(w),className:"kp-mail-row","data-kind":s.type,"data-series-child":Y||void 0,"data-unread":re||void 0,"aria-current":_e.current===w,onClick:()=>ut(s),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[re&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!n.compact&&ft,(0,v.jsx)("strong",{title:s.title,children:s.title})]}),!n.compact&&s.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[s.previewSource==="reply"&&e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),s.previewSource==="part"&&e("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),s.preview]}),!n.compact&&s.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:s.fileCountLabel&&s.fileCountLabel!=="1"?e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 "+s.fileCountLabel+" \u4E2A\u6587\u4EF6","Cached changes \xB7 "+s.fileCountLabel+" files"):e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+s.filePath,children:[(0,v.jsx)(G,{name:"files",size:12}),s.fileCountLabel&&s.fileCountLabel!=="1"?(0,v.jsx)("span",{children:e(s.fileCountLabel+" \u4E2A\u6587\u4EF6",s.fileCountLabel+" files")}):(0,v.jsx)("code",{children:s.filePath.split("/").pop()}),s.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",s.additions]}),s.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",s.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!n.compact&&(s.parts??0)>1&&(0,v.jsx)("span",{children:e(s.parts+" \u4E2A\u8865\u4E01",s.parts+" patches")}),!n.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:s.list}),n.compact&&ft,(0,v.jsxs)("span",{className:"kp-row-author",children:[s.lastAuthor?(n.compact?"":s.author+" \xB7 ")+e("\u56DE\u590D ","Reply \xB7 ")+s.lastAuthor:s.author,!n.compact&&!s.preview&&!s.filePath&&!s.lastAuthor&&s.authorEmail&&s.authorEmail!==s.author&&" <"+s.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),Ce&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("span",{className:"kp-watch-new",title:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,v.jsx)("span",{className:"kp-sr-only",children:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),A&&(0,v.jsx)(G,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:xe.iso,title:xe.full,children:xe.label}),s.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(G,{name:"reply",size:12}),s.replies]})]})]}),n.filter==="favorite"&&(Ge||Te)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[Ge&&(0,v.jsxs)("button",{onClick:()=>tt(s,Ge),children:[(0,v.jsx)(G,{name:"versions",size:12}),e("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Ge.version]}),Te&&(0,v.jsxs)("button",{title:Te.excerpt||Te.title,onClick:()=>tt(s,Te),children:[(0,v.jsx)(G,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+Te.author,Te.excerpt&&" \xB7 "+Te.excerpt]})]})]})]},s.key)}),!_e.rows.length&&(n.busy||n.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(s,w)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},w)),(0,v.jsx)("span",{className:"kp-sr-only",children:e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[n.query?e("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):n.filter==="unread"?e("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):n.filter==="watch"?e("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):n.filter==="favorite"?e("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):n.syncError?e("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):e("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!n.busy&&(n.query||n.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:Xt,children:e("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!n.busy&&!n.query&&n.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:kt,children:e("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),n.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:n.busy,onClick:()=>n.load(!0),children:n.busy?e("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):e("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!N&&!m&&(0,v.jsx)(Tn,{label:e("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:220,max:Xe.inboxMax,size:Xe.inbox,resize:Dt,dragging:L,collapse:()=>h(!0)}),(0,v.jsx)("main",{className:"kp-reader","aria-label":e("\u9605\u8BFB\u5668","Reader"),children:Ne&&N!==void 0&&(B||!N||f==="mail")?ke.map((s,w)=>(0,v.jsx)("div",{className:"kp-route",hidden:w!==ke.length-1,children:(0,v.jsx)(Br,{id:s.id,compareFrom:s.compareFrom,openLetter:!!s.activityVisit&&!s.compareFrom,active:w===ke.length-1,onReady:_,aiOpen:Qe&&w===ke.length-1,closeAi:U,overlay:Xe.overlay,parent:w>0?ke[w-1]?.title:void 0,back:st,divider:Qe&&!Xe.overlay&&w===ke.length-1?(0,v.jsx)(Tn,{reverse:!0,label:e("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Xe.ai,min:240,max:Xe.aiMax,resize:pt,dragging:L,collapse:U}):null,row:Ne,box:n,t:e,locale:l,notify:gt,select:Ot,selectPart:j=>Ot(j.id,j.baseSubject,on({kind:"mail",summary:j,favorite:!1,replyCount:0,isReply:!!j.inReplyTo}))})},JSON.stringify([s.id,s.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(G,{name:"envelope",size:36}),(0,v.jsx)("p",{children:n.busy?e("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):e("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),c==="settings"&&(0,v.jsx)(pr,{boot:t,knownLists:Ue,box:n,t:e,close:()=>d(void 0)}),c==="filter"&&(0,v.jsx)(ur,{boot:t,box:n,t:e,close:()=>d(void 0)}),c==="shortcuts"&&(0,v.jsx)($t,{title:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:e("\u5173\u95ED","Close"),close:()=>d(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:jt.map(s=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:s.keys.map(w=>(0,v.jsx)("kbd",{children:w},w))}),(0,v.jsx)("dd",{children:s.label})]},s.keys.join("+")+s.label))})}),Oe&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:Oe})]})}function Or(){return{inject:["slots","locale","sidebarRightTabs"],apply(t){let r=Un(t),i=()=>(0,Wt.createElement)(Vn,{useLocale:r.useLocale}),a=()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens",n=({size:y=19}={})=>(0,Wt.createElement)(G,{name:"post",size:y,viewBox:"2.8 2.8 18.4 18.4"}),e=({size:y=19}={})=>(0,Wt.createElement)(G,{name:"post",size:y,viewBox:"-0.2667 -0.2667 24.5333 24.5333"});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},i));let l=y=>{typeof y=="function"&&y()},o,u=!1,c=()=>{let y=Dn().left;y&&!u?(u=!0,o=t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:a},n))):!y&&u&&(u=!1,l(o),o=void 0)},d="dsh-lore-lens/sidebar",f,g=!1,m=()=>{let y=Dn().right;y&&!g?(g=!0,f=t.sidebarRightTabs.register({id:d,kind:"lore-lens",priority:"extension",title:a,guide:[{id:"lore-lens.mail",order:41,title:a,description:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u6D4F\u89C8\u4E0A\u6E38\u90AE\u4EF6\u3001\u8865\u4E01\u7CFB\u5217\u4E0E AI \u89E3\u8BFB":"Read upstream mail, patch series and AI analysis",icon:e}]})):!y&&g&&(g=!1,l(f),f=void 0)};t.slots.inject("sidebar.right.pane.tab",()=>t.slots.register({name:"sidebar.right.pane.tab",key:d},()=>(0,Wt.createElement)(Vn,{useLocale:r.useLocale,compact:!0}))),t.slots.inject("sidebar.right.pane.tab.title",()=>t.slots.register({name:"sidebar.right.pane.tab.title",key:d},()=>(0,Wt.createElement)("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},e({size:16}),(0,Wt.createElement)("span",null,a())))),c(),m(),dr();let h=cr(()=>{c(),m()});t.effect(()=>()=>{h(),l(o),l(f)})}}}var qa=Or();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
