(()=>{var ai=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var k1=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};function wr(t){return Ra.find(e=>e.id===t)||Ra[0]}function Dp(t){return Ra.find(e=>e.slot===t)||null}var Ra,Lp,Ia=ai(()=>{Ra=[{id:"optic-blast",slot:1,shortcut:"Alt+Shift+1",name:"Optic Blast",gesture:"Two fingers near temple",accent:"#ff2a3c",icon:"\u26A1",implemented:!0,description:"3D ruby quartz visor locks to your head pose, fires a volumetric GLSL laser along your gaze, shakes the frame, and vanishes you into the clean background."},{id:"sorcerer-portal",slot:2,shortcut:"Alt+Shift+2",name:"Sorcerer's Portal",gesture:"Circular index-finger spin",accent:"#ff8c1a",icon:"\u{1F300}",implemented:!0,description:"Spinning sparks open a glowing fiery ring portal, revealing a cosmic sanctum backdrop before pulling you out of frame into your clean room."},{id:"steel-mask",slot:3,shortcut:"Alt+Shift+3",name:"Forged Steel Mask",gesture:"Coming soon",accent:"#2ee68a",icon:"\u{1F6E1}\uFE0F",implemented:!1,description:"Metallic 3D mask with emerald fire ring."},{id:"teleport-fade",slot:4,shortcut:"Alt+Shift+4",name:"Teleport Fade",gesture:"Coming soon",accent:"#60a5fa",icon:"\u{1F4A8}",implemented:!1,description:"Chromatic smoke-puff teleport vanish."},{id:"claw-slashes",slot:5,shortcut:"Alt+Shift+5",name:"Claw Slashes",gesture:"Coming soon",accent:"#e2e8f0",icon:"\u2694\uFE0F",implemented:!1,description:"Three metallic claws slash across the lens."},{id:"bifrost-beam",slot:6,shortcut:"Alt+Shift+6",name:"Bifrost Beam",gesture:"Coming soon",accent:"#a855f7",icon:"\u{1F308}",implemented:!1,description:"Rainbow prismatic beam sweeps upward."},{id:"snap-ash",slot:7,shortcut:"Alt+Shift+7",name:"Snap to Ash",gesture:"Coming soon",accent:"#f59e0b",icon:"\u2728",implemented:!1,description:"Finger snap disintegrates your silhouette into ash."},{id:"gold-rings",slot:8,shortcut:"Alt+Shift+8",name:"Gold Rings",gesture:"Coming soon",accent:"#facc15",icon:"\u{1F4AB}",implemented:!1,description:"Orbiting mystic golden energy rings."}],Lp="optic-blast"});function e0(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Nr,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function xt(t,e){t=t.split(".");for(var n,i=Nr;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function $s(){throw Error("Invalid UTF8")}function Np(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}function t0(t){if(V1)t=(z1||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function Up(){var t=Nr.navigator;return t&&(t=t.userAgent)?t:""}function Il(t){return Il[" "](t),t}function W1(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),d=Ua[h];if(d!=null)return d;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}i0();for(var l=0;;){let c=o(-1),h=o(0),d=o(64),u=o(64);if(u===64&&c===-1)break;a(c<<2|h>>4),d!=64&&(a(h<<4&240|d>>2),u!=64&&a(d<<6&192|u))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function i0(){if(!Ua){Ua={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));n0[n]=i;for(let s=0;s<i.length;s++){let r=i[s];Ua[r]===void 0&&(Ua[r]=s)}}}}function q1(t){return $1[t]||""}function r0(t){if(!s0)return W1(t);t=Op.test(t)?t.replace(Op,q1):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function Hu(t){return X1&&t!=null&&t instanceof Uint8Array}function Wu(t){a0(Fr);var e=t.h;return(e=e==null||Hu(e)?e:typeof e=="string"?r0(e):null)==null?e:t.h=e}function tr(){return Y1||=new Ai(null,Fr)}function a0(t){if(t!==Fr)throw Error("illegal external caller")}function o0(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function Va(t){return o0(t=Error(t),"warning"),t}function Ur(t,e){if(t!=null){var n=K1??={},i=n[t]||0;i>=e||(n[t]=i+1,o0(t=Error(),"incident"),(function(s){Nr.setTimeout(()=>{throw s},0)})(t))}}function rr(){return typeof BigInt=="function"}function is(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}function qa(t,e){Hr||Ee in t||h0(t,c0),t[Ee]|=e}function Vt(t,e){Hr||Ee in t||h0(t,c0),t[Ee]=e}function Wr(t){return qa(t,34),t}function Ha(t){return qa(t,8192),t}function Xu(t,e){return 2&e&&(t|=2),1|t}function Or(t){return t!=null&&t[l0]===u0}function pn(t,e){return e===void 0?t.j!==nr&&!!(2&t.B[Ee]):!!(2&e)&&t.j!==nr}function Pl(t,e){if(t!=null){if(typeof t=="string")t=t?new Ai(t,Fr):tr();else if(!(t instanceof Ai))if(Hu(t))t=t.length?new Ai(new Uint8Array(t),Fr):tr();else{if(!e)throw Error();t=void 0}}return t}function d0(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}function ws(t){return 128&t?ex:void 0}function Ll(t){return t.Na=!0,t}function Pt(t){var e=t;if(zp(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(tx(e)&&!Number.isSafeInteger(e))throw Error(String(e));return Dl?BigInt(t):t=nx(t)?t?"1":"0":zp(t)?t.trim()||"0":String(t)}function Gp(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}function ar(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?qu(s,t,e,n):e.call(n,s,t)}function $u(t){var e=f0||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function p0(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:ir(t,e)}function lx(t,e){return Pt(rr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):ir(t,e))}function cx(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=p0(t,e))=="number"?n?-t:t:n?"-"+t:t}function m0(t,e){return rr()?Pt(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):Pt(Nl(t,e))}function ir(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else rr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+Vp(n)+Vp(t));return n}function Vp(t){return t=String(t),"0000000".slice(t.length)+t}function Nl(t,e){return 2147483648&e?rr()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+qu(t,e,ir):ir(t,e)}function or(t,e,n){if(t.length<16)return ar(Number(t),e,n);if(rr())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?qu(s,r,e,n):e.call(n,s,r)}function qu(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function oi(t){return Array.prototype.slice.call(t)}function g0(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}function yu(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Dn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function cl(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function Xr(t){switch(typeof t){case"bigint":return!0;case"number":return Ya(t);case"string":return ux.test(t);default:return!1}}function es(t){if(t!=null){if(!Ya(t))throw Va("enum");t|=0}return t}function lr(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Ya(t)?0|t:void 0}function _0(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Ya(t)?t>>>0:void 0}function v0(t,e){if(e??=1024,!Xr(t))throw Va("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return hl(t);case"bigint":return String(Ks(64,t));default:return Su(t)}case 1024:switch(n){case"string":return M0(t);case"bigint":return Pt(Ks(64,t));default:return Pt(li(t)?t:Su(t))}case 0:switch(n){case"string":return hl(t);case"bigint":return Pt(Ks(64,t));default:return Yu(t)}default:return g0(e)}}function cu(t){return t==null?t:v0(t)}function x0(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function y0(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function Yu(t){return t=Es(t),li(t)?t:ar(t,cx)}function S0(t){return(t=Es(t))>=0&&li(t)?t:ar(t,p0)}function Su(t){return t=Es(t),li(t)?String(t):ar(t,Nl)}function Hp(t){return(t=Es(t))>=0&&li(t)?String(t):ar(t,ir)}function hl(t){var e=Es(Number(t));return li(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),y0(t)?t:or(t,Nl))}function M0(t){var e=Es(Number(t));return li(e)?Pt(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),rr()?Pt(Ks(64,BigInt(t))):Pt(y0(t)?t:or(t,Nl)))}function Mu(t){var e=Es(Number(t));return li(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),x0(t)?t:or(t,ir))}function ul(t){var e=typeof t;return t==null?t:e==="bigint"?Pt(Ks(64,t)):Xr(t)?e==="string"?M0(t):Pt(li(t)?t:Su(t)):void 0}function Ku(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return Pt(Ks(64,t));if(Xr(t)){if(e==="string")return hl(t);if(e==="number")return Yu(t)}}function b0(t){if(t==null||typeof t=="string"||t instanceof Ai)return t}function w0(t){if(typeof t!="string")throw Error();return t}function Zi(t){if(t!=null&&typeof t!="string")throw Error();return t}function nn(t){return t==null||typeof t=="string"?t:void 0}function ju(t,e,n,i){return Or(t)?t:Array.isArray(t)?((i=(n=0|t[Ee])|32&i|2&i)!==n&&Vt(t,i),new e(t)):(n?2&i?((t=e[Bp])||(Wr((t=new e).B),t=e[Bp]=t),e=t):e=new e:e=void 0,e)}function dx(t,e,n){return e?v0(t,1024):ul(t)??(n?hx:void 0)}function fx(t){return t}function Wp(t){return t}function hu(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}function vx(t,e,n,i,s,r){return t=ju(t,i,n,r),s&&(t=Ju(t)),t}function xx(t){return[t,this.get(t)]}function Xp(){return _x||=new ts(Wr([]),void 0,void 0,void 0,px)}function Fl(t){return Ti?t[Ti]:void 0}function dl(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}function bx(t,e){e<100||Ur(J1,1)}function Ul(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=Ti;!s&&Hr&&a&&(r=t[a])&&dl(r,bx),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var d=o&&t[o-1];d!=null&&typeof d=="object"&&d.constructor===Object?r=--o:d=void 0,!c||128&e||s||(l=!0,r=(yx??fx)(r-h,h,t,d,void 0)+h)}e=void 0;for(var u=0;u<o;u++){let f=t[u];if(f!=null&&(f=n(f,i))!=null)if(c&&u>=r){let _=u-h;(e??={})[_]=f}else a[u]=f}if(d)for(let f in d){if((o=d[f])==null||(o=n(o,i))==null)continue;let _;u=+f,c&&!Number.isNaN(u)&&(_=u+h)<r?a[_]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=Ti)&&(t=Fl(t))&&t instanceof bu&&(a[n]=(function(f){var _=new bu;return dl(f,(y,g,p)=>{_[g]=oi(p)}),_.h=f.h,_})(t)),a}function wx(t){return t[0]=Wa(t[0]),t[1]=Wa(t[1]),t}function Wa(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return xu(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ee];return t.length===0&&1&e?void 0:Ul(t,e,Wa)}if(Or(t))return E0(t);if(t instanceof Ai){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(s0){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),i0(),n=n0[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof ts?t=t.size!==0?t.da(wx):void 0:void 0}return t}function E0(t){return Ul(t=t.B,0|t[Ee],Wa)}function js(t,e){return A0(t,e[0],e[1])}function A0(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Ee],Fp&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(Fp)throw Error("carr");Ur(Q1,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Vt(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return Vt(t,64|s|i),t}function Ex(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ee];return t.length===0&&1&n?void 0:$p(t,n,e)}if(Or(t))return qp(t);if(t instanceof ts){if(2&(e=t.N))return t;if(!t.size)return;if(n=Wr(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:Or(s)?qp(s):Array.isArray(s)?$p(s,0|s[Ee],!!(32&e)):void 0,i[1]=s}return n}return t instanceof Ai?t:void 0}function $p(t,e,n){return 2&e||(!n||4096&e||16&e?t=$r(t,e,!1,n&&!(16&e)):(qa(t,34),4&e&&Object.freeze(t))),t}function Zu(t,e,n){return t=new t.constructor(e),n&&(t.j=nr),t.o=nr,t}function qp(t){var e=t.B,n=0|e[Ee];return pn(t,n)?t:Qu(t,e,n)?Zu(t,e):$r(e,n)}function T0(t){var e=t.B,n=0|e[Ee];return Qu(t,e,n)?Zu(t,e,!0):new t.constructor($r(e,n,!1))}function $r(t,e,n,i){return i??=!!(34&e),t=Ul(t,e,Ex,i),i=32,n&&(i|=2),Vt(t,e=16769217&e|i),t}function Ju(t){var e=t.B,n=0|e[Ee];return pn(t,n)?Qu(t,e,n)?Zu(t,e,!0):new t.constructor($r(e,n,!1)):t}function qr(t){if(t.j!==nr)return!1;var e=t.B;return qa(e=$r(e,0|e[Ee]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function cr(t){if(!qr(t)&&pn(t,0|t.B[Ee]))throw Error()}function As(t,e){e===void 0&&(e=0|t[Ee]),32&e&&!(4096&e)&&Vt(t,4096|e)}function Qu(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Vt(e,2|n),t.j=nr,!0)}function At(t,e,n,i){if((e=Ci(t.B,e,void 0,i))!==null||n&&t.o!==nr)return e}function Ci(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function He(t,e,n,i){cr(t);var s=t.B;return Gt(s,0|s[Ee],e,n,i),t}function Gt(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ee])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function R0(t,e){return Or(t=Ci(t.B,e))||Array.isArray(t)}function I0(t,e,n){return R0(t,e=N0(t,n)===e?e:-1)}function qs(t,e,n,i,s){var r=t.B,a=0|r[Ee];i=i&&i!==4?i!==1&&(t?pn(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&qr(t)&&(a=0|(r=t.B)[Ee]);var o=(t=ed(r,e))===bs?7:0|t[Ee],l=Xu(o,a),c=!(4&l);if(c){let h=0,d=0;for(;h<t.length;h++){let u=n(t[h]);u!=null&&(t[d++]=u)}d<h&&(t.length=d),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(Vt(t,l),2&l&&Object.freeze(t)),P0(t,l,r,a,e,i,c,s)}function P0(t,e,n,i,s,r,a,o){var l=e,c=Br(e);return c&&r===2&&(t=oi(t),l=0,e=Zs(e,i),i=Gt(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Vt(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&Vt(t,e))),2&e||!(4096&e||16&e)||As(n,i),t}function ed(t,e,n){return t=Ci(t,e,n),Array.isArray(t)?t:bs}function Br(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function L0(t){return Pl(t,!0)}function D0(t){t=oi(t);for(let e=0;e<t.length;e++){let n=t[e]=oi(t[e]);Array.isArray(n[1])&&(n[1]=Wr(n[1]))}return Ha(t)}function Rr(t,e,n,i){cr(t),Gt(t=t.B,0|t[Ee],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ts(t,e,n){if(2&e)throw Error();var i=ws(e),s=ed(t,n,i),r=s===bs?7:0|s[Ee],a=Xu(r,e);return(2&a||Br(a)||16&a)&&(a===r||Br(a)||Vt(s,a),s=oi(s),r=0,a=Zs(a,e),Gt(t,e,n,s,i)),(a&=-1549)!==r&&Vt(s,a),s}function N0(t,e){return nd(td(t=t.B),t,void 0,e)}function td(t){if(Hr)return t[Pa]??(t[Pa]=new Map);if(Pa in t)return t[Pa];var e=new Map;return Object.defineProperty(t,Pa,{value:e}),e}function F0(t,e,n,i,s){var r=td(t),a=nd(r,t,e,n,s);return a!==i&&(a&&(e=Gt(t,e,a,void 0,s)),r.set(n,i)),e}function nd(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Ci(e,o,s)!=null&&(r!==0&&(n=Gt(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function id(t,e,n){var i=0|t[Ee],s=ws(i),r=Ci(t,n,s);if(Or(r)){if(!pn(r))return qr(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Wr(a));if(a){let o=0|a[Ee];2&o&&(a=$r(a,o))}return(a=js(a,e))!==r&&Gt(t,i,n,a,s),a}function Ax(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Ci(a,o,l,c)})(t,i,s,a=>{var o=ju(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!pn(i)&&As(t,e),i}function ct(t,e,n,i){var s=t.B,r=0|s[Ee];if((e=Ax(s,r,e,n,i))==null)return e;if(!pn(t,r=0|s[Ee])){let a=Ju(e);a!==e&&(qr(t)&&(r=0|(s=t.B)[Ee]),As(s,r=Gt(s,r,n,e=a,i)))}return e}function U0(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?pn(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?pn(t,n):2&n);(r===2||l)&&t&&qr(t)&&(n=0|(e=t.B)[Ee]);var c=(t=ed(e,s))===bs?7:0|t[Ee],h=Xu(c,n);if(o=!(4&h)){var d=t,u=n;let f=!!(2&h);f&&(u|=2);let _=!f,y=!0,g=0,p=0;for(;g<d.length;g++){let b=ju(d[g],i,!1,u);if(b instanceof i){if(!f){let T=pn(b);_&&=!T,y&&=T}d[p++]=b}}p<g&&(d.length=p),h|=4,h=y?-4097&h:4096|h,h=_?8|h:-9&h}if(h!==c&&(Vt(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Br(h)&&(t=oi(t),h=Zs(h,n),n=Gt(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(d=i[c])!==(h=Ju(d))&&(i[c]=h);l|=8,Vt(t,h=l=i.length?4096|l:-4097&l)}return P0(t,h,e,n,s,r,o,a)}function hr(t,e,n){var i=t.B;return U0(t,i,0|i[Ee],e,n,void 0,!1,!0)}function O0(t){return t==null&&(t=void 0),t}function Le(t,e,n,i,s){return He(t,n,i=O0(i),s),i&&!pn(i)&&As(t.B),t}function Ji(t,e,n,i){e:{var s=i=O0(i);cr(t);let r=t.B,a=0|r[Ee];if(s==null){let o=td(r);if(nd(o,r,a,n)!==e)break e;o.set(n,0)}else a=F0(r,a,n,e);Gt(r,a,e,s)}return i&&!pn(i)&&As(t.B),t}function wu(t,e,n){cr(t);var i=t.B,s=0|i[Ee];if(n==null)Gt(i,s,e);else{var r=n===bs?7:0|n[Ee],a=r,o=Br(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let u=0;u<n.length;u++){var d=n[u];o||(d=pn(d),c&&=!d,h&&=d)}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=oi(n),a=0,r=Zs(r,s)),r!==a&&Vt(n,r),s=Gt(i,s,e,n),2&r||!(4096&r||16&r)||As(i,s)}return t}function Zs(t,e){return-273&(2&e?2|t:-3&t)}function fl(t,e,n,i){cr(t);var s=t.B;t=U0(t,s,0|s[Ee],n,e,2,!0),i=i??new n,t.push(i),e=n=t===bs?7:0|t[Ee],(i=pn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Vt(t,n),i||As(s)}function Yn(t,e,n){return lr(At(t,e,n))}function fn(t,e){return At(t,e,void 0,Dn)??0}function Eu(t,e,n,i){return ct(t,e,n=N0(t,i)===n?n:-1,void 0)}function ci(t,e,n){if(n!=null){if(typeof n!="number"||!Ya(n))throw Va("int32");n|=0}He(t,e,n)}function el(t,e,n){return He(t,e,n==null?n:(function(i){if(r??=1024,!Xr(i))throw Va("uint64");var s=typeof i;switch(r){case 512:switch(s){case"string":return Mu(i);case"bigint":return String(Oa(64,i));default:return Hp(i)}case 1024:switch(s){case"string":var r=Es(Number(i));return li(r)&&r>=0?i=Pt(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),i=rr()?Pt(Oa(64,BigInt(i))):Pt(x0(i)?i:or(i,ir))),i;case"bigint":return Pt(Oa(64,i));default:return Pt(i>=0&&li(i)?i:Hp(i))}case 0:switch(s){case"string":return Mu(i);case"bigint":return Pt(Oa(64,i));default:return S0(i)}default:return g0(r)}})(n))}function Ie(t,e,n){He(t,e,n==null?n:yu(n))}function Kn(t,e,n){Rr(t,e,Zi(n),"")}function pl(t,e,n){{cr(t);let a=t.B,o=0|a[Ee];if(n==null)Gt(a,o,e);else{var i=t=n===bs?7:0|n[Ee],s=Br(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=oi(n),i=0,t=Zs(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=w0(l);Object.is(l,c)||(r&&(n=oi(n),i=0,t=Zs(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=oi(n),t=Zs(t,o)),Vt(n,t)),Gt(a,o,e,n)}}}function Ol(t,e,n){cr(t),qs(t,e,nn,2,!0).push(w0(n))}function Bl(t,e){if(typeof t=="string")return new Er(r0(t),e);if(Array.isArray(t))return new Er(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Er(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Er(t,!1);if(t.constructor===Ai)return e=Wu(t)||new Uint8Array(0),new Er(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Er(t,!1);throw Error()}function sd(t,e){var n=0,i=0,s=0,r=t.j,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(Js(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function rd(t){for(var e=0,n=t.h,i=n+10,s=t.j;n<i;){let r=s[n++];if(e|=r,!(128&r))return Js(t,n),!!(127&e)}throw Error()}function ns(t){return B0(t,!1)}function B0(t,e){var n=t.j,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return Js(t,i),r}function Ri(t){return ns(t)>>>0}function ml(t){return sd(t,m0)}function Au(t){var e=t.j,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],Js(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function gl(t){var e=Au(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function Tx(t){return ns(t)}function Js(t,e){if(t.h=e,e>t.i)throw Error()}function k0(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function z0(t,e){if(e==0)return tr();var n=k0(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):ox?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?tr():new Ai(n,Fr)}function G0(t,e,n,i){if(_l.length){let s=_l.pop();return s.C(i),s.h.init(t,e,n,i),s}return new Rx(t,e,n,i)}function V0(t){t.h.clear(),t.i=-1,t.j=-1,_l.length<100&&_l.push(t)}function H0(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=H1?B0(t.h,!0)>>>0:Ri(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function tl(t){try{switch(t.j){case 0:t.j!=0?tl(t):rd(t.h);break;case 1:var e=t.h;Js(e,e.h+8);break;case 2:if(t.j!=2)tl(t);else{var n=Ri(t.h),i=t.h;Js(i,i.h+n)}break;case 5:var s=t.h;Js(s,s.h+4);break;case 3:W0();let r=t.i;try{for(;;){if(!H0(t))throw Error();if(t.j==4){if(t.i!=r)throw Error();break}tl(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{kr>0&&kr--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function W0(){if(kr>=100)throw new SyntaxError;kr++}function Ka(t,e,n){var i=t.h.i,s=Ri(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.i=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.i=i,e}function ad(t){var e=Ri(t.h),n=k0(t=t.h,e);if(t=t.j,G1){var i,s=t;(i=lu)||(i=lu=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(Ko===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Ko=!0}catch{Ko=!1}}throw!Ko&&(lu=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?$s():(o=t[r++],a<194||(192&o)!=128?(r--,$s()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?$s():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,$s()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?$s():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,$s()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):$s(),n.length>=8192&&(l=Np(l,n),n.length=0)}r=Np(l,n)}return r}function od(t){var e=Ri(t.h);return z0(t.h,e)}function ja(t,e,n){var i=Ri(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}function Ix(t,e){return new vl(t,e)}function Px(t,e){return new xl(t,e)}function Lx(t){return new vl(4294967295&t,Math.floor(t/4294967296))}function Nx(t){return new xl(4294967295&t,Math.floor(t/4294967296))}function X0(t,e,n){return typeof BigInt64Array<"u"?(La||(La=new BigInt64Array(1),jo=new Uint32Array(La.buffer),La[0]=BigInt(1),Jp=jo[0]===1),La[0]=t,new e(jo[t=Jp?0:1],jo[1-t])):(uu||(Kp=BigInt(Number.MIN_SAFE_INTEGER),jp=BigInt(Number.MAX_SAFE_INTEGER),Zp=BigInt(4294967295),uu=BigInt(32)),t>=Kp&&t<=jp?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&Zp),Number(t>>uu))))}function Ss(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Xa(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Yr(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function Za(t,e){if(e>=0)Yr(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}function $0(t,e){Ss(this,t,e)}function Ox(t,e){var n=e>>31;Ss(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function zr(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function gn(t,e,n){Yr(t.h,8*e+n)}function ld(t,e){return gn(t,e,2),e=t.h.end(),zr(t,e),e.push(t.j),e}function cd(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function q0(t,e,n){if(n!=null)switch(gn(t,e,0),typeof n){case"number":ar(n,$0,t.h);break;case"bigint":e=X0(n,xl,Nx),Ss(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?or(n,Px):null:Fx||=new xl(0,0),Ss(t.h,e.j,e.h)}}function Ja(t,e,n){gn(t,e,2),Yr(t.h,n.length),zr(t,t.h.end()),zr(t,n)}function yl(t,e,n,i){n!=null&&(e=ld(t,e),i(n,t),cd(t,e))}function Zn(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}function ss(t,e,n){var i=t.B;Ti&&Ti in i&&(i=i[Ti])&&delete i[e.h],i=ws(0|t.B[Ee]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}function Hl(t,e){return new Kr(t,e,hd)}function K0(t,e,n,i,s){yl(t,n,Q0(e,i),s)}function ur(t,e,n,i){var s=i[t];if(s)return s;(s={}).Ca=i,s.ba=(function(d){switch(typeof d){case"boolean":return Sx||=[0,void 0,!0];case"number":return d>0?void 0:d===0?Mx||=[0,void 0]:[-d,void 0];case"string":return[0,d];case"object":return d}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.va=!0,j0??=r,Z0??=i[a+1],r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let d;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Kr?d=r:(d=Vx,a--),d?.i){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let u=o[l];c?n(s,l,d,c,u):e(s,l,d,u)}}return i[t]=s}function J0(t){return Array.isArray(t)?t[0]instanceof Kr?t:[Hx,t]:[t,void 0]}function Q0(t,e){return t instanceof ve?t.B:Array.isArray(t)?js(t,e):void 0}function pd(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function md(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=ur(Xl,pd,md,i).ba,r||=gd(i),s)}function gd(t){var e=t[Tu];if(e!=null)return e;var n=ur(Xl,pd,md,t);return e=n.va?(i,s)=>j0(i,s,n):(i,s)=>{e:{W0();try{for(;H0(s)&&s.j!=4;){let u=s.i,f=n[u];if(f==null){let _=n.extensions;if(_){let y=_[u];if(y){let g=Xx(y);g!=null&&(f=n[u]=g)}}}if(f==null||!f(s,i,u)){var r=s;let _=r.o;if(tl(r),r.ua)var a=void 0;else{let y=r.h.h-_;r.h.h=_,a=z0(r.h,y)}r=void 0;var o=i,l=u,c=a;c&&((r=o[Ti]??(o[Ti]=new bu))[l]??(r[l]=[])).push(c)}}let d=Fl(i);d&&(d.h=n.Ca[em]);var h=!0;break e}catch(d){throw d instanceof RangeError?new SyntaxError:d}finally{kr>0&&kr--}h=void 0}return h},t[Tu]=e,t[em]=Wx.bind(t),e}function Wx(t,e,n,i){var s=this[Xl],r=this[Tu],a=js(void 0,s.ba),o=Fl(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,d,u)=>{if(u.length!==0)if(c[d])for(let f of u){h=G0(f);try{l=!0,r(a,h)}finally{V0(h)}}else i?.(t,d,u)},e==null)dl(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[Ee];if(2&h&&2048&h&&!n?.Qa)throw Error();let d=ws(h),u=(f,_)=>{if(Ci(t,f,d)!=null){if(n?.Pa===1)return;throw Error()}_!=null&&(h=Gt(t,h,f,_,d)),delete o[f]};e==null?d0(a,0|a[Ee],(f,_)=>{u(f,_)}):u(e,Ci(a,e,d))}}}}function Xx(t){var e=(t=J0(t))[0].h;if(t=t[1]){let n=gd(t),i=ur(Xl,pd,md,t).ba;return(s,r,a)=>e(s,r,a,i,n)}return e}function $l(t,e,n){t[e]=n.j}function ql(t,e,n,i){var s,r,a=n.j;t[e]=(o,l,c)=>a(o,l,c,r||=ur(Wl,$l,ql,i).ba,s||=eg(i))}function eg(t){var e=t[Qp];if(!e){let n=ur(Wl,$l,ql,t);e=(i,s)=>tg(i,s,n),t[Qp]=e}return e}function tg(t,e,n){d0(t,0|t[Ee],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=J0(l))[0].j;if(l=l[1]){let h=eg(l),d=ur(Wl,$l,ql,l).ba;l=a.va?Z0(d,h):(u,f,_)=>c(u,f,_,d,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||Ur(vu,3)}}),(t=Fl(t))&&dl(t,(i,s,r)=>{for(zr(e,e.h.end()),i=0;i<r.length;i++)zr(e,Wu(r[i])||new Uint8Array(0))})}function rs(t,e,n){if(Array.isArray(e)){var i=0|e[Ee];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&Vt(e,t),n&&2&t&&Object.freeze(e),e}}function Ot(t,e,n){return new Kr(t,e,n)}function as(t,e,n){return new Kr(t,e,n)}function Kt(t,e,n){Gt(t,0|t[Ee],e,n,ws(0|t[Ee]))}function ig(t,e,n){(e=Dn(e))!=null&&(gn(t,n,5),Xa(t.h,$u(e)))}function _d(t,e,n){(e=Ku(e))!=null&&q0(t,n,e)}function sg(t,e,n){(e=lr(e))!=null&&e!=null&&(gn(t,n,0),Za(t.h,e))}function rg(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(gn(t,n,0),t.h.h.push(e?1:0))}function ag(t,e,n){(e=nn(e))!=null&&Ja(t,n,t0(e))}function og(t,e,n,i,s){yl(t,n,Q0(e,i),s)}function vd(t,e,n){(e=b0(e))!=null&&Ja(t,n,Bl(e,!0).buffer)}function lg(t,e,n){(e=_0(e))!=null&&e!=null&&(gn(t,n,0),Yr(t.h,e))}function cg(t,e,n){(e=lr(e))!=null&&(e=parseInt(e,10),gn(t,n,0),Za(t.h,e))}function hg(t,e,n){return(t.j===5||t.j===2)&&(e=Ts(e,0|e[Ee],n),t.j==2?ja(t,gl,e):e.push(gl(t.h)),!0)}function ug(t,e,n){return t.j===0&&(Kt(e,n,ml(t.h)),!0)}function dg(t,e,n){return(t.j===0||t.j===2)&&(e=Ts(e,0|e[Ee],n),t.j==2?ja(t,ns,e):e.push(ns(t.h)),!0)}function fg(t,e,n){return t.j===2&&(Kt(e,n,(t=od(t))===tr()?void 0:t),!0)}function Ii(t,e){return new Cu(t,e)}function Cs(t,e){return(n,i)=>{e:{let r={oa:!0};i&&Object.assign(r,i),n=G0(n,void 0,void 0,r);try{let a=new t,o=a.B;gd(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{V0(n)}s=void 0}return s}}function yd(t){return e=>ng(e,t)}function Yl(t){return function(){return ng(this,t)}}function am(t){var e;return du===void 0&&(du=(function(){var n=null;if(!rm)return n;try{let i=s=>s;n=rm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=du)?e.createScriptURL(t):t,new iy(t)}function sy(t,...e){if(e.length===0)return am(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return am(n)}function Nt(t,e){Ol(t,3,e)}function lt(t,e){Ol(t,4,e)}function ui(t,e){fl(t,1,Nn,e)}function Ht(t,e){Ol(t,10,e)}function dt(t,e){Ol(t,15,e)}function Pu(t,e){return e=e?T0(e):new Sd,t.displayNamesLocale!==void 0?He(e,1,Zi(t.displayNamesLocale)):t.displayNamesLocale===void 0&&He(e,1),t.maxResults!==void 0?ci(e,2,t.maxResults):"maxResults"in t&&He(e,2),t.scoreThreshold!==void 0?Ie(e,3,t.scoreThreshold):"scoreThreshold"in t&&He(e,3),t.categoryAllowlist!==void 0?pl(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&He(e,4),t.categoryDenylist!==void 0?pl(e,5,t.categoryDenylist):"categoryDenylist"in t&&He(e,5),e}function Yg(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function Td(t,e=-1,n=""){return{categories:t.map(i=>({index:Yn(i,1)??0??-1,score:fn(i,2)??0,categoryName:nn(At(i,3))??""??"",displayName:nn(At(i,4))??""??""})),headIndex:e,headName:n}}function Vy(t){var e={classifications:hr(t,gy,1).map(n=>Td(ct(n,Ag,4)?.h()??[],Yn(n,2)??0,nn(At(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(xu(n)?n=Number(n):(n=Ks(64,n),n=xu(n)?Number(n):String(n)),n):Xr(n)?typeof n=="number"?Yu(n):hl(n):void 0})(At(t,2,void 0,ul))!=null&&(e.timestampMs=Yg(At(t,2,void 0,ul)??C0)),e}function Kg(t){var e=qs(t,3,Dn),n=qs(t,2,lr),i=qs(t,1,nn),s=qs(t,9,nn),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=ct(t,fu,4)?.i())&&(r.boundingBox={originX:Yn(e,1,xs)??0,originY:Yn(e,2,xs)??0,width:Yn(e,3,xs)??0,height:Yn(e,4,xs)??0,angle:0}),ct(t,fu,4)?.h().length)for(let a of ct(t,fu,4).h())r.keypoints.push({x:At(a,1,xs,Dn)??0,y:At(a,2,xs,Dn)??0,score:At(a,4,xs,Dn)??0,label:nn(At(a,3,xs))??""});return r}function eo(t){var e=[];for(let n of hr(t,fy,1))t={x:fn(n,1)??0,y:fn(n,2)??0,z:fn(n,3)??0,visibility:fn(n,4)??0},At(n,5,void 0,Dn)!=null&&(t.presence=fn(n,5)??0),e.push(t);return e}function Lr(t){var e=[];for(let n of hr(t,dy,1))t={x:fn(n,1)??0,y:fn(n,2)??0,z:fn(n,3)??0,visibility:fn(n,4)??0},At(n,5,void 0,Dn)!=null&&(t.presence=fn(n,5)??0),e.push(t);return e}function pm(t){return Array.from(t,e=>e>127?e-256:e)}function mm(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function gm(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}function Cr(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),s=e==null;return e=s?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...s?{crossOriginStorage:"*"}:{}})}function er(t,e=!1){return Cr("vision",t,e)}async function Dr(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:s}=t;return{O:i??await n(),value:s}}function _m(t){return He(new Lu,1,es(t))}function Du(t,e){return He(t,1,es(e))}function Nu(t,e){return He(t,2,es(e))}function Uu(t,e){var n=new jg;n=Le(n,0,1,t.A),n=Le(n,0,2,e),e=He(e=new Ky,6,Pl(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function Am(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=Nu(Du(new Fu,t.D),1);n=Zg(t,n),Uu(t,i=Ji(i,4,wl,n)),t.i=e}function Zg(t,e){var n=new Wy;return t=He(n,1,es(t.F)),t=el(t=He(t,7,cu(e.S)),5,e.T),t=el(t,6,e.Z),e.W>0&&el(t,4,e.Y/e.W),e.V!==0&&(n=He(n=_m(3),2,cu(e.V)),fl(t,8,Lu,n)),e.X!==0&&(e=He(n=_m(4),2,cu(e.X)),fl(t,8,Lu,e)),t}function Jg(t,e,n){return new Qy(t,e,n)}function Qg(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function Ga(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function e_(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function pu(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function e2(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=Ga(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){Ga(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(e_(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=Ga(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function t_(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var s=Qg();if(!s)return pu(t,i);var r=await(async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(c){if((a=Ga(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(c){return(a=Ga(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"})}})(s,e);return r.status==="unavailable"?pu(t,i):r.status==="hit"?new Uint8Array(await r.file.arrayBuffer()):(i=await pu(t,i),await e2(s,t,e,n,i),i)}function Cd(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function Tm(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Rd(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Re(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function n_(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Rd(e);return!t.i||i===t.l.canvas.width&&s===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=s),[i,s]}function Cm(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.l.stringToNewUTF8(e[s]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.l._free(s);t.l._free(e)}function wi(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function ys(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}function r_(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function a_(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}async function i2(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.ha();s.j=Jg(s.D(),r,a)})(t=await s_(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function rl(t,e,n,i){return i2(t,e,n,i)}function Zo(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),Ou(t,`/${n}`)}function Ou(t,e){var n=ct(t.baseOptions,bl,1)||new bl;typeof e=="string"?(He(n,2,Zi(e)),He(n,1)):e instanceof Uint8Array&&(He(n,1,Pl(e,!1)),He(n,2)),Le(t.baseOptions,0,1,n)}function Rm(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Ce(t,e){t.H=Math.max(t.H,e)}function Id(t,e){t.F=new Nn,Kn(t.F,2,"PassThroughCalculator"),Nt(t.F,"free_memory"),lt(t.F,"free_memory_unused_out"),Ht(e,"free_memory"),ui(e,t.F)}function Al(t,e){Nt(t.F,e),lt(t.F,e+"_unused_out")}function Pd(t){t.h.addBoolToStream(!0,"free_memory",t.H)}async function a2(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var s=globalThis.Module;return typeof s=="object"&&s!=null&&i.push(s),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(r){return!!r.isFallbackAdapter||(r=r.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${r?.vendor??""} ${r?.architecture??""} ${r?.description??""}`))})(i))return!1;e={};let s=i.limits;for(let r of r2){let a=s[r];typeof a=="number"&&(e[r]=a)}if(!(n=await i.requestDevice({requiredFeatures:s2.filter(r=>i.features.has(r)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function mn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}function Im(t,e,n){var i=t.h;if(n=mn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function Pm(t,e){var n=t.h,i=mn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=mn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=mn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Bu(n,i,s,r)}function Ld(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function to(t,e,n,i){return Ld(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=Pm(t,!0)),n=t.m):(t.F||(t.F=Pm(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function Ms(t,e,n){return Ld(t,e),t=mn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function Zl(t,e,n){Ld(t,e),t.D||(t.D=mn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function Dd(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}function ji(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function ku(t){var e=ji(t,1);if(!e){if(e=ji(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Gr(t);var n=Nd(t);if(Zl(n,i,o_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function o_(t){var e=ji(t,2);if(!e){let n=Gr(t);e=c_(t);let i=ku(t),s=l_(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),zu(t)}return e}function Gr(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=mn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function l_(t){if(t=Gr(t),!Jo)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))Jo=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");Jo=t.R16F}return Jo}function Nd(t){return t.o||(t.o=new dr),t.o}function c_(t){var e=Gr(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=ji(t,2);return n||(n=Ms(Nd(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function zu(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function mu(t){return{...c2,fillColor:(t=t||{}).color,...t}}function qi(t,e){return t instanceof Function?t(e):t}function Dm(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function Na(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function $a(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function Nm(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new dr;let s=$a(t);n((t=new zt([i],e.v,!1,s.canvas,t.o,e.width,e.height)).j()),t.close()}}function Fm(t,e,n,i){var s=(function(o){return o.h||(o.h=new o2),o.h})(t),r=$a(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;to(s,r,!0,()=>{(function(l,c,h,d){var u=l.h;if(u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,c),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,l.u),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,h),l.G&&(function(f,_){if(f!==_)return!1;f=f.entries(),_=_.entries();for(let[y,g]of f){f=y;let p=g,b=_.next();if(b.done)return!1;let[T,w]=b.value;if(f!==T||p[0]!==w[0]||p[1]!==w[1]||p[2]!==w[2]||p[3]!==w[3])return!1}return!!_.next().done})(l.G,d))u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v);else{l.G=d;let f=Array(1024).fill(0);d.forEach((_,y)=>{if(_.length!==4)throw Error(`Color at index ${y} is not a four-channel value.`);f[4*y]=_[0],f[4*y+1]=_[1],f[4*y+2]=_[2],f[4*y+3]=_[3]}),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,l.v),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,256,1,0,u.RGBA,u.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function Um(t,e,n,i){var s=$a(t),r=(function(l){return l.j||(l.j=new l2),l.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;to(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}function Ei(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function h_(t){var e=Ei(t,0);if(!e){e=Vr(t);let n=Jl(t),i=new Uint8Array(t.width*t.height*4);Zl(n,e,al(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),Dd(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function al(t){var e=Ei(t,2);if(!e){let n=Vr(t);e=ol(t);let i=Ei(t,1)||h_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ba(t)}return e}function Vr(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=mn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function Jl(t){return t.i||(t.i=new dr),t.i}function ol(t){var e=Vr(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ei(t,2);return n||(n=Ms(Jl(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Ba(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function Om(t){var e=Vr(t);return to(Jl(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}function di(...t){return t.map(([e,n])=>({start:e,end:n}))}async function Fd(t,e,n){return rl(t,n.canvas??(Cd()?void 0:document.createElement("canvas")),e,n)}async function Li(t,e,n){var{O:i,value:s}=await Dr(e,n,()=>er());return Fd(t,i,s)}async function Di(t,e,n){var{O:i,value:s}=await Dr(e,n,()=>er());return Fd(t,i,{baseOptions:{modelAssetBuffer:s}})}async function Ni(t,e,n){var{O:i,value:s}=await Dr(e,n,()=>er());return Fd(t,i,{baseOptions:{modelAssetPath:s}})}function u_(t,e,n,i){if(t.j&&i!==void 0){var s=ct(t.baseOptions,Ml,3);s?.h()||s?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(s=new Rg,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Ie(s,1,(r.left+r.right)/2),Ie(s,2,(r.top+r.bottom)/2),Ie(s,4,r.right-r.left),Ie(s,3,r.bottom-r.top)}else Ie(s,1,.5),Ie(s,2,.5),Ie(s,4,1),Ie(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Ie(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Rd(e);n=fn(s,4)*r/a,Ie(s,4,fn(s,3)*a/r),Ie(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function Fi(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");u_(t,e,n,t.H+1)}function Ui(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");u_(t,e,n,i)}function Cl(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new zt([s],n,!1,t.h.l.canvas,t.U,r,e),i?t.F():t}function zm(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function Gm(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function Vm(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function Hm(t,e=!0){var n=[];for(let s of t){var i=Kl(s);t=[];for(let r of i.h())i=e&&Yn(r,1)!=null?Yn(r,1)??0:-1,t.push({score:fn(r,2)??0,index:i,categoryName:nn(At(r,3))??""??"",displayName:nn(At(r,4))??""??""});n.push(t)}return n}function Wm(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}function Xm(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function $m(t){try{if(!t.G)return t.i;t.G(t.i)}finally{Pd(t)}}function Qo(t,e){t=Qa(t),e.push(eo(t))}function u2(t){var e=(function(n){return hr(n,Nn,1)})(t.ga()).filter(n=>(nn(At(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(ct(e[0],hi,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=nn(At(n,1))??""})}function qm(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function Ym(t){try{let e=new Gu(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{Pd(t)}}function gu(){return Cd()?void 0:document.createElement("canvas")}async function f2(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],s=0;;){let{done:r,value:a}=await n.read();if(r)break;i.push(a),s+=a.byteLength}n=new Uint8Array(s),s=0;for(let r of i)n.set(r,s),s+=r.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function sr(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function Fa(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function _u(t,e){var n=e.baseOptions??{},i=(function(d){if((d=d??"GPU")!=="CPU"&&d!=="GPU")throw Error(`Unsupported delegate: ${String(d)}`);return d})(n.delegate),s=e.gpuOptions?.device,r=(function(d){switch(d){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${d}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var o of a)if(o.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await f2(n)).byteLength===0)throw Error("The model asset is empty.");(o=await s_(It,t.wasmLoaderPath,null,null,{locateFile:d=>d.endsWith(".wasm")?t.wasmBinaryPath.toString():d})).delegate=i,o.i=Jg("MaskTracker","VIDEO",o.ha());var l=o.h,c=0,h=0;try{if(i==="GPU"&&s)l.preinitializedWebGPUDevice=s;else if(i==="GPU"){let u=l.preinitializedWebGPUDevice!==void 0;if(!await a2(l))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");u||(o.u=l.preinitializedWebGPUDevice??null)}if(c=sr(l,n.byteLength),l.HEAPU8.set(n,c),a.length>0)for(h=sr(l,4*a.length*4),s=0;s<a.length;++s)l.HEAPF32.set(a[s],(h>>2)+4*s);let d=await l.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,r,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!d)throw Error(`MaskTracker.create failed: ${Hd(o)}`);return o.handle=d,o.i.ja(),o}catch(d){try{o.i.close()}finally{__(o)}throw d}finally{c&&l._free(c),h&&l._free(h)}}function Hd(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function __(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function Rl(t,e,n,i,s){var r=t.D.length;if(n=t.h.ccall(n,"number",i,s),t=Hd(t,r),!n)throw Error(`${e} failed: ${t}`)}function Yi(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function Km(t,e,n,i,s){var r=s.positivePoints??[],a=s.negativePoints??[],o=r.length+a.length,l=0;try{if(o>0){let h=(l=sr(t.h,3*o*4))>>2;for(let d=0;d<r.length;++d)t.h.HEAPF32[h]=r[d].x,t.h.HEAPF32[h+1]=r[d].y,t.h.HEAPF32[h+2]=1,h+=3;for(r=0;r<a.length;++r)t.h.HEAPF32[h]=a[r].x,t.h.HEAPF32[h+1]=a[r].y,t.h.HEAPF32[h+2]=0,h+=3}let c=s.box;Rl(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,l,o,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{l&&t.h._free(l)}}function jm(t,e,n,i,s){var r=s.positiveStrokes??[];s=s.negativeStrokes??[];var a=[...r,...s],o=0;for(var l of a)o+=l.points.length;var c=l=0;try{a.length>0&&(l=sr(t.h,4*a.length)),o>0&&(c=sr(t.h,2*o*4)),o=c>>2;for(let h=0;h<a.length;++h){let d=a[h].points;t.h.HEAP32[(l>>2)+h]=d.length;for(let u of d)t.h.HEAPF32[o]=u.x,t.h.HEAPF32[o+1]=u.y,o+=2}Rl(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,l,r.length,s.length])}finally{l&&t.h._free(l),c&&t.h._free(c)}}function Zm(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{__(t)}}}}function Jm(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function Qm(t){try{let e=new Vu(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Pd(t)}}var Nr,lu,z1,Ko,G1,V1,Fp,H1,n0,Ua,X1,s0,Op,$1,Fr,Y1,Ai,K1,Hr,bs,j1,Bp,Pa,Ti,Z1,J1,vu,Q1,l0,c0,h0,Ee,kp,u0,nr,ll,ex,tx,zp,nx,Dl,xu,ix,sx,rx,ax,f0,ox,Ks,Oa,li,Ya,Es,hx,ux,px,mx,ka,gx,_x,ts,yx,Sx,Mx,bu,C0,xs,Er,Cx,Yp,kr,Rx,_l,Dx,vl,Fx,Kp,jp,Zp,uu,Jp,La,jo,xl,Ux,Bx,hd,Y0,ud,kl,dd,zl,kx,zx,Gl,Gx,Vl,fd,ve,Kr,j0,Z0,Vx,Hx,Wl,Xl,Tu,Qp,em,$x,ng,qx,tm,Lt,Yx,xd,Kx,Da,vt,jx,nl,Sl,Ye,nm,jr,Ys,Ne,Qs,qt,Ki,ie,yt,at,Ir,pg,mg,Zx,Jx,Se,il,Qx,Cu,ey,ty,du,im,sm,ny,rm,iy,gg,_g,vg,xg,ry,ay,yg,Sg,Mg,om,bg,oy,wg,hi,Yt,lm,Nn,za,cm,hm,Jn,Eg,ly,cy,Ag,Tg,Kl,hy,uy,fu,Cg,dy,Pr,fy,Qa,py,my,Rg,gy,_y,vy,xy,yy,sl,Sy,Sd,Ig,um,My,Ml,Qi,bl,Ft,Pg,Ut,by,jl,Md,wy,Ey,Lg,Dg,Ru,Ay,Ar,Ng,Ty,Fg,bd,wd,Ug,dm,Og,Ed,Bg,Cy,Ry,Iy,kg,zg,Gg,Ad,Iu,Vg,Py,Hg,Ly,Dy,fm,Wg,Ny,Xg,Fy,Uy,Oy,By,ky,$g,zy,qg,Gy,Hy,Tr,Lu,Wy,vm,Xy,$y,Fu,wl,qy,jg,Yy,Ky,xm,ym,Sm,Mm,bm,wm,Em,jy,Zy,Jy,El,Qy,i_,s_,t2,n2,Tl,s2,r2,Bu,dr,o2,l2,Jo,zt,Lm,c2,Sn,tn,Bm,km,h2,Pi,jn,Xn,Ud,Od,Bd,d_,kd,zd,f_,Gd,p_,m_,st,Vd,Mn,on,g_,nt,$n,Ln,Gu,ln,d2,bn,It,qn,Vu,wn,v_=ai(()=>{Nr=typeof self<"u"?self:{};Ko=void 0,G1=typeof TextDecoder<"u",V1=typeof TextEncoder<"u";Fp=e0(748402147,!0),H1=e0(1904398745,!1);Il[" "]=function(){};n0={},Ua=null;X1=typeof Uint8Array<"u",s0=!(Up().indexOf("Trident")!=-1||Up().indexOf("MSIE")!=-1)&&typeof btoa=="function",Op=/[-_.]/g,$1={"-":"+",_:"/",".":"="};Fr={};Ai=class{j(){return new Uint8Array(Wu(this)||0)}constructor(t,e){if(a0(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};K1=void 0;Hr=typeof Symbol=="function"&&typeof Symbol()=="symbol";j1=is("jas",void 0,!0),Bp=is(void 0,"0di"),Pa=is(void 0,"1oa"),Ti=is(void 0,Symbol()),Z1=is(void 0,"0ub"),J1=is(void 0,"0ubs"),vu=is(void 0,"0ubsb"),Q1=is(void 0,"0actk"),l0=is("m_m","Oa",!0),c0={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},h0=Object.defineProperties,Ee=Hr?j1:"Fa",kp=[];Vt(kp,7),bs=Object.freeze(kp);u0={};nr={};ll=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};Object.freeze({});ex={};tx=Ll(t=>typeof t=="number"),zp=Ll(t=>typeof t=="string"),nx=Ll(t=>typeof t=="boolean"),Dl=typeof Nr.BigInt=="function"&&typeof Nr.BigInt(0)=="bigint";xu=Ll(t=>Dl?t>=sx&&t<=ax:t[0]==="-"?Gp(t,ix):Gp(t,rx)),ix=Number.MIN_SAFE_INTEGER.toString(),sx=Dl?BigInt(Number.MIN_SAFE_INTEGER):void 0,rx=Number.MAX_SAFE_INTEGER.toString(),ax=Dl?BigInt(Number.MAX_SAFE_INTEGER):void 0;ox=typeof Uint8Array.prototype.slice=="function";Ks=typeof BigInt=="function"?BigInt.asIntN:void 0,Oa=typeof BigInt=="function"?BigInt.asUintN:void 0,li=Number.isSafeInteger,Ya=Number.isFinite,Es=Math.trunc,hx=Pt(0);ux=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;px={},mx=(function(){try{return Il(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),ka=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},gx=mx?(Object.setPrototypeOf(ka.prototype,Map.prototype),Object.defineProperties(ka.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),ka):class extends Map{constructor(){super()}};ts=class extends gx{constructor(t,e,n=Wp,i=Wp){super(),this.N=0|t[Ee],this.P=e,this.aa=n,this.pa=this.P?vx:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return Ha(Array.from(super.entries(),t))}clear(){hu(this),super.clear()}delete(t){return hu(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new ll(t,xx,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new ll(t,ts.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return hu(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};ts.prototype.toJSON=void 0;bu=class{};C0=Pt(0),xs={};Er=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};Cx=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:s=!1}={}){this.fa=i,this.oa=s,t&&(t=Bl(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},Yp=[],kr=0;Rx=class{constructor(t,e,n,i){if(Yp.length){let s=Yp.pop();s.init(t,e,n,i),t=s}else t=new Cx(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},_l=[];vl=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};xl=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};Ux=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};Bx=class{constructor(){this.i=[],this.j=0,this.h=new Ux}};hd=Zn(),Y0=Zn(),ud=Zn(),kl=Zn(),dd=Zn(),zl=Zn(),kx=Zn(),zx=Zn(),Gl=Zn(),Gx=Zn(),Vl=Zn(),fd=Zn();ve=class{constructor(t,e){this.B=A0(t,e,void 0,2048)}toJSON(){return E0(this)}v(){var t=Ny,e=this.B,n=t.h,i=Ti;return Hr&&i&&e[i]?.[n]!=null&&Ur(Z1,3),e=ws(0|this.B[Ee]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};ve.prototype[l0]=u0,ve.prototype.toString=function(){return this.B.toString()};Kr=class{constructor(t,e,n){this.h=t,this.j=e,t=hd,this.i=!!t&&n===t||!1}};Vx=Hl(function(t,e,n,i,s){return t.j===2&&(Ka(t,id(e,i,n),s),!0)},K0),Hx=Hl(function(t,e,n,i,s){return t.j===2&&(Ka(t,id(e,i,n),s),!0)},K0),Wl=Symbol(),Xl=Symbol(),Tu=Symbol(),Qp=Symbol(),em=Symbol();$x=Pt(0);ng=(t,e)=>{var n=new Bx;tg(t.B,n,ur(Wl,$l,ql,e)),zr(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.i=[t],t};qx=Hl(function(t,e,n,i,s){if(t.j!==2)return!1;if(t=oi(t=Ka(t,js([void 0,void 0],i),s)),s=ws(i=0|e[Ee]),2&i)throw Error();var r=Ci(e,n,s);if(r instanceof ts)2&r.N?((r=r.da()).push(t),Gt(e,i,n,r,s)):r.Ka(t);else if(Array.isArray(r)){var a=0|r[Ee];8192&a||Vt(r,a|=8192),2&a&&Gt(e,i,n,r=D0(r),s),r.push(t)}else Gt(e,i,n,Ha([t]),s);return!0},function(t,e,n,i,s){if(e instanceof ts)e.forEach((r,a)=>{yl(t,n,js([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&yl(t,n,js(a,i),s)}Ha(e)}});tm=Ot(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=Au(i);var s=Au(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,Kt(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Dn(e))!=null&&(gn(t,n,1),t=t.h,(n=f0||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Xa(t,e),Xa(t,n))},Gx),Lt=Ot(function(t,e,n){return t.j===5&&(Kt(e,n,gl(t.h)),!0)},ig,Gl),Yx=as(hg,function(t,e,n){if((e=rs(Dn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(gn(i,s,5),Xa(i.h,$u(r)))}},Gl),xd=as(hg,function(t,e,n){if((e=rs(Dn,e,!0))!=null&&e.length)for(gn(t,n,2),Yr(t.h,4*e.length),n=0;n<e.length;n++)Xa(t.h,$u(e[n]))},Gl),Kx=Ot(function(t,e,n){return t.j===5&&(Kt(e,n,(t=gl(t.h))===0?void 0:t),!0)},ig,Gl),Da=Ot(function(t,e,n){return ug(t,e,n)},_d,zl),vt=Ot(function(t,e,n){return ug(t,e,n)},_d,zl),jx=as(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=Ts(e,0|e[Ee],n),t.j==2?ja(t,ml,e):e.push(ml(t.h)),t=!0),t},function(t,e,n){if((e=rs(Ku,e,!1))!=null)for(let i=0;i<e.length;i++)q0(t,n,e[i])},zl),nl=Ot(function(t,e,n){return t.j!==0?e=!1:(Kt(e,n,(t=ml(t.h))===$x?void 0:t),e=!0),e},_d,zl),Sl=Ot(function(t,e,n){return t.j!==0?t=!1:(Kt(e,n,sd(t.h,lx)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return Pt(Oa(64,i));if(Xr(i)){if(s==="string")return Mu(i);if(s==="number")return S0(i)}})(e),e!=null&&e!=null)switch(gn(t,n,0),typeof e){case"number":ar(e,$0,t.h);break;case"bigint":n=X0(e,vl,Lx),Ss(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?or(e,Ix):null:Dx||=new vl(0,0),Ss(t.h,n.j,n.h)}},kx),Ye=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,ns(t.h)),!0)},sg,kl),nm=as(dg,function(t,e,n){if((e=rs(lr,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(gn(i,s,0),Za(i.h,r))}},kl),jr=as(dg,function(t,e,n){if((e=rs(lr,e,!0))!=null&&e.length){n=ld(t,n);for(let i=0;i<e.length;i++)Za(t.h,e[i]);cd(t,n)}},kl),Ys=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,(t=ns(t.h))===0?void 0:t),!0)},sg,kl),Ne=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,rd(t.h)),!0)},rg,Y0),Qs=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,(t=rd(t.h))===!1?void 0:t),!0)},rg,Y0),qt=as(function(t,e,n){return t.j===2&&(t=ad(t),Ts(e,0|e[Ee],n).push(t),!0)},function(t,e,n){if((e=rs(nn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Ja(i,s,t0(r))}},ud),Ki=Ot(function(t,e,n){return t.j===2&&(Kt(e,n,(t=ad(t))===""?void 0:t),!0)},ag,ud),ie=Ot(function(t,e,n){return t.j===2&&(Kt(e,n,ad(t)),!0)},ag,ud),yt=(function(t,e,n=hd){return new Kr(t,e,n)})(function(t,e,n,i,s){return t.j===2&&(i=js(void 0,i),Ts(e,0|e[Ee],n).push(i),Ka(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)og(t,e[r],n,i,s);1&(t=0|e[Ee])||Vt(e,1|t)}}),at=Hl(function(t,e,n,i,s,r){if(t.j!==2)return!1;var a=0|e[Ee];return F0(e,a,r,n,ws(a)),Ka(t,e=id(e,i,n),s),!0},og),Ir=Ot(function(t,e,n){return t.j===2&&(Kt(e,n,od(t)),!0)},vd,Vl),pg=as(function(t,e,n){return t.j===2&&(t=od(t),Ts(e,0|e[Ee],n).push(t),!0)},function(t,e,n){if((e=rs(b0,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&Ja(i,s,Bl(r,!0).buffer)}},Vl),mg=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,Ri(t.h)),!0)},lg,dd),Zx=as(function(t,e,n){return(t.j===0||t.j===2)&&(e=Ts(e,0|e[Ee],n),t.j==2?ja(t,Ri,e):e.push(Ri(t.h)),!0)},function(t,e,n){if((e=rs(_0,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(gn(i,s,0),Yr(i.h,r))}},dd),Jx=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,(t=Ri(t.h))===0?void 0:t),!0)},lg,dd),Se=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,ns(t.h)),!0)},cg,fd),il=Ot(function(t,e,n){return t.j===0&&(Kt(e,n,(t=ns(t.h))===0?void 0:t),!0)},cg,fd),Qx=Ot(function(t,e,n){return t.j!==0?t=!1:(Kt(e,n,(function(i){return sd(i,(s,r)=>{var a=-(1&s);return m0(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=Ku(e))!=null&&e!=null)switch(gn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Ss(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Ss(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:or(e,Ox,t.h)}},zx),Cu=class{constructor(e,n){this.h=e,this.j=n,this.i=ct,this.o=Le,this.defaultValue=void 0}register(){Il(this)}};ey=[0,Ir,pg,Ne,ie],ty=[0,Ki,[0,il,[0,nl,Ys],il,-1,[0,Se],il,-1],Ot(fg,vd,Vl)],im=class extends ve{constructor(t){super(t)}},sm=[0,Ki,Ot(fg,function(t,e,n){if(e!=null){if(e instanceof ve){let i=e.Ra;return void(i?(e=i(e),e!=null&&Ja(t,n,Bl(e,!0).buffer)):Ur(vu,3))}if(Array.isArray(e))return void Ur(vu,3)}vd(t,e,n)},Vl)],ny=[0,1,[0,12,Ye,10,Ne],[0,7,[0,Ye,-1]]],rm=globalThis.trustedTypes,iy=class{constructor(t){this.h=t}toString(){return this.h+""}};gg=[0,Ye,Se,Ne,-1,jr,Se,-1,Ne,-1],_g=[0,Se,-1,Ne],vg=class extends ve{constructor(t){super(t)}},xg=[0,Ne,ie,Ne,Se,-1,as(function(t,e,n){return(t.j===0||t.j===2)&&(e=Ts(e,0|e[Ee],n),t.j==2?ja(t,Tx,e):e.push(ns(t.h)),!0)},function(t,e,n){if((e=rs(lr,e,!0))!=null&&e.length){n=ld(t,n);for(let i=0;i<e.length;i++)Za(t.h,e[i]);cd(t,n)}},fd),ie,-1,[0,Ne,-1],Se,Ne,-1,_g],ry=class extends ve{constructor(t){super(t)}},ay=class extends ve{constructor(t){super(t)}},yg=class extends ve{constructor(t){super(t)}h(){return R0(this,9)}},Sg=[0,3,Ne,-1,2,[0,[2],Ye,at,[0,mg]],[0,Se,Ne,Se,Ne,Se,4,[0,Ne,ie,-1,Ne,Ye,-1,Ne],Se,Ne,-4,Se,qt,Ne,qt,Ne,-1,Ye,Ne,-3,[0,Ne,Ye],[0,ie,Ye,-1],[0,Ne],[0,Ne,-1],[0,Ne,Ye,-1]],[0,[3,4],ie,-1,at,[0,Ye,Se],at,[0,Se,-2]],[0],ie,Ne],Mg=[0,ie,-2],om=class extends ve{constructor(t){super(t)}},bg=[0],oy=class extends ve{constructor(t){super(t)}},wg=[0,Ye,Ne,1,Ne,-4],hi=class extends ve{constructor(t){super(t,2)}},Yt={};Yt[336783863]=[0,ie,Ne,-1,Ye,[0,[1,2,3,4,5,6,7,8,9],at,bg,at,xg,at,Mg,at,wg,at,gg,at,[0,ie,-2],at,[0,ie,Se],at,Sg,at,_g],[0,ie],Ne,[0,[1,3],[2,4],at,[0,jr],-1,at,[0,qt],-1,yt,[0,ie,-1]],ie];lm=[0,nl,-1,Qs,-3,nl,jr,Ki,Ys,nl,-1,Qs,Ys,Qs,-2,Ki];Nn=class extends ve{constructor(t){super(t,500)}C(t){return Le(this,0,7,t)}},za=[-1,{}],cm=[0,ie,1,za],hm=[0,ie,qt,za];Jn=class extends ve{constructor(t){super(t,500)}C(t){return Le(this,0,1001,t)}},Eg=[-500,yt,[-500,Ki,-1,qt,-3,[-2,Yt,Ne],yt,sm,Ys,-1,cm,hm,yt,[0,Ki,Qs],Ki,lm,Ys,qt,987,qt],4,yt,[-500,ie,-1,[-1,{}],998,ie],yt,[-500,ie,qt,-1,[-2,{},Ne],997,qt,-1],Ys,yt,[-500,ie,qt,za,998,qt],qt,Ys,cm,hm,yt,[0,Ki,-1,za],qt,-2,lm,Ki,-1,Qs,[0,Qs,Jx],978,za,yt,sm];Jn.prototype.h=Yl(Eg);ly=Cs(Jn,Eg),cy=class extends ve{constructor(t){super(t)}},Ag=class extends ve{constructor(t){super(t)}h(){return hr(this,cy,1)}},Tg=[0,yt,[0,Ye,Lt,ie,-1]],Kl=Cs(Ag,Tg),hy=class extends ve{constructor(t){super(t)}},uy=class extends ve{constructor(t){super(t)}},fu=class extends ve{constructor(t){super(t)}i(){return ct(this,hy,2)}h(){return hr(this,uy,5)}},Cg=Cs(class extends ve{constructor(t){super(t)}},[0,qt,jr,xd,[0,Se,[0,Ye,-3],[0,Lt,-3],[0,Ye,-1,[0,yt,[0,Ye,-2]]],yt,[0,Lt,-1,ie,Lt]],ie,-1,vt,yt,[0,Ye,Lt],qt,vt]),dy=class extends ve{constructor(t){super(t)}},Pr=Cs(class extends ve{constructor(t){super(t)}},[0,yt,[0,Lt,-4]]),fy=class extends ve{constructor(t){super(t)}},Qa=Cs(class extends ve{constructor(t){super(t)}},[0,yt,[0,Lt,-4]]),py=class extends ve{constructor(t){super(t)}},my=[0,Ye,-1,xd,Se],Rg=class extends ve{constructor(t){super(t)}};Rg.prototype.h=Yl([0,Lt,-4,vt]);gy=class extends ve{constructor(t){super(t)}},_y=Cs(class extends ve{constructor(t){super(t)}},[0,yt,[0,1,Ye,ie,Tg],vt]),vy=class extends ve{constructor(t){super(t)}},xy=class extends ve{constructor(t){super(t)}h(){var t=At(this,1,void 0,L0);return t??tr()}},yy=class extends ve{constructor(t){super(t)}},sl=[1,2],Sy=Cs(class extends ve{constructor(t){super(t)}},[0,yt,[0,sl,at,[0,xd],at,[0,Ir],Ye,ie],vt]),Sd=class extends ve{constructor(t){super(t)}},Ig=[0,ie,Ye,Lt,qt,-1],um=class extends ve{constructor(t){super(t)}},My=[0,Ne,-1],Ml=class extends ve{constructor(t){super(t)}h(){return I0(this,2,Qi)}i(){return Eu(this,yg,6,Qi)}},Qi=[1,2,3,4,5,6],bl=class extends ve{constructor(t){super(t)}h(){return At(this,1,void 0,L0)!=null}i(){return nn(At(this,2))!=null}},Ft=class extends ve{constructor(t){super(t)}},Pg=[0,Ir,ie,[0,Ye,vt,-1],[0,Sl,vt]],Ut=[0,Pg,Ne,[0,Qi,at,wg,at,xg,at,gg,at,bg,at,Mg,at,Sg],Se],by=yd(Ut),jl=class extends ve{constructor(t){super(t)}},Md=[0,Ut,Lt,-1,Ye],wy=Ii(502141897,jl);Yt[502141897]=Md;Ey=Cs(class extends ve{constructor(t){super(t)}},[0,[0,Se,-1,Yx,Zx],my]),Lg=class extends ve{constructor(t){super(t)}},Dg=class extends ve{constructor(t){super(t)}},Ru=[0,Ut,Lt,[0,Ut],Ne],Ay=Ii(508968150,Dg);Yt[508968150]=[0,Ut,Md,Ru,Lt,[0,[0,Pg]]],Yt[508968149]=Ru;Ar=class extends ve{constructor(t){super(t)}i(){return ct(this,Sd,2)}h(){He(this,2)}},Ng=[0,Ut,Ig];Yt[478825465]=Ng;Ty=class extends ve{constructor(t){super(t)}},Fg=class extends ve{constructor(t){super(t)}},bd=class extends ve{constructor(t){super(t)}},wd=class extends ve{constructor(t){super(t)}},Ug=class extends ve{constructor(t){super(t)}},dm=[0,Ut,[0,Ut],Ng,-1],Og=[0,Ut,Lt,Ye],Ed=[0,Ut,Lt],Bg=[0,Ut,Og,Ed,Lt],Cy=Ii(479097054,Ug);Yt[479097054]=[0,Ut,Bg,dm],Yt[463370452]=dm,Yt[464864288]=Og;Ry=Ii(462713202,wd);Yt[462713202]=Bg,Yt[474472470]=Ed;Iy=class extends ve{constructor(t){super(t)}},kg=class extends ve{constructor(t){super(t)}},zg=class extends ve{constructor(t){super(t)}},Gg=class extends ve{constructor(t){super(t)}},Ad=[0,Ut,Lt,-1,Ye],Iu=[0,Ut,Lt,Ne];Gg.prototype.h=Yl([0,Ut,Ed,[0,Ut],Md,Ru,Ad,Iu]);Vg=class extends ve{constructor(t){super(t)}},Py=Ii(456383383,Vg);Yt[456383383]=[0,Ut,Ig];Hg=class extends ve{constructor(t){super(t)}},Ly=Ii(476348187,Hg);Yt[476348187]=[0,Ut,My];Dy=class extends ve{constructor(t){super(t)}},fm=class extends ve{constructor(t){super(t)}},Wg=[0,Se,-1],Ny=Ii(458105876,class extends ve{constructor(t){super(t)}h(){var t=this.B,e=0|t[Ee],n=pn(this,e);return t=(function(i,s,r,a){var o=fm;!a&&qr(i)&&(r=0|(s=i.B)[Ee]);var l=Ci(s,2);if(i=!1,l==null){if(a)return Xp();l=[]}else if(l.constructor===ts){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[Ee]):l=[];if(a){if(!l.length)return Xp();i||(i=!0,Wr(l))}else i&&(i=!1,Ha(l),l=D0(l));return!i&&32&r&&qa(l,32),r=Gt(s,r,2,a=new ts(l,o,dx,void 0)),i||As(s,r),a})(this,t,e,n),!n&&fm&&(t.Da=!0),t}});Yt[458105876]=[0,Wg,qx,[!0,vt,[0,ie,-1,qt]],[0,jr,Ne,Se],Ne];Xg=class extends ve{constructor(t){super(t)}},Fy=Ii(458105758,Xg);Yt[458105758]=[0,Ut,ie,Wg];Uy=class extends ve{constructor(t){super(t)}},Oy=class extends ve{constructor(t){super(t)}},By=class extends ve{constructor(t){super(t)}},ky=yd([0,yt,[0,il,yt,[0,Kx,-1],Qs]]),$g=class extends ve{constructor(t){super(t)}},zy=Ii(443442058,$g);Yt[443442058]=[0,Ut,ie,Ye,Lt,qt,-1,Ne,Lt],Yt[514774813]=Ad;qg=class extends ve{constructor(t){super(t)}},Gy=Ii(516587230,qg);Yt[516587230]=[0,Ut,Ad,Iu,Lt],Yt[518928384]=Iu;Hy=class{constructor(){this.h=!1,this.j=[]}};Tr=class{};Tr.forMaskTracker=function(t,e=!1){return Cr("mask_tracker",t??sy``,e)},Tr.forVisionTasks=er,Tr.forTextTasks=function(t,e=!1){return Cr("text",t,e)},Tr.forRetrievalTasks=function(t,e=!1){return Cr("retrieval",t,e)},Tr.forDecisionTasks=function(t,e=!1){return Cr("decision",t,e)},Tr.forAudioTasks=function(t,e=!1){return Cr("audio",t,e)};Lu=class extends ve{constructor(t){super(t)}},Wy=class extends ve{constructor(t){super(t)}},vm=[0,Se,2,Sl,-2,vt,yt,[0,Se,vt]],Xy=class extends ve{constructor(t){super(t)}},$y=class extends ve{constructor(t){super(t)}};Fu=class extends ve{constructor(t){super(t)}},wl=[3,4,5,6,7],qy=class extends ve{constructor(t){super(t)}},jg=class extends ve{constructor(t){super(t)}};jg.prototype.h=Yl([0,[0,Se,ie,-3,Se],[0,wl,Se,-1,at,[0,Se,ie,Sl],at,vm,at,[0,1,vm],at,[0,Se],at,[0,Se,ie,Sl]]]);Yy=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.na>0?setTimeout(()=>{s.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},Ky=class extends ve{constructor(t){super(t,38)}},xm=[-4,{},ny,Se,ty],ym=[0,ie,Se,1,ie,-1,Se,1,Se,1,vt],Sm=[0,Se,ie,-2],Mm=[0,ie,Se],bm=[0,ie,Se],wm=[0,Ne,-3],Em=[0,Se,ie,-1,vt,Ye,-1,ie,-5,yt,[0,ie,-4],-1,Ne,[0,Ne,-3],Se],jy=class extends ve{constructor(t){super(t,19)}},Zy=yd([-19,{},[0,Se,1,[0,ie,-6,vt,Ye,ie,-1,vt],1,[0,ie,1,ie,-5],ie,-1,[0,Se,ie,-8],[0,ie,-3],[0,ie,Se,ie,-2],[0,ie,-1,Se,ie,-1,Se,ie,-1,[0,yt,[0,ie,-1],Ne,ie,-5],[0,Se,Ne,Ye,-2]],vt,[0,ie,-3,vt,Ye,ie,-1],[0,Se,ie,-1],[0,ie,-9],[0,ie,-6,Se,ie,1,ie,Ne,Se,-1,Ne,ie,-2,Se,ie,Se,ie,Ye,-1],1,[0,Se],1,[0,ie,-4],1,ym,[0,[1,2,3,4,5,6],at,ym,at,Mm,at,bm,at,[0,Se],at,Em,at,Sm],Mm,bm,Em,[0,[0,Se,ie,-1,vt,Ye,-1,ie,-4,yt,[0,ie,-4],-1,1,wm],[0,Se,ie,-1,vt,Ye,-1,ie,-4,wm]],Sm,[0,ie,[0,Ye,-3,Se],Se,-2,[0,Ye,-1],Ne],4,[0,ie,Se,ie,-1,vt,Se,ie,-1,Se,Ye,-1]],Se,yt,[-38,{},Da,ie,yt,[0,ie,-1],Ir,1,Ir,[0,qt,-1,nm,jx,-1],ie,[0,Ye,ie,-1],Ne,Ye,vt,ie,-1,Qx,ey,Da,Ir,Se,nm,vt,-1,[0,Se,-1],ie,Ne,ie,jr,ie,-1,tm,1,tm,xm,Ne,[0,Se,[0,Lt,Ye,-2],[0,Lt]],[0,Se,vt],ie],Da,pg,ie,-1,Da,Se,-1,[0,Ne,-1,Se,Ne],[0,vt,-1,ie],[0,Da,Ne,vt],vt,1,mg,1,xm]),Jy=class{constructor(t){this.j=[],this.o=new Yy,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var s=new jy;return wu(s=He(s,2,es(1786)),3,i)})(n),n=Zy(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},El=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};Qy=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new El,this.i=new El,this.m=new Jy(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new qy,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=He(t,1,es(e)),t=He(t,2,Zi("")),t=He(t,3,Zi("")),t=He(t,4,Zi("1.5.0")),t=He(t,5,Zi("")),this.A=He(t,6,es((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new $y;t=el(t=He(t,1,es(this.F)),3,performance.now()-this.u),Uu(this,t=Ji(Nu(Du(new Fu,this.D),0),3,wl,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),Am(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};Am(this,t);var e=new Xy;e=Le(e,0,2,t=Zg(this,t)),Uu(this,e=Ji(t=Nu(Du(new Fu,this.D),2),5,wl,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};i_=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:Cd()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,s){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Re(this,i||"input_audio",r=>{Re(this,s=s||"audio_header",a=>{this.l._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){wi(this,"__graph_config__",e=>{t(e)}),Re(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.j!==r&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(r),this.j=r),this.l.HEAPF32.set(t,this.h/4),Re(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){Re(this,e,i=>{var[s,r]=n_(this,t,i);this.l._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Re(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Re(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Re(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Re(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Re(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Re(this,e,i=>{Re(this,t,s=>{this.l._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Re(this,e,i=>{Cm(this,Object.keys(t),s=>{Cm(this,Object.values(t),r=>{this.l._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Re(this,n,s=>{Re(this,e,r=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,r,s,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Re(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(s,r);this.l._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(s,r);this.l._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(s,r);this.l._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(s,r);this.l._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(s,r);this.l._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Re(this,r,a=>{this.l._addStringVectorEntry(s,a)});this.l._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Re(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Re(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Re(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Re(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Re(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Re(this,e,n=>{Re(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Re(this,n,i=>{Re(this,e,s=>{var r=this.l._malloc(t.length);this.l.HEAPU8.set(t,r),this.l._addProtoToInputSidePacket(r,t.length,s,i),this.l._free(r)})})}addBoolVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(i,s);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(i,s);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(i,s);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(i,s);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(i,s);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Re(this,s,r=>{this.l._addStringVectorEntry(i,r)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){wi(this,t,e),Re(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){ys(this,t,e),Re(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){wi(this,t,e),Re(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){ys(this,t,e),Re(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),wi(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Re(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},s_=async(t,e,n,i,s)=>{if(e&&await Tm(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await Tm(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let d=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let f=s,_=typeof f.locateFile=="function"?y=>f.locateFile(y):void 0;(r=await(async function(y){var g=y.scope===!1?void 0:y.scope;if(g!==void 0&&Qg()){if(y.wasmHash){var p=(function(A,S){var m=A?.split(/[?#]/)[0],M=m?.slice(m.lastIndexOf("/")+1),D=M&&/\.m?js$/.test(M)?M.replace(/\.m?js$/,".wasm"):"module.wasm";return S?S(D):A&&m!==void 0?(A=A.slice(m.length),M&&/\.m?js$/.test(M)?`${m.replace(/\.m?js$/,".wasm")}${A}`:`${m.slice(0,m.lastIndexOf("/")+1)}${D}${A}`):D})(y.La,y.locateFile);y=await t_(p,y.wasmHash,g,"Failed to fetch Wasm binary:");var b,T=await WebAssembly.compile(e_(y)),w=!1;return(y=new Promise((A,S)=>{b=S})).catch(()=>{}),{instantiateWasm:(A,S)=>{var m=T;return w||!m||(async()=>{try{let M=await WebAssembly.instantiate(m,A);w||S(M,m)}catch(M){w||b?.(M)}finally{T=b=void 0}})(),{}},Ea:y,cancel(){w=!0,T=b=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:_}))&&(s={...f,..._?{locateFile:_}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let u=d(l??s);var c=r?await Promise.race([u,r.Ea]):await u}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};t2=r_(a_(i_)),n2=class extends t2{};Tl=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var s=t.baseOptions?(function(r){var a=r.crossOriginStorage===!1?void 0:r.crossOriginStorage;if(r.modelAssetSha256!==void 0){if(typeof r.modelAssetSha256!="string"||r.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var o=r.modelAssetSha256.toLowerCase()}var l=!!r.modelAssetPath;if(r=!!r.modelAssetBuffer,o!==void 0&&!l)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(r)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!l)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(o===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:o,scope:a}})(t.baseOptions):{};if(e){let r=t.baseOptions||{};if(!(ct(this.baseOptions,bl,1)?.h()||ct(this.baseOptions,bl,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,l,c=!1){var h=ct(o.baseOptions,Ml,3);if(!h){var d=h=new Ml,u=new om;Ji(d,4,Qi,u)}"delegate"in l&&(l.delegate==="GPU"?(l=h,d=new vg,Ji(l,2,Qi,d)):(l=h,d=new om,Ji(l,4,Qi,d))),c&&(c=h.i(),l=h.h()||c?.h()===!0,c=new yg,l?Le(c,0,9,l=new ay):Le(c,0,8,l=new ry),Ji(h,6,Qi,c)),Le(o.baseOptions,0,3,h)})(this,r,i);let a=n?"model.litertlm":"model.dat";if(r.modelAssetPath)return s.scope!==void 0&&s.wa!==void 0?t_(r.modelAssetPath.toString(),s.wa,s.scope).then(o=>{Zo(this,o,a),this.o(),this.J()}):fetch(r.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${r.modelAssetPath} (${o.status})`)}).then(o=>{Zo(this,new Uint8Array(o),a),this.o(),this.J()});if(r.modelAssetBuffer instanceof Uint8Array)n?Zo(this,r.modelAssetBuffer,a):Ou(this,r.modelAssetBuffer);else if(r.modelAssetBuffer)return(async function(o){for(var l=[],c=0;;){let{done:h,value:d}=await o.read();if(h)break;l.push(d),c+=d.length}if(l.length===0)return new Uint8Array(0);if(l.length===1)return l[0];o=new Uint8Array(c),c=0;for(let h of l)o.set(h,c),c+=h.length;return o})(r.modelAssetBuffer).then(o=>{n?Zo(this,o,a):Ou(this,o),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=ly(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,Rm(this)}finishProcessing(t){this.h.finishProcessing(),Rm(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};Tl.prototype.close=Tl.prototype.close;s2=["shader-f16","subgroups"],r2=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];Bu=class{constructor(e,n,i,s){this.h=e,this.j=n,this.o=i,this.i=s}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};dr=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=mn(t.createProgram(),"Failed to create WebGL program"),this.U=Im(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=Im(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},o2=class extends dr{A(){return`
  precision mediump float;
  uniform sampler2D backgroundTexture;
  uniform sampler2D maskTexture;
  uniform sampler2D colorMappingTexture;
  varying vec2 vTex;
  void main() {
    vec4 backgroundColor = texture2D(backgroundTexture, vTex);
    float category = texture2D(maskTexture, vTex).r;
    vec4 categoryColor = texture2D(colorMappingTexture, vec2(category, 0.0));
    gl_FragColor = mix(backgroundColor, categoryColor, categoryColor.a);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=Ms(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=Ms(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=mn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=mn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=mn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},l2=class extends dr{A(){return`
  precision mediump float;
  uniform sampler2D maskTexture;
  uniform sampler2D defaultTexture;
  uniform sampler2D overlayTexture;
  varying vec2 vTex;
  void main() {
    float confidence = texture2D(maskTexture, vTex).r;
    vec4 defaultColor = texture2D(defaultTexture, vTex);
    vec4 overlayColor = texture2D(overlayTexture, vTex);
    // Apply the alpha from the overlay and merge in the default color
    overlayColor = mix(defaultColor, overlayColor, overlayColor.a);
    gl_FragColor = mix(defaultColor, overlayColor, confidence);
  }
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=Ms(this,t),t.activeTexture(t.TEXTURE2),this.u=Ms(this,t)}o(){super.o();var t=this.h;this.L=mn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=mn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=mn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};zt=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=s,this.width=r,this.height=a,this.m&&--Lm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!ji(this,0)}H(){return!!ji(this,1)}D(){return!!ji(this,2)}A(){return(e=ji(t=this,0))||(e=ku(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return ku(this)}j(){return o_(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Gr(this),s=Nd(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=l_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),Zl(s,i,n),to(s,i,!1,()=>{c_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),zu(this)}),Dd(s),zu(this)}}t.push(n)}return new zt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&Gr(this).deleteTexture(ji(this,2)),Lm=-1}};zt.prototype.close=zt.prototype.close,zt.prototype.clone=zt.prototype.F,zt.prototype.getAsWebGLTexture=zt.prototype.j,zt.prototype.getAsFloat32Array=zt.prototype.u,zt.prototype.getAsUint8Array=zt.prototype.A,zt.prototype.hasWebGLTexture=zt.prototype.D,zt.prototype.hasFloat32Array=zt.prototype.H,zt.prototype.hasUint8Array=zt.prototype.J;Lm=250,c2={color:"white",lineWidth:4,radius:6};Sn=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=Na(this);e=mu(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=qi(e.fillColor,{index:s,from:r}),n.strokeStyle=qi(e.color,{index:s,from:r}),n.lineWidth=qi(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,qi(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}u(t,e,n){if(t&&e){var i=Na(this);n=mu(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=qi(n.color,{index:r,from:e,to:o}),i.lineWidth=qi(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=Na(this);e=mu(e),n.save(),n.beginPath(),n.lineWidth=qi(e.lineWidth,{}),n.strokeStyle=qi(e.color,{}),n.fillStyle=qi(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,s,r,a){var o=$a(i);Nm(i,s,l=>{Fm(i,l,r,a),(l=Na(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):Fm(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,s,r,a){var o=$a(i);Nm(i,s,l=>{Um(i,l,r,a),(l=Na(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):Um(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};Sn.prototype.close=Sn.prototype.close,Sn.prototype.drawConfidenceMask=Sn.prototype.F,Sn.prototype.drawCategoryMask=Sn.prototype.m,Sn.prototype.drawBoundingBox=Sn.prototype.D,Sn.prototype.drawConnectors=Sn.prototype.u,Sn.prototype.drawLandmarks=Sn.prototype.A,Sn.lerp=function(t,e,n,i,s){return Dm(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},Sn.clamp=Dm;tn=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=s,this.width=r,this.height=a,(this.v||this.o)&&--Bm===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!Ei(this,0)}m(){return!!Ei(this,1)}D(){return!!Ei(this,2)}H(){return h_(this)}A(){var t=Ei(this,1);return t||(al(this),ol(this),t=Om(this),Ba(this),this.h.push(t),this.v=!0),t}u(){return al(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=Vr(this),s=Jl(this);i.activeTexture(i.TEXTURE1),n=Ms(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),Zl(s,i,n),to(s,i,!1,()=>{ol(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ba(this)}),Dd(s),Ba(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);al(this),ol(this),n=Om(this),Ba(this)}t.push(n)}return new tn(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&Ei(this,1).close(),this.o&&Vr(this).deleteTexture(Ei(this,2)),Bm=-1}};tn.prototype.close=tn.prototype.close,tn.prototype.clone=tn.prototype.F,tn.prototype.getAsWebGLTexture=tn.prototype.u,tn.prototype.getAsImageBitmap=tn.prototype.A,tn.prototype.getAsImageData=tn.prototype.H,tn.prototype.hasWebGLTexture=tn.prototype.D,tn.prototype.hasImageBitmap=tn.prototype.m,tn.prototype.hasImageData=tn.prototype.J;Bm=250;h2=a_((km=r_(i_),class extends km{get qa(){return this.l}Ba(t,e,n){Re(this,e,i=>{var[s,r]=n_(this,t,i);this.qa._addBoundTextureAsImageToStream(i,s,r,n)})}sa(t,e){wi(this,t,e),Re(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){ys(this,t,e),Re(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),Pi=class extends h2{};jn=class extends Tl{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new dr,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",He(this.baseOptions,2,cl(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};jn.prototype.close=jn.prototype.close;Xn=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},Le(t=this.i=new jl,0,1,e=new Ft),Ie(this.i,2,.5),Ie(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Ie(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Ie(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},Fi(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Ui(this,t,n,e),this.m}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect_in"),dt(t,"detections");var e=new hi;ss(e,wy,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect_in"),lt(n,"DETECTIONS:detections"),n.C(e),ui(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=Cg(r),this.m.detections.push(Kg(i));Ce(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Xn.prototype.detectForVideo=Xn.prototype.A,Xn.prototype.detect=Xn.prototype.u,Xn.prototype.setOptions=Xn.prototype.C,Xn.createFromModelPath=function(t,e){return Ni(Xn,t,e)},Xn.createFromModelBuffer=function(t,e){return Di(Xn,t,e)},Xn.createFromOptions=function(t,e){return Li(Xn,t,e)};Ud=di([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Od=di([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Bd=di([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),d_=di([474,475],[475,476],[476,477],[477,474]),kd=di([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),zd=di([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),f_=di([469,470],[470,471],[471,472],[472,469]),Gd=di([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),p_=[...Ud,...Od,...Bd,...kd,...zd,...Gd],m_=di([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);st=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Le(t=this.i=new Dg,0,1,e=new Ft),this.A=new Lg,Le(this.i,0,3,this.A),this.u=new jl,Le(this.i,0,2,this.u),ci(this.u,4,1),Ie(this.u,2,.5),Ie(this.A,2,.5),Ie(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numFaces"in t&&ci(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Ie(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Ie(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Ie(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return zm(this),Fi(this,t,e),this.m}I(t,e,n){return zm(this),Ui(this,t,n,e),this.m}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect"),dt(t,"face_landmarks");var e=new hi;ss(e,Ay,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),ui(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=Qa(r),this.m.faceLandmarks.push(eo(i));Ce(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ce(this,i)}),this.outputFaceBlendshapes&&(dt(t,"blendshapes"),lt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=Kl(r),this.m.faceBlendshapes.push(Td(i.h()??[]));Ce(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ce(this,i)})),this.outputFacialTransformationMatrixes&&(dt(t,"face_geometry"),lt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ct(i=Ey(r),py,2))&&this.m.facialTransformationMatrixes.push({rows:Yn(i,1)??0??0,columns:Yn(i,2)??0??0,data:qs(i,3,Dn).slice()??[]});Ce(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ce(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};st.prototype.detectForVideo=st.prototype.I,st.prototype.detect=st.prototype.G,st.prototype.setOptions=st.prototype.C,st.createFromModelPath=function(t,e){return Ni(st,t,e)},st.createFromModelBuffer=function(t,e){return Di(st,t,e)},st.createFromOptions=function(t,e){return Li(st,t,e)},st.FACE_LANDMARKS_LIPS=Ud,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",st.FACE_LANDMARKS_LIPS),st.FACE_LANDMARKS_LEFT_EYE=Od,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",st.FACE_LANDMARKS_LEFT_EYE),st.FACE_LANDMARKS_LEFT_EYEBROW=Bd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",st.FACE_LANDMARKS_LEFT_EYEBROW),st.FACE_LANDMARKS_LEFT_IRIS=d_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",st.FACE_LANDMARKS_LEFT_IRIS),st.FACE_LANDMARKS_RIGHT_EYE=kd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",st.FACE_LANDMARKS_RIGHT_EYE),st.FACE_LANDMARKS_RIGHT_EYEBROW=zd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",st.FACE_LANDMARKS_RIGHT_EYEBROW),st.FACE_LANDMARKS_RIGHT_IRIS=f_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",st.FACE_LANDMARKS_RIGHT_IRIS),st.FACE_LANDMARKS_FACE_OVAL=Gd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",st.FACE_LANDMARKS_FACE_OVAL),st.FACE_LANDMARKS_CONTOURS=p_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",st.FACE_LANDMARKS_CONTOURS),st.FACE_LANDMARKS_TESSELATION=m_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",st.FACE_LANDMARKS_TESSELATION);Vd=di([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);Mn=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Le(t=this.m=new Ug,0,1,e=new Ft),this.A=new wd,Le(this.m,0,2,this.A),this.G=new bd,Le(this.A,0,3,this.G),this.u=new Fg,Le(this.A,0,2,this.u),this.i=new Ty,Le(this.m,0,3,this.i),ci(this.u,3,1),Ie(this.u,2,.5),Ie(this.A,4,.5),Ie(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return ct(this.m,Ft,1)}set baseOptions(t){Le(this.m,0,1,t)}C(t){if("numHands"in t&&ci(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ie(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ie(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ie(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Ar,n=e,i=Pu(t.cannedGesturesClassifierOptions,ct(this.i,Ar,3)?.i());Le(n,0,2,i),Le(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&ct(this.i,Ar,3)?.h();return t.customGesturesClassifierOptions?(Le(n=e=new Ar,0,2,i=Pu(t.customGesturesClassifierOptions,ct(this.i,Ar,4)?.i())),Le(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&ct(this.i,Ar,4)?.h(),this.v(t)}I(t,e){return Gm(this),Fi(this,t,e),Vm(this)}M(t,e,n){return Gm(this),Ui(this,t,n,e),Vm(this)}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect"),dt(t,"hand_gestures"),dt(t,"hand_landmarks"),dt(t,"world_hand_landmarks"),dt(t,"handedness");var e=new hi;ss(e,Cy,this.m);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"HAND_GESTURES:hand_gestures"),lt(n,"LANDMARKS:hand_landmarks"),lt(n,"WORLD_LANDMARKS:world_hand_landmarks"),lt(n,"HANDEDNESS:handedness"),n.C(e),ui(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Qa(r),this.landmarks.push(eo(i));Ce(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Pr(r),this.worldLandmarks.push(Lr(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...Hm(i,!1)),Ce(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...Hm(i)),Ce(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Mn.prototype.recognizeForVideo=Mn.prototype.M,Mn.prototype.recognize=Mn.prototype.I,Mn.prototype.setOptions=Mn.prototype.C,Mn.createFromModelPath=function(t,e){return Ni(Mn,t,e)},Mn.createFromModelBuffer=function(t,e){return Di(Mn,t,e)},Mn.createFromOptions=function(t,e){return Li(Mn,t,e)},Mn.HAND_CONNECTIONS=Vd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",Mn.HAND_CONNECTIONS);on=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Le(t=this.i=new wd,0,1,e=new Ft),this.u=new bd,Le(this.i,0,3,this.u),this.m=new Fg,Le(this.i,0,2,this.m),ci(this.m,3,1),Ie(this.m,2,.5),Ie(this.u,2,.5),Ie(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numHands"in t&&ci(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Ie(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Ie(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Ie(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Fi(this,t,e),Wm(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ui(this,t,n,e),Wm(this)}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect"),dt(t,"hand_landmarks"),dt(t,"world_hand_landmarks"),dt(t,"handedness");var e=new hi;ss(e,Ry,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"LANDMARKS:hand_landmarks"),lt(n,"WORLD_LANDMARKS:world_hand_landmarks"),lt(n,"HANDEDNESS:handedness"),n.C(e),ui(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=Qa(r),this.landmarks.push(eo(i));Ce(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Pr(r),this.worldLandmarks.push(Lr(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=Kl(l);let c=[];for(let h of i.h())c.push({score:fn(h,2)??0,index:Yn(h,1)??0??-1,categoryName:nn(At(h,3))??""??"",displayName:nn(At(h,4))??""??""});o.push(c)}a.call(r,...o),Ce(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};on.prototype.detectForVideo=on.prototype.G,on.prototype.detect=on.prototype.A,on.prototype.setOptions=on.prototype.C,on.createFromModelPath=function(t,e){return Ni(on,t,e)},on.createFromModelBuffer=function(t,e){return Di(on,t,e)},on.createFromOptions=function(t,e){return Li(on,t,e)},on.HAND_CONNECTIONS=Vd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",on.HAND_CONNECTIONS);g_=di([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);nt=class extends jn{constructor(t,e){super(new Pi(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Le(t=this.m=new Gg,0,1,e=new Ft),this.M=new bd,Le(this.m,0,2,this.M),this.ya=new Iy,Le(this.m,0,3,this.ya),this.u=new jl,Le(this.m,0,4,this.u),this.I=new Lg,Le(this.m,0,5,this.I),this.A=new kg,Le(this.m,0,6,this.A),this.R=new zg,Le(this.m,0,7,this.R),Ie(this.u,2,.5),Ie(this.u,3,.3),Ie(this.I,2,.5),Ie(this.A,2,.5),Ie(this.A,3,.3),Ie(this.R,2,.5),Ie(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return ct(this.m,Ft,1)}set baseOptions(t){Le(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Ie(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Ie(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Ie(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Ie(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Ie(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Ie(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Ie(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,Xm(this),Fi(this,t,i),$m(this)}xa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,Xm(this),Ui(this,t,s,e),$m(this)}o(){var t=new Jn;Ht(t,"input_frames_image"),dt(t,"pose_landmarks"),dt(t,"pose_world_landmarks"),dt(t,"face_landmarks"),dt(t,"left_hand_landmarks"),dt(t,"left_hand_world_landmarks"),dt(t,"right_hand_landmarks"),dt(t,"right_hand_world_landmarks");var e=new hi,n=new im;Kn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))He(s,2,Ul(r,0,Wa));else{if(!(typeof r=="string"||r instanceof Ai||Hu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Rr(s,2,Pl(r,!1),tr())}})(n,this.m.h());var i=new Nn;Kn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),fl(i,8,im,n),Nt(i,"IMAGE:input_frames_image"),lt(i,"POSE_LANDMARKS:pose_landmarks"),lt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),lt(i,"FACE_LANDMARKS:face_landmarks"),lt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),lt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),lt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),lt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),ui(t,i),Id(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{Qo(s,this.i.poseLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=Pr(s),a.push(Lr(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ce(this,s)}),this.outputPoseSegmentationMasks&&(lt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Al(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[Cl(this,s,!0,!this.G)],Ce(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ce(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{Qo(s,this.i.faceLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ce(this,s)}),this.outputFaceBlendshapes&&(dt(t,"extra_blendshapes"),lt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=Kl(s),a.push(Td(s.h()??[]))),Ce(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ce(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{Qo(s,this.i.leftHandLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=Pr(s),a.push(Lr(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{Qo(s,this.i.rightHandLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=Pr(s),a.push(Lr(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ce(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};nt.prototype.detectForVideo=nt.prototype.xa,nt.prototype.detect=nt.prototype.ea,nt.prototype.setOptions=nt.prototype.C,nt.createFromModelPath=function(t,e){return Ni(nt,t,e)},nt.createFromModelBuffer=function(t,e){return Di(nt,t,e)},nt.createFromOptions=function(t,e){return Li(nt,t,e)},nt.HAND_CONNECTIONS=Vd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",nt.HAND_CONNECTIONS),nt.POSE_CONNECTIONS=g_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",nt.POSE_CONNECTIONS),nt.FACE_LANDMARKS_LIPS=Ud,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",nt.FACE_LANDMARKS_LIPS),nt.FACE_LANDMARKS_LEFT_EYE=Od,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",nt.FACE_LANDMARKS_LEFT_EYE),nt.FACE_LANDMARKS_LEFT_EYEBROW=Bd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",nt.FACE_LANDMARKS_LEFT_EYEBROW),nt.FACE_LANDMARKS_LEFT_IRIS=d_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",nt.FACE_LANDMARKS_LEFT_IRIS),nt.FACE_LANDMARKS_RIGHT_EYE=kd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",nt.FACE_LANDMARKS_RIGHT_EYE),nt.FACE_LANDMARKS_RIGHT_EYEBROW=zd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",nt.FACE_LANDMARKS_RIGHT_EYEBROW),nt.FACE_LANDMARKS_RIGHT_IRIS=f_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",nt.FACE_LANDMARKS_RIGHT_IRIS),nt.FACE_LANDMARKS_FACE_OVAL=Gd,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",nt.FACE_LANDMARKS_FACE_OVAL),nt.FACE_LANDMARKS_CONTOURS=p_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",nt.FACE_LANDMARKS_CONTOURS),nt.FACE_LANDMARKS_TESSELATION=m_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",nt.FACE_LANDMARKS_TESSELATION);$n=class extends jn{constructor(t,e){super(new Pi(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},Le(t=this.i=new Vg,0,1,e=new Ft)}D(){return"ImageClassifier"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return Le(this.i,0,2,Pu(t,ct(this.i,Sd,2))),this.v(t)}u(t,e){return this.m={classifications:[]},Fi(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},Ui(this,t,n,e),this.m}o(){var t=new Jn;Ht(t,"input_image"),Ht(t,"norm_rect"),dt(t,"classifications");var e=new hi;ss(e,Py,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Nt(n,"IMAGE:input_image"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"CLASSIFICATIONS:classifications"),n.C(e),ui(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=Vy(_y(i)),Ce(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};$n.prototype.classifyForVideo=$n.prototype.A,$n.prototype.classify=$n.prototype.u,$n.prototype.setOptions=$n.prototype.C,$n.createFromModelPath=function(t,e){return Ni($n,t,e)},$n.createFromModelBuffer=function(t,e){return Di($n,t,e)},$n.createFromOptions=function(t,e){return Li($n,t,e)};Ln=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!0),this.i=new Hg,this.embeddings={embeddings:[]},Le(t=this.i,0,1,e=new Ft)}D(){return"ImageEmbedder"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){var e=this.i,n=ct(this.i,um,2);return n=n?T0(n):new um,t.l2Normalize!==void 0?He(n,1,cl(t.l2Normalize)):"l2Normalize"in t&&He(n,1),t.quantize!==void 0?He(n,2,cl(t.quantize)):"quantize"in t&&He(n,2),Le(e,0,2,n),this.v(t)}m(t,e){return Fi(this,t,e),this.embeddings}u(t,e,n){return Ui(this,t,n,e),this.embeddings}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect"),dt(t,"embeddings_out");var e=new hi;ss(e,Ly,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"EMBEDDINGS:embeddings_out"),n.C(e),ui(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=Sy(i),this.embeddings=(function(r){return{embeddings:hr(r,yy,1).map(a=>{var o={headIndex:Yn(a,3)??0??-1,headName:nn(At(a,4))??""??""};if(I0(a,1,sl))a=qs(a=Eu(a,vy,1,sl),1,Dn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=Eu(a,xy,2,sl)?.h()?.j()??l}return o}),timestampMs:Yg(At(r,2,void 0,ul)??C0)}})(i),Ce(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Ln.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=mm(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=mm(pm(t.quantizedEmbedding),pm(e.quantizedEmbedding))}return t},Ln.prototype.embedForVideo=Ln.prototype.u,Ln.prototype.embed=Ln.prototype.m,Ln.prototype.setOptions=Ln.prototype.C,Ln.createFromModelPath=function(t,e){return Ni(Ln,t,e)},Ln.createFromModelBuffer=function(t,e){return Di(Ln,t,e)},Ln.createFromOptions=function(t,e){return Li(Ln,t,e)};Gu=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};Gu.prototype.close=Gu.prototype.close;ln=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new Xg,this.I=new Dy,Le(this.i,0,3,this.I),Le(t=this.i,0,1,e=new Ft)}D(){return"ImageSegmenter"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?He(this.i,2,Zi(t.displayNamesLocale)):"displayNamesLocale"in t&&He(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){u2(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,qm(this),Fi(this,t,i),Ym(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,qm(this),Ui(this,t,s,e),Ym(this)}A(){return this.u}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect");var e=new hi;ss(e,Fy,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),n.C(e),ui(t,n),Id(this,t),this.outputConfidenceMasks&&(dt(t,"confidence_masks"),lt(n,"CONFIDENCE_MASKS:confidence_masks"),Al(this,"confidence_masks"),this.h.ta("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Cl(this,r,!0,!this.m)),Ce(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ce(this,i)})),this.outputCategoryMask&&(dt(t,"category_mask"),lt(n,"CATEGORY_MASK:category_mask"),Al(this,"category_mask"),this.h.sa("category_mask",(i,s)=>{this.categoryMask=Cl(this,i,!1,!this.m),Ce(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ce(this,i)})),dt(t,"quality_scores"),lt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Ce(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};ln.prototype.getLabels=ln.prototype.A,ln.prototype.segmentForVideo=ln.prototype.G,ln.prototype.segment=ln.prototype.segment,ln.prototype.setOptions=ln.prototype.C,ln.createFromModelPath=function(t,e){return Ni(ln,t,e)},ln.createFromModelBuffer=function(t,e){return Di(ln,t,e)},ln.createFromOptions=function(t,e){return Li(ln,t,e)};d2={0:0,1:1,2:2,3:3};bn=class extends Tl{constructor(t,e){super(new n2(t,e)),this.u=new dr,this.delegate="CPU",this.i=0,this.baseOptions=new Ft,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Rd(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ga:t.length,width:e,height:n});var s=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,s),this.m=s,!this.l._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(l){l=l.map(({isCompleted:h,brushMode:d,point:u})=>{d=d2[d]??0,u=u.map(({x:_,y})=>{var g=new Uy;return Rr(g,1,_==null?_:yu(_),0),Rr(g,2,y==null?y:yu(y),0),g});var f=new Oy;return Rr(f,3,cl(h),!1),Rr(f,1,es(d),0),wu(f,2,u),f});var c=new By;return wu(c,1,l),ky(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(r=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.j?.ma(a);let l=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,r,this.l.HEAPU32[s/4]/4);let h=new Float32Array(o);if(o=l*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new zt([h],!0,!1,this.h.l.canvas??void 0,this.u,l,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),r!==0&&this.l._free(r)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new Ml;if(this.delegate==="GPU"){var e=new vg;Ji(t,2,Qi,e)}else ci(e=new oy,1,4),Ji(t,1,Qi,e);if(Le(this.baseOptions,0,3,t),t=by(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};bn.prototype.close=bn.prototype.close,bn.prototype.segment=bn.prototype.segment,bn.prototype.setImage=bn.prototype.G,bn.prototype.setOptions=bn.prototype.C,bn.createFromModelPath=async function(t,e){var{O:n,value:i}=await Dr(t,e,()=>er());return rl(bn,gu(),n,{baseOptions:{modelAssetPath:i}})},bn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await Dr(t,e,()=>er());return rl(bn,gu(),n,{baseOptions:{modelAssetBuffer:i}})},bn.createFromOptions=async function(t,e){var{O:n,value:i}=await Dr(t,e,()=>er());return t=i.canvas??gu(),rl(bn,t,n,i)};It=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new Hy,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){Yi(this),Fa(t),Km(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){Yi(this),Fa(t),jm(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){Yi(this),Fa(t),Km(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){Yi(this),Fa(t),jm(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return Yi(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){Yi(this),Fa(t),Rl(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){Yi(this),Rl(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(Yi(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,o){if(typeof ImageData<"u"?o instanceof ImageData:"data"in o)return o;var l=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoWidth:o.width,c=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoHeight:o.height;if(l<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(l,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===l&&a.o.height===c||(a.o.width=l,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,l,c),a.v.drawImage(o,0,0,l,c),a.v.getImageData(0,0,l,c)})(this,t);t=n.width;var i=n.height,s=n.data,r=s.byteLength;if(!(s instanceof Uint8ClampedArray)||t<=0||i<=0||r!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,o){return new Promise((l,c)=>{a.j.push(()=>{o().then(l,c).finally(()=>{a.h=!1,gm(a)})}),gm(a)})})(this.U,()=>(async function(a,o,l){Yi(a);var c=o.width,h=o.height,d=(o=o.data).byteLength;d>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=sr(a.h,d),a.F=d),a.h.HEAPU8.set(o,a.j),a.A=!0;try{var u=a.J++;a.delegate==="GPU"?a.i?.la(u):a.i?.ka(u);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,d,c,h,l],{async:!0})}catch(w){throw a.D.length=0,w}if(!f)throw Error(`trackForVideo() failed: ${Hd(a)}`);a.D.length=0,a.i?.ma(u);let _=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),y=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),g=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),p=sr(a.h,28);c=p+4,h=[];try{for(u=0;u<_;++u){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,u,p,c]))throw Error(`trackForVideo() failed to read object ${u}.`);f=c>>2;let w,A=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,u]);if(A&&y>0&&g>0){let S=new Uint8ClampedArray(y*g*4);S.set(a.h.HEAPU8.subarray(A,A+S.length)),w=new ImageData(S,y,g)}h.push({id:a.h.HEAP32[p>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:w})}}finally{a.h._free(p)}let b,T=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(T&&y>0&&g>0){let w=new Uint8ClampedArray(y*g*4);w.set(a.h.HEAPU8.subarray(T,T+w.length)),b=new ImageData(w,y,g)}return{objects:h,categoryMask:b,timestampMs:l}}finally{if(a.A=!1,a.m)try{Zm(a)}catch(_){console.error("MaskTracker.close() failed:",_)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||Zm(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};It.prototype.close=It.prototype.close,It.prototype.trackForVideo=It.prototype.R,It.prototype.reset=It.prototype.K,It.prototype.removeObject=It.prototype.I,It.prototype.supportsStrokes=It.prototype.M,It.prototype.updateObjectFromStrokes=It.prototype.ea,It.prototype.updateObject=It.prototype.ca,It.prototype.addObjectFromStrokes=It.prototype.L,It.prototype.addObject=It.prototype.G,It.createFromModelBuffer=function(t,e,n="GPU"){return _u(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},It.createFromModelPath=function(t,e,n="GPU"){return _u(t,{baseOptions:{modelAssetPath:e,delegate:n}})},It.createFromOptions=_u;qn=class extends jn{constructor(t,e){super(new Pi(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Le(t=this.i=new $g,0,1,e=new Ft)}D(){return"ObjectDetector"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?He(this.i,2,Zi(t.displayNamesLocale)):"displayNamesLocale"in t&&He(this.i,2),t.maxResults!==void 0?ci(this.i,3,t.maxResults):"maxResults"in t&&He(this.i,3),t.scoreThreshold!==void 0?Ie(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&He(this.i,4),t.categoryAllowlist!==void 0?pl(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&He(this.i,5),t.categoryDenylist!==void 0?pl(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&He(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},Fi(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},Ui(this,t,n,e),this.m}o(){var t=new Jn;Ht(t,"input_frame_gpu"),Ht(t,"norm_rect"),dt(t,"detections");var e=new hi;ss(e,zy,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Nt(n,"IMAGE:input_frame_gpu"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"DETECTIONS:detections"),n.C(e),ui(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=Cg(r),this.m.detections.push(Kg(i));Ce(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};qn.prototype.detectForVideo=qn.prototype.A,qn.prototype.detect=qn.prototype.u,qn.prototype.setOptions=qn.prototype.C,qn.createFromModelPath=function(t,e){return Ni(qn,t,e)},qn.createFromModelBuffer=function(t,e){return Di(qn,t,e)},qn.createFromOptions=function(t,e){return Li(qn,t,e)};Vu=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};Vu.prototype.close=Vu.prototype.close;wn=class extends jn{constructor(t,e){super(new Pi(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Le(t=this.i=new qg,0,1,e=new Ft),this.A=new zg,Le(this.i,0,3,this.A),this.m=new kg,Le(this.i,0,2,this.m),ci(this.m,4,1),Ie(this.m,2,.5),Ie(this.A,2,.5),Ie(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numPoses"in t&&ci(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Ie(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Ie(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Ie(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,Jm(this),Fi(this,t,i),Qm(this)}I(t,e,n,i){var s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,Jm(this),Ui(this,t,s,e),Qm(this)}o(){var t=new Jn;Ht(t,"image_in"),Ht(t,"norm_rect"),dt(t,"normalized_landmarks"),dt(t,"world_landmarks"),dt(t,"segmentation_masks");var e=new hi;ss(e,Gy,this.i);var n=new Nn;Kn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"NORM_LANDMARKS:normalized_landmarks"),lt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),ui(t,n),Id(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=Qa(r),this.landmarks.push(eo(i));Ce(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ce(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Pr(r),this.worldLandmarks.push(Lr(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ce(this,i)}),this.outputSegmentationMasks&&(lt(n,"SEGMENTATION_MASK:segmentation_masks"),Al(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Cl(this,r,!0,!this.u)),Ce(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ce(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};wn.prototype.detectForVideo=wn.prototype.I,wn.prototype.detect=wn.prototype.G,wn.prototype.setOptions=wn.prototype.C,wn.createFromModelPath=function(t,e){return Ni(wn,t,e)},wn.createFromModelBuffer=function(t,e){return Di(wn,t,e)},wn.createFromOptions=function(t,e){return Li(wn,t,e)},wn.POSE_CONNECTIONS=g_,xt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",wn.POSE_CONNECTIONS)});function Xd(t){return typeof t=="function"?Zr=t:typeof globalThis<"u"&&typeof globalThis.ModuleFactory=="function"&&(Zr=globalThis.ModuleFactory),Zr}function p2(){if(Zr||Xd(),!Zr)throw new Error("MediaPipe ModuleFactory not found. Ensure assets/mediapipe/wasm/vision_wasm_internal.js loads before the engine.");return Zr}async function Wd(t,e,n){try{let i=await fetch(t);if(!i.ok)throw new Error(`HTTP ${i.status} for ${t}`);return new Uint8Array(await i.arrayBuffer())}catch(i){if(typeof n=="function"){let s=await n(e);if(s)return new Uint8Array(s)}throw i}}var Zr,Ql,$d=ai(()=>{v_();Zr=typeof globalThis<"u"&&globalThis.ModuleFactory?globalThis.ModuleFactory:null;Ql=class{constructor({baseUrl:e,assetFetcher:n=null,onStatus:i=()=>{}}){this.baseUrl=e.replace(/\/+$/,""),this.assetFetcher=n,this.onStatus=i,this.faceLandmarker=null,this.handLandmarker=null,this.imageSegmenter=null,this.ready=!1,this.loading=!1,this.delegate="GPU",this.lastError=null,this.lastTimestampMs=-1,this.lastSegTimeMs=0,this.segIntervalMs=33,this.latest={faceLandmarks:null,faceMatrix:null,hands:[],handedness:[],personMask:null,maskWidth:0,maskHeight:0,trackingActive:!1}}async init(){if(!(this.ready||this.loading)){this.loading=!0,this.lastError=null;try{this.onStatus({phase:"loading",message:"Loading local MediaPipe WASM & models\u2026"});let e=p2(),n=`${this.baseUrl}/wasm/vision_wasm_internal.wasm`,[i,s,r]=await Promise.all([Wd(`${this.baseUrl}/face_landmarker.task`,"assets/mediapipe/face_landmarker.task",this.assetFetcher),Wd(`${this.baseUrl}/hand_landmarker.task`,"assets/mediapipe/hand_landmarker.task",this.assetFetcher),Wd(`${this.baseUrl}/selfie_segmenter.tflite`,"assets/mediapipe/selfie_segmenter.tflite",this.assetFetcher)]),a=()=>(globalThis.ModuleFactory=e,{wasmLoaderPath:"",wasmBinaryPath:n}),o=async l=>{let c=await st.createFromOptions(a(),{baseOptions:{modelAssetBuffer:i.slice(),delegate:l},runningMode:"VIDEO",numFaces:1,outputFacialTransformationMatrixes:!0,outputFaceBlendshapes:!1,minFaceDetectionConfidence:.45,minFacePresenceConfidence:.45,minTrackingConfidence:.45}),h=await on.createFromOptions(a(),{baseOptions:{modelAssetBuffer:s.slice(),delegate:l},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45}),d=await ln.createFromOptions(a(),{baseOptions:{modelAssetBuffer:r.slice(),delegate:l},runningMode:"VIDEO",outputCategoryMask:!1,outputConfidenceMasks:!0});return{face:c,hand:h,seg:d}};try{let l=await o("GPU");this.faceLandmarker=l.face,this.handLandmarker=l.hand,this.imageSegmenter=l.seg,this.delegate="GPU"}catch(l){console.warn("[MCM] MediaPipe GPU delegate failed, falling back to CPU:",l);let c=await o("CPU");this.faceLandmarker=c.face,this.handLandmarker=c.hand,this.imageSegmenter=c.seg,this.delegate="CPU"}finally{try{globalThis.ModuleFactory=void 0}catch{}}this.ready=!0,this.onStatus({phase:"ready",delegate:this.delegate,message:`Tracking ready (${this.delegate})`})}catch(e){this.lastError=e?.message||String(e),console.error("[MCM] MediaPipe init failed:",e),this.onStatus({phase:"error",message:`Tracking error: ${this.lastError}`})}finally{this.loading=!1}}}detect(e,n,i=!1){if(!this.ready||!e||e.readyState<2||e.videoWidth===0)return this.latest;let s=Math.max(n,this.lastTimestampMs+1);this.lastTimestampMs=s;try{let r=this.faceLandmarker.detectForVideo(e,s);r?.faceLandmarks?.length?(this.latest.faceLandmarks=r.faceLandmarks[0],this.latest.faceMatrix=r.facialTransformationMatrixes?.[0]?.data||null):(this.latest.faceLandmarks=null,this.latest.faceMatrix=null);let a=this.handLandmarker.detectForVideo(e,s);this.latest.hands=a?.landmarks||[],this.latest.handedness=a?.handedness||[],i&&this.imageSegmenter&&s-this.lastSegTimeMs>=this.segIntervalMs&&(this.lastSegTimeMs=s,this.imageSegmenter.segmentForVideo(e,s,o=>{let l=o?.confidenceMasks;if(l&&l.length>0){let c=l[0],h=c.getAsFloat32Array();(!this.latest.personMask||this.latest.personMask.length!==h.length)&&(this.latest.personMask=new Float32Array(h.length)),this.latest.personMask.set(h),this.latest.maskWidth=c.width,this.latest.maskHeight=c.height}})),this.latest.trackingActive=!0}catch(r){console.warn("[MCM] Frame detection error:",r)}return this.latest}dispose(){this.ready=!1;try{this.faceLandmarker?.close(),this.handLandmarker?.close(),this.imageSegmenter?.close()}catch{}this.faceLandmarker=null,this.handLandmarker=null,this.imageSegmenter=null}}});function os(t,e){let n=t.x-e.x,i=t.y-e.y;return Math.hypot(n,i)}function qd(t,e,n,i){let s=t[0],r=os(t[e],s),a=os(t[n],s),o=os(t[i],s);return r>a*1.07&&r>o*1.18}function y_(t,e,n){let i=t[0];return os(t[e],i)<os(t[n],i)*1.12}function m2(t,e){if(!t||!e||e.length===0)return null;let n=t[127]||t[234]||t[33],i=t[356]||t[454]||t[263],r=Math.max(.06,os(n,i))*.65;for(let a of e){let o=qd(a,8,6,5),l=qd(a,12,10,9),c=y_(a,16,14),h=y_(a,20,18);if(o&&l&&(c||h)){let d={x:(a[8].x+a[12].x)*.5,y:(a[8].y+a[12].y)*.5},u=os(d,n),f=os(d,i);if(u<r||f<r)return u<f?n:i}}return null}var ec,S_=ai(()=>{Ia();ec=class{constructor(){this.holdStartMs=null,this.holdingPowerId=null,this.holdAnchor=null,this.cooldownUntilMs=0,this.spinTrail=[],this.lastCircleCenter=null,this.lastCircleRadius=.14}resetHold(){this.holdStartMs=null,this.holdingPowerId=null,this.holdAnchor=null}_updateSpinTrail(e,n){if(this.spinTrail=this.spinTrail.filter(d=>n-d.t<1050),!e||e.length===0)return null;let i=null;for(let d of e)if(qd(d,8,6,5)){i=d[8];break}if(!i)return null;let s=this.spinTrail[this.spinTrail.length-1];if((!s||os(s,i)>.008)&&this.spinTrail.push({x:i.x,y:i.y,t:n}),this.spinTrail.length<10)return null;let r=0,a=0;for(let d of this.spinTrail)r+=d.x,a+=d.y;r/=this.spinTrail.length,a/=this.spinTrail.length;let o=0;for(let d of this.spinTrail)o+=Math.hypot(d.x-r,d.y-a);if(o/=this.spinTrail.length,o<.045||o>.34)return null;let l=0,c=0,h=Math.atan2(this.spinTrail[0].y-a,this.spinTrail[0].x-r);for(let d=0;d<this.spinTrail.length;d++){let u=this.spinTrail[d],f=Math.hypot(u.x-r,u.y-a);if(l+=Math.abs(f-o)/o,d>0){let _=Math.atan2(u.y-a,u.x-r),y=_-h;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;c+=y,h=_}}return l/=this.spinTrail.length,l<.45&&Math.abs(c)>Math.PI*1.05?(this.lastCircleCenter={x:r,y:a},this.lastCircleRadius=o,{x:r,y:a,radius:o}):null}update({tracking:e,activePowerId:n,enabled:i,nowMs:s}){let r={triggeredPowerId:null,holdingPowerId:null,progress:0,anchor:null,spinCenter:this.lastCircleCenter,spinRadius:this.lastCircleRadius};if(!i||!e||s<this.cooldownUntilMs)return this.resetHold(),r;let a=null,o=null;if(n==="optic-blast")o=m2(e.faceLandmarks,e.hands),o&&(a="optic-blast");else if(n==="sorcerer-portal"){let l=this._updateSpinTrail(e.hands,s);l&&(a="sorcerer-portal",o={x:l.x,y:l.y},r.spinCenter=o,r.spinRadius=l.radius)}if(a){this.holdingPowerId!==a&&(this.holdingPowerId=a,this.holdStartMs=s),this.holdAnchor=o;let l=s-this.holdStartMs,c=Math.min(1,l/600);r.holdingPowerId=a,r.progress=c,r.anchor=o,l>=600&&(r.triggeredPowerId=a,this.cooldownUntilMs=s+1800,this.spinTrail=[],this.resetHold())}else this.resetHold();return r}}});var tc,M_=ai(()=>{Ia();tc=class{constructor(){this.cleanCanvas=document.createElement("canvas"),this.cleanCtx=this.cleanCanvas.getContext("2d"),this.hasCleanBg=!1,this.personCanvas=document.createElement("canvas"),this.personCtx=this.personCanvas.getContext("2d"),this.maskCanvas=document.createElement("canvas"),this.maskCtx=this.maskCanvas.getContext("2d"),this.maskImageData=null,this.countdownActive=!1,this.countdownEndMs=0,this.lastDisplayedSec=0,this.flashAlpha=0,this.onStateChange=()=>{}}startCountdown(e=3){this.countdownActive=!0,this.countdownEndMs=performance.now()+e*1e3,this.lastDisplayedSec=e,this.onStateChange({countdownActive:!0,countdownSec:e,hasCleanBg:this.hasCleanBg})}cancelCountdown(){this.countdownActive&&(this.countdownActive=!1,this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:this.hasCleanBg}))}clear(){this.hasCleanBg=!1,this.cleanCtx.clearRect(0,0,this.cleanCanvas.width,this.cleanCanvas.height),this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:!1})}captureNow(e){return!e||e.videoWidth===0||e.videoHeight===0?!1:(this.cleanCanvas.width=e.videoWidth,this.cleanCanvas.height=e.videoHeight,this.cleanCtx.drawImage(e,0,0,e.videoWidth,e.videoHeight),this.hasCleanBg=!0,this.countdownActive=!1,this.flashAlpha=.85,this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:!0,justCaptured:!0}),!0)}update(e,n,i){if(this.flashAlpha>0&&(this.flashAlpha=Math.max(0,this.flashAlpha-i*2.8)),!this.countdownActive)return 0;let s=this.countdownEndMs-n;if(s<=0)return this.captureNow(e),0;let r=Math.ceil(s/1e3);return r!==this.lastDisplayedSec&&(this.lastDisplayedSec=r,this.onStateChange({countdownActive:!0,countdownSec:r,hasCleanBg:this.hasCleanBg})),s/1e3}extractPersonCanvas(e,n,i,s){let r=e.videoWidth,a=e.videoHeight;if(!r||!a)return null;if((this.personCanvas.width!==r||this.personCanvas.height!==a)&&(this.personCanvas.width=r,this.personCanvas.height=a),!n||!i||!s)return this.personCtx.clearRect(0,0,r,a),this.personCtx.drawImage(e,0,0,r,a),this.personCanvas;(this.maskCanvas.width!==i||this.maskCanvas.height!==s)&&(this.maskCanvas.width=i,this.maskCanvas.height=s,this.maskImageData=this.maskCtx.createImageData(i,s));let o=this.maskImageData.data,l=i*s;for(let h=0;h<l;h++){let u=(n[h]-.35)/.38;u<0?u=0:u>1&&(u=1),u=u*u*(3-2*u);let f=h*4;o[f]=255,o[f+1]=255,o[f+2]=255,o[f+3]=Math.round(u*255)}this.maskCtx.putImageData(this.maskImageData,0,0);let c=this.personCtx;return c.save(),c.globalCompositeOperation="source-over",c.clearRect(0,0,r,a),c.drawImage(e,0,0,r,a),c.globalCompositeOperation="destination-in",c.filter="blur(2px)",c.drawImage(this.maskCanvas,0,0,r,a),c.restore(),this.personCanvas}drawCleanBackground(e,n,i,s=null){if(this.hasCleanBg&&this.cleanCanvas.width>0){e.drawImage(this.cleanCanvas,0,0,n,i);return}if(s&&s.videoWidth>0)e.save(),e.filter="blur(18px) brightness(0.35)",e.drawImage(s,-20,-20,n+40,i+40),e.restore();else{let r=e.createRadialGradient(n*.5,i*.45,n*.08,n*.5,i*.5,n*.75);r.addColorStop(0,"#1d2230"),r.addColorStop(1,"#07090e"),e.fillStyle=r,e.fillRect(0,0,n,i)}}}});function _2(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function x2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function uo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Pv(){let t=uo("canvas");return t.style.display="block",t}function Zf(...t){let e="THREE."+t.shift();pa?pa("log",e,...t):console.log(e,...t)}function Lv(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ke(...t){t=Lv(t);let e="THREE."+t.shift();if(pa)pa("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Be(...t){t=Lv(t);let e="THREE."+t.shift();if(pa)pa("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function zi(...t){let e=t.join(" ");e in b_||(b_[e]=!0,ke(...t))}function Dv(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function wa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function Jf(t,e){return(t%e+e)%e}function y2(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function S2(t,e,n){return t!==e?(n-t)/(e-t):0}function oo(t,e,n){return(1-n)*t+n*e}function M2(t,e,n,i){return oo(t,e,1-Math.exp(-n*i))}function b2(t,e=1){return e-Math.abs(Jf(t,e*2)-e)}function w2(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function E2(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function A2(t,e){return t+Math.floor(Math.random()*(e-t+1))}function T2(t,e){return t+Math.random()*(e-t)}function C2(t){return t*(.5-Math.random())}function R2(t){t!==void 0&&(w_=t);let e=w_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function I2(t){return t*ao}function P2(t){return t*ma}function L2(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function D2(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function Go(t){return Math.pow(2,Math.floor(Math.log2(t)))}function N2(t,e,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":t.set(o*h,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*_,l*f,o*c);break;case"YXY":t.set(l*f,o*h,l*_,o*c);break;case"ZYZ":t.set(l*_,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qf(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Qf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Uv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Qf(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}function F2(){let t={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[co]:{primaries:e,whitePoint:i,transfer:ho,toXYZ:A_,fromXYZ:T_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:A_,fromXYZ:T_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),t}function fs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ua(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function jd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Gc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function tf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function hf(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){mr.fromArray(t,r);let o=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),l=e.dot(mr),c=n.dot(mr),h=i.dot(mr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function J2(t,e,n,i,s,r,a,o){let l;if(e.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;yc.copy(o),yc.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(yc);return c<n.near||c>n.far?null:{distance:c,point:yc.clone(),object:t}}function Sc(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,fc),t.getVertexAttribute("position",l,pc),t.getVertexAttribute("position",c,mc);let h=J2(t,e,n,i,fc,pc,mc,G_);if(h){let d=new z;go.getBarycoord(G_,fc,pc,mc,d),s&&(t.getVertexAttribute("uv",o,gc),t.getVertexAttribute("uv",l,_c),t.getVertexAttribute("uv",c,vc),h.uv=new Ke().addScaledVector(gc,d.x).addScaledVector(_c,d.y).addScaledVector(vc,d.z)),r&&(t.getVertexAttribute("uv1",o,gc),t.getVertexAttribute("uv1",l,_c),t.getVertexAttribute("uv1",c,vc),h.uv1=new Ke().addScaledVector(gc,d.x).addScaledVector(_c,d.y).addScaledVector(vc,d.z)),a&&(t.getVertexAttribute("normal",o,B_),t.getVertexAttribute("normal",l,k_),t.getVertexAttribute("normal",c,z_),h.normal=new z().addScaledVector(B_,d.x).addScaledVector(k_,d.y).addScaledVector(z_,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new z,materialIndex:0};go.getNormal(fc,pc,mc,u.normal),h.face=u,h.barycoord=d}return h}function W_(t,e,n,i,s,r,a){let o=Sf.distanceSqToPoint(t);if(o<n){let l=new z;Sf.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function br(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(X_(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(X_(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function un(t){let e={};for(let n=0;n<t.length;n++){let i=br(t[n]);for(let s in i)e[s]=i[s]}return e}function X_(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function eS(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function ep(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function la(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ec(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function kv(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function iS(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function sS(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=kv(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=iS(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function $_(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function q_(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}function ip(t,e,n,i){let s=fS(i);switch(n){case Wf:return t*e;case $f:return t*e/s.components*s.byteLength;case dh:return t*e/s.components*s.byteLength;case Vs:return t*e*2/s.components*s.byteLength;case fh:return t*e*2/s.components*s.byteLength;case Xf:return t*e*3/s.components*s.byteLength;case Mi:return t*e*4/s.components*s.byteLength;case ph:return t*e*4/s.components*s.byteLength;case Fo:case Uo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Bo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case gh:case vh:return Math.max(t,16)*Math.max(e,8)/4;case mh:case _h:return Math.max(t,8)*Math.max(e,8)/2;case xh:case yh:case Mh:case bh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Sh:case ko:case wh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ah:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ph:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Lh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Dh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Fh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Uh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Oh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Bh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case kh:case zh:case Gh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Vh:case Hh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case zo:case Wh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fS(t){switch(t){case In:case zf:return{byteLength:1,components:1};case ba:case Gf:case Si:return{byteLength:2,components:1};case hh:case uh:return{byteLength:2,components:4};case yi:case ch:case ni:return{byteLength:4,components:1};case Vf:case Hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var J_,Ef,Q_,Lo,ev,ya,zs,yn,Rn,xr,Sa,Ma,Af,Tf,tv,yr,nv,iv,sv,rv,av,ov,lv,cv,Cf,Rf,hv,uv,dv,fv,pv,mv,gv,_v,vv,Pc,Lc,Dc,da,Nc,Fc,Uc,Oc,If,xv,yv,Hi,Pf,Lf,Df,Nf,Ff,Uf,Of,Bf,gs,Gs,Do,No,Bc,ki,kc,Tt,lh,kf,xn,Sv,Sr,In,zf,Gf,ba,ch,yi,ni,Si,hh,uh,Mr,Vf,Hf,Wf,Xf,Mi,Gi,Wi,$f,dh,Vs,fh,ph,Fo,Uo,Oo,Bo,mh,gh,_h,vh,xh,yh,Sh,Mh,bh,ko,wh,Eh,Ah,Th,Ch,Rh,Ih,Ph,Lh,Dh,Nh,Fh,Uh,Oh,Bh,kh,zh,Gh,Vh,Hh,zo,Wh,lo,zc,Rc,_f,vf,xf,yf,Mv,Xh,bv,_s,On,co,ho,ht,Ic,wv,Ev,Av,Tv,qf,Cv,Rv,Yf,Kf,Iv,jf,ei,fa,v2,b_,pa,Nv,Vi,cn,w_,ao,ma,$h,Ke,En,z,Yd,E_,Ge,Kd,A_,T_,it,Jr,Gc,U2,ga,O2,Zd,An,gt,Vc,kn,fo,Hc,pt,Qr,fi,B2,k2,Rs,nc,Fn,C_,R_,xi,po,z2,I_,ea,ls,ic,no,G2,V2,P_,L_,D_,N_,H2,ta,Jd,Qd,ef,Tn,vi,W2,_a,Ov,pi,fr,je,hn,mo,mi,cs,nf,hs,na,ia,F_,sf,rf,af,of,lf,cf,go,Ds,us,gi,sc,sa,ra,aa,Is,Ps,pr,io,rc,ac,mr,X2,Wt,oc,$2,Bn,_o,vo,vn,q2,so,uf,vr,Y2,Qn,df,oa,Un,ro,Oi,lc,cc,ti,ff,K2,j2,_i,Z2,ps,ds,pf,hc,uc,xo,Wc,U_,gr,dc,O_,fc,pc,mc,B_,k_,z_,gc,_c,vc,mf,xc,G_,yc,sn,Xc,_r,Q2,Mc,Ns,V_,$c,va,H_,Sf,bc,wc,yo,So,ms,Mo,bo,Fs,wo,Us,Bv,tS,nS,Cn,qc,Eo,Yc,Kc,Os,jc,Zc,Jc,Qc,zn,Bs,eh,th,nh,Ao,ks,ih,sh,zv,rh,To,gf,Y_,K_,ah,Ac,Tc,Bi,Co,Ls,j_,Z_,_n,Ro,Mf,Io,Po,ca,ha,xa,oh,tp,rS,np,aS,oS,lS,cS,hS,uS,dS,Cc,bf,St,BT,wf,sp=ai(()=>{J_=0,Ef=1,Q_=2,Lo=1,ev=2,ya=3,zs=0,yn=1,Rn=2,xr=0,Sa=1,Ma=2,Af=3,Tf=4,tv=5,yr=100,nv=101,iv=102,sv=103,rv=104,av=200,ov=201,lv=202,cv=203,Cf=204,Rf=205,hv=206,uv=207,dv=208,fv=209,pv=210,mv=211,gv=212,_v=213,vv=214,Pc=0,Lc=1,Dc=2,da=3,Nc=4,Fc=5,Uc=6,Oc=7,If=0,xv=1,yv=2,Hi=0,Pf=1,Lf=2,Df=3,Nf=4,Ff=5,Uf=6,Of=7,Bf=300,gs=301,Gs=302,Do=303,No=304,Bc=1e3,ki=1001,kc=1002,Tt=1003,lh=1004,kf=1005,xn=1006,Sv=1007,Sr=1008,In=1009,zf=1010,Gf=1011,ba=1012,ch=1013,yi=1014,ni=1015,Si=1016,hh=1017,uh=1018,Mr=1020,Vf=35902,Hf=35899,Wf=1021,Xf=1022,Mi=1023,Gi=1026,Wi=1027,$f=1028,dh=1029,Vs=1030,fh=1031,ph=1033,Fo=33776,Uo=33777,Oo=33778,Bo=33779,mh=35840,gh=35841,_h=35842,vh=35843,xh=36196,yh=37492,Sh=37496,Mh=37488,bh=37489,ko=37490,wh=37491,Eh=37808,Ah=37809,Th=37810,Ch=37811,Rh=37812,Ih=37813,Ph=37814,Lh=37815,Dh=37816,Nh=37817,Fh=37818,Uh=37819,Oh=37820,Bh=37821,kh=36492,zh=36494,Gh=36495,Vh=36283,Hh=36284,zo=36285,Wh=36286,lo=2300,zc=2301,Rc=2302,_f=2303,vf=2400,xf=2401,yf=2402,Mv=3200,Xh=0,bv=1,_s="",On="srgb",co="srgb-linear",ho="linear",ht="srgb",Ic=7680,wv=519,Ev=512,Av=513,Tv=514,qf=515,Cv=516,Rv=517,Yf=518,Kf=519,Iv=35044,jf="300 es",ei=2e3,fa=2001;v2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(v2.Float16Array=Float16Array);b_={},pa=null;Nv={[Pc]:Pc,[Dc]:Uc,[Nc]:Nc,[da]:Fc,[Lc]:Lc,[Uc]:Dc,[Oc]:Oc,[Fc]:da},Vi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],w_=1234567,ao=Math.PI/180,ma=180/Math.PI;$h={DEG2RAD:ao,RAD2DEG:ma,generateUUID:wa,clamp:Qe,euclideanModulo:Jf,mapLinear:y2,inverseLerp:S2,lerp:oo,damp:M2,pingpong:b2,smoothstep:w2,smootherstep:E2,randInt:A2,randFloat:T2,randFloatSpread:C2,seededRandom:R2,degToRad:I2,radToDeg:P2,isPowerOfTwo:L2,ceilPowerOfTwo:D2,floorPowerOfTwo:Go,setQuaternionFromProperEuler:N2,normalize:Uv,denormalize:Fv},Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},En=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],_=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==_){let g=l*u+c*f+h*_+d*y;g<0&&(u=-u,f=-f,_=-_,y=-y,g=-g);let p=1-o;if(g<.9995){let b=Math.acos(g),T=Math.sin(b);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T,l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+_*o,d=d*p+y*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return e[n]=o*_+h*d+l*f-c*u,e[n+1]=l*_+h*u+c*d-o*f,e[n+2]=c*_+h*f+o*u-l*d,e[n+3]=h*_-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"YXZ":this._x=u*h*d+c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"ZXY":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d-u*f*_;break;case"ZYX":this._x=u*h*d-c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d+u*f*_;break;case"YZX":this._x=u*h*d+c*f*_,this._y=c*f*d+u*h*_,this._z=c*h*_-u*f*d,this._w=c*h*d-u*f*_;break;case"XZY":this._x=u*h*d-c*f*_,this._y=c*f*d-u*h*_,this._z=c*h*_+u*f*d,this._w=c*h*d+u*f*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(E_.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(E_.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yd.copy(this).projectOnVector(e),this.sub(Yd)}reflect(e){return this.sub(Yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yd=new z,E_=new En,Ge=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],_=i[8],y=s[0],g=s[3],p=s[6],b=s[1],T=s[4],w=s[7],A=s[2],S=s[5],m=s[8];return r[0]=a*y+o*b+l*A,r[3]=a*g+o*T+l*S,r[6]=a*p+o*w+l*m,r[1]=c*y+h*b+d*A,r[4]=c*g+h*T+d*S,r[7]=c*p+h*w+d*m,r[2]=u*y+f*b+_*A,r[5]=u*g+f*T+_*S,r[8]=u*p+f*w+_*m,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,_=n*d+i*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/_;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*n-s*l)*y,e[5]=(s*r-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*r)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kd.makeScale(e,n)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kd.makeRotation(-e)),this}translate(e,n){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Kd=new Ge,A_=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),T_=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=F2();Gc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Jr===void 0&&(Jr=uo("canvas")),Jr.width=e.width,Jr.height=e.height;let s=Jr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Jr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=uo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(fs(n[i]/255)*255):n[i]=fs(n[i]);return{data:n,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U2=0,ga=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=wa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jd(s[a].image)):r.push(jd(s[a]))}else r=jd(s);i.url=r}return n||(e.images[this.uuid]=i),i}};O2=0,Zd=new z,An=class t extends Vi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ki,s=ki,r=xn,a=Sr,o=Mi,l=In,c=t.DEFAULT_ANISOTROPY,h=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=wa(),this.name="",this.source=new ga(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zd).x}get height(){return this.source.getSize(Zd).y}get depth(){return this.source.getSize(Zd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ke(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bc:e.x=e.x-Math.floor(e.x);break;case ki:e.x=e.x<0?0:1;break;case kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bc:e.y=e.y-Math.floor(e.y);break;case ki:e.y=e.y<0?0:1;break;case kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Bf;An.DEFAULT_ANISOTROPY=1;gt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=Qe(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],_=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let T=(c+1)/2,w=(f+1)/2,A=(p+1)/2,S=(h+u)/4,m=(d+y)/4,M=(_+g)/4;return T>w&&T>A?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=S/i,r=m/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=M/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=m/r,s=M/r),this.set(i,s,r,n),this}let b=Math.sqrt((g-_)*(g-_)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-_)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vc=class extends Vi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new gt(0,0,e,n),this.scissorTest=!1,this.viewport=new gt(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new ga(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Vc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},fo=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Hc=class extends An{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,o,l,c,h,d,u,f,_,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,d,u,f,_,y,g)}set(e,n,i,s,r,a,o,l,c,h,d,u,f,_,y,g){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=_,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/Qr.setFromMatrixColumn(e,0).length(),r=1/Qr.setFromMatrixColumn(e,1).length(),a=1/Qr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,_=o*h,y=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+_*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=_+f*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,_=c*h,y=c*d;n[0]=u+y*o,n[4]=_*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-_,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,_=c*h,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=_+f*o,n[1]=f+_*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,_=o*h,y=o*d;n[0]=l*h,n[4]=_*c-f,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=f*c-_,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,_=o*l,y=o*c;n[0]=l*h,n[4]=y-u*d,n[8]=_*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+_,n[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,_=o*l,y=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-_,n[2]=_*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B2,e,k2)}lookAt(e,n,i){let s=this.elements;return Fn.subVectors(e,n),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Rs.crossVectors(i,Fn),Rs.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Rs.crossVectors(i,Fn)),Rs.normalize(),nc.crossVectors(Fn,Rs),s[0]=Rs.x,s[4]=nc.x,s[8]=Fn.x,s[1]=Rs.y,s[5]=nc.y,s[9]=Fn.y,s[2]=Rs.z,s[6]=nc.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],_=i[2],y=i[6],g=i[10],p=i[14],b=i[3],T=i[7],w=i[11],A=i[15],S=s[0],m=s[4],M=s[8],D=s[12],R=s[1],N=s[5],O=s[9],P=s[13],B=s[2],H=s[6],K=s[10],V=s[14],Z=s[3],W=s[7],J=s[11],_e=s[15];return r[0]=a*S+o*R+l*B+c*Z,r[4]=a*m+o*N+l*H+c*W,r[8]=a*M+o*O+l*K+c*J,r[12]=a*D+o*P+l*V+c*_e,r[1]=h*S+d*R+u*B+f*Z,r[5]=h*m+d*N+u*H+f*W,r[9]=h*M+d*O+u*K+f*J,r[13]=h*D+d*P+u*V+f*_e,r[2]=_*S+y*R+g*B+p*Z,r[6]=_*m+y*N+g*H+p*W,r[10]=_*M+y*O+g*K+p*J,r[14]=_*D+y*P+g*V+p*_e,r[3]=b*S+T*R+w*B+A*Z,r[7]=b*m+T*N+w*H+A*W,r[11]=b*M+T*O+w*K+A*J,r[15]=b*D+T*P+w*V+A*_e,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],_=e[3],y=e[7],g=e[11],p=e[15],b=l*f-c*u,T=o*f-c*d,w=o*u-l*d,A=a*f-c*h,S=a*u-l*h,m=a*d-o*h;return n*(y*b-g*T+p*w)-i*(_*b-g*A+p*S)+s*(_*T-y*A+p*m)-r*(_*w-y*S+g*m)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],_=e[12],y=e[13],g=e[14],p=e[15],b=n*o-i*a,T=n*l-s*a,w=n*c-r*a,A=i*l-s*o,S=i*c-r*o,m=s*c-r*l,M=h*y-d*_,D=h*g-u*_,R=h*p-f*_,N=d*g-u*y,O=d*p-f*y,P=u*p-f*g,B=b*P-T*O+w*N+A*R-S*D+m*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(o*P-l*O+c*N)*H,e[1]=(s*O-i*P-r*N)*H,e[2]=(y*m-g*S+p*A)*H,e[3]=(u*S-d*m-f*A)*H,e[4]=(l*R-a*P-c*D)*H,e[5]=(n*P-s*R+r*D)*H,e[6]=(g*w-_*m-p*T)*H,e[7]=(h*m-u*w+f*T)*H,e[8]=(a*O-o*R+c*M)*H,e[9]=(i*R-n*O-r*M)*H,e[10]=(_*S-y*w+p*b)*H,e[11]=(d*w-h*S-f*b)*H,e[12]=(o*D-a*N-l*M)*H,e[13]=(n*N-i*D+s*M)*H,e[14]=(y*T-_*A-g*b)*H,e[15]=(h*A-d*T+u*b)*H,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,_=r*d,y=a*h,g=a*d,p=o*d,b=l*c,T=l*h,w=l*d,A=i.x,S=i.y,m=i.z;return s[0]=(1-(y+p))*A,s[1]=(f+w)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(u+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(_+T)*m,s[9]=(g-b)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Qr.set(s[0],s[1],s[2]).length(),o=Qr.set(s[4],s[5],s[6]).length(),l=Qr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,n.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(n-e),d=2*r/(i-s),u=(n+e)/(n-e),f=(i+s)/(i-s),_,y;if(l)_=r/(a-r),y=a*r/(a-r);else if(o===ei)_=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===fa)_=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(n-e),d=2/(i-s),u=-(n+e)/(n-e),f=-(i+s)/(i-s),_,y;if(l)_=1/(a-r),y=a/(a-r);else if(o===ei)_=-2/(a-r),y=-(a+r)/(a-r);else if(o===fa)_=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Qr=new z,fi=new pt,B2=new z(0,0,0),k2=new z(1,1,1),Rs=new z,nc=new z,Fn=new z,C_=new pt,R_=new En,xi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return C_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(C_,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return R_.setFromEuler(this),this.setFromQuaternion(R_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z2=0,I_=new z,ea=new En,ls=new pt,ic=new z,no=new z,G2=new z,V2=new En,P_=new z(1,0,0),L_=new z(0,1,0),D_=new z(0,0,1),N_={type:"added"},H2={type:"removed"},ta={type:"childadded",child:null},Jd={type:"childremoved",child:null},Qd=!0,ef=!0,Tn=class t extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z2++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new z,n=new xi,i=new En,s=new z(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ge}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Qd,this.matrixWorldAutoUpdate=ef,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ea.setFromAxisAngle(e,n),this.quaternion.multiply(ea),this}rotateOnWorldAxis(e,n){return ea.setFromAxisAngle(e,n),this.quaternion.premultiply(ea),this}rotateX(e){return this.rotateOnAxis(P_,e)}rotateY(e){return this.rotateOnAxis(L_,e)}rotateZ(e){return this.rotateOnAxis(D_,e)}translateOnAxis(e,n){return I_.copy(e).applyQuaternion(this.quaternion),this.position.add(I_.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(P_,e)}translateY(e){return this.translateOnAxis(L_,e)}translateZ(e){return this.translateOnAxis(D_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ic.copy(e):ic.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(no,ic,this.up):ls.lookAt(ic,no,this.up),this.quaternion.setFromRotationMatrix(ls),s&&(ls.extractRotation(s.matrixWorld),ea.setFromRotationMatrix(ls),this.quaternion.premultiply(ea.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(N_),ta.child=e,this.dispatchEvent(ta),ta.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(H2),Jd.child=e,this.dispatchEvent(Jd),Jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(N_),ta.child=e,this.dispatchEvent(ta),ta.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,G2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,V2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ef}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ef=e}};Tn.DEFAULT_UP=new z(0,1,0);vi=class extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},W2={type:"move"},_a=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let g=n.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&u>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(W2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new vi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},fr={h:0,s:0,l:0};je=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=On){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=it.workingColorSpace){if(e=Jf(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=tf(a,r,e+1/3),this.g=tf(a,r,e),this.b=tf(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,n=On){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=On){let i=Ov[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=On){return it.workingToColorSpace(hn.copy(this),e),Math.round(Qe(hn.r*255,0,255))*65536+Math.round(Qe(hn.g*255,0,255))*256+Math.round(Qe(hn.b*255,0,255))}getHexString(e=On){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(hn.copy(this),n);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(hn.copy(this),n),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=On){it.workingToColorSpace(hn.copy(this),e);let n=hn.r,i=hn.g,s=hn.b;return e!==On?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+n,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(pi),e.getHSL(fr),pi.s===0&&(pi.h=fr.h),fr.s===0&&(fr.h=pi.h);let i=oo(pi.h,fr.h,n),s=oo(pi.s,fr.s,n),r=oo(pi.l,fr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new je;je.NAMES=Ov;mo=class extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},mi=new z,cs=new z,nf=new z,hs=new z,na=new z,ia=new z,F_=new z,sf=new z,rf=new z,af=new z,of=new gt,lf=new gt,cf=new gt,go=class t{constructor(e=new z,n=new z,i=new z){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),mi.subVectors(e,n),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){mi.subVectors(s,n),cs.subVectors(i,n),nf.subVectors(e,n);let a=mi.dot(mi),o=mi.dot(cs),l=mi.dot(nf),c=cs.dot(cs),h=cs.dot(nf),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,_=(a*h-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hs.x),l.addScaledVector(a,hs.y),l.addScaledVector(o,hs.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return of.setScalar(0),lf.setScalar(0),cf.setScalar(0),of.fromBufferAttribute(e,n),lf.fromBufferAttribute(e,i),cf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(of,r.x),a.addScaledVector(lf,r.y),a.addScaledVector(cf,r.z),a}static isFrontFacing(e,n,i,s){return mi.subVectors(i,n),cs.subVectors(e,n),mi.cross(cs).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),mi.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;na.subVectors(s,i),ia.subVectors(r,i),sf.subVectors(e,i);let l=na.dot(sf),c=ia.dot(sf);if(l<=0&&c<=0)return n.copy(i);rf.subVectors(e,s);let h=na.dot(rf),d=ia.dot(rf);if(h>=0&&d<=h)return n.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(na,a);af.subVectors(e,r);let f=na.dot(af),_=ia.dot(af);if(_>=0&&f<=_)return n.copy(r);let y=f*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(ia,o);let g=h*_-f*d;if(g<=0&&d-h>=0&&f-_>=0)return F_.subVectors(r,s),o=(d-h)/(d-h+(f-_)),n.copy(s).addScaledVector(F_,o);let p=1/(g+y+u);return a=y*p,o=u*p,n.copy(i).addScaledVector(na,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ds=class{constructor(e=new z(1/0,1/0,1/0),n=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(gi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(gi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=gi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(io),rc.subVectors(this.max,io),sa.subVectors(e.a,io),ra.subVectors(e.b,io),aa.subVectors(e.c,io),!hf(X2,sa,ra,aa,rc)))return!1;Is.subVectors(ra,sa),Ps.subVectors(aa,ra),pr.subVectors(sa,aa);let n=[0,-Is.z,Is.y,0,-Ps.z,Ps.y,0,-pr.z,pr.y,Is.z,0,-Is.x,Ps.z,0,-Ps.x,pr.z,0,-pr.x,-Is.y,Is.x,0,-Ps.y,Ps.x,0,-pr.y,pr.x,0];return hf(n,sa,ra,aa,rc)?(ac.crossVectors(Is,Ps),n=[ac.x,ac.y,ac.z],hf(n,sa,ra,aa,rc)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new z,new z,new z,new z,new z,new z,new z,new z],gi=new z,sc=new Ds,sa=new z,ra=new z,aa=new z,Is=new z,Ps=new z,pr=new z,io=new z,rc=new z,ac=new z,mr=new z,X2=[1,0,0,0,1,0,0,0,1];Wt=new z,oc=new Ke,$2=0,Bn=class extends Vi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$2++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Iv,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Qf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)oc.fromBufferAttribute(this,n),oc.applyMatrix3(e),this.setXY(n,oc.x,oc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Fv(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):Uv(e,this.array)}},_o=class extends Bn{constructor(e,n,i){super(new Uint16Array(e),n,i)}},vo=class extends Bn{constructor(e,n,i){super(new Uint32Array(e),n,i)}},vn=class extends Bn{constructor(e,n,i){super(new Float32Array(e),n,i)}},q2=new Ds,so=new z,uf=new z,vr=class{constructor(e=new z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):q2.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let n=so.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(so,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(uf)),this.expandByPoint(so.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Y2=0,Qn=new pt,df=new Tn,oa=new z,Un=new Ds,ro=new Ds,Oi=new z,lc=new z,cc=new z,ti=class t extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_2(e)?vo:_o)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return df.lookAt(e),df.updateMatrix(),this.applyMatrix4(df.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oa).negate(),this.translate(oa.x,oa.y,oa.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vn(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ds);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(lc.addVectors(this.boundingBox.min,Un.min),cc.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(lc),this.boundingBox.expandByPoint(cc)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];ro.setFromBufferAttribute(o),this.morphTargetsRelative?(lc.addVectors(Un.min,ro.min),cc.addVectors(Un.max,ro.max),Un.expandByPoint(lc),Un.expandByPoint(cc)):(Un.expandByPoint(ro.min),Un.expandByPoint(ro.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Oi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Oi));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Oi.fromBufferAttribute(o,c),l&&(oa.fromBufferAttribute(e,c),Oi.add(oa)),s=Math.max(s,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new z,l[D]=new z;let h=new z,d=new z,u=new z,f=new Ke,_=new Ke,y=new Ke,g=new z,p=new z;function b(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,N),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),y.fromBufferAttribute(r,N),d.sub(h),u.sub(h),_.sub(f),y.sub(f);let O=1/(_.x*y.y-y.x*_.y);isFinite(O)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-_.y).multiplyScalar(O),p.copy(u).multiplyScalar(_.x).addScaledVector(d,-y.x).multiplyScalar(O),o[D].add(g),o[R].add(g),o[N].add(g),l[D].add(p),l[R].add(p),l[N].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let D=0,R=T.length;D<R;++D){let N=T[D],O=N.start,P=N.count;for(let B=O,H=Math.min(e.count,O+P);B<H;B+=3)b(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let w=new z,A=new z,S=new z,m=new z;function M(D){S.fromBufferAttribute(s,D),m.copy(S);let R=o[D];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(m.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(m,w).normalize()),A.crossVectors(m,R);let O=A.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,O)}for(let D=0,R=i.count;D<R;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Bn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let u=0,f=e.count;u<f;u+=3){let _=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Oi.fromBufferAttribute(e,n),Oi.normalize(),e.setXYZ(n,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,_=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[_++]=c[f++]}return new Bn(u,h,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ff=new z,K2=new z,j2=new Ge,_i=class{constructor(e=new z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=ff.subVectors(i,n).cross(K2.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(ff),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||j2.getNormalMatrix(e),s=this.coplanarPoint(ff).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z2=0,ps=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z2++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=Sa,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cf,this.blendDst=Rf,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ic,this.stencilZFail=Ic,this.stencilZPass=Ic,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new _i().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ds=new z,pf=new z,hc=new z,uc=new z,xo=class{constructor(e=new z,n=new z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ds.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,n),ds.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){pf.copy(e).add(n).multiplyScalar(.5),hc.copy(n).sub(e).normalize(),uc.copy(this.origin).sub(pf);let r=e.distanceTo(n)*.5,a=-this.direction.dot(hc),o=uc.dot(this.direction),l=-uc.dot(hc),c=uc.lengthSq(),h=Math.abs(1-a*a),d,u,f,_;if(h>0)if(d=a*l-o,u=a*o-l,_=r*h,d>=0)if(u>=-_)if(u<=_){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(pf).addScaledVector(hc,u),f}intersectSphere(e,n){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,_=n.x-a.x,y=n.y-a.y,g=n.z-a.z,p=i.x-a.x,b=i.y-a.y,T=i.z-a.z,w=Math.abs(l),A=Math.abs(c),S=Math.abs(h),m,M,D,R,N,O,P,B,H,K,V,Z;if(w>=A&&w>=S?(D=l,O=d,H=_,Z=p,l>=0?(m=c,M=h,R=u,N=f,P=y,B=g,K=b,V=T):(m=h,M=c,R=f,N=u,P=g,B=y,K=T,V=b)):A>=S?(D=c,O=u,H=y,Z=b,c>=0?(m=h,M=l,R=f,N=d,P=g,B=_,K=T,V=p):(m=l,M=h,R=d,N=f,P=_,B=g,K=p,V=T)):(D=h,O=f,H=g,Z=T,h>=0?(m=l,M=c,R=d,N=u,P=_,B=y,K=p,V=b):(m=c,M=l,R=u,N=d,P=y,B=_,K=b,V=p)),D===0)return null;let W=m/D,J=M/D,_e=1/D,xe=R-W*O,Je=N-J*O,Y=P-W*H,pe=B-J*H,Me=K-W*Z,De=V-J*Z,me=Me*pe-De*Y,We=xe*De-Je*Me,Bt=Y*Je-pe*xe;if(s){if(me<0||We<0||Bt<0)return null}else if((me<0||We<0||Bt<0)&&(me>0||We>0||Bt>0))return null;let Fe=me+We+Bt;if(Fe===0)return null;let ut=_e*(me*O+We*H+Bt*Z);return(Fe>0?ut<0:ut>0)?null:this.at(ut/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wc=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=If,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},U_=new pt,gr=new xo,dc=new vr,O_=new z,fc=new z,pc=new z,mc=new z,B_=new z,k_=new z,z_=new z,gc=new Ke,_c=new Ke,vc=new Ke,mf=new gt,xc=new gt,G_=new z,yc=new z,sn=class extends Tn{constructor(e=new ti,n=new Wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){xc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(mf.fromBufferAttribute(a[c],n),o?xc.addScaledVector(mf,d):xc.addScaledVector(mf.sub(i),d))}i.add(xc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dc.copy(i.boundingSphere),dc.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(dc.containsPoint(gr.origin)===!1&&(gr.intersectSphere(dc,O_)===null||gr.origin.distanceToSquared(O_)>(e.far-e.near)**2))&&(U_.copy(r).invert(),gr.copy(e.ray).applyMatrix4(U_),!(i.boundingBox!==null&&gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,gr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],p=a[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,A=T;w<A;w+=3){let S=o.getX(w),m=o.getX(w+1),M=o.getX(w+2);s=Sc(this,p,e,i,c,h,d,S,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=_,p=y;g<p;g+=3){let b=o.getX(g),T=o.getX(g+1),w=o.getX(g+2);s=Sc(this,a,e,i,c,h,d,b,T,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=u.length;_<y;_++){let g=u[_],p=a[g.materialIndex],b=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=b,A=T;w<A;w+=3){let S=w,m=w+1,M=w+2;s=Sc(this,p,e,i,c,h,d,S,m,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=_,p=y;g<p;g+=3){let b=g,T=g+1,w=g+2;s=Sc(this,a,e,i,c,h,d,b,T,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Xc=class extends An{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Tt,h=Tt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_r=new vr,Q2=new Ke(.5,.5),Mc=new z,Ns=class{constructor(e=new _i,n=new _i,i=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ei,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],_=r[8],y=r[9],g=r[10],p=r[11],b=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-_,A-b).normalize(),s[1].setComponents(c+a,f+h,p+_,A+b).normalize(),s[2].setComponents(c+o,f+d,p+y,A+T).normalize(),s[3].setComponents(c-o,f-d,p-y,A-T).normalize(),i)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,f-u,p-g,A-w).normalize();else if(s[4].setComponents(c-l,f-u,p-g,A-w).normalize(),n===ei)s[5].setComponents(c+l,f+u,p+g,A+w).normalize();else if(n===fa)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_r.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_r)}intersectsSprite(e){_r.center.set(0,0,0);let n=Q2.distanceTo(e.center);return _r.radius=.7071067811865476+n,_r.applyMatrix4(e.matrixWorld),this.intersectsSphere(_r)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Mc.x=s.normal.x>0?e.max.x:e.min.x,Mc.y=s.normal.y>0?e.max.y:e.min.y,Mc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},V_=new pt,$c=class t{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];V_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ns),i[s].setFromProjectionMatrix(V_,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Ns),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}},va=class extends ps{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},H_=new pt,Sf=new xo,bc=new vr,wc=new z,yo=class extends Tn{constructor(e=new ti,n=new va){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,e.ray.intersectsSphere(bc)===!1)return;H_.copy(s).invert(),Sf.copy(e.ray).applyMatrix4(H_);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=u,y=f;_<y;_++){let g=c.getX(_);wc.fromBufferAttribute(d,g),W_(wc,g,l,s,e,n,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=u,y=f;_<y;_++)wc.fromBufferAttribute(d,_),W_(wc,_,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};So=class extends An{constructor(e=[],n=gs,i,s,r,a,o,l,c,h){super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ms=class extends An{constructor(e,n,i=yi,s,r,a,o=Tt,l=Tt,c,h=Gi,d=1){if(h!==Gi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:n,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ga(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Mo=class extends ms{constructor(e,n=yi,i=gs,s,r,a=Tt,o=Tt,l,c=Gi){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bo=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fs=class t extends ti{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;_("z","y","x",-1,-1,i,n,e,a,r,0),_("z","y","x",1,-1,i,n,-e,a,r,1),_("x","z","y",1,1,e,i,n,s,a,2),_("x","z","y",1,-1,e,i,-n,s,a,3),_("x","y","z",1,-1,e,n,i,s,r,4),_("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vn(c,3)),this.setAttribute("normal",new vn(h,3)),this.setAttribute("uv",new vn(d,2));function _(y,g,p,b,T,w,A,S,m,M,D){let R=w/m,N=A/M,O=w/2,P=A/2,B=S/2,H=m+1,K=M+1,V=0,Z=0,W=new z;for(let J=0;J<K;J++){let _e=J*N-P;for(let xe=0;xe<H;xe++){let Je=xe*R-O;W[y]=Je*b,W[g]=_e*T,W[p]=B,c.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),d.push(xe/m),d.push(1-J/M),V+=1}}for(let J=0;J<M;J++)for(let _e=0;_e<m;_e++){let xe=u+_e+H*J,Je=u+_e+H*(J+1),Y=u+(_e+1)+H*(J+1),pe=u+(_e+1)+H*J;l.push(xe,Je,pe),l.push(Je,Y,pe),Z+=6}o.addGroup(f,Z,D),f+=Z,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},wo=class t extends ti{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],_=0,y=[],g=i/2,p=0;b(),a===!1&&(e>0&&T(!0),n>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new vn(d,3)),this.setAttribute("normal",new vn(u,3)),this.setAttribute("uv",new vn(f,2));function b(){let w=new z,A=new z,S=0,m=(n-e)/i;for(let M=0;M<=r;M++){let D=[],R=M/r,N=R*(n-e)+e;for(let O=0;O<=s;O++){let P=O/s,B=P*l+o,H=Math.sin(B),K=Math.cos(B);A.x=N*H,A.y=-R*i+g,A.z=N*K,d.push(A.x,A.y,A.z),w.set(H,m,K).normalize(),u.push(w.x,w.y,w.z),f.push(P,1-R),D.push(_++)}y.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let R=y[D][M],N=y[D+1][M],O=y[D+1][M+1],P=y[D][M+1];(e>0||D!==0)&&(h.push(R,N,P),S+=3),(n>0||D!==r-1)&&(h.push(N,O,P),S+=3)}c.addGroup(p,S,0),p+=S}function T(w){let A=_,S=new Ke,m=new z,M=0,D=w===!0?e:n,R=w===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*R,0),u.push(0,R,0),f.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let B=O/s*l+o,H=Math.cos(B),K=Math.sin(B);m.x=D*K,m.y=g*R,m.z=D*H,d.push(m.x,m.y,m.z),u.push(0,R,0),S.x=H*.5+.5,S.y=K*.5*R+.5,f.push(S.x,S.y),_++}for(let O=0;O<s;O++){let P=A+O,B=N+O;w===!0?h.push(B,B+1,P):h.push(B+1,B,P),M+=3}c.addGroup(p,M,w===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Us=class t extends ti{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=n/l,f=[],_=[],y=[],g=[];for(let p=0;p<h;p++){let b=p*u-a;for(let T=0;T<c;T++){let w=T*d-r;_.push(w,-b,0),y.push(0,0,1),g.push(T/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let T=b+c*p,w=b+c*(p+1),A=b+1+c*(p+1),S=b+1+c*p;f.push(T,w,S),f.push(w,A,S)}this.setIndex(f),this.setAttribute("position",new vn(_,3)),this.setAttribute("normal",new vn(y,3)),this.setAttribute("uv",new vn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};Bv={clone:br,merge:un},tS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tS,this.fragmentShader=nS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=eS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},qc=class extends Cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Eo=class extends ps{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xh,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yc=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kc=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Os=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Os{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xf:r=e,o=2*n-i;break;case yf:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xf:a=e,l=2*i-n;break;case yf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(i-n)/(s-n),y=_*_,g=y*_,p=-u*g+2*u*y-u*_,b=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*_+1,T=(-1-f)*g+(1.5+f)*y+.5*_,w=f*g-f*y;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+b*a[c+A]+T*a[l+A]+w*a[d+A];return r}},Zc=class extends Os{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jc=class extends Os{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qc=class extends Os{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let _=(i-n)/(s-n),y=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*y+a[l+g]*_;return r}let u=o*2,f=e-1;for(let _=0;_!==o;++_){let y=a[c+_],g=a[l+_],p=f*u+_*2,b=d[p],T=d[p+1],w=e*u+_*2,A=h[w],S=h[w+1],m=sS(i,n,b,A,s);r[_]=kv(m,y,T,S,g)}return r}};zn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=la(n,this.TimeBufferType),this.values=la(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:la(e.times,Array),values:la(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ec(e.settings)&&(i.settings={inTangents:la(e.settings.inTangents,Array),outTangents:la(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new Qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case lo:n=this.InterpolantFactoryMethodDiscrete;break;case zc:n=this.InterpolantFactoryMethodLinear;break;case Rc:n=this.InterpolantFactoryMethodSmooth;break;case _f:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return _f}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Ec(this.settings)&&($_(this.settings.inTangents,e),$_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Ec(this.settings)&&(q_(this.settings.inTangents,e),q_(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&x2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let _=0;_!==i;++_){let y=n[d+_];if(y!==n[u+_]||y!==n[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)n[u+f]=n[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=zc;Bs=class extends zn{constructor(e,n,i){super(e,n,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=lo;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;eh=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};eh.prototype.ValueTypeName="color";th=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};th.prototype.ValueTypeName="number";nh=class extends Os{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ao=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;ks=class extends zn{constructor(e,n,i){super(e,n,i)}};ks.prototype.ValueTypeName="string";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=lo;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;ih=class extends zn{constructor(e,n,i,s){super(e,n,i,s)}};ih.prototype.ValueTypeName="vector";sh=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zv=new sh,rh=class{constructor(e){this.manager=e!==void 0?e:zv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};rh.DEFAULT_MATERIAL_NAME="__DEFAULT";To=class extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},gf=new pt,Y_=new z,K_=new z,ah=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;Y_.setFromMatrixPosition(e.matrixWorld),n.position.copy(Y_),K_.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(K_),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){gf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(gf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===fa||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ac=new z,Tc=new En,Bi=new z,Co=class extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ac,Tc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Ac,Tc,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Tc,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new z,j_=new Ke,Z_=new Ke,_n=class extends Co{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,n){return this.getViewBounds(e,j_,Z_),n.subVectors(Z_,j_)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(ao*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Ro=class extends Co{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Mf=class extends ah{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends To{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Mf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Po=class extends To{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}},ca=-90,ha=1,xa=class extends Tn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(ca,ha,e,n);s.layers=this.layers,this.add(s);let r=new _n(ca,ha,e,n);r.layers=this.layers,this.add(r);let a=new _n(ca,ha,e,n);a.layers=this.layers,this.add(a);let o=new _n(ca,ha,e,n);o.layers=this.layers,this.add(o);let l=new _n(ca,ha,e,n);l.layers=this.layers,this.add(l);let c=new _n(ca,ha,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},oh=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tp="\\[\\]\\.:\\/",rS=new RegExp("["+tp+"]","g"),np="[^"+tp+"]",aS="[^"+tp.replace("\\.","")+"]",oS=/((?:WC+[\/:])*)/.source.replace("WC",np),lS=/(WCOD+)?/.source.replace("WCOD",aS),cS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",np),hS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",np),uS=new RegExp("^"+oS+lS+cS+hS+"$"),dS=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],bf=class{constructor(e,n,i){let s=i||St.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},St=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rS,"")}static parseTrackName(e){let n=uS.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(i)||Cc.includes(n.objectIndex)||Cc.includes(s)||Cc.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=bf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];BT=new Float32Array(1),wf=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function l1(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function mS(t){let e=new WeakMap;function n(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,d),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(t.bindBuffer(h,l),u.length===0)t.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let y=u[f],g=u[_];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++f,u[f]=g)}u.length=f+1;for(let _=0,y=u.length;_<y;_++){let g=u[_];t.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function jh(t,e,n){return new Wo(t,{minFilter:Sr,generateMipmaps:e,type:Si,colorSpace:co,depthBuffer:n})}function Aa(t,e,n){return new Cn({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:yn,blending:xr,depthTest:!1,depthWrite:!1})}function Gv(t){return Aa(t+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vv(t){return Aa(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Zb(){return Aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Qb(t,e,n,i,s,r){let a=new je(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,_=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let m=S.mapping;(m===gs||m===Gs||m===Do||m===No)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let M=A.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==M){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new op(t)),m.renderTarget=_.fromTexture(S,M,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function p(A){let S=!1,m=y(A);m===null?T(a,o):m&&m.isColor&&(T(m,1),S=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function b(A,S){let m=y(S);m&&m.isCubeTexture?(c===void 0&&(c=new sn(new Fs(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:br($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(c1),c.material.toneMapped=it.getTransfer(m.colorSpace)!==ht,(h!==m||d!==m.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new sn(new Us(2,2),new Cn({name:"BackgroundMaterial",uniforms:br($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,S){A.getRGB(qh,ep(t)),n.buffers.color.setClear(qh.r,qh.g,qh.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:p,addToRenderList:b,dispose:w}}function e3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(N,O,P,B,H){let K=!1,V=d(N,B,P,O);r!==V&&(r=V,c(r.object)),K=f(N,B,P,H),K&&_(N,B,P,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(N,O,P,B),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function h(N){return t.deleteVertexArray(N)}function d(N,O,P,B){let H=B.wireframe===!0,K=i[O.id];K===void 0&&(K={},i[O.id]=K);let V=N.isInstancedMesh===!0?N.id:0,Z=K[V];Z===void 0&&(Z={},K[V]=Z);let W=Z[P.id];W===void 0&&(W={},Z[P.id]=W);let J=W[H];return J===void 0&&(J=u(l()),W[H]=J),J}function u(N){let O=[],P=[],B=[];for(let H=0;H<n;H++)O[H]=0,P[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:B,object:N,attributes:{},index:null}}function f(N,O,P,B){let H=r.attributes,K=O.attributes,V=0,Z=P.getAttributes();for(let W in Z)if(Z[W].location>=0){let _e=H[W],xe=K[W];if(xe===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(xe=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(xe=N.instanceColor)),_e===void 0||_e.attribute!==xe||xe&&_e.data!==xe.data)return!0;V++}return r.attributesNum!==V||r.index!==B}function _(N,O,P,B){let H={},K=O.attributes,V=0,Z=P.getAttributes();for(let W in Z)if(Z[W].location>=0){let _e=K[W];_e===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor));let xe={};xe.attribute=_e,_e&&_e.data&&(xe.data=_e.data),H[W]=xe,V++}r.attributes=H,r.attributesNum=V,r.index=B}function y(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function g(N){p(N,0)}function p(N,O){let P=r.newAttributes,B=r.enabledAttributes,H=r.attributeDivisors;P[N]=1,B[N]===0&&(t.enableVertexAttribArray(N),B[N]=1),H[N]!==O&&(t.vertexAttribDivisor(N,O),H[N]=O)}function b(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,B=O.length;P<B;P++)O[P]!==N[P]&&(t.disableVertexAttribArray(P),O[P]=0)}function T(N,O,P,B,H,K,V){V===!0?t.vertexAttribIPointer(N,O,P,H,K):t.vertexAttribPointer(N,O,P,B,H,K)}function w(N,O,P,B){y();let H=B.attributes,K=P.getAttributes(),V=O.defaultAttributeValues;for(let Z in K){let W=K[Z];if(W.location>=0){let J=H[Z];if(J===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let _e=J.normalized,xe=J.itemSize,Je=e.get(J);if(Je===void 0)continue;let Y=Je.buffer,pe=Je.type,Me=Je.bytesPerElement,De=pe===t.INT||pe===t.UNSIGNED_INT||J.gpuType===ch;if(J.isInterleavedBufferAttribute){let me=J.data,We=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Bt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)p(W.location+Fe,me.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)g(W.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let Fe=0;Fe<W.locationSize;Fe++)T(W.location+Fe,xe/W.locationSize,pe,_e,We*Me,(Bt+xe/W.locationSize*Fe)*Me,De)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)p(W.location+me,J.meshPerAttribute);N.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)T(W.location+me,xe/W.locationSize,pe,_e,xe*Me,xe/W.locationSize*me*Me,De)}}else if(V!==void 0){let _e=V[Z];if(_e!==void 0)switch(_e.length){case 2:t.vertexAttrib2fv(W.location,_e);break;case 3:t.vertexAttrib3fv(W.location,_e);break;case 4:t.vertexAttrib4fv(W.location,_e);break;default:t.vertexAttrib1fv(W.location,_e)}}}}b()}function A(){D();for(let N in i){let O=i[N];for(let P in O){let B=O[P];for(let H in B){let K=B[H];for(let V in K)h(K[V].object),delete K[V];delete B[H]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let O=i[N.id];for(let P in O){let B=O[P];for(let H in B){let K=B[H];for(let V in K)h(K[V].object),delete K[V];delete B[H]}}delete i[N.id]}function m(N){for(let O in i){let P=i[O];for(let B in P){let H=P[B];if(H[N.id]===void 0)continue;let K=H[N.id];for(let V in K)h(K[V].object),delete K[V];delete H[N.id]}}}function M(N){for(let O in i){let P=i[O],B=N.isInstancedMesh===!0?N.id:0,H=P[B];if(H!==void 0){for(let K in H){let V=H[K];for(let Z in V)h(V[Z].object),delete V[Z];delete H[K]}delete P[B],Object.keys(P).length===0&&delete i[O]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function t3(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function n3(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Mi&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==In&&m!==ni&&!M&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),T=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:S}}function i3(t){let e=this,n=null,i=0,s=!1,r=!1,a=new _i,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=t.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,T=b*4,w=p.clippingState||null;l.value=w,w=h(_,u,T,f);for(let A=0;A!==T;++A)w[A]=n[A];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,_){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,_!==!0||g===null){let p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,w=f;T!==y;++T,w+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function c3(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h1}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function h3(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function u3(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r3}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function d3(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Do||f===No)if(e.has(u)){let _=e.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let y=new Wo(_.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Do||f===No,y=f===gs||f===Gs;if(_||y){let g=n.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Zh(t)),g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return _&&b&&b.height>0||y&&b&&l(b)?(i===null&&(i=new Zh(t)),g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Do?u.mapping=gs:f===No&&(u.mapping=Gs),u}function l(u){let f=0,_=6;for(let y=0;y<_;y++)u[y]!==void 0&&f++;return f===_}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=n.get(f);_!==void 0&&(n.delete(f),_.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function f3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&zi("WebGLRenderer: "+i+" extension not supported."),s}}}function p3(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let y=r.get(_);y&&(e.remove(y),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(_){let y=_.attributes;for(let g in y)e.update(y[g],t.ARRAY_BUFFER)}function d(_){let y=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let b=y!==null?y.count:g.count-1,T=g.count>=65535?vo:_o,w=new T(Math.ceil(b/3)*6,1),A=w.array;if(y!==null){let m=y.array;p=y.version;for(let M=0,D=0;M<b;M+=3){let R=m[M+0],N=m[M+1],O=m[M+2];A[D++]=R,A[D++]=N,A[D++]=N,A[D++]=O,A[D++]=O,A[D++]=R}}else{p=g.version;for(let m=0,M=0;m<b;m+=3){let D=m+0,R=m+1,N=m+2;A[M++]=D,A[M++]=R,A[M++]=R,A[M++]=N,A[M++]=N,A[M++]=D}}w.version=p;let S=r.get(_);S&&e.remove(S),r.set(_,w)}function u(_){let y=r.get(_);if(y){let g=_.index;g!==null&&y.version<g.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let y=s[_].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function m3(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function g3(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function _3(t,e,n){let i=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let D=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),y===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*A*4*d),m=new fo(S,w,A,d);m.type=ni,m.needsUpdate=!0;let M=T*4;for(let R=0;R<d;R++){let N=g[R],O=p[R],P=b[R],B=w*A*4*R;for(let H=0;H<N.count;H++){let K=H*M;f===!0&&(s.fromBufferAttribute(N,H),S[B+K+0]=s.x,S[B+K+1]=s.y,S[B+K+2]=s.z,S[B+K+3]=0),_===!0&&(s.fromBufferAttribute(O,H),S[B+K+4]=s.x,S[B+K+5]=s.y,S[B+K+6]=s.z,S[B+K+7]=0),y===!0&&(s.fromBufferAttribute(P,H),S[B+K+8]=s.x,S[B+K+9]=s.y,S[B+K+10]=s.z,S[B+K+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Ke(w,A)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function v3(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}function y3(t,e,n,i,s,r){let a=new kn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ti;h.setAttribute("position",new vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vn([0,2,0,0,2,0],2));let d=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new sn(h,d),f=new Ro(-1,1,1,-1,0,1),_=null,y=null,g=!1,p,b=null,T=[],w=!1,A=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let M=0;M<T.length;M++){let D=T[M];D.setSize&&D.setSize(S,m)}},this.setEffects=function(S){T=S,w=T.length>0&&T[0].isRenderPass===!0;let m=a.width,M=a.height;T.length>0&&o===null&&(o=new kn(m,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new kn(m,M,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&T.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new ms(m,M),r===!0&&(c.format=Wi,c.type=Mr)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(m,M),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,m){if(g||S.toneMapping===Hi&&T.length===0)return!1;if(b=m,m!==null){let M=m.width,D=m.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return w===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=Hi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,g=!0;let m=performance.now(),M=(m-A)/1e3;A=m;let D=a,R=o;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(S,R,D,M),O.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==S.outputColorSpace||y!==S.toneMapping){_=S.outputColorSpace,y=S.toneMapping,d.defines={},it.getTransfer(_)===ht&&(d.defines.SRGB_TRANSFER="");let N=x3[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(b),S.render(u,f),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function Ta(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Xv[s];if(r===void 0&&(r=new Float32Array(s),Xv[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Zt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Qh(t,e){let n=$v[e];n===void 0&&(n=new Int32Array(e),$v[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function S3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function M3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),Zt(n,e)}}function b3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),Zt(n,e)}}function w3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),Zt(n,e)}}function E3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Zt(n,e)}else{if(jt(n,i))return;Kv.set(i),t.uniformMatrix2fv(this.addr,!1,Kv),Zt(n,i)}}function A3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Zt(n,e)}else{if(jt(n,i))return;Yv.set(i),t.uniformMatrix3fv(this.addr,!1,Yv),Zt(n,i)}}function T3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Zt(n,e)}else{if(jt(n,i))return;qv.set(i),t.uniformMatrix4fv(this.addr,!1,qv),Zt(n,i)}}function C3(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function R3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),Zt(n,e)}}function I3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),Zt(n,e)}}function P3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),Zt(n,e)}}function L3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function D3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),Zt(n,e)}}function N3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),Zt(n,e)}}function F3(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),Zt(n,e)}}function eu(t){return t.version===0&&(t.compareFunction=Kf,t.needsUpdate=!0),t}function U3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=eu(f1):r=d1,n.setTexture2D(e||r,s)}function O3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||g1,s)}function B3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=eu(p1):r=_1,n.setTextureCube(e||r,s)}function k3(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||m1,s)}function z3(t){switch(t){case 5126:return S3;case 35664:return M3;case 35665:return b3;case 35666:return w3;case 35674:return E3;case 35675:return A3;case 35676:return T3;case 5124:case 35670:return C3;case 35667:case 35671:return R3;case 35668:case 35672:return I3;case 35669:case 35673:return P3;case 5125:return L3;case 36294:return D3;case 36295:return N3;case 36296:return F3;case 35678:case 36198:case 36298:case 36306:case 35682:return U3;case 35679:case 36299:case 36307:return O3;case 35680:case 36300:case 36308:case 36293:return B3;case 36289:case 36303:case 36311:case 36292:return k3}}function G3(t,e){t.uniform1fv(this.addr,e)}function V3(t,e){let n=Ta(e,this.size,2);t.uniform2fv(this.addr,n)}function H3(t,e){let n=Ta(e,this.size,3);t.uniform3fv(this.addr,n)}function W3(t,e){let n=Ta(e,this.size,4);t.uniform4fv(this.addr,n)}function X3(t,e){let n=Ta(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function $3(t,e){let n=Ta(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function q3(t,e){let n=Ta(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Y3(t,e){t.uniform1iv(this.addr,e)}function K3(t,e){t.uniform2iv(this.addr,e)}function j3(t,e){t.uniform3iv(this.addr,e)}function Z3(t,e){t.uniform4iv(this.addr,e)}function J3(t,e){t.uniform1uiv(this.addr,e)}function Q3(t,e){t.uniform2uiv(this.addr,e)}function ew(t,e){t.uniform3uiv(this.addr,e)}function tw(t,e){t.uniform4uiv(this.addr,e)}function nw(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=eu(f1):a=d1;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function iw(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||g1,r[a])}function sw(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=eu(p1):a=_1;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function rw(t,e,n){let i=this.cache,s=e.length,r=Qh(n,s);jt(i,r)||(t.uniform1iv(this.addr,r),Zt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||m1,r[a])}function aw(t){switch(t){case 5126:return G3;case 35664:return V3;case 35665:return H3;case 35666:return W3;case 35674:return X3;case 35675:return $3;case 35676:return q3;case 5124:case 35670:return Y3;case 35667:case 35671:return K3;case 35668:case 35672:return j3;case 35669:case 35673:return Z3;case 5125:return J3;case 36294:return Q3;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return rw}}function jv(t,e){t.seq.push(e),t.map[e.id]=e}function ow(t,e,n){let i=t.name,s=i.length;for(rp.lastIndex=0;;){let r=rp.exec(i),a=rp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jv(n,c===void 0?new lp(o,t,e):new cp(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new hp(o),jv(n,d)),n=d}}}function Zv(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function hw(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function uw(t){it._getMatrix(Jv,it.workingColorSpace,t);let e=`mat3( ${Jv.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case ho:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Qv(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+hw(t.getShaderSource(e),o)}else return r}function dw(t,e){let n=uw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function pw(t,e){let n=fw[e];return n===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function mw(){it.getLuminanceCoefficients(Yh);let t=Yh.x.toFixed(4),e=Yh.y.toFixed(4),n=Yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ho).join(`
`)}function _w(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function vw(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ho(t){return t!==""}function e1(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function t1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function up(t){return t.replace(xw,yw)}function yw(t,e){let n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return up(n)}function n1(t){return t.replace(Sw,Mw)}function Mw(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i1(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ww(t){return bw[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Aw(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Ew[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Cw(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Tw[t.combine]||"ENVMAP_BLENDING_NONE"}function Rw(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=ww(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Aw(n),d=Cw(n),u=gw(n),f=_w(r),_=s.createProgram(),y,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ho).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ho).join(`
`),g.length>0&&(g+=`
`)):(y=[i1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ho).join(`
`),g=[i1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hi?"#define TONE_MAPPING":"",n.toneMapping!==Hi?qe.tonemapping_pars_fragment:"",n.toneMapping!==Hi?pw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,dw("linearToOutputTexel",n.outputColorSpace),mw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ho).join(`
`)),a=up(a),a=e1(a,n),a=t1(a,n),o=up(o),o=e1(o,n),o=t1(o,n),a=n1(a),o=n1(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===jf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===jf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=p+y+a,T=p+g+o,w=Zv(s,s.VERTEX_SHADER,b),A=Zv(s,s.FRAGMENT_SHADER,T);s.attachShader(_,w),s.attachShader(_,A),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(t.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(w)||"",P=s.getShaderInfoLog(A)||"",B=N.trim(),H=O.trim(),K=P.trim(),V=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,_,w,A);else{let W=Qv(s,w,"vertex"),J=Qv(s,A,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+W+`
`+J)}else B!==""?ke("WebGLProgram: Program Info Log:",B):(H===""||K==="")&&(Z=!1);Z&&(R.diagnostics={runnable:V,programLog:B,vertexShader:{log:H,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(w),s.deleteShader(A),m=new Ea(s,_),M=vw(s,_)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,lw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}function Pw(t){return t===Vs||t===ko||t===zo}function Lw(t,e,n,i,s,r){let a=new po,o=new dp,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function _(m,M,D,R,N,O){let P=R.fog,B=N.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,V=e.get(m.envMap||H,K),Z=u[m.type],W=i.precision;m.precision!==null&&(W=i.getMaxPrecision(m.precision),W!==m.precision&&ke("WebGLProgram.getParameters:",m.precision,"not supported, using",W,"instead."));let J=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_e=J!==void 0?J.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let Je,Y,pe,Me;if(Z){let de=$i[Z];Je=de.vertexShader,Y=de.fragmentShader}else{Je=m.vertexShader,Y=m.fragmentShader;let de=o.getVertexShaderStage(m),$e=o.getFragmentShaderStage(m);o.update(m,de,$e),pe=de.id,Me=$e.id}let De=t.getRenderTarget(),me=t.state.buffers.depth.getReversed(),We=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,Fe=!!m.map,ut=!!m.matcap,Mt=!!V,et=Mt&&V.isPMREMTexture===!0,Qt=!!m.aoMap,Ct=!!m.lightMap,Gn=!!m.bumpMap&&m.wireframe===!1,bt=!!m.normalMap,ii=!!m.displacementMap,en=!!m.emissiveMap,Pn=!!m.metalnessMap,Vn=!!m.roughnessMap,Hn=m.anisotropy>0,L=m.clearcoat>0,Wn=m.diffuseRoughness>0,wt=m.dispersion>0,Et=m.retroreflectivity>0,ae=m.iridescence>0,Xt=m.sheen>0,Ue=m.transmission>0,Ve=Hn&&!!m.anisotropyMap,E=L&&!!m.clearcoatMap,v=L&&!!m.clearcoatNormalMap,F=L&&!!m.clearcoatRoughnessMap,Q=Wn&&!!m.diffuseRoughnessMap,j=ae&&!!m.iridescenceMap,se=ae&&!!m.iridescenceThicknessMap,oe=Xt&&!!m.sheenColorMap,$=Xt&&!!m.sheenRoughnessMap,q=!!m.specularMap,re=!!m.specularColorMap,ye=!!m.specularIntensityMap,C=Ue&&!!m.transmissionMap,X=Ue&&!!m.thicknessMap,ee=!!m.gradientMap,ne=!!m.alphaMap,he=m.alphaTest>0,ue=!!m.alphaHash,Oe=!!m.extensions,te=Hi;m.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(te=t.toneMapping);let Xe=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Te={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Je,fragmentShader:Y,defines:m.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:We,instancingColor:We&&N.instanceColor!==null,instancingMorph:We&&N.morphTexture!==null,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Fe,matcap:ut,envMap:Mt,envMapMode:Mt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Xe.length-1:null,envMapSize:et?Xe[0].width:null,aoMap:Qt,lightMap:Ct,bumpMap:Gn,normalMap:bt,displacementMap:ii,emissiveMap:en,normalMapObjectSpace:bt&&m.normalMapType===bv,normalMapTangentSpace:bt&&m.normalMapType===Xh,packedNormalMap:bt&&m.normalMapType===Xh&&Pw(m.normalMap.format),metalnessMap:Pn,roughnessMap:Vn,anisotropy:Hn,anisotropyMap:Ve,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:Wn,diffuseRoughnessMap:Q,dispersion:wt,retroreflection:Et,iridescence:ae,iridescenceMap:j,iridescenceThicknessMap:se,sheen:Xt,sheenColorMap:oe,sheenRoughnessMap:$,specularMap:q,specularColorMap:re,specularIntensityMap:ye,transmission:Ue,transmissionMap:C,thicknessMap:X,gradientMap:ee,opaque:m.transparent===!1&&m.blending===Sa&&m.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:ue,combine:m.combine,mapUv:Fe&&f(m.map.channel),aoMapUv:Qt&&f(m.aoMap.channel),lightMapUv:Ct&&f(m.lightMap.channel),bumpMapUv:Gn&&f(m.bumpMap.channel),normalMapUv:bt&&f(m.normalMap.channel),displacementMapUv:ii&&f(m.displacementMap.channel),emissiveMapUv:en&&f(m.emissiveMap.channel),metalnessMapUv:Pn&&f(m.metalnessMap.channel),roughnessMapUv:Vn&&f(m.roughnessMap.channel),anisotropyMapUv:Ve&&f(m.anisotropyMap.channel),clearcoatMapUv:E&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(m.sheenRoughnessMap.channel),specularMapUv:q&&f(m.specularMap.channel),specularColorMapUv:re&&f(m.specularColorMap.channel),specularIntensityMapUv:ye&&f(m.specularIntensityMap.channel),transmissionMapUv:C&&f(m.transmissionMap.channel),thicknessMapUv:X&&f(m.thicknessMap.channel),alphaMapUv:ne&&f(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(bt||Hn),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!B.attributes.uv&&(Fe||ne),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&bt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:te,decodeVideoTexture:Fe&&m.map.isVideoTexture===!0&&it.getTransfer(m.map.colorSpace)===ht,decodeVideoTextureEmissive:en&&m.emissiveMap.isVideoTexture===!0&&it.getTransfer(m.emissiveMap.colorSpace)===ht,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Rn,flipSided:m.side===yn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Oe&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&m.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)M.push(D),M.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(M,m),p(M,m)),M.push(m.customProgramCacheKey),M.join()}function g(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function p(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function b(m){let M=u[m.type],D;if(M){let R=$i[M];D=Bv.clone(R.uniforms)}else D=m.uniforms;return D}function T(m,M){let D=h.get(M);return D!==void 0?++D.usedTimes:(D=new Rw(t,M,m,s),c.push(D),h.set(M,D)),D}function w(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:y,getUniforms:b,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function Dw(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Nw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function s1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function r1(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,y,g,p){let b=t[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},t[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=_,b.materialVariant=a(u),b.groupOrder=y,b.renderOrder=u.renderOrder,b.z=g,b.group=p),e++,b}function l(u,f,_,y,g,p,b){b.reversedDepth===!0&&(g=-g);let T=o(u,f,_,y,g,p);_.transmission>0?i.push(T):_.transparent===!0?s.push(T):n.push(T)}function c(u,f,_,y,g,p){let b=o(u,f,_,y,g,p);_.transmission>0?i.unshift(b):_.transparent===!0?s.unshift(b):n.unshift(b)}function h(u,f){n.length>1&&n.sort(u||Nw),i.length>1&&i.sort(f||s1),s.length>1&&s.sort(f||s1)}function d(){for(let u=e,f=t.length;u<f;u++){let _=t[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Fw(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new r1,t.set(i,[a])):s>=r.length?(a=new r1,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Uw(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new je};break;case"SpotLight":n={position:new z,direction:new z,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new je,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new je,groundColor:new je};break;case"RectAreaLight":n={color:new je,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Ow(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}function kw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function zw(t){let e=new Uw,n=Ow(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new pt,a=new pt;function o(c){let h=0,d=0,u=0,f=0,_=0,y=0,g=0,p=0,b=0,T=0,w=0,A=0,S=0,m=0,M=0,D=0;c.sort(kw);for(let N=0,O=c.length;N<O;N++){let P=c[N],B=P.color,H=P.intensity,K=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vs?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*H,d+=B.g*H,u+=B.b*H;else if(P.isSunLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=n.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=V;let _e=W.getViewportCount();for(let xe=0;xe<_e;xe++)i.sunShadowMatrix[y+xe]=W.getMatrix(xe),i.sunShadowCascade[y+xe]=W._cascadeData[xe];y+=_e,_++}i.sun[f]=Z,f++}else if(P.isDirectionalLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=n.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=P.shadow.matrix,A++}i.directional[g]=Z,g++}else if(P.isSpotLight){let Z=e.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(B).multiplyScalar(H),Z.distance=K,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[b]=Z;let W=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,W.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[b]=W.matrix,P.castShadow){let J=n.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[b]=J,i.spotShadowMap[b]=V,m++}b++}else if(P.isRectAreaLight){let Z=e.get(P);Z.color.copy(B).multiplyScalar(H),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=Z,T++}else if(P.isPointLight){let Z=e.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let W=P.shadow,J=n.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=P.shadow.matrix,S++}i.point[p]=Z,p++}else if(P.isHemisphereLight){let Z=e.get(P);Z.skyColor.copy(P.color).multiplyScalar(H),Z.groundColor.copy(P.groundColor).multiplyScalar(H),i.hemi[w]=Z,w++}}T>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==b||R.rectAreaLength!==T||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==M)&&(i.sun.length=f,i.directional.length=g,i.spot.length=b,i.rectArea.length=T,i.point.length=p,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-D,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=g,R.pointLength=p,R.spotLength=b,R.rectAreaLength=T,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=M,i.version=Bw++)}function l(c,h){let d=0,u=0,f=0,_=0,y=0,g=0,p=h.matrixWorldInverse;for(let b=0,T=c.length;b<T;b++){let w=c[b];if(w.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),d++}else if(w.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),u++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function a1(t){let e=new zw(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Gw(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new a1(t),e.set(s,[o])):r>=a.length?(o=new a1(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}function $w(t,e,n){let i=new Ns,s=new Ke,r=new Ke,a=new gt,o=new Yc,l=new Kc,c={},h=n.maxTextureSize,d={[zs]:yn,[yn]:zs,[Rn]:Rn},u=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Vw,fragmentShader:Hw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new ti;_.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new sn(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lo;let p=this.type;this.render=function(S,m,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===ev&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lo);let D=t.getRenderTarget(),R=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),O=t.state;O.setBlending(xr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=p!==this.type;P&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let K=S[B],V=K.shadow;if(V===void 0){ke("WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let W=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||P===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ya){if(K.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new kn(s.x,s.y,{format:Vs,type:Si,minFilter:xn,magFilter:xn,generateMipmaps:!1}),V.map.texture.name=K.name+".shadowMap",V.map.depthTexture=new ms(s.x,s.y,ni),V.map.depthTexture.name=K.name+".shadowMapDepth",V.map.depthTexture.format=Gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else K.isPointLight?(V.map=new Wo(s.x),V.map.depthTexture=new Mo(s.x,yi)):(V.map=new kn(s.x,s.y),V.map.depthTexture=new ms(s.x,s.y,yi)),V.map.depthTexture.name=K.name+".shadowMap",V.map.depthTexture.format=Gi,this.type===Lo?(V.map.depthTexture.compareFunction=W?Yf:qf,V.map.depthTexture.minFilter=xn,V.map.depthTexture.magFilter=xn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();K.isPointLight!==!0&&V.updateMatrices(K,M);let _e=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:M.layers;for(let xe=0;xe<J;xe++){let Je=V.getCamera(xe);if(K.isPointLight){let Y=V.camera,pe=V.matrix,Me=K.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),Vo.setFromMatrixPosition(K.matrixWorld),Y.position.copy(Vo),ap.copy(Y.position),ap.add(Ww[xe]),Y.up.copy(Xw[xe]),Y.lookAt(ap),Y.updateMatrixWorld(),pe.makeTranslation(-Vo.x,-Vo.y,-Vo.z),o1.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(o1,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,xe),t.clear();else{xe===0&&(t.setRenderTarget(V.map),t.clear());let Y=V.getViewport(xe);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),O.viewport(a)}i=V.getFrustum(xe),w(m,M,Je,K,_e,this.type)}V.isPointLightShadow!==!0&&this.type===ya&&b(V,M),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(D,R,N)};function b(S,m){let M=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(s.x,s.y,{format:Vs,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(m,null,M,u,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(m,null,M,f,y,null)}function T(S,m,M,D){let R=null,N=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=R.uuid,P=m.uuid,B=c[O];B===void 0&&(B={},c[O]=B);let H=B[P];H===void 0&&(H=R.clone(),B[P]=H,m.addEventListener("dispose",A)),R=H}if(R.visible=m.visible,R.wireframe=m.wireframe,D===ya?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:d[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=t.properties.get(R);O.light=M}return R}function w(S,m,M,D,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ya)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let B=e.update(S),H=S.material;if(Array.isArray(H)){let K=B.groups;for(let V=0,Z=K.length;V<Z;V++){let W=K[V],J=H[W.materialIndex];if(J&&J.visible){let _e=T(S,J,D,N);S.onBeforeShadow(t,S,m,M,B,_e,W),t.renderBufferDirect(M,null,B,_e,S,W),S.onAfterShadow(t,S,m,M,B,_e,W)}}}else if(H.visible){let K=T(S,H,D,N);S.onBeforeShadow(t,S,m,M,B,K,null),t.renderBufferDirect(M,null,B,K,S,null),S.onAfterShadow(t,S,m,M,B,K,null)}}let P=S.children;for(let B=0,H=P.length;B<H;B++)w(P[B],m,M,D,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let M in c){let D=c[M],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function qw(t,e){function n(){let C=!1,X=new gt,ee=null,ne=new gt(0,0,0,0);return{setMask:function(he){ee!==he&&!C&&(t.colorMask(he,he,he,he),ee=he)},setLocked:function(he){C=he},setClear:function(he,ue,Oe,te,Xe){Xe===!0&&(he*=te,ue*=te,Oe*=te),X.set(he,ue,Oe,te),ne.equals(X)===!1&&(t.clearColor(he,ue,Oe,te),ne.copy(X))},reset:function(){C=!1,ee=null,ne.set(-1,0,0,0)}}}function i(){let C=!1,X=!1,ee=null,ne=null,he=null;return{setReversed:function(ue){if(X!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),X=ue;let te=he;he=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(ue){ue?me(t.DEPTH_TEST):We(t.DEPTH_TEST)},setMask:function(ue){ee!==ue&&!C&&(t.depthMask(ue),ee=ue)},setFunc:function(ue){if(X&&(ue=Nv[ue]),ne!==ue){switch(ue){case Pc:t.depthFunc(t.NEVER);break;case Lc:t.depthFunc(t.ALWAYS);break;case Dc:t.depthFunc(t.LESS);break;case da:t.depthFunc(t.LEQUAL);break;case Nc:t.depthFunc(t.EQUAL);break;case Fc:t.depthFunc(t.GEQUAL);break;case Uc:t.depthFunc(t.GREATER);break;case Oc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ne=ue}},setLocked:function(ue){C=ue},setClear:function(ue){he!==ue&&(he=ue,X&&(ue=1-ue),t.clearDepth(ue))},reset:function(){C=!1,ee=null,ne=null,he=null,X=!1}}}function s(){let C=!1,X=null,ee=null,ne=null,he=null,ue=null,Oe=null,te=null,Xe=null;return{setTest:function(Te){C||(Te?me(t.STENCIL_TEST):We(t.STENCIL_TEST))},setMask:function(Te){X!==Te&&!C&&(t.stencilMask(Te),X=Te)},setFunc:function(Te,de,$e){(ee!==Te||ne!==de||he!==$e)&&(t.stencilFunc(Te,de,$e),ee=Te,ne=de,he=$e)},setOp:function(Te,de,$e){(ue!==Te||Oe!==de||te!==$e)&&(t.stencilOp(Te,de,$e),ue=Te,Oe=de,te=$e)},setLocked:function(Te){C=Te},setClear:function(Te){Xe!==Te&&(t.clearStencil(Te),Xe=Te)},reset:function(){C=!1,X=null,ee=null,ne=null,he=null,ue=null,Oe=null,te=null,Xe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,_=[],y=null,g=!1,p=null,b=null,T=null,w=null,A=null,S=null,m=null,M=new je(0,0,0),D=0,R=!1,N=null,O=null,P=null,B=null,H=null,K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let J=null,_e={},xe=t.getParameter(t.SCISSOR_BOX),Je=t.getParameter(t.VIEWPORT),Y=new gt().fromArray(xe),pe=new gt().fromArray(Je);function Me(C,X,ee,ne){let he=new Uint8Array(4),ue=t.createTexture();t.bindTexture(C,ue),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<ee;Oe++)C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?t.texImage3D(X,0,t.RGBA,1,1,ne,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(X+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return ue}let De={};De[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(t.DEPTH_TEST),a.setFunc(da),bt(!1),ii(Ef),me(t.CULL_FACE),Ct(xr);function me(C){h[C]!==!0&&(t.enable(C),h[C]=!0)}function We(C){h[C]!==!1&&(t.disable(C),h[C]=!1)}function Bt(C,X){return C===t.FRAMEBUFFER?u[t.DRAW_FRAMEBUFFER]===X&&u[t.READ_FRAMEBUFFER]===X?!1:(t.bindFramebuffer(t.FRAMEBUFFER,X),u[t.DRAW_FRAMEBUFFER]=X,u[t.READ_FRAMEBUFFER]=X,!0):u[C]===X?!1:(t.bindFramebuffer(C,X),u[C]=X,!0)}function Fe(C){return C===t.FRAMEBUFFER&&(C=t.DRAW_FRAMEBUFFER),u[C]||null}function ut(C,X){let ee=_,ne=!1;if(C){ee=f.get(X),ee===void 0&&(ee=[],f.set(X,ee));let he=C.textures;if(ee.length!==he.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let ue=0,Oe=he.length;ue<Oe;ue++)ee[ue]=t.COLOR_ATTACHMENT0+ue;ee.length=he.length,ne=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,ne=!0);ne&&t.drawBuffers(ee)}function Mt(C){return y!==C?(t.useProgram(C),y=C,!0):!1}let et={[yr]:t.FUNC_ADD,[nv]:t.FUNC_SUBTRACT,[iv]:t.FUNC_REVERSE_SUBTRACT};et[sv]=t.MIN,et[rv]=t.MAX;let Qt={[av]:t.ZERO,[ov]:t.ONE,[lv]:t.SRC_COLOR,[Cf]:t.SRC_ALPHA,[pv]:t.SRC_ALPHA_SATURATE,[dv]:t.DST_COLOR,[hv]:t.DST_ALPHA,[cv]:t.ONE_MINUS_SRC_COLOR,[Rf]:t.ONE_MINUS_SRC_ALPHA,[fv]:t.ONE_MINUS_DST_COLOR,[uv]:t.ONE_MINUS_DST_ALPHA,[mv]:t.CONSTANT_COLOR,[gv]:t.ONE_MINUS_CONSTANT_COLOR,[_v]:t.CONSTANT_ALPHA,[vv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(C,X,ee,ne,he,ue,Oe,te,Xe,Te){if(C===xr){g===!0&&(We(t.BLEND),g=!1);return}if(g===!1&&(me(t.BLEND),g=!0),C!==tv){if(C!==p||Te!==R){if((b!==yr||A!==yr)&&(t.blendEquation(t.FUNC_ADD),b=yr,A=yr),Te)switch(C){case Sa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ma:t.blendFunc(t.ONE,t.ONE);break;case Af:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Tf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Be("WebGLState: Invalid blending: ",C);break}else switch(C){case Sa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ma:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Af:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",C);break}T=null,w=null,S=null,m=null,M.set(0,0,0),D=0,p=C,R=Te}return}he=he||X,ue=ue||ee,Oe=Oe||ne,(X!==b||he!==A)&&(t.blendEquationSeparate(et[X],et[he]),b=X,A=he),(ee!==T||ne!==w||ue!==S||Oe!==m)&&(t.blendFuncSeparate(Qt[ee],Qt[ne],Qt[ue],Qt[Oe]),T=ee,w=ne,S=ue,m=Oe),(te.equals(M)===!1||Xe!==D)&&(t.blendColor(te.r,te.g,te.b,Xe),M.copy(te),D=Xe),p=C,R=!1}function Gn(C,X){C.side===Rn?We(t.CULL_FACE):me(t.CULL_FACE);let ee=C.side===yn;X&&(ee=!ee),bt(ee),C.blending===Sa&&C.transparent===!1?Ct(xr):Ct(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Pn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):We(t.SAMPLE_ALPHA_TO_COVERAGE)}function bt(C){N!==C&&(C?t.frontFace(t.CW):t.frontFace(t.CCW),N=C)}function ii(C){C!==J_?(me(t.CULL_FACE),C!==O&&(C===Ef?t.cullFace(t.BACK):C===Q_?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):We(t.CULL_FACE),O=C}function en(C){C!==P&&(V&&t.lineWidth(C),P=C)}function Pn(C,X,ee){C?(me(t.POLYGON_OFFSET_FILL),(B!==X||H!==ee)&&(B=X,H=ee,a.getReversed()&&(X=-X,ee=-ee),t.polygonOffset(X,ee))):We(t.POLYGON_OFFSET_FILL)}function Vn(C){C?me(t.SCISSOR_TEST):We(t.SCISSOR_TEST)}function Hn(C){C===void 0&&(C=t.TEXTURE0+K-1),J!==C&&(t.activeTexture(C),J=C)}function L(C,X,ee){ee===void 0&&(J===null?ee=t.TEXTURE0+K-1:ee=J);let ne=_e[ee];ne===void 0&&(ne={type:void 0,texture:void 0},_e[ee]=ne),(ne.type!==C||ne.texture!==X)&&(J!==ee&&(t.activeTexture(ee),J=ee),t.bindTexture(C,X||De[C]),ne.type=C,ne.texture=X)}function Wn(){let C=_e[J];C!==void 0&&C.type!==void 0&&(t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function wt(){try{t.compressedTexImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Et(){try{t.compressedTexImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function ae(){try{t.texSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Xt(){try{t.texSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function Ue(){try{t.compressedTexSubImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Ve(){try{t.compressedTexSubImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function E(){try{t.texStorage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function v(){try{t.texStorage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function F(){try{t.texImage2D(...arguments)}catch(C){Be("WebGLState:",C)}}function Q(){try{t.texImage3D(...arguments)}catch(C){Be("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:t.getParameter(C)}function se(C,X){d[C]!==X&&(t.pixelStorei(C,X),d[C]=X)}function oe(C){Y.equals(C)===!1&&(t.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function $(C){pe.equals(C)===!1&&(t.viewport(C.x,C.y,C.z,C.w),pe.copy(C))}function q(C,X){let ee=c.get(X);ee===void 0&&(ee=new WeakMap,c.set(X,ee));let ne=ee.get(C);ne===void 0&&(ne=t.getUniformBlockIndex(X,C.name),t.uniformBlockBinding(X,ne,ne),ee.set(C,ne))}function re(C,X,ee){let he=c.get(X).get(C);l[he]!==ee&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,ee),l[he]=ee)}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,_e={},u={},l={},f=new WeakMap,_=[],y=null,g=!1,p=null,b=null,T=null,w=null,A=null,S=null,m=null,M=new je(0,0,0),D=0,R=!1,N=null,O=null,P=null,B=null,H=null,Y.set(0,0,t.canvas.width,t.canvas.height),pe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:We,bindFramebuffer:Bt,getBoundFramebuffer:Fe,drawBuffers:ut,useProgram:Mt,setBlending:Ct,setMaterial:Gn,setFlipSided:bt,setCullFace:ii,setLineWidth:en,setPolygonOffset:Pn,setScissorTest:Vn,activeTexture:Hn,bindTexture:L,unbindTexture:Wn,compressedTexImage2D:wt,compressedTexImage3D:Et,texImage2D:F,texImage3D:Q,pixelStorei:se,getParameter:j,updateUBOMapping:q,uniformBlockBinding:re,texStorage2D:E,texStorage3D:v,texSubImage2D:ae,texSubImage3D:Xt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:oe,viewport:$,reset:ye}}function Yw(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,h=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,y=new FinalizationRegistry(E=>_.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return g?new OffscreenCanvas(E,v):uo("canvas")}function b(E,v,F){let Q=1,j=Ve(E);if((j.width>F||j.height>F)&&(Q=F/Math.max(j.width,j.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(Q*j.width),oe=Math.floor(Q*j.height);u===void 0&&(u=p(se,oe));let $=v?p(se,oe):u;return $.width=se,$.height=oe,$.getContext("2d").drawImage(E,0,0,se,oe),ke("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+se+"x"+oe+")."),$}else return"data"in E&&ke("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){t.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(E,v,F,Q,j,se=!1){if(E!==null){if(t[E]!==void 0)return t[E];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;Q&&(oe=e.get("EXT_texture_norm16"),oe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===t.RED&&(F===t.FLOAT&&($=t.R32F),F===t.HALF_FLOAT&&($=t.R16F),F===t.UNSIGNED_BYTE&&($=t.R8),F===t.UNSIGNED_SHORT&&oe&&($=oe.R16_EXT),F===t.SHORT&&oe&&($=oe.R16_SNORM_EXT)),v===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.R8UI),F===t.UNSIGNED_SHORT&&($=t.R16UI),F===t.UNSIGNED_INT&&($=t.R32UI),F===t.BYTE&&($=t.R8I),F===t.SHORT&&($=t.R16I),F===t.INT&&($=t.R32I)),v===t.RG&&(F===t.FLOAT&&($=t.RG32F),F===t.HALF_FLOAT&&($=t.RG16F),F===t.UNSIGNED_BYTE&&($=t.RG8),F===t.UNSIGNED_SHORT&&oe&&($=oe.RG16_EXT),F===t.SHORT&&oe&&($=oe.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RG8UI),F===t.UNSIGNED_SHORT&&($=t.RG16UI),F===t.UNSIGNED_INT&&($=t.RG32UI),F===t.BYTE&&($=t.RG8I),F===t.SHORT&&($=t.RG16I),F===t.INT&&($=t.RG32I)),v===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RGB8UI),F===t.UNSIGNED_SHORT&&($=t.RGB16UI),F===t.UNSIGNED_INT&&($=t.RGB32UI),F===t.BYTE&&($=t.RGB8I),F===t.SHORT&&($=t.RGB16I),F===t.INT&&($=t.RGB32I)),v===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RGBA8UI),F===t.UNSIGNED_SHORT&&($=t.RGBA16UI),F===t.UNSIGNED_INT&&($=t.RGBA32UI),F===t.BYTE&&($=t.RGBA8I),F===t.SHORT&&($=t.RGBA16I),F===t.INT&&($=t.RGBA32I)),v===t.RGB&&(F===t.UNSIGNED_SHORT&&oe&&($=oe.RGB16_EXT),F===t.SHORT&&oe&&($=oe.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),v===t.RGBA){let q=se?ho:it.getTransfer(j);F===t.FLOAT&&($=t.RGBA32F),F===t.HALF_FLOAT&&($=t.RGBA16F),F===t.UNSIGNED_BYTE&&($=q===ht?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&oe&&($=oe.RGBA16_EXT),F===t.SHORT&&oe&&($=oe.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(E,v){let F;return E?v===null||v===yi||v===Mr?F=t.DEPTH24_STENCIL8:v===ni?F=t.DEPTH32F_STENCIL8:v===ba&&(F=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===yi||v===Mr?F=t.DEPTH_COMPONENT24:v===ni?F=t.DEPTH_COMPONENT32F:v===ba&&(F=t.DEPTH_COMPONENT16),F}function M(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){let v=new WeakRef(E);i.get(E).__ref=v,_.add(v),y.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(_.delete(v),y.unregister(v))}function N(E){P(E.target)}function O(E){B(E.target)}function P(E){E.removeEventListener("dispose",N),R(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function B(E){E.removeEventListener("dispose",O),R(E),Z(E)}function H(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):P(v))}_.clear(),d.clear()}function K(E){let v=i.get(E);if(v.__webglInit===void 0)return;let F=E.source,Q=f.get(F);if(Q){let j=Q[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(E),Object.keys(Q).length===0&&f.delete(F)}i.remove(E)}function V(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let F=E.source,Q=f.get(F);delete Q[v.__cacheKey],a.memory.textures--}function Z(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&P(F),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let se=0;se<v.__webglFramebuffer[j].length;se++)t.deleteFramebuffer(v.__webglFramebuffer[j][se]);else t.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)t.deleteFramebuffer(v.__webglFramebuffer[j]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=E.textures;for(let j=0,se=Q.length;j<se;j++){let oe=i.get(Q[j]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(Q[j])}i.remove(E)}let W=0;function J(){W=0}function _e(){return W}function xe(E){W=E}function Je(){let E=W;return E>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function pe(E,v){let F=i.get(E);if(E.isVideoTexture&&Xt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let Q=E.image;if(Q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+v)}function Me(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ct(F,E,v);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+v)}function De(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ct(F,E,v);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+v)}function me(E,v){let F=i.get(E);if(E.version>0&&F.__version!==E.version){Gn(F,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+v)}let We={[Bc]:t.REPEAT,[ki]:t.CLAMP_TO_EDGE,[kc]:t.MIRRORED_REPEAT},Bt={[Tt]:t.NEAREST,[lh]:t.NEAREST_MIPMAP_NEAREST,[kf]:t.NEAREST_MIPMAP_LINEAR,[xn]:t.LINEAR,[Sv]:t.LINEAR_MIPMAP_NEAREST,[Sr]:t.LINEAR_MIPMAP_LINEAR},Fe={[Ev]:t.NEVER,[Kf]:t.ALWAYS,[Av]:t.LESS,[qf]:t.LEQUAL,[Tv]:t.EQUAL,[Yf]:t.GEQUAL,[Cv]:t.GREATER,[Rv]:t.NOTEQUAL};function ut(E,v){let F=v.magFilter,Q=v.minFilter;if(v.type===ni&&v.format!==Gi&&v.format!==Wi&&e.has("OES_texture_float_linear")===!1&&((F!==Tt||Q!==Tt&&Q!==lh)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Tt,Q=Q!==Tt&&Q!==xn&&v.mipmaps.length>0?lh:Tt),t.texParameteri(E,t.TEXTURE_WRAP_S,We[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,We[v.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,We[v.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,Bt[F]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Bt[Q]),v.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==kf&&v.minFilter!==Sr||v.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),D(v));let Q=v.source,j=f.get(Q);j===void 0&&(j={},f.set(Q,j));let se=Y(v);if(se!==E.__cacheKey){j[se]===void 0&&(j[se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[se].usedTimes++;let oe=j[E.__cacheKey];oe!==void 0&&(j[E.__cacheKey].usedTimes--,oe.usedTimes===0&&V(v)),E.__cacheKey=se,E.__webglTexture=j[se].texture}return F}function et(E,v,F){return Math.floor(Math.floor(E/F)/v)}function Qt(E,v,F,Q){let se=E.updateRanges;if(se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,F,Q,v.data);else{se.sort((ye,C)=>ye.start-C.start);let oe=0;for(let ye=1;ye<se.length;ye++){let C=se[oe],X=se[ye],ee=C.start+C.count,ne=et(X.start,v.width,4),he=et(C.start,v.width,4);X.start<=ee+1&&ne===he&&et(X.start+X.count-1,v.width,4)===ne?C.count=Math.max(C.count,X.start+X.count-C.start):(++oe,se[oe]=X)}se.length=oe+1;let $=n.getParameter(t.UNPACK_ROW_LENGTH),q=n.getParameter(t.UNPACK_SKIP_PIXELS),re=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let ye=0,C=se.length;ye<C;ye++){let X=se[ye],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),he=ee%v.width,ue=Math.floor(ee/v.width),Oe=ne,te=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,he),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue),n.texSubImage2D(t.TEXTURE_2D,0,he,ue,Oe,te,F,Q,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,q),n.pixelStorei(t.UNPACK_SKIP_ROWS,re)}}function Ct(E,v,F){let Q=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=t.TEXTURE_3D);let j=Mt(E,v),se=v.source;n.bindTexture(Q,E.__webglTexture,t.TEXTURE0+F);let oe=i.get(se);if(se.version!==oe.__version||j===!0){if(n.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=it.getPrimaries(it.workingColorSpace),Xe=v.colorSpace===_s?null:it.getPrimaries(v.colorSpace),Te=v.colorSpace===_s||te===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let q=b(v.image,!1,s.maxTextureSize);q=Ue(v,q);let re=r.convert(v.format,v.colorSpace),ye=r.convert(v.type),C=S(v.internalFormat,re,ye,v.normalized,v.colorSpace,v.isVideoTexture);ut(Q,v);let X,ee=v.mipmaps,ne=v.isVideoTexture!==!0,he=oe.__version===void 0||j===!0,ue=se.dataReady,Oe=M(v,q);if(v.isDepthTexture)C=m(v.format===Wi,v.type),he&&(ne?n.texStorage2D(t.TEXTURE_2D,1,C,q.width,q.height):n.texImage2D(t.TEXTURE_2D,0,C,q.width,q.height,0,re,ye,null));else if(v.isDataTexture)if(ee.length>0){ne&&he&&n.texStorage2D(t.TEXTURE_2D,Oe,C,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,ye,X.data):n.texImage2D(t.TEXTURE_2D,te,C,X.width,X.height,0,re,ye,X.data);v.generateMipmaps=!1}else ne?(he&&n.texStorage2D(t.TEXTURE_2D,Oe,C,q.width,q.height),ue&&Qt(v,q,re,ye)):n.texImage2D(t.TEXTURE_2D,0,C,q.width,q.height,0,re,ye,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,C,ee[0].width,ee[0].height,q.depth);for(let te=0,Xe=ee.length;te<Xe;te++)if(X=ee[te],v.format!==Mi)if(re!==null)if(ne){if(ue)if(v.layerUpdates.size>0){let Te=ip(X.width,X.height,v.format,v.type);for(let de of v.layerUpdates){let $e=X.data.subarray(de*Te/X.data.BYTES_PER_ELEMENT,(de+1)*Te/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,de,X.width,X.height,1,re,$e)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,q.depth,re,X.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,C,X.width,X.height,q.depth,0,X.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,q.depth,re,ye,X.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,C,X.width,X.height,q.depth,0,re,ye,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ne&&he&&n.texStorage2D(t.TEXTURE_2D,Oe,C,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],v.format!==Mi?re!==null?ne?ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,X.data):n.compressedTexImage2D(t.TEXTURE_2D,te,C,X.width,X.height,0,X.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,ye,X.data):n.texImage2D(t.TEXTURE_2D,te,C,X.width,X.height,0,re,ye,X.data)}else if(v.isDataArrayTexture)if(ne){if(he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,C,q.width,q.height,q.depth),ue)if(v.layerUpdates.size>0){let te=ip(q.width,q.height,v.format,v.type);for(let Xe of v.layerUpdates){let Te=q.data.subarray(Xe*te/q.data.BYTES_PER_ELEMENT,(Xe+1)*te/q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,q.width,q.height,1,re,ye,Te)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,re,ye,q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,q.width,q.height,q.depth,0,re,ye,q.data);else if(v.isData3DTexture)ne?(he&&n.texStorage3D(t.TEXTURE_3D,Oe,C,q.width,q.height,q.depth),ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,re,ye,q.data)):n.texImage3D(t.TEXTURE_3D,0,C,q.width,q.height,q.depth,0,re,ye,q.data);else if(v.isFramebufferTexture){if(he)if(ne)n.texStorage2D(t.TEXTURE_2D,Oe,C,q.width,q.height);else{let te=q.width,Xe=q.height;for(let Te=0;Te<Oe;Te++)n.texImage2D(t.TEXTURE_2D,Te,C,te,Xe,0,re,ye,null),te>>=1,Xe>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let te=t.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==te){te.appendChild(q),d.add(v),te.onpaint=$e=>{let kt=$e.changedElements;for(let si of d)kt.includes(si.image)&&(si.needsUpdate=!0)},te.requestPaint();return}let Xe;try{Xe=te.getElementImageDefaultSize(q)}catch($e){if($e.name!=="InvalidStateError")throw $e;te.requestPaint();return}let Te=Math.ceil(Xe.width),de=Math.ceil(Xe.height);if(Te===0||de===0)return;(he||E.__width!==Te||E.__height!==de)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Te,de,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=Te,E.__height=de),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,q,{width:Te,height:de}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&he){let te=Ve(ee[0]);n.texStorage2D(t.TEXTURE_2D,Oe,C,te.width,te.height)}for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,re,ye,X):n.texImage2D(t.TEXTURE_2D,te,C,re,ye,X);v.generateMipmaps=!1}else if(ne){if(he){let te=Ve(q);n.texStorage2D(t.TEXTURE_2D,Oe,C,te.width,te.height)}ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,re,ye,q)}else n.texImage2D(t.TEXTURE_2D,0,C,re,ye,q);T(v)&&v.mipmapsAutoUpdate===!0&&w(Q),oe.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Gn(E,v,F){if(v.image.length!==6)return;let Q=Mt(E,v),j=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+F);let se=i.get(j);if(j.version!==se.__version||Q===!0){n.activeTexture(t.TEXTURE0+F);let oe=it.getPrimaries(it.workingColorSpace),$=v.colorSpace===_s?null:it.getPrimaries(v.colorSpace),q=v.colorSpace===_s||oe===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let re=v.isCompressedTexture||v.image[0].isCompressedTexture,ye=v.image[0]&&v.image[0].isDataTexture,C=[];for(let de=0;de<6;de++)!re&&!ye?C[de]=b(v.image[de],!0,s.maxCubemapSize):C[de]=ye?v.image[de].image:v.image[de],C[de]=Ue(v,C[de]);let X=C[0],ee=r.convert(v.format,v.colorSpace),ne=r.convert(v.type),he=S(v.internalFormat,ee,ne,v.normalized,v.colorSpace),ue=v.isVideoTexture!==!0,Oe=se.__version===void 0||Q===!0,te=j.dataReady,Xe=M(v,X);ut(t.TEXTURE_CUBE_MAP,v);let Te;if(v.isDepthTexture){if(he=m(v.format===Wi,v.type),Oe)if(ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,he,X.width,X.height);else for(let de=0;de<6;de++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,X.width,X.height,0,ee,ne,null)}else if(re){ue&&Oe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,X.width,X.height);for(let de=0;de<6;de++){Te=C[de].mipmaps;for(let $e=0;$e<Te.length;$e++){let kt=Te[$e];v.format!==Mi?ee!==null?ue?te&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,0,0,kt.width,kt.height,ee,kt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,he,kt.width,kt.height,0,kt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,0,0,kt.width,kt.height,ee,ne,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,he,kt.width,kt.height,0,ee,ne,kt.data)}}}else{if(Te=v.mipmaps,ue&&Oe){Te.length>0&&Xe++;let de=Ve(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,de.width,de.height)}for(let de=0;de<6;de++)if(ye){ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,C[de].width,C[de].height,ee,ne,C[de].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,C[de].width,C[de].height,0,ee,ne,C[de].data);for(let $e=0;$e<Te.length;$e++){let si=Te[$e].image[de].image;ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,0,0,si.width,si.height,ee,ne,si.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,he,si.width,si.height,0,ee,ne,si.data)}}else{ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ee,ne,C[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,ee,ne,C[de]);for(let $e=0;$e<Te.length;$e++){let kt=Te[$e];ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,0,0,ee,ne,kt.image[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,he,ee,ne,kt.image[de])}}}T(v)&&v.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),se.__version=j.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bt(E,v,F,Q,j,se){let oe=r.convert(F.format,F.colorSpace),$=r.convert(F.type),q=S(F.internalFormat,oe,$,F.normalized,F.colorSpace),re=i.get(v),ye=i.get(F);if(ye.__renderTarget=v,!re.__hasExternalTextures){let C=Math.max(1,v.width>>se),X=Math.max(1,v.height>>se);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,se,q,C,X,v.depth,0,oe,$,null):n.texImage2D(j,se,q,C,X,0,oe,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,j,ye.__webglTexture,0,Et(v)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,j,ye.__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ii(E,v,F){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let Q=v.depthTexture,j=Q&&Q.isDepthTexture?Q.type:null,se=m(v.stencilBuffer,j),oe=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),se,v.width,v.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),se,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,se,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,E)}else{let Q=v.textures;for(let j=0;j<Q.length;j++){let se=Q[j],oe=r.convert(se.format,se.colorSpace),$=r.convert(se.type),q=S(se.internalFormat,oe,$,se.normalized,se.colorSpace);ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),q,v.width,v.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),q,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,q,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function en(E,v,F){let Q=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let se=Q?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),Q?me(v.depthTexture,0):pe(v.depthTexture,0);let oe=j.__webglTexture,$=Et(v),q=Q?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,re=v.depthTexture.format===Wi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Gi)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,q,oe,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,re,q,oe,0);else if(v.depthTexture.format===Wi)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,q,oe,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,re,q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pn(E){let v=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",j)};Q.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=Q}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)en(v.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?en(v.__webglFramebuffer[0],E,0):en(v.__webglFramebuffer,E,0);else if(F){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=t.createRenderbuffer(),ii(v.__webglDepthbuffer[Q],E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[Q];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,se)}}else if(E.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),ii(v.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Vn(E,v,F){let Q=i.get(E);v!==void 0&&bt(Q.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Pn(E)}function Hn(E){let v=E.texture,F=i.get(E),Q=i.get(v);E.addEventListener("dispose",O),D(E);let j=E.textures,se=E.isWebGLCubeRenderTarget===!0,oe=j.length>1;if(oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=v.version,a.memory.textures++),se){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let q=0;q<v.mipmaps.length;q++)F.__webglFramebuffer[$][q]=t.createFramebuffer()}else F.__webglFramebuffer[$]=t.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)F.__webglFramebuffer[$]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(oe)for(let $=0,q=j.length;$<q;$++){let re=i.get(j[$]);re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&ae(E)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<j.length;$++){let q=j[$];F.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let re=r.convert(q.format,q.colorSpace),ye=r.convert(q.type),C=S(q.internalFormat,re,ye,q.normalized,q.colorSpace,E.isXRRenderTarget===!0),X=Et(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,C,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,F.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),ii(F.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(t.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)bt(F.__webglFramebuffer[$][q],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,q);else bt(F.__webglFramebuffer[$],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(v)?w(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(oe){for(let $=0,q=j.length;$<q;$++){let re=j[$],ye=i.get(re),C=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(C,ye.__webglTexture),ut(C,re),bt(F.__webglFramebuffer,E,re,t.COLOR_ATTACHMENT0+$,C,0),T(re)&&w(C)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,Q.__webglTexture),ut($,v),v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)bt(F.__webglFramebuffer[q],E,v,t.COLOR_ATTACHMENT0,$,q);else bt(F.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,$,0);T(v)?w($):v.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}E.depthBuffer&&Pn(E)}function L(E){let v=E.textures;for(let F=0,Q=v.length;F<Q;F++){let j=v[F];if(T(j)&&j.mipmapsAutoUpdate===!0){let se=A(E),oe=i.get(j).__webglTexture;n.bindTexture(se,oe),w(se),n.unbindTexture()}}}let Wn=[];function wt(E){if(E.samples>0){if(ae(E)===!1){let v=E.textures,F=E.width,Q=E.height,j=t.COLOR_BUFFER_BIT,se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(E),$=v.length>1;if($)for(let re=0;re<v.length;re++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<v.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ye=i.get(v[re]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ye,0)}t.blitFramebuffer(0,0,F,Q,0,0,F,Q,j,t.NEAREST),l===!0&&(Wn.length=0,Wn.push(t.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Wn.push(se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Wn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<v.length;re++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ye=i.get(v[re]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.TEXTURE_2D,ye,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Et(E){return Math.min(s.maxSamples,E.samples)}function ae(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Xt(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ue(E,v){let F=E.colorSpace,Q=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==co&&F!==_s&&(it.getTransfer(F)===ht?(Q!==Mi||j!==In)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),v}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=J,this.getTextureUnits=_e,this.setTextureUnits=xe,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=me,this.rebindTextures=Vn,this.setupRenderTarget=Hn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Pn,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ae,this.dispose=H}function Kw(t,e){function n(i,s=_s){let r,a=it.getTransfer(s);if(i===In)return t.UNSIGNED_BYTE;if(i===hh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===uh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Vf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Hf)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===zf)return t.BYTE;if(i===Gf)return t.SHORT;if(i===ba)return t.UNSIGNED_SHORT;if(i===ch)return t.INT;if(i===yi)return t.UNSIGNED_INT;if(i===ni)return t.FLOAT;if(i===Si)return t.HALF_FLOAT;if(i===Wf)return t.ALPHA;if(i===Xf)return t.RGB;if(i===Mi)return t.RGBA;if(i===Gi)return t.DEPTH_COMPONENT;if(i===Wi)return t.DEPTH_STENCIL;if(i===$f)return t.RED;if(i===dh)return t.RED_INTEGER;if(i===Vs)return t.RG;if(i===fh)return t.RG_INTEGER;if(i===ph)return t.RGBA_INTEGER;if(i===Fo||i===Uo||i===Oo||i===Bo)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===_h||i===vh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_h)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xh||i===yh||i===Sh||i===Mh||i===bh||i===ko||i===wh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xh||i===yh)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mh)return r.COMPRESSED_R11_EAC;if(i===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ko)return r.COMPRESSED_RG11_EAC;if(i===wh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Eh||i===Ah||i===Th||i===Ch||i===Rh||i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===Fh||i===Uh||i===Oh||i===Bh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Eh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ah)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ch)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ih)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Lh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Dh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Nh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Oh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Bh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===zh||i===Gh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kh)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===zh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vh||i===Hh||i===zo||i===Wh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}function Qw(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,ep(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,T,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,b,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,w=b.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(v1),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=T*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eE(t,e,n,i){let s={},r={};function a(b,T){let w=T.program;i.uniformBlockBinding(b,w,s[b.id])}function o(b,T){let w=s[b.id];w===void 0&&(_(b),w=l(b),s[b.id]=w,b.addEventListener("dispose",g));let A=T.program;i.updateUBOMapping(b,A);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let T=t.createBuffer(),w=b.__size,A=b.usage;return t.bindBuffer(t.UNIFORM_BUFFER,T),t.bufferData(t.UNIFORM_BUFFER,w,A),t.bindBuffer(t.UNIFORM_BUFFER,null),T}function c(b){let T=s[b.id],w=b.uniforms,A=b.__cache;t.bindBuffer(t.UNIFORM_BUFFER,T);for(let S=0,m=w.length;S<m;S++){let M=w[S];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)h(M[D],S,D,A);else h(M,S,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(b,T,w,A){if(u(b,T,w,A)===!0){let S=b.__offset,m=b.value;if(Array.isArray(m)){let M=0;for(let D=0;D<m.length;D++){let R=m[D],N=y(R,!0);d(R,b.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,b.__data)}}function d(b,T,w){typeof b=="number"||typeof b=="boolean"?T[w]=b:b.isMatrix3?(T[w]=b.elements[0],T[w+1]=b.elements[1],T[w+2]=b.elements[2],T[w+3]=0,T[w+4]=b.elements[3],T[w+5]=b.elements[4],T[w+6]=b.elements[5],T[w+7]=0,T[w+8]=b.elements[6],T[w+9]=b.elements[7],T[w+10]=b.elements[8],T[w+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-w),w):b.toArray(T,w)}function u(b,T,w,A){let S=b.value,m=T+"_"+w;if(Array.isArray(S)){A[m]===void 0&&(A[m]=[]);let M=A[m],D=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(D=!0);return D}return f(S,A,m)}function f(b,T,w){if(T[w]===void 0)return typeof b=="number"||typeof b=="boolean"?T[w]=b:ArrayBuffer.isView(b)?T[w]=b.slice():T[w]=b.clone(),!0;{let A=T[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return T[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(A.equals(b)===!1)return A.copy(b),!0}}return!1}function _(b){let T=b.uniforms,w=0,A=16;for(let m=0,M=T.length;m<M;m++){let D=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,N=D.length;R<N;R++){let O=D[R],P=Array.isArray(O.value)?O.value:[O.value],B=Array.isArray(T[m])||Array.isArray(O.value),H=w;for(let V=0,Z=P.length;V<Z;V++){let W=P[V],J=y(W,B),_e=w%A,xe=_e%J.boundary,Je=_e+xe;w+=xe,Je!==0&&A-Je<J.storage&&(w+=A-Je),V===0&&(H=w),w+=J.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((w-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=w%A;return S>0&&(w+=A-S),b.__size=w,b.__cache={},this}function y(b,T){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(b){let T=b.target;T.removeEventListener("dispose",g),t.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let b in s)t.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}function nE(){return Xi===null&&(Xi=new Xc(tE,16,16,Vs,Si),Xi.name="DFG_LUT",Xi.minFilter=xn,Xi.magFilter=xn,Xi.wrapS=ki,Xi.wrapT=ki,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var gS,_S,vS,xS,yS,SS,MS,bS,wS,ES,AS,TS,CS,RS,IS,PS,LS,DS,NS,FS,US,OS,BS,kS,zS,GS,VS,HS,WS,XS,$S,qS,YS,KS,jS,ZS,JS,QS,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,_M,vM,xM,yM,SM,MM,bM,wM,EM,AM,TM,CM,RM,IM,PM,LM,DM,NM,FM,UM,OM,BM,kM,zM,GM,VM,HM,WM,XM,$M,qM,YM,KM,jM,ZM,JM,QM,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,_b,vb,xb,yb,Sb,Mb,bb,wb,Eb,Ab,Tb,Cb,Rb,Ib,Pb,Lb,Db,Nb,Fb,Ub,Ob,Bb,kb,zb,Gb,Vb,Hb,Wb,Xb,$b,qb,Yb,qe,Wo,Kh,Kb,Hv,jb,op,fe,$i,qh,Jb,c1,Wv,s3,r3,h1,u1,a3,o3,l3,Zh,x3,d1,f1,p1,m1,g1,_1,Xv,$v,qv,Yv,Kv,lp,cp,hp,rp,Ea,lw,cw,Jv,fw,Yh,xw,Sw,bw,Ew,Tw,Iw,dp,fp,Bw,Vw,Hw,Ww,Xw,o1,Vo,ap,jw,Zw,pp,mp,Jw,v1,tE,Xi,Jh,gp=ai(()=>{sp();sp();gS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_S=`#ifdef USE_ALPHAHASH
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
#endif`,vS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,SS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,bS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wS=`#ifdef USE_BATCHING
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
#endif`,ES=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,RS=`#ifdef USE_IRIDESCENCE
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
#endif`,IS=`#ifdef USE_BUMPMAP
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
#endif`,PS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,LS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,US=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kS=`#define PI 3.141592653589793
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
} // validated`,zS=`vec3 transformedNormal = objectNormal;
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
#endif`,GS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,WS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XS="gl_FragColor = linearToOutputTexel( gl_FragColor );",$S=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qS=`#ifdef USE_ENVMAP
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
#endif`,YS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,KS=`#ifdef USE_ENVMAP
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
#endif`,jS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZS=`#ifdef USE_ENVMAP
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
#endif`,JS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,QS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,oM=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,fM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,pM=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_M=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,vM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,SM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EM=`#if defined( USE_POINTS_UV )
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
#endif`,AM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RM=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PM=`#ifdef USE_MORPHTARGETS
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
#endif`,LM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BM=`#ifdef USE_NORMALMAP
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
#endif`,kM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,XM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$M=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,JM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,QM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,eb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,tb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nb=`#ifdef USE_SKINNING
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
#endif`,ib=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sb=`#ifdef USE_SKINNING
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
#endif`,rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#ifdef USE_TRANSMISSION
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,pb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gb=`uniform sampler2D t2D;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,bb=`#define DISTANCE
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
}`,wb=`#define DISTANCE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Pb=`#define LAMBERT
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
}`,Lb=`#define LAMBERT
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
}`,Db=`#define MATCAP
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
}`,Nb=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Ub=`#define NORMAL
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
}`,Ob=`#define PHONG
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
}`,Bb=`#define PHONG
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
}`,kb=`#define STANDARD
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
}`,zb=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,Gb=`#define TOON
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
}`,Vb=`#define TOON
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
}`,Hb=`uniform float size;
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
}`,Wb=`uniform vec3 diffuse;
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
}`,Xb=`#include <common>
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
}`,$b=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:gS,alphahash_pars_fragment:_S,alphamap_fragment:vS,alphamap_pars_fragment:xS,alphatest_fragment:yS,alphatest_pars_fragment:SS,aomap_fragment:MS,aomap_pars_fragment:bS,batching_pars_vertex:wS,batching_vertex:ES,begin_vertex:AS,beginnormal_vertex:TS,bsdfs:CS,iridescence_fragment:RS,bumpmap_pars_fragment:IS,clipping_planes_fragment:PS,clipping_planes_pars_fragment:LS,clipping_planes_pars_vertex:DS,clipping_planes_vertex:NS,color_fragment:FS,color_pars_fragment:US,color_pars_vertex:OS,color_vertex:BS,common:kS,defaultnormal_vertex:zS,displacementmap_pars_vertex:GS,displacementmap_vertex:VS,emissivemap_fragment:HS,emissivemap_pars_fragment:WS,colorspace_fragment:XS,colorspace_pars_fragment:$S,envmap_fragment:qS,envmap_common_pars_fragment:YS,envmap_pars_fragment:KS,envmap_pars_vertex:jS,envmap_physical_pars_fragment:oM,envmap_vertex:ZS,fog_vertex:JS,fog_pars_vertex:QS,fog_fragment:eM,fog_pars_fragment:tM,gradientmap_pars_fragment:nM,lightmap_pars_fragment:iM,lights_lambert_fragment:sM,lights_lambert_pars_fragment:rM,lights_pars_begin:aM,lights_toon_fragment:lM,lights_toon_pars_fragment:cM,lights_phong_fragment:hM,lights_phong_pars_fragment:uM,lights_physical_fragment:dM,lights_physical_pars_fragment:fM,lights_fragment_begin:pM,lights_fragment_maps:mM,lights_fragment_end:gM,lightprobes_pars_fragment:_M,logdepthbuf_fragment:vM,logdepthbuf_pars_fragment:xM,logdepthbuf_pars_vertex:yM,logdepthbuf_vertex:SM,map_fragment:MM,map_pars_fragment:bM,map_particle_fragment:wM,map_particle_pars_fragment:EM,metalnessmap_fragment:AM,metalnessmap_pars_fragment:TM,morphinstance_vertex:CM,morphcolor_vertex:RM,morphnormal_vertex:IM,morphtarget_pars_vertex:PM,morphtarget_vertex:LM,normal_fragment_begin:DM,normal_fragment_maps:NM,normal_pars_fragment:FM,normal_pars_vertex:UM,normal_vertex:OM,normalmap_pars_fragment:BM,clearcoat_normal_fragment_begin:kM,clearcoat_normal_fragment_maps:zM,clearcoat_pars_fragment:GM,iridescence_pars_fragment:VM,opaque_fragment:HM,packing:WM,premultiplied_alpha_fragment:XM,project_vertex:$M,dithering_fragment:qM,dithering_pars_fragment:YM,roughnessmap_fragment:KM,roughnessmap_pars_fragment:jM,shadowmap_pars_fragment:ZM,shadowmap_pars_vertex:JM,shadowmap_vertex:QM,shadowmask_pars_fragment:eb,skinbase_vertex:tb,skinning_pars_vertex:nb,skinning_vertex:ib,skinnormal_vertex:sb,specularmap_fragment:rb,specularmap_pars_fragment:ab,tonemapping_fragment:ob,tonemapping_pars_fragment:lb,transmission_fragment:cb,transmission_pars_fragment:hb,uv_pars_fragment:ub,uv_pars_vertex:db,uv_vertex:fb,worldpos_vertex:pb,background_vert:mb,background_frag:gb,backgroundCube_vert:_b,backgroundCube_frag:vb,cube_vert:xb,cube_frag:yb,depth_vert:Sb,depth_frag:Mb,distance_vert:bb,distance_frag:wb,equirect_vert:Eb,equirect_frag:Ab,linedashed_vert:Tb,linedashed_frag:Cb,meshbasic_vert:Rb,meshbasic_frag:Ib,meshlambert_vert:Pb,meshlambert_frag:Lb,meshmatcap_vert:Db,meshmatcap_frag:Nb,meshnormal_vert:Fb,meshnormal_frag:Ub,meshphong_vert:Ob,meshphong_frag:Bb,meshphysical_vert:kb,meshphysical_frag:zb,meshtoon_vert:Gb,meshtoon_frag:Vb,points_vert:Hb,points_frag:Wb,shadow_vert:Xb,shadow_frag:$b,sprite_vert:qb,sprite_frag:Yb},Wo=class extends kn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:xr});r.uniforms.tEquirect.value=n;let a=new sn(s,r),o=n.minFilter;return n.minFilter===Sr&&(n.minFilter=xn),new xa(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},Kh=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new xa(1,10,null),this._boxMesh=new sn(new Fs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===gs||e.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Kb=256,Hv=256,jb=512,op=class{constructor(e){this._cubeMapGenerator=new Kh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Go(6/r),16),Kb),o=Math.min(2*a,Hv),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jh(a,!1,!1),i.texture.minFilter=xn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===gs||e.mapping===Gs?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(Go(s),Hv),jb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};fe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},$i={basic:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:un([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:un([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:un([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:un([fe.points,fe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:un([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:un([fe.common,fe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:un([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:un([fe.sprite,fe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:un([fe.common,fe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:un([fe.lights,fe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};$i.physical={uniforms:un([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};qh={r:0,b:0,g:0},Jb=new pt,c1=new Ge;c1.set(-1,0,0,0,1,0,0,0,1);Wv=256,s3=3,r3=20,h1=256,u1=16,a3=3,o3=new z,l3=new je,Zh=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=o3}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(l3));let g=new xa(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Wv,Go(e))}_fromTexture(e,n){e.mapping===gs||e.mapping===Gs?this._setSize(e.image.length===0?Wv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=jh(e,!1,!1),i=Math.log2(e)-s3;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jh(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c3(),this._integrationMaterial=h3());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/u1);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-a3)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(h1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=u3());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};x3={[Pf]:"LINEAR_TONE_MAPPING",[Lf]:"REINHARD_TONE_MAPPING",[Df]:"CINEON_TONE_MAPPING",[Nf]:"ACES_FILMIC_TONE_MAPPING",[Uf]:"AGX_TONE_MAPPING",[Of]:"NEUTRAL_TONE_MAPPING",[Ff]:"CUSTOM_TONE_MAPPING"};d1=new An,f1=new ms(1,1),p1=new Mo(1),m1=new fo,g1=new Hc,_1=new So,Xv=[],$v=[],qv=new Float32Array(16),Yv=new Float32Array(9),Kv=new Float32Array(4);lp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=z3(n.type)}},cp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=aw(n.type)}},hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},rp=/(\w+)(\])?(\[|\.)?/g;Ea=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);ow(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};lw=37297,cw=0;Jv=new Ge;fw={[Pf]:"Linear",[Lf]:"Reinhard",[Df]:"Cineon",[Nf]:"ACESFilmic",[Uf]:"AgX",[Of]:"Neutral",[Ff]:"Custom"};Yh=new z;xw=/^[ \t]*#include +<([\w\d./]+)>/gm;Sw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;bw={[Lo]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};Ew={[Gs]:"ENVMAP_MODE_REFRACTION"};Tw={[If]:"ENVMAP_BLENDING_MULTIPLY",[xv]:"ENVMAP_BLENDING_MIX",[yv]:"ENVMAP_BLENDING_ADD"};Iw=0,dp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new fp(e),n.set(e,i)),i}},fp=class{constructor(e){this.id=Iw++,this.code=e,this.usedTimes=0}};Bw=0;Vw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hw=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ww=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Xw=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],o1=new pt,Vo=new z,ap=new z;jw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zw=`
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

}`,pp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new bo(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Cn({vertexShader:jw,fragmentShader:Zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new sn(new Us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mp=class extends Vi{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,_=null,y=typeof XRWebGLBinding<"u",g=new pp,p={},b=n.getContextAttributes(),T=null,w=null,A=[],S=[],m=new Ke,M=null,D=null,R=new _n;R.viewport=new gt;let N=new _n;N.viewport=new gt;let O=[R,N],P=new oh,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=A[Y];return pe===void 0&&(pe=new _a,A[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=A[Y];return pe===void 0&&(pe=new _a,A[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=A[Y];return pe===void 0&&(pe=new _a,A[Y]=pe),pe.getHandSpace()};function K(Y){let pe=S.indexOf(Y.inputSource);if(pe===-1)return;let Me=A[pe];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<A.length;Y++){let pe=S[Y];pe!==null&&(S[Y]=null,A[Y].disconnect(pe))}B=null,H=null,g.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,w=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),b.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,me=null;b.depth&&(me=b.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=b.stencil?Wi:Gi,De=b.stencil?Mr:yi);let We={colorFormat:n.RGBA8,depthFormat:me,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(We),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new kn(u.textureWidth,u.textureHeight,{format:Mi,type:In,depthTexture:new ms(u.textureWidth,u.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Me={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new kn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(Y){for(let pe=0;pe<Y.removed.length;pe++){let Me=Y.removed[pe],De=S.indexOf(Me);De>=0&&(S[De]=null,A[De].disconnect(Me))}for(let pe=0;pe<Y.added.length;pe++){let Me=Y.added[pe],De=S.indexOf(Me);if(De===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(Me),De=We;break}else if(S[We]===null){S[We]=Me,De=We;break}if(De===-1)break}let me=A[De];me&&me.connect(Me)}}function W(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pe=Y.near,Me=Y.far;g.texture!==null&&(g.depthNear>0&&(pe=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),P.near=N.near=R.near=pe,P.far=N.far=R.far=Me,(B!==P.near||H!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,H=P.far),P.layers.mask=Y.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let De=Y.parent,me=P.cameras;W(P,De);for(let We=0;We<me.length;We++)W(me[We],De);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,P,De)};function J(Y,pe,Me){Me===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ma*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let _e=null;function xe(Y,pe){if(h=pe.getViewerPose(c||a),_=pe,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let De=!1;Me.length!==P.cameras.length&&(P.cameras.length=0,De=!0);for(let Fe=0;Fe<Me.length;Fe++){let ut=Me[Fe],Mt=null;if(f!==null)Mt=f.getViewport(ut);else{let Qt=d.getViewSubImage(u,ut);Mt=Qt.viewport,Fe===0&&(e.setRenderTargetTextures(w,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(w))}let et=O[Fe];et===void 0&&(et=new _n,et.layers.enable(Fe),et.viewport=new gt,O[Fe]=et),et.matrix.fromArray(ut.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ut.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(P.matrix.copy(et.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),De===!0&&P.cameras.push(et)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Fe=d.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(me&&me.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Fe=0;Fe<Me.length;Fe++){let ut=Me[Fe].camera;if(ut){let Mt=p[ut];Mt||(Mt=new bo,p[ut]=Mt);let et=d.getCameraImage(ut);Mt.sourceTexture=et}}}}for(let Me=0;Me<A.length;Me++){let De=S[Me],me=A[Me];De!==null&&me!==void 0&&me.update(De,pe,c||a)}_e&&_e(Y,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null}let Je=new l1;Je.setAnimationLoop(xe),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}},Jw=new pt,v1=new Ge;v1.set(-1,0,0,0,1,0,0,0,1);tE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;Jh=class{constructor(e={}){let{canvas:n=Pv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let y=f,g=new Set([ph,fh,dh]),p=new Set([In,yi,ba,Mr,hh,uh]),b=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,m=[],M=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,P=null,B=null,H=null;this._outputColorSpace=On;let K=0,V=0,Z=null,W=-1,J=null,_e=new gt,xe=new gt,Je=null,Y=new je(0),pe=0,Me=n.width,De=n.height,me=1,We=null,Bt=null,Fe=new gt(0,0,Me,De),ut=new gt(0,0,Me,De),Mt=!1,et=new Ns,Qt=new $c,Ct=!1,Gn=!1,bt=new pt,ii=new z,en=new gt,Pn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vn=!1;function Hn(){return Z===null?me:1}let L=i;function Wn(x,I){return n.getContext(x,I)}let wt,Et,ae,Xt,Ue,Ve,E,v,F,Q,j,se,oe,$,q,re,ye,C,X,ee,ne,he,ue;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Xe,!1),n.addEventListener("webglcontextrestored",Te,!1),n.addEventListener("webglcontextcreationerror",de,!1),L===null){let I="webgl2";if(L=Wn(I,x),L===null)throw Wn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(x){throw n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",de,!1),Be("WebGLRenderer: "+x.message),x}function Oe(){wt=new f3(L),wt.init(),ne=new Kw(L,wt),Et=new n3(L,wt,e,ne),ae=new qw(L,wt),Et.reversedDepthBuffer&&u&&ae.buffers.depth.setReversed(!0),P=L.createFramebuffer(),B=L.createFramebuffer(),H=L.createFramebuffer(),Xt=new g3(L),Ue=new Dw,Ve=new Yw(L,wt,ae,Ue,Et,ne,Xt),E=new d3(R),v=new mS(L),he=new e3(L,v),F=new p3(L,v,Xt,he),Q=new v3(L,F,v,he,Xt),C=new _3(L,Et,Ve),q=new i3(Ue),j=new Lw(R,E,wt,Et,he,q),se=new Qw(R,Ue),oe=new Fw,$=new Gw(wt),ye=new Qb(R,E,ae,Q,_,l),re=new $w(R,Q,Et),ue=new eE(L,Xt,Et,ae),X=new t3(L,wt,Xt),ee=new m3(L,wt,Xt),Xt.programs=j.programs,R.capabilities=Et,R.extensions=wt,R.properties=Ue,R.renderLists=oe,R.shadowMap=re,R.state=ae,R.info=Xt}y!==In&&(D=new y3(y,n.width,n.height,o,s,r));let te=new mp(R,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let x=wt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=wt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(x){x===void 0||x===me||(me=x,this.setSize(Me,De,!1))},this.getSize=function(x){return x.set(Me,De)},this.setSize=function(x,I,G=!0){if(te.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=x,De=I,n.width=Math.floor(x*me),n.height=Math.floor(I*me),G===!0&&(n.style.width=x+"px",n.style.height=I+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(Me*me,De*me).floor()},this.setDrawingBufferSize=function(x,I,G){Me=x,De=I,me=G,n.width=Math.floor(x*G),n.height=Math.floor(I*G),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,x,I)},this.setEffects=function(x){if(y===In){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let I=0;I<x.length;I++)if(x[I].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(_e)},this.getViewport=function(x){return x.copy(Fe)},this.setViewport=function(x,I,G,U){x.isVector4?Fe.set(x.x,x.y,x.z,x.w):Fe.set(x,I,G,U),ae.viewport(_e.copy(Fe).multiplyScalar(Hn()).round())},this.getScissor=function(x){return x.copy(ut)},this.setScissor=function(x,I,G,U){x.isVector4?ut.set(x.x,x.y,x.z,x.w):ut.set(x,I,G,U),ae.scissor(xe.copy(ut).multiplyScalar(Hn()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(x){ae.setScissorTest(Mt=x)},this.setOpaqueSort=function(x){We=x},this.setTransparentSort=function(x){Bt=x},this.getClearColor=function(x){return x.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,G=!0){let U=0;if(x){let k=!1;if(Z!==null){let le=Z.texture.format;k=g.has(le)}if(k){let le=Z.texture.type,be=p.has(le),ce=ye.getClearColor(),ge=ye.getClearAlpha(),Pe=ce.r,ze=ce.g,tt=ce.b;be?(b[0]=Pe,b[1]=ze,b[2]=tt,b[3]=ge,L.clearBufferuiv(L.COLOR,0,b)):(T[0]=Pe,T[1]=ze,T[2]=tt,T[3]=ge,L.clearBufferiv(L.COLOR,0,T))}else U|=L.COLOR_BUFFER_BIT}I&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),O=x},this.dispose=function(){n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",de,!1),D!==null&&D.dispose(),ye.dispose(),oe.dispose(),$.dispose(),Ve.dispose(),Ue.dispose(),E.dispose(),Q.dispose(),F.dispose(),he.dispose(),ue.dispose(),j.dispose(),te.dispose(),te.removeEventListener("sessionstart",Mp),te.removeEventListener("sessionend",bp),Hs.stop()};function Xe(x){x.preventDefault(),Zf("WebGLRenderer: Context Lost."),N=!0}function Te(){Zf("WebGLRenderer: Context Restored."),N=!1;let x=Xt.autoReset,I=re.enabled,G=re.autoUpdate,U=re.needsUpdate,k=re.type;Oe(),Xt.autoReset=x,re.enabled=I,re.autoUpdate=G,re.needsUpdate=U,re.type=k}function de(x){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function $e(x){let I=x.target;I.removeEventListener("dispose",$e),kt(I)}function kt(x){si(x),Ue.remove(x)}function si(x){let I=Ue.get(x).programs;I!==void 0&&(I.forEach(function(G){j.releaseProgram(G)}),(x.isShaderMaterial||x.isNodeMaterial)&&j.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,G,U,k,le){I===null&&(I=Pn);let be=k.isMesh&&k.matrixWorld.determinantAffine()<0,ce=U1(x,I,G,U,k);ae.setMaterial(U,be);let ge=G.index,Pe=1;if(U.wireframe===!0){if(ge=F.getWireframeAttribute(G),ge===void 0)return;Pe=2}let ze=G.drawRange,tt=G.attributes.position,Ae=ze.start*Pe,Ze=(ze.start+ze.count)*Pe;le!==null&&(Ae=Math.max(Ae,le.start*Pe),Ze=Math.min(Ze,(le.start+le.count)*Pe)),ge!==null?(Ae=Math.max(Ae,0),Ze=Math.min(Ze,ge.count)):tt!=null&&(Ae=Math.max(Ae,0),Ze=Math.min(Ze,tt.count));let Rt=Ze-Ae;if(Rt<0||Rt===1/0)return;he.setup(k,U,ce,G,ge);let mt,ft=X;if(ge!==null&&(mt=v.get(ge),ft=ee,ft.setIndex(mt)),k.isMesh)U.wireframe===!0?(ae.setLineWidth(U.wireframeLinewidth*Hn()),ft.setMode(L.LINES)):ft.setMode(L.TRIANGLES);else if(k.isLine){let rn=U.linewidth;rn===void 0&&(rn=1),ae.setLineWidth(rn*Hn()),k.isLineSegments?ft.setMode(L.LINES):k.isLineLoop?ft.setMode(L.LINE_LOOP):ft.setMode(L.LINE_STRIP)}else k.isPoints?ft.setMode(L.POINTS):k.isSprite&&ft.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))ft.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let rn=k._multiDrawStarts,we=k._multiDrawCounts,dn=k._multiDrawCount,ot=ge?v.get(ge).bytesPerElement:1,Ws=Ue.get(U).currentProgram.getUniforms();for(let an=0;an<dn;an++)Ws.setValue(L,"_gl_DrawID",an),ft.render(rn[an]/ot,we[an])}else if(k.isInstancedMesh)ft.renderInstances(Ae,Rt,k.count);else if(G.isInstancedBufferGeometry){let rn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,rn);ft.renderInstances(Ae,Rt,we)}else ft.render(Ae,Rt)};function Sp(x,I,G,U){O!==null&&x.isNodeMaterial&&O.setObject(U,x),Ct===!0&&q.setState(x,G,!1),x.transparent===!0&&x.side===Rn&&x.forceSinglePass===!1?(x.side=yn,x.needsUpdate=!0,Ca(x,I,U),x.side=zs,x.needsUpdate=!0,Ca(x,I,U),x.side=Rn):Ca(x,I,U)}this.compile=function(x,I,G=null){G===null&&(G=x),O!==null&&O.renderStart(x,I,G),S=$.get(G),S.init(I),M.push(S),G.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),x!==G&&x.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(S.pushLight(k),k.castShadow&&S.pushShadow(k))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),Gn=this.localClippingEnabled,Ct=q.init(this.clippingPlanes,Gn),Ct===!0&&q.setGlobalState(this.clippingPlanes,I),O!==null&&re.render(S.state.shadowsArray,G,I);let U=new Set;return x.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){let ce=le[be];Sp(ce,G,I,k),U.add(ce)}else Sp(le,G,I,k),U.add(le)}),S=M.pop(),O!==null&&O.renderEnd(),U},this.compileAsync=function(x,I,G=null){let U=this.compile(x,I,G);return new Promise(k=>{function le(){if(U.forEach(function(be){let ge=Ue.get(be).currentProgram;(ge===void 0||ge.isReady())&&U.delete(be)}),U.size===0){k(x);return}setTimeout(le,10)}wt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let au=null;function N1(x){au&&au(x)}function Mp(){Hs.stop()}function bp(){Hs.start()}let Hs=new l1;Hs.setAnimationLoop(N1),typeof self<"u"&&Hs.setContext(self),this.setAnimationLoop=function(x){au=x,te.setAnimationLoop(x),x===null?Hs.stop():Hs.start()},te.addEventListener("sessionstart",Mp),te.addEventListener("sessionend",bp),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(x,I);let G=te.enabled===!0&&te.isPresenting===!0,U=D!==null&&(Z===null||G)&&D.begin(R,Z);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(I),I=te.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,I,Z),S=$.get(x,M.length),S.init(I),S.state.textureUnits=Ve.getTextureUnits(),M.push(S),bt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Qt.setFromArrayCamera(I):et.setFromProjectionMatrix(bt,ei,I.reversedDepth),Gn=this.localClippingEnabled,Ct=q.init(this.clippingPlanes,Gn),A=oe.get(x,m.length),A.init(),m.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let be=R.xr.getDepthSensingMesh();be!==null&&ou(be,I,-1/0,R.sortObjects)}ou(x,I,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(We,Bt),Vn=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Vn&&ye.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&q.beginShadows();let k=S.state.shadowsArray;if(re.render(k,x,I),Ct===!0&&q.endShadows(),(U&&D.hasRenderPass())===!1){let be=A.opaque,ce=A.transmissive;if(S.setupLights(),I.isArrayCamera){let ge=I.cameras;if(ce.length>0)for(let Pe=0,ze=ge.length;Pe<ze;Pe++){let tt=ge[Pe];Ep(be,ce,x,tt)}Vn&&ye.render(x);for(let Pe=0,ze=ge.length;Pe<ze;Pe++){let tt=ge[Pe];wp(A,x,tt,tt.viewport)}}else ce.length>0&&Ep(be,ce,x,I),Vn&&ye.render(x),wp(A,x,I)}Z!==null&&V===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),U&&D.end(R),x.isScene===!0&&x.onAfterRender(R,x,I),he.resetDefaultState(),W=-1,J=null,M.pop(),M.length>0?(S=M[M.length-1],Ve.setTextureUnits(S.state.textureUnits),Ct===!0&&q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,O!==null&&O.renderEnd()};function ou(x,I,G,U){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let be=I.isArrayCamera?Qt:et;if(!x.frustumCulled||x.intersectsFrustum(be)){U&&en.setFromMatrixPosition(x.matrixWorld).applyMatrix4(bt);let ce=Q.update(x),ge=x.material;ge.visible&&A.push(x,ce,ge,G,en.z,null,I)}}else if(x.isMesh||x.isLine||x.isPoints){let be=I.isArrayCamera?Qt:et;if(!x.frustumCulled||x.intersectsFrustum(be)){let ce=Q.update(x),ge=x.material;if(U&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),en.copy(x.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),en.copy(ce.boundingSphere.center)),en.applyMatrix4(x.matrixWorld).applyMatrix4(bt)),Array.isArray(ge)){let Pe=ce.groups;for(let ze=0,tt=Pe.length;ze<tt;ze++){let Ae=Pe[ze],Ze=ge[Ae.materialIndex];Ze&&Ze.visible&&A.push(x,ce,Ze,G,en.z,Ae,I)}}else ge.visible&&A.push(x,ce,ge,G,en.z,null,I)}}}let le=x.children;for(let be=0,ce=le.length;be<ce;be++)ou(le[be],I,G,U)}function wp(x,I,G,U){let{opaque:k,transmissive:le,transparent:be}=x;S.setupLightsView(G),Ct===!0&&q.setGlobalState(R.clippingPlanes,G),U&&ae.viewport(_e.copy(U)),k.length>0&&qo(k,I,G),le.length>0&&qo(le,I,G),be.length>0&&qo(be,I,G),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Ep(x,I,G,U){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[U.id]===void 0){let Ae=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[U.id]=new kn(1,1,{generateMipmaps:!0,type:Ae?Si:In,minFilter:Sr,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let le=S.state.transmissionRenderTarget[U.id],be=U.viewport||_e;le.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),ge=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(Y),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),Vn&&ye.render(G);let ze=R.toneMapping;R.toneMapping=Hi;let tt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),S.setupLightsView(U),Ct===!0&&q.setGlobalState(R.clippingPlanes,U),qo(x,G,U),Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ze=0,Rt=I.length;Ze<Rt;Ze++){let mt=I[Ze],{object:ft,geometry:rn,material:we,group:dn}=mt;if(we.side===Rn&&ft.layers.test(U.layers)){let ot=we.side;we.side=yn,we.needsUpdate=!0,Ap(ft,G,U,rn,we,dn),we.side=ot,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le))}R.setRenderTarget(ce,ge,Pe),R.setClearColor(Y,pe),tt!==void 0&&(U.viewport=tt),R.toneMapping=ze}function qo(x,I,G){let U=I.isScene===!0?I.overrideMaterial:null;for(let k=0,le=x.length;k<le;k++){let be=x[k],{object:ce,geometry:ge,group:Pe}=be,ze=be.material;ze.allowOverride===!0&&U!==null&&(ze=U),ce.layers.test(G.layers)&&Ap(ce,I,G,ge,ze,Pe)}}function Ap(x,I,G,U,k,le){O!==null&&k.isNodeMaterial&&O.setObject(x,k),x.onBeforeRender(R,I,G,U,k,le),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),k.onBeforeRender(R,I,G,U,x,le),k.transparent===!0&&k.side===Rn&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,R.renderBufferDirect(G,I,U,k,x,le),k.side=zs,k.needsUpdate=!0,R.renderBufferDirect(G,I,U,k,x,le),k.side=Rn):R.renderBufferDirect(G,I,U,k,x,le),x.onAfterRender(R,I,G,U,k,le)}function Tp(x){let I=0;for(let G of x)G.texture!==null&&I++;return I}function Ca(x,I,G){I.isScene!==!0&&(I=Pn);let U=Ue.get(x),k=S.state.lights,le=S.state.shadowsArray,be=k.state.version,ce=j.getParameters(x,k.state,le,I,G,S.state.lightProbeGridArray),ge=j.getProgramCacheKey(ce),Pe=U.programs;U.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,U.fog=I.fog;let ze=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;U.envMap=E.get(x.envMap||U.environment,ze),U.envMapRotation=U.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Pe===void 0&&(x.addEventListener("dispose",$e),Pe=new Map,U.programs=Pe,U.programVariants=new Map);let tt=Pe.get(ge);if(tt!==void 0){if(U.currentProgram===tt&&U.lightsStateVersion===be)return Rp(x,ce),tt}else ce.uniforms=j.getUniforms(x),O!==null&&x.isNodeMaterial&&O.build(x,G,ce),x.onBeforeCompile(ce,R),tt=j.acquireProgram(ce,ge),Pe.set(ge,tt),U.uniforms=ce.uniforms;let Ae=U.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ae.clippingPlanes=q.uniform),Rp(x,ce),U.needsLights=B1(x),U.lightsStateVersion=be,U.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),U.numLightProbeGrids=Tp(S.state.lightProbeGridArray),U.currentProgram=tt,U.uniformsList=null,tt}function F1(x,I,G,U,k){let le=Ue.get(x),be=le.currentProgram.id+","+U+","+k,ce=le.programVariants.get(be);return ce===void 0?(ce=Ca(x,I,G),le.programVariants.set(be,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=U,le.toneMapping=k),ce}function Cp(x){if(x.uniformsList===null){let I=x.currentProgram.getUniforms();x.uniformsList=Ea.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function Rp(x,I){let G=Ue.get(x);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function U1(x,I,G,U,k){I.isScene!==!0&&(I=Pn),Ve.resetTextureUnits();let le=I.fog,be=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?I.environment:null,ce=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:it.workingColorSpace,ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Pe=E.get(U.envMap||be,ge),ze=U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,tt=!!G.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Ae=!!G.morphAttributes.position,Ze=!!G.morphAttributes.normal,Rt=!!G.morphAttributes.color,mt=Hi;U.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=R.toneMapping);let ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rn=ft!==void 0?ft.length:0,we=Ue.get(U),dn=S.state.lights;if(Ct===!0&&(Gn===!0||x!==J)){let _t=x===J&&U.id===W;q.setState(U,x,_t)}let ot=!1,Ws=!1;U.version===we.__version?we.needsLights&&we.lightsStateVersion!==dn.state.version||k.isBatchedMesh&&we.batching===!1||!k.isBatchedMesh&&we.batching===!0||k.isBatchedMesh&&we.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&we.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&we.instancing===!1||!k.isInstancedMesh&&we.instancing===!0||k.isSkinnedMesh&&we.skinning===!1||!k.isSkinnedMesh&&we.skinning===!0||k.isInstancedMesh&&we.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&we.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&we.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&we.instancingMorph===!1&&k.morphTexture!==null||we.envMap!==Pe||U.fog===!0&&we.fog!==le||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==q.numPlanes||we.numIntersection!==q.numIntersection)||we.vertexAlphas!==ze||we.vertexTangents!==tt||we.morphTargets!==Ae||we.morphNormals!==Ze||we.morphColors!==Rt||we.morphTargetsCount!==rn||we.numLightProbeGrids!==Tp(S.state.lightProbeGridArray)?ot=!0:(we.outputColorSpace!==ce||we.toneMapping!==mt)&&(Ws=!0):(ot=!0,we.__version=U.version);let an=we.currentProgram;(ot===!0||Ws===!0)&&(an=Ws===!0?F1(U,I,k,ce,mt):Ca(U,I,k),O&&U.isNodeMaterial&&O.onUpdateProgram(U,an,we));let Yo=!1,vs=!1,Xs=!1,rt=an.getUniforms(),Jt=we.uniforms;if(ae.useProgram(an.program)&&(Yo=!0,vs=!0,Xs=!0),U.id!==W&&(W=U.id,vs=!0),Yo||J!==x){ae.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),rt.setValue(L,"projectionMatrix",x.projectionMatrix),rt.setValue(L,"viewMatrix",x.matrixWorldInverse);let $t=rt.map.cameraPosition;$t!==void 0&&$t.setValue(L,ii.setFromMatrixPosition(x.matrixWorld)),Et.logarithmicDepthBuffer&&rt.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&rt.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),J!==x&&(J=x,vs=!0,Xs=!0)}if(we.needsLights&&(dn.state.sunShadowMap.length>0&&rt.setValue(L,"sunShadowMap",dn.state.sunShadowMap,Ve),dn.state.directionalShadowMap.length>0&&rt.setValue(L,"directionalShadowMap",dn.state.directionalShadowMap,Ve),dn.state.spotShadowMap.length>0&&rt.setValue(L,"spotShadowMap",dn.state.spotShadowMap,Ve),dn.state.pointShadowMap.length>0&&rt.setValue(L,"pointShadowMap",dn.state.pointShadowMap,Ve)),k.isSkinnedMesh){rt.setOptional(L,k,"bindMatrix"),rt.setOptional(L,k,"bindMatrixInverse");let _t=k.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),rt.setValue(L,"boneTexture",_t.boneTexture,Ve))}k.isBatchedMesh&&(rt.setOptional(L,k,"batchingTexture"),rt.setValue(L,"batchingTexture",k._matricesTexture,Ve),rt.setOptional(L,k,"batchingIdTexture"),rt.setValue(L,"batchingIdTexture",k._indirectTexture,Ve),rt.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&rt.setValue(L,"batchingColorTexture",k._colorsTexture,Ve));let ri=G.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&C.update(k,G,an),(vs||we.receiveShadow!==k.receiveShadow)&&(we.receiveShadow=k.receiveShadow,rt.setValue(L,"receiveShadow",k.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&I.environment!==null&&(Jt.envMapIntensity.value=I.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=nE()),vs){if(rt.setValue(L,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&O1(Jt,Xs),le&&U.fog===!0&&se.refreshFogUniforms(Jt,le),se.refreshMaterialUniforms(Jt,U,me,De,S.state.transmissionRenderTarget[x.id]),we.needsLights&&we.numLightProbeGrids>0){let _t=w,$t=0;for(let bi of S.state.lightProbeGridArray)bi.texture!==null&&(_t.textures[$t]=bi.texture,_t.min[$t]=bi.boundingBox.min,_t.max[$t]=bi.boundingBox.max,_t.resolution[$t]=bi.resolution,_t.intensity[$t]=bi.intensity,$t++);for(let bi in _t)_t[bi].length=$t;Jt.probesSH.value=_t.textures,Jt.probesMin.value=_t.min,Jt.probesMax.value=_t.max,Jt.probesResolution.value=_t.resolution,Jt.probesIntensity.value=_t.intensity}Ea.upload(L,Cp(we),Jt,Ve)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ea.upload(L,Cp(we),Jt,Ve),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&rt.setValue(L,"center",k.center),rt.setValue(L,"modelViewMatrix",k.modelViewMatrix),rt.setValue(L,"normalMatrix",k.normalMatrix),rt.setValue(L,"modelMatrix",k.matrixWorld),U.uniformsGroups!==void 0){let _t=U.uniformsGroups;for(let $t=0,bi=_t.length;$t<bi;$t++){let Pp=_t[$t];ue.update(Pp,an),ue.bind(Pp,an)}}return an}function O1(x,I){x.ambientLightColor.needsUpdate=I,x.sunLights.needsUpdate=I,x.sunLightShadows.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function B1(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(x,I,G){let U=Ue.get(x);U.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ue.get(x.texture).__webglTexture=I,Ue.get(x.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:G,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){let G=Ue.get(x);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,G=0){Z=x,K=I,V=G;let U=null,k=!1,le=!1;if(x){let ce=Ue.get(x);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(L.FRAMEBUFFER,ce.__webglFramebuffer),_e.copy(x.viewport),xe.copy(x.scissor),Je=x.scissorTest,ae.viewport(_e),ae.scissor(xe),ae.setScissorTest(Je),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(x);else if(ce.__hasExternalTextures)Ve.rebindTextures(x,Ue.get(x.texture).__webglTexture,Ue.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ze=x.depthTexture;if(ce.__boundDepthTexture!==ze){if(ze!==null&&Ue.has(ze)&&(x.width!==ze.image.width||x.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(x)}}let ge=x.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(le=!0);let Pe=Ue.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?U=Pe[I][G]:U=Pe[I],k=!0):x.samples>0&&Ve.useMultisampledRTT(x)===!1?U=Ue.get(x).__webglMultisampledFramebuffer:Array.isArray(Pe)?U=Pe[G]:U=Pe,_e.copy(x.viewport),xe.copy(x.scissor),Je=x.scissorTest}else _e.copy(Fe).multiplyScalar(me).round(),xe.copy(ut).multiplyScalar(me).round(),Je=Mt;if(G!==0&&(U=P),ae.bindFramebuffer(L.FRAMEBUFFER,U)&&ae.drawBuffers(x,U),ae.viewport(_e),ae.scissor(xe),ae.setScissorTest(Je),k){let ce=Ue.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ce.__webglTexture,G)}else if(le){let ce=I;for(let ge=0;ge<x.textures.length;ge++){let Pe=Ue.get(x.textures[ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ge,Pe.__webglTexture,G,ce)}}else if(x!==null&&G!==0){let ce=Ue.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ce.__webglTexture,G)}W=-1};function Ip(x){let I=Ue.get(x);return(I.__readFormat!==x.format||I.__readType!==x.type)&&(I.__readFormat=x.format,I.__readType=x.type,I.__formatReadable=Et.textureFormatReadable(x.format),I.__typeReadable=Et.textureTypeReadable(x.type)),I}this.readRenderTargetPixels=function(x,I,G,U,k,le,be,ce=0){if(!(x&&x.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be]),Array.isArray(ge)&&(ge=ge[0]),ge){let Pe=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ge);try{let ze=x.textures[ce],tt=ze.format,Ae=ze.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ce);let Ze=Ip(ze);if(Ze.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-U&&G>=0&&G<=x.height-k&&L.readPixels(I,G,U,k,ne.convert(tt),ne.convert(Ae),le)}finally{ae.bindFramebuffer(L.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(x,I,G,U,k,le,be,ce=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ue.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be]),Array.isArray(ge)&&(ge=ge[0]),ge)if(I>=0&&I<=x.width-U&&G>=0&&G<=x.height-k){let Pe=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ge);let ze=x.textures[ce],tt=ze.format,Ae=ze.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ce);let Ze=Ip(ze);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),L.readPixels(I,G,U,k,ne.convert(tt),ne.convert(Ae),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(L.READ_FRAMEBUFFER,Pe);let mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Dv(L,mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Rt),L.deleteSync(mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,G=0){let U=Math.pow(2,-G),k=Math.floor(x.image.width*U),le=Math.floor(x.image.height*U),be=I!==null?I.x:0,ce=I!==null?I.y:0;Ve.setTexture2D(x,0),ae.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,be,ce,k,le),ae.unbindTexture()},this.copyTextureToTexture=function(x,I,G=null,U=null,k=0,le=0){let be,ce,ge,Pe,ze,tt,Ae,Ze,Rt,mt=x.isCompressedTexture?x.mipmaps[le]:x.image;if(G!==null)be=G.max.x-G.min.x,ce=G.max.y-G.min.y,ge=G.isBox3?G.max.z-G.min.z:1,Pe=G.min.x,ze=G.min.y,tt=G.isBox3?G.min.z:0;else{let rt=Math.pow(2,-k);be=Math.floor(x.width*rt),ce=Math.floor(x.height*rt),x.isDataArrayTexture?ge=mt.depth:x.isData3DTexture?ge=Math.floor(mt.depth*rt):ge=1,Pe=0,ze=0,tt=0}U!==null?(Ae=U.x,Ze=U.y,Rt=U.z):(Ae=0,Ze=0,Rt=0);let ft=ne.convert(I.format),rn=ne.convert(I.type),we;I.isData3DTexture?(Ve.setTexture3D(I,0),we=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Ve.setTexture2DArray(I,0),we=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(I,0),we=L.TEXTURE_2D),ae.activeTexture(L.TEXTURE0),ae.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ae.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ae.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let dn=ae.getParameter(L.UNPACK_ROW_LENGTH),ot=ae.getParameter(L.UNPACK_IMAGE_HEIGHT),Ws=ae.getParameter(L.UNPACK_SKIP_PIXELS),an=ae.getParameter(L.UNPACK_SKIP_ROWS),Yo=ae.getParameter(L.UNPACK_SKIP_IMAGES);ae.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,Pe),ae.pixelStorei(L.UNPACK_SKIP_ROWS,ze),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,tt);let vs=x.isDataArrayTexture||x.isData3DTexture,Xs=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){let rt=Ue.get(x),Jt=Ue.get(I),ri=Ue.get(rt.__renderTarget),_t=Ue.get(Jt.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ri.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let $t=0;$t<ge;$t++)vs&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(x).__webglTexture,k,tt+$t),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(I).__webglTexture,le,Rt+$t)),L.blitFramebuffer(Pe,ze,Pe+be,ze+ce,Ae,Ze,Ae+be,Ze+ce,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||x.isRenderTargetTexture||Ue.has(x)){let rt=Ue.get(x),Jt=Ue.get(I);ae.bindFramebuffer(L.READ_FRAMEBUFFER,B),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let ri=0;ri<ge;ri++)vs?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.__webglTexture,k,tt+ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rt.__webglTexture,k),Xs?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Jt.__webglTexture,le,Rt+ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Jt.__webglTexture,le),k!==0?L.blitFramebuffer(Pe,ze,Pe+be,ze+ce,Ae,Ze,Ae+be,Ze+ce,L.COLOR_BUFFER_BIT,L.NEAREST):Xs?L.copyTexSubImage3D(we,le,Ae,Ze,Rt+ri,Pe,ze,be,ce):L.copyTexSubImage2D(we,le,Ae,Ze,Pe,ze,be,ce);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Xs?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(we,le,Ae,Ze,Rt,be,ce,ge,ft,rn,mt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(we,le,Ae,Ze,Rt,mt.width,mt.height,ge,ft,mt.data):L.texSubImage3D(we,le,Ae,Ze,Rt,be,ce,ge,ft,rn,mt):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,Ae,Ze,be,ce,ft,rn,mt.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,Ae,Ze,mt.width,mt.height,ft,mt.data):L.texSubImage2D(L.TEXTURE_2D,le,Ae,Ze,be,ce,ft,rn,mt);ae.pixelStorei(L.UNPACK_ROW_LENGTH,dn),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,Ws),ae.pixelStorei(L.UNPACK_SKIP_ROWS,an),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,Yo),le===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(we),ae.unbindTexture()},this.initRenderTarget=function(x){Ue.get(x).__webglFramebuffer===void 0&&Ve.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Ve.setTextureCube(x,0):x.isData3DTexture?Ve.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Ve.setTexture2DArray(x,0):Ve.setTexture2D(x,0),ae.unbindTexture()},this.resetState=function(){K=0,V=0,Z=null,ae.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}});var iE,sE,rE,aE,oE,lE,tu,y1=ai(()=>{gp();iE=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,sE=`
  uniform float uTime;
  uniform float uCharge;
  uniform float uFire;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.5);

    // Metallic brushed titanium frame around the edges
    float edgeY = abs(vUv.y - 0.5) * 2.0;
    float edgeX = abs(vUv.x - 0.5) * 2.0;
    float isFrame = smoothstep(0.56, 0.72, edgeY) + smoothstep(0.84, 0.94, edgeX);
    isFrame = clamp(isFrame, 0.0, 1.0);

    // Sleek ruby quartz slit glow
    float slitBand = exp(-pow((vUv.y - 0.5) * 4.5, 2.0));
    float scan = 0.85 + 0.15 * sin(vUv.x * 36.0 - uTime * 18.0);
    float energy = (0.35 + uCharge * 1.4 + uFire * 2.6) * slitBand * scan;

    vec3 ruby = vec3(1.0, 0.08, 0.16);
    vec3 coreWhite = vec3(1.0, 0.92, 0.90);
    vec3 slitColor = mix(ruby * 1.15, coreWhite, smoothstep(0.6, 2.2, energy));

    vec3 frameBase = vec3(0.16, 0.18, 0.22) + vec3(0.55, 0.62, 0.75) * fresnel * 0.9;
    vec3 rimGlow = ruby * (uCharge * 0.6 + uFire * 1.1) * fresnel;

    vec3 col = mix(slitColor * (0.65 + energy), frameBase + rimGlow, isFrame);
    float alpha = mix(0.86 + uFire * 0.14, 0.98, isFrame);
    gl_FragColor = vec4(col, alpha);
  }
`,rE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,aE=`
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // vUv.x runs 0 (visor origin) -> 1 (beam tip)
    // vUv.y runs 0 -> 1 across beam width
    float distY = abs(vUv.y - 0.5) * 2.0;

    float n1 = noise(vec2(vUv.x * 16.0 - uTime * 28.0, vUv.y * 10.0));
    float n2 = noise(vec2(vUv.x * 32.0 - uTime * 44.0, (vUv.y - 0.5) * 20.0));
    float wave = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.14;

    float core = exp(-pow((distY + wave * 0.4) * 5.6, 2.0));
    float inner = exp(-pow((distY + wave) * 2.4, 2.0));
    float outer = exp(-pow(distY * 1.25, 2.0));

    // Smooth fade right at origin edge and far tip
    float alongFade = smoothstep(0.0, 0.04, vUv.x) * (1.0 - smoothstep(0.88, 1.0, vUv.x));
    float pulse = 0.88 + 0.18 * sin(uTime * 60.0 + vUv.x * 20.0);

    vec3 crimson = vec3(1.0, 0.04, 0.10);
    vec3 ruby = vec3(1.0, 0.24, 0.28);
    vec3 whiteHot = vec3(1.0, 0.96, 0.94);

    vec3 col = crimson * outer * 1.2 + ruby * inner * 1.45 + whiteHot * core * 2.1;
    col *= alongFade * pulse * uIntensity;

    float alpha = clamp((outer * 0.72 + inner * 0.75 + core) * alongFade * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`,oE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,lE=`
  uniform float uTime;
  uniform float uOpen;       // 0..1 portal expansion factor
  uniform float uRingGlow;   // 0..1 overall ring intensity
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  vec3 destinationBackdrop(vec2 p, float t) {
    // Stylized mystic desert-cosmos sanctum horizon with glowing nebula sky
    float y = p.y * 0.5 + 0.5;
    vec3 zenith = vec3(0.04, 0.06, 0.19);
    vec3 midSky = vec3(0.18, 0.10, 0.34);
    vec3 horizon = vec3(0.95, 0.42, 0.16);

    vec3 sky = mix(horizon, midSky, smoothstep(0.28, 0.62, y));
    sky = mix(sky, zenith, smoothstep(0.55, 0.96, y));

    // Swirling nebula clouds
    float n = fbm(p * 2.4 + vec2(t * 0.06, -t * 0.04));
    sky += vec3(0.45, 0.18, 0.68) * smoothstep(0.45, 0.85, n) * smoothstep(0.25, 0.75, y) * 0.65;

    // Distant radiant star/sun near horizon
    float sunDist = length(p - vec2(0.0, -0.05));
    sky += vec3(1.0, 0.72, 0.36) * exp(-sunDist * 4.2) * 0.85;
    sky += vec3(1.0, 0.95, 0.82) * exp(-sunDist * 14.0) * 0.9;

    // Twinkling stars in upper sky
    vec2 grid = floor((p + 1.0) * 42.0);
    float sr = hash(grid);
    if (sr > 0.94 && y > 0.42) {
      vec2 gv = fract((p + 1.0) * 42.0) - 0.5;
      float star = exp(-length(gv) * 14.0);
      float twinkle = 0.55 + 0.45 * sin(t * 5.0 + sr * 90.0);
      sky += vec3(0.95, 0.92, 1.0) * star * twinkle;
    }

    // Layered silhouetted ridges at bottom
    float ridge1 = -0.26 + 0.08 * sin(p.x * 4.5 + 0.7) + 0.04 * sin(p.x * 11.0);
    float ridge2 = -0.34 + 0.07 * sin(p.x * 3.1 - 1.2) + 0.03 * cos(p.x * 8.5);
    if (p.y < ridge1) {
      sky = mix(vec3(0.14, 0.07, 0.14), vec3(0.28, 0.12, 0.10), smoothstep(ridge1 - 0.2, ridge1, p.y));
    }
    if (p.y < ridge2) {
      sky = vec3(0.05, 0.03, 0.07);
    }

    // Warm golden atmospheric bounce along inner rim
    float rimWarmth = smoothstep(0.45, 0.95, length(p));
    sky += vec3(1.0, 0.48, 0.10) * rimWarmth * 0.48;
    return sky;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0; // -1..1
    float r = length(p);
    float ang = atan(p.y, p.x);

    // Outer fiery radius shrinks cleanly with uOpen
    float portalR = mix(0.05, 0.78, uOpen);
    float rel = r - portalR;

    // Animated flame distortion along circumference
    float flameN = fbm(vec2(ang * 3.5 + uTime * 2.8, r * 8.0 - uTime * 4.0));
    float flameN2 = fbm(vec2(ang * 7.0 - uTime * 4.2, r * 12.0 + uTime * 3.0));
    float wobble = (flameN * 0.65 + flameN2 * 0.35 - 0.5) * 0.075;

    float ringDist = abs(rel + wobble);

    // Glowing fiery ring + white-hot core + outer ember haze
    float ringCore = exp(-pow(ringDist * 38.0, 2.0));
    float ringFire = exp(-pow(ringDist * 14.0, 2.0)) * (0.7 + 0.6 * flameN);
    float ringHalo = exp(-pow(ringDist * 6.0, 2.0));

    // Eldritch spinning segmented runes inside the ring band
    float seg = sin(ang * 12.0 - uTime * 3.5) * 0.5 + 0.5;
    float runeTick = smoothstep(0.42, 0.58, sin(ang * 24.0 + uTime * 2.2));
    float innerRune = exp(-pow((r - (portalR - 0.055)) * 68.0, 2.0)) * (0.4 + 0.6 * seg) * uOpen;
    float outerRune = exp(-pow((r - (portalR + 0.04)) * 55.0, 2.0)) * runeTick * uOpen;

    // Swirling spark streaks whipping around perimeter
    float streaks = pow(max(0.0, sin(ang * 9.0 - uTime * 8.0 + flameN * 4.0)), 6.0) * ringHalo;

    vec3 deepOrange = vec3(1.0, 0.25, 0.02);
    vec3 gold = vec3(1.0, 0.68, 0.14);
    vec3 whiteCore = vec3(1.0, 0.96, 0.80);

    vec3 ringCol = deepOrange * ringHalo * 1.15
                 + gold * ringFire * 1.5
                 + whiteCore * ringCore * 2.2
                 + gold * (innerRune + outerRune) * 0.9
                 + whiteCore * streaks * 1.1;
    ringCol *= uRingGlow;

    // Interior destination backdrop masked smoothly inside portalR
    float insideMask = 1.0 - smoothstep(portalR - 0.04, portalR + 0.015, r + wobble * 0.45);
    insideMask *= smoothstep(0.08, 0.35, uOpen);
    vec3 bg = destinationBackdrop(p / max(portalR, 0.12), uTime);

    vec3 col = bg * insideMask + ringCol;
    float ringAlpha = clamp((ringHalo * 0.65 + ringFire * 0.88 + ringCore + innerRune * 0.6 + outerRune * 0.5) * uRingGlow, 0.0, 1.0);
    float alpha = max(insideMask * 0.97, ringAlpha);

    gl_FragColor = vec4(col, alpha);
  }
`,tu=class{constructor(e=1280,n=720){this.width=e,this.height=n,this.renderer=new Jh({alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(e,n,!1),this.renderer.setClearColor(0,0),this.canvas=this.renderer.domElement,this.scene=new mo,this.camera=new _n(45,e/n,.05,50),this.camera.position.set(0,0,2.2);let i=new Po(16777215,.7);this.scene.add(i);let s=new Io(16756920,1.4);s.position.set(1.2,1.4,2.5),this.scene.add(s),this._initOpticBlast(),this._initSorcererPortal()}_initOpticBlast(){this.visorGroup=new vi,this.visorGroup.visible=!1;let e=new wo(.42,.42,.16,36,1,!0,-Math.PI*.31,Math.PI*.62);e.rotateY(0),this.visorUniforms={uTime:{value:0},uCharge:{value:0},uFire:{value:0}};let n=new Cn({vertexShader:iE,fragmentShader:sE,uniforms:this.visorUniforms,transparent:!0,side:Rn,depthWrite:!0});this.visorMesh=new sn(e,n),this.visorMesh.position.set(0,0,-.26),this.visorGroup.add(this.visorMesh);let i=new Eo({color:3883602,metalness:.85,roughness:.25}),s=new Fs(.055,.145,.36),r=new sn(s,i);r.position.set(-.34,0,-.02);let a=new sn(s,i);a.position.set(.34,0,-.02),this.visorGroup.add(r,a),this.beamUniforms={uTime:{value:0},uIntensity:{value:0}};let o=new Cn({vertexShader:rE,fragmentShader:aE,uniforms:this.beamUniforms,transparent:!0,blending:Ma,depthWrite:!1,side:Rn}),l=5.5,c=new Us(l,.42);c.translate(l*.5,0,0),this.beamGroup=new vi,this.beamGroup.position.set(0,0,.16),this.beamGroup.rotation.y=-Math.PI/2;let h=new sn(c,o),d=new sn(c,o);d.rotation.x=Math.PI/2,this.beamGroup.add(h,d),this.visorGroup.add(this.beamGroup),this.scene.add(this.visorGroup)}_initSorcererPortal(){this.portalGroup=new vi,this.portalGroup.visible=!1,this.portalUniforms={uTime:{value:0},uOpen:{value:0},uRingGlow:{value:0}};let e=new Cn({vertexShader:oE,fragmentShader:lE,uniforms:this.portalUniforms,transparent:!0,depthWrite:!1,side:Rn}),n=new Us(2,2);this.portalMesh=new sn(n,e),this.portalGroup.add(this.portalMesh);let i=180,s=new Float32Array(i*3),r=new Float32Array(i*3);this.sparkAngles=new Float32Array(i),this.sparkSpeeds=new Float32Array(i),this.sparkRadialOffset=new Float32Array(i),this.sparkZOffset=new Float32Array(i),this.sparkPhases=new Float32Array(i);for(let l=0;l<i;l++){this.sparkAngles[l]=Math.random()*Math.PI*2,this.sparkSpeeds[l]=1.6+Math.random()*2.8,this.sparkRadialOffset[l]=Math.random(),this.sparkZOffset[l]=(Math.random()-.5)*.25,this.sparkPhases[l]=Math.random();let c=new je().setHSL(.06+Math.random()*.08,1,.58+Math.random()*.3);r[l*3]=c.r,r[l*3+1]=c.g,r[l*3+2]=c.b}let a=new ti;a.setAttribute("position",new Bn(s,3)),a.setAttribute("color",new Bn(r,3));let o=new va({size:.045,vertexColors:!0,transparent:!0,opacity:.95,blending:Ma,depthWrite:!1});this.sparkPoints=new yo(a,o),this.portalGroup.add(this.sparkPoints),this.scene.add(this.portalGroup)}resize(e,n){this.width===e&&this.height===n||(this.width=e,this.height=n,this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n,!1))}screenToWorld(e,n,i=0){let s=this.camera.position.z-i,r=$h.degToRad(this.camera.fov),a=Math.tan(r/2)*s,o=a*this.camera.aspect;return{x:(e*2-1)*o,y:(1-n*2)*a,worldWidth:o*2,worldHeight:a*2}}setOpticBlast({visible:e,time:n,charge:i=0,fire:s=0,eyeCenter:r={x:.5,y:.42},eyeSpan:a=.12,quaternion:o=null,beamScaleY:l=1}){if(this.visorGroup.visible=e,!e)return;let c=this.screenToWorld(r.x,r.y,0);this.visorGroup.position.set(c.x,c.y,0);let h=Math.max(.28,a*c.worldWidth/.34);this.visorGroup.scale.setScalar(h),o?this.visorGroup.quaternion.copy(o):this.visorGroup.rotation.set(0,0,0),this.visorUniforms.uTime.value=n,this.visorUniforms.uCharge.value=i,this.visorUniforms.uFire.value=s,this.beamGroup.visible=s>.02,this.beamGroup.scale.set(1,Math.max(.15,l*(.45+s*.95)),1),this.beamUniforms.uTime.value=n,this.beamUniforms.uIntensity.value=s}setSorcererPortal({visible:e,time:n,center:i={x:.5,y:.5},radius:s=.3,open:r=0,ringGlow:a=0,dt:o=.016}){if(this.portalGroup.visible=e,!e)return;let l=this.screenToWorld(i.x,i.y,-.1);this.portalGroup.position.set(l.x,l.y,-.1);let c=Math.max(.5,s*l.worldHeight*2.55);this.portalMesh.scale.setScalar(c*.5),this.sparkPoints.scale.setScalar(c*.5),this.portalUniforms.uTime.value=n,this.portalUniforms.uOpen.value=r,this.portalUniforms.uRingGlow.value=a;let h=$h.lerp(.05,.78,r),d=this.sparkPoints.geometry.getAttribute("position"),u=d.array;for(let f=0;f<this.sparkAngles.length;f++){this.sparkAngles[f]-=this.sparkSpeeds[f]*o;let _=(this.sparkPhases[f]+n*1.4)%1,y=_*(.08+this.sparkRadialOffset[f]*.24)*a,g=h+y,p=this.sparkAngles[f];u[f*3]=Math.cos(p)*g,u[f*3+1]=Math.sin(p)*g,u[f*3+2]=this.sparkZOffset[f]+_*.14}d.needsUpdate=!0,this.sparkPoints.material.opacity=Math.min(1,a*1.15)}render(){return this.renderer.render(this.scene,this.camera),this.canvas}dispose(){this.renderer.dispose()}}});function uE(t,e){let n=t?.faceLandmarks,i={x:.5,y:.42},s=.13,r=e;if(n&&n.length>263){let a=n[33],o=n[263];if(i={x:(a.x+o.x)*.5,y:(a.y+o.y)*.5},s=Math.max(.085,Math.hypot(o.x-a.x,o.y-a.y)),t.faceMatrix&&t.faceMatrix.length===16)S1.fromArray(t.faceMatrix),S1.decompose(cE,M1,hE),r.copy(M1);else{let l=n[1]||n[4],c=-Math.atan2(o.y-a.y,o.x-a.x),h=(l.x-i.x)/s*1.15,d=((l.y-i.y)/s-.52)*.9;r.setFromEuler(new xi(d,h,c,"YXZ"))}}else r.identity();return{eyeCenter:i,eyeSpan:s,quat:r}}var S1,cE,M1,hE,nu,b1=ai(()=>{gp();S1=new pt,cE=new z,M1=new En,hE=new z;nu=class{constructor(){this.id="optic-blast",this.active=!1,this.elapsed=0,this.duration=4.4,this.smoothQuat=new En,this.lastQuat=new En,this.smoothCenter={x:.5,y:.42},this.smoothSpan=.13,this.embers=[]}trigger(){this.active=!0,this.elapsed=0,this.embers=[]}stop(){this.active=!1,this.elapsed=0,this.embers=[]}needsSegmentation(){return this.active&&this.elapsed>=1.9}update({dt:e,time:n,tracking:i,threeFX:s,width:r,height:a}){if(!this.active)return s.setOpticBlast({visible:!1,time:n}),{active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null};this.elapsed+=e;let o=this.elapsed;if(o>=this.duration)return this.stop(),s.setOpticBlast({visible:!1,time:n}),{active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null};let l=uE(i,this.lastQuat),c=Math.min(1,e*16);this.smoothCenter.x+=(l.eyeCenter.x-this.smoothCenter.x)*c,this.smoothCenter.y+=(l.eyeCenter.y-this.smoothCenter.y)*c,this.smoothSpan+=(l.eyeSpan-this.smoothSpan)*c,this.smoothQuat.slerp(l.quat,c);let h=0,d=0,u=!0,f=1,_=1,y=0,g=0;if(o<.55)h=Math.min(1,o/.55),_=.2,y=h*3;else if(o<2.25){let T=Math.min(1,(o-.55)/.12),w=.92+.12*Math.sin(o*58);h=1,d=T*w,_=1.1+.25*Math.sin(o*42),y=(10+6*Math.sin(o*31))*T,o<.72&&(g=(1-(o-.55)/.17)*.48)}else if(o<2.95){let T=(o-2.25)/.7;d=Math.max(0,1-T*2.2),h=Math.max(0,1-T*1.4),u=T<.55,_=Math.max(.1,1-T),y=(1-T)*10,f=Math.max(0,1-Math.pow(T,1.35)),g=Math.sin(T*Math.PI)*.62}else if(o<3.85)u=!1,f=0;else{u=!1;let T=(o-3.85)/(this.duration-3.85);f=T*T*(3-2*T)}if(s.setOpticBlast({visible:u,time:n,charge:h,fire:d,eyeCenter:this.smoothCenter,eyeSpan:this.smoothSpan,quaternion:this.smoothQuat,beamScaleY:_}),(h>.25||d>.1)&&this.embers.length<110){let T=d>.2?6:2;for(let w=0;w<T;w++){let A=(Math.random()-.5)*Math.PI*1.1,S=(140+Math.random()*340)*(d>.2?1.5:.7);this.embers.push({x:this.smoothCenter.x*r+(Math.random()-.5)*this.smoothSpan*r*.9,y:this.smoothCenter.y*a+(Math.random()-.5)*18,vx:Math.cos(A)*S*(Math.random()<.5?-1:1),vy:Math.sin(A)*S*.6-40,life:1,size:2+Math.random()*4.5})}}for(let T=this.embers.length-1;T>=0;T--){let w=this.embers[T];w.x+=w.vx*e,w.y+=w.vy*e,w.vy+=120*e,w.life-=e*(1.2+Math.random()*.9),w.life<=0&&this.embers.splice(T,1)}let p=(Math.random()*2-1)*y,b=(Math.random()*2-1)*y;return{active:!0,vanishAlpha:f,shakeX:p,shakeY:b,overlay:{eyeX:this.smoothCenter.x*r,eyeY:this.smoothCenter.y*a,faceRadius:Math.max(70,this.smoothSpan*r*1.35),glowStrength:Math.min(1,h*.55+d*.9),flash:g,embers:this.embers}}}draw2DOverlay(e,n,i,s){if(s){if(s.glowStrength>.02){e.save(),e.globalCompositeOperation="screen";let r=e.createRadialGradient(s.eyeX,s.eyeY,s.faceRadius*.1,s.eyeX,s.eyeY,s.faceRadius*2.4);r.addColorStop(0,`rgba(255, 190, 190, ${.42*s.glowStrength})`),r.addColorStop(.28,`rgba(255, 30, 48, ${.58*s.glowStrength})`),r.addColorStop(.7,`rgba(180, 10, 26, ${.24*s.glowStrength})`),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i),e.restore()}if(s.embers?.length){e.save(),e.globalCompositeOperation="lighter";for(let r of s.embers)e.fillStyle=`rgba(255, ${Math.round(70+r.life*165)}, ${Math.round(60+r.life*130)}, ${r.life})`,e.beginPath(),e.arc(r.x,r.y,r.size*r.life,0,Math.PI*2),e.fill();e.restore()}s.flash>.01&&(e.save(),e.fillStyle=`rgba(255, 65, 75, ${s.flash})`,e.fillRect(0,0,n,i),e.restore())}}}});function w1(t){return 1-Math.pow(1-t,3)}function dE(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}var iu,E1=ai(()=>{iu=class{constructor(){this.id="sorcerer-portal",this.active=!1,this.elapsed=0,this.duration=5.3,this.center={x:.52,y:.5},this.burstSparks=[]}trigger(e={}){this.active=!0,this.elapsed=0,this.burstSparks=[],e.anchor&&Number.isFinite(e.anchor.x)&&Number.isFinite(e.anchor.y)?this.center={x:Math.min(.75,Math.max(.25,e.anchor.x)),y:Math.min(.72,Math.max(.28,e.anchor.y))}:this.center={x:.5,y:.5}}stop(){this.active=!1,this.elapsed=0,this.burstSparks=[]}needsSegmentation(){return this.active&&this.elapsed>=.4&&this.elapsed<=4.35}update({dt:e,time:n,threeFX:i,width:s,height:r}){if(!this.active)return i.setSorcererPortal({visible:!1,time:n}),{active:!1,vanishAlpha:1,personTransform:null,drawPortalBehindPerson:!1,shakeX:0,shakeY:0,overlay:null};this.elapsed+=e;let a=this.elapsed;if(a>=this.duration)return this.stop(),i.setSorcererPortal({visible:!1,time:n}),{active:!1,vanishAlpha:1,personTransform:null,drawPortalBehindPerson:!1,shakeX:0,shakeY:0,overlay:null};let o=0,l=0,c=.44,h=1,d=null,u=0,f=0,_=!0;if(a<.85){let p=a/.85;o=w1(p)*.48,l=Math.min(1,p*1.45),u=l*.42,f=l*1.8}else if(a<2.05){let p=(a-.85)/1.2;o=.48+w1(p)*.52,l=1,u=.42+p*.35,f=2.4+Math.sin(a*19)*.8}else if(a<3.35){let p=(a-2.05)/1.3,b=dE(p);o=1,l=1,u=.78,f=4.2*Math.sin(p*Math.PI);let T=Math.max(.05,1-b*.92),w=(this.center.x-.5)*s*b,A=(this.center.y-.5)*r*b,S=b*.38;h=Math.max(0,1-Math.pow(p,2.2)),d={scale:T,offsetX:w,offsetY:A,rotation:S,centerX:this.center.x*s,centerY:this.center.y*r}}else if(a<4.25){let p=(a-3.35)/.9;if(o=Math.max(0,1-Math.pow(p,1.45)),l=Math.max(0,1-Math.pow(p,2.4)),u=(1-p)*.65,h=0,p>.7&&this.burstSparks.length<40)for(let b=0;b<6;b++){let T=Math.random()*Math.PI*2,w=120+Math.random()*280;this.burstSparks.push({x:this.center.x*s,y:this.center.y*r,vx:Math.cos(T)*w,vy:Math.sin(T)*w,life:1,size:2.2+Math.random()*4})}}else{_=!1;let p=(a-4.25)/(this.duration-4.25);h=p<.3?0:Math.min(1,(p-.3)/.7)}if(i.setSorcererPortal({visible:_,time:n,center:this.center,radius:c,open:o,ringGlow:l,dt:e}),_&&l>.2&&this.burstSparks.length<130){let p=c*r*(.1+.85*o),b=this.center.x*s,T=this.center.y*r,w=o>.5?5:3;for(let A=0;A<w;A++){let S=Math.random()*Math.PI*2,m=130+Math.random()*260;this.burstSparks.push({x:b+Math.cos(S)*p,y:T+Math.sin(S)*p,vx:-Math.sin(S)*m+Math.cos(S)*75,vy:Math.cos(S)*m+Math.sin(S)*75,life:1,size:1.5+Math.random()*2.8})}}for(let p=this.burstSparks.length-1;p>=0;p--){let b=this.burstSparks[p];b.x+=b.vx*e,b.y+=b.vy*e,b.vx*=.96,b.vy=b.vy*.96+90*e,b.life-=e*1.65,b.life<=0&&this.burstSparks.splice(p,1)}let y=(Math.random()*2-1)*f,g=(Math.random()*2-1)*f;return{active:!0,vanishAlpha:h,personTransform:d,drawPortalBehindPerson:!0,shakeX:y,shakeY:g,overlay:{cx:this.center.x*s,cy:this.center.y*r,radius:c*r*(.3+.7*o),warmGlow:u,sparks:this.burstSparks}}}draw2DOverlay(e,n,i,s){if(s){if(s.warmGlow>.02){e.save(),e.globalCompositeOperation="screen";let r=e.createRadialGradient(s.cx,s.cy,s.radius*.15,s.cx,s.cy,s.radius*2.2);r.addColorStop(0,`rgba(255, 195, 95, ${.32*s.warmGlow})`),r.addColorStop(.5,`rgba(255, 110, 15, ${.26*s.warmGlow})`),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i),e.restore()}if(s.sparks?.length){e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let r of s.sparks)e.strokeStyle=`rgba(255, ${Math.round(130+r.life*115)}, ${Math.round(35+r.life*130)}, ${r.life})`,e.lineWidth=r.size*r.life,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-r.vx*.032,r.y-r.vy*.032),e.stroke();e.restore()}}}}});var su,T1=ai(()=>{Ia();$d();S_();M_();y1();b1();E1();su=class{constructor({baseUrl:e,assetFetcher:n=null,outputCanvas:i=null,onStateChange:s=()=>{}}){this.baseUrl=e,this.onStateChange=s,this.canvas=i||document.createElement("canvas"),this.canvas.width=1280,this.canvas.height=720,this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.video=null,this.running=!1,this.rafId=0,this.fallbackTimer=0,this.lastFrameMs=0,this.startMs=performance.now(),this.activePowerId=Lp,this.gesturesEnabled=!0,this.showDebug=!1,this.mirrorInput=!1,this.tracker=new Ql({baseUrl:e,assetFetcher:n,onStatus:r=>{this.trackingStatus=r,this._emitState()}}),this.trackingStatus={phase:"idle",message:"Waiting for camera\u2026"},this.gestures=new ec,this.background=new tc,this.background.onStateChange=()=>this._emitState(),this.threeFX=null,this.powers={"optic-blast":new nu,"sorcerer-portal":new iu},this.currentActivePower=null,this.outputStream=null}_ensureThreeFX(){this.threeFX||(this.threeFX=new tu(this.canvas.width,this.canvas.height))}_emitState(){this.onStateChange(this.getState())}getState(){return{activePowerId:this.activePowerId,gesturesEnabled:this.gesturesEnabled,hasCleanBg:this.background.hasCleanBg,countdownActive:this.background.countdownActive,countdownSec:this.background.countdownActive?this.background.lastDisplayedSec:0,powerRunning:!!this.currentActivePower?.active,trackingStatus:this.trackingStatus,showDebug:this.showDebug,hasFace:!!this.tracker.latest.faceLandmarks,handCount:this.tracker.latest.hands?.length||0}}setPower(e){let n=wr(e);n&&(this.currentActivePower&&this.currentActivePower.id!==n.id&&(this.currentActivePower.stop(),this.currentActivePower=null),this.activePowerId=n.id,this.gestures.resetHold(),this._emitState())}setGesturesEnabled(e){this.gesturesEnabled=!!e,this.gesturesEnabled||this.gestures.resetHold(),this._emitState()}setShowDebug(e){this.showDebug=!!e,this._emitState()}triggerPower(e=this.activePowerId,n={}){let i=wr(e),s=this.powers[i.id];return s?(this.currentActivePower&&this.currentActivePower!==s&&this.currentActivePower.stop(),this.activePowerId=i.id,this.currentActivePower=s,s.trigger(n),this._emitState(),!0):!1}stopPower(){this.currentActivePower&&(this.currentActivePower.stop(),this.currentActivePower=null),this.threeFX&&(this.threeFX.setOpticBlast({visible:!1,time:0}),this.threeFX.setSorcererPortal({visible:!1,time:0})),this._emitState()}startCleanBgCapture(){this.background.startCountdown()}clearCleanBg(){this.background.clear()}attachVideo(e){this.video=e,e.videoWidth>0&&e.videoHeight>0&&this._syncDimensions(e.videoWidth,e.videoHeight),!this.tracker.ready&&!this.tracker.loading&&this.tracker.init(),this._ensureThreeFX(),this.start()}captureStream(e=30){return this.outputStream||(this.outputStream=this.canvas.captureStream(e)),this.outputStream}_syncDimensions(e,n){if(!e||!n)return;let i=1280,s=e>i?i/e:1,r=Math.round(e*s),a=Math.round(n*s);(this.canvas.width!==r||this.canvas.height!==a)&&(this.canvas.width=r,this.canvas.height=a,this.threeFX?.resize(r,a))}start(){if(this.running)return;this.running=!0,this.lastFrameMs=performance.now();let e=()=>{this.running&&(this._renderFrame(performance.now()),this.rafId=requestAnimationFrame(e))};this.rafId=requestAnimationFrame(e),this.fallbackTimer=window.setInterval(()=>{this.running&&performance.now()-this.lastFrameMs>90&&this._renderFrame(performance.now())},Math.round(1e3/30))}stop(){this.running=!1,cancelAnimationFrame(this.rafId),clearInterval(this.fallbackTimer)}_renderFrame(e){let n=Math.min(.08,Math.max(.001,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let i=(e-this.startMs)/1e3,s=this.video,r=this.ctx,a=this.canvas.width,o=this.canvas.height;if(!s||s.readyState<2||s.videoWidth===0){r.fillStyle="#0b0f17",r.fillRect(0,0,a,o);return}this._syncDimensions(s.videoWidth,s.videoHeight),this._ensureThreeFX();let l=this.background.update(s,e,n),c=this.currentActivePower,h=!!(c?.active&&c.needsSegmentation()),d=this.tracker.detect(s,e,h),u=this.gestures.update({tracking:d,activePowerId:this.activePowerId,enabled:this.gesturesEnabled&&!this.background.countdownActive&&!c?.active,nowMs:e});u.triggeredPowerId&&this.triggerPower(u.triggeredPowerId,{anchor:u.spinCenter||u.anchor});let f={active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null};if(this.currentActivePower?.active&&(f=this.currentActivePower.update({dt:n,time:i,tracking:d,threeFX:this.threeFX,width:a,height:o}),f.active||(this.currentActivePower=null,this._emitState())),r.save(),r.setTransform(1,0,0,1,0,0),r.fillStyle="#000",r.fillRect(0,0,a,o),(f.shakeX||f.shakeY)&&r.translate(f.shakeX,f.shakeY),!f.active)r.drawImage(s,0,0,a,o);else if(f.drawPortalBehindPerson){this.background.drawCleanBackground(r,a,o,s);let _=this.threeFX.render();if(r.drawImage(_,0,0,a,o),f.vanishAlpha>.01){let y=this.background.extractPersonCanvas(s,d.personMask,d.maskWidth,d.maskHeight);if(y){if(r.save(),r.globalAlpha=f.vanishAlpha,f.personTransform){let g=f.personTransform;r.translate(g.centerX,g.centerY),r.rotate(g.rotation),r.scale(g.scale,g.scale),r.translate(-g.centerX,-g.centerY)}r.drawImage(y,0,0,a,o),r.restore()}}this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}else{if(f.vanishAlpha<.999){if(this.background.drawCleanBackground(r,a,o,s),f.vanishAlpha>.01){let y=this.background.extractPersonCanvas(s,d.personMask,d.maskWidth,d.maskHeight);y&&(r.save(),r.globalAlpha=f.vanishAlpha,r.drawImage(y,0,0,a,o),r.restore())}}else r.drawImage(s,0,0,a,o);let _=this.threeFX.render();r.drawImage(_,0,0,a,o),this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}r.restore(),u.holdingPowerId&&u.anchor&&u.progress>0&&this._drawHoldRing(r,u.anchor.x*a,u.anchor.y*o,u.progress,wr(u.holdingPowerId).accent),this.showDebug&&this._drawDebugLandmarks(r,a,o,d),l>0&&this._drawCountdown(r,a,o,l),this.background.flashAlpha>.01&&(r.fillStyle=`rgba(255, 255, 255, ${this.background.flashAlpha})`,r.fillRect(0,0,a,o))}_drawHoldRing(e,n,i,s,r){e.save(),e.lineWidth=5,e.strokeStyle="rgba(15, 23, 42, 0.55)",e.beginPath(),e.arc(n,i,26,0,Math.PI*2),e.stroke(),e.strokeStyle=r,e.shadowColor=r,e.shadowBlur=12,e.lineCap="round",e.beginPath(),e.arc(n,i,26,-Math.PI/2,-Math.PI/2+s*Math.PI*2),e.stroke(),e.restore()}_drawCountdown(e,n,i,s){let r=Math.ceil(s),a=s-Math.floor(s),o=n*.5,l=i*.5;e.save(),e.fillStyle="rgba(8, 12, 22, 0.45)",e.fillRect(0,0,n,i),e.strokeStyle="rgba(255, 255, 255, 0.25)",e.lineWidth=8,e.beginPath(),e.arc(o,l,74,0,Math.PI*2),e.stroke(),e.strokeStyle="#38bdf8",e.lineWidth=8,e.lineCap="round",e.beginPath(),e.arc(o,l,74,-Math.PI/2,-Math.PI/2+Math.max(.01,a)*Math.PI*2),e.stroke(),e.fillStyle="#ffffff",e.font="700 68px system-ui, -apple-system, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(String(r),o,l+2),e.font="600 22px system-ui, -apple-system, sans-serif",e.fillStyle="rgba(255,255,255,0.9)",e.fillText("Step out of frame for clean background",o,l+114),e.restore()}_drawDebugLandmarks(e,n,i,s){if(e.save(),s.faceLandmarks){e.fillStyle="rgba(56, 189, 248, 0.7)";for(let r=0;r<s.faceLandmarks.length;r+=6){let a=s.faceLandmarks[r];e.fillRect(a.x*n-1.5,a.y*i-1.5,3,3)}e.fillStyle="#ff2a3c";for(let r of[33,263,127,356,1]){let a=s.faceLandmarks[r];a&&(e.beginPath(),e.arc(a.x*n,a.y*i,4,0,Math.PI*2),e.fill())}}if(s.hands?.length)for(let r of s.hands){e.fillStyle="rgba(255, 165, 30, 0.9)";for(let a of r)e.beginPath(),e.arc(a.x*n,a.y*i,3.5,0,Math.PI*2),e.fill()}e.restore()}dispose(){this.stop(),this.tracker.dispose(),this.threeFX?.dispose()}}});var yE=k1(()=>{Ia();$d();T1();Xd();var fE=typeof chrome<"u"&&chrome.runtime&&chrome.runtime.getURL?chrome.runtime.getURL("assets/mediapipe/"):new URL("./assets/mediapipe/",window.location.href).href,R1=document.getElementById("stageCanvas"),_p=document.getElementById("webcamVideo"),pE=document.getElementById("cameraOverlay"),Xo=document.getElementById("startCamBtn"),vp=document.getElementById("cameraError"),mE=document.getElementById("statusDot"),gE=document.getElementById("statusText"),_E=document.getElementById("faceBadge"),vE=document.getElementById("handBadge"),I1=document.getElementById("triggerBtn"),xp=document.getElementById("captureBgBtn"),P1=document.getElementById("clearBgBtn"),ru=document.getElementById("gestureToggle"),yp=document.getElementById("debugToggle"),C1=document.getElementById("mirrorToggle"),xE=document.getElementById("powerList"),L1=[];for(let t of Ra){let e=document.createElement("button");e.className="power-card",e.dataset.powerId=t.id,e.style.setProperty("--accent",t.accent),e.disabled=!t.implemented,e.innerHTML=`
    <span class="power-emoji">${t.icon}</span>
    <div class="power-info">
      <div class="power-row">
        <span>${t.name}</span>
        <span class="power-key">${t.slot}</span>
      </div>
      <div class="power-gesture">${t.gesture}</div>
    </div>
  `,t.implemented&&e.addEventListener("click",()=>{Dt.setPower(t.id),typeof chrome<"u"&&chrome.storage?.local&&chrome.storage.local.set({activePowerId:t.id})}),xE.appendChild(e),L1.push(e)}var Dt=new su({baseUrl:fE,outputCanvas:R1,onStateChange:$o});function $o(t){let e=wr(t.activePowerId),n=t.trackingStatus?.phase||"idle";mE.className=`dot ${n==="ready"?"ready":n==="loading"?"loading":n==="error"?"error":""}`,gE.textContent=t.trackingStatus?.message||"Ready",_E.textContent=`Face: ${t.hasFace?"Locked":"\u2014"}`,vE.textContent=`Hands: ${t.handCount}`,I1.textContent=t.powerRunning?`Stop ${e.name}`:`Fire ${e.name} (Space)`,xp.textContent=t.countdownActive?`Capturing in ${t.countdownSec}\u2026`:t.hasCleanBg?"\u2713 Clean Background (Retake)":"Capture Clean Background (3s)",xp.classList.toggle("captured",t.hasCleanBg),P1.classList.toggle("hidden",!t.hasCleanBg),ru.checked=t.gesturesEnabled,yp.checked=t.showDebug,L1.forEach(i=>{i.classList.toggle("selected",i.dataset.powerId===t.activePowerId)})}setInterval(()=>{Dt.running&&$o(Dt.getState())},250);async function D1(){vp.classList.add("hidden"),Xo.disabled=!0,Xo.textContent="Starting camera\u2026";try{let t=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"},audio:!1});_p.srcObject=t,await _p.play(),pE.classList.add("hidden"),Dt.attachVideo(_p),$o(Dt.getState())}catch(t){Xo.disabled=!1,Xo.textContent="Retry Webcam",vp.textContent=`Could not access webcam: ${t?.message||t}`,vp.classList.remove("hidden")}}Xo.addEventListener("click",D1);I1.addEventListener("click",()=>{Dt.currentActivePower?.active?Dt.stopPower():Dt.triggerPower(Dt.activePowerId)});xp.addEventListener("click",()=>Dt.startCleanBgCapture());P1.addEventListener("click",()=>Dt.clearCleanBg());ru.addEventListener("change",()=>{Dt.setGesturesEnabled(ru.checked),typeof chrome<"u"&&chrome.storage?.local&&chrome.storage.local.set({gesturesEnabled:ru.checked})});yp.addEventListener("change",()=>{Dt.setShowDebug(yp.checked)});C1.addEventListener("change",()=>{R1.classList.toggle("mirrored",C1.checked)});window.addEventListener("keydown",t=>{if(t.code==="Space"&&t.target===document.body){t.preventDefault(),Dt.currentActivePower?.active?Dt.stopPower():Dt.triggerPower(Dt.activePowerId);return}if(t.altKey&&t.shiftKey&&!t.ctrlKey&&!t.metaKey){let e=parseInt(t.code.replace("Digit",""),10);if(e>=1&&e<=8){let n=Dp(e);n&&n.implemented&&(t.preventDefault(),Dt.setPower(n.id))}}});typeof chrome<"u"&&chrome.storage?.local?chrome.storage.local.get(["activePowerId","gesturesEnabled"],t=>{t.activePowerId&&Dt.setPower(t.activePowerId),typeof t.gesturesEnabled=="boolean"&&Dt.setGesturesEnabled(t.gesturesEnabled),$o(Dt.getState())}):$o(Dt.getState());D1()});yE();})();
