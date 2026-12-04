var Qh=0,yc=1,jh=2;var Vr=1,eu=2,Ys=3,Oi=0,Kt=1,Sn=2,xi=0,Zs=1,rn=2,Mc=3,Sc=4,tu=5;var ss=100,nu=101,iu=102,su=103,ru=104,au=200,ou=201,lu=202,cu=203,bc=204,Ec=205,hu=206,uu=207,du=208,fu=209,pu=210,mu=211,gu=212,_u=213,xu=214,Xa=0,qa=1,Ya=2,Us=3,Za=4,Ka=5,Ja=6,$a=7,So=0,vu=1,yu=2,si=0,Wr=1,Xr=2,qr=3,rs=4,Yr=5,Zr=6,Kr=7;var Tc=300,as=301,Ks=302,bo=303,Eo=304,Qa=1e3,Kn=1001,ja=1002,nn=1003,Mu=1004;var Jr=1005;var sn=1006,To=1007;var vi=1008;var bn=1009,wc=1010,Ac=1011,Js=1012,wo=1013,Hn=1014,Un=1015,on=1016,Ao=1017,Ro=1018,os=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,Gn=1023,pi=1026,yi=1027,Co=1028,Po=1029,Bi=1030,Io=1031;var Lo=1033,$r=33776,Qr=33777,jr=33778,ea=33779,Do=35840,No=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37488,Ho=37489,ta=37490,Go=37491,Vo=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Ko=37814,Jo=37815,$o=37816,Qo=37817,jo=37818,el=37819,tl=37820,nl=37821,il=36492,sl=36494,rl=36495,al=36283,ol=36284,na=36285,ll=36286;var Mr=2300,eo=2301,Ga=2302,uc=2303,dc=2400,fc=2401,pc=2402;var Su=3200;var ia=0,bu=1,Mi="",Ot="srgb",Sr="srgb-linear",br="linear",xt="srgb";var Va=7680;var Eu=519,Tu=512,wu=513,Au=514,Lc=515,Ru=516,Cu=517,Dc=518,Nc=519,Pu=35044;var Uc="300 es",Nn=2e3,Fs=2001;function Hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Os(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Iu(){let i=Os("canvas");return i.style.display="block",i}var yh={},Bs=null;function Fc(...i){let e="THREE."+i.shift();Bs?Bs("log",e,...i):console.log(e,...i)}function Lu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ze(...i){i=Lu(i);let e="THREE."+i.shift();if(Bs)Bs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function $e(...i){i=Lu(i);let e="THREE."+i.shift();if(Bs)Bs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function yr(...i){let e=i.join(" ");e in yh||(yh[e]=!0,Ze(...i))}function Du(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Nu={[Xa]:Xa,[Ya]:Ja,[Za]:Za,[Us]:Ka,[qa]:qa,[Ja]:Ya,[$a]:$a,[Ka]:Us},Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,to=180/Math.PI;function sa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Vd(i,e){return(i%e+e)%e}function Vl(i,e,t){return(1-t)*i+t*e}function Uu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wd(i,e){if(e.constructor===Float32Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Xd(i,e){if(e.constructor===Float32Array)return i;let t=Oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},dn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],p=n[s+3],d=r[a+0],f=r[a+1],v=r[a+2],b=r[a+3];if(p!==b||l!==d||c!==f||u!==v){let g=l*d+c*f+u*v+p*b;g<0&&(d=-d,f=-f,v=-v,b=-b,g=-g);let m=1-o;if(g<.9995){let T=Math.acos(g),D=Math.sin(T);m=Math.sin(m*T)/D,o=Math.sin(o*T)/D,l=l*m+d*o,c=c*m+f*o,u=u*m+v*o,p=p*m+b*o}else{l=l*m+d*o,c=c*m+f*o,u=u*m+v*o,p=p*m+b*o;let T=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=T,c*=T,u*=T,p*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],p=r[a],d=r[a+1],f=r[a+2],v=r[a+3];return e[t]=o*v+u*p+l*f-c*d,e[t+1]=l*v+u*d+c*p-o*f,e[t+2]=c*v+u*f+o*d-l*p,e[t+3]=u*v-o*p-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),p=o(r/2),d=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=d*u*p+c*f*v,this._y=c*f*p-d*u*v,this._z=c*u*v+d*f*p,this._w=c*u*p-d*f*v;break;case"YXZ":this._x=d*u*p+c*f*v,this._y=c*f*p-d*u*v,this._z=c*u*v-d*f*p,this._w=c*u*p+d*f*v;break;case"ZXY":this._x=d*u*p-c*f*v,this._y=c*f*p+d*u*v,this._z=c*u*v+d*f*p,this._w=c*u*p-d*f*v;break;case"ZYX":this._x=d*u*p-c*f*v,this._y=c*f*p+d*u*v,this._z=c*u*v-d*f*p,this._w=c*u*p+d*f*v;break;case"YZX":this._x=d*u*p+c*f*v,this._y=c*f*p+d*u*v,this._z=c*u*v-d*f*p,this._w=c*u*p-d*f*v;break;case"XZY":this._x=d*u*p-c*f*v,this._y=c*f*p-d*u*v,this._z=c*u*v+d*f*p,this._w=c*u*p+d*f*v;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],d=n+o+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+l*c+a*p-o*u,this.y=n+l*u+o*c-r*p,this.z=s+l*p+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wl.copy(this).projectOnVector(e),this.sub(Wl)}reflect(e){return this.sub(Wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new z,Mh=new dn,Qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],p=n[7],d=n[2],f=n[5],v=n[8],b=s[0],g=s[3],m=s[6],T=s[1],D=s[4],R=s[7],N=s[2],L=s[5],y=s[8];return r[0]=a*b+o*T+l*N,r[3]=a*g+o*D+l*L,r[6]=a*m+o*R+l*y,r[1]=c*b+u*T+p*N,r[4]=c*g+u*D+p*L,r[7]=c*m+u*R+p*y,r[2]=d*b+f*T+v*N,r[5]=d*g+f*D+v*L,r[8]=d*m+f*R+v*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,d=o*l-u*r,f=c*r-a*l,v=t*p+n*d+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=p*b,e[1]=(s*c-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Qe,Sh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qd(){let i={enabled:!0,workingColorSpace:Sr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Sr]:{primaries:e,whitePoint:n,transfer:br,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Sh,fromXYZ:bh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var rt=qd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vs===void 0&&(vs=Os("canvas")),vs.width=e.width,vs.height=e.height;let s=vs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Os("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fi(t[n]/255)*255):t[n]=fi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yd=0,zs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=sa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Zd=0,Yl=new z,fn=class i extends Jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=sn,a=vi,o=Gn,l=bn,c=i.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=sa(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Tc;fn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],p=l[8],d=l[1],f=l[5],v=l[9],b=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(p-b)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(p+b)<.1&&Math.abs(v+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(c+1)/2,R=(f+1)/2,N=(m+1)/2,L=(u+d)/4,y=(p+b)/4,A=(v+g)/4;return D>R&&D>N?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=L/n,r=y/n):R>N?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=L/s,r=A/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=y/r,s=A/r),this.set(n,s,r,t),this}let T=Math.sqrt((g-v)*(g-v)+(p-b)*(p-b)+(d-u)*(d-u));return Math.abs(T)<.001&&(T=1),this.x=(g-v)/T,this.y=(p-b)/T,this.z=(d-u)/T,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zt=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Er=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var so=class extends fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ft=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,u,p,d,f,v,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,p,d,f,v,b,g)}set(e,t,n,s,r,a,o,l,c,u,p,d,f,v,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=p,m[14]=d,m[3]=f,m[7]=v,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*p,v=o*u,b=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+v*c,t[5]=d-b*c,t[9]=-o*l,t[2]=b-d*c,t[6]=v+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,f=l*p,v=c*u,b=c*p;t[0]=d+b*o,t[4]=v*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=f*o-v,t[6]=b+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,f=l*p,v=c*u,b=c*p;t[0]=d-b*o,t[4]=-a*p,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,f=a*p,v=o*u,b=o*p;t[0]=l*u,t[4]=v*c-f,t[8]=d*c+b,t[1]=l*p,t[5]=b*c+d,t[9]=f*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=b-d*p,t[8]=v*p+f,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*p+v,t[10]=d-b*p}else if(e.order==="XZY"){let d=a*l,f=a*c,v=o*l,b=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=d*p+b,t[5]=a*u,t[9]=f*p-v,t[2]=v*p-f,t[6]=o*u,t[10]=b*p+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Jd)}lookAt(e,t,n){let s=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),wi.crossVectors(n,wn),wi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),wi.crossVectors(n,wn)),wi.normalize(),_a.crossVectors(wn,wi),s[0]=wi.x,s[4]=_a.x,s[8]=wn.x,s[1]=wi.y,s[5]=_a.y,s[9]=wn.y,s[2]=wi.z,s[6]=_a.z,s[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],p=n[5],d=n[9],f=n[13],v=n[2],b=n[6],g=n[10],m=n[14],T=n[3],D=n[7],R=n[11],N=n[15],L=s[0],y=s[4],A=s[8],V=s[12],O=s[1],k=s[5],Y=s[9],X=s[13],U=s[2],j=s[6],ne=s[10],K=s[14],_e=s[3],ee=s[7],ce=s[11],me=s[15];return r[0]=a*L+o*O+l*U+c*_e,r[4]=a*y+o*k+l*j+c*ee,r[8]=a*A+o*Y+l*ne+c*ce,r[12]=a*V+o*X+l*K+c*me,r[1]=u*L+p*O+d*U+f*_e,r[5]=u*y+p*k+d*j+f*ee,r[9]=u*A+p*Y+d*ne+f*ce,r[13]=u*V+p*X+d*K+f*me,r[2]=v*L+b*O+g*U+m*_e,r[6]=v*y+b*k+g*j+m*ee,r[10]=v*A+b*Y+g*ne+m*ce,r[14]=v*V+b*X+g*K+m*me,r[3]=T*L+D*O+R*U+N*_e,r[7]=T*y+D*k+R*j+N*ee,r[11]=T*A+D*Y+R*ne+N*ce,r[15]=T*V+D*X+R*K+N*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],d=e[10],f=e[14],v=e[3],b=e[7],g=e[11],m=e[15],T=l*f-c*d,D=o*f-c*p,R=o*d-l*p,N=a*f-c*u,L=a*d-l*u,y=a*p-o*u;return t*(b*T-g*D+m*R)-n*(v*T-g*N+m*L)+s*(v*D-b*N+m*y)-r*(v*R-b*L+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],d=e[10],f=e[11],v=e[12],b=e[13],g=e[14],m=e[15],T=t*o-n*a,D=t*l-s*a,R=t*c-r*a,N=n*l-s*o,L=n*c-r*o,y=s*c-r*l,A=u*b-p*v,V=u*g-d*v,O=u*m-f*v,k=p*g-d*b,Y=p*m-f*b,X=d*m-f*g,U=T*X-D*Y+R*k+N*O-L*V+y*A;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/U;return e[0]=(o*X-l*Y+c*k)*j,e[1]=(s*Y-n*X-r*k)*j,e[2]=(b*y-g*L+m*N)*j,e[3]=(d*L-p*y-f*N)*j,e[4]=(l*O-a*X-c*V)*j,e[5]=(t*X-s*O+r*V)*j,e[6]=(g*R-v*y-m*D)*j,e[7]=(u*y-d*R+f*D)*j,e[8]=(a*Y-o*O+c*A)*j,e[9]=(n*O-t*Y-r*A)*j,e[10]=(v*L-b*R+m*T)*j,e[11]=(p*R-u*L-f*T)*j,e[12]=(o*V-a*k-l*A)*j,e[13]=(t*k-n*V+s*A)*j,e[14]=(b*D-v*N-g*T)*j,e[15]=(u*N-p*D+d*T)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,p=o+o,d=r*c,f=r*u,v=r*p,b=a*u,g=a*p,m=o*p,T=l*c,D=l*u,R=l*p,N=n.x,L=n.y,y=n.z;return s[0]=(1-(b+m))*N,s[1]=(f+R)*N,s[2]=(v-D)*N,s[3]=0,s[4]=(f-R)*L,s[5]=(1-(d+m))*L,s[6]=(g+T)*L,s[7]=0,s[8]=(v+D)*y,s[9]=(g-T)*y,s[10]=(1-(d+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,u=1/o,p=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=p,Fn.elements[9]*=p,Fn.elements[10]*=p,t.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Nn,l=!1){let c=this.elements,u=2*r/(t-e),p=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),v,b;if(l)v=r/(a-r),b=a*r/(a-r);else if(o===Nn)v=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Fs)v=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn,l=!1){let c=this.elements,u=2/(t-e),p=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),v,b;if(l)v=1/(a-r),b=a/(a-r);else if(o===Nn)v=-2/(a-r),b=-(a+r)/(a-r);else if(o===Fs)v=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new z,Fn=new ft,Kd=new z(0,0,0),Jd=new z(1,1,1),wi=new z,_a=new z,wn=new z,Eh=new ft,Th=new dn,_n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],p=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Th.setFromEuler(this),this.setFromQuaternion(Th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var Tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$d=0,wh=new z,Ms=new dn,li=new ft,xa=new z,fr=new z,Qd=new z,jd=new dn,Ah=new z(1,0,0),Rh=new z(0,1,0),Ch=new z(0,0,1),Ph={type:"added"},ef={type:"removed"},Ss={type:"childadded",child:null},Zl={type:"childremoved",child:null},Ht=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new _n,n=new dn,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new Qe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return wh.copy(e).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(fr,xa,this.up):li.lookAt(xa,fr,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(li),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ph),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ef),Zl.child=e,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ph),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let p=l[c];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),d=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ht.DEFAULT_UP=new z(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(c,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=u.position.distanceTo(p.position),f=.02,v=.005;c.inputState.pinching&&d>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},va={h:0,s:0,l:0};function Kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Vd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Kl(a,r,e+1/3),this.g=Kl(a,r,e),this.b=Kl(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fi(e.r),this.g=fi(e.g),this.b=fi(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return rt.workingToColorSpace(un.copy(this),e),Math.round(ut(un.r*255,0,255))*65536+Math.round(ut(un.g*255,0,255))*256+Math.round(ut(un.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(un.copy(this),t);let n=un.r,s=un.g,r=un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=Ot){rt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,s=un.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(va);let n=Vl(Ai.h,va.h,t),s=Vl(Ai.s,va.s,t),r=Vl(Ai.l,va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new We;We.NAMES=Fu;var es=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var $n=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new z,ci=new z,Jl=new z,hi=new z,bs=new z,Es=new z,Ih=new z,$l=new z,Ql=new z,jl=new z,ec=new Bt,tc=new Bt,nc=new Bt,Ii=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ci.subVectors(n,t),Jl.subVectors(e,t);let a=On.dot(On),o=On.dot(ci),l=On.dot(Jl),c=ci.dot(ci),u=ci.dot(Jl),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-o*u)*d,v=(a*u-o*l)*d;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,hi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,hi.x),l.addScaledVector(a,hi.y),l.addScaledVector(o,hi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ec.setScalar(0),tc.setScalar(0),nc.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,n),nc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ci.subVectors(e,t),On.cross(ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),On.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Es.subVectors(r,n),$l.subVectors(e,n);let l=bs.dot($l),c=Es.dot($l);if(l<=0&&c<=0)return t.copy(n);Ql.subVectors(e,s);let u=bs.dot(Ql),p=Es.dot(Ql);if(u>=0&&p<=u)return t.copy(s);let d=l*p-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(bs,a);jl.subVectors(e,r);let f=bs.dot(jl),v=Es.dot(jl);if(v>=0&&f<=v)return t.copy(r);let b=f*c-l*v;if(b<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Es,o);let g=u*v-f*p;if(g<=0&&p-u>=0&&f-v>=0)return Ih.subVectors(r,s),o=(p-u)/(p-u+(f-v)),t.copy(s).addScaledVector(Ih,o);let m=1/(g+b+d);return a=b*m,o=d*m,t.copy(n).addScaledVector(bs,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),Ma.subVectors(this.max,pr),Ts.subVectors(e.a,pr),ws.subVectors(e.b,pr),As.subVectors(e.c,pr),Ri.subVectors(ws,Ts),Ci.subVectors(As,ws),Ji.subVectors(Ts,As);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];return!ic(t,Ts,ws,As,Ma)||(t=[1,0,0,0,1,0,0,0,1],!ic(t,Ts,ws,As,Ma))?!1:(Sa.crossVectors(Ri,Ci),t=[Sa.x,Sa.y,Sa.z],ic(t,Ts,ws,As,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ui=[new z,new z,new z,new z,new z,new z,new z,new z],Bn=new z,ya=new Qn,Ts=new z,ws=new z,As=new z,Ri=new z,Ci=new z,Ji=new z,pr=new z,Ma=new z,Sa=new z,$i=new z;function ic(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),u=n.dot($i);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qt=new z,ba=new Ke,nf=0,Lt=class extends Jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=e!==void 0?Oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Xd(e,this.array)}};var wr=class extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ar=class extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},sf=new Qn,mr=new z,sc=new z,jn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(sc)),this.expandByPoint(mr.copy(e.center).sub(sc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rf=0,Dn=new ft,rc=new Ht,Rs=new z,An=new Qn,gr=new Qn,jt=new z,Tt=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?Ar:wr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return rc.lookAt(e),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(jt.addVectors(An.min,gr.min),An.expandByPoint(jt),jt.addVectors(An.max,gr.max),An.expandByPoint(jt)):(An.expandByPoint(gr.min),An.expandByPoint(gr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)jt.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),jt.add(Rs)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let V=0;V<n.count;V++)o[V]=new z,l[V]=new z;let u=new z,p=new z,d=new z,f=new Ke,v=new Ke,b=new Ke,g=new z,m=new z;function T(V,O,k){c[V]=c[O]=c[k]=1,u.fromBufferAttribute(n,V),p.fromBufferAttribute(n,O),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,V),v.fromBufferAttribute(r,O),b.fromBufferAttribute(r,k),p.sub(u),d.sub(u),v.sub(f),b.sub(f);let Y=1/(v.x*b.y-b.x*v.y);isFinite(Y)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(d,-v.y).multiplyScalar(Y),m.copy(d).multiplyScalar(v.x).addScaledVector(p,-b.x).multiplyScalar(Y),o[V].add(g),o[O].add(g),o[k].add(g),l[V].add(m),l[O].add(m),l[k].add(m))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let V=0,O=D.length;V<O;++V){let k=D[V],Y=k.start,X=k.count;for(let U=Y,j=Y+X;U<j;U+=3)T(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let R=new z,N=new z,L=new z,y=new z;function A(V){L.fromBufferAttribute(s,V),y.copy(L);let O=o[V];R.copy(O),R.sub(L.multiplyScalar(L.dot(O))).normalize(),N.crossVectors(y,O);let Y=N.dot(l[V])<0?-1:1;a.setXYZW(V,R.x,R.y,R.z,Y)}for(let V=0,O=n.count;V<O;++V)c[V]&&A(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,u=new z,p=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let v=e.getX(d+0),b=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),p.subVectors(s,r),u.cross(p),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,p=o.normalized,d=new c.constructor(l.length*u),f=0,v=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*u;for(let m=0;m<u;m++)d[v++]=c[f++]}return new Lt(d,u,p)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,p=c.length;u<p;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],p=r[c];for(let d=0,f=p.length;d<f;d++)u.push(p[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new z,af=new z,of=new Qe,zn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ac.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||of.getNormalMatrix(e),s=this.coplanarPoint(ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,kn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=sa(),this.name="",this.type="Material",this.blending=Zs,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Ec,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Va,this.stencilZFail=Va,this.stencilZPass=Va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ke().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var di=new z,oc=new z,Ea=new z,Ta=new z,Hs=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(di.copy(this.origin).addScaledVector(this.direction,t),di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){oc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(oc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),u=Math.abs(1-a*a),p,d,f,v;if(u>0)if(p=a*l-o,d=a*o-l,v=r*u,p>=0)if(d>=-v)if(d<=v){let b=1/u;p*=b,d*=b,f=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;else d<=-v?(p=Math.max(0,-(-a*r+o)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=v?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(a*r+o)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=a>0?-r:r,p=Math.max(0,-(a*d+o)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(oc).addScaledVector(Ea,d),f}intersectSphere(e,t){if(e.radius<0)return null;di.subVectors(e.center,this.origin);let n=di.dot(this.direction),s=di.dot(di)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,di)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,d=e.y-a.y,f=e.z-a.z,v=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,T=n.y-a.y,D=n.z-a.z,R=Math.abs(l),N=Math.abs(c),L=Math.abs(u),y,A,V,O,k,Y,X,U,j,ne,K,_e;if(R>=N&&R>=L?(V=l,Y=p,j=v,_e=m,l>=0?(y=c,A=u,O=d,k=f,X=b,U=g,ne=T,K=D):(y=u,A=c,O=f,k=d,X=g,U=b,ne=D,K=T)):N>=L?(V=c,Y=d,j=b,_e=T,c>=0?(y=u,A=l,O=f,k=p,X=g,U=v,ne=D,K=m):(y=l,A=u,O=p,k=f,X=v,U=g,ne=m,K=D)):(V=u,Y=f,j=g,_e=D,u>=0?(y=l,A=c,O=p,k=d,X=v,U=b,ne=m,K=T):(y=c,A=l,O=d,k=p,X=b,U=v,ne=T,K=m)),V===0)return null;let ee=y/V,ce=A/V,me=1/V,Be=O-ee*Y,Je=k-ce*Y,ae=X-ee*j,we=U-ce*j,Ue=ne-ee*_e,ke=K-ce*_e,Pe=Ue*we-ke*ae,Ve=Be*ke-Je*Ue,pt=ae*Je-we*Be;if(s){if(Pe<0||Ve<0||pt<0)return null}else if((Pe<0||Ve<0||pt<0)&&(Pe>0||Ve>0||pt>0))return null;let Ge=Pe+Ve+pt;if(Ge===0)return null;let tt=me*(Pe*Y+Ve*j+pt*_e);return(Ge>0?tt<0:tt>0)?null:this.at(tt/Ge,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=So,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lh=new ft,Qi=new Hs,wa=new jn,Dh=new z,Aa=new z,Ra=new z,Ca=new z,lc=new z,Pa=new z,Nh=new z,Ia=new z,qe=class extends Ht{constructor(e=new Tt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Pa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],p=r[l];u!==0&&(lc.fromBufferAttribute(p,e),a?Pa.addScaledVector(lc,u):Pa.addScaledVector(lc.sub(t),u))}t.add(Pa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(wa.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(wa,Dh)===null||Qi.origin.distanceToSquared(Dh)>(e.far-e.near)**2))&&(Lh.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=d.length;v<b;v++){let g=d[v],m=a[g.materialIndex],T=Math.max(g.start,f.start),D=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let R=T,N=D;R<N;R+=3){let L=o.getX(R),y=o.getX(R+1),A=o.getX(R+2);s=La(this,m,e,n,c,u,p,L,y,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=v,m=b;g<m;g+=3){let T=o.getX(g),D=o.getX(g+1),R=o.getX(g+2);s=La(this,a,e,n,c,u,p,T,D,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,b=d.length;v<b;v++){let g=d[v],m=a[g.materialIndex],T=Math.max(g.start,f.start),D=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let R=T,N=D;R<N;R+=3){let L=R,y=R+1,A=R+2;s=La(this,m,e,n,c,u,p,L,y,A),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let g=v,m=b;g<m;g+=3){let T=g,D=g+1,R=g+2;s=La(this,a,e,n,c,u,p,T,D,R),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function cf(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Ia.copy(o),Ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ia);return c<t.near||c>t.far?null:{distance:c,point:Ia.clone(),object:i}}function La(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Aa),i.getVertexPosition(l,Ra),i.getVertexPosition(c,Ca);let u=cf(i,e,t,n,Aa,Ra,Ca,Nh);if(u){let p=new z;Ii.getBarycoord(Nh,Aa,Ra,Ca,p),s&&(u.uv=Ii.getInterpolatedAttribute(s,o,l,c,p,new Ke)),r&&(u.uv1=Ii.getInterpolatedAttribute(r,o,l,c,p,new Ke)),a&&(u.normal=Ii.getInterpolatedAttribute(a,o,l,c,p,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new z,materialIndex:0};Ii.getNormal(Aa,Ra,Ca,d.normal),u.face=d,u.barycoord=p}return u}var Rr=class extends fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=nn,u=nn,p,d){super(null,a,o,l,c,u,s,r,p,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new ft,Uh=new ft,Da=[],Fh=new Qn,hf=new ft,_r=new qe,xr=new jn,Pr=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Fh.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Fh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),xr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(xr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(n),e.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Uh.multiplyMatrices(n,Cs),_r.matrixWorld=Uh,_r.raycast(e,Da);for(let a=0,o=Da.length;a<o;a++){let l=Da[a];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Co,Un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ji=new jn,uf=new Ke(.5,.5),Na=new z,Li=class{constructor(e=new zn,t=new zn,n=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],p=r[5],d=r[6],f=r[7],v=r[8],b=r[9],g=r[10],m=r[11],T=r[12],D=r[13],R=r[14],N=r[15];if(s[0].setComponents(c-a,f-u,m-v,N-T).normalize(),s[1].setComponents(c+a,f+u,m+v,N+T).normalize(),s[2].setComponents(c+o,f+p,m+b,N+D).normalize(),s[3].setComponents(c-o,f-p,m-b,N-D).normalize(),n)s[4].setComponents(l,d,g,R).normalize(),s[5].setComponents(c-l,f-d,m-g,N-R).normalize();else if(s[4].setComponents(c-l,f-d,m-g,N-R).normalize(),t===Nn)s[5].setComponents(c+l,f+d,m+g,N+R).normalize();else if(t===Fs)s[5].setComponents(l,d,g,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=uf.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Na.x=s.normal.x>0?e.max.x:e.min.x,Na.y=s.normal.y>0?e.max.y:e.min.y,Na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oh=new ft,ro=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Oh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Li),n[s].setFromProjectionMatrix(Oh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Li),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ei=class extends kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ao=new z,oo=new z,Bh=new ft,vr=new Hs,Ua=new jn,cc=new z,zh=new z,ts=class extends Ht{constructor(e=new Tt,t=new ei){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ao.fromBufferAttribute(t,s-1),oo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ao.distanceTo(oo);e.setAttribute("lineDistance",new vt(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;Bh.copy(s).invert(),vr.copy(e.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let b=f,g=v-1;b<g;b+=c){let m=u.getX(b),T=u.getX(b+1),D=Fa(this,e,vr,l,m,T,b);D&&t.push(D)}if(this.isLineLoop){let b=u.getX(v-1),g=u.getX(f),m=Fa(this,e,vr,l,b,g,v-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),v=Math.min(d.count,a.start+a.count);for(let b=f,g=v-1;b<g;b+=c){let m=Fa(this,e,vr,l,b,b+1,b);m&&t.push(m)}if(this.isLineLoop){let b=Fa(this,e,vr,l,v-1,f,v-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ao.fromBufferAttribute(o,s),oo.fromBufferAttribute(o,r),t.distanceSqToSegment(ao,oo,cc,zh)>n)return;cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cc);if(!(c<e.near||c>e.far))return{distance:c,point:zh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var kh=new z,Hh=new z,Gs=class extends ts{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kh.fromBufferAttribute(t,s),Hh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Hh);e.setAttribute("lineDistance",new vt(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Di=class extends kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gh=new ft,mc=new Hs,Oa=new jn,Ba=new z,ti=class extends Ht{constructor(e=new Tt,t=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(s),Oa.radius+=r,e.ray.intersectsSphere(Oa)===!1)return;Gh.copy(s).invert(),mc.copy(e.ray).applyMatrix4(Gh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=d,b=f;v<b;v++){let g=c.getX(v);Ba.fromBufferAttribute(p,g),Vh(Ba,g,l,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let v=d,b=f;v<b;v++)Ba.fromBufferAttribute(p,v),Vh(Ba,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vh(i,e,t,n,s,r,a){let o=mc.distanceSqToPoint(i);if(o<t){let l=new z;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ir=class extends fn{constructor(e=[],t=as,n,s,r,a,o,l,c,u){super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends fn{constructor(e,t,n=Hn,s,r,a,o=nn,l=nn,c,u=pi,p=1){if(u!==pi&&u!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:p};super(d,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Lr=class extends mi{constructor(e,t=Hn,n=as,s,r,a=nn,o=nn,l,c=pi){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Dr=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rt=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],p=[],d=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(p,2));function v(b,g,m,T,D,R,N,L,y,A,V){let O=R/y,k=N/A,Y=R/2,X=N/2,U=L/2,j=y+1,ne=A+1,K=0,_e=0,ee=new z;for(let ce=0;ce<ne;ce++){let me=ce*k-X;for(let Be=0;Be<j;Be++){let Je=Be*O-Y;ee[b]=Je*T,ee[g]=me*D,ee[m]=U,c.push(ee.x,ee.y,ee.z),ee[b]=0,ee[g]=0,ee[m]=L>0?1:-1,u.push(ee.x,ee.y,ee.z),p.push(Be/y),p.push(1-ce/A),K+=1}}for(let ce=0;ce<A;ce++)for(let me=0;me<y;me++){let Be=d+me+j*ce,Je=d+me+j*(ce+1),ae=d+(me+1)+j*(ce+1),we=d+(me+1)+j*ce;l.push(Be,Je,we),l.push(Je,ae,we),_e+=6}o.addGroup(f,_e,V),f+=_e,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gi=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],p=[],d=[],f=[],v=0,b=[],g=n/2,m=0;T(),a===!1&&(e>0&&D(!0),t>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(d,3)),this.setAttribute("uv",new vt(f,2));function T(){let R=new z,N=new z,L=0,y=(t-e)/n;for(let A=0;A<=r;A++){let V=[],O=A/r,k=O*(t-e)+e;for(let Y=0;Y<=s;Y++){let X=Y/s,U=X*l+o,j=Math.sin(U),ne=Math.cos(U);N.x=k*j,N.y=-O*n+g,N.z=k*ne,p.push(N.x,N.y,N.z),R.set(j,y,ne).normalize(),d.push(R.x,R.y,R.z),f.push(X,1-O),V.push(v++)}b.push(V)}for(let A=0;A<s;A++)for(let V=0;V<r;V++){let O=b[V][A],k=b[V+1][A],Y=b[V+1][A+1],X=b[V][A+1];(e>0||V!==0)&&(u.push(O,k,X),L+=3),(t>0||V!==r-1)&&(u.push(k,Y,X),L+=3)}c.addGroup(m,L,0),m+=L}function D(R){let N=v,L=new Ke,y=new z,A=0,V=R===!0?e:t,O=R===!0?1:-1;for(let Y=1;Y<=s;Y++)p.push(0,g*O,0),d.push(0,O,0),f.push(.5,.5),v++;let k=v;for(let Y=0;Y<=s;Y++){let U=Y/s*l+o,j=Math.cos(U),ne=Math.sin(U);y.x=V*ne,y.y=g*O,y.z=V*j,p.push(y.x,y.y,y.z),d.push(0,O,0),L.x=j*.5+.5,L.y=ne*.5*O+.5,f.push(L.x,L.y),v++}for(let Y=0;Y<s;Y++){let X=N+Y,U=k+Y;R===!0?u.push(U,U+1,X):u.push(U+1,U,X),A+=3}c.addGroup(m,A,R===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gt=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,p=e/o,d=t/l,f=[],v=[],b=[],g=[];for(let m=0;m<u;m++){let T=m*d-a;for(let D=0;D<c;D++){let R=D*p-r;v.push(R,-T,0),b.push(0,0,1),g.push(D/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let T=0;T<o;T++){let D=T+c*m,R=T+c*(m+1),N=T+1+c*(m+1),L=T+1+c*m;f.push(D,R,L),f.push(R,N,L)}this.setIndex(f),this.setAttribute("position",new vt(v,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Nr=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],p=new z,d=new z,f=[],v=[],b=[],g=[];for(let m=0;m<=n;m++){let T=[],D=m/n,R=a+D*o,N=e*Math.cos(R),L=Math.sqrt(e*e-N*N),y=0;m===0&&a===0?y=.5/t:m===n&&l===Math.PI&&(y=-.5/t);for(let A=0;A<=t;A++){let V=A/t,O=s+V*r;p.x=-L*Math.cos(O),p.y=N,p.z=L*Math.sin(O),v.push(p.x,p.y,p.z),d.copy(p).normalize(),b.push(d.x,d.y,d.z),g.push(V+y,1-D),T.push(c++)}u.push(T)}for(let m=0;m<n;m++)for(let T=0;T<t;T++){let D=u[m][T+1],R=u[m][T],N=u[m+1][T],L=u[m+1][T+1];(m!==0||a>0)&&f.push(D,R,L),(m!==n-1||l<Math.PI)&&f.push(R,N,L)}this.setIndex(f),this.setAttribute("position",new vt(v,3)),this.setAttribute("normal",new vt(b,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ur=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],p=[],d=new z,f=new z,v=new z;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let T=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(T),f.y=(e+t*Math.cos(g))*Math.sin(T),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(T),d.y=e*Math.sin(T),v.subVectors(f,d).normalize(),u.push(v.x,v.y,v.z),p.push(m/s),p.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,T=(s+1)*(b-1)+g-1,D=(s+1)*(b-1)+g,R=(s+1)*b+g;l.push(m,T,R),l.push(T,D,R)}this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wh(s))s.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function Wh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function df(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Si={clone:ls,merge:mn},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nt=class extends kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=pf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=df(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ft().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vs=class extends Nt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Fr=class extends kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ia,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=So,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lo=class extends kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},co=class extends kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ps(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ni=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ho=class extends Ni{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:r=e,o=2*t-n;break;case pc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:a=e,l=2*n-t;break;case pc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),b=v*v,g=b*v,m=-d*g+2*d*b-d*v,T=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*v+1,D=(-1-f)*g+(1.5+f)*b+.5*v,R=f*g-f*b;for(let N=0;N!==o;++N)r[N]=m*a[u+N]+T*a[c+N]+D*a[l+N]+R*a[p+N];return r}},uo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),p=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*p+a[l+d]*u;return r}},fo=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},po=class extends Ni{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(n-t)/(s-t),b=1-v;for(let g=0;g!==o;++g)r[g]=a[c+g]*b+a[l+g]*v;return r}let d=o*2,f=e-1;for(let v=0;v!==o;++v){let b=a[c+v],g=a[l+v],m=f*d+v*2,T=p[m],D=p[m+1],R=e*d+v*2,N=u[R],L=u[R+1],y=gf(n,t,T,N,s);r[v]=Ou(y,b,D,L,g)}return r}};function Ou(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function mf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function gf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ou(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=mf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ps(t,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ps(e.times,Array),values:Ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),za(e.settings)&&(n.settings={inTangents:Ps(e.settings.inTangents,Array),outTangents:Ps(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new po(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;za(this.settings)&&(Xh(this.settings.inTangents,e),Xh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;za(this.settings)&&(qh(this.settings.inTangents,e),qh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ga,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let p=o*n,d=p-n,f=p+n;for(let v=0;v!==n;++v){let b=t[p+v];if(b!==t[d+v]||b!==t[f+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Xh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function qh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=eo;var Ui=class extends Rn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Mr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="color";var go=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="number";var _o=class extends Ni{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new _o(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Rn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Mr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};xo.prototype.ValueTypeName="vector";var Wa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Yh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Yh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Yh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,p){return c.push(u,p),this},this.removeHandler=function(u){let p=c.indexOf(u);return p!==-1&&c.splice(p,2),this},this.getHandler=function(u){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],v=c[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bu=new vo,Ws=class{constructor(e){this.manager=e!==void 0?e:Bu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,yo=class extends Ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Is.get(a);p===void 0&&(p=[],Is.set(a,p)),p.push({onLoad:t,onError:s})}return a}let o=Os("img");function l(){u(),t&&t(this);let p=Is.get(this)||[];for(let d=0;d<p.length;d++){let f=p[d];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(e)}function c(p){u(),s&&s(p),Wa.remove(`image:${e}`);let d=Is.get(this)||[];for(let f=0;f<d.length;f++){let v=d[f];v.onError&&v.onError(p)}Is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ni=class extends Ws{constructor(e){super(e)}load(e,t,n,s){let r=new fn,a=new yo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ns=class extends Ht{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xs=class extends ns{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hc=new ft,Zh=new z,Kh=new z,Br=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Li,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ka=new z,Ha=new dn,Zn=new z,zr=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ka,Ha,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ka,Ha,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,Zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new z,Jh=new Ke,$h=new Ke,en=class extends zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=to*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,$h),t.subVectors($h,Jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gc=class extends Br{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},is=class extends ns{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_i=class extends zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_c=class extends Br{constructor(){super(new _i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ii=class extends ns{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new _c}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},kr=class extends ns{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Ls=-90,Ds=1,qs=class extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new en(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new en(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new en(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new en(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new en(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,d,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Mo=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Hr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=_f.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function _f(){this._document.hidden===!1&&this.reset()}var zc="\\[\\]\\.:\\/",xf=new RegExp("["+zc+"]","g"),kc="[^"+zc+"]",vf="[^"+zc.replace("\\.","")+"]",yf=/((?:WC+[\/:])*)/.source.replace("WC",kc),Mf=/(WCOD+)?/.source.replace("WCOD",vf),Sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),bf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Ef=new RegExp("^"+yf+Mf+Sf+bf+"$"),Tf=["material","materials","bones","map"],xc=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=xc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J_=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var Gr=class extends Gs{constructor(e=10,t=10,n=4473924,s=8947848){n=new We(n),s=new We(s);let r=t/2,a=e/t,o=e/2,l=[],c=[];for(let d=0,f=0,v=-o;d<=t;d++,v+=a){l.push(-o,0,v,o,0,v),l.push(v,0,-o,v,0,o);let b=d===r?n:s;b.toArray(c,f),f+=3,b.toArray(c,f),f+=3,b.toArray(c,f),f+=3,b.toArray(c,f),f+=3}let u=new Tt;u.setAttribute("position",new vt(l,3)),u.setAttribute("color",new vt(c,3));let p=new ei({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Hc(i,e,t,n){let s=wf(n);switch(t){case Pc:return i*e;case Co:return i*e/s.components*s.byteLength;case Po:return i*e/s.components*s.byteLength;case Bi:return i*e*2/s.components*s.byteLength;case Io:return i*e*2/s.components*s.byteLength;case Ic:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case Lo:return i*e*4/s.components*s.byteLength;case $r:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:case Fo:return Math.max(i,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:case ko:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case ta:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case tl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case il:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case al:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case na:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wf(i){switch(i){case bn:case wc:return{byteLength:1,components:1};case Js:case Ac:case on:return{byteLength:2,components:1};case Ao:case Ro:return{byteLength:2,components:4};case Hn:case wo:case Un:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ad(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,p=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let u=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,u);else{p.sort((f,v)=>f.start-v.start);let d=0;for(let f=1;f<p.length;f++){let v=p[d],b=p[f];b.start<=v.start+v.count+1?v.count=Math.max(v.count,b.start+b.count-v.start):(++d,p[d]=b)}p.length=d+1;for(let f=0,v=p.length;f<v;f++){let b=p[f];i.bufferSubData(c,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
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
#endif`,Lf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,Ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Of=`#ifdef USE_BATCHING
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
#endif`,Bf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gf=`#ifdef USE_IRIDESCENCE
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
#endif`,Vf=`#ifdef USE_BUMPMAP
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qf=`#define PI 3.141592653589793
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
} // validated`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ap=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mp=`#ifdef USE_GRADIENTMAP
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
}`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vp=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,yp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,wp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Ap=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,Ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Op=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Qp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Gm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,tg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Cf,alphahash_pars_fragment:Pf,alphamap_fragment:If,alphamap_pars_fragment:Lf,alphatest_fragment:Df,alphatest_pars_fragment:Nf,aomap_fragment:Uf,aomap_pars_fragment:Ff,batching_pars_vertex:Of,batching_vertex:Bf,begin_vertex:zf,beginnormal_vertex:kf,bsdfs:Hf,iridescence_fragment:Gf,bumpmap_pars_fragment:Vf,clipping_planes_fragment:Wf,clipping_planes_pars_fragment:Xf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Yf,color_fragment:Zf,color_pars_fragment:Kf,color_pars_vertex:Jf,color_vertex:$f,common:Qf,defaultnormal_vertex:jf,displacementmap_pars_vertex:ep,displacementmap_vertex:tp,emissivemap_fragment:np,emissivemap_pars_fragment:ip,colorspace_fragment:sp,colorspace_pars_fragment:rp,envmap_fragment:ap,envmap_common_pars_fragment:op,envmap_pars_fragment:lp,envmap_pars_vertex:cp,envmap_physical_pars_fragment:yp,envmap_vertex:hp,fog_vertex:up,fog_pars_vertex:dp,fog_fragment:fp,fog_pars_fragment:pp,gradientmap_pars_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:xp,lights_pars_begin:vp,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:bp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Ip,logdepthbuf_pars_fragment:Lp,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:Np,map_fragment:Up,map_pars_fragment:Fp,map_particle_fragment:Op,map_particle_pars_fragment:Bp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:kp,morphinstance_vertex:Hp,morphcolor_vertex:Gp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Wp,morphtarget_vertex:Xp,normal_fragment_begin:qp,normal_fragment_maps:Yp,normal_pars_fragment:Zp,normal_pars_vertex:Kp,normal_vertex:Jp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Qp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:_m,specularmap_fragment:xm,specularmap_pars_fragment:vm,tonemapping_fragment:ym,tonemapping_pars_fragment:Mm,transmission_fragment:Sm,transmission_pars_fragment:bm,uv_pars_fragment:Em,uv_pars_vertex:Tm,uv_vertex:wm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Pm,backgroundCube_frag:Im,cube_vert:Lm,cube_frag:Dm,depth_vert:Nm,depth_frag:Um,distance_vert:Fm,distance_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:km,linedashed_frag:Hm,meshbasic_vert:Gm,meshbasic_frag:Vm,meshlambert_vert:Wm,meshlambert_frag:Xm,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:Zm,meshnormal_frag:Km,meshphong_vert:Jm,meshphong_frag:$m,meshphysical_vert:Qm,meshphysical_frag:jm,meshtoon_vert:eg,meshtoon_frag:tg,points_vert:ng,points_frag:ig,shadow_vert:sg,shadow_frag:rg,sprite_vert:ag,sprite_frag:og},Oe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},ai={basic:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:mn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:mn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:mn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:mn([Oe.points,Oe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:mn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:mn([Oe.common,Oe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:mn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:mn([Oe.sprite,Oe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:mn([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:mn([Oe.lights,Oe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ai.physical={uniforms:mn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var cl={r:0,b:0,g:0},lg=new ft,od=new Qe;od.set(-1,0,0,0,1,0,0,0,1);function cg(i,e,t,n,s,r){let a=new We(0),o=s===!0?0:1,l,c,u=null,p=0,d=null;function f(T){let D=T.isScene===!0?T.background:null;if(D&&D.isTexture){let R=T.backgroundBlurriness>0;D=e.get(D,R)}return D}function v(T){let D=!1,R=f(T);R===null?g(a,o):R&&R.isColor&&(g(R,1),D=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?t.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,D){let R=f(D);R&&R.isCubeTexture?(c===void 0&&(c=new qe(new Rt(1,1,1),new Nt({name:"BackgroundCubeMaterial",uniforms:ls(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(N,L,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(D.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=rt.getTransfer(R.colorSpace)!==xt,(u!==R||p!==R.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new qe(new Gt(2,2),new Nt({name:"BackgroundMaterial",uniforms:ls(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=rt.getTransfer(R.colorSpace)!==xt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||p!==R.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,p=R.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function g(T,D){T.getRGB(cl,Bc(i)),t.buffers.color.setClear(cl.r,cl.g,cl.b,D,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,D=1){a.set(T),o=D,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,g(a,o)},render:v,addToRenderList:b,dispose:m}}function hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(k,Y,X,U,j){let ne=!1,K=p(k,U,X,Y);r!==K&&(r=K,c(r.object)),ne=f(k,U,X,j),ne&&v(k,U,X,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,R(k,Y,X,U),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function p(k,Y,X,U){let j=U.wireframe===!0,ne=n[Y.id];ne===void 0&&(ne={},n[Y.id]=ne);let K=k.isInstancedMesh===!0?k.id:0,_e=ne[K];_e===void 0&&(_e={},ne[K]=_e);let ee=_e[X.id];ee===void 0&&(ee={},_e[X.id]=ee);let ce=ee[j];return ce===void 0&&(ce=d(l()),ee[j]=ce),ce}function d(k){let Y=[],X=[],U=[];for(let j=0;j<t;j++)Y[j]=0,X[j]=0,U[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:X,attributeDivisors:U,object:k,attributes:{},index:null}}function f(k,Y,X,U){let j=r.attributes,ne=Y.attributes,K=0,_e=X.getAttributes();for(let ee in _e)if(_e[ee].location>=0){let me=j[ee],Be=ne[ee];if(Be===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(Be=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(Be=k.instanceColor)),me===void 0||me.attribute!==Be||Be&&me.data!==Be.data)return!0;K++}return r.attributesNum!==K||r.index!==U}function v(k,Y,X,U){let j={},ne=Y.attributes,K=0,_e=X.getAttributes();for(let ee in _e)if(_e[ee].location>=0){let me=ne[ee];me===void 0&&(ee==="instanceMatrix"&&k.instanceMatrix&&(me=k.instanceMatrix),ee==="instanceColor"&&k.instanceColor&&(me=k.instanceColor));let Be={};Be.attribute=me,me&&me.data&&(Be.data=me.data),j[ee]=Be,K++}r.attributes=j,r.attributesNum=K,r.index=U}function b(){let k=r.newAttributes;for(let Y=0,X=k.length;Y<X;Y++)k[Y]=0}function g(k){m(k,0)}function m(k,Y){let X=r.newAttributes,U=r.enabledAttributes,j=r.attributeDivisors;X[k]=1,U[k]===0&&(i.enableVertexAttribArray(k),U[k]=1),j[k]!==Y&&(i.vertexAttribDivisor(k,Y),j[k]=Y)}function T(){let k=r.newAttributes,Y=r.enabledAttributes;for(let X=0,U=Y.length;X<U;X++)Y[X]!==k[X]&&(i.disableVertexAttribArray(X),Y[X]=0)}function D(k,Y,X,U,j,ne,K){K===!0?i.vertexAttribIPointer(k,Y,X,j,ne):i.vertexAttribPointer(k,Y,X,U,j,ne)}function R(k,Y,X,U){b();let j=U.attributes,ne=X.getAttributes(),K=Y.defaultAttributeValues;for(let _e in ne){let ee=ne[_e];if(ee.location>=0){let ce=j[_e];if(ce===void 0&&(_e==="instanceMatrix"&&k.instanceMatrix&&(ce=k.instanceMatrix),_e==="instanceColor"&&k.instanceColor&&(ce=k.instanceColor)),ce!==void 0){let me=ce.normalized,Be=ce.itemSize,Je=e.get(ce);if(Je===void 0)continue;let ae=Je.buffer,we=Je.type,Ue=Je.bytesPerElement,ke=we===i.INT||we===i.UNSIGNED_INT||ce.gpuType===wo;if(ce.isInterleavedBufferAttribute){let Pe=ce.data,Ve=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,pt=ce.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Ge=0;Ge<ee.locationSize;Ge++)m(ee.location+Ge,Pe.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Ge=0;Ge<ee.locationSize;Ge++)g(ee.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Ge=0;Ge<ee.locationSize;Ge++)D(ee.location+Ge,Be/ee.locationSize,we,me,Ve*Ue,(pt+Be/ee.locationSize*Ge)*Ue,ke)}else{if(ce.isInstancedBufferAttribute){for(let Pe=0;Pe<ee.locationSize;Pe++)m(ee.location+Pe,ce.meshPerAttribute);k.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Pe=0;Pe<ee.locationSize;Pe++)g(ee.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,ae);for(let Pe=0;Pe<ee.locationSize;Pe++)D(ee.location+Pe,Be/ee.locationSize,we,me,Be*Ue,Be/ee.locationSize*Pe*Ue,ke)}}else if(K!==void 0){let me=K[_e];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(ee.location,me);break;case 3:i.vertexAttrib3fv(ee.location,me);break;case 4:i.vertexAttrib4fv(ee.location,me);break;default:i.vertexAttrib1fv(ee.location,me)}}}}T()}function N(){V();for(let k in n){let Y=n[k];for(let X in Y){let U=Y[X];for(let j in U){let ne=U[j];for(let K in ne)u(ne[K].object),delete ne[K];delete U[j]}}delete n[k]}}function L(k){if(n[k.id]===void 0)return;let Y=n[k.id];for(let X in Y){let U=Y[X];for(let j in U){let ne=U[j];for(let K in ne)u(ne[K].object),delete ne[K];delete U[j]}}delete n[k.id]}function y(k){for(let Y in n){let X=n[Y];for(let U in X){let j=X[U];if(j[k.id]===void 0)continue;let ne=j[k.id];for(let K in ne)u(ne[K].object),delete ne[K];delete j[k.id]}}}function A(k){for(let Y in n){let X=n[Y],U=k.isInstancedMesh===!0?k.id:0,j=X[U];if(j!==void 0){for(let ne in j){let K=j[ne];for(let _e in K)u(K[_e].object),delete K[_e];delete j[ne]}delete X[U],Object.keys(X).length===0&&delete n[Y]}}}function V(){O(),a=!0,r!==s&&(r=s,c(r.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:V,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:g,disableUnusedAttributes:T}}function ug(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let f=0;f<u;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function dg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Gn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let A=y===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==bn&&y!==Un&&!A&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:T,maxVaryings:D,maxFragmentUniforms:R,maxSamples:N,samples:L}}function fg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new zn,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){t=u(p,d,0)},this.setState=function(p,d,f){let v=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{let T=r?0:n,D=T*4,R=m.clippingState||null;l.value=R,R=u(v,d,D,f);for(let N=0;N!==D;++N)R[N]=t[N];m.clippingState=R,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,d,f,v){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,v!==!0||g===null){let m=f+b*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(g===null||g.length<m)&&(g=new Float32Array(m));for(let D=0,R=f;D!==b;++D,R+=4)a.copy(p[D]).applyMatrix4(T,o),a.normal.toArray(g,R),g[R+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var oa=class extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rt(5,5,5),r=new Nt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:xi});r.uniforms.tEquirect.value=t;let a=new qe(s,r),o=t.minFilter;return t.minFilter===vi&&(t.minFilter=sn),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},zu=256,pg=3,mg=20,ld=256,cd=16,gg=3,_g=new z,xg=new We,Qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qs(1,10,null),this._boxMesh=new qe(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=_g}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(xg));let g=new qs(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=v,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zu,Uu(e))}_fromTexture(e,t){e.mapping===as||e.mapping===Ks?this._setSize(e.image.length===0?zu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ku(e,!1,!1),n=Math.log2(e)-pg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ku(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===as||e.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=vg(),this._integrationMaterial=yg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/cd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-gg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(ld*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Mg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function ku(i,e,t){return new oa(i,{minFilter:vi,generateMipmaps:e,type:on,colorSpace:Sr,depthBuffer:t})}function la(i,e,t){return new Nt({name:i,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:Kt,blending:xi,depthTest:!1,depthWrite:!1})}function vg(){return la("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ld}u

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
	`)}function yg(){return la("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function Mg(){return la("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mg}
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
	`)}function Hu(){return la("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gu(){return la("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Sg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===bo||f===Eo)if(e.has(d)){let v=e.get(d).texture;return o(v,d.mapping)}else{let v=d.image;if(v&&v.height>0){let b=new oa(v.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,v=f===bo||f===Eo,b=f===as||f===Ks;if(v||b){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Qs(i)),g=v?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let T=d.image;return v&&T&&T.height>0||b&&T&&l(T)?(n===null&&(n=new Qs(i)),g=v?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function o(d,f){return f===bo?d.mapping=as:f===Eo&&(d.mapping=Ks),d}function l(d){let f=0,v=6;for(let b=0;b<v;b++)d[b]!==void 0&&f++;return f===v}function c(d){let f=d.target;f.removeEventListener("dispose",c);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&yr("WebGLRenderer: "+n+" extension not supported."),s}}}function Eg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let b=r.get(v);b&&(e.remove(b),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(v){let b=v.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function p(v){let b=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let T=b!==null?b.array.length:g.array.length/3-1,D=g.count>=65535?Ar:wr,R=new D(Math.ceil(T/3)*6,1),N=R.array;if(b!==null){let y=b.array;m=b.version;for(let A=0,V=0;A<T;A+=3){let O=y[A+0],k=y[A+1],Y=y[A+2];N[V++]=O,N[V++]=k,N[V++]=k,N[V++]=Y,N[V++]=Y,N[V++]=O}}else{m=g.version;for(let y=0,A=0;y<T;y+=3){let V=y+0,O=y+1,k=y+2;N[A++]=V,N[A++]=O,N[A++]=O,N[A++]=k,N[A++]=k,N[A++]=V}}R.version=m;let L=r.get(v);L&&e.remove(L),r.set(v,R)}function d(v){let b=r.get(v);if(b){let g=v.index;g!==null&&b.version<g.version&&p(v)}else p(v);return r.get(v)}function f(){for(let v in s){let b=s[v].deref();b!==void 0&&l(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:f}}function Tg(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*a),t.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*a,f),t.update(d,n,f))}function u(p,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let b=0;for(let g=0;g<f;g++)b+=d[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function wg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ag(i,e,t){let n=new WeakMap,s=new Bt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==p){let V=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",V)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],D=0;f===!0&&(D=1),v===!0&&(D=2),b===!0&&(D=3);let R=o.attributes.position.count*D,N=1;R>e.maxTextureSize&&(N=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let L=new Float32Array(R*N*4*p),y=new Er(L,R,N,p);y.type=Un,y.needsUpdate=!0;let A=D*4;for(let O=0;O<p;O++){let k=g[O],Y=m[O],X=T[O],U=R*N*4*O;for(let j=0;j<k.count;j++){let ne=j*A;f===!0&&(s.fromBufferAttribute(k,j),L[U+ne+0]=s.x,L[U+ne+1]=s.y,L[U+ne+2]=s.z,L[U+ne+3]=0),v===!0&&(s.fromBufferAttribute(Y,j),L[U+ne+4]=s.x,L[U+ne+5]=s.y,L[U+ne+6]=s.z,L[U+ne+7]=0),b===!0&&(s.fromBufferAttribute(X,j),L[U+ne+8]=s.x,L[U+ne+9]=s.y,L[U+ne+10]=s.z,L[U+ne+11]=X.itemSize===4?s.w:1)}}d={count:p,texture:y,size:new Ke(R,N)},n.set(o,d),o.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Rg(i,e,t,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,p=c.geometry,d=e.get(c,p);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var Cg={[Wr]:"LINEAR_TONE_MAPPING",[Xr]:"REINHARD_TONE_MAPPING",[qr]:"CINEON_TONE_MAPPING",[rs]:"ACES_FILMIC_TONE_MAPPING",[Zr]:"AGX_TONE_MAPPING",[Kr]:"NEUTRAL_TONE_MAPPING",[Yr]:"CUSTOM_TONE_MAPPING"};function Pg(i,e,t,n,s,r){let a=new Zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Tt;u.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new vt([0,2,0,0,2,0],2));let p=new Vs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new qe(u,p),f=new _i(-1,1,1,-1,0,1),v=null,b=null,g=!1,m,T=null,D=[],R=!1;this.setSize=function(N,L){a.setSize(N,L),o!==null&&o.setSize(N,L),l!==null&&l.setSize(N,L);for(let y=0;y<D.length;y++){let A=D[y];A.setSize&&A.setSize(N,L)}},this.setEffects=function(N){D=N,R=D.length>0&&D[0].isRenderPass===!0;let L=a.width,y=a.height;D.length>0&&o===null&&(o=new Zt(L,y,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(L,y,{type:on,depthBuffer:!1,stencilBuffer:!1}));let A=s===!0&&D.some(V=>V.needsDepthTexture===!0);A!==(a.depthTexture!==null)&&(A===!0&&c===null&&(c=new mi(L,y),r===!0&&(c.format=yi,c.type=os)),a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A);for(let V=0;V<D.length;V++){let O=D[V];O.setSize&&O.setSize(L,y),A&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(N,L){if(g||N.toneMapping===si&&D.length===0)return!1;if(T=L,L!==null){let y=L.width,A=L.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return R===!1&&N.setRenderTarget(a),m=N.toneMapping,N.toneMapping=si,!0},this.hasRenderPass=function(){return R},this.end=function(N,L){N.toneMapping=m,g=!0;let y=a,A=o;for(let V=0;V<D.length;V++){let O=D[V];O.enabled!==!1&&(O.render(N,A,y,L),O.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(v!==N.outputColorSpace||b!==N.toneMapping){v=N.outputColorSpace,b=N.toneMapping,p.defines={},rt.getTransfer(v)===xt&&(p.defines.SRGB_TRANSFER="");let V=Cg[b];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,N.setRenderTarget(T),N.render(d,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var hd=new fn,ud=new mi(1,1),dd=new Lr(1),fd=new Er,pd=new so,md=new Ir,Vu=[],Wu=[],Xu=new Float32Array(16),qu=new Float32Array(9),Yu=new Float32Array(4);function js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vu[s];if(r===void 0&&(r=new Float32Array(s),Vu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function dl(i,e){let t=Wu[e];t===void 0&&(t=new Int32Array(e),Wu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ig(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Ug(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Yu.set(n),i.uniformMatrix2fv(this.addr,!1,Yu),$t(t,n)}}function Fg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;qu.set(n),i.uniformMatrix3fv(this.addr,!1,qu),$t(t,n)}}function Og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Xu.set(n),i.uniformMatrix4fv(this.addr,!1,Xu),$t(t,n)}}function Bg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function fl(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function qg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(ud):r=hd,t.setTexture2D(e||r,s)}function Yg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pd,s)}function Zg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(dd):r=md,t.setTextureCube(e||r,s)}function Kg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Lg;case 35665:return Dg;case 35666:return Ng;case 35674:return Ug;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Kg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Qg(i,e){let t=js(e,this.size,2);i.uniform2fv(this.addr,t)}function jg(i,e){let t=js(e,this.size,3);i.uniform3fv(this.addr,t)}function e0(i,e){let t=js(e,this.size,4);i.uniform4fv(this.addr,t)}function t0(i,e){let t=js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n0(i,e){let t=js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i0(i,e){let t=js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function s0(i,e){i.uniform1iv(this.addr,e)}function r0(i,e){i.uniform2iv(this.addr,e)}function a0(i,e){i.uniform3iv(this.addr,e)}function o0(i,e){i.uniform4iv(this.addr,e)}function l0(i,e){i.uniform1uiv(this.addr,e)}function c0(i,e){i.uniform2uiv(this.addr,e)}function h0(i,e){i.uniform3uiv(this.addr,e)}function u0(i,e){i.uniform4uiv(this.addr,e)}function d0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(ud):a=hd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function f0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||pd,r[a])}function p0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(dd):a=md;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function m0(i,e,t){let n=this.cache,s=e.length,r=dl(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||fd,r[a])}function g0(i){switch(i){case 5126:return $g;case 35664:return Qg;case 35665:return jg;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return i0;case 5124:case 35670:return s0;case 35667:case 35671:return r0;case 35668:case 35672:return a0;case 35669:case 35673:return o0;case 5125:return l0;case 36294:return c0;case 36295:return h0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return m0}}var Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}},Xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g0(t.type)}},qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Zu(i,e){i.seq.push(e),i.map[e.id]=e}function _0(i,e,t){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zu(t,c===void 0?new Wc(o,i,e):new Xc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new qc(o),Zu(t,p)),t=p}}}var $s=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Ku(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var x0=37297,v0=0;function y0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ju=new Qe;function M0(i){rt._getMatrix(Ju,rt.workingColorSpace,i);let e=`mat3( ${Ju.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case br:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $u(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+y0(i.getShaderSource(e),o)}else return r}function S0(i,e){let t=M0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var b0={[Wr]:"Linear",[Xr]:"Reinhard",[qr]:"Cineon",[rs]:"ACESFilmic",[Zr]:"AgX",[Kr]:"Neutral",[Yr]:"Custom"};function E0(i,e){let t=b0[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hl=new z;function T0(){rt.getLuminanceCoefficients(hl);let i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function A0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function R0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function aa(i){return i!==""}function Qu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ju(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(C0,P0)}function P0(i,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yc(t)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ed(i){return i.replace(I0,L0)}function L0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function td(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var D0={[Vr]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function N0(i){return D0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U0={[Ks]:"ENVMAP_MODE_REFRACTION"};function F0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":U0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O0={[So]:"ENVMAP_BLENDING_MULTIPLY",[vu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function B0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":O0[i.combine]||"ENVMAP_BLENDING_NONE"}function z0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=N0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=F0(t),p=B0(t),d=w0(t),f=A0(r),v=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(aa).join(`
`),g.length>0&&(g+=`
`)):(b=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),g=[td(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?it.tonemapping_pars_fragment:"",t.toneMapping!==si?E0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,S0("linearToOutputTexel",t.outputColorSpace),T0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(aa).join(`
`)),a=Yc(a),a=Qu(a,t),a=ju(a,t),o=Yc(o),o=Qu(o,t),o=ju(o,t),a=ed(a),o=ed(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=m+b+a,D=m+g+o,R=Ku(s,s.VERTEX_SHADER,T),N=Ku(s,s.FRAGMENT_SHADER,D);s.attachShader(v,R),s.attachShader(v,N),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(O){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(N)||"",U=k.trim(),j=Y.trim(),ne=X.trim(),K=!0,_e=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,N);else{let ee=$u(s,R,"vertex"),ce=$u(s,N,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+U+`
`+ee+`
`+ce)}else U!==""?Ze("WebGLProgram: Program Info Log:",U):(j===""||ne==="")&&(_e=!1);_e&&(O.diagnostics={runnable:K,programLog:U,vertexShader:{log:j,prefix:b},fragmentShader:{log:ne,prefix:g}})}s.deleteShader(R),s.deleteShader(N),y=new $s(s,v),A=R0(s,v)}let y;this.getUniforms=function(){return y===void 0&&L(this),y};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(v,x0)),V},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=v0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=N,this}var k0=0,Zc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kc(e),t.set(e,n)),n}},Kc=class{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}};function H0(i){return i===Bi||i===ta||i===na}function G0(i,e,t,n,s,r){let a=new Tr,o=new Zc,l=new Set,c=[],u=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function v(y,A,V,O,k,Y){let X=O.fog,U=k.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?O.environment:null,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=e.get(y.envMap||j,ne),_e=d[y.type],ee=n.precision;y.precision!==null&&(ee=n.getMaxPrecision(y.precision),ee!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",ee,"instead."));let ce=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,me=ce!==void 0?ce.length:0,Be=0;U.morphAttributes.position!==void 0&&(Be=1),U.morphAttributes.normal!==void 0&&(Be=2),U.morphAttributes.color!==void 0&&(Be=3);let Je,ae,we,Ue;if(_e){let De=ai[_e];Je=De.vertexShader,ae=De.fragmentShader}else{Je=y.vertexShader,ae=y.fragmentShader;let De=o.getVertexShaderStage(y),ht=o.getFragmentShaderStage(y);o.update(y,De,ht),we=De.id,Ue=ht.id}let ke=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ve=k.isInstancedMesh===!0,pt=k.isBatchedMesh===!0,Ge=!!y.map,tt=!!y.matcap,at=!!K,je=at&&K.isPMREMTexture===!0,gt=!!y.aoMap,ot=!!y.lightMap,wt=!!y.bumpMap&&y.wireframe===!1,bt=!!y.normalMap,an=!!y.displacementMap,Ut=!!y.emissiveMap,Vt=!!y.metalnessMap,ln=!!y.roughnessMap,Yt=y.anisotropy>0,C=y.clearcoat>0,Ie=y.diffuseRoughness>0,pe=y.dispersion>0,de=y.retroreflectivity>0,oe=y.iridescence>0,Re=y.sheen>0,Ae=y.transmission>0,Le=Yt&&!!y.anisotropyMap,w=C&&!!y.clearcoatMap,_=C&&!!y.clearcoatNormalMap,F=C&&!!y.clearcoatRoughnessMap,ie=Ie&&!!y.diffuseRoughnessMap,$=oe&&!!y.iridescenceMap,he=oe&&!!y.iridescenceThicknessMap,xe=Re&&!!y.sheenColorMap,Q=Re&&!!y.sheenRoughnessMap,J=!!y.specularMap,fe=!!y.specularColorMap,I=!!y.specularIntensityMap,Z=Ae&&!!y.transmissionMap,q=Ae&&!!y.thicknessMap,Me=!!y.gradientMap,ge=!!y.alphaMap,ye=y.alphaTest>0,Fe=!!y.alphaHash,Ye=!!y.extensions,Te=si;y.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(Te=i.toneMapping);let ze=je?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,et={shaderID:_e,shaderType:y.type,shaderName:y.name,vertexShader:Je,fragmentShader:ae,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ee,batching:pt,batchingColor:pt&&k._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&k.instanceColor!==null,instancingMorph:Ve&&k.morphTexture!==null,outputColorSpace:ke===null?i.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ge,matcap:tt,envMap:at,envMapMode:at&&K.mapping,envMapPMREM:je,envMapMaxLod:je?ze.length-1:null,envMapSize:je?ze[0].width:null,aoMap:gt,lightMap:ot,bumpMap:wt,normalMap:bt,displacementMap:an,emissiveMap:Ut,normalMapObjectSpace:bt&&y.normalMapType===bu,normalMapTangentSpace:bt&&y.normalMapType===ia,packedNormalMap:bt&&y.normalMapType===ia&&H0(y.normalMap.format),metalnessMap:Vt,roughnessMap:ln,anisotropy:Yt,anisotropyMap:Le,clearcoat:C,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:F,diffuseRoughness:Ie,diffuseRoughnessMap:ie,dispersion:pe,retroreflection:de,iridescence:oe,iridescenceMap:$,iridescenceThicknessMap:he,sheen:Re,sheenColorMap:xe,sheenRoughnessMap:Q,specularMap:J,specularColorMap:fe,specularIntensityMap:I,transmission:Ae,transmissionMap:Z,thicknessMap:q,gradientMap:Me,opaque:y.transparent===!1&&y.blending===Zs&&y.alphaToCoverage===!1,alphaMap:ge,alphaTest:ye,alphaHash:Fe,combine:y.combine,mapUv:Ge&&f(y.map.channel),aoMapUv:gt&&f(y.aoMap.channel),lightMapUv:ot&&f(y.lightMap.channel),bumpMapUv:wt&&f(y.bumpMap.channel),normalMapUv:bt&&f(y.normalMap.channel),displacementMapUv:an&&f(y.displacementMap.channel),emissiveMapUv:Ut&&f(y.emissiveMap.channel),metalnessMapUv:Vt&&f(y.metalnessMap.channel),roughnessMapUv:ln&&f(y.roughnessMap.channel),anisotropyMapUv:Le&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:J&&f(y.specularMap.channel),specularColorMapUv:fe&&f(y.specularColorMap.channel),specularIntensityMapUv:I&&f(y.specularIntensityMap.channel),transmissionMapUv:Z&&f(y.transmissionMap.channel),thicknessMapUv:q&&f(y.thicknessMap.channel),alphaMapUv:ge&&f(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(bt||Yt),vertexNormals:!!U.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Ge||ge),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||U.attributes.normal===void 0&&bt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Pe,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:Be,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:Y.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&V.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ge&&y.map.isVideoTexture===!0&&rt.getTransfer(y.map.colorSpace)===xt,decodeVideoTextureEmissive:Ut&&y.emissiveMap.isVideoTexture===!0&&rt.getTransfer(y.emissiveMap.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Sn,flipSided:y.side===Kt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ye&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&y.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function b(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)A.push(V),A.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(g(A,y),m(A,y),A.push(i.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function T(y){let A=d[y.type],V;if(A){let O=ai[A];V=Si.clone(O.uniforms)}else V=y.uniforms;return V}function D(y,A){let V=u.get(A);return V!==void 0?++V.usedTimes:(V=new z0(i,A,y,s),c.push(V),u.set(A,V)),V}function R(y){if(--y.usedTimes===0){let A=c.indexOf(y);c[A]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function N(y){o.remove(y)}function L(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:T,acquireProgram:D,releaseProgram:R,releaseShaderCache:N,programs:c,dispose:L}}function V0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function W0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function nd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function id(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,v,b,g,m){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:f,material:v,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:m},i[e]=T):(T.id=d.id,T.object=d,T.geometry=f,T.material=v,T.materialVariant=a(d),T.groupOrder=b,T.renderOrder=d.renderOrder,T.z=g,T.group=m),e++,T}function l(d,f,v,b,g,m,T){T.reversedDepth===!0&&(g=-g);let D=o(d,f,v,b,g,m);v.transmission>0?n.push(D):v.transparent===!0?s.push(D):t.push(D)}function c(d,f,v,b,g,m){let T=o(d,f,v,b,g,m);v.transmission>0?n.unshift(T):v.transparent===!0?s.unshift(T):t.unshift(T)}function u(d,f){t.length>1&&t.sort(d||W0),n.length>1&&n.sort(f||nd),s.length>1&&s.sort(f||nd)}function p(){for(let d=e,f=i.length;d<f;d++){let v=i[d];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:u}}function X0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new id,i.set(n,[a])):s>=r.length?(a=new id,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new We};break;case"SpotLight":t={position:new z,direction:new z,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Y0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Z0=0;function K0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J0(i){let e=new q0,t=Y0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new ft,a=new ft;function o(c){let u=0,p=0,d=0;for(let Y=0;Y<9;Y++)n.probe[Y].set(0,0,0);let f=0,v=0,b=0,g=0,m=0,T=0,D=0,R=0,N=0,L=0,y=0,A=0,V=0,O=0;c.sort(K0);for(let Y=0,X=c.length;Y<X;Y++){let U=c[Y],j=U.color,ne=U.intensity,K=U.distance,_e=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Bi?_e=U.shadow.map.texture:_e=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=j.r*ne,p+=j.g*ne,d+=j.b*ne;else if(U.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(U.sh.coefficients[ee],ne);O++}else if(U.isSunLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ce=U.shadow,me=t.get(U);me.shadowIntensity=ce.intensity,me.shadowBias=ce.bias,me.shadowNormalBias=ce.normalBias,me.shadowRadius=ce.radius,me.shadowMapSize.copy(ce.mapSize).multiply(ce.getFrameExtents()),n.sunShadow[v]=me,n.sunShadowMap[v]=_e;let Be=ce.getViewportCount();for(let Je=0;Je<Be;Je++)n.sunShadowMatrix[b+Je]=ce.getMatrix(Je),n.sunShadowCascade[b+Je]=ce._cascadeData[Je];b+=Be,v++}n.sun[f]=ee,f++}else if(U.isDirectionalLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ce=U.shadow,me=t.get(U);me.shadowIntensity=ce.intensity,me.shadowBias=ce.bias,me.shadowNormalBias=ce.normalBias,me.shadowRadius=ce.radius,me.shadowMapSize=ce.mapSize,n.directionalShadow[g]=me,n.directionalShadowMap[g]=_e,n.directionalShadowMatrix[g]=U.shadow.matrix,N++}n.directional[g]=ee,g++}else if(U.isSpotLight){let ee=e.get(U);ee.position.setFromMatrixPosition(U.matrixWorld),ee.color.copy(j).multiplyScalar(ne),ee.distance=K,ee.coneCos=Math.cos(U.angle),ee.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ee.decay=U.decay,n.spot[T]=ee;let ce=U.shadow;if(U.map&&(n.spotLightMap[A]=U.map,A++,ce.updateMatrices(U),U.castShadow&&V++),n.spotLightMatrix[T]=ce.matrix,U.castShadow){let me=t.get(U);me.shadowIntensity=ce.intensity,me.shadowBias=ce.bias,me.shadowNormalBias=ce.normalBias,me.shadowRadius=ce.radius,me.shadowMapSize=ce.mapSize,n.spotShadow[T]=me,n.spotShadowMap[T]=_e,y++}T++}else if(U.isRectAreaLight){let ee=e.get(U);ee.color.copy(j).multiplyScalar(ne),ee.halfWidth.set(U.width*.5,0,0),ee.halfHeight.set(0,U.height*.5,0),n.rectArea[D]=ee,D++}else if(U.isPointLight){let ee=e.get(U);if(ee.color.copy(U.color).multiplyScalar(U.intensity),ee.distance=U.distance,ee.decay=U.decay,U.castShadow){let ce=U.shadow,me=t.get(U);me.shadowIntensity=ce.intensity,me.shadowBias=ce.bias,me.shadowNormalBias=ce.normalBias,me.shadowRadius=ce.radius,me.shadowMapSize=ce.mapSize,me.shadowCameraNear=ce.camera.near,me.shadowCameraFar=ce.camera.far,n.pointShadow[m]=me,n.pointShadowMap[m]=_e,n.pointShadowMatrix[m]=U.shadow.matrix,L++}n.point[m]=ee,m++}else if(U.isHemisphereLight){let ee=e.get(U);ee.skyColor.copy(U.color).multiplyScalar(ne),ee.groundColor.copy(U.groundColor).multiplyScalar(ne),n.hemi[R]=ee,R++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=d;let k=n.hash;(k.sunLength!==f||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==T||k.rectAreaLength!==D||k.hemiLength!==R||k.numSunShadows!==v||k.numDirectionalShadows!==N||k.numPointShadows!==L||k.numSpotShadows!==y||k.numSpotMaps!==A||k.numLightProbes!==O)&&(n.sun.length=f,n.directional.length=g,n.spot.length=T,n.rectArea.length=D,n.point.length=m,n.hemi.length=R,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+A-V,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=V,n.numLightProbes=O,k.sunLength=f,k.directionalLength=g,k.pointLength=m,k.spotLength=T,k.rectAreaLength=D,k.hemiLength=R,k.numSunShadows=v,k.numDirectionalShadows=N,k.numPointShadows=L,k.numSpotShadows=y,k.numSpotMaps=A,k.numLightProbes=O,n.version=Z0++)}function l(c,u){let p=0,d=0,f=0,v=0,b=0,g=0,m=u.matrixWorldInverse;for(let T=0,D=c.length;T<D;T++){let R=c[T];if(R.isSunLight){let N=n.sun[p];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(m),p++}else if(R.isDirectionalLight){let N=n.directional[d];N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),d++}else if(R.isSpotLight){let N=n.spot[v];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(m),v++}else if(R.isRectAreaLight){let N=n.rectArea[b];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),N.halfWidth.applyMatrix4(a),N.halfHeight.applyMatrix4(a),b++}else if(R.isPointLight){let N=n.point[f];N.position.setFromMatrixPosition(R.matrixWorld),N.position.applyMatrix4(m),f++}else if(R.isHemisphereLight){let N=n.hemi[g];N.direction.setFromMatrixPosition(R.matrixWorld),N.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function sd(i){let e=new J0(i),t=[],n=[],s=[];function r(p){u.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function l(){e.setup(t),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new sd(i),e.set(s,[o])):r>=a.length?(o=new sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`,e_=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],t_=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],rd=new ft,ra=new z,Vc=new z;function n_(i,e,t){let n=new Li,s=new Ke,r=new Ke,a=new Bt,o=new lo,l=new co,c={},u=t.maxTextureSize,p={[Oi]:Kt,[Kt]:Oi,[Sn]:Sn},d=new Nt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Q0,fragmentShader:j0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let v=new Tt;v.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new qe(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let m=this.type;this.render=function(L,y,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;this.type===eu&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let V=i.getRenderTarget(),O=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(xi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=m!==this.type;X&&y.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(j=>j.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,j=L.length;U<j;U++){let ne=L[U],K=ne.shadow;if(K===void 0){Ze("WebGLShadowMap:",ne,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let _e=K.getFrameExtents();s.multiply(_e),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/_e.x),s.x=r.x*_e.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/_e.y),s.y=r.y*_e.y,K.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=ee,K.map===null||X===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ys){if(ne.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Zt(s.x,s.y,{format:Bi,type:on,minFilter:sn,magFilter:sn,generateMipmaps:!1}),K.map.texture.name=ne.name+".shadowMap",K.map.depthTexture=new mi(s.x,s.y,Un),K.map.depthTexture.name=ne.name+".shadowMapDepth",K.map.depthTexture.format=pi,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn}else ne.isPointLight?(K.map=new oa(s.x),K.map.depthTexture=new Lr(s.x,Hn)):(K.map=new Zt(s.x,s.y),K.map.depthTexture=new mi(s.x,s.y,Hn)),K.map.depthTexture.name=ne.name+".shadowMap",K.map.depthTexture.format=pi,this.type===Vr?(K.map.depthTexture.compareFunction=ee?Dc:Lc,K.map.depthTexture.minFilter=sn,K.map.depthTexture.magFilter=sn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=nn,K.map.depthTexture.magFilter=nn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let ce=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ne.isPointLight!==!0&&K.updateMatrices(ne,A);let me=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:A.layers;for(let Be=0;Be<ce;Be++){let Je=K.getCamera(Be);if(ne.isPointLight){let ae=K.camera,we=K.matrix,Ue=ne.distance||ae.far;Ue!==ae.far&&(ae.far=Ue,ae.updateProjectionMatrix()),ra.setFromMatrixPosition(ne.matrixWorld),ae.position.copy(ra),Vc.copy(ae.position),Vc.add(e_[Be]),ae.up.copy(t_[Be]),ae.lookAt(Vc),ae.updateMatrixWorld(),we.makeTranslation(-ra.x,-ra.y,-ra.z),rd.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),K._frustum.setFromProjectionMatrix(rd,ae.coordinateSystem,ae.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Be),i.clear();else{Be===0&&(i.setRenderTarget(K.map),i.clear());let ae=K.getViewport(Be);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),Y.viewport(a)}n=K.getFrustum(Be),R(y,A,Je,ne,me,this.type)}K.isPointLightShadow!==!0&&this.type===Ys&&T(K,A),K.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(V,O,k)};function T(L,y){let A=e.update(b);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null?L.mapPass=new Zt(s.x,s.y,{format:Bi,type:on}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),d.uniforms.shadow_pass.value=L.map.depthTexture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(y,null,A,d,b,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value.set(L.map.width,L.map.height),f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(y,null,A,f,b,null)}function D(L,y,A,V){let O=null,k=A.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)O=k;else if(O=A.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Y=O.uuid,X=y.uuid,U=c[Y];U===void 0&&(U={},c[Y]=U);let j=U[X];j===void 0&&(j=O.clone(),U[X]=j,y.addEventListener("dispose",N)),O=j}if(O.visible=y.visible,O.wireframe=y.wireframe,V===Ys?O.side=y.shadowSide!==null?y.shadowSide:y.side:O.side=y.shadowSide!==null?y.shadowSide:p[y.side],O.alphaMap=y.alphaMap,O.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,O.map=y.map,O.clipShadows=y.clipShadows,O.clippingPlanes=y.clippingPlanes,O.clipIntersection=y.clipIntersection,O.displacementMap=y.displacementMap,O.displacementScale=y.displacementScale,O.displacementBias=y.displacementBias,O.wireframeLinewidth=y.wireframeLinewidth,O.linewidth=y.linewidth,A.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let Y=i.properties.get(O);Y.light=A}return O}function R(L,y,A,V,O,k){if(L.visible===!1)return;if(L.layers.test(O)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&k===Ys)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,L.matrixWorld);let U=e.update(L),j=L.material;if(Array.isArray(j)){let ne=U.groups;for(let K=0,_e=ne.length;K<_e;K++){let ee=ne[K],ce=j[ee.materialIndex];if(ce&&ce.visible){let me=D(L,ce,V,k);L.onBeforeShadow(i,L,y,A,U,me,ee),i.renderBufferDirect(A,null,U,me,L,ee),L.onAfterShadow(i,L,y,A,U,me,ee)}}}else if(j.visible){let ne=D(L,j,V,k);L.onBeforeShadow(i,L,y,A,U,ne,null),i.renderBufferDirect(A,null,U,ne,L,null),L.onAfterShadow(i,L,y,A,U,ne,null)}}let X=L.children;for(let U=0,j=X.length;U<j;U++)R(X[U],y,A,V,O,k)}function N(L){L.target.removeEventListener("dispose",N);for(let A in c){let V=c[A],O=L.target.uuid;O in V&&(V[O].dispose(),delete V[O])}}}function i_(i,e){function t(){let I=!1,Z=new Bt,q=null,Me=new Bt(0,0,0,0);return{setMask:function(ge){q!==ge&&!I&&(i.colorMask(ge,ge,ge,ge),q=ge)},setLocked:function(ge){I=ge},setClear:function(ge,ye,Fe,Ye,Te){Te===!0&&(ge*=Ye,ye*=Ye,Fe*=Ye),Z.set(ge,ye,Fe,Ye),Me.equals(Z)===!1&&(i.clearColor(ge,ye,Fe,Ye),Me.copy(Z))},reset:function(){I=!1,q=null,Me.set(-1,0,0,0)}}}function n(){let I=!1,Z=!1,q=null,Me=null,ge=null;return{setReversed:function(ye){if(Z!==ye){let Fe=e.get("EXT_clip_control");ye?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),Z=ye;let Ye=ge;ge=null,this.setClear(Ye)}},getReversed:function(){return Z},setTest:function(ye){ye?Pe(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(ye){q!==ye&&!I&&(i.depthMask(ye),q=ye)},setFunc:function(ye){if(Z&&(ye=Nu[ye]),Me!==ye){switch(ye){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ye}},setLocked:function(ye){I=ye},setClear:function(ye){ge!==ye&&(ge=ye,Z&&(ye=1-ye),i.clearDepth(ye))},reset:function(){I=!1,q=null,Me=null,ge=null,Z=!1}}}function s(){let I=!1,Z=null,q=null,Me=null,ge=null,ye=null,Fe=null,Ye=null,Te=null;return{setTest:function(ze){I||(ze?Pe(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(ze){Z!==ze&&!I&&(i.stencilMask(ze),Z=ze)},setFunc:function(ze,et,De){(q!==ze||Me!==et||ge!==De)&&(i.stencilFunc(ze,et,De),q=ze,Me=et,ge=De)},setOp:function(ze,et,De){(ye!==ze||Fe!==et||Ye!==De)&&(i.stencilOp(ze,et,De),ye=ze,Fe=et,Ye=De)},setLocked:function(ze){I=ze},setClear:function(ze){Te!==ze&&(i.clearStencil(ze),Te=ze)},reset:function(){I=!1,Z=null,q=null,Me=null,ge=null,ye=null,Fe=null,Ye=null,Te=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,u={},p={},d={},f=new WeakMap,v=[],b=null,g=!1,m=null,T=null,D=null,R=null,N=null,L=null,y=null,A=new We(0,0,0),V=0,O=!1,k=null,Y=null,X=null,U=null,j=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,_e=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(_e=parseFloat(/^WebGL (\d)/.exec(ee)[1]),K=_e>=1):ee.indexOf("OpenGL ES")!==-1&&(_e=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),K=_e>=2);let ce=null,me={},Be=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),ae=new Bt().fromArray(Be),we=new Bt().fromArray(Je);function Ue(I,Z,q,Me){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(I,ye),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<q;Fe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Z,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(Z+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let ke={};ke[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),ke[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ke[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(Us),wt(!1),bt(yc),Pe(i.CULL_FACE),gt(xi);function Pe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ve(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function pt(I,Z){return d[I]!==Z?(i.bindFramebuffer(I,Z),d[I]=Z,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Z),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ge(I,Z){let q=v,Me=!1;if(I){q=f.get(Z),q===void 0&&(q=[],f.set(Z,q));let ge=I.textures;if(q.length!==ge.length||q[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Fe=ge.length;ye<Fe;ye++)q[ye]=i.COLOR_ATTACHMENT0+ye;q.length=ge.length,Me=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,Me=!0);Me&&i.drawBuffers(q)}function tt(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let at={[ss]:i.FUNC_ADD,[nu]:i.FUNC_SUBTRACT,[iu]:i.FUNC_REVERSE_SUBTRACT};at[su]=i.MIN,at[ru]=i.MAX;let je={[au]:i.ZERO,[ou]:i.ONE,[lu]:i.SRC_COLOR,[bc]:i.SRC_ALPHA,[pu]:i.SRC_ALPHA_SATURATE,[du]:i.DST_COLOR,[hu]:i.DST_ALPHA,[cu]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[fu]:i.ONE_MINUS_DST_COLOR,[uu]:i.ONE_MINUS_DST_ALPHA,[mu]:i.CONSTANT_COLOR,[gu]:i.ONE_MINUS_CONSTANT_COLOR,[_u]:i.CONSTANT_ALPHA,[xu]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(I,Z,q,Me,ge,ye,Fe,Ye,Te,ze){if(I===xi){g===!0&&(Ve(i.BLEND),g=!1);return}if(g===!1&&(Pe(i.BLEND),g=!0),I!==tu){if(I!==m||ze!==O){if((T!==ss||N!==ss)&&(i.blendEquation(i.FUNC_ADD),T=ss,N=ss),ze)switch(I){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$e("WebGLState: Invalid blending: ",I);break}else switch(I){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",I);break}D=null,R=null,L=null,y=null,A.set(0,0,0),V=0,m=I,O=ze}return}ge=ge||Z,ye=ye||q,Fe=Fe||Me,(Z!==T||ge!==N)&&(i.blendEquationSeparate(at[Z],at[ge]),T=Z,N=ge),(q!==D||Me!==R||ye!==L||Fe!==y)&&(i.blendFuncSeparate(je[q],je[Me],je[ye],je[Fe]),D=q,R=Me,L=ye,y=Fe),(Ye.equals(A)===!1||Te!==V)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Te),A.copy(Ye),V=Te),m=I,O=!1}function ot(I,Z){I.side===Sn?Ve(i.CULL_FACE):Pe(i.CULL_FACE);let q=I.side===Kt;Z&&(q=!q),wt(q),I.blending===Zs&&I.transparent===!1?gt(xi):gt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let Me=I.stencilWrite;o.setTest(Me),Me&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ut(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(I){k!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),k=I)}function bt(I){I!==Qh?(Pe(i.CULL_FACE),I!==Y&&(I===yc?i.cullFace(i.BACK):I===jh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),Y=I}function an(I){I!==X&&(K&&i.lineWidth(I),X=I)}function Ut(I,Z,q){I?(Pe(i.POLYGON_OFFSET_FILL),(U!==Z||j!==q)&&(U=Z,j=q,a.getReversed()&&(Z=-Z,q=-q),i.polygonOffset(Z,q))):Ve(i.POLYGON_OFFSET_FILL)}function Vt(I){I?Pe(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function ln(I){I===void 0&&(I=i.TEXTURE0+ne-1),ce!==I&&(i.activeTexture(I),ce=I)}function Yt(I,Z,q){q===void 0&&(ce===null?q=i.TEXTURE0+ne-1:q=ce);let Me=me[q];Me===void 0&&(Me={type:void 0,texture:void 0},me[q]=Me),(Me.type!==I||Me.texture!==Z)&&(ce!==q&&(i.activeTexture(q),ce=q),i.bindTexture(I,Z||ke[I]),Me.type=I,Me.texture=Z)}function C(){let I=me[ce];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Ie(){try{i.compressedTexImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function de(){try{i.texSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function oe(){try{i.texSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function Le(){try{i.texStorage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function w(){try{i.texStorage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function _(){try{i.texImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function F(){try{i.texImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function ie(I){return p[I]!==void 0?p[I]:i.getParameter(I)}function $(I,Z){p[I]!==Z&&(i.pixelStorei(I,Z),p[I]=Z)}function he(I){ae.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ae.copy(I))}function xe(I){we.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),we.copy(I))}function Q(I,Z){let q=c.get(Z);q===void 0&&(q=new WeakMap,c.set(Z,q));let Me=q.get(I);Me===void 0&&(Me=i.getUniformBlockIndex(Z,I.name),i.uniformBlockBinding(Z,Me,Me),q.set(I,Me))}function J(I,Z,q){let ge=c.get(Z).get(I);l[ge]!==q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,q),l[ge]=q)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},ce=null,me={},d={},l={},f=new WeakMap,v=[],b=null,g=!1,m=null,T=null,D=null,R=null,N=null,L=null,y=null,A=new We(0,0,0),V=0,O=!1,k=null,Y=null,X=null,U=null,j=null,ae.set(0,0,i.canvas.width,i.canvas.height),we.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:Ve,bindFramebuffer:pt,drawBuffers:Ge,useProgram:tt,setBlending:gt,setMaterial:ot,setFlipSided:wt,setCullFace:bt,setLineWidth:an,setPolygonOffset:Ut,setScissorTest:Vt,activeTexture:ln,bindTexture:Yt,unbindTexture:C,compressedTexImage2D:Ie,compressedTexImage3D:pe,texImage2D:_,texImage3D:F,pixelStorei:$,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:J,texStorage2D:Le,texStorage3D:w,texSubImage2D:de,texSubImage3D:oe,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ae,scissor:he,viewport:xe,reset:fe}}function s_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,p=new Set,d,f=new WeakMap,v=new Set,b=new FinalizationRegistry(w=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,_){return g?new OffscreenCanvas(w,_):Os("canvas")}function T(w,_,F){let ie=1,$=Le(w);if(($.width>F||$.height>F)&&(ie=F/Math.max($.width,$.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let he=Math.floor(ie*$.width),xe=Math.floor(ie*$.height);d===void 0&&(d=m(he,xe));let Q=_?m(he,xe):d;return Q.width=he,Q.height=xe,Q.getContext("2d").drawImage(w,0,0,he,xe),Ze("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+he+"x"+xe+")."),Q}else return"data"in w&&Ze("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function D(w){return w.generateMipmaps}function R(w){i.generateMipmap(w)}function N(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(w,_,F,ie,$,he=!1){if(w!==null){if(i[w]!==void 0)return i[w];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let xe;ie&&(xe=e.get("EXT_texture_norm16"),xe||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&xe&&(Q=xe.R16_EXT),F===i.SHORT&&xe&&(Q=xe.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&xe&&(Q=xe.RG16_EXT),F===i.SHORT&&xe&&(Q=xe.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGB16_EXT),F===i.SHORT&&xe&&(Q=xe.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){let J=he?br:rt.getTransfer($);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=J===xt?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&xe&&(Q=xe.RGBA16_EXT),F===i.SHORT&&xe&&(Q=xe.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(w,_){let F;return w?_===null||_===Hn||_===os?F=i.DEPTH24_STENCIL8:_===Un?F=i.DEPTH32F_STENCIL8:_===Js&&(F=i.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===os?F=i.DEPTH_COMPONENT24:_===Un?F=i.DEPTH_COMPONENT32F:_===Js&&(F=i.DEPTH_COMPONENT16),F}function A(w,_){return D(w)===!0||w.isFramebufferTexture&&w.minFilter!==nn&&w.minFilter!==sn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function V(w){let _=new WeakRef(w);n.get(w).__ref=_,v.add(_),b.register(w,_,_)}function O(w){let _=n.get(w).__ref;_!==void 0&&(v.delete(_),b.unregister(_))}function k(w){X(w.target)}function Y(w){U(w.target)}function X(w){w.removeEventListener("dispose",k),O(w),ne(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&p.delete(w)}function U(w){w.removeEventListener("dispose",Y),O(w),_e(w)}function j(){for(let w of v){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?U(_):X(_))}v.clear(),p.clear()}function ne(w){let _=n.get(w);if(_.__webglInit===void 0)return;let F=w.source,ie=f.get(F);if(ie){let $=ie[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&K(w),Object.keys(ie).length===0&&f.delete(F)}n.remove(w)}function K(w){let _=n.get(w);i.deleteTexture(_.__webglTexture);let F=w.source,ie=f.get(F);delete ie[_.__cacheKey],a.memory.textures--}function _e(w){let _=n.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&X(F),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let he=0;he<_.__webglFramebuffer[$].length;he++)i.deleteFramebuffer(_.__webglFramebuffer[$][he]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ie=w.textures;for(let $=0,he=ie.length;$<he;$++){let xe=n.get(ie[$]);xe.__webglTexture&&(i.deleteTexture(xe.__webglTexture),a.memory.textures--),n.remove(ie[$])}n.remove(w)}let ee=0;function ce(){ee=0}function me(){return ee}function Be(w){ee=w}function Je(){let w=ee;return w>=s.maxTextures&&Ze("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,w}function ae(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function we(w,_){let F=n.get(w);if(w.isVideoTexture&&Re(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let ie=w.image;if(ie===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(F,w,_);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function Ue(w,_){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ot(F,w,_);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function ke(w,_){let F=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){ot(F,w,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function Pe(w,_){let F=n.get(w);if(w.version>0&&F.__version!==w.version){wt(F,w,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let Ve={[Qa]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},pt={[nn]:i.NEAREST,[Mu]:i.NEAREST_MIPMAP_NEAREST,[Jr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},Ge={[Tu]:i.NEVER,[Nc]:i.ALWAYS,[wu]:i.LESS,[Lc]:i.LEQUAL,[Au]:i.EQUAL,[Dc]:i.GEQUAL,[Ru]:i.GREATER,[Cu]:i.NOTEQUAL};function tt(w,_){if(_.type===Un&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===sn||_.magFilter===To||_.magFilter===Jr||_.magFilter===vi||_.minFilter===sn||_.minFilter===To||_.minFilter===Jr||_.minFilter===vi)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,Ve[_.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,Ve[_.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,Ve[_.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,pt[_.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,pt[_.minFilter]),_.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ge[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===nn||_.minFilter!==Jr&&_.minFilter!==vi||_.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function at(w,_){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",k),V(_));let ie=_.source,$=f.get(ie);$===void 0&&($={},f.set(ie,$));let he=ae(_);if(he!==w.__cacheKey){$[he]===void 0&&($[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[he].usedTimes++;let xe=$[w.__cacheKey];xe!==void 0&&($[w.__cacheKey].usedTimes--,xe.usedTimes===0&&K(_)),w.__cacheKey=he,w.__webglTexture=$[he].texture}return F}function je(w,_,F){return Math.floor(Math.floor(w/F)/_)}function gt(w,_,F,ie){let he=w.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,ie,_.data);else{he.sort((I,Z)=>I.start-Z.start);let xe=0;for(let I=1;I<he.length;I++){let Z=he[xe],q=he[I],Me=Z.start+Z.count,ge=je(q.start,_.width,4),ye=je(Z.start,_.width,4);q.start<=Me+1&&ge===ye&&je(q.start+q.count-1,_.width,4)===ge?Z.count=Math.max(Z.count,q.start+q.count-Z.start):(++xe,he[xe]=q)}he.length=xe+1;let Q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let I=0,Z=he.length;I<Z;I++){let q=he[I],Me=Math.floor(q.start/4),ge=Math.ceil(q.count/4),ye=Me%_.width,Fe=Math.floor(Me/_.width),Ye=ge,Te=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,ye,Fe,Ye,Te,F,ie,_.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function ot(w,_,F){let ie=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=i.TEXTURE_3D);let $=at(w,_),he=_.source;t.bindTexture(ie,w.__webglTexture,i.TEXTURE0+F);let xe=n.get(he);if(he.version!==xe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Te=rt.getPrimaries(rt.workingColorSpace),ze=_.colorSpace===Mi?null:rt.getPrimaries(_.colorSpace),et=_.colorSpace===Mi||Te===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=T(_.image,!1,s.maxTextureSize);J=Ae(_,J);let fe=r.convert(_.format,_.colorSpace),I=r.convert(_.type),Z=L(_.internalFormat,fe,I,_.normalized,_.colorSpace,_.isVideoTexture);tt(ie,_);let q,Me=_.mipmaps,ge=_.isVideoTexture!==!0,ye=xe.__version===void 0||$===!0,Fe=he.dataReady,Ye=A(_,J);if(_.isDepthTexture)Z=y(_.format===yi,_.type),ye&&(ge?t.texStorage2D(i.TEXTURE_2D,1,Z,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,fe,I,null));else if(_.isDataTexture)if(Me.length>0){ge&&ye&&t.texStorage2D(i.TEXTURE_2D,Ye,Z,Me[0].width,Me[0].height);for(let Te=0,ze=Me.length;Te<ze;Te++)q=Me[Te],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,q.width,q.height,fe,I,q.data):t.texImage2D(i.TEXTURE_2D,Te,Z,q.width,q.height,0,fe,I,q.data);_.generateMipmaps=!1}else ge?(ye&&t.texStorage2D(i.TEXTURE_2D,Ye,Z,J.width,J.height),Fe&&gt(_,J,fe,I)):t.texImage2D(i.TEXTURE_2D,0,Z,J.width,J.height,0,fe,I,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ge&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Z,Me[0].width,Me[0].height,J.depth);for(let Te=0,ze=Me.length;Te<ze;Te++)if(q=Me[Te],_.format!==Gn)if(fe!==null)if(ge){if(Fe)if(_.layerUpdates.size>0){let et=Hc(q.width,q.height,_.format,_.type);for(let De of _.layerUpdates){let ht=q.data.subarray(De*et/q.data.BYTES_PER_ELEMENT,(De+1)*et/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,De,q.width,q.height,1,fe,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,q.width,q.height,J.depth,fe,q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Te,Z,q.width,q.height,J.depth,0,q.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Te,0,0,0,q.width,q.height,J.depth,fe,I,q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Te,Z,q.width,q.height,J.depth,0,fe,I,q.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{ge&&ye&&t.texStorage2D(i.TEXTURE_2D,Ye,Z,Me[0].width,Me[0].height);for(let Te=0,ze=Me.length;Te<ze;Te++)q=Me[Te],_.format!==Gn?fe!==null?ge?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Te,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(i.TEXTURE_2D,Te,Z,q.width,q.height,0,q.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,q.width,q.height,fe,I,q.data):t.texImage2D(i.TEXTURE_2D,Te,Z,q.width,q.height,0,fe,I,q.data)}else if(_.isDataArrayTexture)if(ge){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ye,Z,J.width,J.height,J.depth),Fe)if(_.layerUpdates.size>0){let Te=Hc(J.width,J.height,_.format,_.type);for(let ze of _.layerUpdates){let et=J.data.subarray(ze*Te/J.data.BYTES_PER_ELEMENT,(ze+1)*Te/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,J.width,J.height,1,fe,I,et)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,I,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,fe,I,J.data);else if(_.isData3DTexture)ge?(ye&&t.texStorage3D(i.TEXTURE_3D,Ye,Z,J.width,J.height,J.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,I,J.data)):t.texImage3D(i.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,fe,I,J.data);else if(_.isFramebufferTexture){if(ye)if(ge)t.texStorage2D(i.TEXTURE_2D,Ye,Z,J.width,J.height);else{let Te=J.width,ze=J.height;for(let et=0;et<Ye;et++)t.texImage2D(i.TEXTURE_2D,et,Z,Te,ze,0,fe,I,null),Te>>=1,ze>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){let Te=i.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),J.parentNode!==Te){Te.appendChild(J),p.add(_),Te.onpaint=ze=>{let et=ze.changedElements;for(let De of p)et.includes(De.image)&&(De.needsUpdate=!0)},Te.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let et=i.RGBA,De=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,et,De,ht,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(ge&&ye){let Te=Le(Me[0]);t.texStorage2D(i.TEXTURE_2D,Ye,Z,Te.width,Te.height)}for(let Te=0,ze=Me.length;Te<ze;Te++)q=Me[Te],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,Te,0,0,fe,I,q):t.texImage2D(i.TEXTURE_2D,Te,Z,fe,I,q);_.generateMipmaps=!1}else if(ge){if(ye){let Te=Le(J);t.texStorage2D(i.TEXTURE_2D,Ye,Z,Te.width,Te.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,I,J)}else t.texImage2D(i.TEXTURE_2D,0,Z,fe,I,J);D(_)&&_.mipmapsAutoUpdate===!0&&R(ie),xe.__version=he.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function wt(w,_,F){if(_.image.length!==6)return;let ie=at(w,_),$=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);let he=n.get($);if($.version!==he.__version||ie===!0){t.activeTexture(i.TEXTURE0+F);let xe=rt.getPrimaries(rt.workingColorSpace),Q=_.colorSpace===Mi?null:rt.getPrimaries(_.colorSpace),J=_.colorSpace===Mi||xe===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=_.isCompressedTexture||_.image[0].isCompressedTexture,I=_.image[0]&&_.image[0].isDataTexture,Z=[];for(let De=0;De<6;De++)!fe&&!I?Z[De]=T(_.image[De],!0,s.maxCubemapSize):Z[De]=I?_.image[De].image:_.image[De],Z[De]=Ae(_,Z[De]);let q=Z[0],Me=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),ye=L(_.internalFormat,Me,ge,_.normalized,_.colorSpace),Fe=_.isVideoTexture!==!0,Ye=he.__version===void 0||ie===!0,Te=$.dataReady,ze=A(_,q);tt(i.TEXTURE_CUBE_MAP,_);let et;if(_.isDepthTexture){if(ye=y(_.format===yi,_.type),Ye)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,q.width,q.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,q.width,q.height,0,Me,ge,null)}else if(fe){Fe&&Ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,q.width,q.height);for(let De=0;De<6;De++){et=Z[De].mipmaps;for(let ht=0;ht<et.length;ht++){let Wt=et[ht];_.format!==Gn?Me!==null?Fe?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,0,0,Wt.width,Wt.height,Me,Wt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,ye,Wt.width,Wt.height,0,Wt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,0,0,Wt.width,Wt.height,Me,ge,Wt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht,ye,Wt.width,Wt.height,0,Me,ge,Wt.data)}}}else{if(et=_.mipmaps,Fe&&Ye){et.length>0&&ze++;let De=Le(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,ye,De.width,De.height)}for(let De=0;De<6;De++)if(I){Fe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Z[De].width,Z[De].height,Me,ge,Z[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,Z[De].width,Z[De].height,0,Me,ge,Z[De].data);for(let ht=0;ht<et.length;ht++){let Xn=et[ht].image[De].image;Fe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,0,0,Xn.width,Xn.height,Me,ge,Xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,ye,Xn.width,Xn.height,0,Me,ge,Xn.data)}}else{Fe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Me,ge,Z[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,ye,Me,ge,Z[De]);for(let ht=0;ht<et.length;ht++){let Wt=et[ht];Fe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,0,0,Me,ge,Wt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ht+1,ye,Me,ge,Wt.image[De])}}}D(_)&&_.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),he.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function bt(w,_,F,ie,$,he){let xe=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),J=L(F.internalFormat,xe,Q,F.normalized,F.colorSpace),fe=n.get(_),I=n.get(F);if(I.__renderTarget=_,!fe.__hasExternalTextures){let Z=Math.max(1,_.width>>he),q=Math.max(1,_.height>>he);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,he,J,Z,q,_.depth,0,xe,Q,null):t.texImage2D($,he,J,Z,q,0,xe,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),oe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,$,I.__webglTexture,0,de(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,$,I.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function an(w,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),_.depthBuffer){let ie=_.depthTexture,$=ie&&ie.isDepthTexture?ie.type:null,he=y(_.stencilBuffer,$),xe=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;oe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(_),he,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(_),he,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,he,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,w)}else{let ie=_.textures;for(let $=0;$<ie.length;$++){let he=ie[$],xe=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),J=L(he.internalFormat,xe,Q,he.normalized,he.colorSpace);oe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de(_),J,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,de(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(w,_,F){let ie=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(_.depthTexture);$.__renderTarget=_;let he=ie?_.depthTexture.image[0]:_.depthTexture.image;(!$.__webglTexture||he.width!==_.width||he.height!==_.height)&&(he.width=_.width,he.height=_.height,_.depthTexture.needsUpdate=!0),ie?Pe(_.depthTexture,0):we(_.depthTexture,0);let xe=$.__webglTexture,Q=de(_),J=ie?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,fe=_.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===pi)oe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,xe,0);else if(_.depthTexture.format===yi)oe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,J,xe,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,fe,J,xe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(w){let _=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let ie=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",$)};ie.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=ie}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let ie=0;ie<6;ie++)Ut(_.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?Ut(_.__webglFramebuffer[0],w,0):Ut(_.__webglFramebuffer,w,0);else if(F){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=i.createRenderbuffer(),an(_.__webglDepthbuffer[ie],w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,he)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),an(_.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(w,_,F){let ie=n.get(w);_!==void 0&&bt(ie.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Vt(w)}function Yt(w){let _=w.texture,F=n.get(w),ie=n.get(_);w.addEventListener("dispose",Y),V(w);let $=w.textures,he=w.isWebGLCubeRenderTarget===!0,xe=$.length>1;if(xe||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=_.version,a.memory.textures++),he){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let J=0;J<_.mipmaps.length;J++)F.__webglFramebuffer[Q][J]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xe)for(let Q=0,J=$.length;Q<J;Q++){let fe=n.get($[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&oe(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let J=$[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);let fe=r.convert(J.format,J.colorSpace),I=r.convert(J.type),Z=L(J.internalFormat,fe,I,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),q=de(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),an(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),tt(i.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)bt(F.__webglFramebuffer[Q][J],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else bt(F.__webglFramebuffer[Q],w,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);D(_)?R(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(xe){for(let Q=0,J=$.length;Q<J;Q++){let fe=$[Q],I=n.get(fe),Z=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Z=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,I.__webglTexture),tt(Z,fe),bt(F.__webglFramebuffer,w,fe,i.COLOR_ATTACHMENT0+Q,Z,0),D(fe)&&R(Z)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ie.__webglTexture),tt(Q,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)bt(F.__webglFramebuffer[J],w,_,i.COLOR_ATTACHMENT0,Q,J);else bt(F.__webglFramebuffer,w,_,i.COLOR_ATTACHMENT0,Q,0);D(_)?R(Q):_.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Vt(w)}function C(w){let _=w.textures;for(let F=0,ie=_.length;F<ie;F++){let $=_[F];if(D($)&&$.mipmapsAutoUpdate===!0){let he=N(w),xe=n.get($).__webglTexture;t.bindTexture(he,xe),R(he),t.unbindTexture()}}}let Ie=[];function pe(w){if(w.samples>0){if(oe(w)===!1){let _=w.textures,F=w.width,ie=w.height,$=i.COLOR_BUFFER_BIT,he=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(w),Q=_.length>1;if(Q)for(let fe=0;fe<_.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let fe=0;fe<_.length;fe++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let I=n.get(_[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,I,0)}i.blitFramebuffer(0,0,F,ie,0,0,F,ie,$,i.NEAREST),l===!0&&(Ie.length=0,Ie.push(i.COLOR_ATTACHMENT0+fe),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Ie.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<_.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,xe.__webglColorRenderbuffer[fe]);let I=n.get(_[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,I,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let _=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function de(w){return Math.min(s.maxSamples,w.samples)}function oe(w){let _=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Re(w){let _=a.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function Ae(w,_){let F=w.colorSpace,ie=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Sr&&F!==Mi&&(rt.getTransfer(F)===xt?(ie!==Gn||$!==bn)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",F)),_}function Le(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=ce,this.getTextureUnits=me,this.setTextureUnits=Be,this.setTexture2D=we,this.setTexture2DArray=Ue,this.setTexture3D=ke,this.setTextureCube=Pe,this.rebindTextures=ln,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=oe,this.dispose=j}function r_(i,e){function t(n,s=Mi){let r,a=rt.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Ao)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ro)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wc)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===wo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Pc)return i.ALPHA;if(n===Ic)return i.RGB;if(n===Gn)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===Co)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===Bi)return i.RG;if(n===Io)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===$r||n===Qr||n===jr||n===ea)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===No||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===ta||n===Go)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ta)return r.COMPRESSED_RG11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vo||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===Jo||n===$o||n===Qo||n===jo||n===el||n===tl||n===nl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ko)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nl)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===il||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===il)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ol||n===na||n===ll)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===al)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var a_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,o_=`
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

}`,Jc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Dr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Nt({vertexShader:a_,fragmentShader:o_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$c=class extends Jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,d=null,f=null,v=null,b=typeof XRWebGLBinding<"u",g=new Jc,m={},T=t.getContextAttributes(),D=null,R=null,N=[],L=[],y=new Ke,A=null,V=null,O=new en;O.viewport=new Bt;let k=new en;k.viewport=new Bt;let Y=[O,k],X=new Mo,U=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let we=N[ae];return we===void 0&&(we=new ks,N[ae]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ae){let we=N[ae];return we===void 0&&(we=new ks,N[ae]=we),we.getGripSpace()},this.getHand=function(ae){let we=N[ae];return we===void 0&&(we=new ks,N[ae]=we),we.getHandSpace()};function ne(ae){let we=L.indexOf(ae.inputSource);if(we===-1)return;let Ue=N[we];Ue!==void 0&&(Ue.update(ae.inputSource,ae.frame,c||a),Ue.dispatchEvent({type:ae.type,data:ae.inputSource}))}function K(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",_e);for(let ae=0;ae<N.length;ae++){let we=L[ae];we!==null&&(L[ae]=null,N[ae].disconnect(we))}U=null,j=null,g.reset();for(let ae in m)delete m[ae];if(e.setRenderTarget(D),f=null,d=null,p=null,s=null,R=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(y.width,y.height,!1),V!==null){let ae=V.camera;ae.fov=V.fov,ae.zoom=V.zoom,ae.updateProjectionMatrix(),V=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){r=ae,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ae){if(s=ae,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",K),s.addEventListener("inputsourceschange",_e),T.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,ke=null,Pe=null;T.depth&&(Pe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=T.stencil?yi:pi,ke=T.stencil?os:Hn);let Ve={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),R=new Zt(d.textureWidth,d.textureHeight,{format:Gn,type:bn,depthTexture:new mi(d.textureWidth,d.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new Zt(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:bn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function _e(ae){for(let we=0;we<ae.removed.length;we++){let Ue=ae.removed[we],ke=L.indexOf(Ue);ke>=0&&(L[ke]=null,N[ke].disconnect(Ue))}for(let we=0;we<ae.added.length;we++){let Ue=ae.added[we],ke=L.indexOf(Ue);if(ke===-1){for(let Ve=0;Ve<N.length;Ve++)if(Ve>=L.length){L.push(Ue),ke=Ve;break}else if(L[Ve]===null){L[Ve]=Ue,ke=Ve;break}if(ke===-1)break}let Pe=N[ke];Pe&&Pe.connect(Ue)}}function ee(ae,we){we===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(we.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(s===null)return;let we=ae.near,Ue=ae.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Ue=g.depthFar)),X.near=k.near=O.near=we,X.far=k.far=O.far=Ue,(U!==X.near||j!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),U=X.near,j=X.far),X.layers.mask=ae.layers.mask|6,O.layers.mask=X.layers.mask&-5,k.layers.mask=X.layers.mask&-3;let ke=ae.parent,Pe=X.cameras;ee(X,ke);for(let Ve=0;Ve<Pe.length;Ve++)ee(Pe[Ve],ke);X.projectionMatrix.copy(O.projectionMatrix),X.projectionMatrixInverse.copy(O.projectionMatrixInverse),V===null&&ae.isPerspectiveCamera&&(V={camera:ae,fov:ae.fov,zoom:ae.zoom}),ce(ae,X,ke)};function ce(ae,we,Ue){Ue===null?ae.matrix.copy(we.matrixWorld):(ae.matrix.copy(Ue.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(we.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(we.projectionMatrix),ae.projectionMatrixInverse.copy(we.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=to*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ae){l=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(X)},this.getCameraTexture=function(ae){return m[ae]};let me=null;function Be(ae,we){if(u=we.getViewerPose(c||a),v=we,u!==null){let Ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(R,f.framebuffer),e.setRenderTarget(R));let ke=!1;Ue.length!==X.cameras.length&&(X.cameras.length=0,ke=!0);for(let Ge=0;Ge<Ue.length;Ge++){let tt=Ue[Ge],at=null;if(f!==null)at=f.getViewport(tt);else{let gt=p.getViewSubImage(d,tt);at=gt.viewport,Ge===0&&(e.setRenderTargetTextures(R,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(R))}let je=Y[Ge];je===void 0&&(je=new en,je.layers.enable(Ge),je.viewport=new Bt,Y[Ge]=je),je.matrix.fromArray(tt.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(tt.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(at.x,at.y,at.width,at.height),Ge===0&&(X.matrix.copy(je.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ke===!0&&X.cameras.push(je)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let Ge=p.getDepthInformation(Ue[0]);Ge&&Ge.isValid&&Ge.texture&&g.init(Ge,s.renderState)}if(Pe&&Pe.includes("camera-access")&&b){e.state.unbindTexture(),p=n.getBinding();for(let Ge=0;Ge<Ue.length;Ge++){let tt=Ue[Ge].camera;if(tt){let at=m[tt];at||(at=new Dr,m[tt]=at);let je=p.getCameraImage(tt);at.sourceTexture=je}}}}for(let Ue=0;Ue<N.length;Ue++){let ke=L[Ue],Pe=N[Ue];ke!==null&&Pe!==void 0&&Pe.update(ke,we,c||a)}me&&me(ae,we),we.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:we}),v=null}let Je=new ad;Je.setAnimationLoop(Be),this.setAnimationLoop=function(ae){me=ae},this.dispose=function(){}}},l_=new ft,gd=new Qe;gd.set(-1,0,0,0,1,0,0,0,1);function c_(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Bc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,T,D,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,R)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,T,D):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let T=e.get(m),D=T.envMap,R=T.envMapRotation;D&&(g.envMap.value=D,g.envMapRotation.value.setFromMatrix4(l_.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,T,D){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*T,g.scale.value=D*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,T){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let T=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={};function a(T,D){let R=D.program;n.uniformBlockBinding(T,R,s[T.id])}function o(T,D){let R=s[T.id];R===void 0&&(v(T),R=l(T),s[T.id]=R,T.addEventListener("dispose",g));let N=D.program;n.updateUBOMapping(T,N);let L=e.render.frame;r[T.id]!==L&&(c(T),r[T.id]=L)}function l(T){let D=i.createBuffer(),R=T.__size,N=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,R,N),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(T){let D=s[T.id],R=T.uniforms,N=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let L=0,y=R.length;L<y;L++){let A=R[L];if(Array.isArray(A))for(let V=0,O=A.length;V<O;V++)u(A[V],L,V,N);else u(A,L,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(T,D,R,N){if(d(T,D,R,N)===!0){let L=T.__offset,y=T.value;if(Array.isArray(y)){let A=0;for(let V=0;V<y.length;V++){let O=y[V],k=b(O,!0);p(O,T.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,T.__data)}}function p(T,D,R){typeof T=="number"||typeof T=="boolean"?D[R]=T:T.isMatrix3?(D[R]=T.elements[0],D[R+1]=T.elements[1],D[R+2]=T.elements[2],D[R+3]=0,D[R+4]=T.elements[3],D[R+5]=T.elements[4],D[R+6]=T.elements[5],D[R+7]=0,D[R+8]=T.elements[6],D[R+9]=T.elements[7],D[R+10]=T.elements[8],D[R+11]=0):ArrayBuffer.isView(T)?D.set(T.subarray(0,D.length-R),R):T.toArray(D,R)}function d(T,D,R,N){let L=T.value,y=D+"_"+R;if(Array.isArray(L)){N[y]===void 0&&(N[y]=[]);let A=N[y],V=!1;for(let O=0;O<L.length;O++)f(L[O],A,O)===!0&&(V=!0);return V}return f(L,N,y)}function f(T,D,R){if(D[R]===void 0)return typeof T=="number"||typeof T=="boolean"?D[R]=T:ArrayBuffer.isView(T)?D[R]=T.slice():D[R]=T.clone(),!0;{let N=D[R];if(typeof T=="number"||typeof T=="boolean"){if(N!==T)return D[R]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(N.equals(T)===!1)return N.copy(T),!0}}return!1}function v(T){let D=T.uniforms,R=0,N=16;for(let y=0,A=D.length;y<A;y++){let V=Array.isArray(D[y])?D[y]:[D[y]];for(let O=0,k=V.length;O<k;O++){let Y=V[O],X=Array.isArray(Y.value)?Y.value:[Y.value],U=Array.isArray(D[y])||Array.isArray(Y.value),j=R;for(let K=0,_e=X.length;K<_e;K++){let ee=X[K],ce=b(ee,U),me=R%N,Be=me%ce.boundary,Je=me+Be;R+=Be,Je!==0&&N-Je<ce.storage&&(R+=N-Je),K===0&&(j=R),R+=ce.storage}let ne=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ne((R-j)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=j}}let L=R%N;return L>0&&(R+=N-L),T.__size=R,T.__cache={},this}function b(T,D){let R={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(R.boundary=4,R.storage=4):T.isVector2?(R.boundary=8,R.storage=8):T.isVector3||T.isColor?(R.boundary=16,R.storage=12):T.isVector4?(R.boundary=16,R.storage=16):T.isMatrix3?(R.boundary=16,R.storage=48):T.isMatrix4?(R.boundary=16,R.storage=64):T.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(R.boundary=16,R.storage=T.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",T),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function g(T){let D=T.target;D.removeEventListener("dispose",g),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function m(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:m}}var u_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function d_(){return ri===null&&(ri=new Rr(u_,16,16,Bi,on),ri.name="DFG_LUT",ri.minFilter=sn,ri.magFilter=sn,ri.wrapS=Kn,ri.wrapT=Kn,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var ul=class{constructor(e={}){let{canvas:t=Iu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=bn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let b=f,g=new Set([Lo,Io,Po]),m=new Set([bn,Hn,Js,os,Ao,Ro]),T=new Uint32Array(4),D=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},N=null,L=null,y=[],A=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,Y=null,X=null,U=null,j=null;this._outputColorSpace=Ot;let ne=0,K=0,_e=null,ee=-1,ce=null,me=new Bt,Be=new Bt,Je=null,ae=new We(0),we=0,Ue=t.width,ke=t.height,Pe=1,Ve=null,pt=null,Ge=new Bt(0,0,Ue,ke),tt=new Bt(0,0,Ue,ke),at=!1,je=new Li,gt=new ro,ot=!1,wt=!1,bt=new ft,an=new z,Ut=new Bt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function Yt(){return _e===null?Pe:1}let C=n;function Ie(h,x){return t.getContext(h,x)}let pe,de,oe,Re,Ae,Le,w,_,F,ie,$,he,xe,Q,J,fe,I,Z,q,Me,ge,ye,Fe;try{let h={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",De,!1),C===null){let x="webgl2";if(C=Ie(x,h),C===null)throw Ie(x)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ye()}catch(h){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",De,!1),$e("WebGLRenderer: "+h.message),h}function Ye(){pe=new bg(C),pe.init(),ge=new r_(C,pe),de=new dg(C,pe,e,ge),oe=new i_(C,pe),de.reversedDepthBuffer&&d&&oe.buffers.depth.setReversed(!0),X=C.createFramebuffer(),U=C.createFramebuffer(),j=C.createFramebuffer(),Re=new wg(C),Ae=new V0,Le=new s_(C,pe,oe,Ae,de,ge,Re),w=new Sg(O),_=new Rf(C),ye=new hg(C,_),F=new Eg(C,_,Re,ye),ie=new Rg(C,F,_,ye,Re),Z=new Ag(C,de,Le),J=new fg(Ae),$=new G0(O,w,pe,de,ye,J),he=new c_(O,Ae),xe=new X0,Q=new $0(pe),I=new cg(O,w,oe,ie,v,l),fe=new n_(O,ie,de),Fe=new h_(C,Re,de,oe),q=new ug(C,pe,Re),Me=new Tg(C,pe,Re),Re.programs=$.programs,O.capabilities=de,O.extensions=pe,O.properties=Ae,O.renderLists=xe,O.shadowMap=fe,O.state=oe,O.info=Re}b!==bn&&(V=new Pg(b,t.width,t.height,o,s,r));let Te=new $c(O,C);this.xr=Te,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let h=pe.get("WEBGL_lose_context");h&&h.loseContext()},this.forceContextRestore=function(){let h=pe.get("WEBGL_lose_context");h&&h.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(h){h!==void 0&&(Pe=h,this.setSize(Ue,ke,!1))},this.getSize=function(h){return h.set(Ue,ke)},this.setSize=function(h,x,S=!0){if(Te.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=h,ke=x,t.width=Math.floor(h*Pe),t.height=Math.floor(x*Pe),S===!0&&(t.style.width=h+"px",t.style.height=x+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,h,x)},this.getDrawingBufferSize=function(h){return h.set(Ue*Pe,ke*Pe).floor()},this.setDrawingBufferSize=function(h,x,S){Ue=h,ke=x,Pe=S,t.width=Math.floor(h*S),t.height=Math.floor(x*S),this.setViewport(0,0,h,x)},this.setEffects=function(h){if(b===bn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(h){for(let x=0;x<h.length;x++)if(h[x].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(h||[])},this.getCurrentViewport=function(h){return h.copy(me)},this.getViewport=function(h){return h.copy(Ge)},this.setViewport=function(h,x,S,E){h.isVector4?Ge.set(h.x,h.y,h.z,h.w):Ge.set(h,x,S,E),oe.viewport(me.copy(Ge).multiplyScalar(Yt()).round())},this.getScissor=function(h){return h.copy(tt)},this.setScissor=function(h,x,S,E){h.isVector4?tt.set(h.x,h.y,h.z,h.w):tt.set(h,x,S,E),oe.scissor(Be.copy(tt).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(h){oe.setScissorTest(at=h)},this.setOpaqueSort=function(h){Ve=h},this.setTransparentSort=function(h){pt=h},this.getClearColor=function(h){return h.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(h=!0,x=!0,S=!0){let E=0;if(h){let P=!1;if(_e!==null){let G=_e.texture.format;P=g.has(G)}if(P){let G=_e.texture.type,H=m.has(G),B=I.getClearColor(),W=I.getClearAlpha(),te=B.r,re=B.g,be=B.b;H?(T[0]=te,T[1]=re,T[2]=be,T[3]=W,C.clearBufferuiv(C.COLOR,0,T)):(D[0]=te,D[1]=re,D[2]=be,D[3]=W,C.clearBufferiv(C.COLOR,0,D))}else E|=C.COLOR_BUFFER_BIT}x&&(E|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),S&&(E|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E!==0&&C.clear(E)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(h){h.setRenderer(this),Y=h},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",De,!1),I.dispose(),xe.dispose(),Q.dispose(),Le.dispose(),Ae.dispose(),w.dispose(),ie.dispose(),F.dispose(),ye.dispose(),Fe.dispose(),$.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Wi),Te.removeEventListener("sessionend",hr),In.stop()};function ze(h){h.preventDefault(),Fc("WebGLRenderer: Context Lost."),k=!0}function et(){Fc("WebGLRenderer: Context Restored."),k=!1;let h=Re.autoReset,x=fe.enabled,S=fe.autoUpdate,E=fe.needsUpdate,P=fe.type;Ye(),Re.autoReset=h,fe.enabled=x,fe.autoUpdate=S,fe.needsUpdate=E,fe.type=P}function De(h){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",h.statusMessage)}function ht(h){let x=h.target;x.removeEventListener("dispose",ht),Wt(x)}function Wt(h){Xn(h),Ae.remove(h)}function Xn(h){let x=Ae.get(h).programs;x!==void 0&&(x.forEach(function(S){$.releaseProgram(S)}),h.isShaderMaterial&&$.releaseShaderCache(h))}this.renderBufferDirect=function(h,x,S,E,P,G){x===null&&(x=Vt);let H=P.isMesh&&P.matrixWorld.determinantAffine()<0,B=Bl(h,x,S,E,P);oe.setMaterial(E,H);let W=S.index,te=1;if(E.wireframe===!0){if(W=F.getWireframeAttribute(S),W===void 0)return;te=2}let re=S.drawRange,be=S.attributes.position,se=re.start*te,Se=(re.start+re.count)*te;G!==null&&(se=Math.max(se,G.start*te),Se=Math.min(Se,(G.start+G.count)*te)),W!==null?(se=Math.max(se,0),Se=Math.min(Se,W.count)):be!=null&&(se=Math.max(se,0),Se=Math.min(Se,be.count));let ve=Se-se;if(ve<0||ve===1/0)return;ye.setup(P,E,B,S,W);let Ce,He=q;if(W!==null&&(Ce=_.get(W),He=Me,He.setIndex(Ce)),P.isMesh)E.wireframe===!0?(oe.setLineWidth(E.wireframeLinewidth*Yt()),He.setMode(C.LINES)):He.setMode(C.TRIANGLES);else if(P.isLine){let nt=E.linewidth;nt===void 0&&(nt=1),oe.setLineWidth(nt*Yt()),P.isLineSegments?He.setMode(C.LINES):P.isLineLoop?He.setMode(C.LINE_LOOP):He.setMode(C.LINE_STRIP)}else P.isPoints?He.setMode(C.POINTS):P.isSprite&&He.setMode(C.TRIANGLES);if(P.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))He.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let nt=P._multiDrawStarts,Ee=P._multiDrawCounts,_t=P._multiDrawCount,Ne=W?_.get(W).bytesPerElement:1,dt=Ae.get(E).currentProgram.getUniforms();for(let Pt=0;Pt<_t;Pt++)dt.setValue(C,"_gl_DrawID",Pt),He.render(nt[Pt]/Ne,Ee[Pt])}else if(P.isInstancedMesh)He.renderInstances(se,ve,P.count);else if(S.isInstancedBufferGeometry){let nt=S._maxInstanceCount!==void 0?S._maxInstanceCount:1/0,Ee=Math.min(S.instanceCount,nt);He.renderInstances(se,ve,Ee)}else He.render(se,ve)};function cr(h,x,S,E){Y!==null&&h.isNodeMaterial&&Y.setObject(E,h),ot===!0&&J.setState(h,S,!1),h.transparent===!0&&h.side===Sn&&h.forceSinglePass===!1?(h.side=Kt,h.needsUpdate=!0,Ti(h,x,E),h.side=Oi,h.needsUpdate=!0,Ti(h,x,E),h.side=Sn):Ti(h,x,E)}this.compile=function(h,x,S=null){S===null&&(S=h),Y!==null&&Y.renderStart(h,x,S),L=Q.get(S),L.init(x),A.push(L),S.traverseVisible(function(P){P.isLight&&P.layers.test(x.layers)&&(L.pushLight(P),P.castShadow&&L.pushShadow(P))}),h!==S&&h.traverseVisible(function(P){P.isLight&&P.layers.test(x.layers)&&(L.pushLight(P),P.castShadow&&L.pushShadow(P))}),L.setupLights(),Y!==null&&Y.updateLights(L.state.lightsArray),wt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,wt),ot===!0&&J.setGlobalState(this.clippingPlanes,x),Y!==null&&fe.render(L.state.shadowsArray,S,x);let E=new Set;return h.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let G=P.material;if(G)if(Array.isArray(G))for(let H=0;H<G.length;H++){let B=G[H];cr(B,S,x,P),E.add(B)}else cr(G,S,x,P),E.add(G)}),L=A.pop(),Y!==null&&Y.renderEnd(),E},this.compileAsync=function(h,x,S=null){let E=this.compile(h,x,S);return new Promise(P=>{function G(){if(E.forEach(function(H){let W=Ae.get(H).currentProgram;(W===void 0||W.isReady())&&E.delete(H)}),E.size===0){P(h);return}setTimeout(G,10)}pe.get("KHR_parallel_shader_compile")!==null?G():setTimeout(G,10)})};let yt=null;function cn(h){yt&&yt(h)}function Wi(){In.stop()}function hr(){In.start()}let In=new ad;In.setAnimationLoop(cn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(h){yt=h,Te.setAnimationLoop(h),h===null?In.stop():In.start()},Te.addEventListener("sessionstart",Wi),Te.addEventListener("sessionend",hr),this.render=function(h,x){if(x!==void 0&&x.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Y!==null&&Y.renderStart(h,x);let S=Te.enabled===!0&&Te.isPresenting===!0,E=V!==null&&(_e===null||S)&&V.begin(O,_e);if(h.matrixWorldAutoUpdate===!0&&h.updateMatrixWorld(),x.parent===null&&x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(x),x=Te.getCamera()),h.isScene===!0&&h.onBeforeRender(O,h,x,_e),L=Q.get(h,A.length),L.init(x),L.state.textureUnits=Le.getTextureUnits(),A.push(L),bt.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),x.isArrayCamera?gt.setFromArrayCamera(x):je.setFromProjectionMatrix(bt,Nn,x.reversedDepth),wt=this.localClippingEnabled,ot=J.init(this.clippingPlanes,wt),N=xe.get(h,y.length),N.init(),y.push(N),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let H=O.xr.getDepthSensingMesh();H!==null&&Ln(H,x,-1/0,O.sortObjects)}Ln(h,x,0,O.sortObjects),N.finish(),Y!==null&&Y.updateLights(L.state.lightsArray),O.sortObjects===!0&&N.sort(Ve,pt),ln=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,ln&&I.addToRenderList(N,h),this.info.autoReset===!0&&this.info.reset(),ot===!0&&J.beginShadows();let P=L.state.shadowsArray;if(fe.render(P,h,x),ot===!0&&J.endShadows(),(E&&V.hasRenderPass())===!1){let H=N.opaque,B=N.transmissive;if(L.setupLights(),x.isArrayCamera){let W=x.cameras;if(B.length>0)for(let te=0,re=W.length;te<re;te++){let be=W[te];qi(H,B,h,be)}ln&&I.render(h);for(let te=0,re=W.length;te<re;te++){let be=W[te];Xi(N,h,be,be.viewport)}}else B.length>0&&qi(H,B,h,x),ln&&I.render(h),Xi(N,h,x)}_e!==null&&K===0&&(Le.updateMultisampleRenderTarget(_e),Le.updateRenderTargetMipmap(_e)),E&&V.end(O),h.isScene===!0&&h.onAfterRender(O,h,x),ye.resetDefaultState(),ee=-1,ce=null,A.pop(),A.length>0?(L=A[A.length-1],Le.setTextureUnits(L.state.textureUnits),ot===!0&&J.setGlobalState(O.clippingPlanes,L.state.camera)):L=null,y.pop(),y.length>0?N=y[y.length-1]:N=null,Y!==null&&Y.renderEnd()};function Ln(h,x,S,E){if(h.visible===!1)return;if(h.layers.test(x.layers)){if(h.isGroup)S=h.renderOrder;else if(h.isLOD)h.autoUpdate===!0&&h.update(x);else if(h.isLight)L.pushLight(h),h.castShadow&&L.pushShadow(h);else if(h.isSprite){let H=x.isArrayCamera?gt:je;if(!h.frustumCulled||h.intersectsFrustum(H)){E&&Ut.setFromMatrixPosition(h.matrixWorld).applyMatrix4(bt);let B=ie.update(h),W=h.material;W.visible&&N.push(h,B,W,S,Ut.z,null,x)}}else if(h.isMesh||h.isLine||h.isPoints){let H=x.isArrayCamera?gt:je;if(!h.frustumCulled||h.intersectsFrustum(H)){let B=ie.update(h),W=h.material;if(E&&(h.boundingSphere!==void 0?(h.boundingSphere===null&&h.computeBoundingSphere(),Ut.copy(h.boundingSphere.center)):(B.boundingSphere===null&&B.computeBoundingSphere(),Ut.copy(B.boundingSphere.center)),Ut.applyMatrix4(h.matrixWorld).applyMatrix4(bt)),Array.isArray(W)){let te=B.groups;for(let re=0,be=te.length;re<be;re++){let se=te[re],Se=W[se.materialIndex];Se&&Se.visible&&N.push(h,B,Se,S,Ut.z,se,x)}}else W.visible&&N.push(h,B,W,S,Ut.z,null,x)}}}let G=h.children;for(let H=0,B=G.length;H<B;H++)Ln(G[H],x,S,E)}function Xi(h,x,S,E){let{opaque:P,transmissive:G,transparent:H}=h;L.setupLightsView(S),ot===!0&&J.setGlobalState(O.clippingPlanes,S),E&&oe.viewport(me.copy(E)),P.length>0&&Yi(P,x,S),G.length>0&&Yi(G,x,S),H.length>0&&Yi(H,x,S),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function qi(h,x,S,E){if((S.isScene===!0?S.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[E.id]===void 0){let se=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[E.id]=new Zt(1,1,{generateMipmaps:!0,type:se?on:bn,minFilter:vi,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let G=L.state.transmissionRenderTarget[E.id],H=E.viewport||me;G.setSize(H.z*O.transmissionResolutionScale,H.w*O.transmissionResolutionScale);let B=O.getRenderTarget(),W=O.getActiveCubeFace(),te=O.getActiveMipmapLevel();O.setRenderTarget(G),O.getClearColor(ae),we=O.getClearAlpha(),we<1&&O.setClearColor(16777215,.5),O.clear(),ln&&I.render(S);let re=O.toneMapping;O.toneMapping=si;let be=E.viewport;if(E.viewport!==void 0&&(E.viewport=void 0),L.setupLightsView(E),ot===!0&&J.setGlobalState(O.clippingPlanes,E),Yi(h,S,E),Le.updateMultisampleRenderTarget(G),Le.updateRenderTargetMipmap(G),pe.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Se=0,ve=x.length;Se<ve;Se++){let Ce=x[Se],{object:He,geometry:nt,material:Ee,group:_t}=Ce;if(Ee.side===Sn&&He.layers.test(E.layers)){let Ne=Ee.side;Ee.side=Kt,Ee.needsUpdate=!0,Ol(He,S,E,nt,Ee,_t),Ee.side=Ne,Ee.needsUpdate=!0,se=!0}}se===!0&&(Le.updateMultisampleRenderTarget(G),Le.updateRenderTargetMipmap(G))}O.setRenderTarget(B,W,te),O.setClearColor(ae,we),be!==void 0&&(E.viewport=be),O.toneMapping=re}function Yi(h,x,S){let E=x.isScene===!0?x.overrideMaterial:null;for(let P=0,G=h.length;P<G;P++){let H=h[P],{object:B,geometry:W,group:te}=H,re=H.material;re.allowOverride===!0&&E!==null&&(re=E),B.layers.test(S.layers)&&Ol(B,x,S,W,re,te)}}function Ol(h,x,S,E,P,G){Y!==null&&P.isNodeMaterial&&Y.setObject(h,P),h.onBeforeRender(O,x,S,E,P,G),h.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,h.matrixWorld),h.normalMatrix.getNormalMatrix(h.modelViewMatrix),P.onBeforeRender(O,x,S,E,h,G),P.transparent===!0&&P.side===Sn&&P.forceSinglePass===!1?(P.side=Kt,P.needsUpdate=!0,O.renderBufferDirect(S,x,E,P,h,G),P.side=Oi,P.needsUpdate=!0,O.renderBufferDirect(S,x,E,P,h,G),P.side=Sn):O.renderBufferDirect(S,x,E,P,h,G),h.onAfterRender(O,x,S,E,P,G)}function Zi(h){let x=0;for(let S of h)S.texture!==null&&x++;return x}function Ti(h,x,S){x.isScene!==!0&&(x=Vt);let E=Ae.get(h),P=L.state.lights,G=L.state.shadowsArray,H=P.state.version,B=$.getParameters(h,P.state,G,x,S,L.state.lightProbeGridArray),W=$.getProgramCacheKey(B),te=E.programs;E.environment=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?x.environment:null,E.fog=x.fog;let re=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap;E.envMap=w.get(h.envMap||E.environment,re),E.envMapRotation=E.environment!==null&&h.envMap===null?x.environmentRotation:h.envMapRotation,te===void 0&&(h.addEventListener("dispose",ht),te=new Map,E.programs=te,E.programVariants=new Map);let be=te.get(W);if(be!==void 0){if(E.currentProgram===be&&E.lightsStateVersion===H)return Yn(h,B),be}else B.uniforms=$.getUniforms(h),Y!==null&&h.isNodeMaterial&&Y.build(h,S,B),h.onBeforeCompile(B,O),be=$.acquireProgram(B,W),te.set(W,be),E.uniforms=B.uniforms;let se=E.uniforms;return(!h.isShaderMaterial&&!h.isRawShaderMaterial||h.clipping===!0)&&(se.clippingPlanes=J.uniform),Yn(h,B),E.needsLights=kl(h),E.lightsStateVersion=H,E.needsLights&&(se.ambientLightColor.value=P.state.ambient,se.lightProbe.value=P.state.probe,se.sunLights.value=P.state.sun,se.sunLightShadows.value=P.state.sunShadow,se.directionalLights.value=P.state.directional,se.directionalLightShadows.value=P.state.directionalShadow,se.spotLights.value=P.state.spot,se.spotLightShadows.value=P.state.spotShadow,se.rectAreaLights.value=P.state.rectArea,se.ltc_1.value=P.state.rectAreaLTC1,se.ltc_2.value=P.state.rectAreaLTC2,se.pointLights.value=P.state.point,se.pointLightShadows.value=P.state.pointShadow,se.hemisphereLights.value=P.state.hemi,se.sunShadowMatrix.value=P.state.sunShadowMatrix,se.sunShadowCascade.value=P.state.sunShadowCascade,se.directionalShadowMatrix.value=P.state.directionalShadowMatrix,se.spotLightMatrix.value=P.state.spotLightMatrix,se.spotLightMap.value=P.state.spotLightMap,se.pointShadowMatrix.value=P.state.pointShadowMatrix),E.numLightProbeGrids=Zi(L.state.lightProbeGridArray),E.currentProgram=be,E.uniformsList=null,be}function qn(h,x,S,E,P){let G=Ae.get(h),H=G.currentProgram.id+","+E+","+P,B=G.programVariants.get(H);return B===void 0?(B=Ti(h,x,S),G.programVariants.set(H,B)):(G.currentProgram=B,G.uniformsList=null,G.outputColorSpace=E,G.toneMapping=P),B}function Ki(h){if(h.uniformsList===null){let x=h.currentProgram.getUniforms();h.uniformsList=$s.seqWithValue(x.seq,h.uniforms)}return h.uniformsList}function Yn(h,x){let S=Ae.get(h);S.outputColorSpace=x.outputColorSpace,S.batching=x.batching,S.batchingColor=x.batchingColor,S.instancing=x.instancing,S.instancingColor=x.instancingColor,S.instancingMorph=x.instancingMorph,S.skinning=x.skinning,S.morphTargets=x.morphTargets,S.morphNormals=x.morphNormals,S.morphColors=x.morphColors,S.morphTargetsCount=x.morphTargetsCount,S.numClippingPlanes=x.numClippingPlanes,S.numIntersection=x.numClipIntersection,S.vertexAlphas=x.vertexAlphas,S.vertexTangents=x.vertexTangents,S.toneMapping=x.toneMapping}function Bl(h,x,S,E,P){x.isScene!==!0&&(x=Vt),Le.resetTextureUnits();let G=x.fog,H=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?x.environment:null,B=_e===null?O.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:rt.workingColorSpace,W=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,te=w.get(E.envMap||H,W),re=E.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,be=!!S.attributes.tangent&&(!!E.normalMap||E.anisotropy>0),se=!!S.morphAttributes.position,Se=!!S.morphAttributes.normal,ve=!!S.morphAttributes.color,Ce=si;E.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Ce=O.toneMapping);let He=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,nt=He!==void 0?He.length:0,Ee=Ae.get(E),_t=L.state.lights;if(ot===!0&&(wt===!0||h!==ce)){let At=h===ce&&E.id===ee;J.setState(E,h,At)}let Ne=!1,dt=!1;E.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==_t.state.version||P.isBatchedMesh&&Ee.batching===!1||!P.isBatchedMesh&&Ee.batching===!0||P.isBatchedMesh&&Ee.batchingColor===!0&&P._colorsTexture===null||P.isBatchedMesh&&Ee.batchingColor===!1&&P._colorsTexture!==null||P.isInstancedMesh&&Ee.instancing===!1||!P.isInstancedMesh&&Ee.instancing===!0||P.isSkinnedMesh&&Ee.skinning===!1||!P.isSkinnedMesh&&Ee.skinning===!0||P.isInstancedMesh&&Ee.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&Ee.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&Ee.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&Ee.instancingMorph===!1&&P.morphTexture!==null||Ee.envMap!==te||E.fog===!0&&Ee.fog!==G||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==J.numPlanes||Ee.numIntersection!==J.numIntersection)||Ee.vertexAlphas!==re||Ee.vertexTangents!==be||Ee.morphTargets!==se||Ee.morphNormals!==Se||Ee.morphColors!==ve||Ee.morphTargetsCount!==nt||Ee.numLightProbeGrids!==Zi(L.state.lightProbeGridArray)?Ne=!0:(Ee.outputColorSpace!==B||Ee.toneMapping!==Ce)&&(dt=!0):(Ne=!0,Ee.__version=E.version);let Pt=Ee.currentProgram;(Ne===!0||dt===!0)&&(Pt=dt===!0?qn(E,x,P,B,Ce):Ti(E,x,P),Y&&E.isNodeMaterial&&Y.onUpdateProgram(E,Pt,Ee));let oi=!1,En=!1,gn=!1,lt=Pt.getUniforms(),Xt=Ee.uniforms;if(oe.useProgram(Pt.program)&&(oi=!0,En=!0,gn=!0),E.id!==ee&&(ee=E.id,En=!0),oi||ce!==h){oe.buffers.depth.getReversed()&&h.reversedDepth!==!0&&(h._reversedDepth=!0,h.updateProjectionMatrix()),lt.setValue(C,"projectionMatrix",h.projectionMatrix),lt.setValue(C,"viewMatrix",h.matrixWorldInverse);let Et=lt.map.cameraPosition;Et!==void 0&&Et.setValue(C,an.setFromMatrixPosition(h.matrixWorld)),de.logarithmicDepthBuffer&&lt.setValue(C,"logDepthBufFC",2/(Math.log(h.far+1)/Math.LN2)),(E.isMeshPhongMaterial||E.isMeshToonMaterial||E.isMeshLambertMaterial||E.isMeshBasicMaterial||E.isMeshStandardMaterial||E.isShaderMaterial)&&lt.setValue(C,"isOrthographic",h.isOrthographicCamera===!0),ce!==h&&(ce=h,En=!0,gn=!0)}if(Ee.needsLights&&(_t.state.sunShadowMap.length>0&&lt.setValue(C,"sunShadowMap",_t.state.sunShadowMap,Le),_t.state.directionalShadowMap.length>0&&lt.setValue(C,"directionalShadowMap",_t.state.directionalShadowMap,Le),_t.state.spotShadowMap.length>0&&lt.setValue(C,"spotShadowMap",_t.state.spotShadowMap,Le),_t.state.pointShadowMap.length>0&&lt.setValue(C,"pointShadowMap",_t.state.pointShadowMap,Le)),P.isSkinnedMesh){lt.setOptional(C,P,"bindMatrix"),lt.setOptional(C,P,"bindMatrixInverse");let At=P.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),lt.setValue(C,"boneTexture",At.boneTexture,Le))}P.isBatchedMesh&&(lt.setOptional(C,P,"batchingTexture"),lt.setValue(C,"batchingTexture",P._matricesTexture,Le),lt.setOptional(C,P,"batchingIdTexture"),lt.setValue(C,"batchingIdTexture",P._indirectTexture,Le),lt.setOptional(C,P,"batchingColorTexture"),P._colorsTexture!==null&&lt.setValue(C,"batchingColorTexture",P._colorsTexture,Le));let Tn=S.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&Z.update(P,S,Pt),(En||Ee.receiveShadow!==P.receiveShadow)&&(Ee.receiveShadow=P.receiveShadow,lt.setValue(C,"receiveShadow",P.receiveShadow)),(E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial)&&E.envMap===null&&x.environment!==null&&(Xt.envMapIntensity.value=x.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=d_()),En){if(lt.setValue(C,"toneMappingExposure",O.toneMappingExposure),Ee.needsLights&&zl(Xt,gn),G&&E.fog===!0&&he.refreshFogUniforms(Xt,G),he.refreshMaterialUniforms(Xt,E,Pe,ke,L.state.transmissionRenderTarget[h.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let At=R,Et=0;for(let yn of L.state.lightProbeGridArray)yn.texture!==null&&(At.textures[Et]=yn.texture,At.min[Et]=yn.boundingBox.min,At.max[Et]=yn.boundingBox.max,At.resolution[Et]=yn.resolution,Et++);for(let yn in At)At[yn].length=Et;Xt.probesSH.value=At.textures,Xt.probesMin.value=At.min,Xt.probesMax.value=At.max,Xt.probesResolution.value=At.resolution}$s.upload(C,Ki(Ee),Xt,Le)}if(E.isShaderMaterial&&E.uniformsNeedUpdate===!0&&($s.upload(C,Ki(Ee),Xt,Le),E.uniformsNeedUpdate=!1),E.isSpriteMaterial&&lt.setValue(C,"center",P.center),lt.setValue(C,"modelViewMatrix",P.modelViewMatrix),lt.setValue(C,"normalMatrix",P.normalMatrix),lt.setValue(C,"modelMatrix",P.matrixWorld),E.uniformsGroups!==void 0){let At=E.uniformsGroups;for(let Et=0,yn=At.length;Et<yn;Et++){let ur=At[Et];Fe.update(ur,Pt),Fe.bind(ur,Pt)}}return Pt}function zl(h,x){h.ambientLightColor.needsUpdate=x,h.lightProbe.needsUpdate=x,h.sunLights.needsUpdate=x,h.sunLightShadows.needsUpdate=x,h.directionalLights.needsUpdate=x,h.directionalLightShadows.needsUpdate=x,h.pointLights.needsUpdate=x,h.pointLightShadows.needsUpdate=x,h.spotLights.needsUpdate=x,h.spotLightShadows.needsUpdate=x,h.rectAreaLights.needsUpdate=x,h.hemisphereLights.needsUpdate=x}function kl(h){return h.isMeshLambertMaterial||h.isMeshToonMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isShadowMaterial||h.isShaderMaterial&&h.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return _e},this.setRenderTargetTextures=function(h,x,S){let E=Ae.get(h);E.__autoAllocateDepthBuffer=h.resolveDepthBuffer===!1,E.__autoAllocateDepthBuffer===!1&&(E.__useRenderToTexture=!1),Ae.get(h.texture).__webglTexture=x,Ae.get(h.depthTexture).__webglTexture=E.__autoAllocateDepthBuffer?void 0:S,E.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(h,x){let S=Ae.get(h);S.__webglFramebuffer=x,S.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(h,x=0,S=0){_e=h,ne=x,K=S;let E=null,P=!1,G=!1;if(h){let B=Ae.get(h);if(B.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(C.FRAMEBUFFER,B.__webglFramebuffer),me.copy(h.viewport),Be.copy(h.scissor),Je=h.scissorTest,oe.viewport(me),oe.scissor(Be),oe.setScissorTest(Je),ee=-1;return}else if(B.__webglFramebuffer===void 0)Le.setupRenderTarget(h);else if(B.__hasExternalTextures)Le.rebindTextures(h,Ae.get(h.texture).__webglTexture,Ae.get(h.depthTexture).__webglTexture);else if(h.depthBuffer){let re=h.depthTexture;if(B.__boundDepthTexture!==re){if(re!==null&&Ae.has(re)&&(h.width!==re.image.width||h.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Le.setupDepthRenderbuffer(h)}}let W=h.texture;(W.isData3DTexture||W.isDataArrayTexture||W.isCompressedArrayTexture)&&(G=!0);let te=Ae.get(h).__webglFramebuffer;h.isWebGLCubeRenderTarget?(Array.isArray(te[x])?E=te[x][S]:E=te[x],P=!0):h.samples>0&&Le.useMultisampledRTT(h)===!1?E=Ae.get(h).__webglMultisampledFramebuffer:Array.isArray(te)?E=te[S]:E=te,me.copy(h.viewport),Be.copy(h.scissor),Je=h.scissorTest}else me.copy(Ge).multiplyScalar(Pe).floor(),Be.copy(tt).multiplyScalar(Pe).floor(),Je=at;if(S!==0&&(E=X),oe.bindFramebuffer(C.FRAMEBUFFER,E)&&oe.drawBuffers(h,E),oe.viewport(me),oe.scissor(Be),oe.setScissorTest(Je),P){let B=Ae.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+x,B.__webglTexture,S)}else if(G){let B=x;for(let W=0;W<h.textures.length;W++){let te=Ae.get(h.textures[W]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+W,te.__webglTexture,S,B)}}else if(h!==null&&S!==0){let B=Ae.get(h.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,B.__webglTexture,S)}ee=-1};function M(h){let x=Ae.get(h);return(x.__readFormat!==h.format||x.__readType!==h.type)&&(x.__readFormat=h.format,x.__readType=h.type,x.__formatReadable=de.textureFormatReadable(h.format),x.__typeReadable=de.textureTypeReadable(h.type)),x}this.readRenderTargetPixels=function(h,x,S,E,P,G,H,B=0){if(!(h&&h.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let W=Ae.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&H!==void 0&&(W=W[H],Array.isArray(W)&&(W=W[0])),W){oe.bindFramebuffer(C.FRAMEBUFFER,W);try{let te=h.textures[B],re=te.format,be=te.type;h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+B);let se=M(te);if(se.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}x>=0&&x<=h.width-E&&S>=0&&S<=h.height-P&&C.readPixels(x,S,E,P,ge.convert(re),ge.convert(be),G)}finally{let te=_e!==null?Ae.get(_e).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(h,x,S,E,P,G,H,B=0){if(!(h&&h.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let W=Ae.get(h).__webglFramebuffer;if(h.isWebGLCubeRenderTarget&&H!==void 0&&(W=W[H],Array.isArray(W)&&(W=W[0])),W)if(x>=0&&x<=h.width-E&&S>=0&&S<=h.height-P){oe.bindFramebuffer(C.FRAMEBUFFER,W);let te=h.textures[B],re=te.format,be=te.type;h.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+B);let se=M(te);if(se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Se=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.bufferData(C.PIXEL_PACK_BUFFER,G.byteLength,C.STREAM_READ),C.readPixels(x,S,E,P,ge.convert(re),ge.convert(be),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null);let ve=_e!==null?Ae.get(_e).__webglFramebuffer:null;oe.bindFramebuffer(C.FRAMEBUFFER,ve);let Ce=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Du(C,Ce,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Se),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,G),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Se),C.deleteSync(Ce),G}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(h,x=null,S=0){let E=Math.pow(2,-S),P=Math.floor(h.image.width*E),G=Math.floor(h.image.height*E),H=x!==null?x.x:0,B=x!==null?x.y:0;Le.setTexture2D(h,0),C.copyTexSubImage2D(C.TEXTURE_2D,S,0,0,H,B,P,G),oe.unbindTexture()},this.copyTextureToTexture=function(h,x,S=null,E=null,P=0,G=0){let H,B,W,te,re,be,se,Se,ve,Ce=h.isCompressedTexture?h.mipmaps[G]:h.image;if(S!==null)H=S.max.x-S.min.x,B=S.max.y-S.min.y,W=S.isBox3?S.max.z-S.min.z:1,te=S.min.x,re=S.min.y,be=S.isBox3?S.min.z:0;else{let lt=Math.pow(2,-P);H=Math.floor(Ce.width*lt),B=Math.floor(Ce.height*lt),h.isDataArrayTexture?W=Ce.depth:h.isData3DTexture?W=Math.floor(Ce.depth*lt):W=1,te=0,re=0,be=0}E!==null?(se=E.x,Se=E.y,ve=E.z):(se=0,Se=0,ve=0);let He=ge.convert(x.format),nt=ge.convert(x.type),Ee;x.isData3DTexture?(Le.setTexture3D(x,0),Ee=C.TEXTURE_3D):x.isDataArrayTexture||x.isCompressedArrayTexture?(Le.setTexture2DArray(x,0),Ee=C.TEXTURE_2D_ARRAY):(Le.setTexture2D(x,0),Ee=C.TEXTURE_2D),oe.activeTexture(C.TEXTURE0),oe.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,x.flipY),oe.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),oe.pixelStorei(C.UNPACK_ALIGNMENT,x.unpackAlignment);let _t=oe.getParameter(C.UNPACK_ROW_LENGTH),Ne=oe.getParameter(C.UNPACK_IMAGE_HEIGHT),dt=oe.getParameter(C.UNPACK_SKIP_PIXELS),Pt=oe.getParameter(C.UNPACK_SKIP_ROWS),oi=oe.getParameter(C.UNPACK_SKIP_IMAGES);oe.pixelStorei(C.UNPACK_ROW_LENGTH,Ce.width),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ce.height),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,te),oe.pixelStorei(C.UNPACK_SKIP_ROWS,re),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,be);let En=h.isDataArrayTexture||h.isData3DTexture,gn=x.isDataArrayTexture||x.isData3DTexture;if(h.isDepthTexture){let lt=Ae.get(h),Xt=Ae.get(x),Tn=Ae.get(lt.__renderTarget),At=Ae.get(Xt.__renderTarget);oe.bindFramebuffer(C.READ_FRAMEBUFFER,Tn.__webglFramebuffer),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<W;Et++)En&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(h).__webglTexture,P,be+Et),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(x).__webglTexture,G,ve+Et)),C.blitFramebuffer(te,re,te+H,re+B,se,Se,se+H,Se+B,C.DEPTH_BUFFER_BIT,C.NEAREST);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(P!==0||h.isRenderTargetTexture||Ae.has(h)){let lt=Ae.get(h),Xt=Ae.get(x);oe.bindFramebuffer(C.READ_FRAMEBUFFER,U),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,j);for(let Tn=0;Tn<W;Tn++)En?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,lt.__webglTexture,P,be+Tn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,lt.__webglTexture,P),gn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.__webglTexture,G,ve+Tn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xt.__webglTexture,G),P!==0?C.blitFramebuffer(te,re,te+H,re+B,se,Se,se+H,Se+B,C.COLOR_BUFFER_BIT,C.NEAREST):gn?C.copyTexSubImage3D(Ee,G,se,Se,ve+Tn,te,re,H,B):C.copyTexSubImage2D(Ee,G,se,Se,te,re,H,B);oe.bindFramebuffer(C.READ_FRAMEBUFFER,null),oe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else gn?h.isDataTexture||h.isData3DTexture?C.texSubImage3D(Ee,G,se,Se,ve,H,B,W,He,nt,Ce.data):x.isCompressedArrayTexture?C.compressedTexSubImage3D(Ee,G,se,Se,ve,H,B,W,He,Ce.data):C.texSubImage3D(Ee,G,se,Se,ve,H,B,W,He,nt,Ce):h.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,G,se,Se,H,B,He,nt,Ce.data):h.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,G,se,Se,Ce.width,Ce.height,He,Ce.data):C.texSubImage2D(C.TEXTURE_2D,G,se,Se,H,B,He,nt,Ce);oe.pixelStorei(C.UNPACK_ROW_LENGTH,_t),oe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ne),oe.pixelStorei(C.UNPACK_SKIP_PIXELS,dt),oe.pixelStorei(C.UNPACK_SKIP_ROWS,Pt),oe.pixelStorei(C.UNPACK_SKIP_IMAGES,oi),G===0&&x.generateMipmaps===!0&&x.mipmapsAutoUpdate===!0&&C.generateMipmap(Ee),oe.unbindTexture()},this.initRenderTarget=function(h){Ae.get(h).__webglFramebuffer===void 0&&Le.setupRenderTarget(h)},this.initTexture=function(h){h.isCubeTexture?Le.setTextureCube(h,0):h.isData3DTexture?Le.setTexture3D(h,0):h.isDataArrayTexture||h.isCompressedArrayTexture?Le.setTexture2DArray(h,0):Le.setTexture2D(h,0),oe.unbindTexture()},this.resetState=function(){ne=0,K=0,_e=null,oe.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Cn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},f_=new _i(-1,1,1,-1,0,1),Qc=class extends Tt{constructor(){super(),this.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new vt([0,2,0,0,2,0],2))}},p_=new Qc,zi=class{constructor(e){this._mesh=new qe(p_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,f_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var pl=class extends Cn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Nt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Si.clone(e.uniforms),this.material=new Nt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ha=class extends Cn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ml=class extends Cn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ke);this._width=n.width,this._height=n.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pl(er),this.copyPass.material.blending=xi,this.timer=new Hr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ha!==void 0&&(a instanceof ha?n=!0:a instanceof ml&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ke);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _l=class extends Cn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var _d={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var tr=class i extends Cn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ke(e.x,e.y):new Ke(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(r,a,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let p=new Zt(r,a,{type:on,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let d=new Zt(r,a,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=_d;this.highPassUniforms=Si.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Nt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ke(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(er.uniforms),this.blendMaterial=new Nt({uniforms:this.copyUniforms,vertexShader:er.vertexShader,fragmentShader:er.fragmentShader,premultipliedAlpha:!0,blending:rn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new Dt,this._fsQuad=new zi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ke(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Nt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ke(.5,.5)},direction:{value:new Ke(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Nt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};tr.BlurDirectionX=new Ke(1,0);tr.BlurDirectionY=new Ke(0,1);var ua={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var xl=class extends Cn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Si.clone(ua.uniforms),this.material=new Vs({name:ua.name,uniforms:this.uniforms,vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader}),this._fsQuad=new zi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var vl=class extends $n{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rt;e.deleteAttribute("uv");let t=new pn({side:Kt}),n=new pn,s=new is(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Pr(e,n,6),o=new Ht;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new qe(e,nr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new qe(e,nr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new qe(e,nr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let p=new qe(e,nr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let d=new qe(e,nr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new qe(e,nr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function nr(i){return new Fr({color:0,emissive:16777215,emissiveIntensity:i})}var Mt=(i,e,t)=>Math.min(t,Math.max(e,i)),ir=(i,e,t)=>i+(e-i)*t,Vn=(i,e,t)=>{let n=Mt((t-i)/(e-i),0,1);return n*n*(3-2*n)},ki=i=>(i=Mt(i,0,1),i*i*i*(i*(i*6-15)+10)),kt=Math.PI/180,xd=i=>e=>{let t=Math.abs(e);return t<i?0:Math.sign(e)*(t-i)/(1-i)};var vd=["ArrowUp","KeyW","PageDown","Space"],yd=["ArrowDown","KeyS","PageUp"];var Pn=z,Md=dn,Sd=new Pn(0,1,0);function bl(i){let e=new ft;return e.lookAt(new Pn(0,0,0),i.clone(),Sd),new Md().setFromRotationMatrix(e)}var Sl=class{constructor(e){this.data=e,this.name=e.world_name,this.mark=e.mark,this.C=new Pn(...e.path.C);let t=e.path.points;this.n=t.length,this.P=t.map(n=>new Pn(n[0],n[1],n[2])),this.T=t.map(n=>new Pn(n[3],n[4],n[5]).normalize()),this.cum=[0];for(let n=0;n<this.n-1;n++)this.cum.push(this.cum[n]+this.P[n].distanceTo(this.P[n+1]));this.L=this.cum[this.n-1],this.geoL=e.path.L,this.envelopeM=e.camera_envelope_m.value,this.LIFT=[[0,0],[.14,0],[.275,42],[.555,90.5],[.795,22.5],[.985,34.5],[1,34.5]],this.dims=e.anchors.dims.map(n=>({...n})),this.gates=e.anchors.gates.map((n,s)=>({...n,i:s,state:"idle",open:0,act:0})),this.gateDim=Object.fromEntries(this.gates.map((n,s)=>[n.id,this.dims[s].id])),this.sr=e.anchors.sr.map(n=>({...n,center:new Pn(...n.c),entry:new Pn(...n.entry),boundsR:n.R,visited:!1})),this.hidden=e.anchors.hidden.map(n=>({...n,pos:new Pn(...n.p),state:0,t:0,discoverR:n.id==="H3"?75:55})),this.regionInfo=Object.fromEntries(this.sr.map(n=>[n.id,n.info])),this.poses=e.poses.entries,this.chain=Object.entries(e.chain.polylines).map(([n,s])=>({name:n,pts:s.map(r=>new Pn(...r))})),this.vant=new Pn(...e.core_facts.vant),this.coreRoot=new Pn(...e.core_facts.root)}pathLift(e){let t=this.LIFT;if(e<=t[0][0])return t[0][1];if(e>=t[t.length-1][0])return t[t.length-1][1];let n=0;for(;n<t.length-2&&e>t[n+1][0];)n++;let s=t[Math.max(0,n-1)],r=t[n],a=t[n+1],o=t[Math.min(t.length-1,n+2)],l=(e-r[0])/(a[0]-r[0]);return((u,p,d,f)=>.5*(2*p+(-u+d)*l+(2*u-5*p+4*d-f)*l*l+(-u+3*p-3*d+f)*l*l*l))(s[1],r[1],a[1],o[1])}at(e){e=Mt(e,0,this.L);let t=0,n=this.n-1;for(;n-t>1;){let o=t+n>>1;this.cum[o]<=e?t=o:n=o}let s=this.cum[n]-this.cum[t],r=s>1e-9?(e-this.cum[t])/s:0,a=this.P[t].clone().lerp(this.P[n],r);return a.y+=this.pathLift(e/this.L),{P:a,T:this.T[t].clone().lerp(this.T[n],r).normalize()}}P_at(e){return this.at(Mt(e,0,1)*this.L).P}T_at(e){return this.at(Mt(e,0,1)*this.L).T}frameAt(e){let{P:t,T:n}=this.at(Mt(e,0,1)*this.L),s=new ft;return s.lookAt(new Pn(0,0,0),n.clone().negate(),Sd),{P:t,T:n,q:new Md().setFromRotationMatrix(s)}}journeyPose(e){let t=this.frameAt(e),n=this.C.clone().sub(t.P).normalize(),s=1e9;for(let f of this.gates)s=Math.min(s,Math.abs(f.u-e)*this.L);let r=Math.max(.22,1-Vn(0,.07,e))*Vn(40,220,s),a=t.T.angleTo(n),o=14*Math.PI/180,l=a>1e-4?Math.min(1,o/a):0,c=this.gates[this.gates.length-1],u=Math.abs(c.u-e)*this.L,p=1-Vn(0,50,u),d=t.T.clone().lerp(n,Math.max(r*l,p)).normalize();return{pos:t.P,q:bl(d)}}regionPromptR(e){return e.id==="SR5"?480:e.mode==="landmark"?330:300}revealEnd(){return new Pn(this.C.x+Math.cos(2.9)*1450,this.C.y+430,this.C.z+Math.sin(2.9)*1450)}};var El=class{constructor(){this.kind=null,this.t=-1e9,this.k=.15}meters(e,t,n,s){let r=e*(t===1?16:t===2?s:1);r=Mt(r,-600,600);let a=Math.abs(r),o=n-this.t>300,l;t!==0?l="wheel":a>=80?l=!o&&this.kind==="pad"&&n-this.t<24?"pad":"wheel":a<40?l="pad":l=o?"wheel":this.kind;let c=l==="wheel"?.15:.12;return o?this.k=c:this.k+=(c-this.k)*.35,this.kind=l,this.t=n,r*this.k}},Tl=class{constructor(){this.drag=null}down(e,t){return this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t,touch:e.pointerType==="touch",axis:null,hist:[[t,e.clientY]]},this.drag}move(e,t){if(!this.drag)return null;let n=e.clientX-this.drag.x,s=e.clientY-this.drag.y;return this.drag.x=e.clientX,this.drag.y=e.clientY,{dx:n,dy:s,drag:this.drag}}up(e,t){let n=this.drag;return this.drag=null,n?{...n,upNow:t,upX:e.clientX,upY:e.clientY}:null}};var M_=z,wl=class{constructor(e){this.world=e,this.FB=null}build(){let e=this.world,t=[];for(let n=0;n<=160;n++)t.push({c:e.journeyPose(n/160).pos.clone(),r:290});for(let n of e.sr)t.push({c:n.center.clone(),r:n.boundsR+80});t.push({c:e.C.clone(),r:470});for(let n of[e.vant.clone(),e.revealEnd()]){for(let s=1;s<14;s++)t.push({c:e.C.clone().lerp(n,s/14),r:220});t.push({c:n,r:300})}return this.FB=t,t}query(e){this.FB||this.build();let t=this.FB,n=1e9,s=0,r=t.map((l,c)=>{let u=e.distanceTo(l.c)-l.r;return u<n&&(n=u,s=c),u}),a=[];for(let l=0;l<t.length;l++){let c=Math.exp(-(r[l]-n)/25);if(c<.05)continue;let u=e.clone().sub(t[l].c),p=u.length();p>1e-6&&(u.divideScalar(p),a.push({n:u,w:c,d:r[l]}))}let o=e.clone().sub(t[s].c);return o.length()>1e-6?o.normalize():o.set(0,1,0),a.length||a.push({n:o,w:1,d:n}),{d:n,list:a,n:o,nc:o}}regionQuery(e,t){let n=t.clone().sub(e.center),s=n.length(),r=s>1e-6?n.divideScalar(s):new M_(0,1,0),a=s-(e.boundsR+(e.mode==="landmark"?120:40));return{d:a,list:[{n:r,w:1,d:a}],n:r,nc:r}}applyCushion(e,t,n,s,r){let a=!1;for(let o of t.list){let l=e.dot(o.n),c=1.8*Math.max(0,-o.d)*r;l>c&&e.addScaledVector(o.n,-(l-c)*o.w),o.w>.5&&-o.d<140&&(a=!0)}if(s){let o=1.8*Math.max(0,900-n)*r,l=1.8*Math.max(0,n- -120)*r;e.y>o&&(e.y=o,a=!0),e.y<-l&&(e.y=-l,a=!0)}return{step:e,near:a}}hardClamp(e,t,n){return t.d>0&&e.addScaledVector(t.nc,-t.d),n&&(e.y=Mt(e.y,-120,900)),e}};var Al=class{constructor(e){this.world=e;let t=e,n=1e9,s=-1e9,r=1e9,a=-1e9,o=(l,c)=>{n=Math.min(n,l),s=Math.max(s,l),r=Math.min(r,c),a=Math.max(a,c)};for(let l=0;l<=240;l++){let c=t.P_at(l/240);o(c.x,c.z)}o(t.C.x-360,t.C.z-360),o(t.C.x+360,t.C.z+360);for(let l of t.sr)o(l.center.x-l.boundsR,l.center.z-l.boundsR),o(l.center.x+l.boundsR,l.center.z+l.boundsR);this.WBOX={x0:n,x1:s,z0:r,z1:a,cx:(n+s)/2,cz:(r+a)/2},this.M={cx:this.WBOX.cx,cz:this.WBOX.cz,Z:.2,tcx:this.WBOX.cx,tcz:this.WBOX.cz,tZ:.2,follow:!1,sel:null,w:400,h:300,init:!1,lastTap:{t:0,id:""}},this.dimItems=t.dims.map((l,c)=>({k:"D",i:c,id:l.id})),this.WITEMS=[...this.dimItems,...t.gates.map((l,c)=>({k:"G",i:c,id:l.id})),...t.sr.map(l=>({k:"R",id:l.id})),{k:"C",id:"CORE"}],this.chipItems=[...this.dimItems,...t.sr.map(l=>({k:"R",id:l.id})),{k:"C",id:"CORE"}]}fit(){let e=this.M,t=this.WBOX;return Math.min((e.w-40)/(t.x1-t.x0),(e.h-40)/(t.z1-t.z0))}level(){let e=this.fit();return this.M.Z<e*2.2?0:this.M.Z<e*7?1:2}setLevel(e){let t=this.fit(),n=this.M;if(n.tZ=[t,t*4,t*14][e],e===0)n.follow=!1,n.tcx=this.WBOX.cx,n.tcz=this.WBOX.cz;else{let s=n.sel&&this.itemPos(n.sel);s?(n.follow=!1,n.tcx=s.x,n.tcz=s.z):n.follow=!0}}itemPos(e){let t=this.world;return e.k==="D"?t.P_at(t.dims[e.i].u):e.k==="G"?t.P_at(t.gates[e.i].u):e.k==="R"?t.sr.find(n=>n.id===e.id).center:e.k==="H"?t.hidden.find(n=>n.id===e.id).pos:t.C}itemInfo(e){let t=this.world;if(e.k==="D"){let n=t.dims[e.i];return{title:n.name,type:"Dimension "+(e.i+1)+" of 4",desc:"On the main axis. Its gateway opens as you approach it.",act:"Travel to "+n.name}}if(e.k==="G"){let n=t.dims[e.i];return{title:"Gateway",type:"Gateway \xB7 "+n.name,desc:"The gateway of "+n.name+". It opens as you approach and you keep moving.",act:"Travel to the gateway"}}if(e.k==="R"){let n=t.sr.find(a=>a.id===e.id),s=t.regionInfo[n.id],r=s.dim==="Core"?"the Core":(t.dims.find(a=>a.id===s.dim)||{}).name;return{title:n.mode==="explorable"?"Region":"Landmark",type:(n.mode==="explorable"?"Explorable region":"Landmark (approach only)")+" \xB7 linked to "+r,desc:s.ex,descAr:s.exAr||"",act:n.mode==="explorable"?"Enter this region":"Approach this landmark"}}if(e.k==="H"){let n=t.hidden.find(r=>r.id===e.id);return{title:"Hidden place",type:"Discovered area",desc:"You found this by following a signal. It belongs to "+((n.parent.startsWith("SR")?t.sr.find(r=>r.id===n.parent):null)?"a region on the main axis":"the main axis")+".",act:"Go to its place"}}return{title:"The Core",type:"The centre of the world",desc:"Four arms run from it to the four dimensions. Its four tiers light as you reach each dimension. Left unexplained on purpose.",descAr:"\u0623\u0631\u0628\u0639 \u0623\u0630\u0631\u0639 \u0628\u062A\u0648\u0635\u0644 \u0645\u0646\u0647 \u0644\u0644\u0623\u0628\u0639\u0627\u062F \u0627\u0644\u0623\u0631\u0628\u0639\u0629. \u0623\u0631\u0628\u0639 \u0637\u0628\u0642\u0627\u062A \u0628\u062A\u0646\u0648\u0651\u0631 \u0648\u0627\u0646\u062A \u0628\u062A\u0648\u0635\u0644 \u0643\u0644 \u0628\u064F\u0639\u062F. \u0645\u0633\u064A\u0628 \u0645\u0646 \u063A\u064A\u0631 \u062A\u0641\u0633\u064A\u0631 \u0628\u0642\u0635\u062F.",act:"View the whole universe from above"}}select(e,t){let n=this.M;if(n.sel=e,t&&e){let s=this.itemPos(e);n.follow=!1,n.tcx=s.x,n.tcz=s.z}}tick(e,t){let n=this.M;n.follow&&(n.tcx=t.x,n.tcz=t.z);let s=1-Math.exp(-(e||.016)/.07);n.Z+=(n.tZ-n.Z)*s,n.cx+=(n.tcx-n.cx)*s,n.cz+=(n.tcz-n.cz)*s}zoomAt(e,t,n){let s=this.M,r=this.fit(),a=Mt(s.tZ*e,r*.9,r*24);if(s.follow){s.tZ=a;return}let o=(t-s.w/2)/s.tZ+s.tcx,l=(n-s.h/2)/s.tZ+s.tcz;s.tZ=a,s.tcx=o-(t-s.w/2)/a,s.tcz=l-(n-s.h/2)/a}};var S_=[[0,.05,"Approach"],[.05,.25,"Data Science"],[.25,.3,"Between dimensions"],[.3,.36,"Between dimensions"],[.36,.52,"Artificial Intelligence"],[.52,.58,"Between dimensions"],[.58,.64,"Between dimensions"],[.64,.77,"FinTech"],[.77,.82,"Between dimensions"],[.82,.87,"Between dimensions"],[.87,1,"Entrepreneurship"],[1,1.01,"The Core"]];function wd(i){for(let e of S_)if(i>=e[0]&&i<e[1])return e[2];return""}var Wn=z,Cl=dn,G_=new Wn(0,1,0),V_=(i,e,t,n,s)=>{let r=1-s;return i.clone().multiplyScalar(r*r*r).addScaledVector(e,3*r*r*s).addScaledVector(t,3*r*s*s).addScaledVector(n,s*s*s)},W_={msg(){},prompt(){},visible(){},ctrl(){},zone(){},progress(){},gate(){},hidden(){},rings(){},chain(){},action(){},metrics(){}},Pl=class{constructor(e,t=W_,n={}){this.world=e,this.ui=t,this.isTouch=!!n.isTouch,this.cam=n.cam||{position:new Wn,quaternion:new Cl};let s=this.S={mode:"journey",u:0,speed:0,auto:!1,started:!1,t0:0,elapsed:0,simTime:0,look:{x:0,y:0,tx:0,ty:0},ex:{yaw:0,pitch:0,region:null},saved:null,fly:null,reveal:{t:0,done:!1},wf:!1,joy:{x:0,y:0},keys:new Set,promptFn:null,discovered:new Set,visited:new Set,gateActs:0,zoneLog:[],lastZone:"",maxFlyStep:0,maxFlyAng:0,lk:{hx:0,hy:0,dx:0,dy:0,kx:0,dragging:!1,keyDir:0},ctrlUntil:9,ctrlPinned:!1,boundT:-99,pend:0,fv:0,kv:0,autoV:0,revealed:!1,gateNote:{},regNote:{},maxU:0,pokeT:-9,vel:new Wn,fpend:0,freeT:0,moved:0,lastDt:0,nearCine:0,endNote:0};this.wk=new El,this.ptr=new Tl,this.bounds=new wl(e),this.wfModel=new Al(e),this.rings=e.dims.map((a,o)=>({i:o,lit:0,sp:(o%2?-1:1)*(.03+o*.012)})),this.dzone=xd(.15),this.retTau=.22,this.chainState=Object.fromEntries(e.chain.map(a=>[a.name,{frac:0,opacity:0}]));let r=e.journeyPose(0);this.cam.position.copy(r.pos),this.cam.quaternion.copy(r.q)}setMsg(e,t=3e3){this.ui.msg(e,t)}startTimer(){let e=this.S;e.started||(e.started=!0,e.t0=e.simTime)}poke(){let e=this.S;e.pokeT=e.simTime,e.auto&&(e.auto=!1,this.ui.action("auto",!1))}advance(e){let t=this.S;t.mode==="journey"&&(this.startTimer(),e*t.pend<0&&(t.pend=0),e*t.fv<0&&(t.fv=0),t.pend+=e)}busyReveal(){return this.S.mode==="reveal"&&!this.S.reveal.done?(this.setMsg("The final revelation is playing. Use Skip to continue exploring.",2500),!0):!1}flyTo(e,t,n,s,r){let a=this.S,o=this.cam,l=o.position.clone(),c=o.quaternion.clone(),u=l.distanceTo(e),p=new Wn(0,0,-1).applyQuaternion(c),d=new Wn(0,0,-1).applyQuaternion(t);a.fly={a0:l,q0:c,b:e.clone(),qb:t.clone(),c1:l.clone().addScaledVector(p,u*.33),c2:e.clone().addScaledVector(d,-u*.33),s:0,m:1,dur:n||Mt(u/220+1.4,2,3.8),done:r,last:l.clone(),lastQ:c.clone()},a.mode="fly",s&&this.setMsg(s,2500)}enterRegion(e){let t=this.S,n=this.world;if(this.busyReveal())return;let s=n.sr.find(o=>o.id===e);if(!s)return;this.startTimer(),t.mode==="journey"?t.saved={u:t.u}:t.mode!=="explore"&&t.mode!=="fly"&&(t.saved=t.saved||{u:.93});let r=s.center.clone().sub(s.entry);r.y*=.4;let a=bl(r.normalize());this.flyTo(s.entry.clone(),a,null,"Approaching "+s.id+" \xB7 "+s.name,()=>{t.mode="explore",t.ex.region=s;let o=new _n().setFromQuaternion(a,"YXZ");t.ex.yaw=o.y,t.ex.pitch=o.x,s.visited=!0,t.visited.add(s.id),this.setMsg(s.id+" \xB7 "+s.name+(s.mode==="landmark"?" (distant landmark: approach only)":""),3500)})}returnToAxis(){let e=this.S;if(this.busyReveal()||e.mode==="journey")return;e.saved||(e.saved={u:.93});let t=e.saved.u,n=this.world.journeyPose(t);this.flyTo(n.pos.clone(),n.q,null,"Returning to the main journey",()=>{e.mode="journey",e.u=t,e.speed=0,e.pend=0,e.fv=0,e.ex.region=null,e.saved=null})}flyToCore(){let e=this.S,t=this.world;if(this.busyReveal())return;e.saved=e.saved||{u:e.mode==="journey"?e.u:.93};let n=bl(t.C.clone().add(new Wn(0,20,0)).sub(t.vant).normalize());this.flyTo(t.vant.clone(),n,null,"Overview of the whole universe (free flight)",()=>this.enterFree())}enterFree(){let e=this.S;e.mode="free";let t=new _n().setFromQuaternion(this.cam.quaternion,"YXZ");e.ex.yaw=t.y,e.ex.pitch=Mt(t.x,-75*kt,75*kt),e.ex.region=null,e.freeT=0,this.showCtrl(9),e.vel.set(0,0,0),e.saved=e.saved||{u:.93}}flyToDim(e){let t=this.S,n=this.world;if(this.busyReveal())return;this.startTimer();let s=n.dims[e],r=Mt(s.u-.045,0,1),a=n.journeyPose(r);(t.mode==="explore"||t.mode==="free")&&(t.saved={u:t.saved?t.saved.u:.93}),this.flyTo(a.pos.clone(),a.q,null,"Going to "+s.id+" \xB7 "+s.place,()=>{t.u=r,t.speed=0,t.pend=0,t.fv=0,t.mode="journey",t.saved=null,t.ex.region=null;for(let o of n.gates)o.u<r+.001&&o.state!=="done"&&(o.state="done")})}flyToGate(e){let t=this.S,n=this.world;if(this.busyReveal())return;this.startTimer();let s=n.gates[e],r=Mt(s.u-.012,0,1),a=n.journeyPose(r);(t.mode==="explore"||t.mode==="free")&&(t.saved={u:t.saved?t.saved.u:.93}),this.flyTo(a.pos.clone(),a.q,null,"Going to the gateway",()=>{t.u=r,t.speed=0,t.pend=0,t.fv=0,t.mode="journey",t.saved=null,t.ex.region=null;for(let o of n.gates)o.u<r-40/n.L&&(o.state="done")})}activateGate(e){let t=this.S;if(e.act<=0){e.act=3.2,t.gateActs++;let n=this.world.dims.find(s=>s.id===this.world.gateDim[e.id]);this.setMsg("The gateway to "+(n?n.name:"this dimension")+" is open.",3.2*1e3)}}discover(e){let t=this.S;e.state<2&&(e.state=2,e.t=0,t.discovered.add(e.id),this.setMsg("You found a hidden place.",3500))}currentPrompt(){let e=this.S,t=this.world,n=this.cam.position,s=r=>t.dims.find(a=>a.id===r);if(e.mode==="journey"){for(let r of t.gates)if(Math.abs(r.u-e.u)*t.L<120){let o=s(t.gateDim[r.id]);return{text:"Open the gateway to "+(o?o.name:"this dimension"),fn:()=>this.activateGate(r)}}}if(e.mode==="journey"||e.mode==="explore"||e.mode==="free"){for(let r of t.hidden)if(r.state<2&&n.distanceTo(r.pos)<r.discoverR)return{text:"A hidden place is close. Open it.",fn:()=>this.discover(r)}}if(e.mode==="journey"||e.mode==="free"){let r=null,a=1e9;for(let o of t.sr){let l=n.distanceTo(o.entry);l<t.regionPromptR(o)&&l<a&&(a=l,r=o)}if(r){let o=r,l=t.regionInfo[o.id]||{},c=t.dims.find(p=>p.id===l.dim),u=c?c.name:l.dim==="Core"?"the Core":"this dimension";return{text:(o.mode==="landmark"?"Approach":"Enter")+" the "+u+" region",fn:()=>this.enterRegion(o.id)}}}return null}notices(){let e=this.S,t=this.world,n=r=>t.dims.find(a=>a.id===r),s=1e9;for(let r of t.gates)s=Math.min(s,Math.abs(r.u-e.u)*t.L);if(e.mode==="journey"||e.mode==="free"){for(let r of t.sr)if(s>=120&&!e.regNote[r.id]&&this.cam.position.distanceTo(r.entry)<t.regionPromptR(r)+40){e.regNote[r.id]=1;let a=t.regionInfo[r.id]||{},o=t.dims.find(l=>l.id===a.dim);this.setMsg("A "+(r.mode==="landmark"?"landmark":"region")+" of "+(o?o.name:"the Core")+" is close.",2600)}}}beginReveal(){let e=this.S,t=this.world;e.mode="reveal",e.revealed=!0,e.pend=0,e.fv=0,e.kv=0,e.reveal={t:0,done:!1,from:this.cam.position.clone(),q0:this.cam.quaternion.clone()},e.reveal.mid=this.cam.position.clone().add(new Wn(0,260,0)).lerp(t.C.clone().add(new Wn(0,450,0)),.25);for(let n of t.hidden)n.state===0&&(n.state=1);for(let n of t.sr)this.ui.action("regionRevealTint",{id:n.id,visited:n.visited});this.setMsg("",1)}updateReveal(e){let t=this.S,n=this.world,s=t.reveal;s.t+=e;let r=s.t;if(!s.orb){let f=s.from.clone().sub(n.C);s.th0=Math.atan2(f.z,f.x),s.r0=Math.hypot(f.x,f.z),s.y0=s.from.y;let v=2.9-s.th0;for(;v>Math.PI;)v-=2*Math.PI;for(;v<-Math.PI;)v+=2*Math.PI;s.dth=v,s.tgt0=n.P_at(.93),s.orb=!0}let a=ki(r/15),o=s.th0+s.dth*a,l=ir(s.r0,1450,ki(r/15)),c=ir(s.y0,n.C.y+430,ki(r/15))+60*Math.sin(a*Math.PI);this.cam.position.set(n.C.x+Math.cos(o)*l,c,n.C.z+Math.sin(o)*l);let u=s.tgt0.clone().lerp(n.C.clone().add(new Wn(0,20,0)),ki(r/12)),p=new ft;p.lookAt(this.cam.position,u,G_);let d=new Cl().setFromRotationMatrix(p);r<3?this.cam.quaternion.copy(s.q0).slerp(d,ki(r/3)):this.cam.quaternion.copy(d);for(let f of n.chain){let v=f.name==="axis"?1.5:f.name.startsWith("arm")?5:f.name.startsWith("link-H")?12:8,b=ki((r-v)/6);this.chainState[f.name].frac=b,this.chainState[f.name].opacity=Math.min(.85,b*1.5)}this.ui.chain(this.chainState),r>24&&!s.done&&(s.done=!0,t.elapsedFinal=t.elapsed,this.enterFree(),this.setMsg("The journey is complete. The universe is open: Wayfinder (Tab), Return to main axis (R), or replay the revelation.",6e3))}skipReveal(){let e=this.S;e.mode==="reveal"&&!e.reveal.done&&(e.reveal.t=Math.max(e.reveal.t,24+.01))}wfTravel(e){e&&(e.k==="D"?this.flyToDim(e.i):e.k==="G"?this.flyToGate(e.i):e.k==="R"?this.enterRegion(e.id):e.k==="H"?this.enterRegion(this.world.hidden.find(t=>t.id===e.id).parent):this.flyToCore())}toggleWf(){let e=this.S;e.wf=!e.wf,this.ui.action("wayfinder",e.wf),e.wf&&(this.wfModel.M.sel=null)}toggleAuto(){let e=this.S;e.auto=!e.auto,this.ui.action("auto",e.auto),e.auto&&this.startTimer()}showCtrl(e){this.S.ctrlUntil=this.S.simTime+e}onWheel(e,t,n,s){let r=this.S,a=this.wk.meters(e,t,n,s);return this.poke(),r.mode==="journey"?this.advance(a):(r.mode==="explore"||r.mode==="free")&&(r.fpend+=a*(r.mode==="free"?5:1.5)),a}onKey(e,t,n=!1,s={}){let r=this.S;if(t){r.keys.add(e);let a=vd.includes(e),o=yd.includes(e);(a||o)&&r.mode!=="explore"&&r.mode!=="free"?this.poke():r.mode!=="journey"&&(r.pokeT=r.simTime),r.mode==="journey"&&!n&&(a&&this.advance(3),o&&this.advance(-3),(a||o)&&this.startTimer()),(e==="Enter"||e==="KeyE")&&r.promptFn&&r.promptFn(),e==="Tab"&&this.toggleWf(),e==="KeyP"&&this.toggleAuto(),e==="KeyM"&&(r.metricsOn=!r.metricsOn,this.ui.action("metrics",r.metricsOn)),(e==="KeyH"||e==="KeyG"||e==="KeyI")&&this.ui.action("toggle",e),(s.key==="?"||e==="Slash"&&s.shiftKey)&&(r.ctrlPinned=!r.ctrlPinned,this.ui.action("ctrlPin",r.ctrlPinned)),(e==="Escape"||e==="KeyR")&&(r.mode==="reveal"&&!r.reveal.done?this.skipReveal():this.returnToAxis())}else r.keys.delete(e)}onBlur(){this.S.keys.clear()}onHover(e,t){let n=this.S;n.mode==="journey"&&!this.ptr.drag&&(n.lk.hx=-this.dzone(e)*12*kt,n.lk.hy=-this.dzone(t)*(t<0?6:5)*kt)}onPointerDown(e,t){let n=this.S,s=this.ptr.down(e,t);s.touch&&(n.fv=0),!s.touch&&n.mode==="journey"&&(n.lk.dragging=!0,n.lk.hx=0,n.lk.hy=0),s.touch&&n.mode==="journey"&&(n.lk.dragging=!0)}onPointerMove(e,t,n,s){let r=this.S,a=this.ptr.move(e,t);if(!a){e.pointerType==="mouse"&&this.onHover(e.clientX/n*2-1,e.clientY/s*2-1);return}let{dx:o,dy:l,drag:c}=a;if(r.pokeT=r.simTime,r.mode==="journey"){if(!c.touch)r.lk.dx=Mt(r.lk.dx-o*.18*kt,-35*kt,35*kt),r.lk.dy=Mt(r.lk.dy-l*.18*kt,-12*kt,15*kt);else if(!c.axis&&Math.hypot(e.clientX-c.x0,e.clientY-c.y0)>8&&(c.axis=Math.abs(e.clientX-c.x0)>Math.abs(e.clientY-c.y0)?"h":"v"),c.axis==="h")r.lk.dx=Mt(r.lk.dx-o*.22*kt,-35*kt,35*kt);else if(c.axis==="v")for(this.advance(-l*.26),this.poke(),c.hist.push([t,e.clientY]);c.hist.length>2&&t-c.hist[0][0]>100;)c.hist.shift()}else(r.mode==="explore"||r.mode==="free")&&(r.ex.yaw-=o*(c.touch?.005:.004),r.ex.pitch=Mt(r.ex.pitch-l*(c.touch?.005:.004),-75*kt,75*kt))}onPointerUp(e,t){let n=this.S,s=this.ptr.up(e,t);if(s){if(Math.hypot(e.clientX-s.x0,e.clientY-s.y0)<8&&t-s.t<400&&n.promptFn&&n.mode==="journey"&&this.world.gates.some(r=>Math.abs(r.u-n.u)*this.world.L<120)&&n.promptFn(),s.touch&&s.axis==="v"&&n.mode==="journey"&&s.hist.length>1){let r=s.hist,a=(r[r.length-1][0]-r[0][0])/1e3;if(a>.01){let o=(r[r.length-1][1]-r[0][1])/a;Math.abs(o)>250&&(n.fv=Mt(-o*.26,-110,110))}}n.lk.dragging=!1,n.lk.dx=0,n.lk.dy=0}}update(e){let t=this.S,n=this.world,s=this.cam;t.simTime+=e,t.lastDt=e,(t.started&&t.mode!=="reveal"||t.mode==="reveal"&&!t.reveal.done)&&(t.elapsed=t.simTime-t.t0);{let l=t.lk,c=0;for(let D of n.gates)c=Math.max(c,1-Vn(60,150,Math.abs(D.u-t.u)*n.L));t.nearCine=c;let u=ir(35,18,c)*kt,p=ir(15,15*.6,c)*kt,d=ir(12,12*.6,c)*kt,f=t.mode==="journey"?(t.keys.has("ArrowLeft")||t.keys.has("KeyA")?1:0)-(t.keys.has("ArrowRight")||t.keys.has("KeyD")?1:0):0;l.keyDir=f,f?l.kx=Mt(l.kx+f*90*kt*e,-35*kt,35*kt):l.kx=0;let v=Mt(l.hx+l.dx+l.kx,-u,u),b=Mt(l.hy+l.dy,-d,p);t.look.tx=v,t.look.ty=b;let g=l.dragging||f!==0,m=g||Math.abs(v)>=Math.abs(t.look.x)?.06:this.retTau,T=g||Math.abs(b)>=Math.abs(t.look.y)?.06:this.retTau;t.look.x+=(v-t.look.x)*(1-Math.exp(-e/m)),t.look.y+=(b-t.look.y)*(1-Math.exp(-e/T))}for(let l of n.hidden)l.state===2&&(l.t=Math.min(1,l.t+e/2.5)),this.ui.hidden(l);for(let l of n.gates){let c=(l.u-t.u)*n.L,u=l.state==="done"||c<150&&c>-30?1:0;l.open+=(u-l.open)*Math.min(1,e/.7),l.act=Math.max(0,l.act-e),this.ui.gate(l)}for(let l of this.rings){let c=t.revealed||t.maxU>=n.dims[l.i].u-.03?1:0;l.lit+=(c-l.lit)*Math.min(1,e/1.2)}this.ui.rings(this.rings);let r=t.mode;if(r==="journey"){let l=0;if(t.auto){let f=1e9;for(let b of n.gates)f=Math.min(f,Math.abs(b.u-t.u)*n.L);let v=.74+.26*Vn(15,100,f);t.autoV+=(19.5*v-t.autoV)*Math.min(1,e*4),l+=t.autoV*e}else t.autoV=0;let c=1-Math.exp(-e/.045),u=t.pend*c,p=260*e;u=Mt(u,-p,p),t.pend-=u,l+=u,t.fv*=Math.exp(-e/.35),Math.abs(t.fv)<1&&(t.fv=0),l+=t.fv*e;let d=(t.keys.has("ArrowUp")||t.keys.has("KeyW")||t.keys.has("PageDown")||t.keys.has("Space")?1:0)-(t.keys.has("ArrowDown")||t.keys.has("KeyS")||t.keys.has("PageUp")?1:0);t.kv+=(d*28-t.kv)*(1-Math.exp(-e/.045)),Math.abs(t.kv)<.05&&!d&&(t.kv=0),l+=t.kv*e,t.u+=l/n.L,t.speed=e>0?l/e:0,t.moved+=Math.abs(l),t.u<=0&&(t.u=0,t.pend<0&&(t.pend=0),t.fv<0&&(t.fv=0),t.kv=Math.max(0,t.kv)),t.u>=1?(t.u=1,t.pend=Math.min(0,t.pend),t.fv=Math.min(0,t.fv),t.kv=Math.min(0,t.kv),t.revealed&&!t.endNote&&(t.endNote=1,this.setMsg("End of the main axis. Open the Wayfinder, or replay the final revelation.",3500))):t.endNote=0,t.maxU=Math.max(t.maxU,t.u);for(let f of n.gates){let v=(f.u-t.u)*n.L;f.state==="idle"&&v<150&&v>-30&&(f.state="near"),v<-30&&f.state!=="done"&&(f.state="done")}if(!t.revealed&&n.gates[n.gates.length-1].state==="done"&&(t.revealed=!0,this.beginReveal()),this.notices(),t.mode==="journey"){let f=n.journeyPose(Mt(t.u,0,1));s.position.copy(f.pos);let v=new _n(0,0,0,"YXZ");v.set(t.look.y,t.look.x,0),s.quaternion.copy(f.q).multiply(new Cl().setFromEuler(v))}}else if(r==="fly"){let l=t.fly,c=t.simTime-t.pokeT<.3?5:1;l.m+=(c-l.m)*Math.min(1,e/.1),l.s=Math.min(1,l.s+e/l.dur*l.m);let u=ki(l.s),p=V_(l.a0,l.c1,l.c2,l.b,u);if(s.position.copy(p),s.quaternion.copy(l.q0).slerp(l.qb,u),t.maxFlyStep=Math.max(t.maxFlyStep,p.distanceTo(l.last)/Math.max(e,1e-4)),t.maxFlyAng=Math.max(t.maxFlyAng,l.lastQ.angleTo(s.quaternion)/Math.max(e,1e-4)),l.last.copy(p),l.lastQ.copy(s.quaternion),l.s>=1){let d=l.done;t.fly=null,d&&d()}}else if(r==="explore"||r==="free"){let l=t.ex.region,c=r==="free",u=c?t.keys.has("ShiftLeft")||t.keys.has("ShiftRight")?420:140:t.keys.has("ShiftLeft")||t.keys.has("ShiftRight")?90:40,p=(t.keys.has("ArrowLeft")?1:0)-(t.keys.has("ArrowRight")?1:0);p&&(t.ex.yaw+=p*90*kt*e);let d=0,f=0;(t.keys.has("KeyW")||t.keys.has("ArrowUp"))&&(f+=1),(t.keys.has("KeyS")||t.keys.has("ArrowDown"))&&(f-=1),t.keys.has("KeyA")&&(d-=1),t.keys.has("KeyD")&&(d+=1),d+=t.joy.x,f+=-t.joy.y;let v=new _n(0,0,0,"YXZ");v.set(t.ex.pitch,t.ex.yaw,0);let b=new Cl().setFromEuler(v),g=new Wn(0,0,-1).applyQuaternion(b),m=new Wn(1,0,0).applyQuaternion(b),T=g.clone().multiplyScalar(f).addScaledVector(m,d);T.lengthSq()>1&&T.normalize(),t.vel.lerp(T.multiplyScalar(u),1-Math.exp(-e/.07)),t.vel.lengthSq()<.01&&!d&&!f&&t.vel.set(0,0,0);let D=t.fpend*(1-Math.exp(-e/.045));t.fpend-=D;let R=t.vel.clone().multiplyScalar(e).addScaledVector(g,D),N=c?this.bounds.query(s.position):this.bounds.regionQuery(l,s.position),L=this.bounds.applyCushion(R,N,s.position.y,c,e);s.position.add(L.step);let y=c?this.bounds.query(s.position):this.bounds.regionQuery(l,s.position);this.bounds.hardClamp(s.position,y,c),L.near&&t.simTime-t.boundT>6&&(t.boundT=t.simTime,this.setMsg(c?"Edge of the universe. Turn back, or use the Wayfinder.":"Edge of this region. Turn back, or use the Wayfinder / R to leave.",2600)),c&&(t.freeT+=e),s.quaternion.copy(b),t.speed=t.vel.length(),this.notices()}else r==="reveal"&&this.updateReveal(e);let a=this.currentPrompt();t.promptFn=a?a.fn:null,this.ui.prompt(a?a.text:null),this.ui.visible("ret",t.mode==="explore"||t.mode==="free"||t.mode==="fly"&&!!t.saved||t.mode==="journey"&&t.revealed),this.ui.visible("joy",(t.mode==="explore"||t.mode==="free")&&this.isTouch),this.ui.visible("skip",t.mode==="reveal"&&!t.reveal.done),this.ui.visible("replay",t.mode==="free"||t.mode==="journey"&&t.revealed),this.ui.visible("closing",t.mode==="reveal"&&t.reveal.t>15||t.mode==="free"&&t.freeT<12&&t.revealed&&t.reveal.done),this.ui.ctrl(t.mode==="journey"||t.mode==="reveal"?"guided":"free");let o=t.mode==="fly"?"In transit":this.zoneName();o!==t.lastZone&&(this.ui.zone(o),t.started&&t.zoneLog.push([+t.elapsed.toFixed(1),o]),t.lastZone=o),this.ui.progress(Mt(t.u,0,1)),this.wfModel.tick(e,s.position)}zoneName(){let e=this.S;if(e.mode==="reveal")return"The final revelation";if(e.mode==="free")return"Free exploration";if(e.mode==="explore"||e.mode==="fly"&&e.fly&&e.ex.region){let t=e.ex.region;if(!t)return"";let n=this.world.regionInfo[t.id]||{},s=this.world.dims.find(r=>r.id===n.dim);return s?s.name:n.dim==="Core"?"The Core":"Free exploration"}return wd(e.u)}step(e,t=1){for(let n=0;n<t;n++)this.update(e)}setU(e){let t=this.S,n=this.world;t.u=e,t.speed=0,t.pend=0,t.fv=0,t.kv=0,t.mode="journey",t.fly=null;for(let s of n.gates)s.u<e-60/n.L&&(s.state="done")}key(e,t=!0,n=!1){this.onKey(e,t,n)}results(e=null){let t=this.S;return{build:"phase-3a-port",journeySeconds:+t.elapsed.toFixed(1),zoneLog:t.zoneLog,discovered:[...t.discovered],visited:[...t.visited],gateActivations:t.gateActs,u:t.u,mode:t.mode,pathLen:this.world.L,render:e}}};var bi=1.7,X_=!0,Hi=new We(13214247),Il=new We(9202223),da=new We(15919832),vn=(i,e,t)=>{let n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)};function Ll(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Fd(i,e){let t=document.createElement("canvas");t.width=1600,t.height=240;let n=t.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,t.width,t.height),n.textAlign="center",n.textBaseline="middle";let s=128,r=l=>e?`600 ${l}px "Amiri", "Noto Naskh Arabic", "Noto Sans Arabic", "Geeza Pro", "Segoe UI", Tahoma, serif`:`500 ${l}px "Cormorant Garamond", Georgia, "Times New Roman", serif`,a=()=>{n.font=r(s),"letterSpacing"in n&&(n.letterSpacing=e?"0px":Math.round(s*.12)+"px")};for(a();n.measureText(i.toUpperCase()).width>1380&&s>36;)s-=4,a();n.shadowColor="rgba(201,162,39,.9)",n.shadowBlur=40,n.fillStyle="#F2EAD8",n.fillText(i.toUpperCase(),t.width/2,t.height/2),n.shadowBlur=0,n.fillText(i.toUpperCase(),t.width/2,t.height/2);let o=new xn(t);return o.colorSpace=Ot,o}var sh=i=>new Nt({transparent:!0,depthWrite:!1,depthTest:!1,blending:rn,fog:!1,uniforms:{uOpen:{value:0},uK:{value:1},uWave:{value:0},uTime:{value:0},uCol:{value:Hi.clone()},uHot:{value:da.clone()}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec2 vUv; uniform float uOpen, uK, uWave, uTime; uniform vec3 uCol, uHot;
    void main(){
      float x = abs(vUv.x - .5 + uWave * sin(vUv.y * 7. + uTime * .9) * .09) * 2.;
      float y = abs(vUv.y - .5) * 2.;
      float w = ${i?"0.035 + uOpen * 0.55":"0.5 + uOpen * 0.5"};
      float line = exp(-pow(x / w, ${i?"1.6":"1.0"}) * ${i?"3.0":"2.2"});
      float ends = 1. - smoothstep(.55, 1., y);
      float v = line * ends * (1. - smoothstep(.45, 1., x));
      vec3 c = mix(uCol, uHot, ${i?"0.65":"0.0"} * line);
      gl_FragColor = vec4(c * v * uK, 1.);
    }`});function Od({stops:i,length:e=640,touch:t=!1}){let n=new $n;n.background=new We(723726),n.fog=new es(723726,.016);let s=new en(58,1,.1,400),r=C=>-C*e,a=8,o=t?4200:7e3,l=new Float32Array(o*3),c=new Float32Array(o*3),u=Ll(7);for(let C=0;C<o;C++){l[C*3]=(u()-.5)*34,Math.abs(l[C*3])<1.4&&(l[C*3]+=l[C*3]<0?-1.4:1.4),l[C*3+1]=-.5+u()*9,l[C*3+2]=(u()-.5)*300;let Ie=u(),pe=Ie<.12?da:Ie<.5?Hi:Il,de=.25+u()*.55;c[C*3]=pe.r*de,c[C*3+1]=pe.g*de,c[C*3+2]=pe.b*de}let p=new Tt;p.setAttribute("position",new Lt(l,3)),p.setAttribute("color",new Lt(c,3));let d=document.createElement("canvas");d.width=d.height=32;{let C=d.getContext("2d"),Ie=C.createRadialGradient(16,16,0,16,16,16);Ie.addColorStop(0,"#fff"),Ie.addColorStop(.4,"rgba(255,255,255,.5)"),Ie.addColorStop(1,"rgba(255,255,255,0)"),C.fillStyle=Ie,C.fillRect(0,0,32,32)}let f=new ti(p,new Di({map:new xn(d),alphaTest:.01,size:t?.07:.06,vertexColors:!0,transparent:!0,depthWrite:!1,blending:rn,sizeAttenuation:!0}));f.frustumCulled=!1,f.renderOrder=11,n.add(f);let v=new qe(new Gt(.05,e+120),new Dt({color:Il,transparent:!0,opacity:.5,blending:rn,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(0,0,-e/2+20),n.add(v);let g=[...i.map(C=>({u:C.u,name:C.name||"",nameAr:C.nameAr||C.name||"",first:!!C.first}))].map((C,Ie)=>{let pe=r(C.u)-a,de=new tn;de.position.set(0,bi,pe);let oe=new qe(new Gt(9,14),sh(!1));oe.material.uniforms.uK.value=.16;let Re=new qe(new Gt(1.2,11),sh(!0));de.add(oe,Re);let Ae=null;C.name&&(Ae=new qe(new Gt(5.6,.84),new Dt({map:Fd(C.name),transparent:!0,blending:rn,depthWrite:!1,depthTest:!1,fog:!1,opacity:0})),Ae.userData.side=Ie%2?1:-1,Ae.userData.first=C.first,Ae.userData.en=C.name,Ae.userData.ar=C.nameAr,Ae.position.set(Ae.userData.side*3.6,.4,.2),de.add(Ae)),n.add(de);let Le=/^data science$/i.test(C.name)?"ds":/^fintech$/i.test(C.name)?"fin":/artificial|entrepreneur/i.test(C.name)?"dev":"";if(Le==="ds")for(let w of[Re,oe])w.material.uniforms.uCol.value.copy(Hi).lerp(da,.4);if(Le==="fin")for(let w of[Re,oe])w.material.uniforms.uCol.value.copy(Hi).lerp(Il,.25),w.material.uniforms.uWave.value=1;return{g:de,halo:oe,core:Re,label:Ae,z:pe,kind:Le,name:C.name}}),m=r(1)-16,T=new qe(new Gt(11,15),sh(!1));T.material.uniforms.uOpen.value=.4,T.material.uniforms.uK.value=.1,T.position.set(0,bi,m),n.add(T);let D=g.find(C=>C.kind==="ds"),R=g.find(C=>C.kind==="fin"),N={value:0},L={value:0},y={value:0},A={value:0},V=`uniform float uCamZ; uniform float uTime; uniform float uK; attribute vec3 aSnap; attribute float aSeed; varying float vA;
    void main(){
      float org = 1. - smoothstep(4., 26., uCamZ - position.z);
      vec3 p = mix(position + vec3(sin(uTime*.3+aSeed*40.), cos(uTime*.25+aSeed*31.), sin(uTime*.2+aSeed*17.)) * .35 * (1.-org), aSnap, org);
      vec4 mv = modelViewMatrix * vec4(p, 1.);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = clamp(${t?"70.":"60."} / -mv.z, 1., 5.);
      vA = uK * (.35 + .65 * org) * (.6 + .4 * aSeed);
    }`,O="varying float vA; uniform vec3 uC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * vA; gl_FragColor = vec4(uC * a, 1.); }",k=null;if(D){let C=Ll(21),Ie=t?1500:2800,pe=1.15,de=D.z,oe=new Float32Array(Ie*3),Re=new Float32Array(Ie*3),Ae=new Float32Array(Ie);for(let _=0;_<Ie;_++){let F=(C()-.5)*18;Math.abs(F)<1.6&&(F+=F<0?-1.6:1.6);let ie=C()*7.2,$=de+18-C()*70;oe.set([F,ie,$],_*3);let he=Math.round(F/pe),xe=Math.round(ie/pe),Q=Math.round($/pe);Re.set([he*pe,xe*pe,Q*pe],_*3),Ae[_]=C()}let Le=new Tt;Le.setAttribute("position",new Lt(oe,3)),Le.setAttribute("aSnap",new Lt(Re,3)),Le.setAttribute("aSeed",new Lt(Ae,1));let w=()=>new Nt({transparent:!0,depthWrite:!1,blending:rn,fog:!1,uniforms:{uCamZ:L,uTime:N,uK:y,uC:{value:Hi.clone().lerp(da,.45)}},vertexShader:V,fragmentShader:O});k=new ti(Le,w()),k.frustumCulled=!1,n.add(k)}let Y=null,X=null,U=null;if(R){let C=Ll(33),Ie=t?34:60,pe=30,de=Ie*pe,oe=R.z,Re=new Float32Array(de*3),Ae=new Float32Array(de),Le=new Float32Array(de*4),w=new Float32Array(de);for(let J=0;J<Ie;J++){let fe=C()<.5?-1:1,I=fe*(1.8+C()*7),Z=.2+C()*5.4,q=.4+C()*1.3,Me=.05+C()*.09,ge=.5+C()*.9,ye=C();for(let Fe=0;Fe<pe;Fe++){let Ye=J*pe+Fe;Ae[Ye]=ye-Fe*.0016*ge,Le.set([I,Z,q,Me],Ye*4),w[Ye]=Fe/pe+ge*.001*0,Re[Ye*3+2]=oe}}let _=new Tt;_.setAttribute("position",new Lt(Re,3)),_.setAttribute("aPh",new Lt(Ae,1)),_.setAttribute("aPrm",new Lt(Le,4)),_.setAttribute("aTail",new Lt(w,1)),Y=new ti(_,new Nt({transparent:!0,depthWrite:!1,blending:rn,fog:!1,uniforms:{uTime:N,uK:A,uZc:{value:oe},uC:{value:Hi.clone().lerp(Il,.15)}},vertexShader:`uniform float uTime, uK, uZc; attribute float aPh; attribute vec4 aPrm; attribute float aTail; varying float vA;
        void main(){
          float t = fract(aPh + uTime * .05);
          float z = uZc + 60. - t * 130.;
          float x = aPrm.x + aPrm.z * sin(z * aPrm.w + aPrm.y);
          float y = aPrm.y + aPrm.z * .6 * sin(z * aPrm.w * .7 + aPrm.x);
          vec4 mv = modelViewMatrix * vec4(x, y, z, 1.);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(${t?"52.":"46."} / -mv.z, 1., 4.);
          vA = uK * (1. - aTail) * smoothstep(0., .08, t) * (1. - smoothstep(.9, 1., t));
        }`,fragmentShader:O.replace("uniform vec3 uC;","uniform vec3 uC;")})),Y.frustumCulled=!1,n.add(Y);let F=document.createElement("canvas");F.width=1024,F.height=600,U=new xn(F),U.colorSpace=Ot,X=new qe(new Gt(3.4,1.99),new Dt({map:U,transparent:!0,blending:rn,depthWrite:!1,depthTest:!1,fog:!1,opacity:0})),X.visible=!1,R.g.add(X);let ie=(J,fe)=>{let I=F.getContext("2d");I.clearRect(0,0,1024,600);let Z=Math.min(...J),q=Math.max(...J),Me=ye=>40+ye*(944/(J.length-1)),ge=ye=>520-(ye-Z)/(q-Z||1)*270;I.lineJoin="round",I.shadowColor="rgba(201,162,39,.95)",I.shadowBlur=24,I.strokeStyle="#E8C766",I.lineWidth=4,I.beginPath(),J.forEach((ye,Fe)=>Fe?I.lineTo(Me(Fe),ge(ye)):I.moveTo(Me(Fe),ge(ye))),I.stroke(),I.shadowBlur=0,I.lineWidth=2,I.stroke(),I.shadowColor="rgba(201,162,39,.9)",I.shadowBlur=30,I.fillStyle="#F2EAD8",I.textAlign="left",I.font='500 92px "Cormorant Garamond", Georgia, serif',I.fillText(fe!=null?"$"+fe.toLocaleString("en-US",{maximumFractionDigits:2,minimumFractionDigits:2}):"",40,110),I.shadowBlur=0,I.fillStyle="rgba(201,162,39,.85)",I.font='500 34px "Inter", Arial, sans-serif',"letterSpacing"in I&&(I.letterSpacing="6px"),I.fillText("XAU / USD",44,168),U.needsUpdate=!0,X.visible=!0},$=null,he=null,xe=J=>fetch(J).then(fe=>{if(!fe.ok)throw new Error(fe.status);return fe.json()}),Q=()=>Promise.all([$?Promise.resolve($):xe("https://api.exchange.coinbase.com/products/PAXG-USD/candles?granularity=86400").then(J=>J.slice(0,90).reverse().map(fe=>+fe[4])),xe("https://api.gold-api.com/price/XAU").then(J=>+J.price)]).then(([J,fe])=>{J.length>10&&fe>0&&($=J,he=fe,ie($,he))}).catch(()=>{});Q(),setInterval(Q,6e4)}let j=[];if(R){let C=new ni,Ie=(de,oe,Re,Ae,Le,w,_)=>{let F=new Dt({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),ie=new qe(new Gt(Le,Le*_),F);ie.position.set(oe,bi+Re,R.z-Ae),ie.rotation.y=w,ie.visible=!1,C.load(de,$=>{$.colorSpace=Ot,F.map=$,F.needsUpdate=!0},void 0,()=>{}),n.add(ie),j.push(ie)},pe=t?.8:1;Ie("assets/dash_price_card.webp",t?0:-3,t?3.4:3.2,5,t?5.4:9.6,t?0:.34,303/904),Ie("assets/dash_cards_card.webp",t?0:10.2,t?1.9:5.8,12,t?5:13,t?0:-.46,195/904),Ie("assets/dash_chart_card.webp",t?0:6.9,t?.2:-3.6,8,t?4.8:10.5,t?0:-.4,443/904)}let ne=t?1e3:2400,K=Ll(77),_e=t?.62:1,ee=t?0:4.2,ce=[],me=new Float32Array(ne*3),Be=null;{let C=Ie=>{let pe=new Float32Array(ne*3);for(let de=0;de<ne;de++){let oe=Ie(de);pe[de*3]=oe[0],pe[de*3+1]=oe[1],pe[de*3+2]=oe[2]}ce.push(pe)};C(()=>{let Ie=-1.35+K()*3.6,pe=.07+.24*Math.abs(Math.sin(Ie*1.6));return[(K()-.5)*pe,Ie,(K()-.5)*1.1]}),C(()=>[(-3.4+K()*1.6)*_e+(K()-.5)*.55,-1.6+K()*3.6,-1.2+(K()-.5)*1.6]),C(Ie=>{let de=Ie%60-30,oe=Math.floor(Ie/60)%40-20;return[de*.13*_e,oe*.11,(K()-.5)*.05]}),C(Ie=>{let pe=Ie/ne,de=(pe-.5)*7.4*_e,oe=Math.sin(pe*9.1)*.22+Math.sin(pe*3.3+1.2)*.38+pe*.55-.25;return[de,oe*1.35,(K()-.5)*.1]}),C(()=>[ee+(K()-.5)*3.7,(K()-.5)*4.6,(K()-.5)*.2])}let Je=new Tt;Je.setAttribute("position",new Lt(me,3));let ae=new Nt({transparent:!0,depthWrite:!1,blending:rn,fog:!1,uniforms:{uK:{value:0},uC:{value:Hi.clone().lerp(da,.5)}},vertexShader:"uniform float uK; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = clamp("+(t?"44.":"38.")+" / -mv.z, 1., 4.5); vA = uK; }",fragmentShader:"varying float vA; uniform vec3 uC; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = (1. - smoothstep(.2, 1., d)) * vA; gl_FragColor = vec4(uC * a, 1.); }"}),we=new ti(Je,ae);we.frustumCulled=!1,we.visible=!1,n.add(we);{let Ie=new Float32Array(240);for(let de=0;de<40;de++){let oe=(de-20)*.22;Ie.set([-3.9*_e,oe,0,3.9*_e,oe,0],de*6)}let pe=new Tt;pe.setAttribute("position",new Lt(Ie,3)),Be=new Gs(pe,new ei({color:Hi,transparent:!0,opacity:0,blending:rn,depthWrite:!1,fog:!1})),Be.frustumCulled=!1,Be.visible=!1,n.add(Be)}let Ue=new Dt({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),ke=new qe(new Gt(1,1),Ue);ke.renderOrder=10;let Pe=49,Ve=null,pt=Pe;window.__doorDbg=()=>({pos:ke.position.toArray().map(C=>+C.toFixed(2)),scale:ke.scale.toArray().map(C=>+C.toFixed(2)),vis:ke.visible,op:+Ue.opacity.toFixed(2),camz:+s.position.z.toFixed(2),doorz:Ve===null?null:+Ve.toFixed(2),dnow:Ve===null?null:+(s.position.z-Ve).toFixed(2),fov:s.fov,asp:+s.aspect.toFixed(3)}),ke.visible=!1,n.add(ke),new ni().load("assets/sea.jpg",C=>{let Ie=C.image,pe=900,de=1198,oe=document.createElement("canvas");oe.width=pe,oe.height=de;let Re=oe.getContext("2d");try{Re.filter="saturate(.94) sepia(.06) brightness(.88) contrast(1.03)"}catch{}Re.drawImage(Ie,0,0,pe,de);try{Re.filter="none"}catch{}Re.globalCompositeOperation="source-atop";let Ae=Re.createLinearGradient(0,0,0,de*.5);Ae.addColorStop(0,"rgba(201,162,39,.20)"),Ae.addColorStop(1,"rgba(201,162,39,0)"),Re.fillStyle=Ae,Re.fillRect(0,0,pe,de*.5);let Le=Re.createLinearGradient(0,de,0,de*.35);Le.addColorStop(0,"rgba(201,162,39,.26)"),Le.addColorStop(.55,"rgba(201,162,39,.08)"),Le.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=Le,Re.fillRect(0,0,pe,de),Re.globalCompositeOperation="destination-out";let w=Re.createRadialGradient(pe*.46,de*.34,pe*.4,pe*.46,de*.34,pe*1.02);w.addColorStop(0,"rgba(0,0,0,0)"),w.addColorStop(.74,"rgba(0,0,0,.30)"),w.addColorStop(1,"rgba(0,0,0,.95)"),Re.fillStyle=w,Re.fillRect(0,0,pe,de);let _=Re.createLinearGradient(0,de*.8,0,de);_.addColorStop(0,"rgba(0,0,0,0)"),_.addColorStop(.7,"rgba(0,0,0,.35)"),_.addColorStop(1,"rgba(0,0,0,.9)"),Re.fillStyle=_,Re.fillRect(0,de*.8,pe,de*.2);let F=Re.createLinearGradient(0,0,pe,0);F.addColorStop(0,"rgba(0,0,0,.45)"),F.addColorStop(.008,"rgba(0,0,0,.16)"),F.addColorStop(.017,"rgba(0,0,0,.03)"),F.addColorStop(.026,"rgba(0,0,0,0)"),F.addColorStop(.974,"rgba(0,0,0,0)"),F.addColorStop(.983,"rgba(0,0,0,.03)"),F.addColorStop(.992,"rgba(0,0,0,.16)"),F.addColorStop(1,"rgba(0,0,0,.45)"),Re.fillStyle=F,Re.fillRect(0,0,pe,de),Re.globalCompositeOperation="destination-out";let ie=Re.createLinearGradient(0,0,0,de*.006);ie.addColorStop(0,"rgba(0,0,0,.85)"),ie.addColorStop(.5,"rgba(0,0,0,.30)"),ie.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=ie,Re.fillRect(0,0,pe,de*.006);let $=new xn(oe);$.colorSpace=Ot,Ue.map=$,Ue.needsUpdate=!0},void 0,()=>{});let Ge=new Dt({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),tt=new qe(new Gt(3.45,4.6),Ge);tt.visible=!1,n.add(tt);let at=new Dt({transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:rn}),je=new qe(new Gt(8.2,9.2),at);je.visible=!1,n.add(je);{let C=document.createElement("canvas");C.width=C.height=128;let Ie=C.getContext("2d"),pe=Ie.createRadialGradient(64,64,0,64,64,64);pe.addColorStop(0,"rgba(201,162,39,.55)"),pe.addColorStop(.42,"rgba(140,106,47,.16)"),pe.addColorStop(1,"rgba(0,0,0,0)"),Ie.fillStyle=pe,Ie.fillRect(0,0,128,128),at.map=new xn(C),at.needsUpdate=!0}new ni().load("assets/selfie.jpg",C=>{let Ie=C.image,pe=900,de=1200,oe=document.createElement("canvas");oe.width=pe,oe.height=de;let Re=oe.getContext("2d");try{Re.filter="saturate(.96) sepia(.05) brightness(1.05) contrast(1.0)"}catch{}Re.drawImage(Ie,0,0,pe,de);try{Re.filter="none"}catch{}Re.globalCompositeOperation="source-atop";let Ae=Re.createLinearGradient(0,0,0,de);Ae.addColorStop(0,"rgba(201,162,39,.10)"),Ae.addColorStop(.5,"rgba(201,162,39,.04)"),Ae.addColorStop(1,"rgba(140,106,47,.09)"),Re.fillStyle=Ae,Re.fillRect(0,0,pe,de),Re.globalCompositeOperation="destination-out";let Le=Re.createRadialGradient(pe*.45,de*.42,pe*.4,pe*.45,de*.42,pe*.95);Le.addColorStop(0,"rgba(0,0,0,0)"),Le.addColorStop(.7,"rgba(0,0,0,.14)"),Le.addColorStop(1,"rgba(0,0,0,.92)"),Re.fillStyle=Le,Re.fillRect(0,0,pe,de);let w=Re.createLinearGradient(0,0,pe*.24,0);w.addColorStop(0,"rgba(0,0,0,1)"),w.addColorStop(.35,"rgba(0,0,0,.62)"),w.addColorStop(.72,"rgba(0,0,0,.22)"),w.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=w,Re.fillRect(0,0,pe*.24,de);let _=Re.createLinearGradient(pe,0,pe*.76,0);_.addColorStop(0,"rgba(0,0,0,1)"),_.addColorStop(.35,"rgba(0,0,0,.62)"),_.addColorStop(.72,"rgba(0,0,0,.22)"),_.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=_,Re.fillRect(pe*.76,0,pe*.24,de);let F=Re.createLinearGradient(0,0,0,de*.28);F.addColorStop(0,"rgba(0,0,0,1)"),F.addColorStop(.3,"rgba(0,0,0,.78)"),F.addColorStop(.65,"rgba(0,0,0,.34)"),F.addColorStop(1,"rgba(0,0,0,0)"),Re.fillStyle=F,Re.fillRect(0,0,pe,de*.28);let ie=Re.createLinearGradient(0,de*.72,0,de);ie.addColorStop(0,"rgba(0,0,0,0)"),ie.addColorStop(.6,"rgba(0,0,0,.5)"),ie.addColorStop(1,"rgba(0,0,0,1)"),Re.fillStyle=ie,Re.fillRect(0,de*.72,pe,de*.28);let $=new xn(oe);$.colorSpace=Ot,Ge.map=$,Ge.needsUpdate=!0;let he=document.createElement("canvas");he.width=84,he.height=112;let xe=he.getContext("2d");try{xe.filter="saturate(.96) sepia(.05) brightness(1.05)"}catch{}xe.drawImage(Ie,0,0,he.width,he.height);let Q=xe.getImageData(0,0,he.width,he.height).data,J=(Z,q)=>{let Me=(q*he.width+Z)*4;return(Q[Me]*.3+Q[Me+1]*.59+Q[Me+2]*.11)/255},fe=[],I=[];for(let Z=1;Z<he.height-1;Z++)for(let q=1;q<he.width-1;q++){let Me=J(q,Z);if(Me<.1)continue;let ge=Math.abs(J(q+1,Z)-J(q-1,Z)),ye=Math.abs(J(q,Z+1)-J(q,Z-1));ge+ye>.16?fe.push([q,Z]):Me>.3&&I.push([q,Z])}if(fe.length>20){let Z=ce[4],q=Math.round(ne*.72),Me=ne-q;for(let ge=0;ge<ne;ge++){let ye=ge<q&&fe.length,Fe=ye?fe[K()*fe.length|0]:I.length?I[K()*I.length|0]:[he.width/2,he.height/2],Ye=ye?1+K()*.05:.97+K()*.26;Z[ge*3]=ee+(Fe[0]/he.width-.5)*3.7*Ye,Z[ge*3+1]=(.5-Fe[1]/he.height)*4.6*Ye,Z[ge*3+2]=(K()-.5)*.3}}},void 0,()=>{});let gt=-1,ot=2,wt=0,bt=C=>{C>=0&&wt<.02&&(ot=C),gt=C},an=new z,Ut={t:0};function Vt(C,Ie={}){let pe=Ie.dolly||0,de=Ie.px||0,oe=Ie.py||0,Re=0,Ae=r(C)+pe,Le=Ie.door;if(Le&&Le.op>.01&&Le.gapPx>6&&Ue.map){Ve===null&&(Ve=Ae-Pe,pt=Pe),Re=Math.min(1,Le.gapPx/40);let _=Math.tan(s.fov*Math.PI/360),F=Math.max(8,Ae-Ve),ie=2*pt*_*1.34,$=ie*(900/1198);ke.position.set($*.175,bi+oe*.1+F*_*1.025-ie*.5,Ve),ke.quaternion.copy(s.quaternion),ke.scale.set($,ie,1),Ue.opacity=Math.min(1,Le.op);let he=1-Math.exp(-Math.pow(.008*F,2));Ue.color.setScalar(1-he*.85),ke.visible=!0}else Ue.opacity=0,ke.visible=!1,Ve=null;s.position.set(de*.35,bi+oe*.1,Ae),an.set(de*2.2,bi-.1+oe*.5,Ae-30),s.lookAt(an),f.position.z=Math.round(s.position.z/100)*100;let w=performance.now()/1e3;if(N.value=w,L.value=s.position.z,D){let _=Math.abs(s.position.z-(D.z+10));y.value=1-vn(55,90,_),k&&(k.visible=y.value>.01)}if(R){let _=Math.abs(s.position.z-R.z);A.value=1-vn(70,110,_),Y.visible=A.value>.01;for(let F of j){let ie=s.position.z-F.position.z,$=vn(46,12,ie)*(1-vn(6,1.5,ie));F.material.opacity=$,F.visible=$>.01}if(X){let F=s.aspect<1;X.position.set(F?0:-3.4,F?-.2:.5,.1),X.scale.setScalar(F?.85:1),X.material.opacity=vn(30,12,_)*(1-vn(7,1,s.position.z-R.z))*.95}}for(let _ of g){for(let Q of[_.core,_.halo])Q.material.uniforms.uTime.value=w;let F=s.position.z-_.z,ie=vn(14,1.2,F),$=vn(1.2,-1.5,F);_.core.material.uniforms.uOpen.value=ie*.9,_.halo.material.uniforms.uOpen.value=ie;let he=F>-3?1:0;_.g.visible=he>0&&F<220;let xe=_.label&&_.label.userData.first?1-Ue.opacity:1;_.core.material.uniforms.uK.value=(.9+.5*vn(60,5,F))*(1-$)*xe,_.halo.material.uniforms.uK.value=(.07+.12*vn(60,5,F))*(1-$)*xe,_.kind==="dev"&&(_.core.material.uniforms.uOpen.value*=.35,_.halo.material.uniforms.uOpen.value*=.35,_.core.material.uniforms.uK.value*=.45,_.halo.material.uniforms.uK.value*=.4),Ve!==null&&ke.visible&&_.z>Ve&&(_.core.material.uniforms.uK.value=0,_.halo.material.uniforms.uK.value=0),_.label&&(_.label.material.opacity=vn(34,14,F)*(_.label.userData.first?(1-vn(2.5,-2,F))*(X_?1-vn(.05,1.5,pe):1):1-vn(8,2.5,F))),_.label&&Ve!==null&&ke.visible&&_.z>Ve&&(_.label.material.opacity=0)}if(gt>=0||wt>.003){let _=performance.now()/1e3,F=Math.min(.1,_-(Vt._t||_));Vt._t=_,ot+=(gt-ot)*Math.min(1,F*7.5),Math.abs(gt-ot)<.012&&(ot=gt);let ie=Math.max(0,Math.min(3,Math.floor(ot))),$=Math.min(4,ie+1),he=Math.max(0,Math.min(1,ot-ie)),xe=ce[ie],Q=ce[$];for(let Z=0,q=0;Z<ne;Z++,q+=3)me[q]=xe[q]+(Q[q]-xe[q])*he,me[q+1]=xe[q+1]+(Q[q+1]-xe[q+1])*he,me[q+2]=xe[q+2]+(Q[q+2]-xe[q+2])*he;Je.attributes.position.needsUpdate=!0;let J=performance.now()/1e3,fe=s.position.z-9.2;we.position.set(0,bi+1.45+Math.sin(J*.3)*.04,fe),we.rotation.y=Math.sin(J*.12)*.05,wt+=((gt>=0?1:0)-wt)*Math.min(1,F*4.5),ae.uniforms.uK.value=wt*(.85-.74*Math.max(0,Math.min(1,(ot-3.1)/.6))),we.visible=wt>.003,Be.material.opacity=wt*.42*Math.max(0,Math.min(1,ot-1.7))*Math.max(0,Math.min(1,3.5-ot)),Be.visible=Be.material.opacity>.003,Be.position.set(0,we.position.y,fe-.1);let I=Math.min(1,Math.max(0,(s.aspect-.55)/1.05));tt.position.set(ee*I,bi+1.45+Math.sin(J*.25)*.03,fe-.4),tt.scale.setScalar(I<.9?.78:1),Ge.opacity=wt*Math.max(0,Math.min(1,(ot-3.05)/.6))*1,tt.visible=Ge.opacity>.003,je.position.set(ee*Math.min(1,Math.max(0,(s.aspect-.55)/1.05)),bi+1.45,fe-.7),at.opacity=Ge.opacity*.55,je.visible=at.opacity>.003}else we.visible=!1,Be.visible=!1,tt.visible=!1,je.visible=!1;T.visible=s.position.z-m<260,T.material.uniforms.uK.value=.05+.07*vn(60,12,s.position.z-m),v.material.opacity=.4*(1-Re)}function ln(C,Ie){s.aspect=C/Ie,s.fov=C/Ie<1?74:58,s.updateProjectionMatrix();let pe=C/Ie<1;for(let de of g)de.label&&(de.label.scale.setScalar(pe?de.label.userData.first?.4:.62:1),de.label.position.set(pe||de.label.userData.first?0:de.label.userData.side*3.6,de.label.userData.first?pe?2.6:2.8:pe?3.1:.4,.2))}function Yt(C){for(let Ie of g)if(Ie.label){let pe=Fd(C?Ie.label.userData.ar:Ie.label.userData.en,C);Ie.label.material.map&&Ie.label.material.map.dispose(),Ie.label.material.map=pe,Ie.label.material.needsUpdate=!0}}return{scene:n,cam:s,update:Vt,resize:ln,length:e,setLang:Yt,about:bt,dashDebug:()=>j.map(C=>({x:C.position.x,y:C.position.y,z:C.position.z,w:C.geometry.parameters.width,h:C.geometry.parameters.height,op:C.material.opacity})),aboutDebug:()=>({p:ot,t:gt,k:wt,map:!!Ge.map,op:Ge.opacity,vis:tt.visible})}}var mt=i=>document.querySelector(i),Ul=matchMedia("(pointer:coarse)").matches||"ontouchstart"in window,rh={high:{dpr:2,shadow:2048,effects:2},medium:{dpr:1.5,shadow:1024,effects:2},low:{dpr:1,shadow:0,effects:1}},ps="auto",Fl="high",ar="high",fs=mt("#gl"),Qt=new ul({canvas:fs,antialias:!Ul,powerPreference:"high-performance"});Qt.domElement.style.opacity="0";Qt.toneMapping=rs;Qt.toneMappingExposure=1.7;Qt.shadowMap.enabled=!1;var hs={obsidian:723726,basalt:2302758,gold:13214247,ivory:15919832,copper:9202223},St=new $n,Gi=null;{let i=new Nr(5e3,32,16),e=new Nt({side:Kt,depthWrite:!1,fog:!1,uniforms:{top:{value:new We(0)},bot:{value:new We(526346)}},vertexShader:"varying float vy; void main(){ vy = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bot; varying float vy; void main(){ float t = clamp(vy * 2.2 + 0.04, 0.0, 1.0); gl_FragColor = vec4(mix(bot, top, t), 1.0); }"});Gi=new qe(i,e),Gi.frustumCulled=!1,Gi.renderOrder=-2,St.add(Gi)}St.fog=new es(723726,17e-5);var Bd=null;{let i=new Qs(Qt);i.compileEquirectangularShader();let e=new vl;Bd=i.fromScene(e,.04).texture,St.environment=Bd,St.environmentIntensity=.13,e.dispose?.(),i.dispose()}var Ct=new en(62,1,.3,7e3);St.add(new Xs(2829102,1315860,1));St.add(new kr(8289141,.25));var ms=new ii(15920612,4.2),dh=new ii(10131086,.3);dh.position.set(-520,300,-320);St.add(dh);ms.position.set(620,430,300);St.add(ms);var lr=new ii(16052456,.7);lr.position.set(0,0,0);St.add(lr);St.add(lr.target);var pa=new ii(13091512,2);St.add(pa);St.add(pa.target);var ch=new Ht,Ei=null,Vi=null,or=null,ue={on:!0,ready:!1,revealed:!1,phase:"idle"},ah=!/[?&]entryA=0/.test(location.search);window.__hero=ue;function q_(){Ei=new gl(Qt),or=new _l(St,Ct),Ei.addPass(or),Vi=new tr(new Ke(innerWidth,innerHeight),.45,.25,1),Ei.addPass(Vi),Ei.addPass(new xl)}function hh(i){let e=rh[i]||rh.high;Fl=rh[i]?i:"high",Qt.setPixelRatio(Math.min(window.devicePixelRatio||1,e.dpr)),ms.castShadow=e.shadow>0,Qt.shadowMap.enabled=e.shadow>0,e.shadow>0&&(ms.shadow.mapSize.set(e.shadow,e.shadow),ms.shadow.camera.near=50,ms.shadow.camera.far=3e3),ch.visible=e.effects>1,window.__pb_extras&&window.__pb_extras(e.effects),uh();let t=mt("#qnote");t&&(t.textContent=ps==="auto"?"Auto \u2014 "+Fl+" for this device, held for this visit.":"Manual \u2014 "+Fl+". Auto returns to the level picked for this device."),[...document.querySelectorAll("#qrow .opt")].forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.q===ps)))}var fa={approach:60,gate:55,reveal:50},zd=1.1,Y_=5*Math.PI/180;function kd(){return innerWidth/innerHeight<1}function uh(){let i=innerWidth,e=innerHeight,t=i/e;Qt.setSize(i,e,!1),Ei&&(Ei.setSize(i,e),Vi&&Vi.setSize(i,e)),ue.layout&&ue.layout(),typeof W2<"u"&&W2&&W2.resize(i,e),Ct.aspect=t,Ct.fov=t<1?fa.approach:62,Ct.updateProjectionMatrix()}function Z_(i){ps=i,hh(i==="auto"?ar:i)}var st,le,us,rr,ct,ds={},Dl={},Nl={},oh=[],lh=[];async function K_(){st=new Sl(await(await fetch("assets/world_data.json")).json()),us=null;for(let M of st.hidden){let h=new qe(new Rt(2,2,2),new Dt({color:hs.gold,transparent:!0,opacity:.35}));h.position.copy(M.pos),St.add(h),Dl[M.id]=h;let x=ds[M.id];x&&(x.scale.setScalar(.001),x.visible=!1)}for(let M of st.chain){let h=new ts(new Tt().setFromPoints(M.pts),new ei({color:hs.gold,transparent:!0,opacity:0}));h.geometry.setDrawRange(0,0),h.userData.n=M.pts.length,St.add(h),Nl[M.name]=h}oh=[1,2,3,4].map(M=>ds["CORERING"+M]).filter(Boolean),Object.values(Dl).forEach(M=>M.visible=!1),Object.values(Nl).forEach(M=>M.visible=!1),St.traverse(M=>{/^G[1-4]/.test(M.name)&&(M.visible=!1)}),St.traverse(M=>{/^CORERING/i.test(M.name)&&(M.visible=!1)});for(let M of["NEWCORE","COREPORTALS"]){let h=ds[M];h&&(h.visible=!1)}if(us){let M=/^(AXISDECK)$/;for(let h of us.children)M.test(h.name||"")||(h.visible=!1)}{let M=ds.AXISDECK;M&&M.traverse(h=>{h.isMesh&&(h.material=new pn({color:2302758,roughness:.95,metalness:.02,flatShading:!0}))})}let i=Object.fromEntries(st.dims.map(M=>[M.id,M.name]));i.Core="the Core";for(let M of st.gates)M.name="";for(let M of st.sr)M.name="";for(let M of st.dims)M.place="",M.place2="";for(let M of st.sr){let h=st.regionInfo[M.id];!h||!h.ex||(h.ex=String(h.ex).replace(/Dimension\s+(\d)/g,(x,S)=>i["D"+S]||x).replace(/\bD([1-4])\b/g,(x,S)=>i["D"+S]||x).replace(/\s*\(\s*H\d\s*\)/g,"").replace(/\b(?:SR|H|G)\d\b/g,"").replace(/\s{2,}/g," ").trim())}{let M=new pn({color:2302758,roughness:.62,metalness:.08,flatShading:!0,emissive:789262,emissiveIntensity:1});for(let h of["NEWCORE","COREPORTALS"]){let x=ds[h];x&&x.traverse(S=>{S.isMesh&&(S.material=M)})}}{let M=new pn({color:2763309,roughness:.62,metalness:.08,flatShading:!0,emissive:657932,emissiveIntensity:1}),h=new Dt({color:hs.gold}),x=new tn;x.name="COREBUILD";let S=st.C;{let E=new qe(new gi(24,33,348,8,1),M);E.position.set(S.x,S.y+18,S.z),E.rotation.y=Math.PI/8,x.add(E);for(let[G,H]of[[-96,31.4],[12,28.6],[118,26.4]]){let B=new qe(new gi(H,H,.45,8,1),h);B.position.set(S.x,S.y+G,S.z),B.rotation.y=Math.PI/8,x.add(B)}let P=new qe(new gi(21,24,6,8,1),M);P.position.set(S.x,S.y+195,S.z),P.rotation.y=Math.PI/8,x.add(P)}for(let E=0;E<14;E++){let P=E*2.399%(Math.PI*2),G=32-E%4*3.2,H=26+E%5*18,B=S.y-150+E*7%30*9.6,W=new qe(new Rt(.42,H,.42),h);W.position.set(S.x+Math.cos(P)*G,B+H/2,S.z+Math.sin(P)*G),x.add(W)}for(let E of st.dims){let P=st.P_at(E.u),G=new z(P.x-S.x,0,P.z-S.z).normalize(),H=new z(G.x,0,G.z),B=-20,W=360,te=W-B,re=P.y,be=new qe(new gi(4.6,8.2,te,4,1),M);be.quaternion.setFromUnitVectors(new z(0,1,0),H),be.position.set(S.x+G.x*(B+W)/2,re,S.z+G.z*(B+W)/2),be.rotation.z=Math.PI/4,x.add(be);let se=new qe(new Rt(.34,.34,te-6),h);se.position.set(S.x+G.x*(B+W)/2,re+6.4,S.z+G.z*(B+W)/2),se.rotation.y=Math.atan2(G.x,G.z),x.add(se)}St.add(x)}{let M=new pn({color:2763309,roughness:.62,metalness:.08,flatShading:!0,emissive:657932,emissiveIntensity:1}),h=new pn({color:2302758,roughness:.62,metalness:.08,flatShading:!0,emissive:526346,emissiveIntensity:1}),x=new Dt({color:hs.gold}),S=new tn;S.name="GATEBUILD";let E=(H,B,W,te,re,be,se=M,Se=0)=>{let ve=new qe(new Rt(B,W,te),se);return ve.position.set(re,be,Se),H.add(ve),ve},P=(H,B,W,te,re,be)=>{let se=new qe(new gi(B,W,te,4,1),M);return se.position.set(re,be,0),se.rotation.y=Math.PI/4,H.add(se),se},G=(H,B,W,te,re,be)=>{let se=new qe(new Rt(B,W,te),x);se.position.set(re,be,0),H.add(se)};for(let H of st.gates){let B=st.frameAt(H.u),W=B.P.y,te=H.i,re=8,be=W-7,se=W+6,Se=new tn;Se.name="GATE_"+H.id,Se.position.copy(B.P),Se.quaternion.copy(B.q);let ve=Ne=>Ne-B.P.y,Ce=(be+se)/2,He=se-be;if(te===0)for(let Ne of[-1,1])E(Se,11,3,11,Ne*(re+4.6),ve(be-2.5),h),P(Se,3.6,4.8,He+26,Ne*(re+4.6),ve(be+(He+26)/2-1.5)),E(Se,8.8,2.6,8.8,Ne*(re+4.6),ve(se+13.4),h);else if(te===1){for(let dt of[-1,1])E(Se,6.6,He+18,7.8,dt*(re+3.3),ve(Ce+5)),E(Se,9.4,2.8,10.4,dt*(re+3.3),ve(be-2.8),h);let Ne=new qe(new Ur(13.6,3,4,12),M);Ne.position.set(0,ve(Ce)+4.5,0),Se.add(Ne)}else if(te===2){for(let Ne of[-1,1])E(Se,5.4,He+22,8.6,Ne*(re+2.7),ve(Ce+7)),E(Se,8.2,2.6,11.2,Ne*(re+2.7),ve(be-2.6),h);E(Se,2*re+16,5.4,10.2,0,ve(se+12.4)),E(Se,2*re+11,3.2,8.8,0,ve(se+16.8),h),E(Se,2*re+6,2.2,7.6,0,ve(se+19.6))}else{for(let Ne of[-1,1])E(Se,10.4,He+36,10.4,Ne*(re+5.2),ve(Ce+14)),E(Se,13.4,3,13.4,Ne*(re+5.2),ve(be-3),h),E(Se,11.8,2.6,11.8,Ne*(re+5.2),ve(se+32),h);E(Se,2*(re+5.2)+6,7.2,7.8,0,ve(se+21)),E(Se,2*(re+5.2)+2,2.4,6.6,0,ve(se+25.8),h)}G(Se,2*re-2,.5,.5,0,ve(be+.3));for(let Ne of[-1,1])G(Se,.3,He+6,.3,Ne*(re+1.2),ve(Ce+3));let nt=re*.96,Ee=new Rt(nt,He-.6,1.7);Ee.translate(-nt/2,0,0);let _t=Ne=>{let dt=new tn;dt.position.set(Ne*re,ve(Ce),.8),dt.add(new qe(Ee,M));let Pt=new qe(new Rt(.26,He-1.6,.26),x);return Pt.position.set(-nt+.3,0,.95),dt.add(Pt),Ne<0&&(dt.scale.x=-1),Se.add(dt),dt};lh.push({u:H.u,L:_t(-1),R:_t(1)}),S.add(Se)}St.add(S)}{let M=st.frameAt(0),h=M.P.clone(),x=M.T.clone().setY(0).normalize(),S=new z().crossVectors(new z(0,1,0),x).normalize(),E=Math.atan2(x.x,x.z),P=new pn({color:2302758,roughness:.62,metalness:.08,flatShading:!0,emissive:592139,emissiveIntensity:1}),G=new pn({color:2302758,roughness:.62,metalness:.08,flatShading:!0,emissive:526346,emissiveIntensity:1}),H=new Dt({color:hs.gold}),B=new Dt({color:13214247,transparent:!0,opacity:.22,depthWrite:!1}),W=new tn;W.name="ENTRY",W.visible=!1;let te=(re,be,se,Se,ve)=>{let Ce=new qe(re,be);return Ce.position.copy(h).addScaledVector(x,se).addScaledVector(S,Se),Ce.position.y=h.y+ve,Ce.rotation.y=E,W.add(Ce),Ce};for(let re of[-1,1]){te(new Rt(10,15,240),P,60,re*24,-.5);let be=te(new Rt(1,1,240),P,60,re*19.5,6.6);be.rotation.z=Math.PI/4,te(new Rt(3.4,2.8,210),G,60,re*12.5,-6.6);let se=te(new Rt(1.1,1.1,210),P,60,re*11.1,-5.4);se.rotation.z=Math.PI/4;for(let Se=0;Se<4;Se++){let ve=10+Se%3*5;te(new Rt(.28,ve,.28),H,-6+Se*46,re*18.95,-7.4+ve/2)}}for(let re of[-1,1]){te(new Rt(26,24,10),P,178,re*14.5,4);let be=te(new Rt(1.6,1.6,10),G,178,re*1.5,15.4);be.rotation.z=Math.PI/4}te(new Rt(.8,23,.6),H,172.6,0,3.5),te(new Rt(3.4,22,.25),B,172.4,0,3.5),te(new Rt(.3,.12,250),H,60,0,-7.9),St.add(W)}{let M=new pn({color:3026481,roughness:.5,metalness:.26}),h=new pn({color:328967,roughness:.2,metalness:1,envMapIntensity:1.15,side:Sn});ct=new tn,ct.name="SPACE";let x=2600,S=160,E=24e3,P=260,G=300,H=Math.PI*2,B=(Xe,Ft)=>260*Math.exp(-(((Xe+320)/1500)**2+((Ft-330)/900)**2)),W=(Xe,Ft,zt)=>150*Math.sin(Xe*.0024+zt*.0015)+72*Math.sin(Xe*.0052-zt*.0034+1.7)+30*Math.sin(Ft*.0072+Xe*.0031-.6)+14*Math.sin(zt*.0091-Xe*.0062+2.4)-B(Xe,Ft),te=[],re=[],be=[];for(let Xe=0;Xe<=P;Xe++){let Ft=H*Xe/P,zt=Math.cos(Ft),Mn=Math.sin(Ft);for(let Hl=0;Hl<=G;Hl++){let gh=E*(Hl/G-.5),_h=-6+x*(1-zt),xh=S-x*Mn,vh=W(gh,_h,xh);te.push(gh,_h+zt*vh,xh+Mn*vh),re.push(0,zt,Mn)}}for(let Xe=0;Xe<P;Xe++)for(let Ft=0;Ft<G;Ft++){let zt=Xe*(G+1)+Ft,Mn=zt+G+1;be.push(zt,zt+1,Mn,zt+1,Mn+1,Mn)}let se=new Tt;se.setAttribute("position",new vt(te,3)),se.setIndex(be),se.computeVertexNormals(),se.computeBoundingSphere();let Se=new qe(se,h);ct.add(Se),ct.userData.cove=Se;let ve=document.createElement("canvas");ve.width=2048,ve.height=512;let Ce=ve.getContext("2d");Ce.fillStyle="#000",Ce.fillRect(0,0,2048,512),Ce.fillStyle="#fff",Ce.textAlign="center",Ce.textBaseline="middle",Ce.font='700 196px "Helvetica Neue", Arial, sans-serif';try{Ce.letterSpacing="20px"}catch{}Ce.fillText("MOHAMED FAYEZ",1024,262);let He=new xn(ve),nt=document.createElement("canvas");nt.width=2048,nt.height=512;let Ee=nt.getContext("2d");Ee.fillStyle="#000",Ee.fillRect(0,0,2048,512),Ee.fillStyle="#fff",Ee.textAlign="center",Ee.textBaseline="middle",Ee.font='700 196px "Helvetica Neue", Arial, sans-serif';try{Ee.letterSpacing="20px"}catch{}try{Ee.filter="blur(22px)"}catch{}Ee.fillText("MOHAMED FAYEZ",1024,262),Ee.fillText("MOHAMED FAYEZ",1024,262);let _t=new xn(nt);_t.anisotropy=2,_t.minFilter=sn,He.anisotropy=4,He.minFilter=sn;let Ne=24,dt=32,Pt=Math.PI*25.3/180,oi=Math.PI*33.5/180,En=1450,gn=[],lt=[],Xt=[],Tn=362,At=-1400;for(let Xe=0;Xe<=Ne;Xe++)for(let Ft=0;Ft<=dt;Ft++){let zt=En*(Ft/dt-.5),Mn=Tn*(Xe/Ne-.5);gn.push(zt,Mn,W(zt,Mn+330,At)*.32),lt.push(Ft/dt,Xe/Ne)}for(let Xe=0;Xe<Ne;Xe++)for(let Ft=0;Ft<dt;Ft++){let zt=Xe*(dt+1)+Ft,Mn=zt+dt+1;Xt.push(zt,zt+1,Mn,zt+1,Mn+1,Mn)}let Et=new Tt;Et.setAttribute("position",new vt(gn,3)),Et.setAttribute("uv",new vt(lt,2)),Et.setIndex(Xt),Et.computeVertexNormals(),Et.computeBoundingBox();let yn=new z;Et.boundingBox.getCenter(yn),Et.translate(-yn.x,-yn.y,-yn.z);let ur=new Dt({color:16777215,transparent:!0,opacity:0,alphaMap:He,alphaTest:.42,toneMapped:!1,depthWrite:!1,depthTest:!1,side:Sn,fog:!1}),fh=new Dt({color:15919832,transparent:!0,opacity:0,alphaMap:_t,blending:rn,depthWrite:!1,depthTest:!1,toneMapped:!1,fog:!1,side:Sn}),gs=new qe(Et,fh);gs.renderOrder=2,gs.frustumCulled=!1,gs.position.set(-320,330,At),ct.add(gs),ct.userData.glowBand=gs,ur.color.setRGB(1.15,1.12,1.05),fh.color.setRGB(1.1,1.05,.95);let _s=new qe(Et,ur);_s.position.set(-320,330,At),_s.rotation.y=-.17,gs.rotation.y=-.17,_s.renderOrder=3,_s.frustumCulled=!1,ct.add(_s),ct.userData.nameBand=_s,ct.userData.nameBase=Float32Array.from(gn),ct.userData.nameScatter=new Float32Array(gn.length);for(let Xe=0;Xe<gn.length;Xe+=3)ct.userData.nameScatter[Xe]=Math.sin(Xe*12.9898)*43758.5453%1*26,ct.userData.nameScatter[Xe+1]=Math.sin(Xe*78.233)*43758.5453%1*26,ct.userData.nameScatter[Xe+2]=Math.sin(Xe*39.425)*43758.5453%1*26;let ma=new qe(new Gt(16e3,12e3),h);ma.rotation.x=-Math.PI/2,ma.position.set(0,-6,S-6e3),ct.add(ma),ct.userData.flat=ma;let ph=Xe=>{let Ft=new tn,zt=new qe(new Rt(260,1500,5200),M);return zt.position.set(Xe*130,744,-1600),Ft.add(zt),ct.add(Ft),Ft};ct.userData.left=ph(-1),ct.userData.right=ph(1);let xs=new ii(14998731,1.6);xs.position.set(-620,1600,420),xs.target.position.set(0,0,-400),ct.add(xs),ct.add(xs.target);let dr=new ii(14998731,2.6);dr.position.set(-1150,900,900),dr.target.position.set(0,0,-400),ct.add(dr),ct.add(dr.target),ct.userData.kick=dr;let ga=new is(3025961,5200,2600,2);ga.position.set(120,180,260),ct.add(ga);let mh=new Xs(2829102,2302758,18);St.add(mh),ct.userData.gap=xs,ct.userData.gap2=ga,ct.userData.moods=[{open:1450,rise:1,col:13214247,li:12,lx:-620,ly:1600,lz:420,tilt:.03},{open:900,rise:.78,col:15258536,li:9.5,lx:-430,ly:1250,lz:300,tilt:.056},{open:1650,rise:1.12,col:9202223,li:14,lx:-820,ly:1500,lz:520,tilt:-.028},{open:1900,rise:1.28,col:15919832,li:11,lx:-560,ly:1750,lz:620,tilt:.066}],St.add(ct);for(let Xe of[...St.children])Xe===ct||Xe===Gi||Xe===rr||Xe.isLight||Xe.isAmbientLight||(Xe.visible=!1);for(let Xe of[ms,dh,lr,pa])Xe&&(Xe.intensity=0);St.traverse(Xe=>{Xe.isLight&&Xe!==xs&&Xe!==ga&&Xe!==mh&&(Xe.intensity=0),Xe.isMesh&&!ct.getObjectById(Xe.id)&&Xe!==Gi&&!Xe.isPoints&&(Xe.visible=!1)}),us&&(us.visible=!1),ct.userData.camPos=new z(0,380,140),ct.userData.camLook=new z(-171,346,-839)}{let M=new qe(new Gt(2e5,2e5),new Dt({color:1183755,fog:!0}));M.rotation.x=-Math.PI/2,M.position.y=-6,M.renderOrder=-1,M.visible=!1,St.add(M);let h=new Gr(2e4,200,2763309,1710620);h.position.y=-5.85,h.material.transparent=!0,h.material.opacity=.35,h.material.fog=!0,h.visible=!1,St.add(h);let x=[];for(let E=0;E<=240;E++){let P=st.journeyPose(E/240).pos;x.push(new z(P.x,-5.7,P.z))}let S=new ts(new Tt().setFromPoints(x),new ei({color:hs.gold,transparent:!0,opacity:.85,fog:!0}));S.visible=!1,St.add(S)}{let h=new Float32Array(2040);for(let E=0;E<680;E++){let P=3600+Math.random()*900,G=Math.random()*Math.PI*2,H=Math.acos(1-Math.random()*1.05);h[E*3]=Math.sin(H)*Math.cos(G)*P,h[E*3+1]=Math.cos(H)*P+120,h[E*3+2]=Math.sin(H)*Math.sin(G)*P}let x=new Tt;x.setAttribute("position",new Lt(h,3));let S=new Di({color:hs.ivory,size:1.4,sizeAttenuation:!1,transparent:!0,opacity:.12,fog:!1,depthWrite:!1});rr=new ti(x,S),rr.visible=!1,St.add(rr)}window.__pb_extras=M=>{Object.values(Dl).forEach(h=>h.visible=!1),Object.values(Nl).forEach(h=>h.visible=!1),us&&us.traverse(h=>{h.isPoints&&(h.visible=M>1)})};let e=mt("#zone"),t=mt("#live"),n=mt("#prompt"),s={classList:{toggle(){},add(){},remove(){},contains(){return!1}},addEventListener(){}},r=null,a=!1,o=new z(0,1,0),l=!1,c="en",u=null,p=null,d=[293.66,311.13,349.23,392,440,466.16,523.25,587.33],f=[146.83,174.61,220,293.66,311.13],v=[116.54,146.83,174.61,233.08,311.13],b=300,g=4;function m(M,h,x,S,E){let P=[],G=M.createGain();G.gain.setValueAtTime(0,h),G.gain.linearRampToValueAtTime(1,h+g),G.gain.setValueAtTime(1,h+x-g),G.gain.linearRampToValueAtTime(0,h+x),G.connect(S);{let H=M.createBiquadFilter();H.type="lowpass",H.Q.value=.7;let B=M.createGain();B.gain.value=.3,H.connect(B),B.connect(G);for(let W=0;W<48;W++)H.frequency.setValueAtTime(120+W%2*70,h+W*10);for(let[W,te]of[[36.71,.9],[73.42,.55]]){let re=M.createOscillator(),be=M.createGain();re.type="sine",re.frequency.value=W,be.gain.value=te,re.connect(be),be.connect(H),re.start(h),re.stop(h+x),P.push(re)}}{let H=M.createBiquadFilter();H.type="lowpass",H.Q.value=.6;let B=M.createGain();B.gain.value=.5,H.connect(B),B.connect(G),B.connect(E);for(let se=0;se*30<x;se++)H.frequency.setValueAtTime(300,h+se*30),H.frequency.linearRampToValueAtTime(900,h+se*30+30);let W=[M.createGain(),M.createGain()];W.forEach(se=>{se.gain.value=0,se.connect(H)});let te=[[],[]];for(let se=0;se<2;se++)for(let Se=0;Se<5;Se++){let ve=M.createOscillator(),Ce=M.createGain();ve.type=Se%2?"triangle":"sine",ve.frequency.value=(se?v:f)[Se],ve.detune.value=[-5,4,-3,5,-2][Se],Ce.gain.value=[.42,.32,.28,.18,.12][Se],ve.connect(Ce),Ce.connect(W[se]),ve.start(h),ve.stop(h+x),te[se].push(ve)}let re=16,be=Math.ceil(x/re)+1;W[0].gain.setValueAtTime(0,h),W[0].gain.linearRampToValueAtTime(1,h+g);for(let se=1;se<be;se++){let Se=h+se*re,ve=se%2,Ce=1-ve;for(let He=0;He<5;He++)te[ve][He].frequency.setValueAtTime((ve?v:f)[He],Math.max(h,Se-g));W[ve].gain.setValueAtTime(0,Math.max(h,Se-g)),W[ve].gain.linearRampToValueAtTime(1,Se),W[Ce].gain.setValueAtTime(1,Math.max(h,Se-g)),W[Ce].gain.linearRampToValueAtTime(0,Se)}}{let H=h+6,B=0;for(;H<h+x-2;){let W=d[B*5%d.length],te=M.createOscillator(),re=M.createGain();te.type="sine",te.frequency.value=W,re.gain.setValueAtTime(0,H),re.gain.linearRampToValueAtTime(.1,H+.03),re.gain.exponentialRampToValueAtTime(6e-4,H+1.2),te.connect(re),re.connect(G),re.connect(E),te.start(H),te.stop(H+1.4),H+=8+B*43%7,B++}}for(let H=h+20;H<h+x-4;H+=40){let B=M.createOscillator(),W=M.createGain();B.type="sine",B.frequency.setValueAtTime(45,H),B.frequency.exponentialRampToValueAtTime(28,H+2),W.gain.setValueAtTime(0,H),W.gain.linearRampToValueAtTime(.22,H+.06),W.gain.exponentialRampToValueAtTime(.001,H+5),B.connect(W),W.connect(G),W.connect(E),B.start(H),B.stop(H+5.2)}{let H=M.createBiquadFilter();H.type="bandpass",H.Q.value=1.1;let B=M.createGain();B.gain.value=.05,H.connect(B),B.connect(G);for(let be=0;be*18<x;be++)H.frequency.setValueAtTime(420,h+be*18),H.frequency.linearRampToValueAtTime(1150,h+be*18+18);let W=Math.floor(M.sampleRate*6),te=M.createBuffer(2,W,M.sampleRate);for(let be=0;be<2;be++){let se=te.getChannelData(be);for(let Se=0;Se<W;Se++)se[Se]=Math.random()*2-1}let re=M.createBufferSource();re.buffer=te,re.loop=!0,re.connect(H),re.start(h),re.stop(h+x),P.push(re)}return P}function T(M,h){let x=M.createGain();x.gain.setValueAtTime(0,0),x.gain.linearRampToValueAtTime(.058,8),x.connect(M.destination);let S=Math.floor(M.sampleRate*6),E=M.createBuffer(2,S,M.sampleRate);for(let B=0;B<2;B++){let W=E.getChannelData(B);for(let te=0;te<S;te++)W[te]=(Math.random()*2-1)*Math.pow(1-te/S,2.2)}let P=M.createConvolver();P.buffer=E;let G=M.createGain();G.gain.value=.8,P.connect(G),G.connect(x);let H=[];for(let B=0;B<h;B+=b-g)H.push(...m(M,B,b,x,P));return{c:M,out:x,conv:P,stops:H}}let D=null,R=null,N=()=>Math.pow((R?+R.value:60)/100,2)*.7;function L(){try{if(!u){let M=window.AudioContext||window.webkitAudioContext;if(!M)return;let h=new M;u=h,D=h.createGain(),D.gain.value=0,D.connect(h.destination);let x=h.createBiquadFilter();x.type="lowpass",x.frequency.value=520,x.connect(D),[[55,.5],[82.41,.28],[110.4,.16],[164.8,.06]].forEach(([P,G],H)=>{let B=h.createOscillator();B.type="sine",B.frequency.value=P,B.detune.value=(H-1.5)*5;let W=h.createGain();W.gain.value=G,B.connect(W),W.connect(x),B.start();let te=h.createOscillator(),re=h.createGain();te.frequency.value=.04+H*.017,re.gain.value=G*.5,te.connect(re),re.connect(W.gain),te.start()});let S=h.createOscillator(),E=h.createGain();S.frequency.value=.05,E.gain.value=160,S.connect(E),E.connect(x.frequency),S.start(),document.addEventListener("visibilitychange",()=>{u&&(document.hidden?u.suspend():l&&u.resume())})}u.state==="suspended"&&u.resume(),p=!0,D.gain.setTargetAtTime(N(),u.currentTime,.4)}catch{p=null}}function y(){try{if(!u||!D)return;p=null,D.gain.setTargetAtTime(0,u.currentTime,.4)}catch{}}let A=M=>String(M??"").replace(/\b(G\d|SR\d|H\d)\s*·\s*/g,"").replace(/\s*·\s*·\s*/g," \xB7 ").replace(/\(\s*(?:provisional|greybox|wip|test|preview)\s*\)\s*·?\s*/gi,"").replace(/\b(?:provisional|greybox|wip)\b\s*·?\s*/gi,"").replace(/\s*·\s*\(\s*\)/g,"").replace(/\bgateway of\s+/gi,"").replace(/\(\s*D\d\s*,\s*/g,"(").replace(/\s*·\s*\(/g," (").replace(/\s{2,}/g," ").replace(/^\s*·\s*|\s*·\s*$/g,"").trim(),V={msg(M,h=3e3){let x=A(M);if(!x||/is close|landmark|region of/i.test(x)||/edge of (the universe|this region)|end of the main axis|free exploration|final revelation/i.test(x))return;t.textContent=x;let S=mt("#msg");S&&(S.textContent=x,S.classList.add("on"),clearTimeout(this._h),h&&(this._h=setTimeout(()=>S.classList.remove("on"),h)))},prompt(M){n.classList.remove("on")},visible(M,h){if(M==="skip"){s.classList.toggle("on",!!h);return}let x=document.getElementById(M);x&&x.classList.toggle("on",!!h)},ctrl(){},zone(M){let h=/between dimensions|^approach$/i.test(A(M))?"":A(M);e.textContent=r||""},progress(){},gate(M){let h=ds[M.id+"i"];if(!h)return;let x=(M.u-le.S.u)*st.L,S=M.state==="done"||x<60&&x>-15?1:0,E=performance.now(),P=M._t?Math.min(.12,(E-M._t)/1e3):.016;M._t=E,M.vo=(M.vo||0)+(S-(M.vo||0))*Math.min(1,P/.32),S===1&&!M._rung&&M.vo>.5&&(M._rung=1),S===0&&M.vo<.1&&(M._rung=0);let G=M.vo*M.vo*(3-2*M.vo),H=st.frameAt(M.u);h.position.copy(new z(0,46*G,0).applyQuaternion(H.q))},hidden(M){let h=Dl[M.id];if(!h)return;h.material.opacity=.35,h.visible=M.state!==2;let x=ds[M.id];x&&M.state===2&&(x.visible=!0,x.scale.setScalar(Math.max(.001,M.t)))},rings(){},chain(M){for(let[h,x]of Object.entries(M)){let S=Nl[h];S&&(S.geometry.setDrawRange(0,Math.floor(S.userData.n*x.frac)),S.material.opacity=x.opacity)}},action(M,h){M==="wayfinder"&&(mt("#wfp").classList.toggle("on",h),h&&window.__renderUni&&window.__renderUni()),M==="metrics"&&(a=h,mt("#metrics").classList.toggle("on",h)),M==="toggle"&&h==="KeyG"&&(ch.visible=!ch.visible)},metrics(){}};le=new Pl(st,V,{isTouch:Ul,cam:Ct}),le.S.ctrlUntil=0,le.S.ctrlPinned=!1;let O=M=>M<0?0:M>1?1:M,k=M=>st.journeyPose(O(M)),Y=M=>{let h=0,x=1e18;for(let S=0;S<=400;S++){let E=S/400,P=k(E).pos.distanceTo(M);P<x&&(x=P,h=E)}return h},X={on:!1,u0:0,u1:0,t:0,dur:1,then:null};function U(M,h,x){let S=le.S;if(S.mode==="reveal")return;let E=O(S.mode==="journey"?S.u:S.saved?S.saved.u:S.u),P=()=>{S.mode="journey",S.u=E,S.speed=0,S.pend=0,S.fv=0,S.kv=0,S.ex.region=null,X.on=!0,X.u0=E,X.u1=O(M),X.t=0,X.dur=Math.min(3,Math.max(.75,Math.abs(X.u1-E)*st.L/300)),X.then=h||null,s&&s.classList.add("on"),x&&le.setMsg(x,2200)};if(S.mode==="journey")P();else{let G=k(E);le.flyTo(G.pos.clone(),G.q.clone(),.85,"",P)}}function j(){if(!X.on)return!1;X.on=!1,le.S.u=X.u1;let M=X.then;return X.then=null,s&&s.classList.remove("on"),M&&M(),!0}let ne=le.update.bind(le),K=!1;le.update=M=>{if(le.S.mode==="reveal"){if(!K){K=!0,t&&(t.textContent="");let h=document.getElementById("msg");h&&h.classList.remove("on")}}else K=!1;if(X.on){X.t+=M;let h=Math.min(1,X.t/X.dur),x=h*h*(3-2*h);if(le.S.u=X.u0+(X.u1-X.u0)*x,h>=1){X.on=!1,s&&s.classList.remove("on");let S=X.then;X.then=null,S&&S()}}ne(M)};{let M=le.flyToDim.bind(le),h=le.flyToGate.bind(le),x=le.enterRegion.bind(le),S=le.flyToCore.bind(le);le.flyToDim=E=>{let P=st.dims[E]||st.dims.find(G=>G.id===E);if(!P)return M(E);le.busyReveal()||U(P.u,()=>le.setMsg(P.name,2600))},le.flyToGate=E=>{let P=st.gates[E]||st.gates.find(G=>G.id===E);if(!P)return h(E);le.busyReveal()||U(P.u,()=>le.setMsg(P.id+" \xB7 "+(st.gateDim[P.id]||""),2400))},le.enterRegion=E=>{let P=st.sr.find(G=>G.id===E);if(!P||le.S.mode==="explore")return x(E);U(Y(P.entry),()=>x(E))},le.flyToCore=()=>{le.busyReveal()||U(.93,()=>S())},le.returnToAxis=()=>{let E=le.S;if(le.busyReveal()||E.mode==="journey")return;let P=E.saved?E.saved.u:0;U(P,()=>{E.mode="journey",E.u=P,E.speed=0,E.pend=0,E.fv=0,E.ex.region=null,E.saved=null,le.setMsg("Back on the main axis.",2200)})}}mt("#wfx").onclick=()=>{le.toggleWf(),window.__paintBar&&window.__paintBar()};{let M=mt("#wfAuto"),h=mt("#wfLang");if(M){let x=!1;try{x=localStorage.getItem("pb_auto")==="1"}catch{}x&&!le.S.auto&&le.toggleAuto();let S=()=>{M.setAttribute("aria-pressed",String(!!le.S.auto)),M.classList.toggle("on",!!le.S.auto)};M.addEventListener("click",()=>{le.toggleAuto();try{localStorage.setItem("pb_auto",le.S.auto?"1":"0")}catch{}S()}),S(),setInterval(S,400);{let E=-9,P=performance.now();setInterval(()=>{let G=window.__pbSec;if(!G||!le.S.auto||ue.phase!=="done")return;let H=G.current(),B=performance.now();if(H!==E){E=H,P=B;return}if(!(B-P<6e3))if(H<yt.length-1)G.goSec(H+1);else{le.toggleAuto();try{localStorage.setItem("pb_auto","0")}catch{}S()}},500)}}if(h){try{c=localStorage.getItem("pb_lang")||"en"}catch{}let x=()=>{document.documentElement.lang=c==="ar"?"ar":"en",document.documentElement.dir=c==="ar"?"rtl":"ltr",h.textContent=c==="ar"?"English":"\u0627\u0644\u0639\u0631\u0628\u064A\u0629",h.setAttribute("aria-pressed",String(c==="ar")),window.__w2set&&window.__w2set(c==="ar"),window.__renderUni&&window.__renderUni();let S=document.getElementById("gl");S&&(S.style.transform="");let E=document.getElementById("tagline");if(E){let P=document.documentElement.dataset;E.textContent=c==="ar"?P.taglineAr||"":P.tagline||""}for(let P of document.querySelectorAll("[data-ar]"))P.dataset.en||(P.dataset.en=P.textContent),P.textContent=c==="ar"?P.dataset.ar:P.dataset.en};h.addEventListener("click",()=>{c=c==="ar"?"en":"ar";try{localStorage.setItem("pb_lang",c)}catch{}x(),cn>=0&&Zi(cn),ot()}),x()}document.addEventListener("pointerdown",x=>{if(!le.S.wf)return;let S=mt("#wfp"),E=mt("#gear");S&&!S.contains(x.target)&&x.target!==E&&!E.contains(x.target)&&le.toggleWf()})}{let M=mt("#bWf"),h=mt("#bM"),x=()=>{if(M){let S=!!le.S.wf;M.classList.toggle("on",S),M.setAttribute("aria-pressed",String(S))}h&&(h.classList.toggle("on",a),h.setAttribute("aria-pressed",String(a)))};M&&M.addEventListener("click",()=>{le.toggleWf(),x()}),h&&h.addEventListener("click",()=>{a=!a,mt("#metrics").classList.toggle("on",a),x()}),window.__paintBar=x,x()}{let M=mt("#wfp");M.addEventListener("wheel",h=>h.stopPropagation(),{passive:!0}),M.addEventListener("pointerdown",h=>h.stopPropagation())}let _e=[],ee=0,ce=0,me=0;function Be(){let M=Qt.info.render,h=Ct.position.distanceTo(st.C),x=mt("#metrics");x&&(x.textContent=`fps ${ee.toFixed(0)}  frame ${ce.toFixed(1)}ms  dpr ${Qt.getPixelRatio()}
calls ${M.calls}  tris ${(M.triangles/1e3).toFixed(0)}k  lines ${(M.lines/1e3).toFixed(0)}k
u ${le.S.u.toFixed(3)}  speed ${le.S.speed.toFixed(0)} m/s  mode ${le.S.mode}
core dist ${h.toFixed(0)} m  alt ${Ct.position.y.toFixed(0)} m
elapsed ${le.S.elapsed.toFixed(0)}s  gates ${st.gates.map(S=>S.state[0]).join("")}  hid ${le.S.discovered.size}/3
(software renderers: fps is not a device measurement)`)}let Je=matchMedia("(prefers-reduced-motion: reduce)"),ae=!1,we=()=>ae||Je.matches,Ue=le.flyTo.bind(le);le.flyTo=(M,h,x,S,E)=>Ue(M,h,we()?.05:x,S,E);let ke=le.beginReveal.bind(le);le.beginReveal=()=>{le.S.revealed=!0};let Pe=!1,Ve=()=>{Pe=!0,l&&!p&&L()};addEventListener("wheel",M=>{M.preventDefault(),!M.ctrlKey&&(Ve(),le.onWheel(M.deltaY,M.deltaMode,performance.now(),innerHeight))},{passive:!1}),addEventListener("keydown",M=>{if(M.code==="Tab"){let h=document.activeElement;if(h&&h!==document.body&&h.tagName!=="CANVAS")return;M.preventDefault(),queueMicrotask(()=>{let S=le.S.wf?mt("#wfx"):null;S?S.focus():document.body.focus()})}if(M.code==="Escape"){if(le.S.wf){le.toggleWf(),window.__paintBar&&window.__paintBar(),document.body.focus(),M.preventDefault();return}if(le.S.mode==="reveal"&&!le.S.reveal.done){le.skipReveal(),M.preventDefault();return}if(mt("#panel").classList.contains("on")){Yt(),M.preventDefault();return}}if(le.onKey(M.code,!0,M.repeat,{key:M.key,shiftKey:M.shiftKey}),["Space","ArrowDown","ArrowUp","ArrowLeft","ArrowRight","PageDown","PageUp"].includes(M.code)){if(document.activeElement&&document.activeElement.tagName==="BUTTON"&&M.code==="Space")return;M.preventDefault()}Ve()}),addEventListener("keyup",M=>le.onKey(M.code,!1)),addEventListener("blur",()=>le.onBlur());let pt=new Map,Ge=!1,tt=0,at=()=>{let M=0;for(let h of pt.values())M+=h.y;return M/(pt.size||1)};fs.addEventListener("pointerdown",M=>{try{fs.setPointerCapture(M.pointerId)}catch{}if(Ve(),pt.set(M.pointerId,{y:M.clientY}),pt.size===2){Ge=!0,tt=at(),le.onPointerUp(M,performance.now()),le.S.lk.dragging=!1,le.S.lk.hx=0,le.S.lk.hy=0;return}Ge||le.onPointerDown(M,performance.now())}),fs.addEventListener("pointermove",M=>{if(pt.has(M.pointerId)&&(pt.get(M.pointerId).y=M.clientY),Ge){if(pt.size<2)return;let h=at(),x=h-tt;if(tt=h,x){let S=le.S.lk,E=15*Math.PI/180,P=12*Math.PI/180;S.dy=Math.max(-P,Math.min(E,S.dy-x*.005)),S.dragging=!0}return}le.onPointerMove(M,performance.now(),innerWidth,innerHeight)});let je=M=>{pt.delete(M.pointerId),pt.size<2&&(Ge&&(Ge=!1,le.S.lk.dragging=!1,le.S.lk.dy=0),Ge=!1),le.onPointerUp(M,performance.now())};fs.addEventListener("pointerup",je),fs.addEventListener("pointercancel",je),fs.addEventListener("pointerleave",()=>{le.ptr.drag||(le.S.lk.hx=0,le.S.lk.hy=0)}),n.addEventListener("click",M=>{M.stopPropagation(),le.S.promptFn&&le.S.promptFn()}),s.addEventListener("click",()=>{j()||le.skipReveal()});let gt=mt("#sndbtn"),ot=()=>{if(!gt)return;let M=gt.querySelector(".lbl"),h=l?"Sound on":"Sound off",x=l?"\u0627\u0644\u0635\u0648\u062A \u0645\u0641\u062A\u0648\u062D":"\u0627\u0644\u0635\u0648\u062A \u0645\u0642\u0641\u0648\u0644";M&&(M.textContent=c==="ar"?x:h,M.dataset.ar=x,M.dataset.en=h),gt.setAttribute("aria-label",c==="ar"?x:h),gt.setAttribute("aria-pressed",String(l));let S=mt("#vol");S&&(S.style.display=l?"block":"none")};gt&&gt.addEventListener("click",()=>{l=!l,ot(),l?L():y()}),R=mt("#vol"),R&&R.addEventListener("input",()=>{u&&l&&D.gain.setTargetAtTime(N(),u.currentTime,.1)}),ot();let wt=mt("#gear"),bt=mt("#wfp");bt.addEventListener("focusin",M=>{try{M.target.scrollIntoView({block:"nearest"})}catch{}});let an=[...document.querySelectorAll(".accrow")],Ut=()=>an.forEach(M=>{M.classList.remove("open");let h=M.querySelector(".acch");h&&h.setAttribute("aria-expanded","false")});an.forEach(M=>{let h=M.querySelector(".acch");!h||M.classList.contains("accrow-btn")||h.addEventListener("click",x=>{x.stopPropagation();let S=M.classList.contains("open");Ut(),S||(M.classList.add("open"),h.setAttribute("aria-expanded","true"),M.dataset.k==="map"&&window.__renderUni&&window.__renderUni())})});let Vt=()=>{wt.setAttribute("aria-expanded",String(!!le.S.wf)),document.body.classList.toggle("panel-open",!!le.S.wf)},ln=()=>{Ut(),le.S.wf||le.toggleWf(),Vt()},Yt=()=>{le.S.wf&&le.toggleWf(),Vt()};wt.addEventListener("click",()=>bt.classList.contains("on")?Yt():ln()),setInterval(Vt,300);let C=mt("#cpage"),Ie=mt("#cpOpen"),pe=mt("#cpx"),de=mt("#cpf"),oe=mt("#cpstatus"),Re=()=>{Ut(),Yt(),C.classList.add("on"),Ie.setAttribute("aria-expanded","true");let M=de.querySelector("input");M&&setTimeout(()=>{try{M.focus({preventScroll:!0})}catch{}},80)},Ae=()=>{C.classList.remove("on"),Ie.setAttribute("aria-expanded","false")};Ie.addEventListener("click",M=>{M.stopPropagation(),Ut(),Yt(),window.__pbSec&&window.__pbSec.goSec(yt.length-1)}),["wheel","touchmove","touchstart","pointerdown"].forEach(M=>C.addEventListener(M,h=>h.stopPropagation(),{passive:!0})),C.addEventListener("focusin",()=>document.documentElement.classList.add("cpTyping")),C.addEventListener("focusout",()=>document.documentElement.classList.remove("cpTyping")),C.addEventListener("focusin",M=>{try{M.target.scrollIntoView({block:"center"})}catch{}}),pe.addEventListener("click",Ae),addEventListener("keydown",M=>{M.key==="Escape"&&C.classList.contains("on")&&!C.classList.contains("embed")&&Ae()}),de.addEventListener("submit",async M=>{M.preventDefault();let h=[...de.querySelectorAll("[required]")].filter(x=>!x.value.trim()||x.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.value));if(h.length){oe.className="",oe.textContent=h[0].type==="email"?"Enter a valid email address.":"Please fill the required fields.",h[0].focus();return}if(de.message.value.trim().length<10){oe.className="",oe.textContent="A little more detail, please (10+ characters).",de.message.focus();return}oe.className="",oe.textContent="Sending\u2026";try{let x=await fetch(de.action,{method:"POST",body:new FormData(de),headers:{Accept:"application/json"}});if(!x.ok)throw new Error("http "+x.status);oe.className="ok",oe.textContent=c==="ar"?"\u062A\u0645 \u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629. \u0633\u0623\u0631\u062F \u0639\u0644\u0649 \u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0630\u064A \u0643\u062A\u0628\u062A\u0647.":"Message sent. I'll reply to the email you gave.",de.reset()}catch{oe.className="",oe.textContent="That did not go through. Try again, or write to mohamed@mofayez.com."}});let Le=new dn().setFromAxisAngle(new z(1,0,0),Y_),w=new z,_=0;function F(M){let h=le.S;if(h.mode==="journey"&&(Ct.position.y+=zd,Ct.quaternion.multiply(Le),!h.started)){_+=M;let E=Math.min(1,_/3),P=1-Math.pow(1-E,3);E<1&&Ct.position.addScaledVector(w.set(0,0,-1).applyQuaternion(Ct.quaternion),10*P)}let x=1e9;for(let E of st.gates)x=Math.min(x,Math.abs(E.u-h.u)*st.L);let S=h.mode==="reveal"?fa.reveal:x<140?fa.gate:fa.approach;he(S)}let ie=12,$=52;function he(M){let h=1-Vn(0,.06,le.S.u),x=M-ie*h;kd()||(x=x+($-x)*Vn(.94,1,le.S.u)),Math.abs(Ct.fov-x)>.01&&(Ct.fov=x,Ct.updateProjectionMatrix())}let xe=0,Q=[];addEventListener("resize",uh),uh();let J=new We,fe=new We;function I(M,h){if(!ct)return;let x=ct.userData,S=x.moods,E=Math.min(3,Math.max(0,M*4-1e-4)),P=Math.floor(E),G=Math.min(3,P+1),H=E-P,B=S[P],W=S[G],te=(He,nt)=>He+(nt-He)*H,re=te(B.open,W.open),be=te(B.rise,W.rise),se=te(B.tilt,W.tilt),Se=x.left,ve=x.right;Se.position.x=-re,ve.position.x=re*2.4,Se.position.z=ve.position.z=-M*300,Se.rotation.y=se,ve.rotation.y=-se,x.cove.scale.set(1,be,be);let Ce=x.gap;Ce.position.set(te(B.lx,W.lx),te(B.ly,W.ly),te(B.lz,W.lz)-M*150),Ce.target&&Ce.target.position.set(-M*90,0,-400),J.setHex(B.col),fe.setHex(W.col),Ce.color.copy(J.lerp(fe,H)),Ce.intensity=te(B.li,W.li),x.gap2&&x.gap2.color.copy(Ce.color),x.kick&&(x.kick.color.copy(Ce.color),x.kick.intensity=Ce.intensity*.34),Ct.position.copy(x.camPos),Ct.lookAt(x.camLook),Ct.rotateZ(2.5*Math.PI/180)}let Z={start:0,over:!1,done:!1},q=new z(-320,330,-1400),Me=!1;function ge(){if(Me)return;Me=!0;let M=Qt.domElement;M.style.transition="opacity .8s ease",M.style.opacity="1"}function ye(M){if(ue.on){!ue.revealed&&ue.ready&&(ue.revealed=!0,ge());return}let h=ct&&ct.userData;if(!h||!h.nameBand||Z.done)return;if(!Z.start){if(!Z.primed)return;Z.frames=(Z.frames||0)+1,Z.frames>1&&(Z.start=M,ge());return}!Z.held&&M-Z.start>9e3&&(Z.start=M-1900);let x=(M-Z.start)/1e3,S=h.nameBand,E=S.material,P=h.nameBase,G=h.nameScatter,H=h.glowBand,B=H&&H.material,W=S.geometry.attributes.position;{let ve=2*Ct.position.distanceTo(q)*Math.tan(Ct.fov*Math.PI/180/2)*Ct.aspect,Ce=Math.min(1.3,Math.max(.3,.92*ve/1450));S.scale.setScalar(Ce),H&&H.scale.setScalar(Ce)}let te=Math.min(1,x/1.6),re=te<.5?2*te*te:1-Math.pow(-2*te+2,2)/2;E.alphaTest=1.02-.6*re;let be=Math.min(1,Math.max(0,(x-.1)/1)),se=x>3.4?Math.min(1,(x-3.4)/1):0;E.opacity=be*(1-se),B&&(B.opacity=.07*be*(1-se)*(.55+.45*Math.min(1,x/2.4))),se>=1&&(S.visible=!1,Z.done=!0)}let Fe=()=>{if(!Z.start)return;let M=(performance.now()-Z.start)/1e3;M<.25||M>1.6||(Z.start-=(1.6-M)*1e3)};addEventListener("wheel",Fe,{passive:!0}),addEventListener("touchstart",Fe,{passive:!0}),addEventListener("keydown",Fe),addEventListener("pointerdown",Fe);let Ye=(M,h,x)=>{let S=Math.min(1,Math.max(0,(x-M)/(h-M)));return S*S*(3-2*S)},Te=M=>M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2,ze=null;function et(){if(ze)return ze;let M=yt.filter((h,x)=>x>0&&h.about==null&&h.title!=="Contact").map(h=>({u:h.u,name:h.title,nameAr:h.titleAr}));return M.unshift({u:yt[0].u,name:"MOHAMED FAYEZ",nameAr:"\u0645\u062D\u0645\u062F \u0641\u0627\u064A\u0632",first:!0}),ze=Od({stops:M,length:st.L,touch:Ul}),window.__w2=ze,ze.resize(innerWidth,innerHeight),window.__w2set=h=>ze.setLang(h),c==="ar"&&ze.setLang(!0),ze}function De(){let M=new $n,h=new _i(-innerWidth/2,innerWidth/2,innerHeight/2,-innerHeight/2,-50,50),x=new ni,S=innerHeight>innerWidth?"m":innerWidth<700?"s":"d",E={d:["assets/plate-before.webp","assets/plate-open.webp"],s:["assets/plate-before-1600.webp","assets/plate-open-1600.webp"],m:["assets/plate-before-m.webp","assets/plate-open-m.webp"]}[S];ue.aspect=S==="m"?1080/1920:16/9,ue.cx=S==="m"?.5015:.5038;let P=()=>new Dt({map:null,transparent:!0,opacity:1,depthWrite:!1,depthTest:!1,toneMapped:!1}),G=(ve,Ce)=>{let He=new Gt(1,1),nt=He.attributes.uv;for(let Ee=0;Ee<nt.count;Ee++)nt.setX(Ee,ve+nt.getX(Ee)*(Ce-ve));return new qe(He,P())},H=new qe(new Gt(1,1),P()),B=G(0,ue.cx),W=G(ue.cx,1),te=new tn;if(te.add(B,W),te.visible=!1,H.position.z=-2,te.position.z=-1,M.add(H,te),ue.scene=M,ue.cam=h,ue.before=H,ue.left=B,ue.right=W,ue.pivot=te,ah){let ve=new Dt({transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Ce=new qe(new Gt(1,1),ve);Ce.position.z=-1.5,Ce.visible=!1,M.add(Ce),ue.photo=Ce,new ni().load("assets/sea.jpg",He=>{let _t=document.createElement("canvas");_t.width=900,_t.height=1198;let Ne=_t.getContext("2d");try{Ne.filter="saturate(.96) sepia(.05) brightness(1.02) contrast(1.02)"}catch{}Ne.drawImage(He.image,0,0,900,1198);try{Ne.filter="none"}catch{}Ne.globalCompositeOperation="source-atop";let dt=Ne.createLinearGradient(0,1198,0,1198*.35);dt.addColorStop(0,"rgba(201,162,39,.22)"),dt.addColorStop(.55,"rgba(201,162,39,.07)"),dt.addColorStop(1,"rgba(0,0,0,0)"),Ne.fillStyle=dt,Ne.fillRect(0,0,900,1198),Ne.globalCompositeOperation="destination-out";let Pt=Ne.createRadialGradient(900*.46,1198*.34,900*.4,900*.46,1198*.34,900*1.02);Pt.addColorStop(0,"rgba(0,0,0,0)"),Pt.addColorStop(.74,"rgba(0,0,0,.30)"),Pt.addColorStop(1,"rgba(0,0,0,.95)"),Ne.fillStyle=Pt,Ne.fillRect(0,0,900,1198);let oi=Ne.createLinearGradient(0,1198*.8,0,1198);oi.addColorStop(0,"rgba(0,0,0,0)"),oi.addColorStop(1,"rgba(0,0,0,.85)"),Ne.fillStyle=oi,Ne.fillRect(0,1198*.8,900,1198*.2);let En=new xn(_t);En.colorSpace=Ot,ve.map=En,ve.needsUpdate=!0},void 0,()=>{})}ue.phase="idle",ue.loaded=0,ue.px=ue.py=ue.tx=ue.ty=0;let re=()=>{ue.loaded++,ue.loaded>=2&&ue.pending&&ht()},be=null,se=!1,Se=()=>{if(se||!be)return;se=!0;let ve=be,Ce=ve.width,He=ve.height,nt=document.createElement("canvas");nt.width=Ce,nt.height=He;let Ee=nt.getContext("2d");try{Ee.filter="brightness(1.26) saturate(1.0) contrast(.98) blur(1.3px)"}catch{}Ee.drawImage(ve,0,0,Ce,He);try{Ee.filter="none"}catch{}Ee.globalCompositeOperation="source-atop";let _t=Ee.createLinearGradient(0,0,0,He);_t.addColorStop(0,"rgba(201,162,39,.06)"),_t.addColorStop(.5,"rgba(201,162,39,.03)"),_t.addColorStop(1,"rgba(20,14,6,.22)"),Ee.fillStyle=_t,Ee.fillRect(0,0,Ce,He);let Ne=new xn(nt);Ne.colorSpace=Ot,Ne.anisotropy=4;for(let dt of[B,W])dt.material.map=Ne,dt.material.needsUpdate=!0};x.load(E[0],ve=>{ve.colorSpace=Ot,ve.anisotropy=4,H.material.map=ve,H.material.needsUpdate=!0,be=ve.image,Se(),ue.ready=!0,ue.revealed=!0,ge(),document.documentElement.classList.add("plateup"),setTimeout(()=>{ue.phase==="idle"&&document.documentElement.classList.add("cue")},900),re()},void 0,re),x.load(E[1],ve=>{ve.colorSpace=Ot,ve.anisotropy=4,re()},void 0,re),ue.layout=()=>{let ve=innerWidth,Ce=innerHeight;h.left=-ve/2,h.right=ve/2,h.top=Ce/2,h.bottom=-Ce/2,h.updateProjectionMatrix();let He=Math.max(ve,Ce*ue.aspect)*1.04,nt=He/ue.aspect,Ee=ue.cx;H.scale.set(He,nt,1),H.position.set(0,0,-2),ue.base=(Ee-.5)*He,te.position.set(ue.base,0,-1),B.scale.set(Ee*He,nt,1),B.position.x=-(Ee*He)/2,ue.lx=B.position.x,W.scale.set((1-Ee)*He,nt,1),W.position.x=(1-Ee)*He/2,ue.rx=W.position.x,ue.w=ve,ue.h=Ce,ze&&ze.resize(ve,Ce)},ue.layout(),addEventListener("pointermove",ve=>{ue.tx=ve.clientX/innerWidth*2-1,ue.ty=ve.clientY/innerHeight*2-1},{passive:!0})}function ht(){if(ue.phase==="idle"){if(ue.loaded<2){ue.pending=!0;return}ue.phase="run",ue.tr=performance.now(),document.documentElement.classList.remove("cue"),document.documentElement.classList.add("entering"),Pe||Ve()}}function Wt(){ue.phase="done",ue.on=!1,document.documentElement.classList.add("entered"),window.__pbEntered=!0,setTimeout(()=>{let M=window.__pbSec;M&&M.current()<=0&&M.goSec(1)},2800),Vi&&(Vi.radius=.2,Vi.threshold=1,Vi.strength=.22)}function Xn(M){ue.px+=(ue.tx-ue.px)*.045,ue.py+=(ue.ty-ue.py)*.045;let h=ue.w||innerWidth,x=ue.h||innerHeight,S=-ue.px*h*.012,E=ue.py*x*.006;ue.before.position.x=S,ue.before.position.y=E;let P=0,G=0;if(ue.phase==="run"){let H=(we()?9:1)*(ue.sp||1),B=ue.freeze!=null?ue.freeze:(M-ue.tr)/1e3*H;P=Ye(0,1.1,B),G=Te(Math.min(1,Math.max(0,(B-1.4)/3)));let W=innerHeight>innerWidth,te=W?Ye(2.9,3.8,B):Ye(3.7,4.5,B);ue.pivot.visible=!0,ue.pivot.position.set(ue.base+S,E,-1);let re=1+(W?.06:2.6)*G;ue.pivot.scale.setScalar(re);let be=(ah?W?.62:.088:W?.4:.075)*h*Math.pow(G,1.5);if(ue.left.position.x=ue.lx-be,ue.right.position.x=ue.rx+be,ue.left.material.opacity=ue.right.material.opacity=P*(1-te),ue.before.material.opacity=P<1?1:0,ah&&ue.photo){let se=Math.min(1,Math.max(0,(G-.05)/.28))*(1-te)*.98;ue.photo.material.opacity=0,ue.photo.visible=!1,ue.door={op:se,gapPx:be*2*re}}ue.e=G,ue.dolly=14*(1-G),B>=4.6&&Wt()}else ue.before.material.opacity=1,ue.photo&&(ue.photo.material.opacity=0,ue.photo.visible=!1);return G}function cr(M){let h=Math.min(.1,(M-xe)/1e3||.016);if(xe=M,we()&&(le.S.fv=0),le.update(h),ue.phase!=="done"&&yt[0]){let S=le.S;S.u=yt[0].u,S.fv=0,S.pend=0,S.speed=0}kd()?F(h):he(62),I(le.S.u,h),ye(M),rr&&(rr.rotation.y+=h*.0035),Gi&&Gi.position.copy(Ct.position);{let S=new z;Ct.getWorldDirection(S),lr.position.copy(Ct.position).addScaledVector(S,60),lr.target.position.copy(Ct.position).addScaledVector(S,-60),pa.position.copy(Ct.position).addScaledVector(S,420),pa.target.position.copy(Ct.position).addScaledVector(S,120)}for(let S=0;S<oh.length;S++)oh[S].rotation.y+=le.rings[S].sp*h;for(let S of lh){let E=(S.u-le.S.u)*st.L,P=(1-Vn(60,130,Math.abs(E)))*95*Math.PI/180;S.R.rotation.y=P,S.L.rotation.y=-P}if(ue.phase!=="done"){let S=ue.ready?Xn(M):0;if(ue.ready)if(S>.001){let E=et();or.scene=E.scene,or.camera=E.cam,E.update(le.S.u,{dolly:ue.dolly,px:ue.px,py:ue.py,door:ue.door}),Ei.render(),Qt.autoClear=!1,Qt.render(ue.scene,ue.cam),Qt.autoClear=!0}else Qt.render(ue.scene,ue.cam)}else{let S=et();or.scene=S.scene,or.camera=S.cam,ue.px+=(ue.tx-ue.px)*.045,ue.py+=(ue.ty-ue.py)*.045,S.update(le.S.u,{px:ue.px,py:ue.py}),Ei.render()}_e.push(h),_e.length>60&&_e.shift();let x=_e.reduce((S,E)=>S+E,0)/_e.length;if(ee=1/x,ce=x*1e3,me+=1,me%6===0&&a&&Be(),Q.length<90&&(Q.push(h*1e3),Q.length===90)){let S=[...Q].sort((P,G)=>P-G),E=S[45];ar=E<=20?"high":E<=33?"medium":"low",Ul&&ar==="high"&&(ar="medium"),hh(ps==="auto"?ar:ps)}requestAnimationFrame(cr)}q_(),De(),hh(ps),le.update(.016),Ei.render(),Z.primed=!0,requestAnimationFrame(cr),document.documentElement.classList.add("ready"),Z.done=!0;{let M=x=>ue.phase==="done"?!1:(x.stopImmediatePropagation(),!0);addEventListener("wheel",x=>{M(x)&&(x.preventDefault(),x.deltaY>2&&ht())},{passive:!1,capture:!0}),addEventListener("keydown",x=>{ue.phase!=="done"&&["Space","ArrowDown","PageDown","Enter"].includes(x.code)&&(x.preventDefault(),x.stopImmediatePropagation(),ht())},{capture:!0});let h=null;addEventListener("touchstart",x=>{ue.phase!=="done"&&(h=x.touches[0].clientY,x.stopImmediatePropagation())},{passive:!0,capture:!0}),addEventListener("touchmove",x=>{ue.phase!=="done"&&(x.stopImmediatePropagation(),h!=null&&h-x.touches[0].clientY>14&&(ht(),h=null))},{passive:!0,capture:!0}),addEventListener("touchend",x=>{ue.phase!=="done"&&x.stopImmediatePropagation()},{passive:!0,capture:!0}),matchMedia("(prefers-reduced-motion: reduce)").matches&&setTimeout(ht,1200)}let yt=[];{let M=st.L,h={D1:"Unstructured points become organised data and meaningful relationships.",D2:"A network that signals strengthen, one connection at a time.",D3:"Financial systems, data flows, digital transactions, market intelligence.",D4:"Ideas assembling into a connected digital architecture."},x={D1:"\u0646\u0642\u0627\u0637 \u063A\u064A\u0631 \u0645\u0646\u0638\u0651\u0645\u0629 \u0628\u062A\u0628\u0642\u0649 \u0628\u064A\u0627\u0646\u0627\u062A \u0645\u0646\u0638\u0651\u0645\u0629 \u0648\u0639\u0644\u0627\u0642\u0627\u062A \u0644\u064A\u0647\u0627 \u0645\u0639\u0646\u0649.",D2:"\u0634\u0628\u0643\u0629 \u0625\u0634\u0627\u0631\u0627\u062A\u0647\u0627 \u0628\u062A\u0642\u0648\u0649\u060C \u0627\u062A\u0635\u0627\u0644 \u0648\u0631\u0627 \u0627\u062A\u0635\u0627\u0644.",D3:"\u0623\u0646\u0638\u0645\u0629 \u0645\u0627\u0644\u064A\u0629\u060C \u062A\u062F\u0641\u0651\u0642 \u0628\u064A\u0627\u0646\u0627\u062A\u060C \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0631\u0642\u0645\u064A\u0629\u060C \u0630\u0643\u0627\u0621 \u0623\u0633\u0648\u0627\u0642.",D4:"\u0623\u0641\u0643\u0627\u0631 \u0628\u062A\u062A\u062C\u0645\u0651\u0639 \u0641\u064A \u0628\u0646\u0627\u0621 \u0631\u0642\u0645\u064A \u0645\u062A\u0651\u0635\u0644."},S={D1:"\u0639\u0644\u0645 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A",D2:"\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A",D3:"\u0627\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627 \u0627\u0644\u0645\u0627\u0644\u064A\u0629",D4:"\u0631\u064A\u0627\u062F\u0629 \u0627\u0644\u0623\u0639\u0645\u0627\u0644"},E=document.documentElement.dataset.taglineAr||"";yt.push({u:.012,title:"MOHAMED FAYEZ",titleAr:"\u0645\u062D\u0645\u062F \u0641\u0627\u064A\u0632",body:"",bodyAr:""});for(let H of st.gates){let B=st.dims.find(te=>te.id===(st.gateDim&&st.gateDim[H.id]));if(!B)continue;let W=B.id==="D2"||B.id==="D4";yt.push({u:B.u,title:B.name,titleAr:S[B.id]||B.name,dev:W,dimLine:h[B.id]||"",dimLineAr:x[B.id]||"",body:W?"Under development":h[B.id]||"",bodyAr:W?"\u0642\u064A\u062F \u0627\u0644\u062A\u0637\u0648\u064A\u0631":x[B.id]||""})}let P=[{open:"A statistics graduate who learned early that the story is always in the numbers.",openAr:"\u062E\u0631\u064A\u062C \u0625\u062D\u0635\u0627\u0621\u060C \u0623\u062F\u0631\u0643 \u0645\u0628\u0643\u0631\u064B\u0627 \u0623\u0646 \u0627\u0644\u062D\u0643\u0627\u064A\u0629 \u0643\u0644\u0647\u0627 \u0641\u064A \u0627\u0644\u0623\u0631\u0642\u0627\u0645.",body:"",bodyAr:""},{open:"B.Com in Statistics, English Section, Al-Azhar University, Class of 2024 (Very Good).",openAr:"\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0648\u0633 \u062A\u062C\u0627\u0631\u0629\u060C \u0634\u0639\u0628\u0629 \u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0625\u0646\u062C\u0644\u064A\u0632\u064A\u0629\u060C \u062A\u062E\u0635\u0635 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u060C \u062C\u0627\u0645\u0639\u0629 \u0627\u0644\u0623\u0632\u0647\u0631\u060C \u062F\u0641\u0639\u0629 2024 (\u062A\u0642\u062F\u064A\u0631 \u062C\u064A\u062F \u062C\u062F\u064B\u0627).",body:`I began in Cairo at a heritage foundation, digitising manuscripts, then worked in administration, including calculating and disbursing staff payroll.
After graduating I spent over a year abroad in a job far from my field, and used that time to learn statistics and AI on my own.`,bodyAr:`\u0628\u062F\u0623\u062A \u0645\u0633\u064A\u0631\u062A\u064A \u0641\u064A \u0627\u0644\u0642\u0627\u0647\u0631\u0629 \u0628\u0645\u0624\u0633\u0633\u0629 \u062A\u0631\u0627\u062B\u064A\u0629\u060C \u0623\u0639\u0645\u0644 \u0639\u0644\u0649 \u0631\u0642\u0645\u0646\u0629 \u0627\u0644\u0645\u062E\u0637\u0648\u0637\u0627\u062A\u060C \u062B\u0645 \u0627\u0646\u062A\u0642\u0644\u062A \u0625\u0644\u0649 \u0627\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0625\u062F\u0627\u0631\u064A\u0629\u060C \u0648\u0645\u0646\u0647\u0627 \u062D\u0633\u0627\u0628 \u0631\u0648\u0627\u062A\u0628 \u0627\u0644\u0645\u0648\u0638\u0641\u064A\u0646 \u0648\u0635\u0631\u0641\u0647\u0627.
\u0648\u0628\u0639\u062F \u0627\u0644\u062A\u062E\u0631\u062C \u0642\u0636\u064A\u062A \u0623\u0643\u062B\u0631 \u0645\u0646 \u0639\u0627\u0645 \u0641\u064A \u0627\u0644\u062E\u0627\u0631\u062C \u0641\u064A \u0639\u0645\u0644 \u0628\u0639\u064A\u062F \u0639\u0646 \u0645\u062C\u0627\u0644\u064A\u060C \u0648\u0627\u0633\u062A\u062B\u0645\u0631\u062A \u0630\u0644\u0643 \u0627\u0644\u0648\u0642\u062A \u0641\u064A \u062A\u0639\u0644\u0651\u0645 \u0627\u0644\u0625\u062D\u0635\u0627\u0621 \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0628\u0646\u0641\u0633\u064A.`},{open:"Question first. Evidence over impressions.",openAr:"\u0627\u0644\u0633\u0624\u0627\u0644 \u0623\u0648\u0644\u064B\u0627\u060C \u0648\u0627\u0644\u062F\u0644\u064A\u0644 \u0642\u0628\u0644 \u0627\u0644\u0627\u0646\u0637\u0628\u0627\u0639.",body:`A good question beats a fast answer. An idea does not convince me until it survives a test.
Correlation is not causation, and a result is not a fact until I have checked it.
I do not confuse an idea with a product, or what is finished with what is still being built.`,bodyAr:`\u0627\u0644\u0633\u0624\u0627\u0644 \u0627\u0644\u062C\u064A\u062F \u0623\u0647\u0645 \u0645\u0646 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629\u060C \u0648\u0627\u0644\u0641\u0643\u0631\u0629 \u0644\u0627 \u062A\u0642\u0646\u0639\u0646\u064A \u062D\u062A\u0649 \u062A\u062C\u062A\u0627\u0632 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631.
\u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637 \u0644\u064A\u0633 \u0633\u0628\u0628\u064A\u0629\u060C \u0648\u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0644\u064A\u0633\u062A \u062D\u0642\u064A\u0642\u0629 \u062D\u062A\u0649 \u0623\u062A\u062D\u0642\u0642 \u0645\u0646\u0647\u0627.
\u0648\u0644\u0627 \u0623\u062E\u0644\u0637 \u0628\u064A\u0646 \u0627\u0644\u0641\u0643\u0631\u0629 \u0648\u0627\u0644\u0645\u0646\u062A\u062C\u060C \u0648\u0644\u0627 \u0628\u064A\u0646 \u0645\u0627 \u0627\u0643\u062A\u0645\u0644 \u0648\u0645\u0627 \u0644\u0627 \u064A\u0632\u0627\u0644 \u0642\u064A\u062F \u0627\u0644\u0628\u0646\u0627\u0621.`},{open:"Ideas that get used.",openAr:"\u0623\u0641\u0643\u0627\u0631 \u062A\u064F\u0633\u062A\u062E\u062F\u0645 \u0641\u0639\u0644\u064B\u0627.",body:"I create content on economy, technology and fintech, in plain words and real numbers, and I built a live dashboard for gold and dollar prices in Egypt.",bodyAr:"\u0623\u0635\u0646\u0639 \u0645\u062D\u062A\u0648\u0649 \u0639\u0646 \u0627\u0644\u0627\u0642\u062A\u0635\u0627\u062F \u0648\u0627\u0644\u062A\u0643\u0646\u0648\u0644\u0648\u062C\u064A\u0627 \u0648\u0627\u0644\u062A\u0642\u0646\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629\u060C \u0628\u0644\u063A\u0629 \u0628\u0633\u064A\u0637\u0629 \u0648\u0623\u0631\u0642\u0627\u0645 \u062D\u0642\u064A\u0642\u064A\u0629\u060C \u0648\u0628\u0646\u064A\u062A \u0644\u0648\u062D\u0629 \u0645\u0628\u0627\u0634\u0631\u0629 \u0644\u0623\u0633\u0639\u0627\u0631 \u0627\u0644\u0630\u0647\u0628 \u0648\u0627\u0644\u062F\u0648\u0644\u0627\u0631 \u0641\u064A \u0645\u0635\u0631."},{open:"Moving from analysis to building systems, where data, AI and fintech meet. In time, a technology company of my own.",openAr:"\u0623\u0646\u062A\u0642\u0644 \u0645\u0646 \u0627\u0644\u062A\u062D\u0644\u064A\u0644 \u0625\u0644\u0649 \u0628\u0646\u0627\u0621 \u0627\u0644\u0623\u0646\u0638\u0645\u0629\u060C \u062D\u064A\u062B \u062A\u0644\u062A\u0642\u064A \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0648\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064A \u0648\u0627\u0644\u062A\u0642\u0646\u064A\u0629 \u0627\u0644\u0645\u0627\u0644\u064A\u0629. \u0648\u0639\u0644\u0649 \u0627\u0644\u0645\u062F\u0649 \u0627\u0644\u0628\u0639\u064A\u062F\u060C \u0634\u0631\u0643\u0629 \u062A\u0642\u0646\u064A\u0629 \u062E\u0627\u0635\u0629 \u0628\u064A.",body:"",bodyAr:"",close:"Curiosity is where I begin. Learning is how I grow. Impact is what I pursue.",closeAr:"\u0623\u0628\u062F\u0623 \u0628\u0627\u0644\u0641\u0636\u0648\u0644\u060C \u0648\u0623\u0646\u0645\u0648 \u0628\u0627\u0644\u062A\u0639\u0644\u0651\u0645\u060C \u0648\u0623\u0633\u0639\u0649 \u0644\u062A\u0631\u0643 \u0623\u062B\u0631."}],G=[.9855,.988,.9905,.993,.9955];P.forEach((H,B)=>yt.push({u:G[B],about:B,title:"",label:"About",labelAr:"\u0639\u0646\u064A",plate:!1,open:H.open,openAr:H.openAr,body:H.body,bodyAr:H.bodyAr,close:H.close||"",closeAr:H.closeAr||""})),yt.push({u:1,title:"Contact",titleAr:"\u062A\u0648\u0627\u0635\u0644",plate:!1,body:"Curiosity is where I begin. Learning is how I grow. Impact is what I pursue.",bodyAr:"\u0623\u0628\u062F\u0623 \u0628\u0627\u0644\u0641\u0636\u0648\u0644\u060C \u0648\u0623\u0646\u0645\u0648 \u0628\u0627\u0644\u062A\u0639\u0644\u0651\u0645\u060C \u0648\u0623\u0633\u0639\u0649 \u0644\u062A\u0631\u0643 \u0623\u062B\u0631."})}let cn=-1,Wi=document.getElementById("cwrap"),hr=document.getElementById("ctitle"),In=document.getElementById("cbody"),Ln=document.getElementById("cnext"),Xi=document.getElementById("cbody2"),qi=document.getElementById("platebg"),Yi=0,Ol=0;addEventListener("wheel",M=>{!qi||!qi.classList.contains("on")||(Yi=Math.max(-70,Math.min(70,Yi+M.deltaY*.15)))},{passive:!0});let Zi=M=>{let h=yt[M];if(!h)return;document.documentElement.classList.toggle("nameStop",M===0);let x=h.about!=null,S=c==="ar";hr.style.display=x?"none":"",hr.textContent=S&&h.titleAr||h.title,In.classList.toggle("lead",x),In.textContent=x?S?h.openAr:h.open:S&&h.bodyAr||h.body,Xi.textContent=x?S?h.bodyAr:h.body:"",Xi.dir=x&&!S?"ltr":"",In.dir=x&&!S?"ltr":"",Xi.classList.toggle("on",x);{let E=document.getElementById("cbody3");E.textContent=x&&h.close?S?h.closeAr:h.close:"",E.classList.toggle("on",!!(x&&h.close))}if(ze&&ze.about&&ze.about(x?h.about:-1),x)for(let E of[In,Xi,document.getElementById("cbody3")])E.classList.remove("ab-in"),E.offsetWidth,E.classList.add("ab-in");r=M>0?S?h.labelAr||h.label||h.titleAr||h.title:h.label||h.title:null,e.textContent=r||"",qi&&qi.classList.toggle("on",!!h.plate),document.documentElement.dataset.stop=x?"about":(h.title||"").toLowerCase(),Ln.textContent=M<yt.length-1?"Continue":"Back to the entrance",Ln.style.display=M<yt.length-1?"":"none",Ln.dataset.en=Ln.textContent,Ln.dataset.ar=M<yt.length-1?"\u0643\u0645\u0651\u0644":"\u0627\u0631\u062C\u0639 \u0644\u0644\u0628\u062F\u0627\u064A\u0629",document.documentElement.dir==="rtl"&&(Ln.textContent=Ln.dataset.ar),Wi.classList.add("on");{let E=document.getElementById("cpage");M===yt.length-1?(Wi.classList.remove("on"),document.getElementById("cpclose").textContent=S&&h.bodyAr||h.body,E.classList.add("on","embed"),document.documentElement.classList.add("cpEmbed")):(E.classList.remove("embed"),E.dataset.menu!=="1"&&E.classList.remove("on"),document.documentElement.classList.remove("cpEmbed"))}t&&(t.textContent=x?S?h.openAr+" "+h.bodyAr:h.open+" "+h.body:S?(h.titleAr||h.title)+". "+(h.bodyAr||h.body):h.title+". "+h.body)},Ti=()=>{ze&&ze.about&&ze.about(-1),Wi.classList.remove("on"),r=null,document.getElementById("cpage").classList.remove("embed","on"),document.documentElement.classList.remove("cpEmbed")},qn=!1,Ki=null,Yn=M=>{if(qn){Ki=M;return}if(M<0&&(M=0),M>=yt.length&&(M=yt.length-1),M===cn&&Wi.classList.contains("on"))return;Ti(),qn=!0;let h=le.S.u;cn=M,U(yt[M].u,()=>{if(qn=!1,Zi(M),Ki!=null){let x=Ki;Ki=null,Yn(x)}});{let x={1:550,2:1e3,3:1150,4:1300},S=x[M]||900;X.dur=Math.min(2.6,Math.max(.6,Math.abs(yt[M].u-h)*st.L/S))}},Bl=M=>{let h=0,x=9;return yt.forEach((S,E)=>{let P=Math.abs(S.u-M);P<x&&(x=P,h=E)}),h},zl=()=>{let M=performance.now(),h=()=>{if(!(X.on||le.S.mode==="journey")||performance.now()-M>12e3){cn=Bl(le.S.u),Zi(cn),qn=!1;return}setTimeout(h,200)};setTimeout(h,300)},kl=le.wfTravel.bind(le);le.wfTravel=M=>{qn||(qn=!0,Ti(),kl(M),zl())},window.__pbSec={SEC:yt,goSec:Yn,current:()=>cn};{let M=mt("#uni");if(M){let h={en:{title:"The Universe",here:"You are here",hint:"Choose a dimension to go there.",of:S=>"Dimension "+S+" of 4",go:S=>"Go to "+S+" \u25B8"},ar:{title:"\u0627\u0644\u0643\u0648\u0646",here:"\u0623\u0646\u062A \u0647\u0646\u0627",hint:"\u0627\u062E\u062A\u0627\u0631 \u0628\u064F\u0639\u062F \u0639\u0634\u0627\u0646 \u062A\u0631\u0648\u062D\u0644\u0647.",of:S=>"\u0627\u0644\u0628\u064F\u0639\u062F "+S+" \u0645\u0646 4",go:S=>"\u0631\u0648\u062D \u0625\u0644\u0649 "+S+" \u25C2"}},x=()=>{let S=c==="ar",E=h[S?"ar":"en"],P=window.__pbSec?window.__pbSec.current():0,G=yt[P],H=G&&P>0&&G.title?S&&G.titleAr||G.title:G&&G.about!=null?S?G.labelAr:G.label:"",B=`<div id="uniT">${E.title}</div><div id="uniHere"><b>${E.here}</b>${H?" \xB7 "+H:""}</div><div id="uniHint">${E.hint}</div>`;yt.forEach((W,te)=>{if(!W.dimLine)return;let re=yt.filter((se,Se)=>Se<te&&se.dimLine).length+1,be=S?W.titleAr:W.title;B+=`<button class="uniRow${te===P?" on":""}" data-i="${te}"><span class="uniN">${be}</span><span class="uniK">${E.of(re)}</span><span class="uniD">${W.dev?S?W.bodyAr:W.body:S&&W.dimLineAr||W.dimLine}</span><span class="uniG">${E.go(be)}</span></button>`}),M.innerHTML=B,M.dir=S?"rtl":"ltr"};window.__renderUni=x,x(),M.addEventListener("click",S=>{let E=S.target.closest(".uniRow");E&&(le.S.wf&&le.toggleWf(),window.__pbSec.goSec(+E.dataset.i))}),setInterval(()=>{le.S.wf&&x()},700)}}Ln.addEventListener("click",M=>{M.stopPropagation(),Yn(cn>=yt.length-1?0:cn+1)}),addEventListener("wheel",M=>{M.ctrlKey||le.S.wf||document.querySelector("#cpage.on")||(M.preventDefault(),M.stopImmediatePropagation(),!qn&&Yn(cn+(M.deltaY>0?1:-1)))},{passive:!1,capture:!0}),addEventListener("keydown",M=>{le.S.wf||qn||(["ArrowDown","PageDown","Space"].includes(M.code)?(M.preventDefault(),M.stopImmediatePropagation(),Yn(cn+1)):["ArrowUp","PageUp"].includes(M.code)&&(M.preventDefault(),M.stopImmediatePropagation(),Yn(cn-1)))},{capture:!0});{let M=null;addEventListener("touchstart",h=>{h.touches.length===1&&(M=h.touches[0].clientY)},{passive:!0}),addEventListener("touchend",h=>{if(M==null||le.S.wf){M=null;return}let x=M-(h.changedTouches[0]?h.changedTouches[0].clientY:M);M=null,Math.abs(x)>40&&Yn(cn+(x>0?1:-1))},{passive:!0})}setTimeout(()=>{cn=0,Zi(0)},900),window.__pb={sim:le,world:st,cam:Ct,renderer:Qt,scene:St,buildPad:T,MFOV:fa,EYE_M:zd,gateLeaves:lh,accRows:an,quality:()=>({mode:ps,applied:Fl,measured:ar,dpr:Qt.getPixelRatio(),shadows:Qt.shadowMap.enabled}),setQuality:Z_,rm:()=>we(),setRM:M=>{ae=!!M,syncRM()},skip:()=>le.skipReveal(),state:()=>({mode:le.S.mode,u:le.S.u,zone:le.S.lastZone,revealed:le.S.revealed}),bounds:()=>le.bounds.build().length,contrast:()=>{let M=S=>{let[E,P,G]=S.match(/\d+/g).map(Number).map(H=>H/255).map(H=>H<=.03928?H/12.92:Math.pow((H+.055)/1.055,2.4));return .2126*E+.7152*P+.0722*G},h=(S,E)=>{let P=M(S),G=M(E),H=Math.max(P,G),B=Math.min(P,G);return(H+.05)/(B+.05)},x="rgb(8,9,12)";return{zone:+h(getComputedStyle(mt("#zone")).color,x).toFixed(2),brand:+h(getComputedStyle(mt("#brand")).color,x).toFixed(2)}}}}K_().catch(i=>{console.error("product base failed",i&&(i.stack||i.message)||i);let e=document.getElementById("live");e&&(e.textContent="The world failed to load.")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
