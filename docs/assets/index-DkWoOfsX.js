(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(r){if(r.ep)return;r.ep=!0;const a=n(r);fetch(r.href,a)}})();/**
* @vue/shared v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function fc(i){const e=Object.create(null);for(const n of i.split(","))e[n]=1;return n=>n in e}const wt={},Bs=[],Zn=()=>{},$h=()=>!1,Wa=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&(i.charCodeAt(2)>122||i.charCodeAt(2)<97),Xa=i=>i.startsWith("onUpdate:"),$t=Object.assign,hc=(i,e)=>{const n=i.indexOf(e);n>-1&&i.splice(n,1)},Xd=Object.prototype.hasOwnProperty,gt=(i,e)=>Xd.call(i,e),nt=Array.isArray,ns=i=>Nr(i)==="[object Map]",rl=i=>Nr(i)==="[object Set]",lf=i=>Nr(i)==="[object Date]",tt=i=>typeof i=="function",Bt=i=>typeof i=="string",Oi=i=>typeof i=="symbol",Ct=i=>i!==null&&typeof i=="object",Kh=i=>(Ct(i)||tt(i))&&tt(i.then)&&tt(i.catch),qd=Object.prototype.toString,Nr=i=>qd.call(i),Yd=i=>Nr(i).slice(8,-1),$d=i=>Nr(i)==="[object Object]",uc=i=>Bt(i)&&i!=="NaN"&&i[0]!=="-"&&""+parseInt(i,10)===i,_r=fc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),qa=i=>{const e=Object.create(null);return n=>e[n]||(e[n]=i(n))},Kd=/-\w/g,Pn=qa(i=>i.replace(Kd,e=>e.slice(1).toUpperCase())),Zd=/\B([A-Z])/g,fs=qa(i=>i.replace(Zd,"-$1").toLowerCase()),Zh=qa(i=>i.charAt(0).toUpperCase()+i.slice(1)),lo=qa(i=>i?`on${Zh(i)}`:""),Xn=(i,e)=>!Object.is(i,e),co=(i,...e)=>{for(let n=0;n<i.length;n++)i[n](...e)},Jh=(i,e,n,s=!1)=>{Object.defineProperty(i,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Jd=i=>{const e=parseFloat(i);return isNaN(e)?i:e};let cf;const Ya=()=>cf||(cf=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function dc(i){if(nt(i)){const e={};for(let n=0;n<i.length;n++){const s=i[n],r=Bt(s)?tp(s):dc(s);if(r)for(const a in r)e[a]=r[a]}return e}else if(Bt(i)||Ct(i))return i}const Qd=/;(?![^(]*\))/g,jd=/:([^]+)/,ep=/\/\*[^]*?\*\//g;function tp(i){const e={};return i.replace(ep,"").split(Qd).forEach(n=>{if(n){const s=n.split(jd);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function pc(i){let e="";if(Bt(i))e=i;else if(nt(i))for(let n=0;n<i.length;n++){const s=pc(i[n]);s&&(e+=s+" ")}else if(Ct(i))for(const n in i)i[n]&&(e+=n+" ");return e.trim()}const np="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",ip=fc(np);function Qh(i){return!!i||i===""}function sp(i,e){if(i.length!==e.length)return!1;let n=!0;for(let s=0;n&&s<i.length;s++)n=$a(i[s],e[s]);return n}function ff(i,e){if(i.size!==e.size)return!1;const n=Array.from(e),s=new Uint8Array(n.length);for(const r of i){let a=-1;for(let o=0;o<n.length;o++)if(!s[o]&&$a(r,n[o])){a=o;break}if(a<0)return!1;s[a]=1}return!0}function $a(i,e){if(i===e)return!0;let n=lf(i),s=lf(e);if(n||s)return n&&s?i.getTime()===e.getTime():!1;if(n=Oi(i),s=Oi(e),n||s)return i===e;if(n=nt(i),s=nt(e),n||s)return n&&s?sp(i,e):!1;if(n=Ct(i),s=Ct(e),n||s){if(!n||!s)return!1;if(n=ns(i),s=ns(e),n||s||(n=rl(i),s=rl(e),n||s))return n&&s?ff(i,e):!1;const r=Object.keys(i).length,a=Object.keys(e).length;if(r!==a)return!1;for(const o in i){const l=i.hasOwnProperty(o),c=e.hasOwnProperty(o);if(l&&!c||!l&&c||!$a(i[o],e[o]))return!1}}return String(i)===String(e)}/**
* @vue/reactivity v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Wt;class rp{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Wt&&(Wt.active?(this.parent=Wt,this.index=(Wt.scopes||(Wt.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const r=this.scopes.slice();for(e=0,n=r.length;e<n;e++)r[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Wt;try{return Wt=this,e()}finally{Wt=n}}}on(){++this._on===1&&(this.prevScope=Wt,Wt=this)}off(){if(this._on>0&&--this._on===0){if(Wt===this)Wt=this.prevScope;else{let e=Wt;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const r=this.scopes.slice();for(n=0,s=r.length;n<s;n++)r[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0}}}function ap(){return Wt}let Tt;const fo=new WeakSet;class jh{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Wt&&(Wt.active?Wt.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,fo.has(this)&&(fo.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||tu(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,hf(this),nu(this);const e=Tt,n=Dn;Tt=this,Dn=!0;try{return this.fn()}finally{iu(this),Tt=e,Dn=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)_c(e);this.deps=this.depsTail=void 0,hf(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?fo.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){al(this)&&this.run()}get dirty(){return al(this)}}let eu=0,vr,xr;function tu(i,e=!1){if(i.flags|=8,e){i.next=xr,xr=i;return}i.next=vr,vr=i}function mc(){eu++}function gc(){if(--eu>0)return;if(xr){let e=xr;for(xr=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let i;for(;vr;){let e=vr;for(vr=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){i||(i=s)}e=n}}if(i)throw i}function nu(i){for(let e=i.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function iu(i){let e,n=i.depsTail,s=n;for(;s;){const r=s.prevDep;s.version===-1?(s===n&&(n=r),_c(s),op(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=r}i.deps=e,i.depsTail=n}function al(i){for(let e=i.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(su(e.dep.computed)||e.dep.version!==e.version))return!0;return!!i._dirty}function su(i){if(i.flags&4&&!(i.flags&16)||(i.flags&=-17,i.globalVersion===Er)||(i.globalVersion=Er,!i.isSSR&&i.flags&128&&(!i.deps&&!i._dirty||!al(i))))return;i.flags|=2;const e=i.dep,n=Tt,s=Dn;Tt=i,Dn=!0;try{nu(i);const r=i.fn(i._value);(e.version===0||Xn(r,i._value))&&(i.flags|=128,i._value=r,e.version++)}catch(r){throw e.version++,r}finally{Tt=n,Dn=s,iu(i),i.flags&=-3}}function _c(i,e=!1){const{dep:n,prevSub:s,nextSub:r}=i;if(s&&(s.nextSub=r,i.prevSub=void 0),r&&(r.prevSub=s,i.nextSub=void 0),n.subs===i&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let a=n.computed.deps;a;a=a.nextDep)_c(a,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function op(i){const{prevDep:e,nextDep:n}=i;e&&(e.nextDep=n,i.prevDep=void 0),n&&(n.prevDep=e,i.nextDep=void 0)}let Dn=!0;const ru=[];function gi(){ru.push(Dn),Dn=!1}function _i(){const i=ru.pop();Dn=i===void 0?!0:i}function hf(i){const{cleanup:e}=i;if(i.cleanup=void 0,e){const n=Tt;Tt=void 0;try{e()}finally{Tt=n}}}let Er=0;class lp{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class vc{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Tt||!Dn||Tt===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Tt)n=this.activeLink=new lp(Tt,this),Tt.deps?(n.prevDep=Tt.depsTail,Tt.depsTail.nextDep=n,Tt.depsTail=n):Tt.deps=Tt.depsTail=n,au(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Tt.depsTail,n.nextDep=void 0,Tt.depsTail.nextDep=n,Tt.depsTail=n,Tt.deps===n&&(Tt.deps=s)}return n}trigger(e){this.version++,Er++,this.notify(e)}notify(e){mc();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{gc()}}}function au(i){if(i.dep.sc++,i.sub.flags&4){const e=i.dep.computed;if(e&&!i.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)au(s)}const n=i.dep.subs;n!==i&&(i.prevSub=n,n&&(n.nextSub=i)),i.dep.subs=i}}const ol=new WeakMap,is=Symbol(""),ll=Symbol(""),Tr=Symbol("");function jt(i,e,n){if(Dn&&Tt){let s=ol.get(i);s||ol.set(i,s=new Map);let r=s.get(n);r||(s.set(n,r=new vc),r.map=s,r.key=n),r.track()}}function fi(i,e,n,s,r,a){const o=ol.get(i);if(!o){Er++;return}const l=c=>{c&&c.trigger()};if(mc(),e==="clear")o.forEach(l);else{const c=nt(i),f=c&&uc(n);if(c&&n==="length"){const h=Number(s);o.forEach((u,p)=>{(p==="length"||p===Tr||!Oi(p)&&p>=h)&&l(u)})}else switch((n!==void 0||o.has(void 0))&&l(o.get(n)),f&&l(o.get(Tr)),e){case"add":c?f&&l(o.get("length")):(l(o.get(is)),ns(i)&&l(o.get(ll)));break;case"delete":c||(l(o.get(is)),ns(i)&&l(o.get(ll)));break;case"set":ns(i)&&l(o.get(is));break}}gc()}function ms(i){const e=mt(i);return e===i?e:(jt(e,"iterate",Tr),Fn(i)?e:e.map(vi))}function xc(i){return jt(i=mt(i),"iterate",Tr),i}function Gn(i,e){return Bi(i)?wr(ks(i)?vi(e):e):vi(e)}const cp={__proto__:null,[Symbol.iterator](){return ho(this,Symbol.iterator,i=>Gn(this,i))},concat(...i){return ms(this).concat(...i.map(e=>nt(e)?ms(e):e))},entries(){return ho(this,"entries",i=>(i[1]=Gn(this,i[1]),i))},every(i,e){return ni(this,"every",i,e,void 0,arguments)},filter(i,e){return ni(this,"filter",i,e,n=>n.map(s=>Gn(this,s)),arguments)},find(i,e){return ni(this,"find",i,e,n=>Gn(this,n),arguments)},findIndex(i,e){return ni(this,"findIndex",i,e,void 0,arguments)},findLast(i,e){return ni(this,"findLast",i,e,n=>Gn(this,n),arguments)},findLastIndex(i,e){return ni(this,"findLastIndex",i,e,void 0,arguments)},forEach(i,e){return ni(this,"forEach",i,e,void 0,arguments)},includes(...i){return uo(this,"includes",i)},indexOf(...i){return uo(this,"indexOf",i)},join(i){return ms(this).join(i)},lastIndexOf(...i){return uo(this,"lastIndexOf",i)},map(i,e){return ni(this,"map",i,e,void 0,arguments)},pop(){return Qs(this,"pop")},push(...i){return Qs(this,"push",i)},reduce(i,...e){return uf(this,"reduce",i,e)},reduceRight(i,...e){return uf(this,"reduceRight",i,e)},shift(){return Qs(this,"shift")},some(i,e){return ni(this,"some",i,e,void 0,arguments)},splice(...i){return Qs(this,"splice",i)},toReversed(){return ms(this).toReversed()},toSorted(i){return ms(this).toSorted(i)},toSpliced(...i){return ms(this).toSpliced(...i)},unshift(...i){return Qs(this,"unshift",i)},values(){return ho(this,"values",i=>Gn(this,i))}};function ho(i,e,n){const s=xc(i),r=s[e]();return s!==i&&!Fn(i)&&(r._next=r.next,r.next=()=>{const a=r._next();return a.done||(a.value=n(a.value)),a}),r}const fp=Array.prototype;function ni(i,e,n,s,r,a){const o=xc(i),l=o!==i&&!Fn(i),c=o[e];if(c!==fp[e]){const u=c.apply(i,a);return l?vi(u):u}let f=n;o!==i&&(l?f=function(u,p){return n.call(this,Gn(i,u),p,i)}:n.length>2&&(f=function(u,p){return n.call(this,u,p,i)}));const h=c.call(o,f,s);return l&&r?r(h):h}function uf(i,e,n,s){const r=xc(i),a=r!==i&&!Fn(i);let o=n,l=!1;r!==i&&(a?(l=s.length===0,o=function(f,h,u){return l&&(l=!1,f=Gn(i,f)),n.call(this,f,Gn(i,h),u,i)}):n.length>3&&(o=function(f,h,u){return n.call(this,f,h,u,i)}));const c=r[e](o,...s);return l?Gn(i,c):c}function uo(i,e,n){const s=mt(i);jt(s,"iterate",Tr);const r=s[e](...n);return(r===-1||r===!1)&&bc(n[0])?(n[0]=mt(n[0]),s[e](...n)):r}function Qs(i,e,n=[]){gi(),mc();const s=mt(i)[e].apply(i,n);return gc(),_i(),s}const hp=fc("__proto__,__v_isRef,__isVue"),ou=new Set(Object.getOwnPropertyNames(Symbol).filter(i=>i!=="arguments"&&i!=="caller").map(i=>Symbol[i]).filter(Oi));function up(i){Oi(i)||(i=String(i));const e=mt(this);return jt(e,"has",i),e.hasOwnProperty(i)}class lu{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const r=this._isReadonly,a=this._isShallow;if(n==="__v_isReactive")return!r;if(n==="__v_isReadonly")return r;if(n==="__v_isShallow")return a;if(n==="__v_raw")return s===(r?a?yp:uu:a?hu:fu).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=nt(e);if(!r){let c;if(o&&(c=cp[n]))return c;if(n==="hasOwnProperty")return up}const l=Reflect.get(e,n,tn(e)?e:s);if((Oi(n)?ou.has(n):hp(n))||(r||jt(e,"get",n),a))return l;if(tn(l)){const c=o&&uc(n)?l:l.value;return r&&Ct(c)?fl(c):c}return Ct(l)?r?fl(l):Sc(l):l}}class cu extends lu{constructor(e=!1){super(!1,e)}set(e,n,s,r){let a=e[n];const o=nt(e)&&uc(n);if(!this._isShallow){const f=Bi(a);if(!Fn(s)&&!Bi(s)&&(a=mt(a),s=mt(s)),!o&&tn(a)&&!tn(s))return f||(a.value=s),!0}const l=o?Number(n)<e.length:gt(e,n),c=Reflect.set(e,n,s,tn(e)?e:r);return e===mt(r)&&c&&(l?Xn(s,a)&&fi(e,"set",n,s):fi(e,"add",n,s)),c}deleteProperty(e,n){const s=gt(e,n);e[n];const r=Reflect.deleteProperty(e,n);return r&&s&&fi(e,"delete",n,void 0),r}has(e,n){const s=Reflect.has(e,n);return(!Oi(n)||!ou.has(n))&&jt(e,"has",n),s}ownKeys(e){return jt(e,"iterate",nt(e)?"length":is),Reflect.ownKeys(e)}}class dp extends lu{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const pp=new cu,mp=new dp,gp=new cu(!0);const cl=i=>i,Hr=i=>Reflect.getPrototypeOf(i);function _p(i,e,n){return function(...s){const r=this.__v_raw,a=mt(r),o=ns(a),l=i==="entries"||i===Symbol.iterator&&o,c=i==="keys"&&o,f=r[i](...s),h=n?cl:e?wr:vi;return!e&&jt(a,"iterate",c?ll:is),$t(Object.create(f),{next(){const{value:u,done:p}=f.next();return p?{value:u,done:p}:{value:l?[h(u[0]),h(u[1])]:h(u),done:p}}})}}function Vr(i){return function(...e){return i==="delete"?!1:i==="clear"?void 0:this}}function vp(i,e){const n={get(r){const a=this.__v_raw,o=mt(a),l=mt(r);i||(Xn(r,l)&&jt(o,"get",r),jt(o,"get",l));const{has:c}=Hr(o),f=e?cl:i?wr:vi;if(c.call(o,r))return f(a.get(r));if(c.call(o,l))return f(a.get(l));a!==o&&a.get(r)},get size(){const r=this.__v_raw;return!i&&jt(mt(r),"iterate",is),r.size},has(r){const a=this.__v_raw,o=mt(a),l=mt(r);return i||(Xn(r,l)&&jt(o,"has",r),jt(o,"has",l)),r===l?a.has(r):a.has(r)||a.has(l)},forEach(r,a){const o=this,l=o.__v_raw,c=mt(l),f=e?cl:i?wr:vi;return!i&&jt(c,"iterate",is),l.forEach((h,u)=>r.call(a,f(h),f(u),o))}};return $t(n,i?{add:Vr("add"),set:Vr("set"),delete:Vr("delete"),clear:Vr("clear")}:{add(r){const a=mt(this),o=Hr(a),l=mt(r),c=!e&&!Fn(r)&&!Bi(r)?l:r;return o.has.call(a,c)||Xn(r,c)&&o.has.call(a,r)||Xn(l,c)&&o.has.call(a,l)||(a.add(c),fi(a,"add",c,c)),this},set(r,a){!e&&!Fn(a)&&!Bi(a)&&(a=mt(a));const o=mt(this),{has:l,get:c}=Hr(o);let f=l.call(o,r);f||(r=mt(r),f=l.call(o,r));const h=c.call(o,r);return o.set(r,a),f?Xn(a,h)&&fi(o,"set",r,a):fi(o,"add",r,a),this},delete(r){const a=mt(this),{has:o,get:l}=Hr(a);let c=o.call(a,r);c||(r=mt(r),c=o.call(a,r)),l&&l.call(a,r);const f=a.delete(r);return c&&fi(a,"delete",r,void 0),f},clear(){const r=mt(this),a=r.size!==0,o=r.clear();return a&&fi(r,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(r=>{n[r]=_p(r,i,e)}),n}function Mc(i,e){const n=vp(i,e);return(s,r,a)=>r==="__v_isReactive"?!i:r==="__v_isReadonly"?i:r==="__v_raw"?s:Reflect.get(gt(n,r)&&r in s?n:s,r,a)}const xp={get:Mc(!1,!1)},Mp={get:Mc(!1,!0)},Sp={get:Mc(!0,!1)};const fu=new WeakMap,hu=new WeakMap,uu=new WeakMap,yp=new WeakMap;function bp(i){switch(i){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Sc(i){return Bi(i)?i:yc(i,!1,pp,xp,fu)}function Ep(i){return yc(i,!1,gp,Mp,hu)}function fl(i){return yc(i,!0,mp,Sp,uu)}function yc(i,e,n,s,r){if(!Ct(i)||i.__v_raw&&!(e&&i.__v_isReactive)||i.__v_skip||!Object.isExtensible(i))return i;const a=r.get(i);if(a)return a;const o=bp(Yd(i));if(o===0)return i;const l=new Proxy(i,o===2?s:n);return r.set(i,l),l}function ks(i){return Bi(i)?ks(i.__v_raw):!!(i&&i.__v_isReactive)}function Bi(i){return!!(i&&i.__v_isReadonly)}function Fn(i){return!!(i&&i.__v_isShallow)}function bc(i){return i?!!i.__v_raw:!1}function mt(i){const e=i&&i.__v_raw;return e?mt(e):i}function Tp(i){return!gt(i,"__v_skip")&&Object.isExtensible(i)&&Jh(i,"__v_skip",!0),i}const vi=i=>Ct(i)?Sc(i):i,wr=i=>Ct(i)?fl(i):i;function tn(i){return i?i.__v_isRef===!0:!1}function df(i){return wp(i,!1)}function wp(i,e){return tn(i)?i:new Ap(i,e)}class Ap{constructor(e,n){this.dep=new vc,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:mt(e),this._value=n?e:vi(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||Fn(e)||Bi(e);e=s?e:mt(e),Xn(e,n)&&(this._rawValue=e,this._value=s?e:vi(e),this.dep.trigger())}}function Cp(i){return tn(i)?i.value:i}const Rp={get:(i,e,n)=>e==="__v_raw"?i:Cp(Reflect.get(i,e,n)),set:(i,e,n,s)=>{const r=i[e];return tn(r)&&!tn(n)?(r.value=n,!0):Reflect.set(i,e,n,s)}};function du(i){return ks(i)?i:new Proxy(i,Rp)}class Pp{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new vc(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Er-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Tt!==this)return tu(this,!0),!0}get value(){const e=this.dep.track();return su(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Dp(i,e,n=!1){let s,r;return tt(i)?s=i:(s=i.get,r=i.set),new Pp(s,r,n)}const Wr={},Ra=new WeakMap;let Ki;function Fp(i,e=!1,n=Ki){if(n){let s=Ra.get(n);s||Ra.set(n,s=[]),s.push(i)}}function Lp(i,e,n=wt){const{immediate:s,deep:r,once:a,scheduler:o,augmentJob:l,call:c}=n,f=S=>r?S:Fn(S)||r===!1||r===0?Li(S,1):Li(S);let h,u,p,d,_=!1,M=!1;if(tn(i)?(u=()=>i.value,_=Fn(i)):ks(i)?(u=()=>f(i),_=!0):nt(i)?(M=!0,_=i.some(S=>ks(S)||Fn(S)),u=()=>i.map(S=>{if(tn(S))return S.value;if(ks(S))return f(S);if(tt(S))return c?c(S,2):S()})):tt(i)?e?u=c?()=>c(i,2):i:u=()=>{if(p){gi();try{p()}finally{_i()}}const S=Ki;Ki=h;try{return c?c(i,3,[d]):i(d)}finally{Ki=S}}:u=Zn,e&&r){const S=u,A=r===!0?1/0:r;u=()=>Li(S(),A)}const g=ap(),m=()=>{h.stop(),g&&g.active&&hc(g.effects,h)};if(a&&e){const S=e;e=(...A)=>{const E=S(...A);return m(),E}}let y=M?new Array(i.length).fill(Wr):Wr;const C=S=>{if(!(!(h.flags&1)||!h.dirty&&!S))if(e){const A=h.run();if(S||r||_||(M?A.some((E,P)=>Xn(E,y[P])):Xn(A,y))){p&&p();const E=Ki;Ki=h;try{const P=[A,y===Wr?void 0:M&&y[0]===Wr?[]:y,d];y=A,c?c(e,3,P):e(...P)}finally{Ki=E}}}else h.run()};return l&&l(C),h=new jh(u),h.scheduler=o?()=>o(C,!1):C,d=S=>Fp(S,!1,h),p=h.onStop=()=>{const S=Ra.get(h);if(S){if(c)c(S,4);else for(const A of S)A();Ra.delete(h)}},e?s?C(!0):y=h.run():o?o(C.bind(null,!0),!0):h.run(),m.pause=h.pause.bind(h),m.resume=h.resume.bind(h),m.stop=m,m}function Li(i,e=1/0,n){if(e<=0||!Ct(i)||i.__v_skip||(n=n||new Map,(n.get(i)||0)>=e))return i;if(n.set(i,e),e--,tn(i))Li(i.value,e,n);else if(nt(i))for(let s=0;s<i.length;s++)Li(i[s],e,n);else if(rl(i)||ns(i))i.forEach(s=>{Li(s,e,n)});else if($d(i)){for(const s in i)Li(i[s],e,n);for(const s of Object.getOwnPropertySymbols(i))Object.prototype.propertyIsEnumerable.call(i,s)&&Li(i[s],e,n)}return i}/**
* @vue/runtime-core v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Or(i,e,n,s){try{return s?i(...s):i()}catch(r){Ka(r,e,n)}}function Ln(i,e,n,s){if(tt(i)){const r=Or(i,e,n,s);return r&&Kh(r)&&r.catch(a=>{Ka(a,e,n)}),r}if(nt(i)){const r=[];for(let a=0;a<i.length;a++)r.push(Ln(i[a],e,n,s));return r}}function Ka(i,e,n,s=!0){const r=e?e.vnode:null,{errorHandler:a,throwUnhandledErrorInProduction:o}=e&&e.appContext.config||wt;if(e){let l=e.parent;const c=e.proxy,f=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h){for(let u=0;u<h.length;u++)if(h[u](i,c,f)===!1)return}l=l.parent}if(a){gi(),Or(a,null,10,[i,c,f]),_i();return}}Ip(i,n,r,s,o)}function Ip(i,e,n,s=!0,r=!1){if(r)throw i;console.error(i)}const on=[];let zn=-1;const zs=[];let Fi=null,Us=0;const pu=Promise.resolve();let Pa=null;function Up(i){const e=Pa||pu;return i?e.then(this?i.bind(this):i):e}function Np(i){let e=zn+1,n=on.length;for(;e<n;){const s=e+n>>>1,r=on[s],a=Ar(r);a<i||a===i&&r.flags&2?e=s+1:n=s}return e}function Ec(i){if(!(i.flags&1)){const e=Ar(i),n=on[on.length-1];!n||!(i.flags&2)&&e>=Ar(n)?on.push(i):on.splice(Np(e),0,i),i.flags|=1,mu()}}function mu(){Pa||(Pa=pu.then(_u))}function Op(i){if(!nt(i))Fi&&i.id===-1?Fi.splice(Us+1,0,i):i.flags&1||(zs.push(i),i.flags|=1);else for(let e=0;e<i.length;e++)zs.push(i[e]);mu()}function pf(i,e,n=zn+1){for(;n<on.length;n++){const s=on[n];if(s&&s.flags&2){if(i&&s.id!==i.uid)continue;on.splice(n,1),n--,s.flags&4&&(s.flags&=-2),s(),s.flags&4||(s.flags&=-2)}}}function gu(i){if(zs.length){const e=[...new Set(zs)].sort((n,s)=>Ar(n)-Ar(s));if(zs.length=0,Fi){for(let n=0;n<e.length;n++)Fi.push(e[n]);return}for(Fi=e,Us=0;Us<Fi.length;Us++){const n=Fi[Us];n.flags&4&&(n.flags&=-2),n.flags&8||n(),n.flags&=-2}Fi=null,Us=0}}const Ar=i=>i.id==null?i.flags&2?-1:1/0:i.id;function _u(i){try{for(zn=0;zn<on.length;zn++){const e=on[zn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Or(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;zn<on.length;zn++){const e=on[zn];e&&(e.flags&=-2)}zn=-1,on.length=0,gu(),Pa=null,(on.length||zs.length)&&_u()}}let Yn=null,vu=null;function Da(i){const e=Yn;return Yn=i,vu=i&&i.type.__scopeId||null,e}function Bp(i,e=Yn,n){if(!e||i._n)return i;const s=(...r)=>{s._d&&Tf(-1);const a=Da(e),o=ss.length;let l;try{l=i(...r)}finally{for(let c=ss.length;c>o;c--)Wu();Da(a),s._d&&Tf(1)}return l};return s._n=!0,s._c=!0,s._d=!0,s}function Vi(i,e,n,s){const r=i.dirs,a=e&&e.dirs;for(let o=0;o<r.length;o++){const l=r[o];a&&(l.oldValue=a[o].value);let c=l.dir[s];c&&(gi(),Ln(c,n,8,[i.el,l,i,e]),_i())}}function kp(i,e){if(ln){let n=ln.provides;const s=ln.parent&&ln.parent.provides;s===n&&(n=ln.provides=Object.create(s)),n[i]=e}}function Ma(i,e,n=!1){const s=k0();if(s||Gs){let r=Gs?Gs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(r&&i in r)return r[i];if(arguments.length>1)return n&&tt(e)?e.call(s&&s.proxy):e}}const zp=Symbol.for("v-scx"),Gp=()=>Ma(zp);function po(i,e,n){return xu(i,e,n)}function xu(i,e,n=wt){const{immediate:s,deep:r,flush:a,once:o}=n,l=$t({},n),c=e&&s||!e&&a!=="post";let f;if(Pr){if(a==="sync"){const d=Gp();f=d.__watcherHandles||(d.__watcherHandles=[])}else if(!c){const d=()=>{};return d.stop=Zn,d.resume=Zn,d.pause=Zn,d}}const h=ln;l.call=(d,_,M)=>Ln(d,h,_,M);let u=!1;a==="post"?l.scheduler=d=>{cn(d,h&&h.suspense)}:a!=="sync"&&(u=!0,l.scheduler=(d,_)=>{_?d():Ec(d)}),l.augmentJob=d=>{e&&(d.flags|=4),u&&(d.flags|=2,h&&(d.id=h.uid,d.i=h))};const p=Lp(i,e,l);return Pr&&(f?f.push(p):c&&p()),p}function Hp(i,e,n){const s=this.proxy,r=Bt(i)?i.includes(".")?Mu(s,i):()=>s[i]:i.bind(s,s);let a;tt(e)?a=e:(a=e.handler,n=e);const o=Br(this),l=xu(r,a.bind(s),n);return o(),l}function Mu(i,e){const n=e.split(".");return()=>{let s=i;for(let r=0;r<n.length&&s;r++)s=s[n[r]];return s}}const Vp=Symbol("_vte"),Za=i=>i.__isTeleport,mo=Symbol("_leaveCb");function Wp(i){let e=i[0];if(i.length>1){for(const n of i)if(n.type!==os){e=n;break}}return e}function Su(i){if(!wc(i))return Za(i.type)&&i.children?Wp(i.children):i;if(i.component)return i.component.subTree;const{shapeFlag:e,children:n}=i;if(n){if(e&16)return n[0];if(e&32&&tt(n.default))return n.default()}}function Tc(i,e){if(i.shapeFlag&6&&i.component){i.transition=e;const n=i.component.subTree;Tc(Za(n.type)&&Su(n)||n,e)}else i.shapeFlag&128?(i.ssContent.transition=e.clone(i.ssContent),i.ssFallback.transition=e.clone(i.ssFallback)):i.transition=e}function Xp(i,e){return tt(i)?$t({name:i.name},e,{setup:i}):i}function yu(i){i.ids=[i.ids[0]+i.ids[2]+++"-",0,0]}function mf(i,e){let n;return!!((n=Object.getOwnPropertyDescriptor(i,e))&&!n.configurable)}const Fa=new WeakMap;function Mr(i,e,n,s,r=!1){if(nt(i)){i.forEach((M,g)=>Mr(M,e&&(nt(e)?e[g]:e),n,s,r));return}if(Sr(s)&&!r){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Mr(i,e,n,s.component.subTree);return}const a=s.shapeFlag&4?Rc(s.component):s.el,o=r?null:a,{i:l,r:c}=i,f=e&&e.r,h=l.refs===wt?l.refs={}:l.refs,u=l.setupState,p=mt(u),d=u===wt?$h:M=>mf(h,M)?!1:gt(p,M),_=(M,g)=>!(g&&mf(h,g));if(f!=null&&f!==c){if(gf(e),Bt(f))h[f]=null,d(f)&&(u[f]=null);else if(tn(f)){const M=e;_(f,M.k)&&(f.value=null),M.k&&(h[M.k]=null)}}if(tt(c))Or(c,l,12,[o,h]);else{const M=Bt(c),g=tn(c);if(M||g){const m=()=>{if(i.f){const y=M?d(c)?u[c]:h[c]:_()||!i.k?c.value:h[i.k];if(r)nt(y)&&hc(y,a);else if(nt(y))y.includes(a)||y.push(a);else if(M)h[c]=[a],d(c)&&(u[c]=h[c]);else{const C=[a];_(c,i.k)&&(c.value=C),i.k&&(h[i.k]=C)}}else M?(h[c]=o,d(c)&&(u[c]=o)):g&&(_(c,i.k)&&(c.value=o),i.k&&(h[i.k]=o))};if(o){const y=()=>{m(),Fa.delete(i)};y.id=-1,Fa.set(i,y),cn(y,n)}else gf(i),m()}}}function gf(i){const e=Fa.get(i);e&&(e.flags|=8,Fa.delete(i))}Ya().requestIdleCallback;Ya().cancelIdleCallback;const Sr=i=>!!i.type.__asyncLoader,wc=i=>i.type.__isKeepAlive;function qp(i,e){bu(i,"a",e)}function Yp(i,e){bu(i,"da",e)}function bu(i,e,n=ln){const s=i.__wdc||(i.__wdc=()=>{let r=n;for(;r;){if(r.isDeactivated)return;r=r.parent}return i()});if(Ja(e,s,n),n){let r=n.parent;for(;r&&r.parent;)wc(r.parent.vnode)&&$p(s,e,n,r),r=r.parent}}function $p(i,e,n,s){const r=Ja(e,i,s,!0);wu(()=>{hc(s[e],r)},n)}function Ja(i,e,n=ln,s=!1){if(n){const r=n[i]||(n[i]=[]),a=e.__weh||(e.__weh=(...o)=>{gi();const l=Br(n),c=Ln(e,n,i,o);return l(),_i(),c});return s?r.unshift(a):r.push(a),a}}const Si=i=>(e,n=ln)=>{(!Pr||i==="sp")&&Ja(i,(...s)=>e(...s),n)},Kp=Si("bm"),Eu=Si("m"),Zp=Si("bu"),Jp=Si("u"),Tu=Si("bum"),wu=Si("um"),Qp=Si("sp"),jp=Si("rtg"),e0=Si("rtc");function t0(i,e=ln){Ja("ec",i,e)}const n0=Symbol.for("v-ndc"),hl=i=>i?Yu(i)?Rc(i):hl(i.parent):null,yr=$t(Object.create(null),{$:i=>i,$el:i=>i.vnode.el,$data:i=>i.data,$props:i=>i.props,$attrs:i=>i.attrs,$slots:i=>i.slots,$refs:i=>i.refs,$parent:i=>hl(i.parent),$root:i=>hl(i.root),$host:i=>i.ce,$emit:i=>i.emit,$options:i=>Cu(i),$forceUpdate:i=>i.f||(i.f=()=>{Ec(i.update)}),$nextTick:i=>i.n||(i.n=Up.bind(i.proxy)),$watch:i=>Hp.bind(i)}),go=(i,e)=>i!==wt&&!i.__isScriptSetup&&gt(i,e),i0={get({_:i},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:r,props:a,accessCache:o,type:l,appContext:c}=i;if(e[0]!=="$"){const p=o[e];if(p!==void 0)switch(p){case 1:return s[e];case 2:return r[e];case 4:return n[e];case 3:return a[e]}else{if(go(s,e))return o[e]=1,s[e];if(r!==wt&&gt(r,e))return o[e]=2,r[e];if(gt(a,e))return o[e]=3,a[e];if(n!==wt&&gt(n,e))return o[e]=4,n[e];ul&&(o[e]=0)}}const f=yr[e];let h,u;if(f)return e==="$attrs"&&jt(i.attrs,"get",""),f(i);if((h=l.__cssModules)&&(h=h[e]))return h;if(n!==wt&&gt(n,e))return o[e]=4,n[e];if(u=c.config.globalProperties,gt(u,e))return u[e]},set({_:i},e,n){const{data:s,setupState:r,ctx:a}=i;return go(r,e)?(r[e]=n,!0):s!==wt&&gt(s,e)?(s[e]=n,!0):gt(i.props,e)||e[0]==="$"&&e.slice(1)in i?!1:(a[e]=n,!0)},has({_:{data:i,setupState:e,accessCache:n,ctx:s,appContext:r,props:a,type:o}},l){let c;return!!(n[l]||i!==wt&&l[0]!=="$"&&gt(i,l)||go(e,l)||gt(a,l)||gt(s,l)||gt(yr,l)||gt(r.config.globalProperties,l)||(c=o.__cssModules)&&c[l])},defineProperty(i,e,n){return n.get!=null?i._.accessCache[e]=0:gt(n,"value")&&this.set(i,e,n.value,null),Reflect.defineProperty(i,e,n)}};function _f(i){return nt(i)?i.reduce((e,n)=>(e[n]=null,e),{}):i}let ul=!0;function s0(i){const e=Cu(i),n=i.proxy,s=i.ctx;ul=!1,e.beforeCreate&&vf(e.beforeCreate,i,"bc");const{data:r,computed:a,methods:o,watch:l,provide:c,inject:f,created:h,beforeMount:u,mounted:p,beforeUpdate:d,updated:_,activated:M,deactivated:g,beforeDestroy:m,beforeUnmount:y,destroyed:C,unmounted:S,render:A,renderTracked:E,renderTriggered:P,errorCaptured:x,serverPrefetch:R,expose:U,inheritAttrs:N,components:z,directives:se,filters:oe}=e;if(f&&r0(f,s,null),o)for(const $ in o){const re=o[$];tt(re)&&(s[$]=re.bind(n))}if(r){const $=r.call(n,n);Ct($)&&(i.data=Sc($))}if(ul=!0,a)for(const $ in a){const re=a[$],pe=tt(re)?re.bind(n,n):tt(re.get)?re.get.bind(n,n):Zn,Se=!tt(re)&&tt(re.set)?re.set.bind(n):Zn,xe=X0({get:pe,set:Se});Object.defineProperty(s,$,{enumerable:!0,configurable:!0,get:()=>xe.value,set:Ee=>xe.value=Ee})}if(l)for(const $ in l)Au(l[$],s,n,$);if(c){const $=tt(c)?c.call(n):c;Reflect.ownKeys($).forEach(re=>{kp(re,$[re])})}h&&vf(h,i,"c");function Q($,re){nt(re)?re.forEach(pe=>$(pe.bind(n))):re&&$(re.bind(n))}if(Q(Kp,u),Q(Eu,p),Q(Zp,d),Q(Jp,_),Q(qp,M),Q(Yp,g),Q(t0,x),Q(e0,E),Q(jp,P),Q(Tu,y),Q(wu,S),Q(Qp,R),nt(U))if(U.length){const $=i.exposed||(i.exposed={});U.forEach(re=>{Object.defineProperty($,re,{get:()=>n[re],set:pe=>n[re]=pe,enumerable:!0})})}else i.exposed||(i.exposed={});A&&i.render===Zn&&(i.render=A),N!=null&&(i.inheritAttrs=N),z&&(i.components=z),se&&(i.directives=se),R&&yu(i)}function r0(i,e,n=Zn){nt(i)&&(i=dl(i));for(const s in i){const r=i[s];let a;Ct(r)?"default"in r?a=Ma(r.from||s,r.default,!0):a=Ma(r.from||s):a=Ma(r),tn(a)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>a.value,set:o=>a.value=o}):e[s]=a}}function vf(i,e,n){Ln(nt(i)?i.map(s=>s.bind(e.proxy)):i.bind(e.proxy),e,n)}function Au(i,e,n,s){let r=s.includes(".")?Mu(n,s):()=>n[s];if(Bt(i)){const a=e[i];tt(a)&&po(r,a)}else if(tt(i))po(r,i.bind(n));else if(Ct(i))if(nt(i))i.forEach(a=>Au(a,e,n,s));else{const a=tt(i.handler)?i.handler.bind(n):e[i.handler];tt(a)&&po(r,a,i)}}function Cu(i){const e=i.type,{mixins:n,extends:s}=e,{mixins:r,optionsCache:a,config:{optionMergeStrategies:o}}=i.appContext,l=a.get(e);let c;return l?c=l:!r.length&&!n&&!s?c=e:(c={},r.length&&r.forEach(f=>La(c,f,o,!0)),La(c,e,o)),Ct(e)&&a.set(e,c),c}function La(i,e,n,s=!1){const{mixins:r,extends:a}=e;a&&La(i,a,n,!0),r&&r.forEach(o=>La(i,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const l=a0[o]||n&&n[o];i[o]=l?l(i[o],e[o]):e[o]}return i}const a0={data:xf,props:Mf,emits:Mf,methods:hr,computed:hr,beforeCreate:sn,created:sn,beforeMount:sn,mounted:sn,beforeUpdate:sn,updated:sn,beforeDestroy:sn,beforeUnmount:sn,destroyed:sn,unmounted:sn,activated:sn,deactivated:sn,errorCaptured:sn,serverPrefetch:sn,components:hr,directives:hr,watch:l0,provide:xf,inject:o0};function xf(i,e){return e?i?function(){return $t(tt(i)?i.call(this,this):i,tt(e)?e.call(this,this):e)}:e:i}function o0(i,e){return hr(dl(i),dl(e))}function dl(i){if(nt(i)){const e={};for(let n=0;n<i.length;n++)e[i[n]]=i[n];return e}return i}function sn(i,e){return i?[...new Set([].concat(i,e))]:e}function hr(i,e){return i?$t(Object.create(null),i,e):e}function Mf(i,e){return i?nt(i)&&nt(e)?[...new Set([...i,...e])]:$t(Object.create(null),_f(i),_f(e??{})):e}function l0(i,e){if(!i)return e;if(!e)return i;const n=$t(Object.create(null),i);for(const s in e)n[s]=sn(i[s],e[s]);return n}function Ru(){return{app:null,config:{isNativeTag:$h,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let c0=0;function f0(i,e){return function(s,r=null){tt(s)||(s=$t({},s)),r!=null&&!Ct(r)&&(r=null);const a=Ru(),o=new WeakSet,l=[];let c=!1;const f=a.app={_uid:c0++,_component:s,_props:r,_container:null,_context:a,_instance:null,version:q0,get config(){return a.config},set config(h){},use(h,...u){return o.has(h)||(h&&tt(h.install)?(o.add(h),h.install(f,...u)):tt(h)&&(o.add(h),h(f,...u))),f},mixin(h){return a.mixins.includes(h)||a.mixins.push(h),f},component(h,u){return u?(a.components[h]=u,f):a.components[h]},directive(h,u){return u?(a.directives[h]=u,f):a.directives[h]},mount(h,u,p){if(!c){const d=f._ceVNode||rs(s,r);return d.appContext=a,p===!0?p="svg":p===!1&&(p=void 0),i(d,h,p),c=!0,f._container=h,h.__vue_app__=f,Rc(d.component)}},onUnmount(h){l.push(h)},unmount(){c&&(Ln(l,f._instance,16),i(null,f._container),delete f._container.__vue_app__)},provide(h,u){return a.provides[h]=u,f},runWithContext(h){const u=Gs;Gs=f;try{return h()}finally{Gs=u}}};return f}}let Gs=null;const h0=(i,e)=>e==="modelValue"||e==="model-value"?i.modelModifiers:i[`${e}Modifiers`]||i[`${Pn(e)}Modifiers`]||i[`${fs(e)}Modifiers`];function u0(i,e,...n){if(i.isUnmounted)return;const s=i.vnode.props||wt;let r=n;const a=e.startsWith("update:"),o=a&&h0(s,e.slice(7));o&&(o.trim&&(r=n.map(h=>Bt(h)?h.trim():h)),o.number&&(r=r.map(Jd)));let l,c=s[l=lo(e)]||s[l=lo(Pn(e))];!c&&a&&(c=s[l=lo(fs(e))]),c&&Ln(c,i,6,r);const f=s[l+"Once"];if(f){if(!i.emitted)i.emitted={};else if(i.emitted[l])return;i.emitted[l]=!0,Ln(f,i,6,r)}}const d0=new WeakMap;function Pu(i,e,n=!1){const s=n?d0:e.emitsCache,r=s.get(i);if(r!==void 0)return r;const a=i.emits;let o={},l=!1;if(!tt(i)){const c=f=>{const h=Pu(f,e,!0);h&&(l=!0,$t(o,h))};!n&&e.mixins.length&&e.mixins.forEach(c),i.extends&&c(i.extends),i.mixins&&i.mixins.forEach(c)}return!a&&!l?(Ct(i)&&s.set(i,null),null):(nt(a)?a.forEach(c=>o[c]=null):$t(o,a),Ct(i)&&s.set(i,o),o)}function Qa(i,e){return!i||!Wa(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),gt(i,e[0].toLowerCase()+e.slice(1))||gt(i,fs(e))||gt(i,e))}function Sf(i){const{type:e,vnode:n,proxy:s,withProxy:r,propsOptions:[a],slots:o,attrs:l,emit:c,render:f,renderCache:h,props:u,data:p,setupState:d,ctx:_,inheritAttrs:M}=i,g=Da(i);let m,y;try{if(n.shapeFlag&4){const S=r||s,A=S;m=Vn(f.call(A,S,h,u,d,p,_)),y=l}else{const S=e;m=Vn(S.length>1?S(u,{attrs:l,slots:o,emit:c}):S(u,null)),y=e.props?l:p0(l)}}catch(S){ss.length=0,Ka(S,i,1),m=rs(os)}let C=m;if(y&&M!==!1){const S=Object.keys(y),{shapeFlag:A}=C;S.length&&A&7&&(a&&S.some(Xa)&&(y=m0(y,a)),C=Xs(C,y,!1,!0))}if(n.dirs&&(C=Xs(C,null,!1,!0),C.dirs=C.dirs?C.dirs.concat(n.dirs):n.dirs),n.transition){const S=Za(C.type)&&Su(C)||C;Tc(S,n.transition)}return m=C,Da(g),m}const p0=i=>{let e;for(const n in i)(n==="class"||n==="style"||Wa(n))&&((e||(e={}))[n]=i[n]);return e},m0=(i,e)=>{const n={};for(const s in i)(!Xa(s)||!(s.slice(9)in e))&&(n[s]=i[s]);return n};function g0(i,e,n){const{props:s,children:r,component:a}=i,{props:o,children:l,patchFlag:c}=e,f=a.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return s?yf(s,o,f):!!o;if(c&8){const h=e.dynamicProps;for(let u=0;u<h.length;u++){const p=h[u];if(Du(o,s,p)&&!Qa(f,p))return!0}}}else return(r||l)&&(!l||!l.$stable)?!0:s===o?!1:s?o?yf(s,o,f):!0:!!o;return!1}function yf(i,e,n){const s=Object.keys(e);if(s.length!==Object.keys(i).length)return!0;for(let r=0;r<s.length;r++){const a=s[r];if(Du(e,i,a)&&!Qa(n,a))return!0}return!1}function Du(i,e,n){const s=i[n],r=e[n];return n==="style"&&Ct(s)&&Ct(r)?!$a(s,r):s!==r}function _0({vnode:i,parent:e,suspense:n},s){for(;e;){const r=e.subTree;if(r.suspense&&r.suspense.activeBranch===i&&(r.suspense.vnode.el=r.el=s,i=r),r===i)(i=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===i&&(n.vnode.el=s)}const Fu={},Lu=()=>Object.create(Fu),Iu=i=>Object.getPrototypeOf(i)===Fu;function v0(i,e,n,s=!1){const r={},a=Lu();i.propsDefaults=Object.create(null),Uu(i,e,r,a);for(const o in i.propsOptions[0])o in r||(r[o]=void 0);n?i.props=s?r:Ep(r):i.type.props?i.props=r:i.props=a,i.attrs=a}function x0(i,e,n,s){const{props:r,attrs:a,vnode:{patchFlag:o}}=i,l=mt(r),[c]=i.propsOptions;let f=!1;if((s||o>0)&&!(o&16)){if(o&8){const h=i.vnode.dynamicProps;for(let u=0;u<h.length;u++){let p=h[u];if(Qa(i.emitsOptions,p))continue;const d=e[p];if(c)if(gt(a,p))d!==a[p]&&(a[p]=d,f=!0);else{const _=Pn(p);r[_]=pl(c,l,_,d,i,!1)}else d!==a[p]&&(a[p]=d,f=!0)}}}else{Uu(i,e,r,a)&&(f=!0);let h;for(const u in l)(!e||!gt(e,u)&&((h=fs(u))===u||!gt(e,h)))&&(c?n&&(n[u]!==void 0||n[h]!==void 0)&&(r[u]=pl(c,l,u,void 0,i,!0)):delete r[u]);if(a!==l)for(const u in a)(!e||!gt(e,u))&&(delete a[u],f=!0)}f&&fi(i.attrs,"set","")}function Uu(i,e,n,s){const[r,a]=i.propsOptions;let o=!1,l;if(e)for(let c in e){if(_r(c))continue;const f=e[c];let h;r&&gt(r,h=Pn(c))?!a||!a.includes(h)?n[h]=f:(l||(l={}))[h]=f:Qa(i.emitsOptions,c)||(!(c in s)||f!==s[c])&&(s[c]=f,o=!0)}if(a){const c=mt(n),f=l||wt;for(let h=0;h<a.length;h++){const u=a[h];n[u]=pl(r,c,u,f[u],i,!gt(f,u))}}return o}function pl(i,e,n,s,r,a){const o=i[n];if(o!=null){const l=gt(o,"default");if(l&&s===void 0){const c=o.default;if(o.type!==Function&&!o.skipFactory&&tt(c)){const{propsDefaults:f}=r;if(n in f)s=f[n];else{const h=Br(r);s=f[n]=c.call(null,e),h()}}else s=c;r.ce&&r.ce._setProp(n,s)}o[0]&&(a&&!l?s=!1:o[1]&&(s===""||s===fs(n))&&(s=!0))}return s}const M0=new WeakMap;function Nu(i,e,n=!1){const s=n?M0:e.propsCache,r=s.get(i);if(r)return r;const a=i.props,o={},l=[];let c=!1;if(!tt(i)){const h=u=>{c=!0;const[p,d]=Nu(u,e,!0);$t(o,p),d&&l.push(...d)};!n&&e.mixins.length&&e.mixins.forEach(h),i.extends&&h(i.extends),i.mixins&&i.mixins.forEach(h)}if(!a&&!c)return Ct(i)&&s.set(i,Bs),Bs;if(nt(a))for(let h=0;h<a.length;h++){const u=Pn(a[h]);bf(u)&&(o[u]=wt)}else if(a)for(const h in a){const u=Pn(h);if(bf(u)){const p=a[h],d=o[u]=nt(p)||tt(p)?{type:p}:$t({},p),_=d.type;let M=!1,g=!0;if(nt(_))for(let m=0;m<_.length;++m){const y=_[m],C=tt(y)&&y.name;if(C==="Boolean"){M=!0;break}else C==="String"&&(g=!1)}else M=tt(_)&&_.name==="Boolean";d[0]=M,d[1]=g,(M||gt(d,"default"))&&l.push(u)}}const f=[o,l];return Ct(i)&&s.set(i,f),f}function bf(i){return i[0]!=="$"&&!_r(i)}const Ac=i=>i==="_"||i==="_ctx"||i==="$stable",Cc=i=>nt(i)?i.map(Vn):[Vn(i)],S0=(i,e,n)=>{if(e._n)return e;const s=Bp((...r)=>Cc(e(...r)),n);return s._c=!1,s},Ou=(i,e,n)=>{const s=i._ctx;for(const r in i){if(Ac(r))continue;const a=i[r];if(tt(a))e[r]=S0(r,a,s);else if(a!=null){const o=Cc(a);e[r]=()=>o}}},Bu=(i,e)=>{const n=Cc(e);i.slots.default=()=>n},ku=(i,e,n)=>{for(const s in e)(n||!Ac(s))&&(i[s]=e[s])},y0=(i,e,n)=>{const s=i.slots=Lu();if(i.vnode.shapeFlag&32){const r=e._;r?(ku(s,e,n),n&&Jh(s,"_",r,!0)):Ou(e,s)}else e&&Bu(i,e)},b0=(i,e,n)=>{const{vnode:s,slots:r}=i;let a=!0,o=wt;if(s.shapeFlag&32){const l=e._;l?n&&l===1?a=!1:ku(r,e,n):(a=!e.$stable,Ou(e,r)),o=e}else e&&(Bu(i,e),o={default:1});if(a)for(const l in r)!Ac(l)&&o[l]==null&&delete r[l]},cn=C0;function E0(i){return T0(i)}function T0(i,e){const n=Ya();n.__VUE__=!0;const{insert:s,remove:r,patchProp:a,createElement:o,createText:l,createComment:c,setText:f,setElementText:h,parentNode:u,nextSibling:p,setScopeId:d=Zn,insertStaticContent:_}=i,M=(D,L,q,F=null,I=null,O=null,H=void 0,te=null,ne=!!L.dynamicChildren)=>{if(D===L)return;D&&!js(D,L)&&(F=j(D),Ee(D,I,O,!0),D=null),L.patchFlag===-2&&(ne=!1,L.dynamicChildren=null);const{type:X,ref:fe,shapeFlag:w}=L;switch(X){case ja:g(D,L,q,F);break;case os:m(D,L,q,F);break;case vo:D==null&&y(L,q,F,H);break;case Hn:z(D,L,q,F,I,O,H,te,ne);break;default:w&1?A(D,L,q,F,I,O,H,te,ne):w&6?se(D,L,q,F,I,O,H,te,ne):(w&64||w&128)&&X.process(D,L,q,F,I,O,H,te,ne,we)}fe!=null&&I?Mr(fe,D&&D.ref,O,L||D,!L):fe==null&&D&&D.ref!=null&&Mr(D.ref,null,O,D,!0)},g=(D,L,q,F)=>{if(D==null)s(L.el=l(L.children),q,F);else{const I=L.el=D.el;L.children!==D.children&&f(I,L.children)}},m=(D,L,q,F)=>{D==null?s(L.el=c(L.children||""),q,F):L.el=D.el},y=(D,L,q,F)=>{[D.el,D.anchor]=_(D.children,L,q,F,D.el,D.anchor)},C=({el:D,anchor:L},q,F)=>{let I;for(;D&&D!==L;)I=p(D),s(D,q,F),D=I;s(L,q,F)},S=({el:D,anchor:L})=>{let q;for(;D&&D!==L;)q=p(D),r(D),D=q;r(L)},A=(D,L,q,F,I,O,H,te,ne)=>{if(L.type==="svg"?H="svg":L.type==="math"&&(H="mathml"),D==null)E(L,q,F,I,O,H,te,ne);else{const X=D.el&&D.el._isVueCE?D.el:null;try{X&&X._beginPatch(),R(D,L,I,O,H,te,ne)}finally{X&&X._endPatch()}}},E=(D,L,q,F,I,O,H,te)=>{let ne,X;const{props:fe,shapeFlag:w,transition:_e,dirs:me}=D;if(ne=D.el=o(D.type,O,fe&&fe.is,fe),w&8?h(ne,D.children):w&16&&x(D.children,ne,null,F,I,_o(D,O),H,te),me&&Vi(D,null,F,"created"),P(ne,D,D.scopeId,H,F),fe){for(const v in fe)v!=="value"&&!_r(v)&&a(ne,v,null,fe[v],O,F);"value"in fe&&a(ne,"value",null,fe.value,O),(X=fe.onVnodeBeforeMount)&&On(X,F,D)}me&&Vi(D,null,F,"beforeMount");const T=w0(I,_e);T&&_e.beforeEnter(ne),s(ne,L,q),((X=fe&&fe.onVnodeMounted)||T||me)&&cn(()=>{try{X&&On(X,F,D),T&&_e.enter(ne),me&&Vi(D,null,F,"mounted")}finally{}},I)},P=(D,L,q,F,I)=>{if(q&&d(D,q),F)for(let O=0;O<F.length;O++)d(D,F[O]);if(I){let O=I.subTree;if(L===O||Vu(O.type)&&(O.ssContent===L||O.ssFallback===L)){const H=I.vnode;P(D,H,H.scopeId,H.slotScopeIds,I.parent)}}},x=(D,L,q,F,I,O,H,te,ne=0)=>{for(let X=ne;X<D.length;X++){const fe=D[X]=te?ci(D[X]):Vn(D[X]);M(null,fe,L,q,F,I,O,H,te)}},R=(D,L,q,F,I,O,H)=>{const te=L.el=D.el;let{patchFlag:ne,dynamicChildren:X,dirs:fe}=L;ne|=D.patchFlag&16;const w=D.props||wt,_e=L.props||wt;let me;if(q&&Wi(q,!1),(me=_e.onVnodeBeforeUpdate)&&On(me,q,L,D),fe&&Vi(L,D,q,"beforeUpdate"),q&&Wi(q,!0),X&&(!D.dynamicChildren||D.dynamicChildren.length!==X.length)&&(ne=0,H=!1,X=null),(w.innerHTML&&_e.innerHTML==null||w.textContent&&_e.textContent==null)&&h(te,""),X?U(D.dynamicChildren,X,te,q,F,_o(L,I),O):H||re(D,L,te,null,q,F,_o(L,I),O,!1),ne>0){if(ne&16)N(te,w,_e,q,I);else if(ne&2&&w.class!==_e.class&&a(te,"class",null,_e.class,I),ne&4&&a(te,"style",w.style,_e.style,I),ne&8){const T=L.dynamicProps;for(let v=0;v<T.length;v++){const B=T[v],W=w[B],ee=_e[B];(ee!==W||B==="value")&&a(te,B,W,ee,I,q)}}ne&1&&D.children!==L.children&&h(te,L.children)}else!H&&X==null&&N(te,w,_e,q,I);((me=_e.onVnodeUpdated)||fe)&&cn(()=>{me&&On(me,q,L,D),fe&&Vi(L,D,q,"updated")},F)},U=(D,L,q,F,I,O,H)=>{for(let te=0;te<L.length;te++){const ne=D[te],X=L[te],fe=ne.el&&(ne.type===Hn||!js(ne,X)||ne.shapeFlag&198)?u(ne.el):q;M(ne,X,fe,null,F,I,O,H,!0)}},N=(D,L,q,F,I)=>{if(L!==q){if(L!==wt)for(const O in L)!_r(O)&&!(O in q)&&a(D,O,L[O],null,I,F);for(const O in q){if(_r(O))continue;const H=q[O],te=L[O];H!==te&&O!=="value"&&a(D,O,te,H,I,F)}"value"in q&&a(D,"value",L.value,q.value,I)}},z=(D,L,q,F,I,O,H,te,ne)=>{const X=L.el=D?D.el:l(""),fe=L.anchor=D?D.anchor:l("");let{patchFlag:w,dynamicChildren:_e,slotScopeIds:me}=L;me&&(te=te?te.concat(me):me),D==null?(s(X,q,F),s(fe,q,F),x(L.children||[],q,fe,I,O,H,te,ne)):w>0&&w&64&&_e&&D.dynamicChildren&&D.dynamicChildren.length===_e.length?(U(D.dynamicChildren,_e,q,I,O,H,te),(L.key!=null||I&&L===I.subTree)&&zu(D,L,!0)):re(D,L,q,fe,I,O,H,te,ne)},se=(D,L,q,F,I,O,H,te,ne)=>{L.slotScopeIds=te,D==null?L.shapeFlag&512?I.ctx.activate(L,q,F,H,ne):oe(L,q,F,I,O,H,ne):Y(D,L,ne)},oe=(D,L,q,F,I,O,H)=>{const te=D.component=B0(D,F,I);if(wc(D)&&(te.ctx.renderer=we),z0(te,!1,H),te.asyncDep){if(I&&I.registerDep(te,Q,H),!D.el){const ne=te.subTree=rs(os);m(null,ne,L,q),D.placeholder=ne.el}}else Q(te,D,L,q,I,O,H)},Y=(D,L,q)=>{const F=L.component=D.component;if(g0(D,L,q))if(F.asyncDep&&!F.asyncResolved){$(F,L,q);return}else F.next=L,F.update();else L.el=D.el,F.vnode=L},Q=(D,L,q,F,I,O,H)=>{const te=()=>{if(D.isMounted){let{next:w,bu:_e,u:me,parent:T,vnode:v}=D;{const Me=Gu(D);if(Me){w&&(w.el=v.el,$(D,w,H)),Me.asyncDep.then(()=>{cn(()=>{D.isUnmounted||X()},I)});return}}let B=w,W;Wi(D,!1),w?(w.el=v.el,$(D,w,H)):w=v,_e&&co(_e),(W=w.props&&w.props.onVnodeBeforeUpdate)&&On(W,T,w,v),Wi(D,!0);const ee=Sf(D),ge=D.subTree;D.subTree=ee,M(ge,ee,u(ge.el),j(ge),D,I,O),w.el=ee.el,B===null&&_0(D,ee.el),me&&cn(me,I),(W=w.props&&w.props.onVnodeUpdated)&&cn(()=>On(W,T,w,v),I)}else{let w;const{el:_e,props:me}=L,{bm:T,m:v,parent:B,root:W,type:ee}=D,ge=Sr(L);Wi(D,!1),T&&co(T),!ge&&(w=me&&me.onVnodeBeforeMount)&&On(w,B,L),Wi(D,!0);{W.ce&&W.ce._hasShadowRoot()&&W.ce._injectChildStyle(ee,D.parent?D.parent.type:void 0);const Me=D.subTree=Sf(D);M(null,Me,q,F,D,I,O),L.el=Me.el}if(v&&cn(v,I),!ge&&(w=me&&me.onVnodeMounted)){const Me=L;cn(()=>On(w,B,Me),I)}(L.shapeFlag&256||B&&Sr(B.vnode)&&B.vnode.shapeFlag&256)&&D.a&&cn(D.a,I),D.isMounted=!0,L=q=F=null}};D.scope.on();const ne=D.effect=new jh(te);D.scope.off();const X=D.update=ne.run.bind(ne),fe=D.job=ne.runIfDirty.bind(ne);fe.i=D,fe.id=D.uid,ne.scheduler=()=>Ec(fe),Wi(D,!0),X()},$=(D,L,q)=>{L.component=D;const F=D.vnode.props;D.vnode=L,D.next=null,x0(D,L.props,F,q),b0(D,L.children,q),gi(),pf(D),_i()},re=(D,L,q,F,I,O,H,te,ne=!1)=>{const X=D&&D.children,fe=D?D.shapeFlag:0,w=L.children,{patchFlag:_e,shapeFlag:me}=L;if(_e>0){if(_e&128){Se(X,w,q,F,I,O,H,te,ne);return}else if(_e&256){pe(X,w,q,F,I,O,H,te,ne);return}}me&8?(fe&16&&ce(X,I,O),w!==X&&h(q,w)):fe&16?me&16?Se(X,w,q,F,I,O,H,te,ne):ce(X,I,O,!0):(fe&8&&h(q,""),me&16&&x(w,q,F,I,O,H,te,ne))},pe=(D,L,q,F,I,O,H,te,ne)=>{D=D||Bs,L=L||Bs;const X=D.length,fe=L.length,w=Math.min(X,fe);let _e;for(_e=0;_e<w;_e++){const me=L[_e]=ne?ci(L[_e]):Vn(L[_e]);M(D[_e],me,q,null,I,O,H,te,ne)}X>fe?ce(D,I,O,!0,!1,w):x(L,q,F,I,O,H,te,ne,w)},Se=(D,L,q,F,I,O,H,te,ne)=>{let X=0;const fe=L.length;let w=D.length-1,_e=fe-1;for(;X<=w&&X<=_e;){const me=D[X],T=L[X]=ne?ci(L[X]):Vn(L[X]);if(js(me,T))M(me,T,q,null,I,O,H,te,ne);else break;X++}for(;X<=w&&X<=_e;){const me=D[w],T=L[_e]=ne?ci(L[_e]):Vn(L[_e]);if(js(me,T))M(me,T,q,null,I,O,H,te,ne);else break;w--,_e--}if(X>w){if(X<=_e){const me=_e+1,T=me<fe?L[me].el:F;for(;X<=_e;)M(null,L[X]=ne?ci(L[X]):Vn(L[X]),q,T,I,O,H,te,ne),X++}}else if(X>_e)for(;X<=w;)Ee(D[X],I,O,!0),X++;else{const me=X,T=X,v=new Map;for(X=T;X<=_e;X++){const ve=L[X]=ne?ci(L[X]):Vn(L[X]);ve.key!=null&&v.set(ve.key,X)}let B,W=0;const ee=_e-T+1;let ge=!1,Me=0;const le=new Array(ee);for(X=0;X<ee;X++)le[X]=0;for(X=me;X<=w;X++){const ve=D[X];if(W>=ee){Ee(ve,I,O,!0);continue}let Be;if(ve.key!=null)Be=v.get(ve.key);else for(B=T;B<=_e;B++)if(le[B-T]===0&&js(ve,L[B])){Be=B;break}Be===void 0?Ee(ve,I,O,!0):(le[Be-T]=X+1,Be>=Me?Me=Be:ge=!0,M(ve,L[Be],q,null,I,O,H,te,ne),W++)}const he=ge?A0(le):Bs;for(B=he.length-1,X=ee-1;X>=0;X--){const ve=T+X,Be=L[ve],Ae=L[ve+1],be=ve+1<fe?Ae.el||Hu(Ae):F;le[X]===0?M(null,Be,q,be,I,O,H,te,ne):ge&&(B<0||X!==he[B]?xe(Be,q,be,2):B--)}}},xe=(D,L,q,F,I=null)=>{const{el:O,type:H,transition:te,children:ne,shapeFlag:X}=D;if(X&6){xe(D.component.subTree,L,q,F);return}if(X&128){D.suspense.move(L,q,F);return}if(X&64){H.move(D,L,q,we);return}if(H===Hn){s(O,L,q);for(let w=0;w<ne.length;w++)xe(ne[w],L,q,F);s(D.anchor,L,q);return}if(H===vo){C(D,L,q);return}if(F!==2&&X&1&&te)if(F===0)te.persisted&&!O[mo]?s(O,L,q):(te.beforeEnter(O),s(O,L,q),cn(()=>te.enter(O),I));else{const{leave:w,delayLeave:_e,afterLeave:me}=te,T=()=>{D.ctx.isUnmounted?r(O):s(O,L,q)},v=()=>{const B=O._isLeaving||!!O[mo];O._isLeaving&&O[mo](!0),te.persisted&&!B?T():w(O,()=>{T(),me&&me()})};_e?_e(O,T,v):v()}else s(O,L,q)},Ee=(D,L,q,F=!1,I=!1)=>{const{type:O,props:H,ref:te,children:ne,dynamicChildren:X,shapeFlag:fe,patchFlag:w,dirs:_e,cacheIndex:me,memo:T}=D;if(w===-2&&(I=!1),te!=null&&(gi(),Mr(te,null,q,D,!0),_i()),me!=null&&(L.renderCache[me]=void 0),fe&256){L.ctx.deactivate(D);return}const v=fe&1&&_e,B=!Sr(D);let W;if(B&&(W=H&&H.onVnodeBeforeUnmount)&&On(W,L,D),fe&6)it(D.component,q,F);else{if(fe&128){D.suspense.unmount(q,F);return}v&&Vi(D,null,L,"beforeUnmount"),fe&64?D.type.remove(D,L,q,we,F):X&&!X.hasOnce&&(O!==Hn||w>0&&w&64)?ce(X,L,q,!1,!0):(O===Hn&&w&384||!I&&fe&16)&&ce(ne,L,q),F&&rt(D)}const ee=T!=null&&me==null;(B&&(W=H&&H.onVnodeUnmounted)||v||ee)&&cn(()=>{W&&On(W,L,D),v&&Vi(D,null,L,"unmounted"),ee&&(D.el=null)},q)},rt=D=>{const{type:L,el:q,anchor:F,transition:I}=D;if(L===Hn){_t(q,F);return}if(L===vo){S(D);return}const O=()=>{r(q),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(D.shapeFlag&1&&I&&!I.persisted){const{leave:H,delayLeave:te}=I,ne=()=>H(q,O);te?te(D.el,O,ne):ne()}else O()},_t=(D,L)=>{let q;for(;D!==L;)q=p(D),r(D),D=q;r(L)},it=(D,L,q)=>{const{bum:F,scope:I,job:O,subTree:H,um:te,m:ne,a:X}=D;Ef(ne),Ef(X),F&&co(F),I.stop(),O&&(O.flags|=8,Ee(H,D,L,q)),te&&cn(te,L),cn(()=>{D.isUnmounted=!0},L)},ce=(D,L,q,F=!1,I=!1,O=0)=>{for(let H=O;H<D.length;H++)Ee(D[H],L,q,F,I)},j=D=>{if(D.shapeFlag&6)return j(D.component.subTree);if(D.shapeFlag&128)return D.suspense.next();const L=p(D.anchor||D.el),q=L&&L[Vp];return q?p(q):L};let ae=!1;const Pe=(D,L,q)=>{let F;D==null?L._vnode&&(Ee(L._vnode,null,null,!0),F=L._vnode.component):M(L._vnode||null,D,L,null,null,null,q),L._vnode=D,ae||(ae=!0,pf(F),gu(),ae=!1)},we={p:M,um:Ee,m:xe,r:rt,mt:oe,mc:x,pc:re,pbc:U,n:j,o:i};return{render:Pe,hydrate:void 0,createApp:f0(Pe)}}function _o({type:i,props:e},n){return n==="svg"&&i==="foreignObject"||n==="mathml"&&i==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Wi({effect:i,job:e},n){n?(i.flags|=32,e.flags|=4):(i.flags&=-33,e.flags&=-5)}function w0(i,e){return(!i||i&&!i.pendingBranch)&&e&&!e.persisted}function zu(i,e,n=!1){const s=i.children,r=e.children;if(nt(s)&&nt(r))for(let a=0;a<s.length;a++){const o=s[a];let l=r[a];l.shapeFlag&1&&!l.dynamicChildren&&((l.patchFlag<=0||l.patchFlag===32)&&(l=r[a]=ci(r[a]),l.el=o.el),!n&&l.patchFlag!==-2&&zu(o,l)),l.type===ja&&(l.patchFlag===-1&&(l=r[a]=ci(l)),l.el=o.el),l.type===os&&!l.el&&(l.el=o.el)}}function A0(i){const e=i.slice(),n=[0];let s,r,a,o,l;const c=i.length;for(s=0;s<c;s++){const f=i[s];if(f!==0){if(r=n[n.length-1],i[r]<f){e[s]=r,n.push(s);continue}for(a=0,o=n.length-1;a<o;)l=a+o>>1,i[n[l]]<f?a=l+1:o=l;f<i[n[a]]&&(a>0&&(e[s]=n[a-1]),n[a]=s)}}for(a=n.length,o=n[a-1];a-- >0;)n[a]=o,o=e[o];return n}function Gu(i){const e=i.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Gu(e)}function Ef(i){if(i)for(let e=0;e<i.length;e++)i[e].flags|=8}function Hu(i){if(i.placeholder)return i.placeholder;const e=i.component;return e?Hu(e.subTree):null}const Vu=i=>i.__isSuspense;function C0(i,e){e&&e.pendingBranch?nt(i)?e.effects.push(...i):e.effects.push(i):Op(i)}const Hn=Symbol.for("v-fgt"),ja=Symbol.for("v-txt"),os=Symbol.for("v-cmt"),vo=Symbol.for("v-stc"),ss=[];let gn=null;function R0(i=!1){ss.push(gn=i?null:[])}function Wu(){ss.pop(),gn=ss[ss.length-1]||null}let Cr=1;function Tf(i,e=!1){Cr+=i,i<0&&gn&&e&&(gn.hasOnce=!0)}function P0(i){return i.dynamicChildren=Cr>0?gn||Bs:null,Wu(),Cr>0&&gn&&gn.push(i),i}function D0(i,e,n,s,r,a){return P0(Ia(i,e,n,s,r,a,!0))}function Xu(i){return i?i.__v_isVNode===!0:!1}function js(i,e){return i.type===e.type&&i.key===e.key}const qu=({key:i})=>i??null,Sa=({ref:i,ref_key:e,ref_for:n})=>(typeof i=="number"&&(i=""+i),i!=null?Bt(i)||tn(i)||tt(i)?{i:Yn,r:i,k:e,f:!!n}:i:null);function Ia(i,e=null,n=null,s=0,r=null,a=i===Hn?0:1,o=!1,l=!1){const c={__v_isVNode:!0,__v_skip:!0,type:i,props:e,key:e&&qu(e),ref:e&&Sa(e),scopeId:vu,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:s,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Yn};return l?(Ua(c,n),a&128&&i.normalize(c)):n&&(c.shapeFlag|=Bt(n)?8:16),Cr>0&&!o&&gn&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&gn.push(c),c}const rs=F0;function F0(i,e=null,n=null,s=0,r=null,a=!1){if((!i||i===n0)&&(i=os),Xu(i)){const l=Xs(i,e,!0);return n&&Ua(l,n),Cr>0&&!a&&gn&&(l.shapeFlag&6?gn[gn.indexOf(i)]=l:gn.push(l)),l.patchFlag=-2,l}if(W0(i)&&(i=i.__vccOpts),e){e=L0(e);let{class:l,style:c}=e;l&&!Bt(l)&&(e.class=pc(l)),Ct(c)&&(bc(c)&&!nt(c)&&(c=$t({},c)),e.style=dc(c))}const o=Bt(i)?1:Vu(i)?128:Za(i)?64:Ct(i)?4:tt(i)?2:0;return Ia(i,e,n,s,r,o,a,!0)}function L0(i){return i?bc(i)||Iu(i)?$t({},i):i:null}function Xs(i,e,n=!1,s=!1){const{props:r,ref:a,patchFlag:o,children:l,transition:c}=i,f=e?U0(r||{},e):r,h={__v_isVNode:!0,__v_skip:!0,type:i.type,props:f,key:f&&qu(f),ref:e&&e.ref?n&&a?nt(a)?a.concat(Sa(e)):[a,Sa(e)]:Sa(e):a,scopeId:i.scopeId,slotScopeIds:i.slotScopeIds,children:l,target:i.target,targetStart:i.targetStart,targetAnchor:i.targetAnchor,staticCount:i.staticCount,shapeFlag:i.shapeFlag,patchFlag:e&&i.type!==Hn?o===-1?16:o|16:o,dynamicProps:i.dynamicProps,dynamicChildren:i.dynamicChildren,appContext:i.appContext,dirs:i.dirs,transition:c,component:i.component,suspense:i.suspense,ssContent:i.ssContent&&Xs(i.ssContent),ssFallback:i.ssFallback&&Xs(i.ssFallback),placeholder:i.placeholder,el:i.el,anchor:i.anchor,ctx:i.ctx,ce:i.ce};return c&&s&&Tc(h,c.clone(h)),h}function I0(i=" ",e=0){return rs(ja,null,i,e)}function Vn(i){return i==null||typeof i=="boolean"?rs(os):nt(i)?rs(Hn,null,i.slice()):Xu(i)?ci(i):rs(ja,null,String(i))}function ci(i){return i.el===null&&i.patchFlag!==-1||i.memo?i:Xs(i)}function Ua(i,e){let n=0;const{shapeFlag:s}=i;if(e==null)e=null;else if(nt(e))n=16;else if(typeof e=="object")if(s&65){const r=e.default;r&&(r._c&&(r._d=!1),Ua(i,r()),r._c&&(r._d=!0));return}else{n=32;const r=e._;!r&&!Iu(e)?e._ctx=Yn:r===3&&Yn&&(Yn.slots._===1?e._=1:(e._=2,i.patchFlag|=1024))}else if(tt(e)){if(s&65){Ua(i,{default:e});return}e={default:e,_ctx:Yn},n=32}else e=String(e),s&64?(n=16,e=[I0(e)]):n=8;i.children=e,i.shapeFlag|=n}function U0(...i){const e={};for(let n=0;n<i.length;n++){const s=i[n];for(const r in s)if(r==="class")e.class!==s.class&&(e.class=pc([e.class,s.class]));else if(r==="style")e.style=dc([e.style,s.style]);else if(Wa(r)){const a=e[r],o=s[r];o&&a!==o&&!(nt(a)&&a.includes(o))?e[r]=a?[].concat(a,o):o:o==null&&a==null&&!Xa(r)&&(e[r]=o)}else r!==""&&(e[r]=s[r])}return e}function On(i,e,n,s=null){Ln(i,e,7,[n,s])}const N0=Ru();let O0=0;function B0(i,e,n){const s=i.type,r=(e?e.appContext:i.appContext)||N0,a={uid:O0++,vnode:i,type:s,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new rp(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Nu(s,r),emitsOptions:Pu(s,r),emit:null,emitted:null,propsDefaults:wt,inheritAttrs:s.inheritAttrs,ctx:wt,data:wt,props:wt,attrs:wt,slots:wt,refs:wt,setupState:wt,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=e?e.root:a,a.emit=u0.bind(null,a),i.ce&&i.ce(a),a}let ln=null;const k0=()=>ln||Yn;let Na,Rr;{const i=Ya(),e=(n,s)=>{let r;return(r=i[n])||(r=i[n]=[]),r.push(s),a=>{r.length>1?r.forEach(o=>o(a)):r[0](a)}};Na=e("__VUE_INSTANCE_SETTERS__",n=>ln=n),Rr=e("__VUE_SSR_SETTERS__",n=>Pr=n)}const Br=i=>{const e=ln;return Na(i),i.scope.on(),()=>{i.scope.off(),Na(e)}},wf=()=>{ln&&ln.scope.off(),Na(null)};function Yu(i){return i.vnode.shapeFlag&4}let Pr=!1;function z0(i,e=!1,n=!1){e&&Rr(e);const{props:s,children:r}=i.vnode,a=Yu(i);v0(i,s,a,e),y0(i,r,n||e);const o=a?G0(i,e):void 0;return e&&Rr(!1),o}function G0(i,e){const n=i.type;i.accessCache=Object.create(null),i.proxy=new Proxy(i.ctx,i0);const{setup:s}=n;if(s){gi();const r=i.setupContext=s.length>1?V0(i):null,a=Br(i),o=Or(s,i,0,[i.props,r]),l=Kh(o);if(_i(),a(),(l||i.sp)&&!Sr(i)&&yu(i),l){if(o.then(wf,wf),e)return o.then(c=>{Rr(!0);try{Af(i,c,e)}finally{Rr(!1)}}).catch(c=>{Ka(c,i,0)});i.asyncDep=o}else Af(i,o)}else $u(i)}function Af(i,e,n){tt(e)?i.type.__ssrInlineRender?i.ssrRender=e:i.render=e:Ct(e)&&(i.setupState=du(e)),$u(i)}function $u(i,e,n){const s=i.type;i.render||(i.render=s.render||Zn);{const r=Br(i);gi();try{s0(i)}finally{_i(),r()}}}const H0={get(i,e){return jt(i,"get",""),i[e]}};function V0(i){const e=n=>{i.exposed=n||{}};return{attrs:new Proxy(i.attrs,H0),slots:i.slots,emit:i.emit,expose:e}}function Rc(i){return i.exposed?i.exposeProxy||(i.exposeProxy=new Proxy(du(Tp(i.exposed)),{get(e,n){if(n in e)return e[n];if(n in yr)return yr[n](i)},has(e,n){return n in e||n in yr}})):i.proxy}function W0(i){return tt(i)&&"__vccOpts"in i}const X0=(i,e)=>Dp(i,e,Pr),q0="3.5.42";/**
* @vue/runtime-dom v3.5.42
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ml;const Cf=typeof window<"u"&&window.trustedTypes;if(Cf)try{ml=Cf.createPolicy("vue",{createHTML:i=>i})}catch{}const Ku=ml?i=>ml.createHTML(i):i=>i,Y0="http://www.w3.org/2000/svg",$0="http://www.w3.org/1998/Math/MathML",li=typeof document<"u"?document:null,Rf=li&&li.createElement("template"),K0={insert:(i,e,n)=>{e.insertBefore(i,n||null)},remove:i=>{const e=i.parentNode;e&&e.removeChild(i)},createElement:(i,e,n,s)=>{const r=e==="svg"?li.createElementNS(Y0,i):e==="mathml"?li.createElementNS($0,i):n?li.createElement(i,{is:n}):li.createElement(i);return i==="select"&&s&&s.multiple!=null&&r.setAttribute("multiple",s.multiple),r},createText:i=>li.createTextNode(i),createComment:i=>li.createComment(i),setText:(i,e)=>{i.nodeValue=e},setElementText:(i,e)=>{i.textContent=e},parentNode:i=>i.parentNode,nextSibling:i=>i.nextSibling,querySelector:i=>li.querySelector(i),setScopeId(i,e){i.setAttribute(e,"")},insertStaticContent(i,e,n,s,r,a){const o=n?n.previousSibling:e.lastChild;if(r&&(r===a||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),n),!(r===a||!(r=r.nextSibling)););else{Rf.innerHTML=Ku(s==="svg"?`<svg>${i}</svg>`:s==="mathml"?`<math>${i}</math>`:i);const l=Rf.content;if(s==="svg"||s==="mathml"){const c=l.firstChild;for(;c.firstChild;)l.appendChild(c.firstChild);l.removeChild(c)}e.insertBefore(l,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Z0=Symbol("_vtc");function J0(i,e,n){const s=i[Z0];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?i.removeAttribute("class"):n?i.setAttribute("class",e):i.className=e}const Pf=Symbol("_vod"),Q0=Symbol("_vsh"),j0=Symbol(""),em=/(?:^|;)\s*display\s*:/;function tm(i,e,n){const s=i.style,r=Bt(n);let a=!1;if(n&&!r){if(e)if(Bt(e))for(const o of e.split(";")){const l=o.slice(0,o.indexOf(":")).trim();n[l]==null&&ur(s,l,"")}else for(const o in e)n[o]==null&&ur(s,o,"");for(const o in n){o==="display"&&(a=!0);const l=n[o];l!=null?im(i,o,!Bt(e)&&e?e[o]:void 0,l)||ur(s,o,l):ur(s,o,"")}}else if(r){if(e!==n){const o=s[j0];o&&(n+=";"+o),s.cssText=n,a=em.test(n)}}else e&&i.removeAttribute("style");Pf in i&&(i[Pf]=a?s.display:"",i[Q0]&&(s.display="none"))}const Xr=/\s*!important$/;function ur(i,e,n){if(nt(n))n.forEach(s=>ur(i,e,s));else if(n==null&&(n=""),e.startsWith("--"))Xr.test(n)?i.setProperty(e,n.replace(Xr,""),"important"):i.setProperty(e,n);else{const s=nm(i,e);Xr.test(n)?i.setProperty(fs(s),n.replace(Xr,""),"important"):i[s]=n}}const Df=["Webkit","Moz","ms"],xo={};function nm(i,e){const n=xo[e];if(n)return n;let s=Pn(e);if(s!=="filter"&&s in i)return xo[e]=s;s=Zh(s);for(let r=0;r<Df.length;r++){const a=Df[r]+s;if(a in i)return xo[e]=a}return e}function im(i,e,n,s){return i.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Bt(s)&&n===s}const Ff="http://www.w3.org/1999/xlink";function Lf(i,e,n,s,r,a=ip(e)){s&&e.startsWith("xlink:")?n==null?i.removeAttributeNS(Ff,e.slice(6,e.length)):i.setAttributeNS(Ff,e,n):n==null||a&&!Qh(n)?i.removeAttribute(e):i.setAttribute(e,a?"":Oi(n)?String(n):n)}function If(i,e,n,s,r){if(e==="innerHTML"||e==="textContent"){n!=null&&(i[e]=e==="innerHTML"?Ku(n):n);return}const a=i.tagName;if(e==="value"&&a!=="PROGRESS"&&!a.includes("-")){const l=a==="OPTION"?i.getAttribute("value")||"":i.value,c=n==null?i.type==="checkbox"?"on":"":String(n);(l!==c||!("_value"in i))&&(i.value=c),n==null&&i.removeAttribute(e),i._value=n;return}let o=!1;if(n===""||n==null){const l=typeof i[e];l==="boolean"?n=Qh(n):n==null&&l==="string"?(n="",o=!0):l==="number"&&(n=0,o=!0)}try{i[e]=n}catch{}o&&i.removeAttribute(r||e)}function sm(i,e,n,s){i.addEventListener(e,n,s)}function rm(i,e,n,s){i.removeEventListener(e,n,s)}const Uf=Symbol("_vei");function am(i,e,n,s,r=null){const a=i[Uf]||(i[Uf]={}),o=a[e];if(s&&o)o.value=s;else{const[l,c]=cm(e);if(s){const f=a[e]=um(s,r);sm(i,l,f,c)}else o&&(rm(i,l,o,c),a[e]=void 0)}}const om=/(Once|Passive|Capture)$/,lm=/^on:?(?:Once|Passive|Capture)$/;function cm(i){let e,n;for(;(n=i.match(om))&&!lm.test(i);)e||(e={}),i=i.slice(0,i.length-n[1].length),e[n[1].toLowerCase()]=!0;return[i[2]===":"?i.slice(3):fs(i.slice(2)),e]}let Mo=0;const fm=Promise.resolve(),hm=()=>Mo||(fm.then(()=>Mo=0),Mo=Date.now());function um(i,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const r=n.value;if(nt(r)){const a=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{a.call(s),s._stopped=!0};const o=r.slice(),l=[s];for(let c=0;c<o.length&&!s._stopped;c++){const f=o[c];f&&Ln(f,e,5,l)}}else Ln(r,e,5,[s])};return n.value=i,n.attached=hm(),n}const Nf=i=>i.charCodeAt(0)===111&&i.charCodeAt(1)===110&&i.charCodeAt(2)>96&&i.charCodeAt(2)<123,dm=(i,e,n,s,r,a)=>{const o=r==="svg";e==="class"?J0(i,s,o):e==="style"?tm(i,n,s):Wa(e)?Xa(e)||am(i,e,n,s,a):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):pm(i,e,s,o))?(If(i,e,s),!i.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Lf(i,e,s,o,a,e!=="value")):i._isVueCE&&(mm(i,e)||i._def.__asyncLoader&&(/[A-Z]/.test(e)||!Bt(s)))?If(i,Pn(e),s,a,e):(e==="true-value"?i._trueValue=s:e==="false-value"&&(i._falseValue=s),Lf(i,e,s,o))};function pm(i,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in i&&Nf(e)&&tt(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&i.tagName==="IFRAME"||e==="form"||e==="list"&&i.tagName==="INPUT"||e==="type"&&i.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=i.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return Nf(e)&&Bt(n)?!1:e in i}function mm(i,e){const n=i._def.props;if(!n)return!1;const s=Pn(e);return Array.isArray(n)?n.some(r=>Pn(r)===s):Object.keys(n).some(r=>Pn(r)===s)}const gm=$t({patchProp:dm},K0);let Of;function _m(){return Of||(Of=E0(gm))}const vm=(...i)=>{const e=_m().createApp(...i),{mount:n}=e;return e.mount=s=>{const r=Mm(s);if(!r)return;const a=e._component;!tt(a)&&!a.render&&!a.template&&(a.template=r.innerHTML),r.nodeType===1&&(r.textContent="");const o=n(r,!1,xm(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function xm(i){if(i instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&i instanceof MathMLElement)return"mathml"}function Mm(i){return Bt(i)?document.querySelector(i):i}const K={cream:"#FFF9F1",creamDeep:"#F5E9D8",sakura:"#F5B9C5",sakuraDeep:"#E89AAB",mist:"#A9D6DF",mint:"#BFDDBE",lavender:"#C9B9DF",peach:"#F5B8A0",gold:"#F5C896",goldDeep:"#E0A868",brown:"#554457",brownSoft:"#7A6880",night0:"#241F3D",night1:"#3D3663",night2:"#5A4E85",dawn0:"#F8D9C4",dawn1:"#F5B8A0",wall:"#E9DFF2",floor:"#E3C4A2",floorDeep:"#D4AE85"};function Re(i,e,n,s,r,a){a=Math.min(a,s/2,r/2),i.beginPath(),i.moveTo(e+a,n),i.arcTo(e+s,n,e+s,n+r,a),i.arcTo(e+s,n+r,e,n+r,a),i.arcTo(e,n+r,e,n,a),i.arcTo(e,n,e+s,n,a),i.closePath()}function Fe(i,e,n,s){i.beginPath(),i.arc(e,n,s,0,Math.PI*2)}function Xt(i,e,n,s,r,a=0){i.beginPath(),i.ellipse(e,n,s,r,a,0,Math.PI*2)}function Jn(i,e,n,s,r=0){i.beginPath();for(let a=0;a<8;a++){const o=r+Math.PI/4*a,l=a%2===0?s:s*.32,c=e+Math.cos(o)*l,f=n+Math.sin(o)*l;a===0?i.moveTo(c,f):i.lineTo(c,f)}i.closePath()}function as(i,e,n,s,r=-Math.PI/2){i.beginPath();for(let a=0;a<10;a++){const o=r+Math.PI/5*a,l=a%2===0?s:s*.45,c=e+Math.cos(o)*l,f=n+Math.sin(o)*l;a===0?i.moveTo(c,f):i.lineTo(c,f)}i.closePath()}function Sm(i,e,n,s,r={}){const{sleeping:a=!1,blanket:o=!1,blink:l=!1,breath:c=0,tint:f=null,outfit:h=null}=r,u=f||K.cream,p=s*(1+c*.02);i.save(),i.translate(e,n),i.scale(p/s*s,p/s*s),i.scale(1,1),i.fillStyle="rgba(85,68,87,0.10)",Xt(i,0,30*s,62*s,10*s),i.fill();const d=[[-28,4,26],[-10,-12,28],[14,-12,27],[32,2,24],[18,12,26],[-8,14,27],[-32,14,20]];i.fillStyle=u;for(const[g,m,y]of d)Fe(i,g*s,m*s,y*s),i.fill();i.fillStyle="rgba(245,185,197,0.18)";for(const[g,m,y]of[[-8,14,22],[18,12,21],[-32,14,16]])Fe(i,g*s,(m+3)*s,y*s),i.fill();const _=-42*s,M=-6*s;if(i.fillStyle=u,Fe(i,_,M,21*s),i.fill(),i.fillStyle="#F7E3CE",Xt(i,_-9*s,M+6*s,11*s,8*s),i.fill(),i.fillStyle=K.creamDeep,Xt(i,_-4*s,M-19*s,9*s,5*s,-.5),i.fill(),Xt(i,_+12*s,M-18*s,9*s,5*s,.4),i.fill(),i.fillStyle=K.sakura,Xt(i,_-4*s,M-18*s,5*s,2.6*s,-.5),i.fill(),Xt(i,_+12*s,M-17*s,5*s,2.6*s,.4),i.fill(),Bf(i,_-12*s,M-26*s,s,K.sakura,K.sakuraDeep),Bf(i,_+8*s,M-27*s,s,K.mint,"#9CC49B"),i.strokeStyle=K.brown,i.lineWidth=2.2*s,i.lineCap="round",a||l?(i.beginPath(),i.arc(_-8*s,M+1*s,4*s,.15*Math.PI,.85*Math.PI),i.stroke(),i.beginPath(),i.arc(_+6*s,M+1*s,4*s,.15*Math.PI,.85*Math.PI),i.stroke()):(i.fillStyle=K.brown,Fe(i,_-8*s,M,2.6*s),i.fill(),Fe(i,_+6*s,M,2.6*s),i.fill()),i.fillStyle=K.brownSoft,Fe(i,_-13*s,M+5*s,1.8*s),i.fill(),i.fillStyle="rgba(245,185,197,0.55)",Fe(i,_-16*s,M+10*s,4*s),i.fill(),Fe(i,_+12*s,M+10*s,4*s),i.fill(),o){i.fillStyle=K.mist,Re(i,-18*s,-4*s,74*s,40*s,12*s),i.fill(),i.fillStyle="rgba(255,249,241,0.85)";for(const[g,m]of[[0,8],[22,18],[42,8],[12,28],[34,28]])Jn(i,g*s-18*s+6*s,m*s-4*s,4*s),i.fill();i.strokeStyle="#8FC3CD",i.lineWidth=2*s,i.beginPath();for(let g=0;g<=8;g++){const m=(-18+g*9.25)*s,y=-4*s+(g%2===0?0:3*s);g===0?i.moveTo(m,y):i.lineTo(m,y)}i.stroke()}h&&ym(i,_,M,s,h),i.restore()}function ym(i,e,n,s,r){if(i.save(),r==="bow"){const a=e-4*s,o=n-22*s;i.fillStyle=K.sakuraDeep,i.beginPath(),i.moveTo(a,o),i.lineTo(a-10*s,o-7*s),i.lineTo(a-10*s,o+7*s),i.closePath(),i.fill(),i.beginPath(),i.moveTo(a,o),i.lineTo(a+10*s,o-7*s),i.lineTo(a+10*s,o+7*s),i.closePath(),i.fill(),Fe(i,a,o,3.5*s),i.fill()}else if(r==="nightcap"){const a=e+2*s,o=n-24*s;i.fillStyle=K.lavender,i.beginPath(),i.moveTo(a-13*s,o+6*s),i.quadraticCurveTo(a-10*s,o-12*s,a+12*s,o-8*s),i.quadraticCurveTo(a+4*s,o+2*s,a+12*s,o+6*s),i.closePath(),i.fill(),i.fillStyle=K.gold,Fe(i,a+12*s,o-8*s,3.5*s),i.fill(),i.fillStyle=K.cream,Re(i,a-14*s,o+4*s,26*s,6*s,3*s),i.fill()}else if(r==="scarf")i.strokeStyle=K.mint,i.lineWidth=7*s,i.lineCap="round",i.beginPath(),i.arc(e+10*s,n+10*s,10*s,-.4,Math.PI*.8),i.stroke(),i.fillStyle=K.mint,Re(i,e+16*s,n+12*s,6*s,16*s,3*s),i.fill();else if(r==="flower_crown"){const a=[K.sakura,K.gold,K.cream,K.sakura,K.gold];for(let o=0;o<5;o++){const l=Math.PI+o/4*Math.PI;i.fillStyle=a[o],Fe(i,e+Math.cos(l)*14*s,n-16*s+Math.sin(l)*8*s,3.5*s),i.fill()}}else if(r==="halo"){i.strokeStyle=K.gold,i.lineWidth=3.5*s,i.beginPath(),i.ellipse(e,n-32*s,13*s,5*s,0,0,Math.PI*2),i.stroke();const a=i.createRadialGradient(e,n-32*s,2,e,n-32*s,20*s);a.addColorStop(0,"rgba(245,200,150,0.4)"),a.addColorStop(1,"rgba(245,200,150,0)"),i.fillStyle=a,Fe(i,e,n-32*s,20*s),i.fill()}i.restore()}function Bf(i,e,n,s,r,a){i.fillStyle=r,i.beginPath(),i.moveTo(e-5*s,n+4*s),i.quadraticCurveTo(e,n-9*s,e+5*s,n+4*s),i.closePath(),i.fill(),i.strokeStyle=a,i.lineWidth=1.4*s,i.beginPath(),i.moveTo(e-3.4*s,n+1*s),i.lineTo(e+3.4*s,n+1*s),i.stroke(),i.beginPath(),i.moveTo(e-2*s,n-2.5*s),i.lineTo(e+2*s,n-2.5*s),i.stroke(),i.fillStyle=a,Fe(i,e,n-8*s,1.8*s),i.fill()}function Zu(i,e,n,s,r={}){const{phase:a=0,alpha:o=1,glow:l=!0}=r;i.save(),i.translate(e,n),i.globalAlpha=o,l&&(i.fillStyle="rgba(245,200,150,0.16)",Xt(i,0,34*s,54*s,8*s),i.fill());const c=K.brown,f=K.gold,h=[{hipX:18,ph:a},{hipX:26,ph:a+Math.PI*.15},{hipX:-18,ph:a+Math.PI},{hipX:-26,ph:a+Math.PI*1.15}];i.strokeStyle=c,i.lineCap="round";for(const u of h){const p=Math.sin(u.ph),d=Math.max(0,Math.sin(u.ph+Math.PI/2))*10*s,_=(u.hipX+p*16)*s,M=22*s-d*.4,g=(u.hipX+p*26)*s,m=40*s-d;i.lineWidth=5*s,i.beginPath(),i.moveTo(u.hipX*s,6*s),i.lineTo(_,M),i.stroke(),i.lineWidth=3.6*s,i.beginPath(),i.moveTo(_,M),i.lineTo(g,m),i.stroke(),i.fillStyle=f,Fe(i,g,m,2.6*s),i.fill()}i.fillStyle=c,Xt(i,0,0,34*s,17*s,-.06),i.fill(),i.beginPath(),i.moveTo(22*s,-6*s),i.quadraticCurveTo(38*s,-20*s,46*s,-34*s),i.quadraticCurveTo(50*s,-40*s,46*s,-42*s),i.quadraticCurveTo(38*s,-44*s,34*s,-36*s),i.quadraticCurveTo(26*s,-22*s,12*s,-12*s),i.closePath(),i.fill(),Xt(i,48*s,-40*s,10*s,7*s,-.5),i.fill(),i.fillStyle="#6A5870",Xt(i,56*s,-44*s,4.5*s,3*s,-.5),i.fill(),i.fillStyle=c,i.beginPath(),i.moveTo(42*s,-46*s),i.lineTo(36*s,-54*s),i.lineTo(45*s,-50*s),i.closePath(),i.fill(),i.strokeStyle=f,i.lineCap="round";for(const u of[0,4])i.lineWidth=(3-u*.3)*s,i.beginPath(),i.moveTo((46+u)*s,-48*s),i.bezierCurveTo((40+u)*s,-66*s,(46+u)*s,-78*s,(56+u)*s,-86*s),i.stroke();i.fillStyle=f,Fe(i,50*s,-42*s,1.8*s),i.fill(),i.strokeStyle=c,i.lineWidth=4*s,i.beginPath(),i.moveTo(-32*s,-4*s),i.quadraticCurveTo(-42*s,-10*s+Math.sin(a*2)*3*s,-44*s,-2*s),i.stroke(),i.strokeStyle="rgba(245,200,150,0.75)",i.lineWidth=2*s,i.beginPath(),i.moveTo(-30*s,-12*s),i.quadraticCurveTo(0,-20*s,24*s,-10*s),i.stroke(),i.restore()}function bm(i,e,n,s,r){if(i.save(),i.translate(n,s),e==="月光瓶")i.fillStyle="rgba(169,214,223,0.55)",Re(i,-10*r,-12*r,20*r,26*r,6*r),i.fill(),i.fillStyle=K.gold,Re(i,-4*r,-18*r,8*r,7*r,2*r),i.fill(),i.fillStyle="rgba(245,200,150,0.9)",Fe(i,0,2*r,6*r),i.fill(),i.fillStyle="rgba(255,249,241,0.9)",Jn(i,0,2*r,3.4*r),i.fill();else if(e==="星砂")i.fillStyle=K.gold,i.beginPath(),i.moveTo(-12*r,12*r),i.quadraticCurveTo(0,-10*r,12*r,12*r),i.closePath(),i.fill(),i.fillStyle=K.cream,Jn(i,-3*r,2*r,2.6*r),i.fill(),Jn(i,5*r,6*r,2*r),i.fill();else{i.strokeStyle="#C9A86B",i.lineWidth=2.4*r,i.lineCap="round";for(const[a,o]of[[-6,-6],[0,2],[6,8]])i.beginPath(),i.moveTo(a*r,12*r),i.quadraticCurveTo((a+o)*r,-4*r,(a+o*1.6)*r,-14*r),i.stroke();i.fillStyle=K.gold,Fe(i,-12*r,-14*r,2*r),i.fill()}i.restore()}function Em(){let i=null,e,n,s,r,a,o,l=!1,c="none",f=null,h=0,u=0,p=null,d="none",_=null,M=null;const g={C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,G5:783.99,A5:880,C6:1046.5,E6:1318.5,G6:1568},m=["C5",null,"E5",null,"G5",null,"E5",null,"A4",null,"C5",null,"E5",null,"C5",null,"F4",null,"A4",null,"C5",null,"A4",null,"G4",null,"B4",null,"D5",null,"G4",null],y=["C5","D5","E5","G5","A5","C6","E6"],C=[["C4","E4","G4","B4"],["A3","C4","E4","G4"],["F3","A3","C4","E4"],["G3","B3","D4","G4"]],S={A3:220,F3:174.61,G3:196};function A(j){return S[j]||g[j]||440}function E(){if(!i){const j=window.AudioContext||window.webkitAudioContext;i=new j,e=i.createGain(),e.gain.value=l?0:.85,e.connect(i.destination),n=i.createGain(),n.gain.value=.5,n.connect(e),s=i.createGain(),s.gain.value=.55,s.connect(e),r=i.createGain(),r.gain.value=.6,r.connect(e),i.addEventListener("statechange",()=>{(i.state==="interrupted"||i.state==="suspended")&&i.resume().catch(()=>{})})}if((i.state==="suspended"||i.state==="interrupted")&&i.resume().catch(()=>{}),d!=="none"){const j=d;d="none",Y(j)}}function P(j,ae,Pe,we,Oe,D,L=.01){const q=i.createOscillator(),F=i.createGain();q.type=we,q.frequency.value=j,F.gain.setValueAtTime(0,ae),F.gain.linearRampToValueAtTime(Oe,ae+L),F.gain.exponentialRampToValueAtTime(1e-4,ae+Pe),q.connect(F),F.connect(D),q.start(ae),q.stop(ae+Pe+.05)}function x(j,ae){P(j,ae,1.4,"triangle",.22,n),P(j*2,ae,.8,"sine",.06,n)}function R(j,ae,Pe){for(const we of j)P(we,ae,Pe,"sine",.05,n,Pe*.3),P(we*2.003,ae,Pe,"sine",.02,n,Pe*.35)}function U(){Q();const j=i.sampleRate*2,ae=i.createBuffer(1,j,i.sampleRate),Pe=ae.getChannelData(0);for(let L=0;L<j;L++)Pe[L]=Math.random()*2-1;o=i.createBufferSource(),o.buffer=ae,o.loop=!0;const we=i.createBiquadFilter();we.type="bandpass",we.frequency.value=480,we.Q.value=.6,a=i.createGain(),a.gain.value=0,o.connect(we),we.connect(a),a.connect(n),o.start(),a.gain.linearRampToValueAtTime(.05,i.currentTime+2);const Oe=i.createOscillator(),D=i.createGain();Oe.frequency.value=.13,D.gain.value=.028,Oe.connect(D),D.connect(a.gain),Oe.start(),o._lfo=Oe}function N(){z(),p=setInterval(()=>{if(!i||l)return;const j=i.currentTime+.05,ae=2+Math.floor(Math.random()*3),Pe=3900+Math.random()*500;for(let we=0;we<ae;we++)P(Pe,j+we*.1,.06,"sine",.016,r)},1300+Math.random()*500)}function z(){p&&(clearInterval(p),p=null)}function se(){oe();const j=i.sampleRate*2,ae=i.createBuffer(1,j,i.sampleRate),Pe=ae.getChannelData(0);for(let Oe=0;Oe<j;Oe++)Pe[Oe]=Math.random()*2-1;_=i.createBufferSource(),_.buffer=ae,_.loop=!0;const we=i.createBiquadFilter();we.type="highpass",we.frequency.value=1200,M=i.createGain(),M.gain.value=0,_.connect(we),we.connect(M),M.connect(r),_.start(),M.gain.linearRampToValueAtTime(.04,i.currentTime+1.5)}function oe(){if(_){try{M.gain.linearRampToValueAtTime(0,i.currentTime+.4);const j=_;setTimeout(()=>j.stop(),600)}catch{}_=null}}function Y(j){d!==j&&(d=j,i&&(z(),oe(),j==="night"?N():j==="rain"&&se()))}function Q(){if(o){try{a.gain.linearRampToValueAtTime(0,i.currentTime+.5);const j=o;setTimeout(()=>{try{j.stop(),j._lfo&&j._lfo.stop()}catch{}},700)}catch{}o=null}}function $(){f&&(clearInterval(f),f=null)}function re(j){if(E(),c!==j){if(c=j,h=0,u=0,$(),j==="none"){Q();return}j==="bedroom"?(Q(),n.gain.linearRampToValueAtTime(.5,i.currentTime+.8),f=setInterval(()=>{if(!i||l)return;const ae=m[h%m.length];ae&&x(A(ae),i.currentTime+.02),h%32===0&&R([A("C4"),A("E4"),A("G4")],i.currentTime,9),h++},260)):j==="dream"&&(n.gain.linearRampToValueAtTime(.55,i.currentTime+1.2),U(),f=setInterval(()=>{if(!(!i||l)){if(h%16===0){const ae=C[u%C.length];R(ae.map(A),i.currentTime+.03,7),u++}if(Math.random()<.62){const ae=y[Math.floor(Math.random()*y.length)];P(A(ae),i.currentTime+.02+Math.random()*.1,1.8,"sine",.07,n)}h++}},200))}}function pe(){E();const j=i.currentTime;P(660,j,.35,"triangle",.18,s),P(990,j+.05,.3,"sine",.1,s)}function Se(){E();const j=i.currentTime;[1568,2093,2637,3136].forEach((Pe,we)=>P(Pe*(1+Math.random()*.01),j+we*.14,2.2,"sine",.07,s))}function xe(){E();const j=i.currentTime;P(1760,j,.5,"sine",.14,s),P(2637,j+.04,.45,"sine",.07,s)}function Ee(){E();const j=i.currentTime,ae=i.sampleRate*.35,Pe=i.createBuffer(1,ae,i.sampleRate),we=Pe.getChannelData(0);for(let q=0;q<ae;q++)we[q]=(Math.random()*2-1)*(1-q/ae);const Oe=i.createBufferSource();Oe.buffer=Pe;const D=i.createBiquadFilter();D.type="bandpass",D.Q.value=1.2,D.frequency.setValueAtTime(600,j),D.frequency.exponentialRampToValueAtTime(2400,j+.3);const L=i.createGain();L.gain.value=.22,Oe.connect(D),D.connect(L),L.connect(s),Oe.start(j)}function rt(){E();const j=i.currentTime;P(120,j,.3,"sine",.22,s),P(90,j+.05,.3,"sine",.15,s)}function _t(){E();const j=i.currentTime;for(let ae=0;ae<7;ae++)P(1200+ae*260,j+ae*.09,.6,"sine",.06,s)}function it(){E();const j=i.currentTime;[523.25,587.33,783.99,1046.5].forEach((Pe,we)=>{P(Pe,j+we*.22,1.6,"triangle",.1,s)})}function ce(){E();const j=i.currentTime+.05;["E5","G5","C6",null,"G5","E5","A5","G5","E5",null,"D5","C5"].forEach((Pe,we)=>{Pe&&x(A(Pe),j+we*.3)})}return{ensure:E,setMode:re,pluck:pe,chime:Se,ding:xe,whoosh:Ee,thud:rt,sparkle:_t,dawn:it,musicBoxTune:ce,toggleMute(){return l=!l,E(),e.gain.value=l?0:.85,l},setAmbient:Y,get muted(){return l}}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="185",Tm=0,kf=1,wm=2,ya=1,Ju=2,dr=3,ki=0,fn=1,Cn=2,pi=0,Hs=1,zf=2,Gf=3,Hf=4,Am=5,Ji=100,Cm=101,Rm=102,Pm=103,Dm=104,Fm=200,Lm=201,Im=202,Um=203,gl=204,_l=205,Nm=206,Om=207,Bm=208,km=209,zm=210,Gm=211,Hm=212,Vm=213,Wm=214,vl=0,xl=1,Ml=2,qs=3,Sl=4,yl=5,bl=6,El=7,Dc=0,Xm=1,qm=2,Qn=0,Qu=1,ju=2,ed=3,td=4,nd=5,id=6,sd=7,rd=300,ls=301,Ys=302,So=303,yo=304,eo=306,Dr=1e3,di=1001,Tl=1002,qt=1003,Ym=1004,qr=1005,en=1006,bo=1007,es=1008,mn=1009,ad=1010,od=1011,Fr=1012,Fc=1013,ei=1014,$n=1015,xi=1016,Lc=1017,Ic=1018,Lr=1020,ld=35902,cd=35899,fd=1021,hd=1022,Rn=1023,Mi=1026,ts=1027,ud=1028,Uc=1029,cs=1030,Nc=1031,Oc=1033,ba=33776,Ea=33777,Ta=33778,wa=33779,wl=35840,Al=35841,Cl=35842,Rl=35843,Pl=36196,Dl=37492,Fl=37496,Ll=37488,Il=37489,Oa=37490,Ul=37491,Nl=37808,Ol=37809,Bl=37810,kl=37811,zl=37812,Gl=37813,Hl=37814,Vl=37815,Wl=37816,Xl=37817,ql=37818,Yl=37819,$l=37820,Kl=37821,Zl=36492,Jl=36494,Ql=36495,jl=36283,ec=36284,Ba=36285,tc=36286,$m=3200,nc=0,Km=1,Ii="",Pt="srgb",ka="srgb-linear",za="linear",vt="srgb",gs=7680,Vf=519,Zm=512,Jm=513,Qm=514,Bc=515,jm=516,eg=517,kc=518,tg=519,ic=35044,Wf="300 es",Kn=2e3,Ir=2001;function ng(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){const i=Ur("canvas");return i.style.display="block",i}const Xf={};function Ga(...i){const e="THREE."+i.shift();console.log(e,...i)}function dd(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=i[1];n&&n.isStackTrace?i[0]+=" "+n.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=dd(i);const e="THREE."+i.shift();{const n=i[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...i)}}function ft(...i){i=dd(i);const e="THREE."+i.shift();{const n=i[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...i)}}function Vs(...i){const e=i.join(" ");e in Xf||(Xf[e]=!0,Ke(...i))}function sg(i,e,n){return new Promise(function(s,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:s()}}setTimeout(a,n)})}const rg={[vl]:xl,[Ml]:bl,[Sl]:El,[qs]:yl,[xl]:vl,[bl]:Ml,[El]:Sl,[yl]:qs};class hs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(n)===-1&&s[e].push(n)}hasEventListener(e,n){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(n)!==-1}removeEventListener(e,n){const s=this._listeners;if(s===void 0)return;const r=s[e];if(r!==void 0){const a=r.indexOf(n);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const s=n[e.type];if(s!==void 0){e.target=this;const r=s.slice(0);for(let a=0,o=r.length;a<o;a++)r[a].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eo=Math.PI/180,sc=180/Math.PI;function Ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[n&63|128]+Jt[n>>8&255]+"-"+Jt[n>>16&255]+Jt[n>>24&255]+Jt[s&255]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]).toLowerCase()}function ut(i,e,n){return Math.max(e,Math.min(n,i))}function ag(i,e){return(i%e+e)%e}function To(i,e,n){return(1-n)*i+n*e}function qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Yc=class Yc{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,s=this.y,r=e.elements;return this.x=r[0]*n+r[3]*s+r[6],this.y=r[1]*n+r[4]*s+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ut(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(ut(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y;return n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const s=Math.cos(n),r=Math.sin(n),a=this.x-e.x,o=this.y-e.y;return this.x=a*s-o*r+e.x,this.y=a*r+o*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yc.prototype.isVector2=!0;let Ze=Yc;class Zs{constructor(e=0,n=0,s=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=s,this._w=r}static slerpFlat(e,n,s,r,a,o,l){let c=s[r+0],f=s[r+1],h=s[r+2],u=s[r+3],p=a[o+0],d=a[o+1],_=a[o+2],M=a[o+3];if(u!==M||c!==p||f!==d||h!==_){let g=c*p+f*d+h*_+u*M;g<0&&(p=-p,d=-d,_=-_,M=-M,g=-g);let m=1-l;if(g<.9995){const y=Math.acos(g),C=Math.sin(y);m=Math.sin(m*y)/C,l=Math.sin(l*y)/C,c=c*m+p*l,f=f*m+d*l,h=h*m+_*l,u=u*m+M*l}else{c=c*m+p*l,f=f*m+d*l,h=h*m+_*l,u=u*m+M*l;const y=1/Math.sqrt(c*c+f*f+h*h+u*u);c*=y,f*=y,h*=y,u*=y}}e[n]=c,e[n+1]=f,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,s,r,a,o){const l=s[r],c=s[r+1],f=s[r+2],h=s[r+3],u=a[o],p=a[o+1],d=a[o+2],_=a[o+3];return e[n]=l*_+h*u+c*d-f*p,e[n+1]=c*_+h*p+f*u-l*d,e[n+2]=f*_+h*d+l*p-c*u,e[n+3]=h*_-l*u-c*p-f*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,s,r){return this._x=e,this._y=n,this._z=s,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const s=e._x,r=e._y,a=e._z,o=e._order,l=Math.cos,c=Math.sin,f=l(s/2),h=l(r/2),u=l(a/2),p=c(s/2),d=c(r/2),_=c(a/2);switch(o){case"XYZ":this._x=p*h*u+f*d*_,this._y=f*d*u-p*h*_,this._z=f*h*_+p*d*u,this._w=f*h*u-p*d*_;break;case"YXZ":this._x=p*h*u+f*d*_,this._y=f*d*u-p*h*_,this._z=f*h*_-p*d*u,this._w=f*h*u+p*d*_;break;case"ZXY":this._x=p*h*u-f*d*_,this._y=f*d*u+p*h*_,this._z=f*h*_+p*d*u,this._w=f*h*u-p*d*_;break;case"ZYX":this._x=p*h*u-f*d*_,this._y=f*d*u+p*h*_,this._z=f*h*_-p*d*u,this._w=f*h*u+p*d*_;break;case"YZX":this._x=p*h*u+f*d*_,this._y=f*d*u+p*h*_,this._z=f*h*_-p*d*u,this._w=f*h*u-p*d*_;break;case"XZY":this._x=p*h*u-f*d*_,this._y=f*d*u-p*h*_,this._z=f*h*_+p*d*u,this._w=f*h*u+p*d*_;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const s=n/2,r=Math.sin(s);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,s=n[0],r=n[4],a=n[8],o=n[1],l=n[5],c=n[9],f=n[2],h=n[6],u=n[10],p=s+l+u;if(p>0){const d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-c)*d,this._y=(a-f)*d,this._z=(o-r)*d}else if(s>l&&s>u){const d=2*Math.sqrt(1+s-l-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(a+f)/d}else if(l>u){const d=2*Math.sqrt(1+l-s-u);this._w=(a-f)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-s-l);this._w=(o-r)/d,this._x=(a+f)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let s=e.dot(n)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,n){const s=this.angleTo(e);if(s===0)return this;const r=Math.min(1,n/s);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const s=e._x,r=e._y,a=e._z,o=e._w,l=n._x,c=n._y,f=n._z,h=n._w;return this._x=s*h+o*l+r*f-a*c,this._y=r*h+o*c+a*l-s*f,this._z=a*h+o*f+s*c-r*l,this._w=o*h-s*l-r*c-a*f,this._onChangeCallback(),this}slerp(e,n){let s=e._x,r=e._y,a=e._z,o=e._w,l=this.dot(e);l<0&&(s=-s,r=-r,a=-a,o=-o,l=-l);let c=1-n;if(l<.9995){const f=Math.acos(l),h=Math.sin(f);c=Math.sin(c*f)/h,n=Math.sin(n*f)/h,this._x=this._x*c+s*n,this._y=this._y*c+r*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this._onChangeCallback()}else this._x=this._x*c+s*n,this._y=this._y*c+r*n,this._z=this._z*c+a*n,this._w=this._w*c+o*n,this.normalize();return this}slerpQuaternions(e,n,s){return this.copy(e).slerp(n,s)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),r=Math.sqrt(1-s),a=Math.sqrt(s);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(n),a*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const $c=class $c{constructor(e=0,n=0,s=0){this.x=e,this.y=n,this.z=s}set(e,n,s){return s===void 0&&(s=this.z),this.x=e,this.y=n,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(qf.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(qf.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,s=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[3]*s+a[6]*r,this.y=a[1]*n+a[4]*s+a[7]*r,this.z=a[2]*n+a[5]*s+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,s=this.y,r=this.z,a=e.elements,o=1/(a[3]*n+a[7]*s+a[11]*r+a[15]);return this.x=(a[0]*n+a[4]*s+a[8]*r+a[12])*o,this.y=(a[1]*n+a[5]*s+a[9]*r+a[13])*o,this.z=(a[2]*n+a[6]*s+a[10]*r+a[14])*o,this}applyQuaternion(e){const n=this.x,s=this.y,r=this.z,a=e.x,o=e.y,l=e.z,c=e.w,f=2*(o*r-l*s),h=2*(l*n-a*r),u=2*(a*s-o*n);return this.x=n+c*f+o*u-l*h,this.y=s+c*h+l*f-a*u,this.z=r+c*u+a*h-o*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,s=this.y,r=this.z,a=e.elements;return this.x=a[0]*n+a[4]*s+a[8]*r,this.y=a[1]*n+a[5]*s+a[9]*r,this.z=a[2]*n+a[6]*s+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ut(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const s=e.x,r=e.y,a=e.z,o=n.x,l=n.y,c=n.z;return this.x=r*c-a*l,this.y=a*o-s*c,this.z=s*l-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const s=e.dot(this)/n;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return wo.copy(this).projectOnVector(e),this.sub(wo)}reflect(e){return this.sub(wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(e)/n;return Math.acos(ut(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,s=this.y-e.y,r=this.z-e.z;return n*n+s*s+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,s){const r=Math.sin(n)*e;return this.x=r*Math.sin(s),this.y=Math.cos(n)*e,this.z=r*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,s){return this.x=e*Math.sin(n),this.y=s,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=s,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(e),this.y=n,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$c.prototype.isVector3=!0;let G=$c;const wo=new G,qf=new Zs,Kc=class Kc{constructor(e,n,s,r,a,o,l,c,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,s,r,a,o,l,c,f)}set(e,n,s,r,a,o,l,c,f){const h=this.elements;return h[0]=e,h[1]=r,h[2]=l,h[3]=n,h[4]=a,h[5]=c,h[6]=s,h[7]=o,h[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(e,n,s){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,r=n.elements,a=this.elements,o=s[0],l=s[3],c=s[6],f=s[1],h=s[4],u=s[7],p=s[2],d=s[5],_=s[8],M=r[0],g=r[3],m=r[6],y=r[1],C=r[4],S=r[7],A=r[2],E=r[5],P=r[8];return a[0]=o*M+l*y+c*A,a[3]=o*g+l*C+c*E,a[6]=o*m+l*S+c*P,a[1]=f*M+h*y+u*A,a[4]=f*g+h*C+u*E,a[7]=f*m+h*S+u*P,a[2]=p*M+d*y+_*A,a[5]=p*g+d*C+_*E,a[8]=p*m+d*S+_*P,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8];return n*o*h-n*l*f-s*a*h+s*l*c+r*a*f-r*o*c}invert(){const e=this.elements,n=e[0],s=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],u=h*o-l*f,p=l*c-h*a,d=f*a-o*c,_=n*u+s*p+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=u*M,e[1]=(r*f-h*s)*M,e[2]=(l*s-r*o)*M,e[3]=p*M,e[4]=(h*n-r*c)*M,e[5]=(r*a-l*n)*M,e[6]=d*M,e[7]=(s*c-f*n)*M,e[8]=(o*n-s*a)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,s,r,a,o,l){const c=Math.cos(a),f=Math.sin(a);return this.set(s*c,s*f,-s*(c*o+f*l)+o+e,-r*f,r*c,-r*(-f*o+c*l)+l+n,0,0,1),this}scale(e,n){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ao.makeScale(e,n)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ao.makeRotation(-e)),this}translate(e,n){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ao.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,s=e.elements;for(let r=0;r<9;r++)if(n[r]!==s[r])return!1;return!0}fromArray(e,n=0){for(let s=0;s<9;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kc.prototype.isMatrix3=!0;let Je=Kc;const Ao=new Je,Yf=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$f=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){const i={enabled:!0,workingColorSpace:ka,spaces:{},convert:function(r,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===vt&&(r.r=mi(r.r),r.g=mi(r.g),r.b=mi(r.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?za:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,o){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Vs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Vs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[ka]:{primaries:e,whitePoint:s,transfer:za,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:e,whitePoint:s,transfer:vt,toXYZ:Yf,fromXYZ:$f,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}}),i}const ht=og();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _s;class lg{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{_s===void 0&&(_s=Ur("canvas")),_s.width=e.width,_s.height=e.height;const r=_s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),s=_s}return s.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ur("canvas");n.width=e.width,n.height=e.height;const s=n.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const r=s.getImageData(0,0,e.width,e.height),a=r.data;for(let o=0;o<a.length;o++)a[o]=mi(a[o]/255)*255;return s.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(mi(n[s]/255)*255):n[s]=mi(n[s]);return{data:n,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let cg=0;class zc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ni(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?a.push(Co(r[o].image)):a.push(Co(r[o]))}else a=Co(r);s.url=a}return n||(e.images[this.uuid]=s),s}}function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let fg=0;const Ro=new G;class Yt extends hs{constructor(e=Yt.DEFAULT_IMAGE,n=Yt.DEFAULT_MAPPING,s=di,r=di,a=en,o=es,l=Rn,c=mn,f=Yt.DEFAULT_ANISOTROPY,h=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ni(),this.name="",this.source=new zc(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=r,this.magFilter=a,this.minFilter=o,this.anisotropy=f,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ro).x}get height(){return this.source.getSize(Ro).y}get depth(){return this.source.getSize(Ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const s=e[n];if(s===void 0){Ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&s&&r.isVector2&&s.isVector2||r&&s&&r.isVector3&&s.isVector3||r&&s&&r.isMatrix3&&s.isMatrix3?r.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==rd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dr:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Tl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dr:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Tl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=rd;Yt.DEFAULT_ANISOTROPY=1;const Zc=class Zc{constructor(e=0,n=0,s=0,r=1){this.x=e,this.y=n,this.z=s,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,s,r){return this.x=e,this.y=n,this.z=s,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,s=this.y,r=this.z,a=this.w,o=e.elements;return this.x=o[0]*n+o[4]*s+o[8]*r+o[12]*a,this.y=o[1]*n+o[5]*s+o[9]*r+o[13]*a,this.z=o[2]*n+o[6]*s+o[10]*r+o[14]*a,this.w=o[3]*n+o[7]*s+o[11]*r+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,s,r,a;const c=e.elements,f=c[0],h=c[4],u=c[8],p=c[1],d=c[5],_=c[9],M=c[2],g=c[6],m=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+M)<.1&&Math.abs(_+g)<.1&&Math.abs(f+d+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const C=(f+1)/2,S=(d+1)/2,A=(m+1)/2,E=(h+p)/4,P=(u+M)/4,x=(_+g)/4;return C>S&&C>A?C<.01?(s=0,r=.707106781,a=.707106781):(s=Math.sqrt(C),r=E/s,a=P/s):S>A?S<.01?(s=.707106781,r=0,a=.707106781):(r=Math.sqrt(S),s=E/r,a=x/r):A<.01?(s=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),s=P/a,r=x/a),this.set(s,r,a,n),this}let y=Math.sqrt((g-_)*(g-_)+(u-M)*(u-M)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-_)/y,this.y=(u-M)/y,this.z=(p-h)/y,this.w=Math.acos((f+d+m-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ut(this.x,e.x,n.x),this.y=ut(this.y,e.y,n.y),this.z=ut(this.z,e.z,n.z),this.w=ut(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ut(this.x,e,n),this.y=ut(this.y,e,n),this.z=ut(this.z,e,n),this.w=ut(this.w,e,n),this}clampLength(e,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ut(s,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,s){return this.x=e.x+(n.x-e.x)*s,this.y=e.y+(n.y-e.y)*s,this.z=e.z+(n.z-e.z)*s,this.w=e.w+(n.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zc.prototype.isVector4=!0;let Dt=Zc;class hg extends hs{constructor(e=1,n=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=s.depth,this.scissor=new Dt(0,0,e,n),this.scissorTest=!1,this.viewport=new Dt(0,0,e,n),this.textures=[];const r={width:e,height:n,depth:s.depth},a=new Yt(r),o=s.count;for(let l=0;l<o;l++)this.textures[l]=a.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,s=1){if(this.width!==e||this.height!==n||this.depth!==s){this.width=e,this.height=n,this.depth=s;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=s,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new zc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends hg{constructor(e=1,n=1,s={}){super(e,n,s),this.isWebGLRenderTarget=!0}}class pd extends Yt{constructor(e=null,n=1,s=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:s,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ug extends Yt{constructor(e=null,n=1,s=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:s,depth:r},this.magFilter=qt,this.minFilter=qt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Va=class Va{constructor(e,n,s,r,a,o,l,c,f,h,u,p,d,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,s,r,a,o,l,c,f,h,u,p,d,_,M,g)}set(e,n,s,r,a,o,l,c,f,h,u,p,d,_,M,g){const m=this.elements;return m[0]=e,m[4]=n,m[8]=s,m[12]=r,m[1]=a,m[5]=o,m[9]=l,m[13]=c,m[2]=f,m[6]=h,m[10]=u,m[14]=p,m[3]=d,m[7]=_,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(e){const n=this.elements,s=e.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(e){const n=this.elements,s=e.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,s){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,n,s){return this.set(e.x,n.x,s.x,0,e.y,n.y,s.y,0,e.z,n.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,s=e.elements,r=1/vs.setFromMatrixColumn(e,0).length(),a=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return n[0]=s[0]*r,n[1]=s[1]*r,n[2]=s[2]*r,n[3]=0,n[4]=s[4]*a,n[5]=s[5]*a,n[6]=s[6]*a,n[7]=0,n[8]=s[8]*o,n[9]=s[9]*o,n[10]=s[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,s=e.x,r=e.y,a=e.z,o=Math.cos(s),l=Math.sin(s),c=Math.cos(r),f=Math.sin(r),h=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const p=o*h,d=o*u,_=l*h,M=l*u;n[0]=c*h,n[4]=-c*u,n[8]=f,n[1]=d+_*f,n[5]=p-M*f,n[9]=-l*c,n[2]=M-p*f,n[6]=_+d*f,n[10]=o*c}else if(e.order==="YXZ"){const p=c*h,d=c*u,_=f*h,M=f*u;n[0]=p+M*l,n[4]=_*l-d,n[8]=o*f,n[1]=o*u,n[5]=o*h,n[9]=-l,n[2]=d*l-_,n[6]=M+p*l,n[10]=o*c}else if(e.order==="ZXY"){const p=c*h,d=c*u,_=f*h,M=f*u;n[0]=p-M*l,n[4]=-o*u,n[8]=_+d*l,n[1]=d+_*l,n[5]=o*h,n[9]=M-p*l,n[2]=-o*f,n[6]=l,n[10]=o*c}else if(e.order==="ZYX"){const p=o*h,d=o*u,_=l*h,M=l*u;n[0]=c*h,n[4]=_*f-d,n[8]=p*f+M,n[1]=c*u,n[5]=M*f+p,n[9]=d*f-_,n[2]=-f,n[6]=l*c,n[10]=o*c}else if(e.order==="YZX"){const p=o*c,d=o*f,_=l*c,M=l*f;n[0]=c*h,n[4]=M-p*u,n[8]=_*u+d,n[1]=u,n[5]=o*h,n[9]=-l*h,n[2]=-f*h,n[6]=d*u+_,n[10]=p-M*u}else if(e.order==="XZY"){const p=o*c,d=o*f,_=l*c,M=l*f;n[0]=c*h,n[4]=-u,n[8]=f*h,n[1]=p*u+M,n[5]=o*h,n[9]=d*u-_,n[2]=_*u-d,n[6]=l*h,n[10]=M*u+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dg,e,pg)}lookAt(e,n,s){const r=this.elements;return un.subVectors(e,n),un.lengthSq()===0&&(un.z=1),un.normalize(),Ti.crossVectors(s,un),Ti.lengthSq()===0&&(Math.abs(s.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ti.crossVectors(s,un)),Ti.normalize(),Yr.crossVectors(un,Ti),r[0]=Ti.x,r[4]=Yr.x,r[8]=un.x,r[1]=Ti.y,r[5]=Yr.y,r[9]=un.y,r[2]=Ti.z,r[6]=Yr.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const s=e.elements,r=n.elements,a=this.elements,o=s[0],l=s[4],c=s[8],f=s[12],h=s[1],u=s[5],p=s[9],d=s[13],_=s[2],M=s[6],g=s[10],m=s[14],y=s[3],C=s[7],S=s[11],A=s[15],E=r[0],P=r[4],x=r[8],R=r[12],U=r[1],N=r[5],z=r[9],se=r[13],oe=r[2],Y=r[6],Q=r[10],$=r[14],re=r[3],pe=r[7],Se=r[11],xe=r[15];return a[0]=o*E+l*U+c*oe+f*re,a[4]=o*P+l*N+c*Y+f*pe,a[8]=o*x+l*z+c*Q+f*Se,a[12]=o*R+l*se+c*$+f*xe,a[1]=h*E+u*U+p*oe+d*re,a[5]=h*P+u*N+p*Y+d*pe,a[9]=h*x+u*z+p*Q+d*Se,a[13]=h*R+u*se+p*$+d*xe,a[2]=_*E+M*U+g*oe+m*re,a[6]=_*P+M*N+g*Y+m*pe,a[10]=_*x+M*z+g*Q+m*Se,a[14]=_*R+M*se+g*$+m*xe,a[3]=y*E+C*U+S*oe+A*re,a[7]=y*P+C*N+S*Y+A*pe,a[11]=y*x+C*z+S*Q+A*Se,a[15]=y*R+C*se+S*$+A*xe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],s=e[4],r=e[8],a=e[12],o=e[1],l=e[5],c=e[9],f=e[13],h=e[2],u=e[6],p=e[10],d=e[14],_=e[3],M=e[7],g=e[11],m=e[15],y=c*d-f*p,C=l*d-f*u,S=l*p-c*u,A=o*d-f*h,E=o*p-c*h,P=o*u-l*h;return n*(M*y-g*C+m*S)-s*(_*y-g*A+m*E)+r*(_*C-M*A+m*P)-a*(_*S-M*E+g*P)}determinantAffine(){const e=this.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10];return n*(o*h-l*f)-s*(a*h-l*c)+r*(a*f-o*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,s){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=s),this}invert(){const e=this.elements,n=e[0],s=e[1],r=e[2],a=e[3],o=e[4],l=e[5],c=e[6],f=e[7],h=e[8],u=e[9],p=e[10],d=e[11],_=e[12],M=e[13],g=e[14],m=e[15],y=n*l-s*o,C=n*c-r*o,S=n*f-a*o,A=s*c-r*l,E=s*f-a*l,P=r*f-a*c,x=h*M-u*_,R=h*g-p*_,U=h*m-d*_,N=u*g-p*M,z=u*m-d*M,se=p*m-d*g,oe=y*se-C*z+S*N+A*U-E*R+P*x;if(oe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/oe;return e[0]=(l*se-c*z+f*N)*Y,e[1]=(r*z-s*se-a*N)*Y,e[2]=(M*P-g*E+m*A)*Y,e[3]=(p*E-u*P-d*A)*Y,e[4]=(c*U-o*se-f*R)*Y,e[5]=(n*se-r*U+a*R)*Y,e[6]=(g*S-_*P-m*C)*Y,e[7]=(h*P-p*S+d*C)*Y,e[8]=(o*z-l*U+f*x)*Y,e[9]=(s*U-n*z-a*x)*Y,e[10]=(_*E-M*S+m*y)*Y,e[11]=(u*S-h*E-d*y)*Y,e[12]=(l*R-o*N-c*x)*Y,e[13]=(n*N-s*R+r*x)*Y,e[14]=(M*C-_*A-g*y)*Y,e[15]=(h*A-u*C+p*y)*Y,this}scale(e){const n=this.elements,s=e.x,r=e.y,a=e.z;return n[0]*=s,n[4]*=r,n[8]*=a,n[1]*=s,n[5]*=r,n[9]*=a,n[2]*=s,n[6]*=r,n[10]*=a,n[3]*=s,n[7]*=r,n[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,s,r))}makeTranslation(e,n,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),s=Math.sin(e);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const s=Math.cos(n),r=Math.sin(n),a=1-s,o=e.x,l=e.y,c=e.z,f=a*o,h=a*l;return this.set(f*o+s,f*l-r*c,f*c+r*l,0,f*l+r*c,h*l+s,h*c-r*o,0,f*c-r*l,h*c+r*o,a*c*c+s,0,0,0,0,1),this}makeScale(e,n,s){return this.set(e,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,n,s,r,a,o){return this.set(1,s,a,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,s){const r=this.elements,a=n._x,o=n._y,l=n._z,c=n._w,f=a+a,h=o+o,u=l+l,p=a*f,d=a*h,_=a*u,M=o*h,g=o*u,m=l*u,y=c*f,C=c*h,S=c*u,A=s.x,E=s.y,P=s.z;return r[0]=(1-(M+m))*A,r[1]=(d+S)*A,r[2]=(_-C)*A,r[3]=0,r[4]=(d-S)*E,r[5]=(1-(p+m))*E,r[6]=(g+y)*E,r[7]=0,r[8]=(_+C)*P,r[9]=(g-y)*P,r[10]=(1-(p+M))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,s){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return s.set(1,1,1),n.identity(),this;let o=vs.set(r[0],r[1],r[2]).length();const l=vs.set(r[4],r[5],r[6]).length(),c=vs.set(r[8],r[9],r[10]).length();a<0&&(o=-o),En.copy(this);const f=1/o,h=1/l,u=1/c;return En.elements[0]*=f,En.elements[1]*=f,En.elements[2]*=f,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,n.setFromRotationMatrix(En),s.x=o,s.y=l,s.z=c,this}makePerspective(e,n,s,r,a,o,l=Kn,c=!1){const f=this.elements,h=2*a/(n-e),u=2*a/(s-r),p=(n+e)/(n-e),d=(s+r)/(s-r);let _,M;if(c)_=a/(o-a),M=o*a/(o-a);else if(l===Kn)_=-(o+a)/(o-a),M=-2*o*a/(o-a);else if(l===Ir)_=-o/(o-a),M=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return f[0]=h,f[4]=0,f[8]=p,f[12]=0,f[1]=0,f[5]=u,f[9]=d,f[13]=0,f[2]=0,f[6]=0,f[10]=_,f[14]=M,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,n,s,r,a,o,l=Kn,c=!1){const f=this.elements,h=2/(n-e),u=2/(s-r),p=-(n+e)/(n-e),d=-(s+r)/(s-r);let _,M;if(c)_=1/(o-a),M=o/(o-a);else if(l===Kn)_=-2/(o-a),M=-(o+a)/(o-a);else if(l===Ir)_=-1/(o-a),M=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return f[0]=h,f[4]=0,f[8]=0,f[12]=p,f[1]=0,f[5]=u,f[9]=0,f[13]=d,f[2]=0,f[6]=0,f[10]=_,f[14]=M,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const n=this.elements,s=e.elements;for(let r=0;r<16;r++)if(n[r]!==s[r])return!1;return!0}fromArray(e,n=0){for(let s=0;s<16;s++)this.elements[s]=e[s+n];return this}toArray(e=[],n=0){const s=this.elements;return e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2],e[n+3]=s[3],e[n+4]=s[4],e[n+5]=s[5],e[n+6]=s[6],e[n+7]=s[7],e[n+8]=s[8],e[n+9]=s[9],e[n+10]=s[10],e[n+11]=s[11],e[n+12]=s[12],e[n+13]=s[13],e[n+14]=s[14],e[n+15]=s[15],e}};Va.prototype.isMatrix4=!0;let At=Va;const vs=new G,En=new At,dg=new G(0,0,0),pg=new G(1,1,1),Ti=new G,Yr=new G,un=new G,Kf=new At,Zf=new Zs;class zi{constructor(e=0,n=0,s=0,r=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=s,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,s,r=this._order){return this._x=e,this._y=n,this._z=s,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,s=!0){const r=e.elements,a=r[0],o=r[4],l=r[8],c=r[1],f=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(n){case"XYZ":this._y=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,f),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,f)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,f)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-o,f));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,f),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,f),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,s){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,n,s)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Gc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mg=0;const Jf=new G,xs=new Zs,ii=new At,$r=new G,er=new G,gg=new G,_g=new Zs,Qf=new G(1,0,0),jf=new G(0,1,0),eh=new G(0,0,1),th={type:"added"},vg={type:"removed"},Ms={type:"childadded",child:null},Po={type:"childremoved",child:null};class kt extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kt.DEFAULT_UP.clone();const e=new G,n=new zi,s=new Zs,r=new G(1,1,1);function a(){s.setFromEuler(n,!1)}function o(){n.setFromQuaternion(s,void 0,!1)}n._onChange(a),s._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=kt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,n){return xs.setFromAxisAngle(e,n),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(Qf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(eh,e)}translateOnAxis(e,n){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Qf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(eh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,n,s){e.isVector3?$r.copy(e):$r.set(e,n,s);const r=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(er,$r,this.up):ii.lookAt($r,er,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(ii),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(th),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(vg),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(th),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let s=0,r=this.children.length;s<r;s++){const o=this.children[s].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,s=[]){this[e]===n&&s.push(this);const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].getObjectsByProperty(e,n,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,gg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,_g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,s=e.y,r=e.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*s-a[8]*r,a[13]+=s-a[1]*n-a[5]*s-a[9]*r,a[14]+=r-a[2]*n-a[6]*s-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let s=0,r=n.length;s<r;s++)n[s].updateMatrixWorld(e)}updateWorldMatrix(e,n,s=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),n===!0){const a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateWorldMatrix(!1,!0,s)}}toJSON(e){const n=e===void 0||typeof e=="string",s={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let f=0,h=c.length;f<h;f++){const u=c[f];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,f=this.material.length;c<f;c++)l.push(a(e.materials,this.material[c]));r.material=l}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(a(e.animations,c))}}if(n){const l=o(e.geometries),c=o(e.materials),f=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),_=o(e.nodes);l.length>0&&(s.geometries=l),c.length>0&&(s.materials=c),f.length>0&&(s.textures=f),h.length>0&&(s.images=h),u.length>0&&(s.shapes=u),p.length>0&&(s.skeletons=p),d.length>0&&(s.animations=d),_.length>0&&(s.nodes=_)}return s.object=r,s;function o(l){const c=[];for(const f in l){const h=l[f];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let s=0;s<e.children.length;s++){const r=e.children[s];this.add(r.clone())}return this}}kt.DEFAULT_UP=new G(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class an extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xg={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const s of e.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,s){let r=null,a=null,o=null;const l=this._targetRay,c=this._grip,f=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(f&&e.hand){o=!0;for(const M of e.hand.values()){const g=n.getJointPose(M,s),m=this._getHandJoint(f,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const h=f.joints["index-finger-tip"],u=f.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,_=.005;f.inputState.pinching&&p>d+_?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&p<=d-_&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=n.getPose(e.gripSpace,s),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=n.getPose(e.targetRaySpace,s),r===null&&a!==null&&(r=a),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),f!==null&&(f.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const s=new an;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[n.jointName]=s,e.add(s)}return e.joints[n.jointName]}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Fo(i,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?i+(e-i)*6*n:n<1/2?e:n<2/3?i+(e-i)*6*(2/3-n):i}class lt{constructor(e,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,s)}set(e,n,s){if(n===void 0&&s===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,n),this}setRGB(e,n,s,r=ht.workingColorSpace){return this.r=e,this.g=n,this.b=s,ht.colorSpaceToWorking(this,r),this}setHSL(e,n,s,r=ht.workingColorSpace){if(e=ag(e,1),n=ut(n,0,1),s=ut(s,0,1),n===0)this.r=this.g=this.b=s;else{const a=s<=.5?s*(1+n):s+n-s*n,o=2*s-a;this.r=Fo(o,a,e+1/3),this.g=Fo(o,a,e),this.b=Fo(o,a,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,n=Pt){function s(a){a!==void 0&&parseFloat(a)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,n);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return s(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(a,16),n);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Pt){const s=md[e.toLowerCase()];return s!==void 0?this.setHex(s,n):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return ht.workingToColorSpace(Qt.copy(this),e),Math.round(ut(Qt.r*255,0,255))*65536+Math.round(ut(Qt.g*255,0,255))*256+Math.round(ut(Qt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ht.workingColorSpace){ht.workingToColorSpace(Qt.copy(this),n);const s=Qt.r,r=Qt.g,a=Qt.b,o=Math.max(s,r,a),l=Math.min(s,r,a);let c,f;const h=(l+o)/2;if(l===o)c=0,f=0;else{const u=o-l;switch(f=h<=.5?u/(o+l):u/(2-o-l),o){case s:c=(r-a)/u+(r<a?6:0);break;case r:c=(a-s)/u+2;break;case a:c=(s-r)/u+4;break}c/=6}return e.h=c,e.s=f,e.l=h,e}getRGB(e,n=ht.workingColorSpace){return ht.workingToColorSpace(Qt.copy(this),n),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=Pt){ht.workingToColorSpace(Qt.copy(this),e);const n=Qt.r,s=Qt.g,r=Qt.b;return e!==Pt?`color(${e} ${n.toFixed(3)} ${s.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(r*255)})`}offsetHSL(e,n,s){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+n,wi.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,s){return this.r=e.r+(n.r-e.r)*s,this.g=e.g+(n.g-e.g)*s,this.b=e.b+(n.b-e.b)*s,this}lerpHSL(e,n){this.getHSL(wi),e.getHSL(Kr);const s=To(wi.h,Kr.h,n),r=To(wi.s,Kr.s,n),a=To(wi.l,Kr.l,n);return this.setHSL(s,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,s=this.g,r=this.b,a=e.elements;return this.r=a[0]*n+a[3]*s+a[6]*r,this.g=a[1]*n+a[4]*s+a[7]*r,this.b=a[2]*n+a[5]*s+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new lt;lt.NAMES=md;class Mg extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Tn=new G,si=new G,Lo=new G,ri=new G,Ss=new G,ys=new G,nh=new G,Io=new G,Uo=new G,No=new G,Oo=new Dt,Bo=new Dt,ko=new Dt;class yn{constructor(e=new G,n=new G,s=new G){this.a=e,this.b=n,this.c=s}static getNormal(e,n,s,r){r.subVectors(s,n),Tn.subVectors(e,n),r.cross(Tn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,n,s,r,a){Tn.subVectors(r,n),si.subVectors(s,n),Lo.subVectors(e,n);const o=Tn.dot(Tn),l=Tn.dot(si),c=Tn.dot(Lo),f=si.dot(si),h=si.dot(Lo),u=o*f-l*l;if(u===0)return a.set(0,0,0),null;const p=1/u,d=(f*c-l*h)*p,_=(o*h-l*c)*p;return a.set(1-d-_,_,d)}static containsPoint(e,n,s,r){return this.getBarycoord(e,n,s,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,n,s,r,a,o,l,c){return this.getBarycoord(e,n,s,r,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(l,ri.z),c)}static getInterpolatedAttribute(e,n,s,r,a,o){return Oo.setScalar(0),Bo.setScalar(0),ko.setScalar(0),Oo.fromBufferAttribute(e,n),Bo.fromBufferAttribute(e,s),ko.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Oo,a.x),o.addScaledVector(Bo,a.y),o.addScaledVector(ko,a.z),o}static isFrontFacing(e,n,s,r){return Tn.subVectors(s,n),si.subVectors(e,n),Tn.cross(si).dot(r)<0}set(e,n,s){return this.a.copy(e),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(e,n,s,r){return this.a.copy(e[n]),this.b.copy(e[s]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,s,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Tn.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return yn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,s,r,a){return yn.getInterpolation(e,this.a,this.b,this.c,n,s,r,a)}containsPoint(e){return yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const s=this.a,r=this.b,a=this.c;let o,l;Ss.subVectors(r,s),ys.subVectors(a,s),Io.subVectors(e,s);const c=Ss.dot(Io),f=ys.dot(Io);if(c<=0&&f<=0)return n.copy(s);Uo.subVectors(e,r);const h=Ss.dot(Uo),u=ys.dot(Uo);if(h>=0&&u<=h)return n.copy(r);const p=c*u-h*f;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),n.copy(s).addScaledVector(Ss,o);No.subVectors(e,a);const d=Ss.dot(No),_=ys.dot(No);if(_>=0&&d<=_)return n.copy(a);const M=d*f-c*_;if(M<=0&&f>=0&&_<=0)return l=f/(f-_),n.copy(s).addScaledVector(ys,l);const g=h*_-d*u;if(g<=0&&u-h>=0&&d-_>=0)return nh.subVectors(a,r),l=(u-h)/(u-h+(d-_)),n.copy(r).addScaledVector(nh,l);const m=1/(g+M+p);return o=M*m,l=p*m,n.copy(s).addScaledVector(Ss,o).addScaledVector(ys,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class kr{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n+=3)this.expandByPoint(wn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,s=e.count;n<s;n++)this.expandByPoint(wn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,s=e.length;n<s;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const s=wn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const a=s.getAttribute("position");if(n===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=a.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(a,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zr.copy(s.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}const r=e.children;for(let a=0,o=r.length;a<o;a++)this.expandByObject(r[a],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,s;return e.normal.x>0?(n=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),n<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),Jr.subVectors(this.max,tr),bs.subVectors(e.a,tr),Es.subVectors(e.b,tr),Ts.subVectors(e.c,tr),Ai.subVectors(Es,bs),Ci.subVectors(Ts,Es),Xi.subVectors(bs,Ts);let n=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-Xi.z,Xi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,Xi.z,0,-Xi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-Xi.y,Xi.x,0];return!zo(n,bs,Es,Ts,Jr)||(n=[1,0,0,0,1,0,0,0,1],!zo(n,bs,Es,Ts,Jr))?!1:(Qr.crossVectors(Ai,Ci),n=[Qr.x,Qr.y,Qr.z],zo(n,bs,Es,Ts,Jr))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ai=[new G,new G,new G,new G,new G,new G,new G,new G],wn=new G,Zr=new kr,bs=new G,Es=new G,Ts=new G,Ai=new G,Ci=new G,Xi=new G,tr=new G,Jr=new G,Qr=new G,qi=new G;function zo(i,e,n,s,r){for(let a=0,o=i.length-3;a<=o;a+=3){qi.fromArray(i,a);const l=r.x*Math.abs(qi.x)+r.y*Math.abs(qi.y)+r.z*Math.abs(qi.z),c=e.dot(qi),f=n.dot(qi),h=s.dot(qi);if(Math.max(-Math.max(c,f,h),Math.min(c,f,h))>l)return!1}return!0}const Nt=new G,jr=new Ze;let Sg=0;class bn extends hs{constructor(e,n,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=s,this.usage=ic,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,s){e*=this.itemSize,s*=n.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=n.array[s+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)jr.fromBufferAttribute(this,n),jr.applyMatrix3(e),this.setXY(n,jr.x,jr.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix3(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let n=0,s=this.count;n<s;n++)Nt.fromBufferAttribute(this,n),Nt.applyMatrix4(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)Nt.fromBufferAttribute(this,n),Nt.applyNormalMatrix(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)Nt.fromBufferAttribute(this,n),Nt.transformDirection(e),this.setXYZ(n,Nt.x,Nt.y,Nt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let s=this.array[e*this.itemSize+n];return this.normalized&&(s=qn(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=Mt(s,this.array)),this.array[e*this.itemSize+n]=s,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=qn(n,this.array)),n}setX(e,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=qn(n,this.array)),n}setY(e,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=qn(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=qn(n,this.array)),n}setW(e,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,s){return e*=this.itemSize,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array)),this.array[e+0]=n,this.array[e+1]=s,this}setXYZ(e,n,s,r){return e*=this.itemSize,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=r,this}setXYZW(e,n,s,r,a){return e*=this.itemSize,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array),a=Mt(a,this.array)),this.array[e+0]=n,this.array[e+1]=s,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ic&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class gd extends bn{constructor(e,n,s){super(new Uint16Array(e),n,s)}}class _d extends bn{constructor(e,n,s){super(new Uint32Array(e),n,s)}}class Rt extends bn{constructor(e,n,s){super(new Float32Array(e),n,s)}}const yg=new kr,nr=new G,Go=new G;class to{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const s=this.center;n!==void 0?s.copy(n):yg.setFromPoints(e).getCenter(s);let r=0;for(let a=0,o=e.length;a<o;a++)r=Math.max(r,s.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const s=this.center.distanceToSquared(e);return n.copy(e),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);const n=nr.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),r=(s-this.radius)*.5;this.center.addScaledVector(nr,r/s),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(Go)),this.expandByPoint(nr.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bg=0;const vn=new At,Ho=new kt,ws=new G,dn=new kr,ir=new kr,Ht=new G;class Kt extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ng(e)?_d:gd)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,s=0){this.groups.push({start:e,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const a=new Je().getNormalMatrix(e);s.applyNormalMatrix(a),s.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,n,s){return vn.makeTranslation(e,n,s),this.applyMatrix4(vn),this}scale(e,n,s){return vn.makeScale(e,n,s),this.applyMatrix4(vn),this}lookAt(e){return Ho.lookAt(e),Ho.updateMatrix(),this.applyMatrix4(Ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r];s.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(s,3))}else{const s=Math.min(e.length,n.count);for(let r=0;r<s;r++){const a=e[r];n.setXYZ(r,a.x,a.y,a.z||0)}e.length>n.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const a=n[s];dn.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const s=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),n)for(let a=0,o=n.length;a<o;a++){const l=n[a];ir.setFromBufferAttribute(l),this.morphTargetsRelative?(Ht.addVectors(dn.min,ir.min),dn.expandByPoint(Ht),Ht.addVectors(dn.max,ir.max),dn.expandByPoint(Ht)):(dn.expandByPoint(ir.min),dn.expandByPoint(ir.max))}dn.getCenter(s);let r=0;for(let a=0,o=e.count;a<o;a++)Ht.fromBufferAttribute(e,a),r=Math.max(r,s.distanceToSquared(Ht));if(n)for(let a=0,o=n.length;a<o;a++){const l=n[a],c=this.morphTargetsRelative;for(let f=0,h=l.count;f<h;f++)Ht.fromBufferAttribute(l,f),c&&(ws.fromBufferAttribute(e,f),Ht.add(ws)),r=Math.max(r,s.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,r=n.normal,a=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==s.count)&&(o=new bn(new Float32Array(4*s.count),4),this.setAttribute("tangent",o));const l=[],c=[];for(let x=0;x<s.count;x++)l[x]=new G,c[x]=new G;const f=new G,h=new G,u=new G,p=new Ze,d=new Ze,_=new Ze,M=new G,g=new G;function m(x,R,U){f.fromBufferAttribute(s,x),h.fromBufferAttribute(s,R),u.fromBufferAttribute(s,U),p.fromBufferAttribute(a,x),d.fromBufferAttribute(a,R),_.fromBufferAttribute(a,U),h.sub(f),u.sub(f),d.sub(p),_.sub(p);const N=1/(d.x*_.y-_.x*d.y);isFinite(N)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(u,-d.y).multiplyScalar(N),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(N),l[x].add(M),l[R].add(M),l[U].add(M),c[x].add(g),c[R].add(g),c[U].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,R=y.length;x<R;++x){const U=y[x],N=U.start,z=U.count;for(let se=N,oe=N+z;se<oe;se+=3)m(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const C=new G,S=new G,A=new G,E=new G;function P(x){A.fromBufferAttribute(r,x),E.copy(A);const R=l[x];C.copy(R),C.sub(A.multiplyScalar(A.dot(R))).normalize(),S.crossVectors(E,R);const N=S.dot(c[x])<0?-1:1;o.setXYZW(x,C.x,C.y,C.z,N)}for(let x=0,R=y.length;x<R;++x){const U=y[x],N=U.start,z=U.count;for(let se=N,oe=N+z;se<oe;se+=3)P(e.getX(se+0)),P(e.getX(se+1)),P(e.getX(se+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==n.count)s=new bn(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let p=0,d=s.count;p<d;p++)s.setXYZ(p,0,0,0);const r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,h=new G,u=new G;if(e)for(let p=0,d=e.count;p<d;p+=3){const _=e.getX(p+0),M=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(n,_),a.fromBufferAttribute(n,M),o.fromBufferAttribute(n,g),h.subVectors(o,a),u.subVectors(r,a),h.cross(u),l.fromBufferAttribute(s,_),c.fromBufferAttribute(s,M),f.fromBufferAttribute(s,g),l.add(h),c.add(h),f.add(h),s.setXYZ(_,l.x,l.y,l.z),s.setXYZ(M,c.x,c.y,c.z),s.setXYZ(g,f.x,f.y,f.z)}else for(let p=0,d=n.count;p<d;p+=3)r.fromBufferAttribute(n,p+0),a.fromBufferAttribute(n,p+1),o.fromBufferAttribute(n,p+2),h.subVectors(o,a),u.subVectors(r,a),h.cross(u),s.setXYZ(p+0,h.x,h.y,h.z),s.setXYZ(p+1,h.x,h.y,h.z),s.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,s=e.count;n<s;n++)Ht.fromBufferAttribute(e,n),Ht.normalize(),e.setXYZ(n,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(l,c){const f=l.array,h=l.itemSize,u=l.normalized,p=new f.constructor(c.length*h);let d=0,_=0;for(let M=0,g=c.length;M<g;M++){l.isInterleavedBufferAttribute?d=c[M]*l.data.stride+l.offset:d=c[M]*h;for(let m=0;m<h;m++)p[_++]=f[d++]}return new bn(p,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Kt,s=this.index.array,r=this.attributes;for(const l in r){const c=r[l],f=e(c,s);n.setAttribute(l,f)}const a=this.morphAttributes;for(const l in a){const c=[],f=a[l];for(let h=0,u=f.length;h<u;h++){const p=f[h],d=e(p,s);c.push(d)}n.morphAttributes[l]=c}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const f=o[l];n.addGroup(f.start,f.count,f.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const f in c)c[f]!==void 0&&(e[f]=c[f]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const c in s){const f=s[c];e.data.attributes[c]=f.toJSON(e.data)}const r={};let a=!1;for(const c in this.morphAttributes){const f=this.morphAttributes[c],h=[];for(let u=0,p=f.length;u<p;u++){const d=f[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const r=e.attributes;for(const f in r){const h=r[f];this.setAttribute(f,h.clone(n))}const a=e.morphAttributes;for(const f in a){const h=[],u=a[f];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(n));this.morphAttributes[f]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let f=0,h=o.length;f<h;f++){const u=o[f];this.addGroup(u.start,u.count,u.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Eg{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=ic,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,s){e*=this.stride,s*=n.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=n.array[s+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new G;class Ha{constructor(e,n,s,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=s,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,s=this.data.count;n<s;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,s=this.count;n<s;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,s=this.count;n<s;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}getComponent(e,n){let s=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(s=qn(s,this.array)),s}setComponent(e,n,s){return this.normalized&&(s=Mt(s,this.array)),this.data.array[e*this.data.stride+this.offset+n]=s,this}setX(e,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=qn(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=qn(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=qn(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=qn(n,this.array)),n}setXY(e,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this}setXYZ(e,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=r,this}setXYZW(e,n,s,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=Mt(n,this.array),s=Mt(s,this.array),r=Mt(r,this.array),a=Mt(a,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=s,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const r=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return new bn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ha(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let s=0;s<this.count;s++){const r=s*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let Tg=0;class us extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=Hs,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=_l,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const s=e[n];if(s===void 0){Ke(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(s):r&&r.isVector2&&s&&s.isVector2||r&&r.isEuler&&s&&s.isEuler||r&&r.isVector3&&s&&s.isVector3?r.copy(s):this[n]=s}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(s.blending=this.blending),this.side!==ki&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==gl&&(s.blendSrc=this.blendSrc),this.blendDst!==_l&&(s.blendDst=this.blendDst),this.blendEquation!==Ji&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vf&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(s.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function r(a){const o=[];for(const l in a){const c=a[l];delete c.metadata,o.push(c)}return o}if(n){const a=r(e.textures),o=r(e.images);a.length>0&&(s.textures=a),o.length>0&&(s.images=o)}return s}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Ze().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let s=null;if(n!==null){const r=n.length;s=new Array(r);for(let a=0;a!==r;++a)s[a]=n[a].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class pr extends us{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const sr=new G,Cs=new G,Rs=new G,Ps=new Ze,rr=new Ze,vd=new At,ea=new G,ar=new G,ta=new G,ih=new Ze,Vo=new Ze,sh=new Ze;class na extends kt{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Kt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),s=new Eg(n,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Ha(s,3,0,!1)),As.setAttribute("uv",new Ha(s,2,3,!1))}this.geometry=As,this.material=e,this.center=new Ze(.5,.5),this.count=1}raycast(e,n){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cs.setFromMatrixScale(this.matrixWorld),vd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-Rs.z);const s=this.material.rotation;let r,a;s!==0&&(a=Math.cos(s),r=Math.sin(s));const o=this.center;ia(ea.set(-.5,-.5,0),Rs,o,Cs,r,a),ia(ar.set(.5,-.5,0),Rs,o,Cs,r,a),ia(ta.set(.5,.5,0),Rs,o,Cs,r,a),ih.set(0,0),Vo.set(1,0),sh.set(1,1);let l=e.ray.intersectTriangle(ea,ar,ta,!1,sr);if(l===null&&(ia(ar.set(-.5,.5,0),Rs,o,Cs,r,a),Vo.set(0,1),l=e.ray.intersectTriangle(ea,ta,ar,!1,sr),l===null))return;const c=e.ray.origin.distanceTo(sr);c<e.near||c>e.far||n.push({distance:c,point:sr.clone(),uv:yn.getInterpolation(sr,ea,ar,ta,ih,Vo,sh,new Ze),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ia(i,e,n,s,r,a){Ps.subVectors(i,n).addScalar(.5).multiply(s),r!==void 0?(rr.x=a*Ps.x-r*Ps.y,rr.y=r*Ps.x+a*Ps.y):rr.copy(Ps),i.copy(e),i.x+=rr.x,i.y+=rr.y,i.applyMatrix4(vd)}const oi=new G,Wo=new G,sa=new G,Ri=new G,Xo=new G,ra=new G,qo=new G;class Hc{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=oi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,n),oi.distanceToSquared(e))}distanceSqToSegment(e,n,s,r){Wo.copy(e).add(n).multiplyScalar(.5),sa.copy(n).sub(e).normalize(),Ri.copy(this.origin).sub(Wo);const a=e.distanceTo(n)*.5,o=-this.direction.dot(sa),l=Ri.dot(this.direction),c=-Ri.dot(sa),f=Ri.lengthSq(),h=Math.abs(1-o*o);let u,p,d,_;if(h>0)if(u=o*c-l,p=o*l-c,_=a*h,u>=0)if(p>=-_)if(p<=_){const M=1/h;u*=M,p*=M,d=u*(u+o*p+2*l)+p*(o*u+p+2*c)+f}else p=a,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+f;else p=-a,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+f;else p<=-_?(u=Math.max(0,-(-o*a+l)),p=u>0?-a:Math.min(Math.max(-a,-c),a),d=-u*u+p*(p+2*c)+f):p<=_?(u=0,p=Math.min(Math.max(-a,-c),a),d=p*(p+2*c)+f):(u=Math.max(0,-(o*a+l)),p=u>0?a:Math.min(Math.max(-a,-c),a),d=-u*u+p*(p+2*c)+f);else p=o>0?-a:a,u=Math.max(0,-(o*p+l)),d=-u*u+p*(p+2*c)+f;return s&&s.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Wo).addScaledVector(sa,p),d}intersectSphere(e,n){oi.subVectors(e.center,this.origin);const s=oi.dot(this.direction),r=oi.dot(oi)-s*s,a=e.radius*e.radius;if(r>a)return null;const o=Math.sqrt(a-r),l=s-o,c=s+o;return c<0?null:l<0?this.at(c,n):this.at(l,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/n;return s>=0?s:null}intersectPlane(e,n){const s=this.distanceToPlane(e);return s===null?null:this.at(s,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let s,r,a,o,l,c;const f=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return f>=0?(s=(e.min.x-p.x)*f,r=(e.max.x-p.x)*f):(s=(e.max.x-p.x)*f,r=(e.min.x-p.x)*f),h>=0?(a=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(a=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),s>o||a>r||((a>s||isNaN(s))&&(s=a),(o<r||isNaN(r))&&(r=o),u>=0?(l=(e.min.z-p.z)*u,c=(e.max.z-p.z)*u):(l=(e.max.z-p.z)*u,c=(e.min.z-p.z)*u),s>c||l>r)||((l>s||s!==s)&&(s=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(s>=0?s:r,n)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,n,s,r,a){Xo.subVectors(n,e),ra.subVectors(s,e),qo.crossVectors(Xo,ra);let o=this.direction.dot(qo),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Ri.subVectors(this.origin,e);const c=l*this.direction.dot(ra.crossVectors(Ri,ra));if(c<0)return null;const f=l*this.direction.dot(Xo.cross(Ri));if(f<0||c+f>o)return null;const h=-l*Ri.dot(qo);return h<0?null:this.at(h/o,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ns extends us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const rh=new At,Yi=new Hc,aa=new to,ah=new G,oa=new G,la=new G,ca=new G,Yo=new G,fa=new G,oh=new G,ha=new G;class ye extends kt{constructor(e=new Kt,n=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,n){const s=this.geometry,r=s.attributes.position,a=s.morphAttributes.position,o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(a&&l){fa.set(0,0,0);for(let c=0,f=a.length;c<f;c++){const h=l[c],u=a[c];h!==0&&(Yo.fromBufferAttribute(u,e),o?fa.addScaledVector(Yo,h):fa.addScaledVector(Yo.sub(n),h))}n.add(fa)}return n}raycast(e,n){const s=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),aa.copy(s.boundingSphere),aa.applyMatrix4(a),Yi.copy(e.ray).recast(e.near),!(aa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(aa,ah)===null||Yi.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(rh.copy(a).invert(),Yi.copy(e.ray).applyMatrix4(rh),!(s.boundingBox!==null&&Yi.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,n,Yi)))}_computeIntersections(e,n,s){let r;const a=this.geometry,o=this.material,l=a.index,c=a.attributes.position,f=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,p=a.groups,d=a.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){const g=p[_],m=o[g.materialIndex],y=Math.max(g.start,d.start),C=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,A=C;S<A;S+=3){const E=l.getX(S),P=l.getX(S+1),x=l.getX(S+2);r=ua(this,m,e,s,f,h,u,E,P,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=_,m=M;g<m;g+=3){const y=l.getX(g),C=l.getX(g+1),S=l.getX(g+2);r=ua(this,o,e,s,f,h,u,y,C,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){const g=p[_],m=o[g.materialIndex],y=Math.max(g.start,d.start),C=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let S=y,A=C;S<A;S+=3){const E=S,P=S+1,x=S+2;r=ua(this,m,e,s,f,h,u,E,P,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{const _=Math.max(0,d.start),M=Math.min(c.count,d.start+d.count);for(let g=_,m=M;g<m;g+=3){const y=g,C=g+1,S=g+2;r=ua(this,o,e,s,f,h,u,y,C,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}}function wg(i,e,n,s,r,a,o,l){let c;if(e.side===fn?c=s.intersectTriangle(o,a,r,!0,l):c=s.intersectTriangle(r,a,o,e.side===ki,l),c===null)return null;ha.copy(l),ha.applyMatrix4(i.matrixWorld);const f=n.ray.origin.distanceTo(ha);return f<n.near||f>n.far?null:{distance:f,point:ha.clone(),object:i}}function ua(i,e,n,s,r,a,o,l,c,f){i.getVertexPosition(l,oa),i.getVertexPosition(c,la),i.getVertexPosition(f,ca);const h=wg(i,e,n,s,oa,la,ca,oh);if(h){const u=new G;yn.getBarycoord(oh,oa,la,ca,u),r&&(h.uv=yn.getInterpolatedAttribute(r,l,c,f,u,new Ze)),a&&(h.uv1=yn.getInterpolatedAttribute(a,l,c,f,u,new Ze)),o&&(h.normal=yn.getInterpolatedAttribute(o,l,c,f,u,new G),h.normal.dot(s.direction)>0&&h.normal.multiplyScalar(-1));const p={a:l,b:c,c:f,normal:new G,materialIndex:0};yn.getNormal(oa,la,ca,p.normal),h.face=p,h.barycoord=u}return h}class Ag extends Yt{constructor(e=null,n=1,s=1,r,a,o,l,c,f=qt,h=qt,u,p){super(null,o,l,c,f,h,r,a,u,p),this.isDataTexture=!0,this.image={data:e,width:n,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $o=new G,Cg=new G,Rg=new Je;class Zi{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,s,r){return this.normal.set(e,n,s),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,s){const r=$o.subVectors(s,n).cross(Cg.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,s=!0){const r=e.delta($o),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return s===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return n<0&&s>0||s<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const s=n||Rg.getNormalMatrix(e),r=this.coplanarPoint($o).applyMatrix4(e),a=this.normal.applyMatrix3(s).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const $i=new to,Pg=new Ze(.5,.5),da=new G;class Vc{constructor(e=new Zi,n=new Zi,s=new Zi,r=new Zi,a=new Zi,o=new Zi){this.planes=[e,n,s,r,a,o]}set(e,n,s,r,a,o){const l=this.planes;return l[0].copy(e),l[1].copy(n),l[2].copy(s),l[3].copy(r),l[4].copy(a),l[5].copy(o),this}copy(e){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,n=Kn,s=!1){const r=this.planes,a=e.elements,o=a[0],l=a[1],c=a[2],f=a[3],h=a[4],u=a[5],p=a[6],d=a[7],_=a[8],M=a[9],g=a[10],m=a[11],y=a[12],C=a[13],S=a[14],A=a[15];if(r[0].setComponents(f-o,d-h,m-_,A-y).normalize(),r[1].setComponents(f+o,d+h,m+_,A+y).normalize(),r[2].setComponents(f+l,d+u,m+M,A+C).normalize(),r[3].setComponents(f-l,d-u,m-M,A-C).normalize(),s)r[4].setComponents(c,p,g,S).normalize(),r[5].setComponents(f-c,d-p,m-g,A-S).normalize();else if(r[4].setComponents(f-c,d-p,m-g,A-S).normalize(),n===Kn)r[5].setComponents(f+c,d+p,m+g,A+S).normalize();else if(n===Ir)r[5].setComponents(c,p,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),$i.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);const n=Pg.distanceTo(e.center);return $i.radius=.7071067811865476+n,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){const n=this.planes,s=e.center,r=-e.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(s)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let s=0;s<6;s++){const r=n[s];if(da.x=r.normal.x>0?e.max.x:e.min.x,da.y=r.normal.y>0?e.max.y:e.min.y,da.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(da)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class xd extends us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lh=new At,rc=new Hc,pa=new to,ma=new G;class Dg extends kt{constructor(e=new Kt,n=new xd){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const s=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,o=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),pa.copy(s.boundingSphere),pa.applyMatrix4(r),pa.radius+=a,e.ray.intersectsSphere(pa)===!1)return;lh.copy(r).invert(),rc.copy(e.ray).applyMatrix4(lh);const l=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,f=s.index,u=s.attributes.position;if(f!==null){const p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,M=d;_<M;_++){const g=f.getX(_);ma.fromBufferAttribute(u,g),ch(ma,g,c,r,e,n,this)}}else{const p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=p,M=d;_<M;_++)ma.fromBufferAttribute(u,_),ch(ma,_,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const r=n[s[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=r.length;a<o;a++){const l=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function ch(i,e,n,s,r,a,o){const l=rc.distanceSqToPoint(i);if(l<n){const c=new G;rc.closestPointToPoint(i,c),c.applyMatrix4(s);const f=r.ray.origin.distanceTo(c);if(f<r.near||f>r.far)return;a.push({distance:f,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Md extends Yt{constructor(e=[],n=ls,s,r,a,o,l,c,f,h){super(e,n,s,r,a,o,l,c,f,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hi extends Yt{constructor(e,n,s,r,a,o,l,c,f){super(e,n,s,r,a,o,l,c,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $s extends Yt{constructor(e,n,s=ei,r,a,o,l=qt,c=qt,f,h=Mi,u=1){if(h!==Mi&&h!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:u};super(p,r,a,o,l,c,h,s,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Fg extends $s{constructor(e,n=ei,s=ls,r,a,o=qt,l=qt,c,f=Mi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,s,r,a,o,l,c,f),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Sd extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pt extends Kt{constructor(e=1,n=1,s=1,r=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:s,widthSegments:r,heightSegments:a,depthSegments:o};const l=this;r=Math.floor(r),a=Math.floor(a),o=Math.floor(o);const c=[],f=[],h=[],u=[];let p=0,d=0;_("z","y","x",-1,-1,s,n,e,o,a,0),_("z","y","x",1,-1,s,n,-e,o,a,1),_("x","z","y",1,1,e,s,n,r,o,2),_("x","z","y",1,-1,e,s,-n,r,o,3),_("x","y","z",1,-1,e,n,s,r,a,4),_("x","y","z",-1,-1,e,n,-s,r,a,5),this.setIndex(c),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2));function _(M,g,m,y,C,S,A,E,P,x,R){const U=S/P,N=A/x,z=S/2,se=A/2,oe=E/2,Y=P+1,Q=x+1;let $=0,re=0;const pe=new G;for(let Se=0;Se<Q;Se++){const xe=Se*N-se;for(let Ee=0;Ee<Y;Ee++){const rt=Ee*U-z;pe[M]=rt*y,pe[g]=xe*C,pe[m]=oe,f.push(pe.x,pe.y,pe.z),pe[M]=0,pe[g]=0,pe[m]=E>0?1:-1,h.push(pe.x,pe.y,pe.z),u.push(Ee/P),u.push(1-Se/x),$+=1}}for(let Se=0;Se<x;Se++)for(let xe=0;xe<P;xe++){const Ee=p+xe+Y*Se,rt=p+xe+Y*(Se+1),_t=p+(xe+1)+Y*(Se+1),it=p+(xe+1)+Y*Se;c.push(Ee,rt,it),c.push(rt,_t,it),re+=6}l.addGroup(d,re,R),d+=re,p+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wc extends Kt{constructor(e=1,n=32,s=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:s,thetaLength:r},n=Math.max(3,n);const a=[],o=[],l=[],c=[],f=new G,h=new Ze;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=n;u++,p+=3){const d=s+u/n*r;f.x=e*Math.cos(d),f.y=e*Math.sin(d),o.push(f.x,f.y,f.z),l.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=n;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new Rt(o,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ot extends Kt{constructor(e=1,n=1,s=1,r=32,a=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:s,radialSegments:r,heightSegments:a,openEnded:o,thetaStart:l,thetaLength:c};const f=this;r=Math.floor(r),a=Math.floor(a);const h=[],u=[],p=[],d=[];let _=0;const M=[],g=s/2;let m=0;y(),o===!1&&(e>0&&C(!0),n>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new Rt(u,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(d,2));function y(){const S=new G,A=new G;let E=0;const P=(n-e)/s;for(let x=0;x<=a;x++){const R=[],U=x/a,N=U*(n-e)+e;for(let z=0;z<=r;z++){const se=z/r,oe=se*c+l,Y=Math.sin(oe),Q=Math.cos(oe);A.x=N*Y,A.y=-U*s+g,A.z=N*Q,u.push(A.x,A.y,A.z),S.set(Y,P,Q).normalize(),p.push(S.x,S.y,S.z),d.push(se,1-U),R.push(_++)}M.push(R)}for(let x=0;x<r;x++)for(let R=0;R<a;R++){const U=M[R][x],N=M[R+1][x],z=M[R+1][x+1],se=M[R][x+1];(e>0||R!==0)&&(h.push(U,N,se),E+=3),(n>0||R!==a-1)&&(h.push(N,z,se),E+=3)}f.addGroup(m,E,0),m+=E}function C(S){const A=_,E=new Ze,P=new G;let x=0;const R=S===!0?e:n,U=S===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*U,0),p.push(0,U,0),d.push(.5,.5),_++;const N=_;for(let z=0;z<=r;z++){const oe=z/r*c+l,Y=Math.cos(oe),Q=Math.sin(oe);P.x=R*Q,P.y=g*U,P.z=R*Y,u.push(P.x,P.y,P.z),p.push(0,U,0),E.x=Y*.5+.5,E.y=Q*.5*U+.5,d.push(E.x,E.y),_++}for(let z=0;z<r;z++){const se=A+z,oe=N+z;S===!0?h.push(oe,oe+1,se):h.push(oe+1,oe,se),x+=3}f.addGroup(m,x,S===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Os extends Ot{constructor(e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(0,e,n,s,r,a,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l}}static fromJSON(e){return new Os(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xc extends Kt{constructor(e=[],n=[],s=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:s,detail:r};const a=[],o=[];l(r),f(s),h(),this.setAttribute("position",new Rt(a,3)),this.setAttribute("normal",new Rt(a.slice(),3)),this.setAttribute("uv",new Rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(y){const C=new G,S=new G,A=new G;for(let E=0;E<n.length;E+=3)d(n[E+0],C),d(n[E+1],S),d(n[E+2],A),c(C,S,A,y)}function c(y,C,S,A){const E=A+1,P=[];for(let x=0;x<=E;x++){P[x]=[];const R=y.clone().lerp(S,x/E),U=C.clone().lerp(S,x/E),N=E-x;for(let z=0;z<=N;z++)z===0&&x===E?P[x][z]=R:P[x][z]=R.clone().lerp(U,z/N)}for(let x=0;x<E;x++)for(let R=0;R<2*(E-x)-1;R++){const U=Math.floor(R/2);R%2===0?(p(P[x][U+1]),p(P[x+1][U]),p(P[x][U])):(p(P[x][U+1]),p(P[x+1][U+1]),p(P[x+1][U]))}}function f(y){const C=new G;for(let S=0;S<a.length;S+=3)C.x=a[S+0],C.y=a[S+1],C.z=a[S+2],C.normalize().multiplyScalar(y),a[S+0]=C.x,a[S+1]=C.y,a[S+2]=C.z}function h(){const y=new G;for(let C=0;C<a.length;C+=3){y.x=a[C+0],y.y=a[C+1],y.z=a[C+2];const S=g(y)/2/Math.PI+.5,A=m(y)/Math.PI+.5;o.push(S,1-A)}_(),u()}function u(){for(let y=0;y<o.length;y+=6){const C=o[y+0],S=o[y+2],A=o[y+4],E=Math.max(C,S,A),P=Math.min(C,S,A);E>.9&&P<.1&&(C<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function d(y,C){const S=y*3;C.x=e[S+0],C.y=e[S+1],C.z=e[S+2]}function _(){const y=new G,C=new G,S=new G,A=new G,E=new Ze,P=new Ze,x=new Ze;for(let R=0,U=0;R<a.length;R+=9,U+=6){y.set(a[R+0],a[R+1],a[R+2]),C.set(a[R+3],a[R+4],a[R+5]),S.set(a[R+6],a[R+7],a[R+8]),E.set(o[U+0],o[U+1]),P.set(o[U+2],o[U+3]),x.set(o[U+4],o[U+5]),A.copy(y).add(C).add(S).divideScalar(3);const N=g(A);M(E,U+0,y,N),M(P,U+2,C,N),M(x,U+4,S,N)}}function M(y,C,S,A){A<0&&y.x===1&&(o[C]=y.x-1),S.x===0&&S.z===0&&(o[C]=A/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.vertices,e.indices,e.radius,e.detail)}}class br extends Xc{constructor(e=1,n=0){const s=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(s,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new br(e.radius,e.detail)}}class ui extends Kt{constructor(e=1,n=1,s=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:s,heightSegments:r};const a=e/2,o=n/2,l=Math.floor(s),c=Math.floor(r),f=l+1,h=c+1,u=e/l,p=n/c,d=[],_=[],M=[],g=[];for(let m=0;m<h;m++){const y=m*p-o;for(let C=0;C<f;C++){const S=C*u-a;_.push(S,-y,0),M.push(0,0,1),g.push(C/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<l;y++){const C=y+f*m,S=y+f*(m+1),A=y+1+f*(m+1),E=y+1+f*m;d.push(C,S,E),d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.width,e.height,e.widthSegments,e.heightSegments)}}class Mn extends Kt{constructor(e=1,n=32,s=16,r=0,a=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:s,phiStart:r,phiLength:a,thetaStart:o,thetaLength:l},n=Math.max(3,Math.floor(n)),s=Math.max(2,Math.floor(s));const c=Math.min(o+l,Math.PI);let f=0;const h=[],u=new G,p=new G,d=[],_=[],M=[],g=[];for(let m=0;m<=s;m++){const y=[],C=m/s,S=o+C*l,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A);let P=0;m===0&&o===0?P=.5/n:m===s&&c===Math.PI&&(P=-.5/n);for(let x=0;x<=n;x++){const R=x/n,U=r+R*a;u.x=-E*Math.cos(U),u.y=A,u.z=E*Math.sin(U),_.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),g.push(R+P,1-C),y.push(f++)}h.push(y)}for(let m=0;m<s;m++)for(let y=0;y<n;y++){const C=h[m][y+1],S=h[m][y],A=h[m+1][y],E=h[m+1][y+1];(m!==0||o>0)&&d.push(C,S,E),(m!==s-1||c<Math.PI)&&d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Rt(_,3)),this.setAttribute("normal",new Rt(M,3)),this.setAttribute("uv",new Rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qi extends Kt{constructor(e=1,n=.4,s=12,r=48,a=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:s,tubularSegments:r,arc:a,thetaStart:o,thetaLength:l},s=Math.floor(s),r=Math.floor(r);const c=[],f=[],h=[],u=[],p=new G,d=new G,_=new G;for(let M=0;M<=s;M++){const g=o+M/s*l;for(let m=0;m<=r;m++){const y=m/r*a;d.x=(e+n*Math.cos(g))*Math.cos(y),d.y=(e+n*Math.cos(g))*Math.sin(y),d.z=n*Math.sin(g),f.push(d.x,d.y,d.z),p.x=e*Math.cos(y),p.y=e*Math.sin(y),_.subVectors(d,p).normalize(),h.push(_.x,_.y,_.z),u.push(m/r),u.push(M/s)}}for(let M=1;M<=s;M++)for(let g=1;g<=r;g++){const m=(r+1)*M+g-1,y=(r+1)*(M-1)+g-1,C=(r+1)*(M-1)+g,S=(r+1)*M+g;c.push(m,y,S),c.push(y,C,S)}this.setIndex(c),this.setAttribute("position",new Rt(f,3)),this.setAttribute("normal",new Rt(h,3)),this.setAttribute("uv",new Rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Ks(i){const e={};for(const n in i){e[n]={};for(const s in i[n]){const r=i[n][s];if(fh(r))r.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][s]=null):e[n][s]=r.clone();else if(Array.isArray(r))if(fh(r[0])){const a=[];for(let o=0,l=r.length;o<l;o++)a[o]=r[o].clone();e[n][s]=a}else e[n][s]=r.slice();else e[n][s]=r}}return e}function rn(i){const e={};for(let n=0;n<i.length;n++){const s=Ks(i[n]);for(const r in s)e[r]=s[r]}return e}function fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Lg(i){const e=[];for(let n=0;n<i.length;n++)e.push(i[n].clone());return e}function yd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const Ig={clone:Ks,merge:rn};var Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ng=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Ng,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ks(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const r in this.extensions)this.extensions[r]===!0&&(s[r]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const s in e.uniforms){const r=e.uniforms[s];switch(this.uniforms[s]={},r.type){case"t":this.uniforms[s].value=n[r.value]||null;break;case"c":this.uniforms[s].value=new lt().setHex(r.value);break;case"v2":this.uniforms[s].value=new Ze().fromArray(r.value);break;case"v3":this.uniforms[s].value=new G().fromArray(r.value);break;case"v4":this.uniforms[s].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[s].value=new Je().fromArray(r.value);break;case"m4":this.uniforms[s].value=new At().fromArray(r.value);break;default:this.uniforms[s].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Og extends ti{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class hh extends us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nc,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Dc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bg extends us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kg extends us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ko={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(uh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!uh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function uh(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class zg{constructor(e,n,s){const r=this;let a=!1,o=0,l=0,c;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=s,this._abortController=null,this.itemStart=function(h){l++,a===!1&&r.onStart!==void 0&&r.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return f.push(h,u),this},this.removeHandler=function(h){const u=f.indexOf(h);return u!==-1&&f.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=f.length;u<p;u+=2){const d=f[u],_=f[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Gg=new zg;class qc{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const s=this;return new Promise(function(r,a){s.load(e,r,n,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}qc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ds=new WeakMap;class Hg extends qc{constructor(e){super(e)}load(e,n,s,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const a=this,o=Ko.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)a.manager.itemStart(e),setTimeout(function(){n&&n(o),a.manager.itemEnd(e)},0);else{let u=Ds.get(o);u===void 0&&(u=[],Ds.set(o,u)),u.push({onLoad:n,onError:r})}return o}const l=Ur("img");function c(){h(),n&&n(this);const u=Ds.get(this)||[];for(let p=0;p<u.length;p++){const d=u[p];d.onLoad&&d.onLoad(this)}Ds.delete(this),a.manager.itemEnd(e)}function f(u){h(),r&&r(u),Ko.remove(`image:${e}`);const p=Ds.get(this)||[];for(let d=0;d<p.length;d++){const _=p[d];_.onError&&_.onError(u)}Ds.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",f,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Ko.add(`image:${e}`,l),a.manager.itemStart(e),l.src=e,l}}class dh extends qc{constructor(e){super(e)}load(e,n,s,r){const a=new Yt,o=new Hg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){a.image=l,a.needsUpdate=!0,n!==void 0&&n(a)},s,r),a}}class no extends kt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class Vg extends no{constructor(e,n,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Zo=new At,ph=new G,mh=new G;class bd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=mn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vc,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,s=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),n.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(mh),n.updateMatrixWorld(),Zo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zo,n.coordinateSystem,n.reversedDepth),n.coordinateSystem===Ir||n.reversedDepth?s.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Zo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ga=new G,_a=new Zs,Bn=new G;class Ed extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ga,_a,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,n,s=!1){super.updateWorldMatrix(e,n,s),this.matrixWorld.decompose(ga,_a,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,_a,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new G,gh=new Ze,_h=new Ze;class Sn extends Ed{constructor(e=50,n=1,s=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,s){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,n){return this.getViewBounds(e,gh,_h),n.subVectors(_h,gh)}setViewOffset(e,n,s,r,a,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Eo*.5*this.fov)/this.zoom,s=2*n,r=this.aspect*s,a=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,f=o.fullHeight;a+=o.offsetX*r/c,n-=o.offsetY*s/f,r*=o.width/c,s*=o.height/f}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,n,n-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Wg extends bd{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}}class Xg extends no{constructor(e,n,s=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=r,this.shadow=new Wg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class io extends Ed{constructor(e=-1,n=1,s=1,r=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=s,this.bottom=r,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,s,r,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=r,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=s-e,o=s+e,l=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,o=a+f*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(a,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class qg extends bd{constructor(){super(new io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yg extends no{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(kt.DEFAULT_UP),this.updateMatrix(),this.target=new kt,this.shadow=new qg}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class $g extends no{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Fs=-90,Ls=1;class Kg extends kt{constructor(e,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Sn(Fs,Ls,e,n);r.layers=this.layers,this.add(r);const a=new Sn(Fs,Ls,e,n);a.layers=this.layers,this.add(a);const o=new Sn(Fs,Ls,e,n);o.layers=this.layers,this.add(o);const l=new Sn(Fs,Ls,e,n);l.layers=this.layers,this.add(l);const c=new Sn(Fs,Ls,e,n);c.layers=this.layers,this.add(c);const f=new Sn(Fs,Ls,e,n);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[s,r,a,o,l,c]=n;for(const f of n)this.remove(f);if(e===Kn)s.up.set(0,1,0),s.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ir)s.up.set(0,-1,0),s.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of n)this.add(f),f.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,l,c,f,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(s,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(s,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(s,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(s,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(s,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,f),s.texture.generateMipmaps=M,e.setRenderTarget(s,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,p,d),e.xr.enabled=_,s.texture.needsPMREMUpdate=!0}}class Zg extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const vh=new At;class Jg{constructor(e,n,s=0,r=1/0){this.ray=new Hc(e,n),this.near=s,this.far=r,this.camera=null,this.layers=new Gc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):ft("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return vh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vh),this}intersectObject(e,n=!0,s=[]){return ac(e,this,s,n),s.sort(xh),s}intersectObjects(e,n=!0,s=[]){for(let r=0,a=e.length;r<a;r++)ac(e[r],this,s,n);return s.sort(xh),s}}function xh(i,e){return i.distance-e.distance}function ac(i,e,n,s){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,n)===!1&&(r=!1),r===!0&&s===!0){const a=i.children;for(let o=0,l=a.length;o<l;o++)ac(a[o],e,n,!0)}}const Jc=class Jc{constructor(e,n,s,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,s,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let s=0;s<4;s++)this.elements[s]=e[s+n];return this}set(e,n,s,r){const a=this.elements;return a[0]=e,a[2]=n,a[1]=s,a[3]=r,this}};Jc.prototype.isMatrix2=!0;let Mh=Jc;function Sh(i,e,n,s){const r=Qg(s);switch(n){case fd:return i*e;case ud:return i*e/r.components*r.byteLength;case Uc:return i*e/r.components*r.byteLength;case cs:return i*e*2/r.components*r.byteLength;case Nc:return i*e*2/r.components*r.byteLength;case hd:return i*e*3/r.components*r.byteLength;case Rn:return i*e*4/r.components*r.byteLength;case Oc:return i*e*4/r.components*r.byteLength;case ba:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ta:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Cl:return Math.max(i,8)*Math.max(e,8)/2;case Pl:case Dl:case Ll:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fl:case Oa:case Ul:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zl:case Jl:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jl:case ec:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case tc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Qg(i){switch(i){case mn:case ad:return{byteLength:1,components:1};case Fr:case od:case xi:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case ei:case Fc:case $n:return{byteLength:4,components:1};case ld:case cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Td(){let i=null,e=!1,n=null,s=null;function r(a,o){n(a,o),s=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&i!==null&&(s=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(a){n=a},setContext:function(a){i=a}}}function jg(i){const e=new WeakMap;function n(l,c){const f=l.array,h=l.usage,u=f.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,f,h),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function s(l,c,f){const h=c.array,u=c.updateRanges;if(i.bindBuffer(f,l),u.length===0)i.bufferSubData(f,0,h);else{u.sort((d,_)=>d.start-_.start);let p=0;for(let d=1;d<u.length;d++){const _=u[p],M=u[d];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,u[p]=M)}u.length=p+1;for(let d=0,_=u.length;d<_;d++){const M=u[d];i.bufferSubData(f,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const f=e.get(l);if(f===void 0)e.set(l,n(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var e_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,n_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a_=`#ifdef USE_AOMAP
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
#endif`,o_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l_=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d_=`#ifdef USE_IRIDESCENCE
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
#endif`,p_=`#ifdef USE_BUMPMAP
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,E_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,T_=`vec3 transformedNormal = objectNormal;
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
#endif`,w_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P_="gl_FragColor = linearToOutputTexel( gl_FragColor );",D_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,O_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,X_=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,q_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,Y_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Q_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,j_=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ev=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,tv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nv=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,iv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ov=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fv=`#if defined( USE_POINTS_UV )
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
#endif`,hv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gv=`#ifdef USE_MORPHTARGETS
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
#endif`,_v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bv=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Av=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Pv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,kv=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,zv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gv=`#ifdef USE_SKINNING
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
#endif`,Hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vv=`#ifdef USE_SKINNING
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
#endif`,Wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$v=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kv=`#ifdef USE_TRANSMISSION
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
#endif`,Zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tx=`uniform sampler2D t2D;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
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
}`,ox=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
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
}`,lx=`#define DISTANCE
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
}`,cx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`uniform float scale;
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#include <common>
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,vx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,Mx=`#define NORMAL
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
}`,Sx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yx=`#define PHONG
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
}`,bx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ex=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,wx=`#define TOON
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
}`,Ax=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Cx=`uniform float size;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Px=`#include <common>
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
}`,Dx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Fx=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:e_,alphahash_pars_fragment:t_,alphamap_fragment:n_,alphamap_pars_fragment:i_,alphatest_fragment:s_,alphatest_pars_fragment:r_,aomap_fragment:a_,aomap_pars_fragment:o_,batching_pars_vertex:l_,batching_vertex:c_,begin_vertex:f_,beginnormal_vertex:h_,bsdfs:u_,iridescence_fragment:d_,bumpmap_pars_fragment:p_,clipping_planes_fragment:m_,clipping_planes_pars_fragment:g_,clipping_planes_pars_vertex:__,clipping_planes_vertex:v_,color_fragment:x_,color_pars_fragment:M_,color_pars_vertex:S_,color_vertex:y_,common:b_,cube_uv_reflection_fragment:E_,defaultnormal_vertex:T_,displacementmap_pars_vertex:w_,displacementmap_vertex:A_,emissivemap_fragment:C_,emissivemap_pars_fragment:R_,colorspace_fragment:P_,colorspace_pars_fragment:D_,envmap_fragment:F_,envmap_common_pars_fragment:L_,envmap_pars_fragment:I_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:q_,envmap_vertex:N_,fog_vertex:O_,fog_pars_vertex:B_,fog_fragment:k_,fog_pars_fragment:z_,gradientmap_pars_fragment:G_,lightmap_pars_fragment:H_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:W_,lights_pars_begin:X_,lights_toon_fragment:Y_,lights_toon_pars_fragment:$_,lights_phong_fragment:K_,lights_phong_pars_fragment:Z_,lights_physical_fragment:J_,lights_physical_pars_fragment:Q_,lights_fragment_begin:j_,lights_fragment_maps:ev,lights_fragment_end:tv,lightprobes_pars_fragment:nv,logdepthbuf_fragment:iv,logdepthbuf_pars_fragment:sv,logdepthbuf_pars_vertex:rv,logdepthbuf_vertex:av,map_fragment:ov,map_pars_fragment:lv,map_particle_fragment:cv,map_particle_pars_fragment:fv,metalnessmap_fragment:hv,metalnessmap_pars_fragment:uv,morphinstance_vertex:dv,morphcolor_vertex:pv,morphnormal_vertex:mv,morphtarget_pars_vertex:gv,morphtarget_vertex:_v,normal_fragment_begin:vv,normal_fragment_maps:xv,normal_pars_fragment:Mv,normal_pars_vertex:Sv,normal_vertex:yv,normalmap_pars_fragment:bv,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Tv,clearcoat_pars_fragment:wv,iridescence_pars_fragment:Av,opaque_fragment:Cv,packing:Rv,premultiplied_alpha_fragment:Pv,project_vertex:Dv,dithering_fragment:Fv,dithering_pars_fragment:Lv,roughnessmap_fragment:Iv,roughnessmap_pars_fragment:Uv,shadowmap_pars_fragment:Nv,shadowmap_pars_vertex:Ov,shadowmap_vertex:Bv,shadowmask_pars_fragment:kv,skinbase_vertex:zv,skinning_pars_vertex:Gv,skinning_vertex:Hv,skinnormal_vertex:Vv,specularmap_fragment:Wv,specularmap_pars_fragment:Xv,tonemapping_fragment:qv,tonemapping_pars_fragment:Yv,transmission_fragment:$v,transmission_pars_fragment:Kv,uv_pars_fragment:Zv,uv_pars_vertex:Jv,uv_vertex:Qv,worldpos_vertex:jv,background_vert:ex,background_frag:tx,backgroundCube_vert:nx,backgroundCube_frag:ix,cube_vert:sx,cube_frag:rx,depth_vert:ax,depth_frag:ox,distance_vert:lx,distance_frag:cx,equirect_vert:fx,equirect_frag:hx,linedashed_vert:ux,linedashed_frag:dx,meshbasic_vert:px,meshbasic_frag:mx,meshlambert_vert:gx,meshlambert_frag:_x,meshmatcap_vert:vx,meshmatcap_frag:xx,meshnormal_vert:Mx,meshnormal_frag:Sx,meshphong_vert:yx,meshphong_frag:bx,meshphysical_vert:Ex,meshphysical_frag:Tx,meshtoon_vert:wx,meshtoon_frag:Ax,points_vert:Cx,points_frag:Rx,shadow_vert:Px,shadow_frag:Dx,sprite_vert:Fx,sprite_frag:Lx},De={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new G},probesMax:{value:new G},probesResolution:{value:new G}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Wn={basic:{uniforms:rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new lt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:rn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:rn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:rn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new lt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:rn([De.points,De.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:rn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:rn([De.common,De.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:rn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:rn([De.sprite,De.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:rn([De.common,De.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:rn([De.lights,De.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Wn.physical={uniforms:rn([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const va={r:0,b:0,g:0},Ix=new At,wd=new Je;wd.set(-1,0,0,0,1,0,0,0,1);function Ux(i,e,n,s,r,a){const o=new lt(0);let l=r===!0?0:1,c,f,h=null,u=0,p=null;function d(y){let C=y.isScene===!0?y.background:null;if(C&&C.isTexture){const S=y.backgroundBlurriness>0;C=e.get(C,S)}return C}function _(y){let C=!1;const S=d(y);S===null?g(o,l):S&&S.isColor&&(g(S,1),C=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(y,C){const S=d(C);S&&(S.isCubeTexture||S.mapping===eo)?(f===void 0&&(f=new ye(new pt(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:Ks(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(A,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(wd),f.material.toneMapped=ht.getTransfer(S.colorSpace)!==vt,(h!==S||u!==S.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,h=S,u=S.version,p=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new ye(new ui(2,2),new ti({name:"BackgroundMaterial",uniforms:Ks(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.toneMapped=ht.getTransfer(S.colorSpace)!==vt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function g(y,C){y.getRGB(va,yd(i)),n.buffers.color.setClear(va.r,va.g,va.b,C,a)}function m(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,C=1){o.set(y),l=C,g(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,g(o,l)},render:_,addToRenderList:M,dispose:m}}function Nx(i,e){const n=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},r=p(null);let a=r,o=!1;function l(N,z,se,oe,Y){let Q=!1;const $=u(N,oe,se,z);a!==$&&(a=$,f(a.object)),Q=d(N,oe,se,Y),Q&&_(N,oe,se,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,S(N,z,se,oe),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function f(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,z,se,oe){const Y=oe.wireframe===!0;let Q=s[z.id];Q===void 0&&(Q={},s[z.id]=Q);const $=N.isInstancedMesh===!0?N.id:0;let re=Q[$];re===void 0&&(re={},Q[$]=re);let pe=re[se.id];pe===void 0&&(pe={},re[se.id]=pe);let Se=pe[Y];return Se===void 0&&(Se=p(c()),pe[Y]=Se),Se}function p(N){const z=[],se=[],oe=[];for(let Y=0;Y<n;Y++)z[Y]=0,se[Y]=0,oe[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:se,attributeDivisors:oe,object:N,attributes:{},index:null}}function d(N,z,se,oe){const Y=a.attributes,Q=z.attributes;let $=0;const re=se.getAttributes();for(const pe in re)if(re[pe].location>=0){const xe=Y[pe];let Ee=Q[pe];if(Ee===void 0&&(pe==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),pe==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),xe===void 0||xe.attribute!==Ee||Ee&&xe.data!==Ee.data)return!0;$++}return a.attributesNum!==$||a.index!==oe}function _(N,z,se,oe){const Y={},Q=z.attributes;let $=0;const re=se.getAttributes();for(const pe in re)if(re[pe].location>=0){let xe=Q[pe];xe===void 0&&(pe==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),pe==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor));const Ee={};Ee.attribute=xe,xe&&xe.data&&(Ee.data=xe.data),Y[pe]=Ee,$++}a.attributes=Y,a.attributesNum=$,a.index=oe}function M(){const N=a.newAttributes;for(let z=0,se=N.length;z<se;z++)N[z]=0}function g(N){m(N,0)}function m(N,z){const se=a.newAttributes,oe=a.enabledAttributes,Y=a.attributeDivisors;se[N]=1,oe[N]===0&&(i.enableVertexAttribArray(N),oe[N]=1),Y[N]!==z&&(i.vertexAttribDivisor(N,z),Y[N]=z)}function y(){const N=a.newAttributes,z=a.enabledAttributes;for(let se=0,oe=z.length;se<oe;se++)z[se]!==N[se]&&(i.disableVertexAttribArray(se),z[se]=0)}function C(N,z,se,oe,Y,Q,$){$===!0?i.vertexAttribIPointer(N,z,se,Y,Q):i.vertexAttribPointer(N,z,se,oe,Y,Q)}function S(N,z,se,oe){M();const Y=oe.attributes,Q=se.getAttributes(),$=z.defaultAttributeValues;for(const re in Q){const pe=Q[re];if(pe.location>=0){let Se=Y[re];if(Se===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(Se=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(Se=N.instanceColor)),Se!==void 0){const xe=Se.normalized,Ee=Se.itemSize,rt=e.get(Se);if(rt===void 0)continue;const _t=rt.buffer,it=rt.type,ce=rt.bytesPerElement,j=it===i.INT||it===i.UNSIGNED_INT||Se.gpuType===Fc;if(Se.isInterleavedBufferAttribute){const ae=Se.data,Pe=ae.stride,we=Se.offset;if(ae.isInstancedInterleavedBuffer){for(let Oe=0;Oe<pe.locationSize;Oe++)m(pe.location+Oe,ae.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Oe=0;Oe<pe.locationSize;Oe++)g(pe.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let Oe=0;Oe<pe.locationSize;Oe++)C(pe.location+Oe,Ee/pe.locationSize,it,xe,Pe*ce,(we+Ee/pe.locationSize*Oe)*ce,j)}else{if(Se.isInstancedBufferAttribute){for(let ae=0;ae<pe.locationSize;ae++)m(pe.location+ae,Se.meshPerAttribute);N.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ae=0;ae<pe.locationSize;ae++)g(pe.location+ae);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let ae=0;ae<pe.locationSize;ae++)C(pe.location+ae,Ee/pe.locationSize,it,xe,Ee*ce,Ee/pe.locationSize*ae*ce,j)}}else if($!==void 0){const xe=$[re];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(pe.location,xe);break;case 3:i.vertexAttrib3fv(pe.location,xe);break;case 4:i.vertexAttrib4fv(pe.location,xe);break;default:i.vertexAttrib1fv(pe.location,xe)}}}}y()}function A(){R();for(const N in s){const z=s[N];for(const se in z){const oe=z[se];for(const Y in oe){const Q=oe[Y];for(const $ in Q)h(Q[$].object),delete Q[$];delete oe[Y]}}delete s[N]}}function E(N){if(s[N.id]===void 0)return;const z=s[N.id];for(const se in z){const oe=z[se];for(const Y in oe){const Q=oe[Y];for(const $ in Q)h(Q[$].object),delete Q[$];delete oe[Y]}}delete s[N.id]}function P(N){for(const z in s){const se=s[z];for(const oe in se){const Y=se[oe];if(Y[N.id]===void 0)continue;const Q=Y[N.id];for(const $ in Q)h(Q[$].object),delete Q[$];delete Y[N.id]}}}function x(N){for(const z in s){const se=s[z],oe=N.isInstancedMesh===!0?N.id:0,Y=se[oe];if(Y!==void 0){for(const Q in Y){const $=Y[Q];for(const re in $)h($[re].object),delete $[re];delete Y[Q]}delete se[oe],Object.keys(se).length===0&&delete s[z]}}}function R(){U(),o=!0,a!==r&&(a=r,f(a.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:R,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:y}}function Ox(i,e,n){let s;function r(c){s=c}function a(c,f){i.drawArrays(s,c,f),n.update(f,s,1)}function o(c,f,h){h!==0&&(i.drawArraysInstanced(s,c,f,h),n.update(f,s,h))}function l(c,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,c,0,f,0,h);let p=0;for(let d=0;d<h;d++)p+=f[d];n.update(p,s,1)}this.setMode=r,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function Bx(i,e,n,s){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(P){return!(P!==Rn&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(P){const x=P===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==mn&&s.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$n&&!x)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=n.precision!==void 0?n.precision:"highp";const h=c(f);h!==f&&(Ke("WebGLRenderer:",f,"not supported, using",h,"instead."),f=h);const u=n.logarithmicDepthBuffer===!0,p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control");n.reversedDepthBuffer===!0&&p===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:f,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:C,maxFragmentUniforms:S,maxSamples:A,samples:E}}function kx(i){const e=this;let n=null,s=0,r=!1,a=!1;const o=new Zi,l=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const d=u.length!==0||p||s!==0||r;return r=p,s=u.length,d},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,p){n=h(u,p,0)},this.setState=function(u,p,d){const _=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!r||_===null||_.length===0||a&&!g)a?h(null):f();else{const y=a?0:s,C=y*4;let S=m.clippingState||null;c.value=S,S=h(_,p,C,d);for(let A=0;A!==C;++A)S[A]=n[A];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=y}};function f(){c.value!==n&&(c.value=n,c.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function h(u,p,d,_){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=c.value,_!==!0||g===null){const m=d+M*4,y=p.matrixWorldInverse;l.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let C=0,S=d;C!==M;++C,S+=4)o.copy(u[C]).applyMatrix4(y,l),o.normal.toArray(g,S),g[S+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}const Ui=4,yh=[.125,.215,.35,.446,.526,.582],ji=20,zx=256,or=new io,bh=new lt;let Jo=null,Qo=0,jo=0,el=!1;const Gx=new G;class Eh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,s=.1,r=100,a={}){const{size:o=256,position:l=Gx}=a;Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,r,c,l),n>0&&this._blur(c,0,0,n),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ah(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Jo,Qo,jo),this._renderer.xr.enabled=el,e.scissorTest=!1,Is(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ls||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jo=this._renderer.getRenderTarget(),Qo=this._renderer.getActiveCubeFace(),jo=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=n||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:en,minFilter:en,generateMipmaps:!1,type:xi,format:Rn,colorSpace:ka,depthBuffer:!1},r=Th(e,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(e,n,s);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Hx(a)),this._blurMaterial=Wx(a,e,n),this._ggxMaterial=Vx(a,e,n)}return r}_compileMaterial(e){const n=new ye(new Kt,e);this._renderer.compile(n,or)}_sceneToCubeUV(e,n,s,r,a){const c=new Sn(90,1,n,s),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(bh),u.toneMapping=Qn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ye(new pt,new Ns({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let m=!1;const y=e.background;y?y.isColor&&(g.color.copy(y),e.background=null,m=!0):(g.color.copy(bh),m=!0);for(let C=0;C<6;C++){const S=C%3;S===0?(c.up.set(0,f[C],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x+h[C],a.y,a.z)):S===1?(c.up.set(0,0,f[C]),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y+h[C],a.z)):(c.up.set(0,f[C],0),c.position.set(a.x,a.y,a.z),c.lookAt(a.x,a.y,a.z+h[C]));const A=this._cubeSize;Is(r,S*A,C>2?A:0,A,A),u.setRenderTarget(r),m&&u.render(M,c),u.render(e,c)}u.toneMapping=d,u.autoClear=p,e.background=y}_textureToCubeUV(e,n){const s=this._renderer,r=e.mapping===ls||e.mapping===Ys;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ah()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());const a=r?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=a;const l=a.uniforms;l.envMap.value=e;const c=this._cubeSize;Is(n,0,0,3*c,2*c),s.setRenderTarget(n),s.render(o,or)}_applyPMREM(e){const n=this._renderer,s=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);n.autoClear=s}_applyGGXFilter(e,n,s){const r=this._renderer,a=this._pingPongRenderTarget,o=this._ggxMaterial,l=this._lodMeshes[s];l.material=o;const c=o.uniforms,f=s/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),u=Math.sqrt(f*f-h*h),p=0+f*1.25,d=u*p,{_lodMax:_}=this,M=this._sizeLods[s],g=3*M*(s>_-Ui?s-_+Ui:0),m=4*(this._cubeSize-M);c.envMap.value=e.texture,c.roughness.value=d,c.mipInt.value=_-n,Is(a,g,m,3*M,2*M),r.setRenderTarget(a),r.render(l,or),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=_-s,Is(e,g,m,3*M,2*M),r.setRenderTarget(e),r.render(l,or)}_blur(e,n,s,r,a){const o=this._pingPongRenderTarget;this._halfBlur(e,o,n,s,r,"latitudinal",a),this._halfBlur(o,e,s,s,r,"longitudinal",a)}_halfBlur(e,n,s,r,a,o,l){const c=this._renderer,f=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&ft("blur direction must be either latitudinal or longitudinal!");const h=3,u=this._lodMeshes[r];u.material=f;const p=f.uniforms,d=this._sizeLods[s]-1,_=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ji-1),M=a/_,g=isFinite(a)?1+Math.floor(h*M):ji;g>ji&&Ke(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ji}`);const m=[];let y=0;for(let P=0;P<ji;++P){const x=P/M,R=Math.exp(-x*x/2);m.push(R),P===0?y+=R:P<g&&(y+=2*R)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=o==="latitudinal",l&&(p.poleAxis.value=l);const{_lodMax:C}=this;p.dTheta.value=_,p.mipInt.value=C-s;const S=this._sizeLods[r],A=3*S*(r>C-Ui?r-C+Ui:0),E=4*(this._cubeSize-S);Is(n,A,E,3*S,2*S),c.setRenderTarget(n),c.render(u,or)}}function Hx(i){const e=[],n=[],s=[];let r=i;const a=i-Ui+1+yh.length;for(let o=0;o<a;o++){const l=Math.pow(2,r);e.push(l);let c=1/l;o>i-Ui?c=yh[o-i+Ui-1]:o===0&&(c=0),n.push(c);const f=1/(l-2),h=-f,u=1+f,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,_=6,M=3,g=2,m=1,y=new Float32Array(M*_*d),C=new Float32Array(g*_*d),S=new Float32Array(m*_*d);for(let E=0;E<d;E++){const P=E%3*2/3-1,x=E>2?0:-1,R=[P,x,0,P+2/3,x,0,P+2/3,x+1,0,P,x,0,P+2/3,x+1,0,P,x+1,0];y.set(R,M*_*E),C.set(p,g*_*E);const U=[E,E,E,E,E,E];S.set(U,m*_*E)}const A=new Kt;A.setAttribute("position",new bn(y,M)),A.setAttribute("uv",new bn(C,g)),A.setAttribute("faceIndex",new bn(S,m)),s.push(new ye(A,null)),r>Ui&&r--}return{lodMeshes:s,sizeLods:e,sigmas:n}}function Th(i,e,n){const s=new jn(i,e,n);return s.texture.mapping=eo,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Is(i,e,n,s,r){i.viewport.set(e,n,s,r),i.scissor.set(e,n,s,r)}function Vx(i,e,n){return new ti({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:zx,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:so(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Wx(i,e,n){const s=new Float32Array(ji),r=new G(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:so(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function wh(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:so(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ah(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function so(){return`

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
	`}class Ad extends jn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},r=[s,s,s,s,s,s];this.texture=new Md(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pt(5,5,5),a=new ti({name:"CubemapFromEquirect",uniforms:Ks(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:fn,blending:pi});a.uniforms.tEquirect.value=n;const o=new ye(r,a),l=n.minFilter;return n.minFilter===es&&(n.minFilter=en),new Kg(1,10,this).update(e,o),n.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,s=!0,r=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,s,r);e.setRenderTarget(a)}}function Xx(i){let e=new WeakMap,n=new WeakMap,s=null;function r(p,d=!1){return p==null?null:d?o(p):a(p)}function a(p){if(p&&p.isTexture){const d=p.mapping;if(d===So||d===yo)if(e.has(p)){const _=e.get(p).texture;return l(_,p.mapping)}else{const _=p.image;if(_&&_.height>0){const M=new Ad(_.height);return M.fromEquirectangularTexture(i,p),e.set(p,M),p.addEventListener("dispose",f),l(M.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture){const d=p.mapping,_=d===So||d===yo,M=d===ls||d===Ys;if(_||M){let g=n.get(p);const m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return s===null&&(s=new Eh(i)),g=_?s.fromEquirectangular(p,g):s.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,n.set(p,g),g.texture;if(g!==void 0)return g.texture;{const y=p.image;return _&&y&&y.height>0||M&&y&&c(y)?(s===null&&(s=new Eh(i)),g=_?s.fromEquirectangular(p):s.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,n.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function l(p,d){return d===So?p.mapping=ls:d===yo&&(p.mapping=Ys),p}function c(p){let d=0;const _=6;for(let M=0;M<_;M++)p[M]!==void 0&&d++;return d===_}function f(p){const d=p.target;d.removeEventListener("dispose",f);const _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(p){const d=p.target;d.removeEventListener("dispose",h);const _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function u(){e=new WeakMap,n=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:r,dispose:u}}function qx(i){const e={};function n(s){if(e[s]!==void 0)return e[s];const r=i.getExtension(s);return e[s]=r,r}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const r=n(s);return r===null&&Vs("WebGLRenderer: "+s+" extension not supported."),r}}}function Yx(i,e,n,s){const r={},a=new WeakMap;function o(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete r[p.id];const d=a.get(p);d&&(e.remove(d),a.delete(p)),s.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function l(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,n.memory.geometries++),p}function c(u){const p=u.attributes;for(const d in p)e.update(p[d],i.ARRAY_BUFFER)}function f(u){const p=[],d=u.index,_=u.attributes.position;let M=0;if(_===void 0)return;if(d!==null){const y=d.array;M=d.version;for(let C=0,S=y.length;C<S;C+=3){const A=y[C+0],E=y[C+1],P=y[C+2];p.push(A,E,E,P,P,A)}}else{const y=_.array;M=_.version;for(let C=0,S=y.length/3-1;C<S;C+=3){const A=C+0,E=C+1,P=C+2;p.push(A,E,E,P,P,A)}}const g=new(_.count>=65535?_d:gd)(p,1);g.version=M;const m=a.get(u);m&&e.remove(m),a.set(u,g)}function h(u){const p=a.get(u);if(p){const d=u.index;d!==null&&p.version<d.version&&f(u)}else f(u);return a.get(u)}return{get:l,update:c,getWireframeAttribute:h}}function $x(i,e,n){let s;function r(u){s=u}let a,o;function l(u){a=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(s,p,a,u*o),n.update(p,s,1)}function f(u,p,d){d!==0&&(i.drawElementsInstanced(s,p,a,u*o,d),n.update(p,s,d))}function h(u,p,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,p,0,a,u,0,d);let M=0;for(let g=0;g<d;g++)M+=p[g];n.update(M,s,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=f,this.renderMultiDraw=h}function Kx(i){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(a,o,l){switch(n.calls++,o){case i.TRIANGLES:n.triangles+=l*(a/3);break;case i.LINES:n.lines+=l*(a/2);break;case i.LINE_STRIP:n.lines+=l*(a-1);break;case i.LINE_LOOP:n.lines+=l*a;break;case i.POINTS:n.points+=l*a;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:s}}function Zx(i,e,n){const s=new WeakMap,r=new Dt;function a(o,l,c){const f=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0;let p=s.get(l);if(p===void 0||p.count!==u){let R=function(){P.dispose(),s.delete(l),l.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();const d=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let C=0;d===!0&&(C=1),_===!0&&(C=2),M===!0&&(C=3);let S=l.attributes.position.count*C,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*A*4*u),P=new pd(E,S,A,u);P.type=$n,P.needsUpdate=!0;const x=C*4;for(let U=0;U<u;U++){const N=g[U],z=m[U],se=y[U],oe=S*A*4*U;for(let Y=0;Y<N.count;Y++){const Q=Y*x;d===!0&&(r.fromBufferAttribute(N,Y),E[oe+Q+0]=r.x,E[oe+Q+1]=r.y,E[oe+Q+2]=r.z,E[oe+Q+3]=0),_===!0&&(r.fromBufferAttribute(z,Y),E[oe+Q+4]=r.x,E[oe+Q+5]=r.y,E[oe+Q+6]=r.z,E[oe+Q+7]=0),M===!0&&(r.fromBufferAttribute(se,Y),E[oe+Q+8]=r.x,E[oe+Q+9]=r.y,E[oe+Q+10]=r.z,E[oe+Q+11]=se.itemSize===4?r.w:1)}}p={count:u,texture:P,size:new Ze(S,A)},s.set(l,p),l.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,n);else{let d=0;for(let M=0;M<f.length;M++)d+=f[M];const _=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",f)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,n),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Jx(i,e,n,s,r){let a=new WeakMap;function o(f){const h=r.render.frame,u=f.geometry,p=e.get(f,u);if(a.get(p)!==h&&(e.update(p),a.set(p,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",c)===!1&&f.addEventListener("dispose",c),a.get(f)!==h&&(n.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&n.update(f.instanceColor,i.ARRAY_BUFFER),a.set(f,h))),f.isSkinnedMesh){const d=f.skeleton;a.get(d)!==h&&(d.update(),a.set(d,h))}return p}function l(){a=new WeakMap}function c(f){const h=f.target;h.removeEventListener("dispose",c),s.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:o,dispose:l}}const Qx={[Qu]:"LINEAR_TONE_MAPPING",[ju]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[td]:"ACES_FILMIC_TONE_MAPPING",[id]:"AGX_TONE_MAPPING",[sd]:"NEUTRAL_TONE_MAPPING",[nd]:"CUSTOM_TONE_MAPPING"};function jx(i,e,n,s,r,a){const o=new jn(e,n,{type:i,depthBuffer:r,stencilBuffer:a,samples:s?4:0,depthTexture:r?new $s(e,n):void 0}),l=new jn(e,n,{type:xi,depthBuffer:!1,stencilBuffer:!1}),c=new Kt;c.setAttribute("position",new Rt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Rt([0,2,0,0,2,0],2));const f=new Og({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ye(c,f),u=new io(-1,1,1,-1,0,1);let p=null,d=null,_=!1,M,g=null,m=[],y=!1;this.setSize=function(C,S){o.setSize(C,S),l.setSize(C,S);for(let A=0;A<m.length;A++){const E=m[A];E.setSize&&E.setSize(C,S)}},this.setEffects=function(C){m=C,y=m.length>0&&m[0].isRenderPass===!0;const S=o.width,A=o.height;for(let E=0;E<m.length;E++){const P=m[E];P.setSize&&P.setSize(S,A)}},this.begin=function(C,S){if(_||C.toneMapping===Qn&&m.length===0)return!1;if(g=S,S!==null){const A=S.width,E=S.height;(o.width!==A||o.height!==E)&&this.setSize(A,E)}return y===!1&&C.setRenderTarget(o),M=C.toneMapping,C.toneMapping=Qn,!0},this.hasRenderPass=function(){return y},this.end=function(C,S){C.toneMapping=M,_=!0;let A=o,E=l;for(let P=0;P<m.length;P++){const x=m[P];if(x.enabled!==!1&&(x.render(C,E,A,S),x.needsSwap!==!1)){const R=A;A=E,E=R}}if(p!==C.outputColorSpace||d!==C.toneMapping){p=C.outputColorSpace,d=C.toneMapping,f.defines={},ht.getTransfer(p)===vt&&(f.defines.SRGB_TRANSFER="");const P=Qx[d];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=A.texture,C.setRenderTarget(g),C.render(h,u),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),l.dispose(),c.dispose(),f.dispose()}}const Cd=new Yt,oc=new $s(1,1),Rd=new pd,Pd=new ug,Dd=new Md,Ch=[],Rh=[],Ph=new Float32Array(16),Dh=new Float32Array(9),Fh=new Float32Array(4);function Js(i,e,n){const s=i[0];if(s<=0||s>0)return i;const r=e*n;let a=Ch[r];if(a===void 0&&(a=new Float32Array(r),Ch[r]=a),e!==0){s.toArray(a,0);for(let o=1,l=0;o!==e;++o)l+=n,i[o].toArray(a,l)}return a}function zt(i,e){if(i.length!==e.length)return!1;for(let n=0,s=i.length;n<s;n++)if(i[n]!==e[n])return!1;return!0}function Gt(i,e){for(let n=0,s=e.length;n<s;n++)i[n]=e[n]}function ro(i,e){let n=Rh[e];n===void 0&&(n=new Int32Array(e),Rh[e]=n);for(let s=0;s!==e;++s)n[s]=i.allocateTextureUnit();return n}function eM(i,e){const n=this.cache;n[0]!==e&&(i.uniform1f(this.addr,e),n[0]=e)}function tM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;i.uniform2fv(this.addr,e),Gt(n,e)}}function nM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;i.uniform3fv(this.addr,e),Gt(n,e)}}function iM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;i.uniform4fv(this.addr,e),Gt(n,e)}}function sM(i,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(n,e)}else{if(zt(n,s))return;Fh.set(s),i.uniformMatrix2fv(this.addr,!1,Fh),Gt(n,s)}}function rM(i,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(n,e)}else{if(zt(n,s))return;Dh.set(s),i.uniformMatrix3fv(this.addr,!1,Dh),Gt(n,s)}}function aM(i,e){const n=this.cache,s=e.elements;if(s===void 0){if(zt(n,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(n,e)}else{if(zt(n,s))return;Ph.set(s),i.uniformMatrix4fv(this.addr,!1,Ph),Gt(n,s)}}function oM(i,e){const n=this.cache;n[0]!==e&&(i.uniform1i(this.addr,e),n[0]=e)}function lM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;i.uniform2iv(this.addr,e),Gt(n,e)}}function cM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;i.uniform3iv(this.addr,e),Gt(n,e)}}function fM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;i.uniform4iv(this.addr,e),Gt(n,e)}}function hM(i,e){const n=this.cache;n[0]!==e&&(i.uniform1ui(this.addr,e),n[0]=e)}function uM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;i.uniform2uiv(this.addr,e),Gt(n,e)}}function dM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;i.uniform3uiv(this.addr,e),Gt(n,e)}}function pM(i,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;i.uniform4uiv(this.addr,e),Gt(n,e)}}function mM(i,e,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(i.uniform1i(this.addr,r),s[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(oc.compareFunction=n.isReversedDepthBuffer()?kc:Bc,a=oc):a=Cd,n.setTexture2D(e||a,r)}function gM(i,e,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(i.uniform1i(this.addr,r),s[0]=r),n.setTexture3D(e||Pd,r)}function _M(i,e,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(i.uniform1i(this.addr,r),s[0]=r),n.setTextureCube(e||Dd,r)}function vM(i,e,n){const s=this.cache,r=n.allocateTextureUnit();s[0]!==r&&(i.uniform1i(this.addr,r),s[0]=r),n.setTexture2DArray(e||Rd,r)}function xM(i){switch(i){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return aM;case 5124:case 35670:return oM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return fM;case 5125:return hM;case 36294:return uM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return vM}}function MM(i,e){i.uniform1fv(this.addr,e)}function SM(i,e){const n=Js(e,this.size,2);i.uniform2fv(this.addr,n)}function yM(i,e){const n=Js(e,this.size,3);i.uniform3fv(this.addr,n)}function bM(i,e){const n=Js(e,this.size,4);i.uniform4fv(this.addr,n)}function EM(i,e){const n=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,n)}function TM(i,e){const n=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,n)}function wM(i,e){const n=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,n)}function AM(i,e){i.uniform1iv(this.addr,e)}function CM(i,e){i.uniform2iv(this.addr,e)}function RM(i,e){i.uniform3iv(this.addr,e)}function PM(i,e){i.uniform4iv(this.addr,e)}function DM(i,e){i.uniform1uiv(this.addr,e)}function FM(i,e){i.uniform2uiv(this.addr,e)}function LM(i,e){i.uniform3uiv(this.addr,e)}function IM(i,e){i.uniform4uiv(this.addr,e)}function UM(i,e,n){const s=this.cache,r=e.length,a=ro(n,r);zt(s,a)||(i.uniform1iv(this.addr,a),Gt(s,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=oc:o=Cd;for(let l=0;l!==r;++l)n.setTexture2D(e[l]||o,a[l])}function NM(i,e,n){const s=this.cache,r=e.length,a=ro(n,r);zt(s,a)||(i.uniform1iv(this.addr,a),Gt(s,a));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Pd,a[o])}function OM(i,e,n){const s=this.cache,r=e.length,a=ro(n,r);zt(s,a)||(i.uniform1iv(this.addr,a),Gt(s,a));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||Dd,a[o])}function BM(i,e,n){const s=this.cache,r=e.length,a=ro(n,r);zt(s,a)||(i.uniform1iv(this.addr,a),Gt(s,a));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Rd,a[o])}function kM(i){switch(i){case 5126:return MM;case 35664:return SM;case 35665:return yM;case 35666:return bM;case 35674:return EM;case 35675:return TM;case 35676:return wM;case 5124:case 35670:return AM;case 35667:case 35671:return CM;case 35668:case 35672:return RM;case 35669:case 35673:return PM;case 5125:return DM;case 36294:return FM;case 36295:return LM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return BM}}class zM{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.setValue=xM(n.type)}}class GM{constructor(e,n,s){this.id=e,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=kM(n.type)}}class HM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,s){const r=this.seq;for(let a=0,o=r.length;a!==o;++a){const l=r[a];l.setValue(e,n[l.id],s)}}}const tl=/(\w+)(\])?(\[|\.)?/g;function Lh(i,e){i.seq.push(e),i.map[e.id]=e}function VM(i,e,n){const s=i.name,r=s.length;for(tl.lastIndex=0;;){const a=tl.exec(s),o=tl.lastIndex;let l=a[1];const c=a[2]==="]",f=a[3];if(c&&(l=l|0),f===void 0||f==="["&&o+2===r){Lh(n,f===void 0?new zM(l,i,e):new GM(l,i,e));break}else{let u=n.map[l];u===void 0&&(u=new HM(l),Lh(n,u)),n=u}}}class Aa{constructor(e,n){this.seq=[],this.map={};const s=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const l=e.getActiveUniform(n,o),c=e.getUniformLocation(n,l.name);VM(l,c,this)}const r=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):a.push(o);r.length>0&&(this.seq=r.concat(a))}setValue(e,n,s,r){const a=this.map[n];a!==void 0&&a.setValue(e,s,r)}setOptional(e,n,s){const r=n[s];r!==void 0&&this.setValue(e,s,r)}static upload(e,n,s,r){for(let a=0,o=n.length;a!==o;++a){const l=n[a],c=s[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,n){const s=[];for(let r=0,a=e.length;r!==a;++r){const o=e[r];o.id in n&&s.push(o)}return s}}function Ih(i,e,n){const s=i.createShader(e);return i.shaderSource(s,n),i.compileShader(s),s}const WM=37297;let XM=0;function qM(i,e){const n=i.split(`
`),s=[],r=Math.max(e-6,0),a=Math.min(e+6,n.length);for(let o=r;o<a;o++){const l=o+1;s.push(`${l===e?">":" "} ${l}: ${n[o]}`)}return s.join(`
`)}const Uh=new Je;function YM(i){ht._getMatrix(Uh,ht.workingColorSpace,i);const e=`mat3( ${Uh.elements.map(n=>n.toFixed(4))} )`;switch(ht.getTransfer(i)){case za:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nh(i,e,n){const s=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(s&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const l=parseInt(o[1]);return n.toUpperCase()+`

`+a+`

`+qM(i.getShaderSource(e),l)}else return a}function $M(i,e){const n=YM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const KM={[Qu]:"Linear",[ju]:"Reinhard",[ed]:"Cineon",[td]:"ACESFilmic",[id]:"AgX",[sd]:"Neutral",[nd]:"Custom"};function ZM(i,e){const n=KM[e];return n===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const xa=new G;function JM(){ht.getLuminanceCoefficients(xa);const i=xa.x.toFixed(4),e=xa.y.toFixed(4),n=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function jM(i){const e=[];for(const n in i){const s=i[n];s!==!1&&e.push("#define "+n+" "+s)}return e.join(`
`)}function eS(i,e){const n={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<s;r++){const a=i.getActiveAttrib(e,r),o=a.name;let l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),n[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:l}}return n}function mr(i){return i!==""}function Oh(i,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tS=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(i){return i.replace(tS,iS)}const nS=new Map;function iS(i,e){let n=st[e];if(n===void 0){const s=nS.get(e);if(s!==void 0)n=st[s],Ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return lc(n)}const sS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(sS,rS)}function rS(i,e,n,s){let r="";for(let a=parseInt(e);a<parseInt(n);a++)r+=s.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function zh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const aS={[ya]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function oS(i){return aS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const lS={[ls]:"ENVMAP_TYPE_CUBE",[Ys]:"ENVMAP_TYPE_CUBE",[eo]:"ENVMAP_TYPE_CUBE_UV"};function cS(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":lS[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const fS={[Ys]:"ENVMAP_MODE_REFRACTION"};function hS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const uS={[Dc]:"ENVMAP_BLENDING_MULTIPLY",[Xm]:"ENVMAP_BLENDING_MIX",[qm]:"ENVMAP_BLENDING_ADD"};function dS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uS[i.combine]||"ENVMAP_BLENDING_NONE"}function pS(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:s,maxMip:n}}function mS(i,e,n,s){const r=i.getContext(),a=n.defines;let o=n.vertexShader,l=n.fragmentShader;const c=oS(n),f=cS(n),h=hS(n),u=dS(n),p=pS(n),d=QM(n),_=jM(a),M=r.createProgram();let g,m,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(mr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(g=[zh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[zh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qn?"#define TONE_MAPPING":"",n.toneMapping!==Qn?st.tonemapping_pars_fragment:"",n.toneMapping!==Qn?ZM("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,$M("linearToOutputTexel",n.outputColorSpace),JM(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(mr).join(`
`)),o=lc(o),o=Oh(o,n),o=Bh(o,n),l=lc(l),l=Oh(l,n),l=Bh(l,n),o=kh(o),l=kh(l),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",n.glslVersion===Wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const C=y+g+o,S=y+m+l,A=Ih(r,r.VERTEX_SHADER,C),E=Ih(r,r.FRAGMENT_SHADER,S);r.attachShader(M,A),r.attachShader(M,E),n.index0AttributeName!==void 0?r.bindAttribLocation(M,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function P(N){if(i.debug.checkShaderErrors){const z=r.getProgramInfoLog(M)||"",se=r.getShaderInfoLog(A)||"",oe=r.getShaderInfoLog(E)||"",Y=z.trim(),Q=se.trim(),$=oe.trim();let re=!0,pe=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(re=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,M,A,E);else{const Se=Nh(r,A,"vertex"),xe=Nh(r,E,"fragment");ft("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Y+`
`+Se+`
`+xe)}else Y!==""?Ke("WebGLProgram: Program Info Log:",Y):(Q===""||$==="")&&(pe=!1);pe&&(N.diagnostics={runnable:re,programLog:Y,vertexShader:{log:Q,prefix:g},fragmentShader:{log:$,prefix:m}})}r.deleteShader(A),r.deleteShader(E),x=new Aa(r,M),R=eS(r,M)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let R;this.getAttributes=function(){return R===void 0&&P(this),R};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(M,WM)),U},this.destroy=function(){s.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=XM++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=E,this}let gS=0;class _S{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,s){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let s=n.get(e);return s===void 0&&(s=new Set,n.set(e,s)),s}_getShaderStage(e){const n=this.shaderCache;let s=n.get(e);return s===void 0&&(s=new vS(e),n.set(e,s)),s}}class vS{constructor(e){this.id=gS++,this.code=e,this.usedTimes=0}}function xS(i){return i===cs||i===Oa||i===Ba}function MS(i,e,n,s,r,a){const o=new Gc,l=new _S,c=new Set,f=[],h=new Map,u=s.logarithmicDepthBuffer;let p=s.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function M(x,R,U,N,z,se){const oe=N.fog,Y=z.geometry,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,re=e.get(x.envMap||Q,$),pe=re&&re.mapping===eo?re.image.height:null,Se=d[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&Ke("WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const xe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=xe!==void 0?xe.length:0;let rt=0;Y.morphAttributes.position!==void 0&&(rt=1),Y.morphAttributes.normal!==void 0&&(rt=2),Y.morphAttributes.color!==void 0&&(rt=3);let _t,it,ce,j;if(Se){const Ge=Wn[Se];_t=Ge.vertexShader,it=Ge.fragmentShader}else{_t=x.vertexShader,it=x.fragmentShader;const Ge=l.getVertexShaderStage(x),Ft=l.getFragmentShaderStage(x);l.update(x,Ge,Ft),ce=Ge.id,j=Ft.id}const ae=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),we=z.isInstancedMesh===!0,Oe=z.isBatchedMesh===!0,D=!!x.map,L=!!x.matcap,q=!!re,F=!!x.aoMap,I=!!x.lightMap,O=!!x.bumpMap&&x.wireframe===!1,H=!!x.normalMap,te=!!x.displacementMap,ne=!!x.emissiveMap,X=!!x.metalnessMap,fe=!!x.roughnessMap,w=x.anisotropy>0,_e=x.clearcoat>0,me=x.dispersion>0,T=x.iridescence>0,v=x.sheen>0,B=x.transmission>0,W=w&&!!x.anisotropyMap,ee=_e&&!!x.clearcoatMap,ge=_e&&!!x.clearcoatNormalMap,Me=_e&&!!x.clearcoatRoughnessMap,le=T&&!!x.iridescenceMap,he=T&&!!x.iridescenceThicknessMap,ve=v&&!!x.sheenColorMap,Be=v&&!!x.sheenRoughnessMap,Ae=!!x.specularMap,be=!!x.specularColorMap,Ye=!!x.specularIntensityMap,$e=B&&!!x.transmissionMap,Qe=B&&!!x.thicknessMap,k=!!x.gradientMap,Te=!!x.alphaMap,ue=x.alphaTest>0,Ce=!!x.alphaHash,Ne=!!x.extensions;let de=Qn;x.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(de=i.toneMapping);const Ve={shaderID:Se,shaderType:x.type,shaderName:x.name,vertexShader:_t,fragmentShader:it,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:j,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&z._colorsTexture!==null,instancing:we,instancingColor:we&&z.instanceColor!==null,instancingMorph:we&&z.morphTexture!==null,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:D,matcap:L,envMap:q,envMapMode:q&&re.mapping,envMapCubeUVHeight:pe,aoMap:F,lightMap:I,bumpMap:O,normalMap:H,displacementMap:te,emissiveMap:ne,normalMapObjectSpace:H&&x.normalMapType===Km,normalMapTangentSpace:H&&x.normalMapType===nc,packedNormalMap:H&&x.normalMapType===nc&&xS(x.normalMap.format),metalnessMap:X,roughnessMap:fe,anisotropy:w,anisotropyMap:W,clearcoat:_e,clearcoatMap:ee,clearcoatNormalMap:ge,clearcoatRoughnessMap:Me,dispersion:me,iridescence:T,iridescenceMap:le,iridescenceThicknessMap:he,sheen:v,sheenColorMap:ve,sheenRoughnessMap:Be,specularMap:Ae,specularColorMap:be,specularIntensityMap:Ye,transmission:B,transmissionMap:$e,thicknessMap:Qe,gradientMap:k,opaque:x.transparent===!1&&x.blending===Hs&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:ue,alphaHash:Ce,combine:x.combine,mapUv:D&&_(x.map.channel),aoMapUv:F&&_(x.aoMap.channel),lightMapUv:I&&_(x.lightMap.channel),bumpMapUv:O&&_(x.bumpMap.channel),normalMapUv:H&&_(x.normalMap.channel),displacementMapUv:te&&_(x.displacementMap.channel),emissiveMapUv:ne&&_(x.emissiveMap.channel),metalnessMapUv:X&&_(x.metalnessMap.channel),roughnessMapUv:fe&&_(x.roughnessMap.channel),anisotropyMapUv:W&&_(x.anisotropyMap.channel),clearcoatMapUv:ee&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Be&&_(x.sheenRoughnessMap.channel),specularMapUv:Ae&&_(x.specularMap.channel),specularColorMapUv:be&&_(x.specularColorMap.channel),specularIntensityMapUv:Ye&&_(x.specularIntensityMap.channel),transmissionMapUv:$e&&_(x.transmissionMap.channel),thicknessMapUv:Qe&&_(x.thicknessMap.channel),alphaMapUv:Te&&_(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(H||w),vertexNormals:!!Y.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Y.attributes.uv&&(D||Te),fog:!!oe,useFog:x.fog===!0,fogExp2:!!oe&&oe.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Y.attributes.normal===void 0&&H===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:rt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:se.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:D&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===vt,decodeVideoTextureEmissive:ne&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Cn,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function g(x){const R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)R.push(U),R.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(R,x),y(R,x),R.push(i.outputColorSpace)),R.push(x.customProgramCacheKey),R.join()}function m(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapCubeUVHeight),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.morphAttributeCount),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbes),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function y(x,R){o.disableAll(),R.instancing&&o.enable(0),R.instancingColor&&o.enable(1),R.instancingMorph&&o.enable(2),R.matcap&&o.enable(3),R.envMap&&o.enable(4),R.normalMapObjectSpace&&o.enable(5),R.normalMapTangentSpace&&o.enable(6),R.clearcoat&&o.enable(7),R.iridescence&&o.enable(8),R.alphaTest&&o.enable(9),R.vertexColors&&o.enable(10),R.vertexAlphas&&o.enable(11),R.vertexUv1s&&o.enable(12),R.vertexUv2s&&o.enable(13),R.vertexUv3s&&o.enable(14),R.vertexTangents&&o.enable(15),R.anisotropy&&o.enable(16),R.alphaHash&&o.enable(17),R.batching&&o.enable(18),R.dispersion&&o.enable(19),R.batchingColor&&o.enable(20),R.gradientMap&&o.enable(21),R.packedNormalMap&&o.enable(22),R.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.reversedDepthBuffer&&o.enable(4),R.skinning&&o.enable(5),R.morphTargets&&o.enable(6),R.morphNormals&&o.enable(7),R.morphColors&&o.enable(8),R.premultipliedAlpha&&o.enable(9),R.shadowMapEnabled&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.decodeVideoTextureEmissive&&o.enable(20),R.alphaToCoverage&&o.enable(21),R.numLightProbeGrids>0&&o.enable(22),R.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function C(x){const R=d[x.type];let U;if(R){const N=Wn[R];U=Ig.clone(N.uniforms)}else U=x.uniforms;return U}function S(x,R){let U=h.get(R);return U!==void 0?++U.usedTimes:(U=new mS(i,R,x,r),f.push(U),h.set(R,U)),U}function A(x){if(--x.usedTimes===0){const R=f.indexOf(x);f[R]=f[f.length-1],f.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){l.remove(x)}function P(){l.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:C,acquireProgram:S,releaseProgram:A,releaseShaderCache:E,programs:f,dispose:P}}function SS(){let i=new WeakMap;function e(o){return i.has(o)}function n(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function s(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function a(){i=new WeakMap}return{has:e,get:n,remove:s,update:r,dispose:a}}function yS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hh(){const i=[];let e=0;const n=[],s=[],r=[];function a(){e=0,n.length=0,s.length=0,r.length=0}function o(p){let d=0;return p.isInstancedMesh&&(d+=2),p.isSkinnedMesh&&(d+=1),d}function l(p,d,_,M,g,m){let y=i[e];return y===void 0?(y={id:p.id,object:p,geometry:d,material:_,materialVariant:o(p),groupOrder:M,renderOrder:p.renderOrder,z:g,group:m},i[e]=y):(y.id=p.id,y.object=p,y.geometry=d,y.material=_,y.materialVariant=o(p),y.groupOrder=M,y.renderOrder=p.renderOrder,y.z=g,y.group=m),e++,y}function c(p,d,_,M,g,m){const y=l(p,d,_,M,g,m);_.transmission>0?s.push(y):_.transparent===!0?r.push(y):n.push(y)}function f(p,d,_,M,g,m){const y=l(p,d,_,M,g,m);_.transmission>0?s.unshift(y):_.transparent===!0?r.unshift(y):n.unshift(y)}function h(p,d,_){n.length>1&&n.sort(p||yS),s.length>1&&s.sort(d||Gh),r.length>1&&r.sort(d||Gh),_&&(n.reverse(),s.reverse(),r.reverse())}function u(){for(let p=e,d=i.length;p<d;p++){const _=i[p];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:s,transparent:r,init:a,push:c,unshift:f,finish:u,sort:h}}function bS(){let i=new WeakMap;function e(s,r){const a=i.get(s);let o;return a===void 0?(o=new Hh,i.set(s,[o])):r>=a.length?(o=new Hh,a.push(o)):o=a[r],o}function n(){i=new WeakMap}return{get:e,dispose:n}}function ES(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new lt};break;case"SpotLight":n={position:new G,direction:new G,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":n={color:new lt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=n,n}}}function TS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=n,n}}}let wS=0;function AS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CS(i){const e=new ES,n=TS(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)s.probe.push(new G);const r=new G,a=new At,o=new At;function l(f){let h=0,u=0,p=0;for(let R=0;R<9;R++)s.probe[R].set(0,0,0);let d=0,_=0,M=0,g=0,m=0,y=0,C=0,S=0,A=0,E=0,P=0;f.sort(AS);for(let R=0,U=f.length;R<U;R++){const N=f[R],z=N.color,se=N.intensity,oe=N.distance;let Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===cs?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=z.r*se,u+=z.g*se,p+=z.b*se;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)s.probe[Q].addScaledVector(N.sh.coefficients[Q],se);P++}else if(N.isDirectionalLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const $=N.shadow,re=n.get(N);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,s.directionalShadow[d]=re,s.directionalShadowMap[d]=Y,s.directionalShadowMatrix[d]=N.shadow.matrix,y++}s.directional[d]=Q,d++}else if(N.isSpotLight){const Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(z).multiplyScalar(se),Q.distance=oe,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,s.spot[M]=Q;const $=N.shadow;if(N.map&&(s.spotLightMap[A]=N.map,A++,$.updateMatrices(N),N.castShadow&&E++),s.spotLightMatrix[M]=$.matrix,N.castShadow){const re=n.get(N);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,s.spotShadow[M]=re,s.spotShadowMap[M]=Y,S++}M++}else if(N.isRectAreaLight){const Q=e.get(N);Q.color.copy(z).multiplyScalar(se),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),s.rectArea[g]=Q,g++}else if(N.isPointLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){const $=N.shadow,re=n.get(N);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,s.pointShadow[_]=re,s.pointShadowMap[_]=Y,s.pointShadowMatrix[_]=N.shadow.matrix,C++}s.point[_]=Q,_++}else if(N.isHemisphereLight){const Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(se),Q.groundColor.copy(N.groundColor).multiplyScalar(se),s.hemi[m]=Q,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=De.LTC_FLOAT_1,s.rectAreaLTC2=De.LTC_FLOAT_2):(s.rectAreaLTC1=De.LTC_HALF_1,s.rectAreaLTC2=De.LTC_HALF_2)),s.ambient[0]=h,s.ambient[1]=u,s.ambient[2]=p;const x=s.hash;(x.directionalLength!==d||x.pointLength!==_||x.spotLength!==M||x.rectAreaLength!==g||x.hemiLength!==m||x.numDirectionalShadows!==y||x.numPointShadows!==C||x.numSpotShadows!==S||x.numSpotMaps!==A||x.numLightProbes!==P)&&(s.directional.length=d,s.spot.length=M,s.rectArea.length=g,s.point.length=_,s.hemi.length=m,s.directionalShadow.length=y,s.directionalShadowMap.length=y,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=y,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=S+A-E,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=E,s.numLightProbes=P,x.directionalLength=d,x.pointLength=_,x.spotLength=M,x.rectAreaLength=g,x.hemiLength=m,x.numDirectionalShadows=y,x.numPointShadows=C,x.numSpotShadows=S,x.numSpotMaps=A,x.numLightProbes=P,s.version=wS++)}function c(f,h){let u=0,p=0,d=0,_=0,M=0;const g=h.matrixWorldInverse;for(let m=0,y=f.length;m<y;m++){const C=f[m];if(C.isDirectionalLight){const S=s.directional[u];S.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),u++}else if(C.isSpotLight){const S=s.spot[d];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(C.isRectAreaLight){const S=s.rectArea[_];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),o.identity(),a.copy(C.matrixWorld),a.premultiply(g),o.extractRotation(a),S.halfWidth.set(C.width*.5,0,0),S.halfHeight.set(0,C.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(C.isPointLight){const S=s.point[p];S.position.setFromMatrixPosition(C.matrixWorld),S.position.applyMatrix4(g),p++}else if(C.isHemisphereLight){const S=s.hemi[M];S.direction.setFromMatrixPosition(C.matrixWorld),S.direction.transformDirection(g),M++}}}return{setup:l,setupView:c,state:s}}function Vh(i){const e=new CS(i),n=[],s=[],r=[];function a(p){u.camera=p,n.length=0,s.length=0,r.length=0}function o(p){n.push(p)}function l(p){s.push(p)}function c(p){r.push(p)}function f(){e.setup(n)}function h(p){e.setupView(n,p)}const u={lightsArray:n,shadowsArray:s,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:f,setupLightsView:h,pushLight:o,pushShadow:l,pushLightProbeGrid:c}}function RS(i){let e=new WeakMap;function n(r,a=0){const o=e.get(r);let l;return o===void 0?(l=new Vh(i),e.set(r,[l])):a>=o.length?(l=new Vh(i),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:n,dispose:s}}const PS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,FS=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],LS=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Wh=new At,lr=new G,nl=new G;function IS(i,e,n){let s=new Vc;const r=new Ze,a=new Ze,o=new Dt,l=new Bg,c=new kg,f={},h=n.maxTextureSize,u={[ki]:fn,[fn]:ki,[Cn]:Cn},p=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:PS,fragmentShader:DS}),d=p.clone();d.defines.HORIZONTAL_PASS=1;const _=new Kt;_.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ye(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ya;let m=this.type;this.render=function(E,P,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Ju&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ya);const R=i.getRenderTarget(),U=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),z=i.state;z.setBlending(pi),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const se=m!==this.type;se&&P.traverse(function(oe){oe.material&&(Array.isArray(oe.material)?oe.material.forEach(Y=>Y.needsUpdate=!0):oe.material.needsUpdate=!0)});for(let oe=0,Y=E.length;oe<Y;oe++){const Q=E[oe],$=Q.shadow;if($===void 0){Ke("WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const re=$.getFrameExtents();r.multiply(re),a.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/re.x),r.x=a.x*re.x,$.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/re.y),r.y=a.y*re.y,$.mapSize.y=a.y));const pe=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=pe,$.map===null||se===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===dr){if(Q.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new jn(r.x,r.y,{format:cs,type:xi,minFilter:en,magFilter:en,generateMipmaps:!1}),$.map.texture.name=Q.name+".shadowMap",$.map.depthTexture=new $s(r.x,r.y,$n),$.map.depthTexture.name=Q.name+".shadowMapDepth",$.map.depthTexture.format=Mi,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=qt,$.map.depthTexture.magFilter=qt}else Q.isPointLight?($.map=new Ad(r.x),$.map.depthTexture=new Fg(r.x,ei)):($.map=new jn(r.x,r.y),$.map.depthTexture=new $s(r.x,r.y,ei)),$.map.depthTexture.name=Q.name+".shadowMap",$.map.depthTexture.format=Mi,this.type===ya?($.map.depthTexture.compareFunction=pe?kc:Bc,$.map.depthTexture.minFilter=en,$.map.depthTexture.magFilter=en):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=qt,$.map.depthTexture.magFilter=qt);$.camera.updateProjectionMatrix()}const Se=$.map.isWebGLCubeRenderTarget?6:1;for(let xe=0;xe<Se;xe++){if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,xe),i.clear();else{xe===0&&(i.setRenderTarget($.map),i.clear());const Ee=$.getViewport(xe);o.set(a.x*Ee.x,a.y*Ee.y,a.x*Ee.z,a.y*Ee.w),z.viewport(o)}if(Q.isPointLight){const Ee=$.camera,rt=$.matrix,_t=Q.distance||Ee.far;_t!==Ee.far&&(Ee.far=_t,Ee.updateProjectionMatrix()),lr.setFromMatrixPosition(Q.matrixWorld),Ee.position.copy(lr),nl.copy(Ee.position),nl.add(FS[xe]),Ee.up.copy(LS[xe]),Ee.lookAt(nl),Ee.updateMatrixWorld(),rt.makeTranslation(-lr.x,-lr.y,-lr.z),Wh.multiplyMatrices(Ee.projectionMatrix,Ee.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Wh,Ee.coordinateSystem,Ee.reversedDepth)}else $.updateMatrices(Q);s=$.getFrustum(),S(P,x,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===dr&&y($,x),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,U,N)};function y(E,P){const x=e.update(M);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new jn(r.x,r.y,{format:cs,type:xi})),p.uniforms.shadow_pass.value=E.map.depthTexture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(P,null,x,p,M,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(P,null,x,d,M,null)}function C(E,P,x,R){let U=null;const N=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)U=N;else if(U=x.isPointLight===!0?c:l,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){const z=U.uuid,se=P.uuid;let oe=f[z];oe===void 0&&(oe={},f[z]=oe);let Y=oe[se];Y===void 0&&(Y=U.clone(),oe[se]=Y,P.addEventListener("dispose",A)),U=Y}if(U.visible=P.visible,U.wireframe=P.wireframe,R===dr?U.side=P.shadowSide!==null?P.shadowSide:P.side:U.side=P.shadowSide!==null?P.shadowSide:u[P.side],U.alphaMap=P.alphaMap,U.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,U.map=P.map,U.clipShadows=P.clipShadows,U.clippingPlanes=P.clippingPlanes,U.clipIntersection=P.clipIntersection,U.displacementMap=P.displacementMap,U.displacementScale=P.displacementScale,U.displacementBias=P.displacementBias,U.wireframeLinewidth=P.wireframeLinewidth,U.linewidth=P.linewidth,x.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const z=i.properties.get(U);z.light=x}return U}function S(E,P,x,R,U){if(E.visible===!1)return;if(E.layers.test(P.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===dr)&&(!E.frustumCulled||s.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);const se=e.update(E),oe=E.material;if(Array.isArray(oe)){const Y=se.groups;for(let Q=0,$=Y.length;Q<$;Q++){const re=Y[Q],pe=oe[re.materialIndex];if(pe&&pe.visible){const Se=C(E,pe,R,U);E.onBeforeShadow(i,E,P,x,se,Se,re),i.renderBufferDirect(x,null,se,Se,E,re),E.onAfterShadow(i,E,P,x,se,Se,re)}}}else if(oe.visible){const Y=C(E,oe,R,U);E.onBeforeShadow(i,E,P,x,se,Y,null),i.renderBufferDirect(x,null,se,Y,E,null),E.onAfterShadow(i,E,P,x,se,Y,null)}}const z=E.children;for(let se=0,oe=z.length;se<oe;se++)S(z[se],P,x,R,U)}function A(E){E.target.removeEventListener("dispose",A);for(const x in f){const R=f[x],U=E.target.uuid;U in R&&(R[U].dispose(),delete R[U])}}}function US(i,e){function n(){let k=!1;const Te=new Dt;let ue=null;const Ce=new Dt(0,0,0,0);return{setMask:function(Ne){ue!==Ne&&!k&&(i.colorMask(Ne,Ne,Ne,Ne),ue=Ne)},setLocked:function(Ne){k=Ne},setClear:function(Ne,de,Ve,Ge,Ft){Ft===!0&&(Ne*=Ge,de*=Ge,Ve*=Ge),Te.set(Ne,de,Ve,Ge),Ce.equals(Te)===!1&&(i.clearColor(Ne,de,Ve,Ge),Ce.copy(Te))},reset:function(){k=!1,ue=null,Ce.set(-1,0,0,0)}}}function s(){let k=!1,Te=!1,ue=null,Ce=null,Ne=null;return{setReversed:function(de){if(Te!==de){const Ve=e.get("EXT_clip_control");de?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Te=de;const Ge=Ne;Ne=null,this.setClear(Ge)}},getReversed:function(){return Te},setTest:function(de){de?ae(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(de){ue!==de&&!k&&(i.depthMask(de),ue=de)},setFunc:function(de){if(Te&&(de=rg[de]),Ce!==de){switch(de){case vl:i.depthFunc(i.NEVER);break;case xl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case Sl:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case bl:i.depthFunc(i.GREATER);break;case El:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=de}},setLocked:function(de){k=de},setClear:function(de){Ne!==de&&(Ne=de,Te&&(de=1-de),i.clearDepth(de))},reset:function(){k=!1,ue=null,Ce=null,Ne=null,Te=!1}}}function r(){let k=!1,Te=null,ue=null,Ce=null,Ne=null,de=null,Ve=null,Ge=null,Ft=null;return{setTest:function(bt){k||(bt?ae(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(bt){Te!==bt&&!k&&(i.stencilMask(bt),Te=bt)},setFunc:function(bt,In,Un){(ue!==bt||Ce!==In||Ne!==Un)&&(i.stencilFunc(bt,In,Un),ue=bt,Ce=In,Ne=Un)},setOp:function(bt,In,Un){(de!==bt||Ve!==In||Ge!==Un)&&(i.stencilOp(bt,In,Un),de=bt,Ve=In,Ge=Un)},setLocked:function(bt){k=bt},setClear:function(bt){Ft!==bt&&(i.clearStencil(bt),Ft=bt)},reset:function(){k=!1,Te=null,ue=null,Ce=null,Ne=null,de=null,Ve=null,Ge=null,Ft=null}}}const a=new n,o=new s,l=new r,c=new WeakMap,f=new WeakMap;let h={},u={},p={},d=new WeakMap,_=[],M=null,g=!1,m=null,y=null,C=null,S=null,A=null,E=null,P=null,x=new lt(0,0,0),R=0,U=!1,N=null,z=null,se=null,oe=null,Y=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,re=0;const pe=i.getParameter(i.VERSION);pe.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(pe)[1]),$=re>=1):pe.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(pe)[1]),$=re>=2);let Se=null,xe={};const Ee=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),_t=new Dt().fromArray(Ee),it=new Dt().fromArray(rt);function ce(k,Te,ue,Ce){const Ne=new Uint8Array(4),de=i.createTexture();i.bindTexture(k,de),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<ue;Ve++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ne):i.texImage2D(Te+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ne);return de}const j={};j[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),o.setFunc(qs),O(!1),H(kf),ae(i.CULL_FACE),F(pi);function ae(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Pe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function we(k,Te){return p[k]!==Te?(i.bindFramebuffer(k,Te),p[k]=Te,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=Te),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function Oe(k,Te){let ue=_,Ce=!1;if(k){ue=d.get(Te),ue===void 0&&(ue=[],d.set(Te,ue));const Ne=k.textures;if(ue.length!==Ne.length||ue[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Ve=Ne.length;de<Ve;de++)ue[de]=i.COLOR_ATTACHMENT0+de;ue.length=Ne.length,Ce=!0}}else ue[0]!==i.BACK&&(ue[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ue)}function D(k){return M!==k?(i.useProgram(k),M=k,!0):!1}const L={[Ji]:i.FUNC_ADD,[Cm]:i.FUNC_SUBTRACT,[Rm]:i.FUNC_REVERSE_SUBTRACT};L[Pm]=i.MIN,L[Dm]=i.MAX;const q={[Fm]:i.ZERO,[Lm]:i.ONE,[Im]:i.SRC_COLOR,[gl]:i.SRC_ALPHA,[zm]:i.SRC_ALPHA_SATURATE,[Bm]:i.DST_COLOR,[Nm]:i.DST_ALPHA,[Um]:i.ONE_MINUS_SRC_COLOR,[_l]:i.ONE_MINUS_SRC_ALPHA,[km]:i.ONE_MINUS_DST_COLOR,[Om]:i.ONE_MINUS_DST_ALPHA,[Gm]:i.CONSTANT_COLOR,[Hm]:i.ONE_MINUS_CONSTANT_COLOR,[Vm]:i.CONSTANT_ALPHA,[Wm]:i.ONE_MINUS_CONSTANT_ALPHA};function F(k,Te,ue,Ce,Ne,de,Ve,Ge,Ft,bt){if(k===pi){g===!0&&(Pe(i.BLEND),g=!1);return}if(g===!1&&(ae(i.BLEND),g=!0),k!==Am){if(k!==m||bt!==U){if((y!==Ji||A!==Ji)&&(i.blendEquation(i.FUNC_ADD),y=Ji,A=Ji),bt)switch(k){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zf:i.blendFunc(i.ONE,i.ONE);break;case Gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gf:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",k);break}C=null,S=null,E=null,P=null,x.set(0,0,0),R=0,m=k,U=bt}return}Ne=Ne||Te,de=de||ue,Ve=Ve||Ce,(Te!==y||Ne!==A)&&(i.blendEquationSeparate(L[Te],L[Ne]),y=Te,A=Ne),(ue!==C||Ce!==S||de!==E||Ve!==P)&&(i.blendFuncSeparate(q[ue],q[Ce],q[de],q[Ve]),C=ue,S=Ce,E=de,P=Ve),(Ge.equals(x)===!1||Ft!==R)&&(i.blendColor(Ge.r,Ge.g,Ge.b,Ft),x.copy(Ge),R=Ft),m=k,U=!1}function I(k,Te){k.side===Cn?Pe(i.CULL_FACE):ae(i.CULL_FACE);let ue=k.side===fn;Te&&(ue=!ue),O(ue),k.blending===Hs&&k.transparent===!1?F(pi):F(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),a.setMask(k.colorWrite);const Ce=k.stencilWrite;l.setTest(Ce),Ce&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ne(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function O(k){N!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),N=k)}function H(k){k!==Tm?(ae(i.CULL_FACE),k!==z&&(k===kf?i.cullFace(i.BACK):k===wm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),z=k}function te(k){k!==se&&($&&i.lineWidth(k),se=k)}function ne(k,Te,ue){k?(ae(i.POLYGON_OFFSET_FILL),(oe!==Te||Y!==ue)&&(oe=Te,Y=ue,o.getReversed()&&(Te=-Te),i.polygonOffset(Te,ue))):Pe(i.POLYGON_OFFSET_FILL)}function X(k){k?ae(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function fe(k){k===void 0&&(k=i.TEXTURE0+Q-1),Se!==k&&(i.activeTexture(k),Se=k)}function w(k,Te,ue){ue===void 0&&(Se===null?ue=i.TEXTURE0+Q-1:ue=Se);let Ce=xe[ue];Ce===void 0&&(Ce={type:void 0,texture:void 0},xe[ue]=Ce),(Ce.type!==k||Ce.texture!==Te)&&(Se!==ue&&(i.activeTexture(ue),Se=ue),i.bindTexture(k,Te||j[k]),Ce.type=k,Ce.texture=Te)}function _e(){const k=xe[Se];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function me(){try{i.compressedTexImage2D(...arguments)}catch(k){ft("WebGLState:",k)}}function T(){try{i.compressedTexImage3D(...arguments)}catch(k){ft("WebGLState:",k)}}function v(){try{i.texSubImage2D(...arguments)}catch(k){ft("WebGLState:",k)}}function B(){try{i.texSubImage3D(...arguments)}catch(k){ft("WebGLState:",k)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ft("WebGLState:",k)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ft("WebGLState:",k)}}function ge(){try{i.texStorage2D(...arguments)}catch(k){ft("WebGLState:",k)}}function Me(){try{i.texStorage3D(...arguments)}catch(k){ft("WebGLState:",k)}}function le(){try{i.texImage2D(...arguments)}catch(k){ft("WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){ft("WebGLState:",k)}}function ve(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function Be(k,Te){u[k]!==Te&&(i.pixelStorei(k,Te),u[k]=Te)}function Ae(k){_t.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),_t.copy(k))}function be(k){it.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),it.copy(k))}function Ye(k,Te){let ue=f.get(Te);ue===void 0&&(ue=new WeakMap,f.set(Te,ue));let Ce=ue.get(k);Ce===void 0&&(Ce=i.getUniformBlockIndex(Te,k.name),ue.set(k,Ce))}function $e(k,Te){const Ce=f.get(Te).get(k);c.get(Te)!==Ce&&(i.uniformBlockBinding(Te,Ce,k.__bindingPointIndex),c.set(Te,Ce))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Se=null,xe={},p={},d=new WeakMap,_=[],M=null,g=!1,m=null,y=null,C=null,S=null,A=null,E=null,P=null,x=new lt(0,0,0),R=0,U=!1,N=null,z=null,se=null,oe=null,Y=null,_t.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:ae,disable:Pe,bindFramebuffer:we,drawBuffers:Oe,useProgram:D,setBlending:F,setMaterial:I,setFlipSided:O,setCullFace:H,setLineWidth:te,setPolygonOffset:ne,setScissorTest:X,activeTexture:fe,bindTexture:w,unbindTexture:_e,compressedTexImage2D:me,compressedTexImage3D:T,texImage2D:le,texImage3D:he,pixelStorei:Be,getParameter:ve,updateUBOMapping:Ye,uniformBlockBinding:$e,texStorage2D:ge,texStorage3D:Me,texSubImage2D:v,texSubImage3D:B,compressedTexSubImage2D:W,compressedTexSubImage3D:ee,scissor:Ae,viewport:be,reset:Qe}}function NS(i,e,n,s,r,a,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ze,h=new WeakMap,u=new Set;let p;const d=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(T,v){return _?new OffscreenCanvas(T,v):Ur("canvas")}function g(T,v,B){let W=1;const ee=me(T);if((ee.width>B||ee.height>B)&&(W=B/Math.max(ee.width,ee.height)),W<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ge=Math.floor(W*ee.width),Me=Math.floor(W*ee.height);p===void 0&&(p=M(ge,Me));const le=v?M(ge,Me):p;return le.width=ge,le.height=Me,le.getContext("2d").drawImage(T,0,0,ge,Me),Ke("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ge+"x"+Me+")."),le}else return"data"in T&&Ke("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),T;return T}function m(T){return T.generateMipmaps}function y(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,v,B,W,ee,ge=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Me;W&&(Me=e.get("EXT_texture_norm16"),Me||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=v;if(v===i.RED&&(B===i.FLOAT&&(le=i.R32F),B===i.HALF_FLOAT&&(le=i.R16F),B===i.UNSIGNED_BYTE&&(le=i.R8),B===i.UNSIGNED_SHORT&&Me&&(le=Me.R16_EXT),B===i.SHORT&&Me&&(le=Me.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(le=i.R8UI),B===i.UNSIGNED_SHORT&&(le=i.R16UI),B===i.UNSIGNED_INT&&(le=i.R32UI),B===i.BYTE&&(le=i.R8I),B===i.SHORT&&(le=i.R16I),B===i.INT&&(le=i.R32I)),v===i.RG&&(B===i.FLOAT&&(le=i.RG32F),B===i.HALF_FLOAT&&(le=i.RG16F),B===i.UNSIGNED_BYTE&&(le=i.RG8),B===i.UNSIGNED_SHORT&&Me&&(le=Me.RG16_EXT),B===i.SHORT&&Me&&(le=Me.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(le=i.RG8UI),B===i.UNSIGNED_SHORT&&(le=i.RG16UI),B===i.UNSIGNED_INT&&(le=i.RG32UI),B===i.BYTE&&(le=i.RG8I),B===i.SHORT&&(le=i.RG16I),B===i.INT&&(le=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(le=i.RGB8UI),B===i.UNSIGNED_SHORT&&(le=i.RGB16UI),B===i.UNSIGNED_INT&&(le=i.RGB32UI),B===i.BYTE&&(le=i.RGB8I),B===i.SHORT&&(le=i.RGB16I),B===i.INT&&(le=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),B===i.UNSIGNED_INT&&(le=i.RGBA32UI),B===i.BYTE&&(le=i.RGBA8I),B===i.SHORT&&(le=i.RGBA16I),B===i.INT&&(le=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&Me&&(le=Me.RGB16_EXT),B===i.SHORT&&Me&&(le=Me.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),v===i.RGBA){const he=ge?za:ht.getTransfer(ee);B===i.FLOAT&&(le=i.RGBA32F),B===i.HALF_FLOAT&&(le=i.RGBA16F),B===i.UNSIGNED_BYTE&&(le=he===vt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&Me&&(le=Me.RGBA16_EXT),B===i.SHORT&&Me&&(le=Me.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function A(T,v){let B;return T?v===null||v===ei||v===Lr?B=i.DEPTH24_STENCIL8:v===$n?B=i.DEPTH32F_STENCIL8:v===Fr&&(B=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ei||v===Lr?B=i.DEPTH_COMPONENT24:v===$n?B=i.DEPTH_COMPONENT32F:v===Fr&&(B=i.DEPTH_COMPONENT16),B}function E(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==qt&&T.minFilter!==en?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){const v=T.target;v.removeEventListener("dispose",P),R(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&u.delete(v)}function x(T){const v=T.target;v.removeEventListener("dispose",x),N(v)}function R(T){const v=s.get(T);if(v.__webglInit===void 0)return;const B=T.source,W=d.get(B);if(W){const ee=W[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&U(T),Object.keys(W).length===0&&d.delete(B)}s.remove(T)}function U(T){const v=s.get(T);i.deleteTexture(v.__webglTexture);const B=T.source,W=d.get(B);delete W[v.__cacheKey],o.memory.textures--}function N(T){const v=s.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),s.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(v.__webglFramebuffer[W]))for(let ee=0;ee<v.__webglFramebuffer[W].length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[W][ee]);else i.deleteFramebuffer(v.__webglFramebuffer[W]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[W])}else{if(Array.isArray(v.__webglFramebuffer))for(let W=0;W<v.__webglFramebuffer.length;W++)i.deleteFramebuffer(v.__webglFramebuffer[W]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let W=0;W<v.__webglColorRenderbuffer.length;W++)v.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[W]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const B=T.textures;for(let W=0,ee=B.length;W<ee;W++){const ge=s.get(B[W]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),o.memory.textures--),s.remove(B[W])}s.remove(T)}let z=0;function se(){z=0}function oe(){return z}function Y(T){z=T}function Q(){const T=z;return T>=r.maxTextures&&Ke("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),z+=1,T}function $(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function re(T,v){const B=s.get(T);if(T.isVideoTexture&&w(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const W=T.image;if(W===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(B,T,v);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function pe(T,v){const B=s.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Pe(B,T,v);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);n.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Se(T,v){const B=s.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){Pe(B,T,v);return}n.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function xe(T,v){const B=s.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&B.__version!==T.version){we(B,T,v);return}n.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}const Ee={[Dr]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},rt={[qt]:i.NEAREST,[Ym]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[bo]:i.LINEAR_MIPMAP_NEAREST,[es]:i.LINEAR_MIPMAP_LINEAR},_t={[Zm]:i.NEVER,[tg]:i.ALWAYS,[Jm]:i.LESS,[Bc]:i.LEQUAL,[Qm]:i.EQUAL,[kc]:i.GEQUAL,[jm]:i.GREATER,[eg]:i.NOTEQUAL};function it(T,v){if(v.type===$n&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===en||v.magFilter===bo||v.magFilter===qr||v.magFilter===es||v.minFilter===en||v.minFilter===bo||v.minFilter===qr||v.minFilter===es)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Ee[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Ee[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Ee[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,rt[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,rt[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_t[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===qt||v.minFilter!==qr&&v.minFilter!==es||v.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||s.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),s.get(v).__currentAnisotropy=v.anisotropy}}}function ce(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",P));const W=v.source;let ee=d.get(W);ee===void 0&&(ee={},d.set(W,ee));const ge=$(v);if(ge!==T.__cacheKey){ee[ge]===void 0&&(ee[ge]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[ge].usedTimes++;const Me=ee[T.__cacheKey];Me!==void 0&&(ee[T.__cacheKey].usedTimes--,Me.usedTimes===0&&U(v)),T.__cacheKey=ge,T.__webglTexture=ee[ge].texture}return B}function j(T,v,B){return Math.floor(Math.floor(T/B)/v)}function ae(T,v,B,W){const ge=T.updateRanges;if(ge.length===0)n.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,W,v.data);else{ge.sort((Be,Ae)=>Be.start-Ae.start);let Me=0;for(let Be=1;Be<ge.length;Be++){const Ae=ge[Me],be=ge[Be],Ye=Ae.start+Ae.count,$e=j(be.start,v.width,4),Qe=j(Ae.start,v.width,4);be.start<=Ye+1&&$e===Qe&&j(be.start+be.count-1,v.width,4)===$e?Ae.count=Math.max(Ae.count,be.start+be.count-Ae.start):(++Me,ge[Me]=be)}ge.length=Me+1;const le=n.getParameter(i.UNPACK_ROW_LENGTH),he=n.getParameter(i.UNPACK_SKIP_PIXELS),ve=n.getParameter(i.UNPACK_SKIP_ROWS);n.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Be=0,Ae=ge.length;Be<Ae;Be++){const be=ge[Be],Ye=Math.floor(be.start/4),$e=Math.ceil(be.count/4),Qe=Ye%v.width,k=Math.floor(Ye/v.width),Te=$e,ue=1;n.pixelStorei(i.UNPACK_SKIP_PIXELS,Qe),n.pixelStorei(i.UNPACK_SKIP_ROWS,k),n.texSubImage2D(i.TEXTURE_2D,0,Qe,k,Te,ue,B,W,v.data)}T.clearUpdateRanges(),n.pixelStorei(i.UNPACK_ROW_LENGTH,le),n.pixelStorei(i.UNPACK_SKIP_PIXELS,he),n.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function Pe(T,v,B){let W=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=i.TEXTURE_3D);const ee=ce(T,v),ge=v.source;n.bindTexture(W,T.__webglTexture,i.TEXTURE0+B);const Me=s.get(ge);if(ge.version!==Me.__version||ee===!0){if(n.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){const ue=ht.getPrimaries(ht.workingColorSpace),Ce=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),Ne=v.colorSpace===Ii||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;n.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}n.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let he=g(v.image,!1,r.maxTextureSize);he=_e(v,he);const ve=a.convert(v.format,v.colorSpace),Be=a.convert(v.type);let Ae=S(v.internalFormat,ve,Be,v.normalized,v.colorSpace,v.isVideoTexture);it(W,v);let be;const Ye=v.mipmaps,$e=v.isVideoTexture!==!0,Qe=Me.__version===void 0||ee===!0,k=ge.dataReady,Te=E(v,he);if(v.isDepthTexture)Ae=A(v.format===ts,v.type),Qe&&($e?n.texStorage2D(i.TEXTURE_2D,1,Ae,he.width,he.height):n.texImage2D(i.TEXTURE_2D,0,Ae,he.width,he.height,0,ve,Be,null));else if(v.isDataTexture)if(Ye.length>0){$e&&Qe&&n.texStorage2D(i.TEXTURE_2D,Te,Ae,Ye[0].width,Ye[0].height);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)be=Ye[ue],$e?k&&n.texSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,ve,Be,be.data):n.texImage2D(i.TEXTURE_2D,ue,Ae,be.width,be.height,0,ve,Be,be.data);v.generateMipmaps=!1}else $e?(Qe&&n.texStorage2D(i.TEXTURE_2D,Te,Ae,he.width,he.height),k&&ae(v,he,ve,Be)):n.texImage2D(i.TEXTURE_2D,0,Ae,he.width,he.height,0,ve,Be,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){$e&&Qe&&n.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ae,Ye[0].width,Ye[0].height,he.depth);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)if(be=Ye[ue],v.format!==Rn)if(ve!==null)if($e){if(k)if(v.layerUpdates.size>0){const Ne=Sh(be.width,be.height,v.format,v.type);for(const de of v.layerUpdates){const Ve=be.data.subarray(de*Ne/be.data.BYTES_PER_ELEMENT,(de+1)*Ne/be.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,de,be.width,be.height,1,ve,Ve)}v.clearLayerUpdates()}else n.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,he.depth,ve,be.data)}else n.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ue,Ae,be.width,be.height,he.depth,0,be.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?k&&n.texSubImage3D(i.TEXTURE_2D_ARRAY,ue,0,0,0,be.width,be.height,he.depth,ve,Be,be.data):n.texImage3D(i.TEXTURE_2D_ARRAY,ue,Ae,be.width,be.height,he.depth,0,ve,Be,be.data)}else{$e&&Qe&&n.texStorage2D(i.TEXTURE_2D,Te,Ae,Ye[0].width,Ye[0].height);for(let ue=0,Ce=Ye.length;ue<Ce;ue++)be=Ye[ue],v.format!==Rn?ve!==null?$e?k&&n.compressedTexSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,ve,be.data):n.compressedTexImage2D(i.TEXTURE_2D,ue,Ae,be.width,be.height,0,be.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?k&&n.texSubImage2D(i.TEXTURE_2D,ue,0,0,be.width,be.height,ve,Be,be.data):n.texImage2D(i.TEXTURE_2D,ue,Ae,be.width,be.height,0,ve,Be,be.data)}else if(v.isDataArrayTexture)if($e){if(Qe&&n.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Ae,he.width,he.height,he.depth),k)if(v.layerUpdates.size>0){const ue=Sh(he.width,he.height,v.format,v.type);for(const Ce of v.layerUpdates){const Ne=he.data.subarray(Ce*ue/he.data.BYTES_PER_ELEMENT,(Ce+1)*ue/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,he.width,he.height,1,ve,Be,Ne)}v.clearLayerUpdates()}else n.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ve,Be,he.data)}else n.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,he.width,he.height,he.depth,0,ve,Be,he.data);else if(v.isData3DTexture)$e?(Qe&&n.texStorage3D(i.TEXTURE_3D,Te,Ae,he.width,he.height,he.depth),k&&n.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ve,Be,he.data)):n.texImage3D(i.TEXTURE_3D,0,Ae,he.width,he.height,he.depth,0,ve,Be,he.data);else if(v.isFramebufferTexture){if(Qe)if($e)n.texStorage2D(i.TEXTURE_2D,Te,Ae,he.width,he.height);else{let ue=he.width,Ce=he.height;for(let Ne=0;Ne<Te;Ne++)n.texImage2D(i.TEXTURE_2D,Ne,Ae,ue,Ce,0,ve,Be,null),ue>>=1,Ce>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const ue=i.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),he.parentNode!==ue){ue.appendChild(he),u.add(v),ue.onpaint=Ce=>{const Ne=Ce.changedElements;for(const de of u)Ne.includes(de.image)&&(de.needsUpdate=!0)},ue.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{const Ne=i.RGBA,de=i.RGBA,Ve=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ne,de,Ve,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ye.length>0){if($e&&Qe){const ue=me(Ye[0]);n.texStorage2D(i.TEXTURE_2D,Te,Ae,ue.width,ue.height)}for(let ue=0,Ce=Ye.length;ue<Ce;ue++)be=Ye[ue],$e?k&&n.texSubImage2D(i.TEXTURE_2D,ue,0,0,ve,Be,be):n.texImage2D(i.TEXTURE_2D,ue,Ae,ve,Be,be);v.generateMipmaps=!1}else if($e){if(Qe){const ue=me(he);n.texStorage2D(i.TEXTURE_2D,Te,Ae,ue.width,ue.height)}k&&n.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,Be,he)}else n.texImage2D(i.TEXTURE_2D,0,Ae,ve,Be,he);m(v)&&y(W),Me.__version=ge.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function we(T,v,B){if(v.image.length!==6)return;const W=ce(T,v),ee=v.source;n.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const ge=s.get(ee);if(ee.version!==ge.__version||W===!0){n.activeTexture(i.TEXTURE0+B);const Me=ht.getPrimaries(ht.workingColorSpace),le=v.colorSpace===Ii?null:ht.getPrimaries(v.colorSpace),he=v.colorSpace===Ii||Me===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;n.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const ve=v.isCompressedTexture||v.image[0].isCompressedTexture,Be=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let de=0;de<6;de++)!ve&&!Be?Ae[de]=g(v.image[de],!0,r.maxCubemapSize):Ae[de]=Be?v.image[de].image:v.image[de],Ae[de]=_e(v,Ae[de]);const be=Ae[0],Ye=a.convert(v.format,v.colorSpace),$e=a.convert(v.type),Qe=S(v.internalFormat,Ye,$e,v.normalized,v.colorSpace),k=v.isVideoTexture!==!0,Te=ge.__version===void 0||W===!0,ue=ee.dataReady;let Ce=E(v,be);it(i.TEXTURE_CUBE_MAP,v);let Ne;if(ve){k&&Te&&n.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Qe,be.width,be.height);for(let de=0;de<6;de++){Ne=Ae[de].mipmaps;for(let Ve=0;Ve<Ne.length;Ve++){const Ge=Ne[Ve];v.format!==Rn?Ye!==null?k?ue&&n.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,Ge.width,Ge.height,Ye,Ge.data):n.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,Qe,Ge.width,Ge.height,0,Ge.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ue&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,0,0,Ge.width,Ge.height,Ye,$e,Ge.data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve,Qe,Ge.width,Ge.height,0,Ye,$e,Ge.data)}}}else{if(Ne=v.mipmaps,k&&Te){Ne.length>0&&Ce++;const de=me(Ae[0]);n.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Qe,de.width,de.height)}for(let de=0;de<6;de++)if(Be){k?ue&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ae[de].width,Ae[de].height,Ye,$e,Ae[de].data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Qe,Ae[de].width,Ae[de].height,0,Ye,$e,Ae[de].data);for(let Ve=0;Ve<Ne.length;Ve++){const Ft=Ne[Ve].image[de].image;k?ue&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,Ft.width,Ft.height,Ye,$e,Ft.data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,Qe,Ft.width,Ft.height,0,Ye,$e,Ft.data)}}else{k?ue&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ye,$e,Ae[de]):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Qe,Ye,$e,Ae[de]);for(let Ve=0;Ve<Ne.length;Ve++){const Ge=Ne[Ve];k?ue&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,0,0,Ye,$e,Ge.image[de]):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ve+1,Qe,Ye,$e,Ge.image[de])}}}m(v)&&y(i.TEXTURE_CUBE_MAP),ge.__version=ee.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Oe(T,v,B,W,ee,ge){const Me=a.convert(B.format,B.colorSpace),le=a.convert(B.type),he=S(B.internalFormat,Me,le,B.normalized,B.colorSpace),ve=s.get(v),Be=s.get(B);if(Be.__renderTarget=v,!ve.__hasExternalTextures){const Ae=Math.max(1,v.width>>ge),be=Math.max(1,v.height>>ge);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?n.texImage3D(ee,ge,he,Ae,be,v.depth,0,Me,le,null):n.texImage2D(ee,ge,he,Ae,be,0,Me,le,null)}n.bindFramebuffer(i.FRAMEBUFFER,T),fe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,ee,Be.__webglTexture,0,X(v)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,ee,Be.__webglTexture,ge),n.bindFramebuffer(i.FRAMEBUFFER,null)}function D(T,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const W=v.depthTexture,ee=W&&W.isDepthTexture?W.type:null,ge=A(v.stencilBuffer,ee),Me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(v),ge,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(v),ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,T)}else{const W=v.textures;for(let ee=0;ee<W.length;ee++){const ge=W[ee],Me=a.convert(ge.format,ge.colorSpace),le=a.convert(ge.type),he=S(ge.internalFormat,Me,le,ge.normalized,ge.colorSpace);fe(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X(v),he,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,X(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function L(T,v,B){const W=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=s.get(v.depthTexture);if(ee.__renderTarget=v,(!ee.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),W){if(ee.__webglInit===void 0&&(ee.__webglInit=!0,v.depthTexture.addEventListener("dispose",P)),ee.__webglTexture===void 0){ee.__webglTexture=i.createTexture(),n.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),it(i.TEXTURE_CUBE_MAP,v.depthTexture);const ve=a.convert(v.depthTexture.format),Be=a.convert(v.depthTexture.type);let Ae;v.depthTexture.format===Mi?Ae=i.DEPTH_COMPONENT24:v.depthTexture.format===ts&&(Ae=i.DEPTH24_STENCIL8);for(let be=0;be<6;be++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,Ae,v.width,v.height,0,ve,Be,null)}}else re(v.depthTexture,0);const ge=ee.__webglTexture,Me=X(v),le=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,he=v.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Mi)fe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,le,ge,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,he,le,ge,0);else if(v.depthTexture.format===ts)fe(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,le,ge,0,Me):i.framebufferTexture2D(i.FRAMEBUFFER,he,le,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function q(T){const v=s.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const W=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){const ee=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",ee)};W.addEventListener("dispose",ee),v.__depthDisposeCallback=ee}v.__boundDepthTexture=W}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let W=0;W<6;W++)L(v.__webglFramebuffer[W],T,W);else{const W=T.texture.mipmaps;W&&W.length>0?L(v.__webglFramebuffer[0],T,0):L(v.__webglFramebuffer,T,0)}else if(B){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(n.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=i.createRenderbuffer(),D(v.__webglDepthbuffer[W],T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ge)}}else{const W=T.texture.mipmaps;if(W&&W.length>0?n.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),D(v.__webglDepthbuffer,T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ge)}}n.bindFramebuffer(i.FRAMEBUFFER,null)}function F(T,v,B){const W=s.get(T);v!==void 0&&Oe(W.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&q(T)}function I(T){const v=T.texture,B=s.get(T),W=s.get(v);T.addEventListener("dispose",x);const ee=T.textures,ge=T.isWebGLCubeRenderTarget===!0,Me=ee.length>1;if(Me||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=v.version,o.memory.textures++),ge){B.__webglFramebuffer=[];for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer[le]=[];for(let he=0;he<v.mipmaps.length;he++)B.__webglFramebuffer[le][he]=i.createFramebuffer()}else B.__webglFramebuffer[le]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){B.__webglFramebuffer=[];for(let le=0;le<v.mipmaps.length;le++)B.__webglFramebuffer[le]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Me)for(let le=0,he=ee.length;le<he;le++){const ve=s.get(ee[le]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&fe(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let le=0;le<ee.length;le++){const he=ee[le];B.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[le]);const ve=a.convert(he.format,he.colorSpace),Be=a.convert(he.type),Ae=S(he.internalFormat,ve,Be,he.normalized,he.colorSpace,T.isXRRenderTarget===!0),be=X(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,B.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),D(B.__webglDepthRenderbuffer,T,!0)),n.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){n.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),it(i.TEXTURE_CUBE_MAP,v);for(let le=0;le<6;le++)if(v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)Oe(B.__webglFramebuffer[le][he],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else Oe(B.__webglFramebuffer[le],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(v)&&y(i.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Me){for(let le=0,he=ee.length;le<he;le++){const ve=ee[le],Be=s.get(ve);let Ae=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Ae=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),n.bindTexture(Ae,Be.__webglTexture),it(Ae,ve),Oe(B.__webglFramebuffer,T,ve,i.COLOR_ATTACHMENT0+le,Ae,0),m(ve)&&y(Ae)}n.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),n.bindTexture(le,W.__webglTexture),it(le,v),v.mipmaps&&v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)Oe(B.__webglFramebuffer[he],T,v,i.COLOR_ATTACHMENT0,le,he);else Oe(B.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,le,0);m(v)&&y(le),n.unbindTexture()}T.depthBuffer&&q(T)}function O(T){const v=T.textures;for(let B=0,W=v.length;B<W;B++){const ee=v[B];if(m(ee)){const ge=C(T),Me=s.get(ee).__webglTexture;n.bindTexture(ge,Me),y(ge),n.unbindTexture()}}}const H=[],te=[];function ne(T){if(T.samples>0){if(fe(T)===!1){const v=T.textures,B=T.width,W=T.height;let ee=i.COLOR_BUFFER_BIT;const ge=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=s.get(T),le=v.length>1;if(le)for(let ve=0;ve<v.length;ve++)n.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),n.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);n.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);const he=T.texture.mipmaps;he&&he.length>0?n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<v.length;ve++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const Be=s.get(v[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,B,W,0,0,B,W,ee,i.NEAREST),c===!0&&(H.length=0,te.length=0,H.push(i.COLOR_ATTACHMENT0+ve),T.depthBuffer&&T.resolveDepthBuffer===!1&&(H.push(ge),te.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(n.bindFramebuffer(i.READ_FRAMEBUFFER,null),n.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let ve=0;ve<v.length;ve++){n.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ve]);const Be=s.get(v[ve]).__webglTexture;n.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,Be,0)}n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function X(T){return Math.min(r.maxSamples,T.samples)}function fe(T){const v=s.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function w(T){const v=o.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function _e(T,v){const B=T.colorSpace,W=T.format,ee=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==ka&&B!==Ii&&(ht.getTransfer(B)===vt?(W!==Rn||ee!==mn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",B)),v}function me(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(f.width=T.naturalWidth||T.width,f.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(f.width=T.displayWidth,f.height=T.displayHeight):(f.width=T.width,f.height=T.height),f}this.allocateTextureUnit=Q,this.resetTextureUnits=se,this.getTextureUnits=oe,this.setTextureUnits=Y,this.setTexture2D=re,this.setTexture2DArray=pe,this.setTexture3D=Se,this.setTextureCube=xe,this.rebindTextures=F,this.setupRenderTarget=I,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=q,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=fe,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function OS(i,e){function n(s,r=Ii){let a;const o=ht.getTransfer(r);if(s===mn)return i.UNSIGNED_BYTE;if(s===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Ic)return i.UNSIGNED_SHORT_5_5_5_1;if(s===ld)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===cd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===ad)return i.BYTE;if(s===od)return i.SHORT;if(s===Fr)return i.UNSIGNED_SHORT;if(s===Fc)return i.INT;if(s===ei)return i.UNSIGNED_INT;if(s===$n)return i.FLOAT;if(s===xi)return i.HALF_FLOAT;if(s===fd)return i.ALPHA;if(s===hd)return i.RGB;if(s===Rn)return i.RGBA;if(s===Mi)return i.DEPTH_COMPONENT;if(s===ts)return i.DEPTH_STENCIL;if(s===ud)return i.RED;if(s===Uc)return i.RED_INTEGER;if(s===cs)return i.RG;if(s===Nc)return i.RG_INTEGER;if(s===Oc)return i.RGBA_INTEGER;if(s===ba||s===Ea||s===Ta||s===wa)if(o===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===ba)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===wa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===ba)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ea)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===wa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wl||s===Al||s===Cl||s===Rl)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===wl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Al)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Cl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Rl)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Pl||s===Dl||s===Fl||s===Ll||s===Il||s===Oa||s===Ul)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===Pl||s===Dl)return o===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Fl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(s===Ll)return a.COMPRESSED_R11_EAC;if(s===Il)return a.COMPRESSED_SIGNED_R11_EAC;if(s===Oa)return a.COMPRESSED_RG11_EAC;if(s===Ul)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Nl||s===Ol||s===Bl||s===kl||s===zl||s===Gl||s===Hl||s===Vl||s===Wl||s===Xl||s===ql||s===Yl||s===$l||s===Kl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===Nl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ol)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Bl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===kl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===zl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Gl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Hl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Vl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Wl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ql)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Yl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$l)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Kl)return o===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Zl||s===Jl||s===Ql)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Zl)return o===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ql)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===jl||s===ec||s===Ba||s===tc)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===jl)return a.COMPRESSED_RED_RGTC1_EXT;if(s===ec)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ba)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===tc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Lr?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:n}}const BS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kS=`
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

}`;class zS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const s=new Sd(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,s=new ti({vertexShader:BS,fragmentShader:kS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ye(new ui(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class GS extends hs{constructor(e,n){super();const s=this;let r=null,a=1,o=null,l="local-floor",c=1,f=null,h=null,u=null,p=null,d=null,_=null;const M=typeof XRWebGLBinding<"u",g=new zS,m={},y=n.getContextAttributes();let C=null,S=null;const A=[],E=[],P=new Ze;let x=null;const R=new Sn;R.viewport=new Dt;const U=new Sn;U.viewport=new Dt;const N=[R,U],z=new Zg;let se=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ce){let j=A[ce];return j===void 0&&(j=new Do,A[ce]=j),j.getTargetRaySpace()},this.getControllerGrip=function(ce){let j=A[ce];return j===void 0&&(j=new Do,A[ce]=j),j.getGripSpace()},this.getHand=function(ce){let j=A[ce];return j===void 0&&(j=new Do,A[ce]=j),j.getHandSpace()};function Y(ce){const j=E.indexOf(ce.inputSource);if(j===-1)return;const ae=A[j];ae!==void 0&&(ae.update(ce.inputSource,ce.frame,f||o),ae.dispatchEvent({type:ce.type,data:ce.inputSource}))}function Q(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",Q),r.removeEventListener("inputsourceschange",$);for(let ce=0;ce<A.length;ce++){const j=E[ce];j!==null&&(E[ce]=null,A[ce].disconnect(j))}se=null,oe=null,g.reset();for(const ce in m)delete m[ce];e.setRenderTarget(C),d=null,p=null,u=null,r=null,S=null,it.stop(),s.isPresenting=!1,e.setPixelRatio(x),e.setSize(P.width,P.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ce){a=ce,s.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ce){l=ce,s.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||o},this.setReferenceSpace=function(ce){f=ce},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ce){if(r=ce,r!==null){if(C=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",Q),r.addEventListener("inputsourceschange",$),y.xrCompatible!==!0&&await n.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(P),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Pe=null,we=null;y.depth&&(we=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ae=y.stencil?ts:Mi,Pe=y.stencil?Lr:ei);const Oe={colorFormat:n.RGBA8,depthFormat:we,scaleFactor:a};u=this.getBinding(),p=u.createProjectionLayer(Oe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new jn(p.textureWidth,p.textureHeight,{format:Rn,type:mn,depthTexture:new $s(p.textureWidth,p.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,n,ae),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new jn(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:mn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),f=null,o=await r.requestReferenceSpace(l),it.setContext(r),it.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(ce){for(let j=0;j<ce.removed.length;j++){const ae=ce.removed[j],Pe=E.indexOf(ae);Pe>=0&&(E[Pe]=null,A[Pe].disconnect(ae))}for(let j=0;j<ce.added.length;j++){const ae=ce.added[j];let Pe=E.indexOf(ae);if(Pe===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=E.length){E.push(ae),Pe=Oe;break}else if(E[Oe]===null){E[Oe]=ae,Pe=Oe;break}if(Pe===-1)break}const we=A[Pe];we&&we.connect(ae)}}const re=new G,pe=new G;function Se(ce,j,ae){re.setFromMatrixPosition(j.matrixWorld),pe.setFromMatrixPosition(ae.matrixWorld);const Pe=re.distanceTo(pe),we=j.projectionMatrix.elements,Oe=ae.projectionMatrix.elements,D=we[14]/(we[10]-1),L=we[14]/(we[10]+1),q=(we[9]+1)/we[5],F=(we[9]-1)/we[5],I=(we[8]-1)/we[0],O=(Oe[8]+1)/Oe[0],H=D*I,te=D*O,ne=Pe/(-I+O),X=ne*-I;if(j.matrixWorld.decompose(ce.position,ce.quaternion,ce.scale),ce.translateX(X),ce.translateZ(ne),ce.matrixWorld.compose(ce.position,ce.quaternion,ce.scale),ce.matrixWorldInverse.copy(ce.matrixWorld).invert(),we[10]===-1)ce.projectionMatrix.copy(j.projectionMatrix),ce.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const fe=D+ne,w=L+ne,_e=H-X,me=te+(Pe-X),T=q*L/w*fe,v=F*L/w*fe;ce.projectionMatrix.makePerspective(_e,me,T,v,fe,w),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert()}}function xe(ce,j){j===null?ce.matrixWorld.copy(ce.matrix):ce.matrixWorld.multiplyMatrices(j.matrixWorld,ce.matrix),ce.matrixWorldInverse.copy(ce.matrixWorld).invert()}this.updateCamera=function(ce){if(r===null)return;let j=ce.near,ae=ce.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),z.near=U.near=R.near=j,z.far=U.far=R.far=ae,(se!==z.near||oe!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),se=z.near,oe=z.far),z.layers.mask=ce.layers.mask|6,R.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;const Pe=ce.parent,we=z.cameras;xe(z,Pe);for(let Oe=0;Oe<we.length;Oe++)xe(we[Oe],Pe);we.length===2?Se(z,R,U):z.projectionMatrix.copy(R.projectionMatrix),Ee(ce,z,Pe)};function Ee(ce,j,ae){ae===null?ce.matrix.copy(j.matrixWorld):(ce.matrix.copy(ae.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(j.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(j.projectionMatrix),ce.projectionMatrixInverse.copy(j.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=sc*2*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(p===null&&d===null))return c},this.setFoveation=function(ce){c=ce,p!==null&&(p.fixedFoveation=ce),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ce)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(ce){return m[ce]};let rt=null;function _t(ce,j){if(h=j.getViewerPose(f||o),_=j,h!==null){const ae=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let Pe=!1;ae.length!==z.cameras.length&&(z.cameras.length=0,Pe=!0);for(let L=0;L<ae.length;L++){const q=ae[L];let F=null;if(d!==null)F=d.getViewport(q);else{const O=u.getViewSubImage(p,q);F=O.viewport,L===0&&(e.setRenderTargetTextures(S,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(S))}let I=N[L];I===void 0&&(I=new Sn,I.layers.enable(L),I.viewport=new Dt,N[L]=I),I.matrix.fromArray(q.transform.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale),I.projectionMatrix.fromArray(q.projectionMatrix),I.projectionMatrixInverse.copy(I.projectionMatrix).invert(),I.viewport.set(F.x,F.y,F.width,F.height),L===0&&(z.matrix.copy(I.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Pe===!0&&z.cameras.push(I)}const we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){u=s.getBinding();const L=u.getDepthInformation(ae[0]);L&&L.isValid&&L.texture&&g.init(L,r.renderState)}if(we&&we.includes("camera-access")&&M){e.state.unbindTexture(),u=s.getBinding();for(let L=0;L<ae.length;L++){const q=ae[L].camera;if(q){let F=m[q];F||(F=new Sd,m[q]=F);const I=u.getCameraImage(q);F.sourceTexture=I}}}}for(let ae=0;ae<A.length;ae++){const Pe=E[ae],we=A[ae];Pe!==null&&we!==void 0&&we.update(Pe,j,f||o)}rt&&rt(ce,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),_=null}const it=new Td;it.setAnimationLoop(_t),this.setAnimationLoop=function(ce){rt=ce},this.dispose=function(){}}}const HS=new At,Fd=new Je;Fd.set(-1,0,0,0,1,0,0,0,1);function VS(i,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function s(g,m){m.color.getRGB(g.fogColor.value,yd(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,y,C,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(g,m):m.isMeshLambertMaterial?(a(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(g,m),u(g,m)):m.isMeshPhongMaterial?(a(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(g,m),p(g,m),m.isMeshPhysicalMaterial&&d(g,m,S)):m.isMeshMatcapMaterial?(a(g,m),_(g,m)):m.isMeshDepthMaterial?a(g,m):m.isMeshDistanceMaterial?(a(g,m),M(g,m)):m.isMeshNormalMaterial?a(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,y,C):m.isSpriteMaterial?f(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===fn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===fn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const y=e.get(m),C=y.envMap,S=y.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(HS.makeRotationFromEuler(S)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,C){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=C*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===fn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){const y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:r}}function WS(i,e,n,s){let r={},a={},o=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,A){const E=A.program;s.uniformBlockBinding(S,E)}function f(S,A){let E=r[S.id];E===void 0&&(g(S),E=h(S),r[S.id]=E,S.addEventListener("dispose",y));const P=A.program;s.updateUBOMapping(S,P);const x=e.render.frame;a[S.id]!==x&&(p(S),a[S.id]=x)}function h(S){const A=u();S.__bindingPointIndex=A;const E=i.createBuffer(),P=S.__size,x=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,P,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,E),E}function u(){for(let S=0;S<l;S++)if(o.indexOf(S)===-1)return o.push(S),S;return ft("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){const A=r[S.id],E=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let x=0,R=E.length;x<R;x++){const U=E[x];if(Array.isArray(U))for(let N=0,z=U.length;N<z;N++)d(U[N],x,N,P);else d(U,x,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,A,E,P){if(M(S,A,E,P)===!0){const x=S.__offset,R=S.value;if(Array.isArray(R)){let U=0;for(let N=0;N<R.length;N++){const z=R[N],se=m(z);_(z,S.__data,U),typeof z!="number"&&typeof z!="boolean"&&!z.isMatrix3&&!ArrayBuffer.isView(z)&&(U+=se.storage/Float32Array.BYTES_PER_ELEMENT)}}else _(R,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,S.__data)}}function _(S,A,E){typeof S=="number"||typeof S=="boolean"?A[0]=S:S.isMatrix3?(A[0]=S.elements[0],A[1]=S.elements[1],A[2]=S.elements[2],A[3]=0,A[4]=S.elements[3],A[5]=S.elements[4],A[6]=S.elements[5],A[7]=0,A[8]=S.elements[6],A[9]=S.elements[7],A[10]=S.elements[8],A[11]=0):ArrayBuffer.isView(S)?A.set(new S.constructor(S.buffer,S.byteOffset,A.length)):S.toArray(A,E)}function M(S,A,E,P){const x=S.value,R=A+"_"+E;if(P[R]===void 0)return typeof x=="number"||typeof x=="boolean"?P[R]=x:ArrayBuffer.isView(x)?P[R]=x.slice():P[R]=x.clone(),!0;{const U=P[R];if(typeof x=="number"||typeof x=="boolean"){if(U!==x)return P[R]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(U.equals(x)===!1)return U.copy(x),!0}}return!1}function g(S){const A=S.uniforms;let E=0;const P=16;for(let R=0,U=A.length;R<U;R++){const N=Array.isArray(A[R])?A[R]:[A[R]];for(let z=0,se=N.length;z<se;z++){const oe=N[z],Y=Array.isArray(oe.value)?oe.value:[oe.value];for(let Q=0,$=Y.length;Q<$;Q++){const re=Y[Q],pe=m(re),Se=E%P,xe=Se%pe.boundary,Ee=Se+xe;E+=xe,Ee!==0&&P-Ee<pe.storage&&(E+=P-Ee),oe.__data=new Float32Array(pe.storage/Float32Array.BYTES_PER_ELEMENT),oe.__offset=E,E+=pe.storage}}}const x=E%P;return x>0&&(E+=P-x),S.__size=E,S.__cache={},this}function m(S){const A={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(A.boundary=4,A.storage=4):S.isVector2?(A.boundary=8,A.storage=8):S.isVector3||S.isColor?(A.boundary=16,A.storage=12):S.isVector4?(A.boundary=16,A.storage=16):S.isMatrix3?(A.boundary=48,A.storage=48):S.isMatrix4?(A.boundary=64,A.storage=64):S.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(A.boundary=16,A.storage=S.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",S),A}function y(S){const A=S.target;A.removeEventListener("dispose",y);const E=o.indexOf(A.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function C(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},a={}}return{bind:c,update:f,dispose:C}}const XS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function qS(){return kn===null&&(kn=new Ag(XS,16,16,cs,xi),kn.name="DFG_LUT",kn.minFilter=en,kn.magFilter=en,kn.wrapS=di,kn.wrapT=di,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class YS{constructor(e={}){const{canvas:n=ig(),context:s=null,depth:r=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:f=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:d=mn}=e;this.isWebGLRenderer=!0;let _;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=s.getContextAttributes().alpha}else _=o;const M=d,g=new Set([Oc,Nc,Uc]),m=new Set([mn,ei,Fr,Lr,Lc,Ic]),y=new Uint32Array(4),C=new Int32Array(4),S=new G;let A=null,E=null;const P=[],x=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let N=!1,z=null,se=null,oe=null,Y=null;this._outputColorSpace=Pt;let Q=0,$=0,re=null,pe=-1,Se=null;const xe=new Dt,Ee=new Dt;let rt=null;const _t=new lt(0);let it=0,ce=n.width,j=n.height,ae=1,Pe=null,we=null;const Oe=new Dt(0,0,ce,j),D=new Dt(0,0,ce,j);let L=!1;const q=new Vc;let F=!1,I=!1;const O=new At,H=new G,te=new Dt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let X=!1;function fe(){return re===null?ae:1}let w=s;function _e(b,V){return n.getContext(b,V)}try{const b={alpha:!0,depth:r,stencil:a,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:f,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Pc}`),n.addEventListener("webglcontextlost",Ft,!1),n.addEventListener("webglcontextrestored",bt,!1),n.addEventListener("webglcontextcreationerror",In,!1),w===null){const V="webgl2";if(w=_e(V,b),w===null)throw _e(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(b){throw ft("WebGLRenderer: "+b.message),b}let me,T,v,B,W,ee,ge,Me,le,he,ve,Be,Ae,be,Ye,$e,Qe,k,Te,ue,Ce,Ne,de;function Ve(){me=new qx(w),me.init(),Ce=new OS(w,me),T=new Bx(w,me,e,Ce),v=new US(w,me),T.reversedDepthBuffer&&p&&v.buffers.depth.setReversed(!0),se=w.createFramebuffer(),oe=w.createFramebuffer(),Y=w.createFramebuffer(),B=new Kx(w),W=new SS,ee=new NS(w,me,v,W,T,Ce,B),ge=new Xx(U),Me=new jg(w),Ne=new Nx(w,Me),le=new Yx(w,Me,B,Ne),he=new Jx(w,le,Me,Ne,B),k=new Zx(w,T,ee),Ye=new kx(W),ve=new MS(U,ge,me,T,Ne,Ye),Be=new VS(U,W),Ae=new bS,be=new RS(me),Qe=new Ux(U,ge,v,he,_,c),$e=new IS(U,he,T),de=new WS(w,B,T,v),Te=new Ox(w,me,B),ue=new $x(w,me,B),B.programs=ve.programs,U.capabilities=T,U.extensions=me,U.properties=W,U.renderLists=Ae,U.shadowMap=$e,U.state=v,U.info=B}Ve(),M!==mn&&(R=new jx(M,n.width,n.height,l,r,a));const Ge=new GS(U,w);this.xr=Ge,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){const b=me.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=me.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(ce,j,!1))},this.getSize=function(b){return b.set(ce,j)},this.setSize=function(b,V,ie=!0){if(Ge.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=b,j=V,n.width=Math.floor(b*ae),n.height=Math.floor(V*ae),ie===!0&&(n.style.width=b+"px",n.style.height=V+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,b,V)},this.getDrawingBufferSize=function(b){return b.set(ce*ae,j*ae).floor()},this.setDrawingBufferSize=function(b,V,ie){ce=b,j=V,ae=ie,n.width=Math.floor(b*ie),n.height=Math.floor(V*ie),this.setViewport(0,0,b,V)},this.setEffects=function(b){if(M===mn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let V=0;V<b.length;V++)if(b[V].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xe)},this.getViewport=function(b){return b.copy(Oe)},this.setViewport=function(b,V,ie,Z){b.isVector4?Oe.set(b.x,b.y,b.z,b.w):Oe.set(b,V,ie,Z),v.viewport(xe.copy(Oe).multiplyScalar(ae).round())},this.getScissor=function(b){return b.copy(D)},this.setScissor=function(b,V,ie,Z){b.isVector4?D.set(b.x,b.y,b.z,b.w):D.set(b,V,ie,Z),v.scissor(Ee.copy(D).multiplyScalar(ae).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(b){v.setScissorTest(L=b)},this.setOpaqueSort=function(b){Pe=b},this.setTransparentSort=function(b){we=b},this.getClearColor=function(b){return b.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(b=!0,V=!0,ie=!0){let Z=0;if(b){let J=!1;if(re!==null){const Ue=re.texture.format;J=g.has(Ue)}if(J){const Ue=re.texture.type,ze=m.has(Ue),Le=Qe.getClearColor(),He=Qe.getClearAlpha(),We=Le.r,je=Le.g,at=Le.b;ze?(y[0]=We,y[1]=je,y[2]=at,y[3]=He,w.clearBufferuiv(w.COLOR,0,y)):(C[0]=We,C[1]=je,C[2]=at,C[3]=He,w.clearBufferiv(w.COLOR,0,C))}else Z|=w.COLOR_BUFFER_BIT}V&&(Z|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&w.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ft,!1),n.removeEventListener("webglcontextrestored",bt,!1),n.removeEventListener("webglcontextcreationerror",In,!1),Qe.dispose(),Ae.dispose(),be.dispose(),W.dispose(),ge.dispose(),he.dispose(),Ne.dispose(),de.dispose(),ve.dispose(),Ge.dispose(),Ge.removeEventListener("sessionstart",jc),Ge.removeEventListener("sessionend",ef),Hi.stop()};function Ft(b){b.preventDefault(),Ga("WebGLRenderer: Context Lost."),N=!0}function bt(){Ga("WebGLRenderer: Context Restored."),N=!1;const b=B.autoReset,V=$e.enabled,ie=$e.autoUpdate,Z=$e.needsUpdate,J=$e.type;Ve(),B.autoReset=b,$e.enabled=V,$e.autoUpdate=ie,$e.needsUpdate=Z,$e.type=J}function In(b){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Un(b){const V=b.target;V.removeEventListener("dispose",Un),Bd(V)}function Bd(b){kd(b),W.remove(b)}function kd(b){const V=W.get(b).programs;V!==void 0&&(V.forEach(function(ie){ve.releaseProgram(ie)}),b.isShaderMaterial&&ve.releaseShaderCache(b))}this.renderBufferDirect=function(b,V,ie,Z,J,Ue){V===null&&(V=ne);const ze=J.isMesh&&J.matrixWorld.determinantAffine()<0,Le=Hd(b,V,ie,Z,J);v.setMaterial(Z,ze);let He=ie.index,We=1;if(Z.wireframe===!0){if(He=le.getWireframeAttribute(ie),He===void 0)return;We=2}const je=ie.drawRange,at=ie.attributes.position;let qe=je.start*We,xt=(je.start+je.count)*We;Ue!==null&&(qe=Math.max(qe,Ue.start*We),xt=Math.min(xt,(Ue.start+Ue.count)*We)),He!==null?(qe=Math.max(qe,0),xt=Math.min(xt,He.count)):at!=null&&(qe=Math.max(qe,0),xt=Math.min(xt,at.count));const It=xt-qe;if(It<0||It===1/0)return;Ne.setup(J,Z,Le,ie,He);let Lt,St=Te;if(He!==null&&(Lt=Me.get(He),St=ue,St.setIndex(Lt)),J.isMesh)Z.wireframe===!0?(v.setLineWidth(Z.wireframeLinewidth*fe()),St.setMode(w.LINES)):St.setMode(w.TRIANGLES);else if(J.isLine){let Zt=Z.linewidth;Zt===void 0&&(Zt=1),v.setLineWidth(Zt*fe()),J.isLineSegments?St.setMode(w.LINES):J.isLineLoop?St.setMode(w.LINE_LOOP):St.setMode(w.LINE_STRIP)}else J.isPoints?St.setMode(w.POINTS):J.isSprite&&St.setMode(w.TRIANGLES);if(J.isBatchedMesh)if(me.get("WEBGL_multi_draw"))St.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Zt=J._multiDrawStarts,ke=J._multiDrawCounts,hn=J._multiDrawCount,dt=He?Me.get(He).bytesPerElement:1,_n=W.get(Z).currentProgram.getUniforms();for(let Nn=0;Nn<hn;Nn++)_n.setValue(w,"_gl_DrawID",Nn),St.render(Zt[Nn]/dt,ke[Nn])}else if(J.isInstancedMesh)St.renderInstances(qe,It,J.count);else if(ie.isInstancedBufferGeometry){const Zt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ke=Math.min(ie.instanceCount,Zt);St.renderInstances(qe,It,ke)}else St.render(qe,It)};function Qc(b,V,ie){b.transparent===!0&&b.side===Cn&&b.forceSinglePass===!1?(b.side=fn,b.needsUpdate=!0,Gr(b,V,ie),b.side=ki,b.needsUpdate=!0,Gr(b,V,ie),b.side=Cn):Gr(b,V,ie)}this.compile=function(b,V,ie=null){ie===null&&(ie=b),E=be.get(ie),E.init(V),x.push(E),ie.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),b!==ie&&b.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights();const Z=new Set;return b.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ue=J.material;if(Ue)if(Array.isArray(Ue))for(let ze=0;ze<Ue.length;ze++){const Le=Ue[ze];Qc(Le,ie,J),Z.add(Le)}else Qc(Ue,ie,J),Z.add(Ue)}),E=x.pop(),Z},this.compileAsync=function(b,V,ie=null){const Z=this.compile(b,V,ie);return new Promise(J=>{function Ue(){if(Z.forEach(function(ze){W.get(ze).currentProgram.isReady()&&Z.delete(ze)}),Z.size===0){J(b);return}setTimeout(Ue,10)}me.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ao=null;function zd(b){ao&&ao(b)}function jc(){Hi.stop()}function ef(){Hi.start()}const Hi=new Td;Hi.setAnimationLoop(zd),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){ao=b,Ge.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},Ge.addEventListener("sessionstart",jc),Ge.addEventListener("sessionend",ef),this.render=function(b,V){if(V!==void 0&&V.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(b,V);const ie=Ge.enabled===!0&&Ge.isPresenting===!0,Z=R!==null&&(re===null||ie)&&R.begin(U,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ge.enabled===!0&&Ge.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Ge.cameraAutoUpdate===!0&&Ge.updateCamera(V),V=Ge.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,V,re),E=be.get(b,x.length),E.init(V),E.state.textureUnits=ee.getTextureUnits(),x.push(E),O.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),q.setFromProjectionMatrix(O,Kn,V.reversedDepth),I=this.localClippingEnabled,F=Ye.init(this.clippingPlanes,I),A=Ae.get(b,P.length),A.init(),P.push(A),Ge.enabled===!0&&Ge.isPresenting===!0){const ze=U.xr.getDepthSensingMesh();ze!==null&&oo(ze,V,-1/0,U.sortObjects)}oo(b,V,0,U.sortObjects),A.finish(),U.sortObjects===!0&&A.sort(Pe,we,V.reversedDepth),X=Ge.enabled===!1||Ge.isPresenting===!1||Ge.hasDepthSensing()===!1,X&&Qe.addToRenderList(A,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),F===!0&&Ye.beginShadows();const J=E.state.shadowsArray;if($e.render(J,b,V),F===!0&&Ye.endShadows(),(Z&&R.hasRenderPass())===!1){const ze=A.opaque,Le=A.transmissive;if(E.setupLights(),V.isArrayCamera){const He=V.cameras;if(Le.length>0)for(let We=0,je=He.length;We<je;We++){const at=He[We];nf(ze,Le,b,at)}X&&Qe.render(b);for(let We=0,je=He.length;We<je;We++){const at=He[We];tf(A,b,at,at.viewport)}}else Le.length>0&&nf(ze,Le,b,V),X&&Qe.render(b),tf(A,b,V)}re!==null&&$===0&&(ee.updateMultisampleRenderTarget(re),ee.updateRenderTargetMipmap(re)),Z&&R.end(U),b.isScene===!0&&b.onAfterRender(U,b,V),Ne.resetDefaultState(),pe=-1,Se=null,x.pop(),x.length>0?(E=x[x.length-1],ee.setTextureUnits(E.state.textureUnits),F===!0&&Ye.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,P.pop(),P.length>0?A=P[P.length-1]:A=null,z!==null&&z.renderEnd()};function oo(b,V,ie,Z){if(b.visible===!1)return;if(b.layers.test(V.layers)){if(b.isGroup)ie=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(V);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){Z&&te.setFromMatrixPosition(b.matrixWorld).applyMatrix4(O);const ze=he.update(b),Le=b.material;Le.visible&&A.push(b,ze,Le,ie,te.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){const ze=he.update(b),Le=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),te.copy(b.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),te.copy(ze.boundingSphere.center)),te.applyMatrix4(b.matrixWorld).applyMatrix4(O)),Array.isArray(Le)){const He=ze.groups;for(let We=0,je=He.length;We<je;We++){const at=He[We],qe=Le[at.materialIndex];qe&&qe.visible&&A.push(b,ze,qe,ie,te.z,at)}}else Le.visible&&A.push(b,ze,Le,ie,te.z,null)}}const Ue=b.children;for(let ze=0,Le=Ue.length;ze<Le;ze++)oo(Ue[ze],V,ie,Z)}function tf(b,V,ie,Z){const{opaque:J,transmissive:Ue,transparent:ze}=b;E.setupLightsView(ie),F===!0&&Ye.setGlobalState(U.clippingPlanes,ie),Z&&v.viewport(xe.copy(Z)),J.length>0&&zr(J,V,ie),Ue.length>0&&zr(Ue,V,ie),ze.length>0&&zr(ze,V,ie),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function nf(b,V,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Z.id]===void 0){const qe=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:qe?xi:mn,minFilter:es,samples:Math.max(4,T.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Ue=E.state.transmissionRenderTarget[Z.id],ze=Z.viewport||xe;Ue.setSize(ze.z*U.transmissionResolutionScale,ze.w*U.transmissionResolutionScale);const Le=U.getRenderTarget(),He=U.getActiveCubeFace(),We=U.getActiveMipmapLevel();U.setRenderTarget(Ue),U.getClearColor(_t),it=U.getClearAlpha(),it<1&&U.setClearColor(16777215,.5),U.clear(),X&&Qe.render(ie);const je=U.toneMapping;U.toneMapping=Qn;const at=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),E.setupLightsView(Z),F===!0&&Ye.setGlobalState(U.clippingPlanes,Z),zr(b,ie,Z),ee.updateMultisampleRenderTarget(Ue),ee.updateRenderTargetMipmap(Ue),me.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let xt=0,It=V.length;xt<It;xt++){const Lt=V[xt],{object:St,geometry:Zt,material:ke,group:hn}=Lt;if(ke.side===Cn&&St.layers.test(Z.layers)){const dt=ke.side;ke.side=fn,ke.needsUpdate=!0,sf(St,ie,Z,Zt,ke,hn),ke.side=dt,ke.needsUpdate=!0,qe=!0}}qe===!0&&(ee.updateMultisampleRenderTarget(Ue),ee.updateRenderTargetMipmap(Ue))}U.setRenderTarget(Le,He,We),U.setClearColor(_t,it),at!==void 0&&(Z.viewport=at),U.toneMapping=je}function zr(b,V,ie){const Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Ue=b.length;J<Ue;J++){const ze=b[J],{object:Le,geometry:He,group:We}=ze;let je=ze.material;je.allowOverride===!0&&Z!==null&&(je=Z),Le.layers.test(ie.layers)&&sf(Le,V,ie,He,je,We)}}function sf(b,V,ie,Z,J,Ue){b.onBeforeRender(U,V,ie,Z,J,Ue),b.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),J.onBeforeRender(U,V,ie,Z,b,Ue),J.transparent===!0&&J.side===Cn&&J.forceSinglePass===!1?(J.side=fn,J.needsUpdate=!0,U.renderBufferDirect(ie,V,Z,J,b,Ue),J.side=ki,J.needsUpdate=!0,U.renderBufferDirect(ie,V,Z,J,b,Ue),J.side=Cn):U.renderBufferDirect(ie,V,Z,J,b,Ue),b.onAfterRender(U,V,ie,Z,J,Ue)}function Gr(b,V,ie){V.isScene!==!0&&(V=ne);const Z=W.get(b),J=E.state.lights,Ue=E.state.shadowsArray,ze=J.state.version,Le=ve.getParameters(b,J.state,Ue,V,ie,E.state.lightProbeGridArray),He=ve.getProgramCacheKey(Le);let We=Z.programs;Z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;const je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;Z.envMap=ge.get(b.envMap||Z.environment,je),Z.envMapRotation=Z.environment!==null&&b.envMap===null?V.environmentRotation:b.envMapRotation,We===void 0&&(b.addEventListener("dispose",Un),We=new Map,Z.programs=We);let at=We.get(He);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===ze)return af(b,Le),at}else Le.uniforms=ve.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,ie,Le),b.onBeforeCompile(Le,U),at=ve.acquireProgram(Le,He),We.set(He,at),Z.uniforms=Le.uniforms;const qe=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(qe.clippingPlanes=Ye.uniform),af(b,Le),Z.needsLights=Wd(b),Z.lightsStateVersion=ze,Z.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.lightProbeGrid=E.state.lightProbeGridArray.length>0,Z.currentProgram=at,Z.uniformsList=null,at}function rf(b){if(b.uniformsList===null){const V=b.currentProgram.getUniforms();b.uniformsList=Aa.seqWithValue(V.seq,b.uniforms)}return b.uniformsList}function af(b,V){const ie=W.get(b);ie.outputColorSpace=V.outputColorSpace,ie.batching=V.batching,ie.batchingColor=V.batchingColor,ie.instancing=V.instancing,ie.instancingColor=V.instancingColor,ie.instancingMorph=V.instancingMorph,ie.skinning=V.skinning,ie.morphTargets=V.morphTargets,ie.morphNormals=V.morphNormals,ie.morphColors=V.morphColors,ie.morphTargetsCount=V.morphTargetsCount,ie.numClippingPlanes=V.numClippingPlanes,ie.numIntersection=V.numClipIntersection,ie.vertexAlphas=V.vertexAlphas,ie.vertexTangents=V.vertexTangents,ie.toneMapping=V.toneMapping}function Gd(b,V){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;S.setFromMatrixPosition(V.matrixWorld);for(let ie=0,Z=b.length;ie<Z;ie++){const J=b[ie];if(J.texture!==null&&J.boundingBox.containsPoint(S))return J}return null}function Hd(b,V,ie,Z,J){V.isScene!==!0&&(V=ne),ee.resetTextureUnits();const Ue=V.fog,ze=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Le=re===null?U.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ht.workingColorSpace,He=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=ge.get(Z.envMap||ze,He),je=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,at=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),qe=!!ie.morphAttributes.position,xt=!!ie.morphAttributes.normal,It=!!ie.morphAttributes.color;let Lt=Qn;Z.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Lt=U.toneMapping);const St=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Zt=St!==void 0?St.length:0,ke=W.get(Z),hn=E.state.lights;if(F===!0&&(I===!0||b!==Se)){const Et=b===Se&&Z.id===pe;Ye.setState(Z,b,Et)}let dt=!1;Z.version===ke.__version?(ke.needsLights&&ke.lightsStateVersion!==hn.state.version||ke.outputColorSpace!==Le||J.isBatchedMesh&&ke.batching===!1||!J.isBatchedMesh&&ke.batching===!0||J.isBatchedMesh&&ke.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&ke.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&ke.instancing===!1||!J.isInstancedMesh&&ke.instancing===!0||J.isSkinnedMesh&&ke.skinning===!1||!J.isSkinnedMesh&&ke.skinning===!0||J.isInstancedMesh&&ke.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ke.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ke.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ke.instancingMorph===!1&&J.morphTexture!==null||ke.envMap!==We||Z.fog===!0&&ke.fog!==Ue||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Ye.numPlanes||ke.numIntersection!==Ye.numIntersection)||ke.vertexAlphas!==je||ke.vertexTangents!==at||ke.morphTargets!==qe||ke.morphNormals!==xt||ke.morphColors!==It||ke.toneMapping!==Lt||ke.morphTargetsCount!==Zt||!!ke.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,ke.__version=Z.version);let _n=ke.currentProgram;dt===!0&&(_n=Gr(Z,V,J),z&&Z.isNodeMaterial&&z.onUpdateProgram(Z,_n,ke));let Nn=!1,yi=!1,ds=!1;const yt=_n.getUniforms(),Ut=ke.uniforms;if(v.useProgram(_n.program)&&(Nn=!0,yi=!0,ds=!0),Z.id!==pe&&(pe=Z.id,yi=!0),ke.needsLights){const Et=Gd(E.state.lightProbeGridArray,J);ke.lightProbeGrid!==Et&&(ke.lightProbeGrid=Et,yi=!0)}if(Nn||Se!==b){v.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),yt.setValue(w,"projectionMatrix",b.projectionMatrix),yt.setValue(w,"viewMatrix",b.matrixWorldInverse);const Ei=yt.map.cameraPosition;Ei!==void 0&&Ei.setValue(w,H.setFromMatrixPosition(b.matrixWorld)),T.logarithmicDepthBuffer&&yt.setValue(w,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&yt.setValue(w,"isOrthographic",b.isOrthographicCamera===!0),Se!==b&&(Se=b,yi=!0,ds=!0)}if(ke.needsLights&&(hn.state.directionalShadowMap.length>0&&yt.setValue(w,"directionalShadowMap",hn.state.directionalShadowMap,ee),hn.state.spotShadowMap.length>0&&yt.setValue(w,"spotShadowMap",hn.state.spotShadowMap,ee),hn.state.pointShadowMap.length>0&&yt.setValue(w,"pointShadowMap",hn.state.pointShadowMap,ee)),J.isSkinnedMesh){yt.setOptional(w,J,"bindMatrix"),yt.setOptional(w,J,"bindMatrixInverse");const Et=J.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),yt.setValue(w,"boneTexture",Et.boneTexture,ee))}J.isBatchedMesh&&(yt.setOptional(w,J,"batchingTexture"),yt.setValue(w,"batchingTexture",J._matricesTexture,ee),yt.setOptional(w,J,"batchingIdTexture"),yt.setValue(w,"batchingIdTexture",J._indirectTexture,ee),yt.setOptional(w,J,"batchingColorTexture"),J._colorsTexture!==null&&yt.setValue(w,"batchingColorTexture",J._colorsTexture,ee));const bi=ie.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&k.update(J,ie,_n),(yi||ke.receiveShadow!==J.receiveShadow)&&(ke.receiveShadow=J.receiveShadow,yt.setValue(w,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(Ut.envMapIntensity.value=V.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=qS()),yi){if(yt.setValue(w,"toneMappingExposure",U.toneMappingExposure),ke.needsLights&&Vd(Ut,ds),Ue&&Z.fog===!0&&Be.refreshFogUniforms(Ut,Ue),Be.refreshMaterialUniforms(Ut,Z,ae,j,E.state.transmissionRenderTarget[b.id]),ke.needsLights&&ke.lightProbeGrid){const Et=ke.lightProbeGrid;Ut.probesSH.value=Et.texture,Ut.probesMin.value.copy(Et.boundingBox.min),Ut.probesMax.value.copy(Et.boundingBox.max),Ut.probesResolution.value.copy(Et.resolution)}Aa.upload(w,rf(ke),Ut,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Aa.upload(w,rf(ke),Ut,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&yt.setValue(w,"center",J.center),yt.setValue(w,"modelViewMatrix",J.modelViewMatrix),yt.setValue(w,"normalMatrix",J.normalMatrix),yt.setValue(w,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Et=Z.uniformsGroups;for(let Ei=0,ps=Et.length;Ei<ps;Ei++){const of=Et[Ei];de.update(of,_n),de.bind(of,_n)}}return _n}function Vd(b,V){b.ambientLightColor.needsUpdate=V,b.lightProbe.needsUpdate=V,b.directionalLights.needsUpdate=V,b.directionalLightShadows.needsUpdate=V,b.pointLights.needsUpdate=V,b.pointLightShadows.needsUpdate=V,b.spotLights.needsUpdate=V,b.spotLightShadows.needsUpdate=V,b.rectAreaLights.needsUpdate=V,b.hemisphereLights.needsUpdate=V}function Wd(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,V,ie){const Z=W.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),W.get(b.texture).__webglTexture=V,W.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,V){const ie=W.get(b);ie.__webglFramebuffer=V,ie.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(b,V=0,ie=0){re=b,Q=V,$=ie;let Z=null,J=!1,Ue=!1;if(b){const Le=W.get(b);if(Le.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(w.FRAMEBUFFER,Le.__webglFramebuffer),xe.copy(b.viewport),Ee.copy(b.scissor),rt=b.scissorTest,v.viewport(xe),v.scissor(Ee),v.setScissorTest(rt),pe=-1;return}else if(Le.__webglFramebuffer===void 0)ee.setupRenderTarget(b);else if(Le.__hasExternalTextures)ee.rebindTextures(b,W.get(b.texture).__webglTexture,W.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Le.__boundDepthTexture!==je){if(je!==null&&W.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(b)}}const He=b.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ue=!0);const We=W.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(We[V])?Z=We[V][ie]:Z=We[V],J=!0):b.samples>0&&ee.useMultisampledRTT(b)===!1?Z=W.get(b).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[ie]:Z=We,xe.copy(b.viewport),Ee.copy(b.scissor),rt=b.scissorTest}else xe.copy(Oe).multiplyScalar(ae).floor(),Ee.copy(D).multiplyScalar(ae).floor(),rt=L;if(ie!==0&&(Z=se),v.bindFramebuffer(w.FRAMEBUFFER,Z)&&v.drawBuffers(b,Z),v.viewport(xe),v.scissor(Ee),v.setScissorTest(rt),J){const Le=W.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+V,Le.__webglTexture,ie)}else if(Ue){const Le=V;for(let He=0;He<b.textures.length;He++){const We=W.get(b.textures[He]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+He,We.__webglTexture,ie,Le)}}else if(b!==null&&ie!==0){const Le=W.get(b.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Le.__webglTexture,ie)}pe=-1},this.readRenderTargetPixels=function(b,V,ie,Z,J,Ue,ze,Le=0){if(!(b&&b.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He){v.bindFramebuffer(w.FRAMEBUFFER,He);try{const We=b.textures[Le],je=We.format,at=We.type;if(b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Le),!T.textureFormatReadable(je)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!T.textureTypeReadable(at)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=b.width-Z&&ie>=0&&ie<=b.height-J&&w.readPixels(V,ie,Z,J,Ce.convert(je),Ce.convert(at),Ue)}finally{const We=re!==null?W.get(re).__webglFramebuffer:null;v.bindFramebuffer(w.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(b,V,ie,Z,J,Ue,ze,Le=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=W.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(He=He[ze]),He)if(V>=0&&V<=b.width-Z&&ie>=0&&ie<=b.height-J){v.bindFramebuffer(w.FRAMEBUFFER,He);const We=b.textures[Le],je=We.format,at=We.type;if(b.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+Le),!T.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!T.textureTypeReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.bufferData(w.PIXEL_PACK_BUFFER,Ue.byteLength,w.STREAM_READ),w.readPixels(V,ie,Z,J,Ce.convert(je),Ce.convert(at),0);const xt=re!==null?W.get(re).__webglFramebuffer:null;v.bindFramebuffer(w.FRAMEBUFFER,xt);const It=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await sg(w,It,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Ue),w.deleteBuffer(qe),w.deleteSync(It),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,V=null,ie=0){const Z=Math.pow(2,-ie),J=Math.floor(b.image.width*Z),Ue=Math.floor(b.image.height*Z),ze=V!==null?V.x:0,Le=V!==null?V.y:0;ee.setTexture2D(b,0),w.copyTexSubImage2D(w.TEXTURE_2D,ie,0,0,ze,Le,J,Ue),v.unbindTexture()},this.copyTextureToTexture=function(b,V,ie=null,Z=null,J=0,Ue=0){let ze,Le,He,We,je,at,qe,xt,It;const Lt=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ie!==null)ze=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,He=ie.isBox3?ie.max.z-ie.min.z:1,We=ie.min.x,je=ie.min.y,at=ie.isBox3?ie.min.z:0;else{const Ut=Math.pow(2,-J);ze=Math.floor(Lt.width*Ut),Le=Math.floor(Lt.height*Ut),b.isDataArrayTexture?He=Lt.depth:b.isData3DTexture?He=Math.floor(Lt.depth*Ut):He=1,We=0,je=0,at=0}Z!==null?(qe=Z.x,xt=Z.y,It=Z.z):(qe=0,xt=0,It=0);const St=Ce.convert(V.format),Zt=Ce.convert(V.type);let ke;V.isData3DTexture?(ee.setTexture3D(V,0),ke=w.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ee.setTexture2DArray(V,0),ke=w.TEXTURE_2D_ARRAY):(ee.setTexture2D(V,0),ke=w.TEXTURE_2D),v.activeTexture(w.TEXTURE0),v.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,V.flipY),v.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),v.pixelStorei(w.UNPACK_ALIGNMENT,V.unpackAlignment);const hn=v.getParameter(w.UNPACK_ROW_LENGTH),dt=v.getParameter(w.UNPACK_IMAGE_HEIGHT),_n=v.getParameter(w.UNPACK_SKIP_PIXELS),Nn=v.getParameter(w.UNPACK_SKIP_ROWS),yi=v.getParameter(w.UNPACK_SKIP_IMAGES);v.pixelStorei(w.UNPACK_ROW_LENGTH,Lt.width),v.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Lt.height),v.pixelStorei(w.UNPACK_SKIP_PIXELS,We),v.pixelStorei(w.UNPACK_SKIP_ROWS,je),v.pixelStorei(w.UNPACK_SKIP_IMAGES,at);const ds=b.isDataArrayTexture||b.isData3DTexture,yt=V.isDataArrayTexture||V.isData3DTexture;if(b.isDepthTexture){const Ut=W.get(b),bi=W.get(V),Et=W.get(Ut.__renderTarget),Ei=W.get(bi.__renderTarget);v.bindFramebuffer(w.READ_FRAMEBUFFER,Et.__webglFramebuffer),v.bindFramebuffer(w.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let ps=0;ps<He;ps++)ds&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,W.get(b).__webglTexture,J,at+ps),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,W.get(V).__webglTexture,Ue,It+ps)),w.blitFramebuffer(We,je,ze,Le,qe,xt,ze,Le,w.DEPTH_BUFFER_BIT,w.NEAREST);v.bindFramebuffer(w.READ_FRAMEBUFFER,null),v.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(J!==0||b.isRenderTargetTexture||W.has(b)){const Ut=W.get(b),bi=W.get(V);v.bindFramebuffer(w.READ_FRAMEBUFFER,oe),v.bindFramebuffer(w.DRAW_FRAMEBUFFER,Y);for(let Et=0;Et<He;Et++)ds?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Ut.__webglTexture,J,at+Et):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Ut.__webglTexture,J),yt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,bi.__webglTexture,Ue,It+Et):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,bi.__webglTexture,Ue),J!==0?w.blitFramebuffer(We,je,ze,Le,qe,xt,ze,Le,w.COLOR_BUFFER_BIT,w.NEAREST):yt?w.copyTexSubImage3D(ke,Ue,qe,xt,It+Et,We,je,ze,Le):w.copyTexSubImage2D(ke,Ue,qe,xt,We,je,ze,Le);v.bindFramebuffer(w.READ_FRAMEBUFFER,null),v.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else yt?b.isDataTexture||b.isData3DTexture?w.texSubImage3D(ke,Ue,qe,xt,It,ze,Le,He,St,Zt,Lt.data):V.isCompressedArrayTexture?w.compressedTexSubImage3D(ke,Ue,qe,xt,It,ze,Le,He,St,Lt.data):w.texSubImage3D(ke,Ue,qe,xt,It,ze,Le,He,St,Zt,Lt):b.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Ue,qe,xt,ze,Le,St,Zt,Lt.data):b.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Ue,qe,xt,Lt.width,Lt.height,St,Lt.data):w.texSubImage2D(w.TEXTURE_2D,Ue,qe,xt,ze,Le,St,Zt,Lt);v.pixelStorei(w.UNPACK_ROW_LENGTH,hn),v.pixelStorei(w.UNPACK_IMAGE_HEIGHT,dt),v.pixelStorei(w.UNPACK_SKIP_PIXELS,_n),v.pixelStorei(w.UNPACK_SKIP_ROWS,Nn),v.pixelStorei(w.UNPACK_SKIP_IMAGES,yi),Ue===0&&V.generateMipmaps&&w.generateMipmap(ke),v.unbindTexture()},this.initRenderTarget=function(b){W.get(b).__webglFramebuffer===void 0&&ee.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ee.setTextureCube(b,0):b.isData3DTexture?ee.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ee.setTexture2DArray(b,0):ee.setTexture2D(b,0),v.unbindTexture()},this.resetState=function(){Q=0,$=0,re=null,v.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),n.unpackColorSpace=ht._getUnpackColorSpace()}}const $S=""+new URL("mm_idle-Cs2lI5JF.png",import.meta.url).href,KS=""+new URL("mm_lie_awake-KI5Hozmo.png",import.meta.url).href,ZS=""+new URL("mm_lie_deep-CL9mLsBC.png",import.meta.url).href,Ld=""+new URL("cloud-Chye_ObR.png",import.meta.url).href,Id='"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif',il=["小径座","拾光座","回廊座","消散座","牵挂座","绒毛座","月牙座","风铃座","棉花座","梦游座","春草座","奶油座","夜奔座","归途座","晚安座"];function JS(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}class QS{constructor(e){this.g=e,this.reset(0,1)}reset(e,n=1){const s=Math.max(4,Math.min(9,3+Math.round(e/5))),r=JS(n*7919+s*131);this.pts=[];let a=0;for(;this.pts.length<s&&a<500;){a++;const o=260+r()*440,l=150+r()*250;this.pts.every(c=>Math.hypot(c.x-o,c.y-l)>78)&&this.pts.push({x:o,y:l,ph:r()*6.28})}this.links=[],this.sel=-1,this.t=0,this.flash=0}onPointer(e,n){if(n>500&&n<556){if(e>300&&e<440)return this.links=[],this.sel=-1,null;if(e>520&&e<680)return"done"}let s=-1,r=44;if(this.pts.forEach((o,l)=>{const c=Math.hypot(o.x-e,o.y-n);c<r&&(r=c,s=l)}),s<0)return null;if(this.sel<0)return this.sel=s,this.g.audio.pluck(),null;if(this.sel===s)return this.sel=-1,null;const a=[Math.min(this.sel,s),Math.max(this.sel,s)].join("-");return this.links.some(o=>o.key===a)||(this.links.push({a:this.sel,b:s,key:a}),this.g.audio.ding(),this.flash=.4),this.sel=s,null}update(e){this.t+=e,this.flash>0&&(this.flash-=e)}data(){return{name:il[(this.g.nights-1+il.length)%il.length],night:this.g.nights,pts:this.pts.map(n=>[+(n.x/960).toFixed(4),+(n.y/600).toFixed(4)]),links:this.links.map(n=>[n.a,n.b])}}draw(e){const n=this.t,s=e.createLinearGradient(0,0,0,600);s.addColorStop(0,"#221C40"),s.addColorStop(1,"#453A72"),e.fillStyle=s,e.fillRect(0,0,960,600);for(let a=0;a<70;a++){const o=a*173%960,l=a*97%600,c=.25+.35*Math.abs(Math.sin(n*1.4+a));e.fillStyle=`rgba(255,246,224,${c.toFixed(3)})`,Fe(e,o,l,1+a%3*.5),e.fill()}cr(e,"把星星连成你的星座",480,68,28,K.gold,700),cr(e,"点两颗星星就能连成一条线 · 连好后挂进棉棉的房间",480,100,15,"rgba(245,200,150,0.75)",500),e.lineCap="round";for(const a of this.links){const o=this.pts[a.a],l=this.pts[a.b];e.strokeStyle="rgba(245,200,150,0.85)",e.lineWidth=2.5,e.beginPath(),e.moveTo(o.x,o.y),e.lineTo(l.x,l.y),e.stroke();const c=n*.5%1;e.fillStyle="rgba(255,246,224,0.9)",Fe(e,o.x+(l.x-o.x)*c,o.y+(l.y-o.y)*c,2.4),e.fill()}if(this.sel>=0){const a=this.pts[this.sel];e.strokeStyle=`rgba(245,185,197,${(.35+.2*Math.sin(n*6)).toFixed(3)})`,e.lineWidth=2,e.setLineDash([6,8]),e.beginPath(),e.arc(a.x,a.y,30+4*Math.sin(n*5),0,Math.PI*2),e.stroke(),e.setLineDash([])}this.pts.forEach((a,o)=>{const l=1+.14*Math.sin(n*2.4+a.ph),c=o===this.sel;if(c){const f=e.createRadialGradient(a.x,a.y,2,a.x,a.y,34);f.addColorStop(0,"rgba(245,185,197,0.5)"),f.addColorStop(1,"rgba(245,185,197,0)"),e.fillStyle=f,Fe(e,a.x,a.y,34),e.fill()}e.fillStyle=c?K.sakura:K.gold,as(e,a.x,a.y,13*l,n*.4+a.ph),e.fill(),e.fillStyle="rgba(255,250,240,0.9)",Jn(e,a.x,a.y,5*l,-n*.5),e.fill()});const r=this.links.length>0;e.fillStyle="rgba(255,249,241,0.16)",Re(e,300,500,140,56,26),e.fill(),e.strokeStyle="rgba(245,200,150,0.5)",e.lineWidth=2,Re(e,300,500,140,56,26),e.stroke(),cr(e,"清空",370,528,19,K.gold,600),e.fillStyle=r?K.sakura:"rgba(255,249,241,0.16)",Re(e,520,500,160,56,26),e.fill(),e.strokeStyle=r?K.brown:"rgba(245,200,150,0.5)",e.lineWidth=2.5,Re(e,520,500,160,56,26),e.stroke(),cr(e,r?"完成 ✦":"跳过",600,528,19,r?K.brown:K.gold,700),cr(e,`已连 ${this.links.length} 条线`,480,578,14,"rgba(245,200,150,0.6)",500)}}function Ud(i,e=256){const n=document.createElement("canvas");n.width=n.height=e;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,e);r.addColorStop(0,"#2A2450"),r.addColorStop(1,"#443A6E"),s.fillStyle=r,s.fillRect(0,0,e,e);for(let M=0;M<40;M++)s.fillStyle="rgba(255,246,224,0.4)",s.beginPath(),s.arc(M*71%e,M*53%e,.8,0,Math.PI*2),s.fill();const a=e*.16,o=i.pts.map(M=>M[0]),l=i.pts.map(M=>M[1]),c=Math.min(...o),f=Math.max(...o),h=Math.min(...l),u=Math.max(...l),p=f-c||1,d=u-h||1,_=M=>[a+(M[0]-c)/p*(e-a*2),a+(M[1]-h)/d*(e-a*2)*.82+e*.04];s.lineCap="round",s.strokeStyle="rgba(245,200,150,0.9)",s.lineWidth=e*.012;for(const[M,g]of i.links){if(!i.pts[M]||!i.pts[g])continue;const m=_(i.pts[M]),y=_(i.pts[g]);s.beginPath(),s.moveTo(m[0],m[1]),s.lineTo(y[0],y[1]),s.stroke()}for(const M of i.pts){const[g,m]=_(M);s.fillStyle="#F5C896",jS(s,g,m,e*.028),s.fill()}return s.fillStyle="rgba(255,246,224,0.92)",s.font=`700 ${Math.round(e*.085)}px ${Id}`,s.textAlign="center",s.textBaseline="middle",s.fillText(i.name||"星座",e/2,e*.93),n}function jS(i,e,n,s){i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+Math.PI/5*r,o=r%2===0?s:s*.45,l=e+Math.cos(a)*o,c=n+Math.sin(a)*o;r===0?i.moveTo(l,c):i.lineTo(l,c)}i.closePath()}function cr(i,e,n,s,r,a,o=600,l="center"){i.fillStyle=a,i.font=`${o} ${r}px ${Id}`,i.textAlign=l,i.textBaseline="middle",i.fillText(e,n,s)}const Ie={wallPink:"#F7D3DC",wallPinkLight:"#FCEAEF",cream:"#FFF9F1",bedPink:"#F2A9BC",bedPinkDeep:"#E890A6",sofaPink:"#F4B3C2",bowPink:"#EE9CB0",wood:"#E3BE94",woodDark:"#C99C6E",gold:"#E8C07A",goldDeep:"#D4A55C",inkSoft:"#9A8590",mint:"#BFDDBE",lavender:"#C9B9DF",mist:"#A9D6DF",glowWarm:"#FFE9BC"},ct={_paper(i,e,n,s=.05){for(let r=0;r<e*n*.12;r++){const a=Math.random()*e,o=Math.random()*n;i.fillStyle=Math.random()>.5?`rgba(255,255,255,${s})`:`rgba(120,100,110,${s})`,i.fillRect(a,o,1.5,1.5)}},stripes(i=Ie.wallPink,e=Ie.wallPinkLight){const s=document.createElement("canvas");s.width=s.height=512;const r=s.getContext("2d");r.fillStyle=e,r.fillRect(0,0,512,512);const a=512/10;r.fillStyle=i;for(let l=0;l<10;l+=2)r.beginPath(),r.moveTo(l*a+Math.random()*3,0),r.lineTo(l*a+a+Math.random()*3,0),r.lineTo(l*a+a-Math.random()*3,512),r.lineTo(l*a-Math.random()*3,512),r.closePath(),r.fill();ct._paper(r,512,512,.06);const o=new hi(s);return o.wrapS=o.wrapT=Dr,o.colorSpace=Pt,o},wood(i=Ie.wood,e=Ie.woodDark){const s=document.createElement("canvas");s.width=s.height=512;const r=s.getContext("2d");r.fillStyle=i,r.fillRect(0,0,512,512),r.strokeStyle=e,r.globalAlpha=.5,r.lineWidth=2;for(let o=0;o<512;o+=64)r.beginPath(),r.moveTo(0,o),r.lineTo(512,o+(Math.random()-.5)*4),r.stroke();r.globalAlpha=.22,r.lineWidth=1;for(let o=0;o<50;o++){const l=Math.random()*512;r.beginPath(),r.moveTo(0,l);for(let c=0;c<512;c+=32)r.lineTo(c,l+Math.sin(c*.05)*3);r.stroke()}r.globalAlpha=1,ct._paper(r,512,512,.05);const a=new hi(s);return a.wrapS=a.wrapT=Dr,a.colorSpace=Pt,a},soft(i){const n=document.createElement("canvas");n.width=n.height=256;const s=n.getContext("2d");s.fillStyle=i,s.fillRect(0,0,256,256),ct._paper(s,256,256,.07);const r=new hi(n);return r.colorSpace=Pt,r},windowGlow(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256*.6,10,256/2,256*.6,256*.7);s.addColorStop(0,"#FFF6DC"),s.addColorStop(.55,"#FFE9B8"),s.addColorStop(1,"#F8D9A8"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new hi(e);return r.colorSpace=Pt,r}};class ey{constructor(e,n){if(this.canvas=e,this.g=n,this.scene=new Mg,this.scene.background=new lt("#FFFDFA"),this.camera=new io(-5,5,5,-5,.1,80),this.camera.position.set(6.4,6,6.4),this.camera.lookAt(-.2,.9,-.4),this.renderer=new YS({canvas:e,antialias:!0,alpha:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ju,this.done={chime:!1,curtain:!1,lamp:!1,cup:!1,blanket:!1},this.anim={chime:0,curtain:0,lamp:0,cup:0,blanket:0},this.t=0,this.morning=!1,this.particles=[],this.interactives=[],this.placedFurniture=new Set,this.furnitureGroup=null,this.outfitGroup=null,this.sheepSprite=null,this.souvenirSlots=[],this.souvenirsOnShelf=[],this.skyDusk=null,this.skyDawn=null,this.cloudSprites=[],this.starSprites=[],this.constellationSlots=[{x:-3.4,y:2.42,z:-1.5},{x:-3.4,y:2.42,z:-.1},{x:-3.4,y:2.42,z:1.3}],this.constellationArts=[],this.curtains=[],this.cupMesh=null,this.blanketMesh=null,this.lampShade=null,this.lampLight=null,this.chimeGroup=null,this.chimeSwing=0,this.itemWorldPos={curtain:new G(-1.6,1.9,-2.8),chime:new G(.1,2.55,-1),lamp:new G(-2.8,1.5,-.9),cup:new G(-.35,.66,.75),blanket:new G(1.25,.6,-1.9),bed:new G(1.5,.75,-1.9)},this.setupLights(),this.buildBackdrop(),this.buildRoom(),this.buildSheep(),this.raycaster=new Jg,this.pointer=new Ze,this.setSize(e.width,e.height),n.inventory&&this.applyInventory(n),n.constellations)for(const s of n.constellations.slice(-3))this.addConstellationArt(s)}addConstellationArt(e){if(!e||!e.pts||!e.pts.length)return;const n=this.constellationSlots[this.constellationArts.length%3];if(!n)return;if(this.constellationArts.length>=3){const l=this.constellationArts.shift();l&&(this.scene.remove(l),l.traverse(c=>{var f,h,u,p;c.material&&((h=(f=c.material).dispose)==null||h.call(f)),c.geometry&&((p=(u=c.geometry).dispose)==null||p.call(u))}))}const s=new an,r=new ye(new pt(.06,.78,.78),this.mat(Ie.gold));s.add(r);const a=new hi(Ud(e,256));a.colorSpace=Pt;const o=new ye(new ui(.66,.66),new Ns({map:a}));o.position.set(.04,0,0),o.rotation.y=Math.PI/2,s.add(o),s.position.set(n.x,n.y,n.z),this.scene.add(s),this.constellationArts.push(s)}requiredDone(){return this.done.curtain&&this.done.cup&&this.done.blanket}doneCount(){return Object.values(this.done).filter(Boolean).length}mat(e,n={}){const{tex:s=null,...r}=n;return new hh({color:e,map:s,...r})}setupLights(){this.ambient=new $g("#FFF3E8",.92),this.scene.add(this.ambient);const e=new Yg("#FFF0DC",.5);e.position.set(-3.5,5,3),e.castShadow=!0,e.shadow.mapSize.set(1024,1024),e.shadow.camera.left=-7,e.shadow.camera.right=7,e.shadow.camera.top=7,e.shadow.camera.bottom=-7,e.shadow.bias=-.0015,this.scene.add(e),this.lampLight=new Xg("#FFE0A8",.55,8,1.6),this.lampLight.position.set(-2.8,1.5,-.9),this.scene.add(this.lampLight),this.scene.add(new Vg("#FFF6EC","#E6CDB4",.35))}buildRoom(){const e=new an,n=ct.wood();n.repeat.set(3,2.6);const s=new ye(new pt(7,.18,6),this.mat("#FFFFFF",{tex:n}));s.position.set(0,-.09,0),s.receiveShadow=!0,e.add(s);const r=ct.stripes();r.repeat.set(2.4,1);const a=ct.stripes();a.repeat.set(2,1);const o=new ye(new pt(7,3.4,.12),this.mat("#FFFFFF",{tex:r}));o.position.set(0,1.7,-3),o.receiveShadow=!0,e.add(o);const l=new ye(new pt(.12,3.4,6),this.mat("#FFFFFF",{tex:a}));l.position.set(-3.5,1.7,0),l.receiveShadow=!0,e.add(l);const c=this.mat(Ie.cream),f=new ye(new pt(7,.14,.05),c);f.position.set(0,.07,-2.93),e.add(f);const h=new ye(new pt(.05,.14,6),c);h.position.set(-3.43,.07,0),e.add(h),this.buildWindow(e),this.buildBed(e),this.buildSofa(e),this.buildFloorLamp(e),this.buildTeaTable(e),this.buildWallDecor(e),this.buildCloudMobile(e),this.buildShelf(e),this.addProxy(e,"curtain",-1.6,1.9,-2.8,.85),this.addProxy(e,"chime",.1,2.55,-1,.6),this.addProxy(e,"lamp",-2.8,1.5,-.9,.6),this.addProxy(e,"cup",-.35,.7,.75,.42),this.addProxy(e,"blanket",1.25,.62,-1.9,.7),this.addProxy(e,"bed",1.5,.7,-1.9,.75),this.scene.add(e),this.furnitureGroup=new an,this.scene.add(this.furnitureGroup)}addProxy(e,n,s,r,a,o){const l=new ye(new Mn(o,8,8),new Ns({visible:!1}));l.position.set(s,r,a),l.userData={key:n},this.interactives.push(l),e.add(l)}buildWindow(e){const n=this.mat("#FFFFFF",{tex:ct.wood(Ie.wood,Ie.woodDark)}),s=new ye(new pt(2.1,1.7,.12),n);s.position.set(-1.6,1.9,-2.92),s.castShadow=!0,e.add(s);const r=new ye(new ui(1.85,1.45),new Ns({map:ct.windowGlow()}));r.position.set(-1.6,1.9,-2.85),e.add(r);const a=this.mat(Ie.wood),o=new ye(new pt(.07,1.45,.08),a);o.position.set(-1.6,1.9,-2.83),e.add(o);const l=new ye(new pt(1.85,.07,.08),a);l.position.set(-1.6,1.9,-2.83),e.add(l);const c=new ye(new Ot(.03,.03,2.5,8),this.mat(Ie.woodDark));c.rotation.z=Math.PI/2,c.position.set(-1.6,2.85,-2.8),e.add(c);const f=this.mat(Ie.cream,{tex:ct.soft(Ie.cream),transparent:!0,opacity:.94});for(const[h,u]of[[0,-2.42],[1,-.78]]){const p=new ye(new pt(.52,1.75,.07),f);p.position.set(u,1.95,-2.76),p.castShadow=!0,p.userData={key:"curtain"},this.interactives.push(p),e.add(p),this.curtains.push(p);const d=new ye(new Qi(.15,.03,8,16),this.mat(Ie.bowPink));d.position.set(u,1.55,-2.72),d.rotation.y=Math.PI/2,e.add(d)}}buildBed(e){const n=this.mat("#FFFFFF",{tex:ct.wood()}),s=new ye(new pt(2,.42,1.35),this.mat(Ie.bedPink,{tex:ct.soft(Ie.bedPink)}));s.position.set(1.5,.24,-1.9),s.castShadow=!0,s.receiveShadow=!0,e.add(s);for(const[f,h]of[[.62,-1.32],[.62,-2.48],[2.38,-1.32],[2.38,-2.48]]){const u=new ye(new Ot(.07,.06,.2,8),n);u.position.set(f,.06,h),e.add(u)}const r=this.mat(Ie.bedPink,{tex:ct.soft(Ie.bedPink)}),a=new ye(new pt(.16,.75,1.35),r);a.position.set(2.52,.62,-1.9),a.castShadow=!0,e.add(a);for(const[f,h]of[[-.42,.28],[0,.34],[.42,.28]]){const u=new ye(new Mn(h,14,14),r);u.scale.set(.5,1,1),u.position.set(2.52,1,-1.9+f),u.castShadow=!0,e.add(u)}const o=new ye(new pt(1.92,.16,1.26),this.mat(Ie.cream,{tex:ct.soft(Ie.cream)}));o.position.set(1.5,.53,-1.9),o.castShadow=!0,e.add(o);const l=new ye(new pt(.42,.16,.62),this.mat("#FFFFFF",{tex:ct.soft("#FFFFFF")}));l.position.set(2.22,.68,-1.9),l.castShadow=!0,e.add(l);const c=new ye(new pt(1.25,.09,1.2),this.mat(Ie.bedPinkDeep,{tex:ct.soft(Ie.bedPinkDeep)}));c.position.set(1.1,.62,-1.9),c.castShadow=!0,c.visible=!1,c.userData={key:"blanket"},this.interactives.push(c),e.add(c),this.blanketMesh=c}buildSheep(){const e=new dh;this.sheepTex={};let n=0;const s=(a,o,l)=>e.load(o,c=>{c.colorSpace=Pt,this.sheepTex[a]=c,n++,n===2&&l()}),r=()=>{const a=this.sheepTex.awake,o=new pr({map:a,transparent:!0}),l=new na(o),c=.82;l.scale.set(c*(a.image.width/a.image.height),c,1),l.position.set(1.45,.61+c/2,-1.8),l.userData={key:"sheep"},this.scene.add(l),this.interactives.push(l),this.sheepSprite=l,this.sheepBaseH=c,this.outfitGroup=new an,this.outfitGroup.position.copy(l.position),this.scene.add(this.outfitGroup),this.g.equipped&&(this.equipSkin(this.g.equipped.skin),this.equipOutfit(this.g.equipped.outfit))};s("awake",KS,r),s("sleep",ZS,r)}setSheepSleeping(e){if(!this.sheepSprite||!this.sheepTex)return;const n=e?this.sheepTex.sleep:this.sheepTex.awake;if(!n||this.sheepSprite.material.map===n)return;this.sheepSprite.material.map=n,this.sheepSprite.material.needsUpdate=!0;const s=this.sheepBaseH;this.sheepSprite.scale.set(s*(n.image.width/n.image.height),s,1)}buildSofa(e){const n=new an,s=this.mat(Ie.sofaPink,{tex:ct.soft(Ie.sofaPink)}),r=new ye(new pt(1,.34,.95),s);r.position.y=.42,r.castShadow=!0,n.add(r);const a=new ye(new pt(.24,.72,.95),s);a.position.set(-.38,.72,0),a.castShadow=!0,n.add(a);for(const l of[-.52,.52]){const c=new ye(new Ot(.17,.17,1,14),s);c.rotation.z=Math.PI/2,c.position.set(.02,.6,l),c.castShadow=!0,n.add(c)}const o=new ye(new pt(.86,.16,.8),this.mat("#F9C6D2",{tex:ct.soft("#F9C6D2")}));o.position.set(.05,.6,0),o.castShadow=!0,n.add(o),this.addBow(n,.42,.62,.52,.5);for(const[l,c]of[[-.32,-.36],[-.32,.36],[.36,-.36],[.36,.36]]){const f=new ye(new Ot(.05,.04,.26,8),this.mat(Ie.woodDark));f.position.set(l,.13,c),n.add(f)}n.position.set(-1.45,0,-.55),n.rotation.y=-.25,e.add(n)}addBow(e,n,s,r,a=1){const o=new an,l=this.mat(Ie.bowPink,{tex:ct.soft(Ie.bowPink)});for(const f of[-1,1]){const h=new ye(new Os(.09,.16,10),l);h.rotation.z=f*Math.PI/2,h.position.x=f*.1,o.add(h)}const c=new ye(new Mn(.05,10,10),l);return o.add(c),o.scale.setScalar(a),o.position.set(n,s,r),e.add(o),o}buildFloorLamp(e){const n=new an,s=new ye(new Ot(.22,.26,.06,16),this.mat(Ie.cream));s.position.y=.03,s.castShadow=!0,n.add(s);const r=new ye(new Ot(.035,.035,1.35,10),this.mat(Ie.cream));r.position.y=.72,n.add(r);const a=new ye(new Ot(.3,.42,.42,18,1,!0),new hh({color:Ie.sofaPink,map:ct.soft(Ie.sofaPink),side:Cn,emissive:Ie.glowWarm,emissiveIntensity:.15}));a.position.y=1.55,a.castShadow=!0,n.add(a),this.lampShade=a,this.addBow(n,0,1.42,.4,.75),this.addBow(n,0,.95,.05,.55),n.position.set(-2.8,0,-.9),e.add(n)}buildTeaTable(e){const n=new an,s=this.mat("#FFFFFF",{tex:ct.wood()}),r=new ye(new pt(1.15,.09,.7),s);r.position.y=.52,r.castShadow=!0,r.receiveShadow=!0,n.add(r);for(const[p,d]of[[-.46,-.24],[-.46,.24],[.46,-.24],[.46,.24]]){const _=new ye(new pt(.07,.52,.07),s);_.position.set(p,.26,d),n.add(_)}const a=this.mat("#FFFFFF",{tex:ct.soft("#FFFFFF")});for(const p of[-1,1]){const d=new ye(new pt(.26,.02,.34),a);d.position.set(.2+p*.14,.58,-.02),d.rotation.z=p*.06,n.add(d)}const o=new ye(new pt(.05,.03,.34),this.mat(Ie.bowPink));o.position.set(.2,.585,-.02),n.add(o);const l=new an,c=new ye(new Ot(.1,.08,.13,16),this.mat("#FFFFFF",{tex:ct.soft("#FFFFFF")}));c.position.y=.065,c.castShadow=!0,l.add(c);const f=new ye(new Ot(.085,.085,.01,16),this.mat("#C89B72"));f.position.y=.125,l.add(f);const h=new ye(new Qi(.05,.014,8,14),this.mat("#FFFFFF"));h.position.set(.11,.07,0),h.rotation.y=Math.PI/2,l.add(h);const u=new ye(new Ot(.15,.14,.02,16),this.mat("#FFFFFF"));l.add(u),l.position.set(-.3,.56,.12),l.userData={key:"cup"},this.interactives.push(l),n.add(l),this.cupMesh=l,n.position.set(-.35,0,.75),n.rotation.y=.12,e.add(n)}buildWallDecor(e){const n=[{x:.35,y:2.3,w:.5,h:.4,inner:Ie.mist},{x:1,y:2.45,w:.42,h:.34,inner:"#F8DCE4"},{x:.95,y:1.9,w:.36,h:.44,inner:Ie.mint}];for(const s of n){const r=new ye(new pt(s.w+.07,s.h+.07,.05),this.mat(Ie.gold));r.position.set(s.x,s.y,-2.92),r.castShadow=!0,e.add(r);const a=new ye(new ui(s.w,s.h),this.mat(s.inner,{tex:ct.soft(s.inner)}));a.position.set(s.x,s.y,-2.885),e.add(a)}for(const[s,r]of[[1.62,2.5],[1.75,1.95],[-.25,2.55],[2.1,2.25]])this.addBow(e,s,r,-2.89,.85)}buildCloudMobile(e){const n=new an,s=this.mat("#FFFFFF",{tex:ct.soft("#FFFFFF")});for(const[a,o]of[[-.3,1],[.42,.78]]){const l=new an;for(const[c,f,h]of[[0,0,.19],[.17,-.03,.14],[-.17,-.03,.13],[.05,.1,.12]]){const u=new ye(new Mn(h,12,12),s);u.position.set(c,f,0),l.add(u)}l.position.set(a,0,0),l.scale.setScalar(o),n.add(l)}const r=[{x:-.42,len:.42,kind:"star",col:Ie.gold},{x:-.14,len:.62,kind:"star",col:Ie.gold},{x:.14,len:.5,kind:"moon",col:Ie.goldDeep},{x:.42,len:.66,kind:"heart",col:Ie.bowPink}];for(const a of r){const o=new ye(new Ot(.006,.006,a.len,6),this.mat(Ie.inkSoft));o.position.set(a.x,-a.len/2-.1,0),n.add(o);let l;a.kind==="star"?l=new ye(new br(.09,0),this.mat(a.col,{emissive:a.col,emissiveIntensity:.2})):a.kind==="moon"?l=new ye(new Qi(.08,.032,8,14,Math.PI*1.35),this.mat(a.col)):(l=new ye(new Mn(.075,12,12),this.mat(a.col)),l.scale.set(1,.9,.7)),l.position.set(a.x,-a.len-.14,0),n.add(l)}n.position.set(.1,2.72,-1),n.userData={key:"chime"},this.interactives.push(n),e.add(n),this.chimeGroup=n}buildShelf(e){const n=new ye(new pt(.24,.07,1.5),this.mat("#FFFFFF",{tex:ct.wood()}));n.position.set(-3.32,1.75,-.6),n.castShadow=!0,e.add(n);for(const s of[-.55,.55]){const r=new ye(new pt(.06,.2,.05),this.mat(Ie.woodDark));r.position.set(-3.36,1.65,-.6+s),e.add(r)}this.souvenirSlots=[];for(let s=0;s<5;s++)this.souvenirSlots.push(new G(-3.3,1.87,-1.15+s*.28))}makeSkyTexture(e){const n=document.createElement("canvas");n.width=2,n.height=512;const s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,512);for(const[o,l]of e)r.addColorStop(o,l);s.fillStyle=r,s.fillRect(0,0,2,512);const a=new hi(n);return a.colorSpace=Pt,a}buildBackdrop(){this.skyDusk=this.makeSkyTexture([[0,"#8B7FB8"],[.38,"#C99DB8"],[.62,"#F0B8C0"],[1,"#F8D9B8"]]),this.skyDawn=this.makeSkyTexture([[0,"#9FC8E8"],[.45,"#F8D9C8"],[.75,"#FBE3C4"],[1,"#FFF1DC"]]),this.scene.background=this.skyDusk;const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(128,128,8,128,128,128);s.addColorStop(0,"rgba(255,240,200,1)"),s.addColorStop(.35,"rgba(255,214,160,0.85)"),s.addColorStop(1,"rgba(255,200,150,0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new hi(e);r.colorSpace=Pt;const a=new na(new pr({map:r,transparent:!0,depthWrite:!1}));a.scale.set(7,7,1),a.position.set(-13,6.5,-13),this.scene.add(a),this.sunSprite=a;const o=new dh().load(Ld);o.colorSpace=Pt;const l=[[-1,-2.4,1.5,4.6],[3.5,-2,-2.5,3.4],[-4,-2.8,-1,3.8],[-9,-.6,-7,4.2],[6,-1.2,-9,3],[8,.4,4,2.6],[-10,1.6,2,2.4],[2,2.8,-11,3.2],[-6,3.4,-9,2.2]];for(const[y,C,S,A]of l){const E=new pr({map:o,transparent:!0,opacity:.92,depthWrite:!1}),P=new na(E);P.scale.set(A,A*.42,1),P.position.set(y,C,S),P.userData={baseX:y,baseY:C,speed:.08+Math.random()*.1,ph:Math.random()*6.28},this.scene.add(P),this.cloudSprites.push(P)}const c=document.createElement("canvas");c.width=1024,c.height=256;const f=c.getContext("2d");f.fillStyle="rgba(58,48,88,0.85)";let h=0;for(;h<1024;){const y=30+Math.random()*60,C=60+Math.random()*140;f.fillRect(h,256-C,y,C),f.fillStyle="rgba(245,200,150,0.9)";for(let S=256-C+12;S<246;S+=18)for(let A=h+6;A<h+y-6;A+=14)Math.random()<.3&&f.fillRect(A,S,4,6);f.fillStyle="rgba(58,48,88,0.85)",h+=y+4}const u=new hi(c);u.colorSpace=Pt;const p=new ye(new ui(20,5),new Ns({map:u,transparent:!0,depthWrite:!1}));p.position.set(-2,1.6,-9.5),this.scene.add(p);const d=p.clone();d.rotation.y=Math.PI/2,d.position.set(-9.5,1.6,-2),this.scene.add(d);const _=document.createElement("canvas");_.width=_.height=64;const M=_.getContext("2d"),g=M.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,"rgba(255,246,220,1)"),g.addColorStop(.3,"rgba(255,232,180,0.7)"),g.addColorStop(1,"rgba(255,220,160,0)"),M.fillStyle=g,M.fillRect(0,0,64,64);const m=new hi(_);m.colorSpace=Pt;for(let y=0;y<14;y++){const C=new pr({map:m,transparent:!0,depthWrite:!1}),S=new na(C),A=.25+Math.random()*.5;S.scale.set(A,A,1),S.position.set(-16+Math.random()*28,5.5+Math.random()*5,-14+Math.random()*10),S.userData={ph:Math.random()*6.28},this.scene.add(S),this.starSprites.push(S)}}placeFurniture(e){if(this.placedFurniture.has(e)||!this.furnitureGroup)return;this.placedFurniture.add(e);const n=this.furnitureGroup,s=r=>(r.castShadow=!0,n.add(r),r);if(e==="floor_lamp")s(new ye(new Ot(.035,.035,1.2,10),this.mat(Ie.cream))).position.set(2.7,.6,.7),s(new ye(new Os(.3,.34,16),this.mat(Ie.gold,{emissive:Ie.glowWarm,emissiveIntensity:.25}))).position.set(2.7,1.4,.7);else if(e==="beanbag"){const r=s(new ye(new Mn(.42,16,14),this.mat(Ie.lavender,{tex:ct.soft(Ie.lavender)})));r.scale.set(1.2,.72,1.15),r.position.set(.85,.28,1.5)}else if(e==="tea_table"){s(new ye(new Ot(.34,.34,.07,16),this.mat("#FFFFFF",{tex:ct.wood()}))).position.set(-2.3,.46,1.5);for(const a of[0,2.09,4.19])s(new ye(new Ot(.03,.03,.46,8),this.mat(Ie.woodDark))).position.set(-2.3+Math.cos(a)*.22,.23,1.5+Math.sin(a)*.22)}else if(e==="painting"){s(new ye(new pt(.9,.66,.06),this.mat(Ie.gold))).position.set(-.85,2.25,-2.92);const a=new ye(new ui(.8,.56),this.mat(Ie.mist,{tex:ct.soft(Ie.mist)}));a.position.set(-.85,2.25,-2.885),n.add(a)}else if(e==="vase"){s(new ye(new Ot(.08,.11,.26,14),this.mat(Ie.mist,{tex:ct.soft(Ie.mist)}))).position.set(-.62,.66,.62);for(const[a,o,l]of[[0,0,Ie.bowPink],[.06,.04,Ie.gold],[-.05,.05,"#FFFFFF"]])s(new ye(new Mn(.055,10,10),this.mat(l))).position.set(-.62+a,.86,.62+o)}else if(e==="cloud_pillow"){const r=s(new ye(new Mn(.2,14,12),this.mat("#FFFFFF",{tex:ct.soft("#FFFFFF")})));r.scale.set(1.3,.62,1.1),r.position.set(.78,.72,-1.55)}else if(e==="music_box")s(new ye(new pt(.24,.16,.2),this.mat("#FFFFFF",{tex:ct.wood()}))).position.set(.02,.63,.95),s(new ye(new br(.06,0),this.mat(Ie.gold,{emissive:Ie.gold,emissiveIntensity:.3}))).position.set(.02,.77,.95);else if(e==="star_rug"){const r=new ye(new Wc(.62,28),this.mat(Ie.lavender,{tex:ct.soft(Ie.lavender),side:Cn}));r.rotation.x=-Math.PI/2,r.position.set(.5,.012,.9),r.receiveShadow=!0,n.add(r);const a=new ye(new br(.2,0),this.mat(Ie.gold));a.scale.set(1,.12,1),a.position.set(.5,.03,.9),n.add(a)}}equipSkin(e){this.skin="cream",this.sheepSprite&&this.sheepSprite.material.color.set("#FFFFFF")}equipOutfit(e){if(this.outfit=e||null,!!this.outfitGroup){for(;this.outfitGroup.children.length;)this.outfitGroup.remove(this.outfitGroup.children[0]);if(e){if(e==="bow"){const n=this.addBow(this.outfitGroup,-.02,.2,.08,.75);n.rotation.z=.2}else if(e==="nightcap"){const n=new ye(new Os(.13,.27,12),this.mat(Ie.lavender,{tex:ct.soft(Ie.lavender)}));n.position.set(.06,.26,.06),n.rotation.z=-.42,this.outfitGroup.add(n);const s=new ye(new Mn(.055,10,10),this.mat("#FFFFFF"));s.position.set(.18,.36,.06),this.outfitGroup.add(s)}else if(e==="scarf"){const n=new ye(new Qi(.12,.045,10,18),this.mat(Ie.mint,{tex:ct.soft(Ie.mint)}));n.position.set(-.02,.02,.06),n.rotation.x=Math.PI/2.6,this.outfitGroup.add(n)}else if(e==="flower_crown"){const n=[Ie.bowPink,Ie.gold,"#FFFFFF",Ie.bowPink,Ie.gold];for(let s=0;s<5;s++){const r=Math.PI*(.1+s*.2),a=new ye(new Mn(.042,10,10),this.mat(n[s]));a.position.set(.05+Math.cos(r)*.15,.16+Math.sin(r)*.06,.07),this.outfitGroup.add(a)}}else if(e==="halo"){const n=new ye(new Qi(.16,.026,10,22),this.mat(Ie.gold,{emissive:Ie.gold,emissiveIntensity:.55}));n.position.set(.05,.34,.05),n.rotation.x=Math.PI/2.1,this.outfitGroup.add(n)}}}}setRestQuality(e){var n;this.restQuality=e===0?"perfect":e>3?"restless":"normal",this.restQuality==="perfect"&&this.sheepSprite&&((n=this.sheepTex)!=null&&n.sleep)&&(this.sheepSprite.material.map=this.sheepTex.sleep,this.sheepSprite.material.needsUpdate=!0)}applyInventory(e){var n,s;for(const r of e.inventory.furniture)this.placeFurniture(r);this.sheepSprite&&(this.equipSkin((n=e.equipped)==null?void 0:n.skin),this.equipOutfit((s=e.equipped)==null?void 0:s.outfit))}addSouvenir(e){const n=this.souvenirSlots.shift();if(!n)return;let s;e==="月光瓶"?s=new ye(new Ot(.07,.07,.2,12),this.mat(Ie.mist,{tex:ct.soft(Ie.mist)})):e==="星砂"?s=new ye(new Os(.09,.16,12),this.mat(Ie.gold)):s=new ye(new Ot(.02,.02,.18,8),this.mat(Ie.mint)),s.position.copy(n),s.position.y+=.1,s.castShadow=!0,this.scene.add(s),this.souvenirsOnShelf.push(s)}onPointer(e,n,s){const r=(e-s.left)/s.width*2-1,a=-((n-s.top)/s.height)*2+1;this.pointer.set(r,a),this.raycaster.setFromCamera(this.pointer,this.camera);const o=this.raycaster.intersectObjects(this.interactives,!0);for(const p of o){let d=p.object;for(;d&&!d.userData.key;)d=d.parent;if(!d)continue;const _=d.userData.key;if(_==="musicbox")return this.g.audio.musicBoxTune&&this.g.audio.musicBoxTune(),this.spawnParticles(p.point),null;if(_==="bed"||_==="sheep"){if(this.requiredDone())return"bed_click";continue}if(!this.done[_])return this.trigger(_,p.point)}const l=e-s.left,c=n-s.top,f=Math.max(46,s.width*.052);let h=null,u=1/0;for(const[p,d]of Object.entries(this.itemWorldPos)){if(p==="bed"||this.done[p])continue;const _=d.clone().project(this.camera),M=(_.x+1)/2*s.width,g=(1-_.y)/2*s.height,m=Math.hypot(l-M,c-g);m<f&&m<u&&(u=m,h=p)}if(h)return this.trigger(h,this.itemWorldPos[h]);if(this.requiredDone()){const p=this.itemWorldPos.bed.clone().project(this.camera),d=(p.x+1)/2*s.width,_=(1-p.y)/2*s.height;if(Math.hypot(l-d,c-_)<f*1.7)return"bed_click"}return null}trigger(e,n){return this.done[e]=!0,e==="chime"?(this.g.flags.windChime=!0,this.chimeSwing=1,this.g.audio.chime()):e==="lamp"?(this.g.flags.starLamp=!0,this.g.audio.ding()):this.g.audio.pluck(),this.spawnParticles(n),this.requiredDone()?(this.g.audio.sparkle(),"hint_bed"):"hint_progress"}spawnParticles(e){const s=new Kt,r=new Float32Array(14*3),a=[];for(let l=0;l<14;l++)r[l*3]=e.x,r[l*3+1]=e.y,r[l*3+2]=e.z,a.push({x:(Math.random()-.5)*.03,y:Math.random()*.04+.02,z:(Math.random()-.5)*.03});s.setAttribute("position",new bn(r,3));const o=new Dg(s,new xd({color:Ie.bowPink,size:.075,transparent:!0}));this.scene.add(o),this.particles.push({pts:o,vel:a,life:1})}projectItems(e){const n={};for(const[s,r]of Object.entries(this.itemWorldPos)){const a=r.clone().project(this.camera),o=(a.x+1)/2*this.canvas.width,l=(1-a.y)/2*this.canvas.height;n[s]={x:(o-e.ox)/e.s,y:(l-e.oy)/e.s}}return n}setMorning(e){this.morning=e,e&&(this.scene.background=this.skyDawn||this.skyDusk,this.ambient.intensity=1.05,this.lampLight.intensity=.25,this.sunSprite&&this.sunSprite.position.set(-10,9,-13))}setSize(e,n){this.renderer.setSize(e,n,!1);const s=e/n,r=Math.max(3.9,4.5/s);this.camera.left=-r*s,this.camera.right=r*s,this.camera.top=r,this.camera.bottom=-r,this.camera.updateProjectionMatrix()}update(e){this.t+=e;for(const n of Object.keys(this.done))this.done[n]&&(this.anim[n]=Math.min(1,this.anim[n]+e*1.6));if(this.done.curtain&&this.curtains.length===2){const n=1-Math.pow(1-this.anim.curtain,3);this.curtains[0].position.x=-2.42+n*.55,this.curtains[1].position.x=-.78-n*.55;for(const s of this.curtains)s.scale.x=1+n*.5}if(this.done.cup&&this.cupMesh){const n=1-Math.pow(1-this.anim.cup,3);this.cupMesh.position.x=-.3+n*.42}if(this.done.blanket&&this.blanketMesh){this.blanketMesh.visible=!0;const n=1-Math.pow(1-this.anim.blanket,3);this.blanketMesh.scale.set(.65+.35*n,1,.7+.3*n)}if(this.lampShade){const n=.15+Math.sin(this.t*2.6)*.04;this.lampShade.material.emissiveIntensity=this.done.lamp?n+.35:n,this.lampLight.intensity=this.done.lamp?1.25:.55}if(this.chimeGroup){this.chimeSwing>0&&(this.chimeSwing=Math.max(0,this.chimeSwing-e*.5));const n=Math.sin(this.t*.8)*.03;this.chimeGroup.rotation.z=n+Math.sin(this.t*5)*this.chimeSwing*.16}if(this.sheepSprite){this.setSheepSleeping(this.done.blanket);const n=1+Math.sin(this.t*2.1)*.016,s=this.sheepSprite.material.map,r=this.sheepBaseH,a=r*(s.image.width/s.image.height);if(this.sheepSprite.scale.set(a*n,r*n,1),this.morning&&this.restQuality==="perfect"&&Math.random()<e*.4){const o=this.sheepSprite.position;this.spawnParticles(new G(o.x+(Math.random()-.5)*.4,o.y+.5,o.z+.1))}}for(let n=this.particles.length-1;n>=0;n--){const s=this.particles[n];s.life-=e*.7;const r=s.pts.geometry.attributes.position.array;for(let a=0;a<s.vel.length;a++)r[a*3]+=s.vel[a].x,r[a*3+1]+=s.vel[a].y,r[a*3+2]+=s.vel[a].z,s.vel[a].y-=.001;s.pts.geometry.attributes.position.needsUpdate=!0,s.pts.material.opacity=Math.max(0,s.life),s.life<=0&&(this.scene.remove(s.pts),s.pts.geometry.dispose(),s.pts.material.dispose(),this.particles.splice(n,1))}for(const n of this.cloudSprites)n.position.x=n.userData.baseX+Math.sin(this.t*n.userData.speed+n.userData.ph)*.8,n.position.y=n.userData.baseY+Math.sin(this.t*n.userData.speed*1.4+n.userData.ph*2)*.22;for(const n of this.starSprites)n.material.opacity=this.morning?.15:.5+.45*Math.sin(this.t*1.6+n.userData.ph);if(this.sunSprite){const n=1+Math.sin(this.t*.8)*.03;this.sunSprite.scale.set(7*n,7*n,1)}}render(){this.renderer.render(this.scene,this.camera)}reset(){if(this.done={chime:!1,curtain:!1,lamp:!1,cup:!1,blanket:!1},this.anim={chime:0,curtain:0,lamp:0,cup:0,blanket:0},this.morning=!1,this.t=0,this.chimeSwing=0,this.blanketMesh&&(this.blanketMesh.visible=!1,this.blanketMesh.scale.set(1,1,1)),this.curtains.length===2){this.curtains[0].position.x=-2.42,this.curtains[1].position.x=-.78;for(const e of this.curtains)e.scale.x=1}this.cupMesh&&(this.cupMesh.position.x=-.3),this.scene.background=this.skyDusk||this.scene.background,this.ambient.intensity=.92,this.lampLight.intensity=.55,this.sunSprite&&this.sunSprite.position.set(-13,6.5,-13);for(const e of this.particles)this.scene.remove(e.pts),e.pts.geometry.dispose(),e.pts.material.dispose();this.particles=[]}dispose(){this.renderer.dispose()}}const ty=""+new URL("mm_run1-S8eVOfvz.png",import.meta.url).href,ny=""+new URL("mm_run2-BeqKn-jp.png",import.meta.url).href,iy=""+new URL("mm_jump-BYShRZYd.png",import.meta.url).href,sy=""+new URL("island-4SqJuNF9.png",import.meta.url).href,ry=""+new URL("star_big-JqHI0HwX.png",import.meta.url).href,ay=""+new URL("star_small-DDvkBeJp.png",import.meta.url).href,et={};function Gi(i,e){const n=new Image;n.onload=()=>{et[i]=n},n.src=e}Gi("idle",$S);Gi("run1",ty);Gi("run2",ny);Gi("jump",iy);Gi("cloud",Ld);Gi("island",sy);Gi("starBig",ry);Gi("starSmall",ay);const oy='"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif',Xh=2200,qh=-760,ly=200,cy=.82,sl={night:{sky:["#2A2450","#4A3F7A","#6B5A96"],cloudFilter:"none",weather:null,starAlpha:1},dusk:{sky:["#3D3565","#8B6B9E","#D99BA8"],cloudFilter:"hue-rotate(-8deg)",weather:null,starAlpha:.85},rain:{sky:["#232040","#3A3555","#4A4668"],cloudFilter:"brightness(0.88)",weather:"rain",starAlpha:.45},snow:{sky:["#2E2A4A","#55507E","#7A76A0"],cloudFilter:"brightness(1.06)",weather:"snow",starAlpha:.9},storm:{sky:["#1E1A33","#2E2A4A","#403A5C"],cloudFilter:"brightness(0.82)",weather:"rain",starAlpha:.3},aurora:{sky:["#1F2440","#2E3A5C","#4A5A80"],cloudFilter:"hue-rotate(14deg)",weather:null,starAlpha:1},dawn:{sky:["#5A4E85","#D98CA0","#F5C896"],cloudFilter:"none",weather:null,starAlpha:.65}},fy={1:"night",2:"night",3:"aurora",4:"dusk",5:"night",6:"rain",7:"storm",8:"snow",9:"aurora",10:"dawn",11:"rain",12:"dusk",13:"storm",14:"snow",15:"aurora",16:"rain",17:"storm",18:"snow",19:"aurora",20:"dawn"},cc=[{name:"云间小径",goalX:2530,levelW:2700,platforms:[{x:-60,y:500,w:560,h:110,type:"island"},{x:570,y:460,w:120,h:22,type:"cloud"},{x:760,y:415,w:120,h:22,type:"cloud"},{x:950,y:460,w:140,h:22,type:"cloud"},{x:1160,y:400,w:120,h:22,type:"cloud"},{x:1350,y:350,w:130,h:22,type:"cloud"},{x:1540,y:430,w:220,h:100,type:"island"},{x:1820,y:385,w:120,h:22,type:"cloud"},{x:2e3,y:335,w:120,h:22,type:"cloud"},{x:2180,y:385,w:110,h:22,type:"cloud"},{x:2350,y:460,w:340,h:130,type:"island"}],stars:[[150,440],[220,430],[290,440],[530,400],[600,375],[705,370],[790,360],[905,390],[975,395],[1115,360],[1220,330],[1350,300],[1440,290],[1415,240],[1600,370],[1680,360],[1750,370],[1870,330],[1990,300],[2060,290],[2150,330],[2330,400],[2410,390],[2490,370],[2530,315]],bonusStars:[[80,380],[330,380],[650,330],[860,320],[1050,380],[1300,270],[1580,300],[1780,320],[2100,250],[2260,320]]},{name:"星河拾光",goalX:3300,levelW:3450,platforms:[{x:-60,y:500,w:540,h:110,type:"island"},{x:560,y:455,w:95,h:22,type:"cloud"},{x:735,y:405,w:95,h:22,type:"cloud"},{x:905,y:450,w:105,h:22,type:"cloud"},{x:1085,y:390,w:90,h:22,type:"cloud"},{x:1250,y:340,w:90,h:22,type:"cloud"},{x:1415,y:390,w:95,h:22,type:"cloud"},{x:1570,y:420,w:190,h:100,type:"island"},{x:1830,y:370,w:90,h:22,type:"cloud"},{x:1990,y:320,w:90,h:22,type:"cloud"},{x:2150,y:365,w:95,h:22,type:"cloud"},{x:2310,y:320,w:90,h:22,type:"cloud"},{x:2460,y:440,w:160,h:90,type:"island"},{x:2690,y:400,w:100,h:22,type:"cloud"},{x:2860,y:360,w:100,h:22,type:"cloud"},{x:3020,y:460,w:380,h:130,type:"island"}],stars:[[140,440],[210,430],[280,440],[520,395],[590,370],[700,360],[790,355],[870,395],[950,400],[1040,350],[1120,330],[1210,300],[1290,295],[1380,330],[1460,340],[1465,235],[1620,360],[1690,350],[1800,320],[1875,305],[1955,280],[2035,275],[2115,310],[2195,320],[2275,280],[2355,275],[2520,380],[2590,370],[2740,350],[2910,310],[3080,400],[3160,390],[3240,380],[3300,320]],bonusStars:[[60,380],[350,380],[630,320],[830,330],[1e3,370],[1170,280],[1340,280],[1530,320],[1760,300],[2070,230],[2230,270],[2430,270],[2660,340],[2990,330]]},{name:"风之回廊",goalX:3500,levelW:3650,platforms:[{x:-60,y:500,w:520,h:110,type:"island"},{x:550,y:450,w:85,h:22,type:"cloud"},{x:710,y:395,w:80,h:22,type:"cloud"},{x:870,y:440,w:85,h:22,type:"cloud"},{x:1040,y:380,w:90,h:22,type:"cloud",moveAmp:55,moveSpeed:.9,movePh:0},{x:1210,y:330,w:80,h:22,type:"cloud"},{x:1370,y:375,w:85,h:22,type:"cloud"},{x:1520,y:425,w:170,h:95,type:"island"},{x:1760,y:370,w:85,h:22,type:"cloud",moveAmp:60,moveSpeed:1.1,movePh:2},{x:1920,y:315,w:80,h:22,type:"cloud"},{x:2080,y:360,w:85,h:22,type:"cloud"},{x:2240,y:305,w:85,h:22,type:"cloud"},{x:2400,y:350,w:85,h:22,type:"cloud"},{x:2550,y:435,w:170,h:95,type:"island"},{x:2790,y:390,w:85,h:22,type:"cloud"},{x:2950,y:340,w:80,h:22,type:"cloud"},{x:3110,y:385,w:85,h:22,type:"cloud"},{x:3260,y:460,w:360,h:130,type:"island"}],stars:[[130,440],[200,430],[270,440],[510,395],[580,365],[680,345],[750,340],[840,380],[910,390],[1e3,330],[1085,320],[1170,285],[1250,280],[1330,320],[1410,330],[1375,230],[1570,365],[1640,355],[1730,320],[1805,300],[1890,270],[1965,265],[2045,305],[2125,315],[2205,265],[2285,260],[2365,300],[2445,310],[2600,375],[2670,365],[2830,335],[2990,290],[3150,335],[3320,400],[3400,390],[3480,380],[3500,315]],bonusStars:[[60,375],[330,375],[620,315],[800,320],[950,360],[1130,270],[1290,250],[1450,300],[1600,300],[1700,300],[2e3,240],[2160,260],[2320,240],[2480,290],[2760,340],[3030,280],[3190,330]]},{name:"消散之云",goalX:3400,levelW:3560,platforms:[{x:-60,y:500,w:520,h:110,type:"island"},{x:540,y:450,w:92,h:22,type:"fade"},{x:700,y:400,w:92,h:22,type:"cloud"},{x:860,y:440,w:92,h:22,type:"fade"},{x:1020,y:385,w:96,h:22,type:"cloud"},{x:1180,y:340,w:86,h:22,type:"fade"},{x:1330,y:395,w:96,h:22,type:"spring"},{x:1490,y:235,w:96,h:22,type:"cloud"},{x:1650,y:420,w:180,h:95,type:"island"},{x:1900,y:370,w:86,h:22,type:"fade"},{x:2050,y:320,w:86,h:22,type:"cloud"},{x:2200,y:372,w:86,h:22,type:"fade"},{x:2350,y:300,w:96,h:22,type:"spring"},{x:2510,y:175,w:96,h:22,type:"cloud"},{x:2670,y:430,w:170,h:95,type:"island"},{x:2900,y:380,w:86,h:22,type:"fade"},{x:3050,y:330,w:86,h:22,type:"cloud"},{x:3200,y:460,w:350,h:130,type:"island"}],windZones:[{x:1880,w:520,force:115}],stars:[[140,440],[250,430],[360,440],[500,400],[590,355],[660,350],[760,345],[830,390],[930,385],[1010,335],[1100,300],[1200,290],[1290,340],[1400,330],[1470,185],[1560,200],[1700,360],[1780,350],[1950,320],[2030,270],[2130,300],[2260,320],[2400,250],[2480,130],[2570,145],[2720,370],[2800,360],[2950,330],[3090,280],[3260,400],[3350,390],[3400,320]],bonusStars:[[60,380],[420,380],[700,320],[880,330],[1150,250],[1350,250],[1620,320],[1850,300],[2100,220],[2300,240],[2620,200],[2860,320],[3150,300]]},{name:"牵挂的尽头",goalX:3800,levelW:3960,platforms:[{x:-60,y:500,w:480,h:110,type:"island"},{x:500,y:445,w:82,h:22,type:"fade"},{x:645,y:390,w:82,h:22,type:"cloud",moveAmp:45,moveSpeed:1,movePh:0},{x:790,y:435,w:82,h:22,type:"fade"},{x:935,y:380,w:88,h:22,type:"spring"},{x:1090,y:230,w:84,h:22,type:"cloud"},{x:1240,y:300,w:82,h:22,type:"fade"},{x:1390,y:365,w:84,h:22,type:"cloud",moveAmp:55,moveSpeed:1.2,movePh:1.5},{x:1540,y:420,w:165,h:95,type:"island"},{x:1780,y:370,w:80,h:22,type:"fade"},{x:1920,y:315,w:80,h:22,type:"cloud"},{x:2060,y:370,w:86,h:22,type:"spring"},{x:2210,y:215,w:84,h:22,type:"cloud"},{x:2360,y:285,w:80,h:22,type:"fade"},{x:2500,y:350,w:84,h:22,type:"cloud",moveAmp:60,moveSpeed:1.1,movePh:3},{x:2650,y:425,w:165,h:95,type:"island"},{x:2890,y:375,w:80,h:22,type:"fade"},{x:3030,y:320,w:80,h:22,type:"cloud"},{x:3170,y:375,w:86,h:22,type:"spring"},{x:3320,y:230,w:84,h:22,type:"cloud"},{x:3470,y:340,w:82,h:22,type:"fade"},{x:3610,y:460,w:350,h:130,type:"island"}],windZones:[{x:760,w:560,force:145},{x:2180,w:680,force:165}],stars:[[130,440],[240,430],[350,440],[470,395],[540,350],[610,345],[700,340],[770,385],[860,380],[930,330],[1010,190],[1090,175],[1170,250],[1270,255],[1350,315],[1440,320],[1600,360],[1690,350],[1830,320],[1900,265],[1990,320],[2130,170],[2210,160],[2300,235],[2410,240],[2540,300],[2700,370],[2790,360],[2940,325],[3070,270],[3200,325],[3260,180],[3350,170],[3430,250],[3520,290],[3680,400],[3770,390],[3800,315]],bonusStars:[[60,380],[400,380],[660,300],[850,320],[1130,120],[1310,210],[1500,300],[1750,300],[2050,220],[2250,110],[2450,200],[2600,280],[2860,300],[3120,220],[3400,130],[3560,300]]}];function Nd(i){return function(){i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const hy={6:"荆棘星丛",7:"影鸟之谷",8:"逆风长廊",9:"星门之上",10:"自由的最后一里",11:"雾夜低语",12:"星尘浅滩",13:"流云断崖",14:"月光瀑布",15:"风语回廊",16:"荆棘深处",17:"影羽风暴",18:"星门之后",19:"银河尽头",20:"自由之上"};function uy(i){const e=Math.min(1.15,(i-5)/12),n=Nd(9e3+i*137),s=[{x:-60,y:500,w:450,h:110,type:"island"}],r=[],a=[],o=[],l=[];let c=460,f=470;const h=96+e*62,u=66+e*86,p=17+Math.round(e*11);for(let m=0;m<p;m++){const y=58+n()*h;c+=y;const C=(n()-.44)*u*2;f=Math.max(175,Math.min(500,f-C));const S=Math.round(98-e*28+n()*20),A=n();let E="cloud";A<.18+e*.16?E="fade":A<.28+e*.2?E="spring":A<.36+e*.2&&(E="thorn");const P={x:Math.round(c),y:Math.round(f),w:S,h:22,type:E};n()<.12+e*.2&&(P.moveAmp=38+n()*34,P.moveSpeed=.8+n()*.7,P.movePh=n()*6),s.push(P),r.push([Math.round(c+S/2),Math.round(f-48)]),n()<.55&&r.push([Math.round(c-y/2),Math.round(f-96-n()*46)]),c+=S,m>0&&m%7===0&&(c+=120,f=Math.min(470,f+46),s.push({x:Math.round(c),y:Math.round(f),w:170,h:95,type:"island"}),r.push([Math.round(c+85),Math.round(f-52)]),c+=170)}const d=Math.round(c+210);s.push({x:Math.round(c+50),y:460,w:340,h:130,type:"island"}),r.push([d-96,402],[d-30,336],[d,300]);const _=1+Math.round(e*2);for(let m=0;m<_;m++){const y=620+(d-1300)*(m+.4)/_;o.push({x:Math.round(y),w:400+Math.round(n()*240),force:112+Math.round(e*92)})}const M=1+Math.round(e*4);for(let m=0;m<M;m++){const y=720+(d-1200)*(m+.35)/M,C=120+n()*130;a.push({x1:Math.round(y),x2:Math.round(y+C),y:Math.round(215+n()*205),speed:.45+n()*.55,ph:n()*6})}i>=9&&l.push({x:Math.round(d*.64),need:Math.round(r.length*.42)});const g=r.filter((m,y)=>y%3===0).map(([m,y])=>[m+28,Math.max(120,y-62)]);return{name:hy[i],goalX:d,levelW:d+180,platforms:s,stars:r,bonusStars:g,windZones:o,birds:a,gates:l}}for(let i=6;i<=20;i++)cc.push(uy(i));class dy{constructor(e){this.g=e,this.reset()}reset(){this.t=0,this.px=80,this.py=500,this.vx=0,this.vy=0,this.faceR=!0,this.onGround=!0,this.jumps=0,this.coyote=0,this.phase=0,this.camX=0,this.stars=0,this.dist=0,this.lastSafe={x:80,y:500},this.moveL=!1,this.moveR=!1,this.pointers=new Map,this.gustT=14,this.gust=0,this.ending=!1,this.endT=0,this.particles=[],this.respawnT=0,this.tether=0,this.looking=0,this.pulled=0,this.falls=0;const e=this.g.inventory&&this.g.inventory.props||[];this.magnetR=e.includes("magnet")?70:0,this.gravFallMul=e.includes("feather")?1.18:1.4,this.tetherRateDiv=e.includes("calm_bell")?34:26,this.fadeTime=e.includes("cloud_shoes")?1.3:.85,this.starBonus=e.includes("dreamcatcher")?1.2:1,this.buildLevel(),this.bgStars=[];for(let n=0;n<110;n++)this.bgStars.push({x:Math.random()*1100,y:Math.random()*360,r:.5+Math.random()*1.8,ph:Math.random()*6.28});this.farClouds=[];for(let n=0;n<10;n++)this.farClouds.push({x:n*300+Math.random()*120,y:500+Math.random()*80,s:.6+Math.random()*.8})}applyTheme(e){if(this.theme=sl[e]||sl.night,this.themeKey=e,this.weatherParts=[],this.theme.weather)for(let n=0;n<(this.theme.weather==="rain"?70:45);n++)this.weatherParts.push({x:Math.random()*1100,y:Math.random()*620,v:this.theme.weather==="rain"?380+Math.random()*200:26+Math.random()*40,drift:Math.random()*6.28,len:10+Math.random()*12});this.g.audio&&this.g.audio.setAmbient&&this.g.audio.setAmbient(this.theme.weather==="rain"?"rain":this.theme.weather==="snow"?"snow":"none")}buildLevel(){if((this.g.level||1)>=21){this.endless=!0,this.levelName="无尽星河",this.levelNum="∞",this.goalX=1/0,this.levelW=1/0,this.platforms=[{x:-60,y:500,w:560,h:110,type:"island",cx:-60}],this.starItems=[],this.windZones=[],this.birds=[],this.gates=[],this.genX=500,this.genY=470,this.genDiff=.35,this.maxDist=0,this.lastIsland={x:80,y:500},this.appendChunk(),this.appendChunk(),this.starTotal=0,this.applyTheme("night");return}this.endless=!1,this.levelDef=Math.max(0,Math.min((this.g.level||1)-1,cc.length-1));const e=cc[this.levelDef];this.levelName=e.name,this.levelNum=this.levelDef+1,this.goalX=e.goalX,this.levelW=e.levelW,this.platforms=e.platforms.map(r=>({...r,cx:r.x,state:r.type==="fade"?"idle":null,fadeT:0,respawnT:0,squash:0})),this.windZones=e.windZones||[];let n=e.birds;if(!n&&this.levelNum>=3){const r=this.levelNum-2;n=[];for(let a=0;a<r;a++){const o=800+(e.goalX-1400)*(a+.4)/r;n.push({x1:o,x2:o+150,y:250+a%3*70,speed:.5+a*.12,ph:a*1.7})}}this.birds=(n||[]).map(r=>({...r,x:r.x1,hitCool:0,patrolY:r.y,diveT:0,cool:0,diveFromX:0,diveToX:0})),this.gates=(e.gates||[]).map(r=>({...r,open:!1})),this.invuln=0;const s=[...e.stars];this.g.flags.starLamp&&s.push(...e.bonusStars),this.starItems=s.map(([r,a])=>({x:r,y:a,got:!1,r:10})),this.starTotal=this.starItems.length,this.applyTheme(fy[this.levelNum]||"night")}jumpCut(){this.vy<-300&&(this.vy*=.45)}appendChunk(){const e=Nd(Math.floor(this.genX*7+31)),n=Math.min(1,this.genDiff),s=96+n*62,r=66+n*86;for(let a=0;a<5;a++){const o=58+e()*s;this.genX+=o;const l=(e()-.44)*r*2;this.genY=Math.max(175,Math.min(500,this.genY-l));const c=Math.round(98-n*28+e()*20),f=e();let h="cloud";f<.18+n*.16?h="fade":f<.28+n*.2?h="spring":f<.36+n*.2&&(h="thorn");const u={x:Math.round(this.genX),y:Math.round(this.genY),w:c,h:22,type:h};e()<.12+n*.2&&(u.moveAmp=38+e()*34,u.moveSpeed=.8+e()*.7,u.movePh=e()*6),u.cx=u.x,u.state=u.type==="fade"?"idle":null,u.fadeT=0,u.respawnT=0,u.squash=0,this.platforms.push(u),this.starItems.push({x:Math.round(this.genX+c/2),y:Math.round(this.genY-48),got:!1,r:10}),e()<.55&&this.starItems.push({x:Math.round(this.genX-o/2),y:Math.round(this.genY-96-e()*46),got:!1,r:10}),this.genX+=c}if(this.genX+=120,this.genY=Math.min(470,this.genY+46),this.platforms.push({x:Math.round(this.genX),y:Math.round(this.genY),w:170,h:95,type:"island",cx:Math.round(this.genX),state:null,fadeT:0,respawnT:0,squash:0,isCheckpoint:!0}),this.starItems.push({x:Math.round(this.genX+85),y:Math.round(this.genY-52),got:!1,r:10}),this.genX+=170,e()<.6){const a=this.genX-350,o=220+e()*180;this.birds.push({x1:a,x2:a+140+e()*100,y:o,speed:.5+e()*.5,ph:e()*6,x:a,face:1,patrolY:o,diveT:0,cool:0,diveFromX:0,diveToX:0})}this.genDiff>.5&&e()<.5&&this.windZones.push({x:Math.round(this.genX-600),w:380+Math.round(e()*200),force:112+Math.round(n*92)}),this.genDiff=Math.min(1,this.genDiff+.07)}lookBack(){if(!(this.ending||this.respawnT>0)&&!(this.looking>.2)){this.looking=.55,this.g.audio.pluck();for(let e=0;e<4;e++)this.particles.push({x:this.px-20,y:this.py-50-Math.random()*20,vx:-30-Math.random()*30,vy:-20-Math.random()*20,life:.7,col:K.sakura})}}setMove(e,n){e<0?this.moveL=n:this.moveR=n}jump(){this.ending||this.respawnT>0||(this.onGround||this.coyote>0||this.jumps<2)&&(this.vy=this.onGround||this.coyote>0?qh:qh*cy,this.jumps===0&&!this.onGround&&this.coyote<=0&&(this.jumps=1),this.jumps++,this.coyote=0,this.onGround=!1,this.g.audio.whoosh())}pointerDown(e,n,s){if(this.ending)return;let r="jump";s>460&&(n<150?r="left":n<300?r="right":n>420&&n<560?r="look":n>770&&(r="jump")),this.pointers.set(e,r),this.syncPointers(),r==="jump"&&this.jump(),r==="look"&&this.lookBack()}pointerUp(e){const n=this.pointers.get(e);this.pointers.delete(e),this.syncPointers(),n==="jump"&&this.jumpCut()}syncPointers(){const e=[...this.pointers.values()];this.moveL=e.includes("left"),this.moveR=e.includes("right")}update(e){if(this.t+=e,this.ending)return this.endT+=e,this.vx=0,this.phase+=e*5,null;if(this.looking>0?(this.looking-=e,this.tether=Math.max(0,this.tether-e*1.15),this.faceR=!1):this.px>90&&(this.tether=Math.min(1,this.tether+e/this.tetherRateDiv)),this.pulled>0&&(this.pulled-=e),this.tether>=1&&this.pulled<=0){if(this.endless)return this.ending=!0,this.endT=0,this.g.audio.dawn(),this.rating=0,null;this.px=Math.max(60,this.px-175),this.vy=-280,this.tether=.48,this.pulled=.55,this.g.audio.thud();for(let c=0;c<12;c++)this.particles.push({x:this.px,y:this.py-40,vx:-80-Math.random()*80,vy:-50-Math.random()*50,life:.7,col:K.lavender})}const n=this.looking>0?0:(this.moveR?1:0)-(this.moveL?1:0),s=this.gust>0?1.35:1,r=n*ly*s;this.vx+=(r-this.vx)*Math.min(1,e*10),n!==0&&(this.faceR=n>0),this.inWind=!1;for(const c of this.windZones)this.px>c.x&&this.px<c.x+c.w&&(this.inWind=!0,this.vx-=c.force*e);this.g.flags.windChime&&(this.gustT-=e,this.gustT<=0&&this.gust<=0&&(this.gust=3.5,this.gustT=12+Math.random()*4),this.gust>0&&(this.gust=Math.max(0,this.gust-e)));for(const c of this.platforms)c.moveAmp&&(c.cx=c.x+Math.sin(this.t*c.moveSpeed+(c.movePh||0))*c.moveAmp),c.type==="fade"&&(c.state==="fading"?(c.fadeT-=e,c.fadeT<=0&&(c.state="gone",c.respawnT=2.8)):c.state==="gone"&&(c.respawnT-=e,c.respawnT<=0&&(c.state="idle",c.fadeT=0))),c.squash>0&&(c.squash=Math.max(0,c.squash-e*2.5));const a=this.py;if(this.vy+=(this.vy>0?Xh*this.gravFallMul:Xh)*e,this.px+=this.vx*e,this.py+=this.vy*e,this.px=Math.max(10,Math.min(this.levelW-20,this.px)),this.dist+=Math.abs(this.vx*e)*.4,this.coyote=Math.max(0,this.coyote-e),this.onGround=!1,this.vy>=0)for(const c of this.platforms){if(c.type==="fade"&&c.state==="gone")continue;const f=c.cx!==void 0?c.cx:c.x;if(this.px+16>f&&this.px-16<f+c.w&&a<=c.y+2&&this.py>=c.y){if(this.py=c.y,this.vy=0,this.onGround=!0,this.jumps=0,this.coyote=.12,(c.type==="island"||c.type==="cloud"||c.type==="spring")&&(this.lastSafe={x:this.px,y:this.py}),this.endless&&c.isCheckpoint&&(this.lastIsland={x:this.px,y:this.py}),c.type==="fade"&&c.state==="idle"){c.state="fading",c.fadeT=this.fadeTime;for(const h of this.platforms)if(h!==c&&h.type==="fade"&&h.state==="idle"){const u=Math.abs((h.cx!==void 0?h.cx:h.x)-(c.cx!==void 0?c.cx:c.x));u<300&&(h.state="fading",h.fadeT=this.fadeTime+u*.0012)}}if(c.type==="thorn"){this.vy=-540,this.onGround=!1,this.tether=Math.min(1,this.tether+.2),this.g.audio.thud();for(let h=0;h<7;h++)this.particles.push({x:this.px,y:this.py,vx:(Math.random()-.5)*110,vy:-30-Math.random()*50,life:.55,col:"#8E7BA8"})}if(c.type==="spring"){this.vy=-1150,this.onGround=!1,this.jumps=1,c.squash=.4,this.g.audio.whoosh();for(let h=0;h<6;h++)this.particles.push({x:this.px,y:this.py,vx:(Math.random()-.5)*90,vy:40+Math.random()*40,life:.5,col:K.mint})}}}this.onGround&&Math.abs(this.vx)>10?this.phase+=Math.abs(this.vx)*e*.06:this.onGround||(this.phase+=e*4),Math.abs(this.vx)>60&&this.onGround&&Math.random()<e*18&&this.particles.push({x:this.px-20,y:this.py-6,vx:-this.vx*.2,vy:-20-Math.random()*20,life:.5,col:K.gold});const o=Math.max(this.magnetR||0,this.gust>0?150:0);for(const c of this.starItems){if(c.got)continue;const f=c.x-this.px,h=c.y-(this.py-40),u=Math.hypot(f,h);if(o&&u<o&&(c.x+=(this.px-c.x)*e*3,c.y+=(this.py-40-c.y)*e*3),u<38){c.got=!0,this.stars++,this.g.audio.ding(),this.tether=Math.max(0,this.tether-.1);for(let p=0;p<5;p++)this.particles.push({x:c.x,y:c.y,vx:(Math.random()-.5)*80,vy:-40-Math.random()*30,life:.6,col:K.gold})}}this.invuln>0&&(this.invuln-=e);for(const c of this.birds){if(c.cool>0&&(c.cool-=e),c.diveT>0){c.diveT-=e;const f=1-Math.max(0,c.diveT)/.9;c.x=c.diveFromX+(c.diveToX-c.diveFromX)*Math.min(1,f*2),c.y=c.patrolY+Math.sin(Math.min(1,f)*Math.PI)*140,c.face=c.diveToX-c.diveFromX>=0?1:-1,c.diveT<=0&&(c.cool=1.6,c.y=c.patrolY)}else{const f=.5+.5*Math.sin(this.t*c.speed+c.ph);c.x=c.x1+(c.x2-c.x1)*f,c.face=Math.cos(this.t*c.speed+c.ph)>0?1:-1,!this.ending&&c.cool<=0&&Math.abs(this.px-c.x)<145&&this.py>c.y+40&&this.py<c.y+330&&(c.diveT=.9,c.diveFromX=c.x,c.diveToX=this.px,this.g.audio.whoosh())}if(this.invuln<=0&&Math.abs(c.x-this.px)<34&&Math.abs(c.y-(this.py-46))<42){this.invuln=1.1,this.tether=Math.min(1,this.tether+.26),this.vx=-180,this.vy=-260,this.g.audio.thud();for(let f=0;f<8;f++)this.particles.push({x:c.x,y:c.y,vx:(Math.random()-.5)*120,vy:(Math.random()-.5)*90,life:.6,col:"#7A6890"})}}for(const c of this.gates)!c.open&&this.stars>=c.need&&(c.open=!0,this.g.audio.sparkle()),!c.open&&this.px>c.x-18&&(this.px=c.x-18,this.vx>0&&(this.vx=0),this.gateBlocked=1);if(this.gateBlocked>0&&(this.gateBlocked-=e),this.py>720&&this.respawnT<=0){this.respawnT=.9,this.falls++;const c=Math.min(2,this.stars);this.stars-=c,this.lostStars=c,this.tether=Math.min(1,this.tether+.15),this.fallNote=1.8,this.g.audio.thud();for(let f=0;f<10;f++)this.particles.push({x:this.px,y:690,vx:(Math.random()-.5)*120,vy:-60-Math.random()*40,life:.6,col:K.lavender})}if(this.respawnT>0&&(this.respawnT-=e,this.respawnT<=0))if(this.endless)this.px=this.lastIsland.x,this.py=this.lastIsland.y-10,this.vx=0,this.vy=0;else{this.px=80,this.py=500,this.vx=0,this.vy=0,this.camX=0;for(const c of this.platforms)c.type==="fade"&&(c.state="idle",c.fadeT=0,c.respawnT=0)}if(this.fallNote>0&&(this.fallNote-=e),this.endless){this.px>this.genX-1e3&&this.appendChunk(),this.maxDist=Math.max(this.maxDist,this.px);const c=["night","dusk","rain","aurora","snow","storm","dawn"],f=Math.floor(this.px/1800)%c.length;c[f]!==this.themeKey&&this.applyTheme(c[f]);const h=Math.min(this.camX,this.lastIsland.x)-600;h>600&&(this.platforms=this.platforms.filter(u=>(u.cx!==void 0?u.cx:u.x)+u.w>h),this.starItems=this.starItems.filter(u=>!u.got||u.x>h),this.birds=this.birds.filter(u=>u.x2>h))}for(const c of this.particles)c.x+=c.vx*e,c.y+=c.vy*e,c.vy+=180*e,c.life-=e;this.particles=this.particles.filter(c=>c.life>0);const l=Math.max(0,Math.min(this.levelW-960,this.px-380));if(this.camX+=(l-this.camX)*Math.min(1,e*5),this.weatherParts&&this.weatherParts.length)for(const c of this.weatherParts)c.y+=c.v*e,this.theme.weather==="snow"?c.x+=Math.sin(t*1.2+c.drift)*18*e:c.x-=c.v*.28*e,c.y>620&&(c.y=-20,c.x=Math.random()*1100),c.x<-30&&(c.x=1100),c.x>1130&&(c.x=-20);if(this.px>=this.goalX-14&&!this.ending){this.ending=!0,this.endT=0,this.g.audio.dawn();let c=1;this.stars>=Math.ceil(this.starTotal*.7)&&c++,this.falls===0&&c++,this.rating=c}return null}draw(e){const n=this.t,s=this.camX,r=this.ending?Math.min(1,this.endT/2.6):0,a=960,o=600,l=this.theme||sl.night;let c=py(e,0,0,0,o,[[0,fr(l.sky[0],K.dawn0,r)],[.55,fr(l.sky[1],K.peach,r*.6)],[1,fr(l.sky[2],"#E8B090",r*.45)]]);if(e.fillStyle=c,e.fillRect(0,0,a,o),r<.85){e.save(),e.translate(480-s*.05,150),e.rotate(-.32),e.globalAlpha=.1*(1-r);for(let d=0;d<18;d++){const _=-420+d*50,M=(d%3-1)*22;e.fillStyle=d%2?K.lavender:"#E8DCF5",Fe(e,_,M,34+d%4*16),e.fill()}e.restore()}const f=l.starAlpha??1;for(const d of this.bgStars){const _=((d.x-s*.12)%1100+1100)%1100-70,M=(.4+.55*Math.abs(Math.sin(n*1.5+d.ph)))*(1-r*.7)*f;e.fillStyle=`rgba(255,246,224,${M.toFixed(3)})`,Fe(e,_,d.y,d.r),e.fill()}if(et.starSmall){for(let d=0;d<7;d++){const _=((d*260-s*.18)%1820+1820)%1820-120,M=60+d*71%300,g=.28+d%3*.08;e.globalAlpha=(.5+.3*Math.sin(n*1.2+d))*(1-r*.6),e.drawImage(et.starSmall,_,M,et.starSmall.width*g,et.starSmall.height*g)}e.globalAlpha=1}if(et.starBig){const d=780-s*.2,M=78*(1+Math.sin(n*2)*.06),g=et.starBig.height/et.starBig.width*M,m=e.createRadialGradient(d,118,4,d,118,78);m.addColorStop(0,`rgba(255,228,168,${(.42*(1-r*.6)).toFixed(3)})`),m.addColorStop(1,"rgba(255,228,168,0)"),e.fillStyle=m,Fe(e,d,118,78),e.fill(),e.globalAlpha=1-r*.5,e.drawImage(et.starBig,d-M/2,118-g/2,M,g),e.globalAlpha=1}if(et.cloud){for(let d=0;d<6;d++){const _=340+d%3*90,M=et.cloud.height/et.cloud.width*_,g=((d*420-s*.35)%2520+2520)%2520-300,m=250+d%4*55+Math.sin(n*.4+d)*8;e.globalAlpha=.32*(1-r*.3),e.drawImage(et.cloud,g,m,_,M)}e.globalAlpha=1}if(et.cloud){for(const d of this.farClouds){const _=300*d.s,M=et.cloud.height/et.cloud.width*_,g=((d.x-s*.6)%3e3+3e3)%3e3-320,m=d.y-40+Math.sin(n*.5+d.x)*6;e.globalAlpha=.62*(1-r*.25),e.drawImage(et.cloud,g,m,_,M)}e.globalAlpha=1}for(const d of this.platforms){const M=(d.cx!==void 0?d.cx:d.x)-s;if(M+d.w<-80||M>1040)continue;if(d.type==="fade"&&d.state==="gone"){e.strokeStyle="rgba(255,249,241,0.22)",e.setLineDash([7,7]),e.lineWidth=2,Re(e,M,d.y-6,d.w,16,8),e.stroke(),e.setLineDash([]);continue}let g=1;if(d.type==="fade"&&d.state==="fading"&&(g=.35+.65*(d.fadeT/1.4)),e.globalAlpha=g,d.type==="island"?this.drawIsland(e,M,d.y,d.w,d.h,r):d.type==="thorn"?this.drawThorn(e,M,d.y,d.w,n):this.drawCloud(e,M,d.y,d.w,n,r,d),e.globalAlpha=1,d.type==="spring"){const m=d.squash;e.fillStyle=`rgba(159,214,168,${(.85-m).toFixed(3)})`;for(let y=0;y<3;y++){const C=M+d.w*(.28+y*.22);Jn(e,C,d.y-16-Math.sin(n*4+y)*4,6,n),e.fill()}}if(d.type==="fade"&&d.state==="fading"){const m=d.w*(d.fadeT/.85);e.fillStyle="rgba(232,146,168,0.75)",Re(e,M,d.y-12,Math.max(0,m),4,2),e.fill()}}for(const d of this.starItems){if(d.got)continue;const _=d.x-s;if(_<-50||_>1010)continue;const M=Math.sin(n*2+d.x*.05)*4;if(et.starBig){const g=46+Math.sin(n*3+d.x*.1)*3,m=et.starBig.height/et.starBig.width*g;e.drawImage(et.starBig,_-g/2,d.y+M-m/2,g,m)}else{const g=.8+.2*Math.sin(n*3+d.x*.1);e.fillStyle=`rgba(245,200,150,${g.toFixed(3)})`,as(e,_,d.y+M,d.r,n*.8),e.fill()}}this.drawGoal(e,s,n,r);for(const d of this.particles)e.fillStyle=d.col,e.globalAlpha=Math.max(0,d.life),Fe(e,d.x-s,d.y,3.6*d.life),e.fill();e.globalAlpha=1;for(const d of this.gates){const _=d.x-s;if(_<-80||_>1040)continue;const M=d.open;e.strokeStyle=M?"rgba(191,221,190,0.5)":`rgba(232,146,168,${(.6+.25*Math.sin(n*4)).toFixed(3)})`,e.lineWidth=5,e.beginPath(),e.moveTo(_,520),e.lineTo(_,200),e.arc(_+40,200,40,Math.PI,0),e.lineTo(_+80,520),e.stroke(),M?Vt(e,"星门已开",_+40,175,16,K.mint,600):(e.fillStyle="rgba(232,146,168,0.13)",e.fillRect(_,160,80,360),Vt(e,`✦ ${this.stars}/${d.need}`,_+40,175,18,K.cream,700),this.gateBlocked>0&&Vt(e,"星星不够，星门不开",_+40,130,16,K.sakura,600))}for(const d of this.birds){const _=d.x-s;if(_<-60||_>1020)continue;const M=Math.sin(n*8+d.ph)*.5;e.save(),e.translate(_,d.y),e.scale(d.face||1,1),e.fillStyle="rgba(74,63,106,0.92)",Xt(e,0,0,17,10),e.fill(),Fe(e,13,-5,7),e.fill(),e.beginPath(),e.moveTo(19,-5),e.lineTo(28,-3),e.lineTo(19,-1),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-2,-3),e.quadraticCurveTo(-14,-22-M*14,-30,-6-M*8),e.quadraticCurveTo(-14,-4,-2,2),e.closePath(),e.fill(),e.fillStyle="rgba(245,200,150,0.95)",Fe(e,15,-6,1.8),e.fill(),e.restore()}const h=this.respawnT>0?.45+.3*Math.sin(n*20):1;let u=et.idle;if(this.onGround?Math.abs(this.vx)>25&&(u=Math.floor(this.phase*.6)%2?et.run2:et.run1):u=et.jump,u){const _=u.width/u.height*122;e.save(),e.globalAlpha=h,e.translate(this.px-s,this.py+4),this.faceR||e.scale(-1,1),e.drawImage(u,-_*.5,-122,_,122),e.restore()}else e.save(),e.translate(this.px-s,this.py-30),this.faceR||e.scale(-1,1),Zu(e,0,0,1.15,{phase:this.phase,alpha:h,glow:!0}),e.restore();if(this.gust>0){e.strokeStyle="rgba(245,200,150,0.28)",e.lineWidth=2;for(let d=0;d<10;d++){const _=(d*120-n*400%1200+1200)%1200,M=100+d*47%360;e.beginPath(),e.moveTo(_,M),e.lineTo(_-60,M),e.stroke()}Vt(e,"顺风！",480,180,32,K.gold,700)}if(this.inWind&&!this.ending){e.strokeStyle="rgba(201,185,223,0.4)",e.lineWidth=2;for(let d=0;d<12;d++){const _=(d*110+n*260)%1200,M=90+d*53%380;e.beginPath(),e.moveTo(_,M),e.lineTo(_+52,M+5),e.stroke()}Vt(e,"逆风",480,145,22,"rgba(201,185,223,0.9)",700)}if(this.weatherParts&&this.weatherParts.length&&!this.ending)if(this.theme.weather==="rain"){e.strokeStyle="rgba(200,215,240,0.35)",e.lineWidth=1.2;for(const d of this.weatherParts)e.beginPath(),e.moveTo(d.x,d.y),e.lineTo(d.x-4,d.y+d.len),e.stroke()}else{e.fillStyle="rgba(255,250,245,0.75)";for(const d of this.weatherParts)Fe(e,d.x,d.y,1.6+d.len%3*.5),e.fill()}if(this.fallNote>0){const d=Math.min(1,this.fallNote/.5),_=this.lostStars>0?`风把你送回了起点 · 掉了 ${this.lostStars} 颗星`:"风把你送回了起点";Vt(e,_,480,200,24,`rgba(255,246,224,${(d*.95).toFixed(3)})`,700)}if(!this.ending){const d=this.tether,_=-30,M=300,g=this.px-s,m=this.py-62,y=d>.7?Math.sin(n*34)*(d-.7)*12:0,C=130*(1-d)+y,S=Math.round(245+-13*Math.max(0,d-.5)*2),A=Math.round(200+-54*Math.max(0,d-.5)*2),E=Math.round(150+18*Math.max(0,d-.5)*2);e.strokeStyle=`rgba(${S},${A},${E},${(.35+d*.5).toFixed(3)})`,e.lineWidth=2+d*2.2,e.beginPath(),e.moveTo(_,M),e.quadraticCurveTo((_+g)/2,(M+m)/2+C,g,m),e.stroke();const P=n*(.6+d*1.8)%1,x=_+(g-_)*P,R=M+(m-M)*P+Math.sin(Math.PI*P)*C;if(e.fillStyle=`rgba(255,240,210,${(.5+d*.5).toFixed(3)})`,Fe(e,x,R,3+d*2),e.fill(),d>.82){const U=.12+.14*Math.sin(n*12);e.fillStyle=`rgba(232,146,168,${U.toFixed(3)})`,e.fillRect(0,0,960,600),Vt(e,"牵挂快绷不住了——回望一下",480,215,24,K.cream,700)}}if(this.ending&&(e.fillStyle=`rgba(255,249,241,${(r*.6).toFixed(3)})`,e.fillRect(0,0,960,600),r>.3)){Vt(e,"风风到了星星的怀里",480,268,34,K.gold,700);const d=this.rating||1;for(let _=0;_<3;_++)e.fillStyle=_<d?K.gold:"rgba(85,68,87,0.25)",as(e,424+_*56,322,20,0),e.fill()}Vt(e,`✦ ${this.stars}/${this.starTotal}`,78,40,23,K.gold,700),e.fillStyle="rgba(255,249,241,0.22)",Re(e,24,58,128,9,5),e.fill();const p=this.tether<.5?K.gold:this.tether<.82?"#F0A878":"#E8929F";if(e.fillStyle=p,Re(e,24,58,128*this.tether,9,5),e.fill(),Vt(e,"牵挂",24,84,13,"rgba(245,200,150,0.85)",500,"left"),Vt(e,this.endless?"无尽星河":`第 ${this.levelNum} 关 · ${this.levelName}`,480,60,15,"rgba(245,200,150,0.75)",500),this.endless)Vt(e,`${Math.floor(this.maxDist*.4)} m`,480,40,26,K.gold,700),this.g.endlessBest&&Vt(e,`最佳 ${this.g.endlessBest} m`,480,80,13,"rgba(245,200,150,0.6)",500);else{const d=Math.max(0,Math.min(1,this.px/this.goalX));e.fillStyle="rgba(255,249,241,0.25)",Re(e,330,28,300,10,5),e.fill(),e.fillStyle=K.gold,Re(e,330,28,300*d,10,5),e.fill(),e.fillStyle=K.gold,Jn(e,640,33,8,n),e.fill()}this.drawButtons(e),n<6&&!this.ending&&Vt(e,"◀ ▶ 移动 · 空格跳跃（可二段）· ↓ 回望松开牵挂",480,566,16,`rgba(245,200,150,${Math.max(0,1-n/7).toFixed(3)})`)}drawIsland(e,n,s,r,a,o){if(et.island){const l=r*1.12,c=et.island.height/et.island.width*l;e.globalAlpha=1-o*.25,e.drawImage(et.island,n-(l-r)/2,s-c*.22,l,c),e.globalAlpha=1;return}e.fillStyle=fr("#FFF9F1","#8A6848",o*.5),Re(e,n,s,r,a,20),e.fill(),e.fillStyle=fr(K.mint,"#B89060",o*.5),Re(e,n,s,r,16,8),e.fill()}drawThorn(e,n,s,r,a){const o=Math.sin(a*1.1+n*.02)*2,l=s+o;e.fillStyle="rgba(96,80,132,0.95)",Xt(e,n+r*.3,l+6,r*.32,16),e.fill(),Xt(e,n+r*.62,l+2,r*.34,18),e.fill(),Xt(e,n+r*.86,l+6,r*.26,14),e.fill(),e.fillStyle="rgba(150,120,180,0.95)";const c=Math.max(3,Math.floor(r/22));for(let f=0;f<c;f++){const h=n+10+f*(r-20)/(c-1);e.beginPath(),e.moveTo(h-6,l-2),e.lineTo(h,l-16-f%2*4),e.lineTo(h+6,l-2),e.closePath(),e.fill()}}drawCloud(e,n,s,r,a,o,l=null){const c=Math.sin(a*1.2+n*.02)*3,f=l&&l.squash?l.squash:0;if(et.cloud){const u=r*1.42,p=et.cloud.height/et.cloud.width*u*(1-f*.5),d=this.theme&&this.theme.cloudFilter||"none";d!=="none"&&(e.filter=d),e.globalAlpha=e.globalAlpha*(1-o*.2),e.drawImage(et.cloud,n-(u-r)/2,s+c-p*.4+f*14,u,p),d!=="none"&&(e.filter="none"),e.globalAlpha=1;return}const h=s+c;e.fillStyle=`rgba(255,249,241,${(.95-o*.2).toFixed(3)})`,Xt(e,n+r*.3,h,r*.32,18),e.fill(),Xt(e,n+r*.6,h-8,r*.36,20),e.fill(),Xt(e,n+r*.85,h,r*.28,15),e.fill()}drawGoal(e,n,s,r){const a=this.goalX-n;if(a<-120||a>1080)return;const o=e.createLinearGradient(0,120,0,460);o.addColorStop(0,"rgba(255,228,168,0)"),o.addColorStop(1,`rgba(255,228,168,${(.28+.1*Math.sin(s*2)).toFixed(3)})`),e.fillStyle=o,e.beginPath(),e.moveTo(a-45,460),e.lineTo(a-14,130),e.lineTo(a+14,130),e.lineTo(a+45,460),e.closePath(),e.fill();const l=1+Math.sin(s*2.5)*.08,c=e.createRadialGradient(a,330,6,a,330,96);if(c.addColorStop(0,"rgba(255,228,168,0.6)"),c.addColorStop(1,"rgba(255,228,168,0)"),e.fillStyle=c,Fe(e,a,330,96),e.fill(),et.starBig){const f=112*l,h=et.starBig.height/et.starBig.width*f;e.drawImage(et.starBig,a-f/2,330-h/2,f,h)}else e.fillStyle=K.gold,as(e,a,330,26*l,s*.5),e.fill();if(et.starSmall)for(let f=0;f<3;f++){const h=s*1.4+f*(Math.PI*2/3),u=34,p=et.starSmall.height/et.starSmall.width*u;e.globalAlpha=.85,e.drawImage(et.starSmall,a+Math.cos(h)*62-u/2,330+Math.sin(h)*42-p/2,u,p),e.globalAlpha=1}}drawButtons(e){for(const[s,r,a]of[[75,"◀",this.moveL],[225,"▶",this.moveR]])e.fillStyle=a?"rgba(245,200,150,0.4)":"rgba(255,249,241,0.15)",Fe(e,s,520,38),e.fill(),e.strokeStyle="rgba(245,200,150,0.5)",e.lineWidth=2,Fe(e,s,520,38),e.stroke(),Vt(e,r,s,522,24,K.gold,700);const n=this.looking>0;e.fillStyle=n?"rgba(245,185,197,0.5)":"rgba(255,249,241,0.15)",Fe(e,490,520,36),e.fill(),e.strokeStyle=this.tether>.7?`rgba(232,146,168,${(.6+.4*Math.sin(this.t*8)).toFixed(3)})`:"rgba(245,200,150,0.5)",e.lineWidth=this.tether>.7?3.5:2,Fe(e,490,520,36),e.stroke(),Vt(e,"回望",490,521,16,K.gold,700),e.fillStyle="rgba(255,249,241,0.15)",Fe(e,880,520,38),e.fill(),e.strokeStyle="rgba(245,200,150,0.5)",e.lineWidth=2,Fe(e,880,520,38),e.stroke(),Vt(e,"⤒",880,522,26,K.gold,700)}}function py(i,e,n,s,r,a){const o=i.createLinearGradient(e,n,s,r);for(const[l,c]of a)o.addColorStop(l,c);return o}function fr(i,e,n){const s=Yh(i),r=Yh(e),a=Math.round(s[0]+(r[0]-s[0])*n),o=Math.round(s[1]+(r[1]-s[1])*n),l=Math.round(s[2]+(r[2]-s[2])*n);return`rgb(${a},${o},${l})`}function Yh(i){const e=parseInt(i.slice(1),16);return[e>>16&255,e>>8&255,e&255]}function Vt(i,e,n,s,r,a,o=600,l="center"){i.fillStyle=a,i.font=`${o} ${r}px ${oy}`,i.textAlign=l,i.textBaseline="middle",i.fillText(e,n,s)}const my='"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif',gy={furniture:[{id:"cloud_pillow",name:"云朵抱枕",price:25,desc:"软乎乎的一朵"},{id:"vase",name:"小花瓶",price:30,desc:"今天的心情"},{id:"tea_table",name:"小茶几",price:35,desc:"放一杯热牛奶"},{id:"star_rug",name:"星星地毯",price:45,desc:"踩在星光上"},{id:"floor_lamp",name:"落地灯",price:50,desc:"角落里的暖光"},{id:"painting",name:"大挂画",price:55,desc:"草原风的照片"},{id:"beanbag",name:"豆袋沙发",price:65,desc:"陷进去就不想起来"},{id:"music_box",name:"音乐盒",price:75,desc:"摇篮曲限量款"}],outfit:[{id:"bow",name:"蝴蝶结",price:30,desc:"粉色少女心"},{id:"scarf",name:"小围巾",price:40,desc:"薄荷味的风"},{id:"nightcap",name:"星星睡帽",price:50,desc:"睡觉也要仪式感"},{id:"flower_crown",name:"花环",price:65,desc:"草原的春天"},{id:"halo",name:"天使光环",price:95,desc:"梦里的神圣感"}],props:[{id:"magnet",name:"星星磁铁",price:45,desc:"梦里星星自动吸过来"},{id:"feather",name:"缓落羽毛",price:55,desc:"下坠更慢，跳得更稳"},{id:"calm_bell",name:"定心铃",price:60,desc:"牵挂积攒得更慢"},{id:"cloud_shoes",name:"云朵鞋",price:70,desc:"消散云多撑一会儿"},{id:"dreamcatcher",name:"捕梦网",price:90,desc:"每关星星收成 +20%"}]},_y=[{key:"furniture",label:"家具"},{key:"outfit",label:"服饰"},{key:"props",label:"道具"}];function vy(i,e,n,s,r){switch(i.save(),i.translate(n,s),i.scale(r,r),i.lineCap="round",e){case"floor_lamp":{i.strokeStyle="#C89B72",i.lineWidth=3,i.beginPath(),i.moveTo(0,18),i.lineTo(0,-8),i.stroke(),i.fillStyle="#E8B94A",i.beginPath(),i.moveTo(-10,-8),i.lineTo(10,-8),i.lineTo(6,-20),i.lineTo(-6,-20),i.closePath(),i.fill(),i.fillStyle="#C89B72",Fe(i,0,18,7),i.fill();break}case"beanbag":{i.fillStyle="#F5B9C5",i.beginPath(),i.ellipse(0,2,16,12,0,0,Math.PI*2),i.fill(),i.fillStyle="#E89AAB",i.beginPath(),i.ellipse(0,-4,11,7,0,0,Math.PI*2),i.fill();break}case"tea_table":{i.fillStyle="#C89B72",i.beginPath(),i.ellipse(0,-4,15,6,0,0,Math.PI*2),i.fill(),i.strokeStyle="#A07450",i.lineWidth=2.5;for(const a of[-8,0,8])i.beginPath(),i.moveTo(a,0),i.lineTo(a,14),i.stroke();break}case"painting":{i.fillStyle="#C89B72",i.fillRect(-14,-12,28,22),i.fillStyle="#A9D6DF",i.fillRect(-11,-9,22,16),i.fillStyle="#BFDDBE",i.beginPath(),i.moveTo(-11,7),i.lineTo(-3,-3),i.lineTo(3,4),i.lineTo(8,-2),i.lineTo(11,7),i.closePath(),i.fill(),i.fillStyle="#F5C896",Fe(i,6,-5,2.5),i.fill();break}case"vase":{i.fillStyle="#A9D6DF",i.beginPath(),i.moveTo(-6,14),i.quadraticCurveTo(-9,0,-4,-6),i.lineTo(4,-6),i.quadraticCurveTo(9,0,6,14),i.closePath(),i.fill(),i.strokeStyle="#BFDDBE",i.lineWidth=2,i.beginPath(),i.moveTo(0,-6),i.lineTo(0,-14),i.stroke(),i.fillStyle="#F5B9C5",Fe(i,0,-16,4),i.fill(),i.fillStyle="#F5C896",Fe(i,-1.5,-17.5,1.5),Fe(i,1.5,-17.5,1.5),Fe(i,0,-13.5,1.5),i.fill();break}case"cloud_pillow":{i.fillStyle="#FFF9F1";for(const[a,o,l]of[[-6,2,7],[0,-2,8],[7,2,6.5],[0,5,8]])Fe(i,a,o,l),i.fill();break}case"music_box":{i.fillStyle="#C89B72",i.fillRect(-11,-2,22,14),i.fillStyle="#E8B94A",i.fillRect(-11,-5,22,4),i.fillStyle="#F5C896",as(i,0,5,5),i.fill(),i.strokeStyle="#554457",i.lineWidth=2,i.beginPath(),i.moveTo(11,2),i.lineTo(16,0),i.stroke(),Fe(i,17,-1,2.5),i.stroke();break}case"star_rug":{i.fillStyle="#C9B9DF",i.beginPath(),i.ellipse(0,4,17,9,0,0,Math.PI*2),i.fill(),i.fillStyle="#F5C896",as(i,0,3,7),i.fill();break}case"bow":{i.fillStyle="#F5B9C5",i.beginPath(),i.moveTo(0,0),i.lineTo(-12,-8),i.lineTo(-12,8),i.closePath(),i.fill(),i.beginPath(),i.moveTo(0,0),i.lineTo(12,-8),i.lineTo(12,8),i.closePath(),i.fill(),i.fillStyle="#E89AAB",Fe(i,0,0,4),i.fill();break}case"nightcap":{i.fillStyle="#C9B9DF",i.beginPath(),i.moveTo(-10,6),i.quadraticCurveTo(-8,-12,8,-10),i.quadraticCurveTo(2,0,8,6),i.closePath(),i.fill(),i.fillStyle="#F5C896",Fe(i,8,-10,3.5),i.fill(),i.fillStyle="#FFF9F1",Re(i,-12,4,22,5,2.5),i.fill();break}case"scarf":{i.strokeStyle="#BFDDBE",i.lineWidth=7,i.beginPath(),i.arc(0,-2,9,.2,Math.PI-.2),i.stroke(),i.fillStyle="#BFDDBE",Re(i,4,2,6,14,3),i.fill(),i.strokeStyle="#9CC49B",i.lineWidth=1.5,i.beginPath(),i.moveTo(5,6),i.lineTo(9,6),i.stroke(),i.beginPath(),i.moveTo(5,10),i.lineTo(9,10),i.stroke();break}case"flower_crown":{const a=["#F5B9C5","#F5C896","#FFF9F1","#F5B9C5","#F5C896"];for(let o=0;o<5;o++){const l=Math.PI+o/4*Math.PI;i.fillStyle=a[o],Fe(i,Math.cos(l)*11,2+Math.sin(l)*9,4),i.fill()}i.strokeStyle="#9CC49B",i.lineWidth=2,i.beginPath(),i.arc(0,2,11,Math.PI+.2,-.2),i.stroke();break}case"halo":{i.strokeStyle="#F5C896",i.lineWidth=4,i.beginPath(),i.ellipse(0,0,12,4.5,0,0,Math.PI*2),i.stroke();const a=i.createRadialGradient(0,0,2,0,0,18);a.addColorStop(0,"rgba(245,200,150,0.5)"),a.addColorStop(1,"rgba(245,200,150,0)"),i.fillStyle=a,Fe(i,0,0,18),i.fill();break}default:{if(e==="magnet")i.strokeStyle="#E8929F",i.lineWidth=7,i.beginPath(),i.arc(0,-2,11,Math.PI,0),i.stroke(),i.lineWidth=6,i.strokeStyle="#C9B9DF",i.beginPath(),i.moveTo(-11,-2),i.lineTo(-11,10),i.stroke(),i.beginPath(),i.moveTo(11,-2),i.lineTo(11,10),i.stroke(),i.fillStyle="#F5C896",Fe(i,0,-14,3),i.fill();else if(e==="feather")i.fillStyle="#BFDDBE",i.beginPath(),i.ellipse(0,0,14,6,-.5,0,Math.PI*2),i.fill(),i.strokeStyle="#9CC49B",i.lineWidth=1.5,i.beginPath(),i.moveTo(-10,5),i.lineTo(12,-6),i.stroke();else if(e==="calm_bell")i.fillStyle="#E8B94A",i.beginPath(),i.moveTo(-10,8),i.quadraticCurveTo(-12,-6,0,-12),i.quadraticCurveTo(12,-6,10,8),i.closePath(),i.fill(),i.fillStyle="#554457",Fe(i,0,10,3.5),i.fill(),i.fillStyle="#F5C896",Re(i,-4,-16,8,5,2),i.fill();else if(e==="cloud_shoes"){i.fillStyle="#A9D6DF";for(const[a,o,l]of[[-6,2,6],[0,-2,7],[7,2,5.5],[0,5,6]])Fe(i,a,o,l),i.fill();i.fillStyle="#F5B9C5",Fe(i,10,-6,3),i.fill()}else{i.strokeStyle="#E8B94A",i.lineWidth=3,i.beginPath(),i.arc(0,-3,11,0,Math.PI*2),i.stroke(),i.lineWidth=1,i.strokeStyle="#C9B9DF";for(let a=0;a<5;a++){const o=a/5*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(o)*11,-3+Math.sin(o)*11),i.lineTo(Math.cos(o+2.1)*11,-3+Math.sin(o+2.1)*11),i.stroke()}i.strokeStyle="#BFDDBE",i.lineWidth=2;for(const a of[-6,0,6])i.beginPath(),i.moveTo(a,8),i.lineTo(a,16),i.stroke()}break}}i.restore()}class xy{constructor(){this.tab="furniture",this._hit=[],this.flash=null}draw(e,n,s){e.fillStyle="rgba(36,31,61,0.55)",e.fillRect(0,0,960,600),e.fillStyle="#FFF9F1",Re(e,60,36,840,528,24),e.fill(),e.strokeStyle="rgba(85,68,87,0.15)",e.lineWidth=2,Re(e,60,36,840,528,24),e.stroke(),this._hit=[],xn(e,"棉棉小卖部",130,70,26,K.brown,700,"left"),xn(e,`✦ ${n.stardust}`,830,70,22,K.goldDeep,700,"right"),e.fillStyle="rgba(85,68,87,0.1)",Fe(e,866,66,18),e.fill(),xn(e,"✕",866,67,18,K.brownSoft,600),this._hit.push({rect:[848,48,36,36],action:"close"}),_y.forEach((p,d)=>{const _=120+d*130,M=this.tab===p.key;e.fillStyle=M?K.sakura:"rgba(85,68,87,0.08)",Re(e,_,96,110,34,17),e.fill(),xn(e,p.label,_+55,113,16,M?K.brown:K.brownSoft,600),this._hit.push({rect:[_,96,110,34],action:"tab",tab:p.key})});const r=gy[this.tab],a=4,o=186,l=152,c=14,f=14,h=84,u=148;if(r.forEach((p,d)=>{const _=d%a,M=Math.floor(d/a),g=h+_*(o+c),m=u+M*(l+f),y=n.inventory[this.tab].includes(p.id),C=this.tab==="outfit"?n.equipped.outfit===p.id:!1,S=n.stardust>=p.price;e.fillStyle=C?"#FDE8EE":"#FFFFFF",Re(e,g,m,o,l,14),e.fill(),e.strokeStyle=C?K.sakura:"rgba(85,68,87,0.12)",e.lineWidth=C?2.5:1.5,Re(e,g,m,o,l,14),e.stroke(),vy(e,p.id,g+o/2,m+40,1.1),xn(e,p.name,g+o/2,m+76,15,K.brown,700),xn(e,p.desc,g+o/2,m+95,11,K.brownSoft,400);const A=m+110,E=30,P=o-24,x=g+12;y?this.tab==="furniture"?(e.fillStyle="rgba(191,221,190,0.35)",Re(e,x,A,P,E,15),e.fill(),xn(e,"已摆放 ✓",x+P/2,A+E/2+1,14,"#5F7D5E",600)):this.tab==="props"?(e.fillStyle="rgba(245,200,150,0.3)",Re(e,x,A,P,E,15),e.fill(),xn(e,"生效中 ✓",x+P/2,A+E/2+1,14,"#8A6D3B",600)):(e.fillStyle=C?"rgba(85,68,87,0.15)":K.mist,Re(e,x,A,P,E,15),e.fill(),xn(e,C?"卸下":"穿上",x+P/2,A+E/2+1,14,K.brown,600),this._hit.push({rect:[x,A,P,E],action:C?"unequip":"equip",kind:this.tab,id:p.id})):(e.fillStyle=S?K.sakura:"rgba(85,68,87,0.12)",Re(e,x,A,P,E,15),e.fill(),xn(e,p.price===0?"免费":`✦ ${p.price} 兑换`,x+P/2,A+E/2+1,14,S?K.brown:K.brownSoft,600),this._hit.push({rect:[x,A,P,E],action:"buy",kind:this.tab,id:p.id,price:p.price,afford:S}))}),this.flash&&s-this.flash.t<1.6){const p=Math.min(1,(1.6-(s-this.flash.t))/.4);e.globalAlpha=Math.max(0,p),e.fillStyle="rgba(85,68,87,0.9)",Re(e,330,500,300,40,20),e.fill(),xn(e,this.flash.text,480,520,15,"#FFF9F1",600),e.globalAlpha=1}xn(e,"通关梦境可以赚星星哦 ✦",480,586,13,"rgba(255,249,241,0.85)",500)}onPointer(e,n,s){for(const r of this._hit){const[a,o,l,c]=r.rect;if(!(e<a||e>a+l||n<o||n>o+c))return r}return null}}function xn(i,e,n,s,r,a,o=600,l="center"){i.fillStyle=a,i.font=`${o} ${r}px ${my}`,i.textAlign=l,i.textBaseline="middle",i.fillText(e,n,s)}const Ca=[{id:"first_dream",name:"初次入梦",desc:"完成第 1 关",reward:10,icon:"star",check:i=>i.maxLevel>=2},{id:"level5",name:"渐入佳境",desc:"解锁第 5 关",reward:15,icon:"flag",check:i=>i.maxLevel>=6},{id:"level10",name:"十关征服",desc:"解锁第 10 关",reward:25,icon:"flag",check:i=>i.maxLevel>=11},{id:"level20",name:"自由之上",desc:"通关全部 20 关",reward:60,icon:"crown",check:i=>i.maxLevel>=21},{id:"star30",name:"摘星好手",desc:"单关摘星 30+",reward:15,icon:"star",check:(i,e)=>(e==null?void 0:e.stars)>=30},{id:"nofall",name:"稳健如风",desc:"全程不坠落通关",reward:20,icon:"shield",check:(i,e)=>(e==null?void 0:e.finished)&&(e==null?void 0:e.falls)===0},{id:"endless1k",name:"无尽行者",desc:"无尽模式跑 1000m",reward:25,icon:"wind",check:i=>i.endlessBest>=1e3},{id:"constel3",name:"星座画家",desc:"画出 3 个星座",reward:15,icon:"brush",check:i=>i.constellations.length>=3},{id:"constel6",name:"星空收藏家",desc:"画出 6 个星座",reward:30,icon:"brush",check:i=>i.constellations.length>=6},{id:"furn8",name:"家具收藏家",desc:"集齐 8 件家具",reward:20,icon:"home",check:i=>i.inventory.furniture.length>=8},{id:"outfit5",name:"换装达人",desc:"集齐 5 件服饰",reward:20,icon:"bow",check:i=>i.inventory.outfit.length>=5},{id:"props5",name:"道具大师",desc:"集齐 5 个道具",reward:20,icon:"gem",check:i=>i.inventory.props.length>=5},{id:"rich100",name:"小富翁",desc:"星星余额破 100",reward:10,icon:"gem",check:i=>i.stardust>=100},{id:"night7",name:"夜夜好梦",desc:"累计 7 夜",reward:15,icon:"moon",check:i=>i.nights>=7}];function My(i,e){i.achievements=i.achievements||{};const n=[];for(const s of Ca){if(i.achievements[s.id])continue;let r=!1;try{r=s.check(i,e)}catch{r=!1}r&&(i.achievements[s.id]={t:Date.now()},i.stardust+=s.reward,n.push(s))}return n}const Sy=""+new URL("icon-CrftzhOb.jpg",import.meta.url).href,gr=new Image;gr.src=Sy;const Od='"PingFang SC","Hiragino Sans GB","Source Han Sans SC","Microsoft YaHei",sans-serif',ot=960,An=600,yy={月光瓶:"把一小瓶月光，带回了卧室",星砂:"蹄缝里漏下的星星沙子",风干的草:"一株来自草原的草，有风的味道"};function by(i,e){const n=i.getContext("2d"),s={s:1,ox:0,oy:0,dpr:1};let r=null;function a(){const F=Math.min(window.devicePixelRatio||1,2),I=i.clientWidth||window.innerWidth,O=i.clientHeight||window.innerHeight;i.width=Math.round(I*F),i.height=Math.round(O*F);const H=Math.min(i.width/ot,i.height/An);s.s=H,s.ox=(i.width-ot*H)/2,s.oy=(i.height-An*H)/2,s.dpr=F,e.width=Math.round(I*F),e.height=Math.round(O*F),r&&r.setSize(e.width,e.height)}window.addEventListener("resize",a),a();const o=Em(),l=new xy,c=new QS({audio:o,nights:0}),f={audio:o,flags:{windChime:!1,starLamp:!1},stardust:m("gm_stardust",0),ratings:m("gm_ratings",{}),constellations:m("gm_constellations",[]),endlessBest:m("gm_endless_best",0),inventory:m("gm_inventory",{furniture:[],outfit:[],props:[],skin:["cream"]}),equipped:m("gm_equipped",{outfit:null,skin:"cream"}),maxLevel:m("gm_maxlevel",1),level:m("gm_level",1),souvenirs:m("gm_souvenirs",[]),nights:m("gm_nights",0),runs:0,firstClearBonus:m("gm_firstclear",{}),lastPlayDate:m("gm_lastplay",""),guideSeen:m("gm_guideSeen",0),achievements:m("gm_achievements",{})};f.inventory.furniture=f.inventory.furniture||[],f.inventory.outfit=f.inventory.outfit||[],f.inventory.props=f.inventory.props||[],f.level=Math.min(f.level,f.maxLevel),f.equipped.skin=f.equipped.skin||"cream";const h=new dy(f);let u="title",p=0,d=[],_=0,M=performance.now()/1e3,g=0;function m(F,I){try{const O=localStorage.getItem(F);return O!=null?JSON.parse(O):I}catch{return I}}function y(F,I){try{localStorage.setItem(F,JSON.stringify(I))}catch{}}function C(){y("gm_stardust",f.stardust),y("gm_inventory",f.inventory),y("gm_equipped",f.equipped),y("gm_maxlevel",f.maxLevel),y("gm_level",f.level),y("gm_firstclear",f.firstClearBonus),y("gm_ratings",f.ratings),y("gm_constellations",f.constellations),y("gm_endless_best",f.endlessBest),y("gm_lastplay",f.lastPlayDate),y("gm_guideSeen",f.guideSeen),y("gm_achievements",f.achievements)}let S=null;function A(F){const I=My(f,F);I.length&&(C(),S={list:I,t:performance.now()/1e3},o.sparkle())}function E(){if(!r){r=new ey(e,f);for(const F of f.souvenirs.slice(-5))r.addSouvenir(F)}u="bedroom",o.setMode("bedroom"),o.setAmbient("night"),f._achieveChecked||(f._achieveChecked=!0,setTimeout(()=>A(null),800))}function P(){u="transition",p=0,f.guideSeen||(f.guideSeen=1,y("gm_guideSeen",1)),d=[];let F=630,I=340;if(r){const O=r.projectItems(s).bed;O&&(F=O.x,I=O.y)}for(let O=0;O<40;O++)d.push({sx:F+(Math.random()-.5)*60,sy:I+(Math.random()-.5)*40,tx:480+(Math.random()-.5)*100,ty:280+(Math.random()-.5)*60,delay:Math.random()*.6,r:3+Math.random()*4});o.sparkle()}function x(F,I){(f.inventory.props||[]).includes("dreamcatcher")&&(F=Math.round(F*1.2));const H=new Date().toDateString();f.dailyDouble=!1,f.lastPlayDate!==H&&(F*=2,f.dailyDouble=!0,f.lastPlayDate=H);let te="风干的草";F>=30?te="月光瓶":F>=15&&(te="星砂"),f.souvenirs.push(te),f.souvenirs.length>8&&(f.souvenirs=f.souvenirs.slice(-8)),f.nights++,f.runs++,y("gm_souvenirs",f.souvenirs),y("gm_nights",f.nights),f.lastSouvenir=te,f.lastStars=F,f.lastDist=Math.floor(I),f.lastRating=h.rating||1,f.lastFalls=h.falls||0,f.stardust+=F;const ne=`L${f.level}`;let X=!1;f.firstClearBonus[ne]||(f.firstClearBonus[ne]=!0,f.stardust+=15,X=!0);const fe=f.ratings[ne]||0;if(f.lastRating>fe&&(f.ratings[ne]=f.lastRating),f.lastEndless=!!h.endless,h.endless){const _e=Math.floor(h.maxDist*.4);_e>f.endlessBest&&(f.endlessBest=_e),f.lastRating=0}C(),A({stars:F,falls:h.falls||0,finished:!0}),r&&r.setRestQuality(h.falls||0);let w=!1;!h.endless&&f.level===f.maxLevel&&f.maxLevel<20&&(f.maxLevel++,f.level=f.maxLevel,w=!0,y("gm_maxlevel",f.maxLevel),y("gm_level",f.level)),u="return",_=0,r&&(r.setMorning(!0),r.addSouvenir(te)),f.unlockedNew=w,f.firstClear=X,f.lastBonus=X?15:0,o.setMode("bedroom")}function R(){r&&(r.reset(),r.applyInventory(f)),h.reset(),f.flags={windChime:!1,starLamp:!1},u="bedroom",o.setMode("bedroom"),o.setAmbient("night")}function U(){if(h.stars>0&&(f.stardust+=h.stars),h.endless){const F=Math.floor(h.maxDist*.4);F>f.endlessBest&&(f.endlessBest=F)}C(),r&&(r.reset(),r.applyInventory(f)),u="bedroom",o.setMode("bedroom"),o.setAmbient("night")}function N(){r&&r.reset(),f.flags={windChime:!1,starLamp:!1},P()}function z(F){f.level=F,y("gm_level",F),r&&r.reset(),f.flags={windChime:!1,starLamp:!1},P()}let se=null;function oe(){f.lastConstellation&&(se=renderShareCard(f.lastConstellation,f,gr),u="share")}const Y=["云间小径","星河拾光","风之回廊","消散之云","牵挂的尽头","荆棘星丛","影鸟之谷","逆风长廊","星门之上","自由的最后一里","雾夜低语","星尘浅滩","流云断崖","月光瀑布","风语回廊","荆棘深处","影羽风暴","星门之后","银河尽头","自由之上"];function Q(){n.fillStyle="rgba(36,31,61,0.6)",n.fillRect(0,0,ot,An),n.fillStyle="#FFF9F1",Re(n,130,66,700,468,24),n.fill(),n.strokeStyle="rgba(85,68,87,0.15)",n.lineWidth=2,Re(n,130,66,700,468,24),n.stroke(),Xe(n,"选择关卡",480,108,28,K.brown,700),Xe(n,`星星余额 ✦ ${f.stardust}`,480,140,15,K.goldDeep,500),n.fillStyle="rgba(85,68,87,0.1)",Fe(n,792,100,18),n.fill(),Xe(n,"✕",792,101,18,K.brownSoft,600);for(let H=0;H<20;H++){const te=H+1,ne=H%5,X=Math.floor(H/5),fe=155+ne*132,w=162+X*88,_e=te>f.maxLevel,me=te===f.level,T=f.ratings[`L${te}`]||0;if(n.fillStyle=_e?"rgba(85,68,87,0.06)":me?"#FDE8EE":"#FFFFFF",Re(n,fe,w,118,80,12),n.fill(),n.strokeStyle=me?K.sakura:"rgba(85,68,87,0.12)",n.lineWidth=me?2.5:1.5,Re(n,fe,w,118,80,12),n.stroke(),_e)n.strokeStyle="rgba(85,68,87,0.45)",n.lineWidth=2,n.beginPath(),n.arc(fe+30,w+28,6,Math.PI,0),n.stroke(),n.fillStyle="rgba(85,68,87,0.45)",Re(n,fe+25,w+32,12,10,2.5),n.fill(),Xe(n,`第${te}关`,fe+66,w+34,13,"rgba(85,68,87,0.4)",600,"left"),Xe(n,"未解锁",fe+66,w+52,10,"rgba(85,68,87,0.35)",400,"left");else{Xe(n,`${te}`,fe+16,w+26,20,me?K.sakuraDeep:K.brown,700,"left"),Xe(n,Y[H],fe+16,w+48,12,K.brown,600,"left");for(let v=0;v<3;v++)n.fillStyle=v<T?K.gold:"rgba(85,68,87,0.15)",Fe(n,fe+92+v*12,w+24,5),n.fill();me&&Xe(n,"当前",fe+92,w+60,10,K.sakuraDeep,600)}}const F=f.maxLevel<3,I=f.level===21,O=514;n.fillStyle=F?"rgba(85,68,87,0.06)":I?"#FDE8EE":"#FFFFFF",Re(n,155,O,646,48,14),n.fill(),n.strokeStyle=I?K.sakura:"rgba(85,68,87,0.12)",n.lineWidth=I?2.5:1.5,Re(n,155,O,646,48,14),n.stroke(),F?(n.strokeStyle="rgba(85,68,87,0.45)",n.lineWidth=2,n.beginPath(),n.arc(296,O+20,6,Math.PI,0),n.stroke(),n.fillStyle="rgba(85,68,87,0.45)",Re(n,290,O+22,14,11,2.5),n.fill(),Xe(n,"无尽星河 · 通关第 2 关解锁",560,O+24,15,"rgba(85,68,87,0.4)",600)):(Xe(n,"∞ 无尽星河",478,O+18,16,K.brown,700),Xe(n,`历史最佳 ${f.endlessBest||0} m · 牵挂绷满就醒来`,478,O+36,12,K.brownSoft,400))}function $(){var I;if(!se)return;const F=document.createElement("a");F.href=se.toDataURL("image/png"),F.download=`棉棉的星座_${((I=f.lastConstellation)==null?void 0:I.name)||"晚安"}.png`,F.click(),o.ding()}function re(){n.fillStyle="rgba(36,31,61,0.6)",n.fillRect(0,0,ot,An),n.fillStyle="#FFF9F1",Re(n,150,60,660,480,24),n.fill(),n.strokeStyle="rgba(85,68,87,0.15)",n.lineWidth=2,Re(n,150,60,660,480,24),n.stroke(),Xe(n,"成就",480,100,26,K.brown,700);const F=Ca.filter(I=>f.achievements[I.id]).length;Xe(n,`已解锁 ${F}/${Ca.length} · 成就奖励星星`,480,130,14,K.brownSoft,500),n.fillStyle="rgba(85,68,87,0.1)",Fe(n,774,94,18),n.fill(),Xe(n,"✕",774,95,18,K.brownSoft,600),Ca.forEach((I,O)=>{const H=O%2,te=Math.floor(O/2),ne=172+H*320,X=156+te*52,fe=!!f.achievements[I.id];n.fillStyle=fe?"#FDE8EE":"rgba(85,68,87,0.04)",Re(n,ne,X,300,44,10),n.fill(),n.strokeStyle=fe?K.sakura:"rgba(85,68,87,0.1)",n.lineWidth=fe?2:1,Re(n,ne,X,300,44,10),n.stroke(),n.fillStyle=fe?K.gold:"rgba(85,68,87,0.2)",Fe(n,ne+22,X+22,8),n.fill(),fe&&(n.fillStyle=K.brown,Jn(n,ne+22,X+22,4),n.fill()),Xe(n,I.name,ne+40,X+15,14,fe?K.brown:K.brownSoft,600,"left"),Xe(n,I.desc,ne+40,X+32,11,"rgba(85,68,87,0.5)",400,"left"),Xe(n,`+${I.reward}✦`,ne+282,X+22,12,fe?K.goldDeep:"rgba(85,68,87,0.3)",600,"right")})}function pe(){if(n.fillStyle="rgba(36,31,61,0.6)",n.fillRect(0,0,ot,An),n.fillStyle="#FFF9F1",Re(n,150,60,660,480,24),n.fill(),n.strokeStyle="rgba(85,68,87,0.15)",n.lineWidth=2,Re(n,150,60,660,480,24),n.stroke(),Xe(n,"星座图鉴",480,100,26,K.brown,700),Xe(n,`共画过 ${f.constellations.length} 个星座`,480,130,14,K.brownSoft,500),n.fillStyle="rgba(85,68,87,0.1)",Fe(n,774,94,18),n.fill(),Xe(n,"✕",774,95,18,K.brownSoft,600),!f.constellations.length){Xe(n,"还没有星座哦",480,300,18,K.brownSoft,500),Xe(n,"通关后画一个吧",480,330,15,"rgba(85,68,87,0.5)",400);return}f.constellations.slice(-6).forEach((F,I)=>{const O=I%3,H=Math.floor(I/3),te=175+O*210,ne=155+H*200;n.fillStyle="#2A2450",Re(n,te,ne,190,176,12),n.fill(),n.strokeStyle=K.gold,n.lineWidth=2,Re(n,te,ne,190,176,12),n.stroke();const X=Ud(F,170);n.drawImage(X,te+10,ne+8,170,136),Xe(n,F.name||"星座",te+95,ne+158,14,"#F5C896",600),Xe(n,`第 ${F.night} 夜`,te+95,ne+172,10,"rgba(245,200,150,0.6)",400)})}function Se(){if(n.fillStyle="rgba(36,31,61,0.88)",n.fillRect(0,0,ot,An),!se)return;const F=390,I=520,O=(ot-F)/2,H=24;n.save(),Re(n,O-3,H-3,F+6,I+6,12),n.clip(),n.drawImage(se,O,H,F,I),n.restore(),n.strokeStyle="rgba(245,200,150,0.5)",n.lineWidth=2,Re(n,O-3,H-3,F+6,I+6,12),n.stroke(),n.fillStyle=K.sakura,Re(n,250,520,200,52,18),n.fill(),n.strokeStyle=K.brown,n.lineWidth=2.5,Re(n,250,520,200,52,18),n.stroke(),Xe(n,"保存图片",350,546,19,K.brown,700),n.fillStyle="rgba(255,249,241,0.16)",Re(n,510,520,200,52,18),n.fill(),n.strokeStyle="rgba(245,200,150,0.5)",n.lineWidth=2,Re(n,510,520,200,52,18),n.stroke(),Xe(n,"返回",610,546,19,K.gold,600)}function xe(F,I){const O=I.getBoundingClientRect(),H=(F.clientX-O.left)*s.dpr,te=(F.clientY-O.top)*s.dpr;return{x:(H-s.ox)/s.s,y:(te-s.oy)/s.s}}function Ee(F){if(F.preventDefault(),o.ensure(),u==="title"){E();return}if(u==="bedroom"){const{x:I,y:O}=xe(F,i);if(Di(I,O,ot-36,34,24)){o.toggleMute();return}if(pn([ot-222,12,44,44],I,O)){u="shop";return}if(pn([ot-274,12,44,44],I,O)){u="achieve";return}if(pn([ot-326,12,44,44],I,O)){u="gallery";return}if(pn([46,550,160,36],I,O)){u="levelsel";return}if(ce&&pn(ce,I,O)){f.level===21?f.level=f.maxLevel:f.level>1&&f.level--,y("gm_level",f.level);return}if(j&&pn(j,I,O)){f.level<f.maxLevel?f.level++:f.maxLevel>=3&&f.level!==21&&(f.level=21),y("gm_level",f.level);return}if(r){const H=i.getBoundingClientRect();r.onPointer(F.clientX,F.clientY,H)==="bed_click"&&P()}return}if(u==="shop"){const{x:I,y:O}=xe(F,i);if(Di(I,O,866,66,20)){u="bedroom";return}const H=l.onPointer(I,O,f);if(!H)return;if(H.action==="close")u="bedroom";else if(H.action==="tab")l.tab=H.tab;else if(H.action==="buy"){if(!H.afford){l.flash={text:"星星不够",t:performance.now()/1e3};return}H.kind==="furniture"?(f.inventory.furniture.push(H.id),r.placeFurniture(H.id)):H.kind==="outfit"?(f.inventory.outfit.push(H.id),f.equipped.outfit=H.id,r.equipOutfit(H.id)):H.kind==="skin"&&(f.inventory.skin.push(H.id),f.equipped.skin=H.id,r.equipSkin(H.id)),f.stardust-=H.price,C(),l.flash={text:"兑换成功 ✦",t:performance.now()/1e3},A(null)}else H.action==="equip"?(f.equipped[H.kind]=H.id,H.kind==="outfit"?r.equipOutfit(H.id):r.equipSkin(H.id),y("gm_equipped",f.equipped)):H.action==="unequip"&&(f.equipped[H.kind]=null,H.kind==="outfit"&&r.equipOutfit(null),y("gm_equipped",f.equipped));return}if(u==="dream"){const{x:I,y:O}=xe(F,i);if(Di(I,O,ot-36,34,24)){o.toggleMute();return}if(Di(I,O,ot-88,34,24)){U();return}h.pointerDown(F.pointerId,I,O);return}if(u==="constellation"){const{x:I,y:O}=xe(F,i);if(c.onPointer(I,O)==="done"){if(c.links.length>0){const te=c.data();f.constellations.push(te),f.constellations.length>6&&(f.constellations=f.constellations.slice(-6)),f.lastConstellation=te,r&&r.addConstellationArt(te),y("gm_constellations",f.constellations),A(null)}else f.lastConstellation=null;x(h.stars,h.dist)}return}if(u==="return"){const{x:I,y:O}=xe(F,i);if(Di(I,O,ot-36,34,24)){o.toggleMute();return}if(f.lastConstellation&&pn([615,175,130,34],I,O)){oe();return}const H=[];for(let X=1;X<=f.maxLevel;X++)H.push(X);f.maxLevel>=3&&H.push(21);const te=34,ne=480-(H.length-1)*te/2;for(let X=0;X<H.length;X++)if(Di(I,O,ne+X*te,566,16)){z(H[X]);return}if(pn([280,450,170,52],I,O)){R();return}if(pn([470,450,200,52],I,O)){N();return}}if(u==="share"){const{x:I,y:O}=xe(F,i);if(pn([250,520,200,52],I,O)){$();return}if(pn([510,520,200,52],I,O)){u="return";return}return}if(u==="achieve"||u==="gallery"){const{x:I,y:O}=xe(F,i);if(Di(I,O,774,94,20)){u="bedroom";return}return}if(u==="levelsel"){const{x:I,y:O}=xe(F,i);if(Di(I,O,792,100,20)){u="bedroom";return}for(let H=0;H<20;H++){const te=H+1;if(te>f.maxLevel)continue;const ne=H%5,X=Math.floor(H/5),fe=155+ne*132,w=162+X*88;if(pn([fe,w,118,80],I,O)){f.level=te,y("gm_level",te),u="bedroom",o.pluck();return}}if(f.maxLevel>=3&&pn([155,514,646,44],I,O)){f.level=21,y("gm_level",21),u="bedroom",o.pluck();return}return}}function rt(F){if(F.code==="Escape"&&u==="shop"){u="bedroom";return}if(F.code==="Escape"&&u==="dream"){U();return}if(F.code==="Space"){F.preventDefault(),u==="title"?E():u==="dream"?h.jump():u==="return"&&N();return}u==="dream"&&((F.code==="ArrowLeft"||F.code==="KeyA")&&h.setMove(-1,!0),(F.code==="ArrowRight"||F.code==="KeyD")&&h.setMove(1,!0),(F.code==="ArrowUp"||F.code==="KeyW")&&h.jump(),(F.code==="ArrowDown"||F.code==="KeyS")&&h.lookBack())}function _t(F){u==="dream"&&((F.code==="ArrowLeft"||F.code==="KeyA")&&h.setMove(-1,!1),(F.code==="ArrowRight"||F.code==="KeyD")&&h.setMove(1,!1),(F.code==="Space"||F.code==="ArrowUp"||F.code==="KeyW")&&h.jumpCut())}function it(F){u==="dream"&&h.pointerUp(F.pointerId)}i.addEventListener("pointerdown",Ee),i.addEventListener("pointerup",it),i.addEventListener("pointercancel",it),window.addEventListener("keydown",rt),window.addEventListener("keyup",_t);let ce=null,j=null;function ae(){try{const F=performance.now()/1e3,I=Math.min(F-M,.05);M=F;const O=u==="bedroom"||u==="shop"||u==="transition"||u==="return";if(O&&r?(e.style.display="block",r.update(I),r.render()):e.style.display="none",n.setTransform(1,0,0,1,0,0),O?n.clearRect(0,0,i.width,i.height):(n.fillStyle=K.night0,n.fillRect(0,0,i.width,i.height)),n.setTransform(s.s,0,0,s.s,s.ox,s.oy),u==="title"?Pe(F):u==="bedroom"?we():u==="shop"?l.draw(n,f,F):u==="transition"?(p+=I,Oe(I),p>3.6&&(u="dream",h.level=f.level,h.reset(),o.setMode("dream"))):u==="dream"?(h.update(I),h.draw(n),h.ending&&h.endT>3&&(c.g={audio:o,nights:f.nights+1},c.reset(h.stars,f.nights+1),u="constellation")):u==="constellation"?(c.update(I),c.draw(n)):u==="share"?Se():u==="levelsel"?Q():u==="achieve"?re():u==="gallery"?pe():u==="return"&&(_+=I,D()),L(),q(F),S){const H=F-S.t;if(H>3.2)S=null;else{const te=Math.min(1,H*3)*(H>2.7?Math.max(0,(3.2-H)/.5):1);n.save(),n.translate(0,(1-te)*-90,0),n.globalAlpha=te,n.fillStyle="#FFF9F1",Re(n,280,18,400,66,18),n.fill(),n.strokeStyle=K.gold,n.lineWidth=2.5,Re(n,280,18,400,66,18),n.stroke();const ne=S.list[0];n.fillStyle=K.gold,as(n,316,51,14,F),n.fill(),Xe(n,`成就解锁 · ${ne.name}`,400,40,16,K.brown,700,"left"),Xe(n,`${ne.desc} · +${ne.reward}✦`,400,62,13,K.brownSoft,500,"left"),n.restore()}}}catch(F){window.__loopError=String(F&&F.stack||F),console.error("[loop]",F)}g=requestAnimationFrame(ae)}function Pe(F){const I=F;let O=n.createLinearGradient(0,0,0,An);O.addColorStop(0,K.night0),O.addColorStop(1,K.night1),n.fillStyle=O,n.fillRect(0,0,ot,An);for(let ne=0;ne<60;ne++){const X=(ne*173+I*6)%ot,fe=40+ne*97%340,w=.3+.5*Math.abs(Math.sin(I*1.5+ne));n.fillStyle=`rgba(245,200,150,${w.toFixed(3)})`,Fe(n,X,fe,1+ne%3*.6),n.fill()}n.fillStyle=K.gold,Jn(n,760,120,18,I*.4),n.fill();const H=n.createRadialGradient(760,120,2,760,120,50);H.addColorStop(0,"rgba(245,200,150,0.4)"),H.addColorStop(1,"rgba(245,200,150,0)"),n.fillStyle=H,Fe(n,760,120,50),n.fill(),gr.complete&&gr.naturalWidth&&(n.save(),Fe(n,480,92,46),n.clip(),n.drawImage(gr,434,46,92,92),n.restore(),n.strokeStyle=K.gold,n.lineWidth=3,Fe(n,480,92,48),n.stroke()),n.fillStyle="rgba(255,249,241,0.4)",Ey(n,480,440,140,30),n.fill(),Sm(n,480,420,1,{sleeping:!0}),Xe(n,"晚安，棉棉",480,196,56,K.gold,700),Xe(n,"身体是圈养的，灵魂是野生的",480,258,22,K.peach,500);const te=.5+.3*Math.sin(I*3);Xe(n,"点击任意处开始",480,520,20,`rgba(245,200,150,${te.toFixed(3)})`,500),Xe(n,"🔊 手机端请先关掉静音开关",480,564,14,"rgba(122,104,128,0.6)",400)}function we(){if(!r)return;ce=null,j=null;const F=r.doneCount();if(F>0&&!r.morning){const fe=F/5;n.fillStyle=`rgba(36,31,61,${(.08+.24*fe).toFixed(3)})`,n.fillRect(0,0,ot,An)}const I=r.projectItems(s);if(!r.requiredDone()){const fe=r.t;for(const w of["curtain","lamp","cup","blanket","chime"]){if(r.done[w])continue;const _e=I[w];if(!_e)continue;const me=.35+.25*Math.sin(fe*3+_e.x);n.strokeStyle=`rgba(232,169,107,${me.toFixed(3)})`,n.lineWidth=2.5,Fe(n,_e.x,_e.y,26+5*Math.sin(fe*3)),n.stroke()}}if(r.requiredDone()){const fe=r.t,w=I.bed;if(w){const _e=.4+.3*Math.sin(fe*4);n.strokeStyle=`rgba(245,185,197,${_e.toFixed(3)})`,n.lineWidth=4,Fe(n,w.x,w.y,70+8*Math.sin(fe*4)),n.stroke();const me=fe%2.2/2.2;Xe(n,"z",w.x+60,w.y-60-me*26,20*(1+me*.3),`rgba(245,200,150,${(1-me).toFixed(3)})`,700),Xe(n,"Z",w.x+80,w.y-84-me*22,28*(1+me*.3),`rgba(245,200,150,${(1-me*.8).toFixed(3)})`,700)}}n.fillStyle="rgba(255,249,241,0.75)",Re(n,330,14,300,82,16),n.fill(),Xe(n,"晚安，棉棉",480,34,26,K.brown),Xe(n,"睡前的仪式",480,62,16,K.brownSoft);const O=["curtain","cup","blanket"];for(let fe=0;fe<3;fe++){const w=480+(fe-1)*24;n.fillStyle=r.done[O[fe]]?K.sakuraDeep:"rgba(85,68,87,0.2)",Fe(n,w,84,5),n.fill()}const H=r.requiredDone()?"棉棉困了——点一点棉棉，送它去草原":"点一点房间里的小东西，帮棉棉准备睡觉";n.fillStyle="rgba(255,249,241,0.75)",Re(n,230,556,500,36,14),n.fill(),Xe(n,H,480,574,16,K.brownSoft),n.fillStyle="rgba(36,31,61,0.4)",Re(n,14,14,92,36,14),n.fill(),Xe(n,`✦ ${f.stardust}`,60,32,17,K.gold,700),n.fillStyle="rgba(36,31,61,0.4)",Fe(n,ot-200,34,22),n.fill(),n.strokeStyle=K.gold,n.lineWidth=2,Re(n,ot-209,30,18,15,3),n.stroke(),n.beginPath(),n.arc(ot-200,30,5,Math.PI,0),n.stroke(),n.fillStyle="rgba(36,31,61,0.4)",Fe(n,ot-252,34,22),n.fill(),n.fillStyle=K.gold,Re(n,ot-258,28,12,10,2),n.fill(),Re(n,ot-255,38,6,5,1),n.fill(),Re(n,ot-258,43,12,3,1),n.fill(),n.fillStyle="rgba(36,31,61,0.4)",Fe(n,ot-304,34,22),n.fill(),n.fillStyle=K.gold,Re(n,ot-310,28,12,14,2),n.fill(),n.strokeStyle="rgba(36,31,61,0.5)",n.lineWidth=1.5,n.beginPath(),n.moveTo(ot-304,28),n.lineTo(ot-304,42),n.stroke();const te=f.level>=21?"∞ 无尽星河":Y[f.level-1]||`第${f.level}关`;n.fillStyle="rgba(36,31,61,0.4)",Re(n,14,550,220,36,14),n.fill(),Xe(n,`第${f.level}关 · ${te}`,118,568,14,K.gold);const ne=f.ratings[`L${f.level}`]||0;for(let fe=0;fe<3;fe++)n.fillStyle=fe<ne?K.gold:"rgba(255,249,241,0.25)",Fe(n,186+fe*13,568,4),n.fill();if(!f.guideSeen&&!r.requiredDone()){const fe={curtain:"点这里，帮棉棉拉上窗帘",cup:"把水杯挪到床边",blanket:"给棉棉盖上毯子",chime:"摇一摇云朵风铃（梦境顺风）",lamp:"点亮星星灯（星星变多）"},_e=["curtain","cup","blanket","chime","lamp"].find(me=>!r.done[me]);if(_e&&I[_e]){const me=I[_e],T=r.t,v=Math.sin(T*3)*5,B=Math.min(780,Math.max(180,me.x)),W=me.y-86+v;n.fillStyle="#FFF9F1",Re(n,B-120,W-20,240,40,16),n.fill(),n.strokeStyle=K.sakura,n.lineWidth=2,Re(n,B-120,W-20,240,40,16),n.stroke(),n.fillStyle="#FFF9F1",n.beginPath(),n.moveTo(B-8,W+18),n.lineTo(B+8,W+18),n.lineTo(B,W+32),n.closePath(),n.fill(),Xe(n,fe[_e],B,W,14,K.brown,600)}}const X=f.maxLevel>=3;f.level>1&&(Xe(n,"‹",26,568,18,K.gold,700),ce=[14,550,30,36]),(f.level<f.maxLevel||X&&f.level===f.maxLevel&&f.level!==21)&&(Xe(n,"›",224,568,18,K.gold,700),j=[208,550,30,36])}function Oe(F){if(!r)return;const I=Math.min(.82,p*.7);n.fillStyle=`rgba(36,31,61,${I.toFixed(3)})`,n.fillRect(0,0,ot,An);const O=r.projectItems(s).bed,H=O?O.x:604,te=O?O.y:340,ne=n.createRadialGradient(H,te,0,H,te,90);if(ne.addColorStop(0,`rgba(245,200,150,${(.5*Math.min(1,p)).toFixed(3)})`),ne.addColorStop(1,"rgba(245,200,150,0)"),n.fillStyle=ne,Fe(n,H,te,90),n.fill(),p>.6)for(const X of d){const fe=Math.max(0,Math.min(1,(p-.6-X.delay)/1.2)),w=fe*fe*(3-2*fe),_e=X.sx+(X.tx-X.sx)*w,me=X.sy+(X.ty-X.sy)*w-Math.sin(w*Math.PI)*30;n.fillStyle=`rgba(245,200,150,${(.7*(1-fe*.3)).toFixed(3)})`,Jn(n,_e,me,X.r),n.fill()}if(p>1.2){const X=Math.min(1,(p-1.2)/1);Zu(n,480,310,1.2,{phase:p*10,alpha:X,glow:!0})}if(p>2.6){const fe=(p-2.6)/1*1400,w=n.createRadialGradient(480,300,0,480,300,fe);w.addColorStop(0,K.gold),w.addColorStop(.7,K.peach),w.addColorStop(1,"rgba(245,200,150,0)"),n.fillStyle=w,Fe(n,480,300,fe),n.fill()}}function D(){const F=Math.min(1,_*2);if(n.fillStyle=`rgba(255,249,241,${F.toFixed(3)})`,Re(n,260,160,440,260,24),n.fill(),n.strokeStyle=`rgba(85,68,87,${(F*.3).toFixed(3)})`,n.lineWidth=3,Re(n,260,160,440,260,24),n.stroke(),f.lastSouvenir){if(bm(n,f.lastSouvenir,480,210,2.8),Xe(n,f.lastSouvenir,480,256,26,K.brown,700),Xe(n,yy[f.lastSouvenir],480,282,16,K.brownSoft,500),f.lastEndless){const w=Math.floor(f.lastDist);Xe(n,`跑了 ${w} m`,480,312,18,K.gold,700),f.endlessBest&&Xe(n,`历史最佳 ${f.endlessBest} m`,480,336,14,K.brownSoft,500)}else{const w=f.lastRating||1;for(let _e=0;_e<3;_e++)n.fillStyle=_e<w?K.gold:"rgba(85,68,87,0.18)",Fe(n,452+_e*28,312,9),n.fill()}Xe(n,`摘了 ${f.lastStars} 颗星 · 坠落 ${f.lastFalls||0} 次`,480,342,15,K.brownSoft,500),Xe(n,`星星 +${f.lastStars}${f.lastBonus?`（含首通 +${f.lastBonus}）`:""}${f.dailyDouble?" · 每日首次×2":""}`,480,366,15,K.goldDeep,600),f.unlockedNew?Xe(n,"✦ 解锁了新关卡！",480,390,16,K.sakuraDeep,700):f.lastConstellation&&Xe(n,`「${f.lastConstellation.name}」已挂上墙`,480,390,15,K.brownSoft,600),f.lastConstellation&&(n.fillStyle="rgba(245,200,150,0.25)",Re(n,615,175,130,34,17),n.fill(),n.strokeStyle=K.gold,n.lineWidth=1.5,Re(n,615,175,130,34,17),n.stroke(),Xe(n,"分享星座 ✦",680,192,14,K.goldDeep,600))}const I=.97+.03*Math.sin(_*3);n.save(),n.translate(365,476),n.scale(I,I),n.fillStyle="rgba(201,185,223,0.35)",Re(n,-85,-26,170,52,18),n.fill(),n.strokeStyle=K.lavender,n.lineWidth=2.5,Re(n,-85,-26,170,52,18),n.stroke(),Xe(n,"回卧室休息",0,0,18,K.brown,600),n.restore(),n.save(),n.translate(570,476),n.scale(I,I),n.fillStyle=K.sakura,Re(n,-100,-26,200,52,18),n.fill(),n.strokeStyle=K.brown,n.lineWidth=2.5,Re(n,-100,-26,200,52,18),n.stroke();const O=f.level<=f.maxLevel&&f.maxLevel>1?`继续第 ${f.level} 关`:"继续闯关";Xe(n,`${O} ✦`,0,0,18,K.brown,700),n.restore(),Xe(n,`第 ${f.nights} 夜 · 晚安`,480,528,14,K.brownSoft,500);const H=[];for(let w=1;w<=f.maxLevel;w++)H.push(w);f.maxLevel>=3&&H.push(21);const te=H.length,ne=13,X=34,fe=480-(te-1)*X/2;H.forEach((w,_e)=>{const me=fe+_e*X,T=w===f.level;n.fillStyle=T?K.sakura:"rgba(255,249,241,0.9)",Fe(n,me,566,ne),n.fill(),n.strokeStyle=T?K.brown:"rgba(85,68,87,0.3)",n.lineWidth=T?2.5:1.5,Fe(n,me,566,ne),n.stroke(),Xe(n,w===21?"∞":String(w),me,567,12,K.brown,700)})}function L(){n.fillStyle="rgba(36,31,61,0.4)",Fe(n,ot-36,34,22),n.fill(),n.fillStyle=o.muted?K.peach:K.gold,n.font=`700 22px ${Od}`,n.textAlign="center",n.textBaseline="middle",n.fillText(o.muted?"✕":"♪",ot-36,34),u==="dream"&&(n.fillStyle="rgba(36,31,61,0.4)",Fe(n,ot-88,34,22),n.fill(),n.strokeStyle=K.gold,n.lineWidth=2.2,Re(n,ot-96,26,12,16,2),n.stroke(),n.beginPath(),n.moveTo(ot-90,34),n.lineTo(ot-82,34),n.moveTo(ot-85,30),n.lineTo(ot-82,34),n.lineTo(ot-85,38),n.stroke())}function q(F){const I=i.getBoundingClientRect();if(I.width>=I.height*1.15)return!1;n.setTransform(1,0,0,1,0,0),n.fillStyle="rgba(36,31,61,0.92)",n.fillRect(0,0,i.width,i.height),n.setTransform(s.s,0,0,s.s,s.ox,s.oy);const O=An/2,H=Math.sin(F*2)*.18;return n.save(),n.translate(480,O-40),n.rotate(-.5+H),n.strokeStyle=K.gold,n.lineWidth=5,Re(n,-42,-70,84,140,12),n.stroke(),n.fillStyle="rgba(245,200,150,0.25)",Re(n,-34,-60,68,120,8),n.fill(),n.restore(),n.strokeStyle=K.peach,n.lineWidth=4,n.beginPath(),n.arc(480,O-40,96,-.5,1.1),n.stroke(),Xe(n,"把手机横过来玩 ✧",480,O+88,26,K.gold,700),Xe(n,"横屏体验更好哦",480,O+124,17,K.peach,500),!0}return g=requestAnimationFrame(ae),window.__debug={getState:()=>u,getBedroom:()=>r,getDream:()=>h,getConstellation:()=>c,setState:F=>{u=F},game:f,view:s},{destroy(){cancelAnimationFrame(g),i.removeEventListener("pointerdown",Ee),i.removeEventListener("pointerup",it),i.removeEventListener("pointercancel",it),window.removeEventListener("keydown",rt),window.removeEventListener("keyup",_t),window.removeEventListener("resize",a),r&&r.reset()}}}function pn(i,e,n){return e>=i[0]&&e<=i[0]+i[2]&&n>=i[1]&&n<=i[1]+i[3]}function Di(i,e,n,s,r){return(i-n)**2+(e-s)**2<=r*r}function Xe(i,e,n,s,r,a,o=600,l="center"){i.fillStyle=a,i.font=`${o} ${r}px ${Od}`,i.textAlign=l,i.textBaseline="middle",i.fillText(e,n,s)}function Ey(i,e,n,s,r){i.beginPath(),i.ellipse(e,n,s,r,0,0,Math.PI*2)}const Ty=Xp({__name:"App",setup(i){const e=df(null),n=df(null);let s=null;return Eu(()=>{e.value&&n.value&&(s=by(e.value,n.value))}),Tu(()=>{s==null||s.destroy()}),(r,a)=>(R0(),D0(Hn,null,[Ia("canvas",{ref_key:"canvas3dRef",ref:n,class:"cv3d"},null,512),Ia("canvas",{ref_key:"canvas2dRef",ref:e,class:"cv2d"},null,512)],64))}});vm(Ty).mount("#app");
