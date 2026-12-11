/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var Nn=Object.defineProperty;var Ur=Object.getOwnPropertyDescriptor;var _r=Object.getOwnPropertyNames;var Kr=Object.prototype.hasOwnProperty;var Qr=(t,r)=>{for(var a in r)Nn(t,a,{get:r[a],enumerable:!0})},Gr=(t,r,a,i)=>{if(r&&typeof r=="object"||typeof r=="function")for(let n of _r(r))!Kr.call(t,n)&&n!==a&&Nn(t,n,{get:()=>r[n],enumerable:!(i=Ur(r,n))||i.enumerable});return t};var Yr=t=>Gr(Nn({},"__esModule",{value:!0}),t);var Wi={};Qr(Wi,{plugin:()=>$i});module.exports=Yr(Wi);var Ot=require("react");var Ut=require("react");function Un(t){let r=e=>t.locale.subscribe(e),a=()=>t.locale.getSnapshot();function i(e="auto"){let c=(0,Ut.useSyncExternalStore)(r,a,a),s=typeof c?.active=="string"?c.active:"en",l=String(e==="auto"?s:e).toLowerCase().startsWith("zh");return(0,Ut.useCallback)((d,h)=>l?d:h,[l])}function n(e="auto"){let c=(0,Ut.useSyncExternalStore)(r,a,a),s=typeof c?.active=="string"?c.active:"en",l=String(e==="auto"?s:e).toLowerCase().startsWith("zh");return{t:(0,Ut.useCallback)((h,u)=>l?h:u,[l]),locale:l?"zh":"en"}}return{useT:i,useLocale:n,localeSnapshot:a}}function _n(t,r,a=Date.now()){if(!t||!Number.isFinite(t))return"\u2014";let i=a-t;if(i<0)return r("\u521A\u521A","just now");let n=Math.floor(i/6e4);if(n<1)return r("\u521A\u521A","just now");if(n<60)return r(`${n} \u5206\u949F\u524D`,`${n}m ago`);let e=Math.floor(n/60);if(e<24)return r(`${e} \u5C0F\u65F6\u524D`,`${e}h ago`);let c=Math.floor(e/24);return c===1?r("\u6628\u5929","yesterday"):c<30?r(`${c} \u5929\u524D`,`${c}d ago`):Zr(t)}function Zr(t){if(!t||!Number.isFinite(t))return"\u2014";let r=new Date(t),a=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${a(r.getMonth()+1)}-${a(r.getDate())}`}function Mt(t,r="zh"){if(!t||!Number.isFinite(t))return"\u2014";let a=new Date(t);try{return a.toLocaleString(r==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return a.toISOString()}}function rn(t){return!Number.isFinite(t)||t<0?"0 B":t<1024?`${t} B`:t<1024*1024?`${(t/1024).toFixed(1)} KiB`:`${(t/(1024*1024)).toFixed(1)} MiB`}var ae=require("react");var Jr=/^([A-Za-z][A-Za-z0-9-]{1,40}):\s+(.+)$/,Xr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","base-commit","prerequisite-patch-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),ei={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id","base-commit":"Base-commit","prerequisite-patch-id":"Prerequisite-patch-id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Kn(t){let r=t.toLowerCase(),a=r.split("/").pop()??r;return/\.(c|h)$/.test(a)?"c":/\.(cc|cpp|hpp|cxx)$/.test(a)?"cpp":/\.(rs)$/.test(a)?"rust":/\.(py)$/.test(a)?"python":/\.(sh)$/.test(a)?"sh":a==="kconfig"||/\.(mk)$/.test(a)||a==="makefile"?"make":/\.(yaml|yml)$/.test(a)?"yaml":/\.(json)$/.test(a)?"json":/\.(ts|tsx|js|jsx)$/.test(a)?"javascript":(/\.(md|rst|txt)$/.test(a),"text")}function Qn(t){let r=t.trim();return r.startsWith('"')&&r.endsWith('"')&&(r=r.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),r==="/dev/null"?r:r.startsWith("a/")||r.startsWith("b/")?r.slice(2):r}function ti(t){let r=t.replace(/\r\n/g,`
`).split(`
`),a=-1;for(let c=0;c<r.length;c+=1){if(/^diff --git /.test(r[c])){a=c;break}if(/^--- /.test(r[c])&&c+2<r.length&&/^\+\+\+ /.test(r[c+1])&&/^@@ /.test(r[c+2])){a=c;break}}if(a<0){let c=r.findIndex(s=>/^@@ -\d/.test(s));if(c>=0){let s=c;for(;s>0&&(/^--- /.test(r[s-1])||/^\+\+\+ /.test(r[s-1]));)s-=1;a=s}}if(a<0)return{diffText:"",commitMessage:t.trim()};let i=r.slice(0,a).join(`
`),n=r.slice(a).join(`
`),e=[];for(let c of i.split(`
`)){if(/^---\s*$/.test(c))break;e.push(c)}return{diffText:n,commitMessage:e.join(`
`).trim()}}function ni(t){let r={},i=(t.split(/^diff --git /m)[0]??t).split(`
`);for(let n of i){let e=Jr.exec(n.trim());if(e===null)continue;let c=e[1];if(!Xr.has(c.toLowerCase()))continue;let s=ei[c.toLowerCase()]??c;r[s]===void 0&&(r[s]=[]),r[s].includes(e[2].trim())||r[s].push(e[2].trim())}return r}function ri(t){let r='^diff --git "a/(.+)" "b/(.+)"$',a=new RegExp(r).exec(t);if(a!==null)return{oldPath:a[1],newPath:a[2]};let i=/^diff --git a\/(.+) b\/(.+)$/.exec(t);if(i!==null){let n=i[1],e=i[2];if(n===e)return{oldPath:n,newPath:e};let s=t.slice(11).split(" b/");return s.length>=2?(n=s[0].replace(/^a\//,""),e=s.slice(1).join(" b/"),{oldPath:n,newPath:e}):{oldPath:n,newPath:e}}}function Gn(t){let r=(t??"").replace(/\r\n/g,`
`),{diffText:a,commitMessage:i}=ti(r),n=ni(r);if(!(a.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:i,trailers:n,patchIds:[],diffText:""};let c=15e5,s=a.length>c,l=(s?a.slice(0,c):a).split(`
`),d=[],h,u,k=0,g=0,x=!1,N=!1,I=()=>{h!==void 0&&d.push(h),h=void 0,u=void 0},S=(z,v)=>{I();let m=v==="/dev/null"?z:v,M={oldPath:z,newPath:v,path:m,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Kn(m)};return h=M,x=!1,N=!1,M};for(let z=0;z<l.length;z+=1){let v=l[z];if(v.startsWith("diff --git ")){let L=ri(v),J=L?.oldPath??"unknown",Q=L?.newPath??"unknown";S(J,Q).headerLines.push(v);continue}if(v.startsWith("--- ")&&z+1<l.length&&l[z+1].startsWith("+++ ")){let L=Qn(v.slice(4).split("	")[0]),J=Qn(l[z+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!N?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&L==="/dev/null"?h.oldPath:L,h.newPath=J,h.path=J==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:L:J,h.language=Kn(h.path)):S(L,J),N=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(v),h.headerLines.push(l[z+1])),z+=1;continue}if(h===void 0)if(/^@@ -\d/.test(v))S("unknown","unknown");else continue;let m=h;if(m===void 0)continue;if(v.startsWith("new file mode")){m.status="added",m.headerLines.push(v);continue}if(v.startsWith("deleted file mode")){m.status="removed",m.headerLines.push(v);continue}if(v.startsWith("rename from ")){m.status="renamed",m.oldPath=v.slice(12).trim(),m.headerLines.push(v);continue}if(v.startsWith("rename to ")){m.status="renamed",m.newPath=v.slice(10).trim(),m.path=m.newPath,m.headerLines.push(v);continue}if(v.startsWith("copy from ")){m.status="copied",m.oldPath=v.slice(10).trim(),m.headerLines.push(v);continue}if(v.startsWith("copy to ")){m.status="copied",m.newPath=v.slice(8).trim(),m.path=m.newPath,m.headerLines.push(v);continue}if(v.startsWith("GIT binary patch")||v.startsWith("Binary files ")&&v.endsWith(" differ")){m.isBinary=!0,m.status="binary",m.headerLines.push(v),x=!0;continue}if(x){m.headerLines.length<40&&m.headerLines.push(v);continue}if(v.startsWith("index ")||v.startsWith("similarity index ")||v.startsWith("dissimilarity index ")||v.startsWith("old mode ")||v.startsWith("new mode ")){m.headerLines.push(v);continue}let M=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(v);if(M!==null){u={oldStart:Number(M[1]),oldLines:M[2]===void 0?1:Number(M[2]),newStart:Number(M[3]),newLines:M[4]===void 0?1:Number(M[4]),header:M[5].trim(),lines:[]},m.hunks.push(u),k=u.oldStart,g=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&g>=u.newStart+u.newLines&&!v.startsWith("\\")){u=void 0;continue}if(v.startsWith("+")&&!v.startsWith("+++ ")){let L=v.slice(1);u.lines.push({type:"+",text:L,newNo:g}),g+=1,m.additions+=1}else if(v.startsWith("-")&&!v.startsWith("--- ")){let L=v.slice(1);u.lines.push({type:"-",text:L,oldNo:k}),k+=1,m.deletions+=1}else if(v.startsWith(" ")){let L=v.slice(1);u.lines.push({type:" ",text:L,oldNo:k,newNo:g}),k+=1,g+=1}else v.startsWith("\\")?u.lines.push({type:"\\",text:v.slice(1).trim()}):v===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:g}),k+=1,g+=1)}}I();let H=new Map;for(let z of d){let v=H.get(z.path);if(!v){H.set(z.path,z);continue}v.hunks.push(...z.hunks),v.headerLines.push(...z.headerLines),v.additions+=z.additions,v.deletions+=z.deletions,v.isBinary||=z.isBinary}let ie=[...H.values()],Z=0,q=0;for(let z of ie)Z+=z.additions,q+=z.deletions,z.status==="added"&&(z.oldPath="/dev/null"),z.status==="removed"&&(z.newPath="/dev/null"),z.isBinary&&(z.language="binary");for(let z of ie)z.status==="modified"&&z.hunks.length===0&&z.headerLines.some(v=>v.startsWith("rename from"))&&(z.status="renamed");return{isPatch:!0,files:ie,additions:Z,deletions:q,subjectTags:[],commitMessage:i,trailers:n,patchIds:[],diffText:a,...s?{truncated:!0}:{}}}function Yn(t){let r=t.mail;if(!r?.patch?.isPatch||(r.parserVersion??0)>=3)return t;let a=r.patch.files.map(s=>s.path);if(new Set(a).size===a.length)return t;let i=r.bodyText,n=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let s of i.matchAll(n)){let p=s.index+s[0].length,l=i.slice(p).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(l)?.[1]?.toLowerCase()===r.id.toLowerCase()){i=i.slice(0,s.index);break}}let e=Gn(i);if(!e.isPatch)return t;let c={files:e.files.map(s=>s.path),additions:e.additions,deletions:e.deletions};return{...t,summary:{...t.summary,...c},mail:{...r,...c,bodyText:i,patch:e}}}var Et=class extends Error{code;detail;constructor(r,a="lore-lens/error",i){super(r),this.name="ApiError",this.code=a,this.detail=i}};async function ii(t,r){let a=await t.text(),i;try{i=JSON.parse(a)}catch{throw new Et(`Lore Lens RPC ${r} returned HTTP ${t.status}`,"lore-lens/http")}if(!i||i.ok!==!0){let n=i&&"error"in i?i.error:void 0;throw new Et(n?.message??`Lore Lens RPC ${r} failed`,n?.code??"lore-lens/rpc")}return i.value}async function ue(t,r={},a){let i;try{i=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:t,params:r}),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(n){if(n instanceof DOMException&&n.name==="AbortError")throw n;let e=n instanceof Error?n.message:String(n);throw new Et(`Unable to reach Lore Lens backend: ${e}`,"lore-lens/network",e)}return ii(i,t)}async function at(t,r){return Yn(await ue("mail.get",t,r))}async function _t(t,r,a){let i;try{i=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(t),credentials:"same-origin",...a===void 0?{}:{signal:a}})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;let d=l instanceof Error?l.message:String(l);throw new Et(`Unable to reach Lore Lens backend: ${d}`,"lore-lens/network",d)}if(!i.ok||!i.body){let l=await i.text().catch(()=>""),d=`AI request failed with HTTP ${i.status}`,h="ai/http";try{let u=JSON.parse(l);u.error?.message&&(d=u.error.message),u.error?.code&&(h=u.error.code)}catch{l.trim()!==""&&(d=l.trim().slice(0,400))}r.onError?.({code:h,message:d});return}let n=i.body.getReader(),e=new TextDecoder,c="",s=!1,p=l=>{let d="message",h=[];for(let k of l.split(`
`)){let g=k.replace(/\r$/,"");g.startsWith("event:")?d=g.slice(6).trim():g.startsWith("data:")&&h.push(g.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}d==="meta"?r.onMeta?.(u):d==="delta"?r.onDelta?.(typeof u.text=="string"?u.text:""):d==="done"?(s=!0,r.onDone?.(u)):d==="error"&&(s=!0,r.onError?.(u))};try{for(;;){let{done:l,value:d}=await n.read();if(l)break;c+=e.decode(d,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(c))!==null;){let u=c.slice(0,h.index);c=c.slice(h.index+h[0].length),p(u)}}c+=e.decode(),c.trim()&&p(c),!s&&!a?.aborted&&r.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;r.onError?.({code:"ai/stream",message:l instanceof Error?l.message:String(l)})}finally{try{n.releaseLock()}catch{}}}function Kt(t,r,a="text/plain;charset=utf-8"){let i=new Blob([r],{type:a}),n=URL.createObjectURL(i),e=document.createElement("a");e.href=n,e.download=t,e.rel="noopener",document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e3)}async function ot(t){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{let r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select();let a=document.execCommand("copy");return r.remove(),a}catch{return!1}}var xt=require("react");var Zn={post:[{tag:"path",d:"M18.967 13.741C18.967 15.805 18.967 16.904 18.151 17.72C17.334 18.537 16.021 18.537 13.394 18.537L10.606 18.537C7.979 18.537 6.666 18.537 5.849 17.72C5.033 16.904 5.033 15.591 5.033 12.964C5.033 10.337 5.033 9.022 5.849 8.207C6.666 7.39 7.979 7.39 10.606 7.39L12.381 7.39",strokeLinecap:"round",strokeWidth:1.125},{tag:"path",d:"M7.649 10.179L9.269 11.528C10.645 12.676 11.335 13.25 12.149 13.25C12.943 13.236 13.385 12.894 14.381 12.178",strokeLinecap:"round",strokeWidth:1.125},{tag:"ellipse",cx:17.261,cy:8.333,rx:2.869,ry:2.869,stroke:"#2563eb",strokeWidth:1.125},{tag:"path",d:"M20.608 12.69L18.978 10.645",strokeLinecap:"round",stroke:"#2563eb",strokeWidth:1.125}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],caretDown:[{tag:"path",d:"M12.3704 15.8351L18.8001 9.20467C19.2013 8.79094 18.9581 8 18.4297 8H5.5703C5.04189 8 4.79869 8.79094 5.1999 9.20467L11.6296 15.8351C11.8427 16.0549 12.1573 16.0549 12.3704 15.8351Z",fill:"currentColor",stroke:"none"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],sparkles:[{tag:"path",d:"M11.597 10.9016C11.8669 11.386 12.0131 11.5933 12.2123 11.7881C12.4115 11.9829 12.6142 12.1336 13.0985 12.4037L13.5393 12.6495C15.2434 13.5998 16.4286 14.0405 16.4286 14.7853C16.4286 15.5301 15.2434 15.9708 13.5393 16.9211L13.0985 17.167C12.6142 17.437 12.3998 17.592 12.2123 17.7825C12.0248 17.9731 11.8669 18.1846 11.597 18.669L11.3512 19.11C10.4013 20.8147 9.96076 22.0003 9.21627 22.0003C8.47178 22.0003 8.0311 20.8148 7.08116 19.11L6.8354 18.669C6.56546 18.1846 6.37271 17.9453 6.21633 17.7825C6.03141 17.6002 5.81445 17.437 5.33019 17.1669L4.88932 16.9211C3.18522 15.9708 2 15.53 2 14.7853C2 14.0405 3.18522 13.5998 4.88932 12.6495L5.33019 12.4036C5.81444 12.1336 6.05392 11.9709 6.21633 11.788C6.41103 11.6099 6.56545 11.3861 6.8354 10.9016L7.08116 10.4606C8.0311 8.75587 8.47178 7.57031 9.21627 7.57031C9.96076 7.57031 10.4013 8.75587 11.3512 10.4606L11.597 10.9016Z",strokeLinecap:"round"},{tag:"path",d:"M15.9908 3.38516C16.103 3.58659 16.1638 3.67274 16.2467 3.75375C16.3295 3.83476 16.4138 3.89743 16.6152 4.00971L16.7985 4.11194C17.5071 4.50706 18 4.69033 18 5C18 5.30967 17.5071 5.49294 16.7985 5.88806L16.6152 5.99029C16.4138 6.10257 16.3247 6.16703 16.2467 6.24625C16.1687 6.32547 16.103 6.41341 15.9908 6.61484L15.8886 6.79822C15.4936 7.50704 15.3104 8 15.0008 8C14.6912 8 14.508 7.50704 14.1129 6.79822L14.0107 6.61484C13.8985 6.41341 13.8183 6.31391 13.7533 6.24623C13.6764 6.17041 13.5862 6.10256 13.3848 5.99027L13.2015 5.88805C12.4929 5.49292 12 5.30966 12 4.99998C12 4.69031 12.4929 4.50705 13.2015 4.11192L13.3848 4.0097C13.5862 3.89741 13.6858 3.82975 13.7533 3.75374C13.8343 3.67966 13.8985 3.58659 14.0107 3.38516L14.1129 3.20178C14.508 2.49296 14.6912 2 15.0008 2C15.3104 2 15.4936 2.49296 15.8886 3.20178L15.9908 3.38516Z",strokeLinecap:"round"},{tag:"path",d:"M20.6605 8.92344C20.7354 9.05772 20.7759 9.11516 20.8311 9.16917C20.8863 9.22317 20.9425 9.26495 21.0768 9.33981L21.199 9.40796C21.6714 9.67138 22 9.79355 22 10C22 10.2064 21.6714 10.3286 21.199 10.592L21.0768 10.6602C20.9425 10.735 20.8831 10.778 20.8311 10.8308C20.7791 10.8836 20.7354 10.9423 20.6605 11.0766L20.5924 11.1988C20.329 11.6714 20.2069 12 20.0005 12C19.7941 12 19.672 11.6714 19.4086 11.1988L19.3405 11.0766C19.2657 10.9423 19.2122 10.8759 19.1689 10.8308C19.1176 10.7803 19.0575 10.735 18.9232 10.6602L18.801 10.592C18.3286 10.3286 18 10.2064 18 9.99999C18 9.79354 18.3286 9.67137 18.801 9.40795L18.9232 9.3398C19.0575 9.26494 19.1239 9.21983 19.1689 9.16916C19.2229 9.11977 19.2657 9.05772 19.3405 8.92344L19.4086 8.80119C19.672 8.32864 19.7941 8 20.0005 8C20.2069 8 20.329 8.32864 20.5924 8.80119L20.6605 8.92344Z",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}],document:[{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}]};var Te=require("react/jsx-runtime");function K({name:t,size:r=16,filled:a=!1,viewBox:i="0 0 24 24"}){let n=Zn[t];return(0,Te.jsx)("svg",{"aria-hidden":"true",width:r,height:r,viewBox:i,fill:a?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:n.map((e,c)=>e.tag==="circle"?(0,Te.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},c):e.tag==="ellipse"?(0,Te.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},c):(0,Te.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},c))})}function Jn(){return(0,xt.useEffect)(()=>{let t=document.createElement("div");t.className="kp-floating-tooltip",t.setAttribute("role","tooltip"),t.setAttribute("popover","manual"),document.body.appendChild(t);let r=null,a,i=0,n=()=>{t.dataset.visible="false";try{t.matches(":popover-open")&&t.hidePopover?.()}catch{t.style.display="none"}},e=()=>{clearTimeout(a),cancelAnimationFrame(i),r=null,n()},c=(g,x)=>{t.textContent=x,t.style.left="0px",t.style.top="0px",t.style.display="";try{t.showPopover?.()}catch{}t.dataset.visible="false";let N=g.getBoundingClientRect(),I=t.getBoundingClientRect(),S=6,H=8,ie=N.left+N.width/2-I.width/2;ie=Math.max(H,Math.min(window.innerWidth-I.width-H,ie));let q=!!g.closest(".kp-question, .kp-answer-meta, .kp-inline-state")?N.top-I.height-S:N.bottom+S;q<H&&(q=N.bottom+S),q+I.height>window.innerHeight-H&&(q=Math.max(H,N.top-I.height-S)),t.style.left=Math.round(ie)+"px",t.style.top=Math.round(q)+"px",i=requestAnimationFrame(()=>{r===g&&(t.dataset.visible="true")})},s=g=>{let x=g.dataset.tooltip;if(!x)return;let N=g.querySelector(".kp-scope-label, .kp-pending-label");N&&N.getClientRects().length>0||(clearTimeout(a),cancelAnimationFrame(i),a=setTimeout(()=>{r=g,c(g,x)},60))},p=g=>g instanceof Element?g.closest("[data-tooltip]"):null,l=g=>{let x=p(g.target);x!==r&&(x?s(x):r!==null&&e())},d=g=>{let x=p(g.target);if(!x)return;let N=g.relatedTarget;N instanceof Node&&x.contains(N)||(x===r||r===null)&&e()},h=g=>{let x=p(g.target);x&&x.matches(":focus-visible")&&s(x)},u=g=>{let x=p(g.target);if(!x)return;let N=g.relatedTarget;N instanceof Node&&x.contains(N)||e()},k=()=>{r!==null&&e()};return document.addEventListener("pointerover",l),document.addEventListener("pointerout",d),document.addEventListener("focusin",h),document.addEventListener("focusout",u),document.addEventListener("pointerdown",e,!0),window.addEventListener("scroll",k,!0),window.addEventListener("resize",k),()=>{clearTimeout(a),cancelAnimationFrame(i),document.removeEventListener("pointerover",l),document.removeEventListener("pointerout",d),document.removeEventListener("focusin",h),document.removeEventListener("focusout",u),document.removeEventListener("pointerdown",e,!0),window.removeEventListener("scroll",k,!0),window.removeEventListener("resize",k),t.remove()}},[]),null}function Ue({children:t,title:r}){return(0,Te.jsxs)("summary",{className:"kp-disclosure",title:r,children:[(0,Te.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Te.jsx)(K,{name:"right",size:15})}),t]})}function an({expanded:t,onClick:r,children:a}){return(0,Te.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":t,onClick:r,children:(0,Te.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Te.jsx)(K,{name:"right",size:13}),a]})})}function yt({open:t,children:r}){let a=(0,xt.useRef)(null),[i,n]=(0,xt.useState)(t);return(0,xt.useLayoutEffect)(()=>{let e=a.current;if(e.inert=!t,t){n(!0);return}if(!i)return;let c=e.getAnimations?.()??[];if(!c.length){n(!1);return}let s=!1;return Promise.allSettled(c.map(p=>p.finished)).then(()=>{s||n(!1)}),()=>{s=!0}},[t,i]),(0,Te.jsx)("div",{ref:a,className:"kp-reveal","data-open":t,"aria-hidden":!t,children:(0,Te.jsx)("div",{children:(t||i)&&r})})}function Ce({icon:t,label:r,className:a,onClick:i,active:n,expanded:e,disabled:c,count:s,iconSize:p,type:l="button"}){return(0,Te.jsxs)("button",{type:l,className:"kp-tool"+(a?" "+a:""),"aria-label":s?r+" ("+s+")":r,"data-tooltip":s?r+" ("+s+")":r,"aria-pressed":n,"aria-expanded":e,disabled:c,onClick:i,children:[(0,Te.jsx)(K,{name:t,size:p,filled:t==="star"&&n}),s!==void 0&&s>0&&(0,Te.jsx)("small",{"aria-hidden":"true",children:s})]})}function $t({title:t,closeLabel:r="Close",close:a,children:i}){let n=(0,xt.useRef)(null);return(0,xt.useEffect)(()=>{let e=n.current;return e.showModal(),()=>e.close()},[]),(0,Te.jsx)("dialog",{ref:n,className:"kp-dialog","aria-label":t,onCancel:a,onClick:e=>{e.target===n.current&&a()},children:(0,Te.jsxs)("div",{children:[(0,Te.jsxs)("header",{children:[(0,Te.jsx)("h2",{children:t}),(0,Te.jsx)(Ce,{label:r,icon:"close",onClick:a})]}),i]})})}var ai={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function fn({type:t,t:r,version:a}){return(0,Te.jsxs)("span",{className:"kp-kind-label","data-kind":t,children:[(0,Te.jsx)(K,{name:ai[t],size:13}),oi(t,r),a?" v"+a:""]})}function oi(t,r){switch(t){case"patch":return r("\u8865\u4E01","Patch");case"rfc":return r("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return r("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return r("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return r("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return r("\u8BC4\u5BA1","Review");default:return r("\u8BA8\u8BBA","Discussion")}}var si={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/b4-missing":["\u672A\u627E\u5230 b4 \u547D\u4EE4\uFF0C\u8BF7\u5148\u5728\u672C\u673A\u5B89\u88C5 b4\u3002","b4 was not found. Install b4 on this machine first."],"lore-lens/git-missing":["\u672A\u627E\u5230 git \u547D\u4EE4\u3002","git was not found."],"lore-lens/not-git-repo":["\u8BE5\u76EE\u5F55\u4E0D\u5728 Git \u5DE5\u4F5C\u6811\u4E2D\u3002","The directory is not inside a Git working tree."],"lore-lens/dirty-tree":["Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u3002","The Git working tree has uncommitted changes. Commit or stash them first."],"lore-lens/timeout":["\u547D\u4EE4\u6267\u884C\u8D85\u65F6\u3002","The command timed out."],"lore-lens/too-large":["\u5BFC\u51FA\u5185\u5BB9\u8D85\u8FC7\u5927\u5C0F\u9650\u5236\u3002","Export exceeds the size limit."]};function Sn(t,r,a){let i=t===void 0?void 0:si[t];return i!==void 0?a?a(i[0],i[1]):i[1]:r}function he(t,r){if(t instanceof Et){if(t.code==="lore-lens/network"){let a=t.detail??t.message;return r?r(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${a}`,`Cannot reach Lore Lens backend: ${a}`):t.message}return Sn(t.code,t.message,r)}return t instanceof Error?t.message:String(t)}function li(t,r){if(!t)return;let a=t.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(a&&!a.startsWith(">")&&a.toLowerCase()!==r.toLowerCase())return a.length>240?a.slice(0,239).trimEnd()+"\u2026":a}function on(t){let r=t.kind==="topic"?t:t.summary,a=r.baseSubject||r.subject,i=li(r.excerpt,a),n;if(t.kind==="topic"){let e=t.messages.find(c=>c.id===t.latestId);if(i&&e?.inReplyTo&&e.id!==t.rootId&&e.excerpt===r.excerpt&&(n="reply"),!i){let c=t.parts?.find(s=>!s.isCover&&s.baseSubject&&s.baseSubject!==a);c&&(i=c.baseSubject,n="part")}}return{activity:t.activity,preview:i,previewSource:n,filePath:r.files?.[0],fileCountLabel:t.kind==="topic"&&!t.fileCount&&t.files?.length===40?"40+":String(t.kind==="topic"&&t.fileCount||r.files?.length||0),additions:r.additions,deletions:r.deletions,authorEmail:r.fromEmail,memberIds:t.kind==="topic"?t.memberIds??[...new Set([t.rootId,...t.messages.map(e=>e.id),...(t.parts??[]).map(e=>e.id)])]:[t.summary.id],matchId:t.kind==="topic"?t.latestId:t.summary.id,lastAuthor:t.kind==="topic"&&t.latestId!==t.rootId?t.messages.find(e=>e.id===t.latestId)?.fromName:void 0,favorite:t.favorite,key:t.kind==="topic"?t.key:t.summary.id,id:t.kind==="topic"?t.rootId:t.summary.id,list:r.list,title:a,author:r.fromName||r.fromEmail,date:r.date,type:r.type,version:r.patchVersion,parts:r.patchTotal,replies:t.replyCount}}function Xn(t){return{rows:t.items.map(on),cursor:t.nextCursor,hasMore:t.hasMore,pending:t.pendingNew,olderError:t.olderError}}function Mn(t){let r=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${r(t.getMonth()+1)}-${r(t.getDate())}`}function er(t,r){let a=Mn(t),i=new Date(t);i.setDate(i.getDate()-1);let n=Mn(i),e=new Intl.DateTimeFormat(r,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return c=>{let s=new Date(c);if(!c||!Number.isFinite(s.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let p=Mn(s),l=p===a?r==="zh"?"\u4ECA\u5929":"Today":p===n?r==="zh"?"\u6628\u5929":"Yesterday":p,d=e.format(s);return{heading:l,label:p===a||p===n?l+" "+d:p,full:p+" "+d,iso:s.toISOString()}}}function sn(t,r,a){return Math.round(Math.max(r,Math.min(t,a)))}function tr(t,r,a,i,n){let e=Math.max(0,t-30),s=t<=730||e<600+(r?0:220),p=a&&!s,l=Math.max(220,Math.min(520,e-360-(p?240:0))),d=sn(i??t*.31,220,l),h=e-(r?0:d),u=Math.max(240,Math.min(480,h-360)),k=sn(n??h*.32,240,u);return{inbox:d,ai:k,overlay:s,aiMax:u,inboxMax:p?Math.min(l,e-360-k):l}}var hn=require("react");var nr=require("react/jsx-runtime");function Tn({label:t,size:r,min:a,max:i,reverse:n=!1,resize:e,dragging:c,collapse:s}){let p=(0,hn.useRef)();(0,hn.useEffect)(()=>()=>{p.current&&c(!1)},[c]);function l(){let d=p.current;if(d){if(p.current=void 0,c(!1),d.collapseArmed&&s){s();return}e(d.last,!0)}}return(0,nr.jsx)("div",{className:"kp-divider",role:"separator","aria-label":t,title:t,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":a,"aria-valuemax":i,"aria-valuenow":r,"aria-valuetext":r+" px",onDoubleClick:()=>e(void 0,!0),onPointerDown:d=>{!d.isPrimary||d.button!==0||(d.preventDefault(),d.currentTarget.focus({preventScroll:!0}),d.currentTarget.setPointerCapture(d.pointerId),p.current={id:d.pointerId,x:d.clientX,start:r,last:r,collapseArmed:!1},c(!0))},onPointerMove:d=>{let h=p.current;if(!h||h.id!==d.pointerId)return;let u=h.start+(n?-1:1)*(d.clientX-h.x);h.collapseArmed=s!==void 0&&u<a-48,h.last=sn(h.collapseArmed?a:u,a,i),e(h.last,!1)},onPointerUp:d=>{p.current?.id===d.pointerId&&l()},onLostPointerCapture:l,onKeyDown:d=>{let h=d.shiftKey?32:12,u=n?-1:1,k;if(d.key==="Home")k=a;else if(d.key==="End")k=i;else if(d.key==="ArrowLeft")k=r-h*u;else if(d.key==="ArrowRight")k=r+h*u;else return;d.preventDefault(),e(sn(k,a,i),!0)}})}var gn=require("react");function rr(){let t,r=!1,a=0,i=!1,n=-1/0;function e(s){r=s.scrollTop<=1,a=0,t=void 0,i=!1}function c(s,p,l){if(!s||i||p.clientHeight<=0)return;let d=s<0?"newer":"older";if(t!==d&&(a=0),t=d,a=(d==="newer"?r&&p.scrollTop<=1:p.scrollTop+p.clientHeight>=p.scrollHeight-1)?a+Math.abs(s):0,!(a<l))return i=!0,d}return{beginTouch(s){e(s),n=-1/0},touch(s,p){return c(s,p,42)},wheel(s,p,l){let d=s<0?"newer":"older";return(l-n>180||t&&t!==d)&&e(p),n=l,c(s,p,24)}}}function ir(t,r,a){let i=(0,gn.useRef)(a);i.current=a,(0,gn.useEffect)(()=>{let n=t.current;if(!n)return;let e=rr(),c;function s(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let g=k.deltaMode===1?16:k.deltaMode===2?n.clientHeight:1,x=e.wheel(k.deltaY*g,n,k.timeStamp);x&&i.current(x)}function p(k){let g=k.touches[0];c=k.touches.length===1?{id:g.identifier,x:g.clientX,y:g.clientY,lastY:g.clientY}:void 0,c&&e.beginTouch(n)}function l(k){if(!c||!k||k.identifier!==c.id)return;let g=c.lastY-k.clientY;if(c.lastY=k.clientY,Math.abs(k.clientX-c.x)>Math.abs(k.clientY-c.y))return;let x=e.touch(g,n);x&&i.current(x)}function d(k){if(k.touches.length!==1){c=void 0;return}l(k.touches[0])}function h(k){l(k.changedTouches[0]),c=void 0}function u(){c=void 0}return n.addEventListener("wheel",s,{passive:!0}),n.addEventListener("touchstart",p,{passive:!0}),n.addEventListener("touchmove",d,{passive:!0}),n.addEventListener("touchend",h,{passive:!0}),n.addEventListener("touchcancel",u),()=>{n.removeEventListener("wheel",s),n.removeEventListener("touchstart",p),n.removeEventListener("touchmove",d),n.removeEventListener("touchend",h),n.removeEventListener("touchcancel",u)}},[t,r])}function kn(t){return t==="favorite"||t==="patch"||t==="unread"||t==="watch"?t:"all"}var re=require("react");var ar="lore-lens/",di="kernel-post/";function Ae(t,r){try{let a=localStorage.getItem(ar+t)??localStorage.getItem(di+t);return a===null?r:JSON.parse(a)??r}catch{return r}}function we(t,r){try{localStorage.setItem(ar+t,JSON.stringify(r))}catch{}}function Wt(t,r){return[(t.baseSubject||t.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",t.patchVersion&&"v"+t.patchVersion,t.patchIndex!==void 0&&String(t.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+r}function ln(t){let r={text:t,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(t))return r;let a=[];for(let i of t.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let n=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(i);if(n){let e=n[1],c=n[2]??n[3];if(!r[e]&&(e==="author"||(e==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(c))){r[e]=c;continue}}a.push(i)}return r.text=a.join(" "),r}function bn(t){let r=[t.author.trim()&&'author:"'+t.author.trim().replace(/"/g,"")+'"',t.type&&"type:"+t.type,t.since&&"since:"+t.since].filter(Boolean);return[r.length&&/\bOR\b/i.test(t.text)?"("+t.text+")":t.text,...r].filter(Boolean).join(" ").trim()}function pi(t){let r={...t,...Ae("view/"+t.id,{})};return{...r,query:r.query,readFilter:kn(r.readFilter)}}function cn(t){return t.filter(r=>!r.builtin).map(pi)}function or(t,r,a=8){let i=r.trim();return i===""?t.slice(0,a):[i,...t.filter(n=>n!==i)].slice(0,a)}function Tt(t){ue("ui.save",t).catch(()=>{})}function sr(t,r=he){let[a,i]=(0,re.useState)(t.settings),[n,e]=(0,re.useState)(t.ui.selectedList||""),[c,s]=(0,re.useState)(kn(t.ui.readFilter)),[p,l]=(0,re.useState)(t.ui.searchQuery||""),[d,h]=(0,re.useState)(p),[u,k]=(0,re.useState)(t.ui.listMode||a.listMode),[g,x]=(0,re.useState)(t.ui.compact===!0),[N,I]=(0,re.useState)(()=>({favorite:t.flags.favorite??{},read:t.flags.read??{},watch:t.flags.watch??{}})),[S,H]=(0,re.useState)([]),[ie]=(0,re.useState)(()=>Ae("reading",void 0)),[Z,q]=(0,re.useState)(ie?.row),[z,v]=(0,re.useState)(t.ui.diffMode||t.settings.diffMode),[m,M]=(0,re.useState)(cn(t.views)),[L,J]=(0,re.useState)(t.sync),[Q,$]=(0,re.useState)({}),[G,ce]=(0,re.useState)({}),[ne,U]=(0,re.useState)("list"),fe=(0,re.useRef)(),pe=(0,re.useRef)(new Map),Ne=(0,re.useRef)(S);Ne.current=S;let P=(0,re.useRef)(!0),[Y,R]=(0,re.useState)(0),[W,T]=(0,re.useState)(!1),[A,ye]=(0,re.useState)(!1),[$e,C]=(0,re.useState)(""),[oe,le]=(0,re.useState)(""),[ze,de]=(0,re.useState)(""),[me,rt]=(0,re.useState)([]),[te,se]=(0,re.useState)(!1),[ke,xe]=(0,re.useState)(t.sync.pendingNew),[Ge,Re]=(0,re.useState)(t.sync.lastSyncAt),[Ye,pt]=(0,re.useState)(!1),[De,Ze]=(0,re.useState)(),[ct,qe]=(0,re.useState)(!1),[Zt,Ct]=(0,re.useState)(()=>{let o=Ae("search-history",[]);return Array.isArray(o)?o.filter(y=>typeof y=="string").slice(0,8):[]}),it=(0,re.useRef)(),Jt=(0,re.useRef)(t.ui.selectedId),Je=(0,re.useRef)(),Xe=(0,re.useRef)(),ut=(0,re.useRef)(),_e=(0,re.useRef)(),Lt=(0,re.useRef)(),Be=(0,re.useRef)(!0),Ie=JSON.stringify([n,p,u,c]),Oe=(0,re.useRef)(Ie);Oe.current=Ie,(0,re.useEffect)(()=>{let o=setTimeout(()=>l(d.trim()),240);return()=>clearTimeout(o)},[d]);let kt=o=>{h(o),l(o.trim()),zt(o)};function zt(o){o.trim()!==""&&Ct(y=>{let D=or(y,o);return we("search-history",D),D})}(0,re.useEffect)(()=>{Tt({selectedList:n,searchQuery:p,readFilter:c,listMode:u,compact:g})},[n,p,c,u,g]);let bt=(0,re.useCallback)(async(o=!1,y=!1)=>{if(o&&(ut.current||Xe.current||!it.current))return;ut.current?.abort();let D=new AbortController;ut.current=D,T(!0),le("");try{async function _(We,ft){let dt=await ue("list.query",{projection:"reader-v3",list:n,query:p,mode:u,readFilter:c,limit:a.pageSize,cursor:We,loadOlder:ft,includeNew:!1},D.signal);return"rows"in dt?dt:Xn(dt)}let j=await _(o?it.current:null,o);if(D.signal.aborted||Oe.current!==Ie)return;let w=pe.current.get(Ie),F=[...j.rows],ee=y&&w?.rows[0],je=new Set;for(;ee&&j.cursor&&j.rows.length&&!je.has(j.cursor);){let We=j.rows[j.rows.length-1];if(We.date<ee.date||We.date===ee.date&&We.key.localeCompare(ee.key)>=0)break;if(je.add(j.cursor),j=await _(j.cursor,!1),D.signal.aborted||Oe.current!==Ie)return;F.push(...j.rows)}let Fe=w?.rows??[],Ke=y&&Fe.length>0,Ve=new Map((o||Ke?Fe:[]).map(We=>[We.key,We]));for(let We of F)Ve.set(We.key,We);let Dt=[...Ve.values()].sort((We,ft)=>ft.date-We.date||We.key.localeCompare(ft.key));if(o&&!F.length&&j.olderError)return U("older"),le(j.olderError),!1;let St=Ke?w?.cursor:j.cursor,nn=Ke?w.more:j.hasMore&&!!St;if(it.current=St,pe.current.set(Ie,{rows:Dt,cursor:St,more:nn}),pe.current.size>12&&pe.current.delete(pe.current.keys().next().value),H(Dt),C(Ie),ye(nn),xe(j.pending),P.current){P.current=!1;let We=Jt.current;if(!ie?.row&&We&&!Dt.some(ft=>ft.id===We)){let ft=await ue("mail.get",{id:We,fetch:!1},D.signal);if(!D.signal.aborted&&ft.mail){let dt=ft.summary;q(Vr=>Vr??{key:dt.id,id:dt.id,list:dt.list,title:dt.baseSubject,author:dt.fromName,date:dt.date,type:dt.type,replies:0})}}else!ie?.row&&!p&&c==="all"&&q(ft=>ft??Dt.find(dt=>dt.id===We)??Dt[0])}return!0}catch(_){D.signal.aborted||(U(o?"older":"list"),le(r(_)))}finally{ut.current===D&&(ut.current=void 0,T(!1))}},[n,p,c,u,a.pageSize,a.hideBots,Ie,ie,r]);(0,re.useEffect)(()=>{Xe.current?.abort(),Xe.current=void 0;let o=pe.current.get(Ie);H(o?.rows??[]),C(o?Ie:""),ye(o?.more??!1),it.current=o?.cursor,_e.current?.abort(),_e.current=void 0,ce({}),pt(!1),Ze(void 0),qe(!1)},[Ie]),(0,re.useEffect)(()=>(bt(!1,!!pe.current.get(Ie)),()=>ut.current?.abort()),[bt,Y]),(0,re.useEffect)(()=>{Z&&Tt({selectedId:Z.id})},[Z?.id]);let Nt=n?[n]:a.watchedLists;async function Vt(o=!1){if(!p||_e.current)return;let y=new AbortController;_e.current=y,pt(!0),Ze(void 0),le(""),zt(p);let D={...G};try{for(let j of Nt){if(y.signal.aborted)return;if(!(o&&!D[j]?.error)&&!(D[j]&&!D[j].error&&D[j].next===void 0)){Ze(j);try{let w=await ue("search.remote",{query:p,lists:[j],offset:D[j]?.next??0,limit:a.pageSize},y.signal);if(y.signal.aborted)return;if(w.error)throw new Error(w.error);D[j]={next:w.nextOffset}}catch(w){if(y.signal.aborted)return;D[j]={next:D[j]?.next??0,error:r(w)}}if(y.signal.aborted)return;ce({...D})}}if(y.signal.aborted)return;let _=Nt.filter(j=>D[j]?.error);qe(Nt.every(j=>!!D[j]&&!D[j].error&&D[j].next===void 0)),pt(!1),_e.current=void 0,await bt(!1,!0),_.length&&Oe.current===Ie&&(U("remote"),le(_.map(j=>j+" \xB7 "+D[j].error).join(" | ")))}finally{_e.current===y&&(_e.current=void 0,Be.current&&(pt(!1),Ze(void 0)))}}let Rt=(0,re.useCallback)(()=>{_e.current?.abort(),_e.current=void 0,pt(!1),Ze(void 0),qe(!1)},[]),et=(0,re.useCallback)(o=>{if(Je.current)return Je.current;let y=new AbortController;Lt.current=y,se(!0);let D=o??[...new Set([...a.watchedLists,...n?[n]:[]])],_=ue("sync.run",{lists:D},y.signal).then(j=>{if(y.signal.aborted)return;de(j.errors.join(" \xB7 "));let w=D.filter(ee=>j.errors.some(je=>je.startsWith(ee+":")));rt(j.errors.length===0?[]:w.length>0?w:D),J(j.status),$(ee=>{let je={...ee};for(let Fe of D){delete je[Fe];let Ke=j.errors.find(Ve=>Ve.startsWith(Fe+":"));Ke&&(je[Fe]=Ke)}return je}),Re(j.status.lastSyncAt),xe(j.status.pendingNew);let F=JSON.parse(Oe.current)[3]==="favorite";return j.fetched&&(!Ne.current.length||F)&&!Xe.current&&R(ee=>ee+1),j}).catch(j=>{y.signal.aborted||(de(r(j)),rt(D))}).finally(()=>{Lt.current===y&&(Je.current=void 0,Lt.current=void 0,Be.current&&se(!1))});return Je.current=_,_},[n,a.watchedLists,r]);(0,re.useEffect)(()=>{if(!a.autoSync)return;let o=!1;async function y(){Je.current&&await Je.current,o||await et()}y();let D=setInterval(()=>{document.hidden||et()},a.syncIntervalMinutes*6e4);return()=>{o=!0,clearInterval(D)}},[et,a.syncIntervalMinutes,a.autoSync]),(0,re.useEffect)(()=>(Be.current=!0,()=>{Be.current=!1,Lt.current?.abort(),_e.current?.abort(),Xe.current?.abort()}),[]);let jt=(0,re.useRef)(Promise.resolve()),Ft=(0,re.useCallback)((o,y)=>(jt.current=jt.current.then(async()=>{let D=await ue("flags.set",{id:o,kind:"favorite",value:y});if(Be.current){I(D.flags);for(let _ of pe.current.keys()){let[,j,,w]=JSON.parse(_);(w==="favorite"||/is:(?:starred|favorite)/.test(j))&&pe.current.delete(_)}/favorite|is:starred/.test(Oe.current)&&R(_=>_+1)}}).catch(D=>{Be.current&&(U("flag"),fe.current=()=>{Ft(o,y)},le(r(D)))}),jt.current),[r]),Xt=(0,re.useCallback)((o,y=!0)=>{let D=(Array.isArray(o)?o:[o]).filter(_=>_.trim()!=="");return D.length===0?Promise.resolve():(I(_=>{let j={..._.read??{}},w=Date.now();for(let F of D){let ee=F.toLowerCase();y?j[ee]=w:delete j[ee]}return{..._,read:j}}),ue("flags.set",{ids:D,kind:"read",value:y}).then(_=>{if(!Be.current)return;I(_.flags);let[,j,,w]=JSON.parse(Oe.current);if(w!=="unread"&&/is:(?:unread|read)\b/i.test(j)){for(let F of pe.current.keys()){let[,ee,,je]=JSON.parse(F);je!=="unread"&&/is:(?:unread|read)\b/i.test(ee)&&pe.current.delete(F)}R(F=>F+1)}}).catch(_=>{Be.current&&le(r(_))}))},[r]),en=(0,re.useCallback)(async()=>{try{let[o,y,D,_]=JSON.parse(Oe.current),j=await ue("read.markAll",{...o?{list:o}:{},query:y??"",mode:D,readFilter:_});if(!Be.current)return;I(j.flags);for(let w of pe.current.keys()){let[,F,,ee]=JSON.parse(w);(ee==="unread"||/is:(?:unread|read)\b/i.test(F))&&pe.current.delete(w)}(_==="unread"||/is:(?:unread|read)\b/i.test(y??""))&&R(w=>w+1)}catch(o){Be.current&&le(r(o))}},[r]),tn=(0,re.useCallback)((o,y)=>{let D=(Array.isArray(o)?o:[o]).filter(_=>_.trim()!=="");return D.length===0?Promise.resolve():(I(_=>{let j={..._.watch??{}},w=Date.now();for(let F of D){let ee=F.toLowerCase();y?j[ee]=w:delete j[ee]}return{..._,watch:j}}),ue("flags.set",{ids:D,kind:"watch",value:y}).then(_=>{if(!Be.current)return;I(_.flags);let[,,,j]=JSON.parse(Oe.current);if(j==="watch"){for(let w of pe.current.keys()){let[,,,F]=JSON.parse(w);F==="watch"&&pe.current.delete(w)}R(w=>w+1)}}).catch(_=>{Be.current&&le(r(_))}))},[r]),Ht=(0,re.useCallback)(o=>{pe.current.clear(),H([]),xe(o.pendingNew),J(o),R(y=>y+1)},[]);async function qt(o=!1){if(Xe.current||ut.current||_e.current||Oe.current!==Ie)return!1;let y=new AbortController;Xe.current=y;try{let D=ke;if(o&&!D){let _=await et(n?[n]:void 0);if(!_||y.signal.aborted||Oe.current!==Ie||(D=_.status.pendingNew,!D&&!_.ok))return!1}return D&&await ue("sync.applyNew",{},y.signal),y.signal.aborted||Oe.current!==Ie?!1:!!await bt(!1,!0)}catch(D){return!y.signal.aborted&&Oe.current===Ie&&(U("new"),le(r(D))),!1}finally{Xe.current===y&&(Xe.current=void 0)}}function vt(o){o.hideBots!==a.hideBots&&pe.current.clear(),o.diffMode!==a.diffMode&&(v(o.diffMode),Tt({diffMode:o.diffMode})),o.listMode!==a.listMode&&(k(o.listMode),Tt({listMode:o.listMode})),i(o)}return{settings:a,bookmark:ie,diffMode:z,setDiffMode:v,views:m,setViews:M,status:L,scopeErrors:Q,remoteState:G,remoteLists:Nt,applyQuery:kt,retry:()=>ne==="remote"?Vt(!0):ne==="new"?qt():ne==="flag"?fe.current?.():bt(ne==="older"),applySettings:vt,scope:n,setScope:e,filter:c,setFilter:s,query:p,draft:d,setDraft:h,mode:u,setMode:k,compact:g,setCompact:x,flags:N,favorite:Ft,markRead:Xt,markAllRead:en,watch:tn,cacheCleared:Ht,rows:S,loadedKey:$e,selected:Z,setSelected:q,load:bt,more:A,busy:W,error:oe,syncError:ze,failedLists:me,sync:et,syncing:te,lastSync:Ge,pending:ke,showNew:qt,searchArchive:Vt,cancelSearch:Rt,searching:Ye,searchingList:De,remoteDone:ct,searchHistory:Zt,listKey:Ie}}var Le=require("react");var ui=[{id:"mail-tests",scope:"mail",zh:"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u6216\u9A8C\u8BC1\u8BC1\u636E\uFF1F",en:"What tests or verification evidence does the email provide?"},{id:"mail-confirmed",scope:"mail",zh:"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F",en:"Which conclusions are confirmed and which need verification?"},{id:"mail-terms",scope:"mail",zh:"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F",en:"Can you explain the key terms in plain language?"},{id:"patch-paths",scope:"patch",zh:"\u4FEE\u6539\u6D89\u53CA\u54EA\u4E9B\u5173\u952E\u8DEF\u5F84\u548C\u8FB9\u754C\u6761\u4EF6\uFF1F",en:"Which key paths and edge cases does the change touch?"},{id:"patch-risks",scope:"patch",zh:"\u8FD9\u4E2A\u8865\u4E01\u53EF\u80FD\u5F15\u5165\u54EA\u4E9B\u98CE\u9669\uFF1F",en:"What risks could this patch introduce?"},{id:"patch-impact",scope:"patch",zh:"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F",en:"Which devices or use cases are affected?"},{id:"patch-questions",scope:"patch",zh:"\u6709\u54EA\u4E9B\u503C\u5F97\u5411\u4F5C\u8005\u8FFD\u95EE\u7684\u95EE\u9898\uFF1F",en:"What follow-up questions are worth asking the author?"},{id:"discuss-disagreement",scope:"discuss",zh:"\u8BA8\u8BBA\u7684\u6838\u5FC3\u5206\u6B67\u662F\u4EC0\u4E48\uFF1F",en:"What are the main points of disagreement?"},{id:"discuss-open",scope:"discuss",zh:"\u76EE\u524D\u6709\u54EA\u4E9B\u660E\u786E\u7ED3\u8BBA\u6216\u5F85\u786E\u8BA4\u7684\u95EE\u9898\uFF1F",en:"What is settled and what remains open?"},{id:"discuss-feedback",scope:"discuss",zh:"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F",en:"What feedback is the author looking for?"},{id:"series-deps",scope:"series",zh:"\u8FD9\u7EC4\u8865\u4E01\u4E4B\u95F4\u7684\u4F9D\u8D56\u5173\u7CFB\u662F\u4EC0\u4E48\uFF1F",en:"What are the dependencies between these patches?"},{id:"series-order",scope:"series",zh:"\u5404\u8865\u4E01\u5206\u522B\u6539\u4E86\u4EC0\u4E48\uFF0C\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F",en:"What does each patch change, and in what order should I read them?"},{id:"series-review",scope:"series",zh:"\u54EA\u4E9B\u8865\u4E01\u6700\u503C\u5F97\u91CD\u70B9\u8BC4\u5BA1\uFF1F",en:"Which patches deserve the closest review?"},{id:"thread-concerns",scope:"thread",zh:"\u8BC4\u5BA1\u8005\u4E3B\u8981\u63D0\u51FA\u4E86\u54EA\u4E9B\u987E\u8651\uFF1F",en:"What concerns did reviewers raise?"},{id:"thread-conclusions",scope:"thread",zh:"\u8BA8\u8BBA\u4E2D\u6709\u54EA\u4E9B\u7ED3\u8BBA\u548C\u672A\u51B3\u95EE\u9898\uFF1F",en:"What conclusions and open questions does the thread have?"},{id:"thread-next",scope:"thread",zh:"\u6839\u636E\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u9700\u8981\u786E\u8BA4\u4EC0\u4E48\uFF1F",en:"What needs to be confirmed next?"},{id:"file-paths",scope:"file",zh:"\u8FD9\u4E2A\u6587\u4EF6\u7684\u6539\u52A8\u5F71\u54CD\u54EA\u4E9B\u6267\u884C\u8DEF\u5F84\uFF1F",en:"Which execution paths does this file change affect?"},{id:"file-risks",scope:"file",zh:"\u8FD9\u5904\u6539\u52A8\u6709\u54EA\u4E9B\u6F5C\u5728\u98CE\u9669\u548C\u8FB9\u754C\u60C5\u51B5\uFF1F",en:"What risks and edge cases could this change have?"},{id:"file-tests",scope:"file",zh:"\u5E94\u8BE5\u8865\u5145\u54EA\u4E9B\u6D4B\u8BD5\u6765\u9A8C\u8BC1\uFF1F",en:"What tests should be added to verify this?"}];function dn(t){return ui.map(r=>({id:r.id,scope:r.scope,text:t(r.zh,r.en),visible:!0}))}var lr=Ae("sidebar-entries",{}),Bt={left:lr.left!==!1,right:lr.right!==!1},Rn=new Set;function Dn(){return Bt}function cr(t){return Rn.add(t),()=>Rn.delete(t)}function En(t){let r=typeof t.showLeftEntry=="boolean"?t.showLeftEntry:Bt.left,a=typeof t.showRightEntry=="boolean"?t.showRightEntry:Bt.right;if(!(r===Bt.left&&a===Bt.right)){Bt={left:r,right:a},we("sidebar-entries",Bt);for(let i of Rn)i()}}async function dr(){try{let t=await ue("bootstrap");t?.settings&&En(t.settings)}catch{}}var f=require("react/jsx-runtime");function pr({boot:t,knownLists:r=t.knownLists,box:a,t:i,close:n}){let[e,c]=(0,Le.useState)(a.settings),[s,p]=(0,Le.useState)("archives"),[l,d]=(0,Le.useState)(""),[h,u]=(0,Le.useState)(""),k=r.filter(C=>!e.watchedLists.includes(C)&&C.toLowerCase().includes(l.trim().toLowerCase())),[g,x]=(0,Le.useState)(""),[N,I]=(0,Le.useState)(!1),[S,H]=(0,Le.useState)(""),[ie,Z]=(0,Le.useState)(!1),[q,z]=(0,Le.useState)(),[v,m]=(0,Le.useState)(),[M,L]=(0,Le.useState)(),[J,Q]=(0,Le.useState)(!1),[$,G]=(0,Le.useState)(()=>(a.settings.followUpPrompts??dn(i)).map(C=>({...C}))),[ce,ne]=(0,Le.useState)("mail"),[U,fe]=(0,Le.useState)(""),pe={mail:["\u901A\u7528\u90AE\u4EF6","Mail"],patch:["\u8865\u4E01\u90AE\u4EF6","Patch"],discuss:["\u8BA8\u8BBA\u90AE\u4EF6","Discussion"],series:["\u8865\u4E01\u7CFB\u5217","Patch series"],thread:["\u8BA8\u8BBA\u4E32","Thread"],file:["\u4EE3\u7801\u6587\u4EF6","File"]},Ne=["mail","patch","discuss","series","thread","file"],P=(C,oe,le)=>{let ze=[];for(let de of q?.models??[]){let me=ze.find(rt=>rt.provider===de.provider);me===void 0&&(me={provider:de.provider,providerName:de.providerName,items:[]},ze.push(me)),me.items.push(de)}return(0,f.jsxs)("select",{value:JSON.stringify([C,oe]),onChange:de=>{let[me,rt]=JSON.parse(de.target.value);le(me,rt)},children:[(0,f.jsx)("option",{value:'["",""]',children:i("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(q?.defaultSelection?" \xB7 "+q.defaultSelection.model:"")}),oe&&!q?.models.some(de=>de.provider===C&&de.id===oe)&&(0,f.jsx)("option",{value:JSON.stringify([C,oe]),children:oe}),ze.length===0?(q?.models??[]).map(de=>(0,f.jsx)("option",{value:JSON.stringify([de.provider,de.id]),children:de.name},de.provider+"/"+de.id)):ze.map(de=>(0,f.jsx)("optgroup",{label:de.providerName||de.provider,children:de.items.map(me=>(0,f.jsx)("option",{value:JSON.stringify([me.provider,me.id]),children:me.name},me.provider+"/"+me.id))},de.provider))]})};(0,Le.useEffect)(()=>{if(s!=="reading")return;let C=new AbortController;return ue("models.list",{},C.signal).then(oe=>{C.signal.aborted||z(oe)}).catch(oe=>{C.signal.aborted||x(he(oe,i))}),()=>C.abort()},[s]),(0,Le.useEffect)(()=>{if(s!=="storage")return;let C=new AbortController;return ue("cache.stats",{},C.signal).then(oe=>{C.signal.aborted||m(oe)}).catch(oe=>{C.signal.aborted||x(he(oe,i))}),()=>C.abort()},[s]);let Y=(C,oe)=>c(le=>({...le,[C]:oe}));function R(){let C=U.trim();if(C==="")return;let oe="custom-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7);G(le=>[...le,{id:oe,scope:ce,text:C,visible:!0}]),fe("")}function W(C){let oe=C.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(oe)){x(i("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!e.watchedLists.includes(oe)){if(e.watchedLists.length>=20){x(i("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}Y("watchedLists",[...e.watchedLists,oe])}d(""),u(""),x("")}async function T(){I(!0),x("");try{let C=$.map(le=>({...le,text:le.text.trim()})).filter(le=>le.text!==""),oe=await ue("settings.update",{settings:{...e,followUpPrompts:C}});a.applySettings(oe.settings),En(oe.settings),n()}catch(C){x(he(C,i))}finally{I(!1)}}async function A(C){Z(!0),H("");try{let oe=await ue("providers.probe",{providerId:C,config:e});H(oe.probe.message)}catch(oe){H(he(oe,i))}finally{Z(!1)}}async function ye(C){let oe=C==="ai"?i("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):C==="mails"?i("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):i("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(oe)){L(C),x("");try{let le=await ue("cache.clear",{scope:C});m(le.cache),C!=="ai"&&a.cacheCleared(le.sync)}catch(le){x(he(le,i))}finally{L(void 0)}}}async function $e(){Q(!0),x("");try{await ue("data.open")}catch(C){x(he(C,i))}finally{Q(!1)}}return(0,f.jsxs)($t,{title:i("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),closeLabel:i("\u5173\u95ED","Close"),close:n,children:[(0,f.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",i("\u8BA2\u9605","Subscriptions")],["reading",i("\u9605\u8BFB","Reading")],["prompts",i("\u8FFD\u95EE\u9884\u8BBE","Suggestions")],["network",i("\u8FDE\u63A5","Connection")],["storage",i("\u6570\u636E","Data")]].map(([C,oe])=>(0,f.jsx)("button",{"aria-pressed":s===C,onClick:()=>p(C),children:oe},C))}),(0,f.jsxs)("div",{className:"kp-form",children:[s==="archives"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("div",{className:"kp-archive-picker",children:[(0,f.jsxs)("label",{children:[i("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,f.jsx)("input",{value:l,"aria-label":i("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:i("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:C=>{d(C.target.value),u("")},onKeyDown:C=>{C.key==="Enter"&&!C.nativeEvent.isComposing&&l.trim()&&(C.preventDefault(),W(l))}})]}),(0,f.jsxs)("div",{className:"kp-input-pair",children:[(0,f.jsxs)("select",{"aria-label":i("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:C=>u(C.target.value),children:[(0,f.jsx)("option",{value:"",disabled:!0,children:k.length?i("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):i("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(C=>(0,f.jsx)("option",{value:C,children:C},C))]}),(0,f.jsx)("button",{onClick:()=>W(h||l),disabled:!h&&!l.trim(),children:i("\u6DFB\u52A0","Add")})]})]}),!e.watchedLists.length&&(0,f.jsx)("p",{role:"alert",children:i("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:e.watchedLists.map(C=>(0,f.jsxs)("li",{children:[(0,f.jsx)(K,{name:"inbox"}),(0,f.jsx)("span",{children:C}),(0,f.jsx)("button",{"data-tooltip":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+C,"aria-label":i("\u79FB\u9664\u8BA2\u9605 ","Remove ")+C,onClick:()=>Y("watchedLists",e.watchedLists.filter(oe=>oe!==C)),children:(0,f.jsx)(K,{name:"close",size:14})})]},C))}),(0,f.jsxs)("label",{children:[i("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,f.jsx)("input",{type:"number",min:"1",max:"1440",value:e.syncIntervalMinutes,onChange:C=>Y("syncIntervalMinutes",Number(C.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.autoSync,onChange:C=>Y("autoSync",C.target.checked)}),i("\u81EA\u52A8\u540C\u6B65\u8BA2\u9605\u5F52\u6863","Sync subscriptions automatically")]})]}),s==="reading"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{children:[i("\u754C\u9762\u8BED\u8A00","Interface language"),(0,f.jsxs)("select",{value:e.locale,onChange:C=>Y("locale",C.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u8DDF\u968F DSH","Follow DSH")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("label",{children:[i("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,f.jsxs)("select",{value:e.aiLanguage,onChange:C=>Y("aiLanguage",C.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,f.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,f.jsx)("option",{value:"en",children:"English"})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("AI \u89E3\u8BFB","AI analysis")}),(0,f.jsxs)("label",{children:[i("\u89E3\u8BFB\u6A21\u578B","Analysis model"),P(e.aiProvider,e.aiModel,(C,oe)=>c(le=>({...le,aiProvider:C,aiModel:oe})))]}),(0,f.jsxs)("label",{children:[i("\u89E3\u8BFB\u601D\u8003\u5F3A\u5EA6","Analysis reasoning effort"),(0,f.jsxs)("select",{value:e.aiReasoningEffort,onChange:C=>Y("aiReasoningEffort",C.target.value),children:[(0,f.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]}),(0,f.jsxs)("label",{children:[i("AI \u4E0A\u4E0B\u6587\u9884\u7B97","AI context budget"),(0,f.jsxs)("select",{value:String(e.aiContextBudget),onChange:C=>Y("aiContextBudget",Number(C.target.value)),children:[![8e3,16e3,24e3,48e3,8e4,12e4].includes(e.aiContextBudget)&&(0,f.jsxs)("option",{value:String(e.aiContextBudget),children:[Math.round(e.aiContextBudget/1e3),"k tokens"]}),(0,f.jsx)("option",{value:"8000",children:"8k tokens"}),(0,f.jsx)("option",{value:"16000",children:"16k tokens"}),(0,f.jsx)("option",{value:"24000",children:"24k tokens"}),(0,f.jsx)("option",{value:"48000",children:"48k tokens"}),(0,f.jsx)("option",{value:"80000",children:"80k tokens"}),(0,f.jsx)("option",{value:"120000",children:"120k tokens"})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("\u6B63\u6587\u4E0E\u8BA8\u8BBA\u7FFB\u8BD1","Translation")}),(0,f.jsxs)("label",{children:[i("\u7FFB\u8BD1\u6A21\u578B","Translation model"),P(e.translationProvider,e.translationModel,(C,oe)=>c(le=>({...le,translationProvider:C,translationModel:oe})))]}),(0,f.jsxs)("label",{children:[i("\u7FFB\u8BD1\u601D\u8003\u5F3A\u5EA6","Translation reasoning effort"),(0,f.jsxs)("select",{value:e.translationReasoningEffort,onChange:C=>Y("translationReasoningEffort",C.target.value),children:[(0,f.jsx)("option",{value:"low",children:i("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,f.jsx)("option",{value:"medium",children:i("\u4E2D","Medium")}),(0,f.jsx)("option",{value:"high",children:i("\u9AD8","High")})]})]})]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("\u9605\u8BFB\u4E60\u60EF","Reading habits")}),(0,f.jsxs)("label",{children:[i("\u9ED8\u8BA4\u5217\u8868\u663E\u793A","Default list view"),(0,f.jsxs)("select",{value:e.listMode,onChange:C=>Y("listMode",C.target.value),children:[(0,f.jsx)("option",{value:"topic",children:i("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:i("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:i("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("label",{children:[i("\u9ED8\u8BA4\u4EE3\u7801\u5DEE\u5F02\u5E03\u5C40","Default diff layout"),(0,f.jsxs)("select",{value:e.diffMode,onChange:C=>Y("diffMode",C.target.value),children:[(0,f.jsx)("option",{value:"unified",children:i("\u5355\u5217\u5DEE\u5F02","Unified diff")}),(0,f.jsx)("option",{value:"split",children:i("\u53CC\u5217\u5BF9\u7167","Side-by-side diff")})]})]}),(0,f.jsxs)("label",{children:[i("\u6BCF\u6B21\u52A0\u8F7D\u90AE\u4EF6\u6570","Messages per page"),(0,f.jsx)("input",{type:"number",min:"20",max:"200",value:e.pageSize,onChange:C=>Y("pageSize",Number(C.target.value))})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.markReadOnOpen,onChange:C=>Y("markReadOnOpen",C.target.checked)}),i("\u6253\u5F00\u90AE\u4EF6\u540E\u81EA\u52A8\u6807\u8BB0\u5DF2\u8BFB","Mark messages as read when opened")]})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.hideBots,onChange:C=>Y("hideBots",C.target.checked)}),i("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.loadRemoteImages,onChange:C=>Y("loadRemoteImages",C.target.checked)}),i("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]}),(0,f.jsxs)("div",{className:"kp-settings-group",children:[(0,f.jsx)("h4",{children:i("\u4FA7\u8FB9\u680F\u5165\u53E3","Sidebar entries")}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.showLeftEntry,disabled:e.showLeftEntry&&!e.showRightEntry,onChange:C=>Y("showLeftEntry",C.target.checked)}),i("\u663E\u793A\u5DE6\u4FA7\u680F\u5165\u53E3","Show left sidebar entry")]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.showRightEntry,disabled:e.showRightEntry&&!e.showLeftEntry,onChange:C=>Y("showRightEntry",C.target.checked)}),i("\u663E\u793A\u53F3\u4FA7\u680F\u5165\u53E3","Show right sidebar entry")]}),(0,f.jsx)("p",{className:"kp-muted",children:i("\u81F3\u5C11\u4FDD\u7559\u4E00\u4E2A\u4FA7\u8FB9\u680F\u5165\u53E3\uFF0C\u907F\u514D\u9690\u85CF\u540E\u65E0\u6CD5\u6253\u5F00\u63D2\u4EF6\u754C\u9762\u3002","Keep at least one sidebar entry so the plugin UI stays reachable.")})]})]}),s==="network"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)("ul",{className:"kp-source-status",children:a.settings.watchedLists.map(C=>{let oe=a.status.cursors[C];return(0,f.jsxs)("li",{children:[(0,f.jsx)("b",{children:C})," ",(0,f.jsx)("span",{children:oe?.providerId??i("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,f.jsx)("small",{children:a.scopeErrors[C]||(oe?.updatedAt?i("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(oe.updatedAt).toLocaleString():i("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},C)})}),(0,f.jsxs)("details",{children:[(0,f.jsx)(Ue,{children:i("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[i("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,f.jsxs)("select",{value:e.primarySource,onChange:C=>Y("primarySource",C.target.value),children:[(0,f.jsx)("option",{value:"auto",children:i("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:[i("\u5907\u7528\u6765\u6E90","Fallback source"),(0,f.jsxs)("select",{value:e.fallbackSource,onChange:C=>Y("fallbackSource",C.target.value),children:[(0,f.jsx)("option",{value:"none",children:i("\u65E0","None")}),(0,f.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,f.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,f.jsxs)("label",{children:["HTTP URL",(0,f.jsx)("input",{type:"url",value:e.http.baseUrl,onChange:C=>Y("http",{...e.http,baseUrl:C.target.value})})]}),(0,f.jsxs)("label",{children:["NNTP",(0,f.jsx)("input",{value:e.nntp.host,onChange:C=>Y("nntp",{...e.nntp,host:C.target.value})})]}),(0,f.jsxs)("label",{children:[i("\u7AEF\u53E3","Port"),(0,f.jsx)("input",{type:"number",min:"1",max:"65535",value:e.nntp.port,onChange:C=>Y("nntp",{...e.nntp,port:Number(C.target.value)})})]}),(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.nntp.tls,onChange:C=>Y("nntp",{...e.nntp,tls:C.target.checked})}),"TLS"]}),(0,f.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(C=>(0,f.jsxs)("button",{disabled:ie,onClick:()=>A("lore-"+C),children:[i("\u6D4B\u8BD5 ","Test "),C.toUpperCase()]},C))}),S&&(0,f.jsx)("p",{role:"status",children:S})]})]})]}),s==="prompts"&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("label",{className:"kp-check",children:[(0,f.jsx)("input",{type:"checkbox",checked:e.showFollowUpSuggestions,onChange:C=>Y("showFollowUpSuggestions",C.target.checked)}),i("\u5728 AI \u9762\u677F\u663E\u793A\u63A8\u8350\u8FFD\u95EE","Show suggested follow-ups in the AI panel")]}),(0,f.jsx)("p",{className:"kp-muted",children:i("\u5173\u95ED\u540E\u4ECD\u53EF\u624B\u52A8\u8F93\u5165\u8FFD\u95EE\uFF0C\u53EA\u662F\u4E0D\u518D\u663E\u793A\u63A8\u8350\u8FFD\u95EE\u80F6\u56CA\u548C\u8054\u60F3\u5217\u8868\u3002","When off, you can still type follow-ups manually; suggestion chips and autocomplete are hidden.")}),(0,f.jsxs)("div",{className:"kp-prompt-add",children:[(0,f.jsx)("select",{"aria-label":i("\u8FFD\u95EE\u5206\u7C7B","Prompt category"),value:ce,onChange:C=>ne(C.target.value),children:Ne.map(C=>(0,f.jsx)("option",{value:C,children:i(...pe[C])},C))}),(0,f.jsx)("input",{value:U,maxLength:240,"aria-label":i("\u65B0\u7684\u8FFD\u95EE\u5185\u5BB9","New prompt text"),placeholder:i("\u8F93\u5165\u65B0\u7684\u8FFD\u95EE\u2026","Enter a new follow-up question\u2026"),onChange:C=>fe(C.target.value),onKeyDown:C=>{C.key==="Enter"&&!C.nativeEvent.isComposing&&U.trim()&&(C.preventDefault(),R())}}),(0,f.jsx)("button",{type:"button",disabled:!U.trim(),onClick:R,children:i("\u6DFB\u52A0","Add")})]}),(0,f.jsx)("div",{className:"kp-prompt-groups",children:Ne.map(C=>{let oe=$.filter(le=>le.scope===C);return(0,f.jsxs)("section",{className:"kp-prompt-group",children:[(0,f.jsxs)("h4",{children:[i(...pe[C]),(0,f.jsxs)("small",{children:[oe.filter(le=>le.visible).length,"/",oe.length]})]}),oe.length===0&&(0,f.jsx)("p",{className:"kp-muted",children:i("\u6682\u65E0\u9884\u8BBE","No prompts")}),oe.map(le=>(0,f.jsxs)("div",{className:"kp-prompt-row",children:[(0,f.jsx)("input",{type:"checkbox",checked:le.visible,"aria-label":i("\u663E\u793A\u8BE5\u8FFD\u95EE","Show this prompt"),onChange:ze=>G(de=>de.map(me=>me.id===le.id?{...me,visible:ze.target.checked}:me))}),(0,f.jsx)("input",{value:le.text,maxLength:240,"aria-label":i("\u8FFD\u95EE\u5185\u5BB9","Prompt text"),onChange:ze=>G(de=>de.map(me=>me.id===le.id?{...me,text:ze.target.value}:me))}),(0,f.jsx)("button",{type:"button",className:"kp-prompt-remove","data-tooltip":i("\u5220\u9664\u8FFD\u95EE","Delete prompt"),"data-tooltip-align":"end","aria-label":i("\u5220\u9664\u8FFD\u95EE\uFF1A","Delete prompt: ")+le.text,onClick:()=>G(ze=>ze.filter(de=>de.id!==le.id)),children:(0,f.jsx)(K,{name:"trash",size:14})})]},le.id))]},C)})}),(0,f.jsxs)("div",{className:"kp-prompt-actions",children:[(0,f.jsx)("span",{className:"kp-muted",children:i("\u672A\u52FE\u9009\u7684\u8FFD\u95EE\u4F1A\u4FDD\u7559\uFF0C\u4F46\u4E0D\u4F1A\u51FA\u73B0\u5728\u7EE7\u7EED\u8FFD\u95EE\u4E2D\u3002","Unchecked prompts stay saved but hidden from follow-ups.")}),(0,f.jsx)("button",{type:"button",onClick:()=>G(dn(i)),children:i("\u6062\u590D\u9ED8\u8BA4\u9884\u8BBE","Restore defaults")})]})]}),s==="storage"&&(0,f.jsx)(f.Fragment,{children:v?(0,f.jsxs)(f.Fragment,{children:[(0,f.jsxs)("button",{type:"button",className:"kp-cache-dir",disabled:J,"aria-label":i("\u5728\u6587\u4EF6\u7BA1\u7406\u5668\u4E2D\u6253\u5F00 ","Open in file manager: ")+v.dataDir,onClick:()=>{$e()},children:[(0,f.jsx)(K,{name:"files",size:14}),(0,f.jsx)("span",{children:v.dataDir})]}),(0,f.jsxs)("dl",{className:"kp-cache-stats",children:[(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,f.jsx)("dd",{children:v.mailCount})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,f.jsxs)("dd",{children:[v.rawCount," \xB7 ",rn(v.rawBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,f.jsx)("dd",{children:rn(v.parsedBytes)})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("AI \u7F13\u5B58","AI cache")}),(0,f.jsxs)("dd",{children:[v.aiCount," \xB7 ",rn(v.aiBytes)]})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u6536\u85CF","Favorites")}),(0,f.jsx)("dd",{children:v.favorites})]}),(0,f.jsxs)("div",{children:[(0,f.jsx)("dt",{children:i("\u5408\u8BA1","Total")}),(0,f.jsx)("dd",{children:rn(v.totalBytes)})]})]}),(0,f.jsxs)("div",{className:"kp-cache-actions",children:[(0,f.jsx)("button",{type:"button",disabled:!!M,onClick:()=>{ye("ai")},children:M==="ai"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,f.jsx)("button",{type:"button",disabled:!!M,onClick:()=>{ye("mails")},children:M==="mails"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,f.jsx)("button",{type:"button",className:"kp-danger",disabled:!!M,onClick:()=>{ye("all")},children:M==="all"?i("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):i("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,f.jsx)("p",{className:"kp-muted",children:i("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,f.jsx)("p",{className:"kp-muted",children:i("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),g&&(0,f.jsx)("p",{className:"kp-notice",role:"alert",children:g}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:n,children:i("\u53D6\u6D88","Cancel")}),(0,f.jsx)("button",{className:"kp-primary",onClick:T,disabled:N||!e.watchedLists.length||e.syncIntervalMinutes<1||e.syncIntervalMinutes>1440,children:i("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function ur({box:t,t:r,close:a}){let i=ln(t.draft),[n,e]=(0,Le.useState)(i.text),[c,s]=(0,Le.useState)(i.author),[p,l]=(0,Le.useState)(i.type),[d,h]=(0,Le.useState)(i.since),[u,k]=(0,Le.useState)(t.scope),[g,x]=(0,Le.useState)(t.filter),[N,I]=(0,Le.useState)(t.mode),{views:S,setViews:H}=t,[ie,Z]=(0,Le.useState)(""),[q,z]=(0,Le.useState)(""),v=bn({text:n,author:c,type:p,since:d});function m(){t.setMode(N),t.applyQuery(v),t.setScope(u),t.setFilter(g),a()}async function M(){try{let L=await ue("views.save",{name:ie,query:v||"since:1970-01-01",mode:N,scope:u,readFilter:g});we("view/"+L.view.id,{scope:u,readFilter:g,query:v}),H(cn(L.views)),Z("")}catch(L){z(he(L,r))}}return(0,f.jsxs)($t,{title:r("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),closeLabel:r("\u5173\u95ED","Close"),close:a,children:[(0,f.jsxs)("div",{className:"kp-form",children:[(0,f.jsxs)("label",{children:[r("\u663E\u793A\u65B9\u5F0F","Group by"),(0,f.jsxs)("select",{value:N,onChange:L=>I(L.target.value),children:[(0,f.jsx)("option",{value:"topic",children:r("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,f.jsx)("option",{value:"mail",children:r("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,f.jsx)("option",{value:"patch",children:r("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,f.jsxs)("details",{open:!!n,children:[(0,f.jsx)(Ue,{children:r("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,f.jsxs)("label",{children:[r("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,f.jsx)("input",{value:n,onChange:L=>e(L.target.value)})]})]}),(0,f.jsxs)("label",{children:[r("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,f.jsx)("input",{value:c,onChange:L=>s(L.target.value)})]}),(0,f.jsxs)("div",{className:"kp-two",children:[(0,f.jsxs)("label",{children:[r("\u7C7B\u578B","Type"),(0,f.jsxs)("select",{value:p,onChange:L=>l(L.target.value),children:[(0,f.jsx)("option",{value:"",children:r("\u5168\u90E8","All")}),(0,f.jsx)("option",{value:"patch",children:"Patch"}),(0,f.jsx)("option",{value:"rfc",children:"RFC"}),(0,f.jsx)("option",{value:"pull",children:"Pull request"}),(0,f.jsx)("option",{value:"discuss",children:r("\u8BA8\u8BBA","Discussion")})]})]}),(0,f.jsxs)("label",{children:[r("\u65F6\u95F4\u8303\u56F4","Date range"),(0,f.jsxs)("select",{value:d,onChange:L=>h(L.target.value),children:[(0,f.jsx)("option",{value:"",children:r("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(L=>(0,f.jsx)("option",{value:L+"d",children:r("\u8FC7\u53BB "+L+" \u5929","Last "+L+" days")},L))]})]})]}),(0,f.jsxs)("details",{children:[(0,f.jsxs)(Ue,{children:[r("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",S.length]}),!S.length&&(0,f.jsx)("p",{className:"kp-muted",children:r("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,f.jsx)("ul",{className:"kp-subscriptions",children:S.map(L=>(0,f.jsxs)("li",{children:[(0,f.jsx)("button",{onClick:()=>{let J=ln(L.query);e(J.text),s(J.author),l(J.type),h(J.since),k(L.scope??""),x(L.readFilter??"all"),L.mode&&I(L.mode)},children:L.name}),(0,f.jsx)("button",{"data-tooltip":r("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":r("\u5220\u9664\u89C6\u56FE ","Delete view ")+L.name,onClick:async()=>{try{let J=await ue("views.remove",{id:L.id});H(cn(J.views)),we("view/"+L.id,{})}catch(J){z(he(J,r))}},children:(0,f.jsx)(K,{name:"trash",size:14})})]},L.id))}),(0,f.jsxs)("label",{children:[r("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,f.jsxs)("span",{className:"kp-input-pair",children:[(0,f.jsx)("input",{value:ie,placeholder:r("\u89C6\u56FE\u540D\u79F0","View name"),onChange:L=>Z(L.target.value)}),(0,f.jsx)("button",{onClick:M,disabled:!ie.trim(),children:r("\u4FDD\u5B58","Save")})]})]})]}),q&&(0,f.jsx)("p",{className:"kp-notice",children:q})]}),(0,f.jsxs)("footer",{children:[(0,f.jsx)("button",{onClick:()=>{e(""),s(""),l(""),h(""),I("topic"),k(""),x("all")},children:r("\u91CD\u7F6E","Reset")}),(0,f.jsx)("button",{className:"kp-primary",onClick:m,children:r("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var st=require("react");function Pn(t,r=Date.now()){if(!Number.isSafeInteger(t)||t<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,r-t*864e5),to:r}}var mi=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Qt(t){return[...new Set((t.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(r=>!mi.has(r)&&!/^v?\d+$/.test(r)))]}function mr(t,r){let a=new Set(Qt([t.baseSubject,t.excerpt,...t.files??[]].join(" "))),i=r.flatMap(Qt).filter(e=>a.has(e)),n=(t.files??[]).map(e=>e.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Qt);return[...new Set([...i.slice(0,3),...n.slice(0,2),...Qt(t.baseSubject)])].slice(0,7)}function fr(t,r,a,i,n,e){let{from:c,to:s}=Pn(i,n),p=t.id.toLowerCase(),l=new Set([p,...(t.references||[]).map(k=>k.toLowerCase()),...t.inReplyTo?[t.inReplyTo.toLowerCase()]:[]]),d=new Set(t.files||[]),h=new Set(Qt(t.baseSubject)),u=new Map;for(let k of r){let g=k.id.toLowerCase();if(!g||g===p||!Number.isFinite(k.date)||k.date<c||k.date>s)continue;let x=new Set(Qt(k.baseSubject+" "+(k.excerpt||""))),N=[...h].filter(Z=>x.has(Z)).length,I=e.filter(Z=>x.has(Z)),S=a.get(g);if(!S&&[...k.references||[],k.inReplyTo||"",k.id].some(Z=>l.has(Z.toLowerCase()))&&(S="thread"),!S&&t.seriesKey&&t.seriesKey===k.seriesKey&&(S="series"),!S&&k.files?.some(Z=>d.has(Z))&&(S="files"),!S&&h.size&&t.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(S="subject"),!S&&(N>=2||I.some(Z=>/[_\d]/.test(Z))&&(N||I.length>=2))&&(S="terms"),!S)continue;let H={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[S]+Math.min(N,8),ie=u.get(g);(!ie||ie.score<H||ie.score===H&&!ie.source.mail.excerpt&&k.excerpt)&&u.set(g,{source:{mail:k,reason:S},score:H})}return[...u.values()].sort((k,g)=>g.score-k.score||g.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(g.source.mail.id)).map(k=>k.source)}var Me=require("react");function wt(t){return t.trim().replace(/^<+|>+$/g,"").toLowerCase()}function Gt(t){let r;try{r=new URL(t)}catch{return}if(r.protocol!=="https:"&&r.protocol!=="http:"||r.hostname!=="lore.kernel.org")return;let a=r.pathname.split("/").filter(Boolean);if(a.length<2)return;a.shift(),a[a.length-1]?.toLowerCase()==="raw"&&a.pop();let i="";try{i=decodeURIComponent(a.join("/"))}catch{return}let n=i.replace(/\/+$/g,"").trim().replace(/^<+|>+$/g,"").trim();if(n==="")return;let e=/^#([pl])(\d+)/i.exec(r.hash);return{id:n,...e?{anchor:{kind:e[1].toUpperCase(),value:Number(e[2])}}:{}}}function fi(t){let r=t.trim();if(/^https?:\/\//i.test(r)||/^mailto:/i.test(r))return r}function hi(t){return/^(?:source|sources|src|ref|reference|link|links?|来源|原文|链接|邮件|参考)(?:\s*\d+)?$/i.test(t.trim())}function hr(t){return t.anchor?.kind==="P"?`P${t.anchor.value}`:t.anchor?.kind==="L"?`L${t.anchor.value}`:"\u2197"}function Pt(t,r="",a={}){let i=[],n=t,e=0,c,s=l=>{l!==""&&(i.push(l),l.trim()!==""&&(c=void 0))},p=()=>{let l=i[i.length-1];if(typeof l!="string")return;let d=l.replace(/\s+$/,"");d===""?i.pop():i[i.length-1]=d};for(;n.length>0;){let l=/`([^`]+)`/.exec(n),d=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(n),h=/\*\*([^*]+)\*\*/.exec(n),u=/(?:^|[^*])\*([^*\n]+)\*/.exec(n),k=[];if(l&&k.push({start:l.index,len:l[0].length,type:"code",match:l}),d&&k.push({start:d.index,len:d[0].length,type:"link",match:d}),h&&k.push({start:h.index,len:h[0].length,type:"bold",match:h}),u){let N=u[0].startsWith("*")?u.index:u.index+1,I=u[0].replace(/^[^*]/,"");k.push({start:N,len:I.length,type:"italic",match:{...u,0:I}})}if(k.length===0){s(n);break}k.sort((N,I)=>N.start-I.start||N.len-I.len);let g=k[0];s(n.slice(0,g.start));let x=`${r}-${e++}`;if(g.type==="code")i.push((0,Me.createElement)("code",{key:x},g.match[1])),c=void 0;else if(g.type==="link"){let N=fi(g.match[2]);if(N!==void 0){let I=a.enabled?Gt(N):void 0;I&&hi(g.match[1])?c!==N&&(p(),i.push((0,Me.createElement)("a",{key:x,href:N,target:"_blank",rel:"noopener noreferrer nofollow",className:"kp-citation","data-tooltip":a.title?.(I)??hr(I),"aria-label":a.title?.(I)??N},hr(I))),c=N):(i.push((0,Me.createElement)("a",{key:x,href:N,target:"_blank",rel:"noopener noreferrer nofollow"},...Pt(g.match[1],x,a))),c=void 0)}else i.push(g.match[1])}else g.type==="bold"?(i.push((0,Me.createElement)("strong",{key:x},...Pt(g.match[1],x,a))),c=void 0):g.type==="italic"&&(i.push((0,Me.createElement)("em",{key:x},...Pt(g.match[1],x,a))),c=void 0);n=n.slice(g.start+g.len)}return i}function In(t,r={}){let a=t.replace(/\r\n?/g,`
`).split(`
`),i=[],n=0,e=0;for(;n<a.length;){let c=a[n];if(c.trim()===""){n+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(c.trim());if(s!==null){let h=[];for(n+=1;n<a.length&&!/^```\s*$/.test(a[n].trim());)h.push(a[n]),n+=1;n<a.length&&(n+=1),i.push((0,Me.createElement)("pre",{key:`code-${e++}`},(0,Me.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},h.join(`
`))));continue}let p=/^(#{1,6})\s+(.*)$/.exec(c);if(p!==null){i.push((0,Me.createElement)(`h${p[1].length}`,{key:`h-${e++}`},...Pt(p[2],`h${e}`,r))),n+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(c)){i.push((0,Me.createElement)("hr",{key:`hr-${e++}`})),n+=1;continue}if(/^>\s?/.test(c)){let h=[];for(;n<a.length&&/^>\s?/.test(a[n]);)h.push(a[n].replace(/^>\s?/,"")),n+=1;i.push((0,Me.createElement)("blockquote",{key:`q-${e++}`},...In(h.join(`
`),r)));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(c)){let h=/^\s*\d+[.)]\s+/.test(c),u=[];for(;n<a.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[n]);){let k=a[n].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),g=`li-${e++}`,x=[];for(n+=1;n<a.length&&/^\s{2,}/.test(a[n])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(a[n]);)x.push(a[n].replace(/^\s{2,}/,"")),n+=1;u.push((0,Me.createElement)("li",{key:g},...Pt(k,g,r),...x.length>0?[(0,Me.createElement)(Me.Fragment,{key:`${g}-n`},...In(x.join(`
`),r))]:[]))}i.push((0,Me.createElement)(h?"ol":"ul",{key:`list-${e++}`},...u));continue}if(/^\s*\|.*\|\s*$/.test(c)&&n+1<a.length&&/^\s*\|[\s:|-]+\|\s*$/.test(a[n+1])){let h=c.trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());n+=2;let u=[];for(;n<a.length&&/^\s*\|.*\|\s*$/.test(a[n]);){let k=a[n].trim().replace(/^\||\|$/g,"").split("|").map(g=>g.trim());u.push((0,Me.createElement)("tr",{key:`tr-${e++}`},...k.map((g,x)=>(0,Me.createElement)("td",{key:x},...Pt(g,`td-${e}-${x}`,r))))),n+=1}i.push((0,Me.createElement)("table",{key:`table-${e++}`},(0,Me.createElement)("thead",null,(0,Me.createElement)("tr",null,...h.map((k,g)=>(0,Me.createElement)("th",{key:g},...Pt(k,`th-${g}`,r))))),(0,Me.createElement)("tbody",null,...u)));continue}let l=[];for(;n<a.length&&a[n].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(a[n]);)l.push(a[n]),n+=1;l.length||l.push(a[n++]);let d=`p-${e++}`;i.push((0,Me.createElement)("p",{key:d},...Pt(l.join(`
`),d,r)))}return i}function vn({text:t,className:r="",citations:a=!1,citationTitle:i}){return t?(0,Me.createElement)("div",{className:`lr-md ${r}`.trim()},...In(t,{enabled:a,title:i})):null}var Ee=require("react/jsx-runtime"),gr={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function kr({data:t,lists:r,language:a,locale:i,budget:n,t:e,open:c}){let[s,p]=(0,st.useState)(()=>String(Ae("timeline-days",7))),[l,d]=(0,st.useState)(!1),[h,u]=(0,st.useState)(""),[k,g]=(0,st.useState)(""),[x,N]=(0,st.useState)([]),[I,S]=(0,st.useState)(0),[H,ie]=(0,st.useState)([]),[Z,q]=(0,st.useState)(""),[z,v]=(0,st.useState)(""),m=(0,st.useRef)();(0,st.useEffect)(()=>()=>m.current?.abort(),[]);let M=Number(s),L=Number.isSafeInteger(M)&&M>=1;async function J(){if(!L||m.current)return;let $=new AbortController;m.current=$;let G=Date.now(),ce=Pn(M,G),ne=t.mail??t.summary,U=[...new Set([ne.list,...r].filter(Boolean))],fe=new Map,pe=[];function Ne(W,T){for(let A of W)fe.set(A.id.toLowerCase(),T),pe.push(A)}function P(W){$.signal.aborted||N(T=>[...T,W])}function Y(){$.signal.throwIfAborted()}async function R(W,T){let A="";if(await _t(W,{onDelta:ye=>{$.signal.aborted||T(ye)},onError:ye=>{A=ye.message||e("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},$.signal),Y(),A)throw Error(A)}we("timeline-days",M),d(!0),u(e("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),q(""),ie([]),S(0),N([]),g(""),v(Mt(ce.from,i)+" \u2014 "+Mt(ce.to,i));try{Ne(t.thread?.flat.map(te=>te.summary)??[],"thread"),Ne(t.seriesParts??[],"series");for(let te of t.revisions?.items??[])fe.set(te.id.toLowerCase(),"revision"),pe.push({...ne,id:te.id,date:te.date,subject:te.subject,baseSubject:te.subject,fromName:te.author,excerpt:void 0,files:void 0});let W="";try{await R({mailId:ne.id,language:a,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},te=>{W+=te})}catch{Y(),P(e("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let T=[];try{let te=JSON.parse(W.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(te)&&(T=te.filter(se=>typeof se=="string"))}catch{}let A=mr(ne,T),ye="since:"+new Date(ce.from).toISOString().slice(0,10),$e=A.map(te=>"subject:"+te),C=[...$e,...(ne.files||[]).slice(0,3).map(te=>'path:"'+te.replace(/["()]/g," ")+'"')],oe=te=>te.map(se=>"("+ye+" "+se+")").join(" OR ");if(u(e("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),C.length)try{let te;for(let se=0;se<3;se++){let ke=await ue("list.query",{mode:"mail",limit:200,query:oe(C),cursor:te,includeNew:!0,loadOlder:!1},$.signal);Y();for(let xe of ke.items)xe.kind==="mail"&&pe.push(xe.summary);if(ke.items.length<200||!ke.nextCursor||te===ke.nextCursor)break;te=ke.nextCursor}}catch(te){Y(),P(e("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+he(te,e))}try{let te=t.thread?.source==="remote-thread"?{thread:t.thread,error:void 0}:await ue("thread.load",{id:ne.id,fetchRemote:!0},$.signal);Y(),Ne(te.thread?.flat.map(se=>se.summary)??[],"thread"),te.error&&P(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+te.error)}catch(te){Y(),P(e("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+he(te,e))}if($e.length)for(let te of U){u(e("\u6B63\u5728\u68C0\u7D22 ","Searching ")+te+"\u2026");try{let se=0;for(let ke=0;ke<2;ke++){let xe=await ue("search.remote",{lists:[te],query:oe($e),limit:100,offset:se},$.signal);if(Y(),pe.push(...xe.items.map(Ge=>Ge.summary)),xe.error){P(te+" \xB7 "+xe.error);break}if(xe.nextOffset===void 0||xe.nextOffset<=se)break;ke===1&&P(te+" \xB7 "+e("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),se=xe.nextOffset}}catch(se){Y(),P(te+" \xB7 "+he(se,e))}}Y();let le=fr(ne,pe,fe,M,G,A);S(le.length);for(let te of le.filter(se=>!se.mail.excerpt?.trim()).slice(0,4))try{let se=await at({id:te.mail.id,fetch:!0},$.signal);if(Y(),se.mail){let ke=se.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(xe=>!/^>|^Signed-off-by:|^-- $/.test(xe)).join(" ").trim();te.mail={...te.mail,excerpt:ke.slice(0,350)}}}catch{Y()}let ze=Math.min(19e3,Math.floor((n||24e3)*.24)),de=0,me=[],rt=te=>JSON.stringify({date:new Date(te.mail.date).toISOString(),id:te.mail.id,from:te.mail.fromName,subject:te.mail.subject,relation:te.reason,excerpt:(te.mail.excerpt||"").slice(0,350)});for(let te of le){let se=rt(te).length+1;if(!(se+de>ze)&&(me.push(te),de+=se,me.length===16))break}if(me.sort((te,se)=>te.mail.date-se.mail.date||te.mail.id.localeCompare(se.mail.id)),ie(me),!me.length){u(e("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(e("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await R({mailId:ne.id,action:"custom",scope:"selection",language:a,selectionText:me.map(rt).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(ce.from).toISOString()+" to "+new Date(G).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},te=>q(se=>se+te)),u("")}catch(W){$.signal.aborted||(g(he(W,e)),u(""))}finally{m.current===$&&(m.current=void 0,$.signal.aborted||d(!1))}}function Q(){m.current?.abort(),m.current=void 0,d(!1),u(e("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Ee.jsxs)("section",{className:"kp-timeline",children:[(0,Ee.jsxs)("form",{className:"kp-tools",onSubmit:$=>{$.preventDefault(),J()},children:[(0,Ee.jsxs)("label",{children:[e("\u6700\u8FD1","Last")," ",(0,Ee.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:l,value:s,"aria-label":e("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:$=>p($.target.value)})," ",e("\u5929","days")]}),(0,Ee.jsxs)("button",{type:"submit",disabled:l||!L,children:[(0,Ee.jsx)(K,{name:"search"}),e("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),l&&(0,Ee.jsx)("button",{type:"button",onClick:Q,children:e("\u505C\u6B62","Stop")})]}),(0,Ee.jsx)("small",{children:z||e("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Ee.jsx)("p",{role:"status",children:h}),k&&(0,Ee.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!x.length&&(0,Ee.jsxs)("details",{children:[(0,Ee.jsxs)(Ue,{children:[e("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",x.length,")"]}),x.map(($,G)=>(0,Ee.jsx)("p",{children:$},G))]}),Z&&(0,Ee.jsx)("div",{onClick:$=>{let G=$.target.closest("a");if(!G)return;let ce=Gt(G.href);if(!ce)return;let ne=wt(ce.id),U=H.find(fe=>wt(fe.mail.id)===ne);U&&($.preventDefault(),c(U.mail.id,U.mail.subject))},children:(0,Ee.jsx)(vn,{text:Z,citations:!0,citationTitle:()=>e("\u6253\u5F00\u6765\u6E90\u90AE\u4EF6","Open source mail")})}),!!H.length&&(0,Ee.jsxs)("div",{className:"kp-related",children:[(0,Ee.jsxs)("h4",{children:[e("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",H.length," / ",I]}),H.map(({mail:$,reason:G})=>(0,Ee.jsxs)("button",{onClick:()=>c($.id,$.baseSubject),children:[(0,Ee.jsx)("time",{children:Mt($.date,i)}),(0,Ee.jsx)("span",{children:$.baseSubject}),(0,Ee.jsx)("small",{children:e(gr[G][0],gr[G][1])})]},$.id))]})]})}var ge=require("react");var ki=/^\s+\S.*\|\s+(?:Bin\s+)?\d+(?:\.\d+)?(?:\s+[+-]+)?\s*$/,bi=/^\s*\d+\s+files?\s+changed/,vi=/^\s*(?:create|delete) mode \d{6}\s+\S+/;function br(t){return ki.test(t)||bi.test(t)||vi.test(t)}function It(t){let r=t.bodyText.replace(/\r\n?/g,`
`),i=(t.patch.files.length?r.split(/^(?:diff --git |--- a\/)/m)[0]:r).split(`
`),n=[];for(let e=0;e<i.length;){if(!i[e].trim()||/^---\s*$/.test(i[e])){e++;continue}let c=i[e];if(/^--\s*$/.test(c)){n.push({kind:"signature",text:i.slice(e+1).join(`
`).trim()});break}let s="prose";/^>/.test(c)?s="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(c)?s="signature":br(c)?s="code":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(c.trim())?s="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(c)?s="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(c)&&(s="code");let p=e++;for(;e<i.length&&i[e].trim();){let l=i[e];if(/^---?\s*$/.test(l)||s==="quote"!==/^>/.test(l)||s==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(l)||s==="prose"&&br(l)||s==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(l))break;e++}n.push({kind:s,text:i.slice(p,e).join(`
`)})}return n}var lt=require("react");var xi=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),yi=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),wi={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function An(t,r=!0){let a=t.trim().toLowerCase();return!!(a.startsWith("http://")||a.startsWith("https://")||r&&a.startsWith("mailto:"))}function vr(t,r){let a=0,i=0;if(!t)return{html:"",blockedImages:0,totalImages:0};let n;try{n=new DOMParser().parseFromString(t,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let e=document.implementation.createHTMLDocument("sanitized"),c=(p,l)=>{if(p.nodeType===Node.TEXT_NODE){l.appendChild(e.createTextNode(p.textContent??""));return}if(p.nodeType!==Node.ELEMENT_NODE)return;let d=p,h=d.tagName.toLowerCase();if(yi.has(h))return;if(h==="img"){i+=1;let g=d.getAttribute("src")??"",x=d.getAttribute("alt")??"",N=/^https?:\/\//i.test(g.trim());if(!r.allowRemoteImages||!An(g,!1)||!N){a+=1;let S=e.createElement("span");S.setAttribute("class","lr-img-blocked"),S.textContent=r.blockedLabel(x),l.appendChild(S);return}let I=e.createElement("img");I.setAttribute("src",g.trim()),I.setAttribute("alt",x.slice(0,200)),I.setAttribute("loading","lazy"),I.setAttribute("referrerpolicy","no-referrer"),l.appendChild(I);return}if(!xi.has(h)){for(let g of Array.from(d.childNodes))c(g,l);return}let u=e.createElement(h),k=wi[h];if(k!==void 0)for(let g of Array.from(d.attributes)){let x=g.name.toLowerCase();if(!x.startsWith("on")&&k.has(x)){if(x==="href"||x==="src"){h==="a"&&An(g.value,!0)&&u.setAttribute("href",g.value.trim()),h==="img"&&An(g.value,!1)&&u.setAttribute("src",g.value.trim());continue}if(x==="colspan"||x==="rowspan"||x==="span"||x==="start"){let N=Number(g.value);Number.isFinite(N)&&N>=1&&N<=100&&u.setAttribute(x,String(Math.floor(N)));continue}u.setAttribute(x,g.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let g of Array.from(d.childNodes))c(g,u);l.appendChild(u)},s=n.body;if(s!==null)for(let p of Array.from(s.childNodes))c(p,e.body);return{html:e.body?.innerHTML??"",blockedImages:a,totalImages:i}}var B=require("react/jsx-runtime");function pn(t){return t.split(/(https?:\/\/[^\s<>"\]]+)/g).map((r,a)=>{if(!/^https?:\/\//.test(r))return r;let i=r.replace(/[.,;]+$/,"");return(0,B.jsxs)("span",{children:[(0,B.jsx)("a",{href:i,target:"_blank",rel:"noopener noreferrer",children:i}),r.slice(i.length)]},a)})}function Ci({text:t}){let r=new Map,a,i;return(0,B.jsx)("pre",{className:"kp-quoted-text",children:t.split(`
`).map((n,e)=>{let c=n.match(/^(?:> ?)+/)?.[0]||"",s=c.split(">").length-1,p=n.slice(c.length);for(let u of r.keys())u>s&&r.delete(u);a!==void 0&&s<a&&(a=void 0),/^--\s*$/.test(p)&&(a=s),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(p)&&(i=s),i!==void 0&&(s<i||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(p))&&(i=void 0);let l=p.trimStart().match(/^(`{3,}|~{3,})/)?.[1],d=r.get(s);d&&p.trim().startsWith(d)?r.delete(s):!d&&l&&r.set(s,l);let h=!!(d||l)||a!==void 0||i!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(p)||/[;{}]\s*$/.test(p);return(0,B.jsxs)(lt.Fragment,{children:[e>0&&`
`,c,h?(0,B.jsx)("span",{translate:"no",children:pn(p)}):p.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,B.jsx)("code",{children:u},k):(0,B.jsx)(lt.Fragment,{children:pn(u)},k))]},e)})})}function xr({mail:t,images:r,t:a,matches:i}){let n=(0,lt.useMemo)(()=>t.bodyFormat==="html"&&t.bodyHtml?vr(t.bodyHtml,{allowRemoteImages:r,blockedLabel:()=>a("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[t,r,a]);return n?(0,B.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:n}}):(0,B.jsx)("div",{className:"kp-prose",children:It(t).map((e,c)=>{let s=pn(e.text);return e.kind==="quote"||e.kind==="signature"?(0,B.jsxs)("details",{"data-paragraph":c,className:"kp-fold",children:[(0,B.jsx)(Ue,{children:e.kind==="quote"?a("\u5F15\u7528\u90AE\u4EF6","Quoted message"):a("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),e.kind==="quote"&&(0,B.jsx)("div",{className:"kp-review-slot","data-slot":c,translate:"no",children:i?.map((p,l)=>p.index===c&&(0,B.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":l,children:[(0,B.jsx)(K,{name:"diff",size:13})," ",a("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",p.location.path,":",p.location.line]},l))}),e.kind==="quote"?(0,B.jsx)(Ci,{text:e.text}):(0,B.jsx)("pre",{children:s})]},c):e.kind==="code"?(0,B.jsx)("pre",{"data-paragraph":c,children:s},c):e.kind==="list"?(0,B.jsx)("ul",{"data-paragraph":c,children:e.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((p,l)=>(0,B.jsx)("li",{children:pn(p.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},l))},c):e.kind==="changelog"?(0,B.jsx)("blockquote",{"data-paragraph":c,"data-change-note":!0,children:s},c):(0,B.jsx)("p",{"data-paragraph":c,children:pn(e.text.replace(/\n/g," "))},c)})})}function yr({mail:t,parts:r,select:a,showFile:i,t:n}){let[e,c]=(0,lt.useState)(!1),[s,p]=(0,lt.useState)(!1),[l,d]=(0,lt.useState)(),[h,u]=(0,lt.useState)(!1),[k,g]=(0,lt.useState)(""),x=r.findIndex(v=>v.id===t.id),N=t.patch.files,I=Math.max(1,...N.map(v=>v.additions+v.deletions));(0,lt.useEffect)(()=>{if(r.length<=1)return;let v=new AbortController;return u(!0),g(""),ue("series.review",{id:t.id},v.signal).then(m=>{v.signal.aborted||d(m)}).catch(m=>{v.signal.aborted||g(he(m,n))}).finally(()=>{v.signal.aborted||u(!1)}),()=>v.abort()},[t.id,r.length,n]);async function S(){u(!0),g("");try{d(await ue("series.review",{id:t.id,fetch:!0}))}catch(v){g(he(v,n))}finally{u(!1)}}let H=new Map((l?.parts??[]).map(v=>[v.id,v])),ie=r.filter(v=>!v.isCover),Z=ie.length>0?ie:r,q=v=>Z.filter(m=>(H.get(m.id)?.[v].length??0)>0).length,z=v=>{let m=H.get(v);return m===void 0?"":[m.reviewedBy.length>0?`Reviewed-by: ${m.reviewedBy.join(", ")}`:"",m.ackedBy.length>0?`Acked-by: ${m.ackedBy.join(", ")}`:"",m.testedBy.length>0?`Tested-by: ${m.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,B.jsxs)(B.Fragment,{children:[r.length>1&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(Ue,{children:[(0,B.jsx)(K,{name:"envelope"}),n("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,B.jsx)("small",{children:r.length})]}),(0,B.jsxs)("div",{className:"kp-series-nav",children:[n("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,x+1)," / ",r.length,(0,B.jsx)("span",{className:"kp-flex"}),[[-1,n("\u4E0A\u4E00\u5C01","Previous")],[1,n("\u4E0B\u4E00\u5C01","Next")]].map(([v,m])=>{let M=r[x+Number(v)];return(0,B.jsx)("button",{disabled:!M,onClick:()=>a(M),children:m},v)})]}),(0,B.jsx)("div",{className:"kp-series-review",role:"status",children:l?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[n("\u5DF2\u8BC4\u5BA1","Reviewed")," ",q("reviewedBy"),"/",Z.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[n("\u5DF2\u786E\u8BA4","Acked")," ",q("ackedBy"),"/",Z.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[n("\u5DF2\u6D4B\u8BD5","Tested")," ",q("testedBy"),"/",Z.length]}),l.missing>0&&(0,B.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{S()},children:h?n("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):n(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${l.missing}\uFF09`,`Load missing (${l.missing})`)}),k&&(0,B.jsx)("span",{role:"alert",children:k})]}):h?(0,B.jsx)("span",{children:n("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,B.jsx)("span",{role:"alert",children:k}):null}),r.map((v,m)=>(0,B.jsx)(yt,{open:e||r.length<=5||m===0||Math.abs(m-Math.max(x,1))<=1,children:(0,B.jsxs)("button",{disabled:v.id===t.id,onClick:()=>a(v),children:[(0,B.jsx)("code",{children:v.isCover?"00":String(v.patchIndex??"\u2013").padStart(2,"0")}),(0,B.jsx)("span",{children:v.baseSubject}),H.get(v.id)&&(0,B.jsxs)("span",{className:"kp-review-tags",title:z(v.id),children:[(H.get(v.id)?.reviewedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"reviewed",children:["R",H.get(v.id).reviewedBy.length]}),(H.get(v.id)?.ackedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"acked",children:["A",H.get(v.id).ackedBy.length]}),(H.get(v.id)?.testedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"tested",children:["T",H.get(v.id).testedBy.length]})]}),(0,B.jsx)(K,{name:"right",size:12})]})},v.id)),r.length>5&&(0,B.jsx)(an,{expanded:e,onClick:()=>c(!e),children:e?n("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):n("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),(0,B.jsx)(Li,{mail:t,t:n}),N.length>0&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(Ue,{children:[(0,B.jsx)(K,{name:"files"}),n("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,B.jsxs)("small",{children:[N.length," \xB7 +",t.patch.additions," \u2212",t.patch.deletions]})]}),N.map((v,m)=>(0,B.jsx)(yt,{open:s||m<5,children:(0,B.jsxs)("button",{onClick:()=>i(v.path),children:[(0,B.jsx)("span",{className:"kp-path",children:v.path}),(0,B.jsxs)("small",{className:"kp-plus",children:["+",v.additions]}),(0,B.jsxs)("small",{className:"kp-minus",children:["\u2212",v.deletions]}),(0,B.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,B.jsx)("i",{style:{width:100*v.additions/I+"%"}}),(0,B.jsx)("b",{style:{width:100*v.deletions/I+"%"}})]})]})},v.path)),N.length>5&&(0,B.jsx)(an,{expanded:s,onClick:()=>p(!s),children:s?n("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):n("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}function Li({mail:t,t:r}){let[a,i]=(0,lt.useState)(""),n=t.patch?.trailers??{},e=n["Base-commit"]??n["base-commit"]??[],c=n["Prerequisite-patch-id"]??n["prerequisite-patch-id"]??[],s=n["Change-Id"]??n["change-id"]??[],p=n.Fixes??[],l=n.Link??[];if(e.length+c.length+s.length+p.length+l.length===0)return null;async function d(u,k){await ot(k)&&(i(u),window.setTimeout(()=>i(x=>x===u?"":x),1500))}let h=(u,k,g,x=!0)=>(0,B.jsxs)("div",{className:"kp-meta-row",children:[(0,B.jsx)("dt",{children:u}),(0,B.jsx)("dd",{className:x?"kp-meta-mono":void 0,children:g??k}),x&&(0,B.jsx)("button",{type:"button",className:"kp-btn kp-copy-inline",onClick:()=>{d(u+k,k)},children:a===u+k?r("\u5DF2\u590D\u5236","Copied"):r("\u590D\u5236","Copy")})]},u+k);return(0,B.jsxs)("details",{open:!0,className:"kp-attachment kp-patch-meta",children:[(0,B.jsxs)(Ue,{children:[(0,B.jsx)(K,{name:"patch"}),r("\u63D0\u4EA4\u57FA\u7EBF\u4E0E\u4F9D\u8D56","Base and dependencies")]}),(0,B.jsxs)("dl",{className:"kp-meta-list",children:[e.map(u=>h(r("\u57FA\u7EBF\u63D0\u4EA4","Base commit"),u,u.slice(0,16))),c.map((u,k)=>h(r("\u4F9D\u8D56\u8865\u4E01 ","Prerequisite ")+(k+1),u,u.length>20?u.slice(0,20)+"\u2026":u)),s.map(u=>h(r("\u53D8\u66F4\u6807\u8BC6","Change-Id"),u)),p.map((u,k)=>h(r("\u4FEE\u590D\u63D0\u4EA4","Fixes")+(p.length>1?" "+(k+1):""),u,u.slice(0,24))),l.map((u,k)=>(0,B.jsxs)("div",{className:"kp-meta-row",children:[(0,B.jsx)("dt",{children:r("\u94FE\u63A5","Link")}),(0,B.jsx)("dd",{children:(0,B.jsx)("a",{href:u,target:"_blank",rel:"noopener noreferrer",children:u})})]},"link"+k))]})]})}var Pe=require("react");var un=class{diff(r,a,i={}){let n;typeof i=="function"?(n=i,i={}):"callback"in i&&(n=i.callback);let e=this.castInput(r,i),c=this.castInput(a,i),s=this.removeEmpty(this.tokenize(e,i)),p=this.removeEmpty(this.tokenize(c,i));return this.diffWithOptionsObj(s,p,i,n)}diffWithOptionsObj(r,a,i,n){var e;let c=S=>{if(S=this.postProcess(S,i),n){setTimeout(function(){n(S)},0);return}else return S},s=a.length,p=r.length,l=1,d=s+p;i.maxEditLength!=null&&(d=Math.min(d,i.maxEditLength));let h=(e=i.timeout)!==null&&e!==void 0?e:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],g=this.extractCommon(k[0],a,r,0,i);if(k[0].oldPos+1>=p&&g+1>=s)return c(this.buildValues(k[0].lastComponent,a,r));let x=-1/0,N=1/0,I=()=>{for(let S=Math.max(x,-l);S<=Math.min(N,l);S+=2){let H,ie=k[S-1],Z=k[S+1];ie&&(k[S-1]=void 0);let q=!1;if(Z){let v=Z.oldPos-S;q=Z&&0<=v&&v<s}let z=ie&&ie.oldPos+1<p;if(!q&&!z){k[S]=void 0;continue}if(!z||q&&ie.oldPos<Z.oldPos?H=this.addToPath(Z,!0,!1,0,i):H=this.addToPath(ie,!1,!0,1,i),g=this.extractCommon(H,a,r,S,i),H.oldPos+1>=p&&g+1>=s)return c(this.buildValues(H.lastComponent,a,r))||!0;k[S]=H,H.oldPos+1>=p&&(N=Math.min(N,S-1)),g+1>=s&&(x=Math.max(x,S+1))}l++};if(n)(function S(){setTimeout(function(){if(l>d||Date.now()>u)return n(void 0);I()||S()},0)})();else for(;l<=d&&Date.now()<=u;){let S=I();if(S)return S}}addToPath(r,a,i,n,e){let c=r.lastComponent;return c&&!e.oneChangePerToken&&c.added===a&&c.removed===i?{oldPos:r.oldPos+n,lastComponent:{count:c.count+1,added:a,removed:i,previousComponent:c.previousComponent}}:{oldPos:r.oldPos+n,lastComponent:{count:1,added:a,removed:i,previousComponent:c}}}extractCommon(r,a,i,n,e){let c=a.length,s=i.length,p=r.oldPos,l=p-n,d=0;for(;l+1<c&&p+1<s&&this.equals(i[p+1],a[l+1],e);)l++,p++,d++,e.oneChangePerToken&&(r.lastComponent={count:1,previousComponent:r.lastComponent,added:!1,removed:!1});return d&&!e.oneChangePerToken&&(r.lastComponent={count:d,previousComponent:r.lastComponent,added:!1,removed:!1}),r.oldPos=p,l}equals(r,a,i){return i.comparator?i.comparator(r,a):r===a||!!i.ignoreCase&&r.toLowerCase()===a.toLowerCase()}removeEmpty(r){let a=[];for(let i=0;i<r.length;i++)r[i]&&a.push(r[i]);return a}castInput(r,a){return r}tokenize(r,a){return Array.from(r)}join(r){return r.join("")}postProcess(r,a){return r}get useLongestToken(){return!1}buildValues(r,a,i){let n=[],e;for(;r;)n.push(r),e=r.previousComponent,delete r.previousComponent,r=e;n.reverse();let c=n.length,s=0,p=0,l=0;for(;s<c;s++){let d=n[s];if(d.removed)d.value=this.join(i.slice(l,l+d.count)),l+=d.count;else{if(!d.added&&this.useLongestToken){let h=a.slice(p,p+d.count);h=h.map(function(u,k){let g=i[l+k];return g.length>u.length?g:u}),d.value=this.join(h)}else d.value=this.join(a.slice(p,p+d.count));p+=d.count,d.added||(l+=d.count)}}return n}};var zn=class extends un{constructor(){super(...arguments),this.tokenize=Ni}equals(r,a,i){return i.ignoreWhitespace?((!i.newlineIsToken||!r.includes(`
`))&&(r=r.trim()),(!i.newlineIsToken||!a.includes(`
`))&&(a=a.trim())):i.ignoreNewlineAtEof&&!i.newlineIsToken&&(r.endsWith(`
`)&&(r=r.slice(0,-1)),a.endsWith(`
`)&&(a=a.slice(0,-1))),super.equals(r,a,i)}},wr=new zn;function jn(t,r,a){return wr.diff(t,r,a)}function Ni(t,r){r.stripTrailingCr&&(t=t.replace(/\r\n/g,`
`));let a=[],i=t.split(/(\n|\r\n)/);i[i.length-1]||i.pop();for(let n=0;n<i.length;n++){let e=i[n];n%2&&!r.newlineIsToken?a[a.length-1]+=e:a.push(e)}return a}function Fn(t){let r=t.split(`
`);return r.length>0&&r[r.length-1]===""&&r.pop(),r}function Cr(t){let r=[],a=1,i=1,n=[],e=[],c=()=>{let s=Math.max(n.length,e.length);for(let p=0;p<s;p+=1){let l={};n[p]&&(l.left=n[p]),e[p]&&(l.right=e[p]),r.push(l)}n=[],e=[]};for(let s of t)if(s.removed)for(let p of Fn(s.value))n.push({no:a++,text:p});else if(s.added)for(let p of Fn(s.value))e.push({no:i++,text:p});else{c();for(let p of Fn(s.value))r.push({left:{no:a++,text:p},right:{no:i++,text:p}})}return c(),r}function Lr(t){let r=0,a=0;for(let i of t)i.right&&(!i.left||i.left.text!==i.right.text)&&(r+=1),i.left&&(!i.right||i.left.text!==i.right.text)&&(a+=1);return{added:r,removed:a}}function xn(t){return!!(t.left&&t.right&&t.left.text===t.right.text)}var O=require("react/jsx-runtime");async function Nr(t,r,a){let i=await at({id:t,fetch:!0},r);if(!i.mail)throw Error(i.error||a("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let n=i.summary.patchTotal||1,e=d=>new Map(d.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),c=e(i.seriesParts||[]);(n>1||i.summary.isCover)&&c.size<n&&(await ue("thread.load",{id:t,fetchRemote:!0},r),i=await at({id:t,fetch:!1},r),c=e(i.seriesParts||[]));let s=n===1&&!i.summary.isCover?[t]:Array.from({length:n},(d,h)=>c.get(h+1)?.id),p=s.flatMap((d,h)=>d?[]:[h+1]);if(p.length)throw Error(a("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+p.join(", "));let l=new Map;for(let d of s){let h=d===t?i.mail:(await at({id:d,fetch:!0},r)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(a("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+d);for(let u of h.patch.files){if(u.isBinary)throw Error(a("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(g=>["@@ -"+g.oldStart+","+g.oldLines+" +"+g.newStart+","+g.newLines+" @@ "+g.header,...g.lines.map(x=>x.type+x.text)])];l.set(u.path,(l.get(u.path)||"")+k.join(`
`)+`
`)}}return l}function Hn({line:t,sign:r,side:a}){return(0,O.jsxs)("div",{className:"kp-rev-line","data-side":t?a:"empty",children:[(0,O.jsx)("span",{className:"kp-rev-no",children:t?.no??""}),(0,O.jsx)("span",{className:"kp-rev-sign","aria-hidden":"true",children:t?r:""}),(0,O.jsx)("code",{children:t?.text??""})]})}function Sr({row:t}){let r=xn(t),a=t.left&&t.right&&!r?"old":"both",i=t.left&&t.right&&!r?"new":"both";return(0,O.jsxs)("div",{className:"kp-rev-row",children:[(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":t.left?a:"empty",children:[t.left&&(0,O.jsx)("span",{className:"kp-rev-no",children:t.left.no}),(0,O.jsx)("code",{children:t.left?.text??""})]}),(0,O.jsxs)("div",{className:"kp-rev-cell","data-side":t.right?i:"empty",children:[t.right&&(0,O.jsx)("span",{className:"kp-rev-no",children:t.right.no}),(0,O.jsx)("code",{children:t.right?.text??""})]})]})}function Mr({row:t}){if(xn(t))return(0,O.jsx)(Hn,{line:t.left,sign:" ",side:"both"});let a=[];return t.left&&a.push((0,O.jsx)(Hn,{line:t.left,sign:"-",side:"old"},"old")),t.right&&a.push((0,O.jsx)(Hn,{line:t.right,sign:"+",side:"new"},"new")),(0,O.jsx)(O.Fragment,{children:a})}function Tr({compareFrom:t,mail:r,items:a,t:i,select:n,original:e,onSearchVersions:c}){let s=a.filter(P=>P.id!==r.id&&P.version!==r.patchVersion).sort((P,Y)=>(Y.version??0)-(P.version??0)),[p,l]=(0,Pe.useState)(t||s[0]?.id||""),[d,h]=(0,Pe.useState)(),[u,k]=(0,Pe.useState)(!1),[g,x]=(0,Pe.useState)(""),[N,I]=(0,Pe.useState)(""),[S,H]=(0,Pe.useState)(!1),[ie,Z]=(0,Pe.useState)(""),[q,z]=(0,Pe.useState)(""),[v,m]=(0,Pe.useState)("changes"),[M,L]=(0,Pe.useState)(()=>Ae("rev-layout","unified")==="split"?"split":"unified"),J=(0,Pe.useRef)();(0,Pe.useEffect)(()=>()=>J.current?.abort(),[]),(0,Pe.useEffect)(()=>{s.length>0&&!s.some(P=>P.id===p)?l(s[0].id):s.length===0&&p!==""&&l("")},[s.map(P=>P.id).join(","),p]),(0,Pe.useEffect)(()=>{t&&s.some(P=>P.id===t)&&Q()},[t]);async function Q(){let P=new AbortController;J.current=P,k(!0),h(void 0),x("");try{let Y=await Nr(p,P.signal,i),R=await Nr(r.id,P.signal,i);P.signal.aborted||(h([Y,R]),I([...new Set([...Y.keys(),...R.keys()])].find(W=>Y.get(W)!==R.get(W))||""))}catch(Y){P.signal.aborted||x(he(Y,i))}finally{P.signal.aborted||k(!1)}}let $=(0,Pe.useMemo)(()=>d&&N?jn(d[0].get(N)||"",d[1].get(N)||"",{timeout:350}):void 0,[d,N]),G=(0,Pe.useMemo)(()=>$?Cr($):void 0,[$]),ce=(0,Pe.useMemo)(()=>Lr(G??[]),[G]),ne=(0,Pe.useMemo)(()=>{if(!G)return[];let P=[];for(let Y of G){let R=xn(Y),W=P.at(-1);W&&W.same===R?W.rows.push(Y):P.push({same:R,rows:[Y]})}return P},[G]),U=(0,Pe.useMemo)(()=>d?[...new Set([...d[0].keys(),...d[1].keys()])].filter(P=>d[0].get(P)!==d[1].get(P)):[],[d]),fe=It(r).filter(P=>P.kind==="changelog"),pe=P=>d?d[0].has(P)?d[1].has(P)?"":i("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):i("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";async function Ne(){if(c){H(!0),z(""),Z("");try{let P=await c();Z(P.errors.length>0?i(`\u68C0\u7D22\u5B8C\u6210\uFF1A\u547D\u4E2D ${P.hits} \u5C01\uFF0C\u90E8\u5206\u5F52\u6863\u5931\u8D25\uFF08${P.errors.join("; ")}\uFF09`,`Search finished: ${P.hits} hits, some archives failed (${P.errors.join("; ")})`):i(`\u5DF2\u5728 ${P.lists.length} \u4E2A\u5F52\u6863\u4E2D\u68C0\u7D22\uFF0C\u547D\u4E2D ${P.hits} \u5C01\u3002`,`Searched ${P.lists.length} archive(s), ${P.hits} hit(s).`))}catch(P){z(he(P,i))}finally{H(!1)}}}return(0,O.jsxs)("section",{className:"kp-document",children:[(0,O.jsxs)("div",{className:"kp-section-head",children:[(0,O.jsx)("h3",{children:i("\u7248\u672C\u8BB0\u5F55","Revision history")}),(0,O.jsx)("span",{className:"kp-flex"}),c&&(0,O.jsx)("button",{type:"button",className:"kp-btn",disabled:S,onClick:()=>{Ne()},children:S?i("\u6B63\u5728\u68C0\u7D22\u2026","Searching\u2026"):i("\u68C0\u7D22\u5176\u4ED6\u7248\u672C","Find other revisions")})]}),(ie||q)&&(0,O.jsx)("p",{className:q?"kp-notice":"kp-muted",role:q?"alert":"status",children:q||ie}),fe.length>0?(0,O.jsxs)("div",{className:"kp-rev-note",children:[(0,O.jsx)("strong",{children:i("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),fe.map((P,Y)=>(0,O.jsx)("pre",{children:P.text},Y)),(0,O.jsx)("button",{onClick:e,children:i("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,O.jsx)("p",{className:"kp-muted",children:i("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,O.jsx)("div",{className:"kp-related",children:a.map(P=>(0,O.jsxs)("button",{disabled:P.id===r.id,"aria-current":P.id===r.id,onClick:()=>n(P.id,P.subject,P),children:[(0,O.jsxs)("code",{children:["v",P.version??"?"]}),(0,O.jsx)("span",{children:P.subject}),P.id===r.id&&(0,O.jsx)("small",{children:i("\u5F53\u524D","Current")})]},P.id))}),s.length===0&&(0,O.jsx)("p",{className:"kp-muted",children:i("\u672C\u5730\u5C1A\u672A\u5173\u8054\u5230\u5176\u4ED6\u7248\u672C\uFF0C\u53EF\u70B9\u51FB\u201C\u68C0\u7D22\u5176\u4ED6\u7248\u672C\u201D\u6309\u4F5C\u8005\u4E0E\u6807\u9898\u4ECE\u5F52\u6863\u8865\u5145\u67E5\u627E\u3002","No other revisions are linked locally yet. Use \u201CFind other revisions\u201D to search archives by author and title.")}),s.length?(0,O.jsxs)("div",{className:"kp-rev-compare",children:[(0,O.jsxs)("div",{className:"kp-tools",children:[(0,O.jsx)("select",{"aria-label":i("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:u,value:p,onChange:P=>{h(void 0),x(""),l(P.target.value)},children:s.map(P=>(0,O.jsxs)("option",{value:P.id,children:["v",P.version," \u2192 v",r.patchVersion??"?"]},P.id))}),(0,O.jsx)("button",{className:"kp-primary",disabled:u,onClick:Q,children:u?i("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):i("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),d&&N&&(0,O.jsxs)("div",{className:"kp-rev-summary",children:[(0,O.jsxs)("span",{children:[(0,O.jsx)("b",{children:U.length})," ",i("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,O.jsxs)("span",{className:"kp-plus",children:["+",ce.added]}),(0,O.jsxs)("span",{className:"kp-minus",children:["-",ce.removed]}),(0,O.jsx)("span",{className:"kp-flex"}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u5E03\u5C40","Diff layout"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":M==="unified","data-tooltip":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),"aria-label":i("\u5355\u5217\u5DEE\u5F02","Unified diff"),onClick:()=>{L("unified"),we("rev-layout","unified")},children:(0,O.jsx)(K,{name:"unified",size:14})}),(0,O.jsx)("button",{type:"button","aria-pressed":M==="split","data-tooltip":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),"aria-label":i("\u53CC\u5217\u5DEE\u5F02","Side-by-side diff"),onClick:()=>{L("split"),we("rev-layout","split")},children:(0,O.jsx)(K,{name:"split",size:14})})]}),(0,O.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":i("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,O.jsx)("button",{type:"button","aria-pressed":v==="changes",onClick:()=>m("changes"),children:i("\u4EC5\u53D8\u5316","Changes")}),(0,O.jsx)("button",{type:"button","aria-pressed":v==="full",onClick:()=>m("full"),children:i("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,O.jsx)("p",{children:i("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),g&&(0,O.jsx)("p",{role:"alert",className:"kp-notice",children:g}),d&&(N?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"kp-rev-files",children:[(0,O.jsxs)("span",{children:[i("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",U.length]}),U.map(P=>{let Y=pe(P);return(0,O.jsxs)("button",{type:"button","aria-pressed":N===P,onClick:()=>I(P),children:[P,Y&&(0,O.jsx)("small",{children:Y})]},P)})]}),G?(0,O.jsx)("div",{className:"kp-rev-table-scroll",children:(0,O.jsxs)("div",{className:"kp-rev-table","data-layout":M,children:[M==="split"&&(0,O.jsxs)("div",{className:"kp-rev-head",children:[(0,O.jsx)("span",{children:i("\u4FEE\u6539\u524D","Before")}),(0,O.jsx)("span",{children:i("\u4FEE\u6539\u540E","After")})]}),ne.map((P,Y)=>v==="changes"&&P.same&&P.rows.length>5?(0,O.jsxs)("details",{className:"kp-rev-skip",children:[(0,O.jsx)("summary",{children:i(`\u5C55\u5F00 ${P.rows.length} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${P.rows.length} unchanged lines`)}),P.rows.map((W,T)=>(0,O.jsx)("div",{children:M==="split"?(0,O.jsx)(Sr,{row:W}):(0,O.jsx)(Mr,{row:W})},T))]},Y):(0,O.jsx)("div",{children:P.rows.map((W,T)=>(0,O.jsx)("div",{children:M==="split"?(0,O.jsx)(Sr,{row:W}):(0,O.jsx)(Mr,{row:W})},T))},Y))]})}):(0,O.jsx)("p",{children:i("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,O.jsx)("p",{children:i("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var tt=require("react");function qn(t){return Math.min(3600,Math.max(600,Math.floor((t||24e3)*.22)))}async function*yn(t,r,{language:a,budget:i,t:n},e){let c=qn(i),s=!1;for(let p=0;p<t.length&&!e.aborted;){let l=[],d=0;for(let x=p;x<t.length;x++){let N="[[P"+(l.length+1)+`]]
`+t[x];if(l.length&&(s||d+N.length+2>c))break;l.push(N),d+=N.length+2}let h="",u="";if(await _t({mailId:r,action:"translate",scope:"selection",language:a,selectionText:l.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:x=>{h+=x},onError:x=>{u=x.message||n("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},e),e.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],g=k.map(x=>x[2].trim());if(k.length!==l.length||k.some((x,N)=>Number(x[1])!==N+1)||g.some(x=>!x)){if(l.length>1){s=!0;continue}let x=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!x)throw Error(n("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));g=[x]}yield{offset:p,values:g},p+=g.length}}var At=require("react");function Rr(t){return t.split(`
`).some(r=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(r))}function Dr(t,r){let a=[],i,n,e=[];function c(){let s=e;if(e=[],!s.length||!s.some(l=>/[\w]{3}/.test(l)&&(/^[+-]/.test(l)||/[();{}]|->/.test(l))))return;let p;for(let l of r)if(!(i&&i!==l.path&&i!==l.oldPath&&i!==l.newPath)){for(let d of l.hunks)if(!(n!==void 0&&d.newStart!==n))for(let h=0;h+s.length<=d.lines.length;h++){if(!s.every((g,x)=>{let N=d.lines[h+x];return g===N.type+N.text||!/^[+-]/.test(g)&&g===N.text}))continue;if(p)return;let u=d.lines[h+Math.max(0,s.findIndex(g=>/^[+-]/.test(g)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(p={path:l.path,line:k,side:u.type==="-"?"old":"new"})}}p&&a.push(p)}for(let s of t.split(`
`)){let p=/^> ?(.*)$/.exec(s)?.[1];if(p===void 0||p.startsWith(">")||!p.trim()){c();continue}let l=/^diff --git a\/.+ b\/(.+)$/.exec(p),d=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(p);l||d||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(p)?(c(),l&&(i=l[1],n=void 0),d&&(n=Number(d[1])),p.startsWith("+++ b/")&&(i=p.slice(6))):/^[ +\-\t]|[();{}]|->/.test(p)?e.push(p):c()}return c(),a}function Er(t,r){let a=(0,At.useMemo)(()=>{let c=[];for(let[s,p]of It(t).entries())if(p.kind==="quote")for(let l of p.text.split(`
`)){let d=l.match(/^(?:> ?)+/)?.[0]??"",h=d.split(">").length-1,u=c.at(-1),k="> "+l.slice(d.length);u?.index===s&&u.depth===h?u.lines.push(k):c.push({index:s,depth:h,lines:[k]})}return c.map(({index:s,depth:p,lines:l})=>({index:s,depth:p,text:l.join(`
`)})).filter(s=>Rr(s.text))},[t]),i=(0,At.useRef)(new Map),[n,e]=(0,At.useState)();return(0,At.useEffect)(()=>{if(!r||!a.length||n?.source===t)return;let c=new AbortController;async function s(){let p=[],l=new Set([t.id.toLowerCase()]),d=t,h=Math.max(...a.map(u=>u.depth));for(let u=1;u<=h;u++){let k=d.inReplyTo||d.references?.at(-1);if(!k||l.has(k.toLowerCase()))break;let g=k.toLowerCase();l.add(g);let x=i.current.get(g)??(await at({id:k,fetch:!0},c.signal)).mail;if(c.signal.aborted)return;if(!x||x.id.toLowerCase()!==g)break;if(i.current.set(g,x),x.isPatch&&!x.patch.truncated)for(let N of a.filter(I=>I.depth===u))for(let I of Dr(N.text,x.patch.files))p.push({index:N.index,location:I,mail:x});d=x}c.signal.aborted||e({source:t,matches:p})}return s().catch(()=>{}),()=>c.abort()},[t,a,r,n]),n?.source===t?n.matches:Si}var Si=[];var He=require("react/jsx-runtime");function Mi(t,r,a){r.replaceChildren(...Array.from(t.childNodes,e=>e.cloneNode(!0)));let i=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),n=[];for(;i.nextNode();){let e=i.currentNode,c=e.data;if(!(!c.trim()||!/\p{L}/u.test(c)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(c)||e.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let s=0;s<c.length;){let p=Math.min(s+a-24,c.length);if(p<c.length){let l=c.lastIndexOf(" ",p);l>s+a/3&&(p=l+1)}c.slice(s,p).trim()&&n.push({node:e,original:c,start:s,end:p}),s=p}}return{passages:n,cursor:0}}function Pr({mail:t,language:r,budget:a,visible:i,images:n,t:e,inspect:c},s){let p=(0,tt.useRef)(null),l=(0,tt.useRef)(null),d=(0,tt.useRef)(),[h,u]=(0,tt.useState)(0),[k,g]=(0,tt.useState)(""),[x,N]=(0,tt.useState)(0),I=qn(a);(0,tt.useLayoutEffect)(()=>{d.current=void 0,u(0),g("")},[t,r,n,I]),(0,tt.useLayoutEffect)(()=>{if(s&&!d.current&&p.current&&l.current&&(d.current=Mi(p.current,l.current,I),u(d.current.passages.length)),!d.current)return;let q=(s?p:l).current?.querySelectorAll("details"),z=(s?l:p).current?.querySelectorAll("details");q?.forEach((v,m)=>{z?.[m]&&(z[m].open=v.open)})},[t,n,r,I,s]),(0,tt.useEffect)(()=>{if(!s||!i||!d.current)return;let q=d.current,z=new AbortController;async function v(){let m=q.passages.slice(q.cursor).map(M=>M.original.slice(M.start,M.end));for await(let{values:M}of yn(m,t.id,{language:r,budget:a,t:e},z.signal)){if(z.signal.aborted)return;let L=new Set;M.forEach((J,Q)=>{let $=q.passages[q.cursor+Q],G=$.original.slice($.start,$.end);$.translation=G.replace(/^(\s*)[\s\S]*?(\s*)$/,(ce,ne,U)=>ne+J+U),L.add($.node)});for(let J of L){let Q=q.passages.filter(ne=>ne.node===J),$=0,G="",ce=Q[0].original;for(let ne of Q)G+=ce.slice($,ne.start)+(ne.translation??ce.slice(ne.start,ne.end)),$=ne.end;J.data=G+ce.slice($)}q.cursor+=M.length,u(q.passages.length-q.cursor)}}return v().catch(m=>{z.signal.aborted||g(he(m,e))}),()=>z.abort()},[s,i,t,n,r,a,x,e]);let S=Er(t,i);(0,tt.useLayoutEffect)(()=>{if(!(!s||!l.current||!p.current))for(let q of l.current.querySelectorAll(".kp-review-slot")){let z=p.current.querySelector(`[data-slot="${q.dataset.slot}"]`);z&&q.replaceChildren(...Array.from(z.childNodes,v=>v.cloneNode(!0)))}},[S,s,t,n,r,I]);function H(q){let z=q.target.closest("button[data-review-index]"),v=z&&S[Number(z.dataset.reviewIndex)];z&&v&&c({mail:v.mail,location:v.location,origin:z})}let ie=s&&!k&&h>0;return{content:(0,He.jsxs)(He.Fragment,{children:[s&&k&&(0,He.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,He.jsx)("button",{onClick:()=>{g(""),N(q=>q+1)},children:e("\u91CD\u8BD5","Retry")})]}),(0,He.jsx)("div",{ref:p,hidden:s,onClick:H,children:(0,He.jsx)(xr,{mail:t,images:n,t:e,matches:S})}),(0,He.jsx)("div",{ref:l,hidden:!s,onClick:H})]}),running:ie,readText:()=>(s?l:p).current?.innerText||""}}function Ir(t){let{content:r,running:a}=Pr(t,t.translated);return(0,He.jsxs)(He.Fragment,{children:[a&&(0,He.jsx)("small",{role:"status",children:t.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),r]})}function Ar(t){let{mail:r,t:a,notify:i}=t,[n,e]=(0,tt.useState)(!1),{content:c,running:s,readText:p}=Pr(t,n);return(0,He.jsxs)("article",{className:"kp-letter-card",children:[(0,He.jsxs)("header",{className:"kp-section-head",children:[(0,He.jsx)("h3",{children:r.isCover?a("\u7CFB\u5217\u8BF4\u660E","Cover letter"):r.isPatch?a("\u8865\u4E01\u8BF4\u660E","Patch description"):a("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,He.jsx)("span",{className:"kp-flex"}),s&&(0,He.jsx)("small",{role:"status",children:a("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,He.jsxs)("button",{className:"kp-btn","aria-pressed":n,onClick:()=>e(!n),children:[(0,He.jsx)(K,{name:"translate",size:14}),n?a("\u663E\u793A\u539F\u6587","Show original"):a("\u7FFB\u8BD1","Translate")]}),(0,He.jsx)(Ce,{icon:"copy",label:a("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>i(await ot(p())?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),c]})}var Qe=require("react");var be=require("react/jsx-runtime");function Ti({id:t,...r}){let{t:a}=r,[i,n]=(0,Qe.useState)(),[e,c]=(0,Qe.useState)(""),[s,p]=(0,Qe.useState)(0);return(0,Qe.useEffect)(()=>{let l=new AbortController;return c(""),at({id:t,fetch:!0},l.signal).then(d=>{l.signal.aborted||(n(d),c(d.error||""))}).catch(d=>{l.signal.aborted||c(he(d,a))}),()=>l.abort()},[t,s]),i?.mail?(0,be.jsx)(Ir,{mail:i.mail,images:!1,...r}):e?(0,be.jsxs)("p",{role:"alert",children:[e,(0,be.jsx)("button",{onClick:()=>p(l=>l+1),children:a("\u91CD\u8BD5","Retry")})]}):(0,be.jsx)("small",{children:a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function zr({thread:t,id:r,locale:a,language:i,budget:n,visible:e,inspect:c,t:s,busy:p,error:l,load:d,open:h}){let[u,k]=(0,Qe.useState)(!1),[g,x]=(0,Qe.useState)(()=>new Map),[N,I]=(0,Qe.useState)(""),[S,H]=(0,Qe.useState)(new Set),[ie,Z]=(0,Qe.useState)(),q=(0,Qe.useRef)(new Map),z=(0,Qe.useMemo)(()=>{let m=t?.flat??[],M=new Map(m.map(Q=>[Q.id,Q])),L=new Map,J=new Set;return m.map(Q=>{let $=Q.parentId?M.get(Q.parentId):void 0;$&&(S.has($.id)||J.has($.id))&&J.add(Q.id);let G=$?(L.get($.id)??0)+1:0;return L.set(Q.id,G),{node:Q,parent:$,level:G,visible:!J.has(Q.id)}})},[t,S]),v=(0,Qe.useMemo)(()=>{let m=z.filter(({node:M,visible:L})=>L&&M.id!==ie).map(({node:M})=>M.excerpt||M.summary.baseSubject).filter(M=>M&&!g.has(M));return[...new Set(m)]},[z,ie,g]);return(0,Qe.useEffect)(()=>{if(!e||!u||N||!v.length)return;let m=new AbortController;async function M(){for await(let{values:L}of yn(v,r,{language:i,budget:n,t:s},m.signal)){if(m.signal.aborted)return;x(J=>{let Q=new Map(J);return L.forEach(($,G)=>Q.set(v[G],$)),Q});return}}return M().catch(L=>{m.signal.aborted||I(he(L,s))}),()=>m.abort()},[e,u,v,r,i,n,s,N]),(0,be.jsxs)("section",{className:"kp-discussion",children:[(0,be.jsxs)("header",{className:"kp-section-head",children:[(0,be.jsxs)("h3",{children:[s("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,be.jsx)("small",{children:s("\u5DF2\u6536\u5F55 "+(t?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(t?.count??0)+" messages including original")})]}),(0,be.jsx)("span",{className:"kp-flex"}),u&&v.length>0&&!N&&(0,be.jsx)("small",{role:"status",children:s("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,be.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!z.length,onClick:()=>{I(""),k(!u)},children:[(0,be.jsx)(K,{name:"translate",size:14}),u?s("\u663E\u793A\u539F\u6587","Show original"):s("\u7FFB\u8BD1","Translate")]}),t?.source!=="remote-thread"&&(0,be.jsxs)("button",{className:"kp-btn",onClick:d,disabled:p,children:[(0,be.jsx)(K,{name:"download",size:13}),p?s("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):s("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&N&&(0,be.jsxs)("p",{className:"kp-notice",role:"alert",children:[N," ",(0,be.jsx)("button",{onClick:()=>I(""),children:s("\u91CD\u8BD5","Retry")})]}),l&&(0,be.jsx)("p",{className:"kp-notice",role:"alert",children:l}),!z.length&&(0,be.jsx)("p",{className:"kp-muted",children:s("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),z.map(({node:m,parent:M,level:L,visible:J})=>{let Q=m.excerpt||m.summary.baseSubject,$=ie===m.id,G=M&&(M.summary.fromName||M.summary.fromEmail),ce=m.summary.fromName||m.summary.fromEmail;return(0,be.jsx)(yt,{open:J,children:(0,be.jsxs)("article",{ref:ne=>{ne?q.current.set(m.id,ne):q.current.delete(m.id)},tabIndex:-1,className:"kp-thread-card","data-current":m.id===r,style:{marginInlineStart:Math.min(L,4)*10},children:[(0,be.jsxs)("header",{children:[(0,be.jsx)("strong",{children:ce}),(0,be.jsx)("time",{children:Mt(m.summary.date,a)}),(0,be.jsx)("span",{className:"kp-flex"}),m.children.length>0&&(0,be.jsx)(Ce,{icon:"right",expanded:!S.has(m.id),count:m.children.length,label:S.has(m.id)?s("\u5C55\u5F00\u56DE\u590D","Show replies"):s("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>H(ne=>{let U=new Set(ne);return U.has(m.id)?U.delete(m.id):U.add(m.id),U})}),(0,be.jsx)(Ce,{icon:"envelope",label:s("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(m.id)})]}),(0,be.jsxs)("div",{className:"kp-reply-actions",children:[M&&(0,be.jsxs)("button",{className:"kp-parent",title:s("\u56DE\u590D ","Reply to ")+G,onClick:()=>{let ne=q.current.get(M.id);ne?.focus({preventScroll:!0}),ne?.scrollIntoView({block:"nearest"})},children:[(0,be.jsx)(K,{name:"reply",size:12}),(0,be.jsxs)("span",{children:[s("\u56DE\u590D ","Reply to "),G]})]}),(0,be.jsx)(an,{expanded:$,onClick:()=>Z($?void 0:m.id),children:$?s("\u6536\u8D77\u6B63\u6587","Collapse message"):s("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!$&&Q&&(0,be.jsx)("button",{className:"kp-reply-preview",onClick:ne=>{ne.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),Z(m.id)},children:u&&g.get(Q)||Q}),(0,be.jsx)(yt,{open:$,children:(0,be.jsx)(Ti,{inspect:c,id:m.id,t:s,language:i,budget:n,translated:u,visible:e&&J&&$})})]})},m.id)})]})}var ht=require("react");var mt=require("react");var nt=require("react/jsx-runtime");function jr({choices:t,current:r,busy:a,showSuggestions:i=!0,t:n,send:e}){let[c,s]=(0,mt.useState)(""),[p,l]=(0,mt.useState)(!1),[d,h]=(0,mt.useState)(-1),u=JSON.stringify([r.scope,r.filePath]),[k,g]=(0,mt.useState)(),x=k?.context===u?k.task:r,N=(0,mt.useRef)(null),I=(0,mt.useRef)(null),S=(0,mt.useId)(),H=c.toLowerCase().trim(),ie=[...t].sort((L,J)=>+(J.scope===r.scope)-+(L.scope===r.scope)),Z=i?ie.filter(L=>L.label.toLowerCase().includes(H)):[],q=i?ie.slice(0,3):[],z=i&&p&&Z.length>0,v=z&&d>=0&&d<Z.length?d:-1;function m(L){g({task:L,context:u}),s(L.label),h(-1),N.current?.focus(),l(!1)}function M(){l(!1),h(-1)}return(0,mt.useLayoutEffect)(()=>{if(v<0||!I.current)return;let L=I.current.children[v];L.offsetTop<I.current.scrollTop?I.current.scrollTop=L.offsetTop:L.offsetTop+L.offsetHeight>I.current.scrollTop+I.current.clientHeight&&(I.current.scrollTop=L.offsetTop+L.offsetHeight-I.current.clientHeight)},[v]),(0,nt.jsxs)(nt.Fragment,{children:[(0,nt.jsxs)("p",{className:"kp-question-scope",children:[n("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,nt.jsx)("strong",{children:x.filePath||x.source})]}),q.length>0&&(0,nt.jsxs)("div",{className:"kp-quick-asks","aria-label":n("\u63A8\u8350\u8FFD\u95EE","Suggested follow-ups"),children:[(0,nt.jsx)("span",{children:n("\u63A8\u8350\u8FFD\u95EE","Suggestions")}),q.map((L,J)=>(0,nt.jsx)("button",{type:"button",disabled:a,onClick:()=>m(L),children:L.label},L.scope+"-"+L.label+"-"+J))]}),(0,nt.jsxs)("form",{className:"kp-question",onBlur:L=>{L.currentTarget.contains(L.relatedTarget)||M()},onSubmit:L=>{L.preventDefault();let J=c.trim();!J||a||(M(),e(x,J),s(""),g(void 0))},children:[z&&(0,nt.jsx)("div",{id:S,ref:I,role:"listbox","aria-label":n("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:Z.map((L,J)=>(0,nt.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:S+"-"+J,"aria-selected":v===J,onMouseDown:Q=>Q.preventDefault(),onClick:()=>m(L),children:L.label},L.scope+"-"+L.label+"-"+J))}),(0,nt.jsx)("input",{ref:N,role:"combobox","aria-label":n("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":z,"aria-controls":z?S:void 0,"aria-activedescendant":v>=0?S+"-"+v:void 0,autoComplete:"off",value:c,maxLength:900,placeholder:n("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>l(!0),onClick:()=>l(!0),onChange:L=>{s(L.target.value),L.target.value.trim()||g(void 0),l(!0),h(-1)},onKeyDown:L=>{if(L.nativeEvent.isComposing){L.key==="Enter"&&L.preventDefault();return}L.key==="Escape"&&p?(L.preventDefault(),L.stopPropagation(),M()):(L.key==="ArrowDown"||L.key==="ArrowUp")&&Z.length?(L.preventDefault(),l(!0),h(v<0?L.key==="ArrowDown"?0:Z.length-1:(v+(L.key==="ArrowDown"?1:-1)+Z.length)%Z.length)):L.key==="Enter"&&v>=0&&(L.preventDefault(),m(Z[v]))}}),(0,nt.jsx)(Ce,{icon:"send",type:"submit",label:n("\u53D1\u9001\u95EE\u9898","Send question"),disabled:a||!c.trim()})]})]})}var ve=require("react/jsx-runtime");function Fr({id:t,initial:r,timeline:a,choices:i,current:n,evidence:e,showSuggestions:c=!0,viewSource:s,language:p,t:l,close:d,notify:h}){let[u,k]=(0,ht.useState)(!1),[g,x]=(0,ht.useState)([]),N=(0,ht.useRef)(),I=(0,ht.useRef)(null),S=(0,ht.useRef)(!0),H=g.at(-1),ie=H?.answer.length??0,Z=g.length>0,q=H?.status==="busy";function z(){N.current?.abort(),x(m=>m.map((M,L)=>L===m.length-1&&M.status==="busy"?{...M,status:"stopped"}:M))}function v(m,M,L){N.current?.abort();let J=new AbortController;N.current=J;let $=g.filter(U=>U.status==="done"&&U.task.scope===m.scope&&U.task.filePath===m.filePath).slice(-2).map(U=>JSON.stringify([U.question||U.task.label,U.answer.slice(0,410)])).join(`
`),G=L?{...L.request,force:!0}:{mailId:t,action:M?"custom":m.action,scope:m.scope,filePath:m.filePath,language:p,question:[M,m.citationHint,$&&M?"Earlier exchanges, context only: "+$:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},ce={task:m,request:G,sources:L?.sources??(m.scope==="thread"||m.scope==="series"?e:e.filter(U=>U.id===t)),question:M??L?.question,answer:"",model:"",cached:!1,status:"busy"};S.current=!0,x(U=>[...L?U.slice(0,-1):U,ce]);function ne(U){J.signal.aborted||x(fe=>fe.map((pe,Ne)=>Ne===fe.length-1?U(pe):pe))}_t(G,{onMeta:U=>{U&&typeof U=="object"&&ne(fe=>({...fe,model:"model"in U?String(U.model):"",cached:"cached"in U&&U.cached===!0}))},onDelta:U=>ne(fe=>({...fe,answer:fe.answer+U})),onDone:()=>ne(U=>({...U,status:"done"})),onError:U=>ne(fe=>({...fe,status:"failed",error:Sn(U.code,U.message||l("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),l)}))},J.signal).catch(U=>ne(fe=>({...fe,status:"failed",error:he(U,l)})))}return(0,ht.useEffect)(()=>(v(r),()=>N.current?.abort()),[]),(0,ht.useEffect)(()=>{if(!Z)return;let m=I.current?.closest(".kp-companion");if(!m)return;let M=()=>{S.current=m.scrollHeight-m.scrollTop-m.clientHeight<80};return m.addEventListener("scroll",M,{passive:!0}),()=>m.removeEventListener("scroll",M)},[Z]),(0,ht.useEffect)(()=>{(g.length>1||H?.status==="busy")&&S.current&&I.current?.scrollIntoView({block:"nearest"})},[g.length,ie,H?.status]),(0,ve.jsxs)(ve.Fragment,{children:[(0,ve.jsxs)("header",{className:"kp-section-head",children:[(0,ve.jsxs)("h3",{children:[(0,ve.jsx)(K,{name:r.action==="translate"?"translate":"sparkles"}),r.action==="translate"?l("\u90AE\u4EF6\u8BD1\u6587","Translation"):l("AI \u89E3\u8BFB","AI reader")]}),(0,ve.jsx)("span",{className:"kp-flex"}),d&&(0,ve.jsx)(Ce,{icon:"close",label:l("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:d})]}),(0,ve.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":l("AI \u5DE5\u5177","AI tools"),children:[(0,ve.jsxs)("button",{"aria-pressed":!u,onClick:()=>k(!1),children:[(0,ve.jsx)(K,{name:"post",size:13})," ",l("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,ve.jsxs)("button",{"aria-pressed":u,onClick:()=>k(!0),children:[(0,ve.jsx)(K,{name:"versions",size:13})," ",l("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,ve.jsx)("div",{hidden:!u,children:a}),(0,ve.jsxs)("div",{hidden:u,children:[g.map((m,M)=>{let L=(0,ve.jsxs)(ve.Fragment,{children:[(0,ve.jsxs)("p",{className:"kp-answer-source",children:[m.task.source," ",m.cached&&l(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),m.answer&&(0,ve.jsx)("div",{onClick:Q=>{let $=Q.target.closest("a");if(!$)return;let G=Gt($.href);if(!G)return;let ce=wt(G.id),ne=m.sources.find(U=>wt(U.id)===ce)??e.find(U=>wt(U.id)===ce);ne&&(Q.preventDefault(),s(ne.id,G.anchor?.kind==="L"?m.task.filePath:void 0,G.anchor?.value))},children:(0,ve.jsx)(vn,{text:m.answer,citations:!0,citationTitle:Q=>{if(Q.anchor?.kind==="P")return l(`\u8DF3\u8F6C\u5230\u6BB5\u843D P${Q.anchor.value}`,`Jump to paragraph P${Q.anchor.value}`);if(Q.anchor?.kind==="L")return l(`\u8DF3\u8F6C\u5230\u6587\u4EF6\u7B2C ${Q.anchor.value} \u884C`,`Jump to file line ${Q.anchor.value}`);let $=wt(Q.id),G=m.sources.find(ce=>wt(ce.id)===$)??e.find(ce=>wt(ce.id)===$);return G?l(`\u6253\u5F00\u6765\u6E90\uFF1A${G.title}`,`Open source: ${G.title}`):l("\u6253\u5F00\u6765\u6E90","Open source")}})}),m.status==="busy"&&(0,ve.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,ve.jsx)("span",{className:"kp-spinner"}),m.answer?l("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):l("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,ve.jsx)(Ce,{icon:"stop",iconSize:12,className:"kp-inline-tool",label:l("\u505C\u6B62","Stop"),onClick:z})]}),(m.status==="failed"||m.status==="stopped")&&(0,ve.jsxs)("p",{className:"kp-notice",role:"status",children:[m.error||l("\u5DF2\u505C\u6B62","Stopped")," ",M===g.length-1&&(0,ve.jsx)(Ce,{icon:"refresh",label:l("\u91CD\u8BD5","Retry"),onClick:()=>v(m.task,void 0,m)})]}),m.status==="done"&&(0,ve.jsxs)("div",{className:"kp-answer-meta",children:[(0,ve.jsx)("button",{className:"kp-text",onClick:()=>s(t,m.task.filePath,void 0,m.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:m.task.filePath?l("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):l("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,ve.jsx)("small",{children:m.model}),(0,ve.jsx)(Ce,{icon:"copy",label:l("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>h(await ot(m.answer)?l("\u5DF2\u590D\u5236","Copied"):l("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),J=m.question||m.task.label;return M===g.length-1?(0,ve.jsxs)("article",{ref:I,children:[(0,ve.jsx)("h4",{children:J}),L]},M):(0,ve.jsxs)("details",{className:"kp-prior",children:[(0,ve.jsx)(Ue,{children:J}),L]},M)}),i&&(0,ve.jsx)(jr,{choices:i,current:n,busy:!!q,showSuggestions:c,t:l,send:v})]})]})}var Se=require("react");var X=require("react/jsx-runtime");function Ri(t){let r=[],a=[],i=[];function n(){for(let e=0;e<Math.max(a.length,i.length);e++)r.push({left:a[e],right:i[e]});a=[],i=[]}for(let e of t)e.type==="-"?(i.length&&n(),a.push(e)):e.type==="+"?i.push(e):(n(),r.push({left:e,right:e}));return n(),r}function wn(t,r=1e3){let a=Math.max(140,Math.min(360,r-220));return Math.min(a,Math.max(140,t))}function Di(t){let r=0;for(let a of t)r+=a==="	"?4:1;return r}function Ei(t){return Math.abs(t-50)<=3.5?50:t}function Pi({lines:t,wrap:r,split:a,tableWidth:i,onSplit:n,onEnsureWrap:e,t:c,onCopyLine:s}){let p=(0,Se.useMemo)(()=>Ri(t),[t]),l=(0,Se.useRef)(),d=r?void 0:{width:`calc(${i}ch)`,minWidth:"100%"};return(0,X.jsxs)("div",{className:"kp-split-wrap","data-wrap":r,children:[(0,X.jsxs)("table",{className:"kp-paired-table","data-wrap":r,style:d,children:[(0,X.jsxs)("colgroup",{children:[(0,X.jsx)("col",{style:r?{width:`${a}%`}:{width:"50%"}}),(0,X.jsx)("col",{style:r?{width:`${100-a}%`}:{width:"50%"}})]}),(0,X.jsx)("thead",{children:(0,X.jsxs)("tr",{children:[(0,X.jsx)("th",{scope:"col",children:c("\u4FEE\u6539\u524D","Before")}),(0,X.jsx)("th",{scope:"col",children:c("\u4FEE\u6539\u540E","After")})]})}),(0,X.jsx)("tbody",{children:p.map(({left:h,right:u},k)=>(0,X.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((g,x)=>(0,X.jsx)("td",{"data-change":g?.type,children:(0,X.jsxs)("div",{className:"kp-paired-line",children:[g?(0,X.jsx)("button",{type:"button",className:"kp-line-number",title:c("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>s(g),children:x===0?g.oldNo:g.newNo}):(0,X.jsx)("span",{}),(0,X.jsxs)("code",{children:[g?.type==="-"?"\u2212 ":g?.type==="+"?"+ ":"",g?.text]})]})},x))},k))})]}),(0,X.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":c("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:c("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(a),style:{left:`${r?a:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),r||e(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(l.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=l.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;n(Math.min(80,Math.max(20,Ei(k))))},onPointerUp:h=>{l.current?.id===h.pointerId&&(l.current=void 0)},onDoubleClick:()=>n(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=a-u;else if(h.key==="ArrowRight")k=a+u;else return;h.preventDefault(),r||e(),n(Math.min(80,Math.max(20,k)))}})]})}function $n({mail:t,path:r,selectPath:a,lineJump:i,mode:n,setMode:e,notify:c,t:s}){let p=t.patch.files,l=n==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[d,h]=(0,Se.useState)(p.length>1&&!i),[u,k]=(0,Se.useState)(()=>Ae("diff-wrap",!1)),[g,x]=(0,Se.useState)(()=>{let R=Number(Ae("diff-split",50));return Number.isFinite(R)?Math.min(80,Math.max(20,R)):50}),N=(0,Se.useRef)(Ae("diff-scroll/"+t.id,{})),I=(0,Se.useRef)(null),S=(0,Se.useRef)(null),[H,ie]=(0,Se.useState)(()=>{let R=Number(Ae("diff-tree-width",220));return wn(Number.isFinite(R)?R:220)}),[Z,q]=(0,Se.useState)(!1),z=(0,Se.useRef)(),v=(0,Se.useMemo)(()=>{let R=new Map;for(let W of p){let T=W.path.lastIndexOf("/"),A=T<0?"./":W.path.slice(0,T+1),ye=R.get(A);ye?ye.push(W):R.set(A,[W])}return[...R]},[p]),m=p.find(R=>R.path===r)||p[0],M=(0,Se.useMemo)(()=>{if(!m)return 50;let R=16;for(let W of m.hunks)for(let T of W.lines)R=Math.max(R,Di((T.type===" "?"+":T.type)+" "+T.text));return(R+9)*2},[m]),[L,J]=(0,Se.useState)(700),[Q,$]=(0,Se.useState)(0),G=(0,Se.useRef)(null),ce=(0,Se.useRef)(!1);(0,Se.useLayoutEffect)(()=>{G.current&&m&&(G.current.scrollLeft=0,G.current.scrollTop=N.current[m.path]||0)},[m?.path]);function ne(R){if(!m||R<0||R>=m.hunks.length)return;let W=m.hunks.slice(0,R+1).reduce((T,A)=>T+A.lines.length,0);J(T=>Math.max(T,W)),ce.current=!0,$(R)}(0,Se.useEffect)(()=>{if(ce.current){ce.current=!1;let R=G.current?.querySelector('[data-hunk="'+Q+'"]');R&&(R.open=!0,R.scrollIntoView({block:"start"}))}},[Q,L]),(0,Se.useEffect)(()=>{J(700),$(0)},[m?.path]);let U=R=>{let W=Math.min(80,Math.max(20,R));x(W),we("diff-split",W)},fe=R=>{let W=wn(Math.round(R),I.current?.clientWidth??1e3);ie(W),we("diff-tree-width",W)};if((0,Se.useEffect)(()=>{if(!i||m?.path!==i.path)return;let R=m.hunks.findIndex(T=>T.lines.some(A=>(i.side==="old"?A.oldNo:A.newNo)===i.line));if(R<0)return;ne(R),I.current&&I.current.clientWidth<=620&&h(!1);let W=requestAnimationFrame(()=>{let T=i.side||"new",A=G.current?.querySelector(`[data-${T}-line="${i.line}"]`);if(A){let ye=A.closest("details");ye&&(ye.open=!0),A.tabIndex=-1,A.focus({preventScroll:!0}),(A.querySelector(`td:nth-child(${T==="old"?1:2}) .kp-paired-line > span`)||A).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(W)},[i,m?.path,n]),!m)return(0,X.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let pe=async R=>{R&&c(await ot(R)?s("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):s("\u590D\u5236\u5931\u8D25","Copy failed"))},Ne=R=>{let W=R?.newNo??R?.oldNo;W!==void 0&&pe(`${m.path}:${W}`)},P=L,Y=m.hunks.reduce((R,W)=>R+W.lines.length,0);return(0,X.jsxs)("section",{className:"kp-changes",children:[(0,X.jsxs)("div",{className:"kp-change-toolbar",children:[(0,X.jsxs)("button",{ref:S,"aria-expanded":d,onClick:()=>h(!d),children:[(0,X.jsx)(K,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,X.jsx)("small",{children:p.length})]}),m.hunks.length>1&&(0,X.jsxs)(X.Fragment,{children:[(0,X.jsx)("button",{disabled:!Q,onClick:()=>ne(Q-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),"data-tooltip-align":"start",children:"\u2191"}),(0,X.jsxs)("small",{children:[Q+1,"/",m.hunks.length]}),(0,X.jsx)("button",{disabled:Q===m.hunks.length-1,onClick:()=>ne(Q+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),"data-tooltip-align":"start",children:"\u2193"})]}),(0,X.jsx)("span",{className:"kp-flex"}),n==="split"&&(0,X.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{we("diff-wrap",!u),k(!u)},children:[(0,X.jsx)(K,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,X.jsx)("button",{"aria-label":l,"data-tooltip":l,onClick:()=>e(n==="split"?"unified":"split"),children:(0,X.jsx)(K,{name:n==="split"?"split":"unified"})}),(0,X.jsx)("button",{"data-tooltip":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":s("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{pe(m.path)},children:(0,X.jsx)(K,{name:"copy"})}),(0,X.jsx)("button",{"data-tooltip":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Kt(Wt(t,"patch"),t.patch.diffText||t.bodyText,"text/x-patch"),children:(0,X.jsx)(K,{name:"download"})})]}),(0,X.jsxs)("div",{className:"kp-diff-workspace",ref:I,"data-tree-dragging":Z||void 0,style:{"--kp-file-tree-width":H+"px"},children:[(0,X.jsx)("nav",{hidden:!d,ref:R=>{R&&(R.inert=!d)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:v.map(([R,W])=>(0,X.jsxs)("details",{open:!0,children:[(0,X.jsx)(Ue,{children:R}),W.map(T=>(0,X.jsxs)("button",{"aria-current":T.path===m.path,onClick:()=>{a(T.path),I.current&&I.current.clientWidth<=620&&(h(!1),S.current?.focus({preventScroll:!0}))},children:[(0,X.jsx)(K,{name:"files",size:12}),T.path.split("/").pop()]},T.path))]},R))}),(0,X.jsx)("div",{className:"kp-tree-divider",hidden:!d,role:"separator",tabIndex:d?0:-1,"aria-orientation":"vertical","aria-label":s("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),title:s("\u62D6\u52A8\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Drag to resize the file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":H,onPointerDown:R=>{!R.isPrimary||R.button!==0||(R.preventDefault(),R.currentTarget.setPointerCapture(R.pointerId),z.current={id:R.pointerId,startX:R.clientX,startWidth:H,workspaceWidth:I.current?.clientWidth??1e3,collapseArmed:!1},q(!0))},onPointerMove:R=>{let W=z.current;if(!W||W.id!==R.pointerId)return;let T=W.startWidth+R.clientX-W.startX;if(W.collapseArmed=T<92,W.collapseArmed){fe(140);return}fe(wn(T,W.workspaceWidth))},onPointerUp:R=>{let W=z.current;W?.id===R.pointerId&&(z.current=void 0,q(!1),W.collapseArmed&&(h(!1),requestAnimationFrame(()=>S.current?.focus({preventScroll:!0}))))},onLostPointerCapture:()=>{z.current=void 0,q(!1)},onDoubleClick:()=>fe(220),onKeyDown:R=>{let W=R.shiftKey?32:12,T=Math.max(140,Math.min(360,(I.current?.clientWidth??1e3)-220)),A;if(R.key==="Home")A=140;else if(R.key==="End")A=T;else if(R.key==="ArrowLeft")A=H-W;else if(R.key==="ArrowRight")A=H+W;else return;R.preventDefault(),fe(wn(A,I.current?.clientWidth??1e3))}}),(0,X.jsxs)("div",{className:"kp-file-sheet","data-pan":n==="split"&&!u,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:G,onScroll:R=>{!R.currentTarget.clientHeight||N.current[m.path]===R.currentTarget.scrollTop||(N.current[m.path]=R.currentTarget.scrollTop,we("diff-scroll/"+t.id,N.current))},children:[(0,X.jsxs)("div",{className:"kp-file-meta",children:[(0,X.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[m.status]}),(0,X.jsxs)("code",{children:[m.oldPath!==m.newPath&&m.status==="renamed"?m.oldPath+" \u2192 ":"",m.path]}),(0,X.jsxs)("span",{className:"kp-plus",children:["+",m.additions]}),(0,X.jsxs)("span",{className:"kp-minus",children:["\u2212",m.deletions]})]}),!m.hunks.length&&(0,X.jsx)("p",{children:m.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),m.hunks.map((R,W)=>{if(P<=0)return null;let T=R.lines.slice(0,P);return P-=T.length,(0,X.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":W,children:[(0,X.jsxs)(Ue,{children:["@@ \u2212",R.oldStart,",",R.oldLines," +",R.newStart,",",R.newLines," @@ ",R.header]}),(0,X.jsx)("div",{className:"kp-code-scroll",children:n==="split"?(0,X.jsx)(Pi,{lines:T,wrap:u,split:g,tableWidth:M,onSplit:U,onEnsureWrap:()=>{k(!0),we("diff-wrap",!0)},t:s,onCopyLine:Ne}):(0,X.jsx)("table",{children:(0,X.jsx)("tbody",{children:T.map((A,ye)=>(0,X.jsxs)("tr",{"data-old-line":A.oldNo,"data-new-line":A.newNo,children:[(0,X.jsx)("th",{children:A.oldNo!==void 0&&(0,X.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${m.path}:${A.oldNo}`)},children:A.oldNo})}),(0,X.jsx)("th",{children:A.newNo!==void 0&&(0,X.jsx)("button",{type:"button",className:"kp-line-number",title:s("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{pe(`${m.path}:${A.newNo}`)},children:A.newNo})}),(0,X.jsxs)("td",{"data-change":A.type,children:[A.type," ",A.text]})]},ye))})})})]},m.path+"/"+W)}),L<Y&&(0,X.jsx)("button",{className:"kp-btn",onClick:()=>J(R=>R+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),t.patch.truncated&&(0,X.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}function Yt(t){let r=t.trim();return r===""||r.length>500||r.startsWith("-")||/[\s<>"'\\\u0000-\u001f\u007f]/.test(r)?!1:r.includes("@")}function Cn(t){return`'${t.replace(/'/g,"'\\''")}'`}function Ln(t,r){return`b4 ${t} ${Cn(r.trim())}`}function Hr(t,r){return[`b4 am --no-cover -n ver1 ${Cn(t.trim())}`,`b4 am --no-cover -n ver2 ${Cn(r.trim())}`,"b4 diff -m ver1.mbx ver2.mbx"].join(`
`)}function qr(t){return/^[0-9a-f]{7,40}$/i.test(t.trim())}function mn(t){let a=/\b[0-9a-f]{7,40}\b/i.exec(t.trim())?.[0]??"";return qr(a)?a.toLowerCase():void 0}function Wn(t,r=!1){return`git am${r?" --3way":""} ${Cn(t)}`}function Bn(t){if(!qr(t))throw new Error("Invalid commit hash");return`git show --stat ${t.trim().toLowerCase()}`}var gt=require("react");var V=require("react/jsx-runtime");function $r({id:t,parts:r,revisions:a,patchVersion:i,trailers:n={},t:e,notify:c,close:s}){let[p,l]=(0,gt.useState)(),[d,h]=(0,gt.useState)(()=>Ae("b4-dir","")),[u,k]=(0,gt.useState)(!1),[g,x]=(0,gt.useState)(),[N,I]=(0,gt.useState)(),[S,H]=(0,gt.useState)(""),[ie,Z]=(0,gt.useState)(!1),[q,z]=(0,gt.useState)(),[v,m]=(0,gt.useState)(!1),[M,L]=(0,gt.useState)(),J=r.find(T=>T.isCover),Q=r.length>1?J?.id??r[0]?.id??t:t,$=Wt({id:t,baseSubject:r[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),G=T=>n[T]??n[T.toLowerCase()]??Object.entries(n).find(([A])=>A.toLowerCase()===T.toLowerCase())?.[1]??[],ce=G("base-commit").find(T=>mn(T)!==void 0),ne=G("fixes").map(T=>mn(T)).find(T=>T!==void 0),U=[{key:"mbox",label:"b4 mbox",description:e("\u4E0B\u8F7D\u5B8C\u6574\u8BA8\u8BBA\u4E32 mbox","Download the full thread as mbox"),text:Yt(t)?Ln("mbox",t):"",target:t},{key:"am",label:"b4 am",description:e("\u51C6\u5907\u53EF git am \u7684\u8865\u4E01 mbox","Prepare a patch mbox for git am"),text:Yt(Q)?Ln("am",Q):"",target:Q},{key:"shazam",label:"b4 shazam",description:e("\u83B7\u53D6\u8865\u4E01\u7CFB\u5217\u5E76\u5E94\u7528\u5230\u5F53\u524D Git \u6811","Fetch and apply the series to the current Git tree"),text:Yt(Q)?Ln("shazam",Q):"",target:Q},{key:"git-am",label:"git am",description:e("\u5E94\u7528\u5BFC\u51FA\u7684\u7CFB\u5217 mbox","Apply the exported series mbox"),text:Wn($),target:$},{key:"git-am-3way",label:"git am --3way",description:e("\u4E09\u65B9\u5408\u5E76\u65B9\u5F0F\u5E94\u7528\u5BFC\u51FA\u7684 mbox","Apply the exported mbox with three-way merge"),text:Wn($,!0),target:$}];if(ce!==void 0){let T=mn(ce);T!==void 0&&U.push({key:"git-base",label:"git show base-commit",description:e("\u67E5\u770B\u8865\u4E01\u57FA\u7EBF\u63D0\u4EA4","Show the base commit of this patch"),text:Bn(T),target:T})}ne!==void 0&&U.push({key:"git-fixes",label:"git show Fixes",description:e("\u67E5\u770B\u4FEE\u590D\u63D0\u4EA4","Show the fixed commit"),text:Bn(ne),target:ne});let fe=a.filter(T=>Yt(T.id)).sort((T,A)=>(T.version??1)-(A.version??1)||T.date-A.date);if(fe.length>=2){let T=fe[fe.length-2],A=fe[fe.length-1];U.push({key:"diff",label:"b4 diff",description:e(`\u6BD4\u8F83 v${T.version??"?"} \u4E0E v${A.version??"?"}`,`Compare v${T.version??"?"} with v${A.version??"?"}`),text:Hr(T.id,A.id),target:A.id})}async function pe(T){let A=await ot(T);c(A?e("\u5DF2\u590D\u5236\u547D\u4EE4","Command copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}async function Ne(T){l(T);try{let A=await ue("export.mbox",{id:t,scope:T});Kt(Wt({id:t,baseSubject:r[0]?.baseSubject??t,patchVersion:void 0,patchIndex:void 0},"mbox"),A.content,"application/mbox"),c(A.missing>0?e(`\u5DF2\u5BFC\u51FA ${A.count} \u5C01\uFF0C${A.missing} \u5C01\u7F3A\u5C11\u539F\u59CB\u90AE\u4EF6`,`Exported ${A.count}, ${A.missing} missing source`):e(`\u5DF2\u5BFC\u51FA ${A.count} \u5C01\u90AE\u4EF6`,`Exported ${A.count} messages`))}catch(A){c(e("\u5BFC\u51FA\u5931\u8D25\uFF1A","Export failed: ")+(A instanceof Error?A.message:String(A)))}finally{l(void 0)}}async function P(T){H("");let A=d.trim();if(A===""){H(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}if(we("b4-dir",A),T==="mbox"){await Y(T,!1);return}k(!0);try{if(!(await ue("b4.run",{dir:A,id:t,command:T,previewOnly:!0})).clean){H(e("\u8BE5 Git \u5DE5\u4F5C\u6811\u5B58\u5728\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u8BF7\u5148\u63D0\u4EA4\u6216\u6682\u5B58\u540E\u518D\u8FD0\u884C\u3002","This Git work tree has uncommitted changes. Commit or stash them first."));return}x({command:T})}catch(ye){H(he(ye,e))}finally{k(!1)}}async function Y(T,A){let ye=d.trim();we("b4-dir",ye),H(""),k(!0),x(void 0);try{let $e=await ue("b4.run",{dir:ye,id:Q,command:T,confirm:A});I($e)}catch($e){H(he($e,e))}finally{k(!1)}}async function R(){let T=d.trim();if(T===""){H(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}we("b4-dir",T),H(""),m(!0);try{let A=await ue("series.check",{id:t,dir:T});L(A)}catch(A){H(he(A,e))}finally{m(!1)}}async function W(){let T=d.trim();if(T===""){H(e("\u8BF7\u586B\u5199\u672C\u5730\u76EE\u5F55\u7684\u7EDD\u5BF9\u8DEF\u5F84\u3002","Enter an absolute local directory path."));return}we("b4-dir",T),H(""),Z(!0);try{let A=ce===void 0?void 0:mn(ce),ye=await ue("git.info",{dir:T,...A===void 0?{}:{baseCommit:A}});z(ye)}catch(A){H(he(A,e))}finally{Z(!1)}}return(0,V.jsx)($t,{title:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),closeLabel:e("\u5173\u95ED","Close"),close:s,children:(0,V.jsxs)("section",{className:"kp-dev-tools",children:[(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsx)("div",{className:"kp-dev-command-head",children:(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5728\u672C\u673A\u8FD0\u884C b4","Run b4 locally")}),(0,V.jsx)("small",{children:e("\u53EA\u5141\u8BB8 mbox / am / shazam\uFF0C\u4F7F\u7528\u53C2\u6570\u6570\u7EC4\u8C03\u7528\uFF0C\u4E0D\u7ECF shell","Whitelisted mbox / am / shazam, spawned without a shell")})]})}),(0,V.jsx)("input",{className:"kp-dev-dir",value:d,placeholder:e("\u672C\u5730\u5185\u6838\u4ED3\u5E93\u7EDD\u5BF9\u8DEF\u5F84\uFF0C\u4F8B\u5982 /home/me/linux","/absolute/path/to/linux"),"aria-label":e("\u672C\u5730\u76EE\u5F55\u8DEF\u5F84","Local directory path"),onChange:T=>h(T.target.value)}),(0,V.jsx)("div",{className:"kp-dev-export-actions",children:["mbox","am","shazam"].map(T=>(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:u||!d.trim()||!Yt(Q),onClick:()=>{P(T)},children:u?e("\u8FD0\u884C\u4E2D\u2026","Running\u2026"):`b4 ${T}`},T))}),g&&(0,V.jsxs)("div",{className:"kp-dev-confirm",role:"alert",children:[(0,V.jsx)("p",{children:g.command==="am"?e("b4 am \u4F1A\u5728\u8BE5\u76EE\u5F55\u5199\u5165\u63D0\u53D6\u51FA\u7684\u8865\u4E01\u6587\u4EF6\u3002","b4 am writes extracted patch files into this directory."):e("b4 shazam \u4F1A\u76F4\u63A5\u628A\u8865\u4E01\u7CFB\u5217\u5E94\u7528\u5230\u5F53\u524D Git \u5206\u652F\u3002","b4 shazam applies the series directly to the current Git branch.")}),(0,V.jsx)("code",{children:d.trim()}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",onClick:()=>x(void 0),children:e("\u53D6\u6D88","Cancel")}),(0,V.jsx)("button",{type:"button",className:"kp-btn kp-primary",onClick:()=>{Y(g.command,!0)},children:e("\u786E\u8BA4\u8FD0\u884C","Confirm and run")})]})]}),S&&(0,V.jsx)("p",{className:"kp-notice",role:"alert",children:S}),N&&(0,V.jsxs)("div",{className:"kp-dev-output",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsx)("code",{children:N.command}),(0,V.jsx)("small",{children:N.code===0?e("\u6210\u529F","Success"):e("\u9000\u51FA\u7801 ","Exit code ")+String(N.code)})]}),(N.stdout||N.stderr)&&(0,V.jsx)("pre",{className:"kp-dev-code",children:N.stdout+(N.stderr?`
`+N.stderr:"")})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u68C0\u67E5\u80FD\u5426\u5E72\u51C0\u5E94\u7528","Check whether it applies")}),(0,V.jsx)("small",{children:e("\u4F7F\u7528\u4E34\u65F6 Git \u7D22\u5F15\u9010\u5C01\u68C0\u67E5\uFF0C\u4E0D\u4F1A\u6539\u52A8\u5DE5\u4F5C\u533A\u548C\u6682\u5B58\u533A","Checks patches against a temporary Git index; leaves your tree untouched")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:v||!d.trim(),onClick:()=>{R()},children:v?e("\u68C0\u67E5\u4E2D\u2026","Checking\u2026"):e("\u68C0\u67E5\u5E94\u7528","Check")})]}),M&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsx)("p",{children:M.clean?e(`\u53EF\u5728 HEAD ${M.head} \u4E0A\u5E72\u51C0\u5E94\u7528 ${M.applied}/${M.total} \u4E2A\u8865\u4E01\u3002`,`All ${M.applied}/${M.total} patches apply cleanly onto ${M.head}.`):e(`\u524D ${M.applied}/${M.total} \u4E2A\u8865\u4E01\u53EF\u5E94\u7528\uFF0C\u5728\u201C${M.failed?.subject??""}\u201D\u5931\u8D25\u3002`,`${M.applied}/${M.total} applied, failed at "${M.failed?.subject??""}".`)}),M.baseCommit&&(0,V.jsx)("small",{children:M.baseCommit.present?e("\u57FA\u7EBF\u63D0\u4EA4\u5DF2\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is present: ")+M.baseCommit.sha.slice(0,12):e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\u4E2D\uFF1A","Base commit is missing: ")+M.baseCommit.sha.slice(0,12)}),M.warnings.includes("dirty-worktree")&&(0,V.jsx)("small",{children:e("\u63D0\u793A\uFF1A\u5F53\u524D\u5DE5\u4F5C\u6811\u6709\u672A\u63D0\u4EA4\u6539\u52A8\uFF0C\u4F46\u68C0\u67E5\u4F7F\u7528\u4E34\u65F6\u7D22\u5F15\uFF0C\u4E0D\u53D7\u5F71\u54CD\u3002","Note: your work tree has uncommitted changes; the check uses a temporary index.")}),M.failed?.error&&(0,V.jsx)("pre",{className:"kp-dev-code",children:M.failed.error})]})]}),(0,V.jsxs)("div",{className:"kp-dev-check",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u4ED3\u5E93\u4FE1\u606F\uFF08\u53EA\u8BFB\uFF09","Repository info (read-only)")}),(0,V.jsx)("small",{children:e("\u67E5\u770B\u5F53\u524D\u5206\u652F\u3001HEAD\u3001\u5DE5\u4F5C\u6811\u72B6\u6001\u548C\u6700\u8FD1\u63D0\u4EA4","Inspect branch, HEAD, work tree state and recent commits")})]}),(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:ie||!d.trim(),onClick:()=>{W()},children:ie?e("\u8BFB\u53D6\u4E2D\u2026","Reading\u2026"):e("\u8BFB\u53D6\u4FE1\u606F","Read info")})]}),q&&(0,V.jsxs)("div",{className:"kp-dev-output",role:"status",children:[(0,V.jsxs)("p",{children:[e("\u5206\u652F\uFF1A","Branch: "),(0,V.jsx)("code",{children:q.branch})," \xB7 HEAD ",(0,V.jsx)("code",{children:q.head})," \xB7 ",q.dirty?e("\u5DE5\u4F5C\u6811\u6709\u6539\u52A8","Work tree has changes"):e("\u5DE5\u4F5C\u6811\u5E72\u51C0","Work tree is clean")]}),q.dirty&&q.status&&(0,V.jsx)("pre",{className:"kp-dev-code",children:q.status}),q.recent&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("small",{children:e("\u6700\u8FD1\u63D0\u4EA4","Recent commits")}),(0,V.jsx)("pre",{className:"kp-dev-code",children:q.recent})]}),q.baseCommit&&(q.baseCommit.present?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\uFF1A","Base commit: "),(0,V.jsx)("code",{children:q.baseCommit.sha.slice(0,12)})]}),q.baseCommit.summary&&(0,V.jsx)("pre",{className:"kp-dev-code",children:q.baseCommit.summary})]}):(0,V.jsxs)("small",{children:[e("\u57FA\u7EBF\u63D0\u4EA4\u4E0D\u5728\u672C\u5730\u4ED3\u5E93\uFF1A","Base commit is missing locally: "),(0,V.jsx)("code",{children:q.baseCommit.sha.slice(0,12)})]}))]})]})]}),(0,V.jsx)("div",{className:"kp-dev-export",children:(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:e("\u5BFC\u51FA mbox","Export mbox")}),(0,V.jsx)("small",{children:e("\u79BB\u7EBF\u4FDD\u5B58\u8BA8\u8BBA\u4E32\u548C\u8865\u4E01\u7CFB\u5217\uFF0C\u53EF\u76F4\u63A5\u7528\u4E8E git am \u6216\u90AE\u4EF6\u5BA2\u6237\u7AEF","Save threads and series for git am or mail clients")})]}),(0,V.jsxs)("div",{className:"kp-dev-export-actions",children:[(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!p,onClick:()=>{Ne("thread")},children:p==="thread"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8BA8\u8BBA\u4E32","Thread")}),r.length>1&&(0,V.jsx)("button",{type:"button",className:"kp-btn",disabled:!!p,onClick:()=>{Ne("series")},children:p==="series"?e("\u5BFC\u51FA\u4E2D\u2026","Exporting\u2026"):e("\u8865\u4E01\u7CFB\u5217","Series")})]})]})}),(0,V.jsxs)("div",{className:"kp-dev-head",children:[(0,V.jsx)("strong",{children:e("b4 \u547D\u4EE4","b4 commands")}),(0,V.jsx)("small",{children:r.length>1?e("\u4F7F\u7528\u7CFB\u5217 cover letter \u4F5C\u4E3A\u76EE\u6807","Using the series cover letter"):i?`v${i}`:""})]}),U.map(T=>(0,V.jsxs)("div",{className:"kp-dev-command",children:[(0,V.jsxs)("div",{className:"kp-dev-command-head",children:[(0,V.jsxs)("div",{children:[(0,V.jsx)("strong",{children:T.label}),(0,V.jsx)("small",{children:T.description})]}),(0,V.jsxs)("button",{type:"button",className:"kp-btn",disabled:T.text==="",onClick:()=>{pe(T.text)},children:[(0,V.jsx)(K,{name:"copy",size:13}),e("\u590D\u5236","Copy")]})]}),T.text?(0,V.jsx)("pre",{className:"kp-dev-code",children:T.text}):(0,V.jsx)("p",{className:"kp-muted",children:e("\u5F53\u524D\u90AE\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 Message-ID","No valid Message-ID")})]},T.key)),(0,V.jsx)("p",{className:"kp-muted",children:e("\u547D\u4EE4\u9700\u8981\u5728\u672C\u673A\u5DF2\u5B89\u88C5 b4 \u540E\u8FD0\u884C\uFF0C\u590D\u5236\u540E\u53EF\u5728\u7EC8\u7AEF\u4E2D\u6267\u884C\u3002","These commands require b4 on your machine. Copy and run them in a terminal.")})]})})}var E=require("react/jsx-runtime"),On=new Map;function Ii({id:t,filename:r,t:a,notify:i}){let[n,e]=(0,ge.useState)(),[c,s]=(0,ge.useState)("");(0,ge.useEffect)(()=>{let l=new AbortController;return ue("raw.get",{id:t},l.signal).then(d=>{l.signal.aborted||e(d)}).catch(d=>{l.signal.aborted||s(he(d,a))}),()=>l.abort()},[t]);async function p(l){i(await ot(l)?a("\u5DF2\u590D\u5236","Copied"):a("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,E.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":a("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,E.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":a("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,E.jsxs)("button",{"aria-label":a("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>p(t),children:[(0,E.jsx)(K,{name:"hash",size:14}),(0,E.jsx)("span",{children:a("\u590D\u5236 ID","Copy ID")})]}),(0,E.jsxs)("button",{"aria-label":a("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>p("https://lore.kernel.org/all/"+encodeURIComponent(t)+"/"),children:[(0,E.jsx)(K,{name:"link",size:14}),(0,E.jsx)("span",{children:a("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,E.jsxs)("button",{"aria-label":a("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!n?.available,onClick:()=>n&&p(n.raw),children:[(0,E.jsx)(K,{name:"copy",size:14}),(0,E.jsx)("span",{children:a("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,E.jsxs)("button",{"aria-label":a("\u5BFC\u51FA .eml","Export .eml"),disabled:!n?.available,onClick:()=>n&&Kt(r,n.raw,"message/rfc822"),children:[(0,E.jsx)(K,{name:"download",size:14}),(0,E.jsx)("span",{children:a("\u5BFC\u51FA .eml","Export .eml")})]})]}),n?.available?(0,E.jsx)("pre",{className:"kp-raw",children:n.raw}):(0,E.jsx)("p",{children:c||(n?a("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):a("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Ai({label:t}){return(0,E.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":t,children:[(0,E.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,E.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,E.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,E.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,E.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,E.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,E.jsx)("span",{className:"kp-sr-only",children:t})]})}function Wr({compareFrom:t,openLetter:r,id:a,row:i,box:n,t:e,locale:c,select:s,selectPart:p,notify:l,active:d,onReady:h,aiOpen:u,closeAi:k,overlay:g,divider:x,parent:N,back:I}){let[S,H]=(0,ge.useState)(),[ie,Z]=(0,ge.useState)(""),[q,z]=(0,ge.useState)(0),[v]=(0,ge.useState)(()=>Ae("position/"+a,{})),[m,M]=(0,ge.useState)(t?"versions":r?"letter":["raw","letter","thread","files","versions"].includes(v.tab||"")?v.tab:"letter"),[L,J]=(0,ge.useState)(v.file),[Q,$]=(0,ge.useState)(!1),G=(0,ge.useId)(),ce=(0,ge.useRef)(v.positions||{}),ne=m==="files"?m+"/"+(L||""):m,U=n.diffMode,fe=w=>{n.setDiffMode(w),Tt({diffMode:w})},[pe,Ne]=(0,ge.useState)(m==="thread"),[P,Y]=(0,ge.useState)(m==="files"),[R,W]=(0,ge.useState)(m==="letter"),[T,A]=(0,ge.useState)(!1),[ye,$e]=(0,ge.useState)(""),[C,oe]=(0,ge.useState)(!1);(0,ge.useEffect)(()=>{u&&S?.mail&&oe(!0)},[u,S?.mail]),(0,ge.useEffect)(()=>{d&&h(S?.mail?a:void 0)},[d,h,a,S?.mail]);let le=(0,ge.useRef)(),ze=(0,ge.useRef)(null),de=(0,ge.useRef)(),me=(0,ge.useRef)();function rt(w){w instanceof HTMLDetailsElement&&(w.open=!0);let F=w.parentElement;for(;F;)F instanceof HTMLDetailsElement&&(F.open=!0),F=F.parentElement;w.tabIndex=-1,w.focus({preventScroll:!0}),w.scrollIntoView({block:"center"}),w.classList.remove("kp-citation-target"),w.offsetWidth,w.classList.add("kp-citation-target"),clearTimeout(de.current),de.current=setTimeout(()=>w.classList.remove("kp-citation-target"),1600)}function te(w,F,ee=0){let je=ze.current,Fe=null;if(w!==void 0?Fe=Array.from(je?.querySelectorAll('[data-paragraph="'+(w-1)+'"]')??[]).find(Ve=>!Ve.closest("[hidden]"))??null:F&&(Fe=Array.from(je?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(Ve=>!Ve.closest("[hidden]")&&Ve.textContent?.includes(F))??null),!Fe&&(w!==void 0||F)&&ee<12){me.current!==void 0&&cancelAnimationFrame(me.current),me.current=requestAnimationFrame(()=>te(w,F,ee+1));return}Fe&&rt(Fe)}(0,ge.useEffect)(()=>{let w=new AbortController;return Z(""),at({id:a,fetch:!0},w.signal).then(F=>{w.signal.aborted||(H(F),Z(F.error||""))}).catch(F=>{w.signal.aborted||Z(he(F,e))}),()=>w.abort()},[a,q]),(0,ge.useEffect)(()=>()=>le.current?.abort(),[]),(0,ge.useEffect)(()=>()=>{me.current!==void 0&&cancelAnimationFrame(me.current),clearTimeout(de.current)},[]),(0,ge.useEffect)(()=>{if(!d||!S?.mail)return;let w=a.toLowerCase(),F=On.get(w);F&&(On.delete(w),M("letter"),te(F.line,F.quote))},[d,S?.mail,a]),(0,ge.useLayoutEffect)(()=>{if(!S)return;m==="thread"&&Ne(!0),m==="files"&&Y(!0),m==="letter"&&W(!0);let w=ze.current;w&&(w.scrollTop=ce.current[ne]||0),we("position/"+a,{tab:m,file:L,positions:ce.current})},[m,ne,S,L,a,pe,P,R]);let se=S?.summary,ke=S?.mail,xe=n.settings.aiLanguage==="auto"?c:n.settings.aiLanguage,Ge=se?.baseSubject||(i.id===a?i.title:""),Re=!!n.flags.favorite[a.toLowerCase()],Ye=!!n.flags.read?.[a.toLowerCase()],pt=n.flags.watch?.[a.toLowerCase()]!==void 0,De=S?.thread,Ze=ke?.patch.files||[],ct=S?.revisions?.items||[],qe=S?.seriesParts||[],Zt={letter:"envelope",raw:"document",thread:"chat",files:"diff",versions:"versions"},Ct=[["letter",e("\u6B63\u6587","Letter")]];Ct.push(["thread",e("\u8BA8\u8BBA","Discussion"),Math.max(0,(De?.count??1)-1)]),(Ze.length||!S)&&Ct.push(["files",e("\u4EE3\u7801\u5DEE\u5F02","Diff"),Ze.length]),(ct.length>1||(se?.patchVersion??i.version??0)>1)&&Ct.push(["versions",e("\u7248\u672C","Versions"),ct.length]),Ct.push(["raw",e("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let it={action:"plain",scope:"mail",label:e("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:e("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+Ge,citationHint:ke&&ke.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#P<number>). Passage anchors: "+It(ke).slice(0,8).map((w,F)=>"P"+(F+1)+"="+w.text.slice(0,75)).join(" | "):void 0},Jt={action:"explain",scope:"series",label:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length,source:e("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+qe.length},Je={action:"thread-summary",scope:"thread",label:e("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:e("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(De?.count??0)},Xe={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(a)+"#L<number>).",scope:"file",filePath:L||Ze[0]?.path,label:e("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:L||Ze[0]?.path||""},ut={mail:it,...ke?.isPatch?{patch:it}:{discuss:it},...qe.length>1?{series:Jt}:{},...(De?.count??0)>1?{thread:Je}:{},...m==="files"&&Xe.filePath?{file:Xe}:{}},Lt=(n.settings.followUpPrompts??dn(e)).flatMap(w=>{if(!w.visible)return[];let F=ut[w.scope];return F?[{...F,label:w.text}]:[]}),Be=m==="files"?Xe:m==="thread"?Je:it,Ie=[...De?.flat.map(w=>w.summary)??[],...qe],Oe=Array.from(new Map([...se?[se]:[],...Ie].map(w=>[w.id,{id:w.id,title:w.baseSubject||w.subject,author:w.fromName}])).values()),[kt,zt]=(0,ge.useState)(),[bt,Nt]=(0,ge.useState)(""),[Vt,Rt]=(0,ge.useState)(!1);function et(w){Nt(w.location.path),zt(w)}function jt(){let w=kt?.origin;zt(void 0),requestAnimationFrame(()=>w?.focus({preventScroll:!0}))}let[Ft,Xt]=(0,ge.useState)();function en(w,F,ee,je){if(F&&Ze.some(Fe=>Fe.path===F))Ht(F),ee&&Xt({path:F,line:ee,sequence:Date.now()});else if(w===a)M("letter"),te(ee,je);else{let Fe=Oe.find(Ke=>Ke.id===w)||De?.flat.find(Ke=>Ke.id===w)?.summary;Fe&&((ee!==void 0||je!==void 0)&&On.set(w.toLowerCase(),{line:ee,quote:je}),s(w,"title"in Fe?Fe.title:Fe.baseSubject))}g&&k()}let tn={...it,action:"custom",label:e("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",it.citationHint].filter(Boolean).join(`
`)};function Ht(w){J(w),M("files")}async function qt(){if(le.current)return;let w=new AbortController;le.current=w,A(!0),$e("");try{let F=await ue("thread.load",{id:a,fetchRemote:!0},w.signal);if(w.signal.aborted)return;if(F.error&&$e(F.error),F.thread&&H(ee=>ee&&{...ee,thread:F.thread}),F.thread&&!F.error){let ee=await at({id:a,fetch:!1},w.signal);w.signal.aborted||H({...ee,thread:F.thread})}}catch(F){w.signal.aborted||$e(he(F,e))}finally{le.current=void 0,w.signal.aborted||A(!1)}}let vt=ke?.fromName||se?.fromName||(a===i.id?i.author:""),o=ke?.fromEmail||se?.fromEmail||(a===i.id?i.authorEmail:""),y=vt&&o&&vt!==o?`${vt} <${o}>`:o||vt,D=ke?.mime?.to??ke?.to??se?.to??[],_=ke?.mime?.cc??[],j=ke?.rawHeaders?.find(([w])=>w.toLowerCase()==="date")?.[1]||Mt(se?.date||(a===i.id?i.date:0),c);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)("div",{hidden:!!kt,className:"kp-primary-column","data-covered":g&&u,ref:w=>{w&&(w.inert=g&&u)},children:[N&&(0,E.jsxs)("button",{className:"kp-return",onClick:I,children:[(0,E.jsx)(K,{name:"back",size:14}),e("\u8FD4\u56DE ","Back to "),N]}),(0,E.jsxs)("header",{className:"kp-letterhead",children:[(0,E.jsx)("h2",{children:(0,E.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":Q,"aria-controls":G,onClick:()=>$(!Q),children:[(0,E.jsx)("span",{children:Ge||e("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,E.jsx)(K,{name:"right",size:15})]})}),(0,E.jsxs)("div",{className:"kp-byline",children:[(0,E.jsx)("span",{className:"kp-sender",title:se?.fromEmail,children:vt}),(0,E.jsx)("span",{children:"\xB7"}),(0,E.jsx)("span",{className:"kp-origin",children:se?.list||i.list}),(0,E.jsx)("time",{children:Mt(se?.date||i.date,c)}),(0,E.jsxs)("span",{className:"kp-type",children:[(0,E.jsx)(fn,{type:se?.type||i.type,version:se?.patchVersion,t:e}),se?.patchTotal?" \xB7 "+(se.isCover?e("\u7CFB\u5217\u8BF4\u660E \xB7 "+se.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+se.patchTotal+" patches"):e("\u7B2C "+se.patchIndex+" \u4E2A\uFF0C\u5171 "+se.patchTotal+" \u4E2A","Patch "+se.patchIndex+" of "+se.patchTotal)):""]}),(0,E.jsx)("span",{className:"kp-flex"}),(0,E.jsx)(Ce,{icon:"star",label:Re?e("\u53D6\u6D88\u6536\u85CF","Unstar"):e("\u6536\u85CF\u90AE\u4EF6","Star message"),active:Re,onClick:()=>{n.favorite(a,!Re)}}),(0,E.jsx)(Ce,{icon:"check",label:Ye?e("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):e("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:Ye,onClick:()=>{n.markRead(a,!Ye)}}),(0,E.jsx)(Ce,{icon:"bell",label:pt?e("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):e("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:pt,onClick:()=>{n.watch(a,!pt)}}),(0,E.jsx)(Ce,{icon:"hash",label:e("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let w=await ot(a);l(w?e("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,E.jsx)(Ce,{icon:"link",label:e("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let w=await ot("https://lore.kernel.org/all/"+encodeURIComponent(a)+"/");l(w?e("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):e("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,E.jsx)(Ce,{icon:"raw",label:e("\u5F00\u53D1\u5DE5\u5177","Developer tools"),onClick:()=>Rt(!0)}),(0,E.jsx)("a",{className:"kp-tool","aria-label":e("\u5728 Lore \u6253\u5F00","Open on Lore"),"data-tooltip":e("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(a)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,E.jsx)(K,{name:"external"})})]}),(0,E.jsx)("div",{id:G,children:(0,E.jsx)(yt,{open:Q,children:(0,E.jsxs)("dl",{className:"kp-address-details",children:[y&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("dt",{children:e("\u53D1\u4EF6\u4EBA","From")}),(0,E.jsx)("dd",{children:y})]}),D.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("dt",{children:e("\u6536\u4EF6\u4EBA","To")}),(0,E.jsx)("dd",{children:D.join(", ")})]}),_.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("dt",{children:e("\u6284\u9001","Cc")}),(0,E.jsx)("dd",{children:_.join(", ")})]}),(0,E.jsx)("dt",{children:e("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,E.jsx)("dd",{children:j})]})})})]}),(0,E.jsxs)("nav",{className:"kp-tabs","aria-label":e("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[Ct.map(([w,F,ee])=>(0,E.jsxs)("button",{disabled:!S&&w!=="letter",className:"kp-view-button","aria-label":ee?F+" ("+ee+")":F,"aria-pressed":m===w,onClick:()=>M(w),children:[(0,E.jsx)(K,{name:Zt[w],size:14}),(0,E.jsx)("span",{children:F}),!!ee&&(0,E.jsx)("small",{children:ee})]},w)),(0,E.jsx)("span",{className:"kp-flex"})]}),(0,E.jsx)("div",{className:"kp-reading-layout",children:(0,E.jsxs)("div",{className:"kp-letter-scroll",ref:ze,onScroll:w=>{!S||!w.currentTarget.clientHeight||(ce.current[ne]=w.currentTarget.scrollTop,we("position/"+a,{tab:m,file:L,positions:ce.current}))},children:[ie&&(0,E.jsxs)("div",{className:"kp-notice",role:"alert",children:[ie," ",(0,E.jsx)("button",{onClick:()=>z(w=>w+1),children:e("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(R||m==="letter")&&(0,E.jsx)("div",{className:"kp-document",hidden:m!=="letter",children:ke?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Ar,{inspect:et,mail:ke,images:n.settings.loadRemoteImages,language:xe,visible:d&&m==="letter",budget:n.settings.aiContextBudget,t:e,notify:l},a+xe),(0,E.jsx)(yr,{mail:ke,parts:qe,select:p,showFile:Ht,t:e})]}):ie?(0,E.jsx)("p",{className:"kp-muted",children:se?.excerpt}):(0,E.jsx)(Ai,{label:e("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(m==="thread"||pe)&&(0,E.jsx)("div",{hidden:m!=="thread",children:(0,E.jsx)(zr,{inspect:et,visible:d&&m==="thread",language:xe,budget:n.settings.aiContextBudget,thread:De,id:a,locale:c,t:e,busy:T,error:ye,load:qt,open:w=>{if(w===a){M("letter");return}let F=De?.flat.find(ee=>ee.id===w)?.summary;s(w,F?.baseSubject||F?.subject,F?on({kind:"mail",summary:F,favorite:!!n.flags.favorite[w.toLowerCase()],replyCount:0,isReply:!!F.inReplyTo}):void 0)}},a+xe)}),(m==="files"||P)&&ke&&(0,E.jsx)("div",{className:"kp-diff-view",hidden:m!=="files",children:(0,E.jsx)($n,{mail:ke,t:e,notify:l,path:L,selectPath:J,lineJump:Ft,mode:U,setMode:fe})}),m==="versions"&&ke&&(0,E.jsx)(Tr,{mail:ke,items:ct,compareFrom:t,t:e,select:(w,F,ee)=>s(w,F,ee?{key:ee.id,id:ee.id,list:se?.list||i.list,title:ee.subject,author:ee.author,date:ee.date,type:"patch",...ee.version===void 0?{}:{version:ee.version},...ee.total===void 0?{}:{parts:ee.total},memberIds:[ee.id],replies:0}:void 0),original:()=>{M("letter"),requestAnimationFrame(()=>ze.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))},onSearchVersions:async()=>{let w=await ue("versions.refresh",{id:a}),F=await at({id:a,fetch:!1});return H(ee=>ee&&{...ee,revisions:F.revisions??w.revisions??ee.revisions,seriesParts:F.seriesParts?.length||w.seriesParts.length?F.seriesParts??w.seriesParts:ee.seriesParts}),w}}),m==="raw"&&(0,E.jsx)(Ii,{id:a,filename:Wt(se||{baseSubject:i.title,id:a,patchVersion:i.version},"eml"),t:e,notify:l})]})})]}),kt&&(0,E.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":g&&u,ref:w=>{w&&(w.inert=g&&u)},children:[(0,E.jsxs)("button",{className:"kp-return",onClick:jt,children:[(0,E.jsx)(K,{name:"back",size:14})," ",e("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,E.jsx)("h3",{children:kt.mail.subject}),(0,E.jsx)("div",{className:"kp-diff-view",children:(0,E.jsx)($n,{mail:kt.mail,path:bt,selectPath:Nt,mode:U,setMode:fe,notify:l,t:e,lineJump:kt.location})})]}),x,(u||C)&&S?.mail&&(0,E.jsx)("aside",{hidden:!u,ref:w=>{w&&(w.inert=!u)},className:"kp-companion kp-analysis","aria-label":e("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,E.jsx)(Fr,{id:a,timeline:S&&(0,E.jsx)(kr,{data:S,lists:n.settings.watchedLists,language:xe,locale:c,budget:n.settings.aiContextBudget,t:e,open:s}),initial:tn,choices:Lt,current:Be,evidence:Oe,showSuggestions:n.settings.showFollowUpSuggestions!==!1,viewSource:en,language:xe,t:e,notify:l,close:k},a+xe+n.settings.aiModel+n.settings.aiProvider)}),Vt&&(0,E.jsx)($r,{id:a,parts:qe,revisions:ct,patchVersion:se?.patchVersion,trailers:ke?.patch?.trailers??{},t:e,notify:l,close:()=>Rt(!1)})]})}var Br=`.kp {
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
`;var b=require("react/jsx-runtime");function Vn(t){let{t:r}=t.useLocale(),[a,i]=(0,ae.useState)(),[n,e]=(0,ae.useState)(""),[c,s]=(0,ae.useState)(0);return(0,ae.useEffect)(()=>{let p=new AbortController;return e(""),ue("bootstrap",{},p.signal).then(l=>{p.signal.aborted||i(l)}).catch(l=>{p.signal.aborted||e(he(l,r))}),()=>p.abort()},[c]),(0,b.jsxs)("div",{className:"kp","data-compact":t.compact?"true":void 0,children:[(0,b.jsx)("style",{children:Br}),a?(0,b.jsx)(qi,{boot:a,...t}):n?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)(K,{name:"post",size:30}),(0,b.jsx)("p",{children:n}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>s(p=>p+1),children:r("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(Hi,{label:r("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function Hi({label:t}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":t,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(r,a)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},a))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:t})]})}function qi({boot:t,useLocale:r}){let a=(0,ae.useRef)(o=>o),i=(0,ae.useCallback)(o=>he(o,a.current),[]),n=sr(t,i),{t:e,locale:c}=r(n.settings.locale);a.current=e;let[s,p]=(0,ae.useState)(()=>t.listCatalog??t.knownLists.map(o=>({name:o,description:""})));(0,ae.useEffect)(()=>{let o=new AbortController;return ue("catalog.get",{},o.signal).then(y=>{o.signal.aborted||!Array.isArray(y.entries)||y.entries.length===0||p(y.entries)}).catch(()=>{}),()=>o.abort()},[n.settings.http.baseUrl]);let[l,d]=(0,ae.useState)(),[h,u]=(0,ae.useState)("inbox"),[k,g]=(0,ae.useState)(!1),x=(0,ae.useRef)(null),[N,I]=(0,ae.useState)(),S=N===void 0?void 0:N<=730,[H,ie]=(0,ae.useState)(()=>{let o=Ae("inbox-width",0);if(typeof o=="number"&&o>0)return o;let y=t.ui.inboxWidth;return typeof y=="number"&&y>0?y:void 0}),[Z,q]=(0,ae.useState)(()=>{let o=Ae("ai-width",0);if(typeof o=="number"&&o>0)return o;let y=t.ui.aiWidth;return typeof y=="number"&&y>0?y:void 0}),[z,v]=(0,ae.useState)(!1),[m,M]=(0,ae.useState)(),[L,J]=(0,ae.useState)(),Q=(0,ae.useRef)(null),$=(0,ae.useRef)(null),G=(0,ae.useCallback)(()=>{M(void 0),requestAnimationFrame(()=>Q.current?.focus({preventScroll:!0}))},[]);(0,ae.useEffect)(()=>{let o=x.current,y=()=>I(o.clientWidth);y();let D=new ResizeObserver(y);return D.observe(o),()=>D.disconnect()},[]),(0,ae.useEffect)(()=>{let o=y=>{let D=$.current;D?.open&&!D.contains(y.target)&&(D.open=!1)};return document.addEventListener("pointerdown",o),()=>document.removeEventListener("pointerdown",o)},[]);let[ce,ne]=(0,ae.useState)(n.bookmark?.trail??[]),[U,fe]=(0,ae.useState)(!1),[pe,Ne]=(0,ae.useState)(0),P=(0,ae.useRef)(),Y=(0,ae.useRef)([]),R=(0,ae.useRef)(new Map),W=(0,ae.useRef)(),T=(0,ae.useRef)(null),[A,ye]=(0,ae.useState)(!1),[$e,C]=(0,ae.useState)(""),oe=(0,ae.useRef)(),le=(0,ae.useRef)(null),[ze,de]=(0,ae.useState)(!1),me=(0,ae.useRef)(null),rt=(0,ae.useRef)(null),te=(0,ae.useRef)(null),se=[...new Set([...n.settings.watchedLists,...Object.keys(t.listCounts||{}),...n.scope?[n.scope]:[]])].filter(o=>!s.some(y=>y.name===o)),ke=[...s.map(o=>o.name),...se],xe=n.selected,Ge=xe?[{id:xe.id,title:xe.title},...ce]:[],Re=Ge.at(-1)?.id,Ye=ce.at(-1)?.seriesRow,pt=(0,ae.useMemo)(()=>{if(n.filter!=="unread")return n.rows;let o=Re?.toLowerCase();return n.rows.filter(y=>{let D=y.memberIds??[y.id];return D.some(_=>!n.flags.read?.[_.toLowerCase()])?!0:o!==void 0&&(y.id.toLowerCase()===o||D.some(_=>_.toLowerCase()===o))})},[n.rows,n.filter,n.flags.read,Re]),De=(0,ae.useMemo)(()=>{let o=pt,y=Re?.toLowerCase(),D=o.findIndex(F=>F.id.toLowerCase()===y);if(D!==-1)return{rows:o,current:D};let _=y!==void 0?o.findIndex(F=>F.memberIds?.some(ee=>ee.toLowerCase()===y)):-1,j=Ye?_:-1,w=j>=0?j:Ye&&_>=0?_:o.findIndex(F=>F.key===xe?.key);if(Ye&&w>=0){let F=o.slice();return F.splice(w+1,0,Ye),{rows:F,current:w+1,nested:Ye}}return!Ye&&_>=0?{rows:o,current:_}:{rows:o,current:w}},[pt,Re,xe?.key,Ye]),Ze=(0,ae.useRef)(!1),ct=!!Re&&m===Re&&(!S||h==="mail"),qe=tr(N??1e3,k,ct,H,Z);function Zt(o,y){ie(o),y&&(we("inbox-width",o??0),Tt({inboxWidth:o??0}))}function Ct(o,y){q(o),y&&(we("ai-width",o??0),Tt({aiWidth:o??0}))}function it(o,y,D){let _=Ge.findIndex(j=>j.id===o);_!==Ge.length-1&&(M(void 0),D&&(Ze.current=!0),_>=0?Y.current.length=_:Y.current.push(document.activeElement),ne(j=>_>=0?j.slice(0,_):[...j,{id:o,title:y||o,seriesRow:D}]),fe(!0))}function Jt(){M(void 0),ne(y=>y.slice(0,-1));let o=Y.current.pop();requestAnimationFrame(()=>o?.focus({preventScroll:!0}))}(0,ae.useEffect)(()=>{xe&&(U||n.bookmark?.row.id===xe.id)&&we("reading",{row:xe,trail:ce})},[xe,ce,U]),(0,ae.useEffect)(()=>{if(!U||!Re)return;let o=Re.toLowerCase(),D=(n.rows.find(j=>j.id.toLowerCase()===o||j.memberIds?.some(w=>w.toLowerCase()===o))??(n.selected&&(n.selected.id.toLowerCase()===o||n.selected.memberIds?.some(j=>j.toLowerCase()===o))?n.selected:void 0))?.memberIds??[Re];n.settings.markReadOnOpen!==!1&&n.markRead(D);let _=D.filter(j=>n.flags.watch?.[j.toLowerCase()]!==void 0);_.length>0&&n.watch(_,!0)},[U,Re,n.markRead,n.watch,n.settings.markReadOnOpen]);let Je=ln(n.draft),Xe=(0,ae.useCallback)(o=>{clearTimeout(oe.current),C(o),oe.current=setTimeout(()=>C(""),3e3)},[]);(0,ae.useEffect)(()=>()=>clearTimeout(oe.current),[]);let ut=(0,ae.useRef)(Re);(0,ae.useLayoutEffect)(()=>{W.current=R.current.get(n.listKey)??0,Ne(0)},[n.listKey]),(0,ae.useLayoutEffect)(()=>{me.current&&n.loadedKey===n.listKey&&n.rows.length&&W.current!==void 0&&(me.current.scrollTop=W.current,W.current=void 0)},[n.rows,n.listKey,n.loadedKey]),(0,ae.useLayoutEffect)(()=>{let o=Re!==ut.current;if(ut.current=Re,!o&&!Ye&&!Ze.current||De.current<0)return;Ne(De.current);let y=me.current,D=y?.querySelector('[data-index="'+De.current+'"]');if(!y?.clientHeight||!D)return;let _=D.getBoundingClientRect(),j=y.getBoundingClientRect();_.top<j.top?y.scrollTop+=_.top-j.top:_.bottom>j.bottom&&(y.scrollTop+=_.bottom-j.bottom),Ze.current=!!Ye},[Re,Ye,De.current,k,h,S]),ir(me,n.listKey,o=>{n.draft.trim()!==n.query||n.loadedKey!==n.listKey||n.busy||n.searching||(o==="older"?n.more&&n.load(!0):n.showNew(!0).then(y=>{y&&Xe(e("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function _e(o){if(o===De.nested){u("mail");return}Ze.current=!1,M(void 0),n.setSelected(o),fe(!0);let y=o.matchId&&o.matchId!==o.id&&(n.filter==="favorite"||!!n.query);ne(y?[{id:o.matchId,title:o.title}]:[]),Y.current=[],u("mail")}(0,ae.useEffect)(()=>{P.current===void 0||n.loadedKey!==n.listKey||n.busy||n.query!==P.current||(P.current=void 0,n.rows[0]&&_e(n.rows[0]))},[n.rows,n.listKey,n.query,n.loadedKey,n.busy]);function Lt(o,y){_e(o),ne(y.id===o.id?[]:[{...y,activityVisit:Date.now()}])}function Be(o){let y=Math.max(0,Math.min(De.rows.length-1,o));Ne(y),me.current?.querySelector('[data-index="'+y+'"]')?.focus()}function Ie(){let o=me.current;if(!o)return;R.current.set(n.listKey,0),W.current=0;let y=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;typeof o.scrollTo=="function"?o.scrollTo({top:0,behavior:y?"auto":"smooth"}):o.scrollTop=0,Ne(0)}let Oe=[{label:e("\u672A\u8BFB","Unread"),expr:"is:unread"},{label:e("\u8865\u4E01","Patches"),expr:"is:patch"},{label:e("\u6709\u6539\u52A8\u6587\u4EF6","With files"),expr:"has:files"},{label:e("\u6709\u56DE\u590D","Replies"),expr:"is:reply"},{label:e("\u5DF2\u6536\u85CF","Starred"),expr:"is:favorite"},{label:e("\u6700\u8FD1 7 \u5929","Last 7 days"),expr:"since:7d"},{label:e("\u81EA\u52A8\u6D4B\u8BD5","Bots / CI"),expr:"is:bot"},{label:e("\u7CFB\u5217\u8BF4\u660E","Cover letters"),expr:"is:cover"}],kt=[{label:"author:",insert:"author:"},{label:"subject:",insert:"subject:"},{label:"body:",insert:"body:"},{label:"path:",insert:"path:"},{label:"list:",insert:"list:"},{label:"type:",insert:"type:"},{label:"since:",insert:"since:"},{label:"v<\u7248\u672C>",insert:"v2"},{label:"has:diff",insert:"has:diff"},{label:"is:unread",insert:"is:unread"}];function zt(o){let y=n.draft.trim(),D=y===""?o:`(${y}) AND ${o}`;de(!1),n.applyQuery(D)}function bt(o){let y=n.draft,D=y===""||/\s$/.test(y)?"":" ";n.setDraft(y+D+o),de(!0),requestAnimationFrame(()=>le.current?.focus())}function Nt(o){de(!1),n.applyQuery(o)}function Vt(){n.applyQuery(""),n.setFilter("all"),n.setMode("topic")}let Rt=()=>{n.sync()},et=()=>{$.current&&($.current.open=!1)},jt=[{keys:["/"],label:e("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:e("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:e("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:e("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:e("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ft,Xt]=(0,ae.useState)(()=>new Date);(0,ae.useEffect)(()=>{let o;function y(){clearTimeout(o);let D=new Date;Xt(D);let _=new Date(D);_.setHours(24,0,0,0),o=setTimeout(y,_.getTime()-D.getTime())}return y(),document.addEventListener("visibilitychange",y),()=>{clearTimeout(o),document.removeEventListener("visibilitychange",y)}},[]);let en=(0,ae.useMemo)(()=>er(Ft,c),[Ft,c]),tn=De.rows.some(o=>(o.memberIds??[o.id]).some(y=>!n.flags.read?.[y.toLowerCase()])),Ht=n.failedLists.length>0||n.syncError!=="",qt=n.syncing?e("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):Ht?e("\u540C\u6B65\u5931\u8D25 \xB7 \u66F4\u591A\u64CD\u4F5C","Sync failed \xB7 More actions"):e("\u66F4\u591A\u64CD\u4F5C","More actions");(0,ae.useLayoutEffect)(()=>{let o=rt.current,y=te.current;if(!o||!y)return;let D=0,_=()=>{let F=["full","selected","icons"];for(let ee of F)if(y.dataset.density=ee,y.scrollWidth<=y.clientWidth+.5)return;y.dataset.density="icons"},j=()=>{cancelAnimationFrame(D),D=requestAnimationFrame(_)};_();let w=new ResizeObserver(j);return w.observe(o),w.observe(y),()=>{cancelAnimationFrame(D),w.disconnect()}});let vt="";return(0,b.jsxs)("section",{ref:x,"aria-label":e("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":z,"data-ai-overlay":qe.overlay,style:{"--kp-inbox-width":qe.inbox+"px","--kp-ai-width":qe.ai+"px"},onKeyDown:o=>{if(o.key==="Escape"&&$.current?.open){o.preventDefault(),et();return}if(o.key==="Escape"&&ct&&!l&&!o.defaultPrevented&&!o.nativeEvent.isComposing){o.preventDefault(),G();return}if(!(l||o.metaKey||o.ctrlKey||o.altKey||/INPUT|TEXTAREA|SELECT/.test(o.target.tagName))){if(o.key==="?"){o.preventDefault(),d("shortcuts");return}o.key==="/"&&(o.preventDefault(),g(!1),u("inbox"),requestAnimationFrame(()=>le.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(o.key)&&De.rows.length&&me.current?.contains(o.target)&&(o.preventDefault(),Be(pe+(["j","ArrowDown"].includes(o.key)?1:-1)))}},children:[(0,b.jsx)(Jn,{}),(0,b.jsxs)("header",{className:"kp-bar",children:[S?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>Be(pe))},children:[(0,b.jsx)(K,{name:"back",size:14}),e("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(Ce,{icon:"panel",label:k?e("\u663E\u793A\u5217\u8868","Show list"):e("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>g(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)(K,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":e("\u9009\u62E9\u5F52\u6863","Select archive"),value:n.scope,onChange:o=>{n.setScope(o.target.value),u("inbox"),g(!1)},children:[(0,b.jsx)("option",{value:"",children:e("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("option",{value:"all",children:e("\u5168\u90E8\u5F52\u6863 (all)","All archives (all)")}),(0,b.jsx)("optgroup",{label:e("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:n.settings.watchedLists.map(o=>(0,b.jsx)("option",{value:o,children:o},o))}),(0,b.jsx)("optgroup",{label:e("\u5176\u4ED6\u5F52\u6863","Other archives"),children:ke.filter(o=>o!=="all"&&!n.settings.watchedLists.includes(o)).map(o=>(0,b.jsx)("option",{value:o,children:o},o))})]}),(0,b.jsx)(K,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("div",{className:"kp-search-wrap",onBlur:o=>{o.currentTarget.contains(o.relatedTarget)||de(!1)},children:[(0,b.jsxs)("label",{className:"kp-search",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)(K,{name:"search"}),(0,b.jsx)("input",{ref:le,onFocus:()=>de(!0),onClick:()=>de(!0),onKeyDown:o=>{if(!o.nativeEvent.isComposing)if(o.key==="Escape")P.current=void 0,de(!1),n.applyQuery("");else if(o.key==="Enter"){o.preventDefault(),de(!1);let y=n.draft.trim();n.loadedKey===n.listKey&&y===n.query&&!n.busy?n.rows[0]&&_e(n.rows[0]):(P.current=y,n.applyQuery(y))}else o.key==="ArrowDown"&&(o.preventDefault(),Be(0))},type:"search",value:n.draft,placeholder:e("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":e("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:e("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:o=>{P.current=void 0,n.setDraft(o.target.value),de(!0),u("inbox"),g(!1)}}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]}),ze&&(0,b.jsxs)("div",{className:"kp-search-panel",role:"dialog","aria-label":e("\u9AD8\u7EA7\u641C\u7D22","Advanced search"),children:[(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u5FEB\u901F\u7B5B\u9009","Quick filters")}),(0,b.jsx)("div",{className:"kp-search-chips",children:Oe.map(o=>(0,b.jsxs)("button",{type:"button",onMouseDown:y=>y.preventDefault(),onClick:()=>zt(o.expr),children:[o.label," ",(0,b.jsx)("code",{children:o.expr})]},o.expr))})]}),(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u5B57\u6BB5\u4E0E\u8BED\u6CD5","Fields and syntax")}),(0,b.jsx)("div",{className:"kp-search-chips",children:kt.map(o=>(0,b.jsx)("button",{type:"button",onMouseDown:y=>y.preventDefault(),onClick:()=>bt(o.insert),children:(0,b.jsx)("code",{children:o.label})},o.label))}),(0,b.jsx)("p",{className:"kp-muted",children:e('\u652F\u6301\u5F15\u53F7\u77ED\u8BED\u3001AND / OR / NOT \u548C\u62EC\u53F7\uFF0C\u4F8B\u5982 author:"li" AND is:patch\u3002','Phrases, AND / OR / NOT and parentheses are supported, e.g. author:"li" AND is:patch.')})]}),n.searchHistory.length>0&&(0,b.jsxs)("section",{children:[(0,b.jsx)("h4",{children:e("\u6700\u8FD1\u641C\u7D22","Recent searches")}),(0,b.jsx)("div",{className:"kp-search-chips",children:n.searchHistory.slice(0,6).map(o=>(0,b.jsx)("button",{type:"button",onMouseDown:y=>y.preventDefault(),onClick:()=>Nt(o),children:o},o))})]})]})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(Ce,{icon:"tune",label:e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>d("filter")}),(0,b.jsx)("span",{className:n.syncing?"kp-syncing":"",children:(0,b.jsx)(Ce,{icon:"refresh",label:n.syncing?e("\u6B63\u5728\u540C\u6B65","Syncing"):n.lastSync?e("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+_n(n.lastSync,e):e("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:n.syncing,onClick:Rt})}),(0,b.jsx)(Ce,{icon:"gear",label:e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>d("settings")}),(0,b.jsx)(Ce,{icon:"question",label:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>d("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:$,onBlur:o=>{o.currentTarget.contains(o.relatedTarget)||et()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":qt,"data-tooltip":qt,children:[(0,b.jsx)(K,{name:"more"}),(n.syncing||Ht)&&(0,b.jsx)("span",{className:"kp-sync-badge","data-tone":n.syncing?"sync":"error","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{et(),d("filter")},children:[(0,b.jsx)(K,{name:"tune",size:14}),e("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:n.syncing,onClick:()=>{et(),Rt()},children:[(0,b.jsx)(K,{name:"refresh",size:14}),n.syncing?e("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):e("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{et(),d("settings")},children:[(0,b.jsx)(K,{name:"gear",size:14}),e("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{et(),d("shortcuts")},children:[(0,b.jsx)(K,{name:"question",size:14}),e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:Q,className:"kp-ai-toggle","aria-expanded":ct,"aria-label":e("AI \u89E3\u8BFB","AI reader"),disabled:!Re||L!==Re&&!(S&&h==="inbox"),onClick:()=>{ct?G():(u("mail"),M(Re))},children:[(0,b.jsx)(K,{name:"sparkles",size:16}),(0,b.jsx)("span",{children:e("AI \u89E3\u8BFB","AI reader")})]})]}),n.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(Ue,{children:n.failedLists.length>0?e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+n.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+n.failedLists.join(", ")+"). Cached mail is still available."):e("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:n.syncError})]}),n.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(n.syncing?" kp-syncing":""),disabled:n.syncing,onClick:()=>{n.sync(n.failedLists)},children:[(0,b.jsx)(K,{name:"refresh",size:13}),n.syncing?e("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):e("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:o=>{o&&(o.inert=!S&&k)},className:"kp-inbox","aria-label":e("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",ref:rt,children:[(0,b.jsxs)("nav",{className:"kp-scopes",ref:te,"aria-label":e("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",e("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",e("\u672A\u8BFB","Unread")],["favorite","star",e("\u6536\u85CF","Starred")],["watch","bell",e("\u5173\u6CE8","Watched")]].map(([o,y,D])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":n.filter===o,"aria-label":D,"data-tooltip":D,onClick:()=>n.setFilter(o),onDoubleClick:_=>{_.preventDefault(),Ie()},children:[(0,b.jsx)(K,{name:y,size:14}),(0,b.jsx)("span",{className:"kp-scope-label",children:D})]},o)),n.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>n.setFilter("all"),children:e("\u8865\u4E01 \xD7","Patches \xD7")}),n.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:T,"aria-expanded":A,"aria-label":e("\u89C6\u56FE","Views"),"data-tooltip":e("\u89C6\u56FE","Views"),onClick:()=>ye(!A),children:[(0,b.jsx)("span",{className:"kp-scope-label kp-view-label",children:e("\u89C6\u56FE","Views")})," ",(0,b.jsx)(K,{name:"down",size:12})]})]}),(0,b.jsx)(Ce,{icon:"check",label:e("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:n.busy||!tn,onClick:()=>{n.markAllRead()}}),(0,b.jsx)(Ce,{icon:n.compact?"dense":"detailed",label:n.compact?e("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):e("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>n.setCompact(o=>!o)})]}),n.pending>0&&(0,b.jsx)("div",{className:"kp-pending-row",children:(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{n.showNew()},children:e("\u2191 "+n.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+n.pending+" new")})}),(0,b.jsx)(yt,{open:A&&n.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:n.views.map(o=>(0,b.jsx)("button",{onClick:()=>{n.setMode(o.mode??"topic"),n.setScope(o.scope??""),n.setFilter(o.readFilter??"all"),n.applyQuery(o.query),ye(!1),T.current?.focus({preventScroll:!0})},children:o.name},o.id))})}),(Je.author||Je.type||Je.since||n.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(o=>Je[o]).map(o=>(0,b.jsxs)("button",{title:e("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>n.applyQuery(bn({...Je,[o]:""})),children:[Je[o]," \xD7"]},o)),n.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>n.setMode("topic"),children:[n.mode==="patch"?e("\u4EC5\u8865\u4E01","Patches"):e("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),n.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:n.remoteLists.join(", "),children:Object.keys(n.remoteState).length?e("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(n.remoteState).filter(([,o])=>!o.error).map(([o])=>o).join(", "):e("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),n.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:n.searchingList?e("\u641C\u7D22\u4E2D \xB7 "+n.searchingList,"Searching \xB7 "+n.searchingList):e("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:n.cancelSearch,children:e("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:n.remoteDone,onClick:()=>n.searchArchive(),children:n.remoteDone?e("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):n.scope?e("\u641C\u7D22 ","Search ")+n.scope:e("\u641C\u7D22 "+n.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+n.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(n.compact?" kp-compact":""),ref:me,onScroll:o=>{W.current===void 0&&R.current.set(n.listKey,o.currentTarget.scrollTop)},children:[n.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[n.error," ",(0,b.jsx)("button",{onClick:n.retry,children:e("\u91CD\u8BD5","Retry")})]}),De.rows.map((o,y)=>{let D=o.memberIds??[o.id],_=D.some(St=>n.flags.favorite[St.toLowerCase()]),j=D.some(St=>!n.flags.read?.[St.toLowerCase()]),w=D.some(St=>{let nn=n.flags.watch?.[St.toLowerCase()];return nn!==void 0&&o.date>nn}),F=en(o.date),ee=F.heading,je=o===De.nested,Fe=!je&&vt!==ee;je||(vt=ee);let Ke=o.activity?.revision,Ve=o.activity?.reply,Dt=(0,b.jsx)(fn,{type:o.type,t:e,version:o.version});return(0,b.jsxs)("div",{children:[Fe&&(0,b.jsxs)("div",{className:"kp-day",children:[ee," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":y,tabIndex:y===Math.min(pe,De.rows.length-1)?0:-1,onFocus:()=>Ne(y),className:"kp-mail-row","data-kind":o.type,"data-series-child":je||void 0,"data-unread":j||void 0,"aria-current":De.current===y,onClick:()=>_e(o),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[j&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!n.compact&&Dt,(0,b.jsx)("strong",{title:o.title,children:o.title})]}),!n.compact&&o.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[o.previewSource==="reply"&&e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),o.previewSource==="part"&&e("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),o.preview]}),!n.compact&&o.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:o.fileCountLabel&&o.fileCountLabel!=="1"?e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 "+o.fileCountLabel+" \u4E2A\u6587\u4EF6","Cached changes \xB7 "+o.fileCountLabel+" files"):e("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+o.filePath,children:[(0,b.jsx)(K,{name:"files",size:12}),o.fileCountLabel&&o.fileCountLabel!=="1"?(0,b.jsx)("span",{children:e(o.fileCountLabel+" \u4E2A\u6587\u4EF6",o.fileCountLabel+" files")}):(0,b.jsx)("code",{children:o.filePath.split("/").pop()}),o.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",o.additions]}),o.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",o.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!n.compact&&(o.parts??0)>1&&(0,b.jsx)("span",{children:e(o.parts+" \u4E2A\u8865\u4E01",o.parts+" patches")}),!n.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:o.list}),n.compact&&Dt,(0,b.jsxs)("span",{className:"kp-row-author",children:[o.lastAuthor?(n.compact?"":o.author+" \xB7 ")+e("\u56DE\u590D ","Reply \xB7 ")+o.lastAuthor:o.author,!n.compact&&!o.preview&&!o.filePath&&!o.lastAuthor&&o.authorEmail&&o.authorEmail!==o.author&&" <"+o.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),w&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"kp-watch-new",title:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion"),"aria-hidden":"true"}),(0,b.jsx)("span",{className:"kp-sr-only",children:e("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")})]}),_&&(0,b.jsx)(K,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:F.iso,title:F.full,children:F.label}),o.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)(K,{name:"reply",size:12}),o.replies]})]})]}),n.filter==="favorite"&&(Ke||Ve)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[Ke&&(0,b.jsxs)("button",{onClick:()=>Lt(o,Ke),children:[(0,b.jsx)(K,{name:"versions",size:12}),e("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Ke.version]}),Ve&&(0,b.jsxs)("button",{title:Ve.excerpt||Ve.title,onClick:()=>Lt(o,Ve),children:[(0,b.jsx)(K,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[e("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+Ve.author,Ve.excerpt&&" \xB7 "+Ve.excerpt]})]})]})]},o.key)}),!De.rows.length&&(n.busy||n.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(o,y)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},y)),(0,b.jsx)("span",{className:"kp-sr-only",children:e("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[n.query?e("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):n.filter==="unread"?e("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):n.filter==="watch"?e("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):n.filter==="favorite"?e("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):n.syncError?e("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):e("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!n.busy&&(n.query||n.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:Vt,children:e("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!n.busy&&!n.query&&n.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:Rt,children:e("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),n.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:n.busy,onClick:()=>n.load(!0),children:n.busy?e("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):e("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!S&&!k&&(0,b.jsx)(Tn,{label:e("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:220,max:qe.inboxMax,size:qe.inbox,resize:Zt,dragging:v,collapse:()=>g(!0)}),(0,b.jsx)("main",{className:"kp-reader","aria-label":e("\u9605\u8BFB\u5668","Reader"),children:xe&&S!==void 0&&(U||!S||h==="mail")?Ge.map((o,y)=>(0,b.jsx)("div",{className:"kp-route",hidden:y!==Ge.length-1,children:(0,b.jsx)(Wr,{id:o.id,compareFrom:o.compareFrom,openLetter:!!o.activityVisit&&!o.compareFrom,active:y===Ge.length-1,onReady:J,aiOpen:ct&&y===Ge.length-1,closeAi:G,overlay:qe.overlay,parent:y>0?Ge[y-1]?.title:void 0,back:Jt,divider:ct&&!qe.overlay&&y===Ge.length-1?(0,b.jsx)(Tn,{reverse:!0,label:e("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:qe.ai,min:240,max:qe.aiMax,resize:Ct,dragging:v,collapse:G}):null,row:xe,box:n,t:e,locale:c,notify:Xe,select:it,selectPart:D=>it(D.id,D.baseSubject,on({kind:"mail",summary:D,favorite:!1,replyCount:0,isReply:!!D.inReplyTo}))})},JSON.stringify([o.id,o.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)(K,{name:"envelope",size:36}),(0,b.jsx)("p",{children:n.busy?e("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):e("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),l==="settings"&&(0,b.jsx)(pr,{boot:t,knownLists:ke,box:n,t:e,close:()=>d(void 0)}),l==="filter"&&(0,b.jsx)(ur,{boot:t,box:n,t:e,close:()=>d(void 0)}),l==="shortcuts"&&(0,b.jsx)($t,{title:e("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),closeLabel:e("\u5173\u95ED","Close"),close:()=>d(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:jt.map(o=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:o.keys.map(y=>(0,b.jsx)("kbd",{children:y},y))}),(0,b.jsx)("dd",{children:o.label})]},o.keys.join("+")+o.label))})}),$e&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:$e})]})}function Or(){return{inject:["slots","locale","sidebarRightTabs"],apply(t){let r=Un(t),a=()=>(0,Ot.createElement)(Vn,{useLocale:r.useLocale}),i=()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens",n=({size:x=19}={})=>(0,Ot.createElement)(K,{name:"post",size:x,viewBox:"2.8 2.8 18.4 18.4"}),e=({size:x=19}={})=>(0,Ot.createElement)(K,{name:"post",size:x,viewBox:"-0.2667 -0.2667 24.5333 24.5333"});t.slots.inject("main",()=>t.slots.register({name:"main",key:"lore-lens"},a));let c=x=>{typeof x=="function"&&x()},s,p=!1,l=()=>{let x=Dn().left;x&&!p?(p=!0,s=t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:i},n))):!x&&p&&(p=!1,c(s),s=void 0)},d="dsh-lore-lens/sidebar",h,u=!1,k=()=>{let x=Dn().right;x&&!u?(u=!0,h=t.sidebarRightTabs.register({id:d,kind:"lore-lens",priority:"extension",title:i,guide:[{id:"lore-lens.mail",order:41,title:i,description:()=>String(r.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u6D4F\u89C8\u4E0A\u6E38\u90AE\u4EF6\u3001\u8865\u4E01\u7CFB\u5217\u4E0E AI \u89E3\u8BFB":"Read upstream mail, patch series and AI analysis",icon:e}]})):!x&&u&&(u=!1,c(h),h=void 0)};t.slots.inject("sidebar.right.pane.tab",()=>t.slots.register({name:"sidebar.right.pane.tab",key:d},()=>(0,Ot.createElement)(Vn,{useLocale:r.useLocale,compact:!0}))),t.slots.inject("sidebar.right.pane.tab.title",()=>t.slots.register({name:"sidebar.right.pane.tab.title",key:d},()=>(0,Ot.createElement)("span",{style:{display:"inline-flex",alignItems:"center",gap:"6px"}},e({size:16}),(0,Ot.createElement)("span",null,i())))),l(),k(),dr();let g=cr(()=>{l(),k()});t.effect(()=>()=>{g(),c(s),c(h)})}}}var $i=Or();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
