(()=>{var Yt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var py=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};function Cr(t){return Na.find(e=>e.id===t)||Na[0]}function Kp(t){return Na.find(e=>e.slot===t)||null}var Na,jp,Fa=Yt(()=>{Na=[{id:"optic",slot:1,shortcut:"Alt+Shift+1",name:"Optic Blast",gesture:"Two fingers on temple",accent:"#dc4c5d",implemented:!0,description:"Visor locks to head pose and projects a single beam along your gaze. Turning toward the lens triggers a crimson flash to the clean plate."},{id:"steel-mask",slot:2,shortcut:"Alt+Shift+2",name:"Steel Mask",gesture:"Open palm raised",accent:"#3ba874",implemented:!0,description:"Vertical emerald scan forms the metallic mask and hood, builds dual hand spheres, then sweeps an overhead disc downward to reveal the plate."},{id:"portal",slot:3,shortcut:"Alt+Shift+3",name:"Sorcerer's Portal",gesture:"Palm out + sweep",accent:"#d98d45",implemented:!0,description:"Golden mandala opens a vertical oval portal to the beach backdrop, pulls your silhouette inward, and holds open over the empty chair."},{id:"telepath",slot:4,shortcut:"Alt+Shift+4",name:"Telepath Fade",gesture:"Flat palm near temple",accent:"#5ba4cf",implemented:!0,description:"Concentric waves pulse from your temples with split ghost trails as your silhouette dissolves smoothly into the clean plate."},{id:"claws",slot:5,shortcut:"Alt+Shift+5",name:"Claw Slashes",gesture:"Three fingers raised",accent:"#a1a1aa",implemented:!0,description:"Three staggered diagonal metallic slashes sweep across the frame with brief lens shake and sparks before cutting to the clean plate."},{id:"bifrost",slot:6,shortcut:"Alt+Shift+6",name:"Bifrost Beam",gesture:"Hand raised overhead",accent:"#9a7bd8",implemented:!0,description:"Overhead charge drops a vertical chromatic column with concentric base rings, extracting your silhouette and lingering over the chair."},{id:"snap",slot:7,shortcut:"Alt+Shift+7",name:"Snap to Ash",gesture:"Thumb + middle snap",accent:"#cf9948",implemented:!0,description:"Pinch release fires a shockwave ring and seeds ember-edged ash particles from your segmented silhouette, swept sideways into the plate."},{id:"gold-rings",slot:8,shortcut:"Alt+Shift+8",name:"Gold Rings",gesture:"Both palms forward",accent:"#c9ae58",implemented:!0,description:"Three tilted geometric rings orbit your torso, then collapse inward with a warm exposure flash into the clean plate."}],jp="optic"});var Ei,Zp,Ai,Jp=Yt(()=>{Ei='width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"',Zp={optic:`<svg ${Ei}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><line x1="7" y1="12" x2="21" y2="12"/><circle cx="10" cy="12" r="2"/></svg>`,"steel-mask":`<svg ${Ei}><path d="M12 3l7 3v5c0 4.8-3 8.4-7 10-4-1.6-7-5.2-7-10V6l7-3Z"/><path d="M8.5 11.2h2.5"/><path d="M13 11.2h2.5"/><path d="M12 8.5v7"/></svg>`,portal:`<svg ${Ei}><circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="4.5" ry="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17" stroke-dasharray="2 3"/></svg>`,telepath:`<svg ${Ei}><circle cx="12" cy="12" r="2.2"/><path d="M7.8 16.2a6 6 0 0 1 0-8.4"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4"/><path d="M4.8 19.2a10.2 10.2 0 0 1 0-14.4"/><path d="M19.2 4.8a10.2 10.2 0 0 1 0 14.4"/></svg>`,claws:`<svg ${Ei}><path d="M5 19L15 5"/><path d="M9.5 19L19.5 5"/><path d="M14 19L21 9.5"/></svg>`,bifrost:`<svg ${Ei}><path d="M9 3v18"/><path d="M15 3v18"/><path d="M12 3v18" stroke-dasharray="3 3"/><ellipse cx="12" cy="19" rx="7" ry="2.2"/></svg>`,snap:`<svg ${Ei}><path d="M12 3l1.6 4.8L18.5 9l-4.2 2.9L15.4 17 12 14l-3.4 3 1.1-5.1L5.5 9l4.9-1.2L12 3Z"/><circle cx="19" cy="18.5" r="1"/></svg>`,"gold-rings":`<svg ${Ei}><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(-24 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="4.5" transform="rotate(24 12 12)"/><circle cx="12" cy="12" r="1.5"/></svg>`},Ai={brand:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M6.5 12h11"/></svg>',camera:`<svg ${Ei}><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.2-1.8h4.6L15.5 6h2A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z"/><circle cx="12" cy="12.5" r="3.2"/></svg>`,plate:`<svg ${Ei}><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 15l4.5-4.5L12 15l3.5-3.5L21 16"/></svg>`,reset:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',play:'<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5.2v13.6L18.5 12 7 5.2Z"/></svg>',stop:'<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',check:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',hand:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a1.5 1.5 0 0 0-3 0v3"/><path d="M15 9V4.5a1.5 1.5 0 0 0-3 0V9"/><path d="M12 9V5.5a1.5 1.5 0 0 0-3 0V11"/><path d="M9 11V8.5a1.5 1.5 0 0 0-3 0V14a6 6 0 0 0 6 6h1.5a4.5 4.5 0 0 0 4.5-4.5v-4.5a1.5 1.5 0 0 0-3 0"/></svg>',keyboard:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M13.5 10h.01M17 10h.01M7.5 14h9"/></svg>',external:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5"/><path d="M10 14L19 5"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></svg>'}});function y0(t,e){e:{for(var n=["CLOSURE_FLAGS"],i=Br,s=0;s<n.length;s++)if((i=i[n[s]])==null){n=null;break e}n=i}return(t=n&&n[t])!=null?t:e}function yt(t,e){t=t.split(".");for(var n,i=Br;t.length&&(n=t.shift());)t.length||e===void 0?i=i[n]&&i[n]!==Object.prototype[n]?i[n]:i[n]={}:i[n]=e}function js(){throw Error("Invalid UTF8")}function Qp(t,e){return e=String.fromCharCode.apply(null,e),t==null?e:t+e}function x0(t){if(_y)t=(my||=new TextEncoder).encode(t);else{let n=0,i=new Uint8Array(3*t.length);for(let s=0;s<t.length;s++){var e=t.charCodeAt(s);if(e<128)i[n++]=e;else{if(e<2048)i[n++]=e>>6|192;else{if(e>=55296&&e<=57343){if(e<=56319&&s<t.length){let r=t.charCodeAt(++s);if(r>=56320&&r<=57343){e=1024*(e-55296)+r-56320+65536,i[n++]=e>>18|240,i[n++]=e>>12&63|128,i[n++]=e>>6&63|128,i[n++]=63&e|128;continue}s--}e=65533}i[n++]=e>>12|224,i[n++]=e>>6&63|128}i[n++]=63&e|128}}t=n===i.length?i:i.subarray(0,n)}return t}function tm(){var t=Br.navigator;return t&&(t=t.userAgent)?t:""}function Ul(t){return Ul[" "](t),t}function yy(t){var e=t.length,n=3*e/4;n%3?n=Math.floor(n):"=.".indexOf(t[e-1])!=-1&&(n="=.".indexOf(t[e-2])!=-1?n-2:n-1);var i=new Uint8Array(n),s=0;return(function(r,a){function o(c){for(;l<r.length;){let h=r.charAt(l++),u=za[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}M0();for(var l=0;;){let c=o(-1),h=o(0),u=o(64),d=o(64);if(d===64&&c===-1)break;a(c<<2|h>>4),u!=64&&(a(h<<4&240|u>>2),d!=64&&a(u<<6&192|d))}})(t,function(r){i[s++]=r}),s!==n?i.subarray(0,s):i}function M0(){if(!za){za={};var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),e=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){let i=t.concat(e[n].split(""));S0[n]=i;for(let s=0;s<i.length;s++){let r=i[s];za[r]===void 0&&(za[r]=s)}}}}function My(t){return Sy[t]||""}function w0(t){if(!b0)return yy(t);t=nm.test(t)?t.replace(nm,My):t,t=atob(t);var e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e}function id(t){return xy&&t!=null&&t instanceof Uint8Array}function sd(t){E0(kr);var e=t.h;return(e=e==null||id(e)?e:typeof e=="string"?w0(e):null)==null?e:t.h=e}function sr(){return by||=new Ri(null,kr)}function E0(t){if(t!==kr)throw Error("illegal external caller")}function A0(t,e){t.__closure__error__context__984382||(t.__closure__error__context__984382={}),t.__closure__error__context__984382.severity=e}function qa(t){return A0(t=Error(t),"warning"),t}function Gr(t,e){if(t!=null){var n=wy??={},i=n[t]||0;i>=e||(n[t]=i+1,A0(t=Error(),"incident"),(function(s){Br.setTimeout(()=>{throw s},0)})(t))}}function lr(){return typeof BigInt=="function"}function os(t,e,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&t?Symbol.for(t):t!=null?Symbol(t):Symbol():e}function Ja(t,e){qr||Ee in t||R0(t,C0),t[Ee]|=e}function Vt(t,e){qr||Ee in t||R0(t,C0),t[Ee]=e}function Yr(t){return Ja(t,34),t}function Ya(t){return Ja(t,8192),t}function rd(t,e){return 2&e&&(t|=2),1|t}function zr(t){return t!=null&&t[T0]===P0}function yn(t,e){return e===void 0?t.j!==rr&&!!(2&t.B[Ee]):!!(2&e)&&t.j!==rr}function Ol(t,e){if(t!=null){if(typeof t=="string")t=t?new Ri(t,kr):sr();else if(!(t instanceof Ri))if(id(t))t=t.length?new Ri(new Uint8Array(t),kr):sr();else{if(!e)throw Error();t=void 0}}return t}function I0(t,e,n){var i,s=128&e?0:-1,r=t.length;(i=!!r)&&(i=(i=t[r-1])!=null&&typeof i=="object"&&i.constructor===Object);var a=r+(i?-1:0);for(e=128&e?1:0;e<a;e++)n(e-s,t[e]);if(i){t=t[r-1];for(let o in t)!isNaN(o)&&n(+o,t[o])}}function Cs(t){return 128&t?Ry:void 0}function Bl(t){return t.Na=!0,t}function It(t){var e=t;if(rm(e)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(e))throw Error(String(e))}else if(Py(e)&&!Number.isSafeInteger(e))throw Error(String(e));return kl?BigInt(t):t=Iy(t)?t?"1":"0":rm(t)?t.trim()||"0":String(t)}function am(t,e){if(t.length>e.length)return!1;if(t.length<e.length||t===e)return!0;for(let n=0;n<t.length;n++){let i=t[n],s=e[n];if(i>s)return!1;if(i<s)return!0}}function cr(t,e,n){var i=t<0;i&&(t=0-t);var s=t>>>0;return t=(t-s)/4294967296>>>0,i?od(s,t,e,n):e.call(n,s,t)}function ad(t){var e=L0||=new DataView(new ArrayBuffer(8));return e.setFloat32(0,+t,!0),e.getUint32(0,!0)}function D0(t,e){var n=4294967296*e+(t>>>0);return Number.isSafeInteger(n)?n:ar(t,e)}function Oy(t,e){return It(lr()?BigInt.asUintN(64,(BigInt(e>>>0)<<BigInt(32))+BigInt(t>>>0)):ar(t,e))}function By(t,e){var n=2147483648&e;return n&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),typeof(t=D0(t,e))=="number"?n?-t:t:n?"-"+t:t}function N0(t,e){return lr()?It(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(e))<<BigInt(32))+BigInt.asUintN(32,BigInt(t)))):It(Gl(t,e))}function ar(t,e){if(t>>>=0,(e>>>=0)<=2097151)var n=""+(4294967296*e+t);else lr()?n=""+(BigInt(e)<<BigInt(32)|BigInt(t)):(t=(16777215&t)+6777216*(n=16777215&(t>>>24|e<<8))+6710656*(e=e>>16&65535),n+=8147497*e,e*=2,t>=1e7&&(n+=t/1e7>>>0,t%=1e7),n>=1e7&&(e+=n/1e7>>>0,n%=1e7),n=e+om(n)+om(t));return n}function om(t){return t=String(t),"0000000".slice(t.length)+t}function Gl(t,e){return 2147483648&e?lr()?""+(BigInt(0|e)<<BigInt(32)|BigInt(t>>>0)):"-"+od(t,e,ar):ar(t,e)}function hr(t,e,n){if(t.length<16)return cr(Number(t),e,n);if(lr())return t=BigInt(t),e.call(n,Number(t&BigInt(4294967295))>>>0,Number(t>>BigInt(32)&BigInt(4294967295)));var i=+(t[0]==="-"),s=0,r=0,a=t.length;for(let o=0+i,l=(a-i)%6+i;l<=a;o=l,l+=6)r*=1e6,(s=1e6*s+Number(t.slice(o,l)))>=4294967296&&(r+=Math.trunc(s/4294967296),s>>>=0),r>>>=0;return i?od(s,r,e,n):e.call(n,s,r)}function od(t,e,n,i){return e=~e,t?t=1+~t:e+=1,n.call(i,t>>>0,e>>>0)}function ci(t){return Array.prototype.slice.call(t)}function F0(t){return(function(e,n=`unexpected value ${e}!`){throw Error(n)})(t,"Unknown format requested type for int64")}function Nu(t){if(typeof t!="number")throw Error(`Value of float/double field must be a number, found ${typeof t}: ${t}`);return t}function Nn(t){return t==null||typeof t=="number"?t:t==="NaN"||t==="Infinity"||t==="-Infinity"?Number(t):void 0}function ml(t){if(t!=null&&typeof t!="boolean"){var e=typeof t;throw Error(`Expected boolean but got ${e!="object"?e:t?Array.isArray(t)?"array":e:"null"}: ${t}`)}return t}function jr(t){switch(typeof t){case"bigint":return!0;case"number":return Qa(t);case"string":return Gy.test(t);default:return!1}}function ss(t){if(t!=null){if(!Qa(t))throw qa("enum");t|=0}return t}function ur(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Qa(t)?0|t:void 0}function U0(t){if(t==null)return t;if(typeof t=="string"&&t)t=+t;else if(typeof t!="number")return;return Qa(t)?t>>>0:void 0}function O0(t,e){if(e??=1024,!jr(t))throw qa("int64");var n=typeof t;switch(e){case 512:switch(n){case"string":return gl(t);case"bigint":return String(Js(64,t));default:return Fu(t)}case 1024:switch(n){case"string":return z0(t);case"bigint":return It(Js(64,t));default:return It(hi(t)?t:Fu(t))}case 0:switch(n){case"string":return gl(t);case"bigint":return It(Js(64,t));default:return ld(t)}default:return F0(e)}}function bu(t){return t==null?t:O0(t)}function B0(t){if(t[0]==="-")return!1;var e=t.length;return e<20||e===20&&t<="18446744073709551615"}function k0(t){var e=t.length;return t[0]==="-"?e<20||e===20&&t<="-9223372036854775808":e<19||e===19&&t<="9223372036854775807"}function ld(t){return t=Rs(t),hi(t)?t:cr(t,By)}function G0(t){return(t=Rs(t))>=0&&hi(t)?t:cr(t,D0)}function Fu(t){return t=Rs(t),hi(t)?String(t):cr(t,Gl)}function lm(t){return(t=Rs(t))>=0&&hi(t)?String(t):cr(t,ar)}function gl(t){var e=Rs(Number(t));return hi(e)?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),k0(t)?t:hr(t,Gl))}function z0(t){var e=Rs(Number(t));return hi(e)?It(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),lr()?It(Js(64,BigInt(t))):It(k0(t)?t:hr(t,Gl)))}function Uu(t){var e=Rs(Number(t));return hi(e)&&e>=0?String(e):((e=t.indexOf("."))!==-1&&(t=t.substring(0,e)),B0(t)?t:hr(t,ar))}function _l(t){var e=typeof t;return t==null?t:e==="bigint"?It(Js(64,t)):jr(t)?e==="string"?z0(t):It(hi(t)?t:Fu(t)):void 0}function cd(t){if(t==null)return t;var e=typeof t;if(e==="bigint")return It(Js(64,t));if(jr(t)){if(e==="string")return gl(t);if(e==="number")return ld(t)}}function V0(t){if(t==null||typeof t=="string"||t instanceof Ri)return t}function H0(t){if(typeof t!="string")throw Error();return t}function ts(t){if(t!=null&&typeof t!="string")throw Error();return t}function on(t){return t==null||typeof t=="string"?t:void 0}function hd(t,e,n,i){return zr(t)?t:Array.isArray(t)?((i=(n=0|t[Ee])|32&i|2&i)!==n&&Vt(t,i),new e(t)):(n?2&i?((t=e[im])||(Yr((t=new e).B),t=e[im]=t),e=t):e=new e:e=void 0,e)}function zy(t,e,n){return e?O0(t,1024):_l(t)??(n?ky:void 0)}function Vy(t){return t}function cm(t){return t}function wu(t){if(2&t.N)throw Error("Cannot mutate an immutable Map")}function qy(t,e,n,i,s,r){return t=hd(t,i,n,r),s&&(t=dd(t)),t}function Yy(t){return[t,this.get(t)]}function hm(){return $y||=new rs(Yr([]),void 0,void 0,void 0,Hy)}function zl(t){return Pi?t[Pi]:void 0}function vl(t,e){for(let n in t)!isNaN(n)&&e(t,+n,t[n])}function Jy(t,e){e<100||Gr(Ty,1)}function Vl(t,e,n,i){var s=i!==void 0;i=!!i;var r,a=Pi;!s&&qr&&a&&(r=t[a])&&vl(r,Jy),a=[];var o=t.length;r=4294967295;var l=!1,c=!!(64&e),h=c?128&e?0:-1:void 0;if(!(1&e)){var u=o&&t[o-1];u!=null&&typeof u=="object"&&u.constructor===Object?r=--o:u=void 0,!c||128&e||s||(l=!0,r=(jy??Vy)(r-h,h,t,u,void 0)+h)}e=void 0;for(var d=0;d<o;d++){let f=t[d];if(f!=null&&(f=n(f,i))!=null)if(c&&d>=r){let _=d-h;(e??={})[_]=f}else a[d]=f}if(u)for(let f in u){if((o=u[f])==null||(o=n(o,i))==null)continue;let _;d=+f,c&&!Number.isNaN(d)&&(_=d+h)<r?a[_]=o:(e??={})[f]=o}return e&&(l?a.push(e):a[r]=e),s&&(n=Pi)&&(t=zl(t))&&t instanceof Ou&&(a[n]=(function(f){var _=new Ou;return vl(f,(x,m,p)=>{_[m]=ci(p)}),_.h=f.h,_})(t)),a}function Qy(t){return t[0]=ja(t[0]),t[1]=ja(t[1]),t}function ja(t){switch(typeof t){case"number":return Number.isFinite(t)?t:""+t;case"bigint":return Du(t)?Number(t):""+t;case"boolean":return t?1:0;case"object":if(Array.isArray(t)){var e=0|t[Ee];return t.length===0&&1&e?void 0:Vl(t,e,ja)}if(zr(t))return W0(t);if(t instanceof Ri){if((e=t.h)==null)t="";else if(typeof e=="string")t=e;else{if(b0){for(var n="",i=0,s=e.length-10240;i<s;)n+=String.fromCharCode.apply(null,e.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?e.subarray(i):e),e=btoa(n)}else{n===void 0&&(n=0),M0(),n=S0[n],i=Array(Math.floor(e.length/3)),s=n[64]||"";let c=0,h=0;for(;c<e.length-2;c+=3){var r=e[c],a=e[c+1],o=e[c+2],l=n[r>>2];r=n[(3&r)<<4|a>>4],a=n[(15&a)<<2|o>>6],o=n[63&o],i[h++]=l+r+a+o}switch(l=0,o=s,e.length-c){case 2:o=n[(15&(l=e[c+1]))<<2]||s;case 1:e=e[c],i[h]=n[e>>2]+n[(3&e)<<4|l>>4]+o+s}e=i.join("")}t=t.h=e}return t}return t instanceof rs?t=t.size!==0?t.da(Qy):void 0:void 0}return t}function W0(t){return Vl(t=t.B,0|t[Ee],ja)}function Qs(t,e){return X0(t,e[0],e[1])}function X0(t,e,n,i=0){if(t==null){var s=32;n?(t=[n],s|=128):t=[],e&&(s=-16760833&s|(1023&e)<<14)}else{if(!Array.isArray(t))throw Error("narr");if(s=0|t[Ee],em&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(em)throw Error("carr");Gr(Cy,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&Vt(t,s|i),t;if(n&&(s|=128,n!==t[0]))throw Error("mid");e:{s|=64;var r=(n=t).length;if(r){var a=r-1;let l=n[a];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((a-=e=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var o in l)(r=+o)<a&&(n[r+e]=l[o],delete l[o]);s=-16760833&s|(1023&a)<<14;break e}}if(e){if((o=Math.max(e,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&o)<<14}}}return Vt(t,64|s|i),t}function ex(t,e){if(typeof t!="object")return t;if(Array.isArray(t)){var n=0|t[Ee];return t.length===0&&1&n?void 0:um(t,n,e)}if(zr(t))return dm(t);if(t instanceof rs){if(2&(e=t.N))return t;if(!t.size)return;if(n=Yr(t.da()),t.P)for(t=0;t<n.length;t++){let i=n[t],s=i[1];s=s==null||typeof s!="object"?void 0:zr(s)?dm(s):Array.isArray(s)?um(s,0|s[Ee],!!(32&e)):void 0,i[1]=s}return n}return t instanceof Ri?t:void 0}function um(t,e,n){return 2&e||(!n||4096&e||16&e?t=Kr(t,e,!1,n&&!(16&e)):(Ja(t,34),4&e&&Object.freeze(t))),t}function ud(t,e,n){return t=new t.constructor(e),n&&(t.j=rr),t.o=rr,t}function dm(t){var e=t.B,n=0|e[Ee];return yn(t,n)?t:fd(t,e,n)?ud(t,e):Kr(e,n)}function $0(t){var e=t.B,n=0|e[Ee];return fd(t,e,n)?ud(t,e,!0):new t.constructor(Kr(e,n,!1))}function Kr(t,e,n,i){return i??=!!(34&e),t=Vl(t,e,ex,i),i=32,n&&(i|=2),Vt(t,e=16769217&e|i),t}function dd(t){var e=t.B,n=0|e[Ee];return yn(t,n)?fd(t,e,n)?ud(t,e,!0):new t.constructor(Kr(e,n,!1)):t}function Zr(t){if(t.j!==rr)return!1;var e=t.B;return Ja(e=Kr(e,0|e[Ee]),2048),t.B=e,t.j=void 0,t.o=void 0,!0}function dr(t){if(!Zr(t)&&yn(t,0|t.B[Ee]))throw Error()}function Ps(t,e){e===void 0&&(e=0|t[Ee]),32&e&&!(4096&e)&&Vt(t,4096|e)}function fd(t,e,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Vt(e,2|n),t.j=rr,!0)}function At(t,e,n,i){if((e=Ii(t.B,e,void 0,i))!==null||n&&t.o!==rr)return e}function Ii(t,e,n,i){if(e===-1)return null;var s=e+(n?0:-1),r=t.length-1;if(!(r<1+(n?0:-1))){if(s>=r){var a=t[r];if(a!=null&&typeof a=="object"&&a.constructor===Object){n=a[e];var o=!0}else{if(s!==r)return;n=a}}else n=t[s];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return o?a[e]=i:t[s]=i,i}return n}}function He(t,e,n,i){dr(t);var s=t.B;return zt(s,0|s[Ee],e,n,i),t}function zt(t,e,n,i,s){var r=n+(s?0:-1),a=t.length-1;if(a>=1+(s?0:-1)&&r>=a){let o=t[a];if(o!=null&&typeof o=="object"&&o.constructor===Object)return o[n]=i,e}return r<=a?(t[r]=i,e):(i!==void 0&&(n>=(a=(e??=0|t[Ee])>>14&1023||536870912)?i!=null&&(t[a+(s?0:-1)]={[n]:i}):t[r]=i),e)}function Y0(t,e){return zr(t=Ii(t.B,e))||Array.isArray(t)}function j0(t,e,n){return Y0(t,e=Q0(t,n)===e?e:-1)}function Ks(t,e,n,i,s){var r=t.B,a=0|r[Ee];i=i&&i!==4?i!==1&&(t?yn(t,a):2&a)?1:i:4,s=!!s||i===3,i===2&&Zr(t)&&(a=0|(r=t.B)[Ee]);var o=(t=pd(r,e))===Ts?7:0|t[Ee],l=rd(o,a),c=!(4&l);if(c){let h=0,u=0;for(;h<t.length;h++){let d=n(t[h]);d!=null&&(t[u++]=d)}u<h&&(t.length=u),n=-513&l|4,l=n&=-1025,l&=-4097}return l!==o&&(Vt(t,l),2&l&&Object.freeze(t)),K0(t,l,r,a,e,i,c,s)}function K0(t,e,n,i,s,r,a,o){var l=e,c=Vr(e);return c&&r===2&&(t=ci(t),l=0,e=er(e,i),i=zt(n,i,s,t),c=!1),c||(r===1||r===4&&(2&e||!(16&e)&&32&i)?((e|=!t.length||a&&!(4096&e)||32&i&&!(4096&e||16&e)?2:256)!==l&&Vt(t,e),Object.freeze(t)):(o||(e|=16),e!==l&&Vt(t,e))),2&e||!(4096&e||16&e)||Ps(n,i),t}function pd(t,e,n){return t=Ii(t,e,n),Array.isArray(t)?t:Ts}function Vr(t){return!!(2&t)&&!!(4&t)||!!(256&t)}function Z0(t){return Ol(t,!0)}function J0(t){t=ci(t);for(let e=0;e<t.length;e++){let n=t[e]=ci(t[e]);Array.isArray(n[1])&&(n[1]=Yr(n[1]))}return Ya(t)}function Dr(t,e,n,i){dr(t),zt(t=t.B,0|t[Ee],e,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Is(t,e,n){if(2&e)throw Error();var i=Cs(e),s=pd(t,n,i),r=s===Ts?7:0|s[Ee],a=rd(r,e);return(2&a||Vr(a)||16&a)&&(a===r||Vr(a)||Vt(s,a),s=ci(s),r=0,a=er(a,e),zt(t,e,n,s,i)),(a&=-1549)!==r&&Vt(s,a),s}function Q0(t,e){return gd(md(t=t.B),t,void 0,e)}function md(t){if(qr)return t[Ua]??(t[Ua]=new Map);if(Ua in t)return t[Ua];var e=new Map;return Object.defineProperty(t,Ua,{value:e}),e}function eg(t,e,n,i,s){var r=md(t),a=gd(r,t,e,n,s);return a!==i&&(a&&(e=zt(t,e,a,void 0,s)),r.set(n,i)),e}function gd(t,e,n,i,s){var r=t.get(i);if(r!=null)return r;r=0;for(let a=0;a<i.length;a++){let o=i[a];Ii(e,o,s)!=null&&(r!==0&&(n=zt(e,n,r,void 0,s)),r=o)}return t.set(i,r),r}function _d(t,e,n){var i=0|t[Ee],s=Cs(i),r=Ii(t,n,s);if(zr(r)){if(!yn(r))return Zr(r),r.B;var a=r.B}else Array.isArray(r)&&(a=r,2&i&&Yr(a));if(a){let o=0|a[Ee];2&o&&(a=Kr(a,o))}return(a=Qs(a,e))!==r&&zt(t,i,n,a,s),a}function tx(t,e,n,i,s){var r=!1;if(i=(function(a,o,l,c){return Ii(a,o,l,c)})(t,i,s,a=>{var o=hd(a,n,!1,e);return r=o!==a&&o!=null,o}),i!=null)return r&&!yn(i)&&Ps(t,e),i}function ct(t,e,n,i){var s=t.B,r=0|s[Ee];if((e=tx(s,r,e,n,i))==null)return e;if(!yn(t,r=0|s[Ee])){let a=dd(e);a!==e&&(Zr(t)&&(r=0|(s=t.B)[Ee]),Ps(s,r=zt(s,r,n,e=a,i)))}return e}function tg(t,e,n,i,s,r,a,o){r=r&&r!==4?r!==1&&(t?yn(t,n):2&n)?1:r:4,a=!!a||r===3;var l=!!o&&!(t?yn(t,n):2&n);(r===2||l)&&t&&Zr(t)&&(n=0|(e=t.B)[Ee]);var c=(t=pd(e,s))===Ts?7:0|t[Ee],h=rd(c,n);if(o=!(4&h)){var u=t,d=n;let f=!!(2&h);f&&(d|=2);let _=!f,x=!0,m=0,p=0;for(;m<u.length;m++){let M=hd(u[m],i,!1,d);if(M instanceof i){if(!f){let C=yn(M);_&&=!C,x&&=C}u[p++]=M}}p<m&&(u.length=p),h|=4,h=x?-4097&h:4096|h,h=_?8|h:-9&h}if(h!==c&&(Vt(t,h),2&h&&Object.freeze(t)),l&&!(8&h||!t.length&&(r===1||r===4&&(2&h||!(16&h)&&32&n)))){for(Vr(h)&&(t=ci(t),h=er(h,n),n=zt(e,n,s,t)),i=t,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=dd(u))&&(i[c]=h);l|=8,Vt(t,h=l=i.length?4096|l:-4097&l)}return K0(t,h,e,n,s,r,o,a)}function fr(t,e,n){var i=t.B;return tg(t,i,0|i[Ee],e,n,void 0,!1,!0)}function ng(t){return t==null&&(t=void 0),t}function Le(t,e,n,i,s){return He(t,n,i=ng(i),s),i&&!yn(i)&&Ps(t.B),t}function ns(t,e,n,i){e:{var s=i=ng(i);dr(t);let r=t.B,a=0|r[Ee];if(s==null){let o=md(r);if(gd(o,r,a,n)!==e)break e;o.set(n,0)}else a=eg(r,a,n,e);zt(r,a,e,s)}return i&&!yn(i)&&Ps(t.B),t}function Bu(t,e,n){dr(t);var i=t.B,s=0|i[Ee];if(n==null)zt(i,s,e);else{var r=n===Ts?7:0|n[Ee],a=r,o=Vr(r),l=o||Object.isFrozen(n),c=!0,h=!0;for(let d=0;d<n.length;d++){var u=n[d];o||(u=yn(u),c&&=!u,h&&=u)}o||(r=c?13:5,r=h?-4097&r:4096|r),l&&r===a||(n=ci(n),a=0,r=er(r,s)),r!==a&&Vt(n,r),s=zt(i,s,e,n),2&r||!(4096&r||16&r)||Ps(i,s)}return t}function er(t,e){return-273&(2&e?2|t:-3&t)}function yl(t,e,n,i){dr(t);var s=t.B;t=tg(t,s,0|s[Ee],n,e,2,!0),i=i??new n,t.push(i),e=n=t===Ts?7:0|t[Ee],(i=yn(i))?(n&=-9,t.length===1&&(n&=-4097)):n|=4096,n!==e&&Vt(t,n),i||Ps(s)}function Jn(t,e,n){return ur(At(t,e,n))}function vn(t,e){return At(t,e,void 0,Nn)??0}function ku(t,e,n,i){return ct(t,e,n=Q0(t,i)===n?n:-1,void 0)}function ui(t,e,n){if(n!=null){if(typeof n!="number"||!Qa(n))throw qa("int32");n|=0}He(t,e,n)}function al(t,e,n){return He(t,e,n==null?n:(function(i){if(r??=1024,!jr(i))throw qa("uint64");var s=typeof i;switch(r){case 512:switch(s){case"string":return Uu(i);case"bigint":return String(Va(64,i));default:return lm(i)}case 1024:switch(s){case"string":var r=Rs(Number(i));return hi(r)&&r>=0?i=It(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),i=lr()?It(Va(64,BigInt(i))):It(B0(i)?i:hr(i,ar))),i;case"bigint":return It(Va(64,i));default:return It(i>=0&&hi(i)?i:lm(i))}case 0:switch(s){case"string":return Uu(i);case"bigint":return It(Va(64,i));default:return G0(i)}default:return F0(r)}})(n))}function Pe(t,e,n){He(t,e,n==null?n:Nu(n))}function Qn(t,e,n){Dr(t,e,ts(n),"")}function xl(t,e,n){{dr(t);let a=t.B,o=0|a[Ee];if(n==null)zt(a,o,e);else{var i=t=n===Ts?7:0|n[Ee],s=Vr(t),r=s||Object.isFrozen(n);for(s||(t=0),r||(n=ci(n),i=0,t=er(t,o),r=!1),t|=5,t|=(4&t?512&t?512:1024&t?1024:0:void 0)??1024,s=0;s<n.length;s++){let l=n[s],c=H0(l);Object.is(l,c)||(r&&(n=ci(n),i=0,t=er(t,o),r=!1),n[s]=c)}t!==i&&(r&&(n=ci(n),t=er(t,o)),Vt(n,t)),zt(a,o,e,n)}}}function Hl(t,e,n){dr(t),Ks(t,e,on,2,!0).push(H0(n))}function Wl(t,e){if(typeof t=="string")return new Rr(w0(t),e);if(Array.isArray(t))return new Rr(new Uint8Array(t),e);if(t.constructor===Uint8Array)return new Rr(t,!1);if(t.constructor===ArrayBuffer)return t=new Uint8Array(t),new Rr(t,!1);if(t.constructor===Ri)return e=sd(t)||new Uint8Array(0),new Rr(e,!0,t);if(t instanceof Uint8Array)return t=t.constructor===Uint8Array?t:new Uint8Array(t.buffer,t.byteOffset,t.byteLength),new Rr(t,!1);throw Error()}function vd(t,e){var n=0,i=0,s=0,r=t.j,a=t.h;do{var o=r[a++];n|=(127&o)<<s,s+=7}while(s<32&&128&o);if(s>32)for(i|=(127&o)>>4,s=3;s<32&&128&o;s+=7)i|=(127&(o=r[a++]))<<s;if(tr(t,a),!(128&o))return e(n>>>0,i>>>0);throw Error()}function yd(t){for(var e=0,n=t.h,i=n+10,s=t.j;n<i;){let r=s[n++];if(e|=r,!(128&r))return tr(t,n),!!(127&e)}throw Error()}function as(t){return ig(t,!1)}function ig(t,e){var n=t.j,i=t.h,s=n[i++],r=127&s;if(128&s&&(r|=(127&(s=n[i++]))<<7,128&s&&(r|=(127&(s=n[i++]))<<14,128&s&&(r|=(127&(s=n[i++]))<<21,128&s)))){if(r|=(s=n[i++])<<28,e){if(240&s)throw Error()}else if(128&s&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++]&&128&n[i++])throw Error()}return tr(t,i),r}function Li(t){return as(t)>>>0}function Sl(t){return vd(t,N0)}function Gu(t){var e=t.j,n=t.h,i=e[n+0],s=e[n+1],r=e[n+2];return e=e[n+3],tr(t,t.h+4),(i|s<<8|r<<16|e<<24)>>>0}function Ml(t){var e=Gu(t);t=2*(e>>31)+1;var n=e>>>23&255;return e&=8388607,n==255?e?NaN:t*(1/0):n==0?1401298464324817e-60*t*e:t*Math.pow(2,n-150)*(e+8388608)}function nx(t){return as(t)}function tr(t,e){if(t.h=e,e>t.i)throw Error()}function sg(t,e){if(e<0)throw Error();var n=t.h;if((e=n+e)>t.i)throw Error();return t.h=e,n}function rg(t,e){if(e==0)return sr();var n=sg(t,e);return t.fa&&t.v?n=t.j.subarray(n,n+e):(t=t.j,n=n===(e=n+e)?new Uint8Array(0):Uy?t.slice(n,e):new Uint8Array(t.subarray(n,e))),n.length==0?sr():new Ri(n,kr)}function ag(t,e,n,i){if(bl.length){let s=bl.pop();return s.C(i),s.h.init(t,e,n,i),s}return new sx(t,e,n,i)}function og(t){t.h.clear(),t.i=-1,t.j=-1,bl.length<100&&bl.push(t)}function lg(t){var e=t.h;if(e.h==e.i)return!1;t.o=t.h.h;var n=vy?ig(t.h,!0)>>>0:Li(t.h);if(e=n>>>3,!((n&=7)>=0&&n<=5)||e<1)throw Error();return t.i=e,t.j=n,!0}function ol(t){try{switch(t.j){case 0:t.j!=0?ol(t):yd(t.h);break;case 1:var e=t.h;tr(e,e.h+8);break;case 2:if(t.j!=2)ol(t);else{var n=Li(t.h),i=t.h;tr(i,i.h+n)}break;case 5:var s=t.h;tr(s,s.h+4);break;case 3:cg();let r=t.i;try{for(;;){if(!lg(t))throw Error();if(t.j==4){if(t.i!=r)throw Error();break}ol(t)}}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{Hr>0&&Hr--}break;default:throw Error()}}catch(r){throw r instanceof RangeError?new SyntaxError:r}}function cg(){if(Hr>=100)throw new SyntaxError;Hr++}function eo(t,e,n){var i=t.h.i,s=Li(t.h),r=(s=t.h.h+s)-i;if(r<=0&&(t.h.i=s,n(e,t,void 0,void 0,void 0),r=s-t.h.h),r)throw Error();return t.h.h=s,t.h.i=i,e}function xd(t){var e=Li(t.h),n=sg(t=t.h,e);if(t=t.j,gy){var i,s=t;(i=Mu)||(i=Mu=new TextDecoder("utf-8",{fatal:!0})),e=n+e,s=n===0&&e===s.length?s:s.subarray(n,e);try{var r=i.decode(s)}catch(o){if(tl===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),tl=!0}catch{tl=!1}}throw!tl&&(Mu=void 0),o}}else{e=(r=n)+e,n=[];let o,l=null;for(;r<e;){var a=t[r++];a<128?n.push(a):a<224?r>=e?js():(o=t[r++],a<194||(192&o)!=128?(r--,js()):n.push((31&a)<<6|63&o)):a<240?r>=e-1?js():(o=t[r++],(192&o)!=128||a===224&&o<160||a===237&&o>=160||(192&(i=t[r++]))!=128?(r--,js()):n.push((15&a)<<12|(63&o)<<6|63&i)):a<=244?r>=e-2?js():(o=t[r++],(192&o)!=128||o-144+(a<<28)>>30||(192&(i=t[r++]))!=128||(192&(s=t[r++]))!=128?(r--,js()):(a=(7&a)<<18|(63&o)<<12|(63&i)<<6|63&s,a-=65536,n.push(55296+(a>>10&1023),56320+(1023&a)))):js(),n.length>=8192&&(l=Qp(l,n),n.length=0)}r=Qp(l,n)}return r}function Sd(t){var e=Li(t.h);return rg(t.h,e)}function to(t,e,n){var i=Li(t.h);for(i=t.h.h+i;t.h.h<i;)n.push(e(t.h))}function rx(t,e){return new wl(t,e)}function ax(t,e){return new El(t,e)}function ox(t){return new wl(4294967295&t,Math.floor(t/4294967296))}function cx(t){return new El(4294967295&t,Math.floor(t/4294967296))}function hg(t,e,n){return typeof BigInt64Array<"u"?(Oa||(Oa=new BigInt64Array(1),nl=new Uint32Array(Oa.buffer),Oa[0]=BigInt(1),_m=nl[0]===1),Oa[0]=t,new e(nl[t=_m?0:1],nl[1-t])):(Eu||(pm=BigInt(Number.MIN_SAFE_INTEGER),mm=BigInt(Number.MAX_SAFE_INTEGER),gm=BigInt(4294967295),Eu=BigInt(32)),t>=pm&&t<=mm?n(Number(t)):(t=BigInt.asUintN(64,t),new e(Number(t&gm),Number(t>>Eu))))}function Es(t,e,n){for(;n>0||e>127;)t.h.push(127&e|128),e=(e>>>7|n<<25)>>>0,n>>>=7;t.h.push(e)}function Ka(t,e){t.h.push(e>>>0&255),t.h.push(e>>>8&255),t.h.push(e>>>16&255),t.h.push(e>>>24&255)}function Jr(t,e){for(;e>127;)t.h.push(127&e|128),e>>>=7;t.h.push(e)}function no(t,e){if(e>=0)Jr(t,e);else{for(let n=0;n<9;n++)t.h.push(127&e|128),e>>=7;t.h.push(1)}}function ug(t,e){Es(this,t,e)}function dx(t,e){var n=e>>31;Es(this,(t<<1^n)>>>0,e=((e<<1|t>>>31)^n)>>>0)}function Wr(t,e){e.length!==0&&(t.i.push(e),t.j+=e.length)}function Sn(t,e,n){Jr(t.h,8*e+n)}function Md(t,e){return Sn(t,e,2),e=t.h.end(),Wr(t,e),e.push(t.j),e}function bd(t,e){var n=e.pop();for(n=t.j+t.h.length()-n;n>127;)e.push(127&n|128),n>>>=7,t.j++;e.push(n),t.j++}function dg(t,e,n){if(n!=null)switch(Sn(t,e,0),typeof n){case"number":cr(n,ug,t.h);break;case"bigint":e=hg(n,El,cx),Es(t.h,e.j,e.h);break;default:e=n?/^-?\d+$/.test(n)?hr(n,ax):null:hx||=new El(0,0),Es(t.h,e.j,e.h)}}function io(t,e,n){Sn(t,e,2),Jr(t.h,n.length),Wr(t,t.h.end()),Wr(t,n)}function Al(t,e,n,i){n!=null&&(e=Md(t,e),i(n,t),bd(t,e))}function ti(){var t=class{constructor(){throw Error()}};return Object.setPrototypeOf(t,t.prototype),t}function ls(t,e,n){var i=t.B;Pi&&Pi in i&&(i=i[Pi])&&delete i[e.h],i=Cs(0|t.B[Ee]),e.j?e.o(t,e.j,e.h,n,i):e.o(t,e.h,n,i)}function jl(t,e){return new Qr(t,e,wd)}function pg(t,e,n,i,s){Al(t,n,vg(e,i),s)}function pr(t,e,n,i){var s=i[t];if(s)return s;(s={}).Ca=i,s.ba=(function(u){switch(typeof u){case"boolean":return Ky||=[0,void 0,!0];case"number":return u>0?void 0:u===0?Zy||=[0,void 0]:[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1],a=1;r&&r.constructor===Object&&(s.extensions=r,typeof(r=i[++a])=="function"&&r.length>0&&(s.va=!0,mg??=r,gg??=i[a+1],r=i[a+=2]));for(var o={};r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)o[r[l]]=r;r=i[++a]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++a]);var c=void 0;if(r instanceof Qr?u=r:(u=_x,a--),u?.i){r=i[++a],c=i;var h=a;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++a])=="number"&&r<0&&(h-=r,r=i[++a]);l<h;l++){let d=o[l];c?n(s,l,u,c,d):e(s,l,u,d)}}return i[t]=s}function _g(t){return Array.isArray(t)?t[0]instanceof Qr?t:[vx,t]:[t,void 0]}function vg(t,e){return t instanceof ve?t.B:Array.isArray(t)?Qs(t,e):void 0}function Cd(t,e,n,i){var s=n.h;t[e]=i?(r,a,o)=>s(r,a,o,i):s}function Rd(t,e,n,i,s){var r,a,o=n.h;t[e]=(l,c,h)=>o(l,c,h,a||=pr(Zl,Cd,Rd,i).ba,r||=Pd(i),s)}function Pd(t){var e=t[zu];if(e!=null)return e;var n=pr(Zl,Cd,Rd,t);return e=n.va?(i,s)=>mg(i,s,n):(i,s)=>{e:{cg();try{for(;lg(s)&&s.j!=4;){let d=s.i,f=n[d];if(f==null){let _=n.extensions;if(_){let x=_[d];if(x){let m=xx(x);m!=null&&(f=n[d]=m)}}}if(f==null||!f(s,i,d)){var r=s;let _=r.o;if(ol(r),r.ua)var a=void 0;else{let x=r.h.h-_;r.h.h=_,a=rg(r.h,x)}r=void 0;var o=i,l=d,c=a;c&&((r=o[Pi]??(o[Pi]=new Ou))[l]??(r[l]=[])).push(c)}}let u=zl(i);u&&(u.h=n.Ca[ym]);var h=!0;break e}catch(u){throw u instanceof RangeError?new SyntaxError:u}finally{Hr>0&&Hr--}h=void 0}return h},t[zu]=e,t[ym]=yx.bind(t),e}function yx(t,e,n,i){var s=this[Zl],r=this[zu],a=Qs(void 0,s.ba),o=zl(t);if(o){var l=!1,c=s.extensions;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(let f of d){h=ag(f);try{l=!0,r(a,h)}finally{og(h)}}else i?.(t,u,d)},e==null)vl(o,s);else if(o!=null){let h=o[e];h&&s(o,e,h)}if(l){let h=0|t[Ee];if(2&h&&2048&h&&!n?.Qa)throw Error();let u=Cs(h),d=(f,_)=>{if(Ii(t,f,u)!=null){if(n?.Pa===1)return;throw Error()}_!=null&&(h=zt(t,h,f,_,u)),delete o[f]};e==null?I0(a,0|a[Ee],(f,_)=>{d(f,_)}):d(e,Ii(a,e,u))}}}}function xx(t){var e=(t=_g(t))[0].h;if(t=t[1]){let n=Pd(t),i=pr(Zl,Cd,Rd,t).ba;return(s,r,a)=>e(s,r,a,i,n)}return e}function Jl(t,e,n){t[e]=n.j}function Ql(t,e,n,i){var s,r,a=n.j;t[e]=(o,l,c)=>a(o,l,c,r||=pr(Kl,Jl,Ql,i).ba,s||=yg(i))}function yg(t){var e=t[vm];if(!e){let n=pr(Kl,Jl,Ql,t);e=(i,s)=>xg(i,s,n),t[vm]=e}return e}function xg(t,e,n){I0(t,0|t[Ee],(i,s)=>{if(s!=null){var r=(function(a,o){var l=a[o];if(l)return l;if((l=a.extensions)&&(l=l[o])){var c=(l=_g(l))[0].j;if(l=l[1]){let h=yg(l),u=pr(Kl,Jl,Ql,l).ba;l=a.va?gg(u,h):(d,f,_)=>c(d,f,_,u,h)}else l=c;return a[o]=l}})(n,i);r?r(e,s,i):i<500||Gr(Lu,3)}}),(t=zl(t))&&vl(t,(i,s,r)=>{for(Wr(e,e.h.end()),i=0;i<r.length;i++)Wr(e,sd(r[i])||new Uint8Array(0))})}function cs(t,e,n){if(Array.isArray(e)){var i=0|e[Ee];if(4&i)return e;for(var s=0,r=0;s<e.length;s++){let a=t(e[s]);a!=null&&(e[r++]=a)}return r<s&&(e.length=r),t=1|i,n&&(t=-1537&t|4),t!==i&&Vt(e,t),n&&2&t&&Object.freeze(e),e}}function Ot(t,e,n){return new Qr(t,e,n)}function hs(t,e,n){return new Qr(t,e,n)}function Zt(t,e,n){zt(t,0|t[Ee],e,n,Cs(0|t[Ee]))}function Mg(t,e,n){(e=Nn(e))!=null&&(Sn(t,n,5),Ka(t.h,ad(e)))}function Id(t,e,n){(e=cd(e))!=null&&dg(t,n,e)}function bg(t,e,n){(e=ur(e))!=null&&e!=null&&(Sn(t,n,0),no(t.h,e))}function wg(t,e,n){(e=e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0)!=null&&(Sn(t,n,0),t.h.h.push(e?1:0))}function Eg(t,e,n){(e=on(e))!=null&&io(t,n,x0(e))}function Ag(t,e,n,i,s){Al(t,n,vg(e,i),s)}function Ld(t,e,n){(e=V0(e))!=null&&io(t,n,Wl(e,!0).buffer)}function Tg(t,e,n){(e=U0(e))!=null&&e!=null&&(Sn(t,n,0),Jr(t.h,e))}function Cg(t,e,n){(e=ur(e))!=null&&(e=parseInt(e,10),Sn(t,n,0),no(t.h,e))}function Rg(t,e,n){return(t.j===5||t.j===2)&&(e=Is(e,0|e[Ee],n),t.j==2?to(t,Ml,e):e.push(Ml(t.h)),!0)}function Pg(t,e,n){return t.j===0&&(Zt(e,n,Sl(t.h)),!0)}function Ig(t,e,n){return(t.j===0||t.j===2)&&(e=Is(e,0|e[Ee],n),t.j==2?to(t,as,e):e.push(as(t.h)),!0)}function Lg(t,e,n){return t.j===2&&(Zt(e,n,(t=Sd(t))===sr()?void 0:t),!0)}function Di(t,e){return new Vu(t,e)}function Ls(t,e){return(n,i)=>{e:{let r={oa:!0};i&&Object.assign(r,i),n=ag(n,void 0,void 0,r);try{let a=new t,o=a.B;Pd(e)(o,n);var s=a;break e}catch(a){throw a instanceof RangeError?new SyntaxError:a}finally{og(n)}s=void 0}return s}}function Nd(t){return e=>Sg(e,t)}function ec(t){return function(){return Sg(this,t)}}function Em(t){var e;return Au===void 0&&(Au=(function(){var n=null;if(!wm)return n;try{let i=s=>s;n=wm.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),t=(e=Au)?e.createScriptURL(t):t,new Lx(t)}function Dx(t,...e){if(e.length===0)return Em(t[0]);var n=t[0];for(let i=0;i<e.length;i++)n+=encodeURIComponent(e[i])+t[i+1];return Em(n)}function Nt(t,e){Hl(t,3,e)}function lt(t,e){Hl(t,4,e)}function fi(t,e){yl(t,1,Fn,e)}function Ht(t,e){Hl(t,10,e)}function ft(t,e){Hl(t,15,e)}function Xu(t,e){return e=e?$0(e):new Fd,t.displayNamesLocale!==void 0?He(e,1,ts(t.displayNamesLocale)):t.displayNamesLocale===void 0&&He(e,1),t.maxResults!==void 0?ui(e,2,t.maxResults):"maxResults"in t&&He(e,2),t.scoreThreshold!==void 0?Pe(e,3,t.scoreThreshold):"scoreThreshold"in t&&He(e,3),t.categoryAllowlist!==void 0?xl(e,4,t.categoryAllowlist):"categoryAllowlist"in t&&He(e,4),t.categoryDenylist!==void 0?xl(e,5,t.categoryDenylist):"categoryDenylist"in t&&He(e,5),e}function f_(t){var e=Number(t);return Number.isSafeInteger(e)?e:String(t)}function zd(t,e=-1,n=""){return{categories:t.map(i=>({index:Jn(i,1)??0??-1,score:vn(i,2)??0,categoryName:on(At(i,3))??""??"",displayName:on(At(i,4))??""??""})),headIndex:e,headName:n}}function _2(t){var e={classifications:fr(t,Xx,1).map(n=>zd(ct(n,Xg,4)?.h()??[],Jn(n,2)??0,on(At(n,3))??""))};return(function(n){return n==null?n:typeof n=="bigint"?(Du(n)?n=Number(n):(n=Js(64,n),n=Du(n)?Number(n):String(n)),n):jr(n)?typeof n=="number"?ld(n):gl(n):void 0})(At(t,2,void 0,_l))!=null&&(e.timestampMs=f_(At(t,2,void 0,_l)??q0)),e}function p_(t){var e=Ks(t,3,Nn),n=Ks(t,2,ur),i=Ks(t,1,on),s=Ks(t,9,on),r={categories:[],keypoints:[]};for(let a=0;a<e.length;a++)r.categories.push({score:e[a],index:n[a]??-1,categoryName:i[a]??"",displayName:s[a]??""});if((e=ct(t,Tu,4)?.i())&&(r.boundingBox={originX:Jn(e,1,bs)??0,originY:Jn(e,2,bs)??0,width:Jn(e,3,bs)??0,height:Jn(e,4,bs)??0,angle:0}),ct(t,Tu,4)?.h().length)for(let a of ct(t,Tu,4).h())r.keypoints.push({x:At(a,1,bs,Nn)??0,y:At(a,2,bs,Nn)??0,score:At(a,4,bs,Nn)??0,label:on(At(a,3,bs))??""});return r}function ro(t){var e=[];for(let n of fr(t,Vx,1))t={x:vn(n,1)??0,y:vn(n,2)??0,z:vn(n,3)??0,visibility:vn(n,4)??0},At(n,5,void 0,Nn)!=null&&(t.presence=vn(n,5)??0),e.push(t);return e}function Ur(t){var e=[];for(let n of fr(t,zx,1))t={x:vn(n,1)??0,y:vn(n,2)??0,z:vn(n,3)??0,visibility:vn(n,4)??0},At(n,5,void 0,Nn)!=null&&(t.presence=vn(n,5)??0),e.push(t);return e}function Dm(t){return Array.from(t,e=>e>127?e-256:e)}function Nm(t,e){if(t.length!==e.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${t.length} vs. ${e.length}).`);var n=0,i=0,s=0;for(let r=0;r<t.length;r++)n+=t[r]*e[r],i+=t[r]*t[r],s+=e[r]*e[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*s)}function Fm(t){!t.h&&t.j.length>0&&(t.h=!0,t.j.shift()())}function Lr(t,e,n){n=`wasm${n?"_module":""}_internal`;var i="https://www.gstatic.com/mediapipe/tasks-{task}/1.5.0".replace("{task}",t),s=e==null;return e=s?i:e,Promise.resolve({wasmLoaderPath:`${e}/${t}_${n}.js`,wasmBinaryPath:`${e}/${t}_${n}.wasm`,...s?{crossOriginStorage:"*"}:{}})}function ir(t,e=!1){return Lr("vision",t,e)}async function Or(t,e,n){if(e!==void 0)t={O:t,value:e};else{if(typeof t=="object"&&t!==null&&"wasmLoaderPath"in t&&"wasmBinaryPath"in t)throw Error("Missing required argument after WasmFileset.");t={value:t}}var{O:i,value:s}=t;return{O:i??await n(),value:s}}function Um(t){return He(new $u,1,ss(t))}function qu(t,e){return He(t,1,ss(e))}function Yu(t,e){return He(t,2,ss(e))}function Ku(t,e){var n=new m_;n=Le(n,0,1,t.A),n=Le(n,0,2,e),e=He(e=new w2,6,Ol(n=n.h(),!1)),(t=t.m).error||t.j.push(e)}function Xm(t,e){var n={V:e.V-t.i.V,X:e.X-t.i.X,W:e.W-t.i.W,S:e.S-t.i.S,Y:e.Y-t.i.Y,T:e.T,Z:e.Z},i=Yu(qu(new ju,t.D),1);n=g_(t,n),Ku(t,i=ns(i,4,Pl,n)),t.i=e}function g_(t,e){var n=new y2;return t=He(n,1,ss(t.F)),t=al(t=He(t,7,bu(e.S)),5,e.T),t=al(t,6,e.Z),e.W>0&&al(t,4,e.Y/e.W),e.V!==0&&(n=He(n=Um(3),2,bu(e.V)),yl(t,8,$u,n)),e.X!==0&&(e=He(n=Um(4),2,bu(e.X)),yl(t,8,$u,e)),t}function __(t,e,n){return new C2(t,e,n)}function v_(){try{let t=globalThis.navigator?.crossOriginStorage;if(t&&typeof t.getFileHandle=="function")return t}catch{}}function $a(t){if(typeof t=="object"&&t!==null&&"name"in t&&typeof(t=t.name)=="string")return t}function y_(t){if(t.buffer instanceof ArrayBuffer&&t.byteOffset===0&&t.byteLength===t.buffer.byteLength)return t.buffer;var e=new Uint8Array(t.byteLength);return e.set(t),e.buffer}async function Cu(t,e){var n=await fetch(t);if(!n.ok)throw Error(`${e} ${t} (${n.status})`);return new Uint8Array(await n.arrayBuffer())}async function R2(t,e,n,i,s){if(t=await(async function(r,a,o,l){try{var c=await r.getFileHandle({algorithm:"SHA-256",value:o},l==="same-site"?{create:!0}:Array.isArray(l)?{create:!0,origins:[...l]}:{create:!0,origins:l})}catch(h){if((r=$a(h))==="TypeError"||r==="SyntaxError")throw h;return void(r!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h))}if(c&&typeof c.createWritable=="function")try{return await c.createWritable()}catch(h){$a(h)!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write could not start for ${a} (sha256: ${o}); continuing without verification:`,h)}})(t,e,n,i)){i=!1;try{await t.write(y_(s)),i=!0,await t.close()}catch(r){if(i||typeof t.abort!="function"||await t.abort(r).catch(()=>{}),(s=$a(r))==="DataError")throw Error(`SHA-256 mismatch for ${e}: downloaded bytes did not match expected hash ${n}.`);s!=="QuotaExceededError"&&console.warn(`Cross-Origin Storage write failed for ${e} (sha256: ${n}); continuing without verification:`,r)}}}async function x_(t,e,n,i="Failed to fetch:"){e=e.toLowerCase();var s=v_();if(!s)return Cu(t,i);var r=await(async function(a,o){try{var l=await a.getFileHandle({algorithm:"SHA-256",value:o})}catch(c){if((a=$a(c))==="NotFoundError")return{status:"miss"};if(a==="TypeError"||a==="SyntaxError")throw c;return a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"}}if(!l||typeof l.getFile!="function")return{status:"unavailable"};try{return{status:"hit",file:await l.getFile()}}catch(c){return(a=$a(c))==="NotFoundError"?{status:"miss"}:(a==="SecurityError"||a==="NotAllowedError"||console.warn(`Cross-Origin Storage lookup failed for sha256 ${o}; falling back to network:`,c),{status:"unavailable"})}})(s,e);return r.status==="unavailable"?Cu(t,i):r.status==="hit"?new Uint8Array(await r.file.arrayBuffer()):(i=await Cu(t,i),await R2(s,t,e,n,i),i)}function Vd(){var t=navigator;return typeof OffscreenCanvas<"u"&&(!(function(e=navigator){return(e=e.userAgent).includes("Safari")&&!e.includes("Chrome")})(t)||!!((t=t.userAgent.match(/Version\/([\d]+).*Safari/))&&t.length>=1&&Number(t[1])>=17))}async function $m(t){if(typeof importScripts!="function"){let e=document.createElement("script");return e.src=t.toString(),e.crossOrigin="anonymous",new Promise((n,i)=>{e.addEventListener("load",()=>{n()},!1),e.addEventListener("error",s=>{i(s)},!1),document.body.appendChild(e)})}try{importScripts(t.toString())}catch(e){if(!(e instanceof TypeError))throw e;{let n=self.import;n?await n(t.toString()):await import(t.toString())}}}function Hd(t){return t.videoWidth!==void 0?[t.videoWidth,t.videoHeight]:t.naturalWidth!==void 0?[t.naturalWidth,t.naturalHeight]:t.displayWidth!==void 0?[t.displayWidth,t.displayHeight]:[t.width,t.height]}function Re(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(e=t.l.stringToNewUTF8(e)),t.l._free(e)}function S_(t,e,n){if(!t.l.canvas)throw Error("No OpenGL canvas configured.");if(n?t.l._bindTextureToStream(n):t.l._bindTextureToCanvas(),!(n=t.l.canvas.getContext("webgl2")||t.l.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,e),t.l.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);var[i,s]=Hd(e);return!t.i||i===t.l.canvas.width&&s===t.l.canvas.height||(t.l.canvas.width=i,t.l.canvas.height=s),[i,s]}function qm(t,e,n){t.o||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");var i=new Uint32Array(e.length);for(let s=0;s<e.length;s++)i[s]=t.l.stringToNewUTF8(e[s]);e=t.l._malloc(4*i.length),t.l.HEAPU32.set(i,e>>2),n(e);for(let s of i)t.l._free(s);t.l._free(e)}function Ti(t,e,n){t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=n}function ws(t,e,n){var i=[];t.l.simpleListeners=t.l.simpleListeners||{},t.l.simpleListeners[e]=(s,r,a)=>{r?(n(i,a),i=[]):i.push(s)}}function w_(t){return class extends t{get ra(){return this.l}ha(){if(typeof this.ra._mediapipeLoggerGetEncodedApiKey=="function"){let e=this.ra._mediapipeLoggerGetEncodedApiKey();return this.ra._decodeBase64(e)}}}}function E_(t){return class extends t{Ha(){this.l._registerModelResourcesGraphService()}}}async function L2(t,e,n,i){return(function(s,r){r=r.runningMode??"";var a=s.h.ha();s.j=__(s.D(),r,a)})(t=await b_(t,n.wasmLoaderPath,n.assetLoaderPath,e,{locateFile:s=>s.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&s.endsWith(".data")?n.assetBinaryPath.toString():s,...n.crossOriginStorage!==void 0?{crossOriginStorage:n.crossOriginStorage}:{}}),i),await t.C(i),t}async function ul(t,e,n,i){return L2(t,e,n,i)}function il(t,e,n){try{t.h.l.FS_unlink(`/${n}`)}catch{}t.h.l.FS_createDataFile("/",n,e,!0,!1,!0),Zu(t,`/${n}`)}function Zu(t,e){var n=ct(t.baseOptions,Rl,1)||new Rl;typeof e=="string"?(He(n,2,ts(e)),He(n,1)):e instanceof Uint8Array&&(He(n,1,Ol(e,!1)),He(n,2)),Le(t.baseOptions,0,1,n)}function Ym(t){try{let e=t.K.length;if(e===1)throw Error(t.K[0].message);if(e>1)throw Error("Encountered multiple errors: "+t.K.map(n=>n.message).join(", "))}finally{t.K=[]}}function Ce(t,e){t.H=Math.max(t.H,e)}function Wd(t,e){t.F=new Fn,Qn(t.F,2,"PassThroughCalculator"),Nt(t.F,"free_memory"),lt(t.F,"free_memory_unused_out"),Ht(e,"free_memory"),fi(e,t.F)}function Ll(t,e){Nt(t.F,e),lt(t.F,e+"_unused_out")}function Xd(t){t.h.addBoolToStream(!0,"free_memory",t.H)}async function F2(t){var e=typeof navigator<"u"?navigator.gpu:void 0;t=(function(i){i=[i];var s=globalThis.Module;return typeof s=="object"&&s!=null&&i.push(s),i})(t);var n=t[0].preinitializedWebGPUDevice;if(!n){if(!e)return!1;try{let i=await e.requestAdapter({powerPreference:"high-performance"});if(!i||(function(r){return!!r.isFallbackAdapter||(r=r.info,/swiftshader|llvmpipe|software|lavapipe/i.test(`${r?.vendor??""} ${r?.architecture??""} ${r?.description??""}`))})(i))return!1;e={};let s=i.limits;for(let r of N2){let a=s[r];typeof a=="number"&&(e[r]=a)}if(!(n=await i.requestDevice({requiredFeatures:D2.filter(r=>i.features.has(r)),requiredLimits:e})).adapterInfo&&i.info)try{Object.defineProperty(n,"adapterInfo",{value:i.info,writable:!0,configurable:!0})}catch{}}catch(i){return console.warn("WebGPU device initialization failed:",i),!1}}for(let i of t)i.preinitializedWebGPUDevice=n;return!0}function xn(t,e){if(!t)throw Error(`Unable to obtain required WebGL resource: ${e}`);return t}function jm(t,e,n){var i=t.h;if(n=xn(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,e),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(t.j,n),n}function Km(t,e){var n=t.h,i=xn(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);var s=xn(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(t.K),n.vertexAttribPointer(t.K,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);var r=xn(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(t.J),n.vertexAttribPointer(t.J,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(e?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new Ju(n,i,s,r)}function $d(t,e){if(t.h){if(e!==t.h)throw Error("Cannot change GL context once initialized")}else t.h=e}function ao(t,e,n,i){return $d(t,e),t.j||(t.o(),t.H()),n?(t.m||(t.m=Km(t,!0)),n=t.m):(t.F||(t.F=Km(t,!1)),n=t.F),e.useProgram(t.j),n.bind(),t.i(),t=i(),n.h.bindVertexArray(null),t}function As(t,e,n){return $d(t,e),t=xn(e.createTexture(),"Failed to create texture"),e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n??e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,n??e.LINEAR),e.bindTexture(e.TEXTURE_2D,null),t}function ic(t,e,n){$d(t,e),t.D||(t.D=xn(e.createFramebuffer(),"Failed to create framebuffe.")),e.bindFramebuffer(e.FRAMEBUFFER,t.D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n,0)}function qd(t){t.h?.bindFramebuffer(t.h.FRAMEBUFFER,null)}function es(t,e){switch(e){case 0:return t.h.find(n=>n instanceof Uint8Array);case 1:return t.h.find(n=>n instanceof Float32Array);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function Qu(t){var e=es(t,1);if(!e){if(e=es(t,0))e=new Float32Array(e).map(i=>i/255);else{e=new Float32Array(t.width*t.height);let i=Xr(t);var n=Yd(t);if(ic(n,i,A_(t)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(t.width*t.height*4),i.readPixels(0,0,t.width,t.height,i.RGBA,i.FLOAT,n);for(let s=0,r=0;s<e.length;++s,r+=4)e[s]=n[r]}else i.readPixels(0,0,t.width,t.height,i.RED,i.FLOAT,e)}t.h.push(e)}return e}function A_(t){var e=es(t,2);if(!e){let n=Xr(t);e=C_(t);let i=Qu(t),s=T_(t);n.texImage2D(n.TEXTURE_2D,0,s,t.width,t.height,0,n.RED,n.FLOAT,i),ed(t)}return e}function Xr(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.i||(t.i=xn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.i}function T_(t){if(t=Xr(t),!sl)if(t.getExtension("EXT_color_buffer_float")&&t.getExtension("OES_texture_float_linear")&&t.getExtension("EXT_float_blend"))sl=t.R32F;else{if(!t.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");sl=t.R16F}return sl}function Yd(t){return t.o||(t.o=new mr),t.o}function C_(t){var e=Xr(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=es(t,2);return n||(n=As(Yd(t),e,t.v?e.LINEAR:e.NEAREST),t.h.push(n),t.m=!0),e.bindTexture(e.TEXTURE_2D,n),n}function ed(t){t.i.bindTexture(t.i.TEXTURE_2D,null)}function Ru(t){return{...B2,fillColor:(t=t||{}).color,...t}}function Zi(t,e){return t instanceof Function?t(e):t}function Jm(t,e,n){return Math.max(Math.min(e,n),Math.min(Math.max(e,n),t))}function ka(t){if(!t.i)throw Error("CPU rendering requested but CanvasRenderingContext2D not provided.");return t.i}function Za(t){if(!t.v)throw Error("GPU rendering requested but WebGL2RenderingContext not provided.");return t.v}function Qm(t,e,n){if(e.D())n(e.j());else{let i=e.H()?e.u():e.A();t.o=t.o??new mr;let s=Za(t);n((t=new Gt([i],e.v,!1,s.canvas,t.o,e.width,e.height)).j()),t.close()}}function e0(t,e,n,i){var s=(function(o){return o.h||(o.h=new U2),o.h})(t),r=Za(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n;ao(s,r,!0,()=>{(function(l,c,h,u){var d=l.h;if(d.activeTexture(d.TEXTURE0),d.bindTexture(d.TEXTURE_2D,c),d.activeTexture(d.TEXTURE1),d.bindTexture(d.TEXTURE_2D,l.u),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,d.RGBA,d.UNSIGNED_BYTE,h),l.G&&(function(f,_){if(f!==_)return!1;f=f.entries(),_=_.entries();for(let[x,m]of f){f=x;let p=m,M=_.next();if(M.done)return!1;let[C,w]=M.value;if(f!==C||p[0]!==w[0]||p[1]!==w[1]||p[2]!==w[2]||p[3]!==w[3])return!1}return!!_.next().done})(l.G,u))d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v);else{l.G=u;let f=Array(1024).fill(0);u.forEach((_,x)=>{if(_.length!==4)throw Error(`Color at index ${x} is not a four-channel value.`);f[4*x]=_[0],f[4*x+1]=_[1],f[4*x+2]=_[2],f[4*x+3]=_[3]}),d.activeTexture(d.TEXTURE2),d.bindTexture(d.TEXTURE_2D,l.v),d.texImage2D(d.TEXTURE_2D,0,d.RGBA,256,1,0,d.RGBA,d.UNSIGNED_BYTE,new Uint8Array(f))}})(s,e,a,i),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLE_FAN,0,4);var o=s.h;o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,null),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,null)})}function t0(t,e,n,i){var s=Za(t),r=(function(l){return l.j||(l.j=new O2),l.j})(t),a=Array.isArray(n)?new ImageData(new Uint8ClampedArray(n),1,1):n,o=Array.isArray(i)?new ImageData(new Uint8ClampedArray(i),1,1):i;ao(r,s,!0,()=>{var l=r.h;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,e),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,r.v),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,a),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,r.u),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,o),s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.drawArrays(s.TRIANGLE_FAN,0,4),s.bindTexture(s.TEXTURE_2D,null),(l=r.h).activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,null),l.activeTexture(l.TEXTURE2),l.bindTexture(l.TEXTURE_2D,null)})}function Ci(t,e){switch(e){case 0:return t.h.find(n=>n instanceof ImageData);case 1:return t.h.find(n=>typeof ImageBitmap<"u"&&n instanceof ImageBitmap);case 2:return t.h.find(n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture);default:throw Error(`Type is not supported: ${e}`)}}function R_(t){var e=Ci(t,0);if(!e){e=$r(t);let n=sc(t),i=new Uint8Array(t.width*t.height*4);ic(n,e,dl(t)),e.readPixels(0,0,t.width,t.height,e.RGBA,e.UNSIGNED_BYTE,i),qd(n),e=new ImageData(new Uint8ClampedArray(i.buffer),t.width,t.height),t.h.push(e)}return e}function dl(t){var e=Ci(t,2);if(!e){let n=$r(t);e=fl(t);let i=Ci(t,1)||R_(t);n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,i),Ha(t)}return e}function $r(t){if(!t.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return t.j||(t.j=xn(t.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),t.j}function sc(t){return t.i||(t.i=new mr),t.i}function fl(t){var e=$r(t);e.viewport(0,0,t.width,t.height),e.activeTexture(e.TEXTURE0);var n=Ci(t,2);return n||(n=As(sc(t),e),t.h.push(n),t.o=!0),e.bindTexture(e.TEXTURE_2D,n),n}function Ha(t){t.j.bindTexture(t.j.TEXTURE_2D,null)}function n0(t){var e=$r(t);return ao(sc(t),e,!0,()=>(function(n,i){var s=n.canvas;if(s.width===n.width&&s.height===n.height)return i();var r=s.width,a=s.height;return s.width=n.width,s.height=n.height,n=i(),s.width=r,s.height=a,n})(t,()=>{if(e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.drawArrays(e.TRIANGLE_FAN,0,4),!(t.canvas instanceof OffscreenCanvas))throw Error("Conversion to ImageBitmap requires that the MediaPipe Tasks is initialized with an OffscreenCanvas");return t.canvas.transferToImageBitmap()}))}function pi(...t){return t.map(([e,n])=>({start:e,end:n}))}async function jd(t,e,n){return ul(t,n.canvas??(Vd()?void 0:document.createElement("canvas")),e,n)}async function Fi(t,e,n){var{O:i,value:s}=await Or(e,n,()=>ir());return jd(t,i,s)}async function Ui(t,e,n){var{O:i,value:s}=await Or(e,n,()=>ir());return jd(t,i,{baseOptions:{modelAssetBuffer:s}})}async function Oi(t,e,n){var{O:i,value:s}=await Or(e,n,()=>ir());return jd(t,i,{baseOptions:{modelAssetPath:s}})}function P_(t,e,n,i){if(t.j&&i!==void 0){var s=ct(t.baseOptions,Cl,3);s?.h()||s?.i()?.h()?t.j.la(i):t.j.ka(i)}if(t.ca){if(s=new Yg,n?.regionOfInterest){if(!t.Aa)throw Error("This task doesn't support region-of-interest.");let r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");Pe(s,1,(r.left+r.right)/2),Pe(s,2,(r.top+r.bottom)/2),Pe(s,4,r.right-r.left),Pe(s,3,r.bottom-r.top)}else Pe(s,1,.5),Pe(s,2,.5),Pe(s,4,1),Pe(s,3,1);if(n?.rotationDegrees){if(n?.rotationDegrees%90!=0)throw Error("Expected rotation to be a multiple of 90\xB0.");if(Pe(s,5,-Math.PI*n.rotationDegrees/180),n?.rotationDegrees%180!=0){let[r,a]=Hd(e);n=vn(s,4)*r/a,Pe(s,4,vn(s,3)*a/r),Pe(s,3,n)}}t.h.addProtoToStream(s.h(),"mediapipe.NormalizedRect",t.ca,i)}t.h.Ba(e,t.za,i??performance.now()),t.finishProcessing(i)}function Bi(t,e,n){if(t.L)throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");P_(t,e,n,t.H+1)}function ki(t,e,n,i){if(!t.L)throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");P_(t,e,n,i)}function Nl(t,e,n,i){var s=e.data,r=e.width,a=r*(e=e.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==a)throw Error("Unsupported channel count: "+s.length/a);return t=new Gt([s],n,!1,t.h.l.canvas,t.U,r,e),i?t.F():t}function r0(t){t.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}function a0(t){t.gestures=[],t.landmarks=[],t.worldLandmarks=[],t.handedness=[]}function o0(t){return t.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:t.gestures,landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handedness:t.handedness,handednesses:t.handedness}}function l0(t,e=!0){var n=[];for(let s of t){var i=tc(s);t=[];for(let r of i.h())i=e&&Jn(r,1)!=null?Jn(r,1)??0:-1,t.push({score:vn(r,2)??0,index:i,categoryName:on(At(r,3))??""??"",displayName:on(At(r,4))??""??""});n.push(t)}return n}function c0(t){return{landmarks:t.landmarks,worldLandmarks:t.worldLandmarks,handednesses:t.handedness,handedness:t.handedness}}function h0(t){t.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function u0(t){try{if(!t.G)return t.i;t.G(t.i)}finally{Xd(t)}}function rl(t,e){t=so(t),e.push(ro(t))}function G2(t){var e=(function(n){return fr(n,Fn,1)})(t.ga()).filter(n=>(on(At(n,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator"));if(t.u=[],e.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");e.length===1&&(ct(e[0],di,7)?.v()?.h()??new Map).forEach((n,i)=>{t.u[Number(i)]=on(At(n,1))??""})}function d0(t){t.categoryMask=void 0,t.confidenceMasks=void 0,t.qualityScores=void 0}function f0(t){try{let e=new td(t.confidenceMasks,t.categoryMask,t.qualityScores);if(!t.m)return e;t.m(e)}finally{Xd(t)}}function Pu(){return Vd()?void 0:document.createElement("canvas")}async function V2(t){var e=t.modelAssetBuffer;if(t=t.modelAssetPath,e&&t)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer.");if(e instanceof Uint8Array)return e;if(e)return(async function(n){for(var i=[],s=0;;){let{done:r,value:a}=await n.read();if(r)break;i.push(a),s+=a.byteLength}n=new Uint8Array(s),s=0;for(let r of i)n.set(r,s),s+=r.byteLength;return n})(e);if(!t)throw Error("Specify either baseOptions.modelAssetPath or modelAssetBuffer.");if(!(e=await fetch(t.toString())).ok)throw Error(`Failed to fetch model (${e.status}): ${t}`);return new Uint8Array(await e.arrayBuffer())}function or(t,e){if(!Number.isInteger(e)||e<=0||e>2**31-1)throw Error(`Cannot allocate ${e} bytes of Wasm memory.`);if(!(t=t._malloc(e)))throw Error(`Failed to allocate ${e} bytes of Wasm memory.`);return t}function Ga(t){if(!Number.isInteger(t)||t<-(2**31)||t>2**31-1)throw Error(`The object id must be a 32-bit integer, got ${t}.`)}async function Iu(t,e){var n=e.baseOptions??{},i=(function(u){if((u=u??"GPU")!=="CPU"&&u!=="GPU")throw Error(`Unsupported delegate: ${String(u)}`);return u})(n.delegate),s=e.gpuOptions?.device,r=(function(u){switch(u){case"NONE":return 0;case"OBJECT_MASKS":return 1;case"CATEGORY_MASK":return 2;default:throw Error(`Unsupported maskType: ${u}`)}})(e.maskType??"OBJECT_MASKS"),a=e.maskColors??[];for(var o of a)if(o.length!==4)throw Error("Each maskColors entry must be [r, g, b, a].");if((n=await V2(n)).byteLength===0)throw Error("The model asset is empty.");(o=await b_(Pt,t.wasmLoaderPath,null,null,{locateFile:u=>u.endsWith(".wasm")?t.wasmBinaryPath.toString():u})).delegate=i,o.i=__("MaskTracker","VIDEO",o.ha());var l=o.h,c=0,h=0;try{if(i==="GPU"&&s)l.preinitializedWebGPUDevice=s;else if(i==="GPU"){let d=l.preinitializedWebGPUDevice!==void 0;if(!await F2(l))throw Error("The GPU delegate needs WebGPU on a hardware GPU, which is not available.");d||(o.u=l.preinitializedWebGPUDevice??null)}if(c=or(l,n.byteLength),l.HEAPU8.set(n,c),a.length>0)for(h=or(l,4*a.length*4),s=0;s<a.length;++s)l.HEAPF32.set(a[s],(h>>2)+4*s);let u=await l.ccall("mask_tracker_create","number","number number number number number number number".split(" "),[c,n.byteLength,i==="GPU"?1:0,r,e.enableRoiTracking===!1?0:1,h,a.length],{async:!0});if(!u)throw Error(`MaskTracker.create failed: ${sf(o)}`);return o.handle=u,o.i.ja(),o}catch(u){try{o.i.close()}finally{U_(o)}throw u}finally{c&&l._free(c),h&&l._free(h)}}function sf(t,e=0){return t.D.splice(e).join(" ")||"Unknown error"}function U_(t){var e=t.u;e&&(t.u=null,(t=t.h).preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),t=typeof(t=globalThis.Module)=="object"&&t!==null?t:null,t?.preinitializedWebGPUDevice===e&&(t.preinitializedWebGPUDevice=void 0),e.destroy())}function Fl(t,e,n,i,s){var r=t.D.length;if(n=t.h.ccall(n,"number",i,s),t=sf(t,r),!n)throw Error(`${e} failed: ${t}`)}function Ji(t){if(!t.handle||t.m)throw Error("MaskTracker is closed.")}function p0(t,e,n,i,s){var r=s.positivePoints??[],a=s.negativePoints??[],o=r.length+a.length,l=0;try{if(o>0){let h=(l=or(t.h,3*o*4))>>2;for(let u=0;u<r.length;++u)t.h.HEAPF32[h]=r[u].x,t.h.HEAPF32[h+1]=r[u].y,t.h.HEAPF32[h+2]=1,h+=3;for(r=0;r<a.length;++r)t.h.HEAPF32[h]=a[r].x,t.h.HEAPF32[h+1]=a[r].y,t.h.HEAPF32[h+2]=0,h+=3}let c=s.box;Fl(t,e,n,"number number number number number number number number number".split(" "),[t.handle,i,l,o,c?1:0,c?c.left:0,c?c.top:0,c?c.right:0,c?c.bottom:0])}finally{l&&t.h._free(l)}}function m0(t,e,n,i,s){var r=s.positiveStrokes??[];s=s.negativeStrokes??[];var a=[...r,...s],o=0;for(var l of a)o+=l.points.length;var c=l=0;try{a.length>0&&(l=or(t.h,4*a.length)),o>0&&(c=or(t.h,2*o*4)),o=c>>2;for(let h=0;h<a.length;++h){let u=a[h].points;t.h.HEAP32[(l>>2)+h]=u.length;for(let d of u)t.h.HEAPF32[o]=d.x,t.h.HEAPF32[o+1]=d.y,o+=2}Fl(t,e,n,"number number number number number number".split(" "),[t.handle,i,c,l,r.length,s.length])}finally{l&&t.h._free(l),c&&t.h._free(c)}}function g0(t){if(!t.H){t.H=!0;try{if(t.j&&(t.h._free(t.j),t.j=0,t.F=0),t.handle){let e=t.handle;t.handle=0,t.h.ccall("mask_tracker_close",null,["number"],[e])}}finally{try{t.i?.ia(),t.i?.close()}finally{U_(t)}}}}function _0(t){t.landmarks=[],t.worldLandmarks=[],t.segmentationMasks=void 0}function v0(t){try{let e=new nd(t.landmarks,t.worldLandmarks,t.segmentationMasks);if(!t.u)return e;t.u(e)}finally{Xd(t)}}var Br,Mu,my,tl,gy,_y,em,vy,S0,za,xy,b0,nm,Sy,kr,by,Ri,wy,qr,Ts,Ey,im,Ua,Pi,Ay,Ty,Lu,Cy,T0,C0,R0,Ee,sm,P0,rr,pl,Ry,Py,rm,Iy,kl,Du,Ly,Dy,Ny,Fy,L0,Uy,Js,Va,hi,Qa,Rs,ky,Gy,Hy,Wy,Wa,Xy,$y,rs,jy,Ky,Zy,Ou,q0,bs,Rr,ix,fm,Hr,sx,bl,lx,wl,hx,pm,mm,gm,Eu,_m,Oa,nl,El,ux,fx,wd,fg,Ed,Xl,Ad,$l,px,mx,ql,gx,Yl,Td,ve,Qr,mg,gg,_x,vx,Kl,Zl,zu,vm,ym,Sx,Sg,Mx,xm,Lt,bx,Dd,wx,Ba,vt,Ex,ll,Tl,Ye,Sm,ea,Zs,Ne,nr,jt,Qi,ie,xt,at,Nr,Dg,Ng,Ax,Tx,Se,cl,Cx,Vu,Rx,Px,Au,Mm,bm,Ix,wm,Lx,Fg,Ug,Og,Bg,Nx,Fx,kg,Gg,zg,Am,Vg,Ux,Hg,di,Kt,Tm,Fn,Xa,Cm,Rm,ni,Wg,Ox,Bx,Xg,$g,tc,kx,Gx,Tu,qg,zx,Fr,Vx,so,Hx,Wx,Yg,Xx,$x,qx,Yx,jx,hl,Kx,Fd,jg,Pm,Zx,Cl,is,Rl,Ft,Kg,Ut,Jx,nc,Ud,Qx,e2,Zg,Jg,Hu,t2,Pr,Qg,n2,e_,Od,Bd,t_,Im,n_,kd,i_,i2,s2,r2,s_,r_,a_,Gd,Wu,o_,a2,l_,o2,l2,Lm,c_,c2,h_,h2,u2,d2,f2,p2,u_,m2,d_,g2,v2,Ir,$u,y2,Om,x2,S2,ju,Pl,M2,m_,b2,w2,Bm,km,Gm,zm,Vm,Hm,Wm,E2,A2,T2,Il,C2,M_,b_,P2,I2,Dl,D2,N2,Ju,mr,U2,O2,sl,Gt,Zm,B2,En,an,i0,s0,k2,Ni,ei,jn,Kd,Zd,Jd,I_,Qd,ef,L_,tf,D_,N_,st,nf,An,dn,F_,nt,Kn,Dn,td,fn,z2,Tn,Pt,Zn,nd,Cn,O_=Yt(()=>{Br=typeof self<"u"?self:{};tl=void 0,gy=typeof TextDecoder<"u",_y=typeof TextEncoder<"u";em=y0(748402147,!0),vy=y0(1904398745,!1);Ul[" "]=function(){};S0={},za=null;xy=typeof Uint8Array<"u",b0=!(tm().indexOf("Trident")!=-1||tm().indexOf("MSIE")!=-1)&&typeof btoa=="function",nm=/[-_.]/g,Sy={"-":"+",_:"/",".":"="};kr={};Ri=class{j(){return new Uint8Array(sd(this)||0)}constructor(t,e){if(E0(e),this.h=t,t!=null&&t.length===0)throw Error("ByteString should be constructed with non-empty values")}};wy=void 0;qr=typeof Symbol=="function"&&typeof Symbol()=="symbol";Ey=os("jas",void 0,!0),im=os(void 0,"0di"),Ua=os(void 0,"1oa"),Pi=os(void 0,Symbol()),Ay=os(void 0,"0ub"),Ty=os(void 0,"0ubs"),Lu=os(void 0,"0ubsb"),Cy=os(void 0,"0actk"),T0=os("m_m","Oa",!0),C0={Fa:{value:0,configurable:!0,writable:!0,enumerable:!1}},R0=Object.defineProperties,Ee=qr?Ey:"Fa",sm=[];Vt(sm,7),Ts=Object.freeze(sm);P0={};rr={};pl=class{constructor(e,n,i){this.h=e,this.j=n,this.i=i}next(){var e=this.h.next();return e.done||(e.value=this.j.call(this.i,e.value)),e}[Symbol.iterator](){return this}};Object.freeze({});Ry={};Py=Bl(t=>typeof t=="number"),rm=Bl(t=>typeof t=="string"),Iy=Bl(t=>typeof t=="boolean"),kl=typeof Br.BigInt=="function"&&typeof Br.BigInt(0)=="bigint";Du=Bl(t=>kl?t>=Dy&&t<=Fy:t[0]==="-"?am(t,Ly):am(t,Ny)),Ly=Number.MIN_SAFE_INTEGER.toString(),Dy=kl?BigInt(Number.MIN_SAFE_INTEGER):void 0,Ny=Number.MAX_SAFE_INTEGER.toString(),Fy=kl?BigInt(Number.MAX_SAFE_INTEGER):void 0;Uy=typeof Uint8Array.prototype.slice=="function";Js=typeof BigInt=="function"?BigInt.asIntN:void 0,Va=typeof BigInt=="function"?BigInt.asUintN:void 0,hi=Number.isSafeInteger,Qa=Number.isFinite,Rs=Math.trunc,ky=It(0);Gy=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;Hy={},Wy=(function(){try{return Ul(new class extends Map{constructor(){super()}}),!1}catch{return!0}})(),Wa=class{constructor(){this.h=new Map}get(e){return this.h.get(e)}set(e,n){return this.h.set(e,n),this.size=this.h.size,this}delete(e){return e=this.h.delete(e),this.size=this.h.size,e}clear(){this.h.clear(),this.size=this.h.size}has(e){return this.h.has(e)}entries(){return this.h.entries()}keys(){return this.h.keys()}values(){return this.h.values()}forEach(e,n){return this.h.forEach(e,n)}[Symbol.iterator](){return this.entries()}},Xy=Wy?(Object.setPrototypeOf(Wa.prototype,Map.prototype),Object.defineProperties(Wa.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Wa):class extends Map{constructor(){super()}};rs=class extends Xy{constructor(t,e,n=cm,i=cm){super(),this.N=0|t[Ee],this.P=e,this.aa=n,this.pa=this.P?qy:i;for(let s=0;s<t.length;s++){let r=t[s],a=n(r[0],!1,!0),o=r[1];e?o===void 0&&(o=null):o=i(r[1],!1,!0,void 0,void 0,this.N),super.set(a,o)}}da(t){return Ya(Array.from(super.entries(),t))}clear(){wu(this),super.clear()}delete(t){return wu(this),super.delete(this.aa(t,!0,!1))}entries(){if(this.P){var t=super.keys();t=new pl(t,Yy,this)}else t=super.entries();return t}values(){if(this.P){var t=super.keys();t=new pl(t,rs.prototype.get,this)}else t=super.values();return t}forEach(t,e){this.P?super.forEach((n,i,s)=>{t.call(e,s.get(i),i,s)}):super.forEach(t,e)}set(t,e){return wu(this),(t=this.aa(t,!0,!1))==null?this:e==null?(super.delete(t),this):super.set(t,this.pa(e,!0,!0,this.P,!1,this.N))}Ka(t){var e=this.aa(t[0],!1,!0);t=t[1],t=this.P?t===void 0?null:t:this.pa(t,!1,!0,void 0,!1,this.N),super.set(e,t)}has(t){return super.has(this.aa(t,!1,!1))}get(t){t=this.aa(t,!1,!1);var e=super.get(t);if(e!==void 0){var n=this.P;return n?((n=this.pa(e,!1,!0,n,this.Da,this.N))!==e&&super.set(t,n),n):e}}[Symbol.iterator](){return this.entries()}};rs.prototype.toJSON=void 0;Ou=class{};q0=It(0),bs={};Rr=class{constructor(t,e,n){if(this.buffer=t,n&&!e)throw Error();this.h=e}};ix=class{constructor(t,e,n,i){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.init(t,e,n,i)}init(t,e,n,{fa:i=!1,oa:s=!1}={}){this.fa=i,this.oa=s,t&&(t=Wl(t,this.oa),this.j=t.buffer,this.v=t.h,this.o=e||0,this.i=n!==void 0?this.o+n:this.j.length,this.h=this.o)}clear(){this.j=null,this.v=!1,this.h=this.i=this.o=0,this.fa=!1}},fm=[],Hr=0;sx=class{constructor(t,e,n,i){if(fm.length){let s=fm.pop();s.init(t,e,n,i),t=s}else t=new ix(t,e,n,i);this.h=t,this.o=this.h.h,this.j=this.i=-1,this.C(i)}C({ua:t=!1}={}){this.ua=t}},bl=[];wl=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};El=class{constructor(t,e){this.j=t>>>0,this.h=e>>>0}};ux=class{constructor(){this.h=[]}length(){return this.h.length}end(){var t=this.h;return this.h=[],t}};fx=class{constructor(){this.i=[],this.j=0,this.h=new ux}};wd=ti(),fg=ti(),Ed=ti(),Xl=ti(),Ad=ti(),$l=ti(),px=ti(),mx=ti(),ql=ti(),gx=ti(),Yl=ti(),Td=ti();ve=class{constructor(t,e){this.B=X0(t,e,void 0,2048)}toJSON(){return W0(this)}v(){var t=c2,e=this.B,n=t.h,i=Pi;return qr&&i&&e[i]?.[n]!=null&&Gr(Ay,3),e=Cs(0|this.B[Ee]),t.j?t.i(this,t.j,t.h,e):t.i(this,t.h,t.defaultValue,e)}};ve.prototype[T0]=P0,ve.prototype.toString=function(){return this.B.toString()};Qr=class{constructor(t,e,n){this.h=t,this.j=e,t=wd,this.i=!!t&&n===t||!1}};_x=jl(function(t,e,n,i,s){return t.j===2&&(eo(t,_d(e,i,n),s),!0)},pg),vx=jl(function(t,e,n,i,s){return t.j===2&&(eo(t,_d(e,i,n),s),!0)},pg),Kl=Symbol(),Zl=Symbol(),zu=Symbol(),vm=Symbol(),ym=Symbol();Sx=It(0);Sg=(t,e)=>{var n=new fx;xg(t.B,n,pr(Kl,Jl,Ql,e)),Wr(n,n.h.end()),t=new Uint8Array(n.j);var i=(e=n.i).length,s=0;for(let r=0;r<i;r++){let a=e[r];t.set(a,s),s+=a.length}return n.i=[t],t};Mx=jl(function(t,e,n,i,s){if(t.j!==2)return!1;if(t=ci(t=eo(t,Qs([void 0,void 0],i),s)),s=Cs(i=0|e[Ee]),2&i)throw Error();var r=Ii(e,n,s);if(r instanceof rs)2&r.N?((r=r.da()).push(t),zt(e,i,n,r,s)):r.Ka(t);else if(Array.isArray(r)){var a=0|r[Ee];8192&a||Vt(r,a|=8192),2&a&&zt(e,i,n,r=J0(r),s),r.push(t)}else zt(e,i,n,Ya([t]),s);return!0},function(t,e,n,i,s){if(e instanceof rs)e.forEach((r,a)=>{Al(t,n,Qs([a,r],i),s)});else if(Array.isArray(e)){for(let r=0;r<e.length;r++){let a=e[r];Array.isArray(a)&&Al(t,n,Qs(a,i),s)}Ya(e)}});xm=Ot(function(t,e,n){if(t.j!==1)return!1;var i=t.h;t=Gu(i);var s=Gu(i);i=2*(s>>31)+1;var r=s>>>20&2047;return t=4294967296*(1048575&s)+t,Zt(e,n,r==2047?t?NaN:i*(1/0):r==0?5e-324*i*t:i*Math.pow(2,r-1075)*(t+4503599627370496)),!0},function(t,e,n){(e=Nn(e))!=null&&(Sn(t,n,1),t=t.h,(n=L0||=new DataView(new ArrayBuffer(8))).setFloat64(0,+e,!0),e=n.getUint32(0,!0),n=n.getUint32(4,!0),Ka(t,e),Ka(t,n))},gx),Lt=Ot(function(t,e,n){return t.j===5&&(Zt(e,n,Ml(t.h)),!0)},Mg,ql),bx=hs(Rg,function(t,e,n){if((e=cs(Nn,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Sn(i,s,5),Ka(i.h,ad(r)))}},ql),Dd=hs(Rg,function(t,e,n){if((e=cs(Nn,e,!0))!=null&&e.length)for(Sn(t,n,2),Jr(t.h,4*e.length),n=0;n<e.length;n++)Ka(t.h,ad(e[n]))},ql),wx=Ot(function(t,e,n){return t.j===5&&(Zt(e,n,(t=Ml(t.h))===0?void 0:t),!0)},Mg,ql),Ba=Ot(function(t,e,n){return Pg(t,e,n)},Id,$l),vt=Ot(function(t,e,n){return Pg(t,e,n)},Id,$l),Ex=hs(function(t,e,n){return t.j!==0&&t.j!==2?t=!1:(e=Is(e,0|e[Ee],n),t.j==2?to(t,Sl,e):e.push(Sl(t.h)),t=!0),t},function(t,e,n){if((e=cs(cd,e,!1))!=null)for(let i=0;i<e.length;i++)dg(t,n,e[i])},$l),ll=Ot(function(t,e,n){return t.j!==0?e=!1:(Zt(e,n,(t=Sl(t.h))===Sx?void 0:t),e=!0),e},Id,$l),Tl=Ot(function(t,e,n){return t.j!==0?t=!1:(Zt(e,n,vd(t.h,Oy)),t=!0),t},function(t,e,n){if(e=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return It(Va(64,i));if(jr(i)){if(s==="string")return Uu(i);if(s==="number")return G0(i)}})(e),e!=null&&e!=null)switch(Sn(t,n,0),typeof e){case"number":cr(e,ug,t.h);break;case"bigint":n=hg(e,wl,ox),Es(t.h,n.j,n.h);break;default:n=e?/^\d+$/.test(e)?hr(e,rx):null:lx||=new wl(0,0),Es(t.h,n.j,n.h)}},px),Ye=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,as(t.h)),!0)},bg,Xl),Sm=hs(Ig,function(t,e,n){if((e=cs(ur,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Sn(i,s,0),no(i.h,r))}},Xl),ea=hs(Ig,function(t,e,n){if((e=cs(ur,e,!0))!=null&&e.length){n=Md(t,n);for(let i=0;i<e.length;i++)no(t.h,e[i]);bd(t,n)}},Xl),Zs=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,(t=as(t.h))===0?void 0:t),!0)},bg,Xl),Ne=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,yd(t.h)),!0)},wg,fg),nr=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,(t=yd(t.h))===!1?void 0:t),!0)},wg,fg),jt=hs(function(t,e,n){return t.j===2&&(t=xd(t),Is(e,0|e[Ee],n).push(t),!0)},function(t,e,n){if((e=cs(on,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&io(i,s,x0(r))}},Ed),Qi=Ot(function(t,e,n){return t.j===2&&(Zt(e,n,(t=xd(t))===""?void 0:t),!0)},Eg,Ed),ie=Ot(function(t,e,n){return t.j===2&&(Zt(e,n,xd(t)),!0)},Eg,Ed),xt=(function(t,e,n=wd){return new Qr(t,e,n)})(function(t,e,n,i,s){return t.j===2&&(i=Qs(void 0,i),Is(e,0|e[Ee],n).push(i),eo(t,i,s),!0)},function(t,e,n,i,s){if(Array.isArray(e)){for(let r=0;r<e.length;r++)Ag(t,e[r],n,i,s);1&(t=0|e[Ee])||Vt(e,1|t)}}),at=jl(function(t,e,n,i,s,r){if(t.j!==2)return!1;var a=0|e[Ee];return eg(e,a,r,n,Cs(a)),eo(t,e=_d(e,i,n),s),!0},Ag),Nr=Ot(function(t,e,n){return t.j===2&&(Zt(e,n,Sd(t)),!0)},Ld,Yl),Dg=hs(function(t,e,n){return t.j===2&&(t=Sd(t),Is(e,0|e[Ee],n).push(t),!0)},function(t,e,n){if((e=cs(V0,e,!1))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&io(i,s,Wl(r,!0).buffer)}},Yl),Ng=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,Li(t.h)),!0)},Tg,Ad),Ax=hs(function(t,e,n){return(t.j===0||t.j===2)&&(e=Is(e,0|e[Ee],n),t.j==2?to(t,Li,e):e.push(Li(t.h)),!0)},function(t,e,n){if((e=cs(U0,e,!0))!=null)for(let a=0;a<e.length;a++){var i=t,s=n,r=e[a];r!=null&&(Sn(i,s,0),Jr(i.h,r))}},Ad),Tx=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,(t=Li(t.h))===0?void 0:t),!0)},Tg,Ad),Se=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,as(t.h)),!0)},Cg,Td),cl=Ot(function(t,e,n){return t.j===0&&(Zt(e,n,(t=as(t.h))===0?void 0:t),!0)},Cg,Td),Cx=Ot(function(t,e,n){return t.j!==0?t=!1:(Zt(e,n,(function(i){return vd(i,(s,r)=>{var a=-(1&s);return N0(s=(s>>>1|r<<31)^a,r>>>1^a)})})(t.h)),t=!0),t},function(t,e,n){if((e=cd(e))!=null&&e!=null)switch(Sn(t,n,0),typeof e){case"number":var i=e;n=i<0,i=((i=2*Math.abs(i))-(e=i>>>0))/4294967296>>>0,n&&(e==0?i==0?i=e=4294967295:(i--,e=4294967295):e--),Es(t.h,e,i);break;case"bigint":n=e<<BigInt(1)^e>>BigInt(63),Es(t.h,Number(BigInt.asUintN(32,n)),Number(BigInt.asUintN(32,n>>BigInt(32))));break;default:hr(e,dx,t.h)}},mx),Vu=class{constructor(e,n){this.h=e,this.j=n,this.i=ct,this.o=Le,this.defaultValue=void 0}register(){Ul(this)}};Rx=[0,Nr,Dg,Ne,ie],Px=[0,Qi,[0,cl,[0,ll,Zs],cl,-1,[0,Se],cl,-1],Ot(Lg,Ld,Yl)],Mm=class extends ve{constructor(t){super(t)}},bm=[0,Qi,Ot(Lg,function(t,e,n){if(e!=null){if(e instanceof ve){let i=e.Ra;return void(i?(e=i(e),e!=null&&io(t,n,Wl(e,!0).buffer)):Gr(Lu,3))}if(Array.isArray(e))return void Gr(Lu,3)}Ld(t,e,n)},Yl)],Ix=[0,1,[0,12,Ye,10,Ne],[0,7,[0,Ye,-1]]],wm=globalThis.trustedTypes,Lx=class{constructor(t){this.h=t}toString(){return this.h+""}};Fg=[0,Ye,Se,Ne,-1,ea,Se,-1,Ne,-1],Ug=[0,Se,-1,Ne],Og=class extends ve{constructor(t){super(t)}},Bg=[0,Ne,ie,Ne,Se,-1,hs(function(t,e,n){return(t.j===0||t.j===2)&&(e=Is(e,0|e[Ee],n),t.j==2?to(t,nx,e):e.push(as(t.h)),!0)},function(t,e,n){if((e=cs(ur,e,!0))!=null&&e.length){n=Md(t,n);for(let i=0;i<e.length;i++)no(t.h,e[i]);bd(t,n)}},Td),ie,-1,[0,Ne,-1],Se,Ne,-1,Ug],Nx=class extends ve{constructor(t){super(t)}},Fx=class extends ve{constructor(t){super(t)}},kg=class extends ve{constructor(t){super(t)}h(){return Y0(this,9)}},Gg=[0,3,Ne,-1,2,[0,[2],Ye,at,[0,Ng]],[0,Se,Ne,Se,Ne,Se,4,[0,Ne,ie,-1,Ne,Ye,-1,Ne],Se,Ne,-4,Se,jt,Ne,jt,Ne,-1,Ye,Ne,-3,[0,Ne,Ye],[0,ie,Ye,-1],[0,Ne],[0,Ne,-1],[0,Ne,Ye,-1]],[0,[3,4],ie,-1,at,[0,Ye,Se],at,[0,Se,-2]],[0],ie,Ne],zg=[0,ie,-2],Am=class extends ve{constructor(t){super(t)}},Vg=[0],Ux=class extends ve{constructor(t){super(t)}},Hg=[0,Ye,Ne,1,Ne,-4],di=class extends ve{constructor(t){super(t,2)}},Kt={};Kt[336783863]=[0,ie,Ne,-1,Ye,[0,[1,2,3,4,5,6,7,8,9],at,Vg,at,Bg,at,zg,at,Hg,at,Fg,at,[0,ie,-2],at,[0,ie,Se],at,Gg,at,Ug],[0,ie],Ne,[0,[1,3],[2,4],at,[0,ea],-1,at,[0,jt],-1,xt,[0,ie,-1]],ie];Tm=[0,ll,-1,nr,-3,ll,ea,Qi,Zs,ll,-1,nr,Zs,nr,-2,Qi];Fn=class extends ve{constructor(t){super(t,500)}C(t){return Le(this,0,7,t)}},Xa=[-1,{}],Cm=[0,ie,1,Xa],Rm=[0,ie,jt,Xa];ni=class extends ve{constructor(t){super(t,500)}C(t){return Le(this,0,1001,t)}},Wg=[-500,xt,[-500,Qi,-1,jt,-3,[-2,Kt,Ne],xt,bm,Zs,-1,Cm,Rm,xt,[0,Qi,nr],Qi,Tm,Zs,jt,987,jt],4,xt,[-500,ie,-1,[-1,{}],998,ie],xt,[-500,ie,jt,-1,[-2,{},Ne],997,jt,-1],Zs,xt,[-500,ie,jt,Xa,998,jt],jt,Zs,Cm,Rm,xt,[0,Qi,-1,Xa],jt,-2,Tm,Qi,-1,nr,[0,nr,Tx],978,Xa,xt,bm];ni.prototype.h=ec(Wg);Ox=Ls(ni,Wg),Bx=class extends ve{constructor(t){super(t)}},Xg=class extends ve{constructor(t){super(t)}h(){return fr(this,Bx,1)}},$g=[0,xt,[0,Ye,Lt,ie,-1]],tc=Ls(Xg,$g),kx=class extends ve{constructor(t){super(t)}},Gx=class extends ve{constructor(t){super(t)}},Tu=class extends ve{constructor(t){super(t)}i(){return ct(this,kx,2)}h(){return fr(this,Gx,5)}},qg=Ls(class extends ve{constructor(t){super(t)}},[0,jt,ea,Dd,[0,Se,[0,Ye,-3],[0,Lt,-3],[0,Ye,-1,[0,xt,[0,Ye,-2]]],xt,[0,Lt,-1,ie,Lt]],ie,-1,vt,xt,[0,Ye,Lt],jt,vt]),zx=class extends ve{constructor(t){super(t)}},Fr=Ls(class extends ve{constructor(t){super(t)}},[0,xt,[0,Lt,-4]]),Vx=class extends ve{constructor(t){super(t)}},so=Ls(class extends ve{constructor(t){super(t)}},[0,xt,[0,Lt,-4]]),Hx=class extends ve{constructor(t){super(t)}},Wx=[0,Ye,-1,Dd,Se],Yg=class extends ve{constructor(t){super(t)}};Yg.prototype.h=ec([0,Lt,-4,vt]);Xx=class extends ve{constructor(t){super(t)}},$x=Ls(class extends ve{constructor(t){super(t)}},[0,xt,[0,1,Ye,ie,$g],vt]),qx=class extends ve{constructor(t){super(t)}},Yx=class extends ve{constructor(t){super(t)}h(){var t=At(this,1,void 0,Z0);return t??sr()}},jx=class extends ve{constructor(t){super(t)}},hl=[1,2],Kx=Ls(class extends ve{constructor(t){super(t)}},[0,xt,[0,hl,at,[0,Dd],at,[0,Nr],Ye,ie],vt]),Fd=class extends ve{constructor(t){super(t)}},jg=[0,ie,Ye,Lt,jt,-1],Pm=class extends ve{constructor(t){super(t)}},Zx=[0,Ne,-1],Cl=class extends ve{constructor(t){super(t)}h(){return j0(this,2,is)}i(){return ku(this,kg,6,is)}},is=[1,2,3,4,5,6],Rl=class extends ve{constructor(t){super(t)}h(){return At(this,1,void 0,Z0)!=null}i(){return on(At(this,2))!=null}},Ft=class extends ve{constructor(t){super(t)}},Kg=[0,Nr,ie,[0,Ye,vt,-1],[0,Tl,vt]],Ut=[0,Kg,Ne,[0,is,at,Hg,at,Bg,at,Fg,at,Vg,at,zg,at,Gg],Se],Jx=Nd(Ut),nc=class extends ve{constructor(t){super(t)}},Ud=[0,Ut,Lt,-1,Ye],Qx=Di(502141897,nc);Kt[502141897]=Ud;e2=Ls(class extends ve{constructor(t){super(t)}},[0,[0,Se,-1,bx,Ax],Wx]),Zg=class extends ve{constructor(t){super(t)}},Jg=class extends ve{constructor(t){super(t)}},Hu=[0,Ut,Lt,[0,Ut],Ne],t2=Di(508968150,Jg);Kt[508968150]=[0,Ut,Ud,Hu,Lt,[0,[0,Kg]]],Kt[508968149]=Hu;Pr=class extends ve{constructor(t){super(t)}i(){return ct(this,Fd,2)}h(){He(this,2)}},Qg=[0,Ut,jg];Kt[478825465]=Qg;n2=class extends ve{constructor(t){super(t)}},e_=class extends ve{constructor(t){super(t)}},Od=class extends ve{constructor(t){super(t)}},Bd=class extends ve{constructor(t){super(t)}},t_=class extends ve{constructor(t){super(t)}},Im=[0,Ut,[0,Ut],Qg,-1],n_=[0,Ut,Lt,Ye],kd=[0,Ut,Lt],i_=[0,Ut,n_,kd,Lt],i2=Di(479097054,t_);Kt[479097054]=[0,Ut,i_,Im],Kt[463370452]=Im,Kt[464864288]=n_;s2=Di(462713202,Bd);Kt[462713202]=i_,Kt[474472470]=kd;r2=class extends ve{constructor(t){super(t)}},s_=class extends ve{constructor(t){super(t)}},r_=class extends ve{constructor(t){super(t)}},a_=class extends ve{constructor(t){super(t)}},Gd=[0,Ut,Lt,-1,Ye],Wu=[0,Ut,Lt,Ne];a_.prototype.h=ec([0,Ut,kd,[0,Ut],Ud,Hu,Gd,Wu]);o_=class extends ve{constructor(t){super(t)}},a2=Di(456383383,o_);Kt[456383383]=[0,Ut,jg];l_=class extends ve{constructor(t){super(t)}},o2=Di(476348187,l_);Kt[476348187]=[0,Ut,Zx];l2=class extends ve{constructor(t){super(t)}},Lm=class extends ve{constructor(t){super(t)}},c_=[0,Se,-1],c2=Di(458105876,class extends ve{constructor(t){super(t)}h(){var t=this.B,e=0|t[Ee],n=yn(this,e);return t=(function(i,s,r,a){var o=Lm;!a&&Zr(i)&&(r=0|(s=i.B)[Ee]);var l=Ii(s,2);if(i=!1,l==null){if(a)return hm();l=[]}else if(l.constructor===rs){if(!(2&l.N)||a)return l;l=l.da()}else Array.isArray(l)?i=!!(2&l[Ee]):l=[];if(a){if(!l.length)return hm();i||(i=!0,Yr(l))}else i&&(i=!1,Ya(l),l=J0(l));return!i&&32&r&&Ja(l,32),r=zt(s,r,2,a=new rs(l,o,zy,void 0)),i||Ps(s,r),a})(this,t,e,n),!n&&Lm&&(t.Da=!0),t}});Kt[458105876]=[0,c_,Mx,[!0,vt,[0,ie,-1,jt]],[0,ea,Ne,Se],Ne];h_=class extends ve{constructor(t){super(t)}},h2=Di(458105758,h_);Kt[458105758]=[0,Ut,ie,c_];u2=class extends ve{constructor(t){super(t)}},d2=class extends ve{constructor(t){super(t)}},f2=class extends ve{constructor(t){super(t)}},p2=Nd([0,xt,[0,cl,xt,[0,wx,-1],nr]]),u_=class extends ve{constructor(t){super(t)}},m2=Di(443442058,u_);Kt[443442058]=[0,Ut,ie,Ye,Lt,jt,-1,Ne,Lt],Kt[514774813]=Gd;d_=class extends ve{constructor(t){super(t)}},g2=Di(516587230,d_);Kt[516587230]=[0,Ut,Gd,Wu,Lt],Kt[518928384]=Wu;v2=class{constructor(){this.h=!1,this.j=[]}};Ir=class{};Ir.forMaskTracker=function(t,e=!1){return Lr("mask_tracker",t??Dx``,e)},Ir.forVisionTasks=ir,Ir.forTextTasks=function(t,e=!1){return Lr("text",t,e)},Ir.forRetrievalTasks=function(t,e=!1){return Lr("retrieval",t,e)},Ir.forDecisionTasks=function(t,e=!1){return Lr("decision",t,e)},Ir.forAudioTasks=function(t,e=!1){return Lr("audio",t,e)};$u=class extends ve{constructor(t){super(t)}},y2=class extends ve{constructor(t){super(t)}},Om=[0,Se,2,Tl,-2,vt,xt,[0,Se,vt]],x2=class extends ve{constructor(t){super(t)}},S2=class extends ve{constructor(t){super(t)}};ju=class extends ve{constructor(t){super(t)}},Pl=[3,4,5,6,7],M2=class extends ve{constructor(t){super(t)}},m_=class extends ve{constructor(t){super(t)}};m_.prototype.h=ec([0,[0,Se,ie,-3,Se],[0,Pl,Se,-1,at,[0,Se,ie,Tl],at,Om,at,[0,1,Om],at,[0,Se],at,[0,Se,ie,Tl]]]);b2=class{constructor(){this.h=typeof AbortController<"u"}async send(t,e,n){var i=!!t.keepalive&&(function(a){return a?typeof a=="string"?new TextEncoder().encode(a).length:a.byteLength:0})(t.body)<=61440,s=this.h&&!i?new AbortController:void 0,r=s&&t.na>0?setTimeout(()=>{s.abort()},t.na):void 0;try{let a=await fetch(t.url,{method:t.Ja,headers:{...t.Ia},...t.body&&{body:t.body},...t.withCredentials&&{credentials:"include"},...i&&{keepalive:!0},signal:t.na&&s?s.signal:null});a.ok?e?.(await a.text()):n?.(a.status)}catch(a){a?.name==="AbortError"?n?.(408):n?.(0)}finally{clearTimeout(r)}}},w2=class extends ve{constructor(t){super(t,38)}},Bm=[-4,{},Ix,Se,Px],km=[0,ie,Se,1,ie,-1,Se,1,Se,1,vt],Gm=[0,Se,ie,-2],zm=[0,ie,Se],Vm=[0,ie,Se],Hm=[0,Ne,-3],Wm=[0,Se,ie,-1,vt,Ye,-1,ie,-5,xt,[0,ie,-4],-1,Ne,[0,Ne,-3],Se],E2=class extends ve{constructor(t){super(t,19)}},A2=Nd([-19,{},[0,Se,1,[0,ie,-6,vt,Ye,ie,-1,vt],1,[0,ie,1,ie,-5],ie,-1,[0,Se,ie,-8],[0,ie,-3],[0,ie,Se,ie,-2],[0,ie,-1,Se,ie,-1,Se,ie,-1,[0,xt,[0,ie,-1],Ne,ie,-5],[0,Se,Ne,Ye,-2]],vt,[0,ie,-3,vt,Ye,ie,-1],[0,Se,ie,-1],[0,ie,-9],[0,ie,-6,Se,ie,1,ie,Ne,Se,-1,Ne,ie,-2,Se,ie,Se,ie,Ye,-1],1,[0,Se],1,[0,ie,-4],1,km,[0,[1,2,3,4,5,6],at,km,at,zm,at,Vm,at,[0,Se],at,Wm,at,Gm],zm,Vm,Wm,[0,[0,Se,ie,-1,vt,Ye,-1,ie,-4,xt,[0,ie,-4],-1,1,Hm],[0,Se,ie,-1,vt,Ye,-1,ie,-4,Hm]],Gm,[0,ie,[0,Ye,-3,Se],Se,-2,[0,Ye,-1],Ne],4,[0,ie,Se,ie,-1,vt,Se,ie,-1,Se,Ye,-1]],Se,xt,[-38,{},Ba,ie,xt,[0,ie,-1],Nr,1,Nr,[0,jt,-1,Sm,Ex,-1],ie,[0,Ye,ie,-1],Ne,Ye,vt,ie,-1,Cx,Rx,Ba,Nr,Se,Sm,vt,-1,[0,Se,-1],ie,Ne,ie,ea,ie,-1,xm,1,xm,Bm,Ne,[0,Se,[0,Lt,Ye,-2],[0,Lt]],[0,Se,vt],ie],Ba,Dg,ie,-1,Ba,Se,-1,[0,Ne,-1,Se,Ne],[0,vt,-1,ie],[0,Ba,Ne,vt],vt,1,Ng,1,Bm]),T2=class{constructor(t){this.j=[],this.o=new b2,this.i=t??"",this.h=setInterval(()=>{this.flush()},6e4)}close(){this.h!==void 0&&(clearInterval(this.h),this.h=void 0),this.flush()}flush(t,e){if(this.error)e?.("net-send-failed");else if(this.j.length===0)t?.();else{var n=this.j;this.j=[],n=(function(i){var s=new E2;return Bu(s=He(s,2,ss(1786)),3,i)})(n),n=A2(n),this.o.send({url:"https://odml.pa.googleapis.com/v1/log",Ja:"POST",na:1e4,body:n,Ma:2,Ia:{"Content-Type":"application/x-protobuf","x-goog-api-key":this.i},withCredentials:!1},()=>{t?.()},i=>{this.error=Error(`Logging failed with HTTP error: ${i}`),this.j=[],this.h!==void 0&&(clearInterval(this.h),this.h=void 0),e?.("net-send-failed",i)})}}},Il=class{constructor(){this.Z=this.T=this.Y=this.S=this.W=this.X=this.V=0}};C2=class{constructor(t,e,n){this.u=performance.now(),this.o=performance.now(),this.j=new Map,this.v=0,this.h=new Il,this.i=new Il,this.m=new T2(n),this.D=(function(i){switch(i){case"AudioClassifier":return 4;case"AudioEmbedder":return 5;case"TextClassifier":return 6;case"TextEmbedder":return 7;case"GestureRecognizer":return 8;case"HandDetector":return 9;case"HandLandmarker":return 10;case"ImageClassifier":return 11;case"ImageEmbedder":return 12;case"ImageSegmenter":return 13;case"ObjectDetector":return 14;case"FaceDetector":return 15;case"FaceLandmarker":return 16;case"InteractiveSegmenter":return 18;case"HolisticLandmarker":return 20;case"LlmInference":return 21;case"LanguageDetector":return 22;case"PoseLandmarker":return 23;case"UniversalEmbedder":return 28;case"SemanticRetriever":return 29;case"DecisionMaker":return 30;case"TextSummarizer":return 26;case"TextProofreader":return 27;case"AudioTranscriber":return 31;case"TextToSpeech":return 32;case"AudioDictation":return 33;case"MaskTracker":return 35;default:return 0}})(t),this.F=(function(i){switch(i){case"IMAGE":return 11;case"VIDEO":return 12;case"LIVE_STREAM":return 13;case"AUDIO_CLIPS":return 14;case"AUDIO_STREAM":return 15;default:return 10}})(e),t=new M2,typeof navigator>"u"?e=0:(e=navigator.userAgent,e=/Android/i.test(e)?1:/iPhone|iPad|iPod/i.test(e)?2:/Windows/i.test(e)?5:/Macintosh/i.test(e)?4:/Linux/i.test(e)?3:0),t=He(t,1,ss(e)),t=He(t,2,ts("")),t=He(t,3,ts("")),t=He(t,4,ts("1.5.0")),t=He(t,5,ts("")),this.A=He(t,6,ss((function(){var i=globalThis.__HOST_ENVIRONMENT__;if(typeof i=="string")switch(i){case"ANDROID":return 1;case"IOS":return 2;case"PYTHON":return 3;case"WEB":break;case"FLUTTER":return 5;case"FLUTTER_WEB":return 6;default:return 0}return 4})()))}ja(){var t=new S2;t=al(t=He(t,1,ss(this.F)),3,performance.now()-this.u),Ku(this,t=ns(Yu(qu(new ju,this.D),0),3,Pl,t)),this.o=performance.now()}ka(t){++this.h.V,this.j.set(t,performance.now())}la(t){++this.h.X,this.j.set(t,performance.now())}ma(t){var e=this.j.get(t);if(e!==void 0&&(this.j.delete(t),t=performance.now()-e,++this.h.W,this.h.Y+=t,this.h.T=Math.max(this.h.T,t),this.v=Math.max(this.v,t),performance.now()>this.o+3e4)){for(let[n,i]of this.j.entries())t=n,i<e&&(this.h.S++,this.j.delete(t));e={...this.h,Z:performance.now()-this.o},this.h.T=0,this.o=performance.now(),Xm(this,e)}}ia(){var t={...this.h,S:this.h.S+this.j.size,T:this.v,Z:performance.now()-this.u};Xm(this,t);var e=new x2;e=Le(e,0,2,t=g_(this,t)),Ku(this,e=ns(t=Yu(qu(new ju,this.D),2),5,Pl,e))}close(){var t=this.m;typeof t.close=="function"?t.close():t.flush()}};M_=class{constructor(t,e){this.i=!0,this.l=t,this.h=null,this.j=0,this.o=typeof this.l._addIntToInputStream=="function",e!==void 0?this.l.canvas=e:Vd()?this.l.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.l.canvas=document.createElement("canvas"))}async initializeGraph(t){var e=await(await fetch(t)).arrayBuffer();t=!(t.endsWith(".pbtxt")||t.endsWith(".textproto")),this.setGraph(new Uint8Array(e),t)}setGraphFromString(t){this.setGraph(new TextEncoder().encode(t),!1)}setGraph(t,e){var n=t.length,i=this.l._malloc(n);this.l.HEAPU8.set(t,i),e?this.l._changeBinaryGraph(n,i):this.l._changeTextGraph(n,i),this.l._free(i)}configureAudio(t,e,n,i,s){this.l._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Re(this,i||"input_audio",r=>{Re(this,s=s||"audio_header",a=>{this.l._configureAudio(r,a,t,e??0,n)})})}setAutoResizeCanvas(t){this.i=t}setAutoRenderToScreen(t){this.l._setAutoRenderToScreen(t)}setGpuBufferVerticalFlip(t){this.l.gpuOriginForWebTexturesIsBottomLeft=t}ga(t){Ti(this,"__graph_config__",e=>{t(e)}),Re(this,"__graph_config__",e=>{this.l._getGraphConfig(e,void 0)}),delete this.l.simpleListeners.__graph_config__}attachErrorListener(t){this.l.errorListener=t}attachEmptyPacketListener(t,e){this.l.emptyPacketListeners=this.l.emptyPacketListeners||{},this.l.emptyPacketListeners[t]=e}addAudioToStream(t,e,n){this.addAudioToStreamWithShape(t,0,0,e,n)}addAudioToStreamWithShape(t,e,n,i,s){var r=4*t.length;this.j!==r&&(this.h&&this.l._free(this.h),this.h=this.l._malloc(r),this.j=r),this.l.HEAPF32.set(t,this.h/4),Re(this,i,a=>{this.l._addAudioToInputStream(this.h,e,n,a,s)})}addGpuBufferToStream(t,e,n){Re(this,e,i=>{var[s,r]=S_(this,t,i);this.l._addBoundTextureToStream(i,s,r,n)})}addBoolToStream(t,e,n){Re(this,e,i=>{this.l._addBoolToInputStream(t,i,n)})}addDoubleToStream(t,e,n){Re(this,e,i=>{this.l._addDoubleToInputStream(t,i,n)})}addFloatToStream(t,e,n){Re(this,e,i=>{this.l._addFloatToInputStream(t,i,n)})}addIntToStream(t,e,n){Re(this,e,i=>{this.l._addIntToInputStream(t,i,n)})}addUintToStream(t,e,n){Re(this,e,i=>{this.l._addUintToInputStream(t,i,n)})}addStringToStream(t,e,n){Re(this,e,i=>{Re(this,t,s=>{this.l._addStringToInputStream(s,i,n)})})}addStringRecordToStream(t,e,n){Re(this,e,i=>{qm(this,Object.keys(t),s=>{qm(this,Object.values(t),r=>{this.l._addFlatHashMapToInputStream(s,r,Object.keys(t).length,i,n)})})})}addProtoToStream(t,e,n,i){Re(this,n,s=>{Re(this,e,r=>{var a=this.l._malloc(t.length);this.l.HEAPU8.set(t,a),this.l._addProtoToInputStream(a,t.length,r,s,i),this.l._free(a)})})}addEmptyPacketToStream(t,e){Re(this,t,n=>{this.l._addEmptyPacketToInputStream(n,e)})}addBoolVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateBoolVector(t.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(let r of t)this.l._addBoolVectorEntry(s,r);this.l._addBoolVectorToInputStream(s,i,n)})}addDoubleVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateDoubleVector(t.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(let r of t)this.l._addDoubleVectorEntry(s,r);this.l._addDoubleVectorToInputStream(s,i,n)})}addFloatVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateFloatVector(t.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(let r of t)this.l._addFloatVectorEntry(s,r);this.l._addFloatVectorToInputStream(s,i,n)})}addIntVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateIntVector(t.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(let r of t)this.l._addIntVectorEntry(s,r);this.l._addIntVectorToInputStream(s,i,n)})}addUintVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateUintVector(t.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(let r of t)this.l._addUintVectorEntry(s,r);this.l._addUintVectorToInputStream(s,i,n)})}addStringVectorToStream(t,e,n){Re(this,e,i=>{var s=this.l._allocateStringVector(t.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(let r of t)Re(this,r,a=>{this.l._addStringVectorEntry(s,a)});this.l._addStringVectorToInputStream(s,i,n)})}addBoolToInputSidePacket(t,e){Re(this,e,n=>{this.l._addBoolToInputSidePacket(t,n)})}addDoubleToInputSidePacket(t,e){Re(this,e,n=>{this.l._addDoubleToInputSidePacket(t,n)})}addFloatToInputSidePacket(t,e){Re(this,e,n=>{this.l._addFloatToInputSidePacket(t,n)})}addIntToInputSidePacket(t,e){Re(this,e,n=>{this.l._addIntToInputSidePacket(t,n)})}addUintToInputSidePacket(t,e){Re(this,e,n=>{this.l._addUintToInputSidePacket(t,n)})}addStringToInputSidePacket(t,e){Re(this,e,n=>{Re(this,t,i=>{this.l._addStringToInputSidePacket(i,n)})})}addProtoToInputSidePacket(t,e,n){Re(this,n,i=>{Re(this,e,s=>{var r=this.l._malloc(t.length);this.l.HEAPU8.set(t,r),this.l._addProtoToInputSidePacket(r,t.length,s,i),this.l._free(r)})})}addBoolVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateBoolVector(t.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(let s of t)this.l._addBoolVectorEntry(i,s);this.l._addBoolVectorToInputSidePacket(i,n)})}addDoubleVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateDoubleVector(t.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(let s of t)this.l._addDoubleVectorEntry(i,s);this.l._addDoubleVectorToInputSidePacket(i,n)})}addFloatVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateFloatVector(t.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(let s of t)this.l._addFloatVectorEntry(i,s);this.l._addFloatVectorToInputSidePacket(i,n)})}addIntVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateIntVector(t.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(let s of t)this.l._addIntVectorEntry(i,s);this.l._addIntVectorToInputSidePacket(i,n)})}addUintVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateUintVector(t.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(let s of t)this.l._addUintVectorEntry(i,s);this.l._addUintVectorToInputSidePacket(i,n)})}addStringVectorToInputSidePacket(t,e){Re(this,e,n=>{var i=this.l._allocateStringVector(t.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(let s of t)Re(this,s,r=>{this.l._addStringVectorEntry(i,r)});this.l._addStringVectorToInputSidePacket(i,n)})}attachBoolListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachBoolListener(n)})}attachBoolVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachBoolVectorListener(n)})}attachIntListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachIntListener(n)})}attachIntVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachIntVectorListener(n)})}attachUintListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachUintListener(n)})}attachUintVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachUintVectorListener(n)})}attachDoubleListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachDoubleListener(n)})}attachDoubleVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachDoubleVectorListener(n)})}attachFloatListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachFloatListener(n)})}attachFloatVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachFloatVectorListener(n)})}attachStringListener(t,e){Ti(this,t,e),Re(this,t,n=>{this.l._attachStringListener(n)})}attachStringVectorListener(t,e){ws(this,t,e),Re(this,t,n=>{this.l._attachStringVectorListener(n)})}attachProtoListener(t,e,n){Ti(this,t,e),Re(this,t,i=>{this.l._attachProtoListener(i,n||!1)})}attachProtoVectorListener(t,e,n){ws(this,t,e),Re(this,t,i=>{this.l._attachProtoVectorListener(i,n||!1)})}attachAudioListener(t,e,n){this.l._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),Ti(this,t,(i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),e(i,s)}),Re(this,t,i=>{this.l._attachAudioListener(i,n||!1)})}finishProcessing(){this.l._waitUntilIdle()}closeGraph(){this.l._closeGraph(),this.l.simpleListeners=void 0,this.l.emptyPacketListeners=void 0}},b_=async(t,e,n,i,s)=>{if(e&&await $m(e),!self.ModuleFactory)throw Error("ModuleFactory not set.");var r,a=!1,o=!1;try{let h=self.ModuleFactory.wasmHash;if(n&&(await $m(n),!self.ModuleFactory))throw Error("ModuleFactory not set.");let u=self.ModuleFactory;var l=self.Module;if(o=!0,self.ModuleFactory=void 0,a=!0,s&&s.crossOriginStorage!==void 0&&s.crossOriginStorage!==!1&&!s.instantiateWasm&&!l?.instantiateWasm){let f=s,_=typeof f.locateFile=="function"?x=>f.locateFile(x):void 0;(r=await(async function(x){var m=x.scope===!1?void 0:x.scope;if(m!==void 0&&v_()){if(x.wasmHash){var p=(function(A,S){var g=A?.split(/[?#]/)[0],b=g?.slice(g.lastIndexOf("/")+1),D=b&&/\.m?js$/.test(b)?b.replace(/\.m?js$/,".wasm"):"module.wasm";return S?S(D):A&&g!==void 0?(A=A.slice(g.length),b&&/\.m?js$/.test(b)?`${g.replace(/\.m?js$/,".wasm")}${A}`:`${g.slice(0,g.lastIndexOf("/")+1)}${D}${A}`):D})(x.La,x.locateFile);x=await x_(p,x.wasmHash,m,"Failed to fetch Wasm binary:");var M,C=await WebAssembly.compile(y_(x)),w=!1;return(x=new Promise((A,S)=>{M=S})).catch(()=>{}),{instantiateWasm:(A,S)=>{var g=C;return w||!g||(async()=>{try{let b=await WebAssembly.instantiate(g,A);w||S(b,g)}catch(b){w||M?.(b)}finally{C=M=void 0}})(),{}},Ea:x,cancel(){w=!0,C=M=void 0}}}console.warn("crossOriginStorage is enabled for Wasm fileset, but the Wasm loader script does not carry an embedded wasmHash. Loading Wasm without Cross-Origin Storage.")}})({scope:s.crossOriginStorage,wasmHash:h,La:e?.toString(),locateFile:_}))&&(s={...f,..._?{locateFile:_}:{},instantiateWasm:r.instantiateWasm})}l&&s&&(l.locateFile=s.locateFile,s.mainScriptUrlOrBlob&&(l.mainScriptUrlOrBlob=s.mainScriptUrlOrBlob),s.instantiateWasm&&(l.instantiateWasm=s.instantiateWasm));let d=u(l??s);var c=r?await Promise.race([d,r.Ea]):await d}finally{r?.cancel(),a||(self.ModuleFactory=void 0),(!o||l!==void 0&&self.Module===l)&&(self.Module=void 0)}return new t(c,i)};P2=w_(E_(M_)),I2=class extends P2{};Dl=class{constructor(t){this.h=t,this.K=[],this.H=0,this.h.setAutoRenderToScreen(!1)}v(t,e=!0,n=!1,i=!1){if(t.baseOptions?.modelAssetBuffer&&t.baseOptions?.modelAssetPath)throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");var s=t.baseOptions?(function(r){var a=r.crossOriginStorage===!1?void 0:r.crossOriginStorage;if(r.modelAssetSha256!==void 0){if(typeof r.modelAssetSha256!="string"||r.modelAssetSha256.length===0)throw Error("baseOptions.modelAssetSha256 must be a non-empty string.");var o=r.modelAssetSha256.toLowerCase()}var l=!!r.modelAssetPath;if(r=!!r.modelAssetBuffer,o!==void 0&&!l)throw Error("baseOptions.modelAssetSha256 can only be set together with baseOptions.modelAssetPath.");if(a!==void 0){if(r)throw Error("baseOptions.crossOriginStorage cannot be used with baseOptions.modelAssetBuffer.");if(!l)throw Error("baseOptions.crossOriginStorage requires baseOptions.modelAssetPath and baseOptions.modelAssetSha256.");if(o===void 0)throw Error("baseOptions.crossOriginStorage with baseOptions.modelAssetPath requires baseOptions.modelAssetSha256.")}return{wa:o,scope:a}})(t.baseOptions):{};if(e){let r=t.baseOptions||{};if(!(ct(this.baseOptions,Rl,1)?.h()||ct(this.baseOptions,Rl,1)?.i()||t.baseOptions?.modelAssetBuffer||t.baseOptions?.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");(function(o,l,c=!1){var h=ct(o.baseOptions,Cl,3);if(!h){var u=h=new Cl,d=new Am;ns(u,4,is,d)}"delegate"in l&&(l.delegate==="GPU"?(l=h,u=new Og,ns(l,2,is,u)):(l=h,u=new Am,ns(l,4,is,u))),c&&(c=h.i(),l=h.h()||c?.h()===!0,c=new kg,l?Le(c,0,9,l=new Fx):Le(c,0,8,l=new Nx),ns(h,6,is,c)),Le(o.baseOptions,0,3,h)})(this,r,i);let a=n?"model.litertlm":"model.dat";if(r.modelAssetPath)return s.scope!==void 0&&s.wa!==void 0?x_(r.modelAssetPath.toString(),s.wa,s.scope).then(o=>{il(this,o,a),this.o(),this.J()}):fetch(r.modelAssetPath.toString()).then(o=>{if(o.ok)return o.arrayBuffer();throw Error(`Failed to fetch model: ${r.modelAssetPath} (${o.status})`)}).then(o=>{il(this,new Uint8Array(o),a),this.o(),this.J()});if(r.modelAssetBuffer instanceof Uint8Array)n?il(this,r.modelAssetBuffer,a):Zu(this,r.modelAssetBuffer);else if(r.modelAssetBuffer)return(async function(o){for(var l=[],c=0;;){let{done:h,value:u}=await o.read();if(h)break;l.push(u),c+=u.length}if(l.length===0)return new Uint8Array(0);if(l.length===1)return l[0];o=new Uint8Array(c),c=0;for(let h of l)o.set(h,c),c+=h.length;return o})(r.modelAssetBuffer).then(o=>{n?il(this,o,a):Zu(this,o),this.o(),this.J()})}return this.o(),this.J(),Promise.resolve()}J(){}ga(){var t;if(this.h.ga(e=>{t=Ox(e)}),!t)throw Error("Failed to retrieve CalculatorGraphConfig");return t}setGraph(t,e){this.h.attachErrorListener((n,i)=>{this.K.push(Error(i))}),this.h.Ha(),this.h.setGraph(t,e),this.j?.ja(),this.F=void 0,this.H=0,Ym(this)}finishProcessing(t){this.h.finishProcessing(),Ym(this),this.j&&t!==void 0&&this.j.ma(t)}close(){this.F=void 0,this.j?.ia(),this.j?.close(),this.h.closeGraph()}};Dl.prototype.close=Dl.prototype.close;D2=["shader-f16","subgroups"],N2=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxComputeWorkgroupStorageSize","maxTextureDimension2D"];Ju=class{constructor(e,n,i,s){this.h=e,this.j=n,this.o=i,this.i=s}bind(){this.h.bindVertexArray(this.j)}close(){this.h.deleteVertexArray(this.j),this.h.deleteBuffer(this.o),this.h.deleteBuffer(this.i)}};mr=class{A(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}o(){var t=this.h;if(this.j=xn(t.createProgram(),"Failed to create WebGL program"),this.U=jm(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,t.VERTEX_SHADER),this.R=jm(this,this.A(),t.FRAGMENT_SHADER),t.linkProgram(this.j),!t.getProgramParameter(this.j,t.LINK_STATUS))throw Error(`Error during program linking: ${t.getProgramInfoLog(this.j)}`);this.K=t.getAttribLocation(this.j,"aVertex"),this.J=t.getAttribLocation(this.j,"aTex")}H(){}i(){}close(){if(this.j){let t=this.h;t.deleteProgram(this.j),t.deleteShader(this.U),t.deleteShader(this.R)}this.D&&this.h.deleteFramebuffer(this.D),this.F&&this.F.close(),this.m&&this.m.close()}},U2=class extends mr{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.u=As(this,t,t.LINEAR),t.activeTexture(t.TEXTURE2),this.v=As(this,t,t.NEAREST)}o(){super.o();var t=this.h;this.I=xn(t.getUniformLocation(this.j,"backgroundTexture"),"Uniform location"),this.M=xn(t.getUniformLocation(this.j,"colorMappingTexture"),"Uniform location"),this.L=xn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.L,0),t.uniform1i(this.I,1),t.uniform1i(this.M,2)}close(){this.u&&this.h.deleteTexture(this.u),this.v&&this.h.deleteTexture(this.v),super.close()}},O2=class extends mr{A(){return`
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
 `}H(){var t=this.h;t.activeTexture(t.TEXTURE1),this.v=As(this,t),t.activeTexture(t.TEXTURE2),this.u=As(this,t)}o(){super.o();var t=this.h;this.L=xn(t.getUniformLocation(this.j,"defaultTexture"),"Uniform location"),this.I=xn(t.getUniformLocation(this.j,"overlayTexture"),"Uniform location"),this.G=xn(t.getUniformLocation(this.j,"maskTexture"),"Uniform location")}i(){super.i();var t=this.h;t.uniform1i(this.G,0),t.uniform1i(this.L,1),t.uniform1i(this.I,2)}close(){this.v&&this.h.deleteTexture(this.v),this.u&&this.h.deleteTexture(this.u),super.close()}};Gt=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.m=n,this.canvas=i,this.o=s,this.width=r,this.height=a,this.m&&--Zm===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}J(){return!!es(this,0)}H(){return!!es(this,1)}D(){return!!es(this,2)}A(){return(e=es(t=this,0))||(e=Qu(t),e=new Uint8Array(e.map(n=>Math.round(255*n))),t.h.push(e)),e;var t,e}u(){return Qu(this)}j(){return A_(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof Uint8Array)n=new Uint8Array(e);else if(e instanceof Float32Array)n=new Float32Array(e);else{if(!(e instanceof WebGLTexture))throw Error(`Type is not supported: ${e}`);{let i=Xr(this),s=Yd(this);i.activeTexture(i.TEXTURE1),n=As(s,i,this.v?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);let r=T_(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),ic(s,i,n),ao(s,i,!1,()=>{C_(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),ed(this)}),qd(s),ed(this)}}t.push(n)}return new Gt(t,this.v,this.D(),this.canvas,this.o,this.width,this.height)}close(){this.m&&Xr(this).deleteTexture(es(this,2)),Zm=-1}};Gt.prototype.close=Gt.prototype.close,Gt.prototype.clone=Gt.prototype.F,Gt.prototype.getAsWebGLTexture=Gt.prototype.j,Gt.prototype.getAsFloat32Array=Gt.prototype.u,Gt.prototype.getAsUint8Array=Gt.prototype.A,Gt.prototype.hasWebGLTexture=Gt.prototype.D,Gt.prototype.hasFloat32Array=Gt.prototype.H,Gt.prototype.hasUint8Array=Gt.prototype.J;Zm=250,B2={color:"white",lineWidth:4,radius:6};En=class{constructor(t,e){typeof CanvasRenderingContext2D<"u"&&t instanceof CanvasRenderingContext2D||t instanceof OffscreenCanvasRenderingContext2D?(this.i=t,this.v=e):this.v=t}A(t,e){if(t){var n=ka(this);e=Ru(e),n.save();var i=n.canvas,s=0;for(let r of t)n.fillStyle=Zi(e.fillColor,{index:s,from:r}),n.strokeStyle=Zi(e.color,{index:s,from:r}),n.lineWidth=Zi(e.lineWidth,{index:s,from:r}),(t=new Path2D).arc(r.x*i.width,r.y*i.height,Zi(e.radius,{index:s,from:r}),0,2*Math.PI),n.fill(t),n.stroke(t),++s;n.restore()}}u(t,e,n){if(t&&e){var i=ka(this);n=Ru(n),i.save();var s=i.canvas,r=0;for(let a of e){i.beginPath(),e=t[a.start];let o=t[a.end];e&&o&&(i.strokeStyle=Zi(n.color,{index:r,from:e,to:o}),i.lineWidth=Zi(n.lineWidth,{index:r,from:e,to:o}),i.moveTo(e.x*s.width,e.y*s.height),i.lineTo(o.x*s.width,o.y*s.height)),++r,i.stroke()}i.restore()}}D(t,e){var n=ka(this);e=Ru(e),n.save(),n.beginPath(),n.lineWidth=Zi(e.lineWidth,{}),n.strokeStyle=Zi(e.color,{}),n.fillStyle=Zi(e.fillColor,{}),n.moveTo(t.originX,t.originY),n.lineTo(t.originX+t.width,t.originY),n.lineTo(t.originX+t.width,t.originY+t.height),n.lineTo(t.originX,t.originY+t.height),n.lineTo(t.originX,t.originY),n.stroke(),n.fill(),n.restore()}m(t,e,n=[0,0,0,255]){this.i?(function(i,s,r,a){var o=Za(i);Qm(i,s,l=>{e0(i,l,r,a),(l=ka(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,n,e):e0(this,t.j(),n,e)}F(t,e,n){this.i?(function(i,s,r,a){var o=Za(i);Qm(i,s,l=>{t0(i,l,r,a),(l=ka(i)).drawImage(o.canvas,0,0,l.canvas.width,l.canvas.height)})})(this,t,e,n):t0(this,t.j(),e,n)}close(){this.h?.close(),this.h=void 0,this.j?.close(),this.j=void 0,this.o?.close(),this.o=void 0}};En.prototype.close=En.prototype.close,En.prototype.drawConfidenceMask=En.prototype.F,En.prototype.drawCategoryMask=En.prototype.m,En.prototype.drawBoundingBox=En.prototype.D,En.prototype.drawConnectors=En.prototype.u,En.prototype.drawLandmarks=En.prototype.A,En.lerp=function(t,e,n,i,s){return Jm(i*(1-(t-e)/(n-e))+s*(1-(n-t)/(n-e)),i,s)},En.clamp=Jm;an=class{constructor(t,e,n,i,s,r,a){this.h=t,this.v=e,this.o=n,this.canvas=i,this.i=s,this.width=r,this.height=a,(this.v||this.o)&&--i0===0&&console.error("You seem to be creating MPImage instances without invoking .close(). This leaks resources.")}J(){return!!Ci(this,0)}m(){return!!Ci(this,1)}D(){return!!Ci(this,2)}H(){return R_(this)}A(){var t=Ci(this,1);return t||(dl(this),fl(this),t=n0(this),Ha(this),this.h.push(t),this.v=!0),t}u(){return dl(this)}F(){var t=[];for(let e of this.h){let n;if(e instanceof ImageData)n=new ImageData(e.data,this.width,this.height);else if(e instanceof WebGLTexture){let i=$r(this),s=sc(this);i.activeTexture(i.TEXTURE1),n=As(s,i),i.bindTexture(i.TEXTURE_2D,n),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,this.width,this.height,0,i.RGBA,i.UNSIGNED_BYTE,null),i.bindTexture(i.TEXTURE_2D,null),ic(s,i,n),ao(s,i,!1,()=>{fl(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),Ha(this)}),qd(s),Ha(this)}else{if(!(e instanceof ImageBitmap))throw Error(`Type is not supported: ${e}`);dl(this),fl(this),n=n0(this),Ha(this)}t.push(n)}return new an(t,this.m(),this.D(),this.canvas,this.i,this.width,this.height)}close(){this.v&&Ci(this,1).close(),this.o&&$r(this).deleteTexture(Ci(this,2)),i0=-1}};an.prototype.close=an.prototype.close,an.prototype.clone=an.prototype.F,an.prototype.getAsWebGLTexture=an.prototype.u,an.prototype.getAsImageBitmap=an.prototype.A,an.prototype.getAsImageData=an.prototype.H,an.prototype.hasWebGLTexture=an.prototype.D,an.prototype.hasImageBitmap=an.prototype.m,an.prototype.hasImageData=an.prototype.J;i0=250;k2=E_((s0=w_(M_),class extends s0{get qa(){return this.l}Ba(t,e,n){Re(this,e,i=>{var[s,r]=S_(this,t,i);this.qa._addBoundTextureAsImageToStream(i,s,r,n)})}sa(t,e){Ti(this,t,e),Re(this,t,n=>{this.qa._attachImageListener(n)})}ta(t,e){ws(this,t,e),Re(this,t,n=>{this.qa._attachImageVectorListener(n)})}})),Ni=class extends k2{};ei=class extends Dl{constructor(t,e,n,i){super(t),this.h=t,this.za=e,this.ca=n,this.Aa=i,this.U=new mr,this.L=!1}v(t,e=!0,n=!1,i=!1){if("runningMode"in t&&(this.L=!!t.runningMode&&t.runningMode!=="IMAGE",He(this.baseOptions,2,ml(this.L))),t.canvas!==void 0&&this.h.l.canvas!==t.canvas)throw Error("You must create a new task to reset the canvas.");return super.v(t,e,n,i)}close(){this.U.close(),super.close()}};ei.prototype.close=ei.prototype.close;jn=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect_in",!1),this.m={detections:[]},Le(t=this.i=new nc,0,1,e=new Ft),Pe(this.i,2,.5),Pe(this.i,3,.3)}D(){return"FaceDetector"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"minDetectionConfidence"in t&&Pe(this.i,2,t.minDetectionConfidence??.5),"minSuppressionThreshold"in t&&Pe(this.i,3,t.minSuppressionThreshold??.3),this.v(t)}u(t,e){return this.m={detections:[]},Bi(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},ki(this,t,n,e),this.m}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect_in"),ft(t,"detections");var e=new di;ls(e,Qx,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect_in"),lt(n,"DETECTIONS:detections"),n.C(e),fi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=qg(r),this.m.detections.push(p_(i));Ce(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};jn.prototype.detectForVideo=jn.prototype.A,jn.prototype.detect=jn.prototype.u,jn.prototype.setOptions=jn.prototype.C,jn.createFromModelPath=function(t,e){return Oi(jn,t,e)},jn.createFromModelBuffer=function(t,e){return Ui(jn,t,e)},jn.createFromOptions=function(t,e){return Fi(jn,t,e)};Kd=pi([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Zd=pi([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Jd=pi([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),I_=pi([474,475],[475,476],[476,477],[477,474]),Qd=pi([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),ef=pi([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),L_=pi([469,470],[470,471],[471,472],[472,469]),tf=pi([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),D_=[...Kd,...Zd,...Jd,...Qd,...ef,...tf],N_=pi([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);st=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!1),this.m={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Le(t=this.i=new Jg,0,1,e=new Ft),this.A=new Zg,Le(this.i,0,3,this.A),this.u=new nc,Le(this.i,0,2,this.u),ui(this.u,4,1),Pe(this.u,2,.5),Pe(this.A,2,.5),Pe(this.i,4,.5)}D(){return"FaceLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numFaces"in t&&ui(this.u,4,t.numFaces??1),"minFaceDetectionConfidence"in t&&Pe(this.u,2,t.minFaceDetectionConfidence??.5),"minTrackingConfidence"in t&&Pe(this.i,4,t.minTrackingConfidence??.5),"minFacePresenceConfidence"in t&&Pe(this.A,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in t&&(this.outputFacialTransformationMatrixes=!!t.outputFacialTransformationMatrixes),this.v(t)}G(t,e){return r0(this),Bi(this,t,e),this.m}I(t,e,n){return r0(this),ki(this,t,n,e),this.m}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect"),ft(t,"face_landmarks");var e=new di;ls(e,t2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"NORM_LANDMARKS:face_landmarks"),n.C(e),fi(t,n),this.h.attachProtoVectorListener("face_landmarks",(i,s)=>{for(let r of i)i=so(r),this.m.faceLandmarks.push(ro(i));Ce(this,s)}),this.h.attachEmptyPacketListener("face_landmarks",i=>{Ce(this,i)}),this.outputFaceBlendshapes&&(ft(t,"blendshapes"),lt(n,"BLENDSHAPES:blendshapes"),this.h.attachProtoVectorListener("blendshapes",(i,s)=>{if(this.outputFaceBlendshapes)for(let r of i)i=tc(r),this.m.faceBlendshapes.push(zd(i.h()??[]));Ce(this,s)}),this.h.attachEmptyPacketListener("blendshapes",i=>{Ce(this,i)})),this.outputFacialTransformationMatrixes&&(ft(t,"face_geometry"),lt(n,"FACE_GEOMETRY:face_geometry"),this.h.attachProtoVectorListener("face_geometry",(i,s)=>{if(this.outputFacialTransformationMatrixes)for(let r of i)(i=ct(i=e2(r),Hx,2))&&this.m.facialTransformationMatrixes.push({rows:Jn(i,1)??0??0,columns:Jn(i,2)??0??0,data:Ks(i,3,Nn).slice()??[]});Ce(this,s)}),this.h.attachEmptyPacketListener("face_geometry",i=>{Ce(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};st.prototype.detectForVideo=st.prototype.I,st.prototype.detect=st.prototype.G,st.prototype.setOptions=st.prototype.C,st.createFromModelPath=function(t,e){return Oi(st,t,e)},st.createFromModelBuffer=function(t,e){return Ui(st,t,e)},st.createFromOptions=function(t,e){return Fi(st,t,e)},st.FACE_LANDMARKS_LIPS=Kd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LIPS",st.FACE_LANDMARKS_LIPS),st.FACE_LANDMARKS_LEFT_EYE=Zd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYE",st.FACE_LANDMARKS_LEFT_EYE),st.FACE_LANDMARKS_LEFT_EYEBROW=Jd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",st.FACE_LANDMARKS_LEFT_EYEBROW),st.FACE_LANDMARKS_LEFT_IRIS=I_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_LEFT_IRIS",st.FACE_LANDMARKS_LEFT_IRIS),st.FACE_LANDMARKS_RIGHT_EYE=Qd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYE",st.FACE_LANDMARKS_RIGHT_EYE),st.FACE_LANDMARKS_RIGHT_EYEBROW=ef,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",st.FACE_LANDMARKS_RIGHT_EYEBROW),st.FACE_LANDMARKS_RIGHT_IRIS=L_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_RIGHT_IRIS",st.FACE_LANDMARKS_RIGHT_IRIS),st.FACE_LANDMARKS_FACE_OVAL=tf,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_FACE_OVAL",st.FACE_LANDMARKS_FACE_OVAL),st.FACE_LANDMARKS_CONTOURS=D_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_CONTOURS",st.FACE_LANDMARKS_CONTOURS),st.FACE_LANDMARKS_TESSELATION=N_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$face_landmarker$face_landmarker.FaceLandmarker.FACE_LANDMARKS_TESSELATION",st.FACE_LANDMARKS_TESSELATION);nf=pi([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);An=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Le(t=this.m=new t_,0,1,e=new Ft),this.A=new Bd,Le(this.m,0,2,this.A),this.G=new Od,Le(this.A,0,3,this.G),this.u=new e_,Le(this.A,0,2,this.u),this.i=new n2,Le(this.m,0,3,this.i),ui(this.u,3,1),Pe(this.u,2,.5),Pe(this.A,4,.5),Pe(this.G,2,.5)}D(){return"GestureRecognizer"}get baseOptions(){return ct(this.m,Ft,1)}set baseOptions(t){Le(this.m,0,1,t)}C(t){if("numHands"in t&&ui(this.u,3,t.numHands??1),"minHandDetectionConfidence"in t&&Pe(this.u,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Pe(this.A,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Pe(this.G,2,t.minHandPresenceConfidence??.5),t.cannedGesturesClassifierOptions){var e=new Pr,n=e,i=Xu(t.cannedGesturesClassifierOptions,ct(this.i,Pr,3)?.i());Le(n,0,2,i),Le(this.i,0,3,e)}else"cannedGesturesClassifierOptions"in t&&ct(this.i,Pr,3)?.h();return t.customGesturesClassifierOptions?(Le(n=e=new Pr,0,2,i=Xu(t.customGesturesClassifierOptions,ct(this.i,Pr,4)?.i())),Le(this.i,0,4,e)):"customGesturesClassifierOptions"in t&&ct(this.i,Pr,4)?.h(),this.v(t)}I(t,e){return a0(this),Bi(this,t,e),o0(this)}M(t,e,n){return a0(this),ki(this,t,n,e),o0(this)}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect"),ft(t,"hand_gestures"),ft(t,"hand_landmarks"),ft(t,"world_hand_landmarks"),ft(t,"handedness");var e=new di;ls(e,i2,this.m);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"HAND_GESTURES:hand_gestures"),lt(n,"LANDMARKS:hand_landmarks"),lt(n,"WORLD_LANDMARKS:world_hand_landmarks"),lt(n,"HANDEDNESS:handedness"),n.C(e),fi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=so(r),this.landmarks.push(ro(i));Ce(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Fr(r),this.worldLandmarks.push(Ur(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("hand_gestures",(i,s)=>{this.gestures.push(...l0(i,!1)),Ce(this,s)}),this.h.attachEmptyPacketListener("hand_gestures",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{this.handedness.push(...l0(i)),Ce(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};An.prototype.recognizeForVideo=An.prototype.M,An.prototype.recognize=An.prototype.I,An.prototype.setOptions=An.prototype.C,An.createFromModelPath=function(t,e){return Oi(An,t,e)},An.createFromModelBuffer=function(t,e){return Ui(An,t,e)},An.createFromOptions=function(t,e){return Fi(An,t,e)},An.HAND_CONNECTIONS=nf,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$gesture_recognizer$gesture_recognizer.GestureRecognizer.HAND_CONNECTIONS",An.HAND_CONNECTIONS);dn=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Le(t=this.i=new Bd,0,1,e=new Ft),this.u=new Od,Le(this.i,0,3,this.u),this.m=new e_,Le(this.i,0,2,this.m),ui(this.m,3,1),Pe(this.m,2,.5),Pe(this.u,2,.5),Pe(this.i,4,.5)}D(){return"HandLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numHands"in t&&ui(this.m,3,t.numHands??1),"minHandDetectionConfidence"in t&&Pe(this.m,2,t.minHandDetectionConfidence??.5),"minTrackingConfidence"in t&&Pe(this.i,4,t.minTrackingConfidence??.5),"minHandPresenceConfidence"in t&&Pe(this.u,2,t.minHandPresenceConfidence??.5),this.v(t)}A(t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Bi(this,t,e),c0(this)}G(t,e,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ki(this,t,n,e),c0(this)}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect"),ft(t,"hand_landmarks"),ft(t,"world_hand_landmarks"),ft(t,"handedness");var e=new di;ls(e,s2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"LANDMARKS:hand_landmarks"),lt(n,"WORLD_LANDMARKS:world_hand_landmarks"),lt(n,"HANDEDNESS:handedness"),n.C(e),fi(t,n),this.h.attachProtoVectorListener("hand_landmarks",(i,s)=>{for(let r of i)i=so(r),this.landmarks.push(ro(i));Ce(this,s)}),this.h.attachEmptyPacketListener("hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("world_hand_landmarks",(i,s)=>{for(let r of i)i=Fr(r),this.worldLandmarks.push(Ur(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_hand_landmarks",i=>{Ce(this,i)}),this.h.attachProtoVectorListener("handedness",(i,s)=>{var r=this.handedness,a=r.push,o=[];for(let l of i){i=tc(l);let c=[];for(let h of i.h())c.push({score:vn(h,2)??0,index:Jn(h,1)??0??-1,categoryName:on(At(h,3))??""??"",displayName:on(At(h,4))??""??""});o.push(c)}a.call(r,...o),Ce(this,s)}),this.h.attachEmptyPacketListener("handedness",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};dn.prototype.detectForVideo=dn.prototype.G,dn.prototype.detect=dn.prototype.A,dn.prototype.setOptions=dn.prototype.C,dn.createFromModelPath=function(t,e){return Oi(dn,t,e)},dn.createFromModelBuffer=function(t,e){return Ui(dn,t,e)},dn.createFromOptions=function(t,e){return Fi(dn,t,e)},dn.HAND_CONNECTIONS=nf,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$hand_landmarker$hand_landmarker.HandLandmarker.HAND_CONNECTIONS",dn.HAND_CONNECTIONS);F_=pi([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);nt=class extends ei{constructor(t,e){super(new Ni(t,e),"input_frames_image",null,!1),this.i={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Le(t=this.m=new a_,0,1,e=new Ft),this.M=new Od,Le(this.m,0,2,this.M),this.ya=new r2,Le(this.m,0,3,this.ya),this.u=new nc,Le(this.m,0,4,this.u),this.I=new Zg,Le(this.m,0,5,this.I),this.A=new s_,Le(this.m,0,6,this.A),this.R=new r_,Le(this.m,0,7,this.R),Pe(this.u,2,.5),Pe(this.u,3,.3),Pe(this.I,2,.5),Pe(this.A,2,.5),Pe(this.A,3,.3),Pe(this.R,2,.5),Pe(this.M,2,.5)}D(){return"HolisticLandmarker"}get baseOptions(){return ct(this.m,Ft,1)}set baseOptions(t){Le(this.m,0,1,t)}C(t){return"minFaceDetectionConfidence"in t&&Pe(this.u,2,t.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in t&&Pe(this.u,3,t.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in t&&Pe(this.I,2,t.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in t&&(this.outputFaceBlendshapes=!!t.outputFaceBlendshapes),"minPoseDetectionConfidence"in t&&Pe(this.A,2,t.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in t&&Pe(this.A,3,t.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in t&&Pe(this.R,2,t.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in t&&(this.outputPoseSegmentationMasks=!!t.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in t&&Pe(this.M,2,t.minHandLandmarksConfidence??.5),this.v(t)}ea(t,e,n){var i=typeof e!="function"?e:{};return this.G=typeof e=="function"?e:n,h0(this),Bi(this,t,i),u0(this)}xa(t,e,n,i){var s=typeof n!="function"?n:{};return this.G=typeof n=="function"?n:i,h0(this),ki(this,t,s,e),u0(this)}o(){var t=new ni;Ht(t,"input_frames_image"),ft(t,"pose_landmarks"),ft(t,"pose_world_landmarks"),ft(t,"face_landmarks"),ft(t,"left_hand_landmarks"),ft(t,"left_hand_world_landmarks"),ft(t,"right_hand_landmarks"),ft(t,"right_hand_world_landmarks");var e=new di,n=new Mm;Qn(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))He(s,2,Vl(r,0,ja));else{if(!(typeof r=="string"||r instanceof Ri||id(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Dr(s,2,Ol(r,!1),sr())}})(n,this.m.h());var i=new Fn;Qn(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),yl(i,8,Mm,n),Nt(i,"IMAGE:input_frames_image"),lt(i,"POSE_LANDMARKS:pose_landmarks"),lt(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),lt(i,"FACE_LANDMARKS:face_landmarks"),lt(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),lt(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),lt(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),lt(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.C(e),fi(t,i),Wd(this,t),this.h.attachProtoListener("pose_landmarks",(s,r)=>{rl(s,this.i.poseLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("pose_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("pose_world_landmarks",(s,r)=>{var a=this.i.poseWorldLandmarks;s=Fr(s),a.push(Ur(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("pose_world_landmarks",s=>{Ce(this,s)}),this.outputPoseSegmentationMasks&&(lt(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Ll(this,"pose_segmentation_mask"),this.h.sa("pose_segmentation_mask",(s,r)=>{this.i.poseSegmentationMasks=[Nl(this,s,!0,!this.G)],Ce(this,r)}),this.h.attachEmptyPacketListener("pose_segmentation_mask",s=>{this.i.poseSegmentationMasks=[],Ce(this,s)})),this.h.attachProtoListener("face_landmarks",(s,r)=>{rl(s,this.i.faceLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("face_landmarks",s=>{Ce(this,s)}),this.outputFaceBlendshapes&&(ft(t,"extra_blendshapes"),lt(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.h.attachProtoListener("extra_blendshapes",(s,r)=>{var a=this.i.faceBlendshapes;this.outputFaceBlendshapes&&(s=tc(s),a.push(zd(s.h()??[]))),Ce(this,r)}),this.h.attachEmptyPacketListener("extra_blendshapes",s=>{Ce(this,s)})),this.h.attachProtoListener("left_hand_landmarks",(s,r)=>{rl(s,this.i.leftHandLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("left_hand_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("left_hand_world_landmarks",(s,r)=>{var a=this.i.leftHandWorldLandmarks;s=Fr(s),a.push(Ur(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("left_hand_world_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("right_hand_landmarks",(s,r)=>{rl(s,this.i.rightHandLandmarks),Ce(this,r)}),this.h.attachEmptyPacketListener("right_hand_landmarks",s=>{Ce(this,s)}),this.h.attachProtoListener("right_hand_world_landmarks",(s,r)=>{var a=this.i.rightHandWorldLandmarks;s=Fr(s),a.push(Ur(s)),Ce(this,r)}),this.h.attachEmptyPacketListener("right_hand_world_landmarks",s=>{Ce(this,s)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};nt.prototype.detectForVideo=nt.prototype.xa,nt.prototype.detect=nt.prototype.ea,nt.prototype.setOptions=nt.prototype.C,nt.createFromModelPath=function(t,e){return Oi(nt,t,e)},nt.createFromModelBuffer=function(t,e){return Ui(nt,t,e)},nt.createFromOptions=function(t,e){return Fi(nt,t,e)},nt.HAND_CONNECTIONS=nf,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.HAND_CONNECTIONS",nt.HAND_CONNECTIONS),nt.POSE_CONNECTIONS=F_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.POSE_CONNECTIONS",nt.POSE_CONNECTIONS),nt.FACE_LANDMARKS_LIPS=Kd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LIPS",nt.FACE_LANDMARKS_LIPS),nt.FACE_LANDMARKS_LEFT_EYE=Zd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYE",nt.FACE_LANDMARKS_LEFT_EYE),nt.FACE_LANDMARKS_LEFT_EYEBROW=Jd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_EYEBROW",nt.FACE_LANDMARKS_LEFT_EYEBROW),nt.FACE_LANDMARKS_LEFT_IRIS=I_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_LEFT_IRIS",nt.FACE_LANDMARKS_LEFT_IRIS),nt.FACE_LANDMARKS_RIGHT_EYE=Qd,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYE",nt.FACE_LANDMARKS_RIGHT_EYE),nt.FACE_LANDMARKS_RIGHT_EYEBROW=ef,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_EYEBROW",nt.FACE_LANDMARKS_RIGHT_EYEBROW),nt.FACE_LANDMARKS_RIGHT_IRIS=L_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_RIGHT_IRIS",nt.FACE_LANDMARKS_RIGHT_IRIS),nt.FACE_LANDMARKS_FACE_OVAL=tf,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_FACE_OVAL",nt.FACE_LANDMARKS_FACE_OVAL),nt.FACE_LANDMARKS_CONTOURS=D_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_CONTOURS",nt.FACE_LANDMARKS_CONTOURS),nt.FACE_LANDMARKS_TESSELATION=N_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$holistic_landmarker$holistic_landmarker.HolisticLandmarker.FACE_LANDMARKS_TESSELATION",nt.FACE_LANDMARKS_TESSELATION);Kn=class extends ei{constructor(t,e){super(new Ni(t,e),"input_image","norm_rect",!0),this.m={classifications:[]},Le(t=this.i=new o_,0,1,e=new Ft)}D(){return"ImageClassifier"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return Le(this.i,0,2,Xu(t,ct(this.i,Fd,2))),this.v(t)}u(t,e){return this.m={classifications:[]},Bi(this,t,e),this.m}A(t,e,n){return this.m={classifications:[]},ki(this,t,n,e),this.m}o(){var t=new ni;Ht(t,"input_image"),Ht(t,"norm_rect"),ft(t,"classifications");var e=new di;ls(e,a2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Nt(n,"IMAGE:input_image"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"CLASSIFICATIONS:classifications"),n.C(e),fi(t,n),this.h.attachProtoListener("classifications",(i,s)=>{this.m=_2($x(i)),Ce(this,s)}),this.h.attachEmptyPacketListener("classifications",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Kn.prototype.classifyForVideo=Kn.prototype.A,Kn.prototype.classify=Kn.prototype.u,Kn.prototype.setOptions=Kn.prototype.C,Kn.createFromModelPath=function(t,e){return Oi(Kn,t,e)},Kn.createFromModelBuffer=function(t,e){return Ui(Kn,t,e)},Kn.createFromOptions=function(t,e){return Fi(Kn,t,e)};Dn=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!0),this.i=new l_,this.embeddings={embeddings:[]},Le(t=this.i,0,1,e=new Ft)}D(){return"ImageEmbedder"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){var e=this.i,n=ct(this.i,Pm,2);return n=n?$0(n):new Pm,t.l2Normalize!==void 0?He(n,1,ml(t.l2Normalize)):"l2Normalize"in t&&He(n,1),t.quantize!==void 0?He(n,2,ml(t.quantize)):"quantize"in t&&He(n,2),Le(e,0,2,n),this.v(t)}m(t,e){return Bi(this,t,e),this.embeddings}u(t,e,n){return ki(this,t,n,e),this.embeddings}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect"),ft(t,"embeddings_out");var e=new di;ls(e,o2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"EMBEDDINGS:embeddings_out"),n.C(e),fi(t,n),this.h.attachProtoListener("embeddings_out",(i,s)=>{i=Kx(i),this.embeddings=(function(r){return{embeddings:fr(r,jx,1).map(a=>{var o={headIndex:Jn(a,3)??0??-1,headName:on(At(a,4))??""??""};if(j0(a,1,hl))a=Ks(a=ku(a,qx,1,hl),1,Nn),o.floatEmbedding=a.slice();else{let l=new Uint8Array(0);o.quantizedEmbedding=ku(a,Yx,2,hl)?.h()?.j()??l}return o}),timestampMs:f_(At(r,2,void 0,_l)??q0)}})(i),Ce(this,s)}),this.h.attachEmptyPacketListener("embeddings_out",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Dn.cosineSimilarity=function(t,e){if(t.floatEmbedding&&e.floatEmbedding)t=Nm(t.floatEmbedding,e.floatEmbedding);else{if(!t.quantizedEmbedding||!e.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");t=Nm(Dm(t.quantizedEmbedding),Dm(e.quantizedEmbedding))}return t},Dn.prototype.embedForVideo=Dn.prototype.u,Dn.prototype.embed=Dn.prototype.m,Dn.prototype.setOptions=Dn.prototype.C,Dn.createFromModelPath=function(t,e){return Oi(Dn,t,e)},Dn.createFromModelBuffer=function(t,e){return Ui(Dn,t,e)},Dn.createFromOptions=function(t,e){return Fi(Dn,t,e)};td=class{constructor(t,e,n){this.confidenceMasks=t,this.categoryMask=e,this.qualityScores=n}close(){this.confidenceMasks?.forEach(t=>{t.close()}),this.categoryMask?.close()}};td.prototype.close=td.prototype.close;fn=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.i=new h_,this.I=new l2,Le(this.i,0,3,this.I),Le(t=this.i,0,1,e=new Ft)}D(){return"ImageSegmenter"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?He(this.i,2,ts(t.displayNamesLocale)):"displayNamesLocale"in t&&He(this.i,2),"outputCategoryMask"in t&&(this.outputCategoryMask=t.outputCategoryMask??!1),"outputConfidenceMasks"in t&&(this.outputConfidenceMasks=t.outputConfidenceMasks??!0),super.v(t)}J(){G2(this)}segment(t,e,n){var i=typeof e!="function"?e:{};return this.m=typeof e=="function"?e:n,d0(this),Bi(this,t,i),f0(this)}G(t,e,n,i){var s=typeof n!="function"?n:{};return this.m=typeof n=="function"?n:i,d0(this),ki(this,t,s,e),f0(this)}A(){return this.u}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect");var e=new di;ls(e,h2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),n.C(e),fi(t,n),Wd(this,t),this.outputConfidenceMasks&&(ft(t,"confidence_masks"),lt(n,"CONFIDENCE_MASKS:confidence_masks"),Ll(this,"confidence_masks"),this.h.ta("confidence_masks",(i,s)=>{this.confidenceMasks=i.map(r=>Nl(this,r,!0,!this.m)),Ce(this,s)}),this.h.attachEmptyPacketListener("confidence_masks",i=>{this.confidenceMasks=[],Ce(this,i)})),this.outputCategoryMask&&(ft(t,"category_mask"),lt(n,"CATEGORY_MASK:category_mask"),Ll(this,"category_mask"),this.h.sa("category_mask",(i,s)=>{this.categoryMask=Nl(this,i,!1,!this.m),Ce(this,s)}),this.h.attachEmptyPacketListener("category_mask",i=>{this.categoryMask=void 0,Ce(this,i)})),ft(t,"quality_scores"),lt(n,"QUALITY_SCORES:quality_scores"),this.h.attachFloatVectorListener("quality_scores",(i,s)=>{this.qualityScores=i,Ce(this,s)}),this.h.attachEmptyPacketListener("quality_scores",i=>{this.categoryMask=void 0,Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};fn.prototype.getLabels=fn.prototype.A,fn.prototype.segmentForVideo=fn.prototype.G,fn.prototype.segment=fn.prototype.segment,fn.prototype.setOptions=fn.prototype.C,fn.createFromModelPath=function(t,e){return Oi(fn,t,e)},fn.createFromModelBuffer=function(t,e){return Ui(fn,t,e)},fn.createFromOptions=function(t,e){return Fi(fn,t,e)};z2={0:0,1:1,2:2,3:3};Tn=class extends Dl{constructor(t,e){super(new I2(t,e)),this.u=new mr,this.delegate="CPU",this.i=0,this.baseOptions=new Ft,this.A=this.m=0}D(){return"InteractiveSegmenter"}get l(){return this.h.l}C(t){return this.delegate=t.baseOptions?.delegate??"CPU",super.v(t)}G(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e;if(this.m!==0&&(this.l._free(this.m),this.m=0),!(e=typeof ImageData<"u"&&t instanceof ImageData))if(typeof t!="object"||t===null)e=!1;else{e=t.data;var n=t.width,i=t.height;e=Number.isInteger(n)&&n>0&&Number.isInteger(i)&&i>0&&(e instanceof Uint8ClampedArray||e instanceof Uint8Array)}if(e)e=t.width,n=t.height,t=t.data;else{if([e,n]=Hd(t),typeof OffscreenCanvas<"u")i=new OffscreenCanvas(e,n);else{if(typeof document>"u")throw Error("Canvas is not supported in this environment.");i=document.createElement("canvas")}if(i.width=e,i.height=n,!(i=i.getContext("2d")))throw Error("Canvas 2D context is not supported in this environment.");i.drawImage(t,0,0),t=i.getImageData(0,0,e,n).data}if(!t)throw Error("Unsupported image source or failed to extract image pixels.");i=(function({Ga:r,width:a,height:o}){if(a<=0||o<=0)throw Error(`Invalid image dimensions: ${a}x${o}. Dimensions must be positive.`);if(r%(a*o)!==0)throw Error(`Invalid image dimensions or pixel data length. Pixel data length ${r} is not a multiple of the number of pixels (${a*o}).`);if((r/=a*o)!==4&&r!==3&&r!==1)throw Error(`Invalid image dimensions or pixel data length. Calculated channels: ${r}. Expected 1, 3, or 4.`);return r})({Ga:t.length,width:e,height:n});var s=this.l._malloc(t.length);if(this.l.HEAPU8.set(t,s),this.m=s,!this.l._interactive_segmenter_set_image(this.i,s,e,n,i))throw Error("Failed to set image on native engine.")}segment(t){if(this.i===0)throw Error("Segmenter is not initialized.");var e=(function(l){l=l.map(({isCompleted:h,brushMode:u,point:d})=>{u=z2[u]??0,d=d.map(({x:_,y:x})=>{var m=new u2;return Dr(m,1,_==null?_:Nu(_),0),Dr(m,2,x==null?x:Nu(x),0),m});var f=new d2;return Dr(f,3,ml(h),!1),Dr(f,1,ss(u),0),Bu(f,2,d),f});var c=new f2;return Bu(c,1,l),p2(c)})(t);t=this.l._malloc(e.length),this.l.HEAPU8.set(e,t);var n=this.l._malloc(12),i=n+4,s=n+8,r=0,a=this.A++;try{if(this.j&&(this.delegate==="GPU"?this.j.la(a):this.j.ka(a)),(r=this.l._interactive_segmenter_segment(this.i,t,e.length,n,i,s))===0)throw Error("Segmentation failed.");this.j?.ma(a);let l=this.l.HEAPU32[n/4],c=this.l.HEAPU32[i/4];var o=new Float32Array(this.l.HEAPU8.buffer,r,this.l.HEAPU32[s/4]/4);let h=new Float32Array(o);if(o=l*c,(h instanceof Uint8Array||h instanceof Float32Array)&&h.length!==o)throw Error("Unsupported channel count: "+h.length/o);return new Gt([h],!0,!1,this.h.l.canvas??void 0,this.u,l,c)}finally{t!==0&&this.l._free(t),n!==0&&this.l._free(n),r!==0&&this.l._free(r)}}o(){this.i!==0&&(this.j?.ia(),this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0);var t=new Cl;if(this.delegate==="GPU"){var e=new Og;ns(t,2,is,e)}else ui(e=new Ux,1,4),ns(t,1,is,e);if(Le(this.baseOptions,0,3,t),t=Jx(this.baseOptions),e=this.l._malloc(t.length),this.l.HEAPU8.set(t,e),this.i=this.l._interactive_segmenter_create(e,t.length),this.l._free(e),this.i===0)throw Error("Failed to create native InteractiveSegmenter engine.");this.j?.ja()}close(){this.i!==0&&(this.l._interactive_segmenter_close(this.i),this.i=0),this.m!==0&&(this.l._free(this.m),this.m=0),this.u.close(),super.close()}};Tn.prototype.close=Tn.prototype.close,Tn.prototype.segment=Tn.prototype.segment,Tn.prototype.setImage=Tn.prototype.G,Tn.prototype.setOptions=Tn.prototype.C,Tn.createFromModelPath=async function(t,e){var{O:n,value:i}=await Or(t,e,()=>ir());return ul(Tn,Pu(),n,{baseOptions:{modelAssetPath:i}})},Tn.createFromModelBuffer=async function(t,e){var{O:n,value:i}=await Or(t,e,()=>ir());return ul(Tn,Pu(),n,{baseOptions:{modelAssetBuffer:i}})},Tn.createFromOptions=async function(t,e){var{O:n,value:i}=await Or(t,e,()=>ir());return t=i.canvas??Pu(),ul(Tn,t,n,i)};Pt=class{constructor(t){this.handle=0,this.delegate="GPU",this.J=0,this.u=null,this.U=new v2,this.H=this.m=this.A=!1,this.F=this.j=0,this.v=this.o=null,this.D=[],this.h=t,this.h.errorListener=(e,n)=>{this.D.push(n)}}G(t,e){Ji(this),Ga(t),p0(this,`addObject(${t})`,"mask_tracker_add_object",t,e)}L(t,e){Ji(this),Ga(t),m0(this,`addObjectFromStrokes(${t})`,"mask_tracker_add_object_from_strokes",t,e)}ca(t,e){Ji(this),Ga(t),p0(this,`updateObject(${t})`,"mask_tracker_update_object",t,e)}ea(t,e){Ji(this),Ga(t),m0(this,`updateObjectFromStrokes(${t})`,"mask_tracker_update_object_from_strokes",t,e)}M(){return Ji(this),this.h.ccall("mask_tracker_supports_strokes","number",["number"],[this.handle])!==0}I(t){Ji(this),Ga(t),Fl(this,`removeObject(${t})`,"mask_tracker_remove_object",["number","number"],[this.handle,t])}K(){Ji(this),Fl(this,"reset()","mask_tracker_reset",["number"],[this.handle])}async R(t,e){if(Ji(this),!Number.isFinite(e)||Math.abs(e)>Number.MAX_SAFE_INTEGER)throw Error(`timestampMs must be a finite number, got ${e}.`);var n=(function(a,o){if(typeof ImageData<"u"?o instanceof ImageData:"data"in o)return o;var l=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoWidth:o.width,c=typeof HTMLVideoElement<"u"&&o instanceof HTMLVideoElement?o.videoHeight:o.height;if(l<=0||c<=0)throw Error("Input video/canvas has zero dimensions.");if(!a.o)if(typeof document<"u"){var h=document.createElement("canvas");a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}else{if(typeof OffscreenCanvas>"u")throw Error("Canvas is not supported in this environment.");h=new OffscreenCanvas(l,c),a.o=h,a.v=h.getContext("2d",{willReadFrequently:!0})}if(a.o.width===l&&a.o.height===c||(a.o.width=l,a.o.height=c),!a.v)throw Error("Failed to obtain 2D canvas context.");return a.v.clearRect(0,0,l,c),a.v.drawImage(o,0,0,l,c),a.v.getImageData(0,0,l,c)})(this,t);t=n.width;var i=n.height,s=n.data,r=s.byteLength;if(!(s instanceof Uint8ClampedArray)||t<=0||i<=0||r!==t*i*4)throw Error("The input image must hold 8-bit RGBA pixels.");return await(async function(a,o){return new Promise((l,c)=>{a.j.push(()=>{o().then(l,c).finally(()=>{a.h=!1,Fm(a)})}),Fm(a)})})(this.U,()=>(async function(a,o,l){Ji(a);var c=o.width,h=o.height,u=(o=o.data).byteLength;u>a.F&&(a.j&&(a.h._free(a.j),a.j=0,a.F=0),a.j=or(a.h,u),a.F=u),a.h.HEAPU8.set(o,a.j),a.A=!0;try{var d=a.J++;a.delegate==="GPU"?a.i?.la(d):a.i?.ka(d);try{var f=await a.h.ccall("mask_tracker_track_for_video","number","number number number number number number".split(" "),[a.handle,a.j,u,c,h,l],{async:!0})}catch(w){throw a.D.length=0,w}if(!f)throw Error(`trackForVideo() failed: ${sf(a)}`);a.D.length=0,a.i?.ma(d);let _=a.h.ccall("mask_tracker_result_object_count","number",["number"],[a.handle]),x=a.h.ccall("mask_tracker_result_mask_width","number",["number"],[a.handle]),m=a.h.ccall("mask_tracker_result_mask_height","number",["number"],[a.handle]),p=or(a.h,28);c=p+4,h=[];try{for(d=0;d<_;++d){if(!a.h.ccall("mask_tracker_result_object_meta","number",["number","number","number","number"],[a.handle,d,p,c]))throw Error(`trackForVideo() failed to read object ${d}.`);f=c>>2;let w,A=a.h.ccall("mask_tracker_result_object_mask_ptr","number",["number","number"],[a.handle,d]);if(A&&x>0&&m>0){let S=new Uint8ClampedArray(x*m*4);S.set(a.h.HEAPU8.subarray(A,A+S.length)),w=new ImageData(S,x,m)}h.push({id:a.h.HEAP32[p>>2],score:a.h.HEAPF32[f],iouPrediction:a.h.HEAPF32[f+1],boundingBox:{left:a.h.HEAPF32[f+2],top:a.h.HEAPF32[f+3],right:a.h.HEAPF32[f+4],bottom:a.h.HEAPF32[f+5]},mask:w})}}finally{a.h._free(p)}let M,C=a.h.ccall("mask_tracker_result_category_mask_ptr","number",["number"],[a.handle]);if(C&&x>0&&m>0){let w=new Uint8ClampedArray(x*m*4);w.set(a.h.HEAPU8.subarray(C,C+w.length)),M=new ImageData(w,x,m)}return{objects:h,categoryMask:M,timestampMs:l}}finally{if(a.A=!1,a.m)try{g0(a)}catch(_){console.error("MaskTracker.close() failed:",_)}}})(this,n,e))}close(){this.m||(this.m=!0,this.A||g0(this))}ha(){if(typeof this.h._mediapipeLoggerGetEncodedApiKey=="function")try{let t=this.h._mediapipeLoggerGetEncodedApiKey();return t?atob(this.h.UTF8ToString(t)):void 0}catch{}}};Pt.prototype.close=Pt.prototype.close,Pt.prototype.trackForVideo=Pt.prototype.R,Pt.prototype.reset=Pt.prototype.K,Pt.prototype.removeObject=Pt.prototype.I,Pt.prototype.supportsStrokes=Pt.prototype.M,Pt.prototype.updateObjectFromStrokes=Pt.prototype.ea,Pt.prototype.updateObject=Pt.prototype.ca,Pt.prototype.addObjectFromStrokes=Pt.prototype.L,Pt.prototype.addObject=Pt.prototype.G,Pt.createFromModelBuffer=function(t,e,n="GPU"){return Iu(t,{baseOptions:{modelAssetBuffer:e,delegate:n}})},Pt.createFromModelPath=function(t,e,n="GPU"){return Iu(t,{baseOptions:{modelAssetPath:e,delegate:n}})},Pt.createFromOptions=Iu;Zn=class extends ei{constructor(t,e){super(new Ni(t,e),"input_frame_gpu","norm_rect",!1),this.m={detections:[]},Le(t=this.i=new u_,0,1,e=new Ft)}D(){return"ObjectDetector"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return t.displayNamesLocale!==void 0?He(this.i,2,ts(t.displayNamesLocale)):"displayNamesLocale"in t&&He(this.i,2),t.maxResults!==void 0?ui(this.i,3,t.maxResults):"maxResults"in t&&He(this.i,3),t.scoreThreshold!==void 0?Pe(this.i,4,t.scoreThreshold):"scoreThreshold"in t&&He(this.i,4),t.categoryAllowlist!==void 0?xl(this.i,5,t.categoryAllowlist):"categoryAllowlist"in t&&He(this.i,5),t.categoryDenylist!==void 0?xl(this.i,6,t.categoryDenylist):"categoryDenylist"in t&&He(this.i,6),this.v(t)}u(t,e){return this.m={detections:[]},Bi(this,t,e),this.m}A(t,e,n){return this.m={detections:[]},ki(this,t,n,e),this.m}o(){var t=new ni;Ht(t,"input_frame_gpu"),Ht(t,"norm_rect"),ft(t,"detections");var e=new di;ls(e,m2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Nt(n,"IMAGE:input_frame_gpu"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"DETECTIONS:detections"),n.C(e),fi(t,n),this.h.attachProtoVectorListener("detections",(i,s)=>{for(let r of i)i=qg(r),this.m.detections.push(p_(i));Ce(this,s)}),this.h.attachEmptyPacketListener("detections",i=>{Ce(this,i)}),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Zn.prototype.detectForVideo=Zn.prototype.A,Zn.prototype.detect=Zn.prototype.u,Zn.prototype.setOptions=Zn.prototype.C,Zn.createFromModelPath=function(t,e){return Oi(Zn,t,e)},Zn.createFromModelBuffer=function(t,e){return Ui(Zn,t,e)},Zn.createFromOptions=function(t,e){return Fi(Zn,t,e)};nd=class{constructor(t,e,n){this.landmarks=t,this.worldLandmarks=e,this.segmentationMasks=n}close(){this.segmentationMasks?.forEach(t=>{t.close()})}};nd.prototype.close=nd.prototype.close;Cn=class extends ei{constructor(t,e){super(new Ni(t,e),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Le(t=this.i=new d_,0,1,e=new Ft),this.A=new r_,Le(this.i,0,3,this.A),this.m=new s_,Le(this.i,0,2,this.m),ui(this.m,4,1),Pe(this.m,2,.5),Pe(this.A,2,.5),Pe(this.i,4,.5)}D(){return"PoseLandmarker"}get baseOptions(){return ct(this.i,Ft,1)}set baseOptions(t){Le(this.i,0,1,t)}C(t){return"numPoses"in t&&ui(this.m,4,t.numPoses??1),"minPoseDetectionConfidence"in t&&Pe(this.m,2,t.minPoseDetectionConfidence??.5),"minTrackingConfidence"in t&&Pe(this.i,4,t.minTrackingConfidence??.5),"minPosePresenceConfidence"in t&&Pe(this.A,2,t.minPosePresenceConfidence??.5),"outputSegmentationMasks"in t&&(this.outputSegmentationMasks=t.outputSegmentationMasks??!1),this.v(t)}G(t,e,n){var i=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:n,_0(this),Bi(this,t,i),v0(this)}I(t,e,n,i){var s=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,_0(this),ki(this,t,s,e),v0(this)}o(){var t=new ni;Ht(t,"image_in"),Ht(t,"norm_rect"),ft(t,"normalized_landmarks"),ft(t,"world_landmarks"),ft(t,"segmentation_masks");var e=new di;ls(e,g2,this.i);var n=new Fn;Qn(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Nt(n,"IMAGE:image_in"),Nt(n,"NORM_RECT:norm_rect"),lt(n,"NORM_LANDMARKS:normalized_landmarks"),lt(n,"WORLD_LANDMARKS:world_landmarks"),n.C(e),fi(t,n),Wd(this,t),this.h.attachProtoVectorListener("normalized_landmarks",(i,s)=>{this.landmarks=[];for(let r of i)i=so(r),this.landmarks.push(ro(i));Ce(this,s)}),this.h.attachEmptyPacketListener("normalized_landmarks",i=>{this.landmarks=[],Ce(this,i)}),this.h.attachProtoVectorListener("world_landmarks",(i,s)=>{this.worldLandmarks=[];for(let r of i)i=Fr(r),this.worldLandmarks.push(Ur(i));Ce(this,s)}),this.h.attachEmptyPacketListener("world_landmarks",i=>{this.worldLandmarks=[],Ce(this,i)}),this.outputSegmentationMasks&&(lt(n,"SEGMENTATION_MASK:segmentation_masks"),Ll(this,"segmentation_masks"),this.h.ta("segmentation_masks",(i,s)=>{this.segmentationMasks=i.map(r=>Nl(this,r,!0,!this.u)),Ce(this,s)}),this.h.attachEmptyPacketListener("segmentation_masks",i=>{this.segmentationMasks=[],Ce(this,i)})),t=t.h(),this.setGraph(new Uint8Array(t),!0)}};Cn.prototype.detectForVideo=Cn.prototype.I,Cn.prototype.detect=Cn.prototype.G,Cn.prototype.setOptions=Cn.prototype.C,Cn.createFromModelPath=function(t,e){return Oi(Cn,t,e)},Cn.createFromModelBuffer=function(t,e){return Ui(Cn,t,e)},Cn.createFromOptions=function(t,e){return Fi(Cn,t,e)},Cn.POSE_CONNECTIONS=F_,yt("module$exports$google3$third_party$mediapipe$tasks$web$vision$pose_landmarker$pose_landmarker.PoseLandmarker.POSE_CONNECTIONS",Cn.POSE_CONNECTIONS)});function af(t){return typeof t=="function"?ta=t:typeof globalThis<"u"&&typeof globalThis.ModuleFactory=="function"&&(ta=globalThis.ModuleFactory),ta}function H2(){if(ta||af(),!ta)throw new Error("MediaPipe ModuleFactory not found. Ensure assets/mediapipe/wasm/vision_wasm_internal.js loads before the engine.");return ta}async function rf(t,e,n){try{let i=await fetch(t);if(!i.ok)throw new Error(`HTTP ${i.status} for ${t}`);return new Uint8Array(await i.arrayBuffer())}catch(i){if(typeof n=="function"){let s=await n(e);if(s)return new Uint8Array(s)}throw i}}var ta,rc,of=Yt(()=>{O_();ta=typeof globalThis<"u"&&globalThis.ModuleFactory?globalThis.ModuleFactory:null;rc=class{constructor({baseUrl:e,assetFetcher:n=null,onStatus:i=()=>{}}){this.baseUrl=e.replace(/\/+$/,""),this.assetFetcher=n,this.onStatus=i,this.faceLandmarker=null,this.handLandmarker=null,this.imageSegmenter=null,this.ready=!1,this.loading=!1,this.delegate="GPU",this.lastError=null,this.lastTimestampMs=-1,this.lastSegTimeMs=0,this.segIntervalMs=33,this.latest={faceLandmarks:null,faceMatrix:null,hands:[],handedness:[],personMask:null,maskWidth:0,maskHeight:0,trackingActive:!1}}async init(){if(!(this.ready||this.loading)){this.loading=!0,this.lastError=null;try{this.onStatus({phase:"loading",message:"Loading local MediaPipe WASM & models\u2026"});let e=H2(),n=`${this.baseUrl}/wasm/vision_wasm_internal.wasm`,[i,s,r]=await Promise.all([rf(`${this.baseUrl}/face_landmarker.task`,"assets/mediapipe/face_landmarker.task",this.assetFetcher),rf(`${this.baseUrl}/hand_landmarker.task`,"assets/mediapipe/hand_landmarker.task",this.assetFetcher),rf(`${this.baseUrl}/selfie_segmenter.tflite`,"assets/mediapipe/selfie_segmenter.tflite",this.assetFetcher)]),a=()=>(globalThis.ModuleFactory=e,{wasmLoaderPath:"",wasmBinaryPath:n}),o=async l=>{let c=await st.createFromOptions(a(),{baseOptions:{modelAssetBuffer:i.slice(),delegate:l},runningMode:"VIDEO",numFaces:1,outputFacialTransformationMatrixes:!0,outputFaceBlendshapes:!1,minFaceDetectionConfidence:.45,minFacePresenceConfidence:.45,minTrackingConfidence:.45}),h=await dn.createFromOptions(a(),{baseOptions:{modelAssetBuffer:s.slice(),delegate:l},runningMode:"VIDEO",numHands:2,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45}),u=await fn.createFromOptions(a(),{baseOptions:{modelAssetBuffer:r.slice(),delegate:l},runningMode:"VIDEO",outputCategoryMask:!1,outputConfidenceMasks:!0});return{face:c,hand:h,seg:u}};try{let l=await o("GPU");this.faceLandmarker=l.face,this.handLandmarker=l.hand,this.imageSegmenter=l.seg,this.delegate="GPU"}catch(l){console.warn("[MCM] MediaPipe GPU delegate failed, falling back to CPU:",l);let c=await o("CPU");this.faceLandmarker=c.face,this.handLandmarker=c.hand,this.imageSegmenter=c.seg,this.delegate="CPU"}finally{try{globalThis.ModuleFactory=void 0}catch{}}this.ready=!0,this.onStatus({phase:"ready",delegate:this.delegate,message:`Tracking ready (${this.delegate})`})}catch(e){this.lastError=e?.message||String(e),console.error("[MCM] MediaPipe init failed:",e),this.onStatus({phase:"error",message:`Tracking error: ${this.lastError}`})}finally{this.loading=!1}}}detect(e,n,i=!1){if(!this.ready||!e||e.readyState<2||e.videoWidth===0)return this.latest;let s=Math.max(n,this.lastTimestampMs+1);this.lastTimestampMs=s;try{let r=this.faceLandmarker.detectForVideo(e,s);r?.faceLandmarks?.length?(this.latest.faceLandmarks=r.faceLandmarks[0],this.latest.faceMatrix=r.facialTransformationMatrixes?.[0]?.data||null):(this.latest.faceLandmarks=null,this.latest.faceMatrix=null);let a=this.handLandmarker.detectForVideo(e,s);this.latest.hands=a?.landmarks||[],this.latest.handedness=a?.handedness||[],i&&this.imageSegmenter&&s-this.lastSegTimeMs>=this.segIntervalMs&&(this.lastSegTimeMs=s,this.imageSegmenter.segmentForVideo(e,s,o=>{let l=o?.confidenceMasks;if(l&&l.length>0){let c=l[0],h=c.getAsFloat32Array();(!this.latest.personMask||this.latest.personMask.length!==h.length)&&(this.latest.personMask=new Float32Array(h.length)),this.latest.personMask.set(h),this.latest.maskWidth=c.width,this.latest.maskHeight=c.height}})),this.latest.trackingActive=!0}catch(r){console.warn("[MCM] Frame detection error:",r)}return this.latest}dispose(){this.ready=!1;try{this.faceLandmarker?.close(),this.handLandmarker?.close(),this.imageSegmenter?.close()}catch{}this.faceLandmarker=null,this.handLandmarker=null,this.imageSegmenter=null}}});function Un(t,e){return Math.hypot(t.x-e.x,t.y-e.y)}function Gi(t,e,n,i){let s=t[0],r=Un(t[e],s),a=Un(t[n],s),o=Un(t[i],s);return r>a*1.06&&r>o*1.15}function lf(t,e,n){let i=t[0];return Un(t[e],i)<Un(t[n],i)*1.14}function oo(t){return Gi(t,8,6,5)&&Gi(t,12,10,9)&&Gi(t,16,14,13)&&Gi(t,20,18,17)}function na(t){return{x:(t[0].x+t[5].x+t[9].x+t[13].x+t[17].x)/5,y:(t[0].y+t[5].y+t[9].y+t[13].y+t[17].y)/5}}function B_(t){if(!t)return null;let e=t[127]||t[234]||t[33],n=t[356]||t[454]||t[263],i=Math.max(.06,Un(e,n));return{leftTemple:e,rightTemple:n,faceWidth:i}}function X2(t,e){let n=B_(t);if(!n||!e?.length)return null;let i=n.faceWidth*.68;for(let s of e)if(Gi(s,8,6,5)&&Gi(s,12,10,9)&&(lf(s,16,14)||lf(s,20,18))){let r={x:(s[8].x+s[12].x)*.5,y:(s[8].y+s[12].y)*.5},a=Un(r,n.leftTemple),o=Un(r,n.rightTemple);if(a<i||o<i)return a<o?n.leftTemple:n.rightTemple}return null}function $2(t,e){let n=B_(t);if(!n||!e?.length)return null;let i=n.faceWidth*.9;for(let s of e)if(oo(s)){let r=na(s),a=Un(r,n.leftTemple),o=Un(r,n.rightTemple);if(a<i||o<i)return a<o?n.leftTemple:n.rightTemple}return null}function q2(t){if(!t?.length)return null;for(let e of t)if(Gi(e,8,6,5)&&Gi(e,12,10,9)&&Gi(e,16,14,13)&&lf(e,20,18))return e[12];return null}function Y2(t,e){if(!e?.length)return null;let n=t?t[10]?.y??.25:.35;for(let i of e)if(oo(i)){let s=na(i);if(s.y<n+.38)return s}return null}function j2(t,e){if(!e?.length)return null;let n=t?t[10]?.y??.25:.28;for(let i of e){let s=na(i);if(s.y<Math.max(.24,n+.06))return s}return null}function K2(t){if(!t||t.length<2)return null;if(oo(t[0])&&oo(t[1])){let e=na(t[0]),n=na(t[1]);return{x:(e.x+n.x)*.5,y:(e.y+n.y)*.5}}return null}function Z2(t){if(!t?.length)return null;for(let e of t){let n=Math.max(.05,Un(e[0],e[9]));if(Un(e[4],e[12])<n*.34)return{x:(e[4].x+e[12].x)*.5,y:(e[4].y+e[12].y)*.5}}return null}var ac,k_=Yt(()=>{Fa();ac=class{constructor(){this.holdStartMs=null,this.holdingPowerId=null,this.holdAnchor=null,this.cooldownUntilMs=0,this.spinTrail=[],this.lastCircleCenter=null,this.lastCircleRadius=.14}resetHold(){this.holdStartMs=null,this.holdingPowerId=null,this.holdAnchor=null}_updateSpinTrail(e,n){if(this.spinTrail=this.spinTrail.filter(u=>n-u.t<1050),!e?.length)return null;let i=null;for(let u of e)if(Gi(u,8,6,5)){i=u[8];break}if(!i)return null;let s=this.spinTrail[this.spinTrail.length-1];if((!s||Un(s,i)>.008)&&this.spinTrail.push({x:i.x,y:i.y,t:n}),this.spinTrail.length<10)return null;let r=0,a=0;for(let u of this.spinTrail)r+=u.x,a+=u.y;r/=this.spinTrail.length,a/=this.spinTrail.length;let o=0;for(let u of this.spinTrail)o+=Math.hypot(u.x-r,u.y-a);if(o/=this.spinTrail.length,o<.045||o>.36)return null;let l=0,c=0,h=Math.atan2(this.spinTrail[0].y-a,this.spinTrail[0].x-r);for(let u=0;u<this.spinTrail.length;u++){let d=this.spinTrail[u],f=Math.hypot(d.x-r,d.y-a);if(l+=Math.abs(f-o)/o,u>0){let _=Math.atan2(d.y-a,d.x-r),x=_-h;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;c+=x,h=_}}return l/=this.spinTrail.length,l<.48&&Math.abs(c)>Math.PI*1?(this.lastCircleCenter={x:r,y:a},this.lastCircleRadius=o,{x:r,y:a,radius:o}):null}_matchActivePower(e,n,i){let{faceLandmarks:s,hands:r}=n;switch(e){case"optic":return X2(s,r);case"steel-mask":return Y2(s,r);case"portal":{let a=this._updateSpinTrail(r,i);if(a)return{x:a.x,y:a.y};if(r&&r.length>=2&&oo(r[0])){let o=na(r[0]);return{x:Math.min(.75,o.x+.14),y:o.y}}return null}case"telepath":return $2(s,r);case"claws":return q2(r);case"bifrost":return j2(s,r);case"snap":return Z2(r);case"gold-rings":return K2(r);default:return null}}update({tracking:e,activePowerId:n,enabled:i,nowMs:s}){let r={triggeredPowerId:null,holdingPowerId:null,progress:0,anchor:null,spinCenter:this.lastCircleCenter,spinRadius:this.lastCircleRadius};if(!i||!e||s<this.cooldownUntilMs)return this.resetHold(),r;let a=this._matchActivePower(n,e,s);if(a){this.holdingPowerId!==n&&(this.holdingPowerId=n,this.holdStartMs=s),this.holdAnchor=a;let o=n==="snap"?320:600,l=s-this.holdStartMs,c=Math.min(1,l/o);r.holdingPowerId=n,r.progress=c,r.anchor=a,l>=o&&(r.triggeredPowerId=n,this.cooldownUntilMs=s+1800,this.spinTrail=[],this.resetHold())}else this.resetHold();return r}}});var oc,G_=Yt(()=>{Fa();oc=class{constructor(){this.cleanCanvas=document.createElement("canvas"),this.cleanCtx=this.cleanCanvas.getContext("2d"),this.hasCleanBg=!1,this.personCanvas=document.createElement("canvas"),this.personCtx=this.personCanvas.getContext("2d"),this.maskCanvas=document.createElement("canvas"),this.maskCtx=this.maskCanvas.getContext("2d"),this.maskImageData=null,this.countdownActive=!1,this.countdownEndMs=0,this.lastDisplayedSec=0,this.flashAlpha=0,this.onStateChange=()=>{}}startCountdown(e=3){this.countdownActive=!0,this.countdownEndMs=performance.now()+e*1e3,this.lastDisplayedSec=e,this.onStateChange({countdownActive:!0,countdownSec:e,hasCleanBg:this.hasCleanBg})}cancelCountdown(){this.countdownActive&&(this.countdownActive=!1,this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:this.hasCleanBg}))}clear(){this.hasCleanBg=!1,this.cleanCtx.clearRect(0,0,this.cleanCanvas.width,this.cleanCanvas.height),this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:!1})}captureNow(e){return!e||e.videoWidth===0||e.videoHeight===0?!1:(this.cleanCanvas.width=e.videoWidth,this.cleanCanvas.height=e.videoHeight,this.cleanCtx.drawImage(e,0,0,e.videoWidth,e.videoHeight),this.hasCleanBg=!0,this.countdownActive=!1,this.flashAlpha=.85,this.onStateChange({countdownActive:!1,countdownSec:0,hasCleanBg:!0,justCaptured:!0}),!0)}update(e,n,i){if(this.flashAlpha>0&&(this.flashAlpha=Math.max(0,this.flashAlpha-i*2.8)),!this.countdownActive)return 0;let s=this.countdownEndMs-n;if(s<=0)return this.captureNow(e),0;let r=Math.ceil(s/1e3);return r!==this.lastDisplayedSec&&(this.lastDisplayedSec=r,this.onStateChange({countdownActive:!0,countdownSec:r,hasCleanBg:this.hasCleanBg})),s/1e3}extractPersonCanvas(e,n,i,s){let r=e.videoWidth,a=e.videoHeight;if(!r||!a)return null;if((this.personCanvas.width!==r||this.personCanvas.height!==a)&&(this.personCanvas.width=r,this.personCanvas.height=a),!n||!i||!s)return this.personCtx.clearRect(0,0,r,a),this.personCtx.drawImage(e,0,0,r,a),this.personCanvas;(this.maskCanvas.width!==i||this.maskCanvas.height!==s)&&(this.maskCanvas.width=i,this.maskCanvas.height=s,this.maskImageData=this.maskCtx.createImageData(i,s));let o=this.maskImageData.data,l=i*s;for(let h=0;h<l;h++){let d=(n[h]-.35)/.38;d<0?d=0:d>1&&(d=1),d=d*d*(3-2*d);let f=h*4;o[f]=255,o[f+1]=255,o[f+2]=255,o[f+3]=Math.round(d*255)}this.maskCtx.putImageData(this.maskImageData,0,0);let c=this.personCtx;return c.save(),c.globalCompositeOperation="source-over",c.clearRect(0,0,r,a),c.drawImage(e,0,0,r,a),c.globalCompositeOperation="destination-in",c.filter="blur(2px)",c.drawImage(this.maskCanvas,0,0,r,a),c.restore(),this.personCanvas}drawCleanBackground(e,n,i,s=null){if(this.hasCleanBg&&this.cleanCanvas.width>0){e.drawImage(this.cleanCanvas,0,0,n,i);return}if(s&&s.videoWidth>0)e.save(),e.filter="blur(18px) brightness(0.35)",e.drawImage(s,-20,-20,n+40,i+40),e.restore();else{let r=e.createRadialGradient(n*.5,i*.45,n*.08,n*.5,i*.5,n*.75);r.addColorStop(0,"#1d2230"),r.addColorStop(1,"#07090e"),e.fillStyle=r,e.fillRect(0,0,n,i)}}}});function Q2(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function tS(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function jv(){let t=vo("canvas");return t.style.display="block",t}function up(...t){let e="THREE."+t.shift();ya?ya("log",e,...t):console.log(e,...t)}function Kv(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function ke(...t){t=Kv(t);let e="THREE."+t.shift();if(ya)ya("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Be(...t){t=Kv(t);let e="THREE."+t.shift();if(ya)ya("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Wi(...t){let e=t.join(" ");e in z_||(z_[e]=!0,ke(...t))}function Zv(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function Ra(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function Qe(t,e,n){return Math.max(e,Math.min(n,t))}function dp(t,e){return(t%e+e)%e}function nS(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function iS(t,e,n){return t!==e?(n-t)/(e-t):0}function po(t,e,n){return(1-n)*t+n*e}function sS(t,e,n,i){return po(t,e,1-Math.exp(-n*i))}function rS(t,e=1){return e-Math.abs(dp(t,e*2)-e)}function aS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function oS(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function lS(t,e){return t+Math.floor(Math.random()*(e-t+1))}function cS(t,e){return t+Math.random()*(e-t)}function hS(t){return t*(.5-Math.random())}function uS(t){t!==void 0&&(V_=t);let e=V_+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function dS(t){return t*fo}function fS(t){return t*xa}function pS(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function mS(t){return Math.pow(2,Math.ceil(Math.log2(t)))}function qo(t){return Math.pow(2,Math.floor(Math.log2(t)))}function gS(t,e,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":t.set(o*h,l*u,l*d,o*c);break;case"YZY":t.set(l*d,o*h,l*u,o*c);break;case"ZXZ":t.set(l*u,l*d,o*h,o*c);break;case"XZX":t.set(o*h,l*_,l*f,o*c);break;case"YXY":t.set(l*f,o*h,l*_,o*c);break;case"ZYZ":t.set(l*_,l*f,o*h,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qv(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=fp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function e1(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=fp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}function _S(){let t={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ht&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ht&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?_o:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[go]:{primaries:e,whitePoint:i,transfer:_o,toXYZ:W_,fromXYZ:X_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:e,whitePoint:i,transfer:ht,toXYZ:W_,fromXYZ:X_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),t}function gs(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ga(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}function uf(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?qc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function gf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}function wf(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){vr.fromArray(t,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),l=e.dot(vr),c=n.dot(vr),h=i.dot(vr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function NS(t,e,n,i,s,r,a,o){let l;if(e.side===wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;Ac.copy(o),Ac.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ac);return c<n.near||c>n.far?null:{distance:c,point:Ac.clone(),object:t}}function Tc(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,yc),t.getVertexAttribute("position",l,xc),t.getVertexAttribute("position",c,Sc);let h=NS(t,e,n,i,yc,xc,Sc,rv);if(h){let u=new O;Mo.getBarycoord(rv,yc,xc,Sc,u),s&&(t.getVertexAttribute("uv",o,Mc),t.getVertexAttribute("uv",l,bc),t.getVertexAttribute("uv",c,wc),h.uv=new je().addScaledVector(Mc,u.x).addScaledVector(bc,u.y).addScaledVector(wc,u.z)),r&&(t.getVertexAttribute("uv1",o,Mc),t.getVertexAttribute("uv1",l,bc),t.getVertexAttribute("uv1",c,wc),h.uv1=new je().addScaledVector(Mc,u.x).addScaledVector(bc,u.y).addScaledVector(wc,u.z)),a&&(t.getVertexAttribute("normal",o,nv),t.getVertexAttribute("normal",l,iv),t.getVertexAttribute("normal",c,sv),h.normal=new O().addScaledVector(nv,u.x).addScaledVector(iv,u.y).addScaledVector(sv,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new O,materialIndex:0};Mo.getNormal(yc,xc,Sc,d.normal),h.face=d,h.barycoord=u}return h}function lv(t,e,n,i,s,r,a){let o=Ff.distanceSqToPoint(t);if(o<n){let l=new O;Ff.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Tr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(cv(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(cv(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function gn(t){let e={};for(let n=0;n<t.length;n++){let i=Tr(t[n]);for(let s in i)e[s]=i[s]}return e}function cv(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function US(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function pp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}function fa(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ic(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}function i1(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function kS(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function GS(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=i1(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=kS(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function hv(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function uv(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}function _p(t,e,n,i){let s=jS(i);switch(n){case sp:return t*e;case ap:return t*e/s.components*s.byteLength;case vh:return t*e/s.components*s.byteLength;case Xs:return t*e*2/s.components*s.byteLength;case yh:return t*e*2/s.components*s.byteLength;case rp:return t*e*3/s.components*s.byteLength;case bi:return t*e*4/s.components*s.byteLength;case xh:return t*e*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ho:case Wo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mh:case wh:return Math.max(t,16)*Math.max(e,8)/4;case Sh:case bh:return Math.max(t,8)*Math.max(e,8)/2;case Eh:case Ah:case Ch:case Rh:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Th:case Xo:case Ph:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ih:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case kh:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case zh:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Hh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Xh:case $h:case qh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Yh:case jh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case $o:case Kh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function jS(t){switch(t){case In:case ep:return{byteLength:1,components:1};case Ca:case tp:case Mi:return{byteLength:2,components:1};case gh:case _h:return{byteLength:2,components:4};case Si:case mh:case ri:return{byteLength:4,components:1};case np:case ip:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}var gv,kf,_v,Bo,vv,Aa,Hs,wn,cn,Mr,Ta,br,Gf,zf,yv,wr,xv,Sv,Mv,bv,wv,Ev,Av,Tv,Vf,Hf,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Fv,Uv,Oc,Bc,kc,_a,Gc,zc,Vc,Hc,Wf,Ov,Bv,qi,Xf,$f,qf,Yf,jf,Kf,Zf,Jf,xs,Ws,ko,Go,Wc,Hi,Xc,Tt,ph,Qf,bn,kv,Er,In,ep,tp,Ca,mh,Si,ri,Mi,gh,_h,Ar,np,ip,sp,rp,bi,Xi,Yi,ap,vh,Xs,yh,xh,zo,Vo,Ho,Wo,Sh,Mh,bh,wh,Eh,Ah,Th,Ch,Rh,Xo,Ph,Ih,Lh,Dh,Nh,Fh,Uh,Oh,Bh,kh,Gh,zh,Vh,Hh,Wh,Xh,$h,qh,Yh,jh,$o,Kh,mo,$c,Fc,If,Lf,Df,Nf,Gv,Zh,zv,Ss,kn,go,_o,ht,Uc,Vv,Hv,Wv,Xv,op,$v,qv,lp,cp,Yv,hp,si,va,eS,z_,ya,Jv,$i,pn,V_,fo,xa,Jh,je,nn,O,cf,H_,ze,hf,W_,X_,it,ia,qc,vS,Sa,yS,df,Rn,gt,Yc,Vn,yo,jc,dt,sa,mi,xS,SS,Ds,lc,On,$_,q_,xi,xo,MS,Y_,ra,us,cc,lo,bS,wS,j_,K_,Z_,J_,ES,aa,ff,pf,mf,Pn,Gn,AS,Ma,t1,gi,gr,Ke,mn,So,_i,ds,_f,fs,oa,la,Q_,vf,yf,xf,Sf,Mf,bf,Mo,Os,ps,vi,hc,ca,ha,ua,Ns,Fs,_r,co,uc,dc,vr,TS,Wt,fc,CS,zn,bo,wo,tn,RS,ho,Ef,Sr,PS,ii,Af,da,Bn,uo,zi,pc,mc,Hn,Tf,IS,LS,yi,DS,_s,ms,Cf,gc,_c,Eo,Kc,ev,yr,vc,tv,yc,xc,Sc,nv,iv,sv,Mc,bc,wc,Rf,Ec,rv,Ac,Xt,Zc,xr,FS,Cc,Bs,av,Jc,ba,ov,Ff,Rc,Pc,Ao,To,vs,Co,Ro,ks,Po,ys,wa,n1,OS,BS,ln,Qc,Io,eh,th,Gs,nh,ih,sh,rh,Wn,zs,ah,oh,lh,Lo,Vs,ch,hh,s1,uh,Do,Pf,dv,fv,dh,Lc,Dc,Vi,No,Us,pv,mv,Mn,Fo,Uf,Uo,Oo,pa,ma,Ea,fh,mp,zS,gp,VS,HS,WS,XS,$S,qS,YS,Nc,Of,St,zC,Bf,vp=Yt(()=>{gv=0,kf=1,_v=2,Bo=1,vv=2,Aa=3,Hs=0,wn=1,cn=2,Mr=0,Ta=1,br=2,Gf=3,zf=4,yv=5,wr=100,xv=101,Sv=102,Mv=103,bv=104,wv=200,Ev=201,Av=202,Tv=203,Vf=204,Hf=205,Cv=206,Rv=207,Pv=208,Iv=209,Lv=210,Dv=211,Nv=212,Fv=213,Uv=214,Oc=0,Bc=1,kc=2,_a=3,Gc=4,zc=5,Vc=6,Hc=7,Wf=0,Ov=1,Bv=2,qi=0,Xf=1,$f=2,qf=3,Yf=4,jf=5,Kf=6,Zf=7,Jf=300,xs=301,Ws=302,ko=303,Go=304,Wc=1e3,Hi=1001,Xc=1002,Tt=1003,ph=1004,Qf=1005,bn=1006,kv=1007,Er=1008,In=1009,ep=1010,tp=1011,Ca=1012,mh=1013,Si=1014,ri=1015,Mi=1016,gh=1017,_h=1018,Ar=1020,np=35902,ip=35899,sp=1021,rp=1022,bi=1023,Xi=1026,Yi=1027,ap=1028,vh=1029,Xs=1030,yh=1031,xh=1033,zo=33776,Vo=33777,Ho=33778,Wo=33779,Sh=35840,Mh=35841,bh=35842,wh=35843,Eh=36196,Ah=37492,Th=37496,Ch=37488,Rh=37489,Xo=37490,Ph=37491,Ih=37808,Lh=37809,Dh=37810,Nh=37811,Fh=37812,Uh=37813,Oh=37814,Bh=37815,kh=37816,Gh=37817,zh=37818,Vh=37819,Hh=37820,Wh=37821,Xh=36492,$h=36494,qh=36495,Yh=36283,jh=36284,$o=36285,Kh=36286,mo=2300,$c=2301,Fc=2302,If=2303,Lf=2400,Df=2401,Nf=2402,Gv=3200,Zh=0,zv=1,Ss="",kn="srgb",go="srgb-linear",_o="linear",ht="srgb",Uc=7680,Vv=519,Hv=512,Wv=513,Xv=514,op=515,$v=516,qv=517,lp=518,cp=519,Yv=35044,hp="300 es",si=2e3,va=2001;eS={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(eS.Float16Array=Float16Array);z_={},ya=null;Jv={[Oc]:Oc,[kc]:Vc,[Gc]:Gc,[_a]:zc,[Bc]:Bc,[Vc]:kc,[Hc]:Hc,[zc]:_a},$i=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V_=1234567,fo=Math.PI/180,xa=180/Math.PI;Jh={DEG2RAD:fo,RAD2DEG:xa,generateUUID:Ra,clamp:Qe,euclideanModulo:dp,mapLinear:nS,inverseLerp:iS,lerp:po,damp:sS,pingpong:rS,smoothstep:aS,smootherstep:oS,randInt:lS,randFloat:cS,randFloatSpread:hS,seededRandom:uS,degToRad:dS,radToDeg:fS,isPowerOfTwo:pS,ceilPowerOfTwo:mS,floorPowerOfTwo:qo,setQuaternionFromProperEuler:gS,normalize:e1,denormalize:Qv},je=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==_){let m=l*d+c*f+h*_+u*x;m<0&&(d=-d,f=-f,_=-_,x=-x,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),C=Math.sin(M);p=Math.sin(p*M)/C,o=Math.sin(o*M)/C,l=l*p+d*o,c=c*p+f*o,h=h*p+_*o,u=u*p+x*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+_*o,u=u*p+x*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[n]=o*_+h*u+l*f-c*d,e[n+1]=l*_+h*d+c*u-o*f,e[n+2]=c*_+h*f+o*d-l*u,e[n+3]=h*_-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u+d*f*_;break;case"YZX":this._x=d*h*u+c*f*_,this._y=c*f*u+d*h*_,this._z=c*h*_-d*f*u,this._w=c*h*u-d*f*_;break;case"XZY":this._x=d*h*u-c*f*_,this._y=c*f*u-d*h*_,this._z=c*h*_+d*f*u,this._w=c*h*u+d*f*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(H_.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(H_.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),u=2*(r*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cf=new O,H_=new nn,ze=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],_=i[8],x=s[0],m=s[3],p=s[6],M=s[1],C=s[4],w=s[7],A=s[2],S=s[5],g=s[8];return r[0]=a*x+o*M+l*A,r[3]=a*m+o*C+l*S,r[6]=a*p+o*w+l*g,r[1]=c*x+h*M+u*A,r[4]=c*m+h*C+u*S,r[7]=c*p+h*w+u*g,r[2]=d*x+f*M+_*A,r[5]=d*m+f*C+_*S,r[8]=d*p+f*w+_*g,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,_=n*u+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*n-s*l)*x,e[5]=(s*r-o*n)*x,e[6]=f*x,e[7]=(i*l-c*n)*x,e[8]=(a*n-i*r)*x,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hf.makeScale(e,n)),this}rotate(e){return Wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hf.makeRotation(-e)),this}translate(e,n){return Wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hf=new ze,W_=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X_=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it=_S();qc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ia===void 0&&(ia=vo("canvas")),ia.width=e.width,ia.height=e.height;let s=ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ia}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=vo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(gs(n[i]/255)*255):n[i]=gs(n[i]);return{data:n,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vS=0,Sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vS++}),this.uuid=Ra(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(uf(s[a].image)):r.push(uf(s[a]))}else r=uf(s);i.url=r}return n||(e.images[this.uuid]=i),i}};yS=0,df=new O,Rn=class t extends $i{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=Hi,s=Hi,r=bn,a=Er,o=bi,l=In,c=t.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=Ra(),this.name="",this.source=new Sa(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(df).x}get height(){return this.source.getSize(df).y}get depth(){return this.source.getSize(df).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ke(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Jf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wc:e.x=e.x-Math.floor(e.x);break;case Hi:e.x=e.x<0?0:1;break;case Xc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wc:e.y=e.y-Math.floor(e.y);break;case Hi:e.y=e.y<0?0:1;break;case Xc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Jf;Rn.DEFAULT_ANISOTROPY=1;gt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=Qe(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],_=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let C=(c+1)/2,w=(f+1)/2,A=(p+1)/2,S=(h+d)/4,g=(u+x)/4,b=(_+m)/4;return C>w&&C>A?C<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(C),s=S/i,r=g/i):w>A?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=g/r,s=b/r),this.set(i,s,r,n),this}let M=Math.sqrt((m-_)*(m-_)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Qe(this.x,e.x,n.x),this.y=Qe(this.y,e.y,n.y),this.z=Qe(this.z,e.z,n.z),this.w=Qe(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Qe(this.x,e,n),this.y=Qe(this.y,e,n),this.z=Qe(this.z,e,n),this.w=Qe(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Yc=class extends $i{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new gt(0,0,e,n),this.scissorTest=!1,this.viewport=new gt(0,0,e,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},e.textures[n].image);this.textures[n].source=new Sa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Yc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},yo=class extends Rn{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jc=class extends Rn{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},dt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,s,r,a,o,l,c,h,u,d,f,_,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,u,d,f,_,x,m)}set(e,n,i,s,r,a,o,l,c,h,u,d,f,_,x,m){let p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,s=1/sa.setFromMatrixColumn(e,0).length(),r=1/sa.setFromMatrixColumn(e,1).length(),a=1/sa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,x=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+_*c,n[5]=d-x*c,n[9]=-o*l,n[2]=x-d*c,n[6]=_+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,_=c*h,x=c*u;n[0]=d+x*o,n[4]=_*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-_,n[6]=x+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,_=c*h,x=c*u;n[0]=d-x*o,n[4]=-a*u,n[8]=_+f*o,n[1]=f+_*o,n[5]=a*h,n[9]=x-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,x=o*u;n[0]=l*h,n[4]=_*c-f,n[8]=d*c+x,n[1]=l*u,n[5]=x*c+d,n[9]=f*c-_,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,_=o*l,x=o*c;n[0]=l*h,n[4]=x-d*u,n[8]=_*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+_,n[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,_=o*l,x=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+x,n[5]=a*h,n[9]=f*u-_,n[2]=_*u-f,n[6]=o*h,n[10]=x*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xS,e,SS)}lookAt(e,n,i){let s=this.elements;return On.subVectors(e,n),On.lengthSq()===0&&(On.z=1),On.normalize(),Ds.crossVectors(i,On),Ds.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ds.crossVectors(i,On)),Ds.normalize(),lc.crossVectors(On,Ds),s[0]=Ds.x,s[4]=lc.x,s[8]=On.x,s[1]=Ds.y,s[5]=lc.y,s[9]=On.y,s[2]=Ds.z,s[6]=lc.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],_=i[2],x=i[6],m=i[10],p=i[14],M=i[3],C=i[7],w=i[11],A=i[15],S=s[0],g=s[4],b=s[8],D=s[12],R=s[1],N=s[5],B=s[9],I=s[13],k=s[2],H=s[6],j=s[10],V=s[14],Z=s[3],W=s[7],J=s[11],_e=s[15];return r[0]=a*S+o*R+l*k+c*Z,r[4]=a*g+o*N+l*H+c*W,r[8]=a*b+o*B+l*j+c*J,r[12]=a*D+o*I+l*V+c*_e,r[1]=h*S+u*R+d*k+f*Z,r[5]=h*g+u*N+d*H+f*W,r[9]=h*b+u*B+d*j+f*J,r[13]=h*D+u*I+d*V+f*_e,r[2]=_*S+x*R+m*k+p*Z,r[6]=_*g+x*N+m*H+p*W,r[10]=_*b+x*B+m*j+p*J,r[14]=_*D+x*I+m*V+p*_e,r[3]=M*S+C*R+w*k+A*Z,r[7]=M*g+C*N+w*H+A*W,r[11]=M*b+C*B+w*j+A*J,r[15]=M*D+C*I+w*V+A*_e,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],x=e[7],m=e[11],p=e[15],M=l*f-c*d,C=o*f-c*u,w=o*d-l*u,A=a*f-c*h,S=a*d-l*h,g=a*u-o*h;return n*(x*M-m*C+p*w)-i*(_*M-m*A+p*S)+s*(_*C-x*A+p*g)-r*(_*w-x*S+m*g)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],x=e[13],m=e[14],p=e[15],M=n*o-i*a,C=n*l-s*a,w=n*c-r*a,A=i*l-s*o,S=i*c-r*o,g=s*c-r*l,b=h*x-u*_,D=h*m-d*_,R=h*p-f*_,N=u*m-d*x,B=u*p-f*x,I=d*p-f*m,k=M*I-C*B+w*N+A*R-S*D+g*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(o*I-l*B+c*N)*H,e[1]=(s*B-i*I-r*N)*H,e[2]=(x*g-m*S+p*A)*H,e[3]=(d*S-u*g-f*A)*H,e[4]=(l*R-a*I-c*D)*H,e[5]=(n*I-s*R+r*D)*H,e[6]=(m*w-_*g-p*C)*H,e[7]=(h*g-d*w+f*C)*H,e[8]=(a*B-o*R+c*b)*H,e[9]=(i*R-n*B-r*b)*H,e[10]=(_*S-x*w+p*M)*H,e[11]=(u*w-h*S-f*M)*H,e[12]=(o*D-a*N-l*b)*H,e[13]=(n*N-i*D+s*b)*H,e[14]=(x*C-_*A-m*M)*H,e[15]=(h*A-u*C+d*M)*H,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,_=r*u,x=a*h,m=a*u,p=o*u,M=l*c,C=l*h,w=l*u,A=i.x,S=i.y,g=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+w)*A,s[2]=(_-C)*A,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(d+p))*S,s[6]=(m+M)*S,s[7]=0,s[8]=(_+C)*g,s[9]=(m-M)*g,s[10]=(1-(d+x))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=sa.set(s[0],s[1],s[2]).length(),o=sa.set(s[4],s[5],s[6]).length(),l=sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),mi.copy(this);let c=1/a,h=1/o,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,n.setFromRotationMatrix(mi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=si,l=!1){let c=this.elements,h=2*r/(n-e),u=2*r/(i-s),d=(n+e)/(n-e),f=(i+s)/(i-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===si)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===va)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=si,l=!1){let c=this.elements,h=2/(n-e),u=2/(i-s),d=-(n+e)/(n-e),f=-(i+s)/(i-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===si)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===va)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},sa=new O,mi=new dt,xS=new O(0,0,0),SS=new O(1,1,1),Ds=new O,lc=new O,On=new O,$_=new dt,q_=new nn,xi=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return $_.makeRotationFromQuaternion(e),this.setFromRotationMatrix($_,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return q_.setFromEuler(this),this.setFromQuaternion(q_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},MS=0,Y_=new O,ra=new nn,us=new dt,cc=new O,lo=new O,bS=new O,wS=new nn,j_=new O(1,0,0),K_=new O(0,1,0),Z_=new O(0,0,1),J_={type:"added"},ES={type:"removed"},aa={type:"childadded",child:null},ff={type:"childremoved",child:null},pf=!0,mf=!0,Pn=class t extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=Ra(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new O,n=new xi,i=new nn,s=new O(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=pf,this.matrixWorldAutoUpdate=mf,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ra.setFromAxisAngle(e,n),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,n){return ra.setFromAxisAngle(e,n),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(j_,e)}rotateY(e){return this.rotateOnAxis(K_,e)}rotateZ(e){return this.rotateOnAxis(Z_,e)}translateOnAxis(e,n){return Y_.copy(e).applyQuaternion(this.quaternion),this.position.add(Y_.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(j_,e)}translateY(e){return this.translateOnAxis(K_,e)}translateZ(e){return this.translateOnAxis(Z_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cc.copy(e):cc.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(lo,cc,this.up):us.lookAt(cc,lo,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),ra.setFromRotationMatrix(us),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J_),aa.child=e,this.dispatchEvent(aa),aa.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(ES),ff.child=e,this.dispatchEvent(ff),ff.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J_),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,bS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,wS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mf=e}};Pn.DEFAULT_UP=new O(0,1,0);Gn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},AS={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=n.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(AS)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},t1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},gr={h:0,s:0,l:0};Ke=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=it.workingColorSpace){return this.r=e,this.g=n,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=it.workingColorSpace){if(e=dp(e,1),n=Qe(n,0,1),i=Qe(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=gf(a,r,e+1/3),this.g=gf(a,r,e),this.b=gf(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,n=kn){function i(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=kn){let i=t1[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kn){return it.workingToColorSpace(mn.copy(this),e),Math.round(Qe(mn.r*255,0,255))*65536+Math.round(Qe(mn.g*255,0,255))*256+Math.round(Qe(mn.b*255,0,255))}getHexString(e=kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=it.workingColorSpace){it.workingToColorSpace(mn.copy(this),n);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=it.workingColorSpace){return it.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=kn){it.workingToColorSpace(mn.copy(this),e);let n=mn.r,i=mn.g,s=mn.b;return e!==kn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+n,gi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(gi),e.getHSL(gr),gi.s===0&&(gi.h=gr.h),gr.s===0&&(gr.h=gi.h);let i=po(gi.h,gr.h,n),s=po(gi.s,gr.s,n),r=po(gi.l,gr.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ke;Ke.NAMES=t1;So=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},_i=new O,ds=new O,_f=new O,fs=new O,oa=new O,la=new O,Q_=new O,vf=new O,yf=new O,xf=new O,Sf=new gt,Mf=new gt,bf=new gt,Mo=class t{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),_i.subVectors(e,n),s.cross(_i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){_i.subVectors(s,n),ds.subVectors(i,n),_f.subVectors(e,n);let a=_i.dot(_i),o=_i.dot(ds),l=_i.dot(_f),c=ds.dot(ds),h=ds.dot(_f),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,fs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fs.x),l.addScaledVector(a,fs.y),l.addScaledVector(o,fs.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Sf.setScalar(0),Mf.setScalar(0),bf.setScalar(0),Sf.fromBufferAttribute(e,n),Mf.fromBufferAttribute(e,i),bf.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Sf,r.x),a.addScaledVector(Mf,r.y),a.addScaledVector(bf,r.z),a}static isFrontFacing(e,n,i,s){return _i.subVectors(i,n),ds.subVectors(e,n),_i.cross(ds).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),_i.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;oa.subVectors(s,i),la.subVectors(r,i),vf.subVectors(e,i);let l=oa.dot(vf),c=la.dot(vf);if(l<=0&&c<=0)return n.copy(i);yf.subVectors(e,s);let h=oa.dot(yf),u=la.dot(yf);if(h>=0&&u<=h)return n.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(oa,a);xf.subVectors(e,r);let f=oa.dot(xf),_=la.dot(xf);if(_>=0&&f<=_)return n.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(la,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return Q_.subVectors(r,s),o=(u-h)/(u-h+(f-_)),n.copy(s).addScaledVector(Q_,o);let p=1/(m+x+d);return a=x*p,o=d*p,n.copy(i).addScaledVector(oa,a).addScaledVector(la,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Os=class{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(vi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hc.copy(i.boundingBox)),hc.applyMatrix4(e.matrixWorld),this.union(hc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(co),uc.subVectors(this.max,co),ca.subVectors(e.a,co),ha.subVectors(e.b,co),ua.subVectors(e.c,co),!wf(TS,ca,ha,ua,uc)))return!1;Ns.subVectors(ha,ca),Fs.subVectors(ua,ha),_r.subVectors(ca,ua);let n=[0,-Ns.z,Ns.y,0,-Fs.z,Fs.y,0,-_r.z,_r.y,Ns.z,0,-Ns.x,Fs.z,0,-Fs.x,_r.z,0,-_r.x,-Ns.y,Ns.x,0,-Fs.y,Fs.x,0,-_r.y,_r.x,0];return wf(n,ca,ha,ua,uc)?(dc.crossVectors(Ns,Fs),n=[dc.x,dc.y,dc.z],wf(n,ca,ha,ua,uc)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ps=[new O,new O,new O,new O,new O,new O,new O,new O],vi=new O,hc=new Os,ca=new O,ha=new O,ua=new O,Ns=new O,Fs=new O,_r=new O,co=new O,uc=new O,dc=new O,vr=new O,TS=[1,0,0,0,1,0,0,0,1];Wt=new O,fc=new je,CS=0,zn=class extends $i{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Yv,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?fp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)fc.fromBufferAttribute(this,n),fc.applyMatrix3(e),this.setXY(n,fc.x,fc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix3(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyMatrix4(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.applyNormalMatrix(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wt.fromBufferAttribute(this,n),Wt.transformDirection(e),this.setXYZ(n,Wt.x,Wt.y,Wt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Qv(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):e1(e,this.array)}},bo=class extends zn{constructor(e,n,i){super(new Uint16Array(e),n,i)}},wo=class extends zn{constructor(e,n,i){super(new Uint32Array(e),n,i)}},tn=class extends zn{constructor(e,n,i){super(new Float32Array(e),n,i)}},RS=new Os,ho=new O,Ef=new O,Sr=class{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):RS.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let n=ho.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(ho,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(Ef)),this.expandByPoint(ho.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},PS=0,ii=new dt,Af=new Pn,da=new O,Bn=new Os,uo=new Os,zi=new O,pc=new O,mc=new O,Hn=class t extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PS++}),this.uuid=Ra(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q2(e)?wo:bo)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,n,i){return ii.makeTranslation(e,n,i),this.applyMatrix4(ii),this}scale(e,n,i){return ii.makeScale(e,n,i),this.applyMatrix4(ii),this}lookAt(e){return Af.lookAt(e),Af.updateMatrix(),this.applyMatrix4(Af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{let i=Math.min(e.length,n.count);for(let s=0;s<i;s++){let r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(pc.addVectors(this.boundingBox.min,Bn.min),mc.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(pc),this.boundingBox.expandByPoint(mc)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];uo.setFromBufferAttribute(o),this.morphTargetsRelative?(pc.addVectors(Bn.min,uo.min),mc.addVectors(Bn.max,uo.max),Bn.expandByPoint(pc),Bn.expandByPoint(mc)):(Bn.expandByPoint(uo.min),Bn.expandByPoint(uo.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zi));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zi.fromBufferAttribute(o,c),l&&(da.fromBufferAttribute(e,c),zi.add(da)),s=Math.max(s,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new O,l[D]=new O;let h=new O,u=new O,d=new O,f=new je,_=new je,x=new je,m=new O,p=new O;function M(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),f.fromBufferAttribute(r,D),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),u.sub(h),d.sub(h),_.sub(f),x.sub(f);let B=1/(_.x*x.y-x.x*_.y);isFinite(B)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(B),p.copy(d).multiplyScalar(_.x).addScaledVector(u,-x.x).multiplyScalar(B),o[D].add(m),o[R].add(m),o[N].add(m),l[D].add(p),l[R].add(p),l[N].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let D=0,R=C.length;D<R;++D){let N=C[D],B=N.start,I=N.count;for(let k=B,H=Math.min(e.count,B+I);k<H;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let w=new O,A=new O,S=new O,g=new O;function b(D){S.fromBufferAttribute(s,D),g.copy(S);let R=o[D];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(g.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(g,w).normalize()),A.crossVectors(g,R);let B=A.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,B)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new zn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(n,_),r.fromBufferAttribute(n,x),a.fromBufferAttribute(n,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)s.fromBufferAttribute(n,d+0),r.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)zi.fromBufferAttribute(e,n),zi.normalize(),e.setXYZ(n,zi.x,zi.y,zi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,_=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[_++]=c[f++]}return new zn(d,h,u)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(n))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tf=new O,IS=new O,LS=new ze,yi=class{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=Tf.subVectors(i,n).cross(IS.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let s=e.delta(Tf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||LS.getNormalMatrix(e),s=this.coplanarPoint(Tf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},DS=0,_s=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=Ra(),this.name="",this.type="Material",this.blending=Ta,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vf,this.blendDst=Hf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Uc,this.stencilZFail=Uc,this.stencilZPass=Uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){ke(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ms=new O,Cf=new O,gc=new O,_c=new O,Eo=class{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ms)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=ms.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ms.copy(this.origin).addScaledVector(this.direction,n),ms.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Cf.copy(e).add(n).multiplyScalar(.5),gc.copy(n).sub(e).normalize(),_c.copy(this.origin).sub(Cf);let r=e.distanceTo(n)*.5,a=-this.direction.dot(gc),o=_c.dot(this.direction),l=-_c.dot(gc),c=_c.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*l-o,d=a*o-l,_=r*h,u>=0)if(d>=-_)if(d<=_){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Cf).addScaledVector(gc,d),f}intersectSphere(e,n){if(e.radius<0)return null;ms.subVectors(e.center,this.origin);let i=ms.dot(this.direction),s=ms.dot(ms)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ms)!==null}intersectTriangle(e,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,_=n.x-a.x,x=n.y-a.y,m=n.z-a.z,p=i.x-a.x,M=i.y-a.y,C=i.z-a.z,w=Math.abs(l),A=Math.abs(c),S=Math.abs(h),g,b,D,R,N,B,I,k,H,j,V,Z;if(w>=A&&w>=S?(D=l,B=u,H=_,Z=p,l>=0?(g=c,b=h,R=d,N=f,I=x,k=m,j=M,V=C):(g=h,b=c,R=f,N=d,I=m,k=x,j=C,V=M)):A>=S?(D=c,B=d,H=x,Z=M,c>=0?(g=h,b=l,R=f,N=u,I=m,k=_,j=C,V=p):(g=l,b=h,R=u,N=f,I=_,k=m,j=p,V=C)):(D=h,B=f,H=m,Z=C,h>=0?(g=l,b=c,R=u,N=d,I=_,k=x,j=p,V=M):(g=c,b=l,R=d,N=u,I=x,k=_,j=M,V=p)),D===0)return null;let W=g/D,J=b/D,_e=1/D,ye=R-W*B,Je=N-J*B,Y=I-W*H,pe=k-J*H,Me=j-W*Z,De=V-J*Z,me=Me*pe-De*Y,We=ye*De-Je*Me,Bt=Y*Je-pe*ye;if(s){if(me<0||We<0||Bt<0)return null}else if((me<0||We<0||Bt<0)&&(me>0||We>0||Bt>0))return null;let Fe=me+We+Bt;if(Fe===0)return null;let ut=_e*(me*B+We*H+Bt*Z);return(Fe>0?ut<0:ut>0)?null:this.at(ut/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kc=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ev=new dt,yr=new Eo,vc=new Sr,tv=new O,yc=new O,xc=new O,Sc=new O,nv=new O,iv=new O,sv=new O,Mc=new je,bc=new je,wc=new je,Rf=new gt,Ec=new gt,rv=new O,Ac=new O,Xt=class extends Pn{constructor(e=new Hn,n=new Kc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){Ec.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Rf.fromBufferAttribute(a[c],n),o?Ec.addScaledVector(Rf,u):Ec.addScaledVector(Rf.sub(i),u))}i.add(Ec)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(r),yr.copy(e.ray).recast(e.near),!(vc.containsPoint(yr.origin)===!1&&(yr.intersectSphere(vc,tv)===null||yr.origin.distanceToSquared(tv)>(e.far-e.near)**2))&&(ev.copy(r).invert(),yr.copy(e.ray).applyMatrix4(ev),!(i.boundingBox!==null&&yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,yr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,A=C;w<A;w+=3){let S=o.getX(w),g=o.getX(w+1),b=o.getX(w+2);s=Tc(this,p,e,i,c,h,u,S,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let M=o.getX(m),C=o.getX(m+1),w=o.getX(m+2);s=Tc(this,a,e,i,c,h,u,M,C,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=d.length;_<x;_++){let m=d[_],p=a[m.materialIndex],M=Math.max(m.start,f.start),C=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let w=M,A=C;w<A;w+=3){let S=w,g=w+1,b=w+2;s=Tc(this,p,e,i,c,h,u,S,g,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=_,p=x;m<p;m+=3){let M=m,C=m+1,w=m+2;s=Tc(this,a,e,i,c,h,u,M,C,w),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};Zc=class extends Rn{constructor(e=null,n=1,i=1,s,r,a,o,l,c=Tt,h=Tt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xr=new Sr,FS=new je(.5,.5),Cc=new O,Bs=class{constructor(e=new yi,n=new yi,i=new yi,s=new yi,r=new yi,a=new yi){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=si,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],_=r[8],x=r[9],m=r[10],p=r[11],M=r[12],C=r[13],w=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-_,A-M).normalize(),s[1].setComponents(c+a,f+h,p+_,A+M).normalize(),s[2].setComponents(c+o,f+u,p+x,A+C).normalize(),s[3].setComponents(c-o,f-u,p-x,A-C).normalize(),i)s[4].setComponents(l,d,m,w).normalize(),s[5].setComponents(c-l,f-d,p-m,A-w).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-w).normalize(),n===si)s[5].setComponents(c+l,f+d,p+m,A+w).normalize();else if(n===va)s[5].setComponents(l,d,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let n=FS.distanceTo(e.center);return xr.radius=.7071067811865476+n,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Cc.x=s.normal.x>0?e.max.x:e.min.x,Cc.y=s.normal.y>0?e.max.y:e.min.y,Cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},av=new dt,Jc=class t{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];av.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bs),i[s].setFromProjectionMatrix(av,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Bs),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new t().copy(this)}},ba=class extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ov=new dt,Ff=new Eo,Rc=new Sr,Pc=new O,Ao=class extends Pn{constructor(e=new Hn,n=new ba){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;ov.copy(s).invert(),Ff.copy(e.ray).applyMatrix4(ov);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=d,x=f;_<x;_++){let m=c.getX(_);Pc.fromBufferAttribute(u,m),lv(Pc,m,l,s,e,n,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,x=f;_<x;_++)Pc.fromBufferAttribute(u,_),lv(Pc,_,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};To=class extends Rn{constructor(e=[],n=xs,i,s,r,a,o,l,c,h){super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Rn{constructor(e,n,i=Si,s,r,a,o=Tt,l=Tt,c,h=Xi,u=1){if(h!==Xi&&h!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},Co=class extends vs{constructor(e,n=Si,i=xs,s,r,a=Tt,o=Tt,l,c=Xi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ro=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ks=class t extends Hn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,i,n,e,a,r,0),_("z","y","x",1,-1,i,n,-e,a,r,1),_("x","z","y",1,1,e,i,n,s,a,2),_("x","z","y",1,-1,e,i,-n,s,a,3),_("x","y","z",1,-1,e,n,i,s,r,4),_("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(u,2));function _(x,m,p,M,C,w,A,S,g,b,D){let R=w/g,N=A/b,B=w/2,I=A/2,k=S/2,H=g+1,j=b+1,V=0,Z=0,W=new O;for(let J=0;J<j;J++){let _e=J*N-I;for(let ye=0;ye<H;ye++){let Je=ye*R-B;W[x]=Je*M,W[m]=_e*C,W[p]=k,c.push(W.x,W.y,W.z),W[x]=0,W[m]=0,W[p]=S>0?1:-1,h.push(W.x,W.y,W.z),u.push(ye/g),u.push(1-J/b),V+=1}}for(let J=0;J<b;J++)for(let _e=0;_e<g;_e++){let ye=d+_e+H*J,Je=d+_e+H*(J+1),Y=d+(_e+1)+H*(J+1),pe=d+(_e+1)+H*J;l.push(ye,Je,pe),l.push(Je,Y,pe),Z+=6}o.addGroup(f,Z,D),f+=Z,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Po=class t extends Hn{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,x=[],m=i/2,p=0;M(),a===!1&&(e>0&&C(!0),n>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new tn(u,3)),this.setAttribute("normal",new tn(d,3)),this.setAttribute("uv",new tn(f,2));function M(){let w=new O,A=new O,S=0,g=(n-e)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,N=R*(n-e)+e;for(let B=0;B<=s;B++){let I=B/s,k=I*l+o,H=Math.sin(k),j=Math.cos(k);A.x=N*H,A.y=-R*i+m,A.z=N*j,u.push(A.x,A.y,A.z),w.set(H,g,j).normalize(),d.push(w.x,w.y,w.z),f.push(I,1-R),D.push(_++)}x.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=x[D][b],N=x[D+1][b],B=x[D+1][b+1],I=x[D][b+1];(e>0||D!==0)&&(h.push(R,N,I),S+=3),(n>0||D!==r-1)&&(h.push(N,B,I),S+=3)}c.addGroup(p,S,0),p+=S}function C(w){let A=_,S=new je,g=new O,b=0,D=w===!0?e:n,R=w===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),_++;let N=_;for(let B=0;B<=s;B++){let k=B/s*l+o,H=Math.cos(k),j=Math.sin(k);g.x=D*j,g.y=m*R,g.z=D*H,u.push(g.x,g.y,g.z),d.push(0,R,0),S.x=H*.5+.5,S.y=j*.5*R+.5,f.push(S.x,S.y),_++}for(let B=0;B<s;B++){let I=A+B,k=N+B;w===!0?h.push(k,k+1,I):h.push(k+1,k,I),b+=3}c.addGroup(p,b,w===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ys=class t extends Hn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=n/l,f=[],_=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let C=0;C<c;C++){let w=C*u-r;_.push(w,-M,0),x.push(0,0,1),m.push(C/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let C=M+c*p,w=M+c*(p+1),A=M+1+c*(p+1),S=M+1+c*p;f.push(C,w,S),f.push(w,A,S)}this.setIndex(f),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},wa=class t extends Hn{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,d=new O,f=[],_=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],C=p/i,w=a+C*o,A=e*Math.cos(w),S=Math.sqrt(e*e-A*A),g=0;p===0&&a===0?g=.5/n:p===i&&l===Math.PI&&(g=-.5/n);for(let b=0;b<=n;b++){let D=b/n,R=s+D*r;u.x=-S*Math.cos(R),u.y=A,u.z=S*Math.sin(R),_.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(D+g,1-C),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<n;M++){let C=h[p][M+1],w=h[p][M],A=h[p+1][M],S=h[p+1][M+1];(p!==0||a>0)&&f.push(C,w,S),(p!==i-1||l<Math.PI)&&f.push(w,A,S)}this.setIndex(f),this.setAttribute("position",new tn(_,3)),this.setAttribute("normal",new tn(x,3)),this.setAttribute("uv",new tn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};n1={clone:Tr,merge:gn},OS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,BS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OS,this.fragmentShader=BS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=US(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new O().fromArray(s.value);break;case"v4":this.uniforms[i].value=new gt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qc=class extends ln{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Io=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zh,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},eh=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Gs=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break t}a=n.length;break n}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nh=class extends Gs{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Df:r=e,o=2*n-i;break;case Nf:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Df:a=e,l=2*i-n;break;case Nf:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(i-n)/(s-n),x=_*_,m=x*_,p=-d*m+2*d*x-d*_,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*_+1,C=(-1-f)*m+(1.5+f)*x+.5*_,w=f*m-f*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+M*a[c+A]+C*a[l+A]+w*a[u+A];return r}},ih=class extends Gs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(s-n),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sh=class extends Gs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},rh=class extends Gs{interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(i-n)/(s-n),x=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*_;return r}let d=o*2,f=e-1;for(let _=0;_!==o;++_){let x=a[c+_],m=a[l+_],p=f*d+_*2,M=u[p],C=u[p+1],w=e*d+_*2,A=h[w],S=h[w+1],g=GS(i,n,M,A,s);r[_]=i1(g,x,C,S,m)}return r}};Wn=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(n,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ic(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new rh(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case mo:n=this.InterpolantFactoryMethodDiscrete;break;case $c:n=this.InterpolantFactoryMethodLinear;break;case Fc:n=this.InterpolantFactoryMethodSmooth;break;case If:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e;Ic(this.settings)&&(hv(this.settings.inTangents,e),hv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e;Ic(this.settings)&&(uv(this.settings.inTangents,e),uv(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tS(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fc,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let _=0;_!==i;++_){let x=n[u+_];if(x!==n[d+_]||x!==n[f+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,Ic(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=$c;zs=class extends Wn{constructor(e,n,i){super(e,n,i)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=mo;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;ah=class extends Wn{constructor(e,n,i,s){super(e,n,i,s)}};ah.prototype.ValueTypeName="color";oh=class extends Wn{constructor(e,n,i,s){super(e,n,i,s)}};oh.prototype.ValueTypeName="number";lh=class extends Gs{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let h=c+o;c!==h;c+=4)nn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Lo=class extends Wn{constructor(e,n,i,s){super(e,n,i,s)}InterpolantFactoryMethodLinear(e){return new lh(this.times,this.values,this.getValueSize(),e)}};Lo.prototype.ValueTypeName="quaternion";Lo.prototype.InterpolantFactoryMethodSmooth=void 0;Vs=class extends Wn{constructor(e,n,i){super(e,n,i)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=mo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;ch=class extends Wn{constructor(e,n,i,s){super(e,n,i,s)}};ch.prototype.ValueTypeName="vector";hh=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],_=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},s1=new hh,uh=class{constructor(e){this.manager=e!==void 0?e:s1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uh.DEFAULT_MATERIAL_NAME="__DEFAULT";Do=class extends Pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Pf=new dt,dv=new O,fv=new O,dh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bs,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;dv.setFromMatrixPosition(e.matrixWorld),n.position.copy(dv),fv.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(fv),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){Pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Pf,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lc=new O,Dc=new nn,Vi=new O,No=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lc,Dc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let s=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Lc,Dc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lc,Dc,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new O,pv=new je,mv=new je,Mn=class extends No{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=xa*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xa*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,n){return this.getViewBounds(e,pv,mv),n.subVectors(mv,pv)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(fo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Fo=class extends No{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Uf=class extends dh{constructor(){super(new Fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Uo=class extends Do{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new Uf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Oo=class extends Do{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}},pa=-90,ma=1,Ea=class extends Pn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(pa,ma,e,n);s.layers=this.layers,this.add(s);let r=new Mn(pa,ma,e,n);r.layers=this.layers,this.add(r);let a=new Mn(pa,ma,e,n);a.layers=this.layers,this.add(a);let o=new Mn(pa,ma,e,n);o.layers=this.layers,this.add(o);let l=new Mn(pa,ma,e,n);l.layers=this.layers,this.add(l);let c=new Mn(pa,ma,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},fh=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mp="\\[\\]\\.:\\/",zS=new RegExp("["+mp+"]","g"),gp="[^"+mp+"]",VS="[^"+mp.replace("\\.","")+"]",HS=/((?:WC+[\/:])*)/.source.replace("WC",gp),WS=/(WCOD+)?/.source.replace("WCOD",VS),XS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gp),$S=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gp),qS=new RegExp("^"+HS+WS+XS+$S+"$"),YS=["material","materials","bones","map"],Nc=["__proto__","constructor","prototype"],Of=class{constructor(e,n,i){let s=i||St.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},St=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zS,"")}static parseTrackName(e){let n=qS.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);YS.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nc.includes(i)||Nc.includes(n.objectIndex)||Nc.includes(s)||Nc.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Of;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];zC=new Float32Array(1),Bf=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,s){let r=this.elements;return r[0]=e,r[2]=n,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function A1(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function ZS(t){let e=new WeakMap;function n(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=t.HALF_FLOAT;else if(h instanceof Uint16Array)_=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=t.SHORT;else if(h instanceof Uint32Array)_=t.UNSIGNED_INT;else if(h instanceof Int32Array)_=t.INT;else if(h instanceof Int8Array)_=t.BYTE;else if(h instanceof Uint8Array)_=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let _=1;_<d.length;_++){let x=d[f],m=d[_];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let _=0,x=d.length;_<x;_++){let m=d[_];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function nu(t,e,n){return new Ko(t,{minFilter:Er,generateMipmaps:e,type:Mi,colorSpace:go,depthBuffer:n})}function Ia(t,e,n){return new ln({name:t,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:n,side:wn,blending:Mr,depthTest:!1,depthWrite:!1})}function r1(t){return Ia(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function a1(t){return Ia(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Db(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Fb(t,e,n,i,s,r){let a=new Ke(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,_=null;function x(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let g=S.mapping;(g===xs||g===Ws||g===ko||g===Go)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,g=f.get(A);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(A,g));let b=A.backgroundBlurriness;if(g.texture!==S||g.version!==S.pmremVersion||g.blurriness!==b){let D=S.image;if(!(D&&(S.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;_===null&&(_=new Sp(t)),g.renderTarget=_.fromTexture(S,b,g.renderTarget),g.texture!==S&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),S.addEventListener("dispose",g.onTextureDispose),g.texture=S),g.version=S.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(A){let S=!1,g=x(A);g===null?C(a,o):g&&g.isColor&&(C(g,1),S=!0);let b=t.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(A,S){let g=x(S);g&&g.isCubeTexture?(c===void 0&&(c=new Xt(new ks(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Tr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(S.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(T1),c.material.toneMapped=it.getTransfer(g.colorSpace)!==ht,(h!==g||u!==g.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Xt(new ys(2,2),new ln({name:"BackgroundMaterial",uniforms:Tr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=it.getTransfer(g.colorSpace)!==ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,S){A.getRGB(Qh,pp(t)),n.buffers.color.setClear(Qh.r,Qh.g,Qh.b,S,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,C(a,o)},render:p,addToRenderList:M,dispose:w}}function Ub(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(N,B,I,k,H){let j=!1,V=u(N,k,I,B);r!==V&&(r=V,c(r.object)),j=f(N,k,I,H),j&&_(N,k,I,H),H!==null&&e.update(H,t.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,w(N,B,I,k),H!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return t.createVertexArray()}function c(N){return t.bindVertexArray(N)}function h(N){return t.deleteVertexArray(N)}function u(N,B,I,k){let H=k.wireframe===!0,j=i[B.id];j===void 0&&(j={},i[B.id]=j);let V=N.isInstancedMesh===!0?N.id:0,Z=j[V];Z===void 0&&(Z={},j[V]=Z);let W=Z[I.id];W===void 0&&(W={},Z[I.id]=W);let J=W[H];return J===void 0&&(J=d(l()),W[H]=J),J}function d(N){let B=[],I=[],k=[];for(let H=0;H<n;H++)B[H]=0,I[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:k,object:N,attributes:{},index:null}}function f(N,B,I,k){let H=r.attributes,j=B.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let _e=H[W],ye=j[W];if(ye===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ye=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ye=N.instanceColor)),_e===void 0||_e.attribute!==ye||ye&&_e.data!==ye.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function _(N,B,I,k){let H={},j=B.attributes,V=0,Z=I.getAttributes();for(let W in Z)if(Z[W].location>=0){let _e=j[W];_e===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(_e=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(_e=N.instanceColor));let ye={};ye.attribute=_e,_e&&_e.data&&(ye.data=_e.data),H[W]=ye,V++}r.attributes=H,r.attributesNum=V,r.index=k}function x(){let N=r.newAttributes;for(let B=0,I=N.length;B<I;B++)N[B]=0}function m(N){p(N,0)}function p(N,B){let I=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;I[N]=1,k[N]===0&&(t.enableVertexAttribArray(N),k[N]=1),H[N]!==B&&(t.vertexAttribDivisor(N,B),H[N]=B)}function M(){let N=r.newAttributes,B=r.enabledAttributes;for(let I=0,k=B.length;I<k;I++)B[I]!==N[I]&&(t.disableVertexAttribArray(I),B[I]=0)}function C(N,B,I,k,H,j,V){V===!0?t.vertexAttribIPointer(N,B,I,H,j):t.vertexAttribPointer(N,B,I,k,H,j)}function w(N,B,I,k){x();let H=k.attributes,j=I.getAttributes(),V=B.defaultAttributeValues;for(let Z in j){let W=j[Z];if(W.location>=0){let J=H[Z];if(J===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),J!==void 0){let _e=J.normalized,ye=J.itemSize,Je=e.get(J);if(Je===void 0)continue;let Y=Je.buffer,pe=Je.type,Me=Je.bytesPerElement,De=pe===t.INT||pe===t.UNSIGNED_INT||J.gpuType===mh;if(J.isInterleavedBufferAttribute){let me=J.data,We=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Bt=J.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Fe=0;Fe<W.locationSize;Fe++)p(W.location+Fe,me.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Fe=0;Fe<W.locationSize;Fe++)m(W.location+Fe);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let Fe=0;Fe<W.locationSize;Fe++)C(W.location+Fe,ye/W.locationSize,pe,_e,We*Me,(Bt+ye/W.locationSize*Fe)*Me,De)}else{if(J.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)p(W.location+me,J.meshPerAttribute);N.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let me=0;me<W.locationSize;me++)m(W.location+me);t.bindBuffer(t.ARRAY_BUFFER,Y);for(let me=0;me<W.locationSize;me++)C(W.location+me,ye/W.locationSize,pe,_e,ye*Me,ye/W.locationSize*me*Me,De)}}else if(V!==void 0){let _e=V[Z];if(_e!==void 0)switch(_e.length){case 2:t.vertexAttrib2fv(W.location,_e);break;case 3:t.vertexAttrib3fv(W.location,_e);break;case 4:t.vertexAttrib4fv(W.location,_e);break;default:t.vertexAttrib1fv(W.location,_e)}}}}M()}function A(){D();for(let N in i){let B=i[N];for(let I in B){let k=B[I];for(let H in k){let j=k[H];for(let V in j)h(j[V].object),delete j[V];delete k[H]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let I in B){let k=B[I];for(let H in k){let j=k[H];for(let V in j)h(j[V].object),delete j[V];delete k[H]}}delete i[N.id]}function g(N){for(let B in i){let I=i[B];for(let k in I){let H=I[k];if(H[N.id]===void 0)continue;let j=H[N.id];for(let V in j)h(j[V].object),delete j[V];delete H[N.id]}}}function b(N){for(let B in i){let I=i[B],k=N.isInstancedMesh===!0?N.id:0,H=I[k];if(H!==void 0){for(let j in H){let V=H[j];for(let Z in V)h(V[Z].object),delete V[Z];delete H[j]}delete I[k],Object.keys(I).length===0&&delete i[B]}}}function D(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Ob(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Bb(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==bi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let b=g===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==In&&g!==ri&&!b&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),C=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),S=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:w,maxSamples:A,samples:S}}function kb(t){let e=this,n=null,i=0,s=!1,r=!1,a=new yi,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=t.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,C=M*4,w=p.clippingState||null;l.value=w,w=h(_,d,C,f);for(let A=0;A!==C;++A)w[A]=n[A];p.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,_){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,_!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let C=0,w=f;C!==x;++C,w+=4)a.copy(u[C]).applyMatrix4(M,o),a.normal.toArray(m,w),m[w+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Xb(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${C1}u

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
	`)}function $b(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:R1}},`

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
	`)}function qb(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zb}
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
	`)}function Yb(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===ko||f===Go)if(e.has(d)){let _=e.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let x=new Ko(_.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,_=f===ko||f===Go,x=f===xs||f===Ws;if(_||x){let m=n.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new iu(t)),m=_?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return _&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new iu(t)),m=_?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===ko?d.mapping=xs:f===Go&&(d.mapping=Ws),d}function l(d){let f=0,_=6;for(let x=0;x<_;x++)d[x]!==void 0&&f++;return f===_}function c(d){let f=d.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let _=n.get(f);_!==void 0&&(n.delete(f),_.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function jb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Wi("WebGLRenderer: "+i+" extension not supported."),s}}}function Kb(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let m in _.attributes)e.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(e.remove(x),r.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++),x}function h(_){let x=_.attributes;for(let m in x)e.update(x[m],t.ARRAY_BUFFER)}function u(_){let x=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,C=m.count>=65535?wo:bo,w=new C(Math.ceil(M/3)*6,1),A=w.array;if(x!==null){let g=x.array;p=x.version;for(let b=0,D=0;b<M;b+=3){let R=g[b+0],N=g[b+1],B=g[b+2];A[D++]=R,A[D++]=N,A[D++]=N,A[D++]=B,A[D++]=B,A[D++]=R}}else{p=m.version;for(let g=0,b=0;g<M;g+=3){let D=g+0,R=g+1,N=g+2;A[b++]=D,A[b++]=R,A[b++]=R,A[b++]=N,A[b++]=N,A[b++]=D}}w.version=p;let S=r.get(_);S&&e.remove(S),r.set(_,w)}function d(_){let x=r.get(_);if(x){let m=_.index;m!==null&&x.version<m.version&&u(_)}else u(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Zb(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,f){f!==0&&(t.drawElementsInstanced(i,d,r,u*a,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Qb(t,e,n){let i=new WeakMap,s=new gt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let D=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;f===!0&&(C=1),_===!0&&(C=2),x===!0&&(C=3);let w=o.attributes.position.count*C,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*A*4*u),g=new yo(S,w,A,u);g.type=ri,g.needsUpdate=!0;let b=C*4;for(let R=0;R<u;R++){let N=m[R],B=p[R],I=M[R],k=w*A*4*R;for(let H=0;H<N.count;H++){let j=H*b;f===!0&&(s.fromBufferAttribute(N,H),S[k+j+0]=s.x,S[k+j+1]=s.y,S[k+j+2]=s.z,S[k+j+3]=0),_===!0&&(s.fromBufferAttribute(B,H),S[k+j+4]=s.x,S[k+j+5]=s.y,S[k+j+6]=s.z,S[k+j+7]=0),x===!0&&(s.fromBufferAttribute(I,H),S[k+j+8]=s.x,S[k+j+9]=s.y,S[k+j+10]=s.z,S[k+j+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:g,size:new je(w,A)},i.set(o,d),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",_),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function ew(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}function nw(t,e,n,i,s,r){let a=new Vn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Hn;h.setAttribute("position",new tn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new tn([0,2,0,0,2,0],2));let u=new Qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xt(h,u),f=new Fo(-1,1,1,-1,0,1),_=null,x=null,m=!1,p,M=null,C=[],w=!1,A=performance.now();this.setSize=function(S,g){a.setSize(S,g),o!==null&&o.setSize(S,g),l!==null&&l.setSize(S,g);for(let b=0;b<C.length;b++){let D=C[b];D.setSize&&D.setSize(S,g)}},this.setEffects=function(S){C=S,w=C.length>0&&C[0].isRenderPass===!0;let g=a.width,b=a.height;C.length>0&&o===null&&(o=new Vn(g,b,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(g,b,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&C.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&c===null&&(c=new vs(g,b),r===!0&&(c.format=Yi,c.type=Ar)),a.dispose(),a.depthTexture=D?c:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<C.length;R++){let N=C[R];N.setSize&&N.setSize(g,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,g){if(m||S.toneMapping===qi&&C.length===0)return!1;if(M=g,g!==null){let b=g.width,D=g.height;(a.width!==b||a.height!==D)&&this.setSize(b,D)}return w===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=qi,!0},this.hasRenderPass=function(){return w},this.end=function(S){S.toneMapping=p,m=!0;let g=performance.now(),b=(g-A)/1e3;A=g;let D=a,R=o;for(let N=0;N<C.length;N++){let B=C[N];B.enabled!==!1&&(B.render(S,R,D,b),B.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(_!==S.outputColorSpace||x!==S.toneMapping){_=S.outputColorSpace,x=S.toneMapping,u.defines={},it.getTransfer(_)===ht&&(u.defines.SRGB_TRANSFER="");let N=tw[x];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=D.texture,S.setRenderTarget(M),S.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function La(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=c1[s];if(r===void 0&&(r=new Float32Array(s),c1[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ru(t,e){let n=h1[e];n===void 0&&(n=new Int32Array(e),h1[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function iw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function sw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function rw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function aw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function ow(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;f1.set(i),t.uniformMatrix2fv(this.addr,!1,f1),Qt(n,i)}}function lw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;d1.set(i),t.uniformMatrix3fv(this.addr,!1,d1),Qt(n,i)}}function cw(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(Jt(n,i))return;u1.set(i),t.uniformMatrix4fv(this.addr,!1,u1),Qt(n,i)}}function hw(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function uw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function dw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function fw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function pw(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function mw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function gw(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function _w(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function au(t){return t.version===0&&(t.compareFunction=cp,t.needsUpdate=!0),t}function vw(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=au(I1):r=P1,n.setTexture2D(e||r,s)}function yw(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||N1,s)}function xw(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=au(L1):r=F1,n.setTextureCube(e||r,s)}function Sw(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||D1,s)}function Mw(t){switch(t){case 5126:return iw;case 35664:return sw;case 35665:return rw;case 35666:return aw;case 35674:return ow;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return hw;case 35667:case 35671:return uw;case 35668:case 35672:return dw;case 35669:case 35673:return fw;case 5125:return pw;case 36294:return mw;case 36295:return gw;case 36296:return _w;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return yw;case 35680:case 36300:case 36308:case 36293:return xw;case 36289:case 36303:case 36311:case 36292:return Sw}}function bw(t,e){t.uniform1fv(this.addr,e)}function ww(t,e){let n=La(e,this.size,2);t.uniform2fv(this.addr,n)}function Ew(t,e){let n=La(e,this.size,3);t.uniform3fv(this.addr,n)}function Aw(t,e){let n=La(e,this.size,4);t.uniform4fv(this.addr,n)}function Tw(t,e){let n=La(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Cw(t,e){let n=La(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Rw(t,e){let n=La(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Pw(t,e){t.uniform1iv(this.addr,e)}function Iw(t,e){t.uniform2iv(this.addr,e)}function Lw(t,e){t.uniform3iv(this.addr,e)}function Dw(t,e){t.uniform4iv(this.addr,e)}function Nw(t,e){t.uniform1uiv(this.addr,e)}function Fw(t,e){t.uniform2uiv(this.addr,e)}function Uw(t,e){t.uniform3uiv(this.addr,e)}function Ow(t,e){t.uniform4uiv(this.addr,e)}function Bw(t,e,n){let i=this.cache,s=e.length,r=ru(n,s);Jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=au(I1):a=P1;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function kw(t,e,n){let i=this.cache,s=e.length,r=ru(n,s);Jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||N1,r[a])}function Gw(t,e,n){let i=this.cache,s=e.length,r=ru(n,s);Jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=au(L1):a=F1;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function zw(t,e,n){let i=this.cache,s=e.length,r=ru(n,s);Jt(i,r)||(t.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||D1,r[a])}function Vw(t){switch(t){case 5126:return bw;case 35664:return ww;case 35665:return Ew;case 35666:return Aw;case 35674:return Tw;case 35675:return Cw;case 35676:return Rw;case 5124:case 35670:return Pw;case 35667:case 35671:return Iw;case 35668:case 35672:return Lw;case 35669:case 35673:return Dw;case 5125:return Nw;case 36294:return Fw;case 36295:return Uw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return kw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return zw}}function p1(t,e){t.seq.push(e),t.map[e.id]=e}function Hw(t,e,n){let i=t.name,s=i.length;for(yp.lastIndex=0;;){let r=yp.exec(i),a=yp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){p1(n,c===void 0?new Mp(o,t,e):new bp(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new wp(o),p1(n,u)),n=u}}}function m1(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function $w(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}function qw(t){it._getMatrix(g1,it.workingColorSpace,t);let e=`mat3( ${g1.elements.map(n=>n.toFixed(4))} )`;switch(it.getTransfer(t)){case _o:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _1(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+$w(t.getShaderSource(e),o)}else return r}function Yw(t,e){let n=qw(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Kw(t,e){let n=jw[e];return n===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function Zw(){it.getLuminanceCoefficients(eu);let t=eu.x.toFixed(4),e=eu.y.toFixed(4),n=eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Qw(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function eE(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function jo(t){return t!==""}function v1(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function y1(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ep(t){return t.replace(tE,nE)}function nE(t,e){let n=qe[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ep(n)}function x1(t){return t.replace(iE,sE)}function sE(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function S1(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function aE(t){return rE[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function lE(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":oE[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}function hE(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":cE[t.combine]||"ENVMAP_BLENDING_NONE"}function uE(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=aE(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lE(n),u=hE(n),d=Jw(n),f=Qw(r),_=s.createProgram(),x,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(jo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(x=[S1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[S1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==qi?"#define TONE_MAPPING":"",n.toneMapping!==qi?qe.tonemapping_pars_fragment:"",n.toneMapping!==qi?Kw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Yw("linearToOutputTexel",n.outputColorSpace),Zw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(jo).join(`
`)),a=Ep(a),a=v1(a,n),a=y1(a,n),o=Ep(o),o=v1(o,n),o=y1(o,n),a=x1(a),o=x1(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=p+x+a,C=p+m+o,w=m1(s,s.VERTEX_SHADER,M),A=m1(s,s.FRAGMENT_SHADER,C);s.attachShader(_,w),s.attachShader(_,A),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(R){if(t.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",I=s.getShaderInfoLog(A)||"",k=N.trim(),H=B.trim(),j=I.trim(),V=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,_,w,A);else{let W=_1(s,w,"vertex"),J=_1(s,A,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+W+`
`+J)}else k!==""?ke("WebGLProgram: Program Info Log:",k):(H===""||j==="")&&(Z=!1);Z&&(R.diagnostics={runnable:V,programLog:k,vertexShader:{log:H,prefix:x},fragmentShader:{log:j,prefix:m}})}s.deleteShader(w),s.deleteShader(A),g=new Pa(s,_),b=eE(s,_)}let g;this.getUniforms=function(){return g===void 0&&S(this),g};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(_,Ww)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xw++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=A,this}function fE(t){return t===Xs||t===Xo||t===$o}function pE(t,e,n,i,s,r){let a=new xo,o=new Ap,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,b,D,R,N,B){let I=R.fog,k=N.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,V=e.get(g.envMap||H,j),Z=d[g.type],W=i.precision;g.precision!==null&&(W=i.getMaxPrecision(g.precision),W!==g.precision&&ke("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let J=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_e=J!==void 0?J.length:0,ye=0;k.morphAttributes.position!==void 0&&(ye=1),k.morphAttributes.normal!==void 0&&(ye=2),k.morphAttributes.color!==void 0&&(ye=3);let Je,Y,pe,Me;if(Z){let de=Ki[Z];Je=de.vertexShader,Y=de.fragmentShader}else{Je=g.vertexShader,Y=g.fragmentShader;let de=o.getVertexShaderStage(g),$e=o.getFragmentShaderStage(g);o.update(g,de,$e),pe=de.id,Me=$e.id}let De=t.getRenderTarget(),me=t.state.buffers.depth.getReversed(),We=N.isInstancedMesh===!0,Bt=N.isBatchedMesh===!0,Fe=!!g.map,ut=!!g.matcap,Mt=!!V,et=Mt&&V.isPMREMTexture===!0,sn=!!g.aoMap,Ct=!!g.lightMap,Xn=!!g.bumpMap&&g.wireframe===!1,bt=!!g.normalMap,ai=!!g.displacementMap,rn=!!g.emissiveMap,Ln=!!g.metalnessMap,$n=!!g.roughnessMap,qn=g.anisotropy>0,L=g.clearcoat>0,Yn=g.diffuseRoughness>0,wt=g.dispersion>0,Et=g.retroreflectivity>0,ae=g.iridescence>0,$t=g.sheen>0,Ue=g.transmission>0,Ve=qn&&!!g.anisotropyMap,E=L&&!!g.clearcoatMap,v=L&&!!g.clearcoatNormalMap,F=L&&!!g.clearcoatRoughnessMap,Q=Yn&&!!g.diffuseRoughnessMap,K=ae&&!!g.iridescenceMap,se=ae&&!!g.iridescenceThicknessMap,oe=$t&&!!g.sheenColorMap,$=$t&&!!g.sheenRoughnessMap,q=!!g.specularMap,re=!!g.specularColorMap,xe=!!g.specularIntensityMap,T=Ue&&!!g.transmissionMap,X=Ue&&!!g.thicknessMap,ee=!!g.gradientMap,ne=!!g.alphaMap,he=g.alphaTest>0,ue=!!g.alphaHash,Oe=!!g.extensions,te=qi;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(te=t.toneMapping);let Xe=et?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Te={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:Je,fragmentShader:Y,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:Me,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Bt,batchingColor:Bt&&N._colorsTexture!==null,instancing:We,instancingColor:We&&N.instanceColor!==null,instancingMorph:We&&N.morphTexture!==null,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:it.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:ut,envMap:Mt,envMapMode:Mt&&V.mapping,envMapPMREM:et,envMapMaxLod:et?Xe.length-1:null,envMapSize:et?Xe[0].width:null,aoMap:sn,lightMap:Ct,bumpMap:Xn,normalMap:bt,displacementMap:ai,emissiveMap:rn,normalMapObjectSpace:bt&&g.normalMapType===zv,normalMapTangentSpace:bt&&g.normalMapType===Zh,packedNormalMap:bt&&g.normalMapType===Zh&&fE(g.normalMap.format),metalnessMap:Ln,roughnessMap:$n,anisotropy:qn,anisotropyMap:Ve,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:F,diffuseRoughness:Yn,diffuseRoughnessMap:Q,dispersion:wt,retroreflection:Et,iridescence:ae,iridescenceMap:K,iridescenceThicknessMap:se,sheen:$t,sheenColorMap:oe,sheenRoughnessMap:$,specularMap:q,specularColorMap:re,specularIntensityMap:xe,transmission:Ue,transmissionMap:T,thicknessMap:X,gradientMap:ee,opaque:g.transparent===!1&&g.blending===Ta&&g.alphaToCoverage===!1,alphaMap:ne,alphaTest:he,alphaHash:ue,combine:g.combine,mapUv:Fe&&f(g.map.channel),aoMapUv:sn&&f(g.aoMap.channel),lightMapUv:Ct&&f(g.lightMap.channel),bumpMapUv:Xn&&f(g.bumpMap.channel),normalMapUv:bt&&f(g.normalMap.channel),displacementMapUv:ai&&f(g.displacementMap.channel),emissiveMapUv:rn&&f(g.emissiveMap.channel),metalnessMapUv:Ln&&f(g.metalnessMap.channel),roughnessMapUv:$n&&f(g.roughnessMap.channel),anisotropyMapUv:Ve&&f(g.anisotropyMap.channel),clearcoatMapUv:E&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(g.sheenRoughnessMap.channel),specularMapUv:q&&f(g.specularMap.channel),specularColorMapUv:re&&f(g.specularColorMap.channel),specularIntensityMapUv:xe&&f(g.specularIntensityMap.channel),transmissionMapUv:T&&f(g.transmissionMap.channel),thicknessMapUv:X&&f(g.thicknessMap.channel),alphaMapUv:ne&&f(g.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(bt||qn),vertexNormals:!!k.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!k.attributes.uv&&(Fe||ne),fog:!!I,useFog:g.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||k.attributes.normal===void 0&&bt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:ye,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(de=>de.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&D.length>0,shadowMapType:t.shadowMap.type,toneMapping:te,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&it.getTransfer(g.map.colorSpace)===ht,decodeVideoTextureEmissive:rn&&g.emissiveMap.isVideoTexture===!0&&it.getTransfer(g.emissiveMap.colorSpace)===ht,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===cn,flipSided:g.side===wn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Oe&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&g.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Te.vertexUv1s=l.has(1),Te.vertexUv2s=l.has(2),Te.vertexUv3s=l.has(3),l.clear(),Te}function x(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let D in g.defines)b.push(D),b.push(g.defines[D]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let b=d[g.type],D;if(b){let R=Ki[b];D=n1.clone(R.uniforms)}else D=g.uniforms;return D}function C(g,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new uE(t,b,g,s),c.push(D),h.set(b,D)),D}function w(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function S(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:M,acquireProgram:C,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:S}}function mE(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function gE(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function M1(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function b1(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,_,x,m,p){let M=t[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:_,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:p},t[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=_,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=p),e++,M}function l(d,f,_,x,m,p,M){M.reversedDepth===!0&&(m=-m);let C=o(d,f,_,x,m,p);_.transmission>0?i.push(C):_.transparent===!0?s.push(C):n.push(C)}function c(d,f,_,x,m,p){let M=o(d,f,_,x,m,p);_.transmission>0?i.unshift(M):_.transparent===!0?s.unshift(M):n.unshift(M)}function h(d,f){n.length>1&&n.sort(d||gE),i.length>1&&i.sort(f||M1),s.length>1&&s.sort(f||M1)}function u(){for(let d=e,f=t.length;d<f;d++){let _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function _E(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new b1,t.set(i,[a])):s>=r.length?(a=new b1,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function vE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Ke};break;case"SpotLight":n={position:new O,direction:new O,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":n={color:new Ke,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function yE(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}function SE(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ME(t){let e=new vE,n=yE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new dt,a=new dt;function o(c){let h=0,u=0,d=0,f=0,_=0,x=0,m=0,p=0,M=0,C=0,w=0,A=0,S=0,g=0,b=0,D=0;c.sort(SE);for(let N=0,B=c.length;N<B;N++){let I=c[N],k=I.color,H=I.intensity,j=I.distance,V=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xs?V=I.shadow.map.texture:V=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*H,u+=k.g*H,d+=k.b*H;else if(I.isSunLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=n.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[_]=J,i.sunShadowMap[_]=V;let _e=W.getViewportCount();for(let ye=0;ye<_e;ye++)i.sunShadowMatrix[x+ye]=W.getMatrix(ye),i.sunShadowCascade[x+ye]=W._cascadeData[ye];x+=_e,_++}i.sun[f]=Z,f++}else if(I.isDirectionalLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,J=n.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=I.shadow.matrix,A++}i.directional[m]=Z,m++}else if(I.isSpotLight){let Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(k).multiplyScalar(H),Z.distance=j,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[M]=Z;let W=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,W.updateMatrices(I),I.castShadow&&D++),i.spotLightMatrix[M]=W.matrix,I.castShadow){let J=n.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[M]=J,i.spotShadowMap[M]=V,g++}M++}else if(I.isRectAreaLight){let Z=e.get(I);Z.color.copy(k).multiplyScalar(H),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[C]=Z,C++}else if(I.isPointLight){let Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let W=I.shadow,J=n.get(I);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[p]=J,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=I.shadow.matrix,S++}i.point[p]=Z,p++}else if(I.isHemisphereLight){let Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(H),Z.groundColor.copy(I.groundColor).multiplyScalar(H),i.hemi[w]=Z,w++}}C>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==M||R.rectAreaLength!==C||R.hemiLength!==w||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==g||R.numSpotMaps!==b)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=C,i.point.length=p,i.hemi.length=w,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=M,R.rectAreaLength=C,R.hemiLength=w,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=g,R.numSpotMaps=b,i.version=xE++)}function l(c,h){let u=0,d=0,f=0,_=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let w=c[M];if(w.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),u++}else if(w.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(w.isSpotLight){let A=i.spot[_];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),_++}else if(w.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function w1(t){let e=new ME(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bE(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new w1(t),e.set(s,[o])):r>=a.length?(o=new w1(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}function CE(t,e,n){let i=new Bs,s=new je,r=new je,a=new gt,o=new eh,l=new th,c={},h=n.maxTextureSize,u={[Hs]:wn,[wn]:Hs,[cn]:cn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:wE,fragmentShader:EE}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new Hn;_.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bo;let p=this.type;this.render=function(S,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===vv&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bo);let D=t.getRenderTarget(),R=t.getActiveCubeFace(),N=t.getActiveMipmapLevel(),B=t.state;B.setBlending(Mr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let I=p!==this.type;I&&g.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=S.length;k<H;k++){let j=S[k],V=j.shadow;if(V===void 0){ke("WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y));let W=t.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||I===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Aa){if(j.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Vn(s.x,s.y,{format:Xs,type:Mi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),V.map.texture.name=j.name+".shadowMap",V.map.depthTexture=new vs(s.x,s.y,ri),V.map.depthTexture.name=j.name+".shadowMapDepth",V.map.depthTexture.format=Xi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt}else j.isPointLight?(V.map=new Ko(s.x),V.map.depthTexture=new Co(s.x,Si)):(V.map=new Vn(s.x,s.y),V.map.depthTexture=new vs(s.x,s.y,Si)),V.map.depthTexture.name=j.name+".shadowMap",V.map.depthTexture.format=Xi,this.type===Bo?(V.map.depthTexture.compareFunction=W?lp:op,V.map.depthTexture.minFilter=bn,V.map.depthTexture.magFilter=bn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Tt,V.map.depthTexture.magFilter=Tt);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let J=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();j.isPointLight!==!0&&V.updateMatrices(j,b);let _e=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let ye=0;ye<J;ye++){let Je=V.getCamera(ye);if(j.isPointLight){let Y=V.camera,pe=V.matrix,Me=j.distance||Y.far;Me!==Y.far&&(Y.far=Me,Y.updateProjectionMatrix()),Yo.setFromMatrixPosition(j.matrixWorld),Y.position.copy(Yo),xp.copy(Y.position),xp.add(AE[ye]),Y.up.copy(TE[ye]),Y.lookAt(xp),Y.updateMatrixWorld(),pe.makeTranslation(-Yo.x,-Yo.y,-Yo.z),E1.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),V._frustum.setFromProjectionMatrix(E1,Y.coordinateSystem,Y.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)t.setRenderTarget(V.map,ye),t.clear();else{ye===0&&(t.setRenderTarget(V.map),t.clear());let Y=V.getViewport(ye);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}i=V.getFrustum(ye),w(g,b,Je,j,_e,this.type)}V.isPointLightShadow!==!0&&this.type===Aa&&M(V,b),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(D,R,N)};function M(S,g){let b=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Vn(s.x,s.y,{format:Xs,type:Mi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(g,null,b,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(g,null,b,f,x,null)}function C(S,g,b,D){let R=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=R.uuid,I=g.uuid,k=c[B];k===void 0&&(k={},c[B]=k);let H=k[I];H===void 0&&(H=R.clone(),k[I]=H,g.addEventListener("dispose",A)),R=H}if(R.visible=g.visible,R.wireframe=g.wireframe,D===Aa?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:u[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=t.properties.get(R);B.light=b}return R}function w(S,g,b,D,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Aa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let k=e.update(S),H=S.material;if(Array.isArray(H)){let j=k.groups;for(let V=0,Z=j.length;V<Z;V++){let W=j[V],J=H[W.materialIndex];if(J&&J.visible){let _e=C(S,J,D,N);S.onBeforeShadow(t,S,g,b,k,_e,W),t.renderBufferDirect(b,null,k,_e,S,W),S.onAfterShadow(t,S,g,b,k,_e,W)}}}else if(H.visible){let j=C(S,H,D,N);S.onBeforeShadow(t,S,g,b,k,j,null),t.renderBufferDirect(b,null,k,j,S,null),S.onAfterShadow(t,S,g,b,k,j,null)}}let I=S.children;for(let k=0,H=I.length;k<H;k++)w(I[k],g,b,D,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let b in c){let D=c[b],R=S.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function RE(t,e){function n(){let T=!1,X=new gt,ee=null,ne=new gt(0,0,0,0);return{setMask:function(he){ee!==he&&!T&&(t.colorMask(he,he,he,he),ee=he)},setLocked:function(he){T=he},setClear:function(he,ue,Oe,te,Xe){Xe===!0&&(he*=te,ue*=te,Oe*=te),X.set(he,ue,Oe,te),ne.equals(X)===!1&&(t.clearColor(he,ue,Oe,te),ne.copy(X))},reset:function(){T=!1,ee=null,ne.set(-1,0,0,0)}}}function i(){let T=!1,X=!1,ee=null,ne=null,he=null;return{setReversed:function(ue){if(X!==ue){let Oe=e.get("EXT_clip_control");ue?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),X=ue;let te=he;he=null,this.setClear(te)}},getReversed:function(){return X},setTest:function(ue){ue?me(t.DEPTH_TEST):We(t.DEPTH_TEST)},setMask:function(ue){ee!==ue&&!T&&(t.depthMask(ue),ee=ue)},setFunc:function(ue){if(X&&(ue=Jv[ue]),ne!==ue){switch(ue){case Oc:t.depthFunc(t.NEVER);break;case Bc:t.depthFunc(t.ALWAYS);break;case kc:t.depthFunc(t.LESS);break;case _a:t.depthFunc(t.LEQUAL);break;case Gc:t.depthFunc(t.EQUAL);break;case zc:t.depthFunc(t.GEQUAL);break;case Vc:t.depthFunc(t.GREATER);break;case Hc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ne=ue}},setLocked:function(ue){T=ue},setClear:function(ue){he!==ue&&(he=ue,X&&(ue=1-ue),t.clearDepth(ue))},reset:function(){T=!1,ee=null,ne=null,he=null,X=!1}}}function s(){let T=!1,X=null,ee=null,ne=null,he=null,ue=null,Oe=null,te=null,Xe=null;return{setTest:function(Te){T||(Te?me(t.STENCIL_TEST):We(t.STENCIL_TEST))},setMask:function(Te){X!==Te&&!T&&(t.stencilMask(Te),X=Te)},setFunc:function(Te,de,$e){(ee!==Te||ne!==de||he!==$e)&&(t.stencilFunc(Te,de,$e),ee=Te,ne=de,he=$e)},setOp:function(Te,de,$e){(ue!==Te||Oe!==de||te!==$e)&&(t.stencilOp(Te,de,$e),ue=Te,Oe=de,te=$e)},setLocked:function(Te){T=Te},setClear:function(Te){Xe!==Te&&(t.clearStencil(Te),Xe=Te)},reset:function(){T=!1,X=null,ee=null,ne=null,he=null,ue=null,Oe=null,te=null,Xe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,_=[],x=null,m=!1,p=null,M=null,C=null,w=null,A=null,S=null,g=null,b=new Ke(0,0,0),D=0,R=!1,N=null,B=null,I=null,k=null,H=null,j=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,W=t.getParameter(t.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let J=null,_e={},ye=t.getParameter(t.SCISSOR_BOX),Je=t.getParameter(t.VIEWPORT),Y=new gt().fromArray(ye),pe=new gt().fromArray(Je);function Me(T,X,ee,ne){let he=new Uint8Array(4),ue=t.createTexture();t.bindTexture(T,ue),t.texParameteri(T,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(T,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Oe=0;Oe<ee;Oe++)T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY?t.texImage3D(X,0,t.RGBA,1,1,ne,0,t.RGBA,t.UNSIGNED_BYTE,he):t.texImage2D(X+Oe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,he);return ue}let De={};De[t.TEXTURE_2D]=Me(t.TEXTURE_2D,t.TEXTURE_2D,1),De[t.TEXTURE_CUBE_MAP]=Me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[t.TEXTURE_2D_ARRAY]=Me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),De[t.TEXTURE_3D]=Me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(t.DEPTH_TEST),a.setFunc(_a),bt(!1),ai(kf),me(t.CULL_FACE),Ct(Mr);function me(T){h[T]!==!0&&(t.enable(T),h[T]=!0)}function We(T){h[T]!==!1&&(t.disable(T),h[T]=!1)}function Bt(T,X){return T===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===X&&d[t.READ_FRAMEBUFFER]===X?!1:(t.bindFramebuffer(t.FRAMEBUFFER,X),d[t.DRAW_FRAMEBUFFER]=X,d[t.READ_FRAMEBUFFER]=X,!0):d[T]===X?!1:(t.bindFramebuffer(T,X),d[T]=X,!0)}function Fe(T){return T===t.FRAMEBUFFER&&(T=t.DRAW_FRAMEBUFFER),d[T]||null}function ut(T,X){let ee=_,ne=!1;if(T){ee=f.get(X),ee===void 0&&(ee=[],f.set(X,ee));let he=T.textures;if(ee.length!==he.length||ee[0]!==t.COLOR_ATTACHMENT0){for(let ue=0,Oe=he.length;ue<Oe;ue++)ee[ue]=t.COLOR_ATTACHMENT0+ue;ee.length=he.length,ne=!0}}else ee[0]!==t.BACK&&(ee[0]=t.BACK,ne=!0);ne&&t.drawBuffers(ee)}function Mt(T){return x!==T?(t.useProgram(T),x=T,!0):!1}let et={[wr]:t.FUNC_ADD,[xv]:t.FUNC_SUBTRACT,[Sv]:t.FUNC_REVERSE_SUBTRACT};et[Mv]=t.MIN,et[bv]=t.MAX;let sn={[wv]:t.ZERO,[Ev]:t.ONE,[Av]:t.SRC_COLOR,[Vf]:t.SRC_ALPHA,[Lv]:t.SRC_ALPHA_SATURATE,[Pv]:t.DST_COLOR,[Cv]:t.DST_ALPHA,[Tv]:t.ONE_MINUS_SRC_COLOR,[Hf]:t.ONE_MINUS_SRC_ALPHA,[Iv]:t.ONE_MINUS_DST_COLOR,[Rv]:t.ONE_MINUS_DST_ALPHA,[Dv]:t.CONSTANT_COLOR,[Nv]:t.ONE_MINUS_CONSTANT_COLOR,[Fv]:t.CONSTANT_ALPHA,[Uv]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(T,X,ee,ne,he,ue,Oe,te,Xe,Te){if(T===Mr){m===!0&&(We(t.BLEND),m=!1);return}if(m===!1&&(me(t.BLEND),m=!0),T!==yv){if(T!==p||Te!==R){if((M!==wr||A!==wr)&&(t.blendEquation(t.FUNC_ADD),M=wr,A=wr),Te)switch(T){case Ta:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case br:t.blendFunc(t.ONE,t.ONE);break;case Gf:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case zf:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Be("WebGLState: Invalid blending: ",T);break}else switch(T){case Ta:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case br:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Gf:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",T);break}C=null,w=null,S=null,g=null,b.set(0,0,0),D=0,p=T,R=Te}return}he=he||X,ue=ue||ee,Oe=Oe||ne,(X!==M||he!==A)&&(t.blendEquationSeparate(et[X],et[he]),M=X,A=he),(ee!==C||ne!==w||ue!==S||Oe!==g)&&(t.blendFuncSeparate(sn[ee],sn[ne],sn[ue],sn[Oe]),C=ee,w=ne,S=ue,g=Oe),(te.equals(b)===!1||Xe!==D)&&(t.blendColor(te.r,te.g,te.b,Xe),b.copy(te),D=Xe),p=T,R=!1}function Xn(T,X){T.side===cn?We(t.CULL_FACE):me(t.CULL_FACE);let ee=T.side===wn;X&&(ee=!ee),bt(ee),T.blending===Ta&&T.transparent===!1?Ct(Mr):Ct(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let ne=T.stencilWrite;o.setTest(ne),ne&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Ln(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?me(t.SAMPLE_ALPHA_TO_COVERAGE):We(t.SAMPLE_ALPHA_TO_COVERAGE)}function bt(T){N!==T&&(T?t.frontFace(t.CW):t.frontFace(t.CCW),N=T)}function ai(T){T!==gv?(me(t.CULL_FACE),T!==B&&(T===kf?t.cullFace(t.BACK):T===_v?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):We(t.CULL_FACE),B=T}function rn(T){T!==I&&(V&&t.lineWidth(T),I=T)}function Ln(T,X,ee){T?(me(t.POLYGON_OFFSET_FILL),(k!==X||H!==ee)&&(k=X,H=ee,a.getReversed()&&(X=-X,ee=-ee),t.polygonOffset(X,ee))):We(t.POLYGON_OFFSET_FILL)}function $n(T){T?me(t.SCISSOR_TEST):We(t.SCISSOR_TEST)}function qn(T){T===void 0&&(T=t.TEXTURE0+j-1),J!==T&&(t.activeTexture(T),J=T)}function L(T,X,ee){ee===void 0&&(J===null?ee=t.TEXTURE0+j-1:ee=J);let ne=_e[ee];ne===void 0&&(ne={type:void 0,texture:void 0},_e[ee]=ne),(ne.type!==T||ne.texture!==X)&&(J!==ee&&(t.activeTexture(ee),J=ee),t.bindTexture(T,X||De[T]),ne.type=T,ne.texture=X)}function Yn(){let T=_e[J];T!==void 0&&T.type!==void 0&&(t.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function wt(){try{t.compressedTexImage2D(...arguments)}catch(T){Be("WebGLState:",T)}}function Et(){try{t.compressedTexImage3D(...arguments)}catch(T){Be("WebGLState:",T)}}function ae(){try{t.texSubImage2D(...arguments)}catch(T){Be("WebGLState:",T)}}function $t(){try{t.texSubImage3D(...arguments)}catch(T){Be("WebGLState:",T)}}function Ue(){try{t.compressedTexSubImage2D(...arguments)}catch(T){Be("WebGLState:",T)}}function Ve(){try{t.compressedTexSubImage3D(...arguments)}catch(T){Be("WebGLState:",T)}}function E(){try{t.texStorage2D(...arguments)}catch(T){Be("WebGLState:",T)}}function v(){try{t.texStorage3D(...arguments)}catch(T){Be("WebGLState:",T)}}function F(){try{t.texImage2D(...arguments)}catch(T){Be("WebGLState:",T)}}function Q(){try{t.texImage3D(...arguments)}catch(T){Be("WebGLState:",T)}}function K(T){return u[T]!==void 0?u[T]:t.getParameter(T)}function se(T,X){u[T]!==X&&(t.pixelStorei(T,X),u[T]=X)}function oe(T){Y.equals(T)===!1&&(t.scissor(T.x,T.y,T.z,T.w),Y.copy(T))}function $(T){pe.equals(T)===!1&&(t.viewport(T.x,T.y,T.z,T.w),pe.copy(T))}function q(T,X){let ee=c.get(X);ee===void 0&&(ee=new WeakMap,c.set(X,ee));let ne=ee.get(T);ne===void 0&&(ne=t.getUniformBlockIndex(X,T.name),t.uniformBlockBinding(X,ne,ne),ee.set(T,ne))}function re(T,X,ee){let he=c.get(X).get(T);l[he]!==ee&&(t.bindBufferBase(t.UNIFORM_BUFFER,he,ee),l[he]=ee)}function xe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,_e={},d={},l={},f=new WeakMap,_=[],x=null,m=!1,p=null,M=null,C=null,w=null,A=null,S=null,g=null,b=new Ke(0,0,0),D=0,R=!1,N=null,B=null,I=null,k=null,H=null,Y.set(0,0,t.canvas.width,t.canvas.height),pe.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:We,bindFramebuffer:Bt,getBoundFramebuffer:Fe,drawBuffers:ut,useProgram:Mt,setBlending:Ct,setMaterial:Xn,setFlipSided:bt,setCullFace:ai,setLineWidth:rn,setPolygonOffset:Ln,setScissorTest:$n,activeTexture:qn,bindTexture:L,unbindTexture:Yn,compressedTexImage2D:wt,compressedTexImage3D:Et,texImage2D:F,texImage3D:Q,pixelStorei:se,getParameter:K,updateUBOMapping:q,uniformBlockBinding:re,texStorage2D:E,texStorage3D:v,texSubImage2D:ae,texSubImage3D:$t,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ve,scissor:oe,viewport:$,reset:xe}}function PE(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new je,h=new WeakMap,u=new Set,d,f=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return m?new OffscreenCanvas(E,v):vo("canvas")}function M(E,v,F){let Q=1,K=Ve(E);if((K.width>F||K.height>F)&&(Q=F/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let se=Math.floor(Q*K.width),oe=Math.floor(Q*K.height);d===void 0&&(d=p(se,oe));let $=v?p(se,oe):d;return $.width=se,$.height=oe,$.getContext("2d").drawImage(E,0,0,se,oe),ke("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+se+"x"+oe+")."),$}else return"data"in E&&ke("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function C(E){return E.type===ri&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){t.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?t.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(E,v,F,Q,K,se=!1){if(E!==null){if(t[E]!==void 0)return t[E];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;Q&&(oe=e.get("EXT_texture_norm16"),oe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===t.RED&&(F===t.FLOAT&&($=t.R32F),F===t.HALF_FLOAT&&($=t.R16F),F===t.UNSIGNED_BYTE&&($=t.R8),F===t.UNSIGNED_SHORT&&oe&&($=oe.R16_EXT),F===t.SHORT&&oe&&($=oe.R16_SNORM_EXT)),v===t.RED_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.R8UI),F===t.UNSIGNED_SHORT&&($=t.R16UI),F===t.UNSIGNED_INT&&($=t.R32UI),F===t.BYTE&&($=t.R8I),F===t.SHORT&&($=t.R16I),F===t.INT&&($=t.R32I)),v===t.RG&&(F===t.FLOAT&&($=t.RG32F),F===t.HALF_FLOAT&&($=t.RG16F),F===t.UNSIGNED_BYTE&&($=t.RG8),F===t.UNSIGNED_SHORT&&oe&&($=oe.RG16_EXT),F===t.SHORT&&oe&&($=oe.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RG8UI),F===t.UNSIGNED_SHORT&&($=t.RG16UI),F===t.UNSIGNED_INT&&($=t.RG32UI),F===t.BYTE&&($=t.RG8I),F===t.SHORT&&($=t.RG16I),F===t.INT&&($=t.RG32I)),v===t.RGB_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RGB8UI),F===t.UNSIGNED_SHORT&&($=t.RGB16UI),F===t.UNSIGNED_INT&&($=t.RGB32UI),F===t.BYTE&&($=t.RGB8I),F===t.SHORT&&($=t.RGB16I),F===t.INT&&($=t.RGB32I)),v===t.RGBA_INTEGER&&(F===t.UNSIGNED_BYTE&&($=t.RGBA8UI),F===t.UNSIGNED_SHORT&&($=t.RGBA16UI),F===t.UNSIGNED_INT&&($=t.RGBA32UI),F===t.BYTE&&($=t.RGBA8I),F===t.SHORT&&($=t.RGBA16I),F===t.INT&&($=t.RGBA32I)),v===t.RGB&&(F===t.UNSIGNED_SHORT&&oe&&($=oe.RGB16_EXT),F===t.SHORT&&oe&&($=oe.RGB16_SNORM_EXT),F===t.UNSIGNED_INT_5_9_9_9_REV&&($=t.RGB9_E5),F===t.UNSIGNED_INT_10F_11F_11F_REV&&($=t.R11F_G11F_B10F)),v===t.RGBA){let q=se?_o:it.getTransfer(K);F===t.FLOAT&&($=t.RGBA32F),F===t.HALF_FLOAT&&($=t.RGBA16F),F===t.UNSIGNED_BYTE&&($=q===ht?t.SRGB8_ALPHA8:t.RGBA8),F===t.UNSIGNED_SHORT&&oe&&($=oe.RGBA16_EXT),F===t.SHORT&&oe&&($=oe.RGBA16_SNORM_EXT),F===t.UNSIGNED_SHORT_4_4_4_4&&($=t.RGBA4),F===t.UNSIGNED_SHORT_5_5_5_1&&($=t.RGB5_A1)}return($===t.R16F||$===t.R32F||$===t.RG16F||$===t.RG32F||$===t.RGBA16F||$===t.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function g(E,v){let F;return E?v===null||v===Si||v===Ar?F=t.DEPTH24_STENCIL8:v===ri?F=t.DEPTH32F_STENCIL8:v===Ca&&(F=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Si||v===Ar?F=t.DEPTH_COMPONENT24:v===ri?F=t.DEPTH_COMPONENT32F:v===Ca&&(F=t.DEPTH_COMPONENT16),F}function b(E,v){return C(E)===!0||E.isFramebufferTexture&&E.minFilter!==Tt&&E.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function D(E){let v=new WeakRef(E);i.get(E).__ref=v,_.add(v),x.register(E,v,v)}function R(E){let v=i.get(E).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function N(E){I(E.target)}function B(E){k(E.target)}function I(E){E.removeEventListener("dispose",N),R(E),j(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function k(E){E.removeEventListener("dispose",B),R(E),Z(E)}function H(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?k(v):I(v))}_.clear(),u.clear()}function j(E){let v=i.get(E);if(v.__webglInit===void 0)return;let F=E.source,Q=f.get(F);if(Q){let K=Q[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&V(E),Object.keys(Q).length===0&&f.delete(F)}i.remove(E)}function V(E){let v=i.get(E);t.deleteTexture(v.__webglTexture);let F=E.source,Q=f.get(F);delete Q[v.__cacheKey],a.memory.textures--}function Z(E){let v=i.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let F=E.depthTexture;if(F&&F.renderTarget===E&&I(F),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let se=0;se<v.__webglFramebuffer[K].length;se++)t.deleteFramebuffer(v.__webglFramebuffer[K][se]);else t.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)t.deleteFramebuffer(v.__webglFramebuffer[K]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let Q=E.textures;for(let K=0,se=Q.length;K<se;K++){let oe=i.get(Q[K]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(Q[K])}i.remove(E)}let W=0;function J(){W=0}function _e(){return W}function ye(E){W=E}function Je(){let E=W;return E>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Y(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function pe(E,v){let F=i.get(E);if(E.isVideoTexture&&$t(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let Q=E.image;if(Q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(F,E,v);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,F.__webglTexture,t.TEXTURE0+v)}function Me(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ct(F,E,v);return}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,F.__webglTexture,t.TEXTURE0+v)}function De(E,v){let F=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Ct(F,E,v);return}n.bindTexture(t.TEXTURE_3D,F.__webglTexture,t.TEXTURE0+v)}function me(E,v){let F=i.get(E);if(E.version>0&&F.__version!==E.version){Xn(F,E,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+v)}let We={[Wc]:t.REPEAT,[Hi]:t.CLAMP_TO_EDGE,[Xc]:t.MIRRORED_REPEAT},Bt={[Tt]:t.NEAREST,[ph]:t.NEAREST_MIPMAP_NEAREST,[Qf]:t.NEAREST_MIPMAP_LINEAR,[bn]:t.LINEAR,[kv]:t.LINEAR_MIPMAP_NEAREST,[Er]:t.LINEAR_MIPMAP_LINEAR},Fe={[Hv]:t.NEVER,[cp]:t.ALWAYS,[Wv]:t.LESS,[op]:t.LEQUAL,[Xv]:t.EQUAL,[lp]:t.GEQUAL,[$v]:t.GREATER,[qv]:t.NOTEQUAL};function ut(E,v){let F=v.magFilter,Q=v.minFilter;if(v.type===ri&&v.format!==Xi&&v.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((F!==Tt||Q!==Tt&&Q!==ph)&&Wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=Tt,Q=Q!==Tt&&Q!==bn&&v.mipmaps.length>0?ph:Tt),t.texParameteri(E,t.TEXTURE_WRAP_S,We[v.wrapS]),t.texParameteri(E,t.TEXTURE_WRAP_T,We[v.wrapT]),(E===t.TEXTURE_3D||E===t.TEXTURE_2D_ARRAY)&&t.texParameteri(E,t.TEXTURE_WRAP_R,We[v.wrapR]),t.texParameteri(E,t.TEXTURE_MAG_FILTER,Bt[F]),t.texParameteri(E,t.TEXTURE_MIN_FILTER,Bt[Q]),v.compareFunction&&(t.texParameteri(E,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(E,t.TEXTURE_COMPARE_FUNC,Fe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Tt||v.minFilter!==Qf&&v.minFilter!==Er||v.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Mt(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),D(v));let Q=v.source,K=f.get(Q);K===void 0&&(K={},f.set(Q,K));let se=Y(v);if(se!==E.__cacheKey){K[se]===void 0&&(K[se]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[se].usedTimes++;let oe=K[E.__cacheKey];oe!==void 0&&(K[E.__cacheKey].usedTimes--,oe.usedTimes===0&&V(v)),E.__cacheKey=se,E.__webglTexture=K[se].texture}return F}function et(E,v,F){return Math.floor(Math.floor(E/F)/v)}function sn(E,v,F,Q){let se=E.updateRanges;if(se.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,F,Q,v.data);else{se.sort((xe,T)=>xe.start-T.start);let oe=0;for(let xe=1;xe<se.length;xe++){let T=se[oe],X=se[xe],ee=T.start+T.count,ne=et(X.start,v.width,4),he=et(T.start,v.width,4);X.start<=ee+1&&ne===he&&et(X.start+X.count-1,v.width,4)===ne?T.count=Math.max(T.count,X.start+X.count-T.start):(++oe,se[oe]=X)}se.length=oe+1;let $=n.getParameter(t.UNPACK_ROW_LENGTH),q=n.getParameter(t.UNPACK_SKIP_PIXELS),re=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let xe=0,T=se.length;xe<T;xe++){let X=se[xe],ee=Math.floor(X.start/4),ne=Math.ceil(X.count/4),he=ee%v.width,ue=Math.floor(ee/v.width),Oe=ne,te=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,he),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue),n.texSubImage2D(t.TEXTURE_2D,0,he,ue,Oe,te,F,Q,v.data)}E.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,$),n.pixelStorei(t.UNPACK_SKIP_PIXELS,q),n.pixelStorei(t.UNPACK_SKIP_ROWS,re)}}function Ct(E,v,F){let Q=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Q=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Q=t.TEXTURE_3D);let K=Mt(E,v),se=v.source;n.bindTexture(Q,E.__webglTexture,t.TEXTURE0+F);let oe=i.get(se);if(se.version!==oe.__version||K===!0){if(n.activeTexture(t.TEXTURE0+F),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let te=it.getPrimaries(it.workingColorSpace),Xe=v.colorSpace===Ss?null:it.getPrimaries(v.colorSpace),Te=v.colorSpace===Ss||te===Xe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let q=M(v.image,!1,s.maxTextureSize);q=Ue(v,q);let re=r.convert(v.format,v.colorSpace),xe=r.convert(v.type),T=S(v.internalFormat,re,xe,v.normalized,v.colorSpace,v.isVideoTexture);ut(Q,v);let X,ee=v.mipmaps,ne=v.isVideoTexture!==!0,he=oe.__version===void 0||K===!0,ue=se.dataReady,Oe=b(v,q);if(v.isDepthTexture)T=g(v.format===Yi,v.type),he&&(ne?n.texStorage2D(t.TEXTURE_2D,1,T,q.width,q.height):n.texImage2D(t.TEXTURE_2D,0,T,q.width,q.height,0,re,xe,null));else if(v.isDataTexture)if(ee.length>0){ne&&he&&n.texStorage2D(t.TEXTURE_2D,Oe,T,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,xe,X.data):n.texImage2D(t.TEXTURE_2D,te,T,X.width,X.height,0,re,xe,X.data);v.generateMipmaps=!1}else ne?(he&&n.texStorage2D(t.TEXTURE_2D,Oe,T,q.width,q.height),ue&&sn(v,q,re,xe)):n.texImage2D(t.TEXTURE_2D,0,T,q.width,q.height,0,re,xe,q.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,T,ee[0].width,ee[0].height,q.depth);for(let te=0,Xe=ee.length;te<Xe;te++)if(X=ee[te],v.format!==bi)if(re!==null)if(ne){if(ue)if(v.layerUpdates.size>0){let Te=_p(X.width,X.height,v.format,v.type);for(let de of v.layerUpdates){let $e=X.data.subarray(de*Te/X.data.BYTES_PER_ELEMENT,(de+1)*Te/X.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,de,X.width,X.height,1,re,$e)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,q.depth,re,X.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,te,T,X.width,X.height,q.depth,0,X.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,te,0,0,0,X.width,X.height,q.depth,re,xe,X.data):n.texImage3D(t.TEXTURE_2D_ARRAY,te,T,X.width,X.height,q.depth,0,re,xe,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ne&&he&&n.texStorage2D(t.TEXTURE_2D,Oe,T,ee[0].width,ee[0].height);for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],v.format!==bi?re!==null?ne?ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,X.data):n.compressedTexImage2D(t.TEXTURE_2D,te,T,X.width,X.height,0,X.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,X.width,X.height,re,xe,X.data):n.texImage2D(t.TEXTURE_2D,te,T,X.width,X.height,0,re,xe,X.data)}else if(v.isDataArrayTexture)if(ne){if(he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Oe,T,q.width,q.height,q.depth),ue)if(v.layerUpdates.size>0){let te=_p(q.width,q.height,v.format,v.type);for(let Xe of v.layerUpdates){let Te=q.data.subarray(Xe*te/q.data.BYTES_PER_ELEMENT,(Xe+1)*te/q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Xe,q.width,q.height,1,re,xe,Te)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,re,xe,q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,T,q.width,q.height,q.depth,0,re,xe,q.data);else if(v.isData3DTexture)ne?(he&&n.texStorage3D(t.TEXTURE_3D,Oe,T,q.width,q.height,q.depth),ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,re,xe,q.data)):n.texImage3D(t.TEXTURE_3D,0,T,q.width,q.height,q.depth,0,re,xe,q.data);else if(v.isFramebufferTexture){if(he)if(ne)n.texStorage2D(t.TEXTURE_2D,Oe,T,q.width,q.height);else{let te=q.width,Xe=q.height;for(let Te=0;Te<Oe;Te++)n.texImage2D(t.TEXTURE_2D,Te,T,te,Xe,0,re,xe,null),te>>=1,Xe>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let te=t.canvas;if(te.getAttribute("content")!=="drawable"&&te.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==te){te.appendChild(q),u.add(v),te.onpaint=$e=>{let kt=$e.changedElements;for(let oi of u)kt.includes(oi.image)&&(oi.needsUpdate=!0)},te.requestPaint();return}let Xe;try{Xe=te.getElementImageDefaultSize(q)}catch($e){if($e.name!=="InvalidStateError")throw $e;te.requestPaint();return}let Te=Math.ceil(Xe.width),de=Math.ceil(Xe.height);if(Te===0||de===0)return;(he||E.__width!==Te||E.__height!==de)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Te,de,0,t.RGBA,t.UNSIGNED_BYTE,null),E.__width=Te,E.__height=de),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,q,{width:Te,height:de}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ee.length>0){if(ne&&he){let te=Ve(ee[0]);n.texStorage2D(t.TEXTURE_2D,Oe,T,te.width,te.height)}for(let te=0,Xe=ee.length;te<Xe;te++)X=ee[te],ne?ue&&n.texSubImage2D(t.TEXTURE_2D,te,0,0,re,xe,X):n.texImage2D(t.TEXTURE_2D,te,T,re,xe,X);v.generateMipmaps=!1}else if(ne){if(he){let te=Ve(q);n.texStorage2D(t.TEXTURE_2D,Oe,T,te.width,te.height)}ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,re,xe,q)}else n.texImage2D(t.TEXTURE_2D,0,T,re,xe,q);C(v)&&v.mipmapsAutoUpdate===!0&&w(Q),oe.__version=se.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Xn(E,v,F){if(v.image.length!==6)return;let Q=Mt(E,v),K=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,E.__webglTexture,t.TEXTURE0+F);let se=i.get(K);if(K.version!==se.__version||Q===!0){n.activeTexture(t.TEXTURE0+F);let oe=it.getPrimaries(it.workingColorSpace),$=v.colorSpace===Ss?null:it.getPrimaries(v.colorSpace),q=v.colorSpace===Ss||oe===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let re=v.isCompressedTexture||v.image[0].isCompressedTexture,xe=v.image[0]&&v.image[0].isDataTexture,T=[];for(let de=0;de<6;de++)!re&&!xe?T[de]=M(v.image[de],!0,s.maxCubemapSize):T[de]=xe?v.image[de].image:v.image[de],T[de]=Ue(v,T[de]);let X=T[0],ee=r.convert(v.format,v.colorSpace),ne=r.convert(v.type),he=S(v.internalFormat,ee,ne,v.normalized,v.colorSpace),ue=v.isVideoTexture!==!0,Oe=se.__version===void 0||Q===!0,te=K.dataReady,Xe=b(v,X);ut(t.TEXTURE_CUBE_MAP,v);let Te;if(v.isDepthTexture){if(he=g(v.format===Yi,v.type),Oe)if(ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,he,X.width,X.height);else for(let de=0;de<6;de++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,X.width,X.height,0,ee,ne,null)}else if(re){ue&&Oe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,X.width,X.height);for(let de=0;de<6;de++){Te=T[de].mipmaps;for(let $e=0;$e<Te.length;$e++){let kt=Te[$e];v.format!==bi?ee!==null?ue?te&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,0,0,kt.width,kt.height,ee,kt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,he,kt.width,kt.height,0,kt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,0,0,kt.width,kt.height,ee,ne,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e,he,kt.width,kt.height,0,ee,ne,kt.data)}}}else{if(Te=v.mipmaps,ue&&Oe){Te.length>0&&Xe++;let de=Ve(T[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Xe,he,de.width,de.height)}for(let de=0;de<6;de++)if(xe){ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,T[de].width,T[de].height,ee,ne,T[de].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,T[de].width,T[de].height,0,ee,ne,T[de].data);for(let $e=0;$e<Te.length;$e++){let oi=Te[$e].image[de].image;ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,0,0,oi.width,oi.height,ee,ne,oi.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,he,oi.width,oi.height,0,ee,ne,oi.data)}}else{ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ee,ne,T[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,ee,ne,T[de]);for(let $e=0;$e<Te.length;$e++){let kt=Te[$e];ue?te&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,0,0,ee,ne,kt.image[de]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+de,$e+1,he,ee,ne,kt.image[de])}}}C(v)&&v.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),se.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bt(E,v,F,Q,K,se){let oe=r.convert(F.format,F.colorSpace),$=r.convert(F.type),q=S(F.internalFormat,oe,$,F.normalized,F.colorSpace),re=i.get(v),xe=i.get(F);if(xe.__renderTarget=v,!re.__hasExternalTextures){let T=Math.max(1,v.width>>se),X=Math.max(1,v.height>>se);K===t.TEXTURE_3D||K===t.TEXTURE_2D_ARRAY?n.texImage3D(K,se,q,T,X,v.depth,0,oe,$,null):n.texImage2D(K,se,q,T,X,0,oe,$,null)}n.bindFramebuffer(t.FRAMEBUFFER,E),ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,Q,K,xe.__webglTexture,0,Et(v)):(K===t.TEXTURE_2D||K>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,Q,K,xe.__webglTexture,se),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ai(E,v,F){if(t.bindRenderbuffer(t.RENDERBUFFER,E),v.depthBuffer){let Q=v.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,se=g(v.stencilBuffer,K),oe=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),se,v.width,v.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),se,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,se,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,E)}else{let Q=v.textures;for(let K=0;K<Q.length;K++){let se=Q[K],oe=r.convert(se.format,se.colorSpace),$=r.convert(se.type),q=S(se.internalFormat,oe,$,se.normalized,se.colorSpace);ae(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Et(v),q,v.width,v.height):F?t.renderbufferStorageMultisample(t.RENDERBUFFER,Et(v),q,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,q,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function rn(E,v,F){let Q=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(v.depthTexture);K.__renderTarget=v;let se=Q?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||se.width!==v.width||se.height!==v.height)&&(se.width=v.width,se.height=v.height,v.depthTexture.needsUpdate=!0),Q?me(v.depthTexture,0):pe(v.depthTexture,0);let oe=K.__webglTexture,$=Et(v),q=Q?t.TEXTURE_CUBE_MAP_POSITIVE_X+F:t.TEXTURE_2D,re=v.depthTexture.format===Yi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xi)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,q,oe,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,re,q,oe,0);else if(v.depthTexture.format===Yi)ae(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,q,oe,0,$):t.framebufferTexture2D(t.FRAMEBUFFER,re,q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(E){let v=i.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Q){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=Q}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)rn(v.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?rn(v.__webglFramebuffer[0],E,0):rn(v.__webglFramebuffer,E,0);else if(F){v.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[Q]),v.__webglDepthbuffer[Q]===void 0)v.__webglDepthbuffer[Q]=t.createRenderbuffer(),ai(v.__webglDepthbuffer[Q],E,!1);else{let K=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer[Q];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,se)}}else if(E.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),ai(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,K,t.RENDERBUFFER,se)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function $n(E,v,F){let Q=i.get(E);v!==void 0&&bt(Q.__webglFramebuffer,E,E.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),F!==void 0&&Ln(E)}function qn(E){let v=E.texture,F=i.get(E),Q=i.get(v);E.addEventListener("dispose",B),D(E);let K=E.textures,se=E.isWebGLCubeRenderTarget===!0,oe=K.length>1;if(oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=t.createTexture()),Q.__version=v.version,a.memory.textures++),se){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let q=0;q<v.mipmaps.length;q++)F.__webglFramebuffer[$][q]=t.createFramebuffer()}else F.__webglFramebuffer[$]=t.createFramebuffer()}else{if(v.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)F.__webglFramebuffer[$]=t.createFramebuffer()}else F.__webglFramebuffer=t.createFramebuffer();if(oe)for(let $=0,q=K.length;$<q;$++){let re=i.get(K[$]);re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture(),a.memory.textures++)}if(E.samples>0&&ae(E)===!1){F.__webglMultisampledFramebuffer=t.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let q=K[$];F.__webglColorRenderbuffer[$]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let re=r.convert(q.format,q.colorSpace),xe=r.convert(q.type),T=S(q.internalFormat,re,xe,q.normalized,q.colorSpace,E.isXRRenderTarget===!0),X=Et(E);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,T,E.width,E.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$,t.RENDERBUFFER,F.__webglColorRenderbuffer[$])}t.bindRenderbuffer(t.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=t.createRenderbuffer(),ai(F.__webglDepthRenderbuffer,E,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){n.bindTexture(t.TEXTURE_CUBE_MAP,Q.__webglTexture),ut(t.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)bt(F.__webglFramebuffer[$][q],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,q);else bt(F.__webglFramebuffer[$],E,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(v)?w(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(oe){for(let $=0,q=K.length;$<q;$++){let re=K[$],xe=i.get(re),T=t.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(T=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(T,xe.__webglTexture),ut(T,re),bt(F.__webglFramebuffer,E,re,t.COLOR_ATTACHMENT0+$,T,0),C(re)&&w(T)}n.unbindTexture()}else{let $=t.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&($=E.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,Q.__webglTexture),ut($,v),v.mipmaps.length>0)for(let q=0;q<v.mipmaps.length;q++)bt(F.__webglFramebuffer[q],E,v,t.COLOR_ATTACHMENT0,$,q);else bt(F.__webglFramebuffer,E,v,t.COLOR_ATTACHMENT0,$,0);C(v)?w($):v.mipmaps.length>0&&t.texParameteri($,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}E.depthBuffer&&Ln(E)}function L(E){let v=E.textures;for(let F=0,Q=v.length;F<Q;F++){let K=v[F];if(C(K)&&K.mipmapsAutoUpdate===!0){let se=A(E),oe=i.get(K).__webglTexture;n.bindTexture(se,oe),w(se),n.unbindTexture()}}}let Yn=[];function wt(E){if(E.samples>0){if(ae(E)===!1){let v=E.textures,F=E.width,Q=E.height,K=t.COLOR_BUFFER_BIT,se=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(E),$=v.length>1;if($)for(let re=0;re<v.length;re++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<v.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=t.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=t.STENCIL_BUFFER_BIT)),$){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let xe=i.get(v[re]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,xe,0)}t.blitFramebuffer(0,0,F,Q,0,0,F,Q,K,t.NEAREST),l===!0&&(Yn.length=0,Yn.push(t.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Yn.push(se),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Yn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$)for(let re=0;re<v.length;re++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let xe=i.get(v[re]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.TEXTURE_2D,xe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function Et(E){return Math.min(s.maxSamples,E.samples)}function ae(E){let v=i.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $t(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ue(E,v){let F=E.colorSpace,Q=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==go&&F!==Ss&&(it.getTransfer(F)===ht?(Q!==bi||K!==In)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",F)),v}function Ve(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=J,this.getTextureUnits=_e,this.setTextureUnits=ye,this.setTexture2D=pe,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=me,this.rebindTextures=$n,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ae,this.dispose=H}function IE(t,e){function n(i,s=Ss){let r,a=it.getTransfer(s);if(i===In)return t.UNSIGNED_BYTE;if(i===gh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===_h)return t.UNSIGNED_SHORT_5_5_5_1;if(i===np)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ip)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ep)return t.BYTE;if(i===tp)return t.SHORT;if(i===Ca)return t.UNSIGNED_SHORT;if(i===mh)return t.INT;if(i===Si)return t.UNSIGNED_INT;if(i===ri)return t.FLOAT;if(i===Mi)return t.HALF_FLOAT;if(i===sp)return t.ALPHA;if(i===rp)return t.RGB;if(i===bi)return t.RGBA;if(i===Xi)return t.DEPTH_COMPONENT;if(i===Yi)return t.DEPTH_STENCIL;if(i===ap)return t.RED;if(i===vh)return t.RED_INTEGER;if(i===Xs)return t.RG;if(i===yh)return t.RG_INTEGER;if(i===xh)return t.RGBA_INTEGER;if(i===zo||i===Vo||i===Ho||i===Wo)if(a===ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Mh||i===bh||i===wh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Mh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Eh||i===Ah||i===Th||i===Ch||i===Rh||i===Xo||i===Ph)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Eh||i===Ah)return a===ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Th)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ch)return r.COMPRESSED_R11_EAC;if(i===Rh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Xo)return r.COMPRESSED_RG11_EAC;if(i===Ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ih||i===Lh||i===Dh||i===Nh||i===Fh||i===Uh||i===Oh||i===Bh||i===kh||i===Gh||i===zh||i===Vh||i===Hh||i===Wh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ih)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return a===ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===$h||i===qh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xh)return a===ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yh||i===jh||i===$o||i===Kh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}function FE(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,pp(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,C,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,C):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),C=M.envMap,w=M.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(NE.makeRotationFromEuler(w)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(U1),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,C){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=C*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function UE(t,e,n,i){let s={},r={};function a(M,C){let w=C.program;i.uniformBlockBinding(M,w,s[M.id])}function o(M,C){let w=s[M.id];w===void 0&&(_(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",m));let A=C.program;i.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let C=t.createBuffer(),w=M.__size,A=M.usage;return t.bindBuffer(t.UNIFORM_BUFFER,C),t.bufferData(t.UNIFORM_BUFFER,w,A),t.bindBuffer(t.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],w=M.uniforms,A=M.__cache;t.bindBuffer(t.UNIFORM_BUFFER,C);for(let S=0,g=w.length;S<g;S++){let b=w[S];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],S,D,A);else h(b,S,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(M,C,w,A){if(d(M,C,w,A)===!0){let S=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let D=0;D<g.length;D++){let R=g[D],N=x(R,!0);u(R,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,S,M.__data)}}function u(M,C,w){typeof M=="number"||typeof M=="boolean"?C[w]=M:M.isMatrix3?(C[w]=M.elements[0],C[w+1]=M.elements[1],C[w+2]=M.elements[2],C[w+3]=0,C[w+4]=M.elements[3],C[w+5]=M.elements[4],C[w+6]=M.elements[5],C[w+7]=0,C[w+8]=M.elements[6],C[w+9]=M.elements[7],C[w+10]=M.elements[8],C[w+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-w),w):M.toArray(C,w)}function d(M,C,w,A){let S=M.value,g=C+"_"+w;if(Array.isArray(S)){A[g]===void 0&&(A[g]=[]);let b=A[g],D=!1;for(let R=0;R<S.length;R++)f(S[R],b,R)===!0&&(D=!0);return D}return f(S,A,g)}function f(M,C,w){if(C[w]===void 0)return typeof M=="number"||typeof M=="boolean"?C[w]=M:ArrayBuffer.isView(M)?C[w]=M.slice():C[w]=M.clone(),!0;{let A=C[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return C[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function _(M){let C=M.uniforms,w=0,A=16;for(let g=0,b=C.length;g<b;g++){let D=Array.isArray(C[g])?C[g]:[C[g]];for(let R=0,N=D.length;R<N;R++){let B=D[R],I=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(C[g])||Array.isArray(B.value),H=w;for(let V=0,Z=I.length;V<Z;V++){let W=I[V],J=x(W,k),_e=w%A,ye=_e%J.boundary,Je=_e+ye;w+=ye,Je!==0&&A-Je<J.storage&&(w+=A-Je),V===0&&(H=w),w+=J.storage}let j=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new j((w-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let S=w%A;return S>0&&(w+=A-S),M.__size=w,M.__cache={},this}function x(M,C){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(M){let C=M.target;C.removeEventListener("dispose",m),t.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let M in s)t.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}function BE(){return ji===null&&(ji=new Zc(OE,16,16,Xs,Mi),ji.name="DFG_LUT",ji.minFilter=bn,ji.magFilter=bn,ji.wrapS=Hi,ji.wrapT=Hi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var JS,QS,eM,tM,nM,iM,sM,rM,aM,oM,lM,cM,hM,uM,dM,fM,pM,mM,gM,_M,vM,yM,xM,SM,MM,bM,wM,EM,AM,TM,CM,RM,PM,IM,LM,DM,NM,FM,UM,OM,BM,kM,GM,zM,VM,HM,WM,XM,$M,qM,YM,jM,KM,ZM,JM,QM,e3,t3,n3,i3,s3,r3,a3,o3,l3,c3,h3,u3,d3,f3,p3,m3,g3,_3,v3,y3,x3,S3,M3,b3,w3,E3,A3,T3,C3,R3,P3,I3,L3,D3,N3,F3,U3,O3,B3,k3,G3,z3,V3,H3,W3,X3,$3,q3,Y3,j3,K3,Z3,J3,Q3,eb,tb,nb,ib,sb,rb,ab,ob,lb,cb,hb,ub,db,fb,pb,mb,gb,_b,vb,yb,xb,Sb,Mb,bb,wb,Eb,Ab,Tb,Cb,Rb,Pb,qe,Ko,tu,Ib,o1,Lb,Sp,fe,Ki,Qh,Nb,T1,l1,Gb,zb,C1,R1,Vb,Hb,Wb,iu,tw,P1,I1,L1,D1,N1,F1,c1,h1,u1,d1,f1,Mp,bp,wp,yp,Pa,Ww,Xw,g1,jw,eu,tE,iE,rE,oE,cE,dE,Ap,Tp,xE,wE,EE,AE,TE,E1,Yo,xp,LE,DE,Cp,Rp,NE,U1,OE,ji,su,ou=Yt(()=>{vp();vp();JS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QS=`#ifdef USE_ALPHAHASH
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
#endif`,eM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sM=`#ifdef USE_AOMAP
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
#endif`,rM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aM=`#ifdef USE_BATCHING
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
#endif`,oM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uM=`#ifdef USE_IRIDESCENCE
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
#endif`,dM=`#ifdef USE_BUMPMAP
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
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,yM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SM=`#define PI 3.141592653589793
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
} // validated`,MM=`vec3 transformedNormal = objectNormal;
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
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,EM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TM="gl_FragColor = linearToOutputTexel( gl_FragColor );",CM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RM=`#ifdef USE_ENVMAP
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
#endif`,PM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,IM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,DM=`#ifdef USE_ENVMAP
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
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,FM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,kM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,GM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HM=`#ifdef USE_ANISOTROPY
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
#endif`,WM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$M=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YM=`PhysicalMaterial material;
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
#endif`,jM=`uniform sampler2D dfgLUT;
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
}`,KM=`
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
#endif`,ZM=`#if defined( RE_IndirectDiffuse )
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
#endif`,JM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,e3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o3=`#if defined( USE_POINTS_UV )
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
#endif`,l3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u3=`#if defined( USE_MORPHCOLORS )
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
#endif`,d3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`#ifdef USE_MORPHTARGETS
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
#endif`,p3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x3=`#ifdef USE_NORMALMAP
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
#endif`,S3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,M3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,I3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U3=`float getShadowMask() {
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
}`,O3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,B3=`#ifdef USE_SKINNING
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
#endif`,k3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,G3=`#ifdef USE_SKINNING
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
#endif`,z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,H3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X3=`#ifdef USE_TRANSMISSION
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
#endif`,$3=`#ifdef USE_TRANSMISSION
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J3=`uniform sampler2D t2D;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,sb=`#if DEPTH_PACKING == 3200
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
}`,rb=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,hb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,db=`uniform vec3 diffuse;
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
}`,fb=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,_b=`#define NORMAL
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
}`,vb=`#define NORMAL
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
}`,yb=`#define PHONG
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
}`,xb=`#define PHONG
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
}`,Sb=`#define STANDARD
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
}`,Mb=`#define STANDARD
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
}`,bb=`#define TOON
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
}`,wb=`#define TOON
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
}`,Eb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Cb=`uniform vec3 color;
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
}`,Rb=`uniform float rotation;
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
}`,Pb=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:JS,alphahash_pars_fragment:QS,alphamap_fragment:eM,alphamap_pars_fragment:tM,alphatest_fragment:nM,alphatest_pars_fragment:iM,aomap_fragment:sM,aomap_pars_fragment:rM,batching_pars_vertex:aM,batching_vertex:oM,begin_vertex:lM,beginnormal_vertex:cM,bsdfs:hM,iridescence_fragment:uM,bumpmap_pars_fragment:dM,clipping_planes_fragment:fM,clipping_planes_pars_fragment:pM,clipping_planes_pars_vertex:mM,clipping_planes_vertex:gM,color_fragment:_M,color_pars_fragment:vM,color_pars_vertex:yM,color_vertex:xM,common:SM,defaultnormal_vertex:MM,displacementmap_pars_vertex:bM,displacementmap_vertex:wM,emissivemap_fragment:EM,emissivemap_pars_fragment:AM,colorspace_fragment:TM,colorspace_pars_fragment:CM,envmap_fragment:RM,envmap_common_pars_fragment:PM,envmap_pars_fragment:IM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:HM,envmap_vertex:DM,fog_vertex:NM,fog_pars_vertex:FM,fog_fragment:UM,fog_pars_fragment:OM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:kM,lights_lambert_fragment:GM,lights_lambert_pars_fragment:zM,lights_pars_begin:VM,lights_toon_fragment:WM,lights_toon_pars_fragment:XM,lights_phong_fragment:$M,lights_phong_pars_fragment:qM,lights_physical_fragment:YM,lights_physical_pars_fragment:jM,lights_fragment_begin:KM,lights_fragment_maps:ZM,lights_fragment_end:JM,lightprobes_pars_fragment:QM,logdepthbuf_fragment:e3,logdepthbuf_pars_fragment:t3,logdepthbuf_pars_vertex:n3,logdepthbuf_vertex:i3,map_fragment:s3,map_pars_fragment:r3,map_particle_fragment:a3,map_particle_pars_fragment:o3,metalnessmap_fragment:l3,metalnessmap_pars_fragment:c3,morphinstance_vertex:h3,morphcolor_vertex:u3,morphnormal_vertex:d3,morphtarget_pars_vertex:f3,morphtarget_vertex:p3,normal_fragment_begin:m3,normal_fragment_maps:g3,normal_pars_fragment:_3,normal_pars_vertex:v3,normal_vertex:y3,normalmap_pars_fragment:x3,clearcoat_normal_fragment_begin:S3,clearcoat_normal_fragment_maps:M3,clearcoat_pars_fragment:b3,iridescence_pars_fragment:w3,opaque_fragment:E3,packing:A3,premultiplied_alpha_fragment:T3,project_vertex:C3,dithering_fragment:R3,dithering_pars_fragment:P3,roughnessmap_fragment:I3,roughnessmap_pars_fragment:L3,shadowmap_pars_fragment:D3,shadowmap_pars_vertex:N3,shadowmap_vertex:F3,shadowmask_pars_fragment:U3,skinbase_vertex:O3,skinning_pars_vertex:B3,skinning_vertex:k3,skinnormal_vertex:G3,specularmap_fragment:z3,specularmap_pars_fragment:V3,tonemapping_fragment:H3,tonemapping_pars_fragment:W3,transmission_fragment:X3,transmission_pars_fragment:$3,uv_pars_fragment:q3,uv_pars_vertex:Y3,uv_vertex:j3,worldpos_vertex:K3,background_vert:Z3,background_frag:J3,backgroundCube_vert:Q3,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:sb,distance_vert:rb,distance_frag:ab,equirect_vert:ob,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:hb,meshbasic_vert:ub,meshbasic_frag:db,meshlambert_vert:fb,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:_b,meshnormal_frag:vb,meshphong_vert:yb,meshphong_frag:xb,meshphysical_vert:Sb,meshphysical_frag:Mb,meshtoon_vert:bb,meshtoon_frag:wb,points_vert:Eb,points_frag:Ab,shadow_vert:Tb,shadow_frag:Cb,sprite_vert:Rb,sprite_frag:Pb},Ko=class extends Vn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new To(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Mr});r.uniforms.tEquirect.value=n;let a=new Xt(s,r),o=n.minFilter;return n.minFilter===Er&&(n.minFilter=bn),new Ea(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},tu=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new Xt(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===xs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=a1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=a1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ib=256,o1=256,Lb=512,Sp=class{constructor(e){this._cubeMapGenerator=new tu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),Ib),o=Math.min(2*a,o1),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nu(a,!1,!1),i.texture.minFilter=bn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Db());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,s=e.mapping===xs||e.mapping===Ws?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(qo(s),o1),Lb);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};fe={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Ki={basic:{uniforms:gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:gn([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:gn([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:gn([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ke(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:gn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:gn([fe.points,fe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:gn([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:gn([fe.common,fe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:gn([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:gn([fe.sprite,fe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:gn([fe.common,fe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:gn([fe.lights,fe.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ki.physical={uniforms:gn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Qh={r:0,b:0,g:0},Nb=new dt,T1=new ze;T1.set(-1,0,0,0,1,0,0,0,1);l1=256,Gb=3,zb=20,C1=256,R1=16,Vb=3,Hb=new O,Wb=new Ke,iu=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=Hb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Wb));let m=new Ea(i,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=_,e.background=x,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(l1,qo(e))}_fromTexture(e,n){e.mapping===xs||e.mapping===Ws?this._setSize(e.image.length===0?l1:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=nu(e,!1,!1),i=Math.log2(e)-Gb;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nu(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Xb(),this._integrationMaterial=$b());let n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/R1);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-Vb)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(C1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=qb());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};tw={[Xf]:"LINEAR_TONE_MAPPING",[$f]:"REINHARD_TONE_MAPPING",[qf]:"CINEON_TONE_MAPPING",[Yf]:"ACES_FILMIC_TONE_MAPPING",[Kf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[jf]:"CUSTOM_TONE_MAPPING"};P1=new Rn,I1=new vs(1,1),L1=new Co(1),D1=new yo,N1=new jc,F1=new To,c1=[],h1=[],u1=new Float32Array(16),d1=new Float32Array(9),f1=new Float32Array(4);Mp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Mw(n.type)}},bp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Vw(n.type)}},wp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},yp=/(\w+)(\])?(\[|\.)?/g;Pa=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Hw(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};Ww=37297,Xw=0;g1=new ze;jw={[Xf]:"Linear",[$f]:"Reinhard",[qf]:"Cineon",[Yf]:"ACESFilmic",[Kf]:"AgX",[Zf]:"Neutral",[jf]:"Custom"};eu=new O;tE=/^[ \t]*#include +<([\w\d./]+)>/gm;iE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;rE={[Bo]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"};oE={[Ws]:"ENVMAP_MODE_REFRACTION"};cE={[Wf]:"ENVMAP_BLENDING_MULTIPLY",[Ov]:"ENVMAP_BLENDING_MIX",[Bv]:"ENVMAP_BLENDING_ADD"};dE=0,Ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Tp(e),n.set(e,i)),i}},Tp=class{constructor(e){this.id=dE++,this.code=e,this.usedTimes=0}};xE=0;wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EE=`uniform sampler2D shadow_pass;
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
}`,AE=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],TE=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],E1=new dt,Yo=new O,xp=new O;LE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DE=`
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

}`,Cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Ro(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new ln({vertexShader:LE,fragmentShader:DE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Xt(new ys(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rp=class extends $i{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,_=null,x=typeof XRWebGLBinding<"u",m=new Cp,p={},M=n.getContextAttributes(),C=null,w=null,A=[],S=[],g=new je,b=null,D=null,R=new Mn;R.viewport=new gt;let N=new Mn;N.viewport=new gt;let B=[R,N],I=new fh,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pe=A[Y];return pe===void 0&&(pe=new Ma,A[Y]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(Y){let pe=A[Y];return pe===void 0&&(pe=new Ma,A[Y]=pe),pe.getGripSpace()},this.getHand=function(Y){let pe=A[Y];return pe===void 0&&(pe=new Ma,A[Y]=pe),pe.getHandSpace()};function j(Y){let pe=S.indexOf(Y.inputSource);if(pe===-1)return;let Me=A[pe];Me!==void 0&&(Me.update(Y.inputSource,Y.frame,c||a),Me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function V(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<A.length;Y++){let pe=S[Y];pe!==null&&(S[Y]=null,A[Y].disconnect(pe))}k=null,H=null,m.reset();for(let Y in p)delete p[Y];if(e.setRenderTarget(C),f=null,d=null,u=null,s=null,w=null,Je.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(g.width,g.height,!1),D!==null){let Y=D.camera;Y.fov=D.fov,Y.zoom=D.zoom,Y.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,n)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await n.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(g),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,me=null;M.depth&&(me=M.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Me=M.stencil?Yi:Xi,De=M.stencil?Ar:Si);let We={colorFormat:n.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Vn(d.textureWidth,d.textureHeight,{format:bi,type:In,depthTexture:new vs(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Vn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(Y){for(let pe=0;pe<Y.removed.length;pe++){let Me=Y.removed[pe],De=S.indexOf(Me);De>=0&&(S[De]=null,A[De].disconnect(Me))}for(let pe=0;pe<Y.added.length;pe++){let Me=Y.added[pe],De=S.indexOf(Me);if(De===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(Me),De=We;break}else if(S[We]===null){S[We]=Me,De=We;break}if(De===-1)break}let me=A[De];me&&me.connect(Me)}}function W(Y,pe){pe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let pe=Y.near,Me=Y.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(Me=m.depthFar)),I.near=N.near=R.near=pe,I.far=N.far=R.far=Me,(k!==I.near||H!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,H=I.far),I.layers.mask=Y.layers.mask|6,R.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let De=Y.parent,me=I.cameras;W(I,De);for(let We=0;We<me.length;We++)W(me[We],De);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Y.isPerspectiveCamera&&(D={camera:Y,fov:Y.fov,zoom:Y.zoom}),J(Y,I,De)};function J(Y,pe,Me){Me===null?Y.matrix.copy(pe.matrixWorld):(Y.matrix.copy(Me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pe.projectionMatrix),Y.projectionMatrixInverse.copy(pe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xa*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let _e=null;function ye(Y,pe){if(h=pe.getViewerPose(c||a),_=pe,h!==null){let Me=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let De=!1;Me.length!==I.cameras.length&&(I.cameras.length=0,De=!0);for(let Fe=0;Fe<Me.length;Fe++){let ut=Me[Fe],Mt=null;if(f!==null)Mt=f.getViewport(ut);else{let sn=u.getViewSubImage(d,ut);Mt=sn.viewport,Fe===0&&(e.setRenderTargetTextures(w,sn.colorTexture,sn.depthStencilTexture),e.setRenderTarget(w))}let et=B[Fe];et===void 0&&(et=new Mn,et.layers.enable(Fe),et.viewport=new gt,B[Fe]=et),et.matrix.fromArray(ut.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(ut.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(I.matrix.copy(et.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),De===!0&&I.cameras.push(et)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Fe=u.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&m.init(Fe,s.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Fe=0;Fe<Me.length;Fe++){let ut=Me[Fe].camera;if(ut){let Mt=p[ut];Mt||(Mt=new Ro,p[ut]=Mt);let et=u.getCameraImage(ut);Mt.sourceTexture=et}}}}for(let Me=0;Me<A.length;Me++){let De=S[Me],me=A[Me];De!==null&&me!==void 0&&me.update(De,pe,c||a)}_e&&_e(Y,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),_=null}let Je=new A1;Je.setAnimationLoop(ye),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}},NE=new dt,U1=new ze;U1.set(-1,0,0,0,1,0,0,0,1);OE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;su=class{constructor(e={}){let{canvas:n=jv(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;let x=f,m=new Set([xh,yh,vh]),p=new Set([In,Si,Ca,Ar,gh,_h]),M=new Uint32Array(4),C=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,g=[],b=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,B=null,I=null,k=null,H=null;this._outputColorSpace=kn;let j=0,V=0,Z=null,W=-1,J=null,_e=new gt,ye=new gt,Je=null,Y=new Ke(0),pe=0,Me=n.width,De=n.height,me=1,We=null,Bt=null,Fe=new gt(0,0,Me,De),ut=new gt(0,0,Me,De),Mt=!1,et=new Bs,sn=new Jc,Ct=!1,Xn=!1,bt=new dt,ai=new O,rn=new gt,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$n=!1;function qn(){return Z===null?me:1}let L=i;function Yn(y,P){return n.getContext(y,P)}let wt,Et,ae,$t,Ue,Ve,E,v,F,Q,K,se,oe,$,q,re,xe,T,X,ee,ne,he,ue;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Xe,!1),n.addEventListener("webglcontextrestored",Te,!1),n.addEventListener("webglcontextcreationerror",de,!1),L===null){let P="webgl2";if(L=Yn(P,y),L===null)throw Yn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(y){throw n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",de,!1),Be("WebGLRenderer: "+y.message),y}function Oe(){wt=new jb(L),wt.init(),ne=new IE(L,wt),Et=new Bb(L,wt,e,ne),ae=new RE(L,wt),Et.reversedDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),I=L.createFramebuffer(),k=L.createFramebuffer(),H=L.createFramebuffer(),$t=new Jb(L),Ue=new mE,Ve=new PE(L,wt,ae,Ue,Et,ne,$t),E=new Yb(R),v=new ZS(L),he=new Ub(L,v),F=new Kb(L,v,$t,he),Q=new ew(L,F,v,he,$t),T=new Qb(L,Et,Ve),q=new kb(Ue),K=new pE(R,E,wt,Et,he,q),se=new FE(R,Ue),oe=new _E,$=new bE(wt),xe=new Fb(R,E,ae,Q,_,l),re=new CE(R,Q,Et),ue=new UE(L,$t,Et,ae),X=new Ob(L,wt,$t),ee=new Zb(L,wt,$t),$t.programs=K.programs,R.capabilities=Et,R.extensions=wt,R.properties=Ue,R.renderLists=oe,R.shadowMap=re,R.state=ae,R.info=$t}x!==In&&(D=new nw(x,n.width,n.height,o,s,r));let te=new Rp(R,L);this.xr=te,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let y=wt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=wt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(y){y===void 0||y===me||(me=y,this.setSize(Me,De,!1))},this.getSize=function(y){return y.set(Me,De)},this.setSize=function(y,P,z=!0){if(te.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=y,De=P,n.width=Math.floor(y*me),n.height=Math.floor(P*me),z===!0&&(n.style.width=y+"px",n.style.height=P+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,y,P)},this.getDrawingBufferSize=function(y){return y.set(Me*me,De*me).floor()},this.setDrawingBufferSize=function(y,P,z){Me=y,De=P,me=z,n.width=Math.floor(y*z),n.height=Math.floor(P*z),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,y,P)},this.setEffects=function(y){if(x===In){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let P=0;P<y.length;P++)if(y[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_e)},this.getViewport=function(y){return y.copy(Fe)},this.setViewport=function(y,P,z,U){y.isVector4?Fe.set(y.x,y.y,y.z,y.w):Fe.set(y,P,z,U),ae.viewport(_e.copy(Fe).multiplyScalar(qn()).round())},this.getScissor=function(y){return y.copy(ut)},this.setScissor=function(y,P,z,U){y.isVector4?ut.set(y.x,y.y,y.z,y.w):ut.set(y,P,z,U),ae.scissor(ye.copy(ut).multiplyScalar(qn()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(y){ae.setScissorTest(Mt=y)},this.setOpaqueSort=function(y){We=y},this.setTransparentSort=function(y){Bt=y},this.getClearColor=function(y){return y.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(y=!0,P=!0,z=!0){let U=0;if(y){let G=!1;if(Z!==null){let le=Z.texture.format;G=m.has(le)}if(G){let le=Z.texture.type,be=p.has(le),ce=xe.getClearColor(),ge=xe.getClearAlpha(),Ie=ce.r,Ge=ce.g,tt=ce.b;be?(M[0]=Ie,M[1]=Ge,M[2]=tt,M[3]=ge,L.clearBufferuiv(L.COLOR,0,M)):(C[0]=Ie,C[1]=Ge,C[2]=tt,C[3]=ge,L.clearBufferiv(L.COLOR,0,C))}else U|=L.COLOR_BUFFER_BIT}P&&(U|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(U|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&L.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){n.removeEventListener("webglcontextlost",Xe,!1),n.removeEventListener("webglcontextrestored",Te,!1),n.removeEventListener("webglcontextcreationerror",de,!1),D!==null&&D.dispose(),xe.dispose(),oe.dispose(),$.dispose(),Ve.dispose(),Ue.dispose(),E.dispose(),Q.dispose(),F.dispose(),he.dispose(),ue.dispose(),K.dispose(),te.dispose(),te.removeEventListener("sessionstart",kp),te.removeEventListener("sessionend",Gp),$s.stop()};function Xe(y){y.preventDefault(),up("WebGLRenderer: Context Lost."),N=!0}function Te(){up("WebGLRenderer: Context Restored."),N=!1;let y=$t.autoReset,P=re.enabled,z=re.autoUpdate,U=re.needsUpdate,G=re.type;Oe(),$t.autoReset=y,re.enabled=P,re.autoUpdate=z,re.needsUpdate=U,re.type=G}function de(y){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function $e(y){let P=y.target;P.removeEventListener("dispose",$e),kt(P)}function kt(y){oi(y),Ue.remove(y)}function oi(y){let P=Ue.get(y).programs;P!==void 0&&(P.forEach(function(z){K.releaseProgram(z)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,P,z,U,G,le){P===null&&(P=Ln);let be=G.isMesh&&G.matrixWorld.determinantAffine()<0,ce=uy(y,P,z,U,G);ae.setMaterial(U,be);let ge=z.index,Ie=1;if(U.wireframe===!0){if(ge=F.getWireframeAttribute(z),ge===void 0)return;Ie=2}let Ge=z.drawRange,tt=z.attributes.position,Ae=Ge.start*Ie,Ze=(Ge.start+Ge.count)*Ie;le!==null&&(Ae=Math.max(Ae,le.start*Ie),Ze=Math.min(Ze,(le.start+le.count)*Ie)),ge!==null?(Ae=Math.max(Ae,0),Ze=Math.min(Ze,ge.count)):tt!=null&&(Ae=Math.max(Ae,0),Ze=Math.min(Ze,tt.count));let Rt=Ze-Ae;if(Rt<0||Rt===1/0)return;he.setup(G,U,ce,z,ge);let mt,pt=X;if(ge!==null&&(mt=v.get(ge),pt=ee,pt.setIndex(mt)),G.isMesh)U.wireframe===!0?(ae.setLineWidth(U.wireframeLinewidth*qn()),pt.setMode(L.LINES)):pt.setMode(L.TRIANGLES);else if(G.isLine){let hn=U.linewidth;hn===void 0&&(hn=1),ae.setLineWidth(hn*qn()),G.isLineSegments?pt.setMode(L.LINES):G.isLineLoop?pt.setMode(L.LINE_LOOP):pt.setMode(L.LINE_STRIP)}else G.isPoints?pt.setMode(L.POINTS):G.isSprite&&pt.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))pt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let hn=G._multiDrawStarts,we=G._multiDrawCounts,_n=G._multiDrawCount,ot=ge?v.get(ge).bytesPerElement:1,qs=Ue.get(U).currentProgram.getUniforms();for(let un=0;un<_n;un++)qs.setValue(L,"_gl_DrawID",un),pt.render(hn[un]/ot,we[un])}else if(G.isInstancedMesh)pt.renderInstances(Ae,Rt,G.count);else if(z.isInstancedBufferGeometry){let hn=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,we=Math.min(z.instanceCount,hn);pt.renderInstances(Ae,Rt,we)}else pt.render(Ae,Rt)};function Bp(y,P,z,U){B!==null&&y.isNodeMaterial&&B.setObject(U,y),Ct===!0&&q.setState(y,z,!1),y.transparent===!0&&y.side===cn&&y.forceSinglePass===!1?(y.side=wn,y.needsUpdate=!0,Da(y,P,U),y.side=Hs,y.needsUpdate=!0,Da(y,P,U),y.side=cn):Da(y,P,U)}this.compile=function(y,P,z=null){z===null&&(z=y),B!==null&&B.renderStart(y,P,z),S=$.get(z),S.init(P),b.push(S),z.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),y!==z&&y.traverseVisible(function(G){G.isLight&&G.layers.test(P.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Xn=this.localClippingEnabled,Ct=q.init(this.clippingPlanes,Xn),Ct===!0&&q.setGlobalState(this.clippingPlanes,P),B!==null&&re.render(S.state.shadowsArray,z,P);let U=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let le=G.material;if(le)if(Array.isArray(le))for(let be=0;be<le.length;be++){let ce=le[be];Bp(ce,z,P,G),U.add(ce)}else Bp(le,z,P,G),U.add(le)}),S=b.pop(),B!==null&&B.renderEnd(),U},this.compileAsync=function(y,P,z=null){let U=this.compile(y,P,z);return new Promise(G=>{function le(){if(U.forEach(function(be){let ge=Ue.get(be).currentProgram;(ge===void 0||ge.isReady())&&U.delete(be)}),U.size===0){G(y);return}setTimeout(le,10)}wt.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let xu=null;function cy(y){xu&&xu(y)}function kp(){$s.stop()}function Gp(){$s.start()}let $s=new A1;$s.setAnimationLoop(cy),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(y){xu=y,te.setAnimationLoop(y),y===null?$s.stop():$s.start()},te.addEventListener("sessionstart",kp),te.addEventListener("sessionend",Gp),this.render=function(y,P){if(P!==void 0&&P.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(y,P);let z=te.enabled===!0&&te.isPresenting===!0,U=D!==null&&(Z===null||z)&&D.begin(R,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(te.cameraAutoUpdate===!0&&te.updateCamera(P),P=te.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,P,Z),S=$.get(y,b.length),S.init(P),S.state.textureUnits=Ve.getTextureUnits(),b.push(S),bt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?sn.setFromArrayCamera(P):et.setFromProjectionMatrix(bt,si,P.reversedDepth),Xn=this.localClippingEnabled,Ct=q.init(this.clippingPlanes,Xn),A=oe.get(y,g.length),A.init(),g.push(A),this.info.render.frame++,te.enabled===!0&&te.isPresenting===!0){let be=R.xr.getDepthSensingMesh();be!==null&&Su(be,P,-1/0,R.sortObjects)}Su(y,P,0,R.sortObjects),A.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(We,Bt),$n=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,$n&&xe.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&q.beginShadows();let G=S.state.shadowsArray;if(re.render(G,y,P),Ct===!0&&q.endShadows(),(U&&D.hasRenderPass())===!1){let be=A.opaque,ce=A.transmissive;if(S.setupLights(),P.isArrayCamera){let ge=P.cameras;if(ce.length>0)for(let Ie=0,Ge=ge.length;Ie<Ge;Ie++){let tt=ge[Ie];Vp(be,ce,y,tt)}$n&&xe.render(y);for(let Ie=0,Ge=ge.length;Ie<Ge;Ie++){let tt=ge[Ie];zp(A,y,tt,tt.viewport)}}else ce.length>0&&Vp(be,ce,y,P),$n&&xe.render(y),zp(A,y,P)}Z!==null&&V===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),U&&D.end(R),y.isScene===!0&&y.onAfterRender(R,y,P),he.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(S=b[b.length-1],Ve.setTextureUnits(S.state.textureUnits),Ct===!0&&q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,B!==null&&B.renderEnd()};function Su(y,P,z,U){if(y.visible===!1)return;if(y.layers.test(P.layers)){if(y.isGroup)z=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(P);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let be=P.isArrayCamera?sn:et;if(!y.frustumCulled||y.intersectsFrustum(be)){U&&rn.setFromMatrixPosition(y.matrixWorld).applyMatrix4(bt);let ce=Q.update(y),ge=y.material;ge.visible&&A.push(y,ce,ge,z,rn.z,null,P)}}else if(y.isMesh||y.isLine||y.isPoints){let be=P.isArrayCamera?sn:et;if(!y.frustumCulled||y.intersectsFrustum(be)){let ce=Q.update(y),ge=y.material;if(U&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),rn.copy(y.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),rn.copy(ce.boundingSphere.center)),rn.applyMatrix4(y.matrixWorld).applyMatrix4(bt)),Array.isArray(ge)){let Ie=ce.groups;for(let Ge=0,tt=Ie.length;Ge<tt;Ge++){let Ae=Ie[Ge],Ze=ge[Ae.materialIndex];Ze&&Ze.visible&&A.push(y,ce,Ze,z,rn.z,Ae,P)}}else ge.visible&&A.push(y,ce,ge,z,rn.z,null,P)}}}let le=y.children;for(let be=0,ce=le.length;be<ce;be++)Su(le[be],P,z,U)}function zp(y,P,z,U){let{opaque:G,transmissive:le,transparent:be}=y;S.setupLightsView(z),Ct===!0&&q.setGlobalState(R.clippingPlanes,z),U&&ae.viewport(_e.copy(U)),G.length>0&&Qo(G,P,z),le.length>0&&Qo(le,P,z),be.length>0&&Qo(be,P,z),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function Vp(y,P,z,U){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[U.id]===void 0){let Ae=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[U.id]=new Vn(1,1,{generateMipmaps:!0,type:Ae?Mi:In,minFilter:Er,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:it.workingColorSpace})}let le=S.state.transmissionRenderTarget[U.id],be=U.viewport||_e;le.setSize(be.z*R.transmissionResolutionScale,be.w*R.transmissionResolutionScale);let ce=R.getRenderTarget(),ge=R.getActiveCubeFace(),Ie=R.getActiveMipmapLevel();R.setRenderTarget(le),R.getClearColor(Y),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),$n&&xe.render(z);let Ge=R.toneMapping;R.toneMapping=qi;let tt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),S.setupLightsView(U),Ct===!0&&q.setGlobalState(R.clippingPlanes,U),Qo(y,z,U),Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let Ze=0,Rt=P.length;Ze<Rt;Ze++){let mt=P[Ze],{object:pt,geometry:hn,material:we,group:_n}=mt;if(we.side===cn&&pt.layers.test(U.layers)){let ot=we.side;we.side=wn,we.needsUpdate=!0,Hp(pt,z,U,hn,we,_n),we.side=ot,we.needsUpdate=!0,Ae=!0}}Ae===!0&&(Ve.updateMultisampleRenderTarget(le),Ve.updateRenderTargetMipmap(le))}R.setRenderTarget(ce,ge,Ie),R.setClearColor(Y,pe),tt!==void 0&&(U.viewport=tt),R.toneMapping=Ge}function Qo(y,P,z){let U=P.isScene===!0?P.overrideMaterial:null;for(let G=0,le=y.length;G<le;G++){let be=y[G],{object:ce,geometry:ge,group:Ie}=be,Ge=be.material;Ge.allowOverride===!0&&U!==null&&(Ge=U),ce.layers.test(z.layers)&&Hp(ce,P,z,ge,Ge,Ie)}}function Hp(y,P,z,U,G,le){B!==null&&G.isNodeMaterial&&B.setObject(y,G),y.onBeforeRender(R,P,z,U,G,le),y.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,P,z,U,y,le),G.transparent===!0&&G.side===cn&&G.forceSinglePass===!1?(G.side=wn,G.needsUpdate=!0,R.renderBufferDirect(z,P,U,G,y,le),G.side=Hs,G.needsUpdate=!0,R.renderBufferDirect(z,P,U,G,y,le),G.side=cn):R.renderBufferDirect(z,P,U,G,y,le),y.onAfterRender(R,P,z,U,G,le)}function Wp(y){let P=0;for(let z of y)z.texture!==null&&P++;return P}function Da(y,P,z){P.isScene!==!0&&(P=Ln);let U=Ue.get(y),G=S.state.lights,le=S.state.shadowsArray,be=G.state.version,ce=K.getParameters(y,G.state,le,P,z,S.state.lightProbeGridArray),ge=K.getProgramCacheKey(ce),Ie=U.programs;U.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,U.fog=P.fog;let Ge=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;U.envMap=E.get(y.envMap||U.environment,Ge),U.envMapRotation=U.environment!==null&&y.envMap===null?P.environmentRotation:y.envMapRotation,Ie===void 0&&(y.addEventListener("dispose",$e),Ie=new Map,U.programs=Ie,U.programVariants=new Map);let tt=Ie.get(ge);if(tt!==void 0){if(U.currentProgram===tt&&U.lightsStateVersion===be)return $p(y,ce),tt}else ce.uniforms=K.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,z,ce),y.onBeforeCompile(ce,R),tt=K.acquireProgram(ce,ge),Ie.set(ge,tt),U.uniforms=ce.uniforms;let Ae=U.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ae.clippingPlanes=q.uniform),$p(y,ce),U.needsLights=fy(y),U.lightsStateVersion=be,U.needsLights&&(Ae.ambientLightColor.value=G.state.ambient,Ae.sunLights.value=G.state.sun,Ae.sunLightShadows.value=G.state.sunShadow,Ae.directionalLights.value=G.state.directional,Ae.directionalLightShadows.value=G.state.directionalShadow,Ae.spotLights.value=G.state.spot,Ae.spotLightShadows.value=G.state.spotShadow,Ae.rectAreaLights.value=G.state.rectArea,Ae.ltc_1.value=G.state.rectAreaLTC1,Ae.ltc_2.value=G.state.rectAreaLTC2,Ae.pointLights.value=G.state.point,Ae.pointLightShadows.value=G.state.pointShadow,Ae.hemisphereLights.value=G.state.hemi,Ae.sunShadowMatrix.value=G.state.sunShadowMatrix,Ae.sunShadowCascade.value=G.state.sunShadowCascade,Ae.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ae.spotLightMatrix.value=G.state.spotLightMatrix,Ae.spotLightMap.value=G.state.spotLightMap,Ae.pointShadowMatrix.value=G.state.pointShadowMatrix),U.numLightProbeGrids=Wp(S.state.lightProbeGridArray),U.currentProgram=tt,U.uniformsList=null,tt}function hy(y,P,z,U,G){let le=Ue.get(y),be=le.currentProgram.id+","+U+","+G,ce=le.programVariants.get(be);return ce===void 0?(ce=Da(y,P,z),le.programVariants.set(be,ce)):(le.currentProgram=ce,le.uniformsList=null,le.outputColorSpace=U,le.toneMapping=G),ce}function Xp(y){if(y.uniformsList===null){let P=y.currentProgram.getUniforms();y.uniformsList=Pa.seqWithValue(P.seq,y.uniforms)}return y.uniformsList}function $p(y,P){let z=Ue.get(y);z.outputColorSpace=P.outputColorSpace,z.batching=P.batching,z.batchingColor=P.batchingColor,z.instancing=P.instancing,z.instancingColor=P.instancingColor,z.instancingMorph=P.instancingMorph,z.skinning=P.skinning,z.morphTargets=P.morphTargets,z.morphNormals=P.morphNormals,z.morphColors=P.morphColors,z.morphTargetsCount=P.morphTargetsCount,z.numClippingPlanes=P.numClippingPlanes,z.numIntersection=P.numClipIntersection,z.vertexAlphas=P.vertexAlphas,z.vertexTangents=P.vertexTangents,z.toneMapping=P.toneMapping}function uy(y,P,z,U,G){P.isScene!==!0&&(P=Ln),Ve.resetTextureUnits();let le=P.fog,be=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?P.environment:null,ce=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:it.workingColorSpace,ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Ie=E.get(U.envMap||be,ge),Ge=U.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,tt=!!z.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Ae=!!z.morphAttributes.position,Ze=!!z.morphAttributes.normal,Rt=!!z.morphAttributes.color,mt=qi;U.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(mt=R.toneMapping);let pt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,hn=pt!==void 0?pt.length:0,we=Ue.get(U),_n=S.state.lights;if(Ct===!0&&(Xn===!0||y!==J)){let _t=y===J&&U.id===W;q.setState(U,y,_t)}let ot=!1,qs=!1;U.version===we.__version?we.needsLights&&we.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&we.batching===!1||!G.isBatchedMesh&&we.batching===!0||G.isBatchedMesh&&we.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&we.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&we.instancing===!1||!G.isInstancedMesh&&we.instancing===!0||G.isSkinnedMesh&&we.skinning===!1||!G.isSkinnedMesh&&we.skinning===!0||G.isInstancedMesh&&we.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&we.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&we.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&we.instancingMorph===!1&&G.morphTexture!==null||we.envMap!==Ie||U.fog===!0&&we.fog!==le||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==q.numPlanes||we.numIntersection!==q.numIntersection)||we.vertexAlphas!==Ge||we.vertexTangents!==tt||we.morphTargets!==Ae||we.morphNormals!==Ze||we.morphColors!==Rt||we.morphTargetsCount!==hn||we.numLightProbeGrids!==Wp(S.state.lightProbeGridArray)?ot=!0:(we.outputColorSpace!==ce||we.toneMapping!==mt)&&(qs=!0):(ot=!0,we.__version=U.version);let un=we.currentProgram;(ot===!0||qs===!0)&&(un=qs===!0?hy(U,P,G,ce,mt):Da(U,P,G),B&&U.isNodeMaterial&&B.onUpdateProgram(U,un,we));let el=!1,Ms=!1,Ys=!1,rt=un.getUniforms(),en=we.uniforms;if(ae.useProgram(un.program)&&(el=!0,Ms=!0,Ys=!0),U.id!==W&&(W=U.id,Ms=!0),el||J!==y){ae.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),rt.setValue(L,"projectionMatrix",y.projectionMatrix),rt.setValue(L,"viewMatrix",y.matrixWorldInverse);let qt=rt.map.cameraPosition;qt!==void 0&&qt.setValue(L,ai.setFromMatrixPosition(y.matrixWorld)),Et.logarithmicDepthBuffer&&rt.setValue(L,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&rt.setValue(L,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,Ms=!0,Ys=!0)}if(we.needsLights&&(_n.state.sunShadowMap.length>0&&rt.setValue(L,"sunShadowMap",_n.state.sunShadowMap,Ve),_n.state.directionalShadowMap.length>0&&rt.setValue(L,"directionalShadowMap",_n.state.directionalShadowMap,Ve),_n.state.spotShadowMap.length>0&&rt.setValue(L,"spotShadowMap",_n.state.spotShadowMap,Ve),_n.state.pointShadowMap.length>0&&rt.setValue(L,"pointShadowMap",_n.state.pointShadowMap,Ve)),G.isSkinnedMesh){rt.setOptional(L,G,"bindMatrix"),rt.setOptional(L,G,"bindMatrixInverse");let _t=G.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),rt.setValue(L,"boneTexture",_t.boneTexture,Ve))}G.isBatchedMesh&&(rt.setOptional(L,G,"batchingTexture"),rt.setValue(L,"batchingTexture",G._matricesTexture,Ve),rt.setOptional(L,G,"batchingIdTexture"),rt.setValue(L,"batchingIdTexture",G._indirectTexture,Ve),rt.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&rt.setValue(L,"batchingColorTexture",G._colorsTexture,Ve));let li=z.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&T.update(G,z,un),(Ms||we.receiveShadow!==G.receiveShadow)&&(we.receiveShadow=G.receiveShadow,rt.setValue(L,"receiveShadow",G.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&P.environment!==null&&(en.envMapIntensity.value=P.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=BE()),Ms){if(rt.setValue(L,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&dy(en,Ys),le&&U.fog===!0&&se.refreshFogUniforms(en,le),se.refreshMaterialUniforms(en,U,me,De,S.state.transmissionRenderTarget[y.id]),we.needsLights&&we.numLightProbeGrids>0){let _t=w,qt=0;for(let wi of S.state.lightProbeGridArray)wi.texture!==null&&(_t.textures[qt]=wi.texture,_t.min[qt]=wi.boundingBox.min,_t.max[qt]=wi.boundingBox.max,_t.resolution[qt]=wi.resolution,_t.intensity[qt]=wi.intensity,qt++);for(let wi in _t)_t[wi].length=qt;en.probesSH.value=_t.textures,en.probesMin.value=_t.min,en.probesMax.value=_t.max,en.probesResolution.value=_t.resolution,en.probesIntensity.value=_t.intensity}Pa.upload(L,Xp(we),en,Ve)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Pa.upload(L,Xp(we),en,Ve),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&rt.setValue(L,"center",G.center),rt.setValue(L,"modelViewMatrix",G.modelViewMatrix),rt.setValue(L,"normalMatrix",G.normalMatrix),rt.setValue(L,"modelMatrix",G.matrixWorld),U.uniformsGroups!==void 0){let _t=U.uniformsGroups;for(let qt=0,wi=_t.length;qt<wi;qt++){let Yp=_t[qt];ue.update(Yp,un),ue.bind(Yp,un)}}return un}function dy(y,P){y.ambientLightColor.needsUpdate=P,y.sunLights.needsUpdate=P,y.sunLightShadows.needsUpdate=P,y.directionalLights.needsUpdate=P,y.directionalLightShadows.needsUpdate=P,y.pointLights.needsUpdate=P,y.pointLightShadows.needsUpdate=P,y.spotLights.needsUpdate=P,y.spotLightShadows.needsUpdate=P,y.rectAreaLights.needsUpdate=P,y.hemisphereLights.needsUpdate=P}function fy(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,P,z){let U=Ue.get(y);U.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),Ue.get(y.texture).__webglTexture=P,Ue.get(y.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:z,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,P){let z=Ue.get(y);z.__webglFramebuffer=P,z.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(y,P=0,z=0){Z=y,j=P,V=z;let U=null,G=!1,le=!1;if(y){let ce=Ue.get(y);if(ce.__useDefaultFramebuffer!==void 0){ae.bindFramebuffer(L.FRAMEBUFFER,ce.__webglFramebuffer),_e.copy(y.viewport),ye.copy(y.scissor),Je=y.scissorTest,ae.viewport(_e),ae.scissor(ye),ae.setScissorTest(Je),W=-1;return}else if(ce.__webglFramebuffer===void 0)Ve.setupRenderTarget(y);else if(ce.__hasExternalTextures)Ve.rebindTextures(y,Ue.get(y.texture).__webglTexture,Ue.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ge=y.depthTexture;if(ce.__boundDepthTexture!==Ge){if(Ge!==null&&Ue.has(Ge)&&(y.width!==Ge.image.width||y.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(y)}}let ge=y.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(le=!0);let Ie=Ue.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[P])?U=Ie[P][z]:U=Ie[P],G=!0):y.samples>0&&Ve.useMultisampledRTT(y)===!1?U=Ue.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?U=Ie[z]:U=Ie,_e.copy(y.viewport),ye.copy(y.scissor),Je=y.scissorTest}else _e.copy(Fe).multiplyScalar(me).round(),ye.copy(ut).multiplyScalar(me).round(),Je=Mt;if(z!==0&&(U=I),ae.bindFramebuffer(L.FRAMEBUFFER,U)&&ae.drawBuffers(y,U),ae.viewport(_e),ae.scissor(ye),ae.setScissorTest(Je),G){let ce=Ue.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ce.__webglTexture,z)}else if(le){let ce=P;for(let ge=0;ge<y.textures.length;ge++){let Ie=Ue.get(y.textures[ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ge,Ie.__webglTexture,z,ce)}}else if(y!==null&&z!==0){let ce=Ue.get(y.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ce.__webglTexture,z)}W=-1};function qp(y){let P=Ue.get(y);return(P.__readFormat!==y.format||P.__readType!==y.type)&&(P.__readFormat=y.format,P.__readType=y.type,P.__formatReadable=Et.textureFormatReadable(y.format),P.__typeReadable=Et.textureTypeReadable(y.type)),P}this.readRenderTargetPixels=function(y,P,z,U,G,le,be,ce=0){if(!(y&&y.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ue.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be]),Array.isArray(ge)&&(ge=ge[0]),ge){let Ie=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ge);try{let Ge=y.textures[ce],tt=Ge.format,Ae=Ge.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ce);let Ze=qp(Ge);if(Ze.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=y.width-U&&z>=0&&z<=y.height-G&&L.readPixels(P,z,U,G,ne.convert(tt),ne.convert(Ae),le)}finally{ae.bindFramebuffer(L.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(y,P,z,U,G,le,be,ce=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ue.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&be!==void 0&&(ge=ge[be]),Array.isArray(ge)&&(ge=ge[0]),ge)if(P>=0&&P<=y.width-U&&z>=0&&z<=y.height-G){let Ie=ae.getBoundFramebuffer(L.READ_FRAMEBUFFER);ae.bindFramebuffer(L.READ_FRAMEBUFFER,ge);let Ge=y.textures[ce],tt=Ge.format,Ae=Ge.type;y.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ce);let Ze=qp(Ge);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Rt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.bufferData(L.PIXEL_PACK_BUFFER,le.byteLength,L.STREAM_READ),L.readPixels(P,z,U,G,ne.convert(tt),ne.convert(Ae),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ae.bindFramebuffer(L.READ_FRAMEBUFFER,Ie);let mt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zv(L,mt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Rt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,le),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Rt),L.deleteSync(mt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,P=null,z=0){let U=Math.pow(2,-z),G=Math.floor(y.image.width*U),le=Math.floor(y.image.height*U),be=P!==null?P.x:0,ce=P!==null?P.y:0;Ve.setTexture2D(y,0),ae.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,z,0,0,be,ce,G,le),ae.unbindTexture()},this.copyTextureToTexture=function(y,P,z=null,U=null,G=0,le=0){let be,ce,ge,Ie,Ge,tt,Ae,Ze,Rt,mt=y.isCompressedTexture?y.mipmaps[le]:y.image;if(z!==null)be=z.max.x-z.min.x,ce=z.max.y-z.min.y,ge=z.isBox3?z.max.z-z.min.z:1,Ie=z.min.x,Ge=z.min.y,tt=z.isBox3?z.min.z:0;else{let rt=Math.pow(2,-G);be=Math.floor(y.width*rt),ce=Math.floor(y.height*rt),y.isDataArrayTexture?ge=mt.depth:y.isData3DTexture?ge=Math.floor(mt.depth*rt):ge=1,Ie=0,Ge=0,tt=0}U!==null?(Ae=U.x,Ze=U.y,Rt=U.z):(Ae=0,Ze=0,Rt=0);let pt=ne.convert(P.format),hn=ne.convert(P.type),we;P.isData3DTexture?(Ve.setTexture3D(P,0),we=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ve.setTexture2DArray(P,0),we=L.TEXTURE_2D_ARRAY):(Ve.setTexture2D(P,0),we=L.TEXTURE_2D),ae.activeTexture(L.TEXTURE0),ae.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),ae.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),ae.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let _n=ae.getParameter(L.UNPACK_ROW_LENGTH),ot=ae.getParameter(L.UNPACK_IMAGE_HEIGHT),qs=ae.getParameter(L.UNPACK_SKIP_PIXELS),un=ae.getParameter(L.UNPACK_SKIP_ROWS),el=ae.getParameter(L.UNPACK_SKIP_IMAGES);ae.pixelStorei(L.UNPACK_ROW_LENGTH,mt.width),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,mt.height),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,Ie),ae.pixelStorei(L.UNPACK_SKIP_ROWS,Ge),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,tt);let Ms=y.isDataArrayTexture||y.isData3DTexture,Ys=P.isDataArrayTexture||P.isData3DTexture;if(y.isDepthTexture){let rt=Ue.get(y),en=Ue.get(P),li=Ue.get(rt.__renderTarget),_t=Ue.get(en.__renderTarget);ae.bindFramebuffer(L.READ_FRAMEBUFFER,li.__webglFramebuffer),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let qt=0;qt<ge;qt++)Ms&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(y).__webglTexture,G,tt+qt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,le,Rt+qt)),L.blitFramebuffer(Ie,Ge,Ie+be,Ge+ce,Ae,Ze,Ae+be,Ze+ce,L.DEPTH_BUFFER_BIT,L.NEAREST);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Ue.has(y)){let rt=Ue.get(y),en=Ue.get(P);ae.bindFramebuffer(L.READ_FRAMEBUFFER,k),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let li=0;li<ge;li++)Ms?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,rt.__webglTexture,G,tt+li):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,rt.__webglTexture,G),Ys?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,le,Rt+li):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,le),G!==0?L.blitFramebuffer(Ie,Ge,Ie+be,Ge+ce,Ae,Ze,Ae+be,Ze+ce,L.COLOR_BUFFER_BIT,L.NEAREST):Ys?L.copyTexSubImage3D(we,le,Ae,Ze,Rt+li,Ie,Ge,be,ce):L.copyTexSubImage2D(we,le,Ae,Ze,Ie,Ge,be,ce);ae.bindFramebuffer(L.READ_FRAMEBUFFER,null),ae.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ys?y.isDataTexture||y.isData3DTexture?L.texSubImage3D(we,le,Ae,Ze,Rt,be,ce,ge,pt,hn,mt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(we,le,Ae,Ze,Rt,mt.width,mt.height,ge,pt,mt.data):L.texSubImage3D(we,le,Ae,Ze,Rt,be,ce,ge,pt,hn,mt):y.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,Ae,Ze,be,ce,pt,hn,mt.data):y.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,Ae,Ze,mt.width,mt.height,pt,mt.data):L.texSubImage2D(L.TEXTURE_2D,le,Ae,Ze,be,ce,pt,hn,mt);ae.pixelStorei(L.UNPACK_ROW_LENGTH,_n),ae.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ot),ae.pixelStorei(L.UNPACK_SKIP_PIXELS,qs),ae.pixelStorei(L.UNPACK_SKIP_ROWS,un),ae.pixelStorei(L.UNPACK_SKIP_IMAGES,el),le===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(we),ae.unbindTexture()},this.initRenderTarget=function(y){Ue.get(y).__webglFramebuffer===void 0&&Ve.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ve.setTextureCube(y,0):y.isData3DTexture?Ve.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ve.setTexture2DArray(y,0):Ve.setTexture2D(y,0),ae.unbindTexture()},this.resetState=function(){j=0,V=0,Z=null,ae.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),n.unpackColorSpace=it._getUnpackColorSpace()}}});var kE,GE,zE,VE,HE,WE,XE,$E,qE,YE,jE,KE,lu,O1=Yt(()=>{ou();kE=`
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
`,GE=`
  uniform float uTime;
  uniform float uCharge;
  uniform float uFire;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.2);

    float dy = abs(vUv.y - 0.5) * 2.0;
    float dx = abs(vUv.x - 0.5) * 2.0;
    float roundedCorner = pow(dx, 6.0) + pow(dy, 3.0);

    float isHousing = smoothstep(0.66, 0.80, dy) + smoothstep(0.86, 0.96, dx);
    isHousing = clamp(isHousing, 0.0, 1.0);

    float isSilverTrim = exp(-pow((dy - 0.65) * 18.0, 2.0)) * (1.0 - smoothstep(0.86, 0.95, dx));

    // Glossy crimson lens with charging bright red-orange core
    float slit = exp(-pow((vUv.y - 0.5) * 3.8, 2.0));
    float scan = 0.88 + 0.12 * sin(vUv.x * 28.0 - uTime * 22.0);
    float energy = (0.28 + uCharge * 1.15 + uFire * 2.35) * slit * scan;

    vec3 darkLens = vec3(0.557, 0.027, 0.106);     // #8E071B
    vec3 activeLens = vec3(0.933, 0.063, 0.176);   // #EE102D
    vec3 chargedHi = vec3(1.0, 0.329, 0.424);      // #FF546C
    vec3 whiteHot = vec3(1.0, 0.945, 0.961);       // #FFF1F5

    vec3 lensCol = mix(darkLens, activeLens, clamp(0.4 + uCharge * 0.6 + uFire * 0.8, 0.0, 1.0));
    lensCol = mix(lensCol, chargedHi, clamp(energy * 0.58, 0.0, 1.0));
    lensCol = mix(lensCol, whiteHot, smoothstep(0.85, 2.1, energy));

    // Crisp upper specular reflection along top edge of glossy ruby glass
    float topSpec = exp(-pow((vUv.y - 0.72) * 26.0, 2.0)) * smoothstep(0.15, 0.45, 1.0 - dx);
    lensCol = mix(lensCol, whiteHot, topSpec * 0.72);

    vec3 housing = vec3(0.082, 0.082, 0.110) + vec3(0.55, 0.56, 0.62) * fresnel * 0.65;
    vec3 trimCol = vec3(0.655, 0.639, 0.651); // #A7A3A6

    vec3 col = mix(lensCol, housing, isHousing);
    col = mix(col, trimCol, isSilverTrim * 0.85);
    col += activeLens * fresnel * (uCharge * 0.5 + uFire * 1.1);

    float alpha = 1.0 - smoothstep(1.08, 1.25, roundedCorner);
    gl_FragColor = vec4(col, alpha * 0.96);
  }
`,zE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,VE=`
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
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    // Expand cone thickness gently with distance (matches video!)
    float spread = mix(0.42, 1.18, pow(vUv.x, 0.72));
    float distY = (abs(vUv.y - 0.5) * 2.0) / spread;

    float n1 = noise(vec2(vUv.x * 18.0 - uTime * 34.0, vUv.y * 12.0));
    float n2 = noise(vec2(vUv.x * 36.0 - uTime * 52.0, (vUv.y - 0.5) * 22.0));
    float wave = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.12;

    float core = exp(-pow((distY + wave * 0.25) * 9.0, 2.0));
    float cyanFringe = exp(-pow((distY + wave * 0.4) * 5.2, 2.0));
    float magentaMid = exp(-pow((distY + wave * 0.7) * 2.9, 2.0));
    float redOuter = exp(-pow(distY * 1.35, 2.0));

    float alongFade = smoothstep(0.0, 0.025, vUv.x) * (1.0 - smoothstep(0.92, 1.0, vUv.x));
    float pulse = 0.90 + 0.16 * sin(uTime * 64.0 + vUv.x * 18.0);

    vec3 crimson = vec3(0.96, 0.04, 0.14);
    vec3 magenta = vec3(1.0, 0.28, 0.56);
    vec3 cyan = vec3(0.76, 0.95, 1.0);
    vec3 whiteHot = vec3(1.0, 0.99, 1.0);

    vec3 col = crimson * redOuter * 1.25
             + magenta * magentaMid * 0.95
             + cyan * cyanFringe * 0.65
             + whiteHot * core * 2.25;
    col *= alongFade * pulse * uIntensity;

    float alpha = clamp((redOuter * 0.78 + magentaMid * 0.65 + core) * alongFade * uIntensity, 0.0, 1.0);
    gl_FragColor = vec4(col, alpha);
  }
`,HE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,WE=`
  uniform float uTime;
  uniform float uOpen;
  uniform float uRingGlow;
  uniform float uFlare;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.04; a *= 0.5; }
    return v;
  }

  // Draws one stylized curved palm tree (segmented brown trunk + serrated green fronds)
  vec3 drawPalm(vec3 col, vec2 p, vec2 basePos, float h, float bend, float scale) {
    // Trunk
    float t = clamp((p.y - basePos.y) / h, 0.0, 1.0);
    float trunkX = basePos.x + bend * (t * t);
    float trunkW = mix(0.055, 0.026, t) * scale;
    if (p.y >= basePos.y && p.y <= basePos.y + h && abs(p.x - trunkX) < trunkW) {
      float seg = smoothstep(0.45, 0.55, sin((p.y - basePos.y) * 58.0));
      vec3 darkBrown = vec3(0.36, 0.20, 0.11);
      vec3 lightBrown = vec3(0.525, 0.314, 0.184); // #86502F
      float shade = 0.5 + 0.5 * ((p.x - trunkX) / max(trunkW, 0.001));
      col = mix(darkBrown, lightBrown, shade * (0.72 + 0.28 * seg));
    }

    // Palm crown fronds
    vec2 crown = vec2(basePos.x + bend, basePos.y + h);
    vec2 cp = (p - crown) / scale;
    float d = length(cp);
    if (d < 0.48) {
      float a = atan(cp.y, cp.x);
      // 7 arching fronds with serrated edge texture
      float fronds = 0.0;
      float angles[7];
      angles[0] = 0.25; angles[1] = 0.95; angles[2] = 1.75;
      angles[3] = 2.55; angles[4] = 3.25; angles[5] = -0.35; angles[6] = -1.15;
      for (int i = 0; i < 7; i++) {
        float da = abs(mod(a - angles[i] + 3.14159, 6.28318) - 3.14159);
        float droop = 0.34 - 0.10 * sin(a * 2.0);
        float serrate = 0.055 * abs(sin(d * 38.0));
        float len = droop + 0.08 * (1.0 - abs(sin(angles[i])));
        float leaf = step(da, 0.24 * (1.0 - d / max(len, 0.01)) + serrate) * step(d, len);
        fronds = max(fronds, leaf);
      }
      if (fronds > 0.5) {
        vec3 leafDark = vec3(0.137, 0.420, 0.141);   // #236B24
        vec3 leafLight = vec3(0.263, 0.553, 0.157);  // #438D28
        float sunSide = smoothstep(-0.2, 0.25, cp.y + 0.25 * noise(cp * 20.0));
        col = mix(leafDark, leafLight, sunSide);
      }
    }
    return col;
  }

  vec3 tropicalBeach(vec2 p, float t) {
    // p roughly in [-1..1] inside vertical oval
    float y = p.y;

    // Pale blue sky (#BDEAFF) brightening to crisp horizon (#E6F7FF)
    vec3 skyTop = vec3(0.741, 0.918, 1.0);
    vec3 horizon = vec3(0.902, 0.969, 1.0);
    vec3 col = mix(horizon, skyTop, smoothstep(-0.02, 0.85, y));

    // Soft sunlit warmth
    float sun = exp(-length(p - vec2(-0.18, 0.42)) * 2.8);
    col += vec3(0.14, 0.14, 0.08) * sun;

    // Ocean band (#16BAC7 turquoise, #0798B5 deep band)
    if (y < -0.02) {
      float wave = 0.008 * sin(p.x * 16.0 + t * 2.2);
      vec3 deepSea = vec3(0.027, 0.596, 0.710);
      vec3 shallowSea = vec3(0.086, 0.729, 0.780);
      col = mix(shallowSea, deepSea, smoothstep(-0.24, -0.04, y + wave));
      // Subtle shimmering water lines
      float glint = smoothstep(0.76, 0.96, sin(p.x * 26.0 + t * 3.0) * cos(p.y * 55.0));
      col += vec3(0.32, 0.42, 0.40) * glint * smoothstep(-0.34, -0.05, y);
    }

    // Golden warm sandy beach (#FFDE91)
    float shore = -0.32 + 0.045 * sin(p.x * 3.2 - 0.6) + 0.015 * sin(p.x * 12.0 + t * 1.6);
    if (y < shore) {
      vec3 sand = vec3(1.0, 0.871, 0.569);
      vec3 sandHi = vec3(1.0, 0.945, 0.78);
      col = mix(sand, sandHi, smoothstep(-0.95, shore, y));
      // White surf foam along shoreline
      float foam = exp(-pow((y - shore) * 28.0, 2.0));
      col = mix(col, vec3(0.96, 0.99, 1.0), foam * 0.78);
    }

    // Small green bush at lower-left
    float bush = length((p - vec2(-0.46, -0.44)) / vec2(0.24, 0.14));
    if (bush < 1.0 + 0.16 * noise(p * 18.0)) {
      col = mix(vec3(0.137, 0.420, 0.141), vec3(0.263, 0.553, 0.157), smoothstep(-0.55, -0.34, p.y));
    }

    // Two distinct palm trees matching the video composition!
    // Left shorter palm
    col = drawPalm(col, p, vec2(-0.42, -0.48), 0.78, 0.14, 0.85);
    // Right taller palm
    col = drawPalm(col, p, vec2(0.30, -0.62), 1.18, -0.14, 1.08);

    // Subtle warm golden rim bounce inside the fiery opening
    float rim = smoothstep(0.62, 1.0, length(p));
    col += vec3(1.0, 0.64, 0.18) * rim * 0.36;
    return col;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    // Vertical oval portal (height:width ~ 1.6:1, matching the video!)
    vec2 oval = vec2(p.x / 0.64, p.y / 0.92);
    float r = length(oval);
    float ang = atan(oval.y, oval.x);

    float portalR = mix(0.06, 0.86, uOpen);

    // Irregular flickering flame perimeter (welding sparks style!)
    float n1 = fbm(vec2(ang * 5.0 + uTime * 3.8, r * 10.0 - uTime * 4.5));
    float n2 = fbm(vec2(ang * 12.0 - uTime * 6.0, r * 16.0 + uTime * 4.0));
    float wobble = (n1 * 0.65 + n2 * 0.35 - 0.5) * 0.085;
    float d = abs(r - portalR + wobble);

    float coreEdge = exp(-pow(d * 42.0, 2.0));
    float yellowEdge = exp(-pow(d * 18.0, 2.0)) * (0.65 + 0.65 * n1);
    float orangeHalo = exp(-pow(d * 7.2, 2.0));
    float jaggedSparks = pow(max(0.0, sin(ang * 18.0 - uTime * 12.0 + n2 * 6.0)), 8.0) * orangeHalo;

    vec3 whiteHot = vec3(1.0, 0.988, 0.882);  // #FFFCE1
    vec3 paleGold = vec3(1.0, 0.914, 0.565);  // #FFE990
    vec3 brightGold = vec3(1.0, 0.796, 0.333);// #FFCB55
    vec3 amber = vec3(0.922, 0.573, 0.184);   // #EB922F

    vec3 ringCol = amber * orangeHalo * 1.15
                 + brightGold * yellowEdge * 1.4
                 + whiteHot * coreEdge * 2.25
                 + paleGold * jaggedSparks * 1.3;
    ringCol *= uRingGlow;

    // Bright illustrated tropical beach masked cleanly inside the oval
    float inside = 1.0 - smoothstep(portalR - 0.03, portalR + 0.015, r + wobble * 0.45);
    inside *= smoothstep(0.06, 0.25, uOpen);
    vec3 beach = tropicalBeach(oval / max(portalR, 0.15), uTime);
    // Golden suction flare burst during absorption peak
    beach = mix(beach, whiteHot, uFlare * exp(-length(oval) * 1.8) * 0.92);

    vec3 col = beach * inside + ringCol;
    float ringAlpha = clamp((orangeHalo * 0.6 + yellowEdge * 0.85 + coreEdge) * uRingGlow, 0.0, 1.0);
    gl_FragColor = vec4(col, max(inside * 0.98, ringAlpha));
  }
`,XE=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vUv = uv;
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,$E=`
  uniform float uTime;
  uniform float uScanProgress; // 0 (top) -> 1 (fully revealed down past chin)
  uniform float uGreenGlow;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    // Top-to-bottom reveal coordinate: 0 at top of forehead, 1 at bottom of chin
    float v = 1.0 - clamp((vLocalPos.y + 0.56) / 1.12, 0.0, 1.0);
    if (v > uScanProgress) discard;

    // Glowing pale green-white horizontal scan bar at the reveal boundary
    float scanLine = exp(-pow((v - uScanProgress) * 28.0, 2.0)) * step(uScanProgress, 0.985);

    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(vec3(-0.7, 0.6, 1.0)); // Directional highlight from screen-left (matches video!)
    float diff = max(dot(N, L), 0.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 26.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.4);

    // Metallic face features mapped symmetrically in local space
    float ax = abs(vLocalPos.x);
    float y = vLocalPos.y;

    // Faceted center vertical ridge down forehead & nose
    float ridge = exp(-pow(ax * 22.0, 2.0)) * smoothstep(-0.22, 0.45, y);

    // Narrow deeply recessed dark eye slits
    float eyeY = y - 0.09;
    float eyeX = ax - 0.145;
    float eyeOpen = smoothstep(0.085, 0.048, length(vec2(eyeX * 0.85, eyeY * 2.4)));

    // Heavy angular metallic brow ridge above eyes
    float brow = exp(-pow((y - 0.175 + ax * 0.12) * 20.0, 2.0)) * smoothstep(0.32, 0.05, ax);

    // Sculpted mouth line & vertical jaw grooves
    float mouthLine = smoothstep(0.022, 0.004, abs(y + 0.23)) * smoothstep(0.16, 0.06, ax);
    float jawGrooves = smoothstep(0.65, 0.95, abs(sin(vLocalPos.x * 58.0))) * step(y, -0.25) * step(-0.46, y) * smoothstep(0.22, 0.05, ax);

    // Forged steel palette from video
    vec3 deep = vec3(0.031, 0.059, 0.055);     // #080F0E
    vec3 darkMetal = vec3(0.149, 0.200, 0.196);// #263332
    vec3 midSteel = vec3(0.396, 0.455, 0.443); // #657471
    vec3 silver = vec3(0.663, 0.710, 0.678);   // #A9B5AD
    vec3 hi = vec3(0.878, 0.925, 0.890);       // #E0ECE3

    vec3 col = mix(darkMetal, midSteel, diff * 0.85 + 0.15);
    col = mix(col, silver, clamp(diff * 0.9 + ridge * 0.45 + brow * 0.3, 0.0, 1.0));
    col += hi * spec * 0.85;
    col = mix(col, deep, clamp(eyeOpen * 0.96 + mouthLine * 0.85 + jawGrooves * 0.55, 0.0, 1.0));

    // Emerald green bounce light from energy spheres & overhead disc
    col += vec3(0.16, 0.96, 0.55) * (fresnel * 0.55 + diff * 0.25) * uGreenGlow;
    col += vec3(0.88, 1.0, 0.92) * scanLine * 2.2;

    gl_FragColor = vec4(col, 0.98);
  }
`,qE=`
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`,YE=`
  uniform float uScanProgress;
  uniform float uGreenGlow;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    float v = 1.0 - clamp((vLocalPos.y + 0.78) / 1.56, 0.0, 1.0);
    if (v > uScanProgress) discard;
    float scanLine = exp(-pow((v - uScanProgress) * 26.0, 2.0)) * step(uScanProgress, 0.985);

    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 L = normalize(vec3(-0.6, 0.7, 0.9));
    float diff = max(dot(N, L), 0.0);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.1);

    // Subtle fabric fold shading
    float fold = 0.5 + 0.5 * sin(vLocalPos.x * 16.0 + vLocalPos.y * 10.0);
    vec3 hoodDark = vec3(0.027, 0.220, 0.180);  // #07382E
    vec3 hoodMid = vec3(0.086, 0.463, 0.357);   // #16765B
    vec3 col = mix(hoodDark, hoodMid, diff * 0.75 + fold * 0.25);
    col += vec3(0.24, 0.95, 0.62) * fresnel * (0.28 + uGreenGlow * 0.75);
    col += vec3(0.88, 1.0, 0.92) * scanLine * 2.0;

    gl_FragColor = vec4(col, 0.97);
  }
`,jE=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,KE=`
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    float ang = atan(p.y, p.x);

    float outer = exp(-pow((r - 0.88) * 34.0, 2.0));
    float mid = exp(-pow((r - 0.72) * 44.0, 2.0)) * smoothstep(0.3, 0.7, sin(ang * 16.0 - uTime * 4.5));
    float inner = exp(-pow((r - 0.56) * 40.0, 2.0)) * smoothstep(0.35, 0.65, cos(ang * 12.0 + uTime * 3.8));
    float square = exp(-pow((max(abs(p.x), abs(p.y)) - 0.62) * 28.0, 2.0)) * step(r, 0.92);

    float glow = outer * 1.4 + mid * 1.0 + inner * 0.85 + square * 0.6;
    vec3 gold = vec3(1.0, 0.796, 0.333);
    vec3 cream = vec3(1.0, 0.988, 0.882);
    vec3 col = mix(gold, cream, clamp(outer * 0.75, 0.0, 1.0)) * glow;
    gl_FragColor = vec4(col, clamp(glow * uOpacity, 0.0, 1.0));
  }
`,lu=class{constructor(e=1280,n=720){this.width=e,this.height=n,this.renderer=new su({alpha:!0,antialias:!0,premultipliedAlpha:!1,preserveDrawingBuffer:!0}),this.renderer.setPixelRatio(1),this.renderer.setSize(e,n,!1),this.renderer.setClearColor(0,0),this.canvas=this.renderer.domElement,this.scene=new So,this.camera=new Mn(45,e/n,.05,50),this.camera.position.set(0,0,2.2);let i=new Oo(16777215,.7),s=new Uo(16769252,1.3);s.position.set(-1.4,1.2,2.5),this.scene.add(i,s),this._initOpticBlast(),this._initSorcererPortal(),this._initSteelMask(),this._initGoldRings()}_initOpticBlast(){this.visorGroup=new Gn,this.visorGroup.visible=!1;let e=new Po(.46,.46,.2,38,1,!0,-Math.PI*.33,Math.PI*.66);this.visorUniforms={uTime:{value:0},uCharge:{value:0},uFire:{value:0}};let n=new ln({vertexShader:kE,fragmentShader:GE,uniforms:this.visorUniforms,transparent:!0,side:cn,depthWrite:!0}),i=new Xt(e,n);i.position.set(0,0,-.28),this.visorGroup.add(i);let s=new Io({color:1381660,metalness:.78,roughness:.28}),r=new ks(.055,.16,.38),a=new Xt(r,s);a.position.set(-.37,0,-.02);let o=new Xt(r,s);o.position.set(.37,0,-.02),this.visorGroup.add(a,o),this.beamUniforms={uTime:{value:0},uIntensity:{value:0}};let l=new ln({vertexShader:zE,fragmentShader:VE,uniforms:this.beamUniforms,transparent:!0,blending:br,depthWrite:!1,side:cn}),c=5.6,h=new ys(c,.56);h.translate(c*.5,0,0),this.beamGroup=new Gn,this.beamGroup.position.set(0,0,.18),this.beamGroup.rotation.y=-Math.PI/2;let u=new Xt(h,l),d=new Xt(h,l);d.rotation.x=Math.PI/2,this.beamGroup.add(u,d),this.visorGroup.add(this.beamGroup),this.scene.add(this.visorGroup)}_initSorcererPortal(){this.portalGroup=new Gn,this.portalGroup.visible=!1,this.portalUniforms={uTime:{value:0},uOpen:{value:0},uRingGlow:{value:0},uFlare:{value:0}};let e=new ln({vertexShader:HE,fragmentShader:WE,uniforms:this.portalUniforms,transparent:!0,depthWrite:!1,side:cn});this.portalMesh=new Xt(new ys(2,2),e),this.portalGroup.add(this.portalMesh);let n=170,i=new Float32Array(n*3),s=new Float32Array(n*3);this.sparkAngles=new Float32Array(n),this.sparkSpeeds=new Float32Array(n),this.sparkSpread=new Float32Array(n),this.sparkPhases=new Float32Array(n);for(let a=0;a<n;a++){this.sparkAngles[a]=Math.random()*Math.PI*2,this.sparkSpeeds[a]=1.6+Math.random()*2.8,this.sparkSpread[a]=Math.random(),this.sparkPhases[a]=Math.random();let o=new Ke().setHSL(.08+Math.random()*.06,1,.65+Math.random()*.3);s[a*3]=o.r,s[a*3+1]=o.g,s[a*3+2]=o.b}let r=new Hn;r.setAttribute("position",new zn(i,3)),r.setAttribute("color",new zn(s,3)),this.sparkPoints=new Ao(r,new ba({size:.04,vertexColors:!0,transparent:!0,opacity:.95,blending:br,depthWrite:!1})),this.portalGroup.add(this.sparkPoints),this.scene.add(this.portalGroup)}_initSteelMask(){this.maskGroup=new Gn,this.maskGroup.visible=!1,this.maskUniforms={uTime:{value:0},uScanProgress:{value:0},uGreenGlow:{value:0}},this.hoodUniforms={uScanProgress:{value:0},uGreenGlow:{value:0}};let e=new wa(.42,28,28,Math.PI*.08,Math.PI*.84,Math.PI*.14,Math.PI*.72),n=e.attributes.position;for(let c=0;c<n.count;c++){let h=n.getX(c),u=n.getY(c),d=n.getZ(c),f=u<0?1-Math.min(.36,-u*.78):1;h*=.92*f,u*=1.24;let _=Math.exp(-Math.pow(h*7.5,2))*(u>-.18&&u<.35?.08:0);d=d*.78+_,n.setXYZ(c,h,u,d)}e.computeVertexNormals();let i=new ln({vertexShader:XE,fragmentShader:$E,uniforms:this.maskUniforms,transparent:!0,side:cn}),s=new Xt(e,i);s.position.set(0,-.02,.04);let r=new wa(.58,30,26,Math.PI*.85,Math.PI*1.3,.02,Math.PI*.92),a=r.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),d=a.getZ(c);h*=.96,u*=1.28,u>.3&&(u+=.14*Math.exp(-h*h*12)),a.setXYZ(c,h,u,d*.92)}r.computeVertexNormals();let o=new ln({vertexShader:qE,fragmentShader:YE,uniforms:this.hoodUniforms,transparent:!0,side:cn}),l=new Xt(r,o);l.position.set(0,.04,-.08),this.maskGroup.add(l,s),this.scene.add(this.maskGroup)}_initGoldRings(){this.goldGroup=new Gn,this.goldGroup.visible=!1,this.goldUniforms={uTime:{value:0},uOpacity:{value:0}};let e=new ln({vertexShader:jE,fragmentShader:KE,uniforms:this.goldUniforms,transparent:!0,blending:br,depthWrite:!1,side:cn});this.goldRingMeshes=[0,1,2].map(()=>{let n=new Xt(new ys(1.6,1.6),e);return this.goldGroup.add(n),n}),this.scene.add(this.goldGroup)}resize(e,n){this.width===e&&this.height===n||(this.width=e,this.height=n,this.camera.aspect=e/n,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,n,!1))}screenToWorld(e,n,i=0){let s=this.camera.position.z-i,r=Math.tan(Jh.degToRad(this.camera.fov)/2)*s,a=r*this.camera.aspect;return{x:(e*2-1)*a,y:(1-n*2)*r,worldWidth:a*2,worldHeight:r*2}}hideAll(){this.visorGroup.visible=!1,this.portalGroup.visible=!1,this.maskGroup.visible=!1,this.goldGroup.visible=!1}setOpticBlast({visible:e,time:n,charge:i=0,fire:s=0,eyeCenter:r,eyeSpan:a,quaternion:o,beamScaleY:l=1}){if(this.visorGroup.visible=e,!e)return;let c=this.screenToWorld(r.x,r.y,0);this.visorGroup.position.set(c.x,c.y,0),this.visorGroup.scale.setScalar(Math.max(.28,a*c.worldWidth/.34)),o?this.visorGroup.quaternion.copy(o):this.visorGroup.rotation.set(0,0,0),this.visorUniforms.uTime.value=n,this.visorUniforms.uCharge.value=i,this.visorUniforms.uFire.value=s,this.beamGroup.visible=s>.02,this.beamGroup.scale.set(1,Math.max(.18,l*(.5+s*.95)),1),this.beamUniforms.uTime.value=n,this.beamUniforms.uIntensity.value=s}setSorcererPortal({visible:e,time:n,center:i,radius:s=.44,open:r=0,ringGlow:a=0,flare:o=0,dt:l=.016}){if(this.portalGroup.visible=e,!e)return;let c=this.screenToWorld(i.x,i.y,-.1);this.portalGroup.position.set(c.x,c.y,-.1);let h=Math.max(.45,s*c.worldHeight*1.18);this.portalMesh.scale.setScalar(h),this.sparkPoints.scale.setScalar(h),this.portalUniforms.uTime.value=n,this.portalUniforms.uOpen.value=r,this.portalUniforms.uRingGlow.value=a,this.portalUniforms.uFlare.value=o;let u=Jh.lerp(.06,.86,r),d=this.sparkPoints.geometry.attributes.position.array;for(let f=0;f<this.sparkAngles.length;f++){this.sparkAngles[f]-=this.sparkSpeeds[f]*l;let _=(this.sparkPhases[f]+n*1.7)%1,x=_*(.05+this.sparkSpread[f]*.22)*a,m=this.sparkAngles[f];d[f*3]=Math.cos(m)*.64*(u+x),d[f*3+1]=Math.sin(m)*.92*(u+x)-_*.06,d[f*3+2]=(this.sparkSpread[f]-.5)*.16}this.sparkPoints.geometry.attributes.position.needsUpdate=!0,this.sparkPoints.material.opacity=Math.min(1,a*1.1)}setSteelMask({visible:e,time:n,center:i,eyeSpan:s,quaternion:r,scanProgress:a=1,greenGlow:o=0}){if(this.maskGroup.visible=e,!e)return;let l=this.screenToWorld(i.x,i.y,0);this.maskGroup.position.set(l.x,l.y-.02,0),this.maskGroup.scale.setScalar(Math.max(.32,s*l.worldWidth/.3)),r?this.maskGroup.quaternion.copy(r):this.maskGroup.rotation.set(0,0,0),this.maskUniforms.uTime.value=n,this.maskUniforms.uScanProgress.value=a,this.maskUniforms.uGreenGlow.value=o,this.hoodUniforms.uScanProgress.value=a,this.hoodUniforms.uGreenGlow.value=o}setGoldRings({visible:e,time:n,center:i={x:.5,y:.52},scale:s=1,opacity:r=0}){if(this.goldGroup.visible=e,!e)return;let a=this.screenToWorld(i.x,i.y,0);this.goldGroup.position.set(a.x,a.y,0),this.goldUniforms.uTime.value=n,this.goldUniforms.uOpacity.value=r,this.goldRingMeshes[0].rotation.set(1.18,.2,n*1.4),this.goldRingMeshes[0].scale.setScalar(s*.95),this.goldRingMeshes[1].rotation.set(.95,-.45,-n*1.9),this.goldRingMeshes[1].scale.setScalar(s*.72),this.goldRingMeshes[2].rotation.set(1.38,.52,n*2.4),this.goldRingMeshes[2].scale.setScalar(s*1.15)}render(){return this.renderer.render(this.scene,this.camera),this.canvas}dispose(){this.renderer.dispose()}}});function QE(t,e){let n=t?.faceLandmarks,i={x:.5,y:.42},s=.13,r=e;if(n&&n.length>263){let a=n[33],o=n[263];if(i={x:(a.x+o.x)*.5,y:(a.y+o.y)*.5},s=Math.max(.085,Math.hypot(o.x-a.x,o.y-a.y)),t.faceMatrix&&t.faceMatrix.length===16)B1.fromArray(t.faceMatrix),B1.decompose(ZE,k1,JE),r.copy(k1);else{let l=n[1]||n[4],c=-Math.atan2(o.y-a.y,o.x-a.x),h=(l.x-i.x)/s*1.15,u=((l.y-i.y)/s-.52)*.9;r.setFromEuler(new xi(u,h,c,"YXZ"))}}else r.identity();return{eyeCenter:i,eyeSpan:s,quat:r}}function eA(t){return cu.set(0,0,1).applyQuaternion(t),cu.z>.965&&Math.abs(cu.x)<.24&&Math.abs(cu.y)<.24}var B1,ZE,k1,JE,cu,hu,G1=Yt(()=>{ou();B1=new dt,ZE=new O,k1=new nn,JE=new O,cu=new O(0,0,1);hu=class{constructor(){this.id="optic",this.active=!1,this.elapsed=0,this.vanishStart=null,this.duration=4.9,this.smoothQuat=new nn,this.lastQuat=new nn,this.smoothCenter={x:.5,y:.42},this.smoothSpan=.13}trigger(){this.active=!0,this.elapsed=0,this.vanishStart=null}stop(){this.active=!1,this.elapsed=0,this.vanishStart=null}needsSegmentation(){return!1}update({dt:e,time:n,tracking:i,threeFX:s,width:r,height:a}){if(!this.active)return s.setOpticBlast({visible:!1,time:n}),{active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null};this.elapsed+=e;let o=this.elapsed,l=QE(i,this.lastQuat),c=Math.min(1,e*16);this.smoothCenter.x+=(l.eyeCenter.x-this.smoothCenter.x)*c,this.smoothCenter.y+=(l.eyeCenter.y-this.smoothCenter.y)*c,this.smoothSpan+=(l.eyeSpan-this.smoothSpan)*c,this.smoothQuat.slerp(l.quat,c),this.vanishStart===null&&(o>1.55&&i?.faceLandmarks&&eA(this.smoothQuat)||o>=2.75)&&(this.vanishStart=o);let h=0,u=0,d=!0,f=1,_=1,x=0;if(this.vanishStart===null)o<.7?h=Math.min(1,o/.7):(h=1,u=Math.min(1,(o-.7)/.14)*(.94+.12*Math.sin(o*54)),_=1.05+.15*Math.sin(o*36));else{let m=o-this.vanishStart;if(m<.55){let p=m/.55;u=Math.max(0,1-p*1.4),h=1,d=p<.35,x=Math.sin(Math.min(1,p*1.35)*Math.PI*.5)*.94,p>.45&&(f=0)}else if(m<1.55){let p=(m-.55)/1;d=!1,f=0,x=Math.max(0,(1-p*1.8)*.94)}else if(m<2.25)d=!1,f=Math.min(1,(m-1.55)/.7);else return this.stop(),s.setOpticBlast({visible:!1,time:n}),{active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null}}return s.setOpticBlast({visible:d,time:n,charge:h,fire:u,eyeCenter:this.smoothCenter,eyeSpan:this.smoothSpan,quaternion:this.smoothQuat,beamScaleY:_}),{active:!0,vanishAlpha:f,shakeX:0,shakeY:0,overlay:{eyeX:this.smoothCenter.x*r,eyeY:this.smoothCenter.y*a,faceRadius:Math.max(80,this.smoothSpan*r*1.65),glowStrength:Math.min(1,h*.45+u*.95),flare:u,redFlash:x}}}draw2DOverlay(e,n,i,s){if(s){if(s.glowStrength>.02){e.save(),e.globalCompositeOperation="screen";let r=e.createRadialGradient(s.eyeX,s.eyeY,s.faceRadius*.08,s.eyeX,s.eyeY,s.faceRadius*2.8);r.addColorStop(0,`rgba(255, 240, 245, ${.52*s.glowStrength})`),r.addColorStop(.22,`rgba(255, 58, 102, ${.65*s.glowStrength})`),r.addColorStop(.55,`rgba(238, 16, 45, ${.38*s.glowStrength})`),r.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i),e.restore()}if(s.flare>.08){e.save(),e.globalCompositeOperation="screen";let r=e.createLinearGradient(0,s.eyeY,n,s.eyeY);r.addColorStop(0,"rgba(255, 255, 255, 0)"),r.addColorStop(Math.max(.05,Math.min(.95,s.eyeX/n)),`rgba(255, 245, 250, ${.72*s.flare})`),r.addColorStop(1,"rgba(255, 90, 120, 0)"),e.fillStyle=r,e.fillRect(0,s.eyeY-4,n,8),e.restore()}if(s.redFlash>.01){e.save(),e.fillStyle=`rgba(238, 16, 45, ${s.redFlash})`,e.fillRect(0,0,n,i);let r=e.createRadialGradient(n*.5,i*.36,10,n*.5,i*.36,n*.45);r.addColorStop(0,`rgba(255, 225, 232, ${s.redFlash*.72})`),r.addColorStop(1,"rgba(238, 16, 45, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i),e.restore()}}}}});function iA(t,e){let n=t?.faceLandmarks,i={x:.5,y:.44},s=.13,r=e;if(n&&n.length>263){let a=n[33],o=n[263];i={x:(a.x+o.x)*.5,y:(a.y+o.y)*.5+.02},s=Math.max(.085,Math.hypot(o.x-a.x,o.y-a.y)),t.faceMatrix?.length===16?(z1.fromArray(t.faceMatrix),z1.decompose(tA,V1,nA),r.copy(V1)):r.identity()}else r.identity();return{center:i,eyeSpan:s,quat:r}}function Ip(t,e,n,i,s,r){if(r<=.01)return;t.save(),t.globalAlpha=r,t.save(),t.globalCompositeOperation="screen";let a=t.createRadialGradient(e,n,i*.06,e,n,i*1.45);a.addColorStop(0,"rgba(240, 255, 245, 0.95)"),a.addColorStop(.28,"rgba(134, 245, 185, 0.78)"),a.addColorStop(.62,"rgba(22, 163, 98, 0.42)"),a.addColorStop(1,"rgba(7, 56, 46, 0)"),t.fillStyle=a,t.beginPath(),t.arc(e,n,i*1.45,0,Math.PI*2),t.fill(),t.restore();for(let o=0;o<16;o++){let l=o/16*Math.PI*2+s*(1.8+o%3*.5),c=i*(.72+.24*Math.sin(s*3.5+o*2.1)),h=e+Math.cos(l)*c,u=n+Math.sin(l)*c,d=4+o%4*3.2;t.fillStyle=o%2===0?"rgba(8, 28, 22, 0.85)":"rgba(16, 98, 68, 0.78)",t.beginPath(),t.arc(h,u,d,0,Math.PI*2),t.fill()}t.restore()}function Lp(t,e,n,i,s,r,a){t.save(),t.globalAlpha=a,t.globalCompositeOperation="screen",t.strokeStyle="#b8ffd4",t.lineWidth=2.6,t.shadowColor="#16c172",t.shadowBlur=14,t.beginPath(),t.moveTo(e,n);let o=12;for(let l=1;l<o;l++){let c=l/o,h=Math.sin(r*42+l*9.3)*24*Math.sin(c*Math.PI);t.lineTo(e+(i-e)*c,n+(s-n)*c+h)}t.lineTo(i,s),t.stroke(),t.restore()}function sA(t,e,n,i,s,r,a){if(a<=.01)return;t.save(),t.globalAlpha=a;let o=t.createRadialGradient(e,n,i*.05,e,n,i);o.addColorStop(0,"rgba(210, 255, 228, 0.78)"),o.addColorStop(.5,"rgba(22, 168, 102, 0.56)"),o.addColorStop(.85,"rgba(7, 56, 46, 0.72)"),o.addColorStop(1,"rgba(7, 56, 46, 0)"),t.fillStyle=o,t.beginPath(),t.ellipse(e,n,i,s,0,0,Math.PI*2),t.fill();for(let l of[1,.84,.66,.42])t.strokeStyle=l>.8?"#cfffdf":"#22d37b",t.lineWidth=l===1?4.5:2.2,t.shadowColor="#16c172",t.shadowBlur=16,t.beginPath(),t.ellipse(e,n,i*l,s*l,0,0,Math.PI*2),t.stroke();t.shadowBlur=0;for(let l=0;l<36;l++){let c=l/36*Math.PI*2+r*1.4,h=e+Math.cos(c)*i*(.98+.05*Math.sin(l*4+r*6)),u=n+Math.sin(c)*s*(.98+.05*Math.cos(l*4+r*6));t.fillStyle=l%3===0?"rgba(8, 22, 18, 0.82)":"rgba(225, 255, 236, 0.92)",t.beginPath(),t.arc(h,u,l%3===0?5.2:2.8,0,Math.PI*2),t.fill()}t.restore()}var z1,tA,V1,nA,uu,H1=Yt(()=>{ou();z1=new dt,tA=new O,V1=new nn,nA=new O;uu=class{constructor(){this.id="steel-mask",this.active=!1,this.elapsed=0,this.duration=6.2,this.smoothQuat=new nn,this.lastQuat=new nn,this.smoothCenter={x:.5,y:.44},this.smoothSpan=.13}trigger(){this.active=!0,this.elapsed=0}stop(){this.active=!1,this.elapsed=0}needsSegmentation(){return this.active&&this.elapsed>=3.7}update({dt:e,time:n,tracking:i,threeFX:s,width:r,height:a}){if(!this.active)return s.setSteelMask({visible:!1,time:n}),{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let o=this.elapsed;if(o>=this.duration)return this.stop(),s.setSteelMask({visible:!1,time:n}),{active:!1,vanishAlpha:1,overlay:null};let l=iA(i,this.lastQuat),c=Math.min(1,e*15);this.smoothCenter.x+=(l.center.x-this.smoothCenter.x)*c,this.smoothCenter.y+=(l.center.y-this.smoothCenter.y)*c,this.smoothSpan+=(l.eyeSpan-this.smoothSpan)*c,this.smoothQuat.slerp(l.quat,c);let h={x:r*.28,y:a*.48},u={x:r*.72,y:a*.48};if(i?.hands?.length>=1){let S=i.hands[0];if(u={x:S[9].x*r,y:S[9].y*a},i.hands.length>=2){let g=i.hands[1];h={x:g[9].x*r,y:g[9].y*a}}}let d=0,f=0,_=0,x=!1,m=0,p=0,M=a*.14,C=-1,w=0,A=1;if(o<.75)d=Math.min(1,o/.35),w=d*.25;else if(o<1.65){let S=(o-.75)/.9;x=!0,_=Math.min(1,S),d=Math.max(0,1-S*1.6),w=.28}else if(o<3.05){let S=(o-1.65)/1.4;x=!0,_=1,f=Math.min(1,S*2.2),m=S>.35?Math.min(1,(S-.35)*2.5):0,w=.42}else if(o<3.95){let S=(o-3.05)/.9;x=!0,_=1,f=Math.max(0,1-S*2.5),p=Math.min(1,S*1.8),M=a*.14,w=.5}else if(o<4.9){let S=(o-3.95)/.95;x=!0,_=1,p=1,M=a*(.14+S*.96),C=M,w=(1-S)*.45}else o<5.65?(x=!1,A=0,p=0):(x=!1,A=Math.min(1,(o-5.65)/.55));return s.setSteelMask({visible:x,time:n,center:this.smoothCenter,eyeSpan:this.smoothSpan,quaternion:this.smoothQuat,scanProgress:_,greenGlow:w}),{active:!0,vanishAlpha:A,wipeTopY:C,shakeX:0,shakeY:0,overlay:{time:n,leftPalm:h,rightPalm:u,singleSphere:d,dualSpheres:f,arcAlpha:m,discAlpha:p,discY:M,greenWash:w}}}draw2DOverlay(e,n,i,s){if(!s)return;if(s.greenWash>.02){e.save(),e.globalCompositeOperation="screen";let a=e.createRadialGradient(n*.5,i*.45,40,n*.5,i*.5,n*.6);a.addColorStop(0,`rgba(22, 193, 114, ${s.greenWash*.35})`),a.addColorStop(1,"rgba(7, 56, 46, 0)"),e.fillStyle=a,e.fillRect(0,0,n,i),e.restore()}let r=Math.min(n,i)*.14;s.singleSphere>.02&&Ip(e,s.rightPalm.x,s.rightPalm.y,r,s.time,s.singleSphere),s.dualSpheres>.02&&(Ip(e,s.leftPalm.x,s.leftPalm.y,r*1.12,s.time,s.dualSpheres),Ip(e,s.rightPalm.x,s.rightPalm.y,r*1.12,-s.time,s.dualSpheres)),s.arcAlpha>.02&&(Lp(e,s.leftPalm.x,s.leftPalm.y,s.rightPalm.x,s.rightPalm.y,s.time,s.arcAlpha),Lp(e,s.leftPalm.x,s.leftPalm.y,n*.5,i*.42,s.time+1.3,s.arcAlpha*.85),Lp(e,s.rightPalm.x,s.rightPalm.y,n*.5,i*.42,s.time+2.7,s.arcAlpha*.85)),s.discAlpha>.02&&sA(e,n*.5,s.discY,n*.33,i*.11,s.time,s.discAlpha)}}});function W1(t){return 1-Math.pow(1-t,3)}function rA(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2}function aA(t,e,n,i,s,r){if(r<=.01)return;t.save(),t.translate(e,n),t.rotate(s),t.globalAlpha=r,t.globalCompositeOperation="screen";let a=t.createRadialGradient(0,0,i*.05,0,0,i*1.45);a.addColorStop(0,"rgba(255, 252, 225, 0.95)"),a.addColorStop(.35,"rgba(255, 203, 85, 0.62)"),a.addColorStop(.7,"rgba(235, 146, 47, 0.28)"),a.addColorStop(1,"rgba(183, 96, 27, 0)"),t.fillStyle=a,t.beginPath(),t.arc(0,0,i*1.45,0,Math.PI*2),t.fill(),t.strokeStyle="#FFE990",t.lineWidth=3.2,t.beginPath(),t.arc(0,0,i,0,Math.PI*2),t.stroke(),t.strokeStyle="#FFCB55",t.lineWidth=2,t.beginPath(),t.arc(0,0,i*.82,0,Math.PI*2),t.stroke(),t.lineWidth=2.4;for(let o=0;o<24;o++){let l=o/24*Math.PI*2;t.beginPath(),t.moveTo(Math.cos(l)*i*.82,Math.sin(l)*i*.82),t.lineTo(Math.cos(l)*i,Math.sin(l)*i),t.stroke()}for(let o of[0,Math.PI/4]){t.save(),t.rotate(o);let l=i*.56;t.strokeStyle="#FFFCE1",t.lineWidth=2.2,t.strokeRect(-l,-l,l*2,l*2),t.restore()}t.fillStyle="rgba(235, 146, 47, 0.72)",t.beginPath(),t.arc(0,0,i*.26,0,Math.PI*2),t.fill(),t.restore()}var du,X1=Yt(()=>{du=class{constructor(){this.id="portal",this.active=!1,this.elapsed=0,this.duration=6.2,this.center={x:.62,y:.48},this.glyphPos={x:.36,y:.54},this.sparks=[]}trigger(e={}){this.active=!0,this.elapsed=0,this.sparks=[],e.anchor&&Number.isFinite(e.anchor.x)?this.center={x:Math.min(.72,Math.max(.32,e.anchor.x)),y:Math.min(.65,Math.max(.36,e.anchor.y))}:this.center={x:.62,y:.48},this.glyphPos={x:Math.max(.22,this.center.x-.24),y:Math.min(.72,this.center.y+.08)}}stop(){this.active=!1,this.elapsed=0,this.sparks=[]}needsSegmentation(){return this.active&&this.elapsed>=.7&&this.elapsed<=3.6}update({dt:e,time:n,tracking:i,threeFX:s,width:r,height:a}){if(!this.active)return s.setSorcererPortal({visible:!1,time:n}),{active:!1,vanishAlpha:1,personTransform:null,drawPortalBehindPerson:!1,overlay:null};this.elapsed+=e;let o=this.elapsed;if(o>=this.duration)return this.stop(),s.setSorcererPortal({visible:!1,time:n}),{active:!1,vanishAlpha:1,personTransform:null,drawPortalBehindPerson:!1,overlay:null};if(i?.hands?.length){let p=i.hands[0];this.glyphPos={x:(p[0].x+p[5].x+p[9].x+p[13].x+p[17].x)/5,y:(p[0].y+p[5].y+p[9].y+p[13].y+p[17].y)/5}}let l=0,c=!1,h=0,u=0,d=0,f=1,_=null,x=0,m=.42;if(o<.95){let p=o/.95;l=p<.75?Math.min(1,p*2.2):1-(p-.75)/.25,p>.65&&(c=!0,h=W1((p-.65)/.35)*.45,u=(p-.65)/.35)}else if(o<1.9){let p=(o-.95)/.95;c=!0,h=.45+W1(p)*.55,u=1}else if(o<3.1){let p=(o-1.9)/1.2,M=rA(p);c=!0,h=1,u=1,d=Math.sin(p*Math.PI)*.85,x=Math.sin(p*Math.PI),f=Math.max(0,1-Math.pow(p,1.9)),_={scale:Math.max(.06,1-M*.92),offsetX:(this.center.x-.5)*r*M,offsetY:(this.center.y-.5)*a*M,rotation:M*.12,centerX:this.center.x*r,centerY:this.center.y*a}}else if(o<5.05)c=!0,h=1,u=1,f=0;else if(o<5.65){let p=(o-5.05)/.6;c=!0,h=Math.max(0,1-Math.pow(p,1.5)),u=Math.max(0,1-p),f=0}else c=!1,f=Math.min(1,(o-5.65)/.55);if(s.setSorcererPortal({visible:c,time:n,center:this.center,radius:m,open:h,ringGlow:u,flare:d,dt:e}),c&&u>.25&&this.sparks.length<130){let p=this.center.x*r,M=this.center.y*a,C=m*a*.36*h,w=m*a*.52*h;for(let A=0;A<5;A++){let S=Math.random()*Math.PI*2,g=130+Math.random()*260;this.sparks.push({x:p+Math.cos(S)*C,y:M+Math.sin(S)*w,vx:-Math.sin(S)*g+Math.cos(S)*55,vy:Math.cos(S)*g+70,life:1,size:1.4+Math.random()*2.5})}}for(let p=this.sparks.length-1;p>=0;p--){let M=this.sparks[p];M.x+=M.vx*e,M.y+=M.vy*e,M.vx*=.96,M.vy=M.vy*.96+110*e,M.life-=e*1.65,M.life<=0&&this.sparks.splice(p,1)}return{active:!0,vanishAlpha:f,personTransform:_,drawPortalBehindPerson:!0,shakeX:0,shakeY:0,overlay:{time:n,glyphX:this.glyphPos.x*r,glyphY:this.glyphPos.y*a,glyphRadius:Math.min(r,a)*.16,glyphAlpha:l,cx:this.center.x*r,cy:this.center.y*a,streakStrength:x,sparks:this.sparks}}}draw2DOverlay(e,n,i,s){if(s){if(s.glyphAlpha>.01&&aA(e,s.glyphX,s.glyphY,s.glyphRadius,s.time*1.8,s.glyphAlpha),s.streakStrength>.02){e.save(),e.globalCompositeOperation="screen";for(let r=0;r<22;r++){let a=r/22*Math.PI*2+Math.sin(s.time*3+r)*.12,o=n*(.28+.18*Math.sin(r*1.7+s.time*5)),l=s.cx+Math.cos(a)*o,c=s.cy+Math.sin(a)*o*.72,h=e.createLinearGradient(l,c,s.cx,s.cy);h.addColorStop(0,"rgba(183, 96, 27, 0)"),h.addColorStop(.55,`rgba(235, 146, 47, ${.42*s.streakStrength})`),h.addColorStop(1,`rgba(255, 252, 225, ${.72*s.streakStrength})`),e.strokeStyle=h,e.lineWidth=10+r%4*7,e.lineCap="round",e.beginPath(),e.moveTo(l,c),e.lineTo(s.cx,s.cy),e.stroke()}e.restore()}if(s.sparks?.length){e.save(),e.globalCompositeOperation="lighter",e.lineCap="round";for(let r of s.sparks)e.strokeStyle=`rgba(255, ${Math.round(170+r.life*80)}, ${Math.round(65+r.life*145)}, ${r.life})`,e.lineWidth=r.size*r.life,e.beginPath(),e.moveTo(r.x,r.y),e.lineTo(r.x-r.vx*.032,r.y-r.vy*.032),e.stroke();e.restore()}}}}});var fu,$1=Yt(()=>{fu=class{constructor(){this.id="telepath",this.active=!1,this.elapsed=0,this.duration=4.6,this.center={x:.5,y:.42}}trigger(){this.active=!0,this.elapsed=0}stop(){this.active=!1,this.elapsed=0}needsSegmentation(){return this.active&&this.elapsed>=.45&&this.elapsed<=3.9}update({dt:e,tracking:n,width:i,height:s}){if(!this.active)return{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let r=this.elapsed;if(r>=this.duration)return this.stop(),{active:!1,vanishAlpha:1,overlay:null};n?.faceLandmarks?.[1]&&(this.center={x:n.faceLandmarks[1].x,y:n.faceLandmarks[1].y-.05});let a=0,o=1,l=0;if(r<.75)a=Math.min(1,r/.55);else if(r<2.65){let c=(r-.75)/1.9;a=1-c*.3,o=Math.max(0,1-Math.pow(c,1.35)),l=Math.sin(c*Math.PI)*34}else r<3.9?(a=Math.max(0,.7*(1-(r-2.65)/.8)),o=0):o=Math.min(1,(r-3.9)/.7);return{active:!0,vanishAlpha:o,ghostSpread:l,overlay:{t:r,cx:this.center.x*i,cy:this.center.y*s,rippleAlpha:a}}}draw2DOverlay(e,n,i,s){if(!s||s.rippleAlpha<=.02)return;e.save(),e.globalCompositeOperation="screen";let r=e.createRadialGradient(s.cx,s.cy,20,s.cx,s.cy,n*.55);r.addColorStop(0,`rgba(125, 211, 252, ${.34*s.rippleAlpha})`),r.addColorStop(.5,`rgba(139, 92, 246, ${.22*s.rippleAlpha})`),r.addColorStop(1,"rgba(15, 23, 42, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i);for(let a=0;a<4;a++){let o=(s.t*1.45+a*.25)%1,l=30+o*n*.42,c=(1-o)*s.rippleAlpha*.75;e.strokeStyle=a%2===0?`rgba(56, 189, 248, ${c})`:`rgba(192, 132, 252, ${c})`,e.lineWidth=3.5*(1-o*.5),e.beginPath(),e.arc(s.cx,s.cy,l,0,Math.PI*2),e.stroke()}e.restore()}}});var pu,q1=Yt(()=>{pu=class{constructor(){this.id="claws",this.active=!1,this.elapsed=0,this.duration=4.4,this.sparks=[]}trigger(){this.active=!0,this.elapsed=0,this.sparks=[]}stop(){this.active=!1,this.elapsed=0,this.sparks=[]}needsSegmentation(){return this.active&&this.elapsed>=.8&&this.elapsed<=3.6}update({dt:e,width:n,height:i}){if(!this.active)return{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let s=this.elapsed;if(s>=this.duration)return this.stop(),{active:!1,vanishAlpha:1,overlay:null};let a=[.22,.78,1.32].map((c,h)=>{let u=s-c;if(u<0||u>1.35)return null;let d=Math.min(1,u/.16),f=u<.35?1:Math.max(0,1-(u-.35)/1);return{idx:h,drawP:d,fade:f,isLeft:h%2===0}}).filter(Boolean);for(let c of a)if(c.drawP>.1&&c.drawP<.98&&this.sparks.length<95)for(let h=0;h<4;h++)this.sparks.push({x:(c.isLeft?c.drawP:1-c.drawP)*n*.85+n*.08,y:c.drawP*i*.75+i*.12+(h-1.5)*42,vx:(Math.random()-.5)*420,vy:(Math.random()-.5)*320,life:1,size:2+Math.random()*3.5});for(let c=this.sparks.length-1;c>=0;c--){let h=this.sparks[c];h.x+=h.vx*e,h.y+=h.vy*e,h.vy+=260*e,h.life-=e*2.2,h.life<=0&&this.sparks.splice(c,1)}let o=1,l=0;return s>=.2&&s<1.65&&(l=a.some(c=>c.drawP<.95)?14:3),s>=1.35&&s<2.2?o=Math.max(0,1-(s-1.35)/.85):s>=2.2&&s<3.65?o=0:s>=3.65&&(o=Math.min(1,(s-3.65)/.75)),{active:!0,vanishAlpha:o,shakeX:(Math.random()*2-1)*l,shakeY:(Math.random()*2-1)*l,overlay:{slashes:a,sparks:this.sparks}}}draw2DOverlay(e,n,i,s){if(s){e.save();for(let r of s.slashes){e.save(),e.globalAlpha=r.fade,e.globalCompositeOperation="screen";for(let a of[-58,0,58]){let o=r.isLeft?n*.08:n*.92,l=i*.1+a,c=r.isLeft?n*.92:n*.08,h=i*.88+a,u=o+(c-o)*r.drawP,d=l+(h-l)*r.drawP;e.strokeStyle="rgba(186, 230, 253, 0.72)",e.lineWidth=18*r.fade,e.lineCap="round",e.beginPath(),e.moveTo(o,l),e.lineTo(u,d),e.stroke(),e.strokeStyle="#ffffff",e.lineWidth=5.5*r.fade,e.beginPath(),e.moveTo(o,l),e.lineTo(u,d),e.stroke()}e.restore()}if(s.sparks.length){e.globalCompositeOperation="lighter";for(let r of s.sparks)e.fillStyle=`rgba(240, 249, 255, ${r.life})`,e.beginPath(),e.arc(r.x,r.y,r.size*r.life,0,Math.PI*2),e.fill()}e.restore()}}}});var mu,Y1=Yt(()=>{mu=class{constructor(){this.id="bifrost",this.active=!1,this.elapsed=0,this.duration=4.6,this.centerX=.5,this.handPos={x:.5,y:.2}}trigger(e={}){this.active=!0,this.elapsed=0,this.centerX=e.anchor?.x?Math.min(.7,Math.max(.3,e.anchor.x)):.5,this.handPos={x:this.centerX,y:.18}}stop(){this.active=!1,this.elapsed=0}needsSegmentation(){return this.active&&this.elapsed>=.8&&this.elapsed<=2.3}update({dt:e,tracking:n,width:i,height:s}){if(!this.active)return{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let r=this.elapsed;if(r>=this.duration)return this.stop(),{active:!1,vanishAlpha:1,overlay:null};if(n?.faceLandmarks?.[1]&&(this.centerX+=(n.faceLandmarks[1].x-this.centerX)*Math.min(1,e*8)),n?.hands?.length){let f=n.hands[0][9];this.handPos={x:f.x,y:f.y}}let a=0,o=0,l=0,c=0,h=0,u=1,d=0;if(r<.85){let f=r/.85;a=Math.min(1,f*1.4),o=Math.max(0,(f-.55)/.45)}else if(r<2.15){let f=(r-.85)/1.3;a=1-f*.6,l=.28+.06*Math.sin(f*Math.PI),c=Math.min(1,f*3.5),h=Math.min(1,f*3),u=Math.max(0,1-Math.pow(f,1.55)),d=-Math.pow(f,2)*s*.45}else if(r<3.45){let f=(r-2.15)/1.3;l=Math.max(.06,.28*(1-f*.72)),c=Math.max(0,1-f*1.05),h=Math.max(0,1-f*1.15),u=0}else r<4?u=0:u=Math.min(1,(r-4)/.6);return{active:!0,vanishAlpha:u,personOffsetY:d,shakeX:c>.5?(Math.random()-.5)*6:0,shakeY:0,overlay:{t:r,cx:this.centerX*i,hx:this.handPos.x*i,hy:this.handPos.y*s,charge:a,warmMix:o,beamWidth:l*i,beamAlpha:c,ringsAlpha:h}}}draw2DOverlay(e,n,i,s){if(s){if(s.charge>.02){e.save(),e.globalCompositeOperation="screen";let r=Math.min(n,i)*.26,a=e.createRadialGradient(s.hx,s.hy,8,s.hx,s.hy,r),o=s.warmMix>.3?`rgba(255, 200, 110, ${.72*s.charge})`:`rgba(186, 210, 255, ${.72*s.charge})`;a.addColorStop(0,`rgba(255, 255, 255, ${.95*s.charge})`),a.addColorStop(.35,o),a.addColorStop(1,"rgba(120, 85, 200, 0)"),e.fillStyle=a,e.fillRect(0,0,n,i),e.restore()}if(s.beamAlpha>.05&&(e.save(),e.fillStyle=`rgba(92, 68, 152, ${.18*s.beamAlpha})`,e.fillRect(0,0,n,i),e.restore()),s.beamAlpha>.02&&s.beamWidth>2){let r=s.cx-s.beamWidth*.5;e.save(),e.globalAlpha=s.beamAlpha,e.globalCompositeOperation="screen";let a=e.createLinearGradient(r,0,r+s.beamWidth,0);a.addColorStop(0,"rgba(255, 168, 36, 0)"),a.addColorStop(.1,"rgba(255, 190, 56, 0.85)"),a.addColorStop(.22,"rgba(255, 92, 168, 0.90)"),a.addColorStop(.32,"rgba(235, 42, 145, 0.92)"),a.addColorStop(.42,"rgba(255, 245, 168, 0.95)"),a.addColorStop(.5,"rgba(255, 255, 255, 1.00)"),a.addColorStop(.6,"rgba(130, 255, 195, 0.95)"),a.addColorStop(.72,"rgba(38, 226, 232, 0.92)"),a.addColorStop(.84,"rgba(132, 190, 255, 0.86)"),a.addColorStop(.94,"rgba(138, 86, 240, 0.55)"),a.addColorStop(1,"rgba(110, 60, 220, 0)"),e.fillStyle=a,e.fillRect(r,0,s.beamWidth,i);for(let l=0;l<20;l++){let c=l/19,h=r+c*s.beamWidth+Math.sin(s.t*14+l*3.1)*8,u=2+l%4*2.5;e.fillStyle=l%3===0?"rgba(255,255,255,0.72)":"rgba(220,245,255,0.38)",e.fillRect(h,0,u,i)}let o=e.createRadialGradient(s.cx,i*.92,10,s.cx,i*.92,s.beamWidth*1.45);o.addColorStop(0,`rgba(255, 255, 255, ${.85*s.beamAlpha})`),o.addColorStop(.4,`rgba(145, 92, 255, ${.55*s.beamAlpha})`),o.addColorStop(1,"rgba(40, 20, 120, 0)"),e.fillStyle=o,e.fillRect(0,i*.55,n,i*.45),e.restore()}if(s.ringsAlpha>.02){e.save(),e.globalAlpha=s.ringsAlpha,e.globalCompositeOperation="screen";let r=i*.89;for(let a=0;a<4;a++){let o=1+.05*Math.sin(s.t*10-a*1.4),l=n*(.2+a*.095)*o,c=l*.22;e.strokeStyle=a%2===0?"rgba(255, 250, 232, 0.9)":"rgba(255, 214, 130, 0.72)",e.lineWidth=4-a*.6,e.shadowColor="#ffffff",e.shadowBlur=12,e.beginPath(),e.ellipse(s.cx,r-a*6,l,c,0,0,Math.PI*2),e.stroke()}e.restore()}}}}});var gu,j1=Yt(()=>{gu=class{constructor(){this.id="snap",this.active=!1,this.elapsed=0,this.duration=5,this.snapPoint={x:.62,y:.46},this.particles=[],this.seeded=!1}trigger(e={}){this.active=!0,this.elapsed=0,this.particles=[],this.seeded=!1,e.anchor&&Number.isFinite(e.anchor.x)?this.snapPoint={x:e.anchor.x,y:e.anchor.y}:this.snapPoint={x:.62,y:.46}}stop(){this.active=!1,this.elapsed=0,this.particles=[],this.seeded=!1}needsSegmentation(){return this.active&&this.elapsed<=3.6}_seedAshFromMask(e,n,i){this.seeded=!0;let s=e?.personMask,r=e?.maskWidth||0,a=e?.maskHeight||0;if(s&&r>0&&a>0){let o=Math.max(2,Math.floor(r/44)),l=Math.max(2,Math.floor(a/38));for(let c=0;c<a;c+=l)for(let h=0;h<r;h+=o)if(s[c*r+h]>.48){let u=h/r,d=c/a,f=(1-u)*.95+d*.35+Math.random()*.25;this.particles.push({x:u*n,y:d*i,vx:95+Math.random()*190,vy:-35-Math.random()*110,delay:f,size:3+Math.random()*6.5,life:1,ember:Math.random()<.26})}}if(this.particles.length<180)for(let o=0;o<420;o++){let l=.28+Math.random()*.44,c=.16+Math.random()*.78;this.particles.push({x:l*n,y:c*i,vx:110+Math.random()*210,vy:-40-Math.random()*120,delay:(1-l)*.8+Math.random()*.4,size:3.5+Math.random()*6.5,life:1,ember:Math.random()<.28})}}update({dt:e,tracking:n,width:i,height:s}){if(!this.active)return{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let r=this.elapsed;if(r>=this.duration)return this.stop(),{active:!1,vanishAlpha:1,overlay:null};!this.seeded&&r>=.38&&this._seedAshFromMask(n,i,s);let a=0,o=i+40,l=1;if(r<.42)a=Math.sin(r/.42*Math.PI);else if(r<3.15){let c=(r-.42)/2.73;o=i*(1.05-c*1.15),l=Math.max(0,1-Math.pow(c,1.35));for(let h of this.particles)r-.42>=h.delay*.75&&(h.x+=h.vx*e,h.y+=h.vy*e+Math.sin(h.x*.03+r*8)*32*e,h.vx+=45*e,h.life=Math.max(0,h.life-e*.65))}else if(r<4.25){l=0;for(let c of this.particles)c.x+=c.vx*e,c.y+=c.vy*e,c.life=Math.max(0,c.life-e*1.2)}else l=Math.min(1,(r-4.25)/.75);return{active:!0,vanishAlpha:l,wipeRightX:r>=.42&&r<3.15?o:-1,overlay:{t:r,sx:this.snapPoint.x*i,sy:this.snapPoint.y*s,snapRing:a,particles:this.particles}}}draw2DOverlay(e,n,i,s){if(s){if(s.snapRing>.02){e.save(),e.globalCompositeOperation="screen";let r=18+(1-s.snapRing)*140;e.strokeStyle=`rgba(255, 240, 180, ${s.snapRing})`,e.lineWidth=6*s.snapRing,e.beginPath(),e.arc(s.sx,s.sy,r,0,Math.PI*2),e.stroke();let a=e.createRadialGradient(s.sx,s.sy,4,s.sx,s.sy,95);a.addColorStop(0,`rgba(255, 255, 255, ${s.snapRing})`),a.addColorStop(.45,`rgba(245, 158, 11, ${s.snapRing*.75})`),a.addColorStop(1,"rgba(245, 158, 11, 0)"),e.fillStyle=a,e.fillRect(0,0,n,i),e.restore()}if(s.particles?.length){e.save();for(let r of s.particles)if(!(r.life<=.02||s.t-.42<r.delay*.75)){if(r.ember)e.fillStyle=`rgba(255, ${Math.round(145+r.life*95)}, 45, ${r.life*.92})`;else{let a=Math.round(42+r.size/10*58);e.fillStyle=`rgba(${a}, ${a-4}, ${a-8}, ${r.life*.88})`}e.fillRect(r.x,r.y,r.size,r.size*.72)}e.restore()}}}}});var _u,K1=Yt(()=>{_u=class{constructor(){this.id="gold-rings",this.active=!1,this.elapsed=0,this.duration=5.1}trigger(){this.active=!0,this.elapsed=0}stop(){this.active=!1,this.elapsed=0}needsSegmentation(){return this.active&&this.elapsed>=1.2&&this.elapsed<=4.3}update({dt:e,time:n,threeFX:i,width:s,height:r}){if(!this.active)return i.setGoldRings({visible:!1,time:n}),{active:!1,vanishAlpha:1,overlay:null};this.elapsed+=e;let a=this.elapsed;if(a>=this.duration)return this.stop(),i.setGoldRings({visible:!1,time:n}),{active:!1,vanishAlpha:1,overlay:null};let o=0,l=1,c=1,h=0;if(a<1.1){let u=a/1.1;o=Math.min(1,u*1.4),l=.55+u*.72}else if(a<2.35){let u=(a-1.1)/1.25;o=1,l=1.27+Math.sin(u*Math.PI)*.16}else if(a<3.15){let u=(a-2.35)/.8;l=Math.max(.08,1.27*(1-u*.92)),o=1-u*.35,h=Math.sin(u*Math.PI)*.72,c=Math.max(0,1-Math.pow(u,1.6))}else a<4.35?(o=0,c=0):(o=0,c=Math.min(1,(a-4.35)/.75));return i.setGoldRings({visible:o>.02,time:n,center:{x:.5,y:.52},scale:l,opacity:o}),{active:!0,vanishAlpha:c,overlay:{t:a,flash:h,opacity:o}}}draw2DOverlay(e,n,i,s){if(s){if(s.opacity>.04){e.save(),e.globalCompositeOperation="screen";let r=e.createRadialGradient(n*.5,i*.52,20,n*.5,i*.52,n*.48);r.addColorStop(0,`rgba(255, 252, 225, ${.28*s.opacity})`),r.addColorStop(.5,`rgba(255, 203, 85, ${.24*s.opacity})`),r.addColorStop(1,"rgba(235, 146, 47, 0)"),e.fillStyle=r,e.fillRect(0,0,n,i),e.restore()}s.flash>.01&&(e.save(),e.fillStyle=`rgba(255, 224, 130, ${s.flash})`,e.fillRect(0,0,n,i),e.restore())}}}});function Z1(){return{optic:new hu,"steel-mask":new uu,portal:new du,telepath:new fu,claws:new pu,bifrost:new mu,snap:new gu,"gold-rings":new _u}}var J1=Yt(()=>{G1();H1();X1();$1();q1();Y1();j1();K1()});var vu,ey=Yt(()=>{Fa();of();k_();G_();O1();J1();vu=class{constructor({baseUrl:e,assetFetcher:n=null,outputCanvas:i=null,onStateChange:s=()=>{}}){this.baseUrl=e,this.onStateChange=s,this.canvas=i||document.createElement("canvas"),this.canvas.width=1280,this.canvas.height=720,this.ctx=this.canvas.getContext("2d",{alpha:!1}),this.video=null,this.running=!1,this.rafId=0,this.fallbackTimer=0,this.lastFrameMs=0,this.startMs=performance.now(),this.activePowerId=jp,this.gesturesEnabled=!0,this.showDebug=!1,this.tracker=new rc({baseUrl:e,assetFetcher:n,onStatus:r=>{this.trackingStatus=r,this._emitState()}}),this.trackingStatus={phase:"idle",message:"Waiting for camera\u2026"},this.gestures=new ac,this.background=new oc,this.background.onStateChange=()=>this._emitState(),this.threeFX=null,this.powers=Z1(),this.currentActivePower=null,this.outputStream=null}_ensureThreeFX(){this.threeFX||(this.threeFX=new lu(this.canvas.width,this.canvas.height))}_emitState(){this.onStateChange(this.getState())}getState(){return{activePowerId:this.activePowerId,gesturesEnabled:this.gesturesEnabled,hasCleanBg:this.background.hasCleanBg,countdownActive:this.background.countdownActive,countdownSec:this.background.countdownActive?this.background.lastDisplayedSec:0,powerRunning:!!this.currentActivePower?.active,trackingStatus:this.trackingStatus,showDebug:this.showDebug,hasFace:!!this.tracker.latest.faceLandmarks,handCount:this.tracker.latest.hands?.length||0}}setPower(e){let n=Cr(e);n&&(this.currentActivePower&&this.currentActivePower.id!==n.id&&(this.currentActivePower.stop(),this.currentActivePower=null,this.threeFX?.hideAll()),this.activePowerId=n.id,this.gestures.resetHold(),this._emitState())}setGesturesEnabled(e){this.gesturesEnabled=!!e,this.gesturesEnabled||this.gestures.resetHold(),this._emitState()}setShowDebug(e){this.showDebug=!!e,this._emitState()}triggerPower(e=this.activePowerId,n={}){let i=Cr(e),s=this.powers[i.id];return s?(this.currentActivePower&&this.currentActivePower!==s&&this.currentActivePower.stop(),this.threeFX?.hideAll(),this.activePowerId=i.id,this.currentActivePower=s,s.trigger(n),this._emitState(),!0):!1}stopPower(){this.currentActivePower&&(this.currentActivePower.stop(),this.currentActivePower=null),this.threeFX?.hideAll(),this._emitState()}startCleanBgCapture(){this.background.startCountdown()}clearCleanBg(){this.background.clear()}attachVideo(e){this.video=e,e.videoWidth>0&&e.videoHeight>0&&this._syncDimensions(e.videoWidth,e.videoHeight),!this.tracker.ready&&!this.tracker.loading&&this.tracker.init(),this._ensureThreeFX(),this.start()}captureStream(e=30){return this.outputStream||(this.outputStream=this.canvas.captureStream(e)),this.outputStream}_syncDimensions(e,n){if(!e||!n)return;let i=1280,s=e>i?i/e:1,r=Math.round(e*s),a=Math.round(n*s);(this.canvas.width!==r||this.canvas.height!==a)&&(this.canvas.width=r,this.canvas.height=a,this.threeFX?.resize(r,a))}start(){if(this.running)return;this.running=!0,this.lastFrameMs=performance.now();let e=()=>{this.running&&(this._renderFrame(performance.now()),this.rafId=requestAnimationFrame(e))};this.rafId=requestAnimationFrame(e),this.fallbackTimer=window.setInterval(()=>{this.running&&performance.now()-this.lastFrameMs>90&&this._renderFrame(performance.now())},Math.round(1e3/30))}stop(){this.running=!1,cancelAnimationFrame(this.rafId),clearInterval(this.fallbackTimer)}_renderFrame(e){let n=Math.min(.08,Math.max(.001,(e-this.lastFrameMs)/1e3));this.lastFrameMs=e;let i=(e-this.startMs)/1e3,s=this.video,r=this.ctx,a=this.canvas.width,o=this.canvas.height;if(!s||s.readyState<2||s.videoWidth===0){r.fillStyle="#0b0f17",r.fillRect(0,0,a,o);return}this._syncDimensions(s.videoWidth,s.videoHeight),this._ensureThreeFX();let l=this.background.update(s,e,n),c=this.currentActivePower,h=!!(c?.active&&c.needsSegmentation()),u=this.tracker.detect(s,e,h),d=this.gestures.update({tracking:u,activePowerId:this.activePowerId,enabled:this.gesturesEnabled&&!this.background.countdownActive&&!c?.active,nowMs:e});d.triggeredPowerId&&this.triggerPower(d.triggeredPowerId,{anchor:d.anchor||d.spinCenter});let f={active:!1,vanishAlpha:1,shakeX:0,shakeY:0,overlay:null};if(this.currentActivePower?.active&&(f=this.currentActivePower.update({dt:n,time:i,tracking:u,threeFX:this.threeFX,width:a,height:o}),f.active||(this.currentActivePower=null,this.threeFX.hideAll(),this._emitState())),r.save(),r.setTransform(1,0,0,1,0,0),r.fillStyle="#000",r.fillRect(0,0,a,o),(f.shakeX||f.shakeY)&&r.translate(f.shakeX,f.shakeY),!f.active)r.drawImage(s,0,0,a,o);else if(typeof f.wipeTopY=="number"&&f.wipeTopY>=0){this.background.drawCleanBackground(r,a,o,s),r.save(),r.beginPath(),r.rect(0,f.wipeTopY,a,Math.max(0,o-f.wipeTopY)),r.clip(),r.drawImage(s,0,0,a,o);let _=this.threeFX.render();r.drawImage(_,0,0,a,o),r.restore(),this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}else if(typeof f.wipeRightX=="number"&&f.wipeRightX>=0){this.background.drawCleanBackground(r,a,o,s);let _=this.background.extractPersonCanvas(s,u.personMask,u.maskWidth,u.maskHeight);_&&f.vanishAlpha>.01&&(r.save(),r.beginPath(),r.rect(0,0,Math.max(0,f.wipeRightX),o),r.clip(),r.globalAlpha=f.vanishAlpha,r.drawImage(_,0,0,a,o),r.restore()),this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}else if(f.drawPortalBehindPerson){this.background.drawCleanBackground(r,a,o,s);let _=this.threeFX.render();if(r.drawImage(_,0,0,a,o),f.vanishAlpha>.01){let x=this.background.extractPersonCanvas(s,u.personMask,u.maskWidth,u.maskHeight);if(x){if(r.save(),r.globalAlpha=f.vanishAlpha,f.personTransform){let m=f.personTransform;r.translate(m.centerX,m.centerY),r.rotate(m.rotation||0),r.scale(m.scale,m.scale),r.translate(-m.centerX,-m.centerY)}r.drawImage(x,0,0,a,o),r.restore()}}this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}else{if(f.vanishAlpha<.999){if(this.background.drawCleanBackground(r,a,o,s),f.vanishAlpha>.01){let x=this.background.extractPersonCanvas(s,u.personMask,u.maskWidth,u.maskHeight);if(x){let m=f.personOffsetY||0;f.ghostSpread>.5&&(r.save(),r.globalCompositeOperation="screen",r.globalAlpha=f.vanishAlpha*.42,r.drawImage(x,-f.ghostSpread,m,a,o),r.drawImage(x,f.ghostSpread,m,a,o),r.restore()),r.save(),r.globalAlpha=f.vanishAlpha,r.drawImage(x,0,m,a,o),r.restore()}}}else r.drawImage(s,0,0,a,o);let _=this.threeFX.render();r.drawImage(_,0,0,a,o),this.currentActivePower?.draw2DOverlay(r,a,o,f.overlay)}r.restore(),d.holdingPowerId&&d.anchor&&d.progress>0&&this._drawHoldRing(r,d.anchor.x*a,d.anchor.y*o,d.progress,Cr(d.holdingPowerId).accent),this.showDebug&&this._drawDebugLandmarks(r,a,o,u),l>0&&this._drawCountdown(r,a,o,l),this.background.flashAlpha>.01&&(r.fillStyle=`rgba(255, 255, 255, ${this.background.flashAlpha})`,r.fillRect(0,0,a,o))}_drawHoldRing(e,n,i,s,r){e.save(),e.fillStyle="rgba(9, 9, 11, 0.52)",e.beginPath(),e.arc(n,i,24,0,Math.PI*2),e.fill(),e.lineWidth=2.5,e.strokeStyle="rgba(244, 244, 245, 0.16)",e.beginPath(),e.arc(n,i,22,0,Math.PI*2),e.stroke(),e.strokeStyle=r||"#f4f4f5",e.lineWidth=2.5,e.lineCap="round",e.beginPath(),e.arc(n,i,22,-Math.PI/2,-Math.PI/2+s*Math.PI*2),e.stroke(),e.fillStyle="#f4f4f5",e.beginPath(),e.arc(n,i,2.2,0,Math.PI*2),e.fill(),e.restore()}_drawCountdown(e,n,i,s){let r=Math.ceil(s),a=s-Math.floor(s),o=n*.5,l=i*.5;e.save(),e.fillStyle="rgba(9, 9, 11, 0.58)",e.fillRect(0,0,n,i),e.fillStyle="rgba(17, 17, 19, 0.72)",e.beginPath(),e.arc(o,l,62,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(255, 255, 255, 0.14)",e.lineWidth=3,e.beginPath(),e.arc(o,l,62,0,Math.PI*2),e.stroke(),e.strokeStyle="#f4f4f5",e.lineWidth=3,e.lineCap="round",e.beginPath(),e.arc(o,l,62,-Math.PI/2,-Math.PI/2+Math.max(.01,a)*Math.PI*2),e.stroke(),e.fillStyle="#f4f4f5",e.font="500 54px ui-monospace, SFMono-Regular, Menlo, monospace",e.textAlign="center",e.textBaseline="middle",e.fillText(String(r),o,l+2),e.font="500 16px -apple-system, BlinkMacSystemFont, Inter, system-ui, sans-serif",e.fillStyle="rgba(244, 244, 245, 0.88)",e.fillText("Step out of frame to capture clean plate",o,l+96),e.restore()}_drawDebugLandmarks(e,n,i,s){if(e.save(),s.faceLandmarks){e.fillStyle="rgba(56, 189, 248, 0.7)";for(let r=0;r<s.faceLandmarks.length;r+=6){let a=s.faceLandmarks[r];e.fillRect(a.x*n-1.5,a.y*i-1.5,3,3)}e.fillStyle="#ff2a3c";for(let r of[33,263,127,356,1]){let a=s.faceLandmarks[r];a&&(e.beginPath(),e.arc(a.x*n,a.y*i,4,0,Math.PI*2),e.fill())}}if(s.hands?.length)for(let r of s.hands){e.fillStyle="rgba(255, 165, 30, 0.9)";for(let a of r)e.beginPath(),e.arc(a.x*n,a.y*i,3.5,0,Math.PI*2),e.fill()}e.restore()}dispose(){this.stop(),this.tracker.dispose(),this.threeFX?.dispose()}}});var MA=py(()=>{Fa();Jp();of();ey();af();var oA=typeof chrome<"u"&&chrome.runtime&&chrome.runtime.getURL?chrome.runtime.getURL("assets/mediapipe/"):new URL("./assets/mediapipe/",window.location.href).href;document.getElementById("brandMark").innerHTML=Ai.brand;document.getElementById("cameraPromptIcon").innerHTML=Ai.camera;document.getElementById("detailGestureIcon").innerHTML=Ai.hand;document.getElementById("clearBgBtn").innerHTML=Ai.reset;var iy=document.getElementById("stageCanvas"),Dp=document.getElementById("webcamVideo"),lA=document.getElementById("cameraOverlay"),Zo=document.getElementById("startCamBtn"),Np=document.getElementById("cameraError"),cA=document.getElementById("statusDot"),ty=document.getElementById("statusText"),hA=document.getElementById("faceBadge"),uA=document.getElementById("faceVal"),dA=document.getElementById("handVal"),sy=document.getElementById("triggerBtn"),fA=document.getElementById("triggerIcon"),pA=document.getElementById("triggerLabel"),ry=document.getElementById("captureBgBtn"),Fp=document.getElementById("captureBgIcon"),Up=document.getElementById("captureBgLabel"),ay=document.getElementById("clearBgBtn"),yu=document.getElementById("gestureToggle"),Op=document.getElementById("debugToggle"),ny=document.getElementById("mirrorToggle"),mA=document.getElementById("powerList"),gA=document.getElementById("detailDot"),_A=document.getElementById("detailName"),vA=document.getElementById("detailShortcut"),yA=document.getElementById("detailGesture"),xA=document.getElementById("detailDesc"),oy=[];for(let t of Na){let e=document.createElement("button");e.type="button",e.className="effect-row",e.role="option",e.dataset.powerId=t.id,e.style.setProperty("--accent",t.accent),e.disabled=!t.implemented,e.innerHTML=`
    <span class="effect-icon" aria-hidden="true">${Zp[t.id]||""}</span>
    <span class="effect-text">
      <span class="effect-name">${t.name}</span>
      <span class="effect-gesture">${t.gesture}</span>
    </span>
    <span class="effect-key">${t.slot}</span>
  `,t.implemented&&e.addEventListener("click",()=>{Dt.setPower(t.id),typeof chrome<"u"&&chrome.storage?.local&&chrome.storage.local.set({activePowerId:t.id})}),mA.appendChild(e),oy.push(e)}var Dt=new vu({baseUrl:oA,outputCanvas:iy,onStateChange:Jo});function SA(t){let e=t?.phase||"idle",n=t?.message||"";return e==="ready"?/cpu/i.test(n)?"CPU ready":"GPU ready":e==="loading"?"Loading model":e==="error"?"Tracker error":"Standby"}function Jo(t){let e=Cr(t.activePowerId),n=t.trackingStatus?.phase||"idle";cA.className=`status-dot ${n==="ready"?"ready":n==="loading"?"loading":n==="error"?"error":""}`,ty.textContent=SA(t.trackingStatus),ty.title=t.trackingStatus?.message||"",hA.classList.toggle("locked",!!t.hasFace),uA.textContent=t.hasFace?"Locked":"\u2014",dA.textContent=String(t.handCount||0),sy.classList.toggle("running",!!t.powerRunning),fA.innerHTML=t.powerRunning?Ai.stop:Ai.play,pA.textContent=t.powerRunning?`Stop ${e.name}`:"Trigger",ry.classList.toggle("captured",!!(t.hasCleanBg&&!t.countdownActive)),t.countdownActive?(Fp.innerHTML=Ai.plate,Up.textContent=`Capturing in ${t.countdownSec}s`):t.hasCleanBg?(Fp.innerHTML=Ai.check,Up.textContent="Plate ready \xB7 Retake"):(Fp.innerHTML=Ai.plate,Up.textContent="Capture plate \xB7 3s"),ay.classList.toggle("hidden",!t.hasCleanBg),yu.checked=!!t.gesturesEnabled,Op.checked=!!t.showDebug,oy.forEach(i=>{let s=i.dataset.powerId===t.activePowerId;i.classList.toggle("selected",s),i.setAttribute("aria-selected",String(s))}),gA.style.setProperty("--accent",e.accent),_A.textContent=e.name,vA.textContent=e.shortcut,yA.textContent=e.gesture,xA.textContent=e.description}setInterval(()=>{Dt.running&&Jo(Dt.getState())},250);async function ly(){Np.classList.add("hidden"),Zo.disabled=!0,Zo.textContent="Starting camera\u2026";try{let t=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:1280},height:{ideal:720},facingMode:"user"},audio:!1});Dp.srcObject=t,await Dp.play(),lA.classList.add("hidden"),Dt.attachVideo(Dp),Jo(Dt.getState())}catch(t){Zo.disabled=!1,Zo.textContent="Retry Camera",Np.textContent=`Camera access denied: ${t?.message||t}`,Np.classList.remove("hidden")}}Zo.addEventListener("click",ly);sy.addEventListener("click",()=>{Dt.currentActivePower?.active?Dt.stopPower():Dt.triggerPower(Dt.activePowerId)});ry.addEventListener("click",()=>Dt.startCleanBgCapture());ay.addEventListener("click",()=>Dt.clearCleanBg());yu.addEventListener("change",()=>{Dt.setGesturesEnabled(yu.checked),typeof chrome<"u"&&chrome.storage?.local&&chrome.storage.local.set({gesturesEnabled:yu.checked})});Op.addEventListener("change",()=>{Dt.setShowDebug(Op.checked)});ny.addEventListener("change",()=>{iy.classList.toggle("mirrored",ny.checked)});window.addEventListener("keydown",t=>{if(t.code==="Space"&&(t.target===document.body||t.target===document.documentElement)){t.preventDefault(),Dt.currentActivePower?.active?Dt.stopPower():Dt.triggerPower(Dt.activePowerId);return}if(t.altKey&&t.shiftKey&&!t.ctrlKey&&!t.metaKey){let e=parseInt(t.code.replace("Digit",""),10);if(e>=1&&e<=8){let n=Kp(e);n&&n.implemented&&(t.preventDefault(),Dt.setPower(n.id))}}});typeof chrome<"u"&&chrome.storage?.local?chrome.storage.local.get(["activePowerId","gesturesEnabled"],t=>{t.activePowerId&&Dt.setPower(t.activePowerId),typeof t.gesturesEnabled=="boolean"&&Dt.setGesturesEnabled(t.gesturesEnabled),Jo(Dt.getState())}):Jo(Dt.getState());ly()});MA();})();
