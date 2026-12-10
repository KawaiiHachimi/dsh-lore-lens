/* dsh-lore-lens 0.2.0 — built by scripts/build-client.mjs; do not edit. */
(function () {
  window.__ModuleLoader__.load({
    id: "dsh-lore-lens",
    factory(require) {
      var module = { exports: {} };
      var exports = module.exports;
      (function (require, module, exports) {
"use strict";var rn=Object.defineProperty;var ar=Object.getOwnPropertyDescriptor;var ir=Object.getOwnPropertyNames;var or=Object.prototype.hasOwnProperty;var sr=(r,t)=>{for(var i in t)rn(r,i,{get:t[i],enumerable:!0})},lr=(r,t,i,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let e of ir(t))!or.call(r,e)&&e!==i&&rn(r,e,{get:()=>t[e],enumerable:!(a=ar(t,e))||a.enumerable});return r};var cr=r=>lr(rn({},"__esModule",{value:!0}),r);var Kr={};sr(Kr,{plugin:()=>_r});module.exports=cr(Kr);var hn=require("react");var Pt=require("react");function kn(r){let t=n=>r.locale.subscribe(n),i=()=>r.locale.getSnapshot();function a(n="auto"){let s=(0,Pt.useSyncExternalStore)(t,i,i),o=typeof s?.active=="string"?s.active:"en",l=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return(0,Pt.useCallback)((u,h)=>l?u:h,[l])}function e(n="auto"){let s=(0,Pt.useSyncExternalStore)(t,i,i),o=typeof s?.active=="string"?s.active:"en",l=String(n==="auto"?o:n).toLowerCase().startsWith("zh");return{t:(0,Pt.useCallback)((h,f)=>l?h:f,[l]),locale:l?"zh":"en"}}return{useT:a,useLocale:e,localeSnapshot:i}}function bn(r,t,i=Date.now()){if(!r||!Number.isFinite(r))return"\u2014";let a=i-r;if(a<0)return t("\u521A\u521A","just now");let e=Math.floor(a/6e4);if(e<1)return t("\u521A\u521A","just now");if(e<60)return t(`${e} \u5206\u949F\u524D`,`${e}m ago`);let n=Math.floor(e/60);if(n<24)return t(`${n} \u5C0F\u65F6\u524D`,`${n}h ago`);let s=Math.floor(n/24);return s===1?t("\u6628\u5929","yesterday"):s<30?t(`${s} \u5929\u524D`,`${s}d ago`):dr(r)}function dr(r){if(!r||!Number.isFinite(r))return"\u2014";let t=new Date(r),i=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${i(t.getMonth()+1)}-${i(t.getDate())}`}function vt(r,t="zh"){if(!r||!Number.isFinite(r))return"\u2014";let i=new Date(r);try{return i.toLocaleString(t==="zh"?"zh-CN":"en-US",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return i.toISOString()}}function jt(r){return!Number.isFinite(r)||r<0?"0 B":r<1024?`${r} B`:r<1024*1024?`${(r/1024).toFixed(1)} KiB`:`${(r/(1024*1024)).toFixed(1)} MiB`}var K=require("react");var pr=/^([A-Z][A-Za-z-]{1,32}):\s+(.+)$/,ur=new Set(["signed-off-by","reviewed-by","acked-by","tested-by","reported-by","co-developed-by","suggested-by","helped-by","cc","link","fixes","closes","based-on","change-id","noticed-by","requested-by","debugged-by","investigated-by","acked","reviewed"]),fr={"signed-off-by":"Signed-off-by","reviewed-by":"Reviewed-by","acked-by":"Acked-by","tested-by":"Tested-by","reported-by":"Reported-by","co-developed-by":"Co-developed-by","suggested-by":"Suggested-by","helped-by":"Helped-by","noticed-by":"Noticed-by","requested-by":"Requested-by","debugged-by":"Debugged-by","investigated-by":"Investigated-by","based-on":"Based-on","change-id":"Change-Id",cc:"Cc",link:"Link",fixes:"Fixes",closes:"Closes",acked:"Acked",reviewed:"Reviewed"};function vn(r){let t=r.toLowerCase(),i=t.split("/").pop()??t;return/\.(c|h)$/.test(i)?"c":/\.(cc|cpp|hpp|cxx)$/.test(i)?"cpp":/\.(rs)$/.test(i)?"rust":/\.(py)$/.test(i)?"python":/\.(sh)$/.test(i)?"sh":i==="kconfig"||/\.(mk)$/.test(i)||i==="makefile"?"make":/\.(yaml|yml)$/.test(i)?"yaml":/\.(json)$/.test(i)?"json":/\.(ts|tsx|js|jsx)$/.test(i)?"javascript":(/\.(md|rst|txt)$/.test(i),"text")}function yn(r){let t=r.trim();return t.startsWith('"')&&t.endsWith('"')&&(t=t.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\")),t==="/dev/null"?t:t.startsWith("a/")||t.startsWith("b/")?t.slice(2):t}function mr(r){let t=r.replace(/\r\n/g,`
`).split(`
`),i=-1;for(let s=0;s<t.length;s+=1){if(/^diff --git /.test(t[s])){i=s;break}if(/^--- /.test(t[s])&&s+2<t.length&&/^\+\+\+ /.test(t[s+1])&&/^@@ /.test(t[s+2])){i=s;break}}if(i<0){let s=t.findIndex(o=>/^@@ -\d/.test(o));if(s>=0){let o=s;for(;o>0&&(/^--- /.test(t[o-1])||/^\+\+\+ /.test(t[o-1]));)o-=1;i=o}}if(i<0)return{diffText:"",commitMessage:r.trim()};let a=t.slice(0,i).join(`
`),e=t.slice(i).join(`
`),n=[];for(let s of a.split(`
`)){if(/^---\s*$/.test(s))break;n.push(s)}return{diffText:e,commitMessage:n.join(`
`).trim()}}function hr(r){let t={},a=(r.split(/^diff --git /m)[0]??r).split(`
`);for(let e of a){let n=pr.exec(e.trim());if(n===null)continue;let s=n[1];if(!ur.has(s.toLowerCase()))continue;let o=fr[s.toLowerCase()]??s;t[o]===void 0&&(t[o]=[]),t[o].includes(n[2].trim())||t[o].push(n[2].trim())}return t}function gr(r){let t='^diff --git "a/(.+)" "b/(.+)"$',i=new RegExp(t).exec(r);if(i!==null)return{oldPath:i[1],newPath:i[2]};let a=/^diff --git a\/(.+) b\/(.+)$/.exec(r);if(a!==null){let e=a[1],n=a[2];if(e===n)return{oldPath:e,newPath:n};let o=r.slice(11).split(" b/");return o.length>=2?(e=o[0].replace(/^a\//,""),n=o.slice(1).join(" b/"),{oldPath:e,newPath:n}):{oldPath:e,newPath:n}}}function xn(r){let t=(r??"").replace(/\r\n/g,`
`),{diffText:i,commitMessage:a}=mr(t),e=hr(t);if(!(i.trim()!==""))return{isPatch:!1,files:[],additions:0,deletions:0,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:""};let s=15e5,o=i.length>s,l=(o?i.slice(0,s):i).split(`
`),u=[],h,f,g=0,y=0,C=!1,D=!1,R=()=>{h!==void 0&&u.push(h),h=void 0,f=void 0},L=(I,c)=>{R();let k=c==="/dev/null"?I:c,P={oldPath:I,newPath:c,path:k,status:"modified",isBinary:!1,additions:0,deletions:0,headerLines:[],hunks:[],language:vn(k)};return h=P,C=!1,D=!1,P};for(let I=0;I<l.length;I+=1){let c=l[I];if(c.startsWith("diff --git ")){let x=gr(c),A=x?.oldPath??"unknown",F=x?.newPath??"unknown";L(A,F).headerLines.push(c);continue}if(c.startsWith("--- ")&&I+1<l.length&&l[I+1].startsWith("+++ ")){let x=yn(c.slice(4).split("	")[0]),A=yn(l[I+1].slice(4).split("	")[0]);h!==void 0&&h.hunks.length===0&&!D?h!==void 0&&(h.oldPath=h.oldPath!=="unknown"&&x==="/dev/null"?h.oldPath:x,h.newPath=A,h.path=A==="/dev/null"?h.oldPath!=="/dev/null"?h.oldPath:x:A,h.language=vn(h.path)):L(x,A),D=!0,h!==void 0&&(h.newPath==="/dev/null"||h.status==="removed"?(h.status="removed",h.path=h.oldPath==="/dev/null"?h.path:h.oldPath):(h.oldPath==="/dev/null"||h.status==="added")&&(h.status="added"),h.headerLines.push(c),h.headerLines.push(l[I+1])),I+=1;continue}if(h===void 0)if(/^@@ -\d/.test(c))L("unknown","unknown");else continue;let k=h;if(k===void 0)continue;if(c.startsWith("new file mode")){k.status="added",k.headerLines.push(c);continue}if(c.startsWith("deleted file mode")){k.status="removed",k.headerLines.push(c);continue}if(c.startsWith("rename from ")){k.status="renamed",k.oldPath=c.slice(12).trim(),k.headerLines.push(c);continue}if(c.startsWith("rename to ")){k.status="renamed",k.newPath=c.slice(10).trim(),k.path=k.newPath,k.headerLines.push(c);continue}if(c.startsWith("copy from ")){k.status="copied",k.oldPath=c.slice(10).trim(),k.headerLines.push(c);continue}if(c.startsWith("copy to ")){k.status="copied",k.newPath=c.slice(8).trim(),k.path=k.newPath,k.headerLines.push(c);continue}if(c.startsWith("GIT binary patch")||c.startsWith("Binary files ")&&c.endsWith(" differ")){k.isBinary=!0,k.status="binary",k.headerLines.push(c),C=!0;continue}if(C){k.headerLines.length<40&&k.headerLines.push(c);continue}if(c.startsWith("index ")||c.startsWith("similarity index ")||c.startsWith("dissimilarity index ")||c.startsWith("old mode ")||c.startsWith("new mode ")){k.headerLines.push(c);continue}let P=/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@(.*)$/.exec(c);if(P!==null){f={oldStart:Number(P[1]),oldLines:P[2]===void 0?1:Number(P[2]),newStart:Number(P[3]),newLines:P[4]===void 0?1:Number(P[4]),header:P[5].trim(),lines:[]},k.hunks.push(f),g=f.oldStart,y=f.newStart;continue}if(f!==void 0){if(g>=f.oldStart+f.oldLines&&y>=f.newStart+f.newLines&&!c.startsWith("\\")){f=void 0;continue}if(c.startsWith("+")&&!c.startsWith("+++ ")){let x=c.slice(1);f.lines.push({type:"+",text:x,newNo:y}),y+=1,k.additions+=1}else if(c.startsWith("-")&&!c.startsWith("--- ")){let x=c.slice(1);f.lines.push({type:"-",text:x,oldNo:g}),g+=1,k.deletions+=1}else if(c.startsWith(" ")){let x=c.slice(1);f.lines.push({type:" ",text:x,oldNo:g,newNo:y}),g+=1,y+=1}else c.startsWith("\\")?f.lines.push({type:"\\",text:c.slice(1).trim()}):c===""&&(f.lines.push({type:" ",text:"",oldNo:g,newNo:y}),g+=1,y+=1)}}R();let j=new Map;for(let I of u){let c=j.get(I.path);if(!c){j.set(I.path,I);continue}c.hunks.push(...I.hunks),c.headerLines.push(...I.headerLines),c.additions+=I.additions,c.deletions+=I.deletions,c.isBinary||=I.isBinary}let O=[...j.values()],M=0,E=0;for(let I of O)M+=I.additions,E+=I.deletions,I.status==="added"&&(I.oldPath="/dev/null"),I.status==="removed"&&(I.newPath="/dev/null"),I.isBinary&&(I.language="binary");for(let I of O)I.status==="modified"&&I.hunks.length===0&&I.headerLines.some(c=>c.startsWith("rename from"))&&(I.status="renamed");return{isPatch:!0,files:O,additions:M,deletions:E,subjectTags:[],commitMessage:a,trailers:e,patchIds:[],diffText:i,...o?{truncated:!0}:{}}}function wn(r){let t=r.mail;if(!t?.patch?.isPatch||(t.parserVersion??0)>=3)return r;let i=t.patch.files.map(o=>o.path);if(new Set(i).size===i.length)return r;let a=t.bodyText,e=/^From mboxrd@z [^\r\n]+\r?\n/gm;for(let o of a.matchAll(e)){let d=o.index+o[0].length,l=a.slice(d).split(/\r?\n\r?\n/,1)[0];if(/^Message-ID:\s*<([^>]+)>/im.exec(l)?.[1]?.toLowerCase()===t.id.toLowerCase()){a=a.slice(0,o.index);break}}let n=xn(a);if(!n.isPatch)return r;let s={files:n.files.map(o=>o.path),additions:n.additions,deletions:n.deletions};return{...r,summary:{...r.summary,...s},mail:{...t,...s,bodyText:a,patch:n}}}var wt=class extends Error{code;detail;constructor(t,i="lore-lens/error",a){super(t),this.name="ApiError",this.code=i,this.detail=a}};async function kr(r,t){let i=await r.text(),a;try{a=JSON.parse(i)}catch{throw new wt(`Lore Lens RPC ${t} returned HTTP ${r.status}`,"lore-lens/http")}if(!a||a.ok!==!0){let e=a&&"error"in a?a.error:void 0;throw new wt(e?.message??`Lore Lens RPC ${t} failed`,e?.code??"lore-lens/rpc")}return a.value}async function re(r,t={},i){let a;try{a=await fetch(new URL("lore-lens/rpc",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({method:r,params:t}),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(e){if(e instanceof DOMException&&e.name==="AbortError")throw e;let n=e instanceof Error?e.message:String(e);throw new wt(`Unable to reach Lore Lens backend: ${n}`,"lore-lens/network",n)}return kr(a,r)}async function et(r,t){return wn(await re("mail.get",r,t))}async function Dt(r,t,i){let a;try{a=await fetch(new URL("lore-lens/ai/stream",document.baseURI),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(r),credentials:"same-origin",...i===void 0?{}:{signal:i}})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;let u=l instanceof Error?l.message:String(l);throw new wt(`Unable to reach Lore Lens backend: ${u}`,"lore-lens/network",u)}if(!a.ok||!a.body){let l=await a.text().catch(()=>""),u=`AI request failed with HTTP ${a.status}`,h="ai/http";try{let f=JSON.parse(l);f.error?.message&&(u=f.error.message),f.error?.code&&(h=f.error.code)}catch{l.trim()!==""&&(u=l.trim().slice(0,400))}t.onError?.({code:h,message:u});return}let e=a.body.getReader(),n=new TextDecoder,s="",o=!1,d=l=>{let u="message",h=[];for(let g of l.split(`
`)){let y=g.replace(/\r$/,"");y.startsWith("event:")?u=y.slice(6).trim():y.startsWith("data:")&&h.push(y.slice(5).trim())}if(h.length===0)return;let f;try{f=JSON.parse(h.join(`
`))}catch{f={text:h.join(`
`)}}u==="meta"?t.onMeta?.(f):u==="delta"?t.onDelta?.(typeof f.text=="string"?f.text:""):u==="done"?(o=!0,t.onDone?.(f)):u==="error"&&(o=!0,t.onError?.(f))};try{for(;;){let{done:l,value:u}=await e.read();if(l)break;s+=n.decode(u,{stream:!0});let h;for(;(h=/\r?\n\r?\n/.exec(s))!==null;){let f=s.slice(0,h.index);s=s.slice(h.index+h[0].length),d(f)}}s+=n.decode(),s.trim()&&d(s),!o&&!i?.aborted&&t.onError?.({code:"ai/interrupted",message:"AI response ended early. Please retry."})}catch(l){if(l instanceof DOMException&&l.name==="AbortError")return;t.onError?.({code:"ai/stream",message:l instanceof Error?l.message:String(l)})}finally{try{e.releaseLock()}catch{}}}function Kt(r,t,i="text/plain;charset=utf-8"){let a=new Blob([t],{type:i}),e=URL.createObjectURL(a),n=document.createElement("a");n.href=e,n.download=r,n.rel="noopener",document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(e),2e3)}async function Et(r){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(r),!0}catch{}try{let t=document.createElement("textarea");t.value=r,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();let i=document.execCommand("copy");return t.remove(),i}catch{return!1}}var yt=require("react");var Cn={post:[{tag:"path",d:"M20.202 14.747C20.202 17.499 20.202 18.539 19.114 19.627C18.025 20.716 16.274 20.716 12.771 20.716L9.055 20.716C5.552 20.716 3.801 20.716 2.712 19.627C1.624 18.539 1.624 16.788 1.624 13.285C1.624 9.782 1.624 8.029 2.712 6.942C3.801 5.853 5.552 5.853 9.055 5.853L10.913 5.853",strokeLinecap:"round"},{tag:"path",d:"M5.112 9.572L7.271 11.371C9.107 12.902 10.026 13.667 11.112 13.667C12.17 13.648 12.759 13.192 14.088 12.237",strokeLinecap:"round"},{tag:"ellipse",cx:17.913,cy:7.11,rx:3.825,ry:3.825,stroke:"#2563eb"},{tag:"path",d:"M22.376 12.92L20.202 10.193",strokeLinecap:"round",stroke:"#2563eb"}],inbox:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M2 13H5.16026C6.06543 13 6.51802 13 6.91584 13.183C7.31367 13.3659 7.60821 13.7096 8.19729 14.3968L8.80271 15.1032C9.39179 15.7904 9.68633 16.1341 10.0842 16.317C10.482 16.5 10.9346 16.5 11.8397 16.5H12.1603C13.0654 16.5 13.518 16.5 13.9158 16.317C14.3137 16.1341 14.6082 15.7904 15.1973 15.1032L15.8027 14.3968C16.3918 13.7096 16.6863 13.3659 17.0842 13.183C17.482 13 17.9346 13 18.8397 13H22",strokeLinecap:"round"}],panel:[{tag:"path",d:"M14 21H10C6.22876 21 4.34315 21 3.17157 19.8284C2 18.6569 2 16.7712 2 13V11C2 7.22876 2 5.34315 3.17157 4.17157C4.34315 3 6.22876 3 10 3H14C17.7712 3 19.6569 3 20.8284 4.17157C22 5.34315 22 7.22876 22 11V13C22 16.7712 22 18.6569 20.8284 19.8284C19.6569 21 17.7712 21 14 21Z",strokeLinecap:"round"},{tag:"path",d:"M9 21L9 3",strokeLinecap:"round"}],search:[{tag:"circle",cx:11.5,cy:11.5,r:9.5},{tag:"path",d:"M18.2168 18.2178L21.9994 22.0004",strokeLinecap:"round"}],tune:[{tag:"path",d:"M9.5 14C11.1569 14 12.5 15.3431 12.5 17C12.5 18.6568 11.1569 20 9.5 20C7.84315 20 6.5 18.6568 6.5 17C6.5 15.3431 7.84315 14 9.5 14Z",strokeLinecap:"round"},{tag:"path",d:"M14.5 3.99998C12.8431 3.99998 11.5 5.34312 11.5 6.99998C11.5 8.65683 12.8431 9.99998 14.5 9.99998C16.1569 9.99998 17.5 8.65683 17.5 6.99998C17.5 5.34312 16.1569 3.99998 14.5 3.99998Z",strokeLinecap:"round"},{tag:"path",d:"M15 16.9585L22 16.9585",strokeLinecap:"round"},{tag:"path",d:"M9 6.9585L2 6.9585",strokeLinecap:"round"},{tag:"path",d:"M2 16.9585L4 16.9585",strokeLinecap:"round"},{tag:"path",d:"M22 6.9585L20 6.9585",strokeLinecap:"round"}],gear:[{tag:"circle",cx:12,cy:12,r:3},{tag:"path",d:"M12.0005 2C12.9324 2 13.3983 2 13.7658 2.15224C14.2559 2.35523 14.6452 2.74458 14.8482 3.23463C14.9409 3.45833 14.9772 3.71848 14.9914 4.09794C15.0122 4.65566 15.2982 5.17191 15.7816 5.45096C16.2649 5.73002 16.855 5.71959 17.3484 5.4588C17.6841 5.28136 17.9276 5.18269 18.1676 5.15109C18.6935 5.08185 19.2254 5.22436 19.6462 5.54727C19.9618 5.78945 20.1948 6.19297 20.6607 7C21.1267 7.80703 21.3596 8.21055 21.4116 8.60497C21.4808 9.13087 21.3383 9.66273 21.0154 10.0835C20.868 10.2757 20.6608 10.4371 20.3392 10.6392C19.8667 10.9361 19.5626 11.4418 19.5626 11.9999C19.5626 12.558 19.8666 13.0639 20.3392 13.3608C20.6607 13.5628 20.8679 13.7243 21.0153 13.9164C21.3382 14.3372 21.4807 14.8691 21.4115 15.395C21.3595 15.7894 21.1266 16.1929 20.6606 16.9999C20.1947 17.807 19.9617 18.2105 19.6461 18.4527C19.2253 18.7756 18.6934 18.9181 18.1675 18.8488C17.9275 18.8172 17.6841 18.7186 17.3484 18.5412C16.8549 18.2804 16.2648 18.2699 15.7815 18.549C15.2982 18.8281 15.0122 19.3443 14.9914 19.902C14.9772 20.2815 14.9409 20.5417 14.8482 20.7654C14.6452 21.2554 14.2559 21.6448 13.7658 21.8478C13.3983 22 12.9324 22 12.0005 22C11.0686 22 10.6027 22 10.2351 21.8478C9.74505 21.6448 9.35571 21.2554 9.15272 20.7654C9.06006 20.5417 9.0238 20.2815 9.0096 19.9021C8.98874 19.3443 8.70273 18.8281 8.21939 18.549C7.73605 18.27 7.14596 18.2804 6.65253 18.5412C6.31681 18.7186 6.07338 18.8173 5.83333 18.8489C5.30743 18.9181 4.77557 18.7756 4.35475 18.4527C4.03913 18.2106 3.80616 17.807 3.34022 17C2.87428 16.193 2.64131 15.7894 2.58938 15.395C2.52015 14.8691 2.66266 14.3373 2.98557 13.9165C3.13297 13.7244 3.34013 13.5629 3.66167 13.3608C4.13424 13.0639 4.43832 12.5581 4.43835 12C4.43838 11.4419 4.13429 10.936 3.66167 10.639C3.34019 10.437 3.13305 10.2756 2.98566 10.0835C2.66276 9.66266 2.52025 9.1308 2.58948 8.60491C2.64141 8.21048 2.87438 7.80697 3.34032 6.99993C3.80626 6.1929 4.03923 5.78938 4.35485 5.5472C4.77567 5.22429 5.30753 5.08178 5.83342 5.15102C6.07349 5.18262 6.31693 5.2813 6.65268 5.45876C7.14608 5.71954 7.73612 5.72996 8.21943 5.45093C8.70274 5.17189 8.98875 4.65568 9.0096 4.09799C9.02379 3.7185 9.06005 3.45834 9.15272 3.23463C9.35571 2.74458 9.74505 2.35523 10.2351 2.15224C10.6027 2 11.0686 2 12.0005 2Z",strokeLinecap:"round"}],refresh:[{tag:"path",d:"M3.67981 13L3.67981 11.3333C3.67981 6.73096 7.4402 3 12.0789 3C15.1178 3 17.7799 4.60136 19.2545 7M2 11.3333L3.67981 13L5.35962 11.3333",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20.3139 11V12.6667C20.3139 17.269 16.5391 21 11.8827 21C8.83213 21 6.15995 19.3986 4.67969 17M22.0001 12.6667L20.3139 11L18.6277 12.6667",strokeLinejoin:"round",strokeLinecap:"round"}],star:[{tag:"path",d:"M6.67589 7.62805L6.03954 7.77203C3.57986 8.32856 2.35002 8.60682 2.05742 9.54773C1.76482 10.4886 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19043 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62118 22.3417 7.77268 21.8115 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0248 12 20.0248C12.3469 20.0248 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8115 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.465 16.5776C18.393 15.8341 18.357 15.4624 18.4641 15.1177C18.5713 14.773 18.8096 14.4944 19.2861 13.9372L19.7199 13.4299C21.3968 11.4691 22.2352 10.4886 21.9426 9.54773C21.65 8.60682 20.4201 8.32856 17.9605 7.77203L17.3241 7.62805C16.6251 7.4699 16.2757 7.39083 15.9951 7.17781C15.7144 6.96479 15.5345 6.64193 15.1745 5.99623L14.8468 5.40837C13.5802 3.13612 12.9469 2 12 2C11.0531 2 10.4198 3.13613 9.15316 5.40838L8.82547 5.99623C8.46553 6.64194 8.28555 6.96479 8.00494 7.17781C7.72433 7.39083 7.37485 7.4699 6.67589 7.62805Z",strokeLinecap:"round"}],trash:[{tag:"path",d:"M20.5001 6H3.5",strokeLinecap:"round"},{tag:"path",d:"M18.8332 8.5L18.3732 15.3991C18.1962 18.054 18.1077 19.3815 17.2427 20.1907C16.3777 21 15.0473 21 12.3865 21H11.6132C8.95235 21 7.62195 21 6.75694 20.1907C5.89194 19.3815 5.80344 18.054 5.62644 15.3991L5.1665 8.5",strokeLinecap:"round"},{tag:"path",d:"M9.5 11L10 16",strokeLinecap:"round"},{tag:"path",d:"M14.5 11L14 16",strokeLinecap:"round"},{tag:"path",d:"M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571L8.57143 4.2857C8.65431 4.03708 8.69575 3.91275 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697L15.5258 4.57733C15.5433 4.63004 15.5522 4.65656 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6",strokeLinecap:"round"}],close:[{tag:"path",d:"M19.0068 5L5.00684 19",strokeLinecap:"round"},{tag:"path",d:"M19 19L5 5",strokeLinecap:"round"}],back:[{tag:"path",d:"M15 5L9 12L15 19",strokeLinejoin:"round",strokeLinecap:"round"}],right:[{tag:"path",d:"M9 5L15 12L9 19",strokeLinejoin:"round",strokeLinecap:"round"}],down:[{tag:"path",d:"M19 9L12 15L5 9",strokeLinejoin:"round",strokeLinecap:"round"}],external:[{tag:"path",d:"M13 11L22 2M22 7.34375V2H16.6562",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2",strokeLinecap:"round"}],link:[{tag:"path",d:"M10.0464 14C8.54044 12.4882 8.67609 9.90087 10.3494 8.22108L15.197 3.35462C16.8703 1.67483 19.4476 1.53865 20.9536 3.05046C22.4596 4.56228 22.3239 7.14956 20.6506 8.82935L18.2268 11.2626",strokeLinecap:"round"},{tag:"path",d:"M13.9536 10C15.4596 11.5118 15.3239 14.0991 13.6506 15.7789L11.2268 18.2121L8.80299 20.6454C7.12969 22.3252 4.55237 22.4613 3.0464 20.9495C1.54043 19.4377 1.67609 16.8504 3.34939 15.1706L5.77323 12.7373",strokeLinecap:"round"}],hash:[{tag:"path",d:"M10 3L5 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M19 3L14 21",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M22 9H4",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M20 16H2",strokeLinejoin:"round",strokeLinecap:"round"}],copy:[{tag:"path",d:"M12 22H15C17.8284 22 19.2426 22 20.1213 21.1213C21 20.2426 21 18.8284 21 16V11C21 8.17157 21 6.75736 20.1213 5.87868C19.2426 5 17.8284 5 15 5H12C9.17157 5 7.75736 5 6.87868 5.87868C6 6.75736 6 8.17157 6 11V16C6 18.8284 6 20.2426 6.87868 21.1213C7.75736 22 9.17157 22 12 22Z",strokeLinecap:"round"},{tag:"path",d:"M6 19C4.34315 19 3 17.6569 3 16V10C3 6.22876 3 4.34315 4.17157 3.17157C5.34315 2 7.22876 2 11 2H15C16.6569 2 18 3.34315 18 5",strokeLinecap:"round"}],download:[{tag:"path",d:"M17 9.00195C19.175 9.01406 20.3529 9.11051 21.1213 9.8789C22 10.7576 22 12.1718 22 15.0002V16.0002C22 18.8286 22 20.2429 21.1213 21.1215C20.2426 22.0002 18.8284 22.0002 16 22.0002H16H8C5.17157 22.0002 3.75736 22.0002 2.87868 21.1215C2 20.2429 2 18.8286 2 16.0002V15.0002C2 12.1718 2 10.7576 2.87868 9.87889C3.64706 9.11051 4.82497 9.01406 7 9.00195",strokeLinecap:"round"},{tag:"path",d:"M12 2L12 15M15 11.5L12 15L9 11.5",strokeLinejoin:"round",strokeLinecap:"round"}],send:[{tag:"path",d:"M12 20L12 4M6 10L12 4L18 10",strokeLinejoin:"round",strokeLinecap:"round"}],stop:[{tag:"path",d:"M12 22C7.28595 22 4.92893 22 3.46447 20.5355C2 19.0711 2 16.714 2 12C2 7.28595 2 4.92893 3.46447 3.46447C4.92893 2 7.28595 2 12 2C16.714 2 19.0711 2 20.5355 3.46447C22 4.92893 22 7.28595 22 12C22 16.714 22 19.0711 20.5355 20.5355C19.0711 22 16.714 22 12 22Z",strokeLinecap:"round"}],translate:[{tag:"path",d:"M12.7895 17.667L11.5263 21M12.7895 17.667H19.7368M12.7895 17.667L14.01 14.446M19.7368 17.667L21 21M19.7368 17.667L17.5314 11.847C17.3389 11.339 16.8316 11 16.2632 11C15.6948 11 15.1874 11.339 14.9949 11.847L14.01 14.446M14.01 14.446C12.5485 14.189 10.45 13.047 8.632 11.601M8.632 11.601C6.6549 13.247 4.4429 14.5 3 14.5M8.632 11.601C7.1993 10.461 5.9408 9.133 5.3056 7.9M8.632 11.601C10.5068 10.039 13 7.756 13 5.199M13 5.199C11.7779 5.338 10.0814 5.5 8.7895 5.5C6.5192 5.5 3 5 3 5M13 5.199C13.9254 5.093 14.5789 5 14.5789 5M8.2632 3H9.3158",strokeLinecap:"round"}],wrap:[{tag:"path",d:"M5 6H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 10H14",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 14H19",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M5 18H14",strokeLinejoin:"round",strokeLinecap:"round"}],patch:[{tag:"path",d:"M11 15H9M9 15L7 15M9 15L9 13M9 15L9 17",strokeLinecap:"round"},{tag:"path",d:"M13 2.2627V5.0003C13 7.35732 13 8.53583 13.7322 9.26806C14.4645 10.0003 15.643 10.0003 18 10.0003H21.58",strokeLinecap:"round"},{tag:"path",d:"M3.17139 3.17157C4.34296 2 6.23851 2 10.0296 2C11.5546 2 12.3173 2.00011 13.0093 2.26562C13.7012 2.53114 14.2651 3.03857 15.3929 4.05365L19.3516 7.61621C20.6558 8.78998 21.3078 9.3774 21.6538 10.1543C21.9998 10.9312 22 11.8079 22 13.5625V14C22 17.7712 22 19.6566 20.8284 20.8281C19.6569 21.9997 17.7712 22 14 22L9.9969 21.9997C6.22761 21.9997 4.34284 21.9997 3.17157 20.8284C2 19.6569 2 17.7712 2 14V9.9982C2 6.22817 2 4.34296 3.17139 3.17157Z",strokeLinejoin:"round",strokeLinecap:"round"}],raw:[{tag:"path",d:"M17 7.82959L18.6965 9.35641C20.239 10.7447 21.0103 11.4389 21.0103 12.3296C21.0103 13.2203 20.239 13.9145 18.6965 15.3028L17 16.8296",strokeLinecap:"round"},{tag:"path",d:"M13.9863 5L11.9995 12.4149L10.0127 19.8297",strokeLinecap:"round"},{tag:"path",d:"M6.99956 7.82959L5.30309 9.35641C3.76054 10.7447 2.98926 11.4389 2.98926 12.3296C2.98926 13.2203 3.76054 13.9145 5.30309 15.3028L6.99956 16.8296",strokeLinecap:"round"}],envelope:[{tag:"path",d:"M10 20H14C17.7712 20 19.6569 20 20.8284 18.8284C22 17.6569 22 15.7712 22 12C22 8.22876 22 6.34315 20.8284 5.17157C19.6569 4 17.7712 4 14 4H10C6.22876 4 4.34315 4 3.17157 5.17157C2 6.34315 2 8.22876 2 12C2 15.7712 2 17.6569 3.17157 18.8284C4.34315 20 6.22876 20 10 20Z",strokeLinecap:"round"},{tag:"path",d:"M6 8L8.1589 9.79908C9.99553 11.3296 10.9139 12.0949 12 12.0949C13.0861 12.0949 14.0045 11.3296 15.8411 9.79908L18 8",strokeLinecap:"round"}],diff:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 18.9999L7.68619 18.9959C6.81417 18.9959 6.2515 18.6221 5.9857 18.3894L5.98567 18.3893C5.87362 18.2912 5.8176 18.2422 5.79572 18.2205C5.77383 18.1988 5.72359 18.1425 5.6231 18.0299C5.38535 17.7634 5.00032 17.1957 5.00032 16.3142L5 7.99994M9 15.9999L12 18.9999L9 21.9999",strokeLinejoin:"round",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],more:[{tag:"circle",cx:5,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:12,cy:12,r:2,fill:"currentColor",stroke:"none"},{tag:"circle",cx:19,cy:12,r:2,fill:"currentColor",stroke:"none"}],files:[{tag:"path",d:"M18 10L13 10",strokeLinecap:"round"},{tag:"path",d:"M19.9998 6.23751C19.9989 5.94017 19.9946 5.76263 19.9743 5.60842C19.7971 4.26222 18.7378 3.2029 17.3916 3.02567C17.1966 3 16.9644 3 16.5 3H10",strokeLinecap:"round"},{tag:"path",d:"M11 4L10.4497 3.44975C10.1763 3.17633 10.0396 3.03961 9.89594 2.92051C9.27652 2.40704 8.51665 2.09229 7.71557 2.01738C7.52976 2 7.33642 2 6.94975 2C6.06722 2 5.62595 2 5.25839 2.06935C3.64031 2.37464 2.37464 3.64031 2.06935 5.25839C2 5.62595 2 6.06722 2 6.94975V14C2 17.7712 2 19.6569 3.17157 20.8284C4.34315 22 6.22876 22 10 22H14C17.7712 22 19.6569 22 20.8284 20.8284C22 19.6569 22 17.7712 22 14V11.7979C22 9.16554 22 7.84935 21.2305 6.99383C21.1598 6.91514 21.0849 6.84024 21.0062 6.76946C20.7288 6.52002 20.4031 6.35144 19.9998 6.23751C19.159 6 17.9811 6 16.2021 6H15.8284C14.6747 6 14.0979 6 13.5604 5.84678C13.2651 5.7626 12.9804 5.64471 12.7121 5.49543C12.2237 5.22367 11.8158 4.81578 11 4Z",strokeLinecap:"round"}],versions:[{tag:"path",d:"M19.0063 8C19.0063 11.8902 17.8847 14.6079 16 16.0354",strokeLinecap:"round"},{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M22 5C22 6.65686 20.6569 8 19 8C17.3431 8 16 6.65686 16 5C16 3.34315 17.3431 2 19 2C20.6569 2 22 3.34315 22 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.0354C8 20.6923 6.65685 22.0354 5 22.0354C3.34315 22.0354 2 20.6923 2 19.0354C2 17.3785 3.34315 16.0354 5 16.0354C6.65685 16.0354 8 17.3785 8 19.0354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.0039L5 7.99999",strokeLinecap:"round"},{tag:"path",d:"M12 22L12 2",strokeLinecap:"round"}],idea:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12 17V15",strokeLinecap:"round"},{tag:"path",d:"M13.7324 14C13.3866 14.5978 12.7403 15 12 15C11.2597 15 10.6134 14.5978 10.2676 14",strokeLinecap:"round"}],ideaOn:[{tag:"path",d:"M14.5 19.5H9.5M14.5 19.5C14.5 18.7865 14.5 18.4297 14.5381 18.193C14.6609 17.4296 14.6824 17.3815 15.1692 16.7807C15.3201 16.5945 15.8805 16.0927 17.0012 15.0892C18.5349 13.7159 19.5 11.7206 19.5 9.5C19.5 5.35786 16.1421 2 12 2C7.85786 2 4.5 5.35786 4.5 9.5C4.5 11.7206 5.4651 13.7159 6.99876 15.0892C8.11945 16.0927 8.67987 16.5945 8.83082 16.7807C9.31762 17.3815 9.3391 17.4296 9.46192 18.193C9.5 18.4297 9.5 18.7865 9.5 19.5M14.5 19.5C14.5 20.4346 14.5 20.9019 14.299 21.25C14.1674 21.478 13.978 21.6674 13.75 21.799C13.4019 22 12.9346 22 12 22C11.0654 22 10.5981 22 10.25 21.799C10.022 21.6674 9.83261 21.478 9.70096 21.25C9.5 20.9019 9.5 20.4346 9.5 19.5",strokeLinecap:"round"},{tag:"path",d:"M12.7855 8.5L10.6426 11.5H13.6426L11.4998 14.5",strokeLinejoin:"round",strokeLinecap:"round"}],reply:[{tag:"path",d:"M9.5 7L4.5 12L9.5 17M4.5 12L14.5 12C16.1667 12 19.5 11 19.5 7",strokeLinejoin:"round",strokeLinecap:"round"}],question:[{tag:"circle",cx:12,cy:12,r:10},{tag:"path",d:"M10.125 8.875C10.125 7.83947 10.9645 7 12 7C13.0355 7 13.875 7.83947 13.875 8.875C13.875 9.56245 13.505 10.1635 12.9534 10.4899C12.478 10.7711 12 11.1977 12 11.75V13",strokeLinecap:"round"},{tag:"path",d:"M12 16H12.0001",strokeLinejoin:"round",strokeLinecap:"round"}],chat:[{tag:"path",d:"M22 12C22 17.5228 17.5228 22 12 22C10.4003 22 8.88837 21.6244 7.54753 20.9565C7.19121 20.7791 6.78393 20.72 6.39939 20.8229L4.17335 21.4185C3.20701 21.677 2.32295 20.793 2.58151 19.8267L3.17712 17.6006C3.28001 17.2161 3.22094 16.8088 3.04346 16.4525C2.37562 15.1116 2 13.5997 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z",strokeLinecap:"round"},{tag:"path",d:"M8 10.5H16",strokeLinecap:"round"},{tag:"path",d:"M8 14H13.5",strokeLinecap:"round"}],merge:[{tag:"path",d:"M8 5C8 6.65685 6.65685 8 5 8C3.34315 8 2 6.65685 2 5C2 3.34315 3.34315 2 5 2C6.65685 2 8 3.34315 8 5Z",strokeLinecap:"round"},{tag:"path",d:"M8 19.7354C8 21.3923 6.65685 22.7354 5 22.7354C3.34315 22.7354 2 21.3923 2 19.7354C2 18.0786 3.34315 16.7354 5 16.7354C6.65685 16.7354 8 18.0786 8 19.7354Z",strokeLinecap:"round"},{tag:"path",d:"M5 16.7354L5 8",strokeLinecap:"round"},{tag:"path",d:"M22 19.0039C22 20.6608 20.6569 22.0039 19 22.0039C17.3431 22.0039 16 20.6608 16 19.0039C16 17.3471 17.3431 16.0039 19 16.0039C20.6569 16.0039 22 17.3471 22 19.0039Z",strokeLinecap:"round"},{tag:"path",d:"M12 5L16.3138 5.00405C17.1858 5.00405 17.7485 5.37787 18.0143 5.61058L18.0143 5.61061C18.1264 5.70871 18.1824 5.75776 18.2043 5.77944C18.2262 5.80112 18.2764 5.85744 18.3769 5.97008C18.6146 6.23656 18.9997 6.80422 18.9997 7.68575L19 16M15 8L12 5L15 2",strokeLinejoin:"round",strokeLinecap:"round"}],check:[{tag:"path",d:"M5 13L9 17L19 7",strokeLinejoin:"round",strokeLinecap:"round"}],bug:[{tag:"path",d:"M19 11.9375V15C19 18.866 15.866 22 12 22C8.13401 22 5 18.866 5 15V11.9375C5 9.76288 6.76288 8 8.9375 8H15.0625C17.2371 8 19 9.76288 19 11.9375Z",strokeLinecap:"round"},{tag:"path",d:"M16.5 8.27065V7.5C16.5 5.01472 14.4853 3 12 3C9.51472 3 7.5 5.01472 7.5 7.5V8.27065",strokeLinecap:"round"},{tag:"path",d:"M19 14H22",strokeLinecap:"round"},{tag:"path",d:"M5 14H2",strokeLinecap:"round"},{tag:"path",d:"M14.29 3.62571L16.9996 2",strokeLinecap:"round"},{tag:"path",d:"M9.70996 3.62569L7.00047 2",strokeLinecap:"round"},{tag:"path",d:"M17.7998 18.9202L20.4997 20.0002",strokeLinecap:"round"},{tag:"path",d:"M17.7803 9.08786L20.5004 7.99981",strokeLinecap:"round"},{tag:"path",d:"M6.2002 18.9203L3.50036 20.0002",strokeLinecap:"round"},{tag:"path",d:"M12 22V15",strokeLinecap:"round"},{tag:"path",d:"M6.2207 9.08781L3.50067 7.9998",strokeLinecap:"round"}],robot:[{tag:"path",d:"M19.9458 12.5732C20.5207 12.6331 20.9393 12.7418 21.268 12.9391C22.0003 13.3784 22.0003 14.0855 22.0003 15.4997C22.0003 16.9139 22.0003 17.621 21.268 18.0604C20.9393 18.2576 20.5207 18.3663 19.9458 18.4262",strokeLinecap:"round"},{tag:"path",d:"M4.05448 18.4262C3.47962 18.3663 3.06096 18.2576 2.73223 18.0604C2 17.621 2 16.9139 2 15.4997C2 14.0855 2 13.3784 2.73223 12.9391C3.06096 12.7418 3.47962 12.6331 4.05448 12.5732",strokeLinecap:"round"},{tag:"path",d:"M10.4 22H13.6C16.617 22 18.1255 22 19.0627 21.0481C19.6369 20.4649 19.8594 19.664 19.9455 18.4265C20 17.644 20 16.6869 20 15.5C20 14.3131 20 13.356 19.9455 12.5735C19.8594 11.336 19.6369 10.5351 19.0627 9.9519C18.1255 9 16.617 9 13.6 9H10.4C7.38301 9 5.87452 9 4.93726 9.9519C4.36306 10.5351 4.14064 11.336 4.05448 12.5735C4 13.356 4 14.3131 4 15.5C4 16.6869 4 17.644 4.05448 18.4265C4.14064 19.664 4.36306 20.4649 4.93726 21.0481C5.87452 22 7.38301 22 10.4 22Z",strokeLinecap:"round"},{tag:"circle",cx:12,cy:3.5,r:1.5},{tag:"path",d:"M12 5V9",strokeLinecap:"round"},{tag:"path",d:"M9 18C9.85038 18.6303 10.8846 19 12 19C13.1154 19 14.1496 18.6303 15 18",strokeLinecap:"round"},{tag:"path",d:"M15.5 13.5C15.5 14.0523 15.2761 14.5 15 14.5C14.7239 14.5 14.5 14.0523 14.5 13.5C14.5 12.9477 14.7239 12.5 15 12.5C15.2761 12.5 15.5 12.9477 15.5 13.5Z",strokeLinecap:"round",strokeWidth:1},{tag:"ellipse",cx:9,cy:13.5,rx:.5,ry:1,strokeWidth:1}],unified:[{tag:"path",d:"M3 15.333L21 15.333",strokeLinecap:"round"},{tag:"path",d:"M3 8.6665L21 8.6665",strokeLinecap:"round"},{tag:"path",d:"M3 10L3 14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22L13 22C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14L21 10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2L11 2C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10Z",strokeLinecap:"round"}],split:[{tag:"path",d:"M12 21L12 3",strokeLinecap:"round"},{tag:"path",d:"M10 21H14C17.7712 21 19.6569 21 20.8284 19.8284C22 18.6569 22 16.7712 22 13V11C22 7.22876 22 5.34315 20.8284 4.17157C19.6569 3 17.7712 3 14 3H10C6.22876 3 4.34315 3 3.17157 4.17157C2 5.34315 2 7.22876 2 11V13C2 16.7712 2 18.6569 3.17157 19.8284C4.34315 21 6.22876 21 10 21Z",strokeLinecap:"round"}],dense:[{tag:"path",d:"M20 7L4 7",strokeLinecap:"round"},{tag:"path",d:"M15 12L4 12",strokeLinecap:"round"},{tag:"path",d:"M9 17H4",strokeLinecap:"round"}],detailed:[{tag:"path",d:"M11 22H13C16.7712 22 18.6569 22 19.8284 20.8284C21 19.6569 21 17.7712 21 14V10C21 6.22876 21 4.34315 19.8284 3.17157C18.6569 2 16.7712 2 13 2H11C7.22876 2 5.34315 2 4.17157 3.17157C3 4.34315 3 6.22876 3 10V14C3 17.7712 3 19.6569 4.17157 20.8284C5.34315 22 7.22876 22 11 22Z",strokeLinecap:"round"},{tag:"path",d:"M8 12H16",strokeLinecap:"round"},{tag:"path",d:"M8 8H16",strokeLinecap:"round"},{tag:"path",d:"M8 16H13",strokeLinecap:"round"}]};var ge=require("react/jsx-runtime");function W({name:r,size:t=16,filled:i=!1}){let a=Cn[r];return(0,ge.jsx)("svg",{"aria-hidden":"true",width:t,height:t,viewBox:"0 0 24 24",fill:i?"currentColor":"none",stroke:"currentColor",strokeWidth:1.5,strokeLinecap:"round",children:a.map((e,n)=>e.tag==="circle"?(0,ge.jsx)("circle",{cx:e.cx,cy:e.cy,r:e.r,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):e.tag==="ellipse"?(0,ge.jsx)("ellipse",{cx:e.cx,cy:e.cy,rx:e.rx,ry:e.ry,fill:e.fill,stroke:e.stroke,strokeWidth:e.strokeWidth},n):(0,ge.jsx)("path",{d:e.d,fill:e.fill,stroke:e.stroke,strokeLinejoin:e.strokeLinejoin,strokeLinecap:e.strokeLinecap,strokeWidth:e.strokeWidth},n))})}function He({children:r,title:t}){return(0,ge.jsxs)("summary",{className:"kp-disclosure",title:t,children:[(0,ge.jsx)("span",{className:"kp-chevron","aria-hidden":"true",children:(0,ge.jsx)(W,{name:"right",size:15})}),r]})}function Ht({expanded:r,onClick:t,children:i}){return(0,ge.jsx)("button",{type:"button",className:"kp-disclosure-action","aria-expanded":r,onClick:t,children:(0,ge.jsxs)("span",{className:"kp-disclosure-label",children:[(0,ge.jsx)(W,{name:"right",size:13}),i]})})}function ht({open:r,children:t}){let i=(0,yt.useRef)(null),[a,e]=(0,yt.useState)(r);return(0,yt.useLayoutEffect)(()=>{let n=i.current;if(n.inert=!r,r){e(!0);return}if(!a)return;let s=n.getAnimations?.()??[];if(!s.length){e(!1);return}let o=!1;return Promise.allSettled(s.map(d=>d.finished)).then(()=>{o||e(!1)}),()=>{o=!0}},[r,a]),(0,ge.jsx)("div",{ref:i,className:"kp-reveal","data-open":r,"aria-hidden":!r,children:(0,ge.jsx)("div",{children:(r||a)&&t})})}function ke({icon:r,label:t,className:i,onClick:a,active:e,expanded:n,disabled:s,count:o,type:d="button"}){return(0,ge.jsxs)("button",{type:d,className:"kp-tool"+(i?" "+i:""),"aria-label":o?t+" ("+o+")":t,title:o?t+" ("+o+")":t,"aria-pressed":e,"aria-expanded":n,disabled:s,onClick:a,children:[(0,ge.jsx)(W,{name:r,filled:r==="star"&&e}),o!==void 0&&o>0&&(0,ge.jsx)("small",{"aria-hidden":"true",children:o})]})}function qt({title:r,close:t,children:i}){let a=(0,yt.useRef)(null);return(0,yt.useEffect)(()=>{let e=a.current;return e.showModal(),()=>e.close()},[]),(0,ge.jsx)("dialog",{ref:a,className:"kp-dialog","aria-label":r,onCancel:t,onClick:e=>{e.target===a.current&&t()},children:(0,ge.jsxs)("div",{children:[(0,ge.jsxs)("header",{children:[(0,ge.jsx)("h2",{children:r}),(0,ge.jsx)(ke,{label:"\u5173\u95ED / Close",icon:"close",onClick:t})]}),i]})})}var br={patch:"patch",discuss:"chat",rfc:"question",pull:"merge",review:"check",ci:"robot",bug:"bug"};function Ut({type:r,t,version:i}){return(0,ge.jsxs)("span",{className:"kp-kind-label","data-kind":r,children:[(0,ge.jsx)(W,{name:br[r],size:13}),vr(r,t),i?" v"+i:""]})}function vr(r,t){switch(r){case"patch":return t("\u8865\u4E01","Patch");case"rfc":return t("\u5F81\u6C42\u610F\u89C1","RFC");case"pull":return t("\u5408\u5165\u8BF7\u6C42","Pull request");case"bug":return t("\u95EE\u9898\u62A5\u544A","Bug report");case"ci":return t("\u81EA\u52A8\u6D4B\u8BD5","CI");case"review":return t("\u8BC4\u5BA1","Review");default:return t("\u8BA8\u8BBA","Discussion")}}var yr={"provider/rate_limited":["\u5F52\u6863\u7AD9\u70B9\u9650\u6D41\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002","Archive is rate limiting requests. Try again later."],"provider/unsupported":["\u5F53\u524D\u6765\u6E90\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\u3002","The current source does not support this operation."],"provider/not_found":["\u5F52\u6863\u4E2D\u672A\u627E\u5230\u8BE5\u90AE\u4EF6\u3002","The mail was not found in the archive."],"provider/forbidden":["\u5F52\u6863\u7AD9\u70B9\u62D2\u7EDD\u4E86\u8BF7\u6C42\uFF08403\uFF09\u3002","The archive rejected the request (403)."],"provider/anubis":["\u5F52\u6863\u7AD9\u70B9\u8981\u6C42\u6D4F\u89C8\u5668\u9A8C\u8BC1\u3002","The archive requires browser verification."],"provider/network":["\u65E0\u6CD5\u8FDE\u63A5\u5F52\u6863\u7AD9\u70B9\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u3002","Cannot reach the archive. Check your network."],"provider/timeout":["\u5F52\u6863\u7AD9\u70B9\u54CD\u5E94\u8D85\u65F6\u3002","The archive request timed out."],"provider/http":["\u5F52\u6863\u7AD9\u70B9\u8FD4\u56DE\u9519\u8BEF\u3002","The archive returned an error."],"provider/parse":["\u5F52\u6863\u8FD4\u56DE\u7684\u5185\u5BB9\u65E0\u6CD5\u89E3\u6790\u3002","The archive returned unparseable content."],"provider/aborted":["\u8BF7\u6C42\u5DF2\u53D6\u6D88\u3002","Request canceled."],"ai/no-model":["\u5C1A\u672A\u914D\u7F6E AI \u6A21\u578B\uFF0C\u8BF7\u5728\u8BBE\u7F6E\u4E2D\u9009\u62E9\u6216\u8BBE\u7F6E DSH \u9ED8\u8BA4\u6A21\u578B\u3002","No AI model is configured. Select one in settings or set a DSH default model."],"ai/unavailable":["\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684 DSH \u6A21\u578B\u670D\u52A1\u3002","No DSH LLM service is available."],"ai/mail-not-found":["\u672C\u5730\u7F13\u5B58\u4E2D\u6CA1\u6709\u8FD9\u5C01\u90AE\u4EF6\u3002","This mail is not in the local cache."],"ai/model-error":["\u6A21\u578B\u8C03\u7528\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Model request failed. Please retry."],"ai/empty":["\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u5185\u5BB9\u3002","The model returned an empty reply."],"ai/aborted":["\u751F\u6210\u5DF2\u505C\u6B62\u3002","Generation stopped."],"ai/http":["AI \u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI request failed. Please retry."],"ai/stream":["AI \u8FDE\u63A5\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI connection interrupted. Please retry."],"ai/interrupted":["AI \u54CD\u5E94\u63D0\u524D\u7ED3\u675F\uFF0C\u8BF7\u91CD\u8BD5\u3002","AI response ended early. Please retry."],"lore-lens/http":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."],"lore-lens/rpc":["\u540E\u7AEF\u8BF7\u6C42\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002","Backend request failed. Please retry."]};function an(r,t,i){let a=r===void 0?void 0:yr[r];return a!==void 0?i?i(a[0],a[1]):a[1]:t}function ae(r,t){if(r instanceof wt){if(r.code==="lore-lens/network"){let i=r.detail??r.message;return t?t(`\u65E0\u6CD5\u8FDE\u63A5\u5185\u6838\u900F\u955C\u540E\u7AEF\uFF1A${i}`,`Cannot reach Lore Lens backend: ${i}`):r.message}return an(r.code,r.message,t)}return r instanceof Error?r.message:String(r)}function xr(r,t){if(!r)return;let i=r.replace(/^From:\s*[^<\n]*<[^>]+>\s*/i,"").replace(/^On [^\n]{1,200}? wrote:\s*/i,"").replace(/(?:^|\s)(?:Signed-off-by:|Reviewed-by:|Tested-by:|Acked-by:|Cc:|diff --git |---(?:\s|$))[\s\S]*/i,"").trim();if(i&&!i.startsWith(">")&&i.toLowerCase()!==t.toLowerCase())return i.length>240?i.slice(0,239).trimEnd()+"\u2026":i}function Ft(r){let t=r.kind==="topic"?r:r.summary,i=t.baseSubject||t.subject,a=xr(t.excerpt,i),e;if(r.kind==="topic"){let n=r.messages.find(s=>s.id===r.latestId);if(a&&n?.inReplyTo&&n.id!==r.rootId&&n.excerpt===t.excerpt&&(e="reply"),!a){let s=r.parts?.find(o=>!o.isCover&&o.baseSubject&&o.baseSubject!==i);s&&(a=s.baseSubject,e="part")}}return{activity:r.activity,preview:a,previewSource:e,filePath:t.files?.[0],fileCountLabel:r.kind==="topic"&&!r.fileCount&&r.files?.length===40?"40+":String(r.kind==="topic"&&r.fileCount||t.files?.length||0),additions:t.additions,deletions:t.deletions,authorEmail:t.fromEmail,memberIds:r.kind==="topic"?r.memberIds??[...new Set([r.rootId,...r.messages.map(n=>n.id),...(r.parts??[]).map(n=>n.id)])]:[r.summary.id],matchId:r.kind==="topic"?r.latestId:r.summary.id,lastAuthor:r.kind==="topic"&&r.latestId!==r.rootId?r.messages.find(n=>n.id===r.latestId)?.fromName:void 0,favorite:r.favorite,key:r.kind==="topic"?r.key:r.summary.id,id:r.kind==="topic"?r.rootId:r.summary.id,list:t.list,title:i,author:t.fromName||t.fromEmail,date:t.date,type:t.type,version:t.patchVersion,parts:t.patchTotal,replies:r.replyCount}}function Ln(r){return{rows:r.items.map(Ft),cursor:r.nextCursor,hasMore:r.hasMore,pending:r.pendingNew,olderError:r.olderError}}function on(r){let t=i=>String(i).padStart(2,"0");return`${r.getFullYear()}-${t(r.getMonth()+1)}-${t(r.getDate())}`}function Mn(r,t){let i=on(r),a=new Date(r);a.setDate(a.getDate()-1);let e=on(a),n=new Intl.DateTimeFormat(t,{hour:"2-digit",minute:"2-digit",hourCycle:"h23"});return s=>{let o=new Date(s);if(!s||!Number.isFinite(o.getTime()))return{heading:"\u2014",label:"\u2014",full:"\u2014",iso:void 0};let d=on(o),l=d===i?t==="zh"?"\u4ECA\u5929":"Today":d===e?t==="zh"?"\u6628\u5929":"Yesterday":d,u=n.format(o);return{heading:l,label:d===i||d===e?l+" "+u:d,full:d+" "+u,iso:o.toISOString()}}}function Bt(r,t,i){return Math.round(Math.max(t,Math.min(r,i)))}function Sn(r,t,i,a,e){let n=Math.max(0,r-30),o=r<=730||n<600+(t?0:240),d=i&&!o,l=Math.max(240,Math.min(520,n-360-(d?240:0))),u=Bt(a??r*.31,240,l),h=n-(t?0:u),f=Math.max(240,Math.min(480,h-360)),g=Bt(e??h*.32,240,f);return{inbox:u,ai:g,overlay:o,aiMax:f,inboxMax:d?Math.min(l,n-360-g):l}}var Qt=require("react");var Tn=require("react/jsx-runtime");function sn({label:r,size:t,min:i,max:a,reverse:e=!1,resize:n,dragging:s}){let o=(0,Qt.useRef)();(0,Qt.useEffect)(()=>()=>{o.current&&s(!1)},[s]);function d(){let l=o.current;l&&(o.current=void 0,n(l.last,!0),s(!1))}return(0,Tn.jsx)("div",{className:"kp-divider",role:"separator","aria-label":r,title:r,tabIndex:0,"aria-orientation":"vertical","aria-valuemin":i,"aria-valuemax":a,"aria-valuenow":t,"aria-valuetext":t+" px",onDoubleClick:()=>n(void 0,!0),onPointerDown:l=>{!l.isPrimary||l.button!==0||(l.preventDefault(),l.currentTarget.focus({preventScroll:!0}),l.currentTarget.setPointerCapture(l.pointerId),o.current={id:l.pointerId,x:l.clientX,start:t,last:t},s(!0))},onPointerMove:l=>{let u=o.current;!u||u.id!==l.pointerId||(u.last=Bt(u.start+(e?-1:1)*(l.clientX-u.x),i,a),n(u.last,!1))},onPointerUp:l=>{o.current?.id===l.pointerId&&d()},onLostPointerCapture:d,onKeyDown:l=>{let u=l.shiftKey?32:12,h=e?-1:1,f;if(l.key==="Home")f=i;else if(l.key==="End")f=a;else if(l.key==="ArrowLeft")f=t-u*h;else if(l.key==="ArrowRight")f=t+u*h;else return;l.preventDefault(),n(Bt(f,i,a),!0)}})}var Yt=require("react");function Nn(){let r,t=!1,i=0,a=!1,e=-1/0;function n(o){t=o.scrollTop<=1,i=0,r=void 0,a=!1}function s(o,d,l){if(!o||a||d.clientHeight<=0)return;let u=o<0?"newer":"older";if(r!==u&&(i=0),r=u,i=(u==="newer"?t&&d.scrollTop<=1:d.scrollTop+d.clientHeight>=d.scrollHeight-1)?i+Math.abs(o):0,!(i<l))return a=!0,u}return{beginTouch(o){n(o),e=-1/0},touch(o,d){return s(o,d,42)},wheel(o,d,l){let u=o<0?"newer":"older";return(l-e>180||r&&r!==u)&&n(d),e=l,s(o,d,24)}}}function Rn(r,t,i){let a=(0,Yt.useRef)(i);a.current=i,(0,Yt.useEffect)(()=>{let e=r.current;if(!e)return;let n=Nn(),s;function o(g){if(g.ctrlKey||g.shiftKey||!g.deltaY||Math.abs(g.deltaX)>=Math.abs(g.deltaY))return;let y=g.deltaMode===1?16:g.deltaMode===2?e.clientHeight:1,C=n.wheel(g.deltaY*y,e,g.timeStamp);C&&a.current(C)}function d(g){let y=g.touches[0];s=g.touches.length===1?{id:y.identifier,x:y.clientX,y:y.clientY,lastY:y.clientY}:void 0,s&&n.beginTouch(e)}function l(g){if(!s||!g||g.identifier!==s.id)return;let y=s.lastY-g.clientY;if(s.lastY=g.clientY,Math.abs(g.clientX-s.x)>Math.abs(g.clientY-s.y))return;let C=n.touch(y,e);C&&a.current(C)}function u(g){if(g.touches.length!==1){s=void 0;return}l(g.touches[0])}function h(g){l(g.changedTouches[0]),s=void 0}function f(){s=void 0}return e.addEventListener("wheel",o,{passive:!0}),e.addEventListener("touchstart",d,{passive:!0}),e.addEventListener("touchmove",u,{passive:!0}),e.addEventListener("touchend",h,{passive:!0}),e.addEventListener("touchcancel",f),()=>{e.removeEventListener("wheel",o),e.removeEventListener("touchstart",d),e.removeEventListener("touchmove",u),e.removeEventListener("touchend",h),e.removeEventListener("touchcancel",f)}},[r,t])}function Gt(r){return r==="favorite"||r==="patch"||r==="unread"?r:"all"}var $=require("react");var In="lore-lens/",Cr="kernel-post/";function tt(r,t){try{let i=localStorage.getItem(In+r)??localStorage.getItem(Cr+r);return i===null?t:JSON.parse(i)??t}catch{return t}}function $e(r,t){try{localStorage.setItem(In+r,JSON.stringify(t))}catch{}}function Zt(r,t){return[(r.baseSubject||r.id).replace(/[^\p{L}\p{N}._-]+/gu,"-").replace(/^-+|-+$/g,"").slice(0,85)||"message",r.patchVersion&&"v"+r.patchVersion,r.patchIndex!==void 0&&String(r.patchIndex).padStart(2,"0")].filter(Boolean).join("-")+"."+t}function Wt(r){let t={text:r,author:"",type:"",since:""};if(/[()]|\b(?:AND|NOT|OR)\b/.test(r))return t;let i=[];for(let a of r.match(/(?:[^\s"]+|"[^"]*")+/g)??[]){let e=/^(author|type|since):(?:"([^"]+)"|([^"\s]+))$/.exec(a);if(e){let n=e[1],s=e[2]??e[3];if(!t[n]&&(n==="author"||(n==="since"?["1d","7d","30d"]:["patch","rfc","pull","discuss","bug","ci","review"]).includes(s))){t[n]=s;continue}}i.push(a)}return t.text=i.join(" "),t}function Jt(r){let t=[r.author.trim()&&'author:"'+r.author.trim().replace(/"/g,"")+'"',r.type&&"type:"+r.type,r.since&&"since:"+r.since].filter(Boolean);return[t.length&&/\bOR\b/i.test(r.text)?"("+r.text+")":r.text,...t].filter(Boolean).join(" ").trim()}function Lr(r){let t={...r,...tt("view/"+r.id,{})};return{...t,query:t.query,readFilter:Gt(t.readFilter)}}function Ot(r){return r.filter(t=>!t.builtin).map(Lr)}function Xt(r){re("ui.save",r).catch(()=>{})}function Pn(r,t=ae){let[i,a]=(0,$.useState)(r.settings),[e,n]=(0,$.useState)(r.ui.selectedList||""),[s,o]=(0,$.useState)(Gt(r.ui.readFilter)),[d,l]=(0,$.useState)(r.ui.searchQuery||""),[u,h]=(0,$.useState)(d),[f,g]=(0,$.useState)(r.ui.listMode||i.listMode),[y,C]=(0,$.useState)(r.ui.compact===!0),[D,R]=(0,$.useState)(()=>({favorite:r.flags.favorite??{},read:r.flags.read??{}})),[L,j]=(0,$.useState)([]),[O]=(0,$.useState)(()=>tt("reading",void 0)),[M,E]=(0,$.useState)(O?.row),[I,c]=(0,$.useState)(r.ui.diffMode||r.settings.diffMode),[k,P]=(0,$.useState)(Ot(r.views)),[x,A]=(0,$.useState)(r.sync),[F,T]=(0,$.useState)({}),[Q,Z]=(0,$.useState)({}),[m,q]=(0,$.useState)("list"),fe=(0,$.useRef)(),oe=(0,$.useRef)(new Map),Ye=(0,$.useRef)(L);Ye.current=L;let Me=(0,$.useRef)(!0),[Se,_e]=(0,$.useState)(0),[Te,Fe]=(0,$.useState)(!1),[Ee,Ge]=(0,$.useState)(!1),[at,pt]=(0,$.useState)(""),[ut,we]=(0,$.useState)(""),[Ae,se]=(0,$.useState)(""),[le,me]=(0,$.useState)([]),[z,G]=(0,$.useState)(!1),[ue,ne]=(0,$.useState)(r.sync.pendingNew),[Ke,Ze]=(0,$.useState)(r.sync.lastSyncAt),[Be,St]=(0,$.useState)(!1),[gt,ze]=(0,$.useState)(!1),kt=(0,$.useRef)(),he=(0,$.useRef)(r.ui.selectedId),Ue=(0,$.useRef)(),Ne=(0,$.useRef)(),it=(0,$.useRef)(),Je=(0,$.useRef)(),bt=(0,$.useRef)(),Re=(0,$.useRef)(!0),pe=JSON.stringify([e,d,f,s]),We=(0,$.useRef)(pe);We.current=pe,(0,$.useEffect)(()=>{let U=setTimeout(()=>l(u.trim()),240);return()=>clearTimeout(U)},[u]);let Tt=U=>{h(U),l(U.trim())};(0,$.useEffect)(()=>{Xt({selectedList:e,searchQuery:d,readFilter:s,listMode:f,compact:y})},[e,d,s,f,y]);let lt=(0,$.useCallback)(async(U=!1,J=!1)=>{if(U&&(it.current||Ne.current||!kt.current))return;it.current?.abort();let _=new AbortController;it.current=_,Fe(!0),we("");try{async function w(De,ct){let Xe=await re("list.query",{projection:"reader-v3",list:e,query:d,mode:f,readFilter:s,limit:i.pageSize,cursor:De,loadOlder:ct,includeNew:!1},_.signal);return"rows"in Xe?Xe:Ln(Xe)}let N=await w(U?kt.current:null,U);if(_.signal.aborted||We.current!==pe)return;let Y=oe.current.get(pe),je=[...N.rows],de=J&&Y?.rows[0],Oe=new Set;for(;de&&N.cursor&&N.rows.length&&!Oe.has(N.cursor);){let De=N.rows[N.rows.length-1];if(De.date<de.date||De.date===de.date&&De.key.localeCompare(de.key)>=0)break;if(Oe.add(N.cursor),N=await w(N.cursor,!1),_.signal.aborted||We.current!==pe)return;je.push(...N.rows)}let Rt=Y?.rows??[],It=J&&Rt.length>0,_t=new Map((U||It?Rt:[]).map(De=>[De.key,De]));for(let De of je)_t.set(De.key,De);let zt=[..._t.values()].sort((De,ct)=>ct.date-De.date||De.key.localeCompare(ct.key));if(U&&!je.length&&N.olderError)return q("older"),we(N.olderError),!1;let nn=It?Y?.cursor:N.cursor,gn=It?Y.more:N.hasMore&&!!nn;if(kt.current=nn,oe.current.set(pe,{rows:zt,cursor:nn,more:gn}),oe.current.size>12&&oe.current.delete(oe.current.keys().next().value),j(zt),pt(pe),Ge(gn),ne(N.pending),Me.current){Me.current=!1;let De=he.current;if(!O?.row&&De&&!zt.some(ct=>ct.id===De)){let ct=await re("mail.get",{id:De,fetch:!1},_.signal);if(!_.signal.aborted&&ct.mail){let Xe=ct.summary;E(rr=>rr??{key:Xe.id,id:Xe.id,list:Xe.list,title:Xe.baseSubject,author:Xe.fromName,date:Xe.date,type:Xe.type,replies:0})}}else!O?.row&&!d&&s==="all"&&E(ct=>ct??zt.find(Xe=>Xe.id===De)??zt[0])}return!0}catch(w){_.signal.aborted||(q(U?"older":"list"),we(t(w)))}finally{it.current===_&&(it.current=void 0,Fe(!1))}},[e,d,s,f,i.pageSize,i.hideBots,pe,O,t]);(0,$.useEffect)(()=>{Ne.current?.abort(),Ne.current=void 0;let U=oe.current.get(pe);j(U?.rows??[]),pt(U?pe:""),Ge(U?.more??!1),kt.current=U?.cursor,Je.current?.abort(),Je.current=void 0,Z({}),St(!1),ze(!1)},[pe]),(0,$.useEffect)(()=>(lt(!1,!!oe.current.get(pe)),()=>it.current?.abort()),[lt,Se]),(0,$.useEffect)(()=>{M&&Xt({selectedId:M.id})},[M?.id]);let xt=e?[e]:i.watchedLists;async function Nt(U=!1){if(!d||Je.current)return;let J=new AbortController;Je.current=J,St(!0),we("");let _={...Q};for(let N of xt)if(!(U&&!_[N]?.error)&&!(_[N]&&!_[N].error&&_[N].next===void 0)){try{let Y=await re("search.remote",{query:d,lists:[N],offset:_[N]?.next??0,limit:i.pageSize},J.signal);if(J.signal.aborted)return;if(Y.error)throw new Error(Y.error);_[N]={next:Y.nextOffset}}catch(Y){if(J.signal.aborted)return;_[N]={next:_[N]?.next??0,error:t(Y)}}Z({..._})}if(J.signal.aborted)return;let w=xt.filter(N=>_[N]?.error);ze(xt.every(N=>!!_[N]&&!_[N].error&&_[N].next===void 0)),St(!1),Je.current=void 0,await lt(!1,!0),w.length&&We.current===pe&&(q("remote"),we(w.map(N=>N+" \xB7 "+_[N].error).join(" | ")))}let ft=(0,$.useCallback)(U=>{if(Ue.current)return Ue.current;let J=new AbortController;bt.current=J,G(!0);let _=U??[...new Set([...i.watchedLists,...e?[e]:[]])],w=re("sync.run",{lists:_},J.signal).then(N=>{if(J.signal.aborted)return;se(N.errors.join(" \xB7 "));let Y=_.filter(de=>N.errors.some(Oe=>Oe.startsWith(de+":")));me(N.errors.length===0?[]:Y.length>0?Y:_),A(N.status),T(de=>{let Oe={...de};for(let Rt of _){delete Oe[Rt];let It=N.errors.find(_t=>_t.startsWith(Rt+":"));It&&(Oe[Rt]=It)}return Oe}),Ze(N.status.lastSyncAt),ne(N.status.pendingNew);let je=JSON.parse(We.current)[3]==="favorite";return N.fetched&&(!Ye.current.length||je)&&!Ne.current&&_e(de=>de+1),N}).catch(N=>{J.signal.aborted||(se(t(N)),me(_))}).finally(()=>{bt.current===J&&(Ue.current=void 0,bt.current=void 0,Re.current&&G(!1))});return Ue.current=w,w},[e,i.watchedLists,t]);(0,$.useEffect)(()=>{let U=!1;async function J(){Ue.current&&await Ue.current,U||await ft()}J();let _=setInterval(()=>{document.hidden||ft()},i.syncIntervalMinutes*6e4);return()=>{U=!0,clearInterval(_)}},[ft,i.syncIntervalMinutes]),(0,$.useEffect)(()=>(Re.current=!0,()=>{Re.current=!1,bt.current?.abort(),Je.current?.abort(),Ne.current?.abort()}),[]);let p=(0,$.useRef)(Promise.resolve()),H=(0,$.useCallback)((U,J)=>(p.current=p.current.then(async()=>{let _=await re("flags.set",{id:U,kind:"favorite",value:J});if(Re.current){R(_.flags);for(let w of oe.current.keys()){let[,N,,Y]=JSON.parse(w);(Y==="favorite"||/is:(?:starred|favorite)/.test(N))&&oe.current.delete(w)}/favorite|is:starred/.test(We.current)&&_e(w=>w+1)}}).catch(_=>{Re.current&&(q("flag"),fe.current=()=>{H(U,J)},we(t(_)))}),p.current),[t]),X=(0,$.useCallback)((U,J=!0)=>{let _=(Array.isArray(U)?U:[U]).filter(w=>w.trim()!=="");return _.length===0?Promise.resolve():(R(w=>{let N={...w.read??{}},Y=Date.now();for(let je of _){let de=je.toLowerCase();J?N[de]=Y:delete N[de]}return{...w,read:N}}),re("flags.set",{ids:_,kind:"read",value:J}).then(w=>{if(!Re.current)return;R(w.flags);let[,N,,Y]=JSON.parse(We.current);if(Y==="unread"||/is:(?:unread|read)\b/i.test(N)){for(let je of oe.current.keys()){let[,de,,Oe]=JSON.parse(je);(Oe==="unread"||/is:(?:unread|read)\b/i.test(de))&&oe.current.delete(je)}_e(je=>je+1)}}).catch(w=>{Re.current&&we(t(w))}))},[t]),xe=(0,$.useCallback)(async()=>{try{let[U,J,_,w]=JSON.parse(We.current),N=await re("read.markAll",{...U?{list:U}:{},query:J??"",mode:_,readFilter:w});if(!Re.current)return;R(N.flags);for(let Y of oe.current.keys()){let[,je,,de]=JSON.parse(Y);(de==="unread"||/is:(?:unread|read)\b/i.test(je))&&oe.current.delete(Y)}(w==="unread"||/is:(?:unread|read)\b/i.test(J??""))&&_e(Y=>Y+1)}catch(U){Re.current&&we(t(U))}},[t]),Ie=(0,$.useCallback)(U=>{oe.current.clear(),j([]),ne(U.pendingNew),A(U),_e(J=>J+1)},[]);async function Ce(U=!1){if(Ne.current||it.current||Je.current||We.current!==pe)return!1;let J=new AbortController;Ne.current=J;try{let _=ue;if(U&&!_){let w=await ft(e?[e]:void 0);if(!w||J.signal.aborted||We.current!==pe||(_=w.status.pendingNew,!_&&!w.ok))return!1}return _&&await re("sync.applyNew",{},J.signal),J.signal.aborted||We.current!==pe?!1:!!await lt(!1,!0)}catch(_){return!J.signal.aborted&&We.current===pe&&(q("new"),we(t(_))),!1}finally{Ne.current===J&&(Ne.current=void 0)}}function mt(U){U.hideBots!==i.hideBots&&oe.current.clear(),a(U)}return{settings:i,bookmark:O,diffMode:I,setDiffMode:c,views:k,setViews:P,status:x,scopeErrors:F,remoteState:Q,remoteLists:xt,applyQuery:Tt,retry:()=>m==="remote"?Nt(!0):m==="new"?Ce():m==="flag"?fe.current?.():lt(m==="older"),applySettings:mt,scope:e,setScope:n,filter:s,setFilter:o,query:d,draft:u,setDraft:h,mode:f,setMode:g,compact:y,setCompact:C,flags:D,favorite:H,markRead:X,markAllRead:xe,cacheCleared:Ie,rows:L,loadedKey:at,selected:M,setSelected:E,load:lt,more:Ee,busy:Te,error:ut,syncError:Ae,failedLists:le,sync:ft,syncing:z,lastSync:Ke,pending:ue,showNew:Ce,searchArchive:Nt,searching:Be,remoteDone:gt,listKey:pe}}var be=require("react");var b=require("react/jsx-runtime");function Dn({boot:r,knownLists:t=r.knownLists,box:i,t:a,close:e}){let[n,s]=(0,be.useState)(i.settings),[o,d]=(0,be.useState)("archives"),[l,u]=(0,be.useState)(""),[h,f]=(0,be.useState)(""),g=t.filter(m=>!n.watchedLists.includes(m)&&m.toLowerCase().includes(l.trim().toLowerCase())),[y,C]=(0,be.useState)(""),[D,R]=(0,be.useState)(!1),[L,j]=(0,be.useState)(""),[O,M]=(0,be.useState)(!1),[E,I]=(0,be.useState)(),[c,k]=(0,be.useState)(),[P,x]=(0,be.useState)();(0,be.useEffect)(()=>{if(o!=="reading")return;let m=new AbortController;return re("models.list",{},m.signal).then(q=>{m.signal.aborted||I(q)}).catch(q=>{m.signal.aborted||C(ae(q,a))}),()=>m.abort()},[o]),(0,be.useEffect)(()=>{if(o!=="storage")return;let m=new AbortController;return re("cache.stats",{},m.signal).then(q=>{m.signal.aborted||k(q)}).catch(q=>{m.signal.aborted||C(ae(q,a))}),()=>m.abort()},[o]);let A=(m,q)=>s(fe=>({...fe,[m]:q}));function F(m){let q=m.trim().toLowerCase();if(!/^[a-z0-9][a-z0-9._+-]*$/.test(q)){C(a("\u8BF7\u586B\u5199\u5F52\u6863\u77ED\u540D\uFF0C\u4F8B\u5982 linux-pm\u3002","Use an archive name such as linux-pm."));return}if(!n.watchedLists.includes(q)){if(n.watchedLists.length>=20){C(a("\u6700\u591A\u8BA2\u9605 20 \u4E2A\u5F52\u6863\u3002","Up to 20 subscriptions."));return}A("watchedLists",[...n.watchedLists,q])}u(""),f(""),C("")}async function T(){R(!0),C("");try{let m=await re("settings.update",{settings:n});i.applySettings(m.settings),e()}catch(m){C(ae(m,a))}finally{R(!1)}}async function Q(m){M(!0),j("");try{let q=await re("providers.probe",{providerId:m,config:n});j(q.probe.message)}catch(q){j(ae(q,a))}finally{M(!1)}}async function Z(m){let q=m==="ai"?a("\u786E\u5B9A\u6E05\u7406 AI \u7F13\u5B58\u5417\uFF1F","Clear the AI cache?"):m==="mails"?a("\u786E\u5B9A\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear the mail cache? Subscriptions, favorites, read state, and saved views are kept."):a("\u786E\u5B9A\u6E05\u7406\u5168\u90E8\u90AE\u4EF6\u7F13\u5B58\u548C AI \u7F13\u5B58\u5417\uFF1F\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u4F1A\u4FDD\u7559\u3002","Clear all mail and AI caches? Subscriptions, favorites, read state, and saved views are kept.");if(window.confirm(q)){x(m),C("");try{let fe=await re("cache.clear",{scope:m});k(fe.cache),m!=="ai"&&i.cacheCleared(fe.sync)}catch(fe){C(ae(fe,a))}finally{x(void 0)}}}return(0,b.jsxs)(qt,{title:a("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),close:e,children:[(0,b.jsx)("nav",{className:"kp-dialog-tabs",children:[["archives",a("\u8BA2\u9605","Subscriptions")],["reading",a("\u9605\u8BFB","Reading")],["network",a("\u8FDE\u63A5","Connection")],["storage",a("\u6570\u636E","Data")]].map(([m,q])=>(0,b.jsx)("button",{"aria-pressed":o===m,onClick:()=>d(m),children:q},m))}),(0,b.jsxs)("div",{className:"kp-form",children:[o==="archives"&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:"kp-archive-picker",children:[(0,b.jsxs)("label",{children:[a("\u6DFB\u52A0\u90AE\u4EF6\u5217\u8868","Add mailing list"),(0,b.jsx)("input",{value:l,"aria-label":a("\u641C\u7D22\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search or enter an archive ID"),placeholder:a("\u641C\u7D22\u540D\u79F0\uFF0C\u6216\u8F93\u5165\u5F52\u6863\u77ED\u540D","Search by name or enter an archive ID"),onChange:m=>{u(m.target.value),f("")},onKeyDown:m=>{m.key==="Enter"&&!m.nativeEvent.isComposing&&l.trim()&&(m.preventDefault(),F(l))}})]}),(0,b.jsxs)("div",{className:"kp-input-pair",children:[(0,b.jsxs)("select",{"aria-label":a("\u53EF\u8BA2\u9605\u7684\u5F52\u6863","Available archives"),value:h,disabled:!g.length,onChange:m=>f(m.target.value),children:[(0,b.jsx)("option",{value:"",disabled:!0,children:g.length?a("\u9009\u62E9\u8981\u6DFB\u52A0\u7684\u5F52\u6863\u2026","Choose an archive to add\u2026"):a("\u6CA1\u6709\u5339\u914D\u7684\u5F52\u6863","No matching archives")}),g.map(m=>(0,b.jsx)("option",{value:m,children:m},m))]}),(0,b.jsx)("button",{onClick:()=>F(h||l),disabled:!h&&!l.trim(),children:a("\u6DFB\u52A0","Add")})]})]}),!n.watchedLists.length&&(0,b.jsx)("p",{role:"alert",children:a("\u81F3\u5C11\u9009\u62E9\u4E00\u4E2A\u5F52\u6863\u540E\u53EF\u4EE5\u4FDD\u5B58\u3002","Select at least one archive to save.")}),(0,b.jsx)("ul",{className:"kp-subscriptions",children:n.watchedLists.map(m=>(0,b.jsxs)("li",{children:[(0,b.jsx)(W,{name:"inbox"}),(0,b.jsx)("span",{children:m}),(0,b.jsx)("button",{"aria-label":a("\u79FB\u9664\u8BA2\u9605 ","Remove ")+m,onClick:()=>A("watchedLists",n.watchedLists.filter(q=>q!==m)),children:(0,b.jsx)(W,{name:"close",size:14})})]},m))}),(0,b.jsxs)("label",{children:[a("\u81EA\u52A8\u540C\u6B65\u95F4\u9694\uFF08\u5206\u949F\uFF09","Sync interval (minutes)"),(0,b.jsx)("input",{type:"number",min:"1",max:"1440",value:n.syncIntervalMinutes,onChange:m=>A("syncIntervalMinutes",Number(m.target.value))})]})]}),o==="reading"&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("label",{children:[a("\u754C\u9762\u8BED\u8A00","Interface language"),(0,b.jsxs)("select",{value:n.locale,onChange:m=>A("locale",m.target.value),children:[(0,b.jsx)("option",{value:"auto",children:a("\u8DDF\u968F DSH","Follow DSH")}),(0,b.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,b.jsx)("option",{value:"en",children:"English"})]})]}),(0,b.jsxs)("label",{children:[a("\u8BD1\u6587\u4E0E\u89E3\u8BFB\u8BED\u8A00","Translation and explanation language"),(0,b.jsxs)("select",{value:n.aiLanguage,onChange:m=>A("aiLanguage",m.target.value),children:[(0,b.jsx)("option",{value:"auto",children:a("\u8DDF\u968F\u754C\u9762","Match interface")}),(0,b.jsx)("option",{value:"zh",children:"\u7B80\u4F53\u4E2D\u6587"}),(0,b.jsx)("option",{value:"en",children:"English"})]})]}),(0,b.jsxs)("label",{children:[a("\u9605\u8BFB\u6A21\u578B","Reading model"),(0,b.jsxs)("select",{value:JSON.stringify([n.aiProvider,n.aiModel]),onChange:m=>{let[q,fe]=JSON.parse(m.target.value);s(oe=>({...oe,aiProvider:q,aiModel:fe}))},children:[(0,b.jsx)("option",{value:'["",""]',children:a("DSH \u9ED8\u8BA4\u6A21\u578B","DSH default")+(E?.defaultSelection?" \xB7 "+E.defaultSelection.model:"")}),n.aiModel&&!E?.models.some(m=>m.provider===n.aiProvider&&m.id===n.aiModel)&&(0,b.jsx)("option",{value:JSON.stringify([n.aiProvider,n.aiModel]),children:n.aiModel}),E?.models.map(m=>(0,b.jsxs)("option",{value:JSON.stringify([m.provider,m.id]),children:[m.providerName," \xB7 ",m.name]},m.provider+"/"+m.id))]})]}),(0,b.jsxs)("label",{children:[a("\u601D\u8003\u5F3A\u5EA6","Reasoning effort"),(0,b.jsxs)("select",{value:n.aiReasoningEffort,onChange:m=>A("aiReasoningEffort",m.target.value),children:[(0,b.jsx)("option",{value:"low",children:a("\u4F4E\uFF08\u9ED8\u8BA4\uFF0C\u66F4\u5FEB\uFF09","Low (default, faster)")}),(0,b.jsx)("option",{value:"medium",children:a("\u4E2D","Medium")}),(0,b.jsx)("option",{value:"high",children:a("\u9AD8","High")})]})]}),(0,b.jsxs)("label",{className:"kp-check",children:[(0,b.jsx)("input",{type:"checkbox",checked:n.hideBots,onChange:m=>A("hideBots",m.target.checked)}),a("\u9690\u85CF\u81EA\u52A8\u6D4B\u8BD5\u90AE\u4EF6","Hide automated reports")]}),(0,b.jsxs)("label",{className:"kp-check",children:[(0,b.jsx)("input",{type:"checkbox",checked:n.loadRemoteImages,onChange:m=>A("loadRemoteImages",m.target.checked)}),a("\u663E\u793A\u90AE\u4EF6\u91CC\u7684\u8FDC\u7A0B\u56FE\u7247","Load remote images in mail")]})]}),o==="network"&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("ul",{className:"kp-source-status",children:i.settings.watchedLists.map(m=>{let q=i.status.cursors[m];return(0,b.jsxs)("li",{children:[(0,b.jsx)("b",{children:m})," ",(0,b.jsx)("span",{children:q?.providerId??a("\u5C1A\u672A\u540C\u6B65","Not synced")}),(0,b.jsx)("small",{children:i.scopeErrors[m]||(q?.updatedAt?a("\u6700\u8FD1\u6210\u529F ","Last success ")+new Date(q.updatedAt).toLocaleString():a("\u6682\u65E0\u6210\u529F\u8BB0\u5F55","No successful sync"))})]},m)})}),(0,b.jsxs)("details",{children:[(0,b.jsx)(He,{children:a("\u9AD8\u7EA7\u8FDE\u63A5\u53C2\u6570","Advanced connection settings")}),(0,b.jsxs)("div",{className:"kp-form",children:[(0,b.jsxs)("label",{children:[a("\u4E3B\u8981\u6765\u6E90","Primary source"),(0,b.jsxs)("select",{value:n.primarySource,onChange:m=>A("primarySource",m.target.value),children:[(0,b.jsx)("option",{value:"auto",children:a("\u81EA\u52A8\u9009\u62E9","Automatic")}),(0,b.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,b.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,b.jsxs)("label",{children:[a("\u5907\u7528\u6765\u6E90","Fallback source"),(0,b.jsxs)("select",{value:n.fallbackSource,onChange:m=>A("fallbackSource",m.target.value),children:[(0,b.jsx)("option",{value:"none",children:a("\u65E0","None")}),(0,b.jsx)("option",{value:"lore-http",children:"Lore HTTP"}),(0,b.jsx)("option",{value:"lore-nntp",children:"Lore NNTP"})]})]}),(0,b.jsxs)("label",{children:["HTTP URL",(0,b.jsx)("input",{type:"url",value:n.http.baseUrl,onChange:m=>A("http",{...n.http,baseUrl:m.target.value})})]}),(0,b.jsxs)("label",{children:["NNTP",(0,b.jsx)("input",{value:n.nntp.host,onChange:m=>A("nntp",{...n.nntp,host:m.target.value})})]}),(0,b.jsxs)("label",{children:[a("\u7AEF\u53E3","Port"),(0,b.jsx)("input",{type:"number",min:"1",max:"65535",value:n.nntp.port,onChange:m=>A("nntp",{...n.nntp,port:Number(m.target.value)})})]}),(0,b.jsxs)("label",{className:"kp-check",children:[(0,b.jsx)("input",{type:"checkbox",checked:n.nntp.tls,onChange:m=>A("nntp",{...n.nntp,tls:m.target.checked})}),"TLS"]}),(0,b.jsx)("div",{className:"kp-tools",children:["http","nntp"].map(m=>(0,b.jsxs)("button",{disabled:O,onClick:()=>Q("lore-"+m),children:[a("\u6D4B\u8BD5 ","Test "),m.toUpperCase()]},m))}),L&&(0,b.jsx)("p",{role:"status",children:L})]})]})]}),o==="storage"&&(0,b.jsx)(b.Fragment,{children:c?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("p",{className:"kp-cache-dir",title:c.dataDir,children:c.dataDir}),(0,b.jsxs)("dl",{className:"kp-cache-stats",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("\u90AE\u4EF6\u7D22\u5F15","Indexed mail")}),(0,b.jsx)("dd",{children:c.mailCount})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("\u539F\u59CB\u90AE\u4EF6","Raw mail")}),(0,b.jsxs)("dd",{children:[c.rawCount," \xB7 ",jt(c.rawBytes)]})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("\u89E3\u6790\u7F13\u5B58","Parsed cache")}),(0,b.jsx)("dd",{children:jt(c.parsedBytes)})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("AI \u7F13\u5B58","AI cache")}),(0,b.jsxs)("dd",{children:[c.aiCount," \xB7 ",jt(c.aiBytes)]})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("\u6536\u85CF","Favorites")}),(0,b.jsx)("dd",{children:c.favorites})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("dt",{children:a("\u5408\u8BA1","Total")}),(0,b.jsx)("dd",{children:jt(c.totalBytes)})]})]}),(0,b.jsxs)("div",{className:"kp-cache-actions",children:[(0,b.jsx)("button",{type:"button",disabled:!!P,onClick:()=>{Z("ai")},children:P==="ai"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406 AI \u7F13\u5B58","Clear AI cache")}),(0,b.jsx)("button",{type:"button",disabled:!!P,onClick:()=>{Z("mails")},children:P==="mails"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58","Clear mail cache")}),(0,b.jsx)("button",{type:"button",className:"kp-danger",disabled:!!P,onClick:()=>{Z("all")},children:P==="all"?a("\u6B63\u5728\u6E05\u7406\u2026","Clearing\u2026"):a("\u6E05\u7406\u5168\u90E8\u7F13\u5B58","Clear all cache")})]}),(0,b.jsx)("p",{className:"kp-muted",children:a("\u6E05\u7406\u90AE\u4EF6\u7F13\u5B58\u4F1A\u4FDD\u7559\u8BA2\u9605\u3001\u6536\u85CF\u3001\u5DF2\u8BFB\u72B6\u6001\u548C\u4FDD\u5B58\u7684\u89C6\u56FE\u3002","Clearing mail cache keeps subscriptions, favorites, read state, and saved views.")})]}):(0,b.jsx)("p",{className:"kp-muted",children:a("\u6B63\u5728\u8BFB\u53D6\u7F13\u5B58\u4FE1\u606F\u2026","Reading cache info\u2026")})})]}),y&&(0,b.jsx)("p",{className:"kp-notice",role:"alert",children:y}),(0,b.jsxs)("footer",{children:[(0,b.jsx)("button",{onClick:e,children:a("\u53D6\u6D88","Cancel")}),(0,b.jsx)("button",{className:"kp-primary",onClick:T,disabled:D||!n.watchedLists.length||n.syncIntervalMinutes<1||n.syncIntervalMinutes>1440,children:a("\u4FDD\u5B58\u8BBE\u7F6E","Save settings")})]})]})}function En({box:r,t,close:i}){let a=Wt(r.draft),[e,n]=(0,be.useState)(a.text),[s,o]=(0,be.useState)(a.author),[d,l]=(0,be.useState)(a.type),[u,h]=(0,be.useState)(a.since),[f,g]=(0,be.useState)(r.scope),[y,C]=(0,be.useState)(r.filter),[D,R]=(0,be.useState)(r.mode),{views:L,setViews:j}=r,[O,M]=(0,be.useState)(""),[E,I]=(0,be.useState)(""),c=Jt({text:e,author:s,type:d,since:u});function k(){r.setMode(D),r.applyQuery(c),r.setScope(f),r.setFilter(y),i()}async function P(){try{let x=await re("views.save",{name:O,query:c||"since:1970-01-01",mode:D,scope:f,readFilter:y});$e("view/"+x.view.id,{scope:f,readFilter:y,query:c}),j(Ot(x.views)),M("")}catch(x){I(ae(x,t))}}return(0,b.jsxs)(qt,{title:t("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),close:i,children:[(0,b.jsxs)("div",{className:"kp-form",children:[(0,b.jsxs)("label",{children:[t("\u663E\u793A\u65B9\u5F0F","Group by"),(0,b.jsxs)("select",{value:D,onChange:x=>R(x.target.value),children:[(0,b.jsx)("option",{value:"topic",children:t("\u6309\u8BA8\u8BBA\u4E3B\u9898","Discussion topic")}),(0,b.jsx)("option",{value:"mail",children:t("\u9010\u5C01\u90AE\u4EF6","Individual messages")}),(0,b.jsx)("option",{value:"patch",children:t("\u53EA\u770B\u8865\u4E01","Patches only")})]})]}),(0,b.jsxs)("details",{open:!!e,children:[(0,b.jsx)(He,{children:t("\u5173\u952E\u8BCD\u4E0E\u9AD8\u7EA7\u8868\u8FBE\u5F0F","Keywords and advanced expression")}),(0,b.jsxs)("label",{children:[t("\u641C\u7D22\u6761\u4EF6","Search terms"),(0,b.jsx)("input",{value:e,onChange:x=>n(x.target.value)})]})]}),(0,b.jsxs)("label",{children:[t("\u4F5C\u8005\u6216\u90AE\u7BB1","Author or email"),(0,b.jsx)("input",{value:s,onChange:x=>o(x.target.value)})]}),(0,b.jsxs)("div",{className:"kp-two",children:[(0,b.jsxs)("label",{children:[t("\u7C7B\u578B","Type"),(0,b.jsxs)("select",{value:d,onChange:x=>l(x.target.value),children:[(0,b.jsx)("option",{value:"",children:t("\u5168\u90E8","All")}),(0,b.jsx)("option",{value:"patch",children:"Patch"}),(0,b.jsx)("option",{value:"rfc",children:"RFC"}),(0,b.jsx)("option",{value:"pull",children:"Pull request"}),(0,b.jsx)("option",{value:"discuss",children:t("\u8BA8\u8BBA","Discussion")})]})]}),(0,b.jsxs)("label",{children:[t("\u65F6\u95F4\u8303\u56F4","Date range"),(0,b.jsxs)("select",{value:u,onChange:x=>h(x.target.value),children:[(0,b.jsx)("option",{value:"",children:t("\u5168\u90E8\u65F6\u95F4","Any time")}),[1,7,30].map(x=>(0,b.jsx)("option",{value:x+"d",children:t("\u8FC7\u53BB "+x+" \u5929","Last "+x+" days")},x))]})]})]}),(0,b.jsxs)("details",{children:[(0,b.jsxs)(He,{children:[t("\u4FDD\u5B58\u7684\u89C6\u56FE","Saved views")," \xB7 ",L.length]}),!L.length&&(0,b.jsx)("p",{className:"kp-muted",children:t("\u5C1A\u672A\u4FDD\u5B58\u89C6\u56FE","No saved views yet")}),(0,b.jsx)("ul",{className:"kp-subscriptions",children:L.map(x=>(0,b.jsxs)("li",{children:[(0,b.jsx)("button",{onClick:()=>{let A=Wt(x.query);n(A.text),o(A.author),l(A.type),h(A.since),g(x.scope??""),C(x.readFilter??"all"),x.mode&&R(x.mode)},children:x.name}),(0,b.jsx)("button",{title:t("\u5220\u9664\u89C6\u56FE","Delete view"),"aria-label":t("\u5220\u9664\u89C6\u56FE ","Delete view ")+x.name,onClick:async()=>{try{let A=await re("views.remove",{id:x.id});j(Ot(A.views)),$e("view/"+x.id,{})}catch(A){I(ae(A,t))}},children:(0,b.jsx)(W,{name:"trash",size:14})})]},x.id))}),(0,b.jsxs)("label",{children:[t("\u4FDD\u5B58\u5F53\u524D\u6761\u4EF6","Save these filters"),(0,b.jsxs)("span",{className:"kp-input-pair",children:[(0,b.jsx)("input",{value:O,placeholder:t("\u89C6\u56FE\u540D\u79F0","View name"),onChange:x=>M(x.target.value)}),(0,b.jsx)("button",{onClick:P,disabled:!O.trim(),children:t("\u4FDD\u5B58","Save")})]})]})]}),E&&(0,b.jsx)("p",{className:"kp-notice",children:E})]}),(0,b.jsxs)("footer",{children:[(0,b.jsx)("button",{onClick:()=>{n(""),o(""),l(""),h(""),R("topic"),g(""),C("all")},children:t("\u91CD\u7F6E","Reset")}),(0,b.jsx)("button",{className:"kp-primary",onClick:k,children:t("\u5E94\u7528\u7B5B\u9009","Apply filters")})]})]})}var Qe=require("react");function ln(r,t=Date.now()){if(!Number.isSafeInteger(r)||r<1)throw new Error("Expected a positive number of days");return{from:Math.max(0,t-r*864e5),to:t}}var Mr=new Set("patch rfc linux kernel driver drivers fix fixes fixing update updates add adds support remove change changes improve handle initial allow avoid when with for from into the and this that use using missing net next vger series review re cover letter code common cleanup return error during before after instead correctly".split(" "));function At(r){return[...new Set((r.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g)??[]).filter(t=>!Mr.has(t)&&!/^v?\d+$/.test(t)))]}function An(r,t){let i=new Set(At([r.baseSubject,r.excerpt,...r.files??[]].join(" "))),a=t.flatMap(At).filter(n=>i.has(n)),e=(r.files??[]).map(n=>n.split("/").pop().replace(/\.[^.]+$/,"")).flatMap(At);return[...new Set([...a.slice(0,3),...e.slice(0,2),...At(r.baseSubject)])].slice(0,7)}function zn(r,t,i,a,e,n){let{from:s,to:o}=ln(a,e),d=r.id.toLowerCase(),l=new Set([d,...(r.references||[]).map(g=>g.toLowerCase()),...r.inReplyTo?[r.inReplyTo.toLowerCase()]:[]]),u=new Set(r.files||[]),h=new Set(At(r.baseSubject)),f=new Map;for(let g of t){let y=g.id.toLowerCase();if(!y||y===d||!Number.isFinite(g.date)||g.date<s||g.date>o)continue;let C=new Set(At(g.baseSubject+" "+(g.excerpt||""))),D=[...h].filter(M=>C.has(M)).length,R=n.filter(M=>C.has(M)),L=i.get(y);if(!L&&[...g.references||[],g.inReplyTo||"",g.id].some(M=>l.has(M.toLowerCase()))&&(L="thread"),!L&&r.seriesKey&&r.seriesKey===g.seriesKey&&(L="series"),!L&&g.files?.some(M=>u.has(M))&&(L="files"),!L&&h.size&&r.baseSubject.toLowerCase()===g.baseSubject.toLowerCase()&&(L="subject"),!L&&(D>=2||R.some(M=>/[_\d]/.test(M))&&(D||R.length>=2))&&(L="terms"),!L)continue;let j={thread:100,revision:96,series:93,files:75,subject:80,terms:35}[L]+Math.min(D,8),O=f.get(y);(!O||O.score<j||O.score===j&&!O.source.mail.excerpt&&g.excerpt)&&f.set(y,{source:{mail:g,reason:L},score:j})}return[...f.values()].sort((g,y)=>y.score-g.score||y.source.mail.date-g.source.mail.date||g.source.mail.id.localeCompare(y.source.mail.id)).map(g=>g.source)}var ve=require("react");function Sr(r){let t=r.trim();if(/^https?:\/\//i.test(t)||/^mailto:/i.test(t))return t}function Ct(r,t=""){let i=[],a=r,e=0,n=s=>{s!==""&&i.push(s)};for(;a.length>0;){let s=/`([^`]+)`/.exec(a),o=/\[([^\]]+)\]\(([^)\s]+)\)/.exec(a),d=/\*\*([^*]+)\*\*/.exec(a),l=/(?:^|[^*])\*([^*\n]+)\*/.exec(a),u=[];if(s&&u.push({start:s.index,len:s[0].length,type:"code",match:s}),o&&u.push({start:o.index,len:o[0].length,type:"link",match:o}),d&&u.push({start:d.index,len:d[0].length,type:"bold",match:d}),l){let g=l[0].startsWith("*")?l.index:l.index+1,y=l[0].replace(/^[^*]/,"");u.push({start:g,len:y.length,type:"italic",match:{...l,0:y}})}if(u.length===0){n(a);break}u.sort((g,y)=>g.start-y.start||g.len-y.len);let h=u[0];n(a.slice(0,h.start));let f=`${t}-${e++}`;if(h.type==="code")i.push((0,ve.createElement)("code",{key:f},h.match[1]));else if(h.type==="link"){let g=Sr(h.match[2]);g!==void 0?i.push((0,ve.createElement)("a",{key:f,href:g,target:"_blank",rel:"noopener noreferrer nofollow"},...Ct(h.match[1],f))):i.push(h.match[1])}else h.type==="bold"?i.push((0,ve.createElement)("strong",{key:f},...Ct(h.match[1],f))):h.type==="italic"&&i.push((0,ve.createElement)("em",{key:f},...Ct(h.match[1],f)));a=a.slice(h.start+h.len)}return i}function cn(r){let t=r.replace(/\r\n?/g,`
`).split(`
`),i=[],a=0,e=0;for(;a<t.length;){let n=t[a];if(n.trim()===""){a+=1;continue}let s=/^```\s*([A-Za-z0-9_+-]*)\s*$/.exec(n.trim());if(s!==null){let u=[];for(a+=1;a<t.length&&!/^```\s*$/.test(t[a].trim());)u.push(t[a]),a+=1;a<t.length&&(a+=1),i.push((0,ve.createElement)("pre",{key:`code-${e++}`},(0,ve.createElement)("code",{className:s[1]?`language-${s[1]}`:void 0},u.join(`
`))));continue}let o=/^(#{1,6})\s+(.*)$/.exec(n);if(o!==null){i.push((0,ve.createElement)(`h${o[1].length}`,{key:`h-${e++}`},...Ct(o[2],`h${e}`))),a+=1;continue}if(/^\s*(?:---|\*\*\*|___)\s*$/.test(n)){i.push((0,ve.createElement)("hr",{key:`hr-${e++}`})),a+=1;continue}if(/^>\s?/.test(n)){let u=[];for(;a<t.length&&/^>\s?/.test(t[a]);)u.push(t[a].replace(/^>\s?/,"")),a+=1;i.push((0,ve.createElement)("blockquote",{key:`q-${e++}`},...cn(u.join(`
`))));continue}if(/^\s*(?:[-*+]|\d+[.)])\s+/.test(n)){let u=/^\s*\d+[.)]\s+/.test(n),h=[];for(;a<t.length&&/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);){let f=t[a].replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""),g=`li-${e++}`,y=[];for(a+=1;a<t.length&&/^\s{2,}/.test(t[a])&&!/^\s*(?:[-*+]|\d+[.)])\s+/.test(t[a]);)y.push(t[a].replace(/^\s{2,}/,"")),a+=1;h.push((0,ve.createElement)("li",{key:g},...Ct(f,g),...y.length>0?[(0,ve.createElement)(ve.Fragment,{key:`${g}-n`},...cn(y.join(`
`)))]:[]))}i.push((0,ve.createElement)(u?"ol":"ul",{key:`list-${e++}`},...h));continue}if(/^\s*\|.*\|\s*$/.test(n)&&a+1<t.length&&/^\s*\|[\s:|-]+\|\s*$/.test(t[a+1])){let u=n.trim().replace(/^\||\|$/g,"").split("|").map(f=>f.trim());a+=2;let h=[];for(;a<t.length&&/^\s*\|.*\|\s*$/.test(t[a]);){let f=t[a].trim().replace(/^\||\|$/g,"").split("|").map(g=>g.trim());h.push((0,ve.createElement)("tr",{key:`tr-${e++}`},...f.map((g,y)=>(0,ve.createElement)("td",{key:y},...Ct(g,`td-${e}-${y}`))))),a+=1}i.push((0,ve.createElement)("table",{key:`table-${e++}`},(0,ve.createElement)("thead",null,(0,ve.createElement)("tr",null,...u.map((f,g)=>(0,ve.createElement)("th",{key:g},...Ct(f,`th-${g}`))))),(0,ve.createElement)("tbody",null,...h)));continue}let d=[];for(;a<t.length&&t[a].trim()!==""&&!/^(?:#{1,6}\s|```|>\s?|\s*(?:[-*+]|\d+[.)])\s)/.test(t[a]);)d.push(t[a]),a+=1;d.length||d.push(t[a++]);let l=`p-${e++}`;i.push((0,ve.createElement)("p",{key:l},...Ct(d.join(`
`),l)))}return i}function en({text:r,className:t=""}){return r?(0,ve.createElement)("div",{className:`lr-md ${t}`.trim()},...cn(r)):null}var ye=require("react/jsx-runtime"),jn={thread:["\u540C\u4E00\u8BA8\u8BBA\u4E32","Same thread"],revision:["\u5173\u8054\u7248\u672C","Linked revision"],series:["\u540C\u4E00\u8865\u4E01\u7CFB\u5217","Same series"],files:["\u6539\u52A8\u540C\u4E00\u6587\u4EF6","Shared file"],subject:["\u76F8\u540C\u4E3B\u9898","Same subject"],terms:["\u76F8\u5173\u672F\u8BED","Shared terms"]};function Hn({data:r,lists:t,language:i,locale:a,budget:e,t:n,open:s}){let[o,d]=(0,Qe.useState)(()=>String(tt("timeline-days",7))),[l,u]=(0,Qe.useState)(!1),[h,f]=(0,Qe.useState)(""),[g,y]=(0,Qe.useState)(""),[C,D]=(0,Qe.useState)([]),[R,L]=(0,Qe.useState)(0),[j,O]=(0,Qe.useState)([]),[M,E]=(0,Qe.useState)(""),[I,c]=(0,Qe.useState)(""),k=(0,Qe.useRef)();(0,Qe.useEffect)(()=>()=>k.current?.abort(),[]);let P=Number(o),x=Number.isSafeInteger(P)&&P>=1;async function A(){if(!x||k.current)return;let T=new AbortController;k.current=T;let Q=Date.now(),Z=ln(P,Q),m=r.mail??r.summary,q=[...new Set([m.list,...t].filter(Boolean))],fe=new Map,oe=[];function Ye(Te,Fe){for(let Ee of Te)fe.set(Ee.id.toLowerCase(),Fe),oe.push(Ee)}function Me(Te){T.signal.aborted||D(Fe=>[...Fe,Te])}function Se(){T.signal.throwIfAborted()}async function _e(Te,Fe){let Ee="";if(await Dt(Te,{onDelta:Ge=>{T.signal.aborted||Fe(Ge)},onError:Ge=>{Ee=Ge.message||n("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed")}},T.signal),Se(),Ee)throw Error(Ee)}$e("timeline-days",P),u(!0),f(n("AI \u6B63\u5728\u63D0\u53D6\u68C0\u7D22\u8BCD\u2026","Choosing search terms\u2026")),E(""),O([]),L(0),D([]),y(""),c(vt(Z.from,a)+" \u2014 "+vt(Z.to,a));try{Ye(r.thread?.flat.map(z=>z.summary)??[],"thread"),Ye(r.seriesParts??[],"series");for(let z of r.revisions?.items??[])fe.set(z.id.toLowerCase(),"revision"),oe.push({...m,id:z.id,date:z.date,subject:z.subject,baseSubject:z.subject,fromName:z.author,excerpt:void 0,files:void 0});let Te="";try{await _e({mailId:m.id,language:i,action:"custom",scope:"mail",question:"Choose up to three distinctive identifiers or subsystem terms occurring literally in this email that would help retrieve related Linux mailing-list messages. Output ONLY a JSON array of strings."},z=>{Te+=z})}catch{Se(),Me(n("\u68C0\u7D22\u8BCD\u4F7F\u7528\u6807\u9898\u548C\u6587\u4EF6\u540D\u3002","Using subject and file terms."))}let Fe=[];try{let z=JSON.parse(Te.match(/\[[\s\S]*?\]/)?.[0]||"[]");Array.isArray(z)&&(Fe=z.filter(G=>typeof G=="string"))}catch{}let Ee=An(m,Fe),Ge="since:"+new Date(Z.from).toISOString().slice(0,10),at=Ee.map(z=>"subject:"+z),pt=[...at,...(m.files||[]).slice(0,3).map(z=>'path:"'+z.replace(/["()]/g," ")+'"')],ut=z=>z.map(G=>"("+Ge+" "+G+")").join(" OR ");if(f(n("\u68C0\u7D22\u672C\u5730\u7F13\u5B58\u53CA Lore \u5F52\u6863\u2026","Searching cache and Lore\u2026")),pt.length)try{let z;for(let G=0;G<3;G++){let ue=await re("list.query",{mode:"mail",limit:200,query:ut(pt),cursor:z,includeNew:!0,loadOlder:!1},T.signal);Se();for(let ne of ue.items)ne.kind==="mail"&&oe.push(ne.summary);if(ue.items.length<200||!ue.nextCursor||z===ue.nextCursor)break;z=ue.nextCursor}}catch(z){Se(),Me(n("\u672C\u5730\u68C0\u7D22\u5931\u8D25 \xB7 ","Cache search failed \xB7 ")+ae(z,n))}try{let z=r.thread?.source==="remote-thread"?{thread:r.thread,error:void 0}:await re("thread.load",{id:m.id,fetchRemote:!0},T.signal);Se(),Ye(z.thread?.flat.map(G=>G.summary)??[],"thread"),z.error&&Me(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+z.error)}catch(z){Se(),Me(n("\u8BA8\u8BBA\u4E32\u672A\u5B8C\u6574\u62C9\u53D6 \xB7 ","Partial thread \xB7 ")+ae(z,n))}if(at.length)for(let z of q){f(n("\u6B63\u5728\u68C0\u7D22 ","Searching ")+z+"\u2026");try{let G=0;for(let ue=0;ue<2;ue++){let ne=await re("search.remote",{lists:[z],query:ut(at),limit:100,offset:G},T.signal);if(Se(),oe.push(...ne.items.map(Ke=>Ke.summary)),ne.error){Me(z+" \xB7 "+ne.error);break}if(ne.nextOffset===void 0||ne.nextOffset<=G)break;ue===1&&Me(z+" \xB7 "+n("\u6B64\u5F52\u6863\u8FD8\u6709\u66F4\u591A\u5339\u914D\u9879","More matches exist in this archive")),G=ne.nextOffset}}catch(G){Se(),Me(z+" \xB7 "+ae(G,n))}}Se();let we=zn(m,oe,fe,P,Q,Ee);L(we.length);for(let z of we.filter(G=>!G.mail.excerpt?.trim()).slice(0,4))try{let G=await et({id:z.mail.id,fetch:!0},T.signal);if(Se(),G.mail){let ue=G.mail.bodyText.split(/^diff --git /m)[0].split(`
`).filter(ne=>!/^>|^Signed-off-by:|^-- $/.test(ne)).join(" ").trim();z.mail={...z.mail,excerpt:ue.slice(0,350)}}}catch{Se()}let Ae=Math.min(19e3,Math.floor((e||24e3)*.24)),se=0,le=[],me=z=>JSON.stringify({date:new Date(z.mail.date).toISOString(),id:z.mail.id,from:z.mail.fromName,subject:z.mail.subject,relation:z.reason,excerpt:(z.mail.excerpt||"").slice(0,350)});for(let z of we){let G=me(z).length+1;if(!(G+se>Ae)&&(le.push(z),se+=G,le.length===16))break}if(le.sort((z,G)=>z.mail.date-G.mail.date||z.mail.id.localeCompare(G.mail.id)),O(le),!le.length){f(n("\u6B64\u65F6\u95F4\u8303\u56F4\u5185\u6CA1\u6709\u627E\u5230\u5173\u8054\u90AE\u4EF6\u3002","No related messages found in this period."));return}f(n("AI \u6B63\u5728\u6838\u5BF9\u5173\u8054\u548C\u6574\u7406\u65F6\u95F4\u7EBF\u2026","Checking relevance and building the timeline\u2026")),await _e({mailId:m.id,action:"custom",scope:"selection",language:i,selectionText:le.map(me).join(`
`),question:"Build a chronological timeline for the anchor email using ONLY the dated candidate records inside USER SELECTED CODE/TEXT. Window: "+new Date(Z.from).toISOString()+" to "+new Date(Q).toISOString()+". Independently assess relevance; omit false positives. State what changed or what was discussed at each dated event and why it relates. Do not infer a merge. Cite every event as [source](https://lore.kernel.org/r/<Message-ID>) using the exact supplied ID. If evidence is insufficient say so."},z=>E(G=>G+z)),f("")}catch(Te){T.signal.aborted||(y(ae(Te,n)),f(""))}finally{k.current===T&&(k.current=void 0,T.signal.aborted||u(!1))}}function F(){k.current?.abort(),k.current=void 0,u(!1),f(n("\u5DF2\u505C\u6B62\u3002","Stopped."))}return(0,ye.jsxs)("section",{className:"kp-timeline",children:[(0,ye.jsxs)("form",{className:"kp-tools",onSubmit:T=>{T.preventDefault(),A()},children:[(0,ye.jsxs)("label",{children:[n("\u6700\u8FD1","Last")," ",(0,ye.jsx)("input",{type:"number",min:"1",step:"1",required:!0,disabled:l,value:o,"aria-label":n("\u65F6\u95F4\u7EBF\u5929\u6570","Timeline days"),onChange:T=>d(T.target.value)})," ",n("\u5929","days")]}),(0,ye.jsxs)("button",{type:"submit",disabled:l||!x,children:[(0,ye.jsx)(W,{name:"search"}),n("\u67E5\u627E\u5173\u8054\u90AE\u4EF6","Find related mail")]}),l&&(0,ye.jsx)("button",{type:"button",onClick:F,children:n("\u505C\u6B62","Stop")})]}),(0,ye.jsx)("small",{children:I||n("\u4ECE\u73B0\u5728\u5F80\u524D\u8BA1\u7B97\uFF0C\u641C\u7D22\u7F13\u5B58\u3001\u8BA8\u8BBA\u4E32\u548C\u8BA2\u9605\u5F52\u6863\u3002","Counts back from now across the cache, thread and subscribed archives.")}),h&&(0,ye.jsx)("p",{role:"status",children:h}),g&&(0,ye.jsx)("p",{className:"kp-notice",role:"alert",children:g}),!!C.length&&(0,ye.jsxs)("details",{children:[(0,ye.jsxs)(He,{children:[n("\u68C0\u7D22\u8BF4\u660E","Search notes")," (",C.length,")"]}),C.map((T,Q)=>(0,ye.jsx)("p",{children:T},Q))]}),M&&(0,ye.jsx)("div",{onClick:T=>{let Q=T.target.closest("a");if(!Q)return;let Z=new URL(Q.href);if(Z.hostname!=="lore.kernel.org")return;let m="";try{m=decodeURIComponent(Z.pathname.split("/").slice(2).join("/").replace(/\/$/,""))}catch{return}let q=j.find(fe=>fe.mail.id===m);q&&(T.preventDefault(),s(m,q.mail.subject))},children:(0,ye.jsx)(en,{text:M})}),!!j.length&&(0,ye.jsxs)("div",{className:"kp-related",children:[(0,ye.jsxs)("h4",{children:[n("\u5019\u9009\u539F\u4FE1","Source candidates")," \xB7 ",j.length," / ",R]}),j.map(({mail:T,reason:Q})=>(0,ye.jsxs)("button",{onClick:()=>s(T.id,T.baseSubject),children:[(0,ye.jsx)("time",{children:vt(T.date,a)}),(0,ye.jsx)("span",{children:T.baseSubject}),(0,ye.jsx)("small",{children:n(jn[Q][0],jn[Q][1])})]},T.id))]})]})}var ie=require("react");function Lt(r){let t=r.bodyText.replace(/\r\n?/g,`
`),a=(r.patch.files.length?t.split(/^(?:diff --git |--- a\/)/m)[0]:t).split(`
`),e=[];for(let n=0;n<a.length;){if(!a[n].trim()||/^---\s*$/.test(a[n])){n++;continue}let s=a[n];if(/^--\s*$/.test(s)){e.push({kind:"signature",text:a.slice(n+1).join(`
`).trim()});break}let o="prose";/^>/.test(s)?o="quote":/^[\w-]+-by:|^Fixes:|^Link:/.test(s)?o="signature":/^(?:Changes? (?:since|in|from|for|to) v?\d|(?:v\d+\s*[-→>]+\s*)?v\d+\s*[:：]|Changes?:\s*$)/i.test(s.trim())?o="changelog":/^\s*[-*+]\s|^\s*\d+[.)]\s/.test(s)?o="list":/^(?:\t| {2,})|\S[ \t]{3,}\S/.test(s)&&(o="code");let d=n++;for(;n<a.length&&a[n].trim();){let l=a[n];if(/^---?\s*$/.test(l)||o==="quote"!==/^>/.test(l)||o==="signature"&&!/^[\w-]+-by:|^Fixes:|^Link:|^[ \t]/.test(l)||o==="prose"&&/^(?:[\w-]+-by:|Fixes:|Link:|\t| {2,}|[-*+]\s|\d+[.)]\s)/.test(l))break;n++}e.push({kind:o,text:a.slice(d,n).join(`
`)})}return e}var nt=require("react");var Nr=new Set(["p","br","div","span","a","b","strong","i","em","u","s","strike","del","ins","code","pre","kbd","samp","var","blockquote","ul","ol","li","dl","dt","dd","h1","h2","h3","h4","h5","h6","hr","table","thead","tbody","tfoot","tr","th","td","caption","colgroup","col","img","sup","sub","small","big","center","figure","figcaption","address"]),Rr=new Set(["script","style","iframe","object","embed","noscript","template","svg","math","form","input","button","select","textarea","link","meta","base","title","head","canvas","video","audio","source"]),Ir={a:new Set(["href","title"]),img:new Set(["src","alt","title"]),td:new Set(["colspan","rowspan"]),th:new Set(["colspan","rowspan"]),col:new Set(["span"]),colgroup:new Set(["span"]),ol:new Set(["start"])};function dn(r,t=!0){let i=r.trim().toLowerCase();return!!(i.startsWith("http://")||i.startsWith("https://")||t&&i.startsWith("mailto:"))}function qn(r,t){let i=0,a=0;if(!r)return{html:"",blockedImages:0,totalImages:0};let e;try{e=new DOMParser().parseFromString(r,"text/html")}catch{return{html:"",blockedImages:0,totalImages:0}}let n=document.implementation.createHTMLDocument("sanitized"),s=(d,l)=>{if(d.nodeType===Node.TEXT_NODE){l.appendChild(n.createTextNode(d.textContent??""));return}if(d.nodeType!==Node.ELEMENT_NODE)return;let u=d,h=u.tagName.toLowerCase();if(Rr.has(h))return;if(h==="img"){a+=1;let y=u.getAttribute("src")??"",C=u.getAttribute("alt")??"",D=/^https?:\/\//i.test(y.trim());if(!t.allowRemoteImages||!dn(y,!1)||!D){i+=1;let L=n.createElement("span");L.setAttribute("class","lr-img-blocked"),L.textContent=t.blockedLabel(C),l.appendChild(L);return}let R=n.createElement("img");R.setAttribute("src",y.trim()),R.setAttribute("alt",C.slice(0,200)),R.setAttribute("loading","lazy"),R.setAttribute("referrerpolicy","no-referrer"),l.appendChild(R);return}if(!Nr.has(h)){for(let y of Array.from(u.childNodes))s(y,l);return}let f=n.createElement(h),g=Ir[h];if(g!==void 0)for(let y of Array.from(u.attributes)){let C=y.name.toLowerCase();if(!C.startsWith("on")&&g.has(C)){if(C==="href"||C==="src"){h==="a"&&dn(y.value,!0)&&f.setAttribute("href",y.value.trim()),h==="img"&&dn(y.value,!1)&&f.setAttribute("src",y.value.trim());continue}if(C==="colspan"||C==="rowspan"||C==="span"||C==="start"){let D=Number(y.value);Number.isFinite(D)&&D>=1&&D<=100&&f.setAttribute(C,String(Math.floor(D)));continue}f.setAttribute(C,y.value.slice(0,500))}}h==="a"&&f.getAttribute("href")!==void 0&&(f.setAttribute("target","_blank"),f.setAttribute("rel","noopener noreferrer nofollow"));for(let y of Array.from(u.childNodes))s(y,f);l.appendChild(f)},o=e.body;if(o!==null)for(let d of Array.from(o.childNodes))s(d,n.body);return{html:n.body?.innerHTML??"",blockedImages:i,totalImages:a}}var B=require("react/jsx-runtime");function $t(r){return r.split(/(https?:\/\/[^\s<>"\]]+)/g).map((t,i)=>{if(!/^https?:\/\//.test(t))return t;let a=t.replace(/[.,;]+$/,"");return(0,B.jsxs)("span",{children:[(0,B.jsx)("a",{href:a,target:"_blank",rel:"noopener noreferrer",children:a}),t.slice(a.length)]},i)})}function Pr({text:r}){let t=new Map,i,a;return(0,B.jsx)("pre",{className:"kp-quoted-text",children:r.split(`
`).map((e,n)=>{let s=e.match(/^(?:> ?)+/)?.[0]||"",o=s.split(">").length-1,d=e.slice(s.length);for(let f of t.keys())f>o&&t.delete(f);i!==void 0&&o<i&&(i=void 0),/^--\s*$/.test(d)&&(i=o),/^(?:diff --git |--- (?:a\/|\/dev\/null)|@@ -)/.test(d)&&(a=o),a!==void 0&&(o<a||!/^(?:[ +@\\-]|diff |index |new |old |deleted |rename |similarity |Binary )/.test(d))&&(a=void 0);let l=d.trimStart().match(/^(`{3,}|~{3,})/)?.[1],u=t.get(o);u&&d.trim().startsWith(u)?t.delete(o):!u&&l&&t.set(o,l);let h=!!(u||l)||i!==void 0||a!==void 0||/^(?:\t| {2,}|[+-]\S|(?:[\w-]+-by|Fixes|Link|Cc):|#(?:include|define)\b)/i.test(d)||/[;{}]\s*$/.test(d);return(0,B.jsxs)(nt.Fragment,{children:[n>0&&`
`,s,h?(0,B.jsx)("span",{translate:"no",children:$t(d)}):d.split(/(`[^`]+`)/).map((f,g)=>f.startsWith("`")?(0,B.jsx)("code",{children:f},g):(0,B.jsx)(nt.Fragment,{children:$t(f)},g))]},n)})})}function Fn({mail:r,images:t,t:i,matches:a}){let e=(0,nt.useMemo)(()=>r.bodyFormat==="html"&&r.bodyHtml?qn(r.bodyHtml,{allowRemoteImages:t,blockedLabel:()=>i("[\u8FDC\u7A0B\u56FE\u7247]","[Remote image]")}).html:void 0,[r,t,i]);return e?(0,B.jsx)("div",{className:"kp-prose",dangerouslySetInnerHTML:{__html:e}}):(0,B.jsx)("div",{className:"kp-prose",children:Lt(r).map((n,s)=>{let o=$t(n.text);return n.kind==="quote"||n.kind==="signature"?(0,B.jsxs)("details",{"data-paragraph":s,className:"kp-fold",children:[(0,B.jsx)(He,{children:n.kind==="quote"?i("\u5F15\u7528\u90AE\u4EF6","Quoted message"):i("\u7B7E\u7F72\u4E0E\u5F15\u7528","Sign-off and references")}),n.kind==="quote"&&(0,B.jsx)("div",{className:"kp-review-slot","data-slot":s,translate:"no",children:a?.map((d,l)=>d.index===s&&(0,B.jsxs)("button",{type:"button",className:"kp-review-link","data-review-index":l,children:[(0,B.jsx)(W,{name:"diff",size:13})," ",i("\u67E5\u770B\u5BF9\u5E94\u5DEE\u5F02","View matching diff")," \xB7 ",d.location.path,":",d.location.line]},l))}),n.kind==="quote"?(0,B.jsx)(Pr,{text:n.text}):(0,B.jsx)("pre",{children:o})]},s):n.kind==="code"?(0,B.jsx)("pre",{"data-paragraph":s,children:o},s):n.kind==="list"?(0,B.jsx)("ul",{"data-paragraph":s,children:n.text.split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((d,l)=>(0,B.jsx)("li",{children:$t(d.replace(/^\s*(?:[-*+]|\d+[.)])\s+/,""))},l))},s):n.kind==="changelog"?(0,B.jsx)("blockquote",{"data-paragraph":s,"data-change-note":!0,children:o},s):(0,B.jsx)("p",{"data-paragraph":s,children:$t(n.text.replace(/\n/g," "))},s)})})}function Bn({mail:r,parts:t,select:i,showFile:a,t:e}){let[n,s]=(0,nt.useState)(!1),[o,d]=(0,nt.useState)(!1),[l,u]=(0,nt.useState)(),[h,f]=(0,nt.useState)(!1),[g,y]=(0,nt.useState)(""),C=t.findIndex(c=>c.id===r.id),D=r.patch.files,R=Math.max(1,...D.map(c=>c.additions+c.deletions));(0,nt.useEffect)(()=>{if(t.length<=1)return;let c=new AbortController;return f(!0),y(""),re("series.review",{id:r.id},c.signal).then(k=>{c.signal.aborted||u(k)}).catch(k=>{c.signal.aborted||y(ae(k,e))}).finally(()=>{c.signal.aborted||f(!1)}),()=>c.abort()},[r.id,t.length,e]);async function L(){f(!0),y("");try{u(await re("series.review",{id:r.id,fetch:!0}))}catch(c){y(ae(c,e))}finally{f(!1)}}let j=new Map((l?.parts??[]).map(c=>[c.id,c])),O=t.filter(c=>!c.isCover),M=O.length>0?O:t,E=c=>M.filter(k=>(j.get(k.id)?.[c].length??0)>0).length,I=c=>{let k=j.get(c);return k===void 0?"":[k.reviewedBy.length>0?`Reviewed-by: ${k.reviewedBy.join(", ")}`:"",k.ackedBy.length>0?`Acked-by: ${k.ackedBy.join(", ")}`:"",k.testedBy.length>0?`Tested-by: ${k.testedBy.join(", ")}`:""].filter(Boolean).join(`
`)};return(0,B.jsxs)(B.Fragment,{children:[t.length>1&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(He,{children:[(0,B.jsx)(W,{name:"envelope"}),e("\u8865\u4E01\u7CFB\u5217","Patch series")," ",(0,B.jsx)("small",{children:t.length})]}),(0,B.jsxs)("div",{className:"kp-series-nav",children:[e("\u7CFB\u5217\u4F4D\u7F6E","Series position")," ",Math.max(0,C+1)," / ",t.length,(0,B.jsx)("span",{className:"kp-flex"}),[[-1,e("\u4E0A\u4E00\u5C01","Previous")],[1,e("\u4E0B\u4E00\u5C01","Next")]].map(([c,k])=>{let P=t[C+Number(c)];return(0,B.jsx)("button",{disabled:!P,onClick:()=>i(P),children:k},c)})]}),(0,B.jsx)("div",{className:"kp-series-review",role:"status",children:l?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"reviewed",children:[e("\u5DF2\u8BC4\u5BA1","Reviewed")," ",E("reviewedBy"),"/",M.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"acked",children:[e("\u5DF2\u786E\u8BA4","Acked")," ",E("ackedBy"),"/",M.length]}),(0,B.jsxs)("span",{className:"kp-review-chip","data-kind":"tested",children:[e("\u5DF2\u6D4B\u8BD5","Tested")," ",E("testedBy"),"/",M.length]}),l.missing>0&&(0,B.jsx)("button",{type:"button",className:"kp-review-load",disabled:h,onClick:()=>{L()},children:h?e("\u52A0\u8F7D\u4E2D\u2026","Loading\u2026"):e(`\u52A0\u8F7D\u7F3A\u5931\u8BC4\u5BA1\uFF08${l.missing}\uFF09`,`Load missing (${l.missing})`)}),g&&(0,B.jsx)("span",{role:"alert",children:g})]}):h?(0,B.jsx)("span",{children:e("\u6B63\u5728\u8BFB\u53D6\u8BC4\u5BA1\u72B6\u6001\u2026","Reading review status\u2026")}):g?(0,B.jsx)("span",{role:"alert",children:g}):null}),t.map((c,k)=>(0,B.jsx)(ht,{open:n||t.length<=5||k===0||Math.abs(k-Math.max(C,1))<=1,children:(0,B.jsxs)("button",{disabled:c.id===r.id,onClick:()=>i(c),children:[(0,B.jsx)("code",{children:c.isCover?"00":String(c.patchIndex??"\u2013").padStart(2,"0")}),(0,B.jsx)("span",{children:c.baseSubject}),j.get(c.id)&&(0,B.jsxs)("span",{className:"kp-review-tags",title:I(c.id),children:[(j.get(c.id)?.reviewedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"reviewed",children:["R",j.get(c.id).reviewedBy.length]}),(j.get(c.id)?.ackedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"acked",children:["A",j.get(c.id).ackedBy.length]}),(j.get(c.id)?.testedBy.length??0)>0&&(0,B.jsxs)("span",{"data-kind":"tested",children:["T",j.get(c.id).testedBy.length]})]}),(0,B.jsx)(W,{name:"right",size:12})]})},c.id)),t.length>5&&(0,B.jsx)(Ht,{expanded:n,onClick:()=>s(!n),children:n?e("\u6536\u8D77\u7CFB\u5217\u76EE\u5F55","Collapse series list"):e("\u663E\u793A\u5B8C\u6574\u7CFB\u5217","Show complete series")})]}),D.length>0&&(0,B.jsxs)("details",{open:!0,className:"kp-attachment",children:[(0,B.jsxs)(He,{children:[(0,B.jsx)(W,{name:"files"}),e("\u53D8\u66F4\u6587\u4EF6","Changed files")," ",(0,B.jsxs)("small",{children:[D.length," \xB7 +",r.patch.additions," \u2212",r.patch.deletions]})]}),D.map((c,k)=>(0,B.jsx)(ht,{open:o||k<5,children:(0,B.jsxs)("button",{onClick:()=>a(c.path),children:[(0,B.jsx)("span",{className:"kp-path",children:c.path}),(0,B.jsxs)("small",{className:"kp-plus",children:["+",c.additions]}),(0,B.jsxs)("small",{className:"kp-minus",children:["\u2212",c.deletions]}),(0,B.jsxs)("i",{className:"kp-statbar","aria-hidden":"true",children:[(0,B.jsx)("i",{style:{width:100*c.additions/R+"%"}}),(0,B.jsx)("b",{style:{width:100*c.deletions/R+"%"}})]})]})},c.path)),D.length>5&&(0,B.jsx)(Ht,{expanded:o,onClick:()=>d(!o),children:o?e("\u6536\u8D77\u6587\u4EF6\u5217\u8868","Collapse file list"):e("\u663E\u793A\u5168\u90E8\u6587\u4EF6","Show all files")})]})]})}var rt=require("react");var Vt=class{diff(t,i,a={}){let e;typeof a=="function"?(e=a,a={}):"callback"in a&&(e=a.callback);let n=this.castInput(t,a),s=this.castInput(i,a),o=this.removeEmpty(this.tokenize(n,a)),d=this.removeEmpty(this.tokenize(s,a));return this.diffWithOptionsObj(o,d,a,e)}diffWithOptionsObj(t,i,a,e){var n;let s=L=>{if(L=this.postProcess(L,a),e){setTimeout(function(){e(L)},0);return}else return L},o=i.length,d=t.length,l=1,u=o+d;a.maxEditLength!=null&&(u=Math.min(u,a.maxEditLength));let h=(n=a.timeout)!==null&&n!==void 0?n:1/0,f=Date.now()+h,g=[{oldPos:-1,lastComponent:void 0}],y=this.extractCommon(g[0],i,t,0,a);if(g[0].oldPos+1>=d&&y+1>=o)return s(this.buildValues(g[0].lastComponent,i,t));let C=-1/0,D=1/0,R=()=>{for(let L=Math.max(C,-l);L<=Math.min(D,l);L+=2){let j,O=g[L-1],M=g[L+1];O&&(g[L-1]=void 0);let E=!1;if(M){let c=M.oldPos-L;E=M&&0<=c&&c<o}let I=O&&O.oldPos+1<d;if(!E&&!I){g[L]=void 0;continue}if(!I||E&&O.oldPos<M.oldPos?j=this.addToPath(M,!0,!1,0,a):j=this.addToPath(O,!1,!0,1,a),y=this.extractCommon(j,i,t,L,a),j.oldPos+1>=d&&y+1>=o)return s(this.buildValues(j.lastComponent,i,t))||!0;g[L]=j,j.oldPos+1>=d&&(D=Math.min(D,L-1)),y+1>=o&&(C=Math.max(C,L+1))}l++};if(e)(function L(){setTimeout(function(){if(l>u||Date.now()>f)return e(void 0);R()||L()},0)})();else for(;l<=u&&Date.now()<=f;){let L=R();if(L)return L}}addToPath(t,i,a,e,n){let s=t.lastComponent;return s&&!n.oneChangePerToken&&s.added===i&&s.removed===a?{oldPos:t.oldPos+e,lastComponent:{count:s.count+1,added:i,removed:a,previousComponent:s.previousComponent}}:{oldPos:t.oldPos+e,lastComponent:{count:1,added:i,removed:a,previousComponent:s}}}extractCommon(t,i,a,e,n){let s=i.length,o=a.length,d=t.oldPos,l=d-e,u=0;for(;l+1<s&&d+1<o&&this.equals(a[d+1],i[l+1],n);)l++,d++,u++,n.oneChangePerToken&&(t.lastComponent={count:1,previousComponent:t.lastComponent,added:!1,removed:!1});return u&&!n.oneChangePerToken&&(t.lastComponent={count:u,previousComponent:t.lastComponent,added:!1,removed:!1}),t.oldPos=d,l}equals(t,i,a){return a.comparator?a.comparator(t,i):t===i||!!a.ignoreCase&&t.toLowerCase()===i.toLowerCase()}removeEmpty(t){let i=[];for(let a=0;a<t.length;a++)t[a]&&i.push(t[a]);return i}castInput(t,i){return t}tokenize(t,i){return Array.from(t)}join(t){return t.join("")}postProcess(t,i){return t}get useLongestToken(){return!1}buildValues(t,i,a){let e=[],n;for(;t;)e.push(t),n=t.previousComponent,delete t.previousComponent,t=n;e.reverse();let s=e.length,o=0,d=0,l=0;for(;o<s;o++){let u=e[o];if(u.removed)u.value=this.join(a.slice(l,l+u.count)),l+=u.count;else{if(!u.added&&this.useLongestToken){let h=i.slice(d,d+u.count);h=h.map(function(f,g){let y=a[l+g];return y.length>f.length?y:f}),u.value=this.join(h)}else u.value=this.join(i.slice(d,d+u.count));d+=u.count,u.added||(l+=u.count)}}return e}};var pn=class extends Vt{constructor(){super(...arguments),this.tokenize=Dr}equals(t,i,a){return a.ignoreWhitespace?((!a.newlineIsToken||!t.includes(`
`))&&(t=t.trim()),(!a.newlineIsToken||!i.includes(`
`))&&(i=i.trim())):a.ignoreNewlineAtEof&&!a.newlineIsToken&&(t.endsWith(`
`)&&(t=t.slice(0,-1)),i.endsWith(`
`)&&(i=i.slice(0,-1))),super.equals(t,i,a)}},Wn=new pn;function un(r,t,i){return Wn.diff(r,t,i)}function Dr(r,t){t.stripTrailingCr&&(r=r.replace(/\r\n/g,`
`));let i=[],a=r.split(/(\n|\r\n)/);a[a.length-1]||a.pop();for(let e=0;e<a.length;e++){let n=a[e];e%2&&!t.newlineIsToken?i[i.length-1]+=n:i.push(n)}return i}var ce=require("react/jsx-runtime");async function On(r,t,i){let a=await et({id:r,fetch:!0},t);if(!a.mail)throw Error(a.error||i("\u7F3A\u5C11\u7248\u672C\u539F\u4FE1","Missing revision message"));let e=a.summary.patchTotal||1,n=u=>new Map(u.filter(h=>h.patchIndex&&!h.isCover).map(h=>[h.patchIndex,h])),s=n(a.seriesParts||[]);(e>1||a.summary.isCover)&&s.size<e&&(await re("thread.load",{id:r,fetchRemote:!0},t),a=await et({id:r,fetch:!1},t),s=n(a.seriesParts||[]));let o=e===1&&!a.summary.isCover?[r]:Array.from({length:e},(u,h)=>s.get(h+1)?.id),d=o.flatMap((u,h)=>u?[]:[h+1]);if(d.length)throw Error(i("\u6B64\u7248\u672C\u7F3A\u5C11\u5B50\u8865\u4E01 ","Missing patches in this revision: ")+d.join(", "));let l=new Map;for(let u of o){let h=u===r?a.mail:(await et({id:u,fetch:!0},t)).mail;if(!h?.patch.files.length||h.patch.truncated)throw Error(i("\u7F3A\u5C11\u5B8C\u6574\u5DEE\u5F02\uFF1A","Missing complete diff: ")+u);for(let f of h.patch.files){if(f.isBinary)throw Error(i("\u6B64\u7248\u672C\u542B\u4E8C\u8FDB\u5236\u53D8\u66F4\uFF0C\u9700\u67E5\u770B\u539F\u59CB\u8865\u4E01\uFF1A","Binary changes require the original patch: ")+f.path);let g=[...f.headerLines,...f.hunks.flatMap(y=>["@@ -"+y.oldStart+","+y.oldLines+" +"+y.newStart+","+y.newLines+" @@ "+y.header,...y.lines.map(C=>C.type+C.text)])];l.set(f.path,(l.get(f.path)||"")+g.join(`
`)+`
`)}}return l}function $n({compareFrom:r,mail:t,items:i,t:a,select:e,original:n}){let s=i.filter(M=>M.id!==t.id&&M.version!==t.patchVersion).sort((M,E)=>(E.version??0)-(M.version??0)),[o,d]=(0,rt.useState)(r||s[0]?.id||""),[l,u]=(0,rt.useState)(),[h,f]=(0,rt.useState)(!1),[g,y]=(0,rt.useState)(""),[C,D]=(0,rt.useState)(""),R=(0,rt.useRef)();(0,rt.useEffect)(()=>()=>R.current?.abort(),[]),(0,rt.useEffect)(()=>{r&&s.some(M=>M.id===r)&&L()},[r]);async function L(){let M=new AbortController;R.current=M,f(!0),u(void 0),y("");try{let E=await On(o,M.signal,a),I=await On(t.id,M.signal,a);M.signal.aborted||(u([E,I]),D([...new Set([...E.keys(),...I.keys()])].find(c=>E.get(c)!==I.get(c))||""))}catch(E){M.signal.aborted||y(ae(E,a))}finally{M.signal.aborted||f(!1)}}let j=(0,rt.useMemo)(()=>l&&C?un(l[0].get(C)||"",l[1].get(C)||"",{timeout:350}):void 0,[l,C]),O=Lt(t).filter(M=>M.kind==="changelog");return(0,ce.jsxs)("section",{className:"kp-document",children:[(0,ce.jsx)("div",{className:"kp-section-head",children:(0,ce.jsx)("h3",{children:a("\u7248\u672C\u8BB0\u5F55","Revision history")})}),O.length>0?(0,ce.jsxs)("div",{className:"kp-rev-note",children:[(0,ce.jsx)("strong",{children:a("\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E","Author\u2019s change notes")}),O.map((M,E)=>(0,ce.jsx)("pre",{children:M.text},E)),(0,ce.jsx)("button",{onClick:n,children:a("\u5B9A\u4F4D\u539F\u6BB5","Show in letter")})]}):(0,ce.jsx)("p",{className:"kp-muted",children:a("\u5F53\u524D\u90AE\u4EF6\u672A\u8BC6\u522B\u5230\u4F5C\u8005\u7684\u4FEE\u8BA2\u8BF4\u660E\u3002","No explicit changelog found in this message.")}),(0,ce.jsx)("div",{className:"kp-related",children:i.map(M=>(0,ce.jsxs)("button",{disabled:M.id===t.id,onClick:()=>e(M.id,M.subject),children:[(0,ce.jsxs)("code",{children:["v",M.version??"?"]}),(0,ce.jsx)("span",{children:M.subject})]},M.id))}),s.length?(0,ce.jsxs)("div",{className:"kp-tools",children:[(0,ce.jsx)("select",{"aria-label":a("\u5BF9\u7167\u7248\u672C","Compare revision"),disabled:h,value:o,onChange:M=>{u(void 0),y(""),d(M.target.value)},children:s.map(M=>(0,ce.jsxs)("option",{value:M.id,children:["v",M.version," \u2192 v",t.patchVersion]},M.id))}),(0,ce.jsx)("button",{disabled:h,onClick:L,children:h?a("\u8BFB\u53D6\u4E24\u7248\u8865\u4E01\u2026","Loading both revisions\u2026"):a("\u6BD4\u8F83\u8865\u4E01\u6587\u672C","Compare patch text")})]}):(0,ce.jsx)("p",{children:a("\u5C1A\u672A\u6536\u5F55\u53EF\u5173\u8054\u7684\u5176\u4ED6\u7248\u672C\u3002","No other linked revision is cached.")}),g&&(0,ce.jsx)("p",{role:"alert",className:"kp-notice",children:g}),l&&(C?(0,ce.jsxs)(ce.Fragment,{children:[(0,ce.jsxs)("label",{children:[a("\u6709\u53D8\u5316\u7684\u6587\u4EF6","Changed file")," ",(0,ce.jsx)("select",{value:C,onChange:M=>D(M.target.value),children:[...new Set([...l[0].keys(),...l[1].keys()])].filter(M=>l[0].get(M)!==l[1].get(M)).map(M=>(0,ce.jsx)("option",{children:M},M))})]}),j?(0,ce.jsx)("pre",{className:"kp-rev-code",children:j.map((M,E)=>(0,ce.jsx)("span",{"data-side":M.added?"new":M.removed?"old":"both",children:M.value},E))}):(0,ce.jsx)("p",{children:a("\u6587\u4EF6\u5DEE\u5F02\u592A\u5927\uFF0C\u53EF\u5206\u522B\u5BFC\u51FA\u4E24\u7248\u8865\u4E01\u6BD4\u8F83\u3002","Large diff. Export each patch to compare.")})]}):(0,ce.jsx)("p",{children:a("\u5DF2\u6BD4\u5BF9\u5B8C\u6574\u8865\u4E01\uFF0C\u6587\u4EF6\u5DEE\u5F02\u6587\u672C\u4E00\u81F4\u3002","Complete patch texts match.")}))]})}var Ve=require("react");function fn(r){return Math.min(3600,Math.max(600,Math.floor((r||24e3)*.22)))}async function*tn(r,t,{language:i,budget:a,t:e},n){let s=fn(a),o=!1;for(let d=0;d<r.length&&!n.aborted;){let l=[],u=0;for(let C=d;C<r.length;C++){let D="[[P"+(l.length+1)+`]]
`+r[C];if(l.length&&(o||u+D.length+2>s))break;l.push(D),u+=D.length+2}let h="",f="";if(await Dt({mailId:t,action:"translate",scope:"selection",language:i,selectionText:l.join(`

`),question:"Output exactly one [[Pn]] marker and its translation for each passage, in order. Do not add explanations or original text."},{onDelta:C=>{h+=C},onError:C=>{f=C.message||e("\u7FFB\u8BD1\u5931\u8D25","Translation failed")}},n),n.aborted)return;if(f)throw Error(f);let g=[...h.matchAll(/\[\[P(\d+)\]\]([\s\S]*?)(?=\[\[P\d+\]\]|$)/g)],y=g.map(C=>C[2].trim());if(g.length!==l.length||g.some((C,D)=>Number(C[1])!==D+1)||y.some(C=>!C)){if(l.length>1){o=!0;continue}let C=h.replace(/\[\[P\d+\]\]/g,"").trim();if(!C)throw Error(e("\u8BD1\u6587\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5\u3002","Empty translation. Please retry."));y=[C]}yield{offset:d,values:y},d+=y.length}}var Mt=require("react");function Vn(r){return r.split(`
`).some(t=>/^> ?(?:[+-](?![+-])|diff --git |@@ |.*(?:[();{}]|->|=>))/.test(t))}function _n(r,t){let i=[],a,e,n=[];function s(){let o=n;if(n=[],!o.length||!o.some(l=>/[\w]{3}/.test(l)&&(/^[+-]/.test(l)||/[();{}]|->/.test(l))))return;let d;for(let l of t)if(!(a&&a!==l.path&&a!==l.oldPath&&a!==l.newPath)){for(let u of l.hunks)if(!(e!==void 0&&u.newStart!==e))for(let h=0;h+o.length<=u.lines.length;h++){if(!o.every((y,C)=>{let D=u.lines[h+C];return y===D.type+D.text||!/^[+-]/.test(y)&&y===D.text}))continue;if(d)return;let f=u.lines[h+Math.max(0,o.findIndex(y=>/^[+-]/.test(y)))],g=f.type==="-"?f.oldNo:f.newNo;g!==void 0&&(d={path:l.path,line:g,side:f.type==="-"?"old":"new"})}}d&&i.push(d)}for(let o of r.split(`
`)){let d=/^> ?(.*)$/.exec(o)?.[1];if(d===void 0||d.startsWith(">")||!d.trim()){s();continue}let l=/^diff --git a\/.+ b\/(.+)$/.exec(d),u=/^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(d);l||u||/^(?:index |--- |\+\+\+ |new file mode |deleted file mode )/.test(d)?(s(),l&&(a=l[1],e=void 0),u&&(e=Number(u[1])),d.startsWith("+++ b/")&&(a=d.slice(6))):/^[ +\-\t]|[();{}]|->/.test(d)?n.push(d):s()}return s(),i}function Kn(r,t){let i=(0,Mt.useMemo)(()=>{let s=[];for(let[o,d]of Lt(r).entries())if(d.kind==="quote")for(let l of d.text.split(`
`)){let u=l.match(/^(?:> ?)+/)?.[0]??"",h=u.split(">").length-1,f=s.at(-1),g="> "+l.slice(u.length);f?.index===o&&f.depth===h?f.lines.push(g):s.push({index:o,depth:h,lines:[g]})}return s.map(({index:o,depth:d,lines:l})=>({index:o,depth:d,text:l.join(`
`)})).filter(o=>Vn(o.text))},[r]),a=(0,Mt.useRef)(new Map),[e,n]=(0,Mt.useState)();return(0,Mt.useEffect)(()=>{if(!t||!i.length||e?.source===r)return;let s=new AbortController;async function o(){let d=[],l=new Set([r.id.toLowerCase()]),u=r,h=Math.max(...i.map(f=>f.depth));for(let f=1;f<=h;f++){let g=u.inReplyTo||u.references?.at(-1);if(!g||l.has(g.toLowerCase()))break;let y=g.toLowerCase();l.add(y);let C=a.current.get(y)??(await et({id:g,fetch:!0},s.signal)).mail;if(s.signal.aborted)return;if(!C||C.id.toLowerCase()!==y)break;if(a.current.set(y,C),C.isPatch&&!C.patch.truncated)for(let D of i.filter(R=>R.depth===f))for(let R of _n(D.text,C.patch.files))d.push({index:D.index,location:R,mail:C});u=C}s.signal.aborted||n({source:r,matches:d})}return o().catch(()=>{}),()=>s.abort()},[r,i,t,e]),e?.source===r?e.matches:Er}var Er=[];var Le=require("react/jsx-runtime");function Ar(r,t,i){t.replaceChildren(...Array.from(r.childNodes,n=>n.cloneNode(!0)));let a=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),e=[];for(;a.nextNode();){let n=a.currentNode,s=n.data;if(!(!s.trim()||!/\p{L}/u.test(s)||/^\s*(?:https?:\/\/|\S+@\S+\s*$)/i.test(s)||n.parentElement?.closest('pre:not(.kp-quoted-text),code,kbd,samp,summary,[translate="no"],.kp-signature')))for(let o=0;o<s.length;){let d=Math.min(o+i-24,s.length);if(d<s.length){let l=s.lastIndexOf(" ",d);l>o+i/3&&(d=l+1)}s.slice(o,d).trim()&&e.push({node:n,original:s,start:o,end:d}),o=d}}return{passages:e,cursor:0}}function Un({mail:r,language:t,budget:i,visible:a,images:e,t:n,inspect:s},o){let d=(0,Ve.useRef)(null),l=(0,Ve.useRef)(null),u=(0,Ve.useRef)(),[h,f]=(0,Ve.useState)(0),[g,y]=(0,Ve.useState)(""),[C,D]=(0,Ve.useState)(0),R=fn(i);(0,Ve.useLayoutEffect)(()=>{u.current=void 0,f(0),y("")},[r,t,e,R]),(0,Ve.useLayoutEffect)(()=>{if(o&&!u.current&&d.current&&l.current&&(u.current=Ar(d.current,l.current,R),f(u.current.passages.length)),!u.current)return;let E=(o?d:l).current?.querySelectorAll("details"),I=(o?l:d).current?.querySelectorAll("details");E?.forEach((c,k)=>{I?.[k]&&(I[k].open=c.open)})},[r,e,t,R,o]),(0,Ve.useEffect)(()=>{if(!o||!a||!u.current)return;let E=u.current,I=new AbortController;async function c(){let k=E.passages.slice(E.cursor).map(P=>P.original.slice(P.start,P.end));for await(let{values:P}of tn(k,r.id,{language:t,budget:i,t:n},I.signal)){if(I.signal.aborted)return;let x=new Set;P.forEach((A,F)=>{let T=E.passages[E.cursor+F],Q=T.original.slice(T.start,T.end);T.translation=Q.replace(/^(\s*)[\s\S]*?(\s*)$/,(Z,m,q)=>m+A+q),x.add(T.node)});for(let A of x){let F=E.passages.filter(m=>m.node===A),T=0,Q="",Z=F[0].original;for(let m of F)Q+=Z.slice(T,m.start)+(m.translation??Z.slice(m.start,m.end)),T=m.end;A.data=Q+Z.slice(T)}E.cursor+=P.length,f(E.passages.length-E.cursor)}}return c().catch(k=>{I.signal.aborted||y(ae(k,n))}),()=>I.abort()},[o,a,r,e,t,i,C,n]);let L=Kn(r,a);(0,Ve.useLayoutEffect)(()=>{if(!(!o||!l.current||!d.current))for(let E of l.current.querySelectorAll(".kp-review-slot")){let I=d.current.querySelector(`[data-slot="${E.dataset.slot}"]`);I&&E.replaceChildren(...Array.from(I.childNodes,c=>c.cloneNode(!0)))}},[L,o,r,e,t,R]);function j(E){let I=E.target.closest("button[data-review-index]"),c=I&&L[Number(I.dataset.reviewIndex)];I&&c&&s({mail:c.mail,location:c.location,origin:I})}let O=o&&!g&&h>0;return{content:(0,Le.jsxs)(Le.Fragment,{children:[o&&g&&(0,Le.jsxs)("div",{className:"kp-notice",role:"alert",children:[g,(0,Le.jsx)("button",{onClick:()=>{y(""),D(E=>E+1)},children:n("\u91CD\u8BD5","Retry")})]}),(0,Le.jsx)("div",{ref:d,hidden:o,onClick:j,children:(0,Le.jsx)(Fn,{mail:r,images:e,t:n,matches:L})}),(0,Le.jsx)("div",{ref:l,hidden:!o,onClick:j})]}),running:O,readText:()=>(o?l:d).current?.innerText||""}}function Qn(r){let{content:t,running:i}=Un(r,r.translated);return(0,Le.jsxs)(Le.Fragment,{children:[i&&(0,Le.jsx)("small",{role:"status",children:r.t("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),t]})}function Yn(r){let{mail:t,t:i,notify:a}=r,[e,n]=(0,Ve.useState)(!1),{content:s,running:o,readText:d}=Un(r,e);return(0,Le.jsxs)("article",{className:"kp-letter-card",children:[(0,Le.jsxs)("header",{className:"kp-section-head",children:[(0,Le.jsx)("h3",{children:t.isCover?i("\u7CFB\u5217\u8BF4\u660E","Cover letter"):t.isPatch?i("\u8865\u4E01\u8BF4\u660E","Patch description"):i("\u90AE\u4EF6\u6B63\u6587","Message")}),(0,Le.jsx)("span",{className:"kp-flex"}),o&&(0,Le.jsx)("small",{role:"status",children:i("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,Le.jsxs)("button",{className:"kp-btn","aria-pressed":e,onClick:()=>n(!e),children:[(0,Le.jsx)(W,{name:"translate",size:14}),e?i("\u663E\u793A\u539F\u6587","Show original"):i("\u7FFB\u8BD1","Translate")]}),(0,Le.jsx)(ke,{icon:"copy",label:i("\u590D\u5236\u6B63\u6587","Copy body"),onClick:async()=>a(await Et(d())?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))})]}),s]})}var qe=require("react");var ee=require("react/jsx-runtime");function zr({id:r,...t}){let{t:i}=t,[a,e]=(0,qe.useState)(),[n,s]=(0,qe.useState)(""),[o,d]=(0,qe.useState)(0);return(0,qe.useEffect)(()=>{let l=new AbortController;return s(""),et({id:r,fetch:!0},l.signal).then(u=>{l.signal.aborted||(e(u),s(u.error||""))}).catch(u=>{l.signal.aborted||s(ae(u,i))}),()=>l.abort()},[r,o]),a?.mail?(0,ee.jsx)(Qn,{mail:a.mail,images:!1,...t}):n?(0,ee.jsxs)("p",{role:"alert",children:[n,(0,ee.jsx)("button",{onClick:()=>d(l=>l+1),children:i("\u91CD\u8BD5","Retry")})]}):(0,ee.jsx)("small",{children:i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026")})}function Gn({thread:r,id:t,locale:i,language:a,budget:e,visible:n,inspect:s,t:o,busy:d,error:l,load:u,open:h}){let[f,g]=(0,qe.useState)(!1),[y,C]=(0,qe.useState)(()=>new Map),[D,R]=(0,qe.useState)(""),[L,j]=(0,qe.useState)(new Set),[O,M]=(0,qe.useState)(),E=(0,qe.useRef)(new Map),I=(0,qe.useMemo)(()=>{let k=r?.flat??[],P=new Map(k.map(F=>[F.id,F])),x=new Map,A=new Set;return k.map(F=>{let T=F.parentId?P.get(F.parentId):void 0;T&&(L.has(T.id)||A.has(T.id))&&A.add(F.id);let Q=T?(x.get(T.id)??0)+1:0;return x.set(F.id,Q),{node:F,parent:T,level:Q,visible:!A.has(F.id)}})},[r,L]),c=(0,qe.useMemo)(()=>{let k=I.filter(({node:P,visible:x})=>x&&P.id!==O).map(({node:P})=>P.excerpt||P.summary.baseSubject).filter(P=>P&&!y.has(P));return[...new Set(k)]},[I,O,y]);return(0,qe.useEffect)(()=>{if(!n||!f||D||!c.length)return;let k=new AbortController;async function P(){for await(let{values:x}of tn(c,t,{language:a,budget:e,t:o},k.signal)){if(k.signal.aborted)return;C(A=>{let F=new Map(A);return x.forEach((T,Q)=>F.set(c[Q],T)),F});return}}return P().catch(x=>{k.signal.aborted||R(ae(x,o))}),()=>k.abort()},[n,f,c,t,a,e,o,D]),(0,ee.jsxs)("section",{className:"kp-discussion",children:[(0,ee.jsxs)("header",{className:"kp-section-head",children:[(0,ee.jsxs)("h3",{children:[o("\u8BA8\u8BBA\u8BB0\u5F55","Discussion")," ",(0,ee.jsx)("small",{children:o("\u5DF2\u6536\u5F55 "+(r?.count??0)+" \u5C01\uFF0C\u542B\u539F\u4FE1",(r?.count??0)+" messages including original")})]}),(0,ee.jsx)("span",{className:"kp-flex"}),f&&c.length>0&&!D&&(0,ee.jsx)("small",{role:"status",children:o("\u6B63\u5728\u7FFB\u8BD1\u2026","Translating\u2026")}),(0,ee.jsxs)("button",{className:"kp-btn","aria-pressed":f,disabled:!I.length,onClick:()=>{R(""),g(!f)},children:[(0,ee.jsx)(W,{name:"translate",size:14}),f?o("\u663E\u793A\u539F\u6587","Show original"):o("\u7FFB\u8BD1","Translate")]}),r?.source!=="remote-thread"&&(0,ee.jsxs)("button",{className:"kp-btn",onClick:u,disabled:d,children:[(0,ee.jsx)(W,{name:"download",size:13}),d?o("\u8BFB\u53D6\u4E2D\u2026","Loading\u2026"):o("\u8865\u5168\u8BA8\u8BBA\u4E32","Load full thread")]})]}),f&&D&&(0,ee.jsxs)("p",{className:"kp-notice",role:"alert",children:[D," ",(0,ee.jsx)("button",{onClick:()=>R(""),children:o("\u91CD\u8BD5","Retry")})]}),l&&(0,ee.jsx)("p",{className:"kp-notice",role:"alert",children:l}),!I.length&&(0,ee.jsx)("p",{className:"kp-muted",children:o("\u5C1A\u672A\u6536\u5F55\u56DE\u590D\u3002","No replies cached.")}),I.map(({node:k,parent:P,level:x,visible:A})=>{let F=k.excerpt||k.summary.baseSubject,T=O===k.id,Q=P&&(P.summary.fromName||P.summary.fromEmail),Z=k.summary.fromName||k.summary.fromEmail;return(0,ee.jsx)(ht,{open:A,children:(0,ee.jsxs)("article",{ref:m=>{m?E.current.set(k.id,m):E.current.delete(k.id)},tabIndex:-1,className:"kp-thread-card","data-current":k.id===t,style:{marginInlineStart:Math.min(x,4)*10},children:[(0,ee.jsxs)("header",{children:[(0,ee.jsx)("strong",{children:Z}),(0,ee.jsx)("time",{children:vt(k.summary.date,i)}),(0,ee.jsx)("span",{className:"kp-flex"}),k.children.length>0&&(0,ee.jsx)(ke,{icon:"right",expanded:!L.has(k.id),count:k.children.length,label:L.has(k.id)?o("\u5C55\u5F00\u56DE\u590D","Show replies"):o("\u6298\u53E0\u56DE\u590D","Fold replies"),onClick:()=>j(m=>{let q=new Set(m);return q.has(k.id)?q.delete(k.id):q.add(k.id),q})}),(0,ee.jsx)(ke,{icon:"envelope",label:o("\u9605\u8BFB\u8FD9\u5C01\u4FE1","Read message"),onClick:()=>h(k.id)})]}),(0,ee.jsxs)("div",{className:"kp-reply-actions",children:[P&&(0,ee.jsxs)("button",{className:"kp-parent",title:o("\u56DE\u590D ","Reply to ")+Q,onClick:()=>{let m=E.current.get(P.id);m?.focus({preventScroll:!0}),m?.scrollIntoView({block:"nearest"})},children:[(0,ee.jsx)(W,{name:"reply",size:12}),(0,ee.jsxs)("span",{children:[o("\u56DE\u590D ","Reply to "),Q]})]}),(0,ee.jsx)(Ht,{expanded:T,onClick:()=>M(T?void 0:k.id),children:T?o("\u6536\u8D77\u6B63\u6587","Collapse message"):o("\u5C55\u5F00\u6B63\u6587","Expand message")})]}),!T&&F&&(0,ee.jsx)("button",{className:"kp-reply-preview",onClick:m=>{m.currentTarget.closest("article")?.querySelector(".kp-disclosure-action")?.focus({preventScroll:!0}),M(k.id)},children:f&&y.get(F)||F}),(0,ee.jsx)(ht,{open:T,children:(0,ee.jsx)(zr,{inspect:s,id:k.id,t:o,language:a,budget:e,translated:f,visible:n&&A&&T})})]})},k.id)})]})}var dt=require("react");var st=require("react");var ot=require("react/jsx-runtime");function Zn({choices:r,current:t,busy:i,t:a,send:e}){let[n,s]=(0,st.useState)(""),[o,d]=(0,st.useState)(!1),[l,u]=(0,st.useState)(-1),h=JSON.stringify([t.scope,t.filePath]),[f,g]=(0,st.useState)(),y=f?.context===h?f.task:t,C=(0,st.useRef)(null),D=(0,st.useRef)(null),R=(0,st.useId)(),L=n.toLowerCase().trim(),j=r.filter(c=>c.label.toLowerCase().includes(L)).sort((c,k)=>+(k.scope===t.scope)-+(c.scope===t.scope)),O=o&&j.length>0,M=O&&l>=0&&l<j.length?l:-1;function E(c){g({task:c,context:h}),s(c.label),u(-1),C.current?.focus(),d(!1)}function I(){d(!1),u(-1)}return(0,st.useLayoutEffect)(()=>{if(M<0||!D.current)return;let c=D.current.children[M];c.offsetTop<D.current.scrollTop?D.current.scrollTop=c.offsetTop:c.offsetTop+c.offsetHeight>D.current.scrollTop+D.current.clientHeight&&(D.current.scrollTop=c.offsetTop+c.offsetHeight-D.current.clientHeight)},[M]),(0,ot.jsxs)(ot.Fragment,{children:[(0,ot.jsxs)("p",{className:"kp-question-scope",children:[a("\u63D0\u95EE\u5BF9\u8C61","Ask about")," \xB7 ",(0,ot.jsx)("strong",{children:y.filePath||y.source})]}),(0,ot.jsxs)("form",{className:"kp-question",onBlur:c=>{c.currentTarget.contains(c.relatedTarget)||I()},onSubmit:c=>{c.preventDefault();let k=n.trim();!k||i||(I(),e(y,k),s(""),g(void 0))},children:[O&&(0,ot.jsx)("div",{id:R,ref:D,role:"listbox","aria-label":a("\u63A8\u8350\u95EE\u9898","Suggested questions"),className:"kp-question-menu",children:j.map((c,k)=>(0,ot.jsx)("button",{type:"button",role:"option",tabIndex:-1,id:R+"-"+k,"aria-selected":M===k,onMouseDown:P=>P.preventDefault(),onClick:()=>E(c),children:c.label},c.scope+c.label))}),(0,ot.jsx)("input",{ref:C,role:"combobox","aria-label":a("\u7EE7\u7EED\u8FFD\u95EE","Ask a follow-up"),"aria-autocomplete":"list","aria-expanded":O,"aria-controls":O?R:void 0,"aria-activedescendant":M>=0?R+"-"+M:void 0,autoComplete:"off",value:n,maxLength:900,placeholder:a("\u7EE7\u7EED\u8FFD\u95EE\u2026","Ask a follow-up\u2026"),onFocus:()=>d(!0),onClick:()=>d(!0),onChange:c=>{s(c.target.value),c.target.value.trim()||g(void 0),d(!0),u(-1)},onKeyDown:c=>{if(c.nativeEvent.isComposing){c.key==="Enter"&&c.preventDefault();return}c.key==="Escape"&&o?(c.preventDefault(),c.stopPropagation(),I()):(c.key==="ArrowDown"||c.key==="ArrowUp")&&j.length?(c.preventDefault(),d(!0),u(M<0?c.key==="ArrowDown"?0:j.length-1:(M+(c.key==="ArrowDown"?1:-1)+j.length)%j.length)):c.key==="Enter"&&M>=0&&(c.preventDefault(),E(j[M]))}}),(0,ot.jsx)(ke,{icon:"send",type:"submit",label:a("\u53D1\u9001\u95EE\u9898","Send question"),disabled:i||!n.trim()})]})]})}var te=require("react/jsx-runtime");function Jn({id:r,initial:t,timeline:i,choices:a,current:e,evidence:n,viewSource:s,language:o,t:d,close:l,notify:u}){let[h,f]=(0,dt.useState)(!1),[g,y]=(0,dt.useState)([]),C=(0,dt.useRef)(),D=(0,dt.useRef)(null),R=(0,dt.useRef)(!0),L=g.at(-1),j=L?.answer.length??0,O=g.length>0,M=L?.status==="busy";function E(){C.current?.abort(),y(c=>c.map((k,P)=>P===c.length-1&&k.status==="busy"?{...k,status:"stopped"}:k))}function I(c,k,P){C.current?.abort();let x=new AbortController;C.current=x;let F=g.filter(m=>m.status==="done"&&m.task.scope===c.scope&&m.task.filePath===c.filePath).slice(-2).map(m=>JSON.stringify([m.question||m.task.label,m.answer.slice(0,410)])).join(`
`),T=P?{...P.request,force:!0}:{mailId:r,action:k?"custom":c.action,scope:c.scope,filePath:c.filePath,language:o,question:[k,c.citationHint,F&&k?"Earlier exchanges, context only: "+F:void 0,"Cite supporting emails with markdown links to https://lore.kernel.org/r/<Message-ID> using only supplied Message-IDs. For a file cite its exact path and only known line numbers."].filter(Boolean).join(`
`)},Q={task:c,request:T,sources:P?.sources??(c.scope==="thread"||c.scope==="series"?n:n.filter(m=>m.id===r)),question:k??P?.question,answer:"",model:"",cached:!1,status:"busy"};R.current=!0,y(m=>[...P?m.slice(0,-1):m,Q]);function Z(m){x.signal.aborted||y(q=>q.map((fe,oe)=>oe===q.length-1?m(fe):fe))}Dt(T,{onMeta:m=>{m&&typeof m=="object"&&Z(q=>({...q,model:"model"in m?String(m.model):"",cached:"cached"in m&&m.cached===!0}))},onDelta:m=>Z(q=>({...q,answer:q.answer+m})),onDone:()=>Z(m=>({...m,status:"done"})),onError:m=>Z(q=>({...q,status:"failed",error:an(m.code,m.message||d("\u6A21\u578B\u8C03\u7528\u5931\u8D25","Model request failed"),d)}))},x.signal).catch(m=>Z(q=>({...q,status:"failed",error:ae(m,d)})))}return(0,dt.useEffect)(()=>(I(t),()=>C.current?.abort()),[]),(0,dt.useEffect)(()=>{if(!O)return;let c=D.current?.closest(".kp-companion");if(!c)return;let k=()=>{R.current=c.scrollHeight-c.scrollTop-c.clientHeight<80};return c.addEventListener("scroll",k,{passive:!0}),()=>c.removeEventListener("scroll",k)},[O]),(0,dt.useEffect)(()=>{(g.length>1||L?.status==="busy")&&R.current&&D.current?.scrollIntoView({block:"nearest"})},[g.length,j,L?.status]),(0,te.jsxs)(te.Fragment,{children:[(0,te.jsxs)("header",{className:"kp-section-head",children:[(0,te.jsxs)("h3",{children:[(0,te.jsx)(W,{name:t.action==="translate"?"translate":"idea"}),t.action==="translate"?d("\u90AE\u4EF6\u8BD1\u6587","Translation"):d("AI \u89E3\u8BFB","AI reader")]}),(0,te.jsx)("span",{className:"kp-flex"}),l&&(0,te.jsx)(ke,{icon:"close",label:d("\u6536\u8D77\u89E3\u8BFB","Close explanation"),onClick:l})]}),(0,te.jsxs)("nav",{className:"kp-dialog-tabs","aria-label":d("AI \u5DE5\u5177","AI tools"),children:[(0,te.jsxs)("button",{"aria-pressed":!h,onClick:()=>f(!1),children:[(0,te.jsx)(W,{name:"post",size:13})," ",d("\u90AE\u4EF6\u89E3\u8BFB","Mail analysis")]}),(0,te.jsxs)("button",{"aria-pressed":h,onClick:()=>f(!0),children:[(0,te.jsx)(W,{name:"versions",size:13})," ",d("\u5173\u8054\u65F6\u95F4\u7EBF","Related timeline")]})]}),(0,te.jsx)("div",{hidden:!h,children:i}),(0,te.jsxs)("div",{hidden:h,children:[g.map((c,k)=>{let P=(0,te.jsxs)(te.Fragment,{children:[(0,te.jsxs)("p",{className:"kp-answer-source",children:[c.task.source," ",c.cached&&d(" \xB7 \u5DF2\u7F13\u5B58"," \xB7 Cached")]}),c.answer&&(0,te.jsx)("div",{onClick:A=>{let F=A.target.closest("a");if(!F)return;let T=new URL(F.href);if(T.hostname!=="lore.kernel.org")return;let Q="";try{Q=decodeURIComponent(T.pathname.replace(/\/$/,"").split("/").slice(2).join("/"))}catch{return}let Z=c.sources.find(m=>m.id.toLowerCase()===Q.toLowerCase());if(Z){A.preventDefault();let m=T.hash.match(/^#(P|L)(\d+)$/);s(Z.id,m?.[1]==="L"?c.task.filePath:void 0,m?Number(m[2]):void 0)}},children:(0,te.jsx)(en,{text:c.answer})}),c.status==="busy"&&(0,te.jsxs)("div",{className:"kp-inline-state",role:"status",children:[(0,te.jsx)("span",{className:"kp-spinner"}),c.answer?d("\u6B63\u5728\u751F\u6210\u2026","Writing\u2026"):d("\u7B49\u5F85\u6A21\u578B\u56DE\u590D\u2026","Waiting for the model\u2026"),(0,te.jsx)(ke,{icon:"stop",label:d("\u505C\u6B62","Stop"),onClick:E})]}),(c.status==="failed"||c.status==="stopped")&&(0,te.jsxs)("p",{className:"kp-notice",role:"status",children:[c.error||d("\u5DF2\u505C\u6B62","Stopped")," ",k===g.length-1&&(0,te.jsx)(ke,{icon:"refresh",label:d("\u91CD\u8BD5","Retry"),onClick:()=>I(c.task,void 0,c)})]}),c.status==="done"&&(0,te.jsxs)("div",{className:"kp-answer-meta",children:[(0,te.jsx)("button",{className:"kp-text",onClick:()=>s(r,c.task.filePath,void 0,c.answer.match(/["“]([^"”\n]{14,220})["”]/)?.[1]),children:c.task.filePath?d("\u5B9A\u4F4D\u6587\u4EF6","Open cited file"):d("\u6838\u5BF9\u539F\u4FE1","Check original")}),(0,te.jsx)("small",{children:c.model}),(0,te.jsx)(ke,{icon:"copy",label:d("\u590D\u5236\u56DE\u7B54","Copy answer"),onClick:async()=>u(await Et(c.answer)?d("\u5DF2\u590D\u5236","Copied"):d("\u590D\u5236\u5931\u8D25","Copy failed"))})]})]}),x=c.question||c.task.label;return k===g.length-1?(0,te.jsxs)("article",{ref:D,children:[(0,te.jsx)("h4",{children:x}),P]},k):(0,te.jsxs)("details",{className:"kp-prior",children:[(0,te.jsx)(He,{children:x}),P]},k)}),a&&(0,te.jsx)(Zn,{choices:a,current:e,busy:!!M,t:d,send:I})]})]})}var Pe=require("react");var V=require("react/jsx-runtime");function jr(r){let t=[],i=[],a=[];function e(){for(let n=0;n<Math.max(i.length,a.length);n++)t.push({left:i[n],right:a[n]});i=[],a=[]}for(let n of r)n.type==="-"?(a.length&&e(),i.push(n)):n.type==="+"?a.push(n):(e(),t.push({left:n,right:n}));return e(),t}function Hr({lines:r,wrap:t,t:i}){let a=(0,Pe.useMemo)(()=>jr(r),[r]);return(0,V.jsxs)("table",{className:"kp-paired-table","data-wrap":t,children:[(0,V.jsxs)("colgroup",{children:[(0,V.jsx)("col",{}),(0,V.jsx)("col",{})]}),(0,V.jsx)("thead",{children:(0,V.jsxs)("tr",{children:[(0,V.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u524D","Before")}),(0,V.jsx)("th",{scope:"col",children:i("\u4FEE\u6539\u540E","After")})]})}),(0,V.jsx)("tbody",{children:a.map(({left:e,right:n},s)=>(0,V.jsx)("tr",{"data-old-line":e?.oldNo,"data-new-line":n?.newNo,children:[e,n].map((o,d)=>(0,V.jsx)("td",{"data-change":o?.type,children:(0,V.jsxs)("div",{className:"kp-paired-line",children:[(0,V.jsx)("span",{children:d===0?o?.oldNo:o?.newNo}),(0,V.jsxs)("code",{children:[o?.type==="-"?"\u2212 ":o?.type==="+"?"+ ":"",o?.text]})]})},d))},s))})]})}function mn({mail:r,path:t,selectPath:i,lineJump:a,mode:e,setMode:n,t:s}){let o=r.patch.files,d=e==="split"?s("\u5207\u6362\u4E3A\u5355\u5217\u5DEE\u5F02","Switch to unified diff"):s("\u5207\u6362\u4E3A\u53CC\u5217\u5BF9\u7167","Switch to side-by-side diff"),[l,u]=(0,Pe.useState)(o.length>1&&!a),[h,f]=(0,Pe.useState)(()=>tt("diff-wrap",!1)),g=(0,Pe.useRef)(tt("diff-scroll/"+r.id,{})),y=(0,Pe.useRef)(null),C=(0,Pe.useRef)(null),D=(0,Pe.useMemo)(()=>{let x=new Map;for(let A of o){let F=A.path.lastIndexOf("/"),T=F<0?"./":A.path.slice(0,F+1),Q=x.get(T);Q?Q.push(A):x.set(T,[A])}return[...x]},[o]),R=o.find(x=>x.path===t)||o[0],[L,j]=(0,Pe.useState)(700),[O,M]=(0,Pe.useState)(0),E=(0,Pe.useRef)(null),I=(0,Pe.useRef)(!1);(0,Pe.useLayoutEffect)(()=>{E.current&&R&&(E.current.scrollLeft=0,E.current.scrollTop=g.current[R.path]||0)},[R?.path]);function c(x){if(!R||x<0||x>=R.hunks.length)return;let A=R.hunks.slice(0,x+1).reduce((F,T)=>F+T.lines.length,0);j(F=>Math.max(F,A)),I.current=!0,M(x)}if((0,Pe.useEffect)(()=>{if(I.current){I.current=!1;let x=E.current?.querySelector('[data-hunk="'+O+'"]');x&&(x.open=!0,x.scrollIntoView({block:"start"}))}},[O,L]),(0,Pe.useEffect)(()=>{j(700),M(0)},[R?.path]),(0,Pe.useEffect)(()=>{if(!a||R?.path!==a.path)return;let x=R.hunks.findIndex(F=>F.lines.some(T=>(a.side==="old"?T.oldNo:T.newNo)===a.line));if(x<0)return;c(x),y.current&&y.current.clientWidth<=620&&u(!1);let A=requestAnimationFrame(()=>{let F=a.side||"new",T=E.current?.querySelector(`[data-${F}-line="${a.line}"]`);if(T){let Q=T.closest("details");Q&&(Q.open=!0),T.tabIndex=-1,T.focus({preventScroll:!0}),(T.querySelector(`td:nth-child(${F==="old"?1:2}) .kp-paired-line > span`)||T).scrollIntoView({block:"center",inline:"nearest"})}});return()=>cancelAnimationFrame(A)},[a,R?.path,e]),!R)return(0,V.jsx)("p",{children:s("\u8FD9\u5C01\u90AE\u4EF6\u6CA1\u6709\u9644\u5E26\u6587\u4EF6\u5DEE\u5F02\u3002","This message contains no file diff.")});let k=L,P=R.hunks.reduce((x,A)=>x+A.lines.length,0);return(0,V.jsxs)("section",{className:"kp-changes",children:[(0,V.jsxs)("div",{className:"kp-change-toolbar",children:[(0,V.jsxs)("button",{ref:C,"aria-expanded":l,onClick:()=>u(!l),title:s("\u6587\u4EF6\u76EE\u5F55 \xB7 \u6309\u8865\u4E01\u539F\u5E8F\u5206\u7EC4","File directory \xB7 Grouped in patch order"),children:[(0,V.jsx)(W,{name:"files"}),s("\u6587\u4EF6","Files")," ",(0,V.jsx)("small",{children:o.length})]}),R.hunks.length>1&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)("button",{disabled:!O,onClick:()=>c(O-1),"aria-label":s("\u4E0A\u4E00\u6539\u52A8\u5757","Previous hunk"),children:"\u2191"}),(0,V.jsxs)("small",{children:[O+1,"/",R.hunks.length]}),(0,V.jsx)("button",{disabled:O===R.hunks.length-1,onClick:()=>c(O+1),"aria-label":s("\u4E0B\u4E00\u6539\u52A8\u5757","Next hunk"),children:"\u2193"})]}),(0,V.jsx)("span",{className:"kp-flex"}),e==="split"&&(0,V.jsxs)("button",{className:"kp-wrap-control","aria-label":s("\u81EA\u52A8\u6362\u884C","Wrap lines"),title:s("\u81EA\u52A8\u6362\u884C","Wrap lines"),"aria-pressed":h,onClick:()=>{$e("diff-wrap",!h),f(!h)},children:[(0,V.jsx)(W,{name:"wrap",size:14}),s("\u6362\u884C","Wrap")]}),(0,V.jsx)("button",{"aria-label":d,title:d,onClick:()=>n(e==="split"?"unified":"split"),children:(0,V.jsx)(W,{name:e==="split"?"split":"unified"})}),(0,V.jsx)("button",{title:s("\u5BFC\u51FA\u8865\u4E01","Export patch"),"aria-label":s("\u5BFC\u51FA\u8865\u4E01","Export patch"),onClick:()=>Kt(Zt(r,"patch"),r.patch.diffText||r.bodyText,"text/x-patch"),children:(0,V.jsx)(W,{name:"download"})})]}),(0,V.jsxs)("div",{className:"kp-diff-workspace",ref:y,children:[(0,V.jsx)("nav",{hidden:!l,ref:x=>{x&&(x.inert=!l)},className:"kp-file-tree","aria-label":s("\u6587\u4EF6\u76EE\u5F55","File directory"),children:D.map(([x,A])=>(0,V.jsxs)("details",{open:!0,children:[(0,V.jsx)(He,{title:x,children:x}),A.map(F=>(0,V.jsxs)("button",{"aria-current":F.path===R.path,title:F.path,onClick:()=>{i(F.path),y.current&&y.current.clientWidth<=620&&(u(!1),C.current?.focus({preventScroll:!0}))},children:[(0,V.jsx)(W,{name:"files",size:12}),F.path.split("/").pop()]},F.path))]},x))}),(0,V.jsxs)("div",{className:"kp-file-sheet","data-pan":e==="split"&&!h,role:"region","aria-label":s("\u6587\u4EF6\u5DEE\u5F02","File diff"),tabIndex:0,ref:E,onScroll:x=>{!x.currentTarget.clientHeight||g.current[R.path]===x.currentTarget.scrollTop||(g.current[R.path]=x.currentTarget.scrollTop,$e("diff-scroll/"+r.id,g.current))},children:[(0,V.jsxs)("div",{className:"kp-file-meta",children:[(0,V.jsx)("small",{children:{added:s("\u65B0\u589E","Added"),removed:s("\u5220\u9664","Deleted"),modified:s("\u4FEE\u6539","Modified"),renamed:s("\u91CD\u547D\u540D","Renamed"),copied:s("\u590D\u5236","Copied"),binary:s("\u4E8C\u8FDB\u5236","Binary")}[R.status]}),(0,V.jsxs)("code",{children:[R.oldPath!==R.newPath&&R.status==="renamed"?R.oldPath+" \u2192 ":"",R.path]}),(0,V.jsxs)("span",{className:"kp-plus",children:["+",R.additions]}),(0,V.jsxs)("span",{className:"kp-minus",children:["\u2212",R.deletions]})]}),!R.hunks.length&&(0,V.jsx)("p",{children:R.isBinary?s("\u4E8C\u8FDB\u5236\u6587\u4EF6","Binary file"):s("\u4EC5\u6587\u4EF6\u4FE1\u606F\u53D1\u751F\u53D8\u5316","File metadata change")}),R.hunks.map((x,A)=>{if(k<=0)return null;let F=x.lines.slice(0,k);return k-=F.length,(0,V.jsxs)("details",{open:!0,className:"kp-hunk","data-hunk":A,children:[(0,V.jsxs)(He,{children:["@@ \u2212",x.oldStart,",",x.oldLines," +",x.newStart,",",x.newLines," @@ ",x.header]}),(0,V.jsx)("div",{className:"kp-code-scroll",children:e==="split"?(0,V.jsx)(Hr,{lines:F,wrap:h,t:s}):(0,V.jsx)("table",{children:(0,V.jsx)("tbody",{children:F.map((T,Q)=>(0,V.jsxs)("tr",{"data-old-line":T.oldNo,"data-new-line":T.newNo,children:[(0,V.jsx)("th",{children:T.oldNo}),(0,V.jsx)("th",{children:T.newNo}),(0,V.jsxs)("td",{"data-change":T.type,children:[T.type," ",T.text]})]},Q))})})})]},R.path+"/"+A)}),L<P&&(0,V.jsx)("button",{className:"kp-btn",onClick:()=>j(x=>x+700),children:s("\u663E\u793A\u66F4\u591A\u4EE3\u7801","Show more lines")})]})]}),r.patch.truncated&&(0,V.jsx)("p",{className:"kp-notice",children:s("\u5F53\u524D\u89E3\u6790\u7ED3\u679C\u5DF2\u622A\u65AD\uFF0C\u53EF\u5230 Lore \u67E5\u770B\u539F\u59CB\u8865\u4E01\u3002","The parsed diff was truncated. Open Lore for the original patch.")})]})}var S=require("react/jsx-runtime");function qr({id:r,filename:t,t:i,notify:a}){let[e,n]=(0,ie.useState)(),[s,o]=(0,ie.useState)("");(0,ie.useEffect)(()=>{let l=new AbortController;return re("raw.get",{id:r},l.signal).then(u=>{l.signal.aborted||n(u)}).catch(u=>{l.signal.aborted||o(ae(u,i))}),()=>l.abort()},[r]);async function d(l){a(await Et(l)?i("\u5DF2\u590D\u5236","Copied"):i("\u590D\u5236\u5931\u8D25","Copy failed"))}return(0,S.jsxs)("section",{className:"kp-document kp-raw-view","aria-label":i("\u539F\u59CB\u90AE\u4EF6","Raw message"),children:[(0,S.jsxs)("div",{className:"kp-tools kp-raw-tools",role:"group","aria-label":i("\u539F\u4FE1\u64CD\u4F5C","Message actions"),children:[(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),title:i("\u590D\u5236\u90AE\u4EF6 ID","Copy Message-ID"),onClick:()=>d(r),children:[(0,S.jsx)(W,{name:"hash",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236 ID","Copy ID")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),title:i("\u590D\u5236 Lore \u94FE\u63A5","Copy Lore link"),onClick:()=>d("https://lore.kernel.org/all/"+encodeURIComponent(r)+"/"),children:[(0,S.jsx)(W,{name:"link",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u94FE\u63A5","Copy link")})]}),(0,S.jsxs)("button",{"aria-label":i("\u590D\u5236\u539F\u4FE1","Copy original"),title:i("\u590D\u5236\u539F\u4FE1","Copy original"),disabled:!e?.available,onClick:()=>e&&d(e.raw),children:[(0,S.jsx)(W,{name:"copy",size:14}),(0,S.jsx)("span",{children:i("\u590D\u5236\u539F\u4FE1","Copy original")})]}),(0,S.jsxs)("button",{"aria-label":i("\u5BFC\u51FA .eml","Export .eml"),title:i("\u5BFC\u51FA .eml","Export .eml"),disabled:!e?.available,onClick:()=>e&&Kt(t,e.raw,"message/rfc822"),children:[(0,S.jsx)(W,{name:"download",size:14}),(0,S.jsx)("span",{children:i("\u5BFC\u51FA .eml","Export .eml")})]})]}),e?.available?(0,S.jsx)("pre",{className:"kp-raw",children:e.raw}):(0,S.jsx)("p",{children:s||(e?i("\u672C\u5730\u5C1A\u65E0\u8FD9\u5C01\u90AE\u4EF6\u7684\u539F\u59CB\u8BB0\u5F55\u3002","Original message not cached."):i("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"))})]})}function Fr({label:r}){return(0,S.jsxs)("div",{className:"kp-letter-skeleton",role:"status","aria-label":r,children:[(0,S.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,S.jsx)("span",{className:"kp-skeleton kp-sk-line short"}),(0,S.jsx)("span",{className:"kp-sr-only",children:r})]})}function Xn({compareFrom:r,openLetter:t,id:i,row:a,box:e,t:n,locale:s,select:o,selectPart:d,notify:l,active:u,onReady:h,aiOpen:f,closeAi:g,overlay:y,divider:C,parent:D,back:R}){let[L,j]=(0,ie.useState)(),[O,M]=(0,ie.useState)(""),[E,I]=(0,ie.useState)(0),[c]=(0,ie.useState)(()=>tt("position/"+i,{})),[k,P]=(0,ie.useState)(r?"versions":t?"letter":["raw","letter","thread","files","versions"].includes(c.tab||"")?c.tab:"letter"),[x,A]=(0,ie.useState)(c.file),[F,T]=(0,ie.useState)(!1),Q=(0,ie.useId)(),Z=(0,ie.useRef)(c.positions||{}),m=k==="files"?k+"/"+(x||""):k,q=e.diffMode,fe=w=>{e.setDiffMode(w),Xt({diffMode:w})},[oe,Ye]=(0,ie.useState)(k==="thread"),[Me,Se]=(0,ie.useState)(k==="files"),[_e,Te]=(0,ie.useState)(k==="letter"),[Fe,Ee]=(0,ie.useState)(!1),[Ge,at]=(0,ie.useState)(""),[pt,ut]=(0,ie.useState)(!1);(0,ie.useEffect)(()=>{f&&L?.mail&&ut(!0)},[f,L?.mail]),(0,ie.useEffect)(()=>{u&&h(L?.mail?i:void 0)},[u,h,i,L?.mail]);let we=(0,ie.useRef)(),Ae=(0,ie.useRef)(null);(0,ie.useEffect)(()=>{let w=new AbortController;return M(""),et({id:i,fetch:!0},w.signal).then(N=>{w.signal.aborted||(j(N),M(N.error||""))}).catch(N=>{w.signal.aborted||M(ae(N,n))}),()=>w.abort()},[i,E]),(0,ie.useEffect)(()=>()=>we.current?.abort(),[]),(0,ie.useLayoutEffect)(()=>{if(!L)return;k==="thread"&&Ye(!0),k==="files"&&Se(!0),k==="letter"&&Te(!0);let w=Ae.current;w&&(w.scrollTop=Z.current[m]||0),$e("position/"+i,{tab:k,file:x,positions:Z.current})},[k,m,L,x,i,oe,Me,_e]);let se=L?.summary,le=L?.mail,me=e.settings.aiLanguage==="auto"?s:e.settings.aiLanguage,z=se?.baseSubject||(a.id===i?a.title:""),G=!!e.flags.favorite[i.toLowerCase()],ue=!!e.flags.read?.[i.toLowerCase()],ne=L?.thread,Ke=le?.patch.files||[],Ze=L?.revisions?.items||[],Be=L?.seriesParts||[],St={letter:"envelope",raw:"raw",thread:"chat",files:"diff",versions:"versions"},gt=[["letter",n("\u6B63\u6587","Letter")]];gt.push(["thread",n("\u8BA8\u8BBA","Discussion"),Math.max(0,(ne?.count??1)-1)]),(Ke.length||!L)&&gt.push(["files",n("\u4EE3\u7801\u5DEE\u5F02","Diff"),Ke.length]),(Ze.length>1||(se?.patchVersion??a.version??0)>1)&&gt.push(["versions",n("\u7248\u672C","Versions"),Ze.length]),gt.push(["raw",n("\u539F\u59CB\u90AE\u4EF6","Raw message")]);let ze={action:"plain",scope:"mail",label:n("\u5F53\u524D\u90AE\u4EF6","Current mail"),source:n("\u5F53\u524D\u90AE\u4EF6","Current message")+" \xB7 "+z,citationHint:le&&le.bodyFormat!=="html"?"For claims supported by these passages, link [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#P<number>). Passage anchors: "+Lt(le).slice(0,8).map((w,N)=>"P"+(N+1)+"="+w.text.slice(0,75)).join(" | "):void 0},kt=[],he=(w,N,Y)=>kt.push({...w,label:n(N,Y)});if(le?.isPatch?(he(ze,"\u8FD9\u4E2A\u8865\u4E01\u8981\u89E3\u51B3\u4EC0\u4E48\u95EE\u9898\uFF1F","What problem does this patch address?"),he(ze,"\u54EA\u4E9B\u8BBE\u5907\u6216\u4F7F\u7528\u573A\u666F\u4F1A\u53D7\u5F71\u54CD\uFF1F","Which devices or use cases are affected?"),he(ze,"\u4FEE\u6539\u524D\u540E\uFF0C\u7528\u6237\u80FD\u611F\u53D7\u5230\u4EC0\u4E48\u533A\u522B\uFF1F","What difference might a user notice?")):(he(ze,"\u4F5C\u8005\u6700\u60F3\u89E3\u51B3\u7684\u95EE\u9898\u662F\u4EC0\u4E48\uFF1F","What is the author trying to resolve?"),he(ze,"\u4F5C\u8005\u5E0C\u671B\u7EF4\u62A4\u8005\u7ED9\u51FA\u4EC0\u4E48\u53CD\u9988\uFF1F","What feedback is the author looking for?")),he(ze,"\u90AE\u4EF6\u4E2D\u6709\u54EA\u4E9B\u6D4B\u8BD5\u7ED3\u679C\uFF1F","What test results does the email report?"),he(ze,"\u54EA\u4E9B\u7ED3\u8BBA\u5DF2\u7ECF\u786E\u8BA4\uFF0C\u54EA\u4E9B\u8FD8\u5F85\u9A8C\u8BC1\uFF1F","Which conclusions are confirmed and which need verification?"),he(ze,"\u80FD\u7528\u901A\u4FD7\u7684\u8BDD\u89E3\u91CA\u5173\u952E\u672F\u8BED\u5417\uFF1F","Can you explain the key terms in plain language?"),Be.length>1){let w={action:"explain",scope:"series",label:"",source:n("\u5DF2\u6536\u5F55\u7CFB\u5217\u90AE\u4EF6","Cached series messages")+" \xB7 "+Be.length};he(w,"\u8FD9\u7EC4\u8865\u4E01\u5206\u522B\u8D1F\u8D23\u4EC0\u4E48\uFF1F","What does each patch in this series do?"),he(w,"\u8FD9\u7EC4\u8865\u4E01\u5E94\u8BE5\u6309\u4EC0\u4E48\u987A\u5E8F\u9605\u8BFB\uFF1F","In what order should I read this series?")}let Ue={action:"thread-summary",scope:"thread",label:n("\u8BA8\u8BBA\u7126\u70B9","Discussion highlights"),source:n("\u5DF2\u6536\u5F55\u8BA8\u8BBA","Cached thread")+" \xB7 "+(ne?.count??0)};(ne?.count??0)>1&&(he(Ue,"\u8BC4\u5BA1\u8005\u8FD8\u6709\u54EA\u4E9B\u987E\u8651\uFF1F","What concerns did reviewers raise?"),he(Ue,"\u8BA8\u8BBA\u4E2D\u8FBE\u6210\u4E86\u54EA\u4E9B\u5171\u8BC6\uFF1F","What did the participants agree on?"),he(Ue,"\u6839\u636E\u8FD9\u4E9B\u56DE\u590D\uFF0C\u4E0B\u4E00\u6B65\u662F\u4EC0\u4E48\uFF1F","What are the next steps according to the replies?"));let Ne={action:"code-analysis",citationHint:"For a known new-file line number use [source](https://lore.kernel.org/r/"+encodeURIComponent(i)+"#L<number>).",scope:"file",filePath:x||Ke[0]?.path,label:n("\u89E3\u8BFB\u5F53\u524D\u6587\u4EF6","Explain file"),source:x||Ke[0]?.path||""};k==="files"&&Ne.filePath&&(he(Ne,"\u8FD9\u4E2A\u6587\u4EF6\u7684\u54EA\u5904\u6539\u52A8\u6700\u5173\u952E\uFF1F","Which change in this file matters most?"),he(Ne,"\u4FEE\u6539\u524D\u540E\u7684\u6267\u884C\u8DEF\u5F84\u6709\u4EC0\u4E48\u4E0D\u540C\uFF1F","How does the execution path change?"),he(Ne,"\u54EA\u4E9B\u8FB9\u754C\u60C5\u51B5\u503C\u5F97\u6D4B\u8BD5\uFF1F","Which edge cases are worth testing?"));let it=k==="files"?Ne:k==="thread"?Ue:ze,Je=[...ne?.flat.map(w=>w.summary)??[],...Be],bt=Array.from(new Map([...se?[se]:[],...Je].map(w=>[w.id,{id:w.id,title:w.baseSubject||w.subject,author:w.fromName}])).values()),[Re,pe]=(0,ie.useState)(),[We,Tt]=(0,ie.useState)("");function lt(w){Tt(w.location.path),pe(w)}function xt(){let w=Re?.origin;pe(void 0),requestAnimationFrame(()=>w?.focus({preventScroll:!0}))}let[Nt,ft]=(0,ie.useState)();function p(w,N,Y,je){if(N&&Ke.some(de=>de.path===N))X(N),Y&&ft({path:N,line:Y,sequence:Date.now()});else if(w===i)P("letter"),requestAnimationFrame(()=>{let de=(Y?Ae.current?.querySelector('[data-paragraph="'+(Y-1)+'"]'):void 0)||Array.from(Ae.current?.querySelectorAll(".kp-prose p,.kp-prose pre")??[]).find(Oe=>je&&Oe.textContent?.includes(je));de&&(de.tabIndex=-1,de.focus(),de.scrollIntoView({block:"center"}))});else{let de=bt.find(Oe=>Oe.id===w)||ne?.flat.find(Oe=>Oe.id===w)?.summary;de&&o(w,"title"in de?de.title:de.baseSubject)}y&&g()}let H={...ze,action:"custom",label:n("AI \u6458\u8981","AI summary"),citationHint:["Summarize this email in at most three sentences: its main point, the concrete change or question, and the status or evidence stated by the author. If a detail is unknown, omit it. Lead with the main point. Do not add headings.",ze.citationHint].filter(Boolean).join(`
`)};function X(w){A(w),P("files")}async function xe(){if(we.current)return;let w=new AbortController;we.current=w,Ee(!0),at("");try{let N=await re("thread.load",{id:i,fetchRemote:!0},w.signal);if(w.signal.aborted)return;if(N.error&&at(N.error),N.thread&&j(Y=>Y&&{...Y,thread:N.thread}),N.thread&&!N.error){let Y=await et({id:i,fetch:!1},w.signal);w.signal.aborted||j({...Y,thread:N.thread})}}catch(N){w.signal.aborted||at(ae(N,n))}finally{we.current=void 0,w.signal.aborted||Ee(!1)}}let Ie=le?.fromName||se?.fromName||(i===a.id?a.author:""),Ce=le?.fromEmail||se?.fromEmail||(i===a.id?a.authorEmail:""),mt=Ie&&Ce&&Ie!==Ce?`${Ie} <${Ce}>`:Ce||Ie,U=le?.mime?.to??le?.to??se?.to??[],J=le?.mime?.cc??[],_=le?.rawHeaders?.find(([w])=>w.toLowerCase()==="date")?.[1]||vt(se?.date||(i===a.id?a.date:0),s);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)("div",{hidden:!!Re,className:"kp-primary-column","data-covered":y&&f,ref:w=>{w&&(w.inert=y&&f)},children:[D&&(0,S.jsxs)("button",{className:"kp-return",onClick:R,children:[(0,S.jsx)(W,{name:"back",size:14}),n("\u8FD4\u56DE ","Back to "),D]}),(0,S.jsxs)("header",{className:"kp-letterhead",children:[(0,S.jsx)("h2",{children:(0,S.jsxs)("button",{type:"button",className:"kp-header-toggle","aria-expanded":F,"aria-controls":Q,title:F?n("\u6536\u8D77\u6536\u53D1\u4FE1\u606F","Hide message details"):n("\u5C55\u5F00\u6536\u53D1\u4FE1\u606F","Show message details"),onClick:()=>T(!F),children:[(0,S.jsx)("span",{children:z||n("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u2026","Opening message\u2026")}),(0,S.jsx)(W,{name:"right",size:15})]})}),(0,S.jsxs)("div",{className:"kp-byline",children:[(0,S.jsx)("span",{className:"kp-sender",title:se?.fromEmail,children:Ie}),(0,S.jsx)("span",{children:"\xB7"}),(0,S.jsx)("span",{className:"kp-origin",children:se?.list||a.list}),(0,S.jsx)("time",{children:vt(se?.date||a.date,s)}),(0,S.jsxs)("span",{className:"kp-type",children:[(0,S.jsx)(Ut,{type:se?.type||a.type,version:se?.patchVersion,t:n}),se?.patchTotal?" \xB7 "+(se.isCover?n("\u7CFB\u5217\u8BF4\u660E \xB7 "+se.patchTotal+" \u4E2A\u8865\u4E01","Cover \xB7 "+se.patchTotal+" patches"):n("\u7B2C "+se.patchIndex+" \u4E2A\uFF0C\u5171 "+se.patchTotal+" \u4E2A","Patch "+se.patchIndex+" of "+se.patchTotal)):""]}),(0,S.jsx)("span",{className:"kp-flex"}),(0,S.jsx)(ke,{icon:"star",label:G?n("\u53D6\u6D88\u6536\u85CF","Unstar"):n("\u6536\u85CF\u90AE\u4EF6","Star message"),active:G,onClick:()=>{e.favorite(i,!G)}}),(0,S.jsx)(ke,{icon:"check",label:ue?n("\u6807\u8BB0\u672A\u8BFB","Mark as unread"):n("\u6807\u8BB0\u5DF2\u8BFB","Mark as read"),active:ue,onClick:()=>{e.markRead(i,!ue)}}),(0,S.jsx)("a",{className:"kp-tool","aria-label":n("\u5728 Lore \u6253\u5F00","Open on Lore"),title:n("\u5728 Lore \u6253\u5F00","Open on Lore"),href:"https://lore.kernel.org/all/"+encodeURIComponent(i)+"/",target:"_blank",rel:"noopener noreferrer",children:(0,S.jsx)(W,{name:"external"})})]}),(0,S.jsx)("div",{id:Q,children:(0,S.jsx)(ht,{open:F,children:(0,S.jsxs)("dl",{className:"kp-address-details",children:[mt&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u53D1\u4EF6\u4EBA","From")}),(0,S.jsx)("dd",{children:mt})]}),U.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6536\u4EF6\u4EBA","To")}),(0,S.jsx)("dd",{children:U.join(", ")})]}),J.length>0&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)("dt",{children:n("\u6284\u9001","Cc")}),(0,S.jsx)("dd",{children:J.join(", ")})]}),(0,S.jsx)("dt",{children:n("\u53D1\u9001\u65F6\u95F4","Sent")}),(0,S.jsx)("dd",{children:_})]})})})]}),(0,S.jsxs)("nav",{className:"kp-tabs","aria-label":n("\u90AE\u4EF6\u5185\u5BB9","Message views"),children:[gt.map(([w,N,Y])=>(0,S.jsxs)("button",{disabled:!L&&w!=="letter",className:"kp-view-button","aria-label":Y?N+" ("+Y+")":N,title:N,"aria-pressed":k===w,onClick:()=>P(w),children:[(0,S.jsx)(W,{name:St[w],size:14}),(0,S.jsx)("span",{children:N}),!!Y&&(0,S.jsx)("small",{children:Y})]},w)),(0,S.jsx)("span",{className:"kp-flex"})]}),(0,S.jsx)("div",{className:"kp-reading-layout",children:(0,S.jsxs)("div",{className:"kp-letter-scroll",ref:Ae,onScroll:w=>{!L||!w.currentTarget.clientHeight||(Z.current[m]=w.currentTarget.scrollTop,$e("position/"+i,{tab:k,file:x,positions:Z.current}))},children:[O&&(0,S.jsxs)("div",{className:"kp-notice",role:"alert",children:[O," ",(0,S.jsx)("button",{onClick:()=>I(w=>w+1),children:n("\u91CD\u65B0\u8BFB\u4FE1","Retry")})]}),(_e||k==="letter")&&(0,S.jsx)("div",{className:"kp-document",hidden:k!=="letter",children:le?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Yn,{inspect:lt,mail:le,images:e.settings.loadRemoteImages,language:me,visible:u&&k==="letter",budget:e.settings.aiContextBudget,t:n,notify:l},i+me),(0,S.jsx)(Bn,{mail:le,parts:Be,select:d,showFile:X,t:n})]}):O?(0,S.jsx)("p",{className:"kp-muted",children:se?.excerpt}):(0,S.jsx)(Fr,{label:n("\u6B63\u5728\u8BFB\u53D6\u6B63\u6587\u2026","Loading message\u2026")})}),(k==="thread"||oe)&&(0,S.jsx)("div",{hidden:k!=="thread",children:(0,S.jsx)(Gn,{inspect:lt,visible:u&&k==="thread",language:me,budget:e.settings.aiContextBudget,thread:ne,id:i,locale:s,t:n,busy:Fe,error:Ge,load:xe,open:w=>{if(w===i){P("letter");return}let N=ne?.flat.find(Y=>Y.id===w)?.summary;o(w,N?.baseSubject||N?.subject,N?Ft({kind:"mail",summary:N,favorite:!!e.flags.favorite[w.toLowerCase()],replyCount:0,isReply:!!N.inReplyTo}):void 0)}},i+me)}),(k==="files"||Me)&&le&&(0,S.jsx)("div",{className:"kp-diff-view",hidden:k!=="files",children:(0,S.jsx)(mn,{mail:le,t:n,path:x,selectPath:A,lineJump:Nt,mode:q,setMode:fe})}),k==="versions"&&le&&(0,S.jsx)($n,{mail:le,items:Ze,compareFrom:r,t:n,select:o,original:()=>{P("letter"),requestAnimationFrame(()=>Ae.current?.querySelector("[data-change-note]")?.scrollIntoView({block:"center"}))}}),k==="raw"&&(0,S.jsx)(qr,{id:i,filename:Zt(se||{baseSubject:a.title,id:i,patchVersion:a.version},"eml"),t:n,notify:l})]})})]}),Re&&(0,S.jsxs)("div",{className:"kp-primary-column kp-review-diff","data-covered":y&&f,ref:w=>{w&&(w.inert=y&&f)},children:[(0,S.jsxs)("button",{className:"kp-return",onClick:xt,children:[(0,S.jsx)(W,{name:"back",size:14})," ",n("\u8FD4\u56DE\u8BC4\u5BA1\u610F\u89C1","Back to review comment")]}),(0,S.jsx)("h3",{children:Re.mail.subject}),(0,S.jsx)("div",{className:"kp-diff-view",children:(0,S.jsx)(mn,{mail:Re.mail,path:We,selectPath:Tt,mode:q,setMode:fe,t:n,lineJump:Re.location})})]}),C,(f||pt)&&L?.mail&&(0,S.jsx)("aside",{hidden:!f,ref:w=>{w&&(w.inert=!f)},className:"kp-companion kp-analysis","aria-label":n("AI \u9605\u8BFB\u52A9\u624B","AI reading assistant"),children:(0,S.jsx)(Jn,{id:i,timeline:L&&(0,S.jsx)(Hn,{data:L,lists:e.settings.watchedLists,language:me,locale:s,budget:e.settings.aiContextBudget,t:n,open:o}),initial:H,choices:kt,current:it,evidence:bt,viewSource:p,language:me,t:n,notify:l,close:g},i+me+e.settings.aiModel+e.settings.aiProvider)})]})}var er=`.kp {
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
`;var v=require("react/jsx-runtime");function tr(r){let{t}=r.useLocale(),[i,a]=(0,K.useState)(),[e,n]=(0,K.useState)(""),[s,o]=(0,K.useState)(0);return(0,K.useEffect)(()=>{let d=new AbortController;return n(""),re("bootstrap",{},d.signal).then(l=>{d.signal.aborted||a(l)}).catch(l=>{d.signal.aborted||n(ae(l,t))}),()=>d.abort()},[s]),(0,v.jsxs)("div",{className:"kp",children:[(0,v.jsx)("style",{children:er}),i?(0,v.jsx)(Vr,{boot:i,...r}):e?(0,v.jsxs)("div",{className:"kp-empty",role:"alert",children:[(0,v.jsx)(W,{name:"post",size:30}),(0,v.jsx)("p",{children:e}),(0,v.jsx)("button",{className:"kp-btn",onClick:()=>o(d=>d+1),children:t("\u91CD\u8BD5","Retry")})]}):(0,v.jsx)($r,{label:t("\u6B63\u5728\u6253\u5F00\u90AE\u4EF6\u5F52\u6863\u2026","Opening mail archive\u2026")})]})}function $r({label:r}){return(0,v.jsxs)("div",{className:"kp-boot",role:"status","aria-label":r,children:[(0,v.jsxs)("div",{className:"kp-boot-bar",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-scope"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-search"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-tool"})]}),(0,v.jsxs)("div",{className:"kp-boot-body",children:[(0,v.jsx)("div",{className:"kp-boot-list",children:Array.from({length:7},(t,i)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},i))}),(0,v.jsxs)("div",{className:"kp-boot-reader",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-heading"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-line short"})]})]}),(0,v.jsx)("span",{className:"kp-sr-only",children:r})]})}function Vr({boot:r,useLocale:t}){let i=(0,K.useRef)(p=>p),a=(0,K.useCallback)(p=>ae(p,i.current),[]),e=Pn(r,a),{t:n,locale:s}=t(e.settings.locale);i.current=n;let[o,d]=(0,K.useState)(()=>r.listCatalog??r.knownLists.map(p=>({name:p,description:""})));(0,K.useEffect)(()=>{let p=new AbortController;return re("catalog.get",{},p.signal).then(H=>{p.signal.aborted||!Array.isArray(H.entries)||H.entries.length===0||d(H.entries)}).catch(()=>{}),()=>p.abort()},[e.settings.http.baseUrl]);let[l,u]=(0,K.useState)(),[h,f]=(0,K.useState)("inbox"),[g,y]=(0,K.useState)(!1),C=(0,K.useRef)(null),[D,R]=(0,K.useState)(),L=D===void 0?void 0:D<=730,[j,O]=(0,K.useState)(()=>tt("inbox-width",void 0)),[M,E]=(0,K.useState)(()=>tt("ai-width",void 0)),[I,c]=(0,K.useState)(!1),[k,P]=(0,K.useState)(),[x,A]=(0,K.useState)(),F=(0,K.useRef)(null),T=(0,K.useRef)(null),Q=(0,K.useCallback)(()=>{P(void 0),requestAnimationFrame(()=>F.current?.focus({preventScroll:!0}))},[]);(0,K.useEffect)(()=>{let p=C.current,H=()=>R(p.clientWidth);H();let X=new ResizeObserver(H);return X.observe(p),()=>X.disconnect()},[]),(0,K.useEffect)(()=>{let p=H=>{let X=T.current;X?.open&&!X.contains(H.target)&&(X.open=!1)};return document.addEventListener("pointerdown",p),()=>document.removeEventListener("pointerdown",p)},[]);let[Z,m]=(0,K.useState)(e.bookmark?.trail??[]),[q,fe]=(0,K.useState)(!1),[oe,Ye]=(0,K.useState)(0),Me=(0,K.useRef)(),Se=(0,K.useRef)([]),_e=(0,K.useRef)(new Map),Te=(0,K.useRef)(),Fe=(0,K.useRef)(null),[Ee,Ge]=(0,K.useState)(!1),[at,pt]=(0,K.useState)(""),ut=(0,K.useRef)(),we=(0,K.useRef)(null),Ae=(0,K.useRef)(null),se=[...new Set([...e.settings.watchedLists,...Object.keys(r.listCounts||{}),...e.scope?[e.scope]:[]])].filter(p=>!o.some(H=>H.name===p)),le=[...o.map(p=>p.name),...se],me=e.selected,z=me?[{id:me.id,title:me.title},...Z]:[],G=z.at(-1)?.id,ue=Z.at(-1)?.seriesRow,ne=(0,K.useMemo)(()=>{let p=e.rows,H=G?.toLowerCase(),X=p.findIndex(Ce=>Ce.id.toLowerCase()===H);if(X!==-1)return{rows:p,current:X};let xe=ue&&H?p.findIndex(Ce=>Ce.memberIds?.some(mt=>mt.toLowerCase()===H)):-1,Ie=xe>=0?xe:p.findIndex(Ce=>Ce.key===me?.key);if(ue&&Ie>=0){let Ce=p.slice();return Ce.splice(Ie+1,0,ue),{rows:Ce,current:Ie+1,nested:ue}}return{rows:p,current:Ie}},[e.rows,G,me?.key,ue]),Ke=(0,K.useRef)(!1),Ze=!!G&&k===G&&(!L||h==="mail"),Be=Sn(D??1e3,g,Ze,j,M);function St(p,H){O(p),H&&$e("inbox-width",p??null)}function gt(p,H){E(p),H&&$e("ai-width",p??null)}function ze(p,H,X){let xe=z.findIndex(Ie=>Ie.id===p);xe!==z.length-1&&(P(void 0),X&&(Ke.current=!0),xe>=0?Se.current.length=xe:Se.current.push(document.activeElement),m(Ie=>xe>=0?Ie.slice(0,xe):[...Ie,{id:p,title:H||p,seriesRow:X}]),fe(!0))}function kt(){P(void 0),m(H=>H.slice(0,-1));let p=Se.current.pop();requestAnimationFrame(()=>p?.focus({preventScroll:!0}))}(0,K.useEffect)(()=>{me&&(q||e.bookmark?.row.id===me.id)&&$e("reading",{row:me,trail:Z})},[me,Z,q]),(0,K.useEffect)(()=>{q&&G&&e.markRead(G)},[q,G,e.markRead]);let he=Wt(e.draft),Ue=(0,K.useCallback)(p=>{clearTimeout(ut.current),pt(p),ut.current=setTimeout(()=>pt(""),3e3)},[]);(0,K.useEffect)(()=>()=>clearTimeout(ut.current),[]),(0,K.useLayoutEffect)(()=>{Te.current=_e.current.get(e.listKey)??0,Ye(0)},[e.listKey]),(0,K.useLayoutEffect)(()=>{Ae.current&&e.loadedKey===e.listKey&&e.rows.length&&Te.current!==void 0&&(Ae.current.scrollTop=Te.current,Te.current=void 0)},[e.rows,e.listKey,e.loadedKey]),(0,K.useLayoutEffect)(()=>{if(!ue&&!Ke.current||ne.current<0)return;Ye(ne.current);let p=Ae.current,H=p?.querySelector('[data-index="'+ne.current+'"]');if(!p?.clientHeight||!H)return;let X=H.getBoundingClientRect(),xe=p.getBoundingClientRect();X.top<xe.top?p.scrollTop+=X.top-xe.top:X.bottom>xe.bottom&&(p.scrollTop+=X.bottom-xe.bottom),Ke.current=!!ue},[G,ue,ne.current,g,h,L]),Rn(Ae,e.listKey,p=>{e.draft.trim()!==e.query||e.loadedKey!==e.listKey||e.busy||e.searching||(p==="older"?e.more&&e.load(!0):e.showNew(!0).then(H=>{H&&Ue(n("\u90AE\u4EF6\u5217\u8868\u5DF2\u5237\u65B0","Inbox refreshed"))}))});function Ne(p){if(p===ne.nested){f("mail");return}Ke.current=!1,P(void 0),e.setSelected(p),fe(!0);let H=p.matchId&&p.matchId!==p.id&&(e.filter==="favorite"||!!e.query);m(H?[{id:p.matchId,title:p.title}]:[]),Se.current=[],f("mail")}(0,K.useEffect)(()=>{Me.current===void 0||e.loadedKey!==e.listKey||e.busy||e.query!==Me.current||(Me.current=void 0,e.rows[0]&&Ne(e.rows[0]))},[e.rows,e.listKey,e.query,e.loadedKey,e.busy]);function it(p,H){Ne(p),m(H.id===p.id?[]:[{...H,activityVisit:Date.now()}])}function Je(p){let H=Math.max(0,Math.min(ne.rows.length-1,p));Ye(H),Ae.current?.querySelector('[data-index="'+H+'"]')?.focus()}function bt(){e.applyQuery(""),e.setFilter("all"),e.setMode("topic")}let Re=()=>{e.sync()},pe=()=>{T.current&&(T.current.open=!1)},We=[{keys:["/"],label:n("\u805A\u7126\u641C\u7D22","Focus search")},{keys:["J","K"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["\u2191","\u2193"],label:n("\u79FB\u52A8\u90AE\u4EF6\u7126\u70B9","Move through messages")},{keys:["Enter"],label:n("\u6253\u5F00\u90AE\u4EF6 / \u7ACB\u5373\u641C\u7D22","Open message / run search")},{keys:["Esc"],label:n("\u5173\u95ED\u83DC\u5355\u3001\u5F39\u7A97\u6216 AI \u52A9\u624B","Close menu, dialog, or AI reader")},{keys:["?"],label:n("\u663E\u793A\u5FEB\u6377\u952E\u8BF4\u660E","Show keyboard shortcuts")}],[Tt,lt]=(0,K.useState)(()=>new Date);(0,K.useEffect)(()=>{let p;function H(){clearTimeout(p);let X=new Date;lt(X);let xe=new Date(X);xe.setHours(24,0,0,0),p=setTimeout(H,xe.getTime()-X.getTime())}return H(),document.addEventListener("visibilitychange",H),()=>{clearTimeout(p),document.removeEventListener("visibilitychange",H)}},[]);let xt=(0,K.useMemo)(()=>Mn(Tt,s),[Tt,s]),Nt=ne.rows.some(p=>(p.memberIds??[p.id]).some(H=>!e.flags.read?.[H.toLowerCase()])),ft="";return(0,v.jsxs)("section",{ref:C,"aria-label":n("\u5185\u6838\u900F\u955C","Lore Lens"),className:"kp-space"+(g?" kp-focused":""),"data-screen":h,"data-dragging":I,"data-ai-overlay":Be.overlay,style:{"--kp-inbox-width":Be.inbox+"px","--kp-ai-width":Be.ai+"px"},onKeyDown:p=>{if(p.key==="Escape"&&T.current?.open){p.preventDefault(),pe();return}if(p.key==="Escape"&&Ze&&!l&&!p.defaultPrevented&&!p.nativeEvent.isComposing){p.preventDefault(),Q();return}if(!(l||p.metaKey||p.ctrlKey||p.altKey||/INPUT|TEXTAREA|SELECT/.test(p.target.tagName))){if(p.key==="?"){p.preventDefault(),u("shortcuts");return}p.key==="/"&&(p.preventDefault(),y(!1),f("inbox"),requestAnimationFrame(()=>we.current?.focus())),["j","k","ArrowDown","ArrowUp"].includes(p.key)&&e.rows.length&&Ae.current?.contains(p.target)&&(p.preventDefault(),Je(oe+(["j","ArrowDown"].includes(p.key)?1:-1)))}},children:[(0,v.jsxs)("header",{className:"kp-bar",children:[L?h==="mail"&&(0,v.jsxs)("button",{className:"kp-btn",onClick:()=>{f("inbox"),requestAnimationFrame(()=>Je(oe))},children:[(0,v.jsx)(W,{name:"back",size:14}),n("\u90AE\u4EF6\u5217\u8868","Mail list")]}):(0,v.jsx)(ke,{icon:"panel",label:g?n("\u663E\u793A\u5217\u8868","Show list"):n("\u6536\u8D77\u5217\u8868","Hide list"),onClick:()=>y(!g)}),(0,v.jsxs)("label",{className:"kp-scope",children:[(0,v.jsx)(W,{name:"inbox",size:16}),(0,v.jsxs)("select",{"aria-label":n("\u9009\u62E9\u5F52\u6863","Select archive"),value:e.scope,onChange:p=>{e.setScope(p.target.value),f("inbox"),y(!1)},children:[(0,v.jsx)("option",{value:"",children:n("\u5168\u90E8\u7F13\u5B58","All cached mail")}),(0,v.jsx)("optgroup",{label:n("\u6211\u7684\u8BA2\u9605","Subscriptions"),children:e.settings.watchedLists.map(p=>(0,v.jsx)("option",{value:p,children:p},p))}),(0,v.jsx)("optgroup",{label:n("\u5176\u4ED6\u5F52\u6863","Other archives"),children:le.filter(p=>!e.settings.watchedLists.includes(p)).map(p=>(0,v.jsx)("option",{value:p,children:p},p))})]}),(0,v.jsx)(W,{name:"down",size:14})]}),(0,v.jsx)("div",{className:"kp-search-row",children:(0,v.jsxs)("label",{className:"kp-search",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),children:[(0,v.jsx)(W,{name:"search"}),(0,v.jsx)("input",{ref:we,onKeyDown:p=>{if(!p.nativeEvent.isComposing)if(p.key==="Escape")Me.current=void 0,e.applyQuery("");else if(p.key==="Enter"){p.preventDefault();let H=e.draft.trim();e.loadedKey===e.listKey&&H===e.query&&!e.busy?e.rows[0]&&Ne(e.rows[0]):(Me.current=H,e.applyQuery(H))}else p.key==="ArrowDown"&&(p.preventDefault(),Je(0))},type:"search",value:e.draft,placeholder:n("\u641C\u7D22\u4E3B\u9898\u6216\u53D1\u4EF6\u4EBA","Search subjects or senders"),"aria-label":n("\u641C\u7D22\u90AE\u4EF6","Search mail"),"aria-keyshortcuts":"/",title:n("\u6309 / \u5FEB\u901F\u805A\u7126\u641C\u7D22","Press / to focus search"),onChange:p=>{Me.current=void 0,e.setDraft(p.target.value),f("inbox"),y(!1)}}),(0,v.jsx)("kbd",{className:"kp-search-kbd","aria-hidden":"true",children:"/"})]})}),(0,v.jsxs)("div",{className:"kp-secondary-controls",children:[(0,v.jsx)(ke,{icon:"tune",label:n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views"),onClick:()=>u("filter")}),(0,v.jsx)("span",{className:e.syncing?"kp-syncing":"",children:(0,v.jsx)(ke,{icon:"refresh",label:e.syncing?n("\u6B63\u5728\u540C\u6B65","Syncing"):e.lastSync?n("\u540C\u6B65\u5F52\u6863 \xB7 ","Sync archives \xB7 ")+bn(e.lastSync,n):n("\u540C\u6B65\u5F52\u6863","Sync archives"),disabled:e.syncing,onClick:Re})}),(0,v.jsx)(ke,{icon:"gear",label:n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings"),onClick:()=>u("settings")}),(0,v.jsx)(ke,{icon:"question",label:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),onClick:()=>u("shortcuts")})]}),(0,v.jsxs)("details",{className:"kp-more-controls",ref:T,onBlur:p=>{p.currentTarget.contains(p.relatedTarget)||pe()},children:[(0,v.jsxs)("summary",{className:"kp-tool kp-more-toggle","aria-label":e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),title:e.syncing?n("\u6B63\u5728\u540C\u6B65 \xB7 \u66F4\u591A\u64CD\u4F5C","Syncing \xB7 More actions"):n("\u66F4\u591A\u64CD\u4F5C","More actions"),children:[(0,v.jsx)(W,{name:"more"}),e.syncing&&(0,v.jsx)("span",{className:"kp-sync-badge","aria-hidden":"true"})]}),(0,v.jsxs)("div",{className:"kp-more-menu",children:[(0,v.jsxs)("button",{type:"button",onClick:()=>{pe(),u("filter")},children:[(0,v.jsx)(W,{name:"tune",size:14}),n("\u7B5B\u9009\u4E0E\u89C6\u56FE","Filters and views")]}),(0,v.jsxs)("button",{type:"button",disabled:e.syncing,onClick:()=>{pe(),Re()},children:[(0,v.jsx)(W,{name:"refresh",size:14}),e.syncing?n("\u6B63\u5728\u540C\u6B65\u2026","Syncing\u2026"):n("\u540C\u6B65\u5F52\u6863","Sync archives")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{pe(),u("settings")},children:[(0,v.jsx)(W,{name:"gear",size:14}),n("\u8BA2\u9605\u4E0E\u8BBE\u7F6E","Subscriptions and settings")]}),(0,v.jsxs)("button",{type:"button",onClick:()=>{pe(),u("shortcuts")},children:[(0,v.jsx)(W,{name:"question",size:14}),n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts")]})]})]}),(0,v.jsxs)("button",{ref:F,className:"kp-ai-toggle","aria-expanded":Ze,"aria-label":n("AI \u89E3\u8BFB","AI reader"),title:n("AI \u89E3\u8BFB","AI reader"),disabled:!G||x!==G&&!(L&&h==="inbox"),onClick:()=>{Ze?Q():(f("mail"),P(G))},children:[(0,v.jsx)(W,{name:Ze?"ideaOn":"idea",size:16}),(0,v.jsx)("span",{children:n("AI \u89E3\u8BFB","AI reader")})]})]}),e.syncError&&(0,v.jsxs)("div",{className:"kp-sync-notice",role:"status",children:[(0,v.jsxs)("details",{className:"kp-notice",children:[(0,v.jsx)(He,{children:e.failedLists.length>0?n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF08"+e.failedLists.join("\u3001")+"\uFF09\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives failed ("+e.failedLists.join(", ")+"). Cached mail is still available."):n("\u90E8\u5206\u5F52\u6863\u540C\u6B65\u5931\u8D25\uFF0C\u53EF\u7EE7\u7EED\u8BFB\u7F13\u5B58\u90AE\u4EF6","Some archives could not sync. Cached mail is still available.")}),(0,v.jsx)("p",{children:e.syncError})]}),e.failedLists.length>0&&(0,v.jsxs)("button",{type:"button",className:"kp-btn"+(e.syncing?" kp-syncing":""),disabled:e.syncing,onClick:()=>{e.sync(e.failedLists)},children:[(0,v.jsx)(W,{name:"refresh",size:13}),e.syncing?n("\u6B63\u5728\u91CD\u8BD5\u2026","Retrying\u2026"):n("\u91CD\u8BD5\u5931\u8D25\u9879","Retry failed")]})]}),(0,v.jsxs)("div",{className:"kp-layout",children:[(0,v.jsxs)("aside",{ref:p=>{p&&(p.inert=!L&&g)},className:"kp-inbox","aria-label":n("\u90AE\u4EF6\u5217\u8868","Mail list"),children:[(0,v.jsxs)("div",{className:"kp-inbox-tools",children:[(0,v.jsxs)("nav",{className:"kp-scopes","aria-label":n("\u6D4F\u89C8\u8303\u56F4","Mail scope"),children:[[["all","inbox",n("\u5168\u90E8\u90AE\u4EF6","All mail")],["unread","envelope",n("\u672A\u8BFB","Unread")],["favorite","star",n("\u6536\u85CF","Starred")]].map(([p,H,X])=>(0,v.jsxs)("button",{className:"kp-scope-choice","aria-pressed":e.filter===p,onClick:()=>e.setFilter(p),children:[(0,v.jsx)(W,{name:H,size:14}),X]},p)),e.filter==="patch"&&(0,v.jsx)("button",{"aria-pressed":"true",onClick:()=>e.setFilter("all"),children:n("\u8865\u4E01 \xD7","Patches \xD7")}),e.views.length>0&&(0,v.jsxs)("button",{className:"kp-text",ref:Fe,"aria-expanded":Ee,onClick:()=>Ge(!Ee),children:[n("\u89C6\u56FE","Views")," ",(0,v.jsx)(W,{name:"down",size:12})]}),(0,v.jsx)("span",{className:"kp-flex"}),e.pending>0&&(0,v.jsx)("button",{className:"kp-new-inline",onClick:()=>{e.showNew()},children:n("\u2191 "+e.pending+" \u5C01\u65B0\u90AE\u4EF6","\u2191 "+e.pending+" new")})]}),(0,v.jsx)(ke,{icon:"check",label:n("\u5F53\u524D\u5217\u8868\u5168\u90E8\u5DF2\u8BFB","Mark current list as read"),disabled:e.busy||!Nt,onClick:()=>{e.markAllRead()}}),(0,v.jsx)(ke,{icon:e.compact?"dense":"detailed",label:e.compact?n("\u5207\u6362\u4E3A\u8BE6\u7EC6\u5217\u8868","Switch to detailed list"):n("\u5207\u6362\u4E3A\u7D27\u51D1\u5217\u8868","Switch to compact list"),onClick:()=>e.setCompact(p=>!p)})]}),(0,v.jsx)(ht,{open:Ee&&e.views.length>0,children:(0,v.jsx)("div",{className:"kp-view-list",children:e.views.map(p=>(0,v.jsx)("button",{onClick:()=>{e.setMode(p.mode??"topic"),e.setScope(p.scope??""),e.setFilter(p.readFilter??"all"),e.applyQuery(p.query),Ge(!1),Fe.current?.focus({preventScroll:!0})},children:p.name},p.id))})}),(he.author||he.type||he.since||e.mode!=="topic")&&(0,v.jsxs)("div",{className:"kp-chips",children:[["author","type","since"].filter(p=>he[p]).map(p=>(0,v.jsxs)("button",{title:n("\u79FB\u9664\u6761\u4EF6","Remove filter"),onClick:()=>e.applyQuery(Jt({...he,[p]:""})),children:[he[p]," \xD7"]},p)),e.mode!=="topic"&&(0,v.jsxs)("button",{onClick:()=>e.setMode("topic"),children:[e.mode==="patch"?n("\u4EC5\u8865\u4E01","Patches"):n("\u9010\u5C01\u90AE\u4EF6","Messages")," \xD7"]})]}),e.query&&(0,v.jsxs)("div",{className:"kp-search-scope",children:[(0,v.jsx)("span",{title:e.remoteLists.join(", "),children:Object.keys(e.remoteState).length?n("\u5DF2\u67E5\u5F52\u6863","Searched")+" \xB7 "+Object.entries(e.remoteState).filter(([,p])=>!p.error).map(([p])=>p).join(", "):n("\u5DF2\u7F13\u5B58\u90AE\u4EF6","Cached mail")}),(0,v.jsx)("button",{disabled:e.searching||e.remoteDone,onClick:()=>e.searchArchive(),children:e.searching?n("\u641C\u7D22\u4E2D\u2026","Searching\u2026"):e.remoteDone?n("\u5F52\u6863\u5DF2\u641C\u7D22","Archive searched"):e.scope?n("\u641C\u7D22 ","Search ")+e.scope:n("\u641C\u7D22 "+e.remoteLists.length+" \u4E2A\u8BA2\u9605\u5F52\u6863","Search "+e.remoteLists.length+" subscriptions")})]}),(0,v.jsxs)("div",{className:"kp-inbox-scroll"+(e.compact?" kp-compact":""),ref:Ae,onScroll:p=>{Te.current===void 0&&_e.current.set(e.listKey,p.currentTarget.scrollTop)},children:[e.error&&(0,v.jsxs)("div",{className:"kp-notice",role:"alert",children:[e.error," ",(0,v.jsx)("button",{onClick:e.retry,children:n("\u91CD\u8BD5","Retry")})]}),ne.rows.map((p,H)=>{let X=p.memberIds??[p.id],xe=X.some(Y=>e.flags.favorite[Y.toLowerCase()]),Ie=X.some(Y=>!e.flags.read?.[Y.toLowerCase()]),Ce=xt(p.date),mt=Ce.heading,U=p===ne.nested,J=!U&&ft!==mt;U||(ft=mt);let _=p.activity?.revision,w=p.activity?.reply,N=(0,v.jsx)(Ut,{type:p.type,t:n,version:p.version});return(0,v.jsxs)("div",{children:[J&&(0,v.jsxs)("div",{className:"kp-day",children:[mt," ",(0,v.jsx)("span",{})]}),(0,v.jsxs)("button",{"data-index":H,tabIndex:H===Math.min(oe,ne.rows.length-1)?0:-1,onFocus:()=>Ye(H),className:"kp-mail-row","data-kind":p.type,"data-series-child":U||void 0,"data-unread":Ie||void 0,"aria-current":ne.current===H,onClick:()=>Ne(p),children:[(0,v.jsxs)("span",{className:"kp-subject",children:[Ie&&(0,v.jsx)("span",{className:"kp-unread-dot","aria-hidden":"true"}),!e.compact&&N,(0,v.jsx)("strong",{title:p.title,children:p.title})]}),!e.compact&&p.preview&&(0,v.jsxs)("span",{className:"kp-row-preview",children:[p.previewSource==="reply"&&n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 "),p.previewSource==="part"&&n("\u5B50\u8865\u4E01 \xB7 ","Series patch \xB7 "),p.preview]}),!e.compact&&p.filePath&&(0,v.jsxs)("span",{className:"kp-row-diff",title:n("\u5DF2\u7F13\u5B58\u7684\u53D8\u66F4 \xB7 ","Cached changes \xB7 ")+p.filePath,children:[(0,v.jsx)(W,{name:"files",size:12}),p.fileCountLabel&&p.fileCountLabel!=="1"&&(0,v.jsx)("span",{children:n(p.fileCountLabel+" \u4E2A\u6587\u4EF6",p.fileCountLabel+" files")}),(0,v.jsx)("code",{children:p.filePath.split("/").pop()}),p.additions!==void 0&&(0,v.jsxs)("span",{className:"kp-plus",children:["+",p.additions]}),p.deletions!==void 0&&(0,v.jsxs)("span",{className:"kp-minus",children:["\u2212",p.deletions]})]}),(0,v.jsxs)("span",{className:"kp-row-meta",children:[!e.compact&&(p.parts??0)>1&&(0,v.jsx)("span",{children:n(p.parts+" \u4E2A\u8865\u4E01",p.parts+" patches")}),!e.scope&&(0,v.jsx)("span",{className:"kp-row-archive",children:p.list}),e.compact&&N,(0,v.jsxs)("span",{className:"kp-row-author",children:[p.lastAuthor?(e.compact?"":p.author+" \xB7 ")+n("\u56DE\u590D ","Reply \xB7 ")+p.lastAuthor:p.author,!e.compact&&!p.preview&&!p.filePath&&!p.lastAuthor&&p.authorEmail&&p.authorEmail!==p.author&&" <"+p.authorEmail+">"]}),(0,v.jsx)("span",{className:"kp-flex"}),xe&&(0,v.jsx)(W,{name:"star",size:12,filled:!0}),(0,v.jsx)("time",{dateTime:Ce.iso,title:Ce.full,children:Ce.label}),p.replies>0&&(0,v.jsxs)("small",{children:[(0,v.jsx)(W,{name:"reply",size:12}),p.replies]})]})]}),e.filter==="favorite"&&(_||w)&&(0,v.jsxs)("div",{className:"kp-series-activity",children:[_&&(0,v.jsxs)("button",{onClick:()=>it(p,_),children:[(0,v.jsx)(W,{name:"versions",size:12}),n("\u6BD4\u8F83\u65B0\u7248 v","Compare v")+_.version]}),w&&(0,v.jsxs)("button",{title:w.excerpt||w.title,onClick:()=>it(p,w),children:[(0,v.jsx)(W,{name:"reply",size:12}),(0,v.jsxs)("span",{children:[n("\u6700\u65B0\u56DE\u590D \xB7 ","Latest reply \xB7 ")+w.author,w.excerpt&&" \xB7 "+w.excerpt]})]})]})]},p.key)}),!e.rows.length&&(e.busy||e.syncing?(0,v.jsxs)("div",{className:"kp-list-skeleton",role:"status","aria-label":n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026"),children:[Array.from({length:6},(p,H)=>(0,v.jsxs)("div",{className:"kp-skeleton-row",children:[(0,v.jsx)("span",{className:"kp-skeleton kp-sk-title"}),(0,v.jsx)("span",{className:"kp-skeleton kp-sk-meta"})]},H)),(0,v.jsx)("span",{className:"kp-sr-only",children:n("\u6B63\u5728\u8BFB\u53D6\u5F52\u6863\u2026","Reading the archive\u2026")})]}):(0,v.jsxs)("p",{className:"kp-list-state",children:[e.query?n("\u5F53\u524D\u6761\u4EF6\u6CA1\u6709\u5339\u914D\u90AE\u4EF6","No matches for these filters"):e.filter==="unread"?n("\u6CA1\u6709\u672A\u8BFB\u90AE\u4EF6","You are all caught up."):e.filter==="favorite"?n("\u8FD8\u6CA1\u6709\u6536\u85CF\uFF0C\u8BFB\u4FE1\u65F6\u70B9\u661F\u6807\u5373\u53EF\u6536\u85CF\u3002","Star a message to save it here."):e.syncError?n("\u6682\u65F6\u65E0\u6CD5\u8BFB\u53D6\u5F52\u6863","Archive unavailable"):n("\u8FD9\u4E2A\u5F52\u6863\u8FD8\u6CA1\u6709\u7F13\u5B58","No cached mail in this archive"),!e.busy&&(e.query||e.filter!=="all")&&(0,v.jsx)("button",{className:"kp-btn",onClick:bt,children:n("\u6E05\u9664\u7B5B\u9009","Clear filters")}),!e.busy&&!e.query&&e.filter==="all"&&(0,v.jsx)("button",{className:"kp-btn",onClick:Re,children:n("\u540C\u6B65\u5F52\u6863","Sync archive")})]})),e.more&&(0,v.jsx)("button",{className:"kp-load-more",disabled:e.busy,onClick:()=>e.load(!0),children:e.busy?n("\u6B63\u5728\u8BFB\u53D6\u2026","Loading\u2026"):n("\u52A0\u8F7D\u66F4\u65E9\u7684\u90AE\u4EF6","Load older mail")})]})]}),!L&&!g&&(0,v.jsx)(sn,{label:n("\u8C03\u6574\u90AE\u4EF6\u5217\u8868\u5BBD\u5EA6","Resize mail list"),min:240,max:Be.inboxMax,size:Be.inbox,resize:St,dragging:c}),(0,v.jsx)("main",{className:"kp-reader","aria-label":n("\u9605\u8BFB\u5668","Reader"),children:me&&L!==void 0&&(q||!L||h==="mail")?z.map((p,H)=>(0,v.jsx)("div",{className:"kp-route",hidden:H!==z.length-1,children:(0,v.jsx)(Xn,{id:p.id,compareFrom:p.compareFrom,openLetter:!!p.activityVisit&&!p.compareFrom,active:H===z.length-1,onReady:A,aiOpen:Ze&&H===z.length-1,closeAi:Q,overlay:Be.overlay,parent:H>0?z[H-1]?.title:void 0,back:kt,divider:Ze&&!Be.overlay&&H===z.length-1?(0,v.jsx)(sn,{reverse:!0,label:n("\u8C03\u6574 AI \u89E3\u8BFB\u5BBD\u5EA6","Resize AI reader"),size:Be.ai,min:240,max:Be.aiMax,resize:gt,dragging:c}):null,row:me,box:e,t:n,locale:s,notify:Ue,select:ze,selectPart:X=>ze(X.id,X.baseSubject,Ft({kind:"mail",summary:X,favorite:!1,replyCount:0,isReply:!!X.inReplyTo}))})},JSON.stringify([p.id,p.activityVisit]))):(0,v.jsxs)("div",{className:"kp-empty",children:[(0,v.jsx)(W,{name:"envelope",size:36}),(0,v.jsx)("p",{children:e.busy?n("\u6B63\u5728\u6574\u7406\u90AE\u4EF6\u2026","Loading mail\u2026"):n("\u9009\u62E9\u90AE\u4EF6\u5F00\u59CB\u9605\u8BFB","Select a message to read")})]})})]}),l==="settings"&&(0,v.jsx)(Dn,{boot:r,knownLists:le,box:e,t:n,close:()=>u(void 0)}),l==="filter"&&(0,v.jsx)(En,{boot:r,box:e,t:n,close:()=>u(void 0)}),l==="shortcuts"&&(0,v.jsx)(qt,{title:n("\u952E\u76D8\u5FEB\u6377\u952E","Keyboard shortcuts"),close:()=>u(void 0),children:(0,v.jsx)("dl",{className:"kp-shortcuts",children:We.map(p=>(0,v.jsxs)("div",{children:[(0,v.jsx)("dt",{children:p.keys.map(H=>(0,v.jsx)("kbd",{children:H},H))}),(0,v.jsx)("dd",{children:p.label})]},p.keys.join("+")+p.label))})}),at&&(0,v.jsx)("div",{className:"kp-toast",role:"status",children:at})]})}function nr(){return{inject:["slots","locale"],apply(r){let t=kn(r),i=()=>(0,hn.createElement)(tr,{useLocale:t.useLocale}),a=({size:e=19}={})=>(0,hn.createElement)(W,{name:"post",size:e});r.slots.inject("main",()=>r.slots.register({name:"main",key:"lore-lens"},i)),r.slots.inject("sidebar.panellist",()=>r.slots.register({name:"sidebar.panellist",id:"lore-lens",order:6,label:()=>String(t.localeSnapshot()?.active||"en").toLowerCase().startsWith("zh")?"\u5185\u6838\u900F\u955C":"Lore Lens"},a))}}}var _r=nr();

      })(require, module, exports);
      return module.exports.plugin;
    },
  });
})();
