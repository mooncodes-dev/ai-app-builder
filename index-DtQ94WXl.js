(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const o of l)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(l){const o={};return l.integrity&&(o.integrity=l.integrity),l.referrerPolicy&&(o.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?o.credentials="include":l.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(l){if(l.ep)return;l.ep=!0;const o=n(l);fetch(l.href,o)}})();function zc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var ta={exports:{}},al={},na={exports:{}},L={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var er=Symbol.for("react.element"),_c=Symbol.for("react.portal"),Pc=Symbol.for("react.fragment"),Tc=Symbol.for("react.strict_mode"),Ic=Symbol.for("react.profiler"),Lc=Symbol.for("react.provider"),Mc=Symbol.for("react.context"),bc=Symbol.for("react.forward_ref"),Oc=Symbol.for("react.suspense"),Rc=Symbol.for("react.memo"),Dc=Symbol.for("react.lazy"),Wi=Symbol.iterator;function Fc(e){return e===null||typeof e!="object"?null:(e=Wi&&e[Wi]||e["@@iterator"],typeof e=="function"?e:null)}var ra={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},la=Object.assign,oa={};function fn(e,t,n){this.props=e,this.context=t,this.refs=oa,this.updater=n||ra}fn.prototype.isReactComponent={};fn.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};fn.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ia(){}ia.prototype=fn.prototype;function qo(e,t,n){this.props=e,this.context=t,this.refs=oa,this.updater=n||ra}var Xo=qo.prototype=new ia;Xo.constructor=qo;la(Xo,fn.prototype);Xo.isPureReactComponent=!0;var Qi=Array.isArray,sa=Object.prototype.hasOwnProperty,Jo={current:null},aa={key:!0,ref:!0,__self:!0,__source:!0};function ua(e,t,n){var r,l={},o=null,i=null;if(t!=null)for(r in t.ref!==void 0&&(i=t.ref),t.key!==void 0&&(o=""+t.key),t)sa.call(t,r)&&!aa.hasOwnProperty(r)&&(l[r]=t[r]);var s=arguments.length-2;if(s===1)l.children=n;else if(1<s){for(var a=Array(s),f=0;f<s;f++)a[f]=arguments[f+2];l.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)l[r]===void 0&&(l[r]=s[r]);return{$$typeof:er,type:e,key:o,ref:i,props:l,_owner:Jo.current}}function Ac(e,t){return{$$typeof:er,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Go(e){return typeof e=="object"&&e!==null&&e.$$typeof===er}function $c(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Ki=/\/+/g;function zl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?$c(""+e.key):t.toString(36)}function Nr(e,t,n,r,l){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case er:case _c:i=!0}}if(i)return i=e,l=l(i),e=r===""?"."+zl(i,0):r,Qi(l)?(n="",e!=null&&(n=e.replace(Ki,"$&/")+"/"),Nr(l,t,n,"",function(f){return f})):l!=null&&(Go(l)&&(l=Ac(l,n+(!l.key||i&&i.key===l.key?"":(""+l.key).replace(Ki,"$&/")+"/")+e)),t.push(l)),1;if(i=0,r=r===""?".":r+":",Qi(e))for(var s=0;s<e.length;s++){o=e[s];var a=r+zl(o,s);i+=Nr(o,t,n,a,l)}else if(a=Fc(e),typeof a=="function")for(e=a.call(e),s=0;!(o=e.next()).done;)o=o.value,a=r+zl(o,s++),i+=Nr(o,t,n,a,l);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return i}function sr(e,t,n){if(e==null)return e;var r=[],l=0;return Nr(e,r,"","",function(o){return t.call(n,o,l++)}),r}function Bc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe={current:null},jr={transition:null},Uc={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:jr,ReactCurrentOwner:Jo};function ca(){throw Error("act(...) is not supported in production builds of React.")}L.Children={map:sr,forEach:function(e,t,n){sr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return sr(e,function(){t++}),t},toArray:function(e){return sr(e,function(t){return t})||[]},only:function(e){if(!Go(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};L.Component=fn;L.Fragment=Pc;L.Profiler=Ic;L.PureComponent=qo;L.StrictMode=Tc;L.Suspense=Oc;L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Uc;L.act=ca;L.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=la({},e.props),l=e.key,o=e.ref,i=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,i=Jo.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in t)sa.call(t,a)&&!aa.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&s!==void 0?s[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){s=Array(a);for(var f=0;f<a;f++)s[f]=arguments[f+2];r.children=s}return{$$typeof:er,type:e.type,key:l,ref:o,props:r,_owner:i}};L.createContext=function(e){return e={$$typeof:Mc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Lc,_context:e},e.Consumer=e};L.createElement=ua;L.createFactory=function(e){var t=ua.bind(null,e);return t.type=e,t};L.createRef=function(){return{current:null}};L.forwardRef=function(e){return{$$typeof:bc,render:e}};L.isValidElement=Go;L.lazy=function(e){return{$$typeof:Dc,_payload:{_status:-1,_result:e},_init:Bc}};L.memo=function(e,t){return{$$typeof:Rc,type:e,compare:t===void 0?null:t}};L.startTransition=function(e){var t=jr.transition;jr.transition={};try{e()}finally{jr.transition=t}};L.unstable_act=ca;L.useCallback=function(e,t){return fe.current.useCallback(e,t)};L.useContext=function(e){return fe.current.useContext(e)};L.useDebugValue=function(){};L.useDeferredValue=function(e){return fe.current.useDeferredValue(e)};L.useEffect=function(e,t){return fe.current.useEffect(e,t)};L.useId=function(){return fe.current.useId()};L.useImperativeHandle=function(e,t,n){return fe.current.useImperativeHandle(e,t,n)};L.useInsertionEffect=function(e,t){return fe.current.useInsertionEffect(e,t)};L.useLayoutEffect=function(e,t){return fe.current.useLayoutEffect(e,t)};L.useMemo=function(e,t){return fe.current.useMemo(e,t)};L.useReducer=function(e,t,n){return fe.current.useReducer(e,t,n)};L.useRef=function(e){return fe.current.useRef(e)};L.useState=function(e){return fe.current.useState(e)};L.useSyncExternalStore=function(e,t,n){return fe.current.useSyncExternalStore(e,t,n)};L.useTransition=function(){return fe.current.useTransition()};L.version="18.3.1";na.exports=L;var O=na.exports;const Hc=zc(O);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vc=O,Wc=Symbol.for("react.element"),Qc=Symbol.for("react.fragment"),Kc=Object.prototype.hasOwnProperty,Yc=Vc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qc={key:!0,ref:!0,__self:!0,__source:!0};function da(e,t,n){var r,l={},o=null,i=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(i=t.ref);for(r in t)Kc.call(t,r)&&!qc.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:Wc,type:e,key:o,ref:i,props:l,_owner:Yc.current}}al.Fragment=Qc;al.jsx=da;al.jsxs=da;ta.exports=al;var u=ta.exports,eo={},fa={exports:{}},Ce={},pa={exports:{}},ma={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,T){var I=C.length;C.push(T);e:for(;0<I;){var q=I-1>>>1,ee=C[q];if(0<l(ee,T))C[q]=T,C[I]=ee,I=q;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var T=C[0],I=C.pop();if(I!==T){C[0]=I;e:for(var q=0,ee=C.length,or=ee>>>1;q<or;){var wt=2*(q+1)-1,jl=C[wt],St=wt+1,ir=C[St];if(0>l(jl,I))St<ee&&0>l(ir,jl)?(C[q]=ir,C[St]=I,q=St):(C[q]=jl,C[wt]=I,q=wt);else if(St<ee&&0>l(ir,I))C[q]=ir,C[St]=I,q=St;else break e}}return T}function l(C,T){var I=C.sortIndex-T.sortIndex;return I!==0?I:C.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var i=Date,s=i.now();e.unstable_now=function(){return i.now()-s}}var a=[],f=[],g=1,h=null,p=3,v=!1,k=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(C){for(var T=n(f);T!==null;){if(T.callback===null)r(f);else if(T.startTime<=C)r(f),T.sortIndex=T.expirationTime,t(a,T);else break;T=n(f)}}function y(C){if(w=!1,m(C),!k)if(n(a)!==null)k=!0,xe(N);else{var T=n(f);T!==null&&Ae(y,T.startTime-C)}}function N(C,T){k=!1,w&&(w=!1,d(P),P=-1),v=!0;var I=p;try{for(m(T),h=n(a);h!==null&&(!(h.expirationTime>T)||C&&!M());){var q=h.callback;if(typeof q=="function"){h.callback=null,p=h.priorityLevel;var ee=q(h.expirationTime<=T);T=e.unstable_now(),typeof ee=="function"?h.callback=ee:h===n(a)&&r(a),m(T)}else r(a);h=n(a)}if(h!==null)var or=!0;else{var wt=n(f);wt!==null&&Ae(y,wt.startTime-T),or=!1}return or}finally{h=null,p=I,v=!1}}var z=!1,_=null,P=-1,V=5,E=-1;function M(){return!(e.unstable_now()-E<V)}function D(){if(_!==null){var C=e.unstable_now();E=C;var T=!0;try{T=_(!0,C)}finally{T?A():(z=!1,_=null)}}else z=!1}var A;if(typeof c=="function")A=function(){c(D)};else if(typeof MessageChannel<"u"){var Cl=new MessageChannel,Nl=Cl.port2;Cl.port1.onmessage=D,A=function(){Nl.postMessage(null)}}else A=function(){S(D,0)};function xe(C){_=C,z||(z=!0,A())}function Ae(C,T){P=S(function(){C(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){k||v||(k=!0,xe(N))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):V=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(C){switch(p){case 1:case 2:case 3:var T=3;break;default:T=p}var I=p;p=T;try{return C()}finally{p=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,T){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var I=p;p=C;try{return T()}finally{p=I}},e.unstable_scheduleCallback=function(C,T,I){var q=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?q+I:q):I=q,C){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=I+ee,C={id:g++,callback:T,priorityLevel:C,startTime:I,expirationTime:ee,sortIndex:-1},I>q?(C.sortIndex=I,t(f,C),n(a)===null&&C===n(f)&&(w?(d(P),P=-1):w=!0,Ae(y,I-q))):(C.sortIndex=ee,t(a,C),k||v||(k=!0,xe(N))),C},e.unstable_shouldYield=M,e.unstable_wrapCallback=function(C){var T=p;return function(){var I=p;p=T;try{return C.apply(this,arguments)}finally{p=I}}}})(ma);pa.exports=ma;var Xc=pa.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jc=O,Ee=Xc;function x(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ha=new Set,Rn={};function Ot(e,t){ln(e,t),ln(e+"Capture",t)}function ln(e,t){for(Rn[e]=t,e=0;e<t.length;e++)ha.add(t[e])}var Xe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),to=Object.prototype.hasOwnProperty,Gc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Yi={},qi={};function Zc(e){return to.call(qi,e)?!0:to.call(Yi,e)?!1:Gc.test(e)?qi[e]=!0:(Yi[e]=!0,!1)}function ed(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function td(e,t,n,r){if(t===null||typeof t>"u"||ed(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function pe(e,t,n,r,l,o,i){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=i}var oe={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){oe[e]=new pe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];oe[t]=new pe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){oe[e]=new pe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){oe[e]=new pe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){oe[e]=new pe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){oe[e]=new pe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){oe[e]=new pe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){oe[e]=new pe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){oe[e]=new pe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Zo=/[\-:]([a-z])/g;function ei(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Zo,ei);oe[t]=new pe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Zo,ei);oe[t]=new pe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Zo,ei);oe[t]=new pe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){oe[e]=new pe(e,1,!1,e.toLowerCase(),null,!1,!1)});oe.xlinkHref=new pe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){oe[e]=new pe(e,1,!1,e.toLowerCase(),null,!0,!0)});function ti(e,t,n,r){var l=oe.hasOwnProperty(t)?oe[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(td(t,n,l,r)&&(n=null),r||l===null?Zc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var et=Jc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ar=Symbol.for("react.element"),At=Symbol.for("react.portal"),$t=Symbol.for("react.fragment"),ni=Symbol.for("react.strict_mode"),no=Symbol.for("react.profiler"),ga=Symbol.for("react.provider"),va=Symbol.for("react.context"),ri=Symbol.for("react.forward_ref"),ro=Symbol.for("react.suspense"),lo=Symbol.for("react.suspense_list"),li=Symbol.for("react.memo"),nt=Symbol.for("react.lazy"),ya=Symbol.for("react.offscreen"),Xi=Symbol.iterator;function hn(e){return e===null||typeof e!="object"?null:(e=Xi&&e[Xi]||e["@@iterator"],typeof e=="function"?e:null)}var K=Object.assign,_l;function En(e){if(_l===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);_l=t&&t[1]||""}return`
`+_l+e}var Pl=!1;function Tl(e,t){if(!e||Pl)return"";Pl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(f){var r=f}Reflect.construct(e,[],t)}else{try{t.call()}catch(f){r=f}e.call(t.prototype)}else{try{throw Error()}catch(f){r=f}e()}}catch(f){if(f&&r&&typeof f.stack=="string"){for(var l=f.stack.split(`
`),o=r.stack.split(`
`),i=l.length-1,s=o.length-1;1<=i&&0<=s&&l[i]!==o[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==o[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==o[s]){var a=`
`+l[i].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=i&&0<=s);break}}}finally{Pl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?En(e):""}function nd(e){switch(e.tag){case 5:return En(e.type);case 16:return En("Lazy");case 13:return En("Suspense");case 19:return En("SuspenseList");case 0:case 2:case 15:return e=Tl(e.type,!1),e;case 11:return e=Tl(e.type.render,!1),e;case 1:return e=Tl(e.type,!0),e;default:return""}}function oo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $t:return"Fragment";case At:return"Portal";case no:return"Profiler";case ni:return"StrictMode";case ro:return"Suspense";case lo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case va:return(e.displayName||"Context")+".Consumer";case ga:return(e._context.displayName||"Context")+".Provider";case ri:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case li:return t=e.displayName||null,t!==null?t:oo(e.type)||"Memo";case nt:t=e._payload,e=e._init;try{return oo(e(t))}catch{}}return null}function rd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return oo(t);case 8:return t===ni?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function gt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function xa(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ld(e){var t=xa(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(i){r=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(i){r=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ur(e){e._valueTracker||(e._valueTracker=ld(e))}function ka(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=xa(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Dr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function io(e,t){var n=t.checked;return K({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ji(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=gt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function wa(e,t){t=t.checked,t!=null&&ti(e,"checked",t,!1)}function so(e,t){wa(e,t);var n=gt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ao(e,t.type,n):t.hasOwnProperty("defaultValue")&&ao(e,t.type,gt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Gi(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ao(e,t,n){(t!=="number"||Dr(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Cn=Array.isArray;function Jt(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+gt(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function uo(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(x(91));return K({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zi(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(x(92));if(Cn(n)){if(1<n.length)throw Error(x(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:gt(n)}}function Sa(e,t){var n=gt(t.value),r=gt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function es(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Ea(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function co(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Ea(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var cr,Ca=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(cr=cr||document.createElement("div"),cr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=cr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Dn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},od=["Webkit","ms","Moz","O"];Object.keys(zn).forEach(function(e){od.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),zn[t]=zn[e]})});function Na(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||zn.hasOwnProperty(e)&&zn[e]?(""+t).trim():t+"px"}function ja(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=Na(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var id=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function fo(e,t){if(t){if(id[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(x(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(x(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(x(61))}if(t.style!=null&&typeof t.style!="object")throw Error(x(62))}}function po(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var mo=null;function oi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ho=null,Gt=null,Zt=null;function ts(e){if(e=rr(e)){if(typeof ho!="function")throw Error(x(280));var t=e.stateNode;t&&(t=pl(t),ho(e.stateNode,e.type,t))}}function za(e){Gt?Zt?Zt.push(e):Zt=[e]:Gt=e}function _a(){if(Gt){var e=Gt,t=Zt;if(Zt=Gt=null,ts(e),t)for(e=0;e<t.length;e++)ts(t[e])}}function Pa(e,t){return e(t)}function Ta(){}var Il=!1;function Ia(e,t,n){if(Il)return e(t,n);Il=!0;try{return Pa(e,t,n)}finally{Il=!1,(Gt!==null||Zt!==null)&&(Ta(),_a())}}function Fn(e,t){var n=e.stateNode;if(n===null)return null;var r=pl(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(x(231,t,typeof n));return n}var go=!1;if(Xe)try{var gn={};Object.defineProperty(gn,"passive",{get:function(){go=!0}}),window.addEventListener("test",gn,gn),window.removeEventListener("test",gn,gn)}catch{go=!1}function sd(e,t,n,r,l,o,i,s,a){var f=Array.prototype.slice.call(arguments,3);try{t.apply(n,f)}catch(g){this.onError(g)}}var _n=!1,Fr=null,Ar=!1,vo=null,ad={onError:function(e){_n=!0,Fr=e}};function ud(e,t,n,r,l,o,i,s,a){_n=!1,Fr=null,sd.apply(ad,arguments)}function cd(e,t,n,r,l,o,i,s,a){if(ud.apply(this,arguments),_n){if(_n){var f=Fr;_n=!1,Fr=null}else throw Error(x(198));Ar||(Ar=!0,vo=f)}}function Rt(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function La(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ns(e){if(Rt(e)!==e)throw Error(x(188))}function dd(e){var t=e.alternate;if(!t){if(t=Rt(e),t===null)throw Error(x(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var o=l.alternate;if(o===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===o.child){for(o=l.child;o;){if(o===n)return ns(l),e;if(o===r)return ns(l),t;o=o.sibling}throw Error(x(188))}if(n.return!==r.return)n=l,r=o;else{for(var i=!1,s=l.child;s;){if(s===n){i=!0,n=l,r=o;break}if(s===r){i=!0,r=l,n=o;break}s=s.sibling}if(!i){for(s=o.child;s;){if(s===n){i=!0,n=o,r=l;break}if(s===r){i=!0,r=o,n=l;break}s=s.sibling}if(!i)throw Error(x(189))}}if(n.alternate!==r)throw Error(x(190))}if(n.tag!==3)throw Error(x(188));return n.stateNode.current===n?e:t}function Ma(e){return e=dd(e),e!==null?ba(e):null}function ba(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=ba(e);if(t!==null)return t;e=e.sibling}return null}var Oa=Ee.unstable_scheduleCallback,rs=Ee.unstable_cancelCallback,fd=Ee.unstable_shouldYield,pd=Ee.unstable_requestPaint,X=Ee.unstable_now,md=Ee.unstable_getCurrentPriorityLevel,ii=Ee.unstable_ImmediatePriority,Ra=Ee.unstable_UserBlockingPriority,$r=Ee.unstable_NormalPriority,hd=Ee.unstable_LowPriority,Da=Ee.unstable_IdlePriority,ul=null,He=null;function gd(e){if(He&&typeof He.onCommitFiberRoot=="function")try{He.onCommitFiberRoot(ul,e,void 0,(e.current.flags&128)===128)}catch{}}var Re=Math.clz32?Math.clz32:xd,vd=Math.log,yd=Math.LN2;function xd(e){return e>>>=0,e===0?32:31-(vd(e)/yd|0)|0}var dr=64,fr=4194304;function Nn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Br(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,o=e.pingedLanes,i=n&268435455;if(i!==0){var s=i&~l;s!==0?r=Nn(s):(o&=i,o!==0&&(r=Nn(o)))}else i=n&~l,i!==0?r=Nn(i):o!==0&&(r=Nn(o));if(r===0)return 0;if(t!==0&&t!==r&&!(t&l)&&(l=r&-r,o=t&-t,l>=o||l===16&&(o&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Re(t),l=1<<n,r|=e[n],t&=~l;return r}function kd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,o=e.pendingLanes;0<o;){var i=31-Re(o),s=1<<i,a=l[i];a===-1?(!(s&n)||s&r)&&(l[i]=kd(s,t)):a<=t&&(e.expiredLanes|=s),o&=~s}}function yo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Fa(){var e=dr;return dr<<=1,!(dr&4194240)&&(dr=64),e}function Ll(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function tr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Re(t),e[t]=n}function Sd(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-Re(n),o=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~o}}function si(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Re(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var R=0;function Aa(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var $a,ai,Ba,Ua,Ha,xo=!1,pr=[],at=null,ut=null,ct=null,An=new Map,$n=new Map,lt=[],Ed="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ls(e,t){switch(e){case"focusin":case"focusout":at=null;break;case"dragenter":case"dragleave":ut=null;break;case"mouseover":case"mouseout":ct=null;break;case"pointerover":case"pointerout":An.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(t.pointerId)}}function vn(e,t,n,r,l,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[l]},t!==null&&(t=rr(t),t!==null&&ai(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function Cd(e,t,n,r,l){switch(t){case"focusin":return at=vn(at,e,t,n,r,l),!0;case"dragenter":return ut=vn(ut,e,t,n,r,l),!0;case"mouseover":return ct=vn(ct,e,t,n,r,l),!0;case"pointerover":var o=l.pointerId;return An.set(o,vn(An.get(o)||null,e,t,n,r,l)),!0;case"gotpointercapture":return o=l.pointerId,$n.set(o,vn($n.get(o)||null,e,t,n,r,l)),!0}return!1}function Va(e){var t=Nt(e.target);if(t!==null){var n=Rt(t);if(n!==null){if(t=n.tag,t===13){if(t=La(n),t!==null){e.blockedOn=t,Ha(e.priority,function(){Ba(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function zr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ko(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mo=r,n.target.dispatchEvent(r),mo=null}else return t=rr(n),t!==null&&ai(t),e.blockedOn=n,!1;t.shift()}return!0}function os(e,t,n){zr(e)&&n.delete(t)}function Nd(){xo=!1,at!==null&&zr(at)&&(at=null),ut!==null&&zr(ut)&&(ut=null),ct!==null&&zr(ct)&&(ct=null),An.forEach(os),$n.forEach(os)}function yn(e,t){e.blockedOn===t&&(e.blockedOn=null,xo||(xo=!0,Ee.unstable_scheduleCallback(Ee.unstable_NormalPriority,Nd)))}function Bn(e){function t(l){return yn(l,e)}if(0<pr.length){yn(pr[0],e);for(var n=1;n<pr.length;n++){var r=pr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(at!==null&&yn(at,e),ut!==null&&yn(ut,e),ct!==null&&yn(ct,e),An.forEach(t),$n.forEach(t),n=0;n<lt.length;n++)r=lt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<lt.length&&(n=lt[0],n.blockedOn===null);)Va(n),n.blockedOn===null&&lt.shift()}var en=et.ReactCurrentBatchConfig,Ur=!0;function jd(e,t,n,r){var l=R,o=en.transition;en.transition=null;try{R=1,ui(e,t,n,r)}finally{R=l,en.transition=o}}function zd(e,t,n,r){var l=R,o=en.transition;en.transition=null;try{R=4,ui(e,t,n,r)}finally{R=l,en.transition=o}}function ui(e,t,n,r){if(Ur){var l=ko(e,t,n,r);if(l===null)Ul(e,t,r,Hr,n),ls(e,r);else if(Cd(l,e,t,n,r))r.stopPropagation();else if(ls(e,r),t&4&&-1<Ed.indexOf(e)){for(;l!==null;){var o=rr(l);if(o!==null&&$a(o),o=ko(e,t,n,r),o===null&&Ul(e,t,r,Hr,n),o===l)break;l=o}l!==null&&r.stopPropagation()}else Ul(e,t,r,null,n)}}var Hr=null;function ko(e,t,n,r){if(Hr=null,e=oi(r),e=Nt(e),e!==null)if(t=Rt(e),t===null)e=null;else if(n=t.tag,n===13){if(e=La(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hr=e,null}function Wa(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(md()){case ii:return 1;case Ra:return 4;case $r:case hd:return 16;case Da:return 536870912;default:return 16}default:return 16}}var it=null,ci=null,_r=null;function Qa(){if(_r)return _r;var e,t=ci,n=t.length,r,l="value"in it?it.value:it.textContent,o=l.length;for(e=0;e<n&&t[e]===l[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===l[o-r];r++);return _r=l.slice(e,1<r?1-r:void 0)}function Pr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function mr(){return!0}function is(){return!1}function Ne(e){function t(n,r,l,o,i){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?mr:is,this.isPropagationStopped=is,this}return K(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=mr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=mr)},persist:function(){},isPersistent:mr}),t}var pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},di=Ne(pn),nr=K({},pn,{view:0,detail:0}),_d=Ne(nr),Ml,bl,xn,cl=K({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fi,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==xn&&(xn&&e.type==="mousemove"?(Ml=e.screenX-xn.screenX,bl=e.screenY-xn.screenY):bl=Ml=0,xn=e),Ml)},movementY:function(e){return"movementY"in e?e.movementY:bl}}),ss=Ne(cl),Pd=K({},cl,{dataTransfer:0}),Td=Ne(Pd),Id=K({},nr,{relatedTarget:0}),Ol=Ne(Id),Ld=K({},pn,{animationName:0,elapsedTime:0,pseudoElement:0}),Md=Ne(Ld),bd=K({},pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Od=Ne(bd),Rd=K({},pn,{data:0}),as=Ne(Rd),Dd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ad={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $d(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Ad[e])?!!t[e]:!1}function fi(){return $d}var Bd=K({},nr,{key:function(e){if(e.key){var t=Dd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Pr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Fd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fi,charCode:function(e){return e.type==="keypress"?Pr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ud=Ne(Bd),Hd=K({},cl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),us=Ne(Hd),Vd=K({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fi}),Wd=Ne(Vd),Qd=K({},pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Kd=Ne(Qd),Yd=K({},cl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qd=Ne(Yd),Xd=[9,13,27,32],pi=Xe&&"CompositionEvent"in window,Pn=null;Xe&&"documentMode"in document&&(Pn=document.documentMode);var Jd=Xe&&"TextEvent"in window&&!Pn,Ka=Xe&&(!pi||Pn&&8<Pn&&11>=Pn),cs=" ",ds=!1;function Ya(e,t){switch(e){case"keyup":return Xd.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function qa(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bt=!1;function Gd(e,t){switch(e){case"compositionend":return qa(t);case"keypress":return t.which!==32?null:(ds=!0,cs);case"textInput":return e=t.data,e===cs&&ds?null:e;default:return null}}function Zd(e,t){if(Bt)return e==="compositionend"||!pi&&Ya(e,t)?(e=Qa(),_r=ci=it=null,Bt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ka&&t.locale!=="ko"?null:t.data;default:return null}}var ef={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!ef[e.type]:t==="textarea"}function Xa(e,t,n,r){za(r),t=Vr(t,"onChange"),0<t.length&&(n=new di("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Tn=null,Un=null;function tf(e){su(e,0)}function dl(e){var t=Vt(e);if(ka(t))return e}function nf(e,t){if(e==="change")return t}var Ja=!1;if(Xe){var Rl;if(Xe){var Dl="oninput"in document;if(!Dl){var ps=document.createElement("div");ps.setAttribute("oninput","return;"),Dl=typeof ps.oninput=="function"}Rl=Dl}else Rl=!1;Ja=Rl&&(!document.documentMode||9<document.documentMode)}function ms(){Tn&&(Tn.detachEvent("onpropertychange",Ga),Un=Tn=null)}function Ga(e){if(e.propertyName==="value"&&dl(Un)){var t=[];Xa(t,Un,e,oi(e)),Ia(tf,t)}}function rf(e,t,n){e==="focusin"?(ms(),Tn=t,Un=n,Tn.attachEvent("onpropertychange",Ga)):e==="focusout"&&ms()}function lf(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return dl(Un)}function of(e,t){if(e==="click")return dl(t)}function sf(e,t){if(e==="input"||e==="change")return dl(t)}function af(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Fe=typeof Object.is=="function"?Object.is:af;function Hn(e,t){if(Fe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!to.call(t,l)||!Fe(e[l],t[l]))return!1}return!0}function hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gs(e,t){var n=hs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=hs(n)}}function Za(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Za(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function eu(){for(var e=window,t=Dr();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Dr(e.document)}return t}function mi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function uf(e){var t=eu(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Za(n.ownerDocument.documentElement,n)){if(r!==null&&mi(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,o=Math.min(r.start,l);r=r.end===void 0?o:Math.min(r.end,l),!e.extend&&o>r&&(l=r,r=o,o=l),l=gs(n,o);var i=gs(n,r);l&&i&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==i.node||e.focusOffset!==i.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),o>r?(e.addRange(t),e.extend(i.node,i.offset)):(t.setEnd(i.node,i.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var cf=Xe&&"documentMode"in document&&11>=document.documentMode,Ut=null,wo=null,In=null,So=!1;function vs(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;So||Ut==null||Ut!==Dr(r)||(r=Ut,"selectionStart"in r&&mi(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),In&&Hn(In,r)||(In=r,r=Vr(wo,"onSelect"),0<r.length&&(t=new di("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Ut)))}function hr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ht={animationend:hr("Animation","AnimationEnd"),animationiteration:hr("Animation","AnimationIteration"),animationstart:hr("Animation","AnimationStart"),transitionend:hr("Transition","TransitionEnd")},Fl={},tu={};Xe&&(tu=document.createElement("div").style,"AnimationEvent"in window||(delete Ht.animationend.animation,delete Ht.animationiteration.animation,delete Ht.animationstart.animation),"TransitionEvent"in window||delete Ht.transitionend.transition);function fl(e){if(Fl[e])return Fl[e];if(!Ht[e])return e;var t=Ht[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in tu)return Fl[e]=t[n];return e}var nu=fl("animationend"),ru=fl("animationiteration"),lu=fl("animationstart"),ou=fl("transitionend"),iu=new Map,ys="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function yt(e,t){iu.set(e,t),Ot(t,[e])}for(var Al=0;Al<ys.length;Al++){var $l=ys[Al],df=$l.toLowerCase(),ff=$l[0].toUpperCase()+$l.slice(1);yt(df,"on"+ff)}yt(nu,"onAnimationEnd");yt(ru,"onAnimationIteration");yt(lu,"onAnimationStart");yt("dblclick","onDoubleClick");yt("focusin","onFocus");yt("focusout","onBlur");yt(ou,"onTransitionEnd");ln("onMouseEnter",["mouseout","mouseover"]);ln("onMouseLeave",["mouseout","mouseover"]);ln("onPointerEnter",["pointerout","pointerover"]);ln("onPointerLeave",["pointerout","pointerover"]);Ot("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ot("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ot("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ot("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ot("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),pf=new Set("cancel close invalid load scroll toggle".split(" ").concat(jn));function xs(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,cd(r,t,void 0,e),e.currentTarget=null}function su(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var s=r[i],a=s.instance,f=s.currentTarget;if(s=s.listener,a!==o&&l.isPropagationStopped())break e;xs(l,s,f),o=a}else for(i=0;i<r.length;i++){if(s=r[i],a=s.instance,f=s.currentTarget,s=s.listener,a!==o&&l.isPropagationStopped())break e;xs(l,s,f),o=a}}}if(Ar)throw e=vo,Ar=!1,vo=null,e}function $(e,t){var n=t[zo];n===void 0&&(n=t[zo]=new Set);var r=e+"__bubble";n.has(r)||(au(t,e,2,!1),n.add(r))}function Bl(e,t,n){var r=0;t&&(r|=4),au(n,e,r,t)}var gr="_reactListening"+Math.random().toString(36).slice(2);function Vn(e){if(!e[gr]){e[gr]=!0,ha.forEach(function(n){n!=="selectionchange"&&(pf.has(n)||Bl(n,!1,e),Bl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[gr]||(t[gr]=!0,Bl("selectionchange",!1,t))}}function au(e,t,n,r){switch(Wa(t)){case 1:var l=jd;break;case 4:l=zd;break;default:l=ui}n=l.bind(null,t,n,e),l=void 0,!go||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function Ul(e,t,n,r,l){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var s=r.stateNode.containerInfo;if(s===l||s.nodeType===8&&s.parentNode===l)break;if(i===4)for(i=r.return;i!==null;){var a=i.tag;if((a===3||a===4)&&(a=i.stateNode.containerInfo,a===l||a.nodeType===8&&a.parentNode===l))return;i=i.return}for(;s!==null;){if(i=Nt(s),i===null)return;if(a=i.tag,a===5||a===6){r=o=i;continue e}s=s.parentNode}}r=r.return}Ia(function(){var f=o,g=oi(n),h=[];e:{var p=iu.get(e);if(p!==void 0){var v=di,k=e;switch(e){case"keypress":if(Pr(n)===0)break e;case"keydown":case"keyup":v=Ud;break;case"focusin":k="focus",v=Ol;break;case"focusout":k="blur",v=Ol;break;case"beforeblur":case"afterblur":v=Ol;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=ss;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Td;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Wd;break;case nu:case ru:case lu:v=Md;break;case ou:v=Kd;break;case"scroll":v=_d;break;case"wheel":v=qd;break;case"copy":case"cut":case"paste":v=Od;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=us}var w=(t&4)!==0,S=!w&&e==="scroll",d=w?p!==null?p+"Capture":null:p;w=[];for(var c=f,m;c!==null;){m=c;var y=m.stateNode;if(m.tag===5&&y!==null&&(m=y,d!==null&&(y=Fn(c,d),y!=null&&w.push(Wn(c,y,m)))),S)break;c=c.return}0<w.length&&(p=new v(p,k,null,n,g),h.push({event:p,listeners:w}))}}if(!(t&7)){e:{if(p=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",p&&n!==mo&&(k=n.relatedTarget||n.fromElement)&&(Nt(k)||k[Je]))break e;if((v||p)&&(p=g.window===g?g:(p=g.ownerDocument)?p.defaultView||p.parentWindow:window,v?(k=n.relatedTarget||n.toElement,v=f,k=k?Nt(k):null,k!==null&&(S=Rt(k),k!==S||k.tag!==5&&k.tag!==6)&&(k=null)):(v=null,k=f),v!==k)){if(w=ss,y="onMouseLeave",d="onMouseEnter",c="mouse",(e==="pointerout"||e==="pointerover")&&(w=us,y="onPointerLeave",d="onPointerEnter",c="pointer"),S=v==null?p:Vt(v),m=k==null?p:Vt(k),p=new w(y,c+"leave",v,n,g),p.target=S,p.relatedTarget=m,y=null,Nt(g)===f&&(w=new w(d,c+"enter",k,n,g),w.target=m,w.relatedTarget=S,y=w),S=y,v&&k)t:{for(w=v,d=k,c=0,m=w;m;m=Dt(m))c++;for(m=0,y=d;y;y=Dt(y))m++;for(;0<c-m;)w=Dt(w),c--;for(;0<m-c;)d=Dt(d),m--;for(;c--;){if(w===d||d!==null&&w===d.alternate)break t;w=Dt(w),d=Dt(d)}w=null}else w=null;v!==null&&ks(h,p,v,w,!1),k!==null&&S!==null&&ks(h,S,k,w,!0)}}e:{if(p=f?Vt(f):window,v=p.nodeName&&p.nodeName.toLowerCase(),v==="select"||v==="input"&&p.type==="file")var N=nf;else if(fs(p))if(Ja)N=sf;else{N=lf;var z=rf}else(v=p.nodeName)&&v.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(N=of);if(N&&(N=N(e,f))){Xa(h,N,n,g);break e}z&&z(e,p,f),e==="focusout"&&(z=p._wrapperState)&&z.controlled&&p.type==="number"&&ao(p,"number",p.value)}switch(z=f?Vt(f):window,e){case"focusin":(fs(z)||z.contentEditable==="true")&&(Ut=z,wo=f,In=null);break;case"focusout":In=wo=Ut=null;break;case"mousedown":So=!0;break;case"contextmenu":case"mouseup":case"dragend":So=!1,vs(h,n,g);break;case"selectionchange":if(cf)break;case"keydown":case"keyup":vs(h,n,g)}var _;if(pi)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else Bt?Ya(e,n)&&(P="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(Ka&&n.locale!=="ko"&&(Bt||P!=="onCompositionStart"?P==="onCompositionEnd"&&Bt&&(_=Qa()):(it=g,ci="value"in it?it.value:it.textContent,Bt=!0)),z=Vr(f,P),0<z.length&&(P=new as(P,e,null,n,g),h.push({event:P,listeners:z}),_?P.data=_:(_=qa(n),_!==null&&(P.data=_)))),(_=Jd?Gd(e,n):Zd(e,n))&&(f=Vr(f,"onBeforeInput"),0<f.length&&(g=new as("onBeforeInput","beforeinput",null,n,g),h.push({event:g,listeners:f}),g.data=_))}su(h,t)})}function Wn(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Vr(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,o=l.stateNode;l.tag===5&&o!==null&&(l=o,o=Fn(e,n),o!=null&&r.unshift(Wn(e,o,l)),o=Fn(e,t),o!=null&&r.push(Wn(e,o,l))),e=e.return}return r}function Dt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function ks(e,t,n,r,l){for(var o=t._reactName,i=[];n!==null&&n!==r;){var s=n,a=s.alternate,f=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&f!==null&&(s=f,l?(a=Fn(n,o),a!=null&&i.unshift(Wn(n,a,s))):l||(a=Fn(n,o),a!=null&&i.push(Wn(n,a,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var mf=/\r\n?/g,hf=/\u0000|\uFFFD/g;function ws(e){return(typeof e=="string"?e:""+e).replace(mf,`
`).replace(hf,"")}function vr(e,t,n){if(t=ws(t),ws(e)!==t&&n)throw Error(x(425))}function Wr(){}var Eo=null,Co=null;function No(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jo=typeof setTimeout=="function"?setTimeout:void 0,gf=typeof clearTimeout=="function"?clearTimeout:void 0,Ss=typeof Promise=="function"?Promise:void 0,vf=typeof queueMicrotask=="function"?queueMicrotask:typeof Ss<"u"?function(e){return Ss.resolve(null).then(e).catch(yf)}:jo;function yf(e){setTimeout(function(){throw e})}function Hl(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),Bn(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);Bn(t)}function dt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Es(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var mn=Math.random().toString(36).slice(2),Ue="__reactFiber$"+mn,Qn="__reactProps$"+mn,Je="__reactContainer$"+mn,zo="__reactEvents$"+mn,xf="__reactListeners$"+mn,kf="__reactHandles$"+mn;function Nt(e){var t=e[Ue];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Je]||n[Ue]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Es(e);e!==null;){if(n=e[Ue])return n;e=Es(e)}return t}e=n,n=e.parentNode}return null}function rr(e){return e=e[Ue]||e[Je],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Vt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(x(33))}function pl(e){return e[Qn]||null}var _o=[],Wt=-1;function xt(e){return{current:e}}function B(e){0>Wt||(e.current=_o[Wt],_o[Wt]=null,Wt--)}function F(e,t){Wt++,_o[Wt]=e.current,e.current=t}var vt={},ue=xt(vt),ge=xt(!1),Tt=vt;function on(e,t){var n=e.type.contextTypes;if(!n)return vt;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},o;for(o in n)l[o]=t[o];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function ve(e){return e=e.childContextTypes,e!=null}function Qr(){B(ge),B(ue)}function Cs(e,t,n){if(ue.current!==vt)throw Error(x(168));F(ue,t),F(ge,n)}function uu(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error(x(108,rd(e)||"Unknown",l));return K({},n,r)}function Kr(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||vt,Tt=ue.current,F(ue,e),F(ge,ge.current),!0}function Ns(e,t,n){var r=e.stateNode;if(!r)throw Error(x(169));n?(e=uu(e,t,Tt),r.__reactInternalMemoizedMergedChildContext=e,B(ge),B(ue),F(ue,e)):B(ge),F(ge,n)}var Qe=null,ml=!1,Vl=!1;function cu(e){Qe===null?Qe=[e]:Qe.push(e)}function wf(e){ml=!0,cu(e)}function kt(){if(!Vl&&Qe!==null){Vl=!0;var e=0,t=R;try{var n=Qe;for(R=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Qe=null,ml=!1}catch(l){throw Qe!==null&&(Qe=Qe.slice(e+1)),Oa(ii,kt),l}finally{R=t,Vl=!1}}return null}var Qt=[],Kt=0,Yr=null,qr=0,je=[],ze=0,It=null,Ke=1,Ye="";function Et(e,t){Qt[Kt++]=qr,Qt[Kt++]=Yr,Yr=e,qr=t}function du(e,t,n){je[ze++]=Ke,je[ze++]=Ye,je[ze++]=It,It=e;var r=Ke;e=Ye;var l=32-Re(r)-1;r&=~(1<<l),n+=1;var o=32-Re(t)+l;if(30<o){var i=l-l%5;o=(r&(1<<i)-1).toString(32),r>>=i,l-=i,Ke=1<<32-Re(t)+l|n<<l|r,Ye=o+e}else Ke=1<<o|n<<l|r,Ye=e}function hi(e){e.return!==null&&(Et(e,1),du(e,1,0))}function gi(e){for(;e===Yr;)Yr=Qt[--Kt],Qt[Kt]=null,qr=Qt[--Kt],Qt[Kt]=null;for(;e===It;)It=je[--ze],je[ze]=null,Ye=je[--ze],je[ze]=null,Ke=je[--ze],je[ze]=null}var Se=null,we=null,H=!1,Oe=null;function fu(e,t){var n=_e(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function js(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Se=e,we=dt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Se=e,we=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=It!==null?{id:Ke,overflow:Ye}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=_e(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Se=e,we=null,!0):!1;default:return!1}}function Po(e){return(e.mode&1)!==0&&(e.flags&128)===0}function To(e){if(H){var t=we;if(t){var n=t;if(!js(e,t)){if(Po(e))throw Error(x(418));t=dt(n.nextSibling);var r=Se;t&&js(e,t)?fu(r,n):(e.flags=e.flags&-4097|2,H=!1,Se=e)}}else{if(Po(e))throw Error(x(418));e.flags=e.flags&-4097|2,H=!1,Se=e}}}function zs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Se=e}function yr(e){if(e!==Se)return!1;if(!H)return zs(e),H=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!No(e.type,e.memoizedProps)),t&&(t=we)){if(Po(e))throw pu(),Error(x(418));for(;t;)fu(e,t),t=dt(t.nextSibling)}if(zs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(x(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){we=dt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}we=null}}else we=Se?dt(e.stateNode.nextSibling):null;return!0}function pu(){for(var e=we;e;)e=dt(e.nextSibling)}function sn(){we=Se=null,H=!1}function vi(e){Oe===null?Oe=[e]:Oe.push(e)}var Sf=et.ReactCurrentBatchConfig;function kn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(x(309));var r=n.stateNode}if(!r)throw Error(x(147,e));var l=r,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(i){var s=l.refs;i===null?delete s[o]:s[o]=i},t._stringRef=o,t)}if(typeof e!="string")throw Error(x(284));if(!n._owner)throw Error(x(290,e))}return e}function xr(e,t){throw e=Object.prototype.toString.call(t),Error(x(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function _s(e){var t=e._init;return t(e._payload)}function mu(e){function t(d,c){if(e){var m=d.deletions;m===null?(d.deletions=[c],d.flags|=16):m.push(c)}}function n(d,c){if(!e)return null;for(;c!==null;)t(d,c),c=c.sibling;return null}function r(d,c){for(d=new Map;c!==null;)c.key!==null?d.set(c.key,c):d.set(c.index,c),c=c.sibling;return d}function l(d,c){return d=ht(d,c),d.index=0,d.sibling=null,d}function o(d,c,m){return d.index=m,e?(m=d.alternate,m!==null?(m=m.index,m<c?(d.flags|=2,c):m):(d.flags|=2,c)):(d.flags|=1048576,c)}function i(d){return e&&d.alternate===null&&(d.flags|=2),d}function s(d,c,m,y){return c===null||c.tag!==6?(c=Jl(m,d.mode,y),c.return=d,c):(c=l(c,m),c.return=d,c)}function a(d,c,m,y){var N=m.type;return N===$t?g(d,c,m.props.children,y,m.key):c!==null&&(c.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===nt&&_s(N)===c.type)?(y=l(c,m.props),y.ref=kn(d,c,m),y.return=d,y):(y=Rr(m.type,m.key,m.props,null,d.mode,y),y.ref=kn(d,c,m),y.return=d,y)}function f(d,c,m,y){return c===null||c.tag!==4||c.stateNode.containerInfo!==m.containerInfo||c.stateNode.implementation!==m.implementation?(c=Gl(m,d.mode,y),c.return=d,c):(c=l(c,m.children||[]),c.return=d,c)}function g(d,c,m,y,N){return c===null||c.tag!==7?(c=Pt(m,d.mode,y,N),c.return=d,c):(c=l(c,m),c.return=d,c)}function h(d,c,m){if(typeof c=="string"&&c!==""||typeof c=="number")return c=Jl(""+c,d.mode,m),c.return=d,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case ar:return m=Rr(c.type,c.key,c.props,null,d.mode,m),m.ref=kn(d,null,c),m.return=d,m;case At:return c=Gl(c,d.mode,m),c.return=d,c;case nt:var y=c._init;return h(d,y(c._payload),m)}if(Cn(c)||hn(c))return c=Pt(c,d.mode,m,null),c.return=d,c;xr(d,c)}return null}function p(d,c,m,y){var N=c!==null?c.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return N!==null?null:s(d,c,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ar:return m.key===N?a(d,c,m,y):null;case At:return m.key===N?f(d,c,m,y):null;case nt:return N=m._init,p(d,c,N(m._payload),y)}if(Cn(m)||hn(m))return N!==null?null:g(d,c,m,y,null);xr(d,m)}return null}function v(d,c,m,y,N){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(m)||null,s(c,d,""+y,N);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ar:return d=d.get(y.key===null?m:y.key)||null,a(c,d,y,N);case At:return d=d.get(y.key===null?m:y.key)||null,f(c,d,y,N);case nt:var z=y._init;return v(d,c,m,z(y._payload),N)}if(Cn(y)||hn(y))return d=d.get(m)||null,g(c,d,y,N,null);xr(c,y)}return null}function k(d,c,m,y){for(var N=null,z=null,_=c,P=c=0,V=null;_!==null&&P<m.length;P++){_.index>P?(V=_,_=null):V=_.sibling;var E=p(d,_,m[P],y);if(E===null){_===null&&(_=V);break}e&&_&&E.alternate===null&&t(d,_),c=o(E,c,P),z===null?N=E:z.sibling=E,z=E,_=V}if(P===m.length)return n(d,_),H&&Et(d,P),N;if(_===null){for(;P<m.length;P++)_=h(d,m[P],y),_!==null&&(c=o(_,c,P),z===null?N=_:z.sibling=_,z=_);return H&&Et(d,P),N}for(_=r(d,_);P<m.length;P++)V=v(_,d,P,m[P],y),V!==null&&(e&&V.alternate!==null&&_.delete(V.key===null?P:V.key),c=o(V,c,P),z===null?N=V:z.sibling=V,z=V);return e&&_.forEach(function(M){return t(d,M)}),H&&Et(d,P),N}function w(d,c,m,y){var N=hn(m);if(typeof N!="function")throw Error(x(150));if(m=N.call(m),m==null)throw Error(x(151));for(var z=N=null,_=c,P=c=0,V=null,E=m.next();_!==null&&!E.done;P++,E=m.next()){_.index>P?(V=_,_=null):V=_.sibling;var M=p(d,_,E.value,y);if(M===null){_===null&&(_=V);break}e&&_&&M.alternate===null&&t(d,_),c=o(M,c,P),z===null?N=M:z.sibling=M,z=M,_=V}if(E.done)return n(d,_),H&&Et(d,P),N;if(_===null){for(;!E.done;P++,E=m.next())E=h(d,E.value,y),E!==null&&(c=o(E,c,P),z===null?N=E:z.sibling=E,z=E);return H&&Et(d,P),N}for(_=r(d,_);!E.done;P++,E=m.next())E=v(_,d,P,E.value,y),E!==null&&(e&&E.alternate!==null&&_.delete(E.key===null?P:E.key),c=o(E,c,P),z===null?N=E:z.sibling=E,z=E);return e&&_.forEach(function(D){return t(d,D)}),H&&Et(d,P),N}function S(d,c,m,y){if(typeof m=="object"&&m!==null&&m.type===$t&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ar:e:{for(var N=m.key,z=c;z!==null;){if(z.key===N){if(N=m.type,N===$t){if(z.tag===7){n(d,z.sibling),c=l(z,m.props.children),c.return=d,d=c;break e}}else if(z.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===nt&&_s(N)===z.type){n(d,z.sibling),c=l(z,m.props),c.ref=kn(d,z,m),c.return=d,d=c;break e}n(d,z);break}else t(d,z);z=z.sibling}m.type===$t?(c=Pt(m.props.children,d.mode,y,m.key),c.return=d,d=c):(y=Rr(m.type,m.key,m.props,null,d.mode,y),y.ref=kn(d,c,m),y.return=d,d=y)}return i(d);case At:e:{for(z=m.key;c!==null;){if(c.key===z)if(c.tag===4&&c.stateNode.containerInfo===m.containerInfo&&c.stateNode.implementation===m.implementation){n(d,c.sibling),c=l(c,m.children||[]),c.return=d,d=c;break e}else{n(d,c);break}else t(d,c);c=c.sibling}c=Gl(m,d.mode,y),c.return=d,d=c}return i(d);case nt:return z=m._init,S(d,c,z(m._payload),y)}if(Cn(m))return k(d,c,m,y);if(hn(m))return w(d,c,m,y);xr(d,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,c!==null&&c.tag===6?(n(d,c.sibling),c=l(c,m),c.return=d,d=c):(n(d,c),c=Jl(m,d.mode,y),c.return=d,d=c),i(d)):n(d,c)}return S}var an=mu(!0),hu=mu(!1),Xr=xt(null),Jr=null,Yt=null,yi=null;function xi(){yi=Yt=Jr=null}function ki(e){var t=Xr.current;B(Xr),e._currentValue=t}function Io(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function tn(e,t){Jr=e,yi=Yt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(he=!0),e.firstContext=null)}function Te(e){var t=e._currentValue;if(yi!==e)if(e={context:e,memoizedValue:t,next:null},Yt===null){if(Jr===null)throw Error(x(308));Yt=e,Jr.dependencies={lanes:0,firstContext:e}}else Yt=Yt.next=e;return t}var jt=null;function wi(e){jt===null?jt=[e]:jt.push(e)}function gu(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,wi(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ge(e,r)}function Ge(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var rt=!1;function Si(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vu(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function qe(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function ft(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,b&2){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ge(e,n)}return l=r.interleaved,l===null?(t.next=t,wi(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ge(e,n)}function Tr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,si(e,n)}}function Ps(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?l=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?l=o=t:o=o.next=t}else l=o=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:o,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Gr(e,t,n,r){var l=e.updateQueue;rt=!1;var o=l.firstBaseUpdate,i=l.lastBaseUpdate,s=l.shared.pending;if(s!==null){l.shared.pending=null;var a=s,f=a.next;a.next=null,i===null?o=f:i.next=f,i=a;var g=e.alternate;g!==null&&(g=g.updateQueue,s=g.lastBaseUpdate,s!==i&&(s===null?g.firstBaseUpdate=f:s.next=f,g.lastBaseUpdate=a))}if(o!==null){var h=l.baseState;i=0,g=f=a=null,s=o;do{var p=s.lane,v=s.eventTime;if((r&p)===p){g!==null&&(g=g.next={eventTime:v,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var k=e,w=s;switch(p=t,v=n,w.tag){case 1:if(k=w.payload,typeof k=="function"){h=k.call(v,h,p);break e}h=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=w.payload,p=typeof k=="function"?k.call(v,h,p):k,p==null)break e;h=K({},h,p);break e;case 2:rt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,p=l.effects,p===null?l.effects=[s]:p.push(s))}else v={eventTime:v,lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},g===null?(f=g=v,a=h):g=g.next=v,i|=p;if(s=s.next,s===null){if(s=l.shared.pending,s===null)break;p=s,s=p.next,p.next=null,l.lastBaseUpdate=p,l.shared.pending=null}}while(!0);if(g===null&&(a=h),l.baseState=a,l.firstBaseUpdate=f,l.lastBaseUpdate=g,t=l.shared.interleaved,t!==null){l=t;do i|=l.lane,l=l.next;while(l!==t)}else o===null&&(l.shared.lanes=0);Mt|=i,e.lanes=i,e.memoizedState=h}}function Ts(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error(x(191,l));l.call(r)}}}var lr={},Ve=xt(lr),Kn=xt(lr),Yn=xt(lr);function zt(e){if(e===lr)throw Error(x(174));return e}function Ei(e,t){switch(F(Yn,t),F(Kn,e),F(Ve,lr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:co(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=co(t,e)}B(Ve),F(Ve,t)}function un(){B(Ve),B(Kn),B(Yn)}function yu(e){zt(Yn.current);var t=zt(Ve.current),n=co(t,e.type);t!==n&&(F(Kn,e),F(Ve,n))}function Ci(e){Kn.current===e&&(B(Ve),B(Kn))}var W=xt(0);function Zr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wl=[];function Ni(){for(var e=0;e<Wl.length;e++)Wl[e]._workInProgressVersionPrimary=null;Wl.length=0}var Ir=et.ReactCurrentDispatcher,Ql=et.ReactCurrentBatchConfig,Lt=0,Q=null,G=null,te=null,el=!1,Ln=!1,qn=0,Ef=0;function ie(){throw Error(x(321))}function ji(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Fe(e[n],t[n]))return!1;return!0}function zi(e,t,n,r,l,o){if(Lt=o,Q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ir.current=e===null||e.memoizedState===null?zf:_f,e=n(r,l),Ln){o=0;do{if(Ln=!1,qn=0,25<=o)throw Error(x(301));o+=1,te=G=null,t.updateQueue=null,Ir.current=Pf,e=n(r,l)}while(Ln)}if(Ir.current=tl,t=G!==null&&G.next!==null,Lt=0,te=G=Q=null,el=!1,t)throw Error(x(300));return e}function _i(){var e=qn!==0;return qn=0,e}function Be(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return te===null?Q.memoizedState=te=e:te=te.next=e,te}function Ie(){if(G===null){var e=Q.alternate;e=e!==null?e.memoizedState:null}else e=G.next;var t=te===null?Q.memoizedState:te.next;if(t!==null)te=t,G=e;else{if(e===null)throw Error(x(310));G=e,e={memoizedState:G.memoizedState,baseState:G.baseState,baseQueue:G.baseQueue,queue:G.queue,next:null},te===null?Q.memoizedState=te=e:te=te.next=e}return te}function Xn(e,t){return typeof t=="function"?t(e):t}function Kl(e){var t=Ie(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=G,l=r.baseQueue,o=n.pending;if(o!==null){if(l!==null){var i=l.next;l.next=o.next,o.next=i}r.baseQueue=l=o,n.pending=null}if(l!==null){o=l.next,r=r.baseState;var s=i=null,a=null,f=o;do{var g=f.lane;if((Lt&g)===g)a!==null&&(a=a.next={lane:0,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),r=f.hasEagerState?f.eagerState:e(r,f.action);else{var h={lane:g,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null};a===null?(s=a=h,i=r):a=a.next=h,Q.lanes|=g,Mt|=g}f=f.next}while(f!==null&&f!==o);a===null?i=r:a.next=s,Fe(r,t.memoizedState)||(he=!0),t.memoizedState=r,t.baseState=i,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do o=l.lane,Q.lanes|=o,Mt|=o,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Yl(e){var t=Ie(),n=t.queue;if(n===null)throw Error(x(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,o=t.memoizedState;if(l!==null){n.pending=null;var i=l=l.next;do o=e(o,i.action),i=i.next;while(i!==l);Fe(o,t.memoizedState)||(he=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function xu(){}function ku(e,t){var n=Q,r=Ie(),l=t(),o=!Fe(r.memoizedState,l);if(o&&(r.memoizedState=l,he=!0),r=r.queue,Pi(Eu.bind(null,n,r,e),[e]),r.getSnapshot!==t||o||te!==null&&te.memoizedState.tag&1){if(n.flags|=2048,Jn(9,Su.bind(null,n,r,l,t),void 0,null),ne===null)throw Error(x(349));Lt&30||wu(n,t,l)}return l}function wu(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Su(e,t,n,r){t.value=n,t.getSnapshot=r,Cu(t)&&Nu(e)}function Eu(e,t,n){return n(function(){Cu(t)&&Nu(e)})}function Cu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Fe(e,n)}catch{return!0}}function Nu(e){var t=Ge(e,1);t!==null&&De(t,e,1,-1)}function Is(e){var t=Be();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xn,lastRenderedState:e},t.queue=e,e=e.dispatch=jf.bind(null,Q,e),[t.memoizedState,e]}function Jn(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Q.updateQueue,t===null?(t={lastEffect:null,stores:null},Q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ju(){return Ie().memoizedState}function Lr(e,t,n,r){var l=Be();Q.flags|=e,l.memoizedState=Jn(1|t,n,void 0,r===void 0?null:r)}function hl(e,t,n,r){var l=Ie();r=r===void 0?null:r;var o=void 0;if(G!==null){var i=G.memoizedState;if(o=i.destroy,r!==null&&ji(r,i.deps)){l.memoizedState=Jn(t,n,o,r);return}}Q.flags|=e,l.memoizedState=Jn(1|t,n,o,r)}function Ls(e,t){return Lr(8390656,8,e,t)}function Pi(e,t){return hl(2048,8,e,t)}function zu(e,t){return hl(4,2,e,t)}function _u(e,t){return hl(4,4,e,t)}function Pu(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Tu(e,t,n){return n=n!=null?n.concat([e]):null,hl(4,4,Pu.bind(null,t,e),n)}function Ti(){}function Iu(e,t){var n=Ie();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ji(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Lu(e,t){var n=Ie();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&ji(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Mu(e,t,n){return Lt&21?(Fe(n,t)||(n=Fa(),Q.lanes|=n,Mt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,he=!0),e.memoizedState=n)}function Cf(e,t){var n=R;R=n!==0&&4>n?n:4,e(!0);var r=Ql.transition;Ql.transition={};try{e(!1),t()}finally{R=n,Ql.transition=r}}function bu(){return Ie().memoizedState}function Nf(e,t,n){var r=mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Ou(e))Ru(t,n);else if(n=gu(e,t,n,r),n!==null){var l=de();De(n,e,r,l),Du(n,t,r)}}function jf(e,t,n){var r=mt(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ou(e))Ru(t,l);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,s=o(i,n);if(l.hasEagerState=!0,l.eagerState=s,Fe(s,i)){var a=t.interleaved;a===null?(l.next=l,wi(t)):(l.next=a.next,a.next=l),t.interleaved=l;return}}catch{}finally{}n=gu(e,t,l,r),n!==null&&(l=de(),De(n,e,r,l),Du(n,t,r))}}function Ou(e){var t=e.alternate;return e===Q||t!==null&&t===Q}function Ru(e,t){Ln=el=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Du(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,si(e,n)}}var tl={readContext:Te,useCallback:ie,useContext:ie,useEffect:ie,useImperativeHandle:ie,useInsertionEffect:ie,useLayoutEffect:ie,useMemo:ie,useReducer:ie,useRef:ie,useState:ie,useDebugValue:ie,useDeferredValue:ie,useTransition:ie,useMutableSource:ie,useSyncExternalStore:ie,useId:ie,unstable_isNewReconciler:!1},zf={readContext:Te,useCallback:function(e,t){return Be().memoizedState=[e,t===void 0?null:t],e},useContext:Te,useEffect:Ls,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Lr(4194308,4,Pu.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Lr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Lr(4,2,e,t)},useMemo:function(e,t){var n=Be();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Be();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=Nf.bind(null,Q,e),[r.memoizedState,e]},useRef:function(e){var t=Be();return e={current:e},t.memoizedState=e},useState:Is,useDebugValue:Ti,useDeferredValue:function(e){return Be().memoizedState=e},useTransition:function(){var e=Is(!1),t=e[0];return e=Cf.bind(null,e[1]),Be().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Q,l=Be();if(H){if(n===void 0)throw Error(x(407));n=n()}else{if(n=t(),ne===null)throw Error(x(349));Lt&30||wu(r,t,n)}l.memoizedState=n;var o={value:n,getSnapshot:t};return l.queue=o,Ls(Eu.bind(null,r,o,e),[e]),r.flags|=2048,Jn(9,Su.bind(null,r,o,n,t),void 0,null),n},useId:function(){var e=Be(),t=ne.identifierPrefix;if(H){var n=Ye,r=Ke;n=(r&~(1<<32-Re(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=qn++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=Ef++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},_f={readContext:Te,useCallback:Iu,useContext:Te,useEffect:Pi,useImperativeHandle:Tu,useInsertionEffect:zu,useLayoutEffect:_u,useMemo:Lu,useReducer:Kl,useRef:ju,useState:function(){return Kl(Xn)},useDebugValue:Ti,useDeferredValue:function(e){var t=Ie();return Mu(t,G.memoizedState,e)},useTransition:function(){var e=Kl(Xn)[0],t=Ie().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:ku,useId:bu,unstable_isNewReconciler:!1},Pf={readContext:Te,useCallback:Iu,useContext:Te,useEffect:Pi,useImperativeHandle:Tu,useInsertionEffect:zu,useLayoutEffect:_u,useMemo:Lu,useReducer:Yl,useRef:ju,useState:function(){return Yl(Xn)},useDebugValue:Ti,useDeferredValue:function(e){var t=Ie();return G===null?t.memoizedState=e:Mu(t,G.memoizedState,e)},useTransition:function(){var e=Yl(Xn)[0],t=Ie().memoizedState;return[e,t]},useMutableSource:xu,useSyncExternalStore:ku,useId:bu,unstable_isNewReconciler:!1};function Me(e,t){if(e&&e.defaultProps){t=K({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Lo(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:K({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var gl={isMounted:function(e){return(e=e._reactInternals)?Rt(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=de(),l=mt(e),o=qe(r,l);o.payload=t,n!=null&&(o.callback=n),t=ft(e,o,l),t!==null&&(De(t,e,l,r),Tr(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=de(),l=mt(e),o=qe(r,l);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=ft(e,o,l),t!==null&&(De(t,e,l,r),Tr(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=de(),r=mt(e),l=qe(n,r);l.tag=2,t!=null&&(l.callback=t),t=ft(e,l,r),t!==null&&(De(t,e,r,n),Tr(t,e,r))}};function Ms(e,t,n,r,l,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!Hn(n,r)||!Hn(l,o):!0}function Fu(e,t,n){var r=!1,l=vt,o=t.contextType;return typeof o=="object"&&o!==null?o=Te(o):(l=ve(t)?Tt:ue.current,r=t.contextTypes,o=(r=r!=null)?on(e,l):vt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=gl,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=o),t}function bs(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&gl.enqueueReplaceState(t,t.state,null)}function Mo(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Si(e);var o=t.contextType;typeof o=="object"&&o!==null?l.context=Te(o):(o=ve(t)?Tt:ue.current,l.context=on(e,o)),l.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Lo(e,t,o,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&gl.enqueueReplaceState(l,l.state,null),Gr(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function cn(e,t){try{var n="",r=t;do n+=nd(r),r=r.return;while(r);var l=n}catch(o){l=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:l,digest:null}}function ql(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function bo(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Tf=typeof WeakMap=="function"?WeakMap:Map;function Au(e,t,n){n=qe(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){rl||(rl=!0,Vo=r),bo(e,t)},n}function $u(e,t,n){n=qe(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){bo(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){bo(e,t),typeof r!="function"&&(pt===null?pt=new Set([this]):pt.add(this));var i=t.stack;this.componentDidCatch(t.value,{componentStack:i!==null?i:""})}),n}function Os(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Tf;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Vf.bind(null,e,t,n),t.then(e,e))}function Rs(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ds(e,t,n,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=qe(-1,1),t.tag=2,ft(n,t,1))),n.lanes|=1),e)}var If=et.ReactCurrentOwner,he=!1;function ce(e,t,n,r){t.child=e===null?hu(t,null,n,r):an(t,e.child,n,r)}function Fs(e,t,n,r,l){n=n.render;var o=t.ref;return tn(t,l),r=zi(e,t,n,r,o,l),n=_i(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ze(e,t,l)):(H&&n&&hi(t),t.flags|=1,ce(e,t,r,l),t.child)}function As(e,t,n,r,l){if(e===null){var o=n.type;return typeof o=="function"&&!Fi(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Bu(e,t,o,r,l)):(e=Rr(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&l)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:Hn,n(i,r)&&e.ref===t.ref)return Ze(e,t,l)}return t.flags|=1,e=ht(o,r),e.ref=t.ref,e.return=t,t.child=e}function Bu(e,t,n,r,l){if(e!==null){var o=e.memoizedProps;if(Hn(o,r)&&e.ref===t.ref)if(he=!1,t.pendingProps=r=o,(e.lanes&l)!==0)e.flags&131072&&(he=!0);else return t.lanes=e.lanes,Ze(e,t,l)}return Oo(e,t,n,r,l)}function Uu(e,t,n){var r=t.pendingProps,l=r.children,o=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},F(Xt,ke),ke|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,F(Xt,ke),ke|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=o!==null?o.baseLanes:n,F(Xt,ke),ke|=r}else o!==null?(r=o.baseLanes|n,t.memoizedState=null):r=n,F(Xt,ke),ke|=r;return ce(e,t,l,n),t.child}function Hu(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Oo(e,t,n,r,l){var o=ve(n)?Tt:ue.current;return o=on(t,o),tn(t,l),n=zi(e,t,n,r,o,l),r=_i(),e!==null&&!he?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,Ze(e,t,l)):(H&&r&&hi(t),t.flags|=1,ce(e,t,n,l),t.child)}function $s(e,t,n,r,l){if(ve(n)){var o=!0;Kr(t)}else o=!1;if(tn(t,l),t.stateNode===null)Mr(e,t),Fu(t,n,r),Mo(t,n,r,l),r=!0;else if(e===null){var i=t.stateNode,s=t.memoizedProps;i.props=s;var a=i.context,f=n.contextType;typeof f=="object"&&f!==null?f=Te(f):(f=ve(n)?Tt:ue.current,f=on(t,f));var g=n.getDerivedStateFromProps,h=typeof g=="function"||typeof i.getSnapshotBeforeUpdate=="function";h||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==r||a!==f)&&bs(t,i,r,f),rt=!1;var p=t.memoizedState;i.state=p,Gr(t,r,i,l),a=t.memoizedState,s!==r||p!==a||ge.current||rt?(typeof g=="function"&&(Lo(t,n,g,r),a=t.memoizedState),(s=rt||Ms(t,n,s,r,p,a,f))?(h||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),i.props=r,i.state=a,i.context=f,r=s):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{i=t.stateNode,vu(e,t),s=t.memoizedProps,f=t.type===t.elementType?s:Me(t.type,s),i.props=f,h=t.pendingProps,p=i.context,a=n.contextType,typeof a=="object"&&a!==null?a=Te(a):(a=ve(n)?Tt:ue.current,a=on(t,a));var v=n.getDerivedStateFromProps;(g=typeof v=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==h||p!==a)&&bs(t,i,r,a),rt=!1,p=t.memoizedState,i.state=p,Gr(t,r,i,l);var k=t.memoizedState;s!==h||p!==k||ge.current||rt?(typeof v=="function"&&(Lo(t,n,v,r),k=t.memoizedState),(f=rt||Ms(t,n,f,r,p,k,a)||!1)?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(r,k,a),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(r,k,a)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=k),i.props=r,i.state=k,i.context=a,r=f):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&p===e.memoizedState||(t.flags|=1024),r=!1)}return Ro(e,t,n,r,o,l)}function Ro(e,t,n,r,l,o){Hu(e,t);var i=(t.flags&128)!==0;if(!r&&!i)return l&&Ns(t,n,!1),Ze(e,t,o);r=t.stateNode,If.current=t;var s=i&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&i?(t.child=an(t,e.child,null,o),t.child=an(t,null,s,o)):ce(e,t,s,o),t.memoizedState=r.state,l&&Ns(t,n,!0),t.child}function Vu(e){var t=e.stateNode;t.pendingContext?Cs(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Cs(e,t.context,!1),Ei(e,t.containerInfo)}function Bs(e,t,n,r,l){return sn(),vi(l),t.flags|=256,ce(e,t,n,r),t.child}var Do={dehydrated:null,treeContext:null,retryLane:0};function Fo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Wu(e,t,n){var r=t.pendingProps,l=W.current,o=!1,i=(t.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(l&2)!==0),s?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),F(W,l&1),e===null)return To(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(i=r.children,e=r.fallback,o?(r=t.mode,o=t.child,i={mode:"hidden",children:i},!(r&1)&&o!==null?(o.childLanes=0,o.pendingProps=i):o=xl(i,r,0,null),e=Pt(e,r,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Fo(n),t.memoizedState=Do,e):Ii(t,i));if(l=e.memoizedState,l!==null&&(s=l.dehydrated,s!==null))return Lf(e,t,i,r,s,l,n);if(o){o=r.fallback,i=t.mode,l=e.child,s=l.sibling;var a={mode:"hidden",children:r.children};return!(i&1)&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=ht(l,a),r.subtreeFlags=l.subtreeFlags&14680064),s!==null?o=ht(s,o):(o=Pt(o,i,n,null),o.flags|=2),o.return=t,r.return=t,r.sibling=o,t.child=r,r=o,o=t.child,i=e.child.memoizedState,i=i===null?Fo(n):{baseLanes:i.baseLanes|n,cachePool:null,transitions:i.transitions},o.memoizedState=i,o.childLanes=e.childLanes&~n,t.memoizedState=Do,r}return o=e.child,e=o.sibling,r=ht(o,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ii(e,t){return t=xl({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function kr(e,t,n,r){return r!==null&&vi(r),an(t,e.child,null,n),e=Ii(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Lf(e,t,n,r,l,o,i){if(n)return t.flags&256?(t.flags&=-257,r=ql(Error(x(422))),kr(e,t,i,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=r.fallback,l=t.mode,r=xl({mode:"visible",children:r.children},l,0,null),o=Pt(o,l,i,null),o.flags|=2,r.return=t,o.return=t,r.sibling=o,t.child=r,t.mode&1&&an(t,e.child,null,i),t.child.memoizedState=Fo(i),t.memoizedState=Do,o);if(!(t.mode&1))return kr(e,t,i,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var s=r.dgst;return r=s,o=Error(x(419)),r=ql(o,r,void 0),kr(e,t,i,r)}if(s=(i&e.childLanes)!==0,he||s){if(r=ne,r!==null){switch(i&-i){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|i)?0:l,l!==0&&l!==o.retryLane&&(o.retryLane=l,Ge(e,l),De(r,e,l,-1))}return Di(),r=ql(Error(x(421))),kr(e,t,i,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Wf.bind(null,e),l._reactRetry=t,null):(e=o.treeContext,we=dt(l.nextSibling),Se=t,H=!0,Oe=null,e!==null&&(je[ze++]=Ke,je[ze++]=Ye,je[ze++]=It,Ke=e.id,Ye=e.overflow,It=t),t=Ii(t,r.children),t.flags|=4096,t)}function Us(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Io(e.return,t,n)}function Xl(e,t,n,r,l){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=l)}function Qu(e,t,n){var r=t.pendingProps,l=r.revealOrder,o=r.tail;if(ce(e,t,r.children,n),r=W.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Us(e,n,t);else if(e.tag===19)Us(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(F(W,r),!(t.mode&1))t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Zr(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Xl(t,!1,l,n,o);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Zr(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Xl(t,!0,n,null,o);break;case"together":Xl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Mr(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Ze(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Mt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(x(153));if(t.child!==null){for(e=t.child,n=ht(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ht(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Mf(e,t,n){switch(t.tag){case 3:Vu(t),sn();break;case 5:yu(t);break;case 1:ve(t.type)&&Kr(t);break;case 4:Ei(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;F(Xr,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(F(W,W.current&1),t.flags|=128,null):n&t.child.childLanes?Wu(e,t,n):(F(W,W.current&1),e=Ze(e,t,n),e!==null?e.sibling:null);F(W,W.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Qu(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),F(W,W.current),r)break;return null;case 22:case 23:return t.lanes=0,Uu(e,t,n)}return Ze(e,t,n)}var Ku,Ao,Yu,qu;Ku=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ao=function(){};Yu=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,zt(Ve.current);var o=null;switch(n){case"input":l=io(e,l),r=io(e,r),o=[];break;case"select":l=K({},l,{value:void 0}),r=K({},r,{value:void 0}),o=[];break;case"textarea":l=uo(e,l),r=uo(e,r),o=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=Wr)}fo(n,r);var i;n=null;for(f in l)if(!r.hasOwnProperty(f)&&l.hasOwnProperty(f)&&l[f]!=null)if(f==="style"){var s=l[f];for(i in s)s.hasOwnProperty(i)&&(n||(n={}),n[i]="")}else f!=="dangerouslySetInnerHTML"&&f!=="children"&&f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&f!=="autoFocus"&&(Rn.hasOwnProperty(f)?o||(o=[]):(o=o||[]).push(f,null));for(f in r){var a=r[f];if(s=l!=null?l[f]:void 0,r.hasOwnProperty(f)&&a!==s&&(a!=null||s!=null))if(f==="style")if(s){for(i in s)!s.hasOwnProperty(i)||a&&a.hasOwnProperty(i)||(n||(n={}),n[i]="");for(i in a)a.hasOwnProperty(i)&&s[i]!==a[i]&&(n||(n={}),n[i]=a[i])}else n||(o||(o=[]),o.push(f,n)),n=a;else f==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(o=o||[]).push(f,a)):f==="children"?typeof a!="string"&&typeof a!="number"||(o=o||[]).push(f,""+a):f!=="suppressContentEditableWarning"&&f!=="suppressHydrationWarning"&&(Rn.hasOwnProperty(f)?(a!=null&&f==="onScroll"&&$("scroll",e),o||s===a||(o=[])):(o=o||[]).push(f,a))}n&&(o=o||[]).push("style",n);var f=o;(t.updateQueue=f)&&(t.flags|=4)}};qu=function(e,t,n,r){n!==r&&(t.flags|=4)};function wn(e,t){if(!H)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function se(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bf(e,t,n){var r=t.pendingProps;switch(gi(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return se(t),null;case 1:return ve(t.type)&&Qr(),se(t),null;case 3:return r=t.stateNode,un(),B(ge),B(ue),Ni(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(yr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Oe!==null&&(Ko(Oe),Oe=null))),Ao(e,t),se(t),null;case 5:Ci(t);var l=zt(Yn.current);if(n=t.type,e!==null&&t.stateNode!=null)Yu(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(x(166));return se(t),null}if(e=zt(Ve.current),yr(t)){r=t.stateNode,n=t.type;var o=t.memoizedProps;switch(r[Ue]=t,r[Qn]=o,e=(t.mode&1)!==0,n){case"dialog":$("cancel",r),$("close",r);break;case"iframe":case"object":case"embed":$("load",r);break;case"video":case"audio":for(l=0;l<jn.length;l++)$(jn[l],r);break;case"source":$("error",r);break;case"img":case"image":case"link":$("error",r),$("load",r);break;case"details":$("toggle",r);break;case"input":Ji(r,o),$("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!o.multiple},$("invalid",r);break;case"textarea":Zi(r,o),$("invalid",r)}fo(n,o),l=null;for(var i in o)if(o.hasOwnProperty(i)){var s=o[i];i==="children"?typeof s=="string"?r.textContent!==s&&(o.suppressHydrationWarning!==!0&&vr(r.textContent,s,e),l=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(o.suppressHydrationWarning!==!0&&vr(r.textContent,s,e),l=["children",""+s]):Rn.hasOwnProperty(i)&&s!=null&&i==="onScroll"&&$("scroll",r)}switch(n){case"input":ur(r),Gi(r,o,!0);break;case"textarea":ur(r),es(r);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(r.onclick=Wr)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{i=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Ea(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=i.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=i.createElement(n,{is:r.is}):(e=i.createElement(n),n==="select"&&(i=e,r.multiple?i.multiple=!0:r.size&&(i.size=r.size))):e=i.createElementNS(e,n),e[Ue]=t,e[Qn]=r,Ku(e,t,!1,!1),t.stateNode=e;e:{switch(i=po(n,r),n){case"dialog":$("cancel",e),$("close",e),l=r;break;case"iframe":case"object":case"embed":$("load",e),l=r;break;case"video":case"audio":for(l=0;l<jn.length;l++)$(jn[l],e);l=r;break;case"source":$("error",e),l=r;break;case"img":case"image":case"link":$("error",e),$("load",e),l=r;break;case"details":$("toggle",e),l=r;break;case"input":Ji(e,r),l=io(e,r),$("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=K({},r,{value:void 0}),$("invalid",e);break;case"textarea":Zi(e,r),l=uo(e,r),$("invalid",e);break;default:l=r}fo(n,l),s=l;for(o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="style"?ja(e,a):o==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&Ca(e,a)):o==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&Dn(e,a):typeof a=="number"&&Dn(e,""+a):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Rn.hasOwnProperty(o)?a!=null&&o==="onScroll"&&$("scroll",e):a!=null&&ti(e,o,a,i))}switch(n){case"input":ur(e),Gi(e,r,!1);break;case"textarea":ur(e),es(e);break;case"option":r.value!=null&&e.setAttribute("value",""+gt(r.value));break;case"select":e.multiple=!!r.multiple,o=r.value,o!=null?Jt(e,!!r.multiple,o,!1):r.defaultValue!=null&&Jt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=Wr)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return se(t),null;case 6:if(e&&t.stateNode!=null)qu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(x(166));if(n=zt(Yn.current),zt(Ve.current),yr(t)){if(r=t.stateNode,n=t.memoizedProps,r[Ue]=t,(o=r.nodeValue!==n)&&(e=Se,e!==null))switch(e.tag){case 3:vr(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&vr(r.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Ue]=t,t.stateNode=r}return se(t),null;case 13:if(B(W),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(H&&we!==null&&t.mode&1&&!(t.flags&128))pu(),sn(),t.flags|=98560,o=!1;else if(o=yr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!o)throw Error(x(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(x(317));o[Ue]=t}else sn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;se(t),o=!1}else Oe!==null&&(Ko(Oe),Oe=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||W.current&1?Z===0&&(Z=3):Di())),t.updateQueue!==null&&(t.flags|=4),se(t),null);case 4:return un(),Ao(e,t),e===null&&Vn(t.stateNode.containerInfo),se(t),null;case 10:return ki(t.type._context),se(t),null;case 17:return ve(t.type)&&Qr(),se(t),null;case 19:if(B(W),o=t.memoizedState,o===null)return se(t),null;if(r=(t.flags&128)!==0,i=o.rendering,i===null)if(r)wn(o,!1);else{if(Z!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Zr(e),i!==null){for(t.flags|=128,wn(o,!1),r=i.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)o=n,e=r,o.flags&=14680066,i=o.alternate,i===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=i.childLanes,o.lanes=i.lanes,o.child=i.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=i.memoizedProps,o.memoizedState=i.memoizedState,o.updateQueue=i.updateQueue,o.type=i.type,e=i.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return F(W,W.current&1|2),t.child}e=e.sibling}o.tail!==null&&X()>dn&&(t.flags|=128,r=!0,wn(o,!1),t.lanes=4194304)}else{if(!r)if(e=Zr(i),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),wn(o,!0),o.tail===null&&o.tailMode==="hidden"&&!i.alternate&&!H)return se(t),null}else 2*X()-o.renderingStartTime>dn&&n!==1073741824&&(t.flags|=128,r=!0,wn(o,!1),t.lanes=4194304);o.isBackwards?(i.sibling=t.child,t.child=i):(n=o.last,n!==null?n.sibling=i:t.child=i,o.last=i)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=X(),t.sibling=null,n=W.current,F(W,r?n&1|2:n&1),t):(se(t),null);case 22:case 23:return Ri(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?ke&1073741824&&(se(t),t.subtreeFlags&6&&(t.flags|=8192)):se(t),null;case 24:return null;case 25:return null}throw Error(x(156,t.tag))}function Of(e,t){switch(gi(t),t.tag){case 1:return ve(t.type)&&Qr(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return un(),B(ge),B(ue),Ni(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ci(t),null;case 13:if(B(W),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(x(340));sn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return B(W),null;case 4:return un(),null;case 10:return ki(t.type._context),null;case 22:case 23:return Ri(),null;case 24:return null;default:return null}}var wr=!1,ae=!1,Rf=typeof WeakSet=="function"?WeakSet:Set,j=null;function qt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Y(e,t,r)}else n.current=null}function $o(e,t,n){try{n()}catch(r){Y(e,t,r)}}var Hs=!1;function Df(e,t){if(Eo=Ur,e=eu(),mi(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var i=0,s=-1,a=-1,f=0,g=0,h=e,p=null;t:for(;;){for(var v;h!==n||l!==0&&h.nodeType!==3||(s=i+l),h!==o||r!==0&&h.nodeType!==3||(a=i+r),h.nodeType===3&&(i+=h.nodeValue.length),(v=h.firstChild)!==null;)p=h,h=v;for(;;){if(h===e)break t;if(p===n&&++f===l&&(s=i),p===o&&++g===r&&(a=i),(v=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=v}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(Co={focusedElem:e,selectionRange:n},Ur=!1,j=t;j!==null;)if(t=j,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,j=e;else for(;j!==null;){t=j;try{var k=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(k!==null){var w=k.memoizedProps,S=k.memoizedState,d=t.stateNode,c=d.getSnapshotBeforeUpdate(t.elementType===t.type?w:Me(t.type,w),S);d.__reactInternalSnapshotBeforeUpdate=c}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(x(163))}}catch(y){Y(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,j=e;break}j=t.return}return k=Hs,Hs=!1,k}function Mn(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var o=l.destroy;l.destroy=void 0,o!==void 0&&$o(t,n,o)}l=l.next}while(l!==r)}}function vl(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Bo(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Xu(e){var t=e.alternate;t!==null&&(e.alternate=null,Xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Ue],delete t[Qn],delete t[zo],delete t[xf],delete t[kf])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Ju(e){return e.tag===5||e.tag===3||e.tag===4}function Vs(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ju(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Uo(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Wr));else if(r!==4&&(e=e.child,e!==null))for(Uo(e,t,n),e=e.sibling;e!==null;)Uo(e,t,n),e=e.sibling}function Ho(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Ho(e,t,n),e=e.sibling;e!==null;)Ho(e,t,n),e=e.sibling}var re=null,be=!1;function tt(e,t,n){for(n=n.child;n!==null;)Gu(e,t,n),n=n.sibling}function Gu(e,t,n){if(He&&typeof He.onCommitFiberUnmount=="function")try{He.onCommitFiberUnmount(ul,n)}catch{}switch(n.tag){case 5:ae||qt(n,t);case 6:var r=re,l=be;re=null,tt(e,t,n),re=r,be=l,re!==null&&(be?(e=re,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):re.removeChild(n.stateNode));break;case 18:re!==null&&(be?(e=re,n=n.stateNode,e.nodeType===8?Hl(e.parentNode,n):e.nodeType===1&&Hl(e,n),Bn(e)):Hl(re,n.stateNode));break;case 4:r=re,l=be,re=n.stateNode.containerInfo,be=!0,tt(e,t,n),re=r,be=l;break;case 0:case 11:case 14:case 15:if(!ae&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var o=l,i=o.destroy;o=o.tag,i!==void 0&&(o&2||o&4)&&$o(n,t,i),l=l.next}while(l!==r)}tt(e,t,n);break;case 1:if(!ae&&(qt(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){Y(n,t,s)}tt(e,t,n);break;case 21:tt(e,t,n);break;case 22:n.mode&1?(ae=(r=ae)||n.memoizedState!==null,tt(e,t,n),ae=r):tt(e,t,n);break;default:tt(e,t,n)}}function Ws(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Rf),t.forEach(function(r){var l=Qf.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function Le(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var o=e,i=t,s=i;e:for(;s!==null;){switch(s.tag){case 5:re=s.stateNode,be=!1;break e;case 3:re=s.stateNode.containerInfo,be=!0;break e;case 4:re=s.stateNode.containerInfo,be=!0;break e}s=s.return}if(re===null)throw Error(x(160));Gu(o,i,l),re=null,be=!1;var a=l.alternate;a!==null&&(a.return=null),l.return=null}catch(f){Y(l,t,f)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Zu(t,e),t=t.sibling}function Zu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Le(t,e),$e(e),r&4){try{Mn(3,e,e.return),vl(3,e)}catch(w){Y(e,e.return,w)}try{Mn(5,e,e.return)}catch(w){Y(e,e.return,w)}}break;case 1:Le(t,e),$e(e),r&512&&n!==null&&qt(n,n.return);break;case 5:if(Le(t,e),$e(e),r&512&&n!==null&&qt(n,n.return),e.flags&32){var l=e.stateNode;try{Dn(l,"")}catch(w){Y(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var o=e.memoizedProps,i=n!==null?n.memoizedProps:o,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&o.type==="radio"&&o.name!=null&&wa(l,o),po(s,i);var f=po(s,o);for(i=0;i<a.length;i+=2){var g=a[i],h=a[i+1];g==="style"?ja(l,h):g==="dangerouslySetInnerHTML"?Ca(l,h):g==="children"?Dn(l,h):ti(l,g,h,f)}switch(s){case"input":so(l,o);break;case"textarea":Sa(l,o);break;case"select":var p=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?Jt(l,!!o.multiple,v,!1):p!==!!o.multiple&&(o.defaultValue!=null?Jt(l,!!o.multiple,o.defaultValue,!0):Jt(l,!!o.multiple,o.multiple?[]:"",!1))}l[Qn]=o}catch(w){Y(e,e.return,w)}}break;case 6:if(Le(t,e),$e(e),r&4){if(e.stateNode===null)throw Error(x(162));l=e.stateNode,o=e.memoizedProps;try{l.nodeValue=o}catch(w){Y(e,e.return,w)}}break;case 3:if(Le(t,e),$e(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Bn(t.containerInfo)}catch(w){Y(e,e.return,w)}break;case 4:Le(t,e),$e(e);break;case 13:Le(t,e),$e(e),l=e.child,l.flags&8192&&(o=l.memoizedState!==null,l.stateNode.isHidden=o,!o||l.alternate!==null&&l.alternate.memoizedState!==null||(bi=X())),r&4&&Ws(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(ae=(f=ae)||g,Le(t,e),ae=f):Le(t,e),$e(e),r&8192){if(f=e.memoizedState!==null,(e.stateNode.isHidden=f)&&!g&&e.mode&1)for(j=e,g=e.child;g!==null;){for(h=j=g;j!==null;){switch(p=j,v=p.child,p.tag){case 0:case 11:case 14:case 15:Mn(4,p,p.return);break;case 1:qt(p,p.return);var k=p.stateNode;if(typeof k.componentWillUnmount=="function"){r=p,n=p.return;try{t=r,k.props=t.memoizedProps,k.state=t.memoizedState,k.componentWillUnmount()}catch(w){Y(r,n,w)}}break;case 5:qt(p,p.return);break;case 22:if(p.memoizedState!==null){Ks(h);continue}}v!==null?(v.return=p,j=v):Ks(h)}g=g.sibling}e:for(g=null,h=e;;){if(h.tag===5){if(g===null){g=h;try{l=h.stateNode,f?(o=l.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(s=h.stateNode,a=h.memoizedProps.style,i=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=Na("display",i))}catch(w){Y(e,e.return,w)}}}else if(h.tag===6){if(g===null)try{h.stateNode.nodeValue=f?"":h.memoizedProps}catch(w){Y(e,e.return,w)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;g===h&&(g=null),h=h.return}g===h&&(g=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Le(t,e),$e(e),r&4&&Ws(e);break;case 21:break;default:Le(t,e),$e(e)}}function $e(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Ju(n)){var r=n;break e}n=n.return}throw Error(x(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(Dn(l,""),r.flags&=-33);var o=Vs(e);Ho(e,o,l);break;case 3:case 4:var i=r.stateNode.containerInfo,s=Vs(e);Uo(e,s,i);break;default:throw Error(x(161))}}catch(a){Y(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ff(e,t,n){j=e,ec(e)}function ec(e,t,n){for(var r=(e.mode&1)!==0;j!==null;){var l=j,o=l.child;if(l.tag===22&&r){var i=l.memoizedState!==null||wr;if(!i){var s=l.alternate,a=s!==null&&s.memoizedState!==null||ae;s=wr;var f=ae;if(wr=i,(ae=a)&&!f)for(j=l;j!==null;)i=j,a=i.child,i.tag===22&&i.memoizedState!==null?Ys(l):a!==null?(a.return=i,j=a):Ys(l);for(;o!==null;)j=o,ec(o),o=o.sibling;j=l,wr=s,ae=f}Qs(e)}else l.subtreeFlags&8772&&o!==null?(o.return=l,j=o):Qs(e)}}function Qs(e){for(;j!==null;){var t=j;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ae||vl(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!ae)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:Me(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Ts(t,o,r);break;case 3:var i=t.updateQueue;if(i!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ts(t,i,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var f=t.alternate;if(f!==null){var g=f.memoizedState;if(g!==null){var h=g.dehydrated;h!==null&&Bn(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(x(163))}ae||t.flags&512&&Bo(t)}catch(p){Y(t,t.return,p)}}if(t===e){j=null;break}if(n=t.sibling,n!==null){n.return=t.return,j=n;break}j=t.return}}function Ks(e){for(;j!==null;){var t=j;if(t===e){j=null;break}var n=t.sibling;if(n!==null){n.return=t.return,j=n;break}j=t.return}}function Ys(e){for(;j!==null;){var t=j;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{vl(4,t)}catch(a){Y(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(a){Y(t,l,a)}}var o=t.return;try{Bo(t)}catch(a){Y(t,o,a)}break;case 5:var i=t.return;try{Bo(t)}catch(a){Y(t,i,a)}}}catch(a){Y(t,t.return,a)}if(t===e){j=null;break}var s=t.sibling;if(s!==null){s.return=t.return,j=s;break}j=t.return}}var Af=Math.ceil,nl=et.ReactCurrentDispatcher,Li=et.ReactCurrentOwner,Pe=et.ReactCurrentBatchConfig,b=0,ne=null,J=null,le=0,ke=0,Xt=xt(0),Z=0,Gn=null,Mt=0,yl=0,Mi=0,bn=null,me=null,bi=0,dn=1/0,We=null,rl=!1,Vo=null,pt=null,Sr=!1,st=null,ll=0,On=0,Wo=null,br=-1,Or=0;function de(){return b&6?X():br!==-1?br:br=X()}function mt(e){return e.mode&1?b&2&&le!==0?le&-le:Sf.transition!==null?(Or===0&&(Or=Fa()),Or):(e=R,e!==0||(e=window.event,e=e===void 0?16:Wa(e.type)),e):1}function De(e,t,n,r){if(50<On)throw On=0,Wo=null,Error(x(185));tr(e,n,r),(!(b&2)||e!==ne)&&(e===ne&&(!(b&2)&&(yl|=n),Z===4&&ot(e,le)),ye(e,r),n===1&&b===0&&!(t.mode&1)&&(dn=X()+500,ml&&kt()))}function ye(e,t){var n=e.callbackNode;wd(e,t);var r=Br(e,e===ne?le:0);if(r===0)n!==null&&rs(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&rs(n),t===1)e.tag===0?wf(qs.bind(null,e)):cu(qs.bind(null,e)),vf(function(){!(b&6)&&kt()}),n=null;else{switch(Aa(r)){case 1:n=ii;break;case 4:n=Ra;break;case 16:n=$r;break;case 536870912:n=Da;break;default:n=$r}n=ac(n,tc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function tc(e,t){if(br=-1,Or=0,b&6)throw Error(x(327));var n=e.callbackNode;if(nn()&&e.callbackNode!==n)return null;var r=Br(e,e===ne?le:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=ol(e,r);else{t=r;var l=b;b|=2;var o=rc();(ne!==e||le!==t)&&(We=null,dn=X()+500,_t(e,t));do try{Uf();break}catch(s){nc(e,s)}while(!0);xi(),nl.current=o,b=l,J!==null?t=0:(ne=null,le=0,t=Z)}if(t!==0){if(t===2&&(l=yo(e),l!==0&&(r=l,t=Qo(e,l))),t===1)throw n=Gn,_t(e,0),ot(e,r),ye(e,X()),n;if(t===6)ot(e,r);else{if(l=e.current.alternate,!(r&30)&&!$f(l)&&(t=ol(e,r),t===2&&(o=yo(e),o!==0&&(r=o,t=Qo(e,o))),t===1))throw n=Gn,_t(e,0),ot(e,r),ye(e,X()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error(x(345));case 2:Ct(e,me,We);break;case 3:if(ot(e,r),(r&130023424)===r&&(t=bi+500-X(),10<t)){if(Br(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){de(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=jo(Ct.bind(null,e,me,We),t);break}Ct(e,me,We);break;case 4:if(ot(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var i=31-Re(r);o=1<<i,i=t[i],i>l&&(l=i),r&=~o}if(r=l,r=X()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Af(r/1960))-r,10<r){e.timeoutHandle=jo(Ct.bind(null,e,me,We),r);break}Ct(e,me,We);break;case 5:Ct(e,me,We);break;default:throw Error(x(329))}}}return ye(e,X()),e.callbackNode===n?tc.bind(null,e):null}function Qo(e,t){var n=bn;return e.current.memoizedState.isDehydrated&&(_t(e,t).flags|=256),e=ol(e,t),e!==2&&(t=me,me=n,t!==null&&Ko(t)),e}function Ko(e){me===null?me=e:me.push.apply(me,e)}function $f(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],o=l.getSnapshot;l=l.value;try{if(!Fe(o(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ot(e,t){for(t&=~Mi,t&=~yl,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Re(t),r=1<<n;e[n]=-1,t&=~r}}function qs(e){if(b&6)throw Error(x(327));nn();var t=Br(e,0);if(!(t&1))return ye(e,X()),null;var n=ol(e,t);if(e.tag!==0&&n===2){var r=yo(e);r!==0&&(t=r,n=Qo(e,r))}if(n===1)throw n=Gn,_t(e,0),ot(e,t),ye(e,X()),n;if(n===6)throw Error(x(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ct(e,me,We),ye(e,X()),null}function Oi(e,t){var n=b;b|=1;try{return e(t)}finally{b=n,b===0&&(dn=X()+500,ml&&kt())}}function bt(e){st!==null&&st.tag===0&&!(b&6)&&nn();var t=b;b|=1;var n=Pe.transition,r=R;try{if(Pe.transition=null,R=1,e)return e()}finally{R=r,Pe.transition=n,b=t,!(b&6)&&kt()}}function Ri(){ke=Xt.current,B(Xt)}function _t(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,gf(n)),J!==null)for(n=J.return;n!==null;){var r=n;switch(gi(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Qr();break;case 3:un(),B(ge),B(ue),Ni();break;case 5:Ci(r);break;case 4:un();break;case 13:B(W);break;case 19:B(W);break;case 10:ki(r.type._context);break;case 22:case 23:Ri()}n=n.return}if(ne=e,J=e=ht(e.current,null),le=ke=t,Z=0,Gn=null,Mi=yl=Mt=0,me=bn=null,jt!==null){for(t=0;t<jt.length;t++)if(n=jt[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,o=n.pending;if(o!==null){var i=o.next;o.next=l,r.next=i}n.pending=r}jt=null}return e}function nc(e,t){do{var n=J;try{if(xi(),Ir.current=tl,el){for(var r=Q.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}el=!1}if(Lt=0,te=G=Q=null,Ln=!1,qn=0,Li.current=null,n===null||n.return===null){Z=1,Gn=t,J=null;break}e:{var o=e,i=n.return,s=n,a=t;if(t=le,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var f=a,g=s,h=g.tag;if(!(g.mode&1)&&(h===0||h===11||h===15)){var p=g.alternate;p?(g.updateQueue=p.updateQueue,g.memoizedState=p.memoizedState,g.lanes=p.lanes):(g.updateQueue=null,g.memoizedState=null)}var v=Rs(i);if(v!==null){v.flags&=-257,Ds(v,i,s,o,t),v.mode&1&&Os(o,f,t),t=v,a=f;var k=t.updateQueue;if(k===null){var w=new Set;w.add(a),t.updateQueue=w}else k.add(a);break e}else{if(!(t&1)){Os(o,f,t),Di();break e}a=Error(x(426))}}else if(H&&s.mode&1){var S=Rs(i);if(S!==null){!(S.flags&65536)&&(S.flags|=256),Ds(S,i,s,o,t),vi(cn(a,s));break e}}o=a=cn(a,s),Z!==4&&(Z=2),bn===null?bn=[o]:bn.push(o),o=i;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var d=Au(o,a,t);Ps(o,d);break e;case 1:s=a;var c=o.type,m=o.stateNode;if(!(o.flags&128)&&(typeof c.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(pt===null||!pt.has(m)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=$u(o,s,t);Ps(o,y);break e}}o=o.return}while(o!==null)}oc(n)}catch(N){t=N,J===n&&n!==null&&(J=n=n.return);continue}break}while(!0)}function rc(){var e=nl.current;return nl.current=tl,e===null?tl:e}function Di(){(Z===0||Z===3||Z===2)&&(Z=4),ne===null||!(Mt&268435455)&&!(yl&268435455)||ot(ne,le)}function ol(e,t){var n=b;b|=2;var r=rc();(ne!==e||le!==t)&&(We=null,_t(e,t));do try{Bf();break}catch(l){nc(e,l)}while(!0);if(xi(),b=n,nl.current=r,J!==null)throw Error(x(261));return ne=null,le=0,Z}function Bf(){for(;J!==null;)lc(J)}function Uf(){for(;J!==null&&!fd();)lc(J)}function lc(e){var t=sc(e.alternate,e,ke);e.memoizedProps=e.pendingProps,t===null?oc(e):J=t,Li.current=null}function oc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Of(n,t),n!==null){n.flags&=32767,J=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Z=6,J=null;return}}else if(n=bf(n,t,ke),n!==null){J=n;return}if(t=t.sibling,t!==null){J=t;return}J=t=e}while(t!==null);Z===0&&(Z=5)}function Ct(e,t,n){var r=R,l=Pe.transition;try{Pe.transition=null,R=1,Hf(e,t,n,r)}finally{Pe.transition=l,R=r}return null}function Hf(e,t,n,r){do nn();while(st!==null);if(b&6)throw Error(x(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(x(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(Sd(e,o),e===ne&&(J=ne=null,le=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Sr||(Sr=!0,ac($r,function(){return nn(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Pe.transition,Pe.transition=null;var i=R;R=1;var s=b;b|=4,Li.current=null,Df(e,n),Zu(n,e),uf(Co),Ur=!!Eo,Co=Eo=null,e.current=n,Ff(n),pd(),b=s,R=i,Pe.transition=o}else e.current=n;if(Sr&&(Sr=!1,st=e,ll=l),o=e.pendingLanes,o===0&&(pt=null),gd(n.stateNode),ye(e,X()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(rl)throw rl=!1,e=Vo,Vo=null,e;return ll&1&&e.tag!==0&&nn(),o=e.pendingLanes,o&1?e===Wo?On++:(On=0,Wo=e):On=0,kt(),null}function nn(){if(st!==null){var e=Aa(ll),t=Pe.transition,n=R;try{if(Pe.transition=null,R=16>e?16:e,st===null)var r=!1;else{if(e=st,st=null,ll=0,b&6)throw Error(x(331));var l=b;for(b|=4,j=e.current;j!==null;){var o=j,i=o.child;if(j.flags&16){var s=o.deletions;if(s!==null){for(var a=0;a<s.length;a++){var f=s[a];for(j=f;j!==null;){var g=j;switch(g.tag){case 0:case 11:case 15:Mn(8,g,o)}var h=g.child;if(h!==null)h.return=g,j=h;else for(;j!==null;){g=j;var p=g.sibling,v=g.return;if(Xu(g),g===f){j=null;break}if(p!==null){p.return=v,j=p;break}j=v}}}var k=o.alternate;if(k!==null){var w=k.child;if(w!==null){k.child=null;do{var S=w.sibling;w.sibling=null,w=S}while(w!==null)}}j=o}}if(o.subtreeFlags&2064&&i!==null)i.return=o,j=i;else e:for(;j!==null;){if(o=j,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Mn(9,o,o.return)}var d=o.sibling;if(d!==null){d.return=o.return,j=d;break e}j=o.return}}var c=e.current;for(j=c;j!==null;){i=j;var m=i.child;if(i.subtreeFlags&2064&&m!==null)m.return=i,j=m;else e:for(i=c;j!==null;){if(s=j,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:vl(9,s)}}catch(N){Y(s,s.return,N)}if(s===i){j=null;break e}var y=s.sibling;if(y!==null){y.return=s.return,j=y;break e}j=s.return}}if(b=l,kt(),He&&typeof He.onPostCommitFiberRoot=="function")try{He.onPostCommitFiberRoot(ul,e)}catch{}r=!0}return r}finally{R=n,Pe.transition=t}}return!1}function Xs(e,t,n){t=cn(n,t),t=Au(e,t,1),e=ft(e,t,1),t=de(),e!==null&&(tr(e,1,t),ye(e,t))}function Y(e,t,n){if(e.tag===3)Xs(e,e,n);else for(;t!==null;){if(t.tag===3){Xs(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(pt===null||!pt.has(r))){e=cn(n,e),e=$u(t,e,1),t=ft(t,e,1),e=de(),t!==null&&(tr(t,1,e),ye(t,e));break}}t=t.return}}function Vf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=de(),e.pingedLanes|=e.suspendedLanes&n,ne===e&&(le&n)===n&&(Z===4||Z===3&&(le&130023424)===le&&500>X()-bi?_t(e,0):Mi|=n),ye(e,t)}function ic(e,t){t===0&&(e.mode&1?(t=fr,fr<<=1,!(fr&130023424)&&(fr=4194304)):t=1);var n=de();e=Ge(e,t),e!==null&&(tr(e,t,n),ye(e,n))}function Wf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ic(e,n)}function Qf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(x(314))}r!==null&&r.delete(t),ic(e,n)}var sc;sc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||ge.current)he=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return he=!1,Mf(e,t,n);he=!!(e.flags&131072)}else he=!1,H&&t.flags&1048576&&du(t,qr,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Mr(e,t),e=t.pendingProps;var l=on(t,ue.current);tn(t,n),l=zi(null,t,r,e,l,n);var o=_i();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ve(r)?(o=!0,Kr(t)):o=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Si(t),l.updater=gl,t.stateNode=l,l._reactInternals=t,Mo(t,r,e,n),t=Ro(null,t,r,!0,o,n)):(t.tag=0,H&&o&&hi(t),ce(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Mr(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=Yf(r),e=Me(r,e),l){case 0:t=Oo(null,t,r,e,n);break e;case 1:t=$s(null,t,r,e,n);break e;case 11:t=Fs(null,t,r,e,n);break e;case 14:t=As(null,t,r,Me(r.type,e),n);break e}throw Error(x(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),Oo(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),$s(e,t,r,l,n);case 3:e:{if(Vu(t),e===null)throw Error(x(387));r=t.pendingProps,o=t.memoizedState,l=o.element,vu(e,t),Gr(t,r,null,n);var i=t.memoizedState;if(r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache,pendingSuspenseBoundaries:i.pendingSuspenseBoundaries,transitions:i.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){l=cn(Error(x(423)),t),t=Bs(e,t,r,n,l);break e}else if(r!==l){l=cn(Error(x(424)),t),t=Bs(e,t,r,n,l);break e}else for(we=dt(t.stateNode.containerInfo.firstChild),Se=t,H=!0,Oe=null,n=hu(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(sn(),r===l){t=Ze(e,t,n);break e}ce(e,t,r,n)}t=t.child}return t;case 5:return yu(t),e===null&&To(t),r=t.type,l=t.pendingProps,o=e!==null?e.memoizedProps:null,i=l.children,No(r,l)?i=null:o!==null&&No(r,o)&&(t.flags|=32),Hu(e,t),ce(e,t,i,n),t.child;case 6:return e===null&&To(t),null;case 13:return Wu(e,t,n);case 4:return Ei(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=an(t,null,r,n):ce(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),Fs(e,t,r,l,n);case 7:return ce(e,t,t.pendingProps,n),t.child;case 8:return ce(e,t,t.pendingProps.children,n),t.child;case 12:return ce(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,o=t.memoizedProps,i=l.value,F(Xr,r._currentValue),r._currentValue=i,o!==null)if(Fe(o.value,i)){if(o.children===l.children&&!ge.current){t=Ze(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var s=o.dependencies;if(s!==null){i=o.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(o.tag===1){a=qe(-1,n&-n),a.tag=2;var f=o.updateQueue;if(f!==null){f=f.shared;var g=f.pending;g===null?a.next=a:(a.next=g.next,g.next=a),f.pending=a}}o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Io(o.return,n,t),s.lanes|=n;break}a=a.next}}else if(o.tag===10)i=o.type===t.type?null:o.child;else if(o.tag===18){if(i=o.return,i===null)throw Error(x(341));i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),Io(i,n,t),i=o.sibling}else i=o.child;if(i!==null)i.return=o;else for(i=o;i!==null;){if(i===t){i=null;break}if(o=i.sibling,o!==null){o.return=i.return,i=o;break}i=i.return}o=i}ce(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,tn(t,n),l=Te(l),r=r(l),t.flags|=1,ce(e,t,r,n),t.child;case 14:return r=t.type,l=Me(r,t.pendingProps),l=Me(r.type,l),As(e,t,r,l,n);case 15:return Bu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:Me(r,l),Mr(e,t),t.tag=1,ve(r)?(e=!0,Kr(t)):e=!1,tn(t,n),Fu(t,r,l),Mo(t,r,l,n),Ro(null,t,r,!0,e,n);case 19:return Qu(e,t,n);case 22:return Uu(e,t,n)}throw Error(x(156,t.tag))};function ac(e,t){return Oa(e,t)}function Kf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _e(e,t,n,r){return new Kf(e,t,n,r)}function Fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yf(e){if(typeof e=="function")return Fi(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ri)return 11;if(e===li)return 14}return 2}function ht(e,t){var n=e.alternate;return n===null?(n=_e(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Rr(e,t,n,r,l,o){var i=2;if(r=e,typeof e=="function")Fi(e)&&(i=1);else if(typeof e=="string")i=5;else e:switch(e){case $t:return Pt(n.children,l,o,t);case ni:i=8,l|=8;break;case no:return e=_e(12,n,t,l|2),e.elementType=no,e.lanes=o,e;case ro:return e=_e(13,n,t,l),e.elementType=ro,e.lanes=o,e;case lo:return e=_e(19,n,t,l),e.elementType=lo,e.lanes=o,e;case ya:return xl(n,l,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ga:i=10;break e;case va:i=9;break e;case ri:i=11;break e;case li:i=14;break e;case nt:i=16,r=null;break e}throw Error(x(130,e==null?e:typeof e,""))}return t=_e(i,n,t,l),t.elementType=e,t.type=r,t.lanes=o,t}function Pt(e,t,n,r){return e=_e(7,e,r,t),e.lanes=n,e}function xl(e,t,n,r){return e=_e(22,e,r,t),e.elementType=ya,e.lanes=n,e.stateNode={isHidden:!1},e}function Jl(e,t,n){return e=_e(6,e,null,t),e.lanes=n,e}function Gl(e,t,n){return t=_e(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function qf(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ll(0),this.expirationTimes=Ll(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ll(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function Ai(e,t,n,r,l,o,i,s,a){return e=new qf(e,t,n,s,a),t===1?(t=1,o===!0&&(t|=8)):t=0,o=_e(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Si(o),e}function Xf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:At,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function uc(e){if(!e)return vt;e=e._reactInternals;e:{if(Rt(e)!==e||e.tag!==1)throw Error(x(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ve(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(x(171))}if(e.tag===1){var n=e.type;if(ve(n))return uu(e,n,t)}return t}function cc(e,t,n,r,l,o,i,s,a){return e=Ai(n,r,!0,e,l,o,i,s,a),e.context=uc(null),n=e.current,r=de(),l=mt(n),o=qe(r,l),o.callback=t??null,ft(n,o,l),e.current.lanes=l,tr(e,l,r),ye(e,r),e}function kl(e,t,n,r){var l=t.current,o=de(),i=mt(l);return n=uc(n),t.context===null?t.context=n:t.pendingContext=n,t=qe(o,i),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=ft(l,t,i),e!==null&&(De(e,l,i,o),Tr(e,l,i)),i}function il(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Js(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function $i(e,t){Js(e,t),(e=e.alternate)&&Js(e,t)}function Jf(){return null}var dc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Bi(e){this._internalRoot=e}wl.prototype.render=Bi.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(x(409));kl(e,t,null,null)};wl.prototype.unmount=Bi.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bt(function(){kl(null,e,null,null)}),t[Je]=null}};function wl(e){this._internalRoot=e}wl.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ua();e={blockedOn:null,target:e,priority:t};for(var n=0;n<lt.length&&t!==0&&t<lt[n].priority;n++);lt.splice(n,0,e),n===0&&Va(e)}};function Ui(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Sl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Gs(){}function Gf(e,t,n,r,l){if(l){if(typeof r=="function"){var o=r;r=function(){var f=il(i);o.call(f)}}var i=cc(t,r,e,0,null,!1,!1,"",Gs);return e._reactRootContainer=i,e[Je]=i.current,Vn(e.nodeType===8?e.parentNode:e),bt(),i}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var s=r;r=function(){var f=il(a);s.call(f)}}var a=Ai(e,0,!1,null,null,!1,!1,"",Gs);return e._reactRootContainer=a,e[Je]=a.current,Vn(e.nodeType===8?e.parentNode:e),bt(function(){kl(t,a,n,r)}),a}function El(e,t,n,r,l){var o=n._reactRootContainer;if(o){var i=o;if(typeof l=="function"){var s=l;l=function(){var a=il(i);s.call(a)}}kl(t,i,e,l)}else i=Gf(n,t,e,l,r);return il(i)}$a=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Nn(t.pendingLanes);n!==0&&(si(t,n|1),ye(t,X()),!(b&6)&&(dn=X()+500,kt()))}break;case 13:bt(function(){var r=Ge(e,1);if(r!==null){var l=de();De(r,e,1,l)}}),$i(e,1)}};ai=function(e){if(e.tag===13){var t=Ge(e,134217728);if(t!==null){var n=de();De(t,e,134217728,n)}$i(e,134217728)}};Ba=function(e){if(e.tag===13){var t=mt(e),n=Ge(e,t);if(n!==null){var r=de();De(n,e,t,r)}$i(e,t)}};Ua=function(){return R};Ha=function(e,t){var n=R;try{return R=e,t()}finally{R=n}};ho=function(e,t,n){switch(t){case"input":if(so(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=pl(r);if(!l)throw Error(x(90));ka(r),so(r,l)}}}break;case"textarea":Sa(e,n);break;case"select":t=n.value,t!=null&&Jt(e,!!n.multiple,t,!1)}};Pa=Oi;Ta=bt;var Zf={usingClientEntryPoint:!1,Events:[rr,Vt,pl,za,_a,Oi]},Sn={findFiberByHostInstance:Nt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ep={bundleType:Sn.bundleType,version:Sn.version,rendererPackageName:Sn.rendererPackageName,rendererConfig:Sn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:et.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Ma(e),e===null?null:e.stateNode},findFiberByHostInstance:Sn.findFiberByHostInstance||Jf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Er=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Er.isDisabled&&Er.supportsFiber)try{ul=Er.inject(ep),He=Er}catch{}}Ce.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Zf;Ce.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ui(t))throw Error(x(200));return Xf(e,t,null,n)};Ce.createRoot=function(e,t){if(!Ui(e))throw Error(x(299));var n=!1,r="",l=dc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ai(e,1,!1,null,null,n,!1,r,l),e[Je]=t.current,Vn(e.nodeType===8?e.parentNode:e),new Bi(t)};Ce.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(x(188)):(e=Object.keys(e).join(","),Error(x(268,e)));return e=Ma(t),e=e===null?null:e.stateNode,e};Ce.flushSync=function(e){return bt(e)};Ce.hydrate=function(e,t,n){if(!Sl(t))throw Error(x(200));return El(null,e,t,!0,n)};Ce.hydrateRoot=function(e,t,n){if(!Ui(e))throw Error(x(405));var r=n!=null&&n.hydratedSources||null,l=!1,o="",i=dc;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(i=n.onRecoverableError)),t=cc(t,null,e,1,n??null,l,!1,o,i),e[Je]=t.current,Vn(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new wl(t)};Ce.render=function(e,t,n){if(!Sl(t))throw Error(x(200));return El(null,e,t,!1,n)};Ce.unmountComponentAtNode=function(e){if(!Sl(e))throw Error(x(40));return e._reactRootContainer?(bt(function(){El(null,null,e,!1,function(){e._reactRootContainer=null,e[Je]=null})}),!0):!1};Ce.unstable_batchedUpdates=Oi;Ce.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Sl(n))throw Error(x(200));if(e==null||e._reactInternals===void 0)throw Error(x(38));return El(e,t,n,!1,r)};Ce.version="18.3.1-next-f1338f8080-20240426";function fc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fc)}catch(e){console.error(e)}}fc(),fa.exports=Ce;var tp=fa.exports,Zs=tp;eo.createRoot=Zs.createRoot,eo.hydrateRoot=Zs.hydrateRoot;/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),pc=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=O.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:l="",children:o,iconNode:i,...s},a)=>O.createElement("svg",{ref:a,...rp,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:pc("lucide",l),...s},[...i.map(([f,g])=>O.createElement(f,g)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=(e,t)=>{const n=O.forwardRef(({className:r,...l},o)=>O.createElement(lp,{ref:o,iconNode:t,className:pc(`lucide-${np(e)}`,r),...l}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const op=U("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mc=U("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hc=U("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=U("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sp=U("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=U("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=U("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=U("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gc=U("FolderOpen",[["path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",key:"usdka0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dp=U("Key",[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zn=U("LayoutTemplate",[["rect",{width:"18",height:"7",x:"3",y:"3",rx:"1",key:"f1a2em"}],["rect",{width:"9",height:"7",x:"3",y:"14",rx:"1",key:"jqznyg"}],["rect",{width:"5",height:"7",x:"16",y:"14",rx:"1",key:"q5h2i8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sl=U("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fp=U("Monitor",[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=U("Pencil",[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mp=U("Plug",[["path",{d:"M12 22v-5",key:"1ega77"}],["path",{d:"M9 8V2",key:"14iosj"}],["path",{d:"M15 8V2",key:"18g5xt"}],["path",{d:"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z",key:"osxo6l"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vc=U("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=U("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=U("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=U("Server",[["rect",{width:"20",height:"8",x:"2",y:"2",rx:"2",ry:"2",key:"ngkwjq"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",ry:"2",key:"iecqi9"}],["line",{x1:"6",x2:"6.01",y1:"6",y2:"6",key:"16zg32"}],["line",{x1:"6",x2:"6.01",y1:"18",y2:"18",key:"nzw8ys"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yc=U("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=U("Smartphone",[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xc=U("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kc=U("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=U("WandSparkles",[["path",{d:"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",key:"ul74o6"}],["path",{d:"m14 7 3 3",key:"1r5n42"}],["path",{d:"M5 6v4",key:"ilb8ba"}],["path",{d:"M19 14v4",key:"blhpug"}],["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M7 8H3",key:"zfb6yr"}],["path",{d:"M21 16h-4",key:"1cnmox"}],["path",{d:"M11 3H9",key:"1obp7u"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hi=U("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),wc="ai_app_builder_projects_v1",Yo="ai_app_builder_active_project_v1",Sc="ai_app_builder_settings_v1",Ft={mode:"api",api:{baseUrl:"https://api.openai.com/v1",model:"gpt-4o-mini",apiKey:""},mcp:{serverUrl:"https://desktop-lo1fjds.taildfd6e2.ts.net/mcp",toolName:"gemini_ask",token:""}};function ea(){try{const e=localStorage.getItem(wc);if(!e)return[];const t=JSON.parse(e);return Array.isArray(t)?t.filter(n=>typeof n=="object"&&n!==null&&typeof n.id=="string"&&typeof n.name=="string"&&typeof n.code=="string"):[]}catch{return[]}}function kp(e){try{localStorage.setItem(wc,JSON.stringify(e))}catch{}}function wp(){try{return localStorage.getItem(Yo)}catch{return null}}function Sp(e){try{e===null?localStorage.removeItem(Yo):localStorage.setItem(Yo,e)}catch{}}function Ep(){var e,t,n,r,l,o,i,s,a,f;try{const g=localStorage.getItem(Sc);if(!g)return Ft;const h=JSON.parse(g);return{mode:h.mode==="mcp"?"mcp":"api",api:{baseUrl:((t=(e=h.api)==null?void 0:e.baseUrl)==null?void 0:t.trim())||Ft.api.baseUrl,model:((r=(n=h.api)==null?void 0:n.model)==null?void 0:r.trim())||Ft.api.model,apiKey:((l=h.api)==null?void 0:l.apiKey)||""},mcp:{serverUrl:((i=(o=h.mcp)==null?void 0:o.serverUrl)==null?void 0:i.trim())||Ft.mcp.serverUrl,toolName:((a=(s=h.mcp)==null?void 0:s.toolName)==null?void 0:a.trim())||Ft.mcp.toolName,token:((f=h.mcp)==null?void 0:f.token)||""}}}catch{return Ft}}function Cp(e){try{localStorage.setItem(Sc,JSON.stringify(e))}catch{}}function Vi(e){return e.mode==="api"?!!(e.api.baseUrl.trim()&&e.api.model.trim()&&e.api.apiKey.trim()):!!(e.mcp.serverUrl.trim()&&e.mcp.toolName.trim())}const Np=({activeProject:e,aiSettings:t,onNewProject:n,onOpenProjects:r,onOpenTemplates:l,onOpenSettings:o,onDownloadHtml:i,onDeleteCurrentProject:s})=>{const a=Vi(t);return u.jsxs("header",{className:"app-header",children:[u.jsxs("div",{className:"header-left",children:[u.jsxs("div",{className:"brand",children:[u.jsx("div",{className:"brand-icon",children:u.jsx(xc,{size:16})}),u.jsx("span",{className:"brand-title",children:"AI 앱 빌더"})]}),u.jsx("div",{className:"divider-v"}),u.jsxs("button",{type:"button",className:"project-pill",onClick:r,title:"프로젝트 목록 열기",children:[u.jsx(gc,{size:14}),u.jsx("span",{className:"project-pill-name",children:e.name})]}),u.jsxs("button",{type:"button",className:"btn-ghost btn-sm",onClick:n,title:"새 프로젝트",children:[u.jsx(vc,{size:14}),u.jsx("span",{children:"새 프로젝트"})]}),u.jsx("button",{type:"button",className:"btn-ghost btn-sm btn-danger-hover",onClick:s,title:"현재 프로젝트 삭제",children:u.jsx(kc,{size:14})})]}),u.jsxs("div",{className:"header-right",children:[u.jsxs("button",{type:"button",className:"btn-ghost btn-sm",onClick:l,children:[u.jsx(Zn,{size:14}),u.jsx("span",{children:"템플릿 갤러리"})]}),u.jsxs("button",{type:"button",className:"btn-ghost btn-sm",onClick:i,disabled:!e.code.trim(),title:"단일 HTML 파일로 다운로드",children:[u.jsx(up,{size:14}),u.jsx("span",{children:"HTML 다운로드"})]}),u.jsxs("button",{type:"button",className:`btn-settings ${a?"connected":"disconnected"}`,onClick:o,children:[u.jsx("span",{className:`status-dot ${a?"on":"off"}`}),u.jsx(yc,{size:14}),u.jsx("span",{children:a?t.mode==="api"?"API 연결됨":"MCP 연결됨":"AI 연결 설정"})]})]})]})},jp=["쇼핑몰 상품 페이지 만들어줘","포모도로 집중 타이머 앱 만들어줘","할 일 목록(Todo) 관리 앱 만들어줘","다크 테마 SaaS 제품 랜딩페이지 만들어줘","공학용 스마트 계산기 웹앱 만들어줘","간단한 마크다운 메모장 만들어줘"],zp=[{id:"tpl-calculator",name:"스마트 계산기",category:"유틸리티",description:"계산 기록 저장, 키보드 입력, 퍼센트·부호 전환을 지원하는 다크 테마 계산기",prompt:"계산 기록이 남고 키보드 입력도 가능한 다크 테마 스마트 계산기를 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>스마트 계산기</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: radial-gradient(circle at top, #1e1b4b, #090d16 70%);
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .calc-shell {
      width: 100%;
      max-width: 380px;
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-radius: 24px;
      padding: 22px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(16px);
    }
    .top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 14px;
      font-size: 13px;
      color: #94a3b8;
    }
    .clear-history {
      background: none;
      border: none;
      color: #60a5fa;
      cursor: pointer;
      font-size: 12px;
    }
    .history {
      min-height: 44px;
      max-height: 68px;
      overflow-y: auto;
      text-align: right;
      font-size: 12px;
      color: #64748b;
      margin-bottom: 8px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .display {
      background: #020617;
      border: 1px solid rgba(148, 163, 184, 0.12);
      border-radius: 16px;
      padding: 16px 18px;
      text-align: right;
      margin-bottom: 18px;
    }
    .expr {
      font-size: 14px;
      color: #94a3b8;
      min-height: 20px;
      word-break: break-all;
    }
    .value {
      font-size: 36px;
      font-weight: 700;
      letter-spacing: -0.02em;
      margin-top: 4px;
      overflow-x: auto;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 10px;
    }
    button.key {
      height: 56px;
      border: none;
      border-radius: 14px;
      font-size: 18px;
      font-weight: 600;
      cursor: pointer;
      color: #f1f5f9;
      background: #1e293b;
      transition: transform 0.08s ease, background 0.15s ease;
    }
    button.key:hover { background: #334155; }
    button.key:active { transform: scale(0.95); }
    button.key.fn { background: #334155; color: #38bdf8; }
    button.key.op { background: #312e81; color: #c7d2fe; }
    button.key.op:hover { background: #4338ca; }
    button.key.eq {
      background: linear-gradient(135deg, #6366f1, #0ea5e9);
      color: #ffffff;
    }
    button.key.zero { grid-column: span 2; }
  </style>
</head>
<body>
  <div class="calc-shell">
    <div class="top-bar">
      <span>스마트 계산기</span>
      <button class="clear-history" id="clearHistoryBtn">기록 지우기</button>
    </div>
    <div class="history" id="history"></div>
    <div class="display">
      <div class="expr" id="expr"></div>
      <div class="value" id="value">0</div>
    </div>
    <div class="grid">
      <button class="key fn" data-action="clear">AC</button>
      <button class="key fn" data-action="sign">±</button>
      <button class="key fn" data-action="percent">%</button>
      <button class="key op" data-op="/">÷</button>

      <button class="key" data-num="7">7</button>
      <button class="key" data-num="8">8</button>
      <button class="key" data-num="9">9</button>
      <button class="key op" data-op="*">×</button>

      <button class="key" data-num="4">4</button>
      <button class="key" data-num="5">5</button>
      <button class="key" data-num="6">6</button>
      <button class="key op" data-op="-">−</button>

      <button class="key" data-num="1">1</button>
      <button class="key" data-num="2">2</button>
      <button class="key" data-num="3">3</button>
      <button class="key op" data-op="+">+</button>

      <button class="key zero" data-num="0">0</button>
      <button class="key" data-num=".">.</button>
      <button class="key eq" data-action="equals">=</button>
    </div>
  </div>
  <script>
    const valueEl = document.getElementById('value');
    const exprEl = document.getElementById('expr');
    const historyEl = document.getElementById('history');
    let current = '0';
    let previous = '';
    let operator = null;
    let shouldReset = false;

    function render() {
      valueEl.textContent = current;
      const opSymbol = operator === '*' ? '×' : operator === '/' ? '÷' : operator === '-' ? '−' : operator || '';
      exprEl.textContent = previous && operator ? previous + ' ' + opSymbol : '';
    }

    function inputNumber(num) {
      if (shouldReset) {
        current = num === '.' ? '0.' : num;
        shouldReset = false;
      } else {
        if (num === '.' && current.includes('.')) return;
        current = current === '0' && num !== '.' ? num : current + num;
      }
      render();
    }

    function compute() {
      const a = parseFloat(previous);
      const b = parseFloat(current);
      if (isNaN(a) || isNaN(b) || !operator) return null;
      let res = 0;
      if (operator === '+') res = a + b;
      if (operator === '-') res = a - b;
      if (operator === '*') res = a * b;
      if (operator === '/') res = b === 0 ? NaN : a / b;
      return Number.isFinite(res) ? String(Number(res.toPrecision(12))) : '오류';
    }

    function chooseOperator(op) {
      if (operator && !shouldReset) {
        const res = compute();
        if (res !== null) current = res;
      }
      previous = current;
      operator = op;
      shouldReset = true;
      render();
    }

    function equals() {
      if (!operator || !previous) return;
      const opSymbol = operator === '*' ? '×' : operator === '/' ? '÷' : operator === '-' ? '−' : operator;
      const label = previous + ' ' + opSymbol + ' ' + current;
      const res = compute();
      if (res === null) return;
      const row = document.createElement('div');
      row.textContent = label + ' = ' + res;
      historyEl.prepend(row);
      current = res;
      previous = '';
      operator = null;
      shouldReset = true;
      render();
    }

    document.querySelectorAll('[data-num]').forEach((btn) => {
      btn.addEventListener('click', () => inputNumber(btn.dataset.num));
    });
    document.querySelectorAll('[data-op]').forEach((btn) => {
      btn.addEventListener('click', () => chooseOperator(btn.dataset.op));
    });
    document.querySelector('[data-action="clear"]').addEventListener('click', () => {
      current = '0'; previous = ''; operator = null; shouldReset = false; render();
    });
    document.querySelector('[data-action="sign"]').addEventListener('click', () => {
      if (current !== '0' && current !== '오류') {
        current = current.startsWith('-') ? current.slice(1) : '-' + current;
        render();
      }
    });
    document.querySelector('[data-action="percent"]').addEventListener('click', () => {
      const n = parseFloat(current);
      if (!isNaN(n)) {
        current = String(Number((n / 100).toPrecision(12)));
        render();
      }
    });
    document.querySelector('[data-action="equals"]').addEventListener('click', equals);
    document.getElementById('clearHistoryBtn').addEventListener('click', () => {
      historyEl.innerHTML = '';
    });

    window.addEventListener('keydown', (e) => {
      if ((e.key >= '0' && e.key <= '9') || e.key === '.') inputNumber(e.key);
      else if (['+', '-', '*', '/'].includes(e.key)) chooseOperator(e.key);
      else if (e.key === 'Enter' || e.key === '=') equals();
      else if (e.key === 'Escape') {
        current = '0'; previous = ''; operator = null; render();
      } else if (e.key === 'Backspace') {
        current = current.length > 1 ? current.slice(0, -1) : '0';
        render();
      }
    });
    render();
  <\/script>
</body>
</html>`},{id:"tpl-todo",name:"할 일 목록 (Todo)",category:"생산성",description:"진행률 표시, 상태 필터, 태그 분류 및 자동 저장을 지원하는 할 일 관리 앱",prompt:"진행률 바와 필터 기능이 있는 깔끔한 할 일 목록(Todo) 웹앱을 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>오늘의 할 일</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0b0f19;
      color: #f1f5f9;
      min-height: 100vh;
      padding: 32px 16px;
      display: flex;
      justify-content: center;
    }
    .app {
      width: 100%;
      max-width: 560px;
      background: #111827;
      border: 1px solid #1f2937;
      border-radius: 20px;
      padding: 24px;
      height: fit-content;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
    }
    h1 { font-size: 22px; font-weight: 700; margin-bottom: 6px; }
    .subtitle { font-size: 13px; color: #94a3b8; margin-bottom: 18px; }
    .progress-wrap {
      background: #0f172a;
      border-radius: 999px;
      height: 8px;
      overflow: hidden;
      margin-bottom: 8px;
    }
    .progress-bar {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #6366f1, #22d3ee);
      transition: width 0.25s ease;
    }
    .stats {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #94a3b8;
      margin-bottom: 18px;
    }
    form {
      display: flex;
      gap: 8px;
      margin-bottom: 16px;
    }
    input[type="text"] {
      flex: 1;
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 12px 14px;
      color: #f8fafc;
      font-size: 14px;
      outline: none;
    }
    input[type="text"]:focus { border-color: #6366f1; }
    select {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 0 10px;
      color: #cbd5e1;
      font-size: 13px;
    }
    button.add-btn {
      background: #6366f1;
      color: #fff;
      border: none;
      border-radius: 12px;
      padding: 0 18px;
      font-weight: 600;
      cursor: pointer;
    }
    button.add-btn:hover { background: #4f46e5; }
    .filters {
      display: flex;
      gap: 8px;
      margin-bottom: 14px;
    }
    .filter-btn {
      background: #1e293b;
      color: #94a3b8;
      border: 1px solid transparent;
      border-radius: 999px;
      padding: 6px 14px;
      font-size: 12px;
      cursor: pointer;
    }
    .filter-btn.active {
      background: rgba(99, 102, 241, 0.2);
      color: #c7d2fe;
      border-color: rgba(99, 102, 241, 0.5);
    }
    ul { list-style: none; display: flex; flex-direction: column; gap: 8px; }
    li {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #0f172a;
      border: 1px solid #1e293b;
      border-radius: 12px;
      padding: 12px 14px;
    }
    li.done span.title { text-decoration: line-through; color: #64748b; }
    span.title { flex: 1; font-size: 14px; }
    span.badge {
      font-size: 11px;
      padding: 2px 8px;
      border-radius: 999px;
      background: #1e293b;
      color: #38bdf8;
    }
    button.del {
      background: none;
      border: none;
      color: #64748b;
      cursor: pointer;
      font-size: 16px;
    }
    button.del:hover { color: #f87171; }
    .empty { text-align: center; padding: 28px; color: #64748b; font-size: 13px; }
  </style>
</head>
<body>
  <div class="app">
    <h1>오늘의 할 일</h1>
    <p class="subtitle">작은 완료가 모여 큰 결과를 만듭니다.</p>
    <div class="progress-wrap"><div class="progress-bar" id="progressBar"></div></div>
    <div class="stats" id="stats">0 / 0 완료</div>
    <form id="todoForm">
      <input type="text" id="todoInput" placeholder="새로운 할 일을 입력하세요..." required />
      <select id="tagSelect">
        <option value="업무">업무</option>
        <option value="개인">개인</option>
        <option value="학습">학습</option>
      </select>
      <button type="submit" class="add-btn">추가</button>
    </form>
    <div class="filters">
      <button class="filter-btn active" data-filter="all">전체</button>
      <button class="filter-btn" data-filter="active">진행 중</button>
      <button class="filter-btn" data-filter="done">완료됨</button>
    </div>
    <ul id="list"></ul>
  </div>
  <script>
    const KEY = 'tpl_todos_v1';
    let todos = JSON.parse(localStorage.getItem(KEY) || 'null') || [
      { id: 1, text: 'AI 앱 빌더 프로토타입 테스트하기', tag: '업무', done: true },
      { id: 2, text: '주요 기능 디자인 피드백 정리', tag: '업무', done: false },
      { id: 3, text: '저녁 운동 30분', tag: '개인', done: false }
    ];
    let filter = 'all';

    function save() { localStorage.setItem(KEY, JSON.stringify(todos)); }

    function render() {
      const list = document.getElementById('list');
      const total = todos.length;
      const doneCount = todos.filter(t => t.done).length;
      const pct = total ? Math.round((doneCount / total) * 100) : 0;
      document.getElementById('progressBar').style.width = pct + '%';
      document.getElementById('stats').textContent = doneCount + ' / ' + total + ' 완료 (' + pct + '%)';

      const visible = todos.filter(t => filter === 'all' ? true : filter === 'done' ? t.done : !t.done);
      if (visible.length === 0) {
        list.innerHTML = '<div class="empty">표시할 할 일이 없습니다.</div>';
        return;
      }
      list.innerHTML = '';
      visible.forEach(item => {
        const li = document.createElement('li');
        if (item.done) li.classList.add('done');
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = item.done;
        cb.addEventListener('change', () => {
          item.done = cb.checked; save(); render();
        });
        const title = document.createElement('span');
        title.className = 'title';
        title.textContent = item.text;
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = item.tag;
        const del = document.createElement('button');
        del.className = 'del';
        del.textContent = '✕';
        del.addEventListener('click', () => {
          todos = todos.filter(t => t.id !== item.id); save(); render();
        });
        li.append(cb, title, badge, del);
        list.appendChild(li);
      });
    }

    document.getElementById('todoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('todoInput');
      const text = input.value.trim();
      if (!text) return;
      todos.unshift({ id: Date.now(), text, tag: document.getElementById('tagSelect').value, done: false });
      input.value = '';
      save();
      render();
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filter = btn.dataset.filter;
        render();
      });
    });
    render();
  <\/script>
</body>
</html>`},{id:"tpl-landing",name:"SaaS 제품 랜딩페이지",category:"마케팅",description:"히어로 섹션, 핵심 기능 카드, 월간/연간 요금제 토글이 포함된 모던 랜딩페이지",prompt:"월간/연간 요금제 전환이 가능한 모던 다크 테마 SaaS 랜딩페이지를 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NovaFlow — 팀 업무 자동화 플랫폼</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #070b14;
      color: #f8fafc;
      line-height: 1.6;
    }
    .container { max-width: 1040px; margin: 0 auto; padding: 0 20px; }
    nav {
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 0; border-bottom: 1px solid rgba(148,163,184,0.12);
    }
    .logo { font-weight: 800; font-size: 20px; letter-spacing: -0.02em; }
    .logo span { color: #38bdf8; }
    .nav-cta {
      background: #6366f1; color: #fff; border: none; border-radius: 10px;
      padding: 10px 18px; font-weight: 600; cursor: pointer; font-size: 14px;
    }
    .hero { text-align: center; padding: 72px 0 56px; }
    .pill {
      display: inline-block; padding: 6px 14px; border-radius: 999px;
      background: rgba(56,189,248,0.12); color: #38bdf8;
      font-size: 13px; font-weight: 600; margin-bottom: 20px;
    }
    .hero h1 {
      font-size: clamp(32px, 5vw, 52px); line-height: 1.18; font-weight: 800;
      margin-bottom: 18px; letter-spacing: -0.03em;
    }
    .hero p { color: #94a3b8; max-width: 580px; margin: 0 auto 28px; font-size: 17px; }
    .hero-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .btn-primary {
      background: linear-gradient(135deg, #6366f1, #0ea5e9); color: #fff;
      border: none; border-radius: 12px; padding: 14px 26px; font-weight: 700; cursor: pointer;
    }
    .btn-ghost {
      background: #111827; color: #e2e8f0; border: 1px solid #334155;
      border-radius: 12px; padding: 14px 26px; font-weight: 600; cursor: pointer;
    }
    .features {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 18px; padding: 32px 0 64px;
    }
    .card {
      background: #0f172a; border: 1px solid #1e293b; border-radius: 18px; padding: 24px;
    }
    .card h3 { font-size: 17px; margin-bottom: 8px; }
    .card p { font-size: 14px; color: #94a3b8; }
    .pricing { padding: 32px 0 80px; text-align: center; }
    .pricing h2 { font-size: 28px; margin-bottom: 12px; }
    .toggle-wrap {
      display: inline-flex; align-items: center; gap: 10px;
      background: #0f172a; padding: 6px; border-radius: 999px;
      border: 1px solid #1e293b; margin-bottom: 32px;
    }
    .toggle-btn {
      border: none; background: transparent; color: #94a3b8;
      padding: 8px 18px; border-radius: 999px; cursor: pointer; font-weight: 600;
    }
    .toggle-btn.active { background: #6366f1; color: #fff; }
    .price-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;
    }
    .price-card {
      background: #0f172a; border: 1px solid #1e293b; border-radius: 20px;
      padding: 28px; text-align: left;
    }
    .price-card.featured { border-color: #6366f1; box-shadow: 0 0 0 1px rgba(99,102,241,0.4); }
    .price-num { font-size: 36px; font-weight: 800; margin: 14px 0; }
    .price-num span { font-size: 14px; color: #94a3b8; font-weight: 400; }
    ul.perks { list-style: none; margin: 18px 0 24px; display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #cbd5e1; }
    footer { text-align: center; padding: 28px 0; border-top: 1px solid #1e293b; color: #64748b; font-size: 13px; }
  </style>
</head>
<body>
  <div class="container">
    <nav>
      <div class="logo">Nova<span>Flow</span></div>
      <button class="nav-cta" onclick="alert('무료 체험 신청 페이지로 이동합니다!')">무료로 시작하기</button>
    </nav>
    <section class="hero">
      <div class="pill">v2.0 출시 · AI 워크플로우 자동화</div>
      <h1>반복 업무는 AI에게 맡기고<br/>팀은 핵심 제품에 집중하세요</h1>
      <p>문서 요약, 이슈 분류, 주간 리포트 발송까지 단 3분 만에 자동화 파이프라인을 구축할 수 있습니다.</p>
      <div class="hero-btns">
        <button class="btn-primary" onclick="document.getElementById('pricing').scrollIntoView({behavior:'smooth'})">요금제 보기</button>
        <button class="btn-ghost" onclick="alert('데모 영상이 준비되었습니다.')">2분 데모 보기</button>
      </div>
    </section>
    <section class="features">
      <div class="card"><h3>⚡ 실시간 트리거</h3><p>이메일, 웹훅, 캘린더 이벤트를 감지해 즉시 워크플로우를 실행합니다.</p></div>
      <div class="card"><h3>🔒 엔터프라이즈 보안</h3><p>모든 토큰과 키는 암호화되어 안전하게 격리 저장됩니다.</p></div>
      <div class="card"><h3>📊 팀 대시보드</h3><p>절감된 업무 시간과 자동화 성공률을 한눈에 추적합니다.</p></div>
    </section>
    <section class="pricing" id="pricing">
      <h2>투명한 요금제</h2>
      <div class="toggle-wrap">
        <button class="toggle-btn active" id="monthlyBtn">월간 결제</button>
        <button class="toggle-btn" id="yearlyBtn">연간 결제 (20% 할인)</button>
      </div>
      <div class="price-grid">
        <div class="price-card">
          <h3>스타터</h3>
          <div class="price-num" data-m="₩0" data-y="₩0">₩0 <span>/ 월</span></div>
          <ul class="perks"><li>✓ 월 100회 자동화 실행</li><li>✓ 기본 템플릿 10종</li><li>✓ 1인 워크스페이스</li></ul>
          <button class="btn-ghost" style="width:100%">무료 시작</button>
        </div>
        <div class="price-card featured">
          <h3>프로</h3>
          <div class="price-num" data-m="₩29,000" data-y="₩23,000">₩29,000 <span>/ 월</span></div>
          <ul class="perks"><li>✓ 월 10,000회 실행</li><li>✓ 무제한 팀원 초대</li><li>✓ 우선 기술 지원</li></ul>
          <button class="btn-primary" style="width:100%">프로 시작하기</button>
        </div>
      </div>
    </section>
    <footer>© 2026 NovaFlow Inc. All rights reserved.</footer>
  </div>
  <script>
    const mBtn = document.getElementById('monthlyBtn');
    const yBtn = document.getElementById('yearlyBtn');
    const prices = document.querySelectorAll('.price-num');
    function setBilling(mode) {
      mBtn.classList.toggle('active', mode === 'm');
      yBtn.classList.toggle('active', mode === 'y');
      prices.forEach(el => {
        el.innerHTML = el.dataset[mode] + ' <span>/ 월</span>';
      });
    }
    mBtn.addEventListener('click', () => setBilling('m'));
    yBtn.addEventListener('click', () => setBilling('y'));
  <\/script>
</body>
</html>`},{id:"tpl-timer",name:"포모도로 타이머",category:"집중/학습",description:"25분 집중·5분 휴식 모드 전환, 원형 SVG 프로그레스 링, 완료 알림음 포함",prompt:"원형 진행 바가 있는 포모도로 집중 타이머를 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>포모도로 타이머</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0b0f19;
      color: #f8fafc;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .card {
      width: 100%; max-width: 390px;
      background: #111827; border: 1px solid #1f2937;
      border-radius: 28px; padding: 28px; text-align: center;
      box-shadow: 0 24px 60px rgba(0,0,0,0.5);
    }
    .modes { display: flex; gap: 8px; justify-content: center; margin-bottom: 24px; }
    .mode-btn {
      background: #1e293b; color: #94a3b8; border: none;
      padding: 8px 16px; border-radius: 999px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .mode-btn.active { background: #6366f1; color: #fff; }
    .ring-wrap { position: relative; width: 220px; height: 220px; margin: 0 auto 24px; }
    svg { transform: rotate(-90deg); width: 220px; height: 220px; }
    .time-text {
      position: absolute; inset: 0; display: flex; flex-direction: column;
      align-items: center; justify-content: center;
    }
    .clock { font-size: 46px; font-weight: 800; font-variant-numeric: tabular-nums; }
    .status { font-size: 13px; color: #94a3b8; margin-top: 4px; }
    .controls { display: flex; gap: 10px; justify-content: center; margin-bottom: 18px; }
    .btn-main {
      background: linear-gradient(135deg, #6366f1, #0ea5e9); color: #fff;
      border: none; border-radius: 14px; padding: 12px 28px; font-size: 15px; font-weight: 700; cursor: pointer;
    }
    .btn-sub {
      background: #1e293b; color: #cbd5e1; border: none;
      border-radius: 14px; padding: 12px 18px; font-size: 14px; font-weight: 600; cursor: pointer;
    }
    .sessions { font-size: 13px; color: #94a3b8; }
  </style>
</head>
<body>
  <div class="card">
    <div class="modes">
      <button class="mode-btn active" data-min="25" data-label="집중 시간">집중 25분</button>
      <button class="mode-btn" data-min="5" data-label="짧은 휴식">휴식 5분</button>
      <button class="mode-btn" data-min="15" data-label="긴 휴식">긴 휴식 15분</button>
    </div>
    <div class="ring-wrap">
      <svg viewBox="0 0 220 220">
        <circle cx="110" cy="110" r="96" fill="none" stroke="#1e293b" stroke-width="12" />
        <circle id="progressRing" cx="110" cy="110" r="96" fill="none" stroke="#6366f1" stroke-width="12" stroke-linecap="round" />
      </svg>
      <div class="time-text">
        <div class="clock" id="clock">25:00</div>
        <div class="status" id="statusLabel">집중 시간</div>
      </div>
    </div>
    <div class="controls">
      <button class="btn-main" id="toggleBtn">시작</button>
      <button class="btn-sub" id="resetBtn">초기화</button>
    </div>
    <div class="sessions">완료한 집중 세션: <strong id="sessionCount">0</strong>회</div>
  </div>
  <script>
    const ring = document.getElementById('progressRing');
    const circumference = 2 * Math.PI * 96;
    ring.style.strokeDasharray = String(circumference);

    let totalSeconds = 25 * 60;
    let remaining = totalSeconds;
    let timerId = null;
    let sessions = 0;

    function beep() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } catch {}
    }

    function render() {
      const m = String(Math.floor(remaining / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      document.getElementById('clock').textContent = m + ':' + s;
      const ratio = totalSeconds > 0 ? remaining / totalSeconds : 0;
      ring.style.strokeDashoffset = String(circumference * (1 - ratio));
    }

    function stop() {
      clearInterval(timerId);
      timerId = null;
      document.getElementById('toggleBtn').textContent = '시작';
    }

    document.getElementById('toggleBtn').addEventListener('click', () => {
      if (timerId) { stop(); return; }
      document.getElementById('toggleBtn').textContent = '일시정지';
      timerId = setInterval(() => {
        if (remaining > 0) {
          remaining--;
          render();
        } else {
          stop();
          beep();
          if (totalSeconds === 25 * 60) {
            sessions++;
            document.getElementById('sessionCount').textContent = String(sessions);
          }
        }
      }, 1000);
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
      stop(); remaining = totalSeconds; render();
    });

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        stop();
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        totalSeconds = Number(btn.dataset.min) * 60;
        remaining = totalSeconds;
        document.getElementById('statusLabel').textContent = btn.dataset.label;
        render();
      });
    });
    render();
  <\/script>
</body>
</html>`},{id:"tpl-notes",name:"마크다운 메모장",category:"문서/노트",description:"여러 메모 관리, 실시간 마크다운 미리보기, 로컬 저장 기능을 갖춘 메모 앱",prompt:"실시간 미리보기가 되는 다크 테마 마크다운 메모장을 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>마크다운 메모장</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0b0f19; color: #e2e8f0; height: 100vh; display: flex; flex-direction: column;
    }
    header {
      display: flex; justify-content: space-between; align-items: center;
      padding: 12px 18px; background: #111827; border-bottom: 1px solid #1e293b;
    }
    header h1 { font-size: 16px; font-weight: 700; }
    .btn {
      background: #6366f1; color: #fff; border: none; border-radius: 8px;
      padding: 7px 14px; font-size: 13px; font-weight: 600; cursor: pointer;
    }
    .layout { flex: 1; display: grid; grid-template-columns: 200px 1fr 1fr; min-height: 0; }
    @media (max-width: 720px) { .layout { grid-template-columns: 1fr; grid-template-rows: 130px 1fr 1fr; } }
    .sidebar { background: #0f172a; border-right: 1px solid #1e293b; overflow-y: auto; padding: 10px; }
    .note-item {
      padding: 10px; border-radius: 10px; cursor: pointer; font-size: 13px;
      margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center;
    }
    .note-item.active { background: #1e293b; color: #38bdf8; font-weight: 600; }
    textarea {
      width: 100%; height: 100%; background: #0b0f19; color: #f1f5f9;
      border: none; border-right: 1px solid #1e293b; padding: 18px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 14px; resize: none; outline: none; line-height: 1.6;
    }
    .preview { padding: 18px; overflow-y: auto; line-height: 1.7; font-size: 14px; }
    .preview h1, .preview h2, .preview h3 { margin: 12px 0 8px; color: #f8fafc; }
    .preview code { background: #1e293b; padding: 2px 6px; border-radius: 4px; }
    .preview ul { padding-left: 20px; margin: 8px 0; }
  </style>
</head>
<body>
  <header>
    <h1>📝 마크다운 메모장</h1>
    <button class="btn" id="newNoteBtn">+ 새 메모</button>
  </header>
  <div class="layout">
    <aside class="sidebar" id="sidebar"></aside>
    <textarea id="editor" placeholder="마크다운으로 메모를 작성하세요..."></textarea>
    <div class="preview" id="preview"></div>
  </div>
  <script>
    const KEY = 'tpl_notes_v1';
    let notes = JSON.parse(localStorage.getItem(KEY) || 'null') || [
      { id: 1, title: '환영합니다', content: '# 마크다운 메모장\\n\\n왼쪽에서 새 메모를 만들고 **실시간 미리보기**를 확인해 보세요.\\n\\n- 자동 저장 지원\\n- 깔끔한 다크 모드\\n- "인라인 코드" 강조' }
    ];
    let activeId = notes[0].id;

    function save() { localStorage.setItem(KEY, JSON.stringify(notes)); }
    function mdToHtml(md) {
      return md
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/\\*\\*(.*?)\\*\\*/gim, '<strong>$1</strong>')
        .replace(/\`(.*?)\`/gim, '<code>$1</code>')
        .replace(/^- (.*$)/gim, '<li>$1</li>')
        .replace(/\\n/g, '<br/>');
    }

    function render() {
      const sb = document.getElementById('sidebar');
      sb.innerHTML = '';
      notes.forEach(n => {
        const div = document.createElement('div');
        div.className = 'note-item' + (n.id === activeId ? ' active' : '');
        div.textContent = n.title || '제목 없음';
        div.addEventListener('click', () => { activeId = n.id; render(); });
        sb.appendChild(div);
      });
      const active = notes.find(n => n.id === activeId) || notes[0];
      if (active) {
        document.getElementById('editor').value = active.content;
        document.getElementById('preview').innerHTML = mdToHtml(active.content);
      }
    }

    document.getElementById('editor').addEventListener('input', (e) => {
      const active = notes.find(n => n.id === activeId);
      if (!active) return;
      active.content = e.target.value;
      const firstLine = active.content.split('\\n')[0].replace(/^#+\\s*/, '').trim();
      active.title = firstLine.slice(0, 18) || '제목 없음';
      document.getElementById('preview').innerHTML = mdToHtml(active.content);
      save();
      const items = document.querySelectorAll('.note-item');
      const idx = notes.findIndex(n => n.id === activeId);
      if (items[idx]) items[idx].textContent = active.title;
    });

    document.getElementById('newNoteBtn').addEventListener('click', () => {
      const n = { id: Date.now(), title: '새 메모', content: '# 새 메모\\n\\n내용을 입력하세요.' };
      notes.unshift(n); activeId = n.id; save(); render();
    });
    render();
  <\/script>
</body>
</html>`},{id:"tpl-shop",name:"쇼핑몰 상품 페이지",category:"이커머스",description:"색상/사이즈 옵션 선택, 수량 조절, 슬라이드 장바구니 드로어가 있는 상품 상세 페이지",prompt:"쇼핑몰 상품 페이지 만들어줘",code:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AERO PRO 무선 헤드폰 — 스토어</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #0b0f19; color: #f8fafc; min-height: 100vh;
    }
    header {
      display: flex; justify-content: space-between; align-items: center;
      max-width: 1040px; margin: 0 auto; padding: 18px 20px; border-bottom: 1px solid #1e293b;
    }
    .brand { font-weight: 800; font-size: 18px; letter-spacing: 0.04em; }
    .cart-btn {
      background: #1e293b; color: #f8fafc; border: 1px solid #334155;
      border-radius: 999px; padding: 8px 16px; cursor: pointer; font-weight: 600; font-size: 13px;
    }
    .wrap {
      max-width: 1040px; margin: 36px auto; padding: 0 20px;
      display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: start;
    }
    @media (max-width: 768px) { .wrap { grid-template-columns: 1fr; } }
    .visual {
      background: radial-gradient(circle at center, #1e293b, #0f172a);
      border: 1px solid #1e293b; border-radius: 24px; aspect-ratio: 1 / 1;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
    }
    .badge { background: rgba(56,189,248,0.15); color: #38bdf8; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .emoji { font-size: 96px; filter: drop-shadow(0 16px 24px rgba(0,0,0,0.5)); }
    .info h1 { font-size: 28px; margin: 10px 0 8px; }
    .price { font-size: 24px; font-weight: 800; color: #38bdf8; margin-bottom: 14px; }
    .desc { color: #94a3b8; font-size: 14px; line-height: 1.65; margin-bottom: 22px; }
    .label { font-size: 12px; color: #94a3b8; margin-bottom: 8px; font-weight: 600; }
    .chips { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
    .chip {
      background: #111827; border: 1px solid #334155; color: #cbd5e1;
      padding: 8px 14px; border-radius: 10px; cursor: pointer; font-size: 13px;
    }
    .chip.active { border-color: #6366f1; background: rgba(99,102,241,0.18); color: #fff; }
    .qty-row { display: flex; align-items: center; gap: 12px; margin-bottom: 22px; }
    .qty-box { display: flex; align-items: center; background: #111827; border: 1px solid #334155; border-radius: 10px; }
    .qty-box button { background: none; border: none; color: #fff; width: 36px; height: 36px; cursor: pointer; font-size: 16px; }
    .qty-box span { width: 32px; text-align: center; font-weight: 600; }
    .buy-btn {
      width: 100%; background: linear-gradient(135deg, #6366f1, #0ea5e9); color: #fff;
      border: none; border-radius: 14px; padding: 15px; font-size: 16px; font-weight: 700; cursor: pointer;
    }
    .toast {
      position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
      background: #10b981; color: #022c22; padding: 10px 20px; border-radius: 999px;
      font-weight: 700; font-size: 13px; display: none;
    }
  </style>
</head>
<body>
  <header>
    <div class="brand">SONIC LAB</div>
    <button class="cart-btn" id="cartBtn">장바구니 (<span id="cartCount">0</span>)</button>
  </header>
  <main class="wrap">
    <div class="visual">
      <div class="emoji" id="prodIcon">🎧</div>
      <span class="badge" id="colorPreview">미드나잇 블랙</span>
    </div>
    <div class="info">
      <span class="badge">2026 신제품 · 무료배송</span>
      <h1>AERO PRO 노이즈 캔슬링 헤드폰</h1>
      <div class="price">₩329,000</div>
      <p class="desc">최대 45시간 재생 가능한 배터리와 스튜디오급 공간 음향을 지원합니다. 가벼운 메모리폼 이어패드로 장시간 착용에도 편안합니다.</p>
      <div class="label">색상 선택</div>
      <div class="chips" id="colorChips">
        <button class="chip active" data-color="미드나잇 블랙">미드나잇 블랙</button>
        <button class="chip" data-color="실버 프로스트">실버 프로스트</button>
        <button class="chip" data-color="딥 인디고">딥 인디고</button>
      </div>
      <div class="label">수량</div>
      <div class="qty-row">
        <div class="qty-box">
          <button id="minusBtn">−</button>
          <span id="qtyVal">1</span>
          <button id="plusBtn">+</button>
        </div>
        <span style="font-size:13px;color:#94a3b8" id="totalText">총 ₩329,000</span>
      </div>
      <button class="buy-btn" id="addCartBtn">장바구니에 담기</button>
    </div>
  </main>
  <div class="toast" id="toast">장바구니에 상품을 담았습니다!</div>
  <script>
    const unitPrice = 329000;
    let qty = 1;
    let selectedColor = '미드나잇 블랙';
    let cartTotal = 0;

    function updatePrice() {
      document.getElementById('qtyVal').textContent = String(qty);
      document.getElementById('totalText').textContent = '총 ₩' + (unitPrice * qty).toLocaleString('ko-KR');
    }

    document.querySelectorAll('#colorChips .chip').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#colorChips .chip').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedColor = btn.dataset.color;
        document.getElementById('colorPreview').textContent = selectedColor;
      });
    });

    document.getElementById('minusBtn').addEventListener('click', () => {
      if (qty > 1) { qty--; updatePrice(); }
    });
    document.getElementById('plusBtn').addEventListener('click', () => {
      qty++; updatePrice();
    });
    document.getElementById('addCartBtn').addEventListener('click', () => {
      cartTotal += qty;
      document.getElementById('cartCount').textContent = String(cartTotal);
      const toast = document.getElementById('toast');
      toast.textContent = selectedColor + ' ' + qty + '개를 장바구니에 담았습니다!';
      toast.style.display = 'block';
      setTimeout(() => { toast.style.display = 'none'; }, 2200);
    });
    document.getElementById('cartBtn').addEventListener('click', () => {
      alert('현재 장바구니에 ' + cartTotal + '개의 상품이 담겨 있습니다.');
    });
  <\/script>
</body>
</html>`}],_p=({messages:e,hasCode:t,isGenerating:n,aiSettings:r,onSubmitPrompt:l,onOpenSettings:o,onOpenTemplates:i})=>{const[s,a]=O.useState(""),f=O.useRef(null),g=Vi(r);O.useEffect(()=>{var v;(v=f.current)==null||v.scrollIntoView({behavior:"smooth"})},[e,n]);const h=v=>{v.preventDefault();const k=s.trim();!k||n||(l(k),a(""))},p=v=>{if(v.key==="Enter"&&!v.shiftKey){v.preventDefault();const k=s.trim();if(!k||n)return;l(k),a("")}};return u.jsxs("section",{className:"chat-panel",children:[u.jsxs("div",{className:"panel-subheader",children:[u.jsxs("div",{className:"subheader-title",children:[u.jsx(xp,{size:15,className:"text-indigo"}),u.jsx("span",{children:"프롬프트 & 채팅"})]}),u.jsx("span",{className:"subheader-hint",children:t?"후속 지시로 앱 수정 가능":"새 웹앱 생성 대기 중"})]}),!g&&u.jsxs("div",{className:"ai-notice-banner",children:[u.jsxs("div",{className:"ai-notice-top",children:[u.jsx(hc,{size:15,className:"text-amber"}),u.jsx("strong",{children:"AI가 아직 연결되지 않았습니다"})]}),u.jsxs("p",{children:["API 키 또는 MCP 서버를 연결하면 프롬프트로 앱을 생성할 수 있습니다. AI 연결 없이도 ",u.jsx("strong",{children:"내장 템플릿 6종"}),"을 바로 불러와 편집할 수 있어요."]}),u.jsxs("div",{className:"ai-notice-actions",children:[u.jsxs("button",{type:"button",className:"btn-xs btn-primary",onClick:o,children:[u.jsx(yc,{size:12}),u.jsx("span",{children:"AI 연결하기"})]}),u.jsxs("button",{type:"button",className:"btn-xs btn-secondary",onClick:i,children:[u.jsx(Zn,{size:12}),u.jsx("span",{children:"템플릿 둘러보기"})]})]})]}),u.jsxs("div",{className:"chat-messages",children:[e.length===0?u.jsxs("div",{className:"chat-empty",children:[u.jsx("div",{className:"chat-empty-icon",children:u.jsx(xc,{size:22})}),u.jsx("h3",{children:"어떤 웹앱을 만들어 볼까요?"}),u.jsx("p",{children:"원하는 화면과 기능을 자연어로 입력하면 단일 HTML 웹앱을 즉시 생성하고 오른쪽 미리보기에 띄워 드립니다."})]}):e.map(v=>u.jsxs("div",{className:`chat-bubble ${v.role==="user"?"bubble-user":v.isError?"bubble-error":"bubble-assistant"}`,children:[u.jsxs("div",{className:"bubble-meta",children:[u.jsx("span",{children:v.role==="user"?"나":v.isError?"오류 안내":"AI 빌더"}),u.jsx("span",{children:new Date(v.createdAt).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})})]}),u.jsx("div",{className:"bubble-body",children:v.content})]},v.id)),n&&u.jsxs("div",{className:"chat-bubble bubble-assistant bubble-loading",children:[u.jsx(sl,{size:15,className:"spin"}),u.jsx("span",{children:t?"기존 코드를 수정하여 다시 빌드하는 중...":"단일 HTML 웹앱 코드를 생성하는 중..."})]}),u.jsx("div",{ref:f})]}),u.jsxs("div",{className:"chat-footer",children:[u.jsx("div",{className:"prompt-chips",children:jp.map(v=>u.jsx("button",{type:"button",className:"prompt-chip",onClick:()=>a(v),disabled:n,children:v},v))}),u.jsxs("form",{className:"prompt-form",onSubmit:h,children:[u.jsx("textarea",{value:s,onChange:v=>a(v.target.value),onKeyDown:p,placeholder:t?"수정할 내용을 입력하세요 (예: 버튼을 빨간색으로 바꿔줘)":"만들고 싶은 웹앱을 설명해 주세요 (예: 쇼핑몰 상품 페이지 만들어줘)",rows:3,disabled:n}),u.jsxs("div",{className:"prompt-form-bar",children:[u.jsx("span",{className:"keyboard-tip",children:"Enter 전송 · Shift+Enter 줄바꿈"}),u.jsx("button",{type:"submit",className:"btn-send",disabled:!s.trim()||n,children:n?u.jsxs(u.Fragment,{children:[u.jsx(sl,{size:14,className:"spin"}),u.jsx("span",{children:"생성 중..."})]}):u.jsxs(u.Fragment,{children:[u.jsx(gp,{size:14}),u.jsx("span",{children:t?"수정하기":"앱 생성"})]})})]})]})]})]})},Pp=({code:e,isGenerating:t,onCodeChange:n,onOpenTemplates:r})=>{const[l,o]=O.useState("preview"),[i,s]=O.useState("desktop"),[a,f]=O.useState(!1),[g,h]=O.useState(0),p=async()=>{if(e)try{await navigator.clipboard.writeText(e),f(!0),setTimeout(()=>f(!1),1800)}catch{}};return u.jsxs("section",{className:"preview-panel",children:[u.jsxs("div",{className:"panel-subheader preview-toolbar",children:[u.jsxs("div",{className:"tab-group",children:[u.jsxs("button",{type:"button",className:`tab-btn ${l==="preview"?"active":""}`,onClick:()=>o("preview"),children:[u.jsx(cp,{size:14}),u.jsx("span",{children:"미리보기"})]}),u.jsxs("button",{type:"button",className:`tab-btn ${l==="code"?"active":""}`,onClick:()=>o("code"),children:[u.jsx(sp,{size:14}),u.jsx("span",{children:"코드 보기/편집"})]})]}),u.jsxs("div",{className:"toolbar-actions",children:[l==="preview"&&u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"device-toggle",children:[u.jsxs("button",{type:"button",className:`device-btn ${i==="desktop"?"active":""}`,onClick:()=>s("desktop"),title:"데스크톱 미리보기",children:[u.jsx(fp,{size:14}),u.jsx("span",{children:"데스크톱"})]}),u.jsxs("button",{type:"button",className:`device-btn ${i==="mobile"?"active":""}`,onClick:()=>s("mobile"),title:"모바일 미리보기",children:[u.jsx(yp,{size:14}),u.jsx("span",{children:"모바일"})]})]}),u.jsx("button",{type:"button",className:"btn-ghost btn-sm",onClick:()=>h(v=>v+1),title:"미리보기 새로고침",disabled:!e.trim(),children:u.jsx(hp,{size:14})})]}),l==="code"&&u.jsxs("button",{type:"button",className:"btn-ghost btn-sm",onClick:p,disabled:!e.trim(),children:[a?u.jsx(mc,{size:14,className:"text-emerald"}):u.jsx(ap,{size:14}),u.jsx("span",{children:a?"복사됨!":"코드 복사"})]})]})]}),u.jsxs("div",{className:"preview-body",children:[t&&u.jsxs("div",{className:"preview-loading-overlay",children:[u.jsx(sl,{size:28,className:"spin text-indigo"}),u.jsx("p",{children:"AI가 웹앱을 생성하고 있습니다..."})]}),l==="preview"?e.trim()?u.jsx("div",{className:`iframe-stage ${i==="mobile"?"stage-mobile":"stage-desktop"}`,children:u.jsxs("div",{className:`iframe-frame ${i==="mobile"?"frame-mobile":"frame-desktop"}`,children:[i==="mobile"&&u.jsx("div",{className:"mobile-notch",children:u.jsx("span",{className:"notch-pill"})}),u.jsx("iframe",{title:"앱 실시간 미리보기",srcDoc:e,sandbox:"allow-scripts allow-forms allow-modals allow-popups allow-same-origin",className:"preview-iframe"},g)]})}):u.jsxs("div",{className:"preview-empty",children:[u.jsx(Zn,{size:36,className:"text-slate"}),u.jsx("h3",{children:"아직 생성된 앱이 없습니다"}),u.jsx("p",{children:"왼쪽 채팅창에 프롬프트를 입력하거나 내장 템플릿 갤러리에서 예제를 불러와 바로 시작해 보세요."}),u.jsxs("button",{type:"button",className:"btn-primary-solid",onClick:r,children:[u.jsx(Zn,{size:15}),u.jsx("span",{children:"템플릿 갤러리 열기"})]})]}):u.jsx("div",{className:"code-editor-wrap",children:u.jsx("textarea",{className:"code-editor",value:e,onChange:v=>n(v.target.value),spellCheck:!1,placeholder:`<!DOCTYPE html>
<html lang="ko">
...
</html>`})})]})]})};function Ec(e){const t=e.trim();if(!t)throw new Error("AI 응답이 비어 있습니다.");const n=t.match(/```html\s*\n?([\s\S]*?)```/i);if(n&&n[1]){const s=n[1].trim();if(s.includes("<"))return Cr(s)}const r=t.match(/```\s*\n?([\s\S]*?)```/);if(r&&r[1]){const s=r[1].trim();if(s.includes("<"))return Cr(s)}const l=t.search(/<!doctype\s+html/i),o=l!==-1?l:t.search(/<html[\s>]/i),i=t.match(/<\/html>/i);if(o!==-1){const s=i&&i.index!==void 0?i.index+i[0].length:t.length;return Cr(t.slice(o,s).trim())}if(t.includes("<body")||t.includes("<div")||t.includes("<main"))return Cr(t);throw new Error("응답에서 유효한 HTML 코드를 찾을 수 없습니다. 프롬프트를 다시 시도해 주세요.")}function Cr(e){const t=e.toLowerCase();return t.includes("<!doctype html")||t.includes("<html")?e:`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>생성된 웹앱</title>
</head>
<body>
${e}
</body>
</html>`}const Cc=`당신은 숙련된 프론트엔드 웹앱 개발자입니다.
사용자의 요청에 맞는 완성도 높은 웹 애플리케이션을 단일 HTML 파일로 작성하세요.

[필수 출력 규칙]
1. 완전한 단일 HTML 파일만 출력하세요. 설명, 인사말, 주석 요약 없이 코드만 출력하세요.
2. <!DOCTYPE html>로 시작해서 </html>로 끝나는 완전한 HTML이어야 합니다.
3. CSS는 <style> 태그에, JavaScript는 <script> 태그에 인라인으로 작성하세요. (필요 시 신뢰할 수 있는 외부 CDN 사용 가능)
4. 반응형 디자인을 적용해 데스크톱과 모바일 모두에서 깔끔하게 보이도록 하세요.
5. 한국어 UI와 직관적인 인터랙션을 제공하세요.
6. 기존 코드가 함께 제공된 경우, 기존 기능과 디자인을 유지하면서 사용자의 수정 요청을 정확히 반영한 전체 HTML을 출력하세요.`;function Nc(e,t){return t.trim()?`아래 기존 HTML 코드를 사용자의 수정 요청에 맞게 수정해 주세요. 완전한 단일 HTML 파일만 출력하고, 설명 없이 코드만 출력하세요.

[수정 요청]
${e}

[기존 HTML 코드]
\`\`\`html
${t}
\`\`\``:`다음 설명에 맞는 웹앱을 만들어 주세요. 완전한 단일 HTML 파일만 출력하고, 설명 없이 코드만 출력하세요.

요청: ${e}`}async function Tp(e,t,n,r){return e.mode==="api"?Ip(e,t,n,r):Lp(e,t,n,r)}async function Ip(e,t,n,r){var v,k,w,S;const{baseUrl:l,model:o,apiKey:i}=e.api;if(!l.trim()||!o.trim()||!i.trim())throw new Error("API 설정(Base URL, 모델명, API 키)을 모두 입력해 주세요.");const s=`${l.replace(/\/+$/,"")}/chat/completions`,a=r.filter(d=>!d.isError&&(d.role==="user"||d.role==="assistant")).slice(-6).map(d=>({role:d.role,content:d.role==="assistant"?"(이전 단계에서 HTML 웹앱을 생성했습니다.)":d.content})),f=[{role:"system",content:Cc},...a,{role:"user",content:Nc(t,n)}];let g;try{g=await fetch(s,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i.trim()}`},body:JSON.stringify({model:o.trim(),messages:f,temperature:.4})})}catch(d){const c=d instanceof Error?d.message:"알 수 없는 네트워크 오류";throw new Error(`AI 서버에 연결할 수 없습니다. CORS 또는 네트워크 상태를 확인해 주세요. (${c})`)}if(!g.ok){let d=`HTTP ${g.status}`;try{const c=await g.json();(v=c.error)!=null&&v.message&&(d=c.error.message)}catch{}throw g.status===401?new Error(`API 키가 올바르지 않습니다. (401: ${d})`):g.status===429?new Error(`요청 한도를 초과했습니다. 잠시 후 다시 시도해 주세요. (429: ${d})`):new Error(`AI 요청에 실패했습니다: ${d}`)}const p=(S=(w=(k=(await g.json()).choices)==null?void 0:k[0])==null?void 0:w.message)==null?void 0:S.content;if(!p)throw new Error("AI 응답에 생성된 코드 내용이 없습니다.");return Ec(p)}async function rn(e,t,n,r,l,o){const i={"Content-Type":"application/json",Accept:"application/json, text/event-stream"};t.trim()&&(i.Authorization=`Bearer ${t.trim()}`),o&&(i["Mcp-Session-Id"]=o);const s=l===null?{jsonrpc:"2.0",method:n,params:r}:{jsonrpc:"2.0",id:l,method:n,params:r};let a;try{a=await fetch(e.trim(),{method:"POST",headers:i,body:JSON.stringify(s)})}catch(v){const k=v instanceof Error?v.message:"네트워크 오류";throw new Error(`MCP 서버에 연결할 수 없습니다. 주소와 CORS/네트워크 상태를 확인해 주세요. (${k})`)}if(!a.ok)throw new Error(`MCP 서버 응답 오류: HTTP ${a.status} ${a.statusText}`);const f=a.headers.get("Mcp-Session-Id")||o;if(l===null||a.status===202||a.status===204)return{result:null,sessionId:f};const g=a.headers.get("content-type")||"",h=await a.text();if(!h.trim())return{result:null,sessionId:f};let p=null;if(g.includes("text/event-stream")||h.includes("data:")){const v=h.split(`
`);for(let k=v.length-1;k>=0;k--){const w=v[k].trim();if(w.startsWith("data:")){const S=w.slice(5).trim();if(!S||S==="[DONE]")continue;try{const d=JSON.parse(S);if(d&&(d.result!==void 0||d.error!==void 0)){p=d;break}}catch{}}}}else p=JSON.parse(h);if(!p)throw new Error("MCP 서버 응답을 JSON-RPC 형식으로 해석할 수 없습니다.");if(p.error)throw new Error(`MCP JSON-RPC 오류 (${p.error.code??-1}): ${p.error.message??"알 수 없는 오류"}`);return{result:p.result,sessionId:f}}function jc(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){const t=e;if(Array.isArray(t.content)){const n=t.content.filter(r=>typeof r.text=="string").map(r=>r.text);if(n.length>0)return n.join(`
`)}return JSON.stringify(e)}return""}async function Lp(e,t,n,r){const{serverUrl:l,toolName:o,token:i}=e.mcp;if(!l.trim()||!o.trim())throw new Error("MCP 서버 주소와 도구 이름을 입력해 주세요.");const s=await rn(l,i,"initialize",{protocolVersion:"2024-11-05",capabilities:{},clientInfo:{name:"ai-app-builder",version:"1.0.0"}},1);try{await rn(l,i,"notifications/initialized",{},null,s.sessionId)}catch{}const a=r.filter(p=>!p.isError&&p.role==="user").slice(-4).map(p=>`- ${p.content}`).join(`
`),f=`${Cc}

${a?`[이전 대화 요약]
${a}

`:""}${Nc(t,n)}`,g=await rn(l,i,"tools/call",{name:o.trim(),arguments:{prompt:f,query:f}},2,s.sessionId),h=jc(g.result);if(!h.trim())throw new Error("MCP 도구 호출 응답이 비어 있습니다.");return Ec(h)}async function Mp(e){const{serverUrl:t,toolName:n,token:r}=e.mcp,l=[];if(!t.trim())return[{step:"initialize",label:"1. initialize",success:!1,detail:"MCP 서버 주소를 입력해 주세요."}];let o;try{o=(await rn(t,r,"initialize",{protocolVersion:"2024-11-05",capabilities:{},clientInfo:{name:"ai-app-builder-test",version:"1.0.0"}},1)).sessionId,l.push({step:"initialize",label:"1. initialize",success:!0,detail:o?"연결 성공 (세션 ID 발급됨)":"연결 성공"})}catch(i){return l.push({step:"initialize",label:"1. initialize",success:!1,detail:i instanceof Error?i.message:"초기화 실패"}),l}try{const s=(await rn(t,r,"tools/list",{},2,o)).result,a=((s==null?void 0:s.tools)??[]).map(g=>g.name).filter(g=>!!g),f=a.includes(n.trim());l.push({step:"tools/list",label:"2. tools/list",success:!0,detail:a.length>0?`도구 ${a.length}개 확인 (${a.slice(0,5).join(", ")}${f?` · '${n}' 포함`:""})`:"도구 목록 응답 수신 완료"})}catch(i){return l.push({step:"tools/list",label:"2. tools/list",success:!1,detail:i instanceof Error?i.message:"tools/list 호출 실패"}),l}try{const i=await rn(t,r,"tools/call",{name:n.trim()||"gemini_ask",arguments:{prompt:'연결 테스트입니다. "OK"만 짧게 답변해 주세요.',query:'연결 테스트입니다. "OK"만 짧게 답변해 주세요.'}},3,o),s=jc(i.result).trim();l.push({step:"tools/call",label:"3. tools/call",success:!0,detail:s?`도구 호출 성공: "${s.slice(0,60)}${s.length>60?"...":""}"`:"도구 호출 성공"})}catch(i){l.push({step:"tools/call",label:"3. tools/call",success:!1,detail:i instanceof Error?i.message:"tools/call 호출 실패"})}return l}const bp=({isOpen:e,settings:t,onSave:n,onClose:r})=>{const[l,o]=O.useState(t),[i,s]=O.useState(!1),[a,f]=O.useState(null);if(!e)return null;const g=p=>{p.preventDefault(),n(l),r()},h=async()=>{s(!0),f(null);const p=await Mp(l);f(p),s(!1)};return u.jsx("div",{className:"modal-backdrop",onClick:r,children:u.jsxs("div",{className:"modal-card modal-lg",onClick:p=>p.stopPropagation(),children:[u.jsxs("div",{className:"modal-header",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"AI 연결 설정"}),u.jsx("p",{className:"modal-subtitle",children:"모든 키와 토큰은 브라우저의 localStorage에만 저장되며 코드에 하드코딩되지 않습니다."})]}),u.jsx("button",{type:"button",className:"icon-close",onClick:r,children:u.jsx(Hi,{size:18})})]}),u.jsxs("form",{onSubmit:g,className:"modal-body",children:[u.jsxs("div",{className:"mode-tabs",children:[u.jsxs("button",{type:"button",className:`mode-tab ${l.mode==="api"?"active":""}`,onClick:()=>o({...l,mode:"api"}),children:[u.jsx(dp,{size:15}),u.jsx("span",{children:"API 키 방식 (OpenAI 호환)"})]}),u.jsxs("button",{type:"button",className:`mode-tab ${l.mode==="mcp"?"active":""}`,onClick:()=>o({...l,mode:"mcp"}),children:[u.jsx(vp,{size:15}),u.jsx("span",{children:"MCP 서버 방식"})]})]}),l.mode==="api"?u.jsxs("div",{className:"form-stack",children:[u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"baseUrl",children:"Base URL"}),u.jsx("input",{id:"baseUrl",type:"url",value:l.api.baseUrl,onChange:p=>o({...l,api:{...l.api,baseUrl:p.target.value}}),placeholder:"https://api.openai.com/v1",required:!0}),u.jsxs("span",{className:"field-hint",children:["요청 엔드포인트: ",l.api.baseUrl.replace(/\/+$/,""),"/chat/completions"]})]}),u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"modelName",children:"모델명"}),u.jsx("input",{id:"modelName",type:"text",value:l.api.model,onChange:p=>o({...l,api:{...l.api,model:p.target.value}}),placeholder:"gpt-4o-mini",required:!0})]}),u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"apiKey",children:"API 키"}),u.jsx("input",{id:"apiKey",type:"password",value:l.api.apiKey,onChange:p=>o({...l,api:{...l.api,apiKey:p.target.value}}),placeholder:"sk-...",autoComplete:"off"})]})]}):u.jsxs("div",{className:"form-stack",children:[u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"mcpUrl",children:"MCP 서버 주소"}),u.jsx("input",{id:"mcpUrl",type:"url",value:l.mcp.serverUrl,onChange:p=>o({...l,mcp:{...l.mcp,serverUrl:p.target.value}}),placeholder:"https://desktop-lo1fjds.taildfd6e2.ts.net/mcp",required:!0})]}),u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"mcpTool",children:"도구 이름"}),u.jsx("input",{id:"mcpTool",type:"text",value:l.mcp.toolName,onChange:p=>o({...l,mcp:{...l.mcp,toolName:p.target.value}}),placeholder:"gemini_ask",required:!0})]}),u.jsxs("div",{className:"form-field",children:[u.jsx("label",{htmlFor:"mcpToken",children:"인증 토큰 (선택)"}),u.jsx("input",{id:"mcpToken",type:"password",value:l.mcp.token,onChange:p=>o({...l,mcp:{...l.mcp,token:p.target.value}}),placeholder:"Bearer 토큰이 필요한 경우에만 입력",autoComplete:"off"})]}),u.jsxs("div",{className:"mcp-test-box",children:[u.jsxs("div",{className:"mcp-test-header",children:[u.jsx("span",{children:"JSON-RPC 연결 테스트 (initialize → tools/list → tools/call)"}),u.jsx("button",{type:"button",className:"btn-xs btn-secondary",onClick:h,disabled:i,children:i?u.jsxs(u.Fragment,{children:[u.jsx(sl,{size:12,className:"spin"}),u.jsx("span",{children:"테스트 중..."})]}):u.jsxs(u.Fragment,{children:[u.jsx(mp,{size:12}),u.jsx("span",{children:"연결 테스트"})]})})]}),a&&u.jsx("ul",{className:"mcp-test-list",children:a.map(p=>u.jsxs("li",{className:p.success?"ok":"fail",children:[p.success?u.jsx(ip,{size:14,className:"text-emerald"}):u.jsx(hc,{size:14,className:"text-rose"}),u.jsxs("div",{children:[u.jsx("strong",{children:p.label}),u.jsx("span",{children:p.detail})]})]},p.step))})]})]}),u.jsxs("div",{className:"modal-footer",children:[u.jsx("button",{type:"button",className:"btn-ghost",onClick:r,children:"취소"}),u.jsx("button",{type:"submit",className:"btn-primary-solid",children:"설정 저장"})]})]})]})})},Op=({isOpen:e,onSelectTemplate:t,onClose:n})=>e?u.jsx("div",{className:"modal-backdrop",onClick:n,children:u.jsxs("div",{className:"modal-card modal-xl",onClick:r=>r.stopPropagation(),children:[u.jsxs("div",{className:"modal-header",children:[u.jsxs("div",{children:[u.jsxs("h2",{children:[u.jsx(Zn,{size:18,className:"inline-icon text-indigo"})," 내장 템플릿 갤러리"]}),u.jsx("p",{className:"modal-subtitle",children:"AI 연결 없이도 클릭 한 번으로 완성된 웹앱을 불러와 미리보기·코드 편집을 진행할 수 있습니다."})]}),u.jsx("button",{type:"button",className:"icon-close",onClick:n,children:u.jsx(Hi,{size:18})})]}),u.jsx("div",{className:"modal-body",children:u.jsx("div",{className:"template-grid",children:zp.map(r=>u.jsxs("div",{className:"template-card",children:[u.jsxs("div",{className:"template-card-top",children:[u.jsx("span",{className:"template-badge",children:r.category}),u.jsx("h3",{children:r.name}),u.jsx("p",{children:r.description})]}),u.jsxs("button",{type:"button",className:"btn-template-load",onClick:()=>{t(r),n()},children:[u.jsx("span",{children:"불러와서 편집하기"}),u.jsx(op,{size:14})]})]},r.id))})})]})}):null,Rp=({isOpen:e,projects:t,activeProjectId:n,onSelectProject:r,onCreateProject:l,onRenameProject:o,onDeleteProject:i,onClose:s})=>{const[a,f]=O.useState(null),[g,h]=O.useState(""),[p,v]=O.useState(null);if(!e)return null;const k=S=>{f(S.id),h(S.name)},w=S=>{const d=g.trim();d&&o(S,d),f(null)};return u.jsx("div",{className:"modal-backdrop",onClick:s,children:u.jsxs("div",{className:"modal-card modal-lg",onClick:S=>S.stopPropagation(),children:[u.jsxs("div",{className:"modal-header",children:[u.jsxs("div",{children:[u.jsxs("h2",{children:[u.jsx(gc,{size:18,className:"inline-icon text-indigo"})," 내 프로젝트 목록"]}),u.jsx("p",{className:"modal-subtitle",children:"모든 프로젝트는 브라우저 localStorage에 자동 저장됩니다."})]}),u.jsx("button",{type:"button",className:"icon-close",onClick:s,children:u.jsx(Hi,{size:18})})]}),u.jsxs("div",{className:"modal-body",children:[u.jsxs("div",{className:"project-list-top",children:[u.jsxs("span",{className:"project-count",children:["총 ",t.length,"개 프로젝트"]}),u.jsxs("button",{type:"button",className:"btn-xs btn-primary",onClick:()=>{l(),s()},children:[u.jsx(vc,{size:13}),u.jsx("span",{children:"새 프로젝트"})]})]}),u.jsx("div",{className:"project-list",children:t.map(S=>{const d=S.id===n,c=a===S.id,m=p===S.id;return u.jsxs("div",{className:`project-row ${d?"active":""}`,children:[u.jsx("div",{className:"project-row-main",onClick:()=>{!c&&!m&&(r(S.id),s())},children:c?u.jsxs("div",{className:"rename-inline",onClick:y=>y.stopPropagation(),children:[u.jsx("input",{type:"text",value:g,onChange:y=>h(y.target.value),onKeyDown:y=>{y.key==="Enter"&&w(S.id),y.key==="Escape"&&f(null)},autoFocus:!0}),u.jsx("button",{type:"button",className:"btn-xs btn-primary",onClick:()=>w(S.id),children:u.jsx(mc,{size:12})})]}):u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"project-row-title",children:[u.jsx("span",{children:S.name}),d&&u.jsx("span",{className:"active-badge",children:"현재 열림"})]}),u.jsxs("div",{className:"project-row-meta",children:[u.jsxs("span",{children:["수정: ",new Date(S.updatedAt).toLocaleString("ko-KR")]}),u.jsx("span",{children:"·"}),u.jsx("span",{children:S.code.trim()?"코드 있음":"빈 프로젝트"})]})]})}),u.jsx("div",{className:"project-row-actions",children:m?u.jsxs("div",{className:"confirm-delete-group",children:[u.jsx("span",{className:"confirm-text",children:"삭제할까요?"}),u.jsx("button",{type:"button",className:"btn-xs btn-danger",onClick:()=>{i(S.id),v(null)},children:"확인"}),u.jsx("button",{type:"button",className:"btn-xs btn-secondary",onClick:()=>v(null),children:"취소"})]}):u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:"btn-icon-sm",title:"이름 변경",onClick:()=>k(S),children:u.jsx(pp,{size:13})}),u.jsx("button",{type:"button",className:"btn-icon-sm btn-danger-hover",title:"프로젝트 삭제",onClick:()=>v(S.id),children:u.jsx(kc,{size:13})})]})})]},S.id)})})]})]})})};function Zl(e=1){const t=new Date().toISOString();return{id:`proj_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,name:`새 웹앱 ${e}`,prompt:"",code:"",messages:[],createdAt:t,updatedAt:t}}const Dp=()=>{const[e,t]=O.useState(()=>{const E=ea();return E.length>0?E:[Zl(1)]}),[n,r]=O.useState(()=>{var D;const E=wp(),M=ea();return E&&M.some(A=>A.id===E)?E:((D=M[0])==null?void 0:D.id)??""}),[l,o]=O.useState(()=>Ep()),[i,s]=O.useState(!1),[a,f]=O.useState(!1),[g,h]=O.useState(!1),[p,v]=O.useState(!1),[k,w]=O.useState(!1),S=e.find(E=>E.id===n)??e[0];O.useEffect(()=>{kp(e)},[e]),O.useEffect(()=>{S&&Sp(S.id)},[S]);const d=(E,M)=>{t(D=>D.map(A=>A.id===E?M(A):A))},c=()=>{const E=Zl(e.length+1);t(M=>[E,...M]),r(E.id)},m=E=>{t(M=>{const D=M.filter(A=>A.id!==E);if(D.length===0){const A=Zl(1);return r(A.id),[A]}return E===S.id&&r(D[0].id),D})},y=(E,M)=>{d(E,D=>({...D,name:M,updatedAt:new Date().toISOString()}))},N=E=>{const M=new Date().toISOString(),D={id:`msg_${Date.now()}`,role:"assistant",content:`템플릿 '${E.name}'을(를) 불러왔습니다. 오른쪽에서 바로 미리보거나 코드를 수정할 수 있습니다.`,createdAt:M};d(S.id,A=>({...A,name:A.code.trim()?A.name:E.name,prompt:E.prompt,code:E.code,messages:[...A.messages,D],updatedAt:M}))},z=async E=>{const M=S.id,D=new Date().toISOString(),A={id:`msg_${Date.now()}_u`,role:"user",content:E,createdAt:D},Nl=!S.code.trim()&&S.messages.length===0&&S.name.startsWith("새 웹앱")?E.slice(0,22)+(E.length>22?"...":""):S.name;if(d(M,xe=>({...xe,name:Nl,prompt:E,messages:[...xe.messages,A],updatedAt:D})),!Vi(l)){const xe={id:`msg_${Date.now()}_err`,role:"assistant",content:"AI가 연결되어 있지 않습니다. 오른쪽 상단의 [AI 연결 설정]에서 API 키 또는 MCP 서버를 설정하거나, [템플릿 갤러리]에서 내장 예제를 불러와 보세요.",createdAt:new Date().toISOString(),isError:!0};d(M,Ae=>({...Ae,messages:[...Ae.messages,xe],updatedAt:new Date().toISOString()}));return}s(!0);try{const xe=await Tp(l,E,S.code,S.messages),Ae={id:`msg_${Date.now()}_a`,role:"assistant",content:S.code.trim()?"요청하신 수정 사항을 반영해 코드를 업데이트했습니다. 오른쪽 미리보기에서 확인해 보세요.":"웹앱 생성이 완료되었습니다! 오른쪽 미리보기에서 바로 동작을 테스트하거나 후속 지시로 수정할 수 있습니다.",createdAt:new Date().toISOString()};d(M,C=>({...C,code:xe,messages:[...C.messages,Ae],updatedAt:new Date().toISOString()}))}catch(xe){const Ae=xe instanceof Error?xe.message:"알 수 없는 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.",C={id:`msg_${Date.now()}_e`,role:"assistant",content:Ae,createdAt:new Date().toISOString(),isError:!0};d(M,T=>({...T,messages:[...T.messages,C],updatedAt:new Date().toISOString()}))}finally{s(!1)}},_=E=>{d(S.id,M=>({...M,code:E,updatedAt:new Date().toISOString()}))},P=()=>{if(!S.code.trim())return;const E=new Blob([S.code],{type:"text/html;charset=utf-8"}),M=URL.createObjectURL(E),D=document.createElement("a"),A=S.name.replace(/[\\/:*?"<>|]/g,"_").trim()||"webapp";D.href=M,D.download=`${A}.html`,document.body.appendChild(D),D.click(),document.body.removeChild(D),URL.revokeObjectURL(M)},V=E=>{o(E),Cp(E)};return u.jsxs("div",{className:"app-shell",children:[u.jsx(Np,{activeProject:S,aiSettings:l,onNewProject:c,onOpenProjects:()=>v(!0),onOpenTemplates:()=>h(!0),onOpenSettings:()=>f(!0),onDownloadHtml:P,onDeleteCurrentProject:()=>w(!0)}),u.jsxs("main",{className:"workspace-split",children:[u.jsx(_p,{messages:S.messages,hasCode:!!S.code.trim(),isGenerating:i,aiSettings:l,onSubmitPrompt:z,onOpenSettings:()=>f(!0),onOpenTemplates:()=>h(!0)}),u.jsx(Pp,{code:S.code,isGenerating:i,onCodeChange:_,onOpenTemplates:()=>h(!0)})]}),u.jsx(bp,{isOpen:a,settings:l,onSave:V,onClose:()=>f(!1)}),u.jsx(Op,{isOpen:g,onSelectTemplate:N,onClose:()=>h(!1)}),u.jsx(Rp,{isOpen:p,projects:e,activeProjectId:S.id,onSelectProject:E=>r(E),onCreateProject:c,onRenameProject:y,onDeleteProject:m,onClose:()=>v(!1)}),k&&u.jsx("div",{className:"modal-backdrop",onClick:()=>w(!1),children:u.jsxs("div",{className:"modal-card modal-sm",onClick:E=>E.stopPropagation(),children:[u.jsx("div",{className:"modal-header",children:u.jsx("h2",{children:"프로젝트 삭제"})}),u.jsxs("div",{className:"modal-body",children:[u.jsxs("p",{className:"confirm-message",children:[u.jsxs("strong",{children:["'",S.name,"'"]})," 프로젝트를 정말 삭제할까요? 삭제한 프로젝트와 대화 기록은 복구할 수 없습니다."]}),u.jsxs("div",{className:"modal-footer",children:[u.jsx("button",{type:"button",className:"btn-ghost",onClick:()=>w(!1),children:"취소"}),u.jsx("button",{type:"button",className:"btn-danger-solid",onClick:()=>{m(S.id),w(!1)},children:"삭제하기"})]})]})]})})]})};"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(()=>{})});eo.createRoot(document.getElementById("root")).render(u.jsx(Hc.StrictMode,{children:u.jsx(Dp,{})}));
