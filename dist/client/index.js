/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var un=Object.defineProperty;var fr=Object.getOwnPropertyDescriptor;var mr=Object.getOwnPropertyNames;var hr=Object.prototype.hasOwnProperty;var gr=(r,t)=>{for(var i in t)un(r,i,{get:t[i],enumerable:!0})},kr=(r,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of mr(t))!hr.call(r,e)&&e!==i&&un(r,e,{get:()=>t[e],enumerable:!(a=fr(t,e))||a.enumerable});return r};var br=r=>kr(un({},"__esModule",{value:!0}),r);var ra={};gr(ra,{plugin:()=>na});module.exports=br(ra);var Cn=require("react");var qt=require("react");function Mn(r){let t=n=>r.locale.subscribe(n),i=()=>r.locale.getSnapshot();function a(n="auto"){let c=(0,qt.useSyncExternalStore)(t,i,i),o=typeof c?.active=="string"?c.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,qt.useCallback)((m,h)=>s?m:h,[s])}function e(n="auto"){let c=(0,qt.useSyncExternalStore)(t,i,i),o=typeof c?.active=="string"?c.active:"en",s=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,qt.useCallback)((h,u)=>s?h:u,[s]),locale:s?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function Sn(r,t,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return t("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return t("\u521A\u521A","just now");if(e<60)return t(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return t(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let c=Math.floor(n/24);return c===1?t("\u6628\u5929","yesterday"):c<30?t(`${c} \u5929\u524D`,`${c}d ago`):vr(r)}function vr(r){if(!r||!Number.isFinite(r))return"\u2014";let t=new Date(r),i=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}function Mt(r,t="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(t==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function $t(r){return!Number.isFinite(r)||r<0?"0 B":r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KiB`:`${(r/(1024*1024)).toFixed(1)} MiB`}var G=require("react");var yr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,xr=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),wr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function Nn(r){let t=r.toLowerCase(),i=t.split("/").pop()??t;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function Tn(r){let t=r.trim();return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),t==="/dev/null"?t:t.startsWith("a/")||t.startsWith("b/")?t.slice(2):t}function Cr(r){let t=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let c=0;c<t.length;c+=1){if(/^diff --git /.test(t[c])){i=c;break}if(/^--- /.test(t[c])&&c+2<t.length&&/^\+\+\+ /.test(t[c+1])&&/^@@ /.test(t[c+2])){i=c;break}}if(i<0){let c=t.findIndex(o=>/^@@ -\d/.test(o));if(c>=0){let o=c;for(;o>0&&(/^--- /.test(t[o-1])||/^\+\+\+ /.test(t[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=t.slice(0,i).join(`
`),e=t.slice(i).join(`
`),n=[];for(let c of a.split(`
`)){if(/^---\s*$/.test(c))break;n.push(c)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function Lr(r){let t={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of a){let n=yr.exec(e.trim());if(n===null)continue;let c=n[1];if(!xr.has(c.toLowerCase()))continue;let o=wr[c.toLowerCase()]??c;t[o]===void 0&&(t[o]=[]),t[o].includes(n[2].trim())||t[o].push(n[2].trim())}return t}function Mr(r){let t='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(t).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let e=a[1],n=a[2];if(e===n)return{oldPath:e,newPath:n};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function Rn(r){let t=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=Cr(t),e=Lr(t);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let c=15e5,o=i.length>c,s=(o?i.slice(0,c):i).split(`
`),m=[],h,u,k=0,y=0,w=!1,I=!1,A=()=>{h!==void 0&&m.push(h),h=void 0,u=void 0},C=(S,l)=>{A();let f=l==="/dev/null"?S:l,R={oldPath:S,newPath:l,path:f,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:Nn(f)};return h=R,w=!1,I=!1,R};for(let S=0;S<s.length;S+=1){let l=s[S];if(l.startsWith("diff --git ")){let N=Mr(l),x=N?.oldPath??"unknown",P=N?.newPath??"unknown";C(x,P).headerLines.push(l);continue}if(l.startsWith("--- ")&&S+1<s.length&&s[S+1].startsWith("+++ ")){let N=Tn(l.slice(4).split("	")[0]),x=Tn(s[S+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!I?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&N==="/dev/null"?h.oldPath:N,h.newPath=x,h.path=x==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:N:x,h.language=Nn(h.path)):C(N,x),I=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(l),h.headerLines.push(s[S+1])),S+=1;continue}if(h===void 0)if(/^@@ -\d/.test(l))C("unknown","unknown");else continue;let f=h;if(f===void 0)continue;if(l.startsWith("new file mode")){f.status="added",f.headerLines.push(l);continue}if(l.startsWith("deleted file mode")){f.status="removed",f.headerLines.push(l);continue}if(l.startsWith("rename from ")){f.status="renamed",f.oldPath=l.slice(12).trim(),f.headerLines.push(l);continue}if(l.startsWith("rename to ")){f.status="renamed",f.newPath=l.slice(10).trim(),f.path=f.newPath,f.headerLines.push(l);continue}if(l.startsWith("copy from ")){f.status="copied",f.oldPath=l.slice(10).trim(),f.headerLines.push(l);continue}if(l.startsWith("copy to ")){f.status="copied",f.newPath=l.slice(8).trim(),f.path=f.newPath,f.headerLines.push(l);continue}if(l.startsWith("GIT binary patch")||l.startsWith("Binary files ")&&l.endsWith(" differ")){f.isBinary=!0,f.status="binary",f.headerLines.push(l),w=!0;continue}if(w){f.headerLines.length<40&&f.headerLines.push(l);continue}if(l.startsWith("index ")||l.startsWith("similarity index ")||l.startsWith("dissimilarity index ")||l.startsWith("old mode ")||l.startsWith("new mode ")){f.headerLines.push(l);continue}let R=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(l);if(R!==null){u={oldStart:Number(R[1]),oldLines:R[2]===void 0?1:Number(R[2]),newStart:Number(R[3]),newLines:R[4]===void 0?1:Number(R[4]),header:R[5].trim(),lines:[]},f.hunks.push(u),k=u.oldStart,y=u.newStart;continue}if(u!==void 0){if(k>=u.oldStart+u.oldLines&&y>=u.newStart+u.newLines&&!l.startsWith("\\")){u=void 0;continue}if(l.startsWith("+")&&!l.startsWith("+++ ")){let N=l.slice(1);u.lines.push({type:"+",text:N,newNo:y}),y+=1,f.additions+=1}else if(l.startsWith("-")&&!l.startsWith("--- ")){let N=l.slice(1);u.lines.push({type:"-",text:N,oldNo:k}),k+=1,f.deletions+=1}else if(l.startsWith(" ")){let N=l.slice(1);u.lines.push({type:" ",text:N,oldNo:k,newNo:y}),k+=1,y+=1}else l.startsWith("\\")?u.lines.push({type:"\\",text:l.slice(1).trim()}):l===""&&(u.lines.push({type:" ",text:"",oldNo:k,newNo:y}),k+=1,y+=1)}}A();let z=new Map;for(let S of m){let l=z.get(S.path);if(!l){z.set(S.path,S);continue}l.hunks.push(...S.hunks),l.headerLines.push(...S.headerLines),l.additions+=S.additions,l.deletions+=S.deletions,l.isBinary||=S.isBinary}let U=[...z.values()],F=0,B=0;for(let S of U)F+=S.additions,B+=S.deletions,S.status==="added"&&(S.oldPath="/dev/null"),S.status==="removed"&&(S.newPath="/dev/null"),S.isBinary&&(S.language="binary");for(let S of U)S.status==="modified"&&S.hunks.length===0&&S.headerLines.some(l=>l.startsWith("rename from"))&&(S.status="renamed");return{isPatch:!0,files:U,additions:F,deletions:B,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function In(r){let t=r.mail;if(!t?.patch?.isPatch||(t.parserVersion??0)>=3)return r;let i=t.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return r;let a=t.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let d=o.index+o[0].length,s=a.slice(d).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(s)?.[1]?.toLowerCase()===t.id.toLowerCase()){a=a.slice(0,o.index);break}}let n=Rn(a);if(!n.isPatch)return r;let c={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...r,summary:{...r.summary,...c},mail:{...t,...c,bodyText:a,patch:n}}}var Rt=class extends Error{code;detail;constructor(t,i="lore-lens/error",a){super(t),this.name="ApiError",this.code=i,this.detail=a}};async function Sr(r,t){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new Rt(`Lore Lens RPC ${t} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new Rt(e?.message??`Lore Lens RPC ${t} failed`,e?.code??"lore-lens/rpc")}return a.value}async function ce(r,t={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:t}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new Rt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return Sr(a,r)}async function ct(r,t){return In(await ce("mail.get",r,t))}async function Ft(r,t,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;let m=s instanceof Error?s.message:String(s);throw new Rt(`Unable to reach Lore Lens backend: ${m}`,"lore-lens/network",m)}if(!a.ok||!a.body){let s=await a.text().catch(()=>""),m=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let u=JSON.parse(s);u.error?.message&&(m=u.error.message),u.error?.code&&(h=u.error.code)}catch{s.trim()!==""&&(m=s.trim().slice(0,400))}t.onError?.({code:h,message:m});return}let e=a.body.getReader(),n=new TextDecoder,c="",o=!1,d=s=>{let m="message",h=[];for(let k of s.split(`
`)){let y=k.replace(/\r$/,"");y.startsWith("event:")?m=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let u;try{u=JSON.parse(h.join(`
`))}catch{u={text:h.join(`
`)}}m==="meta"?t.onMeta?.(u):m==="delta"?t.onDelta?.(typeof u.text=="string"?u.text:""):m==="done"?(o=!0,t.onDone?.(u)):m==="error"&&(o=!0,t.onError?.(u))};try{for(;;){let{done:s,value:m}=await e.read();if(s)break;c+=n.decode(m,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(c))!==null;){let u=c.slice(0,h.index);c=c.slice(h.index+h[0].length),d(u)}}c+=n.decode(),c.trim()&&d(c),!o&&!i?.aborted&&t.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(s){if(s instanceof DOMException&&s.name==="AbortError")return;t.onError?.({code:"ai/stream",message:s instanceof Error?s.message:String(s)})}finally{try{e.releaseLock()}catch{}}}function Jt(r,t,i="text/plain;charset=utf-8"){let a=new Blob([t],{type:i}),e=URL.createObjectURL(a),n=document.createElement("a");n.href=e,n.download=r,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function xt(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let t=document.createElement("textarea");t.value=r,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let i=document.execCommand("copy");return t.remove(),i}catch{return!1}}var St=require("react");var Dn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],bell:[{tag:"path",d:"M18.7491 9.70957V9.00496C18.7491 5.13623 15.7274 2 12 2C8.27256 2 5.25087 5.13623 5.25087 9.00496V9.70957C5.25087 10.5552 5.00972 11.3818 4.5578 12.0854L3.45036 13.8095C2.43882 15.3843 3.21105 17.5249 4.97036 18.0229C9.57274 19.3257 14.4273 19.3257 19.0296 18.0229C20.789 17.5249 21.5612 15.3843 20.5496 13.8095L19.4422 12.0854C18.9903 11.3818 18.7491 10.5552 18.7491 9.70957Z",strokeLinecap:"round"},{tag:"path",d:"M7.5 19C8.15503 20.7478 9.92246 22 12 22C14.0775 22 15.845 20.7478 16.5 19",strokeLinecap:"round"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var Le=require("react/jsx-runtime");function $({name:r,size:t=16,filled:i=!1}){let a=Dn[r];return(0,Le.jsx)("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,n)=>e.tag==="circle"?(0,Le.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,Le.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,Le.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function Oe({children:r,title:t}){return(0,Le.jsxs)("summary",{className:"kp-disclosure",title:t,children:[(0,Le.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,Le.jsx)($,{name:"right",size:15})}),r]})}function Vt({expanded:r,onClick:t,children:i}){return(0,Le.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:t,children:(0,Le.jsxs)("span",{className:"kp-disclosure-label",children:[(0,Le.jsx)($,{name:"right",size:13}),i]})})}function wt({open:r,children:t}){let i=(0,St.useRef)(null),[a,e]=(0,St.useState)(r);return(0,St.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!r,r){e(!0);return}if(!a)return;let c=n.getAnimations?.()??[];if(!c.length){e(!1);return}let o=!1;return Promise.allSettled(c.map(d=>d.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,a]),(0,Le.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,Le.jsx)("div",{children:(r||a)&&t})})}function ke({icon:r,label:t,className:i,onClick:a,active:e,expanded:n,disabled:c,count:o,type:d="button"}){return(0,Le.jsxs)("button",{type:d,className:"kp-tool"+(i?" "+i:""),"aria-label":o?t+" ("+o+")":t,title:o?t+" ("+o+")":t,"aria-pressed":e,"aria-expanded":n,disabled:c,onClick:a,children:[(0,Le.jsx)($,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,Le.jsx)("small",{"aria-hidden":"true",children:o})]})}function _t({title:r,close:t,children:i}){let a=(0,St.useRef)(null);return(0,St.useEffect)(()=>{let e=a.current;return e.showModal(),()=>e.close()},[]),(0,Le.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:t,onClick:e=>{e.target===a.current&&t()},children:(0,Le.jsxs)("div",{children:[(0,Le.jsxs)("header",{children:[(0,Le.jsx)("h2",{children:r}),(0,Le.jsx)(ke,{label:"\u5173\u95ED / Close",icon:"close",onClick:t})]}),i]})})}var Nr={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function en({type:r,t,version:i}){return(0,Le.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,Le.jsx)($,{name:Nr[r],size:13}),Tr(r,t),i?" v"+i:""]})}function Tr(r,t){switch(r){case"patch":return t("\u8865\u4E01","Patch");case"rfc":return t("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return t("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return t("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return t("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return t("\u8BC4\u5BA1","Review");default:return t("\u8BA8\u8BBA","Discussion")}}var Rr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function fn(r,t,i){let a=r===void 0?void 0:Rr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:t}function de(r,t){if(r instanceof Rt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return t?t(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return fn(r.code,r.message,t)}return r instanceof Error?r.message:String(r)}function Ir(r,t){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==t.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Kt(r){let t=r.kind==="topic"?r:r.summary,i=t.baseSubject||t.subject,a=Ir(t.excerpt,i),e;if(r.kind==="topic"){let n=r.messages.find(c=>c.id===r.latestId);if(a&&n?.inReplyTo&&n.id!==r.rootId&&n.excerpt===t.excerpt&&(e="reply"),!a){let c=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);c&&(a=c.baseSubject,e="part")}}return{activity:r.activity,preview:a,previewSource:e,filePath:t.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||t.files?.length||0),additions:t.additions,deletions:t.deletions,authorEmail:t.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(n=>n.id),...(r.parts??[]).map(n=>n.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(n=>n.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:t.list,title:i,author:t.fromName||t.fromEmail,date:t.date,type:t.type,version:t.patchVersion,parts:t.patchTotal,replies:r.replyCount}}function Pn(r){return{rows:r.items.map(Kt),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function mn(r){let t=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}function An(r,t){let i=mn(r),a=new Date(r);a.setDate(a.getDate()-1);let e=mn(a),n=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return c=>{let o=new Date(c);if(!c||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let d=mn(o),s=d===i?t==="zh"?"\u4ECA\u5929":"Today":d===e?t==="zh"?"\u6628\u5929":"Yesterday":d,m=n.format(o);return{heading:s,label:d===i||d===e?s+" "+m:d,full:d+" "+m,iso:o.toISOString()}}}function Ut(r,t,i){return Math.round(Math.max(t,Math.min(r,i)))}function En(r,t,i,a,e){let n=Math.max(0,r-30),o=r<=730||n<600+(t?0:240),d=i&&!o,s=Math.max(240,Math.min(520,n-360-(d?240:0))),m=Ut(a??r*.31,240,s),h=n-(t?0:m),u=Math.max(240,Math.min(480,h-360)),k=Ut(e??h*.32,240,u);return{inbox:m,ai:k,overlay:o,aiMax:u,inboxMax:d?Math.min(s,n-360-k):s}}var tn=require("react");var zn=require("react/jsx-runtime");function hn({label:r,size:t,min:i,max:a,reverse:e=!1,resize:n,dragging:c}){let o=(0,tn.useRef)();(0,tn.useEffect)(()=>()=>{o.current&&c(!1)},[c]);function d(){let s=o.current;s&&(o.current=void 0,n(s.last,!0),c(!1))}return(0,zn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":t,"aria-valuetext":t+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:s=>{!s.isPrimary||s.button!==0||(s.preventDefault(),s.currentTarget.focus({preventScroll:!0}),s.currentTarget.setPointerCapture(s.pointerId),o.current={id:s.pointerId,x:s.clientX,start:t,last:t},c(!0))},onPointerMove:s=>{let m=o.current;!m||m.id!==s.pointerId||(m.last=Ut(m.start+(e?-1:1)*(s.clientX-m.x),i,a),n(m.last,!1))},onPointerUp:s=>{o.current?.id===s.pointerId&&d()},onLostPointerCapture:d,onKeyDown:s=>{let m=s.shiftKey?32:12,h=e?-1:1,u;if(s.key==="Home")u=i;else if(s.key==="End")u=a;else if(s.key==="ArrowLeft")u=t-m*h;else if(s.key==="ArrowRight")u=t+m*h;else return;s.preventDefault(),n(Ut(u,i,a),!0)}})}var nn=require("react");function jn(){let r,t=!1,i=0,a=!1,e=-1/0;function n(o){t=o.scrollTop<=1,i=0,r=void 0,a=!1}function c(o,d,s){if(!o||a||d.clientHeight<=0)return;let m=o<0?"newer":"older";if(r!==m&&(i=0),r=m,i=(m==="newer"?t&&d.scrollTop<=1:d.scrollTop+d.clientHeight>=d.scrollHeight-1)?i+Math.abs(o):0,!(i<s))return a=!0,m}return{beginTouch(o){n(o),e=-1/0},touch(o,d){return c(o,d,42)},wheel(o,d,s){let m=o<0?"newer":"older";return(s-e>180||r&&r!==m)&&n(d),e=s,c(o,d,24)}}}function Hn(r,t,i){let a=(0,nn.useRef)(i);a.current=i,(0,nn.useEffect)(()=>{let e=r.current;if(!e)return;let n=jn(),c;function o(k){if(k.ctrlKey||k.shiftKey||!k.deltaY||Math.abs(k.deltaX)>=Math.abs(k.deltaY))return;let y=k.deltaMode===1?16:k.deltaMode===2?e.clientHeight:1,w=n.wheel(k.deltaY*y,e,k.timeStamp);w&&a.current(w)}function d(k){let y=k.touches[0];c=k.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,c&&n.beginTouch(e)}function s(k){if(!c||!k||k.identifier!==c.id)return;let y=c.lastY-k.clientY;if(c.lastY=k.clientY,Math.abs(k.clientX-c.x)>Math.abs(k.clientY-c.y))return;let w=n.touch(y,e);w&&a.current(w)}function m(k){if(k.touches.length!==1){c=void 0;return}s(k.touches[0])}function h(k){s(k.changedTouches[0]),c=void 0}function u(){c=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",d,{passive:!0}),e.addEventListener("touchmove",m,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",u),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",d),e.removeEventListener("touchmove",m),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",u)}},[r,t])}function rn(r){return r==="favorite"||r==="patch"||r==="unread"||r==="watch"?r:"all"}var _=require("react");var qn="lore-lens/",Pr="kernel-post/";function Qe(r,t){try{let i=localStorage.getItem(qn+r)??localStorage.getItem(Pr+r);return i===null?t:JSON.parse(i)??t}catch{return t}}function je(r,t){try{localStorage.setItem(qn+r,JSON.stringify(t))}catch{}}function an(r,t){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+t}function Qt(r){let t={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return t;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let n=e[1],c=e[2]??e[3];if(!t[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(c))){t[n]=c;continue}}i.push(a)}return t.text=i.join(" "),t}function on(r){let t=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[t.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...t].filter(Boolean).join(" ").trim()}function Ar(r){let t={...r,...Qe("view/"+r.id,{})};return{...t,query:t.query,readFilter:rn(t.readFilter)}}function Yt(r){return r.filter(t=>!t.builtin).map(Ar)}function Fn(r,t,i=8){let a=t.trim();return a===""?r.slice(0,i):[a,...r.filter(e=>e!==a)].slice(0,i)}function sn(r){ce("ui.save",r).catch(()=>{})}function Wn(r,t=de){let[i,a]=(0,_.useState)(r.settings),[e,n]=(0,_.useState)(r.ui.selectedList||""),[c,o]=(0,_.useState)(rn(r.ui.readFilter)),[d,s]=(0,_.useState)(r.ui.searchQuery||""),[m,h]=(0,_.useState)(d),[u,k]=(0,_.useState)(r.ui.listMode||i.listMode),[y,w]=(0,_.useState)(r.ui.compact===!0),[I,A]=(0,_.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{},watch:r.flags.watch??{}})),[C,z]=(0,_.useState)([]),[U]=(0,_.useState)(()=>Qe("reading",void 0)),[F,B]=(0,_.useState)(U?.row),[S,l]=(0,_.useState)(r.ui.diffMode||r.settings.diffMode),[f,R]=(0,_.useState)(Yt(r.views)),[N,x]=(0,_.useState)(r.sync),[P,D]=(0,_.useState)({}),[Z,te]=(0,_.useState)({}),[g,H]=(0,_.useState)("list"),me=(0,_.useRef)(),ae=(0,_.useRef)(new Map),Ge=(0,_.useRef)(C);Ge.current=C;let we=(0,_.useRef)(!0),[Re,M]=(0,_.useState)(0),[Q,ne]=(0,_.useState)(!1),[X,Pe]=(0,_.useState)(!1),[it,kt]=(0,_.useState)(""),[bt,Ie]=(0,_.useState)(""),[qe,ue]=(0,_.useState)(""),[he,xe]=(0,_.useState)([]),[j,J]=(0,_.useState)(!1),[ge,fe]=(0,_.useState)(r.sync.pendingNew),[Ve,Ze]=(0,_.useState)(r.sync.lastSyncAt),[Xe,pt]=(0,_.useState)(!1),[Bt,nt]=(0,_.useState)(),[Je,ot]=(0,_.useState)(!1),[Ae,mt]=(0,_.useState)(()=>{let K=Qe("search-history",[]);return Array.isArray(K)?K.filter(Y=>typeof Y=="string").slice(0,8):[]}),st=(0,_.useRef)(),At=(0,_.useRef)(r.ui.selectedId),vt=(0,_.useRef)(),_e=(0,_.useRef)(),Ee=(0,_.useRef)(),Ke=(0,_.useRef)(),Ct=(0,_.useRef)(),Fe=(0,_.useRef)(!0),Ne=JSON.stringify([e,d,u,c]),We=(0,_.useRef)(Ne);We.current=Ne,(0,_.useEffect)(()=>{let K=setTimeout(()=>s(m.trim()),240);return()=>clearTimeout(K)},[m]);let Et=K=>{h(K),s(K.trim()),p(K)};function p(K){K.trim()!==""&&mt(Y=>{let V=Fn(Y,K);return je("search-history",V),V})}(0,_.useEffect)(()=>{sn({selectedList:e,searchQuery:d,readFilter:c,listMode:u,compact:y})},[e,d,c,u,y]);let E=(0,_.useCallback)(async(K=!1,Y=!1)=>{if(K&&(Ee.current||_e.current||!st.current))return;Ee.current?.abort();let V=new AbortController;Ee.current=V,ne(!0),Ie("");try{async function oe(He,ht){let lt=await ce("list.query",{projection:"reader-v3",list:e,query:d,mode:u,readFilter:c,limit:i.pageSize,cursor:He,loadOlder:ht,includeNew:!1},V.signal);return"rows"in lt?lt:Pn(lt)}let O=await oe(K?st.current:null,K);if(V.signal.aborted||We.current!==Ne)return;let ve=ae.current.get(Ne),rt=[...O.rows],Be=Y&&ve?.rows[0],yt=new Set;for(;Be&&O.cursor&&O.rows.length&&!yt.has(O.cursor);){let He=O.rows[O.rows.length-1];if(He.date<Be.date||He.date===Be.date&&He.key.localeCompare(Be.key)>=0)break;if(yt.add(O.cursor),O=await oe(O.cursor,!1),V.signal.aborted||We.current!==Ne)return;rt.push(...O.rows)}let jt=ve?.rows??[],Ht=Y&&jt.length>0,Xt=new Map((K||Ht?jt:[]).map(He=>[He.key,He]));for(let He of rt)Xt.set(He.key,He);let Ot=[...Xt.values()].sort((He,ht)=>ht.date-He.date||He.key.localeCompare(ht.key));if(K&&!rt.length&&O.olderError)return H("older"),Ie(O.olderError),!1;let pn=Ht?ve?.cursor:O.cursor,Ln=Ht?ve.more:O.hasMore&&!!pn;if(st.current=pn,ae.current.set(Ne,{rows:Ot,cursor:pn,more:Ln}),ae.current.size>12&&ae.current.delete(ae.current.keys().next().value),z(Ot),kt(Ne),Pe(Ln),fe(O.pending),we.current){we.current=!1;let He=At.current;if(!U?.row&&He&&!Ot.some(ht=>ht.id===He)){let ht=await ce("mail.get",{id:He,fetch:!1},V.signal);if(!V.signal.aborted&&ht.mail){let lt=ht.summary;B(ur=>ur??{key:lt.id,id:lt.id,list:lt.list,title:lt.baseSubject,author:lt.fromName,date:lt.date,type:lt.type,replies:0})}}else!U?.row&&!d&&c==="all"&&B(ht=>ht??Ot.find(lt=>lt.id===He)??Ot[0])}return!0}catch(oe){V.signal.aborted||(H(K?"older":"list"),Ie(t(oe)))}finally{Ee.current===V&&(Ee.current=void 0,ne(!1))}},[e,d,c,u,i.pageSize,i.hideBots,Ne,U,t]);(0,_.useEffect)(()=>{_e.current?.abort(),_e.current=void 0;let K=ae.current.get(Ne);z(K?.rows??[]),kt(K?Ne:""),Pe(K?.more??!1),st.current=K?.cursor,Ke.current?.abort(),Ke.current=void 0,te({}),pt(!1),nt(void 0),ot(!1)},[Ne]),(0,_.useEffect)(()=>(E(!1,!!ae.current.get(Ne)),()=>Ee.current?.abort()),[E,Re]),(0,_.useEffect)(()=>{F&&sn({selectedId:F.id})},[F?.id]);let ie=e?[e]:i.watchedLists;async function Ce(K=!1){if(!d||Ke.current)return;let Y=new AbortController;Ke.current=Y,pt(!0),nt(void 0),Ie(""),p(d);let V={...Z};try{for(let O of ie){if(Y.signal.aborted)return;if(!(K&&!V[O]?.error)&&!(V[O]&&!V[O].error&&V[O].next===void 0)){nt(O);try{let ve=await ce("search.remote",{query:d,lists:[O],offset:V[O]?.next??0,limit:i.pageSize},Y.signal);if(Y.signal.aborted)return;if(ve.error)throw new Error(ve.error);V[O]={next:ve.nextOffset}}catch(ve){if(Y.signal.aborted)return;V[O]={next:V[O]?.next??0,error:t(ve)}}if(Y.signal.aborted)return;te({...V})}}if(Y.signal.aborted)return;let oe=ie.filter(O=>V[O]?.error);ot(ie.every(O=>!!V[O]&&!V[O].error&&V[O].next===void 0)),pt(!1),Ke.current=void 0,await E(!1,!0),oe.length&&We.current===Ne&&(H("remote"),Ie(oe.map(O=>O+" \xB7 "+V[O].error).join(" | ")))}finally{Ke.current===Y&&(Ke.current=void 0,Fe.current&&(pt(!1),nt(void 0)))}}let Ue=(0,_.useCallback)(()=>{Ke.current?.abort(),Ke.current=void 0,pt(!1),nt(void 0),ot(!1)},[]),De=(0,_.useCallback)(K=>{if(vt.current)return vt.current;let Y=new AbortController;Ct.current=Y,J(!0);let V=K??[...new Set([...i.watchedLists,...e?[e]:[]])],oe=ce("sync.run",{lists:V},Y.signal).then(O=>{if(Y.signal.aborted)return;ue(O.errors.join(" \xB7 "));let ve=V.filter(Be=>O.errors.some(yt=>yt.startsWith(Be+":")));xe(O.errors.length===0?[]:ve.length>0?ve:V),x(O.status),D(Be=>{let yt={...Be};for(let jt of V){delete yt[jt];let Ht=O.errors.find(Xt=>Xt.startsWith(jt+":"));Ht&&(yt[jt]=Ht)}return yt}),Ze(O.status.lastSyncAt),fe(O.status.pendingNew);let rt=JSON.parse(We.current)[3]==="favorite";return O.fetched&&(!Ge.current.length||rt)&&!_e.current&&M(Be=>Be+1),O}).catch(O=>{Y.signal.aborted||(ue(t(O)),xe(V))}).finally(()=>{Ct.current===Y&&(vt.current=void 0,Ct.current=void 0,Fe.current&&J(!1))});return vt.current=oe,oe},[e,i.watchedLists,t]);(0,_.useEffect)(()=>{let K=!1;async function Y(){vt.current&&await vt.current,K||await De()}Y();let V=setInterval(()=>{document.hidden||De()},i.syncIntervalMinutes*6e4);return()=>{K=!0,clearInterval(V)}},[De,i.syncIntervalMinutes]),(0,_.useEffect)(()=>(Fe.current=!0,()=>{Fe.current=!1,Ct.current?.abort(),Ke.current?.abort(),_e.current?.abort()}),[]);let et=(0,_.useRef)(Promise.resolve()),Lt=(0,_.useCallback)((K,Y)=>(et.current=et.current.then(async()=>{let V=await ce("flags.set",{id:K,kind:"favorite",value:Y});if(Fe.current){A(V.flags);for(let oe of ae.current.keys()){let[,O,,ve]=JSON.parse(oe);(ve==="favorite"||/is:(?:starred|favorite)/.test(O))&&ae.current.delete(oe)}/favorite|is:starred/.test(We.current)&&M(oe=>oe+1)}}).catch(V=>{Fe.current&&(H("flag"),me.current=()=>{Lt(K,Y)},Ie(t(V)))}),et.current),[t]),Nt=(0,_.useCallback)((K,Y=!0)=>{let V=(Array.isArray(K)?K:[K]).filter(oe=>oe.trim()!=="");return V.length===0?Promise.resolve():(A(oe=>{let O={...oe.read??{}},ve=Date.now();for(let rt of V){let Be=rt.toLowerCase();Y?O[Be]=ve:delete O[Be]}return{...oe,read:O}}),ce("flags.set",{ids:V,kind:"read",value:Y}).then(oe=>{if(!Fe.current)return;A(oe.flags);let[,O,,ve]=JSON.parse(We.current);if(ve==="unread"||/is:(?:unread|read)\b/i.test(O)){for(let rt of ae.current.keys()){let[,Be,,yt]=JSON.parse(rt);(yt==="unread"||/is:(?:unread|read)\b/i.test(Be))&&ae.current.delete(rt)}M(rt=>rt+1)}}).catch(oe=>{Fe.current&&Ie(t(oe))}))},[t]),zt=(0,_.useCallback)(async()=>{try{let[K,Y,V,oe]=JSON.parse(We.current),O=await ce("read.markAll",{...K?{list:K}:{},query:Y??"",mode:V,readFilter:oe});if(!Fe.current)return;A(O.flags);for(let ve of ae.current.keys()){let[,rt,,Be]=JSON.parse(ve);(Be==="unread"||/is:(?:unread|read)\b/i.test(rt))&&ae.current.delete(ve)}(oe==="unread"||/is:(?:unread|read)\b/i.test(Y??""))&&M(ve=>ve+1)}catch(K){Fe.current&&Ie(t(K))}},[t]),Tt=(0,_.useCallback)((K,Y)=>(A(V=>{let oe={...V.watch??{}},O=K.toLowerCase();return Y?oe[O]=Date.now():delete oe[O],{...V,watch:oe}}),ce("flags.set",{id:K,kind:"watch",value:Y}).then(V=>{if(!Fe.current)return;A(V.flags);let[,,,oe]=JSON.parse(We.current);if(oe==="watch"){for(let O of ae.current.keys()){let[,,,ve]=JSON.parse(O);ve==="watch"&&ae.current.delete(O)}M(O=>O+1)}}).catch(V=>{Fe.current&&Ie(t(V))})),[t]),T=(0,_.useCallback)(K=>{ae.current.clear(),z([]),fe(K.pendingNew),x(K),M(Y=>Y+1)},[]);async function re(K=!1){if(_e.current||Ee.current||Ke.current||We.current!==Ne)return!1;let Y=new AbortController;_e.current=Y;try{let V=ge;if(K&&!V){let oe=await De(e?[e]:void 0);if(!oe||Y.signal.aborted||We.current!==Ne||(V=oe.status.pendingNew,!V&&!oe.ok))return!1}return V&&await ce("sync.applyNew",{},Y.signal),Y.signal.aborted||We.current!==Ne?!1:!!await E(!1,!0)}catch(V){return!Y.signal.aborted&&We.current===Ne&&(H("new"),Ie(t(V))),!1}finally{_e.current===Y&&(_e.current=void 0)}}function be(K){K.hideBots!==i.hideBots&&ae.current.clear(),a(K)}return{settings:i,bookmark:U,diffMode:S,setDiffMode:l,views:f,setViews:R,status:N,scopeErrors:P,remoteState:Z,remoteLists:ie,applyQuery:Et,retry:()=>g==="remote"?Ce(!0):g==="new"?re():g==="flag"?me.current?.():E(g==="older"),applySettings:be,scope:e,setScope:n,filter:c,setFilter:o,query:d,draft:m,setDraft:h,mode:u,setMode:k,compact:y,setCompact:w,flags:I,favorite:Lt,markRead:Nt,markAllRead:zt,watch:Tt,cacheCleared:T,rows:C,loadedKey:it,selected:F,setSelected:B,load:E,more:X,busy:Q,error:bt,syncError:qe,failedLists:he,sync:De,syncing:j,lastSync:Ve,pending:ge,showNew:re,searchArchive:Ce,cancelSearch:Ue,searching:Xe,searchingList:Bt,remoteDone:Je,searchHistory:Ae,listKey:Ne}}var Me=require("react");var v=require("react/jsx-runtime");function Bn({boot:r,knownLists:t=r.knownLists,box:i,t:a,close:e}){let[n,c]=(0,Me.useState)(i.settings),[o,d]=(0,Me.useState)("archives"),[s,m]=(0,Me.useState)(""),[h,u]=(0,Me.useState)(""),k=t.filter(g=>!n.watchedLists.includes(g)&&g.toLowerCase().includes(s.trim().toLowerCase())),[y,w]=(0,Me.useState)(""),[I,A]=(0,Me.useState)(!1),[C,z]=(0,Me.useState)(""),[U,F]=(0,Me.useState)(!1),[B,S]=(0,Me.useState)(),[l,f]=(0,Me.useState)(),[R,N]=(0,Me.useState)();(0,Me.useEffect)(()=>{if(o!=="reading")return;let g=new AbortController;return ce("models.list",{},g.signal).then(H=>{g.signal.aborted||S(H)}).catch(H=>{g.signal.aborted||w(de(H,a))}),()=>g.abort()},[o]),(0,Me.useEffect)(()=>{if(o!=="storage")return;let g=new AbortController;return ce("cache.stats",{},g.signal).then(H=>{g.signal.aborted||f(H)}).catch(H=>{g.signal.aborted||w(de(H,a))}),()=>g.abort()},[o]);let x=(g,H)=>c(me=>({...me,[g]:H}));function P(g){let H=g.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(H)){w(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(H)){if(n.watchedLists.length>=20){w(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}x("watchedLists",[...n.watchedLists,H])}m(""),u(""),w("")}async function D(){A(!0),w("");try{let g=await ce("settings.update",{settings:n});i.applySettings(g.settings),e()}catch(g){w(de(g,a))}finally{A(!1)}}async function Z(g){F(!0),z("");try{let H=await ce("providers.probe",{providerId:g,config:n});z(H.probe.message)}catch(H){z(de(H,a))}finally{F(!1)}}async function te(g){let H=g==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):g==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(H)){N(g),w("");try{let me=await ce("cache.clear",{scope:g});f(me.cache),g!=="ai"&&i.cacheCleared(me.sync)}catch(me){w(de(me,a))}finally{N(void 0)}}}return(0,v.jsxs)(_t,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,v.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([g,H])=>(0,v.jsx)("button",{"aria-pressed":o===g,onClick:()=>d(g),children:H},g))}),(0,v.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"kp-archive-picker",children:[(0,v.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,v.jsx)("input",{value:s,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:g=>{m(g.target.value),u("")},onKeyDown:g=>{g.key==="Enter"&&!g.nativeEvent.isComposing&&s.trim()&&(g.preventDefault(),P(s))}})]}),(0,v.jsxs)("div",{className:"kp-input-pair",children:[(0,v.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!k.length,onChange:g=>u(g.target.value),children:[(0,v.jsx)("option",{value:"",disabled:!0,children:k.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),k.map(g=>(0,v.jsx)("option",{value:g,children:g},g))]}),(0,v.jsx)("button",{onClick:()=>P(h||s),disabled:!h&&!s.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,v.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(g=>(0,v.jsxs)("li",{children:[(0,v.jsx)($,{name:"inbox"}),(0,v.jsx)("span",{children:g}),(0,v.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+g,onClick:()=>x("watchedLists",n.watchedLists.filter(H=>H!==g)),children:(0,v.jsx)($,{name:"close",size:14})})]},g))}),(0,v.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,v.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:g=>x("syncIntervalMinutes",Number(g.target.value))})]})]}),o==="reading"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,v.jsxs)("select",{value:n.locale,onChange:g=>x("locale",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,v.jsxs)("select",{value:n.aiLanguage,onChange:g=>x("aiLanguage",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,v.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,v.jsx)("option",{value:"en",children:"English"})]})]}),(0,v.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,v.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:g=>{let[H,me]=JSON.parse(g.target.value);c(ae=>({...ae,aiProvider:H,aiModel:me}))},children:[(0,v.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(B?.defaultSelection?" \xB7 "+B.defaultSelection.model:"")}),n.aiModel&&!B?.models.some(g=>g.provider===n.aiProvider&&g.id===n.aiModel)&&(0,v.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),B?.models.map(g=>(0,v.jsxs)("option",{value:JSON.stringify([g.provider,g.id]),children:[g.providerName," \xB7 ",g.name]},g.provider+"/"+g.id))]})]}),(0,v.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,v.jsxs)("select",{value:n.aiReasoningEffort,onChange:g=>x("aiReasoningEffort",g.target.value),children:[(0,v.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,v.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,v.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:g=>x("hideBots",g.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:g=>x("loadRemoteImages",g.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(g=>{let H=i.status.cursors[g];return(0,v.jsxs)("li",{children:[(0,v.jsx)("b",{children:g})," ",(0,v.jsx)("span",{children:H?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,v.jsx)("small",{children:i.scopeErrors[g]||(H?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(H.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},g)})}),(0,v.jsxs)("details",{children:[(0,v.jsx)(Oe,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,v.jsxs)("select",{value:n.primarySource,onChange:g=>x("primarySource",g.target.value),children:[(0,v.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,v.jsxs)("select",{value:n.fallbackSource,onChange:g=>x("fallbackSource",g.target.value),children:[(0,v.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,v.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,v.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,v.jsxs)("label",{children:["HTTP URL",(0,v.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:g=>x("http",{...n.http,baseUrl:g.target.value})})]}),(0,v.jsxs)("label",{children:["NNTP",(0,v.jsx)("input",{value:n.nntp.host,onChange:g=>x("nntp",{...n.nntp,host:g.target.value})})]}),(0,v.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,v.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:g=>x("nntp",{...n.nntp,port:Number(g.target.value)})})]}),(0,v.jsxs)("label",{className:"kp-check",children:[(0,v.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:g=>x("nntp",{...n.nntp,tls:g.target.checked})}),"TLS"]}),(0,v.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(g=>(0,v.jsxs)("button",{disabled:U,onClick:()=>Z("lore-"+g),children:[a("\u6D4B\u8BD5 ","Test "),g.toUpperCase()]},g))}),C&&(0,v.jsx)("p",{role:"status",children:C})]})]})]}),o==="storage"&&(0,v.jsx)(v.Fragment,{children:l?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:"kp-cache-dir",title:l.dataDir,children:l.dataDir}),(0,v.jsxs)("dl",{className:"kp-cache-stats",children:[(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,v.jsx)("dd",{children:l.mailCount})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,v.jsxs)("dd",{children:[l.rawCount," \xB7 ",$t(l.rawBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,v.jsx)("dd",{children:$t(l.parsedBytes)})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,v.jsxs)("dd",{children:[l.aiCount," \xB7 ",$t(l.aiBytes)]})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,v.jsx)("dd",{children:l.favorites})]}),(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,v.jsx)("dd",{children:$t(l.totalBytes)})]})]}),(0,v.jsxs)("div",{className:"kp-cache-actions",children:[(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{te("ai")},children:R==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,v.jsx)("button",{type:"button",disabled:!!R,onClick:()=>{te("mails")},children:R==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,v.jsx)("button",{type:"button",className:"kp-danger",disabled:!!R,onClick:()=>{te("all")},children:R==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,v.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,v.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,v.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,v.jsx)("button",{className:"kp-primary",onClick:D,disabled:I||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function On({box:r,t,close:i}){let a=Qt(r.draft),[e,n]=(0,Me.useState)(a.text),[c,o]=(0,Me.useState)(a.author),[d,s]=(0,Me.useState)(a.type),[m,h]=(0,Me.useState)(a.since),[u,k]=(0,Me.useState)(r.scope),[y,w]=(0,Me.useState)(r.filter),[I,A]=(0,Me.useState)(r.mode),{views:C,setViews:z}=r,[U,F]=(0,Me.useState)(""),[B,S]=(0,Me.useState)(""),l=on({text:e,author:c,type:d,since:m});function f(){r.setMode(I),r.applyQuery(l),r.setScope(u),r.setFilter(y),i()}async function R(){try{let N=await ce("views.save",{name:U,query:l||"since:1970-01-01",mode:I,scope:u,readFilter:y});je("view/"+N.view.id,{scope:u,readFilter:y,query:l}),z(Yt(N.views)),F("")}catch(N){S(de(N,t))}}return(0,v.jsxs)(_t,{title:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,v.jsxs)("div",{className:"kp-form",children:[(0,v.jsxs)("label",{children:[t("\u663E\u793A\u65B9\u5F0F","Group by"),(0,v.jsxs)("select",{value:I,onChange:N=>A(N.target.value),children:[(0,v.jsx)("option",{value:"topic",children:t("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,v.jsx)("option",{value:"mail",children:t("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,v.jsx)("option",{value:"patch",children:t("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,v.jsxs)("details",{open:!!e,children:[(0,v.jsx)(Oe,{children:t("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,v.jsxs)("label",{children:[t("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,v.jsx)("input",{value:e,onChange:N=>n(N.target.value)})]})]}),(0,v.jsxs)("label",{children:[t("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,v.jsx)("input",{value:c,onChange:N=>o(N.target.value)})]}),(0,v.jsxs)("div",{className:"kp-two",children:[(0,v.jsxs)("label",{children:[t("\u7C7B\u578B","Type"),(0,v.jsxs)("select",{value:d,onChange:N=>s(N.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8","All")}),(0,v.jsx)("option",{value:"patch",children:"Patch"}),(0,v.jsx)("option",{value:"rfc",children:"RFC"}),(0,v.jsx)("option",{value:"pull",children:"Pull request"}),(0,v.jsx)("option",{value:"discuss",children:t("\u8BA8\u8BBA","Discussion")})]})]}),(0,v.jsxs)("label",{children:[t("\u65F6\u95F4\u8303\u56F4","Date range"),(0,v.jsxs)("select",{value:m,onChange:N=>h(N.target.value),children:[(0,v.jsx)("option",{value:"",children:t("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(N=>(0,v.jsx)("option",{value:N+"d",children:t("\u8FC7\u53BB "+N+" \u5929","Last "+N+" days")},N))]})]})]}),(0,v.jsxs)("details",{children:[(0,v.jsxs)(Oe,{children:[t("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",C.length]}),!C.length&&(0,v.jsx)("p",{className:"kp-muted",children:t("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,v.jsx)("ul",{className:"kp-subscriptions",children:C.map(N=>(0,v.jsxs)("li",{children:[(0,v.jsx)("button",{onClick:()=>{let x=Qt(N.query);n(x.text),o(x.author),s(x.type),h(x.since),k(N.scope??""),w(N.readFilter??"all"),N.mode&&A(N.mode)},children:N.name}),(0,v.jsx)("button",{title:t("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":t("\u5220\u9664\u89C6\u56FE ","Delete view ")+N.name,onClick:async()=>{try{let x=await ce("views.remove",{id:N.id});z(Yt(x.views)),je("view/"+N.id,{})}catch(x){S(de(x,t))}},children:(0,v.jsx)($,{name:"trash",size:14})})]},N.id))}),(0,v.jsxs)("label",{children:[t("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,v.jsxs)("span",{className:"kp-input-pair",children:[(0,v.jsx)("input",{value:U,placeholder:t("\u89C6\u56FE\u540D\u79F0","View name"),onChange:N=>F(N.target.value)}),(0,v.jsx)("button",{onClick:R,disabled:!U.trim(),children:t("\u4FDD\u5B58","Save")})]})]})]}),B&&(0,v.jsx)("p",{className:"kp-notice",children:B})]}),(0,v.jsxs)("footer",{children:[(0,v.jsx)("button",{onClick:()=>{n(""),o(""),s(""),h(""),A("topic"),k(""),w("all")},children:t("\u91CD\u7F6E","Reset")}),(0,v.jsx)("button",{className:"kp-primary",onClick:f,children:t("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var at=require("react");function gn(r,t=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,t-r*864e5),to:t}}var Er=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function Wt(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(t=>!Er.has(t)&&!/^v?\d+$/.test(t)))]}function $n(r,t){let i=new Set(Wt([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=t.flatMap(Wt).filter(n=>i.has(n)),e=(r.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(Wt);return[...new Set([...a.slice(0,3),...e.slice(0,2),...Wt(r.baseSubject)])].slice(0,7)}function Vn(r,t,i,a,e,n){let{from:c,to:o}=gn(a,e),d=r.id.toLowerCase(),s=new Set([d,...(r.references||[]).map(k=>k.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),m=new Set(r.files||[]),h=new Set(Wt(r.baseSubject)),u=new Map;for(let k of t){let y=k.id.toLowerCase();if(!y||y===d||!Number.isFinite(k.date)||k.date<c||k.date>o)continue;let w=new Set(Wt(k.baseSubject+" "+(k.excerpt||""))),I=[...h].filter(F=>w.has(F)).length,A=n.filter(F=>w.has(F)),C=i.get(y);if(!C&&[...k.references||[],k.inReplyTo||"",k.id].some(F=>s.has(F.toLowerCase()))&&(C="thread"),!C&&r.seriesKey&&r.seriesKey===k.seriesKey&&(C="series"),!C&&k.files?.some(F=>m.has(F))&&(C="files"),!C&&h.size&&r.baseSubject.toLowerCase()===k.baseSubject.toLowerCase()&&(C="subject"),!C&&(I>=2||A.some(F=>/[_\d]/.test(F))&&(I||A.length>=2))&&(C="terms"),!C)continue;let z={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[C]+Math.min(I,8),U=u.get(y);(!U||U.score<z||U.score===z&&!U.source.mail.excerpt&&k.excerpt)&&u.set(y,{source:{mail:k,reason:C},score:z})}return[...u.values()].sort((k,y)=>y.score-k.score||y.source.mail.date-k.source.mail.date||k.source.mail.id.localeCompare(y.source.mail.id)).map(k=>k.source)}var Se=require("react");function zr(r){let t=r.trim();if(/^https?:\/\//i.test(t)||/^mailto:/i.test(t))return t}function It(r,t=""){let i=[],a=r,e=0,n=c=>{c!==""&&i.push(c)};for(;a.length>0;){let c=/`([^`]+)`/.exec(a),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),d=/\*\*([^*]+)\*\*/.exec(a),s=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),m=[];if(c&&m.push({start:c.index,len:c[0].length,type:"code",match:c}),o&&m.push({start:o.index,len:o[0].length,type:"link",match:o}),d&&m.push({start:d.index,len:d[0].length,type:"bold",match:d}),s){let k=s[0].startsWith("*")?s.index:s.index+1,y=s[0].replace(/^[^*]/,"");m.push({start:k,len:y.length,type:"italic",match:{...s,0:y}})}if(m.length===0){n(a);break}m.sort((k,y)=>k.start-y.start||k.len-y.len);let h=m[0];n(a.slice(0,h.start));let u=`${t}-${e++}`;if(h.type==="code")i.push((0,Se.createElement)("code",{key:u},h.match[1]));else if(h.type==="link"){let k=zr(h.match[2]);k!==void 0?i.push((0,Se.createElement)("a",{key:u,href:k,target:"_blank",rel:"noopener noreferrer nofollow"},...It(h.match[1],u))):i.push(h.match[1])}else h.type==="bold"?i.push((0,Se.createElement)("strong",{key:u},...It(h.match[1],u))):h.type==="italic"&&i.push((0,Se.createElement)("em",{key:u},...It(h.match[1],u)));a=a.slice(h.start+h.len)}return i}function kn(r){let t=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,e=0;for(;a<t.length;){let n=t[a];if(n.trim()===""){a+=1;continue}let c=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(n.trim());if(c!==null){let m=[];for(a+=1;a<t.length&&!/^```\s*$/.test(t[a].trim());)m.push(t[a]),a+=1;a<t.length&&(a+=1),i.push((0,Se.createElement)("pre",{key:`code-${e++}`},(0,Se.createElement)("code",{className:c[1]?`language-${c[1]}`:void 0},m.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(n);if(o!==null){i.push((0,Se.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...It(o[2],`h${e}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(n)){i.push((0,Se.createElement)("hr",{key:`hr-${e++}`})),a+=1;continue}if(/^>\s?/.test(n)){let m=[];for(;a<t.length&&/^>\s?/.test(t[a]);)m.push(t[a].replace(/^>\s?/,"")),a+=1;i.push((0,Se.createElement)("blockquote",{key:`q-${e++}`},...kn(m.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(n)){let m=/^\s*\d+[.)]\s+/.test(n),h=[];for(;a<t.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);){let u=t[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),k=`li-${e++}`,y=[];for(a+=1;a<t.length&&/^\s{2,}/.test(t[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);)y.push(t[a].replace(/^\s{2,}/,"")),a+=1;h.push((0,Se.createElement)("li",{key:k},...It(u,k),...y.length>0?[(0,Se.createElement)(Se.Fragment,{key:`${k}-n`},...kn(y.join(`
`)))]:[]))}i.push((0,Se.createElement)(m?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(n)&&a+1<t.length&&/^\s*\|[\s:|-]+\|\s*$/.test(t[a+1])){let m=n.trim().replace(/^\||\|$/g,"").split("|").map(u=>u.trim());a+=2;let h=[];for(;a<t.length&&/^\s*\|.*\|\s*$/.test(t[a]);){let u=t[a].trim().replace(/^\||\|$/g,"").split("|").map(k=>k.trim());h.push((0,Se.createElement)("tr",{key:`tr-${e++}`},...u.map((k,y)=>(0,Se.createElement)("td",{key:y},...It(k,`td-${e}-${y}`))))),a+=1}i.push((0,Se.createElement)("table",{key:`table-${e++}`},(0,Se.createElement)("thead",null,(0,Se.createElement)("tr",null,...m.map((u,k)=>(0,Se.createElement)("th",{key:k},...It(u,`th-${k}`))))),(0,Se.createElement)("tbody",null,...h)));continue}let d=[];for(;a<t.length&&t[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(t[a]);)d.push(t[a]),a+=1;d.length||d.push(t[a++]);let s=`p-${e++}`;i.push((0,Se.createElement)("p",{key:s},...It(d.join(`
`),s)))}return i}function ln({text:r,className:t=""}){return r?(0,Se.createElement)("div",{className:`lr-md ${t}`.trim()},...kn(r)):null}var Te=require("react/jsx-runtime"),_n={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Kn({data:r,lists:t,language:i,locale:a,budget:e,t:n,open:c}){let[o,d]=(0,at.useState)(()=>String(Qe("timeline-days",7))),[s,m]=(0,at.useState)(!1),[h,u]=(0,at.useState)(""),[k,y]=(0,at.useState)(""),[w,I]=(0,at.useState)([]),[A,C]=(0,at.useState)(0),[z,U]=(0,at.useState)([]),[F,B]=(0,at.useState)(""),[S,l]=(0,at.useState)(""),f=(0,at.useRef)();(0,at.useEffect)(()=>()=>f.current?.abort(),[]);let R=Number(o),N=Number.isSafeInteger(R)&&R>=1;async function x(){if(!N||f.current)return;let D=new AbortController;f.current=D;let Z=Date.now(),te=gn(R,Z),g=r.mail??r.summary,H=[...new Set([g.list,...t].filter(Boolean))],me=new Map,ae=[];function Ge(Q,ne){for(let X of Q)me.set(X.id.toLowerCase(),ne),ae.push(X)}function we(Q){D.signal.aborted||I(ne=>[...ne,Q])}function Re(){D.signal.throwIfAborted()}async function M(Q,ne){let X="";if(await Ft(Q,{onDelta:Pe=>{D.signal.aborted||ne(Pe)},onError:Pe=>{X=Pe.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},D.signal),Re(),X)throw Error(X)}je("timeline-days",R),m(!0),u(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),B(""),U([]),C(0),I([]),y(""),l(Mt(te.from,a)+" \u2014 "+Mt(te.to,a));try{Ge(r.thread?.flat.map(j=>j.summary)??[],"thread"),Ge(r.seriesParts??[],"series");for(let j of r.revisions?.items??[])me.set(j.id.toLowerCase(),"revision"),ae.push({...g,id:j.id,date:j.date,subject:j.subject,baseSubject:j.subject,fromName:j.author,excerpt:void 0,files:void 0});let Q="";try{await M({mailId:g.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},j=>{Q+=j})}catch{Re(),we(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let ne=[];try{let j=JSON.parse(Q.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(j)&&(ne=j.filter(J=>typeof J=="string"))}catch{}let X=$n(g,ne),Pe="since:"+new Date(te.from).toISOString().slice(0,10),it=X.map(j=>"subject:"+j),kt=[...it,...(g.files||[]).slice(0,3).map(j=>'path:"'+j.replace(/["()]/g," ")+'"')],bt=j=>j.map(J=>"("+Pe+" "+J+")").join(" OR ");if(u(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),kt.length)try{let j;for(let J=0;J<3;J++){let ge=await ce("list.query",{mode:"mail",limit:200,query:bt(kt),cursor:j,includeNew:!0,loadOlder:!1},D.signal);Re();for(let fe of ge.items)fe.kind==="mail"&&ae.push(fe.summary);if(ge.items.length<200||!ge.nextCursor||j===ge.nextCursor)break;j=ge.nextCursor}}catch(j){Re(),we(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+de(j,n))}try{let j=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await ce("thread.load",{id:g.id,fetchRemote:!0},D.signal);Re(),Ge(j.thread?.flat.map(J=>J.summary)??[],"thread"),j.error&&we(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+j.error)}catch(j){Re(),we(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+de(j,n))}if(it.length)for(let j of H){u(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+j+"\u2026");try{let J=0;for(let ge=0;ge<2;ge++){let fe=await ce("search.remote",{lists:[j],query:bt(it),limit:100,offset:J},D.signal);if(Re(),ae.push(...fe.items.map(Ve=>Ve.summary)),fe.error){we(j+" \xB7 "+fe.error);break}if(fe.nextOffset===void 0||fe.nextOffset<=J)break;ge===1&&we(j+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),J=fe.nextOffset}}catch(J){Re(),we(j+" \xB7 "+de(J,n))}}Re();let Ie=Vn(g,ae,me,R,Z,X);C(Ie.length);for(let j of Ie.filter(J=>!J.mail.excerpt?.trim()).slice(0,4))try{let J=await ct({id:j.mail.id,fetch:!0},D.signal);if(Re(),J.mail){let ge=J.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(fe=>!/^>|^Signed-off-by:|^-- $/.test(fe)).join(" ").trim();j.mail={...j.mail,excerpt:ge.slice(0,350)}}}catch{Re()}let qe=Math.min(19e3,Math.floor((e||24e3)*.24)),ue=0,he=[],xe=j=>JSON.stringify({date:new Date(j.mail.date).toISOString(),id:j.mail.id,from:j.mail.fromName,subject:j.mail.subject,relation:j.reason,excerpt:(j.mail.excerpt||"").slice(0,350)});for(let j of Ie){let J=xe(j).length+1;if(!(J+ue>qe)&&(he.push(j),ue+=J,he.length===16))break}if(he.sort((j,J)=>j.mail.date-J.mail.date||j.mail.id.localeCompare(J.mail.id)),U(he),!he.length){u(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}u(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await M({mailId:g.id,action:"custom",scope:"selection",language:i,selectionText:he.map(xe).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(te.from).toISOString()+" to "+new Date(Z).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},j=>B(J=>J+j)),u("")}catch(Q){D.signal.aborted||(y(de(Q,n)),u(""))}finally{f.current===D&&(f.current=void 0,D.signal.aborted||m(!1))}}function P(){f.current?.abort(),f.current=void 0,m(!1),u(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,Te.jsxs)("section",{className:"kp-timeline",children:[(0,Te.jsxs)("form",{className:"kp-tools",onSubmit:D=>{D.preventDefault(),x()},children:[(0,Te.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,Te.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:s,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:D=>d(D.target.value)})," ",n("\u5929","days")]}),(0,Te.jsxs)("button",{type:"submit",disabled:s||!N,children:[(0,Te.jsx)($,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),s&&(0,Te.jsx)("button",{type:"button",onClick:P,children:n("\u505C\u6B62","Stop")})]}),(0,Te.jsx)("small",{children:S||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,Te.jsx)("p",{role:"status",children:h}),k&&(0,Te.jsx)("p",{className:"kp-notice",role:"alert",children:k}),!!w.length&&(0,Te.jsxs)("details",{children:[(0,Te.jsxs)(Oe,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",w.length,")"]}),w.map((D,Z)=>(0,Te.jsx)("p",{children:D},Z))]}),F&&(0,Te.jsx)("div",{onClick:D=>{let Z=D.target.closest("a");if(!Z)return;let te=new URL(Z.href);if(te.hostname!=="lore.kernel.org")return;let g="";try{g=decodeURIComponent(te.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let H=z.find(me=>me.mail.id===g);H&&(D.preventDefault(),c(g,H.mail.subject))},children:(0,Te.jsx)(ln,{text:F})}),!!z.length&&(0,Te.jsxs)("div",{className:"kp-related",children:[(0,Te.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",z.length," / ",A]}),z.map(({mail:D,reason:Z})=>(0,Te.jsxs)("button",{onClick:()=>c(D.id,D.baseSubject),children:[(0,Te.jsx)("time",{children:Mt(D.date,a)}),(0,Te.jsx)("span",{children:D.baseSubject}),(0,Te.jsx)("small",{children:n(_n[Z][0],_n[Z][1])})]},D.id))]})]})}var pe=require("react");function Dt(r){let t=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?t.split(/^(?:diff --git |--- a\/)/m)[0]:t).split(`
`),e=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let c=a[n];if(/^--\s*$/.test(c)){e.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(c)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(c)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(c.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(c)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(c)&&(o="code");let d=n++;for(;n<a.length&&a[n].trim();){let s=a[n];if(/^---?\s*$/.test(s)||o==="quote"!==/^>/.test(s)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(s)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(s))break;n++}e.push({kind:o,text:a.slice(d,n).join(`
`)})}return e}var dt=require("react");var Hr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),qr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Fr={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function bn(r,t=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||t&&i.startsWith("mailto:"))}function Un(r,t){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),c=(d,s)=>{if(d.nodeType===Node.TEXT_NODE){s.appendChild(n.createTextNode(d.textContent??""));return}if(d.nodeType!==Node.ELEMENT_NODE)return;let m=d,h=m.tagName.toLowerCase();if(qr.has(h))return;if(h==="img"){a+=1;let y=m.getAttribute("src")??"",w=m.getAttribute("alt")??"",I=/^https?:\/\//i.test(y.trim());if(!t.allowRemoteImages||!bn(y,!1)||!I){i+=1;let C=n.createElement("span");C.setAttribute("class","lr-img-blocked"),C.textContent=t.blockedLabel(w),s.appendChild(C);return}let A=n.createElement("img");A.setAttribute("src",y.trim()),A.setAttribute("alt",w.slice(0,200)),A.setAttribute("loading","lazy"),A.setAttribute("referrerpolicy","no-referrer"),s.appendChild(A);return}if(!Hr.has(h)){for(let y of Array.from(m.childNodes))c(y,s);return}let u=n.createElement(h),k=Fr[h];if(k!==void 0)for(let y of Array.from(m.attributes)){let w=y.name.toLowerCase();if(!w.startsWith("on")&&k.has(w)){if(w==="href"||w==="src"){h==="a"&&bn(y.value,!0)&&u.setAttribute("href",y.value.trim()),h==="img"&&bn(y.value,!1)&&u.setAttribute("src",y.value.trim());continue}if(w==="colspan"||w==="rowspan"||w==="span"||w==="start"){let I=Number(y.value);Number.isFinite(I)&&I>=1&&I<=100&&u.setAttribute(w,String(Math.floor(I)));continue}u.setAttribute(w,y.value.slice(0,500))}}h==="a"&&u.getAttribute("href")!==void 0&&(u.setAttribute("target","_blank"),u.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(m.childNodes))c(y,u);s.appendChild(u)},o=e.body;if(o!==null)for(let d of Array.from(o.childNodes))c(d,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var W=require("react/jsx-runtime");function Gt(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((t,i)=>{if(!/^https?:\/\//.test(t))return t;let a=t.replace(/[.,;]+$/,"");return(0,W.jsxs)("span",{children:[(0,W.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),t.slice(a.length)]},i)})}function Wr({text:r}){let t=new Map,i,a;return(0,W.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,n)=>{let c=e.match(/^(?:> ?)+/)?.[0]||"",o=c.split(">").length-1,d=e.slice(c.length);for(let u of t.keys())u>o&&t.delete(u);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(d)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(d)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(d))&&(a=void 0);let s=d.trimStart().match(/^(`{3,}|~{3,})/)?.[1],m=t.get(o);m&&d.trim().startsWith(m)?t.delete(o):!m&&s&&t.set(o,s);let h=!!(m||s)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(d)||/[;{}]\s*$/.test(d);return(0,W.jsxs)(dt.Fragment,{children:[n>0&&`
`,c,h?(0,W.jsx)("span",{translate:"no",children:Gt(d)}):d.split(/(`[^`]+`)/).map((u,k)=>u.startsWith("`")?(0,W.jsx)("code",{children:u},k):(0,W.jsx)(dt.Fragment,{children:Gt(u)},k))]},n)})})}function Qn({mail:r,images:t,t:i,matches:a}){let e=(0,dt.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?Un(r.bodyHtml,{allowRemoteImages:t,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,t,i]);return e?(0,W.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,W.jsx)("div",{className:"kp-prose",children:Dt(r).map((n,c)=>{let o=Gt(n.text);return n.kind==="quote"||n.kind==="signature"?(0,W.jsxs)("details",{"data-paragraph":c,className:"kp-fold",children:[(0,W.jsx)(Oe,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,W.jsx)("div",{className:"kp-review-slot","data-slot":c,translate:"no",children:a?.map((d,s)=>d.index===c&&(0,W.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":s,children:[(0,W.jsx)($,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",d.location.path,":",d.location.line]},s))}),n.kind==="quote"?(0,W.jsx)(Wr,{text:n.text}):(0,W.jsx)("pre",{children:o})]},c):n.kind==="code"?(0,W.jsx)("pre",{"data-paragraph":c,children:o},c):n.kind==="list"?(0,W.jsx)("ul",{"data-paragraph":c,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((d,s)=>(0,W.jsx)("li",{children:Gt(d.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},s))},c):n.kind==="changelog"?(0,W.jsx)("blockquote",{"data-paragraph":c,"data-change-note":!0,children:o},c):(0,W.jsx)("p",{"data-paragraph":c,children:Gt(n.text.replace(/\n/g," "))},c)})})}function Yn({mail:r,parts:t,select:i,showFile:a,t:e}){let[n,c]=(0,dt.useState)(!1),[o,d]=(0,dt.useState)(!1),[s,m]=(0,dt.useState)(),[h,u]=(0,dt.useState)(!1),[k,y]=(0,dt.useState)(""),w=t.findIndex(l=>l.id===r.id),I=r.patch.files,A=Math.max(1,...I.map(l=>l.additions+l.deletions));(0,dt.useEffect)(()=>{if(t.length<=1)return;let l=new AbortController;return u(!0),y(""),ce("series.review",{id:r.id},l.signal).then(f=>{l.signal.aborted||m(f)}).catch(f=>{l.signal.aborted||y(de(f,e))}).finally(()=>{l.signal.aborted||u(!1)}),()=>l.abort()},[r.id,t.length,e]);async function C(){u(!0),y("");try{m(await ce("series.review",{id:r.id,fetch:!0}))}catch(l){y(de(l,e))}finally{u(!1)}}let z=new Map((s?.parts??[]).map(l=>[l.id,l])),U=t.filter(l=>!l.isCover),F=U.length>0?U:t,B=l=>F.filter(f=>(z.get(f.id)?.[l].length??0)>0).length,S=l=>{let f=z.get(l);return f===void 0?"":[f.reviewedBy.length>0?`Reviewed-by: ${f.reviewedBy.join(", ")}`:"",f.ackedBy.length>0?`Acked-by: ${f.ackedBy.join(", ")}`:"",f.testedBy.length>0?`Tested-by: ${f.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,W.jsxs)(W.Fragment,{children:[t.length>1&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(Oe,{children:[(0,W.jsx)($,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,W.jsx)("small",{children:t.length})]}),(0,W.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,w+1)," / ",t.length,(0,W.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([l,f])=>{let R=t[w+Number(l)];return(0,W.jsx)("button",{disabled:!R,onClick:()=>i(R),children:f},l)})]}),(0,W.jsx)("div",{className:"kp-series-review",role:"status",children:s?(0,W.jsxs)(W.Fragment,{children:[(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",B("reviewedBy"),"/",F.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",B("ackedBy"),"/",F.length]}),(0,W.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",B("testedBy"),"/",F.length]}),s.missing>0&&(0,W.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{C()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${s.missing}\uFF09`,`Load missing (${s.missing})`)}),k&&(0,W.jsx)("span",{role:"alert",children:k})]}):h?(0,W.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):k?(0,W.jsx)("span",{role:"alert",children:k}):null}),t.map((l,f)=>(0,W.jsx)(wt,{open:n||t.length<=5||f===0||Math.abs(f-Math.max(w,1))<=1,children:(0,W.jsxs)("button",{disabled:l.id===r.id,onClick:()=>i(l),children:[(0,W.jsx)("code",{children:l.isCover?"00":String(l.patchIndex??"\u2013").padStart(2,"0")}),(0,W.jsx)("span",{children:l.baseSubject}),z.get(l.id)&&(0,W.jsxs)("span",{className:"kp-review-tags",title:S(l.id),children:[(z.get(l.id)?.reviewedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"reviewed",children:["R",z.get(l.id).reviewedBy.length]}),(z.get(l.id)?.ackedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"acked",children:["A",z.get(l.id).ackedBy.length]}),(z.get(l.id)?.testedBy.length??0)>0&&(0,W.jsxs)("span",{"data-kind":"tested",children:["T",z.get(l.id).testedBy.length]})]}),(0,W.jsx)($,{name:"right",size:12})]})},l.id)),t.length>5&&(0,W.jsx)(Vt,{expanded:n,onClick:()=>c(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),I.length>0&&(0,W.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,W.jsxs)(Oe,{children:[(0,W.jsx)($,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,W.jsxs)("small",{children:[I.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),I.map((l,f)=>(0,W.jsx)(wt,{open:o||f<5,children:(0,W.jsxs)("button",{onClick:()=>a(l.path),children:[(0,W.jsx)("span",{className:"kp-path",children:l.path}),(0,W.jsxs)("small",{className:"kp-plus",children:["+",l.additions]}),(0,W.jsxs)("small",{className:"kp-minus",children:["\u2212",l.deletions]}),(0,W.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,W.jsx)("i",{style:{width:100*l.additions/A+"%"}}),(0,W.jsx)("b",{style:{width:100*l.deletions/A+"%"}})]})]})},l.path)),I.length>5&&(0,W.jsx)(Vt,{expanded:o,onClick:()=>d(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var Ye=require("react");var Zt=class{diff(t,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let n=this.castInput(t,a),c=this.castInput(i,a),o=this.removeEmpty(this.tokenize(n,a)),d=this.removeEmpty(this.tokenize(c,a));return this.diffWithOptionsObj(o,d,a,e)}diffWithOptionsObj(t,i,a,e){var n;let c=C=>{if(C=this.postProcess(C,a),e){setTimeout(function(){e(C)},0);return}else return C},o=i.length,d=t.length,s=1,m=o+d;a.maxEditLength!=null&&(m=Math.min(m,a.maxEditLength));let h=(n=a.timeout)!==null&&n!==void 0?n:1/0,u=Date.now()+h,k=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(k[0],i,t,0,a);if(k[0].oldPos+1>=d&&y+1>=o)return c(this.buildValues(k[0].lastComponent,i,t));let w=-1/0,I=1/0,A=()=>{for(let C=Math.max(w,-s);C<=Math.min(I,s);C+=2){let z,U=k[C-1],F=k[C+1];U&&(k[C-1]=void 0);let B=!1;if(F){let l=F.oldPos-C;B=F&&0<=l&&l<o}let S=U&&U.oldPos+1<d;if(!B&&!S){k[C]=void 0;continue}if(!S||B&&U.oldPos<F.oldPos?z=this.addToPath(F,!0,!1,0,a):z=this.addToPath(U,!1,!0,1,a),y=this.extractCommon(z,i,t,C,a),z.oldPos+1>=d&&y+1>=o)return c(this.buildValues(z.lastComponent,i,t))||!0;k[C]=z,z.oldPos+1>=d&&(I=Math.min(I,C-1)),y+1>=o&&(w=Math.max(w,C+1))}s++};if(e)(function C(){setTimeout(function(){if(s>m||Date.now()>u)return e(void 0);A()||C()},0)})();else for(;s<=m&&Date.now()<=u;){let C=A();if(C)return C}}addToPath(t,i,a,e,n){let c=t.lastComponent;return c&&!n.oneChangePerToken&&c.added===i&&c.removed===a?{oldPos:t.oldPos+e,lastComponent:{count:c.count+1,added:i,removed:a,previousComponent:c.previousComponent}}:{oldPos:t.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:c}}}extractCommon(t,i,a,e,n){let c=i.length,o=a.length,d=t.oldPos,s=d-e,m=0;for(;s+1<c&&d+1<o&&this.equals(a[d+1],i[s+1],n);)s++,d++,m++,n.oneChangePerToken&&(t.lastComponent={count:1,previousComponent:t.lastComponent,added:!1,removed:!1});return m&&!n.oneChangePerToken&&(t.lastComponent={count:m,previousComponent:t.lastComponent,added:!1,removed:!1}),t.oldPos=d,s}equals(t,i,a){return a.comparator?a.comparator(t,i):t===i||!!a.ignoreCase&&t.toLowerCase()===i.toLowerCase()}removeEmpty(t){let i=[];for(let a=0;a<t.length;a++)t[a]&&i.push(t[a]);return i}castInput(t,i){return t}tokenize(t,i){return Array.from(t)}join(t){return t.join("")}postProcess(t,i){return t}get useLongestToken(){return!1}buildValues(t,i,a){let e=[],n;for(;t;)e.push(t),n=t.previousComponent,delete t.previousComponent,t=n;e.reverse();let c=e.length,o=0,d=0,s=0;for(;o<c;o++){let m=e[o];if(m.removed)m.value=this.join(a.slice(s,s+m.count)),s+=m.count;else{if(!m.added&&this.useLongestToken){let h=i.slice(d,d+m.count);h=h.map(function(u,k){let y=a[s+k];return y.length>u.length?y:u}),m.value=this.join(h)}else m.value=this.join(i.slice(d,d+m.count));d+=m.count,m.added||(s+=m.count)}}return e}};var vn=class extends Zt{constructor(){super(...arguments),this.tokenize=Br}equals(t,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!t.includes(`
`))&&(t=t.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(t.endsWith(`
`)&&(t=t.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(t,i,a)}},Gn=new vn;function yn(r,t,i){return Gn.diff(r,t,i)}function Br(r,t){t.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let n=a[e];e%2&&!t.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}var ee=require("react/jsx-runtime");async function Zn(r,t,i){let a=await ct({id:r,fetch:!0},t);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,n=m=>new Map(m.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),c=n(a.seriesParts||[]);(e>1||a.summary.isCover)&&c.size<e&&(await ce("thread.load",{id:r,fetchRemote:!0},t),a=await ct({id:r,fetch:!1},t),c=n(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[r]:Array.from({length:e},(m,h)=>c.get(h+1)?.id),d=o.flatMap((m,h)=>m?[]:[h+1]);if(d.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+d.join(", "));let s=new Map;for(let m of o){let h=m===r?a.mail:(await ct({id:m,fetch:!0},t)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+m);for(let u of h.patch.files){if(u.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+u.path);let k=[...u.headerLines,...u.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(w=>w.type+w.text)])];s.set(u.path,(s.get(u.path)||"")+k.join(`
`)+`
`)}}return s}function Or(r){let t=[];for(let i of r){let a=t[t.length-1];if(a&&(a.added||a.removed)&&(i.added||i.removed)){if(a.added&&i.added){a.value+=i.value;continue}if(a.removed&&i.removed){a.value+=i.value;continue}}t.push({...i})}return t}function Xn({compareFrom:r,mail:t,items:i,t:a,select:e,original:n}){let c=i.filter(x=>x.id!==t.id&&x.version!==t.patchVersion).sort((x,P)=>(P.version??0)-(x.version??0)),[o,d]=(0,Ye.useState)(r||c[0]?.id||""),[s,m]=(0,Ye.useState)(),[h,u]=(0,Ye.useState)(!1),[k,y]=(0,Ye.useState)(""),[w,I]=(0,Ye.useState)(""),[A,C]=(0,Ye.useState)("changes"),z=(0,Ye.useRef)();(0,Ye.useEffect)(()=>()=>z.current?.abort(),[]),(0,Ye.useEffect)(()=>{r&&c.some(x=>x.id===r)&&U()},[r]);async function U(){let x=new AbortController;z.current=x,u(!0),m(void 0),y("");try{let P=await Zn(o,x.signal,a),D=await Zn(t.id,x.signal,a);x.signal.aborted||(m([P,D]),I([...new Set([...P.keys(),...D.keys()])].find(Z=>P.get(Z)!==D.get(Z))||""))}catch(P){x.signal.aborted||y(de(P,a))}finally{x.signal.aborted||u(!1)}}let F=(0,Ye.useMemo)(()=>s&&w?yn(s[0].get(w)||"",s[1].get(w)||"",{timeout:350}):void 0,[s,w]),B=(0,Ye.useMemo)(()=>F?A==="changes"?Or(F):F:void 0,[F,A]),S=(0,Ye.useMemo)(()=>s?[...new Set([...s[0].keys(),...s[1].keys()])].filter(x=>s[0].get(x)!==s[1].get(x)):[],[s]),l=B?.reduce((x,P)=>x+(P.added?P.value.split(`
`).filter(Boolean).length:0),0)??0,f=B?.reduce((x,P)=>x+(P.removed?P.value.split(`
`).filter(Boolean).length:0),0)??0,R=Dt(t).filter(x=>x.kind==="changelog"),N=x=>s?s[0].has(x)?s[1].has(x)?"":a("\u5F53\u524D\u7248\u672C\u4E2D\u79FB\u9664","Removed in current"):a("\u5BF9\u6BD4\u7248\u672C\u4E2D\u65B0\u589E","Only in current"):"";return(0,ee.jsxs)("section",{className:"kp-document",children:[(0,ee.jsx)("div",{className:"kp-section-head",children:(0,ee.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),R.length>0?(0,ee.jsxs)("div",{className:"kp-rev-note",children:[(0,ee.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author's change notes")}),R.map((x,P)=>(0,ee.jsx)("pre",{children:x.text},P)),(0,ee.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,ee.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,ee.jsx)("div",{className:"kp-related",children:i.map(x=>(0,ee.jsxs)("button",{disabled:x.id===t.id,"aria-current":x.id===t.id,onClick:()=>e(x.id,x.subject),children:[(0,ee.jsxs)("code",{children:["v",x.version??"?"]}),(0,ee.jsx)("span",{children:x.subject}),x.id===t.id&&(0,ee.jsx)("small",{children:a("\u5F53\u524D","Current")})]},x.id))}),c.length?(0,ee.jsxs)("div",{className:"kp-rev-compare",children:[(0,ee.jsxs)("div",{className:"kp-tools",children:[(0,ee.jsx)("select",{"aria-label":a("\u5BF9\u6BD4\u57FA\u51C6\u7248\u672C","Base revision"),disabled:h,value:o,onChange:x=>{m(void 0),y(""),d(x.target.value)},children:c.map(x=>(0,ee.jsxs)("option",{value:x.id,children:["v",x.version," \u2192 v",t.patchVersion??"?"]},x.id))}),(0,ee.jsx)("button",{className:"kp-primary",disabled:h,onClick:U,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}),s&&w&&(0,ee.jsxs)("div",{className:"kp-rev-summary",children:[(0,ee.jsxs)("span",{children:[(0,ee.jsx)("b",{children:S.length})," ",a("\u4E2A\u6587\u4EF6\u6709\u53D8\u5316","changed files")]}),(0,ee.jsxs)("span",{className:"kp-plus",children:["+",l]}),(0,ee.jsxs)("span",{className:"kp-minus",children:["-",f]}),(0,ee.jsx)("span",{className:"kp-flex"}),(0,ee.jsxs)("span",{className:"kp-rev-segmented",role:"group","aria-label":a("\u5DEE\u5F02\u89C6\u56FE","Diff view"),children:[(0,ee.jsx)("button",{type:"button","aria-pressed":A==="changes",onClick:()=>C("changes"),children:a("\u4EC5\u53D8\u5316","Changes")}),(0,ee.jsx)("button",{type:"button","aria-pressed":A==="full",onClick:()=>C("full"),children:a("\u5B8C\u6574\u6587\u4EF6","Full file")})]})]})]}):(0,ee.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),k&&(0,ee.jsx)("p",{role:"alert",className:"kp-notice",children:k}),s&&(w?(0,ee.jsxs)(ee.Fragment,{children:[(0,ee.jsxs)("div",{className:"kp-rev-files",children:[(0,ee.jsxs)("span",{children:[a("\u53D8\u66F4\u6587\u4EF6","Changed files")," \xB7 ",S.length]}),S.map(x=>{let P=N(x);return(0,ee.jsxs)("button",{type:"button","aria-pressed":w===x,title:P?x+" \xB7 "+P:x,onClick:()=>I(x),children:[x,P&&(0,ee.jsx)("small",{children:P})]},x)})]}),B?(0,ee.jsx)("pre",{className:"kp-rev-code","data-view":A,children:B.map((x,P)=>{if(A==="full")return(0,ee.jsx)("span",{"data-side":x.added?"new":x.removed?"old":"both",children:x.value},P);if(!x.added&&!x.removed){let D=x.value.split(`
`);return(0,ee.jsx)("span",{className:"kp-rev-unchanged","data-side":"both",children:D.length<=5?x.value:(0,ee.jsxs)("details",{children:[(0,ee.jsx)("summary",{children:a(`\u5C55\u5F00 ${D.length-1} \u884C\u672A\u53D8\u5316\u5185\u5BB9`,`Show ${D.length-1} unchanged lines`)}),x.value]})},P)}return(0,ee.jsx)("span",{"data-side":x.added?"new":"old",children:x.value},P)})}):(0,ee.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,ee.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var tt=require("react");function xn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*cn(r,t,{language:i,budget:a,t:e},n){let c=xn(a),o=!1;for(let d=0;d<r.length&&!n.aborted;){let s=[],m=0;for(let w=d;w<r.length;w++){let I="[[P"+(s.length+1)+`]]
`+r[w];if(s.length&&(o||m+I.length+2>c))break;s.push(I),m+=I.length+2}let h="",u="";if(await Ft({mailId:t,action:"translate",scope:"selection",language:i,selectionText:s.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:w=>{h+=w},onError:w=>{u=w.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(u)throw Error(u);let k=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=k.map(w=>w[2].trim());if(k.length!==s.length||k.some((w,I)=>Number(w[1])!==I+1)||y.some(w=>!w)){if(s.length>1){o=!0;continue}let w=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!w)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[w]}yield{offset:d,values:y},d+=y.length}}var Pt=require("react");function Jn(r){return r.split(`
`).some(t=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(t))}function er(r,t){let i=[],a,e,n=[];function c(){let o=n;if(n=[],!o.length||!o.some(s=>/[\w]{3}/.test(s)&&(/^[+-]/.test(s)||/[();{}]|->/.test(s))))return;let d;for(let s of t)if(!(a&&a!==s.path&&a!==s.oldPath&&a!==s.newPath)){for(let m of s.hunks)if(!(e!==void 0&&m.newStart!==e))for(let h=0;h+o.length<=m.lines.length;h++){if(!o.every((y,w)=>{let I=m.lines[h+w];return y===I.type+I.text||!/^[+-]/.test(y)&&y===I.text}))continue;if(d)return;let u=m.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],k=u.type==="-"?u.oldNo:u.newNo;k!==void 0&&(d={path:s.path,line:k,side:u.type==="-"?"old":"new"})}}d&&i.push(d)}for(let o of r.split(`
`)){let d=/^> ?(.*)$/.exec(o)?.[1];if(d===void 0||d.startsWith(">")||!d.trim()){c();continue}let s=/^diff --git a\/.+ b\/(.+)$/.exec(d),m=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(d);s||m||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(d)?(c(),s&&(a=s[1],e=void 0),m&&(e=Number(m[1])),d.startsWith("+++ b/")&&(a=d.slice(6))):/^[ +\-\t]|[();{}]|->/.test(d)?n.push(d):c()}return c(),i}function tr(r,t){let i=(0,Pt.useMemo)(()=>{let c=[];for(let[o,d]of Dt(r).entries())if(d.kind==="quote")for(let s of d.text.split(`
`)){let m=s.match(/^(?:> ?)+/)?.[0]??"",h=m.split(">").length-1,u=c.at(-1),k="> "+s.slice(m.length);u?.index===o&&u.depth===h?u.lines.push(k):c.push({index:o,depth:h,lines:[k]})}return c.map(({index:o,depth:d,lines:s})=>({index:o,depth:d,text:s.join(`
`)})).filter(o=>Jn(o.text))},[r]),a=(0,Pt.useRef)(new Map),[e,n]=(0,Pt.useState)();return(0,Pt.useEffect)(()=>{if(!t||!i.length||e?.source===r)return;let c=new AbortController;async function o(){let d=[],s=new Set([r.id.toLowerCase()]),m=r,h=Math.max(...i.map(u=>u.depth));for(let u=1;u<=h;u++){let k=m.inReplyTo||m.references?.at(-1);if(!k||s.has(k.toLowerCase()))break;let y=k.toLowerCase();s.add(y);let w=a.current.get(y)??(await ct({id:k,fetch:!0},c.signal)).mail;if(c.signal.aborted)return;if(!w||w.id.toLowerCase()!==y)break;if(a.current.set(y,w),w.isPatch&&!w.patch.truncated)for(let I of i.filter(A=>A.depth===u))for(let A of er(I.text,w.patch.files))d.push({index:I.index,location:A,mail:w});m=w}c.signal.aborted||n({source:r,matches:d})}return o().catch(()=>{}),()=>c.abort()},[r,i,t,e]),e?.source===r?e.matches:$r}var $r=[];var ze=require("react/jsx-runtime");function Vr(r,t,i){t.replaceChildren(...Array.from(r.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let n=a.currentNode,c=n.data;if(!(!c.trim()||!/\p{L}/u.test(c)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(c)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<c.length;){let d=Math.min(o+i-24,c.length);if(d<c.length){let s=c.lastIndexOf(" ",d);s>o+i/3&&(d=s+1)}c.slice(o,d).trim()&&e.push({node:n,original:c,start:o,end:d}),o=d}}return{passages:e,cursor:0}}function nr({mail:r,language:t,budget:i,visible:a,images:e,t:n,inspect:c},o){let d=(0,tt.useRef)(null),s=(0,tt.useRef)(null),m=(0,tt.useRef)(),[h,u]=(0,tt.useState)(0),[k,y]=(0,tt.useState)(""),[w,I]=(0,tt.useState)(0),A=xn(i);(0,tt.useLayoutEffect)(()=>{m.current=void 0,u(0),y("")},[r,t,e,A]),(0,tt.useLayoutEffect)(()=>{if(o&&!m.current&&d.current&&s.current&&(m.current=Vr(d.current,s.current,A),u(m.current.passages.length)),!m.current)return;let B=(o?d:s).current?.querySelectorAll("details"),S=(o?s:d).current?.querySelectorAll("details");B?.forEach((l,f)=>{S?.[f]&&(S[f].open=l.open)})},[r,e,t,A,o]),(0,tt.useEffect)(()=>{if(!o||!a||!m.current)return;let B=m.current,S=new AbortController;async function l(){let f=B.passages.slice(B.cursor).map(R=>R.original.slice(R.start,R.end));for await(let{values:R}of cn(f,r.id,{language:t,budget:i,t:n},S.signal)){if(S.signal.aborted)return;let N=new Set;R.forEach((x,P)=>{let D=B.passages[B.cursor+P],Z=D.original.slice(D.start,D.end);D.translation=Z.replace(/^(\s*)[\s\S]*?(\s*)$/,(te,g,H)=>g+x+H),N.add(D.node)});for(let x of N){let P=B.passages.filter(g=>g.node===x),D=0,Z="",te=P[0].original;for(let g of P)Z+=te.slice(D,g.start)+(g.translation??te.slice(g.start,g.end)),D=g.end;x.data=Z+te.slice(D)}B.cursor+=R.length,u(B.passages.length-B.cursor)}}return l().catch(f=>{S.signal.aborted||y(de(f,n))}),()=>S.abort()},[o,a,r,e,t,i,w,n]);let C=tr(r,a);(0,tt.useLayoutEffect)(()=>{if(!(!o||!s.current||!d.current))for(let B of s.current.querySelectorAll(".kp-review-slot")){let S=d.current.querySelector(`[data-slot="${B.dataset.slot}"]`);S&&B.replaceChildren(...Array.from(S.childNodes,l=>l.cloneNode(!0)))}},[C,o,r,e,t,A]);function z(B){let S=B.target.closest("button[data-review-index]"),l=S&&C[Number(S.dataset.reviewIndex)];S&&l&&c({mail:l.mail,location:l.location,origin:S})}let U=o&&!k&&h>0;return{content:(0,ze.jsxs)(ze.Fragment,{children:[o&&k&&(0,ze.jsxs)("div",{className:"kp-notice",role:"alert",children:[k,(0,ze.jsx)("button",{onClick:()=>{y(""),I(B=>B+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,ze.jsx)("div",{ref:d,hidden:o,onClick:z,children:(0,ze.jsx)(Qn,{mail:r,images:e,t:n,matches:C})}),(0,ze.jsx)("div",{ref:s,hidden:!o,onClick:z})]}),running:U,readText:()=>(o?s:d).current?.innerText||""}}function rr(r){let{content:t,running:i}=nr(r,r.translated);return(0,ze.jsxs)(ze.Fragment,{children:[i&&(0,ze.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),t]})}function ar(r){let{mail:t,t:i,notify:a}=r,[e,n]=(0,tt.useState)(!1),{content:c,running:o,readText:d}=nr(r,e);return(0,ze.jsxs)("article",{className:"kp-letter-card",children:[(0,ze.jsxs)("header",{className:"kp-section-head",children:[(0,ze.jsx)("h3",{children:t.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):t.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,ze.jsx)("span",{className:"kp-flex"}),o&&(0,ze.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ze.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,ze.jsx)($,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,ze.jsx)(ke,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await xt(d())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),c]})}var $e=require("react");var se=require("react/jsx-runtime");function _r({id:r,...t}){let{t:i}=t,[a,e]=(0,$e.useState)(),[n,c]=(0,$e.useState)(""),[o,d]=(0,$e.useState)(0);return(0,$e.useEffect)(()=>{let s=new AbortController;return c(""),ct({id:r,fetch:!0},s.signal).then(m=>{s.signal.aborted||(e(m),c(m.error||""))}).catch(m=>{s.signal.aborted||c(de(m,i))}),()=>s.abort()},[r,o]),a?.mail?(0,se.jsx)(rr,{mail:a.mail,images:!1,...t}):n?(0,se.jsxs)("p",{role:"alert",children:[n,(0,se.jsx)("button",{onClick:()=>d(s=>s+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,se.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function ir({thread:r,id:t,locale:i,language:a,budget:e,visible:n,inspect:c,t:o,busy:d,error:s,load:m,open:h}){let[u,k]=(0,$e.useState)(!1),[y,w]=(0,$e.useState)(()=>new Map),[I,A]=(0,$e.useState)(""),[C,z]=(0,$e.useState)(new Set),[U,F]=(0,$e.useState)(),B=(0,$e.useRef)(new Map),S=(0,$e.useMemo)(()=>{let f=r?.flat??[],R=new Map(f.map(P=>[P.id,P])),N=new Map,x=new Set;return f.map(P=>{let D=P.parentId?R.get(P.parentId):void 0;D&&(C.has(D.id)||x.has(D.id))&&x.add(P.id);let Z=D?(N.get(D.id)??0)+1:0;return N.set(P.id,Z),{node:P,parent:D,level:Z,visible:!x.has(P.id)}})},[r,C]),l=(0,$e.useMemo)(()=>{let f=S.filter(({node:R,visible:N})=>N&&R.id!==U).map(({node:R})=>R.excerpt||R.summary.baseSubject).filter(R=>R&&!y.has(R));return[...new Set(f)]},[S,U,y]);return(0,$e.useEffect)(()=>{if(!n||!u||I||!l.length)return;let f=new AbortController;async function R(){for await(let{values:N}of cn(l,t,{language:a,budget:e,t:o},f.signal)){if(f.signal.aborted)return;w(x=>{let P=new Map(x);return N.forEach((D,Z)=>P.set(l[Z],D)),P});return}}return R().catch(N=>{f.signal.aborted||A(de(N,o))}),()=>f.abort()},[n,u,l,t,a,e,o,I]),(0,se.jsxs)("section",{className:"kp-discussion",children:[(0,se.jsxs)("header",{className:"kp-section-head",children:[(0,se.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,se.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,se.jsx)("span",{className:"kp-flex"}),u&&l.length>0&&!I&&(0,se.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,se.jsxs)("button",{className:"kp-btn","aria-pressed":u,disabled:!S.length,onClick:()=>{A(""),k(!u)},children:[(0,se.jsx)($,{name:"translate",size:14}),u?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,se.jsxs)("button",{className:"kp-btn",onClick:m,disabled:d,children:[(0,se.jsx)($,{name:"download",size:13}),d?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),u&&I&&(0,se.jsxs)("p",{className:"kp-notice",role:"alert",children:[I," ",(0,se.jsx)("button",{onClick:()=>A(""),children:o("\u91CD\u8BD5","Retry")})]}),s&&(0,se.jsx)("p",{className:"kp-notice",role:"alert",children:s}),!S.length&&(0,se.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),S.map(({node:f,parent:R,level:N,visible:x})=>{let P=f.excerpt||f.summary.baseSubject,D=U===f.id,Z=R&&(R.summary.fromName||R.summary.fromEmail),te=f.summary.fromName||f.summary.fromEmail;return(0,se.jsx)(wt,{open:x,children:(0,se.jsxs)("article",{ref:g=>{g?B.current.set(f.id,g):B.current.delete(f.id)},tabIndex:-1,className:"kp-thread-card","data-current":f.id===t,style:{marginInlineStart:Math.min(N,4)*10},children:[(0,se.jsxs)("header",{children:[(0,se.jsx)("strong",{children:te}),(0,se.jsx)("time",{children:Mt(f.summary.date,i)}),(0,se.jsx)("span",{className:"kp-flex"}),f.children.length>0&&(0,se.jsx)(ke,{icon:"right",expanded:!C.has(f.id),count:f.children.length,label:C.has(f.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>z(g=>{let H=new Set(g);return H.has(f.id)?H.delete(f.id):H.add(f.id),H})}),(0,se.jsx)(ke,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(f.id)})]}),(0,se.jsxs)("div",{className:"kp-reply-actions",children:[R&&(0,se.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+Z,onClick:()=>{let g=B.current.get(R.id);g?.focus({preventScroll:!0}),g?.scrollIntoView({block:"nearest"})},children:[(0,se.jsx)($,{name:"reply",size:12}),(0,se.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),Z]})]}),(0,se.jsx)(Vt,{expanded:D,onClick:()=>F(D?void 0:f.id),children:D?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!D&&P&&(0,se.jsx)("button",{className:"kp-reply-preview",onClick:g=>{g.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),F(f.id)},children:u&&y.get(P)||P}),(0,se.jsx)(wt,{open:D,children:(0,se.jsx)(_r,{inspect:c,id:f.id,t:o,language:a,budget:e,translated:u,visible:n&&x&&D})})]})},f.id)})]})}var gt=require("react");var ft=require("react");var ut=require("react/jsx-runtime");function or({choices:r,current:t,busy:i,t:a,send:e}){let[n,c]=(0,ft.useState)(""),[o,d]=(0,ft.useState)(!1),[s,m]=(0,ft.useState)(-1),h=JSON.stringify([t.scope,t.filePath]),[u,k]=(0,ft.useState)(),y=u?.context===h?u.task:t,w=(0,ft.useRef)(null),I=(0,ft.useRef)(null),A=(0,ft.useId)(),C=n.toLowerCase().trim(),z=r.filter(l=>l.label.toLowerCase().includes(C)).sort((l,f)=>+(f.scope===t.scope)-+(l.scope===t.scope)),U=o&&z.length>0,F=U&&s>=0&&s<z.length?s:-1;function B(l){k({task:l,context:h}),c(l.label),m(-1),w.current?.focus(),d(!1)}function S(){d(!1),m(-1)}return(0,ft.useLayoutEffect)(()=>{if(F<0||!I.current)return;let l=I.current.children[F];l.offsetTop<I.current.scrollTop?I.current.scrollTop=l.offsetTop:l.offsetTop+l.offsetHeight>I.current.scrollTop+I.current.clientHeight&&(I.current.scrollTop=l.offsetTop+l.offsetHeight-I.current.clientHeight)},[F]),(0,ut.jsxs)(ut.Fragment,{children:[(0,ut.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ut.jsx)("strong",{children:y.filePath||y.source})]}),(0,ut.jsxs)("form",{className:"kp-question",onBlur:l=>{l.currentTarget.contains(l.relatedTarget)||S()},onSubmit:l=>{l.preventDefault();let f=n.trim();!f||i||(S(),e(y,f),c(""),k(void 0))},children:[U&&(0,ut.jsx)("div",{id:A,ref:I,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:z.map((l,f)=>(0,ut.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:A+"-"+f,"aria-selected":F===f,onMouseDown:R=>R.preventDefault(),onClick:()=>B(l),children:l.label},l.scope+l.label))}),(0,ut.jsx)("input",{ref:w,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":U,"aria-controls":U?A:void 0,"aria-activedescendant":F>=0?A+"-"+F:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>d(!0),onClick:()=>d(!0),onChange:l=>{c(l.target.value),l.target.value.trim()||k(void 0),d(!0),m(-1)},onKeyDown:l=>{if(l.nativeEvent.isComposing){l.key==="Enter"&&l.preventDefault();return}l.key==="Escape"&&o?(l.preventDefault(),l.stopPropagation(),S()):(l.key==="ArrowDown"||l.key==="ArrowUp")&&z.length?(l.preventDefault(),d(!0),m(F<0?l.key==="ArrowDown"?0:z.length-1:(F+(l.key==="ArrowDown"?1:-1)+z.length)%z.length)):l.key==="Enter"&&F>=0&&(l.preventDefault(),B(z[F]))}}),(0,ut.jsx)(ke,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!n.trim()})]})]})}var le=require("react/jsx-runtime");function sr({id:r,initial:t,timeline:i,choices:a,current:e,evidence:n,viewSource:c,language:o,t:d,close:s,notify:m}){let[h,u]=(0,gt.useState)(!1),[k,y]=(0,gt.useState)([]),w=(0,gt.useRef)(),I=(0,gt.useRef)(null),A=(0,gt.useRef)(!0),C=k.at(-1),z=C?.answer.length??0,U=k.length>0,F=C?.status==="busy";function B(){w.current?.abort(),y(l=>l.map((f,R)=>R===l.length-1&&f.status==="busy"?{...f,status:"stopped"}:f))}function S(l,f,R){w.current?.abort();let N=new AbortController;w.current=N;let P=k.filter(g=>g.status==="done"&&g.task.scope===l.scope&&g.task.filePath===l.filePath).slice(-2).map(g=>JSON.stringify([g.question||g.task.label,g.answer.slice(0,410)])).join(`
`),D=R?{...R.request,force:!0}:{mailId:r,action:f?"custom":l.action,scope:l.scope,filePath:l.filePath,language:o,question:[f,l.citationHint,P&&f?"Earlier exchanges, context only: "+P:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},Z={task:l,request:D,sources:R?.sources??(l.scope==="thread"||l.scope==="series"?n:n.filter(g=>g.id===r)),question:f??R?.question,answer:"",model:"",cached:!1,status:"busy"};A.current=!0,y(g=>[...R?g.slice(0,-1):g,Z]);function te(g){N.signal.aborted||y(H=>H.map((me,ae)=>ae===H.length-1?g(me):me))}Ft(D,{onMeta:g=>{g&&typeof g=="object"&&te(H=>({...H,model:"model"in g?String(g.model):"",cached:"cached"in g&&g.cached===!0}))},onDelta:g=>te(H=>({...H,answer:H.answer+g})),onDone:()=>te(g=>({...g,status:"done"})),onError:g=>te(H=>({...H,status:"failed",error:fn(g.code,g.message||d("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),d)}))},N.signal).catch(g=>te(H=>({...H,status:"failed",error:de(g,d)})))}return(0,gt.useEffect)(()=>(S(t),()=>w.current?.abort()),[]),(0,gt.useEffect)(()=>{if(!U)return;let l=I.current?.closest(".kp-companion");if(!l)return;let f=()=>{A.current=l.scrollHeight-l.scrollTop-l.clientHeight<80};return l.addEventListener("scroll",f,{passive:!0}),()=>l.removeEventListener("scroll",f)},[U]),(0,gt.useEffect)(()=>{(k.length>1||C?.status==="busy")&&A.current&&I.current?.scrollIntoView({block:"nearest"})},[k.length,z,C?.status]),(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("header",{className:"kp-section-head",children:[(0,le.jsxs)("h3",{children:[(0,le.jsx)($,{name:t.action==="translate"?"translate":"idea"}),t.action==="translate"?d("\u90AE\u4EF6\u8BD1\u6587","Translation"):d("AI \u89E3\u8BFB","AI reader")]}),(0,le.jsx)("span",{className:"kp-flex"}),s&&(0,le.jsx)(ke,{icon:"close",label:d("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:s})]}),(0,le.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":d("AI \u5DE5\u5177","AI tools"),children:[(0,le.jsxs)("button",{"aria-pressed":!h,onClick:()=>u(!1),children:[(0,le.jsx)($,{name:"post",size:13})," ",d("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,le.jsxs)("button",{"aria-pressed":h,onClick:()=>u(!0),children:[(0,le.jsx)($,{name:"versions",size:13})," ",d("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,le.jsx)("div",{hidden:!h,children:i}),(0,le.jsxs)("div",{hidden:h,children:[k.map((l,f)=>{let R=(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("p",{className:"kp-answer-source",children:[l.task.source," ",l.cached&&d(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),l.answer&&(0,le.jsx)("div",{onClick:x=>{let P=x.target.closest("a");if(!P)return;let D=new URL(P.href);if(D.hostname!=="lore.kernel.org")return;let Z="";try{Z=decodeURIComponent(D.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let te=l.sources.find(g=>g.id.toLowerCase()===Z.toLowerCase());if(te){x.preventDefault();let g=D.hash.match(/^#(P|L)(\d+)$/);c(te.id,g?.[1]==="L"?l.task.filePath:void 0,g?Number(g[2]):void 0)}},children:(0,le.jsx)(ln,{text:l.answer})}),l.status==="busy"&&(0,le.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,le.jsx)("span",{className:"kp-spinner"}),l.answer?d("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):d("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,le.jsx)(ke,{icon:"stop",label:d("\u505C\u6B62","Stop"),onClick:B})]}),(l.status==="failed"||l.status==="stopped")&&(0,le.jsxs)("p",{className:"kp-notice",role:"status",children:[l.error||d("\u5DF2\u505C\u6B62","Stopped")," ",f===k.length-1&&(0,le.jsx)(ke,{icon:"refresh",label:d("\u91CD\u8BD5","Retry"),onClick:()=>S(l.task,void 0,l)})]}),l.status==="done"&&(0,le.jsxs)("div",{className:"kp-answer-meta",children:[(0,le.jsx)("button",{className:"kp-text",onClick:()=>c(r,l.task.filePath,void 0,l.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:l.task.filePath?d("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):d("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,le.jsx)("small",{children:l.model}),(0,le.jsx)(ke,{icon:"copy",label:d("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>m(await xt(l.answer)?d("\u5DF2\u590D\u5236","Copied"):d("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),N=l.question||l.task.label;return f===k.length-1?(0,le.jsxs)("article",{ref:I,children:[(0,le.jsx)("h4",{children:N}),R]},f):(0,le.jsxs)("details",{className:"kp-prior",children:[(0,le.jsx)(Oe,{children:N}),R]},f)}),a&&(0,le.jsx)(or,{choices:a,current:e,busy:!!F,t:d,send:S})]})]})}var ye=require("react");var q=require("react/jsx-runtime");function Kr(r){let t=[],i=[],a=[];function e(){for(let n=0;n<Math.max(i.length,a.length);n++)t.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of r)n.type==="-"?(a.length&&e(),i.push(n)):n.type==="+"?a.push(n):(e(),t.push({left:n,right:n}));return e(),t}function dn(r,t=1e3){let i=Math.max(140,Math.min(360,t-220));return Math.min(i,Math.max(140,r))}function Ur(r){let t=0;for(let i of r)t+=i==="	"?4:1;return t}function Qr({lines:r,wrap:t,split:i,tableWidth:a,onSplit:e,onEnsureWrap:n,t:c,onCopyLine:o}){let d=(0,ye.useMemo)(()=>Kr(r),[r]),s=(0,ye.useRef)(),m=t?void 0:{width:`calc(${a}ch)`,minWidth:"100%"};return(0,q.jsxs)("div",{className:"kp-split-wrap","data-wrap":t,children:[(0,q.jsxs)("table",{className:"kp-paired-table","data-wrap":t,style:m,children:[(0,q.jsxs)("colgroup",{children:[(0,q.jsx)("col",{style:t?{width:`${i}%`}:{width:"50%"}}),(0,q.jsx)("col",{style:t?{width:`${100-i}%`}:{width:"50%"}})]}),(0,q.jsx)("thead",{children:(0,q.jsxs)("tr",{children:[(0,q.jsx)("th",{scope:"col",children:c("\u4FEE\u6539\u524D","Before")}),(0,q.jsx)("th",{scope:"col",children:c("\u4FEE\u6539\u540E","After")})]})}),(0,q.jsx)("tbody",{children:d.map(({left:h,right:u},k)=>(0,q.jsx)("tr",{"data-old-line":h?.oldNo,"data-new-line":u?.newNo,children:[h,u].map((y,w)=>(0,q.jsx)("td",{"data-change":y?.type,children:(0,q.jsxs)("div",{className:"kp-paired-line",children:[y?(0,q.jsx)("button",{type:"button",className:"kp-line-number",title:c("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>o(y),children:w===0?y.oldNo:y.newNo}):(0,q.jsx)("span",{}),(0,q.jsxs)("code",{children:[y?.type==="-"?"\u2212 ":y?.type==="+"?"+ ":"",y?.text]})]})},w))},k))})]}),(0,q.jsx)("div",{className:"kp-split-handle",role:"separator",tabIndex:0,"aria-orientation":"vertical","aria-label":c("\u8C03\u6574\u5DE6\u53F3\u5206\u680F\u5BBD\u5EA6","Resize diff columns"),title:c("\u62D6\u52A8\u8C03\u6574\u5DE6\u53F3\u5BBD\u5EA6\uFF08\u81EA\u52A8\u5F00\u542F\u6362\u884C\uFF09","Drag to resize columns (enables wrapping)"),"aria-valuemin":20,"aria-valuemax":80,"aria-valuenow":Math.round(i),style:{left:`${t?i:50}%`},onPointerDown:h=>{if(!h.isPrimary||h.button!==0)return;h.preventDefault(),t||n(),h.currentTarget.setPointerCapture(h.pointerId);let u=h.currentTarget.parentElement?.getBoundingClientRect();u&&(s.current={id:h.pointerId,rect:u})},onPointerMove:h=>{let u=s.current;if(!u||u.id!==h.pointerId)return;let k=(h.clientX-u.rect.left)/u.rect.width*100;e(Math.min(80,Math.max(20,k)))},onPointerUp:h=>{s.current?.id===h.pointerId&&(s.current=void 0)},onDoubleClick:()=>e(50),onKeyDown:h=>{let u=h.shiftKey?8:2,k;if(h.key==="Home")k=20;else if(h.key==="End")k=80;else if(h.key==="ArrowLeft")k=i-u;else if(h.key==="ArrowRight")k=i+u;else return;h.preventDefault(),t||n(),e(Math.min(80,Math.max(20,k)))}})]})}function wn({mail:r,path:t,selectPath:i,lineJump:a,mode:e,setMode:n,notify:c,t:o}){let d=r.patch.files,s=e==="split"?o("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):o("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[m,h]=(0,ye.useState)(d.length>1&&!a),[u,k]=(0,ye.useState)(()=>Qe("diff-wrap",!1)),[y,w]=(0,ye.useState)(()=>{let M=Number(Qe("diff-split",50));return Number.isFinite(M)?Math.min(80,Math.max(20,M)):50}),I=(0,ye.useRef)(Qe("diff-scroll/"+r.id,{})),A=(0,ye.useRef)(null),C=(0,ye.useRef)(null),[z,U]=(0,ye.useState)(()=>{let M=Number(Qe("diff-tree-width",220));return dn(Number.isFinite(M)?M:220)}),[F,B]=(0,ye.useState)(!1),S=(0,ye.useRef)(),l=(0,ye.useMemo)(()=>{let M=new Map;for(let Q of d){let ne=Q.path.lastIndexOf("/"),X=ne<0?"./":Q.path.slice(0,ne+1),Pe=M.get(X);Pe?Pe.push(Q):M.set(X,[Q])}return[...M]},[d]),f=d.find(M=>M.path===t)||d[0],R=(0,ye.useMemo)(()=>{if(!f)return 50;let M=16;for(let Q of f.hunks)for(let ne of Q.lines)M=Math.max(M,Ur((ne.type===" "?"+":ne.type)+" "+ne.text));return(M+9)*2},[f]),[N,x]=(0,ye.useState)(700),[P,D]=(0,ye.useState)(0),Z=(0,ye.useRef)(null),te=(0,ye.useRef)(!1);(0,ye.useLayoutEffect)(()=>{Z.current&&f&&(Z.current.scrollLeft=0,Z.current.scrollTop=I.current[f.path]||0)},[f?.path]);function g(M){if(!f||M<0||M>=f.hunks.length)return;let Q=f.hunks.slice(0,M+1).reduce((ne,X)=>ne+X.lines.length,0);x(ne=>Math.max(ne,Q)),te.current=!0,D(M)}(0,ye.useEffect)(()=>{if(te.current){te.current=!1;let M=Z.current?.querySelector('[data-hunk="'+P+'"]');M&&(M.open=!0,M.scrollIntoView({block:"start"}))}},[P,N]),(0,ye.useEffect)(()=>{x(700),D(0)},[f?.path]);let H=M=>{let Q=Math.min(80,Math.max(20,M));w(Q),je("diff-split",Q)},me=M=>{let Q=dn(Math.round(M),A.current?.clientWidth??1e3);U(Q),je("diff-tree-width",Q)};if((0,ye.useEffect)(()=>{if(!a||f?.path!==a.path)return;let M=f.hunks.findIndex(ne=>ne.lines.some(X=>(a.side==="old"?X.oldNo:X.newNo)===a.line));if(M<0)return;g(M),A.current&&A.current.clientWidth<=620&&h(!1);let Q=requestAnimationFrame(()=>{let ne=a.side||"new",X=Z.current?.querySelector(`[data-${ne}-line="${a.line}"]`);if(X){let Pe=X.closest("details");Pe&&(Pe.open=!0),X.tabIndex=-1,X.focus({preventScroll:!0}),(X.querySelector(`td:nth-child(${ne==="old"?1:2}) .kp-paired-line > span`)||X).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(Q)},[a,f?.path,e]),!f)return(0,q.jsx)("p",{children:o("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let ae=async M=>{M&&c(await xt(M)?o("\u5DF2\u590D\u5236\u5F15\u7528","Reference copied"):o("\u590D\u5236\u5931\u8D25","Copy failed"))},Ge=M=>{let Q=M?.newNo??M?.oldNo;Q!==void 0&&ae(`${f.path}:${Q}`)},we=N,Re=f.hunks.reduce((M,Q)=>M+Q.lines.length,0);return(0,q.jsxs)("section",{className:"kp-changes",children:[(0,q.jsxs)("div",{className:"kp-change-toolbar",children:[(0,q.jsxs)("button",{ref:C,"aria-expanded":m,onClick:()=>h(!m),title:o("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,q.jsx)($,{name:"files"}),o("\u6587\u4EF6","Files")," ",(0,q.jsx)("small",{children:d.length})]}),f.hunks.length>1&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)("button",{disabled:!P,onClick:()=>g(P-1),"aria-label":o("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,q.jsxs)("small",{children:[P+1,"/",f.hunks.length]}),(0,q.jsx)("button",{disabled:P===f.hunks.length-1,onClick:()=>g(P+1),"aria-label":o("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,q.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,q.jsxs)("button",{className:"kp-wrap-control","aria-label":o("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:o("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":u,onClick:()=>{je("diff-wrap",!u),k(!u)},children:[(0,q.jsx)($,{name:"wrap",size:14}),o("\u6362\u884C","Wrap")]}),(0,q.jsx)("button",{"aria-label":s,title:s,onClick:()=>n(e==="split"?"unified":"split"),children:(0,q.jsx)($,{name:e==="split"?"split":"unified"})}),(0,q.jsx)("button",{title:o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),"aria-label":o("\u590D\u5236\u6587\u4EF6\u8DEF\u5F84","Copy file path"),onClick:()=>{ae(f.path)},children:(0,q.jsx)($,{name:"copy"})}),(0,q.jsx)("button",{title:o("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":o("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Jt(an(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,q.jsx)($,{name:"download"})})]}),(0,q.jsxs)("div",{className:"kp-diff-workspace",ref:A,"data-tree-dragging":F||void 0,style:{"--kp-file-tree-width":z+"px"},children:[(0,q.jsx)("nav",{hidden:!m,ref:M=>{M&&(M.inert=!m)},className:"kp-file-tree","aria-label":o("\u6587\u4EF6\u76EE\u5F55","File directory"),children:l.map(([M,Q])=>(0,q.jsxs)("details",{open:!0,children:[(0,q.jsx)(Oe,{title:M,children:M}),Q.map(ne=>(0,q.jsxs)("button",{"aria-current":ne.path===f.path,title:ne.path,onClick:()=>{i(ne.path),A.current&&A.current.clientWidth<=620&&(h(!1),C.current?.focus({preventScroll:!0}))},children:[(0,q.jsx)($,{name:"files",size:12}),ne.path.split("/").pop()]},ne.path))]},M))}),(0,q.jsx)("div",{className:"kp-tree-divider",hidden:!m,role:"separator",tabIndex:m?0:-1,"aria-orientation":"vertical","aria-label":o("\u8C03\u6574\u6587\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize file list"),"aria-valuemin":140,"aria-valuemax":360,"aria-valuenow":z,onPointerDown:M=>{!M.isPrimary||M.button!==0||(M.preventDefault(),M.currentTarget.setPointerCapture(M.pointerId),S.current={id:M.pointerId,startX:M.clientX,startWidth:z,workspaceWidth:A.current?.clientWidth??1e3},B(!0))},onPointerMove:M=>{let Q=S.current;!Q||Q.id!==M.pointerId||me(dn(Q.startWidth+M.clientX-Q.startX,Q.workspaceWidth))},onPointerUp:M=>{S.current?.id===M.pointerId&&(S.current=void 0,B(!1))},onLostPointerCapture:()=>{S.current=void 0,B(!1)},onDoubleClick:()=>me(220),onKeyDown:M=>{let Q=M.shiftKey?32:12,ne=Math.max(140,Math.min(360,(A.current?.clientWidth??1e3)-220)),X;if(M.key==="Home")X=140;else if(M.key==="End")X=ne;else if(M.key==="ArrowLeft")X=z-Q;else if(M.key==="ArrowRight")X=z+Q;else return;M.preventDefault(),me(dn(X,A.current?.clientWidth??1e3))}}),(0,q.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!u,role:"region","aria-label":o("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:Z,onScroll:M=>{!M.currentTarget.clientHeight||I.current[f.path]===M.currentTarget.scrollTop||(I.current[f.path]=M.currentTarget.scrollTop,je("diff-scroll/"+r.id,I.current))},children:[(0,q.jsxs)("div",{className:"kp-file-meta",children:[(0,q.jsx)("small",{children:{added:o("\u65B0\u589E","Added"),removed:o("\u5220\u9664","Deleted"),modified:o("\u4FEE\u6539","Modified"),renamed:o("\u91CD\u547D\u540D","Renamed"),copied:o("\u590D\u5236","Copied"),binary:o("\u4E8C\u8FDB\u5236","Binary")}[f.status]}),(0,q.jsxs)("code",{children:[f.oldPath!==f.newPath&&f.status==="renamed"?f.oldPath+" \u2192 ":"",f.path]}),(0,q.jsxs)("span",{className:"kp-plus",children:["+",f.additions]}),(0,q.jsxs)("span",{className:"kp-minus",children:["\u2212",f.deletions]})]}),!f.hunks.length&&(0,q.jsx)("p",{children:f.isBinary?o("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):o("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),f.hunks.map((M,Q)=>{if(we<=0)return null;let ne=M.lines.slice(0,we);return we-=ne.length,(0,q.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":Q,children:[(0,q.jsxs)(Oe,{children:["@@ \u2212",M.oldStart,",",M.oldLines," +",M.newStart,",",M.newLines," @@ ",M.header]}),(0,q.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,q.jsx)(Qr,{lines:ne,wrap:u,split:y,tableWidth:R,onSplit:H,onEnsureWrap:()=>{k(!0),je("diff-wrap",!0)},t:o,onCopyLine:Ge}):(0,q.jsx)("table",{children:(0,q.jsx)("tbody",{children:ne.map((X,Pe)=>(0,q.jsxs)("tr",{"data-old-line":X.oldNo,"data-new-line":X.newNo,children:[(0,q.jsx)("th",{children:X.oldNo!==void 0&&(0,q.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${X.oldNo}`)},children:X.oldNo})}),(0,q.jsx)("th",{children:X.newNo!==void 0&&(0,q.jsx)("button",{type:"button",className:"kp-line-number",title:o("\u590D\u5236\u884C\u5F15\u7528","Copy line reference"),onClick:()=>{ae(`${f.path}:${X.newNo}`)},children:X.newNo})}),(0,q.jsxs)("td",{"data-change":X.type,children:[X.type," ",X.text]})]},Pe))})})})]},f.path+"/"+Q)}),N<Re&&(0,q.jsx)("button",{className:"kp-btn",onClick:()=>x(M=>M+700),children:o("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,q.jsx)("p",{className:"kp-notice",children:o("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var L=require("react/jsx-runtime");function Yr({id:r,filename:t,t:i,notify:a}){let[e,n]=(0,pe.useState)(),[c,o]=(0,pe.useState)("");(0,pe.useEffect)(()=>{let s=new AbortController;return ce("raw.get",{id:r},s.signal).then(m=>{s.signal.aborted||n(m)}).catch(m=>{s.signal.aborted||o(de(m,i))}),()=>s.abort()},[r]);async function d(s){a(await xt(s)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,L.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,L.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>d(r),children:[(0,L.jsx)($,{name:"hash",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>d("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,L.jsx)($,{name:"link",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,L.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&d(e.raw),children:[(0,L.jsx)($,{name:"copy",size:14}),(0,L.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,L.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Jt(t,e.raw,"message/rfc822"),children:[(0,L.jsx)($,{name:"download",size:14}),(0,L.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,L.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,L.jsx)("p",{children:c||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Gr({label:r}){return(0,L.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,L.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,L.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,L.jsx)("span",{className:"kp-sr-only",children:r})]})}function lr({compareFrom:r,openLetter:t,id:i,row:a,box:e,t:n,locale:c,select:o,selectPart:d,notify:s,active:m,onReady:h,aiOpen:u,closeAi:k,overlay:y,divider:w,parent:I,back:A}){let[C,z]=(0,pe.useState)(),[U,F]=(0,pe.useState)(""),[B,S]=(0,pe.useState)(0),[l]=(0,pe.useState)(()=>Qe("position/"+i,{})),[f,R]=(0,pe.useState)(r?"versions":t?"letter":["raw","letter","thread","files","versions"].includes(l.tab||"")?l.tab:"letter"),[N,x]=(0,pe.useState)(l.file),[P,D]=(0,pe.useState)(!1),Z=(0,pe.useId)(),te=(0,pe.useRef)(l.positions||{}),g=f==="files"?f+"/"+(N||""):f,H=e.diffMode,me=T=>{e.setDiffMode(T),sn({diffMode:T})},[ae,Ge]=(0,pe.useState)(f==="thread"),[we,Re]=(0,pe.useState)(f==="files"),[M,Q]=(0,pe.useState)(f==="letter"),[ne,X]=(0,pe.useState)(!1),[Pe,it]=(0,pe.useState)(""),[kt,bt]=(0,pe.useState)(!1);(0,pe.useEffect)(()=>{u&&C?.mail&&bt(!0)},[u,C?.mail]),(0,pe.useEffect)(()=>{m&&h(C?.mail?i:void 0)},[m,h,i,C?.mail]);let Ie=(0,pe.useRef)(),qe=(0,pe.useRef)(null);(0,pe.useEffect)(()=>{let T=new AbortController;return F(""),ct({id:i,fetch:!0},T.signal).then(re=>{T.signal.aborted||(z(re),F(re.error||""))}).catch(re=>{T.signal.aborted||F(de(re,n))}),()=>T.abort()},[i,B]),(0,pe.useEffect)(()=>()=>Ie.current?.abort(),[]),(0,pe.useLayoutEffect)(()=>{if(!C)return;f==="thread"&&Ge(!0),f==="files"&&Re(!0),f==="letter"&&Q(!0);let T=qe.current;T&&(T.scrollTop=te.current[g]||0),je("position/"+i,{tab:f,file:N,positions:te.current})},[f,g,C,N,i,ae,we,M]);let ue=C?.summary,he=C?.mail,xe=e.settings.aiLanguage==="auto"?c:e.settings.aiLanguage,j=ue?.baseSubject||(a.id===i?a.title:""),J=!!e.flags.favorite[i.toLowerCase()],ge=!!e.flags.read?.[i.toLowerCase()],fe=e.flags.watch?.[i.toLowerCase()]!==void 0,Ve=C?.thread,Ze=he?.patch.files||[],Xe=C?.revisions?.items||[],pt=C?.seriesParts||[],Bt={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},nt=[["letter",n("\u6B63\u6587","Letter")]];nt.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(Ve?.count??1)-1)]),(Ze.length||!C)&&nt.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),Ze.length]),(Xe.length>1||(ue?.patchVersion??a.version??0)>1)&&nt.push(["versions",n("\u7248\u672C","Versions"),Xe.length]),nt.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let Je={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+j,citationHint:he&&he.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Dt(he).slice(0,8).map((T,re)=>"P"+(re+1)+"="+T.text.slice(0,75)).join(" | "):void 0},ot=[],Ae=(T,re,be)=>ot.push({...T,label:n(re,be)});if(he?.isPatch?(Ae(Je,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),Ae(Je,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),Ae(Je,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(Ae(Je,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),Ae(Je,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),Ae(Je,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),Ae(Je,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),Ae(Je,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),pt.length>1){let T={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+pt.length};Ae(T,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),Ae(T,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let mt={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(Ve?.count??0)};(Ve?.count??0)>1&&(Ae(mt,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),Ae(mt,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),Ae(mt,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let st={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:N||Ze[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:N||Ze[0]?.path||""};f==="files"&&st.filePath&&(Ae(st,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),Ae(st,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),Ae(st,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let At=f==="files"?st:f==="thread"?mt:Je,vt=[...Ve?.flat.map(T=>T.summary)??[],...pt],_e=Array.from(new Map([...ue?[ue]:[],...vt].map(T=>[T.id,{id:T.id,title:T.baseSubject||T.subject,author:T.fromName}])).values()),[Ee,Ke]=(0,pe.useState)(),[Ct,Fe]=(0,pe.useState)("");function Ne(T){Fe(T.location.path),Ke(T)}function We(){let T=Ee?.origin;Ke(void 0),requestAnimationFrame(()=>T?.focus({preventScroll:!0}))}let[Et,p]=(0,pe.useState)();function E(T,re,be,K){if(re&&Ze.some(Y=>Y.path===re))Ce(re),be&&p({path:re,line:be,sequence:Date.now()});else if(T===i)R("letter"),requestAnimationFrame(()=>{let Y=(be?qe.current?.querySelector('[data-paragraph="'+(be-1)+'"]'):void 0)||Array.from(qe.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(V=>K&&V.textContent?.includes(K));Y&&(Y.tabIndex=-1,Y.focus(),Y.scrollIntoView({block:"center"}))});else{let Y=_e.find(V=>V.id===T)||Ve?.flat.find(V=>V.id===T)?.summary;Y&&o(T,"title"in Y?Y.title:Y.baseSubject)}y&&k()}let ie={...Je,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",Je.citationHint].filter(Boolean).join(`
`)};function Ce(T){x(T),R("files")}async function Ue(){if(Ie.current)return;let T=new AbortController;Ie.current=T,X(!0),it("");try{let re=await ce("thread.load",{id:i,fetchRemote:!0},T.signal);if(T.signal.aborted)return;if(re.error&&it(re.error),re.thread&&z(be=>be&&{...be,thread:re.thread}),re.thread&&!re.error){let be=await ct({id:i,fetch:!1},T.signal);T.signal.aborted||z({...be,thread:re.thread})}}catch(re){T.signal.aborted||it(de(re,n))}finally{Ie.current=void 0,T.signal.aborted||X(!1)}}let De=he?.fromName||ue?.fromName||(i===a.id?a.author:""),et=he?.fromEmail||ue?.fromEmail||(i===a.id?a.authorEmail:""),Lt=De&&et&&De!==et?`${De} <${et}>`:et||De,Nt=he?.mime?.to??he?.to??ue?.to??[],zt=he?.mime?.cc??[],Tt=he?.rawHeaders?.find(([T])=>T.toLowerCase()==="date")?.[1]||Mt(ue?.date||(i===a.id?a.date:0),c);return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)("div",{hidden:!!Ee,className:"kp-primary-column","data-covered":y&&u,ref:T=>{T&&(T.inert=y&&u)},children:[I&&(0,L.jsxs)("button",{className:"kp-return",onClick:A,children:[(0,L.jsx)($,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),I]}),(0,L.jsxs)("header",{className:"kp-letterhead",children:[(0,L.jsx)("h2",{children:(0,L.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":P,"aria-controls":Z,title:P?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>D(!P),children:[(0,L.jsx)("span",{children:j||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,L.jsx)($,{name:"right",size:15})]})}),(0,L.jsxs)("div",{className:"kp-byline",children:[(0,L.jsx)("span",{className:"kp-sender",title:ue?.fromEmail,children:De}),(0,L.jsx)("span",{children:"\xB7"}),(0,L.jsx)("span",{className:"kp-origin",children:ue?.list||a.list}),(0,L.jsx)("time",{children:Mt(ue?.date||a.date,c)}),(0,L.jsxs)("span",{className:"kp-type",children:[(0,L.jsx)(en,{type:ue?.type||a.type,version:ue?.patchVersion,t:n}),ue?.patchTotal?" \xB7 "+(ue.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+ue.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+ue.patchTotal+" patches"):n("\u7B2C "+ue.patchIndex+" \u4E2A\uFF0C\u5171 "+ue.patchTotal+" \u4E2A","Patch "+ue.patchIndex+" of "+ue.patchTotal)):""]}),(0,L.jsx)("span",{className:"kp-flex"}),(0,L.jsx)(ke,{icon:"star",label:J?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:J,onClick:()=>{e.favorite(i,!J)}}),(0,L.jsx)(ke,{icon:"check",label:ge?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ge,onClick:()=>{e.markRead(i,!ge)}}),(0,L.jsx)(ke,{icon:"bell",label:fe?n("\u53D6\u6D88\u5173\u6CE8","Unfollow updates"):n("\u5173\u6CE8\u8BA8\u8BBA\u66F4\u65B0","Follow updates"),active:fe,onClick:()=>{e.watch(i,!fe)}}),(0,L.jsx)(ke,{icon:"hash",label:n("\u590D\u5236 Message-ID","Copy Message-ID"),onClick:async()=>{let T=await xt(i);s(T?n("\u5DF2\u590D\u5236 Message-ID","Message-ID copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)(ke,{icon:"link",label:n("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:async()=>{let T=await xt("https://lore.kernel.org/all/"+encodeURIComponent(i)+"/");s(T?n("\u5DF2\u590D\u5236\u94FE\u63A5","Link copied"):n("\u590D\u5236\u5931\u8D25","Copy failed"))}}),(0,L.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),title:n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,L.jsx)($,{name:"external"})})]}),(0,L.jsx)("div",{id:Z,children:(0,L.jsx)(wt,{open:P,children:(0,L.jsxs)("dl",{className:"kp-address-details",children:[Lt&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,L.jsx)("dd",{children:Lt})]}),Nt.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,L.jsx)("dd",{children:Nt.join(", ")})]}),zt.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,L.jsx)("dd",{children:zt.join(", ")})]}),(0,L.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,L.jsx)("dd",{children:Tt})]})})})]}),(0,L.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[nt.map(([T,re,be])=>(0,L.jsxs)("button",{disabled:!C&&T!=="letter",className:"kp-view-button","aria-label":be?re+" ("+be+")":re,title:re,"aria-pressed":f===T,onClick:()=>R(T),children:[(0,L.jsx)($,{name:Bt[T],size:14}),(0,L.jsx)("span",{children:re}),!!be&&(0,L.jsx)("small",{children:be})]},T)),(0,L.jsx)("span",{className:"kp-flex"})]}),(0,L.jsx)("div",{className:"kp-reading-layout",children:(0,L.jsxs)("div",{className:"kp-letter-scroll",ref:qe,onScroll:T=>{!C||!T.currentTarget.clientHeight||(te.current[g]=T.currentTarget.scrollTop,je("position/"+i,{tab:f,file:N,positions:te.current}))},children:[U&&(0,L.jsxs)("div",{className:"kp-notice",role:"alert",children:[U," ",(0,L.jsx)("button",{onClick:()=>S(T=>T+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(M||f==="letter")&&(0,L.jsx)("div",{className:"kp-document",hidden:f!=="letter",children:he?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(ar,{inspect:Ne,mail:he,images:e.settings.loadRemoteImages,language:xe,visible:m&&f==="letter",budget:e.settings.aiContextBudget,t:n,notify:s},i+xe),(0,L.jsx)(Yn,{mail:he,parts:pt,select:d,showFile:Ce,t:n})]}):U?(0,L.jsx)("p",{className:"kp-muted",children:ue?.excerpt}):(0,L.jsx)(Gr,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(f==="thread"||ae)&&(0,L.jsx)("div",{hidden:f!=="thread",children:(0,L.jsx)(ir,{inspect:Ne,visible:m&&f==="thread",language:xe,budget:e.settings.aiContextBudget,thread:Ve,id:i,locale:c,t:n,busy:ne,error:Pe,load:Ue,open:T=>{if(T===i){R("letter");return}let re=Ve?.flat.find(be=>be.id===T)?.summary;o(T,re?.baseSubject||re?.subject,re?Kt({kind:"mail",summary:re,favorite:!!e.flags.favorite[T.toLowerCase()],replyCount:0,isReply:!!re.inReplyTo}):void 0)}},i+xe)}),(f==="files"||we)&&he&&(0,L.jsx)("div",{className:"kp-diff-view",hidden:f!=="files",children:(0,L.jsx)(wn,{mail:he,t:n,notify:s,path:N,selectPath:x,lineJump:Et,mode:H,setMode:me})}),f==="versions"&&he&&(0,L.jsx)(Xn,{mail:he,items:Xe,compareFrom:r,t:n,select:o,original:()=>{R("letter"),requestAnimationFrame(()=>qe.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),f==="raw"&&(0,L.jsx)(Yr,{id:i,filename:an(ue||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:s})]})})]}),Ee&&(0,L.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&u,ref:T=>{T&&(T.inert=y&&u)},children:[(0,L.jsxs)("button",{className:"kp-return",onClick:We,children:[(0,L.jsx)($,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,L.jsx)("h3",{children:Ee.mail.subject}),(0,L.jsx)("div",{className:"kp-diff-view",children:(0,L.jsx)(wn,{mail:Ee.mail,path:Ct,selectPath:Fe,mode:H,setMode:me,notify:s,t:n,lineJump:Ee.location})})]}),w,(u||kt)&&C?.mail&&(0,L.jsx)("aside",{hidden:!u,ref:T=>{T&&(T.inert=!u)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,L.jsx)(sr,{id:i,timeline:C&&(0,L.jsx)(Kn,{data:C,lists:e.settings.watchedLists,language:xe,locale:c,budget:e.settings.aiContextBudget,t:n,open:o}),initial:ie,choices:ot,current:At,evidence:_e,viewSource:E,language:xe,t:n,notify:s,close:k},i+xe+e.settings.aiModel+e.settings.aiProvider)})]})}var cr=`.kp {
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
`;var b=require("react/jsx-runtime");function dr(r){let{t}=r.useLocale(),[i,a]=(0,G.useState)(),[e,n]=(0,G.useState)(""),[c,o]=(0,G.useState)(0);return(0,G.useEffect)(()=>{let d=new AbortController;return n(""),ce("bootstrap",{},d.signal).then(s=>{d.signal.aborted||a(s)}).catch(s=>{d.signal.aborted||n(de(s,t))}),()=>d.abort()},[c]),(0,b.jsxs)("div",{className:"kp",children:[(0,b.jsx)("style",{children:cr}),i?(0,b.jsx)(ta,{boot:i,...r}):e?(0,b.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,b.jsx)($,{name:"post",size:30}),(0,b.jsx)("p",{children:e}),(0,b.jsx)("button",{className:"kp-btn",onClick:()=>o(d=>d+1),children:t("\u91CD\u8BD5","Retry")})]}):(0,b.jsx)(ea,{label:t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function ea({label:r}){return(0,b.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,b.jsxs)("div",{className:"kp-boot-bar",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,b.jsxs)("div",{className:"kp-boot-body",children:[(0,b.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(t,i)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,b.jsxs)("div",{className:"kp-boot-reader",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,b.jsx)("span",{className:"kp-sr-only",children:r})]})}function ta({boot:r,useLocale:t}){let i=(0,G.useRef)(p=>p),a=(0,G.useCallback)(p=>de(p,i.current),[]),e=Wn(r,a),{t:n,locale:c}=t(e.settings.locale);i.current=n;let[o,d]=(0,G.useState)(()=>r.listCatalog??r.knownLists.map(p=>({name:p,description:""})));(0,G.useEffect)(()=>{let p=new AbortController;return ce("catalog.get",{},p.signal).then(E=>{p.signal.aborted||!Array.isArray(E.entries)||E.entries.length===0||d(E.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[s,m]=(0,G.useState)(),[h,u]=(0,G.useState)("inbox"),[k,y]=(0,G.useState)(!1),w=(0,G.useRef)(null),[I,A]=(0,G.useState)(),C=I===void 0?void 0:I<=730,[z,U]=(0,G.useState)(()=>Qe("inbox-width",void 0)),[F,B]=(0,G.useState)(()=>Qe("ai-width",void 0)),[S,l]=(0,G.useState)(!1),[f,R]=(0,G.useState)(),[N,x]=(0,G.useState)(),P=(0,G.useRef)(null),D=(0,G.useRef)(null),Z=(0,G.useCallback)(()=>{R(void 0),requestAnimationFrame(()=>P.current?.focus({preventScroll:!0}))},[]);(0,G.useEffect)(()=>{let p=w.current,E=()=>A(p.clientWidth);E();let ie=new ResizeObserver(E);return ie.observe(p),()=>ie.disconnect()},[]),(0,G.useEffect)(()=>{let p=E=>{let ie=D.current;ie?.open&&!ie.contains(E.target)&&(ie.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[te,g]=(0,G.useState)(e.bookmark?.trail??[]),[H,me]=(0,G.useState)(!1),[ae,Ge]=(0,G.useState)(0),we=(0,G.useRef)(),Re=(0,G.useRef)([]),M=(0,G.useRef)(new Map),Q=(0,G.useRef)(),ne=(0,G.useRef)(null),[X,Pe]=(0,G.useState)(!1),[it,kt]=(0,G.useState)(""),bt=(0,G.useRef)(),Ie=(0,G.useRef)(null),qe=(0,G.useRef)(null),ue=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(E=>E.name===p)),he=[...o.map(p=>p.name),...ue],xe=e.selected,j=xe?[{id:xe.id,title:xe.title},...te]:[],J=j.at(-1)?.id,ge=te.at(-1)?.seriesRow,fe=(0,G.useMemo)(()=>{let p=e.rows,E=J?.toLowerCase(),ie=p.findIndex(De=>De.id.toLowerCase()===E);if(ie!==-1)return{rows:p,current:ie};let Ce=ge&&E?p.findIndex(De=>De.memberIds?.some(et=>et.toLowerCase()===E)):-1,Ue=Ce>=0?Ce:p.findIndex(De=>De.key===xe?.key);if(ge&&Ue>=0){let De=p.slice();return De.splice(Ue+1,0,ge),{rows:De,current:Ue+1,nested:ge}}return{rows:p,current:Ue}},[e.rows,J,xe?.key,ge]),Ve=(0,G.useRef)(!1),Ze=!!J&&f===J&&(!C||h==="mail"),Xe=En(I??1e3,k,Ze,z,F);function pt(p,E){U(p),E&&je("inbox-width",p??null)}function Bt(p,E){B(p),E&&je("ai-width",p??null)}function nt(p,E,ie){let Ce=j.findIndex(Ue=>Ue.id===p);Ce!==j.length-1&&(R(void 0),ie&&(Ve.current=!0),Ce>=0?Re.current.length=Ce:Re.current.push(document.activeElement),g(Ue=>Ce>=0?Ue.slice(0,Ce):[...Ue,{id:p,title:E||p,seriesRow:ie}]),me(!0))}function Je(){R(void 0),g(E=>E.slice(0,-1));let p=Re.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,G.useEffect)(()=>{xe&&(H||e.bookmark?.row.id===xe.id)&&je("reading",{row:xe,trail:te})},[xe,te,H]),(0,G.useEffect)(()=>{!H||!J||(e.markRead(J),e.flags.watch?.[J.toLowerCase()]!==void 0&&e.watch(J,!0))},[H,J,e.markRead,e.watch]);let ot=Qt(e.draft),Ae=(0,G.useCallback)(p=>{clearTimeout(bt.current),kt(p),bt.current=setTimeout(()=>kt(""),3e3)},[]);(0,G.useEffect)(()=>()=>clearTimeout(bt.current),[]),(0,G.useLayoutEffect)(()=>{Q.current=M.current.get(e.listKey)??0,Ge(0)},[e.listKey]),(0,G.useLayoutEffect)(()=>{qe.current&&e.loadedKey===e.listKey&&e.rows.length&&Q.current!==void 0&&(qe.current.scrollTop=Q.current,Q.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,G.useLayoutEffect)(()=>{if(!ge&&!Ve.current||fe.current<0)return;Ge(fe.current);let p=qe.current,E=p?.querySelector('[data-index="'+fe.current+'"]');if(!p?.clientHeight||!E)return;let ie=E.getBoundingClientRect(),Ce=p.getBoundingClientRect();ie.top<Ce.top?p.scrollTop+=ie.top-Ce.top:ie.bottom>Ce.bottom&&(p.scrollTop+=ie.bottom-Ce.bottom),Ve.current=!!ge},[J,ge,fe.current,k,h,C]),Hn(qe,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(E=>{E&&Ae(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function mt(p){if(p===fe.nested){u("mail");return}Ve.current=!1,R(void 0),e.setSelected(p),me(!0);let E=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);g(E?[{id:p.matchId,title:p.title}]:[]),Re.current=[],u("mail")}(0,G.useEffect)(()=>{we.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==we.current||(we.current=void 0,e.rows[0]&&mt(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function st(p,E){mt(p),g(E.id===p.id?[]:[{...E,activityVisit:Date.now()}])}function At(p){let E=Math.max(0,Math.min(fe.rows.length-1,p));Ge(E),qe.current?.querySelector('[data-index="'+E+'"]')?.focus()}function vt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let _e=()=>{e.sync()},Ee=()=>{D.current&&(D.current.open=!1)},Ke=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Ct,Fe]=(0,G.useState)(()=>new Date);(0,G.useEffect)(()=>{let p;function E(){clearTimeout(p);let ie=new Date;Fe(ie);let Ce=new Date(ie);Ce.setHours(24,0,0,0),p=setTimeout(E,Ce.getTime()-ie.getTime())}return E(),document.addEventListener("visibilitychange",E),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",E)}},[]);let Ne=(0,G.useMemo)(()=>An(Ct,c),[Ct,c]),We=fe.rows.some(p=>(p.memberIds??[p.id]).some(E=>!e.flags.read?.[E.toLowerCase()])),Et="";return(0,b.jsxs)("section",{ref:w,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(k?" kp-focused":""),"data-screen":h,"data-dragging":S,"data-ai-overlay":Xe.overlay,style:{"--kp-inbox-width":Xe.inbox+"px","--kp-ai-width":Xe.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&D.current?.open){p.preventDefault(),Ee();return}if(p.key==="Escape"&&Ze&&!s&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),Z();return}if(!(s||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),m("shortcuts");return}p.key==="/"&&(p.preventDefault(),y(!1),u("inbox"),requestAnimationFrame(()=>Ie.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&e.rows.length&&qe.current?.contains(p.target)&&(p.preventDefault(),At(ae+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,b.jsxs)("header",{className:"kp-bar",children:[C?h==="mail"&&(0,b.jsxs)("button",{className:"kp-btn",onClick:()=>{u("inbox"),requestAnimationFrame(()=>At(ae))},children:[(0,b.jsx)($,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,b.jsx)(ke,{icon:"panel",label:k?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!k)}),(0,b.jsxs)("label",{className:"kp-scope",children:[(0,b.jsx)($,{name:"inbox",size:16}),(0,b.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),u("inbox"),y(!1)},children:[(0,b.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,b.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,b.jsx)("option",{value:p,children:p},p))}),(0,b.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:he.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,b.jsx)("option",{value:p,children:p},p))})]}),(0,b.jsx)($,{name:"down",size:14})]}),(0,b.jsx)("div",{className:"kp-search-row",children:(0,b.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,b.jsx)($,{name:"search"}),(0,b.jsx)("input",{ref:Ie,list:"kp-search-history",onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")we.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let E=e.draft.trim();e.loadedKey===e.listKey&&E===e.query&&!e.busy?e.rows[0]&&mt(e.rows[0]):(we.current=E,e.applyQuery(E))}else p.key==="ArrowDown"&&(p.preventDefault(),At(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{we.current=void 0,e.setDraft(p.target.value),u("inbox"),y(!1)}}),(0,b.jsx)("datalist",{id:"kp-search-history",children:e.searchHistory.map(p=>(0,b.jsx)("option",{value:p},p))}),(0,b.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,b.jsxs)("div",{className:"kp-secondary-controls",children:[(0,b.jsx)(ke,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>m("filter")}),(0,b.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,b.jsx)(ke,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+Sn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:_e})}),(0,b.jsx)(ke,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>m("settings")}),(0,b.jsx)(ke,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>m("shortcuts")})]}),(0,b.jsxs)("details",{className:"kp-more-controls",ref:D,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||Ee()},children:[(0,b.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,b.jsx)($,{name:"more"}),e.syncing&&(0,b.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,b.jsxs)("div",{className:"kp-more-menu",children:[(0,b.jsxs)("button",{type:"button",onClick:()=>{Ee(),m("filter")},children:[(0,b.jsx)($,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,b.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{Ee(),_e()},children:[(0,b.jsx)($,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ee(),m("settings")},children:[(0,b.jsx)($,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,b.jsxs)("button",{type:"button",onClick:()=>{Ee(),m("shortcuts")},children:[(0,b.jsx)($,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,b.jsxs)("button",{ref:P,className:"kp-ai-toggle","aria-expanded":Ze,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!J||N!==J&&!(C&&h==="inbox"),onClick:()=>{Ze?Z():(u("mail"),R(J))},children:[(0,b.jsx)($,{name:Ze?"ideaOn":"idea",size:16}),(0,b.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,b.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,b.jsxs)("details",{className:"kp-notice",children:[(0,b.jsx)(Oe,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,b.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,b.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,b.jsx)($,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,b.jsxs)("div",{className:"kp-layout",children:[(0,b.jsxs)("aside",{ref:p=>{p&&(p.inert=!C&&k)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,b.jsxs)("div",{className:"kp-inbox-tools",children:[(0,b.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")],["watch","bell",n("\u5173\u6CE8","Watched")]].map(([p,E,ie])=>(0,b.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,b.jsx)($,{name:E,size:14}),ie]},p)),e.filter==="patch"&&(0,b.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,b.jsxs)("button",{className:"kp-text",ref:ne,"aria-expanded":X,onClick:()=>Pe(!X),children:[n("\u89C6\u56FE","Views")," ",(0,b.jsx)($,{name:"down",size:12})]}),(0,b.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,b.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,b.jsx)(ke,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!We,onClick:()=>{e.markAllRead()}}),(0,b.jsx)(ke,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,b.jsx)(wt,{open:X&&e.views.length>0,children:(0,b.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,b.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),Pe(!1),ne.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(ot.author||ot.type||ot.since||e.mode!=="topic")&&(0,b.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>ot[p]).map(p=>(0,b.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(on({...ot,[p]:""})),children:[ot[p]," \xD7"]},p)),e.mode!=="topic"&&(0,b.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,b.jsxs)("div",{className:"kp-search-scope",children:[(0,b.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),e.searching?(0,b.jsxs)("span",{className:"kp-search-actions",children:[(0,b.jsx)("small",{role:"status",children:e.searchingList?n("\u641C\u7D22\u4E2D \xB7 "+e.searchingList,"Searching \xB7 "+e.searchingList):n("\u641C\u7D22\u4E2D\u2026","Searching\u2026")}),(0,b.jsx)("button",{type:"button",onClick:e.cancelSearch,children:n("\u53D6\u6D88","Cancel")})]}):(0,b.jsx)("button",{disabled:e.remoteDone,onClick:()=>e.searchArchive(),children:e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,b.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:qe,onScroll:p=>{Q.current===void 0&&M.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,b.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,b.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),fe.rows.map((p,E)=>{let ie=p.memberIds??[p.id],Ce=ie.some(be=>e.flags.favorite[be.toLowerCase()]),Ue=ie.some(be=>!e.flags.read?.[be.toLowerCase()]),De=ie.some(be=>{let K=e.flags.watch?.[be.toLowerCase()];return K!==void 0&&p.date>K}),et=Ne(p.date),Lt=et.heading,Nt=p===fe.nested,zt=!Nt&&Et!==Lt;Nt||(Et=Lt);let Tt=p.activity?.revision,T=p.activity?.reply,re=(0,b.jsx)(en,{type:p.type,t:n,version:p.version});return(0,b.jsxs)("div",{children:[zt&&(0,b.jsxs)("div",{className:"kp-day",children:[Lt," ",(0,b.jsx)("span",{})]}),(0,b.jsxs)("button",{"data-index":E,tabIndex:E===Math.min(ae,fe.rows.length-1)?0:-1,onFocus:()=>Ge(E),className:"kp-mail-row","data-kind":p.type,"data-series-child":Nt||void 0,"data-unread":Ue||void 0,"aria-current":fe.current===E,onClick:()=>mt(p),children:[(0,b.jsxs)("span",{className:"kp-subject",children:[Ue&&(0,b.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&re,(0,b.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,b.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,b.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,b.jsx)($,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,b.jsx)("span",{children:n(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,b.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,b.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,b.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,b.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,b.jsx)("span",{children:n(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,b.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&re,(0,b.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,b.jsx)("span",{className:"kp-flex"}),De&&(0,b.jsx)("span",{className:"kp-watch-new",title:n("\u5173\u6CE8\u7684\u8BA8\u8BBA\u6709\u65B0\u52A8\u6001","New activity in watched discussion")}),Ce&&(0,b.jsx)($,{name:"star",size:12,filled:!0}),(0,b.jsx)("time",{dateTime:et.iso,title:et.full,children:et.label}),p.replies>0&&(0,b.jsxs)("small",{children:[(0,b.jsx)($,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(Tt||T)&&(0,b.jsxs)("div",{className:"kp-series-activity",children:[Tt&&(0,b.jsxs)("button",{onClick:()=>st(p,Tt),children:[(0,b.jsx)($,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+Tt.version]}),T&&(0,b.jsxs)("button",{title:T.excerpt||T.title,onClick:()=>st(p,T),children:[(0,b.jsx)($,{name:"reply",size:12}),(0,b.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+T.author,T.excerpt&&" \xB7 "+T.excerpt]})]})]})]},p.key)}),!e.rows.length&&(e.busy||e.syncing?(0,b.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,E)=>(0,b.jsxs)("div",{className:"kp-skeleton-row",children:[(0,b.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,b.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},E)),(0,b.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,b.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="watch"?n("\u8FD8\u6CA1\u6709\u5173\u6CE8\u4EFB\u4F55\u8BA8\u8BBA","Nothing watched yet."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,b.jsx)("button",{className:"kp-btn",onClick:vt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,b.jsx)("button",{className:"kp-btn",onClick:_e,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,b.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!C&&!k&&(0,b.jsx)(hn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Xe.inboxMax,size:Xe.inbox,resize:pt,dragging:l}),(0,b.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:xe&&C!==void 0&&(H||!C||h==="mail")?j.map((p,E)=>(0,b.jsx)("div",{className:"kp-route",hidden:E!==j.length-1,children:(0,b.jsx)(lr,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:E===j.length-1,onReady:x,aiOpen:Ze&&E===j.length-1,closeAi:Z,overlay:Xe.overlay,parent:E>0?j[E-1]?.title:void 0,back:Je,divider:Ze&&!Xe.overlay&&E===j.length-1?(0,b.jsx)(hn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Xe.ai,min:240,max:Xe.aiMax,resize:Bt,dragging:l}):null,row:xe,box:e,t:n,locale:c,notify:Ae,select:nt,selectPart:ie=>nt(ie.id,ie.baseSubject,Kt({kind:"mail",summary:ie,favorite:!1,replyCount:0,isReply:!!ie.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,b.jsxs)("div",{className:"kp-empty",children:[(0,b.jsx)($,{name:"envelope",size:36}),(0,b.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),s==="settings"&&(0,b.jsx)(Bn,{boot:r,knownLists:he,box:e,t:n,close:()=>m(void 0)}),s==="filter"&&(0,b.jsx)(On,{boot:r,box:e,t:n,close:()=>m(void 0)}),s==="shortcuts"&&(0,b.jsx)(_t,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>m(void 0),children:(0,b.jsx)("dl",{className:"kp-shortcuts",children:Ke.map(p=>(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:p.keys.map(E=>(0,b.jsx)("kbd",{children:E},E))}),(0,b.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),it&&(0,b.jsx)("div",{className:"kp-toast",role:"status",children:it})]})}function pr(){return{inject:["slots","locale"],apply(r){let t=Mn(r),i=()=>(0,Cn.createElement)(dr,{useLocale:t.useLocale}),a=({size:e=19}={})=>(0,Cn.createElement)($,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(t.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var na=pr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
