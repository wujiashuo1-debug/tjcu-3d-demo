import{a as ih,b as rh,c as gn,d as vn,e as Or,f as xn,g as Fs,h as dt,i as Bs,j as Qe}from"./chunk-HGGU6C3U.js";import{a as ze,b as He,d as Oe,e as Ve,f as Ge,g as Be}from"./chunk-SF23PR6W.js";var Hs=He,Ji=new Map,ii,ah;function yn(){let e=navigator.connection;return!document.hidden&&navigator.onLine!==!1&&!e?.saveData&&!["slow-2g","2g"].includes(e?.effectiveType)&&globalThis.crypto?.subtle&&globalThis.AbortController&&URL.createObjectURL}function sh(e){return Ji.has(e)}function oh(e){let t=Ji.get(e);return t?(Ji.delete(e),t.data):null}function $t(e=!1){if(clearTimeout(ah),ii&&(clearTimeout(ii.timer),ii.idle!=null&&globalThis.cancelIdleCallback?.(ii.idle),ii=null),e&&Ji.size){ah=setTimeout(()=>$t(),6e4);return}for(let t of Ji.values())t.controller.abort();Ji.clear()}async function Ku(e,t,i){let r=Hs[e],a=new URL(e,document.baseURI);a.searchParams.set("v",r.sha256);let n=setTimeout(()=>t.abort(),3e4);try{let s=await fetch(a,{signal:t.signal,priority:"low",cache:"force-cache"});if(!vn(s))return null;let o=new Uint8Array(r.bytes),l=s.body.getReader(),h=0;for(;;){let{value:c,done:u}=await l.read();if(u)break;if(h+c.length>o.length)return null;o.set(c,h),h+=c.length,i(c.length)}return h===o.length&&await gn(o,r)?o:null}catch{return null}finally{clearTimeout(n),t.abort()}}async function nh(e){if(ii!==e)return;if(!yn())return e.update("manual");let{lighting:t,windows:i}=e.shared(),r=Object.keys(Hs).filter(d=>d.includes("room-atrium.")||(d.endsWith(".bin")?!t:!i)),a=r.reduce((d,m)=>d+Hs[m].bytes,0),n=0,s=0,o=0;Qe("atrium-start"),e.update("loading",0);function l(d){if(ii!==e)return;s+=d;let m=Math.min(99,Math.floor(s*100/a));m!==o&&(o=m,e.update("loading",o))}async function h(){for(;ii===e&&r.length&&yn();){let d=r.shift(),m=new AbortController,g=Ku(d,m,l);Ji.set(d,{controller:m,data:g});let x=await g;if(ii!==e)return;if(!x){r.length=0,Ji.delete(d);return}n+=x.length}}let c=navigator.connection;function u(){ii===e&&!yn()&&($t(),e.update("manual"))}c?.addEventListener?.("change",u),addEventListener("offline",u);try{await Promise.all([h(),h()])}finally{c?.removeEventListener?.("change",u),removeEventListener("offline",u)}ii===e&&(n===a&&Qe("atrium-ready"),e.update(n===a?"ready":"manual"))}function lh(e,t,i){if($t(),!yn())return i("manual");let r=ii={shared:t,update:i};i("waiting"),r.timer=setTimeout(async()=>{await e(),ii===r&&(globalThis.requestIdleCallback?r.idle=requestIdleCallback(()=>nh(r),{timeout:800}):nh(r))},800)}var Fr=e=>new URL(e,document.baseURI).href,Ju=Zu();function Zu(){try{let e=history.state;return e?.tjcuRetry!==!0?!1:(history.replaceState(e.previous??null,""),!0)}catch{return performance.getEntriesByType("navigation")[0]?.type==="reload"}}function Vs(){try{history.replaceState({tjcuRetry:!0,previous:history.state},"")}catch{}location.reload()}var _n=ze;async function mr(e,t=!1){let i=!t&&(oh(e)||dt?.take(e));if(i){let o=await i;if(o){let l=e.endsWith(".webp")?"image/webp":e.endsWith(".png")?"image/png":"application/octet-stream";return new Response(o,{headers:{"Content-Type":l}})}}let r=_n[e],a=rh(e);r&&a.searchParams.set("v",r.sha256);let s=await fetch(a,{cache:t||Ju?"reload":r?"force-cache":"default"});if(!s.ok)throw new Error(e+" HTTP "+s.status);return s}async function Gs(e){return(await mr(e)).arrayBuffer()}async function Zi(e,t){if(!_n[e]&&!sh(e)&&!dt?.has(e)||!URL.createObjectURL)return t(Fr(e));let i=await(await mr(e)).blob(),r;try{return r=URL.createObjectURL(i),await t(r)}catch{return t(Fr(e))}finally{r&&URL.revokeObjectURL(r)}}async function Mn(e){return(await mr("./models/room-"+e+".json")).json()}var $u="tjcu-campus-v1";async function Qu(e,t,i,r){if(!await gn(i,r))return Qe("cache-skipped");await xn(e,t,i,r),Qe("cache-stored")}async function hh(e,t){let i=Fr(e),r=_n[e],{cache:a,state:n,bytes:s}=await Or($u,i,r);if(Qe("cache-"+n),s)return t(new Response(s));let o=await mr(e,n==="corrupt"||n==="stale");if(!a||!vn(o))return Qe("cache-bypass"),t(o);let l=new Uint8Array(r.bytes),h=0,c=o.body.pipeThrough(new TransformStream({transform(d,m){h+d.byteLength<=l.length&&l.set(d,h),h+=d.byteLength,m.enqueue(d)}})),u=await t(new Response(c));return h===l.length?Qu(a,i,l,r).catch(()=>Qe("cache-write-failed")):Qe("cache-skipped"),u}async function Br(e,t){if(!e.body)return e.arrayBuffer();let i=e.body.getReader(),r=[],a=new Uint8Array(2),n=0;for(;n<2;){let{done:u,value:d}=await i.read();if(u)break;r.push(d),a.set(d.subarray(0,2-n),n),n+=d.length}let s=new ReadableStream({start(u){for(let d of r)u.enqueue(d);r.length=0},async pull(u){let{done:d,value:m}=await i.read();d?u.close():u.enqueue(m)},cancel(u){return i.cancel(u)}}),l=a[0]===31&&a[1]===139?s.pipeThrough(new DecompressionStream("gzip")):s;if(!t)return new Response(l).arrayBuffer();let h=new Uint8Array(t),c=0;if(await l.pipeTo(new WritableStream({write(u){h.set(u,c),c+=u.byteLength}})),c!==t)throw new Error("\u6A21\u578B\u957F\u5EA6\u4E0D\u7B26\uFF0C\u8BF7\u68C0\u67E5\u8D44\u6E90\u7248\u672C");return h.buffer}var wn=new Map;function wt(e){if(!wn.has(e)){let t=e==="./models/campus.bin";t&&Qe("model-request");let i=async s=>{t&&Qe("model-headers");let o=await Br(s,Ve[e]);return t&&Qe("model-decoded"),o},n=(dt?.mesh(e,Br)||(t?hh(e,i):mr(e).then(i))).finally(()=>wn.delete(e));wn.set(e,n)}return wn.get(e)}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ep=0,ch=1,tp=2,dc=1,ip=2,Vi=3,sr=0,Xt=1,Lt=2,Pi=0,na=1,ts=2,dh=3,uh=4,rp=5,br=100,ap=101,np=102,sp=103,op=104,lp=200,hp=201,cp=202,dp=203,wo=204,bo=205,up=206,pp=207,fp=208,mp=209,gp=210,vp=211,xp=212,yp=213,_p=214,So=0,Eo=1,To=2,la=3,Ao=4,Ro=5,Co=6,Po=7,uc=0,Mp=1,wp=2,nr=0,bp=1,Sp=2,Ep=3,Tp=4,Ap=5,Rp=6,Cp=7,pc=300,ha=301,ca=302,Lo=303,Io=304,ns=306,Tr=1e3,Er=1001,Do=1002,Dt=1003,Pp=1004,bn=1005,Rt=1006,Ws=1007,qt=1008,Yi=1009,fc=1010,mc=1011,Oa=1012,ul=1013,bi=1014,Wi=1015,Wa=1016,pl=1017,fl=1018,Fa=1020,gc=35902,vc=1021,xc=1022,wi=1023,Ba=1026,Ha=1027,qa=1028,ml=1029,yc=1030,gl=1031,vl=1033,jn=33776,Yn=33777,Kn=33778,Jn=33779,Uo=35840,ko=35841,No=35842,zo=35843,Oo=36196,Fo=37492,Bo=37496,Ho=37808,Vo=37809,Go=37810,Wo=37811,qo=37812,Xo=37813,jo=37814,Yo=37815,Ko=37816,Jo=37817,Zo=37818,$o=37819,Qo=37820,el=37821,Zn=36492,tl=36494,il=36495,_c=36283,rl=36284,al=36285,nl=36286,is=2300,sl=2301,qs=2302,ph=2400,fh=2401,mh=2402,xl=3200,Lp=3201,Ip=0,Dp=1,ar="",ui="srgb",da="srgb-linear",rs="linear",ft="srgb",Hr=7680,gh=519,Up=512,kp=513,Np=514,Mc=515,zp=516,Op=517,Fp=518,Bp=519,ol=35044,wc=35048,vh="300 es",Ci=2e3,as=2001,pa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,Na=Math.PI/180,Va=180/Math.PI;function Xi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gt[e&255]+Gt[e>>8&255]+Gt[e>>16&255]+Gt[e>>24&255]+"-"+Gt[t&255]+Gt[t>>8&255]+"-"+Gt[t>>16&15|64]+Gt[t>>24&255]+"-"+Gt[i&63|128]+Gt[i>>8&255]+"-"+Gt[i>>16&255]+Gt[i>>24&255]+Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]).toLowerCase()}function it(e,t,i){return Math.max(t,Math.min(i,e))}function yl(e,t){return(e%t+t)%t}function Hp(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)}function Vp(e,t,i){return e!==t?(i-e)/(t-e):0}function za(e,t,i){return(1-i)*e+i*t}function Gp(e,t,i,r){return za(e,t,1-Math.exp(-i*r))}function Wp(e,t=1){return t-Math.abs(yl(e,t*2)-t)}function qp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*(3-2*e))}function Xp(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t),e*e*e*(e*(e*6-15)+10))}function jp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Yp(e,t){return e+Math.random()*(t-e)}function Kp(e){return e*(.5-Math.random())}function Jp(e){e!==void 0&&(xh=e);let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zp(e){return e*Na}function $p(e){return e*Va}function Qp(e){return(e&e-1)===0&&e!==0}function ef(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function tf(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function rf(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),h=n((t+r)/2),c=s((t+r)/2),u=n((t-r)/2),d=s((t-r)/2),m=n((r-t)/2),g=s((r-t)/2);switch(a){case"XYX":e.set(o*c,l*u,l*d,o*h);break;case"YZY":e.set(l*d,o*c,l*u,o*h);break;case"ZXZ":e.set(l*u,l*d,o*c,o*h);break;case"XZX":e.set(o*c,l*g,l*m,o*h);break;case"YXY":e.set(l*m,o*c,l*g,o*h);break;case"ZYZ":e.set(l*g,l*m,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Mi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ut(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var pi={DEG2RAD:Na,RAD2DEG:Va,generateUUID:Xi,clamp:it,euclideanModulo:yl,mapLinear:Hp,inverseLerp:Vp,lerp:za,damp:Gp,pingpong:Wp,smoothstep:qp,smootherstep:Xp,randInt:jp,randFloat:Yp,randFloatSpread:Kp,seededRandom:Jp,degToRad:Zp,radToDeg:$p,isPowerOfTwo:Qp,ceilPowerOfTwo:ef,floorPowerOfTwo:tf,setQuaternionFromProperEuler:rf,normalize:ut,denormalize:Mi},ht=class bc{constructor(t=0,i=0){bc.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=it(this.x,t.x,i.x),this.y=it(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=it(this.x,t,i),this.y=it(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(it(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(it(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fa=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],u=a[n+0],d=a[n+1],m=a[n+2],g=a[n+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c;return}if(s===1){e[t+0]=u,e[t+1]=d,e[t+2]=m,e[t+3]=g;return}if(c!==g||o!==u||l!==d||h!==m){let x=1-s,f=o*u+l*d+h*m+c*g,p=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let _=Math.sqrt(y),T=Math.atan2(_,f*p);x=Math.sin(x*T)/_,s=Math.sin(s*T)/_}let v=s*p;if(o=o*x+u*v,l=l*x+d*v,h=h*x+m*v,c=c*x+g*v,x===1-s){let _=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=_,l*=_,h*=_,c*=_}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],u=a[n+1],d=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*d-l*u,e[t+1]=o*m+h*u+l*c-s*d,e[t+2]=l*m+h*d+s*u-o*c,e[t+3]=h*m-s*c-o*u-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),u=o(i/2),d=o(r/2),m=o(a/2);switch(n){case"XYZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"YXZ":this._x=u*h*c+l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"ZXY":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c-u*d*m;break;case"ZYX":this._x=u*h*c-l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c+u*d*m;break;case"YZX":this._x=u*h*c+l*d*m,this._y=l*d*c+u*h*m,this._z=l*h*m-u*d*c,this._w=l*h*c-u*d*m;break;case"XZY":this._x=u*h*c-l*d*m,this._y=l*d*c-u*h*m,this._z=l*h*m+u*d*c,this._w=l*h*c+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],u=i+s+c;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>c){let d=2*Math.sqrt(1+i-s-c);this._w=(h-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>c){let d=2*Math.sqrt(1+s-i-c);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+c-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*e._w+i*e._x+r*e._y+a*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*n+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*a+t*this._z,this.normalize(),this}let l=Math.sqrt(o),h=Math.atan2(l,s),c=Math.sin((1-t)*h)/l,u=Math.sin(t*h)/l;return this._w=n*c+this._w*u,this._x=i*c+this._x*u,this._y=r*c+this._y*u,this._z=a*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class Sc{constructor(t=0,i=0,r=0){Sc.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(yh.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(yh.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,o=t.z,l=t.w,h=2*(s*a-o*r),c=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*h+s*u-o*c,this.y=r+l*c+o*h-n*u,this.z=a+l*u+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=it(this.x,t.x,i.x),this.y=it(this.y,t.y,i.y),this.z=it(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=it(this.x,t,i),this.y=it(this.y,t,i),this.z=it(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(it(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Xs.copy(this).projectOnVector(t),this.sub(Xs)}reflect(t){return this.sub(Xs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(it(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xs=new U,yh=new fa,et=class Ec{constructor(t,i,r,a,n,s,o,l,h){Ec.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h)}set(t,i,r,a,n,s,o,l,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=o,c[3]=i,c[4]=n,c[5]=l,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],h=r[1],c=r[4],u=r[7],d=r[2],m=r[5],g=r[8],x=a[0],f=a[3],p=a[6],y=a[1],v=a[4],_=a[7],T=a[2],A=a[5],S=a[8];return n[0]=s*x+o*y+l*T,n[3]=s*f+o*v+l*A,n[6]=s*p+o*_+l*S,n[1]=h*x+c*y+u*T,n[4]=h*f+c*v+u*A,n[7]=h*p+c*_+u*S,n[2]=d*x+m*y+g*T,n[5]=d*f+m*v+g*A,n[8]=d*p+m*_+g*S,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return i*s*c-i*o*h-r*n*c+r*o*l+a*n*h-a*s*l}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*s-o*h,d=o*l-c*n,m=h*n-s*l,g=i*u+r*d+a*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(a*h-c*r)*x,t[2]=(o*r-a*s)*x,t[3]=d*x,t[4]=(c*i-a*l)*x,t[5]=(a*n-o*i)*x,t[6]=m*x,t[7]=(r*l-h*i)*x,t[8]=(s*i-r*n)*x,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,o){let l=Math.cos(n),h=Math.sin(n);return this.set(r*l,r*h,-r*(l*s+h*o)+s+t,-a*h,a*l,-a*(-h*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(js.makeScale(t,i)),this}rotate(t){return this.premultiply(js.makeRotation(-t)),this}translate(t,i){return this.premultiply(js.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},js=new et;function Tc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ga(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function af(){let e=Ga("canvas");return e.style.display="block",e}var _h={};function sa(e){e in _h||(_h[e]=!0,console.warn(e))}function nf(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var Mh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let e={enabled:!0,workingColorSpace:da,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===ft&&(a.r=ji(a.r),a.g=ji(a.g),a.b=ji(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ft&&(a.r=oa(a.r),a.g=oa(a.g),a.b=oa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ar?rs:this.spaces[a].transfer},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return sa("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return sa("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,n)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[da]:{primaries:t,whitePoint:r,transfer:rs,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:r,transfer:ft,toXYZ:Mh,fromXYZ:wh,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),e}var ot=sf();function ji(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function oa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Vr,of=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Vr===void 0&&(Vr=Ga("canvas")),Vr.width=e.width,Vr.height=e.height;let r=Vr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ga("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=ji(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ji(t[i]/255)*255):t[i]=ji(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lf=0,_l=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ys(r[n].image)):a.push(Ys(r[n]))}else a=Ys(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ys(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?of.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hf=0,Ks=new U,fi=class $n extends pa{constructor(t=$n.DEFAULT_IMAGE,i=$n.DEFAULT_MAPPING,r=Er,a=Er,n=Rt,s=qt,o=wi,l=Yi,h=$n.DEFAULT_ANISOTROPY,c=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Xi(),this.name="",this.source=new _l(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ks).x}get height(){return this.source.getSize(Ks).y}get depth(){return this.source.getSize(Ks).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tr:t.x=t.x-Math.floor(t.x);break;case Er:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tr:t.y=t.y-Math.floor(t.y);break;case Er:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=pc;fi.DEFAULT_ANISOTROPY=1;var vt=class Ac{constructor(t=0,i=0,r=0,a=1){Ac.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,o=s[0],l=s[4],h=s[8],c=s[1],u=s[5],d=s[9],m=s[2],g=s[6],x=s[10];if(Math.abs(l-c)<.01&&Math.abs(h-m)<.01&&Math.abs(d-g)<.01){if(Math.abs(l+c)<.1&&Math.abs(h+m)<.1&&Math.abs(d+g)<.1&&Math.abs(o+u+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(o+1)/2,y=(u+1)/2,v=(x+1)/2,_=(l+c)/4,T=(h+m)/4,A=(d+g)/4;return p>y&&p>v?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=_/r,n=T/r):y>v?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=_/a,n=A/a):v<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(v),r=T/n,a=A/n),this.set(r,a,n,i),this}let f=Math.sqrt((g-d)*(g-d)+(h-m)*(h-m)+(c-l)*(c-l));return Math.abs(f)<.001&&(f=1),this.x=(g-d)/f,this.y=(h-m)/f,this.z=(c-l)/f,this.w=Math.acos((o+u+x-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=it(this.x,t.x,i.x),this.y=it(this.y,t.y,i.y),this.z=it(this.z,t.z,i.z),this.w=it(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=it(this.x,t,i),this.y=it(this.y,t,i),this.z=it(this.z,t,i),this.w=it(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(it(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cf=class extends pa{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let r={width:e,height:t,depth:i.depth},a=new fi(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new _l(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends cf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Rc=class extends fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ss=class extends fi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Li=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,xi):xi.fromBufferAttribute(a,n),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sn.copy(i.boundingBox)),Sn.applyMatrix4(e.matrixWorld),this.union(Sn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pa),En.subVectors(this.max,Pa),Gr.subVectors(e.a,Pa),Wr.subVectors(e.b,Pa),qr.subVectors(e.c,Pa),$i.subVectors(Wr,Gr),Qi.subVectors(qr,Wr),gr.subVectors(Gr,qr);let t=[0,-$i.z,$i.y,0,-Qi.z,Qi.y,0,-gr.z,gr.y,$i.z,0,-$i.x,Qi.z,0,-Qi.x,gr.z,0,-gr.x,-$i.y,$i.x,0,-Qi.y,Qi.x,0,-gr.y,gr.x,0];return!Js(t,Gr,Wr,qr,En)||(t=[1,0,0,0,1,0,0,0,1],!Js(t,Gr,Wr,qr,En))?!1:(Tn.crossVectors($i,Qi),t=[Tn.x,Tn.y,Tn.z],Js(t,Gr,Wr,qr,En))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new U,new U,new U,new U,new U,new U,new U,new U],xi=new U,Sn=new Li,Gr=new U,Wr=new U,qr=new U,$i=new U,Qi=new U,gr=new U,Pa=new U,En=new U,Tn=new U,vr=new U;function Js(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){vr.fromArray(e,n);let o=a.x*Math.abs(vr.x)+a.y*Math.abs(vr.y)+a.z*Math.abs(vr.z),l=t.dot(vr),h=i.dot(vr),c=r.dot(vr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var df=new Li,La=new U,Zs=new U,Rr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):df.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;La.subVectors(e,this.center);let t=La.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(La,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(La.copy(e.center).add(Zs)),this.expandByPoint(La.copy(e.center).sub(Zs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Oi=new U,$s=new U,An=new U,er=new U,Qs=new U,Rn=new U,eo=new U,Ml=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$s.copy(e).add(t).multiplyScalar(.5),An.copy(t).sub(e).normalize(),er.copy(this.origin).sub($s);let a=e.distanceTo(t)*.5,n=-this.direction.dot(An),s=er.dot(this.direction),o=-er.dot(An),l=er.lengthSq(),h=Math.abs(1-n*n),c,u,d,m;if(h>0)if(c=n*o-s,u=n*s-o,m=a*h,c>=0)if(u>=-m)if(u<=m){let g=1/h;c*=g,u*=g,d=c*(c+n*u+2*s)+u*(n*c+u+2*o)+l}else u=a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u=-a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;else u<=-m?(c=Math.max(0,-(-n*a+s)),u=c>0?-a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l):u<=m?(c=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(c=Math.max(0,-(n*a+s)),u=c>0?a:Math.min(Math.max(-a,-o),a),d=-c*c+u*(u+2*o)+l);else u=n>0?-a:a,c=Math.max(0,-(n*u+s)),d=-c*c+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy($s).addScaledVector(An,u),d}intersectSphere(e,t){Oi.subVectors(e.center,this.origin);let i=Oi.dot(this.direction),r=Oi.dot(Oi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(a=(e.min.y-u.y)*h,n=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,n=(e.min.y-u.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-u.z)*c,o=(e.max.z-u.z)*c):(s=(e.max.z-u.z)*c,o=(e.min.z-u.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,i,r,a){Qs.subVectors(t,e),Rn.subVectors(i,e),eo.crossVectors(Qs,Rn);let n=this.direction.dot(eo),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;er.subVectors(this.origin,e);let o=s*this.direction.dot(Rn.crossVectors(er,Rn));if(o<0)return null;let l=s*this.direction.dot(Qs.cross(er));if(l<0||o+l>n)return null;let h=-s*er.dot(eo);return h<0?null:this.at(h/n,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class ll{constructor(t,i,r,a,n,s,o,l,h,c,u,d,m,g,x,f){ll.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,u,d,m,g,x,f)}set(t,i,r,a,n,s,o,l,h,c,u,d,m,g,x,f){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=x,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,a=1/Xr.setFromMatrixColumn(t,0).length(),n=1/Xr.setFromMatrixColumn(t,1).length(),s=1/Xr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),u=Math.sin(n);if(t.order==="XYZ"){let d=s*c,m=s*u,g=o*c,x=o*u;i[0]=l*c,i[4]=-l*u,i[8]=h,i[1]=m+g*h,i[5]=d-x*h,i[9]=-o*l,i[2]=x-d*h,i[6]=g+m*h,i[10]=s*l}else if(t.order==="YXZ"){let d=l*c,m=l*u,g=h*c,x=h*u;i[0]=d+x*o,i[4]=g*o-m,i[8]=s*h,i[1]=s*u,i[5]=s*c,i[9]=-o,i[2]=m*o-g,i[6]=x+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*c,m=l*u,g=h*c,x=h*u;i[0]=d-x*o,i[4]=-s*u,i[8]=g+m*o,i[1]=m+g*o,i[5]=s*c,i[9]=x-d*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*c,m=s*u,g=o*c,x=o*u;i[0]=l*c,i[4]=g*h-m,i[8]=d*h+x,i[1]=l*u,i[5]=x*h+d,i[9]=m*h-g,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,m=s*h,g=o*l,x=o*h;i[0]=l*c,i[4]=x-d*u,i[8]=g*u+m,i[1]=u,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*u+g,i[10]=d-x*u}else if(t.order==="XZY"){let d=s*l,m=s*h,g=o*l,x=o*h;i[0]=l*c,i[4]=-u,i[8]=h*c,i[1]=d*u+x,i[5]=s*c,i[9]=m*u-g,i[2]=g*u-m,i[6]=o*c,i[10]=x*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(uf,t,pf)}lookAt(t,i,r){let a=this.elements;return ri.subVectors(t,i),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),tr.crossVectors(r,ri),tr.lengthSq()===0&&(Math.abs(r.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),tr.crossVectors(r,ri)),tr.normalize(),Cn.crossVectors(ri,tr),a[0]=tr.x,a[4]=Cn.x,a[8]=ri.x,a[1]=tr.y,a[5]=Cn.y,a[9]=ri.y,a[2]=tr.z,a[6]=Cn.z,a[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],u=r[5],d=r[9],m=r[13],g=r[2],x=r[6],f=r[10],p=r[14],y=r[3],v=r[7],_=r[11],T=r[15],A=a[0],S=a[4],L=a[8],b=a[12],w=a[1],C=a[5],O=a[9],F=a[13],B=a[2],q=a[6],D=a[10],X=a[14],V=a[3],Q=a[7],ne=a[11],ue=a[15];return n[0]=s*A+o*w+l*B+h*V,n[4]=s*S+o*C+l*q+h*Q,n[8]=s*L+o*O+l*D+h*ne,n[12]=s*b+o*F+l*X+h*ue,n[1]=c*A+u*w+d*B+m*V,n[5]=c*S+u*C+d*q+m*Q,n[9]=c*L+u*O+d*D+m*ne,n[13]=c*b+u*F+d*X+m*ue,n[2]=g*A+x*w+f*B+p*V,n[6]=g*S+x*C+f*q+p*Q,n[10]=g*L+x*O+f*D+p*ne,n[14]=g*b+x*F+f*X+p*ue,n[3]=y*A+v*w+_*B+T*V,n[7]=y*S+v*C+_*q+T*Q,n[11]=y*L+v*O+_*D+T*ne,n[15]=y*b+v*F+_*X+T*ue,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],m=t[14],g=t[3],x=t[7],f=t[11],p=t[15];return g*(+n*l*u-a*h*u-n*o*d+r*h*d+a*o*m-r*l*m)+x*(+i*l*m-i*h*d+n*s*d-a*s*m+a*h*c-n*l*c)+f*(+i*h*u-i*o*m-n*s*u+r*s*m+n*o*c-r*h*c)+p*(-a*o*c-i*l*u+i*o*d+a*s*u-r*s*d+r*l*c)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],m=t[11],g=t[12],x=t[13],f=t[14],p=t[15],y=u*f*h-x*d*h+x*l*m-o*f*m-u*l*p+o*d*p,v=g*d*h-c*f*h-g*l*m+s*f*m+c*l*p-s*d*p,_=c*x*h-g*u*h+g*o*m-s*x*m-c*o*p+s*u*p,T=g*u*l-c*x*l-g*o*d+s*x*d+c*o*f-s*u*f,A=i*y+r*v+a*_+n*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/A;return t[0]=y*S,t[1]=(x*d*n-u*f*n-x*a*m+r*f*m+u*a*p-r*d*p)*S,t[2]=(o*f*n-x*l*n+x*a*h-r*f*h-o*a*p+r*l*p)*S,t[3]=(u*l*n-o*d*n-u*a*h+r*d*h+o*a*m-r*l*m)*S,t[4]=v*S,t[5]=(c*f*n-g*d*n+g*a*m-i*f*m-c*a*p+i*d*p)*S,t[6]=(g*l*n-s*f*n-g*a*h+i*f*h+s*a*p-i*l*p)*S,t[7]=(s*d*n-c*l*n+c*a*h-i*d*h-s*a*m+i*l*m)*S,t[8]=_*S,t[9]=(g*u*n-c*x*n-g*r*m+i*x*m+c*r*p-i*u*p)*S,t[10]=(s*x*n-g*o*n+g*r*h-i*x*h-s*r*p+i*o*p)*S,t[11]=(c*o*n-s*u*n-c*r*h+i*u*h+s*r*m-i*o*m)*S,t[12]=T*S,t[13]=(c*x*a-g*u*a+g*r*d-i*x*d-c*r*f+i*u*f)*S,t[14]=(g*o*a-s*x*a-g*r*l+i*x*l+s*r*f-i*o*f)*S,t[15]=(s*u*a-c*o*a+c*r*l-i*u*l-s*r*d+i*o*d)*S,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,u=o+o,d=n*h,m=n*c,g=n*u,x=s*c,f=s*u,p=o*u,y=l*h,v=l*c,_=l*u,T=r.x,A=r.y,S=r.z;return a[0]=(1-(x+p))*T,a[1]=(m+_)*T,a[2]=(g-v)*T,a[3]=0,a[4]=(m-_)*A,a[5]=(1-(d+p))*A,a[6]=(f+y)*A,a[7]=0,a[8]=(g+v)*S,a[9]=(f-y)*S,a[10]=(1-(d+x))*S,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements,n=Xr.set(a[0],a[1],a[2]).length(),s=Xr.set(a[4],a[5],a[6]).length(),o=Xr.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),t.x=a[12],t.y=a[13],t.z=a[14],yi.copy(this);let l=1/n,h=1/s,c=1/o;return yi.elements[0]*=l,yi.elements[1]*=l,yi.elements[2]*=l,yi.elements[4]*=h,yi.elements[5]*=h,yi.elements[6]*=h,yi.elements[8]*=c,yi.elements[9]*=c,yi.elements[10]*=c,i.setFromRotationMatrix(yi),r.x=n,r.y=s,r.z=o,this}makePerspective(t,i,r,a,n,s,o=Ci,l=!1){let h=this.elements,c=2*n/(i-t),u=2*n/(r-a),d=(i+t)/(i-t),m=(r+a)/(r-a),g,x;if(l)g=n/(s-n),x=s*n/(s-n);else if(o===Ci)g=-(s+n)/(s-n),x=-2*s*n/(s-n);else if(o===as)g=-s/(s-n),x=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ci,l=!1){let h=this.elements,c=2/(i-t),u=2/(r-a),d=-(i+t)/(i-t),m=-(r+a)/(r-a),g,x;if(l)g=1/(s-n),x=s/(s-n);else if(o===Ci)g=-2/(s-n),x=-(s+n)/(s-n);else if(o===as)g=-1/(s-n),x=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=g,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Xr=new U,yi=new lt,uf=new U(0,0,0),pf=new U(1,1,1),tr=new U,Cn=new U,ri=new U,bh=new lt,Sh=new fa,Ar=class Cc{constructor(t=0,i=0,r=0,a=Cc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],u=a[2],d=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-it(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ar.DEFAULT_ORDER="XYZ";var wl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ff=0,Eh=new U,jr=new fa,Fi=new lt,Pn=new U,Ia=new U,mf=new U,gf=new fa,Th=new U(1,0,0),Ah=new U(0,1,0),Rh=new U(0,0,1),Ch={type:"added"},vf={type:"removed"},Yr={type:"childadded",child:null},to={type:"childremoved",child:null},Ii=class Qn extends pa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();let t=new U,i=new Ar,r=new fa,a=new U(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new lt},normalMatrix:{value:new et}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Qn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return jr.setFromAxisAngle(t,i),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,i){return jr.setFromAxisAngle(t,i),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,i){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?Pn.copy(t):Pn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ia,Pn,this.up):Fi.lookAt(Pn,Ia,this.up),this.quaternion.setFromRotationMatrix(Fi),a&&(Fi.extractRotation(a.matrixWorld),jr.setFromRotationMatrix(Fi),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(vf),to.child=t,this.dispatchEvent(to),to.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,t,mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ia,gf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];n(t.shapes,u)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),u=s(t.shapes),d=s(t.skeletons),m=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),m.length>0&&(r.animations=m),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}};Ii.DEFAULT_UP=new U(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _i=new U,Bi=new U,io=new U,Hi=new U,Kr=new U,Jr=new U,Ph=new U,ro=new U,ao=new U,no=new U,so=new vt,oo=new vt,lo=new vt,Da=class ia{constructor(t=new U,i=new U,r=new U){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),_i.subVectors(t,i),a.cross(_i);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){_i.subVectors(a,i),Bi.subVectors(r,i),io.subVectors(t,i);let s=_i.dot(_i),o=_i.dot(Bi),l=_i.dot(io),h=Bi.dot(Bi),c=Bi.dot(io),u=s*h-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,m=(h*l-o*c)*d,g=(s*c-o*l)*d;return n.set(1-m-g,g,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,Hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Hi.x),l.addScaledVector(s,Hi.y),l.addScaledVector(o,Hi.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return so.setScalar(0),oo.setScalar(0),lo.setScalar(0),so.fromBufferAttribute(t,i),oo.fromBufferAttribute(t,r),lo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(so,n.x),s.addScaledVector(oo,n.y),s.addScaledVector(lo,n.z),s}static isFrontFacing(t,i,r,a){return _i.subVectors(r,i),Bi.subVectors(t,i),_i.cross(Bi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),_i.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ia.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ia.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return ia.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return ia.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ia.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Kr.subVectors(a,r),Jr.subVectors(n,r),ro.subVectors(t,r);let l=Kr.dot(ro),h=Jr.dot(ro);if(l<=0&&h<=0)return i.copy(r);ao.subVectors(t,a);let c=Kr.dot(ao),u=Jr.dot(ao);if(c>=0&&u<=c)return i.copy(a);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return s=l/(l-c),i.copy(r).addScaledVector(Kr,s);no.subVectors(t,n);let m=Kr.dot(no),g=Jr.dot(no);if(g>=0&&m<=g)return i.copy(n);let x=m*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),i.copy(r).addScaledVector(Jr,o);let f=c*g-m*u;if(f<=0&&u-c>=0&&m-g>=0)return Ph.subVectors(n,a),o=(u-c)/(u-c+(m-g)),i.copy(a).addScaledVector(Ph,o);let p=1/(f+x+d);return s=x*p,o=d*p,i.copy(r).addScaledVector(Kr,s).addScaledVector(Jr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function ho(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,ot.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ot.workingColorSpace){if(e=yl(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ho(n,a,e+1/3),this.g=ho(n,a,e),this.b=ho(n,a,e-1/3)}return ot.colorSpaceToWorking(this,r),this}setStyle(e,t=ui){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let i=Pc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return ot.workingToColorSpace(Wt.copy(this),e),Math.round(it(Wt.r*255,0,255))*65536+Math.round(it(Wt.g*255,0,255))*256+Math.round(it(Wt.b*255,0,255))}getHexString(e=ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,r=Wt.g,a=Wt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=ui){ot.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,r=Wt.b;return e!==ui?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ir),this.setHSL(ir.h+e,ir.s+t,ir.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ir),e.getHSL(Ln);let i=za(ir.h,Ln.h,t),r=za(ir.s,Ln.s,t),a=za(ir.l,Ln.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new st;st.NAMES=Pc;var xf=0,Xa=class extends pa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=na,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wo,this.blendDst=bo,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=la,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==na&&(i.blending=this.blending),this.side!==sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wo&&(i.blendSrc=this.blendSrc),this.blendDst!==bo&&(i.blendDst=this.blendDst),this.blendEquation!==br&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==la&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Lc=class extends Xa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ar,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pt=new U,In=new ht,yf=0,mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ol,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXY(t,In.x,In.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=ut(t,this.array),i=ut(i,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ol&&(e.usage=this.usage),e}},Ic=class extends mt{constructor(e,t,i){super(new Uint8Array(e),t,i)}},Dc=class extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Uc=class extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Et=class extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},_f=0,di=new lt,co=new Ii,Zr=new U,ai=new Li,Ua=new Li,Nt=new U,Bt=class kc extends pa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tc(t)?Uc:Dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new et().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,i,r){return di.makeTranslation(t,i,r),this.applyMatrix4(di),this}scale(t,i,r){return di.makeScale(t,i,r),this.applyMatrix4(di),this}lookAt(t){return co.lookAt(t),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ai.setFromBufferAttribute(n),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let r=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(ai.min,Ua.min),ai.expandByPoint(Nt),Nt.addVectors(ai.max,Ua.max),ai.expandByPoint(Nt)):(ai.expandByPoint(Ua.min),ai.expandByPoint(Ua.max))}ai.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Nt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Nt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Nt.fromBufferAttribute(o,h),l&&(Zr.fromBufferAttribute(t,h),Nt.add(Zr)),a=Math.max(a,r.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<r.count;L++)o[L]=new U,l[L]=new U;let h=new U,c=new U,u=new U,d=new ht,m=new ht,g=new ht,x=new U,f=new U;function p(L,b,w){h.fromBufferAttribute(r,L),c.fromBufferAttribute(r,b),u.fromBufferAttribute(r,w),d.fromBufferAttribute(n,L),m.fromBufferAttribute(n,b),g.fromBufferAttribute(n,w),c.sub(h),u.sub(h),m.sub(d),g.sub(d);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(C),f.copy(u).multiplyScalar(m.x).addScaledVector(c,-g.x).multiplyScalar(C),o[L].add(x),o[b].add(x),o[w].add(x),l[L].add(f),l[b].add(f),l[w].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,b=y.length;L<b;++L){let w=y[L],C=w.start,O=w.count;for(let F=C,B=C+O;F<B;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new U,_=new U,T=new U,A=new U;function S(L){T.fromBufferAttribute(a,L),A.copy(T);let b=o[L];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(A,b);let w=_.dot(l[L])<0?-1:1;s.setXYZW(L,v.x,v.y,v.z,w)}for(let L=0,b=y.length;L<b;++L){let w=y[L],C=w.start,O=w.count;for(let F=C,B=C+O;F<B;F+=3)S(t.getX(F+0)),S(t.getX(F+1)),S(t.getX(F+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new mt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,m=r.count;d<m;d++)r.setXYZ(d,0,0,0);let a=new U,n=new U,s=new U,o=new U,l=new U,h=new U,c=new U,u=new U;if(t)for(let d=0,m=t.count;d<m;d+=3){let g=t.getX(d+0),x=t.getX(d+1),f=t.getX(d+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,f),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,f),o.add(c),l.add(c),h.add(c),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(f,h.x,h.y,h.z)}else for(let d=0,m=i.count;d<m;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),c.subVectors(s,n),u.subVectors(a,n),c.cross(u),r.setXYZ(d+0,c.x,c.y,c.z),r.setXYZ(d+1,c.x,c.y,c.z),r.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Nt.fromBufferAttribute(t,i),Nt.normalize(),t.setXYZ(i,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),m=0,g=0;for(let x=0,f=l.length;x<f;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*c;for(let p=0;p<c;p++)d[g++]=h[m++]}return new mt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new kc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],m=t(d,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let m=h[u];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],u=n[h];for(let d=0,m=u.length;d<m;d++)c.push(u[d].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let u=s[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lh=new lt,xr=new Ml,Dn=new Rr,Ih=new U,Un=new U,kn=new U,Nn=new U,uo=new U,zn=new U,Dh=new U,On=new U,St=class extends Ii{constructor(e=new Bt,t=new Lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){zn.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let h=s[o],c=a[o];h!==0&&(uo.fromBufferAttribute(c,e),n?zn.addScaledVector(uo,h):zn.addScaledVector(uo.sub(t),h))}t.add(zn)}return t}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dn.copy(i.boundingSphere),Dn.applyMatrix4(a),xr.copy(e.ray).recast(e.near),!(Dn.containsPoint(xr.origin)===!1&&(xr.intersectSphere(Dn,Ih)===null||xr.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Lh.copy(a).invert(),xr.copy(e.ray).applyMatrix4(Lh),!(i.boundingBox!==null&&xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,g=u.length;m<g;m++){let x=u[m],f=n[x.materialIndex],p=Math.max(x.start,d.start),y=Math.min(s.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,_=y;v<_;v+=3){let T=s.getX(v),A=s.getX(v+1),S=s.getX(v+2);r=Fn(this,f,e,i,l,h,c,T,A,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(s.count,d.start+d.count);for(let x=m,f=g;x<f;x+=3){let p=s.getX(x),y=s.getX(x+1),v=s.getX(x+2);r=Fn(this,n,e,i,l,h,c,p,y,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,g=u.length;m<g;m++){let x=u[m],f=n[x.materialIndex],p=Math.max(x.start,d.start),y=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=p,_=y;v<_;v+=3){let T=v,A=v+1,S=v+2;r=Fn(this,f,e,i,l,h,c,T,A,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=m,f=g;x<f;x+=3){let p=x,y=x+1,v=x+2;r=Fn(this,n,e,i,l,h,c,p,y,v),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Mf(e,t,i,r,a,n,s,o){let l;if(t.side===Xt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===sr,o),l===null)return null;On.copy(o),On.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(On);return h<i.near||h>i.far?null:{distance:h,point:On.clone(),object:e}}function Fn(e,t,i,r,a,n,s,o,l,h){e.getVertexPosition(o,Un),e.getVertexPosition(l,kn),e.getVertexPosition(h,Nn);let c=Mf(e,t,i,r,Un,kn,Nn,Dh);if(c){let u=new U;Da.getBarycoord(Dh,Un,kn,Nn,u),a&&(c.uv=Da.getInterpolatedAttribute(a,o,l,h,u,new ht)),n&&(c.uv1=Da.getInterpolatedAttribute(n,o,l,h,u,new ht)),s&&(c.normal=Da.getInterpolatedAttribute(s,o,l,h,u,new U),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new U,materialIndex:0};Da.getNormal(Un,kn,Nn,d.normal),c.face=d,c.barycoord=u}return c}var bl=class Nc extends Bt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],u=[],d=0,m=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2));function g(x,f,p,y,v,_,T,A,S,L,b){let w=_/S,C=T/L,O=_/2,F=T/2,B=A/2,q=S+1,D=L+1,X=0,V=0,Q=new U;for(let ne=0;ne<D;ne++){let ue=ne*C-F;for(let Ne=0;Ne<q;Ne++){let le=Ne*w-O;Q[x]=le*y,Q[f]=ue*v,Q[p]=B,h.push(Q.x,Q.y,Q.z),Q[x]=0,Q[f]=0,Q[p]=A>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(Ne/S),u.push(1-ne/L),X+=1}}for(let ne=0;ne<L;ne++)for(let ue=0;ue<S;ue++){let Ne=d+ue+q*ne,le=d+ue+q*(ne+1),H=d+(ue+1)+q*(ne+1),ee=d+(ue+1)+q*ne;l.push(Ne,le,ee),l.push(le,H,ee),V+=6}o.addGroup(m,V,b),m+=V,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ua(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone():Array.isArray(a)?t[i][r]=a.slice():t[i][r]=a}}return t}function Jt(e){let t={};for(let i=0;i<e.length;i++){let r=ua(e[i]);for(let a in r)t[a]=r[a]}return t}function wf(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function zc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ot.workingColorSpace}var bf={clone:ua,merge:Jt},Sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends Xa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ua(e.uniforms),this.uniformsGroups=wf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},os=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new U,Uh=new ht,kh=new ht,It=class extends os{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(Na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rr.x,rr.y).multiplyScalar(-e/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rr.x,rr.y).multiplyScalar(-e/rr.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,kh),t.subVectors(kh,Uh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Na*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$r=-90,Qr=1,Tf=class extends Ii{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new It($r,Qr,e,t);r.layers=this.layers,this.add(r);let a=new It($r,Qr,e,t);a.layers=this.layers,this.add(a);let n=new It($r,Qr,e,t);n.layers=this.layers,this.add(n);let s=new It($r,Qr,e,t);s.layers=this.layers,this.add(s);let o=new It($r,Qr,e,t);o.layers=this.layers,this.add(o);let l=new It($r,Qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===as)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,a),e.setRenderTarget(i,1,r),e.render(t,n),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(c,u,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Oc=class extends fi{constructor(e=[],t=ha,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Af=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Oc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bl(5,5,5),a=new _t({name:"CubemapFromEquirect",uniforms:ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:Pi});a.uniforms.tEquirect.value=t;let n=new St(r,a),s=t.minFilter;return t.minFilter===qt&&(t.minFilter=Rt),new Tf(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},qi=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rf={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let g of e.hand.values()){let x=t.getJointPose(g,i),f=this._getHandJoint(l,g);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=h.position.distanceTo(c.position),d=.02,m=.005;l.inputState.pinching&&u>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Rf)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ls=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ar,this.environmentIntensity=1,this.environmentRotation=new Ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ol,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new U,ma=class Fc{constructor(t,i,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.applyMatrix4(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.applyNormalMatrix(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Kt.fromBufferAttribute(this,i),Kt.transformDirection(t),this.setXYZ(i,Kt.x,Kt.y,Kt.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Mi(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=ut(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=ut(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Mi(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Mi(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Mi(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Mi(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=ut(i,this.array),r=ut(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=ut(i,this.array),r=ut(r,this.array),a=ut(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this}setXYZW(t,i,r,a,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=ut(i,this.array),r=ut(r,this.array),a=ut(a,this.array),n=ut(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=a,this.data.array[t+3]=n,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return new mt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let a=r*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)i.push(this.data.array[a+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},or=class extends fi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Dt,h=Dt,c,u){super(null,n,s,o,l,h,r,a,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Bc=class extends mt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fo=new U,Cf=new U,Pf=new et,Gi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=fo.subVectors(i,t).cross(Cf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(fo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Pf.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},yr=new Rr,Lf=new ht(.5,.5),Bn=new U,ga=class{constructor(e=new Gi,t=new Gi,i=new Gi,r=new Gi,a=new Gi,n=new Gi){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],u=a[6],d=a[7],m=a[8],g=a[9],x=a[10],f=a[11],p=a[12],y=a[13],v=a[14],_=a[15];if(r[0].setComponents(l-n,d-h,f-m,_-p).normalize(),r[1].setComponents(l+n,d+h,f+m,_+p).normalize(),r[2].setComponents(l+s,d+c,f+g,_+y).normalize(),r[3].setComponents(l-s,d-c,f-g,_-y).normalize(),i)r[4].setComponents(o,u,x,v).normalize(),r[5].setComponents(l-o,d-u,f-x,_-v).normalize();else if(r[4].setComponents(l-o,d-u,f-x,_-v).normalize(),t===Ci)r[5].setComponents(l+o,d+u,f+x,_+v).normalize();else if(t===as)r[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Lf.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bn.x=r.normal.x>0?e.max.x:e.min.x,Bn.y=r.normal.y>0?e.max.y:e.min.y,Bn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=class extends Xa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nh=new lt,hl=new Ml,Hn=new Rr,Vn=new U,Hc=class extends Ii{constructor(e=new Bt,t=new If){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(r),Hn.radius+=a,e.ray.intersectsSphere(Hn)===!1)return;Nh.copy(r).invert(),hl.copy(e.ray).applyMatrix4(Nh);let s=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),u=Math.min(l.count,n.start+n.count);for(let d=c,m=u;d<m;d++){let g=l.getX(d);Vn.fromBufferAttribute(h,g),zh(Vn,g,o,r,e,t,this)}}else{let c=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let d=c,m=u;d<m;d++)Vn.fromBufferAttribute(h,d),zh(Vn,d,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function zh(e,t,i,r,a,n,s){let o=hl.distanceSqToPoint(e);if(o<i){let l=new U;hl.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var va=class extends fi{constructor(e,t,i=bi,r,a,n,s=Dt,o=Dt,l,h=Ba,c=1){if(h!==Ba&&h!==Ha)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _l(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},lr=class Vc extends Bt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,u=t/o,d=i/l,m=[],g=[],x=[],f=[];for(let p=0;p<c;p++){let y=p*d-s;for(let v=0;v<h;v++){let _=v*u-n;g.push(_,-y,0),x.push(0,0,1),f.push(v/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let v=y+h*p,_=y+h*(p+1),T=y+1+h*(p+1),A=y+1+h*p;m.push(v,_,A),m.push(_,T,A)}this.setIndex(m),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.width,t.height,t.widthSegments,t.heightSegments)}},Gc=class Wc extends Bt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],u=new U,d=new U,m=[],g=[],x=[],f=[];for(let p=0;p<=r;p++){let y=[],v=p/r,_=0;p===0&&s===0?_=.5/i:p===r&&l===Math.PI&&(_=-.5/i);for(let T=0;T<=i;T++){let A=T/i;u.x=-t*Math.cos(a+A*n)*Math.sin(s+v*o),u.y=t*Math.cos(s+v*o),u.z=t*Math.sin(a+A*n)*Math.sin(s+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),f.push(A+_,1-v),y.push(h++)}c.push(y)}for(let p=0;p<r;p++)for(let y=0;y<i;y++){let v=c[p][y+1],_=c[p][y],T=c[p+1][y],A=c[p+1][y+1];(p!==0||s>0)&&m.push(v,_,A),(p!==r-1||l<Math.PI)&&m.push(_,T,A)}this.setIndex(m),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(x,3)),this.setAttribute("uv",new Et(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},El=class extends Xa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Df=class extends Xa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gn(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Uf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];e:{t:{let n;i:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break t}n=t.length;break i}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break t}n=i,i=0;break i}break e}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kf=class extends hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case fh:a=e,s=2*t-i;break;case mh:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case fh:n=e,o=2*i-t;break;case mh:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-t)/(r-t),g=m*m,x=g*m,f=-u*x+2*u*g-u*m,p=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*m+1,y=(-1-d)*x+(1.5+d)*g+.5*m,v=d*x-d*g;for(let _=0;_!==s;++_)a[_]=f*n[h+_]+p*n[l+_]+y*n[o+_]+v*n[c+_];return a}},Nf=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let u=0;u!==s;++u)a[u]=n[l+u]*c+n[o+u]*h;return a}},zf=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gn(t,this.TimeBufferType),this.values=Gn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gn(e.times,Array),values:Gn(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case is:t=this.InterpolantFactoryMethodDiscrete;break;case sl:t=this.InterpolantFactoryMethodLinear;break;case qs:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return is;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return qs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Uf(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===qs,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let m=0;m!==i;++m){let g=t[c+m];if(g!==t[u+m]||g!==t[d+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=sl;var ja=class extends Di{constructor(e,t,i){super(e,t,i)}};ja.prototype.ValueTypeName="bool";ja.prototype.ValueBufferType=Array;ja.prototype.DefaultInterpolation=is;ja.prototype.InterpolantFactoryMethodLinear=void 0;ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Of=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Of.prototype.ValueTypeName="color";var Ff=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Ff.prototype.ValueTypeName="number";var Bf=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)fa.slerpFlat(a,0,n,l-s,n,l,o);return a}},qc=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}};qc.prototype.ValueTypeName="quaternion";qc.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Di{constructor(e,t,i){super(e,t,i)}};Ya.prototype.ValueTypeName="string";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=is;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Hf=class extends Di{constructor(e,t,i,r){super(e,t,i,r)}};Hf.prototype.ValueTypeName="vector";var mo={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(this.files[e]=t)},get:function(e){if(this.enabled!==!1)return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}},Vf=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,u=l.length;c<u;c+=2){let d=l[c],m=l[c+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gf=new Vf,Tl=class{constructor(e){this.manager=e!==void 0?e:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=new WeakMap,Wf=class extends Tl{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=mo.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let c=ea.get(n);c===void 0&&(c=[],ea.set(n,c)),c.push({onLoad:t,onError:r})}return n}let s=Ga("img");function o(){h(),t&&t(this);let c=ea.get(this)||[];for(let u=0;u<c.length;u++){let d=c[u];d.onLoad&&d.onLoad(this)}ea.delete(this),a.manager.itemEnd(e)}function l(c){h(),r&&r(c),mo.remove(`image:${e}`);let u=ea.get(this)||[];for(let d=0;d<u.length;d++){let m=u[d];m.onError&&m.onError(c)}ea.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),mo.add(`image:${e}`,s),a.manager.itemStart(e),s.src=e,s}},Xc=class extends Tl{constructor(e){super(e)}load(e,t,i,r){let a=new fi,n=new Wf(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ui=class extends os{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cs=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},qf=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Al="\\[\\]\\.:\\/",Xf=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",jf="[^"+Al.replace("\\.","")+"]",Yf=/((?:WC+[\/:])*)/.source.replace("WC",Rl),Kf=/(WCOD+)?/.source.replace("WCOD",jf),Jf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),Zf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),$f=new RegExp("^"+Yf+Kf+Jf+Zf+"$"),Qf=["material","materials","bones","map"],em=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class ra{constructor(t,i,r){this.path=i,this.parsedPath=r||ra.parseTrackName(i),this.node=ra.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ra.Composite(t,i,r):new ra(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xf,"")}static parseTrackName(t){let i=$f.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Qf.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ra.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=em;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $y=new Float32Array(1),jc=class extends Sl{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Oh=new lt,Yc=class{constructor(e,t,i=0,r=1/0){this.ray=new Ml(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Oh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Oh),this}intersectObject(e,t=!0,i=[]){return cl(e,this,i,t),i.sort(Fh),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)cl(e[r],this,i,t);return i.sort(Fh),i}};function Fh(e,t){return e.distance-t.distance}function cl(e,t,i,r){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,i)===!1&&(a=!1),a===!0&&r===!0){let n=e.children;for(let s=0,o=n.length;s<o;s++)cl(n[s],t,i,!0)}}function Bh(e,t,i,r){let a=tm(r);switch(i){case vc:return e*t;case qa:return e*t/a.components*a.byteLength;case ml:return e*t/a.components*a.byteLength;case yc:return e*t*2/a.components*a.byteLength;case gl:return e*t*2/a.components*a.byteLength;case xc:return e*t*3/a.components*a.byteLength;case wi:return e*t*4/a.components*a.byteLength;case vl:return e*t*4/a.components*a.byteLength;case jn:case Yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Kn:case Jn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ko:case zo:return Math.max(e,16)*Math.max(t,8)/4;case Uo:case No:return Math.max(e,8)*Math.max(t,8)/2;case Oo:case Fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Vo:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Go:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Xo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case jo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case $o:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case el:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Zn:case tl:case il:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _c:case rl:return Math.ceil(e/4)*Math.ceil(t/4)*8;case al:case nl:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function tm(e){switch(e){case Yi:case fc:return{byteLength:1,components:1};case Oa:case mc:case Wa:return{byteLength:2,components:1};case pl:case fl:return{byteLength:2,components:4};case bi:case ul:case Wi:return{byteLength:4,components:1};case gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"179"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="179");/**
* @license
* Copyright 2010-2025 Three.js Authors
* SPDX-License-Identifier: MIT
*/function Kc(){let e=null,t=!1,i=null,r=null;function a(n,s){i(n,s),r=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function im(e){let t=new WeakMap;function i(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,h,c),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=e.HALF_FLOAT:m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,h){let c=l.array,u=l.updateRanges;if(e.bindBuffer(h,o),u.length===0)e.bufferSubData(h,0,c);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],x=u[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];e.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,l),h.version=o.version}}return{get:a,remove:n,update:s}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,Jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e0=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,i0=`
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
#endif`,r0=`#if defined( RE_IndirectDiffuse )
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
#endif`,a0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,v0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Pg=`uniform float size;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ug=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:nm,alphamap_pars_fragment:sm,alphatest_fragment:om,alphatest_pars_fragment:lm,aomap_fragment:hm,aomap_pars_fragment:cm,batching_pars_vertex:dm,batching_vertex:um,begin_vertex:pm,beginnormal_vertex:fm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:vm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:_m,clipping_planes_vertex:Mm,color_fragment:wm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:Em,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Pm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Um,envmap_fragment:km,envmap_common_pars_fragment:Nm,envmap_pars_fragment:zm,envmap_pars_vertex:Om,envmap_physical_pars_fragment:Km,envmap_vertex:Fm,fog_vertex:Bm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:qm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:jm,lights_pars_begin:Ym,lights_toon_fragment:Jm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Qm,lights_physical_fragment:e0,lights_physical_pars_fragment:t0,lights_fragment_begin:i0,lights_fragment_maps:r0,lights_fragment_end:a0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:h0,map_pars_fragment:c0,map_particle_fragment:d0,map_particle_pars_fragment:u0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:f0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:v0,morphtarget_pars_vertex:x0,morphtarget_vertex:y0,normal_fragment_begin:_0,normal_fragment_maps:M0,normal_pars_fragment:w0,normal_pars_vertex:b0,normal_vertex:S0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:I0,project_vertex:D0,dithering_fragment:U0,dithering_pars_fragment:k0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:z0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:F0,shadowmap_vertex:B0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:q0,specularmap_fragment:X0,specularmap_pars_fragment:j0,tonemapping_fragment:Y0,tonemapping_pars_fragment:K0,transmission_fragment:J0,transmission_pars_fragment:Z0,uv_pars_fragment:$0,uv_pars_vertex:Q0,uv_vertex:eg,worldpos_vertex:tg,background_vert:ig,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:ng,cube_vert:sg,cube_frag:og,depth_vert:lg,depth_frag:hg,distanceRGBA_vert:cg,distanceRGBA_frag:dg,equirect_vert:ug,equirect_frag:pg,linedashed_vert:fg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:yg,meshmatcap_vert:_g,meshmatcap_frag:Mg,meshnormal_vert:wg,meshnormal_frag:bg,meshphong_vert:Sg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Pg,points_frag:Lg,shadow_vert:Ig,shadow_frag:Dg,sprite_vert:Ug,sprite_frag:kg},ge={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ri={basic:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Jt([ge.points,ge.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Jt([ge.common,ge.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Jt([ge.sprite,ge.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Jt([ge.common,ge.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Jt([ge.lights,ge.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ri.physical={uniforms:Jt([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Wn={r:0,b:0,g:0},_r=new Ar,Ng=new lt;function zg(e,t,i,r,a,n,s){let o=new st(0),l=n===!0?0:1,h,c,u=null,d=0,m=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?i:t).get(_)),_}function x(v){let _=!1,T=g(v);T===null?p(o,l):T&&T.isColor&&(p(T,1),_=!0);let A=e.xr.getEnvironmentBlendMode();A==="additive"?r.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function f(v,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===ns)?(c===void 0&&(c=new St(new bl(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:ua(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,S,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(c)),_r.copy(_.backgroundRotation),_r.x*=-1,_r.y*=-1,_r.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),c.material.uniforms.envMap.value=T,c.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(_r)),c.material.toneMapped=ot.getTransfer(T.colorSpace)!==ft,(u!==T||d!==T.version||m!==e.toneMapping)&&(c.material.needsUpdate=!0,u=T,d=T.version,m=e.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(h===void 0&&(h=new St(new lr(2,2),new _t({name:"BackgroundMaterial",uniforms:ua(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(h)),h.material.uniforms.t2D.value=T,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ot.getTransfer(T.colorSpace)!==ft,T.matrixAutoUpdate===!0&&T.updateMatrix(),h.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,m=e.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function p(v,_){v.getRGB(Wn,zc(e)),r.buffers.color.setClear(Wn.r,Wn.g,Wn.b,_,s)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,_=1){o.set(v),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:f,dispose:y}}function Og(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(w,C,O,F,B){let q=!1,D=u(F,O,C);n!==D&&(n=D,h(n.object)),q=m(w,F,O,B),q&&g(w,F,O,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,_(w,C,O,F),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function h(w){return e.bindVertexArray(w)}function c(w){return e.deleteVertexArray(w)}function u(w,C,O){let F=O.wireframe===!0,B=r[w.id];B===void 0&&(B={},r[w.id]=B);let q=B[C.id];q===void 0&&(q={},B[C.id]=q);let D=q[F];return D===void 0&&(D=d(l()),q[F]=D),D}function d(w){let C=[],O=[],F=[];for(let B=0;B<i;B++)C[B]=0,O[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:F,object:w,attributes:{},index:null}}function m(w,C,O,F){let B=n.attributes,q=C.attributes,D=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let Q=B[V],ne=q[V];if(ne===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(ne=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(ne=w.instanceColor)),Q===void 0||Q.attribute!==ne||ne&&Q.data!==ne.data)return!0;D++}return n.attributesNum!==D||n.index!==F}function g(w,C,O,F){let B={},q=C.attributes,D=0,X=O.getAttributes();for(let V in X)if(X[V].location>=0){let Q=q[V];Q===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor));let ne={};ne.attribute=Q,Q&&Q.data&&(ne.data=Q.data),B[V]=ne,D++}n.attributes=B,n.attributesNum=D,n.index=F}function x(){let w=n.newAttributes;for(let C=0,O=w.length;C<O;C++)w[C]=0}function f(w){p(w,0)}function p(w,C){let O=n.newAttributes,F=n.enabledAttributes,B=n.attributeDivisors;O[w]=1,F[w]===0&&(e.enableVertexAttribArray(w),F[w]=1),B[w]!==C&&(e.vertexAttribDivisor(w,C),B[w]=C)}function y(){let w=n.newAttributes,C=n.enabledAttributes;for(let O=0,F=C.length;O<F;O++)C[O]!==w[O]&&(e.disableVertexAttribArray(O),C[O]=0)}function v(w,C,O,F,B,q,D){D===!0?e.vertexAttribIPointer(w,C,O,B,q):e.vertexAttribPointer(w,C,O,F,B,q)}function _(w,C,O,F){x();let B=F.attributes,q=O.getAttributes(),D=C.defaultAttributeValues;for(let X in q){let V=q[X];if(V.location>=0){let Q=B[X];if(Q===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),Q!==void 0){let ne=Q.normalized,ue=Q.itemSize,Ne=t.get(Q);if(Ne===void 0)continue;let le=Ne.buffer,H=Ne.type,ee=Ne.bytesPerElement,ce=H===e.INT||H===e.UNSIGNED_INT||Q.gpuType===ul;if(Q.isInterleavedBufferAttribute){let pe=Q.data,we=pe.stride,Z=Q.offset;if(pe.isInstancedInterleavedBuffer){for(let Ae=0;Ae<V.locationSize;Ae++)p(V.location+Ae,pe.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<V.locationSize;Ae++)f(V.location+Ae);e.bindBuffer(e.ARRAY_BUFFER,le);for(let Ae=0;Ae<V.locationSize;Ae++)v(V.location+Ae,ue/V.locationSize,H,ne,we*ee,(Z+ue/V.locationSize*Ae)*ee,ce)}else{if(Q.isInstancedBufferAttribute){for(let pe=0;pe<V.locationSize;pe++)p(V.location+pe,Q.meshPerAttribute);w.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pe=0;pe<V.locationSize;pe++)f(V.location+pe);e.bindBuffer(e.ARRAY_BUFFER,le);for(let pe=0;pe<V.locationSize;pe++)v(V.location+pe,ue/V.locationSize,H,ne,ue*ee,ue/V.locationSize*pe*ee,ce)}}else if(D!==void 0){let ne=D[X];if(ne!==void 0)switch(ne.length){case 2:e.vertexAttrib2fv(V.location,ne);break;case 3:e.vertexAttrib3fv(V.location,ne);break;case 4:e.vertexAttrib4fv(V.location,ne);break;default:e.vertexAttrib1fv(V.location,ne)}}}}y()}function T(){L();for(let w in r){let C=r[w];for(let O in C){let F=C[O];for(let B in F)c(F[B].object),delete F[B];delete C[O]}delete r[w]}}function A(w){if(r[w.id]===void 0)return;let C=r[w.id];for(let O in C){let F=C[O];for(let B in F)c(F[B].object),delete F[B];delete C[O]}delete r[w.id]}function S(w){for(let C in r){let O=r[C];if(O[w.id]===void 0)continue;let F=O[w.id];for(let B in F)c(F[B].object),delete F[B];delete O[w.id]}}function L(){b(),s=!0,n!==a&&(n=a,h(n.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:L,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:f,disableUnusedAttributes:y}}function Fg(e,t,i){let r;function a(h){r=h}function n(h,c){e.drawArrays(r,h,c),i.update(c,r,1)}function s(h,c,u){u!==0&&(e.drawArraysInstanced(r,h,c,u),i.update(c,r,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,c,0,u);let d=0;for(let m=0;m<u;m++)d+=c[m];i.update(d,r,1)}function l(h,c,u,d){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)s(h[g],c[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(r,h,0,c,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*d[x];i.update(g,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Bg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(S){return!(S!==wi&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let L=S===Wa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Yi&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Wi&&!L)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:A}}function Hg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Gi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||r!==0||a;return a=d,r=u.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,x=u.clipIntersection,f=u.clipShadows,p=e.get(u);if(!a||g===null||g.length===0||n&&!f)n?c(null):h();else{let y=n?0:r,v=y*4,_=p.clippingState||null;l.value=_,_=c(g,d,v,m);for(let T=0;T!==v;++T)_[T]=i[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(u,d,m,g){let x=u!==null?u.length:0,f=null;if(x!==0){if(f=l.value,g!==!0||f===null){let p=m+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,_=m;v!==x;++v,_+=4)s.copy(u[v]).applyMatrix4(y,o),s.normal.toArray(f,_),f[_+3]=s.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}function Vg(e){let t=new WeakMap;function i(s,o){return o===Lo?s.mapping=ha:o===Io&&(s.mapping=ca),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===Lo||o===Io)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let h=new Af(l.height);return h.fromEquirectangularTexture(e,s),t.set(s,h),s.addEventListener("dispose",a),i(h.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function n(){t=new WeakMap}return{get:r,dispose:n}}var aa=4,Hh=[.125,.215,.35,.446,.526,.582],Sr=20,go=new Ui,Vh=new st,vo=null,xo=0,yo=0,_o=!1,wr=(1+Math.sqrt(5))/2,ta=1/wr,Gh=[new U(-wr,ta,0),new U(wr,ta,0),new U(-ta,0,wr),new U(ta,0,wr),new U(0,wr,-ta),new U(0,wr,ta),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Gg=new U,Wh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,a={}){let{size:n=256,position:s=Gg}=a;vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(vo,xo,yo),this._renderer.xr.enabled=_o,e.scissorTest=!1,qn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ha||e.mapping===ca?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),vo=this._renderer.getRenderTarget(),xo=this._renderer.getActiveCubeFace(),yo=this._renderer.getActiveMipmapLevel(),_o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Rt,minFilter:Rt,generateMipmaps:!1,type:Wa,format:wi,colorSpace:da,depthBuffer:!1},r=qh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qh(e,t,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(a)),this._blurMaterial=qg(a,e,t)}return r}_compileMaterial(e){let t=new St(this._lodPlanes[0],e);this._renderer.compile(t,go)}_sceneToCubeUV(e,t,i,r,a){let n=new It(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,h=l.autoClear,c=l.toneMapping;l.getClearColor(Vh),l.toneMapping=nr,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new Lc({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),d=new St(new bl,u),m=!1,g=e.background;g?g.isColor&&(u.color.copy(g),e.background=null,m=!0):(u.color.copy(Vh),m=!0);for(let x=0;x<6;x++){let f=x%3;f===0?(n.up.set(0,s[x],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[x],a.y,a.z)):f===1?(n.up.set(0,0,s[x]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[x],a.z)):(n.up.set(0,s[x],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[x]));let p=this._cubeSize;qn(r,f*p,x>2?p:0,p,p),l.setRenderTarget(r),m&&l.render(d,n),l.render(e,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=c,l.autoClear=h,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ha||e.mapping===ca;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xh());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new St(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=e;let o=this._cubeSize;qn(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(n,go)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Gh[(r-a-1)%Gh.length];this._blur(e,a-1,a,n,s)}t.autoClear=i}_blur(e,t,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(e,n,t,i,r,"latitudinal",a),this._halfBlur(n,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,c=new St(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*Sr-1),g=a/m,x=isFinite(a)?1+Math.floor(h*g):Sr;x>Sr&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Sr}`);let f=[],p=0;for(let A=0;A<Sr;++A){let S=A/g,L=Math.exp(-S*S/2);f.push(L),A===0?p+=L:A<x&&(p+=2*L)}for(let A=0;A<f.length;A++)f[A]=f[A]/p;u.envMap.value=e.texture,u.samples.value=x,u.weights.value=f,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:y}=this;u.dTheta.value=m,u.mipInt.value=y-i;let v=this._sizeLods[r],_=3*v*(r>y-aa?r-y+aa:0),T=4*(this._cubeSize-v);qn(t,_,T,3*v,2*v),o.setRenderTarget(t),o.render(c,go)}};function Wg(e){let t=[],i=[],r=[],a=e,n=e-aa+1+Hh.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>e-aa?l=Hh[s-e+aa-1]:s===0&&(l=0),r.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],m=6,g=6,x=3,f=2,p=1,y=new Float32Array(x*g*m),v=new Float32Array(f*g*m),_=new Float32Array(p*g*m);for(let A=0;A<m;A++){let S=A%3*2/3-1,L=A>2?0:-1,b=[S,L,0,S+2/3,L,0,S+2/3,L+1,0,S,L,0,S+2/3,L+1,0,S,L+1,0];y.set(b,x*g*A),v.set(d,f*g*A);let w=[A,A,A,A,A,A];_.set(w,p*g*A)}let T=new Bt;T.setAttribute("position",new mt(y,x)),T.setAttribute("uv",new mt(v,f)),T.setAttribute("faceIndex",new mt(_,p)),t.push(T),a>aa&&a--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function qh(e,t,i){let r=new jt(e,t,i);return r.texture.mapping=ns,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function qn(e,t,i,r,a){e.viewport.set(t,i,r,a),e.scissor.set(t,i,r,a)}function qg(e,t,i){let r=new Float32Array(Sr),a=new U(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Xh(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cl(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function jh(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Cl(){return`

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
	`}function Xg(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,h=l===Lo||l===Io,c=l===ha||l===ca;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Wh(e)),u=h?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return h&&m&&m.height>0||c&&m&&a(m)?(i===null&&(i=new Wh(e)),u=h?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function n(o){let l=o.target;l.removeEventListener("dispose",n);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function jg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a;switch(r){case"WEBGL_depth_texture":a=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=e.getExtension(r)}return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&sa("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Yg(e,t,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete a[d.id];let m=n.get(d);m&&(t.remove(m),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],e.ARRAY_BUFFER)}function h(u){let d=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],A=y[v+1],S=y[v+2];d.push(T,A,A,S,S,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,A=v+1,S=v+2;d.push(T,A,A,S,S,T)}}else return;let f=new(Tc(d)?Uc:Dc)(d,1);f.version=x;let p=n.get(u);p&&t.remove(p),n.set(u,f)}function c(u){let d=n.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&h(u)}else h(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Kg(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,m){e.drawElements(r,m,n,d*s),i.update(m,r,1)}function h(d,m,g){g!==0&&(e.drawElementsInstanced(r,m,n,d*s,g),i.update(m,r,g))}function c(d,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,m,0,n,d,0,g);let x=0;for(let f=0;f<g;f++)x+=m[f];i.update(x,r,1)}function u(d,m,g,x){if(g===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)h(d[p]/s,m[p],x[p]);else{f.multiDrawElementsInstancedWEBGL(r,m,0,n,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=m[y]*x[y];i.update(p,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Jg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Zg(e,t,i){let r=new WeakMap,a=new vt;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=r.get(o);if(d===void 0||d.count!==u){let m=function(){L.dispose(),r.delete(o),o.removeEventListener("dispose",m)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;g===!0&&(_=1),x===!0&&(_=2),f===!0&&(_=3);let T=o.attributes.position.count*_,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let S=new Float32Array(T*A*4*u),L=new Rc(S,T,A,u);L.type=Wi,L.needsUpdate=!0;let b=_*4;for(let w=0;w<u;w++){let C=p[w],O=y[w],F=v[w],B=T*A*4*w;for(let q=0;q<C.count;q++){let D=q*b;g===!0&&(a.fromBufferAttribute(C,q),S[B+D+0]=a.x,S[B+D+1]=a.y,S[B+D+2]=a.z,S[B+D+3]=0),x===!0&&(a.fromBufferAttribute(O,q),S[B+D+4]=a.x,S[B+D+5]=a.y,S[B+D+6]=a.z,S[B+D+7]=0),f===!0&&(a.fromBufferAttribute(F,q),S[B+D+8]=a.x,S[B+D+9]=a.y,S[B+D+10]=a.z,S[B+D+11]=F.itemSize===4?a.w:1)}}d={count:u,texture:L,size:new ht(T,A)},r.set(o,d),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:n}}function $g(e,t,i,r){let a=new WeakMap;function n(l){let h=r.render.frame,c=l.geometry,u=t.get(l,c);if(a.get(u)!==h&&(t.update(u),a.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==h&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),a.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return u}function s(){a=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:n,dispose:s}}var Jc=new fi,Yh=new va(1,1),Zc=new Rc,$c=new ss,Qc=new Oc,Kh=[],Jh=[],Zh=new Float32Array(16),$h=new Float32Array(9),Qh=new Float32Array(4);function xa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Kh[a];if(n===void 0&&(n=new Float32Array(a),Kh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ut(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function kt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ds(e,t){let i=Jh[t];i===void 0&&(i=new Int32Array(t),Jh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Qg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function e1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2fv(this.addr,t),kt(i,t)}}function t1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ut(i,t))return;e.uniform3fv(this.addr,t),kt(i,t)}}function i1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4fv(this.addr,t),kt(i,t)}}function r1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(i,t)}else{if(Ut(i,r))return;Qh.set(r),e.uniformMatrix2fv(this.addr,!1,Qh),kt(i,r)}}function a1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(i,t)}else{if(Ut(i,r))return;$h.set(r),e.uniformMatrix3fv(this.addr,!1,$h),kt(i,r)}}function n1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ut(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(i,t)}else{if(Ut(i,r))return;Zh.set(r),e.uniformMatrix4fv(this.addr,!1,Zh),kt(i,r)}}function s1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function o1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2iv(this.addr,t),kt(i,t)}}function l1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3iv(this.addr,t),kt(i,t)}}function h1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4iv(this.addr,t),kt(i,t)}}function c1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function d1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ut(i,t))return;e.uniform2uiv(this.addr,t),kt(i,t)}}function u1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ut(i,t))return;e.uniform3uiv(this.addr,t),kt(i,t)}}function p1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ut(i,t))return;e.uniform4uiv(this.addr,t),kt(i,t)}}function f1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?(Yh.compareFunction=Mc,n=Yh):n=Jc,i.setTexture2D(t||n,a)}function m1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||$c,a)}function g1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(t||Qc,a)}function v1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Zc,a)}function x1(e){switch(e){case 5126:return Qg;case 35664:return e1;case 35665:return t1;case 35666:return i1;case 35674:return r1;case 35675:return a1;case 35676:return n1;case 5124:case 35670:return s1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return h1;case 5125:return c1;case 36294:return d1;case 36295:return u1;case 36296:return p1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return v1}}function y1(e,t){e.uniform1fv(this.addr,t)}function _1(e,t){let i=xa(t,this.size,2);e.uniform2fv(this.addr,i)}function M1(e,t){let i=xa(t,this.size,3);e.uniform3fv(this.addr,i)}function w1(e,t){let i=xa(t,this.size,4);e.uniform4fv(this.addr,i)}function b1(e,t){let i=xa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function S1(e,t){let i=xa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function E1(e,t){let i=xa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function T1(e,t){e.uniform1iv(this.addr,t)}function A1(e,t){e.uniform2iv(this.addr,t)}function R1(e,t){e.uniform3iv(this.addr,t)}function C1(e,t){e.uniform4iv(this.addr,t)}function P1(e,t){e.uniform1uiv(this.addr,t)}function L1(e,t){e.uniform2uiv(this.addr,t)}function I1(e,t){e.uniform3uiv(this.addr,t)}function D1(e,t){e.uniform4uiv(this.addr,t)}function U1(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Ut(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(t[s]||Jc,n[s])}function k1(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Ut(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||$c,n[s])}function N1(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Ut(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(t[s]||Qc,n[s])}function z1(e,t,i){let r=this.cache,a=t.length,n=ds(i,a);Ut(r,n)||(e.uniform1iv(this.addr,n),kt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Zc,n[s])}function O1(e){switch(e){case 5126:return y1;case 35664:return _1;case 35665:return M1;case 35666:return w1;case 35674:return b1;case 35675:return S1;case 35676:return E1;case 5124:case 35670:return T1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return L1;case 36295:return I1;case 36296:return D1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return z1}}var F1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x1(t.type)}},B1=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O1(t.type)}},H1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Mo=/(\w+)(\])?(\[|\.)?/g;function ec(e,t){e.seq.push(t),e.map[t.id]=t}function V1(e,t,i){let r=e.name,a=r.length;for(Mo.lastIndex=0;;){let n=Mo.exec(r),s=Mo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){ec(i,h===void 0?new F1(o,e,t):new B1(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new H1(o),ec(i,c)),i=c}}}var es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=e.getActiveUniform(t,r),n=e.getUniformLocation(t,a.name);V1(a,n,this)}}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function tc(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var G1=37297,W1=0;function q1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var ic=new et;function X1(e){ot._getMatrix(ic,ot.workingColorSpace,e);let t=`mat3( ${ic.elements.map(i=>i.toFixed(4))} )`;switch(ot.getTransfer(e)){case rs:return[t,"LinearTransferOETF"];case ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rc(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+q1(e.getShaderSource(t),s)}else return a}function j1(e,t){let i=X1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Y1(e,t){let i;switch(t){case bp:i="Linear";break;case Sp:i="Reinhard";break;case Ep:i="Cineon";break;case Tp:i="ACESFilmic";break;case Rp:i="AgX";break;case Cp:i="Neutral";break;case Ap:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Xn=new U;function K1(){ot.getLuminanceCoefficients(Xn);let e=Xn.x.toFixed(4),t=Xn.y.toFixed(4),i=Xn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function J1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function Z1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function $1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function ka(e){return e!==""}function ac(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nc(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(e){return e.replace(Q1,tv)}var ev=new Map;function tv(e,t){let i=$e[t];if(i===void 0){let r=ev.get(t);if(r!==void 0)i=$e[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return dl(i)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sc(e){return e.replace(iv,rv)}function rv(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function oc(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function av(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===dc?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===ip?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===Vi&&(t="SHADOWMAP_TYPE_VSM"),t}function nv(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ha:case ca:t="ENVMAP_TYPE_CUBE";break;case ns:t="ENVMAP_TYPE_CUBE_UV";break}return t}function sv(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ca&&(t="ENVMAP_MODE_REFRACTION"),t}function ov(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case uc:t="ENVMAP_BLENDING_MULTIPLY";break;case Mp:t="ENVMAP_BLENDING_MIX";break;case wp:t="ENVMAP_BLENDING_ADD";break}return t}function lv(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function hv(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=av(i),h=nv(i),c=sv(i),u=ov(i),d=lv(i),m=J1(i),g=Z1(n),x=a.createProgram(),f,p,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ka).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(f=[oc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[oc(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,g,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reversedDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==nr?"#define TONE_MAPPING":"",i.toneMapping!==nr?$e.tonemapping_pars_fragment:"",i.toneMapping!==nr?Y1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,j1("linearToOutputTexel",i.outputColorSpace),K1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ka).join(`
`)),s=dl(s),s=ac(s,i),s=nc(s,i),o=dl(o),o=ac(o,i),o=nc(o,i),s=sc(s),o=sc(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",i.glslVersion===vh?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===vh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+f+s,_=y+p+o,T=tc(a,a.VERTEX_SHADER,v),A=tc(a,a.FRAGMENT_SHADER,_);a.attachShader(x,T),a.attachShader(x,A),i.index0AttributeName!==void 0?a.bindAttribLocation(x,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function S(C){if(e.debug.checkShaderErrors){let O=a.getProgramInfoLog(x)||"",F=a.getShaderInfoLog(T)||"",B=a.getShaderInfoLog(A)||"",q=O.trim(),D=F.trim(),X=B.trim(),V=!0,Q=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,x,T,A);else{let ne=rc(a,T,"vertex"),ue=rc(a,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+ne+`
`+ue)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(D===""||X==="")&&(Q=!1);Q&&(C.diagnostics={runnable:V,programLog:q,vertexShader:{log:D,prefix:f},fragmentShader:{log:X,prefix:p}})}a.deleteShader(T),a.deleteShader(A),L=new es(a,x),b=$1(a,x)}let L;this.getUniforms=function(){return L===void 0&&S(this),L};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(x,G1)),w},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=W1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var cv=0,dv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(e);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new uv(e),t.set(e,i)),i}},uv=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function pv(e,t,i,r,a,n,s){let o=new wl,l=new dv,h=new Set,c=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,m=a.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return h.add(b),b===0?"uv":`uv${b}`}function f(b,w,C,O,F){let B=O.fog,q=F.geometry,D=b.isMeshStandardMaterial?O.environment:null,X=(b.isMeshStandardMaterial?i:t).get(b.envMap||D),V=X&&X.mapping===ns?X.image.height:null,Q=g[b.type];b.precision!==null&&(m=a.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));let ne=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ue=ne!==void 0?ne.length:0,Ne=0;q.morphAttributes.position!==void 0&&(Ne=1),q.morphAttributes.normal!==void 0&&(Ne=2),q.morphAttributes.color!==void 0&&(Ne=3);let le,H,ee,ce;if(Q){let rt=Ri[Q];le=rt.vertexShader,H=rt.fragmentShader}else le=b.vertexShader,H=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),ce=l.getFragmentShaderID(b);let pe=e.getRenderTarget(),we=e.state.buffers.depth.getReversed(),Z=F.isInstancedMesh===!0,Ae=F.isBatchedMesh===!0,We=!!b.map,P=!!b.matcap,ct=!!X,Je=!!b.aoMap,Ze=!!b.lightMap,Ce=!!b.bumpMap,gt=!!b.normalMap,Pe=!!b.displacementMap,J=!!b.emissiveMap,ve=!!b.metalnessMap,Le=!!b.roughnessMap,Fe=b.anisotropy>0,R=b.clearcoat>0,M=b.dispersion>0,k=b.iridescence>0,Y=b.sheen>0,K=b.transmission>0,j=Fe&&!!b.anisotropyMap,xe=R&&!!b.clearcoatMap,se=R&&!!b.clearcoatNormalMap,be=R&&!!b.clearcoatRoughnessMap,Se=k&&!!b.iridescenceMap,te=k&&!!b.iridescenceThicknessMap,fe=Y&&!!b.sheenColorMap,ke=Y&&!!b.sheenRoughnessMap,Re=!!b.specularMap,me=!!b.specularColorMap,Ie=!!b.specularIntensityMap,I=K&&!!b.transmissionMap,he=K&&!!b.thicknessMap,oe=!!b.gradientMap,_e=!!b.alphaMap,re=b.alphaTest>0,$=!!b.alphaHash,ye=!!b.extensions,De=nr;b.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(De=e.toneMapping);let pt={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:le,fragmentShader:H,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ae,batchingColor:Ae&&F._colorsTexture!==null,instancing:Z,instancingColor:Z&&F.instanceColor!==null,instancingMorph:Z&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pe===null?e.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:da,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:P,envMap:ct,envMapMode:ct&&X.mapping,envMapCubeUVHeight:V,aoMap:Je,lightMap:Ze,bumpMap:Ce,normalMap:gt,displacementMap:d&&Pe,emissiveMap:J,normalMapObjectSpace:gt&&b.normalMapType===Dp,normalMapTangentSpace:gt&&b.normalMapType===Ip,metalnessMap:ve,roughnessMap:Le,anisotropy:Fe,anisotropyMap:j,clearcoat:R,clearcoatMap:xe,clearcoatNormalMap:se,clearcoatRoughnessMap:be,dispersion:M,iridescence:k,iridescenceMap:Se,iridescenceThicknessMap:te,sheen:Y,sheenColorMap:fe,sheenRoughnessMap:ke,specularMap:Re,specularColorMap:me,specularIntensityMap:Ie,transmission:K,transmissionMap:I,thicknessMap:he,gradientMap:oe,opaque:b.transparent===!1&&b.blending===na&&b.alphaToCoverage===!1,alphaMap:_e,alphaTest:re,alphaHash:$,combine:b.combine,mapUv:We&&x(b.map.channel),aoMapUv:Je&&x(b.aoMap.channel),lightMapUv:Ze&&x(b.lightMap.channel),bumpMapUv:Ce&&x(b.bumpMap.channel),normalMapUv:gt&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:J&&x(b.emissiveMap.channel),metalnessMapUv:ve&&x(b.metalnessMap.channel),roughnessMapUv:Le&&x(b.roughnessMap.channel),anisotropyMapUv:j&&x(b.anisotropyMap.channel),clearcoatMapUv:xe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ke&&x(b.sheenRoughnessMap.channel),specularMapUv:Re&&x(b.specularMap.channel),specularColorMapUv:me&&x(b.specularColorMap.channel),specularIntensityMapUv:Ie&&x(b.specularIntensityMap.channel),transmissionMapUv:I&&x(b.transmissionMap.channel),thicknessMapUv:he&&x(b.thicknessMap.channel),alphaMapUv:_e&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(gt||Fe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!q.attributes.uv&&(We||_e),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:we,skinning:F.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ue,morphTextureStride:Ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:De,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===ft,decodeVideoTextureEmissive:J&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===ft,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Lt,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ye&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&b.extensions.multiDraw===!0||Ae)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return pt.vertexUv1s=h.has(1),pt.vertexUv2s=h.has(2),pt.vertexUv3s=h.has(3),h.clear(),pt}function p(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)w.push(C),w.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(y(w,b),v(w,b),w.push(e.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function v(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let w=g[b.type],C;if(w){let O=Ri[w];C=bf.clone(O.uniforms)}else C=b.uniforms;return C}function T(b,w){let C;for(let O=0,F=c.length;O<F;O++){let B=c[O];if(B.cacheKey===w){C=B,++C.usedTimes;break}}return C===void 0&&(C=new hv(e,w,b,n),c.push(C)),C}function A(b){if(--b.usedTimes===0){let w=c.indexOf(b);c[w]=c[c.length-1],c.pop(),b.destroy()}}function S(b){l.remove(b)}function L(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:A,releaseShaderCache:S,programs:c,dispose:L}}function fv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function mv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function lc(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function hc(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u,d,m,g,x,f){let p=e[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:f},e[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=f),t++,p}function o(u,d,m,g,x,f){let p=s(u,d,m,g,x,f);m.transmission>0?r.push(p):m.transparent===!0?a.push(p):i.push(p)}function l(u,d,m,g,x,f){let p=s(u,d,m,g,x,f);m.transmission>0?r.unshift(p):m.transparent===!0?a.unshift(p):i.unshift(p)}function h(u,d){i.length>1&&i.sort(u||mv),r.length>1&&r.sort(d||lc),a.length>1&&a.sort(d||lc)}function c(){for(let u=t,d=e.length;u<d;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:c,sort:h}}function gv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new hc,e.set(r,[s])):a>=n.length?(s=new hc,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function vv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new U,color:new st};break;case"SpotLight":i={position:new U,direction:new U,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new U,color:new st,distance:0,decay:0};break;case"HemisphereLight":i={direction:new U,skyColor:new st,groundColor:new st};break;case"RectAreaLight":i={color:new st,position:new U,halfWidth:new U,halfHeight:new U};break}return e[t.id]=i,i}}}function xv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var yv=0;function _v(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Mv(e){let t=new vv,i=xv(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new U);let a=new U,n=new lt,s=new lt;function o(h){let c=0,u=0,d=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let m=0,g=0,x=0,f=0,p=0,y=0,v=0,_=0,T=0,A=0,S=0;h.sort(_v);for(let b=0,w=h.length;b<w;b++){let C=h[b],O=C.color,F=C.intensity,B=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=O.r*F,u+=O.g*F,d+=O.b*F;else if(C.isLightProbe){for(let D=0;D<9;D++)r.probe[D].addScaledVector(C.sh.coefficients[D],F);S++}else if(C.isDirectionalLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,V=i.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,r.directionalShadow[m]=V,r.directionalShadowMap[m]=q,r.directionalShadowMatrix[m]=C.shadow.matrix,y++}r.directional[m]=D,m++}else if(C.isSpotLight){let D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(O).multiplyScalar(F),D.distance=B,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,r.spot[x]=D;let X=C.shadow;if(C.map&&(r.spotLightMap[T]=C.map,T++,X.updateMatrices(C),C.castShadow&&A++),r.spotLightMatrix[x]=X.matrix,C.castShadow){let V=i.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,r.spotShadow[x]=V,r.spotShadowMap[x]=q,_++}x++}else if(C.isRectAreaLight){let D=t.get(C);D.color.copy(O).multiplyScalar(F),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),r.rectArea[f]=D,f++}else if(C.isPointLight){let D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){let X=C.shadow,V=i.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,r.pointShadow[g]=V,r.pointShadowMap[g]=q,r.pointShadowMatrix[g]=C.shadow.matrix,v++}r.point[g]=D,g++}else if(C.isHemisphereLight){let D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(F),D.groundColor.copy(C.groundColor).multiplyScalar(F),r.hemi[p]=D,p++}}f>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ge.LTC_FLOAT_1,r.rectAreaLTC2=ge.LTC_FLOAT_2):(r.rectAreaLTC1=ge.LTC_HALF_1,r.rectAreaLTC2=ge.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=u,r.ambient[2]=d;let L=r.hash;(L.directionalLength!==m||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==f||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==v||L.numSpotShadows!==_||L.numSpotMaps!==T||L.numLightProbes!==S)&&(r.directional.length=m,r.spot.length=x,r.rectArea.length=f,r.point.length=g,r.hemi.length=p,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=v,r.pointShadowMap.length=v,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=v,r.spotLightMatrix.length=_+T-A,r.spotLightMap.length=T,r.numSpotLightShadowsWithMaps=A,r.numLightProbes=S,L.directionalLength=m,L.pointLength=g,L.spotLength=x,L.rectAreaLength=f,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=v,L.numSpotShadows=_,L.numSpotMaps=T,L.numLightProbes=S,r.version=yv++)}function l(h,c){let u=0,d=0,m=0,g=0,x=0,f=c.matrixWorldInverse;for(let p=0,y=h.length;p<y;p++){let v=h[p];if(v.isDirectionalLight){let _=r.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(f),u++}else if(v.isSpotLight){let _=r.spot[m];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),_.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(a),_.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let _=r.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),s.identity(),n.copy(v.matrixWorld),n.premultiply(f),s.extractRotation(n),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),g++}else if(v.isPointLight){let _=r.point[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let _=r.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(f),x++}}}return{setup:o,setupView:l,state:r}}function cc(e){let t=new Mv(e),i=[],r=[];function a(c){h.camera=c,i.length=0,r.length=0}function n(c){i.push(c)}function s(c){r.push(c)}function o(){t.setup(i)}function l(c){t.setupView(i,c)}let h={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:h,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function wv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new cc(e),t.set(a,[o])):n>=s.length?(o=new cc(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function Ev(e,t,i){let r=new ga,a=new ht,n=new ht,s=new vt,o=new El({depthPacking:Lp}),l=new Df,h={},c=i.maxTextureSize,u={[sr]:Xt,[Xt]:sr,[Lt]:Lt},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:bv,fragmentShader:Sv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new St(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dc;let p=this.type;this.render=function(A,S,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||A.length===0)return;let b=e.getRenderTarget(),w=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Pi),O.buffers.depth.getReversed()?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=p!==Vi&&this.type===Vi,B=p===Vi&&this.type!==Vi;for(let q=0,D=A.length;q<D;q++){let X=A[q],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);let Q=V.getFrameExtents();if(a.multiply(Q),n.copy(V.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Q.x),a.x=n.x*Q.x,V.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Q.y),a.y=n.y*Q.y,V.mapSize.y=n.y)),V.map===null||F===!0||B===!0){let ue=this.type!==Vi?{minFilter:Dt,magFilter:Dt}:{};V.map!==null&&V.map.dispose(),V.map=new jt(a.x,a.y,ue),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}e.setRenderTarget(V.map),e.clear();let ne=V.getViewportCount();for(let ue=0;ue<ne;ue++){let Ne=V.getViewport(ue);s.set(n.x*Ne.x,n.y*Ne.y,n.x*Ne.z,n.y*Ne.w),O.viewport(s),V.updateMatrices(X,ue),r=V.getFrustum(),_(S,L,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Vi&&y(V,L),V.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(b,w,C)};function y(A,S){let L=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new jt(a.x,a.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(S,null,L,d,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(S,null,L,m,x,null)}function v(A,S,L,b){let w=null,C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)w=C;else if(w=L.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let O=w.uuid,F=S.uuid,B=h[O];B===void 0&&(B={},h[O]=B);let q=B[F];q===void 0&&(q=w.clone(),B[F]=q,S.addEventListener("dispose",T)),w=q}if(w.visible=S.visible,w.wireframe=S.wireframe,b===Vi?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:u[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,L.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=e.properties.get(w);O.light=L}return w}function _(A,S,L,b,w){if(A.visible===!1)return;if(A.layers.test(S.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Vi)&&(!A.frustumCulled||r.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);let O=t.update(A),F=A.material;if(Array.isArray(F)){let B=O.groups;for(let q=0,D=B.length;q<D;q++){let X=B[q],V=F[X.materialIndex];if(V&&V.visible){let Q=v(A,V,b,w);A.onBeforeShadow(e,A,S,L,O,Q,X),e.renderBufferDirect(L,null,O,Q,A,X),A.onAfterShadow(e,A,S,L,O,Q,X)}}}else if(F.visible){let B=v(A,F,b,w);A.onBeforeShadow(e,A,S,L,O,B,null),e.renderBufferDirect(L,null,O,B,A,null),A.onAfterShadow(e,A,S,L,O,B,null)}}let C=A.children;for(let O=0,F=C.length;O<F;O++)_(C[O],S,L,b,w)}function T(A){A.target.removeEventListener("dispose",T);for(let S in h){let L=h[S],b=A.target.uuid;b in L&&(L[b].dispose(),delete L[b])}}}var Tv={[So]:Eo,[To]:Co,[Ao]:Po,[la]:Ro,[Eo]:So,[Co]:To,[Po]:Ao,[Ro]:la};function Av(e,t){function i(){let I=!1,he=new vt,oe=null,_e=new vt(0,0,0,0);return{setMask:function(re){oe!==re&&!I&&(e.colorMask(re,re,re,re),oe=re)},setLocked:function(re){I=re},setClear:function(re,$,ye,De,pt){pt===!0&&(re*=De,$*=De,ye*=De),he.set(re,$,ye,De),_e.equals(he)===!1&&(e.clearColor(re,$,ye,De),_e.copy(he))},reset:function(){I=!1,oe=null,_e.set(-1,0,0,0)}}}function r(){let I=!1,he=!1,oe=null,_e=null,re=null;return{setReversed:function($){if(he!==$){let ye=t.get("EXT_clip_control");$?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),he=$;let De=re;re=null,this.setClear(De)}},getReversed:function(){return he},setTest:function($){$?pe(e.DEPTH_TEST):we(e.DEPTH_TEST)},setMask:function($){oe!==$&&!I&&(e.depthMask($),oe=$)},setFunc:function($){if(he&&($=Tv[$]),_e!==$){switch($){case So:e.depthFunc(e.NEVER);break;case Eo:e.depthFunc(e.ALWAYS);break;case To:e.depthFunc(e.LESS);break;case la:e.depthFunc(e.LEQUAL);break;case Ao:e.depthFunc(e.EQUAL);break;case Ro:e.depthFunc(e.GEQUAL);break;case Co:e.depthFunc(e.GREATER);break;case Po:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_e=$}},setLocked:function($){I=$},setClear:function($){re!==$&&(he&&($=1-$),e.clearDepth($),re=$)},reset:function(){I=!1,oe=null,_e=null,re=null,he=!1}}}function a(){let I=!1,he=null,oe=null,_e=null,re=null,$=null,ye=null,De=null,pt=null;return{setTest:function(rt){I||(rt?pe(e.STENCIL_TEST):we(e.STENCIL_TEST))},setMask:function(rt){he!==rt&&!I&&(e.stencilMask(rt),he=rt)},setFunc:function(rt,Ht,Vt){(oe!==rt||_e!==Ht||re!==Vt)&&(e.stencilFunc(rt,Ht,Vt),oe=rt,_e=Ht,re=Vt)},setOp:function(rt,Ht,Vt){($!==rt||ye!==Ht||De!==Vt)&&(e.stencilOp(rt,Ht,Vt),$=rt,ye=Ht,De=Vt)},setLocked:function(rt){I=rt},setClear:function(rt){pt!==rt&&(e.clearStencil(rt),pt=rt)},reset:function(){I=!1,he=null,oe=null,_e=null,re=null,$=null,ye=null,De=null,pt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,y=null,v=null,_=null,T=null,A=null,S=new st(0,0,0),L=0,b=!1,w=null,C=null,O=null,F=null,B=null,q=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,X=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=X>=2);let Q=null,ne={},ue=e.getParameter(e.SCISSOR_BOX),Ne=e.getParameter(e.VIEWPORT),le=new vt().fromArray(ue),H=new vt().fromArray(Ne);function ee(I,he,oe,_e){let re=new Uint8Array(4),$=e.createTexture();e.bindTexture(I,$),e.texParameteri(I,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(I,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ye=0;ye<oe;ye++)I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY?e.texImage3D(he,0,e.RGBA,1,1,_e,0,e.RGBA,e.UNSIGNED_BYTE,re):e.texImage2D(he+ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,re);return $}let ce={};ce[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),pe(e.DEPTH_TEST),s.setFunc(la),Ce(!1),gt(ch),pe(e.CULL_FACE),Je(Pi);function pe(I){c[I]!==!0&&(e.enable(I),c[I]=!0)}function we(I){c[I]!==!1&&(e.disable(I),c[I]=!1)}function Z(I,he){return u[I]!==he?(e.bindFramebuffer(I,he),u[I]=he,I===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=he),I===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=he),!0):!1}function Ae(I,he){let oe=m,_e=!1;if(I){oe=d.get(he),oe===void 0&&(oe=[],d.set(he,oe));let re=I.textures;if(oe.length!==re.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let $=0,ye=re.length;$<ye;$++)oe[$]=e.COLOR_ATTACHMENT0+$;oe.length=re.length,_e=!0}}else oe[0]!==e.BACK&&(oe[0]=e.BACK,_e=!0);_e&&e.drawBuffers(oe)}function We(I){return g!==I?(e.useProgram(I),g=I,!0):!1}let P={[br]:e.FUNC_ADD,[ap]:e.FUNC_SUBTRACT,[np]:e.FUNC_REVERSE_SUBTRACT};P[sp]=e.MIN,P[op]=e.MAX;let ct={[lp]:e.ZERO,[hp]:e.ONE,[cp]:e.SRC_COLOR,[wo]:e.SRC_ALPHA,[gp]:e.SRC_ALPHA_SATURATE,[fp]:e.DST_COLOR,[up]:e.DST_ALPHA,[dp]:e.ONE_MINUS_SRC_COLOR,[bo]:e.ONE_MINUS_SRC_ALPHA,[mp]:e.ONE_MINUS_DST_COLOR,[pp]:e.ONE_MINUS_DST_ALPHA,[vp]:e.CONSTANT_COLOR,[xp]:e.ONE_MINUS_CONSTANT_COLOR,[yp]:e.CONSTANT_ALPHA,[_p]:e.ONE_MINUS_CONSTANT_ALPHA};function Je(I,he,oe,_e,re,$,ye,De,pt,rt){if(I===Pi){x===!0&&(we(e.BLEND),x=!1);return}if(x===!1&&(pe(e.BLEND),x=!0),I!==rp){if(I!==f||rt!==b){if((p!==br||_!==br)&&(e.blendEquation(e.FUNC_ADD),p=br,_=br),rt)switch(I){case na:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ts:e.blendFunc(e.ONE,e.ONE);break;case dh:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case uh:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case na:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case ts:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,v=null,T=null,A=null,S.set(0,0,0),L=0,f=I,b=rt}return}re=re||he,$=$||oe,ye=ye||_e,(he!==p||re!==_)&&(e.blendEquationSeparate(P[he],P[re]),p=he,_=re),(oe!==y||_e!==v||$!==T||ye!==A)&&(e.blendFuncSeparate(ct[oe],ct[_e],ct[$],ct[ye]),y=oe,v=_e,T=$,A=ye),(De.equals(S)===!1||pt!==L)&&(e.blendColor(De.r,De.g,De.b,pt),S.copy(De),L=pt),f=I,b=!1}function Ze(I,he){I.side===Lt?we(e.CULL_FACE):pe(e.CULL_FACE);let oe=I.side===Xt;he&&(oe=!oe),Ce(oe),I.blending===na&&I.transparent===!1?Je(Pi):Je(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),s.setFunc(I.depthFunc),s.setTest(I.depthTest),s.setMask(I.depthWrite),n.setMask(I.colorWrite);let _e=I.stencilWrite;o.setTest(_e),_e&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),J(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pe(e.SAMPLE_ALPHA_TO_COVERAGE):we(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(I){w!==I&&(I?e.frontFace(e.CW):e.frontFace(e.CCW),w=I)}function gt(I){I!==ep?(pe(e.CULL_FACE),I!==C&&(I===ch?e.cullFace(e.BACK):I===tp?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):we(e.CULL_FACE),C=I}function Pe(I){I!==O&&(D&&e.lineWidth(I),O=I)}function J(I,he,oe){I?(pe(e.POLYGON_OFFSET_FILL),(F!==he||B!==oe)&&(e.polygonOffset(he,oe),F=he,B=oe)):we(e.POLYGON_OFFSET_FILL)}function ve(I){I?pe(e.SCISSOR_TEST):we(e.SCISSOR_TEST)}function Le(I){I===void 0&&(I=e.TEXTURE0+q-1),Q!==I&&(e.activeTexture(I),Q=I)}function Fe(I,he,oe){oe===void 0&&(Q===null?oe=e.TEXTURE0+q-1:oe=Q);let _e=ne[oe];_e===void 0&&(_e={type:void 0,texture:void 0},ne[oe]=_e),(_e.type!==I||_e.texture!==he)&&(Q!==oe&&(e.activeTexture(oe),Q=oe),e.bindTexture(I,he||ce[I]),_e.type=I,_e.texture=he)}function R(){let I=ne[Q];I!==void 0&&I.type!==void 0&&(e.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{e.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{e.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{e.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{e.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{e.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{e.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function be(){try{e.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{e.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function te(){try{e.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(I){le.equals(I)===!1&&(e.scissor(I.x,I.y,I.z,I.w),le.copy(I))}function ke(I){H.equals(I)===!1&&(e.viewport(I.x,I.y,I.z,I.w),H.copy(I))}function Re(I,he){let oe=h.get(he);oe===void 0&&(oe=new WeakMap,h.set(he,oe));let _e=oe.get(I);_e===void 0&&(_e=e.getUniformBlockIndex(he,I.name),oe.set(I,_e))}function me(I,he){let oe=h.get(he).get(I);l.get(he)!==oe&&(e.uniformBlockBinding(he,oe,I.__bindingPointIndex),l.set(he,oe))}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),c={},Q=null,ne={},u={},d=new WeakMap,m=[],g=null,x=!1,f=null,p=null,y=null,v=null,_=null,T=null,A=null,S=new st(0,0,0),L=0,b=!1,w=null,C=null,O=null,F=null,B=null,le.set(0,0,e.canvas.width,e.canvas.height),H.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:pe,disable:we,bindFramebuffer:Z,drawBuffers:Ae,useProgram:We,setBlending:Je,setMaterial:Ze,setFlipSided:Ce,setCullFace:gt,setLineWidth:Pe,setPolygonOffset:J,setScissorTest:ve,activeTexture:Le,bindTexture:Fe,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:k,texImage2D:Se,texImage3D:te,updateUBOMapping:Re,uniformBlockBinding:me,texStorage2D:se,texStorage3D:be,texSubImage2D:Y,texSubImage3D:K,compressedTexSubImage2D:j,compressedTexSubImage3D:xe,scissor:fe,viewport:ke,reset:Ie}}function Rv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,c=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return m?new OffscreenCanvas(R,M):Ga("canvas")}function x(R,M,k){let Y=1,K=Fe(R);if((K.width>k||K.height>k)&&(Y=k/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let j=Math.floor(Y*K.width),xe=Math.floor(Y*K.height);u===void 0&&(u=g(j,xe));let se=M?g(j,xe):u;return se.width=j,se.height=xe,se.getContext("2d").drawImage(R,0,0,j,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+j+"x"+xe+")."),se}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function f(R){return R.generateMipmaps}function p(R){e.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function v(R,M,k,Y,K=!1){if(R!==null){if(e[R]!==void 0)return e[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=M;if(M===e.RED&&(k===e.FLOAT&&(j=e.R32F),k===e.HALF_FLOAT&&(j=e.R16F),k===e.UNSIGNED_BYTE&&(j=e.R8)),M===e.RED_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.R8UI),k===e.UNSIGNED_SHORT&&(j=e.R16UI),k===e.UNSIGNED_INT&&(j=e.R32UI),k===e.BYTE&&(j=e.R8I),k===e.SHORT&&(j=e.R16I),k===e.INT&&(j=e.R32I)),M===e.RG&&(k===e.FLOAT&&(j=e.RG32F),k===e.HALF_FLOAT&&(j=e.RG16F),k===e.UNSIGNED_BYTE&&(j=e.RG8)),M===e.RG_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RG8UI),k===e.UNSIGNED_SHORT&&(j=e.RG16UI),k===e.UNSIGNED_INT&&(j=e.RG32UI),k===e.BYTE&&(j=e.RG8I),k===e.SHORT&&(j=e.RG16I),k===e.INT&&(j=e.RG32I)),M===e.RGB_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGB8UI),k===e.UNSIGNED_SHORT&&(j=e.RGB16UI),k===e.UNSIGNED_INT&&(j=e.RGB32UI),k===e.BYTE&&(j=e.RGB8I),k===e.SHORT&&(j=e.RGB16I),k===e.INT&&(j=e.RGB32I)),M===e.RGBA_INTEGER&&(k===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),k===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),k===e.UNSIGNED_INT&&(j=e.RGBA32UI),k===e.BYTE&&(j=e.RGBA8I),k===e.SHORT&&(j=e.RGBA16I),k===e.INT&&(j=e.RGBA32I)),M===e.RGB&&k===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),M===e.RGBA){let xe=K?rs:ot.getTransfer(Y);k===e.FLOAT&&(j=e.RGBA32F),k===e.HALF_FLOAT&&(j=e.RGBA16F),k===e.UNSIGNED_BYTE&&(j=xe===ft?e.SRGB8_ALPHA8:e.RGBA8),k===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),k===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function _(R,M){let k;return R?M===null||M===bi||M===Fa?k=e.DEPTH24_STENCIL8:M===Wi?k=e.DEPTH32F_STENCIL8:M===Oa&&(k=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===bi||M===Fa?k=e.DEPTH_COMPONENT24:M===Wi?k=e.DEPTH_COMPONENT32F:M===Oa&&(k=e.DEPTH_COMPONENT16),k}function T(R,M){return f(R)===!0||R.isFramebufferTexture&&R.minFilter!==Dt&&R.minFilter!==Rt?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),L(M),M.isVideoTexture&&c.delete(M)}function S(R){let M=R.target;M.removeEventListener("dispose",S),w(M)}function L(R){let M=r.get(R);if(M.__webglInit===void 0)return;let k=R.source,Y=d.get(k);if(Y){let K=Y[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(R),Object.keys(Y).length===0&&d.delete(k)}r.remove(R)}function b(R){let M=r.get(R);e.deleteTexture(M.__webglTexture);let k=R.source,Y=d.get(k);delete Y[M.__cacheKey],s.memory.textures--}function w(R){let M=r.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),r.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let K=0;K<M.__webglFramebuffer[Y].length;K++)e.deleteFramebuffer(M.__webglFramebuffer[Y][K]);else e.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)e.deleteFramebuffer(M.__webglFramebuffer[Y]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let k=R.textures;for(let Y=0,K=k.length;Y<K;Y++){let j=r.get(k[Y]);j.__webglTexture&&(e.deleteTexture(j.__webglTexture),s.memory.textures--),r.remove(k[Y])}r.remove(R)}let C=0;function O(){C=0}function F(){let R=C;return R>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+a.maxTextures),C+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function q(R,M){let k=r.get(R);if(R.isVideoTexture&&ve(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let Y=R.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(k,R,M);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+M)}function D(R,M){let k=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,M);return}i.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+M)}function X(R,M){let k=r.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){ce(k,R,M);return}i.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+M)}function V(R,M){let k=r.get(R);if(R.version>0&&k.__version!==R.version){pe(k,R,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+M)}let Q={[Tr]:e.REPEAT,[Er]:e.CLAMP_TO_EDGE,[Do]:e.MIRRORED_REPEAT},ne={[Dt]:e.NEAREST,[Pp]:e.NEAREST_MIPMAP_NEAREST,[bn]:e.NEAREST_MIPMAP_LINEAR,[Rt]:e.LINEAR,[Ws]:e.LINEAR_MIPMAP_NEAREST,[qt]:e.LINEAR_MIPMAP_LINEAR},ue={[Up]:e.NEVER,[Bp]:e.ALWAYS,[kp]:e.LESS,[Mc]:e.LEQUAL,[Np]:e.EQUAL,[Fp]:e.GEQUAL,[zp]:e.GREATER,[Op]:e.NOTEQUAL};function Ne(R,M){if(M.type===Wi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Rt||M.magFilter===Ws||M.magFilter===bn||M.magFilter===qt||M.minFilter===Rt||M.minFilter===Ws||M.minFilter===bn||M.minFilter===qt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,Q[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Q[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Q[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,ne[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ne[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,ue[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Dt||M.minFilter!==bn&&M.minFilter!==qt||M.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function le(R,M){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let Y=M.source,K=d.get(Y);K===void 0&&(K={},d.set(Y,K));let j=B(M);if(j!==R.__cacheKey){K[j]===void 0&&(K[j]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,k=!0),K[j].usedTimes++;let xe=K[R.__cacheKey];xe!==void 0&&(K[R.__cacheKey].usedTimes--,xe.usedTimes===0&&b(M)),R.__cacheKey=j,R.__webglTexture=K[j].texture}return k}function H(R,M,k){return Math.floor(Math.floor(R/k)/M)}function ee(R,M,k,Y){let K=R.updateRanges;if(K.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,k,Y,M.data);else{K.sort((Se,te)=>Se.start-te.start);let j=0;for(let Se=1;Se<K.length;Se++){let te=K[j],fe=K[Se],ke=te.start+te.count,Re=H(fe.start,M.width,4),me=H(te.start,M.width,4);fe.start<=ke+1&&Re===me&&H(fe.start+fe.count-1,M.width,4)===Re?te.count=Math.max(te.count,fe.start+fe.count-te.start):(++j,K[j]=fe)}K.length=j+1;let xe=e.getParameter(e.UNPACK_ROW_LENGTH),se=e.getParameter(e.UNPACK_SKIP_PIXELS),be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Se=0,te=K.length;Se<te;Se++){let fe=K[Se],ke=Math.floor(fe.start/4),Re=Math.ceil(fe.count/4),me=ke%M.width,Ie=Math.floor(ke/M.width),I=Re;e.pixelStorei(e.UNPACK_SKIP_PIXELS,me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ie),i.texSubImage2D(e.TEXTURE_2D,0,me,Ie,I,1,k,Y,M.data)}R.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,xe),e.pixelStorei(e.UNPACK_SKIP_PIXELS,se),e.pixelStorei(e.UNPACK_SKIP_ROWS,be)}}function ce(R,M,k){let Y=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=e.TEXTURE_3D);let K=le(R,M),j=M.source;i.bindTexture(Y,R.__webglTexture,e.TEXTURE0+k);let xe=r.get(j);if(j.version!==xe.__version||K===!0){i.activeTexture(e.TEXTURE0+k);let se=ot.getPrimaries(ot.workingColorSpace),be=M.colorSpace===ar?null:ot.getPrimaries(M.colorSpace),Se=M.colorSpace===ar||se===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let te=x(M.image,!1,a.maxTextureSize);te=Le(M,te);let fe=n.convert(M.format,M.colorSpace),ke=n.convert(M.type),Re=v(M.internalFormat,fe,ke,M.colorSpace,M.isVideoTexture);Ne(Y,M);let me,Ie=M.mipmaps,I=M.isVideoTexture!==!0,he=xe.__version===void 0||K===!0,oe=j.dataReady,_e=T(M,te);if(M.isDepthTexture)Re=_(M.format===Ha,M.type),he&&(I?i.texStorage2D(e.TEXTURE_2D,1,Re,te.width,te.height):i.texImage2D(e.TEXTURE_2D,0,Re,te.width,te.height,0,fe,ke,null));else if(M.isDataTexture)if(Ie.length>0){I&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Re,Ie[0].width,Ie[0].height);for(let re=0,$=Ie.length;re<$;re++)me=Ie[re],I?oe&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,me.width,me.height,fe,ke,me.data):i.texImage2D(e.TEXTURE_2D,re,Re,me.width,me.height,0,fe,ke,me.data);M.generateMipmaps=!1}else I?(he&&i.texStorage2D(e.TEXTURE_2D,_e,Re,te.width,te.height),oe&&ee(M,te,fe,ke)):i.texImage2D(e.TEXTURE_2D,0,Re,te.width,te.height,0,fe,ke,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Re,Ie[0].width,Ie[0].height,te.depth);for(let re=0,$=Ie.length;re<$;re++)if(me=Ie[re],M.format!==wi)if(fe!==null)if(I){if(oe)if(M.layerUpdates.size>0){let ye=Bh(me.width,me.height,M.format,M.type);for(let De of M.layerUpdates){let pt=me.data.subarray(De*ye/me.data.BYTES_PER_ELEMENT,(De+1)*ye/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,De,me.width,me.height,1,fe,pt)}M.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,te.depth,fe,me.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,re,Re,me.width,me.height,te.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?oe&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,re,0,0,0,me.width,me.height,te.depth,fe,ke,me.data):i.texImage3D(e.TEXTURE_2D_ARRAY,re,Re,me.width,me.height,te.depth,0,fe,ke,me.data)}else{I&&he&&i.texStorage2D(e.TEXTURE_2D,_e,Re,Ie[0].width,Ie[0].height);for(let re=0,$=Ie.length;re<$;re++)me=Ie[re],M.format!==wi?fe!==null?I?oe&&i.compressedTexSubImage2D(e.TEXTURE_2D,re,0,0,me.width,me.height,fe,me.data):i.compressedTexImage2D(e.TEXTURE_2D,re,Re,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?oe&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,me.width,me.height,fe,ke,me.data):i.texImage2D(e.TEXTURE_2D,re,Re,me.width,me.height,0,fe,ke,me.data)}else if(M.isDataArrayTexture)if(I){if(he&&i.texStorage3D(e.TEXTURE_2D_ARRAY,_e,Re,te.width,te.height,te.depth),oe)if(M.layerUpdates.size>0){let re=Bh(te.width,te.height,M.format,M.type);for(let $ of M.layerUpdates){let ye=te.data.subarray($*re/te.data.BYTES_PER_ELEMENT,($+1)*re/te.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,$,te.width,te.height,1,fe,ke,ye)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,ke,te.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,fe,ke,te.data);else if(M.isData3DTexture)I?(he&&i.texStorage3D(e.TEXTURE_3D,_e,Re,te.width,te.height,te.depth),oe&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,ke,te.data)):i.texImage3D(e.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,fe,ke,te.data);else if(M.isFramebufferTexture){if(he)if(I)i.texStorage2D(e.TEXTURE_2D,_e,Re,te.width,te.height);else{let re=te.width,$=te.height;for(let ye=0;ye<_e;ye++)i.texImage2D(e.TEXTURE_2D,ye,Re,re,$,0,fe,ke,null),re>>=1,$>>=1}}else if(Ie.length>0){if(I&&he){let re=Fe(Ie[0]);i.texStorage2D(e.TEXTURE_2D,_e,Re,re.width,re.height)}for(let re=0,$=Ie.length;re<$;re++)me=Ie[re],I?oe&&i.texSubImage2D(e.TEXTURE_2D,re,0,0,fe,ke,me):i.texImage2D(e.TEXTURE_2D,re,Re,fe,ke,me);M.generateMipmaps=!1}else if(I){if(he){let re=Fe(te);i.texStorage2D(e.TEXTURE_2D,_e,Re,re.width,re.height)}oe&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,fe,ke,te)}else i.texImage2D(e.TEXTURE_2D,0,Re,fe,ke,te);f(M)&&p(Y),xe.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pe(R,M,k){if(M.image.length!==6)return;let Y=le(R,M),K=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+k);let j=r.get(K);if(K.version!==j.__version||Y===!0){i.activeTexture(e.TEXTURE0+k);let xe=ot.getPrimaries(ot.workingColorSpace),se=M.colorSpace===ar?null:ot.getPrimaries(M.colorSpace),be=M.colorSpace===ar||xe===se?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Se=M.isCompressedTexture||M.image[0].isCompressedTexture,te=M.image[0]&&M.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!Se&&!te?fe[$]=x(M.image[$],!0,a.maxCubemapSize):fe[$]=te?M.image[$].image:M.image[$],fe[$]=Le(M,fe[$]);let ke=fe[0],Re=n.convert(M.format,M.colorSpace),me=n.convert(M.type),Ie=v(M.internalFormat,Re,me,M.colorSpace),I=M.isVideoTexture!==!0,he=j.__version===void 0||Y===!0,oe=K.dataReady,_e=T(M,ke);Ne(e.TEXTURE_CUBE_MAP,M);let re;if(Se){I&&he&&i.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ie,ke.width,ke.height);for(let $=0;$<6;$++){re=fe[$].mipmaps;for(let ye=0;ye<re.length;ye++){let De=re[ye];M.format!==wi?Re!==null?I?oe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,De.width,De.height,Re,De.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Ie,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,0,0,De.width,De.height,Re,me,De.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye,Ie,De.width,De.height,0,Re,me,De.data)}}}else{if(re=M.mipmaps,I&&he){re.length>0&&_e++;let $=Fe(fe[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,_e,Ie,$.width,$.height)}for(let $=0;$<6;$++)if(te){I?oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,Re,me,fe[$].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ie,fe[$].width,fe[$].height,0,Re,me,fe[$].data);for(let ye=0;ye<re.length;ye++){let De=re[ye].image[$].image;I?oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,De.width,De.height,Re,me,De.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Ie,De.width,De.height,0,Re,me,De.data)}}else{I?oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Re,me,fe[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ie,Re,me,fe[$]);for(let ye=0;ye<re.length;ye++){let De=re[ye];I?oe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,0,0,Re,me,De.image[$]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+$,ye+1,Ie,Re,me,De.image[$])}}}f(M)&&p(e.TEXTURE_CUBE_MAP),j.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function we(R,M,k,Y,K,j){let xe=n.convert(k.format,k.colorSpace),se=n.convert(k.type),be=v(k.internalFormat,xe,se,k.colorSpace),Se=r.get(M),te=r.get(k);if(te.__renderTarget=M,!Se.__hasExternalTextures){let fe=Math.max(1,M.width>>j),ke=Math.max(1,M.height>>j);K===e.TEXTURE_3D||K===e.TEXTURE_2D_ARRAY?i.texImage3D(K,j,be,fe,ke,M.depth,0,xe,se,null):i.texImage2D(K,j,be,fe,ke,0,xe,se,null)}i.bindFramebuffer(e.FRAMEBUFFER,R),J(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Y,K,te.__webglTexture,0,Pe(M)):(K===e.TEXTURE_2D||K>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Y,K,te.__webglTexture,j),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Z(R,M,k){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let Y=M.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,j=_(M.stencilBuffer,K),xe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=Pe(M);J(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se,j,M.width,M.height):k?e.renderbufferStorageMultisample(e.RENDERBUFFER,se,j,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,j,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,R)}else{let Y=M.textures;for(let K=0;K<Y.length;K++){let j=Y[K],xe=n.convert(j.format,j.colorSpace),se=n.convert(j.type),be=v(j.internalFormat,xe,se,j.colorSpace),Se=Pe(M);k&&J(M)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se,be,M.width,M.height):J(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se,be,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,be,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ae(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=r.get(M.depthTexture);k.__renderTarget=M,(!k.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q(M.depthTexture,0);let Y=k.__webglTexture,K=Pe(M);if(M.depthTexture.format===Ba)J(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,Y,0);else if(M.depthTexture.format===Ha)J(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function We(R){let M=r.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let Y=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=Y}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Y=R.texture.mipmaps;Y&&Y.length>0?Ae(M.__webglFramebuffer[0],R):Ae(M.__webglFramebuffer,R)}else if(k){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=e.createRenderbuffer(),Z(M.__webglDepthbuffer[Y],R,!1);else{let K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[Y];e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,j)}}else{let Y=R.texture.mipmaps;if(Y&&Y.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Z(M.__webglDepthbuffer,R,!1);else{let K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,j),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,j)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function P(R,M,k){let Y=r.get(R);M!==void 0&&we(Y.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),k!==void 0&&We(R)}function ct(R){let M=R.texture,k=r.get(R),Y=r.get(M);R.addEventListener("dispose",S);let K=R.textures,j=R.isWebGLCubeRenderTarget===!0,xe=K.length>1;if(xe||(Y.__webglTexture===void 0&&(Y.__webglTexture=e.createTexture()),Y.__version=M.version,s.memory.textures++),j){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let be=0;be<M.mipmaps.length;be++)k.__webglFramebuffer[se][be]=e.createFramebuffer()}else k.__webglFramebuffer[se]=e.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)k.__webglFramebuffer[se]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(xe)for(let se=0,be=K.length;se<be;se++){let Se=r.get(K[se]);Se.__webglTexture===void 0&&(Se.__webglTexture=e.createTexture(),s.memory.textures++)}if(R.samples>0&&J(R)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<K.length;se++){let be=K[se];k.__webglColorRenderbuffer[se]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[se]);let Se=n.convert(be.format,be.colorSpace),te=n.convert(be.type),fe=v(be.internalFormat,Se,te,be.colorSpace,R.isXRRenderTarget===!0),ke=Pe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,fe,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+se,e.RENDERBUFFER,k.__webglColorRenderbuffer[se])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=e.createRenderbuffer(),Z(k.__webglDepthRenderbuffer,R,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(j){i.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture),Ne(e.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)we(k.__webglFramebuffer[se][be],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,be);else we(k.__webglFramebuffer[se],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);f(M)&&p(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(xe){for(let se=0,be=K.length;se<be;se++){let Se=K[se],te=r.get(Se),fe=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(fe=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(fe,te.__webglTexture),Ne(fe,Se),we(k.__webglFramebuffer,R,Se,e.COLOR_ATTACHMENT0+se,fe,0),f(Se)&&p(fe)}i.unbindTexture()}else{let se=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(se=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(se,Y.__webglTexture),Ne(se,M),M.mipmaps&&M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)we(k.__webglFramebuffer[be],R,M,e.COLOR_ATTACHMENT0,se,be);else we(k.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,se,0);f(M)&&p(se),i.unbindTexture()}R.depthBuffer&&We(R)}function Je(R){let M=R.textures;for(let k=0,Y=M.length;k<Y;k++){let K=M[k];if(f(K)){let j=y(R),xe=r.get(K).__webglTexture;i.bindTexture(j,xe),p(j),i.unbindTexture()}}}let Ze=[],Ce=[];function gt(R){if(R.samples>0){if(J(R)===!1){let M=R.textures,k=R.width,Y=R.height,K=e.COLOR_BUFFER_BIT,j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=r.get(R),se=M.length>1;if(se)for(let Se=0;Se<M.length;Se++)i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer);let be=R.texture.mipmaps;be&&be.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let Se=0;Se<M.length;Se++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(K|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(K|=e.STENCIL_BUFFER_BIT)),se){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let te=r.get(M[Se]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,k,Y,0,0,k,Y,K,e.NEAREST),l===!0&&(Ze.length=0,Ce.length=0,Ze.push(e.COLOR_ATTACHMENT0+Se),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ze.push(j),Ce.push(j),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Ce)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ze))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),se)for(let Se=0;Se<M.length;Se++){i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.RENDERBUFFER,xe.__webglColorRenderbuffer[Se]);let te=r.get(M[Se]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Se,e.TEXTURE_2D,te,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function Pe(R){return Math.min(a.maxSamples,R.samples)}function J(R){let M=r.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ve(R){let M=s.render.frame;c.get(R)!==M&&(c.set(R,M),R.update())}function Le(R,M){let k=R.colorSpace,Y=R.format,K=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==da&&k!==ar&&(ot.getTransfer(k)===ft?(Y!==wi||K!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),M}function Fe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=D,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=P,this.setupRenderTarget=ct,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=we,this.useMultisampledRTT=J}function Cv(e,t){function i(r,a=ar){let n,s=ot.getTransfer(a);if(r===Yi)return e.UNSIGNED_BYTE;if(r===pl)return e.UNSIGNED_SHORT_4_4_4_4;if(r===fl)return e.UNSIGNED_SHORT_5_5_5_1;if(r===gc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===fc)return e.BYTE;if(r===mc)return e.SHORT;if(r===Oa)return e.UNSIGNED_SHORT;if(r===ul)return e.INT;if(r===bi)return e.UNSIGNED_INT;if(r===Wi)return e.FLOAT;if(r===Wa)return e.HALF_FLOAT;if(r===vc)return e.ALPHA;if(r===xc)return e.RGB;if(r===wi)return e.RGBA;if(r===Ba)return e.DEPTH_COMPONENT;if(r===Ha)return e.DEPTH_STENCIL;if(r===qa)return e.RED;if(r===ml)return e.RED_INTEGER;if(r===yc)return e.RG;if(r===gl)return e.RG_INTEGER;if(r===vl)return e.RGBA_INTEGER;if(r===jn||r===Yn||r===Kn||r===Jn)if(s===ft)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===jn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Jn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===jn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Kn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Jn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Uo||r===ko||r===No||r===zo)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Uo)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ko)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===No)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zo)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Oo||r===Fo||r===Bo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Oo||r===Fo)return s===ft?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Bo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ho||r===Vo||r===Go||r===Wo||r===qo||r===Xo||r===jo||r===Yo||r===Ko||r===Jo||r===Zo||r===$o||r===Qo||r===el)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ho)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Go)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Wo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===jo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ko)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Zo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$o)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Qo)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===el)return s===ft?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Zn||r===tl||r===il)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Zn)return s===ft?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tl)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===il)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===_c||r===rl||r===al||r===nl)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Zn)return n.COMPRESSED_RED_RGTC1_EXT;if(r===rl)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===al)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===nl)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Fa?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var ed=class extends fi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}},Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Iv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _t({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new lr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dv=class extends pa{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,u=null,d=null,m=null,g=new Iv,x={},f=t.getContextAttributes(),p=null,y=null,v=[],_=[],T=new ht,A=null,S=new It;S.viewport=new vt;let L=new It;L.viewport=new vt;let b=[S,L],w=new qf,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ee=v[H];return ee===void 0&&(ee=new po,v[H]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(H){let ee=v[H];return ee===void 0&&(ee=new po,v[H]=ee),ee.getGripSpace()},this.getHand=function(H){let ee=v[H];return ee===void 0&&(ee=new po,v[H]=ee),ee.getHandSpace()};function F(H){let ee=_.indexOf(H.inputSource);if(ee===-1)return;let ce=v[ee];ce!==void 0&&(ce.update(H.inputSource,H.frame,l||n),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",q);for(let H=0;H<v.length;H++){let ee=_[H];ee!==null&&(_[H]=null,v[H].disconnect(ee))}C=null,O=null,g.reset();for(let H in x)delete x[H];e.setRenderTarget(p),d=null,u=null,c=null,r=null,y=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&(c=new XRWebGLBinding(r,t)),c!==null&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ce=null,pe=null;f.depth&&(pe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?Ha:Ba,ce=f.stencil?Fa:bi);let we={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:a};u=c.createProjectionLayer(we),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new jt(u.textureWidth,u.textureHeight,{format:wi,type:Yi,depthTexture:new va(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new jt(d.framebufferWidth,d.framebufferHeight,{format:wi,type:Yi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function q(H){for(let ee=0;ee<H.removed.length;ee++){let ce=H.removed[ee],pe=_.indexOf(ce);pe>=0&&(_[pe]=null,v[pe].disconnect(ce))}for(let ee=0;ee<H.added.length;ee++){let ce=H.added[ee],pe=_.indexOf(ce);if(pe===-1){for(let Z=0;Z<v.length;Z++)if(Z>=_.length){_.push(ce),pe=Z;break}else if(_[Z]===null){_[Z]=ce,pe=Z;break}if(pe===-1)break}let we=v[pe];we&&we.connect(ce)}}let D=new U,X=new U;function V(H,ee,ce){D.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(ce.matrixWorld);let pe=D.distanceTo(X),we=ee.projectionMatrix.elements,Z=ce.projectionMatrix.elements,Ae=we[14]/(we[10]-1),We=we[14]/(we[10]+1),P=(we[9]+1)/we[5],ct=(we[9]-1)/we[5],Je=(we[8]-1)/we[0],Ze=(Z[8]+1)/Z[0],Ce=Ae*Je,gt=Ae*Ze,Pe=pe/(-Je+Ze),J=Pe*-Je;if(ee.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(J),H.translateZ(Pe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),we[10]===-1)H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let ve=Ae+Pe,Le=We+Pe,Fe=Ce-J,R=gt+(pe-J),M=P*We/Le*ve,k=ct*We/Le*ve;H.projectionMatrix.makePerspective(Fe,R,M,k,ve,Le),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function Q(H,ee){ee===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ee.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let ee=H.near,ce=H.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),w.near=L.near=S.near=ee,w.far=L.far=S.far=ce,(C!==w.near||O!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,O=w.far),w.layers.mask=H.layers.mask|6,S.layers.mask=w.layers.mask&3,L.layers.mask=w.layers.mask&5;let pe=H.parent,we=w.cameras;Q(w,pe);for(let Z=0;Z<we.length;Z++)Q(we[Z],pe);we.length===2?V(w,S,L):w.projectionMatrix.copy(S.projectionMatrix),ne(H,w,pe)};function ne(H,ee,ce){ce===null?H.matrix.copy(ee.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(ee.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(ee.projectionMatrix),H.projectionMatrixInverse.copy(ee.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Va*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(H){o=H,u!==null&&(u.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(w)},this.getCameraTexture=function(H){return x[H]};let ue=null;function Ne(H,ee){if(h=ee.getViewerPose(l||n),m=ee,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let pe=!1;ce.length!==w.cameras.length&&(w.cameras.length=0,pe=!0);for(let Z=0;Z<ce.length;Z++){let Ae=ce[Z],We=null;if(d!==null)We=d.getViewport(Ae);else{let ct=c.getViewSubImage(u,Ae);We=ct.viewport,Z===0&&(e.setRenderTargetTextures(y,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(y))}let P=b[Z];P===void 0&&(P=new It,P.layers.enable(Z),P.viewport=new vt,b[Z]=P),P.matrix.fromArray(Ae.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Ae.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(We.x,We.y,We.width,We.height),Z===0&&(w.matrix.copy(P.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),pe===!0&&w.cameras.push(P)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&c){let Z=c.getDepthInformation(ce[0]);Z&&Z.isValid&&Z.texture&&g.init(Z,r.renderState)}if(we&&we.includes("camera-access")&&(e.state.unbindTexture(),c))for(let Z=0;Z<ce.length;Z++){let Ae=ce[Z].camera;if(Ae){let We=x[Ae];We||(We=new ed,x[Ae]=We);let P=c.getCameraImage(Ae);We.sourceTexture=P}}}for(let ce=0;ce<v.length;ce++){let pe=_[ce],we=v[ce];pe!==null&&we!==void 0&&we.update(pe,ee,l||n)}ue&&ue(H,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),m=null}let le=new Kc;le.setAnimationLoop(Ne),this.setAnimationLoop=function(H){ue=H},this.dispose=function(){}}},Mr=new Ar,Uv=new lt;function kv(e,t){function i(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function r(f,p){p.color.getRGB(f.fogColor.value,zc(e)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function a(f,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?n(f,p):p.isMeshToonMaterial?(n(f,p),u(f,p)):p.isMeshPhongMaterial?(n(f,p),c(f,p)):p.isMeshStandardMaterial?(n(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,_)):p.isMeshMatcapMaterial?(n(f,p),g(f,p)):p.isMeshDepthMaterial?n(f,p):p.isMeshDistanceMaterial?(n(f,p),x(f,p)):p.isMeshNormalMaterial?n(f,p):p.isLineBasicMaterial?(s(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,y,v):p.isSpriteMaterial?h(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,i(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Xt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,i(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Xt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,i(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,i(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(f.envMap.value=v,Mr.copy(_),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),f.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(Mr)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,f.aoMapTransform))}function s(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,y,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*y,f.scale.value=v*.5,p.map&&(f.map.value=p.map,i(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,i(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,i(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,y){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function x(f,p){let y=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Nv(e,t,i,r){let a={},n={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;r.uniformBlockBinding(y,_)}function h(y,v){let _=a[y.id];_===void 0&&(g(y),_=c(y),a[y.id]=_,y.addEventListener("dispose",f));let T=v.program;r.updateUBOMapping(y,T);let A=t.render.frame;n[y.id]!==A&&(d(y),n[y.id]=A)}function c(y){let v=u();y.__bindingPointIndex=v;let _=e.createBuffer(),T=y.__size,A=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,T,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=a[y.id],_=y.uniforms,T=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let A=0,S=_.length;A<S;A++){let L=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,w=L.length;b<w;b++){let C=L[b];if(m(C,A,b,T)===!0){let O=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],B=0;for(let q=0;q<F.length;q++){let D=F[q],X=x(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,e.bufferSubData(e.UNIFORM_BUFFER,O+B,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,O,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(y,v,_,T){let A=y.value,S=v+"_"+_;if(T[S]===void 0)return typeof A=="number"||typeof A=="boolean"?T[S]=A:T[S]=A.clone(),!0;{let L=T[S];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[S]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,T=16;for(let S=0,L=v.length;S<L;S++){let b=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,C=b.length;w<C;w++){let O=b[w],F=Array.isArray(O.value)?O.value:[O.value];for(let B=0,q=F.length;B<q;B++){let D=F[B],X=x(D),V=_%T,Q=V%X.boundary,ne=V+Q;_+=Q,ne!==0&&T-ne<X.storage&&(_+=T-ne),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=X.storage}}}let A=_%T;return A>0&&(_+=T-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){let v=y.target;v.removeEventListener("dispose",f);let _=s.indexOf(v.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(a[v.id]),delete a[v.id],delete n[v.id]}function p(){for(let y in a)e.deleteBuffer(a[y]);s=[],a={},n={}}return{bind:l,update:h,dispose:p}}var td=class{constructor(e={}){let{canvas:t=af(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let m=new Uint32Array(4),g=new Int32Array(4),x=null,f=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,_=!1;this._outputColorSpace=ui;let T=0,A=0,S=null,L=-1,b=null,w=new vt,C=new vt,O=null,F=new st(0),B=0,q=t.width,D=t.height,X=1,V=null,Q=null,ne=new vt(0,0,q,D),ue=new vt(0,0,q,D),Ne=!1,le=new ga,H=!1,ee=!1,ce=new lt,pe=new U,we=new vt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function We(){return S===null?X:1}let P=i;function ct(E,z){return t.getContext(E,z)}try{let E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r179"),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",_e,!1),P===null){let z="webgl2";if(P=ct(z,E),P===null)throw ct(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Je,Ze,Ce,gt,Pe,J,ve,Le,Fe,R,M,k,Y,K,j,xe,se,be,Se,te,fe,ke,Re,me;function Ie(){Je=new jg(P),Je.init(),ke=new Cv(P,Je),Ze=new Bg(P,Je,e,ke),Ce=new Av(P,Je),Ze.reversedDepthBuffer&&u&&Ce.buffers.depth.setReversed(!0),gt=new Jg(P),Pe=new fv,J=new Rv(P,Je,Ce,Pe,Ze,ke,gt),ve=new Vg(v),Le=new Xg(v),Fe=new im(P),Re=new Og(P,Fe),R=new Yg(P,Fe,gt,Re),M=new $g(P,R,Fe,gt),Se=new Zg(P,Ze,J),xe=new Hg(Pe),k=new pv(v,ve,Le,Je,Ze,Re,xe),Y=new kv(v,Pe),K=new gv,j=new wv(Je),be=new zg(v,ve,Le,Ce,M,d,o),se=new Ev(v,M,Ze),me=new Nv(P,gt,Ze,Ce),te=new Fg(P,Je,gt),fe=new Kg(P,Je,gt),gt.programs=k.programs,v.capabilities=Ze,v.extensions=Je,v.properties=Pe,v.renderLists=K,v.shadowMap=se,v.state=Ce,v.info=gt}Ie();let I=new Dv(v,P);this.xr=I,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=Je.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Je.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(E){E!==void 0&&(X=E,this.setSize(q,D,!1))},this.getSize=function(E){return E.set(q,D)},this.setSize=function(E,z,G=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,D=z,t.width=Math.floor(E*X),t.height=Math.floor(z*X),G===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(q*X,D*X).floor()},this.setDrawingBufferSize=function(E,z,G){q=E,D=z,X=G,t.width=Math.floor(E*G),t.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ne)},this.setViewport=function(E,z,G,W){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,z,G,W),Ce.viewport(w.copy(ne).multiplyScalar(X).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,z,G,W){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,z,G,W),Ce.scissor(C.copy(ue).multiplyScalar(X).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(E){Ce.setScissorTest(Ne=E)},this.setOpaqueSort=function(E){V=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor(...arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,G=!0){let W=0;if(E){let N=!1;if(S!==null){let ae=S.texture.format;N=ae===vl||ae===gl||ae===ml}if(N){let ae=S.texture.type,Me=ae===Yi||ae===bi||ae===Oa||ae===Fa||ae===pl||ae===fl,Ee=be.getClearColor(),Te=be.getClearAlpha(),qe=Ee.r,je=Ee.g,Xe=Ee.b;Me?(m[0]=qe,m[1]=je,m[2]=Xe,m[3]=Te,P.clearBufferuiv(P.COLOR,0,m)):(g[0]=qe,g[1]=je,g[2]=Xe,g[3]=Te,P.clearBufferiv(P.COLOR,0,g))}else W|=P.COLOR_BUFFER_BIT}z&&(W|=P.DEPTH_BUFFER_BIT),G&&(W|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),be.dispose(),K.dispose(),j.dispose(),Pe.dispose(),ve.dispose(),Le.dispose(),M.dispose(),Re.dispose(),me.dispose(),k.dispose(),I.dispose(),I.removeEventListener("sessionstart",Ht),I.removeEventListener("sessionend",Vt),ei.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let E=gt.autoReset,z=se.enabled,G=se.autoUpdate,W=se.needsUpdate,N=se.type;Ie(),gt.autoReset=E,se.enabled=z,se.autoUpdate=G,se.needsUpdate=W,se.type=N}function _e(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let z=E.target;z.removeEventListener("dispose",re),$(z)}function $(E){ye(E),Pe.remove(E)}function ye(E){let z=Pe.get(E).programs;z!==void 0&&(z.forEach(function(G){k.releaseProgram(G)}),E.isShaderMaterial&&k.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,G,W,N,ae){z===null&&(z=Z);let Me=N.isMesh&&N.matrixWorld.determinant()<0,Ee=Ra(E,z,G,W,N);Ce.setMaterial(W,Me);let Te=G.index,qe=1;if(W.wireframe===!0){if(Te=R.getWireframeAttribute(G),Te===void 0)return;qe=2}let je=G.drawRange,Xe=G.attributes.position,nt=je.start*qe,xt=(je.start+je.count)*qe;ae!==null&&(nt=Math.max(nt,ae.start*qe),xt=Math.min(xt,(ae.start+ae.count)*qe)),Te!==null?(nt=Math.max(nt,0),xt=Math.min(xt,Te.count)):Xe!=null&&(nt=Math.max(nt,0),xt=Math.min(xt,Xe.count));let Mt=xt-nt;if(Mt<0||Mt===1/0)return;Re.setup(N,W,Ee,G,Te);let Tt,yt=te;if(Te!==null&&(Tt=Fe.get(Te),yt=fe,yt.setIndex(Tt)),N.isMesh)W.wireframe===!0?(Ce.setLineWidth(W.wireframeLinewidth*We()),yt.setMode(P.LINES)):yt.setMode(P.TRIANGLES);else if(N.isLine){let Ue=W.linewidth;Ue===void 0&&(Ue=1),Ce.setLineWidth(Ue*We()),N.isLineSegments?yt.setMode(P.LINES):N.isLineLoop?yt.setMode(P.LINE_LOOP):yt.setMode(P.LINE_STRIP)}else N.isPoints?yt.setMode(P.POINTS):N.isSprite&&yt.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))yt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ue=N._multiDrawStarts,Ot=N._multiDrawCounts,Ni=N._multiDrawCount,gi=Te?Fe.get(Te).bytesPerElement:1,zr=Pe.get(W).currentProgram.getUniforms();for(let ti=0;ti<Ni;ti++)zr.setValue(P,"_gl_DrawID",ti),yt.render(Ue[ti]/gi,Ot[ti])}else if(N.isInstancedMesh)yt.renderInstances(nt,Mt,N.count);else if(G.isInstancedBufferGeometry){let Ue=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ot=Math.min(G.instanceCount,Ue);yt.renderInstances(nt,Mt,Ot)}else yt.render(nt,Mt)};function De(E,z,G){E.transparent===!0&&E.side===Lt&&E.forceSinglePass===!1?(E.side=Xt,E.needsUpdate=!0,pr(E,z,G),E.side=sr,E.needsUpdate=!0,pr(E,z,G),E.side=Lt):pr(E,z,G)}this.compile=function(E,z,G=null){G===null&&(G=E),f=j.get(G),f.init(z),y.push(f),G.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),E!==G&&E.traverseVisible(function(N){N.isLight&&N.layers.test(z.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let W=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ae=N.material;if(ae)if(Array.isArray(ae))for(let Me=0;Me<ae.length;Me++){let Ee=ae[Me];De(Ee,G,N),W.add(Ee)}else De(ae,G,N),W.add(ae)}),f=y.pop(),W},this.compileAsync=function(E,z,G=null){let W=this.compile(E,z,G);return new Promise(N=>{function ae(){if(W.forEach(function(Me){Pe.get(Me).currentProgram.isReady()&&W.delete(Me)}),W.size===0){N(E);return}setTimeout(ae,10)}Je.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let pt=null;function rt(E){pt&&pt(E)}function Ht(){ei.stop()}function Vt(){ei.start()}let ei=new Kc;ei.setAnimationLoop(rt),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(E){pt=E,I.setAnimationLoop(E),E===null?ei.stop():ei.start()},I.addEventListener("sessionstart",Ht),I.addEventListener("sessionend",Vt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(z),z=I.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,z,S),f=j.get(E,y.length),f.init(z),y.push(f),ce.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),le.setFromProjectionMatrix(ce,Ci,z.reversedDepth),ee=this.localClippingEnabled,H=xe.init(this.clippingPlanes,ee),x=K.get(E,p.length),x.init(),p.push(x),I.enabled===!0&&I.isPresenting===!0){let ae=v.xr.getDepthSensingMesh();ae!==null&&Ai(ae,z,-1/0,v.sortObjects)}Ai(E,z,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(V,Q),Ae=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,Ae&&be.addToRenderList(x,E),this.info.render.frame++,H===!0&&xe.beginShadows();let G=f.state.shadowsArray;se.render(G,E,z),H===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=x.opaque,N=x.transmissive;if(f.setupLights(),z.isArrayCamera){let ae=z.cameras;if(N.length>0)for(let Me=0,Ee=ae.length;Me<Ee;Me++){let Te=ae[Me];Aa(W,N,E,Te)}Ae&&be.render(E);for(let Me=0,Ee=ae.length;Me<Ee;Me++){let Te=ae[Me];pn(x,E,Te,Te.viewport)}}else N.length>0&&Aa(W,N,E,z),Ae&&be.render(E),pn(x,E,z);S!==null&&A===0&&(J.updateMultisampleRenderTarget(S),J.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(v,E,z),Re.resetDefaultState(),L=-1,b=null,y.pop(),y.length>0?(f=y[y.length-1],H===!0&&xe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Ai(E,z,G,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||le.intersectsSprite(E)){W&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ce);let ae=M.update(E),Me=E.material;Me.visible&&x.push(E,ae,Me,G,we.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||le.intersectsObject(E))){let ae=M.update(E),Me=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),we.copy(ae.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(ce)),Array.isArray(Me)){let Ee=ae.groups;for(let Te=0,qe=Ee.length;Te<qe;Te++){let je=Ee[Te],Xe=Me[je.materialIndex];Xe&&Xe.visible&&x.push(E,ae,Xe,G,we.z,je)}}else Me.visible&&x.push(E,ae,Me,G,we.z,null)}}let N=E.children;for(let ae=0,Me=N.length;ae<Me;ae++)Ai(N[ae],z,G,W)}function pn(E,z,G,W){let N=E.opaque,ae=E.transmissive,Me=E.transparent;f.setupLightsView(G),H===!0&&xe.setGlobalState(v.clippingPlanes,G),W&&Ce.viewport(w.copy(W)),N.length>0&&kr(N,z,G),ae.length>0&&kr(ae,z,G),Me.length>0&&kr(Me,z,G),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Aa(E,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[W.id]===void 0&&(f.state.transmissionRenderTarget[W.id]=new jt(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?Wa:Yi,minFilter:qt,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let N=f.state.transmissionRenderTarget[W.id],ae=W.viewport||w;N.setSize(ae.z*v.transmissionResolutionScale,ae.w*v.transmissionResolutionScale);let Me=v.getRenderTarget(),Ee=v.getActiveCubeFace(),Te=v.getActiveMipmapLevel();v.setRenderTarget(N),v.getClearColor(F),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Ae&&be.render(G);let qe=v.toneMapping;v.toneMapping=nr;let je=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),f.setupLightsView(W),H===!0&&xe.setGlobalState(v.clippingPlanes,W),kr(E,G,W),J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let nt=0,xt=z.length;nt<xt;nt++){let Mt=z[nt],Tt=Mt.object,yt=Mt.geometry,Ue=Mt.material,Ot=Mt.group;if(Ue.side===Lt&&Tt.layers.test(W.layers)){let Ni=Ue.side;Ue.side=Xt,Ue.needsUpdate=!0,Nr(Tt,G,W,yt,Ue,Ot),Ue.side=Ni,Ue.needsUpdate=!0,Xe=!0}}Xe===!0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N))}v.setRenderTarget(Me,Ee,Te),v.setClearColor(F,B),je!==void 0&&(W.viewport=je),v.toneMapping=qe}function kr(E,z,G){let W=z.isScene===!0?z.overrideMaterial:null;for(let N=0,ae=E.length;N<ae;N++){let Me=E[N],Ee=Me.object,Te=Me.geometry,qe=Me.group,je=Me.material;je.allowOverride===!0&&W!==null&&(je=W),Ee.layers.test(G.layers)&&Nr(Ee,z,G,Te,je,qe)}}function Nr(E,z,G,W,N,ae){E.onBeforeRender(v,z,G,W,N,ae),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(v,z,G,W,E,ae),N.transparent===!0&&N.side===Lt&&N.forceSinglePass===!1?(N.side=Xt,N.needsUpdate=!0,v.renderBufferDirect(G,z,W,N,E,ae),N.side=sr,N.needsUpdate=!0,v.renderBufferDirect(G,z,W,N,E,ae),N.side=Lt):v.renderBufferDirect(G,z,W,N,E,ae),E.onAfterRender(v,z,G,W,N,ae)}function pr(E,z,G){z.isScene!==!0&&(z=Z);let W=Pe.get(E),N=f.state.lights,ae=f.state.shadowsArray,Me=N.state.version,Ee=k.getParameters(E,N.state,ae,z,G),Te=k.getProgramCacheKey(Ee),qe=W.programs;W.environment=E.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(E.isMeshStandardMaterial?Le:ve).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",re),qe=new Map,W.programs=qe);let je=qe.get(Te);if(je!==void 0){if(W.currentProgram===je&&W.lightsStateVersion===Me)return mn(E,Ee),je}else Ee.uniforms=k.getUniforms(E),E.onBeforeCompile(Ee,v),je=k.acquireProgram(Ee,Te),qe.set(Te,je),W.uniforms=Ee.uniforms;let Xe=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xe.clippingPlanes=xe.uniform),mn(E,Ee),W.needsLights=qu(E),W.lightsStateVersion=Me,W.needsLights&&(Xe.ambientLightColor.value=N.state.ambient,Xe.lightProbe.value=N.state.probe,Xe.directionalLights.value=N.state.directional,Xe.directionalLightShadows.value=N.state.directionalShadow,Xe.spotLights.value=N.state.spot,Xe.spotLightShadows.value=N.state.spotShadow,Xe.rectAreaLights.value=N.state.rectArea,Xe.ltc_1.value=N.state.rectAreaLTC1,Xe.ltc_2.value=N.state.rectAreaLTC2,Xe.pointLights.value=N.state.point,Xe.pointLightShadows.value=N.state.pointShadow,Xe.hemisphereLights.value=N.state.hemi,Xe.directionalShadowMap.value=N.state.directionalShadowMap,Xe.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Xe.spotShadowMap.value=N.state.spotShadowMap,Xe.spotLightMatrix.value=N.state.spotLightMatrix,Xe.spotLightMap.value=N.state.spotLightMap,Xe.pointShadowMap.value=N.state.pointShadowMap,Xe.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=je,W.uniformsList=null,je}function fn(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=es.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function mn(E,z){let G=Pe.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Ra(E,z,G,W,N){z.isScene!==!0&&(z=Z),J.resetTextureUnits();let ae=z.fog,Me=W.isMeshStandardMaterial?z.environment:null,Ee=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:da,Te=(W.isMeshStandardMaterial?Le:ve).get(W.envMap||Me),qe=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,je=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Xe=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color,Mt=nr;W.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Mt=v.toneMapping);let Tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=Tt!==void 0?Tt.length:0,Ue=Pe.get(W),Ot=f.state.lights;if(H===!0&&(ee===!0||E!==b)){let Ft=E===b&&W.id===L;xe.setState(W,E,Ft)}let Ni=!1;W.version===Ue.__version?(Ue.needsLights&&Ue.lightsStateVersion!==Ot.state.version||Ue.outputColorSpace!==Ee||N.isBatchedMesh&&Ue.batching===!1||!N.isBatchedMesh&&Ue.batching===!0||N.isBatchedMesh&&Ue.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ue.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ue.instancing===!1||!N.isInstancedMesh&&Ue.instancing===!0||N.isSkinnedMesh&&Ue.skinning===!1||!N.isSkinnedMesh&&Ue.skinning===!0||N.isInstancedMesh&&Ue.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ue.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ue.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ue.instancingMorph===!1&&N.morphTexture!==null||Ue.envMap!==Te||W.fog===!0&&Ue.fog!==ae||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==xe.numPlanes||Ue.numIntersection!==xe.numIntersection)||Ue.vertexAlphas!==qe||Ue.vertexTangents!==je||Ue.morphTargets!==Xe||Ue.morphNormals!==nt||Ue.morphColors!==xt||Ue.toneMapping!==Mt||Ue.morphTargetsCount!==yt)&&(Ni=!0):(Ni=!0,Ue.__version=W.version);let gi=Ue.currentProgram;Ni===!0&&(gi=pr(W,z,N));let zr=!1,ti=!1,Ca=!1,At=gi.getUniforms(),hi=Ue.uniforms;if(Ce.useProgram(gi.program)&&(zr=!0,ti=!0,Ca=!0),W.id!==L&&(L=W.id,ti=!0),zr||b!==E){Ce.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),At.setValue(P,"projectionMatrix",E.projectionMatrix),At.setValue(P,"viewMatrix",E.matrixWorldInverse);let Ft=At.map.cameraPosition;Ft!==void 0&&Ft.setValue(P,pe.setFromMatrixPosition(E.matrixWorld)),Ze.logarithmicDepthBuffer&&At.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&At.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ti=!0,Ca=!0)}if(N.isSkinnedMesh){At.setOptional(P,N,"bindMatrix"),At.setOptional(P,N,"bindMatrixInverse");let Ft=N.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),At.setValue(P,"boneTexture",Ft.boneTexture,J))}N.isBatchedMesh&&(At.setOptional(P,N,"batchingTexture"),At.setValue(P,"batchingTexture",N._matricesTexture,J),At.setOptional(P,N,"batchingIdTexture"),At.setValue(P,"batchingIdTexture",N._indirectTexture,J),At.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&At.setValue(P,"batchingColorTexture",N._colorsTexture,J));let ci=G.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&Se.update(N,G,gi),(ti||Ue.receiveShadow!==N.receiveShadow)&&(Ue.receiveShadow=N.receiveShadow,At.setValue(P,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(hi.envMap.value=Te,hi.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(hi.envMapIntensity.value=z.environmentIntensity),ti&&(At.setValue(P,"toneMappingExposure",v.toneMappingExposure),Ue.needsLights&&Wu(hi,Ca),ae&&W.fog===!0&&Y.refreshFogUniforms(hi,ae),Y.refreshMaterialUniforms(hi,W,X,D,f.state.transmissionRenderTarget[E.id]),es.upload(P,fn(Ue),hi,J)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(es.upload(P,fn(Ue),hi,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&At.setValue(P,"center",N.center),At.setValue(P,"modelViewMatrix",N.modelViewMatrix),At.setValue(P,"normalMatrix",N.normalMatrix),At.setValue(P,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Ft=W.uniformsGroups;for(let vi=0,Os=Ft.length;vi<Os;vi++){let fr=Ft[vi];me.update(fr,gi),me.bind(fr,gi)}}return gi}function Wu(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function qu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,z,G){let W=Pe.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=z,Pe.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let G=Pe.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let Xu=P.createFramebuffer();this.setRenderTarget=function(E,z=0,G=0){S=E,T=z,A=G;let W=!0,N=null,ae=!1,Me=!1;if(E){let Ee=Pe.get(E);if(Ee.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(P.FRAMEBUFFER,null),W=!1;else if(Ee.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(Ee.__hasExternalTextures)J.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let je=E.depthTexture;if(Ee.__boundDepthTexture!==je){if(je!==null&&Pe.has(je)&&(E.width!==je.image.width||E.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(Me=!0);let qe=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?N=qe[z][G]:N=qe[z],ae=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?N=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?N=qe[G]:N=qe,w.copy(E.viewport),C.copy(E.scissor),O=E.scissorTest}else w.copy(ne).multiplyScalar(X).floor(),C.copy(ue).multiplyScalar(X).floor(),O=Ne;if(G!==0&&(N=Xu),Ce.bindFramebuffer(P.FRAMEBUFFER,N)&&W&&Ce.drawBuffers(E,N),Ce.viewport(w),Ce.scissor(C),Ce.setScissorTest(O),ae){let Ee=Pe.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,G)}else if(Me){let Ee=z;for(let Te=0;Te<E.textures.length;Te++){let qe=Pe.get(E.textures[Te]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Te,qe.__webglTexture,G,Ee)}}else if(E!==null&&G!==0){let Ee=Pe.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ee.__webglTexture,G)}L=-1},this.readRenderTargetPixels=function(E,z,G,W,N,ae,Me,Ee=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){Ce.bindFramebuffer(P.FRAMEBUFFER,Te);try{let qe=E.textures[Ee],je=qe.format,Xe=qe.type;if(!Ze.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ze.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&G>=0&&G<=E.height-N&&(E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(z,G,W,N,ke.convert(je),ke.convert(Xe),ae))}finally{let qe=S!==null?Pe.get(S).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,z,G,W,N,ae,Me,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te)if(z>=0&&z<=E.width-W&&G>=0&&G<=E.height-N){Ce.bindFramebuffer(P.FRAMEBUFFER,Te);let qe=E.textures[Ee],je=qe.format,Xe=qe.type;if(!Ze.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ze.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,nt),P.bufferData(P.PIXEL_PACK_BUFFER,ae.byteLength,P.STREAM_READ),E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ee),P.readPixels(z,G,W,N,ke.convert(je),ke.convert(Xe),0);let xt=S!==null?Pe.get(S).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,xt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nf(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,nt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ae),P.deleteBuffer(nt),P.deleteSync(Mt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,G=0){let W=Math.pow(2,-G),N=Math.floor(E.image.width*W),ae=Math.floor(E.image.height*W),Me=z!==null?z.x:0,Ee=z!==null?z.y:0;J.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,Me,Ee,N,ae),Ce.unbindTexture()};let ju=P.createFramebuffer(),Yu=P.createFramebuffer();this.copyTextureToTexture=function(E,z,G=null,W=null,N=0,ae=null){ae===null&&(N!==0?(sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=N,N=0):ae=0);let Me,Ee,Te,qe,je,Xe,nt,xt,Mt,Tt=E.isCompressedTexture?E.mipmaps[ae]:E.image;if(G!==null)Me=G.max.x-G.min.x,Ee=G.max.y-G.min.y,Te=G.isBox3?G.max.z-G.min.z:1,qe=G.min.x,je=G.min.y,Xe=G.isBox3?G.min.z:0;else{let ci=Math.pow(2,-N);Me=Math.floor(Tt.width*ci),Ee=Math.floor(Tt.height*ci),E.isDataArrayTexture?Te=Tt.depth:E.isData3DTexture?Te=Math.floor(Tt.depth*ci):Te=1,qe=0,je=0,Xe=0}W!==null?(nt=W.x,xt=W.y,Mt=W.z):(nt=0,xt=0,Mt=0);let yt=ke.convert(z.format),Ue=ke.convert(z.type),Ot;z.isData3DTexture?(J.setTexture3D(z,0),Ot=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(J.setTexture2DArray(z,0),Ot=P.TEXTURE_2D_ARRAY):(J.setTexture2D(z,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let Ni=P.getParameter(P.UNPACK_ROW_LENGTH),gi=P.getParameter(P.UNPACK_IMAGE_HEIGHT),zr=P.getParameter(P.UNPACK_SKIP_PIXELS),ti=P.getParameter(P.UNPACK_SKIP_ROWS),Ca=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Tt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Tt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qe),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xe);let At=E.isDataArrayTexture||E.isData3DTexture,hi=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let ci=Pe.get(E),Ft=Pe.get(z),vi=Pe.get(ci.__renderTarget),Os=Pe.get(Ft.__renderTarget);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,vi.__webglFramebuffer),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Os.__webglFramebuffer);for(let fr=0;fr<Te;fr++)At&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,N,Xe+fr),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Pe.get(z).__webglTexture,ae,Mt+fr)),P.blitFramebuffer(qe,je,Me,Ee,nt,xt,Me,Ee,P.DEPTH_BUFFER_BIT,P.NEAREST);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||E.isRenderTargetTexture||Pe.has(E)){let ci=Pe.get(E),Ft=Pe.get(z);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,ju),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Yu);for(let vi=0;vi<Te;vi++)At?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ci.__webglTexture,N,Xe+vi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ci.__webglTexture,N),hi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ft.__webglTexture,ae,Mt+vi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ft.__webglTexture,ae),N!==0?P.blitFramebuffer(qe,je,Me,Ee,nt,xt,Me,Ee,P.COLOR_BUFFER_BIT,P.NEAREST):hi?P.copyTexSubImage3D(Ot,ae,nt,xt,Mt+vi,qe,je,Me,Ee):P.copyTexSubImage2D(Ot,ae,nt,xt,qe,je,Me,Ee);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else hi?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ot,ae,nt,xt,Mt,Me,Ee,Te,yt,Ue,Tt.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,ae,nt,xt,Mt,Me,Ee,Te,yt,Tt.data):P.texSubImage3D(Ot,ae,nt,xt,Mt,Me,Ee,Te,yt,Ue,Tt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ae,nt,xt,Me,Ee,yt,Ue,Tt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ae,nt,xt,Tt.width,Tt.height,yt,Tt.data):P.texSubImage2D(P.TEXTURE_2D,ae,nt,xt,Me,Ee,yt,Ue,Tt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ni),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gi),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zr),P.pixelStorei(P.UNPACK_SKIP_ROWS,ti),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ca),ae===0&&z.generateMipmaps&&P.generateMipmap(Ot),Ce.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G=null,W=null,N=0){return sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,G,W,N)},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),Ce.unbindTexture()},this.resetState=function(){T=0,A=0,S=null,Ce.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var zv=[{id:26,name:"\u7B2C\u4E09\u6559\u5B66\u697C",side:"\u897F\u5317\u95E8",x:540.09,z:-21.85,angle:2.597,width:12.6,depth:5.2,height:4.82,stand:[529,-40],facing:[-147,108,29]},{id:45,name:"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802",side:"\u5317\u95E8",x:157.21,z:-39.01,angle:Math.PI-.006,width:11.6,depth:3.16,height:3.75,stand:[157,-54],facing:[164,100,28]},{id:47,name:"\u6C11\u65CF\u98DF\u5802",side:"\u5317\u95E8",x:76,z:-40.1,angle:Math.PI-.01666,width:8.3,depth:2.95,height:3.65,stand:[75.5,-55],facing:[-164,91,30]},{id:50,name:"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802",side:"\u5317\u95E8",x:464.61,z:134.29,angle:Math.PI+.01945,width:10,depth:3.2,height:3.66,stand:[460,115],facing:[-158,91,31]}];function Ov(e,t,i){let r=Math.cos(e.angle),a=Math.sin(e.angle);return[e.x+t*r-i*a,e.z+t*a+i*r]}function id(e){return Ov(e,0,e.depth+.035)}var Pl=.145,Fv=[{id:94,name:"\u4F53\u80B2\u9986\u526F\u9986",side:"\u4E1C\u95E8",x:-558.2+25.22*Math.cos(Pl),z:-179.4+25.22*Math.sin(Pl),angle:Pl-Math.PI/2,width:8.1,depth:0,height:3.9,stand:[-518,-181],facing:[88,144,28],stop:5.15,across:4.6},{id:95,name:"\u4F53\u80B2\u9986\u4E3B\u9986",side:"\u4E1C\u95E8",x:-573.6+31.62,z:-51.8,angle:-Math.PI/2,width:15.6,depth:0,height:5.3,stand:[-523,-57],facing:[74,177,28],stop:11.55,across:3.9}],Bv=[{id:92,name:"\u7B2C\u56DB\u5B9E\u9A8C\u697C",side:"\u4E1C\u95E8",x:1.42,z:264.1,angle:-Math.PI/2,width:8,depth:0,height:5.45,stand:[15,264],facing:[82,187,22],stop:11.6},{id:96,name:"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3",side:"\u4E1C\u5317\u95E8",x:-536,z:121.6,angle:Math.PI+41*Math.PI/180,width:18,depth:0,height:6.7,stand:[-525,109],facing:[142,197,25],stop:11.08,across:.36},{id:109,name:"\u51B7\u94FE\u5927\u697C",side:"\u4E34\u6E56\u4FA7",x:-268.78,z:160.36,angle:Math.PI+Math.atan2(192,618),width:17,depth:0,height:4.7,stand:[-273,142],facing:[152,248,22],stop:16.28,across:9.48}],Ka=[...zv,...Fv,...Bv],rd=new Map(Ka.map(e=>[e.id,e]));var ya=[{id:1,name:"\u56FD\u9645\u57F9\u8BAD\u4E2D\u5FC3",x:447,z:-347,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,pose:[-49,88,37]},{id:2,name:"\u9752\u4E91\u9986",x:386.56,z:-349.3,height:15.2,kind:"service",area:"\u5317\u533A",rank:25},{id:3,name:"3\u53F7\u6559\u5E08\u516C\u5BD3",x:329.03,z:-352.51,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:4,name:"\u6559\u5DE5\u9910\u5385",x:264.48,z:-335.28,height:11.7,kind:"food",area:"\u5317\u533A",rank:25,rooms:["ruide"],alias:" \u745E\u5FB7\u53A6 \u745E\u5FB7\u53A6\u9910\u5385 \u6559\u5DE5\u98DF\u5802 \u6559\u5E08\u98DF\u5802"},{id:5,name:"2\u53F7\u6559\u5E08\u516C\u5BD3",x:203.02,z:-351.72,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:6,name:"1\u53F7\u6559\u5E08\u516C\u5BD3",x:203.07,z:-320.72,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:7,name:"4\u53F7\u6559\u5E08\u516C\u5BD3",x:128.59,z:-350.8,height:22.2,kind:"home",area:"\u5317\u533A",rank:25},{id:8,name:"5\u53F7\u6559\u5B66\u697C",x:135.5,z:-325.5,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,full:"5\u53F7\u6559\u5B66\u697C \u7BA1\u7406\u5B66\u9662\u65C5\u6E38\u7CFB",alias:"\u7B2C\u4E94\u6559\u5B66\u697C \u4E94\u6559"},{id:9,name:"5\u53F7\u6559\u5E08\u516C\u5BD3",x:96,z:-325.5,height:18.7,kind:"home",area:"\u5317\u533A",rank:25},{id:10,name:"\u897F\u5E73\u623F",x:65.16,z:-359.05,height:4.8,kind:"service",area:"\u5317\u533A",rank:25,pose:[-28,55,41]},{id:11,name:"\u516C\u5171\u7BA1\u7406\u5B66\u9662",x:522.93,z:-305.81,height:18.7,kind:"study",area:"\u5317\u533A",rank:25,full:"\u516C\u5171\u7BA1\u7406\u5B66\u9662 \u7ECF\u6D4E\u5B66\u9662",pose:[-120,99,36]},{id:12,name:"\u540E\u52E4\u5904",x:548.43,z:-256.1,height:11.7,kind:"service",area:"\u4E1C\u533A",rank:25,full:"\u540E\u52E4\u5904 \u57FA\u5EFA\u5904",pose:[-128,81,33]},{id:13,name:"2\u53F7\u529E\u516C\u697C",x:530.7,z:-206.94,height:24,kind:"study",area:"\u4E1C\u533A",rank:62,full:"2\u53F7\u529E\u516C\u697C \u4FE1\u606F\u5DE5\u7A0B\u5B66\u9662",pose:[-95,110,22]},{id:14,name:"\u7BA1\u7406\u5B66\u9662",x:381.41,z:-271.18,height:18.7,kind:"study",area:"\u4E1C\u533A",rank:44,full:"\u7BA1\u7406\u5B66\u9662 \u4F1A\u8BA1\u5B66\u9662"},{id:15,name:"\u6CD5\u5B66\u9662",x:405,z:-245,height:18.7,kind:"study",area:"\u4E1C\u533A",rank:25,full:"\u6CD5\u5B66\u9662 \u9A6C\u514B\u601D\u4E3B\u4E49\u5B66\u9662"},{id:16,name:"\u5706\u5385",x:418,z:-183,height:14,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[40,60,28]},{id:17,name:"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",x:385,z:-187,height:19.5,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[38,115,34]},{id:18,name:"1\u53F7\u6559\u5B66\u697C",x:346,z:-206,height:43,kind:"study",area:"\u4E1C\u533A",rank:84,note:"\u4F4D\u4E8E\u8001\u4E1C\u95E8\u897F\u5317\u4FA7\u3002\u4E3B\u697C\u524D\u7684\u5706\u5F62\u5E7F\u573A\u8FDE\u63A5\u6559\u5B66\u533A\u591A\u6761\u9053\u8DEF\uFF0C\u5411\u897F\u53EF\u5230\u9752\u5E74\u6E56\u3002",pose:[-6,158,22],alias:"\u7B2C\u4E00\u6559\u5B66\u697C \u4E00\u6559"},{id:19,name:"\u7406\u5B66\u9662",x:306,z:-206,height:36,kind:"study",area:"\u4E1C\u533A",rank:25},{id:20,name:"4\u53F7\u6559\u5B66\u697C",x:264.73,z:-203.24,height:22,kind:"study",area:"\u4E1C\u533A",rank:25,note:"\u4E00\u6559\u897F\u4FA7\u7684\u6559\u5B66\u697C\uFF0C\u897F\u90BB\u9752\u5E74\u6E56\uFF0C\u5411\u5357\u53EF\u5230\u8001\u56FE\u4E66\u9986\u3002",alias:"\u7B2C\u56DB\u6559\u5B66\u697C \u56DB\u6559"},{id:21,name:"\u6821\u533B\u9662",x:156.36,z:-278.4,height:11.7,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:43,note:"\u6821\u533B\u9662\u4F4D\u4E8E\u9752\u5E74\u6E56\u5317\u5CB8\uFF0C\u4E34\u8FD1\u5317\u533A\u6559\u5DE5\u751F\u6D3B\u533A\u3002"},{id:22,name:"\u5317\u533A\u670D\u52A1\u7528\u623F",x:199,z:-207,height:8.3,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u670D\u52A1\u7528\u623F\u5317\u533A",pose:[10,57,35]},{id:23,name:"\u534E\u6DA6\u8D85\u5E02\uFF08\u4E1C\u533A\uFF09",x:518.63,z:-113.14,height:11.7,kind:"service",area:"\u4E1C\u533A",rank:25,full:"\u534E\u6DA6\u8D85\u5E02"},{id:24,name:"\u7ECF\u6D4E\u7814\u7A76\u6240",x:481,z:-106,height:11.7,kind:"study",area:"\u4E1C\u533A",rank:25},{id:25,name:"\u5B66\u751F\u516C\u5BD340\u53F7\u697C",x:495.15,z:-87.31,height:18.7,kind:"home",area:"\u4E1C\u533A",rank:25,alias:"\u5BBF\u820D40\u53F7\u697C 40\u53F7\u5BBF\u820D"},{id:26,name:"3\u53F7\u6559\u5B66\u697C",x:533,z:-8,height:23,kind:"study",area:"\u4E1C\u533A",rank:53,pose:[44,100,30],alias:"\u7B2C\u4E09\u6559\u5B66\u697C \u4E09\u6559",note:"\u6B63\u95E8\u4F4D\u4E8E\u4E24\u7FFC\u4EA4\u63A5\u7684\u5185\u89D2\uFF0C\u671D\u897F\u5317\uFF0C\u6CBF\u659C\u5411\u95E8\u5ECA\u8FDB\u5165\u3002\u672C\u5BFC\u89C8\u4EC5\u5C55\u793A\u697C\u5916\u3002"},{id:27,name:"\u5B66\u751F\u516C\u5BD339\u53F7\u697C",x:488.47,z:-29.1,height:22.2,kind:"home",area:"\u4E1C\u533A",rank:25,alias:"\u5BBF\u820D39\u53F7\u697C 39\u53F7\u5BBF\u820D"},{id:28,name:"\u79D1\u5B66\u4F1A\u5802",x:440,z:-86,height:17,kind:"service",area:"\u4E1C\u533A",rank:60,full:"\u79D1\u5B66\u4F1A\u5802 \u6821\u56E2\u59D4 \u5B66\u751F\u4F1A",pose:[-31,94,32]},{id:29,name:"\u9636\u4E09\u3001\u9636\u56DB\u6559\u5BA4",x:390,z:-61,height:10,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[10,59,33]},{id:30,name:"1\u53F7\u5B9E\u9A8C\u697C",x:335,z:-70,height:27,kind:"study",area:"\u4E1C\u533A",rank:25},{id:31,name:"\u73AF\u5883\u80FD\u6E90+X\u521B\u65B0\u5B9E\u9A8C\u5BA4",x:325,z:-77,height:24,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[-177,84,30]},{id:32,name:"\u9636\u4E94\u3001\u9636\u516D\u6559\u5BA4",x:389,z:-11,height:10,kind:"study",area:"\u4E1C\u533A",rank:25,pose:[14,60,29]},{id:33,name:"2\u53F7\u5B9E\u9A8C\u697C",x:335,z:-20,height:23,kind:"study",area:"\u4E1C\u533A",rank:25},{id:34,name:"\u8001\u56FE\u4E66\u9986",x:265,z:-143,height:22,kind:"service",area:"\u4E1C\u533A",rank:59,full:"\u8D22\u52A1\u5904 \u5BA1\u8BA1\u5904 \u7F51\u7EDC\u5B89\u5168\u548C\u4FE1\u606F\u5316\u529E\u516C\u5BA4 \u5DE5\u4F1A \u6863\u6848\u7BA1\u7406\u4E2D\u5FC3",note:"\u4F4D\u4E8E\u9752\u5E74\u6E56\u4E1C\u5357\u4FA7\u3002\u73B0\u884C\u6821\u56FE\u5C06\u8FD9\u91CC\u6807\u4E3A\u8D22\u52A1\u5904\u3001\u5BA1\u8BA1\u5904\u3001\u5DE5\u4F1A\u7B49\u90E8\u95E8\u6240\u5728\u5730\u3002",pose:[89,92,18]},{id:35,name:"\u5B66\u751F\u516C\u5BD32\u53F7\u697C",x:195.62,z:-103.13,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D2\u53F7\u697C 2\u53F7\u5BBF\u820D"},{id:36,name:"\u5B66\u751F\u516C\u5BD31\u53F7\u697C",x:196.2,z:-65.14,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:57,alias:"\u5BBF\u820D1\u53F7\u697C 1\u53F7\u5BBF\u820D"},{id:37,name:"\u5B66\u751F\u516C\u5BD34\u53F7\u697C",x:137.33,z:-102.54,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D4\u53F7\u697C 4\u53F7\u5BBF\u820D"},{id:38,name:"\u5B66\u751F\u516C\u5BD33\u53F7\u697C",x:137.1,z:-65.61,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D3\u53F7\u697C 3\u53F7\u5BBF\u820D"},{id:39,name:"\u5B66\u751F\u516C\u5BD37\u53F7\u697C",x:79.11,z:-141.26,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D7\u53F7\u697C 7\u53F7\u5BBF\u820D"},{id:40,name:"\u5B66\u751F\u516C\u5BD36\u53F7\u697C",x:78.82,z:-104.16,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D6\u53F7\u697C 6\u53F7\u5BBF\u820D"},{id:41,name:"\u5B66\u751F\u516C\u5BD35\u53F7\u697C",x:80.27,z:-65.9,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D5\u53F7\u697C 5\u53F7\u5BBF\u820D"},{id:42,name:"2\u53F7\u6559\u5B66\u697C",x:264.57,z:-30.29,height:22.6,kind:"study",area:"\u4E1C\u533A",rank:54,alias:"\u7B2C\u4E8C\u6559\u5B66\u697C \u4E8C\u6559"},{id:43,name:"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662",x:222,z:-32,height:23.5,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662 \u751F\u7269\u6280\u672F\u4E0E\u98DF\u54C1\u79D1\u5B66\u5B66\u9662",pose:[167,82,31]},{id:44,name:"3\u53F7\u5B9E\u9A8C\u697C",x:225,z:-1,height:26.5,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,pose:[27,87,34]},{id:45,name:"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802",alias:"\u5317\u4E00\u98DF\u5802 \u5317\u533A\u4E00\u98DF\u5802 \u5317\u533A\u7B2C\u4E00\u98DF\u5802",x:157.28,z:-28.19,height:11.7,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:68,note:"\u4ECE\u5B66\u751F\u516C\u5BD3\u4E00\u4FA7\u7684\u5317\u95E8\u5230\u8FBE\uFF0C\u5357\u4FA7\u4E34\u6821\u56ED\u4E3B\u8DEF\u3002\u5BA4\u5185\u7528\u9910\u533A\u53C2\u8003\u5B66\u6821\u516C\u5E03\u7684\u4FEE\u7F2E\u5B9E\u62CD\u3002",pose:[-15,108,32],rooms:["canteen"]},{id:46,name:"\u534E\u6DA6\u8D85\u5E02\uFF08\u4E2D\u533A\uFF09",x:119.09,z:-21.5,height:8.3,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u534E\u6DA6\u8D85\u5E02 \u6D74\u5BA4"},{id:47,name:"\u6C11\u65CF\u98DF\u5802",x:78.85,z:-17.7,height:8.3,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:25,full:"\u6E05\u771F\u98DF\u5802 \u90AE\u5C40 \u5F00\u6C34\u623F",note:"\u6C11\u65CF\u98DF\u5802\u7684\u5BA4\u5185\u53C2\u8003\u5B66\u6821\u6539\u9020\u62A5\u9053\u3002\u7167\u7247\u4E2D\u53EF\u4EE5\u8FA8\u8BA4\u51FA\u7EFF\u8272\u201C\u6E05\u771F\u5C0F\u53A8\u201D\u62DB\u724C\uFF0C\u573A\u9986\u5F52\u5C5E\u636E\u6B64\u63A8\u5B9A\u3002",pose:[14,57,33],rooms:["halalcafe"],alias:"\u6E05\u771F\u9910\u5385"},{id:48,name:"\u5B66\u751F\u516C\u5BD343\u53F7\u697C",x:467.64,z:89.46,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D43\u53F7\u697C 43\u53F7\u5BBF\u820D"},{id:49,name:"\u5B66\u751F\u516C\u5BD346\u53F7\u697C",x:507.21,z:145.3,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-75,78,42],alias:"\u5BBF\u820D46\u53F7\u697C 46\u53F7\u5BBF\u820D"},{id:50,name:"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802",x:464.41,z:144.39,height:8.3,kind:"food",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,note:"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802\u3002\u5185\u666F\u53C2\u8003 2026 \u5E74\u5B66\u6821\u98DF\u5802\u6539\u9020\u56FE\u7247\uFF0C\u62A5\u9053\u6CA1\u6709\u5206\u522B\u6CE8\u660E\u6BCF\u5F20\u7167\u7247\u7684\u62CD\u6444\u5730\u70B9\u3002",rooms:["fifthcafe"]},{id:51,name:"\u5B66\u751F\u516C\u5BD344\u53F7\u697C",x:425.23,z:142.8,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-95,75,38],alias:"\u5BBF\u820D44\u53F7\u697C 44\u53F7\u5BBF\u820D"},{id:52,name:"\u5B66\u751F\u516C\u5BD345\u53F7\u697C",x:491.62,z:197.66,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D45\u53F7\u697C 45\u53F7\u5BBF\u820D"},{id:53,name:"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",x:448.88,z:236.43,height:22.2,kind:"home",area:"\u5357\u533A",rank:52,alias:"\u5BBF\u820D20\u53F7\u697C 20\u53F7\u5BBF\u820D"},{id:54,name:"\u5B9E\u8BAD\u697C",x:380.09,z:59.03,height:23.5,kind:"study",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:46,full:"\u5B9E\u8BAD\u697C 5\u53F7\u5B9E\u9A8C\u697C",pose:[145,108,32]},{id:55,name:"\u5B66\u751F\u516C\u5BD314\u53F7\u697C",x:379.34,z:92.69,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D14\u53F7\u697C 14\u53F7\u5BBF\u820D"},{id:56,name:"\u5B66\u751F\u516C\u5BD315\u53F7\u697C",x:379.51,z:123.01,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D15\u53F7\u697C 15\u53F7\u5BBF\u820D"},{id:57,name:"\u5B66\u751F\u516C\u5BD316\u53F7\u697C",x:377.96,z:156.4,height:22.2,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,alias:"\u5BBF\u820D16\u53F7\u697C 16\u53F7\u5BBF\u820D"},{id:58,name:"\u5F00\u6C34\u623F\u4E0E\u6D74\u5BA4",x:436.86,z:195.01,height:4.8,kind:"service",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,full:"\u5F00\u6C34\u623F \u6D74\u5BA4",pose:[153,72,47]},{id:59,name:"21\u53F7\u697C",x:352.75,z:193.5,height:18.7,kind:"home",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:25,pose:[-67,87,35]},{id:60,name:"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",x:377.2,z:240.25,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D17\u53F7\u697C 17\u53F7\u5BBF\u820D"},{id:61,name:"1\u53F7\u529E\u516C\u697C",x:299.8,z:81.54,height:18.2,kind:"service",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:48,pose:[-163,102,24],alias:"\u884C\u653F\u697C"},{id:62,name:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",x:299.42,z:180.8,height:8.3,kind:"food",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:52,full:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802 \u7269\u7F8E\u8D85\u5E02",note:"\u7269\u7F8E\u8D85\u5E02\u4F4D\u4E8E\u7B2C\u4E09\u5B66\u751F\u98DF\u5802\u4E8C\u697C\uFF0C\u5317\u9762\u662F\u529E\u516C\u697C\u524D\u7684\u82B1\u56ED\u3002",pose:[-138,105,36],rooms:["thirdcafe"],alias:"\u7269\u7F8E \u7269\u7F8E\u8D85\u5E02 \u4E09\u98DF\u5802 \u5357\u4E00\u98DF\u5802 \u5357\u533A\u4E00\u98DF\u5802"},{id:63,name:"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802",alias:"\u5357\u4E8C\u98DF\u5802 \u5357\u533A\u4E8C\u98DF\u5802",x:302.92,z:231.23,height:11.7,kind:"food",area:"\u5357\u533A",rank:57,note:"\u4F4D\u4E8E\u7B2C\u4E09\u5B66\u751F\u98DF\u5802\u5357\u4FA7\uFF0C\u897F\u9762\u9760\u8FD1\u5F90\u6E0A\u6E56\u3002",pose:[-159,128,31],rooms:["foodcourt"]},{id:64,name:"\u5B66\u751F\u516C\u5BD341\u53F7\u697C",x:214,z:47,height:18.7,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D41\u53F7\u697C 41\u53F7\u5BBF\u820D"},{id:65,name:"6\u53F7\u6559\u5B66\u697C",x:221.11,z:158.5,height:22.8,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:60,full:"6\u53F7\u6559\u5B66\u697C \u5927\u5B66\u5916\u8BED\u6559\u5B66\u90E8 \u9AD8\u804C\u4E0E\u7EE7\u7EED\u6559\u80B2\u5B66\u9662",note:"\u516D\u6559\u4F4D\u4E8E\u5357\u533A\u7530\u5F84\u573A\u4EE5\u4E1C\uFF0C\u5357\u9762\u662F\u5F90\u6E0A\u6E56\u3002\u6821\u56FE\u8FD8\u6807\u6CE8\u4E86\u5927\u5B66\u5916\u8BED\u6559\u5B66\u90E8\u548C\u7EE7\u7EED\u6559\u80B2\u76F8\u5173\u9662\u7CFB\u3002",pose:[-18,119,32],alias:"\u7B2C\u516D\u6559\u5B66\u697C \u516D\u6559"},{id:66,name:"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",x:378.75,z:276.66,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D18\u53F7\u697C 18\u53F7\u5BBF\u820D"},{id:67,name:"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",x:377.96,z:314.4,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,pose:[148,113,47],alias:"\u5BBF\u820D19\u53F7\u697C 19\u53F7\u5BBF\u820D"},{id:68,name:"\u5B66\u751F\u5DE5\u4F5C\u697C",x:283,z:284,height:18.5,kind:"service",area:"\u5357\u533A",rank:47,full:"\u515A\u59D4\u5B66\u5DE5\u90E8\uFF08\u5B66\u751F\u5904\u3001\u5927\u5B66\u751F\u521B\u4E1A\u4E2D\u5FC3\uFF09 \u4EBA\u6C11\u6B66\u88C5\u90E8 \u62DB\u751F\u4E0E\u5C31\u4E1A\u5904",note:"\u4F4D\u4E8E\u5357\u533A\u5BBF\u820D\u5317\u4FA7\uFF0C\u6821\u56FE\u6807\u6CE8\u6709\u5B66\u751F\u5DE5\u4F5C\u3001\u62DB\u751F\u548C\u5C31\u4E1A\u7B49\u670D\u52A1\u90E8\u95E8\u3002",pose:[-22,120,32],rooms:["servicehall"],alias:"\u5B66\u5DE5\u697C"},{id:69,name:"\u5B66\u751F\u516C\u5BD333\u53F7\u697C",x:390.06,z:368.41,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D33\u53F7\u697C 33\u53F7\u5BBF\u820D"},{id:70,name:"\u5B66\u751F\u516C\u5BD332\u53F7\u697C",x:412,z:399.5,height:18.7,kind:"home",area:"\u5357\u533A",rank:25,pose:[-80,78,43],alias:"\u5BBF\u820D32\u53F7\u697C 32\u53F7\u5BBF\u820D"},{id:71,name:"\u5B66\u751F\u516C\u5BD331\u53F7\u697C",x:388.53,z:431.63,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D31\u53F7\u697C 31\u53F7\u5BBF\u820D"},{id:72,name:"\u5B66\u751F\u516C\u5BD330\u53F7\u697C",x:406.5,z:459.5,height:18.7,kind:"home",area:"\u5357\u533A",rank:25,pose:[-93,93,45],alias:"\u5BBF\u820D30\u53F7\u697C 30\u53F7\u5BBF\u820D"},{id:73,name:"\u5B66\u751F\u516C\u5BD329\u53F7\u697C",x:389.79,z:493.14,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D29\u53F7\u697C 29\u53F7\u5BBF\u820D"},{id:74,name:"\u5B66\u751F\u516C\u5BD328\u53F7\u697C",x:344.09,z:478.51,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D28\u53F7\u697C 28\u53F7\u5BBF\u820D"},{id:75,name:"\u5B66\u751F\u516C\u5BD327\u53F7\u697C",x:299.46,z:462.81,height:22.2,kind:"home",area:"\u5357\u533A",rank:47,alias:"\u5BBF\u820D27\u53F7\u697C 27\u53F7\u5BBF\u820D"},{id:76,name:"\u5B66\u751F\u516C\u5BD326\u53F7\u697C",x:286.7,z:434.73,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D26\u53F7\u697C 26\u53F7\u5BBF\u820D"},{id:77,name:"\u5B66\u751F\u516C\u5BD325\u53F7\u697C",x:306.41,z:406.5,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,note:"\u5B66\u751F\u516C\u5BD3 25 \u53F7\u697C\u4E0E 24\u300126 \u53F7\u697C\u76F8\u63A5\u3002\u4E1C\u5357\u89D2\u6709\u4E00\u5EA7\u65B9\u5F62\u949F\u5854\uFF0C\u5E95\u5C42\u7559\u6709\u901A\u9053\u3002",pose:[-102,84,43],alias:"\u5BBF\u820D25\u53F7\u697C 25\u53F7\u5BBF\u820D \u949F\u5854 \u5927\u949F"},{id:78,name:"\u5B66\u751F\u516C\u5BD324\u53F7\u697C",x:287.34,z:379.07,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D24\u53F7\u697C 24\u53F7\u5BBF\u820D"},{id:79,name:"\u5B66\u751F\u516C\u5BD323\u53F7\u697C",x:306.38,z:351.43,height:22.2,kind:"home",area:"\u5357\u533A",rank:57,note:"\u5357\u533A\u8FDE\u9662\u5F0F\u5BBF\u820D\u7684\u4E00\u90E8\u5206\u3002\u5BA4\u5185\u4E3A\u516C\u5BD3\u5178\u578B\u9648\u8BBE\u793A\u610F\uFF0C\u5177\u4F53\u623F\u578B\u56E0\u697C\u680B\u800C\u5F02\u3002",pose:[157,93,38],rooms:["dorm"],alias:"\u5BBF\u820D23\u53F7\u697C 23\u53F7\u5BBF\u820D"},{id:80,name:"7\u53F7\u6559\u5B66\u697C",x:221.43,z:281.48,height:23,kind:"study",area:"\u5357\u533A",rank:78,note:"\u4E03\u6559\u4F4D\u4E8E\u5F90\u6E0A\u6E56\u5357\u9762\uFF0C\u5317\u4FA7\u6709\u5706\u5F62\u9644\u697C\u3002\u4E8C\u5C42\u5C31\u4E1A\u5BA3\u8BB2\u5385\u7684\u7EA2\u8272\u5EA7\u6905\u548C\u6D45\u6728\u8BB2\u53F0\u53C2\u8003\u6821\u65B9\u5B9E\u62CD\u3002",pose:[147,94,27],rooms:["auditorium"],alias:"\u7B2C\u4E03\u6559\u5B66\u697C \u4E03\u6559 \u5C31\u4E1A\u5BA3\u8BB2\u5385"},{id:81,name:"\u91D1\u5DE5\u8F66\u95F4",x:110.86,z:313.29,height:8.3,kind:"study",area:"\u5357\u533A",rank:25,pose:[157,111,37]},{id:82,name:"\u5B66\u751F\u516C\u5BD349\u53F7\u697C",x:111,z:345,height:22.2,kind:"home",area:"\u5357\u533A",rank:25,alias:"\u5BBF\u820D49\u53F7\u697C 49\u53F7\u5BBF\u820D"},{id:83,name:"\u91D1\u5DE5\u5382",x:-16.83,z:-46.44,height:4.8,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:25,pose:[13,53,26]},{id:84,name:"\u5B66\u751F\u516C\u5BD313\u53F7\u697C",x:-82,z:-236,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:47,pose:[-37,86,34],alias:"\u5BBF\u820D13\u53F7\u697C 13\u53F7\u5BBF\u820D"},{id:85,name:"\u5B66\u751F\u516C\u5BD312\u53F7\u697C",x:-115,z:-233.5,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D12\u53F7\u697C 12\u53F7\u5BBF\u820D"},{id:86,name:"\u5B66\u751F\u516C\u5BD311\u53F7\u697C",x:-114.83,z:-178.89,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D11\u53F7\u697C 11\u53F7\u5BBF\u820D"},{id:87,name:"\u5B66\u751F\u516C\u5BD310\u53F7\u697C",x:-114.83,z:-140.57,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D10\u53F7\u697C 10\u53F7\u5BBF\u820D"},{id:88,name:"\u5B66\u751F\u516C\u5BD39\u53F7\u697C",x:-109.92,z:-103.52,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D9\u53F7\u697C 9\u53F7\u5BBF\u820D"},{id:89,name:"\u5B66\u751F\u516C\u5BD38\u53F7\u697C",x:-103.88,z:-65.36,height:22.2,kind:"home",area:"\u4E2D\u5FC3\u533A",rank:25,alias:"\u5BBF\u820D8\u53F7\u697C 8\u53F7\u5BBF\u820D"},{id:90,name:"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",x:-105.81,z:-30.73,height:11.7,kind:"food",area:"\u4E2D\u5FC3\u533A",rank:56},{id:91,name:"\u56FE\u4E66\u9986",x:-30,z:100,height:31,kind:"study",area:"\u4E2D\u5FC3\u533A",rank:100,full:"\u65B0\u56FE\u4E66\u9986",note:"\u56FE\u4E66\u9986\u5317\u9762\u6B63\u5BF9\u7BEE\u7403\u573A\uFF0C\u4E24\u7FFC\u73AF\u7ED5\u73BB\u7483\u91C7\u5149\u4E2D\u5EAD\u3002\u9986\u5185\u7684\u201C\u5546\u201D\u5B57\u6D6E\u96D5\u5899\u3001\u9605\u89C8\u957F\u684C\u548C\u65B0\u88C5\u53F0\u706F\u90FD\u53EF\u4EE5\u8FD1\u770B\u3002",pose:[-164,176,25],rooms:["atrium","libservice","reading","hall"],alias:"\u65B0\u9986 \u56FE\u4E66\u9986 \u5546\u5B57\u5899 \u9605\u89C8\u5BA4 \u8BFB\u8005\u670D\u52A1 \u6717\u8BFB\u4EAD \u501F\u8FD8 \u56FD\u9645\u62A5\u544A\u5385"},{id:92,name:"4\u53F7\u5B9E\u9A8C\u697C",x:-21,z:255,height:38.6,kind:"study",area:"\u5357\u533A",rank:65,note:"\u56FE\u4E66\u9986\u4EE5\u5357\u7684\u5B9E\u9A8C\u697C\u7FA4\uFF0C\u4E24\u5EA7\u4F53\u91CF\u7531\u8FDE\u5ECA\u8854\u63A5\u3002\u5317\u697C\u897F\u7FFC\u6CBF\u9053\u8DEF\u659C\u5411\u5C55\u5F00\u3002",pose:[82,187,22]},{id:93,name:"\u9AD8\u5C14\u592B\u7EC3\u4E60\u573A",x:-395,z:-206,height:18,kind:"sport",area:"\u897F\u533A",rank:49,full:"\u9AD8\u5C14\u592B\u4E13\u4E1A\u80FD\u529B\u5B9E\u8DF5\u6559\u80B2\u57FA\u5730",note:"\u5317\u6E56\u897F\u5317\u4FA7\u7684\u5BA4\u5916\u5B9E\u8DF5\u573A\u5730\u3002\u957F\u6761\u5F62\u7EC3\u4E60\u533A\u6CBF\u6821\u754C\u5C55\u5F00\uFF0C\u4E1C\u5357\u9762\u7D27\u90BB\u6E56\u5CB8\u6797\u5E26\u3002",pose:[-79,230,41]},{id:94,name:"\u4F53\u80B2\u9986\u526F\u9986",x:-558,z:-179,height:23,kind:"sport",area:"\u897F\u533A",rank:55,full:"\u4F53\u80B2\u9986\u526F\u9986 \u4F53\u80B2\u6559\u5B66\u90E8",note:"\u4F53\u80B2\u9986\u5317\u4FA7\u7684\u526F\u9986\u4E0E\u4E3B\u9986\u4EE5\u67B6\u7A7A\u8FDE\u5ECA\u8FDE\u63A5\u3002\u62F1\u9876\u5929\u7A97\u4E3A\u7FBD\u6BDB\u7403\u573A\u5F15\u5165\u81EA\u7136\u5149\u3002",pose:[47,172,34],rooms:["badminton"]},{id:95,name:"\u4F53\u80B2\u9986",x:-574,z:-52,height:31,kind:"sport",area:"\u897F\u533A",rank:89,note:"\u4ECE\u897F\u95E8\u5411\u5317\u53EF\u89C1\u94F6\u8272\u66F2\u9762\u5C4B\u9876\u3002\u4E3B\u9986\u8BBE\u7BEE\u7403\u573A\u548C\u53CC\u5C42\u89C2\u4F17\u5E2D\uFF0C\u4E3B\u526F\u9986\u4E4B\u95F4\u6709\u4E94\u73AF\u6807\u5FD7\u3002",pose:[140,185,25],rooms:["arena"]},{id:96,name:"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3",x:-562,z:146,height:50,kind:"study",area:"\u897F\u533A",rank:91,full:"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3 \u5916\u56FD\u8BED\u5B66\u9662 \u56FD\u9645\u6559\u80B2\u5408\u4F5C\u5B66\u9662 \u827A\u672F\u5B66\u9662 \u7269\u7F8E\u8D85\u5E02",note:"\u4F4D\u4E8E\u897F\u95E8\u5357\u4FA7\u3002\u5F27\u5F62\u6559\u5B66\u697C\u56F4\u5408\u51FA\u692D\u5706\u5EAD\u9662\uFF0C\u897F\u5357\u89D2\u7684\u9AD8\u5C42\u5854\u697C\u662F\u6821\u56ED\u5929\u9645\u7EBF\u4E0A\u7684\u5730\u6807\u3002",pose:[142,197,25],rooms:["fiuroom"],alias:"\u56FD\u9645\u6559\u80B2\u4E2D\u5FC3 \u56FD\u6559 FIU"},{id:97,name:"\u53D8\u7535\u7AD9",x:274,z:-6,height:4.8,kind:"service",area:"\u4E1C\u533A",rank:10,pose:[22,50,33]},{id:98,name:"\u4FDD\u536B\u5904",x:332.5,z:-0,height:4.8,kind:"service",area:"\u4E1C\u533A",rank:10,pose:[-20,77,32]},{id:99,name:"35KV\u53D8\u7535\u7AD9",x:-452.39,z:234.4,height:8.3,kind:"service",area:"\u897F\u533A",rank:10,pose:[159,83,50]},{id:100,name:"\u70ED\u4EA4\u6362\u7AD9\uFF08\u897F\uFF09",x:-398.08,z:252.87,height:4.8,kind:"service",area:"\u897F\u533A",rank:10,full:"\u70ED\u4EA4\u6362\u7AD9",pose:[153,61,47]},{id:101,name:"\u70ED\u4EA4\u6362\u7AD9\uFF08\u5357\uFF09",x:-31,z:355,height:4.8,kind:"service",area:"\u5357\u533A",rank:10,full:"\u70ED\u4EA4\u6362\u7AD9",pose:[151,63,46]},{id:102,name:"\u57FA\u5EFA\u4ED3\u5E93",x:-136.39,z:-231.52,height:4.8,kind:"service",area:"\u4E2D\u5FC3\u533A",rank:10,pose:[-91,53,44]},{id:103,name:"\u5B66\u751F\u516C\u5BD347\u53F7\u697C",x:87,z:383,height:22.2,kind:"home",area:"\u5357\u533A",rank:10,alias:"\u5BBF\u820D47\u53F7\u697C 47\u53F7\u5BBF\u820D"},{id:104,name:"\u5B66\u751F\u516C\u5BD348\u53F7\u697C",x:149,z:390,height:22.2,kind:"home",area:"\u5357\u533A",rank:10,alias:"\u5BBF\u820D48\u53F7\u697C 48\u53F7\u5BBF\u820D"},{id:105,name:"\u4E3B\u6821\u95E8",x:551,z:22,height:28.4,kind:"gate",area:"\u4E1C\u5357\u751F\u6D3B\u533A",rank:98,note:"\u4E5F\u79F0\u65B0\u4E1C\u95E8\u3002\u6CBF\u4E1C\u897F\u5411\u6821\u56ED\u4E3B\u8DEF\u5411\u897F\uFF0C\u53EF\u4F9D\u6B21\u5230\u8FBE\u4E2D\u5FC3\u6559\u5B66\u533A\u3001\u56FE\u4E66\u9986\u548C\u53CC\u5B50\u6E56\u3002",pose:[88,77,5],alias:"\u65B0\u4E1C\u95E8 \u4E1C\u95E8 \u6B63\u95E8 \u5149\u8363\u9053"},{id:106,name:"\u8001\u4E1C\u95E8",x:568,z:-139,height:6,kind:"gate",area:"\u4E1C\u533A",rank:61,note:"\u4F4D\u4E8E\u4E3B\u6821\u95E8\u4EE5\u5317\u3002\u5165\u6821\u540E\u5411\u897F\u53EF\u5230\u7B2C\u4E00\u6559\u5B66\u697C\u4E0E\u9752\u5E74\u6E56\u3002",pose:[85,42,9],alias:"\u4E1C\u95E8"},{id:107,name:"\u897F\u95E8",x:-655,z:19,height:7,kind:"gate",area:"\u897F\u533A",rank:72,note:"\u6821\u65B9 2026 \u5E74 11 \u6708\u516C\u544A\u5217\u51FA\u7684\u65F6\u6BB5\u4E3A\u6BCF\u65E5 6:00 \u81F3 22:30\uFF0C\u65BD\u5DE5\u671F\u4EC5\u7559\u5317\u534A\u5E45\u901A\u884C\u3002\u5DE5\u4F5C\u65E5\u65E9\u665A\u9AD8\u5CF0\u7684\u5355\u5411\u89C4\u5B9A\u9002\u7528\u4E8E\u8F66\u8F86\u3002\u8BF7\u4EE5\u6700\u65B0\u6821\u65B9\u901A\u77E5\u4E3A\u51C6\u3002",pose:[-99,49,9]},{id:108,name:"\u5357\u95E8",x:-110,z:349,height:5,kind:"gate",area:"\u5357\u533A",rank:55,note:"\u51B7\u94FE\u5927\u697C\u4EE5\u4E1C\u3002\u6821\u65B9\u516C\u544A\u81EA 2026 \u5E74 11 \u6708 12 \u65E5\u8D77\u5BF9\u5E08\u751F\u3001\u6559\u804C\u5DE5\u5F00\u653E\uFF0C\u65F6\u6BB5\u4E3A\u6BCF\u65E5 6:00 \u81F3 22:30\u3002\u5B9E\u9645\u51FA\u5165\u5B89\u6392\u4EE5\u6821\u65B9\u6700\u65B0\u901A\u77E5\u4E3A\u51C6\u3002",pose:[3,39,8]},{id:109,name:"\u51B7\u94FE\u5927\u697C",x:-270,z:192,height:30,kind:"study",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:93,note:"\u51B7\u94FE\u7269\u6D41\u8BBE\u65BD\u6280\u672F\u521B\u65B0\u4E0E\u804C\u4E1A\u80FD\u529B\u63D0\u5347\u4E2D\u5FC3\u4E8E 2025 \u5E74\u7AE3\u5DE5\u3002\u9762\u5411\u5357\u6E56\u7684\u5F27\u5F62\u4F4E\u697C\u4E0E\u540E\u65B9\u4E3B\u697C\u76F8\u8FDE\uFF0C\u6821\u53F2\u9986\u4F4D\u4E8E B \u533A\u897F\u4FA7\u3002",pose:[152,248,22],rooms:["smart","history","lecture","studio","greenroom","forum"],alias:"\u51B7\u94FE\u4E2D\u5FC3 \u667A\u6167\u6559\u5BA4 \u6821\u53F2\u9986 \u65B0\u6587\u79D1\u5B9E\u9A8C\u4E2D\u5FC3 \u9636\u68AF\u6559\u5BA4 \u591A\u5A92\u4F53\u6559\u5BA4 \u7B2C\u4E8C\u5B66\u672F\u62A5\u544A\u5385"},{id:110,name:"\u5317\u6E56",x:-263,z:-89,height:1,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:81,note:"\u53CC\u5B50\u6E56\u7684\u5317\u4FA7\u6C34\u57DF\u3002\u6E56\u5FC3\u6709\u4E00\u5EA7\u6797\u6728\u8986\u76D6\u7684\u5C0F\u5C9B\uFF0C\u897F\u5317\u9762\u662F\u9AD8\u5C14\u592B\u7EC3\u4E60\u573A\u3002",pose:[31,255,34],alias:"\u53CC\u5B50\u6E56"},{id:111,name:"\u5357\u6E56",x:-247,z:86,height:1,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:79,note:"\u53CC\u5B50\u6E56\u7684\u5357\u4FA7\u6C34\u57DF\u3002\u4ECE\u6E56\u8FB9\u5411\u5357\u53EF\u671B\u89C1\u51B7\u94FE\u5927\u697C\u7684\u767D\u8272\u5F27\u5F62\u7ACB\u9762\u3002",pose:[152,235,25],alias:"\u53CC\u5B50\u6E56"},{id:112,name:"\u9752\u5E74\u6E56",x:122,z:-228,height:1,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:86,note:"\u5317\u533A\u7530\u5F84\u573A\u4EE5\u4E1C\u3001\u6821\u533B\u9662\u4EE5\u5357\u7684\u6C34\u9762\u3002\u6CBF\u6E56\u4E1C\u5CB8\u6B65\u9053\u53EF\u4EE5\u524D\u5F80\u6559\u5B66\u697C\u3002",pose:[43,169,27]},{id:113,name:"\u6E56\u5FC3\u4EAD",x:487,z:-251,height:8,kind:"nature",area:"\u4E1C\u533A",rank:63,note:"\u4E24\u5EA7\u76F8\u8FDE\u7684\u4EAD\u5B50\u4F4D\u4E8E\u8001\u4E1C\u95E8\u4EE5\u5317\u7684\u5C0F\u5858\u4E2D\uFF0C\u5468\u56F4\u662F\u6559\u5B66\u548C\u529E\u516C\u5EFA\u7B51\u3002",pose:[58,33,26],alias:"\u53CC\u4EAD"},{id:114,name:"\u5F90\u6E0A\u6E56",x:222,z:229,height:1,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:44,note:"\u516D\u6559\u548C\u4E03\u6559\u4E4B\u95F4\u7684\u5C0F\u6C34\u9762\uFF0C\u6CBF\u5CB8\u6709\u6B65\u884C\u5C0F\u5F84\u3002",pose:[-11,96,30]},{id:115,name:"\u5317\u533A\u7530\u5F84\u573A",x:-6,z:-269,height:2,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:95,note:"\u6821\u56ED\u5317\u90E8\u7684\u6807\u51C6\u8DD1\u9053\u548C\u8DB3\u7403\u573A\u3002\u4E1C\u4FA7\u662F\u9752\u5E74\u6E56\uFF0C\u5357\u4FA7\u662F\u591A\u79CD\u7403\u7C7B\u573A\u5730\u3002",pose:[-34,256,39],alias:"\u5317\u64CD\u573A \u4F53\u80B2\u573A \u8FD0\u52A8\u573A \u8DB3\u7403\u573A"},{id:116,name:"\u7BEE\u7403\u573A",x:-5,z:-19,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:52,note:"\u4F4D\u4E8E\u56FE\u4E66\u9986\u5317\u9762\uFF0C\u9694\u6821\u56ED\u4E3B\u8DEF\u4E0E\u56FE\u4E66\u9986\u76F8\u671B\u3002",pose:[145,131,35]},{id:117,name:"\u7F51\u7403\u573A",x:4,z:-132,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:37,note:"\u5317\u533A\u7530\u5F84\u573A\u4EE5\u5357\u7684\u56F4\u7F51\u7403\u573A\u3002",pose:[39,118,46]},{id:118,name:"\u897F\u533A\u7BEE\u7403\u4E0E\u5339\u514B\u7403\u573A",x:-43,z:-124,height:4,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:33,note:"\u6839\u636E\u5B66\u6821 2026 \u5E74\u6691\u671F\u6539\u9020\u4FE1\u606F\uFF0C\u573A\u5730\u914D\u7F6E\u4E09\u7247\u7BEE\u7403\u573A\u4E0E\u56DB\u7247\u5339\u514B\u7403\u573A\u3002\u4F4D\u7F6E\u6309\u7167\u7247\u6BD4\u5BF9\u63A8\u4F30\u3002",pose:[-35,120,39]},{id:119,name:"\u6392\u7403\u573A",x:263,z:-80,height:3,kind:"sport",area:"\u4E1C\u533A",rank:38,note:"\u4F4D\u4E8E\u4E8C\u53F7\u6559\u5B66\u697C\u5317\u4FA7\u3002",pose:[16,105,44]},{id:120,name:"\u745E\u5FB7\u53A6\u55B7\u6CC9",x:279,z:-271,height:4,kind:"nature",area:"\u4E1C\u533A",rank:37,note:"\u4F4D\u4E8E\u6559\u5DE5\u9910\u5385\u524D\u3002\u4E2D\u5FC3\u55B7\u5934\u548C\u73AF\u5F62\u6C34\u666F\u53C2\u8003 2026 \u5E74\u6691\u671F\u4FEE\u7F2E\u7167\u7247\u3002",pose:[26,43,25]},{id:121,name:"\u4E00\u6559\u55B7\u6CC9",x:333,z:-139,height:6,kind:"nature",area:"\u4E1C\u533A",rank:43,note:"\u6559\u5B66\u697C\u524D\u7684\u5706\u5F62\u6C34\u666F\uFF0C\u94F6\u8272\u87BA\u65CB\u96D5\u5851\u524D\u6709 I \u2661 TUC \u7ACB\u4F53\u5B57\u3002",pose:[90,20.8,11],alias:"I \u2665 TUC I\u2665TUC I love TUC"},{id:122,name:"\u4E2D\u5FC3\u5E7F\u573A",x:-154,z:12.5,height:5,kind:"nature",area:"\u53CC\u5B50\u6E56\u7247\u533A",rank:44,note:"\u4E1C\u897F\u4E3B\u8DEF\u4E0A\u7684\u73AF\u5C9B\uFF0C\u897F\u4FA7\u662F\u53CC\u5B50\u6E56\uFF0C\u4E1C\u5357\u4FA7\u4E3A\u56FE\u4E66\u9986\u3002",pose:[65,63,37]},{id:123,name:"\u5357\u533A\u7530\u5F84\u573A",x:119,z:122,height:3,kind:"sport",area:"\u4E2D\u5FC3\u533A",rank:49,note:"\u6821\u65B9\u4E8E 2026 \u5E74 10 \u6708 30 \u65E5\u516C\u544A\u5C01\u95ED\u65BD\u5DE5\u3002\u56FE\u4E2D\u4FDD\u7559\u539F\u573A\u5730\u8F6E\u5ED3\uFF0C\u65BD\u5DE5\u5E03\u7F6E\u4E3A\u793A\u610F\u3002",pose:[-68,242,38],alias:"\u5357\u64CD\u573A \u5357\u533A\u98DF\u5802 \u65BD\u5DE5"},{id:124,name:"\u53CC\u78B3\u4E2D\u5FC3\u65BD\u5DE5\u533A",x:-442,z:98,height:6,kind:"service",area:"\u897F\u533A",rank:22,note:"\u53CC\u78B3\u5B66\u79D1\u4EA4\u53C9\u4E0E\u79D1\u6280\u521B\u65B0\u4E2D\u5FC3\u5EFA\u8BBE\u533A\u57DF\u3002\u56F4\u6321\u8303\u56F4\u53C2\u8003\u6821\u65B9\u901A\u884C\u56FE\uFF0C\u5305\u62EC\u5317\u6E56\u897F\u5CB8\u5C40\u90E8\u7528\u5730\u3002\u5177\u4F53\u65BD\u5DE5\u8FDB\u5EA6\u4E3A\u793A\u610F\u3002",pose:[23,190,36]},{id:125,name:"\u4E00\u671F\u5BBF\u820D\u53CA\u5317\u533A\u98DF\u5802",x:215,z:-425,height:17,kind:"home",area:"\u5317\u533A",rank:34,note:"\u6821\u56ED\u5317\u4FA7\u5728\u5EFA\u533A\u57DF\u3002\u6821\u65B9\u6D88\u606F\u663E\u793A\u90E8\u5206\u697C\u680B\u4E3B\u4F53\u5DF2\u5C01\u9876\uFF0C\u65BD\u5DE5\u573A\u666F\u4E3A\u6982\u7565\u793A\u610F\u3002",pose:[35,310,32]},{id:126,name:"\u4E8C\u671F\u5BBF\u820D\u65BD\u5DE5\u533A",x:-119,z:-314,height:6,kind:"home",area:"\u5317\u533A",rank:20,note:"\u5317\u533A\u7530\u5F84\u573A\u897F\u4FA7\u7684\u5EFA\u8BBE\u7528\u5730\uFF0C\u56F4\u6321\u8303\u56F4\u4F9D\u636E\u5B66\u6821 2026 \u5E74 11 \u6708\u901A\u884C\u56FE\u8FD1\u4F3C\u7ED8\u5236\u3002",pose:[27,185,32]},{id:127,name:"\u8BFB\u4E66\u697C",x:339,z:0,height:6,kind:"study",area:"\u4E1C\u533A",rank:16,note:"\u4E8C\u53F7\u5B9E\u9A8C\u697C\u5357\u4FA7\uFF0C\u6BD7\u90BB\u4FDD\u536B\u5904\u3002",pose:[7,97,28]},{id:128,name:"\u5357\u533A\u4F53\u80B2\u4F11\u95F2\u5E7F\u573A",x:222.5,z:353,height:4,kind:"sport",area:"\u5357\u533A",rank:51,note:"\u4E03\u6559\u4EE5\u5357\uFF0C\u84DD\u8272\u7403\u573A\u548C\u5065\u8EAB\u5668\u68B0\u65C1\u6709\u5706\u5F62\u6821\u5FBD\u5E7F\u573A\u3002\u6821\u65B9 2026 \u5E74 11 \u6708\u901A\u544A\u5C01\u95ED\u5E7F\u573A\u897F\u4FA7\u4E0E 48\u300149 \u53F7\u697C\u4E4B\u95F4\u7684\u9053\u8DEF\uFF0C\u884C\u4EBA\u548C\u8F66\u8F86\u5747\u987B\u7ED5\u884C\u3002",pose:[-11,84,36],alias:"\u7FBD\u6BDB\u7403 \u5065\u8EAB \u5355\u53CC\u6760"},{id:129,name:"\u6821\u8BAD\u77F3",x:-7,z:49.92,height:2.8,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:19,note:"\u56FE\u4E66\u9986\u5317\u4FA7\u8349\u5730\u4E0A\u7684\u666F\u77F3\uFF0C\u5206\u4E24\u884C\u523B\u7740\u201C\u7B03\u5B66 \u5F18\u6BC5\uFF0C\u660E\u5FB7 \u6D4E\u4E16\u201D\u3002\u8349\u5730\u548C\u8E0F\u6B65\u53C2\u7167\u5B66\u6821 2026 \u5E74\u590F\u5B63\u5B9E\u62CD\u3002",pose:[166,9.1,9],alias:"\u7B03\u5B66 \u5F18\u6BC5 \u660E\u5FB7 \u6D4E\u4E16"},{id:130,name:"\u9752\u5E74\u6E56\u4EB2\u6C34\u53F0",x:135,z:-263.55,height:3.72,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:21,note:"\u6821\u533B\u9662\u524D\u7684\u6E56\u5CB8\u6709\u84DD\u8272\u4E0E\u94F6\u8272\u91D1\u5C5E\u6846\u67B6\u3002\u6A21\u578B\u6309\u6821\u56ED\u98CE\u666F\u7167\u7247\u53CA\u5CB8\u7EBF\u63A8\u7B97\u4F4D\u7F6E\u3002",pose:[-29,31,13],alias:"\u9752\u5E74\u6E56\u5E73\u53F0 \u6EE8\u6C34\u5E73\u53F0"},{id:131,name:"\u5357\u533A\u949F\u5854",x:338.35,z:412.68,height:31.25,kind:"nature",area:"\u5357\u533A",rank:30,note:"25 \u53F7\u516C\u5BD3\u4E1C\u5357\u89D2\u7684\u949F\u5854\uFF0C\u9876\u90E8\u6709\u65B9\u5F62\u5F00\u53E3\uFF0C\u5357\u9762\u548C\u897F\u9762\u8BBE\u6709\u8868\u76D8\u3002\u6A21\u578B\u91CC\u7684\u6307\u9488\u4E0E\u9009\u5B9A\u7684\u5317\u4EAC\u65F6\u95F4\u540C\u6B65\u3002",pose:[-29,48,10,16.2],alias:"\u5927\u949F \u949F\u697C \u65F6\u949F"},{id:132,name:"\u521D\u5FC3\u77F3",x:-55.4,z:49.62,height:2.88,kind:"nature",area:"\u4E2D\u5FC3\u533A",rank:14,note:"\u56FE\u4E66\u9986\u524D\u7AD6\u523B\u201C\u521D\u5FC3\u201D\u7684\u666F\u77F3\u3002\u77F3\u5F62\u53C2\u8003\u5B66\u6821\u62DB\u751F\u5BA3\u4F20\u7247\uFF0C\u5177\u4F53\u4F4D\u7F6E\u6839\u636E\u753B\u9762\u63A8\u4F30\u3002",pose:[-158,8.7,8],alias:"\u521D\u5FC3"}];for(let e of Ka)ya[e.id-1].pose=e.facing;var _a=[[21,"\u6821\u533B\u9662",156.5,-287.68,3.1568,3.9],[8,"\u7B2C\u4E94\u6559\u5B66\u697C",139.22,-315.45,0,3.9],[2,"\u9752\u4E91\u9986",388.13,-338.51,.0177,3.9],[1,"\u56FD\u9645\u57F9\u8BAD\u4E2D\u5FC3",443.16,-335.31,-.7726,3.9],[14,"\u7BA1\u7406\u5B66\u9662",372.54,-280.66,3.1255,3.9],[14,"\u4F1A\u8BA1\u5B66\u9662",390.28,-261.7,-.0161,3.9],[17,"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",395.18,-230.86,3.1469,3.9],[17,"\u5B66\u672F\u4EA4\u6D41\u4E2D\u5FC3",386.46,-176.48,.0053,3.9],[13,"\u7B2C\u4E8C\u529E\u516C\u697C",509.79,-206.9,1.5689,3.9],[12,"\u57FA\u5EFA\u5904",554.8,-247.3,.4047,3.9],[12,"\u540E\u52E4\u5904",532.34,-253.99,.4047,3.9],[28,"\u6821\u56E2\u59D4",465.73,-121.86,3.1371,3.9],[30,"\u7B2C\u4E00\u5B9E\u9A8C\u697C",321.2,-56.99,.0049,3.9],[29,"\u9636\u4E09\u9636\u56DB",389.88,-55.31,.0049,3.9],[34,"\u6863\u6848\u7BA1\u7406\u4E2D\u5FC3",253.86,-106.2,-.0027,3.9],[34,"\u4E2D\u56FD\u5EFA\u8BBE\u94F6\u884C",291.57,-153.42,-1.5735,3.9],[43,"\u673A\u68B0\u5DE5\u7A0B\u5B66\u9662",224.39,-40.46,3.1607,3.9],[44,"\u7B2C\u4E09\u5B9E\u9A8C\u697C",232.41,9.03,.0191,3.9],[42,"\u7B2C\u4E8C\u6559\u5B66\u697C",255.42,-17.88,.036,3.9],[33,"\u7B2C\u4E8C\u5B9E\u9A8C\u697C",328.92,-7.93,.0019,3.9],[32,"\u9636\u4E94\u9636\u516D",390.03,-3.16,.0019,3.9],[80,"\u7B2C\u4E03\u6559\u5B66\u697C",205.7,271.78,3.1541,3.9],[68,"\u5B66\u751F\u5DE5\u4F5C\u697C",305.77,306.97,.0071,3.9],[68,"\u201C\u4E00\u7AD9\u5F0F\u201D\u5B66\u751F\u793E\u533A",272.96,278.55,1.5779,3.9],[65,"\u7B2C\u516D\u6559\u5B66\u697C",220.94,136.37,3.1339,3.9],[65,"\u7B2C\u516D\u6559\u5B66\u697C",221.11,158.99,-.0077,3.9],[61,"\u7B2C\u4E00\u529E\u516C\u697C",299.86,68.71,3.1466,3.9],[54,"\u7B2C\u4E94\u5B9E\u9A8C\u697C",366.02,39.17,3.1209,3.9],[54,"\u5B9E\u8BAD\u697C",364.72,79.55,-.0207,3.9],[11,"\u7ECF\u6D4E\u5B66\u9662",527.34,-291.39,5.2013,3.9],[11,"\u516C\u5171\u7BA1\u7406\u5B66\u9662",516.83,-317.06,2.0597,3.9],[20,"\u7B2C\u56DB\u6559\u5B66\u697C",264.57,-187.08,.0098,3.9],[18,"\u7B2C\u4E00\u6559\u5B66\u697C",334.73,-220.03,3.152,3.9],[24,"\u7ECF\u6D4E\u7814\u7A76\u6240",481,-113.55,3.1416,3.9],[15,"\u9A6C\u514B\u601D\u4E3B\u4E49\u5B66\u9662",405,-255.55,3.1416,3.9],[15,"\u6CD5\u5B66\u9662",405,-234.45,0,3.9],[90,"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",-105.81,-18.47,0,3.5],[90,"\u7B2C\u4E8C\u5B66\u751F\u98DF\u5802",-102.81,-10.6,0,3.5],[4,"\u6559\u5DE5\u9910\u5385",264.18,-306.5,.0103,3.5],[46,"\u534E\u6DA6\u8D85\u5E02",115.6,-.94,0,3.5],[127,"\u8BFB\u4E66\u697C",332.5,6.06,0,3.5],[63,"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802",302.84,209.04,3.1379,3.5],[62,"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",299.56,168.86,3.1532,3.5],[23,"\u534E\u6DA6\u8D85\u5E02",518.46,-103.02,.0169,3.5],[89,"\u5B66\u751F\u516C\u5BD38\u53F7\u697C",-103.94,-57.07,.0072,2.5],[69,"\u5B66\u751F\u516C\u5BD333\u53F7\u697C",357.65,378.59,-.0094,2.5],[88,"\u5B66\u751F\u516C\u5BD39\u53F7\u697C",-110.12,-95.2,.0238,2.5],[87,"\u5B66\u751F\u516C\u5BD310\u53F7\u697C",-114.76,-132.35,-.0088,2.5],[86,"\u5B66\u751F\u516C\u5BD311\u53F7\u697C",-114.94,-170.59,.013,2.5],[85,"\u5B66\u751F\u516C\u5BD312\u53F7\u697C",-125.94,-233.5,1.5708,2.5],[9,"5\u53F7\u6559\u5E08\u516C\u5BD3",96,-316.06,0,2.5],[7,"4\u53F7\u6559\u5E08\u516C\u5BD3",128.62,-342.41,-.0038,2.5],[5,"2\u53F7\u6559\u5E08\u516C\u5BD3",203.07,-344.46,-.0064,2.5],[6,"1\u53F7\u6559\u5E08\u516C\u5BD3",203.13,-313.19,-.0078,2.5],[3,"3\u53F7\u6559\u5E08\u516C\u5BD3",329.11,-344.84,-.0098,2.5],[25,"\u5B66\u751F\u516C\u5BD340\u53F7\u697C",495,-77.56,0,2.5],[27,"\u5B66\u751F\u516C\u5BD339\u53F7\u697C",488.56,-20.3,-.0101,2.5],[41,"\u5B66\u751F\u516C\u5BD35\u53F7\u697C",80.19,-58.13,.0097,2.5],[38,"\u5B66\u751F\u516C\u5BD33\u53F7\u697C",136.98,-57.9,.0161,2.5],[36,"\u5B66\u751F\u516C\u5BD31\u53F7\u697C",196.2,-57.27,0,2.5],[40,"\u5B66\u751F\u516C\u5BD36\u53F7\u697C",78.79,-96.47,.0037,2.5],[37,"\u5B66\u751F\u516C\u5BD34\u53F7\u697C",137.21,-94.89,.0157,2.5],[35,"\u5B66\u751F\u516C\u5BD32\u53F7\u697C",195.5,-95.55,.0154,2.5],[39,"\u5B66\u751F\u516C\u5BD37\u53F7\u697C",79.03,-133.38,.0096,2.5],[64,"\u5B66\u751F\u516C\u5BD341\u53F7\u697C",212.5,54.94,0,2.5],[48,"\u5B66\u751F\u516C\u5BD343\u53F7\u697C",422.27,100.76,9e-4,2.5],[55,"\u5B66\u751F\u516C\u5BD314\u53F7\u697C",379.27,100.85,.0083,2.5],[56,"\u5B66\u751F\u516C\u5BD315\u53F7\u697C",379.28,132.14,.0256,2.5],[57,"\u5B66\u751F\u516C\u5BD316\u53F7\u697C",377.85,165.6,.0114,2.5],[59,"21\u53F7\u697C",343.34,193.55,1.5651,2.5],[60,"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",377.27,230.58,3.1484,2.5],[60,"\u5B66\u751F\u516C\u5BD317\u53F7\u697C",377.13,249.92,.0068,2.5],[66,"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",378.8,267.85,3.1469,2.5],[66,"\u5B66\u751F\u516C\u5BD318\u53F7\u697C",378.7,285.47,.0053,2.5],[67,"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",378.09,303.11,3.153,2.5],[67,"\u5B66\u751F\u516C\u5BD319\u53F7\u697C",377.83,325.69,.0114,2.5],[53,"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",448.9,225.22,3.1432,2.5],[53,"\u5B66\u751F\u516C\u5BD320\u53F7\u697C",448.86,247.64,.0016,2.5],[52,"\u5B66\u751F\u516C\u5BD345\u53F7\u697C",468.69,206.04,-.0023,2.5],[51,"\u5B66\u751F\u516C\u5BD344\u53F7\u697C",414.91,120.9,1.5768,2.5],[49,"\u5B66\u751F\u516C\u5BD346\u53F7\u697C",495.57,126.73,1.5602,2.5],[79,"\u5B66\u751F\u516C\u5BD323\u53F7\u697C",280.64,361.73,-.0021,2.5],[78,"\u5B66\u751F\u516C\u5BD324\u53F7\u697C",276.55,367.69,1.5512,2.5],[77,"\u5B66\u751F\u516C\u5BD325\u53F7\u697C",280.11,417.35,-.0086,2.5],[76,"\u5B66\u751F\u516C\u5BD326\u53F7\u697C",276.47,423.81,1.5796,2.5],[75,"\u5B66\u751F\u516C\u5BD327\u53F7\u697C",319.09,453.03,3.1591,2.5],[74,"\u5B66\u751F\u516C\u5BD328\u53F7\u697C",362.46,469.18,3.1347,2.5],[73,"\u5B66\u751F\u516C\u5BD329\u53F7\u697C",410.16,483.69,3.1416,2.5],[72,"\u5B66\u751F\u516C\u5BD330\u53F7\u697C",398.06,444.42,1.5708,2.5],[71,"\u5B66\u751F\u516C\u5BD331\u53F7\u697C",362.22,442.08,-.0121,2.5],[70,"\u5B66\u751F\u516C\u5BD332\u53F7\u697C",404.06,389.42,1.5708,2.5],[84,"\u5B66\u751F\u516C\u5BD313\u53F7\u697C",-82,-226.56,0,2.5],[82,"\u5B66\u751F\u516C\u5BD349\u53F7\u697C",59.42,355.44,0,2.5],[103,"\u5B66\u751F\u516C\u5BD347\u53F7\u697C",58.42,392.44,0,2.5],[104,"\u5B66\u751F\u516C\u5BD348\u53F7\u697C",139.56,373.42,1.5708,2.5],[16,"\u5706\u5385",418,-165.9,0,4.8],[18,"\u7B2C\u4E00\u6559\u5B66\u697C\u5357\u95E8",334.6,-180,0,5.4],[28,"\u79D1\u5B66\u4F1A\u5802\u5357\u4FA7",440,-61.3,0,5.9],[34,"\u8001\u56FE\u4E66\u9986",294,-141,-1.57,4],[91,"\u56FE\u4E66\u9986\u5317\u95E8",-30,64,3.14,6],[91,"\u56FE\u4E66\u9986\u5357\u95E8",-29,140,0,4.6]],Ma={1:[448.23,-327.87,443.16,-335.31,4.73],2:[394.15,-318.8,388.13,-338.51,6.16],3:[318,-331,329,-346,6],4:[264.51,-293.16,264.18,-306.5,4.74],5:[203,-331.5,203.07,-344.46,4.6],6:[202,-302,203.13,-313.19,4.2],7:[135,-336.5,128.62,-342.41,3.65],8:[129,-300,139,-316,7],9:[98.18,-307.33,96,-316.06,4.73],10:[73,-352.5,65.26,-355.55,2.1],11:[510.22,-331.91,516.83,-317.06,7.18],12:[529,-246,532.34,-253.99,4.6],13:[496,-212,509.79,-206.9,5.5],14:[377.46,-242.01,390.28,-261.7,7.57],15:[420.63,-263.86,405,-255.55,7.57],16:[428,-149,419,-177,5],17:[391.68,-155.05,386.46,-176.48,7.9],18:[332.2,-152,334,-180,11],19:[343.37,-158.02,305,-182,13],20:[263.2,-172,264.57,-187.08,6.4],21:[158.2,-296.52,156.5,-287.68,4.73],22:[202.93,-184.43,199,-200.2,3.36],23:[523.5,-93,518.46,-103.02,4.6],24:[481,-126.5,481,-113.55,4.6],25:[496.85,-59.96,495,-77.56,7.57],27:[488.5,-7.5,488.56,-20.3,4.6],28:[452,-45,440,-64,6],29:[387.06,-46.77,389.88,-55.31,4.05],30:[320.06,-46.6,321.2,-56.99,5.22],31:[341.47,-92.25,335,-86,4.73],32:[392.54,6.98,390.03,-3.16,4.05],33:[324.5,-6,328.92,-7.93,3.3],34:[303,-146,270,-141,8],35:[195.5,-82.5,195.5,-95.55,4.6],36:[188.8,-44.45,196.2,-57.27,6.69],37:[137,-83.5,137.21,-94.89,4.6],38:[138,-45.5,136.98,-57.9,4.6],39:[78.5,-120.5,79.03,-133.38,4.6],40:[78.5,-83.5,78.79,-96.47,4.6],41:[80.5,-45,80.19,-58.13,4.6],42:[249.72,1.92,255.42,-17.88,8.64],43:[229.15,-49.76,224.39,-40.46,5.22],44:[235.71,23.46,232.41,9.03,6.69],46:[111.03,13.14,115.6,-.94,3.36],48:[445.96,118.01,422.27,100.76,8.99],49:[467.61,117.97,495.57,126.73,8.99],51:[405,112.5,414.91,120.9,4.6],52:[468.5,219,468.69,206.04,4.6],53:[467.75,271.9,448.86,247.64,8.99],54:[375.61,24.3,366.02,39.17,7.66],55:[379,111,379.27,100.85,4.6],56:[379,144,379.28,132.14,4.6],57:[366.57,192.64,377.85,165.6,8.99],58:[425.44,213.86,436.66,202.1,2.1],59:[324.31,195.66,343.34,193.55,7.57],60:[384.68,208.28,377.27,230.58,8.99],61:[303.5,57,299.86,68.71,4.6],62:[305.22,152.09,299.56,168.86,3.36],63:[303,196,302.84,209.04,4.6],64:[224.98,76.54,212.5,54.94,7.57],65:[230.22,107.05,220.94,136.37,9.23],66:[400.24,252.44,378.8,267.85,8.99],67:[359.53,348.57,377.83,325.69,8.99],68:[296.06,336.14,305.77,306.97,7.49],69:[350.83,407.08,357.65,378.59,8.99],70:[379.25,392.03,404.06,389.42,7.57],71:[370.69,467.09,362.22,442.08,8.99],72:[385,444.5,398.06,444.42,4.6],73:[417,474,410.16,483.69,4.6],74:[355.54,442.21,362.46,469.18,8.99],75:[310.95,426.4,319.09,453.03,8.99],76:[247.36,420.5,276.47,423.81,8.99],77:[273,423.5,280.11,417.35,4.6],78:[250.81,361.81,276.55,367.69,8.99],79:[271.5,367.5,280.64,361.73,4.6],80:[186.37,249.77,205.7,271.78,9.32],81:[96.89,332.18,110.76,323.71,3.36],82:[46.58,381.77,59.42,355.44,8.99],83:[-2.38,-62.26,-16.77,-54.72,2.1],84:[-82,-213.5,-82,-226.56,4.6],85:[-146,-207,-120,-228,8],86:[-115,-157.5,-114.94,-170.59,4.6],87:[-92.15,-113.71,-114.76,-132.35,8.99],88:[-89.13,-79.18,-110.12,-95.2,8.99],89:[-104,-44.5,-103.94,-57.07,4.6],90:[-112.81,2.21,-102.81,-10.6,4.74],91:[-33,30,-30,72,14],92:[37,261,-21,255,13],93:[-427.5,-195.5,-365,-232,4],96:[-541.53,46.03,-562,88,13],97:[283.23,4.21,274,-.7,2.1],98:[339.5,-7.5,332.5,-3.8,2.1],99:[-434.01,222.03,-449.89,225.49,3.36],100:[-389.78,231.45,-396.57,247.79,2.1],101:[-23.72,368.09,-31,362.8,2.1],102:[-143.5,-252,-136.49,-246.36,2.1],103:[58.5,398.5,58.42,392.44,3.65],104:[115.84,365.71,139.56,373.42,8.99],105:[596,24,551,22,10],106:[591,-139,568,-139,3.2],107:[-679,18,-655,19,3],108:[-110,366,-110,349,2.4],109:[-285,137,-269,160,6],110:[-301,-9,-265,-96,2],111:[-285,31,-261,110,3.3],112:[134,-171,116,-221,1.3],113:[490.5,-234,487,-251,2.4],114:[222,244,230,220,1.2],115:[23,-219,-26,-276,1.7],116:[-39.5,-32.5,-18,-16,2.1],117:[-4,-99,13,-124,1.8],118:[-32.5,-120,-51,-140,1.8],119:[241,-65,265,-74,1.9],120:[294,-251,279,-271,1.3],121:[353,-139,333,-139,2.1],122:[-128,10,-154,12.5,1.4],123:[48,118,65,135,3.6],124:[-490,16,-461,74,4.5],125:[270,-367,254,-428,13],126:[-174,-235,-141,-310,4],127:[330.8,22.22,332.5,6.06,2.43],128:[230,359,214,337,2.2],129:[-6,44.8,-7,49.9,1.51],130:[138.5,-267.2,134.5,-263.1,1.43],131:[321,449.1,338.35,412.68,14.5],132:[-57.62,45.2,-55.4,49.62,1.51]};for(let e of Ka){let[t,i]=id(e);_a.push([e.id,e.name+e.side,t,i,e.angle,e.width/2]),Ma[e.id]=[...e.stand,t,i,e.height+(e.id===26?1.55:.8)]}var tt=e=>ya[+e-1],hr=ya.slice().sort((e,t)=>t.rank-e.rank);function Il(e){return _a.filter(t=>t[0]===e)}var Ll=e=>e<10?"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[e]:e<100?(e<20?"":Ll(Math.floor(e/10)))+"\u5341"+(e%10?Ll(e%10):""):String(e),Hv=hr.map(e=>{let t=[e.name,...(e.alias||"").trim().split(/\s+/),...Il(e.id).map(o=>o[1])],i=e.name.match(/^第([一二三四五六七])学生食堂/),r=e.name.match(/^学生公寓(\d+)号楼/),a=e.name.match(/^(\d+)号教学楼/);if(i)for(let o of[i[1],"\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03".indexOf(i[1])])t.push(...["\u98DF","\u98DF\u5802","\u9910","\u9910\u5385","\u53F7\u98DF\u5802"].map(l=>o+l),"\u7B2C"+o+"\u98DF\u5802");if(r){let o=r[1];for(let l of["\u5BBF\u820D","\u516C\u5BD3","\u5BDD\u5BA4","\u5B66\u751F\u516C\u5BD3"])t.push(l+o,o+l,o+"\u53F7"+l);t.push(o+"\u53F7\u697C")}a&&t.push(a[1]+"\u6559",a[1]+"\u6559\u5B66\u697C","\u7B2C"+a[1]+"\u6559\u5B66\u697C");let n=t.concat(e.full||"").join(" ").toLowerCase().normalize("NFKC"),s=n+" "+n.replace(/\d+/g,o=>Ll(+o));return{p:e,full:s,keys:new Set(s.split(/\s+/))}});function Ja(e){let t=e.trim().toLowerCase().normalize("NFKC");if(!t)return[];if(/^#\d+$/.test(t))return[tt(t.slice(1))].filter(Boolean);let i=[...new Set([t,t.replace(/\s+/g,""),t.replace(/第?([一二三四五六七八九1-9])教(?:学楼)?/,"$1\u6559")].filter(Boolean))],r=[];for(let{p:n,full:s,keys:o}of Hv){let l=0;for(let h of i){let c=h.match(/\d+/g);if(c&&!c.every(g=>s.match(/\d+/g)?.includes(g)))continue;let u=h.split(/\s+/).every(g=>s.includes(g)),d=0;if(h.length>1){for(let g of s)if(g===h[d]&&d++,d===h.length)break}let m=n.name===h?180:o.has(h)?136:n.name.startsWith(h)?110:s.includes(h)?90:u?60:d===h.length?25:0;l=Math.max(l,m*(h===t?1:.85))}l&&r.push({p:n,score:l+n.rank*.11})}let a=r.some(n=>n.score>=60);return r.filter(n=>!a||n.score>=40).sort((n,s)=>s.score-n.score).map(n=>n.p)}var Za="./models/campus.bin",sd="./models/campus.rgb",ad=e=>new URL(e.path,document.baseURI).href,nd=()=>new Promise(e=>requestAnimationFrame(e)),Dl=([e,t,i,r],a)=>Math.hypot(Math.max(e-a.x,0,a.x-i),Math.max(t-a.z,0,a.z-r));async function od(e){if(typeof Be>"u"||!globalThis.crypto?.subtle||!globalThis.DecompressionStream)return;let t=new AbortController;try{let i=ze,[r,a]=await Promise.all([Fs(Be,t,"high",()=>{},!1,!0),Or("tjcu-campus-v1",new URL(Za,document.baseURI).href,i[Za])]);if(a.bytes)return;let n=JSON.parse(new TextDecoder().decode(r));if(n.version!==2||n.source.mesh.sha256!==i[Za].sha256||n.source.rgb.sha256!==i[sd].sha256||n.source.ao.sha256!==i["./models/campus.ao"].sha256||n.source.paths.sha256!==Ge["./models/paths.bin"].sha256)throw Error("Stale area index");let s=new us(n,t);s.lightPreview=!e.has("originalLight")&&typeof Oe<"u",await s.initial(e),Bs(s),Qe("area-base")}catch{t.abort(),Qe("area-fallback")}}async function ld(e,t){if(!e.entered||e.saved||e.spatial)return;let i=new us(e.index,new AbortController);i.staged=e,i.compressed=new Map,await i.initial(t),Bs(i),Qe("area-base")}var us=class{constructor(t,i){this.index=t,this.controller=i,this.spatial=!0,this.core=t.parts.filter(r=>r.core),this.detail=t.parts.filter(r=>!r.core),this.slots=navigator.deviceMemory<=4||matchMedia("(pointer:coarse)").matches?4:6,this.slotBytes=Math.ceil(Math.max(...this.detail.map(r=>r.raw))/16)*16,this.resident=new Map,this.active=new Map,this.failed=new Set,this.refinements=new Map,this.lightFailed=new Set,this.queue=[],this.matrix=new lt,this.frustum=new ga,this.box=new Li,this.first=[],this.paused=!1}has(t){return this.staged?.has(t)||!1}take(t){return this.staged?.take(t)||null}mesh(t){if(!(t!==Za&&t!==sd))return Qe("model-headers"),Qe("model-decoded"),Promise.resolve(t===Za?this.header:new ArrayBuffer(0))}async light(t){let i="./models/"+t+"-preview.ao",r="./models/"+t+".ao";if(!this.lightPreview||!Oe[i])return;let a=Oe[i],n=ze[r];try{let s=await Or("tjcu-outdoor-v1",ad({path:r}),n);if(s.bytes)return{buffer:await Br(new Response(s.bytes),n.decoded.bytes)};let o=await this.load({path:i,...a,raw:a.decoded.bytes},this.controller);return Qe("light-preview"),{buffer:o.buffer,capacity:n.decoded.bytes-8,upgrade:l=>this.refinements.set(t,{path:r,...n,raw:n.decoded.bytes,fn:l})}}catch{Qe("light-preview-fallback")}}async refineLight(t,i){let r=this.lightActive=new AbortController;try{let a=await this.load(i,r);if(await nd(),r.signal.aborted)return;let[n,s]=new Uint32Array(a.buffer,a.byteOffset,2);if(n*s+8!==a.byteLength)throw Error("Invalid illumination size");i.fn({w:n,h:s,pixels:a.subarray(8)}),this.refinements.delete(t),Qe("light-detailed-"+t),this.invalidate()}catch{r.signal.aborted||(this.lightFailed.add(t),this.onError())}finally{this.lightActive=null,this.pump()}}async load(t,i){if(this.staged){let l=this.compressed.get(t)||await this.take(t.path);if(l){if(!t.core&&l.length<t.raw&&this.compressed.set(t,l),i.signal.aborted)throw new DOMException("Stopped","AbortError");return l.length===t.raw?l:new Uint8Array(await Br(new Response(l),t.raw))}}let r=ad(t),a=this.noCache?{}:await Or("tjcu-outdoor-v1",r,t);(a.state==="timeout"||a.state==="unavailable")&&(this.noCache=!0);let n=()=>{if(i.signal.aborted)throw new DOMException("Stopped","AbortError")};n();let s=a.bytes;if(!s){let l=!1;for(let h=0;h<2;h++){n();let c=new AbortController,u=()=>c.abort();i.signal.addEventListener("abort",u,{once:!0});try{s=await Fs(t,c,t.core?"high":"auto",()=>{},h>0||a.state==="corrupt",d=>{l=d});break}catch(d){if(h||i.signal.aborted)throw d}finally{i.signal.removeEventListener("abort",u)}}n(),l&&a.cache&&s.length===t.bytes&&xn(a.cache,r,s,t).catch(()=>Qe("area-cache-skip"))}let o=s.length===t.raw?s:new Uint8Array(await Br(new Response(s),t.raw));return n(),o}unpack(t,i){let r=0;if(t===this.core[0]){if(r=new DataView(i.buffer,i.byteOffset).getUint32(0,!0),r!==this.index.header)throw Error("Invalid model header");this.header=i.slice(0,r).buffer;let h=JSON.parse(new TextDecoder().decode(new Uint8Array(this.header,4)));if(h.signs.length!==this.index.signs)throw Error("Invalid signs");this.info=h.info}let a=0,n=0,s=t.ids.map(h=>{let[c,u]=this.info[h],d={id:h,v:c,i:u,shape:a,paint:n};return a+=24*c+4*u,n+=3*c,d});if(a+n+r!==i.byteLength)throw Error("Mixed spatial versions");let o=new Uint8Array(a),l=new Uint8Array(n);if(ih(i,r,s,o,l)!==i.byteLength)throw Error("Spatial records");return{part:t,rows:s,mesh:o,colors:l}}async initial(t){Qe("model-request");let i=t.get("route")?.split(",")||[],r=tt(t.get("walk")||t.get("place")||t.get("spot")||i[0]||t.get("third")),a=[];if(r&&!t.has("room")){let n=s=>Math.min(...s.ranges.map(o=>Dl(o,r)));a=[...this.detail].sort((s,o)=>n(s)-n(o)).filter(s=>n(s)<100).slice(0,2)}for(let n=0;n<this.core.length;n+=2){let s=this.core.slice(n,n+2),o=await Promise.all(s.map(l=>this.load(l,this.controller)));s.forEach((l,h)=>this.first.push(this.unpack(l,o[h])))}this.queue=a,this.near=a,Qe("area-core-ready")}attach(t,i){this.install=t,this.drop=i;for(let r of this.first)t(r,-1);this.first=[]}follow(t,i){this.invalidate=t,this.onError=i,this.staged&&(this.staged.onError=i,this.staged.onPart=()=>this.pump(),this.staged.failure&&i());let r=()=>{document.hidden?this.pause():this.resume()};document.addEventListener("visibilitychange",r),addEventListener("pagehide",()=>this.pause()),addEventListener("pageshow",r),addEventListener("online",()=>{(this.failed.size||this.lightFailed.size)&&this.retryDetails()}),r()}pause(){this.paused=!0,this.lightActive?.abort();for(let t of this.active.values())t.abort()}resume(){this.paused=document.hidden,this.pump()}retryDetails(){return this.staged?.failure&&this.staged.retryDetails()?!0:!this.failed.size&&!this.lightFailed.size?!1:(this.failed.clear(),this.lightFailed.clear(),this.pump(),!0)}score(t,i,r,a,n){let s=1/0;for(let[o,l,h,c,u,d,m]of t.ranges){this.box.min.set(o,u,l),this.box.max.set(h,d,c);let g=this.box.distanceToPoint(i),x=.045*Math.hypot((o+h)*.5-a.x,(l+c)*.5-a.z),f=n&&Dl([o,l,h,c],n)<27,p=f||r&&Dl([o,l,h,c],r)<32;if(g>m+55&&!p)continue;let y=this.frustum.intersectsBox(this.box);!y&&!p&&g>85||(s=Math.min(s,(p?Math.min(g,120):g)+(y?0:42)+x-(f?42:p?30:0)))}return s-(this.resident.has(t)?24:0)-(this.active.has(t)?12:0)}track(t,i){let r=t.position,a=t.matrixWorld.elements,n={x:r.x-a[8]*95,z:r.z-a[10]*95},s=i.guide.active?i.guide.place:i.selected;this.wantLight=!i.room&&!i.nav.top&&r.y<210&&!navigator.connection?.saveData;let o=performance.now(),l=this.eye;if(l&&l.wantLight===this.wantLight&&l.goal===s?.id&&l.width===innerWidth&&l.height===innerHeight&&Math.abs(l.zoom-t.projectionMatrix.elements[5])<.02&&Math.hypot(l.x-r.x,l.y-r.y,l.z-r.z)<12&&Math.hypot(l.ax-n.x,l.az-n.z)<21)return;let h=null,c=i.guide;if(c.walking&&c.active&&!c.hand){let[d,m]=c.path.at(c.s+42);h={x:d,z:m}}else if(l&&i.nav.mode==="walk"){let d=r.x-l.x,m=r.z-l.z,g=Math.hypot(d,m);g>=9&&g<30&&(h={x:r.x+d*42/g,z:r.z+m*42/g})}this.eye={wantLight:this.wantLight,x:r.x,y:r.y,z:r.z,goal:s?.id,width:innerWidth,height:innerHeight,zoom:t.projectionMatrix.elements[5],ax:n.x,az:n.z},this.frustum.setFromProjectionMatrix(this.matrix.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let u=this.detail.map(d=>[d,this.score(d,r,s,n,h)]).filter(([,d])=>Number.isFinite(d));u.sort((d,m)=>d[1]-m[1]),this.queue=u.slice(0,this.slots).map(([d])=>d),this.staged&&(this.staged.order=[...this.queue,...this.staged.order.filter(d=>!this.queue.includes(d))]);for(let[d,m]of this.active)this.queue.includes(d)||m.abort();for(let d of this.failed)this.queue.includes(d)||this.failed.delete(d);!this.failed.size&&!this.lightFailed.size&&!this.staged?.failure&&(document.getElementById("zoneRetry").hidden=!0);for(let[d,m]of this.resident)this.queue.includes(d)&&(m.used=o);clearTimeout(this.trim),this.trim=setTimeout(()=>{for(let[d]of this.resident)this.queue.includes(d)||this.evict(d);this.invalidate()},3200),this.pump()}evict(t){this.drop(t),this.resident.delete(t),Qe("area-evicted")}pump(){if(!(this.paused||!this.install||!this.invalidate)){this.staged&&this.eye&&!this.staged.failure&&this.queue.every(t=>this.resident.has(t))&&this.staged.parts.every(t=>this.staged.jobs.get(t.path).done)&&Qe("zones-complete");for(let t of this.queue){if(this.active.size+ +!!this.lightActive>=2)break;if(this.active.has(t)||this.resident.has(t)||this.failed.has(t)||this.staged&&!this.staged.jobs.get(t.path).done)continue;let i=new AbortController;this.active.set(t,i),this.add(t,i)}if(this.wantLight&&!this.active.size&&!this.lightActive){for(let[t,i]of this.refinements)if(!this.lightFailed.has(t)){this.refineLight(t,i);break}}}}async add(t,i){try{let r=await this.load(t,i);if(await nd(),i.signal.aborted||!this.queue.includes(t))return;if(this.resident.size>=this.slots){let s=[...this.resident].filter(([o])=>!this.queue.includes(o)).sort((o,l)=>o[1].used-l[1].used)[0];if(!s)throw Error("Full spatial cache");this.evict(s[0])}let a=0,n=new Set([...this.resident.values()].map(s=>s.index));for(;n.has(a);)a++;this.install(this.unpack(t,r),a),this.resident.set(t,{index:a,used:performance.now()}),Qe("area-detail-ready"),this.invalidate()}catch{!i.signal.aborted&&this.queue.includes(t)?(this.failed.add(t),this.onError()):Qe("area-cancelled")}finally{this.active.delete(t),this.pump()}}};var Vv=[[0,0,1,4,5,7,6],[0,0,-1,1,0,2,3],[1,0,0,5,1,3,7],[-1,0,0,0,4,6,2],[0,1,0,6,7,3,2],[0,-1,0,0,1,5,4]],$a=class{constructor(t){let i=t*24;this.capacity=t,this.pos=new Float32Array(3*i),this.normal=new Int8Array(4*i),this.tint=new Uint8Array(4*i),this.uv=new Uint16Array(2*i),this.light=new Uint8Array(3*i),this.index=new Uint32Array(t*36);for(let r=0,a=0;r<this.index.length;r+=6,a+=4)this.index.set([a,a+1,a+2,a+2,a+3,a],r);this.count=0,this.frame(0,0,0)}frame(t,i,r,a=0){return this.x=t,this.z=i,this.y=a,this.c=Math.cos(r),this.s=Math.sin(r),this}box(t,i,r,a,n,s,o,l=12,h=0,c=0,u=205){if(this.count>=this.capacity)throw Error("Block mesh budget exceeded");let{c:d,s:m,pos:g,normal:x,tint:f,light:p}=this,y=Math.cos(h),v=Math.sin(h),_=24*this.count++,T=o>>16,A=o>>8&255,S=o&255;for(let L of Vv){let b=L[1]*v+L[2]*y,w=Math.round((d*L[0]-m*b)*127),C=Math.round((y*L[1]-v*L[2])*127),O=Math.round((m*L[0]+d*b)*127),F=Math.min(255,u+Math.round(C*.14));for(let B=0;B<4;B++,_++){let q=L[B+3],D=t+(q&1?.5:-.5)*a,X=(q&2?.5:-.5)*n-c,V=(q&4?.5:-.5)*s,Q=r+X*v+V*y,ne=3*_,ue=4*_;g[ne]=this.x+D*d-Q*m,g[ne+1]=this.y+i+c+X*y-V*v,g[ne+2]=this.z+D*m+Q*d,x[ue]=w,x[ue+1]=C,x[ue+2]=O,x[ue+3]=l===19||l===5?B<2?B:5-B:127,f[ue]=T,f[ue+1]=A,f[ue+2]=S,f[ue+3]=l,p[ne]=p[ne+1]=p[ne+2]=F}}}get vertices(){return this.count*24}get indices(){return this.count*36}};var Cr=2800,Ul=2200,Pr=Cr*Ul,zt;async function hd(){let e=await wt("./models/field.bin");if(e.byteLength!==2*Pr)throw Error("Invalid field");zt=new Uint8Array(e)}function cd(e,t=0){if(!zt)return;let i=e.getImageData(t,0,Cr,Ul),r=i.data;for(let a=Cr;a<Pr-Cr;a++){let n=zt[a]&127;if(n<10)continue;let s=(zt[a-1]&127)<n-3||(zt[a-Cr]&127)<n-3?-24:Math.min(19,n>>2),o=a*4;r[o]=151+s,r[o+1]=169+s,r[o+2]=190+s}e.putImageData(i,t,0)}function Qa(e,t){let i=Math.round((e+720)*2),r=Math.round((t+560)*2);return i<0||i>=Cr||r<0||r>=Ul?-1:i+r*Cr}var ni=(e,t)=>!!zt&&zt[Qa(e,t)]<128;function ps(e,t,i){let r=Qa(e,t);if(!zt||r<0)return!1;let a=zt[r],n=zt[r+Pr];return a===128&&(n===110||n===111||n===112||n===114)?i>.32:a<128||(!n||n===105)&&i>(a&127)*.5+.32}function Gv(e,t){let i=Qa(e,t);return i<0?0:zt?.[i+Pr]||0}function wa(e,t,i=0){if(!zt)return!0;let r=e.x-t.x,a=e.z-t.z,n=e.y-t.y,s=Math.hypot(r,a);if(s<3)return!0;let o=Math.ceil(s*1.34),l=o-1;for(let h=2;h<l;h++){let c=h/o,u=t.y+n*c;if(u>65&&n>0)return!0;let d=Qa(t.x+r*c,t.z+a*c);if(d>=0&&(zt[d]&127)>(u+1)*2&&(!i||zt[d+Pr]!==i))return!1}return!0}function dd(e){if(!zt)return 0;let{origin:t,direction:i}=e;if(i.y>-.002&&t.y>65)return 0;let r=t.y>65?(65-t.y)/i.y:0,a=i.y<0?Math.min(-t.y/i.y,4900):3100,n=.37/Math.max(.125,Math.abs(i.x),Math.abs(i.z));for(let s=r;s<=a;s+=n){let o=t.x+i.x*s,l=t.z+i.z*s,h=Qa(o,l);if(h<0)continue;let c=t.y+i.y*s;if(c>65&&i.y>0)break;if(c<=(zt[h]&127)*.5+.15&&zt[h+Pr])return zt[h+Pr]}return i.y<-.002?Gv(t.x+i.x*a,t.z+i.z*a):0}var ud=Math.PI/180,Wv=Array.from({length:8},(e,t)=>[.3*Math.sin(t*Math.PI/4),.3*Math.cos(t*Math.PI/4)]);function pd(e,t){let i=0;for(let[r,a]of Wv)ni(e+r,t+a)||i++;return i}function fd(e,t,i,r){if(!ni(e,t))return!1;let a=pd(e,t);return a===0||a<=pd(i,r)}function md(e,t,i){let r=e.s,a=r.az*ud,n=Math.max(-9,Math.min(63,(e.onRoute?21:e.portrait?3.5:12)+r.tilt*.78))*ud,s=Math.sin(a)*Math.cos(n),o=Math.cos(a)*Math.cos(n),l=.19*Math.cos(a),h=-.19*Math.sin(a),c=(e.controls?.options?.follow||40)/10;for(let g=.14;g<=c+.14;g+=.14){let x=r.x+s*g,f=r.z+o*g,p=1.44+Math.sin(n)*g;if(!ps(x,f,p)||!ps(x+l,f+h,p)||!ps(x-l,f-h,p)){c=Math.max(0,g-.31);break}}let u=e.arm??c;e.arm=c<u?c:c-(c-u)*Math.exp(-i*7),e.recovering=c-e.arm>.015,e.recovering||(e.arm=c);let d=Math.min(1,Math.max(0,(e.arm-.85)/1.55)),m=r.y+((e.portrait?1.6:1.44)-r.y)*d*d*(3-2*d);e.target.set(r.x-s,m-Math.sin(n),r.z-o),t.position.set(r.x+e.arm*s,m+e.arm*Math.sin(n),r.z+e.arm*o)}function fs(e,t,i,r){let a=Math.hypot(i,r),n=t>0&&a>1e-4,s=n&&a/t>6.05;e.gait=n?s?"run":"walk":"idle",n&&(e.stride=((e.stride||0)+a*(s?1.78:2.45))%(Math.PI*2))}var qv=[[2513590,16117979,1518928,15377466,3155242],[11947334,16768190,3687516,2372691,2630957],[4093037,15133666,2900051,12615756,4534570],[14129214,16773070,3232631,7099216,2631216],[6312321,15000301,4407385,9017765,3154469]];function ms(e,t,i,r,a,n,s,o=0,l=!1,h=.105){let c=o===0,[u,d,m,g,x]=qv[o],f=o===2?13142113:15907986,p=n==="run"?.87:n==="walk"?.56:0,y=Math.sin(a)*p,v=n==="idle"?.009*Math.sin(s*2.1):.024*Math.abs(y);e.frame(t,i,r,h);let _=e.box.bind(e);for(let T of[-1,1]){let A=T*y;_(T*.119,.012,.021-Math.sin(A)*.48,.235,.015,.318,6448481,12,0,0,155),_(T*.119,.397,0,.205,.567,.221,m,12,A,.284),_(T*.119,.103,.032,.218,.145,.312,16052456,12,A,.578),_(T*.119,.14,.02,.216,.081,.298,m,12,A,.541);let S=l&&T===1?-1.01:-A*.91-.032;_(T*.311,.976+v,0,.162,.415,.23,l?1979478:d,12,S,.23),_(T*.311,.748+v,0,.158,.075,.214,l?13141560:u,12,S,.458),_(T*.311,.657+v,.012,.135,.138,.17,f,12,S,.549)}_(0,.937+v,0,.471,.584,.297,l?2175564:u),_(0,.69+v,0,.49,.069,.305,m),_(0,1.207+v,.013,.346,.077,.346,d),_(0,1.28+v,0,.19,.136,.179,f),_(0,1.49+v,.016,.439,.404,.406,f),_(0,1.683+v,0,.485,.129,.455,x),_(0,1.536+v,-.168,.474,.303,.147,x);for(let T of[-1,1])_(T*.211,1.577+v,.042,.055,.167,.246,x),_(T*.107,1.498+v,.225,.035,.047,.016,3090224),_(T*.158,1.042+v,.158,.052,.318,.026,l?16042345:g);_(0,1.401+v,.225,.087,.014,.014,9192761);for(let T of[-1,1])_(T*.054,1.413+v,.225,.023,.021,.014,9192761),_(T*.101,1.512+v,.236,.012,.014,.009,16775391),_(T*.179,1.45+v,.222,.05,.024,.011,14720128);if(_(.068,1.611+v,.206,.213,.081,.045,x),l){_(0,.703+v,0,.55,.38,.352,2043979),_(0,1.075+v,.165,.167,.25,.021,8727869),_(0,1.149+v,.18,.074,.113,.02,16774371),_(.309,.906+v,.492,.077,.415,.093,16772549),_(.309,1.039+v,.492,.088,.044,.104,15681596),_(.308,1.04+v,.555,.037,.039,.03,16762715);for(let T of[-1,1])_(.309+T*.047,1.04+v,.547,.048,.053,.027,12921906),_(.309+T*.032,1.001+v,.56,.019,.064,.009,13906230);_(.31,1.111+v,.492,.08,.013,.098,13935709);for(let T of[-1,1])_(T*.146,.899+v,.185,.074,.592,.031,14194498),_(T*.146,.641+v,.203,.077,.024,.01,16767874);_(-.312,.823+v,.131,.158,.016,.014,14264136,12,y*.91-.032,.383),_(0,1.16+v,.2,.096,.023,.018,15653562),_(-.147,1.102+v,.206,.052,.064,.023,2379130),_(-.147,1.109+v,.221,.029,.025,.009,16769429),e.frame(t,i,r+Math.PI*.25,h),_(0,1.822+v,0,.627,.047,.627,1911100),_(0,1.755+v,0,.46,.105,.46,1516856),_(-.022,1.691+v,.3,.023,.24,.022,16760133),_(-.022,1.561+v,.3,.049,.124,.05,15243556),e.frame(t,i,r,h);for(let T of[-1,1])_(T*.144,1.027+v,-.16,.074,.439,.033,15383397);_(0,1.19+v,-.18,.371,.081,.047,10435129)}else _(0,.946+v,-.203,.367,.429,.176,g),_(0,1.161+v,-.207,.324,.071,.163,g),_(0,.866+v,-.302,.294,.148,.065,c?13138470:m),c&&(_(0,.932+v,-.341,.281,.02,.023,3950163),_(0,1.064+v,-.296,.141,.066,.018,16774612),_(.072,1.068+v,-.31,.026,.062,.018,16741437))}var kl=384;function gd(e,t){let i=new $a(kl),r=new Bt,a=(s,o,l,h=!0)=>r.setAttribute(s,new mt(o,l,h));a("position",i.pos,3,!1),a("nrm",i.normal,4),a("pigment",i.tint,4),a("chart",i.uv,2),a("baked",i.light,3),r.setIndex(new mt(i.index,1));let n=new St(r,t);return n.visible=!1,n.frustumCulled=!1,e.add(n),{b:i,mesh:n,commit(){if(n.visible=i.count>0,!!n.visible){r.setDrawRange(0,i.indices);for(let s of["position","nrm","pigment","baked"]){let o=r.getAttribute(s);o.clearUpdateRanges(),o.addUpdateRange(0,i.vertices*o.itemSize),o.needsUpdate=!0}}}}}function vd(e,t){let i=new $a(kl),r=t(48),a=t(kl*792);return{b:i,commit(){if(!i.count)return;let n=a;function s(h,c){let u=c*h.BYTES_PER_ELEMENT;new Uint8Array(e.memory.buffer,n,u).set(new Uint8Array(h.buffer,0,u)),n+=u}let o=i.vertices;s(i.pos,3*o),s(i.normal,4*o),s(i.tint,4*o),s(i.uv,2*o),s(i.index,i.indices);let l=n;s(i.light,3*o),e.setup(r,a,o,l,i.indices,0)},draw(){i.count&&e.draw(r,0)}}}function xd(e,t){let{world:i,nav:r,guide:a}=e,n=i.live,s=n.b;s.count=0;let o=matchMedia("(prefers-reduced-motion:reduce)").matches?0:t*.001;if(!e.room&&r.third&&(r.mode==="walk"||r.mode==="guide")&&r.arm>1.65){let{x:l,z:h,az:c}=r.s;ms(s,l,h,(e.spot?0:Math.PI)-c*Math.PI/180,r.stride||0,r.gait,o,0,!!e.spot)}a.arrows?.(s),e.life?.populate(s,o,t),n.commit()}var Xv=[92e4,175e4,365e4],jv=[1,1.32,1.9];function yd({canvas:e,renderer:t,fallback:i,softwareOnly:r,effects:a}){let n,s=!1,o=!1,l=!0,h=!1,c=0,u=0,d=0,m=0;function g(){!n||s||o||document.hidden||(s=!0,requestAnimationFrame(y))}function x(){l=!0,g()}function f(_=1){let{clientWidth:T,clientHeight:A}=e;if(!T||!A)return;let S=i?Math.max(1.32,devicePixelRatio):devicePixelRatio,L=Math.min(S,jv[a.level],Math.sqrt(Xv[a.level]/(T*A)));d=T*A*L*L;let b=L*_,w=Math.round(T*b),C=Math.round(A*b);(e.width!==w||e.height!==C)&&t.setSize(w,C,!1)}function p(_){return i?_?.47:.363:r?.4:n.navigation.comfort&&n.navigation.mode!=="map"&&a.level>0&&d<=13e5&&m<4&&matchMedia("(pointer:fine)").matches?1:a.level===2?.855:.72}function y(_){if(s=!1,document.hidden)return;let{session:T,world:A,navigation:S,renderRoom:L,overlays:b}=n;if(S.cut&&(S.cut=!1,u=0,l=!0,c&&S.comfort&&!T.summer.active&&!T.capturing&&!matchMedia("(prefers-reduced-motion: reduce)").matches)){if(document.startViewTransition){o=!0,document.startViewTransition(()=>{o=!1,S.cut=!1,y(performance.now())}).ready.catch(()=>{});return}e.animate?.([{opacity:.74},{opacity:1}],{duration:200,easing:"ease-out"})}let w=T.life?.frame(_),C=h,O=T.guide.tick(_);h=S.tick(_)||O,h&&C&&m<4&&(m=_-c>30?m+1:0),h&&(u=_+(S.comfort?180:105));let F=!h&&_>=u,B=(S.mode==="walk"||S.mode==="guide")&&S.third&&S.arm>1.65,q=!T.capturing&&!T.room&&!T.summer.active&&!T.study.active&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(B||T.life?.moving()),D=a.motion&&(!r&&T.summer.tick(_)||!T.room&&!S.top);if(l&&F||h||C||D&&_-c>=50||q&&F&&_-c>=(i?130:72)){f(F?1:p(T.room)),T.room||(dt?.track(S.camera,T),xd(T,_)),T.room?L(T,S.camera,F):A.render(S.camera,S.target,F&&a.reflect&&!S.top,a.motion?_/1e3:0,!F&&!!(i||r||a.level===0)),c||Qe("first-draw"),S.mode==="walk"&&S.enabled&&Qe("walk-frame"),T.renderHud();for(let X of b)X?.refresh();c=_,l=!1}!F&&!h&&(l=!0),h||D||!F?g():w?(clearTimeout(n.lifeTimer),n.lifeTimer=setTimeout(g,30)):q&&!document.hidden&&(clearTimeout(n.lifeTimer),n.lifeTimer=setTimeout(g,i?125:68))}function v(_){n=_,document.addEventListener("visibilitychange",x),y(performance.now())}return{start:v,resizeBuffer:f,invalidate:x}}var _d=["atrium","libservice","reading","hall","halalcafe","fifthcafe","thirdcafe","foodcourt","servicehall","studio","fiuroom","greenroom","forum","ruide","smart","arena","history","canteen","auditorium","dorm","lecture","badminton"];/**
 * @license lucide v1.96.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Yv=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Kv=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Jv=[["path",{d:"m16 3 4 4-4 4"}],["path",{d:"M20 7H4"}],["path",{d:"m8 21-4-4 4-4"}],["path",{d:"M4 17h16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Zv=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var $v=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Qv=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"}],["path",{d:"M12 4v6"}],["path",{d:"M2 18h20"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var e2=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var t2=[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"}],["path",{d:"m3.3 7 8.7 5 8.7-5"}],["path",{d:"M12 22V12"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var i2=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var r2=[["path",{d:"M12 10h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M12 6h.01"}],["path",{d:"M16 10h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M16 6h.01"}],["path",{d:"M8 10h.01"}],["path",{d:"M8 14h.01"}],["path",{d:"M8 6h.01"}],["path",{d:"M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"}],["rect",{x:"4",y:"2",width:"16",height:"20",rx:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var a2=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var n2=[["path",{d:"M20 6 9 17l-5-5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var s2=[["path",{d:"m6 9 6 6 6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var o2=[["path",{d:"m15 18-6-6 6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var l2=[["path",{d:"m9 18 6-6-6-6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var h2=[["path",{d:"m18 15-6-6-6 6"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var c2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var d2=[["circle",{cx:"12",cy:"12",r:"10"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var u2=[["path",{d:"M10 2v2"}],["path",{d:"M14 2v2"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"}],["path",{d:"M6 2v2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var p2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var f2=[["path",{d:"M10 21H2"}],["path",{d:"M10 3H7a2 2 0 0 0-2 2v16"}],["path",{d:"M14 12h.01"}],["path",{d:"M19 21V5a2 2 0 0 0-1.675-1.974l-6.163-1.013A1 1 0 0 0 10 3v18a1 1 0 0 0 1.124.992z"}],["path",{d:"M22 21h-3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var m2=[["path",{d:"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"}],["path",{d:"m2.5 21.5 1.4-1.4"}],["path",{d:"m20.1 3.9 1.4-1.4"}],["path",{d:"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"}],["path",{d:"m9.6 14.4 4.8-4.8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var g2=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var v2=[["path",{d:"M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var x2=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"}],["path",{d:"M6.453 15h11.094"}],["path",{d:"M8.5 2h7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var y2=[["path",{d:"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0"}],["path",{d:"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0"}],["path",{d:"M16 17h4"}],["path",{d:"M4 13h4"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var _2=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"}],["path",{d:"M22 10v6"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var M2=[["path",{d:"M12 7v4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M14 9h-4"}],["path",{d:"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"}],["path",{d:"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var w2=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var b2=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var S2=[["path",{d:"M10 18v-7"}],["path",{d:"M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var E2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var T2=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var A2=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var R2=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Md=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var C2=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var P2=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var L2=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var I2=[["path",{d:"M5 12h14"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var D2=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var U2=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var k2=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var N2=[["path",{d:"M12 2v20"}],["path",{d:"m15 19-3 3-3-3"}],["path",{d:"m19 9 3 3-3 3"}],["path",{d:"M2 12h20"}],["path",{d:"m5 9-3 3 3 3"}],["path",{d:"m9 5 3-3 3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var z2=[["path",{d:"M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var O2=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var F2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M3 9h18"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var B2=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var H2=[["path",{d:"M12 8v6"}],["path",{d:"m16 21-.59-1.27A32.6 32.6 0 0 0 12 14a32.6 32.6 0 0 0-3.41 5.73L8 21"}],["path",{d:"M5 6s3.5 2 7 2 7-2 7-2"}],["circle",{cx:"12",cy:"4",r:"1",fill:"currentColor"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var V2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var G2=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var W2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var q2=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var X2=[["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M18 4.933V21"}],["path",{d:"m4 6 7.106-3.79a2 2 0 0 1 1.788 0L20 6"}],["path",{d:"m6 11-3.52 2.147a1 1 0 0 0-.48.854V19a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a1 1 0 0 0-.48-.853L18 11"}],["path",{d:"M6 4.933V21"}],["circle",{cx:"12",cy:"9",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var j2=[["path",{d:"M15 12h-5"}],["path",{d:"M15 8h-5"}],["path",{d:"M19 17V5a2 2 0 0 0-2-2H4"}],["path",{d:"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Y2=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var K2=[["path",{d:"M12 13v8"}],["path",{d:"M12 3v3"}],["path",{d:"M2.354 10.354a1.207 1.207 0 0 1 0-1.708l2.06-2.06A2 2 0 0 1 5.828 6h12.344a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H5.828a2 2 0 0 1-1.414-.586z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var J2=[["path",{d:"M21 4v16"}],["path",{d:"M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Z2=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var $2=[["path",{d:"M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z"}],["path",{d:"M5 3a2 2 0 0 0-2 2"}],["path",{d:"M19 3a2 2 0 0 1 2 2"}],["path",{d:"M5 21a2 2 0 0 1-2-2"}],["path",{d:"M9 3h1"}],["path",{d:"M9 21h2"}],["path",{d:"M14 3h1"}],["path",{d:"M3 9v1"}],["path",{d:"M21 9v2"}],["path",{d:"M3 14v1"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var Q2=[["path",{d:"M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5"}],["path",{d:"M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244"}],["path",{d:"M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ex=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var tx=[["path",{d:"M12 3v6"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}],["path",{d:"m9 6 3-3 3 3"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ix=[["path",{d:"M12 9V3"}],["path",{d:"m15 6-3 3-3-3"}],["path",{d:"M16 17a4 4 0 0 0-8 0"}],["path",{d:"m19.07 9.93-1.41 1.41"}],["path",{d:"M2 17h2"}],["path",{d:"M20 17h2"}],["path",{d:"M22 21H2"}],["path",{d:"m4.93 9.93 1.41 1.41"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var rx=[["circle",{cx:"4",cy:"4",r:"2"}],["path",{d:"m14 5 3-3 3 3"}],["path",{d:"m14 10 3-3 3 3"}],["path",{d:"M17 14V2"}],["path",{d:"M17 14H7l-5 8h20Z"}],["path",{d:"M8 14v8"}],["path",{d:"m9 14 5 8"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ax=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var nx=[["path",{d:"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"}],["path",{d:"M7 2v20"}],["path",{d:"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var sx=[["path",{d:"M11 7a16 16 20 0 1 10.98 4.362"}],["path",{d:"M12 12a13 13 0 0 1-8.66 5"}],["path",{d:"M16.83 13.634a16 16 0 0 1-9.267 7.328"}],["path",{d:"M20.66 17A13 13 0 0 0 12 12a13 13 0 0 1 0-10"}],["path",{d:"M8.17 15.366a16 16 0 0 1-1.713-11.69"}],["circle",{cx:"12",cy:"12",r:"10"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var ox=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var lx=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
* @license lucide v1.96.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/var hx={Search:Y2,X:lx,ChevronDown:s2,ChevronUp:h2,ChevronRight:l2,ChevronLeft:o2,Sun:ex,Sunset:ix,Sunrise:tx,Moon:D2,Layers:E2,Maximize:P2,Minimize:L2,Info:b2,Plus:G2,Minus:I2,Orbit:O2,LocateFixed:R2,Route:q2,Box:t2,Play:V2,Pause:B2,Footprints:y2,LayoutGrid:T2,School:X2,Trees:ax,Utensils:nx,DoorOpen:f2,Volleyball:sx,BookOpen:e2,MapPin:Md,Waves:ox,Landmark:S2,Hospital:M2,Building2:i2,House:w2,Store:Q2,Dumbbell:m2,FlaskConical:x2,GraduationCap:_2,Flag:v2,ScrollText:j2,ArrowLeft:Kv,ArrowRight:Zv,ArrowRightLeft:Jv,CircleHelp:c2,Map:C2,Compass:p2,Check:n2,Navigation:z2,Eye:g2,SquareDashedMousePointer:$2,BedDouble:Qv,Circle:d2,Move3D:k2,SkipForward:J2,Aperture:Yv,RotateCcw:W2,Camera:a2,PersonStanding:H2,Move:N2,ArrowUpRight:$v,List:A2,TentTree:rx,Building:r2,PanelTop:F2,Coffee:u2,MousePointer2:U2,Sparkles:Z2,Signpost:K2};function de(e,t=20,i=1.9){let r=(hx[e]||Md).map(([a,n])=>"<"+a+" "+Object.entries(n).map(([s,o])=>s+'="'+o+'"').join(" ")+"/>").join("");return'<svg width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+i+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+r+"</svg>"}function wd(){for(let e of document.querySelectorAll("[data-i]"))e.innerHTML=de(e.dataset.i,e.dataset.i.startsWith("Chevron")?15:20)}var bd=[["all","\u5168\u90E8","LayoutGrid"],["study","\u6559\u5B66","GraduationCap"],["life","\u751F\u6D3B","Coffee"],["sport","\u8FD0\u52A8","Volleyball"],["nature","\u666F\u89C2","Trees"],["gate","\u6821\u95E8","DoorOpen"]],ba={study:["\u6559\u5B66\u79D1\u7814","School","#306bce"],food:["\u9910\u996E","Utensils","#e28736"],home:["\u5BBF\u820D","BedDouble","#805bc1"],sport:["\u8FD0\u52A8\u573A\u9986","Volleyball","#e37739"],service:["\u6821\u56ED\u670D\u52A1","Building2","#65758e"],nature:["\u6821\u56ED\u666F\u89C2","Trees","#128976"],gate:["\u6821\u95E8","DoorOpen","#304d77"]},cx={91:"BookOpen",92:"FlaskConical",95:"Dumbbell",96:"Landmark",109:"FlaskConical",110:"Waves",111:"Waves",112:"Waves",113:"Landmark",114:"Waves",21:"Hospital",23:"Store",46:"Store",120:"Waves",121:"Waves",122:"Flag",34:"Building",68:"Building"},gs=e=>cx[e.id]||ba[e.kind][1],Sa=e=>[110,111,112,114].includes(e.id)?"#1386a4":ba[e.kind][2],vs=(e,t)=>t==="all"||e.kind===t||t==="life"&&["food","home","service"].includes(e.kind),bt={atrium:[91,"\u56FE\u4E66\u9986\u4E2D\u5EAD","\u73BB\u7483\u5929\u7A97\u4E0E\u5546\u5B57\u6D6E\u96D5\u5899","https://lib.tjcu.edu.cn/gk/tsgjj.htm",1.36],libservice:[91,"\u8BFB\u8005\u670D\u52A1\u5927\u5385","\u56FE\u4E66\u9986 \xB7 \u501F\u8FD8\u673A\u4E0E\u6717\u8BFB\u4EAD","https://special2.rhky.com/mobile/mooc/tocourse/264880336",1.54],reading:[91,"\u56FE\u4E66\u9986\u9605\u89C8\u5BA4","\u6728\u8D28\u957F\u684C\u4E0E\u9605\u8BFB\u706F","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.48],hall:[91,"\u56FD\u9645\u62A5\u544A\u5385","\u56FE\u4E66\u9986 \xB7 \u84DD\u8272\u5E55\u5899\u4E0E\u6728\u821E\u53F0","https://csie.tjcu.edu.cn/info/1131/3631.htm",1.6],halalcafe:[47,"\u6C11\u65CF\u98DF\u5802","\u7EFF\u5E95\u62DB\u724C\u4E0E\u9EC4\u7EFF\u9910\u6905 \xB7 \u636E\u62DB\u724C\u63A8\u5B9A","https://www.tjcu.edu.cn/info/1093/25181.htm",1.5],fifthcafe:[50,"\u7B2C\u4E94\u5B66\u751F\u98DF\u5802","\u53C2\u8003 2026 \u5E74\u98DF\u5802\u6539\u9020\u7167\u7247 \xB7 \u573A\u9986\u63A8\u5B9A","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.51],thirdcafe:[62,"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802","\u7EA2\u8272\u6863\u53E3\u4E0E\u6D45\u6728\u8FDE\u4F53\u684C\u6905","https://www.tjcu.edu.cn/info/1093/24159.htm",1.52],foodcourt:[63,"\u7B2C\u56DB\u5B66\u751F\u98DF\u5802","\u94A2\u6881\u5C4B\u9876\u4E0E\u6D45\u7EFF\u8272\u9910\u6905","https://www.tjcu.edu.cn/info/1093/24159.htm",1.52],servicehall:[68,"\u4E00\u7AD9\u5F0F\u5B66\u751F\u793E\u533A","\u5B66\u5DE5\u697C\u4E00\u5C42 \xB7 \u5B66\u4E60\u4E0E\u6D3B\u52A8\u7A7A\u95F4","https://www.tjcu.edu.cn/info/1093/24159.htm",1.6],studio:[109,"\u65B0\u6587\u79D1\u5B9E\u9A8C\u4E2D\u5FC3","\u51B7\u94FE\u5927\u697C \xB7 \u673A\u623F\u4E0E\u7814\u8BA8\u7A7A\u95F4","https://www.tjcu.edu.cn/info/1093/25181.htm",1.55],fiuroom:[96,"\u56FD\u9645\u6559\u80B2\u4EA4\u6D41\u4E2D\u5FC3\u6559\u5BA4","F \u533A \xB7 \u53C2\u8003 2009 \u5E74\u5B9E\u62CD","https://www.tjcu.edu.cn/info/1093/13899.htm",1.52],greenroom:[109,"\u591A\u5A92\u4F53\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u7EFF\u6905\u4E0E\u53CC\u4EBA\u8BFE\u684C","https://www.tjcu.edu.cn/info/1093/25181.htm",1.6],forum:[109,"\u7B2C\u4E8C\u5B66\u672F\u62A5\u544A\u5385","\u51B7\u94FE\u5927\u697C \xB7 \u53C2\u8003 2026 \u5E74 12 \u6708\u5B9E\u62CD","https://www.tjcu.edu.cn/info/1093/34699.htm",1.46],ruide:[4,"\u745E\u5FB7\u53A6\u9910\u5385\u4E8C\u697C","\u6559\u5DE5\u9910\u5385 \xB7 \u5B66\u672F\u4EA4\u6D41\u5E03\u7F6E","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.38],smart:[109,"\u667A\u6167\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u8702\u5DE2\u706F\u4E0E\u79FB\u52A8\u8BFE\u684C","https://www.tjcu.edu.cn/info/1093/25181.htm",1.36],arena:[95,"\u4F53\u80B2\u9986\u4E3B\u9986","\u6728\u5730\u677F\u7403\u573A\u4E0E\u53CC\u5C42\u770B\u53F0","https://www.tjcu.edu.cn/info/1079/19341.htm",1.9],history:[109,"\u6821\u53F2\u9986","\u51B7\u94FE\u5927\u697C B \u533A \xB7 \u6821\u53F2\u5C55\u9648","https://www.tjcu.edu.cn/info/1080/24259.htm",1.54],canteen:[45,"\u7B2C\u4E00\u5B66\u751F\u98DF\u5802","\u81EA\u9009\u7A97\u53E3\u4E0E\u5C31\u9910\u533A","https://www.tjcu.edu.cn/info/1093/24159.htm",1.5],auditorium:[80,"\u5C31\u4E1A\u5BA3\u8BB2\u5385","\u4E03\u6559\u4E8C\u5C42 \xB7 \u7EA2\u8272\u5EA7\u6905\u4E0E\u6728\u9970\u9762","https://www.tjcu.edu.cn/info/1093/25181.htm",1.58],dorm:[79,"\u5B66\u751F\u516C\u5BD3\u6837\u95F4","\u53C2\u8003\u591A\u5904\u5BBF\u820D\u7167\u7247 \xB7 \u975E\u6307\u5B9A\u623F\u95F4","https://xgb.tjcu.edu.cn/info/1094/2820.htm",1.57],lecture:[109,"\u9636\u68AF\u6559\u5BA4","\u51B7\u94FE\u5927\u697C \xB7 \u9636\u68AF\u5F0F\u5EA7\u5E2D","https://www.tjcu.edu.cn/info/1093/25181.htm",1.52],badminton:[94,"\u7FBD\u6BDB\u7403\u9986","\u4F53\u80B2\u9986\u526F\u9986 \xB7 \u62F1\u9876\u4E0E\u5929\u7A97","https://www.tjcu.edu.cn/info/1079/19341.htm",1.5]},Nl=[{name:"\u521D\u89C1\u5929\u5546",icon:"School",color:"#2566ca",ids:[105,18,112,91,109,96,95]},{name:"\u6E56\u7554\u6F2B\u6E38",icon:"Waves",color:"#0e8984",ids:[113,112,110,111,109,114]},{name:"\u5B66\u4E60\u4E0E\u751F\u6D3B",icon:"BookOpen",color:"#8250bd",ids:[91,92,80,79,45,115,95]}],xs='<button class="close" aria-label="\u5173\u95ED" data-close>'+de("X",17)+"</button>";function Sd(){return`<header><h2>\u6E38\u89C8\u5929\u6D25\u5546\u4E1A\u5927\u5B66</h2>${xs}</header>
  <h3>\u5730\u56FE\u64CD\u4F5C</h3>
  <p>\u62D6\u52A8\u753B\u9762\u5E73\u79FB\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002\u6309\u4F4F\u53F3\u952E\u6216 Shift \u62D6\u52A8\u53EF\u65CB\u8F6C\u3001\u8C03\u6574\u4FEF\u4EF0\u3002\u89E6\u5C4F\u53EF\u7528\u53CC\u6307\u634F\u5408\u3001\u65CB\u8F6C\u6216\u4E0A\u4E0B\u6ED1\u52A8\u3002\u8F7B\u70B9\u5EFA\u7B51\u6216\u6807\u8BB0\u67E5\u770B\u5730\u70B9\u3002\u5728\u521D\u59CB\u753B\u9762\u70B9 2D \u53EF\u67E5\u770B\u6B63\u5317\u671D\u4E0A\u7684\u5168\u6821\u5E73\u9762\u3002\u641C\u7D22\u652F\u6301\u697C\u53F7\u3001\u7B80\u79F0\u548C\u5BA4\u5185\u623F\u95F4\u540D\u3002\u8F93\u5165\u201C#91\u201D\u6309\u6821\u65B9\u5BFC\u56FE\u7F16\u53F7\u67E5\u627E\u56FE\u4E66\u9986\u3002</p>
  <h3>\u5929\u5546\u4E00\u65E5</h3>
  <p>\u5728\u201C\u6821\u56ED\u6F2B\u6E38\u201D\u91CC\u9009\u62E9\u201C\u5929\u5546\u4E00\u65E5\u201D\uFF0C\u4ECE\u6E05\u6668\u7684\u4E3B\u6821\u95E8\u8D70\u5230\u591C\u5E55\u4E0B\u7684\u5357\u533A\u949F\u5854\u3002\u70B9\u5DE6\u4E0A\u89D2\u5207\u6362\u573A\u666F\uFF0C\u62D6\u52A8\u53EF\u4EE5\u6682\u505C\u73AF\u89C6\u3002\u70B9\u201C\u5728\u6B64\u63A2\u7D22\u201D\u53EF\u5728\u5F53\u524D\u573A\u666F\u7EE7\u7EED\u6E38\u89C8\u3002\u53F3\u4E0A\u89D2\u5173\u95ED\u6309\u94AE\u4F1A\u6062\u590D\u539F\u6765\u7684\u65F6\u95F4\u548C\u5730\u56FE\u3002</p>
  <h3>\u6B65\u884C\u8DEF\u7EBF</h3>
  <p>\u9009\u62E9\u5730\u70B9\u540E\u70B9\u201C\u8DEF\u7EBF\u201D\u3002\u70B9\u8D77\u70B9\u6216\u7EC8\u70B9\u53EF\u4EE5\u641C\u7D22\u53E6\u4E00\u5904\u5730\u70B9\uFF0C\u53CC\u5411\u7BAD\u5934\u53EF\u4EA4\u6362\u4E24\u7AEF\u3002\u53EF\u4FEF\u77B0\u5168\u7A0B\u6216\u6CBF\u8DEF\u6F2B\u6E38\u3002\u62D6\u52A8\u8FDB\u5EA6\u6761\u53EF\u8DF3\u5230\u9014\u4E2D\u4EFB\u610F\u4F4D\u7F6E\uFF0C\u62D6\u52A8\u753B\u9762\u6682\u505C\u73AF\u89C6\u3002\u91CC\u7A0B\u4E0E\u65F6\u95F4\u6839\u636E\u573A\u666F\u9053\u8DEF\u4F30\u7B97\u3002</p>
  <p>\u6CBF\u84DD\u8272\u7BAD\u5934\u524D\u8FDB\uFF0C\u6A59\u8272\u7BAD\u5934\u63D0\u793A\u8F6C\u5F2F\u3002\u70B9\u201C\u81EA\u5DF1\u8D70\u201D\u53EF\u624B\u52A8\u63A7\u5236\u3002\u504F\u79BB\u6B65\u9053\u540E\u70B9\u201C\u56DE\u5230\u8DEF\u7EBF\u201D\uFF0C\u6216\u70B9\u201C\u7EE7\u7EED\u5BFC\u89C8\u201D\u6062\u590D\u81EA\u52A8\u6B65\u884C\u3002\u5165\u53E3\u4E0E\u9053\u8DEF\u6309\u8D44\u6599\u6A21\u62DF\uFF0C\u8BF7\u4EE5\u73B0\u573A\u901A\u884C\u60C5\u51B5\u4E3A\u51C6\u3002</p>
  <h3>\u5730\u9762\u4E0E\u5BA4\u5185</h3>
  <p>\u4ECE\u201C\u6821\u56ED\u6F2B\u6E38\u201D\u6216\u5730\u70B9\u5361\u9009\u62E9\u201C\u89D2\u8272\u6F2B\u6E38\u201D\uFF0C\u7528 C \u952E\u6216\u4EBA\u79F0\u6309\u94AE\u5207\u6362\u89C6\u89D2\u3002\u624B\u673A\u6447\u6746\u63A8\u5230\u5916\u5708\u53EF\u52A0\u901F\u3002\u53EF\u5728\u201C\u6F2B\u6E38\u8BBE\u7F6E\u201D\u91CC\u79FB\u52A8\u6447\u6746\u3001\u8C03\u6574\u5927\u5C0F\u548C\u900F\u660E\u5EA6\uFF0C\u4E5F\u53EF\u4EE5\u6539\u53D8\u8DDF\u968F\u8DDD\u79BB\u3002</p>
  <p>\u7535\u8111\u4E0A\u7528\u9F20\u6807\u70B9\u51FB\u201C\u5730\u9762\u89C6\u89D2\u201D\u201C\u81EA\u7531\u6B65\u884C\u201D\u6216\u5BA4\u5185\u201C\u6B65\u884C\u201D\uFF0C\u8FDB\u5165\u540E\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u8F6C\u5934\u3002WASD \u6216\u65B9\u5411\u952E\u79FB\u52A8\uFF0CShift \u52A0\u901F\u3002Esc \u91CA\u653E\u5149\u6807\uFF0C\u5355\u51FB\u753B\u9762\u6216\u6309 V \u91CD\u65B0\u8DDF\u968F\u3002\u76F4\u63A5\u6253\u5F00\u6B65\u884C\u94FE\u63A5\u65F6\uFF0C\u5148\u5728\u753B\u9762\u5185\u8DDF\u968F\uFF0C\u5355\u51FB\u6216\u7528 WASD \u53EF\u9501\u5B9A\u5149\u6807\u3002\u5165\u53E3\u9644\u8FD1\u53EF\u6309 E \u9009\u62E9\u5BA4\u5185\u7A7A\u95F4\u3002\u624B\u673A\u4E0A\u5DE6\u624B\u63A8\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0C\u53CC\u6307\u634F\u5408\u8C03\u6574\u89C6\u91CE\u3002</p>
  <p>\u6B65\u884C\u65F6\u70B9\u53F3\u4E0A\u89D2\u201C\u8BBE\u7F6E\u201D\u6216\u6309 O\uFF0C\u5730\u56FE\u4E0A\u4ECE\u201C\u663E\u793A\u8BBE\u7F6E\u201D\u8FDB\u5165\u201C\u6F2B\u6E38\u8BBE\u7F6E\u201D\u3002\u6807\u51C6\u9884\u8BBE\u4F7F\u7528\u539F\u6765\u7684\u8D70\u8DD1\u901F\u5EA6\uFF0C\u8212\u7F13\u9884\u8BBE\u964D\u4F4E\u901F\u5EA6\u548C\u7075\u654F\u5EA6\u3002\u5C55\u5F00\u5206\u7EC4\u53EF\u5355\u72EC\u8C03\u8282\u901F\u5EA6\u3001\u8F6C\u5411\u3001\u89C6\u91CE\u548C\u4E2D\u5FC3\u51C6\u661F\u3002\u8212\u9002\u6A21\u5F0F\u51CF\u8F7B\u81EA\u52A8\u8FD0\u955C\u548C\u4E0A\u4E0B\u8F6C\u52A8\uFF0C\u4FDD\u7559\u5F53\u524D\u6B65\u901F\u3002</p>
  <p>\u6309 [ \u6216 ] \u5FAE\u8C03\u9F20\u6807\u7075\u654F\u5EA6\uFF0C\u6309 R \u6216\u70B9\u201C\u6062\u590D\u5E73\u89C6\u201D\u91CD\u7F6E\u4FEF\u4EF0\u4E0E\u7F29\u653E\u3002\u5168\u5C4F\u53EF\u9009\u3002\u65E0\u6CD5\u9501\u5B9A\u9F20\u6807\u65F6\uFF0C\u53EA\u80FD\u5728\u753B\u9762\u5185\u8DDF\u968F\u3002\u611F\u5230\u4E0D\u9002\u65F6\u8BF7\u505C\u6B62\u6D4F\u89C8\uFF0C\u53EF\u9009 2D \u4FEF\u89C6\u56FE\u3002</p>
  <p>\u8F7B\u70B9\u6B65\u884C\u5C0F\u5730\u56FE\u53EF\u653E\u5927\u67E5\u770B\u9644\u8FD1\u5730\u540D\uFF0C\u6A59\u8272\u659C\u7EB9\u6807\u8BB0\u65BD\u5DE5\u8303\u56F4\u3002\u8FDB\u5165\u5BA4\u5185\u540E\u53EF\u5207\u6362\u89C2\u666F\u70B9\uFF0C\u70B9\u201C\u6B65\u884C\u201D\u63A2\u7D22\u5F53\u524D\u697C\u5C42\u7684\u5F00\u653E\u7A7A\u95F4\u3002\u5BA4\u5185\u201C\u590D\u4F4D\u201D\u4F1A\u56DE\u5230\u5F53\u524D\u89C2\u666F\u70B9\u3002\u91CA\u653E\u9F20\u6807\u540E\u6309 Esc \u8FD4\u56DE\u3002</p>
  <h3>\u6821\u56ED\u6C1B\u56F4\u4E0E\u6BD5\u4E1A\u7559\u5F71</h3>
  <p>\u5728\u201C\u6F2B\u6E38\u8BBE\u7F6E\u201D\u91CC\u5207\u6362\u6674\u5929\u3001\u8584\u4E91\u3001\u9634\u5929\u3001\u5C0F\u96E8\u3001\u98D8\u96EA\u6216\u81EA\u52A8\u53D8\u5316\u3002\u73AF\u5883\u97F3\u4E0E\u865A\u62DF\u5B66\u751F\u9ED8\u8BA4\u5173\u95ED\u3002\u5F00\u542F\u73AF\u5883\u97F3\u540E\uFF0C\u8FDB\u5165\u5BA4\u5185\u6216\u5207\u5230\u540E\u53F0\u4F1A\u6682\u505C\u3002</p>
  <p>\u6253\u5F00\u201C\u6821\u56ED\u6F2B\u6E38\u201D\uFF0C\u5728\u201C\u6BD5\u4E1A\u7559\u5F71\u201D\u4E2D\u9009\u4E00\u4E2A\u5730\u70B9\u3002\u70B9\u201C\u62CD\u7EAA\u5FF5\u7167\u201D\u8C03\u6574\u6784\u56FE\u5E76\u4FDD\u5B58\u3002\u8D70\u8FDC\u540E\u8FD4\u56DE\u666E\u901A\u6F2B\u6E38\u3002</p>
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
  <a href="https://gs.tjcu.edu.cn/info/1072/3876.htm">\u8003\u573A\u4E0E\u98DF\u5802\u8DEF\u7EBF\u56FE \u2197</a>
  <a href="https://www.tjcu.edu.cn/info/1027/1042.htm">\u4F53\u80B2\u9986\u5916\u89C2 \u2197</a>
  <a href="https://www.openstreetmap.org/copyright">\xA9 OpenStreetMap contributors</a>
  <a href="./campus-data.zip" download="TJCU-map-data.zip">\u5730\u56FE\u6570\u636E \xB7 ODbL</a>
  <a href="./credits.txt" download="TJCU-credits.txt">\u7F72\u540D\u53CA\u5F00\u6E90\u8BB8\u53EF</a>
  </footer>`}var Ed='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.82" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6l2.1 3.5H20A2 2 0 0 1 22 8.5V18a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2h2.9z"/><circle cx="12" cy="13" r="4"/></svg>',dx='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.15"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.45 1.45M17.65 17.65l1.45 1.45M4.9 19.1l1.45-1.45M17.65 6.35l1.45-1.45"/></svg>',ux='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5l-7 7 7 7M4 12h16"/></svg>';function zl(e){let t=Math.round(e*60);return[Math.floor(t/60)%24,t%60].map(i=>String(i).padStart(2,"0")).join(":")}function px(e,t){let i=document.createElement("canvas"),r=i.width=e.width,a=i.height=e.height,n=i.getContext("2d",{alpha:!1});n.drawImage(e,0,0),t.life?.print(n,r,a);let s=Math.max(11,Math.min(22,Math.round(Math.min(r,a)*.012)));n.textBaseline="alphabetic",n.textAlign="right",n.font=s+"px system-ui, sans-serif";let o="\u4E09\u7EF4\u793A\u610F   \xB7   \xA9 OpenStreetMap contributors   \xB7   openstreetmap.org/copyright",l=s*.62;n.fillStyle="rgba(14,27,42,.58)";let h=Math.min(r,n.measureText(o).width+l*2);n.fillRect(r-h,a-s-l*1.5,h,s+l*1.5),n.fillStyle="#fff",n.fillText(o,r-l,a-l,r-l*2);let c=bt[t.roomId]?.[1]||t.spot&&"\u6BD5\u4E1A\u7EAA\u5FF5-"+t.spot.place.name||t.selected?.name||t.nav.mode==="walk"&&t.walkStart?.name||"\u6821\u56ED",u="-"+t.date+"-"+zl(t.hour).replace(":","");return new Promise((d,m)=>{i.toBlob(g=>{if(!g){m(new Error("PNG encoding"));return}let x=URL.createObjectURL(g),f=document.createElement("a");f.download="\u5929\u6D25\u5546\u4E1A\u5927\u5B66-"+c+u+".png",f.href=x,document.body.append(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(x),6e4),d([r,a])},"image/png")})}function Td({canvas:e,nav:t,session:i,world:r,renderer:a,engine:n,invalidate:s}){let o=i,l=document.createElement("button");l.innerHTML=Ed,l.type="button",l.id="cameraButton",l.title="\u6821\u56ED\u7559\u5F71\uFF08P\uFF09",l.setAttribute("aria-label","\u6821\u56ED\u7559\u5F71"),l.setAttribute("aria-expanded","false");let h=document.createElement("section");h.id="photoMode",h.hidden=!0,h.setAttribute("aria-label","\u6821\u56ED\u7559\u5F71"),h.innerHTML=`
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
   <button type="button" class="exitPhoto" title="\u8FD4\u56DE\u6E38\u89C8\uFF08Esc\uFF09">${ux} \u8FD4\u56DE</button>
   <button type="button" class="photoSun" aria-expanded="false">${dx}<span></span></button>
   <button type="button" class="takePhoto">${Ed} \u4FDD\u5B58\u7167\u7247</button>
 </div>`;let c=Z=>h.querySelector(Z),u=c(".exitPhoto"),d=c(".takePhoto"),m=c(".photoNote"),g=c(".photoSun"),x=c(".photoSky"),f=c("input"),p=c("output"),y=new Set,v,_,T=0;h.className="inFrame",document.body.append(h);let A=!1;function S(Z){clearTimeout(v),m.textContent=Z,v=setTimeout(()=>{m.textContent=""},2850)}function L(){A&&(clearTimeout(_),h.classList.remove("softHide"),_=setTimeout(()=>{x.hidden&&!h.matches(":hover")&&h.classList.add("softHide")},3900))}function b(){let Z=zl(o.hour);g.querySelector("span").textContent=p.textContent=Z,f.value=String(Math.round(o.hour*60)),f.setAttribute("aria-valuetext",Z);for(let Ae of h.querySelectorAll("[data-cover]"))Ae.setAttribute("aria-pressed",String(+Ae.dataset.cover===o.cover&&!["cycle","rain","snow"].includes(o.life?.choice)))}function w(){if(!(A||!window.ready||o.study?.active||o.summer?.active||o.guide?.active||document.querySelector("dialog[open]"))){t.suspendInput(),o.cancelPending(),o.hidePanels(!1),o.activeTrip&&o.pauseTrip(),A=!0,o.capturing=!0;for(let Z=e;Z&&Z!==document.body;Z=Z.parentElement)for(let Ae of Z.parentElement.children)Ae===Z||Ae===h||Ae.id==="campusWeather"||["SCRIPT","LINK","STYLE"].includes(Ae.tagName)||(Ae.classList.add("hideForPhoto"),y.add(Ae));l.setAttribute("aria-expanded","true"),h.hidden=!1,x.hidden=!0,g.hidden=!H(),g.setAttribute("aria-expanded","false"),b(),S(H()?"\u62D6\u52A8\u8C03\u6574\u753B\u9762\uFF0C\u70B9\u65F6\u95F4\u53EF\u8C03\u6574\u5149\u5F71":"\u62D6\u52A8\u73AF\u89C6\uFF0C\u9009\u597D\u89D2\u5EA6\u540E\u4FDD\u5B58\u7167\u7247"),L(),s()}}function C(){T&&(cancelAnimationFrame(T),T=0,o.setTime(+f.value/60),b())}function O(){if(A){C(),A=!1,o.capturing=!1,clearTimeout(v),clearTimeout(_),l.setAttribute("aria-expanded","false");for(let Z of y)Z.classList.remove("hideForPhoto");y.clear(),h.hidden=!0,h.classList.remove("softHide"),s()}}async function F(){if(!A||d.disabled)return;L(),C(),d.disabled=!0;let Z=e.width,Ae=e.height,We;try{let P=Math.max(1,e.clientWidth),ct=Math.max(1,e.clientHeight),Je=n?2080:Math.min(3072,a.capabilities.maxTextureSize),Ze=n?245e4:493e4,Ce=Math.min(Je/Math.max(P,ct),Math.sqrt(Ze/(P*ct)));a.setSize(Math.round(P*Ce),Math.round(ct*Ce),!1),o.room?o.renderRoom(o,t.camera,!0):r.render(t.camera,t.target,o.effects.reflect&&!t.top,o.effects?.motion?performance.now()*.001:0,!1),We=px(e,o)}catch(P){S("\u753B\u9762\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u964D\u4F4E\u753B\u8D28\u540E\u518D\u8BD5"),console.warn("Photo export",P)}finally{a.setSize(Z,Ae,!1),s()}if(We)try{let[P,ct]=await We;A&&S("\u7167\u7247\u5DF2\u751F\u6210  \xB7  "+P+" \xD7 "+ct)}catch{S("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u56FE\u7247")}d.disabled=!1}l.onclick=Z=>{Z.stopPropagation(),w()},d.onclick=F,u.onclick=O,g.onclick=()=>{x.hidden=!x.hidden,g.setAttribute("aria-expanded",String(!x.hidden)),L()},f.oninput=()=>{let Z=+f.value/60;p.textContent=zl(Z),T&&cancelAnimationFrame(T),T=requestAnimationFrame(()=>{T=0,o.setTime(Z),b(),L()})};for(let Z of h.querySelectorAll("[data-cover]"))Z.onclick=()=>{C(),o.life.setWeather(+Z.dataset.cover==0?"sun":+Z.dataset.cover==1?"grey":"cloud"),b(),L()};document.addEventListener("keydown",Z=>{if(!(Z.ctrlKey||Z.metaKey||Z.altKey||Z.isComposing||Z.repeat||document.querySelector("dialog[open]"))){if(A&&Z.key==="/"){Z.stopImmediatePropagation(),Z.preventDefault();return}if(Z.key==="Escape"&&A){Z.stopImmediatePropagation(),Z.preventDefault(),x.hidden?O():(x.hidden=!0,g.setAttribute("aria-expanded","false"),L());return}["INPUT","TEXTAREA","SELECT"].includes(Z.target?.tagName)||Z.target?.isContentEditable||Z.code==="KeyP"&&(Z.stopImmediatePropagation(),Z.preventDefault(),A?O():w())}},!0);for(let Z of["pointermove","pointerdown","wheel"])document.addEventListener(Z,L,{passive:!0});let B=Z=>document.getElementById(Z),q=B("roomHud"),D=B("fieldTools"),X=B("tools"),V=B("walkingCompass"),Q=B("nearRoom"),ne=B("interiorTitle"),ue=B("settings"),Ne=B("time"),le=B("toolbar"),H=()=>!o.room||!!o.room.model.solarFrame,ee=()=>{if(t.mode==="map"||o.guide.active){D.style.top="",ue.style.top="",ue.style.maxHeight="";return}let Z=ne.getBoundingClientRect(),Ae=V.getBoundingClientRect(),We=Math.max(9,Z.top),P=D.getBoundingClientRect().left;if(Z.right+10>P&&(We=Math.max(We,Z.bottom+9)),!o.room&&Ae.right>P&&(We=Math.max(We,Ae.bottom+9)),!Q.hidden){let Ze=Q.getBoundingClientRect();Ze.right+9>P&&(We=Math.max(We,Ze.bottom+9))}D.style.top=Math.ceil(We)+"px";let ct=We+D.offsetHeight+10,Je=innerHeight-ct>370?ct:12;ue.style.top=Je+"px",ue.style.maxHeight="calc(100dvh - "+Math.ceil(Je+14)+"px)"},ce=new ResizeObserver(ee);ce.observe(V),ce.observe(ne),ce.observe(D),ce.observe(Q),addEventListener("resize",ee);let pe="none";function we(){let Z=!!o.guide?.active;l.hidden=Z;let Ae=Z?"map":t.mode,We=Ae+(o.roomId||"");pe!==We&&(pe=We,Ae==="map"?(l.className="",X.insertBefore(l,B("full")),Ne.hidden=!1,le.prepend(Ne),le.after(ue)):(l.className="glass",Ne.hidden=!H(),D.append(Ne,l),q.append(ue),o.hidePanels(!1)),ee())}return we(),{toggle:l,open:w,close:O,refresh:we,get active(){return A}}}var en,Ol;function ys(){return Ol||(Ol=Zi("./school.png",async e=>{let t=new Image;t.src=e,await t.decode(),t.naturalWidth===255&&t.naturalHeight===67&&(en=t)}).catch(()=>{})),Ol}var fx="\u5929\u6D25\u5546\u696D\u5927\u5B78",mx=[[77,106],[110,134],[141,163],[168,197],[202,223],[229,255]],gx=["M50 6 V15 M10 16 H90 M31 23 Q32 34 42 37 M69 23 Q68 34 58 37 M13 92 V41 H87 V92 H76 M43 45 Q43 57 25 60 M57 45 Q58 58 75 57 M33 66 H67 V86 H33 Z","M49 6 V13 M13 14 H87 M25 21 V33 H74 V21 M50 20 V28 M12 94 V43 H88 V94 M39 45 V55 H24 M61 45 V55 H76 M28 65 H72 V90 H28 Z","M50 5 V14 M17 14 H83 M22 21 H38 V35 M78 21 H62 V35 M12 91 V37 H88 V91 H73 M43 38 C43 50 39 54 25 56 M57 38 C57 50 62 54 75 56 M30 65 Q50 57 70 65 V85 H30 Z"],Fl;function Ad(e,t,i,r,a,n){if(t.font?.startsWith("carved"))return Fl??(Fl=gx.map(s=>new Path2D(s))),e.save(),e.translate(i+a*.075,r+n*.074),e.scale(a*.0085,n*.0085),e.strokeStyle="#fff",e.lineWidth=4.78,e.lineCap="round",e.lineJoin="round",e.stroke(Fl[Number(t.font.at(-1))%Fl.length]),e.restore(),!0;if(!en)return!1;if(t.font==="crest")return e.drawImage(en,0,0,67,67,i+a*.016,r+n*.016,a*.968,n*.968),!0;if(t.font!=="inscription")return!1;if(t.text.length>1)e.drawImage(en,76,4,179,42,i+a*.01,r+n*.01,a*.98,n*.98);else{let s=fx.indexOf(t.text);if(s<0)return!1;let[o,l]=mx[s],h=(l-o)*a/33;e.drawImage(en,o,4,l-o,42,i+(a-h)/2,r+n*.006,h,n*.988)}return!0}function Ki(e,{mips:t=!1,repeat:i=!1}={}){return Zi(e,r=>new Xc().loadAsync(r)).then(r=>(r.flipY=!1,r.generateMipmaps=t,r.minFilter=t?qt:Rt,i&&(r.wrapS=r.wrapT=Tr),r))}async function _s(e){let t=await dt?.light?.(e),i=t?.buffer||await wt("./models/"+e+".ao"),[r,a]=new Uint32Array(i,0,2);if(i.byteLength!==8+r*a)throw Error("\u5149\u7167\u6570\u636E\u635F\u574F");return{w:r,h:a,pixels:new Uint8Array(i,8),capacity:t?.capacity,upgrade:t?.upgrade}}async function Bl(e,t=!1){let{w:i,h:r,pixels:a,upgrade:n}=await _s(e),s=new or(a,i,r,qa);return n?.(({w:o,h:l,pixels:h})=>{s.dispose(),s.image={data:h,width:o,height:l},s.needsUpdate=!0}),s.magFilter=Rt,s.generateMipmaps=t,s.minFilter=t?qt:Rt,s.needsUpdate=!0,s}async function Ms(e,t,i=!0){let r="./models/"+e,[a,n,s]=await Promise.all([wt(r+".bin"),i?wt(r+".rgb"):null,i?e==="campus"?Bl(e):Ki(r+".webp"):null,e==="campus"&&ys()]),o=new DataView(a).getUint32(0,!0),l=0,h=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,o-4))),c=(p,y)=>{let v=new p(a,o,y);return o+=v.byteLength,v},u=new qi,d=t(s),m=[],g=e==="campus"&&dt?.spatial;if(g){let p=new Bt,y=h.info.map(([,,,v])=>{let _=new St(p,d);return _.name=v,_.visible=!1,u.add(_),_});dt.attach(({rows:v,mesh:_,colors:T})=>{for(let{id:A,shape:S,paint:L,v:b,i:w}of v){let C=y[A],O=new Bt,F=(q,D,X,V,Q=!0)=>O.setAttribute(q,new mt(new D(_.buffer,S+b*X,b*V),V,Q));F("position",Float32Array,0,3,!1),F("nrm",Int8Array,12,4),F("pigment",Uint8Array,16,4),F("chart",Uint16Array,20,2),O.setAttribute("baked",new mt(new Uint8Array(T.buffer,L,b*3),3,!0)),O.setIndex(new mt(new Uint32Array(_.buffer,S+b*24,w),1)),O.computeBoundingSphere(),C.geometry=O,C.visible=!0;let B=h.info[A][2];B&&(m[A]={m:C,limit:B,...O.boundingSphere})}},({ids:v})=>{for(let _ of v){let T=y[_];T.visible=!1,T.geometry.dispose(),T.geometry=p,m[_]=null}})}let x=0;if(!g)for(let[p,y,v,_]of h.info){let T=new Bt;T.setAttribute("position",new mt(c(Float32Array,3*p),3)),T.setAttribute("nrm",new mt(c(Int8Array,4*p),4,!0)),T.setAttribute("pigment",new mt(c(Uint8Array,4*p),4,!0)),T.setAttribute("chart",new mt(c(Uint16Array,2*p),2,!0)),T.setAttribute("baked",new mt(n?new Uint8Array(n,l,3*p):new Uint8Array(p*3).fill(255),3,!0)),T.setIndex(new mt(c(Uint32Array,y),1));let A=new St(T,d);A.name=_,u.add(A);let S=()=>{if(T.computeBoundingSphere(),v){let{center:L,radius:b}=T.boundingSphere;m.push({m:A,limit:v,center:L,radius:b})}};e==="campus"&&dt?.stream?.defer(x,S)?A.visible=!1:S(),x++,l+=p*3}let f=vx(h.signs);if(u.add(f),o!==a.byteLength)throw Error("\u6A21\u578B\u683C\u5F0F\u6709\u8BEF");return{group:u,material:d,meta:h,map:s,update(p,y=1){for(let v of m)v&&(v.m.visible=p.position.distanceTo(v.center)<v.limit*y+v.radius)},dispose(){u.traverse(p=>{p.geometry&&p.geometry.dispose()}),f.children.forEach(p=>{p.material.uniforms.letters.value.dispose(),p.material.dispose()}),d.dispose(),s?.dispose()}}}function Hl(e){let t=0,i=[],r;for(let h=98;h>30;h-=6){r=new Map;let c=2,u=2;if(i=e.map(d=>{let m=[d.text,d.font,Math.round(d.size[0]/d.size[1]*100)].join("|");if(r.has(m))return{...r.get(m),o:d};let g=Math.max(h*.52|0,Math.min(2016,Math.round(.922*h*d.size[0]/d.size[1])));c+g+4>3072&&(c=2,u+=h+4);let x={x:c,y:u,w:g,h,o:d};return r.set(m,x),c+=g+4,x}),t=u+h+2,t<=3712)break}let a=document.createElement("canvas");a.width=3072,a.height=t;let n=a.getContext("2d",{willReadFrequently:!0});n.fillStyle="#fff",n.textBaseline="middle",n.textAlign="center";let s;for(let{x:h,y:c,w:u,h:d,o:m}of r.values())Ad(n,m,h,c,u,d)||((m.font!==s||!s)&&(n.font="bold "+Math.round(.796*d)+"px "+(m.font==="serif"?'"Noto Serif CJK SC", "Songti SC", SimSun, serif':'"Noto Sans CJK SC", "PingFang SC", "Microsoft YaHei", sans-serif'),s=m.font),n.fillText(m.text,h+u/2,c+d*.531,u*.99));let o=n.getImageData(0,0,3072,t).data,l=new Uint8Array(3072*t);for(let h=0;h<l.length;h++)l[h]=o[h*4+3];return a.width=1,a.height=1,{mask:l,width:3072,height:t,rects:i}}function vx(e){let t=new qi;if(!e.length)return t;let{mask:i,width:r,height:a,rects:n}=Hl(e),s=new or(i,r,a,qa);s.generateMipmaps=!0,s.minFilter=qt,s.magFilter=Rt,s.anisotropy=4,s.needsUpdate=!0;let o=new Bt,l=[],h=[],c=[],u=[];for(let{x:m,y:g,w:x,h:f,o:p}of n){let[y,v,_]=p.center,[T,A]=p.size,S=Math.cos(p.angle),L=Math.sin(p.angle),b=parseInt(p.color.slice(1),16),w=l.length/3;for(let[C,O]of[[0,1],[1,1],[1,0],[0,0]])l.push(y+(C-.5)*T*S,v+(.5-O)*A,_+(C-.5)*T*L),h.push((m+C*x)/r,(g+O*f)/a),c.push(b>>16,b>>8&255,b&255);u.push(w,w+1,w+2,w+2,w+3,w)}o.setAttribute("position",new Et(l,3)),o.setAttribute("uv",new Et(h,2)),o.setAttribute("ink",new Ic(c,3,!0)),o.setIndex(u);let d=new _t({uniforms:{letters:{value:s}},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
      }`});return t.add(new St(o,d)),t}var tn=e=>'<span class="roundIcon" style="--accent:'+Sa(e)+'">'+de(gs(e),20)+"</span>";function Lr(e,t=""){return'<button class="result" data-place="'+e.id+'">'+tn(e)+'<span class="label">'+e.name+'<span class="hint">'+(t||e.area+" \xB7 "+ba[e.kind][0])+"</span></span>"+de("ChevronRight",16)+"</button>"}function Rd(e,t,i){e.ground(t,i);let r=dd(e.ray.ray);return r?tt(r):null}var Pd=class{constructor(e){this.box=e,this.category="all",this.enabled=!0,this.nodes=hr.map(t=>{let i=document.createElement("button");return i.style.setProperty("--accent",Sa(t)),i.dataset.place=t.id,i.innerHTML='<span class="pin">'+de(gs(t),14,2.1)+"</span>"+t.name,i.hidden=!0,e.append(i),{p:t,el:i,pos:new U(t.x,t.height+1,t.z),small:t.rank<41&&!t.rooms}})}layout(e,t,i){let r=e.canvas,a=r.clientWidth,n=r.clientHeight,s=a<=690,o=s?8:Math.min(22,Math.max(9,Math.round(a*n/86500))),l=new U,h=i.slice(),c=0,u=this.nodes.slice();if(t){let d=u.findIndex(m=>m.p===t);d>=0&&u.unshift(...u.splice(d,1))}for(let{p:d,el:m,pos:g,small:x}of u){let f=t===d,p=e.top?e.s.d*Math.min(1,e.aspect):g.distanceTo(e.camera.position),y=this.category!=="all"?2800:d.rank>=70?2700:d.rank>=52?1e3:d.rank>=41?670:390;if(!this.enabled||!f&&(!vs(d,this.category)||c>=o||p>y)){m.hidden=!0;continue}if(!f&&!e.top){if(p>Math.max(140,e.s.d*1.9)&&e.camera.position.y<145){m.hidden=!0;continue}if(!wa(e.camera.position,g,d.id)){m.hidden=!0;continue}}if(l.copy(g),e.top&&(l.y=0),l.project(e.camera),l.z>1||l.z<-1){m.hidden=!0;continue}let v=x&&!f&&this.category==="all",_=(s?12:13)*d.name.length+(v?12:45),T=s?27:30,A=Math.round(a*.5*(l.x+1)),S=Math.round(n*.5*(1-l.y))-(v?6:T+16),L={left:A-_*.5,right:A+_*.5,top:S,bottom:S+T+10};if(L.left<5||L.right>a-5||L.top<5||L.bottom>n-4||h.some(b=>b.left<L.right+10&&b.right>L.left-10&&b.top<L.bottom+10&&b.bottom>L.top-10)){m.hidden=!0;continue}m.classList.toggle("current",f),m.classList.toggle("minor",v),m.style.transform="translate("+A+"px,"+S+"px) translateX(-50%)",m.hidden=!1,h.push(L),c++}}},xx='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 4h7v16h-7M3 12h11m-4-4 4 4-4 4"/></svg>',Cd='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>';function Ld(e){let t=new Map;for(let y of Object.keys(bt)){if(!e.available.has(y))continue;let v=bt[y][0];if(!t.has(v)){let _=tt(v);t.set(v,{p:_,rooms:[],doors:_a.filter(T=>T[0]===v).map(T=>[T[2],T[3],T[4]]),a:Ma[v]})}t.get(v).rooms.push(y)}let i=document.createElement("button"),r=document.createElement("section");i.id="nearRoom",i.type="button",i.hidden=!0,r.id="sameBuilding",r.hidden=!0,r.setAttribute("aria-label","\u5BA4\u5185\u573A\u666F"),document.body.append(i,r);let a=null,n=null,s=null,o=1e4,l=1e4,h=document.getElementById("interiorTitle");function c(){let y=h.getBoundingClientRect();i.style.top=Math.ceil(y.bottom+10)+"px",i.style.left=Math.round(y.left)+"px",!r.hidden&&n&&u(n)}function u(y){let v=(y.closest(".roadCue")||(y===i?y:h)).getBoundingClientRect();r.style.top=Math.ceil(v.bottom+10)+"px",r.style.left=Math.round(v.left)+"px",r.style.maxHeight=Math.max(99,Math.min(425,innerHeight-v.bottom-34))+"px"}new ResizeObserver(c).observe(h),addEventListener("resize",c);function d(y=!1){r.hidden=!0,n?.setAttribute("aria-expanded","false"),y&&n?.isConnected&&!n.hidden&&n.focus({preventScroll:!0}),n=null}function m(y,v,_=T=>e.enterRoom(T)){if(n===y)return d(!0);if(v.rooms.length===1){d(),_(v.rooms[0]);return}d(),n=y,y.setAttribute("aria-expanded","true"),r.replaceChildren();let T=document.createElement("strong");T.textContent=v.p.name,r.appendChild(T);for(let A of v.rooms){let S=document.createElement("button"),L=document.createElement("span"),b=document.createElement("small");S.type="button",S.dataset.switchRoom=A,L.textContent=bt[A][1],b.textContent=bt[A][2],S.append(L,b),S.setAttribute("aria-current",String(A===e.roomId)),S.onclick=()=>{d(),A!==e.roomId?_(A):e.cancelPending()},r.append(S)}r.hidden=!1,u(y),r.querySelector('button[aria-current="true"],button')?.focus({preventScroll:!0})}e.chooseRoomAt=(y,v,_)=>{let T=t.get(v);T&&m(y,T,_)};function g(y){let v=null,_=1/0;for(let T of t.values()){let{p:A,a:S,doors:L}=T;if(Math.hypot(y.x-A.x,y.z-A.z)>196)continue;let b=S&&Math.hypot(S[0]-y.x,S[1]-y.z)<7.6?20.2:1/0;for(let[w,C,O]of L){if((y.z-C)*Math.cos(O)-(y.x-w)*Math.sin(O)<-2.8)continue;let F=w-y.x,B=C-y.z,q=Math.hypot(F,B);q>26||q>=b||(q<7||wa(y,{x:w,y:2,z:C},A.id))&&(b=q)}b<_&&(_=b,v=T)}return v}let x="";function f(y){if(e.nav.mode!=="walk"||!e.walkStart||e.guide?.walking||e.spot||e.room)return;let{x:v,z:_,az:T}=y,A=[Math.round(v*3),Math.round(_*3),Math.round(T/5),e.walkStart.id].join();if(A===x)return;x=A;let S=h.querySelector(".hint");if(!S)return;let L=1/0,b="\u4ECE"+e.walkStart.name+"\u9644\u8FD1\u51FA\u53D1",w=T*Math.PI/180,C=-Math.sin(w),O=-Math.cos(w);for(let[F,B,q,D,X]of _a){let V=q-v,Q=D-_;if(Math.abs(V)>27||Math.abs(Q)>27)continue;let ne=Math.hypot(V,Q);if(ne>27||V*Math.sin(X)-Q*Math.cos(X)<-2.8||ne>6&&!wa(y,{x:q,y:2,z:D},F))continue;let ue=(V*C+Q*O)/(ne||1),Ne=F===e.walkStart.id;if(!Ne&&ue<.15)continue;let le=ne+(1-ue)*6-(Ne&&ue>.3?16:0);if(le>=L)continue;let H=V*O-Q*C>0?"\u5DE6":"\u53F3",ee=ne<2.5?"\u95E8\u524D":(ue>.86?"\u524D\u65B9":ue<-.86?"\u8EAB\u540E":H+(ue>0?"\u524D\u65B9":"\u540E\u65B9"))+Math.round(ne)+"\u7C73";b=B+(/门$/.test(B)?"":"\u5165\u53E3")+" \xB7 "+ee,L=le}S.textContent!==b&&(S.textContent=b)}function p(){let y=e.roomId,v=e.nav,_=v.mode==="walk"?v.s:v.camera.position,T=v.s.d<.01&&!e.room&&!e.declutter&&v.mode!=="map"&&!e.guide?.mapLine;if(n&&(!n.isConnected||n.hidden||n===i&&!T||s!==y)&&d(),y&&e.room){let b=document.querySelector("#interiorTitle h2"),w=t.get(bt[y]?.[0]);if(b&&w?.rooms.length>1&&!b.querySelector(".chooseRoom")){let C=document.createElement("button");C.type="button",C.className="chooseRoom",C.textContent=bt[y][1],C.insertAdjacentHTML("beforeend",Cd),C.setAttribute("aria-label",bt[y][1]+"\uFF0C\u5207\u6362\u540C\u4E00\u680B\u697C\u5185\u7684\u573A\u666F"),C.setAttribute("aria-controls",r.id),C.setAttribute("aria-expanded","false"),b.replaceChildren(C),C.onclick=O=>{O.stopPropagation(),m(C,w)}}}if(s=y,!T){i.hidden=!0,a=null,x="";return}if(f(v.s),a&&Math.hypot(_.x-o,_.z-l)<.4)return;o=_.x,l=_.z;let A=g(_);if(a===A||(n===i&&d(),a=A,i.hidden=!A,!A))return;c();let S=A.rooms.length===1,L=S?bt[A.rooms[0]][1]:A.p.name;i.innerHTML=xx+"<span>\u8FDB\u5165"+L+"</span>"+(S?"":Cd),S?i.removeAttribute("aria-controls"):i.setAttribute("aria-controls",r.id),i.setAttribute("aria-expanded","false")}return i.onclick=y=>{y.stopPropagation(),a&&m(i,a)},document.addEventListener("pointerdown",y=>{n&&!n.contains(y.target)&&!r.contains(y.target)&&d()},!0),document.addEventListener("keydown",y=>{if(n&&(y.key==="Escape"&&(y.preventDefault(),y.stopImmediatePropagation(),d(!0)),y.key==="ArrowDown"||y.key==="ArrowUp")){y.preventDefault(),y.stopImmediatePropagation();let v=Array.from(r.querySelectorAll("button")),_=v.indexOf(document.activeElement);v[(v.length+_+(y.key==="ArrowDown"?1:-1))%v.length].focus()}},!0),{refresh:p,close:d}}var Vl=136,ki=[-720-Vl,-560,1400+2*Vl,1100],Si=2;function yx({campusMap:e,surroundings:t,closures:i}){let r=document.createElement("canvas");r.width=Math.ceil(ki[2]*Si),r.height=Math.ceil(ki[3]*Si);let a=r.getContext("2d");a.setTransform(Si,0,0,Si,-ki[0]*Si,-ki[1]*Si),a.fillStyle="#f0f1e9",a.fillRect(...ki),a.lineJoin="round";function n(s,o,l,h=.68){a.beginPath();for(let c of s){a.moveTo(c[0][0],c[0][1]);for(let u=1;u<c.length;u++)a.lineTo(c[u][0],c[u][1]);a.closePath()}a.fillStyle=o,a.fill("evenodd"),l&&(a.strokeStyle=l,a.lineWidth=h,a.stroke())}for(let s of t.roads)n(s,"#fff","#dfddd5",1.3);for(let s of t.forecourt)n(s,"#e4e5de");for(let s of t.river)n(s,"#94c7e5");for(let[s,o,l,h,c]of t.blocks)s<ki[0]-l||s>ki[0]+ki[2]+l||(a.save(),a.translate(s,o),a.rotate(c),a.fillStyle="#d9d8d1",a.fillRect(-l/2,-h/2,l,h),a.restore());n([e.campus],"#c8dfc9","#85ad99",1.8);for(let s of e.walk)n(s,"#e8ece1");for(let s of e.water)n(s,"#92cced","#75b0d7",.73);for(let s of e.parking)n(s,"#e6e9df");for(let s of e.road)n(s,"#fffefd","#f6f6ef",.82);for(let s of[...e.works,...i.map(o=>o.polygon)]){n([s],"#f0d5b5","#c58a53",1);let o=s.map(m=>m[0]),l=s.map(m=>m[1]),h=Math.min(...o),c=Math.max(...o),u=Math.min(...l),d=Math.max(...l);a.save(),a.clip(),a.beginPath(),a.lineWidth=2,a.strokeStyle="#dfae7e";for(let m=h;m<c+d-u;m+=9)a.moveTo(m,u),a.lineTo(m-(d-u),d);a.stroke(),a.restore()}return cd(a,Si*Vl),a.fillStyle="#d6a897",a.beginPath(),a.roundRect(-57,-351,100,164,48),a.fill(),a.fillStyle="#8fc096",a.beginPath(),a.roundRect(-47,-341,80,144,38),a.fill(),r}var _x={96:"\u56FD\u9645\u6559\u80B2\u4E2D\u5FC3",115:"\u5317\u533A\u7530\u5F84\u573A",118:"\u897F\u533A\u7403\u573A",123:"\u5357\u573A\u65BD\u5DE5\u533A",124:"\u53CC\u78B3\u65BD\u5DE5\u533A",125:"\u4E00\u671F\u5DE5\u5730",126:"\u4E8C\u671F\u5DE5\u5730",128:"\u4F53\u80B2\u5E7F\u573A"},Mx=ya.map(e=>({...e,label:_x[e.id]||e.name.replace(/^学生公寓/,"").replace(/^第([一二三四五])学生食堂$/,"$1\u98DF\u5802").replace(/号教学楼$/,"\u6559").replace(/（[东中]区）/,"")})).filter(e=>e.label.length<=6).sort((e,t)=>t.rank-e.rank);function wx(e,t,i,r,a){let n=a?23:17,s=[[170,170,25,31],[170,19,22,20]];e.save(),e.font="650 "+n+'px "Noto Sans CJK SC","Microsoft YaHei",sans-serif',e.textAlign="center",e.textBaseline="middle",e.strokeStyle="rgba(255,255,255,.92)",e.lineJoin="round",e.lineWidth=4.5;for(let o of Mx){let l=170+(o.x-t)*r,h=170+(o.z-i)*r,c=o.kind==="gate"&&Math.abs(l-170)<60&&Math.abs(h-170)<50,u=c?170+(h>180?53:-53):h;if(l<12||l>328||u<12||u>328)continue;let d=e.measureText(o.label).width*.5+4,m=n*.55+3;if(!(Math.hypot(Math.abs(l-170)+d,Math.abs(u-170)+m)>162)&&!s.some(([g,x,f,p])=>Math.abs(l-g)<d+f&&Math.abs(u-x)<m+p)&&(s.push([l,u,d,m]),c&&(e.save(),e.strokeStyle="#556f8a",e.lineWidth=1.7,e.beginPath(),e.moveTo(l,u+(h>u?1:-1)*m),e.lineTo(l,h),e.stroke(),e.fillStyle="#355784",e.beginPath(),e.arc(l,h,4,0,2*Math.PI),e.fill(),e.restore()),e.fillStyle=o.id>=123&&o.id<=126?"#9f5420":o.kind==="nature"?"#0b5972":"#213d57",e.strokeText(o.label,l,u),e.fillText(o.label,l,u),s.length>=(a?7:10)))break}e.restore()}function Id(e){let t=document.createElement("button");t.id="walkingCompass",t.hidden=!0,t.type="button";let i=document.createElement("canvas");i.width=i.height=340;let r=document.createElement("span");r.textContent="N",r.setAttribute("aria-hidden","true"),t.append(i,r),document.body.append(t);let a=new U,n=i.getContext("2d"),s=170,o,l=0,h="",c=null,u,d=["\u653E\u5927\u5C0F\u5730\u56FE","\u6536\u8D77\u5C0F\u5730\u56FE","\u663E\u793A\u5C0F\u5730\u56FE"],m=()=>{t.title=d[l],t.setAttribute("aria-label",t.title),t.dataset.mode=String(l)};m();let g=!1,x=!1;function f(){let p=e.nav,y=!x&&p.s.d<.01&&!e.room&&!e.declutter&&p.mode!=="map";if(t.hidden=!y,!y||l===2)return;if(!o){g||(g=!0,e.minimapReady=import("./map-data-3A7Z2EMB.js").then(B=>{o=yx(B),f()}).catch(B=>{x=!0,console.warn(B),t.hidden=!0}));return}let v=p.camera;v.getWorldDirection(a);let _=p.third?p.s.x:v.position.x,T=p.third?p.s.z:v.position.z,A=Math.atan2(a.x,-a.z),S=e.guide?.mapLine,L=innerWidth<690||innerHeight<540,b=[Math.round(_*4),Math.round(T*4),Math.round(A*160),l,L].join();if(b===h&&S===u)return;S!==u&&(u=S,c=null,S?.length&&(c=new Path2D,S.forEach((B,q)=>{let D=B.x??B[0],X=B.z??B[1];q===0?c.moveTo(D,X):c.lineTo(D,X)}))),h=b;let w=l===1?320:170,C=340/w;n.setTransform(1,0,0,1,0,0),n.fillStyle="#f0f1e9",n.fillRect(0,0,340,340),n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(o,(_-w/2-ki[0])*Si,(T-w/2-ki[1])*Si,w*Si,w*Si,0,0,340,340),c&&(n.setTransform(C,0,0,C,s-_*C,s-T*C),n.strokeStyle="#ffffff",n.lineWidth=13/C,n.lineJoin="round",n.lineCap="round",n.stroke(c),n.strokeStyle="#3774d2",n.lineWidth=6/C,n.stroke(c)),l===1&&(n.setTransform(1,0,0,1,0,0),wx(n,_,T,C,L)),n.setTransform(1,0,0,1,s,s),n.rotate(A);let O=n.createRadialGradient(0,0,8,0,0,138);O.addColorStop(0,"rgba(24,112,254,.44)"),O.addColorStop(1,"rgba(24,112,254,0)");let F=Math.min(.791,Math.atan(Math.tan(v.fov*Math.PI/360)*v.aspect));n.fillStyle=O,n.beginPath(),n.moveTo(0,0),n.arc(0,0,138,-Math.PI/2-F,-Math.PI/2+F),n.closePath(),n.fill(),n.lineWidth=6,n.strokeStyle="#fff",n.lineJoin="round",n.fillStyle="#175dcb",n.beginPath(),n.moveTo(0,-30),n.lineTo(17,18),n.lineTo(0,11),n.lineTo(-17,18),n.closePath(),n.shadowBlur=6,n.shadowColor="rgba(13,39,79,.2)",n.stroke(),n.fill(),n.shadowBlur=0}return t.addEventListener("click",()=>{l=(l+1)%3,h="",m(),f()}),{refresh:f}}async function Gl(){let e=new Uint8Array(await wt("./models/surfaces.bin"));if(e.length!==512*512*4)throw Error("Surface atlas size");return e}async function kd(){let e=await Gl(),t=new or(e,512,512);return t.wrapS=t.wrapT=Tr,t.minFilter=qt,t.magFilter=Rt,t.generateMipmaps=!0,t.anisotropy=4,t.needsUpdate=!0,t}function Nd(e,t,i){for(let r=512,a=23;r>=16&&(t.map(a,i(e.buffer),r,r),r!==16);r/=2,a++){let n=r*4,s=new Uint8Array(r*r);for(let o=0,l=0;o<r;o+=2)for(let h=o*n;h<(o+1)*n;h+=8)for(let c=h;c<h+4;c++)s[l++]=e[c]+e[c+4]+e[c+n]+e[c+4+n]+2>>2;e=s}}var zd={atrium:[null,null,[-30,2.4,60,0],null],reading:[[33,12,85,90],null,null,[-7,12,61,0]],libservice:[[-93,3.7,85,-90],[33,3.7,84,90],[-41.2,3.7,60,0],null],smart:[null,[-310,17.9,178,17],null,null],lecture:[[-233,20.65,203,14],null,null,null],studio:[[-333,20,232,195],[-248,20,199,16],null,null],servicehall:[null,null,null,[303,2.4,256,0]],arena:[null,null,[-570,8,10,180],[-570,8,-115,0]],badminton:[[-518,6,-184,84],[-604,7,-182,264],null,null],canteen:[[186.4,3.2,-12.55,148],[128.3,3.2,-12.55,208],[158,2.8,-13,180],null],thirdcafe:[[328,3.3,180,90],null,[299,3.3,193,180],null],foodcourt:[[335,3.9,231,90],null,[306,3.9,253,180],[300,3.1,207,0]],fifthcafe:[[492,3.1,142,90],null,[466,2.7,158,180],[462,2.7,131,0]],halalcafe:[[105,2.6,-22,90],[51,2.6,-23,270],[77,2.6,7,180],[78,2.6,-44,0]],auditorium:[[255,6,279,90],[185,6,279,270],null,null],dorm:[[338,12,354,90],null,[309,12,363,180],[304,12,340,0]],fiuroom:[null,[-621,13,96,288],null,null]},Od=[],Fd={};for(let[e,t]of Object.entries(zd))Fd[e]=t.map((i,r)=>i?Od.push([e,r,...i])-1:-1);if(Od.length>36)throw Error("Too many window projections");var bx=[-1,-1,-1,-1];function Sx(e){return Fd[e]||bx}var Ex="./models/outlooks.webp";function Tx(e,t){if(!t)return null;let{x:i,y:r,z:a,origin:n,step:s}=t,o=zd[e],l=o?.findIndex(Boolean)??-1;return{north:({canteen:0,libservice:180}[e]??(l<0?0:o[l][3]-[90,270,180,0][l]))*Math.PI/180,center:new U(i-1,r-1,a-1).multiplyScalar(.5*s).add(new U(...n)),radius:Math.hypot(i,r,a)*.507*s}}function Dd(e){return new _t({vertexShader:`
      attribute vec4 pigment;
      flat varying float isGlass;
      void main(){
        isGlass=(int(pigment.a*255.+.5)==16&&pigment.b>=pigment.r+.035&&pigment.g>=.77)?1.:0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`flat varying float isGlass;
      void main(){
        if(isGlass${e?"<":">"}.5)discard;
        gl_FragColor=vec4(0.);
      }`,side:Lt,depthWrite:!0,colorWrite:!1,blending:Pi})}function Ud(e){let t=new va(e,e,bi);return t.minFilter=t.magFilter=Dt,new jt(e,e,{depthTexture:t,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1})}function Ax(e,t){let i=new U,r=new U,a=new U(0,1,0),n=new Ui(-1,1,1,-1,.5,256.5),s=t?null:Dd(!1),o=t?null:Dd(!0),l=null,h=null,c=0,u=new lt;return function(d){let{room:m,world:g,effects:x}=d,{model:f,scene:p}=m,y=f.solarFrame,v=g.u,_=y&&x.level>0&&v.dawn.value>.11&&v.sun.value.y>.023&&v.weather.value.z>.09,T=t?null:f.material.uniforms;if(!_){t?e.roomSun(null):T.beamColor.value.set(0,0,0);return}let A=x.level>1?1536:1024;i.copy(v.sun.value).applyAxisAngle(a,y.north),r.copy(v.sunColor.value).multiplyScalar(.77);let S=[i.x,i.y,i.z,A].join("/"),L=c!==y.stamp||S!==y.key;if(L){y.stamp=++c,y.key=S;let{radius:b,center:w}=y;n.right=n.top=b,n.left=n.bottom=-b,n.position.copy(w).addScaledVector(i,128),n.lookAt(w),n.updateProjectionMatrix(),n.updateMatrixWorld(),u.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)}if(t){e.roomSun(f,n,A,r,L);return}if(l||(l=Ud(A),h=Ud(A)),L){l.setSize(A,A),h.setSize(A,A);let b=f.group.children.at(-1),w=e.getRenderTarget(),C=p.background;b.visible=!1,p.background=null;try{p.overrideMaterial=s,e.setRenderTarget(l),e.render(p,n),p.overrideMaterial=o,e.setRenderTarget(h),e.render(p,n)}finally{e.setRenderTarget(w),p.overrideMaterial=null,p.background=C,b.visible=!0}}T.beamColor.value.copy(r),T.beamDir.value.copy(i),T.beamTexel.value.set(1/A,y.radius*2/A),T.beamMatrix.value.copy(u),T.windowDepth.value=h.depthTexture,T.wallDepth.value=l.depthTexture}}var rn,an;function Bd(){return{windows:!!an,lighting:!!rn}}function Rx(e){return Zi(e,async t=>{let i=new Image;return i.src=t,await i.decode(),i})}async function Cx(e){let t=Sx(e);if(t.every(s=>s<0))return null;an||(an=Promise.all([Ex,"./models/sunset.webp","./models/midnight.webp"].map(Rx)).catch(s=>{throw an=null,s}));let i=await an,r=document.createElement("canvas");r.width=2048,r.height=768;let a=r.getContext("2d",{alpha:!1,willReadFrequently:!0});for(let[s,o]of t.entries()){if(o<0)continue;let l=o%6*512,h=Math.floor(o/6)*256;for(let c=0;c<3;c++)a.drawImage(i[c],l,h,512,256,s*512,c*256,512,256)}let n=a.getImageData(0,0,r.width,r.height).data;return r.width=r.height=1,{pixels:new Uint8Array(n.buffer),slots:t.map((s,o)=>s>=0?o:-1)}}async function Px(e){rn||(rn=wt("./models/daylight.bin").then(u=>{let d=new DataView(u).getUint32(0,!0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(u,4,d)));return{buffer:u,start:4+d,info:m}}).catch(u=>{throw rn=null,u}));let{buffer:t,start:i,info:r}=await rn;if(!r[e])return null;let[a,n,s,o,l,...h]=r[e],c=4*n*s*o;return{pixels:new Uint8Array(t,i+a,2*c),count:c,x:n,y:s,z:o,step:l,origin:h}}async function ws(e){let[t,i]=await Promise.all([Cx(e),Px(e)]);return{view:t,grid:i,solarFrame:Tx(e,i)}}function Hd(e,t){let{grid:i,view:r}=t,a=e.material.uniforms,n=[];e.solarFrame=t.solarFrame;function s(l){return l.minFilter=l.magFilter=Rt,l.needsUpdate=!0,n.push(l),l}if(r&&(a.outsideCampus.value=s(new or(r.pixels,2048,768)),a.facades.value.set(...r.slots)),i){let{pixels:l,count:h,x:c,y:u,z:d,step:m,origin:g}=i;a.cellOrigin.value.set(...g,m),a.cellSize.value.set(c,u,d),a.transferP.value=s(new ss(l.subarray(0,h),c,u,d)),a.transferN.value=s(new ss(l.subarray(h),c,u,d))}let o=e.dispose;e.dispose=()=>{for(let l of n)l.dispose();o()}}function Vd(e,t,i){let{grid:r,view:a}=e;if(t.roomWindows(...a?.slots||[-1,-1,-1,-1]),a&&t.map(22,i(a.pixels.buffer),2048,768),r){let{pixels:n,x:s,y:o,z:l,step:h,origin:c}=r;t.radianceVolume(i(n.slice().buffer),s,o,l,h,...c)}else t.radianceVolume(0,0,0,0,1,0,0,0)}function Lx(e){let{day:t,amber:i,weather:r}=e.u,a=t.value,n=i.value**2*(1-.74*r.value.x),s=a*(1-.236*r.value.x),o=[.039+s*(.961+.012*n),.051+s*(.949-.307*n),.085+s*(.915-.484*n)],l=[a*(1-n),a*n,1-a];return{windowGain:o,blend:l}}var Ix={atrium:1.1,libservice:.91,reading:.69,hall:0,arena:.84,badminton:.56,smart:.31,lecture:.38,studio:.52,greenroom:.58,forum:.18,servicehall:.78,history:.85,auditorium:.31,fiuroom:.51,canteen:.57,foodcourt:.59,thirdcafe:.6,fifthcafe:.57,halalcafe:.58,ruide:.67,dorm:.53};function Wl(e,t,i){e.copy(t),e.position.y=-t.position.y,e.up.set(0,-1,0),t.getWorldDirection(i),i.y*=-1,e.lookAt(i.add(e.position)),e.updateMatrixWorld()}function Gd(e,t){let i=Ax(e,t),r=new It,a=new U,n=t?null:new jt(512,320,{minFilter:qt,magFilter:Rt,generateMipmaps:!0,depthBuffer:!0,stencilBuffer:!1}),s=0;return function(o,l,h=!0){let c=o.effects.level,u=o.room,d=h&&c&&l.position.y>=.3?Ix[o.roomId]??.5:0,{windowGain:m,blend:g}=Lx(o.world);if(i(o),t){e.render(u.scene,l,d,m,g);return}let x=u.model.material.uniforms;x.windowGain.value.set(...m),x.skyBlend.value.set(...g),x.floorFactor.value=0,d>0&&(s!==c&&(n.setSize(c===2?832:480,c===2?512:320),s=c),Wl(r,l,a),x.floorMatrix.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),x.floorFactor.value=-1,x.floorTexture.value=null,e.setRenderTarget(n),e.render(u.scene,r),e.setRenderTarget(null),x.floorTexture.value=n.texture,x.floorFactor.value=d),e.render(u.scene,l)}}var Ea=39.179645*Math.PI/180,Dx=117.11819,{sin:mi,cos:Zt,acos:Ux,PI:bs}=Math,kx=bs*2,nn="2026-09-23",ql=8.75;function Ss(e){if(!/^(?:19|20)\d\d-\d\d-\d\d$/.test(e||""))return!1;let t=Date.parse(e+"T12:00:00Z");return Number.isFinite(t)&&new Date(t).toISOString().slice(0,10)===e}function Wd(){let e=new Date(Date.now()+288e5);return[e.toISOString().slice(0,10),e.getUTCHours()+e.getUTCMinutes()/60]}function si(e){let t=(Math.round(e*60)+1440)%1440;return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}function Xl(e,t){let i=Number(t.slice(0,4)),r=Date.UTC(i,0,1),a=(Date.UTC(i+1,0,1)-r)/864e5,n=(Date.parse(t+"T00:00:00Z")-r)/864e5,s=(n+e/24-.5)*kx/a,o=229.18*(75e-6+.001868*Zt(s)-.032077*mi(s)-.014615*Zt(2*s)-.040849*mi(2*s)),l=.006918-.399912*Zt(s)+.070257*mi(s)-.006758*Zt(2*s)+907e-6*mi(2*s)-.002697*Zt(3*s)+.00148*mi(3*s),h=12-(4*(Dx-120)+o)/60;return{d:l,noon:h,day:(n+1)*365/a}}function sn(e,t=nn){let{d:i,noon:r}=Xl(e,t),a=(e-r)*bs/12;return new U(-mi(a)*Zt(i),mi(Ea)*mi(i)+Zt(Ea)*Zt(i)*Zt(a),mi(Ea)*Zt(i)*Zt(a)-Zt(Ea)*mi(i)).normalize()}function on(e=nn){let{d:t,noon:i}=Xl(12,e),r=Ux((Zt(90.833*bs/180)-mi(Ea)*mi(t))/(Zt(Ea)*Zt(t)))*12/bs;return{rise:i-r,noon:i,set:i+r}}function Nx(e){let t=Xl(12,e).day,i=pi.smoothstep,r=i(t,69,99)*(1-i(t,107,145)),a=i(t,264,306)*(1-i(t,321,347)),n=1-i(t,70,99)+i(t,304,333),s=1-i(t,69,108)+i(t,274,333);return new vt(r,a,n,s)}function Es(){let e=()=>({value:new lt}),t=n=>({value:n}),i={weather:t(new vt(0,1,1,0)),hands:t(new vt),climate:t(new vt),sun:t(new U),dawn:t(0),day:t(1),amber:t(0),clock:t(0),zenith:t(new U),horizon:t(new U),sunColor:t(new U),skylight:t(new U),shadowTransform:e(),closeTransform:e(),shadowDepth:t(null),closeDepth:t(null),shadowSize:t(2048),nearSize:t(0),groundAO:t(null),nightMap:t(null),streetscape:t(null),formations:t(null),surfaceMap:t(null),mirrorMap:t(null),mirrorTransform:e(),mirroring:t(0),hasMirror:t(0),eyeHeight:t(0),ortho:t(0)},r=pi.smoothstep;function a(n,s=nn,o=0){let l=sn(n,s),h=n*Math.PI/6,c=n*Math.PI*2;i.hands.value.set(Math.sin(h),Math.cos(h),Math.sin(c),Math.cos(c)),i.climate.value.copy(Nx(s));let u=r(l.y,-.12,.15),d=(1-r(l.y,.06,.58))*r(l.y,-.18,.05);i.day.value=u,i.amber.value=d,i.dawn.value=r(l.y,-.053,.071),i.sun.value.copy(l.y<-.053?new U(-.7,.56,.45).normalize():l),i.sunColor.value.set(1.282,1.134,.928).lerp(new U(1.43,.577,.196),d).multiplyScalar(r(l.y,-.02,.14)),i.skylight.value.set(.058,.088,.174).lerp(new U(.387,.489,.639),u).lerp(new U(.314,.312,.399),d*.78),i.horizon.value.set(.075,.127,.23).lerp(new U(.824,.893,.955),u).lerp(new U(1,.756,.576),d*.9),i.zenith.value.set(.014,.041,.122).lerp(new U(.225,.496,.819),u).lerp(new U(.317,.426,.672),d*.77);let m=Math.min(1,Math.max(0,o||0)),g=m*m*(3-2*m);i.weather.value.set(m,1+.42*g,1-.96*g,.62*m),i.sunColor.value.multiplyScalar(1-.962*g),i.skylight.value.lerp(new U(.066,.092,.143).lerp(new U(.808,.863,.922),u),g),i.zenith.value.lerp(new U(.031,.059,.141).lerp(new U(.518,.603,.684),u),.928*g),i.horizon.value.lerp(new U(.121,.142,.211).lerp(new U(.89,.914,.936),u),g)}return a(ql),{uniforms:i,change:a}}var Ir=`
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
`;function qd(e){let t=new _t({uniforms:e,side:Xt,depthWrite:!1,vertexShader:`
   varying vec3 direction;
   void main(){
     direction=position;
     vec4 clip=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
     gl_Position=clip.xyww;
   }`,fragmentShader:Ir+`
   varying vec3 direction;
   void main(){
     vec3 color=air(normalize(direction));
     gl_FragColor=vec4(color,1.);
   }`}),i=new St(new Gc(1500,36,18),t);return i.frustumCulled=!1,i.renderOrder=500,i}async function Dr(e){return Zi(e,async t=>{let i=new Image;return i.src=t,await i.decode(),i})}async function Xd(e){let t="./models/"+e,[i,r,a]=await Promise.all([wt(t+".bin"),wt(t+".rgb"),e==="campus"?_s(e):Dr(t+".webp")]),n=new DataView(i).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,n-4))),o=s.info.reduce((l,h)=>l+h[0],0);if(!(e==="campus"&&dt?.spatial)&&r.byteLength!==o*3)throw Error("Lightmap mismatch");return{data:i,rgb:r,atlas:a,meta:s,offset:n}}async function jd(e){let t=wt("./models/engine.wasm").then(J=>WebAssembly.instantiate(J,{})),[i,r,a,n,s,o,l,h,c,u,d,m,g,x]=await Promise.all([t,Xd("campus"),wt("./models/trees.f32"),wt("./models/citytrees.f32"),_s("soil"),Dr("./models/crowns.webp"),Dr("./models/night.webp"),wt("./models/branches.bin"),Dr("./models/sprays.webp"),Dr("./models/winter.webp"),Dr("./models/skyline.webp"),Dr("./models/clouds.webp"),wt("./models/campus-lamps.f32"),Gl(),ys()]),f=i.instance.exports,p=Number(f.__heap_base.value),y=0,v=J=>{let ve=p;if(p+=Math.ceil(J/16)*16,p>y){let Le=f.memory.buffer.byteLength;y=Math.ceil((p+524288)/65536)*65536,y>Le?f.memory.grow((y-Le)/65536):y=Le}return ve},_=J=>{let ve=v(J.byteLength);return new Uint8Array(f.memory.buffer,ve,J.byteLength).set(new Uint8Array(J)),ve},T=document.createElement("canvas"),A=T.getContext("2d",{willReadFrequently:!0});function S(J,ve,Le=0){if(ve.pixels){let K=v(ve.capacity||ve.pixels.length);ve.upgrade?.(({w:j,h:xe,pixels:se})=>{new Uint8Array(f.memory.buffer,K,se.length).set(se),f.map(J,K,j,xe)}),new Uint8Array(f.memory.buffer,K,ve.pixels.length).set(ve.pixels),f.map(J,K,ve.w,ve.h);return}let Fe=T.width=ve.width>>Le,R=T.height=ve.height>>Le;A.imageSmoothingQuality="high",A.drawImage(ve,0,0,Fe,R);let M=A.getImageData(0,0,Fe,R).data,k=J>=14&&J<20,Y=v(k?Fe*R:Fe*R*4);if(k){let K=new Uint8Array(f.memory.buffer,Y,Fe*R);for(let j=0;j<K.length;j++)K[j]=M[j*4]}else new Uint8Array(f.memory.buffer,Y,Fe*R*4).set(M);f.map(J,Y,Fe,R),T.width=1,T.height=1}function L(J,ve=!1){let{data:Le,rgb:Fe,atlas:R,meta:M,offset:k}=J;S(ve?8:0,R);let Y=_(Le),K=_(Fe),j=[],xe=Math.max(...M.info.map(Ie=>Ie[0])),se=k,be=0,Se=new U,te=!ve&&dt?.spatial;if(te){let Ie=M.info.map(()=>v(48)),I=v(dt.slots*dt.slotBytes);dt.attach(({rows:he,mesh:oe,colors:_e},re)=>{let $=oe.length+_e.length;if(re>=dt.slots||re>=0&&$>dt.slotBytes)throw Error("Invalid area size");let ye=re<0?v($):I+re*dt.slotBytes,De=ye+oe.length;new Uint8Array(f.memory.buffer,ye,oe.length).set(oe),new Uint8Array(f.memory.buffer,De,_e.length).set(_e);for(let{id:pt,shape:rt,paint:Ht,v:Vt,i:ei}of he){let[,,Ai,pn]=M.info[pt],Aa=Ie[pt],kr=Ai?0:v(ei*4);f.setup(Aa,ye+rt,Vt,De+Ht,ei,kr);let Nr=new Li,pr=new Float32Array(oe.buffer,rt,3*Vt);for(let Ra=0;Ra<pr.length;Ra+=3)Nr.expandByPoint(Se.fromArray(pr,Ra));let{center:fn,radius:mn}=Nr.getBoundingSphere(new Rr);j[pt]={origin:Aa,box:Nr,limit:Ai||0,key:pn,center:fn,radius:mn}}},({ids:he})=>{for(let oe of he)j[oe]=null})}let fe=0;if(!te)for(let[Ie,I,he,oe]of M.info){let _e=v(48),re=he||ve?0:v(I*4),$=fe++,ye=se,De=be,pt=Ie*24+I*4,rt=()=>{f.setup(_e,Y+ye,Ie,K+De,I,re);let Ht=new Li,Vt=new Float32Array(Le,ye,3*Ie);for(let Ai=0;Ai<Vt.length;Ai+=3)Ht.expandByPoint(Se.fromArray(Vt,Ai));let ei=Ht.getBoundingSphere(new Rr);j[$]={origin:_e,box:Ht,limit:he||0,key:oe,center:ei.center,radius:ei.radius}};(ve||!dt?.stream?.defer($,()=>{new Uint8Array(f.memory.buffer,Y+ye,pt).set(new Uint8Array(Le,ye,pt)),new Uint8Array(f.memory.buffer,K+De,Ie*3).set(new Uint8Array(Fe,De,Ie*3)),rt()}))&&rt(),se+=pt,be+=Ie*3}if(se!==Le.byteLength)throw Error("Model size mismatch");let ke=Hl(M.signs),Re=_(ke.mask.buffer),me=M.signs.map((Ie,I)=>{let{x:he,y:oe,w:_e,h:re}=ke.rects[I],$=parseInt(Ie.color.slice(1),16),ye=($>>16)+($&65280)+(($&255)<<16);return[Re+he+oe*ke.width,_e,re,ke.width,ye,...Ie.center,Math.cos(Ie.angle),Math.sin(Ie.angle),...Ie.size]});return{chunks:j,signs:me,scratch:v(16*xe),indoors:ve,dispose(){}}}let b=vd(f,v),w=v(48),C=v(124),O=L(r);S(1,s),S(9,l,1),S(20,d),S(21,m),Nd(x,f,_);let F=_(g);for(let J=0;J<6;J++)S(2+J,o,J);for(let J=0;J<6;J++)S(14+J,u,J);f.dendrology(_(h));for(let J=0;J<4;J++)S(10+J,c,J);let B=[a,n].map(J=>[_(J),J.byteLength/20]),{uniforms:q,change:D}=Es(),X=!1,V=!1,Q=!1,ne=1,ue=new Ui(-825,825,825,-825,.3,2800),Ne=new Ui(-82,82,82,-82,.3,2800),le=new U,H=new U,ee=new It,ce=new U,pe=new ga,we=new lt,Z=2304,Ae=v(4*Z*Z),We=v(4*1920*1920),P=p;async function ct(J,ve){let[Le,Fe,R]=await Promise.all([Mn(J),Xd("room-"+J),ws(J)]);return{activate(){p=P,Vd(R,f,_);let M=L(Fe,!0);return M.exposure=ve,M.end=p,M.solarFrame=R.solarFrame,{views:Le.views,model:M,scene:M}}}}function Je(J,ve){let Le=new Float32Array(f.memory.buffer,C,31);for(let[Fe,R]of["sun","sunColor","skylight","zenith","horizon"].entries())q[R].value.toArray(Le,Fe*3);Le.set([q.day.value,q.dawn.value,q.amber.value,ve],15),q.climate.value.toArray(Le,19),q.hands.value.toArray(Le,23),q.weather.value.toArray(Le,27),f.atmosphere(C,J)}function Ze(J,ve,Le,Fe,R){let M=J.indoors,k=!!(R&4),Y=!!ve.isOrthographicCamera;ve.updateMatrixWorld(),we.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),pe.setFromProjectionMatrix(we);let K=new Float32Array(f.memory.buffer,w,12);ve.position.toArray(K);for(let te=0;te<3;te++)ce.setFromMatrixColumn(ve.matrixWorld,te),te===2&&ce.negate(),ce.toArray(K,(te+1)*3);let j=ve.projectionMatrix.elements[5]*Fe*.5,xe=k?0:v(Le*Fe*4),se=k?0:v(Le*Fe*20),be=(R&2)!==0,Se=ve.projectionMatrix.elements;f.begin(R+(Y?1:0)+(M?16:0),w,j,ve.near,Le,Fe,J.scratch,se,xe,R&32?We:Ae,(Y?Se[12]:-Se[8])*.5,(Y?-Se[13]:Se[9])*.5);for(let te of J.chunks){if(!te)continue;let{origin:fe,box:ke,limit:Re,center:me,radius:Ie}=te;Re&&(R&32?le.distanceTo(me)>Re+Ie:k||be&&ve.position.y>35||ve.position.distanceTo(me)>(be?.52:1)*Re+Ie)||!M&&!pe.intersectsBox(ke)||f.draw(fe,be&&ve.position.y>42?1:0)}if(!M&&!k&&b.draw(),k||f.resolve(),!M)for(let te=0;te<B.length;te++)f.grove(...B[te]);if(!k&&!Y&&!be&&(M||ve.position.y<177))for(let te of J.signs)f.label(...te);return xe}let Ce=e.getContext("2d",{alpha:!1});function gt(J){let ve=e.width,Le=e.height,Fe=new Uint8ClampedArray(f.memory.buffer,J,ve*Le*4);Ce.putImageData(new ImageData(Fe,ve,Le),0,0)}function Pe(J,ve,Le,Fe=0,R=!1){let M=e.width,k=e.height;if(Q=!1,p=P,Je(1,Fe),X||(q.day.value>.05?(ue.position.copy(q.sun.value).multiplyScalar(1350),ue.lookAt(0,0,0),Ze(O,ue,Z,Z,4)):f.disableShadows(),X=!0,V=!1),ne>0&&J.isPerspectiveCamera&&J.position.y<112&&q.day.value>.05){if(!R&&(J.getWorldDirection(H),H.multiplyScalar(Math.min(53,18+J.position.y*.53)).add(J.position),H.y=5,!V||H.distanceToSquared(le)>441)){le.copy(H),Ne.position.copy(le).addScaledVector(q.sun.value,1350),Ne.lookAt(le);let K=ne===2?1920:1440;Ze(O,Ne,K,K,36),V=!0}}else V&&(f.dropClose(),V=!1);if(Le&&J.isPerspectiveCamera&&J.position.y<276){ee.copy(J),ee.position.y=.064-J.position.y,ee.up.set(0,-1,0),J.getWorldDirection(ce),ce.y*=-1,ce.add(ee.position),ee.lookAt(ce);let K=Math.min(1,548/M,414/k),j=Math.round(M*K),xe=Math.round(k*K),se=Ze(O,ee,j,xe,8);f.reflectedImage(se),p=se+j*xe*4+16-j*xe*4%16}else f.reflectedImage(0);let Y=Ze(O,J,M,k,R?2:0);ne&&!R&&q.day.value<.963&&J.isPerspectiveCamera&&(f.bulbs(F,g.byteLength/16),f.nightGlow()),gt(Y)}return{world:{live:b,render:Pe,detailsChanged(){V=!1},setQuality(J){ne=J,V=Q=!1,f.dropClose()},setHour(J,ve,Le){D(J,ve,Le),X=!1},u:q,model:O},renderer:{setSize(J,ve){e.width=J,e.height=ve},roomSun(J,ve,Le,Fe,R){if(!J){f.sunAperture(0,0,0);return}(R||!Q)&&(X=!1,V=!1,Ze(J,ve,Le,Le,4),Ze(J,ve,Le,Le,36),Q=!0),f.sunAperture(Fe.x,Fe.y,Fe.z)},render(J,ve,Le=0,Fe=[1,1,1],R=[1,0,0]){if(f.indoorDaylight(...Fe,...R),p=J.end,Je(J.exposure,0),f.reflectedImage(0),f.floorFactor(Le),Le>0){Wl(ee,ve,ce);let M=Math.min(1,(ne===2?642:438)/e.width,(ne===2?452:346)/e.height),k=Math.max(4,Math.round(e.width*M)),Y=Math.max(4,Math.round(e.height*M)),K=Ze(J,ee,k,Y,8);f.reflectedImage(K),p=K+Math.ceil(k*Y*.25)*16}gt(Ze(J,ve,e.width,e.height,0))},getBytes(){return f.memory.buffer.byteLength}},loadRoom:ct}}function Yd(e){return Array.isArray(e[0])?e:e.map(t=>[t%2800*.5-720,Math.floor(t/2800)*.5-560])}function Kd(e){let t=[0];for(let i=1;i<e.length;i++){let[r,a]=e[i],[n,s]=e[i-1];t.push(t[i-1]+Math.hypot(r-n,a-s))}return{arc:t,length:t.at(-1)}}var Jd=e=>Math.max(1,Math.round(e/75)),cr=e=>e>=1e3?(e/1e3).toFixed(2)+" \u516C\u91CC":Math.round(e)+" \u7C73";var Zd=180/Math.PI;function $d(e,[t,i]){return Il(e).map(([,a,n,s,o])=>({x:n,z:s,name:/门$/.test(a)?a:a+"\u5165\u53E3",dist:Math.hypot(n-t,s-i),front:(i-s)*Math.cos(o)-(t-n)*Math.sin(o)})).filter(a=>a.front>=-2.8&&a.dist<=32).sort((a,n)=>a.dist-n.dist)[0]}function Qd(e){let t=[];for(let i of e.arc.slice(1,-1)){if(i<3||e.length-i<4)continue;let[r,a]=e.at(i),[n,s]=e.at(i-8),[o,l]=e.at(i+8),h=Math.atan2((r-n)*(l-a)-(a-s)*(o-r),(r-n)*(o-r)+(a-s)*(l-a))*Zd;if(Math.abs(h)<29)continue;let c=t.at(-1);c&&i-c.at<9?Math.abs(h)>Math.abs(c.angle)&&Object.assign(c,{angle:h,at:i}):t.push({at:i,angle:h})}return t}function eu(e,t,i){let r;for(let a=1;a<e.points.length;a++){let[n,s]=e.points[a-1],o=e.points[a][0]-n,l=e.points[a][1]-s,h=Math.max(0,Math.min(1,((t.x-n)*o+(t.z-s)*l)/(o*o+l*l||1))),c=Math.hypot(t.x-n-h*o,t.z-s-h*l),u=e.arc[a-1]+h*(e.arc[a]-e.arc[a-1]),d=c+Math.min(4,Math.abs(u-i)*.025);(!r||d<r.score)&&(r={score:d,gap:c,at:u})}return r}function zx(e){if(e.offPath)return["return","\u5DF2\u504F\u79BB\u8DEF\u7EBF","\u8DDD\u6B65\u9053 "+cr(e.gap)];if(e.s>=e.path.length)return["arrive","\u5DF2\u5230\u8FBE",e.entry?.name||e.place.name+"\u9644\u8FD1"];if(e.hand){let[i,r]=e.path.at(e.s+5),a=e.nav.s,n=Math.atan2(a.x-i,a.z-r)-a.az/Zd;if(Math.cos(n)<-.14)return["return","\u8BF7\u8F6C\u8EAB","\u6CBF\u7BAD\u5934\u7EE7\u7EED"]}let t=e.turns.find(i=>i.at>e.s-.8);if(t){let i=t.at-e.s,r=t.angle>0?"\u53F3\u8F6C":"\u5DE6\u8F6C";return[i>28?"straight":t.angle>0?"right":"left",i>28?"\u76F4\u884C "+cr(i):i<3?"\u73B0\u5728"+r:cr(i)+"\u540E"+r,i>28?"\u524D\u65B9"+r:"\u6CBF\u5730\u9762\u7BAD\u5934\u884C\u8FDB"]}return["straight","\u76F4\u884C "+cr(e.path.length-e.s),e.entry?.name||e.place.name+"\u9644\u8FD1"]}function tu(e){let[t,i,r]=zx(e),a=[t,i,r,e.hand,e.nav.third].join("/");if(e.signKey===a)return;e.signKey=a;let n=e.sign;n.dataset.direction=t,n.querySelector("strong").textContent=i,n.querySelector("small").textContent=r,n.querySelector("[data-mode]").textContent=e.hand?e.offPath?"\u56DE\u5230\u8DEF\u7EBF":"\u7EE7\u7EED\u5BFC\u89C8":"\u81EA\u5DF1\u8D70",n.querySelector("[data-chase]").textContent=e.nav.third?"\u7B2C\u4E00\u4EBA\u79F0":"\u7B2C\u4E09\u4EBA\u79F0",n.querySelector("[data-room]").hidden=!(e.s>=e.path.length&&!e.offPath&&e.place.id!==91&&e.place.rooms?.some(s=>e.ui.available.has(s)))}function iu(e){let t=document.createElement("section");t.className="roadCue glass",t.setAttribute("aria-label","\u6A21\u62DF\u6B65\u884C\u6307\u5F15"),t.innerHTML=`<div class="cueMain"><svg viewBox="0 0 36 36" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.4">
   <path class="straight" d="M18 30V6M8 16 18 6l10 10"/>
   <path class="corner" d="M8 30V19q0-7 7-7h14M21 4l8 8-8 8"/>
   <path class="return" d="M27 30V15a9 9 0 0 0-18 0v8M3 17l6 6 6-6"/>
   <path class="arrive" d="M6 18l8 8L30 9"/>
  </svg><div><strong></strong><small></small></div></div>
  <div class="cueTools"><button data-mode></button><button data-chase></button><button data-room hidden>\u8FDB\u5165\u5BA4\u5185</button></div>`,t.querySelector("[data-mode]").onclick=a=>e.hand?e.resumeRoute(!0):e.takeOver(a),t.querySelector("[data-chase]").onclick=()=>e.ui.switchCamera();let i=t.querySelector("[data-room]");return(e.place.rooms||[]).filter(a=>e.ui.available.has(a)).length>1&&(i.textContent="\u9009\u62E9\u5BA4\u5185",i.setAttribute("aria-controls","sameBuilding"),i.setAttribute("aria-expanded","false")),i.onclick=()=>e.ui.chooseRoomAt(i,e.place.id,a=>e.enter(a)),document.body.append(t),e.signKey=null,t}function ru(e,t){if(!(e.offPath||e.s>=e.path.length))for(let i=Math.ceil((e.s+1.55)/4.8)*4.8;i<Math.min(e.path.length-.6,e.s+42);i+=4.8){let[r,a]=e.path.at(i),[n,s]=e.path.at(i-.72),[o,l]=e.path.at(i+.72),h=Math.atan2(n-o,l-s);if(!ni(r,a))continue;let c=e.turns.some(u=>Math.abs(u.at-i)<2.5);for(let u of[-1,1]){let d=c?.345:.275;t.frame(r+u*d*Math.cos(h),a+u*d*Math.sin(h),h-u*.81),t.box(0,.163,0,c?1.16:.96,.027,.324,16121087,12,0,0,248),t.box(0,.186,0,c?1.095:.9,.023,.21,c?15763236:423653,12,0,0,254)}}}function au(e){if(e.place.id!==91||!e.ui.available.has("atrium"))return null;let t=document.createElement("div");t.className="atriumRow",t.innerHTML='<span class="atriumIcon">'+de("Box",16)+'</span><span class="atriumLabel">\u56FE\u4E66\u9986\u4E2D\u5EAD</span><span class="atriumStatus"></span><button type="button" data-act="stop-atrium">\u505C\u6B62\u9884\u8F7D</button><button type="button" data-act="enter-atrium" hidden>\u8FDB\u5165\u4E2D\u5EAD'+de("ChevronRight",14)+"</button>",e.tray.append(t);let i=t.querySelector(".atriumStatus"),r=t.querySelector('[data-act="stop-atrium"]'),a=t.querySelector('[data-act="enter-atrium"]'),n=!1,s;function o(h,c){s=t.dataset.state=h,i.textContent=h==="ready"?"\u5DF2\u5C31\u7EEA":h==="loading"?"\u9884\u8F7D "+c+"%":h==="waiting"?"\u7B49\u5F85\u9884\u8F7D":"\u6309\u9700\u52A0\u8F7D",r.hidden=n||h==="ready"||h==="manual",a.hidden=!n}function l(){$t(),o("manual")}return r.onclick=l,a.onclick=()=>{!n||!e.active||!e.walking||e.enter("atrium")},lh(()=>e.ui.minimapReady,Bd,o),{arrive(h){n!==h&&(n=h,a.hidden=!n,r.hidden=n||s==="ready"||s==="manual")},cancel:l,leave(h){$t(h&&(n||s==="ready")),t.remove()}}}var Ts=(e,t)=>pi.euclideanModulo(e-t+180,360)-180;function Ox(e){let{arc:t,length:i}=Kd(e);function r(s){if(s<=0)return e[0];if(s>=i)return e.at(-1);let o=0,l=t.length-1;for(;l-o>1;){let d=o+l>>1;t[d]>s?l=d:o=d}let h=e[o],c=e[l],u=(s-t[o])/(t[l]-t[o]);return[h[0]+(c[0]-h[0])*u,h[1]+(c[1]-h[1])*u]}function a(s,o){let[l,h]=r(s),[c,u]=r(s-2.8),[d,m]=r(s+.8),[g,x]=r(s+5.7),[f,p]=r(s+11.3),y=.21*(d-c)+.45*(g-l)+.34*(f-l),v=.21*(m-u)+.45*(x-h)+.34*(p-h);if(o&&i-s<7){let _=3*(1-(i-s)/7)**2/Math.max(.8,Math.hypot(o.x-l,o.z-h));y+=(o.x-l)*_,v+=(o.z-h)*_}return{x:l,z:h,az:Math.atan2(-y,-v)*180/Math.PI}}function n(s){let o=e.map(f=>f[0]),l=e.map(f=>f[1]),h=Math.min(...o),c=Math.max(...o),u=Math.min(...l),d=Math.max(...l),m=c-h,g=d-u,x=Math.max(138,(m+52)/(.68*s),(g+52)/.455);return{x:(h+c)/2,y:3,z:(u+d)/2+Math.min(x*.025,g*.25),tilt:69,az:0,d:x,ox:0,oy:s<.89?-.061:-.026}}return{points:e,length:i,at:r,arc:t,gaze:a,framing:n}}var jl=[105,106,107,108];function ou(e){return!!e&&![123,124,125,126].includes(e.id)}function nu(e,t){let i=e==="start"?"\u51FA\u53D1\u5730":"\u76EE\u7684\u5730";return'<button class="endpoint" data-act="'+e+'" name="'+e+'" aria-label="\u9009\u62E9'+i+"\uFF0C\u5F53\u524D\u4E3A"+t.name+'" aria-haspopup="dialog" title="'+i+" \xB7 "+t.name+'"><span class="routeDot"></span><span class="routePlace">'+t.name+"</span>"+de("ChevronDown",15)+"</button>"}function Fx(e,t){return'<header class="endpoints">'+nu("start",e)+'<button class="swap" data-act="swap" aria-label="\u4EA4\u6362\u8D77\u70B9\u548C\u7EC8\u70B9" title="\u4EA4\u6362\u8D77\u70B9\u548C\u7EC8\u70B9">'+de("ArrowRightLeft",18)+"</button>"+nu("end",t)+'<button data-act="return" aria-label="\u8FD4\u56DE\u5730\u70B9">'+de("X",18)+"</button></header>"}function Bx(e,t,i,r){let a=e==="start"?"\u9009\u62E9\u51FA\u53D1\u5730":"\u9009\u62E9\u76EE\u7684\u5730",n=document.createElement("dialog");n.className="stopPicker",n.setAttribute("aria-label",a),n.innerHTML="<header><h2>"+a+'</h2><button data-dismiss class="close" aria-label="\u5173\u95ED">'+de("X",16)+'</button></header><label class="stopSearch">'+de("Search",18)+'<input autofocus type="search" placeholder="\u641C\u7D22\u697C\u53F7\u3001\u7B80\u79F0\u6216\u5730\u70B9\u540D\u79F0" maxlength="60"></label><div class="quickGates">'+jl.filter(g=>g!==t).map(g=>'<button data-stop="'+g+'">'+tt(g).name+"</button>").join("")+'</div><div class="stopChoices"></div>';let s=n.querySelector("input"),o=n.querySelector(".stopChoices"),l=n.querySelector(".quickGates"),h=[91,109,18,112,111,95,96,77,80,45],c=new Map(h.map((g,x)=>[g,x-90])),u=hr.filter(g=>!jl.includes(g.id)).sort((g,x)=>(c.get(g.id)??g.id)-(c.get(x.id)??x.id)),d=()=>{let g=s.value.trim(),x=(g?Ja(g):u).filter(f=>ou(f)&&f.id!==t);l.hidden=!!g,o.innerHTML=x.map(f=>Lr(f).replace("data-place=","data-stop=")).join("")||'<p class="empty">\u6CA1\u6709\u627E\u5230\u5176\u4ED6\u53EF\u6E38\u89C8\u5730\u70B9</p>';for(let f of n.querySelectorAll("[data-stop]"))f.setAttribute("aria-current",String(+f.dataset.stop===i));o.scrollTop=0},m=g=>{n.close(),g&&g!==t&&g!==i&&r(g)};return n.addEventListener("click",g=>{let x=g.target.closest("button");if(x?.dataset.stop)return m(+x.dataset.stop);if(x?.hasAttribute("data-dismiss"))return m();if(g.target===n){let f=n.getBoundingClientRect();(g.clientX<f.left||g.clientX>f.right||g.clientY<f.top||g.clientY>f.bottom)&&m()}}),n.addEventListener("keydown",g=>{if(g.stopPropagation(),!g.isComposing){if(g.key==="Escape")return g.preventDefault(),m();if(g.key==="Enter"&&g.target===s){g.preventDefault();let x=o.querySelector("button");x&&m(+x.dataset.stop)}else if(g.key==="ArrowDown"||g.key==="ArrowUp"){g.preventDefault();let x=[...o.querySelectorAll("button")],f=x.indexOf(g.target);g.key==="ArrowDown"?x[f+1]?.focus():f>0?x[f-1].focus():s.focus()}}}),s.addEventListener("input",d),n.addEventListener("close",()=>n.remove(),{once:!0}),d(),document.body.append(n),n.showModal(),n}var Hx="http://www.w3.org/2000/svg",As,Ur=new U;function su(e,t,i,r=.35){return Ur.set(e,r,t).project(i),!(Ur.z>=-1&&Ur.z<=1)||Math.abs(Ur.x)>1.56||Math.abs(Ur.y)>1.56?null:[Math.round((Ur.x+1)*innerWidth*.5),Math.round((1-Ur.y)*innerHeight*.5)]}async function Vx(){if(!As){let e=await wt("./models/paths.bin");As=JSON.parse(new TextDecoder().decode(e))}return As}function ln(e){return ou(e)}var lu=class{constructor(e){this.ui=e,this.nav=e.nav,this.ready=0,this.layer=document.createElementNS(Hx,"svg"),this.layer.setAttribute("aria-hidden","true"),this.layer.classList.add("routeLine"),this.layer.innerHTML=`<g stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path stroke="#f4faff" stroke-width="7.8" opacity=".82"/>
      <path stroke="#2367df" stroke-width="4.5" stroke-dasharray="3 8"/>
      <path stroke="#164b9b" stroke-width="11.5" opacity=".25"/>
      <path stroke="#f8fbff" stroke-width="9.5"/>
      <path stroke="#1d67ec" stroke-width="6"/>
      <path stroke="#b9e1ff" stroke-width="3" stroke-dasharray="3 28"/>
     </g><circle r="8" fill="#00886f" stroke="white" stroke-width="3"/>
     <circle r="9" fill="#2263e0" stroke="white" stroke-width="3"/>`,document.getElementById("view").after(this.layer),this.strokes=[...this.layer.querySelectorAll("path")],this.pins=[...this.layer.querySelectorAll("circle")],this.tray=document.createElement("section"),this.tray.className="routeTray",this.tray.setAttribute("aria-label","\u6A21\u62DF\u6B65\u884C\u8DEF\u7EBF"),document.body.append(this.tray),this.tray.onclick=t=>{let i=t.target.closest("button")?.dataset?.act;if(i==="return"&&this.close(!0),i==="swap"&&this.choose(this.place.id,this.origin),i==="start"||i==="end"){let r=i==="start";this.picker=Bx(i,r?this.place.id:this.origin,r?this.origin:this.place.id,a=>{this.active&&(r?this.choose(a,this.place.id):this.choose(this.origin,a))})}i==="play"&&this.follow(),i==="back"&&this.overview(),i==="pause"&&this.play(!this.playing),i==="speed"&&(this.speed={1:2,2:6,6:12,12:1}[this.speed]||1,t.target.textContent=this.speed+"\xD7"),i==="center"&&this.frame()},this.tray.oninput=t=>{if(t.target.name!=="distance")return;let i=t.target.valueAsNumber;this.hand&&this.resumeRoute(!1),this.seek(this.path.length-i<Number(t.target.step)?this.path.length:i),this.play(!1)},this.layer.style.display="none",this.tray.hidden=!0,document.addEventListener("visibilitychange",()=>{document.hidden&&(this.playing&&this.play(!1),this.door?this.door.cancel():$t())}),addEventListener("pagehide",()=>$t())}async open(e,t=null){this.ui.cancelPending();let i=++this.ready;try{let r=await Vx();if(i!==this.ready||this.nav.mode!=="map")return;let a=jl.filter(n=>r[n]?.[e.id]?.length>1);if(!a.length){this.ui.toast("\u6682\u65E0\u53EF\u7528\u7684\u6A21\u62DF\u6B65\u9053");return}this.ui.hidePanels(!1),this.place=e,this.active=!0,this.wasTop=this.nav.top,this.hideMarkers=this.ui.markers.enabled,this.ui.markers.enabled=!1,this.speed=this.nav.comfort?1:6,this.tray.hidden=!1,document.body.classList.add("routeMode"),this.choose(t&&r[t]?.[e.id]?.length>1?t:a[0])}catch(r){if(i!==this.ready)return;this.ui.toast("\u6B65\u9053\u6570\u636E\u672A\u8F7D\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5"),console.warn(r)}}get mapLine(){return this.active&&this.walking?this.path?.points:null}choose(e,t=this.place.id){let i=As[e]?.[t];if(!i||i.length<2){this.ui.toast("\u6682\u65E0\u53EF\u7528\u7684\u6A21\u62DF\u6B65\u9053");return}this.origin=e,this.place=tt(t),this.path=Ox(Yd(i)),this.overview()}frame(){this.nav.top=!1,this.nav.go(this.path.framing(this.nav.aspect),720)}releaseWalk(){this.nav.onRoute=!1,this.sign?.remove(),this.sign=null,this.hand=this.offPath=this.nav.third=!1,this.nav.arm=null,document.body.classList.remove("manualRoute")}overview(){this.releaseWalk(),this.door?.leave(!1),this.door=null,$t(),this.walking=!1,document.body.classList.remove("followingRoute"),this.playing=!1,this.layer.style.display="",this.nav.resetInput(),this.nav.mode="map",this.nav.top=!1,this.nav.enabled=!0,this.nav.go(this.path.framing(this.nav.aspect),this.fromWalk?0:710),this.fromWalk=!1,this.tray.innerHTML=Fx(tt(this.origin),this.place)+`
    <div class="routeSummary">
      <div><b>\u7EA6 ${Jd(this.path.length)} \u5206\u949F</b>\u3000${cr(this.path.length)}<small>\u6A21\u62DF\u6B65\u884C\u8DEF\u7EBF\uFF0C\u901A\u884C\u4EE5\u73B0\u573A\u4E3A\u51C6</small></div>
      <button data-act="center" aria-label="\u67E5\u770B\u5168\u7A0B">${de("LocateFixed",18)}</button>
      <button class="routeGo" data-act="play">\u6CBF\u8DEF\u6F2B\u6E38</button>
    </div>`,this.ui.invalidate()}follow(){this.nav.onRoute=!0,this.nav.third=new URLSearchParams(location.search).has("third"),this.walking=!0,this.fromWalk=!0,this.nav.top=!1,document.body.classList.add("followingRoute"),this.layer.style.display="none",this.nav.resetInput(),this.nav.mode="guide",this.nav.enabled=!0,this.tray.innerHTML=`<header>
      <button data-act="back" aria-label="\u67E5\u770B\u5168\u7A0B">${de("ArrowLeft",18)}</button>
      <strong>${this.place.name}</strong>
      <span class="routeLeft" aria-live="off"></span>
      <button data-act="return" aria-label="\u8FD4\u56DE\u5730\u70B9">${de("X",18)}</button>
     </header>
     <div class="routeSummary">
      <button data-act="pause">\u6682\u505C</button>
      <input aria-label="\u6F2B\u6E38\u8FDB\u5EA6" name="distance" type="range" min="0" max="${this.path.length}" value="0" step=".1">
      <button data-act="speed" title="\u5207\u6362\u6F2B\u6E38\u901F\u5EA6">${this.speed}\xD7</button>
     </div>`,this.progress=this.tray.querySelector("input"),this.left=this.tray.querySelector(".routeLeft"),this.playBtn=this.tray.querySelector("[data-act=pause]"),this.entry=$d(this.place.id,this.path.points.at(-1)),this.faceDoor=!!this.entry&&rd.has(this.place.id),this.turns=Qd(this.path),this.sign=iu(this),this.door=au(this),this.seek(0),this.play(!0)}takeOver(e){!this.walking||this.hand||(this.play(!1),this.hand=!0,this.nav.resetInput(),this.nav.mode="walk",document.body.classList.add("manualRoute"),this.ui.renderHud(),this.nav.controls.beginWalk(e),this.ui.invalidate())}resumeRoute(e){this.hand=this.offPath=!1,document.body.classList.remove("manualRoute"),this.nav.resetInput(),this.nav.mode="guide",this.seek(this.s),this.play(e&&this.s<this.path.length),this.ui.renderHud(),this.ui.invalidate()}enter(e){if(!this.walking||this.offPath||this.s<this.path.length||!e)return;let{nav:t,ui:i}=this,r={...t.s},a=t.viewFov,n=t.third,s=t.arm;this.close(!0),i.walk(this.place,void 0,n),t.restore(r,a,s),i.enterRoom(e)}arrows(e){if(!(!this.walking||!this.sign)){if(this.hand){let t=eu(this.path,this.nav.s,this.s);this.gap=t.gap,this.offPath=t.gap>6,this.s=this.path.length-t.at<1.5&&t.gap<2.8?this.path.length:t.at,this.s>=this.path.length&&t.gap>=2.8&&(this.offPath=!0),this.updateProgress()}tu(this),ru(this,e)}}updateProgress(){let e=!this.offPath&&this.s>=this.path.length;this.door?.arrive(e),this.progress.value=this.s;let t=this.offPath?"\u5DF2\u504F\u79BB":e?"\u5DF2\u5230\u8FBE":"\u5269\u4F59 "+cr(this.path.length-this.s);this.left.textContent!==t&&(this.left.textContent=t)}pose(e){let t=this.path.gaze(e,this.entry||this.place),i=pi.smoothstep(e,this.path.length-7,this.path.length),r=Math.max(0,Math.min(this.entry&&this.place.id!==91?10:19,(this.place.height-3)*.85));if(this.faceDoor&&this.path.length-e<18){let a=Math.atan2(t.x-this.entry.x,t.z-this.entry.z)*180/Math.PI,n=pi.smoothstep(e,this.path.length-18,this.path.length-2);t.az+=Ts(a,t.az)*n,i=pi.smoothstep(e,this.path.length-12,this.path.length)}return{...t,y:1.73,d:0,tilt:1.8-r*i,ox:0,oy:0}}seek(e,t){this.s=e,this.updateProgress();let i=this.pose(e);if(this.nav.comfort&&t!=null){let r=this.nav.s,a=Math.min(t,.065);i.az=r.az+pi.clamp(Ts(i.az,r.az),-32*a,32*a),i.tilt=r.tilt+pi.clamp(i.tilt-r.tilt,-15*a,15*a)}this.nav.go(i,0)}play(e){if(e&&this.hand)return this.resumeRoute(!0);if(e||(this.nav.gait="idle"),e&&this.walking&&this.nav.comfort){let t=this.pose(this.s),i=this.nav.s;(this.s>=this.path.length||Math.abs(Ts(t.az,i.az))>18||Math.abs(t.tilt-i.tilt)>10)&&(this.nav.cut=!0,this.seek(this.s>=this.path.length?0:this.s))}this.walking&&(e&&this.s>=this.path.length&&this.seek(0),this.playing=e,this.playBtn.textContent=e?"\u6682\u505C":this.s>=this.path.length?"\u91CD\u64AD":"\u7EE7\u7EED",e&&(this.nav.keys.clear(),this.last=performance.now(),this.ui.invalidate()))}tick(e){if(!this.playing)return!1;let t=Math.min(.166,Math.max(0,(e-this.last)/1e3));this.last=e;let i=this.path.length,r=Math.min(i,this.s+this.speed*1.32*t);if(this.nav.third&&fs(this.nav,t,r-this.s,0),this.seek(r,t),this.s>=i){let a=this.pose(i);if(this.faceDoor&&this.nav.comfort&&(Math.abs(Ts(a.az,this.nav.s.az))>.05||Math.abs(a.tilt-this.nav.s.tilt)>.05))return!0;this.play(!1)}return!0}draw(e){if(!this.active||this.walking)return;let t=this.path,i="",r="",a=!0,n=!0;for(let s=0;s<t.points.length;s++){let o=t.points[s],l=t.points[s+1],h=l?Math.ceil(Math.hypot(l[0]-o[0],l[1]-o[1])/7):1;for(let c=0;c<h;c++){let[u,d]=o;l&&(u+=(l[0]-u)*c/h,d+=(l[1]-d)*c/h);let m=su(u,d,e);if(!m){a=!0,n=!0;continue}let g=m.join(",");i+=(a?"M":"L")+g,a=!1,e.isOrthographicCamera||wa(e.position,{x:u,y:.72,z:d})?(r+=(n?"M":"L")+g,n=!1):n=!0}}this.strokes.forEach((s,o)=>s.setAttribute("d",o<2?i:r));for(let s=0;s<2;s++){let o=su(...t.points.at(-s),e,1.2),l=this.pins[s];l.style.display=o?"":"none",o&&(l.setAttribute("cx",o[0]),l.setAttribute("cy",o[1]))}}close(e=!1){if(this.ready++,!this.active)return;this.releaseWalk(),this.door?.leave(e),this.door=null,this.picker?.close(),this.picker=null;let t=this.walking;this.walking=this.playing=this.active=!1,this.layer.style.display="none",this.tray.hidden=!0,document.body.classList.remove("routeMode","followingRoute"),this.ui.markers.enabled=this.hideMarkers,this.nav.resetInput(),this.nav.top=this.wasTop,this.nav.mode="map",this.nav.enabled=!0,t&&this.nav.go(this.path.framing(this.nav.aspect),0),e&&this.ui.select(this.place),this.ui.invalidate()}};function Kl(e){let t=Ma[e.id]||Ma[91],[i,r,a,n,s]=t;if(!ni(i,r))e:for(let l=.6;l<12;l+=.6)for(let h=0;h<6.28;h+=.35){let c=i+l*Math.sin(h),u=r+l*Math.cos(h);if(ni(c,u)){i=c,r=u;break e}}let o=Math.atan2(1.7-s,Math.hypot(a-i,n-r))*180/Math.PI;return{x:i,z:r,y:1.7,az:Math.atan2(i-a,r-n)*180/Math.PI,d:0,tilt:Math.max(-27,Math.min(5,o))}}var oi=Math.PI/180,Yt=pi.clamp,Gx=e=>e*e*e*(e*(e*6-15)+10),Yl=e=>Math.atan2(Math.sin(e*oi),Math.cos(e*oi))/oi;function Jl(e){let[t,i,r,a]=e.pose||[-29,Math.max(86,e.height*4.5),32];return{x:e.x,z:e.z,y:a??Math.max(1,e.height*.36),az:t,d:i,tilt:r}}function hu(e){let[,t,i,r,a,n,s]=e;return{x:t,y:i,z:r,az:Math.atan2(t-a,r-s)/oi,d:0,tilt:Math.atan2(i-n,Math.hypot(t-a,r-s))/oi}}var cu=class{constructor(e,t){this.canvas=e,this.invalidate=t,this.perspective=new It(44,1,1,6400),this.orthogonal=new Ui(-1,1,1,-1,1,5400),this.camera=this.perspective,this.target=new U,this.ray=new Yc,this.keys=new Set,this.pointers=new Map,this.mode="map",this.comfort=!0,this.top=!1,this.velocity=[0,0],this.s=this.home(),this.lastTime=0,this.hook()}home(){let e=innerWidth/innerHeight<.9;return{ox:0,oy:0,x:e?-99:-14,y:6,z:e?43:48,az:-29,tilt:39,d:e?862:873}}resize(){let e=this.canvas.clientWidth,t=this.canvas.clientHeight;!e||!t||(this.aspect&&Math.abs(this.aspect-e/t)>.01&&this.stopInput(),this.aspect=e/t,this.update())}get defaultFov(){return this.aspect<.9?76:66}get baseFov(){let e=this.mode==="walk"||this.mode==="roomwalk"||this.mode==="room";return this.defaultFov+(e?this.controls?.options?.fov??0:0)}update(e=0){let t=this.mode==="room"||this.mode==="roomwalk",i=this.s,r=this.camera=this.top?this.orthogonal:this.perspective,a=this.mode==="map",n=i.az*oi,s=(this.top?89.999:i.tilt)*oi,o=Math.sin(n)*Math.cos(s),l=Math.sin(s),h=Math.cos(n)*Math.cos(s);if(a?(this.target.set(i.x,i.y,i.z),r.position.copy(this.target).addScaledVector(new U(o,l,h),this.top?1750:i.d)):(r.position.set(i.x,i.y,i.z),this.target.copy(r.position).sub(new U(o,l,h))),this.top){let c=i.d*.44;Object.assign(r,{left:-c*this.aspect,right:c*this.aspect,top:c,bottom:-c})}else r.fov=a?44:this.viewFov||this.baseFov,r.aspect=this.aspect,r.near=a?Math.max(.12,r.position.y*.12):t?.035:.1,r.far=t?400:6800;if(this.recovering=!1,(this.mode==="walk"||this.mode==="guide")&&this.third?md(this,r,e):this.arm=null,r.lookAt(this.target),r.updateProjectionMatrix(),a&&(i.ox||i.oy)){let c=r.projectionMatrix.elements;this.top?(c[12]+=2*i.ox,c[13]-=2*i.oy):(c[8]-=2*i.ox,c[9]+=2*i.oy),r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}if(this.third&&this.arm>1.65&&(this.onRoute||this.portrait)){let c=r.projectionMatrix.elements;this.onRoute&&(this.aspect<1.35||innerHeight<510)&&(c[9]-=.205),this.portrait&&(c[8]+=(this.portrait===105||this.portrait===91?-1:1)*(this.aspect<.82?.31:.33),c[9]-=.1),r.projectionMatrixInverse.copy(r.projectionMatrix).invert()}r.updateMatrixWorld()}stopInput(){this.keys.clear();for(let e of this.pointers.keys())this.canvas.hasPointerCapture(e)&&this.canvas.releasePointerCapture(e);this.pointers.clear(),this.gesture=null,this.controls?.stopStick(),this.velocity=[0,0],this.gait="idle",this.stepSpeed=0,this.moving=this.turned=!1,this.invalidate()}suspendInput(){this.controls?this.controls.release():this.stopInput()}resetInput(){this.suspendInput(),this.cut=!0,this.tween=null,this.viewFov=0}look(e,t,i=!1){if(!this.enabled||this.mode==="map"||!(e||t))return;let r=(i?.3:.16)*(this.controls?.sensitivity(i)??1)*(this.comfort?.72:1),a=(this.viewFov||this.baseFov)/this.baseFov;this.tween=null,this.s.az-=e*r*a;let n=(this.controls?.options?.pitch??100)/100;this.s.tilt=Yt(this.s.tilt+t*r*a*n*(this.comfort?.66:1),-84,84),this.turned=!0,this.invalidate()}restore(e,t,i){this.s={...e},this.tween=null,this.viewFov=t,this.arm=i,this.invalidate()}go(e,t=1050,i=0){let r={...this.s},a={...r,...e};this.comfort&&this.mode==="map"&&t>0&&("az"in e||"tilt"in e)&&(this.cut=!0,t=0),a.az=r.az+Yl(a.az-r.az),matchMedia("(prefers-reduced-motion: reduce)").matches&&(t=0),t<=0?(this.s=a,this.tween=null):this.tween={from:r,to:a,t:performance.now(),ms:t,arc:i},this.invalidate()}tick(e){this.applyGesture();let t=Yt((e-this.lastTime)*.001,0,.065);if(this.lastTime=e,this.tween){let{from:o,to:l,t:h,ms:c,arc:u}=this.tween,d=Yt((e-h)/c,0,1),m=this.tween.zoom?1-(1-d)**3:Gx(d);for(let g in o)this.s[g]=o[g]+(l[g]-o[g])*m;this.mode==="map"&&(this.s.d+=Math.sin(m*Math.PI)*u),d>=1&&(this.tween=null)}let i=this.s.x,r=this.s.z,a=Number(this.keys.has("ShiftLeft"))+Number(this.keys.has("ShiftRight")),n=this.keys.size>a||this.velocity.some(Boolean);if(n){let o=(g,x)=>+(this.keys.has(g)||this.keys.has(x)),l=this.s,h=l.az*oi,c=o("ShiftLeft","ShiftRight")||this.stickRun,u=this.mode==="map",d=o("KeyD","ArrowRight")-o("KeyA","ArrowLeft")+this.velocity[0],m=o("KeyS","ArrowDown")-o("KeyW","ArrowUp")+this.velocity[1];if(this.mode==="room"||this.mode==="guide")l.az-=d*t*(this.comfort?38:56),l.tilt=Yt(l.tilt+m*t*(this.comfort?24:46),-84,84);else{let g=this.mode==="roomwalk",x=u?l.d*(this.comfort?.38:.6):this.walkSpeed(g,c,t),f=x*t/Math.max(1,Math.hypot(d,m)),p=(Math.cos(h)*d+Math.sin(h)*m)*f,y=(-Math.sin(h)*d+Math.cos(h)*m)*f;if(g)this.roomFloor?.move(l,p,y,t);else if(u)l.x+=p,l.z+=y,this.limits();else{let v=l.x,_=l.z,T=(S,L)=>this.walkable?.(S,L)!==!1&&(g||!this.third||fd(S,L,l.x,l.z)),A=Math.max(1,Math.ceil(Math.hypot(p,y)/.18));for(let S=0;S<A;S++)T(l.x+p/A,l.z)&&(l.x+=p/A),T(l.x,l.z+y/A)&&(l.z+=y/A);this.mode==="walk"&&(l.x!==v||l.z!==_)&&Qe("walk-moved")}}}else this.stepSpeed=0;this.mode==="walk"&&this.third&&fs(this,t,this.s.x-i,this.s.z-r),this.update(t);let s=!!(this.recovering||this.tween||n||this.moving||this.turned);return this.turned=!1,s}walkSpeed(e,t,i){let r=this.controls?.options,a=(e?1.8:5.4)*(r?.walk??100)/100,n=(e?1.6:11.6)*(r?.boost??100)/100,s=t?a+n:a;return r?.softStart?(this.stepSpeed=Math.min(s,(this.stepSpeed||0)+i*(e?10:17)),this.stepSpeed):s}limits(){let e=this.s;e.x=Yt(e.x,-685,635),e.z=Yt(e.z,-549,535),e.d=Yt(e.d,12,Math.max(1800,(this.top?1670:1540)/(this.aspect||1))),e.tilt=Yt(e.tilt,7,88.5),e.y=Yt(e.y,0,42)}ground(e,t,i=0){let r=e/this.canvas.clientWidth*2-1,a=1-t/this.canvas.clientHeight*2;return this.ray.setFromCamera({x:r,y:a},this.camera),this.ray.ray.direction.y>-.026?null:this.ray.ray.intersectPlane(new Gi(new U(0,1,0),-i),new U)}pan(e,t){let i=this.s,r=i.az*oi,a=i.d*(this.top?.88:.808)/this.canvas.clientHeight;e*=a,t*=a/(this.top?1:Math.max(.28,Math.sin(i.tilt*oi))),i.x-=Math.cos(r)*e+Math.sin(r)*t,i.z-=-Math.sin(r)*e+Math.cos(r)*t,this.limits()}zoom(e,t,i,r=!0){if(this.mode!=="map"){this.viewFov=Yt((this.viewFov||this.baseFov)*e,this.comfort?48:30,this.comfort?82:89),this.turned=!0,this.invalidate();return}let a=this.tween?.zoom?this.tween.to:this.s,n={...a,d:Yt(a.d*e,12,Math.max(1800,1540/this.aspect))};if(t!=null){let s=this.ground(t,i,this.s.y),o=n.d/this.s.d;s&&Math.abs(s.x)<1e3&&Math.abs(s.z)<900&&(n.x=Yt(s.x+(this.s.x-s.x)*o,-685,635),n.z=Yt(s.z+(this.s.z-s.z)*o,-549,535))}this.go({x:n.x,z:n.z,d:n.d},r?170:0),this.tween&&(this.tween.zoom=!0)}applyGesture(){let e=this.gesture,t=e?.pending;if(!t)return;e.pending=null;let{start:i,previous:r}=e;if(Math.min(i.d,t.d)<16){e.start=e.previous=t;return}if(!e.kind){let a=Math.abs(t.d-i.d),n=Math.abs(Yl((t.a-i.a)/oi))*oi*i.d*.5,s=Math.abs(t.y-i.y);if(this.mode!=="map"){if(a<4)return;e.kind="zoom"}else{if(Math.max(a,n,s)<6)return;e.kind=a>=Math.max(n,s)?"zoom":n>s?"rotate":"tilt"}}e.kind==="zoom"?this.zoom((r.d/t.d)**(this.comfort?.78:1),i.x,i.y,!1):e.kind==="rotate"?this.s.az+=Yl((t.a-r.a)/oi):this.top||(this.s.tilt=Yt(this.s.tilt+(t.y-r.y)*(this.comfort?.12:.18),7,88.5)),e.previous=t,this.turned=!0}hook(){let e=this.canvas,t=()=>{let a=[...this.pointers.values()],[n,s]=a;return s?{d:Math.hypot(n.x-s.x,n.y-s.y),a:Math.atan2(n.y-s.y,n.x-s.x),x:(n.x+s.x)/2,y:(n.y+s.y)/2}:null},i=(a,n=null)=>{if(!(!this.enabled||this.controls?.active||this.pointers.size>=2)&&(this.onInput?.(),e.setPointerCapture(a.pointerId),this.tween=null,this.pointers.set(a.pointerId,{x:a.clientX,y:a.clientY,x0:a.clientX,y0:a.clientY,marker:n,rot:a.button===2||a.shiftKey||a.ctrlKey}),this.moving=!1,this.pointers.size>1)){for(let o of this.pointers.values())o.pinch=!0;let s=t();this.gesture={start:s,previous:s}}};document.getElementById("marks")?.addEventListener("pointerdown",a=>{let n=a.target.closest("button[data-place]");n&&this.mode==="map"&&a.pointerType==="touch"&&(a.preventDefault(),i(a,n))}),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>i(a)),e.addEventListener("pointermove",a=>{let n=this.pointers.get(a.pointerId);if(!n||!this.enabled)return;let s=a.clientX,o=a.clientY,l=s-n.x,h=o-n.y;!n.pinch&&!this.moving&&Math.hypot(s-n.x0,o-n.y0)<(this.mode==="map"?4:2)||(this.moving=!0,n.x=s,n.y=o,this.gesture?this.gesture.pending=t():this.mode!=="map"?this.look(l,h,a.pointerType!=="mouse"):n.rot?(this.s.az+=l*(this.comfort?.17:.275),this.s.tilt=Yt(this.s.tilt+h*(this.comfort?.13:.23),7,88.5)):this.pan(l,h),this.invalidate())});let r=a=>{let n=this.pointers.get(a.pointerId);n&&this.gesture&&(a.type==="pointerup"&&this.applyGesture(),this.gesture=null),n&&(this.pointers.delete(a.pointerId),!n.pinch&&!this.moving&&!n.rot&&a.type==="pointerup"&&(n.marker?n.marker.click():this.mode==="map"?this.onPick?.(n.x,n.y):a.pointerType==="mouse"&&a.button===0&&this.controls?.start(a)),this.pointers.size||(this.moving=!1),this.invalidate())};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r),e.addEventListener("wheel",a=>{this.enabled&&(a.preventDefault(),this.onInput?.(),this.zoom(Math.exp(Yt(a.deltaY*(a.deltaMode===1?.037:.0015),-.65,.65)*(this.comfort?.54:1)),a.clientX,a.clientY))},{passive:!1}),addEventListener("keydown",a=>{a.defaultPrevented||a.isComposing||a.repeat||!this.enabled||document.querySelector("dialog[open]")||a.target.closest("input,textarea,dialog,select")||a.metaKey||a.ctrlKey||a.altKey||["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowLeft","ArrowRight","ArrowDown","ShiftLeft","ShiftRight"].includes(a.code)&&(a.code.startsWith("Shift")||(a.preventDefault(),this.onInput?.(),this.tween=null),this.mode==="room"&&["KeyW","KeyS","KeyA","KeyD"].includes(a.code)&&this.onRoomWalk?.(a),this.keys.add(a.code),this.invalidate())}),addEventListener("keyup",a=>this.keys.delete(a.code)),addEventListener("blur",()=>this.suspendInput()),addEventListener("pagehide",()=>this.suspendInput()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.suspendInput()})}};function du(){let e,t,i,r,a,n,s,o,l=.27;function h(){if(!e)return;let g=e.currentTime;t.gain.setTargetAtTime(n?0:l*.62,g,.11),i.gain.setTargetAtTime(s==="snow"?.33:.5,g,.5),r.gain.setTargetAtTime(s==="rain"?.155:0,g,.55)}function c(g,x){let f=e.createBufferSource(),p=e.createBiquadFilter(),y=e.createGain(),v=e.createBuffer(1,e.sampleRate*4,e.sampleRate),_=v.getChannelData(0);for(let T=0;T<_.length;T++)_[T]=Math.random()*2-1;return f.buffer=v,f.loop=!0,p.type=g,p.frequency.value=x,p.Q.value=.48,y.gain.value=0,f.connect(p).connect(y).connect(t),f.start(),y}function u(){if(!e||n||(a=setTimeout(u,5300+Math.random()*7400),s==="snow"||s==="rain"||o<5.5||o>19.2||l===0))return;let g=e.currentTime+.04;for(let x=0;x<2;x++){let f=g+x*.18,p=e.createOscillator(),y=e.createGain();p.frequency.setValueAtTime(1900+Math.random()*250,f),p.frequency.exponentialRampToValueAtTime(3550+Math.random()*370,f+.04),p.frequency.exponentialRampToValueAtTime(2460,f+.112),y.gain.setValueAtTime(0,f),y.gain.linearRampToValueAtTime(.042,f+.023),y.gain.exponentialRampToValueAtTime(1e-4,f+.14),p.connect(y).connect(t),p.start(f),p.stop(f+.15)}}function d(){clearTimeout(a);let g=e;e=t=i=r=null,g?.close().catch(()=>{})}async function m(){let g=window.AudioContext||window.webkitAudioContext;if(!g)throw Error("No audio support");if(!e)try{let x=e=new g;t=e.createGain(),t.gain.value=0,t.connect(e.destination),i=c("lowpass",570),r=c("bandpass",3260);let f=e.createOscillator(),p=e.createGain();f.frequency.value=.117,p.gain.value=.097,f.connect(p).connect(i.gain),f.start(),h(),n?await e.suspend():await e.resume(),e===x&&!n&&(a=setTimeout(u,2300))}catch(x){throw d(),x}}return{start:m,stop:d,get enabled(){return!!e},get state(){return e?.state||"off"},update(g,x,f,p){let y=f!==n;!y&&s===g&&o===x&&l===p||(n=f,s=g,o=x,l=p,h(),y&&e&&(clearTimeout(a),n?e.suspend().catch(()=>{}):(e.resume().catch(()=>{}),a=setTimeout(u,1850))))}}}var hn=e=>e-Math.floor(e),Rs={sun:0,cloud:.48,grey:1,rain:.94,snow:.79,cycle:0},Cs=e=>e>=.78?"grey":e>.18?"cloud":"sun";function uu(e,t){let i=e%150,r=t?"snow":"rain",a=o=>o*o*(3-2*o),n=i<48?a(i/48):i<91?1:1-a((i-91)/59),s=Math.max(0,Math.min(1,(i-46)/8,(100-i)/11));return{mode:s>0?r:Cs(n),cover:Math.round(n*32)/32,opacity:s}}function pu(){let e=document.createElement("canvas");e.id="campusWeather",e.setAttribute("aria-hidden","true"),e.hidden=!0,document.getElementById("view").after(e);let t=Array.from({length:560},(n,s)=>[hn(s*.61803399+.168),hn(s*.75487767+.313),hn(s*.39127+.37)]),i=-1/0,r="";function a(n,s,o,l){if(!o||s!=="rain"&&s!=="snow")return e.hidden||(e.hidden=!0),r="",!1;let h=s==="snow",c=Math.min(1,1320/Math.max(innerWidth,innerHeight)),u=Math.ceil(innerWidth*c),d=Math.ceil(innerHeight*c),m=[u,d,s,o,l].join();if(m===r&&(l||n-i<36))return!l;i=n,r=m,(u!==e.width||d!==e.height)&&(e.width=u,e.height=d),e.hidden=!1;let g=e.getContext("2d"),x=l?0:n/1e3;g.clearRect(0,0,u,d),g.globalAlpha=o;let f=g.createLinearGradient(0,0,0,d);f.addColorStop(0,h?"#dbe9fa46":"#67809944"),f.addColorStop(1,h?"#bdd6ea19":"#0c3e611c"),g.fillStyle=f,g.fillRect(0,0,u,d);let p=Math.min(t.length,Math.ceil(56+u*d/(h?3350:2570)));g.fillStyle="#fff",g.strokeStyle="#e1f3ff",g.lineCap="round";for(let y=0;y<p;y++){let[v,_,T]=t[y],A=h?32+60*T:345+453*T,S=hn(_+x*A/(d+60))*(d+60)-30,L=hn(v+(h?13*x+14*Math.sin(x*.91+_*11):-x*A*.169)/(u+54))*(u+54)-27;if(g.globalAlpha=o*(h?.43:.19)*(T+1),g.beginPath(),h)g.arc(L,S,.7+T*1.86,0,2*Math.PI),g.fill();else{let b=7+17*T;g.lineWidth=.54+.67*T,g.moveTo(L,S),g.lineTo(L-b*.169,S+b),g.stroke()}}return g.globalAlpha=1,!l}return{draw:a,print(n,s,o){e.hidden||n.drawImage(e,0,0,s,o)}}}var Qt=e=>document.getElementById(e),Ps=[105,91,129,132],Wx=[[592,21.5,558,21.5],[533,21.5,498,22],[532,22.5,502,23],[455,22,427,22.5],[365,23,321,23],[287,23,252,23],[120,22,72,22],[-35,31,-35,54],[-28,38,-28,56],[174,-50,140,-52],[139,-49,172,-48],[99,-52.5,64,-52.5],[456,121,491,120],[511,-56,534,-34],[512,-48,544,-48],[536,-49,537,-26],[282,-183,248,-184.5]].map(([e,t,i,r],a)=>{let n=i-e,s=r-t,o=Math.hypot(n,s);return{x:e,z:t,dx:n,dz:s,d:o,yaw:Math.atan2(-n,s),speed:1.12+a%4*.105,phase:(a*.687+.23)%2,variant:a%4+1}}),Ls=class{constructor(t,i){this.ui=t,this.reduced=matchMedia("(prefers-reduced-motion:reduce)"),this.sound=du(),this.rain=pu(),this.volume=.27,this.people=i.has("students")&&i.get("students")!=="0",this.visible=0,this.here=!0,this.mode=this.choice=Cs(t.cover),this.opacity=0,this.time=0,this.tick=performance.now(),this.cycleStart=0;let r=i.get("weather");for(let n of document.querySelectorAll("[data-weather]"))n.onclick=()=>this.setWeather(n.dataset.weather);Qt("nature").onclick=async()=>{let n=Qt("nature");n.disabled=!0;try{this.sound.enabled?this.sound.stop():await this.sound.start(),Qt("soundNote").textContent="\u98CE\u58F0\u3001\u9E1F\u9E23\u548C\u96E8\u58F0\uFF0C\u8FDB\u5165\u5BA4\u5185\u6216\u5207\u5230\u540E\u53F0\u65F6\u6682\u505C\u3002"}catch{Qt("soundNote").textContent="\u6B64\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u64AD\u653E\u73AF\u5883\u97F3\u3002"}finally{n.disabled=!1,this.controls()}},Qt("volumeGain").oninput=n=>{this.volume=n.target.valueAsNumber*.01,this.syncSound(),this.controls()},Qt("passers").onclick=()=>{this.people=!this.people,this.controls(),t.invalidate()};let a=()=>{this.tick=performance.now(),this.syncSound(),!document.hidden&&this.here?t.invalidate():clearTimeout(this.timer)};this.reduced.addEventListener("change",a),document.addEventListener("visibilitychange",a),addEventListener("pagehide",()=>{this.here=!1,a()}),addEventListener("pageshow",()=>{this.here=!0,a()}),r&&Object.prototype.hasOwnProperty.call(Rs,r)?this.setWeather(r):(this.controls(),this.syncSound())}preferences(){Qt("lookPanel").open||this.ui.nav.controls.openSettings(),Qt("campusLife").open=!0,requestAnimationFrame(()=>Qt("campusLife").scrollIntoView({block:"nearest"}))}controls(){let t=this.choice;for(let i of document.querySelectorAll("[data-weather]"))i.setAttribute("aria-pressed",String(i.dataset.weather===t)),i.dataset.weather===t&&(Qt("lifeSummary").textContent=i.textContent+(this.people?" \xB7 \u5B66\u751F":""));for(let i of document.querySelectorAll("[data-sky],[data-cover]")){let r=t===Cs(+(i.dataset.sky??i.dataset.cover));i.setAttribute("aria-pressed",String(r)),i.hasAttribute("data-sky")&&i.classList.toggle("active",r)}Qt("weatherNote").textContent=t==="cycle"?"\u7EA6\u4E24\u5206\u534A\u4E00\u4E2A\u6674\u96E8\u5FAA\u73AF\uFF0C\u51AC\u5B63\u8F6C\u4E3A\u98D8\u96EA\u3002\u51CF\u5C11\u52A8\u6001\u6548\u679C\u65F6\u505C\u7559\u5728\u5F53\u524D\u5929\u6C14\u3002":"\u5BA4\u5916\u6A21\u62DF\u6548\u679C\uFF0C\u4E0D\u8BFB\u53D6\u5B9A\u4F4D\u6216\u5B9E\u65F6\u6C14\u8C61\u3002",Qt("passers").setAttribute("aria-checked",String(this.people)),Qt("nature").setAttribute("aria-checked",String(this.sound.enabled)),Qt("soundVolume").hidden=!this.sound.enabled,document.querySelector('output[for="volumeGain"]').textContent=Math.round(this.volume*100)+"%"}setWeather(t){Object.prototype.hasOwnProperty.call(Rs,t)&&(this.choice=t,this.mode=t==="cycle"?"sun":t,this.cycleStart=this.time,this.opacity=t==="rain"||t==="snow"?1:0,this.ui.cover=Rs[t],this.ui.setTime(this.ui.hour),this.controls(),this.syncSound())}disabled(){let t=this.ui;return!this.here||document.hidden||!!t.room||t.summer.active||t.study.active}syncSound(){this.sound.update(this.mode,this.ui.hour,this.disabled(),this.volume)}frame(t){let i=this.ui,r=this.reduced.matches,a=this.disabled();if(!a&&!r&&!i.capturing&&(this.time+=Math.max(0,t-this.tick)/1e3),this.tick=t,clearTimeout(this.timer),this.choice==="cycle"&&!a&&!r&&!i.capturing){let n=+i.date.slice(5,7),s=uu(this.time-this.cycleStart,n===12||n<=2);this.mode=s.mode,this.opacity=s.opacity,i.cover!==s.cover&&(i.cover=s.cover,i.world.setHour(i.hour,i.date,i.cover),i.invalidate()),this.timer=setTimeout(i.invalidate,900)}return this.syncSound(),i.spot&&!i.room&&Math.hypot(i.nav.s.x-i.spot.x,i.nav.s.z-i.spot.z)>4.5&&this.dismiss(),this.rain.draw(t,this.mode,a||i.nav.top?0:this.opacity,r)}moving(){return this.people&&this.nearby}populate(t,i){this.visible=0,this.nearby=!1;let{nav:r,spot:a}=this.ui;if(!this.people||this.disabled()||r.top||r.s.d>100)return;let n=r.s,s=r.camera.position;for(let o of Wx){let{x:l,z:h,dx:c,dz:u,d,yaw:m,speed:g,phase:x,variant:f}=o;if(Math.hypot(l+c*.5-s.x,h+u*.5-s.z)>58+d/2)continue;this.nearby=!0;let p=d/g+2,y=(this.time+x*p)%(2*p),v=y>=p,_=Math.min(d,y%p*g),T=v?1-_/d:_/d,A=l+T*c,S=h+T*u;if(Math.hypot(A-n.x,S-n.z)<(a?6.5:1.7)||Math.hypot(A-s.x,S-s.z)<2.8||!ni(A,S))continue;let L=_<d&&!this.reduced.matches,b=Math.max(0,y%p-d/g)/2;if(ms(t,A,S,m+(+v+b)*Math.PI,_*3.32,L?"walk":"idle",i,f),++this.visible>=5)break}}graduate(t){if(!Ps.includes(t)||this.ui.nav.mode!=="map")return;let i=this.ui,r=tt(t);i.nav.portrait=t,i.spot={place:r},i.walk(r,void 0,!0);let a=i.nav.aspect<.82,s={105:{az:99,tilt:-13},91:{az:-173,tilt:-15},129:{x:a?-4.9:-2,z:44.5,az:182,tilt:-5},132:{x:a?-53.5:-51.5,z:a?44.5:43.5,az:181,tilt:-5}}[t];(!("x"in s)||ni(s.x,s.z))&&i.nav.go(s,0),Object.assign(i.spot,{x:i.nav.s.x,z:i.nav.s.z}),i.toast("\u6BD5\u4E1A\u7559\u5F71 \xB7 \u70B9\u76F8\u673A\u6216\u6309 P \u53D6\u666F",2350),i.invalidate()}dismiss(){let t=this.ui;t.spot=null,t.nav.portrait=!1,t.walkTools(),t.invalidate()}spotMenu(){return'<div class="graduation"><h3>'+de("GraduationCap",19)+"\u6BD5\u4E1A\u7559\u5F71</h3><div>"+Ps.map(t=>'<button data-spot="'+t+'">'+tt(t).name+"</button>").join("")+"</div></div>"}print(t,i,r){this.rain.print(t,i,r);let a=this.ui;if(!a.spot||a.room)return;t.save();let n=Math.min(i,r)/960,s=47*n,o=t.createLinearGradient(0,r-240*n,0,r);o.addColorStop(0,"rgba(2,21,48,0)"),o.addColorStop(1,"rgba(2,20,46,.81)"),t.fillStyle=o,t.fillRect(0,r-240*n,i,240*n),t.strokeStyle="#f2c57c",t.lineWidth=2*n,t.strokeRect(16*n,16*n,i-32*n,r-49*n),t.fillStyle="#fee0a2",t.textBaseline="alphabetic",t.font="600 "+n*21+"px system-ui,sans-serif",t.fillText("\u5929\u6D25\u5546\u4E1A\u5927\u5B66     /     "+a.spot.place.name,s,r-129*n),t.font="600 "+n*48+"px Songti SC, STSong, serif",t.fillStyle="white",t.fillText("\u6BD5\u4E1A\u7EAA\u5FF5",s,r-65*n),t.textAlign="right",t.fillStyle="#fff7de",t.font="500 "+n*22+"px Songti SC, STSong, serif",t.fillText("\u7B03\u5B66\u5F18\u6BC5   \u660E\u5FB7\u6D4E\u4E16",i-s,r-68*n),t.restore()}};var fu=class{constructor(e){this.ui=e,this.playing=!1,this.active=!1;let t=this.el=document.createElement("section");t.id="dayStudy",t.hidden=!0,t.setAttribute("aria-label","\u65E5\u7167\u5EF6\u65F6"),t.innerHTML='<div class="glass dayStamp"><span></span><strong></strong><small></small></div><button class="glass dayClose" aria-label="\u7ED3\u675F\u5E76\u6062\u590D\u539F\u65F6\u95F4" title="\u7ED3\u675F\u5E76\u6062\u590D\u539F\u65F6\u95F4\uFF08Esc\uFF09">'+de("X")+'</button><div class="glass dayBar"><button class="run"></button><div class="sweep"><input type="range" step="1" aria-label="\u5EF6\u65F6\u8FDB\u5EA6"><div><span></span><span></span></div></div><button class="stay">\u4FDD\u7559\u6B64\u523B'+de("Check",16)+"</button></div>",document.body.append(t);let i=r=>t.querySelector(r);this.clock=i("strong"),this.info=i("small"),this.symbol=i(".dayStamp span"),this.range=i("input"),this.run=i(".run"),this.run.onclick=()=>this.toggle(!this.playing),this.range.onpointerdown=()=>this.toggle(!1),this.range.oninput=()=>{this.toggle(!1),this.jump(+this.range.value)},i(".dayClose").onclick=()=>this.close(!1),i(".stay").onclick=()=>this.close(!0),document.addEventListener("visibilitychange",()=>{this.active&&document.hidden&&this.toggle(!1)}),document.addEventListener("keydown",r=>{!this.active||r.isComposing||r.ctrlKey||r.altKey||r.metaKey||["Escape","Space","KeyP","Slash"].includes(r.code)&&(r.code==="Space"&&r.target.closest("button")||(r.preventDefault(),r.stopImmediatePropagation(),!r.repeat&&(r.code==="Escape"&&this.close(!1),r.code==="Space"&&this.toggle(!this.playing),r.code==="KeyP"&&this.close(!0))))},!0)}start(e=!0){let{ui:t}=this;if(this.active||t.capturing||t.summer.active||t.guide.active||t.room&&!t.room.model.solarFrame)return;this.saved=t.hour,t.activeTrip&&t.pauseTrip(),t.hidePanels(!1),t.nav.resetInput(),this.active=!0,this.el.hidden=!1,document.body.classList.add("inLapse");let{rise:i,set:r}=this.sun=on(t.date);this.first=Math.round(i*60)-28,this.last=Math.round(r*60)+65,this.range.min=this.first,this.range.max=this.last;let a=this.el.querySelectorAll(".sweep span");a[0].textContent="\u65E5\u51FA "+si(i),a[1].textContent="\u65E5\u843D "+si(r),this.jump(e?this.first:Math.round(this.saved*60)),this.toggle(e)}jump(e){let t=this.ui,i=Math.min(this.last,Math.max(this.first,Math.round(e)));this.minute=i;let r=i/60,a=si(r);t.setTime(r),this.range.value=i,this.range.setAttribute("aria-valuetext",a),this.range.style.setProperty("--filled",(i-this.first)/(this.last-this.first)*100+"%"),this.clock.textContent=a;let n=Math.asin(sn(r,t.date).y)*180/Math.PI,s=n<0?"Moon":n<11?r<this.sun.noon?"Sunrise":"Sunset":"Sun";this.lastSymbol!==s&&(this.symbol.innerHTML=de(s,22),this.symbol.style.color=n<0?"#365c97":"#dd821b",this.lastSymbol=s),this.info.textContent=t.date.slice(5,7)+" \u6708 "+t.date.slice(8,10)+" \u65E5 \xB7 "+(n<0?"\u592A\u9633\u5728\u5730\u5E73\u7EBF\u4E0B":"\u592A\u9633\u9AD8\u5EA6 "+Math.round(n)+"\xB0"),this.playing||this.label()}label(){let e=this.minute===this.last,t=this.playing?"\u6682\u505C\u5EF6\u65F6":e?"\u91CD\u64AD\u5EF6\u65F6":"\u7EE7\u7EED\u5EF6\u65F6";this.run.title!==t&&(this.run.title=t,this.run.setAttribute("aria-label",t),this.run.innerHTML=de(this.playing?"Pause":e?"RotateCcw":"Play",19))}toggle(e){if(cancelAnimationFrame(this.frame),this.playing=e,e&&this.minute===this.last&&this.jump(this.first),this.label(),!e)return;let t=performance.now(),i=this.minute,r=t,a=n=>{if(!(!this.playing||!this.active)){if(n-r>=67){r=n;let s=i+Math.floor((n-t)/36e3*(this.last-this.first));if(s!==this.minute&&this.jump(s),this.minute===this.last){this.toggle(!1);return}}this.frame=requestAnimationFrame(a)}};this.frame=requestAnimationFrame(a)}close(e){if(!this.active)return;this.toggle(!1),this.active=!1,this.el.hidden=!0,document.body.classList.remove("inLapse");let{ui:t}=this;e||t.setTime(this.saved),t.renderHud(),t.invalidate()}};var cn=[{name:"\u4E3B\u6821\u95E8",time:420,walk:105,gate:!0,drift:4},{name:"\u4FEF\u77B0\u5929\u5546",time:449,map:[-16,4,30,-29,41,972],drift:6},{name:"\u6E56\u5FC3\u4EAD",time:478,walk:113,drift:4},{name:"\u9752\u5E74\u6E56\u4EB2\u6C34\u53F0",time:503,walk:130,drift:6},{name:"\u51B7\u94FE\u5927\u697C \xB7 \u667A\u6167\u6559\u5BA4",time:550,room:"smart",drift:3},{name:"\u56FE\u4E66\u9986\u524D",time:638,walk:91,drift:3},{name:"\u56FE\u4E66\u9986 \xB7 \u4E09\u5C42\u56DE\u5ECA",time:716,room:"atrium",node:4,drift:4},{name:"\u7B2C\u4E09\u5B66\u751F\u98DF\u5802",time:745,room:"thirdcafe",drift:5},{name:"\u56FE\u4E66\u9986 \xB7 \u9605\u89C8\u5BA4",time:856,room:"reading",node:2,drift:4},{name:"\u7FBD\u6BDB\u7403\u9986",time:946,room:"badminton",drift:3},{name:"\u5317\u533A\u7530\u5F84\u573A",time:1064,walk:115,drift:6},{name:"\u5357\u6E56\u4E0E\u51B7\u94FE\u5927\u697C",time:1144,walk:111,drift:5},{name:"\u5357\u533A\u949F\u5854",time:1228,walk:131,drift:4}],dr=cn.length,gu='<button class="result" data-summer><span class="roundIcon" style="--accent:#c27319">'+de("Sunrise")+'</span><span class="label">\u5929\u5546\u4E00\u65E5<span class="hint">\u590F\u81F3\u5149\u5F71 \xB7 \u5BA4\u5185\u5916 '+dr+" \u7AD9</span></span>"+de("Play",18)+"</button>",Is=(e,t,i)=>'<button type="button" data-chapter="'+e+'" title="'+t+'" aria-label="'+t+'">'+de(i,19)+"</button>",Zl=()=>new Promise(e=>requestAnimationFrame(e)),mu=e=>si(cn[e].time/60),qx=e=>e===dr-1?"Moon":e===dr-2?"Sunset":e<=1?"Sunrise":"Sun",vu=class{constructor(e){this.ui=e,this.nav=e.nav,this.active=!1,this.turn=0,this.playing=!1,this.container=document.createElement("section");let t=this.container;t.hidden=!0,t.id="summerTour",t.setAttribute("aria-label","\u5929\u5546\u4E00\u65E5\u5149\u5F71\u5BFC\u89C8"),t.innerHTML='<div class="shade"></div><button class="glass chapterTitle" data-chapter="list" aria-haspopup="true" aria-expanded="false"></button><div class="glass chapterList" hidden><header><strong>\u5929\u5546\u4E00\u65E5</strong><span>\u590F\u81F3 \xB7 \u5317\u4EAC\u65F6\u95F4</span></header>'+cn.map((r,a)=>'<button data-visit="'+a+'"><time>'+mu(a)+"</time> "+r.name+"</button>").join("")+'</div><div class="glass leave">'+Is("close","\u9000\u51FA\u5149\u5F71\u5BFC\u89C8","X")+'</div><div class="glass chapterBar"><span class="chapterNo"></span>'+Is("prev","\u4E0A\u4E00\u7AD9","ChevronLeft")+Is("play","\u6682\u505C","Pause")+Is("next","\u4E0B\u4E00\u7AD9","ChevronRight")+'<span class="divider"></span><button data-chapter="stay">\u5728\u6B64\u63A2\u7D22'+de("ArrowUpRight",16)+'</button></div><div class="glass preparing" role="status"></div>',document.body.append(t);let i=r=>t.querySelector(r);this.title=i(".chapterTitle"),this.list=i(".chapterList"),this.no=i(".chapterNo"),this.toggle=i("[data-chapter=play]"),this.waiting=i(".preparing"),this.bar=i(".chapterBar"),t.addEventListener("click",r=>{let a=r.target.closest("button");if(!a||!this.active)return;let n=a.dataset.chapter;if(n==="close"){this.finish(!0);return}if(!this.busy){if(n==="list"){this.select(this.list.hidden);return}this.select(!1),n==="stay"&&this.finish(!1),n==="play"&&this.play(!this.playing),n==="prev"&&this.visit(this.index-1),n==="next"&&this.visit(this.index+1),a.hasAttribute("data-visit")&&(this.play(!1),this.visit(+a.dataset.visit))}}),document.addEventListener("keydown",r=>{if(!this.active||r.altKey||r.ctrlKey||r.metaKey||r.isComposing)return;let a=r.code;if(["Escape","Space","ArrowRight","ArrowLeft","KeyP"].includes(a)){if(a==="KeyP"&&!this.busy){this.finish(!1);return}if(r.preventDefault(),r.stopImmediatePropagation(),r.repeat)return;if(a==="Escape"){this.list.hidden?this.finish(!0):this.select(!1);return}if(this.busy)return;this.select(!1),a==="Space"&&this.play(!this.playing),a==="ArrowLeft"&&this.visit(this.index-1),a==="ArrowRight"&&this.visit(this.index+1)}else["ArrowUp","ArrowDown","KeyW","KeyA","KeyS","KeyD"].includes(a)&&this.manual()},!0),document.addEventListener("visibilitychange",()=>{document.hidden&&this.active&&this.play(!1)})}select(e){this.list.hidden=!e,this.title.setAttribute("aria-expanded",String(e)),e&&(this.play(!1),this.list.querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"}))}async start(e=0,t=!0){if(this.active||this.nav.mode!=="map")return;let i=this.ui,r=this.nav;i.hidePanels(),i.clearCategory(),r.resetInput(),this.original={pose:{...r.s,ox:0,oy:0},top:r.top,date:i.date,hour:i.hour,cover:i.cover},r.top=!1,this.active=!0,this.playing=t,this.container.hidden=!1,document.body.classList.add("inSummer"),await this.visit(Number.isInteger(e)&&e>=0&&e<dr?e:0)}async visit(e){if(!this.active||this.busy)return;let t=++this.turn,i=this.ui,r=this.nav;this.index=(e+dr)%dr;let a=cn[this.index];this.completed=!1,this.busy=!0,this.origin=null,this.select(!1),clearTimeout(this.next),this.title.innerHTML="<time>"+de(qx(this.index),19)+" "+mu(this.index)+"</time><strong>"+a.name+"</strong>"+de("ChevronDown",16),this.no.textContent=this.index+1+" / "+dr,this.waiting.textContent="\u6B63\u5728\u524D\u5F80"+a.name,this.container.classList.add("changing");for(let n of this.list.querySelectorAll("button"))n.setAttribute("aria-current",String(+n.dataset.visit===this.index));if(this.bar.querySelectorAll("button").forEach(n=>n.disabled=!0),r.resetInput(),r.enabled=!1,await Zl(),window.ready&&r.comfort&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&await new Promise(n=>setTimeout(n,170)),!(!this.active||this.turn!==t)){if(r.mode!=="map"&&i.exitGround(),i.cover=0,i.setTime(a.time/60,"2026-06-21"),a.room){if(await i.enterRoom(a.room,a.node||0),!this.active||this.turn!==t)return;if(i.roomId!==a.room){this.finish(!0),i.toast("\u8FD9\u5904\u5BA4\u5185\u573A\u666F\u6682\u65F6\u65E0\u6CD5\u8FDB\u5165\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");return}}else if(a.walk){if(i.walk(tt(a.walk)),a.gate){let n=r.aspect<.98;r.go(n?{x:596,y:1.67,z:20,az:116,tilt:-14.3}:{x:586,y:1.67,z:16,az:115.91,tilt:-12.1},0)}}else{let[n,s,o,l,h,c]=a.map;r.go({x:n,y:s,z:o,az:l,tilt:h,d:c*Math.min(1.28,Math.max(1,1/r.aspect)),ox:0,oy:0},0)}document.getElementById("toast").hidden=!0,this.origin=r.s.az,!a.map&&r.aspect<.9&&(r.viewFov=a.gate?78:74,r.update()),i.invalidate(),await Zl(),await Zl(),!(!this.active||this.turn!==t)&&(this.container.classList.remove("changing"),this.bar.querySelectorAll("button").forEach(n=>n.disabled=!1),r.enabled=!0,this.busy=!1,this.play(this.playing))}}play(e){if(clearTimeout(this.next),!!this.active){if(e&&this.completed){this.playing=!0,this.visit(0);return}this.playing=e,this.toggle.innerHTML=de(e?"Pause":this.completed?"RotateCcw":"Play",19),this.toggle.title=e?"\u6682\u505C":this.completed?"\u91CD\u65B0\u64AD\u653E":"\u7EE7\u7EED",this.toggle.setAttribute("aria-label",this.toggle.title),!(!e||this.busy)&&(this.since=performance.now(),this.startAz=this.nav.s.az,this.ui.invalidate(),this.next=setTimeout(()=>{this.index===dr-1?(this.completed=!0,this.play(!1)):this.visit(this.index+1)},8400))}}manual(){this.active&&(this.playing&&this.play(!1),this.select(!1))}tick(e){if(!this.active||this.busy||!this.playing||this.nav.comfort)return!1;let t=Math.min(1,Math.max(0,(e-this.since)/8400));return this.nav.s.az=this.startAz+cn[this.index].drift*t*t*(3-2*t),this.nav.update(),!0}finish(e){if(!this.active)return;clearTimeout(this.next),this.active=!1,this.playing=!1,this.busy=!1,this.turn++,this.container.classList.remove("changing"),this.container.hidden=!0,document.body.classList.remove("inSummer");let t=this.ui,i=this.nav,r=this.original;t.cancelPending(),t.roomRequest++,i.enabled=!0;let a={...r.pose};e?(i.mode!=="map"&&t.exitGround(),i.resetInput(),i.top=r.top,i.go(a,0),t.cover=r.cover,t.setTime(r.hour,r.date)):i.mode!=="map"&&(t.saveView={s:a,top:r.top,selected:null}),document.getElementById("toast").hidden=!0,t.renderHud(),t.invalidate()}};var xu=(e,t)=>e>t.set+.08||e<t.rise-.08?"Moon":e<t.rise+1.6?"Sunrise":e>t.set-1.6?"Sunset":"Sun",Xx=[["04-12","\u6625\u65E5","#88b864"],["06-21","\u590F\u81F3","#1d936b"],["10-29","\u91D1\u79CB","#d09130"],["12-21","\u51AC\u81F3","#8da6b9"]];function jx(e,t){let{rise:i,noon:r,set:a}=on(e),n=[[Math.round((i+1.08)*12)/12,"\u6E05\u6668"],[12,"\u6B63\u5348"],[Math.round((a-.53)*12)/12,"\u9EC4\u660F"],[20,"\u591C\u665A"]],s=e.slice(0,4);return`<section id="sundial">
  <div class="dayChoose"><label class="dateField"><input type="date" id="sunDate" min="1900-01-01" max="2099-12-31" value="${e}" aria-label="\u65E5\u7167\u6A21\u62DF\u65E5\u671F"><span aria-hidden="true">${e.replace("-","\u5E74").replace("-","\u6708")}\u65E5</span>${de("ChevronDown",14)}</label>
  <button data-now title="\u4F7F\u7528\u5F53\u524D\u5317\u4EAC\u65F6\u95F4">${de("RotateCcw",14)}\u73B0\u5728</button></div>
  <div class="modes seasons">${Xx.map(([o,l,h])=>'<button data-day="'+s+"-"+o+'" class="'+(e.endsWith(o)?"active":"")+'" style="--swatch:'+h+'"><i></i>'+l+"</button>").join("")}</div>
  <div class="sunmeter">
    <div class="solarRead"><b id="hourRead"></b><span id="solarPos"></span></div>
    <input id="hourSlider" aria-label="\u65E5\u7167\u65F6\u95F4" type="range" min="0" max="1439" step="1" value="${Math.round(t*60)}" style="--rise:${100*i/24}%;--set:${100*a/24}%">
    <div class="sunLabels"><span>${de("Sunrise",15)}\u65E5\u51FA ${si(i)}</span><span>${de("Sunset",15)}\u65E5\u843D ${si(a)}</span></div>
  </div>
  <div class="modes hours">${n.map(([o,l])=>'<button data-sun="'+o+'">'+de(xu(o,{rise:i,noon:r,set:a}),17)+l+"</button>").join("")}</div>
  <small>\u5929\u6D25\u5317\u8FB0 \xB7 \u5317\u4EAC\u65F6\u95F4 \xB7 \u65E5\u7167\u6A21\u62DF</small>
 </section>`}function Ds(e){let t=c=>document.getElementById(c),{date:i,hour:r}=e,a=on(i),n=xu(r,a);if(t("hour").textContent=si(r),t("time").firstElementChild.innerHTML=de(n,20),t("time").classList.toggle("moon",n==="Moon"),t("time").title=i+" \xB7 \u5317\u4EAC\u65F6\u95F4 "+si(r),!t("sundial"))return;let s=sn(r,i),o=Math.asin(s.y)*180/Math.PI,l=Math.atan2(s.x,-s.z)*180/Math.PI,h=["\u5317","\u4E1C\u5317","\u4E1C","\u4E1C\u5357","\u5357","\u897F\u5357","\u897F","\u897F\u5317"][Math.round(l/45+8)%8];t("solarPos").textContent=o>0?"\u592A\u9633\u5728"+h+" \xB7 \u9AD8\u5EA6 "+Math.round(o)+"\xB0":"\u592A\u9633\u5728\u5730\u5E73\u7EBF\u4E0B",t("hourRead").textContent=si(r),t("hourSlider").value=Math.round(r*60),t("hourSlider").setAttribute("aria-valuetext",si(r)),document.querySelectorAll("[data-sun]").forEach(c=>c.classList.toggle("active",Math.abs(+c.dataset.sun-r)<.006))}function $l(e,t){let{date:i,hour:r}=e;t.innerHTML=jx(i,r);let a=t.querySelector("#sunDate");a.addEventListener("click",()=>{if(a.showPicker)try{a.showPicker()}catch{}}),a.onchange=()=>{if(!Ss(a.value)){a.value=e.date;return}e.setTime(e.hour,a.value)},t.querySelector("[data-now]").onclick=()=>{let[n,s]=Wd();e.setTime(s,n)},t.querySelectorAll("[data-day]").forEach(n=>n.onclick=()=>e.setTime(e.hour,n.dataset.day)),t.querySelector("#hourSlider").oninput=n=>e.setTime(Number(n.target.value)/60),Ds(e)}async function yu(e){let t=await wt("./models/room-"+e+".walk"),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),a=4+i,n=r.slices.map(([s,o,l,h,c])=>{let u=new Uint8Array(t,a,l*h);return a+=l*h,new Yx(s,o,l,h,c,u,r.rate)});if(a!==t.byteLength)throw Error("\u5BA4\u5185\u884C\u8D70\u6A21\u578B\u4E0D\u5B8C\u6574");return r.index.map(s=>n[s])}var Yx=class{constructor(e,t,i,r,a,n,s){Object.assign(this,{x:e,z:t,w:i,h:r,base:a,cells:n,rate:s})}reading(e,t){if(e<0||t<0||e>=this.w||t>=this.h)return null;let i=this.cells[e+t*this.w];return i===0?null:this.base+(i-15)*.02}height(e,t){return this.reading(Math.round(e*this.rate)-this.x,Math.round(t*this.rate)-this.z)}start(e,t){let i=this.height(e,t);if(i!=null)return{x:e,z:t,floor:i};let r=Math.round(e*this.rate)-this.x,a=Math.round(t*this.rate)-this.z,n=1.2**2,s=null;for(let o=a-24;o<=a+24;o++)for(let l=r-24;l<=r+24;l++){let h=this.reading(l,o);if(h==null)continue;let c=(l+this.x)/this.rate,u=(o+this.z)/this.rate,d=(c-e)**2+(u-t)**2;d<n&&(s={x:c,z:u,floor:h},n=d)}return s}move(e,t,i,r){let a=Math.hypot(t,i),n=Math.max(1,Math.ceil(a*this.rate*1.9)),s=this.height(e.x,e.z);if(s==null)return;let o=(h,c)=>{let u=this.height(h,c);u==null||Math.abs(s-u)>.193||(e.x=h,e.z=c,s=u)};for(let h=0;h<n;h++)o(e.x+t/n,e.z),o(e.x,e.z+i/n);let l=s+1.589;e.y+=(l-e.y)*(1-Math.exp(-r*15)),Math.abs(e.y-l)<.012&&(e.y=l)}};var Kx=["\u5168\u90E8","\u56FE\u4E66\u9986","\u6559\u5B66","\u9910\u996E","\u751F\u6D3B","\u8FD0\u52A8"];function Ql(e){return e===91?1:[109,96,80].includes(e)?2:e===4||tt(e).kind==="food"?3:tt(e).kind==="sport"?5:4}var Jx={atrium:"\u5546\u5B57\u5899 \u5927\u5802 \u5929\u7A97 \u4E2D\u5EAD",reading:"\u81EA\u4E60 \u8BFB\u4E66 \u501F\u9605 \u4E66\u67B6 \u706F",libservice:"\u6717\u8BFB\u4EAD \u8FD8\u4E66 \u8BFB\u8005\u670D\u52A1\u4E2D\u5FC3 \u673A\u5668 \u4E00\u7AD9\u5F0F \u501F\u4E66",hall:"\u56FD\u9645\u62A5\u544A\u5385 \u793C\u5802",halalcafe:"\u6E05\u771F\u9910\u5385 \u6E05\u771F\u98DF\u5802",fiuroom:"\u56FD\u6559 FIU",greenroom:"\u7EFF\u6905 \u8BFE\u5802",forum:"\u8BB2\u5EA7 \u62A5\u544A \u5B66\u672F\u4EA4\u6D41",studio:"\u8BA1\u7B97\u673A \u5B9E\u9A8C\u5BA4 \u673A\u623F \u7535\u8111",smart:"\u667A\u6167\u8BFE\u5802 \u5927\u5C4F",arena:"\u7BEE\u7403\u573A \u7BEE\u7403\u9986 \u770B\u53F0 \u4E3B\u9986 \u4F53\u9662",dorm:"\u5BDD\u5BA4 \u5BBF\u820D \u4E0A\u5E8A\u4E0B\u684C \u5B66\u751F\u516C\u5BD3",ruide:"\u6559\u5DE5\u9910\u5385 \u6559\u5DE5\u98DF\u5802 \u745E\u5FB7\u53A6 \u4F1A\u8BAE",servicehall:"\u5B66\u5DE5\u697C \u81EA\u4E60 \u4EA4\u6D41 \u5DE5\u574A",badminton:"\u7FBD\u6BDB\u7403\u573A \u4F53\u80B2\u9986\u526F\u9986 \u62F1\u9876",history:"\u6821\u53F2 \u5C55\u5385 \u53C2\u89C2",auditorium:"\u4E03\u6559 \u5BA3\u8BB2 \u5B66\u672F\u62A5\u544A \u62DB\u8058 \u5C31\u4E1A"},Ta=e=>e.normalize("NFKC").toLowerCase().replace(/\s+/g,"");function _u(e,t){let[i,r,a]=bt[e],n=tt(i),s=t?'<span class="roundIcon" style="--accent:'+Sa(n)+'">'+de("Box",20)+"</span>":tn(n),o=t?n.name+" \xB7 "+n.area:a;return'<button type="button" class="result" data-room="'+e+'" data-section="'+Ql(i)+'">'+s+'<span class="label">'+r+'<span class="hint">'+o+"</span></span>"+de("ChevronRight",16)+"</button>"}function Mu(e){return[...e].sort((t,i)=>Ql(bt[t][0])-Ql(bt[i][0])||bt[t][0]-bt[i][0])}function wu(e,t=!1){let i="";return t||(i='<div class="roomFilters" role="group" aria-label="\u5BA4\u5185\u573A\u666F\u5206\u7C7B">'+Kx.map((r,a)=>'<button type="button" data-filter="'+a+'" aria-pressed="'+!a+'">'+r+"</button>").join("")+"</div>"),i+Mu(e).map(r=>_u(r,!1)).join("")}function bu(e,t){for(let i of e.querySelectorAll("[data-filter]"))i.setAttribute("aria-pressed",String(i.dataset.filter===t));for(let i of e.querySelectorAll("[data-section]"))i.hidden=t!=="0"&&i.dataset.section!==t;e.scrollTop=0}function Su(e,t){let i=Ta(e);if(!i)return"<h3>\u5E38\u7528\u5730\u70B9</h3>"+[91,109,105,95,112,96].map(d=>Lr(tt(d))).join("");let r=i.includes("\u5BA4\u5185"),a=i.replace(/室内|内部|里面/g,""),n=Ja(a),s=[],o=!1;for(let d of Mu(t)){let[m,g,x]=bt[d],f=tt(m),p=Ta(g),y=a&&p.includes(a),v=n.includes(f),_=(Jx[d]||"").toLowerCase().split(" ").filter(Boolean),T=a&&_.some(S=>S.includes(a)),A=a.length>=2&&(Ta(x).includes(a)||Ta(f.name+g).includes(a));if(!a||y||T||A||v){let S=y&&p===a?5:y?4:T?3:A?2:1;S>=3&&(o=!0),s.push({id:d,score:S})}}s.sort((d,m)=>m.score-d.score);let l=s.filter(({id:d,score:m})=>!o||m>1||Ta(tt(bt[d][0]).name).includes(a)),h=l.length?"<h3>\u8FDB\u5165\u5BA4\u5185 \xB7 "+l.length+"</h3>"+l.map(({id:d})=>_u(d,!0)).join(""):"",c=n.length?"<h3>\u6821\u56ED\u5730\u70B9 \xB7 "+n.length+"</h3>"+n.map(d=>Lr(d)).join(""):"",u=n.some(d=>Ta(d.name)===a);return(r||o&&!u&&n.length<6?h+c:c+h)||'<p class="empty">\u6CA1\u6709\u627E\u5230\uFF0C\u8BD5\u8BD5\u697C\u53F7\u3001\u7B80\u79F0\u6216\u5BA4\u5185\u7A7A\u95F4\u540D\u79F0</p>'}var at=e=>document.getElementById(e),Eu="tjcu.view.v1",Us={walk:100,boost:100,softStart:!1,mouse:100,touch:100,pitch:100,fov:0,comfort:!0,reticle:"dot",follow:40,joySize:112,joyX:26,joyY:0,joyAlpha:85},eh={standard:Us,gentle:{...Us,walk:55,boost:20,softStart:!0,mouse:75,touch:75,pitch:80}},th=["walk","boost","mouse","touch","pitch","fov","follow","joySize","joyX","joyY","joyAlpha"],Au={dot:"\u5706\u70B9",cross:"\u5341\u5B57",off:"\u5173\u95ED"};function Tu(e){let t={...Us};for(let i of th){let r=at(i+"Gain"),a=e?.[i];Number.isInteger(a)&&a>=+r.min&&a<=+r.max&&(a-r.min)%+r.step===0&&(t[i]=a)}for(let i of["comfort","softStart"])typeof e?.[i]=="boolean"&&(t[i]=e[i]);return typeof e?.reticle=="string"&&Object.keys(Au).includes(e.reticle)&&(t.reticle=e.reticle),t}function Ru(e,t){let{nav:i}=e,r=at("lookPanel"),a;try{a=JSON.parse(localStorage.getItem(Eu))}catch{}let n=Tu(a),s=a?.personal?Tu(a.personal):null,o=p=>Object.keys(Us).every(y=>n[y]===p[y]),l=()=>Object.keys(eh).find(p=>o(eh[p]));l()||(s={...n}),i.comfort=n.comfort,i.comfort&&(e.effects.motion=!1),at("lookDot").dataset.reticle=n.reticle;function h(){let p=at("joy");for(let y of["joySize","joyX","joyY"])p.style.setProperty("--"+y,n[y]+"px");p.style.opacity=n.joyAlpha/100,at("stickSummary").textContent=n.joySize+" px \xB7 "+n.joyAlpha+"%"}h();function c(p,y){let v=at(p+"Gain");v.hidden=!y,v.labels[0].hidden=!y}function u(){let p=at("lookFull");at("screenNotice").hidden=!0,p.hidden=!document.fullscreenEnabled||!document.documentElement.requestFullscreen;let y=!!document.fullscreenElement;p.firstElementChild.innerHTML=de(y?"Minimize":"Maximize",17),p.lastElementChild.textContent=y?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}function d(){let p=i.defaultFov+n.fov+"\xB0";r.querySelector('output[for="fovGain"]').value=p,at("fovGain").setAttribute("aria-valuetext",p);let y=at("mouseGain").hidden?n.touch:n.mouse;at("viewSummary").textContent=y+"% \xB7 "+p}function m(){let p=l();at("currentCustom").hidden=!!p,at("loadCustom").hidden=!p||!s;for(let y of r.querySelectorAll("[data-preset]"))y.setAttribute("aria-pressed",String(y.dataset.preset===p));for(let y of r.querySelectorAll("[data-reticle]"))y.setAttribute("aria-pressed",String(y.dataset.reticle===n.reticle));at("lookComfort").setAttribute("aria-checked",String(n.comfort)),at("softStart").setAttribute("aria-checked",String(n.softStart));for(let y of th){let v=at(y+"Gain");if(v.value=String(n[y]),y==="fov")continue;let _=y==="follow"?(n[y]/10).toFixed(1)+" \u7C73":n[y]+(["joySize","joyX","joyY"].includes(y)?" px":"%");v.setAttribute("aria-valuetext",_),r.querySelector('output[for="'+v.id+'"]').value=_}at("moveSummary").textContent=n.walk+"%"+(n.softStart?" \xB7 \u67D4\u548C\u8D77\u6B65":""),at("displaySummary").textContent=(n.comfort?"\u8212\u9002 \xB7 ":"")+(n.reticle==="off"?"\u65E0\u51C6\u661F":Au[n.reticle]),d()}function g(p){let y=p.fov!=null&&p.fov!==n.fov;Object.assign(n,p),h(),l()||(s={...n}),i.comfort=n.comfort,y&&i.mode!=="map"&&(i.viewFov=0),i.comfort&&i.viewFov&&(i.viewFov=Math.max(48,Math.min(82,i.viewFov))),at("lookDot").dataset.reticle=n.reticle;try{localStorage.setItem(Eu,JSON.stringify({...n,personal:s}))}catch{}r.open&&m(),t(),i.invalidate()}function x(p){let y=i.mode==="map";c("mouse",p),c("touch",!p),c("boost",p),at("stickSettings").hidden=p,at("levelView").hidden=y,at("mouseLook").hidden=y||!p,at("lookDone").hidden=!y&&p,at("moveHelp").textContent=p?"100% \u4E3A\u539F\u901F\u3002\u6309\u4F4F Shift \u989D\u5916\u52A0\u901F\uFF0C\u5BA4\u5185\u81EA\u52A8\u964D\u901F\u3002":"100% \u4E3A\u539F\u901F\u3002\u8F7B\u63A8\u6447\u6746\u6162\u8D70\uFF0C\u5BA4\u5185\u81EA\u52A8\u964D\u901F\u3002",at("lookHelp").textContent=y?"\u8FDB\u5165\u5730\u9762\u6216\u5BA4\u5185\u6B65\u884C\u540E\uFF0C\u4F7F\u7528\u8FD9\u91CC\u7684\u6F2B\u6E38\u8BBE\u7F6E\u3002":p?"WASD \u79FB\u52A8\uFF0CC \u5207\u6362\u4EBA\u79F0\uFF0CV \u8DDF\u968F\u9F20\u6807\uFF0CEsc \u91CA\u653E\uFF0CO \u8BBE\u7F6E\u3002":"\u5DE6\u624B\u6447\u6746\u79FB\u52A8\uFF0C\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0C\u53CC\u6307\u634F\u5408\u7F29\u653E\u3002",m()}function f(p){e.manual(),i.suspendInput(),at("toast").hidden=!0,x(p),u(),r.showModal(),r.querySelector(".lookBody").scrollTop=0}for(let p of r.querySelectorAll("[data-preset]"))p.onclick=()=>g(eh[p.dataset.preset]);for(let p of r.querySelectorAll("[data-reticle]"))p.onclick=()=>g({reticle:p.dataset.reticle});at("loadCustom").onclick=()=>{s&&g(s)},at("lookComfort").onclick=()=>g({comfort:!n.comfort}),at("softStart").onclick=()=>g({softStart:!n.softStart}),at("resetGain").onclick=()=>g({[at("mouseGain").hidden?"touch":"mouse"]:100,pitch:100});for(let p of th)at(p+"Gain").oninput=y=>g({[p]:y.target.valueAsNumber});at("lookFull").onclick=async()=>{!await e.fullscreen()&&r.open&&(at("screenNotice").hidden=!1)};for(let p of r.querySelectorAll("details"))p.ontoggle=()=>{if(!p.open||!r.open)return;let y=p.parentElement,v=y.scrollHeight>y.clientHeight;p.scrollIntoView({block:v?"start":"nearest"})};return document.addEventListener("fullscreenchange",()=>{r.open&&u()}),addEventListener("resize",()=>{r.open&&requestAnimationFrame(d)}),{options:n,open:f,device:x,change:g}}var li=e=>document.getElementById(e);function Zx(e){let{nav:t}=e,i=li("joy"),r=i.firstElementChild,a=null;function n(o){if(a===null||o&&o.pointerId!==a)return;let l=a;a=null,i.hasPointerCapture(l)&&i.releasePointerCapture(l),r.style.transform="",t.stickRun=!1,t.velocity=[0,0],i.classList.remove("sprint"),t.invalidate()}function s(o){if(o.pointerId!==a)return;let l=i.getBoundingClientRect(),h=o.clientX-l.left-l.width/2,c=o.clientY-l.top-l.height/2,u=Math.hypot(h,c),d=(l.width-r.offsetWidth)/2,g=Math.min(1,Math.max(0,(u-5)/Math.max(1,d-5)))/Math.max(1,u);t.stickRun=t.mode==="walk"&&u>l.width*(t.stickRun?.75:.86),i.classList.toggle("sprint",t.stickRun),t.velocity=[h*g,c*g],r.style.transform="translate("+h*g*d+"px,"+c*g*d+"px)",t.invalidate()}return i.onpointerdown=o=>{a!==null||!t.enabled||o.button!==0||(t.onInput(),t.tween=null,i.setPointerCapture(o.pointerId),a=o.pointerId,s(o))},i.onpointermove=s,i.onpointerup=i.onpointercancel=i.onlostpointercapture=n,n}function Cu(e){let{nav:t}=e,{canvas:i}=t,r=li("lookPanel"),a=li("lookStatus"),n=li("lookDot"),s=matchMedia("(pointer: fine) and (hover: hover)"),o=matchMedia("(any-pointer: fine)"),l=Ru(e,L),h=l.options,c=i.getAttribute("aria-label"),u=Zx(e),d="off",m=null,g=null,x="",f=0,p=s.matches,y=!1,v=!1,_=()=>y||d==="bounded",T=()=>t.mode==="walk"||t.mode==="roomwalk";function A(D){p!==D&&(t.suspendInput(),p=D,r.open&&l.device(p),L())}s.addEventListener("change",()=>A(s.matches));function S(){return window.ready&&t.enabled&&["walk","room","roomwalk"].includes(t.mode)&&!e.capturing&&!e.summer.active&&!e.study.active&&!e.loadingRoom&&!document.querySelector("dialog[open]")}function L(){let D=li("joy"),X=p||!T();D.hidden!==X&&(D.hidden=X);let V=d==="locked",Q=V||p&&v&&_(),ne=T()||t.mode==="room";document.body.classList.toggle("mouseAiming",Q),document.body.classList.toggle("mouseFree",p&&ne&&!Q);let ue=t.mode==="map"||t.third&&["walk","guide"].includes(t.mode)||e.study.active||e.summer.active||e.capturing||h.reticle==="off"||(ne?p&&!Q:!t.comfort);n.hidden!==ue&&(n.hidden=ue);let Ne=V||d==="bounded"&&v;a.hidden===Ne&&(a.hidden=!Ne);let le=t.mode+(t.third?"-third":"");x!==le&&(x=le,i.setAttribute("aria-label",t.mode==="map"?c:t.mode==="guide"?"\u6CBF\u8DEF\u6F2B\u6E38\uFF0C\u62D6\u52A8\u6682\u505C\u73AF\u89C6":(t.mode==="walk"&&t.third?"\u7B2C\u4E09":"\u7B2C\u4E00")+"\u4EBA\u79F0\u89C6\u89D2\uFF0C\u9F20\u6807\u6216\u53F3\u624B\u6ED1\u52A8\u8F6C\u5411\uFF0CWASD \u6216\u5DE6\u624B\u6447\u6746\u79FB\u52A8"))}function b(){t.viewFov=0,t.comfort&&Math.abs(t.s.tilt)>5&&(t.cut=!0),t.go({tilt:0},t.comfort?0:280)}function w(D){d=D,m=D==="bounded"?g:null;let X=d==="locked";X&&(f=performance.now()),document.body.classList.toggle("mouseLocked",X),X&&(a.textContent="WASD \u79FB\u52A8\u3000Shift \u52A0\u901F\u3000C \u89C6\u89D2\u3000O \u8BBE\u7F6E\u3000Esc \u91CA\u653E\u9F20\u6807"),d==="bounded"&&(a.textContent="\u7A97\u53E3\u5185\u8DDF\u968F\u3000\u5355\u51FB\u91CD\u8BD5\u9501\u5B9A\u3000Esc \u91CA\u653E\u9F20\u6807"),L(),t.invalidate()}function C(){y=!1,v=!1,m=g=null,d!=="off"?w("off"):L(),t.stopInput(),document.pointerLockElement===i&&document.exitPointerLock()}function O(){if(d==="pending"){if(!S())return C();w("bounded")}}function F(D){if(!(!p||d!=="off"||!S())){if(y=!1,t.onInput(),t.tween=null,i.focus({preventScroll:!0}),g=D?.target===i&&D.pointerType==="mouse"?{x:D.clientX,y:D.clientY}:null,g&&(v=!0),li("toast").hidden=!0,w("pending"),!i.requestPointerLock)return O();try{i.requestPointerLock()?.catch(O)}catch{O()}}}function B(D){!p||!T()||e.summer.active||d!=="off"||(D?.isTrusted&&(D.type==="keydown"||D.pointerType==="mouse"||!D.pointerType&&D.detail>0)?F(D):window.ready||(y=!0,L()))}document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===i){if(d!=="pending"||!S())return C();w("locked")}else d==="locked"&&C()}),document.addEventListener("pointerlockerror",O),document.addEventListener("mousemove",D=>{if(d==="locked"&&document.pointerLockElement===i){let X=Math.hypot(D.movementX,D.movementY),V=performance.now()-f<250?180:480;X<=V&&t.look(D.movementX,D.movementY)}});function q(){d!=="locked"&&(v=!1,g=m=null,_()&&!t.pointers.size&&t.stopInput(),L())}return i.addEventListener("pointermove",D=>{if(!(!_()||D.pointerType!=="mouse")){if(D.buttons||!S()){m=null;return}v||(v=!0,L()),m&&t.look(D.clientX-m.x,D.clientY-m.y),m={x:D.clientX,y:D.clientY}}}),i.addEventListener("pointerleave",D=>{D.pointerType==="mouse"&&p&&q()}),addEventListener("resize",()=>{g=m=null}),document.addEventListener("pointerdown",D=>{D.pointerType==="touch"||D.pointerType==="pen"?A(!1):D.pointerType==="mouse"&&o.matches&&A(!0),_()&&(D.target!==i?C():D.pointerType==="mouse"&&D.button===0&&(d==="bounded"&&C(),F(D)))},!0),li("mouseLook").onclick=()=>{r.close(),F()},li("lookOptions").onclick=()=>l.open(p),li("levelView").onclick=()=>{r.close(),b()},document.addEventListener("keydown",D=>{if(D.isComposing||D.altKey||D.metaKey||D.ctrlKey||D.defaultPrevented)return;if(r.open){!D.repeat&&D.code==="KeyV"&&!li("mouseLook").hidden&&(D.preventDefault(),li("mouseLook").click());return}if(D.key==="Escape"&&(d!=="off"||y)){D.preventDefault(),D.stopImmediatePropagation(),C();return}if(t.mode==="guide"&&window.ready&&t.enabled&&!document.querySelector("dialog[open]")&&!D.repeat&&D.code==="KeyC"&&!D.target.closest("input,textarea,select,[contenteditable]")){e.switchCamera(),D.preventDefault();return}if(!S()||D.target.closest("input,textarea,select,[contenteditable]"))return;let X=D.code;if(y&&!D.repeat&&["KeyW","KeyA","KeyS","KeyD"].includes(X)){F(D);return}if(X==="KeyO"&&!D.repeat)l.open(p);else if(X==="KeyV"&&!D.repeat)d==="off"?F():C();else if(X==="KeyC"&&!D.repeat&&["walk","guide"].includes(t.mode))e.switchCamera();else if(X==="KeyR"&&!D.repeat)b();else if(X==="KeyE"&&!D.repeat&&t.mode==="walk"&&!li("nearRoom").hidden)t.suspendInput(),li("nearRoom").click();else if(p&&(X==="BracketLeft"||X==="BracketRight"))l.change({mouse:Math.min(250,Math.max(25,h.mouse+(X==="BracketLeft"?-5:5)))}),e.toast("\u9F20\u6807\u7075\u654F\u5EA6 "+h.mouse+"%",1100);else return;D.preventDefault()},!0),L(),{start:F,beginWalk:B,release:C,stopStick:u,refresh:L,options:h,openSettings(){l.open(p)},get active(){return d!=="off"},sensitivity(D){return h[D?"touch":"mouse"]/100},hint(){return p?"\u79FB\u52A8\u9F20\u6807\u8F6C\u5934 \xB7 \u5355\u51FB\u9501\u5B9A \xB7 Esc \u663E\u793A\u5149\u6807":"\u5DE6\u624B\u6447\u6746\u79FB\u52A8 \xB7 \u53F3\u624B\u6ED1\u52A8\u8F6C\u5411"}}}var ie=e=>document.getElementById(e),dn=e=>!e.hidden,Ei=(e,t,i)=>'<button type="button" class="'+t+'" data-cmd="'+e+'">'+i+"</button>",un=(e,t,i)=>'<button aria-label="'+i+'" class="round" title="'+i+'" data-cmd="'+e+'">'+de(t,18)+"</button>",ks=e=>"<header><h2>"+e+"</h2>"+xs+"</header>",Pu=class{constructor(e){Object.assign(this,e),this.hour=ql,this.date=nn,this.cover=0,this.markers=new Pd(ie("marks")),this.selected=null,this.nav.onPick=(t,i)=>{!this.capturing&&!this.summer.active&&!this.study.active&&this.pick(t,i)},this.nav.onInput=()=>this.manual(),this.nav.walkable=ni,this.nav.onRoomWalk=t=>this.roam(t),this.activeTrip=null,this.room=null,this.roomId=null,this.roomRequest=0,this.declutter=!1,this.guide=new lu(this),this.summer=new vu(this),this.study=new fu(this),this.bind(),Ds(this)}toast(e,t=2500){clearTimeout(this.toastTimer),ie("toast").textContent=e,ie("toast").hidden=!1,this.toastTimer=setTimeout(()=>ie("toast").hidden=!0,t)}renderHud(){let{nav:e}=this;if(e.controls?.refresh(),ie("mapHud").hidden=e.mode!=="map",ie("roomHud").hidden=e.mode==="map",ie("marks").hidden=e.mode!=="map"||this.activeTrip!=null,this.guide.active&&(ie("mapHud").hidden=!1,ie("roomHud").hidden=!this.guide.hand,ie("marks").hidden=!0,ie("rightRail").hidden=this.guide.walking,this.guide.draw(e.camera),this.guide.walking)||e.mode!=="map")return;let t=!!this.activeTrip;for(let n of["bottomActions","categories","rightRail","brand"])ie(n).hidden=t;ie("tour").hidden=!t,ie("viewMode").textContent=e.top?"3D":"2D",ie("viewMode").title=e.top?"\u5207\u6362\u4E09\u7EF4\u89C6\u56FE":"\u5207\u6362\u5E73\u9762\u89C6\u56FE",ie("perspective").disabled=e.top,ie("dial").style.transform="rotate("+e.s.az+"deg)";let i=e.s.d*(e.top?.88:.808)/innerHeight,r=[1,2,5,10,20,50,100,200,500,1e3].find(n=>n>=i*55)||1e3,a=ie("scale").firstElementChild;if(a.style.width=r/i+"px",a.textContent=r+" m",!t&&!this.guide.active){let n=["brand","results","selection","toolbar","settings","rightRail","bottomActions","categories","drawer"].map(ie).filter(dn).map(s=>s.getBoundingClientRect());this.markers.layout(e,this.selected,n)}}cancelPending(){this.loadingRoom&&(this.roomRequest++,this.loadingRoom=null,ie("toast").hidden=!0,clearTimeout(this.toastTimer)),this.guide.active||this.guide.ready++}manual(){if(!this.study.active){if(this.summer.active){this.summer.manual();return}if(this.guide.active){this.guide.playing&&this.guide.play(!1),this.hidePanels(!1);return}this.cancelPending(),this.hidePanels(!1),this.activeTrip&&this.pauseTrip()}}hidePanels(e=!0){for(let t of["settings","drawer","results"])ie(t).hidden=!0;for(let t of["time","inside","layers"])ie(t).classList.remove("active");e&&(this.cancelPending(),this.selected&&this.nav.mode==="map"&&this.nav.go({ox:0,oy:0},325),this.selected=null,ie("selection").hidden=!0,ie("query").value="",ie("clear").hidden=!0,ie("slash").hidden=!1),ie("query").blur(),this.renderHud()}pick(e,t){if(this.nav.mode!=="map"||this.activeTrip||this.guide.active)return;let i=Rd(this.nav,e,t);i?this.select(i):this.hidePanels()}select(e,t=!0){if(!e)return;e.id!==91&&$t(),this.guide.close(),this.activeTrip&&this.endTrip(!1),this.hidePanels(),this.selected=e;let i=e.full&&e.full!==e.name&&!e.full.startsWith("\u65B0\u56FE\u4E66\u9986")?e.full.replace(e.name,"").trim():"",r=i?'<p class="hint">'+i+"</p>":"",a=e.note?"<p>"+e.note+"</p>":"",n=(e.rooms?.filter(u=>this.available.has(u))||[]).length?Ei("enter","primary",de("Box",17)+"\u8FDB\u5165\u5BA4\u5185"):"",s=ln(e)?Ei("guide","soft",de("Route",17)+"\u8DEF\u7EBF"):"";ie("selection").innerHTML=`<header><div class="place-head">${tn(e)}<div><h2>${e.name}</h2><span class="hint">${e.area} \xB7 ${ba[e.kind][0]}</span></div></div>${xs}</header>
    ${a||r?'<div class="place-text">'+r+a+"</div>":""}
    <div class="pair ${n&&s?"trio":""}">${Ei("walk","soft",de("Footprints",17)+"\u5730\u9762\u89C6\u89D2")}${s}${n}</div>
    <button class="avatarEntry" data-cmd="third">${de("Box",16)} \u89D2\u8272\u6F2B\u6E38 <span>\u7B2C\u4E09\u4EBA\u79F0</span>${de("ChevronRight",16)}</button>`,ie("selection").hidden=!1,this.nav.top=!1;let o=Jl(e),l=Math.hypot(this.nav.s.x-e.x,this.nav.s.z-e.z),h=innerWidth,c=innerHeight;h<=690?(o.d*=Math.max(1,Math.min(2.25,.96*c/h)),o.oy=-Math.min(.22,(ie("selection").offsetHeight*.5+6)/c),o.ox=-.023):(o.ox=Math.min(174/h,.19),o.oy=.022,o.d*=Math.max(1,Math.min(1.52,1.38*c/h))),this.nav.go(o,t?Math.min(1850,790+l*1.17):0,l*.25),this.renderHud()}clearCategory(){this.markers.category="all",ie("categories").querySelectorAll("button").forEach(e=>e.classList.toggle("active",e.dataset.category==="all"))}togglePlan(){let e=this.nav;if(e.mode!=="map")return;this.cancelPending();let t=!e.top;if(e.resetInput(),e.top=t,this.guide.active){this.invalidate();return}if(t){this.beforePlan={...e.s};let i=!this.selected&&e.s.d>665?{x:-27,y:0,z:-6,az:0,d:Math.max(1670,1603/e.aspect),ox:0,oy:0}:{az:0};e.go(i,0),this.initialPlan={...e.s}}else{let i=this.beforePlan&&this.initialPlan&&["x","z","az","d","ox","oy"].every(r=>Math.abs(this.initialPlan[r]-e.s[r])<.01);e.go(i?this.beforePlan:{d:Math.min(e.s.d,Math.max(1150,850/e.aspect))},0),this.beforePlan=this.initialPlan=null}this.renderHud()}home(){$t(),this.nav.mode!=="map"&&!this.guide.active&&(this.walkReturn=null,this.exitGround()),this.guide.close(),this.hidePanels(),this.clearCategory(),this.nav.top=!1,this.nav.resetInput(),this.nav.go(this.nav.home(),990)}search(){let e=ie("query").value;ie("slash").hidden=!!e,ie("clear").hidden=!e,ie("results").innerHTML=Su(e,this.available),ie("results").hidden=!1,ie("results").scrollTop=0,this.renderHud()}category(e,t){let i=this.markers.category;if(this.hidePanels(),this.clearCategory(),e===i||e==="all"){this.renderHud();return}this.markers.category=e;for(let a of ie("categories").children)a.classList.toggle("active",a===t);this.markers.enabled=!0;let r=hr.filter(a=>vs(a,e));ie("drawer").innerHTML=ks(t.textContent+"\u5730\u70B9 \xB7 "+r.length)+r.map(a=>Lr(a)).join(""),ie("drawer").hidden=!1,ie("drawer").scrollTop=0,this.renderHud()}openDrawer(e,t=null){let i=dn(ie("drawer"))&&this.drawerMode===e&&!t;if(this.hidePanels(),this.drawerMode=e,i)return;let r=e==="tour",a=ks(r?"\u9009\u62E9\u6F2B\u6E38\u8DEF\u7EBF":t?t.name:"\u5BA4\u5185\u6E38\u89C8 \xB7 "+this.available.size);if(r)a+=this.life.spotMenu(),a+=Ei("lifeSettings","result",de("Trees",18)+'<span class="label">\u6821\u56ED\u6C1B\u56F4<span class="hint">\u5929\u6C14 \xB7 \u73AF\u5883\u97F3 \xB7 \u865A\u62DF\u5B66\u751F</span></span>'+de("ChevronRight",16)),a+=gu,a+=Nl.map((n,s)=>`<button class="result" data-trip="${s}"><span class="roundIcon" style="--accent:${n.color}">${de(n.icon)}</span>
      <span class="label">${n.name}<span class="hint">${n.ids.length} \u7AD9 \xB7 ${tt(n.ids[0]).name} \u81F3 ${tt(n.ids.at(-1)).name}</span></span>${de("Play",18)}</button>`).join(""),a+="<hr>"+Ei("avatarGate","result",de("Box",18)+'<span class="label">\u89D2\u8272\u6F2B\u6E38<span class="hint">\u4ECE\u4E3B\u6821\u95E8\u51FA\u53D1 \xB7 \u7B2C\u4E09\u4EBA\u79F0</span></span>'+de("ChevronRight",16))+Ei("free","result",de("Footprints",18)+'<span class="label">\u81EA\u7531\u6B65\u884C<span class="hint">\u4ECE\u56FE\u4E66\u9986\u524D\u51FA\u53D1</span></span>'+de("ChevronRight",16));else{a+='<p class="hint">\u53C2\u8003\u516C\u5F00\u5B9E\u62CD\u5EFA\u6A21\uFF0C\u5C3A\u5EA6\u4E0E\u90E8\u5206\u9648\u8BBE\u4E3A\u63A8\u4F30\u3002</p>';let n=(t?.rooms||Object.keys(bt)).filter(s=>this.available.has(s));a+=wu(n,!!t)}ie("drawer").innerHTML=a,ie("drawer").hidden=!1,ie("drawer").scrollTop=0,r||ie("inside").classList.add("active"),this.renderHud()}async enterRoom(e,t=0){this.cancelPending(),this.nav.suspendInput();let i=++this.roomRequest;this.loadingRoom=e;let[r,a,,n]=bt[e],s=["halalcafe","fifthcafe"].includes(e)?"\u573A\u9986\u63A8\u5B9A":e==="dorm"?"\u6837\u95F4\u793A\u610F":e==="fiuroom"?"\u5386\u53F2\u53C2\u8003":"\u573A\u666F\u590D\u539F";this.toast("\u6B63\u5728\u8FDB\u5165"+a+"\u2026",25e3);let o,l;try{let h=Promise.all([this.loadRoom(e),yu(e)]);$t();let c=await h;if(o=c[0],l=c[1],this.roomRequest!==i){o.model?.dispose();return}o.activate&&(o=o.activate()),this.loadingRoom=null}catch(h){if(this.roomRequest!==i)return;this.loadingRoom=null,console.error(h),this.toast("\u7A7A\u95F4\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8FDE\u63A5\u540E\u91CD\u8BD5");return}ie("toast").hidden=!0,this.room?this.room.model.dispose():this.nav.mode==="walk"?(this.walkReturn={pose:{...this.nav.s},fov:this.nav.viewFov,third:this.nav.third,arm:this.nav.arm},this.nav.mode="room",this.nav.resetInput()):(this.walkReturn=null,this.enterGround("room")),this.room=o,this.roomId=e,this.floors=l,ie("interiorTitle").innerHTML=un("back","ArrowLeft",this.walkReturn?"\u56DE\u5230\u5BA4\u5916":"\u8FD4\u56DE\u6821\u56ED")+"<div><h2>"+a+'</h2><div class="hint">'+tt(r).name+' \xB7 <a target="_blank" rel="noopener" href="'+n+'">\u5B9E\u62CD\u53C2\u8003 \u2197</a> \xB7 '+s+"</div></div>"+Ei("roam","roomAction",de("Footprints",17)+"\u6B65\u884C"),ie("interiorControls").innerHTML=o.views.map(([h],c)=>'<button data-node="'+c+'">'+h+"</button>").join(""),this.node(t),this.toast("\u70B9\u6B65\u884C\u6216\u6309 WASD \u63A2\u7D22\u5BA4\u5185 \xB7 \u53EF\u5728\u8BBE\u7F6E\u91CC\u8C03\u6574\u901F\u5EA6\u548C\u89C6\u89D2")}node(e){e=Math.max(0,Math.min(e||0,this.room.views.length-1));let t=this.room.views[e];this.nodeIndex=e,this.nav.roomFloor=null,this.nav.mode="room";let i=ie("interiorTitle").querySelector(".roomAction");i&&(i.classList.remove("active"),i.innerHTML=de("Footprints",17)+"\u6B65\u884C",i.title="\u5BA4\u5185\u6B65\u884C"),this.nav.resetInput(),this.nav.go(hu(t),0);for(let r of ie("interiorControls").children)r.classList.toggle("active",+r.dataset.node===e);this.invalidate()}roam(e){if(!this.room||!this.floors)return;if(this.nav.mode==="roomwalk"){this.node(this.nodeIndex);return}let t=this.nodeIndex,i=null,r=null;for(let n=0;n<this.room.views.length;n++){let s=(t+n)%this.room.views.length,[,o,,l]=this.room.views[s],h=this.floors[s],c=h?.start(o,l);if(c){s!==t&&this.node(s),i=c,r=h;break}}if(!i){this.toast("\u8BF7\u9009\u62E9\u5176\u4ED6\u89C2\u666F\u70B9");return}this.nav.cut=!0,this.nav.roomFloor=r,this.nav.mode="roomwalk",this.nav.go({x:i.x,z:i.z,y:i.floor+1.589},0);let a=ie("interiorTitle").querySelector(".roomAction");a.innerHTML=de("RotateCcw",16)+"\u590D\u4F4D",a.title="\u56DE\u5230\u89C2\u666F\u70B9",a.classList.add("active"),this.toast(t===this.nodeIndex?this.nav.controls.hint():"\u5DF2\u5207\u6362\u81F3\u53EF\u6B65\u884C\u7684\u89C2\u666F\u70B9"),this.nav.controls.beginWalk(e)}enterGround(e){this.saveView={s:{...this.nav.s},top:this.nav.top,selected:this.selected},this.hidePanels(),this.nav.resetInput(),this.nav.mode=e,this.nav.top=!1,this.renderHud()}switchCamera(){!["walk","guide"].includes(this.nav.mode)||this.loadingRoom||(this.nav.third=!this.nav.third,this.nav.arm=null,this.nav.cut=!0,this.nav.gait="idle",this.guide.active||this.cameraLabel(),this.invalidate())}cameraLabel(){let e=ie("interiorControls").querySelector('[data-cmd="switchCamera"]');if(!e)return;let t=this.nav.third;e.innerHTML=de(t?"Eye":"Box",16)+(t?"\u7B2C\u4E00\u4EBA\u79F0":"\u7B2C\u4E09\u4EBA\u79F0"),e.title="C \u5207\u6362\u89C6\u89D2",e.setAttribute("aria-keyshortcuts","C");let i=ie("interiorTitle").querySelector("h2");i&&(i.textContent=this.spot?"\u6BD5\u4E1A\u7559\u5F71":t?"\u89D2\u8272\u6F2B\u6E38":"\u81EA\u7531\u6B65\u884C")}walkTools(){ie("interiorControls").innerHTML=Ei("switchCamera","","")+(this.spot?Ei("photo","gradePhoto",de("Camera",17)+"\u62CD\u7EAA\u5FF5\u7167"):Ei("walkReset","",de("RotateCcw",17)+"\u56DE\u8D77\u70B9"))+Ei("back","",de("Map",17)+(this.spot?"\u8FD4\u56DE\u6821\u56ED":"\u9000\u51FA\u6B65\u884C")),this.cameraLabel()}walk(e,t,i=!1){this.nav.third=i,this.nav.arm=null,this.enterGround("walk"),ie("interiorTitle").innerHTML=un("back","ArrowLeft","\u8FD4\u56DE\u6821\u56ED")+'<div><h2>\u81EA\u7531\u6B65\u884C</h2><div class="hint">\u4ECE'+e.name+"\u9644\u8FD1\u51FA\u53D1</div></div>",this.walkStart=e,this.nav.go(Kl(e),0),this.walkTools(),this.toast(this.nav.controls.hint(),1750),this.nav.controls.beginWalk(t)}exitGround(){if(this.cancelPending(),this.roomRequest++,this.hidePanels(!1),this.floors=null,this.nav.roomFloor=null,this.nav.resetInput(),this.nav.mode="map",this.room?.model.dispose(),this.room=null,this.roomId=null,this.walkReturn){let e=this.saveView,t=this.walkReturn;this.walkReturn=null,this.walk(this.walkStart,void 0,t.third),this.saveView=e,this.nav.restore(t.pose,t.fov,t.arm),this.toast("\u5DF2\u56DE\u5230\u5BA4\u5916",1500);return}this.nav.third=!1,this.spot=null,this.nav.portrait=!1,this.nav.top=this.saveView.top,this.nav.go(this.saveView.s,0),this.saveView.selected&&(this.selected=this.saveView.selected,ie("selection").hidden=!1),ie("toast").hidden=!0,this.renderHud()}startTrip(e){this.hidePanels(),this.nav.top=!1,this.activeTrip=Nl[e],this.index=0,this.playing=!0,this.goStop(0)}goStop(e){clearTimeout(this.next);let t=this.activeTrip;this.index=(e+t.ids.length)%t.ids.length;let i=tt(t.ids[this.index]),r=Jl(i);r.d*=innerWidth<690?1.5:1.22;let a=Math.hypot(r.x-this.nav.s.x,r.z-this.nav.s.z),n=this.playing?2400:1100;this.nav.go({...r,ox:0,oy:0},n,Math.max(48,a*.39)),this.playing&&this.planStop(n+4900),this.tripHUD()}planStop(e){clearTimeout(this.next),this.next=setTimeout(()=>{if(this.activeTrip){if(this.index+1>=this.activeTrip.ids.length){this.pauseTrip(),this.toast("\u5DF2\u5230\u8FBE\u6700\u540E\u4E00\u7AD9");return}this.goStop(this.index+1)}},e)}pauseTrip(){clearTimeout(this.next),this.playing=!1,this.tripHUD()}tripHUD(){let{name:e,ids:t}=this.activeTrip;ie("tour").innerHTML='<div class="copy"><div class="hint">'+e+" \xB7 "+(this.index+1)+" / "+t.length+"</div><strong>"+tt(t[this.index]).name+"</strong></div>"+un("prev","ChevronLeft","\u4E0A\u4E00\u7AD9")+'<button class="play" data-cmd="play" aria-label="'+(this.playing?"\u6682\u505C":"\u7EE7\u7EED")+'">'+de(this.playing?"Pause":"Play",18)+"</button>"+un("next","ChevronRight","\u4E0B\u4E00\u7AD9")+un("exit","X","\u9000\u51FA\u6F2B\u6E38")+'<div class="track" style="width:calc((100% - 30px)*'+(this.index+1)/t.length+')"></div>',this.renderHud()}endTrip(e=!0){clearTimeout(this.next),this.activeTrip=null,ie("tour").hidden=!0,this.renderHud(),e&&this.home()}togglePanel(e){this.cancelPending();let t=dn(ie("settings"))&&this.panel===e;ie("drawer").hidden=ie("results").hidden=!0,this.panel=t?"":e,ie("time").classList.toggle("active",this.panel==="time"),ie("layers").classList.toggle("active",this.panel==="layers");let i=ie("settings");if(i.hidden=t,t){this.renderHud();return}if(e==="time"){if(i.innerHTML=ks("\u65E5\u7167\u4E0E\u5B63\u8282")+'<div id="sunMount"></div><div class="skyModes modes" role="group" aria-label="\u5929\u7A7A\u6A21\u62DF"></div>',$l(this,ie("sunMount")),!this.guide.active){let a=document.createElement("button");a.id="startStudy",a.innerHTML=de("Play",14)+"\u65E5\u7167\u5EF6\u65F6",a.title="\u4ECE\u65E5\u51FA\u524D\u5230\u65E5\u843D\u540E \xB7 36 \u79D2",a.onclick=()=>this.study.start(),i.querySelector("header h2").after(a)}let r=i.querySelector(".skyModes");r.innerHTML=["\u6674\u5929","\u8584\u4E91","\u9634\u5929"].map((a,n)=>{let s=[0,.48,1][n],o=this.cover===s;return'<button data-sky="'+s+'" class="'+(o?"active":"")+'" aria-pressed="'+o+'">'+a+"</button>"}).join(""),i.insertAdjacentHTML("beforeend",'<button class="row" data-cmd="lifeSettings">\u5929\u6C14\u4E0E\u73AF\u5883\u97F3'+de("ChevronRight",17)+"</button>"),this.life?.controls()}else{let r=(a,n,s)=>'<div class="row">'+n+'<button class="switch" role="switch" aria-label="'+n+'" aria-checked="'+s+'" data-cmd="'+a+'"></button></div>';i.innerHTML=ks("\u663E\u793A\u8BBE\u7F6E")+'<button class="row" data-cmd="lifeSettings">\u6821\u56ED\u6C1B\u56F4'+de("ChevronRight",17)+'</button><button class="row" data-cmd="lookSettings" aria-controls="lookPanel" aria-haspopup="dialog">\u6F2B\u6E38\u8BBE\u7F6E'+de("ChevronRight",17)+"</button>"+r("labels","\u5730\u70B9\u6807\u6CE8",this.markers.enabled)+r("reflect","\u6C34\u9762\u5012\u5F71",this.effects.reflect)+r("motion","\u6C34\u9762\u5FAE\u6CE2",this.effects.motion)+'<div class="row"><b>\u753B\u9762\u7CBE\u5EA6</b></div><div class="modes">'+["\u6D41\u7545","\u5747\u8861","\u9AD8\u6E05"].map((a,n)=>'<button data-level="'+n+'" class="'+(this.effects.level===n?"active":"")+'">'+a+"</button>").join("")+"</div>"}this.renderHud()}setTime(e,t=this.date){if(!Number.isFinite(e))return;let i=Ss(t)&&t!==this.date;i&&(this.date=t),this.hour=Math.max(0,Math.min(1439,Math.round(e*60)))/60,i&&ie("sunMount")?$l(this,ie("sunMount")):Ds(this),this.world.setHour(this.hour,this.date,this.cover),this.invalidate()}async fullscreen(){try{return document.fullscreenElement?await document.exitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():(this.declutter=!this.declutter,this.toggleClean()),!0}catch{return ie("lookPanel").open||this.toast("\u6B64\u6D4F\u89C8\u5668\u65E0\u6CD5\u5207\u6362\u5168\u5C4F"),!1}}toggleClean(){for(let e of["brand","tools","time","rightRail","categories","bottomActions","credit","scale"])e!=="tools"&&(ie(e).style.visibility=this.declutter?"hidden":"");ie("tools").style.opacity=this.declutter?.55:1,ie("full").innerHTML=de(this.declutter?"Minimize":"Maximize")}command(e,t,i){let r=this.selected;switch(e){case"roam":this.cancelPending(),this.roam(i);break;case"guide":this.guide.open(r);break;case"back":this.exitGround();break;case"third":this.walk(r,i,!0);break;case"avatarGate":this.walk(tt(105),i,!0);break;case"switchCamera":this.switchCamera();break;case"walk":this.walk(r,i);break;case"walkReset":this.cancelPending(),this.nav.resetInput(),this.nav.go(Kl(this.walkStart),0);break;case"free":this.walk(tt(91),i);break;case"enter":{let a=r.rooms.filter(n=>this.available.has(n));a.length>1?this.openDrawer("room",r):this.enterRoom(a[0]);break}case"prev":this.goStop(this.index-1);break;case"next":this.goStop(this.index+1);break;case"exit":this.endTrip();break;case"play":this.playing?this.pauseTrip():(this.playing=!0,this.goStop(this.index+1));break;case"lifeSettings":this.life.preferences();break;case"photo":this.spot&&!this.nav.third&&this.switchCamera(),ie("cameraButton").click();break;case"lookSettings":this.nav.controls.openSettings();break;case"labels":case"reflect":case"motion":{let a=t.getAttribute("aria-checked")!=="true";t.setAttribute("aria-checked",a),e==="labels"?this.markers.enabled=a:this.effects[e]=a,this.invalidate();break}}}bind(){wd(),ie("categories").innerHTML=bd.map(([t,i,r])=>'<button class="'+(t==="all"?"active":"")+'" data-category="'+t+'">'+de(r,19)+i+"</button>").join("");let e={homeLogo:()=>this.home(),reset:()=>this.home(),north:()=>this.nav.go({az:0},540),zoomIn:()=>this.nav.zoom(.685),zoomOut:()=>this.nav.zoom(1.46),viewMode:()=>this.togglePlan(),perspective:()=>this.nav.go({tilt:this.nav.s.tilt<24?42:this.nav.s.tilt<62?76:16},480),clear:()=>{ie("query").value="",ie("query").focus(),this.search()},inside:()=>this.openDrawer("room"),start:()=>this.openDrawer("tour"),layers:()=>this.togglePanel("layers"),time:()=>this.togglePanel("time"),full:()=>this.fullscreen(),info:()=>{this.cancelPending(),this.activeTrip&&this.pauseTrip(),this.guide.playing&&this.guide.play(!1),this.hidePanels(!1),ie("about").innerHTML=Sd();for(let t of ie("about").querySelectorAll("a:not([download])"))t.target="_blank",t.rel="noopener noreferrer";for(let t of ie("about").querySelectorAll("a[download]"))t.href=Fr(t.getAttribute("href"));ie("about").showModal()}};for(let[t,i]of Object.entries(e))ie(t).onclick=i;document.addEventListener("click",t=>{if(t.target===ie("about")||t.target===ie("lookPanel")){let a=t.target.getBoundingClientRect();(t.clientX<a.left||t.clientY<a.top||t.clientX>a.right||t.clientY>a.bottom)&&t.target.close()}let i=t.target.closest("button");if(!i)return;let r=i.dataset;"close"in r?i.closest("dialog")?i.closest("dialog").close():i.closest("#settings")?this.togglePanel(this.panel):this.hidePanels():r.spot?this.life.graduate(+r.spot):r.place?this.select(tt(r.place)):r.category?this.category(r.category,i):r.room?this.enterRoom(r.room):r.filter!=null?(bu(ie("drawer"),r.filter),this.renderHud()):r.node!=null?(this.cancelPending(),this.node(+r.node)):r.summer!=null?this.summer.start():r.trip!=null?this.startTrip(+r.trip):r.cmd?this.command(r.cmd,i,t):r.sun?this.setTime(+r.sun):r.sky!=null?this.life.setWeather(+r.sky==0?"sun":+r.sky==1?"grey":"cloud"):r.level&&(this.effects.level=+r.level,this.world.setQuality?.(this.effects.level),document.querySelectorAll("[data-level]").forEach(a=>a.classList.toggle("active",a===i)),this.invalidate())}),ie("searchBar").onsubmit=t=>{t.preventDefault(),ie("results").querySelector("button")?.click()},ie("query").addEventListener("input",()=>this.search()),ie("query").addEventListener("focus",()=>{this.cancelPending(),ie("settings").hidden=ie("selection").hidden=ie("drawer").hidden=!0,this.selected&&this.nav.go({ox:0,oy:0},280),this.selected=null,this.search()}),ie("query").addEventListener("keydown",t=>{t.isComposing||t.key==="ArrowDown"&&(ie("results").querySelector("button")?.focus(),t.preventDefault())}),ie("results").onkeydown=t=>{if(t.key==="ArrowDown"||t.key==="ArrowUp"){let i=[...ie("results").querySelectorAll("button")],r=i.indexOf(t.target);t.key==="ArrowDown"?i[r+1]?.focus():r>0?i[r-1]?.focus():ie("query").focus(),t.preventDefault()}},document.addEventListener("fullscreenchange",()=>{ie("full").innerHTML=de(document.fullscreenElement?"Minimize":"Maximize"),ie("full").title=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"}),addEventListener("keydown",t=>{if(!(t.isComposing||t.defaultPrevented||document.querySelector("dialog[open]")||!this.nav.enabled||this.summer.active)){if(this.guide.active){t.key==="Escape"?dn(ie("settings"))?this.togglePanel(this.panel):this.guide.walking?this.guide.overview():this.guide.close(!0):t.code==="Space"&&this.guide.walking&&t.target.tagName!=="BUTTON"&&(this.guide.play(!this.guide.playing),t.preventDefault());return}if(t.key==="Escape"){if(t.repeat)return;if(this.loadingRoom){this.cancelPending();return}this.nav.mode!=="map"&&dn(ie("settings"))?this.hidePanels(!1):this.nav.mode!=="map"?this.exitGround():this.activeTrip?this.endTrip():(this.roomRequest++,this.hidePanels(),this.clearCategory(),this.renderHud())}else t.key==="/"&&document.activeElement!==ie("query")&&this.nav.mode==="map"&&!this.activeTrip?(t.preventDefault(),ie("query").focus()):t.code==="Space"&&this.activeTrip&&t.target.tagName!=="BUTTON"&&(this.command("play"),t.preventDefault())}}),this.nav.controls=Cu(this)}};var Lu=`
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
}`,Iu=`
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
`;function Du(e,t=1.75){return new _t({vertexShader:Lu,uniforms:{windowDepth:{value:null},wallDepth:{value:null},beamMatrix:{value:new lt},beamTexel:{value:new ht},beamColor:{value:new U},beamDir:{value:new U},transferP:{value:null},transferN:{value:null},cellOrigin:{value:new vt(0,0,0,0)},cellSize:{value:new U(1,1,1)},windowGain:{value:new U(1,1,1)},skyBlend:{value:new U(1,0,0)},radiance:{value:e},outsideCampus:{value:null},facades:{value:new vt(-1,-1,-1,-1)},exposure:{value:t},floorMatrix:{value:new lt},floorFactor:{value:0},floorTexture:{value:null}},side:Lt,fragmentShader:Iu+`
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
    }`})}var $x=Iu+Ir+`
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
`;function Uu(e,t){return new _t({uniforms:{...e,radiance:{value:t}},vertexShader:Lu,fragmentShader:$x,side:Lt})}function ku(e){let t=new lr(7900,7900,56,56);t.rotateX(-Math.PI*.5);let i=t.attributes.position.count;t.setAttribute("nrm",new Et(Array(i).fill([0,1,0,0]).flat(),4)),t.setAttribute("pigment",new Et(Array(i).fill([.572,.688,.369,8/255]).flat(),4)),t.setAttribute("chart",new Et(new Float32Array(2*i),2)),t.setAttribute("baked",new Et(new Float32Array(3*i).fill(1),3));let r=new St(t,e);return r.renderOrder=-100,r}function Nu(e){let t=`
    varying vec2 q;
    void main(){
      q=uv;
      gl_Position=vec4(position.xy,0.,1.);
    }`,i=new St(new lr(2,2),null);i.frustumCulled=!1;let r=new os,a=new jt(4,4,{generateMipmaps:!1,minFilter:Rt,magFilter:Rt,samples:e.getContext().getContextAttributes()?.antialias?2:0}),n={value:a.texture},s=new jt(4,4,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:qt,magFilter:Rt}),o={value:new ht},l={value:0},h={depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:t},c=new _t({...h,uniforms:{screenColor:n,texel:o},fragmentShader:`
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
      }`}),u=new _t({...h,uniforms:{screenColor:n,bloom:{value:s.texture},gain:l,texel:o},fragmentShader:`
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
      }`}),d=0,m=0;function g(x,f,p){let y=e.domElement.width,v=e.domElement.height;if(y<32||v<32)return e.render(x,f);(y!==d||v!==m)&&(a.setSize(y,v),s.setSize(Math.ceil(y*.5),Math.ceil(v*.5)),o.value.set(1/y,1/v),d=y,m=v),e.setRenderTarget(a),e.render(x,f),l.value=.352*(1-p)*(1-p),e.setRenderTarget(s),i.material=c,e.render(i,r),e.setRenderTarget(null),i.material=u,e.render(i,r)}return{draw:g}}var Ns=`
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
`,Qx=Ns+`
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
}`,ey=Ir+`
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
}`;function ty(e,t,i){let r=[],a=[],n=[],s=[],o=[],l=[];function h(A,S,L,b,w=0,C=0,O=-1,F=0,B=0){r.push(A.x,A.y,A.z),a.push(S.x,S.y,S.z),n.push(L,b),s.push(w,C,0,O),o.push(F,B)}let c=0,u=new U(0,1,0),d=new U(1,0,0),m=new U,g=new U,x=new U,f=new U,p=new U,y=new U,v=new U;for(let A=0;A<t;A++,c+=8){m.fromArray(e,c),g.fromArray(e,c+4),x.subVectors(g,m).normalize(),f.crossVectors(Math.abs(x.y)>.99?d:u,x).normalize(),p.crossVectors(x,f);let S=A<2?11:A<8?7:4,L=r.length/3;for(let b=0;b<S;b++){let w=b*2*Math.PI/S;y.copy(f).multiplyScalar(Math.cos(w)).addScaledVector(p,Math.sin(w)),v.copy(m).addScaledVector(y,e[c+3]),h(v,y,0,0),v.copy(g).addScaledVector(y,e[c+7]),h(v,y,0,1);let C=L+2*b,O=L+2*((b+1)%S);l.push(C,O,O+1,C,O+1,C+1)}}for(let A=0;A<i;A++,c+=12){v.fromArray(e,c),y.fromArray(e,c+4);let S=r.length/3;for(let[L,b]of[[0,0],[1,0],[1,1],[0,1]])h(v,y,L,b,e[c+3],e[c+7],e[c+8],e[c+9],e[c+10]);l.push(S,S+1,S+2,S,S+2,S+3)}let _=new cs;_.setIndex(l),_.setAttribute("position",new Et(r,3)),_.setAttribute("normal",new Et(a,3)),_.setAttribute("uv",new Et(n,2)),_.setAttribute("spray",new Et(s,4)),_.setAttribute("variation",new Et(o,2));let T=new Bc(new Float32Array(4*512),4);return T.setUsage(wc),_.setAttribute("stem",T),_.instanceCount=0,_}async function zu(e,t){let[i,r]=await Promise.all([wt("./models/branches.bin"),Ki("./models/sprays.webp",{mips:!0})]),a=new qi,n=[],s=0;for(let h=0;h<8;h++){let[c,u]=new Uint32Array(i,s,2),d=c*8+u*12;s+=8;let m=ty(new Float32Array(i,s,d),c,u),g=new _t({vertexShader:Qx,fragmentShader:ey,uniforms:{...e,sprays:{value:r},kind:{value:h}},side:Lt}),x=new St(m,g);x.frustumCulled=!1,x.renderOrder=52,a.add(x),n.push(m),s+=d*4}if(s!==i.byteLength)throw Error("Invalid branch geometry");let o=new U(1e6,0,0);function l(h){if(!o.equals(h)){o.copy(h);for(let c of n)c.instanceCount=0;for(let c=0;c<t.length;c+=5){let u=t[c],d=t[c+1],m=t[c+2],g=t[c+3],x=t[c+4],f=Math.min(52,3.88*m+7);if((u-h.x)**2+(d-h.z)**2+(.5*m-h.y)**2>=f**2)continue;let p=n[g],y=p.attributes.stem;p.instanceCount<y.count&&y.setXYZW(p.instanceCount++,u,d,m,x)}for(let c of n)c.attributes.stem.needsUpdate=!0}}return Object.assign(a,{update:l})}function Ou(e,t){let i=`
    vec3 fogColor(vec3 pos,vec3 shade){
      float haze=clamp((distance(cameraPosition,pos)-165.)*.000134,0.,.75);
      return mix(shade,horizon,haze);
    }`,r=new _t({uniforms:e,side:Lt,vertexShader:`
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
   }`,fragmentShader:"varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}"}),a=new _t({uniforms:{...e,atlas:{value:t}},vertexShader:`
   ${Ns}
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
   }`});return{body:r,grove:a}}function Fu(e){if(e.userData.brief)return;let t=e.attributes.position.array,i=e.index.array,r=e.attributes.pigment.array,a=[];for(let n=0;n<i.length;n+=3){let s=i[n]*3,o=i[n+1]*3,l=i[n+2]*3,h=t[o]-t[s],c=t[o+1]-t[s+1],u=t[o+2]-t[s+2],d=t[l]-t[s],m=t[l+1]-t[s+1],g=t[l+2]-t[s+2],x=c*g-u*m,f=u*d-h*g,p=h*m-c*d;x*x+f*f+p*p<3.4||f<0&&x===0&&p===0&&r[i[n]*4+3]!==12||a.push(i[n],i[n+1],i[n+2])}e.userData.brief=new mt(Uint32Array.from(a),1),e.userData.original=e.index}function Bu(e){let t=new Float32Array(e),i=new Bt,r=new Sl(t,4);i.setAttribute("position",new ma(r,3,0,!1)),i.setAttribute("strength",new ma(r,1,3,!1));let a={value:0},n={value:720},s=new _t({transparent:!0,depthTest:!0,depthWrite:!1,blending:ts,toneMapped:!1,uniforms:{gain:a,height:n},vertexShader:`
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
    }`}),o=new Hc(i,s);return o.frustumCulled=!1,o.renderOrder=6,o.visible=!1,o.update=(l,h,c)=>{o.visible=!!l.isPerspectiveCamera&&c<.88&&l.position.y<440,o.visible&&(n.value=h,a.value=Math.pow(1-c,1.5)*.78)},o}async function iy(e){let[t,i,r,a]=await Promise.all([Gs("./models/trees.f32"),Gs("./models/citytrees.f32"),Ki("./models/crowns.webp",{mips:!0}),Ki("./models/winter.webp",{mips:!0})]),n=new Float32Array((t.byteLength+i.byteLength)/4),s=new lr(1,1);n.set(new Float32Array(t)),n.set(new Float32Array(i),t.byteLength/4);let o=new cs;o.index=s.index,o.attributes=s.attributes;let l=new jc(n,5);o.setAttribute("arbor",new ma(l,4,0)),o.setAttribute("seed",new ma(l,1,4)),o.instanceCount=n.length/5;let h=new _t({uniforms:{...e,atlas:{value:r},tracery:{value:a},detailed:{value:0},pass:{value:0}},side:Lt,vertexShader:Ns+`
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
    }`,fragmentShader:Ir+`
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
    }`}),c=new St(o,h);return c.frustumCulled=!1,c.renderOrder=50,c.detail=await zu(e,n),c}function Hu(e,t){let i=new Ui(-t,t,t,-t,.5,2800),r=new jt(e,e,{depthTexture:new va(e,e,bi),minFilter:Dt,magFilter:Dt,generateMipmaps:!1});r.depthTexture.minFilter=r.depthTexture.magFilter=Dt;let a=new lt;function n(s,o){i.position.copy(o).addScaledVector(s,1360),i.lookAt(o),i.updateMatrixWorld(),a.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}return{cam:i,rt:r,matrix:a,place:n}}async function Vu(e,{quality:t=2,lighting:i=!0}={}){let r=new ls,a=Nu(e),{uniforms:n,change:s}=Es(),[o,l,h,c,u,d,m,g]=await Promise.all([Ms("campus",le=>Uu(n,le),i),iy(n),Bl("soil",!0),Ki("./models/night.webp",{mips:!0}),Ki("./models/skyline.webp"),Ki("./models/clouds.webp",{mips:!0,repeat:!0}),wt("./models/campus-lamps.f32"),kd()]);n.groundAO.value=h,n.nightMap.value=c,n.streetscape.value=u,n.formations.value=d,n.surfaceMap.value=g,i||(o.material.uniforms.radiance.value=new or(new Uint8Array([255,255,255,255]),1,1)),i||(o.material.uniforms.radiance.value.needsUpdate=!0);let x=Bu(m);r.add(x);let f=ku(o.material),p=qd(n);r.background=new st(14872056),r.add(o.group,f,l,l.detail,p);let y=gd(r,o.material),v=new El({side:Lt,depthPacking:xl});v.colorWrite=!1;let _=Hu(t>1?4096:2048,825),T=Hu(t>1?2048:1024,94);n.shadowSize.value=_.rt.width,n.shadowTransform.value=_.matrix,n.shadowDepth.value=_.rt.depthTexture,n.closeTransform.value=T.matrix,n.closeDepth.value=T.rt.depthTexture;let A=!0,S=new U(-2e3,0,0),L=new U,b=new U,w=new It,C=new jt(t>1?768:384,t>1?512:256,{generateMipmaps:!1});n.mirrorMap.value=C.texture;let O=new U,F=o.group.children.at(-1),B=Ou(n,l.material.uniforms.atlas.value),q=l.material,D=o.group.children.filter(le=>le.isMesh&&!le.name.match(/^[1-9]/));function X(le){F.visible=!1;for(let H of D){let ee=H.geometry;Fu(ee),ee.setIndex(ee.userData.brief),H.material=B.body}for(let H of o.group.children)H.name.match(/^[1-9]/)&&(H.visible=!1);l.material=B.grove,f.material=B.body,e.render(r,le);for(let H of D)H.geometry.setIndex(H.geometry.userData.original),H.material=o.material;l.material=q,f.material=o.material}function V(le,H,ee){let ce=y.mesh.visible;y.mesh.visible=!1,le.place(n.sun.value,H);let pe=o.material;F.visible=f.visible=p.visible=!1;for(let Z of o.group.children)Z.isMesh&&(Z.material=v,!ee&&Z.geometry.userData.temporary!==!0&&(Z.userData.was=Z.visible,Z.visible=!Z.name.match(/^[1-9]/)));let we=ee?n.closeDepth:n.shadowDepth;we.value=null,l.material.uniforms.pass.value=1,e.setRenderTarget(le.rt),e.render(r,le.cam),e.setRenderTarget(null);for(let Z of o.group.children)Z.isMesh&&(Z.material=pe,ee||(Z.visible=Z.userData.was));we.value=le.rt.depthTexture,l.material.uniforms.pass.value=0,F.visible=f.visible=p.visible=!0,y.mesh.visible=ce}function Q(le){w.copy(le),w.position.y=.064-le.position.y,w.up.set(0,-1,0),le.getWorldDirection(O),O.y*=-1,O.add(w.position),w.lookAt(O),w.updateMatrixWorld(),n.mirrorTransform.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),n.mirroring.value=1,n.hasMirror.value=0,n.mirrorMap.value=null,f.visible=!1,e.setRenderTarget(C),e.render(r,w),e.setRenderTarget(null),f.visible=!0,n.mirrorMap.value=C.texture,n.mirroring.value=0,n.hasMirror.value=1}function ne(le,H,ee=!0,ce=0,pe=!1){if(le.updateMatrixWorld(),n.clock.value=ce,n.eyeHeight.value=le.position.y,n.ortho.value=+!!le.isOrthographicCamera,x.visible=!1,l.detail.visible=!1,q.uniforms.detailed.value=0,pe)return X(le);o.update(le,t===0?.65:1),A&&(V(_,L,!1),S.x=-3e3,A=!1),le.position.y<140&&t!==0?(b.copy(le.position).lerp(H,.44),b.y=6,S.distanceTo(b)>26&&(V(T,b,!0),S.copy(b)),n.nearSize.value=T.rt.width):n.nearSize.value=0,ee&&le.isPerspectiveCamera&&le.position.y<276?Q(le):n.hasMirror.value=0,le.position.y<55&&le.isPerspectiveCamera&&(l.detail.update(le.position),l.detail.visible=!0,q.uniforms.detailed.value=1),F.visible=le.position.y<230,t&&x.update(le,e.domElement.height,n.day.value),t&&n.day.value<.963&&le.isPerspectiveCamera?a.draw(r,le,n.day.value):e.render(r,le)}function ue(le,H,ee){s(le,H,ee),A=!0}function Ne(le){let H=le===2,ee=[1536,2560,4096][le],ce=[768,1536,2048][le];_.rt.setSize(ee,ee),T.rt.setSize(ce,ce),n.shadowSize.value=ee,n.nearSize.value=0,n.shadowDepth.value=_.rt.depthTexture,n.closeDepth.value=T.rt.depthTexture,C.setSize(H?896:512,H?576:320),t=le,A=!0}return{live:y,scene:r,render:ne,setHour:ue,setQuality:Ne,model:o,u:n,trees:l,sky:p,detailsChanged(){S.x=-3e3}}}var Ti=e=>document.getElementById(e),ur=Ti("view"),Ke=new URLSearchParams(location.search),ry=matchMedia("(prefers-reduced-motion: reduce)").matches,Gu=new Set(_d),zs=e=>Ti("loading").querySelector(".status").textContent=e;async function ay(e){let[t,i,r]=await Promise.all([Mn(e),Ms("room-"+e,n=>Du(n,bt[e][4])),ws(e)]);Hd(i,r);let a=new ls;return a.background=new st("#cadbe8"),a.add(i.group),{model:i,scene:a,views:t.views}}async function ny(){let e=document.createElement("canvas").getContext("webgl2"),t=e?.getExtension("WEBGL_debug_renderer_info"),i=!e||!!(t&&/swiftshader|llvmpipe|software/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)));e?.getExtension("WEBGL_lose_context")?.loseContext();let r=Ke.has("aa")||!i&&!Ke.has("noaa"),a=null;if(Ke.has("cpu")||i&&!Ke.has("gpu"))try{a=await jd(ur)}catch(s){console.warn("Canvas renderer unavailable",s)}let n=a?.renderer;if(!n){let s=ur.getContext("webgl2",{alpha:!1,antialias:r,powerPreference:"high-performance"});if(!s)throw Error("WebGL2");n=new td({canvas:ur,context:s,antialias:r})}return{renderer:n,fallback:a,softwareOnly:i}}async function sy(){let{renderer:e,fallback:t,softwareOnly:i}=await ny(),r=matchMedia("(max-width: 690px)").matches,a=/^[0-2]$/.test(Ke.get("q")||"")?Number(Ke.get("q")):i||r?1:2,n={level:a,reflect:a>0,motion:a===2&&!ry&&!i},s=yd({canvas:ur,renderer:e,fallback:t,softwareOnly:i,effects:n}),o=s.invalidate,l=new cu(ur,o),h=Gd(e,t);s.resizeBuffer(),l.resize();let c=t?.world||await Vu(e,{quality:a});return Qe(t?"wasm-world":"webgl-world"),c.setQuality?.(a),{world:c,renderer:e,fallback:t,effects:n,loop:s,navigation:l,renderRoom:h}}async function oy(){Qe("boot"),zs("\u6B63\u5728\u8F7D\u5165\u5EFA\u7B51\u4E0E\u6E56\u5CB8");let e=document.documentElement.hasAttribute("data-demo")||Ke.has("3d")||Ke.has("zones")||Ke.has("third")||Ke.has("spot")||Ke.has("weather")||Ke.has("students");dt?.entered&&!Ke.has("full")?await ld(dt,Ke):!dt&&e&&!Ke.has("full")&&await od(Ke);let[t]=await Promise.all([sy(),hd()]),{world:i,renderer:r,fallback:a,effects:n,loop:s,navigation:o,renderRoom:l}=t,{invalidate:h}=s;dt?.follow(()=>{i.detailsChanged(),h()},()=>{let S=Ti("zoneRetry");S.hidden=!1,S.onclick=()=>{S.hidden=!0,dt.retryDetails()||Vs()}}),zs("\u6B63\u5728\u51C6\u5907\u6821\u56ED\u5149\u5F71");let c=new Pu({world:i,nav:o,invalidate:h,available:Gu,effects:n,renderRoom:l,loadRoom:a?S=>a.loadRoom(S,bt[S][4]):ay}),u=Id(c),d=Ld(c),m=Td({canvas:ur,nav:o,session:c,world:i,renderer:r,engine:a,invalidate:h});o.enabled=!0;let g=Number(Ke.get("cloud"));Ke.has("cloud")&&[0,.48,1].includes(g)&&(c.cover=g);let x=Number(Ke.get("hour"));(Ke.has("date")||Ke.has("hour")||Ke.has("cloud"))&&c.setTime(Ke.has("hour")&&Number.isFinite(x)?x:c.hour,Ke.get("date")),c.life=new Ls(c,Ke);let f=tt(Ke.get("place")),p=tt(Ke.get("walk"))||!Ke.has("route")&&Ke.has("third")&&(tt(Ke.get("third"))||tt(105)),y=Ke.get("room"),v=/^(\d{1,3}),(\d{1,3})$/.exec(Ke.get("route")||""),_=v&&tt(v[1]),T=v&&tt(v[2]),A=Number(Ke.get("view"));Ke.get("tour")==="day"?(zs("\u6B63\u5728\u51C6\u5907\u5929\u5546\u4E00\u65E5"),await c.summer.start(Number(Ke.get("stop"))-1,Ke.get("paused")!=="1")):Gu.has(y)?(zs("\u6B63\u5728\u51C6\u5907\u5BA4\u5185\u91C7\u5149"),await c.enterRoom(y,Number.isSafeInteger(A)&&A>=1?A-1:0)):Ps.includes(+Ke.get("spot"))?c.life.graduate(+Ke.get("spot")):p?c.walk(p,void 0,Ke.has("third")):_!==T&&ln(_)&&ln(T)?(await c.guide.open(T,_.id),c.guide.active&&o.go(c.guide.path.framing(o.aspect),0)):f&&c.select(f,!1),Ke.get("top")==="1"&&o.mode==="map"&&c.togglePlan(),s.start({session:c,world:i,navigation:o,renderRoom:l,overlays:[u,d,m]}),await new Promise(requestAnimationFrame),window.campusInstant&&(Ti("loading").hidden=!0),await window.campusInstant?.upgrade(o),Ti("loading").style.opacity=0,Ti("loading").style.pointerEvents="none",setTimeout(()=>Ti("loading").hidden=!0,400),window.ready=!0,Qe("interactive"),Ke.get("lapse")==="1"&&c.study.start(Ke.get("paused")!=="1"),addEventListener("resize",()=>{o.resize(),h()}),ur.addEventListener("webglcontextlost",S=>{S.preventDefault(),c.toast("\u56FE\u5F62\u4E0A\u4E0B\u6587\u4E2D\u65AD\uFF0C\u6B63\u5728\u6062\u590D\u2026",1e4)}),ur.addEventListener("webglcontextrestored",()=>location.reload())}oy().catch(e=>{dt?.pause(),window.campusInstant?.failed(),console.error(e);let t=e.message==="WebGL2"?"\u5F53\u524D\u6D4F\u89C8\u5668\u672A\u5F00\u542F WebGL 2\u3002\u8BF7\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u65B0\u8F7D\u5165\u3002":"\u6821\u56ED\u8D44\u6E90\u672A\u80FD\u5B8C\u6574\u8F7D\u5165\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002",i=Ti("cancelCampus");Ti("loading").innerHTML='<span class="logo"></span><p>'+t+'</p><button class="action" id="retry">\u91CD\u65B0\u52A0\u8F7D</button>',Ti("retry").onclick=Vs,i.textContent="\u8FD4\u56DE\u6821\u56ED\u5BFC\u89C8",Ti("loading").append(i)});
