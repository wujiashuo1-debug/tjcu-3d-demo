import{a as Vt,c as St,d as Ka,e as Ja,f as Pl,g as Ll}from"./chunk-BSG7RMTV.js";import{a as We,b as Xe,c as qe}from"./chunk-QIGB5TNF.js";var id=[92e4,175e4,365e4],rd=[1,1.32,1.9];function Il({canvas:e,renderer:t,fallback:i,softwareOnly:r,effects:a}){let n,s=!1,o=!1,l=!0,h=!1,c=0,p=0,u=0,m=0;function g(){!n||s||o||document.hidden||(s=!0,requestAnimationFrame(w))}function v(){l=!0,g()}function d(b=1){let{clientWidth:R,clientHeight:A}=e;if(!R||!A)return;let E=i?Math.max(1.32,devicePixelRatio):devicePixelRatio,D=Math.min(E,rd[a.level],Math.sqrt(id[a.level]/(R*A)));u=R*A*D*D;let M=D*b,y=Math.round(R*M),P=Math.round(A*M);(e.width!==y||e.height!==P)&&t.setSize(y,P,!1)}function f(b){return i?b?.47:.363:r?.4:n.navigation.comfort&&n.navigation.mode!=="map"&&a.level>0&&u<=13e5&&m<4&&matchMedia("(pointer:fine)").matches?1:a.level===2?.855:.72}function w(b){if(s=!1,document.hidden)return;let{session:R,world:A,navigation:E,renderRoom:D,overlays:M}=n;if(E.cut&&(E.cut=!1,p=0,l=!0,c&&E.comfort&&!R.summer.active&&!R.capturing&&!matchMedia("(prefers-reduced-motion: reduce)").matches)){if(document.startViewTransition){o=!0,document.startViewTransition(()=>{o=!1,E.cut=!1,w(performance.now())}).ready.catch(()=>{});return}e.animate?.([{opacity:.74},{opacity:1}],{duration:200,easing:"ease-out"})}let y=h,P=R.guide.tick(b);h=E.tick(b)||P,h&&y&&m<4&&(m=b-c>30?m+1:0),h&&(p=b+(E.comfort?180:105));let O=!h&&b>=p,B=a.motion&&(!r&&R.summer.tick(b)||!R.room&&!E.top);if(l&&O||h||y||B&&b-c>=50){d(O?1:f(R.room)),R.room||Vt?.track(E.camera),R.room?D(R,E.camera,O):A.render(E.camera,E.target,O&&a.reflect&&!E.top,a.motion?b/1e3:0,!O&&!!(i||r||a.level===0)),c||St("first-draw"),E.mode==="walk"&&E.enabled&&St("walk-frame"),R.renderHud();for(let F of M)F?.refresh();c=b,l=!1}!O&&!h&&(l=!0),(h||B||!O)&&g()}function _(b){n=b,document.addEventListener("visibilitychange",v),w(performance.now())}return{start:_,resizeBuffer:d,invalidate:v}}var ps=Xe,Vi=new Map,Zt,Dl;function Za(){let e=navigator.connection;return!document.hidden&&navigator.onLine!==!1&&!e?.saveData&&!["slow-2g","2g"].includes(e?.effectiveType)&&globalThis.crypto?.subtle&&globalThis.AbortController&&URL.createObjectURL}function Nl(e){return Vi.has(e)}function kl(e){let t=Vi.get(e);return t?(Vi.delete(e),t.data):null}function Yt(e=!1){if(clearTimeout(Dl),Zt&&(clearTimeout(Zt.timer),Zt.idle!=null&&globalThis.cancelIdleCallback?.(Zt.idle),Zt=null),e&&Vi.size){Dl=setTimeout(()=>Yt(),6e4);return}for(let t of Vi.values())t.controller.abort();Vi.clear()}async function ad(e,t,i){let r=ps[e],a=new URL(e,document.baseURI);a.searchParams.set("v",r.sha256);let n=setTimeout(()=>t.abort(),3e4);try{let s=await fetch(a,{signal:t.signal,priority:"low",cache:"force-cache"});if(!Ja(s))return null;let o=new Uint8Array(r.bytes),l=s.body.getReader(),h=0;for(;;){let{value:c,done:p}=await l.read();if(p)break;if(h+c.length>o.length)return null;o.set(c,h),h+=c.length,i(c.length)}return h===o.length&&await Ka(o,r)?o:null}catch{return null}finally{clearTimeout(n),t.abort()}}async function Ul(e){if(Zt!==e)return;if(!Za())return e.update("manual");let{lighting:t,windows:i}=e.shared(),r=Object.keys(ps).filter(u=>u.includes("room-atrium.")||(u.endsWith(".bin")?!t:!i)),a=r.reduce((u,m)=>u+ps[m].bytes,0),n=0,s=0,o=0;St("atrium-start"),e.update("loading",0);function l(u){if(Zt!==e)return;s+=u;let m=Math.min(99,Math.floor(s*100/a));m!==o&&(o=m,e.update("loading",o))}async function h(){for(;Zt===e&&r.length&&Za();){let u=r.shift(),m=new AbortController,g=ad(u,m,l);Vi.set(u,{controller:m,data:g});let v=await g;if(Zt!==e)return;if(!v){r.length=0,Vi.delete(u);return}n+=v.length}}let c=navigator.connection;function p(){Zt===e&&!Za()&&(Yt(),e.update("manual"))}c?.addEventListener?.("change",p),addEventListener("offline",p);try{await Promise.all([h(),h()])}finally{c?.removeEventListener?.("change",p),removeEventListener("offline",p)}Zt===e&&(n===a&&St("atrium-ready"),e.update(n===a?"ready":"manual"))}function zl(e,t,i){if(Yt(),!Za())return i("manual");let r=Zt={shared:t,update:i};i("waiting"),r.timer=setTimeout(async()=>{await e(),Zt===r&&(globalThis.requestIdleCallback?r.idle=requestIdleCallback(()=>Ul(r),{timeout:800}):Ul(r))},800)}var sr=e=>new URL(e,document.baseURI).href,nd=sd();function sd(){try{let e=history.state;return e?.tjcuRetry!==!0?!1:(history.replaceState(e.previous??null,""),!0)}catch{return performance.getEntriesByType("navigation")[0]?.type==="reload"}}function fs(){try{history.replaceState({tjcuRetry:!0,previous:history.state},"")}catch{}location.reload()}var $a=We;async function or(e,t=!1){let i=!t&&(kl(e)||Vt?.take(e));if(i){let o=await i;if(o){let l=e.endsWith(".webp")?"image/webp":e.endsWith(".png")?"image/png":"application/octet-stream";return new Response(o,{headers:{"Content-Type":l}})}}let r=$a[e],a=new URL(sr(e));r&&a.searchParams.set("v",r.sha256);let s=await fetch(a,{cache:t||nd?"reload":r?"force-cache":"default"});if(!s.ok)throw new Error(e+" HTTP "+s.status);return s}async function ms(e){return(await or(e)).arrayBuffer()}async function Gi(e,t){if(!$a[e]&&!Nl(e)&&!Vt?.has(e)||!URL.createObjectURL)return t(sr(e));let i=await(await or(e)).blob(),r;try{return r=URL.createObjectURL(i),await t(r)}catch{return t(sr(e))}finally{r&&URL.revokeObjectURL(r)}}async function Qa(e){return(await or("./models/room-"+e+".json")).json()}var Ol=["atrium","libservice","reading","hall","halalcafe","fifthcafe","thirdcafe","foodcourt","servicehall","studio","fiuroom","greenroom","forum","ruide","smart","arena","history","canteen","auditorium","dorm","lecture","badminton"];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var od=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ld=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var hd=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var cd=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ud=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var dd=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var pd=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var fd=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var md=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var gd=[["path",{d:"M12 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M12 6h.01"}],["path",{d:"M16 10h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M16 6h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M8 6h.01"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var vd=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var _d=[["path",{d:"M20 6 9 17l-5-5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var xd=[["path",{d:"m6 9 6 6 6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var yd=[["path",{d:"m15 18-6-6 6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Md=[["path",{d:"m9 18 6-6-6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Sd=[["path",{d:"m18 15-6-6-6 6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var bd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var wd=[["circle",{cx:"12",cy:"12",r:"10"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Ed=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Td=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Ad=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Rd=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{d:"m2.5 21.5 1.4-1.4"}],["path",{d:"m20.1 3.9 1.4-1.4"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{d:"m9.6 14.4 4.8-4.8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Cd=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Pd=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Ld=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Id=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Dd=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Ud=[["path",{d:"M12 7v4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M14 9h-4"}],["path",{d:"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"}],["path",{d:"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Nd=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var kd=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var zd=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Od=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Fd=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Bd=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Hd=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Fl=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Vd=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Gd=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Wd=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Xd=[["path",{d:"M5 12h14"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var qd=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var jd=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Yd=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Kd=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Jd=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Zd=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var $d=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Qd=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ep=[["path",{d:"M12 8v6"}],["path",{d:"m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21"}],["path",{d:"M5 6s3.5 2 7 2 7-2 7-2"}],["circle",{cx:"12",cy:"4",r:"1",fill:"currentColor"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var tp=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ip=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var rp=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ap=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var np=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 4.933V21"}],["path",{d:"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"}],["path",{d:"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"}],["path",{d:"M6 4.933V21"}],["circle",{cx:"12",cy:"9",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var sp=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var op=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var lp=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var hp=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var cp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var up=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var dp=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var pp=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var fp=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var mp=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var gp=[["circle",{cx:"4",cy:"4",r:"2"}],["path",{d:"m14 5 3-3 3 3"}],["path",{d:"m14 10 3-3 3 3"}],["path",{d:"M17 14V2"}],["path",{d:"M17 14H7l-5 8h20Z"}],["path",{d:"M8 14v8"}],["path",{d:"m9 14 5 8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var vp=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var _p=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var xp=[["path",{d:"M11 7a16 16 20 0 1 10.98 4.362"}],["path",{d:"M12 12a13 13 0 0 1-8.66 5"}],["path",{d:"M16.83 13.634a16 16 0 0 1-9.267 7.328"}],["path",{d:"M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10"}],["path",{d:"M8.17 15.366a16 16 0 0 1-1.713-11.69"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var yp=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Mp=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Sp={Search:op,X:Mp,ChevronDown:xd,ChevronUp:Sd,ChevronRight:Md,ChevronLeft:yd,Sun:pp,Sunset:mp,Sunrise:fp,Moon:qd,Layers:Od,Maximize:Gd,Minimize:Wd,Info:kd,Plus:ip,Minus:Xd,Orbit:Zd,LocateFixed:Hd,Route:ap,Box:fd,Play:tp,Pause:Qd,Footprints:Id,LayoutGrid:Fd,School:np,Trees:vp,Utensils:_p,DoorOpen:Ad,Volleyball:xp,BookOpen:pd,MapPin:Fl,Waves:yp,Landmark:zd,Hospital:Ud,Building2:md,House:Nd,Store:dp,Dumbbell:Rd,FlaskConical:Ld,GraduationCap:Dd,Flag:Pd,ScrollText:sp,ArrowLeft:ld,ArrowRight:cd,ArrowRightLeft:hd,CircleHelp:bd,Map:Vd,Compass:Td,Check:_d,Navigation:Jd,Eye:Cd,SquareDashedMousePointer:up,BedDouble:dd,Circle:wd,Move3D:Yd,SkipForward:hp,Aperture:od,RotateCcw:rp,Camera:vd,PersonStanding:ep,Move:Kd,ArrowUpRight:ud,List:Bd,TentTree:gp,Building:gd,PanelTop:$d,Coffee:Ed,MousePointer2:jd,Sparkles:cp,Signpost:lp};function Se(e,t=20,i=1.9){let r=(Sp[e]||Fl).map(([a,n])=>"<"+a+" "+Object.entries(n).map(([s,o])=>s+'="'+o+'"').join(" ")+"/>").join("");return'<svg width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+i+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+r+"</svg>"}function Bl(){for(let e of document.querySelectorAll("[data-i]"))e.innerHTML=Se(e.dataset.i,e.dataset.i.startsWith("Chevron")?15:20)}var Hl=[["all","\u5168\u90E8","LayoutGrid"],["study","\u6559\u5B66","GraduationCap"],["life","\u751F\u6D3B","Coffee"],["sport","\u8FD0\u52A8","Volleyball"],["nature","\u666F\u89C2","Trees"],["gate","\u6821\u95E8","DoorOpen"]],Rr={study:["\u6559\u5B66\u79D1\u7814","School","#306bce"],food:["\u9910\u996E","Utensils","#e28736"],home:["\u5BBF\u820D","BedDouble","#805bc1"],sport:["\u8FD0\u52A8\u573A\u9986","Volleyball","#e37739"],service:["\u6821\u56ED\u670D\u52A1","Building2","#65758e"],nature:["\u6821\u56ED\u666F\u89C2","Trees","#128976"],gate:["\u6821\u95E8","DoorOpen","#304d77"]},bp={91:"BookOpen",92:"FlaskConical",95:"Dumbbell",96:"Landmark",109:"FlaskConical",110:"Waves",111:"Waves",112:"Waves",113:"Landmark",114:"Waves",21:"Hospital",23:"Store",46:"Store",120:"Waves",121:"Waves",122:"Flag",34:"Building",68:"Building"},en=e=>bp[e.id]||Rr[e.kind][1],Cr=e=>[110,111,112,114].includes(e.id)?"#1386a4":Rr[e.kind][2],tn=(e,t)=>t==="all"||e.kind===t||t==="life"&&["food","home","service"].includes(e.kind),mt={atrium:[91,"\u56FE\u4E66\u9986\u4E2D\u5EAD","\u73BB\u7483\u5929\u7A97\u4E0E\u5546\u5B57\u6D6E\u96D5\u5899","https://lib.tjcu.edu.cn/gk/tsgjj.htm",1.36],libservice:[91,"\u8BFB\u8005\u670D\u52A1\u5927\u5385","\u56FE\u4E66\u9986 \xB7 \u501F\u8FD8\u673A\u4E0E\u6717\u8BFB\u4EAD","https://special2.rhky.com/mobile/mooc/tocourse/264880336",1.54],reading:[91,"\u56FE\u4E66\u9986\u9605\u89C8\u5BA4","\u6728\u8D28\u957F\u684C\u4E0E\u9605\u8BFB\u706F","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.48],hall:[91,"\u56FD\u9645\u62A5\u544A\u5385","\u56FE\u4E66\u9986 \xB7 \u84DD\u8272\u5E55\u5899\u4E0E\u6728\u821E\u53F0","https://csie.tjcu.edu.cn/info/1131/3631.htm",1.6],halalcafe:[47,"\u6C11\u65CF\u98DF\u5802","\u7EFF\u5E95\u62DB\u724C\u4E0E\u9EC4\u7EFF\u9910\u6905 \xB7 \u636E\u62DB\u724C\u63A8\u5B9A","https://www.tjcu.edu.cn/info/1093/25181.htm",1.5],fifthcafe:[50,"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802","\u53C2\u8003 2026 \u5E74\u98DF\u5802\u6539\u9020\u7167\u7247 \xB7 \u573A\u9986\u63A8\u5B9A","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.51],thirdcafe:[62,"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802","\u7EA2\u8272\u6863\u53E3\u4E0E\u6D45\u6728\u8FDE\u4F53\u684C\u6905","https://www.tjcu.edu.cn/info/1093/24159.htm",1.52],foodcourt:[63,"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802","\u94A2\u6881\u5C4B\u9876\u4E0E\u6D45\u7EFF\u8272\u9910\u6905","https://www.tjcu.edu.cn/info/1093/24159.htm",1.52],servicehall:[68,"\u4E00\u7AD9\u5F0F\u5B66\u751F\u793E\u533A","\u5B66\u5DE5\u697C\u4E00\u5C42 \xB7 \u5B66\u4E60\u4E0E\u6D3B\u52A8\u7A7A\u95F4","https://www.tjcu.edu.cn/info/1093/24159.htm",1.6],studio:[109,"\u65B0\u6587\u79D1\u5B9E\u9A8C\u4E2D\u5FC3","\u51B7\u94FE\u5927\u697C \xB7 \u673A\u623F\u4E0E\u7814\u8BA8\u7A7A\u95F4","https://www.tjcu.edu.cn/info/1093/25181.htm",1.55],fiuroom:[96,"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3\u6559\u5BA4","F \u533A \xB7 \u53C2\u8003 2009 \u5E74\u5B9E\u62CD","https://www.tjcu.edu.cn/info/1093/13899.htm",1.52],greenroom:[109,"\u591A\u5A92\u4F53\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u7EFF\u6905\u4E0E\u53CC\u4EBA\u8BFE\u684C","https://www.tjcu.edu.cn/info/1093/25181.htm",1.6],forum:[109,"\u7B2C\u4E8C\u5B66\u672F\u62A5\u544A\u5385","\u51B7\u94FE\u5927\u697C \xB7 \u53C2\u8003 2026 \u5E74 12 \u6708\u5B9E\u62CD","https://www.tjcu.edu.cn/info/1093/34699.htm",1.46],ruide:[4,"\u745E\u5FB7\u53A6\u9910\u5385\u4E8C\u697C","\u6559\u5DE5\u9910\u5385 \xB7 \u5B66\u672F\u4EA4\u6D41\u5E03\u7F6E","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.38],smart:[109,"\u667A\u6167\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u8702\u5DE2\u706F\u4E0E\u79FB\u52A8\u8BFE\u684C","https://www.tjcu.edu.cn/info/1093/25181.htm",1.36],arena:[95,"\u4F53\u80B2\u9986\u4E3B\u9986","\u6728\u5730\u677F\u7403\u573A\u4E0E\u53CC\u5C42\u770B\u53F0","https://www.tjcu.edu.cn/info/1079/19341.htm",1.9],history:[109,"\u6821\u53F2\u9986","\u51B7\u94FE\u5927\u697C B \u533A \xB7 \u6821\u53F2\u5C55\u9648","https://www.tjcu.edu.cn/info/1080/24259.htm",1.54],canteen:[45,"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802","\u81EA\u9009\u7A97\u53E3\u4E0E\u5C31\u9910\u533A","https://www.tjcu.edu.cn/info/1093/24159.htm",1.5],auditorium:[80,"\u5C31\u4E1A\u5BA3\u8BB2\u5385","\u4E03\u6559\u4E8C\u5C42 \xB7 \u7EA2\u8272\u5EA7\u6905\u4E0E\u6728\u9970\u9762","https://www.tjcu.edu.cn/info/1093/25181.htm",1.58],dorm:[79,"\u5B66\u751F\u516C\u5BD3\u6837\u95F4","\u53C2\u8003\u591A\u5904\u5BBF\u820D\u7167\u7247 \xB7 \u975E\u6307\u5B9A\u623F\u95F4","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.57],lecture:[109,"\u9636\u68AF\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u9636\u68AF\u5F0F\u5EA7\u5E2D","https://www.tjcu.edu.cn/info/1093/25181.htm",1.52],badminton:[94,"\u7FBD\u6BDB\u7403\u9986","\u4F53\u80B2\u9986\u526F\u9986 \xB7 \u62F1\u9876\u4E0E\u5929\u7A97","https://www.tjcu.edu.cn/info/1079/19341.htm",1.5]},gs=[{name:"\u521D\u89C1\u5929\u5546",icon:"School",color:"#2566ca",ids:[105,18,112,91,109,96,95]},{name:"\u6E56\u7554\u6F2B\u6E38",icon:"Waves",color:"#0e8984",ids:[113,112,110,111,109,114]},{name:"\u5B66\u4E60\u4E0E\u751F\u6D3B",icon:"BookOpen",color:"#8250bd",ids:[91,92,80,79,45,115,95]}],rn='<button class="close" aria-label="\u5173\u95ED" data-close>'+Se("X",17)+"</button>";function Vl(){return`<header><h2>\u6E38\u89C8\u5929\u6D25\u5546\u4E1A\u5927\u5B66</h2>${rn}</header>
  <h3>\u5730\u56FE\u64CD\u4F5C</h3>
  <p>\u62D6\u52A8\u753B\u9762\u5E73\u79FB\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002\u6309\u4F4F\u53F3\u952E\u6216 Shift \u62D6\u52A8\u53EF\u65CB\u8F6C\u3001\u8C03\u6574\u4FEF\u4EF0\u3002\u89E6\u5C4F\u53EF\u7528\u53CC\u6307\u634F\u5408\u3001\u65CB\u8F6C\u6216\u4E0A\u4E0B\u6ED1\u52A8\u3002\u8F7B\u70B9\u5EFA\u7B51\u6216\u6807\u8BB0\u67E5\u770B\u5730\u70B9\u3002\u5728\u521D\u59CB\u753B\u9762\u70B9 2D \u53EF\u67E5\u770B\u6B63\u5317\u671D\u4E0A\u7684\u5168\u6821\u5E73\u9762\u3002\u641C\u7D22\u652F\u6301\u697C\u53F7\u3001\u7B80\u79F0\u548C\u5BA4\u5185\u623F\u95F4\u540D\u3002\u8F93\u5165\u201C#91\u201D\u6309\u6821\u65B9\u5BFC\u56FE\u7F16\u53F7\u67E5\u627E\u56FE\u4E66\u9986\u3002</p>
  <h3>\u5929\u5546\u4E00\u65E5</h3>
  <p>\u5728\u201C\u6821\u56ED\u6F2B\u6E38\u201D\u91CC\u9009\u62E9\u201C\u5929\u5546\u4E00\u65E5\u201D\uFF0C\u4ECE\u6E05\u6668\u7684\u4E3B\u6821\u95E8\u8D70\u5230\u591C\u5E55\u4E0B\u7684\u5357\u533A\u949F\u5854\u3002\u70B9\u5DE6\u4E0A\u89D2\u5207\u6362\u573A\u666F\uFF0C\u62D6\u52A8\u53EF\u4EE5\u6682\u505C\u73AF\u89C6\u3002\u70B9\u201C\u5728\u6B64\u63A2\u7D22\u201D\u53EF\u5728\u5F53\u524D\u573A\u666F\u7EE7\u7EED\u6E38\u89C8\u3002\u53F3\u4E0A\u89D2\u5173\u95ED\u6309\u94AE\u4F1A\u6062\u590D\u539F\u6765\u7684\u65F6\u95F4\u548C\u5730\u56FE\u3002</p>
  <h3>\u6B65\u884C\u8DEF\u7EBF</h3>
  <p>\u9009\u62E9\u5730\u70B9\u540E\u70B9\u201C\u8DEF\u7EBF\u201D\u3002\u70B9\u8D77\u70B9\u6216\u7EC8\u70B9\u53EF\u4EE5\u641C\u7D22\u53E6\u4E00\u5904\u5730\u70B9\uFF0C\u53CC\u5411\u7BAD\u5934\u53EF\u4EA4\u6362\u4E24\u7AEF\u3002\u53EF\u4FEF\u77B0\u5168\u7A0B\u6216\u6CBF\u8DEF\u6F2B\u6E38\u3002\u62D6\u52A8\u8FDB\u5EA6\u6761\u53EF\u8DF3\u5230\u9014\u4E2D\u4EFB\u610F\u4F4D\u7F6E\uFF0C\u62D6\u52A8\u753B\u9762\u6682\u505C\u73AF\u89C6\u3002\u91CC\u7A0B\u4E0E\u65F6\u95F4\u6839\u636E\u573A\u666F\u9053\u8DEF\u4F30\u7B97\u3002</p>
  <h3>\u5730\u9762\u4E0E\u5BA4\u5185</h3>
  <p>\u7535\u8111\u4E0A\u7528\u9F20\u6807\u70B9\u51FB\u201C\u5730\u9762\u89C6\u89D2\u201D\u201C\u81EA\u7531\u6B65\u884C\u201D\u6216\u5BA4\u5185\u201C\u6B65\u884C\u201D\uFF0C\u8FDB\u5165\u540E\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u8F6C\u5934\u3002WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0CShift \u52A0\u901F\u3002Esc \u91CA\u653E\u5149\u6807\uFF0C\u5355\u51FB\u753B\u9762\u6216\u6309 V \u91CD\u65B0\u8DDF\u968F\u3002\u76F4\u63A5\u6253\u5F00\u6B65\u884C\u94FE\u63A5\u65F6\uFF0C\u5148\u5728\u753B\u9762\u5185\u8DDF\u968F\uFF0C\u5355\u51FB\u6216\u7528 WASD \u53EF\u9501\u5B9A\u5149\u6807\u3002\u5165\u53E3\u9644\u8FD1\u53EF\u6309 E \u9009\u62E9\u5BA4\u5185\u7A7A\u95F4\u3002\u624B\u673A\u4E0A\u5DE6\u624B\u63A8\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0C\u53CC\u6307\u634F\u5408\u8C03\u6574\u89C6\u91CE\u3002</p>
  <p>\u6B65\u884C\u65F6\u70B9\u53F3\u4E0A\u89D2\u201C\u8BBE\u7F6E\u201D\u6216\u6309 O\uFF0C\u5730\u56FE\u4E0A\u4ECE\u201C\u663E\u793A\u8BBE\u7F6E\u201D\u8FDB\u5165\u201C\u6F2B\u6E38\u8BBE\u7F6E\u201D\u3002\u6807\u51C6\u9884\u8BBE\u4F7F\u7528\u539F\u6765\u7684\u8D70\u8DD1\u901F\u5EA6\uFF0C\u8212\u7F13\u9884\u8BBE\u964D\u4F4E\u901F\u5EA6\u548C\u7075\u654F\u5EA6\u3002\u5C55\u5F00\u5206\u7EC4\u53EF\u5355\u72EC\u8C03\u8282\u901F\u5EA6\u3001\u8F6C\u5411\u3001\u89C6\u91CE\u548C\u4E2D\u5FC3\u51C6\u661F\u3002\u8212\u9002\u6A21\u5F0F\u51CF\u8F7B\u81EA\u52A8\u8FD0\u955C\u548C\u4E0A\u4E0B\u8F6C\u52A8\uFF0C\u4FDD\u7559\u5F53\u524D\u6B65\u901F\u3002</p>
  <p>\u6309 [ \u6216 ] \u5FAE\u8C03\u9F20\u6807\u7075\u654F\u5EA6\uFF0C\u6309 R \u6216\u70B9\u201C\u6062\u590D\u5E73\u89C6\u201D\u91CD\u7F6E\u4FEF\u4EF0\u4E0E\u7F29\u653E\u3002\u5168\u5C4F\u53EF\u9009\u3002\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\u65F6\uFF0C\u53EA\u80FD\u5728\u753B\u9762\u5185\u8DDF\u968F\u3002\u611F\u5230\u4E0D\u9002\u65F6\u8BF7\u505C\u6B62\u6D4F\u89C8\uFF0C\u53EF\u9009 2D \u4FEF\u89C6\u56FE\u3002</p>
  <p>\u8F7B\u70B9\u6B65\u884C\u5C0F\u5730\u56FE\u53EF\u653E\u5927\u67E5\u770B\u9644\u8FD1\u5730\u540D\uFF0C\u6A59\u8272\u659C\u7EB9\u6807\u8BB0\u65BD\u5DE5\u8303\u56F4\u3002\u8FDB\u5165\u5BA4\u5185\u540E\u53EF\u5207\u6362\u89C2\u666F\u70B9\uFF0C\u70B9\u201C\u6B65\u884C\u201D\u63A2\u7D22\u5F53\u524D\u697C\u5C42\u7684\u5F00\u653E\u7A7A\u95F4\u3002\u5BA4\u5185\u201C\u590D\u4F4D\u201D\u4F1A\u56DE\u5230\u5F53\u524D\u89C2\u666F\u70B9\u3002\u91CA\u653E\u9F20\u6807\u540E\u6309 Esc \u8FD4\u56DE\u3002</p>
  <h3>\u65E5\u7167\u5EF6\u65F6</h3>
  <p>\u70B9\u53F3\u4E0A\u89D2\u65F6\u95F4\uFF0C\u9009\u62E9\u65E5\u671F\u3001\u5929\u6C14\u548C\u201C\u65E5\u7167\u5EF6\u65F6\u201D\u300236 \u79D2\u5185\u53EF\u89C2\u5BDF\u4ECE\u65E5\u51FA\u524D\u5230\u65E5\u843D\u540E\u7684\u53D8\u5316\u3002\u62D6\u52A8\u8FDB\u5EA6\u6761\u53EF\u6682\u505C\uFF0C\u70B9\u201C\u4FDD\u7559\u6B64\u523B\u201D\u7EE7\u7EED\u6E38\u89C8\uFF0C\u53F3\u4E0A\u89D2\u5173\u95ED\u6309\u94AE\u4F1A\u6062\u590D\u5148\u524D\u7684\u65F6\u95F4\u3002\u53EF\u5728\u590F\u81F3\u7684\u56FE\u4E66\u9986\u4E2D\u5EAD\u4E09\u5C42\u67E5\u770B\u5929\u7A97\u6295\u5F71\u3002</p>
  <h3>\u6821\u56ED\u7559\u5F71</h3>
  <p>\u70B9\u76F8\u673A\u56FE\u6807\u6216\u6309 P \u9690\u85CF\u6E38\u89C8\u754C\u9762\u3002\u8C03\u6574\u89D2\u5EA6\u540E\u53EF\u4FDD\u5B58 PNG \u7167\u7247\u3002\u70B9\u7559\u5F71\u680F\u91CC\u7684\u65F6\u95F4\u53EF\u6539\u53D8\u65E5\u7167\u548C\u4E91\u91CF\u3002\u518D\u6B21\u6309 P \u6216\u70B9\u201C\u8FD4\u56DE\u201D\u7EE7\u7EED\u6E38\u89C8\u3002</p>
  <h3>\u5173\u4E8E\u8FD9\u5F20\u5730\u56FE</h3>
  <p>\u6309\u5B66\u6821\u516C\u5F00\u5E73\u9762\u56FE\u3001\u65BD\u5DE5\u901A\u544A\u548C\u5B9E\u666F\u8D44\u6599\u5236\u4F5C\u7684\u975E\u5B98\u65B9\u4E09\u7EF4\u5BFC\u89C8\u3002\u53C2\u8003\u622A\u81F3 2026 \u5E74 12 \u6708\u7684\u516C\u5F00\u8D44\u6599\uFF0C\u8865\u5165\u5357\u6E56\u5357\u4FA7\u51B7\u94FE\u5927\u697C\u7B49\u53D8\u5316\u3002\u697C\u9AD8\u3001\u90E8\u5206\u5916\u7ACB\u9762\u3001\u5BA4\u5185\u5C3A\u5EA6\u3001\u690D\u88AB\u4E0E\u65BD\u5DE5\u8FDB\u5EA6\u4F9D\u636E\u5F71\u50CF\u4F30\u7B97\u3002\u5468\u8FB9\u57CE\u5E02\u4E3A\u73AF\u5883\u793A\u610F\u3002</p>
  <p>\u5728\u53F3\u4E0A\u89D2\u70B9\u65F6\u95F4\uFF0C\u53EF\u6309\u65E5\u671F\u548C\u5317\u4EAC\u65F6\u95F4\u6A21\u62DF\u5929\u6D25\u7684\u592A\u9633\u65B9\u4F4D\u3001\u5EFA\u7B51\u6295\u5F71\u548C\u6811\u6728\u5B63\u76F8\u3002\u521D\u59CB\u753B\u9762\u53D6\u79CB\u5206\u524D\u540E\u7684\u6674\u5929\u4E0A\u5348\u3002\u6709\u81EA\u7136\u91C7\u5149\u7684\u5BA4\u5185\u4F1A\u968F\u65E5\u7167\u53D8\u5316\u3002\u706F\u5177\u4EAE\u5EA6\u56FA\u5B9A\uFF0C\u7A97\u666F\u6309\u540C\u4E00\u6A21\u578B\u7684\u767D\u5929\u3001\u65E5\u843D\u548C\u591C\u95F4\u753B\u9762\u6DF7\u5408\uFF0C\u697C\u5C42\u3001\u623F\u95F4\u671D\u5411\u548C\u89C6\u91CE\u4E3A\u63A8\u4F30\u3002\u573A\u666F\u4E0D\u5C55\u793A\u5B9E\u65F6\u5929\u6C14\u548C\u5B9E\u65F6\u901A\u884C\u72B6\u6001\uFF0C\u73B0\u573A\u8BF7\u4EE5\u5B66\u6821\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002</p>
  <hr><footer>
  <a href="https://www.tjcu.edu.cn/index/xywh/xydt.htm">\u6821\u65B9\u5E73\u9762\u56FE \u2197</a>
  <a href="https://www.tjcu.edu.cn/info/1080/31399.htm">\u65BD\u5DE5\u901A\u884C\u56FE \u2197</a>
  <a href="https://www.tjcu.edu.cn/xxgk/xyfj.htm">\u6821\u56ED\u98CE\u666F \u2197</a>
  <a href="https://xgb.tjcu.edu.cn/info/1094/2820.htm">\u6821\u56ED\u6539\u9020 \u2197</a>
  <a href="https://www.openstreetmap.org/copyright">\xA9 OpenStreetMap contributors</a>
  <a href="./campus-data.zip" download="TJCU-map-data.zip">\u5730\u56FE\u6570\u636E \xB7 ODbL</a>
  <a href="./credits.txt" download="TJCU-credits.txt">\u7F72\u540D\u53CA\u5F00\u6E90\u8BB8\u53EF</a>
  </footer>`}var Gl='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6l2.1 3.5H20A2 2 0 0 1 22 8.5V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h2.9z"/><circle cx="12" cy="13" r="4"/></svg>',wp='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.15"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.45 1.45M17.65 17.65l1.45 1.45M4.9 19.1l1.45-1.45M17.65 6.35l1.45-1.45"/></svg>',Ep='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5l-7 7 7 7M4 12h16"/></svg>';function vs(e){let t=Math.round(e*60);return[Math.floor(t/60)%24,t%60].map(i=>String(i).padStart(2,"0")).join(":")}function Tp(e,t){let i=document.createElement("canvas"),r=i.width=e.width,a=i.height=e.height,n=i.getContext("2d",{alpha:!1});n.drawImage(e,0,0);let s=Math.max(11,Math.min(22,Math.round(Math.min(r,a)*.012)));n.textBaseline="alphabetic",n.textAlign="right",n.font=s+"px system-ui, sans-serif";let o="\u4E09\u7EF4\u793A\u610F   \xB7   \xA9 OpenStreetMap contributors   \xB7   openstreetmap.org/copyright",l=s*.62;n.fillStyle="rgba(14,27,42,.58)";let h=Math.min(r,n.measureText(o).width+l*2);n.fillRect(r-h,a-s-l*1.5,h,s+l*1.5),n.fillStyle="#fff",n.fillText(o,r-l,a-l,r-l*2);let c=mt[t.roomId]?.[1]||t.selected?.name||t.nav.mode==="walk"&&t.walkStart?.name||"\u6821\u56ED",p="-"+t.date+"-"+vs(t.hour).replace(":","");return new Promise((u,m)=>{i.toBlob(g=>{if(!g){m(new Error("PNG encoding"));return}let v=URL.createObjectURL(g),d=document.createElement("a");d.download="\u5929\u6D25\u5546\u4E1A\u5927\u5B66-"+c+p+".png",d.href=v,document.body.append(d),d.click(),d.remove(),setTimeout(()=>URL.revokeObjectURL(v),6e4),u([r,a])},"image/png")})}function Wl({canvas:e,nav:t,session:i,world:r,renderer:a,engine:n,invalidate:s}){let o=i,l=document.createElement("button");l.innerHTML=Gl,l.type="button",l.id="cameraButton",l.title="\u6821\u56ED\u7559\u5F71\uFF08P\uFF09",l.setAttribute("aria-label","\u6821\u56ED\u7559\u5F71"),l.setAttribute("aria-expanded","false");let h=document.createElement("section");h.id="photoMode",h.hidden=!0,h.setAttribute("aria-label","\u6821\u56ED\u7559\u5F71"),h.innerHTML=`
 <p class="photoNote" role="status"></p>
 <div class="photoSky" hidden>
   <label><span>\u5317\u4EAC\u65F6\u95F4</span><output></output></label>
   <input type="range" aria-label="\u7559\u5F71\u65F6\u95F4" min="0" max="1439" step="1">
   <div class="weatherChoice">
     <button type="button" data-cover="0">\u6674\u5929</button>
     <button type="button" data-cover="0.48">\u8584\u4E91</button>
     <button type="button" data-cover="1">\u9634\u5929</button>
   </div>
 </div>
 <div class="photoRow">
   <button type="button" class="exitPhoto" title="\u8FD4\u56DE\u6E38\u89C8\uFF08Esc\uFF09">${Ep} \u8FD4\u56DE</button>
   <button type="button" class="photoSun" aria-expanded="false">${wp}<span></span></button>
   <button type="button" class="takePhoto">${Gl} \u4FDD\u5B58\u7167\u7247</button>
 </div>`;let c=$=>h.querySelector($),p=c(".exitPhoto"),u=c(".takePhoto"),m=c(".photoNote"),g=c(".photoSun"),v=c(".photoSky"),d=c("input"),f=c("output"),w=new Set,_,b,R=0;h.className="inFrame",document.body.append(h);let A=!1;function E($){clearTimeout(_),m.textContent=$,_=setTimeout(()=>{m.textContent=""},2850)}function D(){A&&(clearTimeout(b),h.classList.remove("softHide"),b=setTimeout(()=>{v.hidden&&!h.matches(":hover")&&h.classList.add("softHide")},3900))}function M(){let $=vs(o.hour);g.querySelector("span").textContent=f.textContent=$,d.value=String(Math.round(o.hour*60)),d.setAttribute("aria-valuetext",$);for(let Re of h.querySelectorAll("[data-cover]"))Re.setAttribute("aria-pressed",String(+Re.dataset.cover===o.cover))}function y(){if(!(A||!window.ready||o.study?.active||o.summer?.active||o.guide?.active||document.querySelector("dialog[open]"))){t.suspendInput(),o.cancelPending(),o.hidePanels(!1),o.activeTrip&&o.pauseTrip(),A=!0,o.capturing=!0;for(let $=e;$&&$!==document.body;$=$.parentElement)for(let Re of $.parentElement.children)Re===$||Re===h||["SCRIPT","LINK","STYLE"].includes(Re.tagName)||(Re.classList.add("hideForPhoto"),w.add(Re));l.setAttribute("aria-expanded","true"),h.hidden=!1,v.hidden=!0,g.hidden=!H(),g.setAttribute("aria-expanded","false"),M(),E(H()?"\u62D6\u52A8\u8C03\u6574\u753B\u9762\uFF0C\u70B9\u65F6\u95F4\u53EF\u8C03\u6574\u5149\u5F71":"\u62D6\u52A8\u73AF\u89C6\uFF0C\u9009\u597D\u89D2\u5EA6\u540E\u4FDD\u5B58\u7167\u7247"),D(),s()}}function P(){R&&(cancelAnimationFrame(R),R=0,o.setTime(+d.value/60),M())}function O(){if(A){P(),A=!1,o.capturing=!1,clearTimeout(_),clearTimeout(b),l.setAttribute("aria-expanded","false");for(let $ of w)$.classList.remove("hideForPhoto");w.clear(),h.hidden=!0,h.classList.remove("softHide"),s()}}async function B(){if(!A||u.disabled)return;D(),P(),u.disabled=!0;let $=e.width,Re=e.height,Ne;try{let C=Math.max(1,e.clientWidth),at=Math.max(1,e.clientHeight),Be=n?2080:Math.min(3072,a.capabilities.maxTextureSize),Ze=n?245e4:493e4,Ce=Math.min(Be/Math.max(C,at),Math.sqrt(Ze/(C*at)));a.setSize(Math.round(C*Ce),Math.round(at*Ce),!1),o.room?o.renderRoom(o,t.camera,!0):r.render(t.camera,t.target,o.effects.reflect&&!t.top,o.effects?.motion?performance.now()*.001:0,!1),Ne=Tp(e,o)}catch(C){E("\u753B\u9762\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u964D\u4F4E\u753B\u8D28\u540E\u518D\u8BD5"),console.warn("Photo export",C)}finally{a.setSize($,Re,!1),s()}if(Ne)try{let[C,at]=await Ne;A&&E("\u7167\u7247\u5DF2\u751F\u6210  \xB7  "+C+" \xD7 "+at)}catch{E("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u56FE\u7247")}u.disabled=!1}l.onclick=$=>{$.stopPropagation(),y()},u.onclick=B,p.onclick=O,g.onclick=()=>{v.hidden=!v.hidden,g.setAttribute("aria-expanded",String(!v.hidden)),D()},d.oninput=()=>{let $=+d.value/60;f.textContent=vs($),R&&cancelAnimationFrame(R),R=requestAnimationFrame(()=>{R=0,o.setTime($),M(),D()})};for(let $ of h.querySelectorAll("[data-cover]"))$.onclick=()=>{P(),o.cover=+$.dataset.cover,o.setTime(o.hour),M(),D()};document.addEventListener("keydown",$=>{if(!($.ctrlKey||$.metaKey||$.altKey||$.isComposing||$.repeat||document.querySelector("dialog[open]"))){if(A&&$.key==="/"){$.stopImmediatePropagation(),$.preventDefault();return}if($.key==="Escape"&&A){$.stopImmediatePropagation(),$.preventDefault(),v.hidden?O():(v.hidden=!0,g.setAttribute("aria-expanded","false"),D());return}["INPUT","TEXTAREA","SELECT"].includes($.target?.tagName)||$.target?.isContentEditable||$.code==="KeyP"&&($.stopImmediatePropagation(),$.preventDefault(),A?O():y())}},!0);for(let $ of["pointermove","pointerdown","wheel"])document.addEventListener($,D,{passive:!0});let F=$=>document.getElementById($),Z=F("roomHud"),U=F("fieldTools"),j=F("tools"),q=F("walkingCompass"),Q=F("nearRoom"),ue=F("interiorTitle"),Ae=F("settings"),se=F("time"),Ie=F("toolbar"),H=()=>!o.room||!!o.room.model.solarFrame,ie=()=>{if(t.mode==="map"||o.guide.active){U.style.top="",Ae.style.top="",Ae.style.maxHeight="";return}let $=ue.getBoundingClientRect(),Re=q.getBoundingClientRect(),Ne=Math.max(9,$.top),C=U.getBoundingClientRect().left;if($.right+10>C&&(Ne=Math.max(Ne,$.bottom+9)),!o.room&&Re.right>C&&(Ne=Math.max(Ne,Re.bottom+9)),!Q.hidden){let Ze=Q.getBoundingClientRect();Ze.right+9>C&&(Ne=Math.max(Ne,Ze.bottom+9))}U.style.top=Math.ceil(Ne)+"px";let at=Ne+U.offsetHeight+10,Be=innerHeight-at>370?at:12;Ae.style.top=Be+"px",Ae.style.maxHeight="calc(100dvh - "+Math.ceil(Be+14)+"px)"},_e=new ResizeObserver(ie);_e.observe(q),_e.observe(ue),_e.observe(U),_e.observe(Q),addEventListener("resize",ie);let le="none";function ye(){let $=!!o.guide?.active;l.hidden=$;let Re=$?"map":t.mode,Ne=Re+(o.roomId||"");le!==Ne&&(le=Ne,Re==="map"?(l.className="",j.insertBefore(l,F("full")),se.hidden=!1,Ie.prepend(se),Ie.after(Ae)):(l.className="glass",se.hidden=!H(),U.append(se,l),Z.append(Ae),o.hidePanels(!1)),ie())}return ye(),{toggle:l,open:y,close:O,refresh:ye,get active(){return A}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ap=0,Xl=1,Rp=2,qh=1,Cp=2,Ui=3,$i=0,Ft=1,Rt=2,Mi=0,Yr=1,kn=2,ql=3,jl=4,Pp=5,mr=100,Lp=101,Ip=102,Dp=103,Up=104,Np=200,kp=201,zp=202,Op=203,Ks=204,Js=205,Fp=206,Bp=207,Hp=208,Vp=209,Gp=210,Wp=211,Xp=212,qp=213,jp=214,Zs=0,$s=1,Qs=2,Zr=3,eo=4,to=5,io=6,ro=7,jh=0,Yp=1,Kp=2,Zi=0,Jp=1,Zp=2,$p=3,Qp=4,ef=5,tf=6,rf=7,Yh=300,$r=301,Qr=302,ao=303,no=304,Bn=306,_r=1e3,vr=1001,so=1002,Pt=1003,af=1004,an=1005,bt=1006,_s=1007,Ot=1008,Bi=1009,Kh=1010,Jh=1011,ya=1012,Bo=1013,vi=1014,ki=1015,Ta=1016,Ho=1017,Vo=1018,Ma=1020,Zh=35902,$h=1021,Qh=1022,gi=1023,Sa=1026,ba=1027,Aa=1028,Go=1029,ec=1030,Wo=1031,Xo=1033,Rn=33776,Cn=33777,Pn=33778,Ln=33779,oo=35840,lo=35841,ho=35842,co=35843,uo=36196,po=37492,fo=37496,mo=37808,go=37809,vo=37810,_o=37811,xo=37812,yo=37813,Mo=37814,So=37815,bo=37816,wo=37817,Eo=37818,To=37819,Ao=37820,Ro=37821,In=36492,Co=36494,Po=36495,tc=36283,Lo=36284,Io=36285,Do=36286,zn=2300,Uo=2301,xs=2302,Yl=2400,Kl=2401,Jl=2402,qo=3200,nf=3201,sf=0,of=1,Ji="",oi="srgb",ea="srgb-linear",On="linear",lt="srgb",Pr=7680,Zl=519,lf=512,hf=513,cf=514,ic=515,uf=516,df=517,pf=518,ff=519,No=35044,rc=35048,$l="300 es",yi=2e3,Fn=2001,ia=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ql=1234567,_a=Math.PI/180,wa=180/Math.PI;function Oi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(kt[e&255]+kt[e>>8&255]+kt[e>>16&255]+kt[e>>24&255]+"-"+kt[t&255]+kt[t>>8&255]+"-"+kt[t>>16&15|64]+kt[t>>24&255]+"-"+kt[i&63|128]+kt[i>>8&255]+"-"+kt[i>>16&255]+kt[i>>24&255]+kt[r&255]+kt[r>>8&255]+kt[r>>16&255]+kt[r>>24&255]).toLowerCase()}function Je(e,t,i){return Math.max(t,Math.min(i,e))}function jo(e,t){return(e%t+t)%t}function mf(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function gf(e,t,i){return e!==t?(i-e)/(t-e):0}function xa(e,t,i){return(1-i)*e+i*t}function vf(e,t,i,r){return xa(e,t,1-Math.exp(-i*r))}function _f(e,t=1){return t-Math.abs(jo(e,t*2)-t)}function xf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function yf(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function Mf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Sf(e,t){return e+Math.random()*(t-e)}function bf(e){return e*(.5-Math.random())}function wf(e){e!==void 0&&(Ql=e);let t=Ql+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ef(e){return e*_a}function Tf(e){return e*wa}function Af(e){return(e&e-1)===0&&e!==0}function Rf(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function Cf(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Pf(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),p=n((t-r)/2),u=s((t-r)/2),m=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*p,l*u,o*h);break;case"YZY":e.set(l*u,o*c,l*p,o*h);break;case"ZXZ":e.set(l*p,l*u,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function mi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var Si={DEG2RAD:_a,RAD2DEG:wa,generateUUID:Oi,clamp:Je,euclideanModulo:jo,mapLinear:mf,inverseLerp:gf,lerp:xa,damp:vf,pingpong:_f,smoothstep:xf,smootherstep:yf,randInt:Mf,randFloat:Sf,randFloatSpread:bf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Rf,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Pf,normalize:st,denormalize:mi},nt=class ac{constructor(t=0,i=0){ac.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Je(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ra=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],p=a[n+0],u=a[n+1],m=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=p,e[t+1]=u,e[t+2]=m,e[t+3]=g;return}if(c!==g||o!==p||l!==u||h!==m){let v=1-s,d=o*p+l*u+h*m+c*g,f=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let b=Math.sqrt(w),R=Math.atan2(b,d*f);v=Math.sin(v*R)/b,s=Math.sin(s*R)/b}let _=s*f;if(o=o*v+p*_,l=l*v+u*_,h=h*v+m*_,c=c*v+g*_,v===1-s){let b=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=b,l*=b,h*=b,c*=b}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],p=a[n+1],u=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*u-l*p,e[t+1]=o*m+h*p+l*c-s*u,e[t+2]=l*m+h*u+s*p-o*c,e[t+3]=h*m-s*c-o*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),p=o(i/2),u=o(r/2),m=o(a/2);switch(n){case"XYZ":this._x=p*h*c+l*u*m,this._y=l*u*c-p*h*m,this._z=l*h*m+p*u*c,this._w=l*h*c-p*u*m;break;case"YXZ":this._x=p*h*c+l*u*m,this._y=l*u*c-p*h*m,this._z=l*h*m-p*u*c,this._w=l*h*c+p*u*m;break;case"ZXY":this._x=p*h*c-l*u*m,this._y=l*u*c+p*h*m,this._z=l*h*m+p*u*c,this._w=l*h*c-p*u*m;break;case"ZYX":this._x=p*h*c-l*u*m,this._y=l*u*c+p*h*m,this._z=l*h*m-p*u*c,this._w=l*h*c+p*u*m;break;case"YZX":this._x=p*h*c+l*u*m,this._y=l*u*c+p*h*m,this._z=l*h*m-p*u*c,this._w=l*h*c-p*u*m;break;case"XZY":this._x=p*h*c-l*u*m,this._y=l*u*c-p*h*m,this._z=l*h*m+p*u*c,this._w=l*h*c+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],p=i+s+c;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-t;return this._w=u*n+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=n*c+this._w*p,this._x=i*c+this._x*p,this._y=r*c+this._y*p,this._z=a*c+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class nc{constructor(t=0,i=0,r=0){nc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(eh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),p=2*(n*r-s*i);return this.x=i+l*h+s*p-o*c,this.y=r+l*c+o*h-n*p,this.z=a+l*p+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this.z=Je(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this.z=Je(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return ys.copy(this).projectOnVector(t),this.sub(ys)}reflect(t){return this.sub(ys.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Je(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ys=new I,eh=new ra,je=class sc{constructor(t,i,r,a,n,s,o,l,h){sc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],p=r[7],u=r[2],m=r[5],g=r[8],v=a[0],d=a[3],f=a[6],w=a[1],_=a[4],b=a[7],R=a[2],A=a[5],E=a[8];return n[0]=s*v+o*w+l*R,n[3]=s*d+o*_+l*A,n[6]=s*f+o*b+l*E,n[1]=h*v+c*w+p*R,n[4]=h*d+c*_+p*A,n[7]=h*f+c*b+p*E,n[2]=u*v+m*w+g*R,n[5]=u*d+m*_+g*A,n[8]=u*f+m*b+g*E,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=c*s-o*h,u=o*l-c*n,m=h*n-s*l,g=i*p+r*u+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=p*v,t[1]=(a*h-c*r)*v,t[2]=(o*r-a*s)*v,t[3]=u*v,t[4]=(c*i-a*l)*v,t[5]=(a*n-o*i)*v,t[6]=m*v,t[7]=(r*l-h*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Ms.makeScale(t,i)),this}rotate(t){return this.premultiply(Ms.makeRotation(-t)),this}translate(t,i){return this.premultiply(Ms.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ms=new je;function oc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ea(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Lf(){let e=Ea("canvas");return e.style.display="block",e}var th={};function Kr(e){e in th||(th[e]=!0,console.warn(e))}function If(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var ih=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let e={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===lt&&(a.r=Fi(a.r),a.g=Fi(a.g),a.b=Fi(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===lt&&(a.r=Jr(a.r),a.g=Jr(a.g),a.b=Jr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ji?On:this.spaces[a].transfer},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return Kr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return Kr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ea]:{primaries:t,whitePoint:r,transfer:On,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:t,whitePoint:r,transfer:lt,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),e}var et=Df();function Fi(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Jr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Lr,Uf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Lr===void 0&&(Lr=Ea("canvas")),Lr.width=e.width,Lr.height=e.height;let r=Lr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Lr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Fi(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Nf=0,Yo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ss(r[n].image)):a.push(Ss(r[n]))}else a=Ss(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ss(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Uf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kf=0,bs=new I,li=class Dn extends ia{constructor(t=Dn.DEFAULT_IMAGE,i=Dn.DEFAULT_MAPPING,r=vr,a=vr,n=bt,s=Ot,o=gi,l=Bi,h=Dn.DEFAULT_ANISOTROPY,c=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Oi(),this.name="",this.source=new Yo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bs).x}get height(){return this.source.getSize(bs).y}get depth(){return this.source.getSize(bs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _r:t.x=t.x-Math.floor(t.x);break;case vr:t.x=t.x<0?0:1;break;case so:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _r:t.y=t.y-Math.floor(t.y);break;case vr:t.y=t.y<0?0:1;break;case so:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=Yh;li.DEFAULT_ANISOTROPY=1;var ht=class lc{constructor(t=0,i=0,r=0,a=1){lc.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],p=s[5],u=s[9],m=s[2],g=s[6],v=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(u-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(o+p+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,w=(p+1)/2,_=(v+1)/2,b=(l+c)/4,R=(h+m)/4,A=(u+g)/4;return f>w&&f>_?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=b/r,n=R/r):w>_?w<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),r=b/a,n=A/a):_<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(_),r=R/n,a=A/n),this.set(r,a,n,i),this}let d=Math.sqrt((g-u)*(g-u)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(d)<.001&&(d=1),this.x=(g-u)/d,this.y=(h-m)/d,this.z=(c-l)/d,this.w=Math.acos((o+p+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Je(this.x,t.x,i.x),this.y=Je(this.y,t.y,i.y),this.z=Je(this.z,t.z,i.z),this.w=Je(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Je(this.x,t,i),this.y=Je(this.y,t,i),this.z=Je(this.z,t,i),this.w=Je(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Je(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends ia{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new li(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Yo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends zf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},hc=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hn=class extends li{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,di):di.fromBufferAttribute(a,n),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),nn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),nn.copy(i.boundingBox)),nn.applyMatrix4(e.matrixWorld),this.union(nn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(da),sn.subVectors(this.max,da),Ir.subVectors(e.a,da),Dr.subVectors(e.b,da),Ur.subVectors(e.c,da),Wi.subVectors(Dr,Ir),Xi.subVectors(Ur,Dr),lr.subVectors(Ir,Ur);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-lr.z,lr.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,lr.z,0,-lr.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-lr.y,lr.x,0];return!ws(t,Ir,Dr,Ur,sn)||(t=[1,0,0,0,1,0,0,0,1],!ws(t,Ir,Dr,Ur,sn))?!1:(on.crossVectors(Wi,Xi),t=[on.x,on.y,on.z],ws(t,Ir,Dr,Ur,sn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new I,new I,new I,new I,new I,new I,new I,new I],di=new I,nn=new yr,Ir=new I,Dr=new I,Ur=new I,Wi=new I,Xi=new I,lr=new I,da=new I,sn=new I,on=new I,hr=new I;function ws(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){hr.fromArray(e,n);let o=a.x*Math.abs(hr.x)+a.y*Math.abs(hr.y)+a.z*Math.abs(hr.z),l=t.dot(hr),h=i.dot(hr),c=r.dot(hr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Of=new yr,pa=new I,Es=new I,aa=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Of.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pa.subVectors(e,this.center);let t=pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Es.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pa.copy(e.center).add(Es)),this.expandByPoint(pa.copy(e.center).sub(Es))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pi=new I,Ts=new I,ln=new I,qi=new I,As=new I,hn=new I,Rs=new I,Ko=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ts.copy(e).add(t).multiplyScalar(.5),ln.copy(t).sub(e).normalize(),qi.copy(this.origin).sub(Ts);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ln),s=qi.dot(this.direction),o=-qi.dot(ln),l=qi.lengthSq(),h=Math.abs(1-n*n),c,p,u,m;if(h>0)if(c=n*o-s,p=n*s-o,m=a*h,c>=0)if(p>=-m)if(p<=m){let g=1/h;c*=g,p*=g,u=c*(c+n*p+2*s)+p*(n*c+p+2*o)+l}else p=a,c=Math.max(0,-(n*p+s)),u=-c*c+p*(p+2*o)+l;else p=-a,c=Math.max(0,-(n*p+s)),u=-c*c+p*(p+2*o)+l;else p<=-m?(c=Math.max(0,-(-n*a+s)),p=c>0?-a:Math.min(Math.max(-a,-o),a),u=-c*c+p*(p+2*o)+l):p<=m?(c=0,p=Math.min(Math.max(-a,-o),a),u=p*(p+2*o)+l):(c=Math.max(0,-(n*a+s)),p=c>0?a:Math.min(Math.max(-a,-o),a),u=-c*c+p*(p+2*o)+l);else p=n>0?-a:a,c=Math.max(0,-(n*p+s)),u=-c*c+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ts).addScaledVector(ln,p),u}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(a=(e.min.y-p.y)*h,n=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,n=(e.min.y-p.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-p.z)*c,o=(e.max.z-p.z)*c):(s=(e.max.z-p.z)*c,o=(e.min.z-p.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,r,a){As.subVectors(t,e),hn.subVectors(i,e),Rs.crossVectors(As,hn);let n=this.direction.dot(Rs),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;qi.subVectors(this.origin,e);let o=s*this.direction.dot(hn.crossVectors(qi,hn));if(o<0)return null;let l=s*this.direction.dot(As.cross(qi));if(l<0||o+l>n)return null;let h=-s*qi.dot(Rs);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class ko{constructor(t,i,r,a,n,s,o,l,h,c,p,u,m,g,v,d){ko.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,p,u,m,g,v,d)}set(t,i,r,a,n,s,o,l,h,c,p,u,m,g,v,d){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=h,f[6]=c,f[10]=p,f[14]=u,f[3]=m,f[7]=g,f[11]=v,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ko().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Nr.setFromMatrixColumn(t,0).length(),n=1/Nr.setFromMatrixColumn(t,1).length(),s=1/Nr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let u=s*c,m=s*p,g=o*c,v=o*p;i[0]=l*c,i[4]=-l*p,i[8]=h,i[1]=m+g*h,i[5]=u-v*h,i[9]=-o*l,i[2]=v-u*h,i[6]=g+m*h,i[10]=s*l}else if(t.order==="YXZ"){let u=l*c,m=l*p,g=h*c,v=h*p;i[0]=u+v*o,i[4]=g*o-m,i[8]=s*h,i[1]=s*p,i[5]=s*c,i[9]=-o,i[2]=m*o-g,i[6]=v+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*c,m=l*p,g=h*c,v=h*p;i[0]=u-v*o,i[4]=-s*p,i[8]=g+m*o,i[1]=m+g*o,i[5]=s*c,i[9]=v-u*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*c,m=s*p,g=o*c,v=o*p;i[0]=l*c,i[4]=g*h-m,i[8]=u*h+v,i[1]=l*p,i[5]=v*h+u,i[9]=m*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,m=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=v-u*p,i[8]=g*p+m,i[1]=p,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*p+g,i[10]=u-v*p}else if(t.order==="XZY"){let u=s*l,m=s*h,g=o*l,v=o*h;i[0]=l*c,i[4]=-p,i[8]=h*c,i[1]=u*p+v,i[5]=s*c,i[9]=m*p-g,i[2]=g*p-m,i[6]=o*c,i[10]=v*p+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,Bf)}lookAt(t,i,r){let a=this.elements;return $t.subVectors(t,i),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ji.crossVectors(r,$t),ji.lengthSq()===0&&(Math.abs(r.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ji.crossVectors(r,$t)),ji.normalize(),cn.crossVectors($t,ji),a[0]=ji.x,a[4]=cn.x,a[8]=$t.x,a[1]=ji.y,a[5]=cn.y,a[9]=$t.y,a[2]=ji.z,a[6]=cn.z,a[10]=$t.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],p=r[5],u=r[9],m=r[13],g=r[2],v=r[6],d=r[10],f=r[14],w=r[3],_=r[7],b=r[11],R=r[15],A=a[0],E=a[4],D=a[8],M=a[12],y=a[1],P=a[5],O=a[9],B=a[13],F=a[2],Z=a[6],U=a[10],j=a[14],q=a[3],Q=a[7],ue=a[11],Ae=a[15];return n[0]=s*A+o*y+l*F+h*q,n[4]=s*E+o*P+l*Z+h*Q,n[8]=s*D+o*O+l*U+h*ue,n[12]=s*M+o*B+l*j+h*Ae,n[1]=c*A+p*y+u*F+m*q,n[5]=c*E+p*P+u*Z+m*Q,n[9]=c*D+p*O+u*U+m*ue,n[13]=c*M+p*B+u*j+m*Ae,n[2]=g*A+v*y+d*F+f*q,n[6]=g*E+v*P+d*Z+f*Q,n[10]=g*D+v*O+d*U+f*ue,n[14]=g*M+v*B+d*j+f*Ae,n[3]=w*A+_*y+b*F+R*q,n[7]=w*E+_*P+b*Z+R*Q,n[11]=w*D+_*O+b*U+R*ue,n[15]=w*M+_*B+b*j+R*Ae,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],p=t[6],u=t[10],m=t[14],g=t[3],v=t[7],d=t[11],f=t[15];return g*(+n*l*p-a*h*p-n*o*u+r*h*u+a*o*m-r*l*m)+v*(+i*l*m-i*h*u+n*s*u-a*s*m+a*h*c-n*l*c)+d*(+i*h*p-i*o*m-n*s*p+r*s*m+n*o*c-r*h*c)+f*(-a*o*c-i*l*p+i*o*u+a*s*p-r*s*u+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],p=t[9],u=t[10],m=t[11],g=t[12],v=t[13],d=t[14],f=t[15],w=p*d*h-v*u*h+v*l*m-o*d*m-p*l*f+o*u*f,_=g*u*h-c*d*h-g*l*m+s*d*m+c*l*f-s*u*f,b=c*v*h-g*p*h+g*o*m-s*v*m-c*o*f+s*p*f,R=g*p*l-c*v*l-g*o*u+s*v*u+c*o*d-s*p*d,A=i*w+r*_+a*b+n*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=w*E,t[1]=(v*u*n-p*d*n-v*a*m+r*d*m+p*a*f-r*u*f)*E,t[2]=(o*d*n-v*l*n+v*a*h-r*d*h-o*a*f+r*l*f)*E,t[3]=(p*l*n-o*u*n-p*a*h+r*u*h+o*a*m-r*l*m)*E,t[4]=_*E,t[5]=(c*d*n-g*u*n+g*a*m-i*d*m-c*a*f+i*u*f)*E,t[6]=(g*l*n-s*d*n-g*a*h+i*d*h+s*a*f-i*l*f)*E,t[7]=(s*u*n-c*l*n+c*a*h-i*u*h-s*a*m+i*l*m)*E,t[8]=b*E,t[9]=(g*p*n-c*v*n-g*r*m+i*v*m+c*r*f-i*p*f)*E,t[10]=(s*v*n-g*o*n+g*r*h-i*v*h-s*r*f+i*o*f)*E,t[11]=(c*o*n-s*p*n-c*r*h+i*p*h+s*r*m-i*o*m)*E,t[12]=R*E,t[13]=(c*v*a-g*p*a+g*r*u-i*v*u-c*r*d+i*p*d)*E,t[14]=(g*o*a-s*v*a-g*r*l+i*v*l+s*r*d-i*o*d)*E,t[15]=(s*p*a-c*o*a+c*r*l-i*p*l-s*r*u+i*o*u)*E,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,p=o+o,u=n*h,m=n*c,g=n*p,v=s*c,d=s*p,f=o*p,w=l*h,_=l*c,b=l*p,R=r.x,A=r.y,E=r.z;return a[0]=(1-(v+f))*R,a[1]=(m+b)*R,a[2]=(g-_)*R,a[3]=0,a[4]=(m-b)*A,a[5]=(1-(u+f))*A,a[6]=(d+w)*A,a[7]=0,a[8]=(g+_)*E,a[9]=(d-w)*E,a[10]=(1-(u+v))*E,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Nr.set(a[0],a[1],a[2]).length(),s=Nr.set(a[4],a[5],a[6]).length(),o=Nr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],pi.copy(this);let l=1/n,h=1/s,c=1/o;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=c,pi.elements[9]*=c,pi.elements[10]*=c,i.setFromRotationMatrix(pi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=yi,l=!1){let h=this.elements,c=2*n/(i-t),p=2*n/(r-a),u=(i+t)/(i-t),m=(r+a)/(r-a),g,v;if(l)g=n/(s-n),v=s*n/(s-n);else if(o===yi)g=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===Fn)g=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=yi,l=!1){let h=this.elements,c=2/(i-t),p=2/(r-a),u=-(i+t)/(i-t),m=-(r+a)/(r-a),g,v;if(l)g=1/(s-n),v=s/(s-n);else if(o===yi)g=-2/(s-n),v=-(s+n)/(s-n);else if(o===Fn)g=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Nr=new I,pi=new ot,Ff=new I(0,0,0),Bf=new I(1,1,1),ji=new I,cn=new I,$t=new I,ah=new ot,nh=new ra,xr=class cc{constructor(t=0,i=0,r=0,a=cc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],p=a[2],u=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return nh.setFromEuler(this),this.setFromQuaternion(nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xr.DEFAULT_ORDER="XYZ";var Jo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Hf=0,sh=new I,kr=new ra,Li=new ot,un=new I,fa=new I,Vf=new I,Gf=new ra,oh=new I(1,0,0),lh=new I(0,1,0),hh=new I(0,0,1),ch={type:"added"},Wf={type:"removed"},zr={type:"childadded",child:null},Cs={type:"childremoved",child:null},bi=class Un extends ia{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Un.DEFAULT_UP.clone();let t=new I,i=new xr,r=new ra,a=new I(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ot},normalMatrix:{value:new je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Un.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return kr.setFromAxisAngle(t,i),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,i){return kr.setFromAxisAngle(t,i),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,i){return sh.copy(t).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?un.copy(t):un.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(fa,un,this.up):Li.lookAt(un,fa,this.up),this.quaternion.setFromRotationMatrix(Li),a&&(Li.extractRotation(a.matrixWorld),kr.setFromRotationMatrix(Li),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ch),zr.child=t,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Wf),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ch),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,Gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let p=l[h];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),p=s(t.shapes),u=s(t.skeletons),m=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),p.length>0&&(r.shapes=p),u.length>0&&(r.skeletons=u),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};bi.DEFAULT_UP=new I(0,1,0);bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new I,Ii=new I,Ps=new I,Di=new I,Or=new I,Fr=new I,uh=new I,Ls=new I,Is=new I,Ds=new I,Us=new ht,Ns=new ht,ks=new ht,ma=class Xr{constructor(t=new I,i=new I,r=new I){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),fi.subVectors(t,i),a.cross(fi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){fi.subVectors(a,i),Ii.subVectors(r,i),Ps.subVectors(t,i);let s=fi.dot(fi),o=fi.dot(Ii),l=fi.dot(Ps),h=Ii.dot(Ii),c=Ii.dot(Ps),p=s*h-o*o;if(p===0)return n.set(0,0,0),null;let u=1/p,m=(h*l-o*c)*u,g=(s*c-o*l)*u;return n.set(1-m-g,g,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Di.x),l.addScaledVector(s,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Us.setScalar(0),Ns.setScalar(0),ks.setScalar(0),Us.fromBufferAttribute(t,i),Ns.fromBufferAttribute(t,r),ks.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Us,n.x),s.addScaledVector(Ns,n.y),s.addScaledVector(ks,n.z),s}static isFrontFacing(t,i,r,a){return fi.subVectors(r,i),Ii.subVectors(t,i),fi.cross(Ii).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),fi.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Xr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Xr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Xr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Or.subVectors(a,r),Fr.subVectors(n,r),Ls.subVectors(t,r);let l=Or.dot(Ls),h=Fr.dot(Ls);if(l<=0&&h<=0)return i.copy(r);Is.subVectors(t,a);let c=Or.dot(Is),p=Fr.dot(Is);if(c>=0&&p<=c)return i.copy(a);let u=l*p-c*h;if(u<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Or,s);Ds.subVectors(t,n);let m=Or.dot(Ds),g=Fr.dot(Ds);if(g>=0&&m<=g)return i.copy(n);let v=m*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(Fr,o);let d=c*g-m*p;if(d<=0&&p-c>=0&&m-g>=0)return uh.subVectors(n,a),o=(p-c)/(p-c+(m-g)),i.copy(a).addScaledVector(uh,o);let f=1/(d+v+u);return s=v*f,o=u*f,i.copy(r).addScaledVector(Or,s).addScaledVector(Fr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},dn={h:0,s:0,l:0};function zs(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=jo(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=zs(n,a,e+1/3),this.g=zs(n,a,e),this.b=zs(n,a,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=oi){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=oi){let i=uc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return et.workingToColorSpace(zt.copy(this),e),Math.round(Je(zt.r*255,0,255))*65536+Math.round(Je(zt.g*255,0,255))*256+Math.round(Je(zt.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(zt.copy(this),t);let i=zt.r,r=zt.g,a=zt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e=oi){et.workingToColorSpace(zt.copy(this),e);let t=zt.r,i=zt.g,r=zt.b;return e!==oi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(dn);let i=xa(Yi.h,dn.h,t),r=xa(Yi.s,dn.s,t),a=xa(Yi.l,dn.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zt=new Qe;Qe.NAMES=uc;var Xf=0,Ra=class extends ia{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=Yr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ks,this.blendDst=Js,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ks&&(i.blendSrc=this.blendSrc),this.blendDst!==Js&&(i.blendDst=this.blendDst),this.blendEquation!==mr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dc=class extends Ra{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xr,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},At=new I,pn=new nt,qf=0,Et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=No,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXY(t,pn.x,pn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),r=st(r,this.array),a=st(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==No&&(e.usage=this.usage),e}},pc=class extends Et{constructor(e,t,i){super(new Uint8Array(e),t,i)}},fc=class extends Et{constructor(e,t,i){super(new Uint16Array(e),t,i)}},mc=class extends Et{constructor(e,t,i){super(new Uint32Array(e),t,i)}},xt=class extends Et{constructor(e,t,i){super(new Float32Array(e),t,i)}},jf=0,si=new ot,Os=new bi,Br=new I,Qt=new yr,ga=new yr,Dt=new I,ei=class gc extends ia{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(oc(t)?mc:fc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new je().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,i,r){return si.makeTranslation(t,i,r),this.applyMatrix4(si),this}scale(t,i,r){return si.makeScale(t,i,r),this.applyMatrix4(si),this}lookAt(t){return Os.lookAt(t),Os.updateMatrix(),this.applyMatrix4(Os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new xt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Qt.setFromBufferAttribute(n),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new aa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let r=this.boundingSphere.center;if(Qt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(Qt.min,ga.min),Qt.expandByPoint(Dt),Dt.addVectors(Qt.max,ga.max),Qt.expandByPoint(Dt)):(Qt.expandByPoint(ga.min),Qt.expandByPoint(ga.max))}Qt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Dt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Dt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Dt.fromBufferAttribute(o,h),l&&(Br.fromBufferAttribute(t,h),Dt.add(Br)),a=Math.max(a,r.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Et(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<r.count;D++)o[D]=new I,l[D]=new I;let h=new I,c=new I,p=new I,u=new nt,m=new nt,g=new nt,v=new I,d=new I;function f(D,M,y){h.fromBufferAttribute(r,D),c.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),u.fromBufferAttribute(n,D),m.fromBufferAttribute(n,M),g.fromBufferAttribute(n,y),c.sub(h),p.sub(h),m.sub(u),g.sub(u);let P=1/(m.x*g.y-g.x*m.y);isFinite(P)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(p,-m.y).multiplyScalar(P),d.copy(p).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(P),o[D].add(v),o[M].add(v),o[y].add(v),l[D].add(d),l[M].add(d),l[y].add(d))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,M=w.length;D<M;++D){let y=w[D],P=y.start,O=y.count;for(let B=P,F=P+O;B<F;B+=3)f(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let _=new I,b=new I,R=new I,A=new I;function E(D){R.fromBufferAttribute(a,D),A.copy(R);let M=o[D];_.copy(M),_.sub(R.multiplyScalar(R.dot(M))).normalize(),b.crossVectors(A,M);let y=b.dot(l[D])<0?-1:1;s.setXYZW(D,_.x,_.y,_.z,y)}for(let D=0,M=w.length;D<M;++D){let y=w[D],P=y.start,O=y.count;for(let B=P,F=P+O;B<F;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Et(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,m=r.count;u<m;u++)r.setXYZ(u,0,0,0);let a=new I,n=new I,s=new I,o=new I,l=new I,h=new I,c=new I,p=new I;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),v=t.getX(u+1),d=t.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,d),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,v),h.fromBufferAttribute(r,d),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(d,h.x,h.y,h.z)}else for(let u=0,m=i.count;u<m;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),p.subVectors(a,n),c.cross(p),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Dt.fromBufferAttribute(t,i),Dt.normalize(),t.setXYZ(i,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,p=o.normalized,u=new h.constructor(l.length*c),m=0,g=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*c;for(let f=0;f<c;f++)u[g++]=h[m++]}return new Et(u,c,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new gc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,p=h.length;c<p;c++){let u=h[c],m=t(u,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let p=0,u=h.length;p<u;p++){let m=h[p];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],p=n[h];for(let u=0,m=p.length;u<m;u++)c.push(p[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let p=s[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new ot,cr=new Ko,fn=new aa,ph=new I,mn=new I,gn=new I,vn=new I,Fs=new I,_n=new I,fh=new I,xn=new I,Tt=class extends bi{constructor(e=new ei,t=new dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){_n.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(Fs.fromBufferAttribute(c,e),n?_n.addScaledVector(Fs,h):_n.addScaledVector(Fs.sub(t),h))}t.add(_n)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fn.copy(i.boundingSphere),fn.applyMatrix4(a),cr.copy(e.ray).recast(e.near),!(fn.containsPoint(cr.origin)===!1&&(cr.intersectSphere(fn,ph)===null||cr.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(a).invert(),cr.copy(e.ray).applyMatrix4(dh),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,cr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,p=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,g=p.length;m<g;m++){let v=p[m],d=n[v.materialIndex],f=Math.max(v.start,u.start),w=Math.min(s.count,Math.min(v.start+v.count,u.start+u.count));for(let _=f,b=w;_<b;_+=3){let R=s.getX(_),A=s.getX(_+1),E=s.getX(_+2);r=yn(this,d,e,i,l,h,c,R,A,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let v=m,d=g;v<d;v+=3){let f=s.getX(v),w=s.getX(v+1),_=s.getX(v+2);r=yn(this,n,e,i,l,h,c,f,w,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,g=p.length;m<g;m++){let v=p[m],d=n[v.materialIndex],f=Math.max(v.start,u.start),w=Math.min(o.count,Math.min(v.start+v.count,u.start+u.count));for(let _=f,b=w;_<b;_+=3){let R=_,A=_+1,E=_+2;r=yn(this,d,e,i,l,h,c,R,A,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let m=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let v=m,d=g;v<d;v+=3){let f=v,w=v+1,_=v+2;r=yn(this,n,e,i,l,h,c,f,w,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Yf(e,t,i,r,a,n,s,o){let l;if(t.side===Ft?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===$i,o),l===null)return null;xn.copy(o),xn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(xn);return h<i.near||h>i.far?null:{distance:h,point:xn.clone(),object:e}}function yn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,mn),e.getVertexPosition(l,gn),e.getVertexPosition(h,vn);let c=Yf(e,t,i,r,mn,gn,vn,fh);if(c){let p=new I;ma.getBarycoord(fh,mn,gn,vn,p),a&&(c.uv=ma.getInterpolatedAttribute(a,o,l,h,p,new nt)),n&&(c.uv1=ma.getInterpolatedAttribute(n,o,l,h,p,new nt)),s&&(c.normal=ma.getInterpolatedAttribute(s,o,l,h,p,new I),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};ma.getNormal(mn,gn,vn,u.normal),c.face=u,c.barycoord=p}return c}var Zo=class vc extends ei{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],p=[],u=0,m=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(p,2));function g(v,d,f,w,_,b,R,A,E,D,M){let y=b/E,P=R/D,O=b/2,B=R/2,F=A/2,Z=E+1,U=D+1,j=0,q=0,Q=new I;for(let ue=0;ue<U;ue++){let Ae=ue*P-B;for(let se=0;se<Z;se++){let Ie=se*y-O;Q[v]=Ie*w,Q[d]=Ae*_,Q[f]=F,h.push(Q.x,Q.y,Q.z),Q[v]=0,Q[d]=0,Q[f]=A>0?1:-1,c.push(Q.x,Q.y,Q.z),p.push(se/E),p.push(1-ue/D),j+=1}}for(let ue=0;ue<D;ue++)for(let Ae=0;Ae<E;Ae++){let se=u+Ae+Z*ue,Ie=u+Ae+Z*(ue+1),H=u+(Ae+1)+Z*(ue+1),ie=u+(Ae+1)+Z*ue;l.push(se,Ie,ie),l.push(Ie,H,ie),q+=6}o.addGroup(m,q,M),m+=q,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ta(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Wt(e){let t={};for(let i=0;i<e.length;i++){let r=ta(e[i]);for(let a in r)t[a]=r[a]}return t}function Kf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function _c(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:et.workingColorSpace}var Jf={clone:ta,merge:Wt},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends Ra{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Vn=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new I,mh=new nt,gh=new nt,Ct=class extends Vn{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,mh,gh),t.subVectors(gh,mh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_a*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Vr=1,Qf=class extends bi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ct(Hr,Vr,e,t);r.layers=this.layers,this.add(r);let a=new Ct(Hr,Vr,e,t);a.layers=this.layers,this.add(a);let n=new Ct(Hr,Vr,e,t);n.layers=this.layers,this.add(n);let s=new Ct(Hr,Vr,e,t);s.layers=this.layers,this.add(s);let o=new Ct(Hr,Vr,e,t);o.layers=this.layers,this.add(o);let l=new Ct(Hr,Vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Fn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,p,u),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},xc=class extends li{constructor(e=[],t=$r,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},em=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Zo(5,5,5),a=new pt({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:Mi});a.uniforms.tEquirect.value=t;let n=new Tt(r,a),s=t.minFilter;return t.minFilter===Ot&&(t.minFilter=bt),new Qf(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},zi=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},tm={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let v=t.getJointPose(g,i),d=this._getHandJoint(l,g);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],p=h.position.distanceTo(c.position),u=.02,m=.005;l.inputState.pinching&&p>u+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(tm)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new zi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Gn=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xr,this.environmentIntensity=1,this.environmentRotation=new xr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},$o=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=No,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Gt=new I,na=class yc{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Gt.fromBufferAttribute(this,i),Gt.applyMatrix4(t),this.setXYZ(i,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Gt.fromBufferAttribute(this,i),Gt.applyNormalMatrix(t),this.setXYZ(i,Gt.x,Gt.y,Gt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Gt.fromBufferAttribute(this,i),Gt.transformDirection(t),this.setXYZ(i,Gt.x,Gt.y,Gt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=mi(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=st(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=mi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=mi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=mi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=mi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=st(i,this.array),r=st(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=st(i,this.array),r=st(r,this.array),a=st(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=st(i,this.array),r=st(r,this.array),a=st(a,this.array),n=st(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new Et(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new yc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qi=class extends li{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Pt,h=Pt,c,p){super(null,n,s,o,l,h,r,a,c,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mc=class extends Et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hs=new I,im=new I,rm=new je,Ni=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Hs.subVectors(i,t).cross(im.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Hs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||rm.getNormalMatrix(e),r=this.coplanarPoint(Hs).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ur=new aa,am=new nt(.5,.5),Mn=new I,Wn=class{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,a=new Ni,n=new Ni){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],p=a[6],u=a[7],m=a[8],g=a[9],v=a[10],d=a[11],f=a[12],w=a[13],_=a[14],b=a[15];if(r[0].setComponents(l-n,u-h,d-m,b-f).normalize(),r[1].setComponents(l+n,u+h,d+m,b+f).normalize(),r[2].setComponents(l+s,u+c,d+g,b+w).normalize(),r[3].setComponents(l-s,u-c,d-g,b-w).normalize(),i)r[4].setComponents(o,p,v,_).normalize(),r[5].setComponents(l-o,u-p,d-v,b-_).normalize();else if(r[4].setComponents(l-o,u-p,d-v,b-_).normalize(),t===yi)r[5].setComponents(l+o,u+p,d+v,b+_).normalize();else if(t===Fn)r[5].setComponents(o,p,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=am.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Mn.x=r.normal.x>0?e.max.x:e.min.x,Mn.y=r.normal.y>0?e.max.y:e.min.y,Mn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Mn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nm=class extends Ra{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new ot,zo=new Ko,Sn=new aa,bn=new I,Sc=class extends bi{constructor(e=new ei,t=new nm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sn.copy(i.boundingSphere),Sn.applyMatrix4(r),Sn.radius+=a,e.ray.intersectsSphere(Sn)===!1)return;vh.copy(r).invert(),zo.copy(e.ray).applyMatrix4(vh);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),p=Math.min(l.count,n.start+n.count);for(let u=c,m=p;u<m;u++){let g=l.getX(u);bn.fromBufferAttribute(h,g),_h(bn,g,o,r,e,t,this)}}else{let c=Math.max(0,n.start),p=Math.min(h.count,n.start+n.count);for(let u=c,m=p;u<m;u++)bn.fromBufferAttribute(h,u),_h(bn,u,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function _h(e,t,i,r,a,n,s){let o=zo.distanceSqToPoint(e);if(o<i){let l=new I;zo.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var sa=class extends li{constructor(e,t,i=vi,r,a,n,s=Pt,o=Pt,l,h=Sa,c=1){if(h!==Sa&&h!==ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:c};super(p,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},er=class bc extends ei{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,p=t/o,u=i/l,m=[],g=[],v=[],d=[];for(let f=0;f<c;f++){let w=f*u-s;for(let _=0;_<h;_++){let b=_*p-n;g.push(b,-w,0),v.push(0,0,1),d.push(_/o),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let _=w+h*f,b=w+h*(f+1),R=w+1+h*(f+1),A=w+1+h*f;m.push(_,b,A),m.push(b,R,A)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bc(t.width,t.height,t.widthSegments,t.heightSegments)}},wc=class Ec extends ei{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],p=new I,u=new I,m=[],g=[],v=[],d=[];for(let f=0;f<=r;f++){let w=[],_=f/r,b=0;f===0&&s===0?b=.5/i:f===r&&l===Math.PI&&(b=-.5/i);for(let R=0;R<=i;R++){let A=R/i;p.x=-t*Math.cos(a+A*n)*Math.sin(s+_*o),p.y=t*Math.cos(s+_*o),p.z=t*Math.sin(a+A*n)*Math.sin(s+_*o),g.push(p.x,p.y,p.z),u.copy(p).normalize(),v.push(u.x,u.y,u.z),d.push(A+b,1-_),w.push(h++)}c.push(w)}for(let f=0;f<r;f++)for(let w=0;w<i;w++){let _=c[f][w+1],b=c[f][w],R=c[f+1][w],A=c[f+1][w+1];(f!==0||s>0)&&m.push(_,b,A),(f!==r-1||l<Math.PI)&&m.push(b,R,A)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(v,3)),this.setAttribute("uv",new xt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ec(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Qo=class extends Ra{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qo,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sm=class extends Ra{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function om(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Xn=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},lm=class extends Xn{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Kl:a=e,s=2*t-i;break;case Jl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Kl:n=e,o=2*i-t;break;case Jl:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,p=this._weightPrev,u=this._weightNext,m=(i-t)/(r-t),g=m*m,v=g*m,d=-p*v+2*p*g-p*m,f=(1+p)*v+(-1.5-2*p)*g+(-.5+p)*m+1,w=(-1-u)*v+(1.5+u)*g+.5*m,_=u*v-u*g;for(let b=0;b!==s;++b)a[b]=d*n[h+b]+f*n[l+b]+w*n[o+b]+_*n[c+b];return a}},hm=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let p=0;p!==s;++p)a[p]=n[l+p]*c+n[o+p]*h;return a}},cm=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},wi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wn(t,this.TimeBufferType),this.values=wn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:wn(e.times,Array),values:wn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new cm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lm(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zn:t=this.InterpolantFactoryMethodDiscrete;break;case Uo:t=this.InterpolantFactoryMethodLinear;break;case xs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zn;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return xs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&om(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,p=c-i,u=c+i;for(let m=0;m!==i;++m){let g=t[c+m];if(g!==t[p+m]||g!==t[u+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,p=n*i;for(let u=0;u!==i;++u)t[p+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=Uo;var Ca=class extends wi{constructor(e,t,i){super(e,t,i)}};Ca.prototype.ValueTypeName="bool";Ca.prototype.ValueBufferType=Array;Ca.prototype.DefaultInterpolation=zn;Ca.prototype.InterpolantFactoryMethodLinear=void 0;Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var um=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}};um.prototype.ValueTypeName="color";var dm=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}};dm.prototype.ValueTypeName="number";var pm=class extends Xn{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)ra.slerpFlat(a,0,n,l-s,n,l,o);return a}},Tc=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new pm(this.times,this.values,this.getValueSize(),e)}};Tc.prototype.ValueTypeName="quaternion";Tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends wi{constructor(e,t,i){super(e,t,i)}};Pa.prototype.ValueTypeName="string";Pa.prototype.ValueBufferType=Array;Pa.prototype.DefaultInterpolation=zn;Pa.prototype.InterpolantFactoryMethodLinear=void 0;Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var fm=class extends wi{constructor(e,t,i,r){super(e,t,i,r)}};fm.prototype.ValueTypeName="vector";var Vs={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},mm=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,p=l.length;c<p;c+=2){let u=l[c],m=l[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gm=new mm,el=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};el.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=new WeakMap,vm=class extends el{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=Vs.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=Gr.get(n);c===void 0&&(c=[],Gr.set(n,c)),c.push({onLoad:t,onError:r})}return n}let s=Ea("img");function o(){h(),t&&t(this);let c=Gr.get(this)||[];for(let p=0;p<c.length;p++){let u=c[p];u.onLoad&&u.onLoad(this)}Gr.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),Vs.remove(`image:${e}`);let p=Gr.get(this)||[];for(let u=0;u<p.length;u++){let m=p[u];m.onError&&m.onError(c)}Gr.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),Vs.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}},Ac=class extends el{constructor(e){super(e)}load(e,t,i,r){let a=new li,n=new vm(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ei=class extends Vn{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},qn=class extends ei{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},_m=class extends Ct{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},tl="\\[\\]\\.:\\/",xm=new RegExp("["+tl+"]","g"),il="[^"+tl+"]",ym="[^"+tl.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",il),Sm=/(WCOD+)?/.source.replace("WCOD",ym),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",il),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",il),Em=new RegExp("^"+Mm+Sm+bm+wm+"$"),Tm=["material","materials","bones","map"],Am=class{constructor(e,t,i){let r=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class qr{constructor(t,i,r){this.path=i,this.parsedPath=r||qr.parseTrackName(i),this.node=qr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new qr.Composite(t,i,r):new qr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let i=Em.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Tm.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=qr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Am;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rx=new Float32Array(1),Rc=class extends $o{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},xh=new ot,Cc=class{constructor(e,t,i=0,r=1/0){this.ray=new Ko(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,i=[]){return Oo(e,this,i,t),i.sort(yh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)Oo(e[r],this,i,t);return i.sort(yh),i}};function yh(e,t){return e.distance-t.distance}function Oo(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)Oo(n[s],t,i,!0)}}function Mh(e,t,i,r){let a=Rm(r);switch(i){case $h:return e*t;case Aa:return e*t/a.components*a.byteLength;case Go:return e*t/a.components*a.byteLength;case ec:return e*t*2/a.components*a.byteLength;case Wo:return e*t*2/a.components*a.byteLength;case Qh:return e*t*3/a.components*a.byteLength;case gi:return e*t*4/a.components*a.byteLength;case Xo:return e*t*4/a.components*a.byteLength;case Rn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Pn:case Ln:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lo:case co:return Math.max(e,16)*Math.max(t,8)/4;case oo:case ho:return Math.max(e,8)*Math.max(t,8)/2;case uo:case po:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case In:case Co:case Po:return Math.ceil(e/4)*Math.ceil(t/4)*16;case tc:case Lo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Io:case Do:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Rm(e){switch(e){case Bi:case Kh:return{byteLength:1,components:1};case ya:case Jh:case Ta:return{byteLength:2,components:1};case Ho:case Vo:return{byteLength:2,components:4};case vi:case Bo:case ki:return{byteLength:4,components:1};case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/function Pc(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Cm(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,p=h.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,l,h){let c=l.array,p=l.updateRanges;if(e.bindBuffer(h,o),p.length===0)e.bufferSubData(h,0,c);else{p.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<p.length;m++){let g=p[u],v=p[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,p[u]=v)}p.length=u+1;for(let m=0,g=p.length;m<g;m++){let v=p[m];e.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var Pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Om=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,eg=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,pg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Sg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ag=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Rg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ug=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,e0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,i0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,l0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSEDEPTHBUF
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSEDEPTHBUF
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare , distribution.x );
		#endif
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,p0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,f0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,m0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,g0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,v0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,x0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,b0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,w0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,A0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,R0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,C0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,P0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,k0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSEDEPTHBUF
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,O0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,B0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,J0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Z0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,e1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,a1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,n1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,o1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ge={alphahash_fragment:Pm,alphahash_pars_fragment:Lm,alphamap_fragment:Im,alphamap_pars_fragment:Dm,alphatest_fragment:Um,alphatest_pars_fragment:Nm,aomap_fragment:km,aomap_pars_fragment:zm,batching_pars_vertex:Om,batching_vertex:Fm,begin_vertex:Bm,beginnormal_vertex:Hm,bsdfs:Vm,iridescence_fragment:Gm,bumpmap_pars_fragment:Wm,clipping_planes_fragment:Xm,clipping_planes_pars_fragment:qm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Ym,color_fragment:Km,color_pars_fragment:Jm,color_pars_vertex:Zm,color_vertex:$m,common:Qm,cube_uv_reflection_fragment:eg,defaultnormal_vertex:tg,displacementmap_pars_vertex:ig,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:ng,colorspace_fragment:sg,colorspace_pars_fragment:og,envmap_fragment:lg,envmap_common_pars_fragment:hg,envmap_pars_fragment:cg,envmap_pars_vertex:ug,envmap_physical_pars_fragment:Sg,envmap_vertex:dg,fog_vertex:pg,fog_pars_vertex:fg,fog_fragment:mg,fog_pars_fragment:gg,gradientmap_pars_fragment:vg,lightmap_pars_fragment:_g,lights_lambert_fragment:xg,lights_lambert_pars_fragment:yg,lights_pars_begin:Mg,lights_toon_fragment:bg,lights_toon_pars_fragment:wg,lights_phong_fragment:Eg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Ag,lights_physical_pars_fragment:Rg,lights_fragment_begin:Cg,lights_fragment_maps:Pg,lights_fragment_end:Lg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Ug,logdepthbuf_vertex:Ng,map_fragment:kg,map_pars_fragment:zg,map_particle_fragment:Og,map_particle_pars_fragment:Fg,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Vg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:jg,normal_fragment_maps:Yg,normal_pars_fragment:Kg,normal_pars_vertex:Jg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:e0,clearcoat_pars_fragment:t0,iridescence_pars_fragment:i0,opaque_fragment:r0,packing:a0,premultiplied_alpha_fragment:n0,project_vertex:s0,dithering_fragment:o0,dithering_pars_fragment:l0,roughnessmap_fragment:h0,roughnessmap_pars_fragment:c0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:p0,shadowmask_pars_fragment:f0,skinbase_vertex:m0,skinning_pars_vertex:g0,skinning_vertex:v0,skinnormal_vertex:_0,specularmap_fragment:x0,specularmap_pars_fragment:y0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:b0,transmission_pars_fragment:w0,uv_pars_fragment:E0,uv_pars_vertex:T0,uv_vertex:A0,worldpos_vertex:R0,background_vert:C0,background_frag:P0,backgroundCube_vert:L0,backgroundCube_frag:I0,cube_vert:D0,cube_frag:U0,depth_vert:N0,depth_frag:k0,distanceRGBA_vert:z0,distanceRGBA_frag:O0,equirect_vert:F0,equirect_frag:B0,linedashed_vert:H0,linedashed_frag:V0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:X0,meshlambert_frag:q0,meshmatcap_vert:j0,meshmatcap_frag:Y0,meshnormal_vert:K0,meshnormal_frag:J0,meshphong_vert:Z0,meshphong_frag:$0,meshphysical_vert:Q0,meshphysical_frag:e1,meshtoon_vert:t1,meshtoon_frag:i1,points_vert:r1,points_frag:a1,shadow_vert:n1,shadow_frag:s1,sprite_vert:o1,sprite_frag:l1},fe={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},xi={basic:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Ge.meshbasic_vert,fragmentShader:Ge.meshbasic_frag},lambert:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshlambert_vert,fragmentShader:Ge.meshlambert_frag},phong:{uniforms:Wt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Ge.meshphong_vert,fragmentShader:Ge.meshphong_frag},standard:{uniforms:Wt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag},toon:{uniforms:Wt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Ge.meshtoon_vert,fragmentShader:Ge.meshtoon_frag},matcap:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Ge.meshmatcap_vert,fragmentShader:Ge.meshmatcap_frag},points:{uniforms:Wt([fe.points,fe.fog]),vertexShader:Ge.points_vert,fragmentShader:Ge.points_frag},dashed:{uniforms:Wt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ge.linedashed_vert,fragmentShader:Ge.linedashed_frag},depth:{uniforms:Wt([fe.common,fe.displacementmap]),vertexShader:Ge.depth_vert,fragmentShader:Ge.depth_frag},normal:{uniforms:Wt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ge.meshnormal_vert,fragmentShader:Ge.meshnormal_frag},sprite:{uniforms:Wt([fe.sprite,fe.fog]),vertexShader:Ge.sprite_vert,fragmentShader:Ge.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ge.background_vert,fragmentShader:Ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:Ge.backgroundCube_vert,fragmentShader:Ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ge.cube_vert,fragmentShader:Ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ge.equirect_vert,fragmentShader:Ge.equirect_frag},distanceRGBA:{uniforms:Wt([fe.common,fe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ge.distanceRGBA_vert,fragmentShader:Ge.distanceRGBA_frag},shadow:{uniforms:Wt([fe.lights,fe.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Ge.shadow_vert,fragmentShader:Ge.shadow_frag}};xi.physical={uniforms:Wt([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:Ge.meshphysical_vert,fragmentShader:Ge.meshphysical_frag};var En={r:0,b:0,g:0},dr=new xr,h1=new ot;function c1(e,t,i,r,a,n,s){let o=new Qe(0),l=n===!0?0:1,h,c,p=null,u=0,m=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?i:t).get(b)),b}function v(_){let b=!1,R=g(_);R===null?f(o,l):R&&R.isColor&&(f(R,1),b=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?r.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function d(_,b){let R=g(b);R&&(R.isCubeTexture||R.mapping===Bn)?(c===void 0&&(c=new Tt(new Zo(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:ta(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),dr.copy(b.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),c.material.uniforms.envMap.value=R,c.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h1.makeRotationFromEuler(dr)),c.material.toneMapped=et.getTransfer(R.colorSpace)!==lt,(p!==R||u!==R.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,p=R,u=R.version,m=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(h===void 0&&(h=new Tt(new er(2,2),new pt({name:"BackgroundMaterial",uniforms:ta(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=R,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=et.getTransfer(R.colorSpace)!==lt,R.matrixAutoUpdate===!0&&R.updateMatrix(),h.material.uniforms.uvTransform.value.copy(R.matrix),(p!==R||u!==R.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,p=R,u=R.version,m=e.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null))}function f(_,b){_.getRGB(En,_c(e)),r.buffers.color.setClear(En.r,En.g,En.b,b,s)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:v,addToRenderList:d,dispose:w}}function u1(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(y,P,O,B,F){let Z=!1,U=p(B,O,P);n!==U&&(n=U,h(n.object)),Z=m(y,B,O,F),Z&&g(y,B,O,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(Z||s)&&(s=!1,b(y,P,O,B),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function h(y){return e.bindVertexArray(y)}function c(y){return e.deleteVertexArray(y)}function p(y,P,O){let B=O.wireframe===!0,F=r[y.id];F===void 0&&(F={},r[y.id]=F);let Z=F[P.id];Z===void 0&&(Z={},F[P.id]=Z);let U=Z[B];return U===void 0&&(U=u(l()),Z[B]=U),U}function u(y){let P=[],O=[],B=[];for(let F=0;F<i;F++)P[F]=0,O[F]=0,B[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:O,attributeDivisors:B,object:y,attributes:{},index:null}}function m(y,P,O,B){let F=n.attributes,Z=P.attributes,U=0,j=O.getAttributes();for(let q in j)if(j[q].location>=0){let Q=F[q],ue=Z[q];if(ue===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(ue=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(ue=y.instanceColor)),Q===void 0||Q.attribute!==ue||ue&&Q.data!==ue.data)return!0;U++}return n.attributesNum!==U||n.index!==B}function g(y,P,O,B){let F={},Z=P.attributes,U=0,j=O.getAttributes();for(let q in j)if(j[q].location>=0){let Q=Z[q];Q===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));let ue={};ue.attribute=Q,Q&&Q.data&&(ue.data=Q.data),F[q]=ue,U++}n.attributes=F,n.attributesNum=U,n.index=B}function v(){let y=n.newAttributes;for(let P=0,O=y.length;P<O;P++)y[P]=0}function d(y){f(y,0)}function f(y,P){let O=n.newAttributes,B=n.enabledAttributes,F=n.attributeDivisors;O[y]=1,B[y]===0&&(e.enableVertexAttribArray(y),B[y]=1),F[y]!==P&&(e.vertexAttribDivisor(y,P),F[y]=P)}function w(){let y=n.newAttributes,P=n.enabledAttributes;for(let O=0,B=P.length;O<B;O++)P[O]!==y[O]&&(e.disableVertexAttribArray(O),P[O]=0)}function _(y,P,O,B,F,Z,U){U===!0?e.vertexAttribIPointer(y,P,O,F,Z):e.vertexAttribPointer(y,P,O,B,F,Z)}function b(y,P,O,B){v();let F=B.attributes,Z=O.getAttributes(),U=P.defaultAttributeValues;for(let j in Z){let q=Z[j];if(q.location>=0){let Q=F[j];if(Q===void 0&&(j==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),j==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let ue=Q.normalized,Ae=Q.itemSize,se=t.get(Q);if(se===void 0)continue;let Ie=se.buffer,H=se.type,ie=se.bytesPerElement,_e=H===e.INT||H===e.UNSIGNED_INT||Q.gpuType===Bo;if(Q.isInterleavedBufferAttribute){let le=Q.data,ye=le.stride,$=Q.offset;if(le.isInstancedInterleavedBuffer){for(let Re=0;Re<q.locationSize;Re++)f(q.location+Re,le.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Re=0;Re<q.locationSize;Re++)d(q.location+Re);e.bindBuffer(e.ARRAY_BUFFER,Ie);for(let Re=0;Re<q.locationSize;Re++)_(q.location+Re,Ae/q.locationSize,H,ue,ye*ie,($+Ae/q.locationSize*Re)*ie,_e)}else{if(Q.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)f(q.location+le,Q.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let le=0;le<q.locationSize;le++)d(q.location+le);e.bindBuffer(e.ARRAY_BUFFER,Ie);for(let le=0;le<q.locationSize;le++)_(q.location+le,Ae/q.locationSize,H,ue,Ae*ie,Ae/q.locationSize*le*ie,_e)}}else if(U!==void 0){let ue=U[j];if(ue!==void 0)switch(ue.length){case 2:e.vertexAttrib2fv(q.location,ue);break;case 3:e.vertexAttrib3fv(q.location,ue);break;case 4:e.vertexAttrib4fv(q.location,ue);break;default:e.vertexAttrib1fv(q.location,ue)}}}}w()}function R(){D();for(let y in r){let P=r[y];for(let O in P){let B=P[O];for(let F in B)c(B[F].object),delete B[F];delete P[O]}delete r[y]}}function A(y){if(r[y.id]===void 0)return;let P=r[y.id];for(let O in P){let B=P[O];for(let F in B)c(B[F].object),delete B[F];delete P[O]}delete r[y.id]}function E(y){for(let P in r){let O=r[P];if(O[y.id]===void 0)continue;let B=O[y.id];for(let F in B)c(B[F].object),delete B[F];delete O[y.id]}}function D(){M(),s=!0,n!==a&&(n=a,h(n.object))}function M(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:D,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:d,disableUnusedAttributes:w}}function d1(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,p){p!==0&&(e.drawArraysInstanced(r,h,c,p),i.update(c,r,p))}function o(h,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,p);let u=0;for(let m=0;m<p;m++)u+=c[m];i.update(u,r,1)}function l(h,c,p,u){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)s(h[g],c[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(r,h,0,c,0,u,0,p);let g=0;for(let v=0;v<p;v++)g+=c[v]*u[v];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p1(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(E){return!(E!==gi&&r.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===Ta&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Bi&&r.convert(E)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ki&&!D)}function l(E){if(E==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let p=i.logarithmicDepthBuffer===!0,u=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),d=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),w=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:w,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:R,maxSamples:A}}function f1(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Ni,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let m=p.length!==0||u||r!==0||a;return a=u,r=p.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,u){i=c(p,u,0)},this.setState=function(p,u,m){let g=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,f=e.get(p);if(!a||g===null||g.length===0||n&&!d)n?c(null):h();else{let w=n?0:r,_=w*4,b=f.clippingState||null;l.value=b,b=c(g,u,_,m);for(let R=0;R!==_;++R)b[R]=i[R];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(p,u,m,g){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,g!==!0||d===null){let f=m+v*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(d===null||d.length<f)&&(d=new Float32Array(f));for(let _=0,b=m;_!==v;++_,b+=4)s.copy(p[_]).applyMatrix4(w,o),s.normal.toArray(d,b),d[b+3]=s.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function m1(e){let t=new WeakMap;function i(s,o){return o===ao?s.mapping=$r:o===no&&(s.mapping=Qr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===ao||o===no)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new em(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var jr=4,Sh=[.125,.215,.35,.446,.526,.582],gr=20,Gs=new Ei,bh=new Qe,Ws=null,Xs=0,qs=0,js=!1,fr=(1+Math.sqrt(5))/2,Wr=1/fr,wh=[new I(-fr,Wr,0),new I(fr,Wr,0),new I(-Wr,0,fr),new I(Wr,0,fr),new I(0,fr,-Wr),new I(0,fr,Wr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],g1=new I,Eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=g1}=a;Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ws,Xs,qs),this._renderer.xr.enabled=js,e.scissorTest=!1,Tn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$r||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ws=this._renderer.getRenderTarget(),Xs=this._renderer.getActiveCubeFace(),qs=this._renderer.getActiveMipmapLevel(),js=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:bt,minFilter:bt,generateMipmaps:!1,type:Ta,format:gi,colorSpace:ea,depthBuffer:!1},r=Th(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v1(a)),this._blurMaterial=_1(a,e,t)}return r}_compileMaterial(e){let t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Gs)}_sceneToCubeUV(e,t,i,r,a){let n=new Ct(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(bh),l.toneMapping=Zi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let p=new dc({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),u=new Tt(new Zo,p),m=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,m=!0):(p.color.copy(bh),m=!0);for(let v=0;v<6;v++){let d=v%3;d===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):d===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let f=this._cubeSize;Tn(r,d*f,v>2?f:0,f,f),l.setRenderTarget(r),m&&l.render(u,n),l.render(e,n)}u.geometry.dispose(),u.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===$r||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new Tt(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;Tn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,Gs)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=wh[(r-a-1)%wh.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new Tt(this._lodPlanes[r],l),p=l.uniforms,u=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*u):2*Math.PI/(2*gr-1),g=a/m,v=isFinite(a)?1+Math.floor(h*g):gr;v>gr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${gr}`);let d=[],f=0;for(let A=0;A<gr;++A){let E=A/g,D=Math.exp(-E*E/2);d.push(D),A===0?f+=D:A<v&&(f+=2*D)}for(let A=0;A<d.length;A++)d[A]=d[A]/f;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=d,p.latitudinal.value=n==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:w}=this;p.dTheta.value=m,p.mipInt.value=w-i;let _=this._sizeLods[r],b=3*_*(r>w-jr?r-w+jr:0),R=4*(this._cubeSize-_);Tn(t,b,R,3*_,2*_),o.setRenderTarget(t),o.render(c,Gs)}};function v1(e){let t=[],i=[],r=[],a=e,n=e-jr+1+Sh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-jr?l=Sh[s-e+jr-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,p=1+h,u=[c,c,p,c,p,p,c,c,p,p,c,p],m=6,g=6,v=3,d=2,f=1,w=new Float32Array(v*g*m),_=new Float32Array(d*g*m),b=new Float32Array(f*g*m);for(let A=0;A<m;A++){let E=A%3*2/3-1,D=A>2?0:-1,M=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];w.set(M,v*g*A),_.set(u,d*g*A);let y=[A,A,A,A,A,A];b.set(y,f*g*A)}let R=new ei;R.setAttribute("position",new Et(w,v)),R.setAttribute("uv",new Et(_,d)),R.setAttribute("faceIndex",new Et(b,f)),t.push(R),a>jr&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Th(e,t,i){let r=new Bt(e,t,i);return r.texture.mapping=Bn,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Tn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function _1(e,t,i){let r=new Float32Array(gr),a=new I(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Ah(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Rh(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function rl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x1(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===ao||l===no,c=l===$r||l===Qr;if(h||c){let p=t.get(o),u=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return i===null&&(i=new Eh(e)),p=h?i.fromEquirectangular(o,p):i.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{let m=o.image;return h&&m&&m.height>0||c&&m&&a(m)?(i===null&&(i=new Eh(e)),p=h?i.fromEquirectangular(o):i.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",n),p.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function y1(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&Kr("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function M1(e,t,i,r){let a={},n=new WeakMap;function s(p){let u=p.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete a[u.id];let m=n.get(u);m&&(t.remove(m),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function o(p,u){return a[u.id]===!0||(u.addEventListener("dispose",s),a[u.id]=!0,i.memory.geometries++),u}function l(p){let u=p.attributes;for(let m in u)t.update(u[m],e.ARRAY_BUFFER)}function h(p){let u=[],m=p.index,g=p.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let _=0,b=w.length;_<b;_+=3){let R=w[_+0],A=w[_+1],E=w[_+2];u.push(R,A,A,E,E,R)}}else if(g!==void 0){let w=g.array;v=g.version;for(let _=0,b=w.length/3-1;_<b;_+=3){let R=_+0,A=_+1,E=_+2;u.push(R,A,A,E,E,R)}}else return;let d=new(oc(u)?mc:fc)(u,1);d.version=v;let f=n.get(p);f&&t.remove(f),n.set(p,d)}function c(p){let u=n.get(p);if(u){let m=p.index;m!==null&&u.version<m.version&&h(p)}else h(p);return n.get(p)}return{get:o,update:l,getWireframeAttribute:c}}function S1(e,t,i){let r;function a(u){r=u}let n,s;function o(u){n=u.type,s=u.bytesPerElement}function l(u,m){e.drawElements(r,m,n,u*s),i.update(m,r,1)}function h(u,m,g){g!==0&&(e.drawElementsInstanced(r,m,n,u*s,g),i.update(m,r,g))}function c(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,n,u,0,g);let v=0;for(let d=0;d<g;d++)v+=m[d];i.update(v,r,1)}function p(u,m,g,v){if(g===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u.length;f++)h(u[f]/s,m[f],v[f]);else{d.multiDrawElementsInstancedWEBGL(r,m,0,n,u,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=m[w]*v[w];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=p}function b1(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function w1(e,t,i){let r=new WeakMap,a=new ht;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,u=r.get(o);if(u===void 0||u.count!==p){let m=function(){D.dispose(),r.delete(o),o.removeEventListener("dispose",m)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;g===!0&&(b=1),v===!0&&(b=2),d===!0&&(b=3);let R=o.attributes.position.count*b,A=1;R>t.maxTextureSize&&(A=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let E=new Float32Array(R*A*4*p),D=new hc(E,R,A,p);D.type=ki,D.needsUpdate=!0;let M=b*4;for(let y=0;y<p;y++){let P=f[y],O=w[y],B=_[y],F=R*A*4*y;for(let Z=0;Z<P.count;Z++){let U=Z*M;g===!0&&(a.fromBufferAttribute(P,Z),E[F+U+0]=a.x,E[F+U+1]=a.y,E[F+U+2]=a.z,E[F+U+3]=0),v===!0&&(a.fromBufferAttribute(O,Z),E[F+U+4]=a.x,E[F+U+5]=a.y,E[F+U+6]=a.z,E[F+U+7]=0),d===!0&&(a.fromBufferAttribute(B,Z),E[F+U+8]=a.x,E[F+U+9]=a.y,E[F+U+10]=a.z,E[F+U+11]=B.itemSize===4?a.w:1)}}u={count:p,texture:D,size:new nt(R,A)},r.set(o,u),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let v=0;v<h.length;v++)m+=h[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function E1(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,p=t.get(l,c);if(a.get(p)!==h&&(t.update(p),a.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;a.get(u)!==h&&(u.update(),a.set(u,h))}return p}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Lc=new li,Ch=new sa(1,1),Ic=new hc,Dc=new Hn,Uc=new xc,Ph=[],Lh=[],Ih=new Float32Array(16),Dh=new Float32Array(9),Uh=new Float32Array(4);function oa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Ph[a];if(n===void 0&&(n=new Float32Array(a),Ph[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Lt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function It(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function jn(e,t){let i=Lh[t];i===void 0&&(i=new Int32Array(t),Lh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function T1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function A1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Lt(i,t))return;e.uniform2fv(this.addr,t),It(i,t)}}function R1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Lt(i,t))return;e.uniform3fv(this.addr,t),It(i,t)}}function C1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Lt(i,t))return;e.uniform4fv(this.addr,t),It(i,t)}}function P1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Lt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),It(i,t)}else{if(Lt(i,r))return;Uh.set(r),e.uniformMatrix2fv(this.addr,!1,Uh),It(i,r)}}function L1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Lt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),It(i,t)}else{if(Lt(i,r))return;Dh.set(r),e.uniformMatrix3fv(this.addr,!1,Dh),It(i,r)}}function I1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Lt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),It(i,t)}else{if(Lt(i,r))return;Ih.set(r),e.uniformMatrix4fv(this.addr,!1,Ih),It(i,r)}}function D1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function U1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Lt(i,t))return;e.uniform2iv(this.addr,t),It(i,t)}}function N1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Lt(i,t))return;e.uniform3iv(this.addr,t),It(i,t)}}function k1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Lt(i,t))return;e.uniform4iv(this.addr,t),It(i,t)}}function z1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function O1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Lt(i,t))return;e.uniform2uiv(this.addr,t),It(i,t)}}function F1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Lt(i,t))return;e.uniform3uiv(this.addr,t),It(i,t)}}function B1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Lt(i,t))return;e.uniform4uiv(this.addr,t),It(i,t)}}function H1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Ch.compareFunction=ic,n=Ch):n=Lc,i.setTexture2D(t||n,a)}function V1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Dc,a)}function G1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Uc,a)}function W1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Ic,a)}function X1(e){switch(e){case 5126:return T1;case 35664:return A1;case 35665:return R1;case 35666:return C1;case 35674:return P1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return D1;case 35667:case 35671:return U1;case 35668:case 35672:return N1;case 35669:case 35673:return k1;case 5125:return z1;case 36294:return O1;case 36295:return F1;case 36296:return B1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return V1;case 35680:case 36300:case 36308:case 36293:return G1;case 36289:case 36303:case 36311:case 36292:return W1}}function q1(e,t){e.uniform1fv(this.addr,t)}function j1(e,t){let i=oa(t,this.size,2);e.uniform2fv(this.addr,i)}function Y1(e,t){let i=oa(t,this.size,3);e.uniform3fv(this.addr,i)}function K1(e,t){let i=oa(t,this.size,4);e.uniform4fv(this.addr,i)}function J1(e,t){let i=oa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Z1(e,t){let i=oa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function $1(e,t){let i=oa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Q1(e,t){e.uniform1iv(this.addr,t)}function ev(e,t){e.uniform2iv(this.addr,t)}function tv(e,t){e.uniform3iv(this.addr,t)}function iv(e,t){e.uniform4iv(this.addr,t)}function rv(e,t){e.uniform1uiv(this.addr,t)}function av(e,t){e.uniform2uiv(this.addr,t)}function nv(e,t){e.uniform3uiv(this.addr,t)}function sv(e,t){e.uniform4uiv(this.addr,t)}function ov(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Lt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Lc,n[s])}function lv(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Lt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Dc,n[s])}function hv(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Lt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Uc,n[s])}function cv(e,t,i){let r=this.cache,a=t.length,n=jn(i,a);Lt(r,n)||(e.uniform1iv(this.addr,n),It(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Ic,n[s])}function uv(e){switch(e){case 5126:return q1;case 35664:return j1;case 35665:return Y1;case 35666:return K1;case 35674:return J1;case 35675:return Z1;case 35676:return $1;case 5124:case 35670:return Q1;case 35667:case 35671:return ev;case 35668:case 35672:return tv;case 35669:case 35673:return iv;case 5125:return rv;case 36294:return av;case 36295:return nv;case 36296:return sv;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return cv}}var dv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=X1(t.type)}},pv=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uv(t.type)}},fv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Ys=/(\w+)(\])?(\[|\.)?/g;function Nh(e,t){e.seq.push(t),e.map[t.id]=t}function mv(e,t,i){let r=e.name,a=r.length;for(Ys.lastIndex=0;;){let n=Ys.exec(r),s=Ys.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Nh(i,h===void 0?new dv(o,e,t):new pv(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new fv(o),Nh(i,c)),i=c}}}var Nn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);mv(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function kh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var gv=37297,vv=0;function _v(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var zh=new je;function xv(e){et._getMatrix(zh,et.workingColorSpace,e);let t=`mat3( ${zh.elements.map(i=>i.toFixed(4))} )`;switch(et.getTransfer(e)){case On:return[t,"LinearTransferOETF"];case lt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Oh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+_v(e.getShaderSource(t),s)}else return a}function yv(e,t){let i=xv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Mv(e,t){let i;switch(t){case Jp:i="Linear";break;case Zp:i="Reinhard";break;case $p:i="Cineon";break;case Qp:i="ACESFilmic";break;case tf:i="AgX";break;case rf:i="Neutral";break;case ef:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var An=new I;function Sv(){et.getLuminanceCoefficients(An);let e=An.x.toFixed(4),t=An.y.toFixed(4),i=An.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function wv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Ev(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function va(e){return e!==""}function Fh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(e){return e.replace(Tv,Rv)}var Av=new Map;function Rv(e,t){let i=Ge[t];if(i===void 0){let r=Av.get(t);if(r!==void 0)i=Ge[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Fo(i)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(e){return e.replace(Cv,Pv)}function Pv(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Vh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lv(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Cp?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Iv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case $r:case Qr:t="ENVMAP_TYPE_CUBE";break;case Bn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dv(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Qr&&(t="ENVMAP_MODE_REFRACTION"),t}function Uv(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case jh:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case Kp:t="ENVMAP_BLENDING_ADD";break}return t}function Nv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function kv(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Lv(i),h=Iv(i),c=Dv(i),p=Uv(i),u=Nv(i),m=bv(i),g=wv(n),v=a.createProgram(),d,f,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(d=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(va).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(va).join(`
`),f.length>0&&(f+=`
`)):(d=[Vh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),f=[Vh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+p:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Zi?"#define TONE_MAPPING":"",i.toneMapping!==Zi?Ge.tonemapping_pars_fragment:"",i.toneMapping!==Zi?Mv("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Ge.colorspace_pars_fragment,yv("linearToOutputTexel",i.outputColorSpace),Sv(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(va).join(`
`)),s=Fo(s),s=Fh(s,i),s=Bh(s,i),o=Fo(o),o=Fh(o,i),o=Bh(o,i),s=Hh(s),o=Hh(o),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",i.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=w+d+s,b=w+f+o,R=kh(a,a.VERTEX_SHADER,_),A=kh(a,a.FRAGMENT_SHADER,b);a.attachShader(v,R),a.attachShader(v,A),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function E(P){if(e.debug.checkShaderErrors){let O=a.getProgramInfoLog(v)||"",B=a.getShaderInfoLog(R)||"",F=a.getShaderInfoLog(A)||"",Z=O.trim(),U=B.trim(),j=F.trim(),q=!0,Q=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,R,A);else{let ue=Oh(a,R,"vertex"),Ae=Oh(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+ue+`
`+Ae)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(U===""||j==="")&&(Q=!1);Q&&(P.diagnostics={runnable:q,programLog:Z,vertexShader:{log:U,prefix:d},fragmentShader:{log:j,prefix:f}})}a.deleteShader(R),a.deleteShader(A),D=new Nn(a,v),M=Ev(a,v)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let y=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=a.getProgramParameter(v,gv)),y},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=A,this}var zv=0,Ov=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fv(e),t.set(e,i)),i}},Fv=class{constructor(e){this.id=zv++,this.code=e,this.usedTimes=0}};function Bv(e,t,i,r,a,n,s){let o=new Jo,l=new Ov,h=new Set,c=[],p=a.logarithmicDepthBuffer,u=a.vertexTextures,m=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return h.add(M),M===0?"uv":`uv${M}`}function d(M,y,P,O,B){let F=O.fog,Z=B.geometry,U=M.isMeshStandardMaterial?O.environment:null,j=(M.isMeshStandardMaterial?i:t).get(M.envMap||U),q=j&&j.mapping===Bn?j.image.height:null,Q=g[M.type];M.precision!==null&&(m=a.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let ue=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ae=ue!==void 0?ue.length:0,se=0;Z.morphAttributes.position!==void 0&&(se=1),Z.morphAttributes.normal!==void 0&&(se=2),Z.morphAttributes.color!==void 0&&(se=3);let Ie,H,ie,_e;if(Q){let tt=xi[Q];Ie=tt.vertexShader,H=tt.fragmentShader}else Ie=M.vertexShader,H=M.fragmentShader,l.update(M),ie=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);let le=e.getRenderTarget(),ye=e.state.buffers.depth.getReversed(),$=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,Ne=!!M.map,C=!!M.matcap,at=!!j,Be=!!M.aoMap,Ze=!!M.lightMap,Ce=!!M.bumpMap,ct=!!M.normalMap,X=!!M.displacementMap,ee=!!M.emissiveMap,Le=!!M.metalnessMap,ke=!!M.roughnessMap,ze=M.anisotropy>0,T=M.clearcoat>0,x=M.dispersion>0,k=M.iridescence>0,W=M.sheen>0,K=M.transmission>0,Y=ze&&!!M.anisotropyMap,ve=T&&!!M.clearcoatMap,oe=T&&!!M.clearcoatNormalMap,be=T&&!!M.clearcoatRoughnessMap,ge=k&&!!M.iridescenceMap,ae=k&&!!M.iridescenceThicknessMap,pe=W&&!!M.sheenColorMap,De=W&&!!M.sheenRoughnessMap,me=!!M.specularMap,ce=!!M.specularColorMap,Ve=!!M.specularIntensityMap,L=K&&!!M.transmissionMap,de=K&&!!M.thicknessMap,he=!!M.gradientMap,Me=!!M.alphaMap,re=M.alphaTest>0,J=!!M.alphaHash,we=!!M.extensions,Ue=Zi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Ue=e.toneMapping);let _t={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:Ie,fragmentShader:H,defines:M.defines,customVertexShaderID:ie,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:$,instancingColor:$&&B.instanceColor!==null,instancingMorph:$&&B.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ea,alphaToCoverage:!!M.alphaToCoverage,map:Ne,matcap:C,envMap:at,envMapMode:at&&j.mapping,envMapCubeUVHeight:q,aoMap:Be,lightMap:Ze,bumpMap:Ce,normalMap:ct,displacementMap:u&&X,emissiveMap:ee,normalMapObjectSpace:ct&&M.normalMapType===of,normalMapTangentSpace:ct&&M.normalMapType===sf,metalnessMap:Le,roughnessMap:ke,anisotropy:ze,anisotropyMap:Y,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:x,iridescence:k,iridescenceMap:ge,iridescenceThicknessMap:ae,sheen:W,sheenColorMap:pe,sheenRoughnessMap:De,specularMap:me,specularColorMap:ce,specularIntensityMap:Ve,transmission:K,transmissionMap:L,thicknessMap:de,gradientMap:he,opaque:M.transparent===!1&&M.blending===Yr&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:re,alphaHash:J,combine:M.combine,mapUv:Ne&&v(M.map.channel),aoMapUv:Be&&v(M.aoMap.channel),lightMapUv:Ze&&v(M.lightMap.channel),bumpMapUv:Ce&&v(M.bumpMap.channel),normalMapUv:ct&&v(M.normalMap.channel),displacementMapUv:X&&v(M.displacementMap.channel),emissiveMapUv:ee&&v(M.emissiveMap.channel),metalnessMapUv:Le&&v(M.metalnessMap.channel),roughnessMapUv:ke&&v(M.roughnessMap.channel),anisotropyMapUv:Y&&v(M.anisotropyMap.channel),clearcoatMapUv:ve&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:De&&v(M.sheenRoughnessMap.channel),specularMapUv:me&&v(M.specularMap.channel),specularColorMapUv:ce&&v(M.specularColorMap.channel),specularIntensityMapUv:Ve&&v(M.specularIntensityMap.channel),transmissionMapUv:L&&v(M.transmissionMap.channel),thicknessMapUv:de&&v(M.thicknessMap.channel),alphaMapUv:Me&&v(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ct||ze),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Ne||Me),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ye,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:se,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:M.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Ne&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===lt,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rt,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:we&&M.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&M.extensions.multiDraw===!0||Re)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _t.vertexUv1s=h.has(1),_t.vertexUv2s=h.has(2),_t.vertexUv3s=h.has(3),h.clear(),_t}function f(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(w(y,M),_(y,M),y.push(e.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function _(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),y.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let y=g[M.type],P;if(y){let O=xi[y];P=Jf.clone(O.uniforms)}else P=M.uniforms;return P}function R(M,y){let P;for(let O=0,B=c.length;O<B;O++){let F=c[O];if(F.cacheKey===y){P=F,++P.usedTimes;break}}return P===void 0&&(P=new kv(e,y,M,n),c.push(P)),P}function A(M){if(--M.usedTimes===0){let y=c.indexOf(M);c[y]=c[c.length-1],c.pop(),M.destroy()}}function E(M){l.remove(M)}function D(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:b,acquireProgram:R,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:D}}function Hv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Vv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Gh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Wh(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(p,u,m,g,v,d){let f=e[t];return f===void 0?(f={id:p.id,object:p,geometry:u,material:m,groupOrder:g,renderOrder:p.renderOrder,z:v,group:d},e[t]=f):(f.id=p.id,f.object=p,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=p.renderOrder,f.z=v,f.group=d),t++,f}function o(p,u,m,g,v,d){let f=s(p,u,m,g,v,d);m.transmission>0?r.push(f):m.transparent===!0?a.push(f):i.push(f)}function l(p,u,m,g,v,d){let f=s(p,u,m,g,v,d);m.transmission>0?r.unshift(f):m.transparent===!0?a.unshift(f):i.unshift(f)}function h(p,u){i.length>1&&i.sort(p||Vv),r.length>1&&r.sort(u||Gh),a.length>1&&a.sort(u||Gh)}function c(){for(let p=t,u=e.length;p<u;p++){let m=e[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function Gv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Wh,e.set(r,[s])):a>=n.length?(s=new Wh,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new I,color:new Qe};break;case"SpotLight":i={position:new I,direction:new I,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new I,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new I,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":i={color:new Qe,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=i,i}}}function Xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var qv=0;function jv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yv(e){let t=new Wv,i=Xv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new I);let a=new I,n=new ot,s=new ot;function o(h){let c=0,p=0,u=0;for(let M=0;M<9;M++)r.probe[M].set(0,0,0);let m=0,g=0,v=0,d=0,f=0,w=0,_=0,b=0,R=0,A=0,E=0;h.sort(jv);for(let M=0,y=h.length;M<y;M++){let P=h[M],O=P.color,B=P.intensity,F=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=O.r*B,p+=O.g*B,u+=O.b*B;else if(P.isLightProbe){for(let U=0;U<9;U++)r.probe[U].addScaledVector(P.sh.coefficients[U],B);E++}else if(P.isDirectionalLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let j=P.shadow,q=i.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,r.directionalShadow[m]=q,r.directionalShadowMap[m]=Z,r.directionalShadowMatrix[m]=P.shadow.matrix,w++}r.directional[m]=U,m++}else if(P.isSpotLight){let U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(O).multiplyScalar(B),U.distance=F,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,r.spot[v]=U;let j=P.shadow;if(P.map&&(r.spotLightMap[R]=P.map,R++,j.updateMatrices(P),P.castShadow&&A++),r.spotLightMatrix[v]=j.matrix,P.castShadow){let q=i.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,r.spotShadow[v]=q,r.spotShadowMap[v]=Z,b++}v++}else if(P.isRectAreaLight){let U=t.get(P);U.color.copy(O).multiplyScalar(B),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),r.rectArea[d]=U,d++}else if(P.isPointLight){let U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let j=P.shadow,q=i.get(P);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,r.pointShadow[g]=q,r.pointShadowMap[g]=Z,r.pointShadowMatrix[g]=P.shadow.matrix,_++}r.point[g]=U,g++}else if(P.isHemisphereLight){let U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(B),U.groundColor.copy(P.groundColor).multiplyScalar(B),r.hemi[f]=U,f++}}d>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=fe.LTC_FLOAT_1,r.rectAreaLTC2=fe.LTC_FLOAT_2):(r.rectAreaLTC1=fe.LTC_HALF_1,r.rectAreaLTC2=fe.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=p,r.ambient[2]=u;let D=r.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==d||D.hemiLength!==f||D.numDirectionalShadows!==w||D.numPointShadows!==_||D.numSpotShadows!==b||D.numSpotMaps!==R||D.numLightProbes!==E)&&(r.directional.length=m,r.spot.length=v,r.rectArea.length=d,r.point.length=g,r.hemi.length=f,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=_,r.pointShadowMap.length=_,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=_,r.spotLightMatrix.length=b+R-A,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=E,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=d,D.hemiLength=f,D.numDirectionalShadows=w,D.numPointShadows=_,D.numSpotShadows=b,D.numSpotMaps=R,D.numLightProbes=E,r.version=qv++)}function l(h,c){let p=0,u=0,m=0,g=0,v=0,d=c.matrixWorldInverse;for(let f=0,w=h.length;f<w;f++){let _=h[f];if(_.isDirectionalLight){let b=r.directional[p];b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(d),p++}else if(_.isSpotLight){let b=r.spot[m];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),b.direction.setFromMatrixPosition(_.matrixWorld),a.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let b=r.rectArea[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),s.identity(),n.copy(_.matrixWorld),n.premultiply(d),s.extractRotation(n),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){let b=r.point[u];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(d),u++}else if(_.isHemisphereLight){let b=r.hemi[v];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:r}}function Xh(e){let t=new Yv(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Kv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Xh(e),t.set(a,[o])):n>=s.length?(o=new Xh(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $v(e,t,i){let r=new Wn,a=new nt,n=new nt,s=new ht,o=new Qo({depthPacking:nf}),l=new sm,h={},c=i.maxTextureSize,p={[$i]:Ft,[Ft]:$i,[Rt]:Rt},u=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:Jv,fragmentShader:Zv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new ei;g.setAttribute("position",new Et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Tt(g,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let f=this.type;this.render=function(A,E,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||A.length===0)return;let M=e.getRenderTarget(),y=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Mi),O.buffers.depth.getReversed()?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let B=f!==Ui&&this.type===Ui,F=f===Ui&&this.type!==Ui;for(let Z=0,U=A.length;Z<U;Z++){let j=A[Z],q=j.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);let Q=q.getFrameExtents();if(a.multiply(Q),n.copy(q.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Q.x),a.x=n.x*Q.x,q.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Q.y),a.y=n.y*Q.y,q.mapSize.y=n.y)),q.map===null||B===!0||F===!0){let Ae=this.type!==Ui?{minFilter:Pt,magFilter:Pt}:{};q.map!==null&&q.map.dispose(),q.map=new Bt(a.x,a.y,Ae),q.map.texture.name=j.name+".shadowMap",q.camera.updateProjectionMatrix()}e.setRenderTarget(q.map),e.clear();let ue=q.getViewportCount();for(let Ae=0;Ae<ue;Ae++){let se=q.getViewport(Ae);s.set(n.x*se.x,n.y*se.y,n.x*se.z,n.y*se.w),O.viewport(s),q.updateMatrices(j,Ae),r=q.getFrustum(),b(E,D,q.camera,j,this.type)}q.isPointLightShadow!==!0&&this.type===Ui&&w(q,D),q.needsUpdate=!1}f=this.type,d.needsUpdate=!1,e.setRenderTarget(M,y,P)};function w(A,E){let D=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bt(a.x,a.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(E,null,D,u,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(E,null,D,m,v,null)}function _(A,E,D,M){let y=null,P=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=D.isPointLight===!0?l:o,e.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let O=y.uuid,B=E.uuid,F=h[O];F===void 0&&(F={},h[O]=F);let Z=F[B];Z===void 0&&(Z=y.clone(),F[B]=Z,E.addEventListener("dispose",R)),y=Z}if(y.visible=E.visible,y.wireframe=E.wireframe,M===Ui?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:p[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let O=e.properties.get(y);O.light=D}return y}function b(A,E,D,M,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Ui)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let O=t.update(A),B=A.material;if(Array.isArray(B)){let F=O.groups;for(let Z=0,U=F.length;Z<U;Z++){let j=F[Z],q=B[j.materialIndex];if(q&&q.visible){let Q=_(A,q,M,y);A.onBeforeShadow(e,A,E,D,O,Q,j),e.renderBufferDirect(D,null,O,Q,A,j),A.onAfterShadow(e,A,E,D,O,Q,j)}}}else if(B.visible){let F=_(A,B,M,y);A.onBeforeShadow(e,A,E,D,O,F,null),e.renderBufferDirect(D,null,O,F,A,null),A.onAfterShadow(e,A,E,D,O,F,null)}}let P=A.children;for(let O=0,B=P.length;O<B;O++)b(P[O],E,D,M,y)}function R(A){A.target.removeEventListener("dispose",R);for(let E in h){let D=h[E],M=A.target.uuid;M in D&&(D[M].dispose(),delete D[M])}}}var Qv={[Zs]:$s,[Qs]:io,[eo]:ro,[Zr]:to,[$s]:Zs,[io]:Qs,[ro]:eo,[to]:Zr};function e_(e,t){function i(){let L=!1,de=new ht,he=null,Me=new ht(0,0,0,0);return{setMask:function(re){he!==re&&!L&&(e.colorMask(re,re,re,re),he=re)},setLocked:function(re){L=re},setClear:function(re,J,we,Ue,_t){_t===!0&&(re*=Ue,J*=Ue,we*=Ue),de.set(re,J,we,Ue),Me.equals(de)===!1&&(e.clearColor(re,J,we,Ue),Me.copy(de))},reset:function(){L=!1,he=null,Me.set(-1,0,0,0)}}}function r(){let L=!1,de=!1,he=null,Me=null,re=null;return{setReversed:function(J){if(de!==J){let we=t.get("EXT_clip_control");J?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),de=J;let Ue=re;re=null,this.setClear(Ue)}},getReversed:function(){return de},setTest:function(J){J?le(e.DEPTH_TEST):ye(e.DEPTH_TEST)},setMask:function(J){he!==J&&!L&&(e.depthMask(J),he=J)},setFunc:function(J){if(de&&(J=Qv[J]),Me!==J){switch(J){case Zs:e.depthFunc(e.NEVER);break;case $s:e.depthFunc(e.ALWAYS);break;case Qs:e.depthFunc(e.LESS);break;case Zr:e.depthFunc(e.LEQUAL);break;case eo:e.depthFunc(e.EQUAL);break;case to:e.depthFunc(e.GEQUAL);break;case io:e.depthFunc(e.GREATER);break;case ro:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Me=J}},setLocked:function(J){L=J},setClear:function(J){re!==J&&(de&&(J=1-J),e.clearDepth(J),re=J)},reset:function(){L=!1,he=null,Me=null,re=null,de=!1}}}function a(){let L=!1,de=null,he=null,Me=null,re=null,J=null,we=null,Ue=null,_t=null;return{setTest:function(tt){L||(tt?le(e.STENCIL_TEST):ye(e.STENCIL_TEST))},setMask:function(tt){de!==tt&&!L&&(e.stencilMask(tt),de=tt)},setFunc:function(tt,Kt,jt){(he!==tt||Me!==Kt||re!==jt)&&(e.stencilFunc(tt,Kt,jt),he=tt,Me=Kt,re=jt)},setOp:function(tt,Kt,jt){(J!==tt||we!==Kt||Ue!==jt)&&(e.stencilOp(tt,Kt,jt),J=tt,we=Kt,Ue=jt)},setLocked:function(tt){L=tt},setClear:function(tt){_t!==tt&&(e.clearStencil(tt),_t=tt)},reset:function(){L=!1,de=null,he=null,Me=null,re=null,J=null,we=null,Ue=null,_t=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},p={},u=new WeakMap,m=[],g=null,v=!1,d=null,f=null,w=null,_=null,b=null,R=null,A=null,E=new Qe(0,0,0),D=0,M=!1,y=null,P=null,O=null,B=null,F=null,Z=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,j=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=j>=2);let Q=null,ue={},Ae=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),Ie=new ht().fromArray(Ae),H=new ht().fromArray(se);function ie(L,de,he,Me){let re=new Uint8Array(4),J=e.createTexture();e.bindTexture(L,J),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let we=0;we<he;we++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(de,0,e.RGBA,1,1,Me,0,e.RGBA,e.UNSIGNED_BYTE,re):e.texImage2D(de+we,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return J}let _e={};_e[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),_e[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),_e[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(e.DEPTH_TEST),s.setFunc(Zr),Ce(!1),ct(Xl),le(e.CULL_FACE),Be(Mi);function le(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function ye(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function $(L,de){return p[L]!==de?(e.bindFramebuffer(L,de),p[L]=de,L===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=de),L===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=de),!0):!1}function Re(L,de){let he=m,Me=!1;if(L){he=u.get(de),he===void 0&&(he=[],u.set(de,he));let re=L.textures;if(he.length!==re.length||he[0]!==e.COLOR_ATTACHMENT0){for(let J=0,we=re.length;J<we;J++)he[J]=e.COLOR_ATTACHMENT0+J;he.length=re.length,Me=!0}}else he[0]!==e.BACK&&(he[0]=e.BACK,Me=!0);Me&&e.drawBuffers(he)}function Ne(L){return g!==L?(e.useProgram(L),g=L,!0):!1}let C={[mr]:e.FUNC_ADD,[Lp]:e.FUNC_SUBTRACT,[Ip]:e.FUNC_REVERSE_SUBTRACT};C[Dp]=e.MIN,C[Up]=e.MAX;let at={[Np]:e.ZERO,[kp]:e.ONE,[zp]:e.SRC_COLOR,[Ks]:e.SRC_ALPHA,[Gp]:e.SRC_ALPHA_SATURATE,[Hp]:e.DST_COLOR,[Fp]:e.DST_ALPHA,[Op]:e.ONE_MINUS_SRC_COLOR,[Js]:e.ONE_MINUS_SRC_ALPHA,[Vp]:e.ONE_MINUS_DST_COLOR,[Bp]:e.ONE_MINUS_DST_ALPHA,[Wp]:e.CONSTANT_COLOR,[Xp]:e.ONE_MINUS_CONSTANT_COLOR,[qp]:e.CONSTANT_ALPHA,[jp]:e.ONE_MINUS_CONSTANT_ALPHA};function Be(L,de,he,Me,re,J,we,Ue,_t,tt){if(L===Mi){v===!0&&(ye(e.BLEND),v=!1);return}if(v===!1&&(le(e.BLEND),v=!0),L!==Pp){if(L!==d||tt!==M){if((f!==mr||b!==mr)&&(e.blendEquation(e.FUNC_ADD),f=mr,b=mr),tt)switch(L){case Yr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kn:e.blendFunc(e.ONE,e.ONE);break;case ql:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Yr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case kn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,_=null,R=null,A=null,E.set(0,0,0),D=0,d=L,M=tt}return}re=re||de,J=J||he,we=we||Me,(de!==f||re!==b)&&(e.blendEquationSeparate(C[de],C[re]),f=de,b=re),(he!==w||Me!==_||J!==R||we!==A)&&(e.blendFuncSeparate(at[he],at[Me],at[J],at[we]),w=he,_=Me,R=J,A=we),(Ue.equals(E)===!1||_t!==D)&&(e.blendColor(Ue.r,Ue.g,Ue.b,_t),E.copy(Ue),D=_t),d=L,M=!1}function Ze(L,de){L.side===Rt?ye(e.CULL_FACE):le(e.CULL_FACE);let he=L.side===Ft;de&&(he=!he),Ce(he),L.blending===Yr&&L.transparent===!1?Be(Mi):Be(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let Me=L.stencilWrite;o.setTest(Me),Me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(L){y!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),y=L)}function ct(L){L!==Ap?(le(e.CULL_FACE),L!==P&&(L===Xl?e.cullFace(e.BACK):L===Rp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ye(e.CULL_FACE),P=L}function X(L){L!==O&&(U&&e.lineWidth(L),O=L)}function ee(L,de,he){L?(le(e.POLYGON_OFFSET_FILL),(B!==de||F!==he)&&(e.polygonOffset(de,he),B=de,F=he)):ye(e.POLYGON_OFFSET_FILL)}function Le(L){L?le(e.SCISSOR_TEST):ye(e.SCISSOR_TEST)}function ke(L){L===void 0&&(L=e.TEXTURE0+Z-1),Q!==L&&(e.activeTexture(L),Q=L)}function ze(L,de,he){he===void 0&&(Q===null?he=e.TEXTURE0+Z-1:he=Q);let Me=ue[he];Me===void 0&&(Me={type:void 0,texture:void 0},ue[he]=Me),(Me.type!==L||Me.texture!==de)&&(Q!==he&&(e.activeTexture(he),Q=he),e.bindTexture(L,de||_e[L]),Me.type=L,Me.texture=de)}function T(){let L=ue[Q];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(L){Ie.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),Ie.copy(L))}function De(L){H.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),H.copy(L))}function me(L,de){let he=h.get(de);he===void 0&&(he=new WeakMap,h.set(de,he));let Me=he.get(L);Me===void 0&&(Me=e.getUniformBlockIndex(de,L.name),he.set(L,Me))}function ce(L,de){let he=h.get(de).get(L);l.get(de)!==he&&(e.uniformBlockBinding(de,he,L.__bindingPointIndex),l.set(de,he))}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},Q=null,ue={},p={},u=new WeakMap,m=[],g=null,v=!1,d=null,f=null,w=null,_=null,b=null,R=null,A=null,E=new Qe(0,0,0),D=0,M=!1,y=null,P=null,O=null,B=null,F=null,Ie.set(0,0,e.canvas.width,e.canvas.height),H.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:le,disable:ye,bindFramebuffer:$,drawBuffers:Re,useProgram:Ne,setBlending:Be,setMaterial:Ze,setFlipSided:Ce,setCullFace:ct,setLineWidth:X,setPolygonOffset:ee,setScissorTest:Le,activeTexture:ke,bindTexture:ze,unbindTexture:T,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:ge,texImage3D:ae,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:oe,texStorage3D:be,texSubImage2D:W,texSubImage3D:K,compressedTexSubImage2D:Y,compressedTexSubImage3D:ve,scissor:pe,viewport:De,reset:Ve}}function t_(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new nt,c=new WeakMap,p,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,x){return m?new OffscreenCanvas(T,x):Ea("canvas")}function v(T,x,k){let W=1,K=ze(T);if((K.width>k||K.height>k)&&(W=k/Math.max(K.width,K.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(W*K.width),ve=Math.floor(W*K.height);p===void 0&&(p=g(Y,ve));let oe=x?g(Y,ve):p;return oe.width=Y,oe.height=ve,oe.getContext("2d").drawImage(T,0,0,Y,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+ve+")."),oe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function d(T){return T.generateMipmaps}function f(T){e.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?e.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function _(T,x,k,W,K=!1){if(T!==null){if(e[T]!==void 0)return e[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=x;if(x===e.RED&&(k===e.FLOAT&&(Y=e.R32F),k===e.HALF_FLOAT&&(Y=e.R16F),k===e.UNSIGNED_BYTE&&(Y=e.R8)),x===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(Y=e.R8UI),k===e.UNSIGNED_SHORT&&(Y=e.R16UI),k===e.UNSIGNED_INT&&(Y=e.R32UI),k===e.BYTE&&(Y=e.R8I),k===e.SHORT&&(Y=e.R16I),k===e.INT&&(Y=e.R32I)),x===e.RG&&(k===e.FLOAT&&(Y=e.RG32F),k===e.HALF_FLOAT&&(Y=e.RG16F),k===e.UNSIGNED_BYTE&&(Y=e.RG8)),x===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(Y=e.RG8UI),k===e.UNSIGNED_SHORT&&(Y=e.RG16UI),k===e.UNSIGNED_INT&&(Y=e.RG32UI),k===e.BYTE&&(Y=e.RG8I),k===e.SHORT&&(Y=e.RG16I),k===e.INT&&(Y=e.RG32I)),x===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),k===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),k===e.UNSIGNED_INT&&(Y=e.RGB32UI),k===e.BYTE&&(Y=e.RGB8I),k===e.SHORT&&(Y=e.RGB16I),k===e.INT&&(Y=e.RGB32I)),x===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),k===e.UNSIGNED_INT&&(Y=e.RGBA32UI),k===e.BYTE&&(Y=e.RGBA8I),k===e.SHORT&&(Y=e.RGBA16I),k===e.INT&&(Y=e.RGBA32I)),x===e.RGB&&k===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),x===e.RGBA){let ve=K?On:et.getTransfer(W);k===e.FLOAT&&(Y=e.RGBA32F),k===e.HALF_FLOAT&&(Y=e.RGBA16F),k===e.UNSIGNED_BYTE&&(Y=ve===lt?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function b(T,x){let k;return T?x===null||x===vi||x===Ma?k=e.DEPTH24_STENCIL8:x===ki?k=e.DEPTH32F_STENCIL8:x===ya&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===vi||x===Ma?k=e.DEPTH_COMPONENT24:x===ki?k=e.DEPTH_COMPONENT32F:x===ya&&(k=e.DEPTH_COMPONENT16),k}function R(T,x){return d(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pt&&T.minFilter!==bt?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function A(T){let x=T.target;x.removeEventListener("dispose",A),D(x),x.isVideoTexture&&c.delete(x)}function E(T){let x=T.target;x.removeEventListener("dispose",E),y(x)}function D(T){let x=r.get(T);if(x.__webglInit===void 0)return;let k=T.source,W=u.get(k);if(W){let K=W[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(T),Object.keys(W).length===0&&u.delete(k)}r.remove(T)}function M(T){let x=r.get(T);e.deleteTexture(x.__webglTexture);let k=T.source,W=u.get(k);delete W[x.__cacheKey],s.memory.textures--}function y(T){let x=r.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),r.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(x.__webglFramebuffer[W]))for(let K=0;K<x.__webglFramebuffer[W].length;K++)e.deleteFramebuffer(x.__webglFramebuffer[W][K]);else e.deleteFramebuffer(x.__webglFramebuffer[W]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[W])}else{if(Array.isArray(x.__webglFramebuffer))for(let W=0;W<x.__webglFramebuffer.length;W++)e.deleteFramebuffer(x.__webglFramebuffer[W]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let W=0;W<x.__webglColorRenderbuffer.length;W++)x.__webglColorRenderbuffer[W]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[W]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=T.textures;for(let W=0,K=k.length;W<K;W++){let Y=r.get(k[W]);Y.__webglTexture&&(e.deleteTexture(Y.__webglTexture),s.memory.textures--),r.remove(k[W])}r.remove(T)}let P=0;function O(){P=0}function B(){let T=P;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),P+=1,T}function F(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Z(T,x){let k=r.get(T);if(T.isVideoTexture&&Le(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let W=T.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(k,T,x);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+x)}function U(T,x){let k=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){_e(k,T,x);return}i.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+x)}function j(T,x){let k=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){_e(k,T,x);return}i.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+x)}function q(T,x){let k=r.get(T);if(T.version>0&&k.__version!==T.version){le(k,T,x);return}i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+x)}let Q={[_r]:e.REPEAT,[vr]:e.CLAMP_TO_EDGE,[so]:e.MIRRORED_REPEAT},ue={[Pt]:e.NEAREST,[af]:e.NEAREST_MIPMAP_NEAREST,[an]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[_s]:e.LINEAR_MIPMAP_NEAREST,[Ot]:e.LINEAR_MIPMAP_LINEAR},Ae={[lf]:e.NEVER,[ff]:e.ALWAYS,[hf]:e.LESS,[ic]:e.LEQUAL,[cf]:e.EQUAL,[pf]:e.GEQUAL,[uf]:e.GREATER,[df]:e.NOTEQUAL};function se(T,x){if(x.type===ki&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===bt||x.magFilter===_s||x.magFilter===an||x.magFilter===Ot||x.minFilter===bt||x.minFilter===_s||x.minFilter===an||x.minFilter===Ot)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(T,e.TEXTURE_WRAP_S,Q[x.wrapS]),e.texParameteri(T,e.TEXTURE_WRAP_T,Q[x.wrapT]),(T===e.TEXTURE_3D||T===e.TEXTURE_2D_ARRAY)&&e.texParameteri(T,e.TEXTURE_WRAP_R,Q[x.wrapR]),e.texParameteri(T,e.TEXTURE_MAG_FILTER,ue[x.magFilter]),e.texParameteri(T,e.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(e.texParameteri(T,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(T,e.TEXTURE_COMPARE_FUNC,Ae[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pt||x.minFilter!==an&&x.minFilter!==Ot||x.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function Ie(T,x){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",A));let W=x.source,K=u.get(W);K===void 0&&(K={},u.set(W,K));let Y=F(x);if(Y!==T.__cacheKey){K[Y]===void 0&&(K[Y]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,k=!0),K[Y].usedTimes++;let ve=K[T.__cacheKey];ve!==void 0&&(K[T.__cacheKey].usedTimes--,ve.usedTimes===0&&M(x)),T.__cacheKey=Y,T.__webglTexture=K[Y].texture}return k}function H(T,x,k){return Math.floor(Math.floor(T/k)/x)}function ie(T,x,k,W){let K=T.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,k,W,x.data);else{K.sort((ge,ae)=>ge.start-ae.start);let Y=0;for(let ge=1;ge<K.length;ge++){let ae=K[Y],pe=K[ge],De=ae.start+ae.count,me=H(pe.start,x.width,4),ce=H(ae.start,x.width,4);pe.start<=De+1&&me===ce&&H(pe.start+pe.count-1,x.width,4)===me?ae.count=Math.max(ae.count,pe.start+pe.count-ae.start):(++Y,K[Y]=pe)}K.length=Y+1;let ve=e.getParameter(e.UNPACK_ROW_LENGTH),oe=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let ge=0,ae=K.length;ge<ae;ge++){let pe=K[ge],De=Math.floor(pe.start/4),me=Math.ceil(pe.count/4),ce=De%x.width,Ve=Math.floor(De/x.width),L=me;e.pixelStorei(e.UNPACK_SKIP_PIXELS,ce),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ve),i.texSubImage2D(e.TEXTURE_2D,0,ce,Ve,L,1,k,W,x.data)}T.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ve),e.pixelStorei(e.UNPACK_SKIP_PIXELS,oe),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function _e(T,x,k){let W=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(W=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(W=e.TEXTURE_3D);let K=Ie(T,x),Y=x.source;i.bindTexture(W,T.__webglTexture,e.TEXTURE0+k);let ve=r.get(Y);if(Y.version!==ve.__version||K===!0){i.activeTexture(e.TEXTURE0+k);let oe=et.getPrimaries(et.workingColorSpace),be=x.colorSpace===Ji?null:et.getPrimaries(x.colorSpace),ge=x.colorSpace===Ji||oe===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let ae=v(x.image,!1,a.maxTextureSize);ae=ke(x,ae);let pe=n.convert(x.format,x.colorSpace),De=n.convert(x.type),me=_(x.internalFormat,pe,De,x.colorSpace,x.isVideoTexture);se(W,x);let ce,Ve=x.mipmaps,L=x.isVideoTexture!==!0,de=ve.__version===void 0||K===!0,he=Y.dataReady,Me=R(x,ae);if(x.isDepthTexture)me=b(x.format===ba,x.type),de&&(L?i.texStorage2D(e.TEXTURE_2D,1,me,ae.width,ae.height):i.texImage2D(e.TEXTURE_2D,0,me,ae.width,ae.height,0,pe,De,null));else if(x.isDataTexture)if(Ve.length>0){L&&de&&i.texStorage2D(e.TEXTURE_2D,Me,me,Ve[0].width,Ve[0].height);for(let re=0,J=Ve.length;re<J;re++)ce=Ve[re],L?he&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,ce.width,ce.height,pe,De,ce.data):i.texImage2D(e.TEXTURE_2D,re,me,ce.width,ce.height,0,pe,De,ce.data);x.generateMipmaps=!1}else L?(de&&i.texStorage2D(e.TEXTURE_2D,Me,me,ae.width,ae.height),he&&ie(x,ae,pe,De)):i.texImage2D(e.TEXTURE_2D,0,me,ae.width,ae.height,0,pe,De,ae.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,me,Ve[0].width,Ve[0].height,ae.depth);for(let re=0,J=Ve.length;re<J;re++)if(ce=Ve[re],x.format!==gi)if(pe!==null)if(L){if(he)if(x.layerUpdates.size>0){let we=Mh(ce.width,ce.height,x.format,x.type);for(let Ue of x.layerUpdates){let _t=ce.data.subarray(Ue*we/ce.data.BYTES_PER_ELEMENT,(Ue+1)*we/ce.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,Ue,ce.width,ce.height,1,pe,_t)}x.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,ce.width,ce.height,ae.depth,pe,ce.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,me,ce.width,ce.height,ae.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?he&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,ce.width,ce.height,ae.depth,pe,De,ce.data):i.texImage3D(e.TEXTURE_2D_ARRAY,re,me,ce.width,ce.height,ae.depth,0,pe,De,ce.data)}else{L&&de&&i.texStorage2D(e.TEXTURE_2D,Me,me,Ve[0].width,Ve[0].height);for(let re=0,J=Ve.length;re<J;re++)ce=Ve[re],x.format!==gi?pe!==null?L?he&&i.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,ce.width,ce.height,pe,ce.data):i.compressedTexImage2D(e.TEXTURE_2D,re,me,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?he&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,ce.width,ce.height,pe,De,ce.data):i.texImage2D(e.TEXTURE_2D,re,me,ce.width,ce.height,0,pe,De,ce.data)}else if(x.isDataArrayTexture)if(L){if(de&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Me,me,ae.width,ae.height,ae.depth),he)if(x.layerUpdates.size>0){let re=Mh(ae.width,ae.height,x.format,x.type);for(let J of x.layerUpdates){let we=ae.data.subarray(J*re/ae.data.BYTES_PER_ELEMENT,(J+1)*re/ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,J,ae.width,ae.height,1,pe,De,we)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,pe,De,ae.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,me,ae.width,ae.height,ae.depth,0,pe,De,ae.data);else if(x.isData3DTexture)L?(de&&i.texStorage3D(e.TEXTURE_3D,Me,me,ae.width,ae.height,ae.depth),he&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,pe,De,ae.data)):i.texImage3D(e.TEXTURE_3D,0,me,ae.width,ae.height,ae.depth,0,pe,De,ae.data);else if(x.isFramebufferTexture){if(de)if(L)i.texStorage2D(e.TEXTURE_2D,Me,me,ae.width,ae.height);else{let re=ae.width,J=ae.height;for(let we=0;we<Me;we++)i.texImage2D(e.TEXTURE_2D,we,me,re,J,0,pe,De,null),re>>=1,J>>=1}}else if(Ve.length>0){if(L&&de){let re=ze(Ve[0]);i.texStorage2D(e.TEXTURE_2D,Me,me,re.width,re.height)}for(let re=0,J=Ve.length;re<J;re++)ce=Ve[re],L?he&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,pe,De,ce):i.texImage2D(e.TEXTURE_2D,re,me,pe,De,ce);x.generateMipmaps=!1}else if(L){if(de){let re=ze(ae);i.texStorage2D(e.TEXTURE_2D,Me,me,re.width,re.height)}he&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,pe,De,ae)}else i.texImage2D(e.TEXTURE_2D,0,me,pe,De,ae);d(x)&&f(W),ve.__version=Y.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function le(T,x,k){if(x.image.length!==6)return;let W=Ie(T,x),K=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,T.__webglTexture,e.TEXTURE0+k);let Y=r.get(K);if(K.version!==Y.__version||W===!0){i.activeTexture(e.TEXTURE0+k);let ve=et.getPrimaries(et.workingColorSpace),oe=x.colorSpace===Ji?null:et.getPrimaries(x.colorSpace),be=x.colorSpace===Ji||ve===oe?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ge=x.isCompressedTexture||x.image[0].isCompressedTexture,ae=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!ge&&!ae?pe[J]=v(x.image[J],!0,a.maxCubemapSize):pe[J]=ae?x.image[J].image:x.image[J],pe[J]=ke(x,pe[J]);let De=pe[0],me=n.convert(x.format,x.colorSpace),ce=n.convert(x.type),Ve=_(x.internalFormat,me,ce,x.colorSpace),L=x.isVideoTexture!==!0,de=Y.__version===void 0||W===!0,he=K.dataReady,Me=R(x,De);se(e.TEXTURE_CUBE_MAP,x);let re;if(ge){L&&de&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Ve,De.width,De.height);for(let J=0;J<6;J++){re=pe[J].mipmaps;for(let we=0;we<re.length;we++){let Ue=re[we];x.format!==gi?me!==null?L?he&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,Ue.width,Ue.height,me,Ue.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ve,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,Ue.width,Ue.height,me,ce,Ue.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ve,Ue.width,Ue.height,0,me,ce,Ue.data)}}}else{if(re=x.mipmaps,L&&de){re.length>0&&Me++;let J=ze(pe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Me,Ve,J.width,J.height)}for(let J=0;J<6;J++)if(ae){L?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,me,ce,pe[J].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,pe[J].width,pe[J].height,0,me,ce,pe[J].data);for(let we=0;we<re.length;we++){let Ue=re[we].image[J].image;L?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,Ue.width,Ue.height,me,ce,Ue.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ve,Ue.width,Ue.height,0,me,ce,Ue.data)}}else{L?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,me,ce,pe[J]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ve,me,ce,pe[J]);for(let we=0;we<re.length;we++){let Ue=re[we];L?he&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,me,ce,Ue.image[J]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ve,me,ce,Ue.image[J])}}}d(x)&&f(e.TEXTURE_CUBE_MAP),Y.__version=K.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function ye(T,x,k,W,K,Y){let ve=n.convert(k.format,k.colorSpace),oe=n.convert(k.type),be=_(k.internalFormat,ve,oe,k.colorSpace),ge=r.get(x),ae=r.get(k);if(ae.__renderTarget=x,!ge.__hasExternalTextures){let pe=Math.max(1,x.width>>Y),De=Math.max(1,x.height>>Y);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,Y,be,pe,De,x.depth,0,ve,oe,null):i.texImage2D(K,Y,be,pe,De,0,ve,oe,null)}i.bindFramebuffer(e.FRAMEBUFFER,T),ee(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,W,K,ae.__webglTexture,0,X(x)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,W,K,ae.__webglTexture,Y),i.bindFramebuffer(e.FRAMEBUFFER,null)}function $(T,x,k){if(e.bindRenderbuffer(e.RENDERBUFFER,T),x.depthBuffer){let W=x.depthTexture,K=W&&W.isDepthTexture?W.type:null,Y=b(x.stencilBuffer,K),ve=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,oe=X(x);ee(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe,Y,x.width,x.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe,Y,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,Y,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ve,e.RENDERBUFFER,T)}else{let W=x.textures;for(let K=0;K<W.length;K++){let Y=W[K],ve=n.convert(Y.format,Y.colorSpace),oe=n.convert(Y.type),be=_(Y.internalFormat,ve,oe,Y.colorSpace),ge=X(x);k&&ee(x)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge,be,x.width,x.height):ee(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge,be,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,be,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Re(T,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=r.get(x.depthTexture);k.__renderTarget=x,(!k.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Z(x.depthTexture,0);let W=k.__webglTexture,K=X(x);if(x.depthTexture.format===Sa)ee(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,W,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,W,0);else if(x.depthTexture.format===ba)ee(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,W,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,W,0);else throw new Error("Unknown depthTexture format")}function Ne(T){let x=r.get(T),k=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let W=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),W){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,W.removeEventListener("dispose",K)};W.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=W}if(T.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let W=T.texture.mipmaps;W&&W.length>0?Re(x.__webglFramebuffer[0],T):Re(x.__webglFramebuffer,T)}else if(k){x.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[W]),x.__webglDepthbuffer[W]===void 0)x.__webglDepthbuffer[W]=e.createRenderbuffer(),$(x.__webglDepthbuffer[W],T,!1);else{let K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[W];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,Y)}}else{let W=T.texture.mipmaps;if(W&&W.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),$(x.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,Y)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function C(T,x,k){let W=r.get(T);x!==void 0&&ye(W.__webglFramebuffer,T,T.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&Ne(T)}function at(T){let x=T.texture,k=r.get(T),W=r.get(x);T.addEventListener("dispose",E);let K=T.textures,Y=T.isWebGLCubeRenderTarget===!0,ve=K.length>1;if(ve||(W.__webglTexture===void 0&&(W.__webglTexture=e.createTexture()),W.__version=x.version,s.memory.textures++),Y){k.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[oe]=[];for(let be=0;be<x.mipmaps.length;be++)k.__webglFramebuffer[oe][be]=e.createFramebuffer()}else k.__webglFramebuffer[oe]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let oe=0;oe<x.mipmaps.length;oe++)k.__webglFramebuffer[oe]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(ve)for(let oe=0,be=K.length;oe<be;oe++){let ge=r.get(K[oe]);ge.__webglTexture===void 0&&(ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(T.samples>0&&ee(T)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let oe=0;oe<K.length;oe++){let be=K[oe];k.__webglColorRenderbuffer[oe]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[oe]);let ge=n.convert(be.format,be.colorSpace),ae=n.convert(be.type),pe=_(be.internalFormat,ge,ae,be.colorSpace,T.isXRRenderTarget===!0),De=X(T);e.renderbufferStorageMultisample(e.RENDERBUFFER,De,pe,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+oe,e.RENDERBUFFER,k.__webglColorRenderbuffer[oe])}e.bindRenderbuffer(e.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),$(k.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){i.bindTexture(e.TEXTURE_CUBE_MAP,W.__webglTexture),se(e.TEXTURE_CUBE_MAP,x);for(let oe=0;oe<6;oe++)if(x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)ye(k.__webglFramebuffer[oe][be],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else ye(k.__webglFramebuffer[oe],T,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);d(x)&&f(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ve){for(let oe=0,be=K.length;oe<be;oe++){let ge=K[oe],ae=r.get(ge),pe=e.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(pe=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(pe,ae.__webglTexture),se(pe,ge),ye(k.__webglFramebuffer,T,ge,e.COLOR_ATTACHMENT0+oe,pe,0),d(ge)&&f(pe)}i.unbindTexture()}else{let oe=e.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(oe=T.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(oe,W.__webglTexture),se(oe,x),x.mipmaps&&x.mipmaps.length>0)for(let be=0;be<x.mipmaps.length;be++)ye(k.__webglFramebuffer[be],T,x,e.COLOR_ATTACHMENT0,oe,be);else ye(k.__webglFramebuffer,T,x,e.COLOR_ATTACHMENT0,oe,0);d(x)&&f(oe),i.unbindTexture()}T.depthBuffer&&Ne(T)}function Be(T){let x=T.textures;for(let k=0,W=x.length;k<W;k++){let K=x[k];if(d(K)){let Y=w(T),ve=r.get(K).__webglTexture;i.bindTexture(Y,ve),f(Y),i.unbindTexture()}}}let Ze=[],Ce=[];function ct(T){if(T.samples>0){if(ee(T)===!1){let x=T.textures,k=T.width,W=T.height,K=e.COLOR_BUFFER_BIT,Y=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=r.get(T),oe=x.length>1;if(oe)for(let ge=0;ge<x.length;ge++)i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let be=T.texture.mipmaps;be&&be.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ge=0;ge<x.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),oe){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let ae=r.get(x[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ae,0)}e.blitFramebuffer(0,0,k,W,0,0,k,W,K,e.NEAREST),l===!0&&(Ze.length=0,Ce.length=0,Ze.push(e.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ze.push(Y),Ce.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),oe)for(let ge=0;ge<x.length;ge++){i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,ve.__webglColorRenderbuffer[ge]);let ae=r.get(x[ge]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ve.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,ae,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let x=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function X(T){return Math.min(a.maxSamples,T.samples)}function ee(T){let x=r.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Le(T){let x=s.render.frame;c.get(T)!==x&&(c.set(T,x),T.update())}function ke(T,x){let k=T.colorSpace,W=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==ea&&k!==Ji&&(et.getTransfer(k)===lt?(W!==gi||K!==Bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function ze(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=B,this.resetTextureUnits=O,this.setTexture2D=Z,this.setTexture2DArray=U,this.setTexture3D=j,this.setTextureCube=q,this.rebindTextures=C,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ee}function i_(e,t){function i(r,a=Ji){let n,s=et.getTransfer(a);if(r===Bi)return e.UNSIGNED_BYTE;if(r===Ho)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Vo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Zh)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Kh)return e.BYTE;if(r===Jh)return e.SHORT;if(r===ya)return e.UNSIGNED_SHORT;if(r===Bo)return e.INT;if(r===vi)return e.UNSIGNED_INT;if(r===ki)return e.FLOAT;if(r===Ta)return e.HALF_FLOAT;if(r===$h)return e.ALPHA;if(r===Qh)return e.RGB;if(r===gi)return e.RGBA;if(r===Sa)return e.DEPTH_COMPONENT;if(r===ba)return e.DEPTH_STENCIL;if(r===Aa)return e.RED;if(r===Go)return e.RED_INTEGER;if(r===ec)return e.RG;if(r===Wo)return e.RG_INTEGER;if(r===Xo)return e.RGBA_INTEGER;if(r===Rn||r===Cn||r===Pn||r===Ln)if(s===lt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Rn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Pn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ln)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Rn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Pn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ln)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===oo||r===lo||r===ho||r===co)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===oo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===lo)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ho)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===co)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uo||r===po||r===fo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===uo||r===po)return s===lt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===fo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mo||r===go||r===vo||r===_o||r===xo||r===yo||r===Mo||r===So||r===bo||r===wo||r===Eo||r===To||r===Ao||r===Ro)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===mo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===go)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_o)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===xo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===So)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===bo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Eo)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===To)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ao)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ro)return s===lt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===In||r===Co||r===Po)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===In)return s===lt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Co)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Po)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===tc||r===Lo||r===Io||r===Do)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===In)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Lo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Io)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Do)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ma?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Nc=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,n_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Nc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pt({vertexShader:r_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new er(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},s_=class extends ia{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,p=null,u=null,m=null,g=new n_,v={},d=t.getContextAttributes(),f=null,w=null,_=[],b=[],R=new nt,A=null,E=new Ct;E.viewport=new ht;let D=new Ct;D.viewport=new ht;let M=[E,D],y=new _m,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ie=_[H];return ie===void 0&&(ie=new Bs,_[H]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(H){let ie=_[H];return ie===void 0&&(ie=new Bs,_[H]=ie),ie.getGripSpace()},this.getHand=function(H){let ie=_[H];return ie===void 0&&(ie=new Bs,_[H]=ie),ie.getHandSpace()};function B(H){let ie=b.indexOf(H.inputSource);if(ie===-1)return;let _e=_[ie];_e!==void 0&&(_e.update(H.inputSource,H.frame,l||n),_e.dispatchEvent({type:H.type,data:H.inputSource}))}function F(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",Z);for(let H=0;H<_.length;H++){let ie=b[H];ie!==null&&(b[H]=null,_[H].disconnect(ie))}P=null,O=null,g.reset();for(let H in v)delete v[H];e.setRenderTarget(f),u=null,p=null,c=null,r=null,w=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",F),r.addEventListener("inputsourceschange",Z),d.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&(c=new XRWebGLBinding(r,t)),c!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,_e=null,le=null;d.depth&&(le=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=d.stencil?ba:Sa,_e=d.stencil?Ma:vi);let ye={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:a};p=c.createProjectionLayer(ye),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Bt(p.textureWidth,p.textureHeight,{format:gi,type:Bi,depthTexture:new sa(p.textureWidth,p.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ie={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new Bt(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Bi,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(H){for(let ie=0;ie<H.removed.length;ie++){let _e=H.removed[ie],le=b.indexOf(_e);le>=0&&(b[le]=null,_[le].disconnect(_e))}for(let ie=0;ie<H.added.length;ie++){let _e=H.added[ie],le=b.indexOf(_e);if(le===-1){for(let $=0;$<_.length;$++)if($>=b.length){b.push(_e),le=$;break}else if(b[$]===null){b[$]=_e,le=$;break}if(le===-1)break}let ye=_[le];ye&&ye.connect(_e)}}let U=new I,j=new I;function q(H,ie,_e){U.setFromMatrixPosition(ie.matrixWorld),j.setFromMatrixPosition(_e.matrixWorld);let le=U.distanceTo(j),ye=ie.projectionMatrix.elements,$=_e.projectionMatrix.elements,Re=ye[14]/(ye[10]-1),Ne=ye[14]/(ye[10]+1),C=(ye[9]+1)/ye[5],at=(ye[9]-1)/ye[5],Be=(ye[8]-1)/ye[0],Ze=($[8]+1)/$[0],Ce=Re*Be,ct=Re*Ze,X=le/(-Be+Ze),ee=X*-Be;if(ie.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ee),H.translateZ(X),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),ye[10]===-1)H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Le=Re+X,ke=Ne+X,ze=Ce-ee,T=ct+(le-ee),x=C*Ne/ke*Le,k=at*Ne/ke*Le;H.projectionMatrix.makePerspective(ze,T,x,k,Le,ke),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Q(H,ie){ie===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ie.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ie=H.near,_e=H.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),y.near=D.near=E.near=ie,y.far=D.far=E.far=_e,(P!==y.near||O!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,O=y.far),y.layers.mask=H.layers.mask|6,E.layers.mask=y.layers.mask&3,D.layers.mask=y.layers.mask&5;let le=H.parent,ye=y.cameras;Q(y,le);for(let $=0;$<ye.length;$++)Q(ye[$],le);ye.length===2?q(y,E,D):y.projectionMatrix.copy(E.projectionMatrix),ue(H,y,le)};function ue(H,ie,_e){_e===null?H.matrix.copy(ie.matrixWorld):(H.matrix.copy(_e.matrixWorld),H.matrix.invert(),H.matrix.multiply(ie.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ie.projectionMatrix),H.projectionMatrixInverse.copy(ie.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=wa*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(p===null&&u===null))return o},this.setFoveation=function(H){o=H,p!==null&&(p.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)},this.getCameraTexture=function(H){return v[H]};let Ae=null;function se(H,ie){if(h=ie.getViewerPose(l||n),m=ie,h!==null){let _e=h.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let le=!1;_e.length!==y.cameras.length&&(y.cameras.length=0,le=!0);for(let $=0;$<_e.length;$++){let Re=_e[$],Ne=null;if(u!==null)Ne=u.getViewport(Re);else{let at=c.getViewSubImage(p,Re);Ne=at.viewport,$===0&&(e.setRenderTargetTextures(w,at.colorTexture,at.depthStencilTexture),e.setRenderTarget(w))}let C=M[$];C===void 0&&(C=new Ct,C.layers.enable($),C.viewport=new ht,M[$]=C),C.matrix.fromArray(Re.transform.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale),C.projectionMatrix.fromArray(Re.projectionMatrix),C.projectionMatrixInverse.copy(C.projectionMatrix).invert(),C.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),$===0&&(y.matrix.copy(C.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),le===!0&&y.cameras.push(C)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&c){let $=c.getDepthInformation(_e[0]);$&&$.isValid&&$.texture&&g.init($,r.renderState)}if(ye&&ye.includes("camera-access")&&(e.state.unbindTexture(),c))for(let $=0;$<_e.length;$++){let Re=_e[$].camera;if(Re){let Ne=v[Re];Ne||(Ne=new Nc,v[Re]=Ne);let C=c.getCameraImage(Re);Ne.sourceTexture=C}}}for(let _e=0;_e<_.length;_e++){let le=b[_e],ye=_[_e];le!==null&&ye!==void 0&&ye.update(le,ie,l||n)}Ae&&Ae(H,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}let Ie=new Pc;Ie.setAnimationLoop(se),this.setAnimationLoop=function(H){Ae=H},this.dispose=function(){}}},pr=new xr,o_=new ot;function l_(e,t){function i(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function r(d,f){f.color.getRGB(d.fogColor.value,_c(e)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function a(d,f,w,_,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(d,f):f.isMeshToonMaterial?(n(d,f),p(d,f)):f.isMeshPhongMaterial?(n(d,f),c(d,f)):f.isMeshStandardMaterial?(n(d,f),u(d,f),f.isMeshPhysicalMaterial&&m(d,f,b)):f.isMeshMatcapMaterial?(n(d,f),g(d,f)):f.isMeshDepthMaterial?n(d,f):f.isMeshDistanceMaterial?(n(d,f),v(d,f)):f.isMeshNormalMaterial?n(d,f):f.isLineBasicMaterial?(s(d,f),f.isLineDashedMaterial&&o(d,f)):f.isPointsMaterial?l(d,f,w,_):f.isSpriteMaterial?h(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,i(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,i(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,i(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===Ft&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,i(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===Ft&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,i(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,i(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);let w=t.get(f),_=w.envMap,b=w.envMapRotation;_&&(d.envMap.value=_,pr.copy(b),pr.x*=-1,pr.y*=-1,pr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),d.envMapRotation.value.setFromMatrix4(o_.makeRotationFromEuler(pr)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,d.aoMapTransform))}function s(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,i(f.map,d.mapTransform))}function o(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,w,_){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*w,d.scale.value=_*.5,f.map&&(d.map.value=f.map,i(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,i(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function h(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,i(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,i(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function p(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,w){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ft&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=w.texture,d.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,f){f.matcap&&(d.matcap.value=f.matcap)}function v(d,f){let w=t.get(f).light;d.referencePosition.value.setFromMatrixPosition(w.matrixWorld),d.nearDistance.value=w.shadow.camera.near,d.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function h_(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,_){let b=_.program;r.uniformBlockBinding(w,b)}function h(w,_){let b=a[w.id];b===void 0&&(g(w),b=c(w),a[w.id]=b,w.addEventListener("dispose",d));let R=_.program;r.updateUBOMapping(w,R);let A=t.render.frame;n[w.id]!==A&&(u(w),n[w.id]=A)}function c(w){let _=p();w.__bindingPointIndex=_;let b=e.createBuffer(),R=w.__size,A=w.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,R,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,_,b),b}function p(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let _=a[w.id],b=w.uniforms,R=w.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,E=b.length;A<E;A++){let D=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,y=D.length;M<y;M++){let P=D[M];if(m(P,A,M,R)===!0){let O=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],F=0;for(let Z=0;Z<B.length;Z++){let U=B[Z],j=v(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,O+F,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,P.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(w,_,b,R){let A=w.value,E=_+"_"+b;if(R[E]===void 0)return typeof A=="number"||typeof A=="boolean"?R[E]=A:R[E]=A.clone(),!0;{let D=R[E];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return R[E]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(w){let _=w.uniforms,b=0,R=16;for(let E=0,D=_.length;E<D;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let y=0,P=M.length;y<P;y++){let O=M[y],B=Array.isArray(O.value)?O.value:[O.value];for(let F=0,Z=B.length;F<Z;F++){let U=B[F],j=v(U),q=b%R,Q=q%j.boundary,ue=q+Q;b+=Q,ue!==0&&R-ue<j.storage&&(b+=R-ue),O.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=b,b+=j.storage}}}let A=b%R;return A>0&&(b+=R-A),w.__size=b,w.__cache={},this}function v(w){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=48,_.storage=48):w.isMatrix4?(_.boundary=64,_.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),_}function d(w){let _=w.target;_.removeEventListener("dispose",d);let b=s.indexOf(_.__bindingPointIndex);s.splice(b,1),e.deleteBuffer(a[_.id]),delete a[_.id],delete n[_.id]}function f(){for(let w in a)e.deleteBuffer(a[w]);s=[],a={},n={}}return{bind:l,update:h,dispose:f}}var kc=class{constructor(e={}){let{canvas:t=Lf(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=n;let m=new Uint32Array(4),g=new Int32Array(4),v=null,d=null,f=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=oi;let R=0,A=0,E=null,D=-1,M=null,y=new ht,P=new ht,O=null,B=new Qe(0),F=0,Z=t.width,U=t.height,j=1,q=null,Q=null,ue=new ht(0,0,Z,U),Ae=new ht(0,0,Z,U),se=!1,Ie=new Wn,H=!1,ie=!1,_e=new ot,le=new I,ye=new ht,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ne(){return E===null?j:1}let C=i;function at(S,z){return t.getContext(S,z)}try{let S={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r179"),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",Me,!1),C===null){let z="webgl2";if(C=at(z,S),C===null)throw at(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Be,Ze,Ce,ct,X,ee,Le,ke,ze,T,x,k,W,K,Y,ve,oe,be,ge,ae,pe,De,me,ce;function Ve(){Be=new y1(C),Be.init(),De=new i_(C,Be),Ze=new p1(C,Be,e,De),Ce=new e_(C,Be),Ze.reversedDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),ct=new b1(C),X=new Hv,ee=new t_(C,Be,Ce,X,Ze,De,ct),Le=new m1(_),ke=new x1(_),ze=new Cm(C),me=new u1(C,ze),T=new M1(C,ze,ct,me),x=new E1(C,T,ze,ct),ge=new w1(C,Ze,ee),ve=new f1(X),k=new Bv(_,Le,ke,Be,Ze,me,ve),W=new l_(_,X),K=new Gv,Y=new Kv(Be),be=new c1(_,Le,ke,Ce,x,u,o),oe=new $v(_,x,Ze),ce=new h_(C,ct,Ze,Ce),ae=new d1(C,Be,ct),pe=new S1(C,Be,ct),ct.programs=k.programs,_.capabilities=Ze,_.extensions=Be,_.properties=X,_.renderLists=K,_.shadowMap=oe,_.state=Ce,_.info=ct}Ve();let L=new s_(_,C);this.xr=L,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=Be.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Be.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(S){S!==void 0&&(j=S,this.setSize(Z,U,!1))},this.getSize=function(S){return S.set(Z,U)},this.setSize=function(S,z,V=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=S,U=z,t.width=Math.floor(S*j),t.height=Math.floor(z*j),V===!0&&(t.style.width=S+"px",t.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(Z*j,U*j).floor()},this.setDrawingBufferSize=function(S,z,V){Z=S,U=z,j=V,t.width=Math.floor(S*V),t.height=Math.floor(z*V),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(ue)},this.setViewport=function(S,z,V,G){S.isVector4?ue.set(S.x,S.y,S.z,S.w):ue.set(S,z,V,G),Ce.viewport(y.copy(ue).multiplyScalar(j).round())},this.getScissor=function(S){return S.copy(Ae)},this.setScissor=function(S,z,V,G){S.isVector4?Ae.set(S.x,S.y,S.z,S.w):Ae.set(S,z,V,G),Ce.scissor(P.copy(Ae).multiplyScalar(j).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(S){Ce.setScissorTest(se=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){Q=S},this.getClearColor=function(S){return S.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,V=!0){let G=0;if(S){let N=!1;if(E!==null){let ne=E.texture.format;N=ne===Xo||ne===Wo||ne===Go}if(N){let ne=E.texture.type,xe=ne===Bi||ne===vi||ne===ya||ne===Ma||ne===Ho||ne===Vo,Ee=be.getClearColor(),Te=be.getClearAlpha(),Oe=Ee.r,He=Ee.g,Fe=Ee.b;xe?(m[0]=Oe,m[1]=He,m[2]=Fe,m[3]=Te,C.clearBufferuiv(C.COLOR,0,m)):(g[0]=Oe,g[1]=He,g[2]=Fe,g[3]=Te,C.clearBufferiv(C.COLOR,0,g))}else G|=C.COLOR_BUFFER_BIT}z&&(G|=C.DEPTH_BUFFER_BIT),V&&(G|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),be.dispose(),K.dispose(),Y.dispose(),X.dispose(),Le.dispose(),ke.dispose(),x.dispose(),me.dispose(),ce.dispose(),k.dispose(),L.dispose(),L.removeEventListener("sessionstart",Kt),L.removeEventListener("sessionend",jt),ar.stop()};function de(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=ct.autoReset,z=oe.enabled,V=oe.autoUpdate,G=oe.needsUpdate,N=oe.type;Ve(),ct.autoReset=S,oe.enabled=z,oe.autoUpdate=V,oe.needsUpdate=G,oe.type=N}function Me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){let z=S.target;z.removeEventListener("dispose",re),J(z)}function J(S){we(S),X.remove(S)}function we(S){let z=X.get(S).programs;z!==void 0&&(z.forEach(function(V){k.releaseProgram(V)}),S.isShaderMaterial&&k.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,V,G,N,ne){z===null&&(z=$);let xe=N.isMesh&&N.matrixWorld.determinant()<0,Ee=Ju(S,z,V,G,N);Ce.setMaterial(G,xe);let Te=V.index,Oe=1;if(G.wireframe===!0){if(Te=T.getWireframeAttribute(V),Te===void 0)return;Oe=2}let He=V.drawRange,Fe=V.attributes.position,$e=He.start*Oe,ut=(He.start+He.count)*Oe;ne!==null&&($e=Math.max($e,ne.start*Oe),ut=Math.min(ut,(ne.start+ne.count)*Oe)),Te!==null?($e=Math.max($e,0),ut=Math.min(ut,Te.count)):Fe!=null&&($e=Math.max($e,0),ut=Math.min(ut,Fe.count));let ft=ut-$e;if(ft<0||ft===1/0)return;me.setup(N,G,Ee,V,Te);let yt,dt=ae;if(Te!==null&&(yt=ze.get(Te),dt=pe,dt.setIndex(yt)),N.isMesh)G.wireframe===!0?(Ce.setLineWidth(G.wireframeLinewidth*Ne()),dt.setMode(C.LINES)):dt.setMode(C.TRIANGLES);else if(N.isLine){let Pe=G.linewidth;Pe===void 0&&(Pe=1),Ce.setLineWidth(Pe*Ne()),N.isLineSegments?dt.setMode(C.LINES):N.isLineLoop?dt.setMode(C.LINE_LOOP):dt.setMode(C.LINE_STRIP)}else N.isPoints?dt.setMode(C.POINTS):N.isSprite&&dt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Kr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))dt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Pe=N._multiDrawStarts,Ut=N._multiDrawCounts,Ri=N._multiDrawCount,ci=Te?ze.get(Te).bytesPerElement:1,Ar=X.get(G).currentProgram.getUniforms();for(let Jt=0;Jt<Ri;Jt++)Ar.setValue(C,"_gl_DrawID",Jt),dt.render(Pe[Jt]/ci,Ut[Jt])}else if(N.isInstancedMesh)dt.renderInstances($e,ft,N.count);else if(V.isInstancedBufferGeometry){let Pe=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ut=Math.min(V.instanceCount,Pe);dt.renderInstances($e,ft,Ut)}else dt.render($e,ft)};function Ue(S,z,V){S.transparent===!0&&S.side===Rt&&S.forceSinglePass===!1?(S.side=Ft,S.needsUpdate=!0,Ya(S,z,V),S.side=$i,S.needsUpdate=!0,Ya(S,z,V),S.side=Rt):Ya(S,z,V)}this.compile=function(S,z,V=null){V===null&&(V=S),d=Y.get(V),d.init(z),w.push(d),V.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let G=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ne=N.material;if(ne)if(Array.isArray(ne))for(let xe=0;xe<ne.length;xe++){let Ee=ne[xe];Ue(Ee,V,N),G.add(Ee)}else Ue(ne,V,N),G.add(ne)}),d=w.pop(),G},this.compileAsync=function(S,z,V=null){let G=this.compile(S,z,V);return new Promise(N=>{function ne(){if(G.forEach(function(xe){X.get(xe).currentProgram.isReady()&&G.delete(xe)}),G.size===0){N(S);return}setTimeout(ne,10)}Be.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let _t=null;function tt(S){_t&&_t(S)}function Kt(){ar.stop()}function jt(){ar.start()}let ar=new Pc;ar.setAnimationLoop(tt),typeof self<"u"&&ar.setContext(self),this.setAnimationLoop=function(S){_t=S,L.setAnimationLoop(S),S===null?ar.stop():ar.start()},L.addEventListener("sessionstart",Kt),L.addEventListener("sessionend",jt),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(z),z=L.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,z,E),d=Y.get(S,w.length),d.init(z),w.push(d),_e.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ie.setFromProjectionMatrix(_e,yi,z.reversedDepth),ie=this.localClippingEnabled,H=ve.init(this.clippingPlanes,ie),v=K.get(S,f.length),v.init(),f.push(v),L.enabled===!0&&L.isPresenting===!0){let ne=_.xr.getDepthSensingMesh();ne!==null&&us(ne,z,-1/0,_.sortObjects)}us(S,z,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(q,Q),Re=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Re&&be.addToRenderList(v,S),this.info.render.frame++,H===!0&&ve.beginShadows();let V=d.state.shadowsArray;oe.render(V,S,z),H===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=v.opaque,N=v.transmissive;if(d.setupLights(),z.isArrayCamera){let ne=z.cameras;if(N.length>0)for(let xe=0,Ee=ne.length;xe<Ee;xe++){let Te=ne[xe];Tl(G,N,S,Te)}Re&&be.render(S);for(let xe=0,Ee=ne.length;xe<Ee;xe++){let Te=ne[xe];El(v,S,Te,Te.viewport)}}else N.length>0&&Tl(G,N,S,z),Re&&be.render(S),El(v,S,z);E!==null&&A===0&&(ee.updateMultisampleRenderTarget(E),ee.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(_,S,z),me.resetDefaultState(),D=-1,M=null,w.pop(),w.length>0?(d=w[w.length-1],H===!0&&ve.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function us(S,z,V,G){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ie.intersectsSprite(S)){G&&ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_e);let ne=x.update(S),xe=S.material;xe.visible&&v.push(S,ne,xe,V,ye.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ie.intersectsObject(S))){let ne=x.update(S),xe=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ye.copy(S.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),ye.copy(ne.boundingSphere.center)),ye.applyMatrix4(S.matrixWorld).applyMatrix4(_e)),Array.isArray(xe)){let Ee=ne.groups;for(let Te=0,Oe=Ee.length;Te<Oe;Te++){let He=Ee[Te],Fe=xe[He.materialIndex];Fe&&Fe.visible&&v.push(S,ne,Fe,V,ye.z,He)}}else xe.visible&&v.push(S,ne,xe,V,ye.z,null)}}let N=S.children;for(let ne=0,xe=N.length;ne<xe;ne++)us(N[ne],z,V,G)}function El(S,z,V,G){let N=S.opaque,ne=S.transmissive,xe=S.transparent;d.setupLightsView(V),H===!0&&ve.setGlobalState(_.clippingPlanes,V),G&&Ce.viewport(y.copy(G)),N.length>0&&ja(N,z,V),ne.length>0&&ja(ne,z,V),xe.length>0&&ja(xe,z,V),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Tl(S,z,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new Bt(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Ta:Bi,minFilter:Ot,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let N=d.state.transmissionRenderTarget[G.id],ne=G.viewport||y;N.setSize(ne.z*_.transmissionResolutionScale,ne.w*_.transmissionResolutionScale);let xe=_.getRenderTarget(),Ee=_.getActiveCubeFace(),Te=_.getActiveMipmapLevel();_.setRenderTarget(N),_.getClearColor(B),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Re&&be.render(V);let Oe=_.toneMapping;_.toneMapping=Zi;let He=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),H===!0&&ve.setGlobalState(_.clippingPlanes,G),ja(S,V,G),ee.updateMultisampleRenderTarget(N),ee.updateRenderTargetMipmap(N),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let $e=0,ut=z.length;$e<ut;$e++){let ft=z[$e],yt=ft.object,dt=ft.geometry,Pe=ft.material,Ut=ft.group;if(Pe.side===Rt&&yt.layers.test(G.layers)){let Ri=Pe.side;Pe.side=Ft,Pe.needsUpdate=!0,Al(yt,V,G,dt,Pe,Ut),Pe.side=Ri,Pe.needsUpdate=!0,Fe=!0}}Fe===!0&&(ee.updateMultisampleRenderTarget(N),ee.updateRenderTargetMipmap(N))}_.setRenderTarget(xe,Ee,Te),_.setClearColor(B,F),He!==void 0&&(G.viewport=He),_.toneMapping=Oe}function ja(S,z,V){let G=z.isScene===!0?z.overrideMaterial:null;for(let N=0,ne=S.length;N<ne;N++){let xe=S[N],Ee=xe.object,Te=xe.geometry,Oe=xe.group,He=xe.material;He.allowOverride===!0&&G!==null&&(He=G),Ee.layers.test(V.layers)&&Al(Ee,z,V,Te,He,Oe)}}function Al(S,z,V,G,N,ne){S.onBeforeRender(_,z,V,G,N,ne),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(_,z,V,G,S,ne),N.transparent===!0&&N.side===Rt&&N.forceSinglePass===!1?(N.side=Ft,N.needsUpdate=!0,_.renderBufferDirect(V,z,G,N,S,ne),N.side=$i,N.needsUpdate=!0,_.renderBufferDirect(V,z,G,N,S,ne),N.side=Rt):_.renderBufferDirect(V,z,G,N,S,ne),S.onAfterRender(_,z,V,G,N,ne)}function Ya(S,z,V){z.isScene!==!0&&(z=$);let G=X.get(S),N=d.state.lights,ne=d.state.shadowsArray,xe=N.state.version,Ee=k.getParameters(S,N.state,ne,z,V),Te=k.getProgramCacheKey(Ee),Oe=G.programs;G.environment=S.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(S.isMeshStandardMaterial?ke:Le).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Oe===void 0&&(S.addEventListener("dispose",re),Oe=new Map,G.programs=Oe);let He=Oe.get(Te);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===xe)return Cl(S,Ee),He}else Ee.uniforms=k.getUniforms(S),S.onBeforeCompile(Ee,_),He=k.acquireProgram(Ee,Te),Oe.set(Te,He),G.uniforms=Ee.uniforms;let Fe=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Fe.clippingPlanes=ve.uniform),Cl(S,Ee),G.needsLights=$u(S),G.lightsStateVersion=xe,G.needsLights&&(Fe.ambientLightColor.value=N.state.ambient,Fe.lightProbe.value=N.state.probe,Fe.directionalLights.value=N.state.directional,Fe.directionalLightShadows.value=N.state.directionalShadow,Fe.spotLights.value=N.state.spot,Fe.spotLightShadows.value=N.state.spotShadow,Fe.rectAreaLights.value=N.state.rectArea,Fe.ltc_1.value=N.state.rectAreaLTC1,Fe.ltc_2.value=N.state.rectAreaLTC2,Fe.pointLights.value=N.state.point,Fe.pointLightShadows.value=N.state.pointShadow,Fe.hemisphereLights.value=N.state.hemi,Fe.directionalShadowMap.value=N.state.directionalShadowMap,Fe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Fe.spotShadowMap.value=N.state.spotShadowMap,Fe.spotLightMatrix.value=N.state.spotLightMatrix,Fe.spotLightMap.value=N.state.spotLightMap,Fe.pointShadowMap.value=N.state.pointShadowMap,Fe.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function Rl(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=Nn.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Cl(S,z){let V=X.get(S);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.batchingColor=z.batchingColor,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.instancingMorph=z.instancingMorph,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function Ju(S,z,V,G,N){z.isScene!==!0&&(z=$),ee.resetTextureUnits();let ne=z.fog,xe=G.isMeshStandardMaterial?z.environment:null,Ee=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ea,Te=(G.isMeshStandardMaterial?ke:Le).get(G.envMap||xe),Oe=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,He=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Fe=!!V.morphAttributes.position,$e=!!V.morphAttributes.normal,ut=!!V.morphAttributes.color,ft=Zi;G.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ft=_.toneMapping);let yt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,dt=yt!==void 0?yt.length:0,Pe=X.get(G),Ut=d.state.lights;if(H===!0&&(ie===!0||S!==M)){let Nt=S===M&&G.id===D;ve.setState(G,S,Nt)}let Ri=!1;G.version===Pe.__version?(Pe.needsLights&&Pe.lightsStateVersion!==Ut.state.version||Pe.outputColorSpace!==Ee||N.isBatchedMesh&&Pe.batching===!1||!N.isBatchedMesh&&Pe.batching===!0||N.isBatchedMesh&&Pe.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Pe.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Pe.instancing===!1||!N.isInstancedMesh&&Pe.instancing===!0||N.isSkinnedMesh&&Pe.skinning===!1||!N.isSkinnedMesh&&Pe.skinning===!0||N.isInstancedMesh&&Pe.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Pe.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Pe.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Pe.instancingMorph===!1&&N.morphTexture!==null||Pe.envMap!==Te||G.fog===!0&&Pe.fog!==ne||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ve.numPlanes||Pe.numIntersection!==ve.numIntersection)||Pe.vertexAlphas!==Oe||Pe.vertexTangents!==He||Pe.morphTargets!==Fe||Pe.morphNormals!==$e||Pe.morphColors!==ut||Pe.toneMapping!==ft||Pe.morphTargetsCount!==dt)&&(Ri=!0):(Ri=!0,Pe.__version=G.version);let ci=Pe.currentProgram;Ri===!0&&(ci=Ya(G,z,N));let Ar=!1,Jt=!1,ua=!1,Mt=ci.getUniforms(),ai=Pe.uniforms;if(Ce.useProgram(ci.program)&&(Ar=!0,Jt=!0,ua=!0),G.id!==D&&(D=G.id,Jt=!0),Ar||M!==S){Ce.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Mt.setValue(C,"projectionMatrix",S.projectionMatrix),Mt.setValue(C,"viewMatrix",S.matrixWorldInverse);let Nt=Mt.map.cameraPosition;Nt!==void 0&&Nt.setValue(C,le.setFromMatrixPosition(S.matrixWorld)),Ze.logarithmicDepthBuffer&&Mt.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Mt.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,Jt=!0,ua=!0)}if(N.isSkinnedMesh){Mt.setOptional(C,N,"bindMatrix"),Mt.setOptional(C,N,"bindMatrixInverse");let Nt=N.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),Mt.setValue(C,"boneTexture",Nt.boneTexture,ee))}N.isBatchedMesh&&(Mt.setOptional(C,N,"batchingTexture"),Mt.setValue(C,"batchingTexture",N._matricesTexture,ee),Mt.setOptional(C,N,"batchingIdTexture"),Mt.setValue(C,"batchingIdTexture",N._indirectTexture,ee),Mt.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&Mt.setValue(C,"batchingColorTexture",N._colorsTexture,ee));let ni=V.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ge.update(N,V,ci),(Jt||Pe.receiveShadow!==N.receiveShadow)&&(Pe.receiveShadow=N.receiveShadow,Mt.setValue(C,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(ai.envMap.value=Te,ai.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&z.environment!==null&&(ai.envMapIntensity.value=z.environmentIntensity),Jt&&(Mt.setValue(C,"toneMappingExposure",_.toneMappingExposure),Pe.needsLights&&Zu(ai,ua),ne&&G.fog===!0&&W.refreshFogUniforms(ai,ne),W.refreshMaterialUniforms(ai,G,j,U,d.state.transmissionRenderTarget[S.id]),Nn.upload(C,Rl(Pe),ai,ee)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Nn.upload(C,Rl(Pe),ai,ee),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Mt.setValue(C,"center",N.center),Mt.setValue(C,"modelViewMatrix",N.modelViewMatrix),Mt.setValue(C,"normalMatrix",N.normalMatrix),Mt.setValue(C,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Nt=G.uniformsGroups;for(let ui=0,ds=Nt.length;ui<ds;ui++){let nr=Nt[ui];ce.update(nr,ci),ce.bind(nr,ci)}}return ci}function Zu(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function $u(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,z,V){let G=X.get(S);G.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),X.get(S.texture).__webglTexture=z,X.get(S.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:V,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let V=X.get(S);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0};let Qu=C.createFramebuffer();this.setRenderTarget=function(S,z=0,V=0){E=S,R=z,A=V;let G=!0,N=null,ne=!1,xe=!1;if(S){let Ee=X.get(S);if(Ee.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(C.FRAMEBUFFER,null),G=!1;else if(Ee.__webglFramebuffer===void 0)ee.setupRenderTarget(S);else if(Ee.__hasExternalTextures)ee.rebindTextures(S,X.get(S.texture).__webglTexture,X.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let He=S.depthTexture;if(Ee.__boundDepthTexture!==He){if(He!==null&&X.has(He)&&(S.width!==He.image.width||S.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(S)}}let Te=S.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(xe=!0);let Oe=X.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[z])?N=Oe[z][V]:N=Oe[z],ne=!0):S.samples>0&&ee.useMultisampledRTT(S)===!1?N=X.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[V]:N=Oe,y.copy(S.viewport),P.copy(S.scissor),O=S.scissorTest}else y.copy(ue).multiplyScalar(j).floor(),P.copy(Ae).multiplyScalar(j).floor(),O=se;if(V!==0&&(N=Qu),Ce.bindFramebuffer(C.FRAMEBUFFER,N)&&G&&Ce.drawBuffers(S,N),Ce.viewport(y),Ce.scissor(P),Ce.setScissorTest(O),ne){let Ee=X.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,V)}else if(xe){let Ee=z;for(let Te=0;Te<S.textures.length;Te++){let Oe=X.get(S.textures[Te]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Te,Oe.__webglTexture,V,Ee)}}else if(S!==null&&V!==0){let Ee=X.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ee.__webglTexture,V)}D=-1},this.readRenderTargetPixels=function(S,z,V,G,N,ne,xe,Ee=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){Ce.bindFramebuffer(C.FRAMEBUFFER,Te);try{let Oe=S.textures[Ee],He=Oe.format,Fe=Oe.type;if(!Ze.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-G&&V>=0&&V<=S.height-N&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee),C.readPixels(z,V,G,N,De.convert(He),De.convert(Fe),ne))}finally{let Oe=E!==null?X.get(E).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(S,z,V,G,N,ne,xe,Ee=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=X.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te)if(z>=0&&z<=S.width-G&&V>=0&&V<=S.height-N){Ce.bindFramebuffer(C.FRAMEBUFFER,Te);let Oe=S.textures[Ee],He=Oe.format,Fe=Oe.type;if(!Ze.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,$e),C.bufferData(C.PIXEL_PACK_BUFFER,ne.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ee),C.readPixels(z,V,G,N,De.convert(He),De.convert(Fe),0);let ut=E!==null?X.get(E).__webglFramebuffer:null;Ce.bindFramebuffer(C.FRAMEBUFFER,ut);let ft=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await If(C,ft,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,$e),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ne),C.deleteBuffer($e),C.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,V=0){let G=Math.pow(2,-V),N=Math.floor(S.image.width*G),ne=Math.floor(S.image.height*G),xe=z!==null?z.x:0,Ee=z!==null?z.y:0;ee.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,V,0,0,xe,Ee,N,ne),Ce.unbindTexture()};let ed=C.createFramebuffer(),td=C.createFramebuffer();this.copyTextureToTexture=function(S,z,V=null,G=null,N=0,ne=null){ne===null&&(N!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=N,N=0):ne=0);let xe,Ee,Te,Oe,He,Fe,$e,ut,ft,yt=S.isCompressedTexture?S.mipmaps[ne]:S.image;if(V!==null)xe=V.max.x-V.min.x,Ee=V.max.y-V.min.y,Te=V.isBox3?V.max.z-V.min.z:1,Oe=V.min.x,He=V.min.y,Fe=V.isBox3?V.min.z:0;else{let ni=Math.pow(2,-N);xe=Math.floor(yt.width*ni),Ee=Math.floor(yt.height*ni),S.isDataArrayTexture?Te=yt.depth:S.isData3DTexture?Te=Math.floor(yt.depth*ni):Te=1,Oe=0,He=0,Fe=0}G!==null?($e=G.x,ut=G.y,ft=G.z):($e=0,ut=0,ft=0);let dt=De.convert(z.format),Pe=De.convert(z.type),Ut;z.isData3DTexture?(ee.setTexture3D(z,0),Ut=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ee.setTexture2DArray(z,0),Ut=C.TEXTURE_2D_ARRAY):(ee.setTexture2D(z,0),Ut=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let Ri=C.getParameter(C.UNPACK_ROW_LENGTH),ci=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ar=C.getParameter(C.UNPACK_SKIP_PIXELS),Jt=C.getParameter(C.UNPACK_SKIP_ROWS),ua=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,yt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,yt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oe),C.pixelStorei(C.UNPACK_SKIP_ROWS,He),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Fe);let Mt=S.isDataArrayTexture||S.isData3DTexture,ai=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let ni=X.get(S),Nt=X.get(z),ui=X.get(ni.__renderTarget),ds=X.get(Nt.__renderTarget);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,ui.__webglFramebuffer),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,ds.__webglFramebuffer);for(let nr=0;nr<Te;nr++)Mt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,X.get(S).__webglTexture,N,Fe+nr),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,X.get(z).__webglTexture,ne,ft+nr)),C.blitFramebuffer(Oe,He,xe,Ee,$e,ut,xe,Ee,C.DEPTH_BUFFER_BIT,C.NEAREST);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||X.has(S)){let ni=X.get(S),Nt=X.get(z);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,ed),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,td);for(let ui=0;ui<Te;ui++)Mt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ni.__webglTexture,N,Fe+ui):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ni.__webglTexture,N),ai?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nt.__webglTexture,ne,ft+ui):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nt.__webglTexture,ne),N!==0?C.blitFramebuffer(Oe,He,xe,Ee,$e,ut,xe,Ee,C.COLOR_BUFFER_BIT,C.NEAREST):ai?C.copyTexSubImage3D(Ut,ne,$e,ut,ft+ui,Oe,He,xe,Ee):C.copyTexSubImage2D(Ut,ne,$e,ut,Oe,He,xe,Ee);Ce.bindFramebuffer(C.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ai?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Ut,ne,$e,ut,ft,xe,Ee,Te,dt,Pe,yt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Ut,ne,$e,ut,ft,xe,Ee,Te,dt,yt.data):C.texSubImage3D(Ut,ne,$e,ut,ft,xe,Ee,Te,dt,Pe,yt):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ne,$e,ut,xe,Ee,dt,Pe,yt.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ne,$e,ut,yt.width,yt.height,dt,yt.data):C.texSubImage2D(C.TEXTURE_2D,ne,$e,ut,xe,Ee,dt,Pe,yt);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ri),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ci),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ar),C.pixelStorei(C.UNPACK_SKIP_ROWS,Jt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ua),ne===0&&z.generateMipmaps&&C.generateMipmap(Ut),Ce.unbindTexture()},this.copyTextureToTexture3D=function(S,z,V=null,G=null,N=0){return Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,z,V,G,N)},this.initRenderTarget=function(S){X.get(S).__webglFramebuffer===void 0&&ee.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ee.setTextureCube(S,0):S.isData3DTexture?ee.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ee.setTexture2DArray(S,0):ee.setTexture2D(S,0),Ce.unbindTexture()},this.resetState=function(){R=0,A=0,E=null,Ce.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var La,al;function Yn(){return al||(al=Gi("./school.png",async e=>{let t=new Image;t.src=e,await t.decode(),t.naturalWidth===255&&t.naturalHeight===67&&(La=t)}).catch(()=>{})),al}var c_="\u5929\u6D25\u5546\u696D\u5927\u5B78",u_=[[77,106],[110,134],[141,163],[168,197],[202,223],[229,255]],d_=["M50 6 V15 M10 16 H90 M31 23 Q32 34 42 37 M69 23 Q68 34 58 37 M13 92 V41 H87 V92 H76 M43 45 Q43 57 25 60 M57 45 Q58 58 75 57 M33 66 H67 V86 H33 Z","M49 6 V13 M13 14 H87 M25 21 V33 H74 V21 M50 20 V28 M12 94 V43 H88 V94 M39 45 V55 H24 M61 45 V55 H76 M28 65 H72 V90 H28 Z","M50 5 V14 M17 14 H83 M22 21 H38 V35 M78 21 H62 V35 M12 91 V37 H88 V91 H73 M43 38 C43 50 39 54 25 56 M57 38 C57 50 62 54 75 56 M30 65 Q50 57 70 65 V85 H30 Z"],nl;function zc(e,t,i,r,a,n){if(t.font?.startsWith("carved"))return nl??(nl=d_.map(s=>new Path2D(s))),e.save(),e.translate(i+a*.075,r+n*.074),e.scale(a*.0085,n*.0085),e.strokeStyle="#fff",e.lineWidth=4.78,e.lineCap="round",e.lineJoin="round",e.stroke(nl[Number(t.font.at(-1))%nl.length]),e.restore(),!0;if(!La)return!1;if(t.font==="crest")return e.drawImage(La,0,0,67,67,i+a*.016,r+n*.016,a*.968,n*.968),!0;if(t.font!=="inscription")return!1;if(t.text.length>1)e.drawImage(La,76,4,179,42,i+a*.01,r+n*.01,a*.98,n*.98);else{let s=c_.indexOf(t.text);if(s<0)return!1;let[o,l]=u_[s],h=(l-o)*a/33;e.drawImage(La,o,4,l-o,42,i+(a-h)/2,r+n*.006,h,n*.988)}return!0}var p_="tjcu-campus-v1";async function f_(e,t,i,r){if(!await Ka(i,r))return St("cache-skipped");await Ll(e,t,i,r),St("cache-stored")}async function Oc(e,t){let i=sr(e),r=$a[e],{cache:a,state:n,bytes:s}=await Pl(p_,i,r);if(St("cache-"+n),s)return t(new Response(s));let o=await or(e,n==="corrupt"||n==="stale");if(!a||!Ja(o))return St("cache-bypass"),t(o);let l=new Uint8Array(r.bytes),h=0,c=o.body.pipeThrough(new TransformStream({transform(u,m){h+u.byteLength<=l.length&&l.set(u,h),h+=u.byteLength,m.enqueue(u)}})),p=await t(new Response(c));return h===l.length?f_(a,i,l,r).catch(()=>St("cache-write-failed")):St("cache-skipped"),p}async function Fc(e,t){if(!e.body)return e.arrayBuffer();let i=e.body.getReader(),r=[],a=new Uint8Array(2),n=0;for(;n<2;){let{done:p,value:u}=await i.read();if(p)break;r.push(u),a.set(u.subarray(0,2-n),n),n+=u.length}let s=new ReadableStream({start(p){for(let u of r)p.enqueue(u);r.length=0},async pull(p){let{done:u,value:m}=await i.read();u?p.close():p.enqueue(m)},cancel(p){return i.cancel(p)}}),l=a[0]===31&&a[1]===139?s.pipeThrough(new DecompressionStream("gzip")):s;if(!t)return new Response(l).arrayBuffer();let h=new Uint8Array(t),c=0;if(await l.pipeTo(new WritableStream({write(p){h.set(p,c),c+=p.byteLength}})),c!==t)throw new Error("\u6A21\u578B\u957F\u5EA6\u4E0D\u7B26\uFF0C\u8BF7\u68C0\u67E5\u8D44\u6E90\u7248\u672C");return h.buffer}var Kn=new Map;function gt(e){if(!Kn.has(e)){let t=e==="./models/campus.bin";t&&St("model-request");let i=async s=>{t&&St("model-headers");let o=await Fc(s,qe[e]);return t&&St("model-decoded"),o},n=(Vt?.mesh(e,Fc)||(t?Oc(e,i):or(e).then(i))).finally(()=>Kn.delete(e));Kn.set(e,n)}return Kn.get(e)}function Hi(e,{mips:t=!1,repeat:i=!1}={}){return Gi(e,r=>new Ac().loadAsync(r)).then(r=>(r.flipY=!1,r.generateMipmaps=t,r.minFilter=t?Ot:bt,i&&(r.wrapS=r.wrapT=_r),r))}async function Jn(e){let t=await gt("./models/"+e+".ao"),[i,r]=new Uint32Array(t,0,2);if(t.byteLength!==8+i*r)throw Error("\u5149\u7167\u6570\u636E\u635F\u574F");return{w:i,h:r,pixels:new Uint8Array(t,8)}}async function sl(e,t=!1){let{w:i,h:r,pixels:a}=await Jn(e),n=new Qi(a,i,r,Aa);return n.magFilter=bt,n.generateMipmaps=t,n.minFilter=t?Ot:bt,n.needsUpdate=!0,n}async function Zn(e,t,i=!0){let r="./models/"+e,[a,n,s]=await Promise.all([gt(r+".bin"),i?gt(r+".rgb"):null,i?e==="campus"?sl(e):Hi(r+".webp"):null,e==="campus"&&Yn()]),o=new DataView(a).getUint32(0,!0),l=0,h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,o-4))),c=(d,f)=>{let w=new d(a,o,f);return o+=w.byteLength,w},p=new zi,u=t(s),m=[],g=0;for(let[d,f,w,_]of h.info){let b=new ei;b.setAttribute("position",new Et(c(Float32Array,3*d),3)),b.setAttribute("nrm",new Et(c(Int8Array,4*d),4,!0)),b.setAttribute("pigment",new Et(c(Uint8Array,4*d),4,!0)),b.setAttribute("chart",new Et(c(Uint16Array,2*d),2,!0)),b.setAttribute("baked",new Et(n?new Uint8Array(n,l,3*d):new Uint8Array(d*3).fill(255),3,!0)),b.setIndex(new Et(c(Uint32Array,f),1));let R=new Tt(b,u);R.name=_,p.add(R);let A=()=>{if(b.computeBoundingSphere(),w){let{center:E,radius:D}=b.boundingSphere;m.push({m:R,limit:w,center:E,radius:D})}};e==="campus"&&Vt?.stream?.defer(g,A)?R.visible=!1:A(),g++,l+=d*3}let v=m_(h.signs);if(p.add(v),o!==a.byteLength)throw Error("\u6A21\u578B\u683C\u5F0F\u6709\u8BEF");return{group:p,material:u,meta:h,map:s,update(d,f=1){for(let{m:w,limit:_,center:b,radius:R}of m)w.visible=d.position.distanceTo(b)<_*f+R},dispose(){p.traverse(d=>{d.geometry&&d.geometry.dispose()}),v.children.forEach(d=>{d.material.uniforms.letters.value.dispose(),d.material.dispose()}),u.dispose(),s?.dispose()}}}function ol(e){let t=0,i=[],r;for(let h=98;h>30;h-=6){r=new Map;let c=2,p=2;if(i=e.map(u=>{let m=[u.text,u.font,Math.round(u.size[0]/u.size[1]*100)].join("|");if(r.has(m))return{...r.get(m),o:u};let g=Math.max(h*.52|0,Math.min(2016,Math.round(.922*h*u.size[0]/u.size[1])));c+g+4>3072&&(c=2,p+=h+4);let v={x:c,y:p,w:g,h,o:u};return r.set(m,v),c+=g+4,v}),t=p+h+2,t<=3712)break}let a=document.createElement("canvas");a.width=3072,a.height=t;let n=a.getContext("2d",{willReadFrequently:!0});n.fillStyle="#fff",n.textBaseline="middle",n.textAlign="center";let s;for(let{x:h,y:c,w:p,h:u,o:m}of r.values())zc(n,m,h,c,p,u)||((m.font!==s||!s)&&(n.font="bold "+Math.round(.796*u)+"px "+(m.font==="serif"?'"Noto Serif CJK SC", "Songti SC", SimSun, serif':'"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif'),s=m.font),n.fillText(m.text,h+p/2,c+u*.531,p*.99));let o=n.getImageData(0,0,3072,t).data,l=new Uint8Array(3072*t);for(let h=0;h<l.length;h++)l[h]=o[h*4+3];return a.width=1,a.height=1,{mask:l,width:3072,height:t,rects:i}}function m_(e){let t=new zi;if(!e.length)return t;let{mask:i,width:r,height:a,rects:n}=ol(e),s=new Qi(i,r,a,Aa);s.generateMipmaps=!0,s.minFilter=Ot,s.magFilter=bt,s.anisotropy=4,s.needsUpdate=!0;let o=new ei,l=[],h=[],c=[],p=[];for(let{x:m,y:g,w:v,h:d,o:f}of n){let[w,_,b]=f.center,[R,A]=f.size,E=Math.cos(f.angle),D=Math.sin(f.angle),M=parseInt(f.color.slice(1),16),y=l.length/3;for(let[P,O]of[[0,1],[1,1],[1,0],[0,0]])l.push(w+(P-.5)*R*E,_+(.5-O)*A,b+(P-.5)*R*D),h.push((m+P*v)/r,(g+O*d)/a),c.push(M>>16,M>>8&255,M&255);p.push(y,y+1,y+2,y+2,y+3,y)}o.setAttribute("position",new xt(l,3)),o.setAttribute("uv",new xt(h,2)),o.setAttribute("ink",new pc(c,3,!0)),o.setIndex(p);let u=new pt({uniforms:{letters:{value:s}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
      attribute vec3 ink;
      varying vec3 paint;
      varying vec2 glyph;
      void main(){
        paint=ink;glyph=uv;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D letters;
      varying vec3 paint;
      varying vec2 glyph;
      void main(){
        gl_FragColor=vec4(paint,texture2D(letters,glyph).r);
      }`});return t.add(new Tt(o,u)),t}var Mr=2800,ll=2200,la=Mr*ll,Xt;async function Bc(){let e=await gt("./models/field.bin");if(e.byteLength!==2*la)throw Error("Invalid field");Xt=new Uint8Array(e)}function Hc(e,t=0){if(!Xt)return;let i=e.getImageData(t,0,Mr,ll),r=i.data;for(let a=Mr;a<la-Mr;a++){let n=Xt[a]&127;if(n<10)continue;let s=(Xt[a-1]&127)<n-3||(Xt[a-Mr]&127)<n-3?-24:Math.min(19,n>>2),o=a*4;r[o]=151+s,r[o+1]=169+s,r[o+2]=190+s}e.putImageData(i,t,0)}function $n(e,t){let i=Math.round((e+720)*2),r=Math.round((t+560)*2);return i<0||i>=Mr||r<0||r>=ll?-1:i+r*Mr}var Ia=(e,t)=>!!Xt&&Xt[$n(e,t)]<128;function g_(e,t){let i=$n(e,t);return i<0?0:Xt?.[i+la]||0}function Da(e,t,i=0){if(!Xt)return!0;let r=e.x-t.x,a=e.z-t.z,n=e.y-t.y,s=Math.hypot(r,a);if(s<3)return!0;let o=Math.ceil(s*1.34),l=o-1;for(let h=2;h<l;h++){let c=h/o,p=t.y+n*c;if(p>65&&n>0)return!0;let u=$n(t.x+r*c,t.z+a*c);if(u>=0&&(Xt[u]&127)>(p+1)*2&&(!i||Xt[u+la]!==i))return!1}return!0}function Vc(e){if(!Xt)return 0;let{origin:t,direction:i}=e;if(i.y>-.002&&t.y>65)return 0;let r=t.y>65?(65-t.y)/i.y:0,a=i.y<0?Math.min(-t.y/i.y,4900):3100,n=.37/Math.max(.125,Math.abs(i.x),Math.abs(i.z));for(let s=r;s<=a;s+=n){let o=t.x+i.x*s,l=t.z+i.z*s,h=$n(o,l);if(h<0)continue;let c=t.y+i.y*s;if(c>65&&i.y>0)break;if(c<=(Xt[h]&127)*.5+.15&&Xt[h+la])return Xt[h+la]}return i.y<-.002?g_(t.x+i.x*a,t.z+i.z*a):0}var Ua=[{id:1,name:"\u56FD\u9645\u57F9\u8BAD\u4E2D\u5FC3",x:447,z:-347,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,pose:[-49,88,37]},{id:2,name:"\u9752\u4E91\u9986",x:386.56,z:-349.3,height:15.2,kind:"service",area:"\u5317\u533A",rank:25},{id:3,name:"3\u53F7\u6559\u5E08\u516C\u5BD3",x:329.03,z:-352.51,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:4,name:"\u6559\u5DE5\u9910\u5385",x:264.48,z:-335.28,height:11.7,kind:"food",area:"\u5317\u533A",rank:25,rooms:["ruide"],alias:" \u745E\u5FB7\u53A6 \u745E\u5FB7\u53A6\u9910\u5385 \u6559\u5DE5\u98DF\u5802 \u6559\u5E08\u98DF\u5802"},{id:5,name:"2\u53F7\u6559\u5E08\u516C\u5BD3",x:203.02,z:-351.72,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:6,name:"1\u53F7\u6559\u5E08\u516C\u5BD3",x:203.07,z:-320.72,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:7,name:"4\u53F7\u6559\u5E08\u516C\u5BD3",x:128.59,z:-350.8,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:8,name:"5\u53F7\u6559\u5B66\u697C",x:135.5,z:-325.5,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,full:"5\u53F7\u6559\u5B66\u697C \u7BA1\u7406\u5B66\u9662\u65C5\u6E38\u7CFB",alias:"\u7B2C\u4E94\u6559\u5B66\u697C \u4E94\u6559"},{id:9,name:"5\u53F7\u6559\u5E08\u516C\u5BD3",x:96,z:-325.5,height:18.7,kind:"home",area:"\u5317\u533A",rank:25},{id:10,name:"\u897F\u5E73\u623F",x:65.16,z:-359.05,height:4.8,kind:"service",area:"\u5317\u533A",rank:25,pose:[-28,55,41]},{id:11,name:"\u516C\u5171\u7BA1\u7406\u5B66\u9662",x:522.93,z:-305.81,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,full:"\u516C\u5171\u7BA1\u7406\u5B66\u9662 \u7ECF\u6D4E\u5B66\u9662",pose:[-120,99,36]},{id:12,name:"\u540E\u52E4\u5904",x:548.43,z:-256.1,height:11.7,kind:"service",area:"\u4E1C\u533A",rank:25,full:"\u540E\u52E4\u5904 \u57FA\u5EFA\u5904",pose:[-128,81,33]},{id:13,name:"2\u53F7\u529E\u516C\u697C",x:530.7,z:-206.94,height:24,kind:"study",area:"\u4E1C\u533A",rank:62,full:"2\u53F7\u529E\u516C\u697C \u4FE1\u606F\u5DE5\u7A0B\u5B66\u9662",pose:[-95,110,22]},{id:14,name:"\u7BA1\u7406\u5B66\u9662",x:381.41,z:-271.18,height:18.7,kind:"study",area:"\u4E1C\u533A",rank:44,full:"\u7BA1\u7406\u5B66\u9662 \u4F1A\u8BA1\u5B66\u9662"},{id:15,name:"\u6CD5\u5B66\u9662",x:405,z:-245,height:18.7,kind:"study",area:"\u4E1C\u533A",rank:25,full:"\u6CD5\u5B66\u9662 \u9A6C\u514B\u601D\u4E3B\u4E49\u5B66\u9662"},{id:16,name:"\u5706\u5385",x:418,z:-183,height:14,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[40,60,28]},{id:17,name:"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",x:385,z:-187,height:19.5,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[38,115,34]},{id:18,name:"1\u53F7\u6559\u5B66\u697C",x:346,z:-206,height:43,kind:"study",area:"\u4E1C\u533A",rank:84,note:"\u4F4D\u4E8E\u8001\u4E1C\u95E8\u897F\u5317\u4FA7\u3002\u4E3B\u697C\u524D\u7684\u5706\u5F62\u5E7F\u573A\u8FDE\u63A5\u6559\u5B66\u533A\u591A\u6761\u9053\u8DEF\uFF0C\u5411\u897F\u53EF\u5230\u9752\u5E74\u6E56\u3002",pose:[-6,158,22],alias:"\u7B2C\u4E00\u6559\u5B66\u697C \u4E00\u6559"},{id:19,name:"\u7406\u5B66\u9662",x:306,z:-206,height:36,kind:"study",area:"\u4E1C\u533A",rank:25},{id:20,name:"4\u53F7\u6559\u5B66\u697C",x:264.73,z:-203.24,height:22,kind:"study",area:"\u4E1C\u533A",rank:25,note:"\u4E00\u6559\u897F\u4FA7\u7684\u6559\u5B66\u697C\uFF0C\u897F\u90BB\u9752\u5E74\u6E56\uFF0C\u5411\u5357\u53EF\u5230\u8001\u56FE\u4E66\u9986\u3002",alias:"\u7B2C\u56DB\u6559\u5B66\u697C \u56DB\u6559"},{id:21,name:"\u6821\u533B\u9662",x:156.36,z:-278.4,height:11.7,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:43,note:"\u6821\u533B\u9662\u4F4D\u4E8E\u9752\u5E74\u6E56\u5317\u5CB8\uFF0C\u4E34\u8FD1\u5317\u533A\u6559\u5DE5\u751F\u6D3B\u533A\u3002"},{id:22,name:"\u5317\u533A\u670D\u52A1\u7528\u623F",x:199,z:-207,height:8.3,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u670D\u52A1\u7528\u623F\u5317\u533A",pose:[10,57,35]},{id:23,name:"\u534E\u6DA6\u8D85\u5E02\uFF08\u4E1C\u533A\uFF09",x:518.63,z:-113.14,height:11.7,kind:"service",area:"\u4E1C\u533A",rank:25,full:"\u534E\u6DA6\u8D85\u5E02"},{id:24,name:"\u7ECF\u6D4E\u7814\u7A76\u6240",x:481,z:-106,height:11.7,kind:"study",area:"\u4E1C\u533A",rank:25},{id:25,name:"\u5B66\u751F\u516C\u5BD340\u53F7\u697C",x:495.15,z:-87.31,height:18.7,kind:"home",area:"\u4E1C\u533A",rank:25,alias:"\u5BBF\u820D40\u53F7\u697C 40\u53F7\u5BBF\u820D"},{id:26,name:"3\u53F7\u6559\u5B66\u697C",x:533,z:-8,height:23,kind:"study",area:"\u4E1C\u533A",rank:53,pose:[44,100,30],alias:"\u7B2C\u4E09\u6559\u5B66\u697C \u4E09\u6559"},{id:27,name:"\u5B66\u751F\u516C\u5BD339\u53F7\u697C",x:488.47,z:-29.1,height:22.2,kind:"home",area:"\u4E1C\u533A",rank:25,alias:"\u5BBF\u820D39\u53F7\u697C 39\u53F7\u5BBF\u820D"},{id:28,name:"\u79D1\u5B66\u4F1A\u5802",x:440,z:-86,height:17,kind:"service",area:"\u4E1C\u533A",rank:60,full:"\u79D1\u5B66\u4F1A\u5802 \u6821\u56E2\u59D4 \u5B66\u751F\u4F1A",pose:[-31,94,32]},{id:29,name:"\u9636\u4E09\u3001\u9636\u56DB\u6559\u5BA4",x:390,z:-61,height:10,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[10,59,33]},{id:30,name:"1\u53F7\u5B9E\u9A8C\u697C",x:335,z:-70,height:27,kind:"study",area:"\u4E1C\u533A",rank:25},{id:31,name:"\u73AF\u5883\u80FD\u6E90+X\u521B\u65B0\u5B9E\u9A8C\u5BA4",x:325,z:-77,height:24,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[-177,84,30]},{id:32,name:"\u9636\u4E94\u3001\u9636\u516D\u6559\u5BA4",x:389,z:-11,height:10,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[14,60,29]},{id:33,name:"2\u53F7\u5B9E\u9A8C\u697C",x:335,z:-20,height:23,kind:"study",area:"\u4E1C\u533A",rank:25},{id:34,name:"\u8001\u56FE\u4E66\u9986",x:265,z:-143,height:22,kind:"service",area:"\u4E1C\u533A",rank:59,full:"\u8D22\u52A1\u5904 \u5BA1\u8BA1\u5904 \u7F51\u7EDC\u5B89\u5168\u548C\u4FE1\u606F\u5316\u529E\u516C\u5BA4 \u5DE5\u4F1A \u6863\u6848\u7BA1\u7406\u4E2D\u5FC3",note:"\u4F4D\u4E8E\u9752\u5E74\u6E56\u4E1C\u5357\u4FA7\u3002\u73B0\u884C\u6821\u56FE\u5C06\u8FD9\u91CC\u6807\u4E3A\u8D22\u52A1\u5904\u3001\u5BA1\u8BA1\u5904\u3001\u5DE5\u4F1A\u7B49\u90E8\u95E8\u6240\u5728\u5730\u3002",pose:[89,92,18]},{id:35,name:"\u5B66\u751F\u516C\u5BD32\u53F7\u697C",x:195.62,z:-103.13,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D2\u53F7\u697C 2\u53F7\u5BBF\u820D"},{id:36,name:"\u5B66\u751F\u516C\u5BD31\u53F7\u697C",x:196.2,z:-65.14,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:57,alias:"\u5BBF\u820D1\u53F7\u697C 1\u53F7\u5BBF\u820D"},{id:37,name:"\u5B66\u751F\u516C\u5BD34\u53F7\u697C",x:137.33,z:-102.54,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D4\u53F7\u697C 4\u53F7\u5BBF\u820D"},{id:38,name:"\u5B66\u751F\u516C\u5BD33\u53F7\u697C",x:137.1,z:-65.61,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D3\u53F7\u697C 3\u53F7\u5BBF\u820D"},{id:39,name:"\u5B66\u751F\u516C\u5BD37\u53F7\u697C",x:79.11,z:-141.26,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D7\u53F7\u697C 7\u53F7\u5BBF\u820D"},{id:40,name:"\u5B66\u751F\u516C\u5BD36\u53F7\u697C",x:78.82,z:-104.16,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D6\u53F7\u697C 6\u53F7\u5BBF\u820D"},{id:41,name:"\u5B66\u751F\u516C\u5BD35\u53F7\u697C",x:80.27,z:-65.9,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D5\u53F7\u697C 5\u53F7\u5BBF\u820D"},{id:42,name:"2\u53F7\u6559\u5B66\u697C",x:264.57,z:-30.29,height:22.6,kind:"study",area:"\u4E1C\u533A",rank:54,alias:"\u7B2C\u4E8C\u6559\u5B66\u697C \u4E8C\u6559"},{id:43,name:"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662",x:222,z:-32,height:23.5,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662 \u751F\u7269\u6280\u672F\u4E0E\u98DF\u54C1\u79D1\u5B66\u5B66\u9662",pose:[167,82,31]},{id:44,name:"3\u53F7\u5B9E\u9A8C\u697C",x:225,z:-1,height:26.5,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,pose:[27,87,34]},{id:45,name:"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802",x:157.28,z:-28.19,height:11.7,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:68,note:"\u6559\u5B66\u533A\u548C\u5B66\u751F\u516C\u5BD3\u4E4B\u95F4\u7684\u9910\u5385\uFF0C\u5357\u9762\u9760\u8FD1\u6821\u56ED\u4E1C\u897F\u5411\u4E3B\u8DEF\u3002\u5BA4\u5185\u7528\u9910\u533A\u53C2\u8003\u5B66\u6821\u516C\u5E03\u7684\u4FEE\u7F2E\u5B9E\u62CD\u3002",pose:[-15,108,32],rooms:["canteen"]},{id:46,name:"\u534E\u6DA6\u8D85\u5E02\uFF08\u4E2D\u533A\uFF09",x:119.09,z:-21.5,height:8.3,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u534E\u6DA6\u8D85\u5E02 \u6D74\u5BA4"},{id:47,name:"\u6C11\u65CF\u98DF\u5802",x:78.85,z:-17.7,height:8.3,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u6E05\u771F\u98DF\u5802 \u90AE\u5C40 \u5F00\u6C34\u623F",note:"\u6C11\u65CF\u98DF\u5802\u7684\u5BA4\u5185\u53C2\u8003\u5B66\u6821\u6539\u9020\u62A5\u9053\u3002\u7167\u7247\u4E2D\u53EF\u4EE5\u8FA8\u8BA4\u51FA\u7EFF\u8272\u201C\u6E05\u771F\u5C0F\u53A8\u201D\u62DB\u724C\uFF0C\u573A\u9986\u5F52\u5C5E\u636E\u6B64\u63A8\u5B9A\u3002",pose:[14,57,33],rooms:["halalcafe"],alias:"\u6E05\u771F\u9910\u5385"},{id:48,name:"\u5B66\u751F\u516C\u5BD343\u53F7\u697C",x:467.64,z:89.46,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D43\u53F7\u697C 43\u53F7\u5BBF\u820D"},{id:49,name:"\u5B66\u751F\u516C\u5BD346\u53F7\u697C",x:507.21,z:145.3,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-75,78,42],alias:"\u5BBF\u820D46\u53F7\u697C 46\u53F7\u5BBF\u820D"},{id:50,name:"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802",x:464.41,z:144.39,height:8.3,kind:"food",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,note:"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802\u3002\u5185\u666F\u53C2\u8003 2026 \u5E74\u5B66\u6821\u98DF\u5802\u6539\u9020\u56FE\u7247\uFF0C\u62A5\u9053\u6CA1\u6709\u5206\u522B\u6CE8\u660E\u6BCF\u5F20\u7167\u7247\u7684\u62CD\u6444\u5730\u70B9\u3002",rooms:["fifthcafe"]},{id:51,name:"\u5B66\u751F\u516C\u5BD344\u53F7\u697C",x:425.23,z:142.8,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-95,75,38],alias:"\u5BBF\u820D44\u53F7\u697C 44\u53F7\u5BBF\u820D"},{id:52,name:"\u5B66\u751F\u516C\u5BD345\u53F7\u697C",x:491.62,z:197.66,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D45\u53F7\u697C 45\u53F7\u5BBF\u820D"},{id:53,name:"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",x:448.88,z:236.43,height:22.2,kind:"home",area:"\u5357\u533A",rank:52,alias:"\u5BBF\u820D20\u53F7\u697C 20\u53F7\u5BBF\u820D"},{id:54,name:"\u5B9E\u8BAD\u697C",x:380.09,z:59.03,height:23.5,kind:"study",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:46,full:"\u5B9E\u8BAD\u697C 5\u53F7\u5B9E\u9A8C\u697C",pose:[145,108,32]},{id:55,name:"\u5B66\u751F\u516C\u5BD314\u53F7\u697C",x:379.34,z:92.69,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D14\u53F7\u697C 14\u53F7\u5BBF\u820D"},{id:56,name:"\u5B66\u751F\u516C\u5BD315\u53F7\u697C",x:379.51,z:123.01,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D15\u53F7\u697C 15\u53F7\u5BBF\u820D"},{id:57,name:"\u5B66\u751F\u516C\u5BD316\u53F7\u697C",x:377.96,z:156.4,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D16\u53F7\u697C 16\u53F7\u5BBF\u820D"},{id:58,name:"\u5F00\u6C34\u623F\u4E0E\u6D74\u5BA4",x:436.86,z:195.01,height:4.8,kind:"service",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,full:"\u5F00\u6C34\u623F \u6D74\u5BA4",pose:[153,72,47]},{id:59,name:"21\u53F7\u697C",x:352.75,z:193.5,height:18.7,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-67,87,35]},{id:60,name:"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",x:377.2,z:240.25,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D17\u53F7\u697C 17\u53F7\u5BBF\u820D"},{id:61,name:"1\u53F7\u529E\u516C\u697C",x:299.8,z:81.54,height:18.2,kind:"service",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:48,pose:[-163,102,24],alias:"\u884C\u653F\u697C"},{id:62,name:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",x:299.42,z:180.8,height:8.3,kind:"food",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:52,full:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802 \u7269\u7F8E\u8D85\u5E02",note:"\u7269\u7F8E\u8D85\u5E02\u4F4D\u4E8E\u7B2C\u4E09\u5B66\u751F\u98DF\u5802\u4E8C\u697C\uFF0C\u5317\u9762\u662F\u529E\u516C\u697C\u524D\u7684\u82B1\u56ED\u3002",pose:[-138,105,36],rooms:["thirdcafe"],alias:"\u7269\u7F8E \u7269\u7F8E\u8D85\u5E02 \u4E09\u98DF\u5802"},{id:63,name:"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802",x:302.92,z:231.23,height:11.7,kind:"food",area:"\u5357\u533A",rank:57,note:"\u4F4D\u4E8E\u7B2C\u4E09\u5B66\u751F\u98DF\u5802\u5357\u4FA7\uFF0C\u897F\u9762\u9760\u8FD1\u5F90\u6E0A\u6E56\u3002",pose:[-159,128,31],rooms:["foodcourt"]},{id:64,name:"\u5B66\u751F\u516C\u5BD341\u53F7\u697C",x:214,z:47,height:18.7,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D41\u53F7\u697C 41\u53F7\u5BBF\u820D"},{id:65,name:"6\u53F7\u6559\u5B66\u697C",x:221.11,z:158.5,height:22.8,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:60,full:"6\u53F7\u6559\u5B66\u697C \u5927\u5B66\u5916\u8BED\u6559\u5B66\u90E8 \u9AD8\u804C\u4E0E\u7EE7\u7EED\u6559\u80B2\u5B66\u9662",note:"\u516D\u6559\u4F4D\u4E8E\u5357\u533A\u7530\u5F84\u573A\u4EE5\u4E1C\uFF0C\u5357\u9762\u662F\u5F90\u6E0A\u6E56\u3002\u6821\u56FE\u8FD8\u6807\u6CE8\u4E86\u5927\u5B66\u5916\u8BED\u6559\u5B66\u90E8\u548C\u7EE7\u7EED\u6559\u80B2\u76F8\u5173\u9662\u7CFB\u3002",pose:[-18,119,32],alias:"\u7B2C\u516D\u6559\u5B66\u697C \u516D\u6559"},{id:66,name:"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",x:378.75,z:276.66,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D18\u53F7\u697C 18\u53F7\u5BBF\u820D"},{id:67,name:"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",x:377.96,z:314.4,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,pose:[148,113,47],alias:"\u5BBF\u820D19\u53F7\u697C 19\u53F7\u5BBF\u820D"},{id:68,name:"\u5B66\u751F\u5DE5\u4F5C\u697C",x:283,z:284,height:18.5,kind:"service",area:"\u5357\u533A",rank:47,full:"\u515A\u59D4\u5B66\u5DE5\u90E8\uFF08\u5B66\u751F\u5904\u3001\u5927\u5B66\u751F\u521B\u4E1A\u4E2D\u5FC3\uFF09 \u4EBA\u6C11\u6B66\u88C5\u90E8 \u62DB\u751F\u4E0E\u5C31\u4E1A\u5904",note:"\u4F4D\u4E8E\u5357\u533A\u5BBF\u820D\u5317\u4FA7\uFF0C\u6821\u56FE\u6807\u6CE8\u6709\u5B66\u751F\u5DE5\u4F5C\u3001\u62DB\u751F\u548C\u5C31\u4E1A\u7B49\u670D\u52A1\u90E8\u95E8\u3002",pose:[-22,120,32],rooms:["servicehall"],alias:"\u5B66\u5DE5\u697C"},{id:69,name:"\u5B66\u751F\u516C\u5BD333\u53F7\u697C",x:390.06,z:368.41,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D33\u53F7\u697C 33\u53F7\u5BBF\u820D"},{id:70,name:"\u5B66\u751F\u516C\u5BD332\u53F7\u697C",x:412,z:399.5,height:18.7,kind:"home",area:"\u5357\u533A",rank:25,pose:[-80,78,43],alias:"\u5BBF\u820D32\u53F7\u697C 32\u53F7\u5BBF\u820D"},{id:71,name:"\u5B66\u751F\u516C\u5BD331\u53F7\u697C",x:388.53,z:431.63,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D31\u53F7\u697C 31\u53F7\u5BBF\u820D"},{id:72,name:"\u5B66\u751F\u516C\u5BD330\u53F7\u697C",x:406.5,z:459.5,height:18.7,kind:"home",area:"\u5357\u533A",rank:25,pose:[-93,93,45],alias:"\u5BBF\u820D30\u53F7\u697C 30\u53F7\u5BBF\u820D"},{id:73,name:"\u5B66\u751F\u516C\u5BD329\u53F7\u697C",x:389.79,z:493.14,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D29\u53F7\u697C 29\u53F7\u5BBF\u820D"},{id:74,name:"\u5B66\u751F\u516C\u5BD328\u53F7\u697C",x:344.09,z:478.51,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D28\u53F7\u697C 28\u53F7\u5BBF\u820D"},{id:75,name:"\u5B66\u751F\u516C\u5BD327\u53F7\u697C",x:299.46,z:462.81,height:22.2,kind:"home",area:"\u5357\u533A",rank:47,alias:"\u5BBF\u820D27\u53F7\u697C 27\u53F7\u5BBF\u820D"},{id:76,name:"\u5B66\u751F\u516C\u5BD326\u53F7\u697C",x:286.7,z:434.73,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D26\u53F7\u697C 26\u53F7\u5BBF\u820D"},{id:77,name:"\u5B66\u751F\u516C\u5BD325\u53F7\u697C",x:306.41,z:406.5,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,note:"\u5B66\u751F\u516C\u5BD3 25 \u53F7\u697C\u4E0E 24\u300126 \u53F7\u697C\u76F8\u63A5\u3002\u4E1C\u5357\u89D2\u6709\u4E00\u5EA7\u65B9\u5F62\u949F\u5854\uFF0C\u5E95\u5C42\u7559\u6709\u901A\u9053\u3002",pose:[-102,84,43],alias:"\u5BBF\u820D25\u53F7\u697C 25\u53F7\u5BBF\u820D \u949F\u5854 \u5927\u949F"},{id:78,name:"\u5B66\u751F\u516C\u5BD324\u53F7\u697C",x:287.34,z:379.07,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D24\u53F7\u697C 24\u53F7\u5BBF\u820D"},{id:79,name:"\u5B66\u751F\u516C\u5BD323\u53F7\u697C",x:306.38,z:351.43,height:22.2,kind:"home",area:"\u5357\u533A",rank:57,note:"\u5357\u533A\u8FDE\u9662\u5F0F\u5BBF\u820D\u7684\u4E00\u90E8\u5206\u3002\u5BA4\u5185\u4E3A\u516C\u5BD3\u5178\u578B\u9648\u8BBE\u793A\u610F\uFF0C\u5177\u4F53\u623F\u578B\u56E0\u697C\u680B\u800C\u5F02\u3002",pose:[157,93,38],rooms:["dorm"],alias:"\u5BBF\u820D23\u53F7\u697C 23\u53F7\u5BBF\u820D"},{id:80,name:"7\u53F7\u6559\u5B66\u697C",x:221.43,z:281.48,height:23,kind:"study",area:"\u5357\u533A",rank:78,note:"\u4E03\u6559\u4F4D\u4E8E\u5F90\u6E0A\u6E56\u5357\u9762\uFF0C\u5317\u4FA7\u6709\u5706\u5F62\u9644\u697C\u3002\u4E8C\u5C42\u5C31\u4E1A\u5BA3\u8BB2\u5385\u7684\u7EA2\u8272\u5EA7\u6905\u548C\u6D45\u6728\u8BB2\u53F0\u53C2\u8003\u6821\u65B9\u5B9E\u62CD\u3002",pose:[147,94,27],rooms:["auditorium"],alias:"\u7B2C\u4E03\u6559\u5B66\u697C \u4E03\u6559 \u5C31\u4E1A\u5BA3\u8BB2\u5385"},{id:81,name:"\u91D1\u5DE5\u8F66\u95F4",x:110.86,z:313.29,height:8.3,kind:"study",area:"\u5357\u533A",rank:25,pose:[157,111,37]},{id:82,name:"\u5B66\u751F\u516C\u5BD349\u53F7\u697C",x:111,z:345,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D49\u53F7\u697C 49\u53F7\u5BBF\u820D"},{id:83,name:"\u91D1\u5DE5\u5382",x:-16.83,z:-46.44,height:4.8,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,pose:[13,53,26]},{id:84,name:"\u5B66\u751F\u516C\u5BD313\u53F7\u697C",x:-82,z:-236,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:47,pose:[-37,86,34],alias:"\u5BBF\u820D13\u53F7\u697C 13\u53F7\u5BBF\u820D"},{id:85,name:"\u5B66\u751F\u516C\u5BD312\u53F7\u697C",x:-115,z:-233.5,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D12\u53F7\u697C 12\u53F7\u5BBF\u820D"},{id:86,name:"\u5B66\u751F\u516C\u5BD311\u53F7\u697C",x:-114.83,z:-178.89,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D11\u53F7\u697C 11\u53F7\u5BBF\u820D"},{id:87,name:"\u5B66\u751F\u516C\u5BD310\u53F7\u697C",x:-114.83,z:-140.57,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D10\u53F7\u697C 10\u53F7\u5BBF\u820D"},{id:88,name:"\u5B66\u751F\u516C\u5BD39\u53F7\u697C",x:-109.92,z:-103.52,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D9\u53F7\u697C 9\u53F7\u5BBF\u820D"},{id:89,name:"\u5B66\u751F\u516C\u5BD38\u53F7\u697C",x:-103.88,z:-65.36,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D8\u53F7\u697C 8\u53F7\u5BBF\u820D"},{id:90,name:"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",x:-105.81,z:-30.73,height:11.7,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:56},{id:91,name:"\u56FE\u4E66\u9986",x:-30,z:100,height:31,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:100,full:"\u65B0\u56FE\u4E66\u9986",note:"\u56FE\u4E66\u9986\u5317\u9762\u6B63\u5BF9\u7BEE\u7403\u573A\uFF0C\u4E24\u7FFC\u73AF\u7ED5\u73BB\u7483\u91C7\u5149\u4E2D\u5EAD\u3002\u9986\u5185\u7684\u201C\u5546\u201D\u5B57\u6D6E\u96D5\u5899\u3001\u9605\u89C8\u957F\u684C\u548C\u65B0\u88C5\u53F0\u706F\u90FD\u53EF\u4EE5\u8FD1\u770B\u3002",pose:[-164,176,25],rooms:["atrium","libservice","reading","hall"],alias:"\u65B0\u9986 \u56FE\u4E66\u9986 \u5546\u5B57\u5899 \u9605\u89C8\u5BA4 \u8BFB\u8005\u670D\u52A1 \u6717\u8BFB\u4EAD \u501F\u8FD8 \u56FD\u9645\u62A5\u544A\u5385"},{id:92,name:"4\u53F7\u5B9E\u9A8C\u697C",x:-21,z:255,height:38.6,kind:"study",area:"\u5357\u533A",rank:65,note:"\u56FE\u4E66\u9986\u4EE5\u5357\u7684\u5B9E\u9A8C\u697C\u7FA4\uFF0C\u4E24\u5EA7\u4F53\u91CF\u7531\u8FDE\u5ECA\u8854\u63A5\u3002\u5317\u697C\u897F\u7FFC\u6CBF\u9053\u8DEF\u659C\u5411\u5C55\u5F00\u3002",pose:[82,187,22]},{id:93,name:"\u9AD8\u5C14\u592B\u7EC3\u4E60\u573A",x:-395,z:-206,height:18,kind:"sport",area:"\u897F\u533A",rank:49,full:"\u9AD8\u5C14\u592B\u4E13\u4E1A\u80FD\u529B\u5B9E\u8DF5\u6559\u80B2\u57FA\u5730",note:"\u5317\u6E56\u897F\u5317\u4FA7\u7684\u5BA4\u5916\u5B9E\u8DF5\u573A\u5730\u3002\u957F\u6761\u5F62\u7EC3\u4E60\u533A\u6CBF\u6821\u754C\u5C55\u5F00\uFF0C\u4E1C\u5357\u9762\u7D27\u90BB\u6E56\u5CB8\u6797\u5E26\u3002",pose:[-79,230,41]},{id:94,name:"\u4F53\u80B2\u9986\u526F\u9986",x:-558,z:-179,height:23,kind:"sport",area:"\u897F\u533A",rank:55,full:"\u4F53\u80B2\u9986\u526F\u9986 \u4F53\u80B2\u6559\u5B66\u90E8",note:"\u4F53\u80B2\u9986\u5317\u4FA7\u7684\u526F\u9986\u4E0E\u4E3B\u9986\u4EE5\u67B6\u7A7A\u8FDE\u5ECA\u8FDE\u63A5\u3002\u62F1\u9876\u5929\u7A97\u4E3A\u7FBD\u6BDB\u7403\u573A\u5F15\u5165\u81EA\u7136\u5149\u3002",pose:[47,172,34],rooms:["badminton"]},{id:95,name:"\u4F53\u80B2\u9986",x:-574,z:-52,height:31,kind:"sport",area:"\u897F\u533A",rank:89,note:"\u4ECE\u897F\u95E8\u5411\u5317\u53EF\u89C1\u94F6\u8272\u66F2\u9762\u5C4B\u9876\u3002\u4E3B\u9986\u8BBE\u7BEE\u7403\u573A\u548C\u53CC\u5C42\u89C2\u4F17\u5E2D\uFF0C\u4E3B\u526F\u9986\u4E4B\u95F4\u6709\u4E94\u73AF\u6807\u5FD7\u3002",pose:[140,185,25],rooms:["arena"]},{id:96,name:"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3",x:-562,z:146,height:50,kind:"study",area:"\u897F\u533A",rank:91,full:"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3 \u5916\u56FD\u8BED\u5B66\u9662 \u56FD\u9645\u6559\u80B2\u5408\u4F5C\u5B66\u9662 \u827A\u672F\u5B66\u9662 \u7269\u7F8E\u8D85\u5E02",note:"\u4F4D\u4E8E\u897F\u95E8\u5357\u4FA7\u3002\u5F27\u5F62\u6559\u5B66\u697C\u56F4\u5408\u51FA\u692D\u5706\u5EAD\u9662\uFF0C\u897F\u5357\u89D2\u7684\u9AD8\u5C42\u5854\u697C\u662F\u6821\u56ED\u5929\u9645\u7EBF\u4E0A\u7684\u5730\u6807\u3002",pose:[142,197,25],rooms:["fiuroom"],alias:"\u56FD\u9645\u6559\u80B2\u4E2D\u5FC3 \u56FD\u6559 FIU"},{id:97,name:"\u53D8\u7535\u7AD9",x:274,z:-6,height:4.8,kind:"service",area:"\u4E1C\u533A",rank:10,pose:[22,50,33]},{id:98,name:"\u4FDD\u536B\u5904",x:332.5,z:-0,height:4.8,kind:"service",area:"\u4E1C\u533A",rank:10,pose:[-20,77,32]},{id:99,name:"35KV\u53D8\u7535\u7AD9",x:-452.39,z:234.4,height:8.3,kind:"service",area:"\u897F\u533A",rank:10,pose:[159,83,50]},{id:100,name:"\u70ED\u4EA4\u6362\u7AD9\uFF08\u897F\uFF09",x:-398.08,z:252.87,height:4.8,kind:"service",area:"\u897F\u533A",rank:10,full:"\u70ED\u4EA4\u6362\u7AD9",pose:[153,61,47]},{id:101,name:"\u70ED\u4EA4\u6362\u7AD9\uFF08\u5357\uFF09",x:-31,z:355,height:4.8,kind:"service",area:"\u5357\u533A",rank:10,full:"\u70ED\u4EA4\u6362\u7AD9",pose:[151,63,46]},{id:102,name:"\u57FA\u5EFA\u4ED3\u5E93",x:-136.39,z:-231.52,height:4.8,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:10,pose:[-91,53,44]},{id:103,name:"\u5B66\u751F\u516C\u5BD347\u53F7\u697C",x:87,z:383,height:22.2,kind:"home",area:"\u5357\u533A",rank:10,alias:"\u5BBF\u820D47\u53F7\u697C 47\u53F7\u5BBF\u820D"},{id:104,name:"\u5B66\u751F\u516C\u5BD348\u53F7\u697C",x:149,z:390,height:22.2,kind:"home",area:"\u5357\u533A",rank:10,alias:"\u5BBF\u820D48\u53F7\u697C 48\u53F7\u5BBF\u820D"},{id:105,name:"\u4E3B\u6821\u95E8",x:551,z:22,height:28.4,kind:"gate",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:98,note:"\u4E5F\u79F0\u65B0\u4E1C\u95E8\u3002\u6CBF\u4E1C\u897F\u5411\u6821\u56ED\u4E3B\u8DEF\u5411\u897F\uFF0C\u53EF\u4F9D\u6B21\u5230\u8FBE\u4E2D\u5FC3\u6559\u5B66\u533A\u3001\u56FE\u4E66\u9986\u548C\u53CC\u5B50\u6E56\u3002",pose:[88,77,5],alias:"\u65B0\u4E1C\u95E8 \u4E1C\u95E8 \u6B63\u95E8 \u5149\u8363\u9053"},{id:106,name:"\u8001\u4E1C\u95E8",x:568,z:-139,height:6,kind:"gate",area:"\u4E1C\u533A",rank:61,note:"\u4F4D\u4E8E\u4E3B\u6821\u95E8\u4EE5\u5317\u3002\u5165\u6821\u540E\u5411\u897F\u53EF\u5230\u7B2C\u4E00\u6559\u5B66\u697C\u4E0E\u9752\u5E74\u6E56\u3002",pose:[85,42,9],alias:"\u4E1C\u95E8"},{id:107,name:"\u897F\u95E8",x:-655,z:19,height:7,kind:"gate",area:"\u897F\u533A",rank:72,note:"\u6821\u65B9 2026 \u5E74 11 \u6708\u516C\u544A\u5217\u51FA\u7684\u65F6\u6BB5\u4E3A\u6BCF\u65E5 6:00 \u81F3 22:30\uFF0C\u65BD\u5DE5\u671F\u4EC5\u7559\u5317\u534A\u5E45\u901A\u884C\u3002\u5DE5\u4F5C\u65E5\u65E9\u665A\u9AD8\u5CF0\u7684\u5355\u5411\u89C4\u5B9A\u9002\u7528\u4E8E\u8F66\u8F86\u3002\u8BF7\u4EE5\u6700\u65B0\u6821\u65B9\u901A\u77E5\u4E3A\u51C6\u3002",pose:[-99,49,9]},{id:108,name:"\u5357\u95E8",x:-110,z:349,height:5,kind:"gate",area:"\u5357\u533A",rank:55,note:"\u51B7\u94FE\u5927\u697C\u4EE5\u4E1C\u3002\u6821\u65B9\u516C\u544A\u81EA 2026 \u5E74 11 \u6708 12 \u65E5\u8D77\u5BF9\u5E08\u751F\u3001\u6559\u804C\u5DE5\u5F00\u653E\uFF0C\u65F6\u6BB5\u4E3A\u6BCF\u65E5 6:00 \u81F3 22:30\u3002\u5B9E\u9645\u51FA\u5165\u5B89\u6392\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002",pose:[3,39,8]},{id:109,name:"\u51B7\u94FE\u5927\u697C",x:-270,z:192,height:30,kind:"study",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:93,note:"\u51B7\u94FE\u7269\u6D41\u8BBE\u65BD\u6280\u672F\u521B\u65B0\u4E0E\u804C\u4E1A\u80FD\u529B\u63D0\u5347\u4E2D\u5FC3\u4E8E 2025 \u5E74\u7AE3\u5DE5\u3002\u9762\u5411\u5357\u6E56\u7684\u5F27\u5F62\u4F4E\u697C\u4E0E\u540E\u65B9\u4E3B\u697C\u76F8\u8FDE\uFF0C\u6821\u53F2\u9986\u4F4D\u4E8E B \u533A\u897F\u4FA7\u3002",pose:[152,248,22],rooms:["smart","history","lecture","studio","greenroom","forum"],alias:"\u51B7\u94FE\u4E2D\u5FC3 \u667A\u6167\u6559\u5BA4 \u6821\u53F2\u9986 \u65B0\u6587\u79D1\u5B9E\u9A8C\u4E2D\u5FC3 \u9636\u68AF\u6559\u5BA4 \u591A\u5A92\u4F53\u6559\u5BA4 \u7B2C\u4E8C\u5B66\u672F\u62A5\u544A\u5385"},{id:110,name:"\u5317\u6E56",x:-263,z:-89,height:1,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:81,note:"\u53CC\u5B50\u6E56\u7684\u5317\u4FA7\u6C34\u57DF\u3002\u6E56\u5FC3\u6709\u4E00\u5EA7\u6797\u6728\u8986\u76D6\u7684\u5C0F\u5C9B\uFF0C\u897F\u5317\u9762\u662F\u9AD8\u5C14\u592B\u7EC3\u4E60\u573A\u3002",pose:[31,255,34],alias:"\u53CC\u5B50\u6E56"},{id:111,name:"\u5357\u6E56",x:-247,z:86,height:1,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:79,note:"\u53CC\u5B50\u6E56\u7684\u5357\u4FA7\u6C34\u57DF\u3002\u4ECE\u6E56\u8FB9\u5411\u5357\u53EF\u671B\u89C1\u51B7\u94FE\u5927\u697C\u7684\u767D\u8272\u5F27\u5F62\u7ACB\u9762\u3002",pose:[152,235,25],alias:"\u53CC\u5B50\u6E56"},{id:112,name:"\u9752\u5E74\u6E56",x:122,z:-228,height:1,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:86,note:"\u5317\u533A\u7530\u5F84\u573A\u4EE5\u4E1C\u3001\u6821\u533B\u9662\u4EE5\u5357\u7684\u6C34\u9762\u3002\u6CBF\u6E56\u4E1C\u5CB8\u6B65\u9053\u53EF\u4EE5\u524D\u5F80\u6559\u5B66\u697C\u3002",pose:[43,169,27]},{id:113,name:"\u6E56\u5FC3\u4EAD",x:487,z:-251,height:8,kind:"nature",area:"\u4E1C\u533A",rank:63,note:"\u4E24\u5EA7\u76F8\u8FDE\u7684\u4EAD\u5B50\u4F4D\u4E8E\u8001\u4E1C\u95E8\u4EE5\u5317\u7684\u5C0F\u5858\u4E2D\uFF0C\u5468\u56F4\u662F\u6559\u5B66\u548C\u529E\u516C\u5EFA\u7B51\u3002",pose:[58,33,26],alias:"\u53CC\u4EAD"},{id:114,name:"\u5F90\u6E0A\u6E56",x:222,z:229,height:1,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:44,note:"\u516D\u6559\u548C\u4E03\u6559\u4E4B\u95F4\u7684\u5C0F\u6C34\u9762\uFF0C\u6CBF\u5CB8\u6709\u6B65\u884C\u5C0F\u5F84\u3002",pose:[-11,96,30]},{id:115,name:"\u5317\u533A\u7530\u5F84\u573A",x:-6,z:-269,height:2,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:95,note:"\u6821\u56ED\u5317\u90E8\u7684\u6807\u51C6\u8DD1\u9053\u548C\u8DB3\u7403\u573A\u3002\u4E1C\u4FA7\u662F\u9752\u5E74\u6E56\uFF0C\u5357\u4FA7\u662F\u591A\u79CD\u7403\u7C7B\u573A\u5730\u3002",pose:[-34,256,39],alias:"\u5317\u64CD\u573A \u4F53\u80B2\u573A \u8FD0\u52A8\u573A \u8DB3\u7403\u573A"},{id:116,name:"\u7BEE\u7403\u573A",x:-5,z:-19,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:52,note:"\u4F4D\u4E8E\u56FE\u4E66\u9986\u5317\u9762\uFF0C\u9694\u6821\u56ED\u4E3B\u8DEF\u4E0E\u56FE\u4E66\u9986\u76F8\u671B\u3002",pose:[145,131,35]},{id:117,name:"\u7F51\u7403\u573A",x:4,z:-132,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:37,note:"\u5317\u533A\u7530\u5F84\u573A\u4EE5\u5357\u7684\u56F4\u7F51\u7403\u573A\u3002",pose:[39,118,46]},{id:118,name:"\u897F\u533A\u7BEE\u7403\u4E0E\u5339\u514B\u7403\u573A",x:-43,z:-124,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:33,note:"\u6839\u636E\u5B66\u6821 2026 \u5E74\u6691\u671F\u6539\u9020\u4FE1\u606F\uFF0C\u573A\u5730\u914D\u7F6E\u4E09\u7247\u7BEE\u7403\u573A\u4E0E\u56DB\u7247\u5339\u514B\u7403\u573A\u3002\u4F4D\u7F6E\u6309\u7167\u7247\u6BD4\u5BF9\u63A8\u4F30\u3002",pose:[-35,120,39]},{id:119,name:"\u6392\u7403\u573A",x:263,z:-80,height:3,kind:"sport",area:"\u4E1C\u533A",rank:38,note:"\u4F4D\u4E8E\u4E8C\u53F7\u6559\u5B66\u697C\u5317\u4FA7\u3002",pose:[16,105,44]},{id:120,name:"\u745E\u5FB7\u53A6\u55B7\u6CC9",x:279,z:-271,height:4,kind:"nature",area:"\u4E1C\u533A",rank:37,note:"\u4F4D\u4E8E\u6559\u5DE5\u9910\u5385\u524D\u3002\u4E2D\u5FC3\u55B7\u5934\u548C\u73AF\u5F62\u6C34\u666F\u53C2\u8003 2026 \u5E74\u6691\u671F\u4FEE\u7F2E\u7167\u7247\u3002",pose:[26,43,25]},{id:121,name:"\u4E00\u6559\u55B7\u6CC9",x:333,z:-139,height:6,kind:"nature",area:"\u4E1C\u533A",rank:43,note:"\u6559\u5B66\u697C\u524D\u7684\u5706\u5F62\u6C34\u666F\uFF0C\u94F6\u8272\u87BA\u65CB\u96D5\u5851\u524D\u6709 I \u2661 TUC \u7ACB\u4F53\u5B57\u3002",pose:[90,20.8,11],alias:"I \u2665 TUC I\u2665TUC I love TUC"},{id:122,name:"\u4E2D\u5FC3\u5E7F\u573A",x:-154,z:12.5,height:5,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:44,note:"\u4E1C\u897F\u4E3B\u8DEF\u4E0A\u7684\u73AF\u5C9B\uFF0C\u897F\u4FA7\u662F\u53CC\u5B50\u6E56\uFF0C\u4E1C\u5357\u4FA7\u4E3A\u56FE\u4E66\u9986\u3002",pose:[65,63,37]},{id:123,name:"\u5357\u533A\u7530\u5F84\u573A",x:119,z:122,height:3,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:49,note:"\u6821\u65B9\u4E8E 2026 \u5E74 10 \u6708 30 \u65E5\u516C\u544A\u5C01\u95ED\u65BD\u5DE5\u3002\u56FE\u4E2D\u4FDD\u7559\u539F\u573A\u5730\u8F6E\u5ED3\uFF0C\u65BD\u5DE5\u5E03\u7F6E\u4E3A\u793A\u610F\u3002",pose:[-68,242,38],alias:"\u5357\u64CD\u573A \u5357\u533A\u98DF\u5802 \u65BD\u5DE5"},{id:124,name:"\u53CC\u78B3\u4E2D\u5FC3\u65BD\u5DE5\u533A",x:-442,z:98,height:6,kind:"service",area:"\u897F\u533A",rank:22,note:"\u53CC\u78B3\u5B66\u79D1\u4EA4\u53C9\u4E0E\u79D1\u6280\u521B\u65B0\u4E2D\u5FC3\u5EFA\u8BBE\u533A\u57DF\u3002\u56F4\u6321\u8303\u56F4\u53C2\u8003\u6821\u65B9\u901A\u884C\u56FE\uFF0C\u5305\u62EC\u5317\u6E56\u897F\u5CB8\u5C40\u90E8\u7528\u5730\u3002\u5177\u4F53\u65BD\u5DE5\u8FDB\u5EA6\u4E3A\u793A\u610F\u3002",pose:[23,190,36]},{id:125,name:"\u4E00\u671F\u5BBF\u820D\u53CA\u5317\u533A\u98DF\u5802",x:215,z:-425,height:17,kind:"home",area:"\u5317\u533A",rank:34,note:"\u6821\u56ED\u5317\u4FA7\u5728\u5EFA\u533A\u57DF\u3002\u6821\u65B9\u6D88\u606F\u663E\u793A\u90E8\u5206\u697C\u680B\u4E3B\u4F53\u5DF2\u5C01\u9876\uFF0C\u65BD\u5DE5\u573A\u666F\u4E3A\u6982\u7565\u793A\u610F\u3002",pose:[35,310,32]},{id:126,name:"\u4E8C\u671F\u5BBF\u820D\u65BD\u5DE5\u533A",x:-119,z:-314,height:6,kind:"home",area:"\u5317\u533A",rank:20,note:"\u5317\u533A\u7530\u5F84\u573A\u897F\u4FA7\u7684\u5EFA\u8BBE\u7528\u5730\uFF0C\u56F4\u6321\u8303\u56F4\u4F9D\u636E\u5B66\u6821 2026 \u5E74 11 \u6708\u901A\u884C\u56FE\u8FD1\u4F3C\u7ED8\u5236\u3002",pose:[27,185,32]},{id:127,name:"\u8BFB\u4E66\u697C",x:339,z:0,height:6,kind:"study",area:"\u4E1C\u533A",rank:16,note:"\u4E8C\u53F7\u5B9E\u9A8C\u697C\u5357\u4FA7\uFF0C\u6BD7\u90BB\u4FDD\u536B\u5904\u3002",pose:[7,97,28]},{id:128,name:"\u5357\u533A\u4F53\u80B2\u4F11\u95F2\u5E7F\u573A",x:222.5,z:353,height:4,kind:"sport",area:"\u5357\u533A",rank:51,note:"\u4E03\u6559\u4EE5\u5357\uFF0C\u84DD\u8272\u7403\u573A\u548C\u5065\u8EAB\u5668\u68B0\u65C1\u6709\u5706\u5F62\u6821\u5FBD\u5E7F\u573A\u3002\u6821\u65B9 2026 \u5E74 11 \u6708\u901A\u544A\u5C01\u95ED\u5E7F\u573A\u897F\u4FA7\u4E0E 48\u300149 \u53F7\u697C\u4E4B\u95F4\u7684\u9053\u8DEF\uFF0C\u884C\u4EBA\u548C\u8F66\u8F86\u5747\u987B\u7ED5\u884C\u3002",pose:[-11,84,36],alias:"\u7FBD\u6BDB\u7403 \u5065\u8EAB \u5355\u53CC\u6760"},{id:129,name:"\u6821\u8BAD\u77F3",x:-7,z:49.92,height:2.8,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:19,note:"\u56FE\u4E66\u9986\u5317\u4FA7\u8349\u5730\u4E0A\u7684\u666F\u77F3\uFF0C\u5206\u4E24\u884C\u523B\u7740\u201C\u7B03\u5B66 \u5F18\u6BC5\uFF0C\u660E\u5FB7 \u6D4E\u4E16\u201D\u3002\u8349\u5730\u548C\u8E0F\u6B65\u53C2\u7167\u5B66\u6821 2026 \u5E74\u590F\u5B63\u5B9E\u62CD\u3002",pose:[166,9.1,9],alias:"\u7B03\u5B66 \u5F18\u6BC5 \u660E\u5FB7 \u6D4E\u4E16"},{id:130,name:"\u9752\u5E74\u6E56\u4EB2\u6C34\u53F0",x:135,z:-263.55,height:3.72,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:21,note:"\u6821\u533B\u9662\u524D\u7684\u6E56\u5CB8\u6709\u84DD\u8272\u4E0E\u94F6\u8272\u91D1\u5C5E\u6846\u67B6\u3002\u6A21\u578B\u6309\u6821\u56ED\u98CE\u666F\u7167\u7247\u53CA\u5CB8\u7EBF\u63A8\u7B97\u4F4D\u7F6E\u3002",pose:[-29,31,13],alias:"\u9752\u5E74\u6E56\u5E73\u53F0 \u6EE8\u6C34\u5E73\u53F0"},{id:131,name:"\u5357\u533A\u949F\u5854",x:338.35,z:412.68,height:31.25,kind:"nature",area:"\u5357\u533A",rank:30,note:"25 \u53F7\u516C\u5BD3\u4E1C\u5357\u89D2\u7684\u949F\u5854\uFF0C\u9876\u90E8\u6709\u65B9\u5F62\u5F00\u53E3\uFF0C\u5357\u9762\u548C\u897F\u9762\u8BBE\u6709\u8868\u76D8\u3002\u6A21\u578B\u91CC\u7684\u6307\u9488\u4E0E\u9009\u5B9A\u7684\u5317\u4EAC\u65F6\u95F4\u540C\u6B65\u3002",pose:[-29,48,10,16.2],alias:"\u5927\u949F \u949F\u697C \u65F6\u949F"},{id:132,name:"\u521D\u5FC3\u77F3",x:-55.4,z:49.62,height:2.88,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:14,note:"\u56FE\u4E66\u9986\u524D\u7AD6\u523B\u201C\u521D\u5FC3\u201D\u7684\u666F\u77F3\u3002\u77F3\u5F62\u53C2\u8003\u5B66\u6821\u62DB\u751F\u5BA3\u4F20\u7247\uFF0C\u5177\u4F53\u4F4D\u7F6E\u6839\u636E\u753B\u9762\u63A8\u4F30\u3002",pose:[-158,8.7,8],alias:"\u521D\u5FC3"}];var Qn=[[21,"\u6821\u533B\u9662",156.5,-287.68,3.1568,3.9],[8,"\u7B2C\u4E94\u6559\u5B66\u697C",139.22,-315.45,0,3.9],[2,"\u9752\u4E91\u9986",388.13,-338.51,.0177,3.9],[1,"\u56FD\u9645\u57F9\u8BAD\u4E2D\u5FC3",443.16,-335.31,-.7726,3.9],[14,"\u7BA1\u7406\u5B66\u9662",372.54,-280.66,3.1255,3.9],[14,"\u4F1A\u8BA1\u5B66\u9662",390.28,-261.7,-.0161,3.9],[17,"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",395.18,-230.86,3.1469,3.9],[17,"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",386.46,-176.48,.0053,3.9],[13,"\u7B2C\u4E8C\u529E\u516C\u697C",509.79,-206.9,1.5689,3.9],[12,"\u57FA\u5EFA\u5904",554.8,-247.3,.4047,3.9],[12,"\u540E\u52E4\u5904",532.34,-253.99,.4047,3.9],[28,"\u6821\u56E2\u59D4",465.73,-121.86,3.1371,3.9],[26,"\u7B2C\u4E09\u6559\u5B66\u697C",513.31,6.78,-.0036,3.9],[30,"\u7B2C\u4E00\u5B9E\u9A8C\u697C",321.2,-56.99,.0049,3.9],[29,"\u9636\u4E09\u9636\u56DB",389.88,-55.31,.0049,3.9],[34,"\u6863\u6848\u7BA1\u7406\u4E2D\u5FC3",253.86,-106.2,-.0027,3.9],[34,"\u4E2D\u56FD\u5EFA\u8BBE\u94F6\u884C",291.57,-153.42,-1.5735,3.9],[43,"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662",224.39,-40.46,3.1607,3.9],[44,"\u7B2C\u4E09\u5B9E\u9A8C\u697C",232.41,9.03,.0191,3.9],[42,"\u7B2C\u4E8C\u6559\u5B66\u697C",255.42,-17.88,.036,3.9],[33,"\u7B2C\u4E8C\u5B9E\u9A8C\u697C",328.92,-7.93,.0019,3.9],[32,"\u9636\u4E94\u9636\u516D",390.03,-3.16,.0019,3.9],[80,"\u7B2C\u4E03\u6559\u5B66\u697C",205.7,271.78,3.1541,3.9],[68,"\u5B66\u751F\u5DE5\u4F5C\u697C",305.77,306.97,.0071,3.9],[68,"\u201C\u4E00\u7AD9\u5F0F\u201D\u5B66\u751F\u793E\u533A",272.96,278.55,1.5779,3.9],[65,"\u7B2C\u516D\u6559\u5B66\u697C",220.94,136.37,3.1339,3.9],[65,"\u7B2C\u516D\u6559\u5B66\u697C",221.11,158.99,-.0077,3.9],[61,"\u7B2C\u4E00\u529E\u516C\u697C",299.86,68.71,3.1466,3.9],[54,"\u7B2C\u4E94\u5B9E\u9A8C\u697C",366.02,39.17,3.1209,3.9],[54,"\u5B9E\u8BAD\u697C",364.72,79.55,-.0207,3.9],[11,"\u7ECF\u6D4E\u5B66\u9662",527.34,-291.39,5.2013,3.9],[11,"\u516C\u5171\u7BA1\u7406\u5B66\u9662",516.83,-317.06,2.0597,3.9],[20,"\u7B2C\u56DB\u6559\u5B66\u697C",264.57,-187.08,.0098,3.9],[18,"\u7B2C\u4E00\u6559\u5B66\u697C",334.73,-220.03,3.152,3.9],[24,"\u7ECF\u6D4E\u7814\u7A76\u6240",481,-113.55,3.1416,3.9],[15,"\u9A6C\u514B\u601D\u4E3B\u4E49\u5B66\u9662",405,-255.55,3.1416,3.9],[15,"\u6CD5\u5B66\u9662",405,-234.45,0,3.9],[90,"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",-105.81,-18.47,0,3.5],[90,"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",-102.81,-10.6,0,3.5],[4,"\u6559\u5DE5\u9910\u5385",264.18,-306.5,.0103,3.5],[47,"\u6C11\u65CF\u98DF\u5802",92,8.01,0,3.5],[45,"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802",157.36,-14.31,-.006,3.5],[46,"\u534E\u6DA6\u8D85\u5E02",115.6,-.94,0,3.5],[127,"\u8BFB\u4E66\u697C",332.5,6.06,0,3.5],[63,"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802",302.84,209.04,3.1379,3.5],[62,"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",299.56,168.86,3.1532,3.5],[50,"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802",464.15,157.55,.0194,3.5],[23,"\u534E\u6DA6\u8D85\u5E02",518.46,-103.02,.0169,3.5],[89,"\u5B66\u751F\u516C\u5BD38\u53F7\u697C",-103.94,-57.07,.0072,2.5],[69,"\u5B66\u751F\u516C\u5BD333\u53F7\u697C",357.65,378.59,-.0094,2.5],[88,"\u5B66\u751F\u516C\u5BD39\u53F7\u697C",-110.12,-95.2,.0238,2.5],[87,"\u5B66\u751F\u516C\u5BD310\u53F7\u697C",-114.76,-132.35,-.0088,2.5],[86,"\u5B66\u751F\u516C\u5BD311\u53F7\u697C",-114.94,-170.59,.013,2.5],[85,"\u5B66\u751F\u516C\u5BD312\u53F7\u697C",-125.94,-233.5,1.5708,2.5],[9,"5\u53F7\u6559\u5E08\u516C\u5BD3",96,-316.06,0,2.5],[7,"4\u53F7\u6559\u5E08\u516C\u5BD3",128.62,-342.41,-.0038,2.5],[5,"2\u53F7\u6559\u5E08\u516C\u5BD3",203.07,-344.46,-.0064,2.5],[6,"1\u53F7\u6559\u5E08\u516C\u5BD3",203.13,-313.19,-.0078,2.5],[3,"3\u53F7\u6559\u5E08\u516C\u5BD3",329.11,-344.84,-.0098,2.5],[25,"\u5B66\u751F\u516C\u5BD340\u53F7\u697C",495,-77.56,0,2.5],[27,"\u5B66\u751F\u516C\u5BD339\u53F7\u697C",488.56,-20.3,-.0101,2.5],[41,"\u5B66\u751F\u516C\u5BD35\u53F7\u697C",80.19,-58.13,.0097,2.5],[38,"\u5B66\u751F\u516C\u5BD33\u53F7\u697C",136.98,-57.9,.0161,2.5],[36,"\u5B66\u751F\u516C\u5BD31\u53F7\u697C",196.2,-57.27,0,2.5],[40,"\u5B66\u751F\u516C\u5BD36\u53F7\u697C",78.79,-96.47,.0037,2.5],[37,"\u5B66\u751F\u516C\u5BD34\u53F7\u697C",137.21,-94.89,.0157,2.5],[35,"\u5B66\u751F\u516C\u5BD32\u53F7\u697C",195.5,-95.55,.0154,2.5],[39,"\u5B66\u751F\u516C\u5BD37\u53F7\u697C",79.03,-133.38,.0096,2.5],[64,"\u5B66\u751F\u516C\u5BD341\u53F7\u697C",212.5,54.94,0,2.5],[48,"\u5B66\u751F\u516C\u5BD343\u53F7\u697C",422.27,100.76,9e-4,2.5],[55,"\u5B66\u751F\u516C\u5BD314\u53F7\u697C",379.27,100.85,.0083,2.5],[56,"\u5B66\u751F\u516C\u5BD315\u53F7\u697C",379.28,132.14,.0256,2.5],[57,"\u5B66\u751F\u516C\u5BD316\u53F7\u697C",377.85,165.6,.0114,2.5],[59,"21\u53F7\u697C",343.34,193.55,1.5651,2.5],[60,"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",377.27,230.58,3.1484,2.5],[60,"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",377.13,249.92,.0068,2.5],[66,"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",378.8,267.85,3.1469,2.5],[66,"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",378.7,285.47,.0053,2.5],[67,"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",378.09,303.11,3.153,2.5],[67,"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",377.83,325.69,.0114,2.5],[53,"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",448.9,225.22,3.1432,2.5],[53,"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",448.86,247.64,.0016,2.5],[52,"\u5B66\u751F\u516C\u5BD345\u53F7\u697C",468.69,206.04,-.0023,2.5],[51,"\u5B66\u751F\u516C\u5BD344\u53F7\u697C",414.91,120.9,1.5768,2.5],[49,"\u5B66\u751F\u516C\u5BD346\u53F7\u697C",495.57,126.73,1.5602,2.5],[79,"\u5B66\u751F\u516C\u5BD323\u53F7\u697C",280.64,361.73,-.0021,2.5],[78,"\u5B66\u751F\u516C\u5BD324\u53F7\u697C",276.55,367.69,1.5512,2.5],[77,"\u5B66\u751F\u516C\u5BD325\u53F7\u697C",280.11,417.35,-.0086,2.5],[76,"\u5B66\u751F\u516C\u5BD326\u53F7\u697C",276.47,423.81,1.5796,2.5],[75,"\u5B66\u751F\u516C\u5BD327\u53F7\u697C",319.09,453.03,3.1591,2.5],[74,"\u5B66\u751F\u516C\u5BD328\u53F7\u697C",362.46,469.18,3.1347,2.5],[73,"\u5B66\u751F\u516C\u5BD329\u53F7\u697C",410.16,483.69,3.1416,2.5],[72,"\u5B66\u751F\u516C\u5BD330\u53F7\u697C",398.06,444.42,1.5708,2.5],[71,"\u5B66\u751F\u516C\u5BD331\u53F7\u697C",362.22,442.08,-.0121,2.5],[70,"\u5B66\u751F\u516C\u5BD332\u53F7\u697C",404.06,389.42,1.5708,2.5],[84,"\u5B66\u751F\u516C\u5BD313\u53F7\u697C",-82,-226.56,0,2.5],[82,"\u5B66\u751F\u516C\u5BD349\u53F7\u697C",59.42,355.44,0,2.5],[103,"\u5B66\u751F\u516C\u5BD347\u53F7\u697C",58.42,392.44,0,2.5],[104,"\u5B66\u751F\u516C\u5BD348\u53F7\u697C",139.56,373.42,1.5708,2.5],[16,"\u5706\u5385",418,-165.9,0,4.8],[18,"\u4E00\u6559\u5357\u4FA7",334.6,-180,0,5.4],[28,"\u79D1\u5B66\u4F1A\u5802\u5357\u4FA7",440,-61.3,0,5.9],[34,"\u8001\u56FE\u4E66\u9986",294,-141,-1.57,4],[91,"\u56FE\u4E66\u9986\u5317\u95E8",-30,64,3.14,6],[91,"\u56FE\u4E66\u9986\u5357\u95E8",-29,140,0,4.6],[92,"\u56DB\u53F7\u5B9E\u9A8C\u697C",35,259,-1.57,4],[95,"\u4F53\u80B2\u9986",-529,-77,-1.57,6],[94,"\u4F53\u80B2\u9986\u526F\u9986",-529,-182,-1.57,5],[96,"\u56FD\u6559",-559,91,3.14,6],[109,"\u51B7\u94FE",-287,146.4,3.14,4.4]],Na={1:[448.23,-327.87,443.16,-335.31,4.73],2:[394.15,-318.8,388.13,-338.51,6.16],3:[318,-331,329,-346,6],4:[264.51,-293.16,264.18,-306.5,4.74],5:[188.77,-336.73,203.07,-344.46,7.18],6:[177.04,-340.67,203.02,-327.11,8.99],7:[144.28,-334.16,128.62,-342.41,7.66],8:[129,-300,139,-316,7],9:[98.18,-307.33,96,-316.06,4.73],10:[73.32,-351.55,65.26,-355.55,2.1],11:[510.22,-331.91,516.83,-317.06,7.18],12:[517.59,-252.75,532.34,-253.99,4.74],13:[540.33,-142.56,530.77,-171.79,9.72],14:[377.46,-242.01,390.28,-261.7,7.57],15:[420.63,-263.86,405,-255.55,7.57],16:[428,-149,419,-177,5],17:[391.68,-155.05,386.46,-176.48,7.9],18:[332.2,-152,334,-180,11],19:[343.37,-158.02,305,-182,13],20:[272.24,-246.01,264.87,-217.65,8.91],21:[158.2,-296.52,156.5,-287.68,4.73],22:[202.93,-184.43,199,-200.2,3.36],23:[503.98,-95.64,518.46,-103.02,4.74],24:[478.22,-122.11,481,-113.55,4.73],25:[496.85,-59.96,495,-77.56,7.57],26:[518.38,22.21,513.31,6.78,7.18],27:[474.29,-12.52,488.56,-20.3,7.18],28:[452,-45,440,-64,6],29:[387.06,-46.77,389.88,-55.31,4.05],30:[320.06,-46.6,321.2,-56.99,5.22],31:[341.47,-92.25,335,-86,4.73],32:[392.54,6.98,390.03,-3.16,4.05],33:[344.52,-42.11,350.58,-27.03,7.18],34:[303,-146,270,-141,8],35:[217.35,-83.49,195.5,-95.55,8.99],36:[188.8,-44.45,196.2,-57.27,6.69],37:[120.63,-74.34,137.21,-94.89,8.99],38:[157.54,-46.54,136.98,-57.9,8.99],39:[103.5,-120.06,79.03,-133.38,8.99],40:[58.82,-84.09,78.79,-96.47,8.99],41:[100.84,-46.9,80.19,-58.13,8.99],42:[249.72,1.92,255.42,-17.88,8.64],43:[229.15,-49.76,224.39,-40.46,5.22],44:[235.71,23.46,232.41,9.03,6.69],45:[150.33,.34,157.36,-14.31,4.74],46:[111.03,13.14,115.6,-.94,3.36],47:[82.38,-53.71,78.46,-40.95,3.36],48:[445.96,118.01,422.27,100.76,8.99],49:[467.61,117.97,495.57,126.73,8.99],50:[458.36,174.27,464.15,157.55,3.36],51:[406.02,103.94,414.91,120.9,8.15],52:[493.58,221.51,468.69,206.04,8.99],53:[467.75,271.9,448.86,247.64,8.99],54:[375.61,24.3,366.02,39.17,7.66],55:[403.75,114.13,379.27,100.85,8.99],56:[362.14,140.69,379.28,132.14,8.15],57:[366.57,192.64,377.85,165.6,8.99],58:[425.44,213.86,436.66,202.1,2.1],59:[324.31,195.66,343.34,193.55,7.57],60:[384.68,208.28,377.27,230.58,8.99],61:[308.17,36.1,299.86,68.71,7.37],62:[305.22,152.09,299.56,168.86,3.36],63:[308.87,193.95,302.84,209.04,4.74],64:[224.98,76.54,212.5,54.94,7.57],65:[230.22,107.05,220.94,136.37,9.23],66:[400.24,252.44,378.8,267.85,8.99],67:[359.53,348.57,377.83,325.69,8.99],68:[296.06,336.14,305.77,306.97,7.49],69:[350.83,407.08,357.65,378.59,8.99],70:[379.25,392.03,404.06,389.42,7.57],71:[370.69,467.09,362.22,442.08,8.99],72:[387.92,460.66,398.06,444.42,7.57],73:[432.55,469.7,410.16,483.69,8.99],74:[355.54,442.21,362.46,469.18,8.99],75:[310.95,426.4,319.09,453.03,8.99],76:[247.36,420.5,276.47,423.81,8.99],77:[317.15,441.72,306.49,415.99,8.99],78:[250.81,361.81,276.55,367.69,8.99],79:[328.88,379.33,306.4,360.54,8.99],80:[186.37,249.77,205.7,271.78,9.32],81:[96.89,332.18,110.76,323.71,3.36],82:[46.58,381.77,59.42,355.44,8.99],83:[-2.38,-62.26,-16.77,-54.72,2.1],84:[-59.97,-214.85,-82,-226.56,8.99],85:[-146,-207,-120,-228,8],86:[-128.43,-147.9,-114.94,-170.59,8.99],87:[-92.15,-113.71,-114.76,-132.35,8.99],88:[-89.13,-79.18,-110.12,-95.2,8.99],89:[-83.27,-45.88,-103.94,-57.07,8.99],90:[-112.81,2.21,-102.81,-10.6,4.74],91:[-33,30,-30,72,14],92:[37,261,-21,255,13],93:[-431,-194,-365,-232,4],94:[-520,-142,-557,-170,8],95:[-518,-136,-564,-72,10],96:[-541.53,46.03,-562,88,13],97:[283.23,4.21,274,-.7,2.1],98:[339.78,-9.09,332.5,-3.8,2.1],99:[-434.01,222.03,-449.89,225.49,3.36],100:[-389.78,231.45,-396.57,247.79,2.1],101:[-23.72,368.09,-31,362.8,2.1],102:[-143.54,-254.08,-136.49,-246.36,2.1],103:[74.05,400.74,58.42,392.44,7.66],104:[115.84,365.71,139.56,373.42,8.99],105:[596,24,551,22,10],106:[591,-139,568,-139,3.2],107:[-679,18,-655,19,3],108:[-110,366,-110,349,2.4],109:[-285,137,-269,160,6],110:[-301,-9,-265,-96,2],111:[-285,31,-261,110,3.3],112:[134,-171,116,-221,1.3],113:[490,-234.5,487,-251,2.4],114:[222,243.5,230,220,1.2],115:[23,-219,-26,-276,1.7],116:[-41,-33,-18,-16,2.1],117:[-4,-99,13,-124,1.8],118:[-32,-121,-51,-140,1.8],119:[241,-65,265,-74,1.9],120:[294,-251,279,-271,1.3],121:[353,-139,333,-139,2.1],122:[-128,10,-154,12.5,1.4],123:[48,118,65,135,3.6],124:[-490,16,-461,74,4.5],125:[270,-367,254,-428,13],126:[-174,-235,-141,-310,4],127:[330.8,22.22,332.5,6.06,2.43],128:[230,359,214,337,2.2],129:[-6,44.8,-7,49.9,1.51],130:[138.5,-267.2,134.5,-263.1,1.43],131:[321,449.1,338.35,412.68,14.5],132:[-57.62,45.2,-55.4,49.62,1.51]};var it=e=>Ua[+e-1],tr=Ua.slice().sort((e,t)=>t.rank-e.rank);function v_(e){return Qn.filter(t=>t[0]===e)}var hl=e=>e<10?"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[e]:e<100?(e<20?"":hl(Math.floor(e/10)))+"\u5341"+(e%10?hl(e%10):""):String(e),__=tr.map(e=>{let t=[e.name,...(e.alias||"").trim().split(/\s+/),...v_(e.id).map(o=>o[1])],i=e.name.match(/^第([一二三四五六七])学生食堂/),r=e.name.match(/^学生公寓(\d+)号楼/),a=e.name.match(/^(\d+)号教学楼/);if(i)for(let o of[i[1],"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03".indexOf(i[1])])t.push(...["\u98DF","\u98DF\u5802","\u9910","\u9910\u5385","\u53F7\u98DF\u5802"].map(l=>o+l),"\u7B2C"+o+"\u98DF\u5802");if(r){let o=r[1];for(let l of["\u5BBF\u820D","\u516C\u5BD3","\u5BDD\u5BA4","\u5B66\u751F\u516C\u5BD3"])t.push(l+o,o+l,o+"\u53F7"+l);t.push(o+"\u53F7\u697C")}a&&t.push(a[1]+"\u6559",a[1]+"\u6559\u5B66\u697C","\u7B2C"+a[1]+"\u6559\u5B66\u697C");let n=t.concat(e.full||"").join(" ").toLowerCase().normalize("NFKC"),s=n+" "+n.replace(/\d+/g,o=>hl(+o));return{p:e,full:s,keys:new Set(s.split(/\s+/))}});function ka(e){let t=e.trim().toLowerCase().normalize("NFKC");if(!t)return[];if(/^#\d+$/.test(t))return[it(t.slice(1))].filter(Boolean);let i=[...new Set([t,t.replace(/\s+/g,""),t.replace(/第?([一二三四五六七八九1-9])教(?:学楼)?/,"$1\u6559")].filter(Boolean))],r=[];for(let{p:n,full:s,keys:o}of __){let l=0;for(let h of i){let c=h.match(/\d+/g);if(c&&!c.every(g=>s.match(/\d+/g)?.includes(g)))continue;let p=h.split(/\s+/).every(g=>s.includes(g)),u=0;if(h.length>1){for(let g of s)if(g===h[u]&&u++,u===h.length)break}let m=n.name===h?180:o.has(h)?136:n.name.startsWith(h)?110:s.includes(h)?90:p?60:u===h.length?25:0;l=Math.max(l,m*(h===t?1:.85))}l&&r.push({p:n,score:l+n.rank*.11})}let a=r.some(n=>n.score>=60);return r.filter(n=>!a||n.score>=40).sort((n,s)=>s.score-n.score).map(n=>n.p)}var za=e=>'<span class="roundIcon" style="--accent:'+Cr(e)+'">'+Se(en(e),20)+"</span>";function Sr(e,t=""){return'<button class="result" data-place="'+e.id+'">'+za(e)+'<span class="label">'+e.name+'<span class="hint">'+(t||e.area+" \xB7 "+Rr[e.kind][0])+"</span></span>"+Se("ChevronRight",16)+"</button>"}function Gc(e,t,i){e.ground(t,i);let r=Vc(e.ray.ray);return r?it(r):null}var Xc=class{constructor(e){this.box=e,this.category="all",this.enabled=!0,this.nodes=tr.map(t=>{let i=document.createElement("button");return i.style.setProperty("--accent",Cr(t)),i.dataset.place=t.id,i.innerHTML='<span class="pin">'+Se(en(t),14,2.1)+"</span>"+t.name,i.hidden=!0,e.append(i),{p:t,el:i,pos:new I(t.x,t.height+1,t.z),small:t.rank<41&&!t.rooms}})}layout(e,t,i){let r=e.canvas,a=r.clientWidth,n=r.clientHeight,s=a<=690,o=s?8:Math.min(22,Math.max(9,Math.round(a*n/86500))),l=new I,h=i.slice(),c=0,p=this.nodes.slice();if(t){let u=p.findIndex(m=>m.p===t);u>=0&&p.unshift(...p.splice(u,1))}for(let{p:u,el:m,pos:g,small:v}of p){let d=t===u,f=e.top?e.s.d*Math.min(1,e.aspect):g.distanceTo(e.camera.position),w=this.category!=="all"?2800:u.rank>=70?2700:u.rank>=52?1e3:u.rank>=41?670:390;if(!this.enabled||!d&&(!tn(u,this.category)||c>=o||f>w)){m.hidden=!0;continue}if(!d&&!e.top){if(f>Math.max(140,e.s.d*1.9)&&e.camera.position.y<145){m.hidden=!0;continue}if(!Da(e.camera.position,g,u.id)){m.hidden=!0;continue}}if(l.copy(g),e.top&&(l.y=0),l.project(e.camera),l.z>1||l.z<-1){m.hidden=!0;continue}let _=v&&!d&&this.category==="all",b=(s?12:13)*u.name.length+(_?12:45),R=s?27:30,A=Math.round(a*.5*(l.x+1)),E=Math.round(n*.5*(1-l.y))-(_?6:R+16),D={left:A-b*.5,right:A+b*.5,top:E,bottom:E+R+10};if(D.left<5||D.right>a-5||D.top<5||D.bottom>n-4||h.some(M=>M.left<D.right+10&&M.right>D.left-10&&M.top<D.bottom+10&&M.bottom>D.top-10)){m.hidden=!0;continue}m.classList.toggle("current",d),m.classList.toggle("minor",_),m.style.transform="translate("+A+"px,"+E+"px) translateX(-50%)",m.hidden=!1,h.push(D),c++}}},x_='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h7v16h-7M3 12h11m-4-4 4 4-4 4"/></svg>',Wc='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';function qc(e){let t=new Map;for(let d of Object.keys(mt)){if(!e.available.has(d))continue;let f=mt[d][0];if(!t.has(f)){let w=it(f);t.set(f,{p:w,rooms:[],doors:Qn.filter(_=>_[0]===f).map(_=>[_[2],_[3]]),a:Na[f]})}t.get(f).rooms.push(d)}let i=document.createElement("button"),r=document.createElement("section");i.id="nearRoom",i.type="button",i.hidden=!0,r.id="sameBuilding",r.hidden=!0,r.setAttribute("aria-label","\u5BA4\u5185\u573A\u666F"),document.body.append(i,r);let a=null,n=null,s=null,o=1e4,l=1e4,h=document.getElementById("interiorTitle");function c(){let d=h.getBoundingClientRect();i.style.top=Math.ceil(d.bottom+10)+"px",i.style.left=Math.round(d.left)+"px",!r.hidden&&n&&p(n)}function p(d){let f=(d===i?d:h).getBoundingClientRect();r.style.top=Math.ceil(f.bottom+10)+"px",r.style.left=Math.round(f.left)+"px",r.style.maxHeight=Math.max(99,Math.min(425,innerHeight-f.bottom-34))+"px"}new ResizeObserver(c).observe(h),addEventListener("resize",c);function u(d=!1){r.hidden=!0,n?.setAttribute("aria-expanded","false"),d&&n?.isConnected&&!n.hidden&&n.focus({preventScroll:!0}),n=null}function m(d,f){if(n===d)return u(!0);if(f.rooms.length===1){u(),e.enterRoom(f.rooms[0]);return}u(),n=d,d.setAttribute("aria-expanded","true"),r.replaceChildren();let w=document.createElement("strong");w.textContent=f.p.name,r.appendChild(w);for(let _ of f.rooms){let b=document.createElement("button"),R=document.createElement("span"),A=document.createElement("small");b.type="button",b.dataset.switchRoom=_,R.textContent=mt[_][1],A.textContent=mt[_][2],b.append(R,A),b.setAttribute("aria-current",String(_===e.roomId)),b.onclick=()=>{u(),_!==e.roomId?e.enterRoom(_):e.cancelPending()},r.append(b)}r.hidden=!1,p(d),r.querySelector('button[aria-current="true"],button')?.focus({preventScroll:!0})}function g(d){let f=null,w=1/0;for(let _ of t.values()){let{p:b,a:R,doors:A}=_;if(Math.hypot(d.x-b.x,d.z-b.z)>196)continue;let E=R&&Math.hypot(R[0]-d.x,R[1]-d.z)<7.6?20.2:1/0;for(let[D,M]of A){let y=D-d.x,P=M-d.z,O=Math.hypot(y,P);O>26||O>=E||(O<7||Da(d,{x:D,y:2,z:M},b.id))&&(E=O)}E<w&&(w=E,f=_)}return f}function v(){let d=e.roomId,f=e.nav,w=f.camera.position,_=f.s.d<.01&&!e.room&&!e.declutter&&f.mode!=="map"&&!e.guide?.mapLine;if(n&&(!n.isConnected||n===i&&!_||s!==d)&&u(),d&&e.room){let E=document.querySelector("#interiorTitle h2"),D=t.get(mt[d]?.[0]);if(E&&D?.rooms.length>1&&!E.querySelector(".chooseRoom")){let M=document.createElement("button");M.type="button",M.className="chooseRoom",M.textContent=mt[d][1],M.insertAdjacentHTML("beforeend",Wc),M.setAttribute("aria-label",mt[d][1]+"\uFF0C\u5207\u6362\u540C\u4E00\u680B\u697C\u5185\u7684\u573A\u666F"),M.setAttribute("aria-controls",r.id),M.setAttribute("aria-expanded","false"),E.replaceChildren(M),M.onclick=y=>{y.stopPropagation(),m(M,D)}}}if(s=d,!_){i.hidden=!0,a=null;return}if(a&&Math.hypot(w.x-o,w.z-l)<.4)return;o=w.x,l=w.z;let b=g(w);if(a===b||(n===i&&u(),a=b,i.hidden=!b,!b))return;c();let R=b.rooms.length===1,A=R?mt[b.rooms[0]][1]:b.p.name;i.innerHTML=x_+"<span>\u8FDB\u5165"+A+"</span>"+(R?"":Wc),R?i.removeAttribute("aria-controls"):i.setAttribute("aria-controls",r.id),i.setAttribute("aria-expanded","false")}return i.onclick=d=>{d.stopPropagation(),a&&m(i,a)},document.addEventListener("pointerdown",d=>{n&&!n.contains(d.target)&&!r.contains(d.target)&&u()},!0),document.addEventListener("keydown",d=>{if(n&&(d.key==="Escape"&&(d.preventDefault(),d.stopImmediatePropagation(),u(!0)),d.key==="ArrowDown"||d.key==="ArrowUp")){d.preventDefault(),d.stopImmediatePropagation();let f=Array.from(r.querySelectorAll("button")),w=f.indexOf(document.activeElement);f[(f.length+w+(d.key==="ArrowDown"?1:-1))%f.length].focus()}},!0),{refresh:v,close:u}}var cl=136,Ti=[-720-cl,-560,1400+2*cl,1100],_i=2;function y_({campusMap:e,surroundings:t,closures:i}){let r=document.createElement("canvas");r.width=Math.ceil(Ti[2]*_i),r.height=Math.ceil(Ti[3]*_i);let a=r.getContext("2d");a.setTransform(_i,0,0,_i,-Ti[0]*_i,-Ti[1]*_i),a.fillStyle="#f0f1e9",a.fillRect(...Ti),a.lineJoin="round";function n(s,o,l,h=.68){a.beginPath();for(let c of s){a.moveTo(c[0][0],c[0][1]);for(let p=1;p<c.length;p++)a.lineTo(c[p][0],c[p][1]);a.closePath()}a.fillStyle=o,a.fill("evenodd"),l&&(a.strokeStyle=l,a.lineWidth=h,a.stroke())}for(let s of t.roads)n(s,"#fff","#dfddd5",1.3);for(let s of t.forecourt)n(s,"#e4e5de");for(let s of t.river)n(s,"#94c7e5");for(let[s,o,l,h,c]of t.blocks)s<Ti[0]-l||s>Ti[0]+Ti[2]+l||(a.save(),a.translate(s,o),a.rotate(c),a.fillStyle="#d9d8d1",a.fillRect(-l/2,-h/2,l,h),a.restore());n([e.campus],"#c8dfc9","#85ad99",1.8);for(let s of e.walk)n(s,"#e8ece1");for(let s of e.water)n(s,"#92cced","#75b0d7",.73);for(let s of e.parking)n(s,"#e6e9df");for(let s of e.road)n(s,"#fffefd","#f6f6ef",.82);for(let s of[...e.works,...i.map(o=>o.polygon)]){n([s],"#f0d5b5","#c58a53",1);let o=s.map(m=>m[0]),l=s.map(m=>m[1]),h=Math.min(...o),c=Math.max(...o),p=Math.min(...l),u=Math.max(...l);a.save(),a.clip(),a.beginPath(),a.lineWidth=2,a.strokeStyle="#dfae7e";for(let m=h;m<c+u-p;m+=9)a.moveTo(m,p),a.lineTo(m-(u-p),u);a.stroke(),a.restore()}return Hc(a,_i*cl),a.fillStyle="#d6a897",a.beginPath(),a.roundRect(-57,-351,100,164,48),a.fill(),a.fillStyle="#8fc096",a.beginPath(),a.roundRect(-47,-341,80,144,38),a.fill(),r}var M_={96:"\u56FD\u9645\u6559\u80B2\u4E2D\u5FC3",115:"\u5317\u533A\u7530\u5F84\u573A",118:"\u897F\u533A\u7403\u573A",123:"\u5357\u573A\u65BD\u5DE5\u533A",124:"\u53CC\u78B3\u65BD\u5DE5\u533A",125:"\u4E00\u671F\u5DE5\u5730",126:"\u4E8C\u671F\u5DE5\u5730",128:"\u4F53\u80B2\u5E7F\u573A"},S_=Ua.map(e=>({...e,label:M_[e.id]||e.name.replace(/^学生公寓/,"").replace(/^第([一二三四五])学生食堂$/,"$1\u98DF\u5802").replace(/号教学楼$/,"\u6559").replace(/（[东中]区）/,"")})).filter(e=>e.label.length<=6).sort((e,t)=>t.rank-e.rank);function b_(e,t,i,r,a){let n=a?23:17,s=[[170,170,25,31],[170,19,22,20]];e.save(),e.font="650 "+n+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif',e.textAlign="center",e.textBaseline="middle",e.strokeStyle="rgba(255,255,255,.92)",e.lineJoin="round",e.lineWidth=4.5;for(let o of S_){let l=170+(o.x-t)*r,h=170+(o.z-i)*r,c=o.kind==="gate"&&Math.abs(l-170)<60&&Math.abs(h-170)<50,p=c?170+(h>180?53:-53):h;if(l<12||l>328||p<12||p>328)continue;let u=e.measureText(o.label).width*.5+4,m=n*.55+3;if(!(Math.hypot(Math.abs(l-170)+u,Math.abs(p-170)+m)>162)&&!s.some(([g,v,d,f])=>Math.abs(l-g)<u+d&&Math.abs(p-v)<m+f)&&(s.push([l,p,u,m]),c&&(e.save(),e.strokeStyle="#556f8a",e.lineWidth=1.7,e.beginPath(),e.moveTo(l,p+(h>p?1:-1)*m),e.lineTo(l,h),e.stroke(),e.fillStyle="#355784",e.beginPath(),e.arc(l,h,4,0,2*Math.PI),e.fill(),e.restore()),e.fillStyle=o.id>=123&&o.id<=126?"#9f5420":o.kind==="nature"?"#0b5972":"#213d57",e.strokeText(o.label,l,p),e.fillText(o.label,l,p),s.length>=(a?7:10)))break}e.restore()}function jc(e){let t=document.createElement("button");t.id="walkingCompass",t.hidden=!0,t.type="button";let i=document.createElement("canvas");i.width=i.height=340;let r=document.createElement("span");r.textContent="N",r.setAttribute("aria-hidden","true"),t.append(i,r),document.body.append(t);let a=new I,n=i.getContext("2d"),s=170,o,l=0,h="",c=null,p,u=["\u653E\u5927\u5C0F\u5730\u56FE","\u6536\u8D77\u5C0F\u5730\u56FE","\u663E\u793A\u5C0F\u5730\u56FE"],m=()=>{t.title=u[l],t.setAttribute("aria-label",t.title),t.dataset.mode=String(l)};m();let g=!1,v=!1;function d(){let f=e.nav,w=!v&&f.s.d<.01&&!e.room&&!e.declutter&&f.mode!=="map";if(t.hidden=!w,!w||l===2)return;if(!o){g||(g=!0,e.minimapReady=import("./map-data-MKHOPNEP.js").then(F=>{o=y_(F),d()}).catch(F=>{v=!0,console.warn(F),t.hidden=!0}));return}let _=f.camera;_.getWorldDirection(a);let b=_.position.x,R=_.position.z,A=Math.atan2(a.x,-a.z),E=e.guide?.mapLine,D=innerWidth<690||innerHeight<540,M=[Math.round(b*4),Math.round(R*4),Math.round(A*160),l,D].join();if(M===h&&E===p)return;E!==p&&(p=E,c=null,E?.length&&(c=new Path2D,E.forEach((F,Z)=>{let U=F.x??F[0],j=F.z??F[1];Z===0?c.moveTo(U,j):c.lineTo(U,j)}))),h=M;let y=l===1?320:170,P=340/y;n.setTransform(1,0,0,1,0,0),n.fillStyle="#f0f1e9",n.fillRect(0,0,340,340),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(o,(b-y/2-Ti[0])*_i,(R-y/2-Ti[1])*_i,y*_i,y*_i,0,0,340,340),c&&(n.setTransform(P,0,0,P,s-b*P,s-R*P),n.strokeStyle="#ffffff",n.lineWidth=13/P,n.lineJoin="round",n.lineCap="round",n.stroke(c),n.strokeStyle="#3774d2",n.lineWidth=6/P,n.stroke(c)),l===1&&(n.setTransform(1,0,0,1,0,0),b_(n,b,R,P,D)),n.setTransform(1,0,0,1,s,s),n.rotate(A);let O=n.createRadialGradient(0,0,8,0,0,138);O.addColorStop(0,"rgba(24,112,254,.44)"),O.addColorStop(1,"rgba(24,112,254,0)");let B=Math.min(.791,Math.atan(Math.tan(_.fov*Math.PI/360)*_.aspect));n.fillStyle=O,n.beginPath(),n.moveTo(0,0),n.arc(0,0,138,-Math.PI/2-B,-Math.PI/2+B),n.closePath(),n.fill(),n.lineWidth=6,n.strokeStyle="#fff",n.lineJoin="round",n.fillStyle="#175dcb",n.beginPath(),n.moveTo(0,-30),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.shadowBlur=6,n.shadowColor="rgba(13,39,79,.2)",n.stroke(),n.fill(),n.shadowBlur=0}return t.addEventListener("click",()=>{l=(l+1)%3,h="",m(),d()}),{refresh:d}}async function ul(){let e=new Uint8Array(await gt("./models/surfaces.bin"));if(e.length!==512*512*4)throw Error("Surface atlas size");return e}async function Jc(){let e=await ul(),t=new Qi(e,512,512);return t.wrapS=t.wrapT=_r,t.minFilter=Ot,t.magFilter=bt,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function Zc(e,t,i){for(let r=512,a=23;r>=16&&(t.map(a,i(e.buffer),r,r),r!==16);r/=2,a++){let n=r*4,s=new Uint8Array(r*r);for(let o=0,l=0;o<r;o+=2)for(let h=o*n;h<(o+1)*n;h+=8)for(let c=h;c<h+4;c++)s[l++]=e[c]+e[c+4]+e[c+n]+e[c+4+n]+2>>2;e=s}}var $c={atrium:[null,null,[-30,2.4,60,0],null],reading:[[33,12,85,90],null,null,[-7,12,61,0]],libservice:[[-93,3.7,85,-90],[33,3.7,84,90],[-41.2,3.7,60,0],null],smart:[null,[-310,17.9,178,17],null,null],lecture:[[-233,20.65,203,14],null,null,null],studio:[[-333,20,232,195],[-248,20,199,16],null,null],servicehall:[null,null,null,[303,2.4,256,0]],arena:[null,null,[-570,8,10,180],[-570,8,-115,0]],badminton:[[-518,6,-184,84],[-604,7,-182,264],null,null],canteen:[[186.4,3.2,-12.55,148],[128.3,3.2,-12.55,208],[158,2.8,-13,180],null],thirdcafe:[[328,3.3,180,90],null,[299,3.3,193,180],null],foodcourt:[[335,3.9,231,90],null,[306,3.9,253,180],[300,3.1,207,0]],fifthcafe:[[492,3.1,142,90],null,[466,2.7,158,180],[462,2.7,131,0]],halalcafe:[[105,2.6,-22,90],[51,2.6,-23,270],[77,2.6,7,180],[78,2.6,-44,0]],auditorium:[[255,6,279,90],[185,6,279,270],null,null],dorm:[[338,12,354,90],null,[309,12,363,180],[304,12,340,0]],fiuroom:[null,[-621,13,96,288],null,null]},Qc=[],eu={};for(let[e,t]of Object.entries($c))eu[e]=t.map((i,r)=>i?Qc.push([e,r,...i])-1:-1);if(Qc.length>36)throw Error("Too many window projections");var w_=[-1,-1,-1,-1];function E_(e){return eu[e]||w_}var T_="./models/outlooks.webp";function A_(e,t){if(!t)return null;let{x:i,y:r,z:a,origin:n,step:s}=t,o=$c[e],l=o?.findIndex(Boolean)??-1;return{north:({canteen:0,libservice:180}[e]??(l<0?0:o[l][3]-[90,270,180,0][l]))*Math.PI/180,center:new I(i-1,r-1,a-1).multiplyScalar(.5*s).add(new I(...n)),radius:Math.hypot(i,r,a)*.507*s}}function Yc(e){return new pt({vertexShader:`
      attribute vec4 pigment;
      flat varying float isGlass;
      void main(){
        isGlass=(int(pigment.a*255.+.5)==16&&pigment.b>=pigment.r+.035&&pigment.g>=.77)?1.:0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`flat varying float isGlass;
      void main(){
        if(isGlass${e?"<":">"}.5)discard;
        gl_FragColor=vec4(0.);
      }`,side:Rt,depthWrite:!0,colorWrite:!1,blending:Mi})}function Kc(e){let t=new sa(e,e,vi);return t.minFilter=t.magFilter=Pt,new Bt(e,e,{depthTexture:t,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1})}function R_(e,t){let i=new I,r=new I,a=new I(0,1,0),n=new Ei(-1,1,1,-1,.5,256.5),s=t?null:Yc(!1),o=t?null:Yc(!0),l=null,h=null,c=0,p=new ot;return function(u){let{room:m,world:g,effects:v}=u,{model:d,scene:f}=m,w=d.solarFrame,_=g.u,b=w&&v.level>0&&_.dawn.value>.11&&_.sun.value.y>.023&&_.weather.value.z>.09,R=t?null:d.material.uniforms;if(!b){t?e.roomSun(null):R.beamColor.value.set(0,0,0);return}let A=v.level>1?1536:1024;i.copy(_.sun.value).applyAxisAngle(a,w.north),r.copy(_.sunColor.value).multiplyScalar(.77);let E=[i.x,i.y,i.z,A].join("/"),D=c!==w.stamp||E!==w.key;if(D){w.stamp=++c,w.key=E;let{radius:M,center:y}=w;n.right=n.top=M,n.left=n.bottom=-M,n.position.copy(y).addScaledVector(i,128),n.lookAt(y),n.updateProjectionMatrix(),n.updateMatrixWorld(),p.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)}if(t){e.roomSun(d,n,A,r,D);return}if(l||(l=Kc(A),h=Kc(A)),D){l.setSize(A,A),h.setSize(A,A);let M=d.group.children.at(-1),y=e.getRenderTarget(),P=f.background;M.visible=!1,f.background=null;try{f.overrideMaterial=s,e.setRenderTarget(l),e.render(f,n),f.overrideMaterial=o,e.setRenderTarget(h),e.render(f,n)}finally{e.setRenderTarget(y),f.overrideMaterial=null,f.background=P,M.visible=!0}}R.beamColor.value.copy(r),R.beamDir.value.copy(i),R.beamTexel.value.set(1/A,w.radius*2/A),R.beamMatrix.value.copy(p),R.windowDepth.value=h.depthTexture,R.wallDepth.value=l.depthTexture}}var Oa,Fa;function tu(){return{windows:!!Fa,lighting:!!Oa}}function C_(e){return Gi(e,async t=>{let i=new Image;return i.src=t,await i.decode(),i})}async function P_(e){let t=E_(e);if(t.every(s=>s<0))return null;Fa||(Fa=Promise.all([T_,"./models/sunset.webp","./models/midnight.webp"].map(C_)).catch(s=>{throw Fa=null,s}));let i=await Fa,r=document.createElement("canvas");r.width=2048,r.height=768;let a=r.getContext("2d",{alpha:!1,willReadFrequently:!0});for(let[s,o]of t.entries()){if(o<0)continue;let l=o%6*512,h=Math.floor(o/6)*256;for(let c=0;c<3;c++)a.drawImage(i[c],l,h,512,256,s*512,c*256,512,256)}let n=a.getImageData(0,0,r.width,r.height).data;return r.width=r.height=1,{pixels:new Uint8Array(n.buffer),slots:t.map((s,o)=>s>=0?o:-1)}}async function L_(e){Oa||(Oa=gt("./models/daylight.bin").then(p=>{let u=new DataView(p).getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(p,4,u)));return{buffer:p,start:4+u,info:m}}).catch(p=>{throw Oa=null,p}));let{buffer:t,start:i,info:r}=await Oa;if(!r[e])return null;let[a,n,s,o,l,...h]=r[e],c=4*n*s*o;return{pixels:new Uint8Array(t,i+a,2*c),count:c,x:n,y:s,z:o,step:l,origin:h}}async function es(e){let[t,i]=await Promise.all([P_(e),L_(e)]);return{view:t,grid:i,solarFrame:A_(e,i)}}function iu(e,t){let{grid:i,view:r}=t,a=e.material.uniforms,n=[];e.solarFrame=t.solarFrame;function s(l){return l.minFilter=l.magFilter=bt,l.needsUpdate=!0,n.push(l),l}if(r&&(a.outsideCampus.value=s(new Qi(r.pixels,2048,768)),a.facades.value.set(...r.slots)),i){let{pixels:l,count:h,x:c,y:p,z:u,step:m,origin:g}=i;a.cellOrigin.value.set(...g,m),a.cellSize.value.set(c,p,u),a.transferP.value=s(new Hn(l.subarray(0,h),c,p,u)),a.transferN.value=s(new Hn(l.subarray(h),c,p,u))}let o=e.dispose;e.dispose=()=>{for(let l of n)l.dispose();o()}}function ru(e,t,i){let{grid:r,view:a}=e;if(t.roomWindows(...a?.slots||[-1,-1,-1,-1]),a&&t.map(22,i(a.pixels.buffer),2048,768),r){let{pixels:n,x:s,y:o,z:l,step:h,origin:c}=r;t.radianceVolume(i(n.slice().buffer),s,o,l,h,...c)}else t.radianceVolume(0,0,0,0,1,0,0,0)}function I_(e){let{day:t,amber:i,weather:r}=e.u,a=t.value,n=i.value**2*(1-.74*r.value.x),s=a*(1-.236*r.value.x),o=[.039+s*(.961+.012*n),.051+s*(.949-.307*n),.085+s*(.915-.484*n)],l=[a*(1-n),a*n,1-a];return{windowGain:o,blend:l}}var D_={atrium:1.1,libservice:.91,reading:.69,hall:0,arena:.84,badminton:.56,smart:.31,lecture:.38,studio:.52,greenroom:.58,forum:.18,servicehall:.78,history:.85,auditorium:.31,fiuroom:.51,canteen:.57,foodcourt:.59,thirdcafe:.6,fifthcafe:.57,halalcafe:.58,ruide:.67,dorm:.53};function dl(e,t,i){e.copy(t),e.position.y=-t.position.y,e.up.set(0,-1,0),t.getWorldDirection(i),i.y*=-1,e.lookAt(i.add(e.position)),e.updateMatrixWorld()}function au(e,t){let i=R_(e,t),r=new Ct,a=new I,n=t?null:new Bt(512,320,{minFilter:Ot,magFilter:bt,generateMipmaps:!0,depthBuffer:!0,stencilBuffer:!1}),s=0;return function(o,l,h=!0){let c=o.effects.level,p=o.room,u=h&&c&&l.position.y>=.3?D_[o.roomId]??.5:0,{windowGain:m,blend:g}=I_(o.world);if(i(o),t){e.render(p.scene,l,u,m,g);return}let v=p.model.material.uniforms;v.windowGain.value.set(...m),v.skyBlend.value.set(...g),v.floorFactor.value=0,u>0&&(s!==c&&(n.setSize(c===2?832:480,c===2?512:320),s=c),dl(r,l,a),v.floorMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),v.floorFactor.value=-1,v.floorTexture.value=null,e.setRenderTarget(n),e.render(p.scene,r),e.setRenderTarget(null),v.floorTexture.value=n.texture,v.floorFactor.value=u),e.render(p.scene,l)}}var ha=39.179645*Math.PI/180,U_=117.11819,{sin:hi,cos:qt,acos:N_,PI:ts}=Math,k_=ts*2,Ba="2026-09-23",pl=8.75;function is(e){if(!/^(?:19|20)\d\d-\d\d-\d\d$/.test(e||""))return!1;let t=Date.parse(e+"T12:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===e}function nu(){let e=new Date(Date.now()+288e5);return[e.toISOString().slice(0,10),e.getUTCHours()+e.getUTCMinutes()/60]}function ti(e){let t=(Math.round(e*60)+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function fl(e,t){let i=Number(t.slice(0,4)),r=Date.UTC(i,0,1),a=(Date.UTC(i+1,0,1)-r)/864e5,n=(Date.parse(t+"T00:00:00Z")-r)/864e5,s=(n+e/24-.5)*k_/a,o=229.18*(75e-6+.001868*qt(s)-.032077*hi(s)-.014615*qt(2*s)-.040849*hi(2*s)),l=.006918-.399912*qt(s)+.070257*hi(s)-.006758*qt(2*s)+907e-6*hi(2*s)-.002697*qt(3*s)+.00148*hi(3*s),h=12-(4*(U_-120)+o)/60;return{d:l,noon:h,day:(n+1)*365/a}}function Ha(e,t=Ba){let{d:i,noon:r}=fl(e,t),a=(e-r)*ts/12;return new I(-hi(a)*qt(i),hi(ha)*hi(i)+qt(ha)*qt(i)*qt(a),hi(ha)*qt(i)*qt(a)-qt(ha)*hi(i)).normalize()}function Va(e=Ba){let{d:t,noon:i}=fl(12,e),r=N_((qt(90.833*ts/180)-hi(ha)*hi(t))/(qt(ha)*qt(t)))*12/ts;return{rise:i-r,noon:i,set:i+r}}function z_(e){let t=fl(12,e).day,i=Si.smoothstep,r=i(t,69,99)*(1-i(t,107,145)),a=i(t,264,306)*(1-i(t,321,347)),n=1-i(t,70,99)+i(t,304,333),s=1-i(t,69,108)+i(t,274,333);return new ht(r,a,n,s)}function rs(){let e=()=>({value:new ot}),t=n=>({value:n}),i={weather:t(new ht(0,1,1,0)),hands:t(new ht),climate:t(new ht),sun:t(new I),dawn:t(0),day:t(1),amber:t(0),clock:t(0),zenith:t(new I),horizon:t(new I),sunColor:t(new I),skylight:t(new I),shadowTransform:e(),closeTransform:e(),shadowDepth:t(null),closeDepth:t(null),shadowSize:t(2048),nearSize:t(0),groundAO:t(null),nightMap:t(null),streetscape:t(null),formations:t(null),surfaceMap:t(null),mirrorMap:t(null),mirrorTransform:e(),mirroring:t(0),hasMirror:t(0),eyeHeight:t(0),ortho:t(0)},r=Si.smoothstep;function a(n,s=Ba,o=0){let l=Ha(n,s),h=n*Math.PI/6,c=n*Math.PI*2;i.hands.value.set(Math.sin(h),Math.cos(h),Math.sin(c),Math.cos(c)),i.climate.value.copy(z_(s));let p=r(l.y,-.12,.15),u=(1-r(l.y,.06,.58))*r(l.y,-.18,.05);i.day.value=p,i.amber.value=u,i.dawn.value=r(l.y,-.053,.071),i.sun.value.copy(l.y<-.053?new I(-.7,.56,.45).normalize():l),i.sunColor.value.set(1.282,1.134,.928).lerp(new I(1.43,.577,.196),u).multiplyScalar(r(l.y,-.02,.14)),i.skylight.value.set(.058,.088,.174).lerp(new I(.387,.489,.639),p).lerp(new I(.314,.312,.399),u*.78),i.horizon.value.set(.075,.127,.23).lerp(new I(.824,.893,.955),p).lerp(new I(1,.756,.576),u*.9),i.zenith.value.set(.014,.041,.122).lerp(new I(.225,.496,.819),p).lerp(new I(.317,.426,.672),u*.77);let m=Math.min(1,Math.max(0,o||0)),g=m*m*(3-2*m);i.weather.value.set(m,1+.42*g,1-.96*g,.62*m),i.sunColor.value.multiplyScalar(1-.962*g),i.skylight.value.lerp(new I(.066,.092,.143).lerp(new I(.808,.863,.922),p),g),i.zenith.value.lerp(new I(.031,.059,.141).lerp(new I(.518,.603,.684),p),.928*g),i.horizon.value.lerp(new I(.121,.142,.211).lerp(new I(.89,.914,.936),p),g)}return a(pl),{uniforms:i,change:a}}var br=`
uniform float day, dawn, clock, amber, eyeHeight, ortho;
uniform vec4 climate,weather;
uniform vec3 sun, sunColor, skylight, zenith, horizon;
uniform mat4 shadowTransform, closeTransform;
uniform sampler2D shadowDepth,closeDepth,groundAO,nightMap;
uniform float shadowSize,nearSize;
vec3 atmosphere(vec3 d){
  float a=max(0.,d.y);
  vec3 sky=mix(horizon,zenith,pow(min(1.,a*1.1),.53));
  float c=max(0.,dot(d,sun));
  // Apparent solar radius is about 0.266 degrees. The halo is wider near sunset.
  float disk=smoothstep(.999978,.999996,c);
  float scatter=.094*pow(c,9.)+.176*pow(c,95.)+.492*pow(c,860.);
  sky+=mix(vec3(1.,.873,.653),vec3(1.,.558,.279),amber)*dawn*weather.z*(scatter+1.4*disk);
  float warmBelt=exp(-max(.0,a)*7.)*(.21+.79*pow(c,3.));
  sky+=vec3(.198,.082,.034)*warmBelt*amber*weather.z;
  return sky;
}

// The direction of the light also controls the shading of the cloud banks.
// A projected sky plane produces natural perspective toward the horizon.
uniform sampler2D formations;
vec3 air(vec3 d){
  vec3 sky=atmosphere(d);
  if(d.y<.002)return sky;
  float cloudiness=weather.x;
  float veil=cloudiness*cloudiness*(3.-2.*cloudiness);
  vec2 q=d.xz*(.108/(d.y+.125))+.5+vec2(.00071,.00022)*clock;
  vec3 v=texture2D(formations,q).rgb;
  float upstream=texture2D(formations,q+sun.xz*.021).g;
  float coverage=smoothstep(.527-.259*cloudiness,.646-.218*cloudiness,v.r);
  float p=smoothstep(.002,.143,d.y);
  float billow=smoothstep(.395,.659,v.g), shade=smoothstep(.33,.719,upstream);
  float silver=pow(max(0.,dot(d,sun)),19.)*weather.z;
  float scatter=.973-.104*billow-.097*shade+.144*(v.r-v.g);
  vec3 deck=vec3(.01,.028,.053)+scatter+.182*silver-veil*(.143*billow+.063);
  vec3 tint=vec3(.87,.568,.397)*(1.13-.38*shade)+vec3(.093,.193,.28)*billow;
  deck=mix(deck,tint,amber*(.58+.42*silver));
  // The city leaves a faint warm cast under dense clouds after sunset.
  float visible=smoothstep(.011,.743,day);
  vec3 night=mix(vec3(.082,.114,.173),vec3(.185,.163,.188),veil*.82)*(1.-d.y*.47);
  deck=mix(night,deck,visible);
  float wisps=.178*smoothstep(.486,.731,v.b)*(1.-.3*cloudiness);
  sky=mix(sky,mix(vec3(.907,.936,.97),tint,amber*.87),wisps*p*day);
  return mix(sky,deck,p*coverage*(.467+.533*visible+.154*veil*(1.-visible)));
}
vec3 haze(vec3 col,vec3 point){
  float dist=length(point-cameraPosition);
  float farFactor=smoothstep(560.,2200.,length(point.xz));
  float optical=(max(dist-abs(eyeHeight)*.44,0.)*.000268+farFactor*.51)*(1.+.52*amber)*weather.y;
  float f=clamp(1.-exp(-pow(optical,1.43)),0.,.995);
  if(ortho>.5)f=farFactor*.55;
  // Keep fine local contrast while retaining the brighter atmospheric perspective.
  vec3 tone=col*mix(vec3(.812),vec3(1.045),smoothstep(vec3(.062),vec3(.816),col));
  return mix(mix(col,tone,day*.84),horizon,f);
}
float sampleDepth(sampler2D tex,vec3 pos,float size,float bias){
  vec2 p=pos.xy*size-.5;
  vec2 f=fract(p),ij=(floor(p)+.5)/size;
  float k=1./size;
  float a=texture2D(tex,ij).x;
  float b=texture2D(tex,ij+vec2(k,0.)).x;
  float c=texture2D(tex,ij+vec2(0.,k)).x;
  float d=texture2D(tex,ij+vec2(k,k)).x;
  vec4 lit=step(vec4(pos.z-bias),vec4(a,b,c,d));
  return mix(mix(lit.x,lit.y,f.x),mix(lit.z,lit.w,f.x),f.y);
}
float visibility(vec3 point,vec3 normal){
  if(day<.04)return .0;
  float slant=1.-abs(dot(normal,sun));
  if(nearSize>0.){
    vec3 p=(closeTransform*vec4(point+normal*(.036+.09*slant),1.)).xyz*.5+.5;
    if(max(abs(p.x-.5),abs(p.y-.5))<.49&&p.z>0.&&p.z<1.)
      return sampleDepth(closeDepth,p,nearSize,.000062+.00009*slant);
  }
  vec3 q=(shadowTransform*vec4(point+normal*(.18+.50*slant),1.)).xyz*.5+.5;
  if(max(abs(q.x-.5),abs(q.y-.5))>.497)return 1.;
  return sampleDepth(shadowDepth,q,shadowSize,.00013+.0002*slant);
}
`;function su(e){let t=new pt({uniforms:e,side:Ft,depthWrite:!1,vertexShader:`
   varying vec3 direction;
   void main(){
     direction=position;
     vec4 clip=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
     gl_Position=clip.xyww;
   }`,fragmentShader:br+`
   varying vec3 direction;
   void main(){
     vec3 color=air(normalize(direction));
     gl_FragColor=vec4(color,1.);
   }`}),i=new Tt(new wc(1500,36,18),t);return i.frustumCulled=!1,i.renderOrder=500,i}async function wr(e){return Gi(e,async t=>{let i=new Image;return i.src=t,await i.decode(),i})}async function ou(e){let t="./models/"+e,[i,r,a]=await Promise.all([gt(t+".bin"),gt(t+".rgb"),e==="campus"?Jn(e):wr(t+".webp")]),n=new DataView(i).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,n-4))),o=s.info.reduce((l,h)=>l+h[0],0);if(r.byteLength!==o*3)throw Error("Lightmap mismatch");return{data:i,rgb:r,atlas:a,meta:s,offset:n}}async function lu(e){let t=gt("./models/engine.wasm").then(X=>WebAssembly.instantiate(X,{})),[i,r,a,n,s,o,l,h,c,p,u,m,g,v]=await Promise.all([t,ou("campus"),gt("./models/trees.f32"),gt("./models/citytrees.f32"),Jn("soil"),wr("./models/crowns.webp"),wr("./models/night.webp"),gt("./models/branches.bin"),wr("./models/sprays.webp"),wr("./models/winter.webp"),wr("./models/skyline.webp"),wr("./models/clouds.webp"),gt("./models/campus-lamps.f32"),ul(),Yn()]),d=i.instance.exports,f=Number(d.__heap_base.value),w=0,_=X=>{let ee=f;if(f+=Math.ceil(X/16)*16,f>w){let Le=d.memory.buffer.byteLength;w=Math.ceil((f+524288)/65536)*65536,w>Le?d.memory.grow((w-Le)/65536):w=Le}return ee},b=X=>{let ee=_(X.byteLength);return new Uint8Array(d.memory.buffer,ee,X.byteLength).set(new Uint8Array(X)),ee},R=document.createElement("canvas"),A=R.getContext("2d",{willReadFrequently:!0});function E(X,ee,Le=0){if(ee.pixels){let W=_(ee.pixels.length);new Uint8Array(d.memory.buffer,W,ee.pixels.length).set(ee.pixels),d.map(X,W,ee.w,ee.h);return}let ke=R.width=ee.width>>Le,ze=R.height=ee.height>>Le;A.imageSmoothingQuality="high",A.drawImage(ee,0,0,ke,ze);let T=A.getImageData(0,0,ke,ze).data,x=X>=14&&X<20,k=_(x?ke*ze:ke*ze*4);if(x){let W=new Uint8Array(d.memory.buffer,k,ke*ze);for(let K=0;K<W.length;K++)W[K]=T[K*4]}else new Uint8Array(d.memory.buffer,k,ke*ze*4).set(T);d.map(X,k,ke,ze),R.width=1,R.height=1}function D(X,ee=!1){let{data:Le,rgb:ke,atlas:ze,meta:T,offset:x}=X;E(ee?8:0,ze);let k=b(Le),W=b(ke),K=[],Y=Math.max(...T.info.map(me=>me[0])),ve=x,oe=0,be=new I,ge=0;for(let[me,ce,Ve,L]of T.info){let de=_(48),he=Ve||ee?0:_(ce*4),Me=ge++,re=ve,J=oe,we=me*24+ce*4,Ue=()=>{d.setup(de,k+re,me,W+J,ce,he);let _t=new yr,tt=new Float32Array(Le,re,3*me);for(let jt=0;jt<tt.length;jt+=3)_t.expandByPoint(be.fromArray(tt,jt));let Kt=_t.getBoundingSphere(new aa);K[Me]={origin:de,box:_t,limit:Ve||0,key:L,center:Kt.center,radius:Kt.radius}};(ee||!Vt?.stream?.defer(Me,()=>{new Uint8Array(d.memory.buffer,k+re,we).set(new Uint8Array(Le,re,we)),new Uint8Array(d.memory.buffer,W+J,me*3).set(new Uint8Array(ke,J,me*3)),Ue()}))&&Ue(),ve+=we,oe+=me*3}if(ve!==Le.byteLength)throw Error("Model size mismatch");let ae=ol(T.signs),pe=b(ae.mask.buffer),De=T.signs.map((me,ce)=>{let{x:Ve,y:L,w:de,h:he}=ae.rects[ce],Me=parseInt(me.color.slice(1),16),re=(Me>>16)+(Me&65280)+((Me&255)<<16);return[pe+Ve+L*ae.width,de,he,ae.width,re,...me.center,Math.cos(me.angle),Math.sin(me.angle),...me.size]});return{chunks:K,signs:De,scratch:_(16*Y),indoors:ee,dispose(){}}}let M=_(48),y=_(124),P=D(r);E(1,s),E(9,l,1),E(20,u),E(21,m),Zc(v,d,b);let O=b(g);for(let X=0;X<6;X++)E(2+X,o,X);for(let X=0;X<6;X++)E(14+X,p,X);d.dendrology(b(h));for(let X=0;X<4;X++)E(10+X,c,X);let B=[a,n].map(X=>[b(X),X.byteLength/20]),{uniforms:F,change:Z}=rs(),U=!1,j=!1,q=!1,Q=1,ue=new Ei(-825,825,825,-825,.3,2800),Ae=new Ei(-82,82,82,-82,.3,2800),se=new I,Ie=new I,H=new Ct,ie=new I,_e=new Wn,le=new ot,ye=2304,$=_(4*ye*ye),Re=_(4*1920*1920),Ne=f;async function C(X,ee){let[Le,ke,ze]=await Promise.all([Qa(X),ou("room-"+X),es(X)]);return{activate(){f=Ne,ru(ze,d,b);let T=D(ke,!0);return T.exposure=ee,T.end=f,T.solarFrame=ze.solarFrame,{views:Le.views,model:T,scene:T}}}}function at(X,ee){let Le=new Float32Array(d.memory.buffer,y,31);for(let[ke,ze]of["sun","sunColor","skylight","zenith","horizon"].entries())F[ze].value.toArray(Le,ke*3);Le.set([F.day.value,F.dawn.value,F.amber.value,ee],15),F.climate.value.toArray(Le,19),F.hands.value.toArray(Le,23),F.weather.value.toArray(Le,27),d.atmosphere(y,X)}function Be(X,ee,Le,ke,ze){let T=X.indoors,x=!!(ze&4),k=!!ee.isOrthographicCamera;ee.updateMatrixWorld(),le.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),_e.setFromProjectionMatrix(le);let W=new Float32Array(d.memory.buffer,M,12);ee.position.toArray(W);for(let ge=0;ge<3;ge++)ie.setFromMatrixColumn(ee.matrixWorld,ge),ge===2&&ie.negate(),ie.toArray(W,(ge+1)*3);let K=ee.projectionMatrix.elements[5]*ke*.5,Y=x?0:_(Le*ke*4),ve=x?0:_(Le*ke*20),oe=(ze&2)!==0,be=ee.projectionMatrix.elements;d.begin(ze+(k?1:0)+(T?16:0),M,K,ee.near,Le,ke,X.scratch,ve,Y,ze&32?Re:$,(k?be[12]:-be[8])*.5,(k?-be[13]:be[9])*.5);for(let ge of X.chunks){if(!ge)continue;let{origin:ae,box:pe,limit:De,center:me,radius:ce}=ge;De&&(ze&32?se.distanceTo(me)>De+ce:x||oe&&ee.position.y>35||ee.position.distanceTo(me)>(oe?.52:1)*De+ce)||!T&&!_e.intersectsBox(pe)||d.draw(ae,oe&&ee.position.y>42?1:0)}if(x||d.resolve(),!T)for(let ge=0;ge<B.length;ge++)d.grove(...B[ge]);if(!x&&!k&&!oe&&(T||ee.position.y<177))for(let ge of X.signs)d.label(...ge);return Y}let Ze=e.getContext("2d",{alpha:!1});function Ce(X){let ee=e.width,Le=e.height,ke=new Uint8ClampedArray(d.memory.buffer,X,ee*Le*4);Ze.putImageData(new ImageData(ke,ee,Le),0,0)}function ct(X,ee,Le,ke=0,ze=!1){let T=e.width,x=e.height;if(q=!1,f=Ne,at(1,ke),U||(F.day.value>.05?(ue.position.copy(F.sun.value).multiplyScalar(1350),ue.lookAt(0,0,0),Be(P,ue,ye,ye,4)):d.disableShadows(),U=!0,j=!1),Q>0&&X.isPerspectiveCamera&&X.position.y<112&&F.day.value>.05){if(!ze&&(X.getWorldDirection(Ie),Ie.multiplyScalar(Math.min(53,18+X.position.y*.53)).add(X.position),Ie.y=5,!j||Ie.distanceToSquared(se)>441)){se.copy(Ie),Ae.position.copy(se).addScaledVector(F.sun.value,1350),Ae.lookAt(se);let W=Q===2?1920:1440;Be(P,Ae,W,W,36),j=!0}}else j&&(d.dropClose(),j=!1);if(Le&&X.isPerspectiveCamera&&X.position.y<276){H.copy(X),H.position.y=.064-X.position.y,H.up.set(0,-1,0),X.getWorldDirection(ie),ie.y*=-1,ie.add(H.position),H.lookAt(ie);let W=Math.min(1,548/T,414/x),K=Math.round(T*W),Y=Math.round(x*W),ve=Be(P,H,K,Y,8);d.reflectedImage(ve),f=ve+K*Y*4+16-K*Y*4%16}else d.reflectedImage(0);let k=Be(P,X,T,x,ze?2:0);Q&&!ze&&F.day.value<.963&&X.isPerspectiveCamera&&(d.bulbs(O,g.byteLength/16),d.nightGlow()),Ce(k)}return{world:{render:ct,detailsChanged(){j=!1},setQuality(X){Q=X,j=q=!1,d.dropClose()},setHour(X,ee,Le){Z(X,ee,Le),U=!1},u:F,model:P},renderer:{setSize(X,ee){e.width=X,e.height=ee},roomSun(X,ee,Le,ke,ze){if(!X){d.sunAperture(0,0,0);return}(ze||!q)&&(U=!1,j=!1,Be(X,ee,Le,Le,4),Be(X,ee,Le,Le,36),q=!0),d.sunAperture(ke.x,ke.y,ke.z)},render(X,ee,Le=0,ke=[1,1,1],ze=[1,0,0]){if(d.indoorDaylight(...ke,...ze),f=X.end,at(X.exposure,0),d.reflectedImage(0),d.floorFactor(Le),Le>0){dl(H,ee,ie);let T=Math.min(1,(Q===2?642:438)/e.width,(Q===2?452:346)/e.height),x=Math.max(4,Math.round(e.width*T)),k=Math.max(4,Math.round(e.height*T)),W=Be(X,H,x,k,8);d.reflectedImage(W),f=W+Math.ceil(x*k*.25)*16}Ce(Be(X,ee,e.width,e.height,0))},getBytes(){return d.memory.buffer.byteLength}},loadRoom:C}}function hu(e){if(e.place.id!==91||!e.ui.available.has("atrium"))return null;let t=document.createElement("div");t.className="atriumRow",t.innerHTML='<span class="atriumIcon">'+Se("Box",16)+'</span><span class="atriumLabel">\u56FE\u4E66\u9986\u4E2D\u5EAD</span><span class="atriumStatus"></span><button type="button" data-act="stop-atrium">\u505C\u6B62\u9884\u8F7D</button><button type="button" data-act="enter-atrium" hidden>\u8FDB\u5165\u4E2D\u5EAD'+Se("ChevronRight",14)+"</button>",e.tray.append(t);let i=t.querySelector(".atriumStatus"),r=t.querySelector('[data-act="stop-atrium"]'),a=t.querySelector('[data-act="enter-atrium"]'),n=!1,s;function o(h,c){s=t.dataset.state=h,i.textContent=h==="ready"?"\u5DF2\u5C31\u7EEA":h==="loading"?"\u9884\u8F7D "+c+"%":h==="waiting"?"\u7B49\u5F85\u9884\u8F7D":"\u6309\u9700\u52A0\u8F7D",r.hidden=n||h==="ready"||h==="manual",a.hidden=!n}function l(){Yt(),o("manual")}return r.onclick=l,a.onclick=()=>{if(!n||!e.active||!e.walking)return;let h={...e.nav.s},c=e.nav.viewFov;e.close(!0),e.ui.walk(e.place),e.nav.go(h,0),e.nav.viewFov=c,e.ui.enterRoom("atrium")},zl(()=>e.ui.minimapReady,tu,o),{arrive(h){n!==h&&(n=h,a.hidden=!n,r.hidden=n||s==="ready"||s==="manual")},cancel:l,leave(h){Yt(h&&(n||s==="ready")),t.remove()}}}function cu(e){return Array.isArray(e[0])?e:e.map(t=>[t%2800*.5-720,Math.floor(t/2800)*.5-560])}function uu(e){let t=[0];for(let i=1;i<e.length;i++){let[r,a]=e[i],[n,s]=e[i-1];t.push(t[i-1]+Math.hypot(r-n,a-s))}return{arc:t,length:t.at(-1)}}var du=e=>Math.max(1,Math.round(e/75)),ml=e=>e>=1e3?(e/1e3).toFixed(2)+" \u516C\u91CC":Math.round(e)+" \u7C73";var pu=(e,t)=>Si.euclideanModulo(e-t+180,360)-180;function O_(e){let{arc:t,length:i}=uu(e);function r(s){if(s<=0)return e[0];if(s>=i)return e.at(-1);let o=0,l=t.length-1;for(;l-o>1;){let u=o+l>>1;t[u]>s?l=u:o=u}let h=e[o],c=e[l],p=(s-t[o])/(t[l]-t[o]);return[h[0]+(c[0]-h[0])*p,h[1]+(c[1]-h[1])*p]}function a(s,o){let[l,h]=r(s),[c,p]=r(s-2.8),[u,m]=r(s+.8),[g,v]=r(s+5.7),[d,f]=r(s+11.3),w=.21*(u-c)+.45*(g-l)+.34*(d-l),_=.21*(m-p)+.45*(v-h)+.34*(f-h);if(o&&i-s<7){let b=3*(1-(i-s)/7)**2/Math.max(.8,Math.hypot(o.x-l,o.z-h));w+=(o.x-l)*b,_+=(o.z-h)*b}return{x:l,z:h,az:Math.atan2(-w,-_)*180/Math.PI}}function n(s){let o=e.map(d=>d[0]),l=e.map(d=>d[1]),h=Math.min(...o),c=Math.max(...o),p=Math.min(...l),u=Math.max(...l),m=c-h,g=u-p,v=Math.max(138,(m+52)/(.68*s),(g+52)/.455);return{x:(h+c)/2,y:3,z:(p+u)/2+Math.min(v*.025,g*.25),tilt:69,az:0,d:v,ox:0,oy:s<.89?-.061:-.026}}return{points:e,length:i,at:r,arc:t,gaze:a,framing:n}}var gl=[105,106,107,108];function gu(e){return!!e&&![123,124,125,126].includes(e.id)}function fu(e,t){let i=e==="start"?"\u51FA\u53D1\u5730":"\u76EE\u7684\u5730";return'<button class="endpoint" data-act="'+e+'" name="'+e+'" aria-label="\u9009\u62E9'+i+"\uFF0C\u5F53\u524D\u4E3A"+t.name+'" aria-haspopup="dialog" title="'+i+" \xB7 "+t.name+'"><span class="routeDot"></span><span class="routePlace">'+t.name+"</span>"+Se("ChevronDown",15)+"</button>"}function F_(e,t){return'<header class="endpoints">'+fu("start",e)+'<button class="swap" data-act="swap" aria-label="\u4EA4\u6362\u8D77\u70B9\u548C\u7EC8\u70B9" title="\u4EA4\u6362\u8D77\u70B9\u548C\u7EC8\u70B9">'+Se("ArrowRightLeft",18)+"</button>"+fu("end",t)+'<button data-act="return" aria-label="\u8FD4\u56DE\u5730\u70B9">'+Se("X",18)+"</button></header>"}function B_(e,t,i,r){let a=e==="start"?"\u9009\u62E9\u51FA\u53D1\u5730":"\u9009\u62E9\u76EE\u7684\u5730",n=document.createElement("dialog");n.className="stopPicker",n.setAttribute("aria-label",a),n.innerHTML="<header><h2>"+a+'</h2><button data-dismiss class="close" aria-label="\u5173\u95ED">'+Se("X",16)+'</button></header><label class="stopSearch">'+Se("Search",18)+'<input autofocus type="search" placeholder="\u641C\u7D22\u697C\u53F7\u3001\u7B80\u79F0\u6216\u5730\u70B9\u540D\u79F0" maxlength="60"></label><div class="quickGates">'+gl.filter(g=>g!==t).map(g=>'<button data-stop="'+g+'">'+it(g).name+"</button>").join("")+'</div><div class="stopChoices"></div>';let s=n.querySelector("input"),o=n.querySelector(".stopChoices"),l=n.querySelector(".quickGates"),h=[91,109,18,112,111,95,96,77,80,45],c=new Map(h.map((g,v)=>[g,v-90])),p=tr.filter(g=>!gl.includes(g.id)).sort((g,v)=>(c.get(g.id)??g.id)-(c.get(v.id)??v.id)),u=()=>{let g=s.value.trim(),v=(g?ka(g):p).filter(d=>gu(d)&&d.id!==t);l.hidden=!!g,o.innerHTML=v.map(d=>Sr(d).replace("data-place=","data-stop=")).join("")||'<p class="empty">\u6CA1\u6709\u627E\u5230\u5176\u4ED6\u53EF\u6E38\u89C8\u5730\u70B9</p>';for(let d of n.querySelectorAll("[data-stop]"))d.setAttribute("aria-current",String(+d.dataset.stop===i));o.scrollTop=0},m=g=>{n.close(),g&&g!==t&&g!==i&&r(g)};return n.addEventListener("click",g=>{let v=g.target.closest("button");if(v?.dataset.stop)return m(+v.dataset.stop);if(v?.hasAttribute("data-dismiss"))return m();if(g.target===n){let d=n.getBoundingClientRect();(g.clientX<d.left||g.clientX>d.right||g.clientY<d.top||g.clientY>d.bottom)&&m()}}),n.addEventListener("keydown",g=>{if(g.stopPropagation(),!g.isComposing){if(g.key==="Escape")return g.preventDefault(),m();if(g.key==="Enter"&&g.target===s){g.preventDefault();let v=o.querySelector("button");v&&m(+v.dataset.stop)}else if(g.key==="ArrowDown"||g.key==="ArrowUp"){g.preventDefault();let v=[...o.querySelectorAll("button")],d=v.indexOf(g.target);g.key==="ArrowDown"?v[d+1]?.focus():d>0?v[d-1].focus():s.focus()}}}),s.addEventListener("input",u),n.addEventListener("close",()=>n.remove(),{once:!0}),u(),document.body.append(n),n.showModal(),n}var H_="http://www.w3.org/2000/svg",as,Er=new I;function mu(e,t,i,r=.35){return Er.set(e,r,t).project(i),!(Er.z>=-1&&Er.z<=1)||Math.abs(Er.x)>1.56||Math.abs(Er.y)>1.56?null:[Math.round((Er.x+1)*innerWidth*.5),Math.round((1-Er.y)*innerHeight*.5)]}async function V_(){if(!as){let e=await gt("./models/paths.bin");as=JSON.parse(new TextDecoder().decode(e))}return as}function Ga(e){return gu(e)}var vu=class{constructor(e){this.ui=e,this.nav=e.nav,this.ready=0,this.layer=document.createElementNS(H_,"svg"),this.layer.setAttribute("aria-hidden","true"),this.layer.classList.add("routeLine"),this.layer.innerHTML=`<g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path stroke="#f4faff" stroke-width="7.8" opacity=".82"/>
      <path stroke="#2367df" stroke-width="4.5" stroke-dasharray="3 8"/>
      <path stroke="#164b9b" stroke-width="11.5" opacity=".25"/>
      <path stroke="#f8fbff" stroke-width="9.5"/>
      <path stroke="#1d67ec" stroke-width="6"/>
      <path stroke="#b9e1ff" stroke-width="3" stroke-dasharray="3 28"/>
     </g><circle r="8" fill="#00886f" stroke="white" stroke-width="3"/>
     <circle r="9" fill="#2263e0" stroke="white" stroke-width="3"/>`,document.getElementById("view").after(this.layer),this.strokes=[...this.layer.querySelectorAll("path")],this.pins=[...this.layer.querySelectorAll("circle")],this.tray=document.createElement("section"),this.tray.className="routeTray",this.tray.setAttribute("aria-label","\u6A21\u62DF\u6B65\u884C\u8DEF\u7EBF"),document.body.append(this.tray),this.tray.onclick=t=>{let i=t.target.closest("button")?.dataset?.act;if(i==="return"&&this.close(!0),i==="swap"&&this.choose(this.place.id,this.origin),i==="start"||i==="end"){let r=i==="start";this.picker=B_(i,r?this.place.id:this.origin,r?this.origin:this.place.id,a=>{this.active&&(r?this.choose(a,this.place.id):this.choose(this.origin,a))})}i==="play"&&this.follow(),i==="back"&&this.overview(),i==="pause"&&this.play(!this.playing),i==="speed"&&(this.speed={1:2,2:6,6:12,12:1}[this.speed]||1,t.target.textContent=this.speed+"\xD7"),i==="center"&&this.frame()},this.tray.oninput=t=>{if(t.target.name!=="distance")return;let i=t.target.valueAsNumber;this.seek(this.path.length-i<Number(t.target.step)?this.path.length:i),this.play(!1)},this.layer.style.display="none",this.tray.hidden=!0,document.addEventListener("visibilitychange",()=>{document.hidden&&(this.playing&&this.play(!1),this.door?this.door.cancel():Yt())}),addEventListener("pagehide",()=>Yt())}async open(e,t=null){this.ui.cancelPending();let i=++this.ready;try{let r=await V_();if(i!==this.ready||this.nav.mode!=="map")return;let a=gl.filter(n=>r[n]?.[e.id]?.length>1);if(!a.length){this.ui.toast("\u6682\u65E0\u53EF\u7528\u7684\u6A21\u62DF\u6B65\u9053");return}this.ui.hidePanels(!1),this.place=e,this.active=!0,this.wasTop=this.nav.top,this.hideMarkers=this.ui.markers.enabled,this.ui.markers.enabled=!1,this.speed=this.nav.comfort?1:6,this.tray.hidden=!1,document.body.classList.add("routeMode"),this.choose(t&&r[t]?.[e.id]?.length>1?t:a[0])}catch(r){if(i!==this.ready)return;this.ui.toast("\u6B65\u9053\u6570\u636E\u672A\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"),console.warn(r)}}get mapLine(){return this.active&&this.walking?this.path?.points:null}choose(e,t=this.place.id){let i=as[e]?.[t];if(!i||i.length<2){this.ui.toast("\u6682\u65E0\u53EF\u7528\u7684\u6A21\u62DF\u6B65\u9053");return}this.origin=e,this.place=it(t),this.path=O_(cu(i)),this.overview()}frame(){this.nav.top=!1,this.nav.go(this.path.framing(this.nav.aspect),720)}overview(){this.door=null,Yt(),this.walking=!1,document.body.classList.remove("followingRoute"),this.playing=!1,this.layer.style.display="",this.nav.resetInput(),this.nav.mode="map",this.nav.top=!1,this.nav.enabled=!0,this.nav.go(this.path.framing(this.nav.aspect),this.fromWalk?0:710),this.fromWalk=!1,this.tray.innerHTML=F_(it(this.origin),this.place)+`
    <div class="routeSummary">
      <div><b>\u7EA6 ${du(this.path.length)} \u5206\u949F</b>\u3000${ml(this.path.length)}<small>\u6A21\u62DF\u6B65\u884C\u8DEF\u7EBF\uFF0C\u901A\u884C\u4EE5\u73B0\u573A\u4E3A\u51C6</small></div>
      <button data-act="center" aria-label="\u67E5\u770B\u5168\u7A0B">${Se("LocateFixed",18)}</button>
      <button class="routeGo" data-act="play">\u6CBF\u8DEF\u6F2B\u6E38</button>
    </div>`,this.ui.invalidate()}follow(){this.walking=!0,this.fromWalk=!0,this.nav.top=!1,document.body.classList.add("followingRoute"),this.layer.style.display="none",this.nav.resetInput(),this.nav.mode="guide",this.nav.enabled=!0,this.tray.innerHTML=`<header>
      <button data-act="back" aria-label="\u67E5\u770B\u5168\u7A0B">${Se("ArrowLeft",18)}</button>
      <strong>${this.place.name}</strong>
      <span class="routeLeft" aria-live="off"></span>
      <button data-act="return" aria-label="\u8FD4\u56DE\u5730\u70B9">${Se("X",18)}</button>
     </header>
     <div class="routeSummary">
      <button data-act="pause">\u6682\u505C</button>
      <input aria-label="\u6F2B\u6E38\u8FDB\u5EA6" name="distance" type="range" min="0" max="${this.path.length}" value="0" step=".1">
      <button data-act="speed" title="\u5207\u6362\u6F2B\u6E38\u901F\u5EA6">${this.speed}\xD7</button>
     </div>`,this.progress=this.tray.querySelector("input"),this.left=this.tray.querySelector(".routeLeft"),this.playBtn=this.tray.querySelector("[data-act=pause]"),this.door=hu(this),this.seek(0),this.play(!0)}pose(e){let t=this.path.gaze(e,this.place),i=Si.smoothstep(e,this.path.length-7,this.path.length),r=Math.max(0,Math.min(19,(this.place.height-3)*.85));return{...t,y:1.73,d:0,tilt:1.8-r*i,ox:0,oy:0}}seek(e,t){this.s=e,this.door?.arrive(e>=this.path.length);let i=this.pose(e);if(this.nav.comfort&&t!=null){let r=this.nav.s,a=Math.min(t,.065);i.az=r.az+Si.clamp(pu(i.az,r.az),-32*a,32*a),i.tilt=r.tilt+Si.clamp(i.tilt-r.tilt,-15*a,15*a)}this.nav.go(i,0),this.progress.value=e,this.left.textContent=e>=this.path.length?"\u5DF2\u5230\u8FBE":"\u5269\u4F59 "+ml(this.path.length-e)}play(e){if(e&&this.walking&&this.nav.comfort){let t=this.pose(this.s),i=this.nav.s;(this.s>=this.path.length||Math.abs(pu(t.az,i.az))>18||Math.abs(t.tilt-i.tilt)>10)&&(this.nav.cut=!0,this.seek(this.s>=this.path.length?0:this.s))}this.walking&&(e&&this.s>=this.path.length&&this.seek(0),this.playing=e,this.playBtn.textContent=e?"\u6682\u505C":this.s>=this.path.length?"\u91CD\u64AD":"\u7EE7\u7EED",e&&(this.nav.keys.clear(),this.last=performance.now(),this.ui.invalidate()))}tick(e){if(!this.playing)return!1;let t=Math.min(.166,Math.max(0,(e-this.last)/1e3));this.last=e;let i=this.path.length;return this.seek(Math.min(i,this.s+this.speed*1.32*t),t),this.s>=i&&this.play(!1),!0}draw(e){if(!this.active||this.walking)return;let t=this.path,i="",r="",a=!0,n=!0;for(let s=0;s<t.points.length;s++){let o=t.points[s],l=t.points[s+1],h=l?Math.ceil(Math.hypot(l[0]-o[0],l[1]-o[1])/7):1;for(let c=0;c<h;c++){let[p,u]=o;l&&(p+=(l[0]-p)*c/h,u+=(l[1]-u)*c/h);let m=mu(p,u,e);if(!m){a=!0,n=!0;continue}let g=m.join(",");i+=(a?"M":"L")+g,a=!1,e.isOrthographicCamera||Da(e.position,{x:p,y:.72,z:u})?(r+=(n?"M":"L")+g,n=!1):n=!0}}this.strokes.forEach((s,o)=>s.setAttribute("d",o<2?i:r));for(let s=0;s<2;s++){let o=mu(...t.points.at(-s),e,1.2),l=this.pins[s];l.style.display=o?"":"none",o&&(l.setAttribute("cx",o[0]),l.setAttribute("cy",o[1]))}}close(e=!1){if(this.ready++,!this.active)return;this.door?.leave(e),this.door=null,this.picker?.close(),this.picker=null;let t=this.walking;this.walking=this.playing=this.active=!1,this.layer.style.display="none",this.tray.hidden=!0,document.body.classList.remove("routeMode","followingRoute"),this.ui.markers.enabled=this.hideMarkers,this.nav.resetInput(),this.nav.top=this.wasTop,this.nav.mode="map",this.nav.enabled=!0,t&&this.nav.go(this.path.framing(this.nav.aspect),0),e&&this.ui.select(this.place),this.ui.invalidate()}};function _l(e){let t=Na[e.id]||Na[91],[i,r,a,n,s]=t;if(!Ia(i,r))e:for(let l=.6;l<12;l+=.6)for(let h=0;h<6.28;h+=.35){let c=i+l*Math.sin(h),p=r+l*Math.cos(h);if(Ia(c,p)){i=c,r=p;break e}}let o=Math.atan2(1.7-s,Math.hypot(a-i,n-r))*180/Math.PI;return{x:i,z:r,y:1.7,az:Math.atan2(i-a,r-n)*180/Math.PI,d:0,tilt:Math.max(-27,Math.min(5,o))}}var ii=Math.PI/180,Ht=Si.clamp,G_=e=>e*e*e*(e*(e*6-15)+10),vl=e=>Math.atan2(Math.sin(e*ii),Math.cos(e*ii))/ii;function xl(e){let[t,i,r,a]=e.pose||[-29,Math.max(86,e.height*4.5),32];return{x:e.x,z:e.z,y:a??Math.max(1,e.height*.36),az:t,d:i,tilt:r}}function _u(e){let[,t,i,r,a,n,s]=e;return{x:t,y:i,z:r,az:Math.atan2(t-a,r-s)/ii,d:0,tilt:Math.atan2(i-n,Math.hypot(t-a,r-s))/ii}}var xu=class{constructor(e,t){this.canvas=e,this.invalidate=t,this.perspective=new Ct(44,1,1,6400),this.orthogonal=new Ei(-1,1,1,-1,1,5400),this.camera=this.perspective,this.target=new I,this.ray=new Cc,this.keys=new Set,this.pointers=new Map,this.mode="map",this.comfort=!0,this.top=!1,this.velocity=[0,0],this.s=this.home(),this.lastTime=0,this.hook()}home(){let e=innerWidth/innerHeight<.9;return{ox:0,oy:0,x:e?-99:-14,y:6,z:e?43:48,az:-29,tilt:39,d:e?862:873}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;!e||!t||(this.aspect&&Math.abs(this.aspect-e/t)>.01&&this.stopInput(),this.aspect=e/t,this.update())}get defaultFov(){return this.aspect<.9?76:66}get baseFov(){let e=this.mode==="walk"||this.mode==="roomwalk"||this.mode==="room";return this.defaultFov+(e?this.controls?.options?.fov??0:0)}update(){let e=this.mode==="room"||this.mode==="roomwalk",t=this.s,i=this.camera=this.top?this.orthogonal:this.perspective,r=this.mode==="map",a=t.az*ii,n=(this.top?89.999:t.tilt)*ii,s=Math.sin(a)*Math.cos(n),o=Math.sin(n),l=Math.cos(a)*Math.cos(n);if(r?(this.target.set(t.x,t.y,t.z),i.position.copy(this.target).addScaledVector(new I(s,o,l),this.top?1750:t.d)):(i.position.set(t.x,t.y,t.z),this.target.copy(i.position).sub(new I(s,o,l))),this.top){let h=t.d*.44;Object.assign(i,{left:-h*this.aspect,right:h*this.aspect,top:h,bottom:-h})}else i.fov=r?44:this.viewFov||this.baseFov,i.aspect=this.aspect,i.near=r?Math.max(.12,i.position.y*.12):e?.035:.1,i.far=e?400:6800;if(i.lookAt(this.target),i.updateProjectionMatrix(),r&&(t.ox||t.oy)){let h=i.projectionMatrix.elements;this.top?(h[12]+=2*t.ox,h[13]-=2*t.oy):(h[8]-=2*t.ox,h[9]+=2*t.oy),i.projectionMatrixInverse.copy(i.projectionMatrix).invert()}i.updateMatrixWorld()}stopInput(){this.keys.clear();for(let e of this.pointers.keys())this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e);this.pointers.clear(),this.gesture=null,this.controls?.stopStick(),this.velocity=[0,0],this.stepSpeed=0,this.moving=this.turned=!1,this.invalidate()}suspendInput(){this.controls?this.controls.release():this.stopInput()}resetInput(){this.suspendInput(),this.cut=!0,this.tween=null,this.viewFov=0}look(e,t,i=!1){if(!this.enabled||this.mode==="map"||!(e||t))return;let r=(i?.3:.16)*(this.controls?.sensitivity(i)??1)*(this.comfort?.72:1),a=(this.viewFov||this.baseFov)/this.baseFov;this.tween=null,this.s.az-=e*r*a;let n=(this.controls?.options?.pitch??100)/100;this.s.tilt=Ht(this.s.tilt+t*r*a*n*(this.comfort?.66:1),-84,84),this.turned=!0,this.invalidate()}go(e,t=1050,i=0){let r={...this.s},a={...r,...e};this.comfort&&this.mode==="map"&&t>0&&("az"in e||"tilt"in e)&&(this.cut=!0,t=0),a.az=r.az+vl(a.az-r.az),matchMedia("(prefers-reduced-motion: reduce)").matches&&(t=0),t<=0?(this.s=a,this.tween=null):this.tween={from:r,to:a,t:performance.now(),ms:t,arc:i},this.invalidate()}tick(e){this.applyGesture();let t=Ht((e-this.lastTime)*.001,0,.065);if(this.lastTime=e,this.tween){let{from:n,to:s,t:o,ms:l,arc:h}=this.tween,c=Ht((e-o)/l,0,1),p=this.tween.zoom?1-(1-c)**3:G_(c);for(let u in n)this.s[u]=n[u]+(s[u]-n[u])*p;this.mode==="map"&&(this.s.d+=Math.sin(p*Math.PI)*h),c>=1&&(this.tween=null)}let i=Number(this.keys.has("ShiftLeft"))+Number(this.keys.has("ShiftRight")),r=this.keys.size>i||this.velocity.some(Boolean);if(r){let n=(u,m)=>+(this.keys.has(u)||this.keys.has(m)),s=this.s,o=s.az*ii,l=n("ShiftLeft","ShiftRight"),h=this.mode==="map",c=n("KeyD","ArrowRight")-n("KeyA","ArrowLeft")+this.velocity[0],p=n("KeyS","ArrowDown")-n("KeyW","ArrowUp")+this.velocity[1];if(this.mode==="room"||this.mode==="guide")s.az-=c*t*(this.comfort?38:56),s.tilt=Ht(s.tilt+p*t*(this.comfort?24:46),-84,84);else{let u=this.mode==="roomwalk",m=h?s.d*(this.comfort?.38:.6):this.walkSpeed(u,l,t),g=m*t/Math.max(1,Math.hypot(c,p)),v=(Math.cos(o)*c+Math.sin(o)*p)*g,d=(-Math.sin(o)*c+Math.cos(o)*p)*g;if(u)this.roomFloor?.move(s,v,d,t);else if(h)s.x+=v,s.z+=d,this.limits();else{let f=s.x,w=s.z,_=Math.max(1,Math.ceil(Math.hypot(v,d)/.21));for(let b=0;b<_;b++)this.walkable?.(s.x+v/_,s.z)!==!1&&(s.x+=v/_),this.walkable?.(s.x,s.z+d/_)!==!1&&(s.z+=d/_);this.mode==="walk"&&(s.x!==f||s.z!==w)&&St("walk-moved")}}}else this.stepSpeed=0;this.update();let a=!!(this.tween||r||this.moving||this.turned);return this.turned=!1,a}walkSpeed(e,t,i){let r=this.controls?.options,a=(e?1.8:5.4)*(r?.walk??100)/100,n=(e?1.6:11.6)*(r?.boost??100)/100,s=t?a+n:a;return r?.softStart?(this.stepSpeed=Math.min(s,(this.stepSpeed||0)+i*(e?10:17)),this.stepSpeed):s}limits(){let e=this.s;e.x=Ht(e.x,-685,635),e.z=Ht(e.z,-549,535),e.d=Ht(e.d,12,Math.max(1800,(this.top?1670:1540)/(this.aspect||1))),e.tilt=Ht(e.tilt,7,88.5),e.y=Ht(e.y,0,42)}ground(e,t,i=0){let r=e/this.canvas.clientWidth*2-1,a=1-t/this.canvas.clientHeight*2;return this.ray.setFromCamera({x:r,y:a},this.camera),this.ray.ray.direction.y>-.026?null:this.ray.ray.intersectPlane(new Ni(new I(0,1,0),-i),new I)}pan(e,t){let i=this.s,r=i.az*ii,a=i.d*(this.top?.88:.808)/this.canvas.clientHeight;e*=a,t*=a/(this.top?1:Math.max(.28,Math.sin(i.tilt*ii))),i.x-=Math.cos(r)*e+Math.sin(r)*t,i.z-=-Math.sin(r)*e+Math.cos(r)*t,this.limits()}zoom(e,t,i,r=!0){if(this.mode!=="map"){this.viewFov=Ht((this.viewFov||this.baseFov)*e,this.comfort?48:30,this.comfort?82:89),this.turned=!0,this.invalidate();return}let a=this.tween?.zoom?this.tween.to:this.s,n={...a,d:Ht(a.d*e,12,Math.max(1800,1540/this.aspect))};if(t!=null){let s=this.ground(t,i,this.s.y),o=n.d/this.s.d;s&&Math.abs(s.x)<1e3&&Math.abs(s.z)<900&&(n.x=Ht(s.x+(this.s.x-s.x)*o,-685,635),n.z=Ht(s.z+(this.s.z-s.z)*o,-549,535))}this.go({x:n.x,z:n.z,d:n.d},r?170:0),this.tween&&(this.tween.zoom=!0)}applyGesture(){let e=this.gesture,t=e?.pending;if(!t)return;e.pending=null;let{start:i,previous:r}=e;if(Math.min(i.d,t.d)<16){e.start=e.previous=t;return}if(!e.kind){let a=Math.abs(t.d-i.d),n=Math.abs(vl((t.a-i.a)/ii))*ii*i.d*.5,s=Math.abs(t.y-i.y);if(this.mode!=="map"){if(a<4)return;e.kind="zoom"}else{if(Math.max(a,n,s)<6)return;e.kind=a>=Math.max(n,s)?"zoom":n>s?"rotate":"tilt"}}e.kind==="zoom"?this.zoom((r.d/t.d)**(this.comfort?.78:1),i.x,i.y,!1):e.kind==="rotate"?this.s.az+=vl((t.a-r.a)/ii):this.top||(this.s.tilt=Ht(this.s.tilt+(t.y-r.y)*(this.comfort?.12:.18),7,88.5)),e.previous=t,this.turned=!0}hook(){let e=this.canvas,t=()=>{let a=[...this.pointers.values()],[n,s]=a;return s?{d:Math.hypot(n.x-s.x,n.y-s.y),a:Math.atan2(n.y-s.y,n.x-s.x),x:(n.x+s.x)/2,y:(n.y+s.y)/2}:null},i=(a,n=null)=>{if(!(!this.enabled||this.controls?.active||this.pointers.size>=2)&&(this.onInput?.(),e.setPointerCapture(a.pointerId),this.tween=null,this.pointers.set(a.pointerId,{x:a.clientX,y:a.clientY,x0:a.clientX,y0:a.clientY,marker:n,rot:a.button===2||a.shiftKey||a.ctrlKey}),this.moving=!1,this.pointers.size>1)){for(let o of this.pointers.values())o.pinch=!0;let s=t();this.gesture={start:s,previous:s}}};document.getElementById("marks")?.addEventListener("pointerdown",a=>{let n=a.target.closest("button[data-place]");n&&this.mode==="map"&&a.pointerType==="touch"&&(a.preventDefault(),i(a,n))}),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>i(a)),e.addEventListener("pointermove",a=>{let n=this.pointers.get(a.pointerId);if(!n||!this.enabled)return;let s=a.clientX,o=a.clientY,l=s-n.x,h=o-n.y;!n.pinch&&!this.moving&&Math.hypot(s-n.x0,o-n.y0)<(this.mode==="map"?4:2)||(this.moving=!0,n.x=s,n.y=o,this.gesture?this.gesture.pending=t():this.mode!=="map"?this.look(l,h,a.pointerType!=="mouse"):n.rot?(this.s.az+=l*(this.comfort?.17:.275),this.s.tilt=Ht(this.s.tilt+h*(this.comfort?.13:.23),7,88.5)):this.pan(l,h),this.invalidate())});let r=a=>{let n=this.pointers.get(a.pointerId);n&&this.gesture&&(a.type==="pointerup"&&this.applyGesture(),this.gesture=null),n&&(this.pointers.delete(a.pointerId),!n.pinch&&!this.moving&&!n.rot&&a.type==="pointerup"&&(n.marker?n.marker.click():this.mode==="map"?this.onPick?.(n.x,n.y):a.pointerType==="mouse"&&a.button===0&&this.controls?.start(a)),this.pointers.size||(this.moving=!1),this.invalidate())};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("wheel",a=>{this.enabled&&(a.preventDefault(),this.onInput?.(),this.zoom(Math.exp(Ht(a.deltaY*(a.deltaMode===1?.037:.0015),-.65,.65)*(this.comfort?.54:1)),a.clientX,a.clientY))},{passive:!1}),addEventListener("keydown",a=>{a.defaultPrevented||a.isComposing||a.repeat||!this.enabled||document.querySelector("dialog[open]")||a.target.closest("input,textarea,dialog,select")||a.metaKey||a.ctrlKey||a.altKey||["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(a.code)&&(a.code.startsWith("Shift")||(a.preventDefault(),this.onInput?.(),this.tween=null),this.mode==="room"&&["KeyW","KeyS","KeyA","KeyD"].includes(a.code)&&this.onRoomWalk?.(a),this.keys.add(a.code),this.invalidate())}),addEventListener("keyup",a=>this.keys.delete(a.code)),addEventListener("blur",()=>this.suspendInput()),addEventListener("pagehide",()=>this.suspendInput()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.suspendInput()})}};var yu=class{constructor(e){this.ui=e,this.playing=!1,this.active=!1;let t=this.el=document.createElement("section");t.id="dayStudy",t.hidden=!0,t.setAttribute("aria-label","\u65E5\u7167\u5EF6\u65F6"),t.innerHTML='<div class="glass dayStamp"><span></span><strong></strong><small></small></div><button class="glass dayClose" aria-label="\u7ED3\u675F\u5E76\u6062\u590D\u539F\u65F6\u95F4" title="\u7ED3\u675F\u5E76\u6062\u590D\u539F\u65F6\u95F4\uFF08Esc\uFF09">'+Se("X")+'</button><div class="glass dayBar"><button class="run"></button><div class="sweep"><input type="range" step="1" aria-label="\u5EF6\u65F6\u8FDB\u5EA6"><div><span></span><span></span></div></div><button class="stay">\u4FDD\u7559\u6B64\u523B'+Se("Check",16)+"</button></div>",document.body.append(t);let i=r=>t.querySelector(r);this.clock=i("strong"),this.info=i("small"),this.symbol=i(".dayStamp span"),this.range=i("input"),this.run=i(".run"),this.run.onclick=()=>this.toggle(!this.playing),this.range.onpointerdown=()=>this.toggle(!1),this.range.oninput=()=>{this.toggle(!1),this.jump(+this.range.value)},i(".dayClose").onclick=()=>this.close(!1),i(".stay").onclick=()=>this.close(!0),document.addEventListener("visibilitychange",()=>{this.active&&document.hidden&&this.toggle(!1)}),document.addEventListener("keydown",r=>{!this.active||r.isComposing||r.ctrlKey||r.altKey||r.metaKey||["Escape","Space","KeyP","Slash"].includes(r.code)&&(r.code==="Space"&&r.target.closest("button")||(r.preventDefault(),r.stopImmediatePropagation(),!r.repeat&&(r.code==="Escape"&&this.close(!1),r.code==="Space"&&this.toggle(!this.playing),r.code==="KeyP"&&this.close(!0))))},!0)}start(e=!0){let{ui:t}=this;if(this.active||t.capturing||t.summer.active||t.guide.active||t.room&&!t.room.model.solarFrame)return;this.saved=t.hour,t.activeTrip&&t.pauseTrip(),t.hidePanels(!1),t.nav.resetInput(),this.active=!0,this.el.hidden=!1,document.body.classList.add("inLapse");let{rise:i,set:r}=this.sun=Va(t.date);this.first=Math.round(i*60)-28,this.last=Math.round(r*60)+65,this.range.min=this.first,this.range.max=this.last;let a=this.el.querySelectorAll(".sweep span");a[0].textContent="\u65E5\u51FA "+ti(i),a[1].textContent="\u65E5\u843D "+ti(r),this.jump(e?this.first:Math.round(this.saved*60)),this.toggle(e)}jump(e){let t=this.ui,i=Math.min(this.last,Math.max(this.first,Math.round(e)));this.minute=i;let r=i/60,a=ti(r);t.setTime(r),this.range.value=i,this.range.setAttribute("aria-valuetext",a),this.range.style.setProperty("--filled",(i-this.first)/(this.last-this.first)*100+"%"),this.clock.textContent=a;let n=Math.asin(Ha(r,t.date).y)*180/Math.PI,s=n<0?"Moon":n<11?r<this.sun.noon?"Sunrise":"Sunset":"Sun";this.lastSymbol!==s&&(this.symbol.innerHTML=Se(s,22),this.symbol.style.color=n<0?"#365c97":"#dd821b",this.lastSymbol=s),this.info.textContent=t.date.slice(5,7)+" \u6708 "+t.date.slice(8,10)+" \u65E5 \xB7 "+(n<0?"\u592A\u9633\u5728\u5730\u5E73\u7EBF\u4E0B":"\u592A\u9633\u9AD8\u5EA6 "+Math.round(n)+"\xB0"),this.playing||this.label()}label(){let e=this.minute===this.last,t=this.playing?"\u6682\u505C\u5EF6\u65F6":e?"\u91CD\u64AD\u5EF6\u65F6":"\u7EE7\u7EED\u5EF6\u65F6";this.run.title!==t&&(this.run.title=t,this.run.setAttribute("aria-label",t),this.run.innerHTML=Se(this.playing?"Pause":e?"RotateCcw":"Play",19))}toggle(e){if(cancelAnimationFrame(this.frame),this.playing=e,e&&this.minute===this.last&&this.jump(this.first),this.label(),!e)return;let t=performance.now(),i=this.minute,r=t,a=n=>{if(!(!this.playing||!this.active)){if(n-r>=67){r=n;let s=i+Math.floor((n-t)/36e3*(this.last-this.first));if(s!==this.minute&&this.jump(s),this.minute===this.last){this.toggle(!1);return}}this.frame=requestAnimationFrame(a)}};this.frame=requestAnimationFrame(a)}close(e){if(!this.active)return;this.toggle(!1),this.active=!1,this.el.hidden=!0,document.body.classList.remove("inLapse");let{ui:t}=this;e||t.setTime(this.saved),t.renderHud(),t.invalidate()}};var Wa=[{name:"\u4E3B\u6821\u95E8",time:420,walk:105,gate:!0,drift:4},{name:"\u4FEF\u77B0\u5929\u5546",time:449,map:[-16,4,30,-29,41,972],drift:6},{name:"\u6E56\u5FC3\u4EAD",time:478,walk:113,drift:4},{name:"\u9752\u5E74\u6E56\u4EB2\u6C34\u53F0",time:503,walk:130,drift:6},{name:"\u51B7\u94FE\u5927\u697C \xB7 \u667A\u6167\u6559\u5BA4",time:550,room:"smart",drift:3},{name:"\u56FE\u4E66\u9986\u524D",time:638,walk:91,drift:3},{name:"\u56FE\u4E66\u9986 \xB7 \u4E09\u5C42\u56DE\u5ECA",time:716,room:"atrium",node:4,drift:4},{name:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",time:745,room:"thirdcafe",drift:5},{name:"\u56FE\u4E66\u9986 \xB7 \u9605\u89C8\u5BA4",time:856,room:"reading",node:2,drift:4},{name:"\u7FBD\u6BDB\u7403\u9986",time:946,room:"badminton",drift:3},{name:"\u5317\u533A\u7530\u5F84\u573A",time:1064,walk:115,drift:6},{name:"\u5357\u6E56\u4E0E\u51B7\u94FE\u5927\u697C",time:1144,walk:111,drift:5},{name:"\u5357\u533A\u949F\u5854",time:1228,walk:131,drift:4}],ir=Wa.length,Su='<button class="result" data-summer><span class="roundIcon" style="--accent:#c27319">'+Se("Sunrise")+'</span><span class="label">\u5929\u5546\u4E00\u65E5<span class="hint">\u590F\u81F3\u5149\u5F71 \xB7 \u5BA4\u5185\u5916 '+ir+" \u7AD9</span></span>"+Se("Play",18)+"</button>",ns=(e,t,i)=>'<button type="button" data-chapter="'+e+'" title="'+t+'" aria-label="'+t+'">'+Se(i,19)+"</button>",yl=()=>new Promise(e=>requestAnimationFrame(e)),Mu=e=>ti(Wa[e].time/60),W_=e=>e===ir-1?"Moon":e===ir-2?"Sunset":e<=1?"Sunrise":"Sun",bu=class{constructor(e){this.ui=e,this.nav=e.nav,this.active=!1,this.turn=0,this.playing=!1,this.container=document.createElement("section");let t=this.container;t.hidden=!0,t.id="summerTour",t.setAttribute("aria-label","\u5929\u5546\u4E00\u65E5\u5149\u5F71\u5BFC\u89C8"),t.innerHTML='<div class="shade"></div><button class="glass chapterTitle" data-chapter="list" aria-haspopup="true" aria-expanded="false"></button><div class="glass chapterList" hidden><header><strong>\u5929\u5546\u4E00\u65E5</strong><span>\u590F\u81F3 \xB7 \u5317\u4EAC\u65F6\u95F4</span></header>'+Wa.map((r,a)=>'<button data-visit="'+a+'"><time>'+Mu(a)+"</time> "+r.name+"</button>").join("")+'</div><div class="glass leave">'+ns("close","\u9000\u51FA\u5149\u5F71\u5BFC\u89C8","X")+'</div><div class="glass chapterBar"><span class="chapterNo"></span>'+ns("prev","\u4E0A\u4E00\u7AD9","ChevronLeft")+ns("play","\u6682\u505C","Pause")+ns("next","\u4E0B\u4E00\u7AD9","ChevronRight")+'<span class="divider"></span><button data-chapter="stay">\u5728\u6B64\u63A2\u7D22'+Se("ArrowUpRight",16)+'</button></div><div class="glass preparing" role="status"></div>',document.body.append(t);let i=r=>t.querySelector(r);this.title=i(".chapterTitle"),this.list=i(".chapterList"),this.no=i(".chapterNo"),this.toggle=i("[data-chapter=play]"),this.waiting=i(".preparing"),this.bar=i(".chapterBar"),t.addEventListener("click",r=>{let a=r.target.closest("button");if(!a||!this.active)return;let n=a.dataset.chapter;if(n==="close"){this.finish(!0);return}if(!this.busy){if(n==="list"){this.select(this.list.hidden);return}this.select(!1),n==="stay"&&this.finish(!1),n==="play"&&this.play(!this.playing),n==="prev"&&this.visit(this.index-1),n==="next"&&this.visit(this.index+1),a.hasAttribute("data-visit")&&(this.play(!1),this.visit(+a.dataset.visit))}}),document.addEventListener("keydown",r=>{if(!this.active||r.altKey||r.ctrlKey||r.metaKey||r.isComposing)return;let a=r.code;if(["Escape","Space","ArrowRight","ArrowLeft","KeyP"].includes(a)){if(a==="KeyP"&&!this.busy){this.finish(!1);return}if(r.preventDefault(),r.stopImmediatePropagation(),r.repeat)return;if(a==="Escape"){this.list.hidden?this.finish(!0):this.select(!1);return}if(this.busy)return;this.select(!1),a==="Space"&&this.play(!this.playing),a==="ArrowLeft"&&this.visit(this.index-1),a==="ArrowRight"&&this.visit(this.index+1)}else["ArrowUp","ArrowDown","KeyW","KeyA","KeyS","KeyD"].includes(a)&&this.manual()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&this.active&&this.play(!1)})}select(e){this.list.hidden=!e,this.title.setAttribute("aria-expanded",String(e)),e&&(this.play(!1),this.list.querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"}))}async start(e=0,t=!0){if(this.active||this.nav.mode!=="map")return;let i=this.ui,r=this.nav;i.hidePanels(),i.clearCategory(),r.resetInput(),this.original={pose:{...r.s,ox:0,oy:0},top:r.top,date:i.date,hour:i.hour,cover:i.cover},r.top=!1,this.active=!0,this.playing=t,this.container.hidden=!1,document.body.classList.add("inSummer"),await this.visit(Number.isInteger(e)&&e>=0&&e<ir?e:0)}async visit(e){if(!this.active||this.busy)return;let t=++this.turn,i=this.ui,r=this.nav;this.index=(e+ir)%ir;let a=Wa[this.index];this.completed=!1,this.busy=!0,this.origin=null,this.select(!1),clearTimeout(this.next),this.title.innerHTML="<time>"+Se(W_(this.index),19)+" "+Mu(this.index)+"</time><strong>"+a.name+"</strong>"+Se("ChevronDown",16),this.no.textContent=this.index+1+" / "+ir,this.waiting.textContent="\u6B63\u5728\u524D\u5F80"+a.name,this.container.classList.add("changing");for(let n of this.list.querySelectorAll("button"))n.setAttribute("aria-current",String(+n.dataset.visit===this.index));if(this.bar.querySelectorAll("button").forEach(n=>n.disabled=!0),r.resetInput(),r.enabled=!1,await yl(),window.ready&&r.comfort&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&await new Promise(n=>setTimeout(n,170)),!(!this.active||this.turn!==t)){if(r.mode!=="map"&&i.exitGround(),i.cover=0,i.setTime(a.time/60,"2026-06-21"),a.room){if(await i.enterRoom(a.room,a.node||0),!this.active||this.turn!==t)return;if(i.roomId!==a.room){this.finish(!0),i.toast("\u8FD9\u5904\u5BA4\u5185\u573A\u666F\u6682\u65F6\u65E0\u6CD5\u8FDB\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}}else if(a.walk){if(i.walk(it(a.walk)),a.gate){let n=r.aspect<.98;r.go(n?{x:596,y:1.67,z:20,az:116,tilt:-14.3}:{x:586,y:1.67,z:16,az:115.91,tilt:-12.1},0)}}else{let[n,s,o,l,h,c]=a.map;r.go({x:n,y:s,z:o,az:l,tilt:h,d:c*Math.min(1.28,Math.max(1,1/r.aspect)),ox:0,oy:0},0)}document.getElementById("toast").hidden=!0,this.origin=r.s.az,!a.map&&r.aspect<.9&&(r.viewFov=a.gate?78:74,r.update()),i.invalidate(),await yl(),await yl(),!(!this.active||this.turn!==t)&&(this.container.classList.remove("changing"),this.bar.querySelectorAll("button").forEach(n=>n.disabled=!1),r.enabled=!0,this.busy=!1,this.play(this.playing))}}play(e){if(clearTimeout(this.next),!!this.active){if(e&&this.completed){this.playing=!0,this.visit(0);return}this.playing=e,this.toggle.innerHTML=Se(e?"Pause":this.completed?"RotateCcw":"Play",19),this.toggle.title=e?"\u6682\u505C":this.completed?"\u91CD\u65B0\u64AD\u653E":"\u7EE7\u7EED",this.toggle.setAttribute("aria-label",this.toggle.title),!(!e||this.busy)&&(this.since=performance.now(),this.startAz=this.nav.s.az,this.ui.invalidate(),this.next=setTimeout(()=>{this.index===ir-1?(this.completed=!0,this.play(!1)):this.visit(this.index+1)},8400))}}manual(){this.active&&(this.playing&&this.play(!1),this.select(!1))}tick(e){if(!this.active||this.busy||!this.playing||this.nav.comfort)return!1;let t=Math.min(1,Math.max(0,(e-this.since)/8400));return this.nav.s.az=this.startAz+Wa[this.index].drift*t*t*(3-2*t),this.nav.update(),!0}finish(e){if(!this.active)return;clearTimeout(this.next),this.active=!1,this.playing=!1,this.busy=!1,this.turn++,this.container.classList.remove("changing"),this.container.hidden=!0,document.body.classList.remove("inSummer");let t=this.ui,i=this.nav,r=this.original;t.cancelPending(),t.roomRequest++,i.enabled=!0;let a={...r.pose};e?(i.mode!=="map"&&t.exitGround(),i.resetInput(),i.top=r.top,i.go(a,0),t.cover=r.cover,t.setTime(r.hour,r.date)):i.mode!=="map"&&(t.saveView={s:a,top:r.top,selected:null}),document.getElementById("toast").hidden=!0,t.renderHud(),t.invalidate()}};var wu=(e,t)=>e>t.set+.08||e<t.rise-.08?"Moon":e<t.rise+1.6?"Sunrise":e>t.set-1.6?"Sunset":"Sun",X_=[["04-12","\u6625\u65E5","#88b864"],["06-21","\u590F\u81F3","#1d936b"],["10-29","\u91D1\u79CB","#d09130"],["12-21","\u51AC\u81F3","#8da6b9"]];function q_(e,t){let{rise:i,noon:r,set:a}=Va(e),n=[[Math.round((i+1.08)*12)/12,"\u6E05\u6668"],[12,"\u6B63\u5348"],[Math.round((a-.53)*12)/12,"\u9EC4\u660F"],[20,"\u591C\u665A"]],s=e.slice(0,4);return`<section id="sundial">
  <div class="dayChoose"><label class="dateField"><input type="date" id="sunDate" min="1900-01-01" max="2099-12-31" value="${e}" aria-label="\u65E5\u7167\u6A21\u62DF\u65E5\u671F"><span aria-hidden="true">${e.replace("-","\u5E74").replace("-","\u6708")}\u65E5</span>${Se("ChevronDown",14)}</label>
  <button data-now title="\u4F7F\u7528\u5F53\u524D\u5317\u4EAC\u65F6\u95F4">${Se("RotateCcw",14)}\u73B0\u5728</button></div>
  <div class="modes seasons">${X_.map(([o,l,h])=>'<button data-day="'+s+"-"+o+'" class="'+(e.endsWith(o)?"active":"")+'" style="--swatch:'+h+'"><i></i>'+l+"</button>").join("")}</div>
  <div class="sunmeter">
    <div class="solarRead"><b id="hourRead"></b><span id="solarPos"></span></div>
    <input id="hourSlider" aria-label="\u65E5\u7167\u65F6\u95F4" type="range" min="0" max="1439" step="1" value="${Math.round(t*60)}" style="--rise:${100*i/24}%;--set:${100*a/24}%">
    <div class="sunLabels"><span>${Se("Sunrise",15)}\u65E5\u51FA ${ti(i)}</span><span>${Se("Sunset",15)}\u65E5\u843D ${ti(a)}</span></div>
  </div>
  <div class="modes hours">${n.map(([o,l])=>'<button data-sun="'+o+'">'+Se(wu(o,{rise:i,noon:r,set:a}),17)+l+"</button>").join("")}</div>
  <small>\u5929\u6D25\u5317\u8FB0 \xB7 \u5317\u4EAC\u65F6\u95F4 \xB7 \u65E5\u7167\u6A21\u62DF</small>
 </section>`}function ss(e){let t=c=>document.getElementById(c),{date:i,hour:r}=e,a=Va(i),n=wu(r,a);if(t("hour").textContent=ti(r),t("time").firstElementChild.innerHTML=Se(n,20),t("time").classList.toggle("moon",n==="Moon"),t("time").title=i+" \xB7 \u5317\u4EAC\u65F6\u95F4 "+ti(r),!t("sundial"))return;let s=Ha(r,i),o=Math.asin(s.y)*180/Math.PI,l=Math.atan2(s.x,-s.z)*180/Math.PI,h=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(l/45+8)%8];t("solarPos").textContent=o>0?"\u592A\u9633\u5728"+h+" \xB7 \u9AD8\u5EA6 "+Math.round(o)+"\xB0":"\u592A\u9633\u5728\u5730\u5E73\u7EBF\u4E0B",t("hourRead").textContent=ti(r),t("hourSlider").value=Math.round(r*60),t("hourSlider").setAttribute("aria-valuetext",ti(r)),document.querySelectorAll("[data-sun]").forEach(c=>c.classList.toggle("active",Math.abs(+c.dataset.sun-r)<.006))}function Ml(e,t){let{date:i,hour:r}=e;t.innerHTML=q_(i,r);let a=t.querySelector("#sunDate");a.addEventListener("click",()=>{if(a.showPicker)try{a.showPicker()}catch{}}),a.onchange=()=>{if(!is(a.value)){a.value=e.date;return}e.setTime(e.hour,a.value)},t.querySelector("[data-now]").onclick=()=>{let[n,s]=nu();e.setTime(s,n)},t.querySelectorAll("[data-day]").forEach(n=>n.onclick=()=>e.setTime(e.hour,n.dataset.day)),t.querySelector("#hourSlider").oninput=n=>e.setTime(Number(n.target.value)/60),ss(e)}async function Eu(e){let t=await gt("./models/room-"+e+".walk"),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),a=4+i,n=r.slices.map(([s,o,l,h,c])=>{let p=new Uint8Array(t,a,l*h);return a+=l*h,new j_(s,o,l,h,c,p,r.rate)});if(a!==t.byteLength)throw Error("\u5BA4\u5185\u884C\u8D70\u6A21\u578B\u4E0D\u5B8C\u6574");return r.index.map(s=>n[s])}var j_=class{constructor(e,t,i,r,a,n,s){Object.assign(this,{x:e,z:t,w:i,h:r,base:a,cells:n,rate:s})}reading(e,t){if(e<0||t<0||e>=this.w||t>=this.h)return null;let i=this.cells[e+t*this.w];return i===0?null:this.base+(i-15)*.02}height(e,t){return this.reading(Math.round(e*this.rate)-this.x,Math.round(t*this.rate)-this.z)}start(e,t){let i=this.height(e,t);if(i!=null)return{x:e,z:t,floor:i};let r=Math.round(e*this.rate)-this.x,a=Math.round(t*this.rate)-this.z,n=1.2**2,s=null;for(let o=a-24;o<=a+24;o++)for(let l=r-24;l<=r+24;l++){let h=this.reading(l,o);if(h==null)continue;let c=(l+this.x)/this.rate,p=(o+this.z)/this.rate,u=(c-e)**2+(p-t)**2;u<n&&(s={x:c,z:p,floor:h},n=u)}return s}move(e,t,i,r){let a=Math.hypot(t,i),n=Math.max(1,Math.ceil(a*this.rate*1.9)),s=this.height(e.x,e.z);if(s==null)return;let o=(h,c)=>{let p=this.height(h,c);p==null||Math.abs(s-p)>.193||(e.x=h,e.z=c,s=p)};for(let h=0;h<n;h++)o(e.x+t/n,e.z),o(e.x,e.z+i/n);let l=s+1.589;e.y+=(l-e.y)*(1-Math.exp(-r*15)),Math.abs(e.y-l)<.012&&(e.y=l)}};var Y_=["\u5168\u90E8","\u56FE\u4E66\u9986","\u6559\u5B66","\u9910\u996E","\u751F\u6D3B","\u8FD0\u52A8"];function Sl(e){return e===91?1:[109,96,80].includes(e)?2:e===4||it(e).kind==="food"?3:it(e).kind==="sport"?5:4}var K_={atrium:"\u5546\u5B57\u5899 \u5927\u5802 \u5929\u7A97 \u4E2D\u5EAD",reading:"\u81EA\u4E60 \u8BFB\u4E66 \u501F\u9605 \u4E66\u67B6 \u706F",libservice:"\u6717\u8BFB\u4EAD \u8FD8\u4E66 \u8BFB\u8005\u670D\u52A1\u4E2D\u5FC3 \u673A\u5668 \u4E00\u7AD9\u5F0F \u501F\u4E66",hall:"\u56FD\u9645\u62A5\u544A\u5385 \u793C\u5802",halalcafe:"\u6E05\u771F\u9910\u5385 \u6E05\u771F\u98DF\u5802",fiuroom:"\u56FD\u6559 FIU",greenroom:"\u7EFF\u6905 \u8BFE\u5802",forum:"\u8BB2\u5EA7 \u62A5\u544A \u5B66\u672F\u4EA4\u6D41",studio:"\u8BA1\u7B97\u673A \u5B9E\u9A8C\u5BA4 \u673A\u623F \u7535\u8111",smart:"\u667A\u6167\u8BFE\u5802 \u5927\u5C4F",arena:"\u7BEE\u7403\u573A \u7BEE\u7403\u9986 \u770B\u53F0 \u4E3B\u9986 \u4F53\u9662",dorm:"\u5BDD\u5BA4 \u5BBF\u820D \u4E0A\u5E8A\u4E0B\u684C \u5B66\u751F\u516C\u5BD3",ruide:"\u6559\u5DE5\u9910\u5385 \u6559\u5DE5\u98DF\u5802 \u745E\u5FB7\u53A6 \u4F1A\u8BAE",servicehall:"\u5B66\u5DE5\u697C \u81EA\u4E60 \u4EA4\u6D41 \u5DE5\u574A",badminton:"\u7FBD\u6BDB\u7403\u573A \u4F53\u80B2\u9986\u526F\u9986 \u62F1\u9876",history:"\u6821\u53F2 \u5C55\u5385 \u53C2\u89C2",auditorium:"\u4E03\u6559 \u5BA3\u8BB2 \u5B66\u672F\u62A5\u544A \u62DB\u8058 \u5C31\u4E1A"},ca=e=>e.normalize("NFKC").toLowerCase().replace(/\s+/g,"");function Tu(e,t){let[i,r,a]=mt[e],n=it(i),s=t?'<span class="roundIcon" style="--accent:'+Cr(n)+'">'+Se("Box",20)+"</span>":za(n),o=t?n.name+" \xB7 "+n.area:a;return'<button type="button" class="result" data-room="'+e+'" data-section="'+Sl(i)+'">'+s+'<span class="label">'+r+'<span class="hint">'+o+"</span></span>"+Se("ChevronRight",16)+"</button>"}function Au(e){return[...e].sort((t,i)=>Sl(mt[t][0])-Sl(mt[i][0])||mt[t][0]-mt[i][0])}function Ru(e,t=!1){let i="";return t||(i='<div class="roomFilters" role="group" aria-label="\u5BA4\u5185\u573A\u666F\u5206\u7C7B">'+Y_.map((r,a)=>'<button type="button" data-filter="'+a+'" aria-pressed="'+!a+'">'+r+"</button>").join("")+"</div>"),i+Au(e).map(r=>Tu(r,!1)).join("")}function Cu(e,t){for(let i of e.querySelectorAll("[data-filter]"))i.setAttribute("aria-pressed",String(i.dataset.filter===t));for(let i of e.querySelectorAll("[data-section]"))i.hidden=t!=="0"&&i.dataset.section!==t;e.scrollTop=0}function Pu(e,t){let i=ca(e);if(!i)return"<h3>\u5E38\u7528\u5730\u70B9</h3>"+[91,109,105,95,112,96].map(u=>Sr(it(u))).join("");let r=i.includes("\u5BA4\u5185"),a=i.replace(/室内|内部|里面/g,""),n=ka(a),s=[],o=!1;for(let u of Au(t)){let[m,g,v]=mt[u],d=it(m),f=ca(g),w=a&&f.includes(a),_=n.includes(d),b=(K_[u]||"").toLowerCase().split(" ").filter(Boolean),R=a&&b.some(E=>E.includes(a)),A=a.length>=2&&(ca(v).includes(a)||ca(d.name+g).includes(a));if(!a||w||R||A||_){let E=w&&f===a?5:w?4:R?3:A?2:1;E>=3&&(o=!0),s.push({id:u,score:E})}}s.sort((u,m)=>m.score-u.score);let l=s.filter(({id:u,score:m})=>!o||m>1||ca(it(mt[u][0]).name).includes(a)),h=l.length?"<h3>\u8FDB\u5165\u5BA4\u5185 \xB7 "+l.length+"</h3>"+l.map(({id:u})=>Tu(u,!0)).join(""):"",c=n.length?"<h3>\u6821\u56ED\u5730\u70B9 \xB7 "+n.length+"</h3>"+n.map(u=>Sr(u)).join(""):"",p=n.some(u=>ca(u.name)===a);return(r||o&&!p&&n.length<6?h+c:c+h)||'<p class="empty">\u6CA1\u6709\u627E\u5230\uFF0C\u8BD5\u8BD5\u697C\u53F7\u3001\u7B80\u79F0\u6216\u5BA4\u5185\u7A7A\u95F4\u540D\u79F0</p>'}var rt=e=>document.getElementById(e),Lu="tjcu.view.v1",os={walk:100,boost:100,softStart:!1,mouse:100,touch:100,pitch:100,fov:0,comfort:!0,reticle:"dot"},bl={standard:os,gentle:{...os,walk:55,boost:20,softStart:!0,mouse:75,touch:75,pitch:80}},wl=["walk","boost","mouse","touch","pitch","fov"],Du={dot:"\u5706\u70B9",cross:"\u5341\u5B57",off:"\u5173\u95ED"};function Iu(e){let t={...os};for(let i of wl){let r=rt(i+"Gain"),a=e?.[i];Number.isInteger(a)&&a>=+r.min&&a<=+r.max&&(a-r.min)%+r.step===0&&(t[i]=a)}for(let i of["comfort","softStart"])typeof e?.[i]=="boolean"&&(t[i]=e[i]);return typeof e?.reticle=="string"&&Object.keys(Du).includes(e.reticle)&&(t.reticle=e.reticle),t}function Uu(e,t){let{nav:i}=e,r=rt("lookPanel"),a;try{a=JSON.parse(localStorage.getItem(Lu))}catch{}let n=Iu(a),s=a?.personal?Iu(a.personal):null,o=d=>Object.keys(os).every(f=>n[f]===d[f]),l=()=>Object.keys(bl).find(d=>o(bl[d]));l()||(s={...n}),i.comfort=n.comfort,i.comfort&&(e.effects.motion=!1),rt("lookDot").dataset.reticle=n.reticle;function h(d,f){let w=rt(d+"Gain");w.hidden=!f,w.labels[0].hidden=!f}function c(){let d=rt("lookFull");rt("screenNotice").hidden=!0,d.hidden=!document.fullscreenEnabled||!document.documentElement.requestFullscreen;let f=!!document.fullscreenElement;d.firstElementChild.innerHTML=Se(f?"Minimize":"Maximize",17),d.lastElementChild.textContent=f?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}function p(){let d=i.defaultFov+n.fov+"\xB0";r.querySelector('output[for="fovGain"]').value=d,rt("fovGain").setAttribute("aria-valuetext",d);let f=rt("mouseGain").hidden?n.touch:n.mouse;rt("viewSummary").textContent=f+"% \xB7 "+d}function u(){let d=l();rt("currentCustom").hidden=!!d,rt("loadCustom").hidden=!d||!s;for(let f of r.querySelectorAll("[data-preset]"))f.setAttribute("aria-pressed",String(f.dataset.preset===d));for(let f of r.querySelectorAll("[data-reticle]"))f.setAttribute("aria-pressed",String(f.dataset.reticle===n.reticle));rt("lookComfort").setAttribute("aria-checked",String(n.comfort)),rt("softStart").setAttribute("aria-checked",String(n.softStart));for(let f of wl){let w=rt(f+"Gain");if(w.value=String(n[f]),f==="fov")continue;let _=n[f]+"%";w.setAttribute("aria-valuetext",_),r.querySelector('output[for="'+w.id+'"]').value=_}rt("moveSummary").textContent=n.walk+"%"+(n.softStart?" \xB7 \u67D4\u548C\u8D77\u6B65":""),rt("displaySummary").textContent=(n.comfort?"\u8212\u9002 \xB7 ":"")+(n.reticle==="off"?"\u65E0\u51C6\u661F":Du[n.reticle]),p()}function m(d){let f=d.fov!=null&&d.fov!==n.fov;Object.assign(n,d),l()||(s={...n}),i.comfort=n.comfort,f&&i.mode!=="map"&&(i.viewFov=0),i.comfort&&i.viewFov&&(i.viewFov=Math.max(48,Math.min(82,i.viewFov))),rt("lookDot").dataset.reticle=n.reticle;try{localStorage.setItem(Lu,JSON.stringify({...n,personal:s}))}catch{}r.open&&u(),t(),i.invalidate()}function g(d){let f=i.mode==="map";h("mouse",d),h("touch",!d),h("boost",d),rt("levelView").hidden=f,rt("mouseLook").hidden=f||!d,rt("lookDone").hidden=!f&&d,rt("moveHelp").textContent=d?"100% \u4E3A\u539F\u901F\u3002\u6309\u4F4F Shift \u989D\u5916\u52A0\u901F\uFF0C\u5BA4\u5185\u81EA\u52A8\u964D\u901F\u3002":"100% \u4E3A\u539F\u901F\u3002\u8F7B\u63A8\u6447\u6746\u6162\u8D70\uFF0C\u5BA4\u5185\u81EA\u52A8\u964D\u901F\u3002",rt("lookHelp").textContent=f?"\u8FDB\u5165\u5730\u9762\u6216\u5BA4\u5185\u6B65\u884C\u540E\uFF0C\u4F7F\u7528\u8FD9\u91CC\u7684\u6F2B\u6E38\u8BBE\u7F6E\u3002":d?"WASD \u79FB\u52A8\uFF0CV \u8DDF\u968F\u9F20\u6807\uFF0CEsc \u91CA\u653E\uFF0CO \u6253\u5F00\u8BBE\u7F6E\u3002":"\u5DE6\u624B\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0C\u53CC\u6307\u634F\u5408\u7F29\u653E\u3002",u()}function v(d){e.manual(),i.suspendInput(),rt("toast").hidden=!0,g(d),c(),r.showModal(),r.querySelector(".lookBody").scrollTop=0}for(let d of r.querySelectorAll("[data-preset]"))d.onclick=()=>m(bl[d.dataset.preset]);for(let d of r.querySelectorAll("[data-reticle]"))d.onclick=()=>m({reticle:d.dataset.reticle});rt("loadCustom").onclick=()=>{s&&m(s)},rt("lookComfort").onclick=()=>m({comfort:!n.comfort}),rt("softStart").onclick=()=>m({softStart:!n.softStart}),rt("resetGain").onclick=()=>m({[rt("mouseGain").hidden?"touch":"mouse"]:100,pitch:100});for(let d of wl)rt(d+"Gain").oninput=f=>m({[d]:f.target.valueAsNumber});rt("lookFull").onclick=async()=>{!await e.fullscreen()&&r.open&&(rt("screenNotice").hidden=!1)};for(let d of r.querySelectorAll("details"))d.ontoggle=()=>{if(!d.open||!r.open)return;let f=d.parentElement,w=f.scrollHeight>f.clientHeight;d.scrollIntoView({block:w?"start":"nearest"})};return document.addEventListener("fullscreenchange",()=>{r.open&&c()}),addEventListener("resize",()=>{r.open&&requestAnimationFrame(p)}),{options:n,open:v,device:g,change:m}}var ri=e=>document.getElementById(e);function J_(e){let{nav:t}=e,i=ri("joy"),r=i.firstElementChild,a=null;function n(o){if(a===null||o&&o.pointerId!==a)return;let l=a;a=null,i.hasPointerCapture(l)&&i.releasePointerCapture(l),r.style.transform="",t.velocity=[0,0],t.invalidate()}function s(o){if(o.pointerId!==a)return;let l=i.getBoundingClientRect(),h=o.clientX-l.left-l.width/2,c=o.clientY-l.top-l.height/2,p=Math.hypot(h,c),u=(l.width-r.offsetWidth)/2,g=Math.min(1,Math.max(0,(p-5)/Math.max(1,u-5)))/Math.max(1,p);t.velocity=[h*g,c*g],r.style.transform="translate("+h*g*u+"px,"+c*g*u+"px)",t.invalidate()}return i.onpointerdown=o=>{a!==null||!t.enabled||o.button!==0||(t.onInput(),t.tween=null,i.setPointerCapture(o.pointerId),a=o.pointerId,s(o))},i.onpointermove=s,i.onpointerup=i.onpointercancel=i.onlostpointercapture=n,n}function Nu(e){let{nav:t}=e,{canvas:i}=t,r=ri("lookPanel"),a=ri("lookStatus"),n=ri("lookDot"),s=matchMedia("(pointer: fine) and (hover: hover)"),o=matchMedia("(any-pointer: fine)"),l=Uu(e,D),h=l.options,c=i.getAttribute("aria-label"),p=J_(e),u="off",m=null,g=null,v="",d=0,f=s.matches,w=!1,_=!1,b=()=>w||u==="bounded",R=()=>t.mode==="walk"||t.mode==="roomwalk";function A(U){f!==U&&(t.suspendInput(),f=U,r.open&&l.device(f),D())}s.addEventListener("change",()=>A(s.matches));function E(){return window.ready&&t.enabled&&["walk","room","roomwalk"].includes(t.mode)&&!e.capturing&&!e.summer.active&&!e.study.active&&!e.loadingRoom&&!document.querySelector("dialog[open]")}function D(){let U=ri("joy"),j=f||!R();U.hidden!==j&&(U.hidden=j);let q=u==="locked",Q=q||f&&_&&b(),ue=R()||t.mode==="room";document.body.classList.toggle("mouseAiming",Q),document.body.classList.toggle("mouseFree",f&&ue&&!Q);let Ae=t.mode==="map"||e.study.active||e.summer.active||e.capturing||h.reticle==="off"||(ue?f&&!Q:!t.comfort);n.hidden!==Ae&&(n.hidden=Ae);let se=q||u==="bounded"&&_;a.hidden===se&&(a.hidden=!se),v!==t.mode&&(v=t.mode,i.setAttribute("aria-label",t.mode==="map"?c:t.mode==="guide"?"\u6CBF\u8DEF\u6F2B\u6E38\uFF0C\u62D6\u52A8\u6682\u505C\u73AF\u89C6":"\u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2\uFF0C\u9F20\u6807\u6216\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0CWASD \u6216\u5DE6\u624B\u6447\u6746\u79FB\u52A8"))}function M(){t.viewFov=0,t.comfort&&Math.abs(t.s.tilt)>5&&(t.cut=!0),t.go({tilt:0},t.comfort?0:280)}function y(U){u=U,m=U==="bounded"?g:null;let j=u==="locked";j&&(d=performance.now()),document.body.classList.toggle("mouseLocked",j),j&&(a.textContent="WASD \u79FB\u52A8\u3000Shift \u52A0\u901F\u3000O \u8BBE\u7F6E\u3000Esc \u91CA\u653E\u9F20\u6807"),u==="bounded"&&(a.textContent="\u7A97\u53E3\u5185\u8DDF\u968F\u3000\u5355\u51FB\u91CD\u8BD5\u9501\u5B9A\u3000Esc \u91CA\u653E\u9F20\u6807"),D(),t.invalidate()}function P(){w=!1,_=!1,m=g=null,u!=="off"?y("off"):D(),t.stopInput(),document.pointerLockElement===i&&document.exitPointerLock()}function O(){if(u==="pending"){if(!E())return P();y("bounded")}}function B(U){if(!(!f||u!=="off"||!E())){if(w=!1,t.onInput(),t.tween=null,i.focus({preventScroll:!0}),g=U?.target===i&&U.pointerType==="mouse"?{x:U.clientX,y:U.clientY}:null,g&&(_=!0),ri("toast").hidden=!0,y("pending"),!i.requestPointerLock)return O();try{i.requestPointerLock()?.catch(O)}catch{O()}}}function F(U){!f||!R()||e.summer.active||u!=="off"||(U?.isTrusted&&(U.type==="keydown"||U.pointerType==="mouse"||!U.pointerType&&U.detail>0)?B(U):window.ready||(w=!0,D()))}document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===i){if(u!=="pending"||!E())return P();y("locked")}else u==="locked"&&P()}),document.addEventListener("pointerlockerror",O),document.addEventListener("mousemove",U=>{if(u==="locked"&&document.pointerLockElement===i){let j=Math.hypot(U.movementX,U.movementY),q=performance.now()-d<250?180:480;j<=q&&t.look(U.movementX,U.movementY)}});function Z(){u!=="locked"&&(_=!1,g=m=null,b()&&!t.pointers.size&&t.stopInput(),D())}return i.addEventListener("pointermove",U=>{if(!(!b()||U.pointerType!=="mouse")){if(U.buttons||!E()){m=null;return}_||(_=!0,D()),m&&t.look(U.clientX-m.x,U.clientY-m.y),m={x:U.clientX,y:U.clientY}}}),i.addEventListener("pointerleave",U=>{U.pointerType==="mouse"&&f&&Z()}),addEventListener("resize",()=>{g=m=null}),document.addEventListener("pointerdown",U=>{U.pointerType==="touch"||U.pointerType==="pen"?A(!1):U.pointerType==="mouse"&&o.matches&&A(!0),b()&&(U.target!==i?P():U.pointerType==="mouse"&&U.button===0&&(u==="bounded"&&P(),B(U)))},!0),ri("mouseLook").onclick=()=>{r.close(),B()},ri("lookOptions").onclick=()=>l.open(f),ri("levelView").onclick=()=>{r.close(),M()},document.addEventListener("keydown",U=>{if(U.isComposing||U.altKey||U.metaKey||U.ctrlKey||U.defaultPrevented)return;if(r.open){!U.repeat&&U.code==="KeyV"&&!ri("mouseLook").hidden&&(U.preventDefault(),ri("mouseLook").click());return}if(U.key==="Escape"&&(u!=="off"||w)){U.preventDefault(),U.stopImmediatePropagation(),P();return}if(!E()||U.target.closest("input,textarea,select,[contenteditable]"))return;let j=U.code;if(w&&!U.repeat&&["KeyW","KeyA","KeyS","KeyD"].includes(j)){B(U);return}if(j==="KeyO"&&!U.repeat)l.open(f);else if(j==="KeyV"&&!U.repeat)u==="off"?B():P();else if(j==="KeyR"&&!U.repeat)M();else if(j==="KeyE"&&!U.repeat&&t.mode==="walk"&&!ri("nearRoom").hidden)t.suspendInput(),ri("nearRoom").click();else if(f&&(j==="BracketLeft"||j==="BracketRight"))l.change({mouse:Math.min(250,Math.max(25,h.mouse+(j==="BracketLeft"?-5:5)))}),e.toast("\u9F20\u6807\u7075\u654F\u5EA6 "+h.mouse+"%",1100);else return;U.preventDefault()},!0),D(),{start:B,beginWalk:F,release:P,stopStick:p,refresh:D,options:h,openSettings(){l.open(f)},get active(){return u!=="off"},sensitivity(U){return h[U?"touch":"mouse"]/100},hint(){return f?"\u79FB\u52A8\u9F20\u6807\u8F6C\u5934 \xB7 \u5355\u51FB\u9501\u5B9A \xB7 Esc \u663E\u793A\u5149\u6807":"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u6ED1\u52A8\u8F6C\u5411"}}}var te=e=>document.getElementById(e),Xa=e=>!e.hidden,Tr=(e,t,i)=>'<button type="button" class="'+t+'" data-cmd="'+e+'">'+i+"</button>",qa=(e,t,i)=>'<button aria-label="'+i+'" class="round" title="'+i+'" data-cmd="'+e+'">'+Se(t,18)+"</button>",ls=e=>"<header><h2>"+e+"</h2>"+rn+"</header>",ku=class{constructor(e){Object.assign(this,e),this.hour=pl,this.date=Ba,this.cover=0,this.markers=new Xc(te("marks")),this.selected=null,this.nav.onPick=(t,i)=>{!this.capturing&&!this.summer.active&&!this.study.active&&this.pick(t,i)},this.nav.onInput=()=>this.manual(),this.nav.walkable=Ia,this.nav.onRoomWalk=t=>this.roam(t),this.activeTrip=null,this.room=null,this.roomId=null,this.roomRequest=0,this.declutter=!1,this.guide=new vu(this),this.summer=new bu(this),this.study=new yu(this),this.bind(),ss(this)}toast(e,t=2500){clearTimeout(this.toastTimer),te("toast").textContent=e,te("toast").hidden=!1,this.toastTimer=setTimeout(()=>te("toast").hidden=!0,t)}renderHud(){let{nav:e}=this;if(e.controls?.refresh(),te("mapHud").hidden=e.mode!=="map",te("roomHud").hidden=e.mode==="map",te("marks").hidden=e.mode!=="map"||this.activeTrip!=null,this.guide.active&&(te("mapHud").hidden=!1,te("roomHud").hidden=te("marks").hidden=!0,te("rightRail").hidden=this.guide.walking,this.guide.draw(e.camera),this.guide.walking)||e.mode!=="map")return;let t=!!this.activeTrip;for(let n of["bottomActions","categories","rightRail","brand"])te(n).hidden=t;te("tour").hidden=!t,te("viewMode").textContent=e.top?"3D":"2D",te("viewMode").title=e.top?"\u5207\u6362\u4E09\u7EF4\u89C6\u56FE":"\u5207\u6362\u5E73\u9762\u89C6\u56FE",te("perspective").disabled=e.top,te("dial").style.transform="rotate("+e.s.az+"deg)";let i=e.s.d*(e.top?.88:.808)/innerHeight,r=[1,2,5,10,20,50,100,200,500,1e3].find(n=>n>=i*55)||1e3,a=te("scale").firstElementChild;if(a.style.width=r/i+"px",a.textContent=r+" m",!t&&!this.guide.active){let n=["brand","results","selection","toolbar","settings","rightRail","bottomActions","categories","drawer"].map(te).filter(Xa).map(s=>s.getBoundingClientRect());this.markers.layout(e,this.selected,n)}}cancelPending(){this.loadingRoom&&(this.roomRequest++,this.loadingRoom=null,te("toast").hidden=!0,clearTimeout(this.toastTimer)),this.guide.active||this.guide.ready++}manual(){if(!this.study.active){if(this.summer.active){this.summer.manual();return}if(this.guide.active){this.guide.playing&&this.guide.play(!1),this.hidePanels(!1);return}this.cancelPending(),this.hidePanels(!1),this.activeTrip&&this.pauseTrip()}}hidePanels(e=!0){for(let t of["settings","drawer","results"])te(t).hidden=!0;for(let t of["time","inside","layers"])te(t).classList.remove("active");e&&(this.cancelPending(),this.selected&&this.nav.mode==="map"&&this.nav.go({ox:0,oy:0},325),this.selected=null,te("selection").hidden=!0,te("query").value="",te("clear").hidden=!0,te("slash").hidden=!1),te("query").blur(),this.renderHud()}pick(e,t){if(this.nav.mode!=="map"||this.activeTrip||this.guide.active)return;let i=Gc(this.nav,e,t);i?this.select(i):this.hidePanels()}select(e,t=!0){if(!e)return;e.id!==91&&Yt(),this.guide.close(),this.activeTrip&&this.endTrip(!1),this.hidePanels(),this.selected=e;let i=e.full&&e.full!==e.name&&!e.full.startsWith("\u65B0\u56FE\u4E66\u9986")?e.full.replace(e.name,"").trim():"",r=i?'<p class="hint">'+i+"</p>":"",a=e.note?"<p>"+e.note+"</p>":"",n=(e.rooms?.filter(p=>this.available.has(p))||[]).length?Tr("enter","primary",Se("Box",17)+"\u8FDB\u5165\u5BA4\u5185"):"",s=Ga(e)?Tr("guide","soft",Se("Route",17)+"\u8DEF\u7EBF"):"";te("selection").innerHTML=`<header><div class="place-head">${za(e)}<div><h2>${e.name}</h2><span class="hint">${e.area} \xB7 ${Rr[e.kind][0]}</span></div></div>${rn}</header>
    ${a||r?'<div class="place-text">'+r+a+"</div>":""}
    <div class="pair ${n&&s?"trio":""}">${Tr("walk","soft",Se("Footprints",17)+"\u5730\u9762\u89C6\u89D2")}${s}${n}</div>`,te("selection").hidden=!1,this.nav.top=!1;let o=xl(e),l=Math.hypot(this.nav.s.x-e.x,this.nav.s.z-e.z),h=innerWidth,c=innerHeight;h<=690?(o.d*=Math.max(1,Math.min(2.25,.96*c/h)),o.oy=-Math.min(.22,(te("selection").offsetHeight*.5+6)/c),o.ox=-.023):(o.ox=Math.min(174/h,.19),o.oy=.022,o.d*=Math.max(1,Math.min(1.52,1.38*c/h))),this.nav.go(o,t?Math.min(1850,790+l*1.17):0,l*.25),this.renderHud()}clearCategory(){this.markers.category="all",te("categories").querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.category==="all"))}togglePlan(){let e=this.nav;if(e.mode!=="map")return;this.cancelPending();let t=!e.top;if(e.resetInput(),e.top=t,this.guide.active){this.invalidate();return}if(t){this.beforePlan={...e.s};let i=!this.selected&&e.s.d>665?{x:-27,y:0,z:-6,az:0,d:Math.max(1670,1603/e.aspect),ox:0,oy:0}:{az:0};e.go(i,0),this.initialPlan={...e.s}}else{let i=this.beforePlan&&this.initialPlan&&["x","z","az","d","ox","oy"].every(r=>Math.abs(this.initialPlan[r]-e.s[r])<.01);e.go(i?this.beforePlan:{d:Math.min(e.s.d,Math.max(1150,850/e.aspect))},0),this.beforePlan=this.initialPlan=null}this.renderHud()}home(){Yt(),this.nav.mode!=="map"&&!this.guide.active&&(this.walkReturn=null,this.exitGround()),this.guide.close(),this.hidePanels(),this.clearCategory(),this.nav.top=!1,this.nav.resetInput(),this.nav.go(this.nav.home(),990)}search(){let e=te("query").value;te("slash").hidden=!!e,te("clear").hidden=!e,te("results").innerHTML=Pu(e,this.available),te("results").hidden=!1,te("results").scrollTop=0,this.renderHud()}category(e,t){let i=this.markers.category;if(this.hidePanels(),this.clearCategory(),e===i||e==="all"){this.renderHud();return}this.markers.category=e;for(let a of te("categories").children)a.classList.toggle("active",a===t);this.markers.enabled=!0;let r=tr.filter(a=>tn(a,e));te("drawer").innerHTML=ls(t.textContent+"\u5730\u70B9 \xB7 "+r.length)+r.map(a=>Sr(a)).join(""),te("drawer").hidden=!1,te("drawer").scrollTop=0,this.renderHud()}openDrawer(e,t=null){let i=Xa(te("drawer"))&&this.drawerMode===e&&!t;if(this.hidePanels(),this.drawerMode=e,i)return;let r=e==="tour",a=ls(r?"\u9009\u62E9\u6F2B\u6E38\u8DEF\u7EBF":t?t.name:"\u5BA4\u5185\u6E38\u89C8 \xB7 "+this.available.size);if(r)a+=Su,a+=gs.map((n,s)=>`<button class="result" data-trip="${s}"><span class="roundIcon" style="--accent:${n.color}">${Se(n.icon)}</span>
      <span class="label">${n.name}<span class="hint">${n.ids.length} \u7AD9 \xB7 ${it(n.ids[0]).name} \u81F3 ${it(n.ids.at(-1)).name}</span></span>${Se("Play",18)}</button>`).join(""),a+="<hr>"+Tr("free","result",Se("Footprints",18)+'<span class="label">\u81EA\u7531\u6B65\u884C<span class="hint">\u4ECE\u56FE\u4E66\u9986\u524D\u51FA\u53D1</span></span>'+Se("ChevronRight",16));else{a+='<p class="hint">\u53C2\u8003\u516C\u5F00\u5B9E\u62CD\u5EFA\u6A21\uFF0C\u5C3A\u5EA6\u4E0E\u90E8\u5206\u9648\u8BBE\u4E3A\u63A8\u4F30\u3002</p>';let n=(t?.rooms||Object.keys(mt)).filter(s=>this.available.has(s));a+=Ru(n,!!t)}te("drawer").innerHTML=a,te("drawer").hidden=!1,te("drawer").scrollTop=0,r||te("inside").classList.add("active"),this.renderHud()}async enterRoom(e,t=0){this.cancelPending(),this.nav.suspendInput();let i=++this.roomRequest;this.loadingRoom=e;let[r,a,,n]=mt[e],s=["halalcafe","fifthcafe"].includes(e)?"\u573A\u9986\u63A8\u5B9A":e==="dorm"?"\u6837\u95F4\u793A\u610F":e==="fiuroom"?"\u5386\u53F2\u53C2\u8003":"\u573A\u666F\u590D\u539F";this.toast("\u6B63\u5728\u8FDB\u5165"+a+"\u2026",25e3);let o,l;try{let h=Promise.all([this.loadRoom(e),Eu(e)]);Yt();let c=await h;if(o=c[0],l=c[1],this.roomRequest!==i){o.model?.dispose();return}o.activate&&(o=o.activate()),this.loadingRoom=null}catch(h){if(this.roomRequest!==i)return;this.loadingRoom=null,console.error(h),this.toast("\u7A7A\u95F4\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5");return}te("toast").hidden=!0,this.room?this.room.model.dispose():this.nav.mode==="walk"?(this.walkReturn={pose:{...this.nav.s},fov:this.nav.viewFov},this.nav.mode="room",this.nav.resetInput()):(this.walkReturn=null,this.enterGround("room")),this.room=o,this.roomId=e,this.floors=l,te("interiorTitle").innerHTML=qa("back","ArrowLeft",this.walkReturn?"\u56DE\u5230\u5BA4\u5916":"\u8FD4\u56DE\u6821\u56ED")+"<div><h2>"+a+'</h2><div class="hint">'+it(r).name+' \xB7 <a target="_blank" rel="noopener" href="'+n+'">\u5B9E\u62CD\u53C2\u8003 \u2197</a> \xB7 '+s+"</div></div>"+Tr("roam","roomAction",Se("Footprints",17)+"\u6B65\u884C"),te("interiorControls").innerHTML=o.views.map(([h],c)=>'<button data-node="'+c+'">'+h+"</button>").join(""),this.node(t),this.toast("\u70B9\u6B65\u884C\u6216\u6309 WASD \u63A2\u7D22\u5BA4\u5185 \xB7 \u53EF\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u901F\u5EA6\u548C\u89C6\u89D2")}node(e){e=Math.max(0,Math.min(e||0,this.room.views.length-1));let t=this.room.views[e];this.nodeIndex=e,this.nav.roomFloor=null,this.nav.mode="room";let i=te("interiorTitle").querySelector(".roomAction");i&&(i.classList.remove("active"),i.innerHTML=Se("Footprints",17)+"\u6B65\u884C",i.title="\u5BA4\u5185\u6B65\u884C"),this.nav.resetInput(),this.nav.go(_u(t),0);for(let r of te("interiorControls").children)r.classList.toggle("active",+r.dataset.node===e);this.invalidate()}roam(e){if(!this.room||!this.floors)return;if(this.nav.mode==="roomwalk"){this.node(this.nodeIndex);return}let t=this.nodeIndex,i=null,r=null;for(let n=0;n<this.room.views.length;n++){let s=(t+n)%this.room.views.length,[,o,,l]=this.room.views[s],h=this.floors[s],c=h?.start(o,l);if(c){s!==t&&this.node(s),i=c,r=h;break}}if(!i){this.toast("\u8BF7\u9009\u62E9\u5176\u4ED6\u89C2\u666F\u70B9");return}this.nav.cut=!0,this.nav.roomFloor=r,this.nav.mode="roomwalk",this.nav.go({x:i.x,z:i.z,y:i.floor+1.589},0);let a=te("interiorTitle").querySelector(".roomAction");a.innerHTML=Se("RotateCcw",16)+"\u590D\u4F4D",a.title="\u56DE\u5230\u89C2\u666F\u70B9",a.classList.add("active"),this.toast(t===this.nodeIndex?this.nav.controls.hint():"\u5DF2\u5207\u6362\u81F3\u53EF\u6B65\u884C\u7684\u89C2\u666F\u70B9"),this.nav.controls.beginWalk(e)}enterGround(e){this.saveView={s:{...this.nav.s},top:this.nav.top,selected:this.selected},this.hidePanels(),this.nav.resetInput(),this.nav.mode=e,this.nav.top=!1,this.renderHud()}walk(e,t){this.enterGround("walk"),te("interiorTitle").innerHTML=qa("back","ArrowLeft","\u8FD4\u56DE\u6821\u56ED")+'<div><h2>\u81EA\u7531\u6B65\u884C</h2><div class="hint">\u4ECE'+e.name+"\u9644\u8FD1\u51FA\u53D1</div></div>",this.walkStart=e,this.nav.go(_l(e),0),te("interiorControls").innerHTML=Tr("walkReset","",Se("RotateCcw",17)+"\u56DE\u8D77\u70B9")+Tr("back","",Se("Map",17)+"\u9000\u51FA\u6B65\u884C"),this.toast(this.nav.controls.hint()),this.nav.controls.beginWalk(t)}exitGround(){if(this.cancelPending(),this.roomRequest++,this.hidePanels(!1),this.floors=null,this.nav.roomFloor=null,this.nav.resetInput(),this.nav.mode="map",this.room?.model.dispose(),this.room=null,this.roomId=null,this.walkReturn){let e=this.saveView,t=this.walkReturn;this.walkReturn=null,this.walk(this.walkStart),this.saveView=e,this.nav.go(t.pose,0),this.nav.viewFov=t.fov,this.toast("\u5DF2\u56DE\u5230\u5BA4\u5916",1500);return}this.nav.top=this.saveView.top,this.nav.go(this.saveView.s,0),this.saveView.selected&&(this.selected=this.saveView.selected,te("selection").hidden=!1),te("toast").hidden=!0,this.renderHud()}startTrip(e){this.hidePanels(),this.nav.top=!1,this.activeTrip=gs[e],this.index=0,this.playing=!0,this.goStop(0)}goStop(e){clearTimeout(this.next);let t=this.activeTrip;this.index=(e+t.ids.length)%t.ids.length;let i=it(t.ids[this.index]),r=xl(i);r.d*=innerWidth<690?1.5:1.22;let a=Math.hypot(r.x-this.nav.s.x,r.z-this.nav.s.z),n=this.playing?2400:1100;this.nav.go({...r,ox:0,oy:0},n,Math.max(48,a*.39)),this.playing&&this.planStop(n+4900),this.tripHUD()}planStop(e){clearTimeout(this.next),this.next=setTimeout(()=>{if(this.activeTrip){if(this.index+1>=this.activeTrip.ids.length){this.pauseTrip(),this.toast("\u5DF2\u5230\u8FBE\u6700\u540E\u4E00\u7AD9");return}this.goStop(this.index+1)}},e)}pauseTrip(){clearTimeout(this.next),this.playing=!1,this.tripHUD()}tripHUD(){let{name:e,ids:t}=this.activeTrip;te("tour").innerHTML='<div class="copy"><div class="hint">'+e+" \xB7 "+(this.index+1)+" / "+t.length+"</div><strong>"+it(t[this.index]).name+"</strong></div>"+qa("prev","ChevronLeft","\u4E0A\u4E00\u7AD9")+'<button class="play" data-cmd="play" aria-label="'+(this.playing?"\u6682\u505C":"\u7EE7\u7EED")+'">'+Se(this.playing?"Pause":"Play",18)+"</button>"+qa("next","ChevronRight","\u4E0B\u4E00\u7AD9")+qa("exit","X","\u9000\u51FA\u6F2B\u6E38")+'<div class="track" style="width:calc((100% - 30px)*'+(this.index+1)/t.length+')"></div>',this.renderHud()}endTrip(e=!0){clearTimeout(this.next),this.activeTrip=null,te("tour").hidden=!0,this.renderHud(),e&&this.home()}togglePanel(e){this.cancelPending();let t=Xa(te("settings"))&&this.panel===e;te("drawer").hidden=te("results").hidden=!0,this.panel=t?"":e,te("time").classList.toggle("active",this.panel==="time"),te("layers").classList.toggle("active",this.panel==="layers");let i=te("settings");if(i.hidden=t,t){this.renderHud();return}if(e==="time"){if(i.innerHTML=ls("\u65E5\u7167\u4E0E\u5B63\u8282")+'<div id="sunMount"></div><div class="skyModes modes" role="group" aria-label="\u5929\u7A7A\u6A21\u62DF"></div>',Ml(this,te("sunMount")),!this.guide.active){let a=document.createElement("button");a.id="startStudy",a.innerHTML=Se("Play",14)+"\u65E5\u7167\u5EF6\u65F6",a.title="\u4ECE\u65E5\u51FA\u524D\u5230\u65E5\u843D\u540E \xB7 36 \u79D2",a.onclick=()=>this.study.start(),i.querySelector("header h2").after(a)}let r=i.querySelector(".skyModes");r.innerHTML=["\u6674\u5929","\u8584\u4E91","\u9634\u5929"].map((a,n)=>{let s=[0,.48,1][n],o=this.cover===s;return'<button data-sky="'+s+'" class="'+(o?"active":"")+'" aria-pressed="'+o+'">'+a+"</button>"}).join("")}else{let r=(a,n,s)=>'<div class="row">'+n+'<button class="switch" role="switch" aria-label="'+n+'" aria-checked="'+s+'" data-cmd="'+a+'"></button></div>';i.innerHTML=ls("\u663E\u793A\u8BBE\u7F6E")+'<button class="row" data-cmd="lookSettings" aria-controls="lookPanel" aria-haspopup="dialog">\u6F2B\u6E38\u8BBE\u7F6E'+Se("ChevronRight",17)+"</button>"+r("labels","\u5730\u70B9\u6807\u6CE8",this.markers.enabled)+r("reflect","\u6C34\u9762\u5012\u5F71",this.effects.reflect)+r("motion","\u6C34\u9762\u5FAE\u6CE2",this.effects.motion)+'<div class="row"><b>\u753B\u9762\u7CBE\u5EA6</b></div><div class="modes">'+["\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05"].map((a,n)=>'<button data-level="'+n+'" class="'+(this.effects.level===n?"active":"")+'">'+a+"</button>").join("")+"</div>"}this.renderHud()}setTime(e,t=this.date){if(!Number.isFinite(e))return;let i=is(t)&&t!==this.date;i&&(this.date=t),this.hour=Math.max(0,Math.min(1439,Math.round(e*60)))/60,i&&te("sunMount")?Ml(this,te("sunMount")):ss(this),this.world.setHour(this.hour,this.date,this.cover),this.invalidate()}async fullscreen(){try{return document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():(this.declutter=!this.declutter,this.toggleClean()),!0}catch{return te("lookPanel").open||this.toast("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u5207\u6362\u5168\u5C4F"),!1}}toggleClean(){for(let e of["brand","tools","time","rightRail","categories","bottomActions","credit","scale"])e!=="tools"&&(te(e).style.visibility=this.declutter?"hidden":"");te("tools").style.opacity=this.declutter?.55:1,te("full").innerHTML=Se(this.declutter?"Minimize":"Maximize")}command(e,t,i){let r=this.selected;switch(e){case"roam":this.cancelPending(),this.roam(i);break;case"guide":this.guide.open(r);break;case"back":this.exitGround();break;case"walk":this.walk(r,i);break;case"walkReset":this.cancelPending(),this.nav.resetInput(),this.nav.go(_l(this.walkStart),0);break;case"free":this.walk(it(91),i);break;case"enter":{let a=r.rooms.filter(n=>this.available.has(n));a.length>1?this.openDrawer("room",r):this.enterRoom(a[0]);break}case"prev":this.goStop(this.index-1);break;case"next":this.goStop(this.index+1);break;case"exit":this.endTrip();break;case"play":this.playing?this.pauseTrip():(this.playing=!0,this.goStop(this.index+1));break;case"lookSettings":this.nav.controls.openSettings();break;case"labels":case"reflect":case"motion":{let a=t.getAttribute("aria-checked")!=="true";t.setAttribute("aria-checked",a),e==="labels"?this.markers.enabled=a:this.effects[e]=a,this.invalidate();break}}}bind(){Bl(),te("categories").innerHTML=Hl.map(([t,i,r])=>'<button class="'+(t==="all"?"active":"")+'" data-category="'+t+'">'+Se(r,19)+i+"</button>").join("");let e={homeLogo:()=>this.home(),reset:()=>this.home(),north:()=>this.nav.go({az:0},540),zoomIn:()=>this.nav.zoom(.685),zoomOut:()=>this.nav.zoom(1.46),viewMode:()=>this.togglePlan(),perspective:()=>this.nav.go({tilt:this.nav.s.tilt<24?42:this.nav.s.tilt<62?76:16},480),clear:()=>{te("query").value="",te("query").focus(),this.search()},inside:()=>this.openDrawer("room"),start:()=>this.openDrawer("tour"),layers:()=>this.togglePanel("layers"),time:()=>this.togglePanel("time"),full:()=>this.fullscreen(),info:()=>{this.cancelPending(),this.activeTrip&&this.pauseTrip(),this.guide.playing&&this.guide.play(!1),this.hidePanels(!1),te("about").innerHTML=Vl();for(let t of te("about").querySelectorAll("a:not([download])"))t.target="_blank",t.rel="noopener noreferrer";for(let t of te("about").querySelectorAll("a[download]"))t.href=sr(t.getAttribute("href"));te("about").showModal()}};for(let[t,i]of Object.entries(e))te(t).onclick=i;document.addEventListener("click",t=>{if(t.target===te("about")||t.target===te("lookPanel")){let a=t.target.getBoundingClientRect();(t.clientX<a.left||t.clientY<a.top||t.clientX>a.right||t.clientY>a.bottom)&&t.target.close()}let i=t.target.closest("button");if(!i)return;let r=i.dataset;if("close"in r)i.closest("dialog")?i.closest("dialog").close():i.closest("#settings")?this.togglePanel(this.panel):this.hidePanels();else if(r.place)this.select(it(r.place));else if(r.category)this.category(r.category,i);else if(r.room)this.enterRoom(r.room);else if(r.filter!=null)Cu(te("drawer"),r.filter),this.renderHud();else if(r.node!=null)this.cancelPending(),this.node(+r.node);else if(r.summer!=null)this.summer.start();else if(r.trip!=null)this.startTrip(+r.trip);else if(r.cmd)this.command(r.cmd,i,t);else if(r.sun)this.setTime(+r.sun);else if(r.sky!=null){this.cover=+r.sky;for(let a of document.querySelectorAll("[data-sky]"))a.classList.toggle("active",a===i),a.setAttribute("aria-pressed",String(a===i));this.setTime(this.hour)}else r.level&&(this.effects.level=+r.level,this.world.setQuality?.(this.effects.level),document.querySelectorAll("[data-level]").forEach(a=>a.classList.toggle("active",a===i)),this.invalidate())}),te("searchBar").onsubmit=t=>{t.preventDefault(),te("results").querySelector("button")?.click()},te("query").addEventListener("input",()=>this.search()),te("query").addEventListener("focus",()=>{this.cancelPending(),te("settings").hidden=te("selection").hidden=te("drawer").hidden=!0,this.selected&&this.nav.go({ox:0,oy:0},280),this.selected=null,this.search()}),te("query").addEventListener("keydown",t=>{t.isComposing||t.key==="ArrowDown"&&(te("results").querySelector("button")?.focus(),t.preventDefault())}),te("results").onkeydown=t=>{if(t.key==="ArrowDown"||t.key==="ArrowUp"){let i=[...te("results").querySelectorAll("button")],r=i.indexOf(t.target);t.key==="ArrowDown"?i[r+1]?.focus():r>0?i[r-1]?.focus():te("query").focus(),t.preventDefault()}},document.addEventListener("fullscreenchange",()=>{te("full").innerHTML=Se(document.fullscreenElement?"Minimize":"Maximize"),te("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}),addEventListener("keydown",t=>{if(!(t.isComposing||t.defaultPrevented||document.querySelector("dialog[open]")||!this.nav.enabled||this.summer.active)){if(this.guide.active){t.key==="Escape"?Xa(te("settings"))?this.togglePanel(this.panel):this.guide.walking?this.guide.overview():this.guide.close(!0):t.code==="Space"&&this.guide.walking&&t.target.tagName!=="BUTTON"&&(this.guide.play(!this.guide.playing),t.preventDefault());return}if(t.key==="Escape"){if(t.repeat)return;if(this.loadingRoom){this.cancelPending();return}this.nav.mode!=="map"&&Xa(te("settings"))?this.hidePanels(!1):this.nav.mode!=="map"?this.exitGround():this.activeTrip?this.endTrip():(this.roomRequest++,this.hidePanels(),this.clearCategory(),this.renderHud())}else t.key==="/"&&document.activeElement!==te("query")&&this.nav.mode==="map"&&!this.activeTrip?(t.preventDefault(),te("query").focus()):t.code==="Space"&&this.activeTrip&&t.target.tagName!=="BUTTON"&&(this.command("play"),t.preventDefault())}}),this.nav.controls=Nu(this)}};var zu=`
attribute vec4 pigment;
attribute vec4 nrm;
attribute vec2 chart;
attribute vec3 baked;
varying vec3 wp, norm, tint, irrad;
varying vec2 uv2d,localUV;
flat varying int kind;
flat varying int paneIndex;
void main(){
  wp=position;
  norm=nrm.xyz;
  tint=pigment.rgb;
  kind=int(pigment.a*255.+0.5);
  uv2d=chart;
  float code=floor(nrm.w*127.+.5);
  paneIndex=int(floor(code*.25));
  localUV=vec2(mod(code,2.),mod(floor(code*.5),2.));
  irrad=baked;
  gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
}`,Ou=`
varying vec3 wp, norm, tint, irrad;
varying vec2 uv2d,localUV;
flat varying int kind;
flat varying int paneIndex;
uniform sampler2D radiance;
float hash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
vec2 projectUV(vec3 p,vec3 n){
  return abs(n.y)>.68?p.xz:abs(n.x)>abs(n.z)?p.zy:p.xy;
}
float grout(vec2 st,float w){
  vec2 scale=max(fwidth(st),vec2(.0001));
  vec2 f=abs(fract(st+.5)-.5);
  vec2 q=1.-smoothstep(vec2(w)-scale*.55,vec2(w)+scale*.55,f);
  return max(q.x*clamp(.3/scale.x,0.,1.),q.y*clamp(.3/scale.y,0.,1.));
}
vec3 finish(vec3 x){
  // A photographic shoulder with a soft white point.
  vec3 excess=max(vec3(0.),x-.725);
  return pow(max(vec3(0.),min(x,vec3(.725))+.275*(1.-exp(-excess*3.636))),vec3(.454545));
}
`;function Fu(e,t=1.75){return new pt({vertexShader:zu,uniforms:{windowDepth:{value:null},wallDepth:{value:null},beamMatrix:{value:new ot},beamTexel:{value:new nt},beamColor:{value:new I},beamDir:{value:new I},transferP:{value:null},transferN:{value:null},cellOrigin:{value:new ht(0,0,0,0)},cellSize:{value:new I(1,1,1)},windowGain:{value:new I(1,1,1)},skyBlend:{value:new I(1,0,0)},radiance:{value:e},outsideCampus:{value:null},facades:{value:new ht(-1,-1,-1,-1)},exposure:{value:t},floorMatrix:{value:new ot},floorFactor:{value:0},floorTexture:{value:null}},side:Rt,fragmentShader:Ou+`
    uniform float exposure,floorFactor;
    uniform mat4 floorMatrix;
    uniform sampler2D floorTexture;
    uniform sampler2D outsideCampus;
    uniform vec4 facades;
    uniform sampler2D windowDepth,wallDepth;
    uniform vec3 beamColor,beamDir;
    uniform mat4 beamMatrix;
    uniform vec2 beamTexel;
    float sunVisibility(vec3 p,vec3 n){
      if(beamColor.r<.001)return 0.;
      float incidence=dot(n,beamDir);
      if(incidence<=.008)return 0.;
      float slant=1.-incidence;
      vec3 offset=n*((.49+.87*slant)*beamTexel.y);
      vec3 uv=(beamMatrix*vec4(p+offset,1.)).xyz*.5+.5;
      if(min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))<.002)return 0.;
      float depth=uv.z-(.354+1.32*slant)*beamTexel.y/256.;
      float sum=0.;
      for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
         vec2 at=uv.xy+vec2(i,j)*beamTexel.x*.807;
         float aperture=texture2D(windowDepth,at).r;
         float objectZ=texture2D(wallDepth,at).r;
         float w=(i==0?2.:1.)*(j==0?2.:1.);
         sum+=(aperture<depth&&depth<objectZ)?w:0.;
      }
      return incidence*sum/16.;
    }
    uniform highp sampler3D transferP,transferN;
    uniform vec4 cellOrigin;
    uniform vec3 cellSize,windowGain,skyBlend;
    float skyFraction(vec3 pos,vec3 n){
      if(cellOrigin.w<.001||dot(abs(windowGain-vec3(1.)),vec3(1.))<.0001)return 0.;
      vec3 localVolume=((pos-cellOrigin.xyz)/cellOrigin.w+.5+n*.37)/cellSize;
      vec3 lit=texture(transferP,localVolume).rgb;
      vec3 shade=texture(transferN,localVolume).rgb;
      return dot(n*n,mix(shade,lit,step(vec3(0.),n)));
    }
    vec3 openSky(vec3 c){
      vec3 night=vec3(.121,.163,.253);
      vec3 twilight=c*vec3(1.,.731,.537);
      return c*skyBlend.x+twilight*skyBlend.y+night*skyBlend.z;
    }

    // Outside, the same radiance needs a higher exposure on an indoor camera.
    // Project the ray against a plane beyond the opening so the trees shift a
    // little as one walks past a window, even looking straight out.
    vec3 beyondWindow(vec3 base,vec3 n,vec3 eye){
      if(tint.b<tint.r+.035||tint.g<.77)return base;
      base=openSky(base);
      if(abs(n.y)>.77){
        if(eye.y>-.12)return base;
        vec2 horizon=-eye.xz/max(.125,-eye.y)+wp.xz*.005;
        float cloud=.64*noise(horizon*3.1)+.36*noise(horizon*10.);
        return mix(base,openSky(mix(vec3(.729,.887,.993),vec3(.99,.998,1.),smoothstep(.335,.675,cloud))),.64);
      }
      float slot=abs(n.x)>abs(n.z)?(n.x<0.?facades.x:facades.y):(n.z<0.?facades.z:facades.w);
      if(slot<-.5)return base;
      vec2 T=vec2(n.z,-n.x);
      float front=max(.10,dot(n,eye));
      float h=dot(-eye.xz,T)/front+.022*dot(wp.xz,T);
      float v=-eye.y/front+.025*(wp.y-1.65);
      vec2 uv=vec2(h*.25,-v*.5)+.5;
      float edge=max(abs(uv.x-.5),abs(uv.y-.5));
      if(edge>.497)return base;
      vec2 atlas=(vec2(slot,0.)+clamp(uv,.006,.994))/vec2(4.,3.);
      vec3 sunny=texture2D(outsideCampus,atlas).rgb;
      vec3 evening=texture2D(outsideCampus,atlas+vec2(0.,1./3.)).rgb;
      vec3 night=texture2D(outsideCampus,atlas+vec2(0.,2./3.)).rgb;
      vec3 energy=(sunny*sunny*2.28+vec3(.231,.263,.299))*skyBlend.x+
          (evening*evening*1.63+vec3(.133,.103,.082))*skyBlend.y+
          (night*night*.933+vec3(.009,.013,.022))*skyBlend.z;
      float mirror=pow(1.-front,3.)*.132*skyBlend.z;
      vec3 over=finish(energy+vec3(1.,.81,.67)*mirror);
      return mix(base,over,.92*(1.-smoothstep(.366,.493,edge))*(.72+.28*front));
    }
    void main(){
      if(floorFactor<0.&&wp.y<.074)discard;
      vec3 n=normalize(norm)*(gl_FrontFacing?1.:-1.);
      vec3 eye=normalize(cameraPosition-wp);
      vec3 a=pow(tint,vec3(2.2));
      vec2 st=projectUV(wp,n);
      vec3 b=uv2d.x>0.?texture2D(radiance,uv2d).rgb:irrad;
      vec3 energy=b*b*4.;
      energy*=mix(vec3(1.),windowGain,skyFraction(wp,n));
      float grain=hash(gl_FragCoord.xy);
      float fres=pow(1.-max(dot(n,eye),0.),4.);
      vec3 r=reflect(-eye,n);
      float wd=0.;
      if(kind==11){
        float stripe=noise(st*vec2(3.,112.)+noise(st*2.)*2.);
        a*=.94+.12*stripe;
      }
      if(kind==7||kind==0){
        float w=kind==7?.8:1.12;
        a*=.99+.03*noise(st*16.)-.16*grout(st/w,.0018);
      }
      vec3 color=a*(energy*exposure+beamColor*sunVisibility(wp,n));
      if(kind==10||kind==16)color=a*(kind==10?3.8:1.8);
      if(kind==5||kind==6){
        float shine=smoothstep(.05,.23,r.y);
        float band=1.-smoothstep(.1,.25,abs(fract(r.x*3.+r.z*1.3)-.5));
        color+=vec3(.06,.084,.115)*(.22+shine*band)*(kind==6?.32:1.);
        color+=.06*fres;
      }
      if(kind==3)color+=vec3(.048)*(.3+fres);
      if(kind==7||kind==11||kind==12)color+=.036*fres;
      vec3 finalColor=finish(color);
      if(kind==16)finalColor=beyondWindow(finalColor,n,eye);
      if(floorFactor>.0&&abs(wp.y)<.044&&n.y>.968&&(kind==7||kind==0||kind==11||kind==12)){
        // Project the reflected room onto the floor plane. Mip filtering makes
        // the reflection broader away from its contact point with the ground.
        vec4 clip=floorMatrix*vec4(wp.x,0.,wp.z,1.);
        vec2 screen=clip.xy/clip.w*.5+.5;
        float fleck=noise(wp.xz*19.)-.5;
        screen+=vec2(fleck,noise(wp.xz*29.)-.5)*.0023;
        float surface=kind==11?.89:kind==12?.81:1.;
        float blur=1.+(1.-floorFactor)*2.18+min(1.43,clip.w*.043);
        vec3 refl=textureLod(floorTexture,clamp(screen,.002,.998),blur).rgb;
        float amount=(.064+.456*fres)*floorFactor*surface*(1.+.11*fleck);
        finalColor=sqrt(mix(finalColor*finalColor,refl*refl,amount));
      }
      gl_FragColor=vec4(finalColor+(grain-.5)*.009,1.);
    }`})}var Z_=Ou+br+`
uniform vec4 hands;

// Samples a metre-scale height field along the reflected ray. The separate tree
// band lets reflections show the seasonal crowns and the open area below them.
uniform sampler2D streetscape;
vec3 nearbyReflection(vec3 origin,vec3 ray,vec3 sky,float range){
  if(range>=205.||ray.y>.81||abs(origin.x)>720.||abs(origin.z)>560.)return sky;
  float cover=0.;
  vec3 nearby=vec3(0.);
  float distanceMetres=3.12;
  vec3 ambient=skylight+.23*sunColor;
  for(int i=0;i<10;++i){
    vec3 at=origin+distanceMetres*ray;
    vec3 field=texture2D(streetscape,at.xz/vec2(1600.,1200.)+.5).rgb;
    float roof=field.r*63.75;
    float crowns=field.g*31.875;
    float edge=.27+distanceMetres*.019;
    float masonry=smoothstep(.0,3.2,roof)*smoothstep(-edge,edge,roof-at.y);
    float leaves=smoothstep(-edge,edge,crowns-at.y)*smoothstep(-.3,.77,at.y-.278*crowns)*smoothstep(1.8,3.6,crowns)*(1.-climate.z*.66);
    float ground=1.-smoothstep(-.56,.88,at.y);
    float mask=max(ground,max(leaves,masonry));
    if(mask>.012){
      vec3 wall=mix(vec3(.40,.396,.38),vec3(.37,.18,.116),smoothstep(.50,.90,field.b));
      float slots=abs(fract(at.y*.294)-.55);
      float bays=abs(fract(dot(at.xz,vec2(.31,.294)))-.5);
      wall*=.84-(1.-smoothstep(.22,.284,max(bays,slots)))*.481;
      vec3 lawn=mix(vec3(.091,.166,.047),vec3(.282,.281,.277),smoothstep(.067,.26,field.b));
      vec3 green=mix(vec3(.050,.127,.038),vec3(.30,.153,.041),climate.y);
      vec3 c=mix(lawn,wall,masonry);
      c=mix(c,green*(.63+clamp(crowns*.075,0.,.75)),leaves);
      nearby+=ambient*c*(1.-cover)*mask;
      cover+=(1.-cover)*mask;
      if(cover>.965)break;
    }
    if(at.y>59.||at.y<-.85)break;
    distanceMetres*=1.435;
  }
  return mix(sky,sky*(1.-cover)+nearby,1.-smoothstep(103.,205.,range));
}

// A shallow virtual room with side returns, a ceiling and drawn curtains. Only
// applied to individual exterior panes. No claims about a real room's contents.
vec3 windowRoom(vec2 uv,vec3 eye,vec3 n,float seed,vec3 base,float detail,float lights){
  float variation=fract(.608+seed*7.93);
  float cloth=fract(.07+seed*13.77);
  float warmth=fract(.34+seed*12.05);
  vec3 lamp=mix(vec3(1.,.602,.266),vec3(.827,.879,.889),warmth*.88)*(.488+.429*variation);
  vec3 backdrop=base*(.32+.43*seed);
  vec3 farColor=mix(backdrop,lamp,lights);
  if(detail<.003)return farColor;
  vec2 ray=-vec2(dot(eye,vec3(n.z,0.,-n.x)),eye.y)/max(dot(n,eye),.16);
  vec2 pos=uv-.5;
  vec2 pass=(sign(ray)*vec2(1.03,.822)-pos)/(ray+vec2(.000013));
  if(abs(ray.x)<.0001)pass.x=99.;
  if(abs(ray.y)<.0001)pass.y=99.;
  float d=min(1.97,min(pass.x,pass.y));
  vec2 hit=pos+ray*d;
  float under=1.-smoothstep(-.53,-.04,hit.y);
  float ceiling=smoothstep(.755,.837,hit.y);
  float side=smoothstep(.957,1.04,abs(hit.x));
  float wall=1.-.415*side-.225*under-.184*ceiling;
  wall*=.91+.12*smoothstep(-.9,.45,hit.y);
  float strip=ceiling*(1.-smoothstep(.047,.085,abs(d-1.212)))*(1.-smoothstep(.55,.723,abs(hit.x)));
  float fabric=uv.x+ray.x*.061;
  float folds=cos(fabric*65.+seed*9.)*.063+cos(fabric*133.)*.029;
  float left=.028+.453*pow(cloth,2.);
  float right=.035+.408*pow(variation,2.);
  float edge=1.-smoothstep(-.009,.013,min(fabric-left,1.-right-fabric));
  float blind=seed<.18?smoothstep(.59,.61,uv.y+.6*variation+ray.y*.051):0.;
  vec3 wallColor=mix(backdrop,lamp,lights)*wall+strip*(.062+lights)*vec3(1.,.933,.77);
  vec3 curtain=mix(vec3(.625,.505,.398),vec3(.334,.421,.50),cloth)*(.761+folds);
  vec3 curtainColor=curtain*(.319*skylight+.87*lamp*lights);
  vec3 inside=mix(wallColor,curtainColor,clamp(max(edge,blind),0.,1.));
  float frameShadow=1.-.302*smoothstep(.393,.508,max(abs(pos.x),abs(pos.y)));
  return mix(farColor,inside*frameShadow,detail);
}

uniform mat4 mirrorTransform;
float dialHand(vec2 q,vec2 dir,float size,float width){
  vec2 offset=q-dir*clamp(dot(q,dir),-.086,size);
  return 1.-smoothstep(width*.63,width*1.29,length(offset));
}
uniform sampler2D mirrorMap;
uniform float mirroring,hasMirror;
float waterWaves(vec2 p){
   vec2 pt=mat2(.887,-.461,.461,.887)*p;
   vec2 t=vec2(.49,.19)*clock;
   return noise(pt*vec2(1.4,5.3)+t)+.53*noise(pt*vec2(2.4,9.3)-t*1.28)+.28*noise(p*3.5+t*.32);
}
vec3 waterColor(vec3 eye,float occ,float shade){
  vec2 p=wp.xz;
  float wave=waterWaves(p);
  float dx=waterWaves(p+vec2(.064,0)) -wave;
  float dz=waterWaves(p+vec2(0,.064)) -wave;
  vec3 n=normalize(vec3(dx*.15,1.,dz*.15));
  vec3 d=reflect(-eye,n);
  vec3 sky=air(d);
  float fres=pow(1.-max(.0,dot(n,eye)),3.);
  float benthos=noise(p*.038)*.73+noise(p*.115)*.27;
  vec3 surface=mix(vec3(.098,.305,.297),vec3(.218,.389,.329),benthos)*(.58+.42*shade)*(.77+occ*.23)*(.90+wave*.12);
  vec3 refl=sky*vec3(.84,.93,.967);
  if(hasMirror>.5){
    vec4 clip=mirrorTransform*vec4(wp,1.);
    vec2 uv=clip.xy/clip.w*.5+.5;
    float fade=smoothstep(0.,.035,min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y)));
    vec3 sc=texture2D(mirrorMap,clamp(uv+vec2(dx,dz)*.023,.001,.999)).rgb;
    refl=mix(refl,sc,fade);
  }
  vec3 result=mix(surface*(.31+.69*day),refl,.236+.712*fres);
  float highlight=max(dot(sun,d),0.);
  return result+day*shade*vec3(1.,.911,.70)*(.62*pow(highlight,477.)+.14*pow(highlight,32.));
}

// Keep the pattern fixed in metre coordinates. The two lawn samples lie at
// different heights; walking past them exposes the darker layer underneath.
uniform sampler2D surfaceMap;
vec3 turfDetail(vec2 p,vec3 eye,vec3 base,float distanceToEye){
  float amount=1.-smoothstep(16.,78.,distanceToEye);
  if(amount<.002)return base;
  vec2 parallax=eye.xz*(.038/max(.16,eye.y));
  vec3 low=texture2D(surfaceMap,p*.391).rgb;
  vec2 cap=p+parallax;
  vec2 turned=mat2(.735,-.678,.678,.735)*cap;
  vec3 top=texture2D(surfaceMap,turned*.524).rgb;
  float tip=smoothstep(.531,.785,top.r);
  float stalk=low.r-.5;
  float depth=.51*stalk+.074*(low.g-.5)+.116*(top.b-.5);
  vec3 surface=base*(.941+depth);
  vec3 greenTip=base*vec3(1.17,1.11,.982)*(.98+.495*(top.r-.5));
  surface=mix(surface,greenTip,tip*.772);
  return mix(base,surface,amount);
}
float weatherBevel(vec2 p,vec2 facing){
  vec2 size=max(fwidth(p),vec2(.0004));
  vec2 seam=fract(p+.5)-.5;
  vec2 bevel=(1.-smoothstep(vec2(.014)-size*.51,vec2(.033)+size*.51,abs(seam)));
  bevel*=clamp(.022/size,0.,1.)*sign(seam);
  return dot(bevel,facing);
}
void grainStone(vec2 p,float range,vec3 n,vec3 eye,inout vec3 c,inout float spec){
   float f=1.-smoothstep(12.,83.,range);
   if(f<.001)return;
   vec3 localStone=texture2D(surfaceMap,p*.542).rgb;
   vec3 coarse=texture2D(surfaceMap,p*.14).rgb;
   float patina=coarse.b-.5;
   float grains=localStone.g-.5;
   float rough=localStone.b-.5;
   float shine=max(dot(sun,reflect(-eye,n)),.0);
   if(kind==7){
     vec2 tile=p/vec2(.78,.53);
     float dirt=grout(tile,.043);
     float bevel=weatherBevel(tile,-sun.xz);
     c*=1.+f*(.197*grains+.097*rough+.089*patina-.054*dirt*(1.04-patina)+.093*bevel*day*weather.z);
     spec+=f*pow(shine,17.)*(.043+.067*grains)*(.64+patina);
   }else if(kind==9){
     c*=1.+f*(.429*grains+.131*rough+.132*patina);
     float spark=smoothstep(.198,.443,grains);
     c+=vec3(.072,.068,.052)*f*spark*(.55+.66*rough);
     spec+=f*pow(shine,9.)*(.021+.041*spark)*(.64+patina);
   }else if(kind==0||kind==1||kind==2){
     float scale=kind==0?.14:(kind==1?.055:.119);
     c*=1.+f*scale*(grains+.483*rough+.461*patina);
     if(kind==0)spec+=f*pow(shine,21.)*(.041+.053*grains)*(.62+patina);
   }
}

void main(){
  vec3 n=normalize(norm);
  if(!gl_FrontFacing)n=-n;
  if(mirroring>.5 && (kind==14||wp.y<.05))discard;
  vec3 eye=normalize(cameraPosition-wp);
  float range=length(wp-cameraPosition);
  vec2 st=projectUV(wp,n);
  float detail=1.-smoothstep(50.,260.,range);
  float a=uv2d.x>0.?texture2D(radiance,uv2d).r:irrad.r;
  vec2 soil=wp.xz/vec2(1600.,1200.)+.5;
  if(wp.y<.18&&n.y>.95&&all(greaterThan(soil,vec2(0.)))&&all(lessThan(soil,vec2(1.))))
     a=texture2D(groundAO,soil).r;
  float ao=mix(.24,1.,a*a*.40+a*.60);
  float shade=visibility(wp,n);
  if(kind==14){
     gl_FragColor=vec4(haze(waterColor(eye,ao,shade),wp),1.);return;
  }
  vec3 pigment=tint;
  float grain=hash(gl_FragCoord.xy);
  float spec=0.;
  vec3 r=reflect(-eye,n);
  float fres=pow(1.-clamp(dot(n,eye),0.,1.),3.);
  if(kind==22||kind==23||kind==24){
    // Use the metre coordinate, not screen noise. Grain stays on the rock in orbit.
    vec2 uv=vec2(wp.x+.374*wp.z,wp.y+.102*wp.z);
    float fleck=noise(uv*124.)-.5;
    float grit=noise(uv*49.)-.5;
    float coarse=noise(uv*9.37)-.5;
    float f=1.-smoothstep(11.,44.,range);
    if(kind==22){
      pigment*=.971+.157*coarse+.214*grit+f*(.395*fleck+(hash(floor(uv*454.))-.5)*.153);
      pigment+=vec3(.119,.117,.097)*f*smoothstep(.267,.471,fleck+.21*grit);
      pigment*=.76+.24*smoothstep(-.08,.549,wp.y+.094*coarse);
    }else if(kind==23){
      float vein=uv.x+.208*uv.y+.1*noise(uv*1.64)+.014*coarse;
      float bands=.69*noise(vec2(vein*5.,uv.y*.69))+.31*noise(vec2(vein*27.,uv.y*1.41));
      pigment=mix(vec3(.495,.486,.484),vec3(.784,.472,.277),smoothstep(.395,.697,bands));
      pigment*=.927+.169*grit+.114*coarse+f*(.199*fleck+.145*noise(uv*256.));
    }else{
      pigment*=.82+.22*clamp(wp.y,0.,1.45)+.131*coarse+.304*grit+f*.206*fleck;
    }
  }else if(kind==21){
    vec2 dial=localUV*2.-1.;
    float arm=max(dialHand(dial,hands.xy,.632,.073),dialHand(dial,hands.zw,.911,.048));
    pigment=mix(pigment,vec3(.112,.136,.192),arm);
  }else if(kind==18){
    if(abs(n.y)<.35){
      vec2 p=st/vec2(3.1,3.);
      vec2 q=fract(p);
      float pane=(1.-smoothstep(.21,.29,abs(q.x-.5)))*(1.-smoothstep(.24,.32,abs(q.y-.55)));
      pigment=mix(pigment,vec3(.297,.365,.43)+hash(floor(p))*.16,pane*.82);
      pigment*=.90+smoothstep(.0,.08,abs(q.y-.1))*.10;
      if(day<.75&&hash(floor(p))>.82)pigment+=vec3(1.9,1.34,.42)*pane*(1.-day);
    }
  }else if(kind==8){
    float f=noise(st*.043)*.32+noise(st*.22)*.24+noise(st*1.6)*.115+noise(st*.014)*.325;
    pigment=mix(vec3(.326,.465,.258),vec3(.562,.638,.349),smoothstep(.12,.87,f));
    pigment*=tint/vec3(.572,.688,.369);
    pigment*=mix(vec3(1.),vec3(1.077,1.03,.897),climate.x);
    pigment=mix(pigment,pigment*vec3(1.017,.641,.589)+vec3(.192,.174,.127),climate.w);
    pigment*=1.+(grain-.5)*.066;
    pigment=turfDetail(st,eye,pigment,range);
  }else if(kind==7){
    pigment*=.94+.108*noise(st*.13);
    if(detail>.0){
     vec2 p=st/vec2(.78,.53);
     pigment*=1.+detail*((hash(floor(p))-.5)*.079-.21*grout(p,.013));
    }
  }else if(kind==9){
    pigment*=.932+noise(st*.093)*.112+(grain-.5)*.027;
  }else if(kind==4){
    vec2 tile=st/vec2(1.6,2.9);
    pigment*=.89+.133*noise(st*.48)+.06*noise(st*.12)-.12*grout(tile,.023);
  }else if(kind==2||kind==0){
    if(kind==2){
      vec2 brick=st/vec2(.26,.091);
      brick.x+=.5*mod(floor(brick.y),2.);
      pigment*=.982+.044*noise(st*.385);
      if(detail>.0)pigment=mix(pigment*(1.+detail*(hash(floor(brick))-.5)*.14),vec3(.86,.795,.717),grout(brick,.047)*detail*.46);
    }else if(detail>.0){
      vec2 tile=st/vec2(1.2,.62);
      pigment*=1.+detail*(.033*(hash(floor(tile))-.5)-.13*grout(tile,.007));
    }
  }else if(kind==3){
    spec=pow(max(dot(r,sun),0.),26.)*.32;
  }else if(kind==11){
    pigment*=.96+.09*noise(st*vec2(3.,32.));
  }else if(kind==13){
    pigment*=.91+.1*noise(st*3.1)+.1*(grain-.5);
  }
  if(kind==7||kind==9||kind==0||kind==1||kind==2)grainStone(st,range,n,eye,pigment,spec);
  vec3 base=pow(max(vec3(0.),pigment),vec3(2.2));
  float direct=max(0.,dot(n,sun))*shade;
  vec3 hemi=mix(vec3(.665,.601,.493),vec3(1.),n.y*.43+.52);
  vec3 light=skylight*hemi*ao+sunColor*(direct*(.40+.60*ao)+.025*ao);
  vec3 color=base*light+spec*shade*sunColor;
  if(kind==5||kind==6||kind==19){
    bool single=paneIndex<31 && abs(n.y)<.085;
    float win=single?(float(paneIndex)+.5)/31.:hash(floor(st/vec2(2.43,3.39)+.3));
    float band=smoothstep(-.22,.4,r.y+.023*noise(st*.51));
    vec3 env=range<168.?air(r):atmosphere(r);
    vec3 ref=nearbyReflection(wp+n*1.33,r,env*env,range);
    float highlight=pow(max(dot(r,sun),0.),132.)*.56;
    float reflectance=(.126+.149*band+fres*.568)*(kind==6?.77:1.);
    float show=(kind==6||win<.438)?0.:1.-day;
    vec3 transmission=single ? windowRoom(localUV,eye,n,win,base*light,detail,show)
      :mix(base*light*(.42+.238*win),vec3(.735,.585,.373)*(.42+win*.25),show);
    color=transmission*(1.-.72*reflectance)+ref*reflectance*ao+highlight*shade*sunColor;
  }
  if(kind==19&&detail>0.){
    vec2 d=abs(localUV-.5);
    float edge=smoothstep(.449,.47,max(d.x,d.y));
    float sash=1.-smoothstep(.01,.02,min(d.x,abs(localUV.y-.692)));
    float mullion=clamp((edge+sash)*detail,0.,1.);
    color=mix(color,vec3(.43,.453,.447)*light,mullion);
  }
  if(kind==20){
    float vent=1.-smoothstep(.36,.412,length((localUV-vec2(.327,.5))*vec2(1.56,1.)));
    color*=1.-vent*(.61+.153*sin(localUV.y*109.));
  }
  if(kind==10)color=mix(tint.b>tint.r+.12?vec3(.12,.61,1.85):vec3(1.23,.79,.34),base*.85,day);
  // Warm reflected light near lit windows and paths after sunset.
  if(day<.99 && wp.y<10. && kind!=10 && abs(wp.x)<800. && abs(wp.z)<600.){
    vec3 spot=texture2D(nightMap,soil).rgb;
    vec3 lantern=vec3(1.37,.862,.371)*spot.r+vec3(.802,.601,.35)*spot.g+vec3(.223,.608,1.42)*spot.b;
    float bounce=.69*pow(1.-smoothstep(.24,6.8,wp.y),2.)*max(0.,.91-a);
    float rolloff=1.-smoothstep(2.5,10.,wp.y);
    color+=base*(lantern*rolloff*(.76+.24*ao)+vec3(.43,.25,.075)*bounce)*(1.-day);
  }
  // Upward wash on the stone sail at the main gate and the four dial panels
  // of building 25. The relief falls away with distance from each light axis.
  if(day<.99&&wp.y>3.&&wp.x>330.){
    if(wp.x>546.&&wp.x<565.&&abs(wp.z-41.)<9.){
      vec2 q=wp.xz-vec2(558.22,41.05);
      float radius=2.17+.186*wp.y;
      float spot=1.-smoothstep(.01,1.02,dot(q,q)/(radius*radius));
      float facing=max(.18,dot(n.xz,vec2(.963,-.269)));
      float down=smoothstep(3.,8.,wp.y)*(1.-.63*smoothstep(11.,31.,wp.y));
      color+=base*vec3(.675,.50,.335)*(spot*facing*down*(1.-day)*ao);
    }
    if(wp.z>408.&&wp.z<418.&&wp.x<343.&&abs(wp.y-25.032)<3.3){
      vec2 d=abs(wp.xz-vec2(338.444,412.666));
      float r=length(vec2(min(d.x,d.y),wp.y-25.032));
      float k=.105*(1.-smoothstep(1.21,3.13,r))+.625*(1.-smoothstep(1.32,1.57,r));
      color+=base*vec3(1.084,.935,.683)*(k*(1.-day));
    }
  }
  vec3 outColor=finish(color);
  gl_FragColor=vec4(haze(outColor,wp)+(grain-.5)*.006,1.);
}
`;function Bu(e,t){return new pt({uniforms:{...e,radiance:{value:t}},vertexShader:zu,fragmentShader:Z_,side:Rt})}function Hu(e){let t=new er(7900,7900,56,56);t.rotateX(-Math.PI*.5);let i=t.attributes.position.count;t.setAttribute("nrm",new xt(Array(i).fill([0,1,0,0]).flat(),4)),t.setAttribute("pigment",new xt(Array(i).fill([.572,.688,.369,8/255]).flat(),4)),t.setAttribute("chart",new xt(new Float32Array(2*i),2)),t.setAttribute("baked",new xt(new Float32Array(3*i).fill(1),3));let r=new Tt(t,e);return r.renderOrder=-100,r}function Vu(e){let t=`
    varying vec2 q;
    void main(){
      q=uv;
      gl_Position=vec4(position.xy,0.,1.);
    }`,i=new Tt(new er(2,2),null);i.frustumCulled=!1;let r=new Vn,a=new Bt(4,4,{generateMipmaps:!1,minFilter:bt,magFilter:bt,samples:e.getContext().getContextAttributes()?.antialias?2:0}),n={value:a.texture},s=new Bt(4,4,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:Ot,magFilter:bt}),o={value:new nt},l={value:0},h={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:t},c=new pt({...h,uniforms:{screenColor:n,texel:o},fragmentShader:`
      varying vec2 q;
      uniform sampler2D screenColor;
      uniform vec2 texel;
      vec3 lights(vec2 p){
        vec3 c=texture2D(screenColor,p).rgb;
        float peak=max(max(c.r,c.g),c.b);
        return c*smoothstep(.448,.762,peak);
      }
      void main(){
        vec2 d=texel*.5;
        vec3 bright=lights(q+d)+lights(q-d)+lights(q+d*vec2(1.,-1.))+lights(q+d*vec2(-1.,1.));
        gl_FragColor=vec4(bright*.25,1.);
      }`}),p=new pt({...h,uniforms:{screenColor:n,bloom:{value:s.texture},gain:l,texel:o},fragmentShader:`
      varying vec2 q;
      uniform sampler2D screenColor,bloom;
      uniform float gain;
      uniform vec2 texel;
      vec3 glow(float lod){
        vec2 t=texel*(.984*exp2(lod));
        return .25*(
          textureLod(bloom,q+vec2(-t.x,.2*t.y),lod).rgb+
          textureLod(bloom,q+vec2(t.x,-.2*t.y),lod).rgb+
          textureLod(bloom,q+vec2(-.2*t.x,-t.y),lod).rgb+
          textureLod(bloom,q+vec2(.2*t.x,t.y),lod).rgb);
      }
      void main(){
        vec3 image=texture2D(screenColor,q).rgb;
        vec3 spill=glow(.94)*.36+glow(2.23)*.37+glow(3.72)*.27;
        gl_FragColor=vec4(image+(1.-image)*gain*spill,1.);
      }`}),u=0,m=0;function g(v,d,f){let w=e.domElement.width,_=e.domElement.height;if(w<32||_<32)return e.render(v,d);(w!==u||_!==m)&&(a.setSize(w,_),s.setSize(Math.ceil(w*.5),Math.ceil(_*.5)),o.value.set(1/w,1/_),u=w,m=_),e.setRenderTarget(a),e.render(v,d),l.value=.352*(1-f)*(1-f),e.setRenderTarget(s),i.material=c,e.render(i,r),e.setRenderTarget(null),i.material=p,e.render(i,r)}return{draw:g}}var hs=`
uniform vec4 climate;
float bareTree(float kind,float seed,float h){
 return kind!=3.&&h>=3.&&climate.z>fract(seed*89.71)*.85+.075?1.:0.;
}
vec3 treeTone(float kind,float seed,float h){
  float q=fract(seed*7.686);
  vec3 p=mix(vec3(.169,.306,.165),vec3(.493,.608,.246),q);
  if(kind==3.)p=mix(vec3(.102,.252,.182),vec3(.348,.508,.304),seed);
  if(kind==4.)p=mix(vec3(.316,.512,.178),vec3(.532,.662,.268),seed);
  if(kind==6.)p=mix(vec3(.265,.427,.166),vec3(.521,.617,.162),seed);
  if(h<3.)p=mix(vec3(.233,.429,.116),vec3(.692,.762,.328),seed);
  if(kind!=3.&&h>=3.){
    float v=fract(seed*34.172);
    vec3 fresh=mix(vec3(.406,.637,.174),vec3(.735,.821,.352),v);
    if((kind==1.||kind==7.)&&v<.18)fresh=vec3(.963,.731,.784);
    vec3 autumn=mix(vec3(.828,.277,.067),vec3(.985,.802,.153),v);
    if(kind==4.)autumn=mix(vec3(.656,.559,.133),vec3(.916,.787,.176),v);
    p=mix(p,fresh,climate.x*.748);
    p=mix(p,autumn,climate.y*(.47+.53*fract(seed*51.6)));
    if(bareTree(kind,seed,h)>.5)p=mix(vec3(.397,.349,.281),vec3(.594,.525,.423),v);
  }else if(kind!=3.)p=mix(p,vec3(.413,.416,.196),climate.w*.73);
  return p;
}
`,$_=hs+`
uniform float clock;
attribute vec4 spray;
attribute vec2 variation;
attribute vec4 stem;
uniform float kind;
varying vec3 wp,wn,tint;
varying vec2 uvSpray;
varying float flip,isLeaf,whitewash;
void main(){
 float h=stem.z,seed=stem.w;
 float cs=seed*2.-1.;
 float ss=(fract(seed*47.89)>.5?-1.:1.)*sqrt(max(0.,1.-cs*cs));
 mat3 spin=mat3(cs,0.,ss,0.,1.,0.,-ss,0.,cs);
 wp=vec3(stem.x,0.,stem.y)+spin*position*h;
 wn=spin*normal;
 tint=treeTone(kind,seed,h);
 isLeaf=step(0.,spray.w);
 whitewash=h>4.5?min(1.18,h*.095):0.;
 flip=variation.x>.5?1.:-1.;
 uvSpray=vec2(0.);
 if(isLeaf>.5){
   bool dormant=bareTree(kind,seed,h)>.5;
   if(dormant&&variation.x<.965){
     // Each bare branch ends in a fine woody fork.
     vec3 twig=normalize(wn+vec3(.05,.675,0.));
     wp+=twig*((uv.y-.39)*.102*h)+vec3((uv.x-.5)*.003*h,0.,0.)*mat3(viewMatrix);
     isLeaf=0.;
     gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
     return;
   }
   vec2 corner=uv-.5;
   mat3 cam=mat3(viewMatrix);
   wp+=vec3(corner*spray.xy*h,0.)*cam;
   // Short, low-amplitude, out-of-phase motion at the tips. Root stays fixed.
   float drift=sin(clock*1.45+seed*81.+position.y*3.)*.007+sin(clock*2.63+variation.x*54.)*.002;
   wp.x+=h*drift*position.y;
   uvSpray=(vec2(mod(spray.w,4.),floor(spray.w/4.))+.5+corner*vec2(flip,-1.)*.998)*.25;
   tint*=(.906+.185*variation.x)*variation.y;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`,Q_=br+`
uniform sampler2D sprays;
varying vec3 wp,wn,tint;
varying vec2 uvSpray;
varying float flip,isLeaf,whitewash;
float bark(vec2 q){
 vec3 a=fract(q.xyx*vec3(.1031,.129,.0973));
 a+=dot(a,a.yxz+32.9);
 return fract((a.x+a.y)*a.z);
}
void main(){
 vec3 n=normalize(wn);
 vec3 c;
 if(isLeaf>.5){
   vec4 t=texture2D(sprays,uvSpray);
   if(t.a<.31)discard;
   vec2 xy=(t.rg*2.-1.)*vec2(flip,1.);
   vec3 leaf=normalize(vec3(xy,sqrt(max(.016,1.-dot(xy,xy))))*mat3(viewMatrix));
   float direct=max(0.,dot(leaf,sun));
   float nd=max(0.,dot(n,sun));
   float shade=visibility(wp+sun*1.14,n);
   float of=.586+.414*shade;
   float val=.343+.942*t.b;
   float warm=pow(max(0.,dot(normalize(wp-cameraPosition),sun)),2.)*day;
   c=tint*(.159+skylight*.757+sunColor*(.058+.32*nd+.42*direct)*of)*val;
   c+=warm*vec3(.132,.088,.012)*val+.029*day*pow(direct,6.);
 }else{
   float shaded=visibility(wp+sun*.317,n);
   float d=max(0.,dot(n,sun));
   float grain=.858+.127*bark(floor(wp.xz*103.+wp.y*7.))+.093*bark(floor(wp.xz*27.+wp.y));
   vec3 barkColor=wp.y<whitewash?vec3(.802,.796,.743):vec3(.403,.34,.274);
   c=barkColor*(.14+skylight*.745+sunColor*(.089+d*.478)*(.25+.75*shaded))*(.52+.48*smoothstep(.02,.347,wp.y))*grain;
 }
 if(day<.99&&wp.y<10.){
   vec3 spill=texture2D(nightMap,wp.xz/vec2(1600.,1200.)+.5).rgb;
   c+=tint*vec3(1.,.701,.345)*(spill.r+.69*spill.g)*(1.-day)*(1.-smoothstep(2.,10.,wp.y));
 }
 gl_FragColor=vec4(haze(c,wp),1.);
}`;function e2(e,t,i){let r=[],a=[],n=[],s=[],o=[],l=[];function h(A,E,D,M,y=0,P=0,O=-1,B=0,F=0){r.push(A.x,A.y,A.z),a.push(E.x,E.y,E.z),n.push(D,M),s.push(y,P,0,O),o.push(B,F)}let c=0,p=new I(0,1,0),u=new I(1,0,0),m=new I,g=new I,v=new I,d=new I,f=new I,w=new I,_=new I;for(let A=0;A<t;A++,c+=8){m.fromArray(e,c),g.fromArray(e,c+4),v.subVectors(g,m).normalize(),d.crossVectors(Math.abs(v.y)>.99?u:p,v).normalize(),f.crossVectors(v,d);let E=A<2?11:A<8?7:4,D=r.length/3;for(let M=0;M<E;M++){let y=M*2*Math.PI/E;w.copy(d).multiplyScalar(Math.cos(y)).addScaledVector(f,Math.sin(y)),_.copy(m).addScaledVector(w,e[c+3]),h(_,w,0,0),_.copy(g).addScaledVector(w,e[c+7]),h(_,w,0,1);let P=D+2*M,O=D+2*((M+1)%E);l.push(P,O,O+1,P,O+1,P+1)}}for(let A=0;A<i;A++,c+=12){_.fromArray(e,c),w.fromArray(e,c+4);let E=r.length/3;for(let[D,M]of[[0,0],[1,0],[1,1],[0,1]])h(_,w,D,M,e[c+3],e[c+7],e[c+8],e[c+9],e[c+10]);l.push(E,E+1,E+2,E,E+2,E+3)}let b=new qn;b.setIndex(l),b.setAttribute("position",new xt(r,3)),b.setAttribute("normal",new xt(a,3)),b.setAttribute("uv",new xt(n,2)),b.setAttribute("spray",new xt(s,4)),b.setAttribute("variation",new xt(o,2));let R=new Mc(new Float32Array(4*512),4);return R.setUsage(rc),b.setAttribute("stem",R),b.instanceCount=0,b}async function Gu(e,t){let[i,r]=await Promise.all([gt("./models/branches.bin"),Hi("./models/sprays.webp",{mips:!0})]),a=new zi,n=[],s=0;for(let h=0;h<8;h++){let[c,p]=new Uint32Array(i,s,2),u=c*8+p*12;s+=8;let m=e2(new Float32Array(i,s,u),c,p),g=new pt({vertexShader:$_,fragmentShader:Q_,uniforms:{...e,sprays:{value:r},kind:{value:h}},side:Rt}),v=new Tt(m,g);v.frustumCulled=!1,v.renderOrder=52,a.add(v),n.push(m),s+=u*4}if(s!==i.byteLength)throw Error("Invalid branch geometry");let o=new I(1e6,0,0);function l(h){if(!o.equals(h)){o.copy(h);for(let c of n)c.instanceCount=0;for(let c=0;c<t.length;c+=5){let p=t[c],u=t[c+1],m=t[c+2],g=t[c+3],v=t[c+4],d=Math.min(52,3.88*m+7);if((p-h.x)**2+(u-h.z)**2+(.5*m-h.y)**2>=d**2)continue;let f=n[g],w=f.attributes.stem;f.instanceCount<w.count&&w.setXYZW(f.instanceCount++,p,u,m,v)}for(let c of n)c.attributes.stem.needsUpdate=!0}}return Object.assign(a,{update:l})}function Wu(e,t){let i=`
    vec3 fogColor(vec3 pos,vec3 shade){
      float haze=clamp((distance(cameraPosition,pos)-165.)*.000134,0.,.75);
      return mix(shade,horizon,haze);
    }`,r=new pt({uniforms:e,side:Rt,vertexShader:`
   attribute vec4 nrm,pigment;
   uniform vec3 sun,skylight,sunColor,horizon;
   varying vec3 col;
   ${i}
   void main(){
    float incidence=max(dot(nrm.xyz,sun),0.);
    vec3 factor=.23+skylight*.83+incidence*sunColor*.45;
    vec3 c=pigment.rgb*factor;
    if(abs(pigment.a*255.-18.)<.3)c*=.82;
    col=fogColor(position,c);
    gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
   }`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"}),a=new pt({uniforms:{...e,atlas:{value:t}},vertexShader:`
   ${hs}
   attribute vec4 arbor;
   attribute float seed;
   uniform vec3 horizon;
   uniform float day;
   varying vec2 uv1s;
   varying vec3 tone;
   ${i}
   void main(){
     vec3 p=vec3(arbor.x,arbor.z*.52,arbor.y);
     vec4 view=viewMatrix*vec4(p,1.);
     view.xy+=position.xy*arbor.z*1.32;
     uv1s=vec2((arbor.w+.5+position.x)*.125,(2.5-position.y)/6.);
     tone=fogColor(p,treeTone(arbor.w,seed,arbor.z)*(.4+.6*day));
     gl_Position=projectionMatrix*view;
   }`,fragmentShader:`
   varying vec2 uv1s;
   varying vec3 tone;
   uniform sampler2D atlas;
   void main(){
     vec4 leaf=texture2D(atlas,uv1s);
     if(leaf.a<.4)discard;
     gl_FragColor=vec4(tone*(.6+leaf.b*.8),1.);
   }`});return{body:r,grove:a}}function Xu(e){if(e.userData.brief)return;let t=e.attributes.position.array,i=e.index.array,r=e.attributes.pigment.array,a=[];for(let n=0;n<i.length;n+=3){let s=i[n]*3,o=i[n+1]*3,l=i[n+2]*3,h=t[o]-t[s],c=t[o+1]-t[s+1],p=t[o+2]-t[s+2],u=t[l]-t[s],m=t[l+1]-t[s+1],g=t[l+2]-t[s+2],v=c*g-p*m,d=p*u-h*g,f=h*m-c*u;v*v+d*d+f*f<3.4||d<0&&v===0&&f===0&&r[i[n]*4+3]!==12||a.push(i[n],i[n+1],i[n+2])}e.userData.brief=new Et(Uint32Array.from(a),1),e.userData.original=e.index}function qu(e){let t=new Float32Array(e),i=new ei,r=new $o(t,4);i.setAttribute("position",new na(r,3,0,!1)),i.setAttribute("strength",new na(r,1,3,!1));let a={value:0},n={value:720},s=new pt({transparent:!0,depthTest:!0,depthWrite:!1,blending:kn,toneMapped:!1,uniforms:{gain:a,height:n},vertexShader:`
    attribute float strength;
    uniform float height,gain;
    varying vec3 glow;
    void main(){
      vec4 eye=viewMatrix*vec4(position,1.);
      float d=max(.21,-eye.z);
      float visible=smoothstep(1.54,3.5,d)*(1.-smoothstep(168.,514.,d));
      float power=abs(strength);
      float radius=clamp(height*(.0069+.34*projectionMatrix[1][1]*power/d),2.1,62.);
      float k=visible*gain*power*(.22+.78/(1.+.0134*d));
      glow=(strength<0.?vec3(.423,.715,1.):vec3(1.,.812,.555))*k;
      eye.xyz*=max(.11,1.-.319/d);
      gl_Position=projectionMatrix*eye;
      gl_PointSize=radius*2.;
    }`,fragmentShader:`
    varying vec3 glow;
    void main(){
      vec2 q=gl_PointCoord*2.-1.;
      float r=dot(q,q);
      if(r>1.)discard;
      float atten=.026/(.018+r)-.02554+.456*(1.-smoothstep(.0,.014,r));
      gl_FragColor=vec4(glow*atten,1.);
    }`}),o=new Sc(i,s);return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o.update=(l,h,c)=>{o.visible=!!l.isPerspectiveCamera&&c<.88&&l.position.y<440,o.visible&&(n.value=h,a.value=Math.pow(1-c,1.5)*.78)},o}async function t2(e){let[t,i,r,a]=await Promise.all([ms("./models/trees.f32"),ms("./models/citytrees.f32"),Hi("./models/crowns.webp",{mips:!0}),Hi("./models/winter.webp",{mips:!0})]),n=new Float32Array((t.byteLength+i.byteLength)/4),s=new er(1,1);n.set(new Float32Array(t)),n.set(new Float32Array(i),t.byteLength/4);let o=new qn;o.index=s.index,o.attributes=s.attributes;let l=new Rc(n,5);o.setAttribute("arbor",new na(l,4,0)),o.setAttribute("seed",new na(l,1,4)),o.instanceCount=n.length/5;let h=new pt({uniforms:{...e,atlas:{value:r},tracery:{value:a},detailed:{value:0},pass:{value:0}},side:Rt,vertexShader:hs+`
    uniform float detailed;
    uniform float pass;
    uniform float ortho;
    uniform vec3 sun;
    attribute vec4 arbor;
    attribute float seed;
    varying vec2 coords;
    varying float bare;
    varying vec3 wp, rightAxis, upAxis, front,basePigment;
    void main(){
      float h=arbor.z;
      vec3 center=vec3(arbor.x,.5*h,arbor.y);
      vec3 eye=cameraPosition-center;
      vec3 direction=normalize(eye);
      if(pass>.5)direction=sun;
      else if(ortho>.5)direction=vec3(0.,1.,.001);
      else if(direction.y<0.)direction=normalize(vec3(eye.x,.00002,eye.z));
      front=direction;
      rightAxis=normalize(vec3(direction.z,0.,-direction.x)+vec3(.00001,0.,0.));
      upAxis=normalize(cross(direction,rightAxis));
      float angle=asin(clamp(abs(direction.y),0.,1.));
      float band=clamp(floor(angle*3.18310+.5),0.,5.);
      vec2 p=position.xy;
      wp=center+h*1.32*(rightAxis*p.x+upAxis*p.y);
      coords=(vec2(.5+p.x,.5-p.y)+vec2(arbor.w,band))/vec2(8.,6.);
      if(seed>.5){coords.x-=p.x*.25;rightAxis*=-1.;}
      basePigment=treeTone(arbor.w,seed,h);
      bare=bareTree(arbor.w,seed,h);
      if(detailed>.5&&length(eye)<min(52.,3.88*h+7.)){
        gl_Position=vec4(2.,2.,2.,1.);
        return;
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
    }`,fragmentShader:br+`
    uniform sampler2D atlas,tracery;
    uniform float pass;
    varying vec2 coords;
    varying float bare;
    varying vec3 wp, rightAxis, upAxis, front,basePigment;
    void main(){
      vec4 t=texture2D(atlas,coords);
      if(bare>.5){
         float distanceToCrown=length(cameraPosition-wp);
         float weight=texture2D(tracery,coords).r;
         float cutoff=mix(.235,.065,smoothstep(25.,245.,distanceToCrown));
         if(weight<cutoff)discard;
         if(t.b<.861)t.rgb=vec3(.53,.602,.442);
      }else if(t.a<.365)discard;
      if(pass>.5){gl_FragColor=vec4(1.);return;}
      vec2 xy=t.rg*2.-1.;
      vec3 n=normalize(rightAxis*xy.x+upAxis*xy.y+front*sqrt(max(.01,1.-dot(xy,xy))));
      float leaf=t.b;
      float direct=max(0.,dot(n,sun));
      float shade=visibility(wp+sun*1.35,n);
      vec3 pigment=basePigment;
      float v=.395+leaf*.94;
      if(leaf>.87){
        pigment=leaf>.945?vec3(.80,.782,.717):vec3(.367,.315,.252);
        v=.78;
      }
      float warm=pow(max(dot(-front,sun),0.),2.);
      vec3 color=pigment*v*(.145+skylight*.697+sunColor*(.104+direct*.546)*(.51+.49*shade))
        +warm*vec3(.122,.084,.019)*day+day*pow(direct,6.)*.036;
      if(day<.99&&wp.y<10.){
        vec3 spill=texture2D(nightMap,wp.xz/vec2(1600.,1200.)+.5).rgb;
        color+=pigment*vec3(1.,.701,.345)*(spill.r+.69*spill.g)*(.69+.31*v)*(1.-day)*(1.-smoothstep(2.,10.,wp.y));
      }
      gl_FragColor=vec4(haze(color,wp),1.);
    }`}),c=new Tt(o,h);return c.frustumCulled=!1,c.renderOrder=50,c.detail=await Gu(e,n),c}function ju(e,t){let i=new Ei(-t,t,t,-t,.5,2800),r=new Bt(e,e,{depthTexture:new sa(e,e,vi),minFilter:Pt,magFilter:Pt,generateMipmaps:!1});r.depthTexture.minFilter=r.depthTexture.magFilter=Pt;let a=new ot;function n(s,o){i.position.copy(o).addScaledVector(s,1360),i.lookAt(o),i.updateMatrixWorld(),a.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}return{cam:i,rt:r,matrix:a,place:n}}async function Yu(e,{quality:t=2,lighting:i=!0}={}){let r=new Gn,a=Vu(e),{uniforms:n,change:s}=rs(),[o,l,h,c,p,u,m,g]=await Promise.all([Zn("campus",se=>Bu(n,se),i),t2(n),sl("soil",!0),Hi("./models/night.webp",{mips:!0}),Hi("./models/skyline.webp"),Hi("./models/clouds.webp",{mips:!0,repeat:!0}),gt("./models/campus-lamps.f32"),Jc()]);n.groundAO.value=h,n.nightMap.value=c,n.streetscape.value=p,n.formations.value=u,n.surfaceMap.value=g,i||(o.material.uniforms.radiance.value=new Qi(new Uint8Array([255,255,255,255]),1,1)),i||(o.material.uniforms.radiance.value.needsUpdate=!0);let v=qu(m);r.add(v);let d=Hu(o.material),f=su(n);r.background=new Qe(14872056),r.add(o.group,d,l,l.detail,f);let w=new Qo({side:Rt,depthPacking:qo});w.colorWrite=!1;let _=ju(t>1?4096:2048,825),b=ju(t>1?2048:1024,94);n.shadowSize.value=_.rt.width,n.shadowTransform.value=_.matrix,n.shadowDepth.value=_.rt.depthTexture,n.closeTransform.value=b.matrix,n.closeDepth.value=b.rt.depthTexture;let R=!0,A=new I(-2e3,0,0),E=new I,D=new I,M=new Ct,y=new Bt(t>1?768:384,t>1?512:256,{generateMipmaps:!1});n.mirrorMap.value=y.texture;let P=new I,O=o.group.children.at(-1),B=Wu(n,l.material.uniforms.atlas.value),F=l.material,Z=o.group.children.filter(se=>se.isMesh&&!se.name.match(/^[1-9]/));function U(se){O.visible=!1;for(let Ie of Z){let H=Ie.geometry;Xu(H),H.setIndex(H.userData.brief),Ie.material=B.body}for(let Ie of o.group.children)Ie.name.match(/^[1-9]/)&&(Ie.visible=!1);l.material=B.grove,d.material=B.body,e.render(r,se);for(let Ie of Z)Ie.geometry.setIndex(Ie.geometry.userData.original),Ie.material=o.material;l.material=F,d.material=o.material}function j(se,Ie,H){se.place(n.sun.value,Ie);let ie=o.material;O.visible=d.visible=f.visible=!1;for(let le of o.group.children)le.isMesh&&(le.material=w,!H&&le.geometry.userData.temporary!==!0&&(le.userData.was=le.visible,le.visible=!le.name.match(/^[1-9]/)));let _e=H?n.closeDepth:n.shadowDepth;_e.value=null,l.material.uniforms.pass.value=1,e.setRenderTarget(se.rt),e.render(r,se.cam),e.setRenderTarget(null);for(let le of o.group.children)le.isMesh&&(le.material=ie,H||(le.visible=le.userData.was));_e.value=se.rt.depthTexture,l.material.uniforms.pass.value=0,O.visible=d.visible=f.visible=!0}function q(se){M.copy(se),M.position.y=.064-se.position.y,M.up.set(0,-1,0),se.getWorldDirection(P),P.y*=-1,P.add(M.position),M.lookAt(P),M.updateMatrixWorld(),n.mirrorTransform.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),n.mirroring.value=1,n.hasMirror.value=0,n.mirrorMap.value=null,d.visible=!1,e.setRenderTarget(y),e.render(r,M),e.setRenderTarget(null),d.visible=!0,n.mirrorMap.value=y.texture,n.mirroring.value=0,n.hasMirror.value=1}function Q(se,Ie,H=!0,ie=0,_e=!1){if(se.updateMatrixWorld(),n.clock.value=ie,n.eyeHeight.value=se.position.y,n.ortho.value=+!!se.isOrthographicCamera,v.visible=!1,l.detail.visible=!1,F.uniforms.detailed.value=0,_e)return U(se);o.update(se,t===0?.65:1),R&&(j(_,E,!1),A.x=-3e3,R=!1),se.position.y<140&&t!==0?(D.copy(se.position).lerp(Ie,.44),D.y=6,A.distanceTo(D)>26&&(j(b,D,!0),A.copy(D)),n.nearSize.value=b.rt.width):n.nearSize.value=0,H&&se.isPerspectiveCamera&&se.position.y<276?q(se):n.hasMirror.value=0,se.position.y<55&&se.isPerspectiveCamera&&(l.detail.update(se.position),l.detail.visible=!0,F.uniforms.detailed.value=1),O.visible=se.position.y<230,t&&v.update(se,e.domElement.height,n.day.value),t&&n.day.value<.963&&se.isPerspectiveCamera?a.draw(r,se,n.day.value):e.render(r,se)}function ue(se,Ie,H){s(se,Ie,H),R=!0}function Ae(se){let Ie=se===2,H=[1536,2560,4096][se],ie=[768,1536,2048][se];_.rt.setSize(H,H),b.rt.setSize(ie,ie),n.shadowSize.value=H,n.nearSize.value=0,n.shadowDepth.value=_.rt.depthTexture,n.closeDepth.value=b.rt.depthTexture,y.setSize(Ie?896:512,Ie?576:320),t=se,R=!0}return{scene:r,render:Q,setHour:ue,setQuality:Ae,model:o,u:n,trees:l,sky:f,detailsChanged(){A.x=-3e3}}}var Ai=e=>document.getElementById(e),rr=Ai("view"),vt=new URLSearchParams(location.search),i2=matchMedia("(prefers-reduced-motion: reduce)").matches,Ku=new Set(Ol),cs=e=>Ai("loading").querySelector(".status").textContent=e;async function r2(e){let[t,i,r]=await Promise.all([Qa(e),Zn("room-"+e,n=>Fu(n,mt[e][4])),es(e)]);iu(i,r);let a=new Gn;return a.background=new Qe("#cadbe8"),a.add(i.group),{model:i,scene:a,views:t.views}}async function a2(){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),i=!e||!!(t&&/swiftshader|llvmpipe|software/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)));e?.getExtension("WEBGL_lose_context")?.loseContext();let r=vt.has("aa")||!i&&!vt.has("noaa"),a=null;if(vt.has("cpu")||i&&!vt.has("gpu"))try{a=await lu(rr)}catch(s){console.warn("Canvas renderer unavailable",s)}let n=a?.renderer;if(!n){let s=rr.getContext("webgl2",{alpha:!1,antialias:r,powerPreference:"high-performance"});if(!s)throw Error("WebGL2");n=new kc({canvas:rr,context:s,antialias:r})}return{renderer:n,fallback:a,softwareOnly:i}}async function n2(){let{renderer:e,fallback:t,softwareOnly:i}=await a2(),r=matchMedia("(max-width: 690px)").matches,a=/^[0-2]$/.test(vt.get("q")||"")?Number(vt.get("q")):i||r?1:2,n={level:a,reflect:a>0,motion:a===2&&!i2&&!i},s=Il({canvas:rr,renderer:e,fallback:t,softwareOnly:i,effects:n}),o=s.invalidate,l=new xu(rr,o),h=au(e,t);s.resizeBuffer(),l.resize();let c=t?.world||await Yu(e,{quality:a});return St(t?"wasm-world":"webgl-world"),c.setQuality?.(a),{world:c,renderer:e,fallback:t,effects:n,loop:s,navigation:l,renderRoom:h}}async function s2(){St("boot"),cs("\u6B63\u5728\u8F7D\u5165\u5EFA\u7B51\u4E0E\u6E56\u5CB8");let[e]=await Promise.all([n2(),Bc()]),{world:t,renderer:i,fallback:r,effects:a,loop:n,navigation:s,renderRoom:o}=e,{invalidate:l}=n;Vt?.follow(()=>{t.detailsChanged(),l()},()=>{let A=Ai("zoneRetry");A.hidden=!1,A.onclick=()=>{A.hidden=!0,Vt.retryDetails()||fs()}}),cs("\u6B63\u5728\u51C6\u5907\u6821\u56ED\u5149\u5F71");let h=new ku({world:t,nav:s,invalidate:l,available:Ku,effects:a,renderRoom:o,loadRoom:r?A=>r.loadRoom(A,mt[A][4]):r2}),c=jc(h),p=qc(h),u=Wl({canvas:rr,nav:s,session:h,world:t,renderer:i,engine:r,invalidate:l});s.enabled=!0;let m=Number(vt.get("cloud"));vt.has("cloud")&&[0,.48,1].includes(m)&&(h.cover=m);let g=Number(vt.get("hour"));(vt.has("date")||vt.has("hour")||vt.has("cloud"))&&h.setTime(vt.has("hour")&&Number.isFinite(g)?g:h.hour,vt.get("date"));let v=it(vt.get("place")),d=it(vt.get("walk")),f=vt.get("room"),w=/^(\d{1,3}),(\d{1,3})$/.exec(vt.get("route")||""),_=w&&it(w[1]),b=w&&it(w[2]),R=Number(vt.get("view"));vt.get("tour")==="day"?(cs("\u6B63\u5728\u51C6\u5907\u5929\u5546\u4E00\u65E5"),await h.summer.start(Number(vt.get("stop"))-1,vt.get("paused")!=="1")):Ku.has(f)?(cs("\u6B63\u5728\u51C6\u5907\u5BA4\u5185\u91C7\u5149"),await h.enterRoom(f,Number.isSafeInteger(R)&&R>=1?R-1:0)):d?h.walk(d):_!==b&&Ga(_)&&Ga(b)?(await h.guide.open(b,_.id),h.guide.active&&s.go(h.guide.path.framing(s.aspect),0)):v&&h.select(v,!1),vt.get("top")==="1"&&s.mode==="map"&&h.togglePlan(),n.start({session:h,world:t,navigation:s,renderRoom:o,overlays:[c,p,u]}),await new Promise(requestAnimationFrame),Ai("loading").style.opacity=0,Ai("loading").style.pointerEvents="none",setTimeout(()=>Ai("loading").hidden=!0,400),window.ready=!0,St("interactive"),vt.get("lapse")==="1"&&h.study.start(vt.get("paused")!=="1"),addEventListener("resize",()=>{s.resize(),l()}),rr.addEventListener("webglcontextlost",A=>{A.preventDefault(),h.toast("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E2D\u65AD\uFF0C\u6B63\u5728\u6062\u590D\u2026",1e4)}),rr.addEventListener("webglcontextrestored",()=>location.reload())}s2().catch(e=>{Vt?.pause(),console.error(e);let t=e.message==="WebGL2"?"\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5F00\u542F WebGL 2\u3002\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u65B0\u8F7D\u5165\u3002":"\u6821\u56ED\u8D44\u6E90\u672A\u80FD\u5B8C\u6574\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",i=Ai("cancelCampus");Ai("loading").innerHTML='<span class="logo"></span><p>'+t+'</p><button class="action" id="retry">\u91CD\u65B0\u52A0\u8F7D</button>',Ai("retry").onclick=fs,i.textContent="\u8FD4\u56DE\u6821\u56ED\u5BFC\u89C8",Ai("loading").append(i)});
