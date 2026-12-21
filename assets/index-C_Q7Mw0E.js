(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cl="170",od=0,mc=1,ld=2,Bh=1,Hh=2,ii=3,Ci=0,Ke=1,Bn=2,ci=0,Zi=1,Cs=2,gc=3,vc=4,cd=5,Xi=100,hd=101,ud=102,dd=103,fd=104,pd=200,md=201,gd=202,vd=203,Do=204,Io=205,_d=206,xd=207,Md=208,bd=209,yd=210,Sd=211,wd=212,Ed=213,Td=214,Uo=0,No=1,Fo=2,Ps=3,ko=4,Oo=5,zo=6,Bo=7,Vh=0,Ad=1,Rd=2,wi=0,Gh=1,Wh=2,$h=3,Xh=4,Cd=5,qh=6,Ra=7,Yh=300,Ls=301,Ds=302,Ho=303,Vo=304,Ca=306,Go=1e3,Yi=1001,Wo=1002,In=1003,Pd=1004,zr=1005,Hn=1006,Ba=1007,Ki=1008,di=1009,Kh=1010,jh=1011,Er=1012,Pl=1013,Qi=1014,oi=1015,hi=1016,Ll=1017,Dl=1018,Is=1020,Zh=35902,Jh=1021,Qh=1022,Dn=1023,tu=1024,eu=1025,Ts=1026,Us=1027,nu=1028,Il=1029,iu=1030,Ul=1031,Nl=1033,pa=33776,ma=33777,ga=33778,va=33779,$o=35840,Xo=35841,qo=35842,Yo=35843,Ko=36196,jo=37492,Zo=37496,Jo=37808,Qo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,_a=36492,dl=36494,fl=36495,su=36283,pl=36284,ml=36285,gl=36286,Ld=3200,Dd=3201,ru=0,Id=1,bi="",qe="srgb",Bs="srgb-linear",Pa="linear",pe="srgb",cs=7680,_c=519,Ud=512,Nd=513,Fd=514,au=515,kd=516,Od=517,zd=518,Bd=519,xc=35044,Mc="300 es",li=2e3,ya=2001;class Hs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let bc=1234567;const vr=Math.PI/180,Tr=180/Math.PI;function Vs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function Fl(i,t){return(i%t+t)%t}function Hd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vd(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function Gd(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function Wd(i,t=1){return t-Math.abs(Fl(i,t*2)-t)}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Xd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Yd(i,t){return i+Math.random()*(t-i)}function Kd(i){return i*(.5-Math.random())}function jd(i){i!==void 0&&(bc=i);let t=bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zd(i){return i*vr}function Jd(i){return i*Tr}function Qd(i){return(i&i-1)===0&&i!==0}function tf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ef(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function nf(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),p=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const xa={DEG2RAD:vr,RAD2DEG:Tr,generateUUID:Vs,clamp:He,euclideanModulo:Fl,mapLinear:Hd,inverseLerp:Vd,lerp:_r,damp:Gd,pingpong:Wd,smoothstep:$d,smootherstep:Xd,randInt:qd,randFloat:Yd,randFloatSpread:Kd,seededRandom:jd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:Qe,denormalize:ws};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,s,r,a,o,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],_=s[1],b=s[4],x=s[7],D=s[2],T=s[5],R=s[8];return r[0]=a*v+o*_+l*D,r[3]=a*m+o*b+l*T,r[6]=a*d+o*x+l*R,r[1]=c*v+h*_+u*D,r[4]=c*m+h*b+u*T,r[7]=c*d+h*x+u*R,r[2]=f*v+p*_+g*D,r[5]=f*m+p*b+g*T,r[8]=f*d+p*x+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ha=new Xt;function ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ar(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sf(){const i=Ar("canvas");return i.style.display="block",i}const yc={};function pr(i){i in yc||(yc[i]=!0,console.warn(i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function af(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const se={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=ui(i.r),i.g=ui(i.g),i.b=ui(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?Pa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Sc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],Ec=[.3127,.329],Tc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se.define({[Bs]:{primaries:Sc,whitePoint:Ec,transfer:Pa,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:Sc,whitePoint:Ec,transfer:pe,toXYZ:Tc,fromXYZ:Ac,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});let hs;class lf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=Ar("canvas")),hs.width=t.width,hs.height=t.height;const n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ar("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let cf=0;class lu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;class je extends Hs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Yi,s=Yi,r=Hn,a=Ki,o=Dn,l=di,c=je.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Vs(),this.name="",this.source=new lu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Go:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Go:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=Yh;je.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,x=(p+1)/2,D=(d+1)/2,T=(h+f)/4,R=(u+v)/4,P=(g+m)/4;return b>x&&b>D?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=R/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=P/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends Hs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new lu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Un extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class cu extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=In,this.minFilter=In,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o;const d=l*f+c*p+h*g+u*v,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const D=Math.sqrt(b),T=Math.atan2(D,d*_);m=Math.sin(m*T)/D,o=Math.sin(o*T)/D}const x=o*_;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ga.copy(this).projectOnVector(t),this.sub(Ga)}reflect(t){return this.sub(Ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ga=new A,Rc=new Nr;class Gs{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Br.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(t.matrixWorld),this.union(Br)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ir),Hr.subVectors(this.max,ir),us.subVectors(t.a,ir),ds.subVectors(t.b,ir),fs.subVectors(t.c,ir),mi.subVectors(ds,us),gi.subVectors(fs,ds),Ui.subVectors(us,fs);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ui.z,Ui.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ui.z,0,-Ui.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ui.y,Ui.x,0];return!Wa(e,us,ds,fs,Hr)||(e=[1,0,0,0,1,0,0,0,1],!Wa(e,us,ds,fs,Hr))?!1:(Vr.crossVectors(mi,gi),e=[Vr.x,Vr.y,Vr.z],Wa(e,us,ds,fs,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const jn=[new A,new A,new A,new A,new A,new A,new A,new A],wn=new A,Br=new Gs,us=new A,ds=new A,fs=new A,mi=new A,gi=new A,Ui=new A,ir=new A,Hr=new A,Vr=new A,Ni=new A;function Wa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ni.fromArray(i,r);const o=s.x*Math.abs(Ni.x)+s.y*Math.abs(Ni.y)+s.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ff=new Gs,sr=new A,$a=new A;class La{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);const e=sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add($a)),this.expandByPoint(sr.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zn=new A,Xa=new A,Gr=new A,vi=new A,qa=new A,Wr=new A,Ya=new A;class hu{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xa.copy(t).add(e).multiplyScalar(.5),Gr.copy(e).sub(t).normalize(),vi.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Gr),o=vi.dot(this.direction),l=-vi.dot(Gr),c=vi.lengthSq(),h=Math.abs(1-a*a);let u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(Gr,f),p}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,s,r){qa.subVectors(e,t),Wr.subVectors(n,t),Ya.crossVectors(qa,Wr);let a=this.direction.dot(Ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,t);const l=o*this.direction.dot(Wr.crossVectors(vi,Wr));if(l<0)return null;const c=o*this.direction.dot(qa.cross(vi));if(c<0||l+c>a)return null;const h=-o*vi.dot(Ya);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pf,t,mf)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),_i.crossVectors(n,on),_i.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),_i.crossVectors(n,on)),_i.normalize(),$r.crossVectors(on,_i),s[0]=_i.x,s[4]=$r.x,s[8]=on.x,s[1]=_i.y,s[5]=$r.y,s[9]=on.y,s[2]=_i.z,s[6]=$r.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],_=n[3],b=n[7],x=n[11],D=n[15],T=s[0],R=s[4],P=s[8],w=s[12],y=s[1],C=s[5],H=s[9],B=s[13],X=s[2],Z=s[6],$=s[10],Q=s[14],G=s[3],ht=s[7],gt=s[11],Ct=s[15];return r[0]=a*T+o*y+l*X+c*G,r[4]=a*R+o*C+l*Z+c*ht,r[8]=a*P+o*H+l*$+c*gt,r[12]=a*w+o*B+l*Q+c*Ct,r[1]=h*T+u*y+f*X+p*G,r[5]=h*R+u*C+f*Z+p*ht,r[9]=h*P+u*H+f*$+p*gt,r[13]=h*w+u*B+f*Q+p*Ct,r[2]=g*T+v*y+m*X+d*G,r[6]=g*R+v*C+m*Z+d*ht,r[10]=g*P+v*H+m*$+d*gt,r[14]=g*w+v*B+m*Q+d*Ct,r[3]=_*T+b*y+x*X+D*G,r[7]=_*R+b*C+x*Z+D*ht,r[11]=_*P+b*H+x*$+D*gt,r[15]=_*w+b*B+x*Q+D*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],_=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,b=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,D=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,T=e*_+n*b+s*x+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=_*R,t[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*R,t[4]=b*R,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*R,t[8]=x*R,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*R,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=D*R,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,_=l*c,b=l*h,x=l*u,D=n.x,T=n.y,R=n.z;return s[0]=(1-(v+d))*D,s[1]=(p+x)*D,s[2]=(g-b)*D,s[3]=0,s[4]=(p-x)*T,s[5]=(1-(f+d))*T,s[6]=(m+_)*T,s[7]=0,s[8]=(g+b)*R,s[9]=(m-_)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ps.set(s[0],s[1],s[2]).length();const a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);const c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=li){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,g;if(o===li)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ya)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=li){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h;let g,v;if(o===li)g=(a+r)*u,v=-2*u;else if(o===ya)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new A,En=new Ae,pf=new A(0,0,0),mf=new A(1,1,1),_i=new A,$r=new A,on=new A,Cc=new Ae,Pc=new Nr;class Wn{constructor(t=0,e=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gf=0;const Lc=new A,ms=new Nr,Jn=new Ae,Xr=new A,rr=new A,vf=new A,_f=new Nr,Dc=new A(1,0,0),Ic=new A(0,1,0),Uc=new A(0,0,1),Nc={type:"added"},xf={type:"removed"},gs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class Ge extends Hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new A,e=new Wn,n=new Nr,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new Xt}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(rr,Xr,this.up):Jn.lookAt(Xr,rr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(Jn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new A(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new A,Qn=new A,ja=new A,ti=new A,vs=new A,_s=new A,Fc=new A,Za=new A,Ja=new A,Qa=new A,to=new ve,eo=new ve,no=new ve;class Ln{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Tn.subVectors(t,e),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Tn.subVectors(s,e),Qn.subVectors(n,e),ja.subVectors(t,e);const a=Tn.dot(Tn),o=Tn.dot(Qn),l=Tn.dot(ja),c=Qn.dot(Qn),h=Qn.dot(ja),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return to.setScalar(0),eo.setScalar(0),no.setScalar(0),to.fromBufferAttribute(t,e),eo.fromBufferAttribute(t,n),no.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(to,r.x),a.addScaledVector(eo,r.y),a.addScaledVector(no,r.z),a}static isFrontFacing(t,e,n,s){return Tn.subVectors(n,e),Qn.subVectors(t,e),Tn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Tn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;vs.subVectors(s,n),_s.subVectors(r,n),Za.subVectors(t,n);const l=vs.dot(Za),c=_s.dot(Za);if(l<=0&&c<=0)return e.copy(n);Ja.subVectors(t,s);const h=vs.dot(Ja),u=_s.dot(Ja);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(vs,a);Qa.subVectors(t,r);const p=vs.dot(Qa),g=_s.dot(Qa);if(g>=0&&p<=g)return e.copy(r);const v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(_s,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Fc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Fc,o);const d=1/(m+v+f);return a=v*d,o=f*d,e.copy(n).addScaledVector(vs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function io(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Fl(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=io(a,r,t+1/3),this.g=io(a,r,t),this.b=io(a,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return se.fromWorkingColorSpace(Xe.copy(this),t),Math.round(He(Xe.r*255,0,255))*65536+Math.round(He(Xe.g*255,0,255))*256+Math.round(He(Xe.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=qe){se.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(qr);const n=_r(xi.h,qr.h,e),s=_r(xi.s,qr.s,e),r=_r(xi.l,qr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new kt;kt.NAMES=du;let Mf=0;class rs extends Hs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=Vs(),this.name="",this.blending=Zi,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Io,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Do&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nn extends rs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ne=new A,Yr=new lt;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class fu extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pu extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let bf=0;const _n=new Ae,so=new Ge,xs=new A,ln=new Gs,ar=new Gs,Be=new A;class Ze extends Hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?pu:fu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return so.lookAt(t),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new La);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(ln.min,ar.min),ln.expandByPoint(Be),Be.addVectors(ln.max,ar.max),ln.expandByPoint(Be)):(ln.expandByPoint(ar.min),ln.expandByPoint(ar.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Be.fromBufferAttribute(o,c),l&&(xs.fromBufferAttribute(t,c),Be.add(xs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new A,l[P]=new A;const c=new A,h=new A,u=new A,f=new lt,p=new lt,g=new lt,v=new A,m=new A;function d(P,w,y){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,w),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[P].add(v),o[w].add(v),o[y].add(v),l[P].add(m),l[w].add(m),l[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,w=_.length;P<w;++P){const y=_[P],C=y.start,H=y.count;for(let B=C,X=C+H;B<X;B+=3)d(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const b=new A,x=new A,D=new A,T=new A;function R(P){D.fromBufferAttribute(s,P),T.copy(D);const w=o[P];b.copy(w),b.sub(D.multiplyScalar(D.dot(w))).normalize(),x.crossVectors(T,w);const C=x.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,C)}for(let P=0,w=_.length;P<w;++P){const y=_[P],C=y.start,H=y.count;for(let B=C,X=C+H;B<X;B+=3)R(t.getX(B+0)),R(t.getX(B+1)),R(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ze,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kc=new Ae,Fi=new hu,Kr=new La,Oc=new A,jr=new A,Zr=new A,Jr=new A,ro=new A,Qr=new A,zc=new A,ta=new A;class Zt extends Ge{constructor(t=new Ze,e=new Nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ro.fromBufferAttribute(u,t),a?Qr.addScaledVector(ro,h):Qr.addScaledVector(ro.sub(e),h))}e.add(Qr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(Kr.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(Kr,Oc)===null||Fi.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(kc.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(kc),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,D=b;x<D;x+=3){const T=o.getX(x),R=o.getX(x+1),P=o.getX(x+2);s=ea(this,d,t,n,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=ea(this,a,t,n,c,h,u,_,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],d=a[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=_,D=b;x<D;x+=3){const T=x,R=x+1,P=x+2;s=ea(this,d,t,n,c,h,u,T,R,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){const _=m,b=m+1,x=m+2;s=ea(this,a,t,n,c,h,u,_,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function yf(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;ta.copy(o),ta.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ta);return c<e.near||c>e.far?null:{distance:c,point:ta.clone(),object:i}}function ea(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,jr),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Jr);const h=yf(i,t,e,n,jr,Zr,Jr,zc);if(h){const u=new A;Ln.getBarycoord(zc,jr,Zr,Jr,u),s&&(h.uv=Ln.getInterpolatedAttribute(s,o,l,c,u,new lt)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,l,c,u,new lt)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new A,materialIndex:0};Ln.getNormal(jr,Zr,Jr,f.normal),h.face=f,h.barycoord=u}return h}class as extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(v,m,d,_,b,x,D,T,R,P,w){const y=x/R,C=D/P,H=x/2,B=D/2,X=T/2,Z=R+1,$=P+1;let Q=0,G=0;const ht=new A;for(let gt=0;gt<$;gt++){const Ct=gt*C-B;for(let Qt=0;Qt<Z;Qt++){const _e=Qt*y-H;ht[v]=_e*_,ht[m]=Ct*b,ht[d]=X,c.push(ht.x,ht.y,ht.z),ht[v]=0,ht[m]=0,ht[d]=T>0?1:-1,h.push(ht.x,ht.y,ht.z),u.push(Qt/R),u.push(1-gt/P),Q+=1}}for(let gt=0;gt<P;gt++)for(let Ct=0;Ct<R;Ct++){const Qt=f+Ct+Z*gt,_e=f+Ct+Z*(gt+1),Y=f+(Ct+1)+Z*(gt+1),st=f+(Ct+1)+Z*gt;l.push(Qt,_e,st),l.push(_e,Y,st),G+=6}o.addGroup(p,G,w),p+=G,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new as(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ns(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function en(i){const t={};for(let e=0;e<i.length;e++){const n=Ns(i[e]);for(const s in n)t[s]=n[s]}return t}function Sf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const Rr={clone:Ns,merge:en};var wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ye extends rs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gu extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Mi=new A,Bc=new lt,Hc=new lt;class rn extends gu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,Hc),e.subVectors(Hc,Bc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(vr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ms=-90,bs=1;class Tf extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(Ms,bs,t,e);s.layers=this.layers,this.add(s);const r=new rn(Ms,bs,t,e);r.layers=this.layers,this.add(r);const a=new rn(Ms,bs,t,e);a.layers=this.layers,this.add(a);const o=new rn(Ms,bs,t,e);o.layers=this.layers,this.add(o);const l=new rn(Ms,bs,t,e);l.layers=this.layers,this.add(l);const c=new rn(Ms,bs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vu extends je{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ls,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Af extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ci});r.uniforms.tEquirect.value=e;const a=new Zt(s,r),o=e.minFilter;return e.minFilter===Ki&&(e.minFilter=Hn),new Tf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const ao=new A,Rf=new A,Cf=new Xt;class Vi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ao.subVectors(n,e).cross(Rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ao),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Cf.getNormalMatrix(t),s=this.coplanarPoint(ao).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ki=new La,na=new A;class kl{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,a=new Vi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=li){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],_=s[13],b=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-d).normalize(),n[1].setComponents(l+r,f+c,m+p,x+d).normalize(),n[2].setComponents(l+a,f+h,m+g,x+_).normalize(),n[3].setComponents(l-a,f-h,m-g,x-_).normalize(),n[4].setComponents(l-o,f-u,m-v,x-b).normalize(),e===li)n[5].setComponents(l+o,f+u,m+v,x+b).normalize();else if(e===ya)n[5].setComponents(o,u,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(na.x=s.normal.x>0?t.max.x:t.min.x,na.y=s.normal.y>0?t.max.y:t.min.y,na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function _u(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Pf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ws extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){const _=d*f-a;for(let b=0;b<c;b++){const x=b*u-r;g.push(x,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){const b=_+c*d,x=_+c*(d+1),D=_+1+c*(d+1),T=_+1+c*d;p.push(b,x,T),p.push(x,D,T)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.width,t.height,t.widthSegments,t.heightSegments)}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,If=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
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
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zf=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tp=`#define PI 3.141592653589793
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
} // validated`,ep=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,np=`vec3 transformedNormal = objectNormal;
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
#endif`,ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,op="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rp=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Pp=`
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bp=`#if defined( USE_POINTS_UV )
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
#endif`,Hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,em=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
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
#endif`,fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,km=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Om=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,t0=`#define STANDARD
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
}`,e0=`#define STANDARD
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
}`,n0=`#define TOON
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
}`,i0=`#define TOON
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
}`,s0=`uniform float size;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,o0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,c0=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Lf,alphahash_pars_fragment:Df,alphamap_fragment:If,alphamap_pars_fragment:Uf,alphatest_fragment:Nf,alphatest_pars_fragment:Ff,aomap_fragment:kf,aomap_pars_fragment:Of,batching_pars_vertex:zf,batching_vertex:Bf,begin_vertex:Hf,beginnormal_vertex:Vf,bsdfs:Gf,iridescence_fragment:Wf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Kf,color_fragment:jf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:Qf,common:tp,cube_uv_reflection_fragment:ep,defaultnormal_vertex:np,displacementmap_pars_vertex:ip,displacementmap_vertex:sp,emissivemap_fragment:rp,emissivemap_pars_fragment:ap,colorspace_fragment:op,colorspace_pars_fragment:lp,envmap_fragment:cp,envmap_common_pars_fragment:hp,envmap_pars_fragment:up,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Sp,envmap_vertex:fp,fog_vertex:pp,fog_pars_vertex:mp,fog_fragment:gp,fog_pars_fragment:vp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:xp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:bp,lights_pars_begin:yp,lights_toon_fragment:wp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ap,lights_physical_fragment:Rp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Pp,lights_fragment_maps:Lp,lights_fragment_end:Dp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Fp,map_fragment:kp,map_pars_fragment:Op,map_particle_fragment:zp,map_particle_pars_fragment:Bp,metalnessmap_fragment:Hp,metalnessmap_pars_fragment:Vp,morphinstance_vertex:Gp,morphcolor_vertex:Wp,morphnormal_vertex:$p,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Kp,normal_pars_fragment:jp,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:tm,clearcoat_normal_fragment_maps:em,clearcoat_pars_fragment:nm,iridescence_pars_fragment:im,opaque_fragment:sm,packing:rm,premultiplied_alpha_fragment:am,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:fm,shadowmap_vertex:pm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:_m,skinnormal_vertex:xm,specularmap_fragment:Mm,specularmap_pars_fragment:bm,tonemapping_fragment:ym,tonemapping_pars_fragment:Sm,transmission_fragment:wm,transmission_pars_fragment:Em,uv_pars_fragment:Tm,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Pm,background_frag:Lm,backgroundCube_vert:Dm,backgroundCube_frag:Im,cube_vert:Um,cube_frag:Nm,depth_vert:Fm,depth_frag:km,distanceRGBA_vert:Om,distanceRGBA_frag:zm,equirect_vert:Bm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:$m,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Km,meshnormal_vert:jm,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:Qm,meshphysical_vert:t0,meshphysical_frag:e0,meshtoon_vert:n0,meshtoon_frag:i0,points_vert:s0,points_frag:r0,shadow_vert:a0,shadow_frag:o0,sprite_vert:l0,sprite_frag:c0},ot={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},On={basic:{uniforms:en([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:en([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new kt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:en([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:en([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:en([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new kt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:en([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:en([ot.points,ot.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:en([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:en([ot.common,ot.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:en([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:en([ot.sprite,ot.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:en([ot.common,ot.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:en([ot.lights,ot.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};On.physical={uniforms:en([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const ia={r:0,b:0,g:0},Oi=new Wn,h0=new Ae;function u0(i,t,e,n,s,r,a){const o=new kt(0);let l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(_){let b=_.isScene===!0?_.background:null;return b&&b.isTexture&&(b=(_.backgroundBlurriness>0?e:t).get(b)),b}function v(_){let b=!1;const x=g(_);x===null?d(o,l):x&&x.isColor&&(d(x,1),b=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,b){const x=g(b);x&&(x.isCubeTexture||x.mapping===Ca)?(h===void 0&&(h=new Zt(new as(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:Ns(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Oi.copy(b.backgroundRotation),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Oi)),h.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Zt(new Ws(2,2),new Ye({name:"BackgroundMaterial",uniforms:Ns(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=se.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,b){_.getRGB(ia,mu(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(_,b=1){o.set(_),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(o,l)},render:v,addToRenderList:m}}function d0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(y,C,H,B,X){let Z=!1;const $=u(B,H,C);r!==$&&(r=$,c(r.object)),Z=p(y,B,H,X),Z&&g(y,B,H,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(y,C,H,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,C,H){const B=H.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let Z=X[C.id];Z===void 0&&(Z={},X[C.id]=Z);let $=Z[B];return $===void 0&&($=f(l()),Z[B]=$),$}function f(y){const C=[],H=[],B=[];for(let X=0;X<e;X++)C[X]=0,H[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:B,object:y,attributes:{},index:null}}function p(y,C,H,B){const X=r.attributes,Z=C.attributes;let $=0;const Q=H.getAttributes();for(const G in Q)if(Q[G].location>=0){const gt=X[G];let Ct=Z[G];if(Ct===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Ct=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Ct=y.instanceColor)),gt===void 0||gt.attribute!==Ct||Ct&&gt.data!==Ct.data)return!0;$++}return r.attributesNum!==$||r.index!==B}function g(y,C,H,B){const X={},Z=C.attributes;let $=0;const Q=H.getAttributes();for(const G in Q)if(Q[G].location>=0){let gt=Z[G];gt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));const Ct={};Ct.attribute=gt,gt&&gt.data&&(Ct.data=gt.data),X[G]=Ct,$++}r.attributes=X,r.attributesNum=$,r.index=B}function v(){const y=r.newAttributes;for(let C=0,H=y.length;C<H;C++)y[C]=0}function m(y){d(y,0)}function d(y,C){const H=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;H[y]=1,B[y]===0&&(i.enableVertexAttribArray(y),B[y]=1),X[y]!==C&&(i.vertexAttribDivisor(y,C),X[y]=C)}function _(){const y=r.newAttributes,C=r.enabledAttributes;for(let H=0,B=C.length;H<B;H++)C[H]!==y[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function b(y,C,H,B,X,Z,$){$===!0?i.vertexAttribIPointer(y,C,H,X,Z):i.vertexAttribPointer(y,C,H,B,X,Z)}function x(y,C,H,B){v();const X=B.attributes,Z=H.getAttributes(),$=C.defaultAttributeValues;for(const Q in Z){const G=Z[Q];if(G.location>=0){let ht=X[Q];if(ht===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(ht=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(ht=y.instanceColor)),ht!==void 0){const gt=ht.normalized,Ct=ht.itemSize,Qt=t.get(ht);if(Qt===void 0)continue;const _e=Qt.buffer,Y=Qt.type,st=Qt.bytesPerElement,Et=Y===i.INT||Y===i.UNSIGNED_INT||ht.gpuType===Pl;if(ht.isInterleavedBufferAttribute){const ut=ht.data,Ot=ut.stride,Ht=ht.offset;if(ut.isInstancedInterleavedBuffer){for(let te=0;te<G.locationSize;te++)d(G.location+te,ut.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let te=0;te<G.locationSize;te++)m(G.location+te);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let te=0;te<G.locationSize;te++)b(G.location+te,Ct/G.locationSize,Y,gt,Ot*st,(Ht+Ct/G.locationSize*te)*st,Et)}else{if(ht.isInstancedBufferAttribute){for(let ut=0;ut<G.locationSize;ut++)d(G.location+ut,ht.meshPerAttribute);y.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let ut=0;ut<G.locationSize;ut++)m(G.location+ut);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let ut=0;ut<G.locationSize;ut++)b(G.location+ut,Ct/G.locationSize,Y,gt,Ct*st,Ct/G.locationSize*ut*st,Et)}}else if($!==void 0){const gt=$[Q];if(gt!==void 0)switch(gt.length){case 2:i.vertexAttrib2fv(G.location,gt);break;case 3:i.vertexAttrib3fv(G.location,gt);break;case 4:i.vertexAttrib4fv(G.location,gt);break;default:i.vertexAttrib1fv(G.location,gt)}}}}_()}function D(){P();for(const y in n){const C=n[y];for(const H in C){const B=C[H];for(const X in B)h(B[X].object),delete B[X];delete C[H]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const H in C){const B=C[H];for(const X in B)h(B[X].object),delete B[X];delete C[H]}delete n[y.id]}function R(y){for(const C in n){const H=n[C];if(H[y.id]===void 0)continue;const B=H[y.id];for(const X in B)h(B[X].object),delete B[X];delete H[y.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function f0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function p0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==di&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!P)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:D,maxSamples:T}}function m0(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Vi,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const _=r?0:n,b=_*4;let x=d.clippingState||null;l.value=x,x=h(g,f,b,p);for(let D=0;D!==b;++D)x[D]=e[D];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const d=p+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,x=p;b!==v;++b,x+=4)a.copy(u[b]).applyMatrix4(_,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function g0(i){let t=new WeakMap;function e(a,o){return o===Ho?a.mapping=Ls:o===Vo&&(a.mapping=Ds),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ho||o===Vo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Af(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ol extends gu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Es=4,Vc=[.125,.215,.35,.446,.526,.582],qi=20,oo=new Ol,Gc=new kt;let lo=null,co=0,ho=0,uo=!1;const Gi=(1+Math.sqrt(5))/2,ys=1/Gi,Wc=[new A(-Gi,ys,0),new A(Gi,ys,0),new A(-ys,0,Gi),new A(ys,0,Gi),new A(0,Gi,-ys),new A(0,Gi,ys),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class Sa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(lo,co,ho),this._renderer.xr.enabled=uo,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ls||t.mapping===Ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),ho=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:hi,format:Dn,colorSpace:Bs,depthBuffer:!1},s=$c(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$c(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=_0(r,t,e)}return s}_compileMaterial(t){const e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,oo)}_sceneToCubeUV(t,e,n,s){const o=new rn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Gc),h.toneMapping=wi,h.autoClear=!1;const p=new Nn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new Zt(new as,p);let v=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Gc),v=!0);for(let d=0;d<6;d++){const _=d%3;_===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):_===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));const b=this._cubeSize;sa(s,_*b,d>2?b:0,b,b),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ls||t.mapping===Ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Zt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,oo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wc[(s-r-1)%Wc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Zt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);const d=[];let _=0;for(let R=0;R<qi;++R){const P=R/v,w=Math.exp(-P*P/2);d.push(w),R===0?_+=w:R<m&&(_+=2*w)}for(let R=0;R<d.length;R++)d[R]=d[R]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const x=this._sizeLods[s],D=3*x*(s>b-Es?s-b+Es:0),T=4*(this._cubeSize-x);sa(e,D,T,3*x,2*x),l.setRenderTarget(e),l.render(u,oo)}}function v0(i){const t=[],e=[],n=[];let s=i;const r=i-Es+1+Vc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Es?l=Vc[a-i+Es-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,_=new Float32Array(v*g*p),b=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let T=0;T<p;T++){const R=T%3*2/3-1,P=T>2?0:-1,w=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];_.set(w,v*g*T),b.set(f,m*g*T);const y=[T,T,T,T,T,T];x.set(y,d*g*T)}const D=new Ze;D.setAttribute("position",new fn(_,v)),D.setAttribute("uv",new fn(b,m)),D.setAttribute("faceIndex",new fn(x,d)),t.push(D),s>Es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $c(i,t,e){const n=new Un(i,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _0(i,t,e){const n=new Float32Array(qi),s=new A(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Xc(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function qc(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function x0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ho||l===Vo,h=l===Ls||l===Ds;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Sa(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Sa(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function M0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function b0(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){const f=[],p=u.index,g=u.attributes.position;let v=0;if(p!==null){const _=p.array;v=p.version;for(let b=0,x=_.length;b<x;b+=3){const D=_[b+0],T=_[b+1],R=_[b+2];f.push(D,T,T,R,R,D)}}else if(g!==void 0){const _=g.array;v=g.version;for(let b=0,x=_.length/3-1;b<x;b+=3){const D=b+0,T=b+1,R=b+2;f.push(D,T,T,R,R,D)}}else return;const m=new(ou(f)?pu:fu)(f,1);m.version=v;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function y0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*v[_];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function S0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w0(i,t,e){const n=new WeakMap,s=new ve;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let y=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let D=o.attributes.position.count*x,T=1;D>t.maxTextureSize&&(T=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const R=new Float32Array(D*T*4*u),P=new cu(R,D,T,u);P.type=oi,P.needsUpdate=!0;const w=x*4;for(let C=0;C<u;C++){const H=d[C],B=_[C],X=b[C],Z=D*T*4*C;for(let $=0;$<H.count;$++){const Q=$*w;g===!0&&(s.fromBufferAttribute(H,$),R[Z+Q+0]=s.x,R[Z+Q+1]=s.y,R[Z+Q+2]=s.z,R[Z+Q+3]=0),v===!0&&(s.fromBufferAttribute(B,$),R[Z+Q+4]=s.x,R[Z+Q+5]=s.y,R[Z+Q+6]=s.z,R[Z+Q+7]=0),m===!0&&(s.fromBufferAttribute(X,$),R[Z+Q+8]=s.x,R[Z+Q+9]=s.y,R[Z+Q+10]=s.z,R[Z+Q+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new lt(D,T)},n.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function E0(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class xu extends je{constructor(t,e,n,s,r,a,o,l,c,h=Ts){if(h!==Ts&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=Qi),n===void 0&&h===Us&&(n=Is),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:In,this.minFilter=l!==void 0?l:In,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Mu=new je,Yc=new xu(1,1),bu=new cu,yu=new df,Su=new vu,Kc=[],jc=[],Zc=new Float32Array(16),Jc=new Float32Array(9),Qc=new Float32Array(4);function $s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Kc[s];if(r===void 0&&(r=new Float32Array(s),Kc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Da(i,t){let e=jc[t];e===void 0&&(e=new Int32Array(t),jc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function T0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function C0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function P0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Qc.set(n),i.uniformMatrix2fv(this.addr,!1,Qc),ze(e,n)}}function L0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),ze(e,n)}}function D0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),ze(e,n)}}function I0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function U0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function N0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function F0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function k0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function H0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yc.compareFunction=au,r=Yc):r=Mu,e.setTexture2D(t||r,s)}function V0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yu,s)}function G0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Su,s)}function W0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bu,s)}function $0(i){switch(i){case 5126:return T0;case 35664:return A0;case 35665:return R0;case 35666:return C0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return I0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return F0;case 5125:return k0;case 36294:return O0;case 36295:return z0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return H0;case 35679:case 36299:case 36307:return V0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return W0}}function X0(i,t){i.uniform1fv(this.addr,t)}function q0(i,t){const e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Y0(i,t){const e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function K0(i,t){const e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function j0(i,t){const e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Z0(i,t){const e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function J0(i,t){const e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Q0(i,t){i.uniform1iv(this.addr,t)}function tg(i,t){i.uniform2iv(this.addr,t)}function eg(i,t){i.uniform3iv(this.addr,t)}function ng(i,t){i.uniform4iv(this.addr,t)}function ig(i,t){i.uniform1uiv(this.addr,t)}function sg(i,t){i.uniform2uiv(this.addr,t)}function rg(i,t){i.uniform3uiv(this.addr,t)}function ag(i,t){i.uniform4uiv(this.addr,t)}function og(i,t,e){const n=this.cache,s=t.length,r=Da(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Mu,r[a])}function lg(i,t,e){const n=this.cache,s=t.length,r=Da(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yu,r[a])}function cg(i,t,e){const n=this.cache,s=t.length,r=Da(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Su,r[a])}function hg(i,t,e){const n=this.cache,s=t.length,r=Da(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bu,r[a])}function ug(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return K0;case 35674:return j0;case 35675:return Z0;case 35676:return J0;case 5124:case 35670:return Q0;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$0(e.type)}}class fg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}}class pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function th(i,t){i.seq.push(t),i.map[t.id]=t}function mg(i,t,e){const n=i.name,s=n.length;for(fo.lastIndex=0;;){const r=fo.exec(n),a=fo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){th(e,c===void 0?new dg(o,i,t):new fg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new pg(o),th(e,u)),e=u}}}class Ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);mg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function eh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const gg=37297;let vg=0;function _g(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const nh=new Xt;function xg(i){se._getMatrix(nh,se.workingColorSpace,i);const t=`mat3( ${nh.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case Pa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ih(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+_g(i.getShaderSource(t),a)}else return s}function Mg(i,t){const e=xg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function bg(i,t){let e;switch(t){case Gh:e="Linear";break;case Wh:e="Reinhard";break;case $h:e="Cineon";break;case Xh:e="ACESFilmic";break;case qh:e="AgX";break;case Ra:e="Neutral";break;case Cd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new A;function yg(){se.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Eg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function mr(i){return i!==""}function sh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vl(i){return i.replace(Tg,Rg)}const Ag=new Map;function Rg(i,t){let e=Kt[t];if(e===void 0){const n=Ag.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vl(e)}const Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ah(i){return i.replace(Cg,Pg)}function Pg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ii&&(t="SHADOWMAP_TYPE_VSM"),t}function Dg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ls:case Ds:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ig(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ds:t="ENVMAP_MODE_REFRACTION";break}return t}function Ug(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ad:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Fg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=Lg(e),c=Dg(e),h=Ig(e),u=Ug(e),f=Ng(e),p=Sg(e),g=wg(r),v=s.createProgram();let m,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),d.length>0&&(d+=`
`)):(m=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),d=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==wi?bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),yg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),a=vl(a),a=sh(a,e),a=rh(a,e),o=vl(o),o=sh(o,e),o=rh(o,e),a=ah(a),o=ah(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=_+m+a,x=_+d+o,D=eh(s,s.VERTEX_SHADER,b),T=eh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,D),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(C){if(i.debug.checkShaderErrors){const H=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(T).trim();let Z=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,T);else{const Q=ih(s,D,"vertex"),G=ih(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+Q+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||X==="")&&($=!1);$&&(C.diagnostics={runnable:Z,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(D),s.deleteShader(T),P=new Ma(s,v),w=Eg(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,gg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=T,this}let kg=0;class Og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new zg(t),e.set(t,n)),n}}class zg{constructor(t){this.id=kg++,this.code=t,this.usedTimes=0}}function Bg(i,t,e,n,s,r,a){const o=new uu,l=new Og,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,y,C,H,B){const X=H.fog,Z=B.geometry,$=w.isMeshStandardMaterial?H.environment:null,Q=(w.isMeshStandardMaterial?e:t).get(w.envMap||$),G=Q&&Q.mapping===Ca?Q.image.height:null,ht=g[w.type];w.precision!==null&&(p=s.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ct=gt!==void 0?gt.length:0;let Qt=0;Z.morphAttributes.position!==void 0&&(Qt=1),Z.morphAttributes.normal!==void 0&&(Qt=2),Z.morphAttributes.color!==void 0&&(Qt=3);let _e,Y,st,Et;if(ht){const de=On[ht];_e=de.vertexShader,Y=de.fragmentShader}else _e=w.vertexShader,Y=w.fragmentShader,l.update(w),st=l.getVertexShaderID(w),Et=l.getFragmentShaderID(w);const ut=i.getRenderTarget(),Ot=i.state.buffers.depth.getReversed(),Ht=B.isInstancedMesh===!0,te=B.isBatchedMesh===!0,Ce=!!w.map,re=!!w.matcap,De=!!Q,N=!!w.aoMap,gn=!!w.lightMap,ee=!!w.bumpMap,ne=!!w.normalMap,Dt=!!w.displacementMap,Se=!!w.emissiveMap,Lt=!!w.metalnessMap,E=!!w.roughnessMap,M=w.anisotropy>0,F=w.clearcoat>0,K=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,Tt=w.transmission>0,dt=M&&!!w.anisotropyMap,vt=F&&!!w.clearcoatMap,ae=F&&!!w.clearcoatNormalMap,nt=F&&!!w.clearcoatRoughnessMap,xt=J&&!!w.iridescenceMap,Ut=J&&!!w.iridescenceThicknessMap,zt=q&&!!w.sheenColorMap,Mt=q&&!!w.sheenRoughnessMap,ie=!!w.specularMap,Yt=!!w.specularColorMap,be=!!w.specularIntensityMap,L=Tt&&!!w.transmissionMap,ct=Tt&&!!w.thicknessMap,V=!!w.gradientMap,j=!!w.alphaMap,mt=w.alphaTest>0,ft=!!w.alphaHash,Gt=!!w.extensions;let Le=wi;w.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Le=i.toneMapping);const We={shaderID:ht,shaderType:w.type,shaderName:w.name,vertexShader:_e,fragmentShader:Y,defines:w.defines,customVertexShaderID:st,customFragmentShaderID:Et,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:te,batchingColor:te&&B._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&B.instanceColor!==null,instancingMorph:Ht&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Bs,alphaToCoverage:!!w.alphaToCoverage,map:Ce,matcap:re,envMap:De,envMapMode:De&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:gn,bumpMap:ee,normalMap:ne,displacementMap:f&&Dt,emissiveMap:Se,normalMapObjectSpace:ne&&w.normalMapType===Id,normalMapTangentSpace:ne&&w.normalMapType===ru,metalnessMap:Lt,roughnessMap:E,anisotropy:M,anisotropyMap:dt,clearcoat:F,clearcoatMap:vt,clearcoatNormalMap:ae,clearcoatRoughnessMap:nt,dispersion:K,iridescence:J,iridescenceMap:xt,iridescenceThicknessMap:Ut,sheen:q,sheenColorMap:zt,sheenRoughnessMap:Mt,specularMap:ie,specularColorMap:Yt,specularIntensityMap:be,transmission:Tt,transmissionMap:L,thicknessMap:ct,gradientMap:V,opaque:w.transparent===!1&&w.blending===Zi&&w.alphaToCoverage===!1,alphaMap:j,alphaTest:mt,alphaHash:ft,combine:w.combine,mapUv:Ce&&v(w.map.channel),aoMapUv:N&&v(w.aoMap.channel),lightMapUv:gn&&v(w.lightMap.channel),bumpMapUv:ee&&v(w.bumpMap.channel),normalMapUv:ne&&v(w.normalMap.channel),displacementMapUv:Dt&&v(w.displacementMap.channel),emissiveMapUv:Se&&v(w.emissiveMap.channel),metalnessMapUv:Lt&&v(w.metalnessMap.channel),roughnessMapUv:E&&v(w.roughnessMap.channel),anisotropyMapUv:dt&&v(w.anisotropyMap.channel),clearcoatMapUv:vt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(w.sheenRoughnessMap.channel),specularMapUv:ie&&v(w.specularMap.channel),specularColorMapUv:Yt&&v(w.specularColorMap.channel),specularIntensityMapUv:be&&v(w.specularIntensityMap.channel),transmissionMapUv:L&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:j&&v(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ne||M),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(Ce||j),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Qt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:Ce&&w.map.isVideoTexture===!0&&se.getTransfer(w.map.colorSpace)===pe,decodeVideoTextureEmissive:Se&&w.emissiveMap.isVideoTexture===!0&&se.getTransfer(w.emissiveMap.colorSpace)===pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bn,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Gt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&w.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function d(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const C in w.defines)y.push(C),y.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(_(y,w),b(y,w),y.push(i.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function _(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function b(w,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const y=g[w.type];let C;if(y){const H=On[y];C=Rr.clone(H.uniforms)}else C=w.uniforms;return C}function D(w,y){let C;for(let H=0,B=h.length;H<B;H++){const X=h[H];if(X.cacheKey===y){C=X,++C.usedTimes;break}}return C===void 0&&(C=new Fg(i,y,w,r),h.push(C)),C}function T(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function R(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:D,releaseProgram:T,releaseShaderCache:R,programs:h,dispose:P}}function Hg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ch(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){const d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||Vg),n.length>1&&n.sort(f||lh),s.length>1&&s.sort(f||lh)}function h(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Gg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new ch,i.set(n,[a])):s>=r.length?(a=new ch,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new kt};break;case"SpotLight":e={position:new A,direction:new A,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function $g(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xg=0;function qg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yg(i){const t=new Wg,e=$g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new Ae,a=new Ae;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,_=0,b=0,x=0,D=0,T=0,R=0;c.sort(qg);for(let w=0,y=c.length;w<y;w++){const C=c[w],H=C.color,B=C.intensity,X=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=H.r*B,u+=H.g*B,f+=H.b*B;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],B);R++}else if(C.isDirectionalLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Q=C.shadow,G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=C.shadow.matrix,_++}n.directional[p]=$,p++}else if(C.isSpotLight){const $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(H).multiplyScalar(B),$.distance=X,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[v]=$;const Q=C.shadow;if(C.map&&(n.spotLightMap[D]=C.map,D++,Q.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[v]=Q.matrix,C.castShadow){const G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=Z,x++}v++}else if(C.isRectAreaLight){const $=t.get(C);$.color.copy(H).multiplyScalar(B),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=$,m++}else if(C.isPointLight){const $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){const Q=C.shadow,G=e.get(C);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=$,g++}else if(C.isHemisphereLight){const $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(B),$.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[d]=$,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==d||P.numDirectionalShadows!==_||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==D||P.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,P.directionalLength=p,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=d,P.numDirectionalShadows=_,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=D,P.numLightProbes=R,n.version=Xg++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0;const m=h.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){const b=c[d];if(b.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(b.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function hh(i){const t=new Yg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Kg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new hh(i),t.set(s,[o])):r>=a.length?(o=new hh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class jg extends rs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zg extends rs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qg=`uniform sampler2D shadow_pass;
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
}`;function tv(i,t,e){let n=new kl;const s=new lt,r=new lt,a=new ve,o=new jg({depthPacking:Dd}),l=new Zg,c={},h=e.maxTextureSize,u={[Ci]:Ke,[Ke]:Ci,[Bn]:Bn},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Jg,fragmentShader:Qg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ze;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let d=this.type;this.render=function(T,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ci),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const B=d!==ii&&this.type===ii,X=d===ii&&this.type!==ii;for(let Z=0,$=T.length;Z<$;Z++){const Q=T[Z],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ht=G.getFrameExtents();if(s.multiply(ht),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,G.mapSize.y=r.y)),G.map===null||B===!0||X===!0){const Ct=this.type!==ii?{minFilter:In,magFilter:In}:{};G.map!==null&&G.map.dispose(),G.map=new Un(s.x,s.y,Ct),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const gt=G.getViewportCount();for(let Ct=0;Ct<gt;Ct++){const Qt=G.getViewport(Ct);a.set(r.x*Qt.x,r.y*Qt.y,r.x*Qt.z,r.y*Qt.w),H.viewport(a),G.updateMatrices(Q,Ct),n=G.getFrustum(),x(R,P,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ii&&_(G,P),G.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(w,y,C)};function _(T,R){const P=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,P,f,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,P,p,v,null)}function b(T,R,P,w){let y=null;const C=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=P.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const H=y.uuid,B=R.uuid;let X=c[H];X===void 0&&(X={},c[H]=X);let Z=X[B];Z===void 0&&(Z=y.clone(),X[B]=Z,R.addEventListener("dispose",D)),y=Z}if(y.visible=R.visible,y.wireframe=R.wireframe,w===ii?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const H=i.properties.get(y);H.light=P}return y}function x(T,R,P,w,y){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===ii)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);const B=t.update(T),X=T.material;if(Array.isArray(X)){const Z=B.groups;for(let $=0,Q=Z.length;$<Q;$++){const G=Z[$],ht=X[G.materialIndex];if(ht&&ht.visible){const gt=b(T,ht,w,y);T.onBeforeShadow(i,T,R,P,B,gt,G),i.renderBufferDirect(P,null,B,gt,T,G),T.onAfterShadow(i,T,R,P,B,gt,G)}}}else if(X.visible){const Z=b(T,X,w,y);T.onBeforeShadow(i,T,R,P,B,Z,null),i.renderBufferDirect(P,null,B,Z,T,null),T.onAfterShadow(i,T,R,P,B,Z,null)}}const H=T.children;for(let B=0,X=H.length;B<X;B++)x(H[B],R,P,w,y)}function D(T){T.target.removeEventListener("dispose",D);for(const P in c){const w=c[P],y=T.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const ev={[Uo]:No,[Fo]:zo,[ko]:Bo,[Ps]:Oo,[No]:Uo,[zo]:Fo,[Bo]:ko,[Oo]:Ps};function nv(i,t){function e(){let L=!1;const ct=new ve;let V=null;const j=new ve(0,0,0,0);return{setMask:function(mt){V!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),V=mt)},setLocked:function(mt){L=mt},setClear:function(mt,ft,Gt,Le,We){We===!0&&(mt*=Le,ft*=Le,Gt*=Le),ct.set(mt,ft,Gt,Le),j.equals(ct)===!1&&(i.clearColor(mt,ft,Gt,Le),j.copy(ct))},reset:function(){L=!1,V=null,j.set(-1,0,0,0)}}}function n(){let L=!1,ct=!1,V=null,j=null,mt=null;return{setReversed:function(ft){if(ct!==ft){const Gt=t.get("EXT_clip_control");ct?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const Le=mt;mt=null,this.setClear(Le)}ct=ft},getReversed:function(){return ct},setTest:function(ft){ft?ut(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(ft){V!==ft&&!L&&(i.depthMask(ft),V=ft)},setFunc:function(ft){if(ct&&(ft=ev[ft]),j!==ft){switch(ft){case Uo:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Fo:i.depthFunc(i.LESS);break;case Ps:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Oo:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ft}},setLocked:function(ft){L=ft},setClear:function(ft){mt!==ft&&(ct&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){L=!1,V=null,j=null,mt=null,ct=!1}}}function s(){let L=!1,ct=null,V=null,j=null,mt=null,ft=null,Gt=null,Le=null,We=null;return{setTest:function(de){L||(de?ut(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(de){ct!==de&&!L&&(i.stencilMask(de),ct=de)},setFunc:function(de,yn,Yn){(V!==de||j!==yn||mt!==Yn)&&(i.stencilFunc(de,yn,Yn),V=de,j=yn,mt=Yn)},setOp:function(de,yn,Yn){(ft!==de||Gt!==yn||Le!==Yn)&&(i.stencilOp(de,yn,Yn),ft=de,Gt=yn,Le=Yn)},setLocked:function(de){L=de},setClear:function(de){We!==de&&(i.clearStencil(de),We=de)},reset:function(){L=!1,ct=null,V=null,j=null,mt=null,ft=null,Gt=null,Le=null,We=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,b=null,x=null,D=null,T=null,R=new kt(0,0,0),P=0,w=!1,y=null,C=null,H=null,B=null,X=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=Q>=2);let ht=null,gt={};const Ct=i.getParameter(i.SCISSOR_BOX),Qt=i.getParameter(i.VIEWPORT),_e=new ve().fromArray(Ct),Y=new ve().fromArray(Qt);function st(L,ct,V,j){const mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<V;Gt++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ct+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}const Et={};Et[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(i.DEPTH_TEST),a.setFunc(Ps),ee(!1),ne(mc),ut(i.CULL_FACE),N(ci);function ut(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ht(L,ct){return u[L]!==ct?(i.bindFramebuffer(L,ct),u[L]=ct,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function te(L,ct){let V=p,j=!1;if(L){V=f.get(ct),V===void 0&&(V=[],f.set(ct,V));const mt=L.textures;if(V.length!==mt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Gt=mt.length;ft<Gt;ft++)V[ft]=i.COLOR_ATTACHMENT0+ft;V.length=mt.length,j=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,j=!0);j&&i.drawBuffers(V)}function Ce(L){return g!==L?(i.useProgram(L),g=L,!0):!1}const re={[Xi]:i.FUNC_ADD,[hd]:i.FUNC_SUBTRACT,[ud]:i.FUNC_REVERSE_SUBTRACT};re[dd]=i.MIN,re[fd]=i.MAX;const De={[pd]:i.ZERO,[md]:i.ONE,[gd]:i.SRC_COLOR,[Do]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[Md]:i.DST_COLOR,[_d]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[Io]:i.ONE_MINUS_SRC_ALPHA,[bd]:i.ONE_MINUS_DST_COLOR,[xd]:i.ONE_MINUS_DST_ALPHA,[Sd]:i.CONSTANT_COLOR,[wd]:i.ONE_MINUS_CONSTANT_COLOR,[Ed]:i.CONSTANT_ALPHA,[Td]:i.ONE_MINUS_CONSTANT_ALPHA};function N(L,ct,V,j,mt,ft,Gt,Le,We,de){if(L===ci){v===!0&&(Ot(i.BLEND),v=!1);return}if(v===!1&&(ut(i.BLEND),v=!0),L!==cd){if(L!==m||de!==w){if((d!==Xi||x!==Xi)&&(i.blendEquation(i.FUNC_ADD),d=Xi,x=Xi),de)switch(L){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFunc(i.ONE,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,b=null,D=null,T=null,R.set(0,0,0),P=0,m=L,w=de}return}mt=mt||ct,ft=ft||V,Gt=Gt||j,(ct!==d||mt!==x)&&(i.blendEquationSeparate(re[ct],re[mt]),d=ct,x=mt),(V!==_||j!==b||ft!==D||Gt!==T)&&(i.blendFuncSeparate(De[V],De[j],De[ft],De[Gt]),_=V,b=j,D=ft,T=Gt),(Le.equals(R)===!1||We!==P)&&(i.blendColor(Le.r,Le.g,Le.b,We),R.copy(Le),P=We),m=L,w=!1}function gn(L,ct){L.side===Bn?Ot(i.CULL_FACE):ut(i.CULL_FACE);let V=L.side===Ke;ct&&(V=!V),ee(V),L.blending===Zi&&L.transparent===!1?N(ci):N(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const j=L.stencilWrite;o.setTest(j),j&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function ne(L){L!==od?(ut(i.CULL_FACE),L!==C&&(L===mc?i.cullFace(i.BACK):L===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),C=L}function Dt(L){L!==H&&($&&i.lineWidth(L),H=L)}function Se(L,ct,V){L?(ut(i.POLYGON_OFFSET_FILL),(B!==ct||X!==V)&&(i.polygonOffset(ct,V),B=ct,X=V)):Ot(i.POLYGON_OFFSET_FILL)}function Lt(L){L?ut(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+Z-1),ht!==L&&(i.activeTexture(L),ht=L)}function M(L,ct,V){V===void 0&&(ht===null?V=i.TEXTURE0+Z-1:V=ht);let j=gt[V];j===void 0&&(j={type:void 0,texture:void 0},gt[V]=j),(j.type!==L||j.texture!==ct)&&(ht!==V&&(i.activeTexture(V),ht=V),i.bindTexture(L,ct||Et[L]),j.type=L,j.texture=ct)}function F(){const L=gt[ht];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function zt(L){_e.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),_e.copy(L))}function Mt(L){Y.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function ie(L,ct){let V=c.get(ct);V===void 0&&(V=new WeakMap,c.set(ct,V));let j=V.get(L);j===void 0&&(j=i.getUniformBlockIndex(ct,L.name),V.set(L,j))}function Yt(L,ct){const j=c.get(ct).get(L);l.get(ct)!==j&&(i.uniformBlockBinding(ct,j,L.__bindingPointIndex),l.set(ct,j))}function be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ht=null,gt={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,_=null,b=null,x=null,D=null,T=null,R=new kt(0,0,0),P=0,w=!1,y=null,C=null,H=null,B=null,X=null,_e.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:Ot,bindFramebuffer:Ht,drawBuffers:te,useProgram:Ce,setBlending:N,setMaterial:gn,setFlipSided:ee,setCullFace:ne,setLineWidth:Dt,setPolygonOffset:Se,setScissorTest:Lt,activeTexture:E,bindTexture:M,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:xt,texImage3D:Ut,updateUBOMapping:ie,uniformBlockBinding:Yt,texStorage2D:ae,texStorage3D:nt,texSubImage2D:q,texSubImage3D:Tt,compressedTexSubImage2D:dt,compressedTexSubImage3D:vt,scissor:zt,viewport:Mt,reset:be}}function uh(i,t,e,n){const s=iv(n);switch(e){case Jh:return i*t;case tu:return i*t;case eu:return i*t*2;case nu:return i*t/s.components*s.byteLength;case Il:return i*t/s.components*s.byteLength;case iu:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case Qh:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xo:case Yo:return Math.max(i,16)*Math.max(t,8)/4;case $o:case qo:return Math.max(i,8)*Math.max(t,8)/2;case Ko:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case dl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case su:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function iv(i){switch(i){case di:case Kh:return{byteLength:1,components:1};case Er:case jh:case hi:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Qi:case Pl:case oi:return{byteLength:4,components:1};case Zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,M){return p?new OffscreenCanvas(E,M):Ar("canvas")}function v(E,M,F){let K=1;const J=Lt(E);if((J.width>F||J.height>F)&&(K=F/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const q=Math.floor(K*J.width),Tt=Math.floor(K*J.height);u===void 0&&(u=g(q,Tt));const dt=M?g(q,Tt):u;return dt.width=q,dt.height=Tt,dt.getContext("2d").drawImage(E,0,0,q,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Tt+")."),dt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),E;return E}function m(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function _(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(E,M,F,K,J=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let q=M;if(M===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),M===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),M===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),M===i.RGBA){const Tt=J?Pa:se.getTransfer(K);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=Tt===pe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(E,M){let F;return E?M===null||M===Qi||M===Is?F=i.DEPTH24_STENCIL8:M===oi?F=i.DEPTH32F_STENCIL8:M===Er&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qi||M===Is?F=i.DEPTH_COMPONENT24:M===oi?F=i.DEPTH_COMPONENT32F:M===Er&&(F=i.DEPTH_COMPONENT16),F}function D(E,M){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==In&&E.minFilter!==Hn?Math.log2(Math.max(M.width,M.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?M.mipmaps.length:1}function T(E){const M=E.target;M.removeEventListener("dispose",T),P(M),M.isVideoTexture&&h.delete(M)}function R(E){const M=E.target;M.removeEventListener("dispose",R),y(M)}function P(E){const M=n.get(E);if(M.__webglInit===void 0)return;const F=E.source,K=f.get(F);if(K){const J=K[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(E),Object.keys(K).length===0&&f.delete(F)}n.remove(E)}function w(E){const M=n.get(E);i.deleteTexture(M.__webglTexture);const F=E.source,K=f.get(F);delete K[M.__cacheKey],a.memory.textures--}function y(E){const M=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let J=0;J<M.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(M.__webglFramebuffer[K][J]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const F=E.textures;for(let K=0,J=F.length;K<J;K++){const q=n.get(F[K]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[K])}n.remove(E)}let C=0;function H(){C=0}function B(){const E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function X(E){const M=[];return M.push(E.wrapS),M.push(E.wrapT),M.push(E.wrapR||0),M.push(E.magFilter),M.push(E.minFilter),M.push(E.anisotropy),M.push(E.internalFormat),M.push(E.format),M.push(E.type),M.push(E.generateMipmaps),M.push(E.premultiplyAlpha),M.push(E.flipY),M.push(E.unpackAlignment),M.push(E.colorSpace),M.join()}function Z(E,M){const F=n.get(E);if(E.isVideoTexture&&Dt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,E,M);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function $(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Q(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){Y(F,E,M);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function G(E,M){const F=n.get(E);if(E.version>0&&F.__version!==E.version){st(F,E,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}const ht={[Go]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},gt={[In]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},Ct={[Ud]:i.NEVER,[Bd]:i.ALWAYS,[Nd]:i.LESS,[au]:i.LEQUAL,[Fd]:i.EQUAL,[zd]:i.GEQUAL,[kd]:i.GREATER,[Od]:i.NOTEQUAL};function Qt(E,M){if(M.type===oi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Hn||M.magFilter===Ba||M.magFilter===zr||M.magFilter===Ki||M.minFilter===Hn||M.minFilter===Ba||M.minFilter===zr||M.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ht[M.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ht[M.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ht[M.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,gt[M.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===In||M.minFilter!==zr&&M.minFilter!==Ki||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _e(E,M){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,M.addEventListener("dispose",T));const K=M.source;let J=f.get(K);J===void 0&&(J={},f.set(K,J));const q=X(M);if(q!==E.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[q].usedTimes++;const Tt=J[E.__cacheKey];Tt!==void 0&&(J[E.__cacheKey].usedTimes--,Tt.usedTimes===0&&w(M)),E.__cacheKey=q,E.__webglTexture=J[q].texture}return F}function Y(E,M,F){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const J=_e(E,M),q=M.source;e.bindTexture(K,E.__webglTexture,i.TEXTURE0+F);const Tt=n.get(q);if(q.version!==Tt.__version||J===!0){e.activeTexture(i.TEXTURE0+F);const dt=se.getPrimaries(se.workingColorSpace),vt=M.colorSpace===bi?null:se.getPrimaries(M.colorSpace),ae=M.colorSpace===bi||dt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let nt=v(M.image,!1,s.maxTextureSize);nt=Se(M,nt);const xt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type);let zt=b(M.internalFormat,xt,Ut,M.colorSpace,M.isVideoTexture);Qt(K,M);let Mt;const ie=M.mipmaps,Yt=M.isVideoTexture!==!0,be=Tt.__version===void 0||J===!0,L=q.dataReady,ct=D(M,nt);if(M.isDepthTexture)zt=x(M.format===Us,M.type),be&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,zt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,zt,nt.width,nt.height,0,xt,Ut,null));else if(M.isDataTexture)if(ie.length>0){Yt&&be&&e.texStorage2D(i.TEXTURE_2D,ct,zt,ie[0].width,ie[0].height);for(let V=0,j=ie.length;V<j;V++)Mt=ie[V],Yt?L&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,Mt.width,Mt.height,xt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,V,zt,Mt.width,Mt.height,0,xt,Ut,Mt.data);M.generateMipmaps=!1}else Yt?(be&&e.texStorage2D(i.TEXTURE_2D,ct,zt,nt.width,nt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,xt,Ut,nt.data)):e.texImage2D(i.TEXTURE_2D,0,zt,nt.width,nt.height,0,xt,Ut,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Yt&&be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,zt,ie[0].width,ie[0].height,nt.depth);for(let V=0,j=ie.length;V<j;V++)if(Mt=ie[V],M.format!==Dn)if(xt!==null)if(Yt){if(L)if(M.layerUpdates.size>0){const mt=uh(Mt.width,Mt.height,M.format,M.type);for(const ft of M.layerUpdates){const Gt=Mt.data.subarray(ft*mt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*mt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,ft,Mt.width,Mt.height,1,xt,Gt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Mt.width,Mt.height,nt.depth,xt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,zt,Mt.width,Mt.height,nt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,Mt.width,Mt.height,nt.depth,xt,Ut,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,zt,Mt.width,Mt.height,nt.depth,0,xt,Ut,Mt.data)}else{Yt&&be&&e.texStorage2D(i.TEXTURE_2D,ct,zt,ie[0].width,ie[0].height);for(let V=0,j=ie.length;V<j;V++)Mt=ie[V],M.format!==Dn?xt!==null?Yt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,Mt.width,Mt.height,xt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,V,zt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?L&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,Mt.width,Mt.height,xt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,V,zt,Mt.width,Mt.height,0,xt,Ut,Mt.data)}else if(M.isDataArrayTexture)if(Yt){if(be&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,zt,nt.width,nt.height,nt.depth),L)if(M.layerUpdates.size>0){const V=uh(nt.width,nt.height,M.format,M.type);for(const j of M.layerUpdates){const mt=nt.data.subarray(j*V/nt.data.BYTES_PER_ELEMENT,(j+1)*V/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,nt.width,nt.height,1,xt,Ut,mt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,nt.width,nt.height,nt.depth,0,xt,Ut,nt.data);else if(M.isData3DTexture)Yt?(be&&e.texStorage3D(i.TEXTURE_3D,ct,zt,nt.width,nt.height,nt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,xt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,nt.width,nt.height,nt.depth,0,xt,Ut,nt.data);else if(M.isFramebufferTexture){if(be)if(Yt)e.texStorage2D(i.TEXTURE_2D,ct,zt,nt.width,nt.height);else{let V=nt.width,j=nt.height;for(let mt=0;mt<ct;mt++)e.texImage2D(i.TEXTURE_2D,mt,zt,V,j,0,xt,Ut,null),V>>=1,j>>=1}}else if(ie.length>0){if(Yt&&be){const V=Lt(ie[0]);e.texStorage2D(i.TEXTURE_2D,ct,zt,V.width,V.height)}for(let V=0,j=ie.length;V<j;V++)Mt=ie[V],Yt?L&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,xt,Ut,Mt):e.texImage2D(i.TEXTURE_2D,V,zt,xt,Ut,Mt);M.generateMipmaps=!1}else if(Yt){if(be){const V=Lt(nt);e.texStorage2D(i.TEXTURE_2D,ct,zt,V.width,V.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,zt,xt,Ut,nt);m(M)&&d(K),Tt.__version=q.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function st(E,M,F){if(M.image.length!==6)return;const K=_e(E,M),J=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);const q=n.get(J);if(J.version!==q.__version||K===!0){e.activeTexture(i.TEXTURE0+F);const Tt=se.getPrimaries(se.workingColorSpace),dt=M.colorSpace===bi?null:se.getPrimaries(M.colorSpace),vt=M.colorSpace===bi||Tt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const ae=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,xt=[];for(let j=0;j<6;j++)!ae&&!nt?xt[j]=v(M.image[j],!0,s.maxCubemapSize):xt[j]=nt?M.image[j].image:M.image[j],xt[j]=Se(M,xt[j]);const Ut=xt[0],zt=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),ie=b(M.internalFormat,zt,Mt,M.colorSpace),Yt=M.isVideoTexture!==!0,be=q.__version===void 0||K===!0,L=J.dataReady;let ct=D(M,Ut);Qt(i.TEXTURE_CUBE_MAP,M);let V;if(ae){Yt&&be&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ie,Ut.width,Ut.height);for(let j=0;j<6;j++){V=xt[j].mipmaps;for(let mt=0;mt<V.length;mt++){const ft=V[mt];M.format!==Dn?zt!==null?Yt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,ie,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,0,0,ft.width,ft.height,zt,Mt,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt,ie,ft.width,ft.height,0,zt,Mt,ft.data)}}}else{if(V=M.mipmaps,Yt&&be){V.length>0&&ct++;const j=Lt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ie,j.width,j.height)}for(let j=0;j<6;j++)if(nt){Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xt[j].width,xt[j].height,zt,Mt,xt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ie,xt[j].width,xt[j].height,0,zt,Mt,xt[j].data);for(let mt=0;mt<V.length;mt++){const Gt=V[mt].image[j].image;Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,Gt.width,Gt.height,zt,Mt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,ie,Gt.width,Gt.height,0,zt,Mt,Gt.data)}}else{Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,zt,Mt,xt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ie,zt,Mt,xt[j]);for(let mt=0;mt<V.length;mt++){const ft=V[mt];Yt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,0,0,zt,Mt,ft.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,mt+1,ie,zt,Mt,ft.image[j])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),q.__version=J.version,M.onUpdate&&M.onUpdate(M)}E.__version=M.version}function Et(E,M,F,K,J,q){const Tt=r.convert(F.format,F.colorSpace),dt=r.convert(F.type),vt=b(F.internalFormat,Tt,dt,F.colorSpace),ae=n.get(M),nt=n.get(F);if(nt.__renderTarget=M,!ae.__hasExternalTextures){const xt=Math.max(1,M.width>>q),Ut=Math.max(1,M.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,q,vt,xt,Ut,M.depth,0,Tt,dt,null):e.texImage2D(J,q,vt,xt,Ut,0,Tt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),ne(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,nt.__webglTexture,0,ee(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,nt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(E,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),M.depthBuffer){const K=M.depthTexture,J=K&&K.isDepthTexture?K.type:null,q=x(M.stencilBuffer,J),Tt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=ee(M);ne(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,q,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,E)}else{const K=M.textures;for(let J=0;J<K.length;J++){const q=K[J],Tt=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),vt=b(q.internalFormat,Tt,dt,q.colorSpace),ae=ee(M);F&&ne(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,vt,M.width,M.height):ne(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(E,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z(M.depthTexture,0);const J=K.__webglTexture,q=ee(M);if(M.depthTexture.format===Ts)ne(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===Us)ne(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ht(E){const M=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=K}if(E.depthTexture&&!M.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ot(M.__webglFramebuffer,E)}else if(F){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),ut(M.__webglDepthbuffer[K],E,!1);else{const J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ut(M.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(E,M,F){const K=n.get(E);M!==void 0&&Et(K.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ht(E)}function Ce(E){const M=E.texture,F=n.get(E),K=n.get(M);E.addEventListener("dispose",R);const J=E.textures,q=E.isWebGLCubeRenderTarget===!0,Tt=J.length>1;if(Tt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer[dt]=[];for(let vt=0;vt<M.mipmaps.length;vt++)F.__webglFramebuffer[dt][vt]=i.createFramebuffer()}else F.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){F.__webglFramebuffer=[];for(let dt=0;dt<M.mipmaps.length;dt++)F.__webglFramebuffer[dt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let dt=0,vt=J.length;dt<vt;dt++){const ae=n.get(J[dt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&ne(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let dt=0;dt<J.length;dt++){const vt=J[dt];F.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[dt]);const ae=r.convert(vt.format,vt.colorSpace),nt=r.convert(vt.type),xt=b(vt.internalFormat,ae,nt,vt.colorSpace,E.isXRRenderTarget===!0),Ut=ee(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,F.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,M);for(let dt=0;dt<6;dt++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)Et(F.__webglFramebuffer[dt][vt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,vt);else Et(F.__webglFramebuffer[dt],E,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let dt=0,vt=J.length;dt<vt;dt++){const ae=J[dt],nt=n.get(ae);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Qt(i.TEXTURE_2D,ae),Et(F.__webglFramebuffer,E,ae,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(ae)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,K.__webglTexture),Qt(dt,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)Et(F.__webglFramebuffer[vt],E,M,i.COLOR_ATTACHMENT0,dt,vt);else Et(F.__webglFramebuffer,E,M,i.COLOR_ATTACHMENT0,dt,0);m(M)&&d(dt),e.unbindTexture()}E.depthBuffer&&Ht(E)}function re(E){const M=E.textures;for(let F=0,K=M.length;F<K;F++){const J=M[F];if(m(J)){const q=_(E),Tt=n.get(J).__webglTexture;e.bindTexture(q,Tt),d(q),e.unbindTexture()}}}const De=[],N=[];function gn(E){if(E.samples>0){if(ne(E)===!1){const M=E.textures,F=E.width,K=E.height;let J=i.COLOR_BUFFER_BIT;const q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(E),dt=M.length>1;if(dt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const ae=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,J,i.NEAREST),l===!0&&(De.length=0,N.length=0,De.push(i.COLOR_ATTACHMENT0+vt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(De.push(q),N.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,De))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const ae=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){const M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function ee(E){return Math.min(s.maxSamples,E.samples)}function ne(E){const M=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Dt(E){const M=a.render.frame;h.get(E)!==M&&(h.set(E,M),E.update())}function Se(E,M){const F=E.colorSpace,K=E.format,J=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Bs&&F!==bi&&(se.getTransfer(F)===pe?(K!==Dn||J!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),M}function Lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=te,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=gn,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=ne}function rv(i,t){function e(n,s=bi){let r;const a=se.getTransfer(s);if(n===di)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.BYTE;if(n===jh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Dn)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===nu)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===va)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Xo||n===qo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===jo||n===Zo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===jo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jo||n===Qo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===dl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===_a)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===pl||n===ml||n===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class av extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class It extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ov={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ov)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`;class hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ye({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uv extends Hs{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null;const v=new hv,m=e.getContextAttributes();let d=null,_=null;const b=[],x=[],D=new lt;let T=null;const R=new rn;R.viewport=new ve;const P=new rn;P.viewport=new ve;const w=[R,P],y=new av;let C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=b[Y];return st===void 0&&(st=new po,b[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=b[Y];return st===void 0&&(st=new po,b[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=b[Y];return st===void 0&&(st=new po,b[Y]=st),st.getHandSpace()};function B(Y){const st=x.indexOf(Y.inputSource);if(st===-1)return;const Et=b[st];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,c||a),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<b.length;Y++){const st=x[Y];st!==null&&(x[Y]=null,b[Y].disconnect(st))}C=null,H=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,_=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){const st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Un(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:di,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Et=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Us:Ts,Et=m.stencil?Is:Qi);const Ot={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Un(f.textureWidth,f.textureHeight,{format:Dn,type:di,depthTexture:new xu(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(Y){for(let st=0;st<Y.removed.length;st++){const Et=Y.removed[st],ut=x.indexOf(Et);ut>=0&&(x[ut]=null,b[ut].disconnect(Et))}for(let st=0;st<Y.added.length;st++){const Et=Y.added[st];let ut=x.indexOf(Et);if(ut===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=x.length){x.push(Et),ut=Ht;break}else if(x[Ht]===null){x[Ht]=Et,ut=Ht;break}if(ut===-1)break}const Ot=b[ut];Ot&&Ot.connect(Et)}}const $=new A,Q=new A;function G(Y,st,Et){$.setFromMatrixPosition(st.matrixWorld),Q.setFromMatrixPosition(Et.matrixWorld);const ut=$.distanceTo(Q),Ot=st.projectionMatrix.elements,Ht=Et.projectionMatrix.elements,te=Ot[14]/(Ot[10]-1),Ce=Ot[14]/(Ot[10]+1),re=(Ot[9]+1)/Ot[5],De=(Ot[9]-1)/Ot[5],N=(Ot[8]-1)/Ot[0],gn=(Ht[8]+1)/Ht[0],ee=te*N,ne=te*gn,Dt=ut/(-N+gn),Se=Dt*-N;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Se),Y.translateZ(Dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ot[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Lt=te+Dt,E=Ce+Dt,M=ee-Se,F=ne+(ut-Se),K=re*Ce/E*Lt,J=De*Ce/E*Lt;Y.projectionMatrix.makePerspective(M,F,K,J,Lt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ht(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,Et=Y.far;v.texture!==null&&(v.depthNear>0&&(st=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),y.near=P.near=R.near=st,y.far=P.far=R.far=Et,(C!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,H=y.far),R.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|P.layers.mask;const ut=Y.parent,Ot=y.cameras;ht(y,ut);for(let Ht=0;Ht<Ot.length;Ht++)ht(Ot[Ht],ut);Ot.length===2?G(y,R,P):y.projectionMatrix.copy(R.projectionMatrix),gt(Y,y,ut)};function gt(Y,st,Et){Et===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Tr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let Ct=null;function Qt(Y,st){if(h=st.getViewerPose(c||a),g=st,h!==null){const Et=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let ut=!1;Et.length!==y.cameras.length&&(y.cameras.length=0,ut=!0);for(let Ht=0;Ht<Et.length;Ht++){const te=Et[Ht];let Ce=null;if(p!==null)Ce=p.getViewport(te);else{const De=u.getViewSubImage(f,te);Ce=De.viewport,Ht===0&&(t.setRenderTargetTextures(_,De.colorTexture,f.ignoreDepthValues?void 0:De.depthStencilTexture),t.setRenderTarget(_))}let re=w[Ht];re===void 0&&(re=new rn,re.layers.enable(Ht),re.viewport=new ve,w[Ht]=re),re.matrix.fromArray(te.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(te.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Ht===0&&(y.matrix.copy(re.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ut===!0&&y.cameras.push(re)}const Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const Ht=u.getDepthInformation(Et[0]);Ht&&Ht.isValid&&Ht.texture&&v.init(t,Ht,s.renderState)}}for(let Et=0;Et<b.length;Et++){const ut=x[Et],Ot=b[Et];ut!==null&&Ot!==void 0&&Ot.update(ut,st,c||a)}Ct&&Ct(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const _e=new _u;_e.setAnimationLoop(Qt),this.setAnimationLoop=function(Y){Ct=Y},this.dispose=function(){}}}const zi=new Wn,dv=new Ae;function fv(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,mu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,_,b,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,_,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ke&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ke&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const _=t.get(d),b=_.envMap,x=_.envMapRotation;b&&(m.envMap.value=b,zi.copy(x),zi.x*=-1,zi.y*=-1,zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(zi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ke&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){const _=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function pv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){const x=b.program;n.uniformBlockBinding(_,x)}function c(_,b){let x=s[_.id];x===void 0&&(g(_),x=h(_),s[_.id]=x,_.addEventListener("dispose",m));const D=b.program;n.updateUBOMapping(_,D);const T=t.render.frame;r[_.id]!==T&&(f(_),r[_.id]=T)}function h(_){const b=u();_.__bindingPointIndex=b;const x=i.createBuffer(),D=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,x),x}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const b=s[_.id],x=_.uniforms,D=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,R=x.length;T<R;T++){const P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,y=P.length;w<y;w++){const C=P[w];if(p(C,T,w,D)===!0){const H=C.__offset,B=Array.isArray(C.value)?C.value:[C.value];let X=0;for(let Z=0;Z<B.length;Z++){const $=B[Z],Q=v($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,H+X,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,b,x,D){const T=_.value,R=b+"_"+x;if(D[R]===void 0)return typeof T=="number"||typeof T=="boolean"?D[R]=T:D[R]=T.clone(),!0;{const P=D[R];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return D[R]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(_){const b=_.uniforms;let x=0;const D=16;for(let R=0,P=b.length;R<P;R++){const w=Array.isArray(b[R])?b[R]:[b[R]];for(let y=0,C=w.length;y<C;y++){const H=w[y],B=Array.isArray(H.value)?H.value:[H.value];for(let X=0,Z=B.length;X<Z;X++){const $=B[X],Q=v($),G=x%D,ht=G%Q.boundary,gt=G+ht;x+=ht,gt!==0&&D-gt<Q.storage&&(x+=D-gt),H.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=x,x+=Q.storage}}}const T=x%D;return T>0&&(x+=D-T),_.__size=x,_.__cache={},this}function v(_){const b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){const b=_.target;b.removeEventListener("dispose",m);const x=a.indexOf(b.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}class wu{constructor(t={}){const{canvas:e=sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,d=null;const _=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=wi,this.toneMappingExposure=1;const x=this;let D=!1,T=0,R=0,P=null,w=-1,y=null;const C=new ve,H=new ve;let B=null;const X=new kt(0);let Z=0,$=e.width,Q=e.height,G=1,ht=null,gt=null;const Ct=new ve(0,0,$,Q),Qt=new ve(0,0,$,Q);let _e=!1;const Y=new kl;let st=!1,Et=!1;const ut=new Ae,Ot=new Ae,Ht=new A,te=new ve,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let re=!1;function De(){return P===null?G:1}let N=n;function gn(S,I){return e.getContext(S,I)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cl}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),N===null){const I="webgl2";if(N=gn(I,S),N===null)throw gn(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ee,ne,Dt,Se,Lt,E,M,F,K,J,q,Tt,dt,vt,ae,nt,xt,Ut,zt,Mt,ie,Yt,be,L;function ct(){ee=new M0(N),ee.init(),Yt=new rv(N,ee),ne=new p0(N,ee,t,Yt),Dt=new nv(N,ee),ne.reverseDepthBuffer&&f&&Dt.buffers.depth.setReversed(!0),Se=new S0(N),Lt=new Hg,E=new sv(N,ee,Dt,Lt,ne,Yt,Se),M=new g0(x),F=new x0(x),K=new Pf(N),be=new d0(N,K),J=new b0(N,K,Se,be),q=new E0(N,J,K,Se),zt=new w0(N,ne,E),nt=new m0(Lt),Tt=new Bg(x,M,F,ee,ne,be,nt),dt=new fv(x,Lt),vt=new Gg,ae=new Kg(ee),Ut=new u0(x,M,F,Dt,q,p,l),xt=new tv(x,q,ne),L=new pv(N,Se,ne,Dt),Mt=new f0(N,ee,Se),ie=new y0(N,ee,Se),Se.programs=Tt.programs,x.capabilities=ne,x.extensions=ee,x.properties=Lt,x.renderLists=vt,x.shadowMap=xt,x.state=Dt,x.info=Se}ct();const V=new uv(x,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(S){S!==void 0&&(G=S,this.setSize($,Q,!1))},this.getSize=function(S){return S.set($,Q)},this.setSize=function(S,I,O=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=S,Q=I,e.width=Math.floor(S*G),e.height=Math.floor(I*G),O===!0&&(e.style.width=S+"px",e.style.height=I+"px"),this.setViewport(0,0,S,I)},this.getDrawingBufferSize=function(S){return S.set($*G,Q*G).floor()},this.setDrawingBufferSize=function(S,I,O){$=S,Q=I,G=O,e.width=Math.floor(S*O),e.height=Math.floor(I*O),this.setViewport(0,0,S,I)},this.getCurrentViewport=function(S){return S.copy(C)},this.getViewport=function(S){return S.copy(Ct)},this.setViewport=function(S,I,O,z){S.isVector4?Ct.set(S.x,S.y,S.z,S.w):Ct.set(S,I,O,z),Dt.viewport(C.copy(Ct).multiplyScalar(G).round())},this.getScissor=function(S){return S.copy(Qt)},this.setScissor=function(S,I,O,z){S.isVector4?Qt.set(S.x,S.y,S.z,S.w):Qt.set(S,I,O,z),Dt.scissor(H.copy(Qt).multiplyScalar(G).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){Dt.setScissorTest(_e=S)},this.setOpaqueSort=function(S){ht=S},this.setTransparentSort=function(S){gt=S},this.getClearColor=function(S){return S.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(S=!0,I=!0,O=!0){let z=0;if(S){let U=!1;if(P!==null){const it=P.texture.format;U=it===Nl||it===Ul||it===Il}if(U){const it=P.texture.type,pt=it===di||it===Qi||it===Er||it===Is||it===Ll||it===Dl,yt=Ut.getClearColor(),St=Ut.getClearAlpha(),Bt=yt.r,Wt=yt.g,wt=yt.b;pt?(g[0]=Bt,g[1]=Wt,g[2]=wt,g[3]=St,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Bt,v[1]=Wt,v[2]=wt,v[3]=St,N.clearBufferiv(N.COLOR,0,v))}else z|=N.COLOR_BUFFER_BIT}I&&(z|=N.DEPTH_BUFFER_BIT),O&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),vt.dispose(),ae.dispose(),Lt.dispose(),M.dispose(),F.dispose(),q.dispose(),be.dispose(),L.dispose(),Tt.dispose(),V.dispose(),V.removeEventListener("sessionstart",oc),V.removeEventListener("sessionend",lc),Ii.stop()};function j(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=Se.autoReset,I=xt.enabled,O=xt.autoUpdate,z=xt.needsUpdate,U=xt.type;ct(),Se.autoReset=S,xt.enabled=I,xt.autoUpdate=O,xt.needsUpdate=z,xt.type=U}function ft(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){const I=S.target;I.removeEventListener("dispose",Gt),Le(I)}function Le(S){We(S),Lt.remove(S)}function We(S){const I=Lt.get(S).programs;I!==void 0&&(I.forEach(function(O){Tt.releaseProgram(O)}),S.isShaderMaterial&&Tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,I,O,z,U,it){I===null&&(I=Ce);const pt=U.isMesh&&U.matrixWorld.determinant()<0,yt=sd(S,I,O,z,U);Dt.setMaterial(z,pt);let St=O.index,Bt=1;if(z.wireframe===!0){if(St=J.getWireframeAttribute(O),St===void 0)return;Bt=2}const Wt=O.drawRange,wt=O.attributes.position;let le=Wt.start*Bt,ye=(Wt.start+Wt.count)*Bt;it!==null&&(le=Math.max(le,it.start*Bt),ye=Math.min(ye,(it.start+it.count)*Bt)),St!==null?(le=Math.max(le,0),ye=Math.min(ye,St.count)):wt!=null&&(le=Math.max(le,0),ye=Math.min(ye,wt.count));const we=ye-le;if(we<0||we===1/0)return;be.setup(U,z,yt,O,St);let sn,he=Mt;if(St!==null&&(sn=K.get(St),he=ie,he.setIndex(sn)),U.isMesh)z.wireframe===!0?(Dt.setLineWidth(z.wireframeLinewidth*De()),he.setMode(N.LINES)):he.setMode(N.TRIANGLES);else if(U.isLine){let At=z.linewidth;At===void 0&&(At=1),Dt.setLineWidth(At*De()),U.isLineSegments?he.setMode(N.LINES):U.isLineLoop?he.setMode(N.LINE_LOOP):he.setMode(N.LINE_STRIP)}else U.isPoints?he.setMode(N.POINTS):U.isSprite&&he.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)he.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ee.get("WEBGL_multi_draw"))he.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const At=U._multiDrawStarts,Kn=U._multiDrawCounts,ue=U._multiDrawCount,Sn=St?K.get(St).bytesPerElement:1,ls=Lt.get(z).currentProgram.getUniforms();for(let an=0;an<ue;an++)ls.setValue(N,"_gl_DrawID",an),he.render(At[an]/Sn,Kn[an])}else if(U.isInstancedMesh)he.renderInstances(le,we,U.count);else if(O.isInstancedBufferGeometry){const At=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Kn=Math.min(O.instanceCount,At);he.renderInstances(le,we,Kn)}else he.render(le,we)};function de(S,I,O){S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,Or(S,I,O),S.side=Ci,S.needsUpdate=!0,Or(S,I,O),S.side=Bn):Or(S,I,O)}this.compile=function(S,I,O=null){O===null&&(O=S),d=ae.get(O),d.init(I),b.push(d),O.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),S!==O&&S.traverseVisible(function(U){U.isLight&&U.layers.test(I.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();const z=new Set;return S.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const it=U.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){const yt=it[pt];de(yt,O,U),z.add(yt)}else de(it,O,U),z.add(it)}),b.pop(),d=null,z},this.compileAsync=function(S,I,O=null){const z=this.compile(S,I,O);return new Promise(U=>{function it(){if(z.forEach(function(pt){Lt.get(pt).currentProgram.isReady()&&z.delete(pt)}),z.size===0){U(S);return}setTimeout(it,10)}ee.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let yn=null;function Yn(S){yn&&yn(S)}function oc(){Ii.stop()}function lc(){Ii.start()}const Ii=new _u;Ii.setAnimationLoop(Yn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(S){yn=S,V.setAnimationLoop(S),S===null?Ii.stop():Ii.start()},V.addEventListener("sessionstart",oc),V.addEventListener("sessionend",lc),this.render=function(S,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(I),I=V.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,I,P),d=ae.get(S,b.length),d.init(I),b.push(d),Ot.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),Y.setFromProjectionMatrix(Ot),Et=this.localClippingEnabled,st=nt.init(this.clippingPlanes,Et),m=vt.get(S,_.length),m.init(),_.push(m),V.enabled===!0&&V.isPresenting===!0){const it=x.xr.getDepthSensingMesh();it!==null&&za(it,I,-1/0,x.sortObjects)}za(S,I,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ht,gt),re=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,re&&Ut.addToRenderList(m,S),this.info.render.frame++,st===!0&&nt.beginShadows();const O=d.state.shadowsArray;xt.render(O,S,I),st===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,U=m.transmissive;if(d.setupLights(),I.isArrayCamera){const it=I.cameras;if(U.length>0)for(let pt=0,yt=it.length;pt<yt;pt++){const St=it[pt];hc(z,U,S,St)}re&&Ut.render(S);for(let pt=0,yt=it.length;pt<yt;pt++){const St=it[pt];cc(m,S,St,St.viewport)}}else U.length>0&&hc(z,U,S,I),re&&Ut.render(S),cc(m,S,I);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,I),be.resetDefaultState(),w=-1,y=null,b.pop(),b.length>0?(d=b[b.length-1],st===!0&&nt.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function za(S,I,O,z){if(S.visible===!1)return;if(S.layers.test(I.layers)){if(S.isGroup)O=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(I);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Y.intersectsSprite(S)){z&&te.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ot);const pt=q.update(S),yt=S.material;yt.visible&&m.push(S,pt,yt,O,te.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Y.intersectsObject(S))){const pt=q.update(S),yt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),te.copy(S.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),te.copy(pt.boundingSphere.center)),te.applyMatrix4(S.matrixWorld).applyMatrix4(Ot)),Array.isArray(yt)){const St=pt.groups;for(let Bt=0,Wt=St.length;Bt<Wt;Bt++){const wt=St[Bt],le=yt[wt.materialIndex];le&&le.visible&&m.push(S,pt,le,O,te.z,wt)}}else yt.visible&&m.push(S,pt,yt,O,te.z,null)}}const it=S.children;for(let pt=0,yt=it.length;pt<yt;pt++)za(it[pt],I,O,z)}function cc(S,I,O,z){const U=S.opaque,it=S.transmissive,pt=S.transparent;d.setupLightsView(O),st===!0&&nt.setGlobalState(x.clippingPlanes,O),z&&Dt.viewport(C.copy(z)),U.length>0&&kr(U,I,O),it.length>0&&kr(it,I,O),pt.length>0&&kr(pt,I,O),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function hc(S,I,O,z){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new Un(1,1,{generateMipmaps:!0,type:ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float")?hi:di,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const it=d.state.transmissionRenderTarget[z.id],pt=z.viewport||C;it.setSize(pt.z,pt.w);const yt=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(X),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),re&&Ut.render(O);const St=x.toneMapping;x.toneMapping=wi;const Bt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),st===!0&&nt.setGlobalState(x.clippingPlanes,z),kr(S,O,z),E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let wt=0,le=I.length;wt<le;wt++){const ye=I[wt],we=ye.object,sn=ye.geometry,he=ye.material,At=ye.group;if(he.side===Bn&&we.layers.test(z.layers)){const Kn=he.side;he.side=Ke,he.needsUpdate=!0,uc(we,O,z,sn,he,At),he.side=Kn,he.needsUpdate=!0,Wt=!0}}Wt===!0&&(E.updateMultisampleRenderTarget(it),E.updateRenderTargetMipmap(it))}x.setRenderTarget(yt),x.setClearColor(X,Z),Bt!==void 0&&(z.viewport=Bt),x.toneMapping=St}function kr(S,I,O){const z=I.isScene===!0?I.overrideMaterial:null;for(let U=0,it=S.length;U<it;U++){const pt=S[U],yt=pt.object,St=pt.geometry,Bt=z===null?pt.material:z,Wt=pt.group;yt.layers.test(O.layers)&&uc(yt,I,O,St,Bt,Wt)}}function uc(S,I,O,z,U,it){S.onBeforeRender(x,I,O,z,U,it),S.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,I,O,z,S,it),U.transparent===!0&&U.side===Bn&&U.forceSinglePass===!1?(U.side=Ke,U.needsUpdate=!0,x.renderBufferDirect(O,I,z,U,S,it),U.side=Ci,U.needsUpdate=!0,x.renderBufferDirect(O,I,z,U,S,it),U.side=Bn):x.renderBufferDirect(O,I,z,U,S,it),S.onAfterRender(x,I,O,z,U,it)}function Or(S,I,O){I.isScene!==!0&&(I=Ce);const z=Lt.get(S),U=d.state.lights,it=d.state.shadowsArray,pt=U.state.version,yt=Tt.getParameters(S,U.state,it,I,O),St=Tt.getProgramCacheKey(yt);let Bt=z.programs;z.environment=S.isMeshStandardMaterial?I.environment:null,z.fog=I.fog,z.envMap=(S.isMeshStandardMaterial?F:M).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?I.environmentRotation:S.envMapRotation,Bt===void 0&&(S.addEventListener("dispose",Gt),Bt=new Map,z.programs=Bt);let Wt=Bt.get(St);if(Wt!==void 0){if(z.currentProgram===Wt&&z.lightsStateVersion===pt)return fc(S,yt),Wt}else yt.uniforms=Tt.getUniforms(S),S.onBeforeCompile(yt,x),Wt=Tt.acquireProgram(yt,St),Bt.set(St,Wt),z.uniforms=yt.uniforms;const wt=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(wt.clippingPlanes=nt.uniform),fc(S,yt),z.needsLights=ad(S),z.lightsStateVersion=pt,z.needsLights&&(wt.ambientLightColor.value=U.state.ambient,wt.lightProbe.value=U.state.probe,wt.directionalLights.value=U.state.directional,wt.directionalLightShadows.value=U.state.directionalShadow,wt.spotLights.value=U.state.spot,wt.spotLightShadows.value=U.state.spotShadow,wt.rectAreaLights.value=U.state.rectArea,wt.ltc_1.value=U.state.rectAreaLTC1,wt.ltc_2.value=U.state.rectAreaLTC2,wt.pointLights.value=U.state.point,wt.pointLightShadows.value=U.state.pointShadow,wt.hemisphereLights.value=U.state.hemi,wt.directionalShadowMap.value=U.state.directionalShadowMap,wt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,wt.spotShadowMap.value=U.state.spotShadowMap,wt.spotLightMatrix.value=U.state.spotLightMatrix,wt.spotLightMap.value=U.state.spotLightMap,wt.pointShadowMap.value=U.state.pointShadowMap,wt.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Wt,z.uniformsList=null,Wt}function dc(S){if(S.uniformsList===null){const I=S.currentProgram.getUniforms();S.uniformsList=Ma.seqWithValue(I.seq,S.uniforms)}return S.uniformsList}function fc(S,I){const O=Lt.get(S);O.outputColorSpace=I.outputColorSpace,O.batching=I.batching,O.batchingColor=I.batchingColor,O.instancing=I.instancing,O.instancingColor=I.instancingColor,O.instancingMorph=I.instancingMorph,O.skinning=I.skinning,O.morphTargets=I.morphTargets,O.morphNormals=I.morphNormals,O.morphColors=I.morphColors,O.morphTargetsCount=I.morphTargetsCount,O.numClippingPlanes=I.numClippingPlanes,O.numIntersection=I.numClipIntersection,O.vertexAlphas=I.vertexAlphas,O.vertexTangents=I.vertexTangents,O.toneMapping=I.toneMapping}function sd(S,I,O,z,U){I.isScene!==!0&&(I=Ce),E.resetTextureUnits();const it=I.fog,pt=z.isMeshStandardMaterial?I.environment:null,yt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Bs,St=(z.isMeshStandardMaterial?F:M).get(z.envMap||pt),Bt=z.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Wt=!!O.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),wt=!!O.morphAttributes.position,le=!!O.morphAttributes.normal,ye=!!O.morphAttributes.color;let we=wi;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(we=x.toneMapping);const sn=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,he=sn!==void 0?sn.length:0,At=Lt.get(z),Kn=d.state.lights;if(st===!0&&(Et===!0||S!==y)){const vn=S===y&&z.id===w;nt.setState(z,S,vn)}let ue=!1;z.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Kn.state.version||At.outputColorSpace!==yt||U.isBatchedMesh&&At.batching===!1||!U.isBatchedMesh&&At.batching===!0||U.isBatchedMesh&&At.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&At.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&At.instancing===!1||!U.isInstancedMesh&&At.instancing===!0||U.isSkinnedMesh&&At.skinning===!1||!U.isSkinnedMesh&&At.skinning===!0||U.isInstancedMesh&&At.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&At.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&At.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&At.instancingMorph===!1&&U.morphTexture!==null||At.envMap!==St||z.fog===!0&&At.fog!==it||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==nt.numPlanes||At.numIntersection!==nt.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==Wt||At.morphTargets!==wt||At.morphNormals!==le||At.morphColors!==ye||At.toneMapping!==we||At.morphTargetsCount!==he)&&(ue=!0):(ue=!0,At.__version=z.version);let Sn=At.currentProgram;ue===!0&&(Sn=Or(z,I,U));let ls=!1,an=!1,er=!1;const Ee=Sn.getUniforms(),kn=At.uniforms;if(Dt.useProgram(Sn.program)&&(ls=!0,an=!0,er=!0),z.id!==w&&(w=z.id,an=!0),ls||y!==S){Dt.buffers.depth.getReversed()?(ut.copy(S.projectionMatrix),af(ut),of(ut),Ee.setValue(N,"projectionMatrix",ut)):Ee.setValue(N,"projectionMatrix",S.projectionMatrix),Ee.setValue(N,"viewMatrix",S.matrixWorldInverse);const fi=Ee.map.cameraPosition;fi!==void 0&&fi.setValue(N,Ht.setFromMatrixPosition(S.matrixWorld)),ne.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),y!==S&&(y=S,an=!0,er=!0)}if(U.isSkinnedMesh){Ee.setOptional(N,U,"bindMatrix"),Ee.setOptional(N,U,"bindMatrixInverse");const vn=U.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Ee.setValue(N,"boneTexture",vn.boneTexture,E))}U.isBatchedMesh&&(Ee.setOptional(N,U,"batchingTexture"),Ee.setValue(N,"batchingTexture",U._matricesTexture,E),Ee.setOptional(N,U,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",U._indirectTexture,E),Ee.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",U._colorsTexture,E));const nr=O.morphAttributes;if((nr.position!==void 0||nr.normal!==void 0||nr.color!==void 0)&&zt.update(U,O,Sn),(an||At.receiveShadow!==U.receiveShadow)&&(At.receiveShadow=U.receiveShadow,Ee.setValue(N,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(kn.envMap.value=St,kn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&I.environment!==null&&(kn.envMapIntensity.value=I.environmentIntensity),an&&(Ee.setValue(N,"toneMappingExposure",x.toneMappingExposure),At.needsLights&&rd(kn,er),it&&z.fog===!0&&dt.refreshFogUniforms(kn,it),dt.refreshMaterialUniforms(kn,z,G,Q,d.state.transmissionRenderTarget[S.id]),Ma.upload(N,dc(At),kn,E)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ma.upload(N,dc(At),kn,E),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ee.setValue(N,"center",U.center),Ee.setValue(N,"modelViewMatrix",U.modelViewMatrix),Ee.setValue(N,"normalMatrix",U.normalMatrix),Ee.setValue(N,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const vn=z.uniformsGroups;for(let fi=0,pi=vn.length;fi<pi;fi++){const pc=vn[fi];L.update(pc,Sn),L.bind(pc,Sn)}}return Sn}function rd(S,I){S.ambientLightColor.needsUpdate=I,S.lightProbe.needsUpdate=I,S.directionalLights.needsUpdate=I,S.directionalLightShadows.needsUpdate=I,S.pointLights.needsUpdate=I,S.pointLightShadows.needsUpdate=I,S.spotLights.needsUpdate=I,S.spotLightShadows.needsUpdate=I,S.rectAreaLights.needsUpdate=I,S.hemisphereLights.needsUpdate=I}function ad(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,I,O){Lt.get(S.texture).__webglTexture=I,Lt.get(S.depthTexture).__webglTexture=O;const z=Lt.get(S);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=O===void 0,z.__autoAllocateDepthBuffer||ee.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,I){const O=Lt.get(S);O.__webglFramebuffer=I,O.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(S,I=0,O=0){P=S,T=I,R=O;let z=!0,U=null,it=!1,pt=!1;if(S){const St=Lt.get(S);if(St.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(N.FRAMEBUFFER,null),z=!1;else if(St.__webglFramebuffer===void 0)E.setupRenderTarget(S);else if(St.__hasExternalTextures)E.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const wt=S.depthTexture;if(St.__boundDepthTexture!==wt){if(wt!==null&&Lt.has(wt)&&(S.width!==wt.image.width||S.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(S)}}const Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(pt=!0);const Wt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[I])?U=Wt[I][O]:U=Wt[I],it=!0):S.samples>0&&E.useMultisampledRTT(S)===!1?U=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?U=Wt[O]:U=Wt,C.copy(S.viewport),H.copy(S.scissor),B=S.scissorTest}else C.copy(Ct).multiplyScalar(G).floor(),H.copy(Qt).multiplyScalar(G).floor(),B=_e;if(Dt.bindFramebuffer(N.FRAMEBUFFER,U)&&z&&Dt.drawBuffers(S,U),Dt.viewport(C),Dt.scissor(H),Dt.setScissorTest(B),it){const St=Lt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+I,St.__webglTexture,O)}else if(pt){const St=Lt.get(S.texture),Bt=I||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,O||0,Bt)}w=-1},this.readRenderTargetPixels=function(S,I,O,z,U,it,pt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){Dt.bindFramebuffer(N.FRAMEBUFFER,yt);try{const St=S.texture,Bt=St.format,Wt=St.type;if(!ne.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=S.width-z&&O>=0&&O<=S.height-U&&N.readPixels(I,O,z,U,Yt.convert(Bt),Yt.convert(Wt),it)}finally{const St=P!==null?Lt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(S,I,O,z,U,it,pt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pt!==void 0&&(yt=yt[pt]),yt){const St=S.texture,Bt=St.format,Wt=St.type;if(!ne.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(I>=0&&I<=S.width-z&&O>=0&&O<=S.height-U){Dt.bindFramebuffer(N.FRAMEBUFFER,yt);const wt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.bufferData(N.PIXEL_PACK_BUFFER,it.byteLength,N.STREAM_READ),N.readPixels(I,O,z,U,Yt.convert(Bt),Yt.convert(Wt),0);const le=P!==null?Lt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,le);const ye=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await rf(N,ye,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,wt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,it),N.deleteBuffer(wt),N.deleteSync(ye),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,I=null,O=0){S.isTexture!==!0&&(pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),I=arguments[0]||null,S=arguments[1]);const z=Math.pow(2,-O),U=Math.floor(S.image.width*z),it=Math.floor(S.image.height*z),pt=I!==null?I.x:0,yt=I!==null?I.y:0;E.setTexture2D(S,0),N.copyTexSubImage2D(N.TEXTURE_2D,O,0,0,pt,yt,U,it),Dt.unbindTexture()},this.copyTextureToTexture=function(S,I,O=null,z=null,U=0){S.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,S=arguments[1],I=arguments[2],U=arguments[3]||0,O=null);let it,pt,yt,St,Bt,Wt,wt,le,ye;const we=S.isCompressedTexture?S.mipmaps[U]:S.image;O!==null?(it=O.max.x-O.min.x,pt=O.max.y-O.min.y,yt=O.isBox3?O.max.z-O.min.z:1,St=O.min.x,Bt=O.min.y,Wt=O.isBox3?O.min.z:0):(it=we.width,pt=we.height,yt=we.depth||1,St=0,Bt=0,Wt=0),z!==null?(wt=z.x,le=z.y,ye=z.z):(wt=0,le=0,ye=0);const sn=Yt.convert(I.format),he=Yt.convert(I.type);let At;I.isData3DTexture?(E.setTexture3D(I,0),At=N.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(E.setTexture2DArray(I,0),At=N.TEXTURE_2D_ARRAY):(E.setTexture2D(I,0),At=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,I.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,I.unpackAlignment);const Kn=N.getParameter(N.UNPACK_ROW_LENGTH),ue=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Sn=N.getParameter(N.UNPACK_SKIP_PIXELS),ls=N.getParameter(N.UNPACK_SKIP_ROWS),an=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,we.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,we.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,St),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Wt);const er=S.isDataArrayTexture||S.isData3DTexture,Ee=I.isDataArrayTexture||I.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const kn=Lt.get(S),nr=Lt.get(I),vn=Lt.get(kn.__renderTarget),fi=Lt.get(nr.__renderTarget);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<yt;pi++)er&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,U,Wt+pi),S.isDepthTexture?(Ee&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.get(I).__webglTexture,U,ye+pi),N.blitFramebuffer(St,Bt,it,pt,wt,le,it,pt,N.DEPTH_BUFFER_BIT,N.NEAREST)):Ee?N.copyTexSubImage3D(At,U,wt,le,ye+pi,St,Bt,it,pt):N.copyTexSubImage2D(At,U,wt,le,ye+pi,St,Bt,it,pt);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ee?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(At,U,wt,le,ye,it,pt,yt,sn,he,we.data):I.isCompressedArrayTexture?N.compressedTexSubImage3D(At,U,wt,le,ye,it,pt,yt,sn,we.data):N.texSubImage3D(At,U,wt,le,ye,it,pt,yt,sn,he,we):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,wt,le,it,pt,sn,he,we.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,wt,le,we.width,we.height,sn,we.data):N.texSubImage2D(N.TEXTURE_2D,U,wt,le,it,pt,sn,he,we);N.pixelStorei(N.UNPACK_ROW_LENGTH,Kn),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Sn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ls),N.pixelStorei(N.UNPACK_SKIP_IMAGES,an),U===0&&I.generateMipmaps&&N.generateMipmap(At),Dt.unbindTexture()},this.copyTextureToTexture3D=function(S,I,O=null,z=null,U=0){return S.isTexture!==!0&&(pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,z=arguments[1]||null,S=arguments[2],I=arguments[3],U=arguments[4]||0),pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,I,O,z,U)},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&E.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?E.setTextureCube(S,0):S.isData3DTexture?E.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?E.setTexture2DArray(S,0):E.setTexture2D(S,0),Dt.unbindTexture()},this.resetState=function(){T=0,R=0,P=null,Dt.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}class Bl extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mv extends rs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dh=new Ae,_l=new hu,aa=new La,oa=new A;class gv extends Ge{constructor(t=new Ze,e=new mv){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;dh.copy(s).invert(),_l.copy(t.ray).applyMatrix4(dh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=f,v=p;g<v;g++){const m=c.getX(g);oa.fromBufferAttribute(u,m),fh(oa,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,v=p;g<v;g++)oa.fromBufferAttribute(u,g),fh(oa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fh(i,t,e,n,s,r,a){const o=_l.distanceSqToPoint(i);if(o<e){const l=new A;_l.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Eu extends je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],a=[],o=new A,l=new Ae;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(He(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(He(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hl extends qn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class vv extends Hl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Vl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const la=new A,mo=new Vl,go=new Vl,vo=new Vl;class _v extends qn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(la.subVectors(s[0],s[1]).add(s[0]),c=la);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(la.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=la),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),mo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),go.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),vo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),go.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),vo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(mo.calc(l),go.calc(l),vo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ph(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function xv(i,t){const e=1-i;return e*e*t}function Mv(i,t){return 2*(1-i)*i*t}function bv(i,t){return i*i*t}function xr(i,t,e,n){return xv(i,t)+Mv(i,e)+bv(i,n)}function yv(i,t){const e=1-i;return e*e*e*t}function Sv(i,t){const e=1-i;return 3*e*e*i*t}function wv(i,t){return 3*(1-i)*i*i*t}function Ev(i,t){return i*i*i*t}function Mr(i,t,e,n,s){return yv(i,t)+Sv(i,e)+wv(i,n)+Ev(i,s)}class Tu extends qn{constructor(t=new lt,e=new lt,n=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tv extends qn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(t,s.x,r.x,a.x,o.x),Mr(t,s.y,r.y,a.y,o.y),Mr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Au extends qn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Av extends qn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ru extends qn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rv extends qn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(xr(t,s.x,r.x,a.x),xr(t,s.y,r.y,a.y),xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cu extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ph(o,l.x,c.x,h.x,u.x),ph(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new lt().fromArray(s))}return this}}var mh=Object.freeze({__proto__:null,ArcCurve:vv,CatmullRomCurve3:_v,CubicBezierCurve:Tu,CubicBezierCurve3:Tv,EllipseCurve:Hl,LineCurve:Au,LineCurve3:Av,QuadraticBezierCurve:Ru,QuadraticBezierCurve3:Rv,SplineCurve:Cu});class Cv extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new mh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new mh[s.type]().fromJSON(s))}return this}}class Pv extends Cv{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Au(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ru(this.currentPoint.clone(),new lt(t,e),new lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Tu(this.currentPoint.clone(),new lt(t,e),new lt(n,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Cu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Hl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gl extends Ze{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=He(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new A,f=new lt,p=new A,g=new A,v=new A;let m=0,d=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,p.x=d*1,p.y=-m,p.z=d*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,d=t[_+1].y-t[_].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let _=0;_<=e;_++){const b=n+_*h*s,x=Math.sin(b),D=Math.cos(b);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*D,a.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),o.push(f.x,f.y);const R=l[3*T+0]*x,P=l[3*T+1],w=l[3*T+0]*D;c.push(R,P,w)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){const x=b+_*t.length,D=x,T=x+t.length,R=x+t.length+1,P=x+1;r.push(D,T,P),r.push(R,P,T)}this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("uv",new Me(o,2)),this.setAttribute("normal",new Me(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gl(t.points,t.segments,t.phiStart,t.phiLength)}}class Wl extends Gl{constructor(t=1,e=1,n=4,s=8){const r=new Pv;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Wl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Xs extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],p=[];let g=0;const v=[],m=n/2;let d=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(f,3)),this.setAttribute("uv",new Me(p,2));function _(){const x=new A,D=new A;let T=0;const R=(e-t)/n;for(let P=0;P<=r;P++){const w=[],y=P/r,C=y*(e-t)+t;for(let H=0;H<=s;H++){const B=H/s,X=B*l+o,Z=Math.sin(X),$=Math.cos(X);D.x=C*Z,D.y=-y*n+m,D.z=C*$,u.push(D.x,D.y,D.z),x.set(Z,R,$).normalize(),f.push(x.x,x.y,x.z),p.push(B,1-y),w.push(g++)}v.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const y=v[w][P],C=v[w+1][P],H=v[w+1][P+1],B=v[w][P+1];(t>0||w!==0)&&(h.push(y,C,B),T+=3),(e>0||w!==r-1)&&(h.push(C,H,B),T+=3)}c.addGroup(d,T,0),d+=T}function b(x){const D=g,T=new lt,R=new A;let P=0;const w=x===!0?t:e,y=x===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const C=g;for(let H=0;H<=s;H++){const X=H/s*l+o,Z=Math.cos(X),$=Math.sin(X);R.x=w*$,R.y=m*y,R.z=w*Z,u.push(R.x,R.y,R.z),f.push(0,y,0),T.x=Z*.5+.5,T.y=$*.5*y+.5,p.push(T.x,T.y),g++}for(let H=0;H<s;H++){const B=D+H,X=C+H;x===!0?h.push(X,X+1,B):h.push(X+1,X,B),P+=3}c.addGroup(d,P,x===!0?1:2),d+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ia extends Xs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ia(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $l extends Ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const b=new A,x=new A,D=new A;for(let T=0;T<e.length;T+=3)p(e[T+0],b),p(e[T+1],x),p(e[T+2],D),l(b,x,D,_)}function l(_,b,x,D){const T=D+1,R=[];for(let P=0;P<=T;P++){R[P]=[];const w=_.clone().lerp(x,P/T),y=b.clone().lerp(x,P/T),C=T-P;for(let H=0;H<=C;H++)H===0&&P===T?R[P][H]=w:R[P][H]=w.clone().lerp(y,H/C)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){const y=Math.floor(w/2);w%2===0?(f(R[P][y+1]),f(R[P+1][y]),f(R[P][y])):(f(R[P][y+1]),f(R[P+1][y+1]),f(R[P+1][y]))}}function c(_){const b=new A;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(_),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){const _=new A;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];const x=m(_)/2/Math.PI+.5,D=d(_)/Math.PI+.5;a.push(x,1-D)}g(),u()}function u(){for(let _=0;_<a.length;_+=6){const b=a[_+0],x=a[_+2],D=a[_+4],T=Math.max(b,x,D),R=Math.min(b,x,D);T>.9&&R<.1&&(b<.2&&(a[_+0]+=1),x<.2&&(a[_+2]+=1),D<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,b){const x=_*3;b.x=t[x+0],b.y=t[x+1],b.z=t[x+2]}function g(){const _=new A,b=new A,x=new A,D=new A,T=new lt,R=new lt,P=new lt;for(let w=0,y=0;w<r.length;w+=9,y+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),D.copy(_).add(b).add(x).divideScalar(3);const C=m(D);v(T,y+0,_,C),v(R,y+2,b,C),v(P,y+4,x,C)}}function v(_,b,x,D){D<0&&_.x===1&&(a[b]=_.x-1),x.x===0&&x.z===0&&(a[b]=D/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $l(t.vertices,t.indices,t.radius,t.details)}}class Xl extends $l{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xl(t.radius,t.detail)}}class ql extends Ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/s,p=new A,g=new lt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const d=r+m/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let d=0;d<n;d++){const _=d+m,b=_,x=_+n+1,D=_+n+2,T=_+1;o.push(b,x,T),o.push(x,D,T)}}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(c,3)),this.setAttribute("uv",new Me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ql(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Yl extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new A,f=new A,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){const _=[],b=d/n;let x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let D=0;D<=e;D++){const T=D/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+x,1-b),_.push(c++)}h.push(_)}for(let d=0;d<n;d++)for(let _=0;_<e;_++){const b=h[d][_+1],x=h[d][_],D=h[d+1][_],T=h[d+1][_+1];(d!==0||a>0)&&p.push(b,x,T),(d!==n-1||l<Math.PI)&&p.push(x,D,T)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(v,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Kl extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new A,u=new A,f=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const v=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,_=(s+1)*p+g;a.push(v,m,_),a.push(m,d,_)}this.setIndex(a),this.setAttribute("position",new Me(o,3)),this.setAttribute("normal",new Me(l,3)),this.setAttribute("uv",new Me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lv extends rs{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class Dv extends Ye{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class xl extends rs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ru,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const gh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Iv{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}}const Uv=new Iv;class jl{constructor(t){this.manager=t!==void 0?t:Uv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}jl.DEFAULT_MATERIAL_NAME="__DEFAULT";class Nv extends jl{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=gh.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Ar("img");function l(){h(),gh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Fv extends jl{constructor(t){super(t)}load(t,e,n,s){const r=new je,a=new Nv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Zl extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pu extends Zl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _o=new Ae,vh=new A,_h=new A;class Lu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),_o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_o),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_o)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xh=new Ae,or=new A,xo=new A;class kv extends Lu{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),xo.copy(n.position),xo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xo),n.updateMatrixWorld(),s.makeTranslation(-or.x,-or.y,-or.z),xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xh)}}class Ov extends Zl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zv extends Lu{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wa extends Zl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new zv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Mh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Mh(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cl);class Du extends Bl{constructor(){super();const t=new as;t.deleteAttribute("uv");const e=new xl({side:Ke}),n=new xl,s=new Ov(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Zt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Zt(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Zt(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Zt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Zt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Zt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Zt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Zt(t,Ss(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const p=new Zt(t,Ss(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Zt(t,Ss(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new Zt(t,Ss(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const m=new Zt(t,Ss(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const d=new Zt(t,Ss(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ss(i){const t=new Nn;return t.color.setScalar(i),t}const Iu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class qs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Hv=new Ol(-1,1,1,-1,0,1);class Vv extends Ze{constructor(){super(),this.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Me([0,2,0,0,2,0],2))}}const Gv=new Vv;class Jl{constructor(t){this._mesh=new Zt(Gv,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Hv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Wv extends qs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Rr.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Jl(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class bh extends qs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class $v extends qs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Xv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new lt);this._width=n.width,this._height=n.height,e=new Un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Wv(Iu),this.copyPass.material.blending=ci,this.clock=new Bv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}bh!==void 0&&(a instanceof bh?n=!0:a instanceof $v&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class qv extends qs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new kt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const Yv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Fs extends qs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new lt(t.x,t.y):new lt(256,256),this.clearColor=new kt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Un(r,a,{type:hi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Un(r,a,{type:hi});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const p=new Un(r,a,{type:hi});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}const o=Yv;this.highPassUniforms=Rr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new lt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1),new A(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Iu;this.copyUniforms=Rr.clone(h.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Cs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new kt,this.oldClearAlpha=1,this.basic=new Nn,this.fsQuad=new Jl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new lt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Fs.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Fs.BlurDirectionX=new lt(1,0);Fs.BlurDirectionY=new lt(0,1);const Kv={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class jv extends qs{constructor(){super();const t=Kv;this.uniforms=Rr.clone(t.uniforms),this.material=new Dv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Jl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},se.getTransfer(this._outputColorSpace)===pe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Wh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ra&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const oe={linear:i=>i,inQuad:i=>i*i,outQuad:i=>1-(1-i)*(1-i),inOutQuad:i=>i<.5?2*i*i:1-(-2*i+2)**2/2,outBack:i=>1+2.70158*(i-1)**3+1.70158*(i-1)**2,outBounce:i=>i<1/2.75?7.5625*i*i:i<2/2.75?7.5625*(i-=1.5/2.75)*i+.75:i<2.5/2.75?7.5625*(i-=2.25/2.75)*i+.9375:7.5625*(i-=2.625/2.75)*i+.984375},Ml=new Set,nn={timeScale:1,time:0,hitStop:0,paused:!1,tick(i){if(this.paused)return 0;let t=i*this.timeScale;this.hitStop>0&&(this.hitStop-=i,t=0),this.time+=t;for(const e of[...Ml])e(t,i);return t}};function Ys(i){return new Promise(t=>{const e=(n,s)=>{i(n,s)&&(Ml.delete(e),t())};Ml.add(e)})}function $t(i){let t=0;return Ys(e=>(t+=e)>=i)}function Ei(i){let t=0;return Ys((e,n)=>(t+=n)>=i)}function ce(i,t,e=.3,n=oe.outQuad,s){const r={};for(const o in t)r[o]=i[o];let a=0;return e<=0?(Object.assign(i,t),s==null||s(1),Promise.resolve()):Ys(o=>{a=Math.min(e,a+o);const l=n(a/e);for(const c in t)i[c]=r[c]+(t[c]-r[c])*l;return s==null||s(l),a>=e})}function br(i,t,e=oe.linear){let n=0;return Ys(s=>(n=Math.min(i,n+s),t(e(n/i),n),n>=i))}function _t(i,t){return i+Math.random()*(t-i)}function Zv(i){return i[Math.floor(Math.random()*i.length)]}const bt={renderer:null,canvas:null,stage:null,composer:null,bloomPass:null,renderPass:null,envMap:null,quality:"high",width:1,height:1,fps:60,onFrame:new Set};function Jv(i){const t=new wu({canvas:i,antialias:!0,powerPreference:"high-performance"});t.outputColorSpace=qe,t.toneMapping=Ra,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=Hh,bt.renderer=t,bt.canvas=i;const e=new Sa(t);bt.envMap=e.fromScene(new Du,.04).texture;try{bt.quality=localStorage.getItem("clanker-quality")||yh()}catch{bt.quality=yh()}window.addEventListener("resize",yl),yl();let n=performance.now(),s=0,r=0;const a=o=>{var h,u;const l=Math.min(.05,(o-n)/1e3);n=o,s+=l,r++,s>1&&(bt.fps=r/s,s=0,r=0);const c=nn.tick(l);for(const f of bt.onFrame)f(c,l);bt.stage&&((u=(h=bt.stage).update)==null||u.call(h,c,l),e_()),requestAnimationFrame(a)};requestAnimationFrame(a)}function yh(){return/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&window.innerWidth<1100?"medium":"high"}function Qv(i){bt.quality=i;try{localStorage.setItem("clanker-quality",i)}catch{}yl()}function bl(){const i=window.devicePixelRatio||1;return bt.quality==="low"?Math.min(i,1):bt.quality==="medium"?Math.min(i,1.5):Math.min(i,2)}function yl(){var e,n;const i=window.innerWidth,t=window.innerHeight;bt.width=i,bt.height=t,bt.renderer.setPixelRatio(bl()),bt.renderer.setSize(i,t,!1),bt.renderer.shadowMap.enabled=bt.quality!=="low",bt.composer&&(bt.composer.setPixelRatio(bl()),bt.composer.setSize(i,t)),(n=(e=bt.stage)==null?void 0:e.resize)==null||n.call(e,i,t)}function t_(i){bt.composer||(bt.composer=new Xv(bt.renderer),bt.renderPass=new qv(i.scene,i.camera),bt.bloomPass=new Fs(new lt(bt.width/2,bt.height/2),.6,.45,1.2),bt.composer.addPass(bt.renderPass),bt.composer.addPass(bt.bloomPass),bt.composer.addPass(new jv),bt.composer.setPixelRatio(bl()),bt.composer.setSize(bt.width,bt.height)),bt.renderPass.scene=i.scene,bt.renderPass.camera=i.camera}function e_(){const i=bt.stage;bt.quality==="high"||bt.quality==="medium"?(t_(i),bt.bloomPass.strength=i.bloom??.5,bt.composer.render()):bt.renderer.render(i.scene,i.camera)}function os(i){var t,e,n,s;bt.stage!==i&&((e=(t=bt.stage)==null?void 0:t.onExit)==null||e.call(t),bt.stage=i,(n=i.resize)==null||n.call(i,bt.width,bt.height),(s=i.onEnter)==null||s.call(i))}const ca=new A;function Cn(i,t=(e=>(e=bt.stage)==null?void 0:e.camera)()){return ca.copy(i).project(t),{x:(ca.x*.5+.5)*bt.width,y:(-ca.y*.5+.5)*bt.height,visible:ca.z<1}}const Mo=new Map;function n_(i){if(Mo.has(i))return Mo.get(i);const t=new Fv().load(i);return t.colorSpace=qe,Mo.set(i,t),t}let Jt=null,lr=null,Ti=null,Pn=null;const Ks={sound:!0,music:!0};function i_(i){Object.assign(Ks,i);const t=()=>{Uu(),(Jt==null?void 0:Jt.state)==="suspended"&&Jt.resume()};window.addEventListener("pointerdown",t,{passive:!0}),window.addEventListener("keydown",t)}function Uu(){if(Jt)return Jt;try{Jt=new(window.AudioContext||window.webkitAudioContext)}catch{return null}return lr=Jt.createGain(),lr.gain.value=.8,lr.connect(Jt.destination),Ti=Jt.createGain(),Ti.gain.value=Ks.sound?.9:0,Ti.connect(lr),Pn=Jt.createGain(),Pn.gain.value=0,Pn.connect(lr),Ea&&Fu(Ea),Jt}function s_(i){Ks.sound=i,Ti&&(Ti.gain.value=i?.9:0)}function r_(i){Ks.music=i,Pn&&Pn.gain.setTargetAtTime(i?.22:0,Jt.currentTime,.3)}let ha=null;function Nu(){if(!ha){ha=Jt.createBuffer(1,Jt.sampleRate*1,Jt.sampleRate);const t=ha.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1}const i=Jt.createBufferSource();return i.buffer=ha,i}function Ua(i,t,e,n,s,r=1e-4){i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(r,t+e+s)}function Nt({type:i="sine",f:t=440,f2:e=null,dur:n=.2,vol:s=.3,attack:r=.005,delay:a=0,dest:o=Ti,detune:l=0}){const c=Jt.currentTime+a,h=Jt.createOscillator(),u=Jt.createGain();return h.type=i,h.frequency.setValueAtTime(t,c),h.detune.value=l,e&&h.frequency.exponentialRampToValueAtTime(e,c+n),Ua(u,c,r,s,n),h.connect(u).connect(o),h.start(c),h.stop(c+r+n+.05),h}function cn({dur:i=.2,vol:t=.4,freq:e=1200,q:n=1,type:s="lowpass",f2:r=null,delay:a=0}){const o=Jt.currentTime+a,l=Nu(),c=Jt.createBiquadFilter();c.type=s,c.frequency.setValueAtTime(e,o),c.Q.value=n,r&&c.frequency.exponentialRampToValueAtTime(r,o+i);const h=Jt.createGain();Ua(h,o,.004,t,i),l.connect(c).connect(h).connect(Ti),l.start(o,Math.random()*.5),l.stop(o+i+.05)}const yr={click(){Nt({type:"triangle",f:900,f2:1300,dur:.06,vol:.18})},select(){Nt({type:"triangle",f:520,f2:780,dur:.1,vol:.2}),Nt({type:"sine",f:1040,dur:.08,vol:.1,delay:.05})},swoosh(){cn({dur:.22,vol:.25,freq:600,f2:3e3,type:"bandpass",q:2})},hit(){cn({dur:.12,vol:.5,freq:1800,f2:300}),Nt({type:"square",f:180,f2:60,dur:.12,vol:.25})},bigHit(){cn({dur:.3,vol:.7,freq:2500,f2:150}),Nt({type:"sawtooth",f:120,f2:35,dur:.35,vol:.4})},perfect(){[1047,1568,2093].forEach((i,t)=>Nt({type:"triangle",f:i,dur:.16,vol:.2,delay:t*.035}))},good(){Nt({type:"triangle",f:880,dur:.1,vol:.15})},block(){Nt({type:"square",f:700,f2:1500,dur:.12,vol:.14}),Nt({type:"triangle",f:2600,dur:.3,vol:.14}),cn({dur:.1,vol:.4,freq:5e3,type:"highpass"})},combo(){[784,988,1175,1568].forEach((i,t)=>Nt({type:"square",f:i,dur:.12,vol:.1,delay:t*.05}))},mash(){Nt({type:"square",f:400+Math.random()*500,dur:.05,vol:.12})},metal(){Nt({type:"square",f:1400,f2:900,dur:.12,vol:.12}),Nt({type:"triangle",f:2300,dur:.18,vol:.1,delay:.01}),cn({dur:.08,vol:.3,freq:4e3,type:"highpass"})},crit(){yr.bigHit(),Nt({type:"square",f:880,f2:1760,dur:.2,vol:.15,delay:.05})},laser(){Nt({type:"sawtooth",f:1800,f2:300,dur:.3,vol:.18}),Nt({type:"sine",f:2400,f2:600,dur:.25,vol:.12})},shot(){cn({dur:.15,vol:.6,freq:3e3,f2:400}),Nt({type:"square",f:300,f2:80,dur:.15,vol:.25})},throw(){cn({dur:.3,vol:.2,freq:400,f2:1500,type:"bandpass",q:3})},boom(){cn({dur:.8,vol:.9,freq:1200,f2:60}),Nt({type:"sine",f:90,f2:30,dur:.7,vol:.6})},heal(){[660,880,1100,1320].forEach((i,t)=>Nt({type:"sine",f:i,dur:.25,vol:.14,delay:t*.06}))},shield(){Nt({type:"triangle",f:300,f2:900,dur:.35,vol:.2}),Nt({type:"sine",f:1200,dur:.3,vol:.08,delay:.1})},buff(){[440,554,659,880].forEach((i,t)=>Nt({type:"square",f:i,dur:.12,vol:.08,delay:t*.05}))},rocket(){cn({dur:.5,vol:.3,freq:800,f2:2500,type:"bandpass",q:1})},stomp(){Nt({type:"sine",f:70,f2:30,dur:.5,vol:.7}),cn({dur:.5,vol:.5,freq:400,f2:80})},jump(){Nt({type:"square",f:300,f2:700,dur:.15,vol:.12})},land(){Nt({type:"sine",f:120,f2:50,dur:.15,vol:.3})},step(){Nt({type:"sine",f:140+Math.random()*30,f2:70,dur:.05,vol:.12})},baa(){const i=Jt.currentTime,t=Jt.createOscillator(),e=Jt.createGain(),n=Jt.createBiquadFilter(),s=Jt.createOscillator(),r=Jt.createGain();t.type="sawtooth";const a=320+Math.random()*160;t.frequency.setValueAtTime(a,i),t.frequency.linearRampToValueAtTime(a*.85,i+.45),s.frequency.value=28,r.gain.value=22,s.connect(r).connect(t.frequency),n.type="bandpass",n.frequency.value=1100,n.Q.value=3,Ua(e,i,.03,.22,.45),t.connect(n).connect(e).connect(Ti),t.start(i),s.start(i),t.stop(i+.55),s.stop(i+.55)},poof(){cn({dur:.35,vol:.35,freq:900,f2:200}),Nt({type:"sine",f:500,f2:1200,dur:.15,vol:.12})},robotDown(){Nt({type:"sawtooth",f:600,f2:60,dur:.8,vol:.2}),cn({dur:.4,vol:.3,freq:3e3,type:"highpass",delay:.2})},coin(){Nt({type:"square",f:988,dur:.07,vol:.12}),Nt({type:"square",f:1319,dur:.2,vol:.12,delay:.07})},gem(){[1319,1760,2093].forEach((i,t)=>Nt({type:"sine",f:i,dur:.18,vol:.12,delay:t*.05}))},star(){[784,1047,1319].forEach((i,t)=>Nt({type:"triangle",f:i,dur:.22,vol:.18,delay:t*.04}))},levelUp(){[523,659,784,1047,1319].forEach((i,t)=>Nt({type:"square",f:i,dur:.18,vol:.12,delay:t*.08}))},victory(){[[523,0],[659,.12],[784,.24],[1047,.36],[784,.52],[1047,.64]].forEach(([i,t])=>{Nt({type:"square",f:i,dur:.2,vol:.12,delay:t}),Nt({type:"triangle",f:i/2,dur:.25,vol:.14,delay:t})})},defeat(){[[392,0],[370,.25],[349,.5],[262,.8]].forEach(([i,t])=>Nt({type:"triangle",f:i,dur:.4,vol:.18,delay:t}))},turbo(){Nt({type:"sawtooth",f:200,f2:1600,dur:.6,vol:.2}),Nt({type:"square",f:400,f2:3200,dur:.6,vol:.06})},turboReady(){[880,1175,1568].forEach((i,t)=>Nt({type:"triangle",f:i,dur:.15,vol:.14,delay:t*.07}))},chestShake(){Nt({type:"square",f:180+Math.random()*60,dur:.06,vol:.1}),cn({dur:.06,vol:.15,freq:1500})},chestOpen(){yr.boom(),[523,784,1047,1568,2093].forEach((i,t)=>Nt({type:"sine",f:i,dur:.4,vol:.12,delay:.1+t*.07}))},legendary(){[523,659,784,1047,1319,1568,2093].forEach((i,t)=>Nt({type:"triangle",f:i,dur:.5,vol:.12,delay:t*.06}))},turn(){Nt({type:"triangle",f:660,f2:990,dur:.15,vol:.15})},error(){Nt({type:"square",f:200,f2:150,dur:.15,vol:.12})}};function W(i){var t;if(!(!Ks.sound||!Uu()||Jt.state!=="running"))try{(t=yr[i])==null||t.call(yr)}catch{}}let Ea=null,Sh=null,wh=null;const a_={menu:{bpm:96,root:60,prog:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]],lead:[0,4,7,9,7,4,2,4],wave:"triangle"},battle:{bpm:132,root:57,prog:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]],lead:[0,3,7,10,7,3,5,7],wave:"square"},boss:{bpm:144,root:52,prog:[[0,3,7],[1,5,8],[-2,2,5],[-1,3,6]],lead:[0,7,3,8,7,5,3,1],wave:"sawtooth"},arena:{bpm:138,root:59,prog:[[0,4,7],[-1,2,7],[-3,0,4],[-5,-1,2]],lead:[7,4,0,4,9,7,4,2],wave:"square"}},bo=i=>440*2**((i-69)/12);function ks(i){if(wh!==i){if(wh=i,!Jt){Ea=i;return}Fu(i)}}function Fu(i){Ea=null,clearInterval(Sh);const t=a_[i];if(!t)return;Pn.gain.setTargetAtTime(Ks.music?.22:0,Jt.currentTime,.5);const e=60/t.bpm/2;let n=0,s=Jt.currentTime+.1;const r=()=>{for(;s<Jt.currentTime+.4;){const a=Math.floor(n/8)%t.prog.length,o=t.prog[a],l=n%8,c=s-Jt.currentTime;if((l===0||l===4)&&Nt({type:"triangle",f:bo(t.root-24+o[0]),dur:e*3.5,vol:.35,delay:c,dest:Pn}),Nt({type:t.wave,f:bo(t.root+o[l%3]+(l>3?12:0)),dur:e*.8,vol:.07,delay:c,dest:Pn}),a%2===1&&l%2===0&&Nt({type:"sine",f:bo(t.root+12+t.lead[(l+a)%8]),dur:e*1.6,vol:.12,delay:c,dest:Pn}),i!=="menu"||l%2===1){const h=Jt.currentTime+c,u=Nu(),f=Jt.createBiquadFilter();f.type="highpass",f.frequency.value=7e3;const p=Jt.createGain();Ua(p,h,.002,l%4===2?.08:.04,.05),u.connect(f).connect(p).connect(Pn),u.start(h,Math.random()*.5),u.stop(h+.08)}i!=="menu"&&(l===0||l===4||i==="boss"&&l===6)&&Nt({type:"sine",f:120,f2:40,dur:.18,vol:.5,delay:c,dest:Pn}),n++,s+=e}};r(),Sh=setInterval(r,120)}const Ta=[{id:"common",name:"Gewöhnlich",color:"#9aa3a6",bonus:.08},{id:"rare",name:"Selten",color:"#4b8fb5",bonus:.18},{id:"epic",name:"Episch",color:"#8f6aa8",bonus:.32},{id:"legend",name:"Legendär",color:"#f0b83a",bonus:.5}],ku={borin:{weapon:["Schrotthammer","Stahlhammer","Donnerhammer","Funkenkern-Hammer"],armor:["Blechschild","Nietenschild","Bollwerk-Schild","Ewiger Wall"]},flint:{weapon:["Rostfäuste","Turbofäuste","Vulkanfäuste","Sonnenfäuste"],armor:["Leichtpanzer","Renn-Chassis","Glutpanzer","Phönix-Chassis"]},lyra:{weapon:["Lötkolben","Prismalinse","Sternlicht-Emitter","Aurora-Kern"],armor:["Isolierhülle","Keramikhülle","Nebelhülle","Engelsflügel"]},kipp:{weapon:["Knallfrosch","Schraubenbombe","Plasmagranate","Schwarzes Loch"],armor:["Arbeitsoverall","Werkstattpanzer","Tesla-Rüstung","Erfinder-Exoskelett"]},vex:{weapon:["Spuckrohr","Präzisionsgewehr","Schattengewehr","Kometenbüchse"],armor:["Tarnmantel","Ninja-Weste","Phantom-Mantel","Mitternachtsmantel"]}};let o_=Date.now()%1e5;function Ou(i,t,e){return{uid:`it${(o_++).toString(36)}${Math.floor(Math.random()*1e4).toString(36)}`,heroId:i,slot:t,rarity:e,name:ku[i][t][e],level:0}}function Eh(i){return Ta[i.rarity].bonus+i.level*.03}function zu(i){return Math.round((60+i.level*70)*(1+i.rarity*.6))}const Bu=5;function Hu(i){return ku[i.heroId][i.slot][i.rarity]}const js={wood:{name:"Holzkiste",cost:{coins:250},odds:[.7,.25,.05,0],items:1,coins:[40,90],color:"#b07a45"},gold:{name:"Goldkiste",cost:{gems:60},odds:[.1,.5,.32,.08],items:2,coins:[150,300],gems:[0,10],color:"#f2c14e"},legend:{name:"Funkenkiste",cost:{gems:180},odds:[0,.2,.55,.25],items:3,coins:[400,700],gems:[10,30],color:"#8f6aa8"}};function l_(i){let t=Math.random();for(let e=0;e<i.length;e++)if((t-=i[e])<=0)return e;return 0}const Ve={borin:{name:"Borin",role:"Beschützer",color:"#4f7cac",hp:165,atk:14,bio:"Ruhig und unerschütterlich. Borin steht immer vorne, wenn es gefährlich wird.",attack:{name:"Hammerschlag",icon:"hammer",desc:"Nahkampf, 100 % Schaden. 25 % Chance zu betäuben."},support:{name:"Schutzschild",icon:"shield",desc:"Schild für einen Verbündeten (30 % von Borins HP). Borin zieht 1 Runde lang alle Angriffe auf sich."},ult:{name:"Erdbeben",desc:"Springt hoch und zertrümmert den Boden: 120 % Schaden an allen Gegnern, alle betäubt."}},flint:{name:"Flint",role:"Angreifer",color:"#e24a2f",hp:105,atk:22,bio:"Impulsiv, mutig, manchmal komplett übermütig. Flint schlägt zuerst zu und denkt danach.",attack:{name:"Raketenfaust",icon:"fist",desc:"Dreifach-Kombo, insgesamt 130 % Schaden."},support:{name:"Kampfschrei",icon:"horn",desc:"Ein Verbündeter macht 2 Runden lang 40 % mehr Schaden."},ult:{name:"Meteor-Hagel",desc:"Raketen-Regen: 3 Salven auf alle Gegner, setzt sie in Brand."}},lyra:{name:"Lyra",role:"Heilerin",color:"#2fc9bf",hp:115,atk:13,bio:"Klug und ruhig. Lyra versteht die Gruppe besser als jeder andere und flickt alles wieder zusammen.",attack:{name:"Prismastrahl",icon:"prism",desc:"Fernkampf-Laser, 90 % Schaden."},support:{name:"Reparatur",icon:"wrench",desc:"Heilt einen Verbündeten um 200 % ihres Angriffs und entfernt Betäubung und Brand."},ult:{name:"Nano-Regen",desc:"Heilt alle Verbündeten um 40 % ihrer max. HP und gibt allen einen Schild."}},kipp:{name:"Kipp",role:"Ingenieur",color:"#f2b632",hp:120,atk:16,bio:"Grenzenlos neugierig. Manche seiner Erfindungen funktionieren. Manche explodieren.",attack:{name:"Schraubenbombe",icon:"bomb",desc:"Wurfbombe: 80 % Schaden am Ziel, 40 % an allen anderen Gegnern."},support:{name:"Stachelpanzer",icon:"spikes",desc:"Ein Verbündeter wirft 2 Runden lang 60 % des Nahkampfschadens zurück."},ult:{name:"Mega-Bombe",desc:"Eine riesige Bombe: 200 % Schaden an allen Gegnern."}},vex:{name:"Vex",role:"Scharfschützin",color:"#5b3fa0",hp:95,atk:21,bio:"Schnell, clever, frech. Vex trifft alles, was sie sehen kann, und sieht fast alles.",attack:{name:"Präzisionsschuss",icon:"target",desc:"120 % Schaden, 35 % Krit-Chance. Doppelter Schaden gegen markierte Ziele."},support:{name:"Nebelwand",icon:"fog",desc:"Ein Verbündeter weicht dem nächsten Angriff aus."},ult:{name:"Zielerfassung",desc:"Markiert alle Gegner (+35 % Schaden für 2 Runden) und feuert auf jeden einen Schuss."}}},Pi=["borin","flint","lyra","kipp","vex"];function Ql(i,t,e=[]){const n=Ve[i],s=1+.09*(t-1);let r=n.hp*s,a=n.atk*s;for(const o of e)o&&(o.slot==="weapon"?a*=1+Eh(o):r*=1+Eh(o));return{hp:Math.round(r),atk:Math.round(a)}}function Cr(i){return Math.round(40*i**1.25)}const Na=[{id:1,name:"Die Wollwiesen",bg:"meadow",color:"#7cc85a"},{id:2,name:"Der Finsterwald",bg:"forest",color:"#7a5bd6"},{id:3,name:"Die Schafsburg",bg:"fortress",color:"#e0583a"}],Re=i=>i.split("|").map(t=>t.split(",")),c_=[{name:"Wollfussel-Spur",pos:[17,63],waves:Re("wolle,wolle"),tut:"attack",before:[["borin","Der Funkenkern ist weg. Ohne ihn geht in Schrottstadt bald das Licht aus."],["flint","Und die Spur führt genau hierher. Lauter Wollfussel!"],["enemy","Mäh! Hier kommt keiner durch!"],["flint","Wetten doch?"]]},{name:"Zaungäste",pos:[24,72],waves:Re("wolle,wolle|wolle,schleuder"),tut:"support",before:[["borin","Flint, warte. Tipp mich an und dann dich: Ich gebe dir einen Schild."],["flint","Brauch ich nicht. ...Okay, vielleicht ein kleines bisschen."]]},{name:"Der Käfig",pos:[32,62],waves:Re("schleuder,wolle,schleuder"),before:[["flint","Da! Ein Käfig! Und da drin sitzt ... Lyra?!"],["enemy","Die Blechdame gehört uns! Mäh!"],["borin","Nicht mehr lange."]],after:[["lyra","Danke, ihr zwei! Ich habe gehört, wohin sie den Funkenkern bringen: zur Schafsburg."],["lyra","Ich komme mit. Irgendwer muss euch ja reparieren."]],unlock:"lyra"},{name:"Mühlenweg",pos:[36,50],waves:Re("wolle,bock|schleuder,schleuder,wolle"),before:[["flint","Lyra, flickst du mich auch, wenn ich mal übertreibe?"],["lyra","Wann übertreibst du denn nicht?"]]},{name:"Turbo!",pos:[30,38],waves:Re("bock,wolle,schleuder|wolle,wolle,wolle"),tut:"turbo",before:[["lyra","Wenn wir kämpfen, lädt sich unser Turbo-Kern auf."],["lyra","Ist er voll, tippt ihr ihn an und dann einen von uns: Spezialangriff!"]]},{name:"Windmühlen-Hügel",pos:[39,30],waves:Re("schleuder,bock,schleuder|bock,wolle")},{name:"Die Herde",pos:[47,37],waves:Re("wolle,wolle,wolle|bock,schleuder,bock"),before:[["borin","Das sind viele."],["flint","Das sind viele SCHAFE. Das ist was anderes."]]},{name:"Bock der Große",pos:[50,51],boss:!0,waves:Re("wolle,schleuder|boss_bock,wolle"),before:[["enemy","ICH BIN BOCK DER GROSSE! Niemand betritt meine Wiese!"],["flint",'Deine Wiese? Auf dem Schild steht "Gemeindeland Schrottstadt".'],["enemy","... MÄÄÄÄH!"]],after:[["kipp","Hey! Hey! Ich hab alles gesehen! Ich bin Kipp. Darf ich mit? Ich hab Bomben!"],["borin","..."],["borin","Willkommen, Kipp."]],unlock:"kipp"},{name:"Waldrand",pos:[56,63],waves:Re("zauber,wolle,wolle"),before:[["lyra","Der Finsterwald. So dunkel, dass sogar meine Sensoren Angst haben."],["kipp","Leuchtpilze! Darf ich einen mitnehmen? Nur einen?"]]},{name:"Knallfrösche",pos:[60,52],waves:Re("bombe,wolle,bombe|zauber,schleuder"),before:[["kipp","Die Lämmer da tragen Bomben! Endlich jemand, der mich versteht."],["borin","Erledigt sie, bevor sie bei uns ankommen."]]},{name:"Schatten im Nebel",pos:[57,41],waves:Re("ninja,wolle|zauber,bombe,wolle")},{name:"Ein Schuss aus dem Nichts",pos:[64,34],waves:Re("ninja,ninja|schleuder,zauber,bock"),before:[["flint","Wer hat da geschossen? Das war nicht ich!"],["vex","Ihr seid laut. Sehr laut. Aber ihr kämpft gegen die Schafe."],["vex","Also helfe ich euch. Ausnahmsweise."]],after:[["vex","Nicht schlecht für einen Haufen Schrott. Ich bleibe. Irgendwer muss ja zielen können."]],unlock:"vex"},{name:"Pilzkreis",pos:[70,45],waves:Re("bombe,bombe,zauber|ninja,bock,ninja")},{name:"Morwollas Garten",pos:[67,58],waves:Re("zauber,bock,zauber|bombe,ninja,bombe")},{name:"Die Hexenhütte",pos:[74,67],waves:Re("ninja,bock,schleuder|zauber,ninja,zauber"),before:[["vex","Da vorne wohnt Morwolla. Sie strickt aus allem, was sie fängt, Pullover."],["kipp","Auch aus Robotern?"],["vex","Vor allem aus Robotern."]]},{name:"Hexe Morwolla",pos:[79,57],boss:!0,waves:Re("ninja,zauber|boss_hexe,bombe"),before:[["enemy","Hihihi! Blecheimer in meinem Wald? Aus euch stricke ich Socken!"],["kipp","Kann man Roboter überhaupt stricken?"],["lyra","Ich will es nicht herausfinden."]],after:[["lyra","Morwolla ist weg. Der Weg zur Schafsburg ist frei."],["borin","Dann holen wir uns jetzt den Kern."]]},{name:"Am Fuß der Klippe",pos:[86,66],waves:Re("eis,bock,eis"),before:[["borin","Die Schafsburg. Irgendwo da oben ist der Funkenkern."],["flint","Und ganz viele Schafe, die ich umhauen darf."]]},{name:"Frostwache",pos:[92,58],waves:Re("eis,ninja,zauber|bock,bock")},{name:"Die Zugbrücke",pos:[86,50],waves:Re("bombe,eis,bombe|ninja,zauber,eis")},{name:"Wollkaserne",pos:[76,44],waves:Re("bock,eis,bock|ninja,ninja,zauber"),before:[["kipp","Hier lagern sie ihre ganze Wolle. Es riecht nach nassem Hund."],["vex","Nach nassem Schaf, Kipp."]]},{name:"Der Thronsaal-Gang",pos:[83,40],waves:Re("eis,zauber,eis|bombe,bock,bombe|ninja,eis")},{name:"Wachturm",pos:[91,36],waves:Re("bock,bock,zauber|eis,ninja,eis")},{name:"Letzte Verteidigung",pos:[86,27],waves:Re("ninja,eis,ninja|bock,zauber,bock|bombe,eis,bombe"),before:[["lyra","Ich spüre den Funkenkern. Er ist ganz nah."],["flint","Dann los, bevor mir die Schafe ausgehen!"]]},{name:"Baron Bockwolle",pos:[80,18],boss:!0,waves:Re("eis,bock|boss_baron,zauber"),before:[["enemy","Ihr wollt den Funkenkern? Er treibt meinen Mecha-Anzug an!"],["enemy","Mit seiner Kraft werde ich die ganze Welt ... EINWOLLEN!"],["flint","Einwollen ist kein Wort."],["enemy","AB HEUTE SCHON! MÄÄÄÄH!"]],after:[["borin","Der Funkenkern. Wir bringen ihn nach Hause."],["lyra","Schrottstadt wird wieder leuchten."],["flint","Und dann? Arena? Ich hab gehört, da kämpfen Roboter gegen Roboter!"],["vex","Endlich ein würdiger Gegner."]]}],bn=c_.map((i,t)=>{const e=t<8?1:t<16?2:3,n=1+Math.round(t*.55)+(i.boss?1:0);return{...i,index:t,id:`${e}-${t%8+1}`,chapter:e,bg:Na[e-1].bg,enemyLevel:n,mul:{hp:1+Math.min(t,12)*.025,atk:1.05+t*.05},coins:40+t*14+(i.boss?120:0),xp:40+t*12+(i.boss?80:0),gems:i.boss?30:5}}),Th=["borin","flint"],Vu="clanker2-save";function tc(){const i={v:2,name:"Clanker-Boss",coins:300,gems:60,heroes:{},items:[],stars:{},unlocked:0,team:[...Th],arena:{trophies:0,best:0,wins:0,losses:0,streak:0,claimed:[]},daily:{last:"",streak:0},chests:{wood:1,gold:0,legend:0},settings:{sound:!0,music:!0,timing:!0,speed:1},tower:{best:0,runs:0},missions:{day:"",list:[],bonus:!1},seen:{},stats:{battles:0,wins:0,sheep:0,perfect:0,maxCombo:0}};for(const t of Pi){i.heroes[t]={unlocked:Th.includes(t),level:1,xp:0,weapon:null,armor:null};for(const e of["weapon","armor"]){const n=Ou(t,e,0);i.items.push(n),i.heroes[t][e]=n.uid}}return i}let rt=tc();function h_(){try{const i=localStorage.getItem(Vu);if(i){const t=JSON.parse(i);if(t&&t.v===2){const e=tc();rt={...e,...t,arena:{...e.arena,...t.arena},settings:{...e.settings,...t.settings},chests:{...e.chests,...t.chests},tower:{...e.tower,...t.tower},missions:{...e.missions,...t.missions},stats:{...e.stats,...t.stats},seen:{...t.seen}};for(const n of Pi)rt.heroes[n]={...e.heroes[n],...rt.heroes[n]}}}}catch{}return rt}function Ue(){try{localStorage.setItem(Vu,JSON.stringify(rt))}catch{}Sl.forEach(i=>i())}function u_(){rt=tc(),Ue()}const Sl=new Set;function d_(i){return Sl.add(i),()=>Sl.delete(i)}function Os(i){return rt.items.find(t=>t.uid===i)||null}function Gu(i){const t=rt.heroes[i];return[Os(t.weapon),Os(t.armor)]}function ec(i){return Ql(i,rt.heroes[i].level,Gu(i))}function Wu(i){const t=ec(i);return Math.round(t.hp*.6+t.atk*6)}function nc(i=rt.team){return i.reduce((t,e)=>t+Wu(e),0)}function Ji(){return Pi.filter(i=>rt.heroes[i].unlocked)}function f_(i){if(rt.heroes[i].unlocked)return!1;rt.heroes[i].unlocked=!0,rt.team.length<3&&!rt.team.includes(i)&&rt.team.push(i);const t=Math.max(1,Math.round(Ji().filter(e=>e!==i).reduce((e,n)=>e+rt.heroes[n].level,0)/Math.max(1,Ji().length-1)));return rt.heroes[i].level=Math.max(1,t-1),!0}function ic(i,t){const e=rt.heroes[i],n=[];for(e.xp+=t;e.level<30&&e.xp>=Cr(e.level);)e.xp-=Cr(e.level),e.level++,n.push(e.level);return e.level>=30&&(e.xp=0),n}function p_(i,t){const e=Os(t);!e||e.heroId!==i||(rt.heroes[i][e.slot]=t,Ue())}function m_(i){const t=Os(i);if(!t||t.level>=Bu)return!1;const e=zu(t);return rt.coins<e?!1:(rt.coins-=e,t.level++,Ue(),!0)}function g_(i){const t=Os(i);if(!t)return 0;const e=rt.heroes[t.heroId];if(e.weapon===i||e.armor===i)return 0;const n=Math.round(25*(1+t.rarity*2)*(1+t.level*.5));return rt.items=rt.items.filter(s=>s.uid!==i),rt.coins+=n,Ue(),n}function v_(i){const t=js[i],e=[],n=Ji();for(let r=0;r<t.items;r++){const a=n[Math.floor(Math.random()*n.length)],o=Math.random()<.5?"weapon":"armor",l=Ou(a,o,l_(t.odds));rt.items.push(l);const c=Os(rt.heroes[a][o]),h=!c||l.rarity>c.rarity;h&&(rt.heroes[a][o]=l.uid),e.push({kind:"item",item:l,equipped:h})}const s=Math.round(t.coins[0]+Math.random()*(t.coins[1]-t.coins[0]));if(rt.coins+=s,e.push({kind:"coins",amount:s}),t.gems){const r=Math.round(t.gems[0]+Math.random()*(t.gems[1]-t.gems[0]));r>0&&(rt.gems+=r,e.push({kind:"gems",amount:r}))}return Ue(),e}function __(i){const t=js[i];return t.cost.coins&&rt.coins<t.cost.coins||t.cost.gems&&rt.gems<t.cost.gems?!1:(t.cost.coins&&(rt.coins-=t.cost.coins),t.cost.gems&&(rt.gems-=t.cost.gems),rt.chests[i]++,Ue(),!0)}function Sr(i){return rt.stars[i]||0}function x_(){return Object.values(rt.stars).reduce((i,t)=>i+t,0)}function M_(i,t){const e=!rt.stars[i];return rt.stars[i]=Math.max(rt.stars[i]||0,t),i+1>rt.unlocked&&i+1<bn.length&&(rt.unlocked=i+1),i+1>=bn.length&&(rt.unlocked=bn.length-1),e}function Ai(){const i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`}const $u=[{coins:150},{gems:15},{coins:300},{chest:"wood"},{gems:30},{coins:600},{chest:"gold"}];function wr(){return rt.daily.last!==Ai()}function b_(){if(!wr())return null;const i=new Date;i.setDate(i.getDate()-1);const t=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,e=rt.daily.last===t?rt.daily.streak:0,n=$u[e%7];return n.coins&&(rt.coins+=n.coins),n.gems&&(rt.gems+=n.gems),n.chest&&rt.chests[n.chest]++,rt.daily={last:Ai(),streak:e+1},Ue(),{reward:n,day:e%7}}function y_(){const i=new Date;i.setDate(i.getDate()-1);const t=`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;return rt.daily.last===Ai()?(rt.daily.streak-1)%7:rt.daily.last===t?rt.daily.streak%7:0}const zs={win:{icon:"trophy",text:i=>`Gewinne ${i} Kämpfe`,goal:3,reward:{coins:150}},sheep:{icon:"sheep",text:i=>`Besiege ${i} Schafe`,goal:15,reward:{coins:180}},perfect:{icon:"target",text:i=>`Lande ${i} perfekte Treffer`,goal:15,reward:{gems:12}},block:{icon:"shield",text:i=>`Blocke ${i} Angriffe perfekt`,goal:8,reward:{gems:12}},combo:{icon:"fire",text:i=>`Schaffe eine ${i}er-Kombo`,goal:10,reward:{coins:200},max:!0},ult:{icon:"bolt",text:i=>`Zünde ${i} Turbo-Angriffe`,goal:4,reward:{coins:150}},tower:{icon:"storm",text:i=>`Erreiche Welle ${i} im Schafsturm`,goal:5,reward:{gems:15},max:!0,from:2},arena:{icon:"swords",text:i=>`Gewinne ${i} Arena-Kämpfe`,goal:2,reward:{gems:15},from:3}};function Fa(){if(rt.missions.day!==Ai()){const t=Object.keys(zs).filter(n=>rt.unlocked>=(zs[n].from||0)),e=[];for(;e.length<3;)e.push({id:t.splice(Math.floor(Math.random()*t.length),1)[0],prog:0,claimed:!1});rt.missions={day:Ai(),list:e,bonus:!1}}return rt.missions}function ai(i,t=1){const e=Fa().list.find(s=>s.id===i);if(!e)return;const n=zs[i];e.prog=Math.min(n.goal,n.max?Math.max(e.prog,t):e.prog+t)}function sc(i){return i.prog>=zs[i.id].goal}function Ah(){return Fa().list.filter(i=>sc(i)&&!i.claimed).length}function S_(i){const t=Fa(),e=t.list[i];if(!e||e.claimed||!sc(e))return null;e.claimed=!0;const n=zs[e.id].reward;rt.coins+=n.coins||0,rt.gems+=n.gems||0;let s=!1;return!t.bonus&&t.list.every(r=>r.claimed)&&(t.bonus=s=!0,rt.chests.wood++),Ue(),{reward:n,bonus:s}}const cr=new A;function xn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;cr.copy(t),cr[n]=0,cr.normalize();const c=.5*a/(a+o),h=1-cr.angleTo(i)/l;return Math.sign(cr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class w_ extends as{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new A,v=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=xn(g,l,"z","y",r,n),f[d+1]=1-xn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),f[d+0]=1-xn(g,l,"z","y",r,n),f[d+1]=1-xn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),f[d+0]=1-xn(g,l,"x","z",r,t),f[d+1]=xn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-xn(g,l,"x","z",r,t),f[d+1]=1-xn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-xn(g,l,"x","y",r,t),f[d+1]=1-xn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),f[d+0]=xn(g,l,"x","y",r,t),f[d+1]=1-xn(g,l,"y","x",r,e);break}}}const yo=new Map;function Rt(i,t={}){const e=i+JSON.stringify(t);if(yo.has(e)&&!t.unique)return yo.get(e);const n=new xl({color:i,roughness:t.rough??.45,metalness:t.metal??.25,emissive:t.emissive??0,emissiveIntensity:t.ei??1,flatShading:!!t.flat,transparent:!!t.transparent,opacity:t.opacity??1});return t.unique||yo.set(e,n),n}function Ie(i,t=2.2){return new Nn({color:new kt(i).multiplyScalar(t),toneMapped:!1})}const So=new Map;function E_(i){if(So.has(i))return So.get(i);const t=new Nn({color:1774630,side:Ke});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed += normalize(normal) * ${i.toFixed(4)};`)},t.customProgramCacheKey=()=>"outline"+i,So.set(i,t),t}function Zs(i,t=.035){const e=new Zt(i.geometry,E_(t));return e.userData.isOutline=!0,e.raycast=()=>{},i.add(e),i}const wo=new Map;function Js(i,t){return wo.has(i)||wo.set(i,t()),wo.get(i)}function qt(i,t,e,n,s=.08,r=.03){const a=Js(`rb${i}|${t}|${e}|${s}`,()=>new w_(i,t,e,3,Math.min(s,i/2,t/2,e/2))),o=new Zt(a,n);return o.castShadow=!0,r&&Zs(o,r),o}function Ft(i,t,e=.03,n=20){const s=Js(`sp${i}|${n}`,()=>new Yl(i,n,Math.round(n*.75))),r=new Zt(s,t);return r.castShadow=!0,e&&Zs(r,e),r}function ge(i,t,e,n,s=.025,r=18){const a=Js(`cy${i}|${t}|${e}|${r}`,()=>new Xs(i,t,e,r)),o=new Zt(a,n);return o.castShadow=!0,s&&Zs(o,s),o}function dn(i,t,e,n=.025,s=18){const r=Js(`co${i}|${t}|${s}`,()=>new Ia(i,t,s)),a=new Zt(r,e);return a.castShadow=!0,n&&Zs(a,n),a}function Ri(i,t,e,n=Math.PI*2,s=.02){const r=Js(`to${i}|${t}|${n}`,()=>new Kl(i,t,10,24,n)),a=new Zt(r,e);return a.castShadow=!0,s&&Zs(a,s),a}function Xu(i,t,e,n=.025){const s=Js(`ca${i}|${t}`,()=>new Wl(i,t,6,14)),r=new Zt(s,e);return r.castShadow=!0,n&&Zs(r,n),r}function k(i,t=0,e=0,n=0){return i.position.set(t,e,n),i}function Vt(i,t=0,e=0,n=0){return i.rotation.set(t,e,n),i}function ke(i,t=1,e=t,n=t){return i.scale.set(t,e,n),i}let Eo;function T_(i=.8){if(!Eo){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),s=n.createRadialGradient(64,64,4,64,64,62);s.addColorStop(0,"rgba(0,0,0,0.55)"),s.addColorStop(.6,"rgba(0,0,0,0.25)"),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,128,128),Eo=new Eu(e)}const t=new Zt(new Ws(i*2,i*2),new Nn({map:Eo,transparent:!0,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.position.y=.01,t.renderOrder=-1,t}function A_(i){const t=[];i.traverse(n=>{var s;n.isMesh&&!n.userData.isOutline&&((s=n.material)!=null&&s.isMeshStandardMaterial)&&t.push(n)});const e=new Map;for(const n of t){if(!e.has(n.material)){const s=n.material.clone();e.set(n.material,s)}n.material=e.get(n.material)}return[...e.values()]}const Vn=2830138,R_=9081763;function Fr(){const i=new It,t=new It;return i.add(t),{root:i,hips:t}}function Li(i,t,e,n){const s=new It,r=k(qt(t,i,t,Rt(e),.06),0,-i/2,0),a=k(qt(t*1.35,t*.55,t*1.7,Rt(n),.07),0,-i-t*.15,t*.25);return s.add(r,a),s}function Pr(i,t){const e=new It,n=Ft(i,Ie(t,2.6),.018,14);return e.add(n),e}function C_(){const{root:i,hips:t}=Fr(),e=Rt(5209260,{metal:.45,rough:.35}),n=Rt(14267466,{metal:.6,rough:.3}),s=Rt(Vn,{metal:.3});t.position.y=.72;const r=k(Li(.5,.36,Vn,3956616),-.38,.05,0),a=k(Li(.5,.36,Vn,3956616),.38,.05,0);t.add(r,a);const o=new It;o.position.y=.2,t.add(o);const l=k(qt(1.45,1.05,1,e,.22,.04),0,.55,0),c=k(qt(1.15,.35,.85,s,.12),0,.02,0),h=k(qt(.8,.5,.12,n,.08),0,.6,.5),u=k(Ft(.13,Ie(7333887,3)),0,.6,.58);o.add(l,c,h,u);const f=new It;f.position.set(0,1.12,.05),o.add(f);const p=k(qt(.7,.5,.62,e,.18),0,.22,0),g=k(qt(.56,.14,.1,Ie(7333887,2.8),.05,.015),0,.24,.31),v=k(qt(.12,.22,.5,n,.05),0,.52,-.02);f.add(p,g,v);const m=new It;m.position.set(.88,.85,0),o.add(m),m.add(k(Ft(.3,n),0,0,0)),m.add(k(qt(.32,.6,.32,s,.08),0,-.4,0));const d=new It;d.position.set(0,-.78,0),d.add(k(Vt(ge(.07,.07,.7,s),Math.PI/2,0,0),0,0,.25)),d.add(k(Vt(ge(.3,.3,.62,e,.03),0,0,Math.PI/2),0,0,.62)),d.add(k(Vt(ge(.32,.32,.1,n,.02),0,0,Math.PI/2),.31,0,.62)),d.add(k(Vt(ge(.32,.32,.1,n,.02),0,0,Math.PI/2),-.31,0,.62)),m.add(d);const _=new It;_.position.set(-.88,.85,0),o.add(_),_.add(k(Ft(.3,n),0,0,0)),_.add(k(qt(.32,.6,.32,s,.08),0,-.4,0));const b=k(qt(.16,1,.85,e,.1,.035),-.2,-.55,.15);return b.add(k(qt(.05,.5,.42,n,.04,0),-.08,0,0)),_.add(b),{root:i,hips:t,torso:o,head:f,armL:_,armR:m,legL:r,legR:a,weapon:d,scale:1,height:2.15,color:"#4f7cac"}}function P_(){const{root:i,hips:t}=Fr(),e=Rt(14830127,{metal:.35,rough:.32}),n=Rt(16761405,{metal:.4,rough:.35}),s=Rt(Vn);t.position.y=.78;const r=k(Li(.55,.22,Vn,12072992),-.22,0,0),a=k(Li(.55,.22,Vn,12072992),.22,0,0);t.add(r,a);const o=new It;o.position.y=.15,t.add(o),o.add(k(qt(.9,.75,.66,e,.2,.035),0,.42,0)),o.add(k(qt(.6,.18,.5,s,.06),0,.02,0)),o.add(k(Vt(qt(.5,.12,.08,n,.04),0,0,.5),0,.5,.34)),o.add(k(Vt(qt(.5,.12,.08,n,.04),0,0,-.5),0,.5,.34));const l=new It;l.position.set(0,.45,-.38),l.add(k(Vt(ge(.12,.15,.45,s),.2,0,0),-.18,0,0)),l.add(k(Vt(ge(.12,.15,.45,s),.2,0,0),.18,0,0));const c=Ie(16747050,2.4),h=k(Vt(dn(.1,.35,c,0),Math.PI,0,0),-.18,-.38,-.04),u=k(Vt(dn(.1,.35,c,0),Math.PI,0,0),.18,-.38,-.04);l.add(h,u),o.add(l);const f=new It;f.position.set(0,.86,.02),o.add(f),f.add(k(qt(.62,.5,.56,e,.2),0,.2,0)),f.add(k(qt(.5,.16,.08,s,.05,.012),0,.2,.28)),f.add(k(ke(Pr(.065,16773754),1,1,.6),-.12,.21,.32)),f.add(k(ke(Pr(.065,16773754),1,1,.6),.12,.21,.32));for(let m=0;m<3;m++)f.add(k(Vt(dn(.09,.32-m*.05,n,.015),-.4,0,0),0,.5-m*.03,.12-m*.16));function p(m){const d=new It;d.position.set(m*.58,.62,0),d.add(k(Ft(.16,n),0,0,0)),d.add(k(qt(.18,.4,.18,s,.06),0,-.25,0));const _=new It;return _.position.set(0,-.58,.05),_.add(Ft(.25,e,.03)),_.add(k(Vt(ge(.2,.2,.14,n,.02),Math.PI/2,0,0),0,0,.18)),d.add(_),d.userData.fist=_,d}const g=p(-1),v=p(1);return o.add(g,v),{root:i,hips:t,torso:o,head:f,armL:g,armR:v,legL:r,legR:a,flames:[h,u],weapon:v.userData.fist,height:1.85,color:"#e24a2f"}}function L_(){const{root:i,hips:t}=Fr(),e=Rt(15660279,{metal:.2,rough:.25}),n=Rt(3131839,{metal:.35,rough:.3}),s=Rt(Vn);t.position.y=.95;const r=k(Vt(Ri(.36,.07,Ie(6289126,2.2),Math.PI*2,0),Math.PI/2,0,0),0,-.48,0),a=k(dn(.24,.3,n,.02),0,-.36,0);a.rotation.x=Math.PI,t.add(r,a);const o=new It;t.add(o),o.add(ke(k(Ft(.48,e,.035,24),0,.18,0),1,1.12,.95)),o.add(k(Vt(Ri(.47,.05,n,Math.PI*2,.012),Math.PI/2,0,0),0,.12,0)),o.add(k(Ft(.11,Ie(6289126,3)),0,.3,.44));const l=new It;l.position.set(0,.82,0),o.add(l),l.add(ke(Ft(.34,e,.03,22),1.1,.95,1)),l.add(k(ke(Ft(.25,s,0,18),1.2,.75,.6),0,0,.22)),l.add(k(ke(Pr(.075,7340016),1,1.2,.5),-.1,.02,.36)),l.add(k(ke(Pr(.075,7340016),1,1.2,.5),.1,.02,.36)),l.add(k(ge(.02,.02,.35,s,.01),0,.45,0));const c=k(Ft(.07,Ie(16743129,3)),0,.65,0);l.add(c);function h(g){const v=new It;return v.position.set(g*.5,.42,0),v.add(Ft(.12,n)),v.add(k(Xu(.09,.32,e),0,-.25,0)),v.add(k(Ft(.12,n),0,-.5,0)),v}const u=h(-1),f=h(1);o.add(u,f);const p=k(Ft(.07,Ie(6289126,3)),0,-.6,.02);return f.add(p),{root:i,hips:t,torso:o,head:l,armL:u,armR:f,legL:null,legR:null,hover:!0,ring:r,orb:c,weapon:p,height:1.95,color:"#2fc9bf"}}function D_(){const{root:i,hips:t}=Fr(),e=Rt(15906354,{metal:.3,rough:.4}),n=Rt(8014634,{metal:.1,rough:.7}),s=Rt(Vn),r=Rt(R_,{metal:.8,rough:.25});t.position.y=.5;const a=k(Li(.32,.24,Vn,13208348),-.26,.05,0),o=k(Li(.32,.24,Vn,13208348),.26,.05,0);t.add(a,o);const l=new It;l.position.y=.1,t.add(l),l.add(k(qt(.95,.72,.75,e,.16,.035),0,.36,0)),l.add(k(qt(.7,.14,.08,n,.04),0,.12,.4));const c=k(qt(.7,.62,.38,n,.1),0,.42,-.5);c.add(k(ge(.08,.1,.45,s),.2,.45,0)),c.add(k(Vt(Ri(.13,.04,r),0,Math.PI/2,0),-.2,.1,-.2)),l.add(c);const h=new It;h.position.set(0,.75,.05),l.add(h),h.add(k(qt(.85,.55,.6,e,.2),0,.22,0));for(const m of[-1,1]){const d=k(Vt(ge(.17,.17,.16,r,.02),Math.PI/2,0,0),m*.19,.27,.32);d.add(k(Vt(ge(.12,.12,.02,Ie(9433343,2.4),0),0,0,0),0,.09,0)),h.add(d)}h.add(k(qt(.85,.06,.06,n,.02,0),0,.27,0)),h.add(k(Vt(ge(.02,.02,.3,s,.01),0,0,.3),-.25,.6,0)),h.add(k(Ft(.05,Ie(16734810,3)),-.3,.76,0));function u(m){const d=new It;return d.position.set(m*.58,.55,0),d.add(Ft(.13,r)),d.add(k(qt(.16,.42,.16,s,.05),0,-.25,0)),d.add(k(Ft(.15,e),0,-.5,0)),d}const f=u(-1),p=u(1);l.add(f,p);const g=new It;g.position.set(0,-.55,.1),g.add(k(Vt(qt(.1,.65,.08,r,.03),.4,0,0),0,.05,.18));const v=k(Vt(Ri(.12,.05,r,Math.PI*1.4),.4,0,.9),0,.33,.32);return g.add(v),p.add(g),{root:i,hips:t,torso:l,head:h,armL:f,armR:p,legL:a,legR:o,weapon:g,chimney:c,height:1.6,color:"#f2b632"}}function I_(){const{root:i,hips:t}=Fr(),e=Rt(5980064,{metal:.4,rough:.3}),n=Rt(1907241,{metal:.5,rough:.35}),s=Rt(16732067,{metal:.2,rough:.4});t.position.y=.92;const r=k(Li(.66,.18,1907241,5980064),-.17,0,0),a=k(Li(.66,.18,1907241,5980064),.17,0,0);t.add(r,a);const o=new It;o.position.y=.12,t.add(o),o.add(k(ke(qt(.7,.8,.5,e,.18,.03),1,1,1),0,.4,0)),o.add(k(qt(.48,.2,.42,n,.06),0,0,0));const l=k(Vt(Ri(.3,.09,s,Math.PI*2,.02),Math.PI/2,0,0),0,.8,0),c=k(Vt(qt(.18,.55,.06,s,.04),.3,0,.2),.12,.6,-.33);o.add(l,c);const h=new It;h.position.set(0,.95,0),o.add(h),h.add(ke(k(Ft(.3,e,.03,22),0,.18,0),1,.9,1)),h.add(k(ke(Ft(.2,n,0,16),1.2,.8,.7),0,.18,.18));const u=k(ke(Pr(.1,16732067),1,1,.5),0,.19,.31);h.add(u),h.add(k(Vt(dn(.06,.38,n,.015),0,0,.5),-.2,.5,-.05)),h.add(k(Vt(dn(.06,.38,n,.015),0,0,-.5),.2,.5,-.05));function f(d){const _=new It;return _.position.set(d*.43,.62,0),_.add(Ft(.11,n)),_.add(k(Xu(.075,.38,e),0,-.28,0)),_.add(k(Ft(.1,n),0,-.56,0)),_}const p=f(-1),g=f(1);o.add(p,g);const v=new It;v.position.set(-.1,-.56,.18),v.add(k(Vt(qt(.1,.12,1.2,n,.03),0,0,0),0,0,.25)),v.add(k(Vt(ge(.035,.035,.5,n,.012),Math.PI/2,0,0),0,.02,1.05)),v.add(k(Vt(ge(.06,.06,.28,e,.012),Math.PI/2,0,0),0,.12,.35));const m=k(Ft(.04,Ie(16732067,3),0),0,.02,1.32);return v.add(m),g.add(v),{root:i,hips:t,torso:o,head:h,armL:p,armR:g,legL:r,legR:a,weapon:m,rifle:v,height:2.1,color:"#5b3fa0"}}const U_={borin:C_,flint:P_,lyra:L_,kipp:D_,vex:I_};function Lr(i){const t=U_[i]();return t.kind="robot",t.id=i,t}function N_(i,t=1,e=.8,n=1.2,s=.32){const r=new It,a=Rt(i,{rough:1,metal:0}),o=Rt(new kt(i).multiplyScalar(.86).getHex(),{rough:1,metal:0});r.add(ke(Ft(.5,a,.035,18),t*.95,e*1.05,n*.9));const l=16;for(let c=0;c<l;c++){const h=c/l*Math.PI*2,u=(c%2?.35:-.15)+Math.sin(c*2.3)*.25,f=Math.cos(h)*.5*t*Math.cos(u),p=Math.sin(h)*.55*n*Math.cos(u),g=Math.sin(u)*.45*e+.05,v=s*(.8+c*37%10/25);r.add(k(Ft(v,c%3?a:o,.03,12),f,g,p))}for(let c=0;c<5;c++)r.add(k(Ft(s*.95,a,.03,12),(c-2)*.18*t,e*.42,(c%2?.15:-.15)*n));return r}function Rh(i,t=.35){const e=new It;e.add(ke(Ft(i,Rt(16777215,{rough:.3,metal:0}),.012,14),1,1.15,.7));const n=k(Ft(i*.5,Rt(1118481,{rough:.2,metal:0}),0,10),0,-i*.1,i*.55);e.add(n),e.add(k(Ft(i*.16,Rt(16777215,{emissive:16777215,ei:.6}),0,8),i*.18,i*.1,i*.95));const s=k(Vt(qt(i*2.1,i*.45,i*.4,Rt(1774630),.02,0),0,0,t),0,i*1.15,i*.3);return e.add(s),e.userData.brow=s,e}const Ch={wolle:{wool:15130578,face:388e4},schleuder:{wool:15852484,face:4864563,acc:"sling"},bock:{wool:14209734,face:3025459,acc:"helmet",size:1.12},zauber:{wool:12032998,face:3812693,acc:"wizard"},bombe:{wool:16769762,face:5978682,acc:"bomb",size:.82},ninja:{wool:2894389,face:1381147,acc:"ninja"},eis:{wool:13628415,face:3099227,acc:"crystal"},gold:{wool:16761390,face:7029522,acc:"crown",size:.95},boss_bock:{wool:15327698,face:2762032,acc:"horns_big",size:1.75},boss_hexe:{wool:9134038,face:2826052,acc:"witch",size:1.6},boss_baron:{wool:16774876,face:2762032,acc:"mecha",size:1.45}};function Dr(i){const t=Ch[i]||Ch.wolle,e=new It,n=new It;e.add(n);const s=t.size||1,r=Rt(t.face,{rough:.7,metal:.05});let a=.42,o=null;if(t.acc==="mecha"){a=.95;const d=Rt(9081763,{metal:.8,rough:.25}),_=Rt(14263361,{metal:.7,rough:.3}),b=k(qt(1.4,.35,1.3,d,.12),0,.82,0);b.add(k(Ft(.14,Ie(16726843,3)),0,0,.66)),e.add(b),o=[];for(const[x,D]of[[-.55,.45],[.55,.45],[-.55,-.45],[.55,-.45]]){const T=new It;T.position.set(x,.75,D),T.add(k(ge(.11,.13,.62,d),0,-.32,0)),T.add(k(qt(.32,.12,.4,_,.05),0,-.68,.05)),T.add(Ft(.14,_)),e.add(T),o.push(T)}n.userData.mechaBase=b}n.position.y=a;const l=N_(t.wool);l.position.y=.38,n.add(l);const c=[];if(!o)for(const[d,_]of[[-.25,.32],[.25,.32],[-.25,-.32],[.25,-.32]]){const b=new It;b.position.set(d,.05,_),b.add(k(ge(.07,.06,.42,r,.02),0,-.2,0)),b.add(k(ge(.085,.085,.08,Rt(1774630),0),0,-.4,.01)),n.add(b),c.push(b)}const h=new It;h.position.set(0,.72,.78),n.add(h);const u=Rt(t.face,{rough:.6,metal:.05});h.add(ke(Ft(.3,u,.03,18),.95,1,1.15)),h.add(k(ke(Ft(.2,u,.025,14),1.05,.8,1),0,-.1,.22)),h.add(k(Ft(.035,Rt(1118481),0,8),-.07,-.05,.42)),h.add(k(Ft(.035,Rt(1118481),0,8),.07,-.05,.42));const f=[k(Rh(.105),-.13,.1,.22),k(Rh(.105,-.35),.13,.1,.22)];f[0].children[3].rotation.z=-.35,f[1].children[3].rotation.z=.35,h.add(...f);const p=k(Vt(ke(Ft(.12,u,.02,10),1.6,.55,.8),0,0,.5),-.33,.06,-.02),g=k(Vt(ke(Ft(.12,u,.02,10),1.6,.55,.8),0,0,-.5),.33,.06,-.02);h.add(p,g);const v=Rt(t.wool,{rough:.95,metal:0});h.add(k(Ft(.16,v,.025,12),0,.27,-.02)),h.add(k(Ft(.12,v,.025,12),-.12,.24,.05)),h.add(k(Ft(.12,v,.025,12),.12,.24,.05));const m={};switch(t.acc){case"helmet":{const d=Rt(9081763,{metal:.85,rough:.25});h.add(k(ke(Ft(.33,d,.03,18),1,.7,1.05),0,.17,-.02));for(const _ of[-1,1]){const b=k(Vt(Ri(.16,.06,Rt(13218442,{rough:.6,metal:.05}),Math.PI*1.5),0,_*Math.PI/2,0),_*.34,.08,-.05);h.add(b)}break}case"crown":{const d=Rt(16769658,{metal:.9,rough:.15,emissive:9067008,ei:.5});h.add(k(ge(.2,.18,.1,d,.015),0,.42,0));for(let _=0;_<5;_++)h.add(k(dn(.055,.17,d,.012),Math.cos(_*1.256)*.16,.53,Math.sin(_*1.256)*.16));break}case"horns_big":{const d=Rt(11569754,{rough:.55,metal:.05});for(const _ of[-1,1]){const b=k(Vt(Ri(.22,.09,d,Math.PI*1.6),0,_*Math.PI/2,.4),_*.36,.12,-.08);h.add(b)}h.add(k(dn(.16,.22,Rt(16765501,{metal:.8,rough:.2})),0,.42,0));for(let _=0;_<5;_++)h.add(k(dn(.05,.14,Rt(16765501,{metal:.8,rough:.2}),.01),Math.cos(_*1.256)*.14,.42,Math.sin(_*1.256)*.14));break}case"wizard":case"witch":{const d=Rt(t.acc==="witch"?2826052:4927370,{rough:.6,metal:.05}),_=k(ge(.42,.42,.04,d,.015,24),0,.3,0),b=k(Vt(dn(.26,.62,d,.02),-.2,0,.15),0,.6,-.05);h.add(_,b),h.add(k(Ft(.06,Ie(16769126,2.5),0),.08,.92,-.12));const x=new It;x.position.set(.55,.1,.35),x.add(k(ge(.03,.03,1.1,Rt(7031339,{rough:.8,metal:0}),.012),0,.2,0));const D=k(Ft(.11,Ie(t.acc==="witch"?9305946:13855743,2.6),0),0,.8,0);x.add(D),n.add(x),m.staff=x,m.gem=D;break}case"bomb":{const d=k(Ft(.28,Rt(2236968,{metal:.6,rough:.3}),.03),0,.95,-.1);d.add(k(ge(.025,.025,.2,Rt(9071162),0),0,.33,0));const _=k(Ft(.06,Ie(16757290,3.5),0),0,.45,0);d.add(_),n.add(d),m.spark=_;break}case"ninja":{h.add(k(ke(Ri(.29,.05,Rt(14169150,{rough:.6,metal:0}),Math.PI*2,.012),1,1,1.05),0,.12,.02).rotateX(Math.PI/2-.15));const d=Rt(14169150,{rough:.6,metal:0});h.add(k(Vt(qt(.08,.32,.03,d,.02,.01),.5,0,.4),.06,.02,-.3));const _=new It;_.position.set(-.45,.4,-.1),_.add(Vt(qt(.05,.9,.1,Rt(14673648,{metal:.9,rough:.15}),.02),.2,0,.6)),n.add(_);break}case"sling":{const d=new It;d.position.set(.5,.35,.45);const _=Rt(9067051,{rough:.8,metal:0});d.add(k(ge(.035,.035,.4,_,.012),0,0,0)),d.add(k(Vt(ge(.03,.03,.25,_,.012),0,0,.6),-.07,.27,0)),d.add(k(Vt(ge(.03,.03,.25,_,.012),0,0,-.6),.07,.27,0)),n.add(d),h.add(k(Vt(ge(.3,.32,.1,Rt(7049018,{rough:.8,metal:0}),.015),.1,0,0),0,.27,0));break}case"crystal":{const d=Ie(10479871,1.6);for(let _=0;_<4;_++)n.add(k(Vt(dn(.08,.38,d,.015),(_-1.5)*.3,0,(_-1.5)*.25),(_-1.5)*.18,.95,-.1));break}case"mecha":{h.add(k(dn(.16,.22,Rt(16765501,{metal:.8,rough:.2})),0,.42,0)),h.add(k(qt(.3,.12,.05,Ie(16726843,2.6),.03,.01),.12,.1,.36));const d=new It;d.position.set(.7,.55,.1),d.add(k(Vt(ge(.12,.16,.8,Rt(5595246,{metal:.8,rough:.3})),Math.PI/2,0,0),0,0,.3)),d.add(k(Ft(.09,Ie(16726843,3),0),0,0,.72)),n.add(d),m.cannon=d;break}}return e.scale.setScalar(s),{root:e,hips:n,head:h,body:l,legs:c,mechaLegs:o,eyes:f,ears:[p,g],torso:l,armL:null,armR:null,legL:null,legR:null,kind:"sheep",id:i,extra:m,height:(a+1.25)*s,weapon:m.gem||m.cannon||h,color:"#"+new kt(t.wool).getHexString()}}const qu=new Map;function F_(i,t=[]){var c;const n=document.createElement("canvas");n.width=n.height=192;let s;try{s=new wu({canvas:n,antialias:!0,alpha:!0,preserveDrawingBuffer:!0})}catch{return}s.outputColorSpace=qe,s.toneMapping=Ra,s.setSize(192,192,!1);const r=new Sa(s),a=r.fromScene(new Du,.04).texture,o=new rn(28,1,.1,50),l=(h,u,f,p,g)=>{const v=new Bl;v.environment=a,v.environmentIntensity=.5,v.add(new Pu(16777215,5588070,1.3));const m=new wa(16777215,2.4);m.position.set(-3,5,6),v.add(m);const d=new wa(12576511,1.6);d.position.set(3,3,-4),v.add(d),u.root.rotation.y=f,v.add(u.root);const b=new Gs().setFromObject(u.root).max.y+p*g,x=p/2/Math.tan(xa.degToRad(14));o.position.set(0,b,x),o.lookAt(0,b,0),s.setClearColor(0,0),s.render(v,o),qu.set(h,n.toDataURL("image/png"))};for(const h of i){const u=Lr(h);l(h,u,.45,u.height*.85,-.47)}for(const h of t){const u=Dr(h);l("sheep:"+h,u,-.6,u.height*1.15,-.49)}r.dispose(),s.dispose(),(c=s.forceContextLoss)==null||c.call(s)}function ts(i){return qu.get(i)||""}const es={wolle:{name:"Wollknäuel",hp:58,atk:11,ai:"melee",desc:"Rammt mit dem Kopf. Mehr Wolle als Verstand."},schleuder:{name:"Schleuderschaf",hp:46,atk:12,ai:"ranged",desc:"Schießt Steine aus sicherer Entfernung."},bock:{name:"Panzerbock",hp:105,atk:10,ai:"charge",armor:.25,desc:"Gepanzert. Nimmt 25 % weniger Schaden."},zauber:{name:"Zauberschaf",hp:52,atk:10,ai:"healer",desc:"Heilt andere Schafe oder verflucht Roboter."},bombe:{name:"Bomben-Lamm",hp:34,atk:26,ai:"bomber",desc:"Läuft los und explodiert. Schnell besiegen!"},ninja:{name:"Schattenschaf",hp:50,atk:15,ai:"assassin",crit:.3,desc:"Greift immer den schwächsten Roboter an."},eis:{name:"Frostschaf",hp:66,atk:11,ai:"freezer",desc:"Eisstrahl mit 35 % Chance zu betäuben."},gold:{name:"Goldschaf",hp:50,atk:8,ai:"runner",desc:"Voller Münzen! Haut nach einer Runde ab, also schnell sein."},boss_bock:{name:"Bock der Große",hp:430,atk:16,ai:"boss_bock",boss:!0,armor:.15,desc:"Der stärkste Bock der Wiesen. Stampft den Boden kaputt."},boss_hexe:{name:"Hexe Morwolla",hp:480,atk:15,ai:"boss_hexe",boss:!0,desc:"Verflucht ganze Trupps und ruft Lämmer zur Hilfe."},boss_baron:{name:"Baron Bockwolle",hp:640,atk:17,ai:"boss_baron",boss:!0,armor:.2,desc:"Herrscher der Schafsburg, in seinem Mecha-Anzug."}};function k_(i,t,e=null){const n=es[i],s=1+.11*(t-1);return{hp:Math.round(n.hp*s*((e==null?void 0:e.hp)??1)),atk:Math.round(n.atk*s*((e==null?void 0:e.atk)??1))}}let Ir=null;function To(i){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");if(i==="star"){e.translate(32,32),e.fillStyle="#fff",e.beginPath();for(let s=0;s<10;s++){const r=s%2?11:30,a=s/10*Math.PI*2-Math.PI/2;e.lineTo(Math.cos(a)*r,Math.sin(a)*r)}e.fill()}else{const s=e.createRadialGradient(32,32,0,32,32,32);i==="puff"?(s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.55,"rgba(255,255,255,0.9)"),s.addColorStop(1,"rgba(255,255,255,0)")):(s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.25,"rgba(255,255,255,0.8)"),s.addColorStop(1,"rgba(255,255,255,0)")),e.fillStyle=s,e.fillRect(0,0,64,64)}const n=new Eu(t);return n.colorSpace=qe,n}class Ao{constructor(t,e,n){this.max=t,this.geo=new Ze,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),this.geo.setAttribute("position",new fn(this.pos,3)),this.geo.setAttribute("color",new fn(this.col,4)),this.geo.setAttribute("size",new fn(this.size,1)),this.mat=new Ye({uniforms:{map:{value:e},scale:{value:400}},vertexShader:`
        attribute float size; attribute vec4 color; varying vec4 vColor; uniform float scale;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * scale / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform sampler2D map; varying vec4 vColor;
        void main() {
          vec4 t = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(vColor.rgb, vColor.a * t.a);
          if (gl_FragColor.a < 0.01) discard;
        }`,transparent:!0,depthWrite:!1,blending:n?Cs:Zi,toneMapped:!1}),this.points=new gv(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=10,this.list=[]}spawn(t){this.list.length>=this.max&&this.list.shift(),this.list.push(t)}update(t){const e=this.list;for(let n=e.length-1;n>=0;n--){const s=e[n];if(s.age+=t,s.age>=s.life){e.splice(n,1);continue}s.vy-=s.grav*t;const r=Math.max(0,1-s.drag*t);s.vx*=r,s.vy*=r,s.vz*=r,s.x+=s.vx*t,s.y+=s.vy*t,s.z+=s.vz*t,s.floor&&s.y<.05&&(s.y=.05,s.vy*=-.4,s.vx*=.7)}for(let n=0;n<this.max;n++){const s=e[n];if(!s){this.size[n]=0,this.col[n*4+3]=0;continue}const r=s.age/s.life;this.pos[n*3]=s.x,this.pos[n*3+1]=s.y,this.pos[n*3+2]=s.z,this.col[n*4]=s.r,this.col[n*4+1]=s.g,this.col[n*4+2]=s.b,this.col[n*4+3]=s.a*(r<.15?r/.15:1-Math.max(0,(r-s.fadeStart)/(1-s.fadeStart))),this.size[n]=s.size*(1+(s.grow||0)*r)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0}}const Mn={};function O_(i){Ir=i,Mn.glow||(Mn.glow=new Ao(700,To("glow"),!0),Mn.puff=new Ao(400,To("puff"),!1),Mn.star=new Ao(200,To("star"),!0),bt.onFrame.add(t=>{for(const e in Mn)Mn[e].update(t);W_(t)}));for(const t in Mn)Mn[t].points.removeFromParent(),Ir.add(Mn[t].points)}function z_(i){for(const t in Mn)Mn[t].mat.uniforms.scale.value=i}const ua=new kt;function mn(i,t){ua.set(t.color??16777215);const e=t.intensity??1;Mn[i].spawn({x:t.x,y:t.y,z:t.z??0,vx:t.vx??0,vy:t.vy??0,vz:t.vz??0,grav:t.grav??0,drag:t.drag??1.5,r:ua.r*e,g:ua.g*e,b:ua.b*e,a:t.alpha??1,size:t.size??.3,grow:t.grow??0,life:t.life??.6,age:0,fadeStart:t.fadeStart??.4,floor:t.floor})}function Gn(i,t=16765562,e=18,n=6){for(let s=0;s<e;s++){const r=Math.random()*Math.PI*2,a=_t(-.3,1.2),o=_t(.4,1)*n;mn("glow",{x:i.x,y:i.y,z:i.z,vx:Math.cos(r)*Math.cos(a)*o,vy:Math.sin(a)*o+2,vz:Math.sin(r)*Math.cos(a)*o*.6,grav:14,drag:1.2,color:t,intensity:2.2,size:_t(.12,.25),life:_t(.3,.7),floor:!0})}}function yi(i,t=16777215,e=2.2){mn("glow",{x:i.x,y:i.y,z:i.z+.2,color:t,intensity:2.5,size:e,grow:.8,life:.22,fadeStart:.1})}function Yu(i,t=16777215,e=14,n=3.5){for(let s=0;s<e;s++){const r=Math.random()*Math.PI*2,a=_t(.3,1)*n;mn("puff",{x:i.x+_t(-.2,.2),y:i.y+_t(-.2,.3),z:i.z,vx:Math.cos(r)*a,vy:_t(.5,3),vz:Math.sin(r)*a*.5,grav:3,drag:3,color:t,size:_t(.35,.7),grow:.6,life:_t(.6,1.1),fadeStart:.5})}}function zn(i,t=5591130,e=10,n=1.5,s=.6){for(let r=0;r<e;r++)mn("puff",{x:i.x+_t(-.3,.3),y:i.y+_t(-.1,.3),z:i.z+_t(-.2,.2),vx:_t(-1,1)*n,vy:_t(.6,2)*n,vz:_t(-.3,.3),grav:-.5,drag:2,color:t,alpha:.75,size:_t(s*.6,s),grow:1.4,life:_t(.8,1.5),fadeStart:.3})}function Wi(i,t=1){yi(i,16773570,2.3*t);for(let e=0;e<26*t;e++){const n=Math.random()*Math.PI*2,s=_t(1,6)*t;mn("glow",{x:i.x,y:i.y,z:i.z,vx:Math.cos(n)*s,vy:_t(1,6)*t,vz:Math.sin(n)*s*.4,grav:6,drag:2.5,color:e%3?16742938:16765002,intensity:2,size:_t(.4,.9)*t,grow:.5,life:_t(.35,.7)})}zn({x:i.x,y:i.y+.3,z:i.z},3814720,14*t,2*t,1.1*t),Gn(i,16760922,16*t,8*t)}function ba(i,t=7208880){for(let e=0;e<22;e++){const n=Math.random()*Math.PI*2;mn("star",{x:i.x+Math.cos(n)*_t(.2,.7),y:i.y+_t(-.6,.6),z:i.z+Math.sin(n)*.3,vy:_t(1,2.5),grav:-.5,drag:1,color:t,intensity:1.8,size:_t(.15,.3),life:_t(.7,1.2)})}yi(i,t,2.4)}function si(i,t=13134847,e=24){for(let n=0;n<e;n++){const s=Math.random()*Math.PI*2,r=_t(1,4);mn("star",{x:i.x,y:i.y,z:i.z,vx:Math.cos(s)*r,vy:Math.sin(s)*r,grav:0,drag:3,color:t,intensity:2,size:_t(.15,.32),life:_t(.5,.9)})}yi(i,t,2.2)}function Bi(i,t,e=.3,n=.35,s="glow"){mn(s,{x:i.x,y:i.y,z:i.z,vx:_t(-.3,.3),vy:_t(-.3,.3),color:t,intensity:s==="glow"?2:1,size:e,grow:s==="puff"?1:-.5,life:n,alpha:s==="puff"?.6:1})}function Ku(i,t=60){const e=[16734810,16765501,5231103,8257386,16739286];for(let n=0;n<t;n++)mn("star",{x:i.x+_t(-4,4),y:i.y+_t(0,2),z:i.z+_t(-1,1),vx:_t(-2,2),vy:_t(3,8),grav:6,drag:1.5,color:e[n%e.length],intensity:1.4,size:_t(.15,.3),life:_t(1.5,2.5),fadeStart:.7})}function $i(i,t=20,e=4,n=13218442){for(let s=0;s<t;s++){const r=s/t*Math.PI*2;mn("puff",{x:i.x,y:.15,z:i.z,vx:Math.cos(r)*e,vy:_t(.3,1),vz:Math.sin(r)*e*.5,drag:3.5,color:n,alpha:.8,size:_t(.4,.7),grow:1,life:_t(.5,.9)})}}function B_(i){for(let t=0;t<3;t++)mn("star",{x:i.x+Math.cos(t*2.1)*.35,y:i.y,z:i.z+Math.sin(t*2.1)*.2,vy:.2,color:16769354,intensity:2,size:.22,life:.5,fadeStart:.6})}function H_(i,t=26){for(let e=0;e<t;e++)mn("glow",{x:i.x,y:i.y,z:i.z,vx:_t(-4,4),vy:_t(4,10),vz:_t(-1,1),grav:16,drag:.6,color:16760878,intensity:1.8,size:_t(.25,.42),life:_t(.9,1.5),fadeStart:.7,floor:!0})}const V_={meadow:{rate:3,sys:"puff",color:[16775112,16777215,16765156],size:[.05,.12],vx:[.3,1],vy:[-.15,.25],life:[5,8]},forest:{rate:6,sys:"glow",color:[7340016,11992954],size:[.1,.22],vx:[-.3,.3],vy:[-.1,.35],life:[3,6]},fortress:{rate:9,sys:"glow",color:[16742954,16758858],size:[.07,.17],vx:[.2,1.2],vy:[.6,1.6],life:[3,5]},arena:{rate:5,sys:"puff",color:[16767392,16771528],size:[.05,.11],vx:[-.5,.5],vy:[.05,.3],life:[4,6]},village:{rate:4,sys:"glow",color:[16758858,16747066],size:[.06,.13],vx:[-.2,.5],vy:[.3,.9],life:[3,5]}};function G_(i,t){const e=V_[i];!e||!Ir||Math.random()>e.rate*t||mn(e.sys,{x:_t(-9,9),y:_t(0,4.5),z:_t(-3,1.5),vx:_t(...e.vx),vy:_t(...e.vy),drag:0,color:e.color[Math.floor(Math.random()*e.color.length)],intensity:e.sys==="glow"?1.8:1,alpha:.8,size:_t(...e.size),life:_t(...e.life),fadeStart:.6})}async function hr(i,t,e,{dur:n=.5,arc:s=1.5,spin:r=0,trailFn:a=null}={}){Ir.add(i),i.position.copy(t);const o=new A;let l=0;await br(n,c=>{o.lerpVectors(t,e,c),o.y+=Math.sin(c*Math.PI)*s;const h=i.position.clone();if(i.position.copy(o),r)i.rotation.z+=r*.016;else if(c>0){const u=o.clone().sub(h);u.lengthSq()>1e-6&&(i.rotation.z=Math.atan2(u.y,u.x))}l+=1,a&&l%1===0&&a(i.position)},oe.linear),i.removeFromParent()}async function ei(i,t,e=7340016,n=.18,s=.35){const r=i.distanceTo(t),a=new Xs(n,n,r,10,1,!0);a.rotateZ(Math.PI/2);const o=new Zt(a,new Nn({color:new kt(e).multiplyScalar(3),toneMapped:!1,transparent:!0,blending:Cs,depthWrite:!1})),l=new Zt(a,new Nn({color:new kt(16777215).multiplyScalar(3),toneMapped:!1,transparent:!0,depthWrite:!1}));l.scale.set(1,.4,.4);const c=new It;c.add(o,l),c.position.lerpVectors(i,t,.5);const h=t.clone().sub(i);c.rotation.z=Math.atan2(h.y,h.x),c.rotation.y=-Math.atan2(h.z,Math.hypot(h.x,h.y)),Ir.add(c),await br(s,u=>{const f=u<.2?u/.2:1-(u-.2)/.8;c.scale.set(1,Math.max(.01,f),Math.max(.01,f)),o.material.opacity=f,l.material.opacity=f}),c.removeFromParent(),a.dispose()}const ri={amt:0,offset:new A};function hn(i=.25){ri.amt=Math.max(ri.amt,i)}function W_(i){ri.amt>.001?(ri.offset.set(_t(-1,1)*ri.amt,_t(-1,1)*ri.amt,0),ri.amt*=Math.pow(.0015,i)):ri.offset.set(0,0,0)}const $_=ri.offset;function Ph(i=.07){nn.hitStop=Math.max(nn.hitStop,i)}async function Lh(i=.25,t=.6){nn.timeScale=i*$n.v;let e=0;await Ys((n,s)=>(e+=s)>=t),nn.timeScale=$n.v}const $n={v:1};let wl=null;function X_(i){wl=i}function me(i,t,e="dmg"){if(!wl)return;const n=Cn(i),s=document.createElement("div");s.className="ftext "+e,s.textContent=t,s.style.left=n.x+"px",s.style.top=n.y+"px",s.style.setProperty("--dx",`${_t(-30,30)}px`),wl.appendChild(s),setTimeout(()=>s.remove(),1400)}function Si(i="#fff",t=180,e=.7){const n=document.createElement("div");n.className="screen-flash",n.style.background=i,n.style.setProperty("--o",e),n.style.animationDuration=t+"ms",document.body.appendChild(n),setTimeout(()=>n.remove(),t+50)}const Dh={meadow:{url:"img/meadow.jpg",hemi:[16774368,6982218],sun:16773590,sunI:2,ambient:.95,fog:13625077,ground:.76},forest:{url:"img/forest.jpg",hemi:[12167423,2771514],sun:10475775,sunI:1.8,ambient:1,fog:2761808,ground:.78,rim:7340016},fortress:{url:"img/fortress.jpg",hemi:[16763040,4860474],sun:16753514,sunI:2.4,ambient:1,fog:6959184,ground:.8,rim:16742986},arena:{url:"img/arena.jpg",hemi:[16770760,5917242],sun:16769712,sunI:2.4,ambient:1.1,fog:9072736,ground:.8,rim:5231103},village:{url:"img/village.jpg",hemi:[16767400,5917242],sun:16763274,sunI:2.4,ambient:1.1,fog:16763274,ground:.8,rim:16765562}},q_=new A,Y_=new A;class ju{constructor(t="meadow"){this.scene=new Bl,this.camera=new rn(30,1,.1,200),this.halfWidth=7.8,this.groundScreen=.78,this.camY=5.4,this.focusState=null,this.zoom={k:0,goal:0,speed:8,point:new A,cur:new A},this.bloom=.55,this.actors=[],this.updaters=new Set,this.scene.environment=bt.envMap,this.scene.environmentIntensity=.35,this.hemi=new Pu(16777215,4473924,1),this.scene.add(this.hemi),this.sun=new wa(16777215,2.2),this.sun.position.set(-5,10,8),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);const e=this.sun.shadow.camera;e.left=-10,e.right=10,e.top=8,e.bottom=-4,e.near=1,e.far=40,this.sun.shadow.bias=-.0015,this.sun.shadow.radius=4,this.scene.add(this.sun),this.rim=new wa(16777215,1.2),this.rim.position.set(4,5,-6),this.scene.add(this.rim);const n=new Zt(new Ws(40,20),new Lv({opacity:.25,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.scene.add(n),this.setBackground(t)}setBackground(t){const e=Dh[t]||Dh.meadow;this.bgName=t,this.bgConf=e;const n=n_(e.url);this.bgTex=n,this.scene.background=n,this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.ambient,this.sun.color.set(e.sun),this.sun.intensity=e.sunI,this.rim.color.set(e.rim||16777215),this.rim.intensity=e.rim?2:1,this.groundScreen=e.ground,this.fitBackground()}fitBackground(){const t=this.bgTex;if(!t)return;const e=t.image,n=e&&e.width?e.width/e.height:1376/768;if(!e||!e.width){const r=setInterval(()=>{var a;(a=t.image)!=null&&a.width&&(clearInterval(r),this.fitBackground())},100)}const s=this.camera.aspect;t.matrixAutoUpdate=!0,s>n?(t.repeat.set(1,n/s),t.offset.set(0,(1-t.repeat.y)*.35)):(t.repeat.set(s/n,1),t.offset.set((1-t.repeat.x)/2,0)),this.bgFit={rx:t.repeat.x,ry:t.repeat.y,ox:t.offset.x,oy:t.offset.y}}resize(t,e){const n=t/e;this.camera.aspect=n,this.compact=n<1;const s=this.compact?this.halfWidth*.62:this.halfWidth,r=this.compact?Math.min(this.groundScreen,.6):this.groundScreen;let a=2*Math.atan(Math.tan(Math.atan(s/16))/n),o=16;const l=xa.degToRad(n<1?58:40);a>l&&(a=l,o=s/(Math.tan(a/2)*n)),this.camera.fov=xa.radToDeg(a),this.dist=o;const c=this.camY*(o/16),h=Math.atan(Math.tan(a/2)*(r-.5)*2),f=Math.atan(c/o)-h;this.baseCam={pos:new A(0,c,o),look:new A(0,c-o*Math.tan(f),0)},this.applyCam(),this.camera.updateProjectionMatrix(),this.fitBackground(),z_(e*.5/Math.tan(a/2))}applyCam(){const{k:t,cur:e}=this.zoom,n=this.camera;n.position.copy(this.baseCam.pos).lerp(q_.set(e.x,e.y+1.2,e.z+7),t),n.lookAt(Y_.copy(this.baseCam.look).lerp(e,t)),n.position.add($_);const s=this.bgFit;if(s&&this.bgTex){const r=t*.4,a=xa.clamp(.5+e.x/22,.1,.9);this.bgTex.repeat.set(s.rx*(1-r),s.ry*(1-r)),this.bgTex.offset.set(s.ox+s.rx*r*a,s.oy+s.ry*r*.4)}}focus(t,e=.45,n=.35){const s=this.zoom;return s.point.copy(t),s.k<.02&&s.cur.copy(t),s.goal=e,s.speed=3/n,this.focusState=!0,$t(n)}unfocus(t=.4){return this.zoom.goal=0,this.zoom.speed=3/t,this.focusState=null,$t(t)}onEnter(){O_(this.scene)}update(t,e=t){const n=this.zoom,s=1-Math.exp(-n.speed*e);n.k+=(n.goal-n.k)*s,n.goal===0&&n.k<.001&&(n.k=0),n.cur.lerp(n.point,s),this.applyCam(),bt.quality!=="low"&&G_(this.bgName,t);for(const r of this.actors)r.update(t);for(const r of this.updaters)r(t)}clearActors(){for(const t of this.actors)t.dispose();this.actors=[]}}const Zu=new ql(.78,.95,48);Zu.rotateX(-Math.PI/2);class Aa{constructor(t,e,n){this.rig=t,this.side=e,this.dir=e==="left"?1:-1,this.baseYaw=e==="left"?.85:-.85,this.group=new It,this.group.add(t.root),t.root.rotation.y=this.baseYaw,this.scale=t.root.scale.x;const s=(t.kind==="sheep"?.75:.85)*this.scale;this.shadow=T_(s*1.1),this.group.add(this.shadow),this.ring=new Zt(Zu,new Nn({color:16777215,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})),this.ring.position.y=.03,this.ring.scale.setScalar(s*1.2),this.group.add(this.ring),this.flashMats=A_(t.root),this.flashT=0,this.flashColor=new kt,this.home=new A,this.t=_t(0,10),this.blinkT=_t(1,4),this.walking=0,this.alive=!0,this.stunned=!1,this.ringMode=null,this.busy=!1,this.lean=0,this.squash=1,this.hipsBaseY=t.hips.position.y,this.bubble=null,n.add(this.group)}get x(){return this.group.position.x}placeAt(t,e){this.home.set(t,0,e),this.group.position.set(t,0,e)}point(t=.55,e=0){const n=this.rig.height;return new A(this.group.position.x+e*this.dir,n*t,this.group.position.z+.2)}update(t){var s,r;const e=this.rig;this.t+=t;const n=this.t;if(this.alive){if(e.hover?(e.hips.position.y=this.hipsBaseY+Math.sin(n*2.4)*.08,e.ring&&(e.ring.rotation.z+=t*3)):this.walking<=0&&(e.hips.position.y=this.hipsBaseY+Math.sin(n*3)*.025),e.torso&&e.kind==="robot"&&(e.torso.rotation.x=Math.sin(n*3)*.02+this.lean),e.kind==="sheep"&&(e.body.scale.set(1+Math.sin(n*3)*.02,this.squash*(1+Math.sin(n*3+1)*.03),1),e.head.rotation.x=Math.sin(n*1.7)*.06+this.lean*.5,e.ears&&(e.ears[0].rotation.x=Math.sin(n*4)*.15,e.ears[1].rotation.x=Math.sin(n*4+1)*.15),e.hips.rotation.x=this.lean),e.armL&&this.walking<=0&&!this.busy&&(e.armL.rotation.x+=(Math.sin(n*3)*.06-e.armL.rotation.x)*Math.min(1,t*8),e.armR.rotation.x+=(-Math.sin(n*3)*.06-e.armR.rotation.x)*Math.min(1,t*8),e.armL.rotation.z+=(.08-e.armL.rotation.z)*Math.min(1,t*8),e.armR.rotation.z+=(-.08-e.armR.rotation.z)*Math.min(1,t*8)),e.flames)for(const a of e.flames)a.scale.set(1,.7+Math.random()*.6,1);if(e.orb&&e.orb.scale.setScalar(1+Math.sin(n*6)*.2),(s=e.extra)!=null&&s.gem&&e.extra.gem.scale.setScalar(1+Math.sin(n*5)*.15),(r=e.extra)!=null&&r.spark&&e.extra.spark.scale.setScalar(.6+Math.random()*.8),e.chimney&&Math.random()<t*3&&zn(new A().setFromMatrixPosition(e.chimney.matrixWorld).add(new A(0,.6,0)),9078160,1,.4,.25),this.blinkT-=t,e.eyes&&this.blinkT<0){const a=-this.blinkT,o=a<.12?.1:1;for(const l of e.eyes)l.scale.y=o;a>.12&&(this.blinkT=_t(2,5))}if(this.stunned&&Math.random()<t*6&&B_(this.point(1.02)),this.flashT>0){this.flashT=Math.max(0,this.flashT-t*5);for(const a of this.flashMats)a.emissive.copy(this.flashColor).multiplyScalar(this.flashT*.8)}if(this.ringMode){const a=.6+Math.sin(n*6)*.3;this.ring.material.opacity=a,this.ring.rotation.y+=t}else this.ring.material.opacity*=.8}}setRing(t){this.ringMode=t;const e={select:16769354,enemy:16730698,ally:6160282,turbo:16747248,acted:7829367};t&&this.ring.material.color.setHex(e[t]).multiplyScalar(t==="acted"?1:1.6)}flash(t=16777215,e=1){this.flashColor.set(t),this.flashT=e}async walkTo(t,e=this.group.position.z,n=null,{run:s=!1}={}){var h,u;const r=this.group.position.clone(),a=Math.abs(t-r.x)+Math.abs(e-r.z);if(a<.01)return;n=n??Math.max(.25,a/(s?11:6));const o=this.rig,l=Math.sign(t-r.x)!==this.dir&&Math.abs(t-r.x)>.1;this.walking=1;const c=s?16:12;await br(n,(f,p)=>{var v;this.group.position.x=r.x+(t-r.x)*f,this.group.position.z=r.z+(e-r.z)*f;const g=p*c;o.legL&&(o.legL.rotation.x=Math.sin(g)*.6,o.legR.rotation.x=-Math.sin(g)*.6),(v=o.legs)!=null&&v.length&&o.legs.forEach((m,d)=>m.rotation.x=Math.sin(g+(d%2?Math.PI:0)+(d>1?Math.PI:0))*.6),o.mechaLegs&&o.mechaLegs.forEach((m,d)=>m.rotation.x=Math.sin(g*.6+d*1.5)*.35),o.armL&&!this.busy&&(o.armL.rotation.x=-Math.sin(g)*.5,o.armR.rotation.x=Math.sin(g)*.5),o.hover||(o.hips.position.y=this.hipsBaseY+Math.abs(Math.sin(g))*.08),o.root.rotation.y=l?-this.baseYaw*.4:this.baseYaw,this.lean=l?-.05:.12*(s?1.6:1),Math.floor(g/Math.PI)!==Math.floor((g-c*.016)/Math.PI)&&o.kind==="robot"&&!o.hover&&W("step")},oe.inOutQuad),this.walking=0,this.lean=0,o.root.rotation.y=this.baseYaw,o.legL&&(o.legL.rotation.x=0,o.legR.rotation.x=0),(h=o.legs)==null||h.forEach(f=>f.rotation.x=0),(u=o.mechaLegs)==null||u.forEach(f=>f.rotation.x=0)}goHome(t){return this.walkTo(this.home.x,this.home.z,t)}async jump(t=2,e=.6,n=null,s=null){const r=this.group.position.x,a=n??r;W("jump"),await this.squashTo(.75,.08);let o=!1;await br(e,l=>{this.group.position.x=r+(a-r)*l,this.group.position.y=Math.sin(l*Math.PI)*t,this.rig.root.rotation.x=0,!o&&l>=.5&&(o=!0,s==null||s())}),this.group.position.y=0,W("land"),await this.squashTo(.7,.06),await this.squashTo(1,.12)}async squashTo(t,e){const n=this.rig.root,s=this.scale,r={v:n.scale.y/s};await ce(r,{v:t},e,oe.outQuad,()=>{n.scale.set(s*(1+(1-r.v)*.5),s*r.v,s*(1+(1-r.v)*.5))})}async swing(t="R",e=.18,n=.1){const s=t==="R"?this.rig.armR:this.rig.armL;if(!s){await ce(this,{lean:-.35},e,oe.outQuad),await ce(this,{lean:.45},n,oe.inQuad),ce(this,{lean:0},.25,oe.outQuad);return}this.busy=!0,W("swoosh"),await ce(s.rotation,{x:-2.6,z:0},e,oe.outQuad),await ce(s.rotation,{x:-.3},n,oe.inQuad),setTimeout(()=>this.busy=!1,250)}async aim(t="R",e=.2){const n=t==="R"?this.rig.armR:this.rig.armL;n&&(this.busy=!0,await ce(n.rotation,{x:-1.5},e,oe.outBack))}async lower(t="R",e=.25){const n=t==="R"?this.rig.armR:this.rig.armL;n&&await ce(n.rotation,{x:0},e,oe.outQuad),this.busy=!1}async raiseBoth(t=.2){const e=this.rig;if(!e.armL)return this.squashTo(.85,t);this.busy=!0,await Promise.all([ce(e.armL.rotation,{x:-2.8,z:.3},t,oe.outBack),ce(e.armR.rotation,{x:-2.8,z:-.3},t,oe.outBack)])}async hurt(t=!1){if(!this.alive)return;this.flash(16777215,1);const e=this.group,n=e.position.x,s=(t?.55:.28)*-this.dir;this.lean=-.35,await ce(e.position,{x:n+s},.08,oe.outQuad),ce(this,{lean:0},.3,oe.outBack),await ce(e.position,{x:this.walking?e.position.x:this.home.x},.25,oe.outQuad)}dodge(){const t=this.group,e=t.position.x;return(async()=>{await ce(t.position,{x:e-this.dir*.8,y:.4},.12,oe.outQuad),await ce(t.position,{x:this.home.x,y:0},.25,oe.inOutQuad)})()}async die(){this.alive=!1,this.setRing(null),this.hideBubble();const t=this.rig,e=this.group;if(t.kind==="sheep"){W("poof"),W("baa");const n=this.point(.5);Yu(n,new kt(t.color).getHex(),20,4);const s=-this.dir*_t(3,5),r=_t(7,9);let a=e.position.x;await br(1,(o,l)=>{e.position.x=a+s*l*1.5,e.position.y=Math.max(-4,r*l-11*l*l),t.root.rotation.z+=.25,t.root.rotation.x+=.18;const c=this.scale*(1-o*.4);t.root.scale.setScalar(c),this.shadow.material.opacity=1-o}),e.visible=!1}else{W("robotDown"),Gn(this.point(.7),16765562,20,5),zn(this.point(.8),3814720,12,1,.7),await ce(t.root.rotation,{z:-this.dir*1.35},.5,oe.outBounce);for(const n of this.flashMats)n.color.multiplyScalar(.45);this.smokeTimer=setInterval(()=>{e.visible&&!this.alive&&zn(this.point(.3,-.3*this.dir),3814720,1,.5,.4)},300)}}async revive(){clearInterval(this.smokeTimer),this.alive=!0;for(const t of this.flashMats)t.color.multiplyScalar(1/.45);await ce(this.rig.root.rotation,{z:0},.4,oe.outBack)}async celebrate(t=0){if(await $t(t),!!this.alive){for(let e=0;e<2;e++)this.raiseBoth(.15),await this.jump(1,.45);this.lower("R"),this.lower("L")}}showBubble(t,e){this.hideBubble();const n=document.createElement("div");n.className="speech "+(this.side==="left"?"from-left":"from-right"),n.textContent=t,e.appendChild(n),this.bubble=n}hideBubble(){var t;(t=this.bubble)==null||t.remove(),this.bubble=null}dispose(){clearInterval(this.smokeTimer),this.hideBubble(),this.group.removeFromParent()}}const ur=100;let K_=1;class j_{constructor({stage:t,hud:e,mode:n="story",level:s=null,left:r,right:a=null,waves:o=null,waveFn:l=null,onWave:c=null,enemyLevel:h=1,controllers:u={left:"human",right:"ai"},names:f={}}){this.stage=t,this.hud=e,this.mode=n,this.level=s,this.leftDefs=r,this.rightDefs=a,this.waves=o,this.waveFn=l,this.onWave=c,this.wavesCleared=0,this.mods={},this.boosts={},this.combo=0,this.maxCombo=0,this.bonusCoins=0,this.enemyLevel=h,this.controllers=u,this.names=f,this.units=[],this.turbo={left:0,right:0},this.auto={left:!1,right:!1},this.round=0,this.waveIndex=0,this.inputSide=null,this.selected=null,this.turboArmed=!1,this.busy=!1,this.over=!1,this.fled=!1,this.stats={kills:0,damage:0}}makeUnit(t,e){var o;let n,s;if(t.kind==="robot")n=Lr(t.id),s={name:Ve[t.id].name,maxHp:t.hp,atk:t.atk,armor:0,crit:.08,ai:"hero"};else{n=Dr(t.id);const l=es[t.id],c=k_(t.id,t.level,t.mul||((o=this.level)==null?void 0:o.mul));s={name:l.name,maxHp:c.hp,atk:c.atk,armor:l.armor||0,crit:l.crit||.05,ai:l.ai,boss:!!l.boss}}const r=new Aa(n,e,this.stage.scene);this.stage.actors.push(r);const a={mul:t.mul,uid:K_++,side:e,kind:t.kind,id:t.id,level:t.level,...s,hp:s.maxHp,shield:0,st:{stun:0,burn:0,burnDmg:0,mark:0,taunt:0,atkUp:0,dodge:0,spikes:0,fuse:0},acted:!1,alive:!0,actor:r,turns:0};return r.unit=a,this.units.push(a),a}side(t){return this.units.filter(e=>e.side===t&&e.alive)}foes(t){return this.side(t.side==="left"?"right":"left")}allies(t){return this.side(t.side)}other(t){return t==="left"?"right":"left"}layout(t){const e=this.units.filter(o=>o.side===t&&(o.alive||o.kind==="robot")),n=t==="left"?-1:1,s=this.stage.compact?.62:1;let r=1.5*s;e.forEach((o,l)=>{const c=1.95*o.actor.scale*s;r+=c/2;const h=o.boss||e.length===1?0:l%2===0?-1.15:1.15;o.slotX=n*r,o.slotZ=h,r+=c/2});const a=r;return a<5.5*s&&e.forEach(o=>o.slotX+=n*(5.5*s-a)*.35),e}async run(){var n,s,r,a,o,l;this.hud.attach(this),ks(this.mode==="arena"||this.mode==="duel"?"arena":(n=this.level)!=null&&n.boss?"boss":"battle");for(const c of this.leftDefs)this.makeUnit(c,"left");const t=this.layout("left");t.forEach(c=>c.actor.placeAt(c.slotX-9,c.slotZ)),await Promise.all(t.map((c,h)=>$t(h*.12).then(()=>c.actor.walkTo(c.slotX,c.slotZ,1.1,{run:!0})))),t.forEach(c=>c.actor.home.set(c.slotX,0,c.slotZ));const e=this.waves||[this.rightDefs];for(this.waveIndex=0;this.waveFn||this.waveIndex<e.length;this.waveIndex++){if(this.lastWave=!this.waveFn&&this.waveIndex===e.length-1,this.killcamDone=!1,this.waveFn){this.hud.waveLabel(this.waveIndex+1,1/0),this.purgeDead(),this.waveIndex>0&&await this.heroesReposition();const u=(this.waveIndex+1)%5===0;this.hud.banner(u?"BOSS-WELLE!":`Welle ${this.waveIndex+1}`,"",1.1,u?"right":"left"),ks(u?"boss":"battle");for(const f of this.side("left"))this.mods.shieldWave&&this.addShield(f,f.maxHp*this.mods.shieldWave);this.mods.turboWave&&this.addTurbo("left",this.mods.turboWave)}else this.waveIndex>0?(await $t(.3),this.hud.banner(`Welle ${this.waveIndex+1}/${e.length}`,"",1.1),await this.heroesReposition()):e.length>1&&this.hud.waveLabel(1,e.length);await this.spawnWave(this.waveFn?this.waveFn(this.waveIndex):e[this.waveIndex]),this.waveFn||this.hud.waveLabel(this.waveIndex+1,e.length);const c=(s=this.level)!=null&&s.boss?e.length-1:0;(r=this.level)!=null&&r.before&&this.waveIndex===c&&await this.story(this.level.before);const h=await this.fightWave();if(h==="lose"||h==="fled")return this.finish(!1);if(this.waveFn){this.wavesCleared=this.waveIndex+1,W("levelUp");for(const u of this.side("left"))this.heal(u,u.maxHp*.12);if(await Ei(.7),await((a=this.onWave)==null?void 0:a.call(this,this.wavesCleared,this)),(l=(o=this.hud).refreshStatus)==null||l.call(o),this.fled)return this.finish(!1)}}return this.finish(!0)}purgeDead(){var e,n;const t=this.units.filter(s=>s.side==="right"&&!s.alive);for(const s of t)s.actor.dispose(),(n=(e=this.hud).removeUnit)==null||n.call(e,s);this.units=this.units.filter(s=>!t.includes(s)),this.stage.actors=this.stage.actors.filter(s=>!t.some(r=>r.actor===s))}async reviveOne(t){const e=this.units.find(n=>n.side==="left"&&!n.alive);e&&(e.alive=!0,e.hp=Math.round(e.maxHp*t),ba(e.actor.point(.5)),W("heal"),await e.actor.revive())}async heroesReposition(){const t=this.layout("left").filter(e=>e.alive);await Promise.all(t.map(e=>(e.actor.home.set(e.slotX,0,e.slotZ),e.actor.walkTo(e.slotX,e.slotZ,.5))))}async spawnWave(t){const e=t.map(s=>{var r;return this.makeUnit(typeof s=="string"?{kind:"sheep",id:s,level:this.enemyLevel+((r=es[s])!=null&&r.boss?1:0)}:s,"right")}),n=this.layout("right");for(const s of e)s.boss?(s.actor.placeAt(s.slotX,s.slotZ),s.actor.group.position.y=12):s.actor.placeAt(s.slotX+9,s.slotZ),s.actor.home.set(s.slotX,0,s.slotZ);await Promise.all(e.map(async(s,r)=>{s.boss?(await $t(.4),await ce(s.actor.group.position,{y:0},.45,oe.inQuad),W("stomp"),hn(.6),$i(s.actor.group.position,26,6),await s.actor.squashTo(.7,.08),await s.actor.squashTo(1,.25),W("baa")):(await $t(r*.15),await s.actor.walkTo(s.slotX,s.slotZ,1,{run:!0}),r===0&&s.kind==="sheep"&&W("baa"))})),await Promise.all(n.filter(s=>!e.includes(s)).map(s=>(s.actor.home.set(s.slotX,0,s.slotZ),s.actor.walkTo(s.slotX,s.slotZ,.4))))}async story(t){t!=null&&t.length&&await this.hud.dialog(t.map(([e,n])=>{var r,a;let s=null;return e==="enemy"?s=this.side("right").find(o=>o.boss)||this.side("right")[0]:s=this.units.find(o=>o.id===e&&o.side==="left"),{who:e,text:n,unit:s,name:e==="enemy"?(s==null?void 0:s.name)??"Schaf":((r=Ve[e])==null?void 0:r.name)??e,color:e==="enemy"?"#c0392b":(a=Ve[e])==null?void 0:a.color}}))}async fightWave(){for(;;){this.round++;for(const t of["left","right"]){if(this.over)return"fled";const e=this.checkEnd();if(e)return e;if(await this.sideTurn(t),this.fled)return"fled";const n=this.checkEnd();if(n)return n}}}checkEnd(){return this.fled?"fled":this.side("left").length?this.side("right").length?null:"win":"lose"}log(...t){}async sideTurn(t){var s,r,a,o;const e=this.controllers[t]==="human";this.log("turn",t,"L",this.side("left").map(l=>l.id+":"+l.hp).join(","),"R",this.side("right").map(l=>l.id+":"+l.hp).join(","));for(const l of this.side(t))l.acted=!1,l.st.taunt>0&&l.st.taunt--,l.st.burn>0&&(l.st.burn--,Bi(l.actor.point(.5),16742938,.8,.5),await this.applyRaw(l,l.st.burnDmg,"burn"),await $t(.25)),l.st.mark>0&&l.st.mark--,l.st.atkUp>0&&l.st.atkUp--,l.st.spikes>0&&l.st.spikes--,l.st.dodge>0&&l.st.dodge--;if(this.checkEnd())return;for(const l of this.side(t))l.st.stun>0?(l.st.stun--,l.acted=!0,l.skipStun=!0):l.skipStun=!1,l.actor.stunned=l.st.stun>0||l.skipStun;(r=(s=this.hud).refreshStatus)==null||r.call(s);const n=this.mode==="duel"?t==="left"?"Spieler 1":"Spieler 2":e?"Dein Zug":this.mode==="arena"?"Gegner-Zug":"Die Schafe";W("turn"),await this.hud.banner(n,this.round===1&&t==="left"&&this.waveIndex===0?"Runde 1":"",.8,t),e&&!this.auto[t]?await this.humanTurn(t):(await $t(.15),await this.aiTurn(t));for(const l of this.side(t))l.acted=!1,l.skipStun=!1,l.actor.stunned=l.st.stun>0,l.actor.setRing(null);(o=(a=this.hud).refreshStatus)==null||o.call(a)}humanTurn(t){var e,n;return this.inputSide=t,this.selected=null,this.turboArmed=!1,this.refreshRings(),this.hud.showTurbo(t,this.turbo[t]),(n=(e=this.hud).onHumanTurn)==null||n.call(e,t,this),new Promise(s=>{this.endHumanTurn=()=>{this.inputSide=null,this.selected=null,this.hud.selectUnit(null),s()},this.checkHumanDone()})}checkHumanDone(){if(!this.inputSide)return;const t=this.inputSide;if(this.checkEnd()||this.side(t).every(e=>e.acted)||this.auto[t]){const e=this.endHumanTurn;this.endHumanTurn=null,this.auto[t]&&!this.checkEnd()?(this.inputSide=null,this.hud.selectUnit(null),this.aiTurn(t).then(()=>e==null?void 0:e())):e==null||e()}}refreshRings(){for(const t of this.units){if(!t.alive){t.actor.setRing(null);continue}const e=this.inputSide;if(!e){t.actor.setRing(null);continue}if(this.turboArmed){t.actor.setRing(t.side===e?"turbo":null);continue}this.selected?t===this.selected?t.actor.setRing("select"):t.side!==e?t.actor.setRing("enemy"):t.actor.setRing("ally"):t.actor.setRing(t.side===e?t.acted?null:"select":null)}}canAct(t){return t&&t.alive&&t.side===this.inputSide&&!t.acted&&!this.busy}async tap(t){if(!this.inputSide||this.busy)return;const e=this.inputSide;if(this.turboArmed){t&&t.alive&&t.side===e?(this.turboArmed=!1,await this.doAction(t,"ult",null)):(this.turboArmed=!1,this.refreshRings());return}if(!t){this.selected=null,this.hud.selectUnit(null),this.refreshRings();return}if(!this.selected){this.canAct(t)?this.select(t):t.side===e&&t.acted&&(this.hud.toast(`${t.name} war schon dran.`),W("error"));return}const n=this.selected;t.side!==e?await this.doAction(n,"attack",t):await this.doAction(n,"support",t)}select(t){this.selected=t,W("select"),this.hud.selectUnit(t),this.refreshRings(),t.actor.squashTo(.88,.06).then(()=>t.actor.squashTo(1,.15))}armTurbo(){const t=this.inputSide;!t||this.busy||this.turbo[t]<ur||(this.turboArmed=!this.turboArmed,this.selected=null,this.hud.selectUnit(null),W(this.turboArmed?"turboReady":"click"),this.refreshRings(),this.turboArmed&&this.hud.toast("Wähle einen Roboter für seinen Spezialangriff!"))}async doAction(t,e,n){var s,r,a,o;if(!this.busy){this.busy=!0,this.selected=null,this.hud.selectUnit(null);for(const l of this.units)l.actor.setRing(null);(r=(s=this.hud).hideTutorial)==null||r.call(s);try{e==="ult"?(this.turbo[t.side]=0,this.hud.showTurbo(t.side,0),await this.ultimate(t)):(t.acted=!0,e==="attack"?await this.heroAttack(t,n):await this.heroSupport(t,n),this.addTurbo(t.side,12))}catch(l){console.error(l)}this.endCam(),await this.cleanupDead(),this.busy=!1,(o=(a=this.hud).refreshStatus)==null||o.call(a),this.inputSide&&(this.refreshRings(),this.checkHumanDone())}}addTurbo(t,e){const n=this.turbo[t];this.turbo[t]=Math.min(ur,this.turbo[t]+e),n<ur&&this.turbo[t]>=ur&&this.controllers[t]==="human"&&W("turboReady"),this.hud.showTurbo(t,this.turbo[t])}async aiTurn(t){const e=this.side(t);if(this.turbo[t]>=ur&&e.some(n=>n.kind==="robot")){const n=e.filter(a=>a.kind==="robot"),r=n.filter(a=>a.hp/a.maxHp<.5).length>=2&&n.find(a=>a.id==="lyra")||n.find(a=>["kipp","flint","vex","borin"].includes(a.id)&&a.id!=="lyra")||n[0];if(this.turbo[t]=0,this.hud.showTurbo(t,0),await this.ultimate(r),await this.cleanupDead(),this.checkEnd())return}for(const n of e)if(!(!n.alive||n.acted)){if(this.checkEnd())return;if(n.acted=!0,n.kind==="robot"){const{kind:s,target:r}=this.heroAI(n);s==="attack"?await this.heroAttack(n,r):await this.heroSupport(n,r),this.addTurbo(t,12)}else await this.sheepAct(n);this.endCam(),await this.cleanupDead(),await $t(.12)}}pickTarget(t,e="random"){let n=this.foes(t);if(!n.length)return;n.some(r=>r.hp>0)&&(n=n.filter(r=>r.hp>0));const s=n.find(r=>r.st.taunt>0);return s||(e==="low"?n.reduce((r,a)=>a.hp<r.hp?a:r):e==="front"?n.reduce((r,a)=>Math.abs(a.slotX)<Math.abs(r.slotX)?a:r):Math.random()<.35?n.reduce((r,a)=>a.hp/a.maxHp<r.hp/r.maxHp?a:r):Zv(n))}heroAI(t){const e=this.allies(t),n=e.reduce((r,a)=>a.hp/a.maxHp<r.hp/r.maxHp?a:r),s=Math.random();switch(t.id){case"lyra":if(n.hp/n.maxHp<.6)return{kind:"support",target:n};break;case"borin":{const r=e.filter(a=>a!==t&&a.shield<=0&&a.hp/a.maxHp<.7);if(r.length&&s<.6)return{kind:"support",target:r[0]};break}case"flint":{const r=e.find(a=>a.st.atkUp<=0&&["vex","flint","kipp"].includes(a.id));if(r&&s<.3)return{kind:"support",target:r};break}case"kipp":{const r=e.find(a=>a.id==="borin"&&a.st.spikes<=0);if(r&&s<.3)return{kind:"support",target:r};break}case"vex":if(n.hp/n.maxHp<.4&&n.st.dodge<=0&&s<.5)return{kind:"support",target:n};break}return{kind:"attack",target:this.pickTarget(t,t.id==="vex"?"low":"random")}}isHuman(t){return this.controllers[t]==="human"&&!this.auto[t]}timing(t,e,n=.62){const s=this.isHuman(t.side)?"atk":this.mode!=="duel"&&this.isHuman(e.side)?"def":null;if(!s)return{w:null,p:Promise.resolve(null)};if(!rt.settings.timing)return{w:null,p:Promise.resolve({kind:s,grade:"good",silent:!0})};const r=s==="atk"?"timingAtk":"timingDef",a=rt.seen[r]||0;a<4&&(rt.seen[r]=a+1,n=Math.max(n,1),this.hud.hint(s==="atk"?"Tippe, wenn sich der Ring schließt: mehr Schaden!":"Tippe, wenn sich der Ring schließt: Block!"));const o=this.hud.ring(e,s,n,1+(this.mods.window||0)).then(l=>(this.graded(s,l,e),{kind:s,grade:l}));return{w:n*$n.v-.1,p:o}}graded(t,e,n){e==="perfect"?(rt.stats.perfect=(rt.stats.perfect||0)+1,ai(t==="atk"?"perfect":"block"),W(t==="atk"?"perfect":"block"),t==="def"&&(yi(n.actor.point(.55,.5),9427199,3),this.addTurbo(n.side,8))):e==="good"&&W("good"),e==="perfect"||e==="good"?this.addCombo():t==="atk"&&this.breakCombo()}addCombo(){this.combo++,this.combo>this.maxCombo&&(this.maxCombo=this.combo,ai("combo",this.combo),rt.stats.maxCombo=Math.max(rt.stats.maxCombo||0,this.combo));const t={5:"Läuft!",10:"Unaufhaltsam!",15:"Vollgas!",25:"Legendär!"}[this.combo];t&&(W("combo"),this.hud.shout(t),(this.inputSide||this.controllers.left==="human")&&this.addTurbo(this.inputSide||"left",12)),this.hud.showCombo(this.combo,this.comboBonus())}breakCombo(){this.combo=0,this.hud.showCombo(0,0)}comboBonus(){return Math.min(this.combo,15)*.02*(1+(this.mods.combo||0))}endCam(){this.killcam||this.stage.unfocus(.35)}checkKillcam(t){this.killcamDone||t.side!=="right"||t.hp>0||(this.lastWave||t.boss)&&(this.side("right").some(e=>e.hp>0)||(this.killcamDone=this.killcam=!0,this.stage.focus(t.actor.point(.6),.5,.25),Lh(.22,.9).then(()=>{this.killcam=!1,this.stage.unfocus(.5)})))}async dealDamage(t,e,n,{crit:s=t.crit,melee:r=!1,big:a=!1,silent:o=!1,noTurbo:l=!1,q:c=null,chain:h=!1}={}){var _,b;if(!e.alive)return 0;if(e.st.dodge>0)return e.st.dodge=0,me(e.actor.point(1),"AUSGEWICHEN","miss"),W("swoosh"),e.actor.dodge(),0;let u=t.atk*n*_t(.9,1.1);t.st.atkUp>0&&(u*=1.4),e.st.mark>0&&(u*=1.35);const f=t.side==="left"?this.mods:{};this.ultSrc===t&&(u*=this.ultPower),(c==null?void 0:c.kind)==="atk"&&(u*={perfect:1.45,good:1.15}[c.grade]??.95),(c==null?void 0:c.kind)==="def"&&(u*={perfect:.35,good:.7}[c.grade]??1),this.isHuman(t.side)&&(u*=1+this.comboBonus());const p=!h&&Math.random()<s+(f.crit||0);p&&(u*=1.6),u*=1-(e.armor||0),u=Math.max(1,Math.round(u));let g=0;e.shield>0&&(g=Math.min(e.shield,u),e.shield-=g,g&&(me(e.actor.point(1.15),`-${g}`,"shield"),W("metal")));const v=u-g;if(e.hp=Math.max(0,e.hp-v),f.execute&&!e.boss&&e.hp>0&&e.hp/e.maxHp<f.execute&&(e.hp=0,me(e.actor.point(1.35),"GESCHOREN!","crit-label")),f.burn&&!h&&e.hp>0&&(e.st.burn=2,e.st.burnDmg=Math.max(e.st.burnDmg,t.atk*f.burn)),f.leech&&v>0&&t.alive&&(t.hp=Math.min(t.maxHp,t.hp+Math.round(v*f.leech))),f.splash&&!h&&this.ultSrc!==t)for(const x of this.foes(t))x!==e&&this.dealDamage(t,x,n*f.splash,{chain:!0,noTurbo:!0});this.checkKillcam(e),this.stats.damage+=t.side==="left"?u:0,l||this.addTurbo(e.side,5);const m=e.actor.point(.55);o||(p?(me(e.actor.point(1.05),`${v}`,"crit"),me(e.actor.point(1.35),"KRITISCH!","crit-label"),W("crit"),Ph(.12),hn(.35),Si("#fff",140,.25)):v>0&&(me(e.actor.point(1),`${v}`,a?"dmg big":"dmg"),W(a?"bigHit":"hit"),Ph(a?.09:.05),hn(a?.3:.12)),Gn(m,e.kind==="sheep"?16777215:16765562,p?26:14,p?8:5),e.kind==="sheep"&&Yu(m,new kt(e.actor.rig.color).getHex(),p?10:5,2.5),yi(m,16777215,p?1.5:.9)),e.actor.hurt(a||p);const d=(e.st.spikes>0?.6:0)+(e.side==="left"&&this.mods.thorns||0);if(r&&d>0&&t.alive){const x=Math.round(u*d);t.hp=Math.max(0,t.hp-x),me(t.actor.point(1),`-${x}`,"dmg"),Gn(t.actor.point(.6),11599792,10,4),t.actor.hurt(!1),this.checkKillcam(t)}return(b=(_=this.hud).refreshStatus)==null||b.call(_),v}async applyRaw(t,e,n){var s,r;t.alive&&(e=Math.round(e),t.hp=Math.max(0,t.hp-e),me(t.actor.point(1),`-${e}`,n==="burn"?"burn":"dmg"),t.actor.flash(16738842,.8),W("hit"),(r=(s=this.hud).refreshStatus)==null||r.call(s),await this.cleanupDead())}heal(t,e){var s,r;if(!t.alive)return;e=Math.round(e);const n=Math.min(t.maxHp-t.hp,e);t.hp+=n,me(t.actor.point(1.05),`+${e}`,"heal"),ba(t.actor.point(.55)),t.actor.flash(7208880,.7),(r=(s=this.hud).refreshStatus)==null||r.call(s)}addShield(t,e){t.shield=Math.min(t.maxHp,t.shield+Math.round(e)),me(t.actor.point(1.15),`+${Math.round(e)} Schild`,"shield"),t.actor.flash(7329535,.6)}async cleanupDead(){var e,n;const t=this.units.filter(s=>s.alive&&s.hp<=0);if(t.length){for(const s of t){if(this.log("dies",s.id,s.side),s.alive=!1,s.st={stun:0,burn:0,burnDmg:0,mark:0,taunt:0,atkUp:0,dodge:0,spikes:0,fuse:0},s.shield=0,s.side==="right"&&s.kind==="sheep"&&(this.stats.kills++,ai("sheep")),s.id==="gold"){const r=50+s.level*10;this.bonusCoins+=r,W("coin"),W("gem"),H_(s.actor.point(.5)),me(s.actor.point(1.4),`+${r} Münzen`,"gold")}this.addTurbo(this.other(s.side),10)}(n=(e=this.hud).refreshStatus)==null||n.call(e),await Promise.all(t.map(s=>s.actor.die()))}}meleeSpot(t,e){const n=.85+.55*e.actor.scale+.3*t.actor.scale;return{x:e.actor.group.position.x-t.actor.dir*n,z:e.actor.group.position.z+.05}}async meleeRun(t,e,n=null){const s=this.meleeSpot(t,e);this.stage.focus(e.actor.point(.5),.16,.5),await t.actor.walkTo(s.x,s.z,n,{run:!0})}muzzle(t){const e=t.actor.rig.weapon;return e?(e.updateWorldMatrix(!0,!1),new A().setFromMatrixPosition(e.matrixWorld)):t.actor.point(.6,.5)}async heroAttack(t,e){if(e!=null&&e.alive||(e=this.pickTarget(t)),!e)return;const n=t.actor;switch(t.id){case"borin":{await this.meleeRun(t,e);const s=this.timing(t,e);await n.swing("R",s.w??.22,.1);const r=await s.p;await this.dealDamage(t,e,1,{melee:!0,big:!0,q:r}),$i(e.actor.group.position,12,3),e.hp>0&&!dr(r)&&Math.random()<.25&&this.stun(e),await $t(.2),await n.goHome();break}case"flint":{await this.meleeRun(t,e);for(let s=0;s<3;s++){const r=s%2?"L":"R";if(!e.alive||e.hp<=0)break;const a=this.timing(t,e,s===2?.55:.42);await n.swing(r,a.w??.08,a.w?.1:.06),await this.dealDamage(t,e,s===2?.55:.4,{melee:!0,big:s===2,q:await a.p}),n.lower(r,.1),await $t(.05)}await $t(.15),await n.goHome();break}case"lyra":{const s=this.timing(t,e);await n.aim("R",s.w?s.w+.1:.2);const r=await s.p;W("laser");const a=this.muzzle(t),o=e.actor.point(.55);yi(a,7340016,1.2),ei(a,o,6289126,.14,.35),await $t(.08),await this.dealDamage(t,e,.9,{q:r}),si(o,7340016,10),await $t(.25),await n.lower("R");break}case"kipp":{await n.swing("R",.18,.08),W("throw");const s=Ih(.22),r=e.actor.point(.4),a=this.timing(t,e,.7);await hr(s,this.muzzle(t),r,{dur:a.w?a.w+.1:.55,arc:2.6,spin:8,trailFn:l=>Bi(l,16757290,.15,.25)});const o=await a.p;W("boom"),Wi(r,.8),hn(.35),await this.dealDamage(t,e,.8,{big:!0,q:o});for(const l of this.foes(t))l!==e&&this.dealDamage(t,l,.4,{q:o,chain:!0});await $t(.3),n.lower("R");break}case"vex":{const s=this.timing(t,e,.7);await n.aim("R",.25),await $t(s.w?Math.max(.05,s.w-.15):.12);const r=await s.p;W("shot");const a=this.muzzle(t),o=e.actor.point(.6);yi(a,16732067,1.4),ei(a,o,16732067,.05,.2),n.group.position.x-=n.dir*.25,ce(n.group.position,{x:n.home.x},.3,oe.outQuad);const l=e.st.mark>0?2.4:1.2;await this.dealDamage(t,e,l,{crit:.35,q:r}),await $t(.25),await n.lower("R");break}}}async heroSupport(t,e){const n=t.actor;switch(e!=null&&e.alive||(e=t),t.id){case"borin":{await n.raiseBoth(.18),W("shield");const s=t.maxHp*.3;si(e.actor.point(.6),7329535,18),this.addShield(e,s),t.st.taunt=1,me(t.actor.point(1.35),"SPOTT!","status"),await $t(.35),n.lower("R"),n.lower("L");break}case"flint":{await n.raiseBoth(.15),W("buff"),hn(.1),e.st.atkUp=2,me(e.actor.point(1.2),"+40% ANGRIFF","status"),si(e.actor.point(.6),16742970,20),e.actor.flash(16742970,.8),await $t(.35),n.lower("R"),n.lower("L");break}case"lyra":{await n.aim("R",.2),W("heal"),ei(this.muzzle(t),e.actor.point(.55),7208880,.1,.4),await $t(.1),this.heal(e,t.atk*2*(t.st.atkUp>0?1.4:1)),e.st.burn=0,e.st.stun=0,e.actor.stunned=!1,await $t(.3),n.lower("R");break}case"kipp":{await n.swing("R",.12,.08),W("metal"),e.st.spikes=2,Gn(e.actor.point(.6),11599792,18,4),me(e.actor.point(1.2),"STACHELPANZER","status"),e.actor.flash(10354589,.6),await $t(.3),n.lower("R");break}case"vex":{await n.aim("R",.15),W("swoosh"),zn(e.actor.point(.4),10129336,14,1,.9),e.st.dodge=2,me(e.actor.point(1.2),"NEBEL","status"),await $t(.35),n.lower("R");break}}}stun(t){!t.alive||t.boss&&Math.random()<.5||(t.st.stun=1,t.actor.stunned=!0,me(t.actor.point(1.3),"BETÄUBT","status"))}async ultimate(t){const e=t.actor,n=Ve[t.id];W("turbo"),await this.stage.focus(e.point(.5),.45,.3);const s=this.isHuman(t.side)&&rt.settings.timing,[,r]=await Promise.all([this.hud.cutIn(t,n.ult.name,s?1.9:1),s?this.hud.mash(1.8):0]);this.ultSrc=t,this.ultPower=1+Math.min(r,12)/12*.4,this.isHuman(t.side)&&ai("ult");const a=this.foes(t);switch(t.id){case"borin":{const o=a.reduce((l,c)=>l+c.actor.group.position.x,0)/a.length-e.dir*1.2;this.stage.unfocus(.5),await e.raiseBoth(.15),await e.jump(4.2,.75,o),W("stomp"),W("boom"),hn(.9),Si("#fff2c0",200,.5),$i(e.group.position,36,9),Wi(new A(o,.3,0),1);for(const l of a)this.dealDamage(t,l,1.2,{big:!0}),l.alive&&this.stun(l),ce(l.actor.group.position,{y:.8},.15,oe.outQuad).then(()=>ce(l.actor.group.position,{y:0},.3,oe.outBounce));await $t(.6),e.lower("R"),e.lower("L"),await e.jump(1.5,.5,e.home.x);break}case"flint":{this.stage.unfocus(.5),await e.raiseBoth(.12),W("rocket"),zn(e.point(.2),8945808,12,2,.8),await ce(e.group.position,{y:9},.45,oe.inQuad);for(let o=0;o<3;o++){const l=this.foes(t);if(!l.length)break;await Promise.all(l.map(async(c,h)=>{await $t(h*.07);const u=Uh(),f=c.actor.point(.4),p=new A(f.x-e.dir*3+_t(-1,1),10,f.z);W("rocket"),await hr(u,p,f,{dur:.38,arc:0,trailFn:g=>{Bi(g,16747050,.28,.25),Bi(g,7829367,.35,.6,"puff")}}),Wi(f,.7),W("boom"),hn(.3),await this.dealDamage(t,c,.55,{big:!0}),c.alive&&(c.st.burn=2,c.st.burnDmg=t.atk*.3)})),await $t(.1)}e.group.position.x=e.home.x,await ce(e.group.position,{y:0},.4,oe.outBounce),W("land"),e.lower("R"),e.lower("L");break}case"lyra":{await e.raiseBoth(.2),await ce(e.group.position,{y:1.2},.35,oe.outQuad),W("heal"),W("shield"),Si("#b6ffe6",250,.45),ba(e.point(.6),7208880);for(const o of this.allies(t))this.heal(o,o.maxHp*.4*this.ultPower),this.addShield(o,o.maxHp*.15),o.st.burn=0,o.st.stun=0,o.actor.stunned=!1;await $t(.6),await this.stage.unfocus(.4),await ce(e.group.position,{y:0},.35,oe.inOutQuad),e.lower("R"),e.lower("L");break}case"kipp":{this.stage.unfocus(.5),await e.raiseBoth(.2);const o=Ih(.7),l=a.reduce((h,u)=>h+u.actor.group.position.x,0)/a.length,c=new A(l,.7,0);W("throw"),await hr(o,e.point(1.2),c,{dur:.9,arc:4.5,spin:5,trailFn:h=>Bi(h,16757290,.3,.3)}),W("boom"),W("stomp"),await Lh(.3,.25),Wi(c,2),hn(1),Si("#ffd27a",250,.6);for(const h of a)this.dealDamage(t,h,2,{big:!0});await $t(.8),e.lower("R"),e.lower("L");break}case"vex":{this.stage.unfocus(.5);for(const o of a)o.st.mark=2,me(o.actor.point(1.3),"MARKIERT","status"),si(o.actor.point(.6),16732067,10);W("buff"),await $t(.4),await e.aim("R",.15);for(const o of a){if(!o.alive)continue;W("shot");const l=this.muzzle(t),c=o.actor.point(.6);yi(l,16732067,1.4),ei(l,c,16732067,.06,.2),await this.dealDamage(t,o,1,{crit:.5}),await $t(.18)}await e.lower("R");break}}this.ultSrc=null,this.stage.focusState&&!this.killcam&&await this.stage.unfocus(.3)}async sheepAct(t){var n;const e=t.actor;switch(t.ai){case"melee":{const s=this.pickTarget(t);await this.meleeRun(t,s);const r=this.timing(t,s);await e.swing("R",r.w??.18,.1),await this.dealDamage(t,s,1,{melee:!0,q:await r.p}),await $t(.1),await e.goHome();break}case"charge":{const s=this.pickTarget(t,"front");await e.swing();const r=this.timing(t,s,.7);await this.meleeRun(t,s,r.w?r.w+.1:null),await this.dealDamage(t,s,1.25,{melee:!0,big:!0,q:await r.p}),$i(s.actor.group.position,10,3),await $t(.1),await e.goHome();break}case"ranged":{const s=this.pickTarget(t);await e.swing(),W("throw");const r=new Zt(new Xl(.16,0),Rt(9078144,{rough:.9,flat:!0})),a=this.timing(t,s,.7);await hr(r,e.point(.6,.4),s.actor.point(.6),{dur:a.w?a.w+.1:.45,arc:1.6,spin:12}),await this.dealDamage(t,s,1,{q:await a.p});break}case"healer":{const s=this.allies(t).filter(r=>r.hp/r.maxHp<.65).sort((r,a)=>r.hp/r.maxHp-a.hp/a.maxHp)[0];if(s)await e.swing(),W("heal"),ei(e.point(.9,.5),s.actor.point(.6),13855743,.1,.35),await $t(.1),this.heal(s,t.atk*1.6);else{const r=this.pickTarget(t),a=this.timing(t,r);await e.swing("R",a.w??.18,.1);const o=await a.p;W("laser"),ei(e.point(.9,.5),r.actor.point(.6),13855743,.1,.3),si(r.actor.point(.6),13855743,14),await this.dealDamage(t,r,.6,{q:o}),r.alive&&!dr(o)&&(r.st.burn=2,r.st.burnDmg=t.atk*.4,me(r.actor.point(1.3),"VERFLUCHT","status"))}break}case"bomber":{if(t.st.fuse<=0){t.st.fuse=1,W("chestShake"),me(e.point(1.3),"ZÜNDET!","status"),(n=e.rig.extra.spark)==null||n.scale.setScalar(2),e.flash(16734746,1),await e.squashTo(.8,.1),await e.squashTo(1,.2);break}const s=this.pickTarget(t);await this.meleeRun(t,s),e.flash(16777215,1);const r=this.timing(t,s);await e.squashTo(1.35,r.w?r.w+.1:.12);const a=await r.p;W("boom"),Wi(e.point(.5),1.3),hn(.6),await this.dealDamage(t,s,1.6,{big:!0,q:a});for(const o of this.foes(t))o!==s&&this.dealDamage(t,o,.5,{q:a});t.hp=0,e.group.visible=!1,t.alive=!1,e.alive=!1,this.stats.kills++,ai("sheep");break}case"assassin":{const s=this.pickTarget(t,"low");zn(e.point(.4),2894389,10,1,.7),W("swoosh"),e.group.visible=!1,await $t(.2);const r=this.meleeSpot(t,s);e.group.position.set(r.x,0,r.z),e.group.visible=!0,zn(e.point(.4),2894389,10,1,.7);const a=this.timing(t,s,.5);await e.swing("R",a.w??.18,.1),await this.dealDamage(t,s,1,{melee:!0,q:await a.p}),await $t(.15),zn(e.point(.4),2894389,8,1,.6),e.group.position.copy(e.home),zn(e.point(.4),2894389,8,1,.6);break}case"freezer":{const s=this.pickTarget(t),r=this.timing(t,s);await e.swing("R",r.w??.18,.1);const a=await r.p;W("laser"),ei(e.point(.7,.5),s.actor.point(.55),10479871,.14,.35),await $t(.1),si(s.actor.point(.6),13628415,16),await this.dealDamage(t,s,.9,{q:a}),s.alive&&!dr(a)&&Math.random()<.35&&this.stun(s);break}case"runner":{if(t.turns===0){W("baa"),me(e.point(1.3),"MÄH-HAHA!","status"),await e.jump(.9,.35);break}me(e.point(1.3),"TSCHÜSS!","status"),W("swoosh"),await e.walkTo(e.x+10,e.group.position.z,.8,{run:!0}),t.alive=!1,e.alive=!1,e.group.visible=!1;break}case"boss_bock":await this.bossBock(t);break;case"boss_hexe":await this.bossHexe(t);break;case"boss_baron":await this.bossBaron(t);break}t.turns++}middle(t){const e=this.foes(t);return e[Math.floor(e.length/2)]}async bossBock(t){const e=t.actor;if(t.turns%3===0){me(e.point(1.1),"STAMPFEN!","status");const n=this.timing(t,this.middle(t),.8);await e.jump(2.2,n.w?Math.max(.3,n.w-.16):.55);const s=await n.p;W("stomp"),hn(.8),$i(e.group.position,34,8);for(const r of this.foes(t))this.dealDamage(t,r,.8,{big:!0,q:s}),r.alive&&!dr(s)&&Math.random()<.3&&this.stun(r);await $t(.5)}else{const n=this.pickTarget(t,"front");await e.swing();const s=this.timing(t,n,.7);await this.meleeRun(t,n,s.w?s.w+.1:null),await this.dealDamage(t,n,1.4,{melee:!0,big:!0,q:await s.p}),$i(n.actor.group.position,14,4),await $t(.15),await e.goHome()}}async bossHexe(t){const e=t.actor,n=t.turns%3;if(n===1&&this.side("right").length<3){me(e.point(1.1),"HERBEI, MEINE LÄMMER!","status"),await e.swing(),W("baa"),si(e.point(.9,.5),9305946,26);const s=this.side("right").length===1?["bombe","wolle"]:["wolle"];await this.spawnWave(s.map(r=>({kind:"sheep",id:r,level:this.enemyLevel,mul:t.mul})))}else if(n===0){me(e.point(1.1),"FLUCH!","status");const s=this.timing(t,this.middle(t),.7);await e.swing("R",s.w??.18,.1);const r=await s.p;W("laser"),Si("#3a1f5a",250,.4);for(const a of this.foes(t))si(a.actor.point(.6),9305946,12),this.dealDamage(t,a,.5,{q:r}),a.alive&&!dr(r)&&(a.st.burn=2,a.st.burnDmg=t.atk*.35);await $t(.5)}else{const s=this.pickTarget(t,"low"),r=this.timing(t,s);await e.swing("R",r.w??.18,.1);const a=await r.p;W("laser"),ei(e.point(1,.5),s.actor.point(.55),9305946,.2,.4),await this.dealDamage(t,s,1.3,{big:!0,q:a})}}async bossBaron(t){const e=t.actor,n=t.turns%3;if(n===0){me(e.point(1.1),"LASER-WOLLE!","status");const s=this.timing(t,this.middle(t),.75);await e.squashTo(.85,s.w?s.w+.1:.2);const r=await s.p;W("laser");const a=this.muzzle(t);for(const o of this.foes(t))ei(a,o.actor.point(.55),16726843,.18,.45),this.dealDamage(t,o,.85,{q:r});hn(.4),await e.squashTo(1,.2),await $t(.4)}else if(n===1){me(e.point(1.1),"RAKETEN!","status");for(let s=0;s<3;s++){const r=this.pickTarget(t);if(!r||this.over)break;const a=Uh(16726843),o=r.actor.point(.45);W("rocket");const l=this.timing(t,r,.6);await hr(a,this.muzzle(t),o,{dur:l.w?l.w+.1:.4,arc:2.5,trailFn:c=>{Bi(c,16726843,.25,.25),Bi(c,6710886,.3,.5,"puff")}}),Wi(o,.6),W("boom"),await this.dealDamage(t,r,.7,{big:!0,q:await l.p}),await this.cleanupDead()}}else{me(e.point(1.1),"REPARATUR!","status"),W("shield"),this.heal(t,t.maxHp*.04),this.addShield(t,t.maxHp*.08);const s=this.pickTarget(t,"front");await this.meleeRun(t,s);const r=this.timing(t,s);await e.swing("R",r.w??.18,.1),await this.dealDamage(t,s,1.2,{melee:!0,big:!0,q:await r.p}),await e.goHome()}}async finish(t){this.over=!0,this.inputSide=null;for(const s of this.units)s.actor.setRing(null);const e=this.units.filter(s=>s.side==="left"&&!s.alive).length,n=t?e===0?3:e===1?2:1:0;return t?(W("victory"),Ku(new A(-3,3,0),70),this.side("left").forEach((s,r)=>s.actor.celebrate(r*.12))):this.fled||(W("defeat"),this.side("right").forEach((s,r)=>{var a,o;return(o=(a=s.actor).celebrate)==null?void 0:o.call(a,r*.12)})),await Ei(t?1.4:1),{win:t,stars:n,waves:this.wavesCleared,bonusCoins:this.bonusCoins,maxCombo:this.maxCombo,fled:this.fled,dead:e,rounds:this.round,kills:this.stats.kills,leftIds:this.units.filter(s=>s.side==="left").map(s=>s.id),winner:t?"left":"right"}}flee(){var t;this.fled=!0,this.over=!0,this.busy||(t=this.endHumanTurn)==null||t.call(this)}}function dr(i){return(i==null?void 0:i.kind)==="def"&&i.grade==="perfect"}function Ih(i){const t=new It;return t.add(Ft(i,Rt(2368556,{metal:.6,rough:.3}),.02)),t.add(k(ge(i*.12,i*.12,i*.6,Rt(9071162),0),0,i*1.1,0)),t.add(k(Ft(i*.25,Ie(16757290,3.5),0),0,i*1.45,0)),t}function Uh(i=14830127){const t=new It,e=Vt(ge(.09,.09,.5,Rt(i,{metal:.4}),.012),0,0,Math.PI/2),n=k(Vt(dn(.09,.2,Rt(16761405),.01),0,0,-Math.PI/2),.35,0,0);return t.add(e,n),t}function jt(i,t="",e=""){const n=document.createElement(i);return t&&(n.className=t),e&&(n.innerHTML=e),n}function Pt(i){return String(i).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function xe(i){return Math.round(i).toLocaleString("de-DE")}function El(i,t,e,n=900){const s=performance.now();return new Promise(r=>{const a=o=>{const l=Math.min(1,(o-s)/n),c=1-(1-l)**3;i.textContent=xe(t+(e-t)*c),l<1?requestAnimationFrame(a):r()};requestAnimationFrame(a)})}function ns(i,t="",e=null){const n=jt("div","modal-back"),s=jt("div","modal "+t,i);n.appendChild(s),document.getElementById("ui").appendChild(n),requestAnimationFrame(()=>n.classList.add("show"));let r=!1;const a=()=>{r||(r=!0,e==null||e(),n.classList.remove("show"),setTimeout(()=>n.remove(),250))};return n.addEventListener("pointerdown",o=>{o.target===n&&a()}),{back:n,box:s,close:a}}const gr=i=>new Promise(t=>setTimeout(t,i)),Pe="#f0b83a",tn="#cf4d30",Je="#aeb7ba",Rn="#5b6468",fr="#4b8fb5",da="#6fa544",Fe="#f3e8cf",fa="#8c5f38",Ro="#3fa79a",et=(i,t="none",e="")=>`<path d="${i}" fill="${t}" ${e}/>`,Te=(i,t,e,n="none")=>`<circle cx="${i}" cy="${t}" r="${e}" fill="${n}"/>`,fe=(i,t,e,n,s,r=1.5)=>`<rect x="${i}" y="${t}" width="${e}" height="${n}" rx="${r}" fill="${s}"/>`,ni=i=>`<path d="${i}" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2"/>`,Nh=i=>Te(10,14,5.5,i)+Te(17,11,6,i)+Te(23,15,5.5,i)+Te(16,18,7,i)+et("M11 24v4M20 24v4")+et("M5 14c0-3 2-4 4-4s4 2 4 5-1 6-4 6-4-4-4-7z",Rn),Co=(i,t)=>et("M9 3h5l3 8h-5zM23 3h-5l-3 8h5z",tn)+Te(16,20,9,i)+t,Z_={coin:Te(16,16,12,Pe)+Te(16,16,7.5,"#d99a22")+et("M16 12.5v7M13.5 16h5")+ni("M8 12a9 9 0 0 1 5-4.5"),gem:et("M9 6h14l6 8-13 14L3 14z",Ro)+et("M3 14h26M11 14l5 14 5-14-3-8h-4z","#66c9bb")+ni("M10 9l-2 3"),trophy:et("M9 7H4c0 6 2 8 6 9M23 7h5c0 6-2 8-6 9")+et("M9 4h14v9c0 5-3 8-7 8s-7-3-7-8z",Pe)+et("M14 21h4v4h-4z",Pe)+fe(9,25,14,4,fa)+ni("M12.5 8v5"),star:et("M16 3l4 8.5 9 1.2-6.6 6.3 1.7 9.2L16 23.6l-8.1 4.6 1.7-9.2L3 12.7l9-1.2z",Pe),chest:fe(4,14,24,14,fa)+et("M4 14c0-6 3-9 7-9h10c4 0 7 3 7 9z","#a8733f")+et("M10 5v23M22 5v23")+fe(13,12,6,7,Pe),robot:et("M16 8V4")+Te(16,3.5,1.8,tn)+fe(5,8,22,18,fr,4)+fe(8.5,12,15,7,"#23282b",3)+Te(12.5,15.5,1.6,Fe)+Te(19.5,15.5,1.6,Fe)+et("M11 23h10")+fe(2,13,3,7,Pe)+fe(27,13,3,7,Pe),list:fe(6,5,20,24,Fe,2)+fe(11,2.5,10,5.5,Je)+et("M10 14l2 2 3-4M10 22l2 2 3-4M18 14h4M18 22h4"),calendar:fe(4,6,24,22,Fe,2)+et("M4 13h24V8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z",tn)+et("M10 3v6M22 3v6")+fe(13,17,6,6,Pe,1),gear:et("M13.5 3h5l.8 3.6 2.6 1.1 3.2-2 3.4 3.5-2 3.1 1.1 2.7 3.4.8v4.6l-3.5.9-1.1 2.6 1.9 3.1-3.4 3.4-3.1-1.9-2.6 1-.8 3.5h-4.9l-.8-3.5-2.7-1.1-3 2-3.5-3.5 2-3-1.1-2.6L1.4 20v-4.8l3.4-.8 1.1-2.7-1.9-3 3.4-3.4 3 1.9 2.6-1.1z",Je,'transform="translate(1.2 .6) scale(.93)"')+Te(16,16.6,4.5,"#23282b"),map:et("M3 7l8-3 10 3 8-3v21l-8 3-10-3-8 3z",Fe)+et("M11 4v21M21 7v21")+et("M6 20c4-6 6 0 9-5s4-3 6-5","none",'stroke-dasharray="2.5 3"')+et("M23.5 10l3 3M26.5 10l-3 3","none",`style="stroke:${tn}"`),storm:et("M4 5h24l-3 5H7z",Je)+et("M8 12h17l-4 5H12z",Je)+et("M12 19h11l-5 4h-5z",Je)+et("M14 25h6l-6 5z",Je)+ni("M9 7.5h9"),swords:et("M4 4l5 1 14 15-3 3L5 9z",Je)+et("M28 4l-5 1L9 20l3 3L27 9z",Je)+et("M5 19l8 8M27 19l-8 8","none",'stroke-width="4"')+et("M8 24l-4 4M24 24l4 4","none",`style="stroke:${fa};stroke-width:5"`),heart:et("M16 28C6 21 3 16 3 11.5 3 7.5 6 5 9.5 5c3 0 5 1.5 6.5 4 1.500-2.500 3.500-4 6.500-4C26 5 29 7.500 29 11.500 29 16 26 21 16 28z",tn)+ni("M7 12c0-2 1-3 2.500-3"),power:et("M4 23c0-7 3-13 6-18l6 2-1 5-3-1-1 5c5-4 12-3 14 2 2 6-3 9-9 9H9c-3 0-5-1-5-4z",Pe)+et("M11 16c2 0 4 1 5 3"),lock:et("M10 14v-4a6 6 0 0 1 12 0v4","none",`style="stroke:${Je};stroke-width:4"`)+fe(6,14,20,15,Rn,3)+Te(16,20,2.2,"#23282b")+et("M16 21v4"),ram:et("M12 10C5 5 1 11 3 16s8 5 8 0-5-4-5-1M20 10c7-5 11 1 9 6s-8 5-8 0 5-4 5-1",Pe)+et("M10 9h12l-1 12-5 8-5-8z",Rn)+et("M13 15l2 1M19 15l-2 1","none",`style="stroke:${Fe}"`),hammer:et("M14 12l4 0 0 18-4 0z",fa)+fe(4,4,21,10,fr,2)+fe(23,3,5,12,Pe,1.5)+ni("M7.500 7h10"),shield:et("M16 3l11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z",fr)+et("M16 3v26C10 26 5 22 5 15V7z","#76b2d1")+et("M16 10v10M12 14h8","none",`style="stroke:${Pe};stroke-width:3.500"`),fist:fe(2,12,7,11,Rn)+et("M9 9c0-2 2-3 4-3h11c3 0 5 2 5 5v8c0 4-3 7-7 7h-9c-2 0-4-1-4-4z",tn)+et("M15 6v7M20 6v7M25 7v6M15 13h14M9 17h9"),horn:et("M4 13h6l14-8v22L10 19H4z",Pe)+et("M8 19l2 8h4l-2-7z",Rn)+et("M27 12c2 2 2 6 0 8"),prism:et("M16 4l11 21H5z",Ro)+et("M16 4v21H5z","#7fd3c8")+et("M1 17l9-2M23 14l8-3M24 18h7"),wrench:et("M20 3c-5 1-8 6-6 11L3 25l4 4 11-11c5 2 10-1 11-6l-5 2-4-4z",Je)+ni("M9 21l6-6"),bomb:Te(14,19,10,"#3a4245")+et("M20 11l3-3c2-2 4-1 5 1")+et("M28 5v5M25.500 7.500h5","none",`style="stroke:${Pe}"`)+ni("M8 17c0-2 1-4 3-5"),spikes:et("M16 2l3 7 7-3-3 7 7 3-7 3 3 7-7-3-3 7-3-7-7 3 3-7-7-3 7-3-3-7 7 3z",da)+Te(16,16,4.5,Rn),target:Te(16,16,13,Fe)+Te(16,16,8.5,tn)+Te(16,16,3.5,Fe)+et("M16 0v6M16 26v6M0 16h6M26 16h6"),fog:et("M7 18c-4 0-5-7 1-8 1-6 10-7 12-1 6-1 8 9 2 9z",Je)+et("M4 23h17M10 28h18"),fire:et("M17 2c1 6 9 9 9 17 0 6-4 10-10 10S6 25 6 19c0-4 2-6 4-9 1 2 2 3 3 4 2-3 4-7 4-12z",tn)+et("M16 16c1 3 4 4 4 8 0 3-2 5-4 5s-4-2-4-5c0-3 3-4 4-8z",Pe),bolt:et("M19 2L6 18h8l-3 12 15-18h-9z",Pe),stun:Te(16,18,10,Fe)+et("M11 15l4 4M15 15l-4 4M18 15l4 4M22 15l-4 4M12 24c2-2 6-2 8 0")+et("M5 6l3 3M16 3v3M27 6l-3 3","none",`style="stroke:${Pe}"`),taunt:et("M4 5h24v17H16l-7 7v-7H4z",tn)+et("M16 9v6M16 18v.500","none",`style="stroke:${Fe};stroke-width:3.500"`),up:et("M16 3l11 12h-6v13H11V15H5z",da),timer:fe(13,1.5,6,4,Rn)+Te(16,18,11.5,Fe)+et("M16 18V10M16 18l5 3"),magnet:et("M5 4h8v13a3 3 0 0 0 6 0V4h8v13a11 11 0 0 1-22 0z",tn)+et("M5 4h8v6H5zM19 4h8v6h-8z",Fe),blast:et("M16 1l3 8 8-4-4 8 8 3-8 3 4 8-8-4-3 8-3-8-8 4 4-8-8-3 8-3-4-8 8 4z",Pe)+Te(16,16,5,tn),chain:fe(2,10,14,11,Je,5.5)+fe(16,10,14,11,Je,5.5)+fe(6,13.5,6,4,"#23282b",2)+fe(20,13.5,6,4,"#23282b",2)+fe(11,13.5,10,4,Pe,2),shears:et("M8 3l10 17-3 3L6 7zM24 3L14 20l3 3 9-16z",Je)+Te(10,25,4,tn)+Te(22,25,4,tn),battery:fe(12,2,8,4,Rn)+fe(7,5,18,25,da,3)+et("M17 10l-5 8h4l-1 7 6-9h-4z",Pe),sheep:Nh(Fe),goldsheep:Nh(Pe),bolthead:et("M10 4h12l6 12-6 12H10L4 16z",Je)+Te(16,16,5,Rn)+ni("M11 7h7"),bronze:Co("#c17f4a",et("M16 16v8")),silver:Co("#cfd6d8",et("M14 16v8M18 16v8")),goldmedal:Co(Pe,et("M13 16v8M16 16v8M19 16v8")),platin:et("M16 2l12 7v14l-12 7-12-7V9z","#9fc7cf")+Te(16,16,5,Fe),diamond:et("M9 5h14l6 9-13 14L3 14z",fr)+et("M3 14h26M11 14l5 14 5-14","#7db7d6"),crown:et("M4 26L3 9l7 6 6-11 6 11 7-6-1 17z",Pe)+Te(16,20,2.5,tn),check:et("M4 17l8 8L28 7","none",'style="stroke:#23282b;stroke-width:9"')+et("M4 17l8 8L28 7","none",`style="stroke:${da};stroke-width:4.500"`),reload:et("M26 13A11 11 0 1 0 27 19","none",'style="stroke:#23282b;stroke-width:8"')+et("M26 13A11 11 0 1 0 27 19","none",`style="stroke:${Fe};stroke-width:4"`)+et("M20 14h10V4z",Fe),duo:fe(3,7,12,14,fr,3)+fe(17,7,12,14,tn,3)+et("M7 12v2M11 12v2M21 12v2M25 12v2")+et("M5 27h8M19 27h8"),scrap:et("M8 10h16l-2 19H10z",Rn)+et("M5 9h22M12 9V5h8v4M13.500 14l.500 10M18.500 14l-.500 10"),hand:et("M12 30l-7-9c-2-3 1-5 3-3l3 3V5c0-3 5-3 5 0v9c1-2 4-2 5 0 1-1 4-1 4 1 2-1 4 0 4 2v6l-3 7z",Fe),phone:fe(10,3,12,22,Rn,2)+fe(12,6,8,14,Ro,1)+et("M5 22c2 5 6 7 11 7M16 26l3 3-3 3"),pause:fe(7,5,6.5,22,Fe)+fe(18.5,5,6.5,22,Fe)};function at(i){return`<svg class="ico" viewBox="0 0 32 32" aria-hidden="true"><g stroke="#1d2123" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${Z_[i]||""}</g></svg>`}class J_{constructor(t,{onPause:e,onAuto:n,onSpeed:s,speed:r=1}={}){this.root=t,this.cb={onPause:e,onAuto:n,onSpeed:s},this.bars=new Map,t.innerHTML=`
      <div class="hud-fx"></div>
      <div class="hud-bars"></div>
      <svg class="hud-drag"><defs><marker id="arrowhead" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#fff"/></marker></defs><line x1="0" y1="0" x2="0" y2="0" marker-end="url(#arrowhead)"/></svg>
      <div class="hud-top">
        <button class="hbtn hud-pause" aria-label="Pause">${at("pause")}</button>
        <div class="hud-wave"></div>
        <div class="hud-right">
          <button class="hbtn hud-auto">AUTO</button>
          <button class="hbtn hud-speed">1×</button>
        </div>
      </div>
      <div class="hud-toast"></div>
      <div class="hud-banner"><div class="hb-main"></div><div class="hb-sub"></div></div>
      <div class="hud-card"></div>
      <button class="turbo turbo-left"><svg viewBox="0 0 100 100"><circle class="tb-bg" cx="50" cy="50" r="44"/><circle class="tb-fill" cx="50" cy="50" r="44"/></svg><span class="tb-icon">${at("bolt")}</span><span class="tb-label">TURBO</span></button>
      <button class="turbo turbo-right"><svg viewBox="0 0 100 100"><circle class="tb-bg" cx="50" cy="50" r="44"/><circle class="tb-fill" cx="50" cy="50" r="44"/></svg><span class="tb-icon">${at("bolt")}</span><span class="tb-label">TURBO</span></button>
      <div class="hud-dialog"></div>
      <div class="hud-tutorial"><div class="tut-hand">${at("hand")}</div><div class="tut-text"></div></div>
      <div class="hud-cutin"></div>
      <div class="hud-combo"><b></b><span>KOMBO</span><em></em></div>
      <div class="hud-shout"></div>
      <div class="hud-rings"></div>
      <div class="hud-mash"><b>TIPPEN! TIPPEN!</b><div><i></i></div></div>
      <div class="hud-bubbles"></div>
      <div class="hud-input"></div>
    `,this.$=a=>t.querySelector(a),X_(this.$(".hud-fx")),this.$(".hud-pause").onclick=()=>{var a,o;W("click"),(o=(a=this.cb).onPause)==null||o.call(a)},this.$(".hud-auto").onclick=()=>{var l,c;W("click");const o=((l=this.battle)==null?void 0:l.inputSide)||(((c=this.battle)==null?void 0:c.mode)==="duel"?null:"left")||"left";this.battle&&(this.battle.auto[o]=!this.battle.auto[o],this.battle.mode!=="duel"&&(this.battle.auto.left=this.battle.auto[o]),this.$(".hud-auto").classList.toggle("on",this.battle.auto[o]),this.battle.checkHumanDone())},this.speed=r,this.$(".hud-speed").textContent=r+"×",this.$(".hud-speed").onclick=()=>{var a,o;W("click"),this.speed=this.speed===1?2:this.speed===2?3:1,this.$(".hud-speed").textContent=this.speed+"×",(o=(a=this.cb).onSpeed)==null||o.call(a,this.speed)};for(const a of["left","right"])this.$(`.turbo-${a}`).onclick=()=>{var o;((o=this.battle)==null?void 0:o.inputSide)===a?this.battle.armTurbo():W("error")};this.setupInput(),this.onKey=a=>{(a.code==="Space"||a.code==="Enter")&&!a.repeat&&this.quickTap&&(a.preventDefault(),this.quickTap())},window.addEventListener("keydown",this.onKey),this.frame=()=>this.update(),bt.onFrame.add(this.frame)}destroy(){bt.onFrame.delete(this.frame),window.removeEventListener("keydown",this.onKey),this.battle=null,this.dead=!0,this.root.innerHTML=""}attach(t){this.battle=t,this.$(".turbo-right").style.display=t.controllers.right==="human"?"":"none",this.$(".turbo-left").style.display=t.controllers.left==="human"?"":"none",this.showTurbo("left",0),this.showTurbo("right",0)}async ring(t,e,n,s=1){if(this.dead)return"none";const r=jt("div",`tring ${e}`,'<i class="tr-out"></i><i class="tr-in"></i>');this.$(".hud-rings").appendChild(r);const a=r.querySelector(".tr-out");let o=0,l=null;this.quickTap=()=>{if(o<.12||l)return;const u=n-o;l=u<=.085*s?"perfect":u<=.2*s?"good":"miss"};const c=this.quickTap;await Ys(u=>{o+=u/$n.v;const f=Cn(t.actor.point(.5));return r.style.transform=`translate(${f.x}px, ${f.y}px)`,a.style.transform=`scale(${1+Math.max(0,1-o/n)*2.4})`,r.classList.toggle("hot",n-o<.2*s),!!l||o>=n+.1||this.dead}),this.quickTap===c&&(this.quickTap=null),l??(l="none"),r.classList.add("done",l);const h={atk:{perfect:"PERFEKT!",good:"GUT!",miss:"ZU FRÜH"},def:{perfect:"BLOCK!",good:"ABGEWEHRT",miss:"ZU FRÜH"}}[e][l];return h&&me(t.actor.point(1.45),h,"grade "+l+" "+e),setTimeout(()=>r.remove(),300),l}async mash(t){if(this.dead)return 0;const e=this.$(".hud-mash"),n=e.querySelector("i");let s=0;return n.style.width="0%",e.classList.add("show"),this.quickTap=()=>{s++,W("mash"),hn(.05+s*.01),n.style.width=Math.min(100,s/12*100)+"%",e.classList.toggle("max",s>=12)},await Ei(t),this.quickTap=null,e.classList.remove("show","max"),s}showCombo(t,e){const n=this.$(".hud-combo");if(n){if(t<2){n.classList.remove("show");return}n.querySelector("b").textContent=t+"×",n.querySelector("em").textContent=`+${Math.round(e*100)} % Schaden`,n.style.setProperty("--heat",Math.min(1,t/15)),n.classList.remove("bump"),n.offsetWidth,n.classList.add("show","bump")}}shout(t){const e=this.$(".hud-shout");e&&(e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"))}hint(t){var n;if(this.dead)return;const e=jt("div","hud-hint",Pt(t));(n=this.root.querySelector(".hud-hint"))==null||n.remove(),this.root.appendChild(e),setTimeout(()=>e.remove(),1900)}removeUnit(t){var e;(e=this.bars.get(t.uid))==null||e.node.remove(),this.bars.delete(t.uid)}ensureBar(t){let e=this.bars.get(t.uid);if(e)return e;const n=jt("div",`ubar ${t.side} ${t.boss?"boss":""}`);return n.innerHTML=`
      <div class="ub-name">${Pt(t.name)} <span class="ub-lvl">${t.level}</span></div>
      <div class="ub-hp"><div class="ub-lag"></div><div class="ub-fill"></div><div class="ub-shield"></div><span class="ub-num"></span></div>
      <div class="ub-status"></div>`,this.$(".hud-bars").appendChild(n),e={node:n,fill:n.querySelector(".ub-fill"),lag:n.querySelector(".ub-lag"),shield:n.querySelector(".ub-shield"),num:n.querySelector(".ub-num"),status:n.querySelector(".ub-status"),lagV:1},this.bars.set(t.uid,e),e}refreshStatus(){if(this.battle)for(const t of this.battle.units){const e=this.ensureBar(t),n=Math.max(0,t.hp/t.maxHp);e.fill.style.width=n*100+"%",e.fill.classList.toggle("low",n<.3),e.shield.style.width=Math.min(1,t.shield/t.maxHp)*100+"%",e.num.textContent=`${Math.ceil(t.hp)}${t.shield>0?" +"+Math.round(t.shield):""}`;const s=[];(t.st.stun>0||t.skipStun)&&s.push(`<i title="Betäubt">${at("stun")}</i>`),t.st.burn>0&&s.push(`<i title="Brennt">${at("fire")}</i>`),t.st.mark>0&&s.push(`<i title="Markiert">${at("target")}</i>`),t.st.taunt>0&&s.push(`<i title="Spott">${at("taunt")}</i>`),t.st.atkUp>0&&s.push(`<i title="Angriff +40 %">${at("up")}</i>`),t.st.dodge>0&&s.push(`<i title="Ausweichen">${at("fog")}</i>`),t.st.spikes>0&&s.push(`<i title="Stachelpanzer">${at("spikes")}</i>`),t.st.fuse>0&&s.push(`<i title="Explodiert gleich!">${at("bomb")}</i>`);const r=s.join("");e.icons!==r&&(e.icons=r,e.status.innerHTML=r),e.node.classList.toggle("dead",!t.alive),e.node.classList.toggle("acted",t.side===this.battle.inputSide&&t.acted&&t.alive)}}update(){if(!this.battle)return;const t=[];for(const e of this.battle.units){const n=this.ensureBar(e),s=e.actor;if(!e.alive&&!s.group.visible){n.node.style.display="none";continue}n.node.style.display="";const r=Cn(s.point(1).setY(s.group.position.y+s.rig.height*(s.rig.kind==="sheep"?1:1.03)+.15)),a=n.w||(n.w=n.node.offsetWidth||112);let o=0;if(e.alive){for(let c=0;c<4;c++){const h=t.find(u=>Math.abs(u.x-r.x)<(u.w+a)/2+2&&Math.abs(u.y-(r.y-o))<34);if(!h)break;o=r.y-h.y+34}t.push({x:r.x,y:r.y-o,w:a})}n.shift=(n.shift??o)+(o-(n.shift??o))*.2,n.node.style.transform=`translate(${r.x}px, ${r.y-n.shift}px) translate(-50%, -100%)`;const l=Math.max(0,e.hp/e.maxHp);if(n.lagV+=(l-n.lagV)*.06,n.lagV<l&&(n.lagV=l),n.lag.style.width=n.lagV*100+"%",s.bubble){const c=Cn(s.point(1).setY(s.rig.height+.9));s.bubble.style.transform=`translate(${c.x}px, ${c.y}px) translate(${e.side==="left"?"-20%":"-80%"}, -100%)`}}if(this.tutTarget){const e=Cn(this.tutTarget.actor.point(.5));this.$(".tut-hand").style.transform=`translate(${e.x}px, ${e.y}px)`}}showTurbo(t,e){var a;const n=this.$(`.turbo-${t}`);if(!n)return;const s=n.querySelector(".tb-fill"),r=2*Math.PI*44;s.style.strokeDasharray=r,s.style.strokeDashoffset=r*(1-e/100),n.classList.toggle("full",e>=100),n.classList.toggle("armed",!!((a=this.battle)!=null&&a.turboArmed)&&this.battle.inputSide===t)}selectUnit(t){const e=this.$(".hud-card");if(!t||t.kind!=="robot"){e.classList.remove("show");return}const n=Ve[t.id];e.innerHTML=`
      <div class="hc-head" style="--c:${n.color}"><b>${Pt(n.name)}</b> <span>${Pt(n.role)}</span><button class="hc-x" aria-label="Abbrechen">✕</button></div>
      <div class="hc-row atk"><span class="hc-ic">${at(n.attack.icon)}</span><div><b>${Pt(n.attack.name)}</b> <em>Gegner antippen</em><p>${Pt(n.attack.desc)}</p></div></div>
      <div class="hc-row sup"><span class="hc-ic">${at(n.support.icon)}</span><div><b>${Pt(n.support.name)}</b> <em>Verbündeten antippen</em><p>${Pt(n.support.desc)}</p></div></div>`,e.querySelector(".hc-x").onclick=s=>{var r;s.stopPropagation(),(r=this.battle)==null||r.tap(null)},e.classList.add("show"),e.classList.toggle("right",t.side==="right")}toast(t){const e=this.$(".hud-toast");e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show")}waveLabel(t,e){this.$(".hud-wave").textContent=e===1/0?`Welle ${t}`:e>1?`Welle ${t}/${e}`:""}async banner(t,e="",n=.9,s="left"){const r=this.$(".hud-banner");r.querySelector(".hb-main").textContent=t,r.querySelector(".hb-sub").textContent=e,r.className="hud-banner show "+s,await Ei(n),r.classList.remove("show")}async cutIn(t,e,n=1){const s=Ve[t.id],r=this.$(".hud-cutin");r.innerHTML=`<div class="ci-band" style="--c:${s.color}"><div class="ci-name">${Pt(s.name)}</div><div class="ci-ult">${Pt(e)}</div></div>`,r.style.setProperty("--cut",n+"s"),r.className="hud-cutin show "+t.side,await Ei(n),r.classList.remove("show")}dialog(t){const e=this.$(".hud-dialog");return new Promise(n=>{let s=0,r=null;const a=()=>{var u,f;if(s>=t.length){e.classList.remove("show");for(const p of t)(u=p.unit)==null||u.actor.hideBubble();e.onclick=null,n();return}const o=t[s];for(const p of t)(f=p.unit)==null||f.actor.hideBubble();const l=o.who==="enemy";e.className="hud-dialog show "+(l?"right":"left"),e.innerHTML=`<div class="dl-name" style="--c:${o.color}">${Pt(o.name)}</div><div class="dl-text"></div><div class="dl-next">▶</div><button class="dl-skip">Überspringen</button>`,e.querySelector(".dl-skip").onclick=p=>{p.stopPropagation(),s=t.length,clearInterval(r),a()},o.unit&&(o.unit.actor.squashTo(.85,.08).then(()=>o.unit.actor.squashTo(1,.2)),o.who==="enemy"&&W("baa"));const c=e.querySelector(".dl-text");let h=0;clearInterval(r),r=setInterval(()=>{h+=2,c.textContent=o.text.slice(0,h),h>=o.text.length&&(clearInterval(r),r=null)},22),W("click")};e.onclick=()=>{if(r){clearInterval(r),r=null,e.querySelector(".dl-text").textContent=t[s].text;return}s++,a()},a()})}tutorial(t,e=null){const n=this.$(".hud-tutorial");n.querySelector(".tut-text").textContent=t,n.classList.add("show"),this.tutTarget=e,n.querySelector(".tut-hand").style.display=e?"":"none"}hideTutorial(){this.$(".hud-tutorial").classList.remove("show"),this.tutTarget=null}onHumanTurn(t,e){var r;const n=(r=e.level)==null?void 0:r.tut;if(!n||e.round>1||e.waveIndex>0)return;const s=e.side(t);n==="attack"?(this.tutorial("Tippe auf einen Roboter und dann auf ein Schaf, um anzugreifen!",s[0]),this.tutStep="attack"):n==="support"?this.tutorial("Tippe auf Borin und dann auf Flint: Borin gibt ihm einen Schild.",s.find(a=>a.id==="borin")):n==="turbo"&&(e.turbo[t]=100,this.showTurbo(t,100),this.tutorial("Der Turbo-Kern ist voll! Tippe auf den Turbo-Knopf und dann auf einen Roboter.",null))}setupInput(){const t=this.$(".hud-input"),e=this.$(".hud-drag line"),n=this.$(".hud-drag");let s=null;const r=(o,l)=>{if(!this.battle)return null;let c=null,h=1/0;for(const u of this.battle.units){if(!u.alive||!u.actor.group.visible)continue;const f=u.actor,p=Cn(f.point(0).setY(f.group.position.y)),g=Cn(f.point(1).setY(f.group.position.y+f.rig.height)),v=Math.max(40,p.y-g.y),m=Math.max(50,v*(u.kind==="sheep"?.9:.6)),d=p.x,_=(p.y+g.y)/2,b=Math.abs(o-d)/(m/2),x=Math.abs(l-_)/(v/2+10),D=Math.max(b,x);D<1.15&&D<h&&(c=u,h=D)}return c};t.addEventListener("pointerdown",o=>{var h;if(this.quickTap){this.quickTap();return}const l=this.battle;if(!l||!l.inputSide||l.busy)return;const c=r(o.clientX,o.clientY);if(s={x:o.clientX,y:o.clientY,unit:c,dragging:!1,hadSel:!!l.selected||l.turboArmed},!l.selected&&!l.turboArmed&&c&&l.canAct(c)){l.select(c),s.dragging=!0;const u=Cn(c.actor.point(.5));e.setAttribute("x1",u.x),e.setAttribute("y1",u.y),e.setAttribute("x2",u.x),e.setAttribute("y2",u.y)}(h=t.setPointerCapture)==null||h.call(t,o.pointerId)}),t.addEventListener("pointermove",o=>{if(!(s!=null&&s.dragging))return;if(Math.hypot(o.clientX-s.x,o.clientY-s.y)>12){n.classList.add("show"),e.setAttribute("x2",o.clientX),e.setAttribute("y2",o.clientY);const c=r(o.clientX,o.clientY);e.classList.toggle("enemy",!!c&&c.side!==this.battle.inputSide),e.classList.toggle("ally",!!c&&c.side===this.battle.inputSide)}});const a=o=>{if(n.classList.remove("show"),!s||!this.battle){s=null;return}const l=this.battle,c=r(o.clientX,o.clientY),h=Math.hypot(o.clientX-s.x,o.clientY-s.y),u=s;if(s=null,u.dragging){c&&c!==u.unit&&h>12||c===u.unit&&h>12?l.tap(c):!c&&h>40&&l.tap(null);return}(c===u.unit||h<15)&&l.tap(c)};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",()=>{s=null,n.classList.remove("show")})}}function Q_(i="wood"){const t={wood:{body:10116910,band:7040890,gem:7333887},gold:{body:14263361,band:9064406,gem:16734934},legend:{body:5975968,band:16762941,gem:7208880}}[i],e=new It,n=Rt(t.body,{rough:i==="wood"?.75:.35,metal:i==="wood"?.05:.6}),s=Rt(t.band,{metal:.8,rough:.25}),r=k(qt(2.2,1.1,1.4,n,.1,.04),0,.55,0);e.add(r);for(const p of[-.75,.75])e.add(k(qt(.18,1.14,1.45,s,.04,.02),p,.56,0));e.add(k(qt(2.24,.14,1.44,s,.04,.02),0,1.06,0));const a=k(qt(2,.1,1.2,Ie(16765562,2.5),.02,0),0,1.08,0);e.add(a);const o=new It;o.position.set(0,1.12,-.7),e.add(o);const l=new It;l.position.set(0,0,.7),o.add(l);const c=(p,g,v)=>{const m=new Xs(p,p,g,24,1,!1,-Math.PI/2,Math.PI);m.rotateZ(Math.PI/2),m.rotateX(-Math.PI/2);const d=new Zt(m,v);return d.castShadow=!0,d.scale.set(1,.55,1),d};l.add(c(.7,2.2,n));for(const p of[-.75,.75])l.add(k(c(.73,.18,s),p,0,0));const h=k(qt(.36,.42,.16,s,.05,.02),0,-.05,.72);h.add(k(Ft(.09,Ie(t.gem,3),0),0,.02,.09)),l.add(h);const u=new It;u.position.set(0,1.1,0);const f=new Nn({color:new kt(16770720).multiplyScalar(2),transparent:!0,opacity:0,blending:Cs,depthWrite:!1,side:Bn,toneMapped:!1});for(let p=0;p<9;p++){const g=new Zt(new Ia(.35,6,4,1,!0),f);g.position.y=3;const v=new It;v.rotation.z=(p-4)*.22,v.rotation.y=p*.7,v.add(g),u.add(v)}return e.add(u),{root:e,lidPivot:o,rays:u,rayMat:f,inner:a}}const un=[{name:"Schrott-Liga",min:0,color:"#c08a5a",icon:"bolthead",reward:{coins:0}},{name:"Bronze",min:150,color:"#e0915a",icon:"bronze",reward:{coins:300,gems:20}},{name:"Silber",min:400,color:"#cfd6e6",icon:"silver",reward:{coins:600,gems:40,chest:"gold"}},{name:"Gold",min:800,color:"#ffc83d",icon:"goldmedal",reward:{coins:1e3,gems:60,chest:"gold"}},{name:"Platin",min:1300,color:"#6fe7ff",icon:"platin",reward:{coins:1500,gems:100,chest:"legend"}},{name:"Diamant",min:1900,color:"#b47cff",icon:"diamond",reward:{coins:2500,gems:150,chest:"legend"}},{name:"Legende",min:2600,color:"#ff5a8a",icon:"crown",reward:{coins:4e3,gems:250,chest:"legend"}}];function Rs(i){let t=0;for(let e=0;e<un.length;e++)i>=un[e].min&&(t=e);return t}const tx=["RostRitter","Bolzen99","Zahnrad-Zora","MechaMax","Schraubenkönig","Kabelsalat","Funkenflug","Blechbüchse","TurboTina","Ölwechsel","Nietenkalle","Volt-Vroni","Kurbelkai","SchaltkreisSam","Dampfdieter","Lötlisa","Chromjoe","Pixelpaul","Akku-Anni","Sprungfeder"];function ex(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function nx(){nc(rt.team);const i=rt.team.reduce((r,a)=>r+rt.heroes[a].level,0)/Math.max(1,rt.team.length),t=(rt.arena.seed??1)*7919+rt.arena.wins*31+rt.arena.losses*17,e=ex(t),n=rt.arena.trophies,s=[...tx];return[.82,1,1.18].map((r,a)=>{const o=[...Pi],l=[];for(;l.length<3;)l.push(o.splice(Math.floor(e()*o.length),1)[0]);let c=Math.max(1,Math.round(i*r+(e()-.5)));const h=.08+.05*Rs(n)+(r-1)*.3,u=l.map(p=>{const g=Ql(p,c);return{kind:"robot",id:p,level:c,hp:Math.round(g.hp*(1+h)),atk:Math.round(g.atk*(1+h*.8))}}),f=u.reduce((p,g)=>p+Math.round(g.hp*.6+g.atk*6),0);return{name:s.splice(Math.floor(e()*s.length),1)[0]+(e()<.4?Math.floor(e()*99):""),trophies:Math.max(0,Math.round(n+(r-1)*250+(e()-.5)*60)),units:u,power:f,diff:a,win:[22,30,38][a],lose:[20,15,10][a]}})}function rc(i=rt.team){return i.map(t=>{const e=ec(t);return{kind:"robot",id:t,level:rt.heroes[t].level,hp:e.hp,atk:e.atk}})}function Fh(i,t){return i.map(e=>{const n=Ql(e,t);return{kind:"robot",id:e,level:t,hp:n.hp,atk:n.atk}})}const Tl=["meadow","forest","fortress","arena"],kh=i=>i.units.filter(t=>t.side==="left"&&t.alive),Po=i=>i.units.filter(t=>t.side==="left"),An=(i,t,e)=>i.mods[t]=(i.mods[t]||0)+e,ix=[{id:"atk",r:0,icon:"swords",name:"Scharfe Kanten",desc:"Alle machen 18 % mehr Schaden.",apply:i=>Po(i).forEach(t=>t.atk=Math.round(t.atk*1.18))},{id:"hp",r:0,icon:"heart",name:"Dickes Blech",desc:"+20 % Leben für alle.",apply:i=>Po(i).forEach(t=>{const e=Math.round(t.maxHp*.2);t.maxHp+=e,t.alive&&(t.hp+=e)})},{id:"heal",r:0,icon:"wrench",name:"Boxenstopp",desc:"Alle heilen sofort 45 % Leben.",when:i=>kh(i).some(t=>t.hp<t.maxHp*.8),apply:i=>kh(i).forEach(t=>i.heal(t,t.maxHp*.45))},{id:"crit",r:0,icon:"target",name:"Zielwasser",desc:"+12 % Chance auf kritische Treffer.",max:4,apply:i=>An(i,"crit",.12)},{id:"coin",r:0,icon:"coin",name:"Wollhandel",desc:"+30 % Münzen am Ende des Laufs.",max:3,apply:i=>An(i,"coin",.3)},{id:"shield",r:1,icon:"shield",name:"Startschild",desc:"Jede Welle startet mit 18 % Schild.",max:3,apply:i=>An(i,"shieldWave",.18)},{id:"turbo",r:1,icon:"bolt",name:"Überladung",desc:"+30 Turbo zu Beginn jeder Welle.",max:3,apply:i=>An(i,"turboWave",30)},{id:"burn",r:1,icon:"fire",name:"Heiße Drähte",desc:"Jeder Treffer setzt Gegner in Brand.",max:2,apply:i=>An(i,"burn",.25)},{id:"thorns",r:1,icon:"spikes",name:"Stachelblech",desc:"Nahkämpfer bekommen 40 % Schaden zurück.",max:2,apply:i=>An(i,"thorns",.4)},{id:"window",r:1,icon:"timer",name:"Ruhige Hand",desc:"Perfektes Timing wird deutlich leichter.",max:2,apply:i=>An(i,"window",.45)},{id:"leech",r:2,icon:"magnet",name:"Energiesauger",desc:"15 % des Schadens heilt den Angreifer.",max:2,apply:i=>An(i,"leech",.15)},{id:"splash",r:2,icon:"blast",name:"Kettenreaktion",desc:"Treffer machen 25 % Schaden an allen anderen.",max:2,apply:i=>An(i,"splash",.25)},{id:"combo",r:2,icon:"chain",name:"Kombo-König",desc:"Kombos geben doppelt so viel Schaden.",max:1,apply:i=>An(i,"combo",1)},{id:"execute",r:2,icon:"shears",name:"Schafscherer",desc:"Normale Schafe unter 20 % Leben fallen sofort um.",max:1,apply:i=>An(i,"execute",.2)},{id:"revive",r:2,icon:"battery",name:"Ersatzbatterie",desc:"Ein kaputter Roboter kommt mit 60 % Leben zurück.",when:i=>Po(i).some(t=>!t.alive),apply:i=>i.reviveOne(.6)}],Al=[{name:"Gewöhnlich",color:"#737c80",weight:6},{name:"Selten",color:"#3d7899",weight:3.2},{name:"Episch",color:"#7d5a94",weight:1.5}];function sx(i,t=3){const e=i.boosts,n=ix.filter(r=>(e[r.id]||0)<(r.max??99)&&(!r.when||r.when(i))),s=[];for(;s.length<t&&n.length;){const r=l=>Al[l.r].weight*(l.id==="revive"?4:1);let a=Math.random()*n.reduce((l,c)=>l+r(c),0),o=0;for(;o<n.length-1&&(a-=r(n[o]))>0;)o++;s.push(n.splice(o,1)[0])}return s}const rx=["boss_bock","boss_hexe","boss_baron"],Oh={wolle:1,schleuder:1,bock:3,zauber:4,bombe:6,ninja:7,eis:9};function ax(i,t){const e=Math.max(1,Math.round(t+(i-1)*.75)),n={hp:1.1**(i-1),atk:1.1*1.085**(i-1)},s=l=>({kind:"sheep",id:l,level:e,mul:n}),r=Object.keys(Oh).filter(l=>i>=Oh[l]),a=()=>r[Math.floor(Math.random()*r.length)];if(i%5===0){const l={...s(rx[(i/5-1)%3]),level:Math.max(1,e-2),mul:{hp:n.hp**.55,atk:n.atk**.75}};return i>=10?[l,s(a())]:[l]}const o=Array.from({length:i<3?2:3},()=>s(a()));return i>1&&Math.random()<.2&&(o[o.length-1]=s("gold")),o}function ox(i,t,e=0){return{coins:Math.round((i*22+i*i*1.5)*(1+e)),gems:Math.max(0,i-t)*3,xp:i*14,chest:i>=15?"gold":i>=5?"wood":null}}const tt=()=>rt,pn=()=>document.getElementById("ui");function Di(){pn().innerHTML=""}let Lo=null;function Qs(){return Lo||(Lo=new ju("village")),Lo}function ka(i,t,{xs:e=null,yaw:n=.35,z:s=0}={}){return i.clearActors(),t.map((a,o)=>{const l=a.startsWith("sheep:")?Dr(a.slice(6)):Lr(a),c=new Aa(l,"left",i.scene),h=Array.isArray(n)?n[o]:n;c.baseYaw=h,l.root.rotation.y=h;const u=e?e[o]:(o-(t.length-1)/2)*2.3;return c.placeAt(u,Array.isArray(s)?s[o]:s),i.actors.push(c),c.id=a,c})}function lx(i,t,e){let n=null;for(const s of i.actors){if(!s.group.visible)continue;const r=Cn(s.point(0).setY(0)),a=Cn(s.point(1).setY(s.rig.height)),o=r.y-a.y,l=o*.7;Math.abs(t-r.x)<l/2&&e>a.y&&e<r.y&&(n=s)}return n}const cx={borin:["Bereit.","Ich stehe vorne.","Hmm.","Für Schrottstadt."],flint:["Los geht's!","Wer will Ärger?","Ich bin bereit! Immer!","Zu langsam!"],lyra:["Alle Systeme grün.","Pass auf dich auf.","Ich flick dich schon.","Hallo du!"],kipp:["Willst du was explodieren sehen?","Ich hab eine Idee!","Ups.","Bomben? Bomben!"],vex:["...","Ziel erfasst.","Ich sehe alles.","Langweilig."]};function ac(i,t){const e=n=>{if(n.target!==t&&!n.target.classList.contains("tap-layer"))return;const s=lx(i,n.clientX,n.clientY);if(!s||s.busyTap)return;s.busyTap=!0,W(s.rig.kind==="sheep"?"baa":"jump");const r=cx[s.id];if(r){const a=jt("div","speech from-left",Pt(r[Math.floor(Math.random()*r.length)]));t.appendChild(a);const o=Cn(s.point(1).setY(s.rig.height+.7));a.style.transform=`translate(${o.x}px, ${o.y}px) translate(-30%, -100%)`,setTimeout(()=>a.remove(),1600)}s.raiseBoth(.12),s.jump(1.2,.5).then(()=>{s.lower("R"),s.lower("L"),s.busyTap=!1}),Gn(s.point(.2),16769354,10,3)};t.addEventListener("pointerdown",e)}function tr({back:i=null,title:t="",trophies:e=!1}={}){const n=jt("div","topbar");if(i){const c=jt("button","btn small gray back-btn","◀ Zurück");c.onclick=()=>{W("click"),i()},n.appendChild(c)}else n.appendChild(jt("div","player-chip",`<span class="av">${at("robot")}</span>${Pt(tt().name)}`));t&&(n.appendChild(jt("h2","outline-text",Pt(t))).style.fontSize="26px"),n.appendChild(jt("div","spacer")),e&&n.appendChild(jt("div","res trophy",`<span class="ic">${at("trophy")}</span><span class="v-t">${xe(tt().arena.trophies)}</span>`));const s=jt("div","res coins",`<span class="ic">${at("coin")}</span><span class="v-c">${xe(tt().coins)}</span>`),r=jt("div","res gems",`<span class="ic">${at("gem")}</span><span class="v-g">${xe(tt().gems)}</span>`);n.append(s,r);let a=tt().coins,o=tt().gems;const l=d_(()=>{if(!n.isConnected)return l();tt().coins!==a&&(El(s.querySelector(".v-c"),a,tt().coins,600),s.classList.remove("bump"),s.offsetWidth,s.classList.add("bump"),a=tt().coins),tt().gems!==o&&(El(r.querySelector(".v-g"),o,tt().gems,600),r.classList.remove("bump"),r.offsetWidth,r.classList.add("bump"),o=tt().gems);const c=n.querySelector(".v-t");c&&(c.textContent=xe(tt().arena.trophies))});return n}function Ju(i,t=3){return`<span class="stars">${Array.from({length:t},(e,n)=>`<span class="${n<i?"on":"off"}">★</span>`).join("")}</span>`}function Qu(){Di();const i=Qs();i.setBackground("meadow"),os(i),ks("menu"),ka(i,["kipp","lyra","borin","flint","vex"],{xs:[-4.6,-2.4,0,2.4,4.6],yaw:[.5,.3,0,-.3,-.5],z:[-.6,.1,.6,.1,-.6]}).forEach((r,a)=>{r.group.position.y=8,ce(r.group.position,{y:0},.5+a*.08,oe.outBounce).then(()=>$i(r.group.position,10,2))});const n=jt("div","title-screen tap-layer");n.innerHTML=`
    <div style="text-align:center">
      <div class="logo">${"CLANKER".split("").map(r=>`<span>${r}</span>`).join("")}</div>
      <div class="tagline outline-text">Fünf Roboter. Eine Armee wütender Schafe.</div>
    </div>
    <div class="tap-start outline-text">Tippe zum Starten</div>`,pn().appendChild(n),ac(i,n);const s=()=>{n.removeEventListener("click",s),W("select"),Fn()};setTimeout(()=>n.addEventListener("click",s),600)}function Fn(){Di();const i=Qs();i.setBackground("village"),os(i),ks("menu");const t=tt().team.slice(0,3),e=(window.innerHeight>window.innerWidth?[-2.1,0,2.1]:[-4.4,-2.3,-.2]).slice(0,t.length);ka(i,t,{xs:e,yaw:[.55,.35,.2],z:[.3,-.4,.4]}).forEach((u,f)=>u.celebrate(.3+f*.15));const s=jt("div","hub tap-layer");s.appendChild(tr());const r=Math.min(tt().unlocked,bn.length-1),a=bn[r],o=un[Rs(tt().arena.trophies)],l=jt("div","hub-actions");l.innerHTML=`
    <button class="mode-card story"><h2>STORY</h2><p>Kapitel ${a.chapter}: ${Pt(Na[a.chapter-1].name)}<br>Level ${a.id} · ${x_()}/${bn.length*3} ★</p><span class="mc-ic">${at("map")}</span></button>
    <button class="mode-card tower"><h2>SCHAFSTURM</h2><p>Endlose Wellen<br>${tt().tower.best?`Rekord: Welle ${tt().tower.best}`:"Wie weit kommst du?"}</p><span class="mc-ic">${at("storm")}</span></button>
    <button class="mode-card arena"><h2>ARENA</h2><p>PvP · ${at(o.icon)} ${Pt(o.name)}<br>${at("trophy")} ${xe(tt().arena.trophies)}</p><span class="mc-ic">${at("swords")}</span></button>`,l.querySelector(".story").onclick=()=>{W("select"),ji()},l.querySelector(".arena").onclick=()=>{if(W("select"),tt().unlocked<3){is("Die Arena öffnet nach Level 1-3!");return}ss()},l.querySelector(".tower").onclick=()=>{if(W("select"),tt().unlocked<2){is("Der Schafsturm öffnet nach Level 1-2!");return}Xn({tower:!0})},tt().unlocked<2&&l.querySelector(".tower").insertAdjacentHTML("beforeend",'<span class="badge">ab 1-2</span>'),tt().unlocked<3&&l.querySelector(".arena").insertAdjacentHTML("beforeend",'<span class="badge">ab 1-3</span>'),s.appendChild(l),s.appendChild(jt("div","hub-team",`Team-Stärke: <b style="color:var(--gold)">${xe(nc())}</b>`));const c=jt("div","bottom-nav"),h=Object.values(tt().chests).reduce((u,f)=>u+f,0);c.innerHTML=`
    <button class="nav-btn" data-n="heroes">${at("robot")}<span>Helden</span></button>
    <button class="nav-btn" data-n="chests">${at("chest")}<span>Kisten</span>${h?`<i class="dot">${h}</i>`:""}</button>
    <button class="nav-btn" data-n="missions">${at("list")}<span>Missionen</span>${Ah()?`<i class="dot">${Ah()}</i>`:""}</button>
    <button class="nav-btn" data-n="daily">${at("calendar")}<span>Bonus</span>${wr()?'<i class="dot">!</i>':""}</button>
    <button class="nav-btn" data-n="settings">${at("gear")}<span>Optionen</span></button>`,c.onclick=u=>{const f=u.target.closest(".nav-btn");f&&(W("click"),{heroes:()=>td(),chests:()=>ed(),missions:()=>nd(),daily:()=>Rl(),settings:()=>id()}[f.dataset.n]())},s.appendChild(c),window.innerHeight>window.innerWidth&&s.appendChild(jt("div","rotate-hint",at("phone")+" Quer halten für die beste Ansicht")),pn().appendChild(s),ac(i,s),wr()&&!tt().seen.dailyAuto&&(tt().seen.dailyAuto=Ai()),wr()&&tt().seen.dailyShown!==Ai()&&(tt().seen.dailyShown=Ai(),Ue(),setTimeout(Rl,700))}function is(i){const t=jt("div","hud-toast show",Pt(i));t.style.position="fixed",pn().appendChild(t),setTimeout(()=>t.remove(),2100)}function ji(){Di();const i=Qs();os(i);const t=jt("div","map-screen"),e=jt("div","map-inner");e.innerHTML='<img src="img/worldmap.jpg" alt="">';const n=bn.map(r=>r.pos);n.map((r,a)=>(a?"L":"M")+r[0]+" "+r[1]*(768/1376)*(1376/768)).join(" "),e.insertAdjacentHTML("beforeend",`<svg class="map-path" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${n.map((r,a)=>(a?"L":"M")+r[0]+" "+r[1]).join(" ")}"/></svg>`);for(const r of Na){bn.find(l=>l.chapter===r.id);const a=jt("div","chapter-tag",`${r.id}. ${Pt(r.name)}`),o=[[20,84],[62,76],[88,88]][r.id-1];a.style.left=o[0]+"%",a.style.top=o[1]+"%",a.style.color=r.color,e.appendChild(a)}bn.forEach((r,a)=>{const o=a>tt().unlocked,l=jt("button",`node ${r.boss?"boss":""} ${o?"locked":""} ${a===tt().unlocked?"current":""}`);l.style.left=r.pos[0]+"%",l.style.top=r.pos[1]+"%",l.innerHTML=`${o?at("lock"):r.boss?at("ram"):a%8+1}${o?"":`<span class="stars">${Ju(Sr(a))}</span>`}`,l.onclick=()=>{if(o){W("error"),is("Schließe zuerst die vorherigen Level ab!");return}W("select"),hx(r)},e.appendChild(l)}),t.appendChild(e),pn().appendChild(t);const s=tr({back:Fn});if(s.classList.add("map-ui"),pn().appendChild(s),requestAnimationFrame(()=>{const r=bn[tt().unlocked];t.scrollLeft=Math.max(0,e.clientWidth*r.pos[0]/100-t.clientWidth/2)}),!tt().seen.prolog){tt().seen.prolog=1,Ue();const r=ns(`<h2>Schrottstadt in Gefahr!</h2><p class="sub" style="color:#dcd6c6;font-size:17px;line-height:1.4">Die Schafe aus dem Finsterwald haben den <b style="color:var(--gold)">Funkenkern</b> gestohlen, der Schrottstadt mit Energie versorgt.<br><br>Borin und Flint ziehen los, um ihn zurückzuholen. Quer durch die Wollwiesen, den Finsterwald und bis hinauf zur Schafsburg von <b style="color:#ff8a7a">Baron Bockwolle</b>.</p><div class="center"><button class="btn green">Auf geht's!</button></div>`,"panel");r.box.querySelector(".btn").onclick=()=>{W("select"),r.close()}}}function hx(i){const t=[...new Set(i.waves.flat())],e=ns(`
    <h2>${Pt(i.id)} · ${Pt(i.name)}</h2>
    <div class="sub">${Pt(Na[i.chapter-1].name)} · Gegner-Stufe ${i.enemyLevel} · ${i.waves.length} ${i.waves.length>1?"Wellen":"Welle"}</div>
    <div class="center">${Ju(Sr(i.index))}</div>
    <div class="enemy-row">${t.map(n=>`<div class="enemy-chip ${es[n].boss?"boss":""}"><img src="${ts("sheep:"+n)}" width="56" height="56" alt=""><b>${Pt(es[n].name)}</b></div>`).join("")}</div>
    <div class="reward-row"><span class="reward">${at("coin")} ${i.coins}</span><span class="reward">${at("star")} ${i.xp} EP</span>${Sr(i.index)?"":`<span class="reward">${at("gem")} ${i.gems}</span>`}${i.unlock&&!tt().heroes[i.unlock].unlocked?`<span class="reward">${at("robot")} ${Ve[i.unlock].name}</span>`:""}${i.boss&&!Sr(i.index)?`<span class="reward">${at("chest")} Goldkiste</span>`:""}</div>
    <div class="center"><button class="btn green big">Los!</button></div>`,"panel");e.box.querySelector(".btn").onclick=()=>{W("select"),e.close(),Xn({level:i})}}function Xn({level:i=null,opponent:t=null,duel:e=null,tower:n=!1}){Di();const s=i?i.bg:n?Tl[0]:"arena",r=new ju(s);os(r);const a=!!e,o=a?Pi:Ji();let l=a?e.p===1?tt().team.filter(m=>o.includes(m)).slice(0,3):Pi.filter(m=>!e.p1.includes(m)).slice(0,3):tt().team.filter(m=>o.includes(m)).slice(0,3);l.length||(l=o.slice(0,3));const c=a?Math.max(1,Math.round(Ji().reduce((m,d)=>m+tt().heroes[d].level,0)/Ji().length)):0,h=()=>{r.clearActors(),l.forEach((d,_)=>{const b=new Aa(Lr(d),"left",r.scene);b.placeAt(-2.2-_*2,_%2?.9:-1.15),r.actors.push(b)});let m=[];i?m=i.waves[0].map(d=>Dr(d)):t?m=t.units.map(d=>Lr(d.id)):n&&(m=["wolle","gold","bock"].map(d=>Dr(d))),m.forEach((d,_)=>{const b=new Aa(d,"right",r.scene);b.placeAt(2.4+_*1.95*b.scale,_%2?.9:-1.15),r.actors.push(b)})};h();const u=jt("div","team-screen"),f=()=>i?ji():n?Fn():ss();u.appendChild(tr({back:f}));const p=jt("div","team-head");p.innerHTML=`<h2 class="outline-text">${a?`Spieler ${e.p}: Wähle dein Team`:i?Pt(i.id+" · "+i.name):n?"Schafsturm":"Gegen "+Pt(t.name)}</h2><div class="outline-text" style="font-size:15px">${n?"Nach jeder Welle wählst du eine Verstärkung. ":""}Wähle bis zu 3 Roboter${a?` · alle auf Stufe ${c}`:""}</div>`,u.appendChild(p);const g=jt("div","team-foot");u.appendChild(g);const v=()=>{const m=a?0:nc(l);g.innerHTML=`
      ${a?"":`<div class="power outline-text">Team-Stärke <b>${xe(m)}</b>${t?` <span style="color:var(--muted)">vs ${xe(t.power)}</span>`:""}</div>`}
      <div class="hero-cards">${o.map(d=>{const _=Ve[d],b=l.indexOf(d),x=a?c:tt().heroes[d].level;return`<button class="hero-card ${b>=0?"sel":""}" data-id="${d}" style="--hc:${_.color}"><span class="hl">${x}</span>${b>=0?`<span class="hnum">${b+1}</span>`:""}<img class="portrait" src="${ts(d)}" alt=""><div class="hn">${Pt(_.name)}</div><div class="hr">${Pt(_.role)}</div></button>`}).join("")}</div>
      <div class="center"><button class="btn green big go" ${l.length?"":"disabled"}>${a&&e.p===1?"Weiter ▶":"KÄMPFEN!"}</button></div>`,g.querySelectorAll(".hero-card").forEach(d=>d.onclick=()=>{const _=d.dataset.id,b=l.indexOf(_);b>=0?l.splice(b,1):(l.length<3||l.shift(),l.push(_)),W("click"),a||(tt().team=[...l],Ue()),h(),v()}),g.querySelector(".go").onclick=()=>{if(l.length)return W("select"),a&&e.p===1?Xn({duel:{p:2,p1:[...l]}}):a?mx(r,e.p1,[...l],c):n?fx(r,[...l]):i?ux(r,i,[...l]):dx(r,t,[...l])}};v(),pn().appendChild(u)}function Oa(i,t){Di(),i.clearActors();const e=jt("div","");e.id="hud",pn().appendChild(e);let n;const s=new J_(e,{onPause:()=>{nn.paused=!0;const r=ns('<h2>Pause</h2><div class="center" style="margin-top:14px;flex-direction:column;align-items:center"><button class="btn green resume">Weiterspielen</button><button class="btn red quit">Aufgeben</button></div>',"panel",()=>{nn.paused=!1});r.box.querySelector(".resume").onclick=()=>{W("click"),r.close()},r.box.querySelector(".quit").onclick=()=>{W("click"),r.close(),n.flee()}},speed:tt().settings.speed,onSpeed:r=>{$n.v=r,nn.timeScale=r,tt().settings.speed=r,Ue()}});return $n.v=tt().settings.speed,nn.timeScale=tt().settings.speed,n=new j_({stage:i,hud:s,...t}),{battle:n,hud:s}}async function ux(i,t,e){const n=t.waves.map(o=>[...o]);if(t.index>1&&Math.random()<.18){const o=n.find(l=>!l.some(c=>es[c].boss));o&&(o.length>=3?o[o.length-1]="gold":o.push("gold"))}const{battle:s,hud:r}=Oa(i,{mode:"story",level:t,left:rc(e),waves:n,enemyLevel:t.enemyLevel}),a=await s.run();if($n.v=1,nn.timeScale=1,a.fled)return r.destroy(),ji();if(tt().stats.battles++,a.win){tt().stats.wins++,tt().stats.sheep+=a.kills;const o=!Sr(t.index);o&&t.after&&await s.story(t.after),M_(t.index,a.stars),ai("win");const l=(o?t.coins:Math.round(t.coins*.6))+a.bonusCoins,c=o?t.gems:0;tt().coins+=l,tt().gems+=c;const h={};for(const p of e)h[p]={before:{...tt().heroes[p]},ups:ic(p,t.xp)};const u=[];o&&t.boss?(tt().chests.gold++,u.push("gold")):Math.random()<.3&&(tt().chests.wood++,u.push("wood"));let f=null;o&&t.unlock&&f_(t.unlock)&&(f=t.unlock),Ue(),r.destroy(),await Ur({win:!0,stars:a.stars,maxCombo:a.maxCombo,coins:l,gems:c,xp:h,team:e,loot:u,unlocked:f,xpGain:t.xp,buttons:[["Weiter","green",()=>(t.index+1<bn.length&&!f,ji())],["Nochmal","blue",()=>Xn({level:t})]],extra:t.index===bn.length-1&&o?'<p style="font-size:18px">Du hast die Story geschafft! Der Funkenkern ist zurück in Schrottstadt.<br>Jetzt wartet die Arena!</p>':""})}else Ue(),r.destroy(),await Ur({win:!1,tip:"Tipp: Werte deine Roboter im Helden-Menü auf, öffne Kisten oder spiele frühere Level für EP.",buttons:[["Nochmal","green",()=>Xn({level:t})],["Zur Karte","gray",ji]]})}async function dx(i,t,e){const{battle:n,hud:s}=Oa(i,{mode:"arena",left:rc(e),right:t.units}),r=await n.run();$n.v=1,nn.timeScale=1;const a=tt().arena;r.fled&&(r.win=!1);const o=a.trophies,l=Rs(o);let c,h=0;r.win?(c=t.win+Math.min(10,a.streak*2),a.wins++,a.streak++,ai("win"),ai("arena"),h=60+Rs(a.trophies)*25,tt().coins+=h,Math.random()<.25&&tt().chests.wood++):(c=-t.lose,a.losses++,a.streak=0),a.trophies=Math.max(0,a.trophies+c),a.best=Math.max(a.best,a.trophies),a.seed=(a.seed??1)+1;const u=Rs(a.trophies);let f=null;if(u>l&&!a.claimed.includes(u)){a.claimed.push(u);const g=un[u].reward;tt().coins+=g.coins||0,tt().gems+=g.gems||0,g.chest&&tt().chests[g.chest]++,f=u}const p={};if(r.win)for(const g of e)p[g]={before:{...tt().heroes[g]},ups:ic(g,30+u*10)};Ue(),s.destroy(),await Ur({win:r.win,stars:r.win?r.stars:0,maxCombo:r.maxCombo,coins:h,xp:p,team:e,xpGain:30+u*10,trophies:{before:o,delta:c},extra:f!=null?`<p style="font-size:20px">Aufstieg! ${at(un[f].icon)} <b style="color:${un[f].color}">${un[f].name}</b><br>Belohnung: ${un[f].reward.coins} ${at("coin")} · ${un[f].reward.gems} ${at("gem")}${un[f].reward.chest?" · "+at("chest")+" "+js[un[f].reward.chest].name:""}</p>`:"",buttons:[["Weiter","green",ss]]})}async function fx(i,t){const e=t.reduce((g,v)=>g+tt().heroes[v].level,0)/t.length,n=Math.max(1,e*.85)-(3-t.length),{battle:s,hud:r}=Oa(i,{mode:"tower",left:rc(t),waveFn:g=>ax(g+1,n),onWave:async(g,v)=>{ai("tower",g),Ue(),await px(v,g),g%5===0&&!v.fled&&(Si("#fff",500,1),i.setBackground(Tl[g/5%Tl.length]))}}),a=await s.run();$n.v=1,nn.timeScale=1;const o=tt().tower,l=o.best,c=ox(a.waves,l,s.mods.coin||0),h=c.coins+a.bonusCoins;o.runs++,o.best=Math.max(o.best,a.waves),tt().stats.battles++,tt().stats.sheep+=a.kills,tt().coins+=h,tt().gems+=c.gems,c.chest&&tt().chests[c.chest]++;const u={};if(c.xp)for(const g of t)u[g]={before:{...tt().heroes[g]},ups:ic(g,c.xp)};Ue(),r.destroy();const f=a.waves>l,p=Object.entries(s.boosts);await Ur({win:a.waves>0,title:f?"NEUER REKORD!":`${a.waves} ${a.waves===1?"Welle":"Wellen"}`,maxCombo:a.maxCombo,coins:h,gems:c.gems,xp:u,team:t,xpGain:c.xp,loot:c.chest?[c.chest]:[],extra:`<p style="font-size:18px;margin:6px 0">${f?`${a.waves} ${a.waves===1?"Welle":"Wellen"} geschafft`:`Dein Rekord: Welle ${o.best}`} · ${(g=>`${g} ${g===1?"Verstärkung":"Verstärkungen"}`)(p.reduce((g,[,v])=>g+v,0))} · ${a.kills} Schafe</p>`,buttons:[["Nochmal","green",()=>Xn({tower:!0})],["Zurück","gray",Fn]]})}function px(i,t){const e=sx(i);return new Promise(n=>{const s=jt("div","boost-pick");s.innerHTML=`<h2 class="outline-text">Welle ${t} geschafft!</h2><div class="outline-text">Wähle eine Verstärkung</div>
      <div class="boost-cards">${e.map((l,c)=>{const h=Al[l.r],u=i.boosts[l.id]||0;return`<button class="boost-card r${l.r}" data-i="${c}" style="--rc:${h.color};animation-delay:${c*.09}s"><small>${h.name}</small><span class="bi">${at(l.icon)}</span><b>${Pt(l.name)}</b><p>${Pt(l.desc)}</p>${u?`<i>Stufe ${u+1}</i>`:""}</button>`}).join("")}</div>
      <button class="btn small gray bank">Aufhören und Belohnung mitnehmen</button>`,pn().appendChild(s);const r=()=>{s.classList.add("bye"),setTimeout(()=>s.remove(),220),n()};let a=!1;const o=performance.now()+450;s.querySelectorAll(".boost-card").forEach(l=>l.onclick=async()=>{if(a||performance.now()<o)return;a=!0;const c=e[+l.dataset.i];i.boosts[c.id]=(i.boosts[c.id]||0)+1,l.classList.add("picked"),W(c.r===2?"legendary":"buff"),await gr(320),r(),c.apply(i);for(const h of i.side("left"))si(h.actor.point(.5),Al[c.r].color,12)}),s.querySelector(".bank").onclick=()=>{a||performance.now()<o||(a=!0,W("coin"),i.flee(),r())}})}async function mx(i,t,e,n){const{battle:s,hud:r}=Oa(i,{mode:"duel",left:Fh(t,n),right:Fh(e,n),controllers:{left:"human",right:"human"}}),a=await s.run();if($n.v=1,nn.timeScale=1,r.destroy(),a.fled)return ss();await Ur({win:!0,title:a.win?"Spieler 1 gewinnt!":"Spieler 2 gewinnt!",stars:0,team:[],buttons:[["Revanche","green",()=>Xn({duel:{p:1}})],["Zurück","gray",ss]]})}function Ur({win:i,stars:t=0,coins:e=0,gems:n=0,xp:s={},team:r=[],loot:a=[],unlocked:o=null,buttons:l=[],tip:c="",trophies:h=null,extra:u="",title:f=null,xpGain:p=0,maxCombo:g=0}){return new Promise(v=>{const m=jt("div","result "+(i?"win":"lose"));m.innerHTML=`<div class="result-box panel">
      <h1>${Pt(f||(i?"SIEG!":"NIEDERLAGE"))}</h1>
      ${i&&t?`<div class="big-stars">${[0,1,2].map(_=>`<span class="big-star" data-i="${_}">★</span>`).join("")}</div>`:""}
      ${h?`<div class="reward-row"><span class="reward" style="font-size:26px">${at("trophy")} <span class="tro">${xe(h.before)}</span> <span style="color:${h.delta>=0?"var(--green)":"var(--red)"}">${h.delta>=0?"+":""}${h.delta}</span></span></div>`:""}
      ${e||n?`<div class="reward-row">${e?`<span class="reward">${at("coin")} <span class="cv">0</span></span>`:""}${n?`<span class="reward">${at("gem")} ${n}</span>`:""}</div>`:""}
      ${r.length&&Object.keys(s).length?`<div class="xp-list">${r.map(_=>{const b=tt().heroes[_],x=s[_];return`<div class="xp-item"><img src="${ts(_)}" width="56" height="56" alt=""><div class="nm">${Pt(Ve[_].name)} <small>St. ${b.level}</small></div><div class="xp-bar"><div style="width:${x?x.before.xp/Cr(x.before.level)*100:0}%" data-to="${b.xp/Cr(b.level)*100}"></div></div>${x!=null&&x.ups.length?'<div class="lvup">STUFE AUF!</div>':`<small>+${p} EP</small>`}</div>`}).join("")}</div>`:""}
      ${a.length?`<div class="loot-row">${a.map(_=>`<span class="reward">${at("chest")} ${js[_].name}</span>`).join("")}</div>`:""}
      ${o?`<div class="reward-row"><span class="reward" style="font-size:20px;background:${Ve[o].color}"><img src="${ts(o)}" width="48" height="48" alt=""> ${Pt(Ve[o].name)} ist dabei!</span></div>`:""}
      ${g>=3?`<div class="best-combo">${at("fire")} Beste Kombo: <b>${g}×</b></div>`:""}
      ${u}
      ${c?`<p style="color:var(--muted)">${Pt(c)}</p>`:""}
      <div class="center btns"></div>
    </div>`,pn().appendChild(m);const d=m.querySelector(".btns");for(const[_,b,x]of l){const D=jt("button",`btn ${b}`,Pt(_));D.onclick=()=>{W("click"),m.remove(),v(),x()},d.appendChild(D)}(async()=>{for(let b=0;b<t;b++){await gr(350);const x=m.querySelector(`.big-star[data-i="${b}"]`);x==null||x.classList.add("on"),W("star")}await gr(200);const _=m.querySelector(".cv");_&&(W("coin"),El(_,0,e,800)),m.querySelectorAll(".xp-bar div").forEach(b=>{requestAnimationFrame(()=>b.style.width=b.dataset.to+"%")}),Object.values(s).some(b=>b.ups.length)&&(await gr(500),W("levelUp")),o&&(await gr(300),W("legendary"))})()})}function td(i=null){Di();const t=Qs();t.setBackground("village"),os(t),ks("menu");const e=Pi;let n=i||Ji()[0];const s=jt("div","heroes-screen tap-layer");s.appendChild(tr({back:Fn,title:"Helden"}));const r=jt("div","hero-tabs"),a=jt("div","hero-panel panel");s.append(r,a),pn().appendChild(s),ac(t,s);const o=()=>{const c=window.innerHeight>window.innerWidth,h=ka(t,[n],{xs:[c?0:-2.8],yaw:.4,z:1.5})[0];h.group.position.y=3,ce(h.group.position,{y:0},.4,oe.outBounce)},l=()=>{r.innerHTML=e.map(m=>{const d=Ve[m],_=tt().heroes[m];return`<button class="hero-tab ${m===n?"sel":""} ${_.unlocked?"":"locked"}" data-id="${m}" style="--hc:${d.color}"><img src="${ts(m)}" alt="">${_.unlocked?"":`<span class="lk">${at("lock")}</span>`}</button>`}).join(""),r.querySelectorAll(".hero-tab").forEach(m=>m.onclick=()=>{if(W("click"),!tt().heroes[m.dataset.id].unlocked){is(`${Ve[m.dataset.id].name} schließt sich dir in der Story an.`);return}n=m.dataset.id,o(),l()});const c=Ve[n],h=tt().heroes[n],u=ec(n),f=Cr(h.level),p=Math.round(70*h.level**1.3),g=Gu(n),v=tt().items.filter(m=>m.heroId===n&&m.uid!==h.weapon&&m.uid!==h.armor).sort((m,d)=>d.rarity-m.rarity||d.level-m.level);a.style.setProperty("--hc",c.color),a.innerHTML=`
      <div class="hp-title"><h2>${Pt(c.name)}</h2><span>${Pt(c.role)} · Stufe ${h.level}</span></div>
      <div class="xp-bar" style="height:12px"><div style="width:${h.xp/f*100}%"></div></div>
      <small style="color:var(--muted)">${h.level>=30?"Maximalstufe":`${xe(h.xp)} / ${xe(f)} EP`}</small>
      <div class="stat-row"><div class="stat"><small>Leben</small><b>${at("heart")} ${xe(u.hp)}</b></div><div class="stat"><small>Angriff</small><b>${at("swords")} ${xe(u.atk)}</b></div><div class="stat"><small>Stärke</small><b>${at("power")} ${xe(Wu(n))}</b></div></div>
      <div class="center"><button class="btn small blue train" ${h.level>=30||tt().coins<p?"disabled":""}>Trainieren +1 Stufe <span class="cost">${at("coin")} ${xe(p)}</span></button></div>
      <p style="color:#dcd6c6;font-size:14px;margin:8px 0">${Pt(c.bio)}</p>
      <div class="ability"><span class="ai">${at(c.attack.icon)}</span><div><b>${Pt(c.attack.name)}</b><p>${Pt(c.attack.desc)}</p></div></div>
      <div class="ability"><span class="ai">${at(c.support.icon)}</span><div><b>${Pt(c.support.name)}</b><p>${Pt(c.support.desc)}</p></div></div>
      <div class="ability ult"><span class="ai">${at("bolt")}</span><div><b>${Pt(c.ult.name)}</b> <small style="color:var(--gold)">Turbo</small><p>${Pt(c.ult.desc)}</p></div></div>
      <div class="section-title">Ausrüstung</div>
      <div class="gear-row">${g.map(m=>zh(m,!0)).join("")}</div>
      <div class="section-title">Inventar (${v.length})</div>
      ${v.length?`<div class="inv">${v.map(m=>zh(m,!1)).join("")}</div>`:'<p style="color:var(--muted);font-size:14px">Leer. Öffne Kisten, um neue Ausrüstung zu finden!</p>'}`,a.querySelector(".train").onclick=()=>{if(tt().coins<p)return;tt().coins-=p,h.level++,h.xp=0,Ue(),W("levelUp");const m=t.actors[0];ba(m.point(.5),16765501),m.celebrate(),l()},a.querySelectorAll("[data-equip]").forEach(m=>m.onclick=()=>{W("metal"),p_(n,m.dataset.equip);const d=t.actors[0];Gn(d.point(.5),16765562,16,4),l()}),a.querySelectorAll("[data-up]").forEach(m=>m.onclick=()=>{m_(m.dataset.up)?(W("levelUp"),Gn(t.actors[0].point(.5),16765501,20,5)):W("error"),l()}),a.querySelectorAll("[data-scrap]").forEach(m=>m.onclick=()=>{const d=g_(m.dataset.scrap);d&&(W("coin"),is(`Verschrottet: +${d} Münzen`)),l()})};o(),l()}function zh(i,t){if(!i)return'<div class="item" style="--rc:#555">Leer</div>';const e=Ta[i.rarity],n=Math.round((e.bonus+i.level*.03)*100),s=zu(i);return`<div class="item ${t?"equipped":""} ${e.id}" style="--rc:${e.color}">
    <span class="ilv">${i.level?"+"+i.level:""}</span>
    <div class="ir">${i.slot==="weapon"?at("swords")+" Waffe":at("shield")+" Panzer"} · ${e.name}</div>
    <div class="in">${Pt(Hu(i))}</div>
    <div class="ib">+${n}% ${i.slot==="weapon"?"Angriff":"Leben"}</div>
    <div class="item-actions">
      ${t?i.level<Bu?`<button class="btn small" data-up="${i.uid}" ${tt().coins<s?"disabled":""}>${at("up")} ${xe(s)}</button>`:'<small style="color:var(--gold)">MAX</small>':`<button class="btn small green" data-equip="${i.uid}">Anlegen</button><button class="btn small gray" data-scrap="${i.uid}">${at("scrap")}</button>`}
    </div></div>`}const Hi=1.7;function ed(){Di();const i=Qs();i.setBackground("village"),os(i),i.clearActors();let t=null,e=!1,n=Hi;const s=h=>{t==null||t.root.removeFromParent(),t=Q_(h),t.root.position.set(0,0,1),t.root.rotation.y=-.35,t.root.scale.setScalar(1.25),i.scene.add(t.root),t.root.position.y=6,ce(t.root.position,{y:Hi},.5,oe.outBack).then(()=>Gn(new A(0,Hi,1),16765562,14,4))},r=h=>{t&&(e||(t.root.rotation.y=-.35+Math.sin(nn.time*1.2)*.12),t.root.position.y+=(n+Math.sin(nn.time*2)*.12-t.root.position.y)*Math.min(1,h*4))};i.updaters.clear(),i.updaters.add(r),s("wood");const a=jt("div","chest-screen");a.appendChild(tr({back:()=>{t==null||t.root.removeFromParent(),i.updaters.clear(),Fn()},title:"Kisten"}));const o=jt("div","chest-shop");a.appendChild(o),pn().appendChild(a);const l=()=>{o.innerHTML=Object.entries(js).map(([h,u])=>{const f=tt().chests[h],p=u.odds.map((m,d)=>m?`${Ta[d].name} ${Math.round(m*100)}%`:"").filter(Boolean).join(" · "),g=u.cost.coins?`${at("coin")} ${xe(u.cost.coins)}`:`${at("gem")} ${xe(u.cost.gems)}`,v=u.cost.coins?tt().coins>=u.cost.coins:tt().gems>=u.cost.gems;return`<div class="chest-card panel" style="--cc:${u.color}" data-k="${h}"><h3>${Pt(u.name)}</h3><div class="own">Im Besitz: <b>${f}</b> · ${u.items} Teil${u.items>1?"e":""}</div><div class="odds">${p}</div>
        ${f?'<button class="btn green open">Öffnen!</button>':""}<button class="btn small  buy" ${v?"":"disabled"}>Kaufen <span class="cost">${g}</span></button></div>`}).join(""),o.querySelectorAll(".chest-card").forEach(h=>{const u=h.dataset.k;h.onpointerenter=()=>{!e&&t&&t.type!==u&&(s(u),t.type=u)},h.querySelector(".buy").onclick=()=>{__(u)?(W("coin"),s(u),t.type=u,l()):W("error")};const f=h.querySelector(".open");f&&(f.onclick=()=>c(u))})},c=async h=>{if(e)return;e=!0,tt().chests[h]--,s(h),t.type=h,o.style.display="none",await Ei(.6);for(let _=0;_<9;_++){W("chestShake");const b=.05+_*.015;await ce(t.root.rotation,{z:(_%2?1:-1)*b},.07-_*.003),_%3===2&&Gn(new A(0,Hi+1.3,1.2),16765562,6,3)}t.root.rotation.z=0;const u=v_(h),f=Math.max(...u.filter(_=>_.kind==="item").map(_=>_.item.rarity),0);W(f>=3?"legendary":"chestOpen"),hn(.4),Si(f>=3?"#ffd27a":f>=2?"#d7a8ff":"#ffffff",300,.7),ce(t.lidPivot.rotation,{x:-1.9},.35,oe.outBack),n=.2;const p=[16773570,9425151,14133503,16762941][f];t.rayMat.color.set(p).multiplyScalar(2),ce(t.rayMat,{opacity:.55},.3);const g=_=>t.rays.rotation.y+=_*.8;i.updaters.add(g),Wi(new A(0,Hi+1.4,1.2),.6),Ku(new A(0,Hi+2,1),50),await Ei(.6);const v=jt("div","loot-overlay");v.innerHTML='<div class="loot-cards"></div><button class="btn green big" style="opacity:0">Super!</button>',a.appendChild(v);const m=v.querySelector(".loot-cards");for(const _ of u){let b;if(_.kind==="item"){const x=Ta[_.item.rarity];b=`<div class="loot-card ${x.id}" style="--rc:${x.color}"><img src="${ts(_.item.heroId)}" width="64" height="64" alt=""><div class="lc-r">${x.name}</div><div class="lc-n">${Pt(Hu(_.item))}</div><div class="lc-s">${_.item.slot==="weapon"?at("swords")+" +":at("shield")+" +"}${Math.round(x.bonus*100)}% · ${Pt(Ve[_.item.heroId].name)}</div>${_.equipped?'<div class="lc-new">Automatisch angelegt!</div>':""}</div>`,W(_.item.rarity>=2?"gem":"coin")}else _.kind==="coins"?(b=`<div class="loot-card" style="--rc:#ffc83d"><div class="lc-ic">${at("coin")}</div><div class="lc-n">${xe(_.amount)}</div><div class="lc-s">Münzen</div></div>`,W("coin")):(b=`<div class="loot-card" style="--rc:#e64bd0"><div class="lc-ic">${at("gem")}</div><div class="lc-n">${xe(_.amount)}</div><div class="lc-s">Juwelen</div></div>`,W("gem"));m.insertAdjacentHTML("beforeend",b),await Ei(.45)}const d=v.querySelector(".btn");d.style.opacity=1,d.onclick=()=>{W("click"),v.remove(),i.updaters.delete(g),t.rayMat.opacity=0,e=!1,n=Hi,o.style.display="",s(h),t.type=h,l()}};l()}function ss(){Di();const i=Qs();i.setBackground("arena"),os(i),ks("arena");const t=tt().team;ka(i,t,{xs:[-5.2,-3.2,-1.2].slice(0,t.length),yaw:.6,z:[.3,-.4,.4]});const e=jt("div","arena-screen");e.appendChild(tr({back:Fn,trophies:!0}));const n=tt().arena,s=Rs(n.trophies),r=un[s],a=un[s+1],o=a?(n.trophies-r.min)/(a.min-r.min):1,l=nx();e.insertAdjacentHTML("beforeend",`
    <div class="league panel" style="--lc:${r.color}">
      <div class="shield">${at(r.icon)}</div>
      <div><h2>${Pt(r.name)}</h2><div>${at("trophy")} ${xe(n.trophies)}${a?` / ${xe(a.min)} für ${Pt(a.name)}`:" · Höchste Liga!"}</div><div class="prog"><div style="width:${o*100}%"></div></div><small style="color:var(--muted)">Siege ${n.wins} · Niederlagen ${n.losses}${n.streak>1?` · ${at("fire")} ${n.streak}er-Serie`:""}</small></div>
    </div>
    <div class="opps">${l.map((c,h)=>`
      <div class="opp panel">
        <div class="on">${Pt(c.name)}</div><div class="ot">${at("trophy")} ${xe(c.trophies)} · Stufe ${c.units[0].level}</div>
        <div class="oteam">${c.units.map(u=>`<img src="${ts(u.id)}" alt="${Pt(Ve[u.id].name)}" title="${Pt(Ve[u.id].name)}">`).join("")}</div>
        <div class="opw ${["easy","","hard"][h]}">Stärke ${xe(c.power)} · ${["Leicht","Ebenbürtig","Schwer"][h]}</div>
        <button class="btn ${["green","blue","red"][h]}" data-i="${h}">Kämpfen <span class="cost">+${c.win}${at("trophy")}</span></button>
      </div>`).join("")}</div>
    <div class="center" style="margin-top:14px">
      <button class="btn small gray refresh">${at("reload")} Neue Gegner</button>
      <button class="btn small purple duel">${at("duo")} Lokales Duell (2 Spieler)</button>
    </div>
    <p style="color:var(--muted);font-size:13px;text-align:center;max-width:620px">Arena-Kämpfe: Dein Trupp gegen die Trupps anderer Clanker-Bosse, gesteuert von der KI. Mit „Lokales Duell“ spielt ihr zu zweit an einem Gerät.</p>`),e.querySelectorAll(".opp .btn").forEach(c=>c.onclick=()=>{W("select"),Xn({opponent:l[+c.dataset.i]})}),e.querySelector(".refresh").onclick=()=>{if(tt().coins<20){W("error"),is("Neue Gegner kosten 20 Münzen.");return}tt().coins-=20,n.seed=(n.seed??1)+7,Ue(),W("click"),ss()},e.querySelector(".refresh").insertAdjacentHTML("beforeend",` <span class="cost">${at("coin")} 20</span>`),e.querySelector(".duel").onclick=()=>{W("select"),Xn({duel:{p:1}})},pn().appendChild(e)}function Rl(){const i=y_(),t=wr(),e=o=>at(o.coins?"coin":o.gems?"gem":"chest"),n=o=>o.coins?xe(o.coins):o.gems?xe(o.gems):js[o.chest].name,s=ns(`
    <h2>Täglicher Bonus</h2>
    <div class="sub">Komm jeden Tag wieder. Am 7. Tag wartet eine Goldkiste!</div>
    <div class="daily-grid">${$u.map((o,l)=>`<div class="day ${l<i||!t&&l===i?"done":""} ${t&&l===i?"today":""}"><div>Tag ${l+1}</div><div class="d-ic">${e(o)}</div><b>${n(o)}</b></div>`).join("")}</div>
    <div class="center">${t?'<button class="btn green big claim">Abholen!</button>':'<button class="btn gray">Morgen wieder!</button>'}</div>`,"panel"),r=s.box.querySelector(".claim"),a=s.box.querySelector(".gray");a&&(a.onclick=()=>s.close()),r&&(r.onclick=()=>{const o=b_();o&&(W(o.reward.gems?"gem":o.reward.chest?"chestOpen":"coin"),Si("#ffd27a",200,.35),s.close(),setTimeout(Fn,260))})}function nd(){const i=Fa(),t=ns("","panel"),e=()=>{t.box.innerHTML=`
      <h2>Tägliche Missionen</h2>
      <div class="sub">Schaffst du alle drei, gibt es eine Holzkiste dazu. Morgen kommen neue.</div>
      ${i.list.map((n,s)=>{const r=zs[n.id],a=sc(n);return`<div class="mission ${n.claimed?"claimed":a?"done":""}"><span class="mi">${at(r.icon)}</span><div class="mt"><b>${Pt(r.text(r.goal))}</b><div class="xp-bar"><div style="width:${n.prog/r.goal*100}%"></div></div><small>${n.prog} / ${r.goal}</small></div>${n.claimed?`<span class="mr">${at("check")}</span>`:`<button class="btn small ${a?"green":"gray"}" data-i="${s}" ${a?"":"disabled"}>${r.reward.coins?`${at("coin")} ${r.reward.coins}`:`${at("gem")} ${r.reward.gems}`}</button>`}</div>`}).join("")}
      <div class="center" style="margin-top:14px"><button class="btn green close">Fertig</button></div>`,t.box.querySelector(".close").onclick=()=>{W("click"),t.close(),Fn()},t.box.querySelectorAll("[data-i]").forEach(n=>n.onclick=()=>{const s=S_(+n.dataset.i);s&&(W(s.bonus?"legendary":s.reward.gems?"gem":"coin"),s.bonus&&is("Alle Missionen geschafft: +1 Holzkiste!"),e())})};e()}function id(){const i=tt().settings,t=ns(`
    <h2>Optionen</h2>
    <div class="setting">Soundeffekte <button class="toggle ${i.sound?"on":""}" data-k="sound"></button></div>
    <div class="setting">Musik <button class="toggle ${i.music?"on":""}" data-k="music"></button></div>
    <div class="setting"><span>Timing-Ring<br><small style="color:var(--muted)">Im richtigen Moment tippen</small></span> <button class="toggle ${i.timing?"on":""}" data-k="timing" aria-label="Timing-Ring"></button></div>
    <div class="setting">Grafik <div class="seg">${["low","medium","high"].map(e=>`<button data-q="${e}" class="${bt.quality===e?"on":""}">${{low:"Niedrig",medium:"Mittel",high:"Hoch"}[e]}</button>`).join("")}</div></div>
    <div class="setting">Spielername <input class="pname" maxlength="16" value="${Pt(tt().name)}" style="font:inherit;font-size:16px;padding:6px 10px;border-radius:10px;border:2px solid #120e22;width:160px"></div>
    <div class="setting" style="border:0;color:var(--muted);font-size:14px">Statistik: ${tt().stats.battles} Kämpfe · ${tt().stats.wins} Siege · ${tt().stats.sheep} Schafe verjagt · ${tt().stats.perfect} perfekte Treffer · beste Kombo ${tt().stats.maxCombo}×</div>
    <div class="center" style="margin-top:12px"><button class="btn red small reset">Spielstand löschen</button><button class="btn green done">Fertig</button></div>`,"panel");t.box.querySelectorAll(".toggle").forEach(e=>e.onclick=()=>{const n=e.dataset.k;i[n]=!i[n],e.classList.toggle("on",i[n]),n==="sound"?s_(i[n]):n==="music"&&r_(i[n]),Ue(),W("click")}),t.box.querySelectorAll("[data-q]").forEach(e=>e.onclick=()=>{Qv(e.dataset.q),t.box.querySelectorAll("[data-q]").forEach(n=>n.classList.toggle("on",n===e)),W("click")}),t.box.querySelector(".pname").onchange=e=>{tt().name=e.target.value.trim().slice(0,16)||"Clanker-Boss",Ue()},t.box.querySelector(".reset").onclick=()=>{const e=ns('<h2>Wirklich löschen?</h2><div class="sub">Dein ganzer Fortschritt geht verloren.</div><div class="center"><button class="btn red yes">Ja, löschen</button><button class="btn gray no">Abbrechen</button></div>',"panel");e.box.querySelector(".no").onclick=()=>e.close(),e.box.querySelector(".yes").onclick=()=>{u_(),e.close(),t.close(),setTimeout(Qu,260)}},t.box.querySelector(".done").onclick=()=>{W("click"),t.close(),Fn()}}const gx=Object.freeze(Object.defineProperty({__proto__:null,showArena:ss,showChests:ed,showDaily:Rl,showHeroes:td,showHub:Fn,showMap:ji,showMissions:nd,showSettings:id,showTeamSelect:Xn,showTitle:Qu},Symbol.toStringTag,{value:"Module"})),{showTitle:vx}=gx,_x=h_();Jv(document.getElementById("game"));i_(_x.settings);F_(Pi,Object.keys(es));const xx=["meadow","forest","fortress","arena","village","worldmap"];Promise.all(xx.map(i=>new Promise(t=>{const e=new Image;e.onload=e.onerror=t,e.src=`img/${i}.jpg`}))).then(()=>{document.getElementById("loading").classList.add("hide"),setTimeout(()=>document.getElementById("loading").remove(),500),vx()});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("contextmenu",i=>i.preventDefault());
